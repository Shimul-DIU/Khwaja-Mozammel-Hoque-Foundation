export type Category = "Scholarship" | "Health" | "Sadka-E-Zaria" | "Chairman";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO format
  readTime: number; // মিনিট
  image: string;
  content: string[]; // প্রতিটা আইটেম একটা প্যারাগ্রাফ
};

export const categories: Category[] = [
  "Scholarship",
  "Health",
  "Sadka-E-Zaria",
  "Chairman",
];

export const posts: Post[] = [
  {
    slug: "scholarship-programme-2026",
    title: "Scholarship Programme 2026: 852 students honoured in Sirajganj",
    excerpt:
      "On 8 October 2026, KMRF presented scholarships and certificates of honour to 852 students from 153 institutions.",
    category: "Scholarship",
    date: "2026-10-08",
    readTime: 3,
    image: "https://kmrf.org/wp-content/uploads/kmrf-media/scholarship-2026/p15.jpg",
    content: [
      "On 8 October 2026, KMRF presented scholarships and certificates of honour to 852 students from 153 institutions in Sirajganj.",
      "The programme has grown every year since its return in 2023, from 620 students in 2023 to 688 in 2024, 747 in 2025 and 852 in 2026.",
      "KMRF's scholarship approach focuses on students in classes IX and X, recognising the top three students in those classes and encouraging their education.",
    ],
  },
  {
    slug: "medical-camp-srimangal-2024",
    title: "A day of care at the Srimangal medical camp",
    excerpt:
      "At KMRF's 2024 medical camp in Srimangal, people met doctors, discussed their health concerns and received medicines.",
    category: "Health",
    date: "2024-03-15",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V06_050s.jpg",
    content: [
      "At KMRF's 2024 medical camp in Srimangal, more than 4000 patients met doctors, discussed their health concerns and received medicines.",
      "The camp opened with gratitude for those who supported the work and a prayer for the people seeking care.",
    ],
  },
  {
    slug: "sadka-e-zaria-livelihood-support",
    title: "Sadka-E-Zaria: continuing charity that builds self-reliance",
    excerpt:
      "Financial assistance that does not require repayment, helping people work towards self-reliance without the burden of debt.",
    category: "Sadka-E-Zaria",
    date: "2026-06-20",
    readTime: 2,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V05_016s.jpg",
    content: [
      "Sadka-E-Zaria, or continuing charity, is central to KMRF's purpose.",
      "Through livelihood support, KMRF gives people capital to work with, such as goats for families in financial difficulty, without asking for repayment.",
    ],
  },
  {
    slug: "a-willingness-to-help",
    title: "A willingness to help: words from the Chairman",
    excerpt:
      "At the 2023 scholarship gathering, Chairman Khwaja Tipu Sultan spoke about generosity in everyday life.",
    category: "Chairman",
    date: "2023-11-10",
    readTime: 2,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V01_067s.jpg",
    content: [
      "At the 2023 scholarship gathering, Chairman Khwaja Tipu Sultan spoke about caring for others in everyday life: helping parents, sharing another person's sorrow or legitimate happiness, and offering help with the means available.",
      "He invited listeners to develop the willingness to step forward and help with whatever is within their means.",
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}