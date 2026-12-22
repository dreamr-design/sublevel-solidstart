import { Meta, Title } from '@solidjs/meta';
import site from '~/site.config';

export default function Page() {
  return (
    <>
      <Title>{"Contact · Sublevel Audio"}</Title>
      <Meta name="description" content={"Write to Sublevel Audio about your account, a licence question, a pack pitch or the Booth. A producer reads every message, from Rotterdam and Montréal."} />
<main id="main">
    <section class="page-head">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap">
        <p class="kicker"><span class="dot" aria-hidden="true"></span>Contact</p>
        <h1>Talk to the booth. <span class="muted">We answer before sunrise.</span></h1>
        <p class="lead">Account questions, licence questions, a pack you want to pitch, a bug in the key finder. A producer reads every message, in Rotterdam by day and Montréal by night, so somebody is always awake.</p>
      </div>
    </section>

    <section class="section section--flush" aria-labelledby="write-title">
      <h2 class="sr-only" id="write-title">Write to Sublevel</h2>
      <div class="wrap contact">
        <form class="contact-form reveal" aria-labelledby="form-title" data-slapform-success="Got it. Your message is in the booth, and one of us will write back within a day." action={site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : undefined} method="POST" data-slapform="">
<input class="slap-honey" type="text" name="slap_honey" tabindex="-1" autocomplete="off" aria-hidden="true" />
          <div class="contact-form__head">
            <p class="kicker"><span class="dot" aria-hidden="true"></span>Channel 01 · Messages</p>
            <h3 id="form-title">Send a message</h3>
          </div>
          <div class="field">
            <label for="contact-name">Your name</label>{' '}
            <input id="contact-name" name="name" type="text" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="contact-email">Your email</label>{' '}
            <input id="contact-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" />
          </div>
          <div class="field">
            <label for="contact-topic">What it is about</label>{' '}
            <select id="contact-topic" name="topic">
              <option>My account or credits</option>
              <option>The licence</option>
              <option>The Booth and DJ tools</option>
              <option>Pitching a pack</option>
              <option>Something else</option>
            </select>
          </div>
          <div class="field">
            <label for="contact-message">Your message</label>{' '}
            <textarea id="contact-message" name="message" rows="6" required placeholder="Can I use a Velvet Rooms loop in a film score?"></textarea>
          </div>
          <button class="btn btn--primary" type="submit">Send message</button>
          <p class="form-status" role="status"></p>
        </form>

        <div class="contact__side">
          <div class="tile reveal">
            <div class="tile__text">
              <p class="kicker">The two rooms</p>
              <h3>Where the sounds are made.</h3>
            </div>
            <dl class="rooms">
              <div><dt>Rotterdam</dt><dd>Maashaven Zuidzijde 14, basement. Studio hours 10:00 to 19:00 CET.</dd></div>
              <div><dt>Montréal</dt><dd>5445 avenue de Gaspé, studio 302. Studio hours 10:00 to 19:00 ET.</dd></div>
              <div><dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd></div>
              <div><dt>Replies</dt><dd>Within a day, usually within the hour.</dd></div>
            </dl>
          </div>
          <div class="tile reveal">
            <div class="tile__text">
              <p class="kicker">Before you write</p>
              <h3>Three things that save a reply.</h3>
            </div>
            <ul class="ticks">
              <li><span>Licence questions are often answered in the <a href="/pricing/#faq">pricing small print</a>.</span></li>
              <li>Pitching a pack? Send a private link to five loops, dry, with tempo and key in the file names.</li>
              <li>For account help, write from the email on your account so we can find it fast.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
