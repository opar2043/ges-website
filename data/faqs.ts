export interface Faq {
  question: string;
  /** Null until the client supplies the answer. Never invent one. */
  answer: string | null;
}

export const faqs: Faq[] = [
  {
    question: "Can German Engine Specialists Help If I Do Not Know My Engine Code?",
    answer:
      "Yes. Start with the registration or manual vehicle details and describe the problem. A suitable provider can ask for the information needed to identify the engine. Registration lookup helps narrow the vehicle, but the exact replacement still needs checking before order or installation.",
  },
  { question: "Is Rebuilding My German Engine Always Better Than Replacing It?", answer: null },
  { question: "What Is The Difference Between A Rebuilt And Reconditioned German Engine?", answer: null },
  { question: "Do German Engine Rebuilding Prices Include Removal And Refitting?", answer: null },
  { question: "Can GES Arrange German Engine Work For A Non-Running Vehicle?", answer: null },
];
