import { motion } from 'motion/react';
import { Handshake, FileCheck, BadgePlus, ArrowDown } from 'lucide-react';

interface QuickActionsProps {
  onBrokerageClick: () => void;
  onAdLicenseClick: () => void;
  onAddPropertyClick: () => void;
}

export default function QuickActions({
  onBrokerageClick,
  onAdLicenseClick,
  onAddPropertyClick,
}: QuickActionsProps) {
  return (
    <section className="relative z-20 -mt-10 md:-mt-12 max-w-7xl mx-auto px-4 md:px-8 select-none">
      <div className="bg-white border border-stone-200 shadow-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-stone-200 overflow-hidden">
        
        {/* Action 1: Brokerage Request */}
        <div
          onClick={onBrokerageClick}
          className="group relative p-8 block text-right bg-white hover:bg-stone-50/80 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        >
          {/* Subtle gold top line appearing on hover */}
          <div className="absolute top-0 right-0 left-0 h-[4px] bg-[#775a19] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
          
          <div className="flex flex-col gap-4">
            <div className="p-3 bg-[#775a19]/10 text-[#775a19] group-hover:bg-[#775a19] group-hover:text-white w-fit self-start mb-2 transition-all duration-300">
              <Handshake size={32} />
            </div>
            <h3 className="text-xl font-extrabold text-[#00030a] group-hover:text-[#775a19] transition-colors duration-300">
              طلب عقد وساطة
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed transition-colors duration-300">
              توثيق رسمي وحفظ للحقوق بشكل إلكتروني آمن وسريع عبر شبكة إيجار المعتمدة.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#775a19] mt-2 group-hover:translate-x-[-4px] transition-transform duration-300">
              <span>تقديم الطلب الآن</span>
              <ArrowDown size={14} className="rotate-90 text-[#775a19]" />
            </div>
          </div>
        </div>

        {/* Action 2: Advertisement License request */}
        <div
          onClick={onAdLicenseClick}
          className="group relative p-8 block text-right bg-white hover:bg-stone-50/80 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        >
          {/* Subtle gold top line appearing on hover */}
          <div className="absolute top-0 right-0 left-0 h-[4px] bg-[#775a19] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
          
          <div className="flex flex-col gap-4">
            <div className="p-3 bg-[#775a19]/10 text-[#775a19] group-hover:bg-[#775a19] group-hover:text-white w-fit self-start mb-2 transition-all duration-300">
              <FileCheck size={32} />
            </div>
            <h3 className="text-xl font-extrabold text-[#00030a] group-hover:text-[#775a19] transition-colors duration-300">
              إصدار ترخيص إعلان
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed transition-colors duration-300">
              نساعدك في استخراج تراخيص الهيئة العامة للعقار لعرض وتسويق الممتلكات بنظام فال.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#775a19] mt-2 group-hover:translate-x-[-4px] transition-transform duration-300">
              <span>استخراج ترخيص فال</span>
              <ArrowDown size={14} className="rotate-90 text-[#775a19]" />
            </div>
          </div>
        </div>

        {/* Action 3: Property Listing */}
        <div
          onClick={onAddPropertyClick}
          className="group relative p-8 block text-right bg-white hover:bg-stone-50/80 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        >
          {/* Subtle gold top line appearing on hover */}
          <div className="absolute top-0 right-0 left-0 h-[4px] bg-[#775a19] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
          
          <div className="flex flex-col gap-4">
            <div className="p-3 bg-[#775a19]/10 text-[#775a19] group-hover:bg-[#775a19] group-hover:text-white w-fit self-start mb-2 transition-all duration-300">
              <BadgePlus size={32} />
            </div>
            <h3 className="text-xl font-extrabold text-[#00030a] group-hover:text-[#775a19] transition-colors duration-300">
              عرض عقاري
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed transition-colors duration-300">
              سوق لعقارك باحترافية تسويقية متقدمة لنصل إلى أكبر شريحة من الباحثين الجادين بالرياض.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#775a19] mt-2 group-hover:translate-x-[-4px] transition-transform duration-300">
              <span>أضف معلومات عقارك</span>
              <ArrowDown size={14} className="rotate-90 text-[#775a19]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
