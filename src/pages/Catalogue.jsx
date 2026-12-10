
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { formatCurrency } from "../utils/formatCurrency";
import { Link, useNavigate } from "react-router-dom";

function Catalogue() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const[search,setSearch]=useState("");
  const [page,setPage]=useState(1);
  const [hasMore,setHasMore]=useState(true);
  const limit=12;

  const navigate=useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();
    if(!search.trim()) return;

    navigate(`/search?q=${encodeURIComponent(search.trim())}`);
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts(page,limit);

        const productList= data.list || [];
        console.log("Current page:", page);
        console.log("Products received:", productList.length);
        console.log("Has more:", productList.length === limit);

        setProducts(productList);
        setHasMore(productList.length === limit);;

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;
  if (products.length === 0) return <p>No products found.</p>;

  return (
    <div className="bg-amber-100 min-h-screen p-7">
      <h1 className="font-bold text-4xl mb-5 ">Fronext Store</h1>

      <form onSubmit={handleSubmit} className="flex mb-5">
        <input type="text"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            placeholder="Search products" 
        />

        <button type="submit" >Search</button>
      </form>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {products.map((product) => (

        <Link to={`products/${product.slug}`} key={product._id} className="block">
          <div key={product._id} className="overflow-hidden rounded-xl bp-4 shadow-sm bg-gray-50 p-4">
            <div className="flex h-52 items-center justify-center rounded-lg">
                <img
              src={product.primaryMedia?.mediaUrl}
              alt={product.name} className="h-full w-full object-contain"
            />
            </div>

            <h3 className="mt-4 line-clamp-2 font-semibold">{product.name}</h3>

            <p className="mt-2 text-sm text-gray-800">{product.brand}</p>

            <p className="mt-3 text-lg font-bold text-amber-700">{formatCurrency(product.price.amount)}</p>
          </div>
        </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1 || loading}
            className="rounded-lg bg-gray-800 px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
            Previous
        </button>

        <span className="font-semibold">Page {page}</span>

        <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={!hasMore || loading}
            className="rounded-lg bg-amber-600 px-5 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
            Next
        </button>
        </div>
    </div>
  );
}

export default Catalogue;
