
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

// =====================================
// COMPONENTS
// =====================================
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Banner from "./Components/Banner";
import Whyhavelaptop from "./Components/Whyhavelaptop";
import ModelWehave from "./Components/ModelWehave";
import Footer from "./Components/Footer";

// =====================================
// PAGES
// =====================================
import Products from "./Components/Products";
import DetailsProducts from "./Components/DetailsProducts";
import Payment from "./Components/Payment";
import Laptops from "./Components/Laptops";
import Accessories from "./Components/Accessories";
import About1 from "./Components/About1";

// =====================================
// HOME PAGE
// =====================================
function Home() {
  return (
    <>
      <Hero />

      <Banner />

      <ModelWehave />

      <Whyhavelaptop />

      {/* ACCESSORIES SECTION */}
      <Accessories />
    </>
  );
}

// =====================================
// PRODUCTS PAGE
// =====================================
function ProductsPage() {
  return <Products />;
}

// =====================================
// LAPTOPS PAGE
// =====================================
function LaptopsPage() {
  return <Laptops />;
}

// =====================================
// ABOUT PAGE
// =====================================
function About() {
  return (
    <div>
     <About1></About1>
    </div>
  );
}

// =====================================
// NOT FOUND PAGE
// =====================================
function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5">
      <div className="text-center">

        <p className="text-xs font-bold tracking-[4px] text-gray-400">
          LAPTOPHUB
        </p>

        <h1 className="mt-5 text-7xl font-bold tracking-tight text-black">
          404
        </h1>

        <p className="mt-4 text-sm text-gray-500">
          Page Not Found
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-black px-8 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-gray-700"
        >
          BACK TO HOME
        </Link>

      </div>
    </main>
  );
}

// =====================================
// MAIN APP
// =====================================
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">

        {/* NAVBAR */}
        <Navbar />

        {/* ROUTES */}
        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* ALL PRODUCTS */}
          <Route
            path="/products"
            element={<ProductsPage />}
          />

          {/* PRODUCT DETAILS */}
          <Route
            path="/products/:id"
            element={<DetailsProducts />}
          />

          {/* PAYMENT */}
          <Route
            path="/payment"
            element={<Payment />}
          />

          {/* LAPTOP COLLECTION */}
          <Route
            path="/laptops"
            element={<LaptopsPage />}
          />

          {/* ACCESSORIES PAGE */}
          <Route
            path="/accessories"
            element={<Accessories />}
          />

          {/* ABOUT */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

        {/* FOOTER */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
