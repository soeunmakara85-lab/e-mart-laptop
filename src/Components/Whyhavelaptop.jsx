
import React, { useState, useEffect, useRef } from "react";

const translations = {
  en: {
    label: "WHY LAPTOPHUB",
    title: "Why Choose a",
    highlight: "Laptop?",
    description:
      "The right laptop makes every task easier. Discover the power, flexibility, and freedom to do more wherever life takes you.",
    features: [
      {
        number: "01",
        title: "Work Anywhere",
        description:
          "Stay productive wherever you go. Take your workspace with you and work without limits.",
        icon: "work",
      },
      {
        number: "02",
        title: "Powerful Performance",
        description:
          "Handle everyday tasks, creative projects, and demanding software with confidence.",
        icon: "performance",
      },
      {
        number: "03",
        title: "Entertainment & Gaming",
        description:
          "Enjoy movies, games, music, and your favorite digital experiences on one device.",
        icon: "gaming",
      },
      {
        number: "04",
        title: "Learn & Grow",
        description:
          "Build new skills, learn programming, and explore endless opportunities for your future.",
        icon: "learning",
      },
    ],
    learnMore: "LEARN MORE",
    bottomLabel: "LAPTOPHUB EXPERIENCE",
    bottomTitle: "One Laptop. Endless Possibilities.",
    bottomDescription:
      "Find the right technology to support your next big idea.",
    button: "EXPLORE LAPTOPS",
  },

  kh: {
    label: "ហេតុអ្វីជ្រើសរើស LAPTOPHUB",
    title: "ហេតុអ្វីអ្នកគួរមាន",
    highlight: "Laptop?",
    description:
      "Laptop ដែលសមស្របអាចធ្វើឱ្យការងាររបស់អ្នកកាន់តែងាយស្រួល។ ស្វែងយល់ពីថាមពល ភាពបត់បែន និងសេរីភាពក្នុងការប្រើប្រាស់គ្រប់ទីកន្លែង។",
    features: [
      {
        number: "01",
        title: "ធ្វើការគ្រប់ទីកន្លែង",
        description:
          "បង្កើនប្រសិទ្ធភាពការងាររបស់អ្នកគ្រប់ទីកន្លែង និងអាចយកកន្លែងធ្វើការតាមខ្លួនបាន។",
        icon: "work",
      },
      {
        number: "02",
        title: "ដំណើរការខ្លាំង",
        description:
          "អាចប្រើប្រាស់សម្រាប់ការងារប្រចាំថ្ងៃ គម្រោងច្នៃប្រឌិត និងកម្មវិធីផ្សេងៗ។",
        icon: "performance",
      },
      {
        number: "03",
        title: "កម្សាន្ត និង Gaming",
        description:
          "រីករាយជាមួយភាពយន្ត ហ្គេម តន្ត្រី និងបទពិសោធន៍ឌីជីថលដែលអ្នកចូលចិត្ត។",
        icon: "gaming",
      },
      {
        number: "04",
        title: "រៀន និងអភិវឌ្ឍខ្លួន",
        description:
          "អភិវឌ្ឍជំនាញថ្មី រៀន Programming និងស្វែងរកឱកាសជាច្រើនសម្រាប់អនាគត។",
        icon: "learning",
      },
    ],
    learnMore: "ស្វែងយល់បន្ថែម",
    bottomLabel: "បទពិសោធន៍ LAPTOPHUB",
    bottomTitle: "Laptop មួយ មានឱកាសជាច្រើន។",
    bottomDescription:
      "ស្វែងរកបច្ចេកវិទ្យាដែលជួយគាំទ្រគំនិតថ្មីៗរបស់អ្នក។",
    button: "ស្វែងរក LAPTOP",
  },
};

const Icon = ({ type }) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    work: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6" />
        <path d="M3 11h18M10 11v2h4v-2" />
      </>
    ),

    performance: (
      <path d="M13 2 4 14h7l-1 8 10-13h-7l1-7Z" />
    ),

    gaming: (
      <>
        <path d="M6 9h12a4 4 0 0 1 3.8 5.2l-.8 2.5a2 2 0 0 1-3.2 1l-2.3-1.7h-7l-2.3 1.7a2 2 0 0 1-3.2-1l-.8-2.5A4 4 0 0 1 6 9Z" />
        <path d="M8 12v4M6 14h4M16 13h.01M18 15h.01" />
      </>
    ),

    learning: (
      <>
        <path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5Z" />
        <path d="M6 10.5V16c3.5 3 8.5 3 12 0v-5.5M21.5 8.5v6" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      {...common}
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
};

function Whyhavelaptop() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("laptop-language") || "en";
    } catch {
      return "en";
    }
  });

  // Language synchronization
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

  // Scroll reveal animation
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
        threshold: 0.12,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const content = translations[language] || translations.en;

  return (
    <section
      ref={sectionRef}
      className={`why-laptop-section overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28 ${
        language === "kh" ? "font-khmer" : ""
      } ${isVisible ? "is-visible" : ""}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        /* Main reveal animation */
        .why-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition:
            opacity .85s ease,
            transform .85s cubic-bezier(.22, 1, .36, 1);
          transition-delay: var(--delay, 0ms);
        }

        .is-visible .why-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        /* Heading animations */
        .why-heading-label {
          transform: translateY(20px) scale(.95);
          transition: all .8s ease;
        }

        .is-visible .why-heading-label {
          transform: translateY(0) scale(1);
        }

        .why-title {
          opacity: 0;
          transform: translateY(30px);
          transition: all .9s cubic-bezier(.22, 1, .36, 1);
          transition-delay: .15s;
        }

        .is-visible .why-title {
          opacity: 1;
          transform: translateY(0);
        }

        .why-description {
          opacity: 0;
          transform: translateY(25px);
          transition: all .9s ease;
          transition-delay: .3s;
        }

        .is-visible .why-description {
          opacity: 1;
          transform: translateY(0);
        }

        /* Cards */
        .why-card {
          opacity: 0;
          transform: translateY(45px) scale(.96);
          transition:
            opacity .8s ease,
            transform .8s cubic-bezier(.22, 1, .36, 1),
            border-color .4s ease,
            box-shadow .4s ease;
          transition-delay: var(--delay, 0ms);
        }

        .is-visible .why-card {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .why-card:hover {
          transform: translateY(-9px) scale(1.01);
          border-color: #999;
          box-shadow: 0 18px 45px rgba(0, 0, 0, .07);
        }

        /* Card icons */
        .why-icon {
          transition: all .45s cubic-bezier(.22, 1, .36, 1);
        }

        .why-card:hover .why-icon {
          transform: translateY(-5px) rotate(-6deg) scale(1.08);
          background: #111;
          color: white;
          border-color: #111;
        }

        .why-number {
          transition: color .4s ease;
        }

        .why-card:hover .why-number {
          color: #111;
        }

        /* Card bottom line */
        .why-card-line {
          position: relative;
          overflow: hidden;
        }

        .why-card-line::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 0;
          background: #111;
          transition: width .5s ease;
        }

        .why-card:hover::after {
          width: 100%;
        }

        /* Learn more */
        .why-learn {
          transition: all .35s ease;
        }

        .why-card:hover .why-learn {
          gap: 16px;
          color: #111;
        }

        /* CTA animation */
        .why-bottom {
          opacity: 0;
          transform: translateY(40px);
          transition:
            opacity 1s ease,
            transform 1s cubic-bezier(.22, 1, .36, 1);
          transition-delay: .65s;
        }

        .is-visible .why-bottom {
          opacity: 1;
          transform: translateY(0);
        }

        .why-circle-one,
        .why-circle-two {
          transition: transform 1.2s ease;
        }

        .why-bottom:hover .why-circle-one {
          transform: scale(1.15) rotate(20deg);
        }

        .why-bottom:hover .why-circle-two {
          transform: scale(1.2) rotate(-15deg);
        }

        .why-cta-button {
          transition: all .35s ease;
        }

        .why-cta-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(255,255,255,.12);
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .why-reveal,
          .why-heading-label,
          .why-title,
          .why-description,
          .why-card,
          .why-bottom {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .why-card,
          .why-icon,
          .why-cta-button {
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">

          <div
            className="why-heading-label mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-black" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500">
              {content.label}
            </span>
          </div>

          <h2 className="why-title text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
            {content.title}{" "}
            <span className="text-gray-400">
              {content.highlight}
            </span>
          </h2>

          <p className="why-description mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {content.features.map((feature, index) => (
            <div
              key={feature.number}
              style={{ "--delay": `${index * 150 + 150}ms` }}
              className="why-card why-card-line group relative rounded-3xl border border-gray-200 bg-white p-6 sm:p-7"
            >

              {/* Icon and Number */}
              <div className="mb-10 flex items-center justify-between">

                <div className="why-icon flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-gray-900">
                  <Icon type={feature.icon} />
                </div>

                <span className="why-number text-sm font-bold tracking-widest text-gray-300">
                  {feature.number}
                </span>
              </div>

              {/* Card title */}
              <h3
                className="mb-3 text-lg font-bold tracking-tight text-gray-950"
              >
                {feature.title}
              </h3>

              {/* Card description */}
              <p className="text-sm leading-7 text-gray-500">
                {feature.description}
              </p>

              {/* Learn more */}
              <div className="why-learn mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                <span>{content.learnMore}</span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="why-bottom relative mt-12 overflow-hidden rounded-[28px] bg-[#111] px-7 py-10 text-white sm:mt-16 sm:px-12 sm:py-14">

          {/* Decorative circles */}
          <div className="why-circle-one pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

          <div className="why-circle-two pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">

            <div>
              <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-gray-400">
                {content.bottomLabel}
              </p>

              <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                {content.bottomTitle}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-gray-400">
                {content.bottomDescription}
              </p>
            </div>

            <a
              href="/products"
              className="why-cta-button group inline-flex shrink-0 items-center gap-4 rounded-full bg-white px-6 py-4 text-xs font-bold tracking-widest text-black"
            >
              {content.button}

              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Whyhavelaptop;
