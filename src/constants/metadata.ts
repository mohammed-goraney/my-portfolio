/**
 * Site Metadata
 * Used for SEO, social sharing, and general site info
 */

export const siteMetadata = {
  // Basic info
  title: 'Mohammed Abdalla - IT Support & NOC Portfolio',
  description:
    'Mohammed Abdalla — IT Support and NOC practitioner building hands-on labs in network troubleshooting, Linux, enterprise networking, and Docker.',
  siteName: 'Mohammed Abdalla — Portfolio',
  // Replace with the final Vercel/custom-domain URL once the deployment URL is confirmed.
  url: 'https://github.com/mohammed-goraney/my-portfolio',
  locale: 'en_US',

  // Author
  author: {
    name: 'Mohammed Abdalla',
    email: 'moha.gora.app123@gmail.com',
    phone: '',
    location: 'Saudi Arabia',
  },

  // Social profiles
  social: {
    github: 'https://github.com/mohammed-goraney',
    linkedin: 'https://linkedin.com/in/mohammed-abdalla-it',
    twitter: '',
    email: 'moha.gora.app123@gmail.com',
  },

  // Open Graph / Social sharing
  og: {
    image: '/images/projects/docker-voting-app.webp',
    imageAlt: 'Docker multi-container voting application lab architecture',
    type: 'website',
    width: 1200,
    height: 600,
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    creator: '',
  },

  // Keywords
  keywords: [
    'Network Engineer',
    'NOC Operations',
    'Cloud Support',
    'Linux Administration',
    'DevOps',
    'Infrastructure',
    'Network Administration',
  ],

  // Contact information
  contact: {
    email: 'moha.gora.app123@gmail.com',
    phone: '',
    location: 'Saudi Arabia',
  },

  // Organization
  organization: {
    name: 'Mohammed Abdalla',
    url: 'https://github.com/mohammed-goraney',
    logo: '',
  },

  // Analytics (if needed)
  analytics: {
    googleAnalyticsId: '',
    hotjarId: '',
  },
};

/**
 * Web3Forms access key — routes contact form submissions to
 * moha.gora.app123@gmail.com. Activated via the Web3Forms activation
 * email sent on the first successful submission.
 */
export const WEB3FORMS_KEY = '690a9454-9d76-4136-8b70-0cddd2a49317';

export default siteMetadata;
