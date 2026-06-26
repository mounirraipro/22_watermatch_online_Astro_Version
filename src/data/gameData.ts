export type GameFact = {
  label: string;
  value: string;
  detail: string;
};

export type GuideStep = {
  title: string;
  body: string;
};

export const gameFacts: GameFact[] = [
  {
    label: "Mode",
    value: "Water sorting",
    detail: "The main Playgama game is a colorful cup-sorting puzzle built around readable pours and clean logic.",
  },
  {
    label: "Controls",
    value: "Mouse and touch",
    detail: "Desktop players use pointer controls; mobile players use the touch controls inside the Playgama frame.",
  },
  {
    label: "Goal",
    value: "Separate colors",
    detail: "Move liquid between cups until every color is grouped cleanly and no mixed stacks remain.",
  },
];

export const howToPlaySteps: GuideStep[] = [
  {
    title: "Read the top colors",
    body: "Before pouring, scan the visible top layers and identify which colors already have a useful destination.",
  },
  {
    title: "Protect empty cups",
    body: "Empty cups are your flexible space. Use them to uncover buried colors instead of filling them too early.",
  },
  {
    title: "Build clean stacks",
    body: "Pour a color only when it helps create a full matching cup or unlocks another important move.",
  },
  {
    title: "Undo the knot",
    body: "If the board feels blocked, pause and free one color at a time rather than making every legal pour.",
  },
];

export const strategyTips: GuideStep[] = [
  {
    title: "Do not waste empty space",
    body: "An empty cup gives you options. Filling it with a random color usually makes the next three moves harder.",
  },
  {
    title: "Finish one color when possible",
    body: "A completed color removes uncertainty and opens the board for the remaining cups.",
  },
  {
    title: "Expose hidden layers",
    body: "Prioritize moves that reveal buried colors, especially when two or more cups are holding the same top color.",
  },
  {
    title: "Reset mentally before rushing",
    body: "Water sort puzzles reward patience. A short pause often finds a cleaner pour than the first legal move.",
  },
];
