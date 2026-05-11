import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function createIcon(paths: React.ReactNode) {
  return function Icon(props: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        {paths}
      </svg>
    );
  };
}

export const LotusIcon = createIcon(
  <>
    <path d="M12 5c1.7 2.1 2.3 4.3 1.8 6.6C11.3 11 10.7 8.8 12 5Z" />
    <path d="M12 5c-2.5.8-4.1 2.4-4.8 4.9 2.5.2 4.6-.7 6.4-2.7" />
    <path d="M12 5c2.5.8 4.1 2.4 4.8 4.9-2.5.2-4.6-.7-6.4-2.7" />
    <path d="M7.3 10.2c-2.2.9-3.7 2.6-4.3 5 3-.2 5.5-1.3 7.3-3.5" />
    <path d="M16.7 10.2c2.2.9 3.7 2.6 4.3 5-3-.2-5.5-1.3-7.3-3.5" />
    <path d="M12 10.6c-2.8 1.2-4.6 3.5-5.4 6.9 3.2-.5 5-2.1 5.4-4.8.4 2.7 2.2 4.3 5.4 4.8-.8-3.4-2.6-5.7-5.4-6.9Z" />
  </>,
);

export const ChevronDownIcon = createIcon(<path d="m6 9 6 6 6-6" />);
export const ArrowRightIcon = createIcon(<path d="M5 12h14M13 5l7 7-7 7" />);
export const LogOutIcon = createIcon(
  <>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </>,
);
export const SparkleIcon = createIcon(
  <>
    <path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3Z" />
    <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
  </>,
);
export const UsersIcon = createIcon(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
    <circle cx="9.5" cy="7" r="3.5" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
    <path d="M16 3.1a3.5 3.5 0 0 1 0 6.8" />
  </>,
);
export const StarIcon = createIcon(<path d="m12 3 2.8 5.7L21 9.6l-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" />);
export const ShieldIcon = createIcon(
  <>
    <path d="M12 3 5 6v5c0 4.6 2.8 8.8 7 10 4.2-1.2 7-5.4 7-10V6l-7-3Z" />
    <path d="m9.5 12 1.8 1.8 3.7-4" />
  </>,
);
export const CalendarIcon = createIcon(
  <>
    <path d="M8 2v4M16 2v4M3 10h18" />
    <rect x="3" y="4" width="18" height="17" rx="2" />
  </>,
);
export const PlayIcon = createIcon(<path d="m8 5 11 7-11 7V5Z" />);
export const BookIcon = createIcon(
  <>
    <path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4Z" />
    <path d="M8 4v19" />
  </>,
);
export const GiftIcon = createIcon(
  <>
    <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
    <path d="M2 7h20v5H2zM12 7v15" />
    <path d="M12 7H8.5a2.5 2.5 0 1 1 0-5c2 0 3.5 2 3.5 5Z" />
    <path d="M12 7h3.5a2.5 2.5 0 1 0 0-5c-2 0-3.5 2-3.5 5Z" />
  </>,
);
export const SearchIcon = createIcon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>,
);
export const BellIcon = createIcon(
  <>
    <path d="M15 17H5l1.3-1.3A2 2 0 0 0 7 14.3V10a5 5 0 1 1 10 0v4.3a2 2 0 0 0 .7 1.4L19 17h-4" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </>,
);
export const HomeIcon = createIcon(<path d="m3 11 9-7 9 7M5 10v10h14V10" />);
export const ClipboardIcon = createIcon(
  <>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <path d="M9 4.5h6A1.5 1.5 0 0 0 13.5 3h-3A1.5 1.5 0 0 0 9 4.5Z" />
    <path d="M9 10h6M9 14h6" />
  </>,
);
export const UserIcon = createIcon(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21a7 7 0 0 1 14 0" />
  </>,
);
export const SettingsIcon = createIcon(
  <>
    <path d="M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 1 0 12 8.5Z" />
    <path d="m19.4 15 .9 1.6-1.6 2.7-1.9-.4a7.9 7.9 0 0 1-1.4.8l-.6 1.8h-3l-.6-1.8a7.9 7.9 0 0 1-1.4-.8l-1.9.4-1.6-2.7.9-1.6a8.5 8.5 0 0 1 0-1.9l-.9-1.6 1.6-2.7 1.9.4c.4-.3.9-.6 1.4-.8l.6-1.8h3l.6 1.8c.5.2 1 .5 1.4.8l1.9-.4 1.6 2.7-.9 1.6c.2.6.2 1.3 0 1.9Z" />
  </>,
);
export const ClockIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);
export const MapPinIcon = createIcon(
  <>
    <path d="M12 21s6-5.7 6-11a6 6 0 1 0-12 0c0 5.3 6 11 6 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </>,
);
export const DownloadIcon = createIcon(
  <>
    <path d="M12 3v11" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </>,
);
export const HeadphonesIcon = createIcon(
  <>
    <path d="M4 13a8 8 0 1 1 16 0" />
    <rect x="3" y="13" width="4" height="7" rx="2" />
    <rect x="17" y="13" width="4" height="7" rx="2" />
  </>,
);
export const CheckShieldIcon = createIcon(
  <>
    <path d="M12 3 5 6v5c0 4.6 2.8 8.8 7 10 4.2-1.2 7-5.4 7-10V6l-7-3Z" />
    <path d="m9.5 12 1.7 1.7 3.4-3.7" />
  </>,
);
export const MessageCircleIcon = createIcon(
  <>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.1A8.5 8.5 0 1 1 21 11.5Z" />
    <path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" />
  </>,
);
