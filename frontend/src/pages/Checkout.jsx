import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const fetchCart = async () => {
    const { data } = await API.get("/cart");
    setCart(data.cart);

    const total =
      data.cart?.items?.reduce((sum, item) => {
        const price = item.product.discountPrice || item.product.price;
        return sum + price * item.quantity;
      }, 0) || 0;

    setFinalAmount(total);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const cartTotal =
    cart?.items?.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0) || 0;

  const applyCoupon = async () => {
    try {
      const { data } = await API.post("/coupons/validate", {
        code: couponCode,
        orderAmount: cartTotal,
      });

      setDiscount(data.discountAmount);
      setFinalAmount(data.finalAmount);
      alert("Coupon applied successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid coupon");
    }
  };

  const placeOrder = async () => {
    try {
      const paymentStatus =
        paymentMethod === "Cash on Delivery" ? "Pending" : "Paid";

      await API.post("/orders", {
        shippingAddress,
        paymentMethod,
        paymentStatus,
        couponCode,
        discountAmount: discount,
        finalAmount,
      });

      alert(
        paymentMethod === "Cash on Delivery"
          ? "Order placed with Cash on Delivery"
          : "Payment successful and order placed"
      );

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Order failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center py-10">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>

        {Object.keys(shippingAddress).map((field) => (
          <input
            key={field}
            placeholder={field}
            value={shippingAddress[field]}
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                [field]: e.target.value,
              })
            }
            className="w-full border px-4 py-3 rounded-lg mb-4"
          />
        ))}

        <div className="bg-slate-50 p-5 rounded-xl mt-4 mb-6">
          <h2 className="text-xl font-semibold mb-4">Apply Coupon</h2>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 border px-4 py-3 rounded-lg"
            />

            <button
              onClick={applyCoupon}
              className="bg-yellow-500 text-white px-5 rounded-lg"
            >
              Apply
            </button>
          </div>

          <p className="text-sm text-slate-500 mt-2">
            Try coupon: WELCOME10
          </p>
        </div>

        <div className="bg-slate-50 p-5 rounded-xl mb-6">
          <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

          {["Cash on Delivery", "UPI", "Card", "Net Banking"].map((method) => (
            <label
              key={method}
              className={`block border rounded-lg px-4 py-3 mb-3 cursor-pointer ${
                paymentMethod === method
                  ? "border-indigo-600 bg-indigo-50"
                  : "border-slate-200"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value={method}
                checked={paymentMethod === method}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mr-3"
              />
              {method}
            </label>
          ))}

          {paymentMethod !== "Cash on Delivery" && (
            <p className="text-sm text-green-600 mt-2">
              Demo payment will be marked as successful.
            </p>
          )}
        </div>

        <div className="bg-slate-100 p-5 rounded-xl mb-6">
          <p className="flex justify-between">
            <span>Cart Total:</span>
            <strong>₹{cartTotal}</strong>
          </p>

          <p className="flex justify-between mt-2">
            <span>Discount:</span>
            <strong>₹{discount}</strong>
          </p>

          <p className="flex justify-between mt-2">
            <span>Payment:</span>
            <strong>{paymentMethod}</strong>
          </p>

          <p className="flex justify-between mt-2 text-lg">
            <span>Final Amount:</span>
            <strong>₹{finalAmount}</strong>
          </p>
        </div>

        <button
          onClick={placeOrder}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          {paymentMethod === "Cash on Delivery" ? "Place Order" : "Pay & Place Order"}
        </button>
      </div>
    </div>
  );
}

export default Checkout;
