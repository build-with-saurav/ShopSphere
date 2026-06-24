const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const orderRoutes = require("./routes/orderRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const couponRoutes = require("./routes/couponRoutes");
const recentlyViewedRoutes = require("./routes/recentlyViewedRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const exportRoutes = require("./routes/exportRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin/analytics", analyticsRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/recently-viewed", recentlyViewedRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/admin/export", exportRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopSphere API is running successfully",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ShopSphere backend running on port ${PORT}`);
});
