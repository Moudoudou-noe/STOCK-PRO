# Guide d'Utilisation - StockPro XAF

## Premiers Pas

### 1. Créer un Compte
1. Cliquez sur "Créer un compte"
2. Entrez le nom de votre commerce (ex: "Boutique Elite Pointe-Noire")
3. Entrez votre email
4. Créez un mot de passe sécurisé (minimum 6 caractères)
5. Confirmez votre mot de passe
6. Cliquez sur "Créer mon compte"

### 2. Se Connecter
1. Entrez votre email
2. Entrez votre mot de passe
3. Cliquez sur "Se connecter"

## Utilisation Quotidienne

### Ajouter des Articles

1. Cliquez sur "Articles" dans le menu latéral
2. Cliquez sur "Nouvel Article"
3. Remplissez le formulaire :
   - **Nom** : Le nom de votre article (ex: "Samsung Galaxy A54")
   - **Description** : (Optionnel) Détails supplémentaires
   - **Quantité** : Nombre d'unités en stock (ex: 10)
   - **Seuil d'alerte** : Niveau de stock pour recevoir une alerte (défaut: 10)
   - **Prix d'achat** : Prix auquel vous avez acheté l'article en FCFA (ex: 250000)
   - **Prix de vente** : Prix auquel vous vendez l'article en FCFA (ex: 300000)
4. Le bénéfice par unité est calculé automatiquement
5. Cliquez sur "Ajouter"

**Astuce** : Le système vous alertera si le prix de vente est inférieur au prix d'achat

### Enregistrer une Vente

1. Cliquez sur "Ventes" dans le menu latéral
2. Cliquez sur "Nouvelle Vente"
3. Recherchez l'article vendu (tapez le nom)
4. Cliquez sur l'article dans la liste
5. Entrez la quantité vendue
6. (Optionnel) Entrez le nom du client
7. Vérifiez le récapitulatif (montant total et bénéfice)
8. Cliquez sur "Enregistrer la vente"

**Le système fait automatiquement** :
- Déduit la quantité vendue du stock
- Calcule le bénéfice de la vente
- Enregistre la vente dans l'historique
- Met à jour les statistiques

**Important** : Vous ne pouvez pas vendre plus que la quantité en stock

### Consulter le Dashboard

Le tableau de bord affiche en temps réel :

**KPIs Principaux**
- **Articles** : Nombre total d'articles et unités en stock
- **Bénéfice Aujourd'hui** : Bénéfice réalisé aujourd'hui + nombre de ventes
- **Cette Semaine** : Bénéfice des 7 derniers jours
- **Alertes Stock** : Nombre d'articles nécessitant un réapprovisionnement

**Bénéfice du Mois** : Total des bénéfices du mois en cours

**Vos Badges** : Badges gagnés automatiquement
- 🏆 "Première Vente" - Votre première vente
- ⭐ "Vendeur Actif" - 10 ventes réalisées
- 👑 "Vendeur Elite" - 100 ventes réalisées !

**Prédictions IA** (apparaît si vous avez des ventes) :
- Alertes de rupture de stock imminente
- Articles à réapprovisionner en priorité
- Tendances de ventes hebdomadaires

### Exporter les Données

**Pour exporter vos articles** :
1. Allez dans "Articles"
2. Cliquez sur "Exporter CSV"
3. Un fichier CSV sera téléchargé avec tous vos articles

**Pour exporter vos ventes** :
1. Allez dans "Ventes"
2. (Optionnel) Filtrez par période (Aujourd'hui/Cette semaine/Ce mois)
3. Cliquez sur "Exporter CSV"
4. Un fichier CSV sera téléchargé avec l'historique

**Contenu des exports** :
- **Articles** : Nom, description, quantité, prix achat, prix vente, bénéfice unitaire
- **Ventes** : Date, article, client, quantité, montant, bénéfice

## Gestion des Articles

### Modifier un Article

1. Allez dans "Articles"
2. Trouvez l'article à modifier
3. Cliquez sur "Modifier"
4. Modifiez les informations
5. Cliquez sur "Mettre à jour"

**Cas d'usage courants** :
- Ajuster les prix
- Mettre à jour le stock après réapprovisionnement
- Modifier le seuil d'alerte

### Supprimer un Article

1. Allez dans "Articles"
2. Trouvez l'article à supprimer
3. Cliquez sur "Supprimer"
4. Confirmez la suppression

**Attention** : Cette action est irréversible !

### Comprendre les Alertes

**Article avec fond rouge** : Le stock est en dessous du seuil d'alerte
- Badge "Stock bas !" affiché
- Action recommandée : Réapprovisionner rapidement

## Historique des Ventes

### Filtrer les Ventes

Utilisez les boutons de filtre :
- **Tout** : Affiche toutes les ventes
- **Aujourd'hui** : Ventes du jour
- **Cette semaine** : Ventes des 7 derniers jours
- **Ce mois** : Ventes des 30 derniers jours

### Comprendre les Statistiques

**Bénéfice Total** (carte verte) : Somme de tous les bénéfices pour la période filtrée

**Chiffre d'Affaires** (carte bleue) : Montant total des ventes (sans déduire les coûts)

**Tableau des ventes** :
- **Date** : Date et heure de la vente
- **Article** : Nom de l'article vendu
- **Client** : Nom du client (si renseigné)
- **Qté** : Quantité vendue
- **Montant** : Prix de vente total (Quantité × Prix unitaire)
- **Bénéfice** : Bénéfice réalisé (en vert)

## Astuces et Bonnes Pratiques

### 1. Définir des Seuils d'Alerte Appropriés
- Articles à rotation rapide : Seuil plus élevé (ex: 20)
- Articles à rotation lente : Seuil plus bas (ex: 5)

### 2. Utiliser les Noms de Clients
- Facilite le suivi des ventes récurrentes
- Permet d'identifier vos meilleurs clients

### 3. Exporter Régulièrement
- Faites des exports mensuels pour vos archives
- Utilisez les exports pour votre comptabilité

### 4. Vérifier les Prédictions IA
- Consultez régulièrement les prédictions
- Anticipez vos réapprovisionnements

### 5. Surveiller les KPIs
- Vérifiez votre dashboard chaque jour
- Comparez les bénéfices semaine par semaine

## Sécurité et Données

### Protection de vos Données
- Vos données sont stockées sur des serveurs cloud sécurisés
- Chaque utilisateur a ses propres données isolées
- Personne d'autre ne peut voir vos articles ou ventes
- Backups automatiques quotidiens

### Mot de Passe Oublié
Si vous oubliez votre mot de passe :
1. (Fonctionnalité à venir dans une prochaine version)
2. En attendant, contactez le support

### Déconnexion
Pour vous déconnecter :
1. Cliquez sur le bouton "Déconnexion" en haut à droite
2. Vous serez redirigé vers la page de connexion

## Questions Fréquentes

**Q: Puis-je avoir plusieurs commerces sur le même compte ?**
R: Non, chaque commerce doit avoir son propre compte séparé pour des raisons de sécurité et d'isolation des données.

**Q: Que se passe-t-il si j'enregistre une vente par erreur ?**
R: Pour l'instant, contactez le support. Une fonction d'annulation de vente sera ajoutée prochainement.

**Q: Les prix doivent-ils être en FCFA ?**
R: Oui, l'application est conçue pour les FCFA (XAF). Ne pas inclure le symbole, juste le montant.

**Q: Puis-je ajouter des photos d'articles ?**
R: Cette fonctionnalité sera ajoutée dans une prochaine version.

**Q: Comment obtenir plus de badges ?**
R: Les badges sont gagnés automatiquement en atteignant certains paliers de ventes (1, 10, 100 ventes).

**Q: Les exports sont-ils compatibles avec Excel ?**
R: Oui, les fichiers CSV s'ouvrent directement dans Excel, Google Sheets, etc.

**Q: Puis-je utiliser l'application sur mobile ?**
R: Oui, l'interface est responsive et fonctionne sur mobile, tablette et ordinateur.

## Support

Pour toute question ou problème :
- Email : support@stockpro-xaf.com (à configurer)
- Vérifiez d'abord ce guide d'utilisation

---

Bon commerce avec StockPro XAF ! 🇨🇬
