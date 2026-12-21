import { getSeoMetadata } from "../lib/seo";

export function generateMetadata() {
  return getSeoMetadata("product-about-us");
}

export default function AboutLayout({ children }) {
  return children;
}
