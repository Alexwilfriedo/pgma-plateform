import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import { MainLayout } from './components/layout/MainLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { GlobalSearchPage } from './pages/GlobalSearchPage';
import { ArtisansPage } from './pages/ArtisansPage';
import { ArtisanDetailPage } from './pages/ArtisanDetailPage';
import { EnrollmentPage } from './pages/EnrollmentPage';
import { ValidationQueuePage } from './pages/ValidationQueuePage';
import { DossierDetailPage } from './pages/DossierDetailPage';
import { EnterprisesPage } from './pages/EnterprisesPage';
import { EnterpriseDetailPage } from './pages/EnterpriseDetailPage';
import { StructuresPage } from './pages/StructuresPage';
import { StructureDetailPage } from './pages/StructureDetailPage';
import { RattachementsPage } from './pages/RattachementsPage';
import { CotisationsPage } from './pages/CotisationsPage';
import { CotisationDetailPage } from './pages/CotisationDetailPage';
import { PrestationDetailPage } from './pages/PrestationDetailPage';
import { BulletinDetailPage } from './pages/BulletinDetailPage';
import { CartesArtisanPage } from './pages/CartesArtisanPage';
import { ReportingPage } from './pages/ReportingPage';
import { AuditPage } from './pages/AuditPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { AdminUserDetailPage } from './pages/AdminUserDetailPage';
import { AdminRolesPage } from './pages/AdminRolesPage';
import { AdminConfigPage } from './pages/AdminConfigPage';
import { AdminImportExportPage } from './pages/AdminImportExportPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'recherche', element: <GlobalSearchPage /> },
      { path: 'artisans', element: <ArtisansPage /> },
      { path: 'artisans/:id', element: <ArtisanDetailPage /> },
      { path: 'enrolement', element: <EnrollmentPage /> },
      { path: 'validation', element: <ValidationQueuePage /> },
      { path: 'dossiers/:id', element: <DossierDetailPage /> },
      { path: 'entreprises', element: <EnterprisesPage /> },
      { path: 'entreprises/:id', element: <EnterpriseDetailPage /> },
      { path: 'structures', element: <StructuresPage /> },
      { path: 'structures/:id', element: <StructureDetailPage /> },
      { path: 'rattachements', element: <RattachementsPage /> },
      { path: 'cotisations', element: <CotisationsPage /> },
      { path: 'cotisations/prestation/:id', element: <PrestationDetailPage /> },
      { path: 'cotisations/bulletin/:id', element: <BulletinDetailPage /> },
      { path: 'cotisations/:id', element: <CotisationDetailPage /> },
      { path: 'cartes-artisan', element: <CartesArtisanPage /> },
      { path: 'reporting', element: <ReportingPage /> },
      { path: 'audit', element: <AuditPage /> },
      { path: 'admin/utilisateurs', element: <AdminUsersPage /> },
      { path: 'admin/utilisateurs/:id', element: <AdminUserDetailPage /> },
      { path: 'admin/roles', element: <AdminRolesPage /> },
      { path: 'admin/configuration', element: <AdminConfigPage /> },
      { path: 'admin/import-export', element: <AdminImportExportPage /> },
      { path: '*', element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);