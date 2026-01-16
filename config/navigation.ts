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
    href: "/2026/program",
  },
  {
    label: "O nama",
    href: "/o_nama",
  },
  {
    label: "Dimni signali",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSfL7odGoGUN5Ti3EbCiNbXgVLr-RXauXn8ncjUxQoofbNTL5g/viewform",
    external: true,
  },
];