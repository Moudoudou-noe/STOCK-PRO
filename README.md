# StockPro XAF - Gestion de Stock Intelligente

Une plateforme web moderne pour la gestion de stock des commerçants congolais, avec calculs automatiques des bénéfices en FCFA (XAF).

## Fonctionnalités Principales

### Authentification Sécurisée
- Inscription et connexion avec email/mot de passe
- Profil business personnalisable
- Données isolées par utilisateur

### Gestion des Articles
- Ajout, modification et suppression d'articles
- Suivi du stock en temps réel
- Alertes automatiques de stock bas
- Prix d'achat et de vente en FCFA
- Calcul automatique des bénéfices unitaires

### Enregistrement des Ventes
- Interface intuitive pour enregistrer les ventes
- Déduction automatique du stock
- Calcul automatique des bénéfices : `Bénéfice = (Prix Vente - Prix Achat) × Quantité`
- Historique complet avec filtres (jour/semaine/mois)
- Nom du client optionnel

### Dashboard Analytique
- KPIs en temps réel
  - Total des articles en stock
  - Bénéfice du jour avec nombre de ventes
  - Bénéfice de la semaine
  - Alertes de stock bas
- Cartes statistiques colorées
- Bénéfice mensuel mis en avant

### Gamification
- Système de badges pour encourager les ventes
  - "Première Vente" - Pour votre première vente
  - "Vendeur Actif" - 10 ventes réalisées
  - "Vendeur Elite" - 100 ventes (champion!)
- Affichage des badges dans le dashboard

### Exports Professionnels
- Export CSV des articles (stock, prix, bénéfices)
- Export CSV des ventes (historique complet)
- Données formatées avec en-têtes en français
- Encodage UTF-8 pour les caractères spéciaux

### Design Bleu-Or "Congo"
- Thème inspiré des couleurs du Congo
- Gradients bleu marine (Pointe-Noire) vers or (richesse)
- Animations fluides et transitions
- Interface responsive (mobile/tablette/desktop)

## Technologies Utilisées

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Base de données**: Supabase (PostgreSQL)
- **Authentification**: Supabase Auth
- **Icônes**: Lucide React
- **Build**: Vite

## Structure de la Base de Données

### Tables Principales

**profiles**
- Profils utilisateurs avec nom du commerce
- Préférences de thème

**articles**
- Articles avec stock et prix
- Prix stockés en centimes (×100) pour précision
- Seuil d'alerte configurable

**sales**
- Historique des ventes
- Calculs automatiques de bénéfices
- Référence à l'article vendu

**badges**
- Badges gagnés par l'utilisateur
- Système de gamification

### Sécurité
- Row Level Security (RLS) activé sur toutes les tables
- Chaque utilisateur accède uniquement à ses propres données
- Authentification requise pour toutes les opérations

## Formules de Calcul

### Bénéfice Unitaire
```
Bénéfice Unitaire = Prix de Vente - Prix d'Achat
```

### Bénéfice Total d'une Vente
```
Bénéfice Total = Bénéfice Unitaire × Quantité Vendue
```

### Montant Total
```
Montant Total = Prix de Vente × Quantité Vendue
```

## Validation des Données

- Prix d'achat et de vente > 0 FCFA (obligatoire)
- Quantité de stock ≥ 0
- Vérification du stock disponible avant vente
- Confirmation si prix de vente < prix d'achat

## Fonctionnalités de Sécurité

- Mot de passe minimum 6 caractères
- Confirmation du mot de passe lors de l'inscription
- Données chiffrées en transit (HTTPS)
- Isolation complète des données entre utilisateurs
- Logs d'audit (Supabase)

## Installation et Déploiement

1. Cloner le projet
2. Installer les dépendances: `npm install`
3. Configurer les variables d'environnement (voir .env.example)
4. Lancer en développement: `npm run dev`
5. Build pour production: `npm run build`

## Variables d'Environnement

Créer un fichier `.env` avec:

```
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_clé_anon
```

## Prix en FCFA

Tous les montants sont en Francs CFA (XAF):
- Stockés en centimes (×100) pour éviter les erreurs d'arrondi
- Affichés formatés avec le symbole FCFA
- Taux de change automatique si besoin: 1€ = 655.957 XAF

## Support Multi-Utilisateurs

- Chaque commerçant a son propre compte isolé
- Pas de partage de données entre utilisateurs
- Possibilité de créer plusieurs comptes pour différents commerces

## Responsive Design

L'interface s'adapte automatiquement à tous les écrans:
- Mobile: Navigation par menu hamburger
- Tablette: Layout optimisé
- Desktop: Vue complète avec sidebar

## Développé pour les Commerçants Congolais

Cette application a été conçue spécifiquement pour répondre aux besoins des PME et commerçants de Pointe-Noire et du Congo, avec:
- Interface en français
- Monnaie locale (FCFA/XAF)
- Simplicité d'utilisation
- Fonctionnalités essentielles sans complexité inutile
- Base de données cloud pour ne jamais perdre vos données

---

Développé avec ❤️ pour les entrepreneurs du Congo
