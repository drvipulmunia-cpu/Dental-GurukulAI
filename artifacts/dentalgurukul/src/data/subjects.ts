import { dentalMaterialsSubject } from './dental-materials';
import { conservativeDentistrySubject } from './conservative-dentistry';
import { endodonticsSubject } from './endodontics';
import { dahMCQBank } from './da-dh-mcqs';
import { oralSurgerySubject } from './oral-surgery';
import { publicHealthDentistrySubject } from './public-health-dentistry';
import { pharmacologySubject } from './pharmacology';
import { anatomySubject } from './anatomy';
import { biochemistrySubject } from './biochemistry';
import { physiologySubject } from './physiology';
import { generalSurgerySubject } from './general-surgery';
import { orthodonticsSubject } from './orthodontics';
import { prosthodonticsSubject } from './prosthodontics';
import { pedodonticsSubject } from './pedodontics';
import { pathologySubject } from './pathology';
import { oralRadiologySubject } from './oral-radiology';
import { oralDiagnosisSubject } from './oral-diagnosis';
import { periodontologySubject } from './periodontology';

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
      },
      {
        id: 'da-u2',
        title: 'TMJ & Occlusal Concepts',
        topics: [
          {
            slug: 'tmj-anatomy',
            title: 'Temporomandibular Joint (TMJ) Anatomy',
            shortDescription: 'Anatomy, movements, and clinical significance of the TMJ.',
            difficulty: 'medium',
            estimatedMinutes: 30,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Describe the bony and soft-tissue components of the TMJ',
              'Explain the articular disc and its attachments',
              'List the movements of the mandible and muscles responsible',
              'Understand clinical features of TMD',
            ],
            notes: `<h2>Temporomandibular Joint (TMJ)</h2>
<h3>Classification</h3>
<p>The TMJ is a <strong>ginglymoarthrodial joint</strong> — it is both a hinge (ginglymoid) and a sliding (arthrodial) joint. It is a bilateral diarthrodial synovial joint.</p>
<h3>Bony Components</h3>
<p>1. <strong>Articular (mandibular) condyle</strong>: convex head of the mandible; covered by fibrocartilage (not hyaline cartilage).<br/>
2. <strong>Articular tubercle (eminence)</strong>: convex bony process on the temporal bone — the functional load-bearing surface.<br/>
3. <strong>Mandibular (glenoid) fossa</strong>: concave area of the temporal bone; thin bone — not a load-bearing surface.</p>
<h3>Articular Disc (Meniscus)</h3>
<p>Fibrous (not hyaline cartilage) biconcave disc that divides the joint into two compartments:<br/>
<strong>Upper compartment</strong>: translatory (gliding) movement — forward movement (protrusion).<br/>
<strong>Lower compartment</strong>: rotational (hinge) movement — mouth opening initial phase.<br/>
The disc is attached posteriorly to the bilaminar zone (retrodiscal tissue) and anteriorly to the superior head of the lateral pterygoid muscle.</p>
<h3>Mandibular Movements</h3>
<p><strong>Depression (opening)</strong>: Lateral pterygoid (inferior head), digastric, mylohyoid, geniohyoid.<br/>
<strong>Elevation (closing)</strong>: Masseter, medial pterygoid, temporalis.<br/>
<strong>Protrusion</strong>: Lateral pterygoid (both heads), medial pterygoid.<br/>
<strong>Retrusion</strong>: Posterior fibers of temporalis, digastric.<br/>
<strong>Lateral excursion (chewing)</strong>: Contralateral lateral pterygoid (working side).</p>
<h3>Clinical Relevance</h3>
<p>TMD (Temporomandibular Disorders): Click on opening (disc displacement with reduction), limited opening, muscle pain. Internal derangement — disc displacement without reduction = closed lock.</p>`,
            keyPoints: [
              'TMJ = ginglymoarthrodial joint (hinge + gliding)',
              'Covered by fibrocartilage (not hyaline cartilage)',
              'Articular disc divides joint into upper (gliding) and lower (rotation) compartments',
              'Lateral pterygoid opens the jaw; masseter + temporalis close it',
              'Bilaminar zone = retrodiscal tissue — most sensitive area',
              'Internal derangement: disc displaced anteriorly — causes clicking or locking',
            ],
            mnemonics: [
              '"Lateral = Lowers the mandible (opens mouth)" — Lateral pterygoid opens jaw',
              '"MELT: Masseter Elevates the Lower jaw, Temporalis"',
            ],
            clinicalRelevance: 'TMD affects 10-15% of adults. Bruxism (teeth grinding) is a major TMJ stressor. Disc displacement with reduction: click on opening. Without reduction: closed lock with limited opening. Always check TMJ in orthodontic and occlusion patients.',
            vivaQuestions: [
              { q: 'What type of joint is the TMJ?', a: 'The TMJ is a ginglymoarthrodial joint — it is both a hinge (ginglymoid) and a gliding (arthrodial) joint. It is a bilateral diarthrodial synovial joint unique in that both joints must function simultaneously.' },
              { q: 'What is the articular disc made of, and what are the two compartments?', a: 'The articular disc (meniscus) is made of dense fibrocartilage (not hyaline). It divides the joint into: upper compartment (allows translatory/gliding movement — protrusion) and lower compartment (allows rotational/hinge movement — mouth opening).' },
              { q: 'Which muscle opens the mouth?', a: 'The lateral pterygoid muscle (inferior head) is the primary mouth opener, along with suprahyoid muscles (digastric, mylohyoid, geniohyoid). The masseter, medial pterygoid, and temporalis close the mouth.' },
            ],
            relatedTopics: ['Mandibular Movements', 'Occlusion', 'Temporomandibular Disorders'],
            preTestQuestions: [
              { id: 'tmj-pre1', question: 'The TMJ articular surfaces are covered by:', options: ['Hyaline cartilage', 'Fibrocartilage', 'Elastic cartilage', 'Yellow cartilage'], correctIndex: 1, explanation: 'Unlike most synovial joints, the TMJ articular surfaces are covered by fibrocartilage, not hyaline cartilage.' },
              { id: 'tmj-pre2', question: 'Which compartment of the TMJ allows translatory (gliding) movement?', options: ['Lower compartment', 'Upper compartment', 'Both equally', 'Neither'], correctIndex: 1, explanation: 'The upper compartment allows translatory (gliding/sliding) movement — protrusion and retrusion. The lower compartment allows rotational (hinge) movement.' },
              { id: 'tmj-pre3', question: 'Which muscle is primarily responsible for opening the mouth?', options: ['Masseter', 'Temporalis', 'Lateral pterygoid (inferior head)', 'Medial pterygoid'], correctIndex: 2, explanation: 'The inferior head of the lateral pterygoid muscle is the primary opener of the mandible, aided by the suprahyoid muscles.' },
            ],
            postTestQuestions: [
              { id: 'tmj-post1', question: 'The glenoid (mandibular) fossa is:', options: ['The primary load-bearing surface of the TMJ', 'Thin bone — not a primary load-bearing surface', 'Covered by hyaline cartilage', 'Located on the mandible'], correctIndex: 1, explanation: 'The glenoid fossa has thin bone and is NOT the primary load-bearing surface. The articular eminence (tubercle) bears the load during function.' },
              { id: 'tmj-post2', question: 'The articular disc is attached anteriorly to:', options: ['Masseter', 'Superior head of lateral pterygoid', 'Medial pterygoid', 'Bilaminar zone'], correctIndex: 1, explanation: 'The articular disc is attached anteriorly to the superior head of the lateral pterygoid muscle, which explains how disc displacement forward (anterior disc displacement) can occur.' },
              { id: 'tmj-post3', question: 'Clicking sound on opening of the mouth suggests:', options: ['Ankylosis', 'Disc displacement with reduction', 'Closed lock', 'Fracture of condyle'], correctIndex: 1, explanation: 'A click on opening suggests disc displacement with reduction — the disc is anteriorly displaced but clicks back into position as the mouth opens.' },
              { id: 'tmj-post4', question: 'Which movement occurs in the lower compartment of the TMJ?', options: ['Protrusion', 'Retrusion', 'Rotation (hinge)', 'Lateral excursion'], correctIndex: 2, explanation: 'The lower compartment (condyle–disc interface) allows rotational/hinge movement during initial mouth opening.' },
              { id: 'tmj-post5', question: 'The retrodiscal tissue (bilaminar zone) is located:', options: ['Anterior to the disc', 'Posterior to the disc', 'Superior to the disc', 'Inferior to the disc'], correctIndex: 1, explanation: 'The bilaminar zone (retrodiscal tissue) is located posterior to the articular disc. It is highly vascular and innervated, making it the most pain-sensitive area in the TMJ.' },
            ],
            flashcards: [
              { front: 'TMJ type', back: 'Ginglymoarthrodial — both hinge (lower compartment) and gliding (upper compartment)' },
              { front: 'Articular surface covering in TMJ', back: 'Fibrocartilage (NOT hyaline cartilage)' },
              { front: 'Upper compartment function', back: 'Translation (gliding) — protrusion/retrusion' },
              { front: 'Lower compartment function', back: 'Rotation (hinge) — mouth opening/closing' },
              { front: 'Primary mouth opener muscle', back: 'Inferior head of lateral pterygoid + suprahyoid muscles' },
              { front: 'Jaw closers', back: 'Masseter, medial pterygoid, temporalis' },
              { front: 'Disc displacement with reduction → sign', back: 'Click on opening' },
            ],
          },
          {
            slug: 'deciduous-teeth',
            title: 'Primary (Deciduous) Dentition',
            shortDescription: 'Morphology, chronology, and clinical differences of deciduous teeth.',
            difficulty: 'medium',
            estimatedMinutes: 25,
            yearTag: 'BDS1',
            highYield: true,
            learningObjectives: [
              'List the 20 primary teeth and their eruption sequence',
              'Describe the morphological differences from permanent teeth',
              'Explain the importance of primary teeth in development',
              'Identify primary teeth by FDI, Universal, and Palmer notation',
            ],
            notes: `<h2>Primary (Deciduous) Dentition</h2>
<h3>Overview</h3>
<p>The primary dentition consists of <strong>20 teeth</strong>: 8 incisors (4 central, 4 lateral), 4 canines, and 8 molars (4 first molars, 4 second molars). There are no premolars in the primary dentition.</p>
<h3>Eruption Sequence (approximate)</h3>
<p>Lower central incisor (6–10 months) → Upper central incisor (8–12 months) → Upper/Lower lateral incisors (9–16 months) → Upper/Lower canines (16–23 months) → First molars (13–19 months) → Second molars (25–33 months).<br/>
<strong>Mnemonic:</strong> "I Chew Meat" — Incisors, Canines, Molars (sequential groups).</p>
<h3>Notation</h3>
<p><strong>FDI</strong>: Quadrants 5–8 (55=upper right central, 85=lower right central).<br/>
<strong>Universal</strong>: Letters A–T (A=upper right second molar, T=lower right second molar).<br/>
<strong>Palmer</strong>: Letters a–e in each quadrant (a=central incisor, e=second molar).</p>
<h3>Morphological Differences from Permanent Teeth</h3>
<p>1. Smaller and lighter in color (more bluish-white)<br/>
2. <strong>Constricted cervical region</strong> (prominent cervical ridge)<br/>
3. <strong>Thinner enamel and dentin</strong> (1–2 mm thick vs 2–3 mm in permanent)<br/>
4. <strong>Larger pulp chambers</strong> relative to crown size (greater risk of pulp exposure)<br/>
5. Primary molars have <strong>more divergent roots</strong> that flare widely to accommodate the developing permanent premolar bud beneath<br/>
6. No cusp of Carabelli in primary first molars typically</p>
<h3>Importance of Primary Teeth</h3>
<p>Primary teeth maintain space for permanent successors, guide eruption, aid in chewing, speech, and esthetics. Premature loss causes space loss and eruption problems for permanent teeth.</p>`,
            keyPoints: [
              '20 primary teeth total — incisors, canines, molars (no premolars)',
              'Enamel and dentin are thinner; pulp chambers are proportionally larger',
              'Prominent cervical ridge (cervical constriction) is a key morphological feature',
              'Primary molar roots are more divergent to accommodate permanent buds',
              'FDI quadrant code: 5=upper right, 6=upper left, 7=lower left, 8=lower right',
              'First eruption: lower central incisor at ~6–10 months',
            ],
            mnemonics: [
              '"I Come More" — Incisors (6–12 mo), Canines (16–23 mo), Molars (13–33 mo)',
              '"PALE" — Primary teeth are Paler, thinner, with All-big pulps, Less enamel, and divergEnt roots',
            ],
            clinicalRelevance: 'Premature primary tooth loss leads to space loss, crowding, and eruption problems. Pulp therapy (pulpotomy/pulpectomy) is common due to large pulp chambers and rapid caries progression. Careful extraction technique is needed to avoid damaging the permanent successor bud beneath.',
            vivaQuestions: [
              { q: 'How many primary teeth are there and what types?', a: '20 primary teeth: 4 central incisors, 4 lateral incisors, 4 canines, 4 first molars, 4 second molars. No premolars exist in primary dentition.' },
              { q: 'What are the key morphological differences between primary and permanent teeth?', a: 'Primary teeth: smaller and more bluish-white, thinner enamel and dentin (1–2 mm), proportionally larger pulp chambers, prominent cervical ridge (constriction), more divergent roots (primary molars), and no cusp of Carabelli typically.' },
            ],
            relatedTopics: ['Tooth Numbering Systems', 'Permanent Dentition', 'Dental Development'],
            preTestQuestions: [
              { id: 'dt-pre1', question: 'How many teeth are in the primary dentition?', options: ['16', '20', '24', '28'], correctIndex: 1, explanation: 'The primary dentition has 20 teeth: 8 incisors, 4 canines, and 8 molars. There are no premolars.' },
              { id: 'dt-pre2', question: 'The first primary tooth to erupt is usually the:', options: ['Upper central incisor', 'Lower central incisor', 'Lower lateral incisor', 'Upper first molar'], correctIndex: 1, explanation: 'The lower central incisor is typically the first primary tooth to erupt, around 6–10 months of age.' },
              { id: 'dt-pre3', question: 'Primary teeth, compared to permanent teeth, have:', options: ['Thicker enamel', 'Smaller pulp chambers', 'More divergent roots', 'Less cervical constriction'], correctIndex: 2, explanation: 'Primary molar roots are more widely divergent to accommodate the developing permanent premolar bud beneath them.' },
            ],
            postTestQuestions: [
              { id: 'dt-post1', question: 'In the FDI notation, the upper right quadrant primary teeth are numbered:', options: ['11–18', '21–28', '51–55', '61–65'], correctIndex: 2, explanation: 'In FDI notation, primary teeth are in quadrants 5–8. Upper right primary teeth are 51–55 (51=central incisor, 55=second molar).' },
              { id: 'dt-post2', question: 'Primary teeth have proportionally larger pulp chambers because:', options: ['The pulp is more active', 'Enamel and dentin are thinner', 'They have more blood supply', 'They develop faster'], correctIndex: 1, explanation: 'Primary teeth have thinner enamel (1–2 mm) and dentin, so the pulp chamber occupies a proportionally larger space, increasing the risk of pulp exposure with caries.' },
              { id: 'dt-post3', question: 'Premature loss of primary molars most commonly results in:', options: ['Earlier eruption of permanent teeth', 'Space loss and crowding', 'Better eruption pathway', 'No significant effect'], correctIndex: 1, explanation: 'Primary molars serve as space maintainers. Their premature loss leads to space loss, drifting of adjacent teeth, and crowding/impaction of permanent successors.' },
              { id: 'dt-post4', question: 'The primary second molar is important because:', options: ['It is the largest primary tooth', 'It guides eruption of the permanent first molar', 'It has no permanent successor', 'It erupts last'], correctIndex: 1, explanation: 'The primary second molar acts as a guide plane for the eruption of the permanent first molar, which erupts distal to it.' },
              { id: 'dt-post5', question: 'The prominent cervical ridge of primary teeth is significant because:', options: ['It makes them easier to extract', 'It creates a plaque-retentive area and gingival contour challenge', 'It indicates larger pulp', 'It prevents caries at the cervix'], correctIndex: 1, explanation: 'The prominent cervical ridge on primary teeth (especially buccal surfaces of first molars) creates a plaque-retentive area and can make instrumentation during restorative procedures more challenging.' },
            ],
            flashcards: [
              { front: 'Number of primary teeth', back: '20 (8 incisors, 4 canines, 8 molars — no premolars)' },
              { front: 'First primary tooth to erupt', back: 'Lower central incisor (~6–10 months)' },
              { front: 'FDI primary quadrant codes', back: '5=upper right, 6=upper left, 7=lower left, 8=lower right (e.g., 11 → 51)' },
              { front: 'Key primary tooth difference: enamel', back: 'Thinner (1–2 mm vs 2–3 mm in permanent)' },
              { front: 'Why primary molar roots diverge', back: 'To accommodate the developing permanent premolar bud beneath' },
              { front: 'Effect of premature primary tooth loss', back: 'Space loss, crowding, impaction of permanent successors' },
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
      },
      {
        id: 'dh-u2',
        title: 'Dentin, Pulp & Supporting Tissues',
        topics: [
          {
            slug: 'dentin-types',
            title: 'Types of Dentin',
            shortDescription: 'Primary, secondary, tertiary dentin and their formation, structure, and significance.',
            difficulty: 'medium',
            estimatedMinutes: 25,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Distinguish primary, secondary, and tertiary (reparative) dentin',
              'Describe reactionary vs reparative dentin',
              'Explain the significance of dead tracts and sclerotic dentin',
              'Understand the role of odontoblasts in dentin formation',
            ],
            notes: `<h2>Types of Dentin</h2>
<h3>Primary Dentin</h3>
<p>Formed during <strong>tooth development</strong> before root completion. Constitutes the bulk of the dentinal mass. Contains regularly spaced dentinal tubules running from the DEJ to the pulp. Outer mantle dentin (first 20 μm) is coarser and contains type I collagen bundles running perpendicular to the tubules (von Korff fibers). Circumpulpal dentin is the main mass, formed regularly.</p>
<h3>Secondary Dentin</h3>
<p>Formed after root completion, throughout the life of the tooth. Deposited by odontoblasts at a <strong>slower, continuous rate</strong>. The tubules are slightly irregular and show a slight change in direction at the primary-secondary dentin junction. Reduces pulp chamber size with age — the "pulp recession" seen radiographically.</p>
<h3>Tertiary (Irregular Secondary / Reparative) Dentin</h3>
<p>Formed in <strong>response to stimulation</strong> (caries, attrition, operative procedures). Two types:<br/>
<strong>Reactionary dentin</strong>: Formed by pre-existing odontoblasts; well-organized; deposited opposite to the stimulus.<br/>
<strong>Reparative dentin</strong>: Formed by newly differentiated odontoblast-like cells; less organized; often atubular or tubule-poor. Acts as a protective barrier against further pulp insult.</p>
<h3>Dead Tracts</h3>
<p>Areas where odontoblast processes die, leaving empty tubules. Appear black in transmitted light and white in ground sections. Common in areas of rapid dentinal caries or attrition.</p>
<h3>Sclerotic (Transparent) Dentin</h3>
<p>Tubules become obliterated by mineral deposits (hydroxyapatite) — the peritubular dentin expands. Seen in slowly progressing caries and aging. Appears transparent in ground sections. Provides some resistance to caries progression.</p>`,
            keyPoints: [
              'Primary dentin: formed before root completion; regular tubules',
              'Secondary dentin: formed after root completion; reduces pulp size lifelong',
              'Tertiary dentin: formed in response to stimuli (caries, trauma)',
              'Reactionary = existing odontoblasts; Reparative = new odontoblast-like cells',
              'Sclerotic dentin: obliterated tubules; seen in slow caries and aging',
              'Dead tracts: empty tubules from dead odontoblastic processes',
            ],
            mnemonics: [
              '"P-S-T" = Primary (before root), Secondary (slow continuous), Tertiary (triggered)',
              '"RR Train" = Reactionary (Regular) vs Reparative (Ragged) tertiary dentin',
            ],
            clinicalRelevance: 'Understanding tertiary dentin is critical for indirect pulp capping and deep caries management. Sclerotic dentin at the base of slowly progressing lesions is relatively resistant and can often be left in place (stepwise excavation principle). Reparative dentin bridges protect the pulp after pulpotomy.',
            vivaQuestions: [
              { q: 'What is the difference between reactionary and reparative tertiary dentin?', a: 'Reactionary dentin is formed by surviving pre-existing odontoblasts opposite the stimulus — it is well-organized. Reparative dentin is formed by newly differentiated odontoblast-like cells (from dental papilla stem cells) after odontoblast death — it is poorly organized and often atubular.' },
              { q: 'What are dead tracts and what causes them?', a: 'Dead tracts are areas of dentin where the odontoblastic processes have died, leaving empty tubules. They appear black in transmitted light and white in ground sections. They occur in rapidly progressing caries, attrition, or trauma where odontoblasts are killed.' },
            ],
            relatedTopics: ['Dentine Structure', 'Pulp-Dentin Complex', 'Dental Caries Pathology'],
            preTestQuestions: [
              { id: 'dty-pre1', question: 'Secondary dentin is formed:', options: ['During crown development only', 'Before root completion', 'After root completion, continuously throughout life', 'Only in response to caries'], correctIndex: 2, explanation: 'Secondary dentin is formed by odontoblasts continuously throughout the life of the tooth after root completion, gradually reducing the pulp chamber size.' },
              { id: 'dty-pre2', question: 'Tertiary (reparative) dentin is formed in response to:', options: ['Normal aging', 'Fluoride exposure', 'Stimulation such as caries or trauma', 'Antibiotic use'], correctIndex: 2, explanation: 'Tertiary dentin is formed by odontoblasts (or new odontoblast-like cells) in response to stimuli such as caries, attrition, erosion, or dental procedures.' },
              { id: 'dty-pre3', question: 'Sclerotic (transparent) dentin occurs due to:', options: ['Empty dentinal tubules', 'Mineral obliteration of dentinal tubules', 'Excessive odontoblastic death', 'Secondary infection'], correctIndex: 1, explanation: 'Sclerotic dentin forms when peritubular dentin expands and mineral deposits (mostly hydroxyapatite) obliterate the tubular lumina, making the dentin appear transparent in ground sections.' },
            ],
            postTestQuestions: [
              { id: 'dty-post1', question: 'The mantle dentin is characterized by:', options: ['Fine collagen fibers perpendicular to tubules', 'Coarse von Korff fibers perpendicular to tubules', 'Atubular structure', 'High mineral content'], correctIndex: 1, explanation: 'Mantle dentin (outermost ~20 μm of primary dentin at the DEJ) contains coarse collagen bundles (von Korff fibers) oriented perpendicular to the dentinal tubules.' },
              { id: 'dty-post2', question: 'Dead tracts appear ______ in transmitted light microscopy:', options: ['White', 'Black', 'Yellow', 'Transparent'], correctIndex: 1, explanation: 'Dead tracts appear black in transmitted light because the empty tubules (devoid of odontoblastic processes) do not transmit light well.' },
              { id: 'dty-post3', question: 'Pulp chamber size decreases with age due to deposition of:', options: ['Primary dentin', 'Secondary dentin', 'Tertiary dentin', 'Sclerotic dentin'], correctIndex: 1, explanation: 'Secondary dentin is deposited continuously by odontoblasts throughout life after root completion. This gradually narrows the pulp chamber and root canals — seen as "pulp recession" on radiographs of older patients.' },
              { id: 'dty-post4', question: 'Reactionary dentin is formed by:', options: ['Newly differentiated odontoblast-like cells', 'Surviving pre-existing odontoblasts', 'Cementoblasts', 'Ameloblasts'], correctIndex: 1, explanation: 'Reactionary dentin is formed by surviving, pre-existing odontoblasts opposite the site of stimulation. It is better organized than reparative dentin.' },
              { id: 'dty-post5', question: 'Stepwise excavation in deep caries leaves behind sclerotic dentin because:', options: ['It is infected', 'It is relatively resistant to caries and less likely to expose the pulp', 'It has no clinical significance', 'It promotes pulp death'], correctIndex: 1, explanation: 'Sclerotic dentin at the base of slowly progressing carious lesions has obliterated tubules that are relatively resistant to bacterial penetration. Leaving it in place during stepwise excavation reduces pulp exposure risk.' },
            ],
            flashcards: [
              { front: 'Primary dentin forms', back: 'During tooth development, before root completion' },
              { front: 'Secondary dentin forms', back: 'After root completion — continuous, lifelong; reduces pulp size' },
              { front: 'Tertiary dentin forms', back: 'In response to stimuli (caries, trauma, operative procedures)' },
              { front: 'Reactionary vs Reparative dentin', back: 'Reactionary: existing odontoblasts; Reparative: new odontoblast-like cells (less organized)' },
              { front: 'Dead tracts in transmitted light', back: 'Black — empty tubules from dead odontoblastic processes' },
              { front: 'Sclerotic dentin appearance', back: 'Transparent in ground sections — obliterated tubules' },
            ],
          },
          {
            slug: 'alveolar-bone',
            title: 'Alveolar Bone & Supporting Structures',
            shortDescription: 'Structure of alveolar bone, bundle bone, and the cribriform plate.',
            difficulty: 'medium',
            estimatedMinutes: 25,
            yearTag: 'BDS2',
            highYield: false,
            learningObjectives: [
              'Describe the components of the alveolar process',
              'Distinguish cortical bone, cancellous bone, and bundle bone',
              'Explain the role of the cribriform plate (lamina dura)',
              'Understand how alveolar bone responds to occlusal forces',
            ],
            notes: `<h2>Alveolar Bone & Supporting Structures</h2>
<h3>Components of the Alveolar Process</h3>
<p>The alveolar process consists of:<br/>
1. <strong>Outer cortical plate</strong>: Dense cortical bone (lamellar); buccal and lingual surfaces.<br/>
2. <strong>Cancellous (trabecular) bone</strong>: Spongy bone between cortical plates; marrow spaces.<br/>
3. <strong>Alveolar bone proper (cribriform plate / lamina dura)</strong>: The thin compact bone lining the tooth socket. Perforated by Volkmann's canals (Sharpey's fibers pass through) — hence "cribriform" (sieve-like).</p>
<h3>Bundle Bone</h3>
<p><strong>Bundle bone</strong> is a specialized zone of alveolar bone adjacent to the PDL. It contains large bundles of Sharpey's fibers (principal fibers of the PDL) embedded within it. Appears as distinct lamellae on histologic sections. Important in orthodontics — pressure side shows resorption of bundle bone; tension side shows apposition.</p>
<h3>Lamina Dura</h3>
<p>Radiographic term for the alveolar bone proper (cribriform plate). Appears as a dense white line on radiographs. <strong>Loss of lamina dura</strong> is an early radiographic sign of periapical pathology, periodontitis, or systemic disease (hyperparathyroidism).</p>
<h3>Response to Function</h3>
<p>Alveolar bone follows Wolff's law — it adapts to mechanical loading. Orthodontic tooth movement relies on this: pressure side → osteoclastic resorption; tension side → osteoblastic deposition.</p>`,
            keyPoints: [
              'Alveolar process: outer cortical + cancellous bone + cribriform plate (alveolar bone proper)',
              'Cribriform plate = lamina dura = alveolar bone proper — perforated by Volkmann\'s canals',
              'Bundle bone: zone adjacent to PDL containing Sharpey\'s fiber insertions',
              'Lamina dura loss: early radiographic sign of periapical pathology or periodontitis',
              'Pressure side in orthodontics: resorption; tension side: apposition (Wolff\'s law)',
            ],
            mnemonics: [
              '"COCA Cola": Cortical, pOrizon (cancel), Cribriform, Alveolar bone proper — layers of alveolar process',
              '"PRT" = Pressure → Resorption; Tension → (new bone)',
            ],
            clinicalRelevance: 'Loss of lamina dura on radiographs is an important early diagnostic sign. In diabetes and hyperparathyroidism, generalized loss of lamina dura occurs. Bundle bone resorption on the pressure side of orthodontic tooth movement is the biologic basis for tooth movement. In periodontal disease, horizontal bone loss affects the alveolar crest bilaterally.',
            vivaQuestions: [
              { q: 'What is the lamina dura and what causes its loss?', a: 'The lamina dura is the radiographic representation of the alveolar bone proper (cribriform plate) — it appears as a dense white line outlining the tooth socket. Its loss is seen in: periapical pathology, periodontitis, hyperparathyroidism, and Paget\'s disease of bone.' },
              { q: 'What is bundle bone and where is it found?', a: 'Bundle bone is the zone of alveolar bone adjacent to the periodontal ligament space. It contains large bundles of Sharpey\'s fibers (the embedded ends of PDL principal fibers). It appears as distinct lamellae histologically and is the site of both resorption (pressure side) and apposition (tension side) during orthodontic tooth movement.' },
            ],
            relatedTopics: ['Cementum & Periodontal Ligament', 'Periodontal Disease Pathology', 'Orthodontics'],
            preTestQuestions: [
              { id: 'ab-pre1', question: 'The lamina dura on radiographs represents:', options: ['Cancellous bone', 'Alveolar bone proper (cribriform plate)', 'Cementum layer', 'PDL space'], correctIndex: 1, explanation: 'The lamina dura is the radiodense line around the tooth root that represents the alveolar bone proper (cribriform plate), which is the inner compact bone lining the tooth socket.' },
              { id: 'ab-pre2', question: 'Sharpey\'s fibers are embedded in:', options: ['Cancellous bone only', 'Bundle bone (alveolar bone proper)', 'Cortical plate', 'Marrow spaces'], correctIndex: 1, explanation: 'Sharpey\'s fibers (the embedded ends of PDL principal fibers) are anchored within the bundle bone — the zone of alveolar bone adjacent to the PDL.' },
              { id: 'ab-pre3', question: 'On the pressure side during orthodontic tooth movement, the alveolar bone undergoes:', options: ['Apposition (new bone formation)', 'Osteoclastic resorption', 'Calcification', 'No change'], correctIndex: 1, explanation: 'On the pressure side during orthodontic tooth movement, compression of the PDL stimulates osteoclastic resorption of the bundle bone, allowing tooth movement.' },
            ],
            postTestQuestions: [
              { id: 'ab-post1', question: 'The cribriform plate is "cribriform" (sieve-like) because:', options: ['It contains marrow spaces', 'It is perforated by Volkmann\'s canals for blood vessels and Sharpey\'s fibers', 'It has a wavy surface', 'It is thin like a sieve'], correctIndex: 1, explanation: 'The cribriform plate is named for its numerous small perforations (Volkmann\'s canals) through which blood vessels pass and Sharpey\'s fibers are anchored — making it resemble a sieve.' },
              { id: 'ab-post2', question: 'Generalized loss of lamina dura throughout the jaws is characteristic of:', options: ['Dental caries', 'Hyperparathyroidism', 'Ameloblastoma', 'Osteoporosis localized to jaws'], correctIndex: 1, explanation: 'Generalized loss of lamina dura is a classic radiographic feature of hyperparathyroidism (due to elevated PTH increasing osteoclastic bone resorption throughout the skeleton, including the jaws).' },
              { id: 'ab-post3', question: 'Alveolar bone differs from basal bone in that:', options: ['It is more mineralized', 'It is tooth-dependent and resorbs after tooth loss', 'It contains no marrow spaces', 'It has thicker cortical plates'], correctIndex: 1, explanation: 'Alveolar bone is tooth-dependent — it develops with tooth eruption and resorbs after tooth extraction. Basal bone (the base of the jaws) remains after tooth loss.' },
              { id: 'ab-post4', question: 'In periodontitis, the typical radiographic bone loss pattern is:', options: ['Vertical bone loss only', 'Horizontal bone loss of the alveolar crest bilaterally', 'Loss of basal bone', 'Increased radiodensity of bone'], correctIndex: 1, explanation: 'Chronic periodontitis typically shows horizontal bone loss of the alveolar crest bilaterally (affecting the interproximal crest equally on both sides of the tooth).' },
              { id: 'ab-post5', question: 'Bundle bone on the tension side of orthodontic movement undergoes:', options: ['Resorption', 'Apposition (new bone formation)', 'Necrosis', 'Calcification'], correctIndex: 1, explanation: 'On the tension side during orthodontic tooth movement, stretching of the PDL fibers stimulates osteoblastic new bone apposition in the bundle bone — this is the biologic basis for tooth movement and post-treatment bone remodeling.' },
            ],
            flashcards: [
              { front: 'Lamina dura radiographically represents', back: 'Alveolar bone proper (cribriform plate) — white dense line around tooth root' },
              { front: 'Bundle bone contains', back: "Sharpey's fibers (embedded ends of PDL fibers)" },
              { front: 'Pressure side in orthodontics', back: 'Osteoclastic resorption of bundle bone' },
              { front: 'Tension side in orthodontics', back: 'Osteoblastic apposition of new bone' },
              { front: 'Generalized lamina dura loss', back: 'Hyperparathyroidism (also seen in periodontitis locally, Paget\'s disease)' },
              { front: 'Alveolar bone is tooth-dependent?', back: 'Yes — forms with eruption and resorbs after extraction' },
            ],
          },
          {
            slug: 'gingival-histology',
            title: 'Gingival Histology',
            shortDescription: 'Histology of free gingiva, attached gingiva, junctional epithelium, and sulcular epithelium.',
            difficulty: 'medium',
            estimatedMinutes: 25,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Describe the different zones of gingival epithelium',
              'Explain the junctional epithelium and its significance',
              'Describe the gingival fiber apparatus',
              'Understand the histological basis of the gingival sulcus',
            ],
            notes: `<h2>Gingival Histology</h2>
<h3>Zones of Gingival Epithelium</h3>
<p>The gingiva is covered by three distinct epithelial zones:<br/>
1. <strong>Oral gingival epithelium</strong>: Covers the outer (facial/buccal) surface of the gingiva. Parakeratinized (or orthokeratinized) stratified squamous epithelium. Contains rete pegs.</p>
<p>2. <strong>Sulcular (crevicular) epithelium</strong>: Lines the lateral wall of the gingival sulcus. Non-keratinized, thin, lacks rete pegs. Permeable — allows bidirectional passage of fluids and cells. Site of gingival crevicular fluid (GCF) exudation.</p>
<p>3. <strong>Junctional Epithelium (JE)</strong>: Attaches the gingiva to the tooth surface (enamel, cementum, or dentin). Non-keratinized; 2–3 cells thick at the apical end, 15–30 cells at the coronal end. Attached to the tooth by an internal basal lamina and hemidesmosomes. Has a rapid turnover (~4–6 days). Provides the epithelial attachment (EA). The most permeable epithelium in the gingiva.</p>
<h3>Gingival Sulcus</h3>
<p>The space between the free gingiva and tooth surface. Normal depth: <strong>0–3 mm</strong>. Lined by sulcular epithelium (lateral wall) and JE (floor). Contains gingival crevicular fluid (GCF) with IgG, IgA, complement, leukocytes.</p>
<h3>Gingival Fibers</h3>
<p>The lamina propria contains the gingival fiber apparatus (not PDL fibers) — groups include: dentogingival, alveologingival, circular, transseptal (most important for interdental attachment) fibers.</p>`,
            keyPoints: [
              'Three epithelial zones: oral gingival (keratinized), sulcular (non-keratinized), junctional (non-keratinized, most permeable)',
              'Normal gingival sulcus depth: 0–3 mm',
              'JE attaches to tooth via hemidesmosomes and internal basal lamina',
              'JE turnover is rapid (~4–6 days) — facilitates immune surveillance',
              'GCF (gingival crevicular fluid) flows from sulcular epithelium',
              'Transseptal fibers pass over the interdental alveolar crest between teeth',
            ],
            mnemonics: [
              '"JSO" = Junctional (most permeable), Sulcular (non-keratinized), Oral gingival (keratinized)',
              '"JE CAT" = JE has Internal basal lamina, rapid turnover (4-6 days), Attached to tooth by hemidesmosomes, Thin',
            ],
            clinicalRelevance: 'In gingivitis, the JE is the first site of inflammatory cell infiltration. In periodontitis, JE proliferates apically along the root as a pocket epithelium. Probing depth exceeding 3 mm suggests pathological pocket formation. GCF increases in inflammation — a diagnostic indicator.',
            vivaQuestions: [
              { q: 'What is the junctional epithelium and how is it attached to the tooth?', a: 'The junctional epithelium (JE) is a non-keratinized epithelium that attaches the gingiva to the tooth surface. It is attached to enamel, cementum, or dentin via an internal basal lamina and hemidesmosomes. It is 2–3 cells thick at its apical end and has a rapid turnover of 4–6 days. It is the most permeable of the three gingival epithelial types.' },
              { q: 'What is the normal gingival sulcus depth and what lines it?', a: 'Normal gingival sulcus depth is 0–3 mm. The lateral wall is lined by non-keratinized sulcular (crevicular) epithelium; the floor/apical limit is formed by the junctional epithelium. The sulcus contains gingival crevicular fluid (GCF).' },
            ],
            relatedTopics: ['Oral Mucosa Histology', 'Periodontal Disease', 'Cementum & PDL'],
            preTestQuestions: [
              { id: 'gh-pre1', question: 'The normal gingival sulcus depth is:', options: ['0–1 mm', '0–3 mm', '3–5 mm', '5–7 mm'], correctIndex: 1, explanation: 'A normal, healthy gingival sulcus depth is 0–3 mm. Depths exceeding 3 mm with attachment loss are considered periodontal pockets.' },
              { id: 'gh-pre2', question: 'The junctional epithelium is attached to the tooth by:', options: ['Sharpey\'s fibers', 'Hemidesmosomes and internal basal lamina', 'Desmosomes', 'Tight junctions'], correctIndex: 1, explanation: 'The junctional epithelium (JE) attaches to the tooth surface (enamel, cementum, or dentin) via hemidesmosomes and an internal basal lamina — the epithelial attachment apparatus.' },
              { id: 'gh-pre3', question: 'Which gingival epithelium is most permeable?', options: ['Oral gingival epithelium', 'Sulcular epithelium', 'Junctional epithelium', 'All are equally permeable'], correctIndex: 2, explanation: 'The junctional epithelium is the most permeable of the three gingival epithelial types — it allows bidirectional passage of fluids, leukocytes, and macromolecules between the sulcus and the lamina propria.' },
            ],
            postTestQuestions: [
              { id: 'gh-post1', question: 'Gingival crevicular fluid (GCF) increases in:', options: ['Healthy gingiva', 'Gingivitis and periodontitis', 'Post-extraction sites', 'Edentulous ridges'], correctIndex: 1, explanation: 'GCF increases significantly in gingivitis and periodontitis due to increased vascular permeability from inflammation. GCF volume and composition (inflammatory mediators, enzymes) are used as diagnostic indicators of periodontal disease activity.' },
              { id: 'gh-post2', question: 'In periodontitis, the junctional epithelium:', options: ['Becomes keratinized', 'Proliferates apically as pocket epithelium', 'Thickens and becomes protective', 'Disappears completely'], correctIndex: 1, explanation: 'In periodontitis, the junctional epithelium proliferates apically along the root surface, converting into pocket epithelium — which is ulcerated, thicker, and lacks the hemidesmosomal attachment of true JE.' },
              { id: 'gh-post3', question: 'Transseptal fibers of the gingival fiber apparatus:', options: ['Run within the free gingiva', 'Pass over the interdental alveolar crest between teeth', 'Connect gingiva to alveolar bone', 'Run circular around the tooth cervix'], correctIndex: 1, explanation: 'Transseptal fibers run horizontally from cementum of one tooth, over the interdental alveolar crest, to the cementum of the adjacent tooth. They are the most important fibers for maintaining interdental attachment and are often preserved even in periodontitis.' },
              { id: 'gh-post4', question: 'Oral gingival epithelium is characterized by:', options: ['Non-keratinization and high permeability', 'Keratinization with rete pegs', 'Simple columnar cells', 'Pseudostratified epithelium'], correctIndex: 1, explanation: 'Oral gingival epithelium is parakeratinized (or orthokeratinized) stratified squamous epithelium with rete pegs — it forms the outer surface of the attached and free gingiva.' },
              { id: 'gh-post5', question: 'The sulcular epithelium lacks:', options: ['Stratification', 'Rete pegs and keratinization', 'Nuclei', 'Desmosomes'], correctIndex: 1, explanation: 'Sulcular (crevicular) epithelium is non-keratinized and lacks rete pegs. This makes it highly permeable — it allows GCF and inflammatory cells to pass through bidirectionally.' },
            ],
            flashcards: [
              { front: 'Three gingival epithelial zones', back: 'Oral gingival (keratinized) → Sulcular (non-keratinized) → Junctional (non-keratinized, most permeable)' },
              { front: 'Normal sulcus depth', back: '0–3 mm' },
              { front: 'JE attachment to tooth', back: 'Hemidesmosomes + internal basal lamina' },
              { front: 'JE turnover rate', back: '4–6 days (rapid — immune surveillance)' },
              { front: 'GCF increases in', back: 'Gingivitis and periodontitis (diagnostic indicator)' },
              { front: 'Transseptal fibers', back: 'Pass over interdental crest between adjacent teeth — preserve interdental attachment' },
            ],
          },
          {
            slug: 'enamel-proteins',
            title: 'Enamel Matrix Proteins & Amelogenesis',
            shortDescription: 'Amelogenins, enamelins, ameloblastins, and the process of enamel formation.',
            difficulty: 'hard',
            estimatedMinutes: 30,
            yearTag: 'BDS2',
            highYield: false,
            learningObjectives: [
              'List the key enamel matrix proteins and their roles',
              'Describe the stages of amelogenesis (secretory and maturation)',
              'Explain how enamel differs from other mineralized tissues',
              'Understand the significance of enamel protein mutations in disease',
            ],
            notes: `<h2>Enamel Matrix Proteins & Amelogenesis</h2>
<h3>Unique Nature of Enamel</h3>
<p>Enamel is the hardest mineralized tissue in the body (~96% mineral by weight). Unlike dentin and bone, enamel is <strong>acellular, avascular, and has no nerves</strong>. It cannot be repaired by cellular mechanisms after formation — only surface remineralization is possible. The forming cells (ameloblasts) are lost after eruption.</p>
<h3>Enamel Matrix Proteins</h3>
<p>During secretory stage, ameloblasts secrete a protein-rich matrix:<br/>
1. <strong>Amelogenins</strong> (~90%): Hydrophobic proteins that control crystal growth and crystal spacing. Mutations cause amelogenesis imperfecta (X-linked).<br/>
2. <strong>Enamelins</strong> (~2%): Located at the crystal surface; involved in initiation and elongation of crystals.<br/>
3. <strong>Ameloblastins (Sheathlin)</strong>: Located at the rod sheath; involved in cell adhesion and rod–rod interface formation.<br/>
4. <strong>Tuftelins</strong>: Located at the DEJ; involved in crystal nucleation.</p>
<h3>Stages of Amelogenesis</h3>
<p><strong>Initiation and proliferation</strong>: Inner enamel epithelium differentiates into ameloblasts.<br/>
<strong>Secretory stage</strong>: Tall ameloblasts secrete enamel matrix proteins via Tomes' process → crystals form and elongate → enamel rods created.<br/>
<strong>Maturation stage</strong>: Enamel matrix proteins are removed by proteases (MMP-20, kallikrein-4) → mineral replaces protein → enamel reaches final mineral content. Ameloblasts become ruffle-ended then smooth-ended (alternating).<br/>
<strong>Post-maturation/protective stage</strong>: Reduced enamel epithelium protects enamel until eruption.</p>
<h3>Tomes' Process</h3>
<p>The secretory ameloblast has an apical projection (Tomes' process) responsible for creating the interrod enamel region. The head of Tomes' process creates the rod core; the adjacent aspect creates the interrod.</p>`,
            keyPoints: [
              'Enamel is 96% mineral (highest in body); acellular, avascular, nerveless',
              'Amelogenins (~90%) control crystal spacing; mutations → amelogenesis imperfecta (X-linked)',
              'Enamelins at crystal surface; Ameloblastins at rod sheath; Tuftelins at DEJ',
              'Secretory stage: Tomes\' process forms enamel rods',
              'Maturation stage: MMP-20 and kallikrein-4 remove proteins; mineral replaces them',
              'After eruption, ameloblasts are lost — enamel cannot undergo cellular repair',
            ],
            mnemonics: [
              '"AEAT" = Amelogenin (90%), Enamelin (DEJ-crystal), Ameloblastin (sheath), Tuftelin (DEJ nucleation)',
              '"Amelogenin mutations → Amelogenesis Imperfecta (AI)" — same first 2 letters',
            ],
            clinicalRelevance: 'Amelogenesis imperfecta (AI) results from mutations in amelogenin (AMELX gene, X-linked) and other matrix proteins — presenting as hypoplastic, hypomaturation, or hypocalcified enamel. Fluorosis disrupts ameloblast function during maturation, causing white spots or pitting. Understanding amelogenesis guides tooth whitening protocols and remineralization therapies.',
            vivaQuestions: [
              { q: 'What is the most abundant enamel matrix protein and what is its function?', a: 'Amelogenin constitutes ~90% of the enamel matrix proteins. It is a hydrophobic protein that controls crystal spacing and crystal growth during enamel formation. Mutations in the AMELX gene (X chromosome) cause X-linked amelogenesis imperfecta.' },
              { q: 'What happens during the maturation stage of amelogenesis?', a: 'During maturation, the enamel matrix proteins are enzymatically removed by proteases (MMP-20 and kallikrein-4). The protein is replaced by mineral, and the hydroxyapatite crystals grow larger and fuse. Ameloblasts alternate between ruffle-ended (active transport of calcium and phosphate) and smooth-ended phases. The enamel reaches its final ~96% mineral content.' },
            ],
            relatedTopics: ['Enamel Structure & Composition', 'Tooth Development', 'Amelogenesis Imperfecta'],
            preTestQuestions: [
              { id: 'ep-pre1', question: 'The most abundant enamel matrix protein is:', options: ['Enamelin', 'Ameloblastin', 'Amelogenin', 'Tuftelin'], correctIndex: 2, explanation: 'Amelogenin constitutes approximately 90% of the total enamel matrix proteins during the secretory stage of amelogenesis.' },
              { id: 'ep-pre2', question: 'Tomes\' process is a feature of:', options: ['Odontoblasts', 'Ameloblasts during secretory stage', 'Cementoblasts', 'Osteoblasts'], correctIndex: 1, explanation: 'Tomes\' process is the apical secretory process of ameloblasts during the secretory stage of amelogenesis. It is responsible for shaping the enamel rod and interrod enamel.' },
              { id: 'ep-pre3', question: 'Enamel cannot repair itself after eruption because:', options: ['It lacks calcium', 'Ameloblasts are lost after eruption', 'It is too hard', 'It has no blood supply'], correctIndex: 1, explanation: 'Ameloblasts, the cells that form enamel, are shed from the tooth surface after eruption (they form the reduced enamel epithelium and then are lost). Since enamel is acellular, it cannot undergo cellular repair — only surface remineralization by saliva is possible.' },
            ],
            postTestQuestions: [
              { id: 'ep-post1', question: 'During enamel maturation, proteins are removed by:', options: ['Ameloblasts directly', 'MMP-20 and Kallikrein-4 proteases', 'Acid dissolution', 'Fluoride activity'], correctIndex: 1, explanation: 'During the maturation stage, enamel matrix proteins are enzymatically cleaved and removed by two key proteases: MMP-20 (enamelysin) and kallikrein-4 (KLK4/serine protease).' },
              { id: 'ep-post2', question: 'Amelogenesis imperfecta (X-linked type) is caused by mutations in:', options: ['Enamelin gene', 'AMELX (amelogenin gene on X chromosome)', 'MMP-20 gene', 'DSPP gene'], correctIndex: 1, explanation: 'X-linked amelogenesis imperfecta is caused by mutations in the AMELX gene on the X chromosome, which encodes amelogenin. Males (hemizygous) are more severely affected than females.' },
              { id: 'ep-post3', question: 'Fluorosis primarily disrupts enamel formation during:', options: ['Initiation stage', 'Secretory stage only', 'Maturation stage', 'Post-eruption stage'], correctIndex: 2, explanation: 'Fluoride at high doses primarily disrupts the maturation stage of amelogenesis by inhibiting matrix metalloproteinase activity (MMP-20), impairing protein removal and normal mineral replacement — leading to subsurface porosity seen as white spots or pitting.' },
              { id: 'ep-post4', question: 'Tuftelins are located at:', options: ['Enamel surface', 'Rod sheath region', 'Crystal surface', 'Dento-enamel junction (DEJ)'], correctIndex: 3, explanation: 'Tuftelins are enamel matrix proteins located at the dento-enamel junction (DEJ), where they are thought to be involved in crystal nucleation at the start of enamel formation.' },
              { id: 'ep-post5', question: 'The reduced enamel epithelium functions to:', options: ['Continue enamel formation after crown completion', 'Protect the enamel surface until eruption', 'Form the junctional epithelium after eruption', 'Both B and C'], correctIndex: 3, explanation: 'The reduced enamel epithelium (REE) protects the mature enamel surface from resorption before eruption. As the tooth erupts, the REE fuses with the oral epithelium and forms the initial junctional epithelium (primary attachment epithelium).' },
            ],
            flashcards: [
              { front: 'Enamel mineral content', back: '~96% (highest of any mineralized tissue)' },
              { front: 'Most abundant enamel matrix protein', back: 'Amelogenin (~90%)' },
              { front: 'Amelogenin mutation causes', back: 'Amelogenesis imperfecta (X-linked; AMELX gene)' },
              { front: 'Maturation stage proteases', back: 'MMP-20 (enamelysin) and Kallikrein-4 (KLK4)' },
              { front: 'Tomes\' process role', back: 'Secretory ameloblast process that forms enamel rod and interrod' },
              { front: 'After eruption, enamel repair', back: 'NOT possible by cells (ameloblasts lost); only surface remineralization by saliva' },
            ],
          },
          {
            slug: 'pulp-morphology',
            title: 'Dental Pulp Morphology & Anatomy',
            shortDescription: 'Gross anatomy, zones, and cellular composition of the dental pulp.',
            difficulty: 'medium',
            estimatedMinutes: 20,
            yearTag: 'BDS2',
            highYield: true,
            learningObjectives: [
              'Describe the anatomical components of the pulp cavity',
              'List the zones of the dental pulp from pulp-dentin border to center',
              'Describe the cell types present in the dental pulp',
              'Understand the clinical significance of pulp anatomy in endodontics',
            ],
            notes: `<h2>Dental Pulp Morphology & Anatomy</h2>
<h3>Pulp Cavity Components</h3>
<p><strong>Pulp chamber</strong>: The portion in the crown. Contains pulp horns — projections into the cusp tips. Number of pulp horns = number of cusps.<br/>
<strong>Root canals</strong>: Extension of the pulp into the root(s). Converge at the root apex.<br/>
<strong>Apical foramen</strong>: Main opening at root tip. Average diameter: <strong>0.3–0.4 mm</strong>. <em>Accessory canals</em> (lateral canals): Branch off the main canal, especially in the apical third and furcation area.</p>
<h3>Zones of the Dental Pulp (from periphery to center)</h3>
<p>1. <strong>Odontoblastic layer</strong>: Outermost; tall columnar odontoblasts whose processes extend into dentinal tubules. Primary and secondary dentin-forming cells.<br/>
2. <strong>Cell-free zone (Zone of Weil)</strong>: Narrow zone devoid of cell bodies; rich in capillaries and unmyelinated nerves.<br/>
3. <strong>Cell-rich zone</strong>: Contains fibroblasts, undifferentiated mesenchymal cells, and defense cells (macrophages).<br/>
4. <strong>Pulp core</strong>: Central zone; contains large blood vessels, nerve trunks, fibroblasts, lymphocytes.</p>
<h3>Cell Types in the Pulp</h3>
<p><strong>Odontoblasts</strong>: Post-mitotic, highly differentiated; primary dentin-forming cells.<br/>
<strong>Fibroblasts</strong>: Most numerous cells; produce collagen (type I and III).<br/>
<strong>Undifferentiated mesenchymal cells</strong>: Stem cells; replace odontoblasts if destroyed.<br/>
<strong>Macrophages, lymphocytes, dendritic cells</strong>: Immune surveillance.<br/>
<strong>Mast cells</strong>: Important in inflammatory reactions.</p>
<h3>Innervation</h3>
<p>The pulp is richly innervated by A-delta (sharp, well-localized pain — dentinal hypersensitivity) and C-fibers (dull, aching, poorly localized pain — pulpitis). The A-delta fibers end in the cell-free zone / odontoblastic layer. All pulpal pain is conducted via the trigeminal nerve.</p>`,
            keyPoints: [
              'Pulp cavity: pulp chamber (crown) + root canal + apical foramen + accessory canals',
              'Pulp zones (outer to inner): Odontoblastic → Cell-free (Weil) → Cell-rich → Pulp core',
              'Odontoblasts are post-mitotic; if destroyed, replaced by undifferentiated mesenchymal cells',
              'Fibroblasts are the most numerous cells of the dental pulp',
              'A-delta fibers: sharp, localized pain (dentinal); C-fibers: dull, aching pain (pulpitis)',
              'All pulpal pain conducted via the trigeminal nerve (V)',
            ],
            mnemonics: [
              '"OCCP" = Odontoblastic, Cell-free (Weil), Cell-rich, Pulp core — zones from periphery to center',
              '"AC/DC" = A-delta (sharp, Cold response) / C-fibers (Dull aChe)',
            ],
            clinicalRelevance: 'Understanding pulp zone anatomy guides indirect and direct pulp capping procedures. The cell-free zone is where LA is most effective for pulpal anesthesia. Pulp horns project high into cusps — deep cavities risk exposure. Accessory canals in the furcation region explain why periodontal disease can cause pulp problems (endo-perio lesions). Root canal treatment (RCT) aims to remove all pulp tissue.',
            vivaQuestions: [
              { q: 'What are the zones of the dental pulp from periphery to center?', a: 'From the periphery (outer) to the center: 1) Odontoblastic layer — tall columnar cells whose processes form dentinal tubules; 2) Cell-free zone (Zone of Weil) — narrow acellular zone rich in capillaries and nerve plexus; 3) Cell-rich zone — contains fibroblasts and undifferentiated cells; 4) Pulp core — central zone with large vessels and nerve trunks.' },
              { q: 'What is the clinical significance of A-delta vs C-fibers in the pulp?', a: 'A-delta fibers are myelinated, found in the pulp-dentin border (cell-free zone), and mediate sharp, well-localized pain in response to thermal stimuli (cold) and dentinal stimulation — clinically, a sharp response that disappears indicates vitality. C-fibers are unmyelinated, in the pulp core, and mediate dull, aching, poorly localized pain — characteristic of irreversible pulpitis.' },
            ],
            relatedTopics: ['Pulp-Dentin Complex', 'Types of Dentin', 'Pulpitis & Periapical Lesions'],
            preTestQuestions: [
              { id: 'pm-pre1', question: 'The most numerous cell type in the dental pulp is:', options: ['Odontoblast', 'Macrophage', 'Fibroblast', 'Mast cell'], correctIndex: 2, explanation: 'Fibroblasts are the most numerous cells in the dental pulp. They produce type I and III collagen (the main structural proteins of the pulp stroma).' },
              { id: 'pm-pre2', question: 'A-delta fibers in the pulp are responsible for:', options: ['Dull, aching pain', 'Sharp, well-localized pain', 'Pressure sensation', 'Proprioception'], correctIndex: 1, explanation: 'A-delta (Aδ) fibers are myelinated fibers located at the pulp-dentin boundary. They mediate sharp, well-localized pain in response to cold or dentinal stimulation — the classic "sharp, fleeting" response in early caries/dentinal hypersensitivity.' },
              { id: 'pm-pre3', question: 'The zone of Weil (cell-free zone) in the pulp is located:', options: ['Between odontoblastic layer and cell-rich zone', 'In the center of the pulp', 'Immediately below the cementum', 'Outside the odontoblastic layer'], correctIndex: 0, explanation: 'The zone of Weil (cell-free zone) is the narrow acellular zone located between the odontoblastic layer (periphery) and the cell-rich zone. Despite its name, it contains numerous capillaries and unmyelinated nerve fibers.' },
            ],
            postTestQuestions: [
              { id: 'pm-post1', question: 'If odontoblasts are destroyed by caries or trauma, they are replaced by:', options: ['Fibroblasts that redifferentiate', 'Undifferentiated mesenchymal cells', 'Macrophages', 'Cementoblasts'], correctIndex: 1, explanation: 'Odontoblasts are terminally differentiated, post-mitotic cells. If they are destroyed, they can be replaced by undifferentiated mesenchymal cells (stem cells of the pulp) that differentiate into odontoblast-like cells to form reparative dentin.' },
              { id: 'pm-post2', question: 'Accessory (lateral) canals are most commonly found in:', options: ['Middle third of the root', 'Cervical third of the root', 'Apical third and furcation area', 'Crown portion only'], correctIndex: 2, explanation: 'Accessory canals occur most commonly in the apical third of the root and in the furcation area. They can be conduits for endo-perio communication (e.g., periodontal disease causing pulp necrosis or vice versa).' },
              { id: 'pm-post3', question: 'Pulp horns are clinically significant because:', options: ['They contain accessory canals', 'They project into cusps — deep cavities risk pulp exposure', 'They are the site of C-fiber terminals', 'They resist caries best'], correctIndex: 1, explanation: 'Pulp horns are extensions of the pulp chamber into the cusps. In young teeth, the pulp horns are large and project high into the cusps. Deep cavity preparations — especially beneath cusps — risk mechanical pulp exposure if pulp horn anatomy is not considered.' },
              { id: 'pm-post4', question: 'Dull, aching, poorly localized pulpal pain is carried by:', options: ['A-delta fibers', 'A-beta fibers', 'C-fibers', 'A-gamma fibers'], correctIndex: 2, explanation: 'C-fibers are unmyelinated fibers located centrally in the pulp. They mediate dull, aching, burning, poorly localized pain — characteristic of inflammation/irreversible pulpitis. C-fiber pain is often difficult to localize to a specific tooth.' },
              { id: 'pm-post5', question: 'The apical foramen average diameter is:', options: ['0.1–0.2 mm', '0.3–0.4 mm', '0.6–0.8 mm', '1.0–1.2 mm'], correctIndex: 1, explanation: 'The apical foramen has an average diameter of 0.3–0.4 mm. This is clinically important for root canal treatment — the master apical file size and working length determination.' },
            ],
            flashcards: [
              { front: 'Pulp zones (outer to inner)', back: 'Odontoblastic → Cell-free (Weil) → Cell-rich → Pulp core' },
              { front: 'Most numerous pulp cell', back: 'Fibroblast' },
              { front: 'A-delta fibers mediate', back: 'Sharp, well-localized pain (cold/dentinal stimulation)' },
              { front: 'C-fibers mediate', back: 'Dull, aching, poorly localized pain (irreversible pulpitis)' },
              { front: 'Apical foramen diameter', back: '0.3–0.4 mm' },
              { front: 'If odontoblasts die, replaced by', back: 'Undifferentiated mesenchymal cells → odontoblast-like cells → reparative dentin' },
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
      },
      {
        id: 'op-u2',
        title: 'Reactive & Mucosal Pathology',
        topics: [
          {
            slug: 'reactive-lesions',
            title: 'Reactive Lesions of the Oral Cavity',
            shortDescription: 'Pyogenic granuloma, peripheral giant cell granuloma, epulis fissuratum, and fibroma.',
            difficulty: 'medium',
            estimatedMinutes: 30,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'Define and classify reactive lesions of the oral cavity',
              'Describe the histology of pyogenic granuloma and peripheral giant cell granuloma',
              'Distinguish fibrous epulis from epulis fissuratum',
              'Identify the clinical features of each reactive lesion',
            ],
            notes: `<h2>Reactive Lesions of the Oral Cavity</h2>
<p>Reactive lesions develop in response to local irritation, trauma, or chronic inflammation. They are not true neoplasms — they regress or resolve when the causative factor is removed.</p>
<h3>Pyogenic Granuloma</h3>
<p><strong>Definition</strong>: A reactive inflammatory hyperplasia (not a true granuloma; no pus). Name is a misnomer.<br/>
<strong>Histology</strong>: Lobular proliferation of immature granulation tissue with numerous endothelial-lined vascular channels, acute and chronic inflammatory cells, fibrin surface. Lobular capillary hemangioma pattern.<br/>
<strong>Clinical</strong>: Bright red/bleeding soft mass on the gingiva (most common), lips, or tongue. Pedunculated or sessile. Hormonal influence — common in pregnancy ("pregnancy epulis" / "pregnancy tumor"). Bleeds easily on touch.<br/>
<strong>Treatment</strong>: Surgical excision + remove irritant. Recurs in ~16% if irritant persists. In pregnancy: defer until postpartum if possible.</p>
<h3>Peripheral Giant Cell Granuloma (PGCG)</h3>
<p><strong>Definition</strong>: Reactive lesion containing multinucleated giant cells (osteoclast-like). Occurs only on gingiva and alveolar ridge (extraosseous).<br/>
<strong>Histology</strong>: Numerous multinucleated giant cells in a cellular vascular stroma; areas of hemorrhage; hemosiderin deposits; often shows "cupping resorption" of underlying alveolar bone.<br/>
<strong>Clinical</strong>: Dark red/purple (more vascular than pyogenic granuloma). Tends to be more firm. Rarely bleeds as easily. Occurs anterior to the molars. More common in females.<br/>
<strong>Treatment</strong>: Excision to underlying bone; curettage of alveolar bone if erosion occurs.</p>
<h3>Peripheral Ossifying Fibroma (POF)</h3>
<p>Gingival reactive lesion with calcification/bone formation within a fibrous stroma. Not a fibrous dysplasia. Exclusively on gingiva. Recurrence rate: ~20%.</p>
<h3>Fibrous Epulis (Focal Fibrous Hyperplasia)</h3>
<p>Most common reactive gingival lesion. Firm, pink, sessile mass of dense fibrous tissue. Due to chronic irritation (calculus, rough restoration). Histology: dense fibrous connective tissue with sparse chronic inflammation.</p>
<h3>Epulis Fissuratum (Denture Epulis)</h3>
<p>Caused by ill-fitting denture flanges. Folds of hyperplastic fibrous tissue at denture border. Histology: dense fibrous tissue with surface pseudoepitheliomatous hyperplasia and clefts corresponding to denture flange. Treatment: adjust denture first, then excise tissue.</p>`,
            keyPoints: [
              'Pyogenic granuloma: reactive, bleeds easily, common in pregnancy, lobular capillary hemangioma histology',
              'PGCG: multinucleated giant cells, dark red/purple, only on gingiva/alveolar ridge, causes cup-shaped bone resorption',
              'Peripheral ossifying fibroma: calcified foci in stroma; exclusively gingival; 20% recurrence',
              'Fibrous epulis: most common reactive gingival lesion; firm, pink, sessile; dense fibrous tissue',
              'Epulis fissuratum: caused by ill-fitting denture; folds of fibrous tissue; treat denture first',
            ],
            mnemonics: [
              '"PGP": Pyogenic Granuloma in Pregnancy (hormonal trigger)',
              '"Giant Cell = Giant Purple lesion" — PGCG is darker, firmer, can erode bone',
            ],
            clinicalRelevance: 'Reactive lesions are the most common soft-tissue tumors excised in dental clinics. All should be submitted for histopathology. Pyogenic granuloma in pregnancy usually regresses postpartum. PGCG may erode the underlying alveolar bone (visible as "cupping" on radiographs). Epulis fissuratum can mask early oral cancer if neglected — always submit for biopsy.',
            vivaQuestions: [
              { q: 'What is a pyogenic granuloma and why is the name a misnomer?', a: 'Pyogenic granuloma is a reactive inflammatory hyperplasia of the oral mucosa, usually the gingiva, showing lobular capillary hemangioma histology. The name is a misnomer because: (1) it does not produce pus (not pyogenic), and (2) it is not a true granuloma (no granulomatous inflammation/epithelioid macrophages). It is caused by local irritation and is common during pregnancy (hormonal influence).' },
              { q: 'What distinguishes PGCG from pyogenic granuloma clinically and histologically?', a: 'Clinically: PGCG is darker red/purple (vs bright red), firmer, occurs only on gingiva/alveolar ridge (never elsewhere in mucosa), and may cause cup-shaped resorption of underlying alveolar bone on radiograph. Histologically: PGCG shows numerous osteoclast-like multinucleated giant cells in a vascular stroma with hemosiderin deposits — whereas pyogenic granuloma shows a lobular proliferation of capillaries with inflammatory cells.' },
            ],
            relatedTopics: ['Periodontal Disease', 'Oral Cancer & OSCC', 'Bone Pathology'],
            preTestQuestions: [
              { id: 'rl-pre1', question: 'The most common reactive gingival lesion is:', options: ['Pyogenic granuloma', 'Peripheral giant cell granuloma', 'Fibrous epulis (focal fibrous hyperplasia)', 'Peripheral ossifying fibroma'], correctIndex: 2, explanation: 'Fibrous epulis (focal fibrous hyperplasia) is the most common reactive lesion found on the gingiva. It presents as a firm, pink, sessile mass due to chronic irritation.' },
              { id: 'rl-pre2', question: 'Pyogenic granuloma is particularly common during:', options: ['Childhood', 'Puberty in males', 'Pregnancy', 'Menopause'], correctIndex: 2, explanation: 'Pyogenic granuloma occurs with increased frequency and size during pregnancy due to hormonal (estrogen/progesterone) effects on vascular proliferation and inflammatory response — hence called "pregnancy epulis" or "pregnancy tumor."' },
              { id: 'rl-pre3', question: 'Peripheral giant cell granuloma (PGCG) is characterized histologically by:', options: ['Lobular capillary proliferation', 'Multinucleated giant cells in a vascular stroma', 'Dense fibrous tissue with calcifications', 'Pseudoepitheliomatous hyperplasia'], correctIndex: 1, explanation: 'PGCG is characterized histologically by numerous multinucleated osteoclast-like giant cells within a cellular, vascular stroma, often with hemorrhagic areas and hemosiderin deposits.' },
            ],
            postTestQuestions: [
              { id: 'rl-post1', question: 'Epulis fissuratum is caused by:', options: ['Pyogenic infection', 'Ill-fitting denture flanges', 'Vitamin C deficiency', 'Hormonal changes'], correctIndex: 1, explanation: 'Epulis fissuratum (denture epulis) is caused by chronic trauma from ill-fitting denture flanges. It presents as folds of hyperplastic fibrous tissue in the vestibular fold at the denture border.' },
              { id: 'rl-post2', question: 'The radiograph in a patient with PGCG may show:', options: ['No bony changes', 'Cup-shaped resorption of underlying alveolar bone', 'Generalized osteoporosis', 'Root resorption'], correctIndex: 1, explanation: 'PGCG can erode the underlying alveolar bone, producing a characteristic "cup-shaped" or "saucerization" pattern of bone resorption visible on radiographs — this distinguishes it from purely soft-tissue reactive lesions.' },
              { id: 'rl-post3', question: 'Peripheral ossifying fibroma (POF) differs from fibrous epulis by:', options: ['Containing calcifications/bone within fibrous stroma', 'Being softer', 'Occurring on the tongue', 'Having multinucleated giant cells'], correctIndex: 0, explanation: 'POF contains mineralized material (bone, cementum-like material, or dystrophic calcification) within its fibrous stroma — this distinguishes it from a fibrous epulis (focal fibrous hyperplasia), which contains only dense fibrous tissue without mineralization.' },
              { id: 'rl-post4', question: 'The histology of pyogenic granuloma shows:', options: ['Multinucleated giant cells', 'Lobular capillary hemangioma pattern with inflammatory cells', 'Dense fibrous tissue with bone', 'Stratified squamous epithelium only'], correctIndex: 1, explanation: 'Pyogenic granuloma histology shows a lobular proliferation of granulation tissue with numerous endothelial-lined vascular channels, fibrin on the surface, and mixed acute/chronic inflammatory cells — often described as a "lobular capillary hemangioma."' },
              { id: 'rl-post5', question: 'All excised reactive lesions should be:', options: ['Discarded — they are benign', 'Sent for histopathological examination', 'Cultured for bacteria', 'Fixed in ethanol'], correctIndex: 1, explanation: 'All excised reactive lesions should be submitted for histopathological examination. While most are benign reactive lesions, they can occasionally harbor dysplasia or malignancy — particularly in high-risk areas or in patients with other risk factors.' },
            ],
            flashcards: [
              { front: 'Pyogenic granuloma histology', back: 'Lobular capillary hemangioma — immature granulation tissue, vascular channels, inflammatory cells' },
              { front: 'Pyogenic granuloma in pregnancy', back: 'Common due to estrogen/progesterone — called "pregnancy tumor" or "pregnancy epulis"' },
              { front: 'PGCG key histologic feature', back: 'Multinucleated giant cells (osteoclast-like) in vascular stroma' },
              { front: 'PGCG can cause', back: 'Cup-shaped resorption of underlying alveolar bone' },
              { front: 'Most common reactive gingival lesion', back: 'Fibrous epulis (focal fibrous hyperplasia)' },
              { front: 'Epulis fissuratum cause', back: 'Ill-fitting denture flange — chronic trauma' },
            ],
          },
          {
            slug: 'salivary-gland-pathology',
            title: 'Salivary Gland Pathology',
            shortDescription: 'Mucocele, ranula, sialadenitis, Sjogren syndrome, and salivary gland tumors.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'Distinguish mucocele (extravasation vs retention) and ranula',
              'Describe the features of Sjogren syndrome',
              'Classify and describe common salivary gland tumors',
              'Understand the clinical and histologic features of sialadenitis',
            ],
            notes: `<h2>Salivary Gland Pathology</h2>
<h3>Mucocele</h3>
<p><strong>Extravasation mucocele</strong>: Most common (>90%). Due to trauma/rupture of minor salivary gland duct → mucin pools in connective tissue. No epithelial lining. Lower lip is the most common site. Histology: mucin surrounded by granulation tissue and macrophages. Fluctuant blue/translucent swelling.</p>
<p><strong>Retention mucocele (mucous retention cyst)</strong>: True cyst lined by epithelium. Due to duct obstruction by stone (sialolith) or scar. Less common.</p>
<h3>Ranula</h3>
<p>Large mucocele of the floor of the mouth arising from the sublingual gland or its duct. "Plunging ranula": extends through mylohyoid into neck. Appears as a bluish, dome-shaped swelling. Treatment: marsupialization or total excision with sublingual gland removal.</p>
<h3>Sialadenitis</h3>
<p><strong>Bacterial sialadenitis</strong>: Ascending infection (Staphylococcus aureus most common). Swollen, tender gland; pus from duct orifice. Common in dehydrated/post-op patients (parotid most affected).<br/>
<strong>Viral sialadenitis (Mumps)</strong>: Paramyxovirus; affects parotid bilaterally. Predisposes to orchitis (males), oophoritis, pancreatitis.</p>
<h3>Sjogren Syndrome (SS)</h3>
<p>Autoimmune exocrinopathy: chronic lymphocytic infiltration and destruction of salivary and lacrimal glands.<br/>
<strong>Primary SS</strong>: keratoconjunctivitis sicca + xerostomia alone.<br/>
<strong>Secondary SS</strong>: with another autoimmune disease (RA most common; also SLE, scleroderma).<br/>
<strong>Antibodies</strong>: Anti-SS-A (Ro) and Anti-SS-B (La) — most specific.<br/>
<strong>Histology</strong>: Lymphocytic infiltration + acinar destruction. Epimyoepithelial islands (hyperplastic ductal epithelium surrounded by lymphocytes) on biopsy of minor salivary glands.<br/>
<strong>Schirmer's test</strong>: Measures lacrimal gland output; &lt; 5 mm/5 min = positive.<br/>
Risk: 40x increased risk of <strong>MALT lymphoma</strong>.</p>
<h3>Salivary Gland Tumors</h3>
<p><strong>Pleomorphic Adenoma (PA)</strong>: Most common salivary gland tumor (65%). Parotid most common site. Benign. Histology: epithelial component + chondromyxoid stroma (biphasic). Treatment: excision with cuff of normal tissue. Risk of malignant transformation (carcinoma ex-pleomorphic adenoma) if neglected.<br/>
<strong>Warthin Tumor (Adenolymphoma)</strong>: Second most common. Exclusively in parotid. Bilateral in 10%. Smokers' tumor (associated with smoking). Histology: double layer of oncocytic epithelium (palisaded) over dense lymphoid stroma with germinal centers.<br/>
<strong>Mucoepidermoid Carcinoma</strong>: Most common malignant salivary tumor overall; most common malignant tumor in children. Contains mucous, epidermoid, and intermediate cells.<br/>
<strong>Adenoid Cystic Carcinoma (ACC)</strong>: Slow-growing but aggressive; perineural invasion is hallmark; cribriform pattern (Swiss-cheese). High late recurrence rate.</p>`,
            keyPoints: [
              'Mucocele: extravasation (no lining) most common; lower lip; due to trauma',
              'Ranula: mucocele of floor of mouth from sublingual gland; "plunging" into neck',
              'Sjogren syndrome: anti-SS-A (Ro) + anti-SS-B (La); 40x MALT lymphoma risk',
              'Pleomorphic adenoma: most common salivary tumor; biphasic (epithelial + chondromyxoid stroma)',
              'Warthin tumor: parotid only; bilateral 10%; smokers; oncocytic epithelium + lymphoid stroma',
              'Most common malignant salivary tumor: mucoepidermoid carcinoma',
              'Adenoid cystic carcinoma: perineural invasion; cribriform "Swiss-cheese" pattern',
            ],
            mnemonics: [
              '"PP WM" = Pleomorphic (Parotid, most common), Warthin\'s (Parotid only, bilateral, smokers), Mucoepidermoid (malignant), Adenoid cystic (perineural)',
              '"Sjogren = Dry eyes + Dry mouth" — keratoconjunctivitis sicca + xerostomia',
            ],
            clinicalRelevance: 'Xerostomia (dry mouth) in Sjogren syndrome leads to rampant cervical caries and oral candidiasis — dental management is critical. Parotid swelling in a smoker suggests Warthin tumor. Slow-growing parotid mass in an elderly patient — pleomorphic adenoma vs carcinoma ex-PA. Any salivary gland tumor with facial nerve palsy = malignant (parotid) until proven otherwise. Perineural spread in ACC explains why tumors recur at surgical margins.',
            vivaQuestions: [
              { q: 'How do you differentiate a mucocele from a ranula?', a: 'A mucocele is a pooling of mucin from minor salivary gland duct rupture, most commonly on the lower lip. A ranula is a large mucocele specifically of the floor of the mouth arising from the sublingual gland. A plunging ranula extends through the mylohyoid muscle into the neck. Both are most commonly extravasation type (no epithelial lining).' },
              { q: 'What are the key antibodies in Sjogren syndrome and its main complication?', a: 'Key antibodies: Anti-SS-A (Ro) and Anti-SS-B (La). SS-B (La) is most specific for primary SS. The main serious complication is a 40-fold increased risk of developing MALT (mucosa-associated lymphoid tissue) B-cell lymphoma of the salivary glands.' },
            ],
            relatedTopics: ['Oral Cancer & OSCC', 'Oral White Lesions', 'Immune-mediated Diseases'],
            preTestQuestions: [
              { id: 'sgp-pre1', question: 'The most common salivary gland tumor is:', options: ['Warthin tumor', 'Mucoepidermoid carcinoma', 'Pleomorphic adenoma', 'Adenoid cystic carcinoma'], correctIndex: 2, explanation: 'Pleomorphic adenoma is the most common salivary gland tumor, accounting for ~65% of all salivary gland tumors. It most commonly occurs in the parotid gland.' },
              { id: 'sgp-pre2', question: 'The most common type of mucocele is:', options: ['Retention mucocele (true cyst)', 'Extravasation mucocele (no lining)', 'Sialolith-induced cyst', 'Duct papilloma'], correctIndex: 1, explanation: 'Extravasation mucocele (>90% of cases) results from traumatic rupture of a minor salivary gland duct, spilling mucin into connective tissue without an epithelial lining. The lower lip is the most common site.' },
              { id: 'sgp-pre3', question: 'Sjogren syndrome is characterized by:', options: ['Bacterial infection of parotid', 'Autoimmune destruction of salivary and lacrimal glands', 'Sialolith formation', 'Viral sialadenitis'], correctIndex: 1, explanation: 'Sjogren syndrome is an autoimmune exocrinopathy with chronic lymphocytic infiltration and destruction of salivary glands (causing xerostomia) and lacrimal glands (causing keratoconjunctivitis sicca/dry eyes).' },
            ],
            postTestQuestions: [
              { id: 'sgp-post1', question: 'Adenoid cystic carcinoma is characterized by:', options: ['High cure rate', 'Perineural invasion and late recurrence', 'Exclusive parotid location', 'Lymphocytic infiltration'], correctIndex: 1, explanation: 'Adenoid cystic carcinoma has a tendency for perineural invasion (explaining post-surgical facial nerve palsy risk) and late recurrence (often 10–20 years post-surgery). The cribriform "Swiss-cheese" pattern is its histologic hallmark.' },
              { id: 'sgp-post2', question: 'Warthin tumor (adenolymphoma) is associated with:', options: ['Alcohol consumption', 'Smoking', 'HPV infection', 'Sjogren syndrome'], correctIndex: 1, explanation: 'Warthin tumor has a strong association with cigarette smoking. It occurs exclusively in the parotid gland, and is bilateral in ~10% of cases.' },
              { id: 'sgp-post3', question: 'The most common malignant salivary gland tumor is:', options: ['Adenoid cystic carcinoma', 'Acinic cell carcinoma', 'Mucoepidermoid carcinoma', 'Carcinoma ex-pleomorphic adenoma'], correctIndex: 2, explanation: 'Mucoepidermoid carcinoma is the most common malignant salivary gland tumor overall. It is also the most common malignant salivary gland tumor in children. It contains mucous, epidermoid, and intermediate cells.' },
              { id: 'sgp-post4', question: 'Anti-SS-A (Ro) and Anti-SS-B (La) antibodies are specific for:', options: ['Rheumatoid arthritis', 'Sjogren syndrome', 'Systemic lupus erythematosus only', 'Pemphigus vulgaris'], correctIndex: 1, explanation: 'Anti-SS-A (Ro) and Anti-SS-B (La) are characteristic antibodies for Sjogren syndrome. Anti-SS-B is most specific for primary SS. Anti-SS-A can also be found in SLE.' },
              { id: 'sgp-post5', question: 'In Sjogren syndrome, the minor salivary gland biopsy shows:', options: ['Granulomas with giant cells', 'Epimyoepithelial islands with lymphocytic infiltration', 'Dense fibrous replacement', 'Mucinous transformation'], correctIndex: 1, explanation: 'Minor salivary gland biopsy in Sjogren syndrome shows lymphocytic infiltration (foci of 50+ lymphocytes) with acinar destruction and epimyoepithelial islands — hyperplastic ductal epithelium surrounded by lymphocytes. A focus score of ≥1 foci/4 mm² confirms the diagnosis.' },
            ],
            flashcards: [
              { front: 'Mucocele most common type', back: 'Extravasation (no lining, >90%) — lower lip — due to trauma' },
              { front: 'Ranula', back: 'Large mucocele of floor of mouth from sublingual gland; plunging = extends into neck' },
              { front: 'Sjogren antibodies', back: 'Anti-SS-A (Ro) + Anti-SS-B (La); SS-B most specific' },
              { front: 'Sjogren complication', back: '40x increased risk of MALT B-cell lymphoma' },
              { front: 'Most common salivary tumor', back: 'Pleomorphic adenoma (65%) — parotid most common site' },
              { front: 'Most common malignant salivary tumor', back: 'Mucoepidermoid carcinoma' },
              { front: 'Adenoid cystic carcinoma hallmark', back: 'Perineural invasion + cribriform "Swiss-cheese" pattern' },
            ],
          },
          {
            slug: 'potentially-malignant-disorders',
            title: 'Oral Potentially Malignant Disorders (PMDs)',
            shortDescription: 'Leukoplakia, erythroplakia, submucous fibrosis, and dysplasia grading.',
            difficulty: 'hard',
            estimatedMinutes: 40,
            yearTag: 'BDS3',
            highYield: true,
            learningObjectives: [
              'Define potentially malignant disorders (PMDs) and list key examples',
              'Classify and grade oral epithelial dysplasia',
              'Distinguish homogeneous from non-homogeneous leukoplakia',
              'Understand the malignant transformation rates of key PMDs',
            ],
            notes: `<h2>Oral Potentially Malignant Disorders (PMDs)</h2>
<h3>Definition</h3>
<p>PMDs (WHO 2005; previously termed "precancerous lesions/conditions") are oral mucosal abnormalities associated with an increased risk of oral cancer. They carry a risk of malignant transformation but are not inevitably premalignant.</p>
<h3>Leukoplakia</h3>
<p><strong>Definition</strong>: A predominantly white patch that cannot be wiped off and cannot be classified as any other definable lesion. A clinical diagnosis of exclusion.<br/>
<strong>Types</strong>:<br/>
<em>Homogeneous leukoplakia</em>: Uniformly white, flat, thin patch. Lower malignant transformation (MT) rate (~1–3%).<br/>
<em>Non-homogeneous leukoplakia</em>: Nodular (speckled), verrucous, or erythroleukoplakia. Higher MT rate (~15–20%).<br/>
<em>Proliferative Verrucous Leukoplakia (PVL)</em>: Multifocal, progressive, high MT rate (60–70%). Strongly associated with HPV.<br/>
<strong>Risk factors</strong>: Tobacco (smoke > smokeless), alcohol, areca nut, HPV, sanguinaria.<br/>
<strong>Histology</strong>: Epithelial dysplasia (mild, moderate, severe) or carcinoma in situ. Key changes: nuclear hyperchromatism, loss of polarity, individual cell keratinization, drop-shaped rete ridges, increased N:C ratio.</p>
<h3>Erythroplakia</h3>
<p><strong>Definition</strong>: Red velvety patch that cannot be attributed to any other cause.<br/>
<strong>Significance</strong>: Highest malignant potential of all PMDs — 91% show severe dysplasia, carcinoma in situ, or invasive SCC on biopsy. Always biopsy.<br/>
<strong>Site</strong>: Floor of mouth, ventral tongue, soft palate (HPV-associated sites).</p>
<h3>Oral Submucous Fibrosis (OSMF)</h3>
<p><strong>Cause</strong>: Areca nut (betel nut) chewing. Arecoline → juxtaepithelial fibrosis.<br/>
<strong>Features</strong>: Burning sensation, progressive trismus (limited mouth opening), blanching of mucosa, fibrous bands in buccal mucosa and palate.<br/>
<strong>Histology</strong>: Subepithelial hyalinized collagen (juxtaepithelial fibrosis) + atrophic epithelium with variable dysplasia.<br/>
<strong>MT rate</strong>: 7–13% overall. Classified as PMD by WHO.</p>
<h3>Oral Epithelial Dysplasia Grading</h3>
<p><strong>Mild dysplasia</strong>: Changes in lower 1/3 of epithelium.<br/>
<strong>Moderate dysplasia</strong>: Changes in lower 2/3 of epithelium.<br/>
<strong>Severe dysplasia</strong>: Changes involving > 2/3 of epithelium (approaching carcinoma in situ).<br/>
<strong>Carcinoma in situ</strong>: Full-thickness dysplastic changes without basement membrane invasion.</p>`,
            keyPoints: [
              'PMD = potentially malignant (not inevitably premalignant)',
              'Leukoplakia: white patch by exclusion; non-homogeneous type has higher MT rate',
              'Erythroplakia: highest MT rate (91% show severe dysplasia/CIS/SCC) — always biopsy',
              'OSMF: caused by areca nut (arecoline); juxtaepithelial fibrosis; trismus; MT rate 7–13%',
              'Dysplasia graded by thirds: mild (lower 1/3), moderate (2/3), severe (>2/3)',
              'PVL: multifocal verrucous leukoplakia; 60–70% MT rate; HPV-associated',
            ],
            mnemonics: [
              '"Erythroplakia is Evil" — highest malignant transformation rate of all PMDs',
              '"OSMF = Oral Stiffness from Mutagen (areca nut) Fibrosis"',
              '"Dysplasia thirds: 1,2,3 = mild, moderate, severe"',
            ],
            clinicalRelevance: 'Erythroplakia and non-homogeneous leukoplakia mandate immediate biopsy. OSMF patients should be screened for OSCC at every visit — limited mouth opening hinders examination. Tobacco cessation is the most important intervention. In India, the high prevalence of OSMF from gutkha/pan masala use makes this a public health priority for dental awareness.',
            vivaQuestions: [
              { q: 'What is erythroplakia and why is it clinically significant?', a: 'Erythroplakia is a bright red, velvety mucosal patch that cannot be attributed to any specific cause — it is a diagnosis of exclusion like leukoplakia. It is clinically significant because up to 91% of erythroplakia lesions show severe dysplasia, carcinoma in situ, or invasive SCC on histology — the highest malignant transformation potential of all PMDs. All erythroplakic lesions must be biopsied.' },
              { q: 'How is oral epithelial dysplasia graded?', a: 'Oral epithelial dysplasia is graded by the extent of dysplastic changes within the epithelial thickness: Mild dysplasia = lower 1/3; Moderate dysplasia = lower 2/3; Severe dysplasia = more than 2/3 of epithelium. Carcinoma in situ = full-thickness dysplastic changes with intact basement membrane. Key architectural changes include: drop-shaped rete ridges, loss of polarity, nuclear hyperchromatism, individual cell keratinization, increased mitoses.' },
            ],
            relatedTopics: ['Oral Cancer & OSCC', 'Oral White Lesions', 'Reactive Lesions'],
            preTestQuestions: [
              { id: 'pmd-pre1', question: 'Erythroplakia is significant because:', options: ['It is always benign', 'It has the highest malignant transformation rate of all PMDs', 'It is caused by candida only', 'It cannot be biopsied'], correctIndex: 1, explanation: 'Erythroplakia has the highest malignant potential of all oral potentially malignant disorders — approximately 91% show severe dysplasia, carcinoma in situ, or invasive squamous cell carcinoma on biopsy.' },
              { id: 'pmd-pre2', question: 'Oral submucous fibrosis is primarily associated with:', options: ['Smoking cigarettes', 'Areca nut (betel nut) chewing', 'Alcohol consumption', 'HPV infection'], correctIndex: 1, explanation: 'OSMF is strongly associated with areca nut (betel nut) chewing. Arecoline in areca nut stimulates fibroblast activity and collagen formation, causing juxtaepithelial fibrosis in the oral submucosa.' },
              { id: 'pmd-pre3', question: 'Moderate oral epithelial dysplasia involves:', options: ['Lower 1/3 of epithelium', 'Lower 2/3 of epithelium', 'Full thickness', 'Upper 1/3 of epithelium only'], correctIndex: 1, explanation: 'Moderate oral epithelial dysplasia involves the lower 2/3 of the epithelial thickness with dysplastic features. Mild dysplasia = lower 1/3; Severe = more than 2/3.' },
            ],
            postTestQuestions: [
              { id: 'pmd-post1', question: 'Homogeneous leukoplakia has a malignant transformation rate of approximately:', options: ['<5% (1–3%)', '15–20%', '30–40%', '60–70%'], correctIndex: 0, explanation: 'Homogeneous (uniformly white, flat) leukoplakia has a relatively low malignant transformation rate of approximately 1–3%. Non-homogeneous types have higher rates (15–20%), and proliferative verrucous leukoplakia (PVL) has the highest (60–70%).' },
              { id: 'pmd-post2', question: 'The histological hallmark of OSMF is:', options: ['Dense lymphocytic infiltration', 'Juxtaepithelial hyalinized collagen (subepithelial fibrosis)', 'Multinucleated giant cells', 'Pseudoepitheliomatous hyperplasia'], correctIndex: 1, explanation: 'OSMF is characterized by juxtaepithelial (subepithelial) hyalinized fibrous tissue — dense collagen deposits just beneath a thin (atrophic) epithelium. This fibrosis causes the characteristic blanching and trismus.' },
              { id: 'pmd-post3', question: 'Proliferative verrucous leukoplakia (PVL) is associated with:', options: ['Nicotine alone', 'HPV infection and high malignant transformation (60–70%)', 'Candida primarily', 'Submucous fibrosis'], correctIndex: 1, explanation: 'PVL is a distinct, aggressive form of leukoplakia that is multifocal, progressive, and strongly associated with HPV. It has a very high malignant transformation rate of 60–70% over time.' },
              { id: 'pmd-post4', question: 'Carcinoma in situ differs from severe dysplasia by:', options: ['Basement membrane invasion', 'Full-thickness dysplastic changes with intact basement membrane', 'The presence of mitoses', 'The type of cells involved'], correctIndex: 1, explanation: 'Carcinoma in situ shows full-thickness dysplastic changes throughout the epithelium — the cells look malignant — but the basement membrane is intact with no invasion into connective tissue. When invasion occurs, it becomes invasive squamous cell carcinoma.' },
              { id: 'pmd-post5', question: 'Non-homogeneous leukoplakia has a higher MT rate than homogeneous because:', options: ['It is larger', 'It is associated with more severe underlying dysplasia', 'It occurs in younger patients', 'It is caused by different organisms'], correctIndex: 1, explanation: 'Non-homogeneous leukoplakia (speckled, nodular, erythroleukoplakia, verrucous) is associated with higher grades of epithelial dysplasia and therefore a higher malignant transformation rate (~15–20% vs 1–3% for homogeneous).' },
            ],
            flashcards: [
              { front: 'PMD with highest MT rate', back: 'Erythroplakia (~91% show severe dysplasia/CIS/SCC)' },
              { front: 'OSMF cause', back: 'Areca nut chewing (arecoline stimulates fibrosis)' },
              { front: 'OSMF histology hallmark', back: 'Juxtaepithelial hyalinized collagen (subepithelial fibrosis)' },
              { front: 'Mild dysplasia', back: 'Lower 1/3 of epithelium' },
              { front: 'Carcinoma in situ vs invasive', back: 'CIS: full-thickness dysplasia, intact BM. Invasive: BM breached' },
              { front: 'PVL MT rate', back: '60–70%; multifocal, HPV-associated' },
            ],
          },
          {
            slug: 'bone-pathology',
            title: 'Bone Pathology of the Jaws',
            shortDescription: 'Fibrous dysplasia, Paget\'s disease, cherubism, and giant cell lesions of bone.',
            difficulty: 'hard',
            estimatedMinutes: 35,
            yearTag: 'BDS3',
            highYield: false,
            learningObjectives: [
              'Describe the radiographic and histologic features of fibrous dysplasia',
              'Explain the features and complications of Paget\'s disease of bone',
              'Describe cherubism and its inheritance pattern',
              'Differentiate central giant cell granuloma from giant cell tumor',
            ],
            notes: `<h2>Bone Pathology of the Jaws</h2>
<h3>Fibrous Dysplasia (FD)</h3>
<p>A benign developmental (non-neoplastic) condition where normal bone is replaced by fibrous connective tissue containing islands of woven (immature) bone trabeculae.<br/>
<strong>Cause</strong>: Post-zygotic mutation of the GNAS gene (encodes Gs-alpha protein).<br/>
<strong>Types</strong>: Monostotic FD (one bone; jaws common — maxilla > mandible), Polyostotic FD (multiple bones — McCune-Albright syndrome + café-au-lait spots + endocrinopathy).<br/>
<strong>Radiography</strong>: Classic "<strong>ground glass</strong>" (orange peel) appearance. The lesion blends with adjacent bone (no clear border — no cortication).<br/>
<strong>Histology</strong>: Woven bone trabeculae in shapes like "<strong>Chinese letters/characters</strong>" (irregular curved spicules of woven bone in a fibrous stroma).<br/>
<strong>Clinical</strong>: Painless expansion of jaw; often stabilizes at puberty. Sarcomatous transformation rare (0.5%) but increased in polyostotic FD with radiation history.</p>
<h3>Paget's Disease of Bone (Osteitis Deformans)</h3>
<p>Disorder of bone remodeling — hyperactive osteoclasts (mosaic cement lines — "jigsaw puzzle bone").<br/>
<strong>Stages</strong>: Osteolytic (destructive) → Mixed → Osteoblastic (sclerotic/inactive).<br/>
<strong>Biochemistry</strong>: Markedly elevated <strong>serum alkaline phosphatase</strong>; normal serum Ca and P (usually).<br/>
<strong>Oral manifestations</strong>: Enlargement of maxilla ("leontiasis ossea"), loss of lamina dura, hypercementosis (roots enveloped by excess cementum), dentures become ill-fitting.<br/>
<strong>Radiography</strong>: "Cotton-wool" appearance (skull). Jaw: mixed radiolucent and radiopaque.<br/>
<strong>Complication</strong>: Osteogenic sarcoma (1% risk — most serious complication).</p>
<h3>Cherubism</h3>
<p>Autosomal dominant condition (SH3BP2 gene) — bilateral, symmetric expansion of the posterior mandible (angles). Gives cherub-like upward gaze (eyes pulled up by fibrous tissue). Histology: giant cells in fibrous stroma (like CGCG). Regresses at puberty.</p>
<h3>Central Giant Cell Granuloma (CGCG)</h3>
<p>Intraosseous reactive lesion (vs giant cell tumor of long bones — truly neoplastic).<br/>
<strong>Location</strong>: Anterior to first molar; mandible > maxilla; crosses midline. More common in females < 30 years.<br/>
<strong>Radiography</strong>: Well-defined multilocular radiolucency ("soap-bubble" pattern).<br/>
<strong>Histology</strong>: Multinucleated giant cells in a cellular fibrous stroma (like PGCG but intraosseous).<br/>
<strong>Treatment</strong>: Curettage; intralesional corticosteroids or calcitonin for aggressive lesions; anti-RANK ligand therapy (denosumab) for aggressive/recurrent.</p>`,
            keyPoints: [
              'Fibrous dysplasia: GNAS mutation; ground-glass X-ray; Chinese-letter bone trabeculae histology',
              'Fibrous dysplasia lesion has no capsule — blends with surrounding bone (no cortication)',
              'Paget\'s disease: mosaic cement lines ("jigsaw puzzle"); cotton-wool X-ray; elevated ALP; hypercementosis',
              'Paget\'s complication: osteosarcoma (1%); markedly elevated ALP is key lab finding',
              'Cherubism: bilateral mandible angles; autosomal dominant; regresses at puberty',
              'CGCG: anterior mandible; multilocular "soap bubble"; giant cells in fibrous stroma; female < 30',
            ],
            mnemonics: [
              '"FD = Ground Glass + Chinese Letters" (radiograph + histology mnemonics)',
              '"Paget = Cotton Wool + Mosaic Cement Lines + ALP Up" — 3 key facts',
              '"CGCG = Crossed midline, Giant cells, Gingival counterpart is PGCG"',
            ],
            clinicalRelevance: 'Fibrous dysplasia stabilizes at puberty — avoid surgery until then. Paget\'s disease patients on bisphosphonates have risk of BRONJ (bisphosphonate-related osteonecrosis of jaws) during extractions — always take careful medication history. Hypercementosis in Paget\'s makes extractions difficult (roots fused to bone). CGCG vs brown tumor of hyperparathyroidism — identical histology, differentiated by serum calcium and PTH levels.',
            vivaQuestions: [
              { q: 'What are the radiographic features of fibrous dysplasia in the jaws?', a: 'Fibrous dysplasia in the jaws appears as a "ground glass" or "orange peel" radiolucency/opacity. The lesion blends gradually with the surrounding normal bone without a clear border or cortication. There is no capsule. The thinned cortex is expanded but usually intact.' },
              { q: 'What distinguishes Paget\'s disease histologically and what is its most serious complication?', a: 'Histologically, Paget\'s disease shows a "mosaic pattern" of cement lines (jigsaw puzzle appearance) — irregular, interconnected basophilic cement lines due to repeated cycles of resorption and apposition. The most serious complication is osteogenic sarcoma (approximately 1% risk), which presents as sudden pain and rapid expansion of a previously stable Paget lesion.' },
            ],
            relatedTopics: ['Odontogenic Cysts & Tumors', 'Reactive Lesions', 'Periodontal Disease Pathology'],
            preTestQuestions: [
              { id: 'bp-pre1', question: 'The radiographic appearance of fibrous dysplasia is:', options: ['Cotton-wool', 'Soap-bubble', 'Ground glass (orange peel)', 'Moth-eaten'], correctIndex: 2, explanation: 'Fibrous dysplasia classically appears as a "ground glass" (orange peel) radiopacity that blends with the surrounding bone without a clear corticated border.' },
              { id: 'bp-pre2', question: 'The most serious complication of Paget\'s disease is:', options: ['Pathological fracture', 'Osteogenic sarcoma', 'Hypercalcemia', 'Renal calculi'], correctIndex: 1, explanation: 'The most serious complication of Paget\'s disease of bone is malignant transformation to osteogenic sarcoma — occurring in approximately 1% of patients, usually in polyostotic disease.' },
              { id: 'bp-pre3', question: 'The laboratory finding most characteristic of Paget\'s disease is:', options: ['Elevated serum calcium', 'Elevated serum alkaline phosphatase', 'Elevated serum phosphate', 'Decreased PTH'], correctIndex: 1, explanation: 'Markedly elevated serum alkaline phosphatase (ALP) is the hallmark laboratory finding in Paget\'s disease, reflecting high osteoblastic activity during the mixed and osteoblastic phases. Serum calcium and phosphate are usually normal.' },
            ],
            postTestQuestions: [
              { id: 'bp-post1', question: 'Fibrous dysplasia is caused by a mutation in:', options: ['PTCH1 gene', 'GNAS gene (Gs-alpha protein)', 'SH3BP2 gene', 'TP53 gene'], correctIndex: 1, explanation: 'Fibrous dysplasia is caused by a post-zygotic somatic mutation in the GNAS gene, which encodes the Gs-alpha subunit of a G-protein. This mutation leads to constitutive activation of adenylyl cyclase, causing increased cell proliferation and fibrous tissue replacement of normal bone.' },
              { id: 'bp-post2', question: 'Cherubism is characterized by:', options: ['Unilateral jaw expansion', 'Bilateral symmetric expansion of posterior mandible (angles)', 'Multiple jaw cysts', 'Hypercalcemia'], correctIndex: 1, explanation: 'Cherubism is characterized by bilateral, symmetric expansion of the posterior mandible (angles and rami), giving a cherub-like facial appearance with upward gaze. It is autosomal dominant (SH3BP2 mutation) and usually regresses after puberty.' },
              { id: 'bp-post3', question: 'Central giant cell granuloma (CGCG) most commonly occurs:', options: ['In the maxillary sinus', 'Anteriorly in the mandible, crossing the midline', 'Only in posterior mandible molars', 'In the condyle of the mandible'], correctIndex: 1, explanation: 'CGCG occurs most commonly in the anterior mandible (anterior to the first molar region), and may cross the midline. It is more common in females under 30 years of age.' },
              { id: 'bp-post4', question: 'The histological hallmark of Paget\'s disease is:', options: ['Woven bone with Chinese letters', 'Mosaic cement lines (jigsaw puzzle pattern)', 'Giant cells in fibrous stroma', 'Amyloid deposits'], correctIndex: 1, explanation: 'Paget\'s disease shows a "mosaic" or "jigsaw puzzle" pattern of cement lines — irregular, basophilic reversal lines connecting areas of lamellar bone formed during repeated cycles of resorption and apposition.' },
              { id: 'bp-post5', question: 'Hypercementosis in Paget\'s disease causes:', options: ['Root resorption', 'Difficult tooth extraction (roots fused to alveolar bone)', 'Hypersensitivity', 'Periapical infection'], correctIndex: 1, explanation: 'Hypercementosis in Paget\'s disease causes excessive cementum deposition around the roots, which can fuse the roots to the alveolar bone — making tooth extraction extremely difficult and risking jaw fracture.' },
            ],
            flashcards: [
              { front: 'Fibrous dysplasia X-ray appearance', back: 'Ground glass (orange peel) — blends with bone, no clear border' },
              { front: 'Fibrous dysplasia histology', back: 'Woven bone trabeculae in "Chinese letter" shapes in fibrous stroma' },
              { front: 'Paget\'s disease X-ray (skull)', back: 'Cotton-wool appearance; jaw: mixed radiolucent + radiopaque' },
              { front: 'Paget\'s disease histology', back: 'Mosaic cement lines — jigsaw puzzle / crazy paving pattern' },
              { front: 'Paget\'s disease lab finding', back: 'Markedly elevated serum alkaline phosphatase (ALP)' },
              { front: 'CGCG radiograph', back: 'Multilocular "soap-bubble" radiolucency — anterior mandible' },
            ],
          },
        ]
      }
    ]
  },
  dentalMaterialsSubject,
  conservativeDentistrySubject,
  endodonticsSubject,
  oralSurgerySubject,
  publicHealthDentistrySubject,
  pharmacologySubject,
  anatomySubject,
  biochemistrySubject,
  physiologySubject,
  generalSurgerySubject,
  orthodonticsSubject,
  prosthodonticsSubject,
  pedodonticsSubject,
  pathologySubject,
  oralRadiologySubject,
  oralDiagnosisSubject,
  periodontologySubject,
];

subjectsData.forEach(subject => {
  subject.units.forEach(unit => {
    unit.topics.forEach(topic => {
      const extra = dahMCQBank[topic.slug];
      if (extra && extra.length > 0) {
        topic.postTestQuestions = [...topic.postTestQuestions, ...extra];
      }
    });
  });
});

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
