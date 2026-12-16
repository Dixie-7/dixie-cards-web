import { apiClient } from '@/shared/api/apiClient';

const videoKeys = {
  tutorial: 'HowToCreatePortfolio',
  'behind-dixie': 'AboutDixieCards',
} as const;

export type LearnVideoId = keyof typeof videoKeys;
export type LearnVideoLinks = Partial<Record<LearnVideoId, string>>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getVideoUrl(value: unknown) {
  if (typeof value !== 'string') return;

  try {
    const url = new URL(value.trim());
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Missing or malformed URLs leave the video unavailable.
  }
}

export async function getLearnVideoLinks(signal: AbortSignal): Promise<LearnVideoLinks> {
  const { data } = await apiClient.request('/api/system-links', {
    method: 'GET',
    signal,
  });
  const items = isRecord(data) && !Array.isArray(data)
    ? data.data ?? data.Data ?? data.items ?? data.Items
    : data;

  if (!Array.isArray(items)) {
    throw new Error('Invalid system links response.');
  }

  const links: LearnVideoLinks = {};
  for (const id of Object.keys(videoKeys) as LearnVideoId[]) {
    const link = items.find((item) =>
      isRecord(item) &&
      (item.key ?? item.Key) === videoKeys[id] &&
      (item.isEnabled ?? item.IsEnabled) !== false,
    );

    if (isRecord(link)) {
      const url = getVideoUrl(link.url ?? link.Url);
      if (url) links[id] = url;
    }
  }
  return links;
}
