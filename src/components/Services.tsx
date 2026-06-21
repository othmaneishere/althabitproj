import { motion } from 'motion/react';
import { Megaphone, Key, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'srv-1',
      title: 'التسويق العقاري الرقمي',
      desc: 'نسوق لعقارك باحترافية تسويقية متقدمة ونشر الإعلانات عبر المنصات العقارية المعتمدة لضمان سرعة الوصول للمستأجر أو المشتري الملائم في أحياء شمال وشرق الرياض.',
      icon: Megaphone,
      bullet_1: 'تسويق عقاري احترافي ومتكامل',
      bullet_2: 'حملات ترويجية مستهدفة بدقة',
    },
    {
      id: 'srv-2',
      title: 'الوساطة العقارية الآمنة',
      desc: 'نربط بين ملاك العقار وبين المستأجرين أو المشترين بأعلى مراتب النزاهة والاحترافية والشفافية التامة، مع تولي مستشارينا إدارة المفاوضات للوصول لأفضل شروط مرضية لكافة الأطراف.',
      icon: Key,
      bullet_1: 'تحليلات السوق وأسعار المتر الحالية',
      bullet_2: 'فحص الملكيات والمستندات القانونية',
    },
    {
      id: 'srv-3',
      title: 'إدارة التراخيص والامتثال',
      desc: 'نضمن حماية نشاطك الاستثماري بالكامل وتأهيله بما يتوافق مع أحدث اشتراطات الهيئة العامة لتعظيم الحماية القانونية، وتجنيب المعاملات أي ثغرات أو غرامات تنظيمية سلبياً.',
      icon: ShieldAlert,
      bullet_1: 'تراخيص إعلانية معتمدة برقم فال',
      bullet_2: 'صياغة وتوثيق العقود المعتمدة قانونياً',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading with responsive border line */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="text-right flex-shrink-0">
            <span className="text-[#775a19] font-bold text-xs md:text-sm tracking-widest block mb-2 uppercase">
              خدماتنا العقارية المتخصصة
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#00030a] tracking-tight">
              حلول متكاملة للاستثمار السكني
            </h2>
          </div>
          <div className="w-full md:flex-grow h-[1px] bg-stone-200 md:mx-8 mb-3"></div>
        </div>

        {/* Services Bento/Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => {
            const IconComp = srv.icon;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-[#f8f9fa] border border-stone-200 p-8 flex flex-col gap-6 relative overflow-hidden group min-h-[380px]"
              >
                {/* Architectural highlight strip */}
                <div className="absolute top-0 right-0 w-1.5 h-full bg-[#775a19] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
                
                {/* Icon Container */}
                <div className="w-16 h-16 bg-white border border-stone-200 flex items-center justify-center text-primary group-hover:bg-[#775a19] group-hover:text-white transition-all duration-300">
                  <IconComp size={28} className="transition-transform duration-300 group-hover:rotate-12" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#00030a] tracking-tight">
                  {srv.title}
                </h3>

                {/* Service Details */}
                <p className="text-sm text-stone-600 leading-relaxed font-normal text-right">
                  {srv.desc}
                </p>

                {/* Features Bullets */}
                <div className="mt-auto pt-6 border-t border-stone-200 flex flex-col gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-stone-800">
                    <CheckCircle2 size={16} className="text-[#c5a059] flex-shrink-0" />
                    <span>{srv.bullet_1}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-bold text-stone-800">
                    <CheckCircle2 size={16} className="text-[#c5a059] flex-shrink-0" />
                    <span>{srv.bullet_2}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
