import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition p-4 border">
      <div className="relative">
        <img
          src={product.images?.[0]?.url}
          alt={product.name}
          className="w-full h-56 object-cover rounded-xl"
        />
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
          {product.badge}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-sm text-slate-500">{product.category}</p>
        <h3 className="text-lg font-semibold text-slate-800">{product.name}</h3>
        <p className="text-sm text-slate-500">{product.brand}</p>

        <div className="flex items-center gap-3 mt-3">
          <span className="text-xl font-bold text-indigo-600">
            ₹{product.discountPrice || product.price}
          </span>
          {product.discountPrice > 0 && (
            <span className="line-through text-slate-400">₹{product.price}</span>
          )}
        </div>

        <div className="flex justify-between mt-4">
          <Link
            to={`/products/${product._id}`}
            className="text-indigo-600 font-medium"
          >
            View Details
          </Link>
          <span className="text-sm text-slate-500">⭐ {product.rating}</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
