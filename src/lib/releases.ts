import { useEffect, useState } from 'react';

export const REPO_URL = 'https://github.com/sumitraj-saroj/Daymark';
export const RELEASES_URL = `${REPO_URL}/releases`;
export const DOCS_URL = `${REPO_URL}/tree/main/docs`;

const RELEASES_API_URL =
  'https://api.github.com/repos/sumitraj-saroj/Daymark/releases?per_page=20';

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  draft: boolean;
  assets: GitHubAsset[];
}

export interface PlatformAsset {
  downloadUrl: string;
}

export interface ReleasesState {
  android: PlatformAsset | null;
  linux: PlatformAsset | null;
}

function findPreferredApk(assets: GitHubAsset[]): GitHubAsset | undefined {
  return (
    assets.find(
      (a) =>
        a.name.toLowerCase().startsWith('daymark-') &&
        a.name.toLowerCase().endsWith('.apk'),
    ) ??
    assets.find((a) => a.name.toLowerCase().endsWith('.apk'))
  );
}

function pickAndroidAsset(releases: GitHubRelease[]): PlatformAsset | null {
  const nonDraft = releases.filter((r) => !r.draft);

  const latestAndroid = nonDraft.find((r) => r.tag_name === 'latest-android');
  if (latestAndroid) {
    const preferred = findPreferredApk(latestAndroid.assets);
    if (preferred) return { downloadUrl: preferred.browser_download_url };
  }

  for (const release of nonDraft) {
    const apk = findPreferredApk(release.assets);
    if (apk) return { downloadUrl: apk.browser_download_url };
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
        return lower.endsWith(ext) && !lower.includes('android');
      });
      if (match) return { downloadUrl: match.browser_download_url };
    }
  }

  return null;
}

export function useLatestReleases(): ReleasesState {
  const [state, setState] = useState<ReleasesState>({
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

        if (!response.ok) return;

        const data: unknown = await response.json();
        if (!Array.isArray(data)) return;

        const releases = data as GitHubRelease[];
        setState({
          android: pickAndroidAsset(releases),
          linux: pickLinuxAsset(releases),
        });
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return state;
}
