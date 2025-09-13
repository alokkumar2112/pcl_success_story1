"use client"

import { useState, useEffect } from "react"
import Head from "next/head"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  Globe,
  GitMerge,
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
  ArrowRight,
  Star,
  Target,
  Rocket,
} from "lucide-react"

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -50])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  }

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  }

  return (
    <>
      <Head>
        <title>PCL & Oras Group Success Story | Oracle HCM Cloud Transformation</title>
        <meta
          name="description"
          content="Discover how PCL transformed Oras Group's HR operations with Oracle HCM Cloud across 16 countries"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="bg-background text-foreground overflow-x-hidden">
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <motion.header
          className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border shadow-lg"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <motion.div className="text-3xl font-bold" whileHover={{ scale: 1.05 }}>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">PCL</span>
            </motion.div>

            <motion.button
              className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center gap-2"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(8, 145, 178, 0.25)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </nav>
        </motion.header>

        <motion.section
          className="relative min-h-screen flex items-center justify-center pt-20"
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Hero background image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/modern-corporate-office-with-digital-transformatio.jpg"
              alt="Digital transformation background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/45 via-background/75 to-background" />
          </div>

          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div className="mb-6" variants={itemVariants}>
              <motion.div
                className="inline-block bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full px-8 py-3 mb-6 border border-primary/30 backdrop-blur-sm"
                
              >
                <span className="text-primary font-semibold flex items-center gap-2">
                  <Star className="w-5 h-5 text-secondary" />
                  Success Story
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                <span className="bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent text-balance">
                  PCL Drives HR
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Transformation
                </span>
                <br />
                <span className="text-muted-foreground">for Oras Group</span>
              </h1>
            </motion.div>

            <motion.p
              className="text-2xl text-muted-foreground max-w-5xl mx-auto mb-16 leading-relaxed text-pretty"
              variants={itemVariants}
            >
              A landmark success story illustrating how an iconic multinational manufacturer modernized its human
              capital management into a globally harmonized platform with
              <span className="text-primary font-semibold"> Oracle HCM Cloud</span>.
            </motion.p>

            <motion.div className="flex flex-wrap justify-center items-center gap-12 mb-16" variants={itemVariants}>
              <motion.div
                className="bg-card p-8 rounded-3xl border border-secondary/30 shadow-xl hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img src="/pcl_logo.png" alt="PCL Logo" className="w-20 h-20 object-contain" />
              </motion.div>

              <motion.div
                className="text-5xl text-primary animate-pulse-glow"
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Sparkles />
              </motion.div>

              <motion.div
                className="bg-card p-8 rounded-3xl border border-secondary/30 shadow-xl hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img src="/oras-group_logo.svg" alt="Oras Group Logo" className="w-20 h-20 object-contain" />
              </motion.div>

              <motion.div
                className="text-5xl text-secondary"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                +
              </motion.div>

              <motion.div
                className="bg-card p-8 rounded-3xl border border-secondary/30 shadow-xl hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img src="/oracle.png" alt="Oracle HCM Logo" className="w-20 h-20 object-contain" />
              </motion.div>
            </motion.div>

            <motion.div className="animate-bounce" variants={itemVariants}>
              <ChevronDown className="w-8 h-8 mx-auto text-muted-foreground" />
            </motion.div>
          </div>

          <motion.div
            className="absolute top-32 left-10 text-primary/30 animate-float"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <Globe className="w-16 h-16" />
          </motion.div>
          <motion.div
            className="absolute bottom-32 right-10 text-secondary/30 animate-float"
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            style={{ animationDelay: "3s" }}
          >
            <Rocket className="w-20 h-20" />
          </motion.div>
        </motion.section>

        <motion.section
          className="py-24 bg-gradient-to-br from-destructive/5 to-secondary/10 relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0">
            <img
              src="/business-challenges-abstract-visualization.jpg"
              alt="Business challenges"
              className="w-full h-full object-cover opacity-5"
            />
          </div>
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-20"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent text-balance">
                  A Story of Strategic
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Partnership
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
                This is the story of how a shared vision for innovation between PCL and Oras Group, powered by Oracle
                technology, led to remarkable business outcomes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                className="bg-card/80 backdrop-blur-sm p-10 rounded-3xl border border-border shadow-xl hover:shadow-2xl transition-all duration-500"
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(8, 145, 178, 0.15)",
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                    <Zap className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-3xl font-bold">
                    About <span className="text-primary">PCL</span>
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  PCL is a leading Oracle implementation partner renowned for its deep expertise and innovative
                  AI-driven implementation accelerators. We empower businesses to achieve peak performance through
                  expert implementation, optimization, and management of their digital infrastructure.
                </p>
              </motion.div>

              <motion.div
                className="bg-card/80 backdrop-blur-sm p-10 rounded-3xl border border-border shadow-xl hover:shadow-2xl transition-all duration-500"
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(249, 115, 22, 0.15)",
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-secondary to-secondary/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                    <Award className="w-8 h-8 text-secondary-foreground" />
                  </div>
                  <h3 className="text-3xl font-bold">About Oras Group</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  With an 80-year history, Oras Group is a European leader in sanitary fittings. Headquartered in
                  Finland, it operates across 16 countries with ~1,400 employees. This multinational footprint demanded
                  a sophisticated and unified workforce management solution.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="py-24 bg-gradient-to-br from-destructive/5 to-secondary/10 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0">
            <img
              src="/business-challenges-abstract-visualization.jpg"
              alt="Business challenges"
              className="w-full h-full object-cover opacity-5"
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  The Challenge
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
                Oras Group's global scale presented significant HR and operational complexities that required a modern,
                unified solution.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  icon: Globe,
                  title: "Global Complexity",
                  description:
                    "Managing HR and payroll across 16 countries with diverse labor laws, languages, and union rules was a significant administrative burden.",
                  gradient: "from-destructive to-destructive/80",
                  image: "/global-business-complexity-map.jpg",
                },
                {
                  icon: GitMerge,
                  title: "Fragmented Systems",
                  description:
                    "A massive data migration challenge existed, requiring consolidation of disparate HR and payroll systems to ensure data integrity.",
                  gradient: "from-secondary to-secondary/80",
                  image: "/fragmented-systems-integration.jpg",
                },
                {
                  icon: Target,
                  title: "Need for Digitalization",
                  description:
                    "The imperative to digitally transform HR processes to enhance efficiency, harness AI-driven insights, and improve employee experience.",
                  gradient: "from-chart-2 to-chart-2/80",
                  image: "/digital-transformation.png",
                },
              ].map((challenge, index) => (
                <motion.div
                  key={index}
                  className="bg-card/90 backdrop-blur-sm p-8 rounded-3xl border border-border text-center shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden relative"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute top-0 left-0 w-full h-32 overflow-hidden rounded-t-3xl">
                    <img
                      src={challenge.image || "/placeholder.svg"}
                      alt={challenge.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <motion.div
                    className={`w-20 h-20 bg-gradient-to-r ${challenge.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10 mt-8`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <challenge.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">{challenge.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{challenge.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Excellence Section */}
        <motion.section
          className="py-24 bg-gradient-to-br from-destructive/5 to-secondary/10 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0">
            <img
              src="/business-challenges-abstract-visualization.jpg"
              alt="Implementation excellence"
              className="w-full h-full object-cover opacity-10"
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  PCL's Implementation Excellence
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
                PCL's proprietary AI-powered accelerators enhanced solution quality and accelerated the delivery
                timetable, ensuring rapid ROI.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  icon: Bot,
                  title: "AI-Driven Test Automation",
                  description:
                    "Ensured system reliability and flawless performance through intelligent, automated testing cycles.",
                  gradient: "from-primary to-primary/80",
                  image: "/ai-automation-testing.jpg",
                },
                {
                  icon: FileBarChart,
                  title: "Intelligent Report Generation",
                  description:
                    "Leveraged AI to rapidly create OTBI reports, providing immediate, actionable business insights from day one.",
                  gradient: "from-secondary to-secondary/80",
                  image: "/intelligent-reporting.jpg",
                },
                {
                  icon: GitPullRequestArrow,
                  title: "Automated Impact Analysis",
                  description:
                    "Streamlined change management and ensured seamless quarterly updates with automated analysis tools.",
                  gradient: "from-chart-2 to-chart-2/80",
                  image: "/impact-analysis.jpg",
                },
              ].map((excellence, index) => (
                <motion.div
                  key={index}
                  className="bg-card/90 backdrop-blur-sm p-8 rounded-3xl border border-border text-center shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden relative"
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute top-0 left-0 w-full h-32 overflow-hidden rounded-t-3xl">
                    <img
                      src={excellence.image || "/placeholder.svg"}
                      alt={excellence.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <motion.div
                    className={`w-20 h-20 bg-gradient-to-r ${excellence.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10 mt-8`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <excellence.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">{excellence.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{excellence.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Solution Section */}
        <motion.section
          className="py-24 bg-gradient-to-br from-destructive/5 to-secondary/10 relative "
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0">
            <img
              src="/business-challenges-abstract-visualization.jpg"
              alt="Business challenges"
              className="w-full h-full object-cover opacity-5"
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  The PCL & Oracle HCM Solution
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
                Recognized as a market leader, Oracle HCM Cloud was the strategic choice for its innovation,
                enterprise-grade security, and scalability. PCL implemented a comprehensive suite of modules to create a
                unified, intelligent HR platform.
              </p>
            </motion.div>

            <motion.div
              className="max-w-6xl mx-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
                Implemented Oracle HCM Cloud Modules
              </h3>

              <div className="grid md:grid-cols-2 gap-10">
                <motion.div
                  className="bg-card/90 backdrop-blur-sm p-10 rounded-3xl border border-border shadow-xl hover:shadow-2xl transition-all duration-500"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(8, 145, 178, 0.15)",
                  }}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                      <Shield className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h4 className="font-bold text-2xl text-primary">Core Foundation</h4>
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
                        <CheckCircle className="w-5 h-5 text-chart-3 mt-1 flex-shrink-0" />
                        <div>
                          <strong className="text-primary">{item.title}:</strong>
                          <span className="text-muted-foreground ml-2">{item.desc}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  className="bg-card/90 backdrop-blur-sm p-10 rounded-3xl border border-border shadow-xl hover:shadow-2xl transition-all duration-500"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(249, 115, 22, 0.15)",
                  }}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-secondary to-secondary/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                      <TrendingUp className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <h4 className="font-bold text-2xl text-secondary">Advanced & Strategic</h4>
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
                        <CheckCircle className="w-5 h-5 text-chart-3 mt-1 flex-shrink-0" />
                        <div>
                          <strong className="text-secondary">{item.title}:</strong>
                          <span className="text-muted-foreground ml-2">{item.desc}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          className="py-24 bg-gradient-to-br from-chart-3/10 to-primary/5 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0">
            <img
              src="/business-success-metrics-dashboard.jpg"
              alt="Success metrics"
              className="w-full h-full object-cover opacity-5"
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              className="text-center mb-20"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-chart-3 to-primary bg-clip-text text-transparent text-balance">
                  The Results: A Landmark Success
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-5xl mx-auto text-pretty">
                The partnership delivered transformative results, providing significant, measurable improvements and a
                rapid return on investment within six months.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10 mb-20">
              {[
                {
                  number: "50%",
                  title: "Reduction in HR Process Time",
                  desc: "Automation and self-service capabilities dramatically increased operational efficiency.",
                  icon: TrendingUp,
                  color: "chart-3",
                },
                {
                  number: "99%",
                  title: "Payroll Accuracy",
                  desc: "Achieved exceptional payroll accuracy across all 16 countries, ensuring compliance and employee trust.",
                  icon: Shield,
                  color: "primary",
                },
                {
                  number: "15%",
                  title: "Uplift in Employee Engagement",
                  desc: "A modern, intuitive platform improved the overall employee experience and satisfaction.",
                  icon: Users,
                  color: "secondary",
                },
              ].map((result, index) => (
                <motion.div
                  key={index}
                  className="bg-card/90 backdrop-blur-sm p-10 rounded-3xl border border-border text-center shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 25px 50px -12px rgba(52, 211, 153, 0.25)",
                  }}
                  viewport={{ once: true }}
                >
                  <div className="absolute top-4 right-4">
                    <result.icon className={`w-8 h-8 text-${result.color} opacity-20`} />
                  </div>

                  <motion.div
                    className={`text-${result.color} text-7xl font-bold mb-6`}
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
                  <h3 className="text-2xl font-semibold text-foreground mb-4">{result.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{result.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="max-w-5xl mx-auto text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="bg-card/90 backdrop-blur-sm p-12 rounded-3xl border border-border shadow-2xl relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />

                <motion.div
                  className="w-32 h-32 bg-gradient-to-r from-chart-3 to-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl relative z-10"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Users className="w-16 h-16 text-white" />
                </motion.div>

                <blockquote className="text-3xl italic text-foreground mb-8 leading-relaxed relative z-10 text-balance">
                  "PCL's proven methodologies and deep domain expertise, combined with Oracle HCM Cloud's technology
                  leadership, have positioned Oras Group to remain a dominant force in European manufacturing for
                  decades to come."
                </blockquote>

                <div className="font-bold text-primary text-xl relative z-10">Executive Team</div>
                <div className="text-muted-foreground relative z-10">Oras Group</div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <footer className="bg-gradient-to-br from-card to-muted border-t border-border relative z-10">
          <div className="container mx-auto px-6 py-20">
            <div className="grid md:grid-cols-2 gap-16 mb-16">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-4xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">PCL</span>
                </h3>
                <p className="text-muted-foreground mb-10 text-xl leading-relaxed">
                  Ready to start your own success story? <br />
                  Let's talk about how PCL and Oracle can transform your business.
                </p>
                <motion.button
                  className="bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold px-10 py-4 rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center gap-3"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(8, 145, 178, 0.25)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>

              <motion.div
                className="text-muted-foreground"
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="text-2xl font-semibold text-foreground mb-8">Contact Information</h4>
                <div className="space-y-6 text-lg">
                  <p className="flex items-center">
                    <strong className="text-foreground w-24">Email:</strong>
                    <span className="text-primary">contact@pcl.com</span>
                  </p>
                  <p className="flex items-center">
                    <strong className="text-foreground w-24">Phone:</strong>
                    <span>+1 (555) 123-4567</span>
                  </p>
                  <p className="flex items-start">
                    <strong className="text-foreground w-24 mt-1">Address:</strong>
                    <span>123 Tech Avenue, Innovation City, 12345</span>
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="border-t border-border pt-8 text-center">
              <p className="text-muted-foreground">
                &copy; 2025 PCL. All Rights Reserved. This is a representative success story.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}