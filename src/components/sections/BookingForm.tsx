'use client';

import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  MapPin,
  Home,
  Building2,
  Calendar,
  Clock,
  Info,
} from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { TEMPLE_DATA } from '@/lib/templeData';
import { DEFAULT_SERVICES } from '@/lib/defaultSeed';

interface ServiceOption {
  slug: string;
  titleHi: string;
  titleEn: string;
  category?: string;
}

interface AvailabilitySlotInfo {
  date: string;
  status: 'available' | 'unavailable' | 'booked';
  allowHomeVisit: boolean;
  timeSlots: { label: string; isBooked: boolean }[];
}

interface BookingFormProps {
  initialServiceId?: string;
  initialLocationType?: 'temple' | 'home' | 'other';
  onSuccess?: () => void;
  isModal?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialServiceId,
  initialLocationType = 'temple',
  onSuccess,
  isModal = false,
}) => {
  const { t } = useLanguage();

  const [services, setServices] = useState<ServiceOption[]>(
    DEFAULT_SERVICES.map((s) => ({
      slug: s.slug,
      titleHi: s.titleHi,
      titleEn: s.titleEn,
      category: s.category,
    }))
  );
  const [whatsappNum, setWhatsappNum] = useState(TEMPLE_DATA.whatsappNumber);
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, AvailabilitySlotInfo>>({});

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsappNumber: '',
    email: '',
    gotra: '',
    serviceType: initialServiceId || DEFAULT_SERVICES[0].slug,
    locationType: initialLocationType as 'temple' | 'home' | 'other',
    fullAddress: '',
    city: '',
    state: '',
    pinCode: '',
    preferredDate: '',
    preferredTime: '',
    devoteesCount: 1,
    sankalpRequirement: '',
    specialSankalp: '',
    message: '',
    website: '', // honeypot
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmittedData, setLastSubmittedData] = useState<{
    referenceId: string;
    name: string;
    phone: string;
    city: string;
    locationType: 'temple' | 'home' | 'other';
    serviceName: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/services')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.services) && d.services.length > 0) {
          setServices(d.services);
          if (!initialServiceId) {
            setFormData((prev) => ({ ...prev, serviceType: d.services[0].slug }));
          }
        }
      })
      .catch(() => { });

    fetch('/api/config')
      .then((r) => r.json())
      .then((d) => {
        if (d?.config) {
          const num = d.config.panditWhatsapp || d.config.whatsapp;
          if (num) setWhatsappNum(String(num).replace(/[^0-9]/g, ''));
        }
      })
      .catch(() => { });

    fetch('/api/availability')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.slots)) {
          const map: Record<string, AvailabilitySlotInfo> = {};
          d.slots.forEach((s: AvailabilitySlotInfo) => {
            map[s.date] = s;
          });
          setAvailabilityMap(map);
        }
      })
      .catch(() => { });
  }, [initialServiceId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedDateSlot = formData.preferredDate
    ? availabilityMap[formData.preferredDate]
    : undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim()) {
      setErrorMsg(t('कृपया अपना पूरा नाम दर्ज करें।', 'Please enter your full name.'));
      return;
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      setErrorMsg(
        t(
          'कृपया कम से कम 10 अंकों का वैध मोबाइल नंबर दर्ज करें।',
          'Please enter a valid 10-digit mobile number.'
        )
      );
      return;
    }
    if (!formData.preferredDate) {
      setErrorMsg(
        t('कृपया पूजा हेतु अपनी इच्छुक तिथि चुनें।', 'Please select your preferred ritual date.')
      );
      return;
    }
    if (
      (formData.locationType === 'home' || formData.locationType === 'other') &&
      (!formData.fullAddress.trim() ||
        !formData.city.trim() ||
        !formData.state.trim() ||
        !formData.pinCode.trim())
    ) {
      setErrorMsg(
        t(
          'घर या अन्य स्थान पर पूजा के लिए पूरा पता, शहर, राज्य और पिन कोड दर्ज करें।',
          'For home or other location rituals, please provide full address, city, state, and PIN code.'
        )
      );
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        city: formData.locationType === 'temple' ? formData.city || 'Nalkheda' : formData.city,
        state:
          formData.locationType === 'temple'
            ? formData.state || 'Madhya Pradesh'
            : formData.state,
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ||
          t('कुछ समस्या हुई है। कृपया दोबारा प्रयास करें।', 'Something went wrong. Please try again.')
        );
      }

      const selectedService = services.find((s) => s.slug === formData.serviceType);
      const serviceName = selectedService ? selectedService.titleHi : formData.serviceType;

      setLastSubmittedData({
        referenceId: data.referenceId || String(data.enquiryId),
        name: formData.name,
        phone: formData.phone,
        city: formData.locationType === 'temple' ? 'नलखेड़ा मंदिर' : formData.city,
        locationType: formData.locationType,
        serviceName,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
      });

      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error submitting form';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  if (success && lastSubmittedData) {
    const locationLabel =
      lastSubmittedData.locationType === 'temple'
        ? 'माँ बगलामुखी मंदिर, नलखेड़ा'
        : lastSubmittedData.locationType === 'home'
          ? `भक्त का घर (${lastSubmittedData.city})`
          : `अन्य स्थान (${lastSubmittedData.city})`;

    const whatsappText =
      lastSubmittedData.locationType === 'temple'
        ? `जय माँ बगलामुखी। मैंने वेबसाइट पर पूजा/हवन enquiry भेजी है:\n• संदर्भ क्रमांक (Ref ID): ${lastSubmittedData.referenceId}\n• नाम: ${lastSubmittedData.name}\n• मोबाइल: ${lastSubmittedData.phone}\n• सेवा: ${lastSubmittedData.serviceName}\n• स्थान: ${locationLabel}\n• इच्छुक तिथि: ${lastSubmittedData.preferredDate}${lastSubmittedData.preferredTime ? ` (${lastSubmittedData.preferredTime})` : ''
        }\nकृपया उपलब्धता और आगे की प्रक्रिया बताएं। 🙏`
        : `जय माँ बगलामुखी। मुझे अपने घर/निर्धारित स्थान पर माँ बगलामुखी पूजा/हवन करवाना है। मेरा शहर और पता booking enquiry (${lastSubmittedData.referenceId}) में दिया गया है।\n• नाम: ${lastSubmittedData.name}\n• सेवा: ${lastSubmittedData.serviceName}\n• इच्छुक तिथि: ${lastSubmittedData.preferredDate}\nकृपया उपलब्धता और प्रक्रिया बताएं। 🙏`;

    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(whatsappText)}`;

    return (
      <div className="p-6 sm:p-8 text-center bg-temple-maroon/90 rounded-3xl border-2 border-pitambara-400 shadow-divine-md animate-fadeIn space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-pitambara-100">
            {t('आपकी Booking Enquiry सफलतापूर्वक दर्ज हो गई है 🙏', 'Booking Enquiry Submitted Successfully 🙏')}
          </h3>
          <div className="inline-block mt-3 px-4 py-1.5 rounded-full bg-temple-darkBg border border-pitambara-400/60 text-xs sm:text-sm font-mono font-bold text-pitambara-300">
            {t('संदर्भ क्रमांक (Reference ID):', 'Reference ID:')} {lastSubmittedData.referenceId}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-black/30 border border-pitambara-500/25 text-xs text-pitambara-200/90 max-w-lg mx-auto leading-relaxed text-left space-y-1.5">
          <p className="font-semibold text-pitambara-300">
            {t('महत्वपूर्ण सूचना (Status: New Enquiry):', 'Important Notice (Status: New Enquiry):')}
          </p>
          <p>
            {t(
              'आपकी बुकिंग अभी स्वतः पुष्ट (Auto-Confirmed) नहीं हुई है। पंडित अविनाश बैरागी जी उपलब्धता, तिथि, पूजा विधि, स्थान एवं यात्रा व्यवस्था की समीक्षा कर आपसे शीघ्र संपर्क करेंगे।',
              'Your booking is NOT auto-confirmed yet. Pandit Avinash Bairagi will review availability, date, ritual scope, and location details before confirming your booking.'
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md flex items-center justify-center space-x-2 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t('WhatsApp पर तुरंत जानकारी भेजें', 'Send Details on WhatsApp')}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSuccess(false);
              setFormData((prev) => ({
                ...prev,
                name: '',
                phone: '',
                whatsappNumber: '',
                email: '',
                gotra: '',
                fullAddress: '',
                city: '',
                state: '',
                pinCode: '',
                preferredDate: '',
                preferredTime: '',
                devoteesCount: 1,
                sankalpRequirement: '',
                specialSankalp: '',
                message: '',
              }));
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-full text-xs font-serif text-pitambara-300 hover:text-pitambara-100 border border-pitambara-400/40"
          >
            {t('एक और Enquiry भेजें', 'Submit Another Enquiry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-5 ${isModal
        ? ''
        : 'p-6 sm:p-8 rounded-3xl bg-temple-maroon/75 border border-pitambara-500/40 shadow-sanctum'
        }`}
    >
      {/* Hidden Honeypot Anti-spam */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="text-center pb-2 border-b border-pitambara-500/20">
        <span className="text-[11px] font-bold tracking-widest text-pitambara-400 uppercase">
          ॥ जय माँ बगलामुखी • ऑनलाइन बुकिंग Enquiry ॥
        </span>
        <h3 className="text-lg sm:text-2xl font-serif font-bold text-pitambara-100 mt-1">
          {t('हवन, पूजन एवं अनुष्ठान बुकिंग फॉर्म', 'Havan, Pujan & Anushthan Booking Enquiry')}
        </h3>
        <p className="text-[11px] sm:text-xs text-pitambara-200/75 mt-1">
          {t(
            'नलखेड़ा मंदिर अथवा अपने घर पर पूजा हेतु enquiry भेजें। सभी सेवाएँ पंडित जी की उपलब्धता एवं पुष्टि के अनुसार तय होंगी।',
            'Submit an enquiry for Nalkheda Temple or Home Visit rituals. All services are scheduled subject to Pandit Ji’s availability and confirmation.'
          )}
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 1: Select Religious Service */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-pitambara-300 uppercase tracking-wide">
          {t('चरण 1: धार्मिक सेवा चुनें *', 'Step 1: Select Religious Service *')}
        </label>
        <select
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/40 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {t(s.titleHi, s.titleEn)}
            </option>
          ))}
        </select>
      </div>

      {/* STEP 2: Select Puja Location */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold text-pitambara-300 uppercase tracking-wide">
          {t('चरण 2: पूजा स्थान चुनें *', 'Step 2: Select Puja Location *')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              id: 'temple' as const,
              icon: <Building2 className="w-4 h-4" />,
              labelHi: 'माँ बगलामुखी मंदिर, नलखेड़ा',
              labelEn: 'Maa Baglamukhi Temple, Nalkheda',
            },
            {
              id: 'home' as const,
              icon: <Home className="w-4 h-4" />,
              labelHi: 'भक्त का अपना घर',
              labelEn: 'Devotee’s Own Home',
            },
            {
              id: 'other' as const,
              icon: <MapPin className="w-4 h-4" />,
              labelHi: 'अन्य स्थान',
              labelEn: 'Other Location',
            },
          ].map((opt) => {
            const active = formData.locationType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFormData({ ...formData, locationType: opt.id })}
                className={`p-3 rounded-xl border text-left transition-all flex items-center space-x-2.5 ${active
                  ? 'bg-pitambara-500/20 border-pitambara-400 text-pitambara-100 shadow-divine-sm'
                  : 'bg-temple-darkBg/70 border-pitambara-500/25 text-pitambara-200/80 hover:border-pitambara-400/50'
                  }`}
              >
                <span className={active ? 'text-pitambara-300' : 'text-pitambara-500'}>
                  {opt.icon}
                </span>
                <span className="text-xs font-semibold leading-snug">
                  {t(opt.labelHi, opt.labelEn)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 3: Dynamic Location & Schedule Details */}
      <div className="p-4 rounded-2xl bg-temple-darkBg/60 border border-pitambara-500/25 space-y-3.5">
        <div className="text-xs font-bold text-pitambara-300 flex items-center space-x-1.5">
          <Calendar className="w-3.5 h-3.5 text-pitambara-400" />
          <span>
            {t(
              'चरण 3: स्थान एवं तिथि विवरण',
              'Step 3: Location & Preferred Schedule'
            )}
          </span>
        </div>

        {formData.locationType === 'temple' ? (
          <div className="p-3 rounded-xl bg-temple-maroon/60 border border-pitambara-500/20 text-xs text-pitambara-200 flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-pitambara-300 block">
                {t('चयनित स्थान: माँ बगलामुखी माता मंदिर, नलखेड़ा', 'Selected Location: Maa Baglamukhi Mata Temple, Nalkheda')}
              </strong>
              <span className="text-[11px] text-pitambara-200/75">
                {t(
                  'लखुंदर नदी तट, नलखेड़ा, जिला आगर मालवा (म.प्र.) - 465445',
                  'Lakhundar Riverbank, Nalkheda, Agar Malwa (M.P.) - 465445'
                )}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-[11px] text-amber-200/90 flex items-start space-x-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                {t(
                  'होम विजिट एवं अन्य शहर की सेवाएँ पंडित जी की उपलब्धता, यात्रा दूरी व स्वीकृति पर निर्भर हैं।',
                  'Home visit and outstation rituals are strictly subject to Pandit Ji’s availability, travel schedule, and approval.'
                )}
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                {t('पूरा पता (मकान नं., गली, मोहल्ला/कॉलोनी) *', 'Full Address *')}
              </label>
              <input
                type="text"
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                placeholder={t('पूरा पता लिखें...', 'House no., street, locality...')}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                  {t('शहर *', 'City *')}
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder={t('उदा. इंदौर', 'e.g. Indore')}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                  {t('राज्य *', 'State *')}
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder={t('उदा. मध्य प्रदेश', 'e.g. Madhya Pradesh')}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                  {t('पिन कोड *', 'PIN Code *')}
                </label>
                <input
                  type="text"
                  name="pinCode"
                  value={formData.pinCode}
                  onChange={handleChange}
                  placeholder="452001"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                />
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-pitambara-200 mb-1">
              {t('इच्छुक तिथि *', 'Preferred Date *')}
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-pitambara-200 mb-1">
              {t('इच्छुक समय', 'Preferred Time')}
            </label>
            <input
              type="text"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              placeholder={t('उदा. प्रातः 08:00 बजे', 'e.g. 08:00 AM')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-pitambara-200 mb-1">
              {t('प्रतिभागियों की संख्या', 'Participants')}
            </label>
            <input
              type="number"
              name="devoteesCount"
              min={1}
              max={500}
              value={formData.devoteesCount}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
            />
          </div>
        </div>

        {/* Admin-configured availability display if present for selected date */}
        {selectedDateSlot && (
          <div className="p-3 rounded-xl bg-temple-maroon/70 border border-pitambara-500/30 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-pitambara-300 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{t('पंडित जी कैलेंडर स्थिति:', 'Configured Calendar Status:')}</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${selectedDateSlot.status === 'available'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-red-500/20 text-red-300'
                  }`}
              >
                {selectedDateSlot.status === 'available'
                  ? t('उपलब्ध (Available)', 'Available')
                  : t('अनुपलब्ध / व्यस्त (Unavailable)', 'Unavailable / Booked')}
              </span>
            </div>

            {selectedDateSlot.timeSlots && selectedDateSlot.timeSlots.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedDateSlot.timeSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={slot.isBooked}
                    onClick={() => setFormData({ ...formData, preferredTime: slot.label })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] border transition-all ${slot.isBooked
                      ? 'bg-red-950/40 border-red-500/30 text-red-300/60 line-through cursor-not-allowed'
                      : formData.preferredTime === slot.label
                        ? 'bg-pitambara-400 text-temple-maroon border-pitambara-200 font-bold'
                        : 'bg-black/30 border-pitambara-500/30 text-pitambara-200 hover:border-pitambara-400'
                      }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* STEP 4: Devotee Contact & Sankalp Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('भक्त / यजमान का पूरा नाम *', 'Devotee Full Name *')}
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t('उदा. राहुल शर्मा', 'e.g. Rahul Sharma')}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('मोबाइल नंबर *', 'Mobile Number *')}
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder={t('10 अंकों का मोबाइल नंबर', '10-digit mobile number')}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('WhatsApp नंबर (वैकल्पिक)', 'WhatsApp Number (Optional)')}
          </label>
          <input
            type="tel"
            name="whatsappNumber"
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder={t('यदि अलग हो तो दर्ज करें', 'If different from mobile')}
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('ईमेल (वैकल्पिक)', 'Email (Optional)')}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>

        {formData.locationType === 'temple' && (
          <div>
            <label className="block text-xs font-semibold text-pitambara-200 mb-1">
              {t('आपका शहर (वैकल्पिक)', 'Your City (Optional)')}
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder={t('उदा. उज्जैन, म.प्र.', 'e.g. Ujjain, MP')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('गोत्र (वैकल्पिक)', 'Gotra (Optional)')}
          </label>
          <input
            type="text"
            name="gotra"
            value={formData.gotra}
            onChange={handleChange}
            placeholder={t('उदा. कश्यप / भारद्वाज', 'e.g. Kashyap / Bhardwaj')}
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('विशेष संकल्प (वैकल्पिक)', 'Special Sankalp (Optional)')}
          </label>
          <textarea
            name="specialSankalp"
            rows={2}
            value={formData.specialSankalp}
            onChange={handleChange}
            placeholder={t('संकल्प हेतु नाम / पारिवारिक विवरण...', 'Names or family details for Sankalp...')}
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-pitambara-200 mb-1">
            {t('अतिरिक्त आवश्यकता / संदेश (वैकल्पिक)', 'Additional Requirements (Optional)')}
          </label>
          <textarea
            name="sankalpRequirement"
            rows={2}
            value={formData.sankalpRequirement}
            onChange={handleChange}
            placeholder={t('सामग्री, समय या यात्रा संबंधी प्रश्न...', 'Questions on samagri, timing, or travel...')}
            className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/95 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
          />
        </div>
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-full font-serif font-bold text-xs sm:text-sm tracking-wide text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:from-pitambara-200 hover:to-pitambara-400 shadow-divine-md transition-all flex items-center justify-center space-x-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t('Enquiry भेजी जा रही है...', 'Submitting Enquiry...')}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>{t('बुकिंग Enquiry सबमिट करें', 'Submit Booking Enquiry')}</span>
            </>
          )}
        </button>
        <p className="text-[11px] text-center text-pitambara-200/70 mt-2">
          {t(
            'नोट: Enquiry भेजने के बाद पंडित जी आपसे फोन/WhatsApp पर संपर्क कर उपलब्धता एवं अंतिम शुल्क निश्चित करेंगे।',
            'Note: After enquiry submission, Pandit Ji will contact you to confirm availability and final dakshina.'
          )}
        </p>
      </div>
    </form>
  );
};
