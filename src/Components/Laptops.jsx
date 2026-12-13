
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const LAPTOPS = [
  {
    id: "laptop-001",
    name: "MacBook Pro 14",
    brand: "APPLE",
    category: "business",
    price: 1999,
    oldPrice: 2199,
    processor: "Apple M4 Pro",
    ram: "24GB",
    storage: "512GB SSD",
    display: "14.2-inch Liquid Retina",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900",
    tag: "BEST SELLER",
  },
  {
    id: "laptop-002",
    name: "MacBook Air M3",
    brand: "APPLE",
    category: "ultrabook",
    price: 1199,
    oldPrice: 1299,
    processor: "Apple M3",
    ram: "16GB",
    storage: "512GB SSD",
    display: "13.6-inch Retina",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
    tag: "POPULAR",
  },
  {
    id: "laptop-003",
    name: "ROG Zephyrus G16",
    brand: "ASUS",
    category: "gaming",
    price: 1899,
    oldPrice: 2099,
    processor: "Intel Core Ultra 9",
    ram: "32GB",
    storage: "1TB SSD",
    display: "16-inch OLED 240Hz",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900",
    tag: "GAMING",
  },
  {
    id: "laptop-004",
    name: "Dell XPS 15",
    brand: "DELL",
    category: "business",
    price: 1599,
    oldPrice: 1799,
    processor: "Intel Core Ultra 7",
    ram: "16GB",
    storage: "1TB SSD",
    display: "15.6-inch OLED",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900",
    tag: "PREMIUM",
  },
  {
    id: "laptop-005",
    name: "Lenovo Legion Pro 5",
    brand: "LENOVO",
    category: "gaming",
    price: 1499,
    oldPrice: 1699,
    processor: "AMD Ryzen 9",
    ram: "32GB",
    storage: "1TB SSD",
    display: "16-inch 165Hz",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900",
    tag: "GAMING",
  },
  {
    id: "laptop-006",
    name: "HP Spectre x360",
    brand: "HP",
    category: "ultrabook",
    price: 1399,
    oldPrice: 1549,
    processor: "Intel Core Ultra 7",
    ram: "16GB",
    storage: "1TB SSD",
    display: "14-inch OLED Touch",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900",
    tag: "NEW",
  },
];

const TRANSLATIONS = {
  en: {
    eyebrow: "LAPTOP COLLECTION",
    title: "Find your next",
    title2: "perfect laptop.",
    description:
      "Explore powerful laptops designed for work, creativity, gaming and everyday life.",
    search: "Search laptops...",
    all: "All laptops",
    gaming: "Gaming",
    business: "Business",
    ultrabook: "Ultrabook",
    featured: "Featured laptops",
    featuredDescription: "Carefully selected devices for every need.",
    products: "Products",
    sort: "Sort by",
    recommended: "Recommended",
    low: "Price: Low to High",
    high: "Price: High to Low",
    view: "View details",
    processor: "Processor",
    memory: "Memory",
    storage: "Storage",
    display: "Display",
    noProducts: "No laptops found",
    noProductsDescription:
      "Try another search or select a different category.",
    explore: "Explore collection",
    collection: "OUR COLLECTION",
  },

  kh: {
    eyebrow: "បណ្តុំកុំព្យូទ័រយួរដៃ",
    title: "ស្វែងរកកុំព្យូទ័រ",
    title2: "ដែលស័ក្តិសមសម្រាប់អ្នក។",
    description:
      "ស្វែងរកកុំព្យូទ័រដែលមានសមត្ថភាពខ្ពស់ សម្រាប់ការងារ ការរចនា ហ្គេម និងការប្រើប្រាស់ប្រចាំថ្ងៃ។",
    search: "ស្វែងរកកុំព្យូទ័រ...",
    all: "កុំព្យូទ័រទាំងអស់",
    gaming: "សម្រាប់ហ្គេម",
    business: "សម្រាប់ការងារ",
    ultrabook: "ស្រាល និងស្តើង",
    featured: "កុំព្យូទ័រណែនាំ",
    featuredDescription:
      "ជ្រើសរើសកុំព្យូទ័រដែលសាកសមនឹងតម្រូវការរបស់អ្នក។",
    products: "ផលិតផល",
    sort: "តម្រៀបតាម",
    recommended: "ណែនាំ",
    low: "តម្លៃទាបទៅខ្ពស់",
    high: "តម្លៃខ្ពស់ទៅទាប",
    view: "មើលព័ត៌មាន",
    processor: "ប្រព័ន្ធដំណើរការ",
    memory: "អង្គចងចាំ",
    storage: "ទំហំផ្ទុក",
    display: "អេក្រង់",
    noProducts: "រកមិនឃើញកុំព្យូទ័រទេ",
    noProductsDescription:
      "សូមសាកល្បងស្វែងរកម្ដងទៀត ឬជ្រើសរើសប្រភេទផ្សេង។",
    explore: "មើលផលិតផល",
    collection: "បណ្តុំផលិតផល",
  },
};

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "shrink-0",
  };

  const icons = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    cpu: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
  };

  return <svg {...common}>{icons[name]}</svg>;
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Laptops() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState(
    () => localStorage.getItem("laptop-language") || "en"
  );

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const categories = [
    { id: "all", label: t.all },
    { id: "gaming", label: t.gaming },
    { id: "business", label: t.business },
    { id: "ultrabook", label: t.ultrabook },
  ];

  // LANGUAGE LISTENER
  useEffect(() => {
    const handleLanguageChange = (event) => {
      const nextLanguage =
        event.detail === "kh" || event.detail === "en"
          ? event.detail
          : localStorage.getItem("laptop-language") || "en";

      setLanguage(nextLanguage);
    };

    window.addEventListener("language-change", handleLanguageChange);

    return () => {
      window.removeEventListener("language-change", handleLanguageChange);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("laptop-language", language);
    document.documentElement.lang = language;
  }, [language]);

  // FILTER AND SORT
  const filteredLaptops = useMemo(() => {
    let result = [...LAPTOPS];

    if (category !== "all") {
      result = result.filter((item) => item.category === category);
    }

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter((item) =>
        [
          item.name,
          item.brand,
          item.processor,
          item.category,
        ].some((value) => value.toLowerCase().includes(keyword))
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

  // OPEN DETAILS PAGE
  const openDetails = (laptop) => {
    localStorage.setItem(
      "laptophub-selected-product",
      JSON.stringify(laptop)
    );

    navigate(`/products/${laptop.id}`, {
      state: { product: laptop },
    });

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  return (
    <main className={`lh-page ${language === "kh" ? "font-khmer" : ""}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .lh-page {
          width: 100%;
          min-height: 100vh;
          background: #fff;
          color: #111;
          overflow: hidden;
          font-family: Arial, Helvetica, sans-serif;
        }

        .lh-page.font-khmer {
          font-family: "Kantumruy Pro", Arial, sans-serif;
        }

        .lh-full {
          width: 100%;
          padding-left: clamp(12px, 5vw, 80px);
          padding-right: clamp(12px, 5vw, 80px);
        }

        .lh-enter {
          animation: lhFadeUp .75s cubic-bezier(.2,.7,.2,1) both;
        }

        .lh-delay-1 { animation-delay: .1s; }
        .lh-delay-2 { animation-delay: .2s; }
        .lh-delay-3 { animation-delay: .3s; }

        @keyframes lhFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes lhFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .lh-hero-image {
          animation: lhFloat 5s ease-in-out infinite;
        }

        /* PRODUCT CARD */
        .lh-card {
          min-width: 0;
          cursor: pointer;
          transition:
            transform .35s ease,
            box-shadow .35s ease,
            border-color .35s ease;
        }

        .lh-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(0,0,0,.07);
          border-color: #d1d1d1;
        }

        .lh-card:focus-visible {
          outline: 2px solid #111;
          outline-offset: 4px;
        }

        .lh-card-image {
          transition: transform .65s cubic-bezier(.2,.7,.2,1);
        }

        .lh-card:hover .lh-card-image {
          transform: scale(1.07);
        }

        .lh-filter {
          transition: all .25s ease;
        }

        .lh-filter:hover {
          border-color: #111;
        }

        .lh-search:focus {
          outline: none;
          border-color: #111;
          box-shadow: 0 0 0 3px rgba(0,0,0,.05);
        }

        .lh-button {
          transition: all .25s ease;
        }

        .lh-button:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 639px) {
          .lh-mobile-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .lh-mobile-card-info {
            padding: 11px;
          }

          .lh-mobile-name {
            min-height: 36px;
            font-size: 12px;
            line-height: 1.45;
          }

          .lh-mobile-price {
            font-size: 14px;
          }

          .lh-mobile-old-price {
            font-size: 10px;
          }

          .lh-mobile-specs {
            font-size: 9px;
            gap: 6px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lh-page *,
          .lh-page *::before,
          .lh-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="lh-full pt-28 sm:pt-36">
        <div className="relative min-h-[390px] overflow-hidden rounded-[22px] border border-gray-200 bg-[#f7f7f7] px-5 py-10 sm:min-h-[500px] sm:rounded-[28px] sm:px-12 sm:py-16 lg:flex lg:items-center lg:px-20">
          <div className="relative z-10 max-w-[620px]">
            <div className="lh-enter mb-6 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-black" />
              <span className="text-[10px] font-bold tracking-[3px] text-gray-500">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="lh-enter lh-delay-1 text-4xl font-semibold leading-[1.12] tracking-[-2px] sm:text-6xl lg:text-7xl">
              {t.title}
              <br />
              <span className="text-gray-400">{t.title2}</span>
            </h1>

            <p className="lh-enter lh-delay-2 mt-5 max-w-[440px] text-xs leading-7 text-gray-500 sm:mt-6 sm:text-sm">
              {t.description}
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("laptop-collection")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="lh-enter lh-delay-3 lh-button mt-7 inline-flex items-center gap-3 rounded-full bg-black px-6 py-3.5 text-xs font-semibold text-white hover:bg-gray-800 sm:mt-8 sm:px-7 sm:py-4"
            >
              {t.explore}
              <Icon name="arrow" size={16} />
            </button>
          </div>

          <div className="pointer-events-none absolute -right-24 bottom-[-100px] hidden h-[550px] w-[550px] rounded-full border border-gray-200 lg:block" />
          <div className="pointer-events-none absolute -right-5 bottom-[-20px] hidden h-[390px] w-[390px] rounded-full border border-gray-200 lg:block" />

          <div className="lh-hero-image pointer-events-none absolute right-[3%] top-1/2 hidden w-[42%] -translate-y-1/2 lg:block">
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000"
              alt="Laptop collection"
              className="w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="laptop-collection"
        className="lh-full scroll-mt-24 py-14 sm:py-24"
      >
        <div className="lh-enter flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="h-[2px] w-6 bg-black" />
              <span className="text-[10px] font-bold tracking-[3px] text-gray-400">
                {t.collection}
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-[-1.5px] sm:text-5xl">
              {t.featured}
            </h2>

            <p className="mt-3 text-xs text-gray-500 sm:text-sm">
              {t.featuredDescription}
            </p>
          </div>

          <span className="text-xs text-gray-400">
            {filteredLaptops.length} {t.products}
          </span>
        </div>

        {/* SEARCH AND SORT */}
        <div className="lh-enter lh-delay-1 mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon name="search" size={18} />
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.search}
              className="lh-search h-12 w-full rounded-full border border-gray-200 bg-white pl-12 pr-5 text-sm transition-all"
            />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-12 w-full appearance-none rounded-full border border-gray-200 bg-white py-3 pl-5 pr-12 text-xs font-medium outline-none transition hover:border-black sm:w-[220px]"
            >
              <option value="default">
                {t.sort}: {t.recommended}
              </option>
              <option value="low">{t.low}</option>
              <option value="high">{t.high}</option>
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
              <Icon name="chevron" size={16} />
            </span>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="lh-enter lh-delay-2 mt-6 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.id}
              onClick={() => setCategory(item.id)}
              className={`lh-filter rounded-full border px-4 py-2.5 text-[10px] font-semibold sm:px-5 sm:py-3 sm:text-[11px] ${
                category === item.id
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-gray-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        {filteredLaptops.length > 0 ? (
          <div className="lh-mobile-grid mt-8 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredLaptops.map((laptop, index) => (
              <article
                key={laptop.id}
                role="button"
                tabIndex={0}
                onClick={() => openDetails(laptop)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openDetails(laptop);
                  }
                }}
                aria-label={`${t.view}: ${laptop.name}`}
                className="lh-card group overflow-hidden rounded-[15px] border border-gray-200 bg-white sm:rounded-[22px]"
                style={{
                  animation: "lhFadeUp .6s ease both",
                  animationDelay: `${index * 0.08}s`,
                }}
              >
                {/* IMAGE */}
                <div className="relative mx-2 mt-2 overflow-hidden rounded-[11px] bg-[#f7f7f7] sm:mx-3 sm:mt-3 sm:rounded-[16px]">
                  <span className="absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-1 text-[7px] font-bold tracking-wide sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[9px]">
                    {laptop.tag}
                  </span>

                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={laptop.image}
                      alt={laptop.name}
                      loading="lazy"
                      className="lh-card-image h-full w-full object-cover"
                    />
                  </div>

                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:bg-black group-hover:text-white sm:bottom-3 sm:right-3 sm:h-10 sm:w-10">
                    <Icon name="arrow" size={14} />
                  </span>
                </div>

                {/* PRODUCT INFORMATION */}
                <div className="lh-mobile-card-info p-3 sm:p-5">
                  <div className="text-[8px] font-bold tracking-[1.5px] text-gray-400 sm:text-[9px] sm:tracking-[2px]">
                    {laptop.brand}
                  </div>

                  <h3 className="lh-mobile-name mt-2 text-sm font-semibold leading-5 tracking-tight sm:text-lg">
                    {laptop.name}
                  </h3>

                  {/* SPECS */}
                  <div className="lh-mobile-specs mt-3 space-y-2 border-t border-gray-100 pt-3 text-[10px] text-gray-500 sm:mt-4 sm:pt-4 sm:text-[11px]">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <Icon name="cpu" size={13} />
                      <span className="truncate">{laptop.processor}</span>
                    </div>

                    <div className="flex flex-wrap justify-between gap-1">
                      <span>{laptop.ram} RAM</span>
                      <span>{laptop.storage}</span>
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="mt-4 border-t border-gray-100 pt-3 sm:mt-5 sm:pt-4">
                    <div className="lh-mobile-price text-base font-bold tracking-tight sm:text-xl">
                      {formatPrice(laptop.price)}
                    </div>

                    <div className="lh-mobile-old-price mt-1 text-[10px] text-gray-400 line-through sm:text-xs">
                      {formatPrice(laptop.oldPrice)}
                    </div>
                  </div>

                  {/* VIEW DETAILS TEXT */}
                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-[9px] font-semibold text-gray-400 transition group-hover:text-black sm:mt-4 sm:pt-4 sm:text-[10px]">
                    <span>{t.view}</span>
                    <Icon name="arrow" size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[22px] border border-dashed border-gray-300 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <Icon name="search" size={24} />
            </div>

            <h3 className="mt-5 text-xl font-semibold">
              {t.noProducts}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {t.noProductsDescription}
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              className="lh-button mt-6 rounded-full bg-black px-6 py-3 text-xs font-semibold text-white hover:bg-gray-800"
            >
              {t.explore}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
