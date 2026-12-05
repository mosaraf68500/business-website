import { ProductPageTemplate, productMetadata } from "@/components/sections/product/product-page-template";
import { customWebsitePage } from "@/data/products/custom-website";

export const metadata = productMetadata(customWebsitePage);

export default function CustomWebsitePage() {
  return <ProductPageTemplate content={customWebsitePage} />;
}
