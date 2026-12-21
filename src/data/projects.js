// One source for the project cards on Home and Work.
export const PROJECTS = [
  {
    id: 'refvault',
    category: 'Desktop app · Browser extension',
    title: 'RefVault',
    tagline: 'Every reference you save, finally in one place.',
    story:
      'A local library for design references. Save from any page, sort by project, and let your own AI read what you collected.',
    to: '/projects/refvault',
    cover: '/images/refvault/thumbnail.webp',
    coverAlt: 'RefVault: the wordmark above the app Home screen',
  },
  {
    id: 'session',
    category: 'Mobile research tool',
    title: 'Session',
    tagline: 'Research that cleans up after itself.',
    story:
      'An ephemeral workspace where screenshots and links clear themselves after 1, 3 or 7 days, while the best finds stay safe in Stash.',
    to: '/projects/session',
    cover: '/images/home/cover-session.webp',
    coverAlt: 'Three Session onboarding screens on phones over a blue sky',
  },
  {
    id: 'pathparcel',
    category: 'Peer-to-peer delivery',
    title: 'PathParcel',
    tagline: 'Your daily commute, carrying someone’s parcel.',
    story:
      'Turning commuters’ daily routes into a trusted parcel network, designed across two flows: the sender and the carrier.',
    to: '/projects/pathparcel',
    cover: '/images/home/cover-pathparcel.webp',
    coverAlt: 'PathParcel sender home, live tracking and commuter screens on phones',
  },
];
