export interface Question {
  question: string;
  answer: string;
  /** Asked most often. These also appear on the home page. */
  top?: boolean;
}

export interface QuestionTopic {
  topic: string;
  /** The anchor for the topic, used by the buttons at the top of the FAQ page. */
  id: string;
  questions: Question[];
}

/** Every question on the FAQ page, grouped by topic. */
export const FAQ_TOPICS: QuestionTopic[] = [
  {
    topic: "Applying",
    id: "applying",
    questions: [
      {
        question: "Do I need experience or a computer science degree?",
        answer: "No. We choose people for their potential, their positive attitude, and their drive. You can start with almost no coding experience.",
        top: true,
      },
      {
        question: "How do you choose students?",
        answer: "A RadCrew engineer reviews every profile and video. We choose for potential and drive, and we send you the decision by email.",
        top: true,
      },
      {
        question: "How long does it take to apply?",
        answer: "About ten minutes, and it is free. You fill in a short profile and record a video of up to one minute. The Guides page walks you through every step.",
      },
      {
        question: "What happens if I am not selected?",
        answer: "We tell you by email. Keep building and learning in the meantime: the Learn and Guides pages are open to everyone.",
      },
    ],
  },
  {
    topic: "The program",
    id: "program",
    questions: [
      {
        question: "Is the program remote?",
        answer: "Yes, fully. You train from home with a cohort and with RadCrew engineers, using the same tools a remote team uses at work.",
        top: true,
      },
      {
        question: "What will I build?",
        answer: "Real features in real products, reviewed line by line by working engineers. The Program page shows what you build at each level.",
      },
      {
        question: "How much time does it take?",
        answer: "Plan for it like a full-time job. The stipend is there so you can give it that time.",
      },
      {
        question: "What do I need to take part?",
        answer: "A computer that runs a code editor and a browser well, a steady internet connection, and enough English to work with a team. Your English will grow during the program.",
      },
    ],
  },
  {
    topic: "Funding and stipend",
    id: "funding",
    questions: [
      {
        question: "Is it really fully funded?",
        answer: "Yes. There is no tuition. Selected students also receive a monthly stipend for as long as they keep pace with the program.",
        top: true,
      },
      {
        question: "How much is the stipend?",
        answer: "It is set for each cohort, and it is the same for everyone in it. You learn the amount before you accept a place.",
      },
      {
        question: "How do I keep the stipend?",
        answer: "Show up to your cohort's sessions, ship work every week, and tell your mentor early when life gets in the way.",
      },
    ],
  },
  {
    topic: "After the program",
    id: "after",
    questions: [
      {
        question: "Do you help me find a job?",
        answer: "Yes. In the last level you prepare for interviews with senior engineers and meet hiring teams. You leave with shipped work and real references.",
      },
      {
        question: "Can I give back later?",
        answer: "Yes. Graduates will be able to fund a seat, mentor a cohort, or help choose the next students.",
      },
    ],
  },
  {
    topic: "Supporters",
    id: "supporters",
    questions: [
      {
        question: "How can I support Forgeng?",
        answer: "Sponsor a seat, give monthly, mentor a cohort, or hire a graduate. The Support page explains each one.",
      },
      {
        question: "Where does my gift go?",
        answer: "To students' training and stipends. If you sponsor a seat, you get a progress update every month.",
      },
      {
        question: "Can I become a mentor?",
        answer: "Yes, if you work as an engineer. A few hours a week is enough to review code and answer questions.",
      },
    ],
  },
];

/** The questions people ask most before they apply, shown on the home page. */
export const TOP_QUESTIONS: Question[] = FAQ_TOPICS.flatMap((topic) => topic.questions).filter(
  (question) => question.top,
);
