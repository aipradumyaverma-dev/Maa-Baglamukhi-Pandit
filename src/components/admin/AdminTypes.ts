export interface AdminEnquiry {
  _id: string;
  referenceId?: string;
  name: string;
  phone: string;
  whatsappNumber?: string;
  email?: string;
  city: string;
  state?: string;
  fullAddress?: string;
  pinCode?: string;
  gotra?: string;
  serviceType: string;
  serviceName?: string;
  locationType?: 'temple' | 'home' | 'other';
  preferredDate: string;
  preferredTime?: string;
  devoteesCount: number;
  sankalpRequirement?: string;
  specialSankalp?: string;
  message?: string;
  status:
    | 'New Enquiry'
    | 'Contacted'
    | 'Pending Confirmation'
    | 'Confirmed'
    | 'Completed'
    | 'Cancelled'
    | 'New';
  homeVisitApproval?: 'Not Applicable' | 'Pending' | 'Approved' | 'Rejected';
  pricingQuote?: {
    serviceCharge: number;
    travelCharge: number;
    materialCharge: number;
    additionalCharge: number;
    totalQuoted: number;
    advanceAmount: number;
    quoteNote: string;
    approved: boolean;
  };
  locationNotes?: string;
  notes?: string;
  createdAt: string;
}

export interface AdminService {
  _id: string;
  slug: string;
  category: 'baglamukhi' | 'other';
  isSpecialAnushthan?: boolean;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  significanceHi: string;
  significanceEn: string;
  purposeHi?: string;
  purposeEn?: string;
  processStepsHi?: string[];
  processStepsEn?: string[];
  durationHi: string;
  durationEn: string;
  samagriHi: string;
  samagriEn: string;
  preparationHi?: string;
  preparationEn?: string;
  locations: ('temple' | 'home' | 'other')[];
  pricing: {
    showPrice: boolean;
    pricingType: 'contact' | 'fixed' | 'starting';
    basePrice: number;
    startingPrice: number;
    materialCharges: number;
    travelChargesNote: string;
    advanceRequired: boolean;
    advanceNoteHi: string;
    advanceNoteEn: string;
    customQuotationNoteHi: string;
    customQuotationNoteEn: string;
  };
  badgeHi: string;
  badgeEn: string;
  image: string;
  isVisible: boolean;
  displayOrder: number;
}

export interface AdminAvailabilitySlot {
  _id?: string;
  date: string;
  status: 'available' | 'unavailable' | 'booked';
  allowHomeVisit: boolean;
  timeSlots: { label: string; isBooked: boolean; bookingRef?: string }[];
  note: string;
}

export interface AdminGalleryItem {
  _id: string;
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
  category: string;
  mediaType: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  isAuthenticPhoto: boolean;
  isVisible: boolean;
  displayOrder: number;
}

export interface AdminFAQ {
  _id: string;
  category: string;
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
  isApproved: boolean;
  displayOrder: number;
}

export interface AdminTestimonial {
  _id: string;
  devoteeName: string;
  city: string;
  serviceName?: string;
  feedbackHi: string;
  feedbackEn?: string;
  photoUrl?: string;
  isApproved: boolean;
  displayOrder: number;
}

export interface AdminArticle {
  _id: string;
  slug: string;
  titleHi: string;
  titleEn: string;
  excerptHi: string;
  excerptEn: string;
  contentHi: string;
  contentEn: string;
  image: string;
  relatedServiceSlugs: string[];
  tags: string[];
  status: 'draft' | 'published';
  seoTitle?: string;
  seoDescription?: string;
  displayOrder: number;
}

export interface AdminContact {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  createdAt: string;
}
