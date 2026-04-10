export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Topic {
  slug: string;
  title: string;
  shortDescription: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  yearTag: string;
  highYield: boolean;
  learningObjectives: string[];
  notes: string;
  keyPoints: string[];
  mnemonics: string[];
  clinicalRelevance: string;
  vivaQuestions: { q: string; a: string }[];
  relatedTopics: string[];
  preTestQuestions: MCQ[];
  postTestQuestions: MCQ[];
  flashcards: Flashcard[];
}

export interface Unit {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Subject {
  slug: string;
  title: string;
  units: Unit[];
}

// Minimal static data generation to avoid massive file size.
const defaultMCQ = (id: string): MCQ => ({
  id,
  question: "What is the primary function of this structure?",
  options: ["Protection", "Sensation", "Support", "Nutrition"],
  correctIndex: 0,
  explanation: "The primary function is protection against mechanical, thermal, and chemical stress.",
});

const makeTopic = (slug: string, title: string, isHighYield: boolean = false): Topic => ({
  slug,
  title,
  shortDescription: `Comprehensive overview of ${title}.`,
  difficulty: 'medium',
  estimatedMinutes: 20,
  yearTag: 'BDS1',
  highYield: isHighYield,
  learningObjectives: [
    `Understand the morphology of ${title}`,
    `Identify key clinical implications`,
    `Master developmental stages`
  ],
  notes: `<h2>Introduction to ${title}</h2><p>This section covers the fundamental aspects of ${title}.</p><h3>Structure</h3><p>Detailed anatomical and histological features...</p>`,
  keyPoints: [`First key point about ${title}`, `Second crucial aspect`, `Remember this for exams`],
  mnemonics: [`Mnemonic for ${title} layers: Some Say Marry Money...`],
  clinicalRelevance: `Understanding ${title} is crucial for identifying pathological changes and planning restorative treatments.`,
  vivaQuestions: [
    { q: `What are the defining characteristics of ${title}?`, a: `The main characteristics include...` },
    { q: `How does it differ from related structures?`, a: `It is unique because...` }
  ],
  relatedTopics: [],
  preTestQuestions: [defaultMCQ(`${slug}-pre1`), defaultMCQ(`${slug}-pre2`), defaultMCQ(`${slug}-pre3`)],
  postTestQuestions: [defaultMCQ(`${slug}-post1`), defaultMCQ(`${slug}-post2`), defaultMCQ(`${slug}-post3`), defaultMCQ(`${slug}-post4`), defaultMCQ(`${slug}-post5`)],
  flashcards: [
    { front: `What is the most distinct feature of ${title}?`, back: `Feature X` },
    { front: `When does development begin?`, back: `6th week in utero` },
    { front: `Name the primary cell type.`, back: `Cell type Y` },
  ]
});

export const subjectsData: Subject[] = [
  {
    slug: 'dental-anatomy',
    title: 'Dental Anatomy',
    units: [
      {
        id: 'u1',
        title: 'Tooth Morphology',
        topics: [
          makeTopic('tooth-numbering', 'Tooth Numbering Systems', true),
          makeTopic('permanent-incisors', 'Permanent Incisors'),
          makeTopic('permanent-canines', 'Permanent Canines', true),
        ]
      },
      {
        id: 'u2',
        title: 'Occlusion',
        topics: [
          makeTopic('angles-class', "Angle's Classification", true),
          makeTopic('curve-of-spee', 'Curve of Spee'),
        ]
      }
    ]
  },
  {
    slug: 'dental-histology',
    title: 'Dental Histology',
    units: [
      {
        id: 'u1',
        title: 'Dental Hard Tissues',
        topics: [
          makeTopic('enamel-structure', 'Enamel Structure', true),
          makeTopic('dentine-structure', 'Dentine Structure', true),
        ]
      }
    ]
  },
  {
    slug: 'oral-pathology',
    title: 'Oral Pathology',
    units: [
      {
        id: 'u1',
        title: 'Developmental & Caries',
        topics: [
          makeTopic('dental-caries', 'Dental Caries Pathology', true),
          makeTopic('pulpitis', 'Pulpitis'),
        ]
      }
    ]
  }
];

export const getAllTopics = () => {
  return subjectsData.flatMap(s => s.units.flatMap(u => u.topics.map(t => ({ ...t, subjectSlug: s.slug, subjectTitle: s.title }))));
};

export const getTopic = (subjectSlug: string, topicSlug: string) => {
  const subject = subjectsData.find(s => s.slug === subjectSlug);
  if (!subject) return null;
  for (const unit of subject.units) {
    const topic = unit.topics.find(t => t.slug === topicSlug);
    if (topic) return { ...topic, subjectSlug, subjectTitle: subject.title };
  }
  return null;
};
