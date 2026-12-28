import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import PageTransition from "./components/PageTransition.jsx";
import { CartProvider } from "./cart.jsx";
import { AuthProvider } from "./auth.jsx";
import Home from "./pages/Home.jsx";
import Categories from "./pages/Categories.jsx";
import Products from "./pages/Products.jsx";
import Search from "./pages/Search.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import PaymentFailed from "./pages/PaymentFailed.jsx";
import Login from "./pages/Login.jsx";
import CompleteProfile from "./pages/CompleteProfile.jsx";
import Account from "./pages/Account.jsx";
import Orders from "./pages/Orders.jsx";
import OrderDetail from "./pages/OrderDetail.jsx";
import Addresses from "./pages/Addresses.jsx";
import AddressForm from "./pages/AddressForm.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Rewards from "./pages/Rewards.jsx";
import { Contact, About, LegalDocuments } from "./pages/InfoPages.jsx";
import { io } from "socket.io-client";
import { getToken, resolveApiBase } from "./api.js";

function RealtimeBridge() {
  const [token, setCurrentToken] = useState(() => getToken());
  useEffect(() => {
    if (!token || import.meta.env.VITE_ENABLE_SOCKET === "false") return undefined;
    const base = resolveApiBase();
    const socket = io(base || undefined, {
      auth: { token },
      transports: ["websocket", "polling"],
      reconnectionAttempts: 2,
    });
    const notify = (payload) => window.dispatchEvent(new CustomEvent("axkart:order-updated", { detail: payload }));
    socket.on("order:created", notify);
    socket.on("order:updated", notify);
    return () => socket.disconnect();
  }, [token]);
  useEffect(() => {
    const sync = () => setCurrentToken(getToken());
    window.addEventListener("axkart:auth-changed", sync);
    return () => window.removeEventListener("axkart:auth-changed", sync);
  }, []);
  return null;
}

function BackBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  if (pathname === "/") return null;
  return (
    <div className="container back-bar-wrap">
      <button
        type="button"
        className="back-nav-btn"
        onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}
      >
        <ArrowLeft size={15} />
        <span>Back</span>
      </button>
    </div>
  );
}

export default function App() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, search]);

  return (
    <AuthProvider>
      <CartProvider>
        <RealtimeBridge />
        <Header />
        <main id="main">
          <BackBar />
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/products" element={<Products />} />
              <Route path="/search" element={<Search />} />
              <Route path="/product" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/payment-failed" element={<PaymentFailed />} />
              <Route path="/login" element={<Login />} />
              <Route path="/complete-profile" element={<CompleteProfile />} />
              <Route path="/account" element={<Account />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/detail" element={<OrderDetail />} />
              <Route path="/orders/:orderId" element={<OrderDetail />} />
              <Route path="/addresses" element={<Addresses />} />
              <Route path="/address-form" element={<AddressForm />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/legal-documents" element={<LegalDocuments />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </PageTransition>
        </main>
        <Footer />
      </CartProvider>
    </AuthProvider>
  );
}
