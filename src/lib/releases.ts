import { useEffect, useState } from 'react';

export const REPO_URL = 'https://github.com/sumitraj-saroj/Daymark';
export const RELEASES_URL = `${REPO_URL}/releases`;
const RELEASES_API_URL =
  'https://api.github.com/repos/sumitraj-saroj/Daymark/releases?per_page=20';

interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GitHubRelease {
  tag_name: string;
  name: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  assets: GitHubAsset[];
}

export interface PlatformAsset {
  fileName: string;
  downloadUrl: string;
  sizeLabel: string;
  releaseTag: string;
  releaseTitle: string;
  releaseUrl: string;
  publishedLabel: string;
}

export interface ReleasesState {
  status: 'loading' | 'ready' | 'fallback';
  android: PlatformAsset | null;
  linux: PlatformAsset | null;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

function formatDate(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function toPlatformAsset(
  release: GitHubRelease,
  asset: GitHubAsset,
): PlatformAsset {
  return {
    fileName: asset.name,
    downloadUrl: asset.browser_download_url,
    sizeLabel: formatBytes(asset.size),
    releaseTag: release.tag_name,
    releaseTitle: release.name?.trim() || release.tag_name,
    releaseUrl: release.html_url || RELEASES_URL,
    publishedLabel: formatDate(release.published_at ?? release.created_at),
  };
}

function pickAndroidAsset(releases: GitHubRelease[]): PlatformAsset | null {
  const nonDraft = releases.filter((r) => !r.draft);

  // 1. Prefer the automated `latest-android` release with `daymark-release.apk`
  const latestAndroid = nonDraft.find((r) => r.tag_name === 'latest-android');
  if (latestAndroid) {
    const preferred =
      latestAndroid.assets.find((a) => a.name === 'daymark-release.apk') ??
      latestAndroid.assets.find((a) => a.name.toLowerCase().endsWith('.apk'));
    if (preferred) return toPlatformAsset(latestAndroid, preferred);
  }

  // 2. Otherwise pick `daymark-release.apk` from the newest release
  for (const release of nonDraft) {
    const exact = release.assets.find((a) => a.name === 'daymark-release.apk');
    if (exact) return toPlatformAsset(release, exact);
  }

  // 3. Fallback to any `.apk` in the newest release
  for (const release of nonDraft) {
    const apk = release.assets.find((a) => a.name.toLowerCase().endsWith('.apk'));
    if (apk) return toPlatformAsset(release, apk);
  }

  return null;
}

const LINUX_EXTENSIONS = ['.appimage', '.deb', '.tar.gz', '.rpm', '.flatpak'];

function pickLinuxAsset(releases: GitHubRelease[]): PlatformAsset | null {
  const nonDraft = releases.filter((r) => !r.draft);

  for (const release of nonDraft) {
    for (const ext of LINUX_EXTENSIONS) {
      const match = release.assets.find((a) => {
        const lower = a.name.toLowerCase();
        if (!lower.endsWith(ext)) return false;
        // Skip Android artifacts if any happen to be tarred
        if (lower.includes('android')) return false;
        return true;
      });
      if (match) return toPlatformAsset(release, match);
    }
  }

  return null;
}

export function useLatestReleases(): ReleasesState {
  const [state, setState] = useState<ReleasesState>({
    status: 'loading',
    android: null,
    linux: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(RELEASES_API_URL, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });

        if (!response.ok) {
          setState({ status: 'fallback', android: null, linux: null });
          return;
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          setState({ status: 'fallback', android: null, linux: null });
          return;
        }

        const releases = data as GitHubRelease[];
        const android = pickAndroidAsset(releases);
        const linux = pickLinuxAsset(releases);

        setState({
          status: android || linux ? 'ready' : 'fallback',
          android,
          linux,
        });
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        setState({ status: 'fallback', android: null, linux: null });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return state;
}
