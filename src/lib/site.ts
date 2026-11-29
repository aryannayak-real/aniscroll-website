export interface ReleaseAsset {
  name: string;
  size: number;
  sha256: string;
  url: string;
}

export const site = {
  name: 'AniScroll',
  tagline: 'Every story. One scroll.',
  description:
    'AniScroll is a free, open-source Android app that brings manga, anime, novels, dictionary lookup, OCR, and Anki mining into one reading flow.',
  repo: 'https://github.com/aryannayak-real/AniScroll',
  releases: 'https://github.com/aryannayak-real/AniScroll/releases',
  latestRelease: 'https://github.com/aryannayak-real/AniScroll/releases/latest',
  issues: 'https://github.com/aryannayak-real/AniScroll/issues',
  discord: 'https://discord.gg/qRVrH2BW3V',
  license: 'https://github.com/aryannayak-real/AniScroll/blob/main/LICENSE',
  websiteRepo: 'https://github.com/aryannayak-real/aniscroll-website',
  minAndroid: 'Android 8.0+ (API 26)',
  /* Verified from the v1.1.8 release published 25 November 2026. The download
     section refreshes these values from the GitHub API at runtime. */
  fallbackVersion: 'v1.1.8',
  fallbackReleaseDate: '2026-11-25T08:58:44Z',
  fallbackApk: {
    name: 'AniScroll-1.1.8.apk',
    size: 297757185,
    sha256: '679980633d18fa1fb5743446be11fee18897c2a83fc828b6a05ae603e377575b',
    url: 'https://github.com/aryannayak-real/AniScroll/releases/download/v1.1.8/AniScroll-1.1.8.apk',
  },
  fallbackAssets: [
    {
      name: 'AniScroll-arm64-v8a-1.1.8.apk',
      size: 92303814,
      sha256: '10d6f62ee40c04ebc265a1f93fe4fad1b967f957f30d5653bc5b71edfca99568',
      url: 'https://github.com/aryannayak-real/AniScroll/releases/download/v1.1.8/AniScroll-arm64-v8a-1.1.8.apk',
    },
    {
      name: 'AniScroll-armeabi-v7a-1.1.8.apk',
      size: 104199302,
      sha256: 'a10be82e0d3566a81a77f7ec03942c33e666076b95d7c90fd1a2a315dd39d99e',
      url: 'https://github.com/aryannayak-real/AniScroll/releases/download/v1.1.8/AniScroll-armeabi-v7a-1.1.8.apk',
    },
    {
      name: 'AniScroll-x86-1.1.8.apk',
      size: 96248112,
      sha256: 'a9c208fbe429ec7f54cd0d8ac059b906a5ea6945a41b913cbf009cc0c22a6a77',
      url: 'https://github.com/aryannayak-real/AniScroll/releases/download/v1.1.8/AniScroll-x86-1.1.8.apk',
    },
    {
      name: 'AniScroll-x86_64-1.1.8.apk',
      size: 100434299,
      sha256: '03b694c67eb484ed63c5987fd7783ac38bd35f1006c261da9179127ad993d404',
      url: 'https://github.com/aryannayak-real/AniScroll/releases/download/v1.1.8/AniScroll-x86_64-1.1.8.apk',
    },
  ] satisfies ReleaseAsset[],
} as const;

const rawBase = import.meta.env.BASE_URL;

/** Base path with a guaranteed trailing slash. */
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** Build an absolute, base-aware site URL. */
export function url(path = ''): string {
  return `${base}${path.replace(/^\//, '')}`;
}

/** Human-readable MiB value for release assets. */
export function formatBytes(bytes: number): string {
  const mib = bytes / 1024 / 1024;
  return `${mib >= 100 ? Math.round(mib) : mib.toFixed(1)} MiB`;
}

/** Short checksum for compact UI, with the full value kept in the title. */
export function shortSha(sha: string): string {
  return `${sha.slice(0, 10)}…${sha.slice(-8)}`;
}
