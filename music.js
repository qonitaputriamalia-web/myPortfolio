/* ===== Warm marimba / kolintang-style music + small "ting" sounds =====
   Generated live in the browser with the Web Audio API, so there is no audio file
   to host and no copyright to worry about. A gentle looping tune (about 80 BPM, C major):
   soft wooden-bar notes with a slow arpeggio underneath and a simple melody on top.
   Browsers block autoplay, so everything is silent until the visitor presses the Music button.
   The small "ting" sounds (bug found, checklist, copy email) only play while music is on. */
(() => {
  const btn = document.getElementById("mus");
  if (!btn) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { btn.hidden = true; return; }

  /* ---- Easy settings ---- */
  const VOLUME = 0.5;          // master loudness, 0 (silent) to 1 (loud)
  const BPM = 80;              // tempo: lower = slower and calmer
  const MELODY_CHANCE = 0.93;  // chance each melody note is played (a few gaps feel human)
  const SFX = true;            // set to false to remove the small "ting" sounds

  const EIGHTH = 60 / BPM / 2;
  const midi = n => 440 * Math.pow(2, (n - 69) / 12);

  /* ---- The tune: C – Am – F – G, two bars per chord (16 eighth-note steps) ---- */
  const CHORDS = [
    { bass: 48, arp: [55, 60, 64, 67] },  // C
    { bass: 45, arp: [52, 57, 60, 64] },  // Am7
    { bass: 41, arp: [53, 57, 60, 65] },  // F
    { bass: 43, arp: [50, 55, 59, 62] }   // G
  ];
  const ARP_PATTERN = [0, 2, 1, 2, 3, 2, 1, 2];   // which chord tone to play on each eighth note

  /* Melody as [step 0–15, MIDI note]. Two versions, so the loop doesn't repeat itself every time. */
  const MELODY = [
    [ // version A
      [[0, 76], [3, 79], [4, 76], [6, 74], [8, 72], [11, 74], [12, 76]],
      [[0, 81], [3, 79], [4, 76], [6, 72], [8, 74], [10, 76], [12, 72]],
      [[0, 77], [2, 74], [4, 72], [7, 77], [8, 81], [11, 79], [12, 77]],
      [[0, 79], [3, 74], [4, 71], [6, 74], [8, 79], [10, 81], [12, 79], [14, 76]]
    ],
    [ // version B
      [[0, 79], [2, 76], [4, 72], [6, 76], [8, 79], [10, 84], [12, 79], [14, 76]],
      [[0, 81], [2, 79], [3, 76], [6, 76], [8, 72], [10, 74], [11, 76], [12, 81]],
      [[0, 81], [3, 79], [4, 77], [6, 74], [8, 72], [10, 74], [12, 77], [14, 72]],
      [[0, 74], [2, 79], [4, 83], [6, 79], [8, 74], [11, 71], [12, 74], [14, 76]]
    ]
  ];

  let ctx, master, musBus, sfxBus, noiseBuf;
  let timer = 0, stopTimer = 0, playing = false;
  let nextStep = 0, stepN = 0;

  /* Very short room sound: just enough to make the wooden notes feel less dry */
  function impulse(secs, decay) {
    const len = (ctx.sampleRate * secs) | 0, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function build() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;

    const tone = ctx.createBiquadFilter();           // softens sharp highs so nothing sounds glassy
    tone.type = "lowpass"; tone.frequency.value = 3800; tone.Q.value = 0.5;

    const dry = ctx.createGain(); dry.gain.value = 0.9;
    const wet = ctx.createGain(); wet.gain.value = 0.28;
    const verb = ctx.createConvolver(); verb.buffer = impulse(1.8, 3);

    musBus = ctx.createGain();
    sfxBus = ctx.createGain();
    const mix = ctx.createGain();
    musBus.connect(mix); sfxBus.connect(mix);
    mix.connect(dry); mix.connect(verb); verb.connect(wet);
    dry.connect(tone); wet.connect(tone); tone.connect(master); master.connect(ctx.destination);

    noiseBuf = ctx.createBuffer(1, (ctx.sampleRate * 0.1) | 0, ctx.sampleRate);   // tiny "mallet tap"
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

    nextStep = ctx.currentTime + 0.15;
  }

  function panner(v) {
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = v; return p; }
    return ctx.createGain();
  }

  /* One wooden-bar note (marimba / kolintang style): a round fundamental, a quick bright overtone
     at 4x the pitch, and a tiny tap from the mallet. */
  function mallet(freq, t, o) {
    const pan = panner(o.pan || 0);
    pan.connect(o.bus);
    [[1, 1, 1], [4, o.bright == null ? 0.2 : o.bright, 0.25]].forEach(([mult, amp, decayMul]) => {
      const osc = ctx.createOscillator(), g = ctx.createGain(), end = t + o.decay * decayMul;
      osc.type = "sine"; osc.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(o.vel * amp, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(g); g.connect(pan);
      osc.start(t); osc.stop(end + 0.05);
    });
    const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), cg = ctx.createGain();
    src.buffer = noiseBuf;
    bp.type = "bandpass"; bp.frequency.value = Math.min(freq * 5, 3500); bp.Q.value = 1.2;
    cg.gain.setValueAtTime(o.vel * 0.3, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    src.connect(bp); bp.connect(cg); cg.connect(pan);
    src.start(t); src.stop(t + 0.06);
  }

  function scheduleStep(n, t) {
    const bar = (n / 16) | 0, sub = n % 16, ci = bar % 4, section = ((bar / 4) | 0) % 2;
    const chord = CHORDS[ci];
    if (sub % 8 === 0) mallet(midi(chord.bass), t, { vel: 0.13, decay: 1.7, bright: 0.1, pan: 0, bus: musBus });
    mallet(midi(chord.arp[ARP_PATTERN[sub % 8]]), t, { vel: sub % 2 ? 0.05 : 0.075, decay: 0.8, pan: -0.25, bus: musBus });
    MELODY[section][ci].forEach(([s, m]) => {
      if (s !== sub || Math.random() > MELODY_CHANCE) return;
      const when = Math.max(t + (Math.random() - 0.5) * 0.02, ctx.currentTime);   // tiny human timing wobble
      mallet(midi(m), when, { vel: 0.14 + Math.random() * 0.04, decay: 1.2, pan: 0.1 + Math.random() * 0.25, bus: musBus });
    });
  }

  /* Schedules audio just over a second ahead so playback never stutters */
  function tick() {
    const horizon = ctx.currentTime + 1.2;
    while (nextStep < horizon) { scheduleStep(stepN++, nextStep); nextStep += EIGHTH; }
  }

  /* Small "ting" sound effects (only while music is on) */
  function sfx(notes) {
    if (!SFX || !playing || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime + 0.01;
    notes.forEach((m, i) => mallet(midi(m), t + i * 0.085, { vel: 0.2, decay: 1.4, bright: 0.12, pan: 0, bus: sfxBus }));
  }
  const WIN = [79, 84, 88, 91];

  document.addEventListener("click", e => {
    const bug = e.target.closest && e.target.closest("[data-bug]");
    if (bug && !bug.classList.contains("found")) {         // newly found bug in the mini bug hunt
      const n = document.querySelectorAll("[data-bug].found").length + 1;
      sfx(n >= 3 ? WIN : n === 1 ? [84] : [88]);
    }
    if (e.target.closest && e.target.closest("#copy-mail")) sfx([84, 88]);
  }, true);

  document.addEventListener("change", e => {
    if (!e.target.classList || !e.target.classList.contains("ct-chk") || !e.target.checked) return;
    const all = [...document.querySelectorAll(".ct-chk")], n = all.filter(c => c.checked).length;
    sfx(n === all.length ? WIN : [[76], [79], [81]][n - 1] || [76]);
  });

  function paint() {
    btn.setAttribute("aria-pressed", String(playing));
    btn.textContent = "♪ Music: " + (playing ? "on" : "off");
  }

  async function start() {
    playing = true; paint();
    clearTimeout(stopTimer);
    if (!ctx) build();
    try { await ctx.resume(); } catch (e) {}
    if (!playing) return;                       // toggled off while the browser was waking the audio
    clearInterval(timer); tick(); timer = setInterval(tick, 250);
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(VOLUME, t + 1.5);   // gentle fade in
  }

  function stop() {
    playing = false; paint();
    if (!ctx) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(0, t + 1);          // fade out, then pause to save battery
    stopTimer = setTimeout(() => { clearInterval(timer); timer = 0; ctx.suspend(); }, 1200);
  }

  btn.addEventListener("click", () => (playing ? stop() : start()));

  /* Pause automatically when the tab is hidden, continue when the visitor returns */
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !playing) return;
    clearInterval(timer);
    if (document.hidden) ctx.suspend();
    else { ctx.resume(); timer = setInterval(tick, 250); }
  });

  paint();
})();