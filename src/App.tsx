/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, BookOpen, GraduationCap, Users, Phone, MapPin, Globe, ChevronRight, Award, Calendar, ArrowRight } from 'lucide-react';

// --- Types ---

interface NavItem {
  name: string;
  href: string;
}

interface Specialty {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  image: string;
}

// --- Data ---

const navItems: NavItem[] = [
  { name: 'Bosh sahifa', href: '#home' },
  { name: 'Biz haqimizda', href: '#about' },
  { name: "Yo'nalishlar", href: '#specialties' },
  { name: 'Yangiliklar', href: '#news' },
  { name: "Bog'lanish", href: '#contact' },
];

const specialties: Specialty[] = [
  {
    title: "Boshlang'ich ta'lim",
    description: "Bo'lajak boshlang'ich sinf o'qituvchilarini tayyorlash bo'yicha ilg'or metodikalar.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: "Maktabgacha ta'lim",
    description: "Bolajonlar dunyosiga ilk qadamni qo'yuvchi tarbiyachilar maskani.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Musiqa ta'limi",
    description: "San'at va musiqa sirlarini o'rgatuvchi professional yo'nalish.",
    icon: <Award className="w-6 h-6" />,
  },
  {
    title: "Jismoniy madaniyat",
    description: "Sog'lom hayot tarzi va sport murabbiylarini tayyorlash.",
    icon: <GraduationCap className="w-6 h-6" />,
  },
];

const news: NewsItem[] = [
  {
    id: 1,
    title: "Texnikumda 'Zakovat' intellektual o'yini o'tkazildi",
    date: "24-Aprel, 2024",
    summary: "O'quvchilar o'rtasida bilimlar bellashuvi yuqori saviyada tashkil etildi.",
    image: "https://images.unsplash.com/photo-1523240715630-9918c13bc1ad?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Yangi kutubxona foydalanishga topshirildi",
    date: "20-Aprel, 2024",
    summary: "Zamonaviy jihozlangan kutubxona o'quvchilar ixtiyoriga berildi.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Xalqaro hamkorlik memorandumi imzolandi",
    date: "15-Aprel, 2024",
    summary: "Xorijiy oliy ta'lim muassasalari bilan tajriba almashish kelishildi.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
  },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className={`text-xl font-serif font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              Sirdaryo Pedagogika
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <button className="bg-brand-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-700 transition-transform active:scale-95">
              Ariza topshirish
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700 hover:text-brand-600 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-all"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4">
                <button className="w-full bg-brand-600 text-white py-4 rounded-xl text-base font-medium shadow-lg shadow-brand-200">
                  Ariza topshirish
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-200/30 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-300/20 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-6">
              O'zbekiston Respublikasi Oliy Ta'lim Vazirligi
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1] mb-8 uppercase">
              Keling, birgalikda <br />
              <span className="text-brand-600">kelajakni</span> quramiz
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-lg">
              Sirdaryo Pedagogika Texnikumi - zamonaviy ta'lim standarti va milliy an'analarning uyg'unligi. Biz bilan professional pedagog bo'ling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-brand-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-200">
                Batafsil ma'lumot <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                Virtual sayohat <Globe className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative lg:-mt-12"
          >
            <a 
              href="https://drive.google.com/file/d/1LcklWbDxtf-RGHLe4bnSneTeLCINk1FJ/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block cursor-default"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] border-8 border-white/50 backdrop-blur-sm transform rotate-1 transition-transform duration-500">
                <img
                  src="https://lh3.googleusercontent.com/d/1LcklWbDxtf-RGHLe4bnSneTeLCINk1FJ=w1200"
                  alt="Sirdaryo Pedagogika Texnikumi Binasi"
                  className="w-full h-auto object-cover max-h-[500px]"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1200";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/40 via-transparent to-transparent opacity-40 transition-opacity" />
              </div>
            </a>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-2xl shadow-2xl z-20 flex items-center gap-4"
            >
              <div className="bg-brand-100 p-3 rounded-xl text-brand-600">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">1,200+</p>
                <p className="text-sm text-slate-500">Faol o'quvchilar</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/d/1LcklWbDxtf-RGHLe4bnSneTeLCINk1FJ=w1200"
                alt="Sirdaryo Pedagogika Texnikumi Binasi"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544717297-fa95b3ee51f3?auto=format&fit=crop&q=80&w=1200";
                }}
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl" />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8">Biz haqimizda</h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Sirdaryo viloyati Pedagogika Texnikumi ko'p yillik boy tarixga va an'analarga ega ta'lim muassasasi hisoblanadi. Bizning asosiy maqsadimiz - zamonaviy talablarga javob beradigan, yuksak ma'naviyatli va professional pedagog kadrlarni tayyorlashdir.
              </p>
              <p>
                Texnikumimizda malakali o'qituvchilar jamoasi faoliyat yuritadi. Biz o'quvchilarimizga nafaqat nazariy bilimlar, balki amaliy ko'nikmalarni ham chuqur o'rgatamiz. Zamonaviy auditoriyalar, axborot-resurs markazi va sport majmualari barcha sharoitlarni yaratib beradi.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-brand-600 mb-1">25+</h4>
                <p className="text-slate-500 font-medium">Yillik tajriba</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-brand-600 mb-1">50+</h4>
                <p className="text-slate-500 font-medium">Malakali ustozlar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Specialties = () => {
  return (
    <section id="specialties" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Ta'lim Yo'nalishlari</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Sizning qobiliyatingiz va qiziqishlaringizga mos keladigan keng ko'lamli yo'nalishlarimiz mavjud.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialties.map((s, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-brand-200 hover:bg-white hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600 mb-6">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{s.description}</p>
              <a href="#" className="inline-flex items-center text-brand-600 font-semibold text-sm hover:gap-2 transition-all">
                Batafsil <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const News = () => {
  return (
    <section id="news" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">So'nggi Yangiliklar</h2>
            <p className="text-slate-600 text-lg">Texnikum hayotidan eng qiziqarli voqealar.</p>
          </div>
          <button className="hidden md:flex items-center text-brand-600 font-bold group">
            Barcha yangiliklar <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((n) => (
            <article key={n.id} className="group cursor-pointer">
              <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[4/3]">
                <img
                  src={n.image}
                  alt={n.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                  {n.date}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors uppercase tracking-tight">
                {n.title}
              </h3>
              <p className="text-slate-600 line-clamp-2 leading-relaxed">
                {n.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-950 rounded-[40px] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-800/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-700/10 rounded-full blur-[80px]" />

          <div className="grid lg:grid-cols-2 relative z-10">
            <div className="p-12 md:p-20 text-white">
              <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white">Biz bilan bog'laning</h2>
              <p className="text-brand-100/70 text-lg mb-12">
                Savollaringiz bormi? Mutaxassislarimiz sizga yordam berishga tayyor. Bizning texnikumga tashrif buyuring yoki telefon orqali bog'laning.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-brand-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Manzil</h4>
                    <p className="text-brand-100/60">Sirdaryo viloyati, Guliston shahri, Sayhun ko'chasi 14-uy</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-brand-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Telefon</h4>
                    <p className="text-brand-100/60">+998 (67) 225-10-10</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border-l border-white/10 p-12 md:p-20">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-brand-100 mb-2">Ism-sharifingiz</label>
                  <input
                    type="text"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all placeholder:text-white/30"
                    placeholder="Masalan: Jumanazarov Aziz"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-100 mb-2">Telefon raqamingiz</label>
                  <input
                    type="tel"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all placeholder:text-white/30"
                    placeholder="+998"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-100 mb-2">Xabaringiz</label>
                  <textarea
                    rows={4}
                    className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all placeholder:text-white/30"
                    placeholder="Savolingizni yozing..."
                  />
                </div>
                <button className="w-full bg-white text-brand-950 py-5 rounded-2xl text-lg font-bold hover:bg-brand-50 transition-all active:scale-[0.98]">
                  Xabar yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-serif font-bold tracking-tight text-slate-900">
                Sirdaryo Pedagogika
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Sirdaryo viloyati Pedagogika Texnikumi - biz sizga professional ta'lim va yorqin kelajak kafolatlaymiz.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Foydali havolalar</h4>
            <ul className="space-y-4">
              {navItems.map(item => (
                <li key={item.name}>
                  <a href={item.href} className="text-slate-600 hover:text-brand-600 transition-colors">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Bizning manzil</h4>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-brand-600 flex-shrink-0" />
                <span>Guliston sh., Sayhun ko'chasi 14-uy</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-brand-600" />
                <span>+998 (67) 225-10-10</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white transition-all">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <p>© 2024 Sirdaryo Pedagogika Texnikumi. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-600 transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
