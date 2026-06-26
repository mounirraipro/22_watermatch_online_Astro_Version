export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  category: string;
  readTime: string;
  html: string;
};

export const articles = [
  {
    slug: "getting-started",
    title: "Getting Started with Water Match",
    description: "Learn the basic reading, pouring, and empty-cup habits that make Water Match easy to start and satisfying to replay.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["Water Match guide", "how to play Water Match", "water sort controls"],
    category: "Guide",
    readTime: "5 min read",
    html: `<p>Water Match is a browser puzzle site built around a simple sorting loop: mixed colors should become clean single-color cups. The main Playgama game loads directly in the page, so there is no account flow, app store, or installer between you and the first level.</p>
<h2>The first level</h2>
<p>Start by reading the visible top colors. A legal pour is not always a useful pour. The best early moves either combine matching colors, uncover a buried color, or preserve an empty cup for later.</p>
<h2>Why empty cups matter</h2>
<p>Empty cups are temporary space. If you fill them with random colors too quickly, the puzzle can lock into an awkward shape. Keep one open when possible and use it to reorganize colors that are blocking each other.</p>
<h2>How to practice</h2>
<p>Play a few levels slowly. After every pour, ask whether the move made a stack cleaner or only moved clutter to a new cup. That habit makes later levels much easier to read.</p>`,
  },
  {
    slug: "tips-and-tricks",
    title: "Water Match Tips and Tricks",
    description: "Practical Water Match tactics for cleaner pours, better empty-cup use, and fewer blocked color stacks.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["Water Match tips", "water sorting tips", "color sort strategy"],
    category: "Strategy",
    readTime: "7 min read",
    html: `<p>Good Water Match play is calm, not frantic. You are trying to reduce the number of mixed cups while keeping enough flexible space to solve the next knot.</p>
<h2>Finish one color when possible</h2>
<p>A complete color stack removes uncertainty from the board. If a color is close to done, prioritize pours that finish it without trapping another useful color underneath.</p>
<h2>Do not spend empty cups carelessly</h2>
<p>One empty cup can rescue a level. Two empty cups can untangle a difficult board. Protect that space until you have a clear reason to use it.</p>
<h2>Look under the top layer</h2>
<p>The visible top color is only part of the puzzle. Moves that reveal hidden layers often matter more than moves that merely move a color you already understand.</p>`,
  },
  {
    slug: "water-sort-strategy",
    title: "Water Sort Strategy for Cleaner Levels",
    description: "A focused Water Match strategy guide for players who want better planning, cleaner color stacks, and fewer dead-end pours.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["water sort strategy", "Water Match strategy", "color sorting puzzle guide"],
    category: "Strategy",
    readTime: "8 min read",
    html: `<p>Water sort puzzles reward patience because every pour changes your available space. A board that looks simple can become blocked if empty cups disappear too early, while a board that looks messy can open quickly when one color is finished.</p>
<h2>Map the colors first</h2>
<p>Before you pour, identify colors that appear on top of several cups and colors that are buried. Top colors are easy to combine; buried colors usually need empty-space planning.</p>
<h2>Use space as a tool</h2>
<p>An empty cup is not a destination by itself. It is a tool for exposing hidden layers, moving temporary colors, and finishing stacks. Use it with a purpose.</p>
<h2>Recover from blocked boards</h2>
<p>When the board is stuck, stop chasing every legal pour. Choose one color, free its layers, and try to complete it. Removing one color often creates enough room for the rest.</p>
<h2>Practice in short loops</h2>
<p>Try one session focused only on preserving empty cups, another focused on finishing colors, and another focused on exposing hidden layers. Isolating one habit makes improvement easier to notice.</p>`,
  },
] satisfies Article[];
