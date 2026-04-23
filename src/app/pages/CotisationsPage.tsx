import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import {
  Search, Eye, AlertTriangle, Download, RefreshCw,
  ChevronRight, ArrowUpRight, ArrowDownLeft, Settings2,
  CheckCircle2, Clock, XCircle, AlertCircle, BarChart3,
  FileText, Building2, Filter,
} from 'lucide-react';
import { Topbar } from '../components/layout/Topbar';
import type {
  StatutFluxPrestation, StatutBulletin, VentilationStatus,
  ReversementStatus, OrgType, FluxType, PorteeRegle,
  LigneRetenue, LigneCharge,
} from '../types';

// ─── Local type definitions ───────────────────────────────────────────────────
interface Prestation {
  id: string; reference: string; artisanId: string; artisanNom: string;
  clientNom?: string; description: string; date: string;
  montantBrut: number; lignesRetenue: LigneRetenue[];
  retenueTotal: number; netVerse: number;
  statutPaiement: StatutFluxPrestation; ventilationStatus: VentilationStatus;
  dateCreation: string; dateModification?: string;
}

interface BulletinPaie {
  id: string; reference: string; artisanId: string; artisanNom: string;
  structureId: string; structureNom: string; periode: string;
  salaireBrut: number; lignesRetenueSalariale: LigneRetenue[];
  retenuesSalariales: number; lignesChargeEmployeur: LigneCharge[];
  chargesEmployeur: number; netAPayer: number; totalAReversement: number;
  statut: StatutBulletin; dateCreation: string;
  dateValidation?: string; datePaiement?: string;
}

interface VentilationRegle {
  id: string; nom: string; organisme: OrgType; libelle: string;
  type: 'POURCENTAGE' | 'MONTANT_FIXE'; valeur: number;
  ordre: number; actif: boolean; dateEffet: string; couleur: string;
  fluxType: FluxType; portee: PorteeRegle;
}

interface Reversement {
  id: string; organisme: OrgType; libelle: string;
  periode: string; annee: number;
  montantDu: number; montantReverse: number; montantRestant: number;
  status: ReversementStatus;
  datePrevue?: string; dateEffective?: string;
  reference?: string; lotId?: string; anomalieDescription?: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const mockPrestations: Prestation[] = [
  {
    id: 'prest-001', reference: 'PREST-2025-0041', artisanId: 'art-001',
    artisanNom: 'Kouassi Jean-Baptiste', clientNom: 'Entreprise BTP Abidjan',
    description: 'Travaux de menuiserie – pose de portes et fenêtres', date: '2025-03-15',
    montantBrut: 485000, retenueTotal: 58200, netVerse: 426800,
    lignesRetenue: [
      { id: 'lr-001-1', organisme: 'CNPS', libelle: 'Cotisation CNPS', type: 'POURCENTAGE', taux: 3.6, montant: 17460 },
      { id: 'lr-001-2', organisme: 'CMU', libelle: 'Contribution CMU', type: 'POURCENTAGE', taux: 1.5, montant: 7275 },
      { id: 'lr-001-3', organisme: 'DGI', libelle: 'Retenue ITS', type: 'POURCENTAGE', taux: 5, montant: 24250 },
      { id: 'lr-001-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance', type: 'POURCENTAGE', taux: 0.5, montant: 2425 },
      { id: 'lr-001-5', organisme: 'PGMA', libelle: 'Frais plateforme', type: 'POURCENTAGE', taux: 1.4, montant: 6790 },
    ],
    statutPaiement: 'VENTILE', ventilationStatus: 'VALIDEE', dateCreation: '2025-03-15', dateModification: '2025-03-18',
  },
  {
    id: 'prest-002', reference: 'PREST-2025-0038', artisanId: 'art-002',
    artisanNom: 'Traoré Aminata', clientNom: 'Résidence Les Cocotiers',
    description: 'Couture et confection – uniformes professionnels (x45)', date: '2025-03-10',
    montantBrut: 270000, retenueTotal: 32400, netVerse: 237600,
    lignesRetenue: [
      { id: 'lr-002-1', organisme: 'CNPS', libelle: 'Cotisation CNPS', type: 'POURCENTAGE', taux: 3.6, montant: 9720 },
      { id: 'lr-002-2', organisme: 'CMU', libelle: 'Contribution CMU', type: 'POURCENTAGE', taux: 1.5, montant: 4050 },
      { id: 'lr-002-3', organisme: 'DGI', libelle: 'Retenue ITS', type: 'POURCENTAGE', taux: 5, montant: 13500 },
      { id: 'lr-002-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance', type: 'POURCENTAGE', taux: 0.5, montant: 1350 },
      { id: 'lr-002-5', organisme: 'PGMA', libelle: 'Frais plateforme', type: 'POURCENTAGE', taux: 1.4, montant: 3780 },
    ],
    statutPaiement: 'RAPPROCHE', ventilationStatus: 'VALIDEE', dateCreation: '2025-03-10',
  },
  {
    id: 'prest-003', reference: 'PREST-2025-0051', artisanId: 'art-003',
    artisanNom: 'Bamba Seydou', clientNom: 'Hôtel Ivoire Palace',
    description: 'Réparation et entretien climatisation – 12 unités', date: '2025-04-02',
    montantBrut: 360000, retenueTotal: 43200, netVerse: 316800,
    lignesRetenue: [
      { id: 'lr-003-1', organisme: 'CNPS', libelle: 'Cotisation CNPS', type: 'POURCENTAGE', taux: 3.6, montant: 12960 },
      { id: 'lr-003-2', organisme: 'CMU', libelle: 'Contribution CMU', type: 'POURCENTAGE', taux: 1.5, montant: 5400 },
      { id: 'lr-003-3', organisme: 'DGI', libelle: 'Retenue ITS', type: 'POURCENTAGE', taux: 5, montant: 18000 },
      { id: 'lr-003-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance', type: 'POURCENTAGE', taux: 0.5, montant: 1800 },
      { id: 'lr-003-5', organisme: 'PGMA', libelle: 'Frais plateforme', type: 'POURCENTAGE', taux: 1.4, montant: 5040 },
    ],
    statutPaiement: 'PAYE', ventilationStatus: 'CALCULEE', dateCreation: '2025-04-02',
  },
  {
    id: 'prest-004', reference: 'PREST-2025-0055', artisanId: 'art-004',
    artisanNom: "N'Guessan Koffi", clientNom: 'Particulier',
    description: 'Plomberie – installation sanitaire complète villa', date: '2025-04-08',
    montantBrut: 195000, retenueTotal: 23400, netVerse: 171600,
    lignesRetenue: [
      { id: 'lr-004-1', organisme: 'CNPS', libelle: 'Cotisation CNPS', type: 'POURCENTAGE', taux: 3.6, montant: 7020 },
      { id: 'lr-004-2', organisme: 'CMU', libelle: 'Contribution CMU', type: 'POURCENTAGE', taux: 1.5, montant: 2925 },
      { id: 'lr-004-3', organisme: 'DGI', libelle: 'Retenue ITS', type: 'POURCENTAGE', taux: 5, montant: 9750 },
      { id: 'lr-004-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance', type: 'POURCENTAGE', taux: 0.5, montant: 975 },
      { id: 'lr-004-5', organisme: 'PGMA', libelle: 'Frais plateforme', type: 'POURCENTAGE', taux: 1.4, montant: 2730 },
    ],
    statutPaiement: 'EN_ATTENTE_PAIEMENT', ventilationStatus: 'NON_CALCULEE', dateCreation: '2025-04-08',
  },
  {
    id: 'prest-005', reference: 'PREST-2025-0029', artisanId: 'art-005',
    artisanNom: 'Diallo Fatoumata', clientNom: 'Lycée Technique Marcory',
    description: 'Broderie et décoration textile – rideaux salle des fêtes', date: '2025-02-20',
    montantBrut: 125000, retenueTotal: 15000, netVerse: 110000,
    lignesRetenue: [
      { id: 'lr-005-1', organisme: 'CNPS', libelle: 'Cotisation CNPS', type: 'POURCENTAGE', taux: 3.6, montant: 4500 },
      { id: 'lr-005-2', organisme: 'CMU', libelle: 'Contribution CMU', type: 'POURCENTAGE', taux: 1.5, montant: 1875 },
      { id: 'lr-005-3', organisme: 'DGI', libelle: 'Retenue ITS', type: 'POURCENTAGE', taux: 5, montant: 6250 },
      { id: 'lr-005-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance', type: 'POURCENTAGE', taux: 0.5, montant: 625 },
      { id: 'lr-005-5', organisme: 'PGMA', libelle: 'Frais plateforme', type: 'POURCENTAGE', taux: 1.4, montant: 1750 },
    ],
    statutPaiement: 'VENTILE', ventilationStatus: 'VALIDEE', dateCreation: '2025-02-20',
  },
  {
    id: 'prest-006', reference: 'PREST-2025-0061', artisanId: 'art-006',
    artisanNom: 'Koné Moussa', clientNom: 'Mairie de Cocody',
    description: 'Peinture bâtiment – école primaire Angré', date: '2025-04-12',
    montantBrut: 680000, retenueTotal: 0, netVerse: 0, lignesRetenue: [],
    statutPaiement: 'EN_ANOMALIE', ventilationStatus: 'EN_ANOMALIE', dateCreation: '2025-04-12',
  },
];

const mockBulletins: BulletinPaie[] = [
  {
    id: 'bull-001', reference: 'BULL-2025-03-001', artisanId: 'art-007',
    artisanNom: 'Yao Pierre-Marie', structureId: 'str-001',
    structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-03',
    salaireBrut: 185000, retenuesSalariales: 31820, chargesEmployeur: 43290,
    netAPayer: 153180, totalAReversement: 75110,
    lignesRetenueSalariale: [
      { id: 'rs-001-1', organisme: 'CNPS', libelle: 'CNPS salarial (6.3%)', type: 'POURCENTAGE', taux: 6.3, montant: 11655 },
      { id: 'rs-001-2', organisme: 'CMU', libelle: 'AMU salarial (3%)', type: 'POURCENTAGE', taux: 3, montant: 5550 },
      { id: 'rs-001-3', organisme: 'DGI', libelle: 'ITS salarial (7.5%)', type: 'POURCENTAGE', taux: 7.5, montant: 13875 },
      { id: 'rs-001-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance salarial (0.4%)', type: 'POURCENTAGE', taux: 0.4, montant: 740 },
    ],
    lignesChargeEmployeur: [
      { id: 're-001-1', organisme: 'CNPS', libelle: 'CNPS patronal (16%)', type: 'POURCENTAGE', taux: 16, montant: 29600 },
      { id: 're-001-2', organisme: 'CMU', libelle: 'AMU patronal (5%)', type: 'POURCENTAGE', taux: 5, montant: 9250 },
      { id: 're-001-3', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance patronal (2.4%)', type: 'POURCENTAGE', taux: 2.4, montant: 4440 },
    ],
    statut: 'VALIDE', dateCreation: '2025-04-01', dateValidation: '2025-04-03', datePaiement: '2025-04-05',
  },
  {
    id: 'bull-002', reference: 'BULL-2025-03-002', artisanId: 'art-008',
    artisanNom: 'Coulibaly Mariam', structureId: 'str-001',
    structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-03',
    salaireBrut: 145000, retenuesSalariales: 24940, chargesEmployeur: 33960,
    netAPayer: 120060, totalAReversement: 58900,
    lignesRetenueSalariale: [
      { id: 'rs-002-1', organisme: 'CNPS', libelle: 'CNPS salarial (6.3%)', type: 'POURCENTAGE', taux: 6.3, montant: 9135 },
      { id: 'rs-002-2', organisme: 'CMU', libelle: 'AMU salarial (3%)', type: 'POURCENTAGE', taux: 3, montant: 4350 },
      { id: 'rs-002-3', organisme: 'DGI', libelle: 'ITS salarial (7.5%)', type: 'POURCENTAGE', taux: 7.5, montant: 10875 },
      { id: 'rs-002-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance salarial (0.4%)', type: 'POURCENTAGE', taux: 0.4, montant: 580 },
    ],
    lignesChargeEmployeur: [
      { id: 're-002-1', organisme: 'CNPS', libelle: 'CNPS patronal (16%)', type: 'POURCENTAGE', taux: 16, montant: 23200 },
      { id: 're-002-2', organisme: 'CMU', libelle: 'AMU patronal (5%)', type: 'POURCENTAGE', taux: 5, montant: 7250 },
      { id: 're-002-3', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance patronal (2.4%)', type: 'POURCENTAGE', taux: 2.4, montant: 3480 },
    ],
    statut: 'PAYE', dateCreation: '2025-04-01', dateValidation: '2025-04-03', datePaiement: '2025-04-05',
  },
  {
    id: 'bull-003', reference: 'BULL-2025-04-001', artisanId: 'art-007',
    artisanNom: 'Yao Pierre-Marie', structureId: 'str-001',
    structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-04',
    salaireBrut: 185000, retenuesSalariales: 31820, chargesEmployeur: 43290,
    netAPayer: 153180, totalAReversement: 75110,
    lignesRetenueSalariale: [
      { id: 'rs-003-1', organisme: 'CNPS', libelle: 'CNPS salarial (6.3%)', type: 'POURCENTAGE', taux: 6.3, montant: 11655 },
      { id: 'rs-003-2', organisme: 'CMU', libelle: 'AMU salarial (3%)', type: 'POURCENTAGE', taux: 3, montant: 5550 },
      { id: 'rs-003-3', organisme: 'DGI', libelle: 'ITS salarial (7.5%)', type: 'POURCENTAGE', taux: 7.5, montant: 13875 },
      { id: 'rs-003-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance salarial (0.4%)', type: 'POURCENTAGE', taux: 0.4, montant: 740 },
    ],
    lignesChargeEmployeur: [
      { id: 're-003-1', organisme: 'CNPS', libelle: 'CNPS patronal (16%)', type: 'POURCENTAGE', taux: 16, montant: 29600 },
      { id: 're-003-2', organisme: 'CMU', libelle: 'AMU patronal (5%)', type: 'POURCENTAGE', taux: 5, montant: 9250 },
      { id: 're-003-3', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance patronal (2.4%)', type: 'POURCENTAGE', taux: 2.4, montant: 4440 },
    ],
    statut: 'CALCULE', dateCreation: '2025-04-30',
  },
  {
    id: 'bull-004', reference: 'BULL-2025-04-002', artisanId: 'art-008',
    artisanNom: 'Coulibaly Mariam', structureId: 'str-001',
    structureNom: "Chambre des Métiers d'Abidjan", periode: '2025-04',
    salaireBrut: 145000, retenuesSalariales: 24940, chargesEmployeur: 33960,
    netAPayer: 120060, totalAReversement: 58900,
    lignesRetenueSalariale: [
      { id: 'rs-004-1', organisme: 'CNPS', libelle: 'CNPS salarial (6.3%)', type: 'POURCENTAGE', taux: 6.3, montant: 9135 },
      { id: 'rs-004-2', organisme: 'CMU', libelle: 'AMU salarial (3%)', type: 'POURCENTAGE', taux: 3, montant: 4350 },
      { id: 'rs-004-3', organisme: 'DGI', libelle: 'ITS salarial (7.5%)', type: 'POURCENTAGE', taux: 7.5, montant: 10875 },
      { id: 'rs-004-4', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance salarial (0.4%)', type: 'POURCENTAGE', taux: 0.4, montant: 580 },
    ],
    lignesChargeEmployeur: [
      { id: 're-004-1', organisme: 'CNPS', libelle: 'CNPS patronal (16%)', type: 'POURCENTAGE', taux: 16, montant: 23200 },
      { id: 're-004-2', organisme: 'CMU', libelle: 'AMU patronal (5%)', type: 'POURCENTAGE', taux: 5, montant: 7250 },
      { id: 're-004-3', organisme: 'FONDS_PREVOYANCE', libelle: 'Prévoyance patronal (2.4%)', type: 'POURCENTAGE', taux: 2.4, montant: 3480 },
    ],
    statut: 'EN_ANOMALIE', dateCreation: '2025-04-30',
  },
];

const mockReversements: Reversement[] = [
  {
    id: 'rev-001', organisme: 'CNPS', libelle: 'Caisse Nationale de Prévoyance Sociale',
    periode: '2025-T1', annee: 2025, montantDu: 1240000, montantReverse: 1240000, montantRestant: 0,
    status: 'REVERSE', datePrevue: '2025-04-15', dateEffective: '2025-04-12',
    reference: 'VIR-CNPS-2025-0041', lotId: 'LOT-2025-001',
  },
  {
    id: 'rev-002', organisme: 'CMU', libelle: 'Couverture Maladie Universelle',
    periode: '2025-T1', annee: 2025, montantDu: 520000, montantReverse: 520000, montantRestant: 0,
    status: 'REVERSE', datePrevue: '2025-04-15', dateEffective: '2025-04-14',
    reference: 'VIR-CMU-2025-0018', lotId: 'LOT-2025-001',
  },
  {
    id: 'rev-003', organisme: 'DGI', libelle: 'Direction Générale des Impôts',
    periode: '2025-T1', annee: 2025, montantDu: 1850000, montantReverse: 925000, montantRestant: 925000,
    status: 'PARTIELLEMENT_REVERSE', datePrevue: '2025-04-30', dateEffective: '2025-04-20',
    reference: 'VIR-DGI-2025-0009', lotId: 'LOT-2025-002',
  },
  {
    id: 'rev-004', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de Prévoyance Artisans',
    periode: '2025-T1', annee: 2025, montantDu: 185000, montantReverse: 0, montantRestant: 185000,
    status: 'A_REVERSER', datePrevue: '2025-05-15',
  },
  {
    id: 'rev-005', organisme: 'CNPS', libelle: 'Caisse Nationale de Prévoyance Sociale',
    periode: '2025-04', annee: 2025, montantDu: 420000, montantReverse: 0, montantRestant: 420000,
    status: 'EN_PREPARATION', datePrevue: '2025-05-20', lotId: 'LOT-2025-003',
  },
  {
    id: 'rev-006', organisme: 'CMU', libelle: 'Couverture Maladie Universelle',
    periode: '2025-04', annee: 2025, montantDu: 178000, montantReverse: 0, montantRestant: 178000,
    status: 'PROGRAMME', datePrevue: '2025-05-22', lotId: 'LOT-2025-003',
  },
  {
    id: 'rev-007', organisme: 'DGI', libelle: 'Direction Générale des Impôts',
    periode: '2024-T4', annee: 2024, montantDu: 1620000, montantReverse: 1620000, montantRestant: 0,
    status: 'REVERSE', datePrevue: '2025-01-31', dateEffective: '2025-01-28',
    reference: 'VIR-DGI-2024-0052', lotId: 'LOT-2024-012',
  },
  {
    id: 'rev-008', organisme: 'PGMA', libelle: 'Frais plateforme PGMA',
    periode: '2025-04', annee: 2025, montantDu: 95000, montantReverse: 0, montantRestant: 95000,
    status: 'EN_ANOMALIE', datePrevue: '2025-05-01',
    anomalieDescription: 'Compte de virement non configuré — contacter la DSI.',
  },
];

const mockVentilationRegles: VentilationRegle[] = [
  // PRESTATION flux
  {
    id: 'vr-prest-001', nom: 'CNPS Prestation', organisme: 'CNPS', libelle: 'Cotisation CNPS sur prestation',
    type: 'POURCENTAGE', valeur: 3.6, ordre: 1, actif: true, dateEffet: '2025-01-01',
    couleur: '#1e6b40', fluxType: 'PRESTATION', portee: 'GLOBALE',
  },
  {
    id: 'vr-prest-002', nom: 'CMU Prestation', organisme: 'CMU', libelle: 'Contribution CMU sur prestation',
    type: 'POURCENTAGE', valeur: 1.5, ordre: 2, actif: true, dateEffet: '2025-01-01',
    couleur: '#2563eb', fluxType: 'PRESTATION', portee: 'GLOBALE',
  },
  {
    id: 'vr-prest-003', nom: 'ITS Prestation', organisme: 'DGI', libelle: 'Retenue ITS à la source',
    type: 'POURCENTAGE', valeur: 5.0, ordre: 3, actif: true, dateEffet: '2025-01-01',
    couleur: '#7c3aed', fluxType: 'PRESTATION', portee: 'GLOBALE',
  },
  {
    id: 'vr-prest-004', nom: 'Fonds Prévoyance Prestation', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds de prévoyance artisans',
    type: 'POURCENTAGE', valeur: 0.5, ordre: 4, actif: true, dateEffet: '2025-01-01',
    couleur: '#d97706', fluxType: 'PRESTATION', portee: 'GLOBALE',
  },
  {
    id: 'vr-prest-005', nom: 'Frais Plateforme', organisme: 'PGMA', libelle: 'Frais de gestion plateforme PGMA',
    type: 'POURCENTAGE', valeur: 1.4, ordre: 5, actif: true, dateEffet: '2025-01-01',
    couleur: '#8b5e3c', fluxType: 'PRESTATION', portee: 'GLOBALE',
  },
  // SALAIRE flux
  {
    id: 'vr-sal-001', nom: 'CNPS Salaire', organisme: 'CNPS', libelle: 'CNPS salarial + patronal',
    type: 'POURCENTAGE', valeur: 22.3, ordre: 1, actif: true, dateEffet: '2025-01-01',
    couleur: '#1e6b40', fluxType: 'SALAIRE', portee: 'GLOBALE',
  },
  {
    id: 'vr-sal-002', nom: 'AMU Salaire', organisme: 'CMU', libelle: 'AMU salarial + patronal',
    type: 'POURCENTAGE', valeur: 8.0, ordre: 2, actif: true, dateEffet: '2025-01-01',
    couleur: '#2563eb', fluxType: 'SALAIRE', portee: 'GLOBALE',
  },
  {
    id: 'vr-sal-003', nom: 'ITS Salaire', organisme: 'DGI', libelle: 'Impôt sur traitement et salaires',
    type: 'POURCENTAGE', valeur: 7.5, ordre: 3, actif: true, dateEffet: '2025-01-01',
    couleur: '#7c3aed', fluxType: 'SALAIRE', portee: 'GLOBALE',
  },
  {
    id: 'vr-sal-004', nom: 'Prévoyance Salaire', organisme: 'FONDS_PREVOYANCE', libelle: 'Fonds prévoyance salarial + patronal',
    type: 'POURCENTAGE', valeur: 2.8, ordre: 4, actif: true, dateEffet: '2025-01-01',
    couleur: '#d97706', fluxType: 'SALAIRE', portee: 'GLOBALE',
  },
  {
    id: 'vr-sal-005', nom: 'Frais Gestion Salaire', organisme: 'PGMA', libelle: 'Frais gestion bulletins de paie',
    type: 'MONTANT_FIXE', valeur: 1500, ordre: 5, actif: false, dateEffet: '2025-01-01',
    couleur: '#8b5e3c', fluxType: 'SALAIRE', portee: 'GLOBALE',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fm = (n: number) => n.toLocaleString('fr-CI') + ' FCFA';
const fd = (s: string) => new Date(s).toLocaleDateString('fr-FR');

function StatusBadge({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 10, fontSize: 11, fontWeight: 600,
      color, backgroundColor: bg, whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  );
}

function prestationBadge(status: StatutFluxPrestation) {
  const map: Record<StatutFluxPrestation, { label: string; color: string; bg: string }> = {
    EN_ATTENTE_PAIEMENT: { label: 'Attente paiement', color: '#92400e', bg: '#fef3c7' },
    PAYE:               { label: 'Payé',              color: '#065f46', bg: '#d1fae5' },
    RAPPROCHE:          { label: 'Rapproché',          color: '#1e40af', bg: '#dbeafe' },
    VENTILE:            { label: 'Ventilé',            color: '#4c1d95', bg: '#ede9fe' },
    EN_ANOMALIE:        { label: 'Anomalie',           color: '#991b1b', bg: '#fee2e2' },
  };
  const c = map[status] || { label: status, color: '#5a6478', bg: '#f0f2f5' };
  return <StatusBadge label={c.label} color={c.color} bg={c.bg} />;
}

function bulletinBadge(status: StatutBulletin) {
  const map: Record<StatutBulletin, { label: string; color: string; bg: string }> = {
    BROUILLON:         { label: 'Brouillon',       color: '#5a6478', bg: '#f0f2f5' },
    CALCULE:           { label: 'Calculé',          color: '#92400e', bg: '#fef3c7' },
    VALIDE:            { label: 'Validé',           color: '#065f46', bg: '#d1fae5' },
    PAYE:              { label: 'Payé',             color: '#065f46', bg: '#bbf7d0' },
    PARTIELLEMENT_PAYE:{ label: 'Part. payé',       color: '#1e40af', bg: '#dbeafe' },
    EN_ANOMALIE:       { label: 'Anomalie',         color: '#991b1b', bg: '#fee2e2' },
  };
  const c = map[status] || { label: status, color: '#5a6478', bg: '#f0f2f5' };
  return <StatusBadge label={c.label} color={c.color} bg={c.bg} />;
}

function reversementBadge(status: ReversementStatus) {
  const map: Record<ReversementStatus, { label: string; color: string; bg: string }> = {
    A_REVERSER:            { label: 'À reverser',         color: '#92400e', bg: '#fef3c7' },
    EN_PREPARATION:        { label: 'En préparation',     color: '#1e40af', bg: '#dbeafe' },
    PROGRAMME:             { label: 'Programmé',          color: '#4c1d95', bg: '#ede9fe' },
    REVERSE:               { label: 'Reversé',            color: '#065f46', bg: '#d1fae5' },
    PARTIELLEMENT_REVERSE: { label: 'Part. reversé',      color: '#9a3412', bg: '#ffedd5' },
    EN_ANOMALIE:           { label: 'Anomalie',           color: '#991b1b', bg: '#fee2e2' },
  };
  const c = map[status] || { label: status, color: '#5a6478', bg: '#f0f2f5' };
  return <StatusBadge label={c.label} color={c.color} bg={c.bg} />;
}

function ventilationBadge(status: VentilationStatus) {
  const map: Record<VentilationStatus, { label: string; color: string; bg: string }> = {
    NON_CALCULEE: { label: 'Non calculée', color: '#5a6478', bg: '#f0f2f5' },
    CALCULEE:     { label: 'Calculée',     color: '#92400e', bg: '#fef3c7' },
    A_VALIDER:    { label: 'À valider',    color: '#1e40af', bg: '#dbeafe' },
    VALIDEE:      { label: 'Validée',      color: '#065f46', bg: '#d1fae5' },
    EN_ANOMALIE:  { label: 'Anomalie',     color: '#991b1b', bg: '#fee2e2' },
  };
  const c = map[status] || { label: status, color: '#5a6478', bg: '#f0f2f5' };
  return <StatusBadge label={c.label} color={c.color} bg={c.bg} />;
}

const orgColor: Record<OrgType, string> = {
  CNPS: '#1e6b40', CMU: '#2563eb', DGI: '#7c3aed',
  FONDS_PREVOYANCE: '#d97706', PGMA: '#8b5e3c',
};

// ─── Table shared styles ───────────────────────────────────────────────────────
const TH: React.CSSProperties = {
  background: '#f7f8fa', padding: '9px 12px', fontSize: 11, fontWeight: 600,
  color: '#5a6478', textTransform: 'uppercase', letterSpacing: '0.06em',
  borderBottom: '2px solid #e0e3e8', textAlign: 'left', whiteSpace: 'nowrap',
};
const TD: React.CSSProperties = {
  padding: '10px 12px', fontSize: 13, color: '#1e2329', borderBottom: '1px solid #f0f0f0',
};

type Tab = 'prestations' | 'bulletins' | 'reversements' | 'regles';

// ─── Page ─────────────────────────────────────────────────────────────────────
export function CotisationsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('prestations');

  // Prestation filters
  const [prestSearch, setPrestSearch] = useState('');
  const [prestStatut, setPrestStatut] = useState<StatutFluxPrestation | 'TOUS'>('TOUS');

  // Bulletin filters
  const [bullSearch, setBullSearch] = useState('');
  const [bullStatut, setBullStatut] = useState<StatutBulletin | 'TOUS'>('TOUS');
  const [bullPeriode, setBullPeriode] = useState<string>('TOUS');

  // Reversement filters
  const [revStatut, setRevStatut] = useState<ReversementStatus | 'TOUS'>('TOUS');
  const [revOrg, setRevOrg] = useState<OrgType | 'TOUS'>('TOUS');

  // Expanded prestation detail row
  const [expandedPrest, setExpandedPrest] = useState<string | null>(null);
  const [expandedBull, setExpandedBull] = useState<string | null>(null);

  // ── Filtered arrays ──
  const filteredPrestations = useMemo(() => mockPrestations.filter(p => {
    if (prestStatut !== 'TOUS' && p.statutPaiement !== prestStatut) return false;
    if (prestSearch) {
      const q = prestSearch.toLowerCase();
      return (
        p.artisanNom.toLowerCase().includes(q) ||
        p.reference.toLowerCase().includes(q) ||
        (p.clientNom || '').toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return true;
  }), [prestSearch, prestStatut]);

  const filteredBulletins = useMemo(() => mockBulletins.filter(b => {
    if (bullStatut !== 'TOUS' && b.statut !== bullStatut) return false;
    if (bullPeriode !== 'TOUS' && b.periode !== bullPeriode) return false;
    if (bullSearch) {
      const q = bullSearch.toLowerCase();
      return (
        b.artisanNom.toLowerCase().includes(q) ||
        b.reference.toLowerCase().includes(q) ||
        b.structureNom.toLowerCase().includes(q)
      );
    }
    return true;
  }), [bullSearch, bullStatut, bullPeriode]);

  const filteredReversements = useMemo(() => mockReversements.filter(r => {
    if (revStatut !== 'TOUS' && r.status !== revStatut) return false;
    if (revOrg !== 'TOUS' && r.organisme !== revOrg) return false;
    return true;
  }), [revStatut, revOrg]);

  // ── KPI computations ──
  const kpi = useMemo(() => {
    const totalBrut = mockPrestations.reduce((s, p) => s + p.montantBrut, 0);
    const totalRetenuePrest = mockPrestations.reduce((s, p) => s + p.retenueTotal, 0);
    const totalNetVerse = mockPrestations.reduce((s, p) => s + p.netVerse, 0);
    const totalReversementBull = mockBulletins.reduce((s, b) => s + b.totalAReversement, 0);
    const totalDuReversements = mockReversements.reduce((s, r) => s + r.montantDu, 0);
    const totalReverse = mockReversements.reduce((s, r) => s + r.montantReverse, 0);
    const totalRestant = mockReversements.reduce((s, r) => s + r.montantRestant, 0);
    const nbAnomalies =
      mockPrestations.filter(p => p.statutPaiement === 'EN_ANOMALIE').length +
      mockBulletins.filter(b => b.statut === 'EN_ANOMALIE').length +
      mockReversements.filter(r => r.status === 'EN_ANOMALIE').length;
    return {
      totalBrut, totalRetenuePrest, totalNetVerse,
      totalReversementBull, totalDuReversements, totalReverse, totalRestant, nbAnomalies,
    };
  }, []);

  // ── Reversement org summaries ──
  const orgSummary = useMemo(() => {
    const map: Record<string, { libelle: string; du: number; reverse: number; restant: number; org: OrgType }> = {};
    mockReversements.forEach(r => {
      if (!map[r.organisme]) map[r.organisme] = { libelle: r.libelle, du: 0, reverse: 0, restant: 0, org: r.organisme };
      map[r.organisme].du += r.montantDu;
      map[r.organisme].reverse += r.montantReverse;
      map[r.organisme].restant += r.montantRestant;
    });
    return Object.values(map);
  }, []);

  const periodes = useMemo(() => {
    const s = new Set(mockBulletins.map(b => b.periode));
    return ['TOUS', ...Array.from(s).sort().reverse()];
  }, []);

  const TABS: { key: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { key: 'prestations',  label: 'Prélèvements prestations', icon: ArrowUpRight,   badge: mockPrestations.filter(p => p.statutPaiement === 'EN_ANOMALIE').length },
    { key: 'bulletins',    label: 'Bulletins de paie',        icon: FileText,        badge: mockBulletins.filter(b => b.statut === 'EN_ANOMALIE').length },
    { key: 'reversements', label: 'Reversements organismes',  icon: ArrowDownLeft,   badge: mockReversements.filter(r => r.status === 'A_REVERSER' || r.status === 'EN_ANOMALIE').length },
    { key: 'regles',       label: 'Règles de ventilation',    icon: Settings2 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#f7f8fa' }}>
      <Topbar
        breadcrumb={['PGMA', 'Financier', 'Prélèvements & Reversements']}
        actions={
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', backgroundColor: '#f7f8fa', color: '#3d4554',
              border: '1px solid #e0e3e8', borderRadius: 5, fontSize: 12, cursor: 'pointer',
            }}>
              <Download size={12} /> Exporter
            </button>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', backgroundColor: '#1e6b40', color: '#fff',
              border: 'none', borderRadius: 5, fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>
              <RefreshCw size={12} /> Recalculer
            </button>
          </div>
        }
      />

      {/* Page header */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e0e3e8', padding: '14px 24px 0' }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 3 }}>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: '#1e2329', margin: 0 }}>
              Prélèvements &amp; Reversements
            </h1>
            <span style={{
              fontSize: 10, backgroundColor: '#faf3eb', color: '#7c4a2d',
              padding: '2px 8px', borderRadius: 4, border: '1px solid #d4a882', fontWeight: 600,
            }}>
              MODULE FINANCIER
            </span>
          </div>
          <p style={{ fontSize: 12, color: '#5a6478', margin: 0 }}>
            Suivi des retenues sur prestations · Gestion des bulletins de paie · Reversements CNPS, CMU, DGI, Fonds de prévoyance
          </p>
        </div>

        {/* KPI Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8, marginBottom: 14 }}>
          {[
            { label: 'Volume brut prestations', value: fm(kpi.totalBrut), color: '#1e2329', sub: `${mockPrestations.length} prestations` },
            { label: 'Retenues prélevées', value: fm(kpi.totalRetenuePrest), color: '#1e6b40', sub: 'sur prestations' },
            { label: 'Net versé artisans', value: fm(kpi.totalNetVerse), color: '#2563eb', sub: 'après retenues' },
            { label: 'À reverser bulletins', value: fm(kpi.totalReversementBull), color: '#7c3aed', sub: `${mockBulletins.length} bulletins` },
            { label: 'Total dû organismes', value: fm(kpi.totalDuReversements), color: '#1e2329', sub: 'tous exercices' },
            { label: 'Total reversé', value: fm(kpi.totalReverse), color: '#065f46', sub: 'confirmé' },
            { label: 'Reste à reverser', value: fm(kpi.totalRestant), color: '#d97706', sub: 'en attente' },
            { label: 'Anomalies actives', value: String(kpi.nbAnomalies), color: '#991b1b', sub: 'à traiter', isCount: true },
          ].map(k => (
            <div key={k.label} style={{
              background: '#fff', border: '1px solid #e0e3e8', borderTop: `3px solid ${k.color}`,
              borderRadius: 8, padding: '14px 16px', minWidth: 140,
            }}>
              <div style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', color: '#8490a0', letterSpacing: '0.06em', marginBottom: 4, lineHeight: 1.3 }}>
                {k.label}
              </div>
              {(k as any).isCount ? (
                <div style={{ fontSize: 22, fontWeight: 700, color: k.color }}>{k.value}</div>
              ) : (
                <div style={{ fontSize: 12, fontWeight: 700, color: k.color, lineHeight: 1.4 }}>{k.value}</div>
              )}
              <div style={{ fontSize: 11, fontWeight: 400, color: '#8490a0', marginTop: 1 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div style={{ display: 'flex', gap: 0 }}>
          {TABS.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 16px', border: 'none', backgroundColor: 'transparent',
                cursor: 'pointer', fontSize: 13, fontWeight: 500,
                color: active ? '#1e6b40' : '#5a6478',
                borderBottom: active ? '2px solid #1e6b40' : '2px solid transparent',
                marginBottom: -1, whiteSpace: 'nowrap',
              }}>
                <Icon size={13} />
                {tab.label}
                {tab.badge != null && tab.badge > 0 && (
                  <span style={{
                    backgroundColor: '#c0392b', color: '#fff',
                    fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 8,
                  }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>

        {/* ══════════════════════════════════════════════════════════════════
            TAB 1 — Prélèvements sur prestations
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'prestations' && (
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: '0 0 260px' }}>
                <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
                <input
                  type="text" placeholder="Artisan, référence, client…"
                  value={prestSearch} onChange={e => setPrestSearch(e.target.value)}
                  style={{ width: '100%', padding: '6px 10px 6px 28px', border: '1px solid #d0d5de', borderRadius: 5, fontSize: 12, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 4, backgroundColor: '#f4f5f7', padding: 3, borderRadius: 6 }}>
                {([
                  { v: 'TOUS', label: 'Tous' },
                  { v: 'EN_ATTENTE_PAIEMENT', label: 'En attente' },
                  { v: 'PAYE', label: 'Payé' },
                  { v: 'RAPPROCHE', label: 'Rapproché' },
                  { v: 'VENTILE', label: 'Ventilé' },
                  { v: 'EN_ANOMALIE', label: 'Anomalie' },
                ] as { v: StatutFluxPrestation | 'TOUS'; label: string }[]).map(f => (
                  <button key={f.v} onClick={() => setPrestStatut(f.v)} style={{
                    padding: '3px 10px', borderRadius: 4, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontWeight: prestStatut === f.v ? 600 : 400,
                    backgroundColor: prestStatut === f.v ? '#fff' : 'transparent',
                    color: prestStatut === f.v ? '#1e2329' : '#5a6478',
                    boxShadow: prestStatut === f.v ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                  }}>{f.label}</button>
                ))}
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: '#8490a0' }}>
                {filteredPrestations.length} / {mockPrestations.length} prestation(s)
              </span>
            </div>

            {/* Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Référence', 'Artisan', 'Client', 'Description', 'Date', 'Montant brut', 'Retenues', 'Net versé', 'Statut paiement', 'Ventilation', ''].map(h => (
                      <th key={h} style={TH}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredPrestations.length === 0 ? (
                    <tr>
                      <td colSpan={11} style={{ ...TD, textAlign: 'center', color: '#8490a0', padding: 32 }}>
                        Aucune prestation correspondant aux filtres sélectionnés.
                      </td>
                    </tr>
                  ) : filteredPrestations.map(p => (
                    <React.Fragment key={p.id}>
                      <tr
                        onClick={() => setExpandedPrest(expandedPrest === p.id ? null : p.id)}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7fbf9'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                        style={{ cursor: 'pointer' }}
                      >
                        <td style={{ ...TD, fontFamily: 'monospace', fontSize: 11, color: '#1e6b40' }}>
                          {p.reference}
                        </td>
                        <td style={{ ...TD, fontWeight: 600 }}>{p.artisanNom}</td>
                        <td style={{ ...TD, fontSize: 12, color: '#5a6478' }}>{p.clientNom || <span style={{ color: '#a8b0be' }}>—</span>}</td>
                        <td style={{ ...TD, fontSize: 12, maxWidth: 200 }}>
                          <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.description}>
                            {p.description}
                          </div>
                        </td>
                        <td style={{ ...TD, fontSize: 12, whiteSpace: 'nowrap', color: '#5a6478' }}>{fd(p.date)}</td>
                        <td style={{ ...TD, fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(p.montantBrut)}</td>
                        <td style={{ ...TD, color: '#c0392b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          {p.retenueTotal > 0 ? `– ${fm(p.retenueTotal)}` : <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                        <td style={{ ...TD, color: '#1e6b40', fontWeight: 700, whiteSpace: 'nowrap' }}>
                          {p.netVerse > 0 ? fm(p.netVerse) : <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                        <td style={TD}>{prestationBadge(p.statutPaiement)}</td>
                        <td style={TD}>{ventilationBadge(p.ventilationStatus)}</td>
                        <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              onClick={e => { e.stopPropagation(); navigate(`/cotisations/prestation/${p.id}`); }}
                              title="Voir le détail"
                              style={{ width: 26, height: 26, border: '1px solid #a0d8b8', borderRadius: 4, backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Eye size={12} color="#1e6b40" />
                            </button>
                            <button
                              onClick={e => { e.stopPropagation(); setExpandedPrest(expandedPrest === p.id ? null : p.id); }}
                              title="Détail retenues"
                              style={{ width: 26, height: 26, border: '1px solid #d0d5de', borderRadius: 4, backgroundColor: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <BarChart3 size={12} color="#5a6478" />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded retenue detail */}
                      {expandedPrest === p.id && p.lignesRetenue.length > 0 && (
                        <tr>
                          <td colSpan={11} style={{ padding: 0, borderBottom: '2px solid #e0e3e8' }}>
                            <div style={{ backgroundColor: '#f7fbf9', padding: '12px 24px', borderLeft: '3px solid #1e6b40' }}>
                              <div style={{ fontSize: 11, fontWeight: 700, color: '#1e6b40', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                                Détail des retenues — {p.reference}
                              </div>
                              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {p.lignesRetenue.map(lr => (
                                  <div key={lr.id} style={{
                                    background: '#fff', border: `1px solid ${orgColor[lr.organisme]}30`,
                                    borderLeft: `3px solid ${orgColor[lr.organisme]}`,
                                    borderRadius: 6, padding: '8px 12px', minWidth: 160,
                                  }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, color: orgColor[lr.organisme], textTransform: 'uppercase', marginBottom: 2 }}>
                                      {lr.organisme.replace('_', ' ')}
                                    </div>
                                    <div style={{ fontSize: 11, color: '#5a6478', marginBottom: 4 }}>{lr.libelle}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                      <span style={{ fontSize: 11, color: '#8490a0' }}>{lr.taux != null ? `${lr.taux}%` : 'Fixe'}</span>
                                      <span style={{ fontSize: 13, fontWeight: 700, color: orgColor[lr.organisme] }}>{fm(lr.montant)}</span>
                                    </div>
                                  </div>
                                ))}
                                <div style={{ background: '#1e6b40', borderRadius: 6, padding: '8px 12px', minWidth: 160, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                  <div style={{ fontSize: 10, fontWeight: 700, color: '#a0d8b8', textTransform: 'uppercase', marginBottom: 2 }}>Total retenu</div>
                                  <div style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{fm(p.retenueTotal)}</div>
                                  <div style={{ fontSize: 10, color: '#a0d8b8', marginTop: 2 }}>
                                    {p.montantBrut > 0 ? `${((p.retenueTotal / p.montantBrut) * 100).toFixed(1)}% du brut` : ''}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>

              {/* Footer */}
              <div style={{ padding: '8px 12px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#8490a0' }}>
                  {filteredPrestations.length} prestation(s) affichée(s)
                </span>
                <div style={{ display: 'flex', gap: 20, fontSize: 11, color: '#5a6478' }}>
                  <span>Brut total : <strong style={{ color: '#1e2329' }}>{fm(filteredPrestations.reduce((s, p) => s + p.montantBrut, 0))}</strong></span>
                  <span>Retenues : <strong style={{ color: '#c0392b' }}>{fm(filteredPrestations.reduce((s, p) => s + p.retenueTotal, 0))}</strong></span>
                  <span>Net versé : <strong style={{ color: '#1e6b40' }}>{fm(filteredPrestations.reduce((s, p) => s + p.netVerse, 0))}</strong></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            TAB 2 — Bulletins de paie
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'bulletins' && (
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: '0 0 240px' }}>
                <Search size={13} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: '#8490a0' }} />
                <input
                  type="text" placeholder="Artisan, référence, structure…"
                  value={bullSearch} onChange={e => setBullSearch(e.target.value)}
                  style={{ width: '100%', padding: '6px 10px 6px 28px', border: '1px solid #d0d5de', borderRadius: 5, fontSize: 12, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 4, backgroundColor: '#f4f5f7', padding: 3, borderRadius: 6 }}>
                {([
                  { v: 'TOUS', label: 'Tous' },
                  { v: 'BROUILLON', label: 'Brouillon' },
                  { v: 'CALCULE', label: 'Calculé' },
                  { v: 'VALIDE', label: 'Validé' },
                  { v: 'PAYE', label: 'Payé' },
                  { v: 'EN_ANOMALIE', label: 'Anomalie' },
                ] as { v: StatutBulletin | 'TOUS'; label: string }[]).map(f => (
                  <button key={f.v} onClick={() => setBullStatut(f.v)} style={{
                    padding: '3px 10px', borderRadius: 4, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontWeight: bullStatut === f.v ? 600 : 400,
                    backgroundColor: bullStatut === f.v ? '#fff' : 'transparent',
                    color: bullStatut === f.v ? '#1e2329' : '#5a6478',
                    boxShadow: bullStatut === f.v ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                  }}>{f.label}</button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 4, backgroundColor: '#f4f5f7', padding: 3, borderRadius: 6 }}>
                {periodes.map(p => (
                  <button key={p} onClick={() => setBullPeriode(p)} style={{
                    padding: '3px 10px', borderRadius: 4, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontWeight: bullPeriode === p ? 600 : 400,
                    backgroundColor: bullPeriode === p ? '#fff' : 'transparent',
                    color: bullPeriode === p ? '#1e2329' : '#5a6478',
                    boxShadow: bullPeriode === p ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                  }}>{p === 'TOUS' ? 'Toutes périodes' : p}</button>
                ))}
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: '#8490a0' }}>
                {filteredBulletins.length} / {mockBulletins.length} bulletin(s)
              </span>
            </div>

            {/* Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Référence', 'Artisan', 'Structure', 'Période', 'Brut', 'Ret. salariales', 'Charges patronales', 'Net à payer', 'Total à reverser', 'Statut', ''].map(h => (
                      <th key={h} style={TH}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredBulletins.length === 0 ? (
                    <tr>
                      <td colSpan={11} style={{ ...TD, textAlign: 'center', color: '#8490a0', padding: 32 }}>
                        Aucun bulletin correspondant aux filtres sélectionnés.
                      </td>
                    </tr>
                  ) : filteredBulletins.map(b => (
                    <React.Fragment key={b.id}>
                      <tr
                        onClick={() => setExpandedBull(expandedBull === b.id ? null : b.id)}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7fbf9'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                        style={{ cursor: 'pointer' }}
                      >
                        <td style={{ ...TD, fontFamily: 'monospace', fontSize: 11, color: '#1e6b40' }}>{b.reference}</td>
                        <td style={{ ...TD, fontWeight: 600 }}>{b.artisanNom}</td>
                        <td style={{ ...TD, fontSize: 12, color: '#5a6478' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Building2 size={11} color="#8490a0" />
                            {b.structureNom}
                          </div>
                        </td>
                        <td style={{ ...TD, fontWeight: 600, color: '#8b5e3c' }}>{b.periode}</td>
                        <td style={{ ...TD, fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(b.salaireBrut)}</td>
                        <td style={{ ...TD, color: '#c0392b', fontWeight: 600, whiteSpace: 'nowrap' }}>– {fm(b.retenuesSalariales)}</td>
                        <td style={{ ...TD, color: '#7c3aed', fontWeight: 600, whiteSpace: 'nowrap' }}>+ {fm(b.chargesEmployeur)}</td>
                        <td style={{ ...TD, color: '#1e6b40', fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(b.netAPayer)}</td>
                        <td style={{ ...TD, color: '#d97706', fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(b.totalAReversement)}</td>
                        <td style={TD}>{bulletinBadge(b.statut)}</td>
                        <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              onClick={e => { e.stopPropagation(); navigate(`/cotisations/bulletin/${b.id}`); }}
                              title="Voir le détail"
                              style={{ width: 26, height: 26, border: '1px solid #a0d8b8', borderRadius: 4, backgroundColor: '#f0faf4', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Eye size={12} color="#1e6b40" />
                            </button>
                            <button
                              onClick={e => { e.stopPropagation(); setExpandedBull(expandedBull === b.id ? null : b.id); }}
                              title="Détail cotisations"
                              style={{ width: 26, height: 26, border: '1px solid #d0d5de', borderRadius: 4, backgroundColor: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <BarChart3 size={12} color="#5a6478" />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded bulletin detail */}
                      {expandedBull === b.id && (
                        <tr>
                          <td colSpan={11} style={{ padding: 0, borderBottom: '2px solid #e0e3e8' }}>
                            <div style={{ backgroundColor: '#f7fbf9', padding: '12px 24px', borderLeft: '3px solid #8b5e3c' }}>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                {/* Retenues salariales */}
                                <div>
                                  <div style={{ fontSize: 11, fontWeight: 700, color: '#c0392b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                                    Retenues salariales
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    {b.lignesRetenueSalariale.map(lr => (
                                      <div key={lr.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 10px', backgroundColor: '#fff', borderRadius: 4, border: `1px solid ${orgColor[lr.organisme]}20`, borderLeft: `3px solid ${orgColor[lr.organisme]}` }}>
                                        <div>
                                          <span style={{ fontSize: 11, fontWeight: 600, color: orgColor[lr.organisme] }}>{lr.organisme.replace('_', ' ')}</span>
                                          <span style={{ fontSize: 11, color: '#8490a0', marginLeft: 6 }}>{lr.libelle}</span>
                                        </div>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: orgColor[lr.organisme] }}>– {fm(lr.montant)}</span>
                                      </div>
                                    ))}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', backgroundColor: '#fdecea', borderRadius: 4, fontWeight: 700 }}>
                                      <span style={{ fontSize: 12, color: '#c0392b' }}>Total retenues salariales</span>
                                      <span style={{ fontSize: 13, color: '#c0392b' }}>– {fm(b.retenuesSalariales)}</span>
                                    </div>
                                  </div>
                                </div>
                                {/* Charges patronales */}
                                <div>
                                  <div style={{ fontSize: 11, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                                    Charges patronales
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    {b.lignesChargeEmployeur.map(lc => (
                                      <div key={lc.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 10px', backgroundColor: '#fff', borderRadius: 4, border: `1px solid ${orgColor[lc.organisme]}20`, borderLeft: `3px solid ${orgColor[lc.organisme]}` }}>
                                        <div>
                                          <span style={{ fontSize: 11, fontWeight: 600, color: orgColor[lc.organisme] }}>{lc.organisme.replace('_', ' ')}</span>
                                          <span style={{ fontSize: 11, color: '#8490a0', marginLeft: 6 }}>{lc.libelle}</span>
                                        </div>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: orgColor[lc.organisme] }}>{fm(lc.montant)}</span>
                                      </div>
                                    ))}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', backgroundColor: '#ede9fe', borderRadius: 4, fontWeight: 700 }}>
                                      <span style={{ fontSize: 12, color: '#7c3aed' }}>Total charges patronales</span>
                                      <span style={{ fontSize: 13, color: '#7c3aed' }}>{fm(b.chargesEmployeur)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* Dates */}
                              <div style={{ display: 'flex', gap: 16, marginTop: 10, paddingTop: 10, borderTop: '1px solid #d0e8db' }}>
                                {b.dateValidation && (
                                  <span style={{ fontSize: 11, color: '#5a6478' }}>
                                    Validé le : <strong>{fd(b.dateValidation)}</strong>
                                  </span>
                                )}
                                {b.datePaiement && (
                                  <span style={{ fontSize: 11, color: '#1e6b40' }}>
                                    Payé le : <strong>{fd(b.datePaiement)}</strong>
                                  </span>
                                )}
                                <span style={{ fontSize: 11, color: '#5a6478', marginLeft: 'auto' }}>
                                  Créé le : <strong>{fd(b.dateCreation)}</strong>
                                </span>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>

              {/* Footer */}
              <div style={{ padding: '8px 12px', borderTop: '1px solid #e0e3e8', backgroundColor: '#f7f8fa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#8490a0' }}>{filteredBulletins.length} bulletin(s) affiché(s)</span>
                <div style={{ display: 'flex', gap: 20, fontSize: 11, color: '#5a6478' }}>
                  <span>Brut total : <strong style={{ color: '#1e2329' }}>{fm(filteredBulletins.reduce((s, b) => s + b.salaireBrut, 0))}</strong></span>
                  <span>Ret. salariales : <strong style={{ color: '#c0392b' }}>{fm(filteredBulletins.reduce((s, b) => s + b.retenuesSalariales, 0))}</strong></span>
                  <span>Charges patron. : <strong style={{ color: '#7c3aed' }}>{fm(filteredBulletins.reduce((s, b) => s + b.chargesEmployeur, 0))}</strong></span>
                  <span>À reverser : <strong style={{ color: '#d97706' }}>{fm(filteredBulletins.reduce((s, b) => s + b.totalAReversement, 0))}</strong></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            TAB 3 — Reversements
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'reversements' && (
          <div>
            {/* Org summary cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 16 }}>
              {orgSummary.map(org => {
                const pct = org.du > 0 ? Math.round((org.reverse / org.du) * 100) : 0;
                const color = orgColor[org.org];
                return (
                  <div key={org.org} style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderTop: `3px solid ${color}`, borderRadius: 8, padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: color }} />
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#1e2329' }}>{org.org.replace('_', ' ')}</span>
                    </div>
                    <div style={{ fontSize: 10, color: '#8490a0', marginBottom: 6, lineHeight: 1.4 }}>{org.libelle}</div>
                    <div style={{ fontSize: 11, color: '#5a6478', marginBottom: 2 }}>Dû : <strong style={{ color: '#1e2329' }}>{fm(org.du)}</strong></div>
                    <div style={{ fontSize: 11, color: '#1e6b40', marginBottom: 2 }}>Reversé : <strong>{fm(org.reverse)}</strong></div>
                    <div style={{ fontSize: 11, color: org.restant > 0 ? '#d97706' : '#1e6b40', marginBottom: 8 }}>
                      Restant : <strong>{fm(org.restant)}</strong>
                    </div>
                    <div style={{ height: 5, backgroundColor: '#f0f2f5', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, backgroundColor: pct === 100 ? '#1e6b40' : color, borderRadius: 3 }} />
                    </div>
                    <div style={{ fontSize: 10, color: '#a8b0be', marginTop: 3 }}>{pct}% reversé</div>
                  </div>
                );
              })}
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
              <Filter size={13} color="#8490a0" />
              <div style={{ display: 'flex', gap: 4, backgroundColor: '#f4f5f7', padding: 3, borderRadius: 6 }}>
                {([
                  { v: 'TOUS', label: 'Tous statuts' },
                  { v: 'A_REVERSER', label: 'À reverser' },
                  { v: 'EN_PREPARATION', label: 'En préparation' },
                  { v: 'PROGRAMME', label: 'Programmé' },
                  { v: 'REVERSE', label: 'Reversé' },
                  { v: 'PARTIELLEMENT_REVERSE', label: 'Part. reversé' },
                  { v: 'EN_ANOMALIE', label: 'Anomalie' },
                ] as { v: ReversementStatus | 'TOUS'; label: string }[]).map(f => (
                  <button key={f.v} onClick={() => setRevStatut(f.v)} style={{
                    padding: '3px 10px', borderRadius: 4, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontWeight: revStatut === f.v ? 600 : 400,
                    backgroundColor: revStatut === f.v ? '#fff' : 'transparent',
                    color: revStatut === f.v ? '#1e2329' : '#5a6478',
                    boxShadow: revStatut === f.v ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                  }}>{f.label}</button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 4, backgroundColor: '#f4f5f7', padding: 3, borderRadius: 6 }}>
                {(['TOUS', 'CNPS', 'CMU', 'DGI', 'FONDS_PREVOYANCE', 'PGMA'] as (OrgType | 'TOUS')[]).map(o => (
                  <button key={o} onClick={() => setRevOrg(o)} style={{
                    padding: '3px 10px', borderRadius: 4, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontWeight: revOrg === o ? 600 : 400,
                    backgroundColor: revOrg === o ? '#fff' : 'transparent',
                    color: revOrg === o ? (o === 'TOUS' ? '#1e2329' : orgColor[o as OrgType]) : '#5a6478',
                    boxShadow: revOrg === o ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                  }}>{o === 'TOUS' ? 'Tous' : o.replace('_', ' ')}</button>
                ))}
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: '#8490a0' }}>
                {filteredReversements.length} / {mockReversements.length} reversement(s)
              </span>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '6px 12px', backgroundColor: '#f0faf4', color: '#1e6b40',
                border: '1px solid #a0d8b8', borderRadius: 5, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              }}>
                + Créer lot de reversement
              </button>
            </div>

            {/* Table */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Organisme', 'Libellé', 'Période', 'Année', 'Montant dû', 'Montant reversé', 'Restant', 'Statut', 'Date prévue', 'Date effective', 'Référence', 'Lot'].map(h => (
                      <th key={h} style={TH}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredReversements.length === 0 ? (
                    <tr>
                      <td colSpan={12} style={{ ...TD, textAlign: 'center', color: '#8490a0', padding: 32 }}>
                        Aucun reversement correspondant aux filtres sélectionnés.
                      </td>
                    </tr>
                  ) : filteredReversements.map(r => {
                    const color = orgColor[r.organisme];
                    return (
                      <tr key={r.id}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7fbf9'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                      >
                        <td style={TD}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: color, flexShrink: 0 }} />
                            <span style={{ fontWeight: 700, color, fontSize: 12 }}>{r.organisme.replace('_', ' ')}</span>
                          </div>
                        </td>
                        <td style={{ ...TD, fontSize: 12, color: '#5a6478' }}>{r.libelle}</td>
                        <td style={{ ...TD, fontWeight: 600, color: '#8b5e3c' }}>{r.periode}</td>
                        <td style={{ ...TD, fontSize: 12, color: '#5a6478' }}>{r.annee}</td>
                        <td style={{ ...TD, fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(r.montantDu)}</td>
                        <td style={{ ...TD, color: '#1e6b40', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          {r.montantReverse > 0 ? fm(r.montantReverse) : <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                        <td style={{ ...TD, whiteSpace: 'nowrap' }}>
                          <span style={{ color: r.montantRestant === 0 ? '#1e6b40' : r.montantRestant < r.montantDu ? '#d97706' : '#c0392b', fontWeight: 600 }}>
                            {r.montantRestant === 0 ? '—' : fm(r.montantRestant)}
                          </span>
                        </td>
                        <td style={TD}>{reversementBadge(r.status)}</td>
                        <td style={{ ...TD, fontSize: 12, color: '#5a6478', whiteSpace: 'nowrap' }}>
                          {r.datePrevue ? fd(r.datePrevue) : <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                        <td style={{ ...TD, fontSize: 12, color: r.dateEffective ? '#1e6b40' : '#a8b0be', whiteSpace: 'nowrap' }}>
                          {r.dateEffective ? fd(r.dateEffective) : '—'}
                        </td>
                        <td style={{ ...TD, fontFamily: 'monospace', fontSize: 11, color: '#1e6b40', whiteSpace: 'nowrap' }}>
                          {r.reference || <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                        <td style={{ ...TD, fontFamily: 'monospace', fontSize: 11, color: '#8490a0' }}>
                          {r.lotId || <span style={{ color: '#a8b0be' }}>—</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr style={{ backgroundColor: '#f7f8fa', borderTop: '2px solid #e0e3e8' }}>
                    <td colSpan={4} style={{ ...TD, fontWeight: 700, color: '#1e2329' }}>TOTAL</td>
                    <td style={{ ...TD, fontWeight: 700, whiteSpace: 'nowrap' }}>{fm(filteredReversements.reduce((s, r) => s + r.montantDu, 0))}</td>
                    <td style={{ ...TD, fontWeight: 700, color: '#1e6b40', whiteSpace: 'nowrap' }}>{fm(filteredReversements.reduce((s, r) => s + r.montantReverse, 0))}</td>
                    <td style={{ ...TD, fontWeight: 700, color: '#d97706', whiteSpace: 'nowrap' }}>{fm(filteredReversements.reduce((s, r) => s + r.montantRestant, 0))}</td>
                    <td colSpan={5} />
                  </tr>
                </tfoot>
              </table>

              {/* Anomalies banner */}
              {mockReversements.filter(r => r.status === 'EN_ANOMALIE' && r.anomalieDescription).length > 0 && (
                <div style={{ padding: '10px 16px', borderTop: '1px solid #e0e3e8', backgroundColor: '#fef2f2' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <AlertTriangle size={14} style={{ color: '#c0392b', flexShrink: 0, marginTop: 1 }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#7f1d1d', marginBottom: 4 }}>
                        Anomalie(s) détectée(s)
                      </div>
                      {mockReversements.filter(r => r.anomalieDescription).map(r => (
                        <div key={r.id} style={{ fontSize: 12, color: '#7f1d1d', marginTop: 2 }}>
                          <strong>{r.organisme} — {r.periode}</strong> : {r.anomalieDescription}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            TAB 4 — Règles de ventilation
        ══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'regles' && (
          <div>
            {/* Two sub-sections: PRESTATION + SALAIRE */}
            {(['PRESTATION', 'SALAIRE'] as FluxType[]).map(fluxType => {
              const regles = mockVentilationRegles.filter(r => r.fluxType === fluxType);
              const totalPct = regles.filter(r => r.actif && r.type === 'POURCENTAGE').reduce((s, r) => s + r.valeur, 0);
              return (
                <div key={fluxType} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#1e2329' }}>
                      Flux type : {fluxType === 'PRESTATION' ? 'Prestations artisanes' : 'Bulletins de paie / Salaires'}
                    </div>
                    <span style={{
                      fontSize: 10, padding: '2px 8px', borderRadius: 10, fontWeight: 600,
                      backgroundColor: fluxType === 'PRESTATION' ? '#d1fae5' : '#ede9fe',
                      color: fluxType === 'PRESTATION' ? '#065f46' : '#4c1d95',
                    }}>
                      {fluxType}
                    </span>
                    <span style={{
                      fontSize: 11, fontWeight: 600, marginLeft: 'auto',
                      color: totalPct === 100 ? '#1e6b40' : '#c0392b',
                      backgroundColor: totalPct === 100 ? '#d1fae5' : '#fee2e2',
                      padding: '2px 10px', borderRadius: 4,
                    }}>
                      {totalPct === 100 ? `Somme = ${totalPct}%` : `Somme = ${totalPct}% (hors 100%)`}
                    </span>
                  </div>

                  <div style={{ backgroundColor: '#fff', border: '1px solid #e0e3e8', borderRadius: 6, overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          {['Ordre', 'Organisme', 'Nom de la règle', 'Libellé', 'Type', 'Valeur', 'Portée', 'Date d\'effet', 'Actif'].map(h => (
                            <th key={h} style={TH}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {regles.sort((a, b) => a.ordre - b.ordre).map(r => (
                          <tr key={r.id}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#f7fbf9'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                            style={{ opacity: r.actif ? 1 : 0.55 }}
                          >
                            <td style={{ ...TD, textAlign: 'center', fontWeight: 700, color: '#8490a0', width: 48 }}>
                              {r.ordre}
                            </td>
                            <td style={TD}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: orgColor[r.organisme], flexShrink: 0 }} />
                                <span style={{ fontWeight: 700, color: orgColor[r.organisme], fontSize: 12 }}>
                                  {r.organisme.replace('_', ' ')}
                                </span>
                              </div>
                            </td>
                            <td style={{ ...TD, fontWeight: 600, fontSize: 12 }}>{r.nom}</td>
                            <td style={{ ...TD, fontSize: 12, color: '#5a6478' }}>{r.libelle}</td>
                            <td style={TD}>
                              <span style={{
                                fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 4,
                                backgroundColor: r.type === 'POURCENTAGE' ? '#dbeafe' : '#fef3c7',
                                color: r.type === 'POURCENTAGE' ? '#1e40af' : '#92400e',
                              }}>
                                {r.type === 'POURCENTAGE' ? 'Pourcentage' : 'Montant fixe'}
                              </span>
                            </td>
                            <td style={{ ...TD, fontWeight: 700, color: orgColor[r.organisme], fontSize: 14 }}>
                              {r.type === 'POURCENTAGE' ? `${r.valeur}%` : fm(r.valeur)}
                            </td>
                            <td style={TD}>
                              <span style={{ fontSize: 11, color: '#5a6478', backgroundColor: '#f0f2f5', padding: '2px 8px', borderRadius: 4 }}>
                                {r.portee.replace(/_/g, ' ')}
                              </span>
                            </td>
                            <td style={{ ...TD, fontSize: 12, color: '#5a6478', whiteSpace: 'nowrap' }}>{fd(r.dateEffet)}</td>
                            <td style={{ ...TD, textAlign: 'center' }}>
                              {r.actif
                                ? <CheckCircle2 size={16} color="#1e6b40" />
                                : <XCircle size={16} color="#a8b0be" />}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr style={{ backgroundColor: '#f7f8fa', borderTop: '2px solid #e0e3e8' }}>
                          <td colSpan={5} style={{ ...TD, fontWeight: 700, color: '#1e2329', textAlign: 'right', fontSize: 12 }}>
                            Total taux actifs (pourcentage) :
                          </td>
                          <td style={{ ...TD, fontWeight: 700, fontSize: 14, color: totalPct === 100 ? '#1e6b40' : '#c0392b' }}>
                            {totalPct}%
                          </td>
                          <td colSpan={3} />
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Visual breakdown bar */}
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, color: '#8490a0', marginBottom: 4, fontWeight: 500 }}>
                      Répartition visuelle des taux actifs
                    </div>
                    <div style={{ display: 'flex', height: 20, borderRadius: 4, overflow: 'hidden', border: '1px solid #e0e3e8' }}>
                      {regles.filter(r => r.actif && r.type === 'POURCENTAGE').map(r => (
                        <div key={r.id}
                          title={`${r.organisme}: ${r.valeur}%`}
                          style={{
                            flex: r.valeur, backgroundColor: orgColor[r.organisme],
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 10, fontWeight: 700, color: '#fff',
                            overflow: 'hidden',
                          }}
                        >
                          {r.valeur >= 1 ? `${r.valeur}%` : ''}
                        </div>
                      ))}
                      {totalPct < 100 && (
                        <div style={{ flex: 100 - totalPct, backgroundColor: '#f0f2f5' }} title={`Non attribué: ${100 - totalPct}%`} />
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 6, flexWrap: 'wrap' }}>
                      {regles.filter(r => r.actif).map(r => (
                        <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: orgColor[r.organisme] }} />
                          <span style={{ fontSize: 11, color: '#5a6478' }}>
                            {r.organisme.replace('_', ' ')} — {r.type === 'POURCENTAGE' ? `${r.valeur}%` : fm(r.valeur)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Info banner */}
            <div style={{ display: 'flex', gap: 10, padding: '12px 16px', backgroundColor: '#faf3eb', border: '1px solid #d4a882', borderRadius: 6, marginTop: 8 }}>
              <AlertCircle size={16} color="#8b5e3c" style={{ flexShrink: 0, marginTop: 1 }} />
              <div style={{ fontSize: 12, color: '#7c4a2d' }}>
                <strong>Règles en lecture seule.</strong> La modification des règles de ventilation nécessite les droits ADMINISTRATEUR et entraîne un recalcul automatique des ventilations non validées.
                Contactez votre responsable financier ou la DSI pour tout ajustement.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
