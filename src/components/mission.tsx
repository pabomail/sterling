import { motion } from "framer-motion";
import { FaBullseye, FaEye } from "react-icons/fa";

const MissionVision = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-24">

      {/* Background Blur */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto max-w-3xl text-center"
        >

          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Our Purpose
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Guided by Purpose.
            <br />
            Driven by Excellence.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Everything we do is built around delivering dependable financial
            solutions that empower businesses to grow with confidence.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-10 lg:grid-cols-2">

          {/* Mission */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-white">

              <FaBullseye className="text-4xl" />

            </div>

            <h3 className="mt-8 text-4xl font-bold text-white">
              Our Mission
            </h3>

            <p className="mt-6 text-lg leading-9 text-slate-300">
              To provide reliable payroll, payment, and financial support
              services that help businesses operate efficiently while
              maintaining the highest standards of professionalism,
              security, and client satisfaction.
            </p>

          </motion.div>

          {/* Vision */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-500 text-white">

              <FaEye className="text-4xl" />

            </div>

            <h3 className="mt-8 text-4xl font-bold text-white">
              Our Vision
            </h3>

            <p className="mt-6 text-lg leading-9 text-slate-300">
              To become a trusted provider of payroll and business financial
              support services, recognized for excellence, innovation,
              integrity, and dependable customer service.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default MissionVision;