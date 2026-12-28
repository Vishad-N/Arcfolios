'use client';

import { useEffect } from 'react';

// The approved page's animations, kept as plain browser scripts in public/js. They run once per
// document, after React has hydrated. Site links are plain <a> tags, so every page starts clean.
const FILES = ['main', 'arc', 'cubes', 'clay', 'sketch', 'usecube', 'footlogo', 'track'];

export default function Scripts() {
  useEffect(() => {
    if (window.__arcfolios) return;
    window.__arcfolios = true;
    FILES.forEach(name => {
      const script = document.createElement('script');
      script.src = `/js/${name}.js`;
      script.async = false; // keep the order above
      // The scripts change section heights (tab panels, diagrams), so return to the #anchor once
      // they have all run. The head script turns smooth scrolling off until then.
      if (name === FILES.at(-1) && location.hash) {
        script.onload = () => {
          document.getElementById(location.hash.slice(1))?.scrollIntoView();
          document.documentElement.style.scrollBehavior = '';
        };
      }
      document.body.appendChild(script);
    });
  }, []);
  return null;
}
