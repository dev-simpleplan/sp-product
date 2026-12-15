import { fetchProductCollection } from "../../../lib/product-collection";

export async function GET(request, { params }) {
  const { slug } = await params;
  const query = new URLSearchParams({
    "filters[slug][$eq]": slug,
    "populate[product_category_banner][populate][steps][populate]": "*",
    "populate[our_bestselller][populate][select_bestseller_products][populate]": "*",
    "populate[testimonials][populate]": "*",
    "populate[faq_section][populate]": "*",
    "populate[free_guide][populate]": "*",
  });

  try {
    let response = await fetch(`${STRAPI_URL}?${query}`, { cache: "no-store" });
    let payload = await response.json().catch(() => null);

    // If the CMS schema changes (a populated field is renamed/removed Strapi
    // answers 400 "Invalid key ..."), fall back to a plain populate so the
    // page keeps rendering with whatever data is available.
    if (response.status === 400) {
      const fallback = new URLSearchParams({ "filters[slug][$eq]": slug, populate: "*" });
      response = await fetch(`${STRAPI_URL}?${fallback}`, { cache: "no-store" });
      payload = await response.json().catch(() => null);
    }

    if (!response.ok) {
      return Response.json(
        { error: payload?.error?.message || "Failed to fetch product category." },
        { status: response.status }
      );
    }

    const category = payload?.data?.[0];
    if (!category) {
      return Response.json({ error: "Product category not found." }, { status: 404 });
    }

    return Response.json({ data: category });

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
