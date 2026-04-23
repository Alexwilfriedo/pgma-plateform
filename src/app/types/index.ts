export type UserRole =
  | 'AGENT_ENROLEMENT' | 'AGENT_VALIDATION' | 'SUPERVISEUR' | 'ADMINISTRATEUR'
  | 'AGENT_FINANCIER' | 'LECTEUR' | 'SUPPORT';

export type TypeArtisan = 'PRESTATAIRE' | 'SALARIE' | 'MIXTE';
export type FluxType = 'PRESTATION' | 'SALAIRE' | 'PRIME' | 'AUTRE';
export type PorteeRegle = 'GLOBALE' | 'PAR_TYPE_ARTISAN' | 'PAR_TYPE_STRUCTURE' | 'PAR_METIER';
export type StatutFluxPrestation =
  | 'EN_ATTENTE_PAIEMENT' | 'PAYE' | 'RAPPROCHE' | 'VENTILE' | 'EN_ANOMALIE';
export type StatutBulletin =
  | 'BROUILLON' | 'CALCULE' | 'VALIDE' | 'PAYE' | 'PARTIELLEMENT_PAYE' | 'EN_ANOMALIE';

export type DossierStatus =
  | 'BROUILLON' | 'SOUMIS' | 'EN_VALIDATION' | 'A_CORRIGER' | 'VALIDE' | 'REJETE';

export type PublicStatus = 'NON_PUBLIE' | 'PUBLIE' | 'SUSPENDU';
export type CotisationStatus =
  | 'A_JOUR' | 'EN_RETARD' | 'IMPAYEE'
  | 'PARTIELLEMENT_PAYEE' | 'RAPPROCHEE' | 'EN_ANOMALIE';
export type VentilationStatus = 'NON_CALCULEE' | 'CALCULEE' | 'A_VALIDER' | 'VALIDEE' | 'EN_ANOMALIE';
export type ReversementStatus =
  | 'A_REVERSER' | 'EN_PREPARATION' | 'PROGRAMME'
  | 'REVERSE' | 'PARTIELLEMENT_REVERSE' | 'EN_ANOMALIE';
export type OrgType = 'CNPS' | 'CMU' | 'DGI' | 'FONDS_PREVOYANCE' | 'PGMA';
export type CarteStatus = 'DEMANDEE' | 'EN_PRODUCTION' | 'ACTIVE' | 'SUSPENDUE' | 'EXPIREE';
export type RattachementStatus = 'EN_ATTENTE' | 'ACCEPTE' | 'REFUSE' | 'EXPIRE';
export type SyncStatus = 'OK' | 'EN_ATTENTE' | 'ECHEC';
export type AlertNiveau = 'INFO' | 'WARN' | 'CRITICAL';
export type ProStatus = 'ACTIF' | 'INACTIF' | 'NON_INSCRIT';
export type SituationType = 'INDEPENDANT' | 'RATTACHE';

export interface AuthUser {
  id: string; nom: string; prenom: string; email: string;
  role: UserRole; structure?: string; lastLogin?: string;
}

export interface Artisan {
  id: string; numeroDossier: string; nom: string; prenom: string;
  dateNaissance: string; sexe: 'M' | 'F'; telephone: string; email?: string; cni?: string;
  metierPrincipal: string; secteurActivite: string; specialites: string[];
  niveauFormation?: string; experienceAnnees?: number;
  localisation: { commune: string; prefecture: string; region: string; };
  dossierStatus: DossierStatus; publicStatus: PublicStatus; syncStatus: SyncStatus;
  situationType: SituationType; proStatus: ProStatus; proBusinessStructureId?: string;
  typeArtisan?: TypeArtisan;
  dateCreation: string; dateSoumission?: string; dateMaj: string;
  agentEnrolement: string; agentValidation?: string;
  motifRejet?: string; motifCorrection?: string; prioritaire?: boolean;
}

export type TypeEntreprise = 'STANDARD' | 'EMPLOYEUR_RESIDENTIEL' | 'BTP_INTERIM';

export interface PersonnelEntreprise {
  id: string; nom: string; prenom: string; fonction: string;
  typeContrat: 'CDI' | 'CDD' | 'JOURNALIER' | 'INTERIM';
  salaireJournalier?: number; salaireMensuel?: number;
  telephone: string; dateDebut: string;
  statutPaie: 'A_JOUR' | 'EN_RETARD' | 'EN_ATTENTE';
  artisanId?: string;
}

export interface FichePaiePersonnel {
  id: string; personnelId: string; reference: string;
  periode: string; joursTravailes?: number;
  montantBrut: number; retenues: number; netPaye: number;
  statut: 'PAYE' | 'EN_ATTENTE' | 'PARTIEL' | 'EN_ANOMALIE';
  datePaiement?: string;
}

export interface Enterprise {
  id: string; nom: string; raisonSociale: string; formeJuridique: string;
  secteurActivite: string; sousecteur?: string; commune: string; prefecture: string; region: string;
  responsable: string; telephone: string; email?: string; rccm?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDUE';
  typeEntreprise?: TypeEntreprise;
  dateCreation: string; artisansRattaches: number;
  nbSalariesFixes?: number; nbInterimaires?: number;
  personnel?: PersonnelEntreprise[];
  fichesPaie?: FichePaiePersonnel[];
}

export interface Structure {
  id: string; nom: string; sigle?: string;
  type: 'CHAMBRE_METIERS' | 'GROUPEMENT' | 'FEDERATION' | 'COOPERATIVE' | 'ASSOCIATION';
  prefecture: string; region: string; responsable: string; telephone: string; email?: string;
  status: 'ACTIVE' | 'INACTIVE'; membresCount: number; dateCreation: string;
}

export interface Cotisation {
  id: string; artisanId: string; artisanNom: string; numeroDossier: string;
  periode: string; annee: number; montant: number; montantPaye?: number;
  echeance: string; datePaiement?: string; status: CotisationStatus;
  modePaiement?: string; referencePaiement?: string;
  rapprochee?: boolean; ventilationStatus?: VentilationStatus;
  anomalieDescription?: string;
}

export interface VentilationRegle {
  id: string; nom: string; organisme: OrgType; libelle: string;
  type: 'POURCENTAGE' | 'MONTANT_FIXE'; valeur: number;
  ordre: number; actif: boolean; dateEffet: string; couleur: string;
  fluxType: FluxType; portee: PorteeRegle;
}

export interface LigneRetenue {
  id: string; organisme: OrgType; libelle: string;
  type: 'POURCENTAGE' | 'MONTANT_FIXE'; taux?: number; montant: number;
}

export interface LigneCharge {
  id: string; organisme: OrgType; libelle: string;
  type: 'POURCENTAGE' | 'MONTANT_FIXE'; taux?: number; montant: number;
}

export interface Prestation {
  id: string; reference: string; artisanId: string; artisanNom: string;
  clientNom?: string; description: string; date: string;
  montantBrut: number; lignesRetenue: LigneRetenue[];
  retenueTotal: number; netVerse: number;
  statutPaiement: StatutFluxPrestation; ventilationStatus: VentilationStatus;
  dateCreation: string; dateModification?: string;
}

export interface BulletinPaie {
  id: string; reference: string; artisanId: string; artisanNom: string;
  structureId: string; structureNom: string; periode: string;
  salaireBrut: number; lignesRetenueSalariale: LigneRetenue[];
  retenuesSalariales: number; lignesChargeEmployeur: LigneCharge[];
  chargesEmployeur: number; netAPayer: number; totalAReversement: number;
  statut: StatutBulletin; dateCreation: string;
  dateValidation?: string; datePaiement?: string;
}

export interface LigneVentilation {
  id: string; cotisationId: string; regleId: string;
  organisme: OrgType; libelle: string; montantCalcule: number;
  status: VentilationStatus; dateCalcul?: string; dateValidation?: string;
}

export interface Reversement {
  id: string; organisme: OrgType; libelle: string;
  periode: string; annee: number;
  montantDu: number; montantReverse: number; montantRestant: number;
  status: ReversementStatus;
  datePrevue?: string; dateEffective?: string;
  reference?: string; lotId?: string; anomalieDescription?: string;
}

export interface CarteArtisan {
  id: string; artisanId: string; artisanNom: string; numeroDossier: string;
  numeroCarte?: string; status: CarteStatus;
  dateDemande: string; dateEmission?: string; dateExpiration?: string; lieuRetrait?: string;
}

export interface Rattachement {
  id: string; artisanId: string; artisanNom: string;
  structureId: string; structureNom: string; structureType: string;
  status: RattachementStatus; dateInvitation: string;
  dateExpiration?: string; dateReponse?: string;
  agentInvitation: string; motifRefus?: string;
}

export interface AuditLog {
  id: string; timestamp: string; userId: string; userName: string;
  userRole: UserRole; action: string; module: string; entityId?: string;
  details: string; ipAdresse: string; niveau: AlertNiveau;
}

export type CompteStatus = 'ACTIF' | 'SUSPENDU' | 'INACTIF' | 'EN_ATTENTE';
export type ImportStatus = 'EN_COURS' | 'TERMINE' | 'ERREUR' | 'ANNULE';
export type ExportStatus = 'GENERE' | 'EN_COURS' | 'ERREUR';
export type ExportFormat = 'CSV' | 'XLSX' | 'PDF' | 'JSON';

export interface InternalUser {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: UserRole;
  direction: string;
  service: string;
  localisation: string;
  status: CompteStatus;
  dateCreation: string;
  derniereConnexion?: string;
  matricule: string;
}

export interface PermissionSet {
  voir: boolean; creer: boolean; modifier: boolean;
  valider: boolean; suspendre: boolean; exporter: boolean; administrer: boolean;
}

export interface AdminRole {
  id: string;
  code: UserRole;
  nom: string;
  description: string;
  niveau: number;
  nbUtilisateurs: number;
  actif: boolean;
  couleur: string;
  permissions: Record<string, PermissionSet>;
}

export interface ImportRecord {
  id: string;
  type: string;
  fichier: string;
  date: string;
  initiePar: string;
  status: ImportStatus;
  nbLignesTotal: number;
  nbLignesValides: number;
  nbErreurs: number;
  duree?: string;
  erreurs?: { ligne: number; champ: string; message: string }[];
}

export interface ExportRecord {
  id: string;
  type: string;
  format: ExportFormat;
  date: string;
  initiePar: string;
  status: ExportStatus;
  nbLignes: number;
  fichier?: string;
  taille?: string;
}