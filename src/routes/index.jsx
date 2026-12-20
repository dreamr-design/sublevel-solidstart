import { Meta, Title } from '@solidjs/meta';

export default function Page() {
  return (
    <>
      <Title>{"Sublevel Audio · Sample packs and DJ tools for after dark"}</Title>
      <Meta name="description" content={"Royalty-free sample packs from working club producers, plus a Camelot key finder, stem splitter and DJ edits. One credit per sound, yours forever."} />
<main id="main">
    <section class="hero">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <p class="kicker"><span class="dot" aria-hidden="true"></span>New: Velvet Rooms, 186 deep house sounds</p>
          <h1>Sounds for the hours <span class="muted">after midnight.</span></h1>
          <p class="lead">Royalty-free sample packs cut by working club producers, and the DJ tools to play them out. One credit per sound. Yours forever.</p>
          <div class="actions">
            <a class="btn btn--primary" href="/pricing/">Start with 100 free credits</a>{' '}
            <a class="btn btn--ghost" href="#packs">Browse packs</a>
          </div>
          <dl class="hero__stats">
            <div><dt>Packs</dt><dd>142</dd></div>
            <div><dt>Sounds</dt><dd>38.4k</dd></div>
            <div><dt>Royalty-free</dt><dd>100%</dd></div>
          </dl>
        </div>
        <div class="hero__art">
          <div class="cover cover--orb cover--xl" role="img" aria-label="Velvet Rooms cover art: an ember glow melting into indigo on black">
            <span class="cover__cat">SL-042</span>{' '}
            <span class="cover__title">Velvet Rooms</span>
          </div>
          <div class="now" data-player="" data-duration="32">
            <button class="play" type="button" aria-pressed="false" aria-label="Preview Slow Dial from Velvet Rooms">
              <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
              <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
            </button>
            <p class="now__title">03 Slow Dial <span class="mono muted">122 BPM · A min</span></p>
            <div class="now__line"><div class="wave" data-seed="42" data-bars="44"></div><span class="time">0:32</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--line" id="packs" aria-labelledby="packs-title">
      <div class="wrap">
        <div class="section-head reveal">
          <div>
            <p class="kicker">New this month</p>
            <h2 id="packs-title">Six packs, cut from real sessions.</h2>
          </div>
          <a class="link-arrow" href="/pricing/">All 142 packs →</a>
        </div>
        <ul class="packs">
          <li class="pack reveal">
            <div class="cover cover--rings" role="img" aria-label="Low Light Garage cover art: thin ember rings around a glowing center"><span class="cover__cat">SL-044</span><span class="cover__title">Low Light Garage</span></div>
            <div class="pack__body">
              <p class="pack__genre">UK Garage</p>
              <h3 class="pack__title">Low Light Garage</h3>
              <ul class="pack__meta"><li><span>BPM</span>130-134</li><li><span>Key</span>F min, G min</li><li><span>Files</span>212</li></ul>
              <div class="player" data-player="" data-duration="28">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Low Light Garage">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="11"></div><span class="time">0:28</span>
              </div>
              <div class="pack__foot"><span class="pack__price">14 credits <span class="muted">or $24</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
          <li class="pack reveal">
            <div class="cover cover--orb" role="img" aria-label="Velvet Rooms cover art: an ember glow melting into indigo"><span class="cover__cat">SL-042</span><span class="cover__title">Velvet Rooms</span></div>
            <div class="pack__body">
              <p class="pack__genre">Deep House</p>
              <h3 class="pack__title">Velvet Rooms</h3>
              <ul class="pack__meta"><li><span>BPM</span>120-124</li><li><span>Key</span>A min, C maj</li><li><span>Files</span>186</li></ul>
              <div class="player" data-player="" data-duration="32">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Velvet Rooms">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="23"></div><span class="time">0:32</span>
              </div>
              <div class="pack__foot"><span class="pack__price">12 credits <span class="muted">or $22</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
          <li class="pack reveal">
            <div class="cover cover--bars" role="img" aria-label="Concrete Choir cover art: bone-white vertical bars cut by one ember line"><span class="cover__cat">SL-041</span><span class="cover__title">Concrete Choir</span></div>
            <div class="pack__body">
              <p class="pack__genre">Techno</p>
              <h3 class="pack__title">Concrete Choir</h3>
              <ul class="pack__meta"><li><span>BPM</span>128-134</li><li><span>Key</span>D min</li><li><span>Files</span>240</li></ul>
              <div class="player" data-player="" data-duration="30">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Concrete Choir">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="37"></div><span class="time">0:30</span>
              </div>
              <div class="pack__foot"><span class="pack__price">16 credits <span class="muted">or $28</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
          <li class="pack reveal">
            <div class="cover cover--dots" role="img" aria-label="Soft Machinery cover art: a fine dot grid with one glowing ember circle"><span class="cover__cat">SL-040</span><span class="cover__title">Soft Machinery</span></div>
            <div class="pack__body">
              <p class="pack__genre">Minimal / Microhouse</p>
              <h3 class="pack__title">Soft Machinery</h3>
              <ul class="pack__meta"><li><span>BPM</span>124-126</li><li><span>Key</span>E min</li><li><span>Files</span>164</li></ul>
              <div class="player" data-player="" data-duration="26">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Soft Machinery">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="58"></div><span class="time">0:26</span>
              </div>
              <div class="pack__foot"><span class="pack__price">10 credits <span class="muted">or $19</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
          <li class="pack reveal">
            <div class="cover cover--horizon" role="img" aria-label="Halfstep Haze cover art: an ember sun setting on an indigo horizon"><span class="cover__cat">SL-039</span><span class="cover__title">Halfstep Haze</span></div>
            <div class="pack__body">
              <p class="pack__genre">Drum &amp; Bass</p>
              <h3 class="pack__title">Halfstep Haze</h3>
              <ul class="pack__meta"><li><span>BPM</span>170-174</li><li><span>Key</span>B min</li><li><span>Files</span>198</li></ul>
              <div class="player" data-player="" data-duration="24">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Halfstep Haze">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="64"></div><span class="time">0:24</span>
              </div>
              <div class="pack__foot"><span class="pack__price">14 credits <span class="muted">or $24</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
          <li class="pack reveal">
            <div class="cover cover--arcs" role="img" aria-label="Afterhours Keys cover art: lilac arcs rising from an ember glow"><span class="cover__cat">SL-038</span><span class="cover__title">Afterhours Keys</span></div>
            <div class="pack__body">
              <p class="pack__genre">Melodic House</p>
              <h3 class="pack__title">Afterhours Keys</h3>
              <ul class="pack__meta"><li><span>BPM</span>118-122</li><li><span>Key</span>C min, E♭ maj</li><li><span>Files</span>152</li></ul>
              <div class="player" data-player="" data-duration="34">
                <button class="play" type="button" aria-pressed="false" aria-label="Preview Afterhours Keys">
                  <svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" /></svg>{' '}
                  <svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" /></svg>
                </button>
                <div class="wave" data-seed="75"></div><span class="time">0:34</span>
              </div>
              <div class="pack__foot"><span class="pack__price">12 credits <span class="muted">or $22</span></span><a class="btn btn--ghost btn--small" href="/pricing/">Get pack</a></div>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--line" id="tools" aria-labelledby="tools-title">
      <div class="wrap">
        <div class="section-head reveal">
          <div>
            <p class="kicker">Sublevel Booth</p>
            <h2 id="tools-title">DJ tools that stay out of the way.</h2>
          </div>
          <p class="lead">Key and tempo for your whole crate, stems on demand, and edits built for the mix. Offline, fast, and in the same account as your sounds.</p>
        </div>
        <div class="bento">
          <article class="tile tile--wheel reveal">
            <div class="tile__text">
              <p class="kicker">Harmonic mixing</p>
              <h3>The Camelot wheel, live.</h3>
              <p>Pick a key. Everything that mixes cleanly lights up: one step around the wheel, or straight across to its relative major or minor.</p>
              <p class="cw__readout mono" aria-live="polite">8A · A minor. Mixes into 7A, 9A and 8B.</p>
            </div>
            <svg class="cw" viewBox="-212 -212 424 424" role="group" aria-label="Camelot wheel: choose a key to see compatible keys">
              <g class="cw__seg" data-key="1B" data-name="B major" tabindex="0" role="button" aria-pressed="false" aria-label="1B, B major"><path d="M55.55 -196.29A204 204 0 0 1 142.22 -146.25L101.79 -104.67A146 146 0 0 0 39.75 -140.48Z" /><text x="87.50" y="-151.55">1B</text></g>
              <g class="cw__seg" data-key="2B" data-name="F♯ major" tabindex="0" role="button" aria-pressed="false" aria-label="2B, F♯ major"><path d="M146.25 -142.22A204 204 0 0 1 196.29 -55.55L140.48 -39.75A146 146 0 0 0 104.67 -101.79Z" /><text x="151.55" y="-87.50">2B</text></g>
              <g class="cw__seg" data-key="3B" data-name="D♭ major" tabindex="0" role="button" aria-pressed="false" aria-label="3B, D♭ major"><path d="M197.77 -50.04A204 204 0 0 1 197.77 50.04L141.54 35.81A146 146 0 0 0 141.54 -35.81Z" /><text x="175.00" y="-0.00">3B</text></g>
              <g class="cw__seg" data-key="4B" data-name="A♭ major" tabindex="0" role="button" aria-pressed="false" aria-label="4B, A♭ major"><path d="M196.29 55.55A204 204 0 0 1 146.25 142.22L104.67 101.79A146 146 0 0 0 140.48 39.75Z" /><text x="151.55" y="87.50">4B</text></g>
              <g class="cw__seg" data-key="5B" data-name="E♭ major" tabindex="0" role="button" aria-pressed="false" aria-label="5B, E♭ major"><path d="M142.22 146.25A204 204 0 0 1 55.55 196.29L39.75 140.48A146 146 0 0 0 101.79 104.67Z" /><text x="87.50" y="151.55">5B</text></g>
              <g class="cw__seg" data-key="6B" data-name="B♭ major" tabindex="0" role="button" aria-pressed="false" aria-label="6B, B♭ major"><path d="M50.04 197.77A204 204 0 0 1 -50.04 197.77L-35.81 141.54A146 146 0 0 0 35.81 141.54Z" /><text x="0.00" y="175.00">6B</text></g>
              <g class="cw__seg" data-key="7B" data-name="F major" tabindex="0" role="button" aria-pressed="false" aria-label="7B, F major"><path d="M-55.55 196.29A204 204 0 0 1 -142.22 146.25L-101.79 104.67A146 146 0 0 0 -39.75 140.48Z" /><text x="-87.50" y="151.55">7B</text></g>
              <g class="cw__seg is-mix" data-key="8B" data-name="C major" tabindex="0" role="button" aria-pressed="false" aria-label="8B, C major"><path d="M-146.25 142.22A204 204 0 0 1 -196.29 55.55L-140.48 39.75A146 146 0 0 0 -104.67 101.79Z" /><text x="-151.55" y="87.50">8B</text></g>
              <g class="cw__seg" data-key="9B" data-name="G major" tabindex="0" role="button" aria-pressed="false" aria-label="9B, G major"><path d="M-197.77 50.04A204 204 0 0 1 -197.77 -50.04L-141.54 -35.81A146 146 0 0 0 -141.54 35.81Z" /><text x="-175.00" y="0.00">9B</text></g>
              <g class="cw__seg" data-key="10B" data-name="D major" tabindex="0" role="button" aria-pressed="false" aria-label="10B, D major"><path d="M-196.29 -55.55A204 204 0 0 1 -146.25 -142.22L-104.67 -101.79A146 146 0 0 0 -140.48 -39.75Z" /><text x="-151.55" y="-87.50">10B</text></g>
              <g class="cw__seg" data-key="11B" data-name="A major" tabindex="0" role="button" aria-pressed="false" aria-label="11B, A major"><path d="M-142.22 -146.25A204 204 0 0 1 -55.55 -196.29L-39.75 -140.48A146 146 0 0 0 -101.79 -104.67Z" /><text x="-87.50" y="-151.55">11B</text></g>
              <g class="cw__seg" data-key="12B" data-name="E major" tabindex="0" role="button" aria-pressed="false" aria-label="12B, E major"><path d="M-50.04 -197.77A204 204 0 0 1 50.04 -197.77L35.81 -141.54A146 146 0 0 0 -35.81 -141.54Z" /><text x="0.00" y="-175.00">12B</text></g>
              <g class="cw__seg" data-key="1A" data-name="A♭ minor" tabindex="0" role="button" aria-pressed="false" aria-label="1A, A♭ minor"><path d="M38.66 -136.63A142 142 0 0 1 99.00 -101.80L61.35 -63.09A88 88 0 0 0 23.96 -84.68Z" /><text x="57.50" y="-99.59">1A</text></g>
              <g class="cw__seg" data-key="2A" data-name="E♭ minor" tabindex="0" role="button" aria-pressed="false" aria-label="2A, E♭ minor"><path d="M101.80 -99.00A142 142 0 0 1 136.63 -38.66L84.68 -23.96A88 88 0 0 0 63.09 -61.35Z" /><text x="99.59" y="-57.50">2A</text></g>
              <g class="cw__seg" data-key="3A" data-name="B♭ minor" tabindex="0" role="button" aria-pressed="false" aria-label="3A, B♭ minor"><path d="M137.66 -34.83A142 142 0 0 1 137.66 34.83L85.31 21.59A88 88 0 0 0 85.31 -21.59Z" /><text x="115.00" y="-0.00">3A</text></g>
              <g class="cw__seg" data-key="4A" data-name="F minor" tabindex="0" role="button" aria-pressed="false" aria-label="4A, F minor"><path d="M136.63 38.66A142 142 0 0 1 101.80 99.00L63.09 61.35A88 88 0 0 0 84.68 23.96Z" /><text x="99.59" y="57.50">4A</text></g>
              <g class="cw__seg" data-key="5A" data-name="C minor" tabindex="0" role="button" aria-pressed="false" aria-label="5A, C minor"><path d="M99.00 101.80A142 142 0 0 1 38.66 136.63L23.96 84.68A88 88 0 0 0 61.35 63.09Z" /><text x="57.50" y="99.59">5A</text></g>
              <g class="cw__seg" data-key="6A" data-name="G minor" tabindex="0" role="button" aria-pressed="false" aria-label="6A, G minor"><path d="M34.83 137.66A142 142 0 0 1 -34.83 137.66L-21.59 85.31A88 88 0 0 0 21.59 85.31Z" /><text x="0.00" y="115.00">6A</text></g>
              <g class="cw__seg is-mix" data-key="7A" data-name="D minor" tabindex="0" role="button" aria-pressed="false" aria-label="7A, D minor"><path d="M-38.66 136.63A142 142 0 0 1 -99.00 101.80L-61.35 63.09A88 88 0 0 0 -23.96 84.68Z" /><text x="-57.50" y="99.59">7A</text></g>
              <g class="cw__seg is-active" data-key="8A" data-name="A minor" tabindex="0" role="button" aria-pressed="true" aria-label="8A, A minor"><path d="M-101.80 99.00A142 142 0 0 1 -136.63 38.66L-84.68 23.96A88 88 0 0 0 -63.09 61.35Z" /><text x="-99.59" y="57.50">8A</text></g>
              <g class="cw__seg is-mix" data-key="9A" data-name="E minor" tabindex="0" role="button" aria-pressed="false" aria-label="9A, E minor"><path d="M-137.66 34.83A142 142 0 0 1 -137.66 -34.83L-85.31 -21.59A88 88 0 0 0 -85.31 21.59Z" /><text x="-115.00" y="0.00">9A</text></g>
              <g class="cw__seg" data-key="10A" data-name="B minor" tabindex="0" role="button" aria-pressed="false" aria-label="10A, B minor"><path d="M-136.63 -38.66A142 142 0 0 1 -101.80 -99.00L-63.09 -61.35A88 88 0 0 0 -84.68 -23.96Z" /><text x="-99.59" y="-57.50">10A</text></g>
              <g class="cw__seg" data-key="11A" data-name="F♯ minor" tabindex="0" role="button" aria-pressed="false" aria-label="11A, F♯ minor"><path d="M-99.00 -101.80A142 142 0 0 1 -38.66 -136.63L-23.96 -84.68A88 88 0 0 0 -61.35 -63.09Z" /><text x="-57.50" y="-99.59">11A</text></g>
              <g class="cw__seg" data-key="12A" data-name="D♭ minor" tabindex="0" role="button" aria-pressed="false" aria-label="12A, D♭ minor"><path d="M-34.83 -137.66A142 142 0 0 1 34.83 -137.66L21.59 -85.31A88 88 0 0 0 -21.59 -85.31Z" /><text x="0.00" y="-115.00">12A</text></g>
              <circle class="cw__hub" r="80" />
              <text class="cw__hub-key" y="8">8A</text>
              <text class="cw__hub-name" y="38">A minor</text>
            </svg>
          </article>
          <article class="tile reveal">
            <div class="tile__text">
              <p class="kicker">BPM and key finder</p>
              <h3>Your whole crate, tagged.</h3>
            </div>
            <div class="readout" aria-label="Example analysis: 124 BPM, key 8A, energy 7">
              <div><span>BPM</span><span>124.00</span></div>
              <div><span>Key</span><span>8A</span></div>
              <div><span>Energy</span><span>7</span></div>
            </div>
            <p class="drop">Drop a folder. Around 400 tracks a minute, tags written back to your files.</p>
          </article>
          <article class="tile reveal">
            <div class="tile__text">
              <p class="kicker">Stem splitter</p>
              <h3>Four clean stems from any track.</h3>
            </div>
            <ul class="lanes" aria-label="Example stems">
              <li class="lane">Drums<div class="wave" data-seed="3" data-bars="36"></div><b>S</b></li>
              <li class="lane">Bass<div class="wave" data-seed="5" data-bars="36"></div><b>S</b></li>
              <li class="lane is-muted">Vocals<div class="wave" data-seed="8" data-bars="36"></div><b>M</b></li>
              <li class="lane">Music<div class="wave" data-seed="13" data-bars="36"></div><b>S</b></li>
            </ul>
          </article>
          <article class="tile tile--edits reveal">
            <div class="tile__text">
              <p class="kicker">DJ edits and transitions</p>
              <h3>Intros, outros and bridges, on the grid.</h3>
              <p>Every month: extended intros, 32-bar outros, drum tools and key-matched transition loops, cut to phrase so the blend lands where you want it.</p>
              <ul class="chips"><li>16 to 64 bars</li><li>Key-labelled</li><li>Loop and one-shot browser</li></ul>
            </div>
            <svg class="xfade" viewBox="0 0 520 200" role="img" aria-label="Crossfade diagram: track A fades out over 32 bars while track B fades in">
              <line class="grid" x1="20" y1="170" x2="500" y2="170" />
              <line class="grid" x1="140" y1="20" x2="140" y2="170" />
              <line class="grid" x1="260" y1="20" x2="260" y2="170" />
              <line class="grid" x1="380" y1="20" x2="380" y2="170" />
              <path class="a" d="M20 40 H140 C220 40 300 170 380 170 H500" />
              <path class="b" d="M20 170 H140 C220 170 300 40 380 40 H500" />
              <text x="20" y="194">BAR 1</text><text x="140" y="194">BAR 17</text><text x="260" y="194">BAR 33</text><text x="380" y="194">BAR 49</text>
              <text x="24" y="30">TRACK A</text><text x="430" y="30">TRACK B</text>
            </svg>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--line" aria-labelledby="credits-title">
      <div class="wrap">
        <div class="section-head reveal">
          <div>
            <p class="kicker">How credits work</p>
            <h2 id="credits-title">One credit. One sound. <span class="muted">Forever.</span></h2>
          </div>
        </div>
        <ol class="steps">
          <li class="reveal"><h3>Audition everything, free</h3><p>Preview any loop in key and at your project tempo before you spend a thing.</p></li>
          <li class="reveal"><h3>Spend by the sound, or the pack</h3><p>One credit for a one-shot or loop. Take a whole pack at once and it costs less than the sum of its parts.</p></li>
          <li class="reveal"><h3>Keep it, release it</h3><p>Everything you download stays yours, cleared for release, sync and client work. Even if you cancel.</p></li>
        </ol>
      </div>
    </section>

    <section class="section section--line" aria-labelledby="quotes-title">
      <div class="wrap">
        <div class="section-head reveal">
          <div>
            <p class="kicker">From the booth</p>
            <h2 id="quotes-title">Heard in rooms that stay open late.</h2>
          </div>
        </div>
        <div class="quotes">
          <figure class="quote reveal">
            <blockquote><p>“The drums are dry and phrased like a real track. I put the Concrete Choir tops straight into a Friday closing set.”</p></blockquote>
            <figcaption><span class="avatar avatar--ember" aria-hidden="true">MO</span><span><strong>Mara Osei</strong>DJ and producer, London</span></figcaption>
          </figure>
          <figure class="quote reveal">
            <blockquote><p>“Key finder, stems and the wheel in one place. My prep for a four-hour set went from an evening to the train ride in.”</p></blockquote>
            <figcaption><span class="avatar" aria-hidden="true">JR</span><span><strong>Joaquín Reyes</strong>Resident DJ, Mexico City</span></figcaption>
          </figure>
          <figure class="quote reveal">
            <blockquote><p>“Credits roll over, and the licence is one paragraph. That is the whole reason I moved my label's sample budget here.”</p></blockquote>
            <figcaption><span class="avatar avatar--bone" aria-hidden="true">HL</span><span><strong>Hanne Lindqvist</strong>Label owner, Malmö</span></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section closing" aria-labelledby="closing-title">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap reveal">
        <p class="kicker"><span class="dot" aria-hidden="true"></span>100 credits on us</p>
        <h2 id="closing-title">Your next record starts tonight.</h2>
        <p class="lead">Try Sublevel free for 14 days. Keep every sound you download, even if you never pay.</p>
        <div class="actions"><a class="btn btn--primary" href="/pricing/">Start free</a><a class="btn btn--ghost" href="/pricing/">See pricing</a></div>
      </div>
    </section>
  </main>
    </>
  );
}
