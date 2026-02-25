interface Link {
  href: string;
  text: string;
}

interface Social {
  icon: string;
  href: string;
}

interface FooterProps {
  links: Link[];
  socials: Social[];
  copyright: string;
}

export { FooterProps, Link, Social };
