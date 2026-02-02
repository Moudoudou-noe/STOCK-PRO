import { useState, useEffect } from 'react';
import {
  Package, TrendingUp, DollarSign, AlertTriangle,
  ShoppingCart, LogOut, Menu, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import ArticlesSection from './dashboard/ArticlesSection';
import SalesSection from './dashboard/SalesSection';
import StatsCards from './dashboard/StatsCards';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'articles' | 'sales'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();
    setProfile(data);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <nav className="bg-gradient-to-r from-blue-900 to-amber-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <Package className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">StockPro XAF</h1>
                <p className="text-xs text-blue-100">{profile?.business_name || 'Chargement...'}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-full lg:w-64 space-y-2`}>
            <button
              onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-blue-600 to-amber-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Tableau de bord</span>
            </button>
            <button
              onClick={() => { setActiveTab('articles'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'articles'
                  ? 'bg-gradient-to-r from-blue-600 to-amber-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Package className="w-5 h-5" />
              <span className="font-medium">Articles</span>
            </button>
            <button
              onClick={() => { setActiveTab('sales'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'sales'
                  ? 'bg-gradient-to-r from-blue-600 to-amber-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-medium">Ventes</span>
            </button>
          </aside>

          <main className="flex-1 space-y-6">
            {activeTab === 'dashboard' && <StatsCards userId={user?.id || ''} />}
            {activeTab === 'articles' && <ArticlesSection userId={user?.id || ''} />}
            {activeTab === 'sales' && <SalesSection userId={user?.id || ''} />}
          </main>
        </div>
      </div>
    </div>
  );
}
