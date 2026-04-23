Tu es un **Staff Product Engineer / Senior Full-Stack Engineer**.
Ta mission est de **concevoir et générer une nouvelle version du MVP de la plateforme PGMA** (**Plateforme de Gestion des Métiers de l’Artisanat**), en repartant sur une base propre.

## Important — Contexte de reprise

Le premier rendu n’était **pas satisfaisant**.

Les problèmes identifiés :

* interface trop “consumer” et pas assez institutionnelle ;
* direction visuelle trop douce / trop pastel ;
* rendu peu crédible pour une plateforme métier administrative ;
* mode de connexion inadapté ;
* dashboard trop vide et peu professionnel ;
* manque de cohérence avec l’univers artisanal.

Tu dois donc **reprendre proprement sur une nouvelle base**, sans recycler les mauvais choix visuels du premier rendu.

---

## Nature du produit

Le **PGMA** est un **back-office institutionnel métier**.

Ce n’est pas :

* une app grand public ;
* une interface startup ;
* une app mobile consumer ;
* une maquette marketing.

C’est :

* une **plateforme institutionnelle de gestion** ;
* utilisée par des **agents d’enrôlement**, **agents de validation**, **superviseurs** et **administrateurs** ;
* conçue pour gérer :

  * l’enrôlement des artisans ;
  * la validation des dossiers ;
  * la gestion des structures ;
  * les rattachements ;
  * les cotisations ;
  * la Carte Artisan ;
  * le reporting institutionnel ;
  * l’audit.

---

## Objectif

Je veux que tu génères une **nouvelle version crédible, propre, dense et professionnelle** du PGMA, avec :

* une vraie logique de **plateforme institutionnelle** ;
* une **connexion email + mot de passe** ;
* une **direction UI institutionnelle ancrée artisanat** ;
* un **dashboard métier réaliste** ;
* des **écrans MVP structurés** ;
* une base technique propre et maintenable.

---

## Règle absolue sur la connexion

Le mode de connexion principal du PGMA doit être :

* **email professionnel**
* **mot de passe**

Avec :

* champ email
* champ mot de passe
* afficher / masquer mot de passe
* mot de passe oublié
* messages d’erreur clairs
* session expirée
* accès refusé
* contrôle du rôle après connexion

### Important

* **pas de connexion par numéro mobile**
* **pas d’OTP comme mode principal**
* OTP / 2FA peut être préparé comme extension future, mais pas comme parcours principal du MVP

Le login doit ressembler à un **portail institutionnel sécurisé**.

---

## Direction UI / Brand UI obligatoire

Le PGMA doit refléter :

* la **rigueur institutionnelle**
* et **l’ancrage artisanal** du produit

### Palette obligatoire

Construis l’identité UI autour de :

* **vert institutionnel** = couleur principale
  pour la confiance, les validations, les actions principales, la stabilité
* **marron artisanal / brun chaud / terre cuite sobre** = couleur secondaire
  pour rappeler la matière, le savoir-faire, le terrain, l’univers de l’artisanat

### Répartition recommandée

* **Vert**

  * actions principales
  * boutons principaux
  * validations
  * indicateurs positifs
  * accents UI dominants
* **Marron**

  * accents secondaires
  * repères visuels métier
  * éléments identitaires subtils
  * highlights contrôlés
* **Neutres**

  * fond blanc ou gris très clair
  * textes anthracite
  * bordures grises fines

### À éviter absolument

* violet
* lavande
* rose pastel
* ambiance startup fintech
* palette trop flashy
* rendu folklorique ou décoratif
* marron trop lourd
* interface trop vide
* grosses cartes sans densité d’information

### Ambiance recherchée

Je veux un rendu :

* sobre
* crédible
* institutionnel
* moderne
* dense mais lisible
* chaleureux sans être décoratif
* ancré métier

Le résultat doit évoquer :

* confiance
* pilotage
* structure
* matière
* terrain
* savoir-faire
* modernisation de l’artisanat

---

## Style UI attendu

Le PGMA doit ressembler à un **outil administratif moderne de haut niveau**.

### Principes UI

* **desktop-first**
* responsive secondaire mais pas prioritaire
* sidebar compacte et efficace
* topbar claire
* titres bien hiérarchisés
* cartes KPI sobres
* tableaux lisibles
* vues listes / détails / validation claires
* actions critiques bien séparées
* badges de statut discrets mais lisibles
* densité d’information réaliste

### À produire

* interface de travail
* hiérarchie visuelle forte
* peu de vide inutile
* structures de pages logiques
* contenu exploitable et crédible

---

## Layout attendu

### 1. Page de connexion

Créer une page login institutionnelle avec :

* logo PGMA
* nom complet : **Plateforme de Gestion des Métiers de l’Artisanat**
* titre clair
* sous-titre institutionnel
* champ email
* champ mot de passe
* bouton connexion
* lien mot de passe oublié
* message d’erreur
* design sobre et sécurisé

Exemple d’intention :
**Accédez à la plateforme institutionnelle de gestion des métiers de l’artisanat.**

---

### 2. Layout principal

Le layout principal doit inclure :

* sidebar gauche compacte
* topbar
* zone principale de contenu
* navigation claire
* profil connecté
* statut / rôle visible
* actions rapides utiles

### Sidebar attendue

Entrées de navigation MVP :

* Tableau de bord
* Recherche globale
* Enrôlement
* File de validation
* Entreprises artisanales
* Structures
* Rattachements
* Cotisations
* Cartes Artisan
* Reporting
* Journal d’audit
* Paramètres / administration selon rôle

---

## Dashboard attendu

Le dashboard doit être **nettement plus crédible** que le premier rendu.

### Le dashboard doit afficher

* dossiers en attente
* dossiers à corriger
* dossiers validés
* cotisations en retard
* cartes en cours
* structures actives
* file de validation prioritaire
* alertes critiques
* alertes de synchronisation
* cotisations à traiter
* vue rapide des cartes
* accès rapides aux modules critiques

### Contraintes de composition

* composition équilibrée
* densité utile
* vrais blocs métier
* moins de cartes décoratives
* plus de lisibilité opérationnelle
* plus de logique back-office

---

## Écrans MVP à générer

Je veux que tu construises les premiers écrans crédibles suivants :

1. **Login institutionnel**
2. **Dashboard PGMA**
3. **Recherche globale**
4. **Création / édition dossier artisan**
5. **File de validation**
6. **Vue détail dossier**
7. **Gestion de publiabilité**
8. **Gestion entreprises artisanales**
9. **Gestion structures**
10. **Gestion rattachements**
11. **Cotisations**
12. **Cartes Artisan**
13. **Reporting institutionnel de base**
14. **Journal d’audit**

---

## Périmètre fonctionnel MVP à respecter

Le PGMA MVP doit couvrir :

### Enrôlement

* recherche anti-doublon
* création dossier artisan
* identité
* métier principal
* spécialités
* localisation
* pièces justificatives
* brouillon
* soumission

### Validation

* validation
* correction
* rejet
* motif obligatoire
* traçabilité

### Publiabilité

Séparer clairement :

* statut dossier
* statut public

### Entreprises / structures

Distinguer explicitement :

* **entreprise artisanale = vitrine marché**
* **structure artisanale = gestion interne / conformité**

### Rattachement

* recherche artisan
* invitation
* consentement
* acceptation / refus / expiration
* historique

### Cotisation

* échéance
* statut
* paiement
* rapprochement
* conformité

### Carte Artisan

* éligibilité
* demande
* statuts
* activation basique

### Reporting

* volumes
* attentes
* validations
* structures
* cotisations
* cartes

### Audit

* journal des actions sensibles

---

## Contraintes UX métier

Toujours séparer visuellement :

* statut dossier
* statut publiabilité
* statut rattachement
* statut cotisation
* statut carte

Toujours prévoir :

* loading
* vide
* succès
* erreur métier
* erreur technique
* brouillon
* correction demandée
* refus
* action partielle
* synchronisation en attente
* synchronisation échouée

Toujours prévoir aussi :

* confirmations avant actions sensibles
* motif obligatoire
* historique visible
* journal de décision
* reprise de dossier
* messages simples et non techniques

---

## Stack recommandée

Si aucune stack n’est imposée, prends :

* **Next.js**
* **TypeScript**
* **Tailwind**
* **shadcn/ui**
* **Prisma**
* **PostgreSQL**

### Qualité technique attendue

* code modulaire
* types stricts
* composants propres
* séparation domaine / app / UI
* validations client + serveur
* seed de démo
* structure maintenable
* base réaliste pour évolution future

---

## Données de démonstration à prévoir

Créer un jeu de données réaliste avec :

* dossiers brouillon
* dossiers soumis
* dossiers à corriger
* dossiers validés
* dossiers rejetés
* artisans rattachés
* structures actives
* cotisations à jour / impayées / en retard
* cartes demandées / en production / actives / suspendues

---

## Ce que tu dois produire dans l’ordre

### Étape 1

Reformule le besoin et les arbitrages clés :

* PGMA = back-office institutionnel
* email + mot de passe
* desktop-first
* UI institutionnelle
* palette vert + marron
* séparation claire des statuts

### Étape 2

Propose :

* architecture technique
* structure projet
* modèle de données
* rôles et permissions

### Étape 3

Génère :

* page de login
* layout principal
* dashboard PGMA
* premiers écrans métier MVP

### Étape 4

Ajoute :

* données de démonstration
* états métier
* audit minimal
* documentation d’installation

---

## Exigence finale

Ne produis pas :

* un prototype pastel
* une interface trop vide
* une app trop “startup”
* une UI grand public

Je veux :

* une **plateforme institutionnelle moderne**
* une **identité artisanale subtile**
* une **connexion email + mot de passe**
* une **palette vert + marron**
* un **dashboard crédible**
* des **écrans métier réalistes**
* un rendu digne d’un **vrai produit administratif pour un ministère**

### Important

Ne construis que le **PGMA MVP** dans cette étape.
Ne développe pas Mon Artisan, Mon Artisan Pro ou Mon Artisan Pro Business.

### Sortie attendue

Commence par :

1. reformuler le besoin,
2. proposer l’architecture,
3. lister entités et rôles,
4. proposer le plan d’implémentation,
5. puis générer le code.

Ne saute pas directement au code sans cadrage.
