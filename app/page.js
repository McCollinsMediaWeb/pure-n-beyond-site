import Site from '@/components/Site';
import { MAIN } from '@/lib/brands';
import { getSiteCached } from '@/lib/store';

export const revalidate = 3600;

export async function generateMetadata() {
  const site = await getSiteCached(MAIN);
  const img = site.seo?.shareImage;
  return {
    title: site.seo?.title || site.name,
    description: site.seo?.description || '',
    openGraph: img ? { images: [img] } : undefined,
  };
}

export default async function Home() {
  const site = await getSiteCached(MAIN);
  return <Site site={site} />;
}
