// pages/index.js
import { useState, useEffect } from "react";
import Head from "next/head";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Globe,
  GitMerge,
  Recycle,
  Bot,
  FileBarChart,
  GitPullRequestArrow,
  ChevronDown,
  CheckCircle,
  Award,
  Users,
  TrendingUp,
  Zap,
  Shield,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <>
      <Head>
        <title>
          PCL & Oras Group Success Story | Oracle HCM Cloud Transformation
        </title>
        <meta
          name="description"
          content="Discover how PCL transformed Oras Group's HR operations with Oracle HCM Cloud across 16 countries"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="bg-slate-900 text-white overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
        </div>

        {/* Navigation */}
        <motion.header
          className="fixed top-0 w-full z-50 backdrop-blur-lg bg-slate-900/80 border-b border-slate-800"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <motion.div
              className="text-2xl font-bold"
              whileHover={{ scale: 1.05 }}
            >
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-space-grotesk">
                PCL
              </span>
            </motion.div>

            <motion.button
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold px-6 py-2 rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
          </nav>
        </motion.header>

        {/* Hero Section */}
        <motion.section
          className="relative min-h-screen flex items-center justify-center pt-20"
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div className="mb-8" variants={itemVariants}>
              <motion.div
                className="inline-block bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full px-6 py-2 mb-6 border border-blue-500/30"
                animate={floatingAnimation}
              >
                <span className="text-blue-400 font-medium">
                  ✨ Success Story
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold font-space-grotesk leading-tight mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                  PCL Drives HR
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Transformation
                </span>
                <br />
                <span className="text-slate-300">for Oras Group</span>
              </h1>
            </motion.div>

            <motion.p
              className="text-xl text-slate-400 max-w-4xl mx-auto mb-12 leading-relaxed"
              variants={itemVariants}
            >
              A landmark success story illustrating how an iconic multinational
              manufacturer modernized its human capital management into a
              globally harmonized platform with
              <span className="text-cyan-400 font-semibold">
                {" "}
                Oracle HCM Cloud
              </span>
              .
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center items-center gap-8 mb-12"
              variants={itemVariants}
            >
              <motion.div
                className="bg-white p-6 rounded-2xl border border-slate-600 shadow-2xl"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 1000 }}
              >
                <img
                  src="/pcl_logo.png"
                  alt="PCL Logo"
                  className="w-20 h-20 object-contain aspect-square"
                />
              </motion.div>

              <motion.div
                className="text-4xl text-slate-500"
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles />
              </motion.div>

              <motion.div
                className="bg-white p-6 rounded-2xl border border-slate-600 shadow-2xl"
                whileHover={{ scale: 1.05, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src="/oras-group_logo.svg"
                  alt="Oras Group Logo"
                  className="w-20 h-20 object-contain aspect-square"
                />
              </motion.div>

              <motion.div
                className="text-4xl text-slate-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                +
              </motion.div>

              <motion.div
                className="bg-white p-6 rounded-2xl border border-red-600 shadow-2xl"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src="/oracle.png"
                  alt="Oracle HCM Logo"
                  className="w-20 h-20 object-contain aspect-square"
                />
              </motion.div>
            </motion.div>

            <motion.div className="animate-bounce" variants={itemVariants}>
              <ChevronDown className="w-8 h-8 mx-auto text-slate-400" />
            </motion.div>
          </div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-20 left-10 text-blue-400 opacity-20"
            animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <Globe className="w-12 h-12" />
          </motion.div>
          <motion.div
            className="absolute bottom-20 right-10 text-cyan-400 opacity-20"
            animate={{ y: [0, 20, 0], rotate: [0, -180, -360] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            <Bot className="w-16 h-16" />
          </motion.div>
        </motion.section>

        {/* Partnership Section */}
        <motion.section
          className="py-20 relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  A Story of Strategic
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Partnership
                </span>
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                This is the story of how a shared vision for innovation between
                PCL and Oras Group, powered by Oracle technology, led to
                remarkable business outcomes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-600/30 shadow-2xl"
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    About <span className="text-blue-400">PCL</span>
                  </h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  PCL is a leading Oracle implementation partner renowned for
                  its deep expertise and innovative AI-driven implementation
                  accelerators. We empower businesses to achieve peak
                  performance through expert implementation, optimization, and
                  management of their digital infrastructure.
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-600/30 shadow-2xl"
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">About Oras Group</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  With an 80-year history, Oras Group is a European leader in
                  sanitary fittings. Headquartered in Finland, it operates
                  across 16 countries with ~1,400 employees. This multinational
                  footprint demanded a sophisticated and unified workforce
                  management solution.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Challenge Section */}
        <motion.section
          className="py-20 bg-gradient-to-r from-slate-900/50 to-slate-800/50 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  The Challenge
                </span>
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                Oras Group's global scale presented significant HR and
                operational complexities that required a modern, unified
                solution.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Globe,
                  title: "Global Complexity",
                  description:
                    "Managing HR and payroll across 16 countries with diverse labor laws, languages, and union rules was a significant administrative burden.",
                  gradient: "from-red-600 to-pink-600",
                },
                {
                  icon: GitMerge,
                  title: "Fragmented Systems",
                  description:
                    "A massive data migration challenge existed, requiring consolidation of disparate HR and payroll systems to ensure data integrity.",
                  gradient: "from-orange-600 to-red-600",
                },
                {
                  icon: Recycle,
                  title: "Need for Digitalization",
                  description:
                    "The imperative to digitally transform HR processes to enhance efficiency, harness AI-driven insights, and improve employee experience.",
                  gradient: "from-yellow-600 to-orange-600",
                },
              ].map((challenge, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-8 rounded-3xl border border-slate-600/30 text-center shadow-2xl"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${challenge.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <challenge.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-4 text-white">
                    {challenge.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {challenge.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Solution Section */}
        <motion.section
          className="py-20 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  The PCL & Oracle HCM Solution
                </span>
              </h2>
              <p className="text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
                Recognized as a market leader, Oracle HCM Cloud was the
                strategic choice for its innovation, enterprise-grade security,
                and scalability. PCL implemented a comprehensive suite of
                modules to create a unified, intelligent HR platform.
              </p>
            </motion.div>

            <motion.div
              className="max-w-6xl mx-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Implemented Oracle HCM Cloud Modules
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-8 rounded-3xl border border-blue-500/30 shadow-2xl"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.15)",
                  }}
                >
                  <div className="flex items-center mb-6">
                    <Shield className="w-8 h-8 text-blue-400 mr-3" />
                    <h4 className="font-bold text-2xl text-blue-400">
                      Core Foundation
                    </h4>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Core HR & Payroll",
                        desc: "Global employee records and multi-country payroll processing.",
                      },
                      {
                        title: "Benefits Administration",
                        desc: "Streamlined benefits enrollment and compliance.",
                      },
                      {
                        title: "Time & Labor Management",
                        desc: "Optimized shift scheduling and attendance for manufacturing.",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <div>
                          <strong className="text-blue-300">
                            {item.title}:
                          </strong>
                          <span className="text-slate-300 ml-2">
                            {item.desc}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-8 rounded-3xl border border-cyan-500/30 shadow-2xl"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.15)",
                  }}
                >
                  <div className="flex items-center mb-6">
                    <TrendingUp className="w-8 h-8 text-cyan-400 mr-3" />
                    <h4 className="font-bold text-2xl text-cyan-400">
                      Advanced & Strategic
                    </h4>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Workforce Compensation",
                        desc: "Managed complex pay policies and union rules across 16 countries.",
                      },
                      {
                        title: "Talent Management",
                        desc: "End-to-end recruiting, onboarding, and career development.",
                      },
                      {
                        title: "Performance Management",
                        desc: "Supported continuous reviews, goal setting, and talent calibration.",
                      },
                      {
                        title: "HCM Analytics (OTBI)",
                        desc: "Delivered real-time workforce insights and AI-enabled reporting.",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <div>
                          <strong className="text-cyan-300">
                            {item.title}:
                          </strong>
                          <span className="text-slate-300 ml-2">
                            {item.desc}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Excellence Section */}
        <motion.section
          className="py-20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  PCL's Implementation Excellence
                </span>
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                PCL's proprietary AI-powered accelerators enhanced solution
                quality and accelerated the delivery timetable, ensuring rapid
                ROI.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Bot,
                  title: "AI-Driven Test Automation",
                  description:
                    "Ensured system reliability and flawless performance through intelligent, automated testing cycles.",
                  gradient: "from-purple-600 to-pink-600",
                },
                {
                  icon: FileBarChart,
                  title: "Intelligent Report Generation",
                  description:
                    "Leveraged AI to rapidly create OTBI reports, providing immediate, actionable business insights from day one.",
                  gradient: "from-pink-600 to-rose-600",
                },
                {
                  icon: GitPullRequestArrow,
                  title: "Automated Impact Analysis",
                  description:
                    "Streamlined change management and ensured seamless quarterly updates with automated analysis tools.",
                  gradient: "from-rose-600 to-orange-600",
                },
              ].map((excellence, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-8 rounded-3xl border border-slate-600/30 text-center shadow-2xl"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${excellence.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <excellence.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-4 text-white">
                    {excellence.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {excellence.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Results Section */}
        <motion.section
          className="py-20 bg-gradient-to-br from-emerald-900/20 to-teal-900/20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  The Results: A Landmark Success
                </span>
              </h2>
              <p className="text-xl text-slate-400 max-w-4xl mx-auto">
                The partnership delivered transformative results, providing
                significant, measurable improvements and a rapid return on
                investment within six months.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  number: "50%",
                  title: "Reduction in HR Process Time",
                  desc: "Automation and self-service capabilities dramatically increased operational efficiency.",
                },
                {
                  number: "99%",
                  title: "Payroll Accuracy",
                  desc: "Achieved exceptional payroll accuracy across all 16 countries, ensuring compliance and employee trust.",
                },
                {
                  number: "15%",
                  title: "Uplift in Employee Engagement",
                  desc: "A modern, intuitive platform improved the overall employee experience and satisfaction.",
                },
              ].map((result, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-8 rounded-3xl border border-slate-600/30 text-center shadow-2xl"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.25)",
                  }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="text-emerald-400 text-6xl font-bold mb-4"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      delay: index * 0.2 + 0.3,
                    }}
                    viewport={{ once: true }}
                  >
                    {result.number}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {result.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {result.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Testimonial */}
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="bg-gradient-to-br from-slate-800/60 to-slate-700/60 backdrop-blur-sm p-12 rounded-3xl border border-slate-600/30 shadow-2xl"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="w-24 h-24 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Users className="w-12 h-12 text-white" />
                </motion.div>
                <blockquote className="text-2xl italic text-slate-200 mb-6 leading-relaxed">
                  "PCL's proven methodologies and deep domain expertise,
                  combined with Oracle HCM Cloud's technology leadership, have
                  positioned Oras Group to remain a dominant force in European
                  manufacturing for decades to come."
                </blockquote>
                <div className="font-bold text-emerald-400 text-lg">
                  Executive Team
                </div>
                <div className="text-slate-400">Oras Group</div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-slate-900 to-slate-800 border-t border-slate-700 relative z-10">
          <div className="container mx-auto px-6 py-16">
            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-space-grotesk">
                    PCL
                  </span>
                </h3>
                <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                  Ready to start your own success story? <br />
                  Let's talk about how PCL and Oracle can transform your
                  business.
                </p>
                <motion.button
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold px-8 py-4 rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                  whileHover={{
                    scale: 1.05,
                    boxShadow:
                      "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get in Touch
                </motion.button>
              </motion.div>

              <motion.div
                className="text-slate-400"
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="text-xl font-semibold text-white mb-6">
                  Contact Information
                </h4>
                <div className="space-y-4">
                  <p className="flex items-center">
                    <strong className="text-slate-300 w-20">Email:</strong>
                    <span className="text-blue-400">contact@pcl.com</span>
                  </p>
                  <p className="flex items-center">
                    <strong className="text-slate-300 w-20">Phone:</strong>
                    <span>+1 (555) 123-4567</span>
                  </p>
                  <p className="flex items-start">
                    <strong className="text-slate-300 w-20 mt-1">
                      Address:
                    </strong>
                    <span>123 Tech Avenue, Innovation City, 12345</span>
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="border-t border-slate-700 pt-8 text-center">
              <p className="text-slate-500">
                &copy; 2025 PCL. All Rights Reserved. This is a representative
                success story.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
