import { motion } from "framer-motion";
import {
  FaMoneyCheckAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const payrollServices = [
  "Payroll calculations",
  "Employee payment processing",
  "Direct deposit coordination",
  "Payroll reporting",
  "Payroll record management",
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-slate-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="max-w-3xl"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Payroll Processing
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We process payroll accurately and on schedule, helping
            businesses manage employee compensation efficiently with
            dependable payroll solutions tailored to their needs.
          </p>
        </motion.div>

        {/* Service Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mt-16 overflow-hidden rounded-[32px] bg-white shadow-xl"
        >
          <div className="grid lg:grid-cols-2">

            {/* Left */}

            <div className="bg-gradient-to-br from-[#0F4C81] to-[#2A7DE1] p-10 text-white">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                <FaMoneyCheckAlt className="text-4xl" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Payroll Processing
              </h3>

              <p className="mt-5 leading-8 text-blue-100">
                Our payroll services are designed to ensure employees
                are paid accurately and on time while reducing
                administrative workload and improving operational
                efficiency.
              </p>

<Link to={'/contact'}>
              <button className="mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-blue-700 transition hover:scale-105">
                Get Started
                <FaArrowRight />
              </button></Link>

            </div>

            {/* Right */}

            <div className="p-10">

              <h4 className="text-2xl font-bold text-slate-800">
                Our Payroll Services Include
              </h4>

              <div className="mt-8 space-y-5">

                {payrollServices.map((service) => (

                  <div
                    key={service}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition hover:border-blue-200 hover:bg-blue-50"
                  >

                    <FaCheckCircle className="mt-1 text-xl text-green-500" />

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

export default Services;