import React, { Suspense } from 'react';
import { CatalogView } from '@/components/catalog/catalog-view';

export default async function CollectionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="vmi-wrapper py-20 text-center text-xs">Loading Collection...</div>}>
      <CatalogView collectionSlug={slug} />
    </Suspense>
  );
}
