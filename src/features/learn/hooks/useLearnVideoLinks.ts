import { useEffect, useState } from 'react';
import { getLearnVideoLinks, type LearnVideoLinks } from '../api/systemLinksApi';

type VideoLinksState =
  | { status: 'loading' | 'error' }
  | { status: 'ready'; links: LearnVideoLinks };

export function useLearnVideoLinks() {
  const [state, setState] = useState<VideoLinksState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    getLearnVideoLinks(controller.signal)
      .then((links) => {
        if (!controller.signal.aborted) setState({ status: 'ready', links });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: 'error' });
      });

    return () => controller.abort();
  }, []);

  return state;
}
