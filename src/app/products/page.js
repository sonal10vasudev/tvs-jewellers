import { Suspense } from 'react';
import ProductsContent from './ProductsContent';

export const metadata = {
  title: 'Collections | T Vasudeva Setty & Sons',
  description: 'Browse our complete catalog of handcrafted gold jewellery, silver ornaments, and bespoke silverware.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div style={{ paddingTop: '120px', minHeight: '100vh', textAlign: 'center', color: 'var(--color-text-muted)', paddingTop: '200px' }}>
        <div style={{ fontSize: '32px', marginBottom: '16px' }}>✦</div>
        Loading collections...
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
