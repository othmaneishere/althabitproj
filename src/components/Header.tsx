import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, Compass, CircleHelp, PlusCircle, Building2, PhoneCall } from 'lucide-react';

interface HeaderProps {
  onAddPropertyClick: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ onAddPropertyClick, onScrollToSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'الرئيسية', target: 'hero', icon: Compass },
    { name: 'العقارات المتاحة', target: 'properties', icon: Building2 },
    { name: 'الخدمات المتكاملة', target: 'services', icon: Compass },
    { name: 'الأسئلة الشائعة', target: 'faqs', icon: CircleHelp },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-20 w-full flex items-center border-b ${
          isScrolled
            ? 'glass-header border-[#775a19]/20 shadow-md translate-y-0 text-white'
            : 'bg-[#00030a] border-white/10 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center w-full">
          {/* Logo Brand with Riyadh modern feeling */}
          <div 
            onClick={() => onScrollToSection('hero')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="bg-white p-1 rounded-lg flex items-center justify-center shadow-sm w-11 h-11 md:w-12 md:h-12 overflow-hidden shrink-0">
              <img 
                src="https://i.ibb.co/WW6HXytL/image-removebg-preview-4.png" 
                alt="شعار الثابت للتسويق العقاري" 
                className="max-h-full max-w-full object-contain hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col text-right">
              <span className="font-sans font-bold text-base md:text-lg text-white tracking-wide leading-none">
                الثابت للتسويق العقاري
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => onScrollToSection(item.target)}
                className="text-sm font-medium hover:text-[#ffdea5] transition-colors relative py-2 group text-right"
              >
                {item.name}
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-[#775a19] transition-all group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Action Button and Mobile Menu Icon */}
          <div className="flex items-center gap-3">
            <button
              onClick={onAddPropertyClick}
              className="hidden sm:flex items-center gap-2 bg-[#775a19] text-white px-5 py-2.5 hover:bg-[#5d4201] transition-all active:scale-95 text-sm font-bold shadow-lg"
            >
              <PlusCircle size={16} />
              <span>اعرض عقارك</span>
            </button>

            <a
              href="tel:+966535556721"
              className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-sm font-bold border border-white/20 hover:border-[#ffdea5]/40 transition-all text-white"
            >
              <PhoneCall size={16} className="text-[#ffdea5]" />
              <span dir="ltr">+966 53 555 6721</span>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#ffdea5] transition-colors focus:outline-none"
              aria-label="القائمة"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu via AnimatePresence */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Menu Slide over */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-[#00030a] border-l border-[#775a19]/30 text-white z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-8">
                {/* Header inside Menu */}
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="bg-white p-1 rounded-lg flex items-center justify-center shadow-sm w-9 h-9 overflow-hidden shrink-0">
                      <img 
                        src="https://i.ibb.co/WW6HXytL/image-removebg-preview-4.png" 
                        alt="شعار" 
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <span className="font-sans font-bold text-base text-white">الثابت العقارية</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 bg-white/5 hover:bg-white/10 rounded-full text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Nav list */}
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.target}
                        onClick={() => {
                          onScrollToSection(item.target);
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-3 py-3 px-4 hover:bg-white/5 text-right rounded-lg text-white/95 hover:text-[#ffdea5] transition-all"
                      >
                        <IconComponent size={18} className="text-[#ffdea5]" />
                        <span className="text-base font-medium">{item.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer actions */}
              <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onAddPropertyClick();
                  }}
                  className="w-full py-3 bg-[#775a19] text-white font-bold text-center hover:bg-[#5d4201] transition-all flex items-center justify-center gap-2"
                >
                  <PlusCircle size={18} />
                  <span>اعرض عقارك الآن</span>
                </button>
                <a
                  href="tel:+966535556721"
                  className="w-full py-3 bg-white/5 border border-white/20 text-white font-bold text-center hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  dir="ltr"
                >
                  <PhoneCall size={18} className="text-[#ffdea5]" />
                  <span>+966 53 555 6721</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
