
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function DetailsProducts() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // LANGUAGE
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  const translations = {
    en: {
      back: "BACK TO PRODUCTS",
      home: "HOME",
      products: "PRODUCTS",
      collection: "PRODUCT COLLECTION",
      new: "NEW ARRIVAL",
      sale: "SPECIAL OFFER",
      available: "IN STOCK",
      description: "PRODUCT DESCRIPTION",
      descriptionText:
        "Discover quality technology and accessories designed to improve your everyday experience.",
      price: "PRICE",
      quantity: "QUANTITY",
      add: "ADD TO CART",
      subtotal: "SUBTOTAL",
      shipping: "SHIPPING",
      free: "FREE",
      total: "TOTAL",
      specifications: "PRODUCT INFORMATION",
      category: "Category",
      brand: "Brand",
      rating: "Customer Rating",
      warranty: "Warranty",
      warrantyValue: "1 Year",
      productId: "Product ID",
      added: "Added to your shopping bag!",
      notFound: "Product Not Found",
      notFoundText:
        "The product could not be found. Please return to the collection.",
    },

    kh: {
      back: "ត្រឡប់ទៅផលិតផល",
      home: "ទំព័រដើម",
      products: "ផលិតផល",
      collection: "បណ្តុំផលិតផល",
      new: "ផលិតផលថ្មី",
      sale: "ការផ្តល់ជូនពិសេស",
      available: "មានក្នុងស្តុក",
      description: "ការពិពណ៌នាអំពីផលិតផល",
      descriptionText:
        "ស្វែងយល់ពីផលិតផលបច្ចេកវិទ្យា និងគ្រឿងបន្ថែមដែលមានគុណភាព សម្រាប់ការប្រើប្រាស់ប្រចាំថ្ងៃរបស់អ្នក។",
      price: "តម្លៃ",
      quantity: "ចំនួន",
      add: "បន្ថែមទៅកន្ត្រក",
      subtotal: "តម្លៃសរុបរង",
      shipping: "ការដឹកជញ្ជូន",
      free: "ឥតគិតថ្លៃ",
      total: "តម្លៃសរុប",
      specifications: "ព័ត៌មានផលិតផល",
      category: "ប្រភេទ",
      brand: "ម៉ាក",
      rating: "ការវាយតម្លៃ",
      warranty: "ការធានា",
      warrantyValue: "១ ឆ្នាំ",
      productId: "លេខសម្គាល់ផលិតផល",
      added: "បានបន្ថែមទៅក្នុងកន្ត្រកទំនិញ!",
      notFound: "រកមិនឃើញផលិតផលទេ",
      notFoundText:
        "មិនអាចរកឃើញផលិតផលនេះទេ។ សូមត្រឡប់ទៅមើលផលិតផលវិញ។",
    },
  };

  const t = translations[language] || translations.en;

  // LANGUAGE LISTENER
  useEffect(() => {
    const handleLanguageChange = (event) => {
      const lang =
        event.detail?.language ||
        event.detail ||
        localStorage.getItem("laptop-language") ||
        "en";

      setLanguage(lang === "kh" ? "kh" : "en");
    };

    window.addEventListener("language-change", handleLanguageChange);

    return () => {
      window.removeEventListener("language-change", handleLanguageChange);
    };
  }, []);

  // KEEP LANGUAGE IN SYNC
  useEffect(() => {
    try {
      localStorage.setItem("laptop-language", language);
      document.documentElement.lang = language;
    } catch (error) {
      console.error("Language storage error:", error);
    }
  }, [language]);

  // SCROLL TO TOP
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setQuantity(1);
    setAdded(false);
  }, [id]);

  // GET PRODUCT FROM ROUTER STATE OR LOCAL STORAGE
  const product = useMemo(() => {
    const stateProduct = location.state?.product;

    // First priority: product passed from Laptops or Accessories page
    if (
      stateProduct &&
      String(stateProduct.id) === String(id)
    ) {
      return stateProduct;
    }

    // Second priority: saved product in localStorage
    try {
      const savedProduct = JSON.parse(
        localStorage.getItem("laptophub-selected-product") || "null"
      );

      if (
        savedProduct &&
        String(savedProduct.id) === String(id)
      ) {
        return savedProduct;
      }
    } catch (error) {
      console.error("Unable to read saved product:", error);
    }

    return null;
  }, [id, location.state]);

  // NORMALIZE PRODUCT INFORMATION
  const specifications = useMemo(() => {
    if (!product) return [];

    // Accessories already have a specs array
    if (Array.isArray(product.specs) && product.specs.length > 0) {
      return product.specs;
    }

    // Laptop cards use separate specification fields
    return [
      product.processor,
      product.ram,
      product.storage,
      product.display,
    ].filter(Boolean);
  }, [product]);

  const subtotal = product
    ? Number(product.price || 0) * quantity
    : 0;

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);
  };

  // BACK BUTTON
  const handleBackToProducts = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/products");
    }
  };

  // ADD TO CART
  const handleAddToCart = () => {
    if (!product) return;

    try {
      const currentCart = JSON.parse(
        localStorage.getItem("laptophub-cart") || "[]"
      );

      const productId = String(product.id);

      const existingProduct = currentCart.find(
        (item) => String(item.id) === productId
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = currentCart.map((item) =>
          String(item.id) === productId
            ? {
                ...item,
                quantity:
                  Number(item.quantity || 0) + quantity,
              }
            : item
        );
      } else {
        updatedCart = [
          ...currentCart,
          {
            ...product,
            id: productId,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity,
          },
        ];
      }

      localStorage.setItem(
        "laptophub-cart",
        JSON.stringify(updatedCart)
      );

      // UPDATE NAVBAR CART
      window.dispatchEvent(new Event("cart-updated"));

      // OPEN NAVBAR CART DRAWER
      window.dispatchEvent(new Event("open-cart"));

      setAdded(true);

      window.setTimeout(() => {
        setAdded(false);
      }, 2500);
    } catch (error) {
      console.error("Unable to update shopping cart:", error);
    }
  };

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <main
        className={`flex min-h-[75vh] flex-col items-center justify-center bg-white px-5 text-center ${
          language === "kh" ? "font-khmer" : ""
        }`}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

          .font-khmer {
            font-family: 'Kantumruy Pro', sans-serif;
          }
        `}</style>

        <p className="text-[10px] font-bold tracking-[3px] text-gray-400">
          LAPTOPHUB.
        </p>

        <h2 className="mt-5 text-3xl font-semibold text-black">
          {t.notFound}
        </h2>

        <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
          {t.notFoundText}
        </p>

        <button
          onClick={handleBackToProducts}
          className="mt-8 bg-black px-8 py-4 text-[10px] font-bold tracking-[2px] text-white transition hover:bg-gray-700"
        >
          {t.back}
        </button>
      </main>
    );
  }

  // PRODUCT DETAIL PAGE
  return (
    <main
      className={`min-h-screen overflow-hidden bg-white px-4 pb-24 pt-8 text-black sm:px-6 lg:px-10 ${
        language === "kh" ? "font-khmer" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        @keyframes detailFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes detailFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes detailImageIn {
          from {
            opacity: 0;
            transform: scale(1.06);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .detail-fade-up {
          animation: detailFadeUp .75s cubic-bezier(.2,.7,.2,1) both;
        }

        .detail-fade-in {
          animation: detailFadeIn .8s ease both;
        }

        .detail-image {
          animation: detailImageIn .9s cubic-bezier(.2,.7,.2,1) both;
          transition: transform .7s ease;
        }

        .detail-image:hover {
          transform: scale(1.04);
        }

        .detail-information {
          animation: detailFadeUp .8s cubic-bezier(.2,.7,.2,1) both;
          animation-delay: .12s;
        }

        .detail-delay-1 { animation-delay: .1s; }
        .detail-delay-2 { animation-delay: .2s; }
        .detail-delay-3 { animation-delay: .3s; }
        .detail-delay-4 { animation-delay: .4s; }

        .detail-spec {
          animation: detailFadeUp .7s ease both;
          transition: background .3s ease, border-color .3s ease, transform .3s ease;
        }

        .detail-spec:hover {
          transform: translateY(-3px);
          background: #fff;
          border-color: #d1d5db;
        }

        .detail-button {
          transition: background .3s ease, transform .3s ease, box-shadow .3s ease;
        }

        .detail-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(0,0,0,.12);
        }

        .detail-button:active {
          transform: scale(.98);
        }

        @media (prefers-reduced-motion: reduce) {
          .detail-fade-up,
          .detail-fade-in,
          .detail-image,
          .detail-information,
          .detail-spec {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px]">

        {/* BREADCRUMB */}
        <div className="detail-fade-in mb-8 flex flex-wrap items-center gap-3 text-[9px] font-bold tracking-widest text-gray-400">
          <button
            onClick={() => navigate("/")}
            className="transition hover:text-black"
          >
            {t.home}
          </button>

          <span>/</span>

          <button
            onClick={handleBackToProducts}
            className="transition hover:text-black"
          >
            {t.products}
          </button>

          <span>/</span>

          <span className="max-w-[220px] truncate text-black">
            {product.name}
          </span>
        </div>

        {/* BACK BUTTON */}
        <button
          onClick={handleBackToProducts}
          className="detail-fade-up mb-9 flex items-center gap-3 text-[10px] font-bold tracking-widest text-gray-500 transition hover:gap-5 hover:text-black"
        >
          <span className="text-lg">←</span>
          {t.back}
        </button>

        {/* PRODUCT DETAILS */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

          {/* PRODUCT IMAGE */}
          <div className="detail-fade-in relative h-fit overflow-hidden bg-[#f5f5f5]">
            <div className="absolute left-5 top-5 z-10 bg-black px-4 py-2 text-[9px] font-bold tracking-widest text-white">
              {String(product.badge || "").toLowerCase() === "sale" ||
              String(product.tag || "").toLowerCase().includes("sale")
                ? t.sale
                : t.new}
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="detail-image aspect-[4/3] w-full object-cover"
            />
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="detail-information flex flex-col justify-center">

            <p className="detail-fade-up detail-delay-1 mb-5 text-[10px] font-bold tracking-[3px] text-gray-400">
              LAPTOPHUB. / {t.collection}
            </p>

            <p className="mb-3 text-[9px] font-bold tracking-[2px] text-gray-400">
              {product.brand || "LAPTOPHUB"}
            </p>

            <h1 className="detail-fade-up detail-delay-2 text-3xl font-semibold leading-tight tracking-tight text-black sm:text-5xl">
              {product.name}
            </h1>

            {/* CATEGORY */}
            <p className="mt-4 text-[10px] font-bold tracking-widest text-gray-400">
              {String(product.category || "Product").toUpperCase()}
            </p>

            {/* PRICE */}
            <div className="detail-fade-up detail-delay-2 my-8 border-y border-gray-100 py-7">
              <p className="mb-3 text-[9px] font-bold tracking-widest text-gray-400">
                {t.price}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl font-semibold text-black">
                  {formatPrice(product.price)}
                </span>

                {Number(product.oldPrice) > Number(product.price) && (
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-600" />
                {t.available}
              </p>
            </div>

            {/* DESCRIPTION */}
            <div className="detail-fade-up detail-delay-3 mb-8">
              <h3 className="mb-3 text-[10px] font-bold tracking-[2px] text-black">
                {t.description}
              </h3>

              <p className="text-xs leading-7 text-gray-500">
                {product.description || t.descriptionText}
              </p>
            </div>

            {/* QUANTITY */}
            <div className="detail-fade-up detail-delay-3 mb-8">
              <p className="mb-4 text-[10px] font-bold tracking-widest text-black">
                {t.quantity}
              </p>

              <div className="flex h-12 w-[145px] items-center justify-between border border-gray-200">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  className="h-full w-12 text-lg text-gray-500 transition hover:bg-gray-100 hover:text-black"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="text-sm font-bold text-black">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.min(10, current + 1))
                  }
                  className="h-full w-12 text-lg text-gray-500 transition hover:bg-gray-100 hover:text-black"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* ADD TO CART */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="detail-button detail-fade-up detail-delay-4 flex w-full items-center justify-center gap-3 bg-black py-5 text-[10px] font-bold tracking-[2px] text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
              >
                <path d="M3 3h2l2.5 12h11l2-8H6" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>

              {added ? t.added : t.add}
            </button>

            {/* ORDER SUMMARY */}
            <div className="detail-fade-up detail-delay-4 mt-8 border-t border-gray-100 pt-6">
              <div className="flex justify-between text-xs text-gray-500">
                <span>{t.subtotal}</span>

                <span className="font-bold text-black">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="mt-4 flex justify-between text-xs text-gray-500">
                <span>{t.shipping}</span>
                <span>{t.free}</span>
              </div>

              <div className="mt-5 flex justify-between border-t border-gray-100 pt-5 text-sm font-bold text-black">
                <span>{t.total}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT SPECIFICATIONS */}
        <section className="detail-fade-up mt-20 border-t border-gray-100 pt-12">
          <p className="mb-3 text-[9px] font-bold tracking-[3px] text-gray-400">
            LAPTOPHUB.
          </p>

          <h2 className="mb-8 text-2xl font-semibold text-black">
            {t.specifications}
          </h2>

          <div className="grid grid-cols-1 border border-gray-100 sm:grid-cols-2">
            {[
              [t.category, product.category || "General"],
              [t.brand, product.brand || "LAPTOPHUB"],
              [t.warranty, t.warrantyValue],
              [t.productId, String(product.id)],
            ].map(([label, value], index) => (
              <div
                key={label}
                style={{ animationDelay: `${index * 100}ms` }}
                className="detail-spec flex items-center justify-between gap-4 border-b border-gray-100 px-5 py-5 text-xs sm:px-7"
              >
                <span className="text-gray-400">{label}</span>

                <span className="text-right font-bold text-black">
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* SPECS */}
          {specifications.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specifications.map((spec, index) => (
                <div
                  key={`${spec}-${index}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="detail-spec flex min-h-[90px] items-center justify-center border border-gray-100 bg-gray-50 p-5 text-center"
                >
                  <p className="text-[9px] font-bold tracking-wider text-gray-700">
                    {spec}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="detail-fade-up mt-20 flex flex-col justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:items-center">
          <h3 className="text-lg font-semibold">
            LAPTOP<span className="text-gray-400">HUB.</span>
          </h3>

          <p className="text-[9px] tracking-widest text-gray-400">
            SECURE SHOPPING EXPERIENCE
          </p>
        </footer>
      </div>
    </main>
  );
}

export default DetailsProducts;
