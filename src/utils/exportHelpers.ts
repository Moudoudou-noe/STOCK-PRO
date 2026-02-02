export const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};

export const formatXAF = (amount: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0,
  }).format(amount / 100);
};

export const exportArticlesToCSV = (articles: any[]) => {
  const data = articles.map(article => ({
    'Nom': article.name,
    'Description': article.description || '-',
    'Quantité': article.quantity,
    'Prix Achat (FCFA)': article.prix_achat / 100,
    'Prix Vente (FCFA)': article.prix_vente / 100,
    'Bénéfice Unitaire (FCFA)': (article.prix_vente - article.prix_achat) / 100,
    'Seuil Alerte': article.alert_threshold,
  }));

  exportToCSV(data, 'articles_stock');
};

export const exportSalesToCSV = (sales: any[]) => {
  const data = sales.map(sale => ({
    'Date': new Date(sale.sale_date).toLocaleDateString('fr-FR'),
    'Article': sale.articles?.name || 'N/A',
    'Client': sale.client_name || '-',
    'Quantité': sale.quantity_sold,
    'Prix Unitaire (FCFA)': sale.prix_vente_unitaire / 100,
    'Montant Total (FCFA)': sale.montant_total / 100,
    'Bénéfice (FCFA)': sale.benefice_total / 100,
  }));

  exportToCSV(data, 'ventes');
};
