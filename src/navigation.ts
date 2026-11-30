import { getPermalink, getAsset } from './utils/permalinks';
import { EVENTS_URL, FACEBOOK_GROUP_URL } from './data/site';

export const headerData = {
  links: [
    { text: 'Home', href: getPermalink('/') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'How to Play', href: getPermalink('/tutorial') },
    { text: 'FAQ', href: getPermalink('/faq') },
    { text: 'Events', href: EVENTS_URL, target: '_blank' },
    { text: 'Tourney', href: getPermalink('/the-great-mojo-tourney') },
    { text: 'Donate', href: getPermalink('/donate') },
  ],
  actions: [
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Pages',
      links: [
        { text: 'Home', href: '/' },
        { text: 'About', href: '/about' },
        { text: 'How to Play', href: '/tutorial' },
        { text: 'FAQ', href: '/faq' },
        { text: 'Events', href: EVENTS_URL, target: '_blank' },
        { text: 'Tournament', href: '/the-great-mojo-tourney' },
        { text: 'Donate', href: '/donate' },
        { text: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'Facebook Group', href: FACEBOOK_GROUP_URL, target: '_blank' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: FACEBOOK_GROUP_URL },
  ],
  footNote: `
    <span>MojoKickball &copy; ${new Date().getFullYear()} · Kenwood Park, Minneapolis, MN</span>
  `,
};
