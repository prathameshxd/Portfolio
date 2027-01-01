// One source for the project cards on Home and Work.
export const PROJECTS = [
  {
    id: 'nivo',
    category: 'Voice-first assistant',
    title: 'Nivo',
    tagline: 'Say what you need. It does the running around.',
    story:
      'An assistant for everyday buying in India. It goes to the apps you already use, gets things ready and keeps track until they arrive.',
    to: '/projects/nivo',
    cover: '/images/nivo/thumbnail.webp',
    /* the cover, moving: it begins on the same picture as the still */
    film: '/images/nivo/cover.mp4',
    coverAlt: 'A phone on blue with the N of Nivo in the middle of its light screen',
  },
  {
    id: 'mottl',
    category: 'Component library',
    title: 'Mottl',
    story:
      'A free library of 190+ React components. Copy a prompt, paste it into your coding agent, and the component is in your project.',
    /* its own site, not a case study: the card opens it in a new tab */
    href: 'https://mottl.js.org/',
    cover: '/images/mottl/thumbnail.webp',
    film: '/images/mottl/cover.mp4',
    coverAlt: 'The Mottl home page in a window on yellow: React components for your coding agent',
  },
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
