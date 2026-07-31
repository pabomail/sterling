import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaMoneyCheckAlt,
  FaBolt,
  FaFileInvoiceDollar,
  FaLock,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Secure Processing",
    description: "Industry-standard security for every transaction.",
  },
  {
    icon: <FaMoneyCheckAlt />,
    title: "Payroll Management",
    description: "Accurate payroll processing delivered on schedule.",
  },
  {
    icon: <FaBolt />,
    title: "Fast Payments",
    description: "Quick and reliable employee & vendor payments.",
  },
  {
    icon: <FaFileInvoiceDollar />,
    title: "Tax Support",
    description: "Organized tax preparation and filing assistance.",
  },
  {
    icon: <FaLock />,
    title: "Confidential Service",
    description: "Your financial information stays protected.",
  },
];

const Features = () => {
  return (
    <section className="relative -mt-16 z-20 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="rounded-3xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#0F4C81]">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-800">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;