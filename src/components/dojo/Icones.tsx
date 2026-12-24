import React from 'react';

const Icone = ({ children }: { children: React.ReactNode }) => (
  <svg
    className="lucide"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconeJudogi = () => (
  <Icone>
    <path d="M8.5 3 3 6.5l1.2 6L7 12v9h10v-9l2.8.5 1.2-6L15.5 3" />
    <path d="M8.5 3c.5 4 3 7.5 6 10.5M15.5 3c-.4 3.2-1.6 5.5-3.3 7.6" />
    <path d="M7 14.5h10M7 16.5h10M12 16.5l-1.8 3M12 16.5l1.8 3" />
  </Icone>
);

export const IconeCeinture = () => (
  <Icone>
    <path d="M2 8.5c3-1 5.5-1.2 7.5-.8M22 8.5c-3-1-5.5-1.2-7.5-.8M2 12c3-.7 5.5-.7 7.5-.3M22 12c-3-.7-5.5-.7-7.5-.3" />
    <rect x="9.5" y="6.5" width="5" height="6.5" rx="1.6" />
    <path d="M10 13l-3.5 6.5 3 1L12 14.5l2.5 6 3-1L14 13" />
  </Icone>
);

export const IconeZori = () => (
  <Icone>
    <path d="M6.5 3C4 3 3 5.5 3.3 8.5c.2 2 .9 3.5.7 6C3.8 18 4.5 21 6.8 21s3-2.6 2.9-5.5c0-2.5.6-4 .6-6.5C10.3 5.5 9 3 6.5 3Z" />
    <path d="M17.5 3c2.5 0 3.5 2.5 3.2 5.5-.2 2-.9 3.5-.7 6 .2 3.5-.5 6.5-2.8 6.5s-3-2.6-2.9-5.5c0-2.5-.6-4-.6-6.5C13.7 5.5 15 3 17.5 3Z" />
    <path d="M6.7 6.5 4 11.5M6.7 6.5l3.3 5M17.3 6.5l-3.3 5M17.3 6.5l2.7 5" />
  </Icone>
);
