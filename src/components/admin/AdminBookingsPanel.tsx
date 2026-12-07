'use client';

import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Calendar,
  MapPin,
  User,
  Home,
  Building2,
  Save,
  Trash2,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { AdminEnquiry } from './AdminTypes';

interface Props {
  enquiries: AdminEnquiry[];
  homeVisitOnly?: boolean;
  onRefresh: () => void;
}

const STATUS_OPTIONS = [
  'New Enquiry',
  'Contacted',
  'Pending Confirmation',
  'Confirmed',
  'Completed',
  'Cancelled',
];

export const AdminBookingsPanel: React.FC<Props> = ({
  enquiries,
  homeVisitOnly = false,
  onRefresh,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<string>('');
  const [draftLocNotes, setDraftLocNotes] = useState<string>('');
  const [draftQuote, setDraftQuote] = useState({
    serviceCharge: 0,
    travelCharge: 0,
    materialCharge: 0,
    additionalCharge: 0,
    advanceAmount: 0,
    quoteNote: '',
    approved: false,
  });
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const scoped = homeVisitOnly
    ? enquiries.filter((e) => e.locationType === 'home' || e.locationType === 'other')
    : enquiries;

  const filtered =
    filterStatus === 'All'
      ? scoped
      : scoped.filter((e) => {
        if (filterStatus === 'New Enquiry') {
          return e.status === 'New Enquiry' || e.status === 'New';
        }
        return e.status === filterStatus;
      });

  const startEdit = (enq: AdminEnquiry) => {
    setEditingId(enq._id);
    setDraftNotes(enq.notes || '');
    setDraftLocNotes(enq.locationNotes || '');
    setDraftQuote({
      serviceCharge: enq.pricingQuote?.serviceCharge || 0,
      travelCharge: enq.pricingQuote?.travelCharge || 0,
      materialCharge: enq.pricingQuote?.materialCharge || 0,
      additionalCharge: enq.pricingQuote?.additionalCharge || 0,
      advanceAmount: enq.pricingQuote?.advanceAmount || 0,
      quoteNote: enq.pricingQuote?.quoteNote || '',
      approved: enq.pricingQuote?.approved || false,
    });
  };

  const patchEnquiry = async (id: string, payload: Record<string, unknown>) => {
    setFeedbackMsg('');
    const res = await fetch(`/api/enquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedbackMsg(data.error || 'अपडेट करने में समस्या हुई।');
      return;
    }
    setFeedbackMsg('रिकॉर्ड सफलतापूर्वक अपडेट किया गया।');
    onRefresh();
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm('क्या आप इस enquiry को हटाना चाहते हैं?')) return;
    await fetch(`/api/enquiries/${id}`, { method: 'DELETE' });
    onRefresh();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-serif font-bold text-pitambara-100">
            {homeVisitOnly
              ? 'होम विजिट एवं अन्य शहर बुकिंग प्रबंधन (Home Visit Management)'
              : 'सभी पूजा एवं हवन Enquiries (Booking Management)'}
          </h3>
          <p className="text-xs text-pitambara-200/70">
            {homeVisitOnly
              ? 'घर व अन्य शहरों के अनुरोध की जांच करें, यात्रा शुल्क तय करें और स्वीकृत/अस्वीकृत करें।'
              : 'बुकिंग स्वतः पुष्ट नहीं होती; समीक्षा के बाद स्थिति बदलें व निजी नोट्स जोड़ें।'}
          </p>
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-xl bg-temple-sanctum border border-pitambara-500/40 text-xs text-pitambara-200 focus:outline-none"
        >
          <option value="All">सभी ({scoped.length})</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {feedbackMsg && (
        <div className="p-3 rounded-xl bg-pitambara-500/15 border border-pitambara-400/50 text-xs text-pitambara-200">
          {feedbackMsg}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-12 rounded-3xl bg-temple-sanctum border border-pitambara-500/20 text-xs sm:text-sm text-pitambara-300">
          इस श्रेणी में कोई enquiry उपलब्ध नहीं है।
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((enq) => {
            const formattedDate = new Date(enq.preferredDate).toLocaleDateString('hi-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            const locBadge =
              enq.locationType === 'home'
                ? 'भक्त का घर (Home Visit)'
                : enq.locationType === 'other'
                  ? 'अन्य स्थान (Other City)'
                  : 'मंदिर, नलखेड़ा (Temple)';

            const whatsappTarget = (enq.whatsappNumber || enq.phone).replace(/[^0-9]/g, '');
            const waText = `जय माँ बगलामुखी। ${enq.name} जी, आपकी बुकिंग Enquiry (${enq.referenceId || ''
              }) - ${enq.serviceName || enq.serviceType} के संबंध में पंडित अविनाश बैरागी आपसे संपर्क कर रहे हैं।`;
            const whatsappLink = `https://wa.me/${whatsappTarget}?text=${encodeURIComponent(waText)}`;

            const isEditing = editingId === enq._id;

            return (
              <div
                key={enq._id}
                className="p-5 sm:p-6 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-pitambara-500/15 pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {enq.referenceId && (
                        <span className="px-2 py-0.5 rounded bg-pitambara-500/20 text-pitambara-300 text-[10px] font-mono font-bold">
                          {enq.referenceId}
                        </span>
                      )}
                      <span className="text-xs font-bold font-serif text-pitambara-300">
                        {enq.serviceName || enq.serviceType}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white/5 border border-pitambara-500/25 text-[10px] text-pitambara-200 flex items-center space-x-1">
                        {enq.locationType === 'temple' ? (
                          <Building2 className="w-3 h-3" />
                        ) : (
                          <Home className="w-3 h-3" />
                        )}
                        <span>{locBadge}</span>
                      </span>
                    </div>

                    <h4 className="text-base font-serif font-bold text-pitambara-100 flex items-center space-x-2 mt-1">
                      <User className="w-4 h-4 text-pitambara-400" />
                      <span>{enq.name}</span>
                      {enq.gotra && (
                        <span className="text-xs font-sans text-pitambara-400 font-normal">
                          (गोत्र: {enq.gotra})
                        </span>
                      )}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={enq.status === 'New' ? 'New Enquiry' : enq.status}
                      onChange={(e) => patchEnquiry(enq._id, { status: e.target.value })}
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-temple-darkBg border border-pitambara-400/50 text-pitambara-200"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    {(enq.locationType === 'home' || enq.locationType === 'other') && (
                      <div className="flex items-center space-x-1">
                        <button
                          type="button"
                          onClick={() => patchEnquiry(enq._id, { homeVisitApproval: 'Approved' })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center space-x-1 border ${enq.homeVisitApproval === 'Approved'
                            ? 'bg-emerald-600 text-white border-emerald-400'
                            : 'bg-emerald-950/50 text-emerald-300 border-emerald-500/40'
                            }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>स्वीकृत</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => patchEnquiry(enq._id, { homeVisitApproval: 'Rejected' })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center space-x-1 border ${enq.homeVisitApproval === 'Rejected'
                            ? 'bg-red-700 text-white border-red-400'
                            : 'bg-red-950/50 text-red-300 border-red-500/40'
                            }`}
                        >
                          <XCircle className="w-3 h-3" />
                          <span>अस्वीकृत</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-pitambara-200/90">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                    <a href={`tel:${enq.phone}`} className="hover:text-pitambara-300">
                      {enq.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                    <span>
                      {enq.city}
                      {enq.state ? `, ${enq.state}` : ''}
                      {enq.pinCode ? ` - ${enq.pinCode}` : ''}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                    <span>
                      {formattedDate} {enq.preferredTime ? `(${enq.preferredTime})` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-pitambara-400">प्रतिभागी:</span> {enq.devoteesCount}
                  </div>
                </div>

                {enq.fullAddress && (
                  <div className="p-2.5 rounded-xl bg-black/25 border border-pitambara-500/15 text-xs text-pitambara-200">
                    <strong className="text-pitambara-300">पूरा पता:</strong> {enq.fullAddress}
                  </div>
                )}

                {(enq.specialSankalp || enq.sankalpRequirement) && (
                  <div className="p-2.5 rounded-xl bg-black/25 border border-pitambara-500/15 text-xs text-pitambara-200 space-y-1">
                    {enq.specialSankalp && (
                      <div>
                        <strong className="text-pitambara-300">विशेष संकल्प:</strong>{' '}
                        {enq.specialSankalp}
                      </div>
                    )}
                    {enq.sankalpRequirement && (
                      <div>
                        <strong className="text-pitambara-300">आवश्यकता/संदेश:</strong>{' '}
                        {enq.sankalpRequirement}
                      </div>
                    )}
                  </div>
                )}

                {enq.pricingQuote && enq.pricingQuote.totalQuoted > 0 && (
                  <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 flex flex-wrap gap-4">
                    <span>सेवा शुल्क: ₹{enq.pricingQuote.serviceCharge}</span>
                    <span>यात्रा शुल्क: ₹{enq.pricingQuote.travelCharge}</span>
                    <span>सामग्री: ₹{enq.pricingQuote.materialCharge}</span>
                    <span>अतिरिक्त: ₹{enq.pricingQuote.additionalCharge}</span>
                    <strong>कुल निर्धारित: ₹{enq.pricingQuote.totalQuoted}</strong>
                  </div>
                )}

                {enq.notes && !isEditing && (
                  <div className="text-xs text-amber-200/80 bg-amber-950/30 border border-amber-500/20 p-2.5 rounded-xl">
                    <strong>निजी नोट्स:</strong> {enq.notes}
                  </div>
                )}

                {/* Edit Drawer for Private Notes & Pricing Quotation */}
                {isEditing && (
                  <div className="p-4 rounded-2xl bg-temple-darkBg border border-pitambara-400/40 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-pitambara-300 mb-1">
                          पंडित जी के निजी नोट्स (Private Notes)
                        </label>
                        <textarea
                          rows={2}
                          value={draftNotes}
                          onChange={(e) => setDraftNotes(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-temple-sanctum border border-pitambara-500/30 text-xs text-pitambara-100"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-pitambara-300 mb-1">
                          स्थान / यात्रा संबंधी नोट्स (Location Notes)
                        </label>
                        <textarea
                          rows={2}
                          value={draftLocNotes}
                          onChange={(e) => setDraftLocNotes(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-temple-sanctum border border-pitambara-500/30 text-xs text-pitambara-100"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      <div>
                        <label className="block text-[10px] text-pitambara-400 mb-1">
                          सेवा शुल्क (₹)
                        </label>
                        <input
                          type="number"
                          value={draftQuote.serviceCharge}
                          onChange={(e) =>
                            setDraftQuote({ ...draftQuote, serviceCharge: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-pitambara-400 mb-1">
                          यात्रा शुल्क (₹)
                        </label>
                        <input
                          type="number"
                          value={draftQuote.travelCharge}
                          onChange={(e) =>
                            setDraftQuote({ ...draftQuote, travelCharge: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-pitambara-400 mb-1">
                          सामग्री शुल्क (₹)
                        </label>
                        <input
                          type="number"
                          value={draftQuote.materialCharge}
                          onChange={(e) =>
                            setDraftQuote({
                              ...draftQuote,
                              materialCharge: Number(e.target.value),
                            })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-pitambara-400 mb-1">
                          अतिरिक्त (₹)
                        </label>
                        <input
                          type="number"
                          value={draftQuote.additionalCharge}
                          onChange={(e) =>
                            setDraftQuote({
                              ...draftQuote,
                              additionalCharge: Number(e.target.value),
                            })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-pitambara-400 mb-1">
                          अग्रिम राशि (₹)
                        </label>
                        <input
                          type="number"
                          value={draftQuote.advanceAmount}
                          onChange={(e) =>
                            setDraftQuote({ ...draftQuote, advanceAmount: Number(e.target.value) })
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center space-x-2 text-xs text-pitambara-200">
                        <input
                          type="checkbox"
                          checked={draftQuote.approved}
                          onChange={(e) =>
                            setDraftQuote({ ...draftQuote, approved: e.target.checked })
                          }
                        />
                        <span>शुल्क विवरण स्वीकृत (Approved Quotation)</span>
                      </label>

                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-lg text-xs border border-pitambara-500/30 text-pitambara-300"
                        >
                          रद्द करें
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await patchEnquiry(enq._id, {
                              notes: draftNotes,
                              locationNotes: draftLocNotes,
                              pricingQuote: draftQuote,
                            });
                            setEditingId(null);
                          }}
                          className="px-4 py-1.5 rounded-lg text-xs font-bold bg-pitambara-400 text-temple-maroon flex items-center space-x-1"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>सहेजें</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-[10px] text-pitambara-400/70">
                    प्राप्त: {new Date(enq.createdAt).toLocaleString('hi-IN')}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(enq))}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/15 text-pitambara-200 border border-pitambara-500/30"
                    >
                      {isEditing ? 'बंद करें' : 'नोट्स / शुल्क जोड़ें'}
                    </button>

                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center space-x-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={`tel:${enq.phone}`}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-pitambara-400 hover:bg-pitambara-300 text-temple-maroon flex items-center space-x-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>कॉल</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => deleteEnquiry(enq._id)}
                      className="p-1.5 rounded-full text-red-400 hover:bg-red-950/60"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
