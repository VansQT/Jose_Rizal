import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroBg from "@/assets/target-hero.png";
import worksBg from "@/assets/target-feature-works.png";
import storyBg from "@/assets/target-feature-story.png";
import novelsBg from "@/assets/target-feature-novels.png";
import frame from "@/assets/target-rizal-hero-portrait.png";
import statue from "@/assets/target-rizal-statue.png";
import collage from "@/assets/target-info-collage.png";
import mysteryFact from "@/assets/target-fact-mystery.png";
import novelFact from "@/assets/target-fact-novel.png";
import kulamFact from "@/assets/target-fact-kulam.png";
import challengeCollage from "@/assets/target-challenge-collage.png";
import challengeBoy from "@/assets/target-character.png";
import challengeGirl from "@/assets/target-character-girl.png";
import challengeRedBoy from "@/assets/target-character-boy-red.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Jose Rizal - Home | Rizal ph" },
      {
        name: "description",
        content:
          "Study the life, writings, novels, reforms, exile, and legacy of Dr. Jose Rizal, national hero of the Philippines.",
      },
      { property: "og:title", content: "Dr. Jose Rizal - Home" },
      {
        property: "og:description",
        content: "An educational tribute to the life, works, and legacy of Jose Rizal.",
      },
      { property: "og:image", content: heroBg },
      { name: "twitter:image", content: heroBg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSlider />
      <RizalInfo />
      <DidYouKnow />
      <FactPanels />
      <LearningOverview />
      <Challenge />
    </>
  );
}

type HeroSlide = {
  image: string;
  title: string;
  subtitle: string;
  body: string;
  cta: string;
  to: "/" | "/works" | "/novels" | "/story";
};

const heroSlides: HeroSlide[] = [
  {
    image: heroBg,
    title: "DR. JOSE RIZAL",
    subtitle: "Jose Protacio Rizal Mercado y Alonso Realonda",
    body:
      "Physician, novelist, linguist, artist, reformist, and martyr. Rizal used scholarship and literature to expose injustice and to imagine a Filipino nation rooted in dignity, education, and civic responsibility.",
    cta: "Read More",
    to: "/story",
  },
  {
    image: worksBg,
    title: "LETTERS & POEMS",
    subtitle: "Essays, correspondence, poetry, and reform writings",
    body:
      "Rizal's writings reveal how carefully he argued for reform. His poems, letters, essays, and annotations show a thinker who believed that truth, education, and historical memory could awaken a people.",
    cta: "Explore",
    to: "/works",
  },
  {
    image: storyBg,
    title: "STORY OF JOSE RIZAL",
    subtitle: "From Calamba to Europe, Dapitan, and Bagumbayan",
    body:
      "Follow Rizal's journey through family, education, travel, reform work, exile, trial, and martyrdom. His life helps explain how ideas can become a force for national change.",
    cta: "Explore",
    to: "/story",
  },
  {
    image: novelsBg,
    title: "NOVELS OF JOSE RIZAL",
    subtitle: "Noli Me Tangere and El Filibusterismo",
    body:
      "The two novels gave memorable form to the abuses of colonial society. They remain central texts for understanding Philippine nationalism, reform, conscience, and revolution.",
    cta: "Explore",
    to: "/novels",
  },
];

function HeroSlider() {
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];

  const move = (direction: -1 | 1) => {
    setActive((current) => (current + direction + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative h-[560px] overflow-hidden bg-rizal-blue md:h-[580px]">
      <img
        src={slide.image}
        alt=""
        width={1600}
        height={679}
        className="absolute inset-0 h-full w-full object-cover object-left transition-smooth md:object-center"
      />
      <div className="absolute inset-0 bg-black/5" />
      <div className="relative z-10 flex h-full items-start px-5 pt-12 text-center text-white md:items-center md:px-16 md:pt-0">
        <div className="ml-auto max-w-[760px] md:mr-6">
          <h1 className="font-display text-[30px] font-black leading-tight tracking-[0.03em] text-white md:text-7xl">
            {slide.title}
          </h1>
          <h2 className="mt-3 font-serif-body text-lg font-bold leading-tight text-white md:text-4xl">
            {slide.subtitle}
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] font-serif-body text-[13px] font-bold leading-relaxed text-white md:text-lg">
            {slide.body}
          </p>
          <Link
            to={slide.to}
            className="mt-5 inline-flex rounded-[8px] bg-gold px-10 py-3 font-serif-body text-base font-black text-white shadow-gold transition-smooth hover:-translate-y-0.5 md:mt-6 md:translate-x-[210px] md:px-8"
          >
            {slide.cta}
          </Link>
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous slide"
        className="absolute left-9 top-1/2 z-20 hidden h-0 w-0 -translate-y-1/2 border-y-[13px] border-r-[13px] border-y-transparent border-r-gold/60 md:block"
        onClick={() => move(-1)}
      />
      <button
        type="button"
        aria-label="Next slide"
        className="absolute right-9 top-1/2 z-20 hidden h-0 w-0 -translate-y-1/2 border-y-[13px] border-l-[13px] border-y-transparent border-l-gold/60 md:block"
        onClick={() => move(1)}
      />
      <HeroWaves />
    </section>
  );
}

function HeroWaves() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 z-10 h-36 w-full md:h-40"
      aria-hidden
    >
      <path
        d="M0,100 C260,88 510,58 760,24 C1010,-10 1215,4 1440,0 L1440,160 L0,160 Z"
        fill="oklch(0.87 0.12 82)"
        opacity="0.65"
      />
      <path
        d="M0,112 C270,105 530,72 790,38 C1020,9 1240,21 1440,16 L1440,160 L0,160 Z"
        fill="oklch(0.83 0.17 82)"
        opacity="0.8"
      />
      <path
        d="M0,128 C300,122 570,91 850,62 C1070,39 1270,43 1440,39 L1440,160 L0,160 Z"
        fill="oklch(0.63 0.08 83)"
        opacity="0.85"
      />
      <path
        d="M0,148 C300,142 560,116 840,95 C1080,77 1260,82 1440,78 L1440,160 L0,160 Z"
        fill="oklch(0.32 0.18 262)"
      />
    </svg>
  );
}

function RizalInfo() {
  return (
    <section className="relative overflow-hidden bg-rizal-blue pb-6 pt-10 text-white md:min-h-[620px] md:pt-20">
      <img
        src={collage}
        alt=""
        width={900}
        height={601}
        loading="lazy"
        className="absolute bottom-0 left-1/2 z-0 w-[150%] max-w-none -translate-x-1/2 md:-bottom-16 md:w-full"
      />
      <div className="relative z-10 mx-auto grid max-w-[1366px] grid-cols-2 items-end gap-1 px-3 md:grid-cols-[0.9fr_1fr_1.15fr] md:items-center md:gap-8 md:px-12">
        <div className="hidden self-center md:block">
          <p className="font-script text-7xl leading-none text-gold">Rizal ph</p>
          <div className="mt-8 max-w-[410px] font-serif-body text-[17px] font-black leading-relaxed">
            <p>Republic Act No. 1425</p>
            <p className="mt-4 text-center">
              The Rizal Law requires Philippine schools to include courses on the life, works, and
              writings of Jose Rizal, especially Noli Me Tangere and El Filibusterismo.
            </p>
          </div>
        </div>

        <div className="relative h-[300px] md:h-[460px]">
          <img
            src={frame}
            alt=""
            width={700}
            height={939}
            loading="lazy"
            className="absolute bottom-4 left-1/2 w-[270px] max-w-none -translate-x-1/2 -rotate-6 md:bottom-7 md:w-[340px] md:translate-y-[95px]"
          />
          <img
            src={statue}
            alt="Jose Rizal monument"
            width={650}
            height={730}
            loading="lazy"
            className="absolute bottom-0 left-1/2 w-[240px] max-w-none -translate-x-1/2 md:w-[320px] md:translate-y-[95px]"
          />
        </div>

        <div className="pb-12 font-serif-body text-[8px] font-black leading-snug md:pb-10 md:text-[17px] md:leading-relaxed">
          <p className="mb-3 font-script text-3xl leading-none text-gold md:hidden">Rizal ph</p>
          <div className="mb-3 md:hidden">
            <p>Republic Act No. 1425</p>
            <p>
              The Rizal Law requires Philippine schools to include courses on the life, works, and
              writings of Jose Rizal, especially his two novels.
            </p>
          </div>
          <p>
            Jose Rizal was born in Calamba, Laguna on June 19, 1861. He became a physician,
            novelist, essayist, linguist, artist, and reform advocate whose work shaped Filipino
            national consciousness.
          </p>
          <p className="mt-5">
            He did not lead an armed revolt. Instead, he used education, historical research, public
            debate, and literature to expose injustice and argue that Filipinos deserved dignity,
            representation, and equal rights.
          </p>
          <p className="mt-5">
            His novels, essays, letters, and final poem continue to help students understand the
            roots of Philippine nationalism and the responsibilities of citizenship.
          </p>
        </div>
      </div>
    </section>
  );
}

function DidYouKnow() {
  return (
    <section className="torn-gold relative z-10 bg-gold py-9 text-center md:py-12">
      <h2 className="font-display text-5xl font-black tracking-[0.02em] text-white drop-shadow md:text-8xl">
        DID YOU KNOW?
      </h2>
    </section>
  );
}

const facts = [
  {
    title: "Mystery Papers",
    body: "Rizal kept writings and personal papers close to him before his execution, a reminder of how carefully his final words were guarded.",
    image: mysteryFact,
  },
  {
    title: "Unfinished Novel",
    body: "Beyond Noli Me Tangere and El Filibusterismo, Rizal began other fictional works that remained unfinished.",
    image: novelFact,
  },
  {
    title: "Kulam",
    body: "Rizal studied Filipino beliefs, customs, languages, and folk practices as part of his broader interest in Philippine culture.",
    image: kulamFact,
  },
];

function FactPanels() {
  return (
    <section className="relative bg-[#2e260f] md:bg-rizal-blue">
      <div className="grid md:grid-cols-3">
        {facts.map((fact) => (
          <article key={fact.title} className="group relative min-h-[560px] overflow-hidden md:min-h-[630px]">
            <img
              src={fact.image}
              alt={fact.title}
              width={640}
              height={840}
              className="h-full w-full object-cover transition-smooth group-hover:brightness-50"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-6 opacity-0 transition-smooth group-hover:opacity-100">
              <h3 className="font-display text-2xl font-black tracking-[0.06em] text-gold md:text-3xl">
                {fact.title}
              </h3>
              <p className="mt-6 text-center font-serif-body text-base leading-relaxed text-white md:text-lg">
                {fact.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const questQuestions = {
  life: [
    {
      question: "In what year was Jose Rizal born?",
      options: ["1859", "1861", "1863", "1865"],
      correct: 1,
    },
    {
      question: "Where was Rizal exiled before his execution?",
      options: ["Mindanao", "Dapitan", "Palawan", "Cebu"],
      correct: 1,
    },
    {
      question: "What was Rizal's profession?",
      options: ["Lawyer", "Teacher", "Physician", "Engineer"],
      correct: 2,
    },
    {
      question: "On what date was Rizal executed?",
      options: ["December 25", "December 30", "December 20", "January 1"],
      correct: 1,
    },
    {
      question: "Where was Rizal born?",
      options: ["Manila", "Calamba", "Cavite", "Laguna"],
      correct: 1,
    },
    {
      question: "What school did Rizal attend in Manila?",
      options: ["De La Salle", "Ateneo Municipal", "Lyceum", "UST"],
      correct: 1,
    },
    {
      question: "In which European country did Rizal spend the most time?",
      options: ["France", "Germany", "Spain", "Belgium"],
      correct: 2,
    },
    {
      question: "What was Rizal's mother's name?",
      options: ["Felicitas", "Teodora", "Justina", "Margarita"],
      correct: 1,
    },
    {
      question: "How many siblings did Rizal have?",
      options: ["5", "10", "15", "7"],
      correct: 1,
    },
    {
      question: "What was the name of the reform organization Rizal founded?",
      options: ["La Liga Filipina", "Katipunan", "Propagandistas", "Junta de Vigilancia"],
      correct: 0,
    },
  ],
  works: [
    {
      question: "Which of these is NOT a work by Rizal?",
      options: ["Noli Me Tangere", "El Filibusterismo", "La Solidaridad", "Ang Kasal ni Figaro"],
      correct: 3,
    },
    {
      question: "What does 'Noli Me Tangere' mean?",
      options: ["Touch me not", "I am here", "The revolution", "The people"],
      correct: 0,
    },
    {
      question: "In which country did Rizal publish Noli Me Tangere?",
      options: ["Spain", "Germany", "France", "Belgium"],
      correct: 1,
    },
    {
      question: "What was La Liga Filipina?",
      options: ["A newspaper", "A reform organization", "A literary society", "A political party"],
      correct: 1,
    },
    {
      question: "What famous poem did Rizal write?",
      options: ["Ang Aking Misyon", "Mi Ultimo Adiós", "Kundiman", "Ang Tanging Yaman"],
      correct: 1,
    },
    {
      question: "Which year was La Solidaridad founded?",
      options: ["1880", "1889", "1890", "1892"],
      correct: 1,
    },
    {
      question: "What was Rizal's pen name?",
      options: ["Felipe Causo", "Josephus", "Ibarra", "Simoun"],
      correct: 0,
    },
    {
      question: "In what language did Rizal primarily write his novels?",
      options: ["Tagalog", "Spanish", "English", "Ilocano"],
      correct: 1,
    },
    {
      question: "What subject did Rizal study in Europe?",
      options: ["Medicine", "Law", "Philosophy", "Engineering"],
      correct: 0,
    },
    {
      question: "How many languages did Rizal speak?",
      options: ["5", "10", "15", "20"],
      correct: 2,
    },
  ],
  novels: [
    {
      question: "How many novels did Rizal write?",
      options: ["One", "Two", "Three", "Four"],
      correct: 1,
    },
    {
      question: "Which novel was published first?",
      options: ["El Filibusterismo", "Noli Me Tangere", "Ang Ating Mga Pamilya", "Both simultaneously"],
      correct: 1,
    },
    {
      question: "What is the main theme of Noli Me Tangere?",
      options: ["Love story", "Colonial abuses and injustice", "Adventure", "Comedy"],
      correct: 1,
    },
    {
      question: "In what year was El Filibusterismo published?",
      options: ["1887", "1889", "1891", "1893"],
      correct: 2,
    },
    {
      question: "Who is the main protagonist in Noli Me Tangere?",
      options: ["Simoun", "Ibarra", "Basilio", "Crisostomo"],
      correct: 3,
    },
    {
      question: "What does El Filibusterismo translate to?",
      options: ["The Revolution", "The Filibuster", "The Subversion", "The Conspiracy"],
      correct: 2,
    },
    {
      question: "In Noli Me Tangere, what is the main setting?",
      options: ["Manila", "The Philippine Islands", "Spain", "Europe"],
      correct: 1,
    },
    {
      question: "Who was the priest antagonist in Noli Me Tangere?",
      options: ["Padre Salvi", "Padre Damaso", "Padre Florentino", "Padre Paulo"],
      correct: 1,
    },
    {
      question: "What is the significance of the title 'Noli Me Tangere'?",
      options: ["A love phrase", "A biblical reference", "A revolutionary call", "A musical term"],
      correct: 1,
    },
    {
      question: "How many chapters does Noli Me Tangere have?",
      options: ["42", "64", "85", "100"],
      correct: 2,
    },
  ],
};

const learningTimeline = [
  { year: "1861", detail: "Born in Calamba, Laguna to Francisco Mercado and Teodora Alonso." },
  { year: "1877", detail: "Completed studies at Ateneo Municipal de Manila with high honors." },
  { year: "1882", detail: "Left for Spain to continue higher studies and join the reform movement." },
  { year: "1887", detail: "Published Noli Me Tangere in Berlin." },
  { year: "1891", detail: "Published El Filibusterismo in Ghent." },
  { year: "1892", detail: "Founded La Liga Filipina and was exiled to Dapitan." },
  { year: "1896", detail: "Executed at Bagumbayan on December 30." },
];

const studyCards = [
  {
    title: "Life",
    body: "Family, education, travels, medical training, exile in Dapitan, trial, and martyrdom.",
    to: "/story" as const,
  },
  {
    title: "Works",
    body: "Poems, essays, letters, annotations, and reform writings that shaped civic thought.",
    to: "/works" as const,
  },
  {
    title: "Novels",
    body: "Noli Me Tangere and El Filibusterismo as literature, social criticism, and historical witness.",
    to: "/novels" as const,
  },
];

function LearningOverview() {
  return (
    <section className="bg-cream px-6 py-20 text-navy md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-script text-5xl leading-none text-gold-deep">Study Guide</p>
          <h2 className="mt-3 font-display text-3xl font-black tracking-[0.08em] md:text-5xl">
            LIFE AND WORKS OF RIZAL
          </h2>
          <p className="mt-6 font-serif-body text-lg leading-relaxed text-navy/80">
            Rizal's importance comes from the meeting of biography and writing. His life shows the
            risks of speaking against injustice; his works show how literature can document social
            problems and teach a people to see themselves clearly.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {studyCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="rounded-[8px] border border-gold/50 bg-white p-5 shadow-md transition-smooth hover:-translate-y-1 hover:shadow-gold"
              >
                <h3 className="font-display text-xl font-black tracking-[0.06em] text-rizal-blue">
                  {card.title.toUpperCase()}
                </h3>
                <p className="mt-3 font-serif-body text-sm leading-relaxed text-navy/75">
                  {card.body}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[8px] bg-rizal-blue p-6 text-white shadow-elegant md:p-8">
          <h3 className="font-display text-2xl font-black tracking-[0.08em] text-gold">
            KEY TIMELINE
          </h3>
          <ol className="mt-7 space-y-5">
            {learningTimeline.map((item) => (
              <li key={item.year} className="grid grid-cols-[72px_1fr] gap-4">
                <span className="font-display text-xl font-black text-gold">{item.year}</span>
                <span className="font-serif-body text-base leading-relaxed text-white/90">
                  {item.detail}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Challenge() {
  const [activeQuest, setActiveQuest] = useState<"life" | "works" | "novels" | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const questTopics = [
    {
      title: "LIFE",
      description: "Test your knowledge of Rizal's biography and journey",
      key: "life" as const,
    },
    {
      title: "WORKS",
      description: "Quiz on his essays, letters, and writings",
      key: "works" as const,
    },
    {
      title: "NOVELS",
      description: "Challenge yourself on Noli Me Tangere and El Filibusterismo",
      key: "novels" as const,
    },
  ];

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    if (activeQuest) {
      const questions = questQuestions[activeQuest];
      if (questions[currentQuestion].correct === index) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (activeQuest) {
      const questions = questQuestions[activeQuest];
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnswered(false);
        setSelectedAnswer(null);
      } else if (currentQuestion === questions.length - 1) {
        // Move to results screen
        setCurrentQuestion(questions.length);
      }
    }
  };

  const resetQuiz = () => {
    setActiveQuest(null);
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  const startQuest = (key: "life" | "works" | "novels") => {
    setActiveQuest(key);
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  if (activeQuest) {
    const questions = questQuestions[activeQuest];
    
    if (currentQuestion >= questions.length) {
      // Show results screen
      const topicName = questTopics.find((t) => t.key === activeQuest)?.title || "";
      
      return (
        <section className="relative min-h-screen overflow-hidden bg-rizal-blue text-white">
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4">
            <div className="relative max-w-2xl rounded-[16px] bg-white p-8 text-center shadow-2xl">
              <h2 className="font-display text-4xl font-black text-gold md:text-5xl">
                Quiz Complete!
              </h2>
              <p className="mt-6 font-display text-3xl font-black text-rizal-blue md:text-4xl">
                {score}/{questions.length}
              </p>
              <p className="mt-2 font-serif-body text-lg text-navy">
                {score === questions.length
                  ? "Perfect Score! 🎉"
                  : score >= questions.length / 2
                    ? "Great Job! 👏"
                    : "Keep Learning! 📚"}
              </p>
              <button
                onClick={resetQuiz}
                className="mt-8 rounded-[8px] bg-gold px-8 py-3 font-serif-body font-black text-white transition-smooth hover:-translate-y-1"
              >
                Back to Quests
              </button>
            </div>
          </div>
        </section>
      );
    }

    const question = questions[currentQuestion];
    const isLastQuestion = currentQuestion === questions.length - 1;
    const topicName = questTopics.find((t) => t.key === activeQuest)?.title || "";

    return (
      <section className="relative min-h-screen overflow-hidden bg-rizal-blue text-white">
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4">
          <div className="relative max-w-2xl rounded-[16px] bg-white p-8 shadow-2xl">
            <button
              onClick={resetQuiz}
              className="absolute -right-4 -top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-black text-white hover:bg-gold/80"
            >
              ✕
            </button>

            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-2xl font-black text-rizal-blue md:text-3xl">
                  {topicName} Quest
                </h2>
                <span className="font-display text-lg font-black text-gold">
                  {currentQuestion + 1}/{questions.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="mb-8">
              <h3 className="mb-6 font-display text-xl font-black text-navy md:text-2xl">
                {question.question}
              </h3>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={answered}
                    className={`w-full rounded-[8px] border-2 p-4 text-left font-serif-body font-black transition-smooth ${
                      selectedAnswer === index
                        ? index === question.correct
                          ? "border-gold bg-gold/20 text-white"
                          : "border-rizal-blue bg-rizal-blue/10 text-white"
                        : answered && index === question.correct
                          ? "border-gold bg-gold/20 text-white"
                          : "border-navy/20 bg-cream text-navy hover:border-gold hover:bg-gold/10 hover:text-gold"
                    } ${answered ? "cursor-default" : "cursor-pointer"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {answered && (
              <div className="mb-6 rounded-[8px] bg-gold/10 p-4 text-center font-serif-body font-black text-navy border-2 border-gold">
                {selectedAnswer === question.correct ? (
                  <span className="text-gold">✓ Correct!</span>
                ) : (
                  <div>
                    <p className="text-rizal-blue">✗ Incorrect</p>
                    <p className="mt-2 text-sm">Correct answer: <span className="text-gold">{question.options[question.correct]}</span></p>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end gap-4">
              {answered && (
                <button
                  onClick={handleNext}
                  className="rounded-[8px] bg-gold px-8 py-3 font-serif-body font-black text-white transition-smooth hover:-translate-y-1 hover:shadow-gold"
                >
                  {isLastQuestion ? "See Results →" : "Next Question →"}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[900px] overflow-hidden bg-rizal-blue text-white md:min-h-[700px]">
      <img
        src={challengeCollage}
        alt=""
        width={600}
        height={990}
        className="pointer-events-none absolute -right-24 top-12 z-0 hidden w-[360px] max-w-none opacity-100 md:block md:-right-8 md:top-16 md:w-[430px]"
      />
      <img
        src={challengeBoy}
        alt=""
        width={260}
        height={294}
        className="absolute left-[50%] top-8 z-10 hidden w-24 -translate-x-[135%] md:block md:top-12 md:w-40"
      />
      <img
        src={challengeRedBoy}
        alt=""
        width={270}
        height={287}
        className="absolute left-[50%] top-[220px] z-10 hidden w-28 -translate-x-[200%] md:block md:top-[280px] md:w-40"
      />
      <img
        src={challengeGirl}
        alt=""
        width={240}
        height={294}
        className="absolute left-[50%] top-16 z-10 hidden w-24 translate-x-[180%] md:block md:top-24 md:w-36"
      />
      <div className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-6 py-16 md:py-20">
        <div className="-rotate-6 space-y-2 text-center font-display text-xl font-black tracking-[0.12em] text-gold md:text-4xl">
          <p className="inline-block bg-white px-3 py-1">UP FOR</p>
          <p className="block bg-white px-3 py-1">A CHALLENGE?</p>
        </div>
        <p className="mt-10 max-w-[600px] text-center font-serif-body text-sm font-black leading-relaxed md:text-lg">
          Review the life, writings, and major ideas of Rizal through a game-style study challenge.
          Choose a topic below to test your knowledge!
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {questTopics.map((topic) => (
            <button
              key={topic.title}
              onClick={() => startQuest(topic.key)}
              className="group rounded-[12px] border-2 border-gold bg-cream p-8 backdrop-blur-sm transition-smooth hover:bg-gold hover:text-white"
            >
              <div className="text-5xl md:text-6xl">{topic.icon}</div>
              <h3 className="mt-4 font-display text-2xl font-black tracking-[0.08em] text-gold group-hover:text-white md:text-3xl">
                {topic.title}
              </h3>
              <p className="mt-3 font-serif-body text-sm leading-relaxed text-navy group-hover:text-white md:text-base">
                {topic.description}
              </p>
              <div className="mt-6 inline-block rounded-lg bg-gold px-4 py-2 font-serif-body text-sm font-black text-white group-hover:bg-white group-hover:text-gold">
                Start Quest →
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="torn-gold-edge absolute inset-x-0 bottom-0 h-16 bg-gold" aria-hidden />
    </section>
  );
}
