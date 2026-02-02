import { useState, useEffect } from 'react';
import { X, Loader2, Search, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Article {
  id: string;
  name: string;
  quantity: number;
  prix_achat: number;
  prix_vente: number;
}

interface SaleModalProps {
  userId: string;
  onClose: () => void;
}

export default function SaleModal({ userId, onClose }: SaleModalProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [quantitySold, setQuantitySold] = useState(1);
  const [clientName, setClientName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadArticles();
  }, [userId]);

  const loadArticles = async () => {
    const { data } = await supabase
      .from('articles')
      .select('*')
      .eq('user_id', userId)
      .gt('quantity', 0)
      .order('name');
    setArticles(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!selectedArticle) {
      setError('Veuillez sélectionner un article');
      setLoading(false);
      return;
    }

    if (quantitySold <= 0) {
      setError('La quantité doit être supérieure à 0');
      setLoading(false);
      return;
    }

    if (quantitySold > selectedArticle.quantity) {
      setError(`Stock insuffisant ! (${selectedArticle.quantity} disponibles)`);
      setLoading(false);
      return;
    }

    const beneficeUnitaire = selectedArticle.prix_vente - selectedArticle.prix_achat;
    const beneficeTotal = beneficeUnitaire * quantitySold;
    const montantTotal = selectedArticle.prix_vente * quantitySold;

    const saleData = {
      user_id: userId,
      article_id: selectedArticle.id,
      quantity_sold: quantitySold,
      prix_vente_unitaire: selectedArticle.prix_vente,
      prix_achat_unitaire: selectedArticle.prix_achat,
      benefice_unitaire: beneficeUnitaire,
      benefice_total: beneficeTotal,
      montant_total: montantTotal,
      client_name: clientName,
      sale_date: new Date().toISOString(),
    };

    const { error: saleError } = await supabase
      .from('sales')
      .insert(saleData);

    if (saleError) {
      setError(saleError.message);
      setLoading(false);
      return;
    }

    const newQuantity = selectedArticle.quantity - quantitySold;
    const { error: updateError } = await supabase
      .from('articles')
      .update({ quantity: newQuantity })
      .eq('id', selectedArticle.id);

    if (updateError) {
      setError('Erreur lors de la mise à jour du stock');
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);

    setTimeout(() => {
      onClose();
    }, 2000);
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

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Vente enregistrée !</h2>
          <p className="text-gray-600">La vente a été enregistrée et le stock a été mis à jour.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Nouvelle vente</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rechercher un article *
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nom de l'article..."
                disabled={loading}
              />
            </div>
          </div>

          {!selectedArticle ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {filteredArticles.length === 0 ? (
                <p className="col-span-2 text-center text-gray-500 py-8">
                  Aucun article trouvé avec du stock disponible
                </p>
              ) : (
                filteredArticles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="text-left p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
                  >
                    <h3 className="font-bold text-gray-900">{article.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Stock: <span className="font-semibold">{article.quantity}</span> unités
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      Prix: <span className="font-bold">{formatXAF(article.prix_vente)}</span>
                    </p>
                  </button>
                ))
              )}
            </div>
          ) : (
            <>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{selectedArticle.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Stock disponible: <span className="font-semibold">{selectedArticle.quantity}</span> unités
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      Prix unitaire: <span className="font-bold">{formatXAF(selectedArticle.prix_vente)}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Changer
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantité vendue *
                  </label>
                  <input
                    type="number"
                    value={quantitySold}
                    onChange={(e) => setQuantitySold(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="1"
                    min="1"
                    max={selectedArticle.quantity}
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du client (optionnel)
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Jean Dupont"
                    disabled={loading}
                  />
                </div>
              </div>

              {quantitySold > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-6">
                  <h3 className="font-bold text-gray-900 mb-3">Récapitulatif</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Montant total:</span>
                      <span className="font-bold text-gray-900">
                        {formatXAF(selectedArticle.prix_vente * quantitySold)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Coût d'achat:</span>
                      <span className="font-semibold text-gray-700">
                        {formatXAF(selectedArticle.prix_achat * quantitySold)}
                      </span>
                    </div>
                    <div className="border-t-2 border-green-300 pt-2 flex justify-between">
                      <span className="font-bold text-gray-900">Bénéfice:</span>
                      <span className="font-bold text-2xl text-green-600">
                        {formatXAF((selectedArticle.prix_vente - selectedArticle.prix_achat) * quantitySold)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {selectedArticle && (
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                disabled={loading}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-amber-500 text-white px-4 py-3 rounded-lg hover:from-blue-700 hover:to-amber-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enregistrement...
                  </>
                ) : (
                  'Enregistrer la vente'
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
