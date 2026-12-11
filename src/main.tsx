// src/main.tsx
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { SITE_PAGES } from './data/sitePages';
import './styles/global.css';

const root = document.getElementById('root')!;
const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
const isBio = pathname === SITE_PAGES.bio.path || pathname === `/${SITE_PAGES.bio.file}`;
const app = (
  <React.StrictMode>
    <App isBio={isBio} />
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  document.title = SITE_PAGES[isBio ? 'bio' : 'home'].title;
  createRoot(root).render(app);
}
