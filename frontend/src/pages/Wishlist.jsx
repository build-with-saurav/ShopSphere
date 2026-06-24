import { useEffect, useState } from "react";
import API from "../services/api";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const fetchWishlist = async () => {
    try {
      const { data } = await API.get("/wishlist");
      setWishlist(data.wishlist.products);
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await API.delete(`/wishlist/${productId}`);
      fetchWishlist();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

        {wishlist.length === 0 ? (
          <p>No items in wishlist.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {wishlist.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-xl shadow p-4"
              >
                <img
                  src={product.images?.[0]?.url}
                  alt={product.name}
                  className="w-full h-52 object-cover rounded-lg"
                />

                <h2 className="text-lg font-semibold mt-4">
                  {product.name}
                </h2>

                <p className="text-indigo-600 font-bold mt-2">
                  ₹{product.discountPrice || product.price}
                </p>

                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
