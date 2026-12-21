import { Suspense } from 'react';
import { AdvisorPage } from '@/modules/ai';

export default async function Page({ params }: PageProps<'/[locale]/s/[spaceId]/advisor'>) {
  const { spaceId } = await params;
  // The open chat lives in the URL's search params (read on the client).
  return (
    <Suspense>
      <AdvisorPage spaceId={spaceId} />
    </Suspense>
  );
}
