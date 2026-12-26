// Change links, email and names here. Every page reads from this file.
const repo = 'https://github.com/michaelkilong/Jaila';

export const site = {
  name: 'Jaila',
  // The live address. Change it here if you add your own domain.
  url: 'https://jaila-ai.vercel.app',
  // Paste the code from Google Search Console between the quotes (only the content="..." part).
  googleVerification: '7WRN40NrOZTDyBxicy2ilTc_SJfVFlewG1Buo4YBAC0',
  tagline: 'Free, open-source, offline vocal removal.',
  description:
    'Free offline vocal remover for Android. Remove vocals from a song to make karaoke and instrumental tracks, or extract the acapella. No subscription.',
  ogImage: 'https://i.ibb.co/y1bC43y/73-BC91-E5-4-D4-B-4-AAA-B323-E4100-C33-D015.jpg',
  email: 'michaelkilongz@gmail.com',
  owner: 'eimi.software',
  ownerUrl: 'https://www.instagram.com/eimi.software',
  instagram: 'https://www.instagram.com/jaila.ai',
  repo,
  // Always points to the newest full (not pre-release) GitHub release.
  download: `${repo}/releases/latest/download/jaila-ai.apk`,
  license: `${repo}/blob/main/LICENSE`,
  waitlistEndpoint: 'https://formspree.io/f/xrpkoedw',
  // Make a second form in Formspree and paste it here to keep messages apart from the waitlist.
  contactEndpoint: 'https://formspree.io/f/xrpkoedw',
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/download/', label: 'Download' },
  { href: '/faq/', label: 'FAQ' },
];

// Replace a link with "/screens/name.jpg" after putting the picture in public/screens/.
export const screenshots = [
  { src: 'https://i.ibb.co/Ndh1KchS/Home-Screen.jpg', alt: 'Jaila home screen' },
  { src: 'https://i.ibb.co/QvBfg8Rb/Stem-page.jpg', alt: 'A separated song in Jaila' },
  { src: 'https://i.ibb.co/wrbrrG1s/Settings-page-1.jpg', alt: 'Jaila output settings' },
  { src: 'https://i.ibb.co/Rp7PcyNn/Settings-page-2.jpg', alt: 'Jaila privacy settings' },
  { src: 'https://i.ibb.co/pvJBJwHq/About-tab.jpg', alt: 'Jaila about screen' },
];
