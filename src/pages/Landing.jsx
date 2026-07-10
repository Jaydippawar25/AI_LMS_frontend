import { Link } from "react-router-dom";
import {
  Brain,
  BookOpen,
  ClipboardList,
  BarChart3,
  Star,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  GraduationCap,
  Users,
  Award,
  Zap,
  Mail,
} from "lucide-react";
import {
  FaFacebook as Facebook,
  FaTwitter as Twitter,
  FaInstagram as Instagram,
  FaLinkedin as Linkedin,
} from "react-icons/fa";
import { useState } from "react";

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: Brain,
      title: "AI Tutor",
      desc: "Get instant answers to any academic question powered by advanced Claude AI. Available 24/7.",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      icon: BookOpen,
      title: "Personalized Learning",
      desc: "AI-powered course recommendations tailored to your interests, skills, and career goals.",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: ClipboardList,
      title: "Quizzes & Assignments",
      desc: "Auto-generated quizzes and AI-evaluated assignments with instant detailed feedback.",
      color: "bg-pink-50 text-pink-600",
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      desc: "Track your learning journey with detailed insights and performance analytics.",
      color: "bg-green-50 text-green-600",
    },
  ];

  const courses = [
    {
      title: "Java Programming",
      category: "Programming",
      students: 1240,
      rating: 4.8,
      color: "bg-indigo-500",
    },
    {
      title: "Spring Boot Backend",
      category: "Backend",
      students: 980,
      rating: 4.9,
      color: "bg-purple-500",
    },
    {
      title: "React Frontend",
      category: "Frontend",
      students: 1560,
      rating: 4.7,
      color: "bg-pink-500",
    },
    {
      title: "Machine Learning",
      category: "AI/ML",
      students: 870,
      rating: 4.8,
      color: "bg-green-500",
    },
    {
      title: "Database Design",
      category: "Database",
      students: 740,
      rating: 4.6,
      color: "bg-yellow-500",
    },
    {
      title: "DevOps & Docker",
      category: "DevOps",
      students: 620,
      rating: 4.7,
      color: "bg-blue-500",
    },
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer",
      text: "AI-LMS completely changed how I learn. The AI tutor is like having a personal mentor available 24/7!",
      avatar: "R",
      color: "bg-indigo-500",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "Computer Science Student",
      text: "The AI-generated quizzes helped me prepare for exams much better. Highly recommended!",
      avatar: "P",
      color: "bg-purple-500",
      rating: 5,
    },
    {
      name: "Arjun Mehta",
      role: "Full Stack Developer",
      text: "The personalized learning paths and instant AI feedback on assignments is absolutely amazing.",
      avatar: "A",
      color: "bg-pink-500",
      rating: 5,
    },
  ];

  const stats = [
    { value: "10K+", label: "Students", icon: Users },
    { value: "500+", label: "Courses", icon: BookOpen },
    { value: "50+", label: "Instructors", icon: GraduationCap },
    { value: "98%", label: "Satisfaction", icon: Award },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ========== NAVBAR ========== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <GraduationCap className="text-indigo-600" size={28} />
            <span className="text-xl font-bold text-indigo-600">AI-LMS</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-gray-600 hover:text-indigo-600 transition font-medium text-sm"
            >
              Home
            </a>
            <a
              href="#features"
              className="text-gray-600 hover:text-indigo-600 transition font-medium text-sm"
            >
              Features
            </a>
            <a
              href="#courses"
              className="text-gray-600 hover:text-indigo-600 transition font-medium text-sm"
            >
              Courses
            </a>
            <a
              href="#testimonials"
              className="text-gray-600 hover:text-indigo-600 transition font-medium text-sm"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-gray-600 hover:text-indigo-600 transition font-medium text-sm"
            >
              Contact
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-50 transition text-sm"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-indigo-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-indigo-700 transition text-sm"
            >
              Sign Up Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            <a
              href="#home"
              className="block text-gray-600 hover:text-indigo-600 font-medium"
            >
              Home
            </a>
            <a
              href="#features"
              className="block text-gray-600 hover:text-indigo-600 font-medium"
            >
              Features
            </a>
            <a
              href="#courses"
              className="block text-gray-600 hover:text-indigo-600 font-medium"
            >
              Courses
            </a>
            <a
              href="#testimonials"
              className="block text-gray-600 hover:text-indigo-600 font-medium"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="block text-gray-600 hover:text-indigo-600 font-medium"
            >
              Contact
            </a>
            <div className="flex gap-3 pt-2">
              <Link
                to="/login"
                className="flex-1 text-center text-indigo-600 border border-indigo-600 font-semibold px-4 py-2 rounded-lg text-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex-1 text-center bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ========== HERO SECTION ========== */}
      <section
        id="home"
        className="pt-24 pb-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <Zap size={14} /> AI-Powered Learning Platform
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Learn Smarter
                <span className="text-indigo-600"> with AI</span>
              </h1>
              <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                Experience personalized education powered by artificial
                intelligence. Get instant AI tutoring, auto-generated quizzes,
                and smart feedback on your assignments — all in one platform.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-indigo-700 transition text-lg shadow-lg shadow-indigo-200"
                >
                  Get Started Free <ArrowRight size={20} />
                </Link>
                <a
                  href="#features"
                  className="flex items-center gap-2 text-indigo-600 font-semibold px-8 py-4 rounded-xl border-2 border-indigo-200 hover:border-indigo-400 transition text-lg"
                >
                  Learn More
                </a>
              </div>
              {/* Checkmarks */}
              <div className="flex flex-wrap gap-6">
                {["Free to start", "AI-powered", "Learn at your pace"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-gray-600 text-sm"
                    >
                      <CheckCircle className="text-green-500" size={18} />
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Right — Hero Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Brain size={22} />
                  </div>
                  <div>
                    <p className="font-bold">AI Tutor</p>
                    <p className="text-indigo-200 text-xs">Always available</p>
                  </div>
                  <span className="ml-auto bg-green-400 text-green-900 text-xs font-bold px-2 py-1 rounded-full">
                    LIVE
                  </span>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 mb-4">
                  <p className="text-sm text-indigo-100 mb-3">
                    👤 Student: "Explain Java inheritance?"
                  </p>
                  <p className="text-sm leading-relaxed">
                    🤖 AI: "Java inheritance allows a class to inherit
                    properties from another class using the{" "}
                    <code className="bg-white/20 px-1 rounded">extends</code>{" "}
                    keyword..."
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Courses", value: "500+" },
                    { label: "Students", value: "10K+" },
                    { label: "Rating", value: "4.9★" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="bg-white/10 rounded-xl p-3 text-center"
                    >
                      <p className="font-bold text-lg">{s.value}</p>
                      <p className="text-indigo-200 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">
                    Assignment Graded
                  </p>
                  <p className="text-xs text-gray-400">Score: 95/100</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="text-indigo-500" size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">
                    Quiz Generated
                  </p>
                  <p className="text-xs text-gray-400">10 questions ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="text-indigo-600" size={24} />
                </div>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
                <p className="text-gray-500 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wide">
              Features
            </span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-4">
              Everything You Need to Learn
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Our AI-powered platform provides all the tools you need for an
              exceptional learning experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition border border-gray-100 hover:border-indigo-200"
              >
                <Link to="/login" className="block">
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                    {/* card content */}
                  </div>
                </Link>
                <div
                  className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== COURSES ========== */}
      <section id="courses" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wide">
              Popular Courses
            </span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-4">
              Start Learning Today
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Choose from hundreds of courses taught by expert instructors with
              AI-enhanced learning tools.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden group"
              >
                <div className={`${course.color} h-2`} />
                <div className="p-6">
                  <div
                    className={`${course.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                  >
                    <BookOpen className="text-white" size={22} />
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {course.category}
                  </span>
                  <h3 className="font-bold text-gray-800 text-lg mt-3 mb-4">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      <Star
                        className="text-yellow-400 fill-yellow-400"
                        size={16}
                      />
                      <span className="font-semibold text-sm">
                        {course.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <Users size={14} />
                      <span>{course.students.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-indigo-700 transition"
            >
              View All Courses <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section
        id="testimonials"
        className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wide">
              Testimonials
            </span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-4">
              What Our Students Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="text-yellow-400 fill-yellow-400"
                      size={16}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div
                    className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center`}
                  >
                    <span className="text-white font-bold">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">
                      {t.name}
                    </p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA SECTION ========== */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-indigo-100 text-xl mb-8">
            Join thousands of students already learning smarter with AI-LMS.
            Start your free journey today!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-white text-indigo-600 font-bold px-8 py-4 rounded-xl hover:bg-indigo-50 transition text-lg shadow-lg"
            >
              Get Started Free <ArrowRight size={20} />
            </Link>
            <Link
              to="/login"
              className="flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition text-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wide">
              Contact
            </span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Have questions? We'd love to hear from you.
            </p>
          </div>
          <div className="max-w-xl mx-auto">
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              />
              <button className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2">
                <Mail size={18} /> Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-indigo-400" size={24} />
                <span className="text-lg font-bold">AI-LMS</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering learners worldwide with AI-powered education tools.
              </p>
              <div className="flex gap-3 mt-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {["Courses", "AI Tutor", "Quizzes", "Assignments"].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {["About Us", "Blog", "Careers", "Contact"].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                {[
                  "Help Center",
                  "Privacy Policy",
                  "Terms of Service",
                  "FAQ",
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © 2026 AI-LMS. All rights reserved. Built with ❤️ and AI.
          </div>
        </div>
      </footer>
    </div>
  );
}
