
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Footer() {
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

  const isKh = language === "kh";

  const content = {
    en: {
      description:
        "Discover the perfect laptop for your lifestyle. Quality technology, powerful performance, and a better digital experience.",
      explore: "EXPLORE",
      support: "CUSTOMER SUPPORT",
      contact: "CONTACT US",
      home: "Home",
      products: "All Products",
      about: "About Us",
      contactLink: "Contact",
      faq: "FAQs",
      shipping: "Shipping Information",
      returns: "Returns & Refunds",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationValue: "Phnom Penh, Cambodia",
      newsletter: "Stay Updated",
      newsletterText: "Get the latest laptop news and special offers.",
      placeholder: "Enter your email address",
      subscribe: "Subscribe",
      copyright: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      tagline: "TECHNOLOGY FOR YOUR NEXT MOVE.",
    },
    kh: {
      description:
        "ស្វែងរក Laptop ដែលសាកសមនឹងរបៀបរស់នៅរបស់អ្នក។ បច្ចេកវិទ្យាមានគុណភាព ដំណើរការខ្លាំង និងបទពិសោធន៍ឌីជីថលកាន់តែប្រសើរ។",
      explore: "ស្វែងយល់",
      support: "ជំនួយអតិថិជន",
      contact: "ទាក់ទងមកយើង",
      home: "ទំព័រដើម",
      products: "ផលិតផលទាំងអស់",
      about: "អំពីយើង",
      contactLink: "ទំនាក់ទំនង",
      faq: "សំណួរញឹកញាប់",
      shipping: "ព័ត៌មានដឹកជញ្ជូន",
      returns: "ការប្រគល់ទំនិញ",
      email: "អ៊ីមែល",
      phone: "ទូរស័ព្ទ",
      location: "ទីតាំង",
      locationValue: "ភ្នំពេញ ប្រទេសកម្ពុជា",
      newsletter: "ទទួលព័ត៌មានថ្មីៗ",
      newsletterText: "ទទួលព័ត៌មាន Laptop ថ្មីៗ និងការផ្តល់ជូនពិសេស។",
      placeholder: "បញ្ចូលអាសយដ្ឋានអ៊ីមែល",
      subscribe: "ចុះឈ្មោះ",
      copyright: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      privacy: "គោលការណ៍ឯកជនភាព",
      terms: "លក្ខខណ្ឌប្រើប្រាស់",
      tagline: "បច្ចេកវិទ្យាសម្រាប់ជំហានបន្ទាប់របស់អ្នក។",
    },
  };

  const t = content[isKh ? "kh" : "en"];

  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(
      isKh
        ? "សូមអរគុណសម្រាប់ការចាប់អារម្មណ៍!"
        : "Thank you for your interest!"
    );
  };

  const footerLinks = [
    {
      title: t.explore,
      links: [
        { name: t.home, to: "/" },
        { name: t.products, to: "/products" },
        { name: t.about, to: "/about" },
        { name: t.contactLink, to: "/contact" },
      ],
    },
    {
      title: t.support,
      links: [
        { name: t.faq, to: "/faq" },
        { name: t.shipping, to: "/shipping" },
        { name: t.returns, to: "/returns" },
      ],
    },
  ];

  return (
    <footer className={`${isKh ? "font-khmer" : ""} bg-[#090909] text-white overflow-hidden`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        .footer-link {
          position: relative;
          display: inline-block;
          transition: color .3s ease, transform .3s ease;
        }

        .footer-link:hover {
          color: #ffffff;
          transform: translateX(5px);
        }

        .footer-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 1px;
          background: white;
          transition: width .3s ease;
        }

        .footer-link:hover::after {
          width: 100%;
        }

        .footer-social {
          transition: all .3s ease;
        }

        .footer-social:hover {
          background: white;
          color: black;
          transform: translateY(-5px);
        }

        .footer-reveal {
          animation: footerReveal .8s ease both;
        }

        @keyframes footerReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-reveal,
          .footer-link,
          .footer-social {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 md:pt-20 pb-8">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 footer-reveal">

          {/* BRAND */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-3xl font-black tracking-[-2px]"
            >
              <span className="w-9 h-9 bg-white text-black rounded-xl flex items-center justify-center text-xl">
                L
              </span>
              LAPTOP<span className="font-light">HUB.</span>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-xs">
              {t.description}
            </p>

            <p className="text-[10px] tracking-[3px] text-gray-500 font-semibold mt-7">
              {t.tagline}
            </p>

            {/* SOCIAL */}
            <div className="flex items-center gap-3 mt-7">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="footer-social w-10 h-10 border border-white/20 rounded-full flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.7-4.5 4.7v1.9H6.8v3.2h2.8V21h3.9Z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="footer-social w-10 h-10 border border-white/20 rounded-full flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="footer-social w-10 h-10 border border-white/20 rounded-full flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M19.6 7.1a5.7 5.7 0 0 1-3.5-1.2v8.2a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.1a2.7 2.7 0 1 0 1.5 2.5V2.5h3.1c.2 2.1 1.5 3.8 3.4 4.2v.4Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* FOOTER LINKS */}
          {footerLinks.map((group, index) => (
            <div key={index}>
              <h3 className="text-xs font-bold tracking-[2px] mb-7">
                {group.title}
              </h3>

              <ul className="space-y-5">
                {group.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      to={link.to}
                      className="footer-link text-sm text-gray-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-xs font-bold tracking-[2px] mb-5">
              {t.newsletter}
            </h3>

            <p className="text-sm text-gray-400 leading-7 mb-6">
              {t.newsletterText}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                required
                placeholder={t.placeholder}
                className="w-full bg-white/5 border border-white/20 rounded-full px-5 py-3.5 text-sm text-white placeholder:text-gray-500 outline-none focus:border-white transition"
              />

              <button
                type="submit"
                className="w-full bg-white text-black rounded-full py-3.5 text-xs font-bold tracking-[1px] hover:bg-gray-200 transition active:scale-[.98]"
              >
                {t.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 py-8 border-y border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 tracking-widest mb-1">{t.email}</p>
              <p className="text-sm text-gray-300">hello@laptophub.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M6.5 3h3l1.5 4-2 1.5a15 15 0 0 0 6.5 6.5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10 19.5 4.5 14 4.5 5c0-1.1.9-2 2-2Z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 tracking-widest mb-1">{t.phone}</p>
              <p className="text-sm text-gray-300">+855 XX XXX XXX</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 tracking-widest mb-1">{t.location}</p>
              <p className="text-sm text-gray-300">{t.locationValue}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8 text-xs text-gray-500">
          <p className="text-center md:text-left">
            © {currentYear} LAPTOPHUB. {t.copyright}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/privacy" className="hover:text-white transition">
              {t.privacy}
            </Link>
            <Link to="/terms" className="hover:text-white transition">
              {t.terms}
            </Link>
          </div>

          <p className="tracking-widest text-[10px]">
            DESIGNED WITH PURPOSE.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
