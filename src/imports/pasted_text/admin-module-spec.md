Tu dois faire une **évolution ciblée** du module **Administration** du PGMA existant, sans refonte complète de toute la plateforme.

## Objectif

Concevoir et générer les pages d’administration suivantes, cohérentes avec le style actuel du PGMA :

* **Utilisateurs**
* **Rôles**
* **Configuration**
* **Import / Export**

Le PGMA est une **plateforme institutionnelle de gestion**.
Le module Administration doit donc ressembler à un **vrai back-office métier**, utilisé par des administrateurs et superviseurs pour piloter les accès, les règles et les flux administratifs.

---

## 1. Contraintes globales

### Direction UI à conserver

Conserver la direction actuelle :

* style institutionnel
* desktop-first
* palette **vert + marron**
* rendu sobre
* tables lisibles
* hiérarchie claire
* densité d’information réaliste

### À éviter

* interface consumer
* pages vides
* rendu pastel
* trop de décoratif
* logique startup

### Contexte obligatoire

La plateforme doit rester cohérente avec le contexte **Côte d’Ivoire** :

* villes ivoiriennes
* téléphones au format **+225**
* montants en **FCFA**
* labels institutionnels ivoiriens
* noms et directions réalistes

Exemples :

* Direction Nationale de l’Artisanat
* Chambre de Métiers d’Abidjan
* Antenne régionale de Bouaké
* Service enrôlement
* Service validation
* Service conformité
* Service financier

---

## 2. Structuration du module Administration

Conserver la famille :

### ADMINISTRATION

* Paramètres

  * Utilisateurs
  * Rôles
  * Configuration
  * Import / Export

Je veux exploiter cette sous-navigation pour en faire de **vraies pages fonctionnelles**.

---

## 3. Page “Utilisateurs”

Créer une vraie page de gestion des utilisateurs internes.

### Objectif

Permettre de :

* lister les utilisateurs ;
* rechercher ;
* filtrer ;
* voir leur niveau d’accès ;
* modifier leur statut ;
* consulter leur activité récente.

### Contenu attendu

#### KPI de tête

* total utilisateurs
* utilisateurs actifs
* utilisateurs suspendus
* administrateurs
* agents d’enrôlement
* agents de validation

#### Tableau principal

Colonnes recommandées :

* nom complet
* email
* téléphone
* rôle principal
* direction / service / entité
* localisation
* statut compte
* dernière connexion
* actions

#### Filtres

* recherche texte
* rôle
* statut
* service / direction
* ville / localisation

#### Actions

* voir détail
* modifier
* suspendre / réactiver
* réinitialiser mot de passe
* changer de rôle
* forcer déconnexion si pertinent

### Page détail utilisateur

Créer une fiche détail avec :

* identité
* coordonnées
* rôle(s)
* service / direction
* statut compte
* date création
* dernière connexion
* permissions clés
* historique d’activité récent
* journal d’actions administratives

---

## 4. Page “Rôles”

Créer une vraie page de gestion des rôles et permissions.

### Rôles minimum

* Administrateur
* Superviseur
* Agent d’enrôlement
* Agent de validation
* Agent financier / cotisations
* Lecteur / consultation
* Support / opérateur si pertinent

### Vue liste rôles

Afficher :

* nom du rôle
* description
* nombre d’utilisateurs affectés
* niveau d’accès
* statut
* actions

### Fiche détail rôle

Afficher :

* nom du rôle
* description
* nombre d’utilisateurs
* modules accessibles
* permissions sensibles
* historique si pertinent

### Matrice de permissions

Créer une matrice claire par module :

* Dashboard
* Recherche
* Dossiers artisans
* File de validation
* Artisans
* Entreprises artisanales
* Structures
* Cotisations
* Cartes Artisan
* Reporting
* Journal d’audit
* Administration

Pour chaque module, afficher des permissions du type :

* voir
* créer
* modifier
* valider
* suspendre
* exporter
* administrer

Je veux une matrice lisible, sobre, claire, pas une usine à gaz visuelle.

---

## 5. Page “Configuration”

Créer une vraie page de configuration générale du PGMA.

### Objectif

Permettre de piloter les paramètres structurants de la plateforme.

### Organiser la page en sections

#### A. Paramètres généraux

* nom de la plateforme
* entité porteuse
* email support
* numéro support
* fuseau horaire
* langue par défaut

#### B. Paramètres métier

* statuts activés
* règles de publiabilité
* règles de rattachement
* règles de cotisation
* règles Carte Artisan
* délais / SLA de validation

#### C. Paramètres financiers

* montant annuel de cotisation par défaut
* paramètres de ventilation comptable
* clés de répartition
* statuts de reversement
* organismes bénéficiaires :

  * CNPS
  * CMU
  * DGI
  * Fonds de prévoyance

#### D. Paramètres notifications

* email activé / désactivé
* SMS activé / désactivé
* modèles d’alerte
* notifications critiques

#### E. Paramètres synchronisation

* Mon Artisan
* Mon Artisan Pro
* Mon Artisan Pro Business
* statut de synchronisation
* règles ou logs visibles

### UX attendue

* sections claires
* cartes ou onglets
* formulaires propres
* actions enregistrer / annuler
* indicateur de dernière modification si possible

---

## 6. Page “Import / Export”

Créer une vraie page administrative de gestion des imports et exports.

### Objectif

Permettre de :

* lancer un import ;
* suivre son statut ;
* voir les erreurs ;
* exporter des données administratives.

### Imports à prévoir

* import artisans
* import structures
* import entreprises artisanales
* import référentiel métiers
* import cotisations
* import utilisateurs si pertinent

### Exports à prévoir

* export artisans
* export dossiers
* export structures
* export cotisations
* export cartes
* export audit / logs
* export reporting

### Contenu attendu

#### Bloc 1 — Lancer un import

* type d’import
* upload fichier
* aperçu du fichier
* validation
* statut de traitement

#### Bloc 2 — Historique des imports

Colonnes :

* type
* fichier
* date
* initié par
* statut
* nombre de lignes
* nombre d’erreurs
* action détail

#### Bloc 3 — Exports

* type d’export
* filtres
* format
* bouton générer
* historique des exports

#### Bloc 4 — Détail d’un import

* résumé
* lignes valides
* lignes rejetées
* motifs d’erreur
* téléchargement du rapport d’erreur

Je veux un vrai module de **gestion de flux administratifs**, pas une page avec deux boutons.

---

## 7. Données de démonstration

Créer des données réalistes pour :

* utilisateurs actifs
* utilisateurs suspendus
* différents rôles
* directions / antennes régionales
* historiques d’import
* exports récents
* configurations métier réalistes

Exemples de noms :

* Mariam Koné
* Ibrahima Kouyaté
* Yao Kouassi
* Sylvie Aboua
* Brahima Ouattara
* Adja Traoré

---

## 8. Ce que tu dois produire dans l’ordre

### Étape 1

Analyser le module Administration actuel et expliquer ses limites.

### Étape 2

Proposer la structure fonctionnelle des 4 pages :

* Utilisateurs
* Rôles
* Configuration
* Import / Export

### Étape 3

Créer les pages liste et les vues détail pertinentes.

### Étape 4

Ajouter des données de démonstration cohérentes avec la Côte d’Ivoire.

### Étape 5

Vérifier la cohérence UX, navigation, permissions et lisibilité.

---

## Important

Ne refais pas toute la plateforme.
Il s’agit d’une **extension fonctionnelle ciblée** du module Administration.

Le résultat final doit donner l’impression d’un **vrai back-office institutionnel administrable**, cohérent avec le reste du PGMA.
