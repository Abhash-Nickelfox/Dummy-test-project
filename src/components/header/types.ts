interface HeaderLink {
  href: string;
  label: string;
}

interface HeaderProps {
  title: string;
  links: HeaderLink[];
}

export type { HeaderLink, HeaderProps };
