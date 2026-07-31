import { motion } from "framer-motion";
import {
  FaBitcoin,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const digitalServices = [
  "Digital asset transaction support",
  "Cryptocurrency-related services",
  "Secure transaction coordination",
  "Regulatory compliance support",
];

const DigitalAssetServices = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="max-w-3xl"
        >
          <span className="rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-amber-700">
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Digital Asset & Cryptocurrency Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Where legally permitted and with all required registrations
            and licenses, Sterling Payroll & Financial Solutions LLC may
            provide support for digital asset transactions and
            cryptocurrency-related services.
          </p>

          <p className="mt-4 text-gray-500">
            Availability of these services depends on applicable federal
            and state laws.
          </p>
        </motion.div>

        {/* Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-xl"
        >
          <div className="grid lg:grid-cols-2">

            {/* Left */}

            <div className="bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500 p-10 text-white">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                <FaBitcoin className="text-4xl" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Digital Asset Services
              </h3>

              <p className="mt-5 leading-8 text-amber-100">
                We support eligible businesses with digital asset
                transaction services while maintaining compliance,
                security, and industry best practices.
              </p>

<Link to={'/contact'}>
              <button className="mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-amber-700 transition hover:scale-105">
                Contact Us
                <FaArrowRight />
              </button></Link>

            </div>

            {/* Right */}

            <div className="p-10">

              <h4 className="text-2xl font-bold text-slate-800">
                Services Include
              </h4>

              <div className="mt-8 space-y-5">

                {digitalServices.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition hover:border-amber-200 hover:bg-amber-50"
                  >
                    <FaCheckCircle className="mt-1 text-xl text-amber-500" />

                    <h5 className="font-semibold text-slate-800">
                      {item}
                    </h5>

                  </div>
                ))}

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default DigitalAssetServices;