
import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [sendingTelegram, setSendingTelegram] = useState(false);

  // CART
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("laptophub-cart") || "[]");
    } catch {
      return [];
    }
  });

  // LANGUAGE
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  // TRANSLATIONS
  const translations = {
    en: {
      home: "HOME",
      products: "PRODUCTS",
      laptops: "LAPTOPS",
      accessories: "ACCESSORIES",
      about: "ABOUT US",
      signIn: "SIGN IN",
      cart: "Shopping Bag",
      emptyCart: "Your shopping bag is empty.",
      continue: "CONTINUE SHOPPING",
      login: "SIGN IN",
      loginDesc:
        "Sign in to your account to enjoy a personalized shopping experience.",
      email: "EMAIL ADDRESS",
      password: "PASSWORD",
      forgot: "Forgot password?",
      loginButton: "SIGN IN",
      noAccount: "NEW TO LAPTOPHUB?",
      register: "CREATE AN ACCOUNT",
      subtotal: "Subtotal",
      total: "Total",
      checkout: "PROCEED TO CHECKOUT",
      quantity: "Items",
      or: "OR",
      passwordPlaceholder: "Enter your password",
      emailPlaceholder: "Enter your email address",
      show: "SHOW",
      hide: "HIDE",
      menu: "MENU",
      emptyDescription:
        "Discover our latest laptops and technology products.",
      close: "Close",
      remove: "REMOVE",
      free: "FREE",
      shipping: "Shipping",
      clear: "CLEAR SHOPPING BAG",
    },

    kh: {
      home: "ទំព័រដើម",
      products: "ផលិតផល",
      laptops: "កុំព្យូទ័រយួរដៃ",
      accessories: "គ្រឿងបន្ថែម",
      about: "អំពីយើង",
      signIn: "ចូលគណនី",
      cart: "កន្ត្រកទំនិញ",
      emptyCart: "កន្ត្រកទំនិញរបស់អ្នកមិនទាន់មានផលិតផលទេ។",
      continue: "បន្តការទិញទំនិញ",
      login: "ចូលគណនី",
      loginDesc:
        "ចូលគណនីរបស់អ្នក ដើម្បីទទួលបានបទពិសោធន៍ទិញទំនិញកាន់តែប្រសើរ។",
      email: "អាសយដ្ឋានអ៊ីមែល",
      password: "ពាក្យសម្ងាត់",
      forgot: "ភ្លេចពាក្យសម្ងាត់?",
      loginButton: "ចូលគណនី",
      noAccount: "មិនទាន់មានគណនី LAPTOPHUB មែនទេ?",
      register: "បង្កើតគណនី",
      subtotal: "សរុបរង",
      total: "សរុប",
      checkout: "បន្តទៅការទូទាត់",
      quantity: "ទំនិញ",
      or: "ឬ",
      passwordPlaceholder: "បញ្ចូលពាក្យសម្ងាត់",
      emailPlaceholder: "បញ្ចូលអាសយដ្ឋានអ៊ីមែល",
      show: "បង្ហាញ",
      hide: "លាក់",
      menu: "ម៉ឺនុយ",
      emptyDescription:
        "ស្វែងរកកុំព្យូទ័រយួរដៃ និងផលិតផលបច្ចេកវិទ្យាថ្មីៗរបស់យើង។",
      close: "បិទ",
      remove: "លុបចេញ",
      free: "ឥតគិតថ្លៃ",
      shipping: "ការដឹកជញ្ជូន",
      clear: "សម្អាតកន្ត្រកទំនិញ",
    },
  };

  const t = translations[language] || translations.en;

  // NAVIGATION LINKS
  const navLinks = [
    { name: t.home, href: "/" },
    { name: t.products, href: "/products" },
    { name: t.laptops, href: "/laptops" },
    { name: t.accessories, href: "/accessories" },
    { name: t.about, href: "/about" },
  ];

  // CART CALCULATIONS
  const cartCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  // SAVE CART
  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);

    try {
      localStorage.setItem(
        "laptophub-cart",
        JSON.stringify(updatedCart)
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
    }

    window.dispatchEvent(new Event("cart-updated"));
  };

  // CLOSE ALL PANELS
  const closeAll = () => {
    setMenuOpen(false);
    setCartOpen(false);
    setLoginOpen(false);
  };

  // OPEN PANEL
  const openPanel = (panel) => {
    closeAll();

    if (panel === "cart") setCartOpen(true);
    if (panel === "login") setLoginOpen(true);
    if (panel === "menu") setMenuOpen(true);
  };

  // TELEGRAM NOTIFICATION
  const sendCartNotification = async () => {
    if (sendingTelegram) return;

    setSendingTelegram(true);

    try {
      const response = await fetch(`${API_URL}/telegram/hello`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Telegram notification failed");
      }

      console.log("Telegram hello message sent successfully.");
    } catch (error) {
      console.error("Telegram connection error:", error);
    } finally {
      setSendingTelegram(false);
    }
  };

  // CART BUTTON
  const handleCartClick = () => {
    openPanel("cart");
    sendCartNotification();
  };

  // CHECKOUT
  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    setCartOpen(false);
    navigate("/payment");
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map((item) => {
      if (String(item.id) !== String(id)) return item;

      return {
        ...item,
        quantity: Math.max(
          1,
          Number(item.quantity || 1) + change
        ),
      };
    });

    saveCart(updatedCart);
  };

  // REMOVE PRODUCT
  const removeProduct = (id) => {
    saveCart(
      cartItems.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // CLEAR CART
  const clearCart = () => {
    saveCart([]);
  };

  // CHANGE LANGUAGE
  const changeLanguage = (lang) => {
    if (!translations[lang]) return;

    setLanguage(lang);

    try {
      localStorage.setItem("laptop-language", lang);
    } catch {}

    window.dispatchEvent(
      new CustomEvent("language-change", {
        detail: { language: lang },
      })
    );
  };

  // LANGUAGE LISTENER
  useEffect(() => {
    const handleLanguageChange = (event) => {
      const newLanguage =
        event.detail?.language ||
        event.detail ||
        localStorage.getItem("laptop-language") ||
        "en";

      setLanguage(newLanguage === "kh" ? "kh" : "en");
    };

    window.addEventListener(
      "language-change",
      handleLanguageChange
    );

    return () => {
      window.removeEventListener(
        "language-change",
        handleLanguageChange
      );
    };
  }, []);

  // CART UPDATE LISTENER
  useEffect(() => {
    const handleCartUpdate = () => {
      try {
        setCartItems(
          JSON.parse(
            localStorage.getItem("laptophub-cart") || "[]"
          )
        );
      } catch {
        setCartItems([]);
      }
    };

    window.addEventListener("cart-updated", handleCartUpdate);
    window.addEventListener("focus", handleCartUpdate);

    return () => {
      window.removeEventListener(
        "cart-updated",
        handleCartUpdate
      );

      window.removeEventListener("focus", handleCartUpdate);
    };
  }, []);

  // OPEN CART EVENT
  useEffect(() => {
    const handleOpenCart = () => {
      try {
        setCartItems(
          JSON.parse(
            localStorage.getItem("laptophub-cart") || "[]"
          )
        );
      } catch {
        setCartItems([]);
      }

      openPanel("cart");
    };

    window.addEventListener("open-cart", handleOpenCart);

    return () => {
      window.removeEventListener(
        "open-cart",
        handleOpenCart
      );
    };
  }, []);

  // BODY SCROLL + ESCAPE
  useEffect(() => {
    const isOpen = menuOpen || cartOpen || loginOpen;

    document.body.style.overflow = isOpen ? "hidden" : "";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeAll();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, cartOpen, loginOpen]);

  // ICONS
  const CartIcon = () => (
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
  );

  const UserIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="h-5 w-5"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
    </svg>
  );

  const CloseIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );

  // DESKTOP LINK STYLE
  const activeLinkClass = ({ isActive }) =>
    `group relative whitespace-nowrap py-2 text-[11px] font-bold tracking-wide transition duration-300 ${
      isActive
        ? "text-black"
        : "text-gray-500 hover:text-black"
    }`;

  // EXACT MATCH ACTIVE CHECK
  const getDesktopLinkClass = ({ isActive }) =>
    `${activeLinkClass({ isActive })} ${
      isActive ? "navbar-link-active" : ""
    }`;

  // MOBILE LINK STYLE
  const getMobileLinkClass = ({ isActive }) =>
    `group mb-1 flex items-center justify-between rounded-xl px-4 py-4 text-[13px] font-bold text-gray-600 transition hover:bg-gray-50 hover:text-black ${
      isActive ? "mobile-link-active" : ""
    }`;

  return (
    <div className={language === "kh" ? "font-khmer" : ""}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        body {
          overflow-x: hidden;
        }

        .laptophub-navbar {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          z-index: 9999 !important;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding-top: 20px;
          padding-bottom: 12px;
          pointer-events: none;
          isolation: isolate;
        }

        .laptophub-navbar::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: rgba(255,255,255,.10);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          mask-image: linear-gradient(
            to bottom,
            black 0%,
            rgba(0,0,0,.7) 65%,
            transparent 100%
          );
        }

        .laptophub-navbar-inner {
          pointer-events: auto;
          background: rgba(255,255,255,.94) !important;
          border: 1px solid rgba(0,0,0,.09);
          box-shadow: 0 5px 28px rgba(0,0,0,.07);
          backdrop-filter: blur(20px) saturate(180%);
        }

        .navbar-link-active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          border-radius: 10px;
          background: #000;
        }

        .navbar-link-active {
          color: #000 !important;
        }

        .mobile-link-active {
          background: #f3f3f3 !important;
          color: #000 !important;
          border-left: 3px solid #000;
        }

        @keyframes backdropShow {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .backdrop-animation {
          animation: backdropShow .25s ease both;
        }

        @keyframes popupShow {
          from {
            opacity: 0;
            transform: translateY(20px) scale(.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .popup-animation {
          animation: popupShow .4s cubic-bezier(.16,1,.3,1) both;
        }

        @keyframes cartSlide {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .cart-slide-animation {
          animation: cartSlide .4s cubic-bezier(.16,1,.3,1) both;
        }

        @keyframes menuSlide {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        .menu-slide-animation {
          animation: menuSlide .35s cubic-bezier(.16,1,.3,1) both;
        }

        .login-input {
          transition: border-color .3s ease;
        }

        .login-input:focus {
          border-color: #111;
        }

        .cart-product-image {
          transition: transform .4s ease;
        }

        .cart-product-image:hover {
          transform: scale(1.06);
        }

        @media (max-width: 380px) {
          .navbar-brand-text {
            font-size: 13px;
          }

          .laptophub-navbar {
            padding-top: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .backdrop-animation,
          .popup-animation,
          .cart-slide-animation,
          .menu-slide-animation {
            animation: none;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="laptophub-navbar px-3 sm:px-6">
        <div className="mx-auto max-w-[1100px]">
          <div className="laptophub-navbar-inner flex min-h-[70px] items-center justify-between rounded-full px-3 sm:px-6">

            {/* LOGO */}
            <NavLink
              to="/"
              end
              onClick={closeAll}
              className="group flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition duration-300 group-hover:rotate-[-8deg]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                >
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M2 20h20M8 17l-1 3m9-3 1 3" />
                </svg>
              </div>

              <div>
                <h1 className="navbar-brand-text text-[16px] font-extrabold tracking-[-.8px] text-black sm:text-lg">
                  LAPTOP<span className="text-gray-400">HUB.</span>
                </h1>

                <p className="text-[8px] font-semibold tracking-[2.2px] text-gray-400">
                  TECH STORE
                </p>
              </div>
            </NavLink>

            {/* DESKTOP LINKS */}
            <div className="hidden items-center gap-5 lg:flex xl:gap-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end
                  className={getDesktopLinkClass}
                  onClick={closeAll}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* ACTIONS */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

              {/* LANGUAGE */}
              <div className="flex h-10 items-center rounded-full border border-gray-200 bg-gray-50 p-1">
                {["en", "kh"].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => changeLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`rounded-full px-2 py-2 text-[10px] font-bold transition sm:px-2.5 ${
                      language === lang
                        ? "bg-black text-white"
                        : "text-gray-500 hover:text-black"
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* CART */}
              <button
                type="button"
                onClick={handleCartClick}
                aria-label="Shopping cart"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-black hover:bg-black hover:text-white sm:h-10 sm:w-10"
              >
                <CartIcon />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* ACCOUNT */}
              <button
                type="button"
                onClick={() => openPanel("login")}
                aria-label="Account"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-black hover:bg-black hover:text-white sm:flex"
              >
                <UserIcon />
              </button>

              {/* MOBILE MENU */}
              <button
                type="button"
                onClick={() => openPanel("menu")}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:bg-gray-700 sm:h-10 sm:w-10 lg:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* NAVBAR SPACER */}
      <div className="h-[100px]" />

      {/* BACKDROP */}
      {(menuOpen || cartOpen || loginOpen) && (
        <div
          onClick={closeAll}
          className="backdrop-animation fixed inset-0 z-[10000] bg-black/45 backdrop-blur-[3px]"
        />
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[10001] flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="cart-slide-animation flex h-full w-[440px] max-w-[92%] flex-col bg-white shadow-2xl"
          >
            {/* CART HEADER */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-6">
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-[2px] text-gray-400">
                  LAPTOPHUB
                </p>

                <h2 className="text-lg font-bold text-black">
                  {t.cart}
                </h2>

                <p className="mt-1 text-[11px] text-gray-400">
                  {cartCount} {t.quantity}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={t.close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition hover:rotate-90 hover:border-black hover:bg-black hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>

            {/* CART PRODUCTS */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                    <CartIcon />
                  </div>

                  <h3 className="text-base font-bold text-black">
                    {t.emptyCart}
                  </h3>

                  <p className="mt-2 max-w-[250px] text-xs leading-6 text-gray-400">
                    {t.emptyDescription}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate("/products");
                    }}
                    className="mt-7 rounded-full bg-black px-8 py-4 text-[10px] font-bold tracking-widest text-white transition hover:scale-[1.03] hover:bg-gray-700"
                  >
                    {t.continue}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-gray-100 pb-6"
                    >
                      <div className="h-[105px] w-[105px] shrink-0 overflow-hidden bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-product-image h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-[12px] font-bold leading-5 text-black">
                            {item.name}
                          </h3>

                          <button
                            type="button"
                            onClick={() => removeProduct(item.id)}
                            className="shrink-0 text-gray-400 transition hover:text-red-600"
                            aria-label={`Remove ${item.name}`}
                          >
                            <CloseIcon />
                          </button>
                        </div>

                        <p className="mt-2 text-[12px] font-semibold text-black">
                          $
                          {Number(item.price || 0).toLocaleString("en-US")}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                          <div className="flex h-8 items-center border border-gray-200">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="h-full w-8 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                            >
                              −
                            </button>

                            <span className="min-w-7 text-center text-[11px] font-bold text-black">
                              {item.quantity || 1}
                            </span>

                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="h-full w-8 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                            >
                              +
                            </button>
                          </div>

                          <p className="text-[11px] font-bold text-black">
                            $
                            {(
                              Number(item.price || 0) *
                              Number(item.quantity || 1)
                            ).toLocaleString("en-US")}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeProduct(item.id)}
                          className="mt-2 w-fit text-[9px] font-bold tracking-wider text-gray-400 underline underline-offset-4 transition hover:text-black"
                        >
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CART FOOTER */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 bg-white p-6">
                <div className="mb-4 flex justify-between text-xs text-gray-500">
                  <span>{t.subtotal}</span>

                  <span className="font-bold text-black">
                    ${subtotal.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="mb-5 flex justify-between text-xs text-gray-500">
                  <span>{t.shipping}</span>

                  <span className="font-semibold text-green-700">
                    {t.free}
                  </span>
                </div>

                <div className="mb-6 flex justify-between border-t border-gray-100 pt-5 text-sm font-bold text-black">
                  <span>{t.total}</span>

                  <span>${subtotal.toLocaleString("en-US")}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-full bg-black py-4 text-[10px] font-bold tracking-widest text-white transition hover:bg-gray-700"
                >
                  {t.checkout}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    navigate("/products");
                  }}
                  className="mt-3 w-full rounded-full border border-gray-200 py-4 text-[10px] font-bold tracking-widest text-black transition hover:border-black"
                >
                  {t.continue}
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-4 w-full text-center text-[9px] font-bold tracking-widest text-gray-400 transition hover:text-red-600"
                >
                  {t.clear}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="menu-slide-animation fixed left-0 top-0 z-[10001] h-full w-[290px] max-w-[85%] overflow-y-auto bg-white shadow-2xl lg:hidden">
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-6">
            <div>
              <h2 className="text-xl font-black tracking-tight">
                LAPTOP<span className="text-gray-400">HUB.</span>
              </h2>

              <p className="mt-1 text-[9px] font-bold tracking-[2px] text-gray-400">
                TECH STORE
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.close}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-black hover:text-white"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="px-5 py-7">
            <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-gray-400">
              {t.menu}
            </p>

            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end
                onClick={() => setMenuOpen(false)}
                className={getMobileLinkClass}
              >
                {link.name}

                <span className="text-gray-300 group-hover:text-black">
                  →
                </span>
              </NavLink>
            ))}

            <div className="my-6 border-t border-gray-100" />

            <button
              type="button"
              onClick={() => openPanel("login")}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-black py-4 text-xs font-bold text-white hover:bg-gray-700"
            >
              <UserIcon />
              {t.signIn}
            </button>
          </div>

          <div className="px-6 pb-8">
            <p className="text-[10px] font-medium tracking-widest text-gray-400">
              LAPTOPHUB © 2026
            </p>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {loginOpen && (
        <div
          className="backdrop-animation fixed inset-0 z-[10002] flex items-center justify-center overflow-y-auto bg-black/30 px-4 py-8 backdrop-blur-[3px]"
          onClick={() => setLoginOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="popup-animation relative my-auto w-full max-w-[460px] border border-gray-100 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLoginOpen(false)}
              aria-label={t.close}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:rotate-90 hover:border-black hover:bg-black hover:text-white"
            >
              <CloseIcon />
            </button>

            <div className="px-7 pb-9 pt-12 sm:px-12 sm:pb-12 sm:pt-14">
              <div className="mb-9 text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                  <UserIcon />
                </div>

                <p className="mb-3 text-[9px] font-bold tracking-[3px] text-gray-400">
                  LAPTOPHUB
                </p>

                <h2 className="text-[25px] font-semibold tracking-[1px] text-black sm:text-[28px]">
                  {t.login}
                </h2>

                <p className="mx-auto mt-3 max-w-[300px] text-[11px] leading-6 text-gray-500">
                  {t.loginDesc}
                </p>
              </div>

              <div className="mb-8 h-px w-full bg-gray-200" />

              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-7"
              >
                <div>
                  <label className="mb-3 block text-[10px] font-bold tracking-[1.5px] text-gray-700">
                    {t.email}
                  </label>

                  <input
                    type="email"
                    required
                    placeholder={t.emailPlaceholder}
                    className="login-input w-full border-b border-gray-300 bg-transparent px-0 py-3 text-[12px] text-black outline-none placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <label className="text-[10px] font-bold tracking-[1.5px] text-gray-700">
                      {t.password}
                    </label>

                    <button
                      type="button"
                      className="text-[10px] font-medium text-gray-500 underline underline-offset-4 hover:text-black"
                    >
                      {t.forgot}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder={t.passwordPlaceholder}
                      className="login-input w-full border-b border-gray-300 bg-transparent px-0 py-3 pr-12 text-[12px] text-black outline-none placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-wide text-gray-400 hover:text-black"
                    >
                      {showPassword ? t.hide : t.show}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-3 flex w-full items-center justify-center bg-black py-[17px] text-[10px] font-bold tracking-[2px] text-white transition hover:bg-gray-800"
                >
                  {t.loginButton}
                </button>
              </form>

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />

                <span className="text-[9px] font-semibold tracking-[2px] text-gray-400">
                  {t.or}
                </span>

                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <div className="text-center">
                <p className="mb-4 text-[9px] font-bold tracking-[1.5px] text-gray-500">
                  {t.noAccount}
                </p>

                <button
                  type="button"
                  className="w-full border border-black bg-white py-[16px] text-[10px] font-bold tracking-[2px] text-black transition hover:bg-black hover:text-white"
                >
                  {t.register}
                </button>
              </div>

              <div className="mt-9 text-center">
                <p className="text-[9px] font-medium tracking-[1.5px] text-gray-300">
                  LAPTOPHUB © 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
