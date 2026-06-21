export interface Property {
  id: string;
  title: string;
  type: 'للبيع' | 'للإيجار';
  neighborhood: 'حي الرمال' | 'حي البيان' | 'شمال الرياض';
  price: number;
  priceFormatted: string;
  description: string;
  space: number;
  rooms: number;
  bathrooms: number;
  features: string[];
  imageUrl: string;
  isPremium?: boolean;
}

export interface BrokerageRequest {
  id: string;
  clientName: string;
  phone: string;
  nationalId: string;
  propertyType: string;
  neighborhood: string;
  message?: string;
  createdAt: string;
}

export interface AdLicenseRequest {
  id: string;
  ownerName: string;
  phone: string;
  propertyIdVal: string;
  marketingType: string;
  licenseNumber?: string;
}
