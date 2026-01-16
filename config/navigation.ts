export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const mainNav = [
  {
    label: "Slušaj uživo",
    href: "/",
  },
  {
    label: "Program",
    href: "/program/2026-01-16",
  },
  {
    label: "O nama",
    href: "/o-nama",
  },
  {
    label: "Dimni signali",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSfL7odGoGUN5Ti3EbCiNbXgVLr-RXauXn8ncjUxQoofbNTL5g/viewform",
    external: true,
  },
];