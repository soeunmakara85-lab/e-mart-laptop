
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Hero() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      if (event.detail === "en" || event.detail === "kh") {
        setLanguage(event.detail);
      }
    };

    window.addEventListener("language-change", handleLanguageChange);

    return () => {
      window.removeEventListener("language-change", handleLanguageChange);
    };
  }, []);

  const translations = {
    en: {
      label: "WELCOME TO LAPTOPHUB",
      title1: "FIND YOUR",
      title2: "PERFECT",
      title3: "LAPTOP.",
      description:
        "Discover powerful gaming laptops, premium technology, and high-performance accessories designed for your next level.",
      shop: "EXPLORE PRODUCTS",
      discover: "DISCOVER MORE",
      badge: "NEW COLLECTION 2026",
      note: "TECHNOLOGY FOR YOUR FUTURE",
      scroll: "SCROLL TO EXPLORE",
      number: "01",
      category: "PREMIUM TECHNOLOGY",
      imageLabel: "GAMING SERIES",
      imageTitle: "PLAY WITHOUT LIMITS",
      smallLabel: "POWER. PERFORMANCE. PRECISION.",
      feature1: "HIGH PERFORMANCE",
      feature2: "GAMING EXPERIENCE",
    },

    kh: {
      label: "សូមស្វាគមន៍មកកាន់ LAPTOPHUB",
      title1: "ស្វែងរក",
      title2: "កុំព្យូទ័រ",
      title3: "ដែលអ្នកចូលចិត្ត។",
      description:
        "ស្វែងរកកុំព្យូទ័រ Gaming ដែលមានសមត្ថភាពខ្ពស់ បច្ចេកវិទ្យាទំនើប និងគ្រឿងបន្ថែមសម្រាប់បទពិសោធន៍ប្រើប្រាស់ដ៏អស្ចារ្យ។",
      shop: "មើលផលិតផល",
      discover: "ស្វែងយល់បន្ថែម",
      badge: "ផលិតផលថ្មី ឆ្នាំ 2026",
      note: "បច្ចេកវិទ្យាសម្រាប់អនាគតរបស់អ្នក",
      scroll: "រំកិលចុះក្រោម",
      number: "01",
      category: "បច្ចេកវិទ្យាទំនើប",
      imageLabel: "ស៊េរី GAMING",
      imageTitle: "លេងដោយគ្មានដែនកំណត់",
      smallLabel: "ថាមពល។ សមត្ថភាព។ ភាពជាក់លាក់។",
      feature1: "សមត្ថភាពខ្ពស់",
      feature2: "បទពិសោធន៍ GAMING",
    },
  };

  const t = translations[language] || translations.en;

  // Gaming laptop photo
  const gamingLaptop =
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1400&q=90";

  return (
    <section
      className={`${
        language === "kh" ? "font-khmer" : ""
      } relative isolate overflow-hidden bg-white px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes imageReveal {
          from {
            opacity: 0;
            transform: translateX(55px) scale(.92);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes laptopFloat {
          0%, 100% {
            transform: translateY(0) rotate(-1deg);
          }
          50% {
            transform: translateY(-13px) rotate(1deg);
          }
        }

        @keyframes neonPulse {
          0%, 100% {
            opacity: .45;
            transform: scale(.95);
          }
          50% {
            opacity: .9;
            transform: scale(1.08);
          }
        }

        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes lightMove {
          0%, 100% { transform: translateX(-10%); opacity: .5; }
          50% { transform: translateX(10%); opacity: 1; }
        }

        .fade-up {
          animation: fadeUp .85s cubic-bezier(.16,1,.3,1) both;
        }

        .delay-1 { animation-delay: .12s; }
        .delay-2 { animation-delay: .24s; }
        .delay-3 { animation-delay: .36s; }
        .delay-4 { animation-delay: .48s; }

        .image-reveal {
          animation: imageReveal 1.1s cubic-bezier(.16,1,.3,1) both;
        }

        .laptop-float {
          animation: laptopFloat 6s ease-in-out infinite;
        }

        .neon-pulse {
          animation: neonPulse 5s ease-in-out infinite;
        }

        .ring-rotate {
          animation: ringRotate 35s linear infinite;
        }

        .badge-float {
          animation: badgeFloat 4s ease-in-out infinite;
        }

        .light-move {
          animation: lightMove 6s ease-in-out infinite;
        }

        .hero-action {
          transition: all .35s cubic-bezier(.16,1,.3,1);
        }

        .hero-action:hover {
          transform: translateY(-5px);
        }

        .gaming-image {
          transition: transform .7s cubic-bezier(.16,1,.3,1);
        }

        .gaming-image:hover {
          transform: scale(1.04);
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-up,
          .image-reveal,
          .laptop-float,
          .neon-pulse,
          .ring-rotate,
          .badge-float,
          .light-move {
            animation: none !important;
          }

          .hero-action,
          .gaming-image {
            transition: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND LIGHT */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-purple-100/70 blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[350px] w-[350px] rounded-full bg-blue-100/60 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1200px]">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">

          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1">

            {/* LABEL */}
            <div className="fade-up mb-7 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-black" />

              <p className="text-[9px] font-bold tracking-[3px] text-gray-500">
                {t.label}
              </p>
            </div>

            {/* HEADING */}
            <h1 className="fade-up delay-1 text-[48px] font-extrabold leading-[1.04] tracking-[-2.8px] text-black sm:text-[68px] lg:text-[76px] xl:text-[84px]">
              {t.title1}
              <br />

              <span className="inline-block">
                {t.title2}
              </span>
              <br />

              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                {t.title3}
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="fade-up delay-2 mt-7 max-w-[450px] text-[13px] leading-7 text-gray-500 sm:text-sm sm:leading-8">
              {t.description}
            </p>

            {/* BUTTONS */}
            <div className="fade-up delay-3 mt-9 flex flex-wrap items-center gap-3">

              <Link
                to="/products"
                className="hero-action group flex items-center gap-5 rounded-full bg-black px-7 py-[17px] text-[10px] font-bold tracking-[1.5px] text-white hover:bg-gray-800 hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
              >
                {t.shop}

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>

              <Link
                to="/about"
                className="hero-action rounded-full border border-gray-200 bg-white px-7 py-[16px] text-[10px] font-bold tracking-[1.5px] text-black hover:border-black hover:shadow-lg"
              >
                {t.discover}
              </Link>
            </div>

            {/* BOTTOM INFORMATION */}
            <div className="fade-up delay-4 mt-14 flex items-center gap-5 border-t border-gray-100 pt-7">

              <div>
                <p className="text-[9px] font-bold tracking-[2px] text-gray-400">
                  {t.number}
                </p>

                <p className="mt-2 text-[10px] font-bold tracking-[1px] text-black">
                  {t.category}
                </p>
              </div>

              <div className="h-9 w-px bg-gray-200" />

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                  >
                    <path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>

                <p className="max-w-[160px] text-[9px] font-semibold leading-5 tracking-[1px] text-gray-400">
                  {t.note}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT GAMING LAPTOP */}
          <div className="image-reveal order-1 lg:order-2">
            <div className="relative mx-auto flex min-h-[330px] max-w-[620px] items-center justify-center sm:min-h-[460px] lg:min-h-[550px]">

              {/* PURPLE BLUE GLOW */}
              <div className="neon-pulse pointer-events-none absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/30 blur-[65px] sm:h-[380px] sm:w-[380px]" />

              <div className="neon-pulse pointer-events-none absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/25 blur-[55px] sm:h-[280px] sm:w-[280px]" />

              {/* ROTATING RING */}
              <div className="ring-rotate pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-purple-300/70 sm:h-[430px] sm:w-[430px]" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/60 sm:h-[350px] sm:w-[350px]" />

              {/* TOP BADGE */}
              <div className="badge-float absolute left-0 top-[7%] z-20 rounded-full border border-gray-100 bg-white/95 px-4 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.08)] backdrop-blur-md sm:left-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.8)]" />

                  <p className="text-[8px] font-bold tracking-[2px] text-black">
                    {t.badge}
                  </p>
                </div>
              </div>

              {/* GAMING LAPTOP IMAGE */}
              <div className="laptop-float relative z-10 w-full">
                <div className="gaming-image relative overflow-hidden rounded-[26px] border border-white/60 bg-[#10101a] shadow-[0_30px_80px_rgba(30,20,70,0.2)]">

                  <img
                    src={gamingLaptop}
                    alt="Gaming laptop"
                    onLoad={() => setImageLoaded(true)}
                    className={`block h-[300px] w-full object-cover transition-opacity duration-700 sm:h-[430px] lg:h-[470px] ${
                      imageLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#10101a]">
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                    </div>
                  )}

                  {/* IMAGE OVERLAY */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />

                  {/* PURPLE LIGHT */}
                  <div className="light-move pointer-events-none absolute -bottom-20 left-0 h-32 w-full rounded-full bg-purple-600/50 blur-[70px]" />

                  {/* IMAGE TOP TEXT */}
                  <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                    <p className="text-[8px] font-bold tracking-[3px] text-white/60">
                      LAPTOPHUB / GAMING
                    </p>
                  </div>

                  {/* IMAGE BOTTOM TEXT */}
                  <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-9 sm:left-9">
                    <p className="text-[9px] font-bold tracking-[3px] text-white/60">
                      {t.imageLabel}
                    </p>

                    <h2 className="mt-2 max-w-[350px] text-2xl font-extrabold tracking-tight sm:text-4xl">
                      {t.imageTitle}
                    </h2>

                    <p className="mt-3 text-[8px] font-semibold tracking-[2px] text-white/50">
                      {t.smallLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* FLOATING GAMING CARD */}
              <div className="badge-float absolute -bottom-3 right-0 z-20 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.09)] sm:right-[-5px] sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="h-5 w-5"
                    >
                      <path d="M6 12h4m-2-2v4m7-3h.01M17 13h.01" />
                      <path d="M5 8h14a3 3 0 0 1 2.9 3.8l-1.1 4a2 2 0 0 1-3.4 1l-2.2-2.3h-6.4l-2.2 2.3a2 2 0 0 1-3.4-1l-1.1-4A3 3 0 0 1 5 8Z" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-black">
                      {t.feature1}
                    </p>

                    <p className="mt-1 text-[8px] tracking-widest text-gray-400">
                      {t.feature2}
                    </p>
                  </div>
                </div>
              </div>

              {/* DECORATIVE DOTS */}
              <div className="absolute right-[8%] top-[20%] h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,1)]" />

              <div className="absolute bottom-[25%] left-[4%] h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)]" />

            </div>
          </div>
        </div>

        {/* BOTTOM SCROLL */}
        <div className="fade-up mt-16 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gray-200" />

          <p className="text-[8px] font-bold tracking-[3px] text-gray-400">
            {t.scroll}
          </p>

          <span className="h-px w-10 bg-gray-200" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
