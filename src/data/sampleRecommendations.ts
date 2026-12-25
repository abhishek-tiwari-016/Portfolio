import type { Recommendation } from "./portfolio";

/** Layout previews for `npm run dev`. Never shipped to production. */
export const sampleRecommendations: Recommendation[] = [
  {
    name: "Sample Name",
    role: "Engineering Manager · Company",
    relationship: "Managed Abhishek directly",
    date: "Month YYYY",
    text: "Sample text — replace with a real LinkedIn recommendation. This card is only visible while running locally.",
    sample: true,
  },
  {
    name: "Sample Name",
    role: "Senior Software Engineer · Company",
    relationship: "Worked with Abhishek on the same team",
    date: "Month YYYY",
    text: "Sample text — replace with a real LinkedIn recommendation. Longer recommendations are clamped with a Read more toggle so the grid stays tidy even when one person wrote several paragraphs about working together.",
    sample: true,
  },
  {
    name: "Sample Name",
    role: "Product Manager · Company",
    relationship: "Worked with Abhishek but on different teams",
    date: "Month YYYY",
    text: "Sample text — replace with a real LinkedIn recommendation.",
    sample: true,
  },
];
