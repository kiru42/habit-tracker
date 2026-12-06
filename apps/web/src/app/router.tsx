import { CalendarCheck, ListChecks, Users } from 'lucide-react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import {
  createHabitAction,
  deleteHabitAction,
  HabitDetailPage,
  HabitFormPage,
  habitLoader,
  HabitsListPage,
  habitsListLoader,
  updateHabitAction,
} from '@/pages/habits';
import { PrivacyPage, TermsPage } from '@/pages/legal';
import {
  DisplayNameFormSamplePage,
  DocumentSamplePage,
  GroupDetailSamplePage,
  GroupsListSamplePage,
  HabitDetailSamplePage,
  HabitFormSamplePage,
  HabitsListSamplePage,
  sampleAccount,
} from '@/pages/template-samples';
import { AppShell, type AppAccount, type AppTab } from '@/shared/ui/app-shell';
import { PublicShell, type PublicLink } from '@/shared/ui/public-shell';

// Pages d'exemple des gabarits (docs/design-system.md), sous le layout `AppShell`.
// Développement seulement : en production, `import.meta.env.DEV` vaut false et ces routes
// n'existent pas. L'onglet « Aujourd'hui » renvoie à l'accueil provisoire tant que l'écran
// du jour n'existe pas.
const sampleTabs: AppTab[] = [
  { to: '/', label: "Aujourd'hui", icon: <CalendarCheck /> },
  { to: '/gabarits/habits', label: 'Habits', icon: <ListChecks /> },
  { to: '/gabarits/groupes', label: 'Groupe', icon: <Users /> },
];

const sampleAccountMenu: AppAccount = {
  name: sampleAccount.name,
  links: [
    { to: '/gabarits/profil/nom', label: 'Profil' },
    { to: '/cgu', label: 'CGU' },
    { to: '/confidentialite', label: 'Confidentialité' },
    { to: '/', label: 'Déconnexion' },
  ],
};

// Liens du pied de page public d'exemple ; les vraies pages légales arrivent avec s01.
const samplePublicLinks: PublicLink[] = [
  { to: '/gabarits/document', label: 'CGU' },
  { to: '/gabarits/document/autre', label: 'Confidentialité' },
];

const templateSampleRoutes: RouteObject[] = [
  {
    element: <AppShell tabs={sampleTabs} account={sampleAccountMenu} />,
    children: [
      { path: '/gabarits/habits', Component: HabitsListSamplePage },
      { path: '/gabarits/groupes', Component: GroupsListSamplePage },
      { path: '/gabarits/habits/detail', Component: HabitDetailSamplePage },
      { path: '/gabarits/groupes/detail', Component: GroupDetailSamplePage },
      { path: '/gabarits/habits/nouvelle', Component: HabitFormSamplePage },
      { path: '/gabarits/profil/nom', Component: DisplayNameFormSamplePage },
    ],
  },
  {
    element: <PublicShell links={samplePublicLinks} />,
    children: [
      { path: '/gabarits/document', Component: DocumentSamplePage },
      { path: '/gabarits/document/autre', Component: DocumentSamplePage },
    ],
  },
];

// Pied de page de toutes les pages publiques : les pages légales.
const publicLinks: PublicLink[] = [
  { to: '/cgu', label: 'CGU' },
  { to: '/confidentialite', label: 'Confidentialité' },
];

// Démo CRUD jetable (branche demo/crud-design) : les habits à la racine, sous `AppShell`.
const demoTabs: AppTab[] = [
  { to: '/', label: 'Habits', icon: <ListChecks /> },
  ...(import.meta.env.DEV
    ? [{ to: '/gabarits/groupes', label: 'Groupe', icon: <Users /> }]
    : []),
];

const demoAccount: AppAccount = {
  name: 'Démo',
  links: [
    { to: '/cgu', label: 'CGU' },
    { to: '/confidentialite', label: 'Confidentialité' },
  ],
};

// Toutes les routes sont déclarées ici, dans la couche app (ADR 005, mode data).
// La table est exportée pour que les tests montent la vraie table dans un routeur mémoire.
// Toute page publique (accueil, pages légales, puis connexion et inscription) se range dans
// le groupe `PublicShell` et hérite de son pied de page.
export const routes: RouteObject[] = [
  {
    element: <AppShell tabs={demoTabs} account={demoAccount} />,
    HydrateFallback: () => null,
    children: [
      { path: '/', Component: HabitsListPage, loader: habitsListLoader },
      {
        path: '/habits/nouvelle',
        Component: HabitFormPage,
        action: createHabitAction,
      },
      {
        path: '/habits/:id',
        Component: HabitDetailPage,
        loader: habitLoader,
      },
      {
        path: '/habits/:id/modifier',
        Component: HabitFormPage,
        loader: habitLoader,
        action: updateHabitAction,
      },
      { path: '/habits/:id/supprimer', action: deleteHabitAction },
    ],
  },
  {
    element: <PublicShell links={publicLinks} />,
    children: [
      { path: '/cgu', Component: TermsPage },
      { path: '/confidentialite', Component: PrivacyPage },
    ],
  },
  ...(import.meta.env.DEV ? templateSampleRoutes : []),
];

export const router = createBrowserRouter(routes);
