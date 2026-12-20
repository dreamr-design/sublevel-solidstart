import { Meta, Title } from '@solidjs/meta';

export default function Page() {
  return (
    <>
      <Title>{"Pricing · Sublevel Audio"}</Title>
      <Meta name="description" content={"Credits-based plans for royalty-free sample packs, a Booth tier for DJ tools, or single packs with no subscription. Credits roll over, and every sound is yours to keep."} />
<main id="main">
    <section class="page-head">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap">
        <p class="kicker"><span class="dot" aria-hidden="true"></span>Pricing</p>
        <h1>Pay in credits. <span class="muted">Keep every sound.</span></h1>
        <p class="lead">Pick a monthly credit balance for the sample library, add the Booth for DJ tools, or buy a single pack outright. Every plan starts with a 14-day trial and 100 free credits.</p>
        <div class="billing" role="group" aria-label="Billing period">
          <button type="button" data-billing="monthly" aria-pressed="true">Monthly</button>{' '}
          <button type="button" data-billing="yearly" aria-pressed="false">Yearly <small>2 months free</small></button>
        </div>
      </div>
    </section>

    <section class="section section--flush" aria-labelledby="plans-title">
      <div class="wrap">
        <h2 class="sr-only" id="plans-title">Plans</h2>
        <div class="plans">
          <article class="plan reveal">
            <div class="plan__head"><h3>Starter</h3><p>For sketching ideas and topping up drums.</p></div>
            <div class="plan__price"><strong><sup>$</sup><span data-monthly="9.99" data-yearly="8.33">9.99</span></strong><span data-monthly="per month, billed monthly" data-yearly="per month, billed $99.90 a year">per month, billed monthly</span></div>
            <div class="plan__credits"><span>Credits a month</span><b>100</b></div>
            <ul class="ticks">
              <li>The full library, 38,400 sounds</li>
              <li>Unused credits roll over, up to 200</li>
              <li>Royalty-free licence for release</li>
              <li>Previews in key and at your tempo</li>
            </ul>
            <a class="btn btn--ghost btn--block" href="/contact/">Start Starter</a>
          </article>
          <article class="plan plan--featured reveal">
            <span class="plan__badge">Most chosen</span>
            <div class="plan__head"><h3>Producer</h3><p>For finishing tracks every week.</p></div>
            <div class="plan__price"><strong><sup>$</sup><span data-monthly="19.99" data-yearly="16.66">19.99</span></strong><span data-monthly="per month, billed monthly" data-yearly="per month, billed $199.90 a year">per month, billed monthly</span></div>
            <div class="plan__credits"><span>Credits a month</span><b>300</b></div>
            <ul class="ticks">
              <li>Everything in Starter</li>
              <li>Unused credits roll over, up to 600</li>
              <li>MIDI files and synth presets</li>
              <li>New packs 48 hours before release</li>
            </ul>
            <a class="btn btn--primary btn--block" href="/contact/">Start Producer</a>
          </article>
          <article class="plan reveal">
            <div class="plan__head"><h3>Label</h3><p>For small labels, studios and teams.</p></div>
            <div class="plan__price"><strong><sup>$</sup><span data-monthly="39.99" data-yearly="33.33">39.99</span></strong><span data-monthly="per month, billed monthly" data-yearly="per month, billed $399.90 a year">per month, billed monthly</span></div>
            <div class="plan__credits"><span>Credits a month</span><b>800</b></div>
            <ul class="ticks">
              <li>Everything in Producer</li>
              <li>Credits never expire while subscribed</li>
              <li>Three seats, one shared balance</li>
              <li>The Booth included, plus priority support</li>
            </ul>
            <a class="btn btn--ghost btn--block" href="/contact/">Start Label</a>
          </article>
          <article class="plan reveal">
            <div class="plan__head"><h3>Booth</h3><p>DJ tools, with a few sounds on the side.</p></div>
            <div class="plan__price"><strong><sup>$</sup><span data-monthly="14.99" data-yearly="12.49">14.99</span></strong><span data-monthly="per month, billed monthly" data-yearly="per month, billed $149.90 a year">per month, billed monthly</span></div>
            <div class="plan__credits"><span>Credits a month</span><b>50</b></div>
            <ul class="ticks">
              <li>BPM, key and energy finder, offline</li>
              <li>Camelot wheel and set planner</li>
              <li>Unlimited four-stem splits</li>
              <li>Monthly DJ edits and transition packs</li>
            </ul>
            <a class="btn btn--ghost btn--block" href="/contact/">Start Booth</a>
          </article>
        </div>
        <div class="single reveal">
          <div>
            <h3>Just want one pack?</h3>
            <p>Buy any pack outright from $19. Same licence, no subscription, no credits to track. Download it as many times as you like.</p>
          </div>
          <a class="btn btn--ghost" href="/#packs">Browse single packs</a>
        </div>
      </div>
    </section>

    <section class="section section--line" aria-labelledby="compare-title">
      <div class="wrap">
        <div class="section-head reveal">
          <div>
            <p class="kicker">Side by side</p>
            <h2 id="compare-title">Compare the plans.</h2>
          </div>
        </div>
        <div class="table-scroll reveal" role="region" aria-labelledby="compare-title" tabindex="0">
          <table class="compare">
            <caption class="sr-only">Features included in each Sublevel plan</caption>
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col" class="is-featured">Producer</th><th scope="col">Label</th><th scope="col">Booth</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Credits each month</th><td>100</td><td class="is-featured">300</td><td>800</td><td>50</td></tr>
              <tr><th scope="row">Credit rollover</th><td>Up to 200</td><td class="is-featured">Up to 600</td><td>No limit</td><td>Up to 100</td></tr>
              <tr><th scope="row">Full sample library</th><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td class="is-featured"><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td></tr>
              <tr><th scope="row">Royalty-free licence</th><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td class="is-featured"><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td></tr>
              <tr><th scope="row">MIDI and presets</th><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td class="is-featured"><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td></tr>
              <tr><th scope="row">Early access to new packs</th><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td class="is-featured">48 hours</td><td>48 hours</td><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td></tr>
              <tr><th scope="row">BPM, key and energy finder</th><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td class="is-featured"><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td></tr>
              <tr><th scope="row">Stem splitter</th><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td class="is-featured">10 tracks a month</td><td>Unlimited</td><td>Unlimited</td></tr>
              <tr><th scope="row">DJ edits and transition packs</th><td><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td class="is-featured"><span class="no" aria-hidden="true">○</span><span class="sr-only">Not included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td><td><span class="yes" aria-hidden="true">●</span><span class="sr-only">Included</span></td></tr>
              <tr><th scope="row">Seats</th><td>1</td><td class="is-featured">1</td><td>3</td><td>1</td></tr>
              <tr><th scope="row">Support</th><td>Email</td><td class="is-featured">Email</td><td>Priority, same day</td><td>Email</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section section--line" id="faq" aria-labelledby="faq-title">
      <div class="wrap">
        <div class="section-head section-head--center reveal">
          <div>
            <p class="kicker">Questions</p>
            <h2 id="faq-title">The small print, in large print.</h2>
          </div>
        </div>
        <div class="faq reveal">
          <details>
            <summary>What does royalty-free mean here?</summary>
            <p>You pay once, with a credit or a pack price, and never owe us anything again. No royalties, no revenue share, no clearance forms, however many streams or syncs the track gets.</p>
          </details>
          <details>
            <summary>What does the licence let me do?</summary>
            <p>Use any sound you download in your own music, remixes, DJ sets, film and game scores, ads and client work, released anywhere. The one thing you cannot do is resell or give away the sounds on their own, as samples or inside another sample pack or library.</p>
          </details>
          <details>
            <summary>Do unused credits roll over?</summary>
            <p>Yes. Starter rolls over up to 200 credits, Producer up to 600 and Booth up to 100. On Label they never expire while you are subscribed. If you cancel, your balance stays spendable for 90 days.</p>
          </details>
          <details>
            <summary>What happens to my sounds if I cancel?</summary>
            <p>Nothing. The licence is perpetual. Everything you downloaded stays yours to use and release, and your download history stays in your account so you can grab files again later.</p>
          </details>
          <details>
            <summary>How is the Booth different from the other plans?</summary>
            <p>The Booth is for DJs first: offline BPM, key and energy analysis, the Camelot set planner, unlimited stem splits and a monthly drop of DJ edits and transition packs. It comes with 50 credits for the odd loop or one-shot. Label includes the full Booth.</p>
          </details>
          <details>
            <summary>Can I buy a pack without subscribing?</summary>
            <p>Yes. Every pack has a one-off price, from $19. You get the same royalty-free licence as subscribers and can download it as often as you need.</p>
          </details>
          <details>
            <summary>What format are the files in?</summary>
            <p>24-bit WAV at 44.1 kHz, labelled with tempo and key in the file name. Stems from the splitter export as 24-bit WAV, bar-aligned to the original track.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section closing" aria-labelledby="closing-title">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap reveal">
        <p class="kicker"><span class="dot" aria-hidden="true"></span>14 days free</p>
        <h2 id="closing-title">Start with 100 credits on us.</h2>
        <p class="lead">No card needed for the trial. Keep everything you download.</p>
        <div class="actions"><a class="btn btn--primary" href="/contact/">Start free</a><a class="btn btn--ghost" href="/#packs">Hear the packs</a></div>
      </div>
    </section>
  </main>
    </>
  );
}
