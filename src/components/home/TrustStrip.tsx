import React from 'react';

interface TrustItem {
  id: string;
  line1: string;
  line2: string;
  icon: React.ReactNode;
}

export const TrustStrip: React.FC = () => {
  const items: TrustItem[] = [
    {
      id: 'silk-mark',
      line1: 'Silk Mark',
      line2: 'Certified Silk',
      icon: (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-9 h-9 shrink-0 text-[#B89038]"
          aria-hidden="true"
        >
          <path d="M12 9h16l6 8-14 15L6 17l6-8z" />
          <path d="M6 17h28" />
          <path d="M12 9l3 8 5 15 5-15 3-8" />
          <path d="M16 9l4 8 4-8" />
        </svg>
      ),
    },
    {
      id: 'handloom-gi',
      line1: 'Handloom GI',
      line2: 'Pure Real Zari',
      icon: (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-9 h-9 shrink-0 text-[#B89038]"
          aria-hidden="true"
        >
          <circle cx="20" cy="16" r="9.5" />
          <circle cx="20" cy="16" r="6.5" />
          <path d="M14.5 24l-2 10 7.5-3.5L27.5 34l-2-10" />
          <path d="M17.5 16.2l1.8 1.8 3.4-3.6" />
        </svg>
      ),
    },
    {
      id: 'free-shipping',
      line1: 'Free & Secure',
      line2: 'Shipping',
      icon: (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-9 h-9 shrink-0 text-[#B89038]"
          aria-hidden="true"
        >
          <path d="M8 13h16v13H8z" />
          <path d="M24 17h6.5l3.5 4.2V26H24V17z" />
          <circle cx="13.5" cy="27.5" r="2.75" fill="#FCFAF6" />
          <circle cx="28.5" cy="27.5" r="2.75" fill="#FCFAF6" />
          <path d="M4.5 16.5h5" />
          <path d="M3 20h6.5" />
          <path d="M5 23.5h4.5" />
        </svg>
      ),
    },
    {
      id: 'easy-returns',
      line1: 'Easy Returns',
      line2: '& Exchange',
      icon: (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-9 h-9 shrink-0 text-[#B89038]"
          aria-hidden="true"
        >
          <path d="M10.5 16.5A10 10 0 0 1 28 12.2" />
          <path d="M28.5 8.5v4.2h-4.2" />
          <path d="M29.5 23.5A10 10 0 0 1 12 27.8" />
          <path d="M11.5 31.5v-4.2h4.2" />
        </svg>
      ),
    },
  ];

  return (
    <section
      aria-label="ZERÈLIA Assurances"
      className="bg-[#FCFAF6] border-b border-[rgba(201,163,74,0.22)] select-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[rgba(10,21,53,0.12)]">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center justify-center gap-3.5 py-6 sm:py-7 px-4 border-[rgba(10,21,53,0.1)] ${
                idx % 2 === 1 ? 'border-l lg:border-l-0' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0' : ''}`}
            >
              {item.icon}
              <div className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] leading-[1.45] text-[#0A1535] font-medium">
                <span className="block">{item.line1}</span>
                <span className="block">{item.line2}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
