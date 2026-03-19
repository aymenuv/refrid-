import { motion } from "motion/react";
import { Snowflake, ShieldCheck, Factory, Zap, Truck, Headphones, ChevronDown, Menu, X, ArrowRight, Globe } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { HeroSection } from "@/components/ui/hero-section-shadcnui";
import { useTranslation } from "react-i18next";

// --- Components ---

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇩🇿' }
  ];

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium"
      >
        <Globe className="w-4 h-4" />
        <span>{currentLang.name}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-brand-dark border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 min-w-[140px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                i18n.changeLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors ${i18n.language === lang.code ? 'text-brand-blue bg-brand-blue/5' : 'text-white/70'}`}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-brand-dark/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
            <Snowflake className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white font-display">REFRID</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["services", "industries", "whyUs", "projects", "faq"].map((key) => (
            <a key={key} href={`#${key.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-brand-blue transition-colors">
              {t(`nav.${key}`)}
            </a>
          ))}
          <LanguageSwitcher />
          <button className="bg-brand-blue hover:bg-brand-blue/90 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
            {t('nav.quote')}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />
          <button className="text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-dark border-b border-white/10 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-5">
          {["services", "industries", "whyUs", "projects", "faq"].map((key) => (
            <a key={key} href={`#${key.toLowerCase()}`} className="text-lg font-medium text-white/70" onClick={() => setMobileMenuOpen(false)}>
              {t(`nav.${key}`)}
            </a>
          ))}
          <button className="bg-brand-blue text-white px-5 py-3 rounded-xl text-center font-semibold">
            {t('nav.quote')}
          </button>
        </div>
      )}
    </nav>
  );
};

const Logos = () => {
  const { t } = useTranslation();
  const industries = [
    t('industries.agriculture'),
    t('industries.foodIndustry'),
    t('industries.hospitals'),
    t('industries.hotels'),
    t('industries.retail'),
    t('industries.pharma')
  ];
  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          {industries.map((name) => (
            <span key={name} className="text-xl font-bold tracking-tighter font-display uppercase italic">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesBento = () => {
  const { t } = useTranslation();
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            {t('services.title')} <br />
            <span className="text-white/40">{t('services.subtitle')}</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            {t('services.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Service Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-1 glass p-8 rounded-[2rem] flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 bg-brand-blue/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                <Snowflake className="text-brand-blue group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('services.coldRooms.title')}</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {t('services.coldRooms.desc')}
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/5">
              <img src="https://picsum.photos/seed/coldroom/400/300" className="rounded-2xl w-full object-cover h-48" referrerPolicy="no-referrer" />
            </div>
          </motion.div>

          {/* Secondary Cards Column */}
          <div className="md:col-span-1 flex flex-col gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-[2rem] flex-1 group"
            >
              <div className="w-12 h-12 bg-brand-blue/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                <ShieldCheck className="text-brand-blue group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('services.installation.title')}</h3>
              <p className="text-white/50 text-sm">
                {t('services.installation.desc')}
              </p>
              <div className="mt-6 flex items-center justify-center">
                 <img src="https://picsum.photos/seed/install/300/300" className="rounded-full w-32 h-32 object-cover border-4 border-white/5" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>

          {/* Stats/Rating Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-1 glass p-8 rounded-[2rem] bg-brand-blue/5 border-brand-blue/20 flex flex-col justify-center items-center text-center"
          >
            <div className="inline-block px-4 py-1 rounded-full bg-brand-blue text-[10px] font-bold uppercase tracking-widest mb-8">
              {t('services.stats.badge')}
            </div>
            <div className="text-8xl font-bold tracking-tighter text-brand-blue mb-4">{t('services.stats.title')}</div>
            <p className="text-lg font-medium mb-2">{t('services.stats.subtitle')}</p>
            <p className="text-white/40 text-xs max-w-[200px]">
              {t('services.stats.desc')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const { t } = useTranslation();
  const steps = [
    {
      title: t('process.steps.0.title'),
      desc: t('process.steps.0.desc'),
      icon: <Factory className="w-6 h-6" />
    },
    {
      title: t('process.steps.1.title'),
      desc: t('process.steps.1.desc'),
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: t('process.steps.2.title'),
      desc: t('process.steps.2.desc'),
      icon: <Headphones className="w-6 h-6" />
    }
  ];

  return (
    <section id="whyus" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{t('process.title')}</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            {t('process.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="w-16 h-16 bg-brand-blue rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-brand-blue/20 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed">{step.desc}</p>
              {idx < 2 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-[1px] bg-gradient-to-r from-brand-blue to-transparent -translate-x-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = () => {
  const { t } = useTranslation();
  const features = [
    { title: t('features.items.0.title'), desc: t('features.items.0.desc'), icon: <ShieldCheck /> },
    { title: t('features.items.1.title'), desc: t('features.items.1.desc'), icon: <Zap /> },
    { title: t('features.items.2.title'), desc: t('features.items.2.desc'), icon: <Snowflake /> },
    { title: t('features.items.3.title'), desc: t('features.items.3.desc'), icon: <Truck /> },
    { title: t('features.items.4.title'), desc: t('features.items.4.desc'), icon: <Factory /> },
    { title: t('features.items.5.title'), desc: t('features.items.5.desc'), icon: <Headphones /> },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">{t('features.title')}</h2>
          <p className="text-white/50">{t('features.desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const { t } = useTranslation();
  const faqs = t('faq.items', { returnObjects: true }) as { q: string, a: string }[];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-brand-blue/5">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{t('faq.title')}</h2>
          <p className="text-white/50">{t('faq.desc')}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button 
                className="w-full p-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-bold">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openIdx === i ? "rotate-180" : ""}`} />
              </button>
              {openIdx === i && (
                <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="pt-24 pb-12 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center">
                <Snowflake className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter font-display uppercase">REFRID</span>
            </div>
            <p className="text-white/40 max-w-sm text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">{t('footer.company')}</h4>
            <ul className="space-y-4 text-sm text-white/50">
              {(t('footer.links', { returnObjects: true }) as string[]).map((link: string, i: number) => (
                <li key={i}><a href="#" className="hover:text-brand-blue transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">{t('footer.contact')}</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li>{t('footer.address')}</li>
              <li>+213 (0) 555 00 00 00</li>
              <li>contact@refrid.dz</li>
            </ul>
          </div>
        </div>

        <div className="relative">
          <h2 className="text-[15vw] font-bold tracking-tighter text-white/[0.02] leading-none select-none">
            #REFRIGERATION
          </h2>
          <div className="absolute bottom-0 left-0 right-0 flex flex-col md:flex-row justify-between items-center py-8 border-t border-white/5 text-[10px] text-white/30 uppercase tracking-widest">
            <span>{t('footer.rights')}</span>
            <span>{t('footer.crafted')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-blue selection:text-white" dir={isRtl ? 'rtl' : 'ltr'}>
      <Navbar />
      
      {/* Main Hero */}
      <HeroGeometric 
        badge={t('hero.badge')}
        title1={t('hero.title1')}
        title2={t('hero.title2')}
        subtitle={t('hero.desc')}
      />

      <Logos />
      
      {/* Feature Showcase */}
      <div className="bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" />
        <HeroSection 
          badge={t('hero.subtitle')}
          title={t('hero.title1') + " " + t('hero.title2')}
          description={t('hero.desc')}
          primaryCta={t('hero.getStarted')}
          secondaryCta={t('nav.quote')}
          stats={[
            { value: "14+", label: t('services.stats.subtitle') },
            { value: "58", label: t('stats.wilayas') },
            { value: "100%", label: t('stats.reliability') },
          ]}
        />
      </div>

      <ServicesBento />
      <Process />
      <FeaturesGrid />
      
      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-brand-blue/5 pointer-events-none" />
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight relative z-10">
              {t('cta.title')} <br />
              <span className="text-brand-blue">{t('cta.highlight')}</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mb-10 relative z-10">
              {t('cta.desc')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <button className="bg-white text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-brand-blue hover:text-white transition-all">
                {t('cta.quote')}
              </button>
              <button className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                {t('cta.support')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <Footer />
    </div>
  );
}
