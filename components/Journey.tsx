"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowLeft, Check, Pause, Play } from "lucide-react";
import { content } from "@/content";
import Heart from "./Heart";
import Message from "./Message";
import Sky from "./Sky";

const steps = ["start", "hello", "letter", "memories", "regret", "promises", "ask", "message"] as const;

export default function Journey() {
  const [step, setStep] = useState(0);
  const [part, setPart] = useState(0); // position inside the letter or the photos
  const [seen, setSeen] = useState<string[]>([]);
  const [answer, setAnswer] = useState<"yes" | "time" | null>(null);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const now = steps[step];
  const letter = [...content.letter, `Yours, ${content.myName}`];
  const go = (n: number) => { setStep(n); setPart(0); };
  const next = () => {
    const last = now === "letter" ? letter.length : now === "memories" ? content.memories.length - 1 : 0;
    if (part < last) setPart(part + 1);
    else go(step + 1);
  };
  const toggle = () => { const a = audio.current; if (a?.paused) a.play().catch(() => setPlaying(false)); else a?.pause(); };
  const photo = content.memories[Math.min(part, content.memories.length - 1)];
  const label = now === "start" ? "Next" : now === "letter" && part === 0 ? "Open the letter" : "Next";

  return (
    <MotionConfig reducedMotion="user">
      <Sky />
      <main className="relative mx-auto flex h-dvh max-w-2xl flex-col px-5 py-4">
        <header className="flex items-center gap-3">
          <button aria-label="Go back" onClick={() => go(step - 1)} disabled={step === 0} className="cursor-pointer p-2 disabled:invisible"><ArrowLeft size={20} /></button>
          <div className="flex flex-1 gap-1" aria-hidden>
            {steps.map((s, i) => <span key={s} className={`h-0.5 flex-1 self-center rounded-full transition-colors duration-700 ${i <= step ? "bg-heart" : "bg-card"}`} />)}
          </div>
          <button aria-label={playing ? "Pause music" : "Play music"} onClick={toggle} className="cursor-pointer p-2">{playing ? <Pause size={20} /> : <Play size={20} />}</button>
          <audio ref={audio} src={content.music} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.section key={now} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -24, filter: "blur(8px)" }} transition={{ duration: 0.7 }} className="flex min-h-full flex-col items-center justify-center gap-6 py-4 text-center">
              {now === "start" && <>
                <Heart />
                <h1 className="title">Sorry Shammi, I never wanted to hurt you, you are too special to me and all I want is to see your beautiful smile again</h1>
              </>}
              {now === "hello" && <>
                <h2 className="title">Shammi</h2>
                <p className="max-w-md text-xl text-mute">I made this little world just for you. Not because a website can fix everything, but because there are things my heart wants to tell you.</p>
              </>}
              {now === "letter" && (part === 0 ? <>
                <motion.button aria-label="Open the letter" onClick={next} animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 4 }} className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-xl bg-paper shadow-[0_0_60px_#ff8fab66]">
                  <span className="absolute inset-x-0 top-0 h-24 bg-[#f6dccf] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                  <span className="absolute left-1/2 top-16 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-[#c22f55] text-2xl text-paper">♥</span>
                </motion.button>
                <h2 className="title">You’ve got a letter</h2>
              </> : (
                <motion.p key={part} initial={{ opacity: 0, rotateX: -60, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ duration: 0.8 }} aria-live="polite" className="w-full rounded-md bg-paper px-8 py-14 font-script text-3xl leading-relaxed text-ink shadow-[0_20px_60px_#0006]">{letter[part - 1]}</motion.p>
              ))}
              {now === "memories" && <>
                <h2 className="title"></h2>
                <motion.figure key={part} initial={{ opacity: 0, rotate: 8, scale: 0.9 }} animate={{ opacity: 1, rotate: -2, scale: 1 }} className="w-[min(18rem,38dvh)] rounded-md bg-paper p-3 text-ink shadow-[0_20px_60px_#0007]">
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-sm bg-[#f1d5da] text-ink">
                    {photo.src ? <Image src={photo.src} alt={photo.caption} fill sizes="300px" className="object-cover" /> : "Your photo here"}
                  </div>
                  <figcaption className="pt-3 font-script text-xl">{photo.caption}</figcaption>
                </motion.figure>
              </>}
              {now === "regret" && <>
                <p className="text-lg text-mute">What I wish I could take back</p>
                <h2 className="title">If I could go back to that moment, I would choose to understand you better, listen more carefully, and never make you feel the way I did.</h2>
              </>}
              {now === "promises" && <>
                <h2 className="title">My promises</h2>
                <p className="text-mute">Tap the ones you want to hold me to.</p>
                <div className="w-full space-y-3">
                  {content.promises.map((p) => (
                    <button key={p} aria-pressed={seen.includes(p)} onClick={() => setSeen(seen.includes(p) ? seen.filter((s) => s !== p) : [...seen, p])} className="btn soft flex w-full items-center justify-between gap-3 text-left">
                      {p}<Check size={20} className={seen.includes(p) ? "shrink-0 scale-150 text-heart transition-transform" : "shrink-0 opacity-30"} />
                    </button>
                  ))}
                </div>
              </>}
              {now === "ask" && <>
                <Heart className="w-20" />
                {answer === null && <>
                  <p className="max-w-md text-mute">I know an apology cannot erase what happened. But I hope you can see how much you mean to me, and how sincerely I want to make things right.</p>
                  <h2 className="title">Can you give me a chance to make things better?</h2>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button className="btn" onClick={() => setAnswer("yes")}>I forgive you ❤️</button>
                    
                  </div>
                </>}
                {answer && <p aria-live="polite" className="max-w-md text-2xl">{answer === "yes" ? content.forgiven : "Take all the time you need. I’ll respect your feelings. You mean too much to me for me to rush your heart."}</p>}
                {answer === "yes" && Array.from({ length: 30 }, (_, i) => (
                  <motion.span key={i} aria-hidden className="pointer-events-none fixed top-0 size-3 rounded-[100%_0] bg-heart" style={{ left: `${(i * 23) % 100}%` }} initial={{ y: -20 }} animate={{ y: "105dvh", rotate: 360 }} transition={{ duration: 3 + (i % 4), delay: (i % 10) / 8 }} />
                ))}
              </>}
              {now === "message" && <Message />}
            </motion.section>
          </AnimatePresence>
        </div>

        {now !== "message" && <footer className="flex justify-center pt-3"><button className="btn w-full max-w-xs" onClick={next}>{label}</button></footer>}
      </main>
    </MotionConfig>
  );
}
