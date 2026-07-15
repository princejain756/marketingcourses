import React, { useState, useEffect } from 'react';
import { 
  Check, 
  X, 
  ArrowRight, 
  MessageSquare, 
  Calendar, 
  Clock, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  Mail, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  HelpCircle, 
  Users, 
  TrendingUp, 
  FileText, 
  Gift, 
  Laptop,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { COURSE_CONFIG, Module } from './config';
import { Registration } from './types';
import AdminDashboard from './components/AdminDashboard';
import EmailPreview from './components/EmailPreview';

// Default mock registrations to populate the admin panel initially
const DEFAULT_REGISTRATIONS: Registration[] = [
  {
    id: "reg-1",
    name: "Rohit Deshmukh",
    email: "rohit.desh@gmail.com",
    whatsapp: "+91 9876543210",
    city: "Mumbai",
    courseName: COURSE_CONFIG.name,
    amount: 999,
    paymentStatus: "Confirmed",
    registrationDate: "2026-07-12 14:32",
    emailStatus: "Sent",
    whatsappJoined: true,
    paymentReference: "pay_Rzp123456789"
  },
  {
    id: "reg-2",
    name: "Sneha Nair",
    email: "sneha.nair90@yahoo.com",
    whatsapp: "+91 9123456789",
    city: "Bengaluru",
    courseName: COURSE_CONFIG.name,
    amount: 999,
    paymentStatus: "Confirmed",
    registrationDate: "2026-07-13 09:15",
    emailStatus: "Sent",
    whatsappJoined: true,
    paymentReference: "pay_Rzp987654321"
  },
  {
    id: "reg-3",
    name: "Vikas Verma",
    email: "vikas.verma@outlook.com",
    whatsapp: "+91 8877665544",
    city: "Delhi NCR",
    courseName: COURSE_CONFIG.name,
    amount: 999,
    paymentStatus: "Confirmed",
    registrationDate: "2026-07-13 18:45",
    emailStatus: "Sent",
    whatsappJoined: false,
    paymentReference: "pay_Rzp456123789"
  },
  {
    id: "reg-4",
    name: "Karan Gupta",
    email: "karan.growth@gmail.com",
    whatsapp: "+91 9988776655",
    city: "Hyderabad",
    courseName: COURSE_CONFIG.name,
    amount: 999,
    paymentStatus: "Pending",
    registrationDate: "2026-07-14 10:02",
    emailStatus: "Pending",
    whatsappJoined: false,
    paymentReference: "pay_Rzp789456123"
  }
];

export default function App() {
  // Prototype Navigation state: 'visitor' | 'admin' | 'email-preview'
  const [activeView, setActiveView] = useState<'visitor' | 'admin' | 'email-preview'>('visitor');
  
  // Registration and persistence state
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [latestRegisteredStudent, setLatestRegisteredStudent] = useState<Registration | null>(null);

  // Accordion toggle states
  const [expandedModuleId, setExpandedModuleId] = useState<number | null>(1);
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(0);

  // Checkout Modal State
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'processing' | 'success'>('form');

  // Checkout Form fields
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [city, setCity] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [consentChecked, setConsentChecked] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Toast notification state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Sticky CTA visible on mobile scroll
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  // Load and sync data with LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('marketing_cohort_registrations');
    if (saved) {
      try {
        setRegistrations(JSON.parse(saved));
      } catch (e) {
        setRegistrations(DEFAULT_REGISTRATIONS);
      }
    } else {
      localStorage.setItem('marketing_cohort_registrations', JSON.stringify(DEFAULT_REGISTRATIONS));
      setRegistrations(DEFAULT_REGISTRATIONS);
    }

    // Scroll listener for sticky mobile CTA
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync state to local storage when registrations list updates
  const saveRegistrations = (newList: Registration[]) => {
    setRegistrations(newList);
    localStorage.setItem('marketing_cohort_registrations', JSON.stringify(newList));
  };

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Apply Promo Code
  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'GROWTH10') {
      setCouponApplied(true);
      setFormErrors(prev => ({ ...prev, coupon: '' }));
      triggerToast('10% Coupon code applied successfully!');
    } else {
      setCouponApplied(false);
      setFormErrors(prev => ({ ...prev, coupon: 'Invalid coupon code. Try GROWTH10' }));
    }
  };

  // Form validation before proceeding to mock Razorpay payment
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) {
      errors.name = 'Full name is required';
    } else if (fullName.trim().length < 3) {
      errors.name = 'Please enter your complete name';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailAddress.trim()) {
      errors.email = 'Email address is required';
    } else if (!emailRegex.test(emailAddress)) {
      errors.email = 'Please enter a valid email address';
    }

    const phoneDigits = whatsappNumber.replace(/\D/g, '');
    if (!whatsappNumber.trim()) {
      errors.whatsapp = 'WhatsApp number is required';
    } else if (phoneDigits.length < 10) {
      errors.whatsapp = 'Please enter a valid 10-digit mobile number';
    }

    if (!city.trim()) {
      errors.city = 'Please enter your city';
    }

    if (!consentChecked) {
      errors.consent = 'You must consent to receive course updates';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Trigger simulated Razorpay payment gateway
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setCheckoutStep('processing');
  };

  // Complete simulated payment
  const handleSimulatePaymentSuccess = () => {
    const finalAmount = couponApplied ? Math.round(COURSE_CONFIG.price * 0.9) : COURSE_CONFIG.price;
    const paymentId = `pay_Rzp${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const today = new Date().toISOString().replace('T', ' ').slice(0, 16);

    const newRegistration: Registration = {
      id: `reg-${Date.now()}`,
      name: fullName,
      email: emailAddress,
      whatsapp: whatsappNumber.startsWith('+91') ? whatsappNumber : `+91 ${whatsappNumber}`,
      city: city,
      courseName: COURSE_CONFIG.name,
      amount: finalAmount,
      paymentStatus: 'Confirmed',
      registrationDate: today,
      emailStatus: 'Sent', // Auto-sent triggered immediately
      whatsappJoined: false, // Default is false until they click the group link on thank you page
      paymentReference: paymentId
    };

    const updated = [newRegistration, ...registrations];
    saveRegistrations(updated);
    setLatestRegisteredStudent(newRegistration);
    setCheckoutStep('success');
    triggerToast('Payment Processed & Onboarding Email Sent!');
  };

  // Toggle WhatsApp group join click tracking
  const handleJoinWhatsApp = () => {
    if (latestRegisteredStudent) {
      const updated = registrations.map(reg => {
        if (reg.id === latestRegisteredStudent.id) {
          return { ...reg, whatsappJoined: true };
        }
        return reg;
      });
      saveRegistrations(updated);
      setLatestRegisteredStudent(prev => prev ? { ...prev, whatsappJoined: true } : null);
      triggerToast('WhatsApp announcement group joined successfully!');
    }
  };

  // Admin callbacks
  const handleUpdateStatus = (id: string, updates: Partial<Registration>) => {
    const updated = registrations.map(reg => {
      if (reg.id === id) {
        return { ...reg, ...updates };
      }
      return reg;
    });
    saveRegistrations(updated);
  };

  const handleDeleteRegistration = (id: string) => {
    const updated = registrations.filter(reg => reg.id !== id);
    saveRegistrations(updated);
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to restore default prototype registrations? Any new signups will be cleared.')) {
      localStorage.setItem('marketing_cohort_registrations', JSON.stringify(DEFAULT_REGISTRATIONS));
      setRegistrations(DEFAULT_REGISTRATIONS);
      setLatestRegisteredStudent(null);
      triggerToast('Demo data reset successfully.');
    }
  };

  // Pricing math helpers
  const originalPrice = COURSE_CONFIG.originalPrice;
  const currentPrice = couponApplied ? Math.round(COURSE_CONFIG.price * 0.9) : COURSE_CONFIG.price;
  const discountPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);

  // Total stack perceived value calculation
  const totalOfferValue = COURSE_CONFIG.offerStack.reduce((sum, item) => sum + item.perceivedValue, 0);

  return (
    <div className="bg-theme-cream min-h-screen font-sans text-theme-dark scroll-smooth selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-theme-dark text-theme-cream px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm border border-neutral-800 animate-fade-in font-medium">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* --- PROTO-BAR (Preview Nav) --- */}
      <div className="bg-neutral-950 text-white/90 border-b border-neutral-800 py-2 px-4 sticky top-0 z-40 text-xs shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-bold text-[10px] tracking-wider uppercase text-neutral-400">STUDIO COHORT PREVIEW BAR:</span>
            <span className="font-medium text-white">Anirban's Marketing Masterclass Blueprint</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => { setActiveView('visitor'); setCheckoutOpen(false); }}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer text-xs ${
                activeView === 'visitor' && !checkoutOpen
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300'
              }`}
            >
              🌐 Visitor Landing Page
            </button>
            <button
              onClick={() => { setActiveView('visitor'); setCheckoutOpen(true); setCheckoutStep('form'); }}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer text-xs ${
                checkoutOpen 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300'
              }`}
            >
              💳 Interactive Checkout
            </button>
            <button
              onClick={() => { setActiveView('email-preview'); setCheckoutOpen(false); }}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer text-xs ${
                activeView === 'email-preview' 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300'
              }`}
            >
              ✉️ Onboarding Email Preview
            </button>
            <button
              onClick={() => { setActiveView('admin'); setCheckoutOpen(false); }}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer text-xs ${
                activeView === 'admin' 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300'
              }`}
            >
              📊 Live Admin Dashboard ({registrations.length})
            </button>
          </div>
        </div>
      </div>

      {/* --- RENDER SPECIFIC VIEW --- */}
      {activeView === 'admin' ? (
        <AdminDashboard 
          registrations={registrations} 
          onUpdateStatus={handleUpdateStatus} 
          onDeleteRegistration={handleDeleteRegistration}
          onResetData={handleResetData}
        />
      ) : activeView === 'email-preview' ? (
        <EmailPreview 
          studentName={latestRegisteredStudent?.name}
          paymentReference={latestRegisteredStudent?.paymentReference}
          amountPaid={latestRegisteredStudent?.amount}
        />
      ) : (
        <>
          {/* Announcement Bar */}
          <div className="bg-theme-dark text-theme-cream py-2 px-6 text-center text-xs tracking-widest uppercase font-medium">
            🚀 Limited registrations open for June cohort. Enrollment closes soon: <strong>{COURSE_CONFIG.enrollmentDeadline}</strong>
          </div>

          {/* Nav Header */}
          <header className="bg-theme-cream/90 backdrop-blur-md border-b border-theme-border py-4 px-6 sticky top-[38px] md:top-[33px] z-30 transition">
            <div className="max-w-5xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-theme-dark text-theme-cream font-bold rounded-lg flex items-center justify-center text-sm shadow-md">
                  AC
                </div>
                <div>
                  <span className="font-bold text-theme-dark block text-xs md:text-sm tracking-tight">Adelev8 Cohort</span>
                  <span className="text-[9px] text-indigo-600 font-bold block uppercase tracking-wider -mt-1">by Anirban Chatterji</span>
                </div>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-gray-600">
                <a href="#problems" className="hover:text-theme-dark hover:underline underline-offset-4 transition">Challenges</a>
                <a href="#curriculum" className="hover:text-theme-dark hover:underline underline-offset-4 transition">Curriculum</a>
                <a href="#instructor" className="hover:text-theme-dark hover:underline underline-offset-4 transition">Instructor</a>
                <a href="#testimonials" className="hover:text-theme-dark hover:underline underline-offset-4 transition">Reviews</a>
                <a href="#pricing" className="hover:text-theme-dark hover:underline underline-offset-4 transition">Pricing</a>
              </nav>
              <div>
                <a
                  href="#pricing"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition shadow-sm cursor-pointer"
                >
                  Enroll Now
                </a>
              </div>
            </div>
          </header>

          {/* 1. Hero Section */}
          <section className="bg-theme-cream py-12 md:py-20 px-6 border-b border-theme-border">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Hero Info */}
                <div className="lg:col-span-7 space-y-6">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                    <Sparkles className="w-3 h-3" />
                    Premium Live + Recorded Marketing Cohort
                  </span>
                  
                  <h1 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl sm:text-4xl lg:text-5xl font-serif text-theme-dark tracking-tight leading-[1.2]">
                    Learn <span className="italic text-indigo-600">Growth Marketing</span> Without Wasting Lakhs on Agencies & Expired Tactics
                  </h1>
                  
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl">
                    {COURSE_CONFIG.subheading}
                  </p>

                  {/* Core Highlights */}
                  <div className="grid grid-cols-2 gap-4 border-y border-theme-border py-5">
                    <div className="flex items-start gap-2.5">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg mt-0.5">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">START DATE</span>
                        <span className="text-sm font-semibold text-theme-dark">{COURSE_CONFIG.date}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg mt-0.5">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">FORMAT</span>
                        <span className="text-sm font-semibold text-theme-dark">Hybrid Classroom</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Overview & CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-theme-dark">₹{COURSE_CONFIG.price}</span>
                        <span className="text-sm text-gray-400 line-through">₹{COURSE_CONFIG.originalPrice}</span>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">90% OFF</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono block">Includes 18% GST invoice placeholder</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                      <button
                        onClick={() => { setCheckoutOpen(true); setCheckoutStep('form'); }}
                        className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-indigo-200 cursor-pointer text-sm text-center"
                      >
                        Enroll Now
                      </button>
                      <a
                        href="#curriculum"
                        className="px-6 py-3.5 bg-white hover:bg-theme-sand text-gray-700 font-bold rounded-xl border border-theme-border transition text-sm text-center"
                      >
                        View Curriculum
                      </a>
                    </div>
                  </div>

                  {/* Trust Bullets */}
                  <div className="flex items-center flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400 pt-2 font-medium">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      Razorpay Secure checkout
                    </span>
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4 text-emerald-500" />
                      Instant access & update email
                    </span>
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4 text-emerald-500" />
                      Cohort size capped at 50
                    </span>
                  </div>
                </div>

                {/* Hero Graphical Representation / Image Card */}
                <div className="lg:col-span-5 relative mt-6 lg:mt-0">
                  <div className="absolute inset-0 bg-indigo-600/5 rounded-3xl -rotate-2 scale-102"></div>
                  <div className="relative bg-white border border-theme-border p-4 rounded-3xl shadow-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                      alt="Growth marketing dashboard analysis representation"
                      className="w-full h-48 md:h-64 object-cover rounded-2xl mb-4"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-3">
                      <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block">THE OFFER INCLUDES</span>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>4 Weeks of Interactive Cohort Sessions</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>Adelev8 Copywriting Swipe File Bundle</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                          <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>Private WhatsApp Announcement Group Hub</span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-theme-border flex items-center justify-between">
                        <div className="flex -space-x-2">
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=64&h=64" alt="Student avatar" className="w-6 h-6 rounded-full border border-white" referrerPolicy="no-referrer" />
                          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=64&h=64" alt="Student avatar" className="w-6 h-6 rounded-full border border-white" referrerPolicy="no-referrer" />
                          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=64&h=64" alt="Student avatar" className="w-6 h-6 rounded-full border border-white" referrerPolicy="no-referrer" />
                        </div>
                        <span className="text-[11px] text-gray-400 font-medium">Joined by 12,000+ Students</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 3. Trust Strip */}
          <section className="bg-theme-sand border-y border-theme-border py-8 px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="space-y-1">
                  <div className="flex justify-center text-indigo-600 mb-1">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-theme-dark text-xs uppercase tracking-wider">Razorpay Secure Checkout</h4>
                  <p className="text-[10px] text-gray-500">Cards, UPI, GPay, and Netbanking</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-indigo-600 mb-1">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-theme-dark text-xs uppercase tracking-wider">Instant Confirmation</h4>
                  <p className="text-[10px] text-gray-500">Immediate email receipts & access key</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-indigo-600 mb-1">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-theme-dark text-xs uppercase tracking-wider">Private WhatsApp Hub</h4>
                  <p className="text-[10px] text-gray-500">Class alerts, Zoom links & updates</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-indigo-600 mb-1">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-theme-dark text-xs uppercase tracking-wider">Lifetime Updates</h4>
                  <p className="text-[10px] text-gray-500">Permanent portal access & recordings</p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Problem Section */}
          <section id="problems" className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">IS THIS YOU?</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Does This Sound Familiar?</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Running a business is tough, but marketing shouldn't feel like burning cash blindly.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {COURSE_CONFIG.problems.map((prob) => (
                  <div key={prob.id} className="bg-white p-5 rounded-2xl border border-theme-border shadow-sm flex gap-4">
                    <span className="text-2xl mt-0.5 select-none">{prob.emoji}</span>
                    <div className="space-y-1">
                      <h4 className="font-bold text-theme-dark text-sm">{prob.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">{prob.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Transformation Section */}
          <section className="py-16 md:py-24 px-4 bg-theme-sand border-b border-theme-border">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">THE TRANSFORMATION</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Where You Are Now vs Where This Cohort Takes You</h2>
                <p className="text-gray-500 text-xs sm:text-sm">A practical, outcome-focused pivot designed to build a sustainable conversion funnel.</p>
              </div>

              <div className="space-y-4">
                {COURSE_CONFIG.transformations.map((item) => (
                  <div key={item.id} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-theme-border rounded-2xl overflow-hidden border border-theme-border">
                    {/* Before */}
                    <div className="bg-white p-6 flex gap-3.5 items-start">
                      <div className="p-1 bg-red-50 text-red-600 rounded-lg shrink-0 mt-0.5">
                        <X className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-red-600 uppercase tracking-widest block mb-1">YOUR CURRENT STATE</span>
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.before}</p>
                      </div>
                    </div>
                    {/* After */}
                    <div className="bg-indigo-50/25 p-6 flex gap-3.5 items-start">
                      <div className="p-1 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 mt-0.5">
                        <Check className="w-4 h-4 animate-pulse" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest block mb-1">AFTER THIS MASTERCLASS</span>
                        <p className="text-theme-dark font-medium text-xs sm:text-sm leading-relaxed">{item.after}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. What You Will Learn (Curriculum Accordion) */}
          <section id="curriculum" className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">COHORT SCHEDULE</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Step-by-Step Curriculum</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Explore our 4-week program structure spanning 6 core modular pillars.</p>
              </div>

              {/* Module Accordions */}
              <div className="space-y-3">
                {COURSE_CONFIG.curriculum.map((module) => {
                  const isExpanded = expandedModuleId === module.id;
                  return (
                    <div 
                      key={module.id} 
                      className={`bg-white rounded-2xl border transition ${
                        isExpanded ? 'border-indigo-200 shadow-md shadow-indigo-50/30' : 'border-theme-border shadow-sm'
                      }`}
                    >
                      {/* Accordion Trigger */}
                      <button
                        onClick={() => setExpandedModuleId(isExpanded ? null : module.id)}
                        className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-mono text-xs sm:text-sm font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                            PILLAR {module.number}
                          </span>
                          <div>
                            <h3 className="font-bold text-theme-dark text-xs sm:text-sm md:text-base tracking-tight">{module.title}</h3>
                            <span className="text-[10px] text-gray-400 font-medium block mt-0.5">Duration: {module.duration}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded tracking-wider ${
                            module.type === 'Live' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                            module.type === 'Recorded' ? 'bg-slate-100 text-slate-600' :
                            module.type === 'Bonus' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            {module.type}
                          </span>
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </div>
                      </button>

                      {/* Accordion Content */}
                      {isExpanded && (
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-0 border-t border-theme-border space-y-4 animate-fade-in">
                          <p className="text-gray-500 text-xs leading-relaxed">{module.description}</p>
                          
                          <div className="space-y-2">
                            <span className="text-[9px] font-bold text-gray-400 tracking-wider uppercase block">CORE LESSONS INCLUDED:</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {module.lessons.map((lesson, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-gray-700 font-medium">
                                  <span className="text-indigo-600 font-bold shrink-0 mt-0.5">•</span>
                                  <span>{lesson}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7. Course Benefits */}
          <section className="py-16 md:py-24 px-4 bg-theme-sand border-b border-theme-border">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">OUTCOMES</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">By the End of This Course, You Will Be Able To...</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Practical, direct skillsets you will possess and immediately apply to your business campaigns.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COURSE_CONFIG.benefits.map((benefit) => (
                  <div key={benefit.id} className="p-6 bg-white rounded-2xl border border-theme-border shadow-sm space-y-2">
                    <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-sm">
                      0{benefit.id}
                    </div>
                    <h3 className="font-bold text-theme-dark text-sm sm:text-base">{benefit.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. What is Included (Offer Stack) */}
          <section className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-theme-border p-6 sm:p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">COMPLETE ENROLLMENT STACK</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-2xl font-serif text-theme-dark leading-tight">Your Complete Offer Stack</h2>
                <p className="text-xs text-gray-400">Everything you receive today when you block your seat inside the June cohort.</p>
              </div>

              {/* Stack List */}
              <div className="space-y-3">
                {COURSE_CONFIG.offerStack.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2.5 border-b border-theme-border last:border-0 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="p-0.5 bg-indigo-50 text-indigo-600 rounded">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-medium text-gray-700">
                        {item.name}
                        {item.isBonus && <span className="ml-2 px-1.5 py-0.5 bg-amber-100 text-amber-800 text-[8px] uppercase font-bold rounded">BONUS</span>}
                      </span>
                    </div>
                    <span className="font-mono text-gray-400 line-through">₹{item.perceivedValue}</span>
                  </div>
                ))}
              </div>

              {/* Perceived Total Value */}
              <div className="bg-theme-sand p-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm border border-theme-border">
                <span className="font-medium text-gray-500">Total Perceived Blueprint Value:</span>
                <span className="font-bold text-gray-400 line-through font-mono">₹{totalOfferValue}</span>
              </div>

              {/* Special Price Callout */}
              <div className="bg-theme-dark text-theme-cream p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase block">SPECIAL ONE-TIME COHORT INVESTMENT</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold">₹{COURSE_CONFIG.price}</span>
                    <span className="text-xs text-gray-400 line-through">₹{COURSE_CONFIG.originalPrice}</span>
                  </div>
                </div>
                <button
                  onClick={() => { setCheckoutOpen(true); setCheckoutStep('form'); }}
                  className="px-5 py-3 bg-indigo-600 text-white hover:bg-indigo-700 font-bold text-xs rounded-xl transition shadow-sm shrink-0 text-center cursor-pointer"
                >
                  Grab This Slot
                </button>
              </div>
            </div>
          </section>

          {/* 9. Instructor Section */}
          <section id="instructor" className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Profile Image */}
                <div className="md:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden border border-theme-border shadow-md">
                    <img
                      src={COURSE_CONFIG.instructor.imageUrl}
                      alt={COURSE_CONFIG.instructor.name}
                      className="w-full h-80 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-theme-border">
                      <span className="font-bold text-theme-dark text-xs block">{COURSE_CONFIG.instructor.name}</span>
                      <span className="text-[9px] text-indigo-600 font-bold uppercase tracking-wider block">{COURSE_CONFIG.instructor.role}</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="md:col-span-7 space-y-5 text-xs sm:text-sm">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 block">MEET THE INSTRUCTOR</span>
                  <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">{COURSE_CONFIG.instructor.name}</h2>
                  
                  {COURSE_CONFIG.instructor.bio.map((para, idx) => (
                    <p key={idx} className="text-gray-600 leading-relaxed">{para}</p>
                  ))}

                  <div className="space-y-2 pt-1">
                    <span className="text-[9px] font-bold text-gray-400 tracking-wider uppercase block">PROVEN HIGHLIGHTS:</span>
                    {COURSE_CONFIG.instructor.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 font-medium text-gray-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Why they created this block */}
                  <div className="bg-theme-sand p-4 border-l-2 border-theme-dark rounded-r-xl mt-4 border-y border-r border-theme-border">
                    <span className="text-[9px] font-bold text-theme-dark uppercase tracking-widest block mb-1">WHY I DESIGNED THIS COHORT</span>
                    <p className="text-gray-650 text-xs italic leading-relaxed">"{COURSE_CONFIG.instructor.whyCreated}"</p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 10. Who This Course Is For vs Not For */}
          <section className="py-16 md:py-24 px-4 bg-theme-sand border-b border-theme-border">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">IS THIS COHORT FOR YOU?</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Qualify Yourself Honestly</h2>
                <p className="text-gray-500 text-xs sm:text-sm">We only accept students who are ready to take action on real advertising platforms.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* For You */}
                <div className="bg-white p-6 rounded-2xl border border-theme-border shadow-sm space-y-4">
                  <h3 className="font-extrabold text-theme-dark text-sm sm:text-base flex items-center gap-2">
                    <span className="p-1 bg-emerald-50 text-emerald-600 rounded-lg"><Check className="w-4 h-4" /></span>
                    This Is Definitely For You If...
                  </h3>
                  <div className="space-y-3">
                    {COURSE_CONFIG.whoIsFor.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed font-medium">
                        <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✔</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Not For You */}
                <div className="bg-white p-6 rounded-2xl border border-theme-border shadow-sm space-y-4">
                  <h3 className="font-extrabold text-theme-dark text-sm sm:text-base flex items-center gap-2">
                    <span className="p-1 bg-red-50 text-red-600 rounded-lg"><X className="w-4 h-4" /></span>
                    This Is NOT For You If...
                  </h3>
                  <div className="space-y-3">
                    {COURSE_CONFIG.whoIsNotFor.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-600 leading-relaxed font-medium">
                        <span className="text-red-500 font-bold shrink-0 mt-0.5">✘</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 11. Testimonials */}
          <section id="testimonials" className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">STUDENT SUCCESS</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">What Our Previous Students Say</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Verified feedback from business owners and freelancers. <span className="font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded text-[10px]">PROTOTYPE DEMO CONTENT</span></p>
              </div>

              {/* Testimonials Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COURSE_CONFIG.testimonials.map((test) => (
                  <div key={test.id} className="bg-white p-5 rounded-2xl border border-theme-border flex flex-col justify-between space-y-4 shadow-sm">
                    <p className="text-gray-600 text-xs leading-relaxed italic">"{test.review}"</p>
                    <div className="space-y-2">
                      <div className="bg-indigo-50 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-indigo-700 block">
                        🏆 Result: {test.result}
                      </div>
                      <div className="flex items-center gap-2.5 pt-2 border-t border-theme-border">
                        <img src={test.avatarUrl} alt={test.name} className="w-8 h-8 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div>
                          <span className="font-bold text-theme-dark block text-xs">{test.name}</span>
                          <span className="text-[9px] text-gray-400 block font-medium">{test.occupation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Video Mock Placeholder */}
              <div className="bg-theme-sand border border-theme-border rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center sm:text-left">
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-bold rounded uppercase tracking-wider">COMING NEXT COHORT</span>
                  <h4 className="font-bold text-theme-dark text-sm">Video Testimonials Panel</h4>
                  <p className="text-xs text-gray-500 max-w-sm">We are recording and editing detailed 1-on-1 interview case studies which will be mounted here.</p>
                </div>
                <div className="relative bg-theme-dark w-full sm:w-64 h-36 rounded-2xl overflow-hidden flex items-center justify-center text-center p-4 border border-theme-border">
                  <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=300')" }}></div>
                  <div className="relative space-y-1">
                    <span className="text-xs text-gray-400 font-mono block">Video Teaser Mock</span>
                    <span className="text-[10px] font-semibold text-white bg-indigo-600 px-2 py-1 rounded-full inline-block">10 Interview Playbacks</span>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* 12. Course Schedule */}
          <section className="py-16 md:py-24 px-4 bg-theme-sand border-b border-theme-border">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">SCHEDULE TIMELINE</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Cohort Timelines & Milestones</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Plan your calendar. All sessions are structured keeping Indian Standard Time (IST) in mind.</p>
              </div>

              {/* Milestones Vertical List */}
              <div className="space-y-4 max-w-xl mx-auto text-xs">
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl border border-theme-border shadow-sm">
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">JUNE 15</span>
                  <div>
                    <h4 className="font-bold text-theme-dark text-xs">Registration Closing Date</h4>
                    <p className="text-gray-500 mt-1">Cohort capacity is capped at 50 seats. General registrations close at midnight.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl border border-theme-border shadow-sm">
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">JUNE 16</span>
                  <div>
                    <h4 className="font-bold text-theme-dark text-xs">Pillar 1 Launch Day</h4>
                    <p className="text-gray-500 mt-1">Introduction, onboarding credentials issued, first live weekend lecture kicks off at 6:00 PM IST.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl border border-theme-border shadow-sm">
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">WEEKENDS</span>
                  <div>
                    <h4 className="font-bold text-theme-dark text-xs">Live Interactive Masterclass Lectures</h4>
                    <p className="text-gray-500 mt-1">Every Saturday & Sunday between 6:00 PM - 8:00 PM IST. Live campaigns build on Zoom.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl border border-theme-border shadow-sm">
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">TUESDAYS</span>
                  <div>
                    <h4 className="font-bold text-theme-dark text-xs">Mid-Week Q&A & Creative Reviews</h4>
                    <p className="text-gray-500 mt-1">Anirban reviews students' active ad setups, landing page copies, and budget structures.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 13. Pricing Section (Pricing Card) */}
          <section id="pricing" className="py-16 md:py-24 px-4 bg-theme-cream border-b border-theme-border">
            <div className="max-w-md mx-auto bg-white rounded-3xl border-2 border-theme-dark p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-theme-dark text-theme-cream font-bold text-[9px] uppercase tracking-widest px-3 py-1 rounded-bl-xl">
                Capped at 50 Seats
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">COHORT ENROLLMENT</span>
                <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-2xl font-serif text-theme-dark leading-tight">{COURSE_CONFIG.name}</h3>
                <p className="text-xs text-gray-500">Complete curriculum access, templates bundle, lifetime recordings, and direct Q&A support.</p>
              </div>

              {/* Price Callout */}
              <div className="space-y-1 py-2 border-y border-theme-border">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-theme-dark">₹{currentPrice}</span>
                  <span className="text-sm text-gray-400 line-through font-mono">₹{originalPrice}</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">Save 90%</span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium">One-time payment. Secure Razorpay channel encrypted.</p>
              </div>

              {/* Features List */}
              <div className="space-y-3.5 text-xs text-gray-600">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Interactive Live Lectures with Anirban Chatterji</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Adelev8 Copy, Campaign & Cold Outreach Swipes</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Private WhatsApp Announcement Group Join Key</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4.5 h-4.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Course Completion Certificate & Career Guidance</span>
                </div>
              </div>

              {/* CTA button */}
              <button
                onClick={() => { setCheckoutOpen(true); setCheckoutStep('form'); }}
                className="w-full py-3.5 px-4 bg-[#1A1A1A] hover:bg-black text-white font-bold rounded-xl text-sm transition tracking-wide text-center cursor-pointer shadow-md"
              >
                Enroll Now • ₹{currentPrice}
              </button>

              {/* Refund Policy Placeholder */}
              <div className="text-center">
                <p className="text-[10px] text-slate-400 leading-normal">
                  🔒 <strong>Unconditional 7-Day Guarantee:</strong> If you are not satisfied after our first weekend class, simply reply to onboarding email for a prompt 100% refund.
                </p>
              </div>
            </div>
          </section>

          {/* 14. FAQ Section */}
          <section className="py-16 md:py-24 px-4 bg-theme-sand border-b border-theme-border">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">COMMON QUERIES</span>
                <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark leading-tight">Frequently Asked Questions</h2>
                <p className="text-gray-500 text-xs sm:text-sm">Find instant answers to all logistical and technical questions about our cohort class.</p>
              </div>

              {/* FAQ Accordions */}
              <div className="space-y-3">
                {COURSE_CONFIG.faqs.map((faq, idx) => {
                  const isExpanded = expandedFaqIdx === idx;
                  return (
                    <div 
                      key={idx} 
                      className={`bg-white rounded-2xl border transition ${
                        isExpanded ? 'border-indigo-200' : 'border-theme-border shadow-sm'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedFaqIdx(isExpanded ? null : idx)}
                        className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer text-xs sm:text-sm"
                      >
                        <span className="font-bold text-theme-dark flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" />
                          {faq.question}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 pt-0 border-t border-theme-border text-xs text-gray-500 leading-relaxed animate-fade-in">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 15. Final CTA Section */}
          <section className="py-20 px-4 bg-theme-dark text-theme-cream text-center relative overflow-hidden border-b border-theme-border">
            <div className="max-w-2xl mx-auto space-y-6 relative">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">YOUR 90-DAY GROWTH MATRIX STARTS HERE</span>
              
              <h2 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl sm:text-4xl font-serif text-white leading-tight">
                Stop Guessing Your Marketing Strategy. Let's Build a High-ROAS Pipeline Together.
              </h2>
              
              <p className="text-gray-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                Unlock the exact framework used to scale dozens of Indian and international B2B/D2C clients. Starts {COURSE_CONFIG.date}.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => { setCheckoutOpen(true); setCheckoutStep('form'); }}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm rounded-xl transition shadow-xl cursor-pointer inline-flex items-center gap-2"
                >
                  Enroll Now in Cohort
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-gray-400 font-medium font-mono">
                ₹{currentPrice} One-Time Fee • Razorpay Encrypted • 7-Day Refund Policy
              </div>
            </div>
          </section>

          {/* 16. Footer */}
          <footer className="bg-[#1A1A1A] text-theme-cream py-12 px-4 border-t border-theme-border">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 text-xs">
              
              {/* Brand and Info */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-600 text-white font-bold rounded-xl flex items-center justify-center text-sm shadow-md">
                    AC
                  </div>
                  <div>
                    <span className="font-bold text-white block text-sm">Adelev8 Growth Masterclass</span>
                    <span className="text-[10px] text-gray-400 block font-medium">by Anirban Chatterji</span>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Adelev8 Consulting provides performance marketing infrastructure, sales funnels consulting, and corporate workshop training to clients globally.
                </p>
                <div className="space-y-1 text-gray-400">
                  <span className="block">📧 Support: <a href={`mailto:${COURSE_CONFIG.supportEmail}`} className="text-indigo-400 hover:underline font-mono">{COURSE_CONFIG.supportEmail}</a></span>
                  <span className="block">📱 WhatsApp Support: <span className="text-gray-300 font-mono">+91 98765 43210</span> (Simulated)</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="font-bold text-white uppercase tracking-wider text-[9px] text-gray-400">LOGISTICS & SITE</h4>
                <ul className="space-y-2 text-gray-400 font-medium">
                  <li><a href="#problems" className="hover:text-indigo-400 transition">Challenges Handled</a></li>
                  <li><a href="#curriculum" className="hover:text-indigo-400 transition">Course Schedule</a></li>
                  <li><a href="#instructor" className="hover:text-indigo-400 transition">Instructor Profile</a></li>
                  <li><a href="#pricing" className="hover:text-indigo-400 transition">Cohort Pricing</a></li>
                </ul>
              </div>

              {/* Legal Info */}
              <div className="md:col-span-4 space-y-3">
                <h4 className="font-bold text-white uppercase tracking-wider text-[9px] text-gray-400">LEGAL DISCLOSURES</h4>
                <ul className="space-y-2 text-gray-400 font-medium">
                  <li><a href="#" className="hover:text-indigo-400 transition">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-indigo-400 transition">Terms & Conditions</a></li>
                  <li><a href="#" className="hover:text-indigo-400 transition">Refund & Cancellation Policy</a></li>
                </ul>
                <p className="text-[10px] text-gray-500 leading-normal mt-3">
                  <strong>Disclaimer:</strong> This is an interactive frontend prototype built for product demonstration. No actual payments are transacted. No course or income guarantees are made. Student names, achievements, and statistics represent editable placeholders.
                </p>
              </div>

            </div>

            {/* Copyright & Technical Stacks placeholders */}
            <div className="max-w-5xl mx-auto pt-8 border-t border-theme-border flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-400 font-mono">
              <span>© {new Date().getFullYear()} Adelev8 Consulting. All Rights Reserved.</span>
              <div className="flex gap-4">
                <span>Google Analytics Placeholder</span>
                <span>•</span>
                <span>Meta Pixel Placeholder</span>
                <span>•</span>
                <span>Razorpay Gateway API Hook</span>
              </div>
            </div>
          </footer>

          {/* Sticky Mobile CTA */}
          {showStickyCTA && (
            <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-theme-border px-4 py-3 shadow-2xl flex items-center justify-between sm:hidden animate-fade-in">
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">COHORT SEAT PRICE</span>
                <span className="text-base font-extrabold text-theme-dark">₹{currentPrice}</span>
              </div>
              <button
                onClick={() => { setCheckoutOpen(true); setCheckoutStep('form'); }}
                className="px-5 py-2.5 bg-[#1A1A1A] text-white font-bold rounded-xl text-xs shadow-md cursor-pointer"
              >
                Enroll Now
              </button>
            </div>
          )}
        </>
      )}

      {/* --- CHECKOUT MODAL & SIMULATED PAYMENTS --- */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-theme-dark/80 flex items-center justify-center p-4 backdrop-blur-xs">
          
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-xl border border-theme-border animate-fade-in">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-theme-border bg-theme-cream flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-extrabold text-theme-dark text-sm sm:text-base">Secure Razorpay Sandbox</h3>
                  <span className="text-[9px] text-emerald-600 font-bold block uppercase tracking-wider">128-bit Encrypted Check</span>
                </div>
              </div>
              <button 
                onClick={() => setCheckoutOpen(false)}
                className="text-gray-400 hover:text-theme-dark transition text-2xl font-light p-1"
              >
                &times;
              </button>
            </div>

            {/* Modal Content depending on steps */}
            {checkoutStep === 'form' ? (
              <form onSubmit={handleProceedToPayment} className="p-4 sm:p-6 space-y-4">
                
                {/* Course Name Brief */}
                <div className="bg-theme-sand p-3 rounded-xl border border-theme-border flex justify-between items-center text-xs">
                  <div>
                    <span className="text-gray-500 block text-[9px] font-bold uppercase tracking-wider">ENROLLING IN</span>
                    <span className="font-bold text-theme-dark">{COURSE_CONFIG.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 block font-mono text-[9px] font-bold">JUNE COHORT</span>
                    <span className="font-extrabold text-indigo-600">₹{currentPrice}</span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="font-bold text-theme-dark uppercase block">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Rohit Deshmukh"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-theme-cream/40 border rounded-xl px-3.5 py-2.5 outline-none transition focus:bg-white focus:ring-1 focus:ring-indigo-500 ${
                        formErrors.name ? 'border-red-500 focus:border-red-500' : 'border-theme-border focus:border-indigo-500'
                      }`}
                    />
                    {formErrors.name && <span className="text-[10px] text-red-500 font-medium block">{formErrors.name}</span>}
                  </div>

                  {/* Email & Whatsapp Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-theme-dark uppercase block">Email Address *</label>
                      <input
                        type="email"
                        placeholder="e.g. rohit.desh@gmail.com"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        className={`w-full bg-theme-cream/40 border rounded-xl px-3.5 py-2.5 outline-none transition focus:bg-white focus:ring-1 focus:ring-indigo-500 ${
                          formErrors.email ? 'border-red-500 focus:border-red-500' : 'border-theme-border focus:border-indigo-500'
                        }`}
                      />
                      {formErrors.email && <span className="text-[10px] text-red-500 font-medium block">{formErrors.email}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">WhatsApp Mobile *</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-mono">+91</span>
                        <input
                          type="tel"
                          placeholder="98765 43210"
                          value={whatsappNumber}
                          onChange={(e) => setWhatsappNumber(e.target.value)}
                          className={`w-full bg-slate-50/50 border rounded-xl pl-11 pr-3.5 py-2.5 outline-none transition focus:bg-white focus:ring-1 focus:ring-indigo-500 ${
                            formErrors.whatsapp ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-500'
                          }`}
                        />
                      </div>
                      {formErrors.whatsapp && <span className="text-[10px] text-red-500 font-medium block">{formErrors.whatsapp}</span>}
                    </div>
                  </div>

                  {/* City field */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase block">City / State *</label>
                    <input
                      type="text"
                      placeholder="e.g. Mumbai, Maharashtra"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={`w-full bg-slate-50/50 border rounded-xl px-3.5 py-2.5 outline-none transition focus:bg-white focus:ring-1 focus:ring-indigo-500 ${
                        formErrors.city ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-indigo-500'
                      }`}
                    />
                    {formErrors.city && <span className="text-[10px] text-red-500 font-medium block">{formErrors.city}</span>}
                  </div>

                  {/* Coupon Code section */}
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase block">Coupon / Discount Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Try applying 'GROWTH10'"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className={`w-full bg-slate-50/50 border rounded-xl px-3.5 py-2.5 outline-none transition uppercase font-mono ${
                          formErrors.coupon ? 'border-red-500' : 'border-slate-200'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="px-4 py-2.5 bg-neutral-900 text-white font-bold rounded-xl hover:bg-neutral-800 transition shrink-0 cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {formErrors.coupon && <span className="text-[10px] text-red-500 font-medium block">{formErrors.coupon}</span>}
                    {couponApplied && <span className="text-[10px] text-emerald-600 font-bold block">✓ 10% Discount code GROWTH10 applied! Saved ₹{Math.round(COURSE_CONFIG.price * 0.1)}</span>}
                  </div>

                  {/* Consent checkbox */}
                  <div className="flex items-start gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="consent"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 focus:outline-none"
                    />
                    <label htmlFor="consent" className="text-[10px] text-slate-500 select-none">
                      I consent to receive important cohort links, class reminder triggers, and invoice receipts via registered email and WhatsApp channels.
                    </label>
                  </div>
                  {formErrors.consent && <span className="text-[10px] text-red-500 font-medium block">{formErrors.consent}</span>}

                  {/* Complete pricing calculations summary */}
                  <div className="border-t border-slate-100 pt-4 space-y-2">
                    <div className="flex justify-between items-center text-slate-500 text-[11px]">
                      <span>Cohort Registration Fee:</span>
                      <span className="font-medium font-mono text-slate-700">₹{couponApplied ? Math.round(COURSE_CONFIG.price * 0.9 * 0.8475) : 846}.00</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-500 text-[11px]">
                      <span>Simulated GST (CGST 9% + SGST 9%):</span>
                      <span className="font-medium font-mono text-slate-700">₹{couponApplied ? Math.round(COURSE_CONFIG.price * 0.9 * 0.1525) : 153}.00</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-850 font-extrabold text-sm border-t border-slate-100 pt-2">
                      <span>Total Payable Amount:</span>
                      <span className="font-mono text-indigo-600 text-base">₹{currentPrice}.00</span>
                    </div>
                  </div>

                </div>

                <div className="bg-slate-50 p-4 border-t border-slate-100 -mx-6 -mb-6 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition cursor-pointer shadow-md shadow-indigo-100"
                  >
                    Proceed to Payment
                  </button>
                </div>

              </form>
            ) : checkoutStep === 'processing' ? (
              <div className="p-6 text-center space-y-6">
                
                {/* Simulated Razorpay Overlay */}
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Lock className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-900 text-base">Razorpay Checkout Sandbox</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    This simulates Razorpay’s payment interface. In production, this trigger mounts the native Razorpay script, spawning the payment options popup overlay.
                  </p>
                </div>

                {/* Simulated Ingress Details */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-left space-y-1.5 max-w-sm mx-auto text-xs">
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Order ID:</span>
                    <span className="text-slate-700 font-semibold">order_Rzpmock_{Math.floor(Math.random()*1000000)}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Payer Name:</span>
                    <span className="text-slate-700 font-semibold">{fullName}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Email ID:</span>
                    <span className="text-slate-700 font-semibold">{emailAddress}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Amount:</span>
                    <span className="text-indigo-600 font-bold">₹{currentPrice}.00 INR</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleSimulatePaymentSuccess}
                    className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-emerald-100 cursor-pointer"
                  >
                    🚀 Simulate Successful Payment
                  </button>
                  <button
                    onClick={() => setCheckoutStep('form')}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-slate-500 hover:bg-slate-100 transition rounded-xl cursor-pointer"
                  >
                    Go Back & Edit Info
                  </button>
                </div>

              </div>
            ) : (
              /* Success Thank-You state inside modal */
              <div className="p-6 sm:p-8 text-center space-y-6">
                
                {/* Success Checkmark */}
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <Check className="w-8 h-8 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">PAYMENT COMPLETED</span>
                  <h3 className="font-display font-black text-slate-900 text-xl sm:text-2xl">Enrollment Confirmed!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you <strong>{fullName}</strong>. Your cohort seat has been reserved. An automated confirmation email was pushed to <strong>{emailAddress}</strong>.
                  </p>
                </div>

                {/* Important Action Alert */}
                <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-left space-y-3 max-w-md mx-auto">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs sm:text-sm">
                    <MessageSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>IMPORTANT NEXT STEP</span>
                  </div>
                  <p className="text-xs text-emerald-700 leading-normal">
                    Please join the private WhatsApp Announcement Group. Anirban shares class Zoom links, spreadsheet templates, and weekly feedback checklists only through this group.
                  </p>
                  
                  <a
                    href={COURSE_CONFIG.whatsappGroupLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleJoinWhatsApp}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition text-center shadow-md shadow-emerald-100 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {latestRegisteredStudent?.whatsappJoined ? 'Joined Group ✓' : 'Join WhatsApp Announcement Group'}
                  </a>
                </div>

                {/* Receipts Details & Download placeholders */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-left space-y-1.5 text-xs max-w-md mx-auto">
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Payment ID:</span>
                    <span className="text-slate-700 font-semibold">{latestRegisteredStudent?.paymentReference}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Class Timings:</span>
                    <span className="text-slate-700 font-semibold">{COURSE_CONFIG.timings}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Registered Phone:</span>
                    <span className="text-slate-700 font-semibold">{latestRegisteredStudent?.whatsapp}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                  <button
                    onClick={() => {
                      triggerToast('Mock PDF Invoice downloaded!');
                    }}
                    className="px-4 py-2.5 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    Download Receipt
                  </button>
                  <button
                    onClick={() => {
                      triggerToast('Mock Event added to Google Calendar!');
                    }}
                    className="px-4 py-2.5 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    Add to Calendar
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={() => {
                      setActiveView('email-preview');
                      setCheckoutOpen(false);
                    }}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition flex items-center gap-1 cursor-pointer"
                  >
                    View Mock Email Inbox ✉️
                  </button>
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  >
                    Close Window & Return
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
