import { useState } from 'react';
import { Property } from './types';
import { INITIAL_PROPERTIES } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import QuickActions from './components/QuickActions';
import Services from './components/Services';
import PropertiesSection from './components/PropertiesSection';
import PropertyDetailModal from './components/PropertyDetailModal';
import RequestBrokerageModal from './components/RequestBrokerageModal';
import AdLicenseModal from './components/AdLicenseModal';
import SubmitPropertyModal from './components/SubmitPropertyModal';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import { Smartphone, CheckCircle, Home, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // Modal togglers
  const [isBrokerageOpen, setIsBrokerageOpen] = useState(false);
  const [isAdLicenseOpen, setIsAdLicenseOpen] = useState(false);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);

  // Notification notification bar state for submitted listing confirmation
  const [notification, setNotification] = useState<string | null>(null);

  // Dynamic state inject function for new custom properties
  const handleAddProperty = (newProperty: Property) => {
    setProperties([newProperty, ...properties]);
    setNotification(`تمت إضافة العقار "${newProperty.title}" بنجاح وجاري نشره فورياً!`);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const handleScrollToSection = (sectionId: string) => {
    // Scroll element with compensation for the sticky navigation header (height: 80px)
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#f8f9fa] text-stone-900 min-h-screen selection:bg-[#775a19]/30 font-sans overflow-x-hidden" dir="rtl">
      
      {/* Sticky Main Header */}
      <Header 
        onAddPropertyClick={() => setIsAddPropertyOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      <main className="w-full">
        {/* Hero Section */}
        <Hero 
          onScrollToSection={handleScrollToSection}
          onCallRequest={() => setIsBrokerageOpen(true)}
        />

        {/* Quick Actions Panel */}
        <QuickActions 
          onBrokerageClick={() => setIsBrokerageOpen(true)}
          onAdLicenseClick={() => setIsAdLicenseOpen(true)}
          onAddPropertyClick={() => setIsAddPropertyOpen(true)}
        />

        {/* Services Showcase */}
        <Services />

        {/* Properties Explorer Grid Section */}
        <PropertiesSection 
          properties={properties}
          onViewDetails={setSelectedProperty}
        />

        {/* Institutional FAQs Accoridons */}
        <FAQSection />
      </main>

      {/* Trust & Authority Footer maps */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Floating Call to Action for instant WhatsApp chat */}
      <div className="fixed bottom-6 left-6 z-40 select-none">
        <a
          href="https://wa.me/966535556721?text=مرحبا، استفسر عن عروض ومخططات الثابت العقارية بالرياض"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-3 px-4 shadow-xl hover:scale-105 transition-all text-sm cursor-pointer"
          referrerPolicy="no-referrer"
          title="تواصل مباشر واتساب"
        >
          <Smartphone size={18} />
          <span className="hidden sm:inline">واتساب مباشر</span>
        </a>
      </div>

      {/* Property Details Modal Controller */}
      <PropertyDetailModal 
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />

      {/* Request Brokerage official Form modal */}
      <RequestBrokerageModal 
        isOpen={isBrokerageOpen}
        onClose={() => setIsBrokerageOpen(false)}
      />

      {/* Ad License generator simulation modal */}
      <AdLicenseModal 
        isOpen={isAdLicenseOpen}
        onClose={() => setIsAdLicenseOpen(false)}
      />

      {/* Append New Property dialog modal */}
      <SubmitPropertyModal 
        isOpen={isAddPropertyOpen}
        onClose={() => setIsAddPropertyOpen(false)}
        onAddProperty={handleAddProperty}
      />

      {/* Toast notification banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 right-1/2 translate-x-1/2 z-50 bg-[#0a1d37] border-2 border-[#ffdea5]/50 text-white p-4 max-w-sm md:max-w-md shadow-2xl flex items-center gap-3"
          >
            <CheckCircle className="text-[#ffdea5] flex-shrink-0 animate-bounce" size={20} />
            <span className="text-xs md:text-sm font-bold text-right">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
