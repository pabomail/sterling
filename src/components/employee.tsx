import { motion } from "framer-motion";
import {
  FaWallet,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const paymentServices = [
  "Direct deposit coordination",
  "Payroll check preparation",
  "Employee payment management",
];

const EmployeePaymentServices = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="max-w-3xl"
        >
          <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Employee Payment Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We assist businesses with secure employee payment processing
            using approved payment methods, helping ensure employees are
            paid accurately, securely, and on time.
          </p>
        </motion.div>

        {/* Service Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mt-16 overflow-hidden rounded-[32px] bg-white shadow-xl border border-slate-100"
        >
          <div className="grid lg:grid-cols-2">

            {/* Left Panel */}

            <div className="bg-gradient-to-br from-emerald-600 to-teal-500 p-10 text-white">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                <FaWallet className="text-4xl" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Employee Payments
              </h3>

              <p className="mt-5 leading-8 text-emerald-100">
                Our employee payment services help businesses simplify
                payment processing while maintaining security,
                compliance, and timely payroll distribution.
              </p>
<Link to={'/contact'}>
              <button className="mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-emerald-700 transition hover:scale-105">
                Contact Us
                <FaArrowRight />
              </button></Link>

            </div>

            {/* Right Panel */}

            <div className="p-10">

              <h4 className="text-2xl font-bold text-slate-800">
                Services Include
              </h4>

              <div className="mt-8 space-y-5">

                {paymentServices.map((service) => (

                  <div
                    key={service}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition duration-300 hover:border-emerald-200 hover:bg-emerald-50"
                  >

                    <FaCheckCircle className="mt-1 text-xl text-emerald-500" />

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
  );
};

export default EmployeePaymentServices;