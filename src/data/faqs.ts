export type Faq = {
  id: string;
  header: string;
  content: string;
};

export const faqs: Faq[] = [
  {
    id: "remote",
    header: "Are you open to remote work?",
    content:
      "Yes. I'm based in Navoiy, Uzbekistan (GMT+5) and have worked remotely with teams across time zones since 2024. I'm comfortable with async communication and overlapping hours.",
  },
  {
    id: "stack",
    header: "What does your ideal stack look like?",
    content:
      "TypeScript end to end when the product allows it - Next.js or React on the front, a typed API behind it. For desktop or systems work I reach for C#, Rust or C. I optimize for the team's ability to change the code later.",
  },
  {
    id: "freelance",
    header: "Do you take freelance or contract projects?",
    content:
      "I take on a small number of focused engagements - product builds, design systems and developer tooling. Send a short description of what you're building and I'll tell you honestly whether I'm the right fit.",
  },
  {
    id: "oss",
    header: "Can I contribute to NitroBrain projects?",
    content:
      "Please do. Most repositories are public and issues are open. If you're unsure where to start, open a discussion or send me a message - I'm happy to point you at a good first issue.",
  },
];
