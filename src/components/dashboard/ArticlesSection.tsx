import { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, AlertCircle, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import ArticleModal from './ArticleModal';
import { exportArticlesToCSV } from '../../utils/exportHelpers';

interface Article {
  id: string;
  name: string;
  description: string;
  quantity: number;
  prix_achat: number;
  prix_vente: number;
  alert_threshold: number;
  category_id: string | null;
  image_url: string | null;
}

interface ArticlesSectionProps {
  userId: string;
}

export default function ArticlesSection({ userId }: ArticlesSectionProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadArticles();
    }
  }, [userId]);

  const loadArticles = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('articles')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    setArticles(data || []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) return;

    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id);

    if (!error) {
      loadArticles();
    }
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingArticle(null);
    loadArticles();
  };

  const formatXAF = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0,
    }).format(amount / 100);
  };

  const filteredArticles = articles.filter(article =>
    article.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Articles</h2>
          <div className="flex gap-2">
            <button
              onClick={() => exportArticlesToCSV(articles)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
              disabled={articles.length === 0}
            >
              <Download className="w-5 h-5" />
              Exporter CSV
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-amber-500 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-amber-600 transition"
            >
              <Plus className="w-5 h-5" />
              Nouvel Article
            </button>
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un article..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucun article trouvé. Ajoutez votre premier article !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className={`bg-white border-2 rounded-lg p-4 hover:shadow-lg transition ${
                  article.quantity <= article.alert_threshold
                    ? 'border-red-300 bg-red-50'
                    : 'border-gray-200'
                }`}
              >
                {article.quantity <= article.alert_threshold && (
                  <div className="flex items-center gap-2 bg-red-100 text-red-700 px-3 py-2 rounded-lg mb-3">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Stock bas !</span>
                  </div>
                )}

                <h3 className="font-bold text-lg text-gray-900 mb-2">{article.name}</h3>
                {article.description && (
                  <p className="text-sm text-gray-600 mb-3">{article.description}</p>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Stock:</span>
                    <span className={`font-bold ${
                      article.quantity <= article.alert_threshold ? 'text-red-600' : 'text-gray-900'
                    }`}>
                      {article.quantity} unités
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Prix d'achat:</span>
                    <span className="font-semibold text-gray-900">{formatXAF(article.prix_achat)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Prix de vente:</span>
                    <span className="font-semibold text-green-600">{formatXAF(article.prix_vente)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Bénéfice/unité:</span>
                    <span className="font-bold text-blue-600">
                      {formatXAF(article.prix_vente - article.prix_achat)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(article)}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <ArticleModal
          userId={userId}
          article={editingArticle}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
