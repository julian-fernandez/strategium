import { type CSSProperties, type ReactNode, useMemo, useRef } from "react";
import type { Datasheet } from "../../../shared/types";
import { cardSize, useCardFrame } from "./bindingPad";
import { Emblem } from "./Glyphs";
import {
  AbilitiesBlock,
  CompositionBlock,
  Rich,
  SectionBar,
  StatBadges,
  splitName,
  WargearOptionsBlock,
  WeaponTable,
} from "./parts";
import type { WargearItem } from "./printOrder";
import type { CardTheme } from "./themes";
import { type SharedFit, useFitText } from "./useFitText";

/**
 * 200 × 135 mm: the official card's proportions, centred on an A5 landscape
 * page. Printed, it bleeds out to the page's edges around that.
 */
export const CARD_MM = { width: 200, height: 135 };

/**
 * Widths the abilities column may take. The official proportion comes first,
 * so it wins ties; 56 mm is for weapon-heavy cards whose left column overflows,
 * 104 and 116 mm for long abilities beside a short weapons list.
 */
export const SIDE_WIDTHS = [68, 80, 92, 56, 104, 116];

/** The fine diagonal lines over a faction's colour, on headers and the cover. */
export const HATCH =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='6'%3E%3Cpath d='M0 6L6 0' stroke='%23000' stroke-opacity='0.12' stroke-width='1'/%3E%3C/svg%3E\")";

export function CardShell({
  theme,
  header,
  children,
  keywords,
  keywordsLabel = "Keywords",
  factionKeywords,
}: {
  theme: CardTheme;
  header: ReactNode;
  children: ReactNode;
  keywords: string[];
  /** What the footer's left strip lists; the army rules card lists its detachments there. */
  keywordsLabel?: string;
  factionKeywords: string[];
}) {
  // Printed, the card fills its page and is bound along one edge: the header and footer
  // bands run on to the paper's edge, and only what's in them, and the body between, keep in.
  const { bleed, inset: pad, flush } = useCardFrame();
  const style = {
    "--accent": theme.accent,
    ...cardSize(CARD_MM.width, CARD_MM.height, bleed),
  } as CSSProperties;
  return (
    <article
      className={`flex flex-col overflow-hidden bg-paper font-card text-card-ink ${flush ? "" : "rounded-[2mm]"}`}
      style={style}
    >
      {/* Grows past 38 mm only for a unit with more stat lines than fit; the body gives way. */}
      <header
        data-ink="band"
        className="relative flex shrink-0 overflow-hidden text-white"
        style={{
          backgroundColor: theme.header,
          backgroundImage: HATCH,
          minHeight: `${38 + pad.top}mm`,
        }}
      >
        <div
          className="relative flex min-w-0 flex-1"
          style={{ margin: `${pad.top}mm ${pad.right}mm 0 ${pad.left}mm` }}
        >
          {header}
        </div>
      </header>
      <div
        className="flex min-h-0 flex-1 flex-col"
        style={{ margin: `0 ${pad.right}mm 0 ${pad.left}mm` }}
      >
        {children}
      </div>
      <footer
        data-ink="footer"
        className="flex shrink-0 items-center gap-[3mm] bg-card-footer font-condensed text-[6.5pt] uppercase text-white"
        style={{
          height: `${9 + pad.bottom}mm`,
          padding: `0 ${3 + pad.right}mm ${pad.bottom}mm ${3 + pad.left}mm`,
        }}
      >
        <p className="min-w-0 flex-1 leading-tight">
          {keywords.length ? (
            <>
              <span className="font-bold text-white/70">{keywordsLabel}: </span>
              {keywords.join("; ")}
            </>
          ) : null}
        </p>
        <span
          data-ink="box"
          className="flex h-[6mm] w-[6mm] rotate-45 items-center justify-center border border-white/60"
          style={{ backgroundColor: theme.header }}
        >
          <Emblem className="h-[4mm] w-[4mm] -rotate-45" strokeWidth={2.5} />
        </span>
        <p className="leading-tight">
          <span className="block text-[5.5pt] font-bold text-white/70">Faction keywords</span>
          <span className="font-bold">{factionKeywords.join(", ")}</span>
        </p>
      </footer>
    </article>
  );
}

/** "#2" after the unit name, in the same white box as the stats so it reads across the table. */
export function UnitNumber({ value }: { value: number }) {
  return (
    <span
      data-ink="box"
      className="ml-[2mm] inline-flex h-[0.95em] items-center rounded-[1mm] bg-white px-[1.2mm] align-[0.05em] text-[0.8em] text-[#2b2b29]"
    >
      #{value}
    </span>
  );
}

export function DatasheetCard({
  sheet,
  number,
  theme,
  fontsReady,
}: {
  sheet: Datasheet;
  /** Set when another unit in the army has the same name. */
  number?: number;
  theme: CardTheme;
  fontsReady: boolean;
}) {
  const [title, suffix] = splitName(sheet.name);
  const body = useFitText<HTMLDivElement>(7.6, 5, sheet, fontsReady, SIDE_WIDTHS);
  const name = useFitText<HTMLHeadingElement>(20, 11, `${sheet.name}#${number}`, fontsReady);
  const legend = useFitText<HTMLParagraphElement>(6.4, 4.8, sheet.legend, fontsReady);

  return (
    <CardShell
      theme={theme}
      keywords={sheet.keywords}
      factionKeywords={sheet.factionKeywords}
      header={
        <>
          <div className="relative z-10 flex w-[96mm] shrink-0 flex-col justify-between px-[4mm] py-[3mm]">
            <h2
              ref={name}
              className="h-[9mm] shrink-0 overflow-hidden font-condensed font-extrabold uppercase leading-none"
              style={{ fontSize: "calc(var(--fit) * 1pt)" }}
            >
              {title}
              {suffix ? <span className="ml-[1.5mm] text-[0.55em] font-bold">{suffix}</span> : null}
              {number ? <UnitNumber value={number} /> : null}
            </h2>
            {/* Three stat lines at full size would push the name out of the band. */}
            <StatBadges stats={sheet.stats} size={sheet.stats.length > 2 ? "small" : "full"} />
          </div>
          <div
            data-ink="watermark"
            className="pointer-events-none absolute left-[96mm] top-0 flex h-full w-[42mm] items-center justify-center text-white/25"
          >
            <Emblem className="h-[26mm] w-[26mm]" />
          </div>
          <p
            ref={legend}
            className="absolute right-[3mm] top-[3mm] h-[32mm] w-[58mm] overflow-hidden text-right italic leading-snug text-white/90"
            style={{ fontSize: "calc(var(--fit) * 1pt)" }}
          >
            {sheet.legend}
          </p>
        </>
      }
    >
      <div
        ref={body}
        className="grid min-h-0 flex-1 grid-cols-[1fr_var(--side,68mm)] gap-[2.5mm] overflow-hidden p-[2.5mm]"
        style={{ fontSize: "calc(var(--fit) * 1pt)" }}
      >
        <div data-fit-column className="flex min-h-0 flex-col gap-[1.5mm] overflow-hidden">
          <WeaponTable rows={sheet.ranged} melee={false} />
          <WeaponTable rows={sheet.melee} melee />
          {sheet.attachTo ? (
            <div>
              <SectionBar title={sheet.attachTo.title} />
              <p className="px-[1.6mm] pt-[0.9mm] leading-snug">
                <Rich html={sheet.attachTo.html} />
              </p>
            </div>
          ) : null}
        </div>
        <div
          data-fit-column
          className="flex min-h-0 flex-col gap-[1.5mm] overflow-hidden border-l border-paper-rule pl-[2.5mm]"
        >
          <AbilitiesBlock sheet={sheet} />
          <CompositionBlock sheet={sheet} />
        </div>
      </div>
    </CardShell>
  );
}

/**
 * The back of a full datasheet, as on the official cards: every other weapon
 * the unit could take, with its profile, and its wargear options. A unit with
 * more than a page holds carries on over the next ("Wargear · 2 of 3").
 */
export function WargearCard({
  sheet,
  items,
  part,
  parts,
  number,
  theme,
  fontsReady,
  onSpill,
}: {
  sheet: Datasheet;
  /** This page's share of the unit's wargear. */
  items: WargearItem[];
  part: number;
  parts: number;
  number?: number;
  theme: CardTheme;
  fontsReady: boolean;
  /** Even the smallest type doesn't fit: the unit's wargear needs another page. */
  onSpill: () => void;
}) {
  const [title, suffix] = splitName(sheet.name);
  const ranged = items.flatMap((item) => (item.kind === "ranged" ? [item.row] : []));
  const melee = items.flatMap((item) => (item.kind === "melee" ? [item.row] : []));
  const options = items.flatMap((item) => (item.kind === "option" ? [item.html] : []));
  const weapons = ranged.length + melee.length > 0;
  // Weapons on the left and options beside them; with no options, ranged beside melee.
  // Anything alone takes the width.
  const columns: ReactNode[] = [];
  if (weapons && options.length) {
    columns.push(
      <>
        <WeaponTable rows={ranged} melee={false} />
        <WeaponTable rows={melee} melee />
      </>,
      <WargearOptionsBlock options={options} />,
    );
  } else if (weapons) {
    if (ranged.length) columns.push(<WeaponTable rows={ranged} melee={false} />);
    if (melee.length) columns.push(<WeaponTable rows={melee} melee />);
  } else {
    columns.push(<WargearOptionsBlock options={options} />);
  }
  const content = useMemo(() => ({ sheet, part, parts }), [sheet, part, parts]);
  const spill = useRef(onSpill);
  spill.current = onSpill;
  const shared = useMemo<SharedFit>(
    () => ({ onFit: (_size, spills) => (spills ? spill.current() : undefined) }),
    [],
  );
  const body = useFitText<HTMLDivElement>(
    7.6,
    5,
    content,
    fontsReady,
    columns.length > 1 ? WARGEAR_SIDE_WIDTHS : undefined,
    shared,
  );
  const name = useFitText<HTMLHeadingElement>(20, 11, `${sheet.name}#${number}`, fontsReady);

  return (
    <CardShell
      theme={theme}
      keywords={sheet.keywords}
      factionKeywords={sheet.factionKeywords}
      header={
        <>
          <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-center px-[4mm] py-[3mm]">
            <p className="font-condensed text-[7pt] font-bold uppercase tracking-[0.18em] text-white/75">
              {parts > 1 ? `Wargear · ${part} of ${parts}` : "Wargear"}
            </p>
            <h2
              ref={name}
              className="h-[9mm] shrink-0 overflow-hidden font-condensed font-extrabold uppercase leading-none"
              style={{ fontSize: "calc(var(--fit) * 1pt)" }}
            >
              {title}
              {suffix ? <span className="ml-[1.5mm] text-[0.55em] font-bold">{suffix}</span> : null}
              {number ? <UnitNumber value={number} /> : null}
            </h2>
          </div>
          <Emblem
            watermark
            className="mr-[8mm] h-[24mm] w-[24mm] shrink-0 self-center text-white/25"
          />
        </>
      }
    >
      <div
        ref={body}
        className={`grid min-h-0 flex-1 gap-[2.5mm] overflow-hidden p-[2.5mm] ${
          columns.length > 1 ? "grid-cols-[1fr_var(--side,92mm)]" : "grid-cols-1"
        }`}
        style={{ fontSize: "calc(var(--fit) * 1pt)" }}
      >
        {columns.map((column, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: the columns are fixed places, left and right.
            key={index}
            data-fit-column
            className={`flex min-h-0 flex-col gap-[1.5mm] overflow-hidden ${
              index > 0 ? "border-l border-paper-rule pl-[2.5mm]" : ""
            }`}
          >
            {column}
          </div>
        ))}
      </div>
    </CardShell>
  );
}

/** Widths the right-hand column may take beside the left, half the body first. */
const WARGEAR_SIDE_WIDTHS = [92, 80, 104, 68, 116];
