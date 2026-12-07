'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Save, Upload, Plus, Trash2, CheckCircle2, Phone } from 'lucide-react';
import {
  AdminArticle,
  AdminContact,
  AdminFAQ,
  AdminGalleryItem,
  AdminTestimonial,
} from './AdminTypes';

async function uploadImageFile(file: File, folder: string): Promise<string> {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('folder', folder);
  const res = await fetch('/api/upload', { method: 'POST', body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data.url;
}

/* 1. Pandit Profile Panel */
export const AdminPanditPanel: React.FC<{
  profile: Record<string, unknown>;
  onRefresh: () => void;
}> = ({ profile, onRefresh }) => {
  const [form, setForm] = useState(profile);
  const [msg, setMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg('');
    try {
      const url = await uploadImageFile(file, 'pandit');
      setForm({ ...form, photoUrl: url });
      setMsg('फोटो अपलोड हो गया — सहेजने के लिए Save बटन दबाएं।');
    } catch (err: unknown) {
      setMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/pandit-profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMsg('पंडित जी प्रोफ़ाइल सफलतापूर्वक सहेजी गई।');
      onRefresh();
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-5 p-6 rounded-2xl bg-temple-sanctum border border-pitambara-500/30">
      <h3 className="text-lg font-serif font-bold text-pitambara-100">
        पंडित जी प्रोफ़ाइल प्रबंधन (Pandit Ji Profile)
      </h3>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200">
          {msg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="relative w-28 h-36 rounded-2xl overflow-hidden border border-pitambara-400/50 bg-temple-darkBg shrink-0">
          <Image
            src={String(form.photoUrl || '/images/pandit-placeholder.svg')}
            alt="Pandit Ji"
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-2">
          <label className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-bold text-xs cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploading ? 'अपलोड हो रहा है...' : 'प्रोफ़ाइल फोटो अपलोड करें'}</span>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
          <p className="text-[11px] text-pitambara-200/70">JPG, PNG या WEBP (अधिकतम 5MB)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">Name (English)</label>
          <input
            type="text"
            value={String(form.name || '')}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">प्रदर्शित नाम (हिन्दी)</label>
          <input
            type="text"
            value={String(form.displayNameHi || '')}
            onChange={(e) => setForm({ ...form, displayNameHi: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">Display Name (English)</label>
          <input
            type="text"
            value={String(form.displayNameEn || '')}
            onChange={(e) => setForm({ ...form, displayNameEn: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">पद / शीर्षक (हिन्दी)</label>
          <input
            type="text"
            value={String(form.titleHi || '')}
            onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">Location (हिन्दी)</label>
          <input
            type="text"
            value={String(form.locationHi || '')}
            onChange={(e) => setForm({ ...form, locationHi: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">परिचय (Bio - Hindi)</label>
          <textarea
            rows={6}
            value={String(form.bioHi || '')}
            onChange={(e) => setForm({ ...form, bioHi: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">Introduction (Bio - English)</label>
          <textarea
            rows={6}
            value={String(form.bioEn || '')}
            onChange={(e) => setForm({ ...form, bioEn: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
      </div>

      <button
        type="submit"
        className="px-6 py-2.5 rounded-full bg-pitambara-400 text-temple-maroon font-serif font-bold text-xs flex items-center space-x-2"
      >
        <Save className="w-4 h-4" />
        <span>प्रोफ़ाइल सहेजें</span>
      </button>
    </form>
  );
};

/* 2. Gallery & Videos Panel */
export const AdminMediaPanel: React.FC<{
  items: AdminGalleryItem[];
  mediaType: 'image' | 'video';
  onRefresh: () => void;
}> = ({ items, mediaType, onRefresh }) => {
  const [form, setForm] = useState({
    titleHi: '',
    titleEn: '',
    captionHi: '',
    category: 'temple',
    url: '',
    thumbnailUrl: '',
    isAuthenticPhoto: true,
    displayOrder: 0,
  });
  const [msg, setMsg] = useState('');

  const scoped = items.filter((i) => i.mediaType === mediaType);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImageFile(file, 'gallery');
      setForm({ ...form, url });
      setMsg('इमेज अपलोड सफल! अब Save दबाएं।');
    } catch (err: unknown) {
      setMsg(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, mediaType }),
    });
    if (res.ok) {
      setForm({
        titleHi: '',
        titleEn: '',
        captionHi: '',
        category: 'temple',
        url: '',
        thumbnailUrl: '',
        isAuthenticPhoto: true,
        displayOrder: 0,
      });
      setMsg('मीडिया जोड़ा गया।');
      onRefresh();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-3">
        <h3 className="text-base font-serif font-bold text-pitambara-100">
          {mediaType === 'image' ? 'नई फोटो जोड़ें (Gallery Upload)' : 'नया वीडियो लिंक जोड़ें (Video Management)'}
        </h3>
        {msg && <p className="text-xs text-emerald-300">{msg}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="शीर्षक (हिन्दी) *"
            value={form.titleHi}
            onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="Title (English)"
            value={form.titleEn}
            onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          >
            <option value="temple">माँ बगलामुखी मंदिर</option>
            <option value="darshan">माँ बगलामुखी दर्शन</option>
            <option value="havan">हवन समारोह</option>
            <option value="pujan">विशेष पूजन</option>
            <option value="anushthan">धार्मिक अनुष्ठान</option>
            <option value="mantra">मंत्र जाप</option>
            <option value="pandit_programs">पंडित जी कार्यक्रम</option>
            <option value="other_programs">अन्य धार्मिक कार्यक्रम</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder={mediaType === 'image' ? 'Image URL या नीचे से अपलोड करें *' : 'YouTube / MP4 Video URL *'}
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            required
            className="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          {mediaType === 'image' && (
            <label className="px-4 py-2 rounded-xl bg-pitambara-500/20 border border-pitambara-400/40 text-xs cursor-pointer flex items-center space-x-1.5">
              <Upload className="w-3.5 h-3.5" />
              <span>फ़ाइल चुनें</span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            placeholder="कैप्शन / विवरण"
            value={form.captionHi}
            onChange={(e) => setForm({ ...form, captionHi: e.target.value })}
            className="flex-1 px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-serif font-bold text-xs flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>जोड़ें</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {scoped.map((item) => (
          <div key={item._id} className="p-3 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-2">
            {item.mediaType === 'image' ? (
              <div className="relative h-40 rounded-xl overflow-hidden bg-temple-darkBg">
                <Image src={item.url} alt={item.titleHi} fill className="object-cover" />
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-temple-darkBg text-xs text-pitambara-300 break-all">
                Video: {item.url}
              </div>
            )}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-pitambara-100">{item.titleHi}</h4>
                <span className="text-[10px] text-pitambara-400">{item.category}</span>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="text-red-400 p-1 hover:bg-red-950/50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. FAQs Panel */
export const AdminFAQsPanel: React.FC<{ faqs: AdminFAQ[]; onRefresh: () => void }> = ({
  faqs,
  onRefresh,
}) => {
  const [form, setForm] = useState({
    category: 'Puja & Havan',
    questionHi: '',
    questionEn: '',
    answerHi: '',
    answerEn: '',
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/faqs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ category: 'Puja & Havan', questionHi: '', questionEn: '', answerHi: '', answerEn: '' });
      onRefresh();
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-3">
        <h3 className="text-base font-serif font-bold text-pitambara-100">नया प्रश्न (FAQ) जोड़ें</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="प्रश्न (हिन्दी) *"
            value={form.questionHi}
            onChange={(e) => setForm({ ...form, questionHi: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="Question (English)"
            value={form.questionEn}
            onChange={(e) => setForm({ ...form, questionEn: e.target.value })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <textarea
            rows={2}
            placeholder="उत्तर (हिन्दी) *"
            value={form.answerHi}
            onChange={(e) => setForm({ ...form, answerHi: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <textarea
            rows={2}
            placeholder="Answer (English)"
            value={form.answerEn}
            onChange={(e) => setForm({ ...form, answerEn: e.target.value })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <button type="submit" className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-bold text-xs">
          FAQ सहेजें
        </button>
      </form>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div key={faq._id} className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/25 flex justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-serif font-bold text-pitambara-100">{faq.questionHi}</h4>
              <p className="text-xs text-pitambara-200/80">{faq.answerHi}</p>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/faqs/${faq._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ isApproved: !faq.isApproved }),
                  });
                  onRefresh();
                }}
                className={`px-2.5 py-1 rounded text-[11px] ${
                  faq.isApproved ? 'bg-emerald-900/60 text-emerald-300' : 'bg-amber-900/60 text-amber-300'
                }`}
              >
                {faq.isApproved ? 'Approved' : 'Hidden'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/faqs/${faq._id}`, { method: 'DELETE' });
                  onRefresh();
                }}
                className="text-red-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 4. Testimonials Panel */
export const AdminTestimonialsPanel: React.FC<{
  testimonials: AdminTestimonial[];
  onRefresh: () => void;
}> = ({ testimonials, onRefresh }) => {
  const [form, setForm] = useState({
    devoteeName: '',
    city: '',
    serviceName: '',
    feedbackHi: '',
    feedbackEn: '',
    photoUrl: '',
    isApproved: true,
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ devoteeName: '', city: '', serviceName: '', feedbackHi: '', feedbackEn: '', photoUrl: '', isApproved: true });
      onRefresh();
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-3">
        <h3 className="text-base font-serif font-bold text-pitambara-100">
          सत्यापित भक्त अनुभव जोड़ें (Verified Testimonials Only)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="भक्त का नाम *"
            value={form.devoteeName}
            onChange={(e) => setForm({ ...form, devoteeName: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="शहर *"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="पूजा / सेवा का नाम"
            value={form.serviceName}
            onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <textarea
          rows={2}
          placeholder="भक्त का वास्तविक अनुभव (हिन्दी) *"
          value={form.feedbackHi}
          onChange={(e) => setForm({ ...form, feedbackHi: e.target.value })}
          required
          className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 text-xs text-pitambara-200">
            <input
              type="checkbox"
              checked={form.isApproved}
              onChange={(e) => setForm({ ...form, isApproved: e.target.checked })}
            />
            <span>स्वीकृत (वेबसाइट पर प्रदर्शित करें)</span>
          </label>
          <button type="submit" className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-bold text-xs">
            अनुभव सहेजें
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t._id} className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/25 flex justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-pitambara-100">
                {t.devoteeName} ({t.city})
              </h4>
              <p className="text-xs text-pitambara-200/80 mt-1">{t.feedbackHi}</p>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/testimonials/${t._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ isApproved: !t.isApproved }),
                  });
                  onRefresh();
                }}
                className={`px-2.5 py-1 rounded text-[11px] flex items-center space-x-1 ${
                  t.isApproved ? 'bg-emerald-900/60 text-emerald-300' : 'bg-amber-900/60 text-amber-300'
                }`}
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>{t.isApproved ? 'Approved' : 'Pending'}</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/testimonials/${t._id}`, { method: 'DELETE' });
                  onRefresh();
                }}
                className="text-red-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. Knowledge Center Panel */
export const AdminKnowledgePanel: React.FC<{
  articles: AdminArticle[];
  onRefresh: () => void;
}> = ({ articles, onRefresh }) => {
  const [form, setForm] = useState({
    titleHi: '',
    titleEn: '',
    excerptHi: '',
    contentHi: '',
    contentEn: '',
    status: 'draft' as 'draft' | 'published',
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ titleHi: '', titleEn: '', excerptHi: '', contentHi: '', contentEn: '', status: 'draft' });
      onRefresh();
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-3">
        <h3 className="text-base font-serif font-bold text-pitambara-100">
          धार्मिक ज्ञान केंद्र लेख जोड़ें (Knowledge Center / Blog)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="लेख शीर्षक (हिन्दी) *"
            value={form.titleHi}
            onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="Article Title (English) *"
            value={form.titleEn}
            onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
            required
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <textarea
          rows={3}
          placeholder="संपूर्ण धार्मिक लेख (हिन्दी) *"
          value={form.contentHi}
          onChange={(e) => setForm({ ...form, contentHi: e.target.value })}
          required
          className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
        <div className="flex items-center justify-between">
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as 'draft' | 'published' })}
            className="px-3 py-1.5 rounded-lg bg-temple-darkBg border border-pitambara-500/30 text-xs"
          >
            <option value="draft">Draft (समीक्षा हेतु)</option>
            <option value="published">Published (प्रकाशित)</option>
          </select>
          <button type="submit" className="px-5 py-2 rounded-full bg-pitambara-400 text-temple-maroon font-bold text-xs">
            लेख सहेजें
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {articles.map((art) => (
          <div key={art._id} className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/25 flex justify-between gap-3">
            <div>
              <h4 className="text-sm font-serif font-bold text-pitambara-100">{art.titleHi}</h4>
              <span className="text-[11px] text-pitambara-400">{art.slug}</span>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/knowledge/${art._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      status: art.status === 'published' ? 'draft' : 'published',
                    }),
                  });
                  onRefresh();
                }}
                className={`px-2.5 py-1 rounded text-[11px] ${
                  art.status === 'published'
                    ? 'bg-emerald-900/60 text-emerald-300'
                    : 'bg-amber-900/60 text-amber-300'
                }`}
              >
                {art.status === 'published' ? 'Published' : 'Draft'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/knowledge/${art._id}`, { method: 'DELETE' });
                  onRefresh();
                }}
                className="text-red-400 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 6. Temple, Contact, WhatsApp, Social & SEO Settings Panel */
export const AdminSettingsPanel: React.FC<{
  config: Record<string, unknown>;
  onRefresh: () => void;
}> = ({ config, onRefresh }) => {
  const [form, setForm] = useState(config);
  const [msg, setMsg] = useState('');

  const social = (form.socialMedia as Record<string, string>) || {};
  const seo = (form.seo as Record<string, string>) || {};

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMsg('सभी सेटिंग्स सफलतापूर्वक सहेजी गईं।');
      onRefresh();
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 p-6 rounded-2xl bg-temple-sanctum border border-pitambara-500/30">
      <h3 className="text-lg font-serif font-bold text-pitambara-100">
        मंदिर सूचना, संपर्क, WhatsApp, सोशल मीडिया एवं SEO सेटिंग्स
      </h3>
      {msg && <div className="p-3 rounded-xl bg-emerald-950/60 text-xs text-emerald-200">{msg}</div>}

      {/* Contact & WhatsApp */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">पंडित जी फोन नंबर</label>
          <input
            type="text"
            value={String(form.panditPhone || '')}
            onChange={(e) => setForm({ ...form, panditPhone: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">पंडित जी WhatsApp (बिना +)</label>
          <input
            type="text"
            value={String(form.panditWhatsapp || '')}
            onChange={(e) => setForm({ ...form, panditWhatsapp: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">ईमेल (Email)</label>
          <input
            type="email"
            value={String(form.panditEmail || '')}
            onChange={(e) => setForm({ ...form, panditEmail: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
      </div>

      {/* WhatsApp Templates */}
      <div className="space-y-3">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">सामान्य WhatsApp संदेश</label>
          <input
            type="text"
            value={String(form.whatsappGeneralTemplate || '')}
            onChange={(e) => setForm({ ...form, whatsappGeneralTemplate: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">
            सेवा WhatsApp संदेश ({'{service}'} स्वतः सेवा का नाम रखेगा)
          </label>
          <input
            type="text"
            value={String(form.whatsappServiceTemplate || '')}
            onChange={(e) => setForm({ ...form, whatsappServiceTemplate: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
      </div>

      {/* Temple Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-pitambara-500/20">
        <div>
          <label className="block text-[11px] text-pitambara-300 mb-1">मंदिर दर्शन समय सूचना</label>
          <input
            type="text"
            value={String(form.darshanTimingsNoteHi || '')}
            onChange={(e) => setForm({ ...form, darshanTimingsNoteHi: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center space-x-2 text-xs text-pitambara-200">
            <input
              type="checkbox"
              checked={Boolean(form.darshanOpen)}
              onChange={(e) => setForm({ ...form, darshanOpen: e.target.checked })}
            />
            <span>गर्भगृह दर्शन खुला है (Darshan Status Open)</span>
          </label>
        </div>
      </div>

      {/* Social Media */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-pitambara-500/20">
        <input
          type="text"
          placeholder="Facebook URL"
          value={social.facebook || ''}
          onChange={(e) =>
            setForm({ ...form, socialMedia: { ...social, facebook: e.target.value } })
          }
          className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
        <input
          type="text"
          placeholder="Instagram URL"
          value={social.instagram || ''}
          onChange={(e) =>
            setForm({ ...form, socialMedia: { ...social, instagram: e.target.value } })
          }
          className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
        <input
          type="text"
          placeholder="YouTube URL"
          value={social.youtube || ''}
          onChange={(e) =>
            setForm({ ...form, socialMedia: { ...social, youtube: e.target.value } })
          }
          className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
      </div>

      {/* SEO Settings */}
      <div className="space-y-3 pt-2 border-t border-pitambara-500/20">
        <h4 className="text-xs font-bold text-pitambara-300">SEO सेटिंग्स</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Meta Title (Hindi)"
            value={seo.titleHi || ''}
            onChange={(e) => setForm({ ...form, seo: { ...seo, titleHi: e.target.value } })}
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
          <input
            type="text"
            placeholder="Google Search Console Verification Code"
            value={seo.googleVerification || ''}
            onChange={(e) =>
              setForm({ ...form, seo: { ...seo, googleVerification: e.target.value } })
            }
            className="px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
          />
        </div>
        <textarea
          rows={2}
          placeholder="Meta Description (Hindi)"
          value={seo.descriptionHi || ''}
          onChange={(e) => setForm({ ...form, seo: { ...seo, descriptionHi: e.target.value } })}
          className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs"
        />
      </div>

      <button
        type="submit"
        className="px-6 py-2.5 rounded-full bg-pitambara-400 text-temple-maroon font-serif font-bold text-xs flex items-center space-x-2"
      >
        <Save className="w-4 h-4" />
        <span>सेटिंग्स सहेजें</span>
      </button>
    </form>
  );
};

/* 7. Contact Inbox */
export const AdminContactsPanel: React.FC<{ contacts: AdminContact[] }> = ({ contacts }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-serif font-bold text-pitambara-100">
      संपर्क संदेश इनबॉक्स (Contact Messages)
    </h3>
    {contacts.length === 0 ? (
      <div className="text-center py-12 rounded-2xl bg-temple-sanctum border border-pitambara-500/20 text-xs text-pitambara-300">
        कोई सामान्य संपर्क संदेश नहीं है।
      </div>
    ) : (
      contacts.map((cont) => (
        <div key={cont._id} className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-sm font-serif font-bold text-pitambara-100">{cont.name}</h4>
              <p className="text-xs text-pitambara-400 font-semibold">{cont.subject}</p>
            </div>
            <span className="text-[10px] text-pitambara-300/70">
              {new Date(cont.createdAt).toLocaleDateString('hi-IN')}
            </span>
          </div>
          <p className="text-xs text-pitambara-200/90 bg-black/20 p-3 rounded-lg">{cont.message}</p>
          <div className="flex items-center space-x-4 text-xs text-pitambara-300">
            <a href={`tel:${cont.phone}`} className="flex items-center hover:text-pitambara-100">
              <Phone className="w-3 h-3 mr-1" />
              <span>{cont.phone}</span>
            </a>
            {cont.email && <span className="text-pitambara-200/70">{cont.email}</span>}
          </div>
        </div>
      ))
    )}
  </div>
);
