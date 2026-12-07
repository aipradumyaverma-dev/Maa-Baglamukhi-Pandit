'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  RefreshCw,
  Calendar,
  User,
  Sparkles,
  Home,
  IndianRupee,
  Image as ImageIcon,
  Video,
  HelpCircle,
  MessageSquareQuote,
  BookOpen,
  Settings,
  Mail,
  ClipboardList,
} from 'lucide-react';
import {
  AdminArticle,
  AdminContact,
  AdminEnquiry,
  AdminFAQ,
  AdminGalleryItem,
  AdminService,
  AdminTestimonial,
} from '@/components/admin/AdminTypes';
import { AdminBookingsPanel } from '@/components/admin/AdminBookingsPanel';
import { AdminCalendarPanel } from '@/components/admin/AdminCalendarPanel';
import { AdminServicesPanel } from '@/components/admin/AdminServicesPanel';
import {
  AdminContactsPanel,
  AdminFAQsPanel,
  AdminKnowledgePanel,
  AdminMediaPanel,
  AdminPanditPanel,
  AdminSettingsPanel,
  AdminTestimonialsPanel,
} from '@/components/admin/AdminContentPanels';

type AdminModule =
  | 'bookings'
  | 'home_visits'
  | 'calendar'
  | 'pandit'
  | 'services'
  | 'pricing'
  | 'gallery'
  | 'videos'
  | 'faqs'
  | 'testimonials'
  | 'knowledge'
  | 'settings'
  | 'contacts';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeModule, setActiveModule] = useState<AdminModule>('bookings');
  const [loadingData, setLoadingData] = useState(false);

  const [stats, setStats] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    upcomingBookings: 0,
  });

  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [contacts, setContacts] = useState<AdminContact[]>([]);
  const [services, setServices] = useState<AdminService[]>([]);
  const [gallery, setGallery] = useState<AdminGalleryItem[]>([]);
  const [faqs, setFaqs] = useState<AdminFAQ[]>([]);
  const [testimonials, setTestimonials] = useState<AdminTestimonial[]>([]);
  const [articles, setArticles] = useState<AdminArticle[]>([]);
  const [panditProfile, setPanditProfile] = useState<Record<string, unknown> | null>(null);
  const [templeConfig, setTempleConfig] = useState<Record<string, unknown> | null>(null);

  const fetchDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [
        resStats,
        resEnq,
        resCont,
        resSvc,
        resGal,
        resFaq,
        resTest,
        resArt,
        resPandit,
        resCfg,
      ] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/enquiries'),
        fetch('/api/contact'),
        fetch('/api/services?all=true'),
        fetch('/api/gallery?all=true'),
        fetch('/api/faqs?all=true'),
        fetch('/api/testimonials?all=true'),
        fetch('/api/knowledge?all=true'),
        fetch('/api/pandit-profile'),
        fetch('/api/config'),
      ]);

      const [dStats, dEnq, dCont, dSvc, dGal, dFaq, dTest, dArt, dPandit, dCfg] =
        await Promise.all([
          resStats.json(),
          resEnq.json(),
          resCont.json(),
          resSvc.json(),
          resGal.json(),
          resFaq.json(),
          resTest.json(),
          resArt.json(),
          resPandit.json(),
          resCfg.json(),
        ]);

      if (dStats?.stats) setStats(dStats.stats);
      if (dEnq?.enquiries) setEnquiries(dEnq.enquiries);
      if (dCont?.messages) setContacts(dCont.messages);
      if (dSvc?.services) setServices(dSvc.services);
      if (dGal?.items) setGallery(dGal.items);
      if (dFaq?.faqs) setFaqs(dFaq.faqs);
      if (dTest?.testimonials) setTestimonials(dTest.testimonials);
      if (dArt?.articles) setArticles(dArt.articles);
      if (dPandit?.profile) setPanditProfile(dPandit.profile);
      if (dCfg?.config) setTempleConfig(dCfg.config);
    } catch (e) {
      console.warn('Dashboard fetch notice:', e);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/auth')
      .then((res) => {
        if (res.ok) {
          setAuthenticated(true);
          fetchDashboardData();
        }
      })
      .catch(() => { })
      .finally(() => setCheckingAuth(false));
  }, [fetchDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      setAuthenticated(true);
      fetchDashboardData();
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setPassword('');
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-temple-darkBg flex items-center justify-center text-pitambara-300 text-sm">
        प्रबंधन पोर्टल लोड हो रहा है...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-temple-darkBg flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-temple-sanctum border-2 border-pitambara-400/50 shadow-sanctum text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pitambara-600 to-pitambara-400 p-0.5 mx-auto shadow-divine-sm">
            <div className="w-full h-full rounded-full bg-temple-maroon flex items-center justify-center text-pitambara-200">
              <Lock className="w-8 h-8 text-pitambara-300" />
            </div>
          </div>

          <div>
            <span className="text-[10px] text-pitambara-400 uppercase tracking-widest font-bold">
              ॥ माँ बगलामुखी पंडित जी – नलखेड़ा ॥
            </span>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-pitambara-100 mt-1">
              प्रबंधन एडमिन डैशबोर्ड लॉगिन
            </h1>
            <p className="text-xs text-pitambara-200/70 mt-1">
              पंडित अविनाश बैरागी एवं अधिकृत व्यवस्थापक पोर्टल
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-pitambara-200 mb-1">
                प्रबंधन सुरक्षा पासवर्ड (Admin Password)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="पासवर्ड दर्ज करें..."
                required
                className="w-full px-4 py-3 rounded-xl bg-temple-darkBg border border-pitambara-500/40 text-pitambara-100 text-sm focus:outline-none focus:border-pitambara-400"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 rounded-full font-serif font-bold text-xs uppercase tracking-wider text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm transition-all"
            >
              {authLoading ? 'सत्यापन हो रहा है...' : 'लॉगिन करें'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navModules: { id: AdminModule; label: string; icon: React.ReactNode }[] = [
    { id: 'bookings', label: 'बुकिंग व Enquiries', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'home_visits', label: 'होम विजिट सेवा', icon: <Home className="w-4 h-4" /> },
    { id: 'calendar', label: 'उपलब्धता कैलेंडर', icon: <Calendar className="w-4 h-4" /> },
    { id: 'pandit', label: 'पंडित जी प्रोफ़ाइल', icon: <User className="w-4 h-4" /> },
    { id: 'services', label: 'पूजा एवं हवन सेवाएं', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'pricing', label: 'शुल्क प्रबंधन (Pricing)', icon: <IndianRupee className="w-4 h-4" /> },
    { id: 'gallery', label: 'फोटो गैलरी', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'videos', label: 'वीडियो प्रबंधन', icon: <Video className="w-4 h-4" /> },
    { id: 'knowledge', label: 'धार्मिक ज्ञान केंद्र', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'faqs', label: 'FAQ प्रबंधन', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'testimonials', label: 'भक्त अनुभव', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { id: 'settings', label: 'मंदिर, WhatsApp व SEO', icon: <Settings className="w-4 h-4" /> },
    { id: 'contacts', label: `संपर्क संदेश (${contacts.length})`, icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-temple-darkBg text-pitambara-100 pb-20">
      {/* Top Bar */}
      <header className="bg-temple-sanctum border-b border-pitambara-500/30 px-4 sm:px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-pitambara-500/20 border border-pitambara-400 flex items-center justify-center text-pitambara-300 font-bold font-serif">
              ॐ
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-pitambara-100">
                माँ बगलामुखी प्लेटफॉर्म • एडमिन डैशबोर्ड
              </h2>
              <span className="text-[10px] text-pitambara-400">
                पंडित अविनाश बैरागी • नलखेड़ा प्रबंधन कंसोल
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchDashboardData}
              className="p-2 rounded-lg bg-temple-maroon text-pitambara-300 hover:text-pitambara-100 border border-pitambara-500/30"
              title="रीफ्रेश करें"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-500/40 flex items-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>लॉगआउट</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* 6 Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-500/30">
            <span className="text-[10px] text-pitambara-400 font-semibold uppercase">कुल Enquiries</span>
            <div className="text-2xl font-serif font-bold text-pitambara-100 mt-1">
              {stats.totalEnquiries}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-amber-500/30">
            <span className="text-[10px] text-amber-400 font-semibold uppercase">नई Enquiries</span>
            <div className="text-2xl font-serif font-bold text-amber-300 mt-1">
              {stats.newEnquiries}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-orange-500/30">
            <span className="text-[10px] text-orange-400 font-semibold uppercase">लंबित (Pending)</span>
            <div className="text-2xl font-serif font-bold text-orange-300 mt-1">
              {stats.pendingBookings}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-emerald-500/30">
            <span className="text-[10px] text-emerald-400 font-semibold uppercase">पुष्ट (Confirmed)</span>
            <div className="text-2xl font-serif font-bold text-emerald-300 mt-1">
              {stats.confirmedBookings}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-blue-500/30">
            <span className="text-[10px] text-blue-400 font-semibold uppercase">सम्पन्न (Completed)</span>
            <div className="text-2xl font-serif font-bold text-blue-300 mt-1">
              {stats.completedBookings}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-temple-sanctum border border-pitambara-400/40">
            <span className="text-[10px] text-pitambara-300 font-semibold uppercase">आगामी (Upcoming)</span>
            <div className="text-2xl font-serif font-bold text-pitambara-200 mt-1">
              {stats.upcomingBookings}
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Active Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {navModules.map((mod) => {
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(mod.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-serif font-semibold whitespace-nowrap flex items-center space-x-2.5 transition-all text-left ${active
                      ? 'bg-pitambara-400 text-temple-maroon shadow-sm'
                      : 'bg-temple-sanctum text-pitambara-200 border border-pitambara-500/20 hover:border-pitambara-400/50'
                    }`}
                >
                  {mod.icon}
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </aside>

          <section className="lg:col-span-9">
            {activeModule === 'bookings' && (
              <AdminBookingsPanel enquiries={enquiries} onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'home_visits' && (
              <AdminBookingsPanel
                enquiries={enquiries}
                homeVisitOnly={true}
                onRefresh={fetchDashboardData}
              />
            )}
            {activeModule === 'calendar' && <AdminCalendarPanel enquiries={enquiries} />}
            {activeModule === 'pandit' && panditProfile && (
              <AdminPanditPanel profile={panditProfile} onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'services' && (
              <AdminServicesPanel
                services={services}
                mode="services"
                onRefresh={fetchDashboardData}
              />
            )}
            {activeModule === 'pricing' && (
              <AdminServicesPanel
                services={services}
                mode="pricing"
                onRefresh={fetchDashboardData}
              />
            )}
            {activeModule === 'gallery' && (
              <AdminMediaPanel items={gallery} mediaType="image" onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'videos' && (
              <AdminMediaPanel items={gallery} mediaType="video" onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'faqs' && (
              <AdminFAQsPanel faqs={faqs} onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'testimonials' && (
              <AdminTestimonialsPanel
                testimonials={testimonials}
                onRefresh={fetchDashboardData}
              />
            )}
            {activeModule === 'knowledge' && (
              <AdminKnowledgePanel articles={articles} onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'settings' && templeConfig && (
              <AdminSettingsPanel config={templeConfig} onRefresh={fetchDashboardData} />
            )}
            {activeModule === 'contacts' && <AdminContactsPanel contacts={contacts} />}
          </section>
        </div>
      </main>
    </div>
  );
}
