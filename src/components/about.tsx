import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaUserTie,
  FaCheckCircle,
  FaChartLine,
} from "react-icons/fa";

import abt from "../assets/about.jpeg"
import { Link } from "react-router-dom";

const highlights = [
  "Professional Payroll Support",
  "Confidential Financial Services",
  "Reliable Business Solutions",
  "Exceptional Customer Service",
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24"
    >
      {/* Background */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="relative"
          >

            <img
              src={abt}
              alt="Sterling Payroll"
              className="h-[620px] w-full rounded-[32px] object-cover shadow-2xl"
            />

            {/* Floating Card */}

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute bottom-8 left-8 rounded-3xl bg-white p-6 shadow-2xl"
            >

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">

                  <FaChartLine className="text-3xl text-blue-700" />

                </div>

                <div>

                  <h3 className="text-2xl font-bold text-slate-800">
                    Business Focused
                  </h3>

                  <p className="text-gray-500">
                    Helping businesses operate efficiently.
                  </p>

                </div>

              </div>

            </motion.div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >

            <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-700">

              About Us

            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight text-slate-900">

              Helping Businesses
              <br />

              Manage Financial
              <br />

              Operations With Confidence

            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-600">

              Sterling Payroll & Financial Solutions LLC is committed to
              helping businesses manage their day-to-day financial
              operations with confidence. We provide dependable business
              support services designed to improve efficiency, reduce
              administrative workload, and keep financial processes
              organized.

            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">

              Our team is dedicated to professionalism, accuracy,
              confidentiality, and exceptional client service, providing
              businesses with dependable financial support they can trust.

            </p>

            {/* Features */}

            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              {highlights.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-white hover:shadow-lg"
                >

                  <FaCheckCircle className="text-green-500" />

                  <span className="font-medium text-slate-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            {/* Statistics */}

            <div className="mt-12 grid grid-cols-2 gap-6">

              <div className="rounded-3xl bg-blue-700 p-6 text-white">

                <FaShieldAlt className="text-3xl" />

                <h3 className="mt-5 text-2xl font-bold">
                  Confidential
                </h3>

                <p className="mt-2 text-blue-100">
                  Secure handling of payroll and financial information.
                </p>

              </div>

              <div className="rounded-3xl bg-slate-100 p-6">

                <FaUserTie className="text-3xl text-blue-700" />

                <h3 className="mt-5 text-2xl font-bold text-slate-800">
                  Professional
                </h3>

                <p className="mt-2 text-gray-600">
                  Experienced professionals committed to quality service.
                </p>

              </div>

            </div>
<Link to={'/about'}>
            <button className="mt-12 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-800">

              Learn More

            </button>
</Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;