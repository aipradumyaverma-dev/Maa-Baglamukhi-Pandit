'use client';

import React, { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  const [cfg, setCfg] = useState({
    phone: TEMPLE_DATA.phone,
    whatsapp: TEMPLE_DATA.whatsappNumber,
    email: TEMPLE_DATA.email,
  });

  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          setCfg({
            phone: data.config.panditPhone || data.config.phone || TEMPLE_DATA.phone,
            whatsapp: String(
              data.config.panditWhatsapp || data.config.whatsapp || TEMPLE_DATA.whatsappNumber
            ).replace(/[^0-9]/g, ''),
            email: data.config.panditEmail || data.config.email || TEMPLE_DATA.email,
          });
        }
      })
      .catch(() => { });
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMsg(t('कृपया नाम, फोन नंबर एवं संदेश अवश्य दर्ज करें।', 'Please fill name, phone, and message.'));
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit contact');

      setSuccess(true);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '', website: '' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(
    'जय माँ बगलामुखी। मुझे नलखेड़ा मंदिर दर्शन एवं पूजा/हवन सेवा संबंधी जानकारी चाहिए।'
  )}`;

  return (
    <section className="py-20 bg-gradient-to-b from-temple-sanctum via-temple-darkBg to-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('मंदिर संपर्क सूत्र', 'Temple Helpdesk & Contact')}
          title={t('मंदिर प्रबंधन एवं सेवा संपर्क', 'Temple Management & Devotee Desk')}
          subtitle={t(
            'दर्शन, पूजा व्यवस्था, धर्मशाला एवं विशेष अनुष्ठान संबंधी किसी भी जिज्ञासा हेतु मंदिर कार्यालय से संपर्क करें।',
            'Connect with the temple office for darshan queries, havan arrangements, and accommodation.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 shadow-sanctum space-y-5">
              <h3 className="text-lg font-serif font-bold text-pitambara-100">
                {t('कार्यालय संपर्क विवरण', 'Temple Office Coordinates')}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-pitambara-200/90">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-pitambara-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-pitambara-300 block">{t('मंदिर का पता:', 'Temple Address:')}</span>
                    <span>{t(TEMPLE_DATA.locationHi, TEMPLE_DATA.locationEn)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-pitambara-400 shrink-0" />
                  <div>
                    <span className="font-semibold text-pitambara-300 block">{t('हेल्पलाइन फोन:', 'Helpline Phone:')}</span>
                    <a href={`tel:${cfg.phone}`} className="hover:text-pitambara-300">
                      {cfg.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-semibold text-pitambara-300 block">{t('आधिकारिक WhatsApp:', 'Official WhatsApp:')}</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">
                      +{cfg.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-pitambara-400 shrink-0" />
                  <div>
                    <span className="font-semibold text-pitambara-300 block">{t('आधिकारिक ईमेल:', 'Official Email:')}</span>
                    <a href={`mailto:${cfg.email}`} className="hover:text-pitambara-300">
                      {cfg.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-pitambara-500/20">
                <span className="text-[11px] text-pitambara-300 font-serif italic">
                  {t(
                    'कार्यालय समय: प्रातः 08:00 बजे से रात्रि 09:00 बजे तक।',
                    'Office Inquiry Hours: 08:00 AM to 09:00 PM.'
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 shadow-sanctum">
              {success ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-serif font-bold text-pitambara-100">
                    {t('संदेश सफलतापूर्वक प्राप्त हुआ!', 'Message Sent Successfully!')}
                  </h4>
                  <p className="text-xs text-pitambara-200/80 max-w-sm mx-auto">
                    {t(
                      'धन्यवाद 🙏 आपका संदेश प्राप्त हो गया है। मंदिर कार्यालय टीम शीघ्र ही संपर्क करेगी।',
                      'Thank you. Your message has reached the temple office. We will reply promptly.'
                    )}
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 px-5 py-2 rounded-full text-xs font-serif text-pitambara-300 border border-pitambara-400/40"
                  >
                    {t('नया संदेश भेजें', 'Send Another Message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-pitambara-100 mb-2">
                    {t('मंदिर कार्यालय को संदेश भेजें', 'Send a Query to Temple Office')}
                  </h3>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                        {t('आपका नाम *', 'Your Name *')}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/90 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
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
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/90 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                        {t('ईमेल (वैकल्पिक)', 'Email (Optional)')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/90 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                        {t('विषय *', 'Subject *')}
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t('उदा. दर्शन, धर्मशाला व्यवस्था आदि', 'e.g. Darshan, accommodation')}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/90 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                      {t('संदेश / विवरण *', 'Your Message *')}
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder={t('कृपया अपना संदेश यहाँ लिखें...', 'Write your message here...')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-temple-darkBg/90 border border-pitambara-500/30 text-pitambara-100 text-xs sm:text-sm focus:outline-none focus:border-pitambara-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-full font-serif font-bold text-xs sm:text-sm uppercase tracking-wider text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-temple-maroon" />
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-temple-maroon" />
                        <span>{t('संदेश भेजें', 'Send Message')}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
