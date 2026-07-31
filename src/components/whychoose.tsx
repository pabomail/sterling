import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaShieldAlt,
  FaUsers,
  FaBolt,
  FaLock,
  FaHeadset,
  FaLaptopCode,
  FaBullseye,
  FaStore,
  FaRocket,
  FaBriefcase,
  FaShoppingBag,
  FaUtensils,
  FaHardHat,
  FaHospital,
  FaHeart,
  FaShoppingCart,
  FaUserTie,
} from "react-icons/fa";

const whyChoose = [
  {
    icon: FaUsers,
    title: "Professional Team",
    text: "Professional and experienced team",
  },
  {
    icon: FaBolt,
    title: "Fast Processing",
    text: "Fast and reliable processing",
  },
  {
    icon: FaShieldAlt,
    title: "Secure",
    text: "Secure handling of financial information",
  },
  {
    icon: FaBullseye,
    title: "Business Focus",
    text: "Business-focused solutions",
  },
  {
    icon: FaLock,
    title: "Confidential",
    text: "Confidential client service",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    text: "Personalized customer support",
  },
  {
    icon: FaLaptopCode,
    title: "Technology",
    text: "Modern technology",
  },
  {
    icon: FaCheckCircle,
    title: "Accuracy",
    text: "Commitment to accuracy",
  },
];

const industries = [
  {
    icon: FaStore,
    title: "Small Businesses",
  },
  {
    icon: FaRocket,
    title: "Startups",
  },
  {
    icon: FaBriefcase,
    title: "Professional Firms",
  },
  {
    icon: FaShoppingBag,
    title: "Retail Businesses",
  },
  {
    icon: FaUtensils,
    title: "Restaurants",
  },
  {
    icon: FaHardHat,
    title: "Construction Companies",
  },
  {
    icon: FaHospital,
    title: "Healthcare Practices",
  },
  {
    icon: FaHeart,
    title: "Nonprofit Organizations",
  },
  {
    icon: FaShoppingCart,
    title: "E-commerce Businesses",
  },
  {
    icon: FaUserTie,
    title: "Independent Contractors",
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
              Why Choose Sterling
            </span>

            <h2 className="mt-6 text-5xl font-bold text-slate-900">
              Trusted Financial
              <br />
              Solutions For
              <br />
              Modern Businesses
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              We combine professional expertise, secure financial
              processes, and personalized support to help businesses
              operate more efficiently.
            </p>

            <div className="mt-12 space-y-5">

              {whyChoose.map((item) => (
                <motion.div
                  whileHover={{
                    x: 8,
                  }}
                  key={item.title}
                  className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-sm transition"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                    <item.icon className="text-xl text-blue-700" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-green-700">
              Industries We Serve
            </span>

            <h2 className="mt-6 text-5xl font-bold text-slate-900">
              Supporting
              <br />
              Businesses Across
              <br />
              Every Industry
            </h2>

            <div className="mt-12 grid grid-cols-2 gap-5">

              {industries.map((industry) => (
                <motion.div
                  whileHover={{
                    y: -8,
                  }}
                  key={industry.title}
                  className="rounded-3xl bg-white p-8 text-center shadow-sm transition"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
                    <industry.icon className="text-2xl text-green-700" />
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    {industry.title}
                  </h3>
                </motion.div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;