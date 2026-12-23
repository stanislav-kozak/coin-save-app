import { ConsentPage } from '@/modules/connections';

// An app's connection request (OAuth): GET /api/oauth/authorize sends the browser here.
export default async function OAuthConsentPage({
  searchParams,
}: PageProps<'/[locale]/oauth/consent'>) {
  const { request } = await searchParams;
  return <ConsentPage requestId={typeof request === 'string' && request ? request : null} />;
}
