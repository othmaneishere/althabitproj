import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, CheckCircle, ShieldCheck, Printer, FileCheck } from 'lucide-react';
import { AdLicenseRequest } from '../types';

interface AdLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdLicenseModal({ isOpen, onClose }: AdLicenseModalProps) {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deedNumber, setDeedNumber] = useState('');
  const [marketingType, setMarketingType] = useState('إعلان بيع');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [licenseInfo, setLicenseInfo] = useState<AdLicenseRequest | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !phone || !deedNumber) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsApproved(true);
      
      const generatedLicense = 'L-FAL-' + Math.floor(Math.random() * 89999 + 10000);
      setLicenseInfo({
        id: generatedLicense,
        ownerName: ownerName,
        phone: phone,
        propertyIdVal: deedNumber,
        marketingType: marketingType,
        licenseNumber: generatedLicense
      });
    }, 750);
  };

  const resetForm = () => {
    setOwnerName('');
    setPhone('');
    setDeedNumber('');
    setIsApproved(false);
    setLicenseInfo(null);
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
              <FileCheck size={20} />
              <h3 className="font-bold text-base">بوابة التراخيص الفورية (فال)</h3>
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
              {!isApproved ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Warning panel about official registration */}
                  <div className="p-3.5 bg-stone-100 border-r-4 border-[#775a19] text-xs text-stone-600 leading-relaxed">
                    منصة الثابت العقارية تسهل لملاك الأراضي والوحدات الحصول على رخصة إعلان عقاري فورية عبر الهيئة العامة للعقار لضمان نظامية الإعلان وحمايتكم من العقوبات القانونية.
                  </div>

                  {/* Owner Name Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">الاسم الكامل للمعلن (مالك العقار)</label>
                    <input
                      type="text"
                      required
                      placeholder="عبدالرحمن بن محمد بن فهد..."
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">رقم الجوال لتسجيل الترخيص</label>
                    <input
                      type="tel"
                      required
                      placeholder="05xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                    />
                  </div>

                  {/* Deed ID */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">رقم صك الملكية الإلكتروني المكون من ١٢ خانة</label>
                    <input
                      type="text"
                      required
                      minLength={12}
                      maxLength={12}
                      placeholder="812xxxxxxxx"
                      value={deedNumber}
                      onChange={(e) => setDeedNumber(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19] font-mono"
                    />
                  </div>

                  {/* Split parameters: Marketing Type */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">غرض الترخيص المطلوب</label>
                    <select
                      value={marketingType}
                      onChange={(e) => setMarketingType(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:border-[#775a19]"
                    >
                      <option value="إعلان بيع سكني">إعلان بيع سكني (فلل/شقق)</option>
                      <option value="إعلان تأجير سكني">إعلان تأجير سكني (عقود سنوية)</option>
                      <option value="إعلان بيع أرض">إعلان بيع أرض مستقلة ومخططات</option>
                      <option value="إعلان تجاري عام">إعلان تجاري عام ومستودعات</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#775a19] text-white py-3.5 hover:bg-[#5d4201] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    {isSubmitting ? 'جاري التحقق وإصدار ترخيص الإعلان...' : 'إرسال طلب إصدار الترخيص'}
                  </button>
                </form>
              ) : (
                /* Approved view license certificate simulation */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-right"
                >
                  {/* Decorative Stamp license certificate */}
                  <div className="border-4 border-double border-[#775a19] p-6 space-y-4 bg-stone-50 select-text relative">
                    <div className="absolute top-4 left-4 border-2 border-emerald-600 text-emerald-600 font-extrabold text-[9px] uppercase px-2 py-0.5 transform -rotate-12 rounded">
                      معتمد نشط
                    </div>

                    <div className="text-center font-bold text-[#00030a] tracking-wider border-b border-stone-300 pb-3">
                      <span className="block text-[10px] text-stone-500 mb-0.5">وزارة الشؤون البلدية والقروية والإسكان</span>
                      <span>الهيئة العامة للعقار بالمملكة العربية السعودية</span>
                    </div>

                    <div className="space-y-2.5 text-xs text-stone-700 leading-relaxed pt-2.5">
                      <div className="flex justify-between">
                        <span>نوع الترخيص:</span>
                        <span className="font-bold text-black">رخصة إعلان وساطة فورية (فال)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>رقم رخصة فال المستخرجة:</span>
                        <span className="font-mono font-bold text-[#775a19]">{licenseInfo?.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>اسم المعلن المعتمد:</span>
                        <span className="font-sans font-bold text-black">{licenseInfo?.ownerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>رقم جوال المعلن:</span>
                        <span className="font-mono text-black">{licenseInfo?.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>وثيقة صك العقار المرخص:</span>
                        <span className="font-mono font-bold text-stone-800">{licenseInfo?.propertyIdVal}</span>
                      </div>
                      <div className="flex justify-between border-t border-dashed border-stone-300 pt-3 text-[10px] text-stone-500 font-normal">
                        <span>تاريخ السريان والتوثيق المكتوب:</span>
                        <span className="font-mono font-bold">{new Date().toLocaleDateString('ar-SA')} م</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs leading-relaxed flex gap-2.5">
                    <ShieldCheck size={18} className="text-emerald-600 flex-shrink-0" />
                    <span>لقد تم بنجاح إصدار ترخيص الإعلان العقاري وربطه بصك الملكية المذكور. الإعلان الآن متوافق قانونياً بنسبة ١٠٠٪ ومحمي من المخالفات في شبكة الإنترنت بالكامل.</span>
                  </div>

                  <div className="flex gap-2.5 justify-end mt-6">
                    <button
                      onClick={onClose}
                      className="bg-primary text-white px-6 py-2.5 font-bold text-xs"
                    >
                      إكمال وإغلاق
                    </button>
                    <button
                      onClick={resetForm}
                      className="border border-[#775a19] text-[#775a19] hover:bg-stone-50 px-4 py-2.5 font-bold text-xs"
                    >
                      استخراج رخصة إضافية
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
