import {
  FaEnvelope,
  // FaGlobe,
  FaClock,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaArrowUp,
} from "react-icons/fa";


import { useEffect, useState } from "react";








const Footer = () => {

  const [showButton, setShowButton] = useState(false);


  useEffect(() => {
  const handleScroll = () => {
    setShowButton(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">

      {/* Top Border */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-16 lg:grid-cols-4">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold">
              Sterling Payroll
            </h2>

            <p className="mt-2 text-blue-400">
              & Financial Solutions LLC
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              Simplifying payroll, payments, and business financial
              operations through secure, reliable, and professional
              financial support services.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li>
                <a href="#home" className="hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white">
                  About Us
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold">
              Contact
            </h3>

            <div className="mt-6 space-y-6">

              <div className="flex gap-4">

                <FaEnvelope className="mt-1 text-blue-400" />

                <span className="text-slate-400 break-all">
                  support@sterlingpayrollfinancial.com
                </span>

              </div>

              {/* <div className="flex gap-4">

                <FaGlobe className="mt-1 text-blue-400" />

                <span className="text-slate-400">
                  www.sterlingpayrollfinancial.com
                </span>

              </div> */}

              <div className="flex gap-4">

                <FaClock className="mt-1 text-blue-400" />

                <span className="text-slate-400">
                  Mon – Fri | 9:00 AM – 6:00 PM
                </span>

              </div>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold">
              Stay Connected
            </h3>

            <p className="mt-6 text-slate-400 leading-8">
              Follow us for business updates, payroll insights,
              and financial service announcements.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaTwitter />
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="my-12 h-px bg-slate-800"></div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="text-center text-slate-500 md:text-left">
            © {new Date().getFullYear()} Sterling Payroll & Financial
            Solutions LLC. All Rights Reserved.
          </p>

          <div className="flex items-center gap-8">

            <a
              href="#"
              className="text-slate-500 transition hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-slate-500 transition hover:text-white"
            >
              Terms of Service
            </a>

           {showButton && (
  <button
    onClick={scrollToTop}
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-blue-700"
  >
    <FaArrowUp className="text-lg" />
  </button>
)}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;