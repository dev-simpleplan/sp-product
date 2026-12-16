import { fetchProductCollection } from "../../../lib/product-collection";

export async function GET(request, { params }) {
  const { slug } = await params;

  try {
    return await fetchProductCollection("product-categories", "product_categories", slug);
  } catch (error) {
    console.error(`product category route error for "${slug}":`, error);
    return Response.json(
      { error: "Unable to load product category." },
      { status: 500 }
    );
  }
}
