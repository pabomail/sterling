import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      {/* Background Effects */}

      <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl"></div>

      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-600/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto max-w-3xl text-center"
        >


<Link to={'/contact'}>
          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-200">

            Contact Us

          </span></Link>

          <h2 className="mt-6 text-5xl font-bold text-white">

            Let's Support
            <br />

            Your Business

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">

            Thank you for considering
            <span className="font-semibold text-white">
              {" "}Sterling Payroll & Financial Solutions LLC
            </span>.
            We look forward to supporting your business with dependable
            financial operations, secure payroll services, and exceptional
            customer support.

          </p>

        </motion.div>

        {/* Contact Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mt-20 rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl"
        >

          <div className="grid lg:grid-cols-2">

            {/* Left */}

            <div className="p-12">

              <h3 className="text-3xl font-bold text-white">
                Sterling Payroll &
                <br />
                Financial Solutions LLC
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                We provide dependable payroll,
                payment, and business financial
                support services designed to help
                businesses operate with confidence.
              </p>

              <div className="mt-12 space-y-6">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">

                    <FaClock className="text-white text-xl" />

                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      Business Hours
                    </h4>

                    <p className="text-slate-300">
                      Monday – Friday
                    </p>

                    <p className="text-slate-300">
                      9:00 AM – 6:00 PM
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">

                    <FaEnvelope className="text-white text-xl" />

                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      Email
                    </h4>

                    <p className="text-slate-300">
                      support@sterlingpayrollfinancial.com
                    </p>

                  </div>

                </div>

            

              </div>

            </div>

            {/* Right */}

            <div className="flex items-center justify-center bg-gradient-to-br from-blue-700 to-cyan-600 p-12">

              <div className="max-w-md text-center">

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/20">

                  <FaPaperPlane className="text-4xl text-white" />

                </div>
<Link to={'/contact'}>
                <h3 className="mt-8 text-4xl font-bold text-white">
                  Ready to Get Started?
                </h3></Link>

                <p className="mt-6 leading-8 text-blue-100">
                  Whether you're a startup, small business,
                  or established organization, we're here
                  to simplify your payroll and financial
                  operations with secure, dependable
                  business support.
                </p>

                <a
                  href="mailto:support@sterlingpayrollfinancial.com"
                  className="mt-10 inline-flex items-center rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
                >
                  Contact Our Team
                </a>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;