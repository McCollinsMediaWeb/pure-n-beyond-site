import { notFound } from 'next/navigation';
import Site from '@/components/Site';
import { BRANDS, isBrand } from '@/lib/brands';
import { getSiteCached } from '@/lib/store';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ brand }));
}

export async function generateMetadata({ params }) {
  if (!isBrand(params.brand)) return {};
  const site = await getSiteCached(params.brand);
  const img = site.seo?.shareImage;
  return {
    title: site.seo?.title || site.name,
    description: site.seo?.description || '',
    openGraph: img ? { images: [img] } : undefined,
  };
}

export default async function BrandPage({ params }) {
  if (!isBrand(params.brand)) notFound();
  const site = await getSiteCached(params.brand);
  return <Site site={site} />;
}
