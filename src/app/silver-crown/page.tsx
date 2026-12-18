import localFont from "next/font/local";
import Share from "./share";
import s from "./poster.module.css";

const anton = localFont({src:"./anton-latin-400-normal.woff2"});
export const viewport = { themeColor: "#ff3926", viewportFit: "cover" } as const;
export const metadata = { title: "The Silver Crown Affair | Dhruv’s Casino Gala" };

function Spade() {
  const outline = "M180 6C145 71 6 123 6 220C6 304 111 345 165 269Q163 320 120 356H240Q197 320 195 269C249 345 354 304 354 220C354 123 215 71 180 6Z";
  return (
    <svg viewBox="0 0 360 362" aria-hidden="true" className={s.spade}>
      <defs><clipPath id="suit"><path d={outline}/></clipPath></defs>
      <path d={outline}/>
      <g clipPath="url(#suit)" stroke="var(--red)" fill="none" strokeWidth="2.2">
        {Array.from({length: 29}, (_,i) => (
          <ellipse key={i} style={{ animationDelay: `${i * 105 - 4800}ms` }} cx="180" cy={179+i*1.5} rx={46+i*5.7} ry={46+i*7.6} />
        ))}
      </g>
      <path fill="var(--red)" d="M167 202a31 31 0 1 1 26 0l12 61h-50Z" stroke="var(--ink)" strokeWidth="9"/>
    </svg>
  );
}

export default function Poster() {
  return (
    <main className={s.page}>
      <div className="print:hidden">
        <header className={s.cover}>
          <div className={s.wrap}>
            <div className={s.art}>
              <h1 className={anton.className}>The Silver<br/>Crown<br/>Affair</h1>
              <Spade />
            </div>
          </div>
        </header>
        <article className={s.wrap}>
          <div className={s.story}>
            <h2>Earlier tonight</h2>
            <div>
              <p>Stars from sports, music, tech and film gathered for Dhruv’s private casino gala. The highlight of the evening was supposed to be the Silver Crown, a $250,000 prize for charity.</p>
              <p>While his guests played cards, Dhruv discovered that every dollar of the prize money had vanished. He was about to report the theft when one of his guests killed him in his private office.</p>
            </div>
          </div>
          <section className={s.story}>
            <h2>Who killed Dhruv?</h2>
            <div>
              <p>Compare clues with the other guests to identify the killer and uncover their motive.</p>
              <p><strong>Don’t show anyone your chit.</strong> Read your public clue aloud or share it in your own words. Keep any private instructions to yourself.</p>
              <p>Once you’ve made up your mind, write your suspect’s name on the back of your chit and hand it to Dhruv.</p>
            </div>
          </section>
        </article>
      </div>
      <div className="hidden print:block"><Share /></div>
    </main>
  );
}
