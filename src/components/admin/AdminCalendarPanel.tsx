'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus, Trash2, Save } from 'lucide-react';
import { AdminAvailabilitySlot, AdminEnquiry } from './AdminTypes';

interface Props {
  enquiries: AdminEnquiry[];
}

export const AdminCalendarPanel: React.FC<Props> = ({ enquiries }) => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth()); // 0-indexed
  const [slots, setSlots] = useState<AdminAvailabilitySlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    today.toISOString().split('T')[0]
  );
  const [editStatus, setEditStatus] = useState<'available' | 'unavailable' | 'booked'>('available');
  const [editAllowHome, setEditAllowHome] = useState(true);
  const [editNote, setEditNote] = useState('');
  const [editTimeSlots, setEditTimeSlots] = useState<{ label: string; isBooked: boolean }[]>([
    { label: '07:00 AM - 09:30 AM', isBooked: false },
    { label: '10:00 AM - 12:30 PM', isBooked: false },
    { label: '04:00 PM - 06:30 PM', isBooked: false },
  ]);
  const [newSlotLabel, setNewSlotLabel] = useState('');
  const [msg, setMsg] = useState('');

  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;

  const fetchSlots = async () => {
    const res = await fetch(`/api/availability?month=${monthKey}`);
    const data = await res.json();
    if (Array.isArray(data?.slots)) {
      setSlots(data.slots);
    }
  };

  useEffect(() => {
    fetchSlots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthKey]);

  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    const found = slots.find((s) => s.date === dateStr);
    if (found) {
      setEditStatus(found.status);
      setEditAllowHome(found.allowHomeVisit);
      setEditNote(found.note || '');
      setEditTimeSlots(found.timeSlots || []);
    } else {
      setEditStatus('available');
      setEditAllowHome(true);
      setEditNote('');
      setEditTimeSlots([
        { label: '07:00 AM - 09:30 AM', isBooked: false },
        { label: '10:00 AM - 12:30 PM', isBooked: false },
        { label: '04:00 PM - 06:30 PM', isBooked: false },
      ]);
    }
  };

  const saveDateConfig = async () => {
    setMsg('');
    const res = await fetch('/api/availability', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: selectedDate,
        status: editStatus,
        allowHomeVisit: editAllowHome,
        timeSlots: editTimeSlots,
        note: editNote,
      }),
    });
    if (res.ok) {
      setMsg(`${selectedDate} की उपलब्धता सहेजी गई।`);
      fetchSlots();
    }
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const monthLabel = new Date(year, month, 1).toLocaleDateString('hi-IN', {
    month: 'long',
    year: 'numeric',
  });

  const dateBookings = enquiries.filter(
    (e) => new Date(e.preferredDate).toISOString().split('T')[0] === selectedDate
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-serif font-bold text-pitambara-100">
            पंडित जी उपलब्धता कैलेंडर (Availability Calendar)
          </h3>
          <p className="text-xs text-pitambara-200/70">
            उपलब्ध/अनुपलब्ध तिथियाँ, समय स्लॉट, होम-विजिट अनुमति और पुष्ट बुकिंग देखें।
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => {
              if (month === 0) {
                setYear(year - 1);
                setMonth(11);
              } else setMonth(month - 1);
            }}
            className="p-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 py-1.5 rounded-lg bg-temple-sanctum border border-pitambara-500/30 text-xs font-serif font-bold">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={() => {
              if (month === 11) {
                setYear(year + 1);
                setMonth(0);
              } else setMonth(month + 1);
            }}
            className="p-2 rounded-lg bg-temple-sanctum border border-pitambara-500/30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Calendar Grid */}
        <div className="lg:col-span-7 p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/30">
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-pitambara-400 mb-2">
            {['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateStr = `${monthKey}-${String(day).padStart(2, '0')}`;
              const slot = slots.find((s) => s.date === dateStr);
              const dayConfirmed = enquiries.filter(
                (e) =>
                  e.status === 'Confirmed' &&
                  new Date(e.preferredDate).toISOString().split('T')[0] === dateStr
              ).length;
              const dayPending = enquiries.filter(
                (e) =>
                  ['New Enquiry', 'New', 'Contacted', 'Pending Confirmation'].includes(e.status) &&
                  new Date(e.preferredDate).toISOString().split('T')[0] === dateStr
              ).length;

              const isSelected = selectedDate === dateStr;
              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => handleSelectDate(dateStr)}
                  className={`p-2 rounded-xl border text-left min-h-[62px] flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-pitambara-300 bg-pitambara-500/20'
                      : slot?.status === 'unavailable'
                      ? 'border-red-500/40 bg-red-950/30'
                      : slot?.status === 'booked'
                      ? 'border-amber-500/40 bg-amber-950/30'
                      : slot?.status === 'available'
                      ? 'border-emerald-500/40 bg-emerald-950/20'
                      : 'border-pitambara-500/20 bg-temple-darkBg/50 hover:border-pitambara-400/50'
                  }`}
                >
                  <span className="text-xs font-bold text-pitambara-100">{day}</span>
                  <div className="flex flex-col gap-0.5 text-[9px]">
                    {dayConfirmed > 0 && (
                      <span className="px-1 rounded bg-emerald-600/40 text-emerald-200">
                        {dayConfirmed} पुष्ट
                      </span>
                    )}
                    {dayPending > 0 && (
                      <span className="px-1 rounded bg-amber-600/40 text-amber-200">
                        {dayPending} लंबित
                      </span>
                    )}
                    {slot?.status === 'unavailable' && (
                      <span className="text-red-300">अनुपलब्ध</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Editor & Bookings */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-temple-sanctum border border-pitambara-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-serif font-bold text-pitambara-200 flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-pitambara-400" />
                <span>चयनित तिथि: {selectedDate}</span>
              </h4>
            </div>

            {msg && (
              <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200">
                {msg}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-pitambara-300 mb-1">उपलब्धता स्थिति</label>
                <select
                  value={editStatus}
                  onChange={(e) =>
                    setEditStatus(e.target.value as 'available' | 'unavailable' | 'booked')
                  }
                  className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs text-pitambara-100"
                >
                  <option value="available">Available (उपलब्ध)</option>
                  <option value="unavailable">Unavailable (अनुपलब्ध)</option>
                  <option value="booked">Booked (पूर्णतः व्यस्त)</option>
                </select>
              </div>

              <div className="flex items-end pb-2">
                <label className="flex items-center space-x-2 text-xs text-pitambara-200">
                  <input
                    type="checkbox"
                    checked={editAllowHome}
                    onChange={(e) => setEditAllowHome(e.target.checked)}
                  />
                  <span>होम विजिट उपलब्ध</span>
                </label>
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-2">
              <label className="block text-[11px] text-pitambara-300">समय स्लॉट (Time Slots)</label>
              <div className="space-y-1.5">
                {editTimeSlots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-temple-darkBg border border-pitambara-500/20 text-xs"
                  >
                    <span>{slot.label}</span>
                    <div className="flex items-center space-x-2">
                      <label className="flex items-center space-x-1 text-[11px]">
                        <input
                          type="checkbox"
                          checked={slot.isBooked}
                          onChange={(e) => {
                            const next = [...editTimeSlots];
                            next[idx] = { ...next[idx], isBooked: e.target.checked };
                            setEditTimeSlots(next);
                          }}
                        />
                        <span>Booked</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setEditTimeSlots(editTimeSlots.filter((_, i) => i !== idx))
                        }
                        className="text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newSlotLabel}
                  onChange={(e) => setNewSlotLabel(e.target.value)}
                  placeholder="नया स्लॉट (उदा. 06:00 PM)"
                  className="flex-1 px-3 py-1.5 rounded-lg bg-temple-darkBg border border-pitambara-500/30 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newSlotLabel.trim()) return;
                    setEditTimeSlots([
                      ...editTimeSlots,
                      { label: newSlotLabel.trim(), isBooked: false },
                    ]);
                    setNewSlotLabel('');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-pitambara-500/20 border border-pitambara-400/40 text-xs text-pitambara-200 flex items-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-pitambara-300 mb-1">नोट (वैकल्पिक)</label>
              <input
                type="text"
                value={editNote}
                onChange={(e) => setEditNote(e.target.value)}
                placeholder="जैसे: नवरात्रि विशेष हवन दिवस..."
                className="w-full px-3 py-2 rounded-xl bg-temple-darkBg border border-pitambara-500/30 text-xs text-pitambara-100"
              />
            </div>

            <button
              type="button"
              onClick={saveDateConfig}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-pitambara-300 to-pitambara-500 text-temple-maroon font-serif font-bold text-xs flex items-center justify-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>तिथि स्लॉट सहेजें</span>
            </button>
          </div>

          {/* Bookings on Selected Date */}
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/25 space-y-2">
            <h4 className="text-xs font-serif font-bold text-pitambara-300">
              {selectedDate} की Enquiries / बुकिंग ({dateBookings.length})
            </h4>
            {dateBookings.length === 0 ? (
              <p className="text-[11px] text-pitambara-200/60">इस तिथि पर कोई enquiry नहीं है।</p>
            ) : (
              dateBookings.map((b) => (
                <div
                  key={b._id}
                  className="p-2.5 rounded-xl bg-temple-darkBg/80 border border-pitambara-500/20 text-xs flex justify-between items-center"
                >
                  <div>
                    <strong className="text-pitambara-100">{b.name}</strong>
                    <span className="block text-[10px] text-pitambara-300">
                      {b.serviceName} • {b.preferredTime || 'समय तय होना है'}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-pitambara-500/20 text-[10px] text-pitambara-200">
                    {b.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
