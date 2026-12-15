import { useEffect, useState } from 'react';

export function useGitHubData(username) {
  const [state, setState] = useState({
    loading: true,
    profile: null,
    repos: [],
    error: false,
  });

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
          }),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request unavailable');
        }

        const [profile, repos] = await Promise.all([profileRes.json(), reposRes.json()]);
        setState({
          loading: false,
          profile,
          repos: Array.isArray(repos) ? repos.filter((r) => !r.fork) : [],
          error: false,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setState({
          loading: false,
          profile: null,
          repos: [],
          error: true,
        });
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, [username]);

  return state;
}
