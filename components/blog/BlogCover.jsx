// The drawing on each blog post: a small picture of what the post is about, on
// the post's own colour (lib/blogPosts.js). All drawn here at 400 by 250, so they
// stay sharp at any size and need no image files. Decorative: the title beside
// it says the same thing.
const INK = "#11002e";
const SOFT = "#D9D3E6";
const LIME = "#CCFF00";

const T = ({ x, y, s = 15, w = 600, c = INK, a = "start", children }) => <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} letterSpacing="-0.02em">{children}</text>;
const Card = ({ x, y, w, h, r = 16, f = "#fff" }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} />;
const Bar = ({ x, y, w, h = 8, f = SOFT }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={f} />;
const Line = ({ d, w = 4, c = INK, ...p }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...p} />;

const WAVE = [14, 30, 52, 24, 66, 40, 78, 34, 58, 26, 46, 18, 32, 12];
const ART = {
  "incident-test-accounts-january-2027": () => (
    <>
      <Card x={44} y={34} w={224} h={182} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><circle cx={74} cy={64 + i * 41} r={13} fill={i === 2 ? LIME : "#F1EEF7"} /><Bar x={98} y={56 + i * 41} w={[96, 78, 104, 86][i]} f={i === 2 ? INK : SOFT} /><Bar x={98} y={69 + i * 41} w={[60, 70, 52, 64][i]} h={6} />
          {i === 2 ? <Line d={`M232 ${64 + i * 41}l7 7 13-14`} /> : <Line d={`M234 ${57 + i * 41}l14 14m0-14l-14 14`} c="#C0563A" />}</g>
      ))}
      <path d="M312 122V98a24 24 0 0 1 48 0v24" fill="none" stroke={INK} strokeWidth="11" /><rect x={292} y={120} width={88} height={74} rx={16} fill={INK} /><circle cx={336} cy={151} r={9} fill={LIME} /><rect x={332} y={154} width={8} height={20} rx={4} fill={LIME} />
    </>
  ),
  "miso-new-voice-cartesia": () => (
    <>
      <path d="M150 74a18 18 0 0 1 18-18h180a18 18 0 0 1 18 18v84a18 18 0 0 1-18 18H176l-28 20 2-30z" fill="#fff" />
      {WAVE.map((h, i) => <rect key={i} x={174 + i * 12.6} y={116 - h / 2} width="6" height={h} rx="3" fill={i < 8 ? "#0A7A45" : SOFT} />)}
      <image href="/miso/still.webp" x="12" y="96" width="140" height="140" />
    </>
  ),
  "flashcard-reviews-that-quiz-you": () => (
    <>
      <Card x={70} y={28} w={260} h={194} />
      <T x={92} y={62} s={18} w={700}>What does insulin lower?</T>
      {["Blood glucose", "Heart rate", "Calcium", "Body heat"].map((o, i) => (
        <g key={o}><rect x={92} y={80 + i * 32} width={216} height={26} rx={9} fill={i ? "#F1EEF7" : LIME} /><T x={106} y={98 + i * 32} s={14}>{o}</T></g>
      ))}
    </>
  ),
  "flashcards-you-keep-forgetting": () => (
    <>
      <Card x={40} y={50} w={150} h={150} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Bar key={i} x={60} y={74 + i * 19} w={i === 5 ? 60 : 110 - (i % 3) * 12} />)}
      <Line d="M202 118C222 118 222 78 242 78M202 132C222 132 222 172 242 172" w={3.5} />
      <Card x={250} y={44} w={112} h={68} /><Bar x={268} y={66} w={76} /><Bar x={268} y={84} w={44} f={INK} />
      <Card x={250} y={138} w={112} h={68} /><Bar x={268} y={160} w={60} /><Bar x={268} y={178} w={70} f={INK} />
    </>
  ),
  "spaced-repetition-fitted-to-you": () => (
    <>
      <Card x={44} y={30} w={312} h={190} />
      <Line d="M72 56V192H330" w={2.5} c={SOFT} />
      <Line d="M72 62C110 128 176 168 326 182" w={4} c="#B9AFD0" strokeDasharray="2 10" />
      <Line d="M72 62C146 92 226 116 326 128" w={5} />
      <T x={326} y={116} s={15} w={700} a="end">You</T><T x={86} y={180} s={15} c="#6B5F85">Everyone</T>
    </>
  ),
  "set-your-exam-date-first": () => (
    <>
      <Card x={80} y={26} w={240} h={200} />
      <T x={102} y={60} s={18} w={700}>May</T>
      {Array.from({ length: 28 }, (_, i) => {
        const x = 113 + (i % 7) * 29, y = 86 + Math.floor(i / 7) * 34, on = i === 22;
        return <g key={i}>{on && <circle cx={x} cy={y - 5} r={16} fill={INK} />}<T x={x} y={y} s={14} w={on ? 700 : 500} c={on ? "#fff" : i > 22 ? "#A79FBA" : INK} a="middle">{i + 1}</T></g>;
      })}
    </>
  ),
  "remnote-vs-notion": () => (
    <>
      <Card x={34} y={44} w={158} h={162} /><T x={54} y={76} s={17} w={700}>RemNote</T>
      {[0, 1, 2].map((i) => <g key={i}><circle cx={60 + (i ? 14 : 0)} cy={98 + i * 20} r={3.5} fill={INK} /><Bar x={72 + (i ? 14 : 0)} y={94 + i * 20} w={92 - i * 16} /></g>)}
      <rect x={54} y={156} width={118} height={32} rx={9} fill={LIME} /><T x={66} y={177} s={14}>Flashcard</T>
      <Card x={208} y={44} w={158} h={162} /><T x={228} y={76} s={17} w={700}>Notion</T>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={228 + c * 41} y={92 + r * 33} width={36} height={28} rx={6} fill={r ? "#F1EEF7" : SOFT} />))}
    </>
  ),
  "ai-study-tool-nursing-students": () => (
    <>
      <Card x={112} y={34} w={252} h={180} />
      <T x={138} y={70} s={16}>1,000 mL over 8 hours</T><T x={138} y={94} s={16}>15 drops per mL</T>
      <rect x={138} y={116} width={200} height={74} rx={14} fill={LIME} /><T x={158} y={166} s={38} w={750}>31</T><T x={206} y={164} s={16}>drops a min</T>
      <Line d="M60 24V84" w={5} /><path d="M60 100c18 26 28 40 28 56a28 28 0 0 1-56 0c0-16 10-30 28-56z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    </>
  ),
  "best-flashcard-app-medical-school": () => (
    <>
      <Card x={40} y={32} w={320} h={118} />
      <Line d="M60 104H104C112 104 114 88 122 88S132 104 142 104H160L168 116 182 50 196 128 204 104H226C238 104 240 80 254 80S270 104 280 104H340" w={4.5} />
      <T x={122} y={78} s={14} a="middle">P</T><T x={204} y={60} s={14}>QRS</T><T x={254} y={70} s={14} a="middle">T</T>
      <rect x={40} y={164} width={320} height={52} rx={16} fill={INK} /><T x={62} y={196} s={17} c="#fff">P wave: the atria depolarise</T>
    </>
  ),
  "active-recall": () => (
    <>
      <Card x={56} y={50} w={288} h={150} />
      <T x={82} y={94} s={21} w={700}>The heart has</T>
      <rect x={82} y={112} width={104} height={46} rx={11} fill="#fff" stroke={INK} strokeWidth="3" strokeDasharray="7 7" />
      <T x={200} y={143} s={21} w={700}>chambers</T>
      <Line d="M100 146V126" w={3.5} />
    </>
  ),
  "exam-prep": () => (
    <>
      {Array.from({ length: 14 }, (_, i) => {
        const x = 36 + (i % 7) * 48, y = i < 7 ? 72 : 132, last = i === 13;
        return <g key={i}><rect x={x} y={y} width={42} height={50} rx={12} fill={last ? INK : "#fff"} />{last ? <T x={x + 21} y={y + 31} s={13} w={700} c="#fff" a="middle">Exam</T> : <T x={x + 21} y={y + 32} s={18} w={650} a="middle">{i + 1}</T>}</g>;
      })}
      <T x={36} y={54} s={18} w={700}>Two weeks</T>
    </>
  ),
  "study-schedule": () => (
    <>
      <Card x={38} y={34} w={324} h={184} />
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
        const h = [92, 70, 0, 104, 54, 80, 30][i], x = 62 + i * 41;
        return <g key={i}>{h ? <rect x={x} y={176 - h} width={28} height={h} rx={8} fill={i === 3 ? INK : "#FFB778"} /> : <rect x={x + 1.5} y={98} width={25} height={76} rx={8} fill="none" stroke="#B9AFD0" strokeWidth="2.5" strokeDasharray="5 6" />}<T x={x + 14} y={200} s={14} a="middle">{d}</T></g>;
      })}
    </>
  ),
  "fsrs-vs-sm2": () => (
    <>
      <Card x={36} y={42} w={328} h={76} /><T x={58} y={86} s={18} w={700}>SM-2</T>
      <Line d="M132 80H340" w={3} c={SOFT} />{[132, 148, 180, 244, 340].map((x) => <circle key={x} cx={x} cy={80} r={8} fill="#A99CC6" />)}
      <Card x={36} y={132} w={328} h={76} /><T x={58} y={176} s={18} w={700}>FSRS</T>
      <Line d="M132 170H340" w={3} c={SOFT} />{[132, 166, 226, 340].map((x) => <circle key={x} cx={x} cy={170} r={8} fill={INK} />)}
    </>
  ),
  "anki-alternative": () => (
    <>
      <path d="M62 40h96l34 34v126a14 14 0 0 1-14 14H62a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14z" fill="#fff" /><path d="M158 40l34 34h-24a10 10 0 0 1-10-10z" fill={SOFT} />
      <T x={68} y={78} s={17} w={700}>PDF</T>{[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={68} y={98 + i * 20} w={[104, 90, 104, 74, 96][i]} />)}
      {[0, 1, 2].map((i) => <g key={i}><rect x={216} y={44 + i * 58} width={140} height={48} rx={13} fill={i ? "#fff" : LIME} /><Bar x={234} y={60 + i * 58} w={88 - i * 12} f={i ? SOFT : INK} /><Bar x={234} y={75 + i * 58} w={52 + i * 14} f={i ? SOFT : INK} /></g>)}
    </>
  ),
  "how-to-make-anki-cards": () => (
    <>
      <Card x={62} y={30} w={276} h={190} /><path d="M62 126H338V204a16 16 0 0 1-16 16H78a16 16 0 0 1-16-16z" fill={INK} />
      <T x={86} y={66} s={15} c="#6B5F85">Front</T><T x={86} y={98} s={20} w={700}>Foot drop: which nerve?</T>
      <T x={86} y={158} s={15} c="#B9AFD0">Back</T><T x={86} y={190} s={20} w={700} c="#fff">Common fibular nerve</T>
    </>
  ),
};

export default function BlogCover({ slug, className }) {
  const Art = ART[slug] || ART["active-recall"];
  return <svg viewBox="0 0 400 250" className={className} aria-hidden="true" style={{ display: "block", width: "100%", height: "auto", fontFamily: "'DM Sans', sans-serif" }}><Art /></svg>;
}
