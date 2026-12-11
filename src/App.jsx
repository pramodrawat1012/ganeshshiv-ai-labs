import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import { LEGAL_PAGES } from './pages/Legal.jsx';

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, '');
}

export default function App() {
  const [route, setRoute] = useState(currentRoute());

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const el = LEGAL_PAGES[route] ? document.getElementById('main') : route && document.getElementById(route);
    el?.scrollIntoView?.();
  }, [route]);

  const Legal = LEGAL_PAGES[route];
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>{Legal ? <Legal /> : <Home />}</main>
      <Footer />
      <CookieBanner />
    </>
  );
}
