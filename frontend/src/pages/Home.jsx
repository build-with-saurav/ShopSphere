import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const categories = ["Electronics", "Wearables", "Fashion", "Home"];

  const fetchProducts = async () => {
    const { data } = await API.get(`/products?search=${search}`);
    setProducts(data.products || []);
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <p className="uppercase tracking-widest text-sm mb-4">ShopSphere</p>
          <h1 className="text-5xl font-bold mb-6">
            Smart Shopping Starts Here
          </h1>
          <p className="text-lg mb-8">
            Discover trending products, personalized recommendations, and smart deals.
          </p>

          <input
            type="text"
            placeholder="Search products..."
            className="w-full max-w-xl px-5 py-3 rounded-xl text-slate-800 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat} className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="font-bold text-lg">{cat}</h3>
              <p className="text-slate-500 text-sm mt-2">Explore latest {cat}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-yellow-100 rounded-2xl p-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">Special Offer</h2>
            <p className="text-slate-600 mt-2">Use coupon WELCOME10 and save more.</p>
          </div>
          <span className="bg-yellow-400 px-5 py-3 rounded-xl font-bold">
            10% OFF
          </span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">
          Featured Products
        </h2>

        {products.length === 0 ? (
          <p className="text-slate-500">No products found.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <footer className="bg-slate-900 text-white py-10 text-center">
        <h2 className="text-2xl font-bold">ShopSphere</h2>
        <p className="text-slate-400 mt-2">
          Full-stack e-commerce analytics platform.
        </p>
      </footer>
    </div>
  );
}

export default Home;
