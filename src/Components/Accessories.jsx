
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const ACCESSORIES = [
  {
    id: "accessory-001",
    name: "Wireless Mouse",
    brand: "LOGITECH",
    category: "Mouse",
    price: 49,
    oldPrice: 59,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=900",
    description: "Comfortable wireless mouse for everyday productivity.",
    specs: ["Wireless", "Bluetooth", "Ergonomic Design", "Long Battery Life"],
    badge: "new",
  },
  {
    id: "accessory-002",
    name: "Mechanical Keyboard",
    brand: "KEYCHRON",
    category: "Keyboard",
    price: 89,
    oldPrice: 109,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=900",
    description: "Premium mechanical keyboard with a modern design.",
    specs: ["Mechanical Switches", "Wireless", "RGB Lighting", "USB-C"],
    badge: "sale",
  },
  {
    id: "accessory-003",
    name: "Laptop Backpack",
    brand: "TECH GEAR",
    category: "Bags",
    price: 69,
    oldPrice: 79,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    description: "A practical backpack designed for carrying your laptop.",
    specs: ["Water Resistant", "Laptop Protection", "Lightweight", "Multiple Pockets"],
    badge: "new",
  },
  {
    id: "accessory-004",
    name: "USB-C Hub",
    brand: "ANKER",
    category: "Adapters",
    price: 39,
    oldPrice: 49,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=900",
    description: "Expand your laptop connectivity with a compact USB-C hub.",
    specs: ["USB-C", "HDMI", "USB 3.0", "Compact Design"],
    badge: "sale",
  },
  {
    id: "accessory-005",
    name: "Wireless Headphones",
    brand: "SONY",
    category: "Audio",
    price: 129,
    oldPrice: 149,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    description: "Enjoy your favorite audio with comfortable headphones.",
    specs: ["Wireless", "Noise Reduction", "Bluetooth", "Rechargeable"],
    badge: "new",
  },
  {
    id: "accessory-006",
    name: "Laptop Stand",
    brand: "DESK PRO",
    category: "Stands",
    price: 35,
    oldPrice: 45,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900",
    description: "A clean and practical stand for your workspace.",
    specs: ["Adjustable", "Aluminum", "Portable", "Stable Design"],
    badge: "sale",
  },
  {
    id: "accessory-007",
    name: "Gaming Mouse",
    brand: "RAZER",
    category: "Mouse",
    price: 79,
    oldPrice: 99,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=900",
    description: "A responsive gaming mouse for everyday gaming.",
    specs: ["High Precision", "RGB Lighting", "Gaming Design", "USB"],
    badge: "new",
  },
  {
    id: "accessory-008",
    name: "Laptop Sleeve",
    brand: "TECH GEAR",
    category: "Bags",
    price: 29,
    oldPrice: 39,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
    description: "Protect your laptop with a simple and stylish sleeve.",
    specs: ["Soft Interior", "Lightweight", "Protective", "Portable"],
    badge: "sale",
  },
];

const TRANSLATIONS = {
  en: {
    eyebrow: "LAPTOPHUB / ACCESSORIES",
    title: "Accessories.",
    subtitle: "Complete your setup.",
    description: "Discover essential accessories designed to improve your everyday technology experience.",
    search: "Search accessories...",
    all: "ALL PRODUCTS",
    categories: "CATEGORIES",
    results: "PRODUCTS",
    sort: "SORT BY",
    featured: "Featured",
    low: "Price: Low to High",
    high: "Price: High to Low",
    view: "VIEW DETAILS",
    sale: "SPECIAL OFFER",
    new: "NEW ARRIVAL",
    empty: "No accessories found.",
    free: "FREE SHIPPING ON ALL ORDERS",
    collection: "OUR COLLECTION",
    explore: "Find your perfect accessories.",
  },
  kh: {
    eyebrow: "LAPTOPHUB / គ្រឿងបន្ថែម",
    title: "គ្រឿងបន្ថែម។",
    subtitle: "បំពេញការរៀបចំរបស់អ្នក។",
    description: "ស្វែងរកគ្រឿងបន្ថែមដែលជួយបង្កើនបទពិសោធន៍ប្រើប្រាស់បច្ចេកវិទ្យាប្រចាំថ្ងៃរបស់អ្នក។",
    search: "ស្វែងរកគ្រឿងបន្ថែម...",
    all: "ផលិតផលទាំងអស់",
    categories: "ប្រភេទផលិតផល",
    results: "ផលិតផល",
    sort: "តម្រៀបតាម",
    featured: "ពេញនិយម",
    low: "តម្លៃ: ទាបទៅខ្ពស់",
    high: "តម្លៃ: ខ្ពស់ទៅទាប",
    view: "មើលព័ត៌មាន",
    sale: "ការផ្តល់ជូនពិសេស",
    new: "ផលិតផលថ្មី",
    empty: "រកមិនឃើញផលិតផលទេ។",
    free: "ដឹកជញ្ជូនឥតគិតថ្លៃ",
    collection: "ផលិតផលរបស់យើង",
    explore: "ស្វែងរកគ្រឿងបន្ថែមដែលសាកសមនឹងអ្នក។",
  },
};

const CATEGORIES = [
  "All",
  "Mouse",
  "Keyboard",
  "Bags",
  "Adapters",
  "Audio",
  "Stands",
];

function Icon({ name, className = "h-5 w-5" }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    filter: <path d="M4 7h16M7 12h10m-7 5h4" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

function Accessories() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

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

  // SCROLL TO TOP
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // FILTER AND SORT
  const filteredProducts = useMemo(() => {
    let result = [...ACCESSORIES];

    if (category !== "All") {
      result = result.filter((item) => item.category === category);
    }

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) ||
          item.brand.toLowerCase().includes(keyword) ||
          item.category.toLowerCase().includes(keyword)
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, search, sort]);

  // OPEN PRODUCT DETAILS
  const handleProductClick = (product) => {
    localStorage.setItem(
      "laptophub-selected-product",
      JSON.stringify(product)
    );

    navigate(`/products/${product.id}`, {
      state: { product },
    });

    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <main
      className={`min-h-screen w-full overflow-hidden bg-white text-black ${
        language === "kh" ? "font-khmer" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        @keyframes accessoriesFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes accessoriesImage {
          from { opacity: 0; transform: scale(1.08); }
          to { opacity: 1; transform: scale(1); }
        }

        .accessories-fade {
          animation: accessoriesFade .75s cubic-bezier(.2,.7,.2,1) both;
        }

        .accessories-card {
          animation: accessoriesFade .7s ease both;
          transition: transform .35s ease;
        }

        .accessories-card:hover {
          transform: translateY(-6px);
        }

        .accessories-card img {
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }

        .accessories-card:hover img {
          transform: scale(1.07);
        }

        .accessories-image {
          animation: accessoriesImage .8s ease both;
        }

        .accessories-btn {
          transition: all .3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .accessories-fade,
          .accessories-card,
          .accessories-image {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative w-full border-b border-gray-100 px-4 pb-14 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="accessories-fade flex items-center gap-2 text-[9px] font-bold tracking-[3px] text-gray-400">
            {t.eyebrow}
          </div>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
            <div>
              <h1 className="accessories-fade text-5xl font-semibold tracking-[-3px] sm:text-7xl lg:text-8xl">
                {t.title}
              </h1>

              <p className="accessories-fade mt-5 text-lg font-medium text-gray-500 sm:text-2xl">
                {t.subtitle}
              </p>
            </div>

            <div className="accessories-fade lg:pb-2">
              <p className="max-w-[440px] text-sm leading-8 text-gray-500">
                {t.description}
              </p>
            </div>
          </div>

          {/* PROMO */}
          <div className="accessories-fade mt-10 flex flex-col justify-between gap-4 border-y border-gray-100 py-5 sm:mt-12 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-black"></span>
              <p className="text-[9px] font-bold tracking-[2px]">
                {t.free}
              </p>
            </div>

            <p className="text-[9px] font-bold tracking-[2px] text-gray-400">
              LAPTOPHUB. / 2026 COLLECTION
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1400px]">

          {/* SECTION TITLE */}
          <div className="accessories-fade mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] font-bold tracking-[3px] text-gray-400">
                {t.collection}
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
                {t.explore}
              </h2>
            </div>

            <p className="text-[10px] font-bold tracking-widest text-gray-400">
              {filteredProducts.length} {t.results}
            </p>
          </div>

          {/* SEARCH AND SORT */}
          <div className="mb-7 flex flex-col gap-4 border-y border-gray-100 py-5 md:mb-8 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-[350px]">
              <Icon
                name="search"
                className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.search}
                className="w-full border-b border-gray-200 bg-transparent py-3 pl-7 pr-3 text-xs outline-none transition focus:border-black"
              />
            </div>

            <div className="flex items-center gap-3">
              <Icon name="filter" className="h-4 w-4 text-gray-400" />

              <span className="text-[9px] font-bold tracking-widest text-gray-400">
                {t.sort}
              </span>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="min-w-0 flex-1 border-b border-gray-200 bg-white py-3 text-[10px] font-bold outline-none md:flex-none"
              >
                <option value="featured">{t.featured}</option>
                <option value="low">{t.low}</option>
                <option value="high">{t.high}</option>
              </select>
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mb-8 sm:mb-10">
            <p className="mb-4 text-[9px] font-bold tracking-[2px] text-gray-400">
              {t.categories}
            </p>

            <div className="flex gap-2 overflow-x-auto pb-3">
              {CATEGORIES.map((item) => {
                const active = category === item;

                return (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`accessories-btn shrink-0 rounded-full border px-4 py-3 text-[8px] font-bold tracking-widest sm:px-5 sm:text-[9px] ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white text-gray-500 hover:border-black hover:text-black"
                    }`}
                  >
                    {item === "All" ? t.all : item.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <article
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleProductClick(product);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  style={{
                    animationDelay: `${index * 80}ms`,
                  }}
                  className="accessories-card group min-w-0 cursor-pointer text-left outline-none"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden rounded-sm bg-[#f5f5f5]">
                    <div className="absolute left-2 top-2 z-10 bg-white px-2 py-1.5 text-[7px] font-bold tracking-wider sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-[8px] sm:tracking-widest">
                      {product.badge === "sale" ? t.sale : t.new}
                    </div>

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="accessories-image aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  {/* PRODUCT INFORMATION */}
                  <div className="pt-3 sm:pt-5">
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate text-[7px] font-bold tracking-wider text-gray-400 sm:text-[8px] sm:tracking-[2px]">
                        {product.brand}
                      </p>

                      <p className="truncate text-[7px] font-bold tracking-wider text-gray-400 sm:text-[8px] sm:tracking-widest">
                        {product.category.toUpperCase()}
                      </p>
                    </div>

                    <h3 className="mt-2 min-h-[36px] text-xs font-semibold leading-5 tracking-tight text-black transition group-hover:text-gray-500 sm:mt-3 sm:min-h-0 sm:text-sm">
                      {product.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
                      <span className="text-sm font-bold sm:text-base">
                        ${product.price.toLocaleString("en-US")}
                      </span>

                      <span className="text-[10px] text-gray-400 line-through sm:text-xs">
                        ${product.oldPrice.toLocaleString("en-US")}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1 text-[8px] font-bold tracking-wider text-gray-400 transition group-hover:text-black sm:mt-5 sm:gap-2 sm:text-[9px] sm:tracking-widest">
                      {t.view}

                      <Icon
                        name="arrow"
                        className="h-3 w-3 transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <p className="text-lg font-semibold text-black">
                {t.empty}
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-xs font-bold underline underline-offset-4"
              >
                {t.all}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="border-t border-gray-100 px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[3px] text-gray-400">
              LAPTOPHUB.
            </p>

            <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-3xl">
              Technology. Made simple.
            </h2>
          </div>

          <button
            onClick={() => navigate("/products")}
            className="accessories-btn flex items-center justify-center gap-4 bg-black px-8 py-4 text-[9px] font-bold tracking-[2px] text-white hover:bg-gray-700"
          >
            EXPLORE PRODUCTS
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </section>
    </main>
  );
}

export default Accessories;
