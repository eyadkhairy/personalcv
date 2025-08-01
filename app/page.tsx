"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  MapPin,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Award,
  Code,
  Palette,
  Music,
  BarChart3,
  Users,
  BookOpen,
  Star,
  ChevronDown,
  Instagram,
  Globe,
} from "lucide-react"

// Advanced animations
const floatingAnimation = {
  y: [0, -20, 0],
  transition: {
    duration: 3,
    repeat: Number.POSITIVE_INFINITY,
    ease: "easeInOut",
  },
}

const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Number.POSITIVE_INFINITY,
    ease: "easeInOut",
  },
}

const slideInLeft = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const slideInRight = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function CVWebsite() {
  const [activeSection, setActiveSection] = useState("hero")
  const [isLoading, setIsLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "experience", "education", "skills", "achievements", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-x-hidden">
      {/* Loading Screen */}
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          onAnimationComplete={() => setIsLoading(false)}
        >
          <motion.div
            className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
            transition={{ duration: 1.5, repeat: 1 }}
          >
            AE
          </motion.div>
        </motion.div>
      )}

      {/* Animated Background */}
      <motion.div className="fixed inset-0 opacity-20" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-teal-600/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-teal-500/2 rounded-full blur-2xl" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-green-500/2 rounded-full blur-3xl" />
      </motion.div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-gray-800"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Ahmed Reda Elwan
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {["About", "Experience", "Education", "Skills", "Achievements", "Contact"].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                    activeSection === item.toLowerCase() ? "text-blue-400" : "text-gray-300"
                  }`}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)",
                y: -2,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                onClick={() => window.open("https://www.behance.net/-ahmedreda", "_blank")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Portfolio
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <motion.div className="w-48 h-48 mx-auto mb-8 relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-50"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
              <motion.div
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-400 to-purple-400"
                whileHover={{
                  scale: 1.05,
                  rotate: 5,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(59, 130, 246, 0.5)",
                    "0 0 40px rgba(147, 51, 234, 0.5)",
                    "0 0 20px rgba(59, 130, 246, 0.5)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <img src="/images/ahmed-profile.png" alt="Ahmed Reda Elwan" className="w-full h-full object-cover" />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div>
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent"
              {...fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              Ahmed Reda Elwan
            </motion.h1>
          </motion.div>

          <motion.div
            className="text-xl md:text-2xl text-gray-300 mb-8 space-y-2"
            {...fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { text: "Dental Student", color: "blue" },
                { text: "Multidisciplinary Freelancer", color: "purple" },
                { text: "Junior Designer & Developer", color: "green" },
              ].map((badge, index) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                >
                  <Badge variant="outline" className={`text-${badge.color}-400 border-${badge.color}-400 px-4 py-2`}>
                    {badge.text}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 text-gray-400"
            {...fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05, x: 5 }}>
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>Egypt</span>
            </motion.div>
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05, x: 5 }}>
              <Mail className="w-5 h-5 text-purple-400" />
              <span>ahmeddelwaan@gmail.com</span>
            </motion.div>
          </motion.div>

          <motion.div className="flex justify-center gap-6 mb-12" {...fadeInUp} transition={{ delay: 0.6 }}>
            <motion.div
              whileHover={{
                scale: 1.1,
                rotate: 5,
                boxShadow: "0 15px 35px rgba(59, 130, 246, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </Button>
            </motion.div>
            <motion.div
              whileHover={{
                scale: 1.1,
                rotate: -5,
                boxShadow: "0 15px 35px rgba(147, 51, 234, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white bg-transparent"
                onClick={() => window.open("https://www.behance.net/-ahmedreda", "_blank")}
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View Portfolio
              </Button>
            </motion.div>
          </motion.div>

          <motion.div className="animate-bounce" {...fadeInUp} transition={{ delay: 0.8 }} whileHover={{ scale: 1.2 }}>
            <ChevronDown
              className="w-8 h-8 mx-auto text-gray-400 cursor-pointer"
              onClick={() => scrollToSection("about")}
            />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <motion.section
        id="about"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              About Me
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp}>
              <motion.div
                whileHover={{
                  scale: 1.02,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <motion.p
                      className="text-lg text-gray-300 leading-relaxed"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      I'm a passionate and versatile individual with hands-on experience in several creative and
                      technical fields. I enjoy learning, experimenting, and contributing to projects across design,
                      technology, and education. My diverse background spans from dental studies to sound engineering,
                      programming, and freelancing, making me a well-rounded professional ready to tackle
                      multidisciplinary challenges.
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        id="experience"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Experience
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-purple-500 to-teal-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-6xl mx-auto grid gap-8"
          >
            {/* Featured Experience - Online CV & Portfolio Developer */}
            <motion.div variants={fadeInUp}>
              <motion.div
                whileHover={{
                  scale: 1.02,
                  y: -10,
                  boxShadow: "0 25px 50px rgba(59, 130, 246, 0.2)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/50 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-800/40 hover:to-purple-800/40 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <motion.div
                        className="p-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Code className="w-8 h-8" />
                      </motion.div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                          <motion.h3
                            className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors mb-2"
                            whileHover={{ x: 5 }}
                          >
                            Online CV & Portfolio Developer
                          </motion.h3>
                          <div className="flex flex-col md:items-end">
                            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white mb-2">
                              Remote
                            </Badge>
                            <span className="text-sm text-gray-400">2025 – Present</span>
                          </div>
                        </div>
                        <motion.p
                          className="text-gray-300 leading-relaxed"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          viewport={{ once: true }}
                        >
                          Developed personal branding websites that help individuals present their skills and
                          achievements effectively for job applications, scholarships, and academic purposes.
                        </motion.p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {[
              {
                icon: <Palette className="w-6 h-6" />,
                title: "Graphic Design Experience",
                description:
                  "Gained basic experience in creating visual content for games and websites. Although my involvement was brief, it helped me develop a strong eye for detail and visual aesthetics.",
                color: "from-pink-500 to-rose-500",
              },
              {
                icon: <Music className="w-6 h-6" />,
                title: "Sound Engineering Background",
                description:
                  "Worked for over 1.5 years in audio editing, mixing, and mastering—mainly using FL Studio. I've managed multiple audio projects and developed deep familiarity with sound engineering tools and workflows.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: <Briefcase className="w-6 h-6" />,
                title: "Freelancing",
                description:
                  "Completed a 3-month freelancing and marketing role for an educational platform. My responsibilities included online promotion, content support, and outreach on social media platforms.",
                color: "from-purple-500 to-violet-500",
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Data Analysis",
                description:
                  "Foundational understanding of data analysis using Excel and Google Sheets. I can collect, organize, and interpret data effectively for basic decision-making and reporting.",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Instructor & Mentor",
                description:
                  "I've mentored and trained young learners—mainly in programming—making complex topics easier to understand. I enjoy teaching and sharing knowledge in a friendly and impactful way.",
                color: "from-teal-500 to-blue-500",
              },
            ].map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <motion.div
                          className={`p-3 rounded-lg bg-gradient-to-r ${item.color} group-hover:scale-105 transition-transform duration-300`}
                          whileHover={{ rotate: 15 }}
                        >
                          {item.icon}
                        </motion.div>
                        <div className="flex-1">
                          <motion.h3
                            className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            {item.title}
                          </motion.h3>
                          <p className="text-gray-300 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        id="education"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-green-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Education
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-teal-500 to-green-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp}>
              <motion.div
                whileHover={{
                  scale: 1.02,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <motion.div
                        className="p-4 rounded-lg bg-gradient-to-r from-teal-500 to-green-500"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <GraduationCap className="w-8 h-8" />
                      </motion.div>
                      <div className="flex-1">
                        <motion.h3 className="text-2xl font-bold mb-2 text-white" whileHover={{ x: 5 }}>
                          Bachelor of Dentistry
                        </motion.h3>
                        <p className="text-lg text-teal-400 mb-4">Deraya University</p>
                        <p className="text-gray-300 mb-4">Ongoing (Expected graduation: 2029)</p>
                        <motion.div className="flex items-center gap-2 mb-4" whileHover={{ x: 5 }}>
                          <Star className="w-5 h-5 text-yellow-400" />
                          <span className="text-gray-300">
                            Maintaining a high academic record with distinction-level grades
                          </span>
                        </motion.div>
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                          Honors List Student
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-8">
              <h3 className="text-2xl font-bold mb-6 text-center text-white">Courses & Certifications</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Introduction to Medical Research",
                    institution: "Yale University",
                    year: "2025",
                    color: "from-blue-500 to-purple-500",
                  },
                  {
                    title: "Data Analysis Basics",
                    institution: "YouTube",
                    year: "2024",
                    color: "from-green-500 to-teal-500",
                  },
                  {
                    title: "Sound Engineering Course",
                    institution: "YouTube",
                    year: "2020",
                    color: "from-orange-500 to-red-500",
                  },
                ].map((course, index) => (
                  <motion.div key={index} variants={fadeInUp}>
                    <motion.div
                      whileHover={{
                        scale: 1.05,
                        y: -10,
                        boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <motion.div
                            className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r ${course.color} flex items-center justify-center`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <BookOpen className="w-6 h-6" />
                          </motion.div>
                          <h4 className="font-semibold mb-2 text-white">{course.title}</h4>
                          <p className="text-sm text-gray-400 mb-1">{course.institution}</p>
                          <p className="text-sm text-gray-500">{course.year}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Skills & Expertise
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Sound Engineering", level: 80, color: "from-blue-500 to-cyan-500" },
                { name: "CV & Portfolio Developer", level: 90, color: "from-green-500 to-emerald-500" },
                { name: "Graphic Design", level: 50, color: "from-pink-500 to-rose-500" },
                { name: "Data Analysis", level: 50, color: "from-orange-500 to-red-500" },
                { name: "Teaching & Mentoring", level: 85, color: "from-purple-500 to-violet-500" },
                { name: "Landing Page Developer", level: 90, color: "from-teal-500 to-blue-500" },
              ].map((skill, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                      boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-center mb-3">
                          <motion.h3 className="font-semibold text-white" whileHover={{ x: 5 }}>
                            {skill.name}
                          </motion.h3>
                          <motion.span
                            className="text-sm text-gray-400"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            viewport={{ once: true }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Achievements Section */}
      <motion.section
        id="achievements"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Achievements & Recognition
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"
          >
            {[
              {
                icon: <Award className="w-6 h-6" />,
                title: "ISEF Science & Engineering Fair Participant",
                year: "2021",
                description:
                  "Presented a project focused on building a small, electricity-free water cooler. Earned a certificate and recognition for innovative sustainable thinking.",
                color: "from-yellow-500 to-orange-500",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "International Biology Bowl (IBB) Team Member",
                year: "2021",
                description:
                  "Represented a student team in this global biology competition. Gained experience in advanced biology, teamwork, and competitive problem-solving.",
                color: "from-green-500 to-teal-500",
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: "Founder – Youth for Youth Group",
                year: "2020-2021",
                description:
                  "Founded a student-led initiative that supported high school students by answering academic questions, encouraging teamwork, and organizing collaborative volunteering activities among peers.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: <GraduationCap className="w-6 h-6" />,
                title: "Ideal Student Recognition",
                year: "High School",
                description:
                  "Selected as the Ideal Student at the district level for academic and extracurricular excellence. Also served as a member of the Competitions & Sports Committee.",
                color: "from-blue-500 to-cyan-500",
              },
            ].map((achievement, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300 group h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <motion.div
                          className={`p-3 rounded-lg bg-gradient-to-r ${achievement.color} group-hover:scale-105 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          {achievement.icon}
                        </motion.div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <motion.h3
                              className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors"
                              whileHover={{ x: 5 }}
                            >
                              {achievement.title}
                            </motion.h3>
                            <Badge variant="outline" className="text-xs">
                              {achievement.year}
                            </Badge>
                          </div>
                          <p className="text-gray-300 leading-relaxed">{achievement.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-20 relative"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Let's Connect
            </motion.h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"
              initial={{ width: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            />
            <motion.p
              className="text-xl text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Ready to collaborate on exciting projects or discuss opportunities? I'd love to hear from you!
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: <Mail className="w-8 h-8" />,
                  title: "Email",
                  value: "ahmeddelwaan@gmail.com",
                  link: "mailto:ahmeddelwaan@gmail.com",
                  color: "from-blue-500 to-purple-500",
                },
                {
                  icon: <Instagram className="w-8 h-8" />,
                  title: "Instagram",
                  value: "@3lwan_ii",
                  link: "https://www.instagram.com/3lwan_ii?igsh=MWo1ZmpmZ29rampxbw==",
                  color: "from-pink-500 to-rose-500",
                },
                {
                  icon: <Globe className="w-8 h-8" />,
                  title: "Behance",
                  value: "Portfolio",
                  link: "https://www.behance.net/-ahmedreda",
                  color: "from-teal-500 to-blue-500",
                },
              ].map((contact, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      y: -10,
                      boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300 group cursor-pointer">
                      <CardContent className="p-8 text-center">
                        <a
                          href={contact.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center"
                        >
                          <motion.div
                            className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${contact.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            {contact.icon}
                          </motion.div>
                          <motion.h3
                            className="text-xl font-semibold mb-2 text-white group-hover:text-blue-400 transition-colors"
                            whileHover={{ y: -2 }}
                          >
                            {contact.title}
                          </motion.h3>
                          <p className="text-gray-300 mb-4">{contact.value}</p>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button className={`bg-gradient-to-r ${contact.color} hover:opacity-90 transition-opacity`}>
                              Connect
                            </Button>
                          </motion.div>
                        </a>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="text-center">
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-12 py-4 text-lg"
                  onClick={() => window.open("mailto:ahmeddelwaan@gmail.com", "_blank")}
                >
                  <Mail className="w-6 h-6 mr-3" />
                  Start a Conversation
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <motion.p
            className="text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            © 2025 Ahmed Reda Elwan. Crafted with passion and precision.
          </motion.p>
        </div>
      </footer>
    </div>
  )
}
