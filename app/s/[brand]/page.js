import { notFound } from 'next/navigation';
import Site from '@/components/Site';
import { isBrand } from '@/lib/brands';
import { getSite } from '@/lib/store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

export async function generateMetadata({ params }) {
  if (!isBrand(params.brand)) return {};
  const site = await getSite(params.brand);
  const img = site.seo?.shareImage;
  return {
    title: site.seo?.title || site.name,
    description: site.seo?.description || '',
    openGraph: img ? { images: [img] } : undefined,
  };
}

export default async function BrandPage({ params }) {
  if (!isBrand(params.brand)) notFound();
  const site = await getSite(params.brand);
  return <Site site={site} />;
}
