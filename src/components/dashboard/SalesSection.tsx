import { useState, useEffect } from 'react';
import { Plus, Calendar, TrendingUp, DollarSign, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import SaleModal from './SaleModal';
import { exportSalesToCSV } from '../../utils/exportHelpers';

interface Sale {
  id: string;
  article_id: string;
  quantity_sold: number;
  prix_vente_unitaire: number;
  benefice_unitaire: number;
  benefice_total: number;
  montant_total: number;
  client_name: string;
  sale_date: string;
  articles?: { name: string };
}

interface SalesSectionProps {
  userId: string;
}

export default function SalesSection({ userId }: SalesSectionProps) {
  const [sales, setSales] = useState<Sale[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'today' | 'week' | 'month' | 'all'>('all');

  useEffect(() => {
    if (userId) {
      loadSales();
    }
  }, [userId, filter]);

  const loadSales = async () => {
    setLoading(true);
    let query = supabase
      .from('sales')
      .select(`
        *,
        articles (name)
      `)
      .eq('user_id', userId)
      .order('sale_date', { ascending: false });

    if (filter !== 'all') {
      const now = new Date();
      let startDate = new Date();

      if (filter === 'today') {
        startDate.setHours(0, 0, 0, 0);
      } else if (filter === 'week') {
        startDate.setDate(now.getDate() - 7);
      } else if (filter === 'month') {
        startDate.setMonth(now.getMonth() - 1);
      }

      query = query.gte('sale_date', startDate.toISOString());
    }

    const { data } = await query;
    setSales(data || []);
    setLoading(false);
  };

  const handleModalClose = () => {
    setShowModal(false);
    loadSales();
  };

  const formatXAF = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0,
    }).format(amount / 100);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const totalProfit = sales.reduce((sum, sale) => sum + sale.benefice_total, 0);
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.montant_total, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-100 font-medium">Bénéfice Total</p>
              <p className="text-4xl font-bold mt-2">{formatXAF(totalProfit)}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-100 font-medium">Chiffre d'Affaires</p>
              <p className="text-4xl font-bold mt-2">{formatXAF(totalRevenue)}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <DollarSign className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Historique des Ventes</h2>
          <div className="flex gap-2">
            <button
              onClick={() => exportSalesToCSV(sales)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
              disabled={sales.length === 0}
            >
              <Download className="w-5 h-5" />
              Exporter CSV
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-amber-500 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-amber-600 transition"
            >
              <Plus className="w-5 h-5" />
              Nouvelle Vente
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {(['all', 'today', 'week', 'month'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f === 'all' && 'Tout'}
              {f === 'today' && "Aujourd'hui"}
              {f === 'week' && 'Cette semaine'}
              {f === 'month' && 'Ce mois'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : sales.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucune vente trouvée. Enregistrez votre première vente !</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Article</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Client</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Qté</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Montant</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Bénéfice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-4 text-sm text-gray-900">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {formatDate(sale.sale_date)}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">
                      {sale.articles?.name || 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {sale.client_name || '-'}
                    </td>
                    <td className="px-4 py-4 text-sm text-right text-gray-900">
                      {sale.quantity_sold}
                    </td>
                    <td className="px-4 py-4 text-sm text-right font-semibold text-gray-900">
                      {formatXAF(sale.montant_total)}
                    </td>
                    <td className="px-4 py-4 text-sm text-right font-bold text-green-600">
                      {formatXAF(sale.benefice_total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <SaleModal
          userId={userId}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
