import React, { Suspense } from 'react';
import { CatalogView } from '@/components/catalog/catalog-view';

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="vmi-wrapper py-20 text-center text-xs">Loading VMI Catalog...</div>}>
      <CatalogView />
    </Suspense>
  );
}
