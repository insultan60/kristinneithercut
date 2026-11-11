type P = { className?: string };
const base = (d: React.ReactNode, { className = "h-5 w-5" }: P, sw = 1.5) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {d}
  </svg>
);
export const IconArrow = (p: P) => base(<path d="M5 12h14M13 6l6 6-6 6" />, p);
export const IconArrowUR = (p: P) => base(<path d="M7 17 17 7M8 7h9v9" />, p);
export const IconHeart = (p: P) => base(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />, p);
export const IconPhone = (p: P) => base(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />, p);
export const IconMail = (p: P) => base(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>, p);
export const IconPin = (p: P) => base(<><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></>, p);
export const IconCalendar = (p: P) => base(<><rect x="3.5" y="5" width="17" height="15.5" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>, p, 1.3);
export const IconUsers = (p: P) => base(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M15 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4.5-6.2" /></>, p, 1.3);
export const IconKey = (p: P) => base(<><circle cx="7.5" cy="15.5" r="4.5" /><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2" /></>, p, 1.3);
export const IconStar = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9Z" />
  </svg>
);
export const IconBed = (p: P) => base(<><path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3H10v8M3 14h18M3 18h18" /><circle cx="6.5" cy="11" r="1.5" /></>, p);
export const IconBath = (p: P) => base(<><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></>, p);
export const IconRuler = (p: P) => base(<><path d="m3 17 14-14 4 4L7 21l-4-4ZM7 13l2 2M10 10l2 2M13 7l2 2" /></>, p);
export const IconHome = (p: P) => base(<><path d="M3 11 12 4l9 7M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>, p);
export const IconTag = (p: P) => base(<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1.5" /></>, p);
export const IconMap = (p: P) => base(<><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6ZM9 4v14M15 6v14" /></>, p);
export const IconSpark = (p: P) => base(<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />, p);
