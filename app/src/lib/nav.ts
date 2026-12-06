export interface NavItem {
  label: string;
  to: string;
}

/** Kept short on purpose: home, browse trips, see services, past trips, about us. Booking is the button. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Upcoming trips", to: "/trips" },
  { label: "What we do", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
];
