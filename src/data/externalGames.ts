export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  playgamaPageUrl: string;
  accent: string;
  accentClass: string;
};

export const playgamaCatalogId = "p_eb5ee739-3023-44bb-875d-81fe60b91666";

const playgamaIframeUrl = (slug: string) => `https://playgama.com/export/game/${slug}?clid=${playgamaCatalogId}`;
const playgamaPageUrl = (slug: string) => `https://playgama.com/game/${slug}`;

export const mainPlaygamaGame = {
  slug: "magic-water-sort",
  title: "Magic Water Sort",
  shortTitle: "Magic Water Sort",
  category: "Main Playgama game",
  thumbnail: "https://static.playgama.com/p-img/pg/preview/8c01536b82d44542bd647fa3244c9000?width=448",
  iframeUrl: playgamaIframeUrl("magic-water-sort"),
  playgamaPageUrl: playgamaPageUrl("magic-water-sort"),
  accent: "#0f9fb3",
  accentClass: "accent-sky",
};

export const externalGames = [
  {
    slug: "color-water-sort",
    title: "Color Water Sort",
    shortTitle: "Color Water Sort",
    description: "Play Color Water Sort online, a Playgama puzzle about arranging colored liquids into clean tubes.",
    seoOverview:
      "Color Water Sort is the closest companion to Water Match for players who want classic liquid sorting. It keeps the focus on top-color reading, careful space management, and satisfying completed tubes.",
    howToPlay:
      "Tap a tube, choose a matching or empty destination, and keep pouring until each tube holds one color.",
    strategyGuide:
      "Keep one empty tube available whenever possible. Use it to reveal hidden colors, then finish one color stack before opening the next knot.",
    playerTips: [
      "Check every top color before pouring.",
      "Save empty tubes for difficult transitions.",
      "Complete one color stack when the chance appears.",
      "Avoid moves that only shuffle the same problem elsewhere.",
    ],
    category: "Water Sort",
    thumbnail: "https://static.playgama.com/p-img/pg/preview/af4b9249c579437aa0cf41a94f7adc25?width=448",
    iframeUrl: playgamaIframeUrl("color-water-sort"),
    playgamaPageUrl: playgamaPageUrl("color-water-sort"),
    accent: "#38bdf8",
    accentClass: "accent-sky",
  },
  {
    slug: "aqua-sort-water-color-puzzle",
    title: "Aqua Sort: Water Color Puzzle",
    shortTitle: "Aqua Sort",
    description: "Play Aqua Sort: Water Color Puzzle online, a Playgama sorting game with colorful flasks and logic levels.",
    seoOverview:
      "Aqua Sort fits Water Match through the same calm liquid-puzzle loop. The best runs come from preserving empty space and choosing pours that uncover useful layers.",
    howToPlay:
      "Sort colored liquid between flasks until each flask contains one color. Use empty flasks to reorganize blocked stacks.",
    strategyGuide:
      "Do not fill every empty flask at once. Rotate colors through open space so buried layers become visible.",
    playerTips: [
      "Use empty flasks as temporary shelves.",
      "Pair matching top colors before moving unrelated colors.",
      "Look for the color that is closest to completion.",
      "Back out of cluttered positions by freeing one color.",
    ],
    category: "Color Puzzle",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-119887/preview/8ef47d021547ffc1fc6905ddcab1cfbddcfbb7f703df06418a1cd2096767ecf2?width=448",
    iframeUrl: playgamaIframeUrl("aqua-sort-water-color-puzzle"),
    playgamaPageUrl: playgamaPageUrl("aqua-sort-water-color-puzzle"),
    accent: "#14b8a6",
    accentClass: "accent-green",
  },
  {
    slug: "nuts-puzzle-sort-by-color",
    title: "Nuts Puzzle: Sort By Color",
    shortTitle: "Nuts Puzzle",
    description: "Play Nuts Puzzle: Sort By Color online, a Playgama color-sorting puzzle with matching stacks.",
    seoOverview:
      "Nuts Puzzle swaps liquid for objects, but the decision pattern is similar to Water Match: read colors, preserve staging space, and build clean groups.",
    howToPlay:
      "Move matching nuts between bolts until each bolt contains a clean color set.",
    strategyGuide:
      "Use open bolts the same way you use empty cups: stage one color, reveal hidden pieces, then complete a set.",
    playerTips: [
      "Keep a staging bolt free.",
      "Move colors toward completion, not just away from clutter.",
      "Expose blocked colors early.",
      "Treat every open slot as a scarce resource.",
    ],
    category: "Color Sort",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-118123/preview/7eb9f87c6523c718ecace473c7e464b21c6180905c4bb1cc9ca4b501f18002ea?width=448",
    iframeUrl: playgamaIframeUrl("nuts-puzzle-sort-by-color"),
    playgamaPageUrl: playgamaPageUrl("nuts-puzzle-sort-by-color"),
    accent: "#f97316",
    accentClass: "accent-orange",
  },
  {
    slug: "good-sort-master",
    title: "Good Sort Master: Triple Match",
    shortTitle: "Good Sort Master",
    description: "Play Good Sort Master online, a Playgama matching puzzle about organizing objects into clean sets.",
    seoOverview:
      "Good Sort Master belongs beside Water Match because it rewards the same scanning habit: notice available matches, use space carefully, and clear sets without blocking the board.",
    howToPlay:
      "Find matching items, place them into useful positions, and clear sets as the board opens.",
    strategyGuide:
      "Clear obvious sets first, then use the new space to solve harder mixed groups.",
    playerTips: [
      "Clear complete sets as soon as they are useful.",
      "Do not bury rare items behind common ones.",
      "Scan the whole board before moving.",
      "Use cleared space to organize the next group.",
    ],
    category: "Triple Match",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-46/preview/5a9572290892cfac1e71f82aae6f7fe97f01997039a530296c736793b8bf9970?width=448",
    iframeUrl: playgamaIframeUrl("good-sort-master"),
    playgamaPageUrl: playgamaPageUrl("good-sort-master"),
    accent: "#8b5cf6",
    accentClass: "accent-violet",
  },
  {
    slug: "screw-match",
    title: "Screw Match",
    shortTitle: "Screw Match",
    description: "Play Screw Match online, a Playgama color-matching puzzle with screws, boxes, and clean sorting logic.",
    seoOverview:
      "Screw Match is a related color puzzle because it turns matching into a space-management challenge. Water Match players will recognize the need to plan several moves ahead.",
    howToPlay:
      "Move colored screws into matching containers and avoid filling the wrong spaces before a set is ready.",
    strategyGuide:
      "Prioritize colors that already have enough visible pieces to finish. Avoid scattering moves that make the next match harder.",
    playerTips: [
      "Group visible colors first.",
      "Do not fill a container with a low-value move.",
      "Watch which color has the clearest path.",
      "Use mistakes as clues about missing space.",
    ],
    category: "Matching",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-111955/preview/caedeb3b4cc117a680fbe72378ff4d4bb492bdc9da27347d0bdeb517f29fe053?width=448",
    iframeUrl: playgamaIframeUrl("screw-match"),
    playgamaPageUrl: playgamaPageUrl("screw-match"),
    accent: "#ef4444",
    accentClass: "accent-red",
  },
  {
    slug: "bubble-blast",
    title: "Bubble Blast",
    shortTitle: "Bubble Blast",
    description: "Play Bubble Blast online, a Playgama match-3 bubble puzzle with colorful board-clearing decisions.",
    seoOverview:
      "Bubble Blast is a faster related pick for Water Match players who like color grouping and satisfying clears. It shifts from pouring to aiming, but the color-reading appeal remains.",
    howToPlay:
      "Aim at matching bubbles, connect colors, and clear the board before the layout closes down.",
    strategyGuide:
      "Look for shots that remove groups and open the next color cluster instead of popping isolated bubbles.",
    playerTips: [
      "Aim for connected groups.",
      "Open trapped colors early.",
      "Plan the next shot before firing.",
      "Use board clears to reset pressure.",
    ],
    category: "Bubble Puzzle",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-72/preview/d69e6c296dd5feca6b0af15e281b9eed56d21ed21eec786588bf6ae0194cfcdc?width=448",
    iframeUrl: playgamaIframeUrl("bubble-blast"),
    playgamaPageUrl: playgamaPageUrl("bubble-blast"),
    accent: "#0ea5e9",
    accentClass: "accent-blue",
  },
  {
    slug: "super-candy-jewels",
    title: "Super Candy Jewels",
    shortTitle: "Candy Jewels",
    description: "Play Super Candy Jewels online, a Playgama match puzzle with colorful swaps and quick clears.",
    seoOverview:
      "Super Candy Jewels gives Water Match visitors another bright color-matching loop. It is useful when players want a faster match puzzle after a slower sorting level.",
    howToPlay:
      "Match colorful pieces, trigger clears, and use board openings to create better combinations.",
    strategyGuide:
      "Scan for moves that create cascades or clear blocked areas rather than taking the smallest available match.",
    playerTips: [
      "Look for larger clears before small swaps.",
      "Clear blockers before chasing points.",
      "Use color clusters to create chain reactions.",
      "Pause when several matches are visible.",
    ],
    category: "Match 3",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-110667/preview/a60994430dbe72954cc03d0034d2edaa20055f019639a3b934c256ab1afcb2ff?width=448",
    iframeUrl: playgamaIframeUrl("super-candy-jewels"),
    playgamaPageUrl: playgamaPageUrl("super-candy-jewels"),
    accent: "#ec4899",
    accentClass: "accent-coral",
  },
  {
    slug: "diamant-match-3-sky-story",
    title: "Diamant: Match 3 Sky Story",
    shortTitle: "Diamant Match 3",
    description: "Play Diamant: Match 3 Sky Story online, a Playgama color-matching puzzle with jewel-clearing levels.",
    seoOverview:
      "Diamant: Match 3 Sky Story rounds out the Water Match library with another clean color puzzle. It emphasizes pattern recognition, smart swaps, and satisfying clears.",
    howToPlay:
      "Swap jewels to make matches, clear level goals, and keep the board open for better combinations.",
    strategyGuide:
      "Work near the level objective first. Color clears are strongest when they also open blocked sections of the board.",
    playerTips: [
      "Prioritize objective tiles.",
      "Set up larger matches when the board allows it.",
      "Use cascades to open new options.",
      "Avoid low-value swaps that close the board.",
    ],
    category: "Jewel Match",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-109799/preview/0568e3b78d29b283c6eaca36ed7459703ec20785fd273f90bef37e3f36017b1f?width=448",
    iframeUrl: playgamaIframeUrl("diamant-match-3-sky-story"),
    playgamaPageUrl: playgamaPageUrl("diamant-match-3-sky-story"),
    accent: "#f6b63d",
    accentClass: "accent-gold",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
