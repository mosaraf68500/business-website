import { ProductPageTemplate, productMetadata } from "@/components/sections/product/product-page-template";
import { ecommerceSaasPage } from "@/data/products/ecommerce-saas";

export const metadata = productMetadata(ecommerceSaasPage);

export default function EcommerceSaasPage() {
  return <ProductPageTemplate content={ecommerceSaasPage} />;
}
