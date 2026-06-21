import { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, CircleHelp, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    if (openIdx === idx) {
      setOpenIdx(null);
    } else {
      setOpenIdx(idx);
    }
  };

  return (
    <section id="faqs" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-right">
        
        {/* Title and Icon */}
        <div className="flex flex-col items-center justify-center text-center mb-12 select-none">
          <div className="p-3 bg-[#775a19]/10 text-[#775a19] w-fit mb-3">
            <CircleHelp size={28} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#00030a]">
            الأسئلة الشائعة والمعلومات التنظيمية
          </h2>
          <p className="text-xs md:text-sm text-stone-500 max-w-lg mt-2 leading-relaxed">
            تعرّف على أهم الاشتراطات وأنظمة الهيئة العامة للعقار لضمان تداولات عقارية رسمية معتمدة وفق رؤية المملكة.
          </p>
        </div>

        {/* FAQs List Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`border border-stone-200 overflow-hidden transition-all duration-300 ${
                  isOpen ? 'bg-[#f8f9fa] border-[#775a19]/50 shadow-sm' : 'bg-white hover:bg-stone-50/50'
                }`}
              >
                {/* FAQ Header trigger button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex justify-between items-center p-5 font-bold text-sm md:text-base text-right text-[#00030a] outline-none"
                >
                  <span className={isOpen ? 'text-[#775a19]' : ''}>{faq.question}</span>
                  <div className={`p-1 bg-white/80 border border-stone-200 transition-transform ${isOpen ? 'rotate-180 text-[#775a19] border-[#775a19]/30' : 'text-stone-500'}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                {/* Animated Body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-stone-200/60"
                    >
                      <p className="p-5 text-xs md:text-sm text-stone-600 leading-relaxed bg-white text-right font-normal">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Help footer banner */}
        <div className="mt-12 bg-[#0a1d37] p-6 text-white border border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-right">
          <div>
            <h4 className="font-extrabold text-sm text-[#ffdea5]">لديك استفسار تنظيمي غير وارد؟</h4>
            <p className="text-xs text-stone-300 mt-1 leading-relaxed">
              مستشارونا القانونيون والوسطاء المعتمدون متاحون للتواصل والإجابة على اتصالاتكم فورياً.
            </p>
          </div>
          <a
            href="https://wa.me/966535556721?text=مرحبا، قمت بزيارة موقع الثابت العقاري ولديك استفسار حول الخدمات"
            target="_blank"
            rel="noreferrer"
            className="bg-[#775a19] hover:bg-[#5d4201] text-white font-bold px-6 py-3 text-xs flex items-center gap-2 flex-shrink-0 transition-colors cursor-pointer"
            referrerPolicy="no-referrer"
          >
            <Smartphone size={14} />
            <span>اسأل وسيطنا عبر الوتساب</span>
          </a>
        </div>

      </div>
    </section>
  );
}
