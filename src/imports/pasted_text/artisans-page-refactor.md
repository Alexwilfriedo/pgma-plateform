Tu dois faire évoluer le PGMA existant en ajoutant une **nouvelle page “Artisans”** distincte de la page **“Dossiers artisans”**.

## Important — Ne pas refaire toute la plateforme

Le rendu actuel est meilleur, donc il ne faut **pas repartir de zéro**.

Je veux une **évolution ciblée** du produit actuel avec 2 objectifs :

1. **Créer une vraie page “Artisans”** distincte de “Dossiers artisans”
2. **Recontextualiser toute la plateforme sur la Côte d’Ivoire**

---

## 1. Nouvelle distinction produit à respecter

### A. Dossiers artisans

Cette page reste la vue **administrative / instruction** :

* dossiers en brouillon
* dossiers soumis
* dossiers à corriger
* dossiers validés
* dossiers rejetés
* décisions de validation

Elle sert au **traitement des dossiers**.

### B. Artisans

Je veux une **nouvelle page dédiée “Artisans”** qui sert de **registre opérationnel des artisans présents dans le système**.

Elle doit rassembler tous les artisans déjà intégrés dans l’écosystème, qu’ils soient :

* indépendants
* rattachés à une structure
* visibles publiquement ou non
* à jour ou non de cotisation
* avec ou sans carte
* liés ou non à Mon Artisan Pro / Mon Artisan Pro Business

Cette page doit être pensée comme la **vue centrale de gestion des artisans**.

---

## 2. Objectif de la nouvelle page “Artisans”

La page “Artisans” doit permettre à un agent ou superviseur de :

* retrouver rapidement un artisan ;
* comprendre son statut global dans l’écosystème ;
* voir s’il est indépendant ou rattaché ;
* voir son état administratif ;
* voir son état de conformité ;
* voir sa situation carte ;
* voir sa situation cotisation ;
* comprendre son lien éventuel avec Mon Artisan Pro ou Pro Business ;
* accéder rapidement à sa fiche détaillée.

En résumé :

**Dossiers artisans = gestion du flux administratif**
**Artisans = gestion du registre vivant des artisans**

---

## 3. Ce que doit contenir la page “Artisans”

### Vue liste principale

Créer une page liste/table très lisible avec :

* nom et prénom
* métier principal
* spécialité
* localisation
* type de situation :

  * indépendant
  * rattaché à une structure
* structure liée si applicable
* statut dossier
* statut publiabilité
* statut cotisation
* statut carte
* statut activité / compte
* date de dernière mise à jour
* actions rapides

### Filtres obligatoires

* recherche texte
* métier
* spécialité
* zone / ville / commune
* statut dossier
* statut publiabilité
* statut cotisation
* statut carte
* artisan indépendant / rattaché
* structure liée
* compte Pro actif / non actif
* visible publiquement / non visible

### Actions rapides

Depuis la liste, permettre :

* ouvrir la fiche artisan
* ouvrir le dossier administratif
* voir la structure liée
* voir la cotisation
* voir la carte
* suspendre / réactiver selon rôle
* accéder à l’historique

---

## 4. Fiche détail artisan

Créer une **page détail artisan** complète, structurée en sections ou tabs.

### Sections recommandées

#### 1. Identité

* nom
* prénom
* téléphone
* email si disponible
* identifiant artisan
* photo si applicable

#### 2. Métier

* métier principal
* spécialités
* zone d’intervention
* localisation

#### 3. Situation administrative

* statut dossier
* date d’enrôlement
* historique de validation
* niveau de complétude

#### 4. Visibilité publique

* publiable / non publiable
* visible dans Mon Artisan ou non
* raison de blocage si non publiable

#### 5. Situation structure

* indépendant ou rattaché
* structure liée
* historique de rattachement
* statut du consentement

#### 6. Cotisation

* statut à jour / non à jour
* échéance
* historique simplifié

#### 7. Carte Artisan

* non demandée / demandée / en vérification / en production / active / suspendue
* date de dernière évolution
* lien avec l’adhésion

#### 8. Liens écosystème

* compte Mon Artisan Pro actif ou non
* rattachement à Pro Business si concerné
* informations utiles de synchronisation

#### 9. Historique / audit

* décisions
* mises à jour
* changements sensibles

---

## 5. Logique métier importante

La page “Artisans” ne doit pas être une simple copie des dossiers.

Elle doit devenir la **vue unifiée de gestion artisan**, avec une logique plus proche d’un registre métier central.

Donc :

* un artisan peut exister même si son dossier n’est plus dans une file active ;
* un artisan peut être valide mais non publiable ;
* un artisan peut être rattaché à une structure ;
* un artisan peut être actif dans Mon Artisan Pro ;
* un artisan peut avoir une situation carte et cotisation indépendante de son statut dossier.

### Règle UX obligatoire

Toujours séparer visuellement :

* statut dossier
* statut publiabilité
* statut rattachement
* statut cotisation
* statut carte
* statut activité

Ne jamais résumer cela à un seul statut global.

---

## 6. Navigation à modifier

Dans la sidebar, ajoute clairement une nouvelle entrée :

* **Dossiers artisans**
* **Artisans**

Cette distinction doit être visible immédiatement.

### Logique de navigation attendue

* **Dossiers artisans** → traitement administratif
* **Artisans** → registre et pilotage opérationnel

---

## 7. Cohérence avec Mon Artisan Pro et Pro Business

Je veux que la page “Artisans” facilite la gestion transverse des artisans, qu’ils soient :

* artisans individuels utilisant Mon Artisan Pro
* membres d’une structure utilisant Mon Artisan Pro Business

La fiche artisan doit donc permettre de comprendre rapidement :

* s’il utilise Pro
* s’il est rattaché à une structure Business
* s’il est autonome ou encadré
* si ses statuts sont cohérents entre les systèmes

Même si les autres plateformes ne sont pas encore développées, prépare les bons points d’extension UX et data.

---

## 8. Recontextualisation obligatoire Côte d’Ivoire

Le produit doit être clairement orienté **Côte d’Ivoire**.

### À corriger dans tout le rendu

Je ne veux plus voir de villes africaines génériques ou hors Côte d’Ivoire comme :

* Dakar
* Bamako
* Accra
* Lomé
* Cotonou
* etc.

### Utiliser un contexte ivoirien réaliste

Remplace les données de démonstration par des références Côte d’Ivoire, par exemple :

#### Villes / localités

* Abidjan
* Yamoussoukro
* Bouaké
* San Pedro
* Korhogo
* Daloa
* Gagnoa
* Man
* Abengourou
* Bondoukou

#### Communes d’Abidjan

* Cocody
* Yopougon
* Abobo
* Treichville
* Marcory
* Koumassi
* Adjamé
* Plateau
* Port-Bouët

#### Formats utiles

* téléphone au format **+225**
* montants en **FCFA**
* labels administratifs cohérents avec la Côte d’Ivoire
* références institutionnelles ivoiriennes quand nécessaire

### Métiers d’exemple

Tu peux utiliser des métiers artisanaux réalistes dans le contexte ivoirien :

* menuisier
* plombier
* électricien
* mécanicien
* couturier
* coiffeuse
* maçon
* carreleur
* frigoriste
* soudeur

---

## 9. Direction UI

Conserver la nouvelle direction UI qui est meilleure que la précédente :

* style institutionnel
* desktop-first
* palette **vert + marron**
* rendu sobre et crédible

Mais applique-la aussi à la nouvelle page “Artisans”.

### La page “Artisans” doit ressembler à

* une vraie vue registre / gestion métier
* une interface plus opérationnelle que décorative
* un écran utile pour piloter un portefeuille d’artisans

---

## 10. Données démo à créer

Ajoute un jeu de données réaliste Côte d’Ivoire avec :

* artisans indépendants
* artisans rattachés à une structure
* artisans avec dossier validé mais non publiable
* artisans avec cotisation à jour
* artisans en retard
* artisans avec carte active / en production / non demandée
* artisans liés à une structure de type garage / atelier / salon

Exemples de profils réalistes :

* Koffi Yao — menuisier — Yopougon
* Awa Koné — couturière — Bouaké
* Moussa Traoré — mécanicien — Treichville
* N’Guessan Affoué — coiffeuse — Cocody
* Kouamé Brou — plombier — Abobo

---

## 11. Attendu technique

Je veux que tu :

1. ajoutes la nouvelle entrée de navigation ;
2. crées la page liste “Artisans” ;
3. crées la page détail “Artisan” ;
4. lies correctement cette page avec :

   * dossiers
   * structures
   * cotisations
   * carte
5. remplaces les données démo non ivoiriennes ;
6. gardes l’architecture existante propre.

---

## 12. Ce que tu dois faire dans l’ordre

### Étape 1

Explique comment tu distingues :

* Dossiers artisans
* Artisans

### Étape 2

Propose la structure de la nouvelle page :

* liste
* filtres
* détail
* navigation

### Étape 3

Mets à jour les données de démonstration pour la Côte d’Ivoire.

### Étape 4

Implémente la nouvelle page et les écrans liés.

### Étape 5

Vérifie la cohérence UX entre :

* dossier
* registre artisan
* structure
* cotisation
* carte

## Important

Ne casse pas le travail déjà amélioré.
Il s’agit d’une **évolution fonctionnelle et contextuelle**, pas d’une refonte totale.

Le résultat final doit mieux refléter :

* le fonctionnement réel du PGMA ;
* la gestion métier des artisans ;
* et le contexte **ivoirien**.
