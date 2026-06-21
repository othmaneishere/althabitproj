import React, { useState } from 'react';
import { Property } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Clock, Phone, BookOpen, Check, ShieldAlert, CheckCircle, Smartphone, Image } from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyDetailModal({ property, onClose }: PropertyDetailModalProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!property) return null;

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !visitorPhone || !visitDate || !visitTime) return;

    setIsSubmitting(true);
    // Simulate real database write or endpoint trigger
    setTimeout(() => {
      setIsSubmitting(false);
      setIsScheduled(true);
    }, 850);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#00030a]"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative bg-white w-full max-w-5xl h-[90vh] md:h-auto md:max-h-[85vh] overflow-y-auto shadow-2xl border border-stone-200 z-10 flex flex-col justify-between"
        >
          {/* Header Close absolute */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2 hover:scale-105 transition-all text-left"
          >
            <X size={20} />
          </button>

          {/* Grid Split Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 h-full text-right">
            
            {/* Column 1: Image & Specifications highlights */}
            <div className="relative h-64 lg:h-full bg-stone-100 flex flex-col justify-end min-h-[300px]">
              {property.imageUrl ? (
                <img
                  src={property.imageUrl}
                  alt={property.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="absolute inset-0 bg-stone-900 flex flex-col items-center justify-center p-8 text-center select-none">
                  <Image size={48} className="text-[#ffdea5]/40 mb-4 stroke-[1.25]" />
                  <span className="text-sm font-bold text-stone-200 block">بانتظار رفع الصور المعتمدة</span>
                  <span className="text-xs text-stone-400 mt-1 max-w-[280px]">لم يرفق المعلن أو المكتب العقاري ملفات الصور الملحقة بهذا الإعلان حتى الآن.</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#00030a] via-black/35 to-transparent pointer-events-none"></div>
              
              {/* Meta tags at base of image col */}
              <div className="relative z-10 p-6 md:p-8 text-white">
                <span className="inline-block bg-[#775a19] text-[#ffdea5] text-xs font-bold px-3 py-1 mb-2.5">
                  {property.neighborhood}
                </span>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold mb-3">
                  {property.title}
                </h2>
                <div className="text-xl md:text-2xl font-black text-[#ffdea5]">
                  {property.priceFormatted}
                </div>
              </div>
            </div>

            {/* Column 2: Rich Details & Booking Form */}
            <div className="p-6 md:p-8 overflow-y-auto flex flex-col justify-between h-auto lg:max-h-[85vh]">
              <div>
                {/* Specs ribbon */}
                <div className="bg-[#f8f9fa] border border-stone-200 p-4 grid grid-cols-3 gap-2 text-center mb-6">
                  <div>
                    <span className="block text-[10px] text-stone-500 font-bold mb-1">المساحة الإجمالية</span>
                    <span className="font-sans font-bold text-sm text-[#00030a]">{property.space} م²</span>
                  </div>
                  <div className="border-x border-stone-200">
                    <span className="block text-[10px] text-stone-500 font-bold mb-1">عدد الغرف السكنية</span>
                    <span className="font-sans font-bold text-sm text-[#00030a]">{property.rooms} غرف</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-500 font-bold mb-1">دورات المياه</span>
                    <span className="font-sans font-bold text-sm text-[#00030a]">{property.bathrooms} دورات</span>
                  </div>
                </div>

                {/* Description Text */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-[#00030a] mb-2.5">وصف وموقع العقار</h4>
                  <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
                    {property.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="mb-8">
                  <h4 className="text-sm font-bold text-[#00030a] mb-3">المميزات والتجهيزات المستلمة</h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {property.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                        <Check size={14} className="text-[#775a19] flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking viewing form */}
              <div className="border-t border-stone-200 pt-6 mt-4">
                <AnimatePresence mode="wait">
                  {!isScheduled ? (
                    <form onSubmit={handleScheduleSubmit} className="space-y-4">
                      <div className="flex items-center gap-2 text-[#775a19] mb-3">
                        <Calendar size={18} />
                        <h4 className="text-sm font-bold">بادر بتنسيق موعد معاينة خاص مجاني</h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-600">الاسم الكريم</label>
                          <input
                            type="text"
                            required
                            placeholder="الاسم الثلاثي هنا..."
                            value={visitorName}
                            onChange={(e) => setVisitorName(e.target.value)}
                            className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-600">رقم جوال للتواصل</label>
                          <input
                            type="tel"
                            required
                            placeholder="05xxxxxxx"
                            value={visitorPhone}
                            onChange={(e) => setVisitorPhone(e.target.value)}
                            className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-600">تاريخ الكشف</label>
                          <input
                            type="date"
                            required
                            value={visitDate}
                            onChange={(e) => setVisitDate(e.target.value)}
                            className="bg-[#f8f9fa] border border-stone-300 px-3 py-1.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-stone-600">الفترة المفضلة</label>
                          <select
                            value={visitTime}
                            required
                            onChange={(e) => setVisitTime(e.target.value)}
                            className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                          >
                            <option value="">اختر الفترة...</option>
                            <option value="صباحاً الكشف (٩:٠٠ص - ١٢:٠٠م)">صباحاً الكشف (٩:٠٠ص - ١٢:٠٠م)</option>
                            <option value="العصر الكشف (٤:٠٠م - ٦:٠٠م)">العصر الكشف (٤:٠٠م - ٦:٠٠م)</option>
                            <option value="مساءً الكشف (٧:٠٠م - ٩:٣٠م)">مساءً الكشف (٧:٠٠م - ٩:٣٠م)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#775a19] text-white py-3 hover:bg-[#5d4201] text-xs font-bold transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        {isSubmitting ? 'جاري تسجيل حجز الكشف...' : 'تأكيد وحجز موعد المعاينة'}
                      </button>
                    </form>
                  ) : (
                    /* Scheduled feedback block */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 text-right flex flex-col gap-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle size={22} className="text-emerald-600 flex-shrink-0" />
                        <h4 className="text-sm font-black text-emerald-950">تم حجز موعد المعاينة بنجاح!</h4>
                      </div>
                      <p className="text-xs leading-relaxed text-emerald-900">
                        مرحباً <strong className="text-black font-extrabold">{visitorName}</strong>، تم تدوين طلب المعاينة الخاص بـ <strong className="text-black font-extrabold">{property.title}</strong> في تاريخ <strong className="text-black font-extrabold">{visitDate} ({visitTime})</strong>. سيقوم مستشارنا المرخص بالاتصال بك على الرقم <span className="font-mono">{visitorPhone}</span> لتنسيق اللقاء.
                      </p>
                      
                      <div className="mt-2 pt-3 border-t border-emerald-200 flex flex-wrap gap-2 justify-end">
                        <a
                          href={`https://wa.me/966535556721?text=مرحبا، قمت بحجز موعد لمعاينة شقة رقم ${property.id} باسم ${visitorName}`}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 font-bold text-xs flex items-center gap-1.5"
                          referrerPolicy="no-referrer"
                        >
                          <Smartphone size={14} />
                          <span>تواصل مباشر واتساب</span>
                        </a>
                        <button
                          onClick={() => setIsScheduled(false)}
                          className="bg-white border border-emerald-300 text-emerald-800 px-3 py-2 font-bold text-xs text-center"
                        >
                          تعديل الخيارات
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
