export const DEFAULT_AFTER_LOGIN = '/projects';

/**
 * Возвращает безопасный путь для перехода после входа.
 * Принимаются только внутренние пути: «//evil.com» и полные URL
 * отбрасываются, чтобы ?redirect= нельзя было использовать для фишинга.
 */
export function safeRedirect(target: string | null): string {
  if (!target || !target.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) {
    return DEFAULT_AFTER_LOGIN;
  }
  return target;
}

/** Принимает настроенный HTTP(S)-адрес, отличный от главной приложения. */
export function configuredWelcomeUrl(value: string | undefined, appOrigin: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    const isHttp = url.protocol === 'https:' || url.protocol === 'http:';
    const isAppRoot = url.origin === appOrigin && url.pathname === '/';
    if (isHttp && !isAppRoot && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

export function loginPathFor(currentPath: string): string {
  return `/login?redirect=${encodeURIComponent(currentPath)}`;
}
