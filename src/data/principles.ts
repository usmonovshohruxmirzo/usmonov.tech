export type Principle = {
  title: string;
  body: string;
};

export const principles: Principle[] = [
  {
    title: "Boring where it matters",
    body: "Predictable architecture, explicit data flow and tests around the risky parts. Excitement belongs in the product, not the deploy.",
  },
  {
    title: "Tooling is a product",
    body: "Every internal tool has users. I treat developer experience - setup, feedback loops, error messages - as a feature to design.",
  },
  {
    title: "Learn by building",
    body: "A kernel, an OS, a CSS preprocessor in Uzbek. Side projects are how I test ideas that eventually improve the work I ship.",
  },
];
