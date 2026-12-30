// Daily briefing card, plus "add meeting tomorrow at 5" without any AI service
let briefEvent = 'Checking calendar…';

const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function parseEvent(text, now = new Date()) {
  const m = text.trim().match(/^add\s+(?:an?\s+)?(.+?)\s+(today|tomorrow)\s+at\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!m) return null;
  let h = +m[3];
  const min = +(m[4] || 0), half = m[5]?.toLowerCase();
  if (h > 23 || min > 59 || (half && (h < 1 || h > 12))) return null;
  if (half) h = h % 12 + (half === 'pm' ? 12 : 0);
  else if (h >= 1 && h <= 7) h += 12; // "at 5" means 5 pm
  const start = new Date(now);
  if (m[2].toLowerCase() === 'tomorrow') start.setDate(start.getDate() + 1);
  start.setHours(h, min, 0, 0);
  return { title: m[1], start, end: new Date(+start + 3600000) };
}

if (typeof document !== 'undefined') {
  const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const baseAction = action;
  action = v => {
    const e = parseEvent(v);
    if (!e) return baseAction(v);
    const when = e.start.toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    // opens a filled-in Google Calendar form; you press Save there
    return [`Add “${e.title}”, ${when}`, 'Action', () => browse(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&dates=${stamp(e.start)}/${stamp(e.end)}`)];
  };

  window.briefBody = () => {
    const today = dayKey(new Date());
    const due = S.tasks.filter(t => !t.done && t.due && t.due <= today);
    const temp = wx.match(/<b>(-?\d+)°<\/b><div><strong>([^<]+)/);
    return `<p><strong>Next:</strong> ${esc(briefEvent)}</p>
      <p><strong>Weather:</strong> ${temp ? `${temp[1]}°C, ${temp[2]}` : 'not available yet'}</p>
      <p><strong>Due:</strong> ${due.length ? '' : 'nothing today'}</p>
      <ul>${due.slice(0, 5).map(t => `<li><span>${esc(t.x)}${t.due < today ? ' <em>overdue</em>' : ''}</span></li>`).join('')}</ul>`;
  };

  async function loadEvent() {
    const G = window.gdocs;
    if (!G?.on?.()) briefEvent = 'connect Google to see events';
    else try {
      const r = await G.api('https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&orderBy=startTime&maxResults=1&timeMin=' + encodeURIComponent(new Date().toISOString()));
      const e = r.items?.[0];
      briefEvent = !e ? 'no upcoming events' : `${e.summary || 'Untitled'}, ${e.start.dateTime
        ? new Date(e.start.dateTime).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' })
        : e.start.date + ' (all day)'}`;
    } catch { briefEvent = 'calendar unavailable'; }
    render();
  }

  // first run: put the card first and hide the two widgets it covers (re-enable in Settings)
  if (!S.briefAdded) {
    for (const k of ['d', 'm']) {
      for (const w of S[k]) if (w.id === 'weather' || w.id === 'google') w.on = false;
      S[k] = S[k].filter(w => w.id !== 'brief');
      S[k].unshift({ id: 'brief', s: 2, on: true });
    }
    S.briefAdded = true;
    save();
  }
  render();
  setTimeout(loadEvent, 3000);
  setInterval(loadEvent, 300000);
  addEventListener('gstate', loadEvent);
}

if (typeof module !== 'undefined') module.exports = { parseEvent, dayKey };