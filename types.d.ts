import 'react';

declare module 'react' {
  // CSS custom properties in style={{ '--x': ... }}
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}

declare global {
  interface Window {
    __arcfolios?: boolean; // set once the page scripts have been added (components/Scripts.jsx)
  }
}
