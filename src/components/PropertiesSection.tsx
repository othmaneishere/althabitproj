import { useState } from 'react';
import { Property } from '../types';
import PropertyCard from './PropertyCard';
import { Search, SlidersHorizontal, Eye, X, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PropertiesSectionProps {
  properties: Property[];
  onViewDetails: (property: Property) => void;
}

export default function PropertiesSection({ properties, onViewDetails }: PropertiesSectionProps) {
  const [activeTab, setActiveTab] = useState<'الكل' | 'للبيع' | 'للإيجار'>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('الكل');
  const [maxPrice, setMaxPrice] = useState<number>(4000000);
  const [minSpace, setMinSpace] = useState<number>(50);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Extract unique neighborhoods from properties for filters
  const neighborhoods = ['الكل', ...Array.from(new Set(properties.map(p => p.neighborhood)))];

  // Apply filters
  const filteredProperties = properties.filter((prop) => {
    // 1. Tab check
    if (activeTab !== 'الكل' && prop.type !== activeTab) return false;

    // 2. Neighborhood check
    if (selectedNeighborhood !== 'الكل' && prop.neighborhood !== selectedNeighborhood) return false;

    // 3. Search query check (title, features, desc)
    if (searchQuery.trim() !== '') {
      const matchQuery = searchQuery.toLowerCase();
      const inTitle = prop.title.toLowerCase().includes(matchQuery);
      const inDesc = prop.description.toLowerCase().includes(matchQuery);
      const inNeighborhood = prop.neighborhood.toLowerCase().includes(matchQuery);
      if (!inTitle && !inDesc && !inNeighborhood) return false;
    }

    // 4. Max Price check
    if (prop.price > maxPrice) return false;

    // 5. Min Space check
    if (prop.space < minSpace) return false;

    return true;
  });

  const handleResetFilters = () => {
    setActiveTab('الكل');
    setSearchQuery('');
    setSelectedNeighborhood('الكل');
    setMaxPrice(4000000);
    setMinSpace(50);
  };

  return (
    <section id="properties" className="py-20 bg-[#f8f9fa] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 select-none text-right">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#00030a] tracking-tight">
              أحدث العقارات والمخططات السكنية
            </h2>
            <p className="text-sm text-stone-600 mt-2 font-medium">
              مختارات حصرية وحيوية تلبي رغبات السكن والاستثمار في حي الرمال وحي البيان بأكملها.
            </p>
          </div>
          
          {/* Main type Tabs */}
          <div className="flex bg-stone-200/60 p-1 border border-stone-300">
            {(['الكل', 'للبيع', 'للإيجار'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 text-xs md:text-sm font-bold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-stone-700 hover:text-black hover:bg-stone-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Live Filter Bar */}
        {properties.length > 0 && (
          <div className="bg-white border border-stone-200 p-4 md:p-6 mb-10 shadow-sm text-right">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Neighborhood Filter dropdown */}
              <div className="md:col-span-3 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#00030a] mb-1">تصفية حسب الحي</label>
                <select
                  value={selectedNeighborhood}
                  onChange={(e) => setSelectedNeighborhood(e.target.value)}
                  className="w-full bg-[#f8f9fa] border border-stone-300 px-3 py-2 text-sm text-stone-800 outline-none focus:border-[#775a19]"
                >
                  {neighborhoods.map((n) => (
                    <option key={n} value={n}>
                      {n === 'الكل' ? 'كل الأحياء المتوفرة' : n}
                    </option>
                  ))}
                </select>
              </div>

              {/* General Title Keyword Search */}
              <div className="md:col-span-5 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#00030a] mb-1">ابحث عن عقارك أو مواصفات بالاسم</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="مثال: فيلا دبلكس، شقة روف، غرف، إلخ..."
                    className="w-full bg-[#f8f9fa] border border-stone-300 pr-10 pl-4 py-2 text-sm text-stone-800 outline-none focus:border-[#775a19]"
                  />
                  <Search size={16} className="absolute right-3.5 top-3 text-stone-400" />
                </div>
              </div>

              {/* Quick Pricing sliders */}
              <div className="md:col-span-3 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#00030a] mb-1 flex justify-between">
                  <span>المساحة الأدنى:</span>
                  <span className="text-[#775a19]">{minSpace} م²</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="25"
                  value={minSpace}
                  onChange={(e) => setMinSpace(Number(e.target.value))}
                  className="w-full accent-[#775a19]"
                />
              </div>

              {/* Toggle advanced settings */}
              <div className="md:col-span-1 pt-4 md:pt-0 flex justify-center">
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className={`p-2.5 border transition-all ${
                    showAdvancedFilters 
                      ? 'bg-primary text-white border-primary' 
                      : 'border-stone-300 hover:bg-stone-50 text-stone-700'
                  }`}
                  title="تصفية مالية ومتقدمة"
                >
                  <SlidersHorizontal size={18} />
                </button>
              </div>

            </div>

            {/* Advanced Sliders Expansion */}
            <AnimatePresence>
              {showAdvancedFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-stone-100 mt-4 pt-4 text-right"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Price budget slider */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#00030a] flex justify-between">
                        <span>الحد الأقصى للميزانية:</span>
                        <span className="text-[#775a19] font-sans font-extrabold">
                          {maxPrice === 4000000 ? 'بدون حد أقصى' : `${maxPrice.toLocaleString('ar-SA')} ر.س`}
                        </span>
                      </label>
                      <input
                        type="range"
                        min="40000"
                        max="4000000"
                        step="20000"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full accent-[#775a19]"
                      />
                      <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                        <span>٤٠,٠٠٠ ر.س</span>
                        <span>٤,٠٠٠,٠٠٠ ر.س</span>
                      </div>
                    </div>

                    {/* Quick stats helpers */}
                    <div className="flex items-center justify-end gap-3 text-xs text-stone-500 bg-[#f8f9fa] p-3 border border-stone-200">
                      <Eye size={16} className="text-[#c5a059]" />
                      <span>تظهر النتائج تفاعلياً وتلقائياً أثناء السحب والتنقل.</span>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Property Grid Results */}
        <AnimatePresence mode="popLayout">
          {filteredProperties.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProperties.map((prop) => (
                <motion.div
                  key={prop.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <PropertyCard property={prop} onViewDetails={onViewDetails} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Empty State */
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-stone-200 p-10 text-center flex flex-col items-center justify-center py-20"
            >
              <div className="w-16 h-16 bg-[#775a19]/10 text-[#775a19] flex items-center justify-center mb-4">
                <Home size={32} />
              </div>
              <h3 className="text-xl font-extrabold text-[#00030a] mb-2">لا توجد اية عقارات الان..</h3>
              <p className="text-stone-500 text-sm max-w-md leading-relaxed mb-6">
                {properties.length === 0 
                  ? 'سيتم إدراج العروض والمخططات السكنية المعتمدة فور صدور التراخيص العقارية من قبل المعلنين والوسطاء.'
                  : 'قم بتغيير كلمات البحث أو توسيع حدود الميزانية والمساحة لإظهار عروض عقارية أخرى في أحياء الرمال والبيان.'}
              </p>
              {properties.length > 0 && (
                <button
                  onClick={handleResetFilters}
                  className="bg-primary text-white px-6 py-2.5 hover:bg-stone-900 transition-all text-xs font-bold shadow-md"
                >
                  إعادة ضبط خيارات التصفية
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
