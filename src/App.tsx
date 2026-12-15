import './App.css';
import { lazy, Suspense, type ReactNode } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { AuthProvider } from '@/features/auth/context/AuthProvider';
import { useAuth } from '@/features/auth/hooks/useAuth';
import LoadingState from '@/shared/components/LoadingState';
import { useLanguage } from '@/shared/i18n/useLanguage';

const LandingPage = lazy(() => import('@/features/landing/pages/LandingPage'));
const LearnDixiePage = lazy(
  () => import('@/features/learn/pages/LearnDixiePage'),
);
const PortfolioPage = lazy(
  () => import('@/features/portfolio/pages/PortfolioPage'),
);
const PortfolioDemoPage = lazy(
  () => import('@/features/portfolio-demo/pages/PortfolioDemoPage'),
);
const PublicPortfolioPage = lazy(
  () => import('@/features/public-portfolio/pages/PublicPortfolioPage'),
);

const reservedPublicUsernames = new Set([
  'dashboard',
  'login',
  'learn',
  'portfolio',
  'settings',
  'verify-email',
]);

function withAuthProvider(element: ReactNode) {
  return <AuthProvider>{element}</AuthProvider>;
}

function PublicPortfolioRoute() {
  const { username } = useParams();

  if (username && reservedPublicUsernames.has(username.toLowerCase())) {
    return <Navigate to="/" replace />;
  }

  return <PublicPortfolioPage />;
}

function ProtectedPortfolioRoute() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/"
        replace
        state={{ authMode: 'login', returnTo: location.pathname }}
      />
    );
  }

  return <PortfolioPage />;
}

function App() {
  const { t } = useLanguage();

  return (
    <BrowserRouter>
      <Suspense
        fallback={<LoadingState variant="screen" label={`${t('loadingContent')}: Dixie Cards`} />}
      >
        <Routes>
          <Route path="/" element={withAuthProvider(<LandingPage />)} />
          <Route path="/learn" element={<LearnDixiePage />} />
          <Route path="/demo/:profile" element={<PortfolioDemoPage />} />
          <Route
            path="/portfolio"
            element={withAuthProvider(<ProtectedPortfolioRoute />)}
          />
          <Route
            path="/:username"
            element={withAuthProvider(<PublicPortfolioRoute />)}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
