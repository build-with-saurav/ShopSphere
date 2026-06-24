import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          ShopSphere
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-slate-700 hover:text-indigo-600">
            Home
          </Link>

          {token && (
            <>
              <Link
                to="/cart"
                className="text-slate-700 hover:text-indigo-600"
              >
                Cart
              </Link>

              <Link
                to="/wishlist"
                className="text-slate-700 hover:text-indigo-600"
              >
                Wishlist
              </Link>
            </>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="text-slate-700 hover:text-indigo-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {user?.role === "admin" ? (
                <Link
                  to="/dashboard"
                  className="text-slate-700 hover:text-indigo-600"
                >
                  Admin Panel
                </Link>
              ) : (
                <Link
                  to="/dashboard"
                  className="text-slate-700 hover:text-indigo-600"
                >
                  My Orders
                </Link>
              )}

              <Link to="/profile" className="flex items-center gap-3">
                <div className="bg-indigo-100 text-indigo-700 px-3 py-2 rounded-full font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="text-sm font-semibold">{user?.name}</p>
                  <p className="text-xs text-slate-500">{user?.role}</p>
                </div>
              </Link>

              <button
                onClick={logoutHandler}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
