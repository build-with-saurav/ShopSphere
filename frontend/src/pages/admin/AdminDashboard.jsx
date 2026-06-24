import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Link to="/admin/products" className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Manage Products</h2>
        </Link>

        <Link to="/admin/orders" className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Manage Orders</h2>
        </Link>

        <a
          href="http://localhost:5000/api/admin/export/sales-report"
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-bold">Export CSV</h2>
        </a>
      </div>
    </div>
  );
}

export default AdminDashboard;
