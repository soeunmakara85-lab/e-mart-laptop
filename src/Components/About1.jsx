
import React, { useEffect, useState } from "react";

function About1() {
  const [language, setLanguage] = useState(
    localStorage.getItem("laptop-language") || "en"
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // ==========================================
  // LANGUAGE
  // ==========================================

  useEffect(() => {
    const handleLanguageChange = (event) => {
      const newLanguage =
        event.detail === "kh" || event.detail === "en"
          ? event.detail
          : localStorage.getItem("laptop-language") || "en";

      setLanguage(newLanguage);
    };

    window.addEventListener("language-change", handleLanguageChange);

    return () => {
      window.removeEventListener(
        "language-change",
        handleLanguageChange
      );
    };
  }, []);

  const isKh = language === "kh";

  // ==========================================
  // TRANSLATIONS
  // ==========================================

  const t = {
    en: {
      badge: "ABOUT LAPTOPHUB",
      heroTitle1: "Technology",
      heroTitle2: "Made Simple.",
      heroDescription:
        "We believe the right technology can make everyday life better. LAPTOPHUB helps you discover laptops and accessories that fit your needs.",
      explore: "EXPLORE OUR STORY",
      contact: "CONTACT US",

      storyLabel: "OUR STORY",
      storyTitle: "More Than Just a Tech Store.",
      storyDescription:
        "LAPTOPHUB was created with one simple idea: making technology easier to discover and understand. Whether you are a student, professional, creator, or everyday user, we want to help you find the right technology for your journey.",
      storyDescription2:
        "We focus on quality products, clear information, and a shopping experience that puts customers first.",

      missionLabel: "WHAT DRIVES US",
      missionTitle: "Our Mission & Vision",

      missionHeading: "Our Mission",
      missionDescription:
        "To make quality technology accessible through a simple, reliable, and customer-focused shopping experience.",

      visionHeading: "Our Vision",
      visionDescription:
        "To become a trusted destination for people looking for technology that supports their goals and creativity.",

      valuesLabel: "WHY LAPTOPHUB",
      valuesTitle: "Why Choose Us?",
      valuesDescription:
        "A better shopping experience starts with the details.",

      value1Title: "Quality First",
      value1Description:
        "We focus on products selected for their features, performance, and everyday value.",

      value2Title: "Simple Experience",
      value2Description:
        "A clean and easy shopping experience helps you find what you need without confusion.",

      value3Title: "Customer Focused",
      value3Description:
        "We believe every customer deserves clear information and helpful support.",

      value4Title: "Technology for Everyone",
      value4Description:
        "From study and work to entertainment, we help you explore technology for different needs.",

      contactLabel: "GET IN TOUCH",
      contactTitle: "Let's Talk Technology.",
      contactDescription:
        "Have a question, suggestion, or need help choosing a laptop? Send us a message.",

      contactInfoTitle: "Contact Information",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      locationValue: "Cambodia",

      formTitle: "Send Us a Message",
      nameLabel: "Your Name",
      emailField: "Email Address",
      subjectLabel: "Subject",
      messageLabel: "Your Message",
      namePlaceholder: "Enter your name",
      emailPlaceholder: "Enter your email",
      subjectPlaceholder: "What is this about?",
      messagePlaceholder: "Write your message here...",
      sendButton: "SEND MESSAGE",
      formNotice:
        "This is a frontend demo form. Connect it to your backend or email service to receive messages.",
      formSuccess:
        "Your message has been validated. Connect a backend to send it to our team.",

      footerText: "Technology made simple.",
      backTop: "BACK TO TOP",
    },

    kh: {
      badge: "អំពី LAPTOPHUB",
      heroTitle1: "បច្ចេកវិទ្យា",
      heroTitle2: "កាន់តែងាយស្រួល។",
      heroDescription:
        "យើងជឿថាបច្ចេកវិទ្យាដែលត្រឹមត្រូវអាចធ្វើឱ្យជីវិតប្រចាំថ្ងៃកាន់តែប្រសើរ។ LAPTOPHUB ជួយអ្នកស្វែងរក Laptop និង Accessories ដែលសមស្របនឹងតម្រូវការរបស់អ្នក។",
      explore: "ស្វែងយល់ពីយើង",
      contact: "ទាក់ទងយើង",

      storyLabel: "រឿងរ៉ាវរបស់យើង",
      storyTitle: "មិនមែនគ្រាន់តែជាហាងបច្ចេកវិទ្យាទេ។",
      storyDescription:
        "LAPTOPHUB ត្រូវបានបង្កើតឡើងដោយគំនិតសាមញ្ញមួយ គឺធ្វើឱ្យការស្វែងរក និងការយល់ដឹងអំពីបច្ចេកវិទ្យាកាន់តែងាយស្រួល។ មិនថាអ្នកជាសិស្ស និស្សិត អ្នកជំនាញ ឬអ្នកប្រើប្រាស់ទូទៅទេ យើងចង់ជួយអ្នកស្វែងរកបច្ចេកវិទ្យាដែលសមស្រប។",
      storyDescription2:
        "យើងផ្តោតលើគុណភាពផលិតផល ព័ត៌មានច្បាស់លាស់ និងបទពិសោធន៍ទិញទំនិញដែលផ្តល់អាទិភាពដល់អតិថិជន។",

      missionLabel: "គោលដៅរបស់យើង",
      missionTitle: "បេសកកម្ម និងចក្ខុវិស័យ",

      missionHeading: "បេសកកម្ម",
      missionDescription:
        "ធ្វើឱ្យមនុស្សគ្រប់គ្នាអាចទទួលបានបច្ចេកវិទ្យាដែលមានគុណភាព តាមរយៈបទពិសោធន៍ទិញទំនិញដ៏ងាយស្រួល និងគួរឱ្យទុកចិត្ត។",

      visionHeading: "ចក្ខុវិស័យ",
      visionDescription:
        "ក្លាយជាកន្លែងដែលមនុស្សអាចទុកចិត្តបាន ក្នុងការស្វែងរកបច្ចេកវិទ្យាដែលជួយគាំទ្រដល់គោលដៅ និងភាពច្នៃប្រឌិតរបស់ពួកគេ។",

      valuesLabel: "ហេតុអ្វី LAPTOPHUB",
      valuesTitle: "ហេតុអ្វីជ្រើសរើសយើង?",
      valuesDescription:
        "បទពិសោធន៍ទិញទំនិញដ៏ល្អ ចាប់ផ្តើមពីចំណុចលម្អិត។",

      value1Title: "ផ្តោតលើគុណភាព",
      value1Description:
        "យើងផ្តោតលើផលិតផលដែលមានលក្ខណៈពិសេស ដំណើរការល្អ និងមានតម្លៃសមរម្យ។",

      value2Title: "បទពិសោធន៍ងាយស្រួល",
      value2Description:
        "ការរចនាសាមញ្ញ និងងាយប្រើ ជួយឱ្យអ្នកស្វែងរកអ្វីដែលអ្នកត្រូវការបានយ៉ាងងាយស្រួល។",

      value3Title: "ផ្តល់អាទិភាពដល់អតិថិជន",
      value3Description:
        "យើងជឿថាអតិថិជនគ្រប់រូបសមនឹងទទួលបានព័ត៌មានច្បាស់លាស់ និងការគាំទ្រល្អ។",

      value4Title: "បច្ចេកវិទ្យាសម្រាប់មនុស្សគ្រប់គ្នា",
      value4Description:
        "ចាប់ពីការសិក្សា ការងារ រហូតដល់ការកម្សាន្ត យើងជួយអ្នកស្វែងយល់ពីបច្ចេកវិទ្យាផ្សេងៗ។",

      contactLabel: "ទាក់ទងមកយើង",
      contactTitle: "តោះនិយាយអំពីបច្ចេកវិទ្យា។",
      contactDescription:
        "មានសំណួរ យោបល់ ឬត្រូវការជំនួយក្នុងការជ្រើសរើស Laptop មែនទេ? ផ្ញើសារមកយើង។",

      contactInfoTitle: "ព័ត៌មានទំនាក់ទំនង",
      emailLabel: "អ៊ីមែល",
      phoneLabel: "ទូរស័ព្ទ",
      locationLabel: "ទីតាំង",
      locationValue: "ប្រទេសកម្ពុជា",

      formTitle: "ផ្ញើសារមកយើង",
      nameLabel: "ឈ្មោះរបស់អ្នក",
      emailField: "អាសយដ្ឋានអ៊ីមែល",
      subjectLabel: "ប្រធានបទ",
      messageLabel: "សាររបស់អ្នក",
      namePlaceholder: "បញ្ចូលឈ្មោះរបស់អ្នក",
      emailPlaceholder: "បញ្ចូលអ៊ីមែលរបស់អ្នក",
      subjectPlaceholder: "តើអ្នកចង់សួរអំពីអ្វី?",
      messagePlaceholder: "សរសេរសាររបស់អ្នកនៅទីនេះ...",
      sendButton: "ផ្ញើសារ",
      formNotice:
        "នេះជាទម្រង់សាកល្បងផ្នែក Frontend។ អ្នកត្រូវភ្ជាប់ Backend ឬ Email Service ដើម្បីទទួលបានសារ។",
      formSuccess:
        "ព័ត៌មានរបស់អ្នកត្រូវបានពិនិត្យរួចរាល់។ សូមភ្ជាប់ Backend ដើម្បីផ្ញើសារទៅកាន់ក្រុមការងារ។",

      footerText: "បច្ចេកវិទ្យាកាន់តែងាយស្រួល។",
      backTop: "ត្រឡប់ទៅលើ",
    },
  };

  const text = t[isKh ? "kh" : "en"];

  // ==========================================
  // CONTACT FORM
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    // Connect this form to your FastAPI backend to send messages.

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  // ==========================================
  // SCROLL TO SECTION
  // ==========================================

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // ==========================================
  // DATA
  // ==========================================

  const features = [
    {
      number: "01",
      icon: "01",
      title: text.value1Title,
      description: text.value1Description,
    },
    {
      number: "02",
      icon: "02",
      title: text.value2Title,
      description: text.value2Description,
    },
    {
      number: "03",
      icon: "03",
      title: text.value3Title,
      description: text.value3Description,
    },
    {
      number: "04",
      icon: "04",
      title: text.value4Title,
      description: text.value4Description,
    },
  ];

  return (
    <main
      className={`about-page bg-white text-black ${
        isKh ? "font-khmer" : ""
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@300;400;500;600;700;800&display=swap');

        .about-page {
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .about-page.font-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-reveal {
          animation: aboutReveal 0.9s ease both;
        }

        .about-delay-1 {
          animation-delay: 0.15s;
        }

        .about-delay-2 {
          animation-delay: 0.3s;
        }

        .about-delay-3 {
          animation-delay: 0.45s;
        }

        @keyframes aboutReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes aboutFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .about-float {
          animation: aboutFloat 5s ease-in-out infinite;
        }

        .about-card {
          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .about-card:hover {
          transform: translateY(-7px);
          border-color: #999;
          box-shadow: 0 18px 45px rgba(0,0,0,0.06);
        }

        .about-button {
          transition: all 0.3s ease;
        }

        .about-button:hover {
          background: #333;
          transform: translateY(-2px);
        }

        .about-input {
          transition: border-color 0.25s ease;
        }

        .about-input:focus {
          outline: none;
          border-color: #111;
          box-shadow: 0 0 0 3px rgba(0,0,0,0.04);
        }

        .about-line {
          width: 42px;
          height: 2px;
          background: #111;
        }

        .about-grid-bg {
          background-image:
            linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px);
          background-size: 38px 38px;
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-reveal,
          .about-float {
            animation: none;
          }

          .about-card,
          .about-button {
            transition: none;
          }
        }
      `}</style>

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="relative about-grid-bg">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-24 sm:pb-32">
          <div className="max-w-[850px]">
            <div className="about-reveal flex items-center gap-3 mb-8">
              <span className="about-line"></span>
              <span className="text-[10px] sm:text-xs tracking-[3px] font-bold">
                {text.badge}
              </span>
            </div>

            <h1 className="about-reveal about-delay-1 text-[45px] sm:text-[70px] lg:text-[92px] font-bold tracking-[-3px] sm:tracking-[-5px] leading-[1.05]">
              {text.heroTitle1}
              <br />
              <span className="text-gray-400">
                {text.heroTitle2}
              </span>
            </h1>

            <p className="about-reveal about-delay-2 max-w-[550px] text-gray-500 text-sm sm:text-base leading-7 mt-8">
              {text.heroDescription}
            </p>

            <div className="about-reveal about-delay-3 flex flex-wrap gap-3 mt-9">
              <button
                onClick={() => scrollToSection("our-story")}
                className="about-button bg-black text-white px-7 py-4 text-[10px] font-bold tracking-[1.5px]"
              >
                {text.explore}
                <span className="ml-4">↘</span>
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="border border-gray-300 px-7 py-4 text-[10px] font-bold tracking-[1.5px] hover:border-black transition"
              >
                {text.contact}
                <span className="ml-4">↗</span>
              </button>
            </div>
          </div>

          <div className="about-float hidden lg:flex absolute right-[12%] top-[25%] w-[220px] h-[220px] border border-gray-200 rounded-full items-center justify-center">
            <div className="w-[165px] h-[165px] border border-gray-200 rounded-full flex items-center justify-center">
              <div className="w-[110px] h-[110px] bg-black rounded-full flex items-center justify-center text-white text-3xl font-bold">
                LH.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          OUR STORY
      ========================================== */}

      <section
        id="our-story"
        className="py-20 sm:py-28 border-t border-gray-100"
      >
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <div className="about-reveal">
              <div className="flex items-center gap-3 mb-6">
                <span className="about-line"></span>
                <span className="text-[10px] tracking-[3px] font-bold">
                  {text.storyLabel}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {text.storyTitle}
              </h2>

              <p className="text-gray-500 text-sm leading-8 mt-7">
                {text.storyDescription}
              </p>

              <p className="text-gray-500 text-sm leading-8 mt-4">
                {text.storyDescription2}
              </p>
            </div>

            <div className="about-reveal about-delay-2 relative">
              <div className="bg-[#f5f5f5] aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 about-grid-bg opacity-60"></div>

                <div className="relative text-center">
                  <div className="text-[65px] sm:text-[90px] font-bold tracking-[-6px]">
                    LH<span className="text-gray-400">.</span>
                  </div>
                  <p className="text-[10px] tracking-[5px] font-bold text-gray-500 mt-2">
                    LAPTOPHUB
                  </p>
                </div>

                <div className="absolute bottom-5 left-5 text-[9px] tracking-[2px] text-gray-400">
                  EST. LAPTOPHUB
                </div>

                <div className="absolute top-5 right-5 text-2xl text-gray-300">
                  ✳
                </div>
              </div>

              <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-black text-white px-6 py-5">
                <p className="text-[9px] tracking-[2px] text-gray-400">
                  OUR PURPOSE
                </p>
                <p className="font-bold text-sm mt-1">
                  Technology For Life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          MISSION & VISION
      ========================================== */}

      <section className="bg-[#f7f7f7] py-20 sm:py-28">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-[650px] mx-auto mb-14 about-reveal">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="about-line"></span>
              <span className="text-[10px] tracking-[3px] font-bold">
                {text.missionLabel}
              </span>
              <span className="about-line"></span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {text.missionTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="about-card about-reveal bg-white border border-gray-200 p-8 sm:p-11">
              <span className="text-gray-300 text-5xl font-bold">
                01
              </span>

              <h3 className="text-2xl font-bold mt-8">
                {text.missionHeading}
              </h3>

              <p className="text-sm text-gray-500 leading-8 mt-5">
                {text.missionDescription}
              </p>

              <div className="mt-9 w-10 h-[2px] bg-black"></div>
            </div>

            <div className="about-card about-reveal about-delay-2 bg-black text-white p-8 sm:p-11">
              <span className="text-gray-600 text-5xl font-bold">
                02
              </span>

              <h3 className="text-2xl font-bold mt-8">
                {text.visionHeading}
              </h3>

              <p className="text-sm text-gray-400 leading-8 mt-5">
                {text.visionDescription}
              </p>

              <div className="mt-9 w-10 h-[2px] bg-white"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          WHY CHOOSE US
      ========================================== */}

      <section className="py-20 sm:py-28">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="max-w-[650px] mb-14 about-reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="about-line"></span>
              <span className="text-[10px] tracking-[3px] font-bold">
                {text.valuesLabel}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              {text.valuesTitle}
            </h2>

            <p className="text-gray-500 text-sm mt-5">
              {text.valuesDescription}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.number}
                className="about-card about-reveal border border-gray-200 p-6 sm:p-7 min-h-[235px]"
                style={{
                  animationDelay: `${index * 0.12}s`,
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-gray-200">
                    {feature.number}
                  </span>
                  <span className="text-xs text-gray-400">
                    ↗
                  </span>
                </div>

                <h3 className="font-bold text-lg mt-10">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-xs leading-6 mt-4">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          CONTACT
      ========================================== */}

      <section
        id="contact"
        className="bg-[#f7f7f7] py-20 sm:py-28 border-t border-gray-100"
      >
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="max-w-[650px] mb-14 about-reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="about-line"></span>
              <span className="text-[10px] tracking-[3px] font-bold">
                {text.contactLabel}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              {text.contactTitle}
            </h2>

            <p className="text-gray-500 text-sm leading-7 mt-5">
              {text.contactDescription}
            </p>
          </div>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">
            {/* CONTACT INFORMATION */}

            <div className="about-reveal bg-black text-white p-8 sm:p-10">
              <h3 className="text-xl font-bold">
                {text.contactInfoTitle}
              </h3>

              <div className="mt-10 space-y-8">
                <div>
                  <p className="text-[9px] tracking-[2px] text-gray-500 mb-2">
                    {text.emailLabel}
                  </p>
                  <p className="text-sm font-medium">
                    LAPTOPHUB
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Contact details coming soon
                  </p>
                </div>

                <div>
                  <p className="text-[9px] tracking-[2px] text-gray-500 mb-2">
                    {text.phoneLabel}
                  </p>
                  <p className="text-sm font-medium">
                    Contact details coming soon
                  </p>
                </div>

                <div>
                  <p className="text-[9px] tracking-[2px] text-gray-500 mb-2">
                    {text.locationLabel}
                  </p>
                  <p className="text-sm font-medium">
                    {text.locationValue}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-800 mt-12 pt-6">
                <p className="text-xs text-gray-500">
                  LAPTOPHUB. — TECH STORE
                </p>
              </div>
            </div>

            {/* CONTACT FORM */}

            <div className="about-reveal about-delay-2 bg-white border border-gray-200 p-6 sm:p-10">
              <h3 className="text-xl font-bold mb-8">
                {text.formTitle}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-bold mb-2">
                      {text.nameLabel}
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={text.namePlaceholder}
                      required
                      className="about-input w-full border border-gray-200 px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold mb-2">
                      {text.emailField}
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={text.emailPlaceholder}
                      required
                      className="about-input w-full border border-gray-200 px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold mb-2">
                    {text.subjectLabel}
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={text.subjectPlaceholder}
                    required
                    className="about-input w-full border border-gray-200 px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold mb-2">
                    {text.messageLabel}
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={text.messagePlaceholder}
                    required
                    rows="5"
                    className="about-input w-full border border-gray-200 px-4 py-3 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="about-button bg-black text-white px-8 py-4 text-[10px] tracking-[2px] font-bold w-full sm:w-auto"
                >
                  {text.sendButton}
                  <span className="ml-5">↗</span>
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="bg-gray-100 border border-gray-200 p-4 text-xs text-gray-600 leading-6"
                  >
                    {text.formSuccess}
                  </div>
                )}

                <p className="text-[10px] text-gray-400 leading-5">
                  {text.formNotice}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER
      ========================================== */}

      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-5">
          <div>
            <h3 className="text-xl font-bold tracking-[-1px]">
              LAPTOPHUB<span className="text-gray-400">.</span>
            </h3>
            <p className="text-[10px] text-gray-400 mt-2">
              {text.footerText}
            </p>
          </div>

          <button
            onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth",
            })}
            className="text-[10px] tracking-[2px] font-bold hover:text-gray-400 transition"
          >
            {text.backTop} ↑
          </button>

          <p className="text-[10px] text-gray-400">
            © {new Date().getFullYear()} LAPTOPHUB. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default About1;
