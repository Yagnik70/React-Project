import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Blog from "./pages/Blog";
import CartItem from "./components/CartItem";
import ProductDetails from "./pages/ProductDetails";
import LoginPage from "./pages/LoginPage";
import { AuthProvider } from "./context/AuthContext";
import ThankYou from "./pages/ThankYou";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/cartitem" element={<CartItem />} />
              <Route path="/productdetails/:id" element={<ProductDetails />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/thankyou" element={<ThankYou />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
