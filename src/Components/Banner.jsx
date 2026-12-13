
import React, { useState, useEffect } from "react";

const translations = {
  en: {
    label: "LAPTOPHUB UPDATES",
    discover: "Discover More",
    promotions: [
      {
        tag: "NEW ARRIVAL",
        title: "NEXT LEVEL PERFORMANCE",
        subtitle: "Power up your productivity.",
      },
      {
        tag: "GAMING SERIES",
        title: "PLAY WITHOUT LIMITS",
        subtitle: "Experience powerful gaming laptops.",
      },
      {
        tag: "SPECIAL OFFER",
        title: "UPGRADE YOUR SETUP",
        subtitle: "Discover your next laptop today.",
      },
      {
        tag: "PREMIUM COLLECTION",
        title: "BUILT FOR YOUR FUTURE",
        subtitle: "Performance meets modern design.",
      },
    ],
  },

  kh: {
    label: "ព័ត៌មានថ្មីៗ LAPTOPHUB",
    discover: "ស្វែងយល់បន្ថែម",
    promotions: [
      {
        tag: "ផលិតផលថ្មី",
        title: "ដំណើរការកាន់តែមានប្រសិទ្ធភាព",
        subtitle: "បង្កើនសមត្ថភាពការងាររបស់អ្នក។",
      },
      {
        tag: "ស៊េរី GAMING",
        title: "លេងហ្គេមដោយគ្មានដែនកំណត់",
        subtitle: "ទទួលបានបទពិសោធន៍ជាមួយ Laptop ដ៏មានថាមពល។",
      },
      {
        tag: "ការផ្តល់ជូនពិសេស",
        title: "ធ្វើឱ្យការប្រើប្រាស់កាន់តែប្រសើរ",
        subtitle: "ស្វែងរក Laptop ថ្មីរបស់អ្នកថ្ងៃនេះ។",
      },
      {
        tag: "ផលិតផល PREMIUM",
        title: "បង្កើតឡើងសម្រាប់អនាគតរបស់អ្នក",
        subtitle: "ការរួមបញ្ចូលគ្នារវាងថាមពល និងរចនាបថ។",
      },
    ],
  },
};

function Banner() {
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

    window.addEventListener("language-change", handleLanguageChange);

    return () => {
      window.removeEventListener("language-change", handleLanguageChange);
    };
  }, []);

  const content = translations[language] || translations.en;

  // Duplicate items for seamless scrolling
  const repeatedPromotions = [
    ...content.promotions,
    ...content.promotions,
  ];

  return (
    <section
      className={`w-full overflow-hidden bg-white py-5 sm:py-7 ${
        language === "kh" ? "font-khmer" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        @keyframes laptopBannerScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes bannerFade {
          0%, 100% {
            opacity: .75;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes bannerIconFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        .laptop-banner-track {
          display: flex;
          width: max-content;
          animation: laptopBannerScroll 35s linear infinite;
        }

        .laptop-banner-track:hover {
          animation-play-state: paused;
        }

        .laptop-banner-item {
          animation: bannerFade 3s ease-in-out infinite;
        }

        .laptop-banner-icon {
          animation: bannerIconFloat 3s ease-in-out infinite;
        }

        @media (max-width: 640px) {
          .laptop-banner-track {
            animation-duration: 28s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .laptop-banner-track,
          .laptop-banner-item,
          .laptop-banner-icon {
            animation: none;
          }
        }
      `}</style>

      {/* Top label */}
      <div className="mx-auto mb-4 flex max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-black" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500 sm:text-xs">
            {content.label}
          </span>
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 sm:text-xs">
          {content.discover}
        </span>
      </div>

      {/* Auto scrolling banner */}
      <div className="relative overflow-hidden border-y border-gray-200 bg-[#f8f8f8] py-5 sm:py-7">

        {/* Side fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f8f8f8] to-transparent sm:w-24" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f8f8f8] to-transparent sm:w-24" />

        <div className="laptop-banner-track">
          {repeatedPromotions.map((item, index) => (
            <div
              key={`${item.tag}-${index}`}
              className="laptop-banner-item flex min-w-[280px] items-center gap-5 px-6 sm:min-w-[390px] sm:gap-7 sm:px-10"
            >
              {/* Laptop icon */}
              <div className="laptop-banner-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-500 hover:rotate-6 hover:scale-110 sm:h-14 sm:w-14">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6 text-black sm:h-7 sm:w-7"
                >
                  <rect
                    x="4"
                    y="5"
                    width="16"
                    height="11"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M2.5 19h19l-1.5-3H4l-1.5 3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M9 19h6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Promotion text */}
              <div className="min-w-0">
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 sm:text-[10px]">
                  {item.tag}
                </p>

                <h3 className="whitespace-nowrap text-sm font-black tracking-tight text-gray-900 sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-1 whitespace-nowrap text-[10px] text-gray-500 sm:text-xs">
                  {item.subtitle}
                </p>
              </div>

              {/* Separator */}
              <div className="ml-auto h-10 w-px shrink-0 bg-gray-200 sm:h-12" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="mx-auto mt-4 flex max-w-[1400px] items-center justify-center gap-2 px-5">
        <span className="h-1 w-8 rounded-full bg-black" />
        <span className="h-1 w-2 rounded-full bg-gray-300" />
        <span className="h-1 w-2 rounded-full bg-gray-300" />
        <span className="h-1 w-2 rounded-full bg-gray-300" />
      </div>
    </section>
  );
}

export default Banner;
