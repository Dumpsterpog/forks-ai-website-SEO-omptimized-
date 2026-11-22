// Reviews students sent in, as they wrote them: nothing is translated or
// tidied, because a review rewritten is no longer the review someone left.
// Moved here from HomeLanding.jsx (TESTIMONIALS and TESTIMONIALS_INTL), in an
// order that mixes exams, countries and languages on the first screen.
//
// `tag` is only what the review itself says (the exam it names) or the
// country it came with; nothing is guessed from a name. The old handles, like
// counts and "2d ago" times are left out: they were never shown as anything a
// visitor could check, and read as made up next to a real review.
//
// Left out on purpose: the "Atharva" review (@atharva_codes). Atharva is the
// founder's name, and a founder's own words shown as a student review misleads
// visitors. Put it back only if it came from a different Atharva.

export const REVIEWS = [
  { name: "Vedha N", lang: "en", tag: "Board exams", text: "FORKSAI completely changed how I prep for board exams 😭🔥 the AI flashcards are insane, 100% recommend to everyone!!" },
  { name: "Lucie M.", lang: "fr", tag: "France", text: "FORKSAI m'aide énormément pour mes révisions. Les flashcards sont vraiment efficaces et les résumés me font gagner beaucoup de temps. 🔥" },
  { name: "Hrida N", lang: "en", tag: "NEET", text: "used forksai for my NEET prep and honestly the AI flashcards are insane... went from failing mocks to clearing them 😋✨" },
  { name: "Matej K", lang: "en", tag: "Matura · Croatia", text: "This is the best study app I have ever used!! I used it for my matura exams and the results were unbelievable 🔥🔥" },
  { name: "Emma L", lang: "en", tag: "GCSEs", text: "got 9 grade 9s with FORKSAI 😋 best study tool ever invented istg, my friends all use it now too!!" },
  { name: "Marija A.", lang: "hr", tag: "Croatia", text: "FORKSAI mi je potpuno promijenio način učenja. Flashcards i ponavljanje su mi stvarno pomogli da učim brže i bolje. Preporučujem! ✨" },
  { name: "Rohan K", lang: "en", tag: "Chemistry", text: "My chemistry marks jumped from 54% to 89% in one month. FORKSAI flashcards + consistent revision = pure magic 💯🔥" },
  { name: "Lena M", lang: "en", tag: "Abitur", text: "I used FORKSAI for my Abitur and it was unbelievably good 😭 the AI actually understands what I need to learn!!" },
  { name: "Ethan W.", lang: "en", tag: "United States", text: "FORKSAI completely changed how I study. I can turn my notes into flashcards in minutes and actually remember what I studied. 🔥" },
  { name: "Luka V", lang: "en", tag: "University · Croatia", text: "FORKSAI saved my university exams 😭 I study twice as fast now and actually remember everything. every Croatian student needs this!!" },
  { name: "Thomas R.", lang: "fr", tag: "France", text: "Franchement, FORKSAI est devenu indispensable pour mes études. Les résumés et les flashcards m'aident à retenir beaucoup plus facilement. 🚀" },
  { name: "Tomislav", lang: "en", tag: "Biology state exam", text: "I used FORKSAI for my biology state exam and passed on the first attempt. The spaced repetition is genuinely brilliant. ✨" },
  { name: "Rohan M.", lang: "en", tag: "India", text: "The spaced repetition feature is honestly amazing. I used to forget what I studied after a few days, but FORKSAI makes revision way more consistent. 💯" },
  { name: "Marco T", lang: "en", tag: "Final exams · Italy", text: "FORKSAI is incredible for studying!! I used it for my final exams and scored 98/100 😭🔥 I recommend it to every student" },
  { name: "Ivana P.", lang: "hr", tag: "Croatia", text: "Najbolja aplikacija za učenje koju sam koristila! Sve mi je puno preglednije i sada mogu ponavljati gradivo bez stresa. 💜" },
  { name: "Dev V", lang: "en", tag: "", text: "I was failing 3 subjects and someone told me to try FORKSAI. within 2 weeks my grades literally flipped. not joking 😭🙏" },
  { name: "Olivia M.", lang: "en", tag: "United States", text: "I started using FORKSAI before finals and it made revision so much easier. The flashcards are seriously one of my favorite features. 💯" },
  { name: "Camille D.", lang: "fr", tag: "France", text: "J'utilise FORKSAI presque tous les jours avant mes examens. L'interface est simple, rapide et les outils de révision sont vraiment utiles. ✨" },
  { name: "Arjun S.", lang: "en", tag: "India", text: "FORKSAI has made exam preparation way more organized for me. The flashcards and revision modes are honestly amazing. 🔥" },
  { name: "Ivan V", lang: "en", tag: "Croatia", text: "FORKSAI is a revolution in learning!! I use it every day and my grades have improved drastically. Recommend to everyone 🚀" },
  { name: "Ryan C.", lang: "en", tag: "United States", text: "The AI summaries save me so much time. Instead of spending hours organizing my notes, I can focus on actually learning the material. 🚀" },
  { name: "Antoine B.", lang: "fr", tag: "France", text: "FORKSAI m'a vraiment aidé à mieux organiser mes révisions. Les flashcards sont rapides à créer et beaucoup plus efficaces que mes anciennes méthodes. 🔥" },
  { name: "Rahul K.", lang: "en", tag: "India", text: "I used FORKSAI throughout my exam preparation and it made revision much faster. The AI flashcards are easily my favorite feature. 💯" },
  { name: "Ana K.", lang: "hr", tag: "Croatia", text: "FORKSAI mi je stvarno olakšao učenje. Sve je puno organiziranije, a flashcards su mi posebno korisne za brzo ponavljanje prije ispita. ✨" },
  { name: "Élodie R.", lang: "fr", tag: "France", text: "Je révise beaucoup plus facilement avec FORKSAI. Les résumés et les flashcards me permettent de gagner énormément de temps avant les examens. ✨" },
  { name: "Aditya R.", lang: "en", tag: "India", text: "FORKSAI made my exam preparation so much easier. I can turn long notes into useful flashcards and revise everything much faster. 🔥" },
  { name: "Maxime L.", lang: "fr", tag: "France", text: "Honnêtement, FORKSAI est l'un des meilleurs outils que j'ai utilisés pour mes études. Tout est simple, rapide et super bien organisé. 🚀" },
  { name: "Karan S.", lang: "en", tag: "India", text: "I started using FORKSAI during exam season and it completely changed my revision routine. The AI flashcards save me hours every week. 🚀" },
  { name: "Manon G.", lang: "fr", tag: "France", text: "Mes révisions sont devenues tellement plus simples depuis que j'utilise FORKSAI. Les flashcards IA sont incroyables pour mémoriser rapidement. 💯" },
  { name: "Louis P.", lang: "fr", tag: "France", text: "J'utilise FORKSAI pour préparer mes examens et ça m'aide énormément. Je passe moins de temps à faire mes fiches et plus de temps à apprendre. 🔥" },
  { name: "Clara V.", lang: "fr", tag: "France", text: "FORKSAI a complètement changé ma façon de réviser. Les flashcards sont personnalisées et les résumés sont vraiment pratiques. Je recommande à 100% ! ❤️" },
];

export const LANGS = [
  { key: "all", label: "All" },
  { key: "en", label: "English" },
  { key: "fr", label: "Français" },
  { key: "hr", label: "Hrvatski" },
];
