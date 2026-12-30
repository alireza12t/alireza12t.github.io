// Race results on /personal/, from races.json. The newest race gets the big numbers, older ones a list.
(function races() {
    const $ = id => document.getElementById(id);
    const date = s => new Intl.DateTimeFormat('en-CA', { dateStyle: 'long', timeZone: 'UTC' }).format(Date.parse(s));
    const dist = r => r.distance_label || `${r.distance_km} km`;
    const time = r => r.finish_time?.replace(/^0/, '');
    const finished = r => r.status === 'completed' || r.finish_time;

    function draw(data) {
        const all = [...(data.upcoming || []), ...(data.completed || [])].sort((a, b) => b.date.localeCompare(a.date));
        const [latest, ...older] = all;
        if (!latest) return;
        const facts = [['Finish time', time(latest)], ['Pace', latest.pace], ['Overall', latest.overall_place], [latest.age_group || 'Category', latest.age_group_place]].filter(f => f[1]);
        $('race-latest').className = 'cv-block';
        $('race-latest').innerHTML = `
            <div><h2>${esc(latest.name)}</h2><p class="muted">${esc(date(latest.date))}, ${esc(latest.location)}, ${esc(dist(latest))}</p></div>
            <div class="stack">
                ${finished(latest) ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '<p class="lead">Coming up.</p>'}
                ${latest.notes ? `<p>${esc(latest.notes)}</p>` : ''}
                ${latest.results_url ? `<a class="more-link" href="${esc(latest.results_url)}" target="_blank" rel="noopener">Official results</a>` : ''}
            </div>`;
        $('race-history').hidden = !older.length;
        $('race-list').innerHTML = older.map(r => `<li><strong>${esc(r.name)}</strong><span>${esc(dist(r))}, ${esc(r.location)}</span><span class="when">${esc(time(r) || date(r.date))}</span></li>`).join('');
    }

    const load = () => fetch('/personal/races.json?t=' + Date.now()).then(r => r.json()).then(draw).catch(err => console.error('Could not load races.json', err));
    load();

    // Asks the Lambda to fetch Strava again, then reloads the page once the new data is live
    $('race-refresh').addEventListener('click', async e => {
        const status = $('race-refresh-status');
        e.target.disabled = true;
        status.textContent = 'Asking Strava...';
        try {
            const r = await fetch('https://r7n6gzfefcwld37lyjkabauqk40sqydj.lambda-url.us-east-1.on.aws/run-refresh', {
                method: 'POST', headers: { 'X-Refresh-Key': 'misfit2026', 'Content-Type': 'application/json' },
            });
            const json = await r.json().catch(() => ({}));
            if (!json.ok) throw new Error(json.error || 'Refresh failed');
            status.textContent = 'Started. This page reloads in 2 minutes.';
            setTimeout(() => location.reload(), 120000);
        } catch (err) {
            console.error(err);
            status.textContent = "That didn't work. Try again later.";
            e.target.disabled = false;
        }
    });
})();
