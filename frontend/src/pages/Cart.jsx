import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    const { data } = await API.get("/cart");
    setCart(data.cart);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    await API.put("/cart", { productId, quantity });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await API.delete(`/cart/${productId}`);
    fetchCart();
  };

  const total =
    cart?.items?.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0) || 0;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-8">My Cart</h1>

        {!cart?.items?.length ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <div
                  key={item._id}
                  className="bg-white p-4 rounded-xl shadow flex gap-4"
                >
                  <img
                    src={item.product.images?.[0]?.url}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h2 className="font-semibold text-lg">
                      {item.product.name}
                    </h2>

                    <p className="text-indigo-600 font-bold mt-2">
                      ₹{item.product.discountPrice || item.product.price}
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product._id,
                            item.quantity - 1
                          )
                        }
                        className="px-3 py-1 bg-gray-200 rounded"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product._id,
                            item.quantity + 1
                          )
                        }
                        className="px-3 py-1 bg-gray-200 rounded"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeItem(item.product._id)}
                        className="ml-4 text-red-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow h-fit">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>

              <p className="flex justify-between mb-3">
                <span>Total</span>
                <span className="font-bold">₹{total}</span>
              </p>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
