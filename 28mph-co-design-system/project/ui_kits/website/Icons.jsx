// Icons.jsx — thin-line SVG icons matching 28mph brand (Lucide-equivalent)
const Icon = ({ children, size = 24, stroke = 1.5, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
       strokeLinejoin="round" {...rest}>{children}</svg>
);

const IconCompass = (p) => <Icon {...p}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></Icon>;
const IconLayers = (p) => <Icon {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></Icon>;
const IconBroadcast = (p) => <Icon {...p}><path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M19.1 1.9c3.9 3.9 3.9 10.3 0 14.2"/><path d="M7.7 13.3c-2.3-2.3-2.3-6.1 0-8.5"/><path d="M16.3 4.8c2.3 2.3 2.3 6.1 0 8.5"/><circle cx="12" cy="9" r="2"/><path d="M12 11v10"/></Icon>;
const IconRoute = (p) => <Icon {...p}><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></Icon>;
const IconMenu = (p) => <Icon {...p}><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></Icon>;
const IconX = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>;

Object.assign(window, { Icon, IconCompass, IconLayers, IconBroadcast, IconRoute, IconMenu, IconX });
