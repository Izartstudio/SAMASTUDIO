export const categories = ['All', 'Architecture', 'Interiors', 'Practice'] as const;

export const posts = [
  { slug: 'lorem-ipsum-dolor', title: 'Lorem ipsum dolor sit amet', category: 'Architecture', image: '/studio/facade.png', alt: 'A pale facade against a blue sky' },
  { slug: 'consectetur-adipiscing', title: 'Consectetur adipiscing elit', category: 'Interiors', image: '/studio/earthy-extent.jpg', alt: 'An interior with timber screens and sheer curtains' },
  { slug: 'eiusmod-tempor', title: 'Sed do eiusmod tempor incididunt', category: 'Practice', image: '/studio/hero.jpg', alt: 'A timber-lined corridor beside a sculptural lamp' },
  { slug: 'labore-et-dolore', title: 'Ut labore et dolore magna aliqua', category: 'Architecture', image: '/studio/kashi-nivas.jpg', alt: 'A house with planted terraces and timber screens' },
  { slug: 'veniam-quis-nostrud', title: 'Ut enim ad minim veniam', category: 'Interiors', image: '/studio/house-of-ruya.jpg', alt: 'A living room with a pale sofa and timber ceiling' },
  { slug: 'ullamco-laboris', title: 'Quis nostrud exercitation ullamco', category: 'Interiors', image: '/studio/twin-homes.jpg', alt: 'A prayer room between amber glass-block walls' },
] as const;

export const excerpt = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

export const articleSections = [
  {
    title: 'Consectetur adipiscing elit',
    paragraphs: [
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    ],
  },
  {
    title: 'Sed do eiusmod tempor',
    paragraphs: [
      'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
      'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor.',
    ],
  },
];
