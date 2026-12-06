import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { createBrowserRouter, Navigate, useLocation, type RouteObject } from 'react-router';
import { adminSiteUrl, allowAdminArea, allowPublicArea } from './config/siteMode';
import { Layout } from './components/Layout';

// Pages chargées immédiatement (légères / critiques)
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { GoogleCompletion } from './pages/GoogleCompletion';

// Admin imports
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Creator imports
import { CreatorLogin } from './pages/creator/CreatorLogin';
import { CreatorRegister } from './pages/creator/CreatorRegister';
import { CreatorLayout } from './pages/creator/CreatorLayout';

// Creator lazy pages
const CreatorDashboardLazy = lazy(() => import('./pages/creator/CreatorDashboard').then(m => ({ default: m.CreatorDashboard })));
const CreatorVideosLazy      = lazy(() => import('./pages/creator/CreatorVideos').then(m => ({ default: m.CreatorVideos })));
const CreatorSettingsLazy    = lazy(() => import('./pages/creator/CreatorSettings').then(m => ({ default: m.CreatorSettings })));
const CreatorDashboardPublicLazy = lazy(() => import('./pages/CreatorDashboard').then(m => ({ default: m.CreatorDashboard })));

// Lazy load des pages légales
const FAQLazy            = lazy(() => import('./pages/legal/FAQ').then(m => ({ default: m.FAQ })));
// Documents du pack juridique (contenu unique : data/legalPack.ts)
const LegalDocumentLazy  = lazy(() => import('./pages/legal/LegalDocumentPage').then(m => ({ default: m.LegalDocumentPage })));

// Lazy load des pages lourdes — pattern identique à feeti2
const LiveLazy             = lazy(() => import('./pages/Live').then(m => ({ default: m.Live })));
const ReplayLazy           = lazy(() => import('./pages/Replay').then(m => ({ default: m.Replay })));
const ChainesLazy          = lazy(() => import('./pages/Chaines').then(m => ({ default: m.Chaines })));
const AgendaLazy           = lazy(() => import('./pages/Agenda').then(m => ({ default: m.Agenda })));
const FavoritesLazy        = lazy(() => import('./pages/Favorites').then(m => ({ default: m.Favorites })));
const EventDetailLazy      = lazy(() => import('./pages/EventDetail').then(m => ({ default: m.EventDetail })));
const EventListLazy        = lazy(() => import('./pages/EventList').then(m => ({ default: m.EventList })));
const SearchResultsLazy    = lazy(() => import('./pages/SearchResults').then(m => ({ default: m.SearchResults })));
const WatchHistoryLazy     = lazy(() => import('./pages/WatchHistory').then(m => ({ default: m.WatchHistory })));
const MyTicketsLazy        = lazy(() => import('./pages/MyTickets').then(m => ({ default: m.MyTickets })));
const ProfileLazy          = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const ChannelDetailLazy    = lazy(() => import('./pages/ChannelDetail').then(m => ({ default: m.ChannelDetail })));
const VideoPlayerLazy      = lazy(() => import('./pages/VideoPlayer').then(m => ({ default: m.VideoPlayer })));
// Pages v2 — nouvelles / mises à jour
const CreateursLazy         = lazy(() => import('./pages/Createurs').then(m => ({ default: m.Createurs })));
const CreatorDetailLazy     = lazy(() => import('./pages/CreatorDetail').then(m => ({ default: m.CreatorDetail })));
const ManageSubscriptionsLazy = lazy(() => import('./pages/ManageSubscriptions').then(m => ({ default: m.ManageSubscriptions })));
const AboutLazy             = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const PressLazy             = lazy(() => import('./pages/Press').then(m => ({ default: m.Press })));
const HelpLazy              = lazy(() => import('./pages/Help').then(m => ({ default: m.Help })));
const ContactLazy           = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));

// Lazy load admin sous-pages
const EventsManagementLazy   = lazy(() => import('./pages/admin/EventsManagement').then(m => ({ default: m.EventsManagement })));
const SystemLogsLazy         = lazy(() => import('./pages/admin/SystemLogs').then(m => ({ default: m.SystemLogs })));
const UsersManagementLazy    = lazy(() => import('./pages/admin/UsersManagement').then(m => ({ default: m.UsersManagement })));
const FinancesPageLazy       = lazy(() => import('./pages/admin/FinancesPage').then(m => ({ default: m.FinancesPage })));
const CRMPageLazy            = lazy(() => import('./pages/admin/CRMPage').then(m => ({ default: m.CRMPage })));
const NotificationsPageLazy  = lazy(() => import('./pages/admin/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const SettingsPageLazy       = lazy(() => import('./pages/admin/SettingsPage').then(m => ({ default: m.SettingsPage })));
const ModerationPageLazy     = lazy(() => import('./pages/admin/ModerationPage').then(m => ({ default: m.ModerationPage })));
const StreamingAnalyticsLazy = lazy(() => import('./pages/admin/StreamingAnalytics').then(m => ({ default: m.StreamingAnalytics })));

// Spinner de chargement commun
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

// HOC Suspense — pattern feeti2
function withSuspense<P extends object>(Component: ComponentType<P>) {
  return function SuspenseWrapper(props: P) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Component {...props} />
      </Suspense>
    );
  };
}

// Composants lazy wrappés
const Live                  = withSuspense(LiveLazy);
const Replay                = withSuspense(ReplayLazy);
const Chaines               = withSuspense(ChainesLazy);
const Agenda                = withSuspense(AgendaLazy);
const Favorites             = withSuspense(FavoritesLazy);
const EventDetail           = withSuspense(EventDetailLazy);
const EventList             = withSuspense(EventListLazy);
const SearchResults         = withSuspense(SearchResultsLazy);
const WatchHistory          = withSuspense(WatchHistoryLazy);
const MyTickets             = withSuspense(MyTicketsLazy);
const Profile               = withSuspense(ProfileLazy);
const ChannelDetail         = withSuspense(ChannelDetailLazy);
const VideoPlayer           = withSuspense(VideoPlayerLazy);
const Createurs             = withSuspense(CreateursLazy);
const CreatorDetail         = withSuspense(CreatorDetailLazy);
const ManageSubscriptions   = withSuspense(ManageSubscriptionsLazy);
const About                 = withSuspense(AboutLazy);
const Press                 = withSuspense(PressLazy);
const Help                  = withSuspense(HelpLazy);
const Contact               = withSuspense(ContactLazy);
const EventsManagement      = withSuspense(EventsManagementLazy);
const SystemLogs            = withSuspense(SystemLogsLazy);
const UsersManagement       = withSuspense(UsersManagementLazy);
const FinancesPage          = withSuspense(FinancesPageLazy);
const CRMPage               = withSuspense(CRMPageLazy);
const NotificationsPage     = withSuspense(NotificationsPageLazy);
const SettingsPage          = withSuspense(SettingsPageLazy);
const ModerationPage        = withSuspense(ModerationPageLazy);
const StreamingAnalytics    = withSuspense(StreamingAnalyticsLazy);
const CreatorDashboard      = withSuspense(CreatorDashboardLazy);
const CreatorVideos         = withSuspense(CreatorVideosLazy);
const CreatorSettings       = withSuspense(CreatorSettingsLazy);
const CreatorDashboardPublic = withSuspense(CreatorDashboardPublicLazy);

// Pages légales wrappées
const FAQ            = withSuspense(FAQLazy);
const LegalDocument  = withSuspense(LegalDocumentLazy);
const LegalTerms       = () => <LegalDocument slug="terms" />;
const LegalPrivacy     = () => <LegalDocument slug="privacy" />;
const LegalCookies     = () => <LegalDocument slug="cookies" />;
const LegalNotice      = () => <LegalDocument slug="notice" />;
const LegalRefund      = () => <LegalDocument slug="refund" />;
const LegalAdvertising = () => <LegalDocument slug="advertising" />;

function AdminRedirect() {
  return <Navigate to="/admin/dashboard" replace />;
}

// ── Espace public ─────────────────────────────────────────────────────────
const publicRoutes: RouteObject[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true,                  Component: Home },
      { path: 'live',                 Component: Live },
      { path: 'replay',               Component: Replay },
      { path: 'chaines',              Component: Chaines },
      { path: 'agenda',               Component: Agenda },
      { path: 'favorites',            Component: Favorites },
      { path: 'events',               Component: EventList },
      { path: 'event/:id',            Component: EventDetail },
      { path: 'search',               Component: SearchResults },
      { path: 'watch-history',        Component: WatchHistory },
      { path: 'my-tickets',           Component: MyTickets },
      { path: 'profile',              Component: Profile },
      { path: 'chaines/:slug',        Component: ChannelDetail },
      { path: 'video/:id',            Component: VideoPlayer },
      // Pages v2
      { path: 'createurs',            Component: Createurs },
      { path: 'creator/:id',          Component: CreatorDetail },
      { path: 'creator-profile/:id',  Component: CreatorDetail },
      { path: 'subscriptions',        Component: ManageSubscriptions },
      { path: 'creator-dashboard',    Component: CreatorDashboardPublic },
      { path: 'about',                Component: About },
      { path: 'press',                Component: Press },
      { path: 'cgu',                  Component: LegalTerms },
      { path: 'terms',                Component: LegalTerms },
      { path: 'cookies',              Component: LegalCookies },
      { path: 'help',                 Component: Help },
      { path: 'contact',              Component: Contact },
      { path: 'privacy',              Component: LegalPrivacy },
      // ── Pack juridique ─────────────────────────────────────────────────────
      { path: 'legal/terms',          Component: LegalTerms },
      { path: 'legal/privacy',        Component: LegalPrivacy },
      { path: 'legal/cookies',        Component: LegalCookies },
      { path: 'legal/notice',         Component: LegalNotice },
      { path: 'legal/refund',         Component: LegalRefund },
      { path: 'legal/advertising',    Component: LegalAdvertising },
    ],
  },
  // ── Legal (pages complètes dédiées) ──────────────────────────────────────
  { path: '/legal/faq',     Component: FAQ },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/register/google-complete',
    Component: GoogleCompletion,
  },
  // ── Creator ──────────────────────────────────────────────────────────────
  { path: '/creator/login',    Component: CreatorLogin },
  { path: '/creator/register', Component: CreatorRegister },
  {
    path: '/creator',
    Component: CreatorLayout,
    children: [
      { index: true, Component: () => <Navigate to="/creator/dashboard" replace /> },
      { path: 'dashboard', Component: CreatorDashboard },
      { path: 'videos',    Component: CreatorVideos },
      { path: 'settings',  Component: CreatorSettings },
    ],
  },
];

// ── Espace d'administration ─────────────────────────────────────────────────
const adminRoutes: RouteObject[] = [
  {
    path: '/admin/login',
    Component: AdminLogin,
  },
  {
    path: '/admin',
    Component: AdminLayout,
    children: [
      { index: true,                 Component: AdminRedirect },
      { path: 'dashboard',           Component: AdminDashboard },
      { path: 'events',              Component: EventsManagement },
      { path: 'logs',                Component: SystemLogs },
      { path: 'users',               Component: UsersManagement },
      { path: 'crm',                 Component: CRMPage },
      { path: 'notifications',       Component: NotificationsPage },
      { path: 'finances',            Component: FinancesPage },
      { path: 'settings',            Component: SettingsPage },
      { path: 'analytics/streaming', Component: StreamingAnalytics },
      { path: 'moderation',          Component: ModerationPage },
    ],
  },
];

/** Sur le site public, toute URL /admin renvoie vers le même chemin sur le domaine d'administration. */
function RedirectToAdminSite() {
  const location = useLocation();
  const target = adminSiteUrl(`${location.pathname}${location.search}`);
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return null;
}

/**
 * Séparation public / administration par domaine (voir config/siteMode.ts) :
 * www.feetiplay.com ne sert pas le back-office, admin.feetiplay.com ne sert que lui.
 */
export const router = createBrowserRouter([
  ...(allowPublicArea ? publicRoutes : []),
  ...(allowAdminArea ? adminRoutes : [{ path: '/admin/*', Component: RedirectToAdminSite }]),
  ...(allowPublicArea
    ? [
        // URL inconnue (ou ancien lien /signup) : retour propre au lieu de l'écran d'erreur brut
        { path: '/signup', element: <Navigate to="/register" replace /> },
        { path: '*', element: <Navigate to="/" replace /> },
      ]
    : [{ path: '*', element: <Navigate to="/admin/dashboard" replace /> }]),
]);
