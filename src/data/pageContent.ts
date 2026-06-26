import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const gameName = siteConfig.name;
const contact = siteConfig.contactEmail;
const updated = "June 26, 2026";
const noGtmText = "Google Tag Manager is configured for this site through the project site configuration.";

export const pageContent = {
  about: {
    title: "About Water Match",
    seoTitle: `About ${gameName} - Free Water Sorting Game`,
    description: `Learn about ${gameName}, a free browser site for Playgama water-sorting puzzles and related matching games.`,
    keywords: ["about Water Match", "water sorting game", "browser puzzle game"],
    schemaType: "AboutPage",
    intro: "A fast-loading place to play a calm color-sorting puzzle in the browser.",
    sections: [
      {
        heading: "What We Built",
        body: "Water Match is a standalone Astro game site centered on a Playgama water-sorting embed. The selected game, Magic Water Sort, matches the domain identity through colorful liquid sorting, readable cup logic, and relaxed puzzle pacing.",
      },
      {
        heading: "Why It Works",
        body: "Water sorting is easy to understand but still rewards planning. Strong levels come from reading the top colors, preserving empty cups, exposing hidden layers, and completing one color at a time.",
      },
      {
        heading: "What Players Can Expect",
        items: [
          "Instant browser play with no app download.",
          "A Playgama water-sorting iframe on the home and play routes.",
          "Related Playgama games built around sorting, matching, and color logic.",
          "Simple guides, support pages, and strategy notes written for real players.",
        ],
      },
      {
        heading: "Contact",
        body: `Questions, corrections, and partnership notes can be sent to ${contact}.`,
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: `Accessibility Statement | ${gameName}`,
    description: `${gameName} explains current accessibility support and known limitations for the site and embedded Playgama game.`,
    keywords: ["Water Match accessibility", "accessible water sort", "browser game accessibility"],
    updated,
    intro: "We want the surrounding website to be clear, responsive, and usable across modern devices.",
    sections: [
      {
        heading: "Website Accessibility",
        body: "The site uses semantic page structure, readable text contrast, keyboard-accessible links, responsive layouts, and descriptive page titles.",
      },
      {
        heading: "Embedded Game Limitations",
        body: "The playable game is embedded from Playgama. Some controls, labels, or assistive technology behavior inside that frame may be outside our direct control.",
      },
      {
        heading: "Current Measures",
        items: [
          "Clear navigation and skip-to-content support.",
          "Text-based guides for rules and strategy.",
          "Responsive layout checks for desktop and mobile screens.",
          "Descriptive links around the related Playgama game cards.",
        ],
      },
      {
        heading: "Feedback",
        body: `Report accessibility barriers to ${contact}. Include the page URL, device, browser, and what blocked you.`,
      },
    ],
  },
  blog: {
    title: "Blog",
    seoTitle: `Water Match Blog - Water Sort Guides and Strategy`,
    description: `Read ${gameName} guides covering empty-cup planning, color sorting, matching puzzles, and related Playgama games.`,
    keywords: ["Water Match blog", "water sorting guides", "color sort tips"],
    schemaType: "Blog",
    intro: "Guides for cleaner pours, better empty-cup use, and calmer puzzle sessions.",
    sections: [
      {
        heading: "What We Cover",
        items: [
          "Beginner water-sorting advice.",
          "Empty-cup planning and color-stack strategy.",
          "Short puzzle notes for cleaner sessions.",
          "Related Playgama game recommendations.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact Us",
    seoTitle: `Contact ${gameName} Support`,
    description: `Contact ${gameName} for support, feedback, corrections, accessibility issues, and partnership questions.`,
    keywords: ["contact Water Match", "Water Match support", "water sorting feedback"],
    schemaType: "ContactPage",
    intro: "Send feedback, bug reports, accessibility notes, or business questions.",
    sections: [
      {
        heading: "Email",
        items: [`Email: ${contact}`, "Response time: usually within 48 hours.", "Best for: support, corrections, feedback, and partnerships."],
      },
      {
        heading: "What To Include",
        items: [
          "The page or game screen you were using.",
          "Your browser, device, and operating system.",
          "A short description of the issue or request.",
          "Screenshots or exact steps when reporting a bug.",
        ],
      },
      {
        heading: "Scope",
        body: "We can help with site pages, loading issues, broken links, content corrections, privacy questions, and accessibility reports. Playgama frame behavior may require coordination with the game provider.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: `${gameName} Cookie Policy`,
    description: `Learn how ${gameName} uses cookies, local storage, analytics options, and advertising-related technologies.`,
    keywords: ["Water Match cookies", "cookie policy", "browser game privacy"],
    updated,
    intro: "This policy explains cookie and storage use on the website.",
    sections: [
      {
        heading: "Essential Storage",
        body: "The website may use browser storage for normal page behavior. The embedded Playgama game may also use browser storage for settings, progress, or playback preferences.",
      },
      {
        heading: "Analytics",
        body: noGtmText,
      },
      {
        heading: "Advertising",
        body: "Advertising partners or the embedded game provider may use cookies or similar technologies according to their own policies.",
      },
      {
        heading: "Managing Cookies",
        body: "Most browsers let you block, delete, or review cookies and local storage from browser settings. Blocking storage may reset game preferences.",
      },
      {
        heading: "Questions",
        body: `Cookie questions can be sent to ${contact}.`,
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: `${gameName} Disclaimer`,
    description: `Read the ${gameName} disclaimer for third-party game embeds, availability, content, and external links.`,
    keywords: ["Water Match disclaimer", "game website disclaimer", "third-party iframe game"],
    updated,
    intro: `${gameName} is provided for entertainment and general information.`,
    sections: [
      {
        heading: "Game Availability",
        body: "The playable game is served through a Playgama embed. We work to keep the play route available, but we cannot guarantee uninterrupted provider uptime.",
      },
      {
        heading: "Unofficial Site",
        body: "This site is an independent browser game site and does not claim to be an official owner or publisher of any third-party game, brand, or provider content.",
      },
      {
        heading: "External Services",
        body: "The site may link to or embed external services. Those services control their own content, performance, privacy practices, and terms.",
      },
      {
        heading: "Contact",
        body: `Report broken pages or inaccurate content to ${contact}.`,
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    seoTitle: `${gameName} FAQ - Controls, Playgama Embed and Mobile Play`,
    description: `Find answers about ${gameName} controls, mobile support, safety, related games, and game loading.`,
    keywords: ["Water Match FAQ", "water sort controls", "color sorting questions"],
    schemaType: "FAQPage",
    intro: "Quick answers before you start sorting.",
    sections: [
      {
        heading: "Is Water Match free?",
        body: "Yes. The game is free to play in the browser with no account and no app download.",
      },
      {
        heading: "What game is embedded?",
        body: "The main playable frame uses the Playgama export for Magic Water Sort, the closest Playgama match found for the Water Match domain identity.",
      },
      {
        heading: "How do I control the game?",
        body: "Use mouse or pointer controls on desktop. On mobile, use the touch controls provided inside the embedded Playgama game.",
      },
      {
        heading: "Does it work on phones?",
        body: "Yes. The site and play frame are responsive for modern mobile browsers, tablets, laptops, and desktops.",
      },
      {
        heading: "Why are there other games in /games?",
        body: "They are related Playgama games selected by theme and mechanics: water sorting, color matching, triple matching, and bright puzzle play.",
      },
      {
        heading: "Why did the game frame fail to load?",
        body: "The game is provided by Playgama. If it does not load, refresh the page, check your connection, and make sure your browser is not blocking embedded game frames.",
      },
    ],
  },
  "how-to-play": {
    title: "How To Play",
    seoTitle: `How to Play ${gameName} - Water Sort Basics`,
    description: `Learn how to play ${gameName}, including empty-cup planning, legal pours, color stacks, and simple water-sort habits.`,
    keywords: ["how to play Water Match", "water sort rules", "color sorting controls"],
    schemaType: "HowTo",
    intro: "The idea is simple: move liquid between cups until every color is separated cleanly.",
    sections: [
      {
        heading: "Start",
        body: "Open the play page and let the Playgama game load inside the frame. Scan the top colors before making your first pour.",
      },
      {
        heading: "Pour",
        body: "Move a color into a matching cup or an empty cup. Avoid moves that only make a different cup messy.",
      },
      {
        heading: "Protect Space",
        body: "Empty cups let you reveal buried colors and reorganize the board. Use them carefully.",
      },
      {
        heading: "Finish Colors",
        body: "When one color is close to complete, prioritize moves that lock it into a clean cup.",
      },
      {
        heading: "Improve",
        items: [
          "Study every visible top color before pouring.",
          "Keep at least one empty cup open when possible.",
          "Use pours that reveal hidden layers.",
          "Finish one color stack to open space for the rest.",
        ],
      },
    ],
  },
  parents: {
    title: "Parents & Safety Guide",
    seoTitle: `Parents & Safety Guide | ${gameName}`,
    description: `${gameName} explains what parents should know about the browser game, embedded content, ads, and safe play habits.`,
    keywords: ["Water Match parents", "safe browser game", "kids puzzle game"],
    intro: "A quick guide for parents and guardians.",
    sections: [
      {
        heading: "Game Content",
        body: "The site focuses on non-violent color sorting and matching puzzles. It does not require chat, account creation, or social posting.",
      },
      {
        heading: "Embedded Provider",
        body: "The playable game is embedded from Playgama. Parents may want to review browser ad settings, privacy settings, and any network-level filters used at home.",
      },
      {
        heading: "Healthy Play",
        items: [
          "Use short sessions for quick breaks.",
          "Encourage players to pause after frustration instead of tapping quickly.",
          "Play together when younger children are exploring browser games.",
          "Use device parental controls when needed.",
        ],
      },
      {
        heading: "Contact",
        body: `Safety concerns can be sent to ${contact}.`,
      },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: `${gameName} Strategy Guide - Better Pours and Cleaner Levels`,
    description: `Learn practical ${gameName} strategy for empty cups, color stacks, hidden layers, and blocked boards.`,
    keywords: ["Water Match strategy", "water sort strategy", "color sorting guide"],
    schemaType: "Article",
    intro: "Water Match rewards patient pouring more than rapid tapping.",
    sections: [
      {
        heading: "Own The Empty Cup",
        body: "The empty cup is your main tool. Use it to expose hidden colors, stage temporary liquid, and finish color stacks.",
      },
      {
        heading: "Complete One Color",
        body: "A completed color makes the rest of the board easier to understand. If a color is close to finished, protect that path.",
      },
      {
        heading: "Reveal Buried Layers",
        body: "The move that exposes a hidden color is often better than the move that only combines a visible color.",
      },
      {
        heading: "Practice One Habit",
        items: [
          "One session focused on preserving empty cups.",
          "One session focused on finishing one color at a time.",
          "One session focused on exposing hidden colors.",
          "One session focused on avoiding useless legal pours.",
        ],
      },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: `${gameName} Difficulty Guide - Why Water Sort Levels Get Harder`,
    description: `Understand how ${gameName} gets harder through more colors, deeper stacks, fewer open cups, and tighter pour choices.`,
    keywords: ["Water Match difficulty", "water sort difficulty", "color sorting progression"],
    schemaType: "Article",
    intro: "The difficulty comes from limited space, hidden layers, and decisions that compound over time.",
    sections: [
      {
        heading: "Early Levels",
        body: "Early boards are easier to read. Use them to practice matching top colors and preserving empty cups.",
      },
      {
        heading: "Middle Levels",
        body: "More colors and deeper stacks make each empty cup more valuable. Random pours begin to hurt more.",
      },
      {
        heading: "Harder Levels",
        body: "Blocked colors and fewer clean destinations ask you to plan several moves ahead before pouring.",
      },
      {
        heading: "How To Train",
        body: "When stuck, identify one color that can be freed. Completing that color often opens the whole board.",
      },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: `${gameName} Mechanics - Cups, Colors and Pour Planning`,
    description: `Learn the core ${gameName} mechanics: legal pours, empty cups, color stacks, hidden layers, and board recovery.`,
    keywords: ["Water Match mechanics", "water sort mechanics", "color sorting rules"],
    schemaType: "Article",
    intro: "A few clear mechanics create a satisfying sorting loop.",
    sections: [
      {
        heading: "Top-Color Reading",
        body: "Only the top liquid layer is available to pour. Reading those visible colors tells you which moves are possible now.",
      },
      {
        heading: "Matching Destinations",
        body: "The cleanest pours move a color onto the same color or into empty space that helps reveal another useful layer.",
      },
      {
        heading: "Empty Cups",
        body: "Empty cups are staging areas. They let you move temporary colors while you uncover the one you actually need.",
      },
      {
        heading: "Why It Stays Interesting",
        body: "The rules are readable, but every pour changes the available space. That makes calm planning more valuable than speed.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: `${gameName} Privacy Policy`,
    description: `Read the ${gameName} Privacy Policy for contact messages, browser data, third-party embeds, ads, and analytics configuration.`,
    keywords: ["Water Match privacy", "browser game privacy policy", "game embed privacy"],
    updated,
    schemaType: "PrivacyPolicy",
    intro: "This policy explains the data practices for the website.",
    sections: [
      {
        heading: "Information You Provide",
        body: "If you contact us, you may provide your email address, message content, and any optional details you choose to include.",
      },
      {
        heading: "Automatically Collected Data",
        body: "Hosting systems, browsers, advertising partners, or Playgama may process technical data such as device type, browser, IP-derived region, pages visited, and loading diagnostics.",
      },
      {
        heading: "Third-Party Game Frame",
        body: "The playable game is embedded from Playgama. Playgama may process data according to its own policies.",
      },
      {
        heading: "Analytics",
        body: noGtmText,
      },
      {
        heading: "Children",
        body: "The site does not require account creation or knowingly request personal information from children. Parents can contact us with privacy concerns.",
      },
      {
        heading: "Contact",
        body: `Privacy questions can be sent to ${contact}.`,
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: `Terms of Service | ${gameName}`,
    description: `Read the ${gameName} Terms of Service for acceptable use, third-party game embeds, ads, and limitations.`,
    keywords: ["Water Match terms", "browser game terms", "puzzle game website terms"],
    updated,
    schemaType: "TermsOfService",
    intro: `By using ${gameName}, you agree to these terms.`,
    sections: [
      {
        heading: "Use of the Site",
        body: "You may use the site for personal entertainment and informational purposes. Do not interfere with the website, game frame, servers, or other visitors.",
      },
      {
        heading: "Third-Party Game",
        body: "The playable game is provided through a Playgama HTML5 game embed. Playgama may have separate terms that apply to its content and services.",
      },
      {
        heading: "Intellectual Property",
        body: "Website text, layout, and branding belong to the site owner or licensors. The embedded game and provider assets remain with their respective rights holders.",
      },
      {
        heading: "Advertisements and Links",
        body: "The site may include advertisements or links to external services. We are not responsible for third-party content, policies, or availability.",
      },
      {
        heading: "Changes",
        body: "We may update these terms as the site changes. Continued use after updates means you accept the revised terms.",
      },
      {
        heading: "Questions",
        body: `Terms questions can be sent to ${contact}.`,
      },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
