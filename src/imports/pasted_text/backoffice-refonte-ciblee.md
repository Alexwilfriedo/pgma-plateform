Fais une **évolution ciblée** du PGMA existant, sans refonte complète.

## Objectif

Corriger la structuration fonctionnelle du back-office en :

1. déplaçant **Artisans** dans la bonne famille de navigation ;
2. supprimant la page autonome **Rattachements** du MVP ;
3. créant les **pages détail métier** de :

   * **Artisan**
   * **Entreprise artisanale**
   * **Structure artisanale**

Le rendu actuel est bon globalement.
Je veux une amélioration structurante, pas une reconstruction totale.

---

## 1. Correction de navigation

### Nouvelle logique obligatoire

#### ENRÔLEMENT

* Dossiers artisans
* File de validation

#### GESTION

* Artisans
* Entreprises artisanales
* Structures

#### FINANCIER

* Cotisations
* Cartes Artisan

#### RAPPORTS

* Reporting
* Journal d’audit

### Actions à faire

* déplacer **Artisans** de **Enrôlement** vers **Gestion**
* retirer **Rattachements** de la sidebar principale

---

## 2. Logique produit à respecter

### Enrôlement

Cette famille sert à gérer :

* les dossiers en cours
* les soumissions
* les validations
* les corrections
* les rejets

### Gestion

Cette famille sert à gérer le **registre vivant** :

* artisans
* entreprises artisanales
* structures

### Règle clé

* **Dossiers artisans** = vue administrative du flux
* **Artisans** = registre opérationnel des artisans déjà présents dans l’écosystème

---

## 3. Supprimer la page autonome “Rattachements”

Je ne veux plus d’écran dédié “Rattachements” dans le MVP.

### À la place

Les informations de rattachement doivent être visibles :

* dans la **fiche Artisan**
* dans la **fiche Structure**

La logique doit devenir :

* je consulte un artisan → je vois son rattachement
* je consulte une structure → je vois les artisans rattachés

---

## 4. Créer la page détail Artisan

Créer une vraie **fiche détail artisan**.

### Elle doit contenir

#### A. Identité

* nom
* prénom
* téléphone
* email si disponible
* identifiant artisan
* date d’enrôlement

#### B. Métier

* métier principal
* spécialités
* secteur
* zone d’intervention
* localisation

#### C. Statuts

Toujours séparés visuellement :

* statut dossier
* statut publiabilité
* statut cotisation
* statut carte
* statut activité / Pro
* statut rattachement

#### D. Situation de rattachement

* indépendant ou rattaché
* structure liée
* date de rattachement
* historique
* statut consentement
* lien vers fiche structure

#### E. Cotisation

* à jour / non à jour
* échéance
* montant
* historique simplifié

#### F. Carte Artisan

* non demandée
* demandée
* en vérification
* en production
* active
* suspendue

#### G. Écosystème

* compte Mon Artisan Pro actif ou non
* lien Business si applicable
* visibilité publique ou non

#### H. Historique / audit

* validations
* corrections
* changements de statut
* événements critiques

---

## 5. Créer la page détail Entreprise artisanale

Créer une vraie **fiche détail entreprise artisanale**.

### Elle doit contenir

#### A. Informations générales

* raison sociale / nom commercial
* identifiant
* date de création
* forme juridique
* secteur d’activité
* localisation
* contact principal

#### B. Statut

* active / suspendue
* visible / non visible
* niveau de complétude

#### C. Responsable

* nom
* téléphone
* email
* lien éventuel avec un artisan

#### D. Artisans liés

* nombre d’artisans liés
* liste résumée
* liens vers fiches artisans

#### E. Présence marché

* métiers couverts
* zone d’activité
* visibilité publique
* éléments de confiance

#### F. Historique

* création
* mises à jour
* suspensions
* décisions administratives

### Message métier à afficher

**Entreprise artisanale = vitrine marché / visibilité publique**

---

## 6. Créer la page détail Structure artisanale

Créer une vraie **fiche détail structure artisanale**.

### Elle doit contenir

#### A. Informations générales

* nom de la structure
* identifiant
* type :

  * chambre des métiers
  * fédération
  * groupement
  * coopérative
* localisation
* contact principal
* responsable

#### B. Statut structure

* active / inactive
* nombre de membres
* niveau de conformité

#### C. Membres / artisans rattachés

* liste des artisans rattachés
* état du rattachement
* statut cotisation
* statut carte
* lien vers fiche artisan

#### D. Vue conformité

* artisans à jour
* artisans non à jour
* cartes en attente
* dossiers en anomalie

#### E. Activité administrative

* rattachements validés
* rattachements en attente
* incidents / anomalies

#### F. Historique / audit

* créations
* rattachements
* mises à jour
* décisions de gestion

### Message métier à afficher

**Structure artisanale = gestion interne / conformité / encadrement**

---

## 7. Cohérence UX obligatoire

Les pages de gestion doivent toutes suivre la même logique :

* header clair
* sous-titre métier
* KPI utiles
* contenu structuré
* statuts lisibles
* liens croisés entre objets
* pas de surcharge décorative
* pas de vide inutile

### Important

Ne jamais fusionner les statuts.
Toujours séparer :

* dossier
* publiabilité
* rattachement
* cotisation
* carte
* activité

---

## 8. Liens croisés entre les objets

Je veux une navigation métier connectée :

* depuis un **Artisan** → voir sa **Structure** et éventuellement son **Entreprise**
* depuis une **Structure** → voir les **Artisans rattachés**
* depuis une **Entreprise artisanale** → voir les **Artisans liés**

Le PGMA doit donner une impression de **registre métier connecté**, pas de pages isolées.

---

## 9. Contexte ivoirien obligatoire

Conserve et renforce le contexte **Côte d’Ivoire** partout.

### Utiliser uniquement des données ivoiriennes

* Abidjan
* Bouaké
* San Pedro
* Korhogo
* Yamoussoukro
* Daloa
* Gagnoa
* Man
* Abengourou
* Bondoukou

### Communes d’Abidjan

* Cocody
* Yopougon
* Abobo
* Treichville
* Marcory
* Koumassi
* Adjamé
* Plateau
* Port-Bouët

### Formats

* téléphone en **+225**
* montants en **FCFA**
* libellés institutionnels cohérents Côte d’Ivoire

Ne réintroduis aucune ville non ivoirienne.

---

## 10. UI à conserver

Conserver la direction actuelle :

* plateforme institutionnelle
* desktop-first
* palette **vert + marron**
* tables lisibles
* rendu sobre et crédible

Appliquer cette même qualité aux nouvelles fiches détail.

---

## 11. Ce que tu dois faire dans l’ordre

### Étape 1

Mettre à jour la navigation :

* déplacer **Artisans** dans **Gestion**
* retirer **Rattachements**

### Étape 2

Expliquer brièvement la nouvelle logique produit :

* Enrôlement = flux administratif
* Gestion = registre vivant

### Étape 3

Créer les pages détail :

* Artisan
* Entreprise artisanale
* Structure artisanale

### Étape 4

Créer les liens croisés entre les objets

### Étape 5

Vérifier la cohérence UX / métier / navigation

## Important

Ne refais pas toute la plateforme.
Il s’agit d’une **évolution ciblée**, propre et cohérente avec l’existant.

Le résultat final doit mieux refléter :

* le fonctionnement réel du PGMA ;
* la distinction entre enrôlement et gestion ;
* et une navigation plus juste pour un usage institutionnel.
