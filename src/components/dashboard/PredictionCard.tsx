import { useState, useEffect } from 'react';
import { TrendingUp, AlertCircle, Sparkles } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface PredictionCardProps {
  userId: string;
}

export default function PredictionCard({ userId }: PredictionCardProps) {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      generatePredictions();
    }
  }, [userId]);

  const generatePredictions = async () => {
    setLoading(true);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: sales } = await supabase
      .from('sales')
      .select('article_id, quantity_sold, sale_date')
      .eq('user_id', userId)
      .gte('sale_date', thirtyDaysAgo.toISOString());

    const { data: articles } = await supabase
      .from('articles')
      .select('*')
      .eq('user_id', userId)
      .gt('quantity', 0);

    if (!sales || !articles) {
      setLoading(false);
      return;
    }

    const articleSales: Record<string, { total: number; count: number; article: any }> = {};

    sales.forEach(sale => {
      if (!articleSales[sale.article_id]) {
        const article = articles.find(a => a.id === sale.article_id);
        if (article) {
          articleSales[sale.article_id] = {
            total: 0,
            count: 0,
            article,
          };
        }
      }
      if (articleSales[sale.article_id]) {
        articleSales[sale.article_id].total += sale.quantity_sold;
        articleSales[sale.article_id].count += 1;
      }
    });

    const predictionsList: any[] = [];

    Object.values(articleSales).forEach(({ total, count, article }) => {
      const avgPerDay = total / 30;
      const daysUntilEmpty = avgPerDay > 0 ? Math.floor(article.quantity / avgPerDay) : 999;

      if (daysUntilEmpty <= 7 && daysUntilEmpty > 0) {
        predictionsList.push({
          article: article.name,
          daysUntilEmpty,
          avgPerDay: avgPerDay.toFixed(1),
          currentStock: article.quantity,
          type: 'warning',
        });
      }
    });

    articles.forEach(article => {
      if (article.quantity <= article.alert_threshold) {
        const exists = predictionsList.find(p => p.article === article.name);
        if (!exists) {
          predictionsList.push({
            article: article.name,
            currentStock: article.quantity,
            type: 'urgent',
          });
        }
      }
    });

    if (sales.length > 0) {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const recentSales = sales.filter(s => new Date(s.sale_date) >= sevenDaysAgo);
      const totalQuantity = recentSales.reduce((sum, s) => sum + s.quantity_sold, 0);
      const avgPerWeek = totalQuantity;

      predictionsList.push({
        type: 'trend',
        avgPerWeek,
        message: `Tendance: ~${avgPerWeek} unités vendues par semaine`,
      });
    }

    setPredictions(predictionsList);
    setLoading(false);
  };

  if (loading) {
    return null;
  }

  if (predictions.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl shadow-lg p-6 text-white">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5" />
        Prédictions IA
      </h3>

      <div className="space-y-3">
        {predictions.map((prediction, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
          >
            {prediction.type === 'warning' && (
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{prediction.article}</p>
                  <p className="text-sm text-white/80">
                    Stock épuisé dans ~{prediction.daysUntilEmpty} jour(s)
                  </p>
                  <p className="text-xs text-white/60 mt-1">
                    Ventes moyennes: {prediction.avgPerDay} unités/jour
                  </p>
                </div>
              </div>
            )}

            {prediction.type === 'urgent' && (
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{prediction.article}</p>
                  <p className="text-sm text-white/80">
                    Stock critique: {prediction.currentStock} unités
                  </p>
                  <p className="text-xs text-white/60 mt-1">
                    Réapprovisionner immédiatement
                  </p>
                </div>
              </div>
            )}

            {prediction.type === 'trend' && (
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Tendance des ventes</p>
                  <p className="text-sm text-white/80">{prediction.message}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-white/60 mt-4 text-center">
        Basé sur les 30 derniers jours d'activité
      </p>
    </div>
  );
}
