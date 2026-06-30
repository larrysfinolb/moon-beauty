import { IProduct } from "@/types/product";
import Grid from "@/components/grid";
import { GridTileImage } from "@/components/grid/tile";
import Link from "next/link";

export default function ProductGridItems({ products }: { products: IProduct[] }) {
  return (
    <>
      {products.map((product) => (
        <Grid.Item key={product.id} className='animate-fadeIn'>
          <Link className='relative inline-block h-full w-full' href={`/#`}>
            <GridTileImage
              alt={product.name}
              label={{
                title: product.name,
                price: product.price.toString(),
                stock: product.stock,
                category: product.category
              }}
              src={product.image}
              fill
              sizes='(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw'
            />
          </Link>
        </Grid.Item>
      ))}
    </>
  );
}
