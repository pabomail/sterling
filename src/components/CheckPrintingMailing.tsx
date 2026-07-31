import { motion } from "framer-motion";
import {
  FaPrint,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const checkServices = [
  "Payroll checks",
  "Vendor checks",
  "Business payment checks",
  "Secure mailing services",
];

const CheckPrintingMailing = () => {
  return (
    <>
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="rounded-full bg-purple-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-purple-700">
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Check Printing & Mailing
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We prepare, print, and securely mail business checks on behalf of
            our clients, helping organizations streamline payment distribution
            while maintaining professionalism and accuracy.
          </p>
        </motion.div>

        {/* Service Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-xl"
        >
          <div className="grid lg:grid-cols-2">

            {/* Left Side */}

            <div className="bg-gradient-to-br from-purple-700 via-purple-600 to-fuchsia-600 p-10 text-white">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                <FaPrint className="text-4xl" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Check Printing & Mailing
              </h3>

              <p className="mt-5 leading-8 text-purple-100">
                We help businesses simplify check preparation, printing,
                and secure mailing services, ensuring payments reach
                employees, vendors, and business partners efficiently.
              </p>
<Link to={'/contact'}>
              <button className="mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-purple-700 transition duration-300 hover:scale-105">
                Contact Us
                <FaArrowRight />
              </button></Link>

            </div>

            {/* Right Side */}

            <div className="p-10">

              <h4 className="text-2xl font-bold text-slate-800">
                Our Services Include
              </h4>

              <div className="mt-8 space-y-5">

                {checkServices.map((service) => (
                  <div
                    key={service}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition duration-300 hover:border-purple-200 hover:bg-purple-50"
                  >
                    <FaCheckCircle className="mt-1 text-xl text-purple-600" />

                    <div>
                      <h5 className="font-semibold text-slate-800">
                        {service}
                      </h5>
                    </div>
                  </div>
                ))}

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
    
    
    </>
  );
};

export default CheckPrintingMailing;