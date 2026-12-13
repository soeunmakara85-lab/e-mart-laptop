
import React, {
  useState,
  useEffect,
  useMemo,
  useLayoutEffect,
} from "react";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  // ==========================================
  // RESTORE SCROLL POSITION
  // ==========================================

  useLayoutEffect(() => {
    const savedScroll = sessionStorage.getItem(
      "laptophub-products-scroll"
    );

    if (savedScroll !== null) {
      const position = Number(savedScroll);

      requestAnimationFrame(() => {
        window.scrollTo({
          top: position,
          left: 0,
          behavior: "instant",
        });

        sessionStorage.removeItem(
          "laptophub-products-scroll"
        );
      });
    }
  }, []);

  // ==========================================
  // LANGUAGE
  // ==========================================

  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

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

  useEffect(() => {
    localStorage.setItem("laptop-language", language);
    document.documentElement.lang = language;
  }, [language]);

  // ==========================================
  // STATES
  // ==========================================

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");

  // ==========================================
  // TRANSLATIONS
  // ==========================================

  const translations = {
    en: {
      label: "OUR COLLECTION",
      title: "Explore Our Laptops.",
      description:
        "Discover powerful laptops designed for work, gaming, creativity, and everyday productivity.",
      search: "Search laptops...",
      all: "ALL PRODUCTS",
      gaming: "GAMING",
      business: "BUSINESS",
      creator: "CREATOR",
      student: "STUDENT",
      products: "Products",
      sale: "SPECIAL OFFER",
      new: "NEW ARRIVAL",
      featured: "FEATURED PRODUCTS",
      result: "products found",
      empty: "No products found.",
      sort: "Sort by",
      popular: "Most Popular",
      low: "Price: Low to High",
      high: "Price: High to Low",
      view: "VIEW DETAILS",
      collection: "LAPTOP COLLECTION 2026",
      bannerTitle: "Technology.",
      bannerTitle2: "Made for Your Future.",
      bannerDescription: "PERFORMANCE · QUALITY · INNOVATION",
      footer: "YOUR TECHNOLOGY PARTNER",
      reset: "CLEAR FILTERS",
    },

    kh: {
      label: "ផលិតផលរបស់យើង",
      title: "ស្វែងរកកុំព្យូទ័រយួរដៃ។",
      description:
        "ស្វែងយល់ពីកុំព្យូទ័រយួរដៃដែលមានសមត្ថភាពខ្ពស់ សម្រាប់ការងារ ហ្គេម ការរចនា និងការសិក្សា។",
      search: "ស្វែងរកកុំព្យូទ័រ...",
      all: "ផលិតផលទាំងអស់",
      gaming: "ហ្គេម",
      business: "ការងារ",
      creator: "ការរចនា",
      student: "ការសិក្សា",
      products: "ផលិតផល",
      sale: "ការផ្តល់ជូនពិសេស",
      new: "ផលិតផលថ្មី",
      featured: "ផលិតផលពេញនិយម",
      result: "ផលិតផល",
      empty: "រកមិនឃើញផលិតផលទេ។",
      sort: "តម្រៀបតាម",
      popular: "ពេញនិយម",
      low: "តម្លៃទាបទៅខ្ពស់",
      high: "តម្លៃខ្ពស់ទៅទាប",
      view: "មើលព័ត៌មាន",
      collection: "បណ្តុំកុំព្យូទ័រ ២០២៦",
      bannerTitle: "បច្ចេកវិទ្យា។",
      bannerTitle2: "សម្រាប់អនាគតរបស់អ្នក។",
      bannerDescription: "សមត្ថភាព · គុណភាព · នវានុវត្តន៍",
      footer: "ដៃគូបច្ចេកវិទ្យារបស់អ្នក",
      reset: "សម្អាតការស្វែងរក",
    },
  };

  const t = translations[language] || translations.en;

  // ==========================================
  // PRODUCT DATA
  // ==========================================

  const laptops = [
    {
      id: 1,
      name: "ASUS ROG Strix G16",
      brand: "ASUS",
      category: "gaming",
      price: 1499,
      oldPrice: 1699,
      badge: "sale",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800",
      description:
        "Powerful gaming laptop designed for high-performance gaming and everyday productivity.",
      specs: [
        "Intel Core i9 Processor",
        "16GB RAM",
        "1TB SSD",
        "16-inch Display",
      ],
    },
    {
      id: 2,
      name: "MacBook Pro 16 M4",
      brand: "Apple",
      category: "creator",
      price: 2499,
      oldPrice: 2699,
      badge: "new",
      rating: 5.0,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      description:
        "Premium Apple laptop designed for creative professionals and demanding workflows.",
      specs: [
        "Apple M4 Processor",
        "16GB Unified Memory",
        "512GB SSD",
        "16-inch Retina Display",
      ],
    },
    {
      id: 3,
      name: "Dell XPS 15",
      brand: "Dell",
      category: "business",
      price: 1799,
      oldPrice: 1999,
      badge: "sale",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      description:
        "Elegant and powerful laptop for business, productivity, and professional work.",
      specs: [
        "Intel Core i7 Processor",
        "16GB RAM",
        "1TB SSD",
        "15-inch Display",
      ],
    },
    {
      id: 4,
      name: "Lenovo Legion 5 Pro",
      brand: "Lenovo",
      category: "gaming",
      price: 1399,
      oldPrice: 1599,
      badge: "new",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
      description:
        "Gaming laptop built for immersive gameplay and demanding performance.",
      specs: [
        "AMD Ryzen 7 Processor",
        "16GB RAM",
        "1TB SSD",
        "16-inch Gaming Display",
      ],
    },
    {
      id: 5,
      name: "HP Spectre x360",
      brand: "HP",
      category: "business",
      price: 1299,
      oldPrice: 1499,
      badge: "sale",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
      description:
        "Versatile premium laptop for business, productivity, and daily tasks.",
      specs: [
        "Intel Core i7 Processor",
        "16GB RAM",
        "512GB SSD",
        "14-inch Touch Display",
      ],
    },
    {
      id: 6,
      name: "Acer Predator Helios",
      brand: "Acer",
      category: "gaming",
      price: 1599,
      oldPrice: 1799,
      badge: "new",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
      description:
        "High-performance gaming laptop for demanding games and multitasking.",
      specs: [
        "Intel Core i7 Processor",
        "16GB RAM",
        "1TB SSD",
        "16-inch Display",
      ],
    },
    {
      id: 7,
      name: "MacBook Air M3",
      brand: "Apple",
      category: "student",
      price: 1099,
      oldPrice: 1199,
      badge: "sale",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
      description:
        "Lightweight Apple laptop suitable for studying and everyday productivity.",
      specs: [
        "Apple M3 Processor",
        "8GB Unified Memory",
        "256GB SSD",
        "13-inch Retina Display",
      ],
    },
    {
      id: 8,
      name: "Microsoft Surface Laptop",
      brand: "Microsoft",
      category: "business",
      price: 1199,
      oldPrice: 1349,
      badge: "new",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      description:
        "Modern laptop for office work, study, and everyday productivity.",
      specs: [
        "Intel Core Ultra Processor",
        "16GB RAM",
        "512GB SSD",
        "13.8-inch Display",
      ],
    },
    {
      id: 9,
      name: "MSI Katana 15",
      brand: "MSI",
      category: "gaming",
      price: 1199,
      oldPrice: 1399,
      badge: "sale",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1593642634367-d91a135587b5?w=800",
      description:
        "Gaming laptop designed for smooth gameplay and everyday performance.",
      specs: [
        "Intel Core i7 Processor",
        "16GB RAM",
        "512GB SSD",
        "15.6-inch Display",
      ],
    },
    {
      id: 10,
      name: "ASUS ZenBook 14",
      brand: "ASUS",
      category: "student",
      price: 999,
      oldPrice: 1149,
      badge: "new",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
      description:
        "Compact laptop for studying, working, and everyday use.",
      specs: [
        "Intel Core Ultra Processor",
        "16GB RAM",
        "512GB SSD",
        "14-inch OLED Display",
      ],
    },
    {
      id: 11,
      name: "MacBook Pro 14 M4",
      brand: "Apple",
      category: "creator",
      price: 1999,
      oldPrice: 2199,
      badge: "sale",
      rating: 5.0,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      description:
        "Professional Apple laptop for editing, design, and development.",
      specs: [
        "Apple M4 Processor",
        "16GB Unified Memory",
        "512GB SSD",
        "14-inch Retina Display",
      ],
    },
    {
      id: 12,
      name: "Lenovo ThinkPad X1",
      brand: "Lenovo",
      category: "business",
      price: 1499,
      oldPrice: 1649,
      badge: "new",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      description:
        "Professional business laptop designed for productivity and mobility.",
      specs: [
        "Intel Core Ultra Processor",
        "16GB RAM",
        "512GB SSD",
        "14-inch Display",
      ],
    },
    {
      id: 13,
      name: "HP Victus 16",
      brand: "HP",
      category: "gaming",
      price: 1099,
      oldPrice: 1299,
      badge: "sale",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1593642634367-d91a135587b5?w=800",
      description:
        "Affordable gaming laptop for gaming and everyday computing.",
      specs: [
        "AMD Ryzen 7 Processor",
        "16GB RAM",
        "512GB SSD",
        "16-inch Display",
      ],
    },
    {
      id: 14,
      name: "Acer Swift Go 14",
      brand: "Acer",
      category: "student",
      price: 899,
      oldPrice: 999,
      badge: "new",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
      description:
        "Portable laptop designed for students and everyday productivity.",
      specs: [
        "Intel Core Ultra Processor",
        "16GB RAM",
        "512GB SSD",
        "14-inch Display",
      ],
    },
    {
      id: 15,
      name: "ASUS ProArt Studiobook",
      brand: "ASUS",
      category: "creator",
      price: 1899,
      oldPrice: 2099,
      badge: "sale",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800",
      description:
        "Creative workstation laptop designed for design and content creation.",
      specs: [
        "Intel Core i9 Processor",
        "32GB RAM",
        "1TB SSD",
        "16-inch Display",
      ],
    },
    {
      id: 16,
      name: "Dell Inspiron 15",
      brand: "Dell",
      category: "student",
      price: 699,
      oldPrice: 799,
      badge: "new",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
      description:
        "Everyday laptop suitable for students, office work, and browsing.",
      specs: [
        "Intel Core i5 Processor",
        "8GB RAM",
        "512GB SSD",
        "15.6-inch Display",
      ],
    },
  ];

  // ==========================================
  // CATEGORIES
  // ==========================================

  const categories = [
    { id: "all", label: t.all },
    { id: "gaming", label: t.gaming },
    { id: "business", label: t.business },
    { id: "creator", label: t.creator },
    { id: "student", label: t.student },
  ];

  // ==========================================
  // FILTER AND SORT
  // ==========================================

  const filteredProducts = useMemo(() => {
    let result = laptops.filter((product) => {
      const keyword = search.trim().toLowerCase();

      const matchCategory =
        activeCategory === "all" ||
        product.category === activeCategory;

      const matchSearch =
        !keyword ||
        [
          product.name,
          product.brand,
          product.category,
          product.description,
          ...product.specs,
        ].some((value) =>
          value.toLowerCase().includes(keyword)
        );

      return matchCategory && matchSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, search, sort]);

  // ==========================================
  // PRICE FORMAT
  // ==========================================

  const formatPrice = (price) =>
    `$${Number(price).toLocaleString("en-US")}`;

  // ==========================================
  // OPEN DETAILS PAGE
  // ==========================================

  const handleViewDetails = (product) => {
    if (!product || product.id === undefined) {
      console.error("Invalid product:", product);
      return;
    }

    sessionStorage.setItem(
      "laptophub-products-scroll",
      String(window.scrollY)
    );

    localStorage.setItem(
      "laptophub-selected-product",
      JSON.stringify(product)
    );

    navigate(`/products/${product.id}`, {
      state: { product },
    });

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      className={`products-page min-h-screen bg-white px-4 pb-24 pt-8 sm:px-6 lg:px-10 ${
        language === "kh" ? "font-khmer" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .products-page {
          font-family: Arial, Helvetica, sans-serif;
        }

        .products-page.font-khmer {
          font-family: 'Kantumruy Pro', Arial, sans-serif;
        }

        .product-card {
          min-width: 0;
          cursor: pointer;
          transition:
            transform .35s ease,
            box-shadow .35s ease,
            border-color .35s ease;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(0,0,0,.07);
          border-color: #d1d1d1;
        }

        .product-card:focus-visible {
          outline: 2px solid #111;
          outline-offset: 4px;
        }

        .product-image {
          transition: transform .65s cubic-bezier(.2,.7,.2,1);
        }

        .product-card:hover .product-image {
          transform: scale(1.07);
        }

        .category-button {
          transition: all .25s ease;
        }

        .category-button.active {
          background: #000;
          color: white;
          border-color: #000;
        }

        .category-button:hover {
          border-color: #111;
        }

        .products-search:focus {
          outline: none;
          border-color: #111;
          box-shadow: 0 0 0 3px rgba(0,0,0,.04);
        }

        @keyframes productFade {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .product-animate {
          animation: productFade .55s ease both;
        }

        @media(max-width: 639px) {
          .products-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .product-card-info {
            padding: 11px;
          }

          .product-card-name {
            min-height: 38px;
            font-size: 12px;
            line-height: 1.45;
          }

          .product-card-price {
            font-size: 14px;
          }

          .product-card-old-price {
            font-size: 10px;
          }

          .product-card-category {
            font-size: 8px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .product-card,
          .product-image,
          .product-animate,
          .category-button {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1250px]">

        {/* PAGE HEADER */}

        <div className="mb-12 border-b border-gray-100 pb-10 pt-5 sm:mb-14 sm:pt-8">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-[2px] w-7 bg-black" />

            <p className="text-[10px] font-bold tracking-[3px] text-gray-400">
              {t.label}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-4xl font-semibold tracking-[-2px] text-black sm:text-5xl lg:text-6xl">
                {t.title}
              </h1>

              <p className="mt-5 max-w-[570px] text-xs leading-7 text-gray-500 sm:text-sm">
                {t.description}
              </p>
            </div>

            <div className="border-l border-gray-200 pl-5">
              <h3 className="text-3xl font-semibold text-black">
                16
              </h3>

              <p className="mt-1 text-[9px] font-bold tracking-[2px] text-gray-400">
                {t.products.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* FEATURED BANNER */}

        <div className="relative mb-12 min-h-[230px] overflow-hidden rounded-[18px] bg-[#111] sm:min-h-[280px] sm:rounded-[24px]">
          <img
            src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1600"
            alt="Premium laptop collection"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

          <div className="relative z-10 flex min-h-[230px] flex-col justify-center px-7 py-10 sm:min-h-[280px] sm:px-12">
            <p className="mb-4 text-[9px] font-bold tracking-[3px] text-gray-300">
              {t.collection}
            </p>

            <h2 className="max-w-[500px] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {t.bannerTitle}
              <br />
              {t.bannerTitle2}
            </h2>

            <p className="mt-5 text-[10px] tracking-widest text-gray-300">
              {t.bannerDescription}
            </p>
          </div>
        </div>

        {/* FILTER SECTION */}

        <div className="mb-8">
          <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <p className="mb-2 text-[9px] font-bold tracking-[2px] text-gray-400">
                {t.featured}
              </p>

              <h2 className="text-2xl font-semibold tracking-tight text-black">
                {t.all}
              </h2>
            </div>

            {/* SEARCH */}

            <div className="flex w-full items-center rounded-full border border-gray-200 px-4 py-3 transition lg:max-w-[300px]">
              <svg
                className="mr-3 h-4 w-4 shrink-0 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 5 5" />
              </svg>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.search}
                className="products-search w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="ml-2 text-xs text-gray-400 hover:text-black"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY BUTTONS */}

          <div className="flex flex-wrap gap-2 border-b border-gray-100 pb-6">
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`category-button rounded-full border px-4 py-2.5 text-[9px] font-bold tracking-wide sm:px-5 sm:py-3 ${
                  activeCategory === category.id
                    ? "active"
                    : "border-gray-200 text-gray-500 hover:text-black"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT COUNT + SORT */}

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] font-medium text-gray-400">
            {filteredProducts.length} {t.result}
          </p>

          <div className="flex items-center gap-3">
            <label className="text-[10px] text-gray-400">
              {t.sort}
            </label>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="max-w-[170px] rounded-full border border-gray-200 bg-white px-3 py-2 text-[10px] font-semibold outline-none transition hover:border-black"
            >
              <option value="popular">{t.popular}</option>
              <option value="low">{t.low}</option>
              <option value="high">{t.high}</option>
            </select>
          </div>
        </div>

        {/* PRODUCTS GRID */}

        {filteredProducts.length > 0 ? (
          <div className="products-grid grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <article
                key={product.id}
                role="button"
                tabIndex={0}
                aria-label={`${t.view}: ${product.name}`}
                onClick={() => handleViewDetails(product)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleViewDetails(product);
                  }
                }}
                className="product-card product-animate group overflow-hidden rounded-[15px] border border-gray-200 bg-white sm:rounded-[22px]"
                style={{
                  animationDelay: `${index * 45}ms`,
                }}
              >
                {/* IMAGE */}

                <div className="relative mx-2 mt-2 overflow-hidden rounded-[11px] bg-[#f7f7f7] sm:mx-3 sm:mt-3 sm:rounded-[16px]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="product-image h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800";
                      }}
                    />
                  </div>

                  <span
                    className={`absolute left-2 top-2 z-10 rounded-full px-2 py-1 text-[7px] font-bold tracking-wide sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[9px] ${
                      product.badge === "sale"
                        ? "bg-black text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    {product.badge === "sale" ? t.sale : t.new}
                  </span>

                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:bg-black group-hover:text-white sm:bottom-3 sm:right-3 sm:h-10 sm:w-10">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </div>

                {/* PRODUCT INFORMATION */}

                <div className="product-card-info p-3 sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="product-card-category text-[8px] font-bold uppercase tracking-[1.5px] text-gray-400 sm:text-[9px]">
                      {product.brand}
                    </span>

                    <span className="flex items-center gap-1 text-[9px] font-semibold text-black sm:text-[10px]">
                      <span className="text-yellow-500">★</span>
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="product-card-name min-h-[40px] text-xs font-semibold leading-5 tracking-tight text-black transition group-hover:text-gray-500 sm:text-base">
                    {product.name}
                  </h3>

                  {/* CATEGORY */}

                  <div className="mt-2 text-[8px] font-medium uppercase tracking-[1px] text-gray-400 sm:text-[9px]">
                    {product.category}
                  </div>

                  {/* PRICE */}

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 sm:mt-5 sm:pt-4">
                    <span className="product-card-price text-base font-bold tracking-tight text-black sm:text-xl">
                      {formatPrice(product.price)}
                    </span>

                    <span className="product-card-old-price text-[10px] text-gray-400 line-through sm:text-xs">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  {/* VIEW DETAILS */}

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-[9px] font-semibold text-gray-400 transition group-hover:text-black sm:mt-4 sm:pt-4 sm:text-[10px]">
                    <span>{t.view}</span>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[20px] border border-dashed border-gray-200 text-center">
            <svg
              className="mb-5 h-10 w-10 text-gray-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>

            <h3 className="text-lg font-semibold text-black">
              {t.empty}
            </h3>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="mt-5 text-[10px] font-bold tracking-widest underline underline-offset-4"
            >
              {t.reset}
            </button>
          </div>
        )}

        {/* FOOTER INFORMATION */}

        <div className="mt-20 border-t border-gray-100 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-black">
                LAPTOP<span className="text-gray-400">HUB.</span>
              </h3>

              <p className="mt-2 text-[9px] tracking-widest text-gray-400">
                {t.footer}
              </p>
            </div>

            <p className="text-[9px] tracking-widest text-gray-400">
              © 2026 LAPTOPHUB. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Products;
