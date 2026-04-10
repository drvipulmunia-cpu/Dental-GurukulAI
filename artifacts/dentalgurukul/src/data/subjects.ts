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

export const subjectsData: Subject[] = [
  {
    slug: 'dental-anatomy',
    title: 'Dental Anatomy',
    units: [
      {
        id: 'da-u1',
        title: 'Tooth Numbering & Identification',
        topics: [
          {
            slug: 'tooth-numbering',
            title: 'Tooth Numbering Systems',
            shortDescription: 'Universal, FDI, and Palmer notation systems used worldwide.',
            difficulty: 'easy',
            estimatedMinutes: 15,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'Describe the Universal Numbering System and list teeth 1–32',
              'Apply the FDI Two-Digit System to any tooth',
              'Use the Palmer/Zsigmondy notation for charting',
              'Convert between all three systems fluently',
            ],
            notes: `<h2>Tooth Numbering Systems</h2>
<h3>Universal Numbering System (ADA)</h3>
<p>Used predominantly in the USA. Permanent teeth are numbered <strong>1–32</strong>, starting from the upper right third molar (#1) and moving to the upper left third molar (#16), then dropping to the lower left third molar (#17) and ending at the lower right third molar (#32).</p>
<p>Primary teeth are labeled <strong>A–T</strong> in a similar pattern.</p>
<h3>FDI Two-Digit System (ISO 3950)</h3>
<p>Used internationally. The first digit denotes the quadrant (1–4 for permanent; 5–8 for primary), and the second digit denotes the tooth position (1 = central incisor, 8 = third molar).<br/>
Example: <strong>11</strong> = upper right central incisor; <strong>36</strong> = lower left first molar.</p>
<h3>Palmer/Zsigmondy System</h3>
<p>Uses a cross (+) to represent the midline and jaw division. The tooth position number (1–8) is placed in the correct quadrant of the cross. Commonly used in the UK and orthodontics.</p>
<h3>Primary/Deciduous Teeth</h3>
<p>Primary dentition consists of 20 teeth: 4 central incisors, 4 lateral incisors, 4 canines, 8 molars. In FDI they are in quadrants 5–8; in Universal, A–T; in Palmer, letters a–e with superscript/subscript.</p>`,
            keyPoints: [
              'Universal: 1–32 (permanent), A–T (primary); starts upper right',
              'FDI: Quadrant digit (1–4) + position digit (1–8)',
              'Palmer: Cross system; numbers 1–8 in each quadrant',
              '#3 Universal = FDI 16 = Upper left first molar (NOT upper right)',
              'Always verify quadrant before calling a tooth number',
            ],
            mnemonics: [
              'FDI Quadrants — "1Up-Right, 2Up-Left, 3Down-Left, 4Down-Right" — go clockwise from upper right',
              'Universal starts at #1 = "U1 = Upper Right Wisdom"',
            ],
            clinicalRelevance: 'Incorrect tooth numbering leads to wrong-site extractions and treatment errors. All dental records, prescriptions, and communications rely on a consistent numbering system.',
            vivaQuestions: [
              { q: 'What is tooth #14 in the Universal system in FDI notation?', a: 'Tooth #14 Universal is the upper left first molar = FDI 26.' },
              { q: 'Why is the FDI system preferred internationally?', a: 'The FDI system is logical, language-independent, and clearly encodes quadrant and tooth position in two digits, reducing communication errors across countries.' },
              { q: 'How many teeth are in the permanent and primary dentitions?', a: 'Permanent: 32 teeth. Primary (deciduous): 20 teeth.' },
            ],
            relatedTopics: ['permanent-incisors', 'permanent-molars'],
            preTestQuestions: [
              { id: 'tn-pre1', question: 'In the Universal Numbering System, tooth #1 is the:', options: ['Upper right central incisor', 'Upper right third molar', 'Lower left third molar', 'Upper left third molar'], correctIndex: 1, explanation: 'Universal numbering starts with #1 at the upper right third molar and ends at #32 at the lower right third molar.' },
              { id: 'tn-pre2', question: 'In the FDI system, the first digit "3" represents:', options: ['Upper right quadrant', 'Upper left quadrant', 'Lower left quadrant', 'Lower right quadrant'], correctIndex: 2, explanation: 'FDI quadrants go clockwise: 1=upper right, 2=upper left, 3=lower left, 4=lower right.' },
              { id: 'tn-pre3', question: 'The Palmer notation uses:', options: ['Numbers 1–32', 'A cross to divide quadrants with numbers 1–8', 'Two-digit codes', 'Roman numerals'], correctIndex: 1, explanation: 'The Palmer (Zsigmondy) system uses a cross (+) dividing the mouth into quadrants, with numbers 1–8 indicating position from the midline.' },
            ],
            postTestQuestions: [
              { id: 'tn-post1', question: 'FDI notation "46" represents:', options: ['Upper right first molar', 'Upper left first molar', 'Lower right first molar', 'Lower left first molar'], correctIndex: 2, explanation: 'Quadrant 4 = lower right; position 6 = first molar. So 46 = lower right first molar.' },
              { id: 'tn-post2', question: 'How many molars are in the primary dentition?', options: ['4', '6', '8', '12'], correctIndex: 2, explanation: 'Primary dentition has 8 molars (2 per quadrant × 4 quadrants = 8 primary molars).' },
              { id: 'tn-post3', question: 'Universal tooth #16 is:', options: ['Upper right third molar', 'Upper left third molar', 'Lower left third molar', 'Lower right third molar'], correctIndex: 1, explanation: 'Universal #1–16 are maxillary teeth. #1 = upper right 3rd molar; numbering goes across, so #16 = upper left 3rd molar.' },
              { id: 'tn-post4', question: 'In FDI notation, primary teeth are in quadrants:', options: ['1–4', '5–8', '1–8', 'A–D'], correctIndex: 1, explanation: 'FDI uses quadrants 1–4 for permanent teeth and 5–8 for primary (deciduous) teeth.' },
              { id: 'tn-post5', question: 'The number of teeth in the adult permanent dentition is:', options: ['20', '28', '32', '36'], correctIndex: 2, explanation: 'The full adult permanent dentition consists of 32 teeth, including 4 third molars (wisdom teeth).' },
            ],
            flashcards: [
              { front: 'Universal #1', back: 'Upper right third molar (maxillary right third molar)' },
              { front: 'Universal #32', back: 'Lower right third molar (mandibular right third molar)' },
              { front: 'FDI "11"', back: 'Upper right central incisor (quadrant 1, position 1)' },
              { front: 'FDI "36"', back: 'Lower left first molar (quadrant 3, position 6)' },
              { front: 'How many teeth in primary dentition?', back: '20 teeth (4 incisors + 4 laterals + 4 canines + 8 molars)' },
              { front: 'Palmer notation symbol for quadrant division', back: 'A cross (+) — numbers placed in the correct quadrant' },
              { front: 'FDI quadrant 4', back: 'Lower right (mandibular right)' },
              { front: 'Universal #17', back: 'Lower left third molar (mandibular left third molar)' },
            ],
          },
          {
            slug: 'permanent-incisors',
            title: 'Permanent Incisors',
            shortDescription: 'Morphology of maxillary and mandibular central and lateral incisors.',
            difficulty: 'medium',
            estimatedMinutes: 25,
            yearTag: 'BDS1',
            highYield: false,
            learningObjectives: [
              'Describe morphological differences between maxillary and mandibular incisors',
              'Identify the mesial and distal contacts and heights of contour',
              'Explain root morphology and pulp anatomy of incisors',
              'Differentiate central from lateral incisors clinically',
            ],
            notes: `<h2>Permanent Incisors</h2>
<h3>Maxillary Central Incisor</h3>
<p>The largest and most prominent anterior tooth. Crown is <strong>wider mesiodistally</strong> than any other anterior tooth. The labial surface is convex with a prominent mesial angle that is nearly 90°; the distal angle is more rounded. The <strong>cingulum</strong> is well-developed on the lingual. Root is single, conical, and slightly labially inclined. Average crown height: 10.5 mm; root: 13 mm.</p>
<h3>Maxillary Lateral Incisor</h3>
<p>Smaller than the central but similar in form. The distal incisal angle is significantly more rounded. The lingual fossa is deeper and <strong>palatogingival groove</strong> is a common variation predisposing to periodontal pockets. Root is long relative to crown. Most variable tooth in the dentition.</p>
<h3>Mandibular Central Incisor</h3>
<p>Smallest permanent tooth in the dentition. The crown is nearly <strong>bilaterally symmetrical</strong> — a hallmark feature used for identification. The lingual surface has marginal ridges and a small, shallow cingulum. The root is narrow and may have a <strong>labiolingual groove</strong>.</p>
<h3>Mandibular Lateral Incisor</h3>
<p>Slightly larger than the mandibular central. Unlike the central, it is <strong>asymmetric</strong> — the distal incisal angle is more rounded. The root is longer and may be slightly distally inclined.</p>`,
            keyPoints: [
              'Maxillary central: widest MD of all anteriors; mesial angle nearly 90°',
              'Mandibular central: smallest permanent tooth; nearly bilaterally symmetric',
              'Maxillary lateral: most variable tooth; palatogingival groove common',
              'Mandibular lateral: asymmetric (unlike the central which is symmetric)',
              'All incisors: single root, no bifurcation',
            ],
            mnemonics: [
              '"Max Central = Most Commanding" — widest and most prominent',
              '"Mand Central = Mirror Image" — bilaterally symmetric',
              '"Lateral = Lop-sided" — distal angle more rounded than central',
            ],
            clinicalRelevance: 'Palatogingival grooves on maxillary lateral incisors are major risk factors for localized periodontal disease and endo-perio lesions. Mandibular incisors are common sites for calculus accumulation due to lingual salivary duct openings.',
            vivaQuestions: [
              { q: 'Which is the smallest permanent tooth?', a: 'The mandibular central incisor is the smallest permanent tooth in the dentition.' },
              { q: 'What is a palatogingival groove and why is it clinically significant?', a: 'A palatogingival groove is a developmental groove on the lingual/palatal surface of maxillary lateral incisors extending from the cingulum onto the root. It creates a niche for plaque accumulation leading to localized periodontal pockets and endo-perio lesions.' },
              { q: 'How do you distinguish a mandibular central from a mandibular lateral incisor?', a: 'The mandibular central incisor is bilaterally symmetric. The mandibular lateral incisor is asymmetric, with a more rounded distal incisal angle, and is slightly larger overall.' },
            ],
            relatedTopics: ['permanent-canines', 'tooth-numbering'],
            preTestQuestions: [
              { id: 'pi-pre1', question: 'Which tooth is considered the smallest permanent tooth?', options: ['Maxillary lateral incisor', 'Mandibular lateral incisor', 'Mandibular central incisor', 'Maxillary central incisor'], correctIndex: 2, explanation: 'The mandibular central incisor is the smallest tooth in the permanent dentition.' },
              { id: 'pi-pre2', question: 'A distinguishing feature of the mandibular central incisor is:', options: ['Wide mesial contact', 'Bilateral symmetry', 'Prominent cingulum', 'Bifurcated root'], correctIndex: 1, explanation: 'The mandibular central incisor is nearly bilaterally symmetric, which is a hallmark used to distinguish it from the lateral incisor.' },
              { id: 'pi-pre3', question: 'The palatogingival groove is most commonly found on:', options: ['Maxillary central incisor', 'Mandibular lateral incisor', 'Maxillary lateral incisor', 'Mandibular central incisor'], correctIndex: 2, explanation: 'The palatogingival groove (radicular groove) is most commonly found on the maxillary lateral incisor and is a risk factor for periodontal disease.' },
            ],
            postTestQuestions: [
              { id: 'pi-post1', question: 'The widest mesiodistal dimension among anterior teeth belongs to:', options: ['Maxillary lateral incisor', 'Maxillary central incisor', 'Mandibular canine', 'Mandibular central incisor'], correctIndex: 1, explanation: 'The maxillary central incisor has the widest mesiodistal crown dimension of all anterior teeth (~8.5 mm).' },
              { id: 'pi-post2', question: 'The most variable tooth in terms of size and form is the:', options: ['Mandibular central incisor', 'Maxillary first premolar', 'Maxillary lateral incisor', 'Mandibular lateral incisor'], correctIndex: 2, explanation: 'The maxillary lateral incisor shows the most variation (peg lateral, congenitally missing, gemination, etc.).' },
              { id: 'pi-post3', question: 'The incisal angle that is more rounded on the maxillary central incisor is the:', options: ['Mesial angle', 'Distal angle', 'Both angles equally rounded', 'Neither — both are sharp'], correctIndex: 1, explanation: 'On the maxillary central incisor, the mesial incisal angle is nearly 90° (more square), while the distal angle is more rounded.' },
              { id: 'pi-post4', question: 'All incisors share which root characteristic?', options: ['Bifurcated root', 'Trifurcated root', 'Single conical root', 'C-shaped root'], correctIndex: 2, explanation: 'All incisors (maxillary and mandibular) have a single conical root with no bifurcation.' },
              { id: 'pi-post5', question: 'Which mandibular incisor is slightly asymmetric?', options: ['Central incisor', 'Lateral incisor', 'Both are symmetric', 'Neither is asymmetric'], correctIndex: 1, explanation: 'The mandibular lateral incisor is asymmetric, with a more rounded distal incisal angle. The mandibular central is nearly bilaterally symmetric.' },
            ],
            flashcards: [
              { front: 'Smallest permanent tooth', back: 'Mandibular central incisor' },
              { front: 'Widest mesiodistal anterior tooth', back: 'Maxillary central incisor (~8.5 mm)' },
              { front: 'Hallmark of mandibular central incisor', back: 'Bilateral symmetry' },
              { front: 'Most variable tooth in the dentition', back: 'Maxillary lateral incisor' },
              { front: 'Palatogingival groove — location and significance', back: 'Found on maxillary lateral incisor lingual surface; predisposes to localized periodontal pockets' },
              { front: 'Mesial incisal angle of maxillary central', back: 'Nearly 90° (more square/sharp than distal angle)' },
            ],
          },
          {
            slug: 'permanent-canines',
            title: 'Permanent Canines',
            shortDescription: 'Structure, function, and clinical significance of maxillary and mandibular canines.',
            difficulty: 'medium',
            estimatedMinutes: 20,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'Describe the morphology of maxillary and mandibular permanent canines',
              'Explain the role of canines in occlusion (canine guidance)',
              'Identify the longest root in the dentition',
              'Understand the clinical implications of canine impaction',
            ],
            notes: `<h2>Permanent Canines</h2>
<h3>General Features</h3>
<p>Canines are the <strong>corner stones of the dental arch</strong>, transitioning between the incisors and premolars. They have a single prominent cusp. The root is the <strong>longest of all teeth</strong>, providing excellent anchorage.</p>
<h3>Maxillary Canine</h3>
<p>Crown is pentagonal from the labial view. The mesial cusp slope is shorter than the distal cusp slope. There is a well-developed <strong>cingulum and lingual ridge</strong> on the palatal surface. Root is robust, long (~17 mm), and sometimes shows a labial convexity. <strong>Canine eminence</strong> (labial bony prominence) is clinically evident.</p>
<h3>Mandibular Canine</h3>
<p>Narrower than the maxillary canine. The crown appears less robust. The cusp tip is more centered over the root. Root is slightly shorter and may be <strong>bifurcated (labiolingual)</strong> in about 6% of cases.</p>
<h3>Occlusal Role</h3>
<p>In ideal occlusion, canines provide <strong>canine-protected occlusion</strong> (canine guidance) during lateral excursion, disoccluding posterior teeth and reducing lateral stress on the TMJ.</p>`,
            keyPoints: [
              'Longest root in the dentition — maxillary canine (~17 mm)',
              'Canine eminence = labial bony prominence over maxillary canine root',
              'Mesial cusp slope shorter than distal cusp slope (max canine)',
              'Mandibular canine may have bifurcated root (6% cases)',
              'Canines last teeth to be lost; strategic abutments for dentures',
            ],
            mnemonics: [
              '"Canines = Corner + Longest" — corner of arch, longest root',
              '"Mesial Slope Shorter" — remember MSS for max canine cusp slopes',
            ],
            clinicalRelevance: 'The maxillary canine is the most commonly impacted tooth after the third molar. Impacted canines cause resorption of adjacent teeth. Canines are key abutments for removable dentures due to their robust roots.',
            vivaQuestions: [
              { q: 'Which tooth has the longest root in the permanent dentition?', a: 'The maxillary canine has the longest root (~17 mm average).' },
              { q: 'What is canine guidance?', a: 'Canine guidance (canine-protected occlusion) is when the canines are the only teeth in contact during lateral excursion, causing all other teeth to disclude, thereby protecting posterior teeth from lateral forces.' },
              { q: 'What is a canine eminence?', a: 'The canine eminence is the labial bony prominence over the maxillary canine root that creates a visible ridge on the face, contributing to facial aesthetics.' },
            ],
            relatedTopics: ['permanent-incisors', 'permanent-premolars'],
            preTestQuestions: [
              { id: 'pc-pre1', question: 'Which tooth has the longest root in the permanent dentition?', options: ['Mandibular first molar', 'Maxillary central incisor', 'Maxillary canine', 'Mandibular canine'], correctIndex: 2, explanation: 'The maxillary canine has the longest root of all permanent teeth, averaging ~17 mm.' },
              { id: 'pc-pre2', question: 'The cusp slopes of the maxillary canine are such that:', options: ['Mesial slope is longer', 'Distal slope is shorter', 'Mesial slope is shorter', 'Both slopes are equal'], correctIndex: 2, explanation: 'The mesial cusp slope is shorter than the distal cusp slope on the maxillary canine.' },
              { id: 'pc-pre3', question: 'In canine-protected occlusion, lateral excursion causes:', options: ['All teeth to contact evenly', 'Only molars to contact', 'Posterior teeth to disclude', 'Incisors to guide the movement'], correctIndex: 2, explanation: 'In canine guidance, lateral excursion causes canines to bear the load while posterior teeth disclude, protecting them from lateral forces.' },
            ],
            postTestQuestions: [
              { id: 'pc-post1', question: 'The second most commonly impacted tooth is:', options: ['Maxillary lateral incisor', 'Mandibular canine', 'Maxillary canine', 'Mandibular third molar'], correctIndex: 2, explanation: 'The maxillary canine is the second most commonly impacted tooth, after the mandibular third molar.' },
              { id: 'pc-post2', question: 'Bifurcated roots are seen in approximately what percentage of mandibular canines?', options: ['1%', '6%', '15%', '25%'], correctIndex: 1, explanation: 'Approximately 6% of mandibular canines show a bifurcated root (labiolingual split).' },
              { id: 'pc-post3', question: 'What is the clinical relevance of the canine eminence?', options: ['It indicates periodontal disease', 'It is a bony prominence contributing to facial aesthetics', 'It marks the position of the mental foramen', 'It is a sign of canine impaction'], correctIndex: 1, explanation: 'The canine eminence is the labial bony prominence over the maxillary canine root, important for facial aesthetics and profile evaluation.' },
              { id: 'pc-post4', question: 'Which surface of the maxillary canine features a prominent lingual ridge?', options: ['Labial', 'Mesial', 'Distal', 'Lingual/Palatal'], correctIndex: 3, explanation: 'The maxillary canine has a well-developed cingulum and lingual ridge on the palatal/lingual surface.' },
              { id: 'pc-post5', question: 'Why are canines considered the last teeth to be lost?', options: ['Because they have the most enamel', 'Due to their long robust roots and strategic position', 'Because they are rarely affected by caries', 'Due to their proximity to salivary glands'], correctIndex: 1, explanation: 'Canines have the longest, most robust roots in the dentition and are positioned at the corners of the arch, making them the most resistant to periodontal bone loss and thus the last to be lost.' },
            ],
            flashcards: [
              { front: 'Longest root in permanent dentition', back: 'Maxillary canine (~17 mm)' },
              { front: 'Canine eminence', back: 'Labial bony prominence over maxillary canine root; contributes to facial aesthetics' },
              { front: 'Canine-protected occlusion', back: 'During lateral excursion, canines guide and posterior teeth disclude' },
              { front: 'Most commonly impacted (after 3rd molars)', back: 'Maxillary canine' },
              { front: 'Mandibular canine bifurcated root frequency', back: 'Approximately 6% of cases' },
              { front: 'Maxillary canine cusp slopes', back: 'Mesial slope SHORTER than distal slope' },
            ],
          },
          {
            slug: 'permanent-premolars',
            title: 'Permanent Premolars',
            shortDescription: 'Morphology, cusp arrangement, and clinical features of maxillary and mandibular premolars.',
            difficulty: 'medium',
            estimatedMinutes: 30,
            yearTag: 'BDS1',
            highYield: false,
            learningObjectives: [
              'Describe buccal and lingual cusp heights for all premolars',
              'Identify the tooth with a mesial root concavity (most clinically important)',
              'Explain why the maxillary first premolar has 2 roots',
              'Distinguish the three mandibular premolars morphologically',
            ],
            notes: `<h2>Permanent Premolars</h2>
<h3>Maxillary First Premolar</h3>
<p>Has <strong>two cusps</strong> (buccal and lingual) of nearly equal height, with the buccal slightly taller. Unique feature: <strong>two roots</strong> (buccal and lingual) in ~60% of cases. A <strong>mesial root concavity</strong> ("developmental depression") is found on the mesial root — clinically important in root planing. The mesial marginal ridge is shorter (lower) than the distal marginal ridge.</p>
<h3>Maxillary Second Premolar</h3>
<p>Similar to the first but usually has <strong>one root</strong>. The buccal and lingual cusps are nearly equal in height. The central groove is more complex with supplemental grooves radiating from it.</p>
<h3>Mandibular First Premolar</h3>
<p>Has a <strong>large buccal cusp and a very small lingual cusp</strong>. The mesiobuccal line angle is prominent. A transverse ridge connects the buccal and lingual cusps. Functionally more like a canine. Single root.</p>
<h3>Mandibular Second Premolar</h3>
<p>Usually has a <strong>2-cusp (buccal + 1 lingual) or 3-cusp (Y-type with buccal + 2 lingual) pattern</strong>. The 3-cusp type has a Y-shaped central groove. Single root. More molar-like in function.</p>`,
            keyPoints: [
              'Max 1st premolar: only premolar with 2 roots (~60%); mesial root concavity',
              'Max 1st premolar: mesial marginal ridge LOWER than distal (unique)',
              'Mandibular 1st premolar: large buccal cusp + tiny lingual cusp',
              'Mandibular 2nd premolar: 2-cusp or 3-cusp (Y-type) variants',
              'Premolars replace primary molars in the mixed dentition',
            ],
            mnemonics: [
              '"Max First = Two roots, Mesial Dip" — 2 roots, mesial concavity',
              '"Mand First Premolar = Fan-shaped" — one big buccal fan, tiny lingual',
            ],
            clinicalRelevance: 'The mesial root concavity of the maxillary first premolar is the most common cause of root perforations and furcation problems. Premolars are classic extraction sites in orthodontic treatment for space creation.',
            vivaQuestions: [
              { q: 'Which premolar has two roots and what is the clinical significance?', a: 'The maxillary first premolar has two roots (buccal and lingual) in ~60% of cases. The mesial root has a developmental concavity that complicates root canal treatment and periodontal root planing, and increases risk of root perforation.' },
              { q: 'Describe the difference between mandibular first and second premolars.', a: 'The mandibular first premolar has a large buccal cusp and a very small lingual cusp with a transverse ridge. The mandibular second premolar has a more balanced buccal-lingual cusp relationship and can have either 2 or 3 cusps (Y-type).' },
            ],
            relatedTopics: ['permanent-canines', 'permanent-molars'],
            preTestQuestions: [
              { id: 'pp-pre1', question: 'Which premolar most commonly has two roots?', options: ['Maxillary second premolar', 'Mandibular first premolar', 'Maxillary first premolar', 'Mandibular second premolar'], correctIndex: 2, explanation: 'The maxillary first premolar has two roots (buccal and lingual) in approximately 60% of cases.' },
              { id: 'pp-pre2', question: 'The mandibular first premolar is characterized by:', options: ['Equal-sized buccal and lingual cusps', 'Large lingual and small buccal cusp', 'Large buccal and very small lingual cusp', 'Three cusps in Y-pattern'], correctIndex: 2, explanation: 'The mandibular first premolar has a large buccal cusp and a very small (often rudimentary) lingual cusp.' },
              { id: 'pp-pre3', question: 'A "Y-groove pattern" is associated with which premolar?', options: ['Maxillary first premolar', 'Maxillary second premolar', 'Mandibular first premolar', 'Mandibular second premolar'], correctIndex: 3, explanation: 'The 3-cusp type of mandibular second premolar has a Y-shaped central groove pattern.' },
            ],
            postTestQuestions: [
              { id: 'pp-post1', question: 'The mesial marginal ridge of the maxillary first premolar is:', options: ['Higher than the distal', 'Equal to the distal', 'Lower than the distal', 'Absent'], correctIndex: 2, explanation: 'The mesial marginal ridge of the maxillary first premolar is shorter (lower) than the distal marginal ridge — a unique identifying feature.' },
              { id: 'pp-post2', question: 'Premolars in the permanent dentition replace which primary teeth?', options: ['Primary incisors', 'Primary canines', 'Primary molars', 'Primary first molars only'], correctIndex: 2, explanation: 'The premolars replace the primary molars (both first and second primary molars) during the mixed dentition phase.' },
              { id: 'pp-post3', question: 'The mesial root concavity of the maxillary first premolar is clinically important because:', options: ['It predisposes to caries', 'It is the most common site for furcation involvement and perforation during root canal', 'It causes impaction', 'It leads to enamel hypoplasia'], correctIndex: 1, explanation: 'The mesial root concavity (developmental depression) of the maxillary first premolar creates the furcation entrance and increases risk of root perforation during endodontic access or root planing.' },
              { id: 'pp-post4', question: 'Which premolar has a transverse ridge connecting buccal and lingual cusps?', options: ['Maxillary first premolar', 'Maxillary second premolar', 'Mandibular first premolar', 'Mandibular second premolar'], correctIndex: 2, explanation: 'The mandibular first premolar has a prominent transverse ridge connecting the large buccal cusp tip to the small lingual cusp tip.' },
              { id: 'pp-post5', question: 'In how many cases does the maxillary second premolar have two roots?', options: ['~60%', '~40%', 'Rarely (< 10%)', 'Never'], correctIndex: 2, explanation: 'The maxillary second premolar rarely has two roots (< 10% of cases), unlike the maxillary first premolar (~60%).' },
            ],
            flashcards: [
              { front: 'Maxillary first premolar roots', back: 'Two roots (buccal + lingual) in ~60% of cases; mesial root concavity' },
              { front: 'Which premolar has mesial marginal ridge lower than distal?', back: 'Maxillary first premolar' },
              { front: 'Mandibular first premolar cusp description', back: 'Large buccal cusp + very small lingual cusp; transverse ridge present' },
              { front: 'Mandibular second premolar variants', back: '2-cusp type (H-groove) or 3-cusp type (Y-groove)' },
              { front: 'Mesial root concavity — which tooth?', back: 'Maxillary first premolar (significant for perio and endo)' },
            ],
          },
          {
            slug: 'permanent-molars',
            title: 'Permanent Molars',
            shortDescription: 'Cusp anatomy, root configuration, and landmarks of maxillary and mandibular molars.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'List and name all cusps of maxillary and mandibular first molars',
              'Describe the root configuration of each molar',
              'Identify the Carabelli cusp and its significance',
              'Explain the cusp of Ennis on mandibular second molar',
            ],
            notes: `<h2>Permanent Molars</h2>
<h3>Maxillary First Molar</h3>
<p>Largest tooth in the maxillary arch. Has <strong>4 main cusps</strong>: mesiobuccal (MB), distobuccal (DB), mesiolingual (ML — largest cusp), and distolingual (DL). The <strong>5th cusp of Carabelli</strong> may appear on the mesiolingual cusp. The oblique ridge connects MB and DL cusps. <strong>Three roots</strong>: palatal (longest), mesiobuccal (most curved — 2 root canals common), and distobuccal.</p>
<h3>Maxillary Second Molar</h3>
<p>Similar to first molar but slightly smaller. The DL cusp is smaller and may be absent, giving it a rhomboid shape. The Carabelli cusp is rare. Three roots but generally more convergent.</p>
<h3>Mandibular First Molar</h3>
<p>Largest tooth in the mandibular arch. Has <strong>5 cusps</strong>: mesiobuccal (MB), distobuccal (DB), distal, mesiolingual (ML), and distolingual (DL). The <strong>distal cusp</strong> is unique to the mandibular first molar — makes it easily identifiable. Two roots: mesial (wider, two canals) and distal.</p>
<h3>Mandibular Second Molar</h3>
<p>Usually has <strong>4 cusps</strong> (no distal cusp) arranged in a cross (+) pattern. Two roots (mesial and distal). Less variable than the first molar. The <strong>cusp of Ennis</strong> is an accessory cusp sometimes found.</p>`,
            keyPoints: [
              'Maxillary 1st molar: 4 cusps + Carabelli; oblique ridge; 3 roots (palatal longest)',
              'Mandibular 1st molar: 5 cusps (includes distal cusp) — only molar with 5 cusps commonly',
              'Largest cusp of maxillary first molar = mesiolingual cusp',
              'Mesiobuccal root of max molars: most likely to have 2 root canals (MB2)',
              'Mandibular 2nd molar: 4 cusps, cross-pattern, 2 roots',
            ],
            mnemonics: [
              '"Max 1st Molar — My Dear Mother Loves Carabelli" = MB, DB, ML, DL, + Carabelli',
              '"Mand 1st Molar — 5 Brothers in a House" = 5 cusps',
              '"MB root = Most Branchy" — mesiobuccal root most likely to have MB2 canal',
            ],
            clinicalRelevance: 'The mesiobuccal root of maxillary molars is notorious for having 2 canals (MB2), missed in up to 50% of initial root canal treatments. The Carabelli cusp can be mistaken for a groove defect. Mandibular first molars are the most commonly affected teeth in caries and are often the first permanent teeth extracted.',
            vivaQuestions: [
              { q: 'Name the cusps of the mandibular first molar and what makes it unique.', a: 'The mandibular first molar has 5 cusps: mesiobuccal, distobuccal, distal, mesiolingual, and distolingual. It is the only molar that consistently has 5 cusps, and the distal cusp is its key identifying feature.' },
              { q: 'What is the Carabelli cusp?', a: 'The Carabelli cusp (cusp of Carabelli) is a 5th accessory cusp found on the mesiolingual cusp of the maxillary first molar. It is a non-functional tubercle, most prominent in Caucasians, and has genetic significance. Its presence can be mistaken for a groove or restoration.' },
              { q: 'Which root of the maxillary molar has the most canals and why is this clinically important?', a: 'The mesiobuccal root of the maxillary first molar has a second canal (MB2) in up to 90% of cases. MB2 is often missed during root canal treatment, leading to treatment failure. CBCT is often used to detect it.' },
            ],
            relatedTopics: ['permanent-premolars', 'tooth-numbering'],
            preTestQuestions: [
              { id: 'pm-pre1', question: 'How many cusps does the mandibular first molar typically have?', options: ['3', '4', '5', '6'], correctIndex: 2, explanation: 'The mandibular first molar typically has 5 cusps: mesiobuccal, distobuccal, distal, mesiolingual, and distolingual.' },
              { id: 'pm-pre2', question: 'The Carabelli cusp is found on which surface of the maxillary first molar?', options: ['Mesiobuccal cusp', 'Distobuccal cusp', 'Mesiolingual cusp', 'Distolingual cusp'], correctIndex: 2, explanation: 'The Carabelli cusp appears on the mesiolingual cusp (the largest cusp) of the maxillary first molar.' },
              { id: 'pm-pre3', question: 'The oblique ridge of the maxillary first molar connects:', options: ['MB and ML cusps', 'DB and DL cusps', 'MB and DL cusps', 'DB and ML cusps'], correctIndex: 2, explanation: 'The oblique ridge connects the mesiobuccal (MB) and distolingual (DL) cusps of the maxillary first molar — a characteristic landmark.' },
            ],
            postTestQuestions: [
              { id: 'pm-post1', question: 'The longest root of the maxillary first molar is the:', options: ['Mesiobuccal root', 'Distobuccal root', 'Palatal root', 'All are equal'], correctIndex: 2, explanation: 'The palatal (lingual) root of the maxillary first molar is the longest and most easily instrumented in root canal treatment.' },
              { id: 'pm-post2', question: 'MB2 canal in the maxillary first molar mesiobuccal root is present in approximately:', options: ['10%', '25%', '50%', '90%'], correctIndex: 3, explanation: 'Studies show the MB2 canal is present in ~70–90% of maxillary first molars. It is the most commonly missed canal in endodontic treatment.' },
              { id: 'pm-post3', question: 'The mandibular second molar differs from the first molar by:', options: ['Having 5 cusps', 'Having no distal cusp (4 cusps)', 'Having 3 roots', 'Having a Carabelli cusp'], correctIndex: 1, explanation: 'The mandibular second molar has 4 cusps (no distal cusp) arranged in a + pattern, unlike the first molar which has 5 cusps.' },
              { id: 'pm-post4', question: 'The largest cusp of the maxillary first molar is the:', options: ['Mesiobuccal', 'Distobuccal', 'Mesiolingual', 'Distolingual'], correctIndex: 2, explanation: 'The mesiolingual cusp is the largest cusp of the maxillary first molar. It is also the cusp that bears the Carabelli tubercle.' },
              { id: 'pm-post5', question: 'Which is the first permanent tooth to erupt?', options: ['Maxillary central incisor', 'Mandibular central incisor', 'Mandibular first molar', 'Maxillary first molar'], correctIndex: 2, explanation: 'The mandibular first molar is usually the first permanent tooth to erupt (around age 6), along with the mandibular central incisor.' },
            ],
            flashcards: [
              { front: 'Cusps of maxillary first molar', back: 'MB, DB, ML (largest), DL — plus Carabelli (5th accessory)' },
              { front: 'Oblique ridge — maxillary first molar', back: 'Connects MB and DL cusps' },
              { front: 'Cusps of mandibular first molar', back: 'MB, DB, Distal, ML, DL — 5 cusps total' },
              { front: 'What makes mandibular first molar unique?', back: 'Only molar with 5 cusps; distal cusp is the identifying feature' },
              { front: 'MB2 canal', back: 'Second canal in mesiobuccal root of maxillary molars; present in ~90%; most missed canal' },
              { front: 'Carabelli cusp location', back: 'On the mesiolingual cusp of maxillary first molar' },
              { front: 'Palatal root — maxillary molar', back: 'Longest root; most straight; easiest to instrument' },
            ],
          },
        ]
      },
      {
        id: 'da-u2',
        title: 'Occlusion & Articulation',
        topics: [
          {
            slug: 'angles-classification',
            title: "Angle's Classification of Malocclusion",
            shortDescription: "Angle's 3-class system based on first molar relationship.",
            difficulty: 'easy',
            estimatedMinutes: 20,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              "Define Angle's three classes of malocclusion",
              'Describe subdivisions within each class',
              'Apply clinical examination skills to classify malocclusion',
              "Understand the limitations of Angle's classification",
            ],
            notes: `<h2>Angle's Classification of Malocclusion</h2>
<p>Proposed by <strong>Edward Angle (1899)</strong>, this is the most widely used classification of malocclusion, based on the mesiodistal relationship of the <strong>mandibular first molar to the maxillary first molar</strong>.</p>
<h3>Class I (Neutrocclusion)</h3>
<p>The mesiobuccal cusp of the <strong>maxillary first molar</strong> occludes in the <strong>buccal groove of the mandibular first molar</strong>. The anteroposterior jaw relationship is normal. Malocclusion is confined to individual tooth positions (crowding, spacing, rotations).</p>
<h3>Class II (Distocclusion)</h3>
<p>The mandibular first molar is <strong>distal</strong> to its normal position relative to the maxillary molar. Two divisions:
<ul><li><strong>Division 1</strong>: Upper incisors are proclined (increased overjet)</li>
<li><strong>Division 2</strong>: Upper incisors are retroclined (deep overbite, retruded centrals)</li></ul>
Each division can be a <strong>subdivision</strong> if the malocclusion affects only one side.</p>
<h3>Class III (Mesiocclusion)</h3>
<p>The mandibular first molar is <strong>mesial</strong> to normal position. May present with anterior crossbite. Can be dental, skeletal, or both. True Class III is skeletal (prognathic mandible).</p>`,
            keyPoints: [
              "Angle's basis: maxillary first molar vs. mandibular first molar buccal groove",
              'Class I: mesiobuccal cusp of max molar in buccal groove of mand molar (NORMAL)',
              'Class II Div 1: proclined upper incisors; Div 2: retroclined centrals, deep bite',
              'Class III: mandibular molar mesial to normal (prognathic mandible)',
              "Limitation: doesn't account for vertical or transverse discrepancies",
            ],
            mnemonics: [
              '"I is Ideal, II is too far Back, III is too far Forward" — for mand molar position',
              '"Div 1 = Driving Forward (proclined), Div 2 = Diving Back (retroclined)"',
            ],
            clinicalRelevance: "Angle's classification guides orthodontic treatment planning. Class II Div 2 with deep overbite requires bite opening mechanics. Class III often requires orthognathic surgery in adults.",
            vivaQuestions: [
              { q: "On what landmark is Angle's classification based?", a: "Angle's classification is based on the relationship of the mesiobuccal cusp of the maxillary first molar to the buccal groove of the mandibular first molar." },
              { q: "What are the two divisions of Class II malocclusion?", a: "Class II Division 1: Upper incisors are proclined with increased overjet. Class II Division 2: Upper incisors are retroclined with a deep overbite. Each can be further categorized as a subdivision if unilateral." },
            ],
            relatedTopics: ['curve-of-spee', 'permanent-molars'],
            preTestQuestions: [
              { id: 'ac-pre1', question: "In Angle's Class I malocclusion, the mesiobuccal cusp of the maxillary first molar occludes with:", options: ['Mesial groove of mandibular first molar', 'Buccal groove of mandibular first molar', 'Distal cusp of mandibular first molar', 'Embrasure between mandibular premolars'], correctIndex: 1, explanation: "In Class I (normal) molar relationship, the mesiobuccal cusp of the maxillary first molar occludes in the buccal groove of the mandibular first molar." },
              { id: 'ac-pre2', question: "Class II Division 2 is characterized by:", options: ['Proclined upper incisors', 'Retroclined upper incisors and deep overbite', 'Anterior crossbite', 'Mesially-positioned mandibular molar'], correctIndex: 1, explanation: "Class II Div 2 features retroclined (lingually-tipped) maxillary central incisors, often with a very deep overbite." },
              { id: 'ac-pre3', question: "In Class III malocclusion, the mandibular first molar is positioned:", options: ['Distally', 'At normal position', 'Mesially', 'Vertically higher'], correctIndex: 2, explanation: "In Class III, the mandibular first molar is mesial to its normal Class I position relative to the maxillary first molar." },
            ],
            postTestQuestions: [
              { id: 'ac-post1', question: "Who proposed the first systematic classification of malocclusion?", options: ['Simon', 'Dewey', 'Angle', 'Skeletal'], correctIndex: 2, explanation: "Edward Angle proposed his landmark classification of malocclusion in 1899, based on the molar relationship." },
              { id: 'ac-post2', question: "What is the main limitation of Angle's classification?", options: ['It does not include molar relationships', 'It ignores vertical and transverse skeletal discrepancies', 'It cannot be used for adults', 'It applies only to primary dentition'], correctIndex: 1, explanation: "Angle's classification focuses only on the anteroposterior molar relationship and does not account for vertical (deep/open bite) or transverse (crossbite) skeletal discrepancies." },
              { id: 'ac-post3', question: "A patient has an anterior crossbite with a mesially positioned mandibular molar. This is:", options: ["Class I", "Class II Div 1", "Class II Div 2", "Class III"], correctIndex: 3, explanation: "Anterior crossbite with mesially positioned mandibular molar (prognathic) is characteristic of Class III malocclusion." },
              { id: 'ac-post4', question: "Class II subdivision is when:", options: ['Both sides are Class II', 'Only one side is Class II', 'Incisors are retroclined', 'The molars are missing'], correctIndex: 1, explanation: "A subdivision is when the malocclusion affects only one side — e.g., right side is Class II, left side is Class I." },
              { id: 'ac-post5', question: "Increased overjet is most associated with:", options: ['Class I', 'Class II Division 1', 'Class II Division 2', 'Class III'], correctIndex: 1, explanation: "Class II Division 1 features proclined upper incisors leading to increased overjet (horizontal overlap)." },
            ],
            flashcards: [
              { front: "Angle's Class I landmark", back: "MB cusp of max 1st molar in buccal groove of mand 1st molar" },
              { front: "Class II Div 1 vs Div 2", back: "Div 1 = proclined uppers (increased overjet); Div 2 = retroclined centrals (deep bite)" },
              { front: "Class III features", back: "Mandibular molar mesial to normal; often prognathic mandible; anterior crossbite" },
              { front: "Angle's year of proposal", back: "1899" },
              { front: "Limitation of Angle's system", back: "Doesn't account for vertical or transverse skeletal discrepancies" },
            ],
          },
          {
            slug: 'curve-of-spee',
            title: 'Curves of Occlusion',
            shortDescription: 'Curve of Spee, Wilson, and Monson sphere — occlusal plane curvatures.',
            difficulty: 'medium',
            estimatedMinutes: 20,
            yearTag: 'BDS2',
            highYield: false,
            learningObjectives: [
              'Define and describe the Curve of Spee',
              'Explain the Curve of Wilson',
              'Understand Monson\'s sphere of occlusion',
              'Relate occlusal curves to balanced occlusion in complete dentures',
            ],
            notes: `<h2>Curves of Occlusion</h2>
<h3>Curve of Spee (Anteroposterior)</h3>
<p>Described by <strong>Ferdinand Graf von Spee (1890)</strong>. A curved line drawn in the <strong>sagittal plane</strong> connecting the cusp tips from the mandibular canine through the buccal cusps of premolars and molars. In ideal occlusion, this curve is slightly concave (upward) when viewed from the side. It follows an arc of approximately 65–70 mm radius. A deep Curve of Spee is associated with deep overbite; a flat curve with open bite tendencies.</p>
<h3>Curve of Wilson (Mediolateral)</h3>
<p>A curvature in the <strong>frontal plane</strong> across the arch, connecting the buccal and lingual cusp tips of a specific tooth from one side to the other. Mandibular posterior teeth are tilted lingually, making lingual cusps lower; maxillary posteriors are tilted buccally. This creates a mediolateral curve necessary for balanced occlusion.</p>
<h3>Monson's Sphere</h3>
<p>Proposed by <strong>Monson (1920)</strong>. The occlusal surfaces of all teeth lie on the surface of a sphere of approximately <strong>4 inch (10 cm) radius</strong> with the center at the crista galli. Combines curves of Spee and Wilson into a 3-dimensional concept.</p>`,
            keyPoints: [
              'Curve of Spee: sagittal plane; canine → molars; slightly concave upward',
              'Curve of Wilson: frontal plane; connects buccal-lingual cusps across arch',
              "Monson's sphere: 4-inch radius; center at crista galli",
              'Deep curve of Spee → deep overbite; Flat curve → open bite',
              'Critical for complete denture balanced occlusion',
            ],
            mnemonics: [
              '"Spee = Side-view" (sagittal), "Wilson = Wide" (frontal/mediolateral)',
              '"Monson = 4 inches from crista galli"',
            ],
            clinicalRelevance: 'Understanding occlusal curves is essential for constructing complete dentures with balanced occlusion. A deep Curve of Spee must be leveled before orthodontic treatment with mechanics such as reverse curve arch wires.',
            vivaQuestions: [
              { q: 'What is the Curve of Spee and its clinical significance?', a: 'The Curve of Spee is a curved line in the sagittal plane connecting the cusp tips from canine to last molar. It is significant in orthodontics (must be leveled to correct deep bite) and in complete denture construction (ensures balanced occlusion).' },
              { q: "What is Monson's sphere?", a: "Monson's sphere describes all occlusal surfaces lying on a sphere of 4-inch radius, centered at the crista galli. It integrates the Curve of Spee and Curve of Wilson into a 3D concept useful in denture construction." },
            ],
            relatedTopics: ['angles-classification', 'permanent-molars'],
            preTestQuestions: [
              { id: 'cs-pre1', question: 'The Curve of Spee is described in which plane?', options: ['Frontal plane', 'Sagittal plane', 'Transverse plane', 'Axial plane'], correctIndex: 1, explanation: 'The Curve of Spee is an anteroposterior curvature described in the sagittal plane.' },
              { id: 'cs-pre2', question: 'The Curve of Wilson is a curvature in the:', options: ['Sagittal plane', 'Transverse plane', 'Frontal plane', 'Axial plane'], correctIndex: 2, explanation: 'The Curve of Wilson is a mediolateral curvature described in the frontal (coronal) plane.' },
              { id: 'cs-pre3', question: "Monson's sphere has a radius of approximately:", options: ['2 inches', '4 inches', '6 inches', '10 inches'], correctIndex: 1, explanation: "Monson's sphere has a radius of approximately 4 inches (10 cm), with the center at the crista galli." },
            ],
            postTestQuestions: [
              { id: 'cs-post1', question: 'A deep Curve of Spee is clinically associated with:', options: ['Anterior open bite', 'Deep overbite', 'Posterior crossbite', 'Edge-to-edge occlusion'], correctIndex: 1, explanation: 'A deep (pronounced) Curve of Spee is associated with increased overbite (deep bite) because the posterior teeth are positioned more inferiorly.' },
              { id: 'cs-post2', question: 'The Curve of Spee begins at:', options: ['The incisal edge of the central incisor', 'The tip of the mandibular canine', 'The distal cusp of the third molar', 'The condylar head'], correctIndex: 1, explanation: 'The Curve of Spee classically starts from the tip of the mandibular canine and extends through the buccal cusp tips to the last molar.' },
              { id: 'cs-post3', question: "Who described the anteroposterior curve of occlusion?", options: ['Wilson', 'Monson', 'Spee', 'Angle'], correctIndex: 2, explanation: "Ferdinand Graf von Spee described the anteroposterior curve of occlusion in 1890." },
              { id: 'cs-post4', question: 'Occlusal curves are most critical in constructing:', options: ['Fixed partial dentures', 'Single implants', 'Complete dentures', 'Orthodontic retainers'], correctIndex: 2, explanation: 'Balanced occlusion (achieved through proper Curve of Spee, Curve of Wilson, and other factors) is critical in complete dentures to prevent tipping/rocking.' },
              { id: 'cs-post5', question: "The center of Monson's sphere of occlusion is located at the:", options: ['Sella turcica', 'Crista galli', 'Condylar head', 'Orbital rim'], correctIndex: 1, explanation: "Monson placed the center of his sphere at the crista galli (on the ethmoid bone), at approximately 4-inch distance from the occlusal plane." },
            ],
            flashcards: [
              { front: 'Curve of Spee — plane and description', back: 'Sagittal plane; anteroposterior; canine tip → buccal cusps → last molar; concave upward' },
              { front: 'Curve of Wilson — plane', back: 'Frontal (coronal) plane; mediolateral curvature across arch' },
              { front: "Monson's sphere radius", back: '4 inches (~10 cm); center at crista galli' },
              { front: 'Deep curve of Spee → ?', back: 'Deep overbite' },
              { front: 'Clinical importance of Curve of Spee in orthodontics', back: 'Must be leveled (flattened) to correct deep bite — done with reverse curve arch wire' },
            ],
          },
          {
            slug: 'overjet-overbite',
            title: 'Overjet, Overbite & Crossbite',
            shortDescription: 'Quantifying the vertical and horizontal relationships of anterior teeth.',
            difficulty: 'easy',
            estimatedMinutes: 15,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Define and measure overjet and overbite',
              'Distinguish anterior and posterior crossbite',
              'Understand the clinical implications of each',
              'Identify edge-to-edge and open bite relationships',
            ],
            notes: `<h2>Overjet, Overbite & Crossbite</h2>
<h3>Overjet</h3>
<p><strong>Overjet (horizontal overlap)</strong> is the horizontal distance between the labial surface of the lower incisors and the upper incisors, measured parallel to the occlusal plane. Normal: <strong>2–4 mm</strong>. Increased in Class II Div 1; reduced or negative in Class III.</p>
<h3>Overbite</h3>
<p><strong>Overbite (vertical overlap)</strong> is the vertical overlap of the maxillary incisors over the mandibular incisors, measured perpendicular to the occlusal plane. Normal: <strong>2–4 mm</strong> (or 1/3 of lower incisor crown height). <em>Deep overbite</em>: > 4 mm. <em>Open bite</em>: negative overbite (teeth don't overlap).</p>
<h3>Crossbite</h3>
<p>When one or more teeth occlude on the wrong side of the arch:<br/>
<strong>Anterior crossbite</strong>: maxillary incisors occlude lingual to mandibular incisors (often Class III feature).<br/>
<strong>Posterior crossbite</strong>: buccal cusp of max posterior tooth occludes lingual to buccal cusp of mand posterior tooth.</p>`,
            keyPoints: [
              'Overjet: horizontal; normal 2–4 mm; measured parallel to occlusal plane',
              'Overbite: vertical; normal 2–4 mm or 1/3 of lower incisor height',
              'Deep overbite: > 4 mm vertical overlap',
              'Open bite: negative overbite; teeth don\'t meet',
              'Anterior crossbite: upper incisors behind lower incisors',
            ],
            mnemonics: [
              '"Overjet = Jet goes horizontal (forward)", "Overbite = Bite goes vertical (up/down)"',
              '"OVER-Jet — J is horizontal like a runway"',
            ],
            clinicalRelevance: 'Deep overbite can cause trauma to the palatal mucosa. Posterior crossbites are often associated with mandibular shifts and TMJ problems. Anterior crossbite in children should be treated early to prevent skeletal changes.',
            vivaQuestions: [
              { q: 'What is the normal range for overjet and overbite?', a: 'Normal overjet: 2–4 mm (horizontal overlap). Normal overbite: 2–4 mm or approximately 1/3 of the lower incisor crown height (vertical overlap).' },
              { q: 'What is an anterior crossbite and when should it be treated?', a: 'An anterior crossbite is when one or more maxillary incisors occlude lingual to (behind) the mandibular incisors. It should be treated early in children (ideally during the mixed dentition) to prevent abnormal growth of the mandible and palate.' },
            ],
            relatedTopics: ['angles-classification', 'curve-of-spee'],
            preTestQuestions: [
              { id: 'oo-pre1', question: 'Normal overjet is:', options: ['0–1 mm', '1–2 mm', '2–4 mm', '4–6 mm'], correctIndex: 2, explanation: 'Normal overjet (horizontal overlap) is 2–4 mm.' },
              { id: 'oo-pre2', question: 'Overbite is measured:', options: ['Horizontally, parallel to occlusal plane', 'Vertically, perpendicular to occlusal plane', 'Diagonally at 45°', 'From the gingival margin'], correctIndex: 1, explanation: 'Overbite is the vertical overlap of incisors measured perpendicular to the occlusal plane.' },
              { id: 'oo-pre3', question: 'An anterior crossbite means:', options: ['Upper incisors are in front of lower incisors', 'Upper incisors are behind lower incisors', 'Upper incisors are edge-to-edge with lower incisors', 'Upper incisors are significantly higher than lower incisors'], correctIndex: 1, explanation: 'In anterior crossbite, the maxillary incisors occlude lingual to (behind) the mandibular incisors — the opposite of normal.' },
            ],
            postTestQuestions: [
              { id: 'oo-post1', question: 'Open bite is defined as:', options: ['Increased overbite > 4 mm', 'Negative overbite — teeth don\'t overlap', 'Edge-to-edge incisal relationship', 'Class III molar relationship'], correctIndex: 1, explanation: 'Open bite (negative overbite) occurs when the teeth fail to overlap vertically — there is a gap between upper and lower teeth.' },
              { id: 'oo-post2', question: 'A "deep overbite" is defined as vertical overlap of:', options: ['1–2 mm', '2–4 mm', 'Greater than 4 mm', 'Less than 0 mm'], correctIndex: 2, explanation: 'Deep overbite is typically defined as a vertical overlap greater than 4 mm (or more than 1/3 of the lower incisor crown).' },
              { id: 'oo-post3', question: 'Increased overjet is characteristic of which malocclusion?', options: ['Class I', 'Class II Division 1', 'Class II Division 2', 'Class III'], correctIndex: 1, explanation: 'Class II Division 1 features proclined maxillary incisors, resulting in increased (excessive) overjet.' },
              { id: 'oo-post4', question: 'Early treatment of posterior crossbite in children is recommended because:', options: ['It prevents wisdom tooth impaction', 'It may cause mandibular shift and TMJ problems if untreated', 'It affects speech immediately', 'It causes premature primary tooth loss'], correctIndex: 1, explanation: 'Posterior crossbites, especially with a mandibular shift (pseudo-Class III), should be treated early to prevent skeletal asymmetry and TMJ dysfunction.' },
              { id: 'oo-post5', question: 'Edge-to-edge incisal relationship means:', options: ['Overbite is 0 mm', 'The incisors contact at their incisal edges with no overlap', 'Class III relationship', 'Both A and B'], correctIndex: 3, explanation: 'Edge-to-edge means the incisors meet exactly at their edges with 0 mm overbite. Both A and B are correct descriptions.' },
            ],
            flashcards: [
              { front: 'Overjet definition', back: 'Horizontal overlap of incisors; normal = 2–4 mm; measured parallel to occlusal plane' },
              { front: 'Overbite definition', back: 'Vertical overlap of incisors; normal = 2–4 mm; measured perpendicular to occlusal plane' },
              { front: 'Deep overbite threshold', back: 'Greater than 4 mm vertical overlap' },
              { front: 'Open bite', back: 'Negative overbite — no vertical overlap between upper and lower teeth' },
              { front: 'Anterior crossbite', back: 'Upper incisors occlude lingual to (behind) lower incisors' },
            ],
          },
        ]
      }
    ]
  },
  {
    slug: 'dental-histology',
    title: 'Dental Histology',
    units: [
      {
        id: 'dh-u1',
        title: 'Enamel',
        topics: [
          {
            slug: 'enamel-structure',
            title: 'Enamel Structure & Composition',
            shortDescription: 'The hardest biologic tissue — composition, rods, cross-striations, and key features.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'State the composition of enamel (inorganic, organic, water percentages)',
              'Describe enamel rod (prism) structure and its significance in cavity preparation',
              'Identify key enamel structures: Hunter-Schreger bands, incremental lines of Retzius, neonatal line',
              'Explain the clinical relevance of gnarled enamel and dead tracts',
            ],
            notes: `<h2>Enamel Structure & Composition</h2>
<h3>Composition</h3>
<ul>
<li><strong>Inorganic (Hydroxyapatite)</strong>: ~96% by weight, ~87% by volume</li>
<li><strong>Organic matrix</strong>: ~1–2% (amelogenins, enamelins, ameloblastins)</li>
<li><strong>Water</strong>: ~2–4%</li>
</ul>
<p>Enamel is the <strong>hardest calcified tissue in the body</strong> (hardness: 5 on Mohs scale).</p>
<h3>Enamel Rods (Prisms)</h3>
<p>Enamel is composed of ~5 million rods (prisms) per tooth. Each rod is formed by a single ameloblast. Rods run from the DEJ to the outer surface, but not always perpendicular — they follow a spiral/interweaving path. The keyhole (paddle) shape: the head contains crystallites roughly parallel to the rod axis; the tail (between rods) contains crystallites at ~65° to the rod axis. <strong>Inter-rod enamel</strong> fills between rods.</p>
<h3>Hunter-Schreger Bands</h3>
<p>Alternating light and dark bands seen in longitudinal ground sections under reflected light. Result from the <strong>interweaving or decussation of enamel rods</strong>. Located in the inner 2/3 of enamel. Their function: resist fracture propagation.</p>
<h3>Lines of Retzius</h3>
<p>Incremental lines representing <strong>periodic growth rhythm</strong> of enamel (~7–10 day rhythm). Seen in cross-section as concentric rings. Where lines reach the outer surface, they create <strong>perikymata</strong> (surface ridges). The <strong>neonatal line</strong> is an accentuated line of Retzius marking birth, seen in both primary teeth and first permanent molars.</p>
<h3>Other Structures</h3>
<ul>
<li><strong>Enamel tufts</strong>: Hypomineralized groups of rods at the DEJ; not clinically significant</li>
<li><strong>Enamel lamellae</strong>: Thin fault lines through full thickness; may provide bacterial ingress pathway</li>
<li><strong>Enamel spindles</strong>: Dentinal tubule extensions into enamel; may mediate pain</li>
<li><strong>Dead tracts</strong>: Groups of tubules filled with air (appearing dark in ground section); indicate tubular death from injury/caries</li>
<li><strong>Gnarled enamel</strong>: Interweaving rods at cusp tip; resists masticatory stress</li>
</ul>`,
            keyPoints: [
              'Enamel: 96% inorganic (hydroxyapatite), ~2% organic, ~2% water',
              'Hardest biologic tissue; hardness 5 on Mohs scale',
              'Hunter-Schreger bands: enamel rod decussation; resists fracture',
              'Lines of Retzius: incremental growth lines; 7–10 day rhythm',
              'Neonatal line: accentuated Retzius line at birth (primary + first permanent molars)',
              'Enamel lamellae: extend full thickness; potential bacterial ingress route',
            ],
            mnemonics: [
              '"Enamel 96-2-2" → 96% mineral, 2% organic, 2% water',
              '"Hunter-Schreger = Hunting in Zigzag" → rods zig-zag (decussate)',
              '"Retzius Lines = Rings of Retention" → periodic growth; 7–10 days',
            ],
            clinicalRelevance: 'Enamel rod direction dictates cavity wall preparation — walls should be cut perpendicular to rods to avoid unsupported rods that fracture. Enamel lamellae are points of weakness for caries entry. The neonatal line in primary teeth helps forensic age estimation.',
            vivaQuestions: [
              { q: 'What is the composition of enamel?', a: 'By weight: ~96% inorganic (hydroxyapatite), ~1–2% organic (amelogenins, enamelins), ~2–4% water. It is the hardest calcified tissue in the body.' },
              { q: 'What are Hunter-Schreger bands and what is their function?', a: 'Hunter-Schreger bands are alternating light and dark bands in enamel seen in longitudinal ground sections under reflected light, caused by the decussation (interweaving) of enamel rods in different directions. Their function is to resist the propagation of cracks, preventing enamel fracture.' },
              { q: 'What is the neonatal line?', a: 'The neonatal line is an accentuated incremental line of Retzius in enamel (and dentin) that marks the time of birth. It is seen in all primary teeth and in the portions of first permanent molars that form before birth. It results from the physiologic trauma of birth.' },
            ],
            relatedTopics: ['dentine-structure', 'pulp-dentin-complex'],
            preTestQuestions: [
              { id: 'es-pre1', question: 'The inorganic content of enamel by weight is approximately:', options: ['70%', '80%', '96%', '50%'], correctIndex: 2, explanation: 'Enamel is approximately 96% inorganic (hydroxyapatite) by weight, making it the most mineralized tissue in the body.' },
              { id: 'es-pre2', question: 'Hunter-Schreger bands result from:', options: ['Retzius incremental lines', 'Interweaving (decussation) of enamel rods', 'Enamel tufts at DEJ', 'Mineralization defects'], correctIndex: 1, explanation: 'Hunter-Schreger bands are caused by the interweaving (decussation) of enamel rods that run in different directions, creating alternating light and dark bands under reflected light.' },
              { id: 'es-pre3', question: 'The neonatal line is an accentuated:', options: ['Hunter-Schreger band', 'Enamel lamella', 'Line of Retzius', 'Enamel spindle'], correctIndex: 2, explanation: 'The neonatal line is an accentuated line of Retzius (incremental growth line) that marks the physiologic stress of birth.' },
            ],
            postTestQuestions: [
              { id: 'es-post1', question: 'Perikymata on the outer enamel surface represent:', options: ['Enamel lamellae reaching the surface', 'Lines of Retzius reaching the surface', 'Hunter-Schreger bands', 'Enamel spindles'], correctIndex: 1, explanation: 'Perikymata are the external ridges (grooves) on the tooth surface created where the lines of Retzius end at the enamel surface.' },
              { id: 'es-post2', question: 'Enamel tufts are located:', options: ['Outer enamel surface', 'At the DEJ, extending inward', 'Full thickness of enamel', 'Between enamel rods throughout'], correctIndex: 1, explanation: 'Enamel tufts are hypomineralized enamel structures located at the dentinoenamel junction (DEJ), extending a short distance into the enamel.' },
              { id: 'es-post3', question: 'Dead tracts in dentin appear dark because they are:', options: ['Filled with bacteria', 'Filled with air', 'Hypermineralized', 'Containing vital tubules'], correctIndex: 1, explanation: 'Dead tracts are groups of dentinal tubules that have lost their odontoblastic processes, leaving the tubules empty and filled with air, which causes them to appear dark in transmitted light microscopy.' },
              { id: 'es-post4', question: 'The increment of enamel formation represented by each line of Retzius is approximately:', options: ['1 day', '3–5 days', '7–10 days', '30 days'], correctIndex: 2, explanation: 'Each line of Retzius (stria of Retzius) represents approximately 7–10 days of enamel formation, reflecting the circadian rhythm of ameloblast activity.' },
              { id: 'es-post5', question: 'Gnarled enamel is found primarily at:', options: ['The DEJ', 'The cusp tip', 'The cervical region', 'The interproximal surface'], correctIndex: 1, explanation: 'Gnarled enamel is found at the cusp tips where enamel rods interweave in complex patterns, providing extra resistance to masticatory stress fractures.' },
            ],
            flashcards: [
              { front: 'Enamel composition (weight %)', back: '96% inorganic (hydroxyapatite), ~2% organic, ~2% water' },
              { front: 'Hunter-Schreger bands', back: 'Alternating light/dark bands from decussating enamel rods; resist fracture propagation' },
              { front: 'Lines of Retzius', back: 'Incremental growth lines; 7–10 day rhythm; become perikymata at surface' },
              { front: 'Neonatal line', back: 'Accentuated Retzius line marking birth; in primary teeth + first permanent molars' },
              { front: 'Enamel lamellae', back: 'Full-thickness fault lines; potential route for bacterial caries entry' },
              { front: 'Gnarled enamel location', back: 'At cusp tips; interweaving rods resist masticatory fractures' },
              { front: 'Hardest biologic tissue', back: 'Enamel (5 on Mohs scale)' },
            ],
          },
        ]
      },
      {
        id: 'dh-u2',
        title: 'Dentin, Pulp & Cementum',
        topics: [
          {
            slug: 'dentine-structure',
            title: 'Dentine Structure & Types',
            shortDescription: 'Composition of dentin, tubule anatomy, and types of dentin (primary, secondary, tertiary).',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'State the composition of dentin (inorganic, organic, water)',
              'Describe dentinal tubule architecture and its role in sensitivity',
              'Distinguish primary, secondary, and tertiary (reparative/reactionary) dentin',
              'Explain the Tomes\' granular layer and interglobular dentin',
            ],
            notes: `<h2>Dentine Structure & Types</h2>
<h3>Composition</h3>
<ul>
<li><strong>Inorganic (Hydroxyapatite)</strong>: ~70% by weight</li>
<li><strong>Organic (mainly Type I collagen)</strong>: ~20%</li>
<li><strong>Water</strong>: ~10%</li>
</ul>
<p>Dentin is harder than bone and cementum but softer than enamel. It has <strong>elasticity</strong> due to organic matrix, making it resistant to fracture under masticatory load.</p>
<h3>Dentinal Tubules</h3>
<p>S-shaped tubules that traverse the full thickness of dentin from the pulp to the DEJ/DCJ. Tubule density: <strong>45,000/mm² near pulp</strong>, 20,000/mm² near DEJ. Wider near pulp, narrower at DEJ. Contains <strong>odontoblast processes</strong> (Tomes' fibers). Tubules are surrounded by <strong>peritubular dentin</strong> (highly mineralized) and the rest is intertubular dentin. The <strong>hydrodynamic theory</strong> (Brannstrom) explains dentinal sensitivity via fluid movement in tubules.</p>
<h3>Types of Dentin</h3>
<ul>
<li><strong>Primary dentin</strong>: Formed before root completion; regular tubule pattern</li>
<li><strong>Secondary dentin</strong>: Formed continuously after root completion; regular but slower; reduces pulp size with age</li>
<li><strong>Tertiary (Irregular) dentin</strong>:
  <ul>
    <li><em>Reactionary dentin</em>: Formed by surviving odontoblasts in response to mild-moderate stimulus (caries, attrition). Regular tubule pattern.</li>
    <li><em>Reparative dentin</em>: Formed by newly differentiated odontoblast-like cells after pulp damage; irregular/atubular</li>
  </ul>
</li>
</ul>
<h3>Special Zones</h3>
<ul>
<li><strong>Mantle dentin</strong>: Outermost layer (20 μm); first-formed; larger collagen fibers perpendicular to DEJ</li>
<li><strong>Interglobular dentin</strong>: Hypomineralized zones between calcospherites; seen mainly in coronal dentin</li>
<li><strong>Tomes' granular layer</strong>: Near the DEJ/DCJ in root dentin; small areas of interglobular dentin; unique to root</li>
<li><strong>Predentin</strong>: Uncalcified dentin at the pulp-dentin border; represents the latest-formed organic matrix</li>
</ul>`,
            keyPoints: [
              'Dentin: 70% inorganic, 20% organic (collagen), 10% water',
              'Tubule density highest near pulp (45,000/mm²)',
              'Hydrodynamic theory: dentinal sensitivity via fluid movement in tubules',
              'Secondary dentin: reduces pulp chamber size with age (pulp calcification seen on radiographs)',
              'Reactionary dentin: regular tubules; reparative dentin: irregular/atubular',
              "Tomes' granular layer: in root dentin only; near DEJ",
              'Predentin: uncalcified zone at pulp-dentin interface',
            ],
            mnemonics: [
              '"Dentin 70-20-10" → 70% mineral, 20% organic, 10% water',
              '"3 Tertiaries: Stimulated survive → Reactionary; Cells died → Reparative"',
              '"Mantle = Made First, Outermost"',
            ],
            clinicalRelevance: 'Understanding dentinal tubule anatomy is essential for managing dentinal hypersensitivity (blocking tubules with desensitizers, fluoride). Reactionary dentin forms under a slowly advancing carious lesion — basis for indirect pulp capping. Predentin appears radiolucent.',
            vivaQuestions: [
              { q: 'Describe the composition of dentin.', a: 'Dentin is approximately 70% inorganic (hydroxyapatite) by weight, 20% organic (mainly Type I collagen plus proteoglycans), and 10% water. It is harder than bone and cementum but softer than enamel.' },
              { q: 'What is the hydrodynamic theory of dentinal sensitivity?', a: "The hydrodynamic theory (Brannstrom) proposes that stimuli (cold, osmotic, mechanical) cause fluid movement within dentinal tubules. This fluid movement deflects the odontoblast process and activates A-delta sensory nerve fibers at the pulp-dentin border, producing pain." },
              { q: 'Differentiate reactionary from reparative dentin.', a: 'Reactionary dentin is formed by the original surviving odontoblasts in response to a mild stimulus (slowly progressing caries, attrition). It has a regular tubular pattern. Reparative dentin is formed by newly differentiated odontoblast-like cells after the original odontoblasts are destroyed by severe injury. It is irregular, often atubular, and less well-organized.' },
            ],
            relatedTopics: ['enamel-structure', 'pulp-dentin-complex'],
            preTestQuestions: [
              { id: 'ds-pre1', question: 'The inorganic content of dentin by weight is approximately:', options: ['50%', '60%', '70%', '96%'], correctIndex: 2, explanation: 'Dentin is approximately 70% inorganic (hydroxyapatite) by weight — less than enamel (96%) but more than bone (65%).' },
              { id: 'ds-pre2', question: 'Dentinal sensitivity is best explained by:', options: ['Direct nerve stimulation', 'Odontoblast direct receptor theory', 'Hydrodynamic theory', 'Chemical transduction theory'], correctIndex: 2, explanation: 'The hydrodynamic theory (Brannstrom) is the most widely accepted explanation for dentinal sensitivity, involving fluid movement in tubules activating nerve fibers.' },
              { id: 'ds-pre3', question: 'Tomes\' granular layer is found in:', options: ['Coronal dentin near the DEJ', 'Root dentin near the DCJ', 'All dentin', 'Only in primary teeth'], correctIndex: 1, explanation: "Tomes' granular layer is found in the root dentin, just beneath the cementodentinal junction (CDJ), representing small areas of hypomineralized (interglobular) dentin." },
            ],
            postTestQuestions: [
              { id: 'ds-post1', question: 'Secondary dentin is characterized by:', options: ['Formation before root completion', 'Irregular atubular structure', 'Continuous formation after root completion; reduces pulp size', 'Formation after injury only'], correctIndex: 2, explanation: 'Secondary dentin forms continuously throughout life after root completion at a slower rate than primary dentin. It progressively reduces the pulp chamber and root canal size with age.' },
              { id: 'ds-post2', question: 'Reparative dentin differs from reactionary dentin in that it:', options: ['Is formed by surviving odontoblasts', 'Has regular tubule pattern', 'Is atubular and irregular', 'Forms only in enamel'], correctIndex: 2, explanation: 'Reparative dentin, formed by newly differentiated odontoblast-like cells after odontoblast death, is irregular and largely atubular, unlike reactionary dentin which retains a more regular tubular structure.' },
              { id: 'ds-post3', question: 'Predentin is located:', options: ['At the dentinoenamel junction', 'Between enamel rods', 'At the pulp-dentin interface (uncalcified)', 'In the peritubular zone'], correctIndex: 2, explanation: 'Predentin is the uncalcified organic matrix zone at the inner border of dentin, adjacent to the pulp. It represents newly formed organic matrix that has not yet mineralized.' },
              { id: 'ds-post4', question: 'Interglobular dentin represents:', options: ['Areas of hypermineralization', 'Calcified tubules', 'Hypomineralized zones between calcospherites', 'A type of caries'], correctIndex: 2, explanation: 'Interglobular dentin consists of hypomineralized zones that occur between the calcification globules (calcospherites) when globular calcification is incomplete. Common in coronal dentin.' },
              { id: 'ds-post5', question: 'Dentinal tubule density per mm² is highest at:', options: ['The DEJ', 'The outer root surface', 'Near the pulp', 'Mid-dentin'], correctIndex: 2, explanation: 'Dentinal tubule density is highest near the pulp (~45,000/mm²) because tubules converge centrally. At the DEJ, density is approximately 20,000/mm².' },
            ],
            flashcards: [
              { front: 'Dentin composition (weight %)', back: '70% inorganic, 20% organic (Type I collagen), 10% water' },
              { front: 'Hydrodynamic theory', back: 'Fluid movement in dentinal tubules → activates A-δ nerves → pain (Brannstrom)' },
              { front: 'Secondary dentin', back: 'Laid down continuously after root completion; reduces pulp size; regular tubules' },
              { front: 'Reactionary vs Reparative dentin', back: 'Reactionary = surviving odontoblasts, regular tubules; Reparative = new cells, atubular/irregular' },
              { front: "Tomes' granular layer location", back: 'Root dentin just inside the cementodentinal junction (CDJ); only in root' },
              { front: 'Predentin', back: 'Uncalcified organic matrix layer at the inner surface of dentin (pulp-dentin border)' },
              { front: 'Tubule density near pulp', back: '~45,000/mm² (vs ~20,000/mm² at DEJ)' },
            ],
          },
          {
            slug: 'pulp-dentin-complex',
            title: 'Dental Pulp & Pulp-Dentin Complex',
            shortDescription: 'Anatomy, cellular composition, functions, and age changes of the dental pulp.',
            difficulty: 'medium',
            estimatedMinutes: 30,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'Describe the four zones of the dental pulp',
              'List the functions of the dental pulp (DINN mnemonic)',
              'Explain age changes in the pulp',
              'Understand the concept of the pulp-dentin complex',
            ],
            notes: `<h2>Dental Pulp</h2>
<h3>Structure</h3>
<p>The dental pulp is a <strong>highly vascular, innervated connective tissue</strong> occupying the pulp chamber and root canals. It is derived from dental papilla (ectomesenchyme). Consists of:</p>
<ul>
<li><strong>Odontoblastic layer</strong>: Outermost; tall columnar cells; form dentin</li>
<li><strong>Cell-free zone of Weil</strong>: Acellular; below odontoblastic layer; contains capillaries and nerve plexus of Raschkow</li>
<li><strong>Cell-rich zone</strong>: Below Weil's zone; contains fibroblasts and undifferentiated mesenchymal cells</li>
<li><strong>Pulp core</strong>: Central; large blood vessels and nerves</li>
</ul>
<h3>Functions (DINN)</h3>
<ul>
<li><strong>D</strong>entinogenic: Forms dentin (primary, secondary, tertiary)</li>
<li><strong>I</strong>nductive: Induces overlying epithelium to differentiate during tooth development</li>
<li><strong>N</strong>utritional: Supplies nutrients to odontoblasts and outer dentin</li>
<li><strong>N</strong>ervous (Sensory): Pain detection via A-δ and C fibers</li>
<li><em>(Defensive)</em>: Responds to injury by forming tertiary dentin; immune surveillance</li>
</ul>
<h3>Age Changes</h3>
<p>With age: Pulp volume decreases (secondary dentin deposition), reduced vascularity and cellularity, increased collagen fibers, pulp calcifications (pulp stones/denticles — true or false), reduced innervation. These changes lead to reduced response to vitality testing and increased risk of calcification obscuring root canals.</p>`,
            keyPoints: [
              'Four zones: odontoblastic, cell-free (Weil\'s), cell-rich, pulp core',
              'Weil\'s zone contains plexus of Raschkow (nerve plexus)',
              'Functions: Dentinogenic, Inductive, Nutritional, Nervous/Defensive',
              'Pulp stones: true (tubule-containing) or false (concentric); >50 years prevalence >90%',
              'A-δ fibers: sharp pain; C fibers: dull, aching, burning pain',
            ],
            mnemonics: [
              '"DINN" — Dentinogenic, Inductive, Nutritional, Nervous (pulp functions)',
              '"ODW-C from outside in" = Odontoblastic, Dahl-free (Weil\'s), cell-rich, Core',
            ],
            clinicalRelevance: 'Age-related calcification reduces root canal patency and makes access difficult. Weil\'s cell-free zone contains the nerve plexus responsible for pain — local anesthetic must reach this zone. Understanding pulp function guides vital pulp therapy (pulp capping, pulpotomy).',
            vivaQuestions: [
              { q: 'What are the four zones of the dental pulp from outside in?', a: '1. Odontoblastic layer (outermost, forms dentin), 2. Cell-free zone of Weil (contains plexus of Raschkow), 3. Cell-rich zone (fibroblasts, undifferentiated cells), 4. Pulp core (central, large vessels and nerves).' },
              { q: 'Name the functions of the dental pulp.', a: 'DINN: Dentinogenic (forms primary, secondary, and tertiary dentin), Inductive (induces epithelial differentiation during development), Nutritional (nourishes odontoblasts and dentin), Nervous/Sensory (pain perception via A-δ and C fibers), and Defensive (tertiary dentin formation, immune response).' },
            ],
            relatedTopics: ['dentine-structure', 'enamel-structure'],
            preTestQuestions: [
              { id: 'pd-pre1', question: "The cell-free zone of Weil contains:", options: ['Odontoblasts', 'Large blood vessels', 'Nerve plexus of Raschkow', 'Fibroblasts only'], correctIndex: 2, explanation: "The cell-free zone of Weil (acellular zone) contains the plexus of Raschkow — a network of unmyelinated nerve fibers that ultimately innervate the odontoblastic layer and DEJ region." },
              { id: 'pd-pre2', question: 'Which fiber type is responsible for the sharp, well-localized pain of dentinal hypersensitivity?', options: ['C fibers', 'A-β fibers', 'A-δ fibers', 'A-α fibers'], correctIndex: 2, explanation: 'A-δ fibers (myelinated) respond to hydrodynamic stimuli and produce sharp, well-localized, short-duration pain. C fibers produce dull, aching, poorly localized pain.' },
              { id: 'pd-pre3', question: 'A pulp stone (denticle) that contains dentinal tubules is called:', options: ['False denticle', 'True denticle', 'Diffuse calcification', 'Reparative dentin'], correctIndex: 1, explanation: 'True denticles (pulp stones) contain dentinal tubules, resembling dentin. False denticles are concentrically layered calcifications without tubules.' },
            ],
            postTestQuestions: [
              { id: 'pd-post1', question: 'The dental pulp is derived embryologically from:', options: ['Neural crest cells (ectomesenchyme) from dental papilla', 'Dental follicle', 'Oral epithelium', 'Hertwigs root sheath'], correctIndex: 0, explanation: 'The dental pulp is derived from the dental papilla, which is composed of ectomesenchyme (cranial neural crest cells).' },
              { id: 'pd-post2', question: 'With age, pulp volume decreases primarily due to:', options: ['Caries', 'Continuous secondary dentin deposition', 'Pulp stone formation', 'Reduced blood supply only'], correctIndex: 1, explanation: 'The primary reason for decreased pulp volume with age is the continuous deposition of secondary dentin by odontoblasts throughout the life of the tooth.' },
              { id: 'pd-post3', question: 'Which cells in the cell-rich zone can differentiate into new odontoblasts after injury?', options: ['Odontoblasts', 'Macrophages', 'Undifferentiated mesenchymal cells', 'Fibroblasts'], correctIndex: 2, explanation: 'Undifferentiated mesenchymal cells in the cell-rich zone (subodontoblastic zone) can differentiate into odontoblast-like cells to form reparative dentin after pulp injury.' },
              { id: 'pd-post4', question: 'The inductive function of the pulp refers to:', options: ['Pain detection', 'Dentin formation', 'Inducing epithelium to form enamel during development', 'Nutrient transport'], correctIndex: 2, explanation: 'The inductive function of the pulp means the dental papilla/pulp induces the overlying oral epithelium/inner enamel epithelium to differentiate and form enamel during tooth development.' },
              { id: 'pd-post5', question: 'C fibers in the pulp are responsible for:', options: ['Sharp, well-localized pain', 'Dull, aching, burning, poorly localized pain', 'Proprioception', 'Pressure sensation only'], correctIndex: 1, explanation: 'C fibers are unmyelinated, slow-conducting fibers that produce dull, aching, burning, and poorly localized pain — typical of pulpitis pain that persists after stimulus removal.' },
            ],
            flashcards: [
              { front: 'Four zones of dental pulp (outside → in)', back: 'Odontoblastic → Cell-free (Weil\'s) → Cell-rich → Pulp core' },
              { front: 'Plexus of Raschkow', back: 'Nerve network in the cell-free zone of Weil; key for pain transduction' },
              { front: 'Pulp functions mnemonic', back: 'DINN: Dentinogenic, Inductive, Nutritional, Nervous (sensory) + Defensive' },
              { front: 'A-δ vs C fibers — pain type', back: 'A-δ = sharp, localized (hydrodynamic); C = dull, aching, burning (pulpitis)' },
              { front: 'True denticle vs false denticle', back: 'True = contains dentinal tubules; False = concentric layers, no tubules' },
              { front: 'Age changes in pulp', back: 'Reduced volume (2° dentin), fewer cells, more collagen, pulp stones, reduced vitality response' },
            ],
          },
          {
            slug: 'cementum-periodontal',
            title: 'Cementum & Periodontal Ligament',
            shortDescription: 'Types of cementum, Sharpey\'s fibers, PDL structure and functions.',
            difficulty: 'medium',
            estimatedMinutes: 35,
            yearTag: 'BDS1',
            highYield: false,
            learningObjectives: [
              'Distinguish acellular (primary) from cellular (secondary) cementum',
              'Describe the composition and structure of cementum',
              'Explain the functions of the periodontal ligament',
              'Identify the principal fiber groups of the PDL',
            ],
            notes: `<h2>Cementum</h2>
<h3>Composition</h3>
<ul><li>Inorganic: ~45–50%</li><li>Organic: ~50–55% (collagen + proteoglycans)</li><li>Water: ~12%</li></ul>
<p>Cementum is the calcified tissue covering the root surface. It is similar to bone but avascular and non-innervated.</p>
<h3>Types</h3>
<ul>
<li><strong>Acellular cementum (Primary)</strong>: Covers the coronal 2/3 of root; no cells; forms slowly during tooth eruption; contains Sharpey's fiber ends</li>
<li><strong>Cellular cementum (Secondary)</strong>: Covers apical 1/3 of root; contains cementocytes in lacunae; forms faster (adaptive response)</li>
</ul>
<h3>Cementoenamel Junction (CEJ)</h3>
<p>Three possible relationships: 1) Cementum overlaps enamel (~60%), 2) Edge-to-edge (~30%), 3) Gap between them (~10%).</p>
<h2>Periodontal Ligament (PDL)</h2>
<p>A specialized connective tissue connecting alveolar bone to cementum. Width: 0.1–0.4 mm. Contains principal collagen fiber bundles (Sharpey's fibers at attachment ends), fibroblasts, osteoblasts, cementoblasts, Malassez cell rests (remnants of Hertwig's root sheath).</p>
<h3>Principal Fiber Groups</h3>
<ul>
<li><strong>Alveolar crest fibers</strong>: Most cervical; resist lateral forces</li>
<li><strong>Horizontal fibers</strong>: Perpendicular to tooth axis; resist lateral forces</li>
<li><strong>Oblique fibers</strong>: Most numerous; run apically from bone to cementum; resist axial forces (masticatory)</li>
<li><strong>Apical fibers</strong>: Around apex; resist tipping and extrusion</li>
<li><strong>Interradicular fibers</strong>: In furcation of multi-rooted teeth</li>
</ul>
<h3>Functions of PDL</h3>
<p>Supportive (shock absorber), Sensory (proprioception — fine touch perception), Nutritive, Formative/Remodeling (contains precursor cells for bone, cementum, PDL fibers).</p>`,
            keyPoints: [
              'Acellular cementum: cervical 2/3; no cells; covers enamel overlap area',
              'Cellular cementum: apical 1/3; faster-forming; contains cementocytes',
              'CEJ relationships: C over E (60%), edge-to-edge (30%), gap (10%)',
              'Oblique PDL fibers: most numerous; resist masticatory (axial) forces',
              'Malassez cell rests: remnants of HERS; can form dental cysts',
              'PDL width: 0.1–0.4 mm; narrowest at mid-root fulcrum',
            ],
            mnemonics: [
              '"Oblique = Outnumber all" — oblique fibers are the most numerous PDL fibers',
              '"Acellular = Above (cervical)" — covers coronal part of root',
              '"CEJ: C Overlaps E in 60%" — cementum covers enamel in most cases',
            ],
            clinicalRelevance: 'Loss of PDL fibers = periodontitis. The oblique fibers form the primary functional fiber group — their loss leads to tooth mobility. Malassez cell rests are the histogenetic source of radicular (periapical) cysts. Loss of PDL (ankylosis) prevents orthodontic tooth movement.',
            vivaQuestions: [
              { q: 'What are Sharpey\'s fibers?', a: "Sharpey's fibers are the calcified terminal portions of the principal PDL fiber bundles that are embedded in (anchored to) the alveolar bone and cementum, securing the tooth in its socket." },
              { q: 'Which group of PDL fibers is most numerous and what force do they resist?', a: 'The oblique fibers are the most numerous principal fiber group of the PDL. They run obliquely from the alveolar bone (coronally) to the cementum (apically) and primarily resist axial (intrusive) masticatory forces, suspending the tooth in the socket like a hammock.' },
            ],
            relatedTopics: ['dentine-structure', 'enamel-structure'],
            preTestQuestions: [
              { id: 'cp-pre1', question: 'Acellular cementum covers which part of the root?', options: ['Apical 1/3', 'Middle 1/3', 'Coronal 2/3', 'The entire root equally'], correctIndex: 2, explanation: 'Acellular (primary) cementum covers the coronal 2/3 (cervical portion) of the root. Cellular cementum covers the apical 1/3.' },
              { id: 'cp-pre2', question: 'The most numerous principal fiber group of the PDL is:', options: ['Alveolar crest fibers', 'Horizontal fibers', 'Oblique fibers', 'Apical fibers'], correctIndex: 2, explanation: 'Oblique fibers are the most numerous PDL principal fibers and are the primary force-absorbing group, resisting axial (intrusive) masticatory forces.' },
              { id: 'cp-pre3', question: 'Malassez epithelial cell rests are remnants of:', options: ['Dental follicle', 'Dental lamina', 'Hertwig\'s epithelial root sheath (HERS)', 'Oral epithelium'], correctIndex: 2, explanation: "Epithelial cell rests of Malassez are remnants of Hertwig's epithelial root sheath (HERS) that persist within the PDL after root formation is complete." },
            ],
            postTestQuestions: [
              { id: 'cp-post1', question: 'The most common relationship at the CEJ is:', options: ['Enamel overlapping cementum (30%)', 'Cementum overlapping enamel (60%)', 'Gap between them (10%)', 'Edge-to-edge (60%)'], correctIndex: 1, explanation: 'In approximately 60% of teeth, cementum overlaps the enamel at the CEJ. Edge-to-edge occurs in ~30%, and a gap (with exposed dentin) in ~10%.' },
              { id: 'cp-post2', question: 'Cellular cementum differs from acellular cementum by:', options: ['Forming more slowly', 'Being located at the coronal root', 'Containing cementocytes in lacunae', 'Having no collagen'], correctIndex: 2, explanation: 'Cellular (secondary) cementum contains cementocytes trapped in lacunae, similar to osteocytes in bone. Acellular cementum has no cells embedded within it.' },
              { id: 'cp-post3', question: 'Tooth ankylosis (fusion of root to alveolar bone) occurs due to:', options: ['Increased PDL fibers', 'Loss of the PDL space (replacement by bone)', 'Excessive cementum deposition', 'Pulp calcification'], correctIndex: 1, explanation: 'Ankylosis occurs when the PDL is replaced by direct bone-to-cementum fusion, obliterating the PDL space. This prevents orthodontic movement (the tooth does not respond to orthodontic forces).' },
              { id: 'cp-post4', question: 'PDL width is narrowest at:', options: ['The alveolar crest', 'The mid-root (fulcrum point)', 'The root apex', 'Throughout — uniform width'], correctIndex: 1, explanation: 'The PDL is narrowest at the mid-root, which serves as the fulcrum of tooth movement during tipping forces.' },
              { id: 'cp-post5', question: 'Malassez epithelial cell rests are the source of which pathological lesion?', options: ['Dentigerous cyst', 'Radicular (periapical) cyst', 'Odontogenic keratocyst', 'Ameloblastoma'], correctIndex: 1, explanation: "Epithelial cell rests of Malassez, when stimulated by periapical inflammation, proliferate to form radicular (periapical) cysts — the most common odontogenic cyst." },
            ],
            flashcards: [
              { front: 'Acellular vs cellular cementum location', back: 'Acellular = coronal 2/3 of root; Cellular = apical 1/3' },
              { front: 'CEJ most common relationship', back: 'Cementum overlapping enamel (~60%)' },
              { front: 'Most numerous PDL fibers', back: 'Oblique fibers — resist axial (intrusive) masticatory forces' },
              { front: "Sharpey's fibers", back: 'Terminal calcified ends of PDL bundles embedded in bone and cementum' },
              { front: 'Malassez epithelial rests — origin and significance', back: 'Remnants of HERS; source of radicular (periapical) cysts' },
              { front: 'PDL narrowest region', back: 'Mid-root (fulcrum point)' },
            ],
          },
          {
            slug: 'oral-mucosa-histology',
            title: 'Oral Mucosa Histology',
            shortDescription: 'Types of oral mucosa, epithelial layers, and clinical correlates.',
            difficulty: 'medium',
            estimatedMinutes: 30,
            yearTag: 'BDS1',
            highYield: false,
            learningObjectives: [
              'Classify the three types of oral mucosa',
              'Describe the layers of stratified squamous epithelium',
              'Distinguish orthokeratinized from parakeratinized epithelium',
              'Identify the lamina propria and its components',
            ],
            notes: `<h2>Oral Mucosa Histology</h2>
<h3>Classification of Oral Mucosa</h3>
<ul>
<li><strong>Masticatory mucosa</strong>: Keratinized; covers gingiva and hard palate; withstands masticatory forces; bound to underlying bone (mucoperiosteum)</li>
<li><strong>Lining mucosa</strong>: Non-keratinized; covers lips (labial mucosa), cheeks (buccal mucosa), floor of mouth, soft palate, ventral tongue, alveolar mucosa; flexible, allows movement</li>
<li><strong>Specialized mucosa</strong>: On the dorsal tongue; contains taste buds; mixture of keratinized and non-keratinized areas</li>
</ul>
<h3>Epithelial Layers</h3>
<p>Stratified squamous epithelium in keratinized areas (inside → outside):</p>
<ol>
<li><strong>Stratum basale</strong> (germinativum): Single layer; stem cells; mitotic activity; attached to basement membrane</li>
<li><strong>Stratum spinosum</strong>: Multiple layers; tonofilaments; desmosomes (intercellular bridges)</li>
<li><strong>Stratum granulosum</strong>: Keratohyalin granules; lamellar bodies (lipid-rich; form barrier)</li>
<li><strong>Stratum corneum</strong>: Dead, flattened cells; filled with keratin; no nuclei (orthokeratinized) OR with pyknotic nuclei (parakeratinized)</li>
</ol>
<h3>Orthokeratinization vs Parakeratinization</h3>
<p><strong>Orthokeratinized</strong>: No nuclei in corneum (e.g., hard palate, gingiva). <strong>Parakeratinized</strong>: Nuclei retained in corneum (e.g., gingiva — most common form; seen in OKC lining).</p>
<h3>Lamina Propria</h3>
<p>Connective tissue below epithelium. Contains papillae (rete pegs interdigitate with epithelial rete ridges). Papillary layer (loose connective tissue, vessels) and reticular layer (dense, collagen). Below lamina propria: submucosa (fat, glands) or mucoperiosteum (for masticatory mucosa).</p>`,
            keyPoints: [
              'Masticatory mucosa: keratinized; hard palate + gingiva',
              'Lining mucosa: non-keratinized; cheeks, floor of mouth, lips, alveolar mucosa',
              'Specialized mucosa: dorsal tongue; taste buds',
              'Layers (inside out): basale → spinosum → granulosum → corneum',
              'Orthokeratinized: no nuclei in stratum corneum; parakeratinized: pyknotic nuclei retained',
              'Gingiva is predominantly parakeratinized',
            ],
            mnemonics: [
              '"BSG Corn" — Basale, Spinosum, Granulosum, Corneum (4 layers outside in)',
              '"Masticatory = MUST Keep Hard" — keratinized, hard palate + gingiva',
            ],
            clinicalRelevance: 'Parakeratinized epithelium is the hallmark of the lining of an odontogenic keratocyst (OKC) — key diagnostic feature. Lichen planus affects the stratum basale. Ulcers breach the epithelium exposing lamina propria (pain from nerve endings there).',
            vivaQuestions: [
              { q: 'What are the three types of oral mucosa and give examples of each?', a: '1. Masticatory mucosa (keratinized) — hard palate, gingiva; withstands masticatory forces. 2. Lining mucosa (non-keratinized) — cheeks, lips, floor of mouth, soft palate, alveolar mucosa; flexible. 3. Specialized mucosa — dorsal tongue; contains filiform, fungiform, circumvallate, foliate papillae and taste buds.' },
              { q: 'What is the difference between orthokeratinized and parakeratinized epithelium?', a: 'In orthokeratinized epithelium, the stratum corneum cells have lost their nuclei completely (anucleate). In parakeratinized epithelium, the cells in the stratum corneum retain pyknotic (condensed, dark) nuclei. The gingiva is predominantly parakeratinized, and OKC lining is the pathologic parakeratinized epithelium example.' },
            ],
            relatedTopics: ['cementum-periodontal'],
            preTestQuestions: [
              { id: 'om-pre1', question: 'Which type of oral mucosa covers the gingiva and hard palate?', options: ['Lining mucosa', 'Specialized mucosa', 'Masticatory mucosa', 'Transitional mucosa'], correctIndex: 2, explanation: 'Masticatory mucosa, which is keratinized and firmly attached to underlying bone (mucoperiosteum), covers the gingiva and hard palate.' },
              { id: 'om-pre2', question: 'The floor of the mouth is lined by:', options: ['Masticatory mucosa', 'Lining mucosa', 'Specialized mucosa', 'Parakeratinized mucosa'], correctIndex: 1, explanation: 'The floor of the mouth is lined by non-keratinized lining mucosa, which is thin and flexible, allowing tongue movement.' },
              { id: 'om-pre3', question: 'Which layer of the epithelium contains the mitotically active stem cells?', options: ['Stratum corneum', 'Stratum granulosum', 'Stratum spinosum', 'Stratum basale'], correctIndex: 3, explanation: 'The stratum basale (germinativum) is the deepest layer containing stem cells with the highest mitotic activity, replenishing the overlying layers.' },
            ],
            postTestQuestions: [
              { id: 'om-post1', question: 'Orthokeratinized epithelium differs from parakeratinized by:', options: ['Presence of keratohyalin granules', 'Absence of nuclei in stratum corneum', 'Presence of desmosomes', 'Presence of lamellar bodies'], correctIndex: 1, explanation: 'In orthokeratinized epithelium, the cells of the stratum corneum are completely devoid of nuclei (anucleate). In parakeratinized epithelium, pyknotic nuclei are retained.' },
              { id: 'om-post2', question: 'The specialized mucosa is found on the:', options: ['Hard palate', 'Buccal mucosa', 'Dorsal tongue', 'Gingiva'], correctIndex: 2, explanation: 'Specialized mucosa is unique to the dorsal surface of the tongue, where it contains taste papillae (fungiform, circumvallate, foliate) and taste buds.' },
              { id: 'om-post3', question: 'Lamellar bodies (membrane-coating granules) in the stratum granulosum function to:', options: ['Create cell divisions', 'Form a lipid barrier at the granular-corneum interface', 'Produce keratin', 'Anchor cells to basement membrane'], correctIndex: 1, explanation: 'Lamellar bodies (Odland bodies) in the stratum granulosum release lipid-rich contents into the intercellular space between the granulosum and corneum layers, forming a hydrophobic barrier that regulates permeability.' },
              { id: 'om-post4', question: 'The lining of an odontogenic keratocyst (OKC) is characteristically:', options: ['Orthokeratinized thick epithelium', 'Parakeratinized thin corrugated epithelium', 'Non-keratinized simple epithelium', 'Pseudostratified epithelium'], correctIndex: 1, explanation: 'OKC (now called keratocystic odontogenic tumor in the 2005 WHO classification) is lined by thin, regular parakeratinized stratified squamous epithelium — a key histologic diagnostic feature.' },
              { id: 'om-post5', question: 'Rete pegs are formed by downward projections of:', options: ['Lamina propria into epithelium', 'Epithelium into lamina propria', 'Basement membrane', 'Submucosa'], correctIndex: 1, explanation: 'Rete pegs (rete ridges) are epithelial projections that extend downward into the lamina propria, increasing the surface area for attachment and nutrient exchange.' },
            ],
            flashcards: [
              { front: 'Three types of oral mucosa', back: 'Masticatory (keratinized), Lining (non-keratinized), Specialized (dorsal tongue)' },
              { front: 'Masticatory mucosa locations', back: 'Gingiva and hard palate — bound to bone (mucoperiosteum)' },
              { front: 'Epithelial layers (deepest to surface)', back: 'Basale → Spinosum → Granulosum → Corneum' },
              { front: 'Orthokeratinized vs parakeratinized', back: 'Ortho = no nuclei in corneum; Para = pyknotic nuclei retained (gingiva; OKC)' },
              { front: 'OKC epithelial lining', back: 'Thin, regular parakeratinized stratified squamous epithelium (key diagnostic feature)' },
            ],
          },
        ]
      }
    ]
  },
  {
    slug: 'oral-pathology',
    title: 'Oral Pathology',
    units: [
      {
        id: 'op-u1',
        title: 'Dental Caries & Pulp Disease',
        topics: [
          {
            slug: 'dental-caries',
            title: 'Dental Caries Pathology',
            shortDescription: 'Histopathology of enamel and dentinal caries, activity zones, and Stephan curve.',
            difficulty: 'hard',
            estimatedMinutes: 45,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Describe the four zones of enamel caries histopathologically',
              'Explain the zones of dentinal caries and their significance',
              'Understand the Stephan curve and critical pH',
              'Apply Keyes circle (host, substrate, microorganism, time) to caries aetiology',
            ],
            notes: `<h2>Dental Caries Pathology</h2>
<h3>Aetiology — Keyes Circle</h3>
<p>Dental caries requires four factors acting simultaneously:</p>
<ul>
<li><strong>Susceptible host</strong> (tooth)</li>
<li><strong>Cariogenic microorganisms</strong> (Streptococcus mutans is the primary initiator; Lactobacillus for progression)</li>
<li><strong>Fermentable carbohydrate substrate</strong></li>
<li><strong>Time</strong></li>
</ul>
<h3>Stephan Curve</h3>
<p>After a sugar challenge, plaque pH drops rapidly within 3–5 minutes, reaching a critical pH of <strong>≤ 5.5</strong> (pH at which enamel begins to dissolve). Recovery to resting pH takes 20–30+ minutes. Frequent sugar intake prolongs acid challenge, reducing remineralization time.</p>
<h3>Enamel Caries (Histopathology)</h3>
<p>Four zones from inner to outer (DEJ to surface):</p>
<ol>
<li><strong>Translucent zone</strong>: Innermost; earliest change; pore spaces 1% volume (vs 0.1% normal); partially dissolved mineral; visible under polarized light in quinoline</li>
<li><strong>Dark zone</strong>: Next outer; pores 2–4%; remineralization occurring; refractile in polarized light (dark in positive birefringence)</li>
<li><strong>Body of lesion</strong>: Largest zone; most destruction; pores 5–25%; maximum demineralization; column-like areas of destruction</li>
<li><strong>Surface zone</strong>: Intact; pores <5%; maintained by ions from saliva and plaque fluid; appears intact clinically but lesion active beneath</li>
</ol>
<h3>Dentinal Caries (Histopathology)</h3>
<p>Five zones from outer (infected) to inner (healthier):</p>
<ol>
<li><strong>Zone of destruction</strong>: Infected necrotic dentin; bacteria; must be removed</li>
<li><strong>Zone of bacterial penetration</strong>: Bacteria in tubules without dissolution of walls</li>
<li><strong>Zone of demineralization</strong>: Demineralized collagen; bacteria present</li>
<li><strong>Zone of dentinal sclerosis (transparent dentin)</strong>: Tubules filled with mineral (calciotraumatic response); defense reaction</li>
<li><strong>Zone of reparative dentin</strong>: Tertiary dentin formed by odontoblasts on pulpal side</li>
</ol>`,
            keyPoints: [
              'Critical pH for enamel dissolution: ≤ 5.5 (Stephan curve)',
              'Enamel caries 4 zones (inner → outer): Translucent, Dark, Body, Surface',
              'Surface zone is INTACT despite active subsurface lesion — key for remineralization therapy',
              'S. mutans: primary initiator; Lactobacillus: progression caries',
              'Sclerotic (transparent) dentin: mineral-filled tubules; defense reaction; resists caries',
              'Keyes\' factors: host + microorganism + substrate + time = caries',
            ],
            mnemonics: [
              '"TD-BS in Enamel" = Translucent, Dark, Body, Surface (inner to outer)',
              '"S. mutans Starts, Lacto Lasts" = mutans initiates, Lactobacillus perpetuates',
              '"Stephan says 5.5" = critical pH for enamel demineralization',
            ],
            clinicalRelevance: 'The intact surface zone of early enamel caries is the basis for non-operative remineralization therapy (fluoride, CPP-ACP). White spot lesions represent subsurface demineralization with an intact surface. Sclerotic dentin does not need removal in slow-progressing caries. G.V. Black classification guides cavity preparation.',
            vivaQuestions: [
              { q: 'What is the significance of the intact surface zone in enamel caries?', a: 'The surface zone of enamel caries remains relatively intact and less porous than the underlying body of the lesion, maintained by ionic exchange from saliva. This zone is the basis for non-operative remineralization therapy — if the surface zone is maintained, fluoride, CPP-ACP, and saliva can remineralize the subsurface body of the lesion, reversing the carious process without drilling.' },
              { q: 'Describe the Stephan curve and its clinical relevance.', a: 'After ingestion of fermentable carbohydrates, plaque pH drops rapidly (3–5 minutes) to below the critical pH of 5.5 for enamel. Recovery to resting pH takes 20–30+ minutes. Clinically, frequent snacking keeps plaque pH below critical level for prolonged periods, preventing remineralization and accelerating caries progression. This is why the frequency — not just the amount — of sugar intake matters.' },
              { q: 'What is sclerotic (transparent) dentin?', a: 'Sclerotic (transparent) dentin is a zone of reactionary dentin where the dentinal tubules are filled with mineral crystals (calciotraumatic response) ahead of advancing caries or chronic attrition. In ground sections, these mineral-filled tubules transmit light uniformly (unlike normal dentin), appearing transparent. This represents a pulpal defense mechanism — sclerotic dentin is harder and more resistant to caries progression.' },
            ],
            relatedTopics: ['pulpitis', 'periapical-pathology'],
            preTestQuestions: [
              { id: 'dc-pre1', question: 'The critical pH at which enamel begins to dissolve is:', options: ['6.0', '5.5', '4.5', '7.0'], correctIndex: 1, explanation: 'The critical pH for enamel dissolution is ≤ 5.5. When plaque pH drops below this level, enamel hydroxyapatite begins to dissolve (demineralize).' },
              { id: 'dc-pre2', question: 'In enamel caries, the zone with the MOST mineral destruction is the:', options: ['Surface zone', 'Dark zone', 'Translucent zone', 'Body of the lesion'], correctIndex: 3, explanation: 'The body of the lesion (third zone from the DEJ) has the most mineral loss (pore spaces of 5–25%) and represents the main area of carious destruction.' },
              { id: 'dc-pre3', question: 'The primary cariogenic microorganism responsible for initiating caries is:', options: ['Lactobacillus acidophilus', 'Streptococcus mutans', 'Actinomyces viscosus', 'Porphyromonas gingivalis'], correctIndex: 1, explanation: 'Streptococcus mutans is the primary cariogenic bacterium responsible for initiating enamel caries. It is highly acidogenic, aciduric, and can synthesize insoluble glucan polymers for adherence.' },
            ],
            postTestQuestions: [
              { id: 'dc-post1', question: 'Why is the surface zone of enamel caries clinically significant?', options: ['It indicates caries has been arrested', 'It shows the lesion has penetrated dentin', 'It enables remineralization therapy if intact', 'It contains most of the bacteria'], correctIndex: 2, explanation: 'The intact surface zone of early enamel caries enables non-operative remineralization therapy (fluoride, CPP-ACP, saliva) to reverse the subsurface lesion, avoiding cavity preparation.' },
              { id: 'dc-post2', question: 'Sclerotic (transparent) dentin is formed by:', options: ['Bacteria filling tubules', 'Mineral deposition in tubules as a defense reaction', 'Reparative dentin from new cells', 'Secondary dentin formation'], correctIndex: 1, explanation: 'Sclerotic dentin is formed when mineral crystals fill (occlude) the dentinal tubules as a defense response to slow-progressing caries or attrition, creating a barrier against bacterial advancement.' },
              { id: 'dc-post3', question: 'Which bacterium is most associated with the PROGRESSION of root caries?', options: ['Streptococcus mutans', 'Lactobacillus species', 'Actinomyces viscosus', 'Fusobacterium nucleatum'], correctIndex: 2, explanation: 'Actinomyces viscosus is most strongly associated with root caries initiation and progression. Lactobacillus species are associated with progression of coronal caries in established cavities.' },
              { id: 'dc-post4', question: 'In Keyes\' circle of caries aetiology, the four required factors are:', options: ['Host, diet, fluoride, time', 'Host, microorganism, substrate, time', 'Bacteria, pH, saliva, time', 'Mutans, diet, pH, fluoride'], correctIndex: 1, explanation: "Keyes' original circle (1960) identified the overlap of susceptible host (tooth), cariogenic microorganism, fermentable carbohydrate substrate, and time as necessary for caries to develop." },
              { id: 'dc-post5', question: 'The innermost (closest to DEJ) zone of enamel caries is the:', options: ['Body of the lesion', 'Dark zone', 'Surface zone', 'Translucent zone'], correctIndex: 3, explanation: 'The translucent zone is the innermost zone of enamel caries, representing the earliest histopathologic change, with pore volumes of ~1%.' },
            ],
            flashcards: [
              { front: 'Critical pH for enamel dissolution', back: '≤ 5.5 (Stephan curve critical pH)' },
              { front: 'Four zones of enamel caries (DEJ → surface)', back: 'Translucent → Dark → Body of lesion → Surface zone' },
              { front: 'Surface zone significance', back: 'Intact; basis for remineralization therapy; white spot lesion can be reversed' },
              { front: 'Sclerotic dentin', back: 'Mineral-filled tubules; defense reaction; appears transparent in ground sections' },
              { front: 'S. mutans role in caries', back: 'Primary initiator; acidogenic + aciduric; makes glucan for adhesion' },
              { front: 'Keyes four factors', back: 'Host + Microorganism + Substrate + Time' },
            ],
          },
          {
            slug: 'pulpitis',
            title: 'Pulpitis & Periapical Pathology',
            shortDescription: 'Classifications of pulpitis, histopathology, and periapical lesion types.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Classify pulpitis (reversible vs irreversible; acute vs chronic)',
              'Describe the histopathology of each type of pulpitis',
              'Distinguish periapical granuloma, abscess, and cyst',
              'Understand the clinical tests for pulp vitality',
            ],
            notes: `<h2>Pulpitis & Periapical Pathology</h2>
<h3>Classification of Pulpitis</h3>
<p><strong>Reversible pulpitis</strong>: Mild inflammation; stimulus-evoked pain that stops immediately when stimulus is removed (e.g., cold sensitivity). Pulp can return to normal health. Histology: slight vasodilation, mild edema, no severe destruction.</p>
<p><strong>Irreversible pulpitis</strong>: Severe inflammation; pain is spontaneous or lingers >30 seconds after stimulus removed. Pulp cannot recover and will eventually necrose. Two types:</p>
<ul>
<li><strong>Acute irreversible pulpitis</strong>: Severe, spontaneous, throbbing pain; warm aggravates, cold may initially relieve; hyperalgesia; histology: acute inflammation (neutrophils, pus formation — microabscess), liquefaction necrosis</li>
<li><strong>Chronic irreversible pulpitis (hyperplastic/ulcerative)</strong>: Mild, dull pain; may be asymptomatic; histology: chronic inflammation (lymphocytes, plasma cells, macrophages). Hyperplastic type = <em>pulp polyp</em> (exuberant granulation tissue from pulp in young patients with wide apices)</li>
</ul>
<h3>Periapical Pathology</h3>
<p>Occurs when pulp necrosis allows bacteria to exit apex:</p>
<ul>
<li><strong>Periapical granuloma</strong>: Most common periapical lesion; a mass of chronically inflamed granulation tissue surrounded by fibrous capsule; NOT a true granuloma (despite name); treated by root canal treatment; Appears as radiolucency on X-ray</li>
<li><strong>Periapical (radicular) cyst</strong>: Most common cyst of jaws overall; derived from epithelial cell rests of Malassez stimulated by inflammation; lined by non-keratinized stratified squamous epithelium; may contain <em>Rushton (hyaline) bodies</em></li>
<li><strong>Periapical abscess</strong>: Acute suppurative lesion; pus under pressure; severe pain; may form sinus tract (parulis = gum boil)</li>
</ul>`,
            keyPoints: [
              'Reversible: pain stops when stimulus removed; irreversible: pain lingers > 30 sec',
              'Warm aggravates = irreversible acute; Cold relieves = may indicate liquefaction',
              'Pulp polyp: hyperplastic chronic pulpitis; young patients; open carious cavity',
              'Periapical granuloma: most common periapical lesion; granulation tissue, NOT true granuloma',
              'Periapical cyst: most common jaw cyst; from Malassez rests; Rushton bodies',
              'Periapical abscess: pus; parulis (sinus tract exit = gum boil)',
            ],
            mnemonics: [
              '"Reversible = Runs away when stimulus goes" — pain stops with stimulus',
              '"Chronic = Calm; Acute = Agonizing"',
              '"3 P\'s of periapical: Polyp → Granuloma → (C)yst/Abscess"',
            ],
            clinicalRelevance: 'Electric pulp test (EPT) and cold test differentiate vital from non-vital pulp. Lingering pain >30 sec = irreversible pulpitis → root canal treatment needed. Periapical granuloma and cyst look similar on X-ray — definitive diagnosis by histopathology. Periapical cyst may not heal after RCT alone → surgical (apicoectomy) required.',
            vivaQuestions: [
              { q: 'How do you clinically distinguish reversible from irreversible pulpitis?', a: 'In reversible pulpitis, pain is evoked by stimulus (cold, sweet) and stops immediately when the stimulus is removed. In irreversible pulpitis, pain is spontaneous or lingers more than 30 seconds after stimulus removal. Irreversible pulpitis often presents with severe, spontaneous, throbbing pain that may be aggravated by warmth.' },
              { q: 'What is a pulp polyp and who is most commonly affected?', a: 'A pulp polyp (hyperplastic chronic pulpitis) is an exuberant growth of granulation tissue from an inflamed pulp through a large carious opening or pulp exposure. It is most common in children and young adults due to their robust blood supply and wide apical foramina that support the granulation tissue growth.' },
              { q: 'Differentiate periapical granuloma from periapical cyst.', a: 'Periapical granuloma: the most common periapical lesion — a mass of chronically inflamed granulation tissue surrounded by a fibrous capsule; contains no epithelial lining. Periapical cyst: derived from epithelial cell rests of Malassez; has an epithelial lining (non-keratinized stratified squamous epithelium); may contain Rushton bodies; is the most common cyst of the jaws. Both appear as radiolucencies on X-ray; definitive differentiation requires histopathology.' },
            ],
            relatedTopics: ['dental-caries', 'periapical-pathology'],
            preTestQuestions: [
              { id: 'pu-pre1', question: 'In reversible pulpitis, pain characteristics include:', options: ['Spontaneous, throbbing pain lasting hours', 'Lingering pain > 30 seconds after cold', 'Sharp pain that stops immediately when stimulus is removed', 'Warmth-aggravated pain'], correctIndex: 2, explanation: 'Reversible pulpitis is characterized by pain evoked by stimuli that stops immediately or within seconds when the stimulus is removed.' },
              { id: 'pu-pre2', question: 'A pulp polyp is a form of:', options: ['Acute irreversible pulpitis', 'Reversible pulpitis', 'Hyperplastic (chronic) irreversible pulpitis', 'Periapical granuloma'], correctIndex: 2, explanation: 'A pulp polyp is hyperplastic chronic irreversible pulpitis — exuberant granulation tissue growth from the pulp, seen in young patients with large carious exposures.' },
              { id: 'pu-pre3', question: 'The most common periapical lesion is:', options: ['Periapical cyst', 'Periapical abscess', 'Periapical granuloma', 'Odontogenic keratocyst'], correctIndex: 2, explanation: 'Periapical granuloma is the most common periapical (endodontic) lesion, representing chronic inflammatory reaction at the apex.' },
            ],
            postTestQuestions: [
              { id: 'pu-post1', question: 'Rushton (hyaline) bodies are found in:', options: ['Periapical granuloma', 'Periapical abscess', 'Periapical cyst', 'Pulp polyp'], correctIndex: 2, explanation: 'Rushton (hyaline) bodies are calcified, linear or arc-shaped structures occasionally found in the lining of periapical (radicular) cysts. Their origin is uncertain (possibly degenerate red blood cells or mineralized keratin).' },
              { id: 'pu-post2', question: 'The epithelial lining of a radicular (periapical) cyst is derived from:', options: ['Oral epithelium growing in', 'Reduced enamel epithelium', 'Epithelial cell rests of Malassez', 'Sinus epithelium'], correctIndex: 2, explanation: "The epithelial lining of radicular (periapical) cysts is derived from the epithelial cell rests of Malassez — remnants of Hertwig's epithelial root sheath — stimulated to proliferate by periapical inflammation." },
              { id: 'pu-post3', question: 'A parulis is:', options: ['A periapical granuloma', 'A gum boil (external opening of a sinus tract)', 'A type of periapical cyst', 'An acute pulp abscess'], correctIndex: 1, explanation: 'A parulis is a gum boil — the oral opening (stoma) of a sinus tract draining an underlying dentoalveolar abscess. It appears as a pink papule on the gingiva or mucosa.' },
              { id: 'pu-post4', question: 'Electric pulp test (EPT) assesses:', options: ['Blood flow in the pulp', 'Neural response of the pulp', 'Oxygen saturation of the pulp', 'Mineral content of dentin'], correctIndex: 1, explanation: 'The electric pulp test (EPT) measures the neural (sensory) response of the pulp to an electrical stimulus. A positive response indicates the presence of vital nerves but does NOT directly measure pulp blood supply.' },
              { id: 'pu-post5', question: 'Warm/heat aggravating pain that is spontaneous and throbbing indicates:', options: ['Reversible pulpitis', 'Acute irreversible pulpitis with liquefaction', 'Dentinal hypersensitivity', 'Periapical granuloma only'], correctIndex: 1, explanation: 'Spontaneous, throbbing pain aggravated by warmth indicates acute irreversible pulpitis with early liquefaction necrosis. The gas produced from necrosis cannot expand under heat, increasing pulpal pressure and pain.' },
            ],
            flashcards: [
              { front: 'Reversible vs Irreversible pulpitis — key test', back: 'Pain stops with stimulus removal = Reversible; Lingers >30 sec or spontaneous = Irreversible' },
              { front: 'Pulp polyp (hyperplastic pulpitis)', back: 'Exuberant granulation tissue from pulp; young patients; large carious exposure' },
              { front: 'Most common periapical lesion', back: 'Periapical granuloma (NOT a true granuloma — contains granulation tissue)' },
              { front: 'Most common jaw cyst', back: 'Periapical (radicular) cyst — from Malassez rests; lined by non-keratinized SSE' },
              { front: 'Rushton bodies', back: 'Hyaline bodies found in radicular cyst lining; calcified structures of uncertain origin' },
              { front: 'Parulis', back: 'Gum boil = external opening of sinus tract from abscess' },
            ],
          },
        ]
      },
      {
        id: 'op-u2',
        title: 'Periodontal & Mucosal Pathology',
        topics: [
          {
            slug: 'periodontal-disease',
            title: 'Periodontal Disease Pathogenesis',
            shortDescription: 'Gingivitis to periodontitis: inflammation, bone loss mechanisms, and clinical features.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Describe the histopathological stages of gingivitis and periodontitis (Page & Schroeder)',
              'Explain the role of bacterial plaque in triggering periodontal inflammation',
              'Understand the role of host immune response in periodontal bone loss',
              'Distinguish chronic from aggressive periodontitis',
            ],
            notes: `<h2>Periodontal Disease Pathogenesis</h2>
<h3>Aetiology</h3>
<p>The primary etiologic factor is <strong>bacterial dental plaque</strong>. Key pathogens: <em>Porphyromonas gingivalis</em> (major), <em>Tannerella forsythia</em>, <em>Treponema denticola</em> (the "red complex" — Socransky). Plaque → host immune response → tissue destruction.</p>
<h3>Stages (Page & Schroeder, 1976)</h3>
<ol>
<li><strong>Initial lesion</strong> (days 1–4): Subclinical; vasodilation; increased permeability; migration of neutrophils (PMNs) into junctional epithelium; loss of perivascular collagen</li>
<li><strong>Early lesion</strong> (days 4–7): Clinically detectable gingivitis; lymphocyte-dominated infiltrate (T-lymphocytes); continued collagen loss (60–70%); proliferation of junctional epithelium</li>
<li><strong>Established lesion</strong> (weeks to months): Chronic gingivitis; plasma cell-dominated; B lymphocytes predominate; no bone loss yet; reversible with plaque control</li>
<li><strong>Advanced lesion</strong>: Periodontitis; junctional epithelium converts to pocket epithelium; alveolar bone loss; PDL destruction; irreversible attachment loss</li>
</ol>
<h3>Mechanism of Bone Loss</h3>
<p>Bacterial toxins (LPS from gram-negative bacteria) stimulate host cells (macrophages, fibroblasts) to produce cytokines (IL-1β, TNF-α, PGE₂). These stimulate osteoclast activity → bone resorption. RANKL/OPG ratio is key: increased RANKL promotes osteoclastogenesis.</p>
<h3>Types</h3>
<ul>
<li><strong>Chronic periodontitis</strong>: Most common; proportional to plaque burden; slow progression; horizontal bone loss pattern common</li>
<li><strong>Aggressive periodontitis</strong>: Rapid progression; disproportionate to plaque; often in young patients; vertical bone loss; associated with Aa (<em>A. actinomycetemcomitans</em>); familial predisposition</li>
</ul>`,
            keyPoints: [
              'Red complex: P. gingivalis, T. forsythia, T. denticola (key periodontopathogens)',
              'Initial lesion: neutrophils; Early: T-lymphocytes; Established: plasma cells',
              'Bone loss via RANKL/osteoclast activation driven by IL-1β, TNF-α, PGE₂',
              'Gingivitis: reversible (no bone loss); Periodontitis: irreversible (attachment + bone loss)',
              'Aggressive: young patients; rapid; Aa association; vertical bone loss',
              'Chronic periodontitis: proportional to plaque; horizontal bone loss',
            ],
            mnemonics: [
              '"Initial Neutrons, Early Trees, Established Plasma (INE-P)" = stages and dominant cells',
              '"Red Complex — PTP: P. gingivalis, T. forsythia, T. denticola"',
            ],
            clinicalRelevance: 'Probing depth and attachment level are key clinical parameters. Smoking is a major risk factor — it masks BOP and reduces symptoms. Systemic conditions (diabetes, HIV) accelerate periodontitis. Anti-RANKL therapy (denosumab) is used for osteoporosis but can cause medication-related osteonecrosis of jaws.',
            vivaQuestions: [
              { q: 'What is the "red complex" and its significance?', a: "The red complex (Socransky et al.) consists of Porphyromonas gingivalis, Tannerella forsythia, and Treponema denticola. These three bacteria are strongly associated with severe, chronic periodontitis and deep pocket depths. P. gingivalis is the keystone pathogen — even in small numbers, it can subvert the host immune response and enable dysbiosis of the entire plaque community." },
              { q: 'Describe the Page and Schroeder stages of periodontal disease.', a: '1. Initial lesion (days 1–4): neutrophil infiltration, perivascular collagen loss — subclinical. 2. Early lesion (days 4–7): T-lymphocyte dominated, continued collagen loss — early gingivitis. 3. Established lesion (weeks): plasma cell dominated, B-lymphocyte predominance, chronic gingivitis — no bone loss, reversible. 4. Advanced lesion: periodontitis — junctional epithelium converts to pocket epithelium, bone and attachment loss, irreversible.' },
            ],
            relatedTopics: ['dental-caries', 'pulpitis'],
            preTestQuestions: [
              { id: 'pd2-pre1', question: 'The dominant cell type in the established lesion of periodontal disease is:', options: ['Neutrophils', 'T-lymphocytes', 'Plasma cells', 'Macrophages'], correctIndex: 2, explanation: 'The established lesion (chronic gingivitis) is dominated by plasma cells (B-lymphocyte derived), producing antibodies as the primary adaptive immune response.' },
              { id: 'pd2-pre2', question: 'Which bacteria is considered the "keystone pathogen" in periodontitis?', options: ['Streptococcus mutans', 'Porphyromonas gingivalis', 'Actinomyces viscosus', 'Treponema denticola'], correctIndex: 1, explanation: 'Porphyromonas gingivalis is the keystone pathogen in periodontitis — even in low numbers, it can subvert host immune responses and promote a dysbiotic plaque community leading to severe bone loss.' },
              { id: 'pd2-pre3', question: 'Gingivitis differs from periodontitis by:', options: ['Presence of bleeding on probing', 'Absence of bone and attachment loss', 'Presence of bacterial plaque', 'Presence of inflammatory cells'], correctIndex: 1, explanation: 'The critical distinction is that gingivitis is confined to the gingival tissues (no bone or attachment loss) and is reversible. Periodontitis involves irreversible loss of alveolar bone and periodontal attachment.' },
            ],
            postTestQuestions: [
              { id: 'pd2-post1', question: 'The cytokine most critical in RANKL-mediated periodontal bone loss is:', options: ['IL-10', 'IL-1β', 'IL-4', 'IL-13'], correctIndex: 1, explanation: 'IL-1β (interleukin-1 beta), along with TNF-α and PGE₂, is the key pro-inflammatory cytokine that stimulates RANKL expression on osteoblasts/stromal cells, activating osteoclastogenesis and bone resorption in periodontitis.' },
              { id: 'pd2-post2', question: 'Aggressive periodontitis is distinguished from chronic periodontitis by:', options: ['More plaque accumulation', 'Older age of onset', 'Rapid, disproportionate bone loss; young patients; familial tendency', 'Predominantly horizontal bone loss pattern'], correctIndex: 2, explanation: 'Aggressive periodontitis (now classified as "periodontitis, Stage III-IV, Grade C" in the 2017 classification) is characterized by rapid bone and attachment loss disproportionate to plaque burden, often in otherwise healthy young individuals with a familial pattern.' },
              { id: 'pd2-post3', question: 'The dominant cell in the EARLY lesion of periodontal disease is:', options: ['Plasma cells', 'T-lymphocytes', 'Macrophages', 'Neutrophils'], correctIndex: 1, explanation: 'The early lesion (days 4–7) is dominated by T-lymphocytes as the primary adaptive immune response begins, following the initial neutrophil-dominated innate response.' },
              { id: 'pd2-post4', question: 'Which factor converts the established lesion into an advanced lesion (periodontitis)?', options: ['Increased plasma cells', 'Junctional epithelium converting to pocket epithelium + bone loss', 'More collagen loss', 'Increased neutrophil activity'], correctIndex: 1, explanation: 'The transition to the advanced lesion (periodontitis) is marked by the conversion of junctional epithelium to pocket epithelium, irreversible alveolar bone loss, and loss of periodontal attachment.' },
              { id: 'pd2-post5', question: 'Which of the following is the RED COMPLEX bacterium?', options: ['Fusobacterium nucleatum', 'A. actinomycetemcomitans', 'P. gingivalis', 'Streptococcus sanguis'], correctIndex: 2, explanation: 'P. gingivalis (Porphyromonas gingivalis) is one of the three red complex bacteria (with T. forsythia and T. denticola), strongly associated with severe periodontal disease.' },
            ],
            flashcards: [
              { front: 'Red complex bacteria', back: 'P. gingivalis + T. forsythia + T. denticola — strongest association with periodontitis' },
              { front: 'Page & Schroeder stages', back: 'Initial (neutrophils) → Early (T-cells) → Established (plasma cells) → Advanced (bone loss)' },
              { front: 'Key cytokines in bone loss', back: 'IL-1β, TNF-α, PGE₂ → stimulate RANKL → osteoclast activation → bone resorption' },
              { front: 'Gingivitis vs periodontitis — key difference', back: 'Gingivitis = reversible, no bone loss; Periodontitis = irreversible, bone + attachment loss' },
              { front: 'Aggressive periodontitis association', back: 'Aggregatibacter actinomycetemcomitans (Aa); young patients; rapid; familial' },
            ],
          },
          {
            slug: 'oral-white-lesions',
            title: 'Oral White & Red Lesions',
            shortDescription: 'Leukoplakia, erythroplakia, lichen planus, and their malignant potential.',
            difficulty: 'medium',
            estimatedMinutes: 35,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'Define leukoplakia as a clinical term',
              'Compare the malignant transformation rates of white vs red lesions',
              'Describe the histopathology of lichen planus',
              'Identify high-risk sites and histologic features of dysplasia',
            ],
            notes: `<h2>Oral White & Red Lesions</h2>
<h3>Leukoplakia</h3>
<p><strong>WHO Definition (2017)</strong>: A white plaque of questionable risk, having excluded (other) known diseases or disorders that carry no increased risk for cancer. It is a <strong>clinical diagnosis of exclusion</strong>. Prevalence: ~2%. Malignant transformation rate: <strong>1–17%</strong> (average ~3–6%). High-risk sites: floor of mouth, lateral/ventral tongue, soft palate complex. Non-homogeneous leukoplakia (speckled/erythroleukoplakia) has higher transformation risk than homogeneous.</p>
<h3>Erythroplakia</h3>
<p>A red, velvety lesion that cannot be characterized as any other condition. Much less common than leukoplakia but has <strong>far higher malignant potential (up to 90%)</strong> — most cases show dysplasia, carcinoma in situ, or invasive OSCC on biopsy. All erythroplakia should be biopsied immediately.</p>
<h3>Oral Lichen Planus (OLP)</h3>
<p>A chronic inflammatory mucocutaneous disease. T-cell-mediated autoimmune attack on basal keratinocytes. Forms: Reticular (most common — white Wickham's striae, usually asymptomatic), Erosive/Ulcerative (painful, red erosions), Atrophic, Bullous, Plaque-type. </p>
<p>Histology: <strong>Saw-tooth rete ridges</strong>, band-like T-lymphocyte infiltrate in lamina propria, <strong>basal cell degeneration (liquefaction necrosis)</strong>, Civatte (colloid/hyaline) bodies (dying keratinocytes), Max Joseph spaces.</p>
<p>OLP is WHO-classified as a <em>potentially malignant disorder</em>; transformation rate ~1–3%.</p>
<h3>Epithelial Dysplasia</h3>
<p>Histologic features: Nuclear enlargement, hyperchromasia, increased mitoses (including abnormal mitoses), loss of polarity, drop-shaped rete ridges, individual cell keratinization, increased nuclear-cytoplasmic ratio. Graded: mild, moderate, severe. Severe dysplasia/CIS → treat like OSCC.</p>`,
            keyPoints: [
              'Leukoplakia: white plaque, diagnosis of exclusion; transformation ~3–6%',
              'Erythroplakia: red lesion; up to 90% malignant risk; biopsy immediately',
              'Lichen planus: saw-tooth rete ridges, band-like lymphocyte infiltrate, Civatte bodies',
              'Reticular OLP: most common; white striae; often asymptomatic',
              'Dysplasia features: nuclear enlargement, hyperchromasia, loss of polarity',
              'High-risk sites: floor of mouth, ventral/lateral tongue, soft palate',
            ],
            mnemonics: [
              '"Erythroplakia = 90% Evil" — highest malignant potential of white/red lesions',
              '"LP = Liquefaction + band-like lymphocytes + saw-tooth + Civatte"',
              '"Leukoplakia = Last to Give Up (exclusion diagnosis)"',
            ],
            clinicalRelevance: 'All erythroplakic lesions require immediate incisional biopsy. Non-homogeneous leukoplakia, floor of mouth lesions, and smokers with leukoplakia are high-risk. Lichen planus patients need annual review for malignant transformation monitoring. Dysplasia grading guides management (mild = monitor; severe = excision).',
            vivaQuestions: [
              { q: 'Define leukoplakia and what makes it a high-risk lesion?', a: "Leukoplakia is a white plaque of questionable risk that cannot be ascribed to any other definable lesion — it is a clinical diagnosis of exclusion. It is considered a potentially malignant disorder with an overall malignant transformation rate of ~3–6%. High-risk features include: non-homogeneous (speckled/nodular) appearance, site at floor of mouth, ventral/lateral tongue, soft palate, presence in non-smokers (idiopathic), and presence of epithelial dysplasia on biopsy." },
              { q: 'Describe the histopathology of oral lichen planus.', a: 'Oral lichen planus (OLP) shows: 1) Hyperorthokeratosis or parakeratosis, 2) Saw-tooth rete ridges, 3) Band-like (lichenoid) infiltrate of T-lymphocytes at the lamina propria, 4) Basal cell degeneration (liquefaction/hydropic necrosis of basal keratinocytes), 5) Civatte bodies (colloid/hyaline bodies — apoptotic keratinocytes), 6) Max Joseph spaces (subepithelial clefts at the junction).' },
            ],
            relatedTopics: ['oral-cancer-oscc', 'periodontal-disease'],
            preTestQuestions: [
              { id: 'wl-pre1', question: 'Leukoplakia is defined as:', options: ['Any white lesion in the mouth', 'A white plaque of questionable risk, having excluded known diseases', 'A pre-cancerous lesion with confirmed dysplasia', 'A fungal infection of oral mucosa'], correctIndex: 1, explanation: 'Leukoplakia (WHO 2017) is a white plaque of questionable risk, diagnosed by exclusion of all other definable white lesions (candidiasis, lichen planus, etc.).' },
              { id: 'wl-pre2', question: 'Which oral lesion carries the HIGHEST risk of malignant transformation?', options: ['Leukoplakia', 'Oral lichen planus', 'Erythroplakia', 'Fibrous epulis'], correctIndex: 2, explanation: 'Erythroplakia carries the highest risk of malignant transformation (up to 90% show dysplasia, carcinoma in situ, or invasive OSCC), far exceeding leukoplakia (~3–6%) and OLP (~1–3%).' },
              { id: 'wl-pre3', question: 'Civatte bodies in oral lichen planus represent:', options: ['Fungal hyphae', 'Apoptotic/degenerating basal keratinocytes', 'Plasma cell aggregates', 'Viral inclusion bodies'], correctIndex: 1, explanation: 'Civatte bodies (colloid/hyaline bodies) are eosinophilic, rounded apoptotic keratinocytes found at or below the basal layer in lichen planus, resulting from T-lymphocyte-mediated basal cell destruction.' },
            ],
            postTestQuestions: [
              { id: 'wl-post1', question: 'The most common form of oral lichen planus is:', options: ['Erosive', 'Bullous', 'Plaque-type', 'Reticular'], correctIndex: 3, explanation: 'Reticular oral lichen planus, characterized by white Wickham\'s striae (lacy, interlacing white lines), is the most common form and is usually asymptomatic.' },
              { id: 'wl-post2', question: 'The pathomechanism of oral lichen planus is:', options: ['B-cell mediated autoimmune attack on keratinocytes', 'T-cell mediated autoimmune attack on basal keratinocytes', 'Viral infection of mucosa', 'Fungal invasion of epithelium'], correctIndex: 1, explanation: 'OLP is a T-cell mediated chronic autoimmune disease in which cytotoxic CD8+ T-lymphocytes attack antigen-bearing basal keratinocytes, causing basal cell degeneration.' },
              { id: 'wl-post3', question: 'Histologically, which feature is PATHOGNOMONIC of lichen planus?', options: ['Hyperkeratosis', 'Saw-tooth rete ridges + band-like T-lymphocyte infiltrate + basal cell degeneration', 'Nuclear pleomorphism', 'Loss of rete ridges'], correctIndex: 1, explanation: 'The combination of saw-tooth rete ridges, band-like subepithelial T-lymphocyte infiltrate, and basal cell hydropic degeneration is the classic histopathologic triad of lichen planus.' },
              { id: 'wl-post4', question: 'The malignant transformation rate of erythroplakia is approximately:', options: ['1–3%', '5–10%', '50%', 'Up to 90%'], correctIndex: 3, explanation: 'Erythroplakia has an extremely high malignant potential — up to 90% of cases show severe dysplasia, carcinoma in situ, or invasive squamous cell carcinoma on biopsy. Immediate biopsy is mandatory.' },
              { id: 'wl-post5', question: 'A histologic feature of severe epithelial dysplasia is:', options: ['Basal layer T-cell infiltrate', 'Normal mitotic figures only in basale', 'Individual cell keratinization and abnormal mitoses', 'Civatte bodies'], correctIndex: 2, explanation: 'Individual cell keratinization (dyskeratosis) and abnormal mitotic figures are hallmark features of severe epithelial dysplasia, indicating significant loss of normal cellular differentiation and high malignant potential.' },
            ],
            flashcards: [
              { front: 'Leukoplakia — malignant transformation rate', back: '~3–6% (range 1–17%); diagnosis of exclusion' },
              { front: 'Erythroplakia — malignant transformation rate', back: 'Up to 90% — highest of all oral potentially malignant disorders' },
              { front: 'Oral lichen planus histologic triad', back: 'Saw-tooth rete ridges + band-like lymphocyte infiltrate + basal cell degeneration' },
              { front: 'Civatte bodies', back: 'Apoptotic keratinocytes (eosinophilic bodies) in OLP; result of T-cell attack on basal cells' },
              { front: 'High-risk sites for oral cancer/leukoplakia', back: 'Floor of mouth, ventral/lateral tongue, soft palate complex' },
              { front: 'Most common form of OLP', back: 'Reticular (white Wickham\'s striae); usually asymptomatic' },
            ],
          },
          {
            slug: 'oral-cancer-oscc',
            title: 'Oral Squamous Cell Carcinoma (OSCC)',
            shortDescription: 'Epidemiology, risk factors, histopathology, staging, and prognosis of OSCC.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'List the major risk factors for oral squamous cell carcinoma',
              'Describe the histopathology of well, moderately, and poorly differentiated OSCC',
              'Apply TNM staging to OSCC',
              'Identify the most common sites for OSCC in India vs worldwide',
            ],
            notes: `<h2>Oral Squamous Cell Carcinoma (OSCC)</h2>
<h3>Epidemiology & Risk Factors</h3>
<p>OSCC is the <strong>most common oral malignancy</strong> (>90% of oral cancers). Incidence in India is among the highest globally.</p>
<p>Major risk factors:</p>
<ul>
<li><strong>Tobacco</strong> (smoking and smokeless — betel quid/gutka in India)</li>
<li><strong>Alcohol</strong> (synergistic with tobacco — 6× higher risk combined)</li>
<li><strong>HPV 16 & 18</strong> (especially oropharyngeal/base of tongue cancers)</li>
<li>Areca nut (betel quid without tobacco)</li>
<li>Chronic irritation (ill-fitting dentures, sharp teeth — rare direct cause)</li>
<li>UV radiation (lip cancers)</li>
<li>Immunosuppression (EBV association)</li>
</ul>
<h3>Most Common Sites</h3>
<ul>
<li><strong>India</strong>: Buccal mucosa (due to tobacco chewing habit)</li>
<li><strong>Western countries</strong>: Lateral and ventral tongue, floor of mouth</li>
</ul>
<h3>Histopathology</h3>
<p>OSCC arises from oral squamous epithelium. Key histologic features:</p>
<ul>
<li><strong>Invasive islands</strong> of malignant squamous cells breaking through basement membrane</li>
<li><strong>Well-differentiated (G1)</strong>: Keratin pearl formation (squamous pearls); resembles squamous epithelium; low grade</li>
<li><strong>Moderately differentiated (G2)</strong>: Some keratinization; intercellular bridges visible; intermediate mitoses</li>
<li><strong>Poorly differentiated (G3)</strong>: Little/no keratinization; high mitotic rate; more aggressive</li>
<li>Host response: desmoplasia (fibroblast proliferation), inflammatory infiltrate</li>
</ul>
<h3>TNM Staging (AJCC 8th ed.)</h3>
<ul>
<li>T1: ≤ 2 cm, depth of invasion (DOI) ≤ 5 mm</li>
<li>T2: ≤ 4 cm, or DOI 5–10 mm</li>
<li>T3: > 4 cm, or any size with DOI > 10 mm</li>
<li>T4a: Moderately advanced local disease</li>
<li>N0–N3: Lymph node involvement</li>
<li>M0/M1: Distant metastasis</li>
</ul>
<p><strong>Most common site of metastasis</strong>: Regional lymph nodes (especially submandibular and upper deep cervical). Distant: lung > liver > bone.</p>
<h3>Prognosis</h3>
<p>5-year survival: Stage I/II ~80%; Stage III/IV ~40%. Cervical node metastasis halves survival. <strong>Perineural invasion</strong> and <strong>lymphovascular invasion</strong> are poor prognostic markers.</p>`,
            keyPoints: [
              'OSCC: most common oral malignancy (>90%)',
              'India: buccal mucosa most common site (tobacco chewing)',
              'Western: lateral/ventral tongue, floor of mouth most common',
              'Risk: tobacco + alcohol (synergistic, 6× risk); HPV 16/18 for oropharynx',
              'Keratin/squamous pearls: hallmark of well-differentiated OSCC',
              'Perineural + lymphovascular invasion = poor prognosis',
              'TNM T classification now includes depth of invasion (DOI)',
            ],
            mnemonics: [
              '"OSCC = Over 90% of oral cancers; beware Buccal in India"',
              '"Well-differentiated = Wears Pearls (keratin pearls)"',
              '"Bad Prognosis — PNI + LVI" (Perineural + Lymphovascular Invasion)',
            ],
            clinicalRelevance: 'Early diagnosis is critical — Stage I/II OSCC has ~80% survival vs Stage III/IV at ~40%. Depth of invasion (DOI) was added to the 8th edition AJCC staging because it better predicts cervical node metastasis and survival. HPV-related oropharyngeal cancers have better prognosis than HPV-negative ones. Sentinel lymph node biopsy is used for occult metastasis detection.',
            vivaQuestions: [
              { q: 'What is the most common site of OSCC in India and why?', a: "In India, the buccal mucosa is the most common site for OSCC, due to the prevalent habit of tobacco chewing (betel quid, gutka, pan masala). Chewed tobacco is held in the vestibule, creating prolonged mucosal contact. This contrasts with Western countries where the lateral/ventral tongue and floor of mouth predominate, related to smoking and alcohol use." },
              { q: 'Describe the histopathologic features used to grade OSCC.', a: 'OSCC is graded based on differentiation: Well-differentiated (G1) — resembles squamous epithelium with keratin pearl (squamous pearl) formation, low mitotic rate. Moderately differentiated (G2) — some keratinization, visible intercellular bridges, intermediate mitoses. Poorly differentiated (G3) — minimal or no keratinization, high mitotic rate, marked pleomorphism, more aggressive behavior.' },
              { q: 'What is depth of invasion (DOI) and why is it important in OSCC staging?', a: 'Depth of invasion (DOI) is the vertical measurement from the mucosal surface (basement membrane) to the deepest point of tumor invasion. It was incorporated into the AJCC 8th edition T classification because DOI is a strong, independent predictor of cervical lymph node metastasis and disease-free survival, more accurately than tumor size alone.' },
            ],
            relatedTopics: ['oral-white-lesions', 'periodontal-disease'],
            preTestQuestions: [
              { id: 'oc-pre1', question: 'The most common oral malignancy is:', options: ['Mucoepidermoid carcinoma', 'Adenoid cystic carcinoma', 'Oral squamous cell carcinoma', 'Kaposi\'s sarcoma'], correctIndex: 2, explanation: 'Oral squamous cell carcinoma (OSCC) accounts for over 90% of all oral malignancies.' },
              { id: 'oc-pre2', question: 'In India, the most common site of OSCC is the:', options: ['Tongue', 'Floor of mouth', 'Buccal mucosa', 'Hard palate'], correctIndex: 2, explanation: 'In India, the buccal mucosa is the most common site for OSCC, due to the habit of tobacco chewing (keeping betel quid/gutka in the vestibule).' },
              { id: 'oc-pre3', question: 'Keratin pearls (squamous pearls) are characteristic of:', options: ['Poorly differentiated OSCC', 'Adenocarcinoma', 'Well-differentiated OSCC', 'Verrucous carcinoma'], correctIndex: 2, explanation: 'Keratin (squamous) pearls are a hallmark of well-differentiated OSCC — concentric whorls of keratinized cells resembling the natural keratinization of squamous epithelium.' },
            ],
            postTestQuestions: [
              { id: 'oc-post1', question: 'Tobacco and alcohol in combination for OSCC risk are:', options: ['Additive', 'Synergistic (multiplicative — ~6× higher)', 'No interaction', 'Alcohol protective'], correctIndex: 1, explanation: 'Tobacco and alcohol are synergistic risk factors for OSCC — their combined effect is multiplicative (not merely additive), with approximately 6× higher risk than either factor alone.' },
              { id: 'oc-post2', question: 'In OSCC staging (AJCC 8th edition), the T classification now includes:', options: ['Number of lymph nodes', 'Depth of invasion (DOI)', 'Tumor color', 'Grade of differentiation'], correctIndex: 1, explanation: 'The 8th edition AJCC staging incorporated depth of invasion (DOI) into the T classification for oral cavity cancers, as DOI strongly predicts cervical node metastasis and is a better prognostic indicator than tumor diameter alone.' },
              { id: 'oc-post3', question: 'HPV-related OSCC most commonly affects the:', options: ['Lip', 'Buccal mucosa', 'Oropharynx (base of tongue, tonsils)', 'Hard palate'], correctIndex: 2, explanation: 'HPV 16 and 18 are most strongly associated with oropharyngeal SCC (base of tongue, tonsillar region). HPV-positive oropharyngeal cancers have better prognosis than HPV-negative ones.' },
              { id: 'oc-post4', question: 'The 5-year survival for Stage I/II OSCC is approximately:', options: ['20–30%', '40–50%', '60–70%', '75–80%'], correctIndex: 3, explanation: 'Stage I and II OSCC have approximately 75–80% 5-year survival with appropriate treatment, emphasizing the critical importance of early diagnosis.' },
              { id: 'oc-post5', question: 'Perineural invasion in OSCC indicates:', options: ['Better prognosis', 'Same prognosis as without', 'Poor prognosis; increased recurrence', 'Only relevant in salivary gland tumors'], correctIndex: 2, explanation: 'Perineural invasion (PNI) in OSCC is a histopathologic marker of aggressive behavior and poor prognosis, associated with higher local recurrence rates, increased need for adjuvant radiotherapy, and poorer survival.' },
            ],
            flashcards: [
              { front: 'Most common oral malignancy', back: 'Oral squamous cell carcinoma (OSCC) > 90% of oral cancers' },
              { front: 'Most common OSCC site in India', back: 'Buccal mucosa (tobacco chewing habit)' },
              { front: 'Most common OSCC site in Western countries', back: 'Lateral/ventral tongue, floor of mouth (smoking + alcohol)' },
              { front: 'Well-differentiated OSCC hallmark', back: 'Keratin/squamous pearl formation' },
              { front: 'New AJCC 8th edition OSCC T classification addition', back: 'Depth of invasion (DOI) — predicts cervical node mets and survival' },
              { front: 'Poor prognostic histologic markers in OSCC', back: 'Perineural invasion (PNI) + lymphovascular invasion (LVI)' },
            ],
          },
          {
            slug: 'odontogenic-cysts',
            title: 'Odontogenic Cysts',
            shortDescription: 'Classification, histopathology, and radiographic features of the major odontogenic cysts.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'Classify odontogenic cysts by developmental vs inflammatory origin',
              'Describe the histopathology of dentigerous cyst, OKC, and radicular cyst',
              'Identify radiographic features distinguishing major odontogenic cysts',
              'Understand recurrence rates and treatment strategies',
            ],
            notes: `<h2>Odontogenic Cysts</h2>
<h3>Classification</h3>
<p><strong>Inflammatory</strong>: Radicular (periapical) cyst, Residual cyst, Paradental (inflammatory collateral) cyst</p>
<p><strong>Developmental</strong>: Dentigerous cyst, Odontogenic keratocyst (OKC), Lateral periodontal cyst, Glandular odontogenic cyst, Eruption cyst</p>
<h3>Radicular (Periapical) Cyst</h3>
<p>Most common odontogenic cyst overall. Associated with non-vital tooth. Derived from epithelial cell rests of Malassez stimulated by periapical inflammation. Histology: <strong>non-keratinized stratified squamous epithelium</strong> lining (variable thickness), fibrous wall with chronic inflammation, Rushton bodies (hyaline bodies — ~5% of cases). Appears as radiolucency at tooth apex.</p>
<h3>Dentigerous (Follicular) Cyst</h3>
<p>Second most common odontogenic cyst. Associated with crown of unerupted tooth (attached at CEJ). Derived from reduced enamel epithelium. Most common around mandibular third molars. Histology: thin, non-keratinized 2–3 cell layer squamous epithelium; fibrous wall; may contain islands of odontogenic epithelium. Potential to develop ameloblastoma or OSCC from lining. Radiolucency around crown of unerupted tooth.</p>
<h3>Odontogenic Keratocyst (OKC)</h3>
<p>Also called <em>keratocystic odontogenic tumor (KCOT)</em> in the 2005 WHO classification (now reverted to OKC in 2017). Distinctive histology: <strong>thin, regular, parakeratinized stratified squamous epithelium</strong> (6–8 cell layers), <strong>palisaded basal cells</strong> with nuclear hyperchromatism ("tombstone" basal layer), <strong>corrugated/wavy luminal surface</strong>. Associated with basal cell nevus syndrome (Gorlin-Goltz syndrome). Recurrence rate: <strong>25–60%</strong> (highest of all cysts) due to daughter cysts and satellite cysts in wall; thin fragile lining. Mandible (posterior body/ramus) most common location.</p>
<h3>Gorlin-Goltz Syndrome (Basal Cell Nevus Syndrome)</h3>
<p>Autosomal dominant; PTCH1 gene mutation. Features: multiple OKCs, multiple basal cell carcinomas of skin, calcified falx cerebri, bifid rib, skeletal anomalies.</p>`,
            keyPoints: [
              'Most common jaw cyst: Radicular (periapical) cyst',
              'Second most common: Dentigerous (follicular) cyst',
              'OKC: parakeratinized, palisaded basal cells, corrugated surface; 25–60% recurrence',
              'Rushton bodies: found in radicular cyst lining',
              'OKC + basal cell carcinomas + calcified falx: Gorlin-Goltz syndrome',
              'Dentigerous: attached at CEJ of unerupted tooth',
            ],
            mnemonics: [
              '"Radicular = Root cyst; Dentigerous = Dental cap around crown; OKC = Keratinized Recurs"',
              '"Gorlin = 3 K\'s: Multiple Keratocysts, Keratinocyte cancers (BCCs), Kalcified falx"',
              '"OKC basal cells = Tombstones — palisaded, hyperchromatic"',
            ],
            clinicalRelevance: 'OKC requires meticulous surgical enucleation + peripheral ostectomy +/- Carnoy\'s solution treatment of the bony cavity to reduce its very high recurrence rate (25–60%). Dentigerous cysts have potential to transform into ameloblastoma — biopsy of all cystic lesions around unerupted teeth is essential. Multiple OKCs in a young patient → screen for Gorlin-Goltz syndrome.',
            vivaQuestions: [
              { q: 'Describe the histopathology of an odontogenic keratocyst (OKC).', a: 'OKC has a distinctive histopathology: 1) Thin, regular epithelial lining of 6–8 cell thickness, 2) Parakeratinized stratified squamous epithelium with a corrugated (wavy) luminal surface, 3) Prominent palisaded basal cells with hyperchromatic nuclei (tombstone appearance), 4) No rete ridges (flat epithelial-connective tissue interface), 5) Fibrous wall with satellite/daughter cysts. This is a WHO-recognized distinctive entity.' },
              { q: 'Why does the OKC have such a high recurrence rate?', a: 'The high recurrence rate (25–60%) of OKC is due to: 1) Satellite (daughter) cysts in the fibrous wall that remain after enucleation, 2) The thin, fragile lining that tears easily during removal, leaving rests of epithelium, 3) Budding and extension into cancellous bone spaces, 4) Remnants of dental lamina in bone (parent tissue). Additionally, OKC is driven by PTCH1 mutations (intrinsic growth potential beyond simple inflammation).' },
            ],
            relatedTopics: ['dental-caries', 'oral-white-lesions'],
            preTestQuestions: [
              { id: 'oc2-pre1', question: 'The most common odontogenic cyst is:', options: ['Dentigerous cyst', 'Odontogenic keratocyst', 'Radicular (periapical) cyst', 'Lateral periodontal cyst'], correctIndex: 2, explanation: 'The radicular (periapical) cyst, derived from Malassez epithelial rests stimulated by periapical inflammation, is the most common odontogenic cyst.' },
              { id: 'oc2-pre2', question: 'The OKC (odontogenic keratocyst) is associated with which syndrome?', options: ['Down syndrome', 'Gorlin-Goltz (Basal Cell Nevus) syndrome', 'Gardner syndrome', 'Treacher Collins syndrome'], correctIndex: 1, explanation: 'Multiple OKCs are a cardinal feature of Gorlin-Goltz syndrome (basal cell nevus syndrome), caused by PTCH1 gene mutations.' },
              { id: 'oc2-pre3', question: 'The dentigerous cyst is attached to the tooth at:', options: ['Root apex', 'Mid-root', 'Cementoenamel junction (CEJ)', 'Crown tip'], correctIndex: 2, explanation: 'The dentigerous (follicular) cyst is attached to the cementoenamel junction (CEJ) of the associated unerupted tooth, and its lumen surrounds the tooth crown.' },
            ],
            postTestQuestions: [
              { id: 'oc2-post1', question: 'The histologic hallmark of OKC is:', options: ['Non-keratinized lining with Rushton bodies', 'Parakeratinized epithelium with palisaded basal cells and corrugated surface', 'Orthokeratinized thick epithelium', 'Pseudo-stratified columnar epithelium'], correctIndex: 1, explanation: 'OKC is histologically characterized by parakeratinized stratified squamous epithelium (6–8 cell layers), palisaded hyperchromatic basal cells (tombstone appearance), and a corrugated (wavy) luminal surface with no rete ridges.' },
              { id: 'oc2-post2', question: 'Rushton (hyaline) bodies are found in the lining of:', options: ['Dentigerous cyst', 'OKC', 'Radicular cyst', 'Lateral periodontal cyst'], correctIndex: 2, explanation: 'Rushton (hyaline) bodies are eosinophilic, curved linear structures occasionally found within the epithelial lining of radicular cysts. Their histogenesis is uncertain.' },
              { id: 'oc2-post3', question: 'The recurrence rate of OKC is approximately:', options: ['< 5%', '5–10%', '15–20%', '25–60%'], correctIndex: 3, explanation: 'OKC has the highest recurrence rate of all odontogenic cysts, ranging from 25–60% in different series, due to satellite cysts, thin fragile lining, and intrinsic growth potential from PTCH1 mutations.' },
              { id: 'oc2-post4', question: 'A dentigerous cyst associated with an unerupted mandibular molar can potentially transform into:', options: ['Basal cell carcinoma', 'Ameloblastoma', 'OKC', 'Mucoepidermoid carcinoma'], correctIndex: 1, explanation: "Ameloblastoma can arise from the lining of a dentigerous cyst (the reduced enamel epithelium). Mural ameloblastoma within a dentigerous cyst is a recognized entity, emphasizing the need for histopathologic examination of all cyst linings." },
              { id: 'oc2-post5', question: 'Which gene mutation is associated with OKC in Gorlin-Goltz syndrome?', options: ['BRCA1', 'TP53', 'PTCH1', 'APC'], correctIndex: 2, explanation: 'Gorlin-Goltz syndrome is caused by mutations in the PTCH1 (patched homolog 1) tumor suppressor gene, a component of the hedgehog signaling pathway.' },
            ],
            flashcards: [
              { front: 'Most common odontogenic cyst', back: 'Radicular (periapical) cyst — from Malassez rests + periapical inflammation' },
              { front: 'Second most common odontogenic cyst', back: 'Dentigerous (follicular) cyst — around crown of unerupted tooth' },
              { front: 'OKC histologic hallmarks', back: 'Parakeratinized, palisaded basal cells (tombstone), corrugated surface, ~6–8 cell layers' },
              { front: 'OKC recurrence rate', back: '25–60% — highest of all odontogenic cysts' },
              { front: 'Gorlin-Goltz syndrome', back: 'Multiple OKCs + multiple BCCs + calcified falx cerebri; PTCH1 mutation' },
              { front: 'Rushton bodies — found in', back: 'Radicular (periapical) cyst lining (~5% of cases)' },
            ],
          },
        ]
      }
    ]
  }
];

export const getAllTopics = () => {
  return subjectsData.flatMap(s =>
    s.units.flatMap(u =>
      u.topics.map(t => ({ ...t, subjectSlug: s.slug, subjectTitle: s.title }))
    )
  );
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
