export type JournalEntry = {
  slug: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  citations?: number;
  type: string;
  sourceUrl: string;
};

const scholarProfileUrl = "https://scholar.google.com/citations?hl=en&user=BUZtOLYAAAAJ";

export const journalEntries: JournalEntry[] = [
  {
    slug: "road-safety-ai-enabled-pothole-detection-system",
    title: "Road Safety for Everyone: An AI-enabled Pothole Detection System",
    authors: "A. Bamitale, P. Kumar, C. Maple, A. Khalid, M. Duffy, A. Lambert",
    venue:
      "2026 IEEE International Conference on Consumer Electronics (ICCE), 1-5",
    year: "2026",
    type: "Conference paper",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:qUcmZB5y_30C",
  },
  {
    slug: "demand-support-enterprise-applications-integration-nigeria",
    title: "Demand and support for enterprise applications integration in Nigeria",
    authors: "F. A. Ehikhamenor, A. A. Bamitale, O. Owens-Ibie",
    venue: "Information Development, 30(1), 80-94",
    year: "2014",
    citations: 4,
    type: "Journal article",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:mVmsd5A6BfQC",
  },
  {
    slug: "survey-of-ict-and-education-in-africa-volume-one",
    title: "Survey of ICT and Education In Africa (Vol. 1)",
    authors: "G. Farrell, S. Isaacs, M. Network",
    venue: "Survey of ICT and Education In Africa, 1",
    year: "2008",
    citations: 3,
    type: "Report",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:9ZlFYXVOiuMC",
  },
  {
    slug: "evaluation-of-ethioinfo-utilization-in-ethiopia",
    title: "Report of the Evaluation Of EthioInfo Utilization in Ethiopia",
    authors: "A. A. Bamitale",
    venue: "Evaluation report",
    year: "2009",
    type: "Report",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:QIV2ME_5wuYC",
  },
  {
    slug: "guru-and-wizard-intelligent-interfaces",
    title:
      "The guru and the wizard: psychological issues in the development and use of intelligent interfaces",
    authors: "A. A. Bamitale",
    venue:
      "The Internet Society II: Advances in Education, Commerce & Governance, 36, 177",
    year: "2006",
    type: "Book chapter",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:7PzlFSSx8tAC",
  },
  {
    slug: "object-oriented-approach-developing-information-systems",
    title: "Object-oriented Approach to Developing Information Systems",
    authors: "A. A. Bamitale",
    venue:
      "Tiamiyu M. A. (ed.), Information Science: Concepts, Models and Applications",
    year: "2005",
    type: "Book chapter",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:ZeXyd9-uunAC",
  },
  {
    slug: "ict-in-academics-university-of-ibadan",
    title:
      "Information and Communication Technology in Academics: An Initiative at the University of Ibadan, Nigeria.",
    authors: "R. O. Agbonlahor, A. A. Bamitale, E. U. Okike",
    venue: "Journal of Digital Content, 1(1), 56-61",
    year: "2003",
    type: "Journal article",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:L8Ckcad2t8MC",
  },
  {
    slug: "computer-aided-coaching-university-of-ibadan-chess-team",
    title:
      "Athletes Perception of the Effectiveness of Computer Aided Coaching Technique: Case Study of the University of Ibadan Chess Team",
    authors: "A. Bamitale, O. Adeyemi",
    venue:
      "Proceedings of NUGA Forum 2002 (Nigerian University Games Scientific Forum)",
    year: "2002",
    type: "Conference paper",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:IWHjjKOFINEC",
  },
  {
    slug: "reparation-and-psychological-rehabilitation-africa",
    title:
      "Reparation and Psychological Rehabilitation: The New Struggle for the Emancipation of Africa",
    authors: "A. Bamitale",
    venue: "Blessed Enterprises",
    year: "1995",
    type: "Book",
    sourceUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=BUZtOLYAAAAJ&citation_for_view=BUZtOLYAAAAJ:dhFuZR0502QC",
  },
];

export function getScholarProfileUrl() {
  return scholarProfileUrl;
}
