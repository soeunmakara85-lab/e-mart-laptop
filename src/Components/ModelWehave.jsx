
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const translations = {
  en: {
    label: "EXPLORE OUR COLLECTION",
    title: "Find Your Perfect",
    highlight: "Laptop.",
    description:
      "From everyday productivity to powerful gaming, discover a laptop designed for the way you work, create, and play.",
    viewAll: "VIEW ALL LAPTOPS",
    learnMore: "EXPLORE MODEL",

    models: [
      {
        number: "01",
        name: "Gaming Laptops",
        subtitle: "POWER WITHOUT LIMITS",
        description:
          "High-performance machines built for gaming, streaming, and demanding tasks.",
        image:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1000&q=85",
        count: "GAMING SERIES",
      },
      {
        number: "02",
        name: "Business Laptops",
        subtitle: "WORK SMARTER",
        description:
          "Reliable performance and professional design for your everyday work.",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
        count: "BUSINESS SERIES",
      },
      {
        number: "03",
        name: "Ultrabooks",
        subtitle: "LIGHT. SLIM. POWERFUL.",
        description:
          "Lightweight and elegant laptops made for productivity on the move.",
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85",
        count: "ULTRABOOK SERIES",
      },
      {
        number: "04",
        name: "Creator Laptops",
        subtitle: "CREATE YOUR VISION",
        description:
          "Powerful tools for design, video editing, programming, and creativity.",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
        count: "CREATOR SERIES",
      },
    ],
  },

  kh: {
    label: "ស្វែងយល់ពីផលិតផលរបស់យើង",
    title: "ស្វែងរក Laptop",
    highlight: "ដែលស័ក្តិសមនឹងអ្នក។",
    description:
      "ចាប់ពីការងារប្រចាំថ្ងៃ រហូតដល់ Gaming ដែលមានថាមពលខ្លាំង ស្វែងរក Laptop ដែលស័ក្តិសមសម្រាប់ការងារ ការច្នៃប្រឌិត និងការកម្សាន្តរបស់អ្នក។",
    viewAll: "មើល LAPTOP ទាំងអស់",
    learnMore: "ស្វែងយល់ពីម៉ូដែល",

    models: [
      {
        number: "01",
        name: "Gaming Laptops",
        subtitle: "ថាមពលដោយគ្មានដែនកំណត់",
        description:
          "Laptop ដែលមានសមត្ថភាពខ្ពស់ សម្រាប់ Gaming, Streaming និងការងារធ្ងន់ៗ។",
        image:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1000&q=85",
        count: "ស៊េរី GAMING",
      },
      {
        number: "02",
        name: "Business Laptops",
        subtitle: "ធ្វើការកាន់តែឆ្លាតវៃ",
        description:
          "ដំណើរការដែលអាចទុកចិត្តបាន និងរចនាបថវិជ្ជាជីវៈសម្រាប់ការងាររបស់អ្នក។",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
        count: "ស៊េរី BUSINESS",
      },
      {
        number: "03",
        name: "Ultrabooks",
        subtitle: "ស្តើង ស្រាល និងខ្លាំង",
        description:
          "Laptop មានទម្ងន់ស្រាល និងរូបរាងស្រស់ស្អាត សម្រាប់ការងារគ្រប់ទីកន្លែង។",
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85",
        count: "ស៊េរី ULTRABOOK",
      },
      {
        number: "04",
        name: "Creator Laptops",
        subtitle: "បង្កើតគំនិតច្នៃប្រឌិតរបស់អ្នក",
        description:
          "ឧបករណ៍ដ៏មានថាមពលសម្រាប់ Design, Video Editing, Programming និងការច្នៃប្រឌិត។",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
        count: "ស៊េរី CREATOR",
      },
    ],
  },
};

function ModelWehave() {
  const navigate = useNavigate();

  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  // ==========================================
  // LANGUAGE
  // ==========================================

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

  // ==========================================
  // SCROLL ANIMATION
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // ==========================================
  // NAVIGATE TO PRODUCTS
  // ==========================================

  const goToProducts = () => {
    navigate("/products");

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  };

  // ==========================================
  // CONTENT
  // ==========================================

  const content = translations[language] || translations.en;

  return (
    <section
      ref={sectionRef}
      className={`model-section overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28 ${
        language === "kh" ? "font-khmer" : ""
      } ${isVisible ? "is-visible" : ""}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .model-section {
          width: 100%;
        }

        .model-section.font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        .model-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition:
            opacity .85s ease,
            transform .85s cubic-bezier(.22,1,.36,1);
          transition-delay: var(--delay, 0ms);
        }

        .model-section.is-visible .model-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        .model-card {
          overflow: hidden;
          border-radius: 24px;
          background: #f5f5f5;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition:
            transform .4s ease,
            box-shadow .4s ease;
        }

        .model-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 22px 55px rgba(0,0,0,.1);
        }

        .model-card:active {
          transform: scale(.98);
        }

        .model-image {
          transition: transform .8s cubic-bezier(.22,1,.36,1);
        }

        .model-card:hover .model-image {
          transform: scale(1.08);
        }

        .model-image-wrap {
          overflow: hidden;
          background: #eaeaea;
        }

        .model-arrow {
          transition:
            transform .35s ease,
            background .35s ease,
            color .35s ease;
        }

        .model-card:hover .model-arrow {
          transform: rotate(-45deg);
          background: #111;
          color: white;
        }

        .model-button {
          transition: all .35s ease;
        }

        .model-button:hover {
          transform: translateY(-3px);
          background: #333;
        }

        .model-card:focus-visible,
        .model-button:focus-visible {
          outline: 2px solid #111;
          outline-offset: 4px;
        }

        @media (max-width: 639px) {
          .model-card {
            border-radius: 18px;
          }

          .model-card:hover {
            transform: none;
            box-shadow: none;
          }

          .model-card:active {
            transform: scale(.985);
          }

          .model-card .model-image {
            transform: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .model-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .model-card,
          .model-image,
          .model-button {
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px]">

        {/* HEADING */}

        <div className="mb-14 flex flex-col justify-between gap-7 sm:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">

            <div
              className="model-reveal mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2"
              style={{ "--delay": "0ms" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-black" />

              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500">
                {content.label}
              </span>
            </div>

            <h2
              className="model-reveal text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl"
              style={{ "--delay": "150ms" }}
            >
              {content.title}{" "}
              <span className="text-gray-400">
                {content.highlight}
              </span>
            </h2>

            <p
              className="model-reveal mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8"
              style={{ "--delay": "300ms" }}
            >
              {content.description}
            </p>
          </div>

          <button
            type="button"
            onClick={goToProducts}
            className="model-reveal model-button inline-flex w-fit items-center gap-3 rounded-full border border-gray-300 px-6 py-4 text-[10px] font-bold tracking-widest text-gray-900 hover:border-black hover:bg-black hover:text-white"
            style={{ "--delay": "400ms" }}
          >
            {content.viewAll}

            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        {/* MODEL CARDS */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

          {content.models.map((model, index) => (
            <button
              type="button"
              key={model.number}
              onClick={goToProducts}
              className="model-reveal model-card group block w-full text-left"
              style={{
                "--delay": `${index * 150 + 200}ms`,
              }}
              aria-label={`${content.learnMore}: ${model.name}`}
            >

              {/* IMAGE */}

              <div className="model-image-wrap relative aspect-[4/3]">

                <img
                  src={model.image}
                  alt={model.name}
                  loading="lazy"
                  className="model-image h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/30 px-3 py-2 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                  {model.count}
                </span>

                <span className="absolute bottom-4 right-4 text-sm font-bold tracking-widest text-white">
                  {model.number}
                </span>

              </div>

              {/* CONTENT */}

              <div className="p-6">

                <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-gray-400">
                  {model.subtitle}
                </p>

                <h3 className="text-xl font-black tracking-tight text-gray-950">
                  {model.name}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-500">
                  {model.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">

                  <span className="text-[10px] font-bold tracking-widest text-gray-800">
                    {content.learnMore}
                  </span>

                  <span className="model-arrow flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-black">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>

                  </span>
                </div>
              </div>
            </button>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ModelWehave;
