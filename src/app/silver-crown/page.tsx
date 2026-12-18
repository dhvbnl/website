import Share from "./share";

export const metadata = {
  title: "The Silver Crown Affair | Player briefing",
  description: "A casino gala, a charity prize and a murder. Read the story and learn how to play.",
};

export default function Briefing() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,#630818,#070506_70%)] px-5 py-10 text-[#fff5f5] print:bg-none print:text-black">
      <article className="mx-auto max-w-xl text-[17px] leading-relaxed">
        <header className="text-center">
          <svg aria-hidden="true" viewBox="0 0 84 54" className="mx-auto mb-5 w-20 text-[#ff5263] print:hidden" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 13 26 28 42 5 58 28 78 13 69 42H15Z M16 48H68 M27 42 26 28M57 42 58 28M42 21l5 8-5 8-5-8Z"/>
          </svg>
          <p className="text-xs uppercase tracking-[.26em] text-[#ff7684] print:text-black">Casino gala &nbsp; ♦ &nbsp; Player briefing</p>
          <h1 className="my-5 font-serif text-5xl leading-none sm:text-6xl">The Silver Crown<br/><em>Affair</em></h1>
        </header>
        <div className="space-y-4 print:hidden">
          <p>Dhruv brought together some of the biggest names in sports, music, technology and film for a private casino gala. The highlight of the night was supposed to be the unveiling of the Silver Crown, a $250,000 prize for charity.</p>
          <p>While the guests tried their luck at the tables, Dhruv discovered that <strong>all $250,000 had vanished.</strong> He was about to report the missing money when someone killed him in his private office.</p>
          <p className="font-serif text-2xl text-[#ff7684]">Tonight’s gala is now a murder mystery. The killer is still here, mingling with the guests.</p>
          <section className="border-y border-[#ed3049]/70 py-5">
            <h2 className="mb-2 font-serif text-3xl">Who killed Dhruv?</h2>
            <p>Identify the killer, uncover their motive and connect the clues that prove your case.</p>
            <p className="mt-4"><strong className="text-[#ff7684]">Don’t show your chit to other guests.</strong> Read your public clue aloud or explain it in your own words. Keep any private instructions to yourself.</p>
            <p className="mt-4">Once you have a suspect, write their name on the back of your card and give it to Dhruv.</p>
          </section>
        </div>
        <div className="hidden print:block"><Share /></div>
      </article>
    </main>
  );
}
