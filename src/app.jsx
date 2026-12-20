import { MetaProvider } from '@solidjs/meta';
import { Router, useLocation } from '@solidjs/router';
import { FileRoutes } from '@solidjs/start/router';
import { Suspense } from 'solid-js';
import site from '~/site.config';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer
 * @param {object} props - The page as children
 */
function Layout(props) {
  const location = useLocation();
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header__inner">
      <a class="logo" href="/" aria-label="Sublevel Audio, home">
        <svg class="logo__mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 1.5a10.5 10.5 0 0 1 0 21 6 10.5 0 0 0 0-21z" /></svg>{' '}
        <span>sublevel</span>
      </a>{' '}
      <button class="menu-btn" type="button" aria-controls="nav" aria-expanded="false"><span class="sr-only">Menu</span><span class="menu-btn__bars" aria-hidden="true"></span></button>
      <nav class="nav" id="nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Sounds</a></li>
          <li><a href="/#tools">DJ tools</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Pricing</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
          <li class="nav__cta"><a href="/pricing/" {...current("/pricing/")}>Start with 100 free credits</a></li>
        </ul>
      </nav>
      <a class="btn btn--primary btn--small header__cta" href="/pricing/">Start free</a>
    </div>
  </header>
{props.children}
<footer class="site-footer">
    <div class="wrap footer__grid">
      <div class="footer__blurb">
        <a class="logo" href="/" aria-label="Sublevel Audio, home">
          <svg class="logo__mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 1.5a10.5 10.5 0 0 1 0 21 6 10.5 0 0 0 0-21z" /></svg>{' '}
          <span>sublevel</span>
        </a>
        <p>A label and collective of club producers making royalty-free sample packs and DJ tools. Recorded in Rotterdam and Montréal, after dark.</p>
      </div>
      <div class="footer__col">
        <p class="footer__head">Sounds</p>
        <a href="/#packs">New packs</a>{' '}
        <a href="/#packs">Genres</a>{' '}
        <a href="/pricing/">Single packs</a>
      </div>
      <div class="footer__col">
        <p class="footer__head">Booth</p>
        <a href="/#tools">Camelot wheel</a>{' '}
        <a href="/#tools">Key finder</a>{' '}
        <a href="/#tools">Stem splitter</a>
      </div>
      <div class="footer__col">
        <p class="footer__head">Company</p>
        <a href="/about/">About</a>{' '}
        <a href="/pricing/">Pricing</a>{' '}
        <a href="/pricing/#faq">Licence</a>{' '}
        <a href="/blog/">Blog</a>{' '}
        <a href="/contact/">Contact</a>
      </div>
    </div>
    <div class="wrap footer__base">
      <p>© {year} Sublevel Audio B.V. All sounds royalty-free.</p>
      <p class="mono">Made after dark · 51.92° N</p>
    </div>
    <p class="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
  </footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#ff5a3c" data-button-text-color="#000000"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}

export default function App() {
  return (
    <MetaProvider>
      <Router root={(props) => <Layout><Suspense>{props.children}</Suspense></Layout>}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
