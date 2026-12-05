import { ProductPageTemplate, productMetadata } from "@/components/sections/product/product-page-template";
import { landingPagePage } from "@/data/products/landing-page";

export const metadata = productMetadata(landingPagePage);

export default function LandingPagePage() {
  return <ProductPageTemplate content={landingPagePage} />;
}
