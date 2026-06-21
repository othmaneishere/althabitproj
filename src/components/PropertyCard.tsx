import { Property } from '../types';
import { Square, Bed, Bath, ArrowLeft, Image } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

export default function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  // Let's guarantee the card is absolutely sharp-cornered (rounded-none) per "The Solid" design systemguideline
  return (
    <div 
      onClick={() => onViewDetails(property)}
      className="bg-white border border-stone-200 overflow-hidden group hover:shadow-xl transition-all duration-350 cursor-pointer flex flex-col h-full relative"
    >
      {/* Property Image & Badges */}
      <div className="relative h-64 w-full overflow-hidden bg-stone-100 flex-shrink-0 flex items-center justify-center">
        {property.imageUrl ? (
          <img
            src={property.imageUrl}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-stone-50 flex flex-col items-center justify-center p-6 text-center select-none border-b border-stone-100">
            <Image size={32} className="text-stone-300 mb-2 stroke-[1.25]" />
            <span className="text-xs font-bold text-stone-400 block">بانتظار رفع الصور للمخطط</span>
            <span className="text-[10px] text-stone-400 mt-0.5 block">لم ترفق وسائط مرئية بعد لهذا العرض</span>
          </div>
        )}
        
        {/* Type Badge: Top-Right (RTL aligned) */}
        <div className="absolute top-4 right-4 bg-primary text-white font-bold text-xs uppercase px-3 py-1.5 shadow-md">
          {property.type}
        </div>

        {/* Neighborhood Badge: Top-Left (RTL aligned) */}
        <div className="absolute top-4 left-4 bg-[#775a19] text-[#ffdea5] font-bold text-xs px-3 py-1.5 shadow-md">
          {property.neighborhood}
        </div>

        {/* Premium Indicator */}
        {property.isPremium && (
          <div className="absolute bottom-4 right-4 bg-[#ffdea5] text-[#261900] font-sans font-extrabold text-[10px] px-2 py-1 shadow-sm uppercase tracking-wide">
            خيار حصري مميز
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-6 flex flex-col flex-grow text-right">
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3 className="text-lg font-bold text-[#00030a] line-clamp-1 group-hover:text-[#775a19] transition-colors leading-snug">
            {property.title}
          </h3>
        </div>

        <div className="text-base font-black text-[#775a19] mb-4">
          {property.priceFormatted}
        </div>

        <p className="text-sm text-stone-500 leading-relaxed font-normal text-right line-clamp-2 mb-6">
          {property.description}
        </p>

        {/* Metadata Footer */}
        <div className="mt-auto border-t border-stone-100 pt-4 grid grid-cols-3 gap-2 text-stone-600">
          <div className="flex items-center justify-center gap-1.5 text-xs">
            <Square size={14} className="text-[#775a19] flex-shrink-0" />
            <span>{property.space} م²</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs">
            <Bed size={14} className="text-[#775a19] flex-shrink-0" />
            <span>{property.rooms} غرف</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs">
            <Bath size={14} className="text-[#775a19] flex-shrink-0" />
            <span>{property.bathrooms} دورات</span>
          </div>
        </div>

        {/* Hover Slide overlay action helper */}
        <div className="flex items-center justify-end gap-1 text-xs font-bold text-[#775a19] mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <span>عرض التفاصيل والاتصال</span>
          <ArrowLeft size={12} />
        </div>
      </div>
    </div>
  );
}
