// ─────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to personalise the portfolio.
//  Anything marked  ▸ PLACEHOLDER  needs your real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'AU--VEYORA',
  firstName: 'VEYORA',
  role: 'Video Editor',
  location: 'India',

  // Shown in the hero's small status line. Set to '' to hide it.
  availability: 'Open to new projects',

  hero: {
    // Each string is one line of the giant headline.
    headline: ['I TURN RAW', 'FOOTAGE INTO', 'VISUAL STORIES.'],
    subheading:
      "Hi, I'm Ujjwal — A Video Editor passionate about creating engaging, cinematic and visually compelling content.",
  },

  about: {
    statement: ['STORY FIRST.', 'CUTS SECOND.'],
    paragraphs: [
      "I'm Ujjwal Vishwakarma, a video editor from India who loves turning scattered clips into something people genuinely feel. To me, editing is where a story is really written — in the pacing of a cut, the weight of a pause, the beat where music and picture lock together.",
      'I focus on short-form content, Reels, YouTube videos and cinematic edits — shaping footage for the platform it will live on while keeping a clear visual voice. Every project starts with one question: what should the viewer feel in the first three seconds, and in the last?',
      // ▸ PLACEHOLDER — consider rewriting this paragraph in your own words.
      'Creativity, storytelling and clear visual communication guide everything I make. I believe a great edit is invisible: the viewer just feels the story.',
    ],
    focus: ['Short-form video', 'Reels', 'YouTube videos', 'Cinematic edits', 'Social media content'],
  },

  // Replace these files in /public/media with your own (same name = no code change needed)
  media: {
    hero: '/media/hero.mp4',
    heroPoster: '/media/hero.jpg',
    showreel: '/media/showreel.mp4',
    showreelPoster: '/media/showreel.jpg',
    portrait: '/media/portrait.svg',
  },

  // ▸ PLACEHOLDER — fill in your real links
  contact: {
    email: 'AUveyora@gmail.com',
    instagram: { label: 'au_veyora.88', url: 'https://instagram.com/your_handle' },
    linkedin: { label: 'linkedin.com/in/your-profile', url: 'https://www.linkedin.com/in/your-profile' },
    // wa.me format: country code + number, digits only (India = 91)
    whatsapp: { label: '+91 8354059768', url: 'https://wa.me/918354059768' },

    // Optional: paste a Formspree / Getform / Basin endpoint (https://formspree.io/f/xxxx) and the
    // form will POST there. Leave empty and the form opens the visitor's email app instead.
    formEndpoint: '',
  },
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'workflow', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]
