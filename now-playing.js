const username = document.querySelector('script[data-listenbrainz-user]')
  ?.dataset.listenbrainzUser.trim();
const output = document.querySelector('#output');

function startNowPlaying(username, output) {
  const endpoint = `https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}/playing-now`;
  const refreshInterval = 30_000;
  let status = 'Checking…';
  let pending = false;

  function renderStatus() {
    for (const fields of output.querySelectorAll('.fetch-fields')) {
      let value = fields.querySelector('[data-now-playing]');
      if (!value) {
        const label = document.createElement('dt');
        label.textContent = 'Now Playing:';
        value = document.createElement('dd');
        value.dataset.nowPlaying = '';
        fields.append(label, value);
      }
      if (value.textContent !== status) value.textContent = status;
    }
  }

  async function refresh() {
    if (document.hidden || pending || !output.querySelector('.fetch-fields')) return;
    pending = true;

    try {
      const response = await fetch(endpoint, {
        cache: 'no-store',
        credentials: 'omit',
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) throw new Error(`ListenBrainz returned ${response.status}`);

      const { payload } = await response.json();
      const track = payload?.listens?.[0]?.track_metadata;
      if (track?.track_name) {
        status = track.artist_name
          ? `${track.track_name} · ${track.artist_name}`
          : track.track_name;
      } else {
        status = 'Nothing playing';
      }
    } catch {
      status = 'Unavailable';
    } finally {
      pending = false;
      renderStatus();
    }
  }

  const observer = new MutationObserver(() => {
    renderStatus();
    if (status === 'Checking…') refresh();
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
