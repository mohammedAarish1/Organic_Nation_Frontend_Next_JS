import ReviewsSection from "@/components/product-details/ReviewsSection";
import { API_BASE_URL } from "@/constants";

export const dynamicParams = false; // anything not listed at build time = 404

export async function generateStaticParams() {
  const res = await fetch(`${API_BASE_URL}/products/all`);
  const products = await res.json();

  return products.map((p) => ({
    categoryId: p["category-url"].toLowerCase(),
    productId: p["name-url"].toLowerCase(),
  }));
}

const AllReviews = async ({ params }) => {
  const { productId } = await params;
  return (
    <div className="pt-20">
      <ReviewsSection productId={productId} isFullPage />
    </div>
  );
};

export default AllReviews;
