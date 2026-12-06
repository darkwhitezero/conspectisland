import { describe, expect, it } from 'vitest';
import { configuredWelcomeUrl, DEFAULT_AFTER_LOGIN, loginPathFor, safeRedirect } from './redirect';

describe('safeRedirect', () => {
  it('пропускает внутренний путь с параметрами', () => {
    expect(safeRedirect('/projects/p1/members?tab=1')).toBe('/projects/p1/members?tab=1');
  });

  it.each([null, '', 'https://evil.com', '//evil.com', '/\\evil.com', 'projects'])(
    'заменяет «%s» на путь по умолчанию',
    (target) => {
      expect(safeRedirect(target)).toBe(DEFAULT_AFTER_LOGIN);
    },
  );
});

describe('configuredWelcomeUrl', () => {
  const appOrigin = 'http://localhost:5173';

  it.each(['https://example.com/welcome/', 'http://localhost:4173/', `${appOrigin}/welcome/`])(
    'принимает отдельный адрес %s',
    (address) => {
      expect(configuredWelcomeUrl(address, appOrigin)).toBe(address);
    },
  );

  it.each([
    undefined,
    '',
    '/welcome',
    'https://',
    'ftp://example.com',
    'https://user@example.com',
    `${appOrigin}/`,
    `${appOrigin}/?mode=welcome#top`,
  ])('отклоняет отсутствующий или неподходящий адрес %s', (address) => {
    expect(configuredWelcomeUrl(address, appOrigin)).toBeNull();
  });
});

describe('loginPathFor', () => {
  it('кодирует исходный путь', () => {
    expect(loginPathFor('/account?x=1')).toBe('/login?redirect=%2Faccount%3Fx%3D1');
  });
});
