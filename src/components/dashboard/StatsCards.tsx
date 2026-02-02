import { useState, useEffect } from 'react';
import { Package, TrendingUp, DollarSign, AlertTriangle, Award } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import PredictionCard from './PredictionCard';

interface StatsCardsProps {
  userId: string;
}

export default function StatsCards({ userId }: StatsCardsProps) {
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalStock: 0,
    lowStockCount: 0,
    todayProfit: 0,
    weekProfit: 0,
    monthProfit: 0,
    todaySales: 0,
  });
  const [badges, setBadges] = useState<any[]>([]);

  useEffect(() => {
    if (userId) {
      loadStats();
      loadBadges();
    }
  }, [userId]);

  const loadStats = async () => {
    const { data: articles } = await supabase
      .from('articles')
      .select('*')
      .eq('user_id', userId);

    const totalArticles = articles?.length || 0;
    const totalStock = articles?.reduce((sum, a) => sum + a.quantity, 0) || 0;
    const lowStockCount = articles?.filter(a => a.quantity <= a.alert_threshold).length || 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const { data: todaySalesData } = await supabase
      .from('sales')
      .select('benefice_total')
      .eq('user_id', userId)
      .gte('sale_date', today.toISOString());

    const { data: weekSalesData } = await supabase
      .from('sales')
      .select('benefice_total')
      .eq('user_id', userId)
      .gte('sale_date', weekAgo.toISOString());

    const { data: monthSalesData } = await supabase
      .from('sales')
      .select('benefice_total')
      .eq('user_id', userId)
      .gte('sale_date', monthAgo.toISOString());

    const todayProfit = todaySalesData?.reduce((sum, s) => sum + s.benefice_total, 0) || 0;
    const weekProfit = weekSalesData?.reduce((sum, s) => sum + s.benefice_total, 0) || 0;
    const monthProfit = monthSalesData?.reduce((sum, s) => sum + s.benefice_total, 0) || 0;
    const todaySales = todaySalesData?.length || 0;

    setStats({
      totalArticles,
      totalStock,
      lowStockCount,
      todayProfit,
      weekProfit,
      monthProfit,
      todaySales,
    });

    checkAndAwardBadges(todaySalesData?.length || 0);
  };

  const loadBadges = async () => {
    const { data } = await supabase
      .from('badges')
      .select('*')
      .eq('user_id', userId)
      .order('earned_at', { ascending: false })
      .limit(5);
    setBadges(data || []);
  };

  const checkAndAwardBadges = async (totalSales: number) => {
    const existingBadges = await supabase
      .from('badges')
      .select('badge_type')
      .eq('user_id', userId);

    const badgeTypes = existingBadges.data?.map(b => b.badge_type) || [];

    if (totalSales === 1 && !badgeTypes.includes('first_sale')) {
      await supabase.from('badges').insert({
        user_id: userId,
        badge_type: 'first_sale',
        title: 'Première Vente',
        description: 'Votre première vente enregistrée !',
        icon: 'trophy',
      });
      loadBadges();
    }

    if (totalSales >= 10 && !badgeTypes.includes('10_sales')) {
      await supabase.from('badges').insert({
        user_id: userId,
        badge_type: '10_sales',
        title: 'Vendeur Actif',
        description: '10 ventes réalisées !',
        icon: 'star',
      });
      loadBadges();
    }

    if (totalSales >= 100 && !badgeTypes.includes('elite_seller')) {
      await supabase.from('badges').insert({
        user_id: userId,
        badge_type: 'elite_seller',
        title: 'Vendeur Elite',
        description: '100 ventes ! Vous êtes un champion !',
        icon: 'crown',
      });
      loadBadges();
    }
  };

  const formatXAF = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0,
    }).format(amount / 100);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Articles</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalArticles}</p>
              <p className="text-xs text-gray-500 mt-1">{stats.totalStock} unités en stock</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Bénéfice Aujourd'hui</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{formatXAF(stats.todayProfit)}</p>
              <p className="text-xs text-gray-500 mt-1">{stats.todaySales} ventes</p>
            </div>
            <div className="bg-amber-100 p-3 rounded-lg">
              <DollarSign className="w-8 h-8 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Cette Semaine</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{formatXAF(stats.weekProfit)}</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Progression
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Alertes Stock</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.lowStockCount}</p>
              <p className="text-xs text-red-600 mt-1">Articles à réapprovisionner</p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          Vos Badges
        </h3>
        {badges.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Aucun badge pour le moment. Réalisez votre première vente !
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="text-center p-4 bg-gradient-to-br from-amber-50 to-blue-50 rounded-lg border-2 border-amber-200"
              >
                <div className="text-4xl mb-2">🏆</div>
                <p className="font-bold text-sm text-gray-900">{badge.title}</p>
                <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-amber-500 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-lg font-bold mb-2">Bénéfice du Mois</h3>
        <p className="text-4xl font-bold">{formatXAF(stats.monthProfit)}</p>
        <p className="text-sm text-blue-100 mt-2">Continuez comme ça !</p>
      </div>

      <PredictionCard userId={userId} />
    </div>
  );
}
