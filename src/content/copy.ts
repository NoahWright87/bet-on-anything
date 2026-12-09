/**
 * Site copy: the words people read on Bet on Anything, kept in one place so they
 * are easy to find and rewrite.
 *
 * Every entry says who wrote it:
 *   - `author: "ai"`   — drafted by an AI assistant. Fair game for a rewrite.
 *   - `author: "noah"` — written (or rewritten and approved) by Noah. Leave it alone.
 *
 * When Noah rewrites an entry, change its `text` and flip `author` to "noah".
 * If he reads an AI entry and is happy with it as is, flipping `author` is enough.
 * New copy goes here too, marked "ai" until he's had a go at it.
 *
 * Not in here (yet), and not marked:
 *   - Game controls and form bits: button labels (JOIN, HOST, BET, PLACE BET...),
 *     input labels, validation messages, nav labels and the bet banners.
 *   - `shared/` (betting rules and the Worker's error messages, incl. "Not that").
 *   - `src/data/*` is left alone while an open PR is deleting it.
 *
 * Plain data only: no React, no imports, so tools and tests can read it.
 */

export type Author = "ai" | "noah";

export interface CopyEntry {
  readonly author: Author;
  readonly text: string;
}

export const COPY = {
  site: {
    /** Page title, header and About heading. Noah named the project in his first commits. */
    name: { author: "noah", text: "Bet on Anything" },
    metaDescription: { author: "ai", text: "Make friendly wagers on anything, with friends." },
    /** Footer icon tooltips (also their aria-labels). */
    footerLinks: {
      netlify: { author: "ai", text: "Powered by Netlify" },
      cloudflare: { author: "ai", text: "Runs on Cloudflare" },
      github: { author: "ai", text: "View source on GitHub" },
    },
  },

  home: {
    whatIsThis: { author: "ai", text: "What is this?" },
    /** Paragraphs are split on a blank line; `*word*` is shown in italics. */
    whatIsThisBody: {
      author: "noah",
      text: [
        "Ever find yourself watching a show and making predictions about what will happen? Time to put your (virtual) money where your mouth is!",
        "Invite your friends, family, coworkers, whoever and Bet on *Anything*! Which reality TV contestant gets eliminated next? How many pharmaceutical ads will be in the next commercial break? Will Gordon Ramsay yell \"IT'S RAW!\" about fish or beef? You tell me!",
        "It's all the fun of sports betting without the crippling financial realities of a gambling addiction. Place your bets, and finally prove how good you are at predicting things!",
      ].join("\n\n"),
    },
  },

  about: {
    eyebrow: { author: "ai", text: "About" },
    cardTitle: { author: "ai", text: "What is this?" },
    body: {
      author: "ai",
      text: "A tiny side project for making friendly wagers with friends. Create a table, share the room code, and keep score. It's a work in progress.",
    },
    /** `{noah}` and `{design}` become links. */
    credit: { author: "ai", text: "A side project by {noah}, styled with {design}." },
  },

  history: {
    eyebrow: { author: "ai", text: "History" },
    heading: { author: "ai", text: "Past bets" },
    emptyTitle: { author: "ai", text: "Nothing here yet" },
    emptyBody: { author: "ai", text: "Settled bets will show up here once tables can be saved." },
  },

  table: {
    missingTitle: { author: "ai", text: "No such table" },
    missingBody: {
      author: "ai",
      text: "Check the room code with whoever is hosting, or start a table of your own.",
    },
    joining: { author: "ai", text: "Joining the table…" },
    closedTitle: { author: "ai", text: "This table is closed" },
    closedBody: { author: "ai", text: "No new bets, but any open bets can still be settled." },
    noBets: { author: "ai", text: "No bets yet. Tap BET to start one." },
  },

  namePrompt: {
    title: { author: "ai", text: "What's your name?" },
    hint: {
      author: "ai",
      text: "Your friends will see this on your chips and bets. Use the same name next time to keep your seat.",
    },
  },

  /** The guess dialog, opened from a chip on a bet. */
  option: {
    notThatHelp: { author: "ai", text: "Wins if none of the guesses do." },
    /** `{n}` is the house's chips on "Not that". */
    notThatHouse: { author: "ai", text: "The house has put in {n}." },
    notThatRisk: { author: "ai", text: "Risky: more guesses can be added later." },
    /** `{n}` is how many people must agree. */
    settleHelp: {
      author: "ai",
      text: "{n} different people need to agree before chips are paid out. Mark more than one guess for a tie.",
    },
  },

  /** Host-only, from the avatar menu. */
  tableSettings: {
    help: {
      author: "ai",
      text: "Every time someone bets on a guess, the house adds free chips to “Not that”: a percentage of that bet, but at least the minimum. The more people bet, the bigger the pot for whoever wins. Set both to 0 for no free chips. Applies to open bets.",
    },
    closeConfirmTitle: { author: "ai", text: "Close this table?" },
    closeConfirmBody: {
      author: "ai",
      text: "Nobody can place new bets afterward. Open bets can still be settled.",
    },
  },
} as const satisfies CopyTree;

/** Any nesting of entries, arrays of entries and groups. */
type CopyTree = { readonly [key: string]: CopyEntry | readonly CopyEntry[] | CopyTree };

/** Fill `{name}` placeholders: `fill(COPY.option.settleHelp, { n: 2 })`. */
export function fill(entry: CopyEntry, values: Record<string, string | number>): string {
  return entry.text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  );
}

/**
 * Like `fill`, but the values can be anything (links, say) and come back as a list of
 * pieces to render: `fillParts(COPY.about.credit, { noah: <Link key="noah" .../> })`.
 */
export function fillParts<T>(entry: CopyEntry, values: Record<string, T>): (string | T)[] {
  return entry.text
    .split(/(\{\w+\})/)
    .filter((piece) => piece !== "")
    .map((piece) => {
      const name = /^\{(\w+)\}$/.exec(piece)?.[1];
      return name !== undefined && name in values ? values[name] : piece;
    });
}
