
export type Category =
  | "Scholarship"
  | "Health"
  | "Sadka-E-Zaria"
  | "Chairman";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO format: YYYY-MM-DD
  readTime: number; // minutes
  image: string;
  content: string[]; // each item is a paragraph
};

export const categories: Category[] = [
  "Scholarship",
  "Health",
  "Sadka-E-Zaria",
  "Chairman",
];

export const posts: Post[] = [
  // =====================================
  // SCHOLARSHIP BLOGS
  // =====================================

  {
    slug: "scholarship-programme-2026",
    title: "Scholarship Programme 2026: 852 Students Honoured",
    excerpt:
      "KMRF awarded scholarships and certificates to 852 meritorious students from 153 educational institutions across Sirajganj.",
    category: "Scholarship",
    date: "2026-10-08",
    readTime: 3,
    image: "https://kmrf.org/wp-content/uploads/kmrf-media/scholarship-2026/p15.jpg",
    content: [
      "On 8 October 2026, the Khwaja Mozammel Hoque (R:) Foundation (KMRF) organised its scholarship programme at Sohagpur Nutan Para Alhaj Siddique High School in Belkuchi, Sirajganj.",
      "A total of 852 students from 153 educational institutions across all upazilas of Sirajganj received scholarships and certificates of honour.",
      "The programme recognised meritorious students in classes 9 and 10. KMRF Chairman Khwaja Tipu Sultan presented the scholarships and certificates.",
      "Since 2001, KMRF has continued this initiative to recognise academic achievement and encourage students to pursue education.",
      "The programme reflects KMRF's commitment to education and its belief that supporting talented students can contribute to a better future."
    ],
  },

  {
    slug: "scholarship-programme-2025",
    title: "Scholarship Programme 2025: Celebrating 747 Students",
    excerpt:
      "KMRF recognised 747 students from 134 schools through its scholarship programme in Sirajganj in February 2025.",
    category: "Scholarship",
    date: "2025-02-12",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V12_068s.jpg",
    content: [
      "On 12 February 2025, KMRF organised a scholarship programme in Sirajganj to recognise meritorious students.",
      "A total of 747 students from 134 schools received recognition through the programme.",
      "The initiative encourages students to work hard, achieve academic excellence and continue their education with confidence.",
      "KMRF believes that recognising students' achievements can motivate them to pursue their educational goals.",
      "Through this programme, the Foundation continues its commitment to education and community development."
    ],
  },

  {
    slug: "scholarship-journey-since-2001",
    title: "From 12 Students to 852: KMRF's Scholarship Journey",
    excerpt:
      "Explore the growth of KMRF's scholarship programme, from 12 students in 2001 to 852 students in 2026.",
    category: "Scholarship",
    date: "2026-12-04",
    readTime: 4,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/P04.jpg",
    content: [
      "KMRF began its scholarship programme in 2001 with 12 students from two schools in Sirajganj.",
      "Over the years, the programme has expanded to recognise more students and involve more educational institutions.",
      "In 2023, the programme recognised 620 students from 110 schools. In 2024, the number increased to 688 students from 118 schools.",
      "In 2025, KMRF recognised 747 students from 134 schools. The 2026 programme reached 852 students from 153 institutions.",
      "This journey demonstrates KMRF's continued commitment to encouraging education and recognising academic achievement."
    ],
  },

  // =====================================
  // HEALTH BLOGS
  // =====================================

  {
    slug: "medical-camp-srimangal-2024",
    title: "A Day of Care at the Srimangal Medical Camp",
    excerpt:
      "KMRF's medical camp in Srimangal provided people with access to medical consultations and essential medicines.",
    category: "Health",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V06_048s.jpg",
    content: [
      "Access to healthcare can be difficult for people who face financial challenges, particularly in underserved communities.",
      "In 2024, KMRF organised a free medical and medicine camp in Srimangal to support people who needed healthcare services.",
      "At the camp, patients had the opportunity to meet doctors, discuss their health concerns and receive medicines.",
      "The initiative aimed to make medical consultations and essential medicines more accessible to people in the community.",
      "Through its health activities, KMRF continues to demonstrate its commitment to serving humanity."
    ],
  },

  {
    slug: "healthcare-support-for-the-community",
    title: "Healthcare Support: Making Medical Care More Accessible",
    excerpt:
      "KMRF's health initiatives include free medical consultations and medicines for people who need support.",
    category: "Health",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V06_050s.jpg",
    content: [
      "Healthcare is an essential part of a healthy and secure life. However, financial difficulties can prevent many people from receiving proper medical attention.",
      "KMRF works to make healthcare more accessible through medical support and free consultation services.",
      "The Foundation has medical centres in Shyamoli, Dhaka, and Mohazerabad in Sreemangal Upazila, where medical services are provided.",
      "KMRF also organised a free medical and medicine camp in Srimangal in 2024, where more than 4,000 patients received support.",
      "These activities reflect the Foundation's commitment to helping people and improving community well-being."
    ],
  },

  // =====================================
  // SADKA-E-ZARIA BLOGS
  // =====================================

  {
    slug: "sadka-e-zaria-livelihood-support",
    title: "Sadka-E-Zaria: Charity That Builds Self-Reliance",
    excerpt:
      "KMRF provides non-repayable financial assistance to help disadvantaged families develop sustainable livelihoods.",
    category: "Sadka-E-Zaria",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V05_024s.jpg",
    content: [
      "Sadka-E-Zaria, also known as continuing charity, is an important part of KMRF's humanitarian work.",
      "Through this initiative, the Foundation provides financial assistance that does not require repayment.",
      "The purpose is to help disadvantaged people establish income-generating activities and move towards self-reliance without the burden of debt.",
      "Support may include capital or livelihood resources that help families start or strengthen small activities.",
      "KMRF believes that helping people build sustainable livelihoods can create lasting benefits for individuals, families and communities."
    ],
  },

  {
    slug: "abdul-hannan-livelihood-story",
    title: "Abdul Hannan's Story: A Step Towards Self-Reliance",
    excerpt:
      "Abdul Hannan received two goats through KMRF's livelihood support initiative and shared how the assistance improved his situation.",
    category: "Sadka-E-Zaria",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V05_016s.jpg",
    content: [
      "KMRF's Sadka-E-Zaria initiative aims to help disadvantaged families improve their financial circumstances through livelihood support.",
      "Abdul Hannan is one of the people featured in KMRF's livelihood stories. He received two goats from the Foundation.",
      "In his account, Abdul Hannan explains that his situation improved somewhat after receiving the goats.",
      "Livestock can provide families with an opportunity to develop an income source and gradually work towards financial stability.",
      "His story illustrates how practical assistance can help people take steps towards self-reliance."
    ],
  },

  {
    slug: "amirjan-bibi-livelihood-story",
    title: "Amirjan Bibi: Hope for a Better Future",
    excerpt:
      "Amirjan Bibi shares her experience and hopes for improving her family's livelihood through KMRF's Sadka-E-Zaria initiative.",
    category: "Sadka-E-Zaria",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V08_017s.jpg",
    content: [
      "KMRF's Sadka-E-Zaria programme focuses on helping people facing financial difficulties move towards a more self-reliant life.",
      "Amirjan Bibi is one of the people whose story is featured by KMRF. Her account reflects the challenges and hopes of families working to improve their livelihoods.",
      "She speaks about her hope of buying a cow if she can arrange enough money.",
      "Her story highlights the importance of livelihood opportunities and practical support for families who want to improve their circumstances.",
      "KMRF's initiative aims to help people work towards greater financial stability and a better future."
    ],
  },

  {
    slug: "livelihood-support-for-small-business",
    title: "Supporting Small Businesses Through Sadka-E-Zaria",
    excerpt:
      "KMRF's livelihood initiative also supports small income-generating activities, including Md. Lebu Mia's betel-leaf business.",
    category: "Sadka-E-Zaria",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V09_018s.jpg",
    content: [
      "Small businesses can provide an important source of income for families facing financial difficulties.",
      "Through Sadka-E-Zaria, KMRF provides financial assistance to help people establish or strengthen income-generating activities.",
      "Md. Lebu Mia is one of the people featured in KMRF's livelihood stories. He received Tk 2,500 as capital for his betel-leaf business.",
      "This type of assistance can help individuals continue their work and develop a source of income.",
      "KMRF's approach focuses on practical support that helps people move towards self-reliance."
    ],
  },

  // =====================================
  // CHAIRMAN BLOGS
  // =====================================

  {
    slug: "a-willingness-to-help",
    title: "A Willingness to Help: Words from the Chairman",
    excerpt:
      "KMRF Chairman Khwaja Tipu Sultan shared an inspiring message about generosity, compassion and helping others.",
    category: "Chairman",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V01_067s.jpg",
    content: [
      "At KMRF's 2023 scholarship gathering, Chairman Khwaja Tipu Sultan shared a message about caring for others and helping people in need.",
      "He encouraged people to set aside small personal interests when someone else's legitimate need is greater.",
      "He also spoke about helping parents, sharing in other people's sorrow and finding happiness in their legitimate achievements.",
      "His message encouraged everyone to develop the willingness to step forward and help others with whatever means are available.",
      "This message reflects the values of kindness, generosity and social responsibility that guide KMRF's humanitarian work."
    ],
  },

  {
    slug: "the-power-of-helping-others",
    title: "The Power of Helping Others: A Message of Humanity",
    excerpt:
      "Chairman Khwaja Tipu Sultan encourages everyone to support others according to their abilities and resources.",
    category: "Chairman",
    date: "2026-12-04",
    readTime: 3,
    image: "https://kmrf.org/wp-content/themes/kmrf-editorial/assets/images/V01_067s.jpg",
    content: [
      "Helping others is an important expression of humanity. Even a small act of kindness can make a meaningful difference in someone's life.",
      "In his 2023 address, KMRF Chairman Khwaja Tipu Sultan encouraged people to give importance to the genuine needs of others.",
      "He explained that people can help their parents, share another person's sorrow and celebrate their legitimate happiness.",
      "He also encouraged everyone to offer help according to their abilities and available resources.",
      "His message reminds us that building a compassionate society begins with our willingness to care for one another."
    ],
  },
];

// =====================================
// DATE FORMAT FUNCTION
// =====================================

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
