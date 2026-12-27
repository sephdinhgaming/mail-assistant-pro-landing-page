export type PlatformId = 'macos' | 'windows' | 'linux';

export interface PlatformBuild {
  id: PlatformId;
  label: string;
  architecture: string;
  minimumOs: string;
  /**
   * Drop your direct .zip archive URL here when ready (e.g. GitHub Release or CDN link).
   * Leaving this null keeps the UI in "release link pending" confirmation mode with setup steps.
   */
  downloadUrl: string | null;
}

export const FREE_RELEASE_BUILDS: Record<PlatformId, PlatformBuild> = {
  macos: {
    id: 'macos',
    label: 'macOS',
    architecture: 'Universal (Apple Silicon & Intel)',
    minimumOs: 'macOS 13 Ventura or newer',
    downloadUrl: 'https://dklabco.gumroad.com/l/mail-assistant-pro-mac-free',
  },
  windows: {
    id: 'windows',
    label: 'Windows',
    architecture: 'x64 & ARM64',
    minimumOs: 'Windows 10 / 11 (64-bit)',
    downloadUrl: null,
  },
  linux: {
    id: 'linux',
    label: 'Linux',
    architecture: 'x86_64',
    minimumOs: 'Ubuntu 22.04+ / Fedora 38+ / Arch',
    downloadUrl: null,
  },
};

export function detectUserPlatform(): PlatformId {
  if (typeof window === 'undefined') {
    return 'macos';
  }
  const nav = window.navigator as Navigator & {
    userAgentData?: {platform?: string};
  };
  const platformString = (
    nav.userAgentData?.platform ||
    nav.platform ||
    nav.userAgent ||
    ''
  ).toLowerCase();

  if (platformString.includes('win')) {
    return 'windows';
  }
  if (platformString.includes('linux') && !platformString.includes('android')) {
    return 'linux';
  }
  if (platformString.includes('mac')) {
    return 'macos';
  }
  return 'macos';
}

// Decoded only inside a click handler so the raw address never appears in static HTML.
const AUTHOR_CONTACT_CODES = [
  104, 105, 64, 107, 104, 97, 110, 103, 100, 105, 110, 104, 46, 99, 111, 109,
];

export function decodeAuthorEmail(): string {
  return String.fromCharCode(...AUTHOR_CONTACT_CODES);
}
