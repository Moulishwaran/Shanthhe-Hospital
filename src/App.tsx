/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Star, 
  Clock, 
  Menu, 
  X, 
  Stethoscope, 
  Bone, 
  Syringe, 
  Ambulance, 
  ShieldCheck, 
  HeartHandshake, 
  Activity, 
  CheckCircle2,
  MessageCircle,
  Users,
  Award,
  Calendar
} from 'lucide-react';
import { AnimatedCounter } from './components/AnimatedCounter';
import { Chatbot } from './components/Chatbot';

type Lang = 'en' | 'ta';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = (en: string, ta: string) => lang === 'en' ? en : ta;

  const phone = "04362 231 911";
  const phoneLink = "tel:04362231911";
  const address = "238/1857-1B, S Main St, Rajakrishnapuram, Thanjavur, Tamil Nadu 613009";

  const navLinks = [
    { href: "#about", labelEn: "About", labelTa: "பற்றி" },
    { href: "#services", labelEn: "Services", labelTa: "சேவைகள்" },
    { href: "#doctors", labelEn: "Doctors", labelTa: "மருத்துவர்கள்" },
    { href: "#reviews", labelEn: "Reviews", labelTa: "விமர்சனங்கள்" },
    { href: "#contact", labelEn: "Contact", labelTa: "தொடர்பு" },
  ];

  return (
    <div className={`min-h-screen bg-[#F8FAFC] text-slate-800 ${lang === 'ta' ? 'font-tamil' : 'font-sans'}`}>
      <Helmet>
        <title>{t("Santhe Multi-Speciality Hospital | Best Care in Thanjavur", "சந்தே மல்டி-ஸ்பெஷலிட்டி மருத்துவமனை | தஞ்சாவூரில் சிறந்த சேவை")}</title>
        <meta name="description" content={t("Santhe Multi-Speciality Hospital provides expert Orthopedics, General Medicine, and Emergency Care in Thanjavur.", "சந்தே மல்டி-ஸ்பெஷலிட்டி மருத்துவமனை தஞ்சாவூரில் எலும்பியல், பொது மருத்துவம் மற்றும் அவசர சிகிச்சைகளை வழங்குகிறது.")} />
        <meta name="keywords" content="Hospital in Thanjavur, Best hospital Thanjavur, Orthopedic doctor Thanjavur, Emergency hospital, Santhe Hospital, மருத்துவமனை தஞ்சாவூர்" />
        <meta property="og:title" content="Santhe Multi-Speciality Hospital" />
        <meta property="og:description" content="Trusted Orthopedic and Multi-Speciality Care in Thanjavur." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      {/* Top Bar */}
      <div className="bg-white border-b border-teal-100 text-slate-600 text-sm py-2 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center z-50 relative">
        <div className="flex items-center space-x-4 mb-2 sm:mb-0">
          <a href={phoneLink} className="flex items-center hover:text-teal-800 transition-colors text-teal-700 font-bold">
            <Phone className="w-4 h-4 mr-2" />
            <span>{phone}</span>
          </a>
          <span className="hidden sm:inline opacity-30 text-teal-800">|</span>
          <span className="hidden sm:flex items-center text-teal-800 font-medium">
            <Clock className="w-4 h-4 mr-2 text-teal-600" />
            {t("24/7 Emergency Services", "24/7 அவசர சேவைகள்")}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setLang('en')} 
            className={`px-2 py-1 rounded text-xs font-medium transition-colors ${lang === 'en' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-transparent text-slate-500 hover:text-teal-800'}`}
          >
            English
          </button>
          <button 
            onClick={() => setLang('ta')} 
            className={`px-2 py-1 rounded text-xs font-medium transition-colors ${lang === 'ta' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-transparent text-slate-500 hover:text-teal-800'}`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 bg-white shadow-sm z-40 border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <a href="#" className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold text-teal-800 leading-tight">
                  Santhe <span className="text-teal-600 italic">Multi-Speciality Hospital</span>
                </span>
                <span className="text-xs md:text-sm text-slate-500 font-medium tracking-wide">
                  சந்தே மல்டி-ஸ்பெஷலிட்டி மருத்துவமனை
                </span>
              </a>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-teal-700 hover:text-teal-900 font-medium transition-colors">
                  {t(link.labelEn, link.labelTa)}
                </a>
              ))}
              <div className="h-8 w-[1px] bg-teal-100"></div>
              <a href={phoneLink} className="bg-teal-600 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-teal-600/20 active:scale-95 transition-transform flex items-center">
                {t("Book Appointment", "முன்பதிவு செய்")}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-teal-700 hover:text-teal-900 p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-teal-100 shadow-lg"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-teal-700 hover:text-teal-900 hover:bg-teal-50 rounded-md"
                >
                  {t(link.labelEn, link.labelTa)}
                </a>
              ))}
              <a 
                href={phoneLink}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center mt-4 bg-teal-600 text-white px-5 py-3 rounded-lg font-bold shadow-lg shadow-teal-600/20"
              >
                {t("Call for Appointment", "முன்பதிவுக்கு அழைக்கவும்")}
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-16 md:pb-24 lg:flex lg:items-center lg:gap-12">
          <div className="lg:w-1/2 z-10 text-center lg:text-left bg-white p-8 md:p-12 rounded-3xl border border-teal-50 shadow-sm relative">
            <div className="absolute top-0 right-0 p-4 hidden md:block">
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-3 text-center shadow-sm">
                <div className="text-orange-600 font-bold text-lg leading-none">4.9</div>
                <div className="flex text-orange-400 text-[10px] my-1 justify-center">
                  <Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" />
                </div>
                <div className="text-[9px] text-orange-800 font-medium uppercase tracking-tighter">177 Reviews</div>
              </div>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-slate-800 leading-[1.1] mb-6 font-sans tracking-tight"
            >
              {lang === 'en' ? (
                <>Trusted <span className="text-teal-600 underline decoration-teal-200 underline-offset-4">Medical</span> Care in Thanjavur</>
              ) : (
                <>தஞ்சாவூரில் <span className="text-teal-600 underline decoration-teal-200 underline-offset-4">நம்பகமான</span> மருத்துவ சேவை</>
              )}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {t(
                "Providing exceptional healthcare with a patient-first philosophy. Specializing in advanced orthopedics and general multi-speciality services.",
                "சந்தே மல்டி-ஸ்பெஷலிட்டி ஹாஸ்பிடல் உலகத்தரம் வாய்ந்த மருத்துவ சேவையை கருணையுடன் வழங்க அர்ப்பணிக்கப்பட்டுள்ளது. எலும்பியல், பொது மருத்துவம் மற்றும் அவசர சிகிச்சையில் சிறப்பு வாய்ந்தது."
              )}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href={phoneLink} className="flex-1 bg-teal-800 hover:bg-teal-900 text-white py-4 px-6 rounded-2xl font-bold flex items-center justify-center transition-colors shadow-md">
                <Phone className="w-5 h-5 mr-2" />
                {t("Call Now", "இப்போதே அழைக்கவும்")}
              </a>
              <a href="#about" className="flex-1 border-2 border-teal-100 text-teal-800 py-4 px-6 rounded-2xl font-bold hover:bg-teal-50 transition-colors flex items-center justify-center">
                {t("About Our Hospital", "எங்களை பற்றி")}
              </a>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 mt-8 lg:mt-0 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden shadow-sm border border-teal-50"
            >
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                alt="Hospital Building Interior" 
                className="w-full h-[300px] lg:h-[450px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Doctor caring for patient" 
                  className="rounded-3xl shadow-sm border border-teal-50 w-full"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-2">
                {t("About Us", "எங்களை பற்றி")}
              </h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6 leading-tight">
                {t("Committed to Your Health and Well-being", "உங்கள் ஆரோக்கியத்திற்கும் நல்வாழ்விற்கும் அர்ப்பணிக்கப்பட்டுள்ளது")}
              </h3>
              <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                {t(
                  "At Santhe Multi-Speciality Hospital, we believe in a patient-first approach. Located in the heart of Thanjavur, our state-of-the-art facility is equipped with modern medical technology and staffed by highly experienced professionals.",
                  "சந்தே மல்டி-ஸ்பெஷலிட்டி மருத்துவமனையில், நோயாளிக்கே முன்னுரிமை என்ற அணுகுமுறையை நாங்கள் நம்புகிறோம். தஞ்சாவூரின் மையப்பகுதியில் அமைந்துள்ள எங்கள் மருத்துவமனை, நவீன மருத்துவ தொழில்நுட்பங்கள் மற்றும் அதிக அனுபவம் வாய்ந்த நிபுணர்களைக் கொண்டுள்ளது."
                )}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                  t("Experienced Medical Team", "அனுபவம் வாய்ந்த மருத்துவக் குழு"),
                  t("Modern Infrastructure", "நவீன உள்கட்டமைப்பு"),
                  t("Patient-Centric Care", "நோயாளியை மையப்படுத்திய பராமரிப்பு"),
                  t("24/7 Emergency Support", "24/7 அவசர கால ஆதரவு")
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-teal-100 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-slate-800 font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 bg-teal-900 text-white relative overflow-hidden border-y border-teal-800">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-400 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-teal-800/50">
            <div className="p-6">
              <Users className="w-12 h-12 mx-auto mb-4 text-teal-300" />
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={50000} suffix="+" />
              </div>
              <div className="text-teal-200 text-sm font-bold uppercase tracking-widest">{t("Patients Served", "பயனடைந்த நோயாளிகள்")}</div>
            </div>
            <div className="p-6">
              <Award className="w-12 h-12 mx-auto mb-4 text-teal-300" />
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={10000} suffix="+" />
              </div>
              <div className="text-teal-200 text-sm font-bold uppercase tracking-widest">{t("Successful Surgeries", "வெற்றிகரமான அறுவை சிகிச்சைகள்")}</div>
            </div>
            <div className="p-6">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-teal-300" />
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={15} suffix="+" />
              </div>
              <div className="text-teal-200 text-sm font-bold uppercase tracking-widest">{t("Years of Service", "சேவை ஆண்டுகள்")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section id="services" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-2">
              {t("Our Departments", "எங்கள் துறைகள்")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 leading-tight">
              {t("Comprehensive Multi-Speciality Services", "விரிவான பன்முக சிறப்பு சேவைகள்")}
            </h3>
            <p className="text-slate-600 text-lg">
              {t("Delivering expert medical care across various disciplines to ensure complete health solutions for you and your family.", "உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் முழுமையான சுகாதார தீர்வுகளை உறுதி செய்ய பல்வேறு பிரிவுகளில் நிபுணத்துவ மருத்துவ சேவையை வழங்குகிறோம்.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-white p-6 rounded-3xl border border-teal-50 shadow-sm">
            {[
              { 
                icon: <Bone className="w-8 h-8" />, 
                titleEn: "Orthopedics", titleTa: "எலும்பியல்",
                descEn: "Expert care for bone and joint issues, fractures, arthritis, and sports injuries.",
                descTa: "எலும்பு, மூட்டு பிரச்சனைகள், முறிவுகள் மற்றும் விளையாட்டு காயங்களுக்கு சிறப்பு சிகிச்சை.",
                highlight: true
              },
              { 
                icon: <Stethoscope className="w-8 h-8" />, 
                titleEn: "General Medicine", titleTa: "பொது மருத்துவம்",
                descEn: "Comprehensive diagnosis and treatment for a wide range of common and complex illnesses.",
                descTa: "பல்வேறு பொதுவான மற்றும் சிக்கலான நோய்களுக்கு விரிவான நோயறிதல் மற்றும் சிகிச்சை."
              },
              { 
                icon: <Syringe className="w-8 h-8" />, 
                titleEn: "General Surgery", titleTa: "பொது அறுவை சிகிச்சை",
                descEn: "Advanced surgical interventions with a focus on patient safety, precision, and quick recovery.",
                descTa: "நோயாளி பாதுகாப்பு மற்றும் விரைவான மீட்பை மையமாகக் கொண்ட மேம்பட்ட அறுவை சிகிச்சைகள்."
              },
              { 
                icon: <Ambulance className="w-8 h-8" />, 
                titleEn: "Emergency Care", titleTa: "அவசர சிகிச்சை",
                descEn: "24/7 rapid response unit equipped to handle critical and life-threatening medical situations.",
                descTa: "சிக்கலான மற்றும் உயிருக்கு ஆபத்தான மருத்துவ சூழ்நிலைகளைக் கையாள 24/7 அவசர சிகிச்சைப் பிரிவு."
              }
            ].map((service, i) => (
              <div key={i} className={`p-6 rounded-2xl flex flex-col items-center text-center gap-3 transition-transform hover:-translate-y-1 ${service.highlight ? 'bg-teal-50/50 border border-teal-100' : 'bg-slate-50 border border-slate-100'}`}>
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-2 ${service.highlight ? 'bg-teal-100 text-teal-700' : 'bg-slate-200 text-slate-700'}`}>
                  {React.cloneElement(service.icon, { className: `w-8 h-8 ${service.highlight ? 'text-teal-700' : 'text-slate-700'}` })}
                </div>
                <h4 className={`text-lg font-bold leading-tight ${service.highlight ? 'text-teal-900' : 'text-slate-900'}`}>{t(service.titleEn, service.titleTa)}</h4>
                <p className={`text-sm leading-relaxed ${service.highlight ? 'text-teal-700' : 'text-slate-600'}`}>
                  {t(service.descEn, service.descTa)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-2">
                {t("Our Specialists", "எங்கள் நிபுணர்கள்")}
              </h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800">
                {t("Meet Our Expert Doctors", "எங்கள் மருத்துவ நிபுணர்களை சந்திக்கவும்")}
              </h3>
            </div>
            <a href={phoneLink} className="mt-6 md:mt-0 text-teal-700 font-bold hover:text-teal-900 flex items-center group">
              {t("View Schedule", "அட்டவணையை பார்க்கவும்")}
              <motion.span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</motion.span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Featured Doctor */}
            <div className="bg-teal-900 rounded-3xl overflow-hidden shadow-xl group border border-teal-800">
              <div className="h-64 overflow-hidden relative border-b border-teal-800">
                <img 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Dr. Balaji" 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-teal-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  Featured
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-bold text-white mb-1">Dr. Balaji</h4>
                <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-3">{t("Chief Orthopedic Surgeon", "தலைமை எலும்பியல் அறுவை சிகிச்சை நிபுணர்")}</p>
                <p className="text-teal-100/70 text-sm italic line-clamp-3">
                  {t("Highly praised by patients for accurate diagnosis and successful joint treatments. Extensive experience in complex orthopedic surgeries.", "துல்லியமான நோயறிதல் மற்றும் வெற்றிகரமான மூட்டு சிகிச்சைகளுக்காக நோயாளிகளால் மிகவும் பாராட்டப்பட்டவர். சிக்கலான எலும்பியல் அறுவை சிகிச்சைகளில் விரிவான அனுபவம் கொண்டவர்.")}
                </p>
              </div>
            </div>

            {/* Additional Doctors */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-teal-50 group flex flex-col">
              <div className="h-64 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" alt="Dr. Ramesh" />
              </div>
              <div className="p-6 flex-1">
                <h4 className="text-xl font-bold text-slate-800 mb-1">Dr. Ramesh</h4>
                <p className="text-teal-600 text-xs font-bold uppercase tracking-widest mb-3">{t("General Medicine", "பொது மருத்துவம்")}</p>
                <p className="text-slate-600 text-sm italic">
                  {t("Experienced physician providing comprehensive care for various medical conditions with a compassionate approach.", "பல்வேறு மருத்துவ நிலைமைகளுக்கு விரிவான சிகிச்சையை வழங்கும் அனுபவம் வாய்ந்த மருத்துவர்.")}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-teal-50 group flex flex-col">
              <div className="h-64 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" alt="Dr. Priya" />
              </div>
              <div className="p-6 flex-1">
                <h4 className="text-xl font-bold text-slate-800 mb-1">Dr. Priya</h4>
                <p className="text-teal-600 text-xs font-bold uppercase tracking-widest mb-3">{t("General Surgery", "பொது அறுவை சிகிச்சை")}</p>
                <p className="text-slate-600 text-sm italic">
                  {t("Skilled surgeon specializing in minimally invasive procedures, prioritizing patient safety and rapid recovery.", "நோயாளி பாதுகாப்பு மற்றும் விரைவான மீட்புக்கு முன்னுரிமை அளிக்கும் திறமையான அறுவை சிகிச்சை நிபுணர்.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities / Why Choose Us */}
      <section className="py-16 bg-teal-900 text-white border-y border-teal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <HeartHandshake className="w-10 h-10 mx-auto mb-4 text-teal-300" />, titleEn: "Caring Staff", titleTa: "கனிவான பணியாளர்கள்" },
              { icon: <ShieldCheck className="w-10 h-10 mx-auto mb-4 text-teal-300" />, titleEn: "Clean Environment", titleTa: "தூய்மையான சூழல்" },
              { icon: <Activity className="w-10 h-10 mx-auto mb-4 text-teal-300" />, titleEn: "Modern Tech", titleTa: "நவீன தொழில்நுட்பம்" },
              { icon: <Clock className="w-10 h-10 mx-auto mb-4 text-teal-300" />, titleEn: "24/7 Care", titleTa: "24/7 சேவை" },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-teal-800/50 rounded-3xl border border-teal-700/50 backdrop-blur-sm">
                {feature.icon}
                <h4 className="text-sm font-bold tracking-widest uppercase">{t(feature.titleEn, feature.titleTa)}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-2">
              {t("Patient Testimonials", "நோயாளிகளின் அனுபவங்கள்")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">
              {t("What Our Patients Say", "எங்கள் நோயாளிகள் கூறுவது")}
            </h3>
            <div className="flex justify-center items-center space-x-2 mt-4">
              <div className="flex text-orange-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-lg font-bold text-slate-800">4.9/5</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2">{t("Based on 177 Google Reviews", "177 கூகுள் விமர்சனங்களின் அடிப்படையில்")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Muthu Kumar", text: "Very good staff and excellent service. The hospital environment is very clean and hygienic." },
              { name: "Priya Rajan", text: "Doctor and nurses very kind, good environment. Dr. Balaji explained the treatment clearly and answered all our questions patiently." },
              { name: "Suresh", text: "One of the best ortho hospital treatments in Thanjavur. Highly recommended for joint issues and fracture recovery." }
            ].map((review, i) => (
              <div key={i} className="bg-teal-50/30 rounded-3xl border border-teal-100/50 p-6 flex flex-col gap-4 shadow-sm">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-teal-50 flex-1 relative">
                  <div className="text-4xl text-teal-100 absolute top-2 right-4 font-serif leading-none">"</div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="font-bold text-sm text-slate-800">{review.name}</div>
                    <div className="flex text-orange-400">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed relative z-10">"{review.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-teal-50 lg:flex">
            
            {/* Contact Info */}
            <div className="lg:w-1/3 bg-[#F8FAFC] border-r border-teal-50 p-10 lg:p-12">
              <h3 className="text-3xl font-extrabold mb-8 text-slate-800">{t("Get in Touch", "தொடர்பு கொள்ள")}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-teal-50 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">{t("Address", "முகவரி")}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      238/1857-1B, S Main St,<br />
                      Rajakrishnapuram,<br />
                      Thanjavur, Tamil Nadu 613009
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-teal-50 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">{t("Phone", "தொலைபேசி")}</h4>
                    <a href={phoneLink} className="text-lg font-extrabold text-teal-800 hover:text-teal-600 transition-colors">
                      {phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-teal-50 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 mb-1">{t("Hours", "நேரம்")}</h4>
                    <p className="text-slate-600 text-sm">
                      <span className="font-bold text-teal-700">{t("Emergency: 24/7 Open", "அவசர சிகிச்சை: 24/7 திறந்திருக்கும்")}</span><br />
                      {t("OPD: 9:00 AM - 9:00 PM", "வெளிநோயாளிகள்: காலை 9 - இரவு 9")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a 
                  href={phoneLink} 
                  className="w-full bg-teal-800 hover:bg-teal-900 text-white font-bold py-4 rounded-2xl transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  {t("Call to Book Appointment", "முன்பதிவுக்கு அழைக்கவும்")}
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="lg:w-2/3 h-96 lg:h-auto min-h-[400px] relative bg-slate-200">
              <iframe 
                src="https://maps.google.com/maps?q=Santhe+Multi-Speciality+Hospital,+Thanjavur&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title="Hospital Location Map"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-slate-400 text-xs shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-slate-800 pb-8">
            <div className="md:col-span-2">
              <h4 className="text-xl font-bold text-white mb-3">Santhe Multi-Speciality Hospital</h4>
              <p className="max-w-md mb-6 leading-relaxed">
                {t("Providing compassionate, high-quality medical care to the Thanjavur community with modern facilities and experienced specialists.", "தஞ்சாவூர் மக்களுக்கு நவீன வசதிகள் மற்றும் அனுபவம் வாய்ந்த நிபுணர்களுடன் உயர்தர மருத்துவ சேவையை வழங்குகிறோம்.")}
              </p>
            </div>
            <div>
              <h5 className="text-slate-300 font-bold mb-4 uppercase tracking-widest">{t("Quick Links", "முக்கிய இணைப்புகள்")}</h5>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white transition-colors">{t(link.labelEn, link.labelTa)}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-slate-300 font-bold mb-4 uppercase tracking-widest">{t("Services", "சேவைகள்")}</h5>
              <ul className="space-y-3">
                <li><a href="#services" className="hover:text-white transition-colors">{t("Orthopedics", "எலும்பியல்")}</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">{t("General Medicine", "பொது மருத்துவம்")}</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">{t("General Surgery", "பொது அறுவை சிகிச்சை")}</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">{t("Emergency Care", "அவசர சிகிச்சை")}</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>&copy; {new Date().getFullYear()} Santhe Multi-Speciality Hospital. All rights reserved.</div>
            <div className="flex gap-6">
              <span>238/1857-1B, S Main St, Thanjavur, Tamil Nadu 613009</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Careers</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a 
        href="https://wa.me/9104362231911" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-[#25D366]/30 hover:bg-[#20bd5a] transition-transform hover:-translate-y-1 active:scale-95 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}

