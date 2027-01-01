"use client";

// The landing page's "Miso teaches it" board: Miso draws an action potential
// the way the AI tutor teaches a section, one step at a time, saying each
// step beside the board, then asks a check question, and starts again. It
// plays only while the board is on screen; with reduced motion on it shows
// the finished board and the question, still.

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useStill } from "@/lib/useStill";
import Miso from "@/components/maintenance/Miso";

const CHALK = "#F3F0FA";
const DIM = "#8C82A6";
const LIME = "#CCFF00";
const NA = "#FFB86B";
const K = "#8FB4FF";
const FONT = "'DM Sans', sans-serif";

// What Miso says at each step, and when the step starts (ms from the top).
const STEPS = [
  { at: 0, say: "At rest, the inside of a neuron sits at about -70 mV." },
  { at: 3000, say: "Past threshold, Na⁺ channels open. Na⁺ rushes in, and the voltage spikes to +40 mV." },
  { at: 7000, say: "Then Na⁺ channels close and K⁺ channels open. K⁺ flows out and pulls the voltage back down." },
  { at: 11000, say: "It overshoots below rest for a moment. That's hyperpolarisation, and why the neuron can't fire again straight away." },
  { at: 15200, say: "Quick check: which ion makes the spike?" },
  { at: 17600, say: "Right. Na\u207a flowing in is what drives the voltage up." },
];
const LAST = STEPS.length - 1;
const LOOP_MS = 22000;

const MotionPath = motion.path;
const MotionG = motion.g;
const MotionDiv = motion.div;

// Draws itself once its step comes.
function Stroke({ show, d, color = CHALK, width = 3.5, delay = 0, duration = 1.4, dash }) {
  return (
    <MotionPath
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      initial={false}
      animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
      transition={{ pathLength: { duration: show ? duration : 0.2, delay: show ? delay : 0, ease: "easeInOut" }, opacity: { duration: 0.2, delay: show ? delay : 0 } }}
    />
  );
}

function Write({ show, delay = 0, children }) {
  return (
    <MotionG initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }} transition={{ duration: 0.35, delay: show ? delay : 0 }}>
      {children}
    </MotionG>
  );
}

export default function TutorBoardDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const still = useStill();
  const [step, setStep] = useState(-1);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (still || !inView) return undefined;
    const timers = STEPS.map((s, i) => setTimeout(() => setStep(i), s.at + 300));
    timers.push(setTimeout(() => { setStep(-1); setRound((r) => r + 1); }, LOOP_MS));
    return () => timers.forEach(clearTimeout);
  }, [inView, still, round]);

  const shown = still ? LAST : step;
  const say = shown >= 0 ? STEPS[shown].say : "";
  const s = (n) => shown >= n;

  return (
    <div ref={ref} className="tutor-board" style={{ display: "flex", gap: 28, alignItems: "stretch", width: "100%" }}>
      <div style={{ flex: "1 1 560px", minWidth: 0, borderRadius: 22, background: "#1E1240", padding: "18px 18px 10px", boxSizing: "border-box", position: "relative" }}>
        <svg viewBox="0 0 560 340" width="100%" role="img" aria-label="Miso drawing an action potential: rest at -70 mV, a spike to +40 mV as sodium flows in, a fall as potassium flows out, and a dip below rest" style={{ display: "block" }}>
          {/* Axes */}
          <Stroke show={s(0)} d="M64 18V312H540" color={DIM} width={2.5} duration={0.9} />
          <Write show={s(0)} delay={0.4}>
            <text x="22" y="22" fill={DIM} fontFamily={FONT} fontSize="15" fontWeight="600">mV</text>
            <text x="466" y="334" fill={DIM} fontFamily={FONT} fontSize="15" fontWeight="600">time (ms)</text>
          </Write>
          {/* Resting line */}
          <Stroke show={s(0)} d="M64 260H540" color={DIM} width={2} dash="3 9" delay={0.6} duration={1} />
          <Write show={s(0)} delay={1.1}>
            <text x="6" y="265" fill={CHALK} fontFamily={FONT} fontSize="15" fontWeight="700">-70</text>
          </Write>
          {/* The trace, one part a step */}
          <Stroke show={s(0)} d="M64 260H150C163 260 170 250 178 236" delay={1.3} duration={1.2} />
          <Stroke show={s(1)} d="M178 236C186 200 192 80 204 40" color={NA} width={4.5} duration={1.1} />
          <Write show={s(1)} delay={1}>
            <text x="216" y="40" fill={CHALK} fontFamily={FONT} fontSize="16" fontWeight="800">+40 mV</text>
          </Write>
          <Stroke show={s(1)} d="M150 190V110M140 122L150 108L160 122" color={NA} width={3} delay={1.4} duration={0.7} />
          <Write show={s(1)} delay={1.9}>
            <text x="96" y="100" fill={NA} fontFamily={FONT} fontSize="17" fontWeight="800">Na&#8314; in</text>
          </Write>
          <Stroke show={s(2)} d="M204 40C214 70 226 230 240 280" color={K} width={4.5} duration={1.3} />
          <Stroke show={s(2)} d="M268 110V190M258 178L268 192L278 178" color={K} width={3} delay={1.4} duration={0.7} />
          <Write show={s(2)} delay={1.9}>
            <text x="284" y="160" fill={K} fontFamily={FONT} fontSize="17" fontWeight="800">K&#8314; out</text>
          </Write>
          <Stroke show={s(3)} d="M240 280C262 296 290 262 320 260H540" duration={1.4} />
          <Stroke show={s(3)} d="M224 290C228 305 256 308 271 298C281 290 275 278 260 276" color={LIME} width={3} delay={1.2} duration={0.9} />
          <Write show={s(3)} delay={1.9}>
            <text x="290" y="300" fill={LIME} fontFamily={FONT} fontSize="15.5" fontWeight="700">hyperpolarised</text>
          </Write>
          {/* The rule, written and underlined */}
          <Write show={s(3)} delay={2.6}>
            <text x="330" y="92" fill={CHALK} fontFamily={FONT} fontSize="17" fontWeight="700">Na&#8314; in = up</text>
            <text x="330" y="120" fill={CHALK} fontFamily={FONT} fontSize="17" fontWeight="700">K&#8314; out = down</text>
          </Write>
          <Stroke show={s(3)} d="M328 132C380 138 440 138 482 130" color={LIME} width={3} delay={3.2} duration={0.7} />
        </svg>
      </div>

      {/* Miso, saying the step */}
      <div className="tutor-say" style={{ flex: "0 1 300px", minWidth: 240, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12, textAlign: "left" }}>
        <div style={{ minHeight: 150, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 10 }}>
          <AnimatePresence mode="wait">
            {say && (
              <MotionDiv
                key={shown}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                style={{ padding: "14px 16px", borderRadius: "18px 18px 18px 4px", background: CHALK, color: "#11002e", fontFamily: FONT, fontSize: 16, lineHeight: 1.45, fontWeight: 500 }}
              >
                {say}
              </MotionDiv>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {shown >= 4 && (
              <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: 0.5 }} style={{ display: "flex", gap: 8 }}>
                {["Na\u207a", "K\u207a"].map((ion, i) => {
                  const right = i === 0 && shown === LAST;
                  return (
                    <span key={ion} style={{ flex: 1, height: 44, display: "grid", placeItems: "center", borderRadius: 12, border: `2px solid ${right ? LIME : DIM}`, background: right ? LIME : "transparent", color: right ? "#11002e" : CHALK, fontFamily: FONT, fontWeight: 800, fontSize: 16, transition: "background .3s, color .3s, border-color .3s" }}>{ion}</span>
                  );
                })}
              </MotionDiv>
            )}
          </AnimatePresence>
        </div>
        <Miso mood={shown === LAST ? "happy" : "think"} size={130} title="" />
      </div>
    </div>
  );
}
