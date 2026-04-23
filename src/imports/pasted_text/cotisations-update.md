Fais une **évolution ciblée** de la page **Cotisations** du PGMA existant, sans refonte complète de toute la plateforme.

## Objectif

Améliorer la page **Cotisations** pour qu’elle reflète mieux la logique métier d’une **cotisation annuelle artisan de 15 000 FCFA**, avec :

* une gestion plus claire des échéances ;
* une meilleure lecture des statuts de paiement ;
* un **mécanisme comptable paramétrable de ventilation des fonds** ;
* une **gestion des reversements** vers :

  * **CNPS**
  * **CMU**
  * **DGI**
  * **Fonds de prévoyance**

Cette page doit devenir plus crédible dans un contexte de **démonstration institutionnelle**.

---

## 1. Corrections obligatoires de contexte

### Monnaie

Remplacer toute logique ou donnée non ivoirienne par :

* **FCFA**
* format monétaire cohérent Côte d’Ivoire

### Montant de référence

La cotisation annuelle de démonstration doit être basée sur :

* **15 000 FCFA par artisan et par an**

Ce montant doit être visible dans l’interface comme base standard de la cotisation annuelle.

---

## 2. Nouveau positionnement de la page Cotisations

La page ne doit plus seulement afficher :

* échéance
* payé / impayé
* rapprochement

Elle doit maintenant couvrir **3 niveaux de lecture** :

### A. Niveau 1 — Cotisation artisan

Suivi de la cotisation annuelle individuelle :

* montant dû
* montant payé
* statut
* échéance
* retard
* rapprochement

### B. Niveau 2 — Ventilation comptable

Pour chaque cotisation payée, le système doit pouvoir montrer la **répartition comptable des fonds** selon des règles configurables.

### C. Niveau 3 — Reversements institutionnels

Le système doit permettre de suivre les reversements destinés à :

* CNPS
* CMU
* DGI
* Fonds de prévoyance

---

## 3. Logique métier à implémenter

### Base métier

Chaque cotisation annuelle artisan = **15 000 FCFA**

### Après paiement

Le paiement d’une cotisation doit pouvoir être :

* encaissé
* rapproché
* ventilé selon des règles de répartition
* intégré dans un cycle de reversement

### Règle importante

Ne **hardcode** pas des montants fixes de ventilation dans la logique produit.

Je veux un **moteur de calcul paramétrable**.

---

## 4. Ajouter un moteur de ventilation paramétrable

Créer une logique configurable de ventilation comptable.

### Le système doit permettre de définir des règles comme :

* % ou montant pour CNPS
* % ou montant pour CMU
* % ou montant pour DGI
* % ou montant pour Fonds de prévoyance
* éventuel reliquat / part programme / part opérateur si nécessaire pour la démonstration

### Exigence produit

La logique doit être :

* **paramétrable**
* **lisible**
* **simulable**
* **non codée en dur dans l’UI**

### À prévoir

Créer une structure de configuration de type :

* clé de répartition
* type de calcul :

  * pourcentage
  * montant fixe
* ordre d’application
* statut actif / inactif
* date de prise d’effet

---

## 5. Ajouter la notion de reversement

Créer une logique de **reversement** pour les fonds ventilés.

### Le système doit permettre de suivre :

* montant à reverser par organisme ;
* montant déjà reversé ;
* montant restant à reverser ;
* statut du reversement ;
* date prévue ;
* date effective ;
* référence de reversement ;
* lot de reversement / batch si nécessaire.

### Organismes à couvrir

* CNPS
* CMU
* DGI
* Fonds de prévoyance

### Statuts de reversement

Prévoir au minimum :

* à reverser
* en préparation
* programmé
* reversé
* partiellement reversé
* en anomalie

---

## 6. Repenser l’UX de la page Cotisations

Je veux une page plus riche, plus utile et plus démo-compatible.

### La page doit comporter

#### Bloc 1 — KPI de tête

Exemples :

* cotisations annuelles attendues
* cotisations encaissées
* cotisations en retard
* total ventilé
* total reversé
* total restant à reverser

#### Bloc 2 — Vue cotisations artisans

Table principale avec :

* artisan
* numéro dossier
* période
* montant dû
* montant payé
* échéance
* date paiement
* mode de paiement
* statut cotisation
* statut rapprochement
* action détail

#### Bloc 3 — Vue ventilation comptable

Une section dédiée montrant comment les fonds sont répartis :

* CNPS
* CMU
* DGI
* Fonds de prévoyance
* autres postes si configurés

Cette vue peut être :

* un tableau de ventilation
* ou une carte de synthèse avec montants calculés

#### Bloc 4 — Vue reversements

Une section dédiée montrant :

* organisme
* montant dû au reversement
* montant reversé
* reste à reverser
* statut
* date
* référence

#### Bloc 5 — Paramétrage de la clé de répartition

Créer une sous-page ou drawer de configuration permettant de :

* définir les postes de ventilation
* définir leur mode de calcul
* modifier les clés
* activer / désactiver une règle

Même si c’est une démo, cette partie doit exister visuellement et logiquement.

---

## 7. Créer les nouvelles pages / vues liées

Je veux au minimum :

### A. Page Cotisations (liste principale)

Vue globale des cotisations annuelles

### B. Page détail d’une cotisation

Avec :

* informations artisan
* période
* paiement
* rapprochement
* ventilation détaillée
* reversements liés
* historique

### C. Vue / page Reversements

Une page dédiée ou un onglet dédié avec :

* lots de reversement
* reversements par organisme
* statuts
* suivi des anomalies

### D. Vue / page Paramétrage ventilation

Une page ou modal d’administration de la clé de répartition :

* organisme / poste
* type de règle
* valeur
* ordre
* date d’effet
* statut

---

## 8. Logique comptable démo à intégrer

Même si c’est une démo, je veux une logique crédible.

### À prévoir

* un paiement artisan génère un enregistrement de cotisation ;
* si rapproché, il alimente la ventilation ;
* la ventilation alimente des lignes de reversement ;
* les reversements peuvent être suivis par organisme ;
* les montants doivent rester cohérents entre :

  * total encaissé
  * total ventilé
  * total reversé
  * reste à reverser

### Contrôles à prévoir

* pas de reversement supérieur au montant ventilé ;
* détection d’écart ;
* gestion de paiement partiel ;
* gestion de rapprochement incomplet ;
* gestion d’anomalie si la somme ventilée n’est pas égale au montant encaissé.

---

## 9. États et statuts à afficher

### Cotisation

* à jour
* en retard
* impayée
* partiellement payée
* rapprochée
* en anomalie

### Ventilation

* non calculée
* calculée
* à valider
* validée
* en anomalie

### Reversement

* à reverser
* en préparation
* programmé
* reversé
* partiellement reversé
* en anomalie

---

## 10. Données démo à corriger

Créer des données de démonstration cohérentes avec la Côte d’Ivoire et la cotisation annuelle de 15 000 FCFA.

### Exemples attendus

* artisans à jour
* artisans en retard
* cotisations partiellement payées
* reversements CNPS en attente
* reversements CMU programmés
* reversements DGI déjà effectués
* reversements Fonds de prévoyance partiels

### Important

Plus de données non ivoiriennes.
Toujours utiliser :

* **FCFA**
* format date cohérent
* données artisans Côte d’Ivoire

---

## 11. Direction UI à conserver

Conserver la direction UI existante :

* style institutionnel
* palette vert + marron
* interface desktop-first
* tableaux lisibles
* rendu sobre

Mais enrichir la page pour qu’elle paraisse :

* plus robuste
* plus administrative
* plus crédible financièrement
* plus utile pour une démonstration ministérielle

---

## 12. Ce que tu dois faire dans l’ordre

### Étape 1

Analyser la page Cotisations actuelle et expliquer ses limites.

### Étape 2

Proposer une nouvelle structure fonctionnelle avec :

* cotisations
* ventilation
* reversements
* paramétrage

### Étape 3

Créer / mettre à jour les composants nécessaires.

### Étape 4

Implémenter :

* la page liste cotisations enrichie
* la page détail cotisation
* la vue reversements
* la vue paramétrage de la clé de répartition

### Étape 5

Mettre à jour les données démo en contexte ivoirien.

### Étape 6

Vérifier la cohérence globale des montants.

---

## Important

Ne fais pas une simple amélioration visuelle.

Je veux une **évolution fonctionnelle** qui rende la page **Cotisations** beaucoup plus crédible dans un contexte de démonstration, avec :

* cotisation annuelle de **15 000 FCFA**
* ventilation comptable paramétrable
* gestion des reversements
* lecture claire des flux financiers liés au programme
