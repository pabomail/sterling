import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const trustItems = [
  "Secure Processing",
  "Accurate Payroll",
  "Tax Support",
  "Confidential Service",
];

const Hero = () => {
  return (
    <>
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#081F4A] via-[#0F4C81] to-[#2A7DE1]"
    >
      {/* Animated Grid */}
<div
  className="absolute inset-0 opacity-[0.05]"
  style={{
    backgroundImage: `
      linear-gradient(to right, white 1px, transparent 1px),
      linear-gradient(to bottom, white 1px, transparent 1px)
    `,
    backgroundSize: "60px 60px",
  }}
/>
      {/* ================= Background ================= */}

      {/* Glow 1 */}
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[120px]"
      />

      {/* Glow 2 */}
      <motion.div
        animate={{
          x: [0, -70, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-300/10 blur-[120px]"
      />

      {/* Glow 3 */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-[100px]"
      />

      {/* Small Floating Dots */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 35 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
            }}
            className="absolute h-2 w-2 rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* ================= Main Content ================= */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-20 px-6 pt-32 lg:flex-row">
        {/* ================= LEFT ================= */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          {/* Badge */}

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-lg"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400">
              <FaShieldAlt className="text-[#0F4C81]" />
            </div>

            <span className="text-sm font-medium tracking-wide text-white">
              Trusted Payroll & Financial Solutions
            </span>
          </motion.div>

          {/* Heading */}

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.7,
            }}
            className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl lg:text-7xl"
          >
            Simplifying
            <br />

            Payroll,
            <span className="text-yellow-300"> Payments</span>

            <br />

            & Business
            <br />

            Financial Operations
          </motion.h1>

          {/* Paragraph */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.5,
            }}
            className="mt-8 max-w-xl text-lg leading-9 text-blue-100"
          >
            Helping businesses streamline payroll processing,
            employee payments, tax support, and financial
            operations with reliable, secure, and efficient
            solutions backed by exceptional customer support.
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.7,
            }}
            className="mt-12 flex flex-wrap gap-5"
          >

            <Link to={'/contact'}>
            
            <button className="group flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-[#0F4C81] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
              Get Started

              <FaArrowRight className="transition group-hover:translate-x-1" />
            </button>
</Link>


<Link to={'/services'}>
            <button className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-medium text-white backdrop-blur-lg transition hover:bg-white/20">
              Explore Services
            </button></Link>
          </motion.div>

          {/* Trust Items */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.9,
            }}
            className="mt-14 grid grid-cols-2 gap-5"
          >
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-lg"
              >
                <FaCheckCircle className="text-green-400" />

                <span className="text-sm font-medium text-white">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ================= RIGHT ================= */}

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          className="relative flex flex-1 items-center justify-center"
        >
          {/* Placeholder */}
         {/* ================= Dashboard ================= */}

<div className="relative w-full max-w-[560px]">

  {/* Main Dashboard */}
  <motion.div
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="rounded-[32px] border border-white/20 bg-white/10 p-7 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,.25)]"
  >

    {/* Header */}

    <div className="flex items-center justify-between">

      <div>

        <p className="text-sm text-blue-100">
          Payroll Dashboard
        </p>

        <h3 className="mt-1 text-2xl font-bold text-white">
          July Overview
        </h3>

      </div>

      <span className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
        Active
      </span>

    </div>

    {/* Main Cards */}

    <div className="mt-8 grid grid-cols-2 gap-5">

      <div className="rounded-2xl bg-white/10 p-5">

        <p className="text-sm text-blue-100">
          Monthly Payroll
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          $482K
        </h2>

        <span className="mt-2 inline-block rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-300">
          +12.4%
        </span>

      </div>

      <div className="rounded-2xl bg-white/10 p-5">

        <p className="text-sm text-blue-100">
          Employees Paid
        </p>

        <h2 className="mt-2 text-4xl font-bold text-white">
          443
        </h2>

        <span className="mt-2 inline-block rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">
          Completed
        </span>

      </div>

    </div>

    {/* Fake Chart */}

    <div className="mt-8">

      <div className="mb-4 flex items-center justify-between">

        <p className="font-semibold text-white">
          Payroll Trend
        </p>

        <span className="text-sm text-blue-100">
          Last 6 Months
        </span>

      </div>

      <div className="flex h-40 items-end justify-between gap-3">

        {[55, 90, 70, 120, 95, 150].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: h }}
            viewport={{ once: true }}
            transition={{
              delay: i * .1,
              duration: .6,
            }}
            className="w-full rounded-t-xl bg-gradient-to-t from-cyan-400 to-blue-300"
          />
        ))}

      </div>

    </div>

    {/* Employee Payments */}

    <div className="mt-10">

      <div className="flex items-center justify-between">

        <h4 className="font-semibold text-white">
          Recent Payments
        </h4>

        <button className="text-sm text-cyan-300">
          View All
        </button>

      </div>

      <div className="mt-5 space-y-4">

        {[
          {
            name: "Sarah Johnson",
            amount: "$103,250.00",
            status: "Paid",
          },
          {
            name: "Michael Smith",
            amount: "$10,180",
            status: "Paid",
          },
          {
            name: "Emily Davis",
            amount: "$7,940",
            status: "Pending",
          },
        ].map((employee) => (

          <div
            key={employee.name}
            className="flex items-center justify-between rounded-2xl bg-white/10 p-4"
          >

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-lg font-bold text-white">

                {employee.name.charAt(0)}

              </div>

              <div>

                <p className="font-semibold text-white">

                  {employee.name}

                </p>

                <p className="text-sm text-blue-100">

                  Business owner

                </p>

              </div>

            </div>

            <div className="text-right">

              <p className="font-semibold text-white">

                {employee.amount}

              </p>

              <span
                className={`text-sm ${
                  employee.status === "Paid"
                    ? "text-green-300"
                    : "text-yellow-300"
                }`}
              >

                {employee.status}

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  </motion.div>

  {/* Floating Card */}

  <motion.div
    animate={{
      y: [0, -12, 0],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="absolute -left-10 top-12 rounded-2xl bg-white p-5 shadow-2xl"
  >

    <p className="text-sm text-gray-500">
      Payroll Completed
    </p>

    <h3 className="mt-1 text-3xl font-bold text-slate-800">
      $124K
    </h3>

    <span className="text-green-600">
      ✔ Successful
    </span>

  </motion.div>

  {/* Floating Card */}

  <motion.div
    animate={{
      y: [0, 12, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
    }}
    className="absolute -right-10 bottom-16 rounded-2xl bg-white p-5 shadow-2xl"
  >

    <p className="text-sm text-gray-500">
      Direct Deposits
    </p>

    <h3 className="mt-1 text-3xl font-bold text-slate-800">
      542
    </h3>

    <span className="text-blue-600">
      Processed 
    </span>

  </motion.div>

</div>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-white to-transparent" />

      {/* Secure Data */}

<motion.div
  animate={{
    y: [0, -15, 0],
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
  }}
  className="absolute top-40 -right-20 hidden xl:block"
>

  <div className="rounded-2xl bg-white p-5 shadow-2xl">

    <p className="text-gray-500 text-sm">
      Data Security
    </p>

    <h3 className="mt-2 text-2xl font-bold text-slate-800">
      256-bit
    </h3>

    <p className="text-green-600">
      Encryption
    </p>

  </div>

</motion.div>

{/* Tax Filing */}

<motion.div
  animate={{
    y: [0, 15, 0],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
  }}
  className="absolute -left-16 bottom-32 hidden xl:block"
>

  <div className="rounded-2xl bg-white p-5 shadow-2xl">

    <p className="text-gray-500 text-sm">
      Tax Filing
    </p>

    <h3 className="mt-2 text-2xl font-bold text-slate-800">
      Ready
    </h3>

    <p className="text-blue-600">
      On Schedule
    </p>

  </div>

</motion.div>


<div className="mt-14 grid grid-cols-3 gap-8 max-w-lg">

  <div>

    <h2 className="text-4xl font-bold text-white">
      99.9%
    </h2>

    <p className="text-blue-100">
      Payroll Accuracy
    </p>

  </div>

  <div>

    <h2 className="text-4xl font-bold text-white">
      24h
    </h2>

    <p className="text-blue-100">
      Fast Processing
    </p>

  </div>

  <div>

    <h2 className="text-4xl font-bold text-white">
      100%
    </h2>

    <p className="text-blue-100">
      Confidential
    </p>

  </div>

</div>



    </section>
    <motion.div
  animate={{
    y: [0, 12, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 2,
  }}
  className="absolute bottom-12 left-1/2 -translate-x-1/2"
>

  <div className="flex h-16 w-9 justify-center rounded-full border border-white/30">

    <motion.div
      animate={{
        y: [0, 18, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="mt-2 h-3 w-3 rounded-full bg-white"
    />

  </div>

</motion.div>
<div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">

  <svg
    viewBox="0 0 1440 120"
    className="block w-full"
    preserveAspectRatio="none"
  >
    <path
      fill="#ffffff"
      d="M0,64L80,74.7C160,85,320,107,480,106.7C640,107,800,85,960,74.7C1120,64,1280,64,1360,64L1440,64L1440,160L1360,160C1280,160,1120,160,960,160C800,160,640,160,480,160C320,160,160,160,80,160L0,160Z"
    />
  </svg>

</div>
</>

    
  );
};

export default Hero;