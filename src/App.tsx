import { lazy, Suspense } from "react";
import "./App.css";
import { Routes, Route, useLocation, matchPath } from "react-router-dom";
import ShoppingAssistant from "./components/assistant/ShoppingAssistant";

import Header from "./components/Header";
import PageMeta from "./components/PageMeta";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

import ScrollToHash from "./components/ScrollToHash";
import CartProvider from "./context/CartProvider";

const RiconoscimentiPage = lazy(() => import("./pages/RiconoscimentiPage"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage"));

function App() {
  const location = useLocation();

  const isNotFound =
    !matchPath("/", location.pathname) &&
    !matchPath("/riconoscimenti", location.pathname) &&
    !matchPath("/products/:id", location.pathname);

  return (
    <CartProvider>
      <PageMeta />
      <ScrollToHash />
      {!isNotFound && <Header />}

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/riconoscimenti" element={<RiconoscimentiPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {!isNotFound && <Footer />}
      {!isNotFound && <ShoppingAssistant />}
    </CartProvider>
  );
}

export default App;
