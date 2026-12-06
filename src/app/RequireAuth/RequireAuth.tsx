import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Spinner } from '../../components/Spinner';
import { configuredWelcomeUrl, loginPathFor } from '../../utils/redirect';
import { useAuth } from '../AuthProvider';

/**
 * Открывает главную гостю на отдельном сайте, если задан его адрес.
 * С закрытых страниц направляет гостя на вход с возвратом по ?redirect=.
 * При выходе из аккаунта или его удалении отправляет на вход без возврата.
 */
export function RequireAuth() {
  const { status, user, signedOut } = useAuth();
  const location = useLocation();

  const welcomeUrl =
    status === 'ready' && !user && !signedOut && location.pathname === '/'
      ? configuredWelcomeUrl(import.meta.env.VITE_WELCOME_URL, window.location.origin)
      : null;

  useEffect(() => {
    if (welcomeUrl) window.location.replace(welcomeUrl);
  }, [welcomeUrl]);

  if (status === 'loading' || welcomeUrl) return <Spinner page />;
  if (!user) {
    return <Navigate to={signedOut ? '/login' : loginPathFor(location.pathname + location.search)} replace />;
  }
  return <Outlet />;
}
