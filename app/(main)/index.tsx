import Grid from "@/components/grid";
import ProductGridItems from "@/components/grid/product-grid-items";
import { useProducts } from "@/hooks/useProducts";

export const metadata = {
  title: "Moon Beauty",
  description: "Explora el catálogo de Moon Beauty y encuentra maquillaje y artículos de belleza para tu estilo.",
};

export default function MainPage() {
  const { products } = useProducts();

  return (
    <>
      {products.length > 0 ? (
        <Grid className='grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
          <ProductGridItems products={products} />
        </Grid>
      ) : null}
    </>
  );
}
