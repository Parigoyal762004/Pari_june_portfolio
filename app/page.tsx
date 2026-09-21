import ColdOpen from "@/components/ColdOpen";
import { Interval, NextSeason, Specials } from "@/components/Extras";
import Player, { type Seg } from "@/components/Player";
import Season from "@/components/Season";
import TopBar from "@/components/TopBar";
import { nextSeason, seasons } from "@/lib/content";

const segs: Seg[] = [
  ...seasons.map((s) => ({
    n: s.n,
    id: s.id,
    color: s.reel ?? s.color,
    label: `S${s.n}  ${s.name}, ${s.span}`,
  })),
  {
    n: nextSeason.n,
    id: nextSeason.id,
    color: "transparent",
    label: `S${nextSeason.n}  ${nextSeason.title}`,
    blank: true,
  },
];

// Where the year turns from working for other people to ZERO.
const beforeInterval = seasons.filter((s) => s.n <= 3);
const afterInterval = seasons.filter((s) => s.n > 3);

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <ColdOpen />
        {beforeInterval.map((s) => (
          <Season key={s.id} season={s} />
        ))}
        <Interval />
        {afterInterval.map((s) => (
          <Season key={s.id} season={s} />
        ))}
        <Specials />
        <NextSeason />
      </main>
      <Player segs={segs} />
    </>
  );
}
