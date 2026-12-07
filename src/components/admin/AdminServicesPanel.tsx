'use client';

import React, { useState } from 'react';
import { Plus, Eye, EyeOff, Trash2, Save, Edit3 } from 'lucide-react';
import { AdminService } from './AdminTypes';

interface Props {
  services: AdminService[];
  mode: 'services' | 'pricing';
  onRefresh: () => void;
}

export const AdminServicesPanel: React.FC<Props> = ({ services, mode, onRefresh }) => {
  const [editing, setEditing] = useState<Partial<AdminService> | null>(null);
  const [creating, setCreating] = useState(false);
  const [msg, setMsg] = useState('');

  const [newForm, setNewForm] = useState({
    titleHi: '',
    titleEn: '',
    slug: '',
    category: 'baglamukhi' as 'baglamukhi' | 'other',
    isSpecialAnushthan: false,
    subtitleHi: '',
    subtitleEn: '',
    descriptionHi: '',
    descriptionEn: '',
    durationHi: 'लगभग 2 घंटे',
    durationEn: 'Approx. 2 Hours',
    samagriHi: '',
    samagriEn: '',
    badgeHi: 'धार्मिक सेवा',
    badgeEn: 'Sacred Service',
    image: '/images/havan.png',
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newForm),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || 'सेवा जोड़ने में त्रुटि');
      return;
    }
    setCreating(false);
    setNewForm({
      titleHi: '',
      titleEn: '',
      slug: '',
      category: 'baglamukhi',
      isSpecialAnushthan: false,
      subtitleHi: '',
      subtitleEn: '',
      descriptionHi: '',
      descriptionEn: '',
      durationHi: 'लगभग 2 घंटे',
      durationEn: 'Approx. 2 Hours',
      samagriHi: '',
      samagriEn: '',
      badgeHi: 'धार्मिक सेवा',
      badgeEn: 'Sacred Service',
      image: '/images/havan.png',
    });
    setMsg('नई पूजा सेवा जोड़ी गई।');
    onRefresh();
  };

  const handleUpdate = async (id: string, payload: Partial<AdminService>) => {
    setMsg('');
    const res = await fetch(`/api/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setMsg('सेवा सफलतापूर्वक अपडेट हो गई।');
      setEditing(null);
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('क्या आप इस सेवा को हटाना चाहते हैं?')) return;
    await fetch(`/api/services/${id}`, { method: 'DELETE' });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-serif font-bold text-pitambara-100">
            {mode === 'pricing'
              ? 'सेवा शुल्क एवं दक्षिणा प्रबंधन (Pricing Management)'
              : 'पूजा एवं हवन सेवा प्रबंधन (Puja & Havan Services)'}
          </h3>
          <p className="text-xs text-pitambara-200/70">
            {mode === 'pricing'
              ? 'केवल अनुमोदित मूल्य ही सार्वजनिक वेबसाइट पर दिखाएं; अन्यथा "Contact for Price" चुनें।'
              : 'पंडित जी द्वारा प्रदान की जाने वाली सेवाएं जोड़ें, संपादित करें, छिपाएं या हटाएं।'}
          </p>
        </div>

        {mode === 'services' && (
          <button
            type="button"
            onClick={() => setCreating(!creating)}
            className="px-4 py-2 rounded-full text-xs font-serif font-bold bg-pitambara-400 text-temple-maroon flex items-center space-x-1.5 self-start"
          >
            <Plus className="w-4 h-4" />
            <span>{creating ? 'फॉर्म बंद करें' : 'नई सेवा जोड़ें'}</span>
          </button>
        )}
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200">
          {msg}
        </div>
      )}

      {creating && (
        <form
          onSubmit={handleCreate}
          className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-400/50 space-y-3"
        >
          <h4 className="text-sm font-serif font-bold text-pitambara-200">नई धार्मिक सेवा जोड़ें</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="सेवा नाम (हिन्दी) *"
              value={newForm.titleHi}
              onChange={(e) => setNewForm({ ...newForm, titleHi: e.target.value })}
              required
              className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
            />
            <input
              type="text"
              placeholder="Service Name (English) *"
              value={newForm.titleEn}
              onChange={(e) => setNewForm({ ...newForm, titleEn: e.target.value })}
              required
              className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
            />
            <select
              value={newForm.category}
              onChange={(e) =>
                setNewForm({ ...newForm, category: e.target.value as 'baglamukhi' | 'other' })
              }
              className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
            >
              <option value="baglamukhi">माँ बगलामुखी सेवा</option>
              <option value="other">अन्य धार्मिक सेवा</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={2}
              placeholder="विवरण (हिन्दी) *"
              value={newForm.descriptionHi}
              onChange={(e) => setNewForm({ ...newForm, descriptionHi: e.target.value })}
              required
              className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Description (English) *"
              value={newForm.descriptionEn}
              onChange={(e) => setNewForm({ ...newForm, descriptionEn: e.target.value })}
              required
              className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center space-x-2 text-xs text-pitambara-200">
              <input
                type="checkbox"
                checked={newForm.isSpecialAnushthan}
                onChange={(e) =>
                  setNewForm({ ...newForm, isSpecialAnushthan: e.target.checked })
                }
              />
              <span>विशेष अनुष्ठान श्रेणी में दिखाएं</span>
            </label>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-serif font-bold text-xs"
            >
              सेवा सहेजें
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-3">
        {services.map((svc) => {
          const isEditingThis = editing?._id === svc._id;
          return (
            <div
              key={svc._id}
              className="p-4 sm:p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-pitambara-400 uppercase font-semibold">
                    {svc.category === 'baglamukhi' ? 'माँ बगलामुखी सेवा' : 'अन्य धार्मिक सेवा'} •{' '}
                    {svc.slug}
                  </span>
                  <h4 className="text-base font-serif font-bold text-pitambara-100">
                    {svc.titleHi}{' '}
                    <span className="text-xs font-sans font-normal text-pitambara-300">
                      ({svc.titleEn})
                    </span>
                  </h4>
                </div>

                <div className="flex items-center space-x-2">
                  {mode === 'services' && (
                    <button
                      type="button"
                      onClick={() => handleUpdate(svc._id, { isVisible: !svc.isVisible })}
                      className={`px-3 py-1 rounded-full text-xs flex items-center space-x-1 border ${
                        svc.isVisible
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                          : 'bg-red-950/60 border-red-500/40 text-red-300'
                      }`}
                    >
                      {svc.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{svc.isVisible ? 'Visible' : 'Hidden'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setEditing(isEditingThis ? null : svc)}
                    className="px-3 py-1 rounded-full text-xs bg-pitambara-500/20 border border-pitambara-400/40 text-pitambara-200 flex items-center space-x-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditingThis ? 'बंद करें' : mode === 'pricing' ? 'मूल्य सेट करें' : 'संपादित करें'}</span>
                  </button>

                  {mode === 'services' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(svc._id)}
                      className="p-1.5 rounded-full text-red-400 hover:bg-red-950/60"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {isEditingThis && editing && (
                <div className="p-4 rounded-xl bg-temple-darkBg border border-pitambara-400/40 space-y-3">
                  {mode === 'services' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] text-pitambara-300 mb-1">शीर्षक (हिन्दी)</label>
                          <input
                            type="text"
                            value={editing.titleHi || ''}
                            onChange={(e) => setEditing({ ...editing, titleHi: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-pitambara-300 mb-1">Title (English)</label>
                          <input
                            type="text"
                            value={editing.titleEn || ''}
                            onChange={(e) => setEditing({ ...editing, titleEn: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] text-pitambara-300 mb-1">विवरण (हिन्दी)</label>
                          <textarea
                            rows={3}
                            value={editing.descriptionHi || ''}
                            onChange={(e) =>
                              setEditing({ ...editing, descriptionHi: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-pitambara-300 mb-1">सामग्री (हिन्दी)</label>
                          <textarea
                            rows={3}
                            value={editing.samagriHi || ''}
                            onChange={(e) => setEditing({ ...editing, samagriHi: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-4">
                        <label className="flex items-center space-x-2 text-xs text-pitambara-200">
                          <input
                            type="checkbox"
                            checked={Boolean(editing.pricing?.showPrice)}
                            onChange={(e) =>
                              setEditing({
                                ...editing,
                                pricing: { ...(editing.pricing || svc.pricing), showPrice: e.target.checked },
                              })
                            }
                          />
                          <span>वेबसाइट पर मूल्य दिखाएं (Show Price Publicly)</span>
                        </label>

                        <select
                          value={editing.pricing?.pricingType || 'contact'}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              pricing: {
                                ...(editing.pricing || svc.pricing),
                                pricingType: e.target.value as 'contact' | 'fixed' | 'starting',
                              },
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                        >
                          <option value="contact">Contact for Price</option>
                          <option value="fixed">Fixed Price (निश्चित मूल्य)</option>
                          <option value="starting">Starting Price (प्रारंभिक मूल्य)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[10px] text-pitambara-400 mb-1">Base Price (₹)</label>
                          <input
                            type="number"
                            value={editing.pricing?.basePrice || 0}
                            onChange={(e) =>
                              setEditing({
                                ...editing,
                                pricing: {
                                  ...(editing.pricing || svc.pricing),
                                  basePrice: Number(e.target.value),
                                },
                              })
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-pitambara-400 mb-1">Starting Price (₹)</label>
                          <input
                            type="number"
                            value={editing.pricing?.startingPrice || 0}
                            onChange={(e) =>
                              setEditing({
                                ...editing,
                                pricing: {
                                  ...(editing.pricing || svc.pricing),
                                  startingPrice: Number(e.target.value),
                                },
                              })
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-pitambara-400 mb-1">Material Charges (₹)</label>
                          <input
                            type="number"
                            value={editing.pricing?.materialCharges || 0}
                            onChange={(e) =>
                              setEditing({
                                ...editing,
                                pricing: {
                                  ...(editing.pricing || svc.pricing),
                                  materialCharges: Number(e.target.value),
                                },
                              })
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleUpdate(svc._id, editing)}
                      className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-serif font-bold text-xs flex items-center space-x-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>बदलाव सहेजें</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
