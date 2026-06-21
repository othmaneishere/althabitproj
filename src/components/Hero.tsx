import { motion } from 'motion/react';
import { Phone, ArrowLeft, ShieldCheck, Landmark, Clock, Award } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  onCallRequest: () => void;
}

export default function Hero({ onScrollToSection, onCallRequest }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-primary text-white"
    >
      {/* Immersive cinematic background of KAFD Skyscrapers in Riyadh */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-10000 scale-105 hover:scale-100"
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCCFSRFFU4GdKViqt3sv6VdA768IFj1TN8YolNuVAU7Q8K2GXZgPaVEUynIgOPSQXFN55ujXnYYCeaOM1CLzwZPRkqY0TNA-PHSCsXEa1IGCBzLTed6XuxPR7xjQoyGPkTipZYlrEgY9pDg6caPb5sv-wdcgIIDayAnE3EoBdgRuK6OOY1XmN4C4i3Vp5Yj_1U2Zk9iEG9tIVmmU38wHBnHZdzdsQ63Jcu8QvKeOE7NUnpBlnok0KRAS9bsE6-D4YpxJ7Pntw0YBd1l')` 
          }}
        />
        {/* Modern dark gradient for readability and structure */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f8f9fa]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main content block */}
          <div className="lg:col-span-8 text-right flex flex-col items-start lg:items-start select-none">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#775a19]/90 text-[#ffdea5] px-4 py-2 border border-[#775a19] text-xs font-bold uppercase tracking-wider mb-6"
            >
              <Award size={14} className="animate-pulse" />
              <span>مرخص وموثق من الهيئة العامة للعقار</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            >
              شريكك الموثوق في <br />
              <span className="text-[#ffdea5] drop-shadow-md">عالم العقار بالرياض</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base md:text-lg lg:text-xl text-stone-300 max-w-2xl leading-relaxed mb-10 text-right"
            >
              نقدم حلولاً عقارية متكاملة ترتكز على الشفافية والاحترافية بأهم الوجهات السكنية والاستثمارية في العاصمة، بتركيز وموثوقية ممتدة بأحياء الرمال والبيان.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => onScrollToSection('properties')}
                className="w-full sm:w-auto bg-[#775a19] hover:bg-[#5d4201] text-white px-8 py-4 text-sm font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-[1.03] shadow-xl hover:shadow-[#775a19]/20"
              >
                <span>تصفح العقارات المتاحة</span>
                <ArrowLeft size={16} className="text-[#ffdea5]" />
              </button>

              <a
                href="tel:+966535556721"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/10 hover:bg-white/15 px-6 py-4 border border-white/20 hover:border-[#ffdea5]/40 transition-all text-white font-bold"
              >
                <Phone size={16} className="text-[#ffdea5]" />
                <span dir="ltr">+966 53 555 6721</span>
              </a>
            </motion.div>
          </div>

          {/* Institutional Trust Indicators Panel */}
          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-black/40 backdrop-blur-md border border-white/10 p-8 space-y-6 text-right"
            >
              <h3 className="text-[#ffdea5] text-lg font-bold border-b border-white/10 pb-3">
                لماذا "الثابت للتسويق العقاري"؟
              </h3>
              
              <div className="flex gap-4 items-start">
                <div className="p-2 bg-[#775a19]/20 text-[#ffdea5] border border-[#775a19]/30">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white mb-1">تراخيص قانونية فورية</h4>
                  <p className="text-xs text-[#c5c6ce] leading-relaxed">
                    نحن مؤسسة عقارية سعودية مرخصة بالكامل لمزاولة أعمال الوساطة والتسويق العقاري.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 bg-[#775a19]/20 text-[#ffdea5] border border-[#775a19]/30">
                  <Landmark size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white mb-1">الشفافية في التسعير</h4>
                  <p className="text-xs text-[#c5c6ce] leading-relaxed">
                    عقود موثقة وتقييمات دقيقة لضمان القيمة العادلة للأطراف كافة في صفقات البيع والإيجار.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2 bg-[#775a19]/20 text-[#ffdea5] border border-[#775a19]/30">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white mb-1">متابعة مابعد البيع</h4>
                  <p className="text-xs text-[#c5c6ce] leading-relaxed">
                    مستشار ومحامٍ لإنهاء شؤون الإفراغ العقاري والتحول الضريبي والضمانات بكل يسر.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Floating statistics widget */}
        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white py-8 px-6 text-black shadow-2xl relative z-10 border border-stone-200">
          <div className="text-center border-l md:border-l border-stone-100 last:border-l-0">
            <h3 className="text-3xl font-extrabold text-[#775a19]">١٠٠٪</h3>
            <p className="text-xs text-stone-500 font-bold mt-2">عقود موثقة وإلكترونية</p>
          </div>
          <div className="text-center border-r md:border-l border-stone-100">
            <h3 className="text-3xl font-extrabold text-primary">١٢٠٠٠+</h3>
            <p className="text-xs text-stone-500 font-bold mt-2">رقم ترخيص الهيئة العامة</p>
          </div>
          <div className="text-center border-l md:border-l border-stone-100">
            <h3 className="text-3xl font-extrabold text-[#775a19]">١٥٠+</h3>
            <p className="text-xs text-stone-500 font-bold mt-2">عقارات منجزة في الكشف</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-extrabold text-primary">الموثوق</h3>
            <p className="text-xs text-stone-500 font-bold mt-2">عضو معتمد في شبكة إيجار</p>
          </div>
        </div>

      </div>
    </section>
  );
}
