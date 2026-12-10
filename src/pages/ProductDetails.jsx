import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductBySlug, getProducts } from "../services/api";
import { formatCurrency } from "../utils/formatCurrency";

function ProductDetails() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return <p className="p-8">Loading product details...</p>;
  }

  if (error) {
    return <p className="p-8 text-red-600">Error: {error}</p>;
  }

  if (!product) {
    return <p className="p-8">Product not found.</p>;
  }

  return (
    <div className="min-h-screen bg-amber-50 p-6">
      <Link
        to="/"
        className="mb-6 inline-block text-amber-700 hover:underline"
      >
        Back to Store
      </Link>

      <div className="mx-auto grid max-w-5xl gap-8 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="flex items-center justify-center rounded-lg bg-gray-50 p-4">
          <img
            src={product.gallery[0]?.mediaUrl}
            alt={product.name}
            className="max-h-96 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-amber-700">
            {product.brand}
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            {product.name}
          </h1>

          <p className="mt-4 text-gray-600">
            {product.shortDescription}
          </p>

          <p className="mt-6 text-3xl font-bold text-amber-700">
            {formatCurrency(product.price.amount)}
          </p>

          {product.price.compareAt > product.price.amount && (
            <p className="mt-1 text-sm text-gray-400 line-through">
              {formatCurrency(product.price.compareAt)}
            </p>
          )}

          <p className="mt-5 text-sm text-gray-500">
            SKU: {product.sku}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Rating: {product.ratings?.average ?? "Not rated"} 
            ({product.ratings?.count ?? 0} reviews)
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
