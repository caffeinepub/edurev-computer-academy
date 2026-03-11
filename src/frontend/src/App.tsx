import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  FileSpreadsheet,
  Gamepad2,
  GraduationCap,
  Layers,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Monitor,
  PenTool,
  Phone,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

const courses = [
  {
    id: 1,
    icon: Code2,
    name: "Web Design & Development",
    desc: "Build modern websites with HTML, CSS, JavaScript & React",
    badge: "Popular",
  },
  {
    id: 2,
    icon: Monitor,
    name: "Python Programming",
    desc: "Master Python for automation, data science & scripting",
    badge: "Trending",
  },
  {
    id: 3,
    icon: Layers,
    name: "AutoCAD 2D-3D",
    desc: "Professional CAD design for architecture & engineering",
    badge: null,
  },
  {
    id: 4,
    icon: PenTool,
    name: "Graphic Design",
    desc: "Create stunning visuals with Photoshop & CorelDraw",
    badge: "Creative",
  },
  {
    id: 5,
    icon: BarChart3,
    name: "Tally Prime with GST",
    desc: "Complete accounting & GST filing for businesses",
    badge: null,
  },
  {
    id: 6,
    icon: FileSpreadsheet,
    name: "MS Office & Advance Excel",
    desc: "Master productivity tools and advanced Excel formulas",
    badge: "Essential",
  },
  {
    id: 7,
    icon: Cpu,
    name: "Animation 2D-3D",
    desc: "Bring ideas to life with professional animation tools",
    badge: null,
  },
  {
    id: 8,
    icon: Megaphone,
    name: "Digital Marketing",
    desc: "SEO, social media, ads & complete online marketing strategy",
    badge: "Hot",
  },
  {
    id: 9,
    icon: Gamepad2,
    name: "Game Development",
    desc: "Design and build interactive games from scratch",
    badge: null,
  },
  {
    id: 10,
    icon: BookOpen,
    name: "Basic Computer Course",
    desc: "Foundational computer skills for beginners of all ages",
    badge: null,
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Web Developer at TCS",
    review:
      "EDUREV transformed my career! The Web Development course was hands-on, practical, and taught by industry experts. I got placed within 2 months of completing my course. Highly recommended!",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Rohit Meena",
    role: "Graphic Designer, Freelancer",
    review:
      "The Graphic Design course was incredibly well-structured. I went from zero knowledge to landing freelance projects. The faculty is patient, skilled, and always available to help.",
    rating: 5,
    initials: "RM",
  },
  {
    name: "Anita Verma",
    role: "Accountant at Rajasthan Textiles",
    review:
      "Tally Prime with GST course was exactly what I needed. The real-world examples and exercises made everything clear. Now I manage complete accounts for my company confidently.",
    rating: 5,
    initials: "AV",
  },
];

const stats = [
  { icon: BookOpen, value: "300+", label: "Courses Offered" },
  { icon: Users, value: "500+", label: "Students Enrolled" },
  { icon: Star, value: "4.9\u2605", label: "Average Rating" },
  { icon: Award, value: "10+", label: "Years Experience" },
];

const highlights = [
  {
    icon: GraduationCap,
    label: "Certificate Programs",
    desc: "Industry-recognized certifications",
  },
  {
    icon: Users,
    label: "Expert Faculty",
    desc: "Experienced IT professionals",
  },
  {
    icon: TrendingUp,
    label: "Placement Assistance",
    desc: "100% placement support",
  },
  { icon: Clock, label: "Flexible Timings", desc: "Morning & evening batches" },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="flex flex-col leading-none group"
              data-ocid="nav.link"
            >
              <span
                className={`font-display font-black text-xl tracking-tight transition-colors ${
                  scrolled ? "text-primary" : "text-white"
                }`}
              >
                EDUREV
              </span>
              <span
                className={`font-body text-[9px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                  scrolled ? "text-accent-foreground" : "text-amber-300"
                }`}
              >
                COMPUTER ACADEMY
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {["Home", "Courses", "About", "Contact"].map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  data-ocid="nav.link"
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-primary/10 ${
                    scrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("contact")}
                data-ocid="nav.primary_button"
                className="ml-3 gradient-primary text-white font-bold px-6 shadow-md hover:shadow-lg hover:scale-105 transition-all"
              >
                Enroll Now
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-white border-b border-border shadow-xl"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {["Home", "Courses", "About", "Contact"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase())}
                    className="text-left px-4 py-3 rounded-lg font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <Button
                  onClick={() => scrollTo("contact")}
                  className="gradient-primary text-white font-bold mt-2"
                >
                  Enroll Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-classroom.dim_1200x600.jpg')",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-indigo-900/85 to-slate-900/90" />
        {/* Geometric accents */}
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge className="mb-6 bg-amber-400/20 text-amber-300 border-amber-400/40 font-semibold px-4 py-1.5 text-sm">
              &#127891; Jaipur&apos;s Premier IT Training Institute
            </Badge>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight text-balance mb-6">
              Transform Your Career with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Expert Computer Training
              </span>
            </h1>
            <p className="font-body text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              300+ Courses &nbsp;&bull;&nbsp; Industry-Certified
              &nbsp;&bull;&nbsp; Practical Learning &nbsp;&bull;&nbsp;
              Jaipur&apos;s Premier IT Institute
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                data-ocid="hero.primary_button"
                className="bg-green-500 hover:bg-green-600 text-white font-bold text-base px-8 py-6 shadow-lg shadow-green-500/30 hover:scale-105 transition-all"
              >
                <a
                  href="https://wa.me/+916377714078"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiWhatsapp className="mr-2 h-5 w-5" />
                  Contact Us on WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("courses")}
                data-ocid="hero.secondary_button"
                className="border-white/40 text-white bg-white/10 hover:bg-white/20 font-bold text-base px-8 py-6 backdrop-blur-sm hover:scale-105 transition-all"
              >
                Explore Courses
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                className="w-1 h-2 bg-white/60 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center gap-2"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-md">
                  <stat.icon className="text-white h-6 w-6" />
                </div>
                <div className="font-display font-black text-3xl text-primary">
                  {stat.value}
                </div>
                <div className="font-body text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 font-semibold">
              What We Teach
            </Badge>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
              Our Popular Courses
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
              Industry-aligned programs designed to give you real-world skills
              and certification.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                data-ocid={`courses.item.${course.id}`}
              >
                <Card className="card-hover h-full border border-border bg-white shadow-sm group cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:gradient-primary group-hover:bg-none transition-all duration-300">
                        <course.icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      {course.badge && (
                        <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[10px] font-bold">
                          {course.badge}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-[15px] text-foreground mb-2 leading-tight">
                      {course.name}
                    </h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      {course.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("contact")}
              className="gradient-primary text-white font-bold px-10 py-6 text-base shadow-lg hover:scale-105 transition-all"
            >
              Enroll in a Course
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-indigo-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 font-semibold">
                About Us
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
                Empowering Students with
                <span className="text-primary"> Future-Ready</span> Skills
              </h2>
              <p className="font-body text-muted-foreground text-base lg:text-lg leading-relaxed mb-8">
                EDUREV COMPUTER ACADEMY is a premier computer institute
                dedicated to providing high-quality, industry-relevant IT
                education. We equip students with knowledge and practical skills
                necessary to thrive in the ever-evolving world of technology.
              </p>
              <p className="font-body text-muted-foreground text-base leading-relaxed">
                Located in the heart of Jaipur, our institute has been shaping
                IT careers for over a decade. With expert faculty,
                state-of-the-art labs, and placement support, we are committed
                to your success.
              </p>
              <Button
                size="lg"
                onClick={() => scrollTo("contact")}
                className="mt-8 gradient-primary text-white font-bold px-8 shadow-lg hover:scale-105 transition-all"
              >
                Get in Touch
              </Button>
            </motion.div>

            {/* Highlights column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="border border-border bg-white shadow-sm card-hover h-full">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-md">
                        <h.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-base text-foreground mb-1">
                        {h.label}
                      </h3>
                      <p className="font-body text-xs text-muted-foreground">
                        {h.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 font-semibold">
              Student Stories
            </Badge>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-foreground">
              What Our Students Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <Card className="card-hover h-full border border-border shadow-sm">
                  <CardContent className="p-7">
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }, (_, starIdx) => (
                        <Star
                          key={`${t.name}-star-${starIdx + 1}`}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    {/* Quote */}
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                      &ldquo;{t.review}&rdquo;
                    </p>
                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm shadow">
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-display font-bold text-sm text-foreground">
                          {t.name}
                        </div>
                        <div className="font-body text-xs text-muted-foreground">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA Banner */}
      <section
        id="contact"
        className="py-20 lg:py-28 gradient-hero relative overflow-hidden"
      >
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-300/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-amber-400/20 text-amber-300 border-amber-400/30 font-semibold px-4 py-1.5">
              &#128640; Start Today
            </Badge>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-6 text-balance">
              Ready to Start Your Tech Journey?
            </h2>
            <p className="font-body text-white/70 text-lg mb-10">
              Join 500+ successful students at EDUREV. Call, visit, or message
              us to enroll today.
            </p>

            <div className="grid sm:grid-cols-3 gap-5 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <Phone className="h-6 w-6 text-amber-300 mx-auto mb-3" />
                <div className="font-display font-bold text-white text-sm mb-1">
                  Phone
                </div>
                <a
                  href="tel:+916377714078"
                  className="font-body text-white/80 text-sm hover:text-amber-300 transition-colors"
                >
                  +91 6377714078
                </a>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <MapPin className="h-6 w-6 text-amber-300 mx-auto mb-3" />
                <div className="font-display font-bold text-white text-sm mb-1">
                  Address
                </div>
                <p className="font-body text-white/80 text-xs leading-relaxed">
                  Shop No. S23, near Arjun Nagar Underpass, Gopal Pura Mode,
                  Jaipur, Rajasthan 302015
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <Clock className="h-6 w-6 text-amber-300 mx-auto mb-3" />
                <div className="font-display font-bold text-white text-sm mb-1">
                  Hours
                </div>
                <p className="font-body text-white/80 text-sm">
                  Monday &ndash; Saturday
                  <br />
                  8:00 AM &ndash; 7:00 PM
                </p>
              </div>
            </div>

            <Button
              size="lg"
              asChild
              data-ocid="contact.primary_button"
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-10 py-7 shadow-xl shadow-green-500/30 hover:scale-105 transition-all rounded-xl"
            >
              <a
                href="https://wa.me/+916377714078"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiWhatsapp className="mr-3 h-6 w-6" />
                Chat with Us on WhatsApp
              </a>
            </Button>

            <div className="mt-6 flex items-center justify-center gap-2 text-white/50 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span>Free counselling session available</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex flex-col leading-none mb-4">
                <span className="font-display font-black text-2xl tracking-tight text-white">
                  EDUREV
                </span>
                <span className="font-body text-[9px] font-semibold tracking-[0.2em] uppercase text-amber-400">
                  COMPUTER ACADEMY
                </span>
              </div>
              <p className="font-body text-sm text-white/60 leading-relaxed max-w-xs">
                Jaipur&apos;s premier IT training institute empowering students
                with practical, industry-relevant computer education since 2014.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-widest text-white/50 mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {["Home", "Courses", "About", "Contact"].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.toLowerCase())}
                      className="font-body text-sm text-white/70 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                    >
                      <ChevronRight className="h-3 w-3" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-widest text-white/50 mb-5">
                Contact
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <a
                    href="tel:+916377714078"
                    className="font-body text-sm text-white/70 hover:text-amber-400 transition-colors"
                  >
                    +91 6377714078
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="font-body text-sm text-white/70 leading-relaxed">
                    Shop No. S23, near Arjun Nagar Underpass, Gopal Pura Mode,
                    Jaipur, Rajasthan 302015
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageCircle className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                  <a
                    href="https://wa.me/+916377714078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-white/70 hover:text-green-400 transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-white/40">
              &copy; {currentYear} EDUREV COMPUTER ACADEMY. All rights reserved.
            </p>
            <p className="font-body text-xs text-white/30">
              Built with &hearts; using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
