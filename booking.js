// Booking: the open-time engine, the "next open times" in the home page hero, and the booking page.
// Load after script.js. The Lambda API (lambda/handler.py) is unchanged: GET returns booked_slots, POST books one.
(function booking() {
    const nextBox = document.getElementById('next-times');
    const page = document.getElementById('booking');
    if (!nextBox && !page) return;

    const API = 'https://r7n6gzfefcwld37lyjkabauqk40sqydj.lambda-url.us-east-1.on.aws/';
    const EMAIL = 'alireza.toghiani@icloud.com';
    const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const pad = n => String(n).padStart(2, '0');
    const minutes = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

    // ===== Engine =====

    // How far a time zone is from UTC at one instant, in ms
    const partsFmt = {};
    function tzOffset(ms, tz) {
        partsFmt[tz] ??= new Intl.DateTimeFormat('en-US', {
            timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
        });
        const p = {};
        partsFmt[tz].formatToParts(ms).forEach(x => { p[x.type] = +x.value; });
        return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(ms / 6e4) * 6e4;
    }
    // Wall clock time in a zone -> instant. The second pass settles days when the clocks change.
    function instant(y, m, d, min, tz) {
        const wall = Date.UTC(y, m, d, 0, min);
        const first = wall - tzOffset(wall, tz);
        return wall - tzOffset(first, tz);
    }
    const dayKey = (ms, tz) => { const d = new Date(ms + tzOffset(ms, tz)); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };

    // Every open slot as an instant, soonest first
    function openSlots(data, booked) {
        const now = Date.now(), slots = [], len = data.meetingDurationMinutes;
        const [y, m, d] = dayKey(now, data.timezone).split('-').map(Number);
        for (let i = 0; i <= data.maxBookingDaysAhead; i++) {
            const day = new Date(Date.UTC(y, m - 1, d + i));
            const key = day.toISOString().slice(0, 10);
            const blocked = (data.blockedSlots || []).filter(b => b.date === key).map(b => [minutes(b.start), minutes(b.end)]);
            for (const w of data.weeklyAvailability[DAYS[day.getUTCDay()]] || []) {
                for (let s = minutes(w.start); s + len <= minutes(w.end); s += len) {
                    if (blocked.some(([a, b]) => s < b && s + len > a)) continue;
                    const at = instant(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), s, data.timezone);
                    if (at > now && !booked.has(at)) slots.push(at);
                }
            }
        }
        return slots.sort((a, b) => a - b);
    }

    const loadCalendar = async () => {
        const r = await fetch('availabilities.json');
        if (!r.ok) throw new Error('availabilities ' + r.status);
        return r.json();
    };
    // Times people already booked. The home page asks once per visit; the booking page always asks.
    async function loadBooked(useCache) {
        try {
            const saved = useCache && sessionStorage.getItem('booked');
            if (saved) return new Set(JSON.parse(saved));
            const r = await fetch(API);
            if (!r.ok) throw new Error('booked ' + r.status);
            const list = ((await r.json()).booked_slots || []).map(s => Date.parse(s));
            sessionStorage.setItem('booked', JSON.stringify(list));
            return new Set(list);
        } catch { return new Set(); } // Show every slot; the API refuses a taken one when booking
    }

    const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Toronto';
    const format = (ms, tz, opts) => new Intl.DateTimeFormat(locale(), { timeZone: tz, ...opts }).format(ms);
    const time = (ms, tz) => format(ms, tz, { hour: 'numeric', minute: '2-digit' });

    // ===== Home page: the first open time on each of the next three open days =====
    if (nextBox) (async () => {
        let slots;
        try {
            const [data, booked] = await Promise.all([loadCalendar(), loadBooked(true)]);
            slots = openSlots(data, booked).filter(ms => ms > Date.now() + 2 * 36e5);
        } catch { nextBox.hidden = true; return; }
        const first = [], seen = new Set();
        for (const ms of slots) {
            const key = dayKey(ms, visitorZone);
            if (seen.has(key)) continue;
            seen.add(key); first.push(ms);
            if (first.length === 3) break;
        }
        if (!first.length) { nextBox.hidden = true; return; }
        const draw = () => {
            nextBox.querySelector('ul').innerHTML = first.map(ms => {
                const soon = ms - Date.now() < 6 * 864e5;
                const away = Math.round((Date.parse(dayKey(ms, visitorZone)) - Date.parse(dayKey(Date.now(), visitorZone))) / 864e5);
                const day = away < 2 ? new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' }).format(away, 'day').replace(/^./, c => c.toUpperCase())
                    : format(ms, visitorZone, soon ? { weekday: 'short' } : { month: 'short', day: 'numeric' });
                return `<li><a href="booking.html?slot=${new Date(ms).toISOString()}">${esc(day)} ${esc(time(ms, visitorZone))}</a></li>`;
            }).join('') + `<li><a class="more" href="booking.html">${esc(t('next_more'))}</a></li>`;
        };
        draw();
        nextBox.classList.add('ready');
        document.addEventListener('langchange', draw);
    })();

    // ===== Booking page =====
    if (page) (async () => {
        const $ = id => document.getElementById(id);
        const days = $('cal-days'), panel = $('booking-slots'), zone = $('tz-select'), status = $('booking-status');
        let data, booked = new Set(), slots = [], byDay = new Map();
        let tz = visitorZone, month, selectedDay = null, selected = null, view = 'loading', typed = { name: '', email: '' };

        const say = text => { status.textContent = text; };
        const longDay = key => new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' }).format(Date.parse(key));

        function regroup() {
            slots = openSlots(data, booked);
            byDay = new Map();
            for (const ms of slots) {
                const key = dayKey(ms, tz);
                byDay.has(key) ? byDay.get(key).push(ms) : byDay.set(key, [ms]);
            }
        }

        function drawZones() {
            const zones = new Set(['Pacific/Honolulu', 'America/Anchorage', 'America/Los_Angeles', 'America/Vancouver', 'America/Denver',
                'America/Chicago', 'America/New_York', 'America/Toronto', 'America/Halifax', 'America/St_Johns', 'America/Sao_Paulo',
                'Atlantic/Reykjavik', 'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Helsinki', 'Europe/Istanbul', 'Asia/Tehran',
                'Asia/Dubai', 'Asia/Kolkata', 'Asia/Bangkok', 'Asia/Shanghai', 'Asia/Tokyo', 'Asia/Seoul', 'Australia/Sydney',
                'Pacific/Auckland', visitorZone]);
            const now = Date.now();
            zone.innerHTML = [...zones].map(z => [z, Math.round(tzOffset(now, z) / 6e4)]).sort((a, b) => a[1] - b[1]).map(([z, o]) => {
                const utc = `UTC${o < 0 ? '−' : '+'}${Math.floor(Math.abs(o) / 60)}${o % 60 ? ':' + pad(Math.abs(o) % 60) : ''}`;
                return `<option value="${esc(z)}"${z === tz ? ' selected' : ''}>${esc(z.split('/').pop().replace(/_/g, ' '))} (${utc})</option>`;
            }).join('');
        }

        function drawCalendar() {
            const [y, m] = month.split('-').map(Number);
            const today = dayKey(Date.now(), tz);
            $('cal-title').textContent = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(Date.UTC(y, m - 1, 1));
            const weekday = new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', weekday: getCurrentLang() === 'fa' ? 'narrow' : 'short' });
            $('cal-week').innerHTML = [...Array(7)].map((_, i) => `<span>${esc(weekday.format(Date.UTC(2023, 0, 1 + i)))}</span>`).join('');
            const lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), count = new Date(Date.UTC(y, m, 0)).getUTCDate();
            days.innerHTML = '<span></span>'.repeat(lead) + [...Array(count)].map((_, i) => {
                const key = `${month}-${pad(i + 1)}`, open = byDay.has(key);
                return `<button type="button" data-day="${key}"${open ? '' : ' disabled'} aria-pressed="${key === selectedDay}"${key === today ? ' aria-current="date"' : ''} aria-label="${esc(longDay(key))}">${(i + 1).toLocaleString(locale())}</button>`;
            }).join('');
            const open = [...byDay.keys()];
            $('cal-prev').disabled = !open.some(k => k.slice(0, 7) < month);
            $('cal-next').disabled = !open.some(k => k.slice(0, 7) > month);
        }

        const emailLink = (text, subject, body) => `<a class="btn btn-line" href="mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">${esc(text)}</a>`;

        function drawPanel() {
            if (view === 'none') {
                panel.innerHTML = `<p>${esc(t('booking_none'))}</p><div class="actions">${emailLink(t('cta_email'), 'Call request', '')}</div>`;
            } else if (view === 'times') {
                panel.innerHTML = `<h2 tabindex="-1">${esc(t('booking_times_for'))} <span>${esc(longDay(selectedDay))}</span></h2>
                    <ul class="times">${byDay.get(selectedDay).map(ms => `<li><button type="button" data-slot="${ms}">${esc(time(ms, tz))}</button></li>`).join('')}</ul>`;
            } else if (view === 'form') {
                panel.innerHTML = `<form novalidate>
                    <h2 tabindex="-1">${esc(longDay(dayKey(selected, tz)))}<span class="picked">${esc(time(selected, tz))}</span></h2>
                    <button type="button" class="text-btn" id="booking-back">${esc(t('booking_change'))}</button>
                    ${['name', 'email'].map(f => `<div class="input">
                        <label for="booking-${f}">${esc(t('booking_' + f))}</label>
                        <input id="booking-${f}" name="${f}" type="${f === 'email' ? 'email' : 'text'}" autocomplete="${f}" maxlength="${f === 'email' ? 150 : 100}" required value="${esc(typed[f])}" aria-describedby="booking-${f}-err">
                        <p class="error" id="booking-${f}-err"></p></div>`).join('')}
                    <div id="booking-problem" role="alert"></div>
                    <button type="submit" class="btn btn-main">${esc(t('booking_confirm'))}</button></form>`;
            }
        }

        const draw = () => { drawCalendar(); drawPanel(); };
        const focusPanel = () => panel.querySelector('h2')?.focus();

        function pickDay(key) { selectedDay = key; month = key.slice(0, 7); selected = null; view = 'times'; draw(); }
        function firstOpen() {
            if (!byDay.size) { view = 'none'; month ??= dayKey(Date.now(), tz).slice(0, 7); draw(); return; }
            pickDay(byDay.keys().next().value);
        }
        function taken() {
            selected = null;
            regroup();
            byDay.has(selectedDay) ? pickDay(selectedDay) : firstOpen();
            panel.insertAdjacentHTML('afterbegin', `<p class="notice" role="alert">${esc(t('booking_taken'))}</p>`);
        }

        days.addEventListener('click', e => {
            const b = e.target.closest('button[data-day]');
            if (b) { pickDay(b.dataset.day); focusPanel(); }
        });
        // Arrow keys jump between open days
        days.addEventListener('keydown', e => {
            const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
            const step = { ArrowRight: rtl, ArrowLeft: -rtl, ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            const open = [...days.querySelectorAll('button:not(:disabled)')];
            open[open.indexOf(document.activeElement) + step]?.focus();
        });
        const moveMonth = by => {
            const [y, m] = month.split('-').map(Number);
            const d = new Date(Date.UTC(y, m - 1 + by, 1));
            month = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
            drawCalendar();
            say($('cal-title').textContent);
        };
        $('cal-prev').addEventListener('click', () => moveMonth(-1));
        $('cal-next').addEventListener('click', () => moveMonth(1));
        zone.addEventListener('change', () => {
            tz = zone.value;
            regroup();
            if (view === 'form') { selectedDay = dayKey(selected, tz); month = selectedDay.slice(0, 7); draw(); } else firstOpen();
        });

        panel.addEventListener('click', e => {
            const slot = e.target.closest('[data-slot]');
            if (slot) { selected = +slot.dataset.slot; view = 'form'; drawPanel(); focusPanel(); }
            if (e.target.id === 'booking-back') { pickDay(selectedDay); focusPanel(); }
        });
        panel.addEventListener('input', e => { if (e.target.name in typed) typed[e.target.name] = e.target.value; });
        panel.addEventListener('submit', async e => {
            e.preventDefault();
            const form = e.target, button = form.querySelector('[type=submit]'), problem = $('booking-problem');
            const name = typed.name.trim(), email = typed.email.trim();
            const bad = { name: !name, email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) };
            for (const f of ['name', 'email']) {
                $(`booking-${f}-err`).textContent = bad[f] ? t(`booking_${f}_err`) : '';
                $(`booking-${f}`).setAttribute('aria-invalid', String(bad[f]));
            }
            if (bad.name || bad.email) { $(`booking-${bad.name ? 'name' : 'email'}`).focus(); return; }

            button.disabled = true;
            button.textContent = t('booking_sending');
            problem.textContent = '';
            const slot = selected;
            try {
                const r = await fetch(API, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ slot_iso: new Date(slot).toISOString(), duration_min: data.meetingDurationMinutes, name, email, visitor_tz: tz }),
                });
                const result = await r.json();
                if (r.status === 409) { booked.add(slot); taken(); return; }
                if (!r.ok) throw new Error(result.error || 'Booking failed');
                booked.add(slot);
                sessionStorage.removeItem('booked');
                view = 'done';
                const meet = /^https:\/\//.test(result.meet_link || '') ? result.meet_link : '';
                panel.innerHTML = `<h2 tabindex="-1">${esc(t('booking_done'))}</h2>
                    <p><strong>${esc(longDay(dayKey(slot, tz)))}, ${esc(time(slot, tz))}</strong></p>
                    <p>${esc(t('booking_done_p'))} <strong><bdi>${esc(email)}</bdi></strong>.</p>
                    <div class="actions">${meet ? `<a class="btn btn-main" href="${esc(meet)}" target="_blank" rel="noopener">${esc(t('booking_meet'))}</a>` : ''}
                    <a class="btn btn-line" href="booking.html">${esc(t('booking_again'))}</a></div>`;
                focusPanel();
            } catch (err) {
                // They already chose a time: offer an email with it filled in instead of a dead end
                console.error('[booking]', err);
                button.disabled = false;
                button.textContent = t('booking_confirm');
                const when = `${longDay(dayKey(slot, tz))}, ${time(slot, tz)} (${tz})`;
                problem.innerHTML = `<div class="notice"><p>${esc(t('booking_fail'))}</p>${emailLink(t('booking_fail_link'), 'Call request', `Hi Alireza,\n\nI'd like to book a call on ${when}.\n\n${name}`)}</div>`;
            }
        });

        try { [data, booked] = await Promise.all([loadCalendar(), loadBooked(false)]); } catch { view = 'none'; }
        page.classList.add('ready');
        drawZones();
        if (!data) { firstOpen(); return; }
        regroup();
        const wanted = Date.parse(new URLSearchParams(location.search).get('slot') || '');
        if (wanted && slots.includes(wanted)) {
            selected = wanted; selectedDay = dayKey(wanted, tz); month = selectedDay.slice(0, 7); view = 'form';
            draw();
        } else {
            firstOpen();
            if (wanted && view === 'times') panel.insertAdjacentHTML('afterbegin', `<p class="notice" role="alert">${esc(t('booking_taken'))}</p>`);
        }
        document.addEventListener('langchange', () => { if (view !== 'done') draw(); else drawCalendar(); });
    })();
})();
