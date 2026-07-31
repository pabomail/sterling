import { motion } from "framer-motion";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { IconType } from "react-icons";
import { Link } from "react-router-dom";

interface Props {
  badge: string;
  title: string;
  description: string;
  icon: IconType;
  gradient: string;
  buttonColor: string;
  hoverColor: string;
  iconColor: string;
  items: string[];
}

const ServiceSection = ({
  badge,
  title,
  description,
  icon: Icon,
  gradient,
  buttonColor,
  hoverColor,
  iconColor,
  items,
}: Props) => {
  return (
    <>
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <span className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-widest ${badge}`}>
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-xl"
        >
          <div className="grid lg:grid-cols-2">

            <div className={`${gradient} p-10 text-white`}>

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                <Icon className="text-4xl" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                {title}
              </h3>

              <p className="mt-5 leading-8 text-white/90">
                {description}
              </p>


<Link to={'/contact'}>
              <button
                className={`mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold ${buttonColor} transition hover:scale-105`}
              >
                Contact Us
                <FaArrowRight />
              </button></Link>

            </div>

            <div className="p-10">

              <h4 className="text-2xl font-bold text-slate-800">
                Services Include
              </h4>

              <div className="mt-8 space-y-5">

                {items.map((item) => (
                  <div
                    key={item}
                    className={`flex items-start gap-4 rounded-2xl border border-slate-100 p-5 transition hover:${hoverColor}`}
                  >
                    <FaCheckCircle className={`mt-1 text-xl ${iconColor}`} />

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
    
    
    </>
  );
};

export default ServiceSection;