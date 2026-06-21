import React, { useState } from 'react';
import { Property } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, PlusCircle, Check, Eye, Upload, AlertTriangle } from 'lucide-react';

interface SubmitPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProperty: (property: Property) => void;
}

const PRESET_FEATURES = [
  'مدخل خاص مستقل',
  'موقف سيارة خاص',
  'تكييف مركزي متكامل',
  'مسبح مائي خاص',
  'مطبخ راكب لوكس',
  'غرفة عاملة وصالة خادمة',
  'أنظمة سمارت هوم ذكية',
  'إطلالة معمارية مميزة'
];

export default function SubmitPropertyModal({ isOpen, onClose, onAddProperty }: SubmitPropertyModalProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState<'للبيع' | 'للإيجار'>('للبيع');
  const [neighborhood, setNeighborhood] = useState<'حي الرمال' | 'حي البيان' | 'شمال الرياض'>('حي الرمال');
  const [description, setDescription] = useState('');
  const [space, setSpace] = useState('');
  const [rooms, setRooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('2');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [uploadWarning, setUploadWarning] = useState(false);

  if (!isOpen) return null;

  const handleFeatureToggle = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !description || !space) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);

      const generatedId = 'user-prop-' + Date.now();
      const numPrice = Number(price);
      onAddProperty({
        id: generatedId,
        title: title,
        type: type,
        neighborhood: neighborhood,
        price: numPrice,
        priceFormatted: numPrice.toLocaleString('ar-SA') + ' ر.س' + (type === 'للإيجار' ? ' / سنوياً' : ''),
        description: description,
        space: Number(space),
        rooms: Number(rooms),
        bathrooms: Number(bathrooms),
        features: selectedFeatures.length > 0 ? selectedFeatures : ['مدخل مستقل', 'تشطيب لوكس جاهز المعاينة'],
        imageUrl: imageUrl, // Empty string, leaving it blank
        isPremium: false
      });

      setIsDone(true);
    }, 800);
  };

  const resetFormState = () => {
    setTitle('');
    setPrice('');
    setType('للبيع');
    setNeighborhood('حي الرمال');
    setDescription('');
    setSpace('');
    setRooms('3');
    setBathrooms('2');
    setSelectedFeatures([]);
    setImageUrl('');
    setUploadWarning(false);
    setIsDone(false);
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
          className="relative bg-white w-full max-w-2xl overflow-hidden shadow-2xl border border-stone-200 z-10 flex flex-col justify-between"
        >
          {/* Header Close relative */}
          <div className="bg-[#00030a] text-white p-5 flex justify-between items-center text-right border-b border-[#775a19]/30">
            <div className="flex items-center gap-2 text-[#ffdea5]">
              <PlusCircle size={20} />
              <h3 className="font-bold text-base">تقديم وعرض عقار للمستثمرين</h3>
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
              {!isDone ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  {/* Property Basic Parameters */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">عنوان أو اسم الإعلان</label>
                      <input
                        type="text"
                        required
                        placeholder="مثال: شقة روف بمدخل مستقل وحوش"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-[#00030a] outline-none focus:border-[#775a19]"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">سعر العقار التقريبي بالريال (رقماً فقط)</label>
                      <input
                        type="number"
                        required
                        placeholder="مثال: 1150000"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-[#00030a] outline-none focus:border-[#775a19] font-mono"
                      />
                    </div>
                  </div>

                  {/* Transaction Type / Neighborhood options */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">نوع المعاملة</label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value as 'للبيع' | 'للإيجار')}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-[#00030a] outline-none focus:border-[#775a19]"
                      >
                        <option value="للبيع">للبيع (تملك وإفراغ)</option>
                        <option value="للإيجار">للإيجار (سنوي/دفعات)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#00030a]">الموقع السكني</label>
                      <select
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value as any)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-[#00030a] outline-none focus:border-[#775a19]"
                      >
                        <option value="حي الرمال">حي الرمال</option>
                        <option value="حي البيان">حي البيان</option>
                        <option value="شمال الرياض">شمال الرياض</option>
                      </select>
                    </div>
                  </div>

                  {/* Technical values: space, rooms, bathrooms */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#00030a]">المساحة (م²)</label>
                      <input
                        type="number"
                        required
                        placeholder="240"
                        value={space}
                        onChange={(e) => setSpace(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-1.5 text-xs text-[#00030a] outline-none focus:border-[#775a19] font-mono"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#00030a]">الغرف</label>
                      <select
                        value={rooms}
                        onChange={(e) => setRooms(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-1.5 text-xs text-[#00030a] outline-none focus:border-[#775a19]"
                      >
                        <option value="1">١ غرف</option>
                        <option value="2">٢ غرف</option>
                        <option value="3">٣ غرف</option>
                        <option value="4">٤ غرف</option>
                        <option value="5">٥ غرف</option>
                        <option value="6">٦ فأكثر</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#00030a]">دورات المياه</label>
                      <select
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="bg-[#f8f9fa] border border-stone-300 px-3 py-1.5 text-xs text-[#00030a] outline-none focus:border-[#775a19]"
                      >
                        <option value="1">١ دورات</option>
                        <option value="2">٢ دورات</option>
                        <option value="3">٣ دورات</option>
                        <option value="4">٤ دورات</option>
                        <option value="5">٥ فأكثر</option>
                      </select>
                    </div>
                  </div>

                  {/* Description text area */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#00030a]">الوصف الكامل ومميزات الإقامه والتصميم</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="صف عقارك من مميزات إنشائية، قرب من المرافق والضمانات..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-xs text-[#00030a] outline-none focus:border-[#775a19] resize-none"
                    />
                  </div>

                  {/* Quick features checklist */}
                  <div>
                    <label className="text-xs font-bold text-[#00030a] block mb-2">مميزات وتجهيزات إضافية</label>
                    <div className="grid grid-cols-2 gap-2 max-h-24 overflow-y-auto no-scrollbar border border-stone-200 p-2 bg-stone-50">
                      {PRESET_FEATURES.map((feat) => {
                        const active = selectedFeatures.includes(feat);
                        return (
                          <div
                            key={feat}
                            onClick={() => handleFeatureToggle(feat)}
                            className={`flex items-center gap-2 p-1.5 border justify-start cursor-pointer text-[10px] font-bold transition-all ${
                              active
                                ? 'bg-[#775a19] text-white border-[#775a19]'
                                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                            }`}
                          >
                            <span className="w-3.5 h-3.5 border border-current flex items-center justify-center">
                              {active && <Check size={10} />}
                            </span>
                            <span>{feat}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>



                  {/* Photo Upload Zone (Demand photo but non-functional warning alert) */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#00030a] block">إرفاق وسائط العقار المرئية (مطلب إلزامي)</label>
                    <div 
                      onClick={() => setUploadWarning(true)}
                      className="border-2 border-dashed border-stone-300 hover:border-[#775a19] p-6 text-center cursor-pointer transition-all bg-stone-50/50 hover:bg-stone-50 flex flex-col items-center justify-center gap-2.5"
                    >
                      <Upload size={28} className="text-[#a1824a]" />
                      <div className="text-xs font-bold text-stone-800">اسحب الصور وفلتها هنا، أو اضغط للتصفح</div>
                      <div className="text-[10px] text-stone-500">الحد الأقصى بحسب تراخيص فال: ٥ ملفات صور (JPG، PNG) ولا يزيد حجم الملف عن ٥ ميجابايت</div>
                    </div>

                    <AnimatePresence>
                      {uploadWarning && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="bg-amber-50/80 border border-amber-200/80 p-3.5 text-right flex items-start gap-2.5"
                        >
                          <AlertTriangle className="text-amber-700 flex-shrink-0 mt-0.5" size={16} />
                          <div className="space-y-1">
                            <p className="text-xs font-bold text-amber-900 leading-relaxed">
                              سيتم تطوير ميزة الرفع لاحقا
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#775a19] text-white py-3 hover:bg-[#5d4201] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    {isSubmitting ? 'جاري إدراج العقار ونشره بالسوق...' : 'حفظ ونشر الإعلان العقاري'}
                  </button>
                </form>
              ) : (
                /* Success feedback template */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center select-none"
                >
                  <div className="flex flex-col items-center justify-center p-6 bg-emerald-50 border border-emerald-200 text-emerald-800">
                    <PlusCircle size={44} className="text-emerald-600 mb-2.5" />
                    <h4 className="text-lg font-black text-emerald-950">تم نشر عرضك بنجاح!</h4>
                    <p className="text-xs text-stone-600 max-w-sm mt-2 leading-relaxed">
                      لقد تمت إضافة عقارك بنجاح إلى قاعدة البيانات المحلية. تم نشره فورياً في قائمة "أحدث العقارات والمخططات السكنية" بالصفحة الرئيسية ليتسنى للمتصفحين كشفه وحجزه!
                    </p>
                  </div>

                  <div className="flex gap-2.5 justify-center mt-6">
                    <button
                      onClick={() => {
                        onClose();
                        resetFormState();
                      }}
                      className="bg-primary hover:bg-stone-900 text-white px-6 py-2.5 font-bold text-xs"
                    >
                      عرض في المخطط الآن
                    </button>
                    <button
                      onClick={resetFormState}
                      className="border border-stone-300 text-stone-700 hover:bg-stone-50 px-4 py-2.5 font-bold text-xs"
                    >
                      إضافة عقار آخر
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
