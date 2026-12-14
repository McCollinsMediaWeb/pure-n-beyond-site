import Site from '@/components/Site';
import { MAIN } from '@/lib/brands';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export async function generateMetadata() {
  const site = await getSite(MAIN);
  const img = site.seo?.shareImage;
  return {
    title: site.seo?.title || site.name,
    description: site.seo?.description || '',
    openGraph: img ? { images: [img] } : undefined,
  };
}

export default async function Home() {
  const site = await getSite(MAIN);
  return <Site site={site} />;
}
