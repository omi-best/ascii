const username = document.querySelector('script[data-listenbrainz-user]')
  ?.dataset.listenbrainzUser.trim();
const output = document.querySelector('#output');

function trackText(track) {
  if (!track?.track_name) return null;
  return track.artist_name ? `${track.track_name} · ${track.artist_name}` : track.track_name;
}

async function fetchListen(endpoint) {
  const response = await fetch(endpoint, {
    cache: 'no-store',
    credentials: 'omit',
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`ListenBrainz returned ${response.status}`);

  const { payload } = await response.json();
  return payload?.listens?.[0];
}

function startNowPlaying(username, output) {
  const endpoint = `https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}`;
  const storageKey = `listenbrainz:last-track:${username}`;
  const refreshInterval = 30_000;
  let lastTrack;
  let isPlaying = false;
  let emptyStatus = 'Checking…';
  let pending = false;

  try {
    const cached = JSON.parse(localStorage.getItem(storageKey));
    if (typeof cached?.text === 'string' && Number.isFinite(cached.at)) lastTrack = cached;
  } catch {
    // The public API still works if browser storage is unavailable.
  }

  function rememberTrack(text, at) {
    if (lastTrack?.text === text && lastTrack.at === at) return;
    lastTrack = { text, at };
    try {
      localStorage.setItem(storageKey, JSON.stringify(lastTrack));
    } catch {
      // Keep the track in memory if it cannot be saved between visits.
    }
  }

  function renderStatus() {
    const labelText = isPlaying ? 'Now Playing:' : 'Last Played:';
    const status = lastTrack?.text ?? emptyStatus;
    let added = false;

    for (const fields of output.querySelectorAll('.fetch-fields')) {
      let value = fields.querySelector('[data-now-playing]');
      if (!value) {
        const label = document.createElement('dt');
        value = document.createElement('dd');
        value.dataset.nowPlaying = '';
        fields.append(label, value);
        added = true;
      }
      const label = value.previousElementSibling;
      if (label.textContent !== labelText) label.textContent = labelText;
      if (value.textContent !== status) value.textContent = status;
    }

    return added;
  }

  async function refresh() {
    if (document.hidden || pending || !output.querySelector('.fetch-fields')) return;
    pending = true;

    try {
      const current = await fetchListen(`${endpoint}/playing-now`);
      const liveText = trackText(current?.track_metadata);
      isPlaying = Boolean(liveText);

      if (liveText) {
        rememberTrack(liveText, Date.now());
      } else {
        const recent = await fetchListen(`${endpoint}/listens?count=1`);
        const recentText = trackText(recent?.track_metadata);
        const listenedAt = Number(recent?.listened_at) * 1000;

        if (recentText && (!lastTrack || listenedAt >= lastTrack.at)) {
          rememberTrack(recentText, Number.isFinite(listenedAt) ? listenedAt : 0);
        }
        emptyStatus = 'No listens yet';
      }
    } catch {
      isPlaying = false;
      emptyStatus = 'Unavailable';
    } finally {
      pending = false;
      renderStatus();
    }
  }

  const observer = new MutationObserver(() => {
    if (renderStatus()) refresh();
  });
  observer.observe(output, { childList: true });

  renderStatus();
  refresh();
  window.setInterval(refresh, refreshInterval);
  document.addEventListener('visibilitychange', refresh);
}

if (username && username !== 'YOUR_LISTENBRAINZ_USERNAME' && output) {
  startNowPlaying(username, output);
}
