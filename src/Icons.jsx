/* Small line icons, drawn on a 24px grid. Always decorative: the text beside them carries the meaning. */
const PATHS = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  download: 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
  check: 'M5 12.5 10 17l9-10',
  civic: 'M3 9 12 4l9 5M5 10v8m5-8v8m4-8v8m5-8v8M3 20h18',
  road: 'M8 4 4 20m12-16 4 16M12 5v2m0 4v2m0 4v2',
  leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-14 14m-1 1 9-9',
  build: 'M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4m-4 4h4m-4 4h4',
  train: 'M7 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M5 11h14M8 21l2-4m6 4-2-4M9 14h.01M15 14h.01',
  calendar: 'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M4 10h16M8 3v4m8-4v4',
  mail: 'M4 6h16v12H4zm0 1 8 6 8-6',
  pin: 'M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21m0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  chat: 'M4 20l1.3-4A8 8 0 1 1 8 18.7zM9 9.5c0 3 2.5 5.5 5.5 5.5',
};

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

/* The wordmark's arch: the frame used across the page. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 36" width="30" height="34" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <path d="M2 35V16a14 14 0 0 1 28 0v19" />
      <path d="M9 35V17a7 7 0 0 1 14 0v18" />
      <path d="M16 35V19" />
    </svg>
  );
}
