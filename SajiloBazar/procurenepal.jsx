import { useState, useEffect, useRef, createContext, useContext } from "react";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";

// ─── Tokens ───────────────────────────────────────────────────────────────────
const lightT = {
  brand: "#1B4332", brandLight: "#2D6A4F", brandPale: "#D8F3DC",
  accent: "#E76F51", accentLight: "#F4A261", gold: "#F59E0B",
  bg: "#F8F7F4", surface: "#FFFFFF", surfaceAlt: "#F1EDE6",
  border: "#E2DDD7", text: "#1C1917", textMuted: "#78716C", textLight: "#A8A29E",
  success: "#2D6A4F", warning: "#D97706", danger: "#DC2626", info: "#1D4ED8",
};
const darkT = {
  brand: "#34D399", brandLight: "#6EE7B7", brandPale: "#064E3B",
  accent: "#F97316", accentLight: "#FB923C", gold: "#FBBF24",
  bg: "#0F172A", surface: "#1E293B", surfaceAlt: "#334155",
  border: "#334155", text: "#F1F5F9", textMuted: "#94A3B8", textLight: "#64748B",
  success: "#34D399", warning: "#FBBF24", danger: "#F87171", info: "#60A5FA",
};
const ThemeCtx = createContext(lightT);
const useT = () => useContext(ThemeCtx);

// ─── Icons ────────────────────────────────────────────────────────────────────
const Ic = {
  grid: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>,
  list: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="9" y1="6" x2="20" y2="6" /><line x1="9" y1="12" x2="20" y2="12" /><line x1="9" y1="18" x2="20" y2="18" /><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" /></svg>,
  users: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  gavel: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 6l-8.5 8.5a2.12 2.12 0 1 0 3 3L17 9z" /><path d="M13 7l3-3M5 20h14" /></svg>,
  box: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" /><line x1="10" y1="12" x2="14" y2="12" /></svg>,
  star: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  settings: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  chart: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" /></svg>,
  search: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
  send: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>,
  bell: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>,
  sun: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>,
  moon: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>,
  check: (p = {}) => <svg {...p} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>,
  chevLeft: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>,
  chevRight: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>,
  user: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
  logout: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>,
  shield: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  creditCard: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>,
  eye: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
  eyeOff: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>,
  info: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
  link: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>,
  x: (p = {}) => <svg {...p} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
};

// ─── CSS ──────────────────────────────────────────────────────────────────────
const buildCss = (T) => `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${T.bg}; color: ${T.text}; font-size: 15px; line-height: 1.6; transition: background 0.25s, color 0.25s; }
  a { text-decoration: none; color: inherit; }
  button { cursor: pointer; font-family: inherit; }
  input, select, textarea { font-family: inherit; }
  ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* ── NAV ── */
  .nav { background: ${T.surface}; border-bottom: 1px solid ${T.border}; position: sticky; top: 0; z-index: 100; transition: background 0.25s, border-color 0.25s; }
  .nav-inner { padding: 0 28px; height: 64px; display: flex; align-items: center; }
  .nav-left  { display: flex; align-items: center; }
  .nav-right { display: flex; align-items: center; gap: 6px; margin-left: auto; }
  .nav-divider { width: 1px; height: 20px; background: ${T.border}; margin: 0 4px; }
  .nav-link { padding: 7px 12px; border-radius: 8px; font-size: 14px; color: ${T.textMuted}; transition: all 0.15s; border: none; background: none; white-space: nowrap; }
  .nav-link:hover { background: ${T.surfaceAlt}; color: ${T.text}; }
  .nav-link.active { background: ${T.brandPale}; color: ${T.brand}; font-weight: 500; }
  .role-chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 20px; font-size: 11.5px; font-weight: 600; }

  /* ── LOGO ── */
  .logo { display: flex; align-items: center; gap: 9px; cursor: pointer; user-select: none; }
  .logo-mark { width: 34px; height: 34px; background: #DC2626; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display', serif; font-size: 19px; font-weight: 700; color: #fff; flex-shrink: 0; box-shadow: 0 2px 8px rgba(220,38,38,0.3); transition: box-shadow 0.2s; }
  .logo:hover .logo-mark { box-shadow: 0 4px 14px rgba(220,38,38,0.42); }
  .logo-wordmark { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 600; line-height: 1; }
  .logo-wordmark .s { color: #DC2626; }
  .logo-wordmark .n { color: ${T.brand}; }

  /* ── BUTTONS ── */
  .btn { padding: 8px 18px; border-radius: 8px; font-size: 14px; font-weight: 500; border: none; transition: all 0.15s; display: inline-flex; align-items: center; gap: 6px; }
  .btn-primary { background: ${T.brand}; color: #fff; }
  .btn-primary:hover { background: ${T.brandLight}; }
  .btn-accent  { background: ${T.accent}; color: #fff; }
  .btn-accent:hover { background: ${T.accentLight}; }
  .btn-outline { background: transparent; border: 1px solid ${T.border}; color: ${T.text}; }
  .btn-outline:hover { background: ${T.surfaceAlt}; }
  .btn-ghost  { background: transparent; border: none; color: ${T.textMuted}; padding: 7px; border-radius: 8px; }
  .btn-ghost:hover { background: ${T.surfaceAlt}; color: ${T.text}; }
  .btn-danger { background: ${T.danger}; color: #fff; }
  .btn-danger:hover { opacity: 0.88; }
  .btn-sm { padding: 5px 13px; font-size: 13px; border-radius: 7px; }
  .btn-lg { padding: 12px 28px; font-size: 15px; border-radius: 10px; }
  .icon-btn { width: 36px; height: 36px; border-radius: 8px; border: 1px solid ${T.border}; background: transparent; color: ${T.textMuted}; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; flex-shrink: 0; }
  .icon-btn:hover { background: ${T.surfaceAlt}; color: ${T.text}; }

  /* ── DROPDOWN ── */
  .dropdown-wrap { position: relative; }
  .dropdown { position: absolute; top: calc(100% + 8px); right: 0; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.14); min-width: 240px; z-index: 200; animation: dropIn 0.16s ease; overflow: hidden; }
  @keyframes dropIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
  .dropdown-header { padding: 14px 16px; border-bottom: 1px solid ${T.border}; }
  .dropdown-item { display: flex; align-items: center; gap: 11px; padding: 10px 16px; font-size: 14px; color: ${T.text}; cursor: pointer; transition: background 0.12s; border: none; background: none; width: 100%; text-align: left; }
  .dropdown-item:hover { background: ${T.surfaceAlt}; }
  .dropdown-item.danger { color: ${T.danger}; }
  .dropdown-divider { height: 1px; background: ${T.border}; margin: 4px 0; }
  .dropdown-item-icon { color: ${T.textMuted}; display: flex; flex-shrink: 0; }
  .dropdown-item.danger .dropdown-item-icon { color: ${T.danger}; }

  /* Notification dropdown */
  .notif-wrap { position: relative; }
  .notif-badge { position: absolute; top: -2px; right: -2px; background: #DC2626; color: white; font-size: 10px; font-weight: 700; width: 17px; height: 17px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid ${T.surface}; }
  .notif-item { display: flex; gap: 12px; padding: 12px 16px; border-bottom: 1px solid ${T.border}; cursor: pointer; transition: background 0.12s; }
  .notif-item:hover { background: ${T.surfaceAlt}; }
  .notif-item:last-child { border-bottom: none; }
  .notif-item.unread { background: ${T.brandPale}; }
  .notif-item.unread:hover { background: ${T.brandPale}; filter: brightness(0.97); }
  .notif-dot-indicator { width: 7px; height: 7px; border-radius: 50%; background: ${T.brand}; flex-shrink: 0; margin-top: 5px; }
  .notif-dot-indicator.read { background: transparent; }
  .notif-item-body { flex: 1; }
  .notif-item-title { font-size: 13px; font-weight: 500; color: ${T.text}; margin-bottom: 2px; }
  .notif-item-text { font-size: 12px; color: ${T.textMuted}; line-height: 1.5; }
  .notif-item-time { font-size: 11px; color: ${T.textLight}; margin-top: 3px; }

  /* Avatar */
  .avatar { width: 34px; height: 34px; border-radius: 50%; background: ${T.brandPale}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: ${T.brand}; cursor: pointer; border: 2px solid ${T.border}; transition: border-color 0.15s; flex-shrink: 0; letter-spacing: 0.5px; }
  .avatar:hover { border-color: ${T.brand}; }
  .role-badge { display: inline-flex; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 500; background: ${T.brandPale}; color: ${T.brand}; }

  /* ── SIDEBAR ── */
  .dash-layout { display: flex; min-height: calc(100vh - 64px); }
  .sidebar { background: ${T.surface}; border-right: 1px solid ${T.border}; display: flex; flex-direction: column; transition: width 0.22s cubic-bezier(0.4,0,0.2,1), background 0.25s; overflow: hidden; flex-shrink: 0; position: sticky; top: 64px; height: calc(100vh - 64px); overflow-y: auto; overflow-x: hidden; }
  .sidebar.open     { width: 220px; }
  .sidebar.collapsed { width: 58px; }
  .sidebar-head { display: flex; align-items: center; justify-content: flex-end; padding: 14px 12px 6px; flex-shrink: 0; }
  .sidebar.collapsed .sidebar-head { justify-content: center; }
  .sidebar-toggle-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid ${T.border}; background: ${T.surface}; color: ${T.textMuted}; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; flex-shrink: 0; }
  .sidebar-toggle-btn:hover { background: ${T.surfaceAlt}; color: ${T.text}; }
  .sidebar-inner { display: flex; flex-direction: column; flex: 1; padding: 0 10px 16px; min-width: 0; }
  .sidebar-section { margin-bottom: 20px; }
  .sidebar-label { font-size: 10px; font-weight: 700; color: ${T.textLight}; text-transform: uppercase; letter-spacing: 0.12em; padding: 0 8px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; }
  .sidebar-item { display: flex; align-items: center; gap: 10px; padding: 9px 8px; border-radius: 8px; font-size: 13.5px; color: ${T.textMuted}; cursor: pointer; transition: all 0.12s; border: none; background: none; width: 100%; text-align: left; white-space: nowrap; overflow: hidden; }
  .sidebar-item:hover { background: ${T.surfaceAlt}; color: ${T.text}; }
  .sidebar-item.active { background: ${T.brandPale}; color: ${T.brand}; font-weight: 500; }
  .sidebar-item-icon { flex-shrink: 0; opacity: 0.65; display: flex; }
  .sidebar-item.active .sidebar-item-icon { opacity: 1; }
  .sidebar.collapsed .sidebar-item { justify-content: center; padding: 9px 0; }
  .sidebar.collapsed .sidebar-item-text { display: none; }
  .sidebar.collapsed .sidebar-label { opacity: 0; height: 0; margin: 0; padding: 0; }
  .sidebar-bottom { padding: 14px 0 0; border-top: 1px solid ${T.border}; margin-top: auto; flex-shrink: 0; }
  .sidebar.collapsed .sidebar-bottom { display: none; }
  .main-content { flex: 1; padding: 32px; background: ${T.bg}; min-width: 0; transition: background 0.25s; overflow-y: auto; }

  /* ── LAYOUT ── */
  .page { flex: 1; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 28px; }

  /* ── HERO ── */
  .hero { padding: 80px 0 60px; background: linear-gradient(155deg, ${T.surface} 0%, ${T.brandPale} 100%); border-bottom: 1px solid ${T.border}; }
  .hero-inner { max-width: 1200px; margin: 0 auto; padding: 0 28px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .hero-tag { display: inline-flex; align-items: center; gap: 6px; background: ${T.brandPale}; color: ${T.brand}; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; margin-bottom: 20px; border: 1px solid ${T.brand}22; }
  .hero-title { font-family: 'Playfair Display', serif; font-size: 44px; font-weight: 600; line-height: 1.2; color: ${T.text}; margin-bottom: 16px; }
  .hero-title span { color: ${T.brand}; }
  .hero-sub { font-size: 16px; color: ${T.textMuted}; line-height: 1.7; margin-bottom: 32px; max-width: 460px; }
  .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .hero-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 32px; }
  .hero-stat { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px; padding: 16px; }
  .hero-stat-num { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 600; color: ${T.brand}; }
  .hero-stat-label { font-size: 12px; color: ${T.textMuted}; margin-top: 2px; }
  .hero-visual { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 16px; padding: 24px; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
  .hero-visual-title { font-size: 11px; font-weight: 600; color: ${T.textMuted}; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.08em; }
  .bid-card { padding: 13px 14px; border: 1px solid ${T.border}; border-radius: 10px; margin-bottom: 10px; display: flex; align-items: center; gap: 12px; transition: all 0.15s; background: ${T.surface}; }
  .bid-card:hover { border-color: ${T.brand}; background: ${T.brandPale}; }
  .bid-card:last-child { margin-bottom: 0; }
  .bid-avatar { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; flex-shrink: 0; }
  .bid-info { flex: 1; }
  .bid-name { font-size: 13px; font-weight: 500; color: ${T.text}; }
  .bid-meta { font-size: 11px; color: ${T.textMuted}; margin-top: 1px; }
  .bid-price { font-size: 15px; font-weight: 600; color: ${T.brand}; }
  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px; border-radius: 20px; font-size: 11px; font-weight: 500; }
  .badge-verified { background: ${T.brandPale}; color: ${T.brand}; border: 1px solid ${T.brand}33; }
  .badge-active { background: #FEF3C7; color: #92400E; border: 1px solid #FDE68A; }
  .badge-new    { background: #EEF2FF; color: #3730A3; border: 1px solid #C7D2FE; }
  .badge-group  { background: #FFF7ED; color: #9A3412; border: 1px solid #FED7AA; }

  /* ── FEATURES MARQUEE ── */
  .section { padding: 70px 0; }
  .section-header { text-align: center; margin-bottom: 48px; }
  .section-tag { display: inline-block; font-size: 11px; font-weight: 700; color: ${T.brand}; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }
  .section-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 600; color: ${T.text}; margin-bottom: 12px; }
  .section-sub { font-size: 15px; color: ${T.textMuted}; max-width: 500px; margin: 0 auto; }
  .features-marquee-wrap { overflow: hidden; position: relative; padding: 10px 0; }
  .features-marquee-wrap::before,.features-marquee-wrap::after { content: ''; position: absolute; top: 0; bottom: 0; width: 100px; z-index: 2; pointer-events: none; }
  .features-marquee-wrap::before { left: 0; background: linear-gradient(to right, ${T.bg}, transparent); }
  .features-marquee-wrap::after  { right: 0; background: linear-gradient(to left,  ${T.bg}, transparent); }
  .features-marquee-track { display: flex; gap: 20px; width: max-content; animation: marquee-scroll 32s linear infinite; }
  .features-marquee-track:hover { animation-play-state: paused; }
  @keyframes marquee-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  .feature-card { border-radius: 18px; padding: 28px; transition: transform 0.25s, box-shadow 0.25s; width: 272px; flex-shrink: 0; cursor: default; }
  .feature-card:hover { transform: translateY(-5px); box-shadow: 0 16px 36px rgba(0,0,0,0.18); }
  .feature-icon-wrap { width: 44px; height: 44px; border-radius: 11px; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; color: white; }
  .feature-title { font-size: 16px; font-weight: 600; margin-bottom: 8px; color: white; }
  .feature-desc  { font-size: 13px; color: rgba(255,255,255,0.82); line-height: 1.65; }

  /* ── HOW IT WORKS ── */
  .how-bg { background: ${T.surfaceAlt}; }
  .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .step { text-align: center; }
  .step-num { width: 40px; height: 40px; border-radius: 50%; background: ${T.brand}; color: white; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 500; margin: 0 auto 14px; font-family: 'Playfair Display', serif; }
  .step-title { font-size: 15px; font-weight: 500; margin-bottom: 8px; color: ${T.text}; }
  .step-desc  { font-size: 13px; color: ${T.textMuted}; line-height: 1.6; }

  /* ── DASHBOARD CONTENT ── */
  .dash-header { margin-bottom: 28px; }
  .dash-title { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 600; margin-bottom: 4px; color: ${T.text}; }
  .dash-sub { font-size: 14px; color: ${T.textMuted}; }
  .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .metric { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px; padding: 20px; }
  .metric-label  { font-size: 10.5px; color: ${T.textMuted}; font-weight: 700; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.07em; }
  .metric-val    { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 600; color: ${T.text}; }
  .metric-change { font-size: 12px; color: ${T.success}; margin-top: 4px; }
  .card { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 14px; padding: 24px; margin-bottom: 20px; }
  .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
  .card-title  { font-size: 15px; font-weight: 500; color: ${T.text}; }
  .table-wrap  { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; padding: 10px 14px; font-size: 11px; font-weight: 700; color: ${T.textMuted}; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid ${T.border}; }
  td { padding: 11px 14px; border-bottom: 1px solid ${T.border}; color: ${T.text}; vertical-align: middle; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: ${T.surfaceAlt}; }
  .pill { display: inline-flex; padding: 2px 9px; border-radius: 20px; font-size: 11.5px; font-weight: 500; }
  .pill-green  { background: #D1FAE5; color: #065F46; }
  .pill-yellow { background: #FEF3C7; color: #92400E; }
  .pill-blue   { background: #DBEAFE; color: #1E40AF; }
  .pill-red    { background: #FEE2E2; color: #991B1B; }
  .pill-gray   { background: ${T.surfaceAlt}; color: ${T.textMuted}; }

  /* ── FORMS ── */
  .form-grid { display: grid; gap: 18px; }
  .form-row  { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 13px; font-weight: 500; color: ${T.text}; }
  .form-label span { color: ${T.accent}; }
  .form-input { padding: 9px 13px; border: 1px solid ${T.border}; border-radius: 8px; font-size: 14px; background: ${T.surface}; color: ${T.text}; transition: border-color 0.15s; outline: none; width: 100%; }
  .form-input:focus { border-color: ${T.brand}; box-shadow: 0 0 0 3px ${T.brandPale}; }
  select.form-input { cursor: pointer; }
  textarea.form-input { resize: vertical; min-height: 88px; }
  .form-hint { font-size: 12px; color: ${T.textLight}; }

  /* ── TOGGLE SWITCH ── */
  .toggle { width: 40px; height: 22px; border-radius: 11px; cursor: pointer; position: relative; transition: background 0.2s; flex-shrink: 0; border: none; padding: 0; }
  .toggle-thumb { width: 16px; height: 16px; border-radius: 50%; background: white; position: absolute; top: 3px; transition: left 0.2s; box-shadow: 0 1px 4px rgba(0,0,0,0.2); }

  /* ── BIDS ── */
  .bids-grid { display: grid; gap: 16px; }
  .bid-row { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px; padding: 20px; display: grid; grid-template-columns: 1fr auto; gap: 20px; align-items: center; transition: all 0.15s; }
  .bid-row:hover { border-color: ${T.brand}; }
  .bid-row.best { border-color: ${T.brand}; border-width: 2px; background: ${T.brandPale}; }
  .bid-row-left { display: flex; gap: 16px; align-items: flex-start; }
  .supplier-avatar { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; flex-shrink: 0; }
  .supplier-name { font-size: 15px; font-weight: 500; color: ${T.text}; margin-bottom: 4px; }
  .supplier-meta { font-size: 13px; color: ${T.textMuted}; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
  .stars { color: ${T.gold}; font-size: 12px; letter-spacing: 1px; }
  .bid-right { text-align: right; }
  .bid-price-main { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 600; color: ${T.brand}; }
  .bid-price-unit { font-size: 12px; color: ${T.textMuted}; }
  .bid-delivery   { font-size: 13px; color: ${T.textMuted}; margin: 6px 0; }

  /* ── GROUP ── */
  .group-card { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 14px; padding: 24px; }
  .group-header { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 18px; }
  .group-icon { width: 44px; height: 44px; border-radius: 10px; background: ${T.surfaceAlt}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: ${T.textMuted}; }
  .group-title   { font-size: 16px; font-weight: 500; color: ${T.text}; margin-bottom: 4px; }
  .group-product { font-size: 13px; color: ${T.textMuted}; }
  .progress-bar  { height: 8px; background: ${T.surfaceAlt}; border-radius: 4px; overflow: hidden; margin: 14px 0; }
  .progress-fill { height: 100%; background: ${T.brand}; border-radius: 4px; transition: width 0.5s ease; }
  .buyer-dot { width: 27px; height: 27px; border-radius: 50%; background: ${T.brandPale}; border: 2px solid ${T.surface}; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 600; color: ${T.brand}; margin-left: -8px; }
  .buyer-dot:first-child { margin-left: 0; }

  /* ── AUTH ── */
  .auth-page { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }
  .auth-left { background: ${T.brand}; padding: 60px; display: flex; flex-direction: column; justify-content: center; }
  .auth-left-title { font-family: 'Playfair Display', serif; font-size: 38px; font-weight: 600; color: white; margin-bottom: 18px; line-height: 1.2; }
  .auth-left-sub { font-size: 15px; color: rgba(255,255,255,0.72); line-height: 1.7; margin-bottom: 36px; }
  .auth-right { background: ${T.bg}; padding: 60px; display: flex; align-items: center; justify-content: center; }
  .auth-form  { width: 100%; max-width: 400px; }
  .auth-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 600; margin-bottom: 6px; color: ${T.text}; }
  .auth-sub   { font-size: 14px; color: ${T.textMuted}; margin-bottom: 28px; }
  .auth-tabs  { display: flex; background: ${T.surfaceAlt}; border-radius: 10px; padding: 4px; margin-bottom: 26px; }
  .auth-tab   { flex: 1; padding: 9px; text-align: center; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.15s; border: none; background: none; color: ${T.textMuted}; }
  .auth-tab.active { background: ${T.surface}; color: ${T.text}; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }

  /* ── SETTINGS ── */
  .settings-section { background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 14px; padding: 24px; margin-bottom: 20px; }
  .settings-section-title { font-size: 15px; font-weight: 600; color: ${T.text}; margin-bottom: 4px; }
  .settings-section-sub   { font-size: 13px; color: ${T.textMuted}; margin-bottom: 20px; }
  .settings-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid ${T.border}; gap: 16px; }
  .settings-row:last-child { border-bottom: none; padding-bottom: 0; }
  .settings-row:first-child { padding-top: 0; }
  .settings-row-info { flex: 1; }
  .settings-row-label { font-size: 14px; font-weight: 500; color: ${T.text}; margin-bottom: 2px; }
  .settings-row-desc  { font-size: 12.5px; color: ${T.textMuted}; }
  .gateway-card { display: flex; align-items: center; justify-content: space-between; padding: 16px; border: 1px solid ${T.border}; border-radius: 10px; margin-bottom: 12px; }
  .gateway-name { font-size: 14px; font-weight: 500; color: ${T.text}; }
  .gateway-account { font-size: 12px; color: ${T.textMuted}; margin-top: 2px; }

  /* ── MISC ── */
  .tabs { display: flex; gap: 2px; border-bottom: 1px solid ${T.border}; margin-bottom: 24px; }
  .tab { padding: 10px 18px; font-size: 14px; color: ${T.textMuted}; border: none; background: none; cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.15s; }
  .tab.active { color: ${T.brand}; font-weight: 500; border-bottom-color: ${T.brand}; }
  .tab:hover:not(.active) { color: ${T.text}; }
  .empty { text-align: center; padding: 60px 20px; }
  .empty-icon  { margin-bottom: 16px; color: ${T.textLight}; }
  .empty-title { font-size: 17px; font-weight: 500; margin-bottom: 8px; color: ${T.text}; }
  .empty-sub   { font-size: 14px; color: ${T.textMuted}; margin-bottom: 24px; }
  .toast { position: fixed; bottom: 24px; right: 24px; background: ${T.text}; color: ${T.bg}; padding: 12px 18px; border-radius: 10px; font-size: 14px; z-index: 999; box-shadow: 0 4px 20px rgba(0,0,0,0.2); display: flex; align-items: center; gap: 9px; animation: slideUp 0.26s ease; }
  @keyframes slideUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

  @media (max-width: 900px) {
    .hero-inner { grid-template-columns: 1fr; }
    .hero-visual { display: none; }
    .steps { grid-template-columns: repeat(2, 1fr); }
    .sidebar { display: none; }
    .metrics { grid-template-columns: repeat(2, 1fr); }
    .auth-page { grid-template-columns: 1fr; }
    .auth-left { display: none; }
    .form-row { grid-template-columns: 1fr; }
    .nav-center { display: none; }
  }
`;

// ─── Constants ──────────────────────────────────────────────────────────────────
const CATEGORIES = ["Food & Beverage", "Construction Materials", "Office Supplies", "Retail Goods", "Textiles", "Electronics", "Agricultural Produce"];
const getUser = () => JSON.parse(localStorage.getItem("sajilonepal_user") || "{}");

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }) {
  const T = useT();
  return (
    <button
      className="toggle"
      style={{ background: checked ? T.brand : T.border }}
      onClick={() => onChange(!checked)}
    >
      <div className="toggle-thumb" style={{ left: checked ? 21 : 3 }} />
    </button>
  );
}

function useClickOutside(ref, cb) {
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) cb(); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, cb]);
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, onClose }) {
  const T = useT();
  useEffect(() => { const t = setTimeout(onClose, 3200); return () => clearTimeout(t); }, [onClose]);
  return <div className="toast"><span style={{ color: T.success, display: "flex" }}><Ic.check /></span>{message}</div>;
}

// ─── Logo ─────────────────────────────────────────────────────────────────────
function SajiloLogo({ onClick }) {
  return (
    <div className="logo" onClick={onClick} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && onClick?.()}>
      <div className="logo-mark">S</div>
      <span className="logo-wordmark"><span className="s">Sajilo</span><span className="n">Nepal</span></span>
    </div>
  );
}

// ─── Notification Dropdown ────────────────────────────────────────────────────
function NotifDropdown({ notifs, setNotifs, onClose }) {
  const T = useT();
  const ref = useRef(null);
  useClickOutside(ref, onClose);

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const markRead = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));

  return (
    <div className="dropdown" ref={ref} style={{ width: 340, maxHeight: 440, display: "flex", flexDirection: "column" }}>
      <div className="dropdown-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: T.text }}>Notifications</span>
        <button style={{ fontSize: 12, color: T.brand, background: "none", border: "none", cursor: "pointer", fontWeight: 500 }} onClick={markAllRead}>Mark all read</button>
      </div>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {notifs.map(n => (
          <div key={n.id} className={`notif-item ${n.read ? "" : "unread"}`} onClick={() => markRead(n.id)}>
            <div className={`notif-dot-indicator ${n.read ? "read" : ""}`} />
            <div className="notif-item-body">
              <div className="notif-item-title">{n.title}</div>
              <div className="notif-item-text">{n.body}</div>
              <div className="notif-item-time">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Profile Dropdown ─────────────────────────────────────────────────────────
function ProfileDropdown({ userType, setPage, onLogout, onClose, onSecurityNav }) {
  const T = useT();
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  const user = getUser();
  const initials = user?.fullName ? user.fullName.substring(0, 2).toUpperCase() : "SM";

  const go = (p) => { setPage(p); onClose(); };

  return (
    <div className="dropdown" ref={ref}>
      <div className="dropdown-header">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: T.brandPale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: T.brand }}>{initials}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.text }}>{user.fullName || "User Name"}</div>
            <div style={{ fontSize: 12, color: T.textMuted }}>{user.email || "user@example.com"}</div>
          </div>
        </div>
        <div style={{ marginTop: 10 }}>
          <span className="role-badge">{userType === "buyer" ? "SME Buyer" : "Supplier"}</span>
        </div>
      </div>
      <button className="dropdown-item" onClick={() => go("settings")}>
        <span className="dropdown-item-icon"><Ic.user /></span> Edit Profile
      </button>
      <button className="dropdown-item" onClick={() => go("orders")}>
        <span className="dropdown-item-icon"><Ic.box /></span> My Orders
      </button>
      <button className="dropdown-item" onClick={() => go("settings")}>
        <span className="dropdown-item-icon"><Ic.settings /></span> Settings
      </button>
      <button className="dropdown-item" onClick={() => { onSecurityNav(); onClose(); }}>
        <span className="dropdown-item-icon"><Ic.shield /></span> Security
      </button>
      <div className="dropdown-divider" />
      <button className="dropdown-item danger" onClick={onLogout}>
        <span className="dropdown-item-icon"><Ic.logout /></span> Sign out
      </button>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav({ page, setPage, userType, loggedIn, darkMode, toggleDark, onLogout, notifs, setNotifs, onSecurityNav }) {
  const T = useT();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const user = getUser();
  const initials = user?.fullName ? user.fullName.substring(0, 2).toUpperCase() : "SM";

  const unread = notifs.filter(n => !n.read).length;
  const isPublic = !loggedIn || page === "home" || page === "auth";

  const isBuyer = userType === "buyer";
  const roleColor = isBuyer ? T.brand : "#7C3AED";
  const roleBg = isBuyer ? T.brandPale : "#F3E8FF";

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-left">
          <SajiloLogo onClick={() => setPage(loggedIn ? "dash" : "home")} />
        </div>

        <div className="nav-right">
          {/* Public nav links — close to dark toggle */}
          {isPublic && (
            <>
              <button className="nav-link" onClick={() => setPage("home")}>Home</button>
              <button className="nav-link" onClick={() => setPage("how")}>How it works</button>
              <div className="nav-divider" />
            </>
          )}

          {/* Dark / Light toggle */}
          <button className="icon-btn" onClick={toggleDark} title={darkMode ? "Light mode" : "Dark mode"}>
            {darkMode ? <Ic.sun /> : <Ic.moon />}
          </button>

          {isPublic ? (
            <>
              <button className="btn btn-outline btn-sm" onClick={() => setPage("auth")}>Sign in</button>
              <button className="btn btn-primary btn-sm" onClick={() => setPage("auth")}>Join free</button>
            </>
          ) : (
            <>
              {/* Notifications */}
              <div className="notif-wrap dropdown-wrap" ref={notifRef}>
                <button className="icon-btn" onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}>
                  <Ic.bell />
                </button>
                {unread > 0 && <span className="notif-badge">{unread}</span>}
                {notifOpen && <NotifDropdown notifs={notifs} setNotifs={setNotifs} onClose={() => setNotifOpen(false)} />}
              </div>

              {/* Role chip */}
              <span className="role-chip" style={{ background: roleBg, color: roleColor }}>
                {isBuyer ? <Ic.box width="12" height="12" /> : <Ic.send width="12" height="12" />}
                {isBuyer ? "Buyer" : "Supplier"}
              </span>

              {/* Profile */}
              <div className="dropdown-wrap" ref={profileRef}>
                <div className="avatar" onClick={() => { setProfileOpen(o => !o); setNotifOpen(false); }}>{initials}</div>
                {profileOpen && (
                  <ProfileDropdown
                    userType={userType} setPage={setPage}
                    onLogout={() => { onLogout(); setProfileOpen(false); }}
                    onClose={() => setProfileOpen(false)}
                    onSecurityNav={onSecurityNav}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage, userType, sidebarOpen, setSidebarOpen, onSettingsNav }) {
  const T = useT();
  const buyerItems = [
    [Ic.grid, "Dashboard", "dash"],
    [Ic.list, "My Requests", "requests"],
    [Ic.users, "Group Buying", "group"],
    [Ic.gavel, "Bids", "bids"],
    [Ic.box, "Orders", "orders"],
    [Ic.star, "Suppliers", "suppliers"],
    [Ic.settings, "Settings", "settings"],
  ];
  const supplierItems = [
    [Ic.grid, "Dashboard", "dash"],
    [Ic.search, "Browse Requests", "requests"],
    [Ic.send, "My Bids", "bids"],
    [Ic.box, "Active Orders", "orders"],
    [Ic.chart, "Analytics", "analytics"],
    [Ic.settings, "Settings", "settings"],
  ];
  const items = userType === "buyer" ? buyerItems : supplierItems;

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
      {/* Toggle button — always visible, separate from scrollable inner */}
      <div className="sidebar-head">
        <button
          className="sidebar-toggle-btn"
          onClick={() => setSidebarOpen(o => !o)}
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {sidebarOpen ? <Ic.chevLeft /> : <Ic.chevRight />}
        </button>
      </div>

      <div className="sidebar-inner">
        <div className="sidebar-section">
          <div className="sidebar-label">Main</div>
          {items.slice(0, 5).map(([Icon, label, key]) => (
            <button key={key} className={`sidebar-item ${page === key ? "active" : ""}`} onClick={() => setPage(key)} title={!sidebarOpen ? label : undefined}>
              <span className="sidebar-item-icon"><Icon /></span>
              <span className="sidebar-item-text">{label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Account</div>
          {items.slice(5).map(([Icon, label, key]) => (
            <button key={key} className={`sidebar-item ${page === key ? "active" : ""}`}
              onClick={() => key === "settings" && onSettingsNav ? onSettingsNav() : setPage(key)}
              title={!sidebarOpen ? label : undefined}>
              <span className="sidebar-item-icon"><Icon /></span>
              <span className="sidebar-item-text">{label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div style={{ background: T.brandPale, borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.brand, marginBottom: 4 }}>Group Buying Active</div>
            <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 10 }}>2 matching requests found for your orders</div>
            <button className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => setPage("group")}>View</button>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Settings Page ────────────────────────────────────────────────────────────
function SettingsPage({ showToast, initialTab = "profile" }) {
  const T = useT();
  const user = getUser();
  const initials = user?.fullName ? user.fullName.substring(0, 2).toUpperCase() : "SM";
  const [tab, setTab] = useState(initialTab);
  const [showPwd, setShowPwd] = useState(false);

  const [notifSettings, setNotifSettings] = useState({
    newBid: true, bidDeadline: true, groupUpdate: true,
    orderConfirm: true, orderDispute: true, systemUpdates: false,
    emailEnabled: true, smsEnabled: false,
  });
  const toggleNotif = (key) => setNotifSettings(s => ({ ...s, [key]: !s[key] }));

  const [gateways, setGateways] = useState({
    esewa: { connected: true, account: "98XXXXXXXX", label: "eSewa" },
    khalti: { connected: false, account: "", label: "Khalti" },
    connectips: { connected: true, account: "BNK-XXXXX", label: "ConnectIPS" },
  });
  const toggleGateway = (key) => setGateways(g => ({ ...g, [key]: { ...g[key], connected: !g[key].connected } }));

  const notifRows = [
    ["newBid", "New bid received", "Get notified when a supplier submits a bid on your request"],
    ["bidDeadline", "Bid deadline reminder", "24-hour reminder before your procurement request closes"],
    ["groupUpdate", "Group buying updates", "Updates when group buying pools you joined change status"],
    ["orderConfirm", "Order confirmations", "Notify when a supplier confirms your order"],
    ["orderDispute", "Dispute alerts", "Alerts when a dispute is raised on your orders"],
    ["systemUpdates", "Platform announcements", "Product updates and maintenance notices from SajiloNepal"],
  ];

  return (
    <div className="main-content">
      <div className="dash-header">
        <h1 className="dash-title">Settings</h1>
        <p className="dash-sub">Manage your profile, notifications, security, and payment preferences.</p>
      </div>

      <div className="tabs">
        {[["profile", "Profile"], ["notifications", "Notifications"], ["security", "Security"], ["payment", "Payment"]].map(([key, label]) => (
          <button key={key} className={`tab ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      {/* ── PROFILE ── */}
      {tab === "profile" && (
        <>
          <div className="settings-section">
            <div className="settings-section-title">Profile photo</div>
            <div className="settings-section-sub">This appears on your bids and purchase orders.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: T.brandPale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: T.brand, border: `2px solid ${T.border}` }}>{initials}</div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-outline btn-sm">Upload photo</button>
                <button className="btn btn-ghost btn-sm" style={{ color: T.danger }}>Remove</button>
              </div>
            </div>
          </div>
          <div className="settings-section">
            <div className="settings-section-title">Business information</div>
            <div className="settings-section-sub">Your verified business details shown to suppliers.</div>
            <div className="form-grid">
              <div className="form-row">
                <div className="form-group"><label className="form-label">Full name</label><input className="form-input" defaultValue={user?.fullName || ""} /></div>
                <div className="form-group"><label className="form-label">Business name</label><input className="form-input" defaultValue={user?.businessName || ""} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Email address</label><input className="form-input" type="email" defaultValue={user?.email || ""} /></div>
                <div className="form-group"><label className="form-label">Phone number</label><input className="form-input" defaultValue="" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">PAN number</label><input className="form-input" defaultValue="123456789" readOnly style={{ background: T.surfaceAlt }} /><div className="form-hint">PAN is verified and cannot be changed. Contact support if needed.</div></div>
                <div className="form-group"><label className="form-label">District</label>
                  <select className="form-input">
                    {["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Biratnagar", "Birgunj"].map(d => <option key={d} defaultValue={d === "Kathmandu"}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="btn btn-primary" onClick={() => showToast("Profile updated successfully.")}>Save changes</button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── NOTIFICATIONS ── */}
      {tab === "notifications" && (
        <>
          <div className="settings-section">
            <div className="settings-section-title">Delivery channels</div>
            <div className="settings-section-sub">Choose how you want to receive notifications.</div>
            {[["emailEnabled", "Email notifications", "Receive updates at sajin@enterprise.com"], ["smsEnabled", "SMS notifications", "Receive SMS to +977 9812345678"]].map(([key, label, desc]) => (
              <div className="settings-row" key={key}>
                <div className="settings-row-info">
                  <div className="settings-row-label">{label}</div>
                  <div className="settings-row-desc">{desc}</div>
                </div>
                <Toggle checked={notifSettings[key]} onChange={() => toggleNotif(key)} />
              </div>
            ))}
          </div>
          <div className="settings-section">
            <div className="settings-section-title">Notification types</div>
            <div className="settings-section-sub">Select which events trigger a notification.</div>
            {notifRows.map(([key, label, desc]) => (
              <div className="settings-row" key={key}>
                <div className="settings-row-info">
                  <div className="settings-row-label">{label}</div>
                  <div className="settings-row-desc">{desc}</div>
                </div>
                <Toggle checked={notifSettings[key]} onChange={() => toggleNotif(key)} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── SECURITY ── */}
      {tab === "security" && (
        <>
          <div className="settings-section">
            <div className="settings-section-title">Change password</div>
            <div className="settings-section-sub">Use a strong password of at least 8 characters.</div>
            <div className="form-grid" style={{ maxWidth: 440 }}>
              <div className="form-group">
                <label className="form-label">Current password</label>
                <div style={{ position: "relative" }}>
                  <input className="form-input" type={showPwd ? "text" : "password"} placeholder="Enter current password" style={{ paddingRight: 40 }} />
                  <button onClick={() => setShowPwd(s => !s)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: T.textMuted, display: "flex" }}>
                    {showPwd ? <Ic.eyeOff /> : <Ic.eye />}
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">New password</label>
                <input className="form-input" type="password" placeholder="Enter new password" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm new password</label>
                <input className="form-input" type="password" placeholder="Repeat new password" />
              </div>
              <div>
                <button className="btn btn-primary" onClick={() => showToast("Password updated successfully.")}>Update password</button>
              </div>
            </div>
          </div>
          <div className="settings-section">
            <div className="settings-section-title">Two-factor authentication</div>
            <div className="settings-section-sub">Add an extra layer of security to your account.</div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Authenticator app (TOTP)</div>
                <div className="settings-row-desc">Use an app like Google Authenticator or Authy</div>
              </div>
              <button className="btn btn-outline btn-sm">Set up</button>
            </div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">SMS verification</div>
                <div className="settings-row-desc">Receive a one-time code on +977 9812345678</div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => showToast("SMS verification enabled.")}>Enable</button>
            </div>
          </div>
          <div className="settings-section" style={{ borderColor: T.danger + "55" }}>
            <div className="settings-section-title" style={{ color: T.danger }}>Danger zone</div>
            <div className="settings-section-sub">These actions are permanent and cannot be undone.</div>
            <div className="settings-row">
              <div className="settings-row-info">
                <div className="settings-row-label">Delete account</div>
                <div className="settings-row-desc">Permanently delete your account and all data</div>
              </div>
              <button className="btn btn-danger btn-sm">Delete account</button>
            </div>
          </div>
        </>
      )}

      {/* ── PAYMENT ── */}
      {tab === "payment" && (
        <>
          <div className="settings-section">
            <div className="settings-section-title">Connected payment gateways</div>
            <div className="settings-section-sub">Payments are processed via NRB-licensed gateways. All transactions are escrow-protected.</div>
            {Object.entries(gateways).map(([key, gw]) => (
              <div className="gateway-card" key={key}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: T.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Ic.creditCard width="20" height="20" style={{ color: T.textMuted }} />
                  </div>
                  <div>
                    <div className="gateway-name">{gw.label}</div>
                    <div className="gateway-account">{gw.connected ? `Account: ${gw.account}` : "Not connected"}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {gw.connected && <span className="badge badge-verified">Connected</span>}
                  <button
                    className={`btn btn-sm ${gw.connected ? "btn-outline" : "btn-primary"}`}
                    onClick={() => { toggleGateway(key); showToast(gw.connected ? `${gw.label} disconnected.` : `${gw.label} connected successfully.`); }}
                  >
                    {gw.connected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="settings-section">
            <div className="settings-section-title">Escrow & payout settings</div>
            <div className="settings-section-sub">Configure how funds are held and released for your transactions.</div>
            {[["Auto-release on delivery", "Automatically release escrow when supplier marks delivery complete"], ["Require delivery confirmation", "Hold escrow until you manually confirm receipt of goods"]].map(([label, desc], i) => (
              <div className="settings-row" key={label}>
                <div className="settings-row-info">
                  <div className="settings-row-label">{label}</div>
                  <div className="settings-row-desc">{desc}</div>
                </div>
                <Toggle checked={i === 1} onChange={() => showToast("Escrow preference saved.")} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const T = useT();
  const features = [
    [Ic.search, "Competitive Bidding", "Post one request, receive multiple bids from verified suppliers with side-by-side comparison.", "linear-gradient(135deg,#1B4332,#2D6A4F)"],
    [Ic.users, "Group Buying", "Pool demand with other SMEs to unlock volume discounts unavailable to single buyers.", "linear-gradient(135deg,#6D28D9,#8B5CF6)"],
    [Ic.check, "Supplier Verification", "Every supplier is verified against Nepal PAN and business registration.", "linear-gradient(135deg,#0369A1,#0EA5E9)"],
    [Ic.star, "Local Payments", "Pay via eSewa, Khalti, or ConnectIPS — all NRB-licensed gateways your team already uses.", "linear-gradient(135deg,#B45309,#F59E0B)"],
    [Ic.list, "Digital Purchase Orders", "Auto-generated IRD-compliant digital POs for every confirmed transaction.", "linear-gradient(135deg,#0F766E,#14B8A6)"],
    [Ic.gavel, "Dispute Resolution", "Escrow-protected payments with a dedicated dispute team. Resolution within 5 business days.", "linear-gradient(135deg,#BE123C,#F43F5E)"],
  ];
  const doubled = [...features, ...features];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-tag">Built for Nepal SMEs</div>
            <h1 className="hero-title">Bulk procurement,<br /><span>done right.</span></h1>
            <p className="hero-sub">Post your procurement needs, receive competitive bids from verified suppliers, and save up to 20% through group buying.</p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")}>Post a request</button>
              <button className="btn btn-outline btn-lg" onClick={() => setPage("how")}>See how it works</button>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><div className="hero-stat-num">900K+</div><div className="hero-stat-label">SMEs in Nepal</div></div>
              <div className="hero-stat"><div className="hero-stat-num">18%</div><div className="hero-stat-label">Avg. savings</div></div>
              <div className="hero-stat"><div className="hero-stat-num">3 min</div><div className="hero-stat-label">To post a request</div></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-title">Live bids — Mustard Oil 500L</div>
            {[
              { id: 1, supplier: "Himalayan Traders Pvt. Ltd.", initials: "HT", bg: "#D8F3DC", color: "#1B4332", unitPrice: "NPR 185", delivery: "3 days", rating: 4.8, verified: true, best: true },
              { id: 2, supplier: "Kathmandu Wholesale Co.", initials: "KW", bg: "#DBEAFE", color: "#1E40AF", unitPrice: "NPR 191", delivery: "2 days", rating: 4.5, verified: true, best: false }
            ].map(b => (
              <div className="bid-card" key={b.id} style={b.best ? { border: `1px solid ${T.brand}`, background: T.brandPale } : {}}>
                <div className="bid-avatar" style={{ background: b.bg, color: b.color }}>{b.initials}</div>
                <div className="bid-info">
                  <div className="bid-name">{b.supplier}</div>
                  <div className="bid-meta">{b.delivery} delivery · {b.rating} stars{b.verified ? " · Verified" : ""}</div>
                </div>
                <div>
                  <div className="bid-price">{b.unitPrice}<span style={{ fontSize: 11, fontWeight: 400 }}>/L</span></div>
                  {b.best && <div style={{ fontSize: 11, color: T.brand, fontWeight: 500 }}>Best price</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Platform Features</div>
            <h2 className="section-title">Everything your business needs</h2>
            <p className="section-sub">Built for Nepal's SMEs — from verified suppliers to transparent bidding.</p>
          </div>
        </div>
        <div className="features-marquee-wrap">
          <div className="features-marquee-track">
            {doubled.map(([Icon, title, desc, bg], i) => (
              <div className="feature-card" key={i} style={{ background: bg }}>
                <div className="feature-icon-wrap"><Icon width="22" height="22" /></div>
                <div className="feature-title">{title}</div>
                <div className="feature-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-bg">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Process</div>
            <h2 className="section-title">From request to delivery in 4 steps</h2>
          </div>
          <div className="steps">
            {[["1", "Post your need", "Describe what you need, quantity, and delivery location. Takes under 3 minutes."], ["2", "Receive bids", "Verified suppliers respond with competitive quotes within 24 hours."], ["3", "Compare & confirm", "View bids side-by-side — price, delivery, rating — and pick your best match."], ["4", "Transact safely", "Pay via escrow. Money releases only when delivery is confirmed."]].map(([num, title, desc]) => (
              <div className="step" key={num}>
                <div className="step-num">{num}</div>
                <div className="step-title">{title}</div>
                <div className="step-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 600, marginBottom: 12, color: T.text }}>Ready to cut procurement costs?</h2>
          <p style={{ color: T.textMuted, fontSize: 16, marginBottom: 32 }}>Join hundreds of Nepal SMEs already saving on bulk purchases.</p>
          <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")}>Get started — it's free</button>
        </div>
      </section>
    </div>
  );
}

// ─── How It Works Page ───────────────────────────────────────────────────────
function HowPage({ setPage }) {
  const T = useT();
  const steps = [
    { num: "1", title: "Create your account", desc: "Register your business with PAN verification. Buyers and suppliers have separate onboarding flows — takes under 2 minutes.", Icon: Ic.user },
    { num: "2", title: "Post a procurement request", desc: "Describe what you need — product, quantity, quality specs, and delivery location. Verified suppliers in your category are notified instantly.", Icon: Ic.list },
    { num: "3", title: "Receive and compare bids", desc: "Suppliers respond with their best price, delivery timeline, and terms. Compare side-by-side — we automatically highlight the best price.", Icon: Ic.gavel },
    { num: "4", title: "Transact safely", desc: "Pay via eSewa, Khalti, or ConnectIPS. Your payment is held in escrow and released only when you confirm delivery of goods.", Icon: Ic.check },
  ];
  const forBuyers = [
    ["Post unlimited requests", "No listing fees — pay only a small commission on successful transactions"],
    ["Group buying access", "Pool orders with other SMEs for volume discounts up to 20%"],
    ["Verified suppliers only", "All suppliers are screened against Nepal PAN and business registration"],
    ["Digital purchase orders", "Auto-generated IRD-compliant POs for every confirmed transaction"],
    ["Escrow protection", "Money never goes to supplier until you confirm receipt of goods"],
    ["Dispute resolution", "Dedicated team resolves disputes within 5 business days"],
  ];
  const forSuppliers = [
    ["Find qualified buyers", "Buyers post verified business requests — no wasted bids"],
    ["Bid on your terms", "Set your price, delivery timeline, and terms — no pressure"],
    ["Win group orders", "Larger pooled orders mean better economies of scale for you"],
    ["Fast payment", "Escrow releases within 24h of buyer delivery confirmation"],
    ["Build your reputation", "Reviews and ratings help you win more business over time"],
    ["Zero listing fees", "Pay only a small commission on transactions you win"],
  ];

  return (
    <div className="page">
      <section style={{ background: `linear-gradient(155deg, ${T.surface} 0%, ${T.brandPale} 100%)`, borderBottom: `1px solid ${T.border}`, padding: "64px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="hero-tag" style={{ display: "inline-flex", marginBottom: 16 }}>How SajiloNepal Works</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600, color: T.text, lineHeight: 1.2, marginBottom: 16 }}>
            From request to delivery,<br /><span style={{ color: T.brand }}>in 4 steps.</span>
          </h1>
          <p style={{ fontSize: 16, color: T.textMuted, maxWidth: 520, margin: "0 auto 32px" }}>
            SajiloNepal connects Nepal SMEs with verified suppliers through a transparent, competitive bidding process.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")}>Get started free</button>
            <button className="btn btn-outline btn-lg" onClick={() => setPage("home")}>Back to home</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">The Process</div>
            <h2 className="section-title">Simple, transparent, fast</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {steps.map(({ num, title, desc, Icon }) => (
              <div key={num} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 28, display: "flex", gap: 20 }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: T.brandPale, display: "flex", alignItems: "center", justifyContent: "center", color: T.brand }}>
                    <Icon width="22" height="22" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: T.brand, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Step {num}</div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: T.text, marginBottom: 8 }}>{title}</div>
                  <div style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.65 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-bg">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">What You Get</div>
            <h2 className="section-title">Built for both sides</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: T.brandPale, display: "flex", alignItems: "center", justifyContent: "center", color: T.brand }}><Ic.box width="18" height="18" /></div>
                <div style={{ fontSize: 17, fontWeight: 600, color: T.text }}>For Buyers</div>
              </div>
              {forBuyers.map(([title, desc]) => (
                <div key={title} style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
                  <span style={{ color: T.brand, display: "flex", marginTop: 2, flexShrink: 0 }}><Ic.check /></span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: T.text }}>{title}</div>
                    <div style={{ fontSize: 13, color: T.textMuted }}>{desc}</div>
                  </div>
                </div>
              ))}
              <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setPage("auth")}>Join as Buyer</button>
            </div>
            <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: "#F3E8FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#7C3AED" }}><Ic.send width="18" height="18" /></div>
                <div style={{ fontSize: 17, fontWeight: 600, color: T.text }}>For Suppliers</div>
              </div>
              {forSuppliers.map(([title, desc]) => (
                <div key={title} style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
                  <span style={{ color: "#7C3AED", display: "flex", marginTop: 2, flexShrink: 0 }}><Ic.check /></span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: T.text }}>{title}</div>
                    <div style={{ fontSize: 13, color: T.textMuted }}>{desc}</div>
                  </div>
                </div>
              ))}
              <button className="btn btn-accent" style={{ marginTop: 8 }} onClick={() => setPage("auth")}>Join as Supplier</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">FAQ</div>
            <h2 className="section-title">Common questions</h2>
          </div>
          <div style={{ maxWidth: 680, margin: "0 auto", display: "grid", gap: 14 }}>
            {[
              ["Is SajiloNepal free to use?", "Free to register and post requests. A small platform commission (2–3%) applies on successful transactions only."],
              ["How are suppliers verified?", "Every supplier is verified against the Nepal PAN database and business registration records before they can place bids."],
              ["How does escrow work?", "When you accept a bid, payment goes into escrow — held securely by SajiloNepal. It releases to the supplier only after you confirm receipt of goods."],
              ["What if there is a dispute?", "Raise a dispute within 48h of delivery. Our team investigates and resolves within 5 business days. Funds stay in escrow until resolution."],
              ["Can I cancel a request?", "Yes, until a bid has been accepted. After acceptance, cancellation may incur a small fee if the supplier has already begun fulfillment."],
            ].map(([q, a]) => (
              <div key={q} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: T.text, marginBottom: 8 }}>{q}</div>
                <div style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.65 }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-bg">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 600, marginBottom: 12, color: T.text }}>Ready to start saving?</h2>
          <p style={{ color: T.textMuted, fontSize: 16, marginBottom: 32 }}>Join hundreds of Nepal SMEs already using SajiloNepal.</p>
          <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")}>Create free account</button>
        </div>
      </section>
    </div>
  );
}

// ─── Orders Page ──────────────────────────────────────────────────────────────
function OrdersPage({ setPage, userType }) {
  const T = useT();
  return (
    <div className="main-content">
      <div className="dash-header">
        <h1 className="dash-title">Orders</h1>
        <p className="dash-sub">{userType === "buyer" ? "Your confirmed purchase orders." : "Orders assigned to you as a supplier."}</p>
      </div>
      <div className="empty">
        <div className="empty-icon"><Ic.box width="48" height="48" /></div>
        <div className="empty-title">No orders yet</div>
        <div className="empty-sub">
          {userType === "buyer"
            ? "Once you accept a bid on a procurement request, your order will appear here."
            : "Orders will appear here once a buyer accepts one of your bids."}
        </div>
        {userType === "buyer"
          ? <button className="btn btn-primary" onClick={() => setPage("requests")}>View my requests</button>
          : <button className="btn btn-primary" onClick={() => setPage("requests")}>Browse open requests</button>
        }
      </div>
    </div>
  );
}

// ─── Auth Page ────────────────────────────────────────────────────────────────
function AuthPage({ setPage, setLoggedIn, setUserType }) {
  const T = useT();
  const [tab, setTab] = useState("buyer");
  const [mode, setMode] = useState("signin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "", password: "", fullName: "", businessName: "", pan: "", phone: "", address: "", postalCode: ""
  });

  const handleChange = (e) => setFormData(d => ({ ...d, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const url = mode === "signin" ? "http://localhost:4000/api/auth/login" : "http://localhost:4000/api/auth/register";
      const payload = { ...formData, role: tab };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      localStorage.setItem("sajilonepal_token", data.token);
      localStorage.setItem("sajilonepal_user", JSON.stringify(data.user));

      setUserType(data.user.role);
      setLoggedIn(true);
      setPage("dash");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div style={{ marginBottom: 40 }}><SajiloLogo onClick={() => setPage("home")} /></div>
        <h2 className="auth-left-title">Nepal's trusted B2B procurement marketplace</h2>
        <p className="auth-left-sub">Post bulk needs, get competitive bids, buy together with other SMEs. Transparent, verified, and built for Nepal.</p>
        {["Supplier verification via Nepal PAN", "eSewa, Khalti, ConnectIPS payments", "Group buying for better prices", "Escrow-protected transactions"].map(text => (
          <div key={text} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
            <span style={{ color: "#74C69D", display: "flex" }}><Ic.check /></span>
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.82)" }}>{text}</span>
          </div>
        ))}
      </div>
      <div className="auth-right">
        <div className="auth-form">
          <h1 className="auth-title">{mode === "signin" ? "Welcome back" : "Create account"}</h1>
          <p className="auth-sub">{mode === "signin" ? "Sign in to your SajiloNepal account" : "Start procuring smarter today"}</p>
          <div className="auth-tabs">
            <button className={`auth-tab ${tab === "buyer" ? "active" : ""}`} onClick={() => setTab("buyer")}>SME Buyer</button>
            <button className={`auth-tab ${tab === "supplier" ? "active" : ""}`} onClick={() => setTab("supplier")}>Supplier</button>
          </div>

          {error && <div style={{ background: T.danger + "22", color: T.danger, padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13 }}>{error}</div>}

          <div className="form-grid">
            {mode === "signup" && <>
              <div className="form-group"><label className="form-label">Full name <span>*</span></label><input name="fullName" value={formData.fullName} onChange={handleChange} className="form-input" placeholder="e.g. Ram Bahadur" /></div>
              <div className="form-group"><label className="form-label">Business name <span>*</span></label><input name="businessName" value={formData.businessName} onChange={handleChange} className="form-input" placeholder="e.g. Himalayan Restaurant Pvt. Ltd." /></div>
              <div className="form-group"><label className="form-label">Address <span>*</span></label><input name="address" value={formData.address} onChange={handleChange} className="form-input" placeholder="e.g. Thamel, Kathmandu" /></div>
            </>}
            {mode === "signup" && tab === "supplier" && <>
              <div className="form-group"><label className="form-label">PAN number <span>*</span></label><input name="pan" value={formData.pan} onChange={handleChange} className="form-input" placeholder="9-digit PAN" /></div>
            </>}
            {mode === "signup" && tab === "buyer" && <>
              <div className="form-group"><label className="form-label">Postal Code <span>*</span></label><input name="postalCode" value={formData.postalCode} onChange={handleChange} className="form-input" placeholder="e.g. 44600" /></div>
            </>}
            <div className="form-group"><label className="form-label">Email address <span>*</span></label><input name="email" value={formData.email} onChange={handleChange} className="form-input" type="email" placeholder="you@business.com" /></div>
            <div className="form-group"><label className="form-label">Password <span>*</span></label><input name="password" value={formData.password} onChange={handleChange} className="form-input" type="password" placeholder="••••••••" /></div>
            {mode === "signup" && <div className="form-group"><label className="form-label">Mobile number <span>*</span></label><input name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="+977 98XXXXXXXX" /></div>}
            <button className="btn btn-primary" disabled={loading} style={{ width: "100%", justifyContent: "center", padding: 12, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit}>
              {loading ? "Please wait..." : (mode === "signin" ? "Sign in" : "Create account")}
            </button>
          </div>
          <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: T.textMuted }}>
            {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
            <button style={{ color: T.brand, fontWeight: 500, background: "none", border: "none", cursor: "pointer" }} onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Buyer Dashboard ──────────────────────────────────────────────────────────
function BuyerDash({ setPage, setSelectedRequest }) {
  const T = useT();
  const user = getUser();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:4000/api/requests?buyer_id=${user.id}`)
      .then(r => r.json())
      .then(d => setRequests(Array.isArray(d) ? d : []))
      .catch(console.error);
  }, [user.id]);

  return (
    <div className="main-content">
      <div className="dash-header">
        <h1 className="dash-title">Good morning, {user.full_name || user.business_name || 'Buyer'}</h1>
        <p className="dash-sub">Here's your procurement overview for today.</p>
      </div>
      <div className="metrics">
        {[["Active Requests", requests.filter(r => r.status === "active").length.toString(), "+0 this week"], ["Total Requests", requests.length.toString(), "Across all time"], ["Orders Placed", "0", "This month"], ["Total Saved", "NPR 0", "vs. market price"]].map(([label, val, change]) => (
          <div className="metric" key={label}><div className="metric-label">{label}</div><div className="metric-val">{val}</div><div className="metric-change">{change}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="card-header">
          <span className="card-title">Active procurement requests</span>
          <button className="btn btn-primary btn-sm" onClick={() => setPage("newreq")}>+ New request</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Quantity</th><th>Category</th><th>Deadline</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {requests.slice(0, 5).map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500 }}>{r.product}</td>
                  <td>{r.qty} {r.unit}</td>
                  <td><span className="pill pill-blue" style={{ fontSize: 11 }}>{r.category}</span></td>
                  <td style={{ color: T.textMuted }}>{new Date(r.deadline).toLocaleDateString()}</td>
                  <td>{r.status === "group" ? <span className="badge badge-group">Group</span> : <span className="badge badge-active">Active</span>}</td>
                  <td><button className="btn btn-outline btn-sm" onClick={() => { setSelectedRequest(r); setPage("bids"); }}>View bids</button></td>
                </tr>
              ))}
              {requests.length === 0 && <tr><td colSpan="6" style={{ textAlign: "center", padding: 20 }}>No active requests</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card">
          <div className="card-header"><span className="card-title">Group buying opportunities</span></div>
          <div style={{ padding: 20, textAlign: "center", color: T.textMuted }}>No group buying opportunities at the moment.</div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Payment summary</span></div>
          {[["In Escrow", "NPR 0"], ["Confirmed", "NPR 0"], ["Pending", "NPR 0"]].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${T.border}` }}>
              <span style={{ fontSize: 14, color: T.textMuted }}>{label}</span>
              <span style={{ fontWeight: 600, fontSize: 15, color: T.text }}>{val}</span>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8 }}>Connected gateways</div>
            <div style={{ display: "flex", gap: 8 }}>{["eSewa", "Khalti", "ConnectIPS"].map(g => <span key={g} className="pill pill-green" style={{ fontSize: 12 }}>{g}</span>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Requests Page ────────────────────────────────────────────────────────────
function RequestsPage({ setPage, setSelectedRequest }) {
  const T = useT();
  const [activeTab, setActiveTab] = useState("all");
  const [requests, setRequests] = useState([]);
  const user = getUser();

  useEffect(() => {
    let url = "http://localhost:4000/api/requests";
    if (user.role === "buyer") url += `?buyer_id=${user.id}`;
    fetch(url)
      .then(r => r.json())
      .then(d => setRequests(Array.isArray(d) ? d : []))
      .catch(console.error);
  }, []);

  return (
    <div className="main-content">
      <div className="dash-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div><h1 className="dash-title">Procurement Requests</h1><p className="dash-sub">Manage your active and past requests.</p></div>
        {user.role === "buyer" && <button className="btn btn-primary" onClick={() => setPage("newreq")}>+ New Request</button>}
      </div>
      <div className="tabs">
        {["all", "active", "group", "closed"].map(t => <button key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
      </div>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Qty</th><th>Category</th><th>Location</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {requests.filter(r => activeTab === "all" || r.status === activeTab).map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500 }}>{r.product}</td><td>{r.qty} {r.unit}</td>
                  <td><span className="pill pill-blue" style={{ fontSize: 11 }}>{r.category}</span></td>
                  <td style={{ color: T.textMuted }}>{r.location}</td>
                  <td style={{ color: T.textMuted }}>{new Date(r.deadline).toLocaleDateString()}</td>
                  <td>{r.status === "group" ? <span className="badge badge-group">Group</span> : <span className="badge badge-active">Active</span>}</td>
                  <td style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => { setSelectedRequest(r); setPage(user.role === "buyer" ? "bids" : "submit_bid"); }}>
                      {user.role === "buyer" ? "View bids" : "Submit bid"}
                    </button>
                  </td>
                </tr>
              ))}
              {requests.length === 0 && <tr><td colSpan="7" style={{ textAlign: "center", padding: 20 }}>No requests found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── New Request ──────────────────────────────────────────────────────────────
function NewRequestPage({ setPage, showToast }) {
  const T = useT();
  const user = getUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ product: "", category: "", qty: "", unit: "", specs: "", location: "", deadline: "", address: "" });
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, buyerId: user.id })
      });
      if (!res.ok) throw new Error("Failed to post request");
      showToast("Procurement request posted! Suppliers will be notified.");
      setPage("requests");
    } catch (e) {
      showToast(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 24 }} onClick={() => setPage("requests")}>← Back</button>
      <div className="dash-header"><h1 className="dash-title">New Procurement Request</h1><p className="dash-sub">Fill in the details — verified suppliers in your category will be notified.</p></div>
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {[1, 2, 3].map(s => (<div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: step >= s ? T.brand : T.surfaceAlt, color: step >= s ? "white" : T.textMuted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500 }}>{s}</div>
          <span style={{ fontSize: 13, color: step === s ? T.text : T.textMuted }}>{["Product Details", "Delivery Info", "Review & Post"][s - 1]}</span>
          {s < 3 && <span style={{ color: T.border, marginLeft: 4 }}>—</span>}
        </div>))}
      </div>
      <div className="card">
        {step === 1 && (<div className="form-grid">
          <div className="form-row">
            <div className="form-group"><label className="form-label">Product name <span>*</span></label><input value={formData.product} onChange={e => setFormData(d => ({ ...d, product: e.target.value }))} className="form-input" placeholder="e.g. Mustard Oil, Steel Rebar" /></div>
            <div className="form-group"><label className="form-label">Category <span>*</span></label><select value={formData.category} onChange={e => setFormData(d => ({ ...d, category: e.target.value }))} className="form-input"><option value="">Select category</option>{CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Quantity <span>*</span></label><input type="number" value={formData.qty} onChange={e => setFormData(d => ({ ...d, qty: e.target.value }))} className="form-input" placeholder="e.g. 500" /></div>
            <div className="form-group"><label className="form-label">Unit <span>*</span></label><select value={formData.unit} onChange={e => setFormData(d => ({ ...d, unit: e.target.value }))} className="form-input"><option value="">Select unit</option>{["Kg", "Litres", "Units", "Metres", "Tonnes", "Reams", "Boxes"].map(u => <option key={u} value={u}>{u}</option>)}</select></div>
          </div>
          <div className="form-group"><label className="form-label">Specifications</label><textarea value={formData.specs} onChange={e => setFormData(d => ({ ...d, specs: e.target.value }))} className="form-input" placeholder="Quality, brand preferences, or specific requirements..." /></div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><button className="btn btn-primary" onClick={() => { if (!formData.product || !formData.category || !formData.qty) { showToast("Please fill all required fields"); return; } setStep(2); }}>Continue</button></div>
        </div>)}
        {step === 2 && (<div className="form-grid">
          <div className="form-row">
            <div className="form-group"><label className="form-label">Delivery location <span>*</span></label><select value={formData.location} onChange={e => setFormData(d => ({ ...d, location: e.target.value }))} className="form-input"><option value="">Select district</option>{["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Biratnagar"].map(d => <option key={d} value={d}>{d}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Delivery deadline <span>*</span></label><input type="date" value={formData.deadline} onChange={e => setFormData(d => ({ ...d, deadline: e.target.value }))} className="form-input" /></div>
          </div>
          <div className="form-group"><label className="form-label">Delivery address</label><input value={formData.address} onChange={e => setFormData(d => ({ ...d, address: e.target.value }))} className="form-input" placeholder="Street, ward, or landmark" /></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}><button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button><button className="btn btn-primary" onClick={() => { if (!formData.location || !formData.deadline) { showToast("Please fill all required fields"); return; } setStep(3); }}>Review</button></div>
        </div>)}
        {step === 3 && (<div>
          <div style={{ background: T.surfaceAlt, borderRadius: 10, padding: 20, marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>Request Summary</div>
            {[["Product", formData.product], ["Category", formData.category], ["Quantity", `${formData.qty} ${formData.unit}`], ["Location", formData.location], ["Deadline", formData.deadline]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${T.border}` }}>
                <span style={{ fontSize: 14, color: T.textMuted }}>{k}</span><span style={{ fontSize: 14, fontWeight: 500, color: T.text }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 13, color: T.textMuted, marginBottom: 20 }}>Once posted, all verified suppliers in {formData.category || "your category"} and {formData.location || "your location"} zone will be notified. Expect first bids within 2–6 hours.</div>
          <div style={{ display: "flex", justifyContent: "space-between" }}><button className="btn btn-outline" onClick={() => setStep(2)}>← Back</button><button className="btn btn-accent btn-lg" disabled={loading} onClick={handlePost}>{loading ? "Posting..." : "Post Request"}</button></div>
        </div>)}
      </div>
    </div>
  );
}

// ─── Bids Page ────────────────────────────────────────────────────────────────
function BidsPage({ showToast, request, setPage }) {
  const T = useT();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!request) return;
    fetch(`http://localhost:4000/api/bids/request/${request.id}`)
      .then(r => r.json())
      .then(d => { setBids(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(console.error);
  }, [request]);

  const handleSelect = async (id) => {
    try {
      const res = await fetch(`http://localhost:4000/api/bids/${id}/accept`, { method: "PATCH" });
      if (!res.ok) throw new Error("Failed to accept bid");
      showToast("Bid accepted! Digital purchase order generated.");
      setBids(b => b.map(x => x.id === id ? { ...x, accepted: true } : x));
    } catch (e) {
      showToast(e.message);
    }
  };

  if (!request) return <div className="main-content">No request selected <button onClick={() => setPage("requests")}>Back</button></div>;

  return (
    <div className="main-content">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 24 }} onClick={() => setPage("requests")}>← Back</button>
      <div className="dash-header"><h1 className="dash-title">Bids — {request.product} {request.qty}</h1><p className="dash-sub">{bids.length} suppliers responded · Deadline: {new Date(request.deadline).toLocaleDateString()} · {request.location}</p></div>
      {bids.length > 0 && (
        <div style={{ background: T.brandPale, border: `1px solid ${T.brand}33`, borderRadius: 10, padding: 16, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontSize: 14, fontWeight: 500, color: T.brand }}>Best price: {bids[0].currency} {bids[0].unit_price} from {bids[0].supplier_name}</div></div>
          <span className="badge badge-verified">Verified Supplier</span>
        </div>
      )}
      <div className="bids-grid">
        {loading ? <p>Loading bids...</p> : bids.length === 0 ? <p>No bids received yet.</p> : bids.map(b => (
          <div className={`bid-row ${b.best ? "best" : ""}`} key={b.id}>
            <div className="bid-row-left">
              <div className="supplier-avatar" style={{ background: T.surfaceAlt, color: T.text }}>{b.supplier_name.substring(0, 2).toUpperCase()}</div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span className="supplier-name">{b.supplier_name}</span>
                  {b.best && <span className="badge badge-active">Best Price</span>}
                </div>
                <div className="supplier-meta">
                  <span className="stars">★★★★☆</span>
                  <span>4.5 (12 reviews)</span>
                  <span>·</span><span>Delivery in {b.delivery_days} days</span>
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: T.textMuted }}>Unit price: <strong style={{ color: T.text }}>{b.currency} {b.unit_price}</strong> · Total: <strong style={{ color: T.text }}>{b.currency} {b.total_price}</strong></div>
              </div>
            </div>
            <div className="bid-right">
              <div className="bid-price-main">{b.unit_price}</div>
              <div className="bid-price-unit">{b.currency}</div>
              <div className="bid-delivery">{b.delivery_days} days delivery</div>
              {b.accepted ? <span className="pill pill-green">Accepted</span> : <button className="btn btn-primary btn-sm" onClick={() => handleSelect(b.id)}>Accept bid</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Submit Bid Page ─────────────────────────────────────────────────────────
function SubmitBidPage({ showToast, request, setPage }) {
  const T = useT();
  const user = getUser();
  const [formData, setFormData] = useState({ unitPrice: "", deliveryDays: "", notes: "" });
  const [loading, setLoading] = useState(false);

  if (!request) return <div className="main-content">No request selected <button onClick={() => setPage("dash")}>Back</button></div>;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const total = parseFloat(formData.unitPrice) * parseFloat(request.qty);
      const res = await fetch("http://localhost:4000/api/bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: request.id, supplierId: user.id,
          unitPrice: parseFloat(formData.unitPrice), totalPrice: total,
          deliveryDays: parseInt(formData.deliveryDays), notes: formData.notes
        })
      });
      if (!res.ok) throw new Error("Failed to submit bid");
      showToast("Bid submitted successfully!");
      setPage("dash");
    } catch (e) {
      showToast(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 24 }} onClick={() => setPage("dash")}>← Back</button>
      <div className="dash-header"><h1 className="dash-title">Submit Bid for {request.product}</h1><p className="dash-sub">Quantity: {request.qty} {request.unit} · Location: {request.location}</p></div>
      <div className="card">
        <div className="form-grid">
          <div className="form-row">
            <div className="form-group"><label className="form-label">Unit Price (NPR) <span>*</span></label><input className="form-input" type="number" value={formData.unitPrice} onChange={e => setFormData(d => ({ ...d, unitPrice: e.target.value }))} placeholder="e.g. 185" /></div>
            <div className="form-group"><label className="form-label">Delivery Days <span>*</span></label><input className="form-input" type="number" value={formData.deliveryDays} onChange={e => setFormData(d => ({ ...d, deliveryDays: e.target.value }))} placeholder="e.g. 3" /></div>
          </div>
          <div className="form-group"><label className="form-label">Notes</label><textarea className="form-input" value={formData.notes} onChange={e => setFormData(d => ({ ...d, notes: e.target.value }))} placeholder="Any specific terms..." /></div>
          <button className="btn btn-primary" disabled={loading} onClick={handleSubmit}>{loading ? "Submitting..." : "Submit Bid"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── Group Page ───────────────────────────────────────────────────────────────
function GroupPage({ showToast }) {
  const T = useT();
  return (
    <div className="main-content">
      <div className="dash-header"><h1 className="dash-title">Group Buying</h1><p className="dash-sub">Pool demand with other SMEs to unlock volume discounts.</p></div>
      <div style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 12, padding: 18, marginBottom: 28, display: "flex", gap: 14 }}>
        <span style={{ color: T.textMuted, display: "flex", paddingTop: 2 }}><Ic.info width="18" height="18" /></span>
        <div><div style={{ fontSize: 14, fontWeight: 500, color: T.text, marginBottom: 4 }}>How group buying works</div><div style={{ fontSize: 13, color: T.textMuted }}>When multiple SMEs need the same product, SajiloNepal combines their requests into a single larger order. Savings are distributed proportionally to each participant.</div></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
        {[
          { id: 1, product: "Basmati Rice", totalQty: "1800", targetQty: "2000", buyers: 3, deadline: "Apr 29, 2026", saving: "12%", category: "Food & Beverage" },
          { id: 2, product: "Construction Sand", totalQty: "25", targetQty: "30", buyers: 2, deadline: "May 2, 2026", saving: "9%", category: "Construction" }
        ].map(g => {
          const pct = Math.round((parseInt(g.totalQty) / parseInt(g.targetQty)) * 100);
          return (
            <div className="group-card" key={g.id}>
              <div className="group-header">
                <div className="group-icon"><Ic.box width="20" height="20" /></div>
                <div><div className="group-title">{g.product}</div><div className="group-product">{g.category} · {g.buyers} buyers joined</div></div>
                <span className="badge badge-group" style={{ marginLeft: "auto" }}>Save {g.saving}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: T.textMuted, marginBottom: 6 }}><span>Current: {g.totalQty}</span><span>Target: {g.targetQty}</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
              <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 16 }}>{pct}% of target · Closes {g.deadline}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex" }}>{["R", "S", "M"].slice(0, g.buyers).map((l, i) => <div key={i} className="buyer-dot">{l}</div>)}<div className="buyer-dot" style={{ background: T.surfaceAlt, color: T.textMuted }}>+</div></div>
                <button className="btn btn-accent btn-sm" onClick={() => showToast(`Joined group buy for ${g.product}!`)}>Join this group</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Supplier Dashboard ───────────────────────────────────────────────────────
function SupplierDash({ setPage, setSelectedRequest }) {
  const T = useT();
  const [requests, setRequests] = useState([]);
  const user = getUser();

  useEffect(() => {
    fetch("http://localhost:4000/api/requests")
      .then(r => r.json())
      .then(d => setRequests(Array.isArray(d) ? d : []))
      .catch(console.error);
  }, []);

  return (
    <div className="main-content">
      <div className="dash-header"><h1 className="dash-title">Supplier Dashboard</h1><p className="dash-sub">Active requests matching your product lines and delivery zones.</p></div>
      <div className="metrics">
        {[["Open Requests", requests.filter(r => r.status === "active").length.toString(), "In your category"], ["Bids Submitted", "0", "This week"], ["Won Orders", "0", "This month"], ["Revenue", "NPR 0", "This month"]].map(([label, val, change]) => (
          <div className="metric" key={label}><div className="metric-label">{label}</div><div className="metric-val">{val}</div><div className="metric-change">{change}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">New requests in your categories</span></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Qty</th><th>Location</th><th>Deadline</th><th>Buyers</th><th>Action</th></tr></thead>
            <tbody>{requests.map(r => (
              <tr key={r.id}><td style={{ fontWeight: 500 }}>{r.product}</td><td>{r.qty} {r.unit}</td><td>{r.location}</td><td style={{ color: T.textMuted }}>{new Date(r.deadline).toLocaleDateString()}</td>
                <td>{r.status === "group" ? <span className="badge badge-group">Group</span> : "1 buyer"}</td>
                <td><button className="btn btn-primary btn-sm" onClick={() => { setSelectedRequest(r); setPage("submit_bid"); }}>Submit bid</button></td>
              </tr>
            ))}
              {requests.length === 0 && <tr><td colSpan="6" style={{ textAlign: "center", padding: 20 }}>No open requests</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ComingSoon({ title }) {
  const T = useT();
  return (<div className="main-content"><div className="empty"><div className="empty-icon"><Ic.settings width="40" height="40" /></div><div className="empty-title">{title}</div><div className="empty-sub">This section is under construction.</div></div></div>);
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [loggedIn, setLoggedIn] = useState(false);
  const [userType, setUserType] = useState("buyer");
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifs, setNotifs] = useState([]);
  const [settingsInitTab, setSettingsInitTab] = useState("profile");
  const [selectedRequest, setSelectedRequest] = useState(null);

  const T = darkMode ? darkT : lightT;
  const showToast = (msg) => setToast(msg);

  const handleLogout = () => { setLoggedIn(false); navigate("/"); showToast("Signed out successfully."); };
  const onSecurityNav = () => { setSettingsInitTab("security"); navigate("/settings"); };
  const onSettingsNav = () => { setSettingsInitTab("profile"); navigate("/settings"); };

  const pathToPage = {
    '/': 'home',
    '/how': 'how',
    '/auth': 'auth',
    '/dashboard': 'dash',
    '/requests': 'requests',
    '/requests/new': 'newreq',
    '/submit-bid': 'submit_bid',
    '/bids': 'bids',
    '/group': 'group',
    '/orders': 'orders',
    '/settings': 'settings'
  };

  const page = pathToPage[location.pathname] || 'home';
  const setPage = (p) => {
    const pageToPath = Object.fromEntries(Object.entries(pathToPage).map(([k, v]) => [v, k]));
    navigate(pageToPath[p] || '/');
  };

  return (
    <ThemeCtx.Provider value={T}>
      <style>{buildCss(T)}</style>
      <div className="app">
        {page !== "auth" && (
          <Nav
            page={page} setPage={setPage} userType={userType}
            loggedIn={loggedIn} darkMode={darkMode}
            toggleDark={() => setDarkMode(d => !d)}
            onLogout={handleLogout}
            notifs={notifs} setNotifs={setNotifs}
            onSecurityNav={onSecurityNav}
          />
        )}

        {!loggedIn ? (
          <Routes>
            <Route path="/auth" element={<AuthPage setPage={setPage} setLoggedIn={setLoggedIn} setUserType={setUserType} />} />
            <Route path="/how" element={<HowPage setPage={setPage} />} />
            <Route path="/" element={<HomePage setPage={setPage} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        ) : (
          <div className="dash-layout">
            <Sidebar
              page={page} setPage={setPage} userType={userType}
              sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
              onSettingsNav={onSettingsNav}
            />
            <Routes>
              <Route path="/dashboard" element={userType === "buyer" ? <BuyerDash setPage={setPage} setSelectedRequest={setSelectedRequest} /> : <SupplierDash setPage={setPage} setSelectedRequest={setSelectedRequest} />} />
              <Route path="/requests" element={<RequestsPage setPage={setPage} setSelectedRequest={setSelectedRequest} />} />
              <Route path="/requests/new" element={<NewRequestPage setPage={setPage} showToast={showToast} />} />
              <Route path="/submit-bid" element={<SubmitBidPage setPage={setPage} showToast={showToast} request={selectedRequest} />} />
              <Route path="/bids" element={<BidsPage showToast={showToast} request={selectedRequest} setPage={setPage} />} />
              <Route path="/group" element={<GroupPage showToast={showToast} />} />
              <Route path="/orders" element={<OrdersPage setPage={setPage} userType={userType} />} />
              <Route path="/how" element={<HowPage setPage={setPage} />} />
              <Route path="/settings" element={<SettingsPage showToast={showToast} initialTab={settingsInitTab} />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        )}
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </div>
    </ThemeCtx.Provider>
  );
}
