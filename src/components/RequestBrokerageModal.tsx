import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Handshake, CheckCircle2, ShieldCheck, Landmark } from 'lucide-react';
import { BrokerageRequest } from '../types';

interface RequestBrokerageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestBrokerageModal({ isOpen, onClose }: RequestBrokerageModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [propertyType, setPropertyType] = useState('شقة سكني');
  const [neighborhood, setNeighborhood] = useState('حي الرمال');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestObj, setRequestObj] = useState<BrokerageRequest | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !nationalId) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Build mock official authority response
      const randomId = 'BRK-' + Math.floor(Math.random() * 90000 + 10000);
      setRequestObj({
        id: randomId,
        clientName: name,
        phone: phone,
        nationalId: nationalId,
        propertyType: propertyType,
        neighborhood: neighborhood,
        createdAt: new Date().toLocaleDateString('ar-SA')
      });
    }, 700);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setNationalId('');
    setIsSubmitted(false);
    setRequestObj(null);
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
          className="relative bg-white w-full max-w-lg overflow-hidden shadow-2xl border border-stone-200 z-10 flex flex-col justify-between"
        >
          {/* Header Close relative */}
          <div className="bg-[#00030a] text-white p-5 flex justify-between items-center text-right border-b border-[#775a19]/30">
            <div className="flex items-center gap-2 text-[#ffdea5]">
              <Handshake size={20} />
              <h3 className="font-bold text-base">تقديم طلب عقد وساطة وتسويق</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded-full transition-all text-left text-white"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-6 md:p-8 text-right overflow-y-auto max-h-[75vh]">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Warning panel about official registration */}
                  <div className="p-3.5 bg-stone-100 border-r-4 border-[#775a19] text-xs text-stone-600 leading-relaxed">
                    يتطلب تسجيل عقد الوساطة العقاري الرسمي في منصة إيجار للتسويق ربط الهوية الوطنية ورقم هاتف معتمد في مركز أبشر (نفاد). لسلامتك، أدخل تفاصيل حقيقية.
                  </div>

                  {/* Name Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">الاسم الكامل (لصاحب الطلب)</label>
                    <input
                      type="text"
                      required
                      placeholder="عبدالله محمد القحطاني..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">رقم الجوال النشط (المسجل بأبشر)</label>
                    <input
                      type="tel"
                      required
                      placeholder="05xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                    />
                  </div>

                  {/* National ID */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">رقم الهوية الوطنية أو سجل الإقامة</label>
                    <input
                      type="text"
                      required
                      minLength={10}
                      maxLength={10}
                      placeholder="1xxxxxxxxx"
                      value={nationalId}
                      onChange={(e) => setNationalId(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19] font-mono"
                    />
                  </div>

                  {/* Split parameters: Property Type / Prefer neighborhood */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">نوع العقار</label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                      >
                        <option value="شقة سكني">شقة كشف</option>
                        <option value="فيلا مستقلة">فيلا مستقلة</option>
                        <option value="فيلا دبلكس">فيلا دبلكس</option>
                        <option value="شقة روف علوي">شقة روف</option>
                        <option value="أرض تجارية">أرض تجارية</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">الحي المستهدف</label>
                      <select
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                      >
                        <option value="حي الرمال">حي الرمال</option>
                        <option value="حي البيان">حي البيان</option>
                        <option value="شمال الرياض">شمال الرياض</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#775a19] text-white py-3.5 hover:bg-[#5d4201] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    {isSubmitting ? 'جاري توثيق طلب الوساطة...' : 'تقديم طلب العقد رسمياً'}
                  </button>
                </form>
              ) : (
                /* Success template representing mock ejar draft response */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-right"
                >
                  <div className="flex flex-col items-center justify-center p-4 bg-emerald-50 border border-emerald-200">
                    <CheckCircle2 size={44} className="text-emerald-600 mb-2.5" />
                    <h4 className="text-lg font-black text-emerald-950">تم تقديم طلب الوساطة بنجاح</h4>
                    <p className="text-xs text-emerald-800 font-bold mt-1 text-center">بانتظار موافقة وسيط شبكة إيجار المعتمدة</p>
                  </div>

                  <div className="border border-stone-200 bg-stone-50 p-5 space-y-3 font-medium">
                    <div className="flex justify-between border-b border-stone-200 pb-2.5 text-xs text-stone-600">
                      <span>رقم مرجع التسجيل:</span>
                      <span className="font-mono font-bold text-black">{requestObj?.id}</span>
                    </div>

                    <div className="flex justify-between border-b border-stone-200 pb-2.5 text-xs text-stone-600">
                      <span>الاسم الثلاثي:</span>
                      <span className="font-sans font-bold text-black">{requestObj?.clientName}</span>
                    </div>

                    <div className="flex justify-between border-b border-stone-200 pb-2.5 text-xs text-stone-600">
                      <span>رقم الهوية الوطنية:</span>
                      <span className="font-mono font-bold text-black">{requestObj?.nationalId}</span>
                    </div>

                    <div className="flex justify-between border-b border-stone-200 pb-2.5 text-xs text-stone-600">
                      <span>نوع العقار المستهدف:</span>
                      <span className="font-sans font-bold text-[#775a19]">{requestObj?.propertyType} ({requestObj?.neighborhood})</span>
                    </div>

                    <div className="flex justify-between pt-1 text-[10px] text-stone-400 font-mono">
                      <span>الجهة الموثقة:</span>
                      <span>الهيئة العامة للعقار - المملكة العربية السعودية</span>
                    </div>
                  </div>

                  <div className="p-3.5 bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs leading-relaxed flex gap-2.5">
                    <ShieldCheck size={18} className="text-indigo-600 flex-shrink-0" />
                    <span>تم توجيه نسخة من مسودة طلب الوساطة إلى الهيئة لتسجيل العقد فورياً وإرسال كود التحقق (OTP) الثنائي على هاتفك أبشر.</span>
                  </div>

                  <div className="flex gap-2.5 justify-end mt-6">
                    <button
                      onClick={onClose}
                      className="bg-primary text-white px-6 py-2.5 font-bold text-xs"
                    >
                      إغلاق النافذة
                    </button>
                    <button
                      onClick={resetForm}
                      className="border border-stone-300 text-stone-700 hover:bg-stone-50 px-4 py-2.5 font-bold text-xs"
                    >
                      طلب عقد آخر
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
