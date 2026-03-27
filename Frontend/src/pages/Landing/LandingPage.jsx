import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap, ArrowRight, Star, Menu, X, CheckCircle2, School, Building2, Mail, Phone, MapPin,
} from 'lucide-react';

const modules = [
  'Student Management',
  'Attendance Tracking',
  'Fee Management',
  'Assignments',
  'Class and Batch Operations',
  'Exams and Performance',
];

const erpCards = [
  {
    title: 'School ERP',
    subtitle: 'For K-12 and formal institutions',
    desc: 'Structured class-section workflows, parent communication, and report card processes.',
    to: '/school-erp',
    icon: School,
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    title: 'Coaching ERP',
    subtitle: 'For coaching and test-prep institutes',
    desc: 'Batch-first operations, assignment cycles, test series, and performance analytics.',
    to: '/coaching-erp',
    icon: Building2,
    gradient: 'from-indigo-600 to-blue-600',
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch {
    user = null;
  }

  const isClient = user?.role === 'client';
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // --- Contact / Book Demo form ---
  const [contactForm, setContactForm] = useState({ name: '', email: '', service: 'School ERP', message: '' });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactLoading(true);
    setContactSuccess(false);
    try {
      await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      setContactSuccess(true);
      setContactForm({ name: '', email: '', service: 'School ERP', message: '' });
    } catch (err) {
      console.error('Contact form error:', err);
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl grid place-items-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </span>
              <span className="font-bold text-slate-900">NextGen ERP Solutions</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-sm text-slate-600 hover:text-slate-900">What is ERP</a>
              <a href="#select-erp" className="text-sm text-slate-600 hover:text-slate-900">Select ERP</a>
              <a href="#contact" className="text-sm text-slate-600 hover:text-slate-900">Contact</a>
            </div>
            <div className="hidden md:flex items-center gap-2">
              {isClient ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" className="btn-ghost text-sm">
                  Login
                </Link>
              )}
              <Link to="/register" className="btn-primary text-sm">Start free</Link>
            </div>
            <button onClick={() => setMenuOpen((s) => !s)} className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden border-t border-slate-100 py-3 flex flex-col gap-2">
              <a href="#about" className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100">What is ERP</a>
              <a href="#select-erp" className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100">Select ERP</a>
              <a href="#contact" className="px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100">Contact</a>
              <div className="pt-2 flex gap-2">
                {isClient ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="bg-red-600 text-white text-sm flex-1 justify-center px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                  >
                    Logout
                  </button>
                ) : (
                  <Link to="/login" className="btn-secondary text-sm flex-1 justify-center">Login</Link>
                )}
                <Link to="/register" className="btn-primary text-sm flex-1 justify-center">Start free</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <main>
        <section className="relative overflow-hidden py-24 bg-gradient-to-br from-indigo-50 via-white to-blue-50">
          <div className="absolute -top-20 -right-12 w-80 h-80 bg-blue-400/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-12 w-80 h-80 bg-purple-400/30 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-4xl mx-auto animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200 shadow-sm">
                <Star className="w-3.5 h-3.5 fill-indigo-600 text-indigo-600" />
                Premium ERP for modern institutions
              </div>
              <h1 className="mt-5 text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
                Cleaner ERP experience for
                {' '}
                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">School & Coaching</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
                NextGen ERP unifies operations, academics, and communication with smooth workflows and minimal clutter.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#select-erp"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-transform"
                >
                  Choose ERP Type <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => document.getElementById('book-demo')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center bg-white border border-gray-200 text-slate-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Book Demo
                </button>
                <Link
                  to={user?.role === 'client' ? '/customize' : '/login'}
                  className="inline-flex items-center justify-center bg-white border border-gray-200 text-slate-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Customize ERP
                </Link>
              </div>
              <div className="mt-8 mx-auto max-w-md rounded-2xl bg-white/80 backdrop-blur border border-white shadow-md px-5 py-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xl font-bold text-slate-900">500+</p>
                    <p className="text-xs text-slate-500">Institutes</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-slate-900">99.9%</p>
                    <p className="text-xs text-slate-500">Uptime</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-slate-900">24/7</p>
                    <p className="text-xs text-slate-500">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl font-black text-slate-900">What is ERP for education?</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Education ERP centralizes admissions, class operations, attendance, finance, assignments, and results into one connected system.
              </p>
            </div>
            <div className="card p-6">
              <p className="text-sm font-semibold text-slate-900">Core modules</p>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {modules.map((item) => (
                  <div key={item} className="text-sm text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="select-erp" className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center px-2">
              <p className="inline-flex text-xs uppercase tracking-[0.18em] text-indigo-600 font-semibold bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                Core Requirement
              </p>
              <h2 className="mt-4 text-3xl lg:text-4xl font-black text-slate-900 leading-tight">Choose your product</h2>
              <p className="mt-3 text-slate-600 max-w-2xl mx-auto">Start with the right product flow for your institution type.</p>
            </div>
            <div className="mt-12 grid lg:grid-cols-2 gap-7 lg:gap-8 items-stretch">
              {erpCards.map((erp) => (
                <div key={erp.title} className="card-hover p-7 lg:p-8">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${erp.gradient} text-white grid place-items-center`}>
                    <erp.icon className="w-5 h-5" />
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-wider text-slate-500">{erp.subtitle}</p>
                  <h3 className="mt-1 text-2xl font-black text-slate-900">{erp.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{erp.desc}</p>
                  <Link to={erp.to} className="mt-6 btn-primary text-sm">
                    Explore {erp.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900 text-center">Projects and demos</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {[
                {
                  title: 'Admin Dashboard Walkthrough',
                  youtube: 'https://www.youtube.com/embed/2ePf9rue1Ao',
                },
                {
                  title: 'Teacher Task Flow',
                  youtube: 'https://www.youtube.com/embed/amc2j5_7Rlg',
                },
                {
                  title: 'Student Mobile Experience',
                  youtube: 'https://www.youtube.com/embed/YrYoTWpkLpU',
                },
              ].map((item) => (
                <div key={item.title} className="card p-5">
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md border border-slate-100 bg-white">
                    <iframe
                      src={item.youtube}
                      title={item.title}
                      className="w-full h-full rounded-xl"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                  <p className="mt-4 font-semibold text-slate-900">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50">
          <div className="absolute -top-24 -left-12 w-64 h-64 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 right-0 w-72 h-72 bg-blue-200/35 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto py-20 px-6 relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-flex text-xs font-semibold tracking-wide text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full">
                  CONTACT US
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl font-black text-slate-900 leading-tight">
                  Let&apos;s Build Something Amazing Together
                </h2>
                <p className="mt-4 text-slate-600 max-w-md leading-relaxed">
                  Have questions or want a demo? Our team is here to help you with the right ERP setup for your institution.
                </p>

                <div className="mt-7 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Reach us directly</p>

                  {/* Phone */}
                  <motion.a
                    href="tel:+919876543210"
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3 group cursor-pointer no-underline"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors">
                      <Phone className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Phone</p>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">+91 98765 43210</p>
                    </div>
                  </motion.a>

                  {/* Email */}
                  <motion.a
                    href="mailto:support@nextgenerp.com"
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3 group cursor-pointer no-underline"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors">
                      <Mail className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Email</p>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">support@nextgenerp.com</p>
                    </div>
                  </motion.a>

                  {/* Location */}
                  <motion.div
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Office</p>
                      <p className="text-sm font-semibold text-slate-900">Indore, Madhya Pradesh, India</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                id="book-demo"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.06 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100"
              >
                <p className="text-sm font-semibold text-indigo-600">Book your free demo today</p>
                <form onSubmit={handleDemoSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl p-3 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Email</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl p-3 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Looking for</label>
                    <select
                      value={contactForm.service}
                      onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                      className="mt-1.5 w-full rounded-xl p-3 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option>School ERP</option>
                      <option>Coaching ERP</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Message</label>
                    <textarea
                      rows="4"
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell us about your requirement..."
                      className="mt-1.5 w-full rounded-xl p-3 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>

                  {contactSuccess && (
                    <p className="text-sm font-medium text-green-600 text-center">
                      ✓ Message sent! We&apos;ll get back to you soon.
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={contactLoading}
                    whileHover={{ scale: contactLoading ? 1 : 1.05 }}
                    whileTap={{ scale: contactLoading ? 1 : 0.98 }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {contactLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <><ArrowRight className="w-4 h-4" /> Send Message</>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
