
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { searchProducts } from "../services/api";
import { formatCurrency } from "../utils/formatCurrency";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        if (!query.trim()) {
          setLoading(false);
          setProducts([]);
          return;
        }

        const data = await searchProducts(query, 1, 10);
        setProducts(data.list || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="min-h-screen bg-amber-50 p-6">
      <Link to="/" className="text-amber-700 hover:underline">
        ← Back to Store
      </Link>

      <h1 className="my-6 text-3xl font-bold text-gray-900">
        Search Results
      </h1>

      <p className="mb-6 text-gray-600">
        Results for: <span className="font-semibold">{query}</span>
      </p>

      {loading && <p>Searching products...</p>}

      {error && (
        <p className="text-red-600">Error: {error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-gray-600">No products found.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              to={`/products/${product.slug}`}
              key={product._id}
              className="block"
            >
              <div className="rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-52 items-center justify-center">
                  <img
                    src={product.primaryMedia?.mediaUrl}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h3 className="mt-4 line-clamp-2 font-semibold">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {product.brand}
                </p>

                <p className="mt-3 text-lg font-bold text-amber-700">
                  {formatCurrency(product.price.amount)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;
