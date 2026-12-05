import { ProductPageTemplate, productMetadata } from "@/components/sections/product/product-page-template";
import { customEcommercePage } from "@/data/products/custom-ecommerce";

export const metadata = productMetadata(customEcommercePage);

export default function CustomEcommercePage() {
  return <ProductPageTemplate content={customEcommercePage} />;
}
