import { Building2, MapPin, Mail, ShieldCheck, Share2, Globe, ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-[#775a19]/20 w-full relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Main Grid section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10 pb-12 text-right">
          
          {/* Column 1: Brand description and summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleScrollToTop}>
              <div className="bg-white p-1 rounded-lg flex items-center justify-center shadow-sm w-11 h-11 overflow-hidden shrink-0">
                <img 
                  src="https://i.ibb.co/WW6HXytL/image-removebg-preview-4.png" 
                  alt="شعار" 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="font-sans font-black text-lg text-white">الثابت للتسويق العقاري</span>
            </div>
            <p className="text-xs md:text-sm text-stone-400 leading-relaxed font-normal">
              نحن مؤسسة عقارية سعودية ريادية مرخصة برقم فال الرسمي، نلتزم بتقديم أرقى المعايير المهنية، النزاهة التامة، وتوثيق صفقات الإفراغ العقاري والوساطة في مدينة الرياض، بتركيز وموثوقية ممتدة بأحياء الرمال والبيان.
            </p>
          </div>

          {/* Column 2: Quick links navigation */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-[#ffdea5] uppercase tracking-wider">روابط استكشافية</h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <button 
                  onClick={() => onScrollToSection('hero')} 
                  className="hover:text-[#ffdea5] transition-colors"
                >
                  الرئيسية
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('properties')} 
                  className="hover:text-[#ffdea5] transition-colors"
                >
                  قائمة العقارات السكنية
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('services')} 
                  className="hover:text-[#ffdea5] transition-colors"
                >
                  الخدمات المتكاملة
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('faqs')} 
                  className="hover:text-[#ffdea5] transition-colors"
                >
                  الأسئلة الشائعة
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Channels & Credentials */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-[#ffdea5] uppercase tracking-wider">نواتج التواصل والتراخيص</h4>
            <ul className="space-y-3.5 text-xs text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#ffdea5] flex-shrink-0 mt-0.5" />
                <span>المملكة العربية السعودية، الرياض، حي الرمال، طريق الثمامة</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#ffdea5] flex-shrink-0" />
                <a href="mailto:info@althabit.sa" className="hover:text-[#ffdea5]">info@althabit.sa</a>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-[#ffdea5] flex-shrink-0 mt-0.5" />
                <span>ترخيص الهيئة العامة للعقار رقم ١٢٠٠٠ - ساري المفعول</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Base bottom details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center select-none">
          <p className="text-[10px] md:text-xs text-stone-400 font-medium">
            © ٢٠٢٦ الثابت للتسويق العقاري. جميع الحقوق معتمد ومحفوظة. مزود معتمد بالهيئة العامة للعقار رقم ١٢٠٠٠
          </p>

          <div className="flex items-center gap-4 text-stone-400">
            <a href="#" className="hover:text-white transition-colors">
              <Globe size={16} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Share2 size={16} />
            </a>
            <button
              onClick={handleScrollToTop}
              className="p-2 bg-white/5 border border-white/10 hover:bg-[#775a19] text-white hover:border-[#775a19] transition-all"
              title="العودة لأعلى الصفحة"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
