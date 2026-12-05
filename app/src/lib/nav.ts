export interface NavItem {
  label: string;
  to: string;
}

/** Kept short on purpose: browse trips, see services, learn about us. Booking is the button. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Upcoming trips", to: "/trips" },
  { label: "What we do", to: "/services" },
  { label: "About", to: "/about" },
];
