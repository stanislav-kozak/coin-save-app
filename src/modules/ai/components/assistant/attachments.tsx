'use client';

import { Loader2, Paperclip, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  IMAGE_ACCEPT,
  IMAGES_MAX,
  ImageError,
  prepareImage,
  type ImageProblem,
} from '../../lib/prepare-image';

/** A photo in the composer: being prepared, or ready to send (a JPEG and its preview). */
export type Attachment =
  { id: string; status: 'processing' } | { id: string; status: 'ready'; blob: Blob; url: string };
export type ReadyAttachment = Extract<Attachment, { status: 'ready' }>;
/** A photo out of the composer: on its way, or back after a failed send. */
type Taken = Omit<ReadyAttachment, 'status'>;

type Problem = ImageProblem | 'tooMany';

let nextId = 0;

/**
 * The photos of the message being written. Taking them for a send keeps their previews alive (the
 * message shows them while it's on its way); `restore` puts them back if the send fails.
 */
export function useAttachments() {
  const [items, setItems] = useState<Attachment[]>([]);
  const [problem, setProblem] = useState<Problem | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const urls = useRef(new Set<string>());
  // The list as last rendered, for the room left when files come in.
  const latest = useRef(items);
  useEffect(() => {
    latest.current = items;
  }, [items]);

  useEffect(() => {
    const all = urls.current;
    return () => all.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  /** Their previews are no longer needed. */
  const release = useCallback((list: (Attachment | Taken)[]) => {
    for (const a of list) {
      if (!('url' in a)) continue;
      URL.revokeObjectURL(a.url);
      urls.current.delete(a.url);
    }
  }, []);

  const add = useCallback((files: File[]) => {
    if (files.length === 0) return;
    setProblem(null);
    const room = IMAGES_MAX - latest.current.length;
    if (files.length > room) setProblem('tooMany');
    for (const file of files.slice(0, Math.max(0, room))) {
      const id = `a${++nextId}`;
      setItems((list) => [...list, { id, status: 'processing' }]);
      prepareImage(file).then(
        (blob) => {
          const url = URL.createObjectURL(blob);
          urls.current.add(url);
          setItems((list) => {
            // Removed while it was being prepared.
            if (!list.some((a) => a.id === id)) {
              URL.revokeObjectURL(url);
              urls.current.delete(url);
              return list;
            }
            return list.map((a) => (a.id === id ? { id, status: 'ready', blob, url } : a));
          });
        },
        (error: unknown) => {
          setItems((list) => list.filter((a) => a.id !== id));
          setProblem(error instanceof ImageError ? error.problem : 'unsupported');
        },
      );
    }
  }, []);

  const remove = useCallback(
    (id: string) => {
      setProblem(null);
      setItems((list) => {
        release(list.filter((a) => a.id === id));
        return list.filter((a) => a.id !== id);
      });
    },
    [release],
  );

  /** The ready photos, out of the composer (their previews stay until `release`). */
  const take = useCallback((): ReadyAttachment[] => {
    const ready = items.filter((a): a is ReadyAttachment => a.status === 'ready');
    setItems([]);
    setProblem(null);
    return ready;
  }, [items]);

  /** Out of the composer, keeping their previews: a retry sends them as they were. */
  const withdraw = useCallback((list: Taken[]) => {
    const ids = new Set(list.map((a) => a.id));
    setItems((current) => current.filter((a) => !ids.has(a.id)));
  }, []);

  /** A send failed: its photos go back into the composer. */
  const restore = useCallback((list: Taken[]) => {
    if (list.length === 0) return;
    const ids = new Set(list.map((a) => a.id));
    const back = list.map((a): ReadyAttachment => ({ ...a, status: 'ready' }));
    setItems((current) => [...back, ...current.filter((a) => !ids.has(a.id))].slice(0, IMAGES_MAX));
  }, []);

  /** Drop everything (another chat was opened). */
  const clear = useCallback(() => {
    setItems((list) => {
      release(list);
      return [];
    });
    setProblem(null);
  }, [release]);

  const pick = useCallback(() => input.current?.click(), []);

  const fileInput: ReactNode = (
    <input
      ref={input}
      type="file"
      accept={IMAGE_ACCEPT}
      multiple
      hidden
      onChange={(e) => {
        add(Array.from(e.target.files ?? []));
        // The same file can be picked again after removing it.
        e.target.value = '';
      }}
    />
  );

  return {
    items,
    problem,
    full: items.length >= IMAGES_MAX,
    processing: items.some((a) => a.status === 'processing'),
    ready: items.filter((a): a is ReadyAttachment => a.status === 'ready'),
    add,
    remove,
    take,
    restore,
    withdraw,
    release,
    clear,
    pick,
    fileInput,
  };
}

/** The paperclip left of the message field. */
export function AttachButton({ onPick, full }: { onPick: () => void; full: boolean }) {
  const t = useTranslations('ai.assistant.photos');
  const label = full ? t('full') : t('attach');
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={full}
      aria-label={label}
      title={label}
      className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-primary/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50"
    >
      <Paperclip aria-hidden className="size-5" />
    </button>
  );
}

/** The photos above the message field, each with a button to remove it; and why one was refused. */
export function AttachmentStrip({
  items,
  problem,
  onRemove,
}: {
  items: Attachment[];
  problem: Problem | null;
  onRemove: (id: string) => void;
}) {
  const t = useTranslations('ai.assistant.photos');
  if (items.length === 0 && !problem) return null;
  return (
    <div className="flex flex-col gap-2 px-1 pt-1">
      {items.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label={t('listLabel')}>
          {items.map((a, i) => (
            <li key={a.id} className="relative size-14">
              {a.status === 'ready' ? (
                // eslint-disable-next-line @next/next/no-img-element -- a local blob preview
                <img
                  src={a.url}
                  alt={t('photo', { n: i + 1 })}
                  className="size-14 rounded-control border border-border object-cover"
                />
              ) : (
                <span
                  role="status"
                  aria-label={t('preparing')}
                  className="flex size-14 items-center justify-center rounded-control bg-muted text-muted-foreground"
                >
                  <Loader2 aria-hidden className="size-5 animate-spin" />
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemove(a.id)}
                aria-label={t('remove', { n: i + 1 })}
                className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-background outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <X aria-hidden className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {problem ? (
        <p role="alert" className="text-caption text-destructive">
          {t(`problems.${problem}`, { max: IMAGES_MAX })}
        </p>
      ) : null}
    </div>
  );
}
