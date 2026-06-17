import type { Subject } from './subjects';

export const conservativeDentistrySubject: Subject = {
  slug: 'conservative-dentistry',
  title: 'Conservative Dentistry',
  units: [
    {
      id: 'con-u1',
      title: 'Caries & Cavity Classification',
      topics: [
        {
          slug: 'gv-black-classification',
          title: "G.V. Black's Cavity Classification",
          shortDescription: "Black's six classes of cavities — locations, affected surfaces, and restorative choices.",
          difficulty: 'easy',
          estimatedMinutes: 20,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            "List all six classes of G.V. Black's cavity classification",
            'Identify the surfaces and tooth types involved in each class',
            'Select the appropriate restorative material for each class',
            'Apply the concept of "extension for prevention" and its modern critique',
          ],
          notes: `<h2>G.V. Black's Cavity Classification</h2>
<p>G.V. Black (1908) classified cavities by location and involved surfaces. Still widely used clinically and in examinations.</p>
<h3>The Six Classes</h3>
<ul>
<li><strong>Class I</strong>: Cavities in pits and fissures — occlusal surfaces of posterior teeth (premolars, molars), buccal/lingual pits of molars, lingual pits of maxillary incisors (palatal pits). Restoration: Amalgam, composite, sealant (preventive).</li>
<li><strong>Class II</strong>: Cavities on proximal surfaces of posterior teeth (premolars and molars). Usually includes the occlusal as well (MO, DO, MOD). Restoration: Amalgam, composite, inlay/onlay.</li>
<li><strong>Class III</strong>: Cavities on proximal surfaces of anterior teeth NOT involving the incisal angle. Restoration: Composite (tooth-colored).</li>
<li><strong>Class IV</strong>: Cavities on proximal surfaces of anterior teeth INVOLVING the incisal angle. Restoration: Composite (requires pin or beveled design).</li>
<li><strong>Class V</strong>: Cavities on the gingival 1/3 of all teeth (cervical lesions — facial or lingual). Includes root caries. Restoration: GIC, RMGIC, or composite with matrix band.</li>
<li><strong>Class VI</strong> (added later): Cavities on the incisal edges of anterior teeth or cusp tips of posterior teeth — from attrition. Restoration: Composite or amalgam depending on aesthetics.</li>
</ul>
<h3>Cavity Design Principles (G.V. Black's Original)</h3>
<ul>
<li><strong>Outline form</strong>: Extension for prevention — extend cavity margins to self-cleansing areas (criticized by modern minimal intervention dentistry)</li>
<li><strong>Resistance form</strong>: Shape to withstand occlusal forces without fracture</li>
<li><strong>Retention form</strong>: Shape to prevent displacement</li>
<li><strong>Convenience form</strong>: Access for instruments</li>
<li><strong>Removal of caries</strong></li>
<li><strong>Finishing enamel walls</strong></li>
<li><strong>Toilet of cavity</strong>: Cleaning before restoration</li>
</ul>
<p><strong>Modern approach</strong>: Minimal Intervention Dentistry (MID) critiques "extension for prevention" — only remove infected/affected dentin; preserve healthy tooth structure.</p>`,
          keyPoints: [
            'Class I: pits and fissures of posterior teeth + lingual pits of upper incisors',
            'Class II: proximal surfaces of POSTERIOR teeth',
            'Class III: proximal surfaces of ANTERIOR teeth, NOT involving incisal angle',
            'Class IV: proximal of anterior teeth, INVOLVING incisal angle',
            'Class V: gingival 1/3 (cervical) of any tooth — GIC/RMGIC preferred',
            'Class VI: incisal edges / cusp tips — attrition-related',
          ],
          mnemonics: [
            '"Pit, Proximal-Post, Proximal-Ant, Angle, Gingival, Tip" → Classes I–VI in order',
            '"3 = Anterior No Angle; 4 = Anterior + Angle" → differentiates Class III from IV',
          ],
          clinicalRelevance: "Class V lesions at the cervical margin are common in patients with dry mouth or root exposure. GIC is preferred due to fluoride release and chemical bonding to root dentin. Class II composite restorations require sectional matrix bands (Palodent/Composi-Tight) for proper contact point restoration.",
          vivaQuestions: [
            { q: "What is the difference between a Class III and Class IV cavity?", a: "Both involve the proximal surfaces of anterior teeth. A Class III cavity does NOT involve the incisal angle — the incisal angle remains intact. A Class IV cavity DOES involve the incisal angle — part of the incisal edge is affected by caries or fracture, requiring reconstruction of the incisal corner with composite resin." },
            { q: "What is 'extension for prevention' and why is it criticized today?", a: "'Extension for prevention' was G.V. Black's principle of extending cavity margins into self-cleansing areas (beyond the carious lesion) to prevent recurrent caries. It is criticized today by Minimal Intervention Dentistry principles, which show that self-cleansing areas can be kept clean with proper oral hygiene, and that unnecessary tooth structure removal weakens the tooth, increases sensitivity, and shortens restoration lifespan." },
            { q: "Which restorative material is preferred for Class V lesions and why?", a: "Glass ionomer cement (GIC) or RMGIC is preferred for Class V lesions because: 1) Chemical adhesion to root dentin (no separate etchant needed); 2) Fluoride release protects the cervical area from secondary caries; 3) CTE closer to dentin, reducing microleakage with temperature changes; 4) Less moisture sensitivity than composite at the gingival margin." },
          ],
          relatedTopics: ['cavity-preparation-principles', 'gic-restoration', 'caries-management'],
          preTestQuestions: [
            { id: 'gvb-pre1', question: "A Class II cavity by G.V. Black's classification involves:", options: ['Proximal surfaces of anterior teeth', 'Pits and fissures of posterior teeth', 'Proximal surfaces of posterior teeth', 'Gingival third of all teeth'], correctIndex: 2, explanation: "Class II cavities are located on the proximal (mesial or distal) surfaces of posterior teeth — premolars and molars. They are the most complex to restore due to the need for matrix band placement." },
            { id: 'gvb-pre2', question: "A Class V cavity is located on the:", options: ['Cusp tip of molars', 'Occlusal fissures', 'Gingival 1/3 (cervical area) of any tooth', 'Incisal edge of incisors'], correctIndex: 2, explanation: "Class V cavities occur on the gingival one-third (cervical area) of the facial or lingual surfaces of any tooth. They are commonly caused by root caries, abrasion, or erosion at the CEJ region." },
            { id: 'gvb-pre3', question: "An incisal edge lesion involving the incisal angle of an upper central incisor is classified as:", options: ['Class III', 'Class IV', 'Class V', 'Class VI'], correctIndex: 1, explanation: "Class IV: proximal surface of an anterior tooth involving the incisal angle. If the incisal corner is missing due to caries or fracture, the restoration (composite) must recreate the incisal angle." },
          ],
          postTestQuestions: [
            { id: 'gvb-post1', question: "Class VI cavities are found on:", options: ['Gingival margins of anterior teeth', 'Proximal surfaces of premolars', 'Incisal edges or cusp tips — from attrition', 'Occlusal pits of first molars'], correctIndex: 2, explanation: "Class VI lesions occur on the incisal edges of anterior teeth or cusp tips of posterior teeth — typically from attrition (wear) rather than bacterial caries." },
            { id: 'gvb-post2', question: "The recommended restorative material for Class III lesions in anterior teeth is:", options: ['Dental amalgam', 'Composite resin', 'GIC luting cement', 'Zinc phosphate cement'], correctIndex: 1, explanation: "Composite resin is the material of choice for Class III (and IV) anterior restorations due to its excellent tooth color matching, good bond strength, and acceptable wear resistance." },
            { id: 'gvb-post3', question: "Which of the following is NOT one of G.V. Black's six classes?", options: ['Class II (proximal posterior)', 'Class V (cervical)', 'Class VII (furcation area)', 'Class VI (incisal/cusp tip)'], correctIndex: 2, explanation: "G.V. Black originally described Classes I–V. Class VI (incisal/cusp tip) was added later. There is no Class VII in the standard classification." },
            { id: 'gvb-post4', question: "Extension for prevention in G.V. Black's cavity preparation meant:", options: ['Extending the cavity into healthy enamel to reach self-cleansing areas', 'Removing only infected dentin', 'Using fluoride release materials', 'Sealing the cavity with GIC before final restoration'], correctIndex: 0, explanation: "Extension for prevention: G.V. Black advocated extending cavity margins into smooth, self-cleansing areas (beyond the carious lesion) to include the entire at-risk fissure system — preventing secondary caries at margins. Modern MID principles have largely abandoned this concept." },
            { id: 'gvb-post5', question: "Class I cavity in upper first molar occlusal surface is best restored with:", options: ['GIC only', 'Amalgam or composite (posterior composite)', 'Only zinc phosphate cement', 'Inlay only'], correctIndex: 1, explanation: "Class I posterior cavities are typically restored with amalgam (gold standard for longevity) or posterior composite resin (tooth-colored, adhesive). Composite requires proper incremental technique and adequate light curing." },
          ],
          flashcards: [
            { front: 'Class I cavity location', back: 'Pits and fissures of posterior teeth; lingual pits of upper incisors' },
            { front: 'Class II cavity location', back: 'Proximal surfaces of POSTERIOR teeth (premolars & molars)' },
            { front: 'Class III vs Class IV', back: 'III: proximal anterior, no incisal angle; IV: proximal anterior, WITH incisal angle' },
            { front: 'Class V cavity', back: 'Gingival 1/3 (cervical) of any tooth; GIC/RMGIC preferred' },
            { front: 'Class VI cavity', back: 'Incisal edges/cusp tips — from attrition' },
            { front: 'Extension for prevention', back: "GV Black's principle: extend margins to self-cleansing areas (modern MID = abandoned)" },
          ],
        },
        {
          slug: 'cavity-preparation-principles',
          title: 'Principles of Cavity Preparation',
          shortDescription: 'Outline, resistance, retention, convenience forms; bevels; modern preparation for adhesives.',
          difficulty: 'medium',
          estimatedMinutes: 30,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            "List and explain the steps of cavity preparation",
            'Describe the requirements for resistance form and retention form',
            'Differentiate cavity design for amalgam vs composite restorations',
            'Define bevel, its types, and indications',
          ],
          notes: `<h2>Principles of Cavity Preparation</h2>
<h3>Steps of Cavity Preparation (G.V. Black's 7 Steps)</h3>
<ol>
<li><strong>Outline form</strong>: Initial shape of the cavity margin in enamel</li>
<li><strong>Resistance form</strong>: Shaping to withstand occlusal forces</li>
<li><strong>Retention form</strong>: Shaping to prevent dislodgment of restoration</li>
<li><strong>Convenience form</strong>: Access for instruments and visibility</li>
<li><strong>Removal of remaining caries</strong></li>
<li><strong>Finishing of enamel walls</strong></li>
<li><strong>Toilet (cleansing) of the cavity</strong></li>
</ol>
<h3>Resistance Form</h3>
<p>Allows the restoration to withstand masticatory forces without fracture. Requirements:</p>
<ul>
<li>Flat pulpal and gingival floors (perpendicular to occlusal forces)</li>
<li>Right angle (90°) cavosurface margin for amalgam (prevents thin, weak enamel rods at margin)</li>
<li>Adequate bulk of restorative material</li>
<li>Axial walls aligned with long axis of tooth</li>
</ul>
<h3>Retention Form</h3>
<ul>
<li>Amalgam: undercuts, dovetails, groove extensions, box form (purely mechanical)</li>
<li>Composite: acid-etch adhesive bonding (micromechanical); enamel bevels increase surface area</li>
<li>Inlays: taper and parallel axial walls (2–5° taper for path of insertion)</li>
</ul>
<h3>Bevel</h3>
<p>A bevel is a sloped enamel margin cut at an angle.</p>
<ul>
<li><strong>Short bevel (45°)</strong>: Standard in anterior composite preparations; increases bonding surface area; removes unsupported enamel rods; improves aesthetics by blending margin</li>
<li><strong>Long bevel</strong>: Class IV, veneers</li>
<li><strong>Contraindicated for amalgam</strong>: Amalgam needs butt-joint margins (90°) for strength — beveled amalgam margins will fracture</li>
</ul>
<h3>Composite vs Amalgam Cavity Design Differences</h3>
<ul>
<li>Amalgam: requires mechanical retention (undercuts, dovetails); flat walls; 90° cavosurface margin</li>
<li>Composite: adhesive retention (no undercuts needed); can be conservative; beveled margins; can be bonded to rounded walls</li>
</ul>`,
          keyPoints: [
            "GV Black's 7 steps: Outline → Resistance → Retention → Convenience → Remove caries → Finish enamel → Toilet",
            'Flat pulpal floor and 90° margins are resistance form requirements for amalgam',
            'Bevel: for composite (increases bond surface); CONTRAINDICATED for amalgam (thin margins fracture)',
            'Amalgam retention: mechanical (undercuts/dovetails); Composite: adhesive bonding',
            'Taper (2–5°) on inlay preparations provides the path of insertion and withdrawal',
          ],
          mnemonics: [
            '"OR RC FRT" → Outline, Resistance, Convenience, Finish, Remove caries, Toilet — all 7 steps',
            '"BEVEL = Beautiful for composites; Bad for amalgam (margins fracture)"',
          ],
          clinicalRelevance: 'Designing a composite cavity with amalgam principles (flat walls, no bevel) fails to utilize the adhesive properties of composite and unnecessarily removes tooth structure. Beveling enamel margins for composite improves aesthetics and bond area. Amalgam cavities with beveled margins will have fracture at the restoration edge.',
          vivaQuestions: [
            { q: 'Why is a bevel contraindicated at the margins of an amalgam restoration?', a: 'Amalgam at a bevel would be in a thin, wedge-shaped section. Amalgam has poor tensile strength — thin sections fracture at the margin under occlusal and chewing forces. Amalgam requires a butt-joint (90° cavosurface angle) margin for adequate bulk and strength at the margin.' },
            { q: 'What is resistance form and how is it achieved in cavity preparation?', a: 'Resistance form is the shape given to the cavity to protect both the tooth and restoration from fracturing under masticatory forces. Achieved by: flat pulpal and gingival floors perpendicular to occlusal forces; 90° cavosurface margins in amalgam; sufficient cavity depth; avoiding unsupported tooth cusps; and placing sufficient restoration bulk.' },
          ],
          relatedTopics: ['gv-black-classification', 'amalgam-restoration', 'composite-restoration'],
          preTestQuestions: [
            { id: 'cpp-pre1', question: 'A bevel at the cavosurface margin is indicated for:', options: ['Amalgam Class I', 'Composite resin Class III anterior', 'Both amalgam and composite', 'Inlay preparations only'], correctIndex: 1, explanation: 'Bevels are indicated for composite resin preparations (especially anterior Class III and IV) to increase bonding surface area, eliminate unsupported enamel rods, and improve aesthetic blending. They are contraindicated for amalgam.' },
            { id: 'cpp-pre2', question: 'The step of cavity preparation that specifically shapes the cavity to prevent dislodgment of the restoration is:', options: ['Outline form', 'Resistance form', 'Retention form', 'Convenience form'], correctIndex: 2, explanation: 'Retention form shapes the cavity to prevent displacement of the restoration. For amalgam, this means undercuts, dovetails, and groove extensions. For composite, adhesive bonding provides retention.' },
            { id: 'cpp-pre3', question: 'The flat pulpal floor in cavity preparation provides:', options: ['Retention form', 'Resistance form', 'Convenience form', 'Outline form'], correctIndex: 1, explanation: 'A flat pulpal floor perpendicular to the long axis of the tooth distributes occlusal forces evenly across the restoration and tooth — this is a key requirement of resistance form.' },
          ],
          postTestQuestions: [
            { id: 'cpp-post1', question: 'The cavosurface angle recommended for amalgam restoration margins is:', options: ['45°', '60°', '90° (butt joint)', '120°'], correctIndex: 2, explanation: 'Amalgam requires a 90° (butt joint) cavosurface margin — this ensures adequate bulk of amalgam at the margin for strength, and that the supported enamel rods end perpendicularly to the margin, preventing marginal fracture.' },
            { id: 'cpp-post2', question: 'Dovetail preparation in a Class II amalgam restoration provides:', options: ['Improved aesthetics', 'Retention form — preventing proximal displacement', 'Resistance form — distributing occlusal forces', 'Access (convenience form)'], correctIndex: 1, explanation: 'The dovetail (lock) shape in the occlusal portion of a Class II amalgam preparation provides retention — it prevents the proximal box portion from being displaced toward the proximal. It mechanically locks the restoration against proximal dislodgment.' },
            { id: 'cpp-post3', question: 'Composite resin cavity preparation differs from amalgam preparation in that:', options: ['It requires more retention undercuts', 'Composite requires 90° margins and flat floors', 'Composite requires a bevel on enamel margins and does not need mechanical undercuts', 'Composite requires dovetail extensions'], correctIndex: 2, explanation: 'Composite preparations can be more conservative — no undercuts needed (adhesive bonding provides retention), beveled enamel margins increase bond area and aesthetics, and rounded internal line angles are acceptable.' },
            { id: 'cpp-post4', question: 'The recommended taper (convergence) of axial walls in an inlay preparation is:', options: ['0° (perfectly parallel)', '2–5° taper per wall', '15–20° taper per wall', '45° taper'], correctIndex: 1, explanation: 'Inlay axial walls should converge occlusally at 2–5° per wall (total 4–10° taper). This provides a single path of insertion and withdrawal, sufficient retention through friction and cement, and prevents undercuts that would lock the inlay.' },
            { id: 'cpp-post5', question: '"Toilet of the cavity" as the last step in G.V. Black\'s preparation refers to:', options: ['Carving the restoration', 'Cleaning the prepared cavity with an antiseptic before placing the restoration', 'Applying a cavity varnish after amalgam placement', 'Finishing and polishing the enamel walls'], correctIndex: 1, explanation: '"Toilet of the cavity" means cleaning the prepared cavity — removing debris, dentin chips, and blood before placing the restoration. Traditionally done with cavity cleanser (e.g., chlorhexidine, saline). This is the last preparatory step before restoring.' },
          ],
          flashcards: [
            { front: "G.V. Black's first step of cavity preparation", back: 'Outline form — initial shape of cavity in enamel' },
            { front: 'Resistance form requirement', back: 'Flat floor, 90° margins (amalgam), adequate restoration bulk' },
            { front: 'Retention form for composite', back: 'Adhesive bonding (micromechanical via etch) + enamel bevel' },
            { front: 'Bevel contraindicated for', back: 'Amalgam (thin margins fracture); bevels = composite only' },
            { front: 'Inlay taper angle', back: '2–5° per wall for path of insertion and withdrawal' },
            { front: 'Dovetail in Class II prep', back: 'Retention form — prevents proximal dislodgment of amalgam' },
          ],
        },
      ],
    },
    {
      id: 'con-u2',
      title: 'Restorative Procedures',
      topics: [
        {
          slug: 'amalgam-restoration',
          title: 'Amalgam Restoration',
          shortDescription: 'Cavity preparation, matrix bands, condensation, carving, and finishing for amalgam.',
          difficulty: 'medium',
          estimatedMinutes: 35,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the steps of a Class I and Class II amalgam restoration',
            'Explain the function of matrix bands and retainer systems',
            'Describe correct condensation technique for amalgam',
            'Identify the timing for carving and polishing amalgam',
          ],
          notes: `<h2>Amalgam Restoration</h2>
<h3>Clinical Steps</h3>
<ol>
<li><strong>Local anaesthesia and isolation</strong> (rubber dam or cotton rolls)</li>
<li><strong>Cavity preparation</strong>: Class I — occlusal box; Class II — add proximal box with gingival floor, axial wall; dovetail for retention</li>
<li><strong>Pulp protection</strong>: Depending on depth:
  <ul>
  <li>Shallow (<1.5mm to pulp): No liner needed</li>
  <li>Moderate (1–1.5mm): Calcium hydroxide or GIC liner</li>
  <li>Deep (<0.5mm to pulp or frank pulp exposure): Indirect/direct pulp capping with MTA or CaOH, then GIC base</li>
  <li>Note: NO ZOE liners under amalgam that is over composite (ZOE not contraindicated under amalgam alone but avoid if any composite intended later)</li>
  </ul>
</li>
<li><strong>Matrix band and retainer</strong>:
  <ul>
  <li>Tofflemire retainer with universal band: For Class I, II. Band placed to recreate contact point</li>
  <li>For Class II: Band must be burnished against adjacent tooth to recreate contact area and prevent flat contact</li>
  </ul>
</li>
<li><strong>Trituration</strong>: Mix per manufacturer — typically 4–8 seconds in amalgamator</li>
<li><strong>Condensation</strong>: Small, overlapping increments; condenser tip = 2/3 the narrowest width; condense from walls inward; overfill by ~1mm</li>
<li><strong>Carving</strong>: Remove excess, restore anatomy — using Hollenback carver, discoid-cleoid; DO NOT carve before initial set (~3–5 min). Carve flush with enamel margins</li>
<li><strong>Burnishing</strong>: Pre-carve burnishing removes excess mercury to surface (acceptable); Post-carve burnishing smoothes surface; <strong>never over-burnish</strong> (forces mercury up)</li>
<li><strong>Finishing and Polishing</strong>: MINIMUM 24 HOURS AFTER PLACEMENT. Sequence: rubber points → polishing cups/discs → fine polishing paste. Goal: smooth surface reduces corrosion and plaque accumulation</li>
</ol>
<h3>Matrix Band Systems</h3>
<ul>
<li><strong>Tofflemire retainer</strong>: Most common; holds universal, No. 1 (for molar) or No. 2 (premolar) bands for Class II amalgam</li>
<li><strong>Automatrix</strong>: Self-retaining, no retainer; useful in areas of limited access</li>
</ul>`,
          keyPoints: [
            'Condenser tip should be 2/3 the width of the cavity segment being condensed',
            'Carving: 3–5 min after condensation (initial set); never before initial set',
            'Polishing: minimum 24 hours after placement; never wet burnish fresh amalgam',
            'Class II matrix band must be burnished against adjacent tooth for contact point',
            'Rubber dam isolation is ideal for amalgam — prevents moisture contamination',
          ],
          mnemonics: [
            '"ICMPCC" → Inject (anaesthesia), Cavity prep, Matrix, Placement, Condense/Carve, Check occlusion',
            '"24 Hours to Polish" — the golden rule of amalgam finishing',
          ],
          clinicalRelevance: 'Proper condensation removes excess mercury and eliminates voids. Under-condensation creates porosity and weakness. The contact point must be re-established in Class II restorations — failure leads to food impaction and periodontal problems. Over-carving creates marginal gaps; under-carving creates occlusal interferences.',
          vivaQuestions: [
            { q: 'What is the purpose of the matrix band in a Class II amalgam restoration?', a: 'The matrix band serves as the artificial wall for the proximal box — it recreates the missing proximal wall so amalgam can be condensed against it to form a proper proximal surface with a contact point. The band must be contoured (burnished) against the adjacent tooth to create a tight, rounded contact that mimics the natural tooth anatomy and prevents food impaction.' },
            { q: 'Why should amalgam not be polished immediately after placement?', a: 'Freshly placed amalgam is still setting — the matrix phases (gamma-1 from gamma phase) are still forming. Polishing generates heat (frictional) which: 1) raises local mercury levels (free mercury at surface); 2) risks distortion of the setting restoration; 3) reduces final strength. Minimum 24 hours ensures near-complete setting before any polishing stress.' },
          ],
          relatedTopics: ['dental-amalgam', 'gv-black-classification', 'cavity-preparation-principles'],
          preTestQuestions: [
            { id: 'ar-pre1', question: 'The recommended size of the condenser tip for amalgam condensation is:', options: ['Wider than the cavity segment', '2/3 the width of the cavity segment', 'Exactly the full width', 'As small as possible (1mm)'], correctIndex: 1, explanation: 'The condenser tip should be approximately 2/3 the width of the cavity segment being condensed. Too large a condenser cannot reach corners and leaves voids; too small fails to condense each increment adequately.' },
            { id: 'ar-pre2', question: 'When should amalgam carving begin after condensation?', options: ['Immediately after condensing', '3–5 minutes after condensation (initial set)', 'After 24 hours', 'Only after polishing'], correctIndex: 1, explanation: 'Amalgam carving should begin approximately 3–5 minutes after condensation — this is the initial set period when the amalgam is firm enough to carve without displacement but not yet fully hardened to allow easy removal of excess material.' },
            { id: 'ar-pre3', question: 'The Tofflemire retainer is used to hold the:', options: ['Rubber dam clamp', 'Matrix band for Class II amalgam', 'Articulating paper', 'Carver instrument'], correctIndex: 1, explanation: 'The Tofflemire retainer is the most common system for holding a matrix band (universal band) in place during Class II amalgam placement — it recreates the proximal wall and enables contact point formation.' },
          ],
          postTestQuestions: [
            { id: 'ar-post1', question: 'The minimum time before finishing and polishing amalgam is:', options: ['30 minutes', '4 hours', '12 hours', '24 hours'], correctIndex: 3, explanation: 'Amalgam must NOT be polished for at least 24 hours. This allows sufficient setting of all amalgam phases. Early polishing generates heat, raises mercury levels at the surface, and risks distortion of the incompletely set restoration.' },
            { id: 'ar-post2', question: 'For a Class II amalgam, what must be done to the matrix band before condensation?', options: ['Perforated for access', 'Burnished (adapted) against the adjacent tooth at the contact point', 'Etched with phosphoric acid', 'Coated with varnish'], correctIndex: 1, explanation: 'Before condensing amalgam in a Class II cavity, the matrix band must be burnished (adapted) against the adjacent tooth in the contact area. This creates a tight-fitting proximal surface with a proper contact point — preventing food impaction after restoration.' },
            { id: 'ar-post3', question: 'Which instrument is primarily used for carving occlusal anatomy in amalgam?', options: ['Explorer', 'Hollenback carver and discoid-cleoid carver', 'Burnisher', 'Periodontal probe'], correctIndex: 1, explanation: 'The Hollenback carver (knife-shaped) and discoid-cleoid carver (double-ended disc and claw) are the primary instruments for carving occlusal grooves, fissures, and marginal ridges in amalgam restorations.' },
            { id: 'ar-post4', question: 'Condensing amalgam removes excess:', options: ['Silver from the alloy', 'Mercury displaced to the surface (mercury-rich mix pushed away)', 'Copper from the gamma-2 phase', 'Zinc from the alloy'], correctIndex: 1, explanation: 'Condensation packs amalgam increments firmly and displaces excess mercury (the mercury-rich mix) to the top surface (which is removed during carving). This reduces porosity and increases the final alloy/mercury ratio for a stronger restoration.' },
            { id: 'ar-post5', question: 'Rubber dam isolation in amalgam placement is important because:', options: ['It improves aesthetics', 'It prevents mercury vapor inhalation by the patient', 'It prevents moisture (saliva/blood) contamination which weakens amalgam', 'It is required by law'], correctIndex: 2, explanation: 'Rubber dam provides dry field isolation — moisture (saliva or blood) contamination during amalgam placement causes: 1) delayed expansion; 2) corrosion; 3) weakening of the gamma-1 matrix. Moisture significantly degrades amalgam properties.' },
          ],
          flashcards: [
            { front: 'Condenser tip size for amalgam', back: '2/3 the width of the cavity segment — ensures no voids' },
            { front: 'When to carve amalgam', back: '3–5 minutes after condensation (initial set)' },
            { front: 'When to polish amalgam', back: 'Minimum 24 hours after placement' },
            { front: 'Matrix band purpose (Class II)', back: 'Recreates proximal wall + contact point for condensation' },
            { front: 'Tofflemire retainer', back: 'Holds matrix band for Class II amalgam — most common system' },
            { front: 'Effect of moisture on amalgam', back: 'Delayed expansion, corrosion, weakness — rubber dam mandatory' },
          ],
        },
        {
          slug: 'composite-restoration',
          title: 'Composite Restoration',
          shortDescription: 'Adhesive protocol, incremental layering, shade selection, contouring, and finishing of composite.',
          difficulty: 'hard',
          estimatedMinutes: 40,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the step-by-step protocol for placing a Class III composite restoration',
            'Apply incremental layering technique to manage polymerization shrinkage',
            'Select composite shade and opacity for anterior and posterior restorations',
            'Describe finishing and polishing sequence for composite resin',
          ],
          notes: `<h2>Composite Restoration</h2>
<h3>Step-by-Step Protocol (Class III Anterior Composite)</h3>
<ol>
<li><strong>Shade selection</strong>: Do this first — tooth is moist (dehydration changes shade). Use shade guide under natural light. Layering technique may require enamel, dentin, and incisal shades</li>
<li><strong>Isolation</strong>: Rubber dam preferred</li>
<li><strong>Cavity preparation</strong>: Conservative; bevel enamel margins (45° short bevel for Class III; long bevel for Class IV); no undercuts needed</li>
<li><strong>Etch</strong>: 37% phosphoric acid → enamel 30 sec, dentin 15 sec → rinse → do not dry (wet bonding)</li>
<li><strong>Bonding agent application</strong>: Apply primer → active rubbing → dry solvent → apply adhesive → light cure</li>
<li><strong>Matrix (celluloid strip)</strong>: For Class III — celluloid strip placed interproximally to create contour and prevent composite from adhering to adjacent tooth</li>
<li><strong>Composite placement (incremental technique)</strong>:
  <ul>
  <li>First increment: flowable composite as liner (~1mm) on cavity floor</li>
  <li>Subsequent increments: max 2mm; oblique placement to reduce C-factor</li>
  <li>Light cure each increment: 20–40 sec minimum (check manufacturer)</li>
  </ul>
</li>
<li><strong>Contouring and finishing</strong>: Gross contouring with composite finishing burs (12-bladed); interproximal with finishing strips</li>
<li><strong>Polishing</strong>: Sof-Lex discs (coarse → fine → superfine); rubber cups with polishing paste</li>
<li><strong>Occlusal check</strong>: Articulating paper — mark and adjust interferences</li>
</ol>
<h3>Shade Layering for Anterior Composites</h3>
<ul>
<li><strong>Dentin (opaque) shades</strong>: Provide the underlying color; high chroma; for inner layers</li>
<li><strong>Enamel (translucent) shades</strong>: Outer layer; allow light transmission; mimic natural enamel</li>
<li><strong>Incisal (translucent) shades</strong>: For incisal edge — bluish/grey tint; final translucent layer</li>
</ul>
<h3>C-Factor Management (Posterior Composites)</h3>
<p>In deep Class I/II preparations: high C-factor. Use oblique increments (no horizontal layers) + flowable liner on pulpal floor to absorb shrinkage stress.</p>`,
          keyPoints: [
            'Shade selection FIRST — before drying tooth (dehydration lightens the shade)',
            'Bevel enamel margins for composite (not amalgam); celluloid strip for Class III matrix',
            'Wet bonding after etch: do NOT over-dry dentin (collagen collapse → weak bond)',
            'Incremental placement: max 2mm, oblique orientation, cure each layer separately',
            'Finishing sequence: burs → Sof-Lex discs → rubber cups → polishing paste',
          ],
          mnemonics: [
            '"SCREAM" → Shade, Cavity prep, Rubber dam, Etch, Adhesive, Matrix/increments',
            '"Dentin = Opaque/warm; Enamel = Translucent; Incisal = Bluish" — layering from inside out',
          ],
          clinicalRelevance: 'Selecting shade after isolation (when tooth is dehydrated) gives a falsely lighter shade — the restored tooth will appear darker. Celluloid strips for Class III prevent bonding to adjacent teeth and create the proximal surface contour. Poor incremental technique causes trapped air bubbles (voids) and excessive polymerization shrinkage stress.',
          vivaQuestions: [
            { q: 'Why must shade selection be performed before rubber dam placement?', a: 'After rubber dam placement, the isolated tooth begins to dehydrate, causing the enamel to appear whiter/lighter than its true, hydrated shade. If shade is selected after rubber dam application, a falsely lighter shade will be chosen, and the completed restoration will appear darker than the adjacent teeth when the tooth rehydrates. Shade must be selected on a moist tooth under natural light.' },
            { q: 'What is the function of a celluloid strip in Class III composite placement?', a: 'A celluloid strip (Mylar strip) placed interproximally: 1) Creates a physical barrier preventing composite from bonding to the adjacent tooth; 2) Provides the matrix/form for the proximal surface contour; 3) Allows light transmission for curing the interproximal composite; 4) Creates a smooth surface on the composite that requires less finishing. It is essential for Class III and IV anterior composites.' },
          ],
          relatedTopics: ['composite-resins', 'adhesive-dentistry', 'gv-black-classification'],
          preTestQuestions: [
            { id: 'cr-rest-pre1', question: 'Shade selection for composite restoration should be done:', options: ['After rubber dam placement and tooth drying', 'Before isolation, on a moist tooth, under natural light', 'After finishing and polishing', 'Under dental unit light only'], correctIndex: 1, explanation: 'Shade must be selected before isolation, on the naturally hydrated tooth, and under natural light. Dehydrated teeth (after rubber dam) appear lighter/whiter — leading to incorrect shade selection.' },
            { id: 'cr-rest-pre2', question: 'Maximum increment thickness for standard composite placement is:', options: ['0.5 mm', '1 mm', '2 mm', '4 mm (all cavities)'], correctIndex: 2, explanation: 'Standard composites should be placed in increments of a maximum of 2mm depth. This ensures adequate curing depth and minimizes polymerization shrinkage stress per increment.' },
            { id: 'cr-rest-pre3', question: 'A celluloid (Mylar) strip in anterior composite placement serves to:', options: ['Etch the tooth surface', 'Create the proximal wall and prevent composite bonding to adjacent tooth', 'Provide matrix for amalgam', 'Prevent light curing from reaching the composite'], correctIndex: 1, explanation: 'The celluloid strip acts as the matrix for Class III/IV composite — it forms the proximal wall, prevents composite from bonding to adjacent teeth, allows light through for curing, and creates a smooth proximal surface.' },
          ],
          postTestQuestions: [
            { id: 'cr-rest-post1', question: 'The first layer of composite placed on the cavity floor (liner) is ideally:', options: ['Packable posterior composite', 'Flowable composite', 'Macrofill composite', 'Opaque dentin shade only'], correctIndex: 1, explanation: 'Flowable composite is used as the first liner layer on the cavity floor. Its lower elastic modulus allows it to flex slightly and absorb polymerization shrinkage stress — reducing stress transferred to the cavity walls.' },
            { id: 'cr-rest-post2', question: 'Oblique incremental placement in posterior Class I composite is used to:', options: ['Improve shade layering', 'Reduce C-factor stress by ensuring each increment has at least one unbonded surface', 'Speed up placement', 'Prevent contamination'], correctIndex: 1, explanation: 'Oblique increments in posterior composite ensure each layer has at least one free (unbonded) surface, reducing the C-factor. This lowers polymerization shrinkage stress concentration at the bonded walls, minimizing cuspal deflection and microleakage.' },
            { id: 'cr-rest-post3', question: 'The finishing sequence for composite resin, from first to last, is:', options: ['Polish paste → discs → burs', 'Composite finishing burs → Sof-Lex discs (coarse to fine) → rubber cup/paste', 'Sandpaper strips only → polishing', 'Light cure again → no instruments needed'], correctIndex: 1, explanation: 'Composite finishing and polishing: 1) Composite finishing burs (12-blade) for gross contouring; 2) Sof-Lex discs in sequence (coarse → medium → fine → superfine); 3) Rubber polishing cups/points with polishing paste for final luster.' },
            { id: 'cr-rest-post4', question: 'After total-etch dentin bonding, the dentin surface should be:', options: ['Completely dried with air', 'Kept moist/damp (but not wet/puddled)', 'Left wet with visible moisture', 'Dried until chalky white'], correctIndex: 1, explanation: 'After phosphoric acid etching, dentin must remain damp/moist (glistening) — not over-dried (collagen collapse) and not wet (excess water dilutes primer). The surface should appear moist/glistening for optimal hybrid layer formation.' },
            { id: 'cr-rest-post5', question: 'For Class IV anterior composite requiring incisal angle restoration, the margin on enamel should have a:', options: ['90° butt-joint like amalgam', 'Short bevel only', 'Long bevel to increase bond area and blend aesthetics', 'No preparation — bond without bevel'], correctIndex: 2, explanation: 'Class IV restorations require a long bevel on the enamel margin (especially the labial surface) to: 1) Increase surface area for bonding; 2) Blend the restoration with the surrounding tooth for optimal aesthetics; 3) Remove unsupported enamel rods at the margin.' },
          ],
          flashcards: [
            { front: 'Shade selection timing', back: 'Before isolation, on moist tooth, natural light — dehydration lightens shade' },
            { front: 'Celluloid strip function', back: 'Matrix for Class III/IV; prevents bonding to adjacent tooth; light-transmissive' },
            { front: 'Flowable composite liner role', back: 'First layer; absorbs polymerization shrinkage stress (low elastic modulus)' },
            { front: 'Oblique increments purpose', back: 'Reduces C-factor; each increment has ≥1 free surface' },
            { front: 'Composite finishing sequence', back: 'Burs → Sof-Lex coarse→fine → rubber cups + polishing paste' },
            { front: 'Class IV bevel type', back: 'Long bevel on enamel — increases bond area + aesthetic blending' },
          ],
        },
        {
          slug: 'gic-restoration',
          title: 'Glass Ionomer Cement Restoration',
          shortDescription: 'GIC and RMGIC properties, technique, applications, and advantages in restorative dentistry.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Explain the unique advantages of GIC for specific clinical situations',
            'Describe the clinical technique for placing a GIC Class V restoration',
            'Compare conventional GIC and RMGIC for moisture sensitivity and strength',
            'Define the ART technique and its indications',
          ],
          notes: `<h2>Glass Ionomer Cement Restoration</h2>
<h3>Unique Clinical Advantages</h3>
<ul>
<li><strong>Chemical adhesion</strong>: Bonds to enamel and dentin without separate etchant (polyacrylate chelation with Ca²⁺)</li>
<li><strong>Fluoride release</strong>: Sustained release + recharge from fluoride toothpaste — cariostatic effect at margins</li>
<li><strong>CTE</strong>: Closer to dentin (~11 vs 11 ppm/°C) — less microleakage with temperature</li>
<li><strong>Biocompatible</strong>: Mild and well-tolerated by the pulp</li>
<li><strong>Tooth-colored</strong>: Adequate aesthetics for non-stress-bearing anterior areas</li>
</ul>
<h3>Clinical Technique (Class V GIC Restoration)</h3>
<ol>
<li>Isolate (cotton rolls or rubber dam); superficial moisture must be controlled</li>
<li>Clean the cavity with polyacrylic acid conditioner (10–25% for 10 sec) — removes smear layer, reveals hydroxyapatite for chemical bonding; do NOT use phosphoric acid (over-etches, destroys bonding substrate)</li>
<li>Rinse and gently blot dry (leave surface damp)</li>
<li>Mix GIC per manufacturer; mix to creamy consistency — do not over-spatulate</li>
<li>Apply GIC within 45 seconds (working time) — use syringe for auto-mix capsules; inject into cavity</li>
<li>Protect from moisture for initial 3–5 min (set is immature — moisture sensitive)</li>
<li>Apply varnish, light-cured coating, or petroleum jelly immediately over set surface to protect from moisture and dehydration</li>
<li>Allow to harden fully (24h for conventional GIC)</li>
<li>Finish and polish after 24h with fine diamonds, Sof-Lex discs</li>
</ol>
<h3>Conventional GIC vs RMGIC</h3>
<ul>
<li><strong>Conventional GIC</strong>: Better fluoride release; more fragile; sensitive to moisture early; used for Class V, lining, core, ART</li>
<li><strong>RMGIC</strong>: Light-cured component → better early moisture resistance; stronger; faster handling; used as liner, orthodontic cement, pediatric restorations</li>
</ul>
<h3>ART (Atraumatic Restorative Treatment)</h3>
<p>A technique developed for low-resource settings: manual excavation of caries with hand instruments only → GIC placement (no drilling required). Evidence-based; effective for primary teeth and small lesions. GIC's self-adhesion allows placement without complex bonding protocols.</p>`,
          keyPoints: [
            'GIC conditioner: 10–25% polyacrylic acid (not phosphoric acid) — for 10 sec only',
            'Protect GIC from moisture for first 3–5 min (immature set is most moisture-sensitive)',
            'Apply petroleum jelly/varnish immediately after initial set to prevent dehydration',
            'RMGIC: light-cured = better early moisture resistance; less fluoride release than conventional',
            'ART technique: hand excavation + GIC — no drill, no electricity; ideal for field settings',
          ],
          mnemonics: [
            '"GIC = Glass in Command" → Chemical bond + Fluoride release + Cervical lesions',
            '"Polyacrylic Acid = PAA for GIC, NOT phosphoric" — key exam trap',
          ],
          clinicalRelevance: 'Using phosphoric acid (as for composite) to etch before GIC placement is incorrect — it removes too much calcium from the hydroxyapatite, destroying the substrate needed for GIC\'s chemical bond. Polyacrylic acid conditioner (10–25%) is used instead. Early moisture exposure (within first 3 min) causes GIC surface erosion.',
          vivaQuestions: [
            { q: 'Why is polyacrylic acid used as a conditioner for GIC rather than phosphoric acid?', a: 'Polyacrylic acid (10–25%) is a mild conditioner that removes the smear layer and exposes calcium ions in enamel and dentin hydroxyapatite without demineralizing the surface excessively. This leaves the calcium available for GIC\'s chemical bonding (polyacrylate chelation). Phosphoric acid over-etches — removes calcium, destroys the bonding substrate, and leaves collagen that GIC cannot bond to effectively (GIC needs mineral, not exposed collagen).' },
            { q: 'What is the ART (Atraumatic Restorative Treatment) technique?', a: 'ART is an evidence-based restorative approach where carious dentin is removed with hand excavators only (no powered equipment) and the cavity is restored with glass ionomer cement — which bonds chemically without etching protocols. It requires no electricity or compressed air, making it ideal for low-resource settings, community outreach, and patients who cannot tolerate drilling (dental phobia, disability). Particularly effective for primary teeth and small-medium cavities.' },
          ],
          relatedTopics: ['dental-cements', 'gv-black-classification', 'composite-restoration'],
          preTestQuestions: [
            { id: 'gic-rest-pre1', question: 'The conditioner used before GIC placement is:', options: ['37% phosphoric acid for 30 sec', '10–25% polyacrylic acid for 10 sec', 'Citric acid for 60 sec', 'EDTA for 1 min'], correctIndex: 1, explanation: '10–25% polyacrylic acid is the correct GIC conditioner. Applied for 10 seconds, it removes the smear layer and exposes calcium ions for GIC\'s chemical bond. Phosphoric acid is contraindicated before GIC — it over-demineralizes, removing the calcium substrate needed for bonding.' },
            { id: 'gic-rest-pre2', question: 'GIC should be protected from moisture immediately after setting because:', options: ['Moisture causes setting inhibition', 'Immature set GIC is prone to surface dissolution and erosion by moisture', 'Moisture causes fluoride loss', 'Moisture prevents light curing'], correctIndex: 1, explanation: 'In the first 3–5 minutes after mixing, conventional GIC is in the immature set stage where it is extremely sensitive to moisture. Contact with saliva or water can cause surface erosion and dissolution, compromising margins. Varnish or petroleum jelly must be applied immediately.' },
            { id: 'gic-rest-pre3', question: 'The ART (Atraumatic Restorative Treatment) technique uses:', options: ['Composite resin and total-etch adhesive', 'Amalgam with hand condensers', 'Glass ionomer cement with only hand excavation (no rotary instruments)', 'MTA and calcium hydroxide'], correctIndex: 2, explanation: 'ART involves removing soft, infected carious dentin using only hand excavators, then restoring with GIC (which adheres without complex protocols). Requires no electricity, drill, or sophisticated equipment — ideal for field/rural settings.' },
          ],
          postTestQuestions: [
            { id: 'gic-rest-post1', question: 'RMGIC is preferred over conventional GIC when:', options: ['Maximum fluoride release is the priority', 'Early moisture resistance and strength are needed (better handling)', 'The cavity needs no light curing', 'For deep cavities requiring CaOH lining'], correctIndex: 1, explanation: 'RMGIC (Resin-Modified GIC) has a light-cured resin component (HEMA) providing immediate rigidity after curing, making it less sensitive to early moisture and providing higher early strength. Preferred where handling ease and moisture resistance matter more than fluoride release.' },
            { id: 'gic-rest-post2', question: 'After GIC initial set (3–5 min), the surface should be coated with:', options: ['Composite adhesive (bonding agent)', 'Petroleum jelly, cavity varnish, or GIC surface sealant', 'Phosphoric acid for etching next layer', 'Fluoride varnish only'], correctIndex: 1, explanation: 'Immediately after initial set, the GIC surface must be covered with petroleum jelly, cavity varnish, or GC Fuji coat to: 1) prevent moisture from eroding the immature surface; 2) prevent dehydration (dehydration causes cracking of the set GIC surface).' },
            { id: 'gic-rest-post3', question: 'The primary reason GIC is preferred for Class V lesions involving root dentin is:', options: ['It is the strongest restorative material', 'Chemical adhesion to root dentin and fluoride release for caries protection', 'It is completely radiopaque', 'It can be placed without isolation'], correctIndex: 1, explanation: 'Class V (cervical/root surface) restorations: GIC chemically bonds to both root dentin and enamel without a complex bonding protocol, releases fluoride for ongoing caries protection, has a CTE close to dentin, and is well-tolerated at the gingival margin.' },
            { id: 'gic-rest-post4', question: 'Conventional GIC full mechanical properties are achieved after:', options: ['5 minutes', '1 hour', '6 hours', '24 hours'], correctIndex: 3, explanation: 'Conventional GIC achieves near-complete mechanical properties (hardness, compressive strength, chemical bond maturity) at approximately 24 hours. Before this, finishing and polishing should not be performed.' },
            { id: 'gic-rest-post5', question: 'Which clinical scenario is MOST appropriate for GIC restoration?', options: ['Class IV anterior requiring incisal edge reconstruction', 'Class I posterior molar with high occlusal stress', 'Class V cervical lesion in a patient with high caries risk', 'Class II proximal lesion in a premolar requiring interproximal contact'], correctIndex: 2, explanation: 'Class V cervical lesions in high-caries-risk patients is the ideal GIC indication — combining chemical bonding, fluoride release for caries prevention, and good adaptation to the gingival margin. GIC is not the first choice for high-stress posterior or aesthetic anterior restorations.' },
          ],
          flashcards: [
            { front: 'GIC conditioner type and time', back: '10–25% polyacrylic acid — 10 seconds (NOT phosphoric acid)' },
            { front: 'Immediate GIC protection after set', back: 'Petroleum jelly or varnish — prevents moisture erosion and dehydration cracking' },
            { front: 'ART technique materials', back: 'Hand excavators + GIC — no drill or electricity required' },
            { front: 'RMGIC advantage', back: 'Better early moisture resistance and strength due to HEMA light-cured component' },
            { front: 'GIC full setting time', back: '24 hours for maximum properties — finish/polish after this' },
            { front: 'Best use of conventional GIC', back: 'Class V lesions, high-caries-risk patients, pediatric ART, cavity liner' },
          ],
        },
        {
          slug: 'indirect-restorations',
          title: 'Indirect Restorations: Inlays, Onlays & Veneers',
          shortDescription: 'Inlay, onlay, and veneer design, indications, preparation, and cementation.',
          difficulty: 'hard',
          estimatedMinutes: 35,
          yearTag: 'BDS3',
          highYield: true,
          learningObjectives: [
            'Differentiate inlay, onlay, and overlay by coverage',
            'Describe the preparation features for a ceramic inlay',
            'Outline the indications and contraindications for porcelain veneers',
            'Identify the cementation protocol for ceramic indirect restorations',
          ],
          notes: `<h2>Indirect Restorations: Inlays, Onlays & Veneers</h2>
<h3>Definitions</h3>
<ul>
<li><strong>Inlay</strong>: Cast restoration confined within the cusp tips — does not cover cusp tips</li>
<li><strong>Onlay</strong>: Covers one or more cusp tips (protects cusps from fracture)</li>
<li><strong>Overlay</strong>: Covers all cusp tips (nearly a crown)</li>
<li><strong>Veneer</strong>: Thin ceramic/composite laminate bonded to the labial surface of an anterior tooth</li>
</ul>
<h3>Inlay Preparation Features</h3>
<ul>
<li>All walls converge occlusally (2–5° taper) — single path of insertion</li>
<li>Flat pulpal and gingival floors</li>
<li>Bevels placed at gingival and enamel margins (for ceramic) for better marginal integrity and aesthetic blending</li>
<li>No undercuts (inlay must seat/unseat in one path)</li>
<li>No dovetail (unlike amalgam) — retention from taper and cementation</li>
</ul>
<h3>Materials</h3>
<ul>
<li>Cast gold (Type III/IV): best fit, biocompatible; technique sensitive</li>
<li>Ceramic (IPS e.max, Empress): excellent aesthetics; HF etch + silane + resin cement</li>
<li>Composite (indirect): lab-fabricated; higher properties than direct composite</li>
</ul>
<h3>Porcelain Veneers</h3>
<p><strong>Indications</strong>: Discoloration (tetracycline, fluorosis, trauma), diastema closure, misshapen teeth, minor rotations (masking), tooth surface loss (enamel erosion)</p>
<p><strong>Contraindications</strong>: Heavy bruxism, minimal tooth available, poor oral hygiene, edge-to-edge bite (insufficient enamel on lingual), insufficient enamel remaining (bonding requires enamel substrate)</p>
<p><strong>Preparation</strong>: 0.3–0.5mm labial reduction; 1–1.5mm incisal reduction (for incisal overlap design); finish line in enamel (required for bonding)</p>
<p><strong>Cementation</strong>: HF acid etching of ceramic (9.5% HF 90 sec) → rinse → silane coupling agent → resin cement (light-cure or dual-cure) → bond to etched enamel with phosphoric acid etch + bonding agent</p>`,
          keyPoints: [
            'Inlay: stays within cusp tips; Onlay: covers ≥1 cusp tip; Veneer: labial laminate only',
            'Inlay prep: 2–5° taper, flat floors, no undercuts, beveled margins',
            'Ceramic inlay cementation: HF etch ceramic → silane → resin cement; etch enamel → bond',
            'Veneer: 0.3–0.5mm labial prep; must keep in enamel (bonding substrate)',
            'Veneer contraindications: bruxism, edge-to-edge bite, insufficient enamel',
          ],
          mnemonics: [
            '"IOV: In the cup = Inlay; Over one cup = Onlay; Veneer = Visual front only"',
            '"HF → Silane → Resin = Ceramic Bonding Trinity"',
          ],
          clinicalRelevance: 'Porcelain veneers bonded entirely to enamel achieve bond strengths exceeding 20 MPa and long-term success >93% at 10 years. When preparation extends into dentin, bond strength drops significantly and technique sensitivity increases. Silane coupling after HF etching is essential — without silane, the resin cannot chemically bond to the HF-treated ceramic surface.',
          vivaQuestions: [
            { q: 'What are the differences between an inlay and an onlay?', a: 'An inlay is a cast indirect restoration that fills the cavity within the cusp tips — the cusp tips themselves are not covered or restored. An onlay extends beyond the inlay to cover and protect one or more cusp tips — providing cuspal protection against fracture. Onlays are indicated when cusps are undermined by caries or existing restorations and at risk of fracture under occlusal stress.' },
            { q: 'Why must porcelain veneer preparations remain in enamel?', a: 'Resin-luted porcelain veneers achieve their strong, durable bond through micromechanical interlocking of resin into acid-etched enamel (17–25 MPa). When preparation extends into dentin, bond strength drops to 10–15 MPa, durability decreases, and the enamel bonding area is reduced. Additionally, dentin bond requires more complex protocol (primer/adhesive). Remaining in enamel maximizes bond durability and long-term veneer success.' },
          ],
          relatedTopics: ['dental-ceramics', 'adhesive-dentistry', 'cavity-preparation-principles'],
          preTestQuestions: [
            { id: 'ir-pre1', question: 'An indirect ceramic restoration that covers all cusp tips of a posterior tooth is called:', options: ['Inlay', 'Onlay', 'Overlay or 3/4 crown', 'Veneer'], correctIndex: 2, explanation: 'An overlay covers ALL cusp tips — unlike an inlay (confined within cusps) or an onlay (covers some cusp tips). It provides maximum cusp protection and approaches full crown coverage.' },
            { id: 'ir-pre2', question: 'The recommended labial reduction for a ceramic veneer preparation is:', options: ['0.1–0.2 mm', '0.3–0.5 mm', '1–2 mm (like a crown)', '2.5 mm'], correctIndex: 1, explanation: 'Ceramic veneer labial preparation: 0.3–0.5 mm reduction. This provides adequate ceramic thickness for aesthetics and strength while maximizing enamel retention for bonding. Over-reduction into dentin compromises the bond and veneer longevity.' },
            { id: 'ir-pre3', question: 'Ceramic inlay cementation protocol includes:', options: ['Sandblasting ceramic → MDP primer → resin cement', 'HF acid etch ceramic → silane coupling agent → resin cement + tooth bonding', 'Zinc phosphate luting only', 'Self-etch primer only on the ceramic'], correctIndex: 1, explanation: 'Ceramic (e.max, feldspathic) inlay bonding: 1) HF acid (4–9%) etches the ceramic surface creating microporosity; 2) Silane coupling agent chemically bonds to the silica in ceramic; 3) Resin cement (with tooth-side etch + bonding agent) provides the final adhesive bond.' },
          ],
          postTestQuestions: [
            { id: 'ir-post1', question: 'A contraindication for porcelain veneers is:', options: ['Fluorosis staining', 'Tetracycline discoloration', 'Severe bruxism', 'Diastema closure'], correctIndex: 2, explanation: 'Bruxism (teeth grinding) generates excessive occlusal forces on veneers, which are thin and brittle — leading to fracture. Bruxism is a primary contraindication; if managed with a nightguard, cases may be considered with careful planning.' },
            { id: 'ir-post2', question: 'The taper of axial walls in an inlay preparation is:', options: ['0° (parallel)', '2–5° per wall', '15–20° per wall', '45° per wall'], correctIndex: 1, explanation: '2–5° per wall is the recommended taper for inlay preparations — ensuring a definite path of insertion and withdrawal, adequate friction for cementation, and no undercuts that would prevent seating.' },
            { id: 'ir-post3', question: 'Silane coupling agent on ceramic surface after HF etching is needed because:', options: ['It provides the acid etching', 'It chemically bonds the resin to the silica glass of the etched ceramic', 'It prevents water absorption', 'It covers the HF-damaged surface'], correctIndex: 1, explanation: 'Silane coupling agent (organosilane) reacts with silanol groups on the HF-etched ceramic surface AND with the methacrylate groups in the resin cement — forming a chemical bond between the ceramic and resin. Without silane, only weak micromechanical bonding is possible.' },
            { id: 'ir-post4', question: 'An onlay differs from an inlay in that an onlay:', options: ['Is placed directly in the mouth', 'Covers and protects one or more cusp tips', 'Only covers the floor of the cavity', 'Is made only from composite'], correctIndex: 1, explanation: 'An onlay extends over and covers one or more cusps. It is indicated when cusps are undermined by caries or existing restoration and require cusp protection against fracture — compared to an inlay that stays within the cusp tips.' },
            { id: 'ir-post5', question: 'Ceramic veneers achieve the strongest adhesive bond to:', options: ['Dentin with EDTA conditioning', 'Root cementum', 'Acid-etched enamel with composite resin cement', 'Intact enamel without etching'], correctIndex: 2, explanation: 'Ceramic veneers bond strongest to acid-etched (phosphoric acid) enamel via micromechanical interlocking of resin cement — achieving 17–25 MPa. This is why veneer preparations must remain within enamel for optimal, durable bonding.' },
          ],
          flashcards: [
            { front: 'Inlay vs Onlay', back: 'Inlay: within cusp tips; Onlay: covers ≥1 cusp tip (cusp protection)' },
            { front: 'Veneer labial reduction', back: '0.3–0.5 mm; preparation must stay in enamel' },
            { front: 'Ceramic inlay bonding steps', back: 'HF etch ceramic → Silane → Resin cement; + etch tooth enamel → bond' },
            { front: 'Veneer contraindication', back: 'Bruxism, edge-to-edge occlusion, insufficient enamel' },
            { front: 'Inlay prep taper', back: '2–5° per wall — single path of insertion, no undercuts' },
            { front: 'Silane function', back: 'Couples ceramic silica to resin cement — chemical bond at ceramic interface' },
          ],
        },
        {
          slug: 'tooth-bleaching',
          title: 'Tooth Bleaching & Whitening',
          shortDescription: 'Mechanism of tooth whitening, materials, in-office and home protocols, side effects.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'BDS3',
          highYield: false,
          learningObjectives: [
            'Explain the mechanism of hydrogen peroxide tooth whitening',
            'Compare in-office vs at-home bleaching protocols',
            'List the causes of tooth discoloration and which respond to bleaching',
            'Identify the side effects of bleaching and their management',
          ],
          notes: `<h2>Tooth Bleaching & Whitening</h2>
<h3>Mechanism</h3>
<p>Hydrogen peroxide (H₂O₂) or carbamide peroxide (CP — which releases H₂O₂) penetrates enamel and dentin. H₂O₂ decomposes to release <strong>free radicals (perhydroxyl radical HO₂•)</strong> that oxidize large organic chromophore (stain) molecules into smaller, lighter-colored or colorless compounds — lightening the tooth color.</p>
<h3>Causes of Discoloration</h3>
<ul>
<li><strong>Extrinsic</strong> (surface stains — chromogenic bacteria, food, beverages, tobacco): Respond well to prophylaxis/polishing + bleaching</li>
<li><strong>Intrinsic — respond to bleaching</strong>: Aging (yellowing of dentin), mild fluorosis, post-endodontic discoloration (walking bleach), mild tetracycline staining (first/second generation — some response)</li>
<li><strong>Intrinsic — poor/no bleaching response</strong>: Severe tetracycline (gray banding — 3rd/4th degree), dentinogenesis imperfecta, enamel hypoplasia, amalgam staining, metallic restorations</li>
</ul>
<h3>Methods</h3>
<ul>
<li><strong>In-office (power bleaching)</strong>: 25–40% H₂O₂; applied by dentist; light/heat activation optional; 45–60 min sessions; faster, controlled, more sensitive</li>
<li><strong>At-home (nightguard/tray bleaching)</strong>: 10% CP (=3.35% H₂O₂) or 15–22% CP; custom tray worn 2–8h/night; 2–6 weeks; safe, effective, gold standard for overall whitening outcome</li>
<li><strong>Over-the-counter (OTC)</strong>: Whitening strips, toothpastes (low peroxide or abrasive): limited whitening; safest</li>
<li><strong>Internal (walking bleach)</strong>: For non-vital teeth; sodium perborate + distilled water placed in access cavity and sealed; replaced weekly</li>
</ul>
<h3>Side Effects and Management</h3>
<ul>
<li><strong>Tooth sensitivity</strong>: Most common; transient; from H₂O₂ penetration into dentinal tubules; managed with desensitizing agents (KNO₃ 5%, sodium fluoride), shorter wear time</li>
<li><strong>Gingival irritation</strong>: From peroxide contact; properly fitted tray minimizes</li>
<li><strong>Effect on restorations</strong>: Bleaching does not whiten existing composite or ceramic restorations — color mismatch may develop; replace restorations 2 weeks after bleaching when tooth shade has stabilized</li>
</ul>`,
          keyPoints: [
            'Mechanism: H₂O₂ free radicals oxidize organic chromophores in enamel/dentin',
            'At-home tray bleaching (10% CP): gold standard for overall whitening outcome',
            'In-office: faster (25–40% H₂O₂); at-home: safer, better long-term results',
            'Sensitivity: most common side effect; manage with potassium nitrate or fluoride',
            'Bleaching does NOT whiten composite or ceramic restorations — replace 2 weeks post-bleach',
            'Walking bleach (sodium perborate) for non-vital discolored teeth',
          ],
          mnemonics: [
            '"H₂O₂ = Free Radical Firefighter — burns away stain chromophores"',
            '"In-Office = Instant but Irritating; At-Home = Slow but Sustained"',
          ],
          clinicalRelevance: 'Replace composite restorations 2 weeks after bleaching — the whitened tooth may not match the original restoration. Bleaching cannot treat gray tetracycline banding (grade 3–4) — veneers or crowns are needed. Post-bleaching sensitivity is usually transient (24–48h) and managed with fluoride gel or desensitizers in the tray.',
          vivaQuestions: [
            { q: 'What is the mechanism of action of tooth whitening agents?', a: 'Hydrogen peroxide (H₂O₂), or carbamide peroxide which releases H₂O₂, penetrates enamel and dentin. It decomposes into free radicals (perhydroxyl radical HO₂•, and hydroxyl radical OH•). These highly reactive species oxidize large conjugated organic chromophore molecules responsible for tooth color into smaller, lighter-colored fragments — effectively bleaching the tooth from within.' },
            { q: 'What is the walking bleach technique?', a: 'Walking bleach is used for non-vital, endodontically treated discolored teeth. Sodium perborate (± 30% H₂O₂) is placed into the pulp chamber access cavity and sealed with a temporary restoration for 1–2 weeks. The bleaching agent releases H₂O₂ internally, oxidizing the stains causing the discoloration. The process is repeated weekly until the desired shade is achieved. The access cavity is then permanently restored.' },
          ],
          relatedTopics: ['composite-restoration', 'indirect-restorations', 'minimal-intervention'],
          preTestQuestions: [
            { id: 'tb-pre1', question: 'The active bleaching agent in carbamide peroxide (10%) is:', options: ['Urea', 'Hydrogen peroxide (H₂O₂) released on breakdown', 'Sodium perborate', 'Fluoride ions'], correctIndex: 1, explanation: '10% carbamide peroxide breaks down into approximately 3.35% hydrogen peroxide (the active bleaching agent) + urea. The H₂O₂ then generates free radicals that oxidize tooth chromophores.' },
            { id: 'tb-pre2', question: 'The most common side effect of tooth bleaching is:', options: ['Permanent enamel erosion', 'Gingival necrosis', 'Tooth sensitivity (transient)', 'Pulpal necrosis'], correctIndex: 2, explanation: 'Transient tooth sensitivity is the most common side effect of bleaching. H₂O₂ penetrates dentinal tubules and causes temporary sensitivity — usually resolving 24–48h after stopping treatment. Managed with desensitizing agents (KNO₃, fluoride).' },
            { id: 'tb-pre3', question: 'At-home tray bleaching typically uses:', options: ['25–40% H₂O₂ in tray for 30 min', '10% carbamide peroxide in a custom tray worn 2–8h', 'Sodium perborate sealed in access cavity', 'OTC whitening strips with 0.1% H₂O₂'], correctIndex: 1, explanation: 'At-home (nightguard/tray) bleaching uses 10–22% carbamide peroxide in a custom-fabricated thermoplastic tray worn 2–8 hours per night for 2–6 weeks. It is the evidence-based gold standard for overall bleaching effectiveness.' },
          ],
          postTestQuestions: [
            { id: 'tb-post1', question: 'Existing composite restorations in the aesthetic zone after bleaching should be replaced:', options: ['Immediately before bleaching', '2 weeks after bleaching, when tooth shade has stabilized', 'Never — bleaching whitens all materials', '6 months later'], correctIndex: 1, explanation: 'Bleaching only whitens natural tooth structure, not composite or ceramic restorations. Wait 2 weeks after bleaching for the shade to stabilize (teeth darken slightly post-bleach as organic chromophores reform), then match and replace restorations to the new tooth shade.' },
            { id: 'tb-post2', question: 'Grade 4 (severe) tetracycline staining with gray horizontal banding is best treated by:', options: ['In-office power bleaching', 'At-home tray bleaching for 3 months', 'Porcelain veneers or crowns (poor bleaching response)', 'Internal walking bleach'], correctIndex: 2, explanation: 'Severe (Grade 3–4) tetracycline staining — characterized by dark, gray or blue banding — has a very poor response to bleaching. Porcelain veneers or crowns are the appropriate treatment to mask the staining aesthetically.' },
            { id: 'tb-post3', question: 'Walking bleach technique (internal bleaching) is indicated for:', options: ['Vital teeth with aging discoloration', 'Non-vital endodontically treated discolored teeth', 'Fluorosis staining on all teeth', 'Tetracycline staining Grade 3'], correctIndex: 1, explanation: 'Walking bleach is exclusively for non-vital (endodontically treated) teeth that have discolored internally due to pulp breakdown products. Sodium perborate is sealed in the pulp chamber to bleach from within.' },
            { id: 'tb-post4', question: 'Potassium nitrate (KNO₃) in desensitizing bleaching agents works by:', options: ['Blocking dentinal tubules with calcium', 'Depolarizing pulpal nerve fibers, reducing sensitivity perception', 'Releasing fluoride to remineralize enamel', 'Oxidizing chromophores alongside peroxide'], correctIndex: 1, explanation: 'Potassium nitrate (5%) desensitizes by depolarizing (inactivating) pulpal nerve fibers — specifically A-delta pain fibers — reducing their ability to transmit pain signals. It does not seal tubules (that is calcium/fluoride\'s role).' },
            { id: 'tb-post5', question: 'Which tooth discoloration type responds BEST to bleaching?', options: ['Dentinogenesis imperfecta', 'Aging-related yellowing and mild extrinsic stains', 'Severe Grade 3 tetracycline (gray banding)', 'Enamel hypoplasia pits'], correctIndex: 1, explanation: 'Age-related yellowing (from secondary dentin formation and extrinsic chromophore accumulation) and mild extrinsic staining respond best to bleaching. These involve organic chromophores that are readily oxidized by H₂O₂ free radicals.' },
          ],
          flashcards: [
            { front: 'Bleaching mechanism', back: 'H₂O₂ free radicals oxidize organic chromophores → lighter color' },
            { front: 'At-home bleaching concentration', back: '10–22% carbamide peroxide in custom tray; 2–8h/night' },
            { front: 'Most common bleaching side effect', back: 'Transient tooth sensitivity — managed with KNO₃ or fluoride' },
            { front: 'When to replace composites after bleaching', back: '2 weeks post-bleaching (after shade stabilizes)' },
            { front: 'Walking bleach indication', back: 'Non-vital discolored tooth; sodium perborate sealed in pulp chamber' },
            { front: 'Poor bleaching response', back: 'Severe tetracycline (Grade 3–4), dentinogenesis imperfecta, enamel hypoplasia' },
          ],
        },
        {
          slug: 'minimal-intervention',
          title: 'Minimal Intervention Dentistry (MID)',
          shortDescription: 'MID principles, caries risk assessment, ICDAS, remineralization, and tooth-sparing approaches.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'BDS3',
          highYield: true,
          learningObjectives: [
            'Define Minimal Intervention Dentistry and its four core principles',
            'Use ICDAS scores to classify caries lesion severity',
            'Describe non-operative management options for early lesions',
            'Distinguish between infected and affected dentin in caries excavation',
          ],
          notes: `<h2>Minimal Intervention Dentistry (MID)</h2>
<h3>Definition and Philosophy</h3>
<p>MID is an evidence-based approach to managing caries that emphasizes:</p>
<ol>
<li><strong>Early detection</strong> of caries risk and lesions</li>
<li><strong>Prevention</strong> and remineralization of early non-cavitated lesions</li>
<li><strong>Minimal tissue removal</strong> — only diseased (infected) dentin is removed; affected dentin is preserved</li>
<li><strong>Restoration</strong> that seals and protects — adhesive materials preferred</li>
</ol>
<h3>ICDAS (International Caries Detection and Assessment System)</h3>
<ul>
<li><strong>Score 0</strong>: Sound surface</li>
<li><strong>Score 1</strong>: First visual change in enamel (visible only when dried); white/brown opacity</li>
<li><strong>Score 2</strong>: Distinct visual change in enamel (visible when wet)</li>
<li><strong>Score 3</strong>: Localized enamel breakdown (no dentin shadow)</li>
<li><strong>Score 4</strong>: Underlying dark shadow from dentin (no cavitation)</li>
<li><strong>Score 5</strong>: Distinct cavity with visible dentin (&lt;50% surface)</li>
<li><strong>Score 6</strong>: Extensive distinct cavity with visible dentin (&gt;50% surface)</li>
</ul>
<h3>Management Based on ICDAS Score</h3>
<ul>
<li>Scores 1–2: Non-operative — fluoride varnish, MI paste (CPP-ACP), oral hygiene, diet counselling, fissure sealing</li>
<li>Score 3: Consider sealing, resin infiltration (Icon — DMG), or preventive resin restoration (PRR)</li>
<li>Scores 4–6: Operative — adhesive restoration (composite/GIC). Minimal cavity preparation — only remove caries.</li>
</ul>
<h3>Infected vs Affected Dentin</h3>
<ul>
<li><strong>Infected dentin</strong>: Superficial, irreversibly denatured collagen, heavily contaminated with bacteria; MUST be removed (cannot be remineralized)</li>
<li><strong>Affected dentin</strong>: Deeper, vital collagen still intact, acid-demineralized but bacteria-free; can be <strong>remineralized; should be preserved</strong> (MID principle)</li>
</ul>
<h3>Detection Aids</h3>
<ul>
<li>Caries detector dyes (basic fuchsin, acid red): stain infected dentin — however, also stain sound dentin; used with caution</li>
<li>Fluorescence devices (DIAGNOdent): laser fluorescence; detects early occlusal caries</li>
<li>Bitewing radiographs: gold standard for interproximal caries detection</li>
</ul>`,
          keyPoints: [
            'MID: Early detect → Prevent → Minimal remove (infected only) → Seal/restore adhesively',
            'Infected dentin: bacteria-laden, collagen irreversibly denatured → MUST remove',
            'Affected dentin: demineralized but vital collagen, no bacteria → PRESERVE (can remineralize)',
            'ICDAS 1–2: non-operative; ICDAS 3: sealing/infiltration; ICDAS 4–6: operative',
            'Resin infiltration (Icon): for ICDAS 1–3 proximal/smooth surface caries; microinvasive',
          ],
          mnemonics: [
            '"MID = Minimal Injury Dentistry — detect early, save more tooth"',
            '"ICDAS 1234: Silent-Wet-Break-Shadow; 56: Cavity Exposed"',
          ],
          clinicalRelevance: 'The paradigm shift from extension-for-prevention (G.V. Black) to MID has changed cavity designs significantly. Adhesive materials (composite, GIC, RMGIC) allow conservative preparations. The use of DIAGNOdent and bitewing radiographs enables caries detection before cavitation — when remineralization is still possible.',
          vivaQuestions: [
            { q: 'What is the difference between infected and affected dentin in the context of MID?', a: 'Infected dentin is the superficial, bacteria-laden layer of carious dentin with irreversibly denatured collagen. It cannot be remineralized and must be removed. Affected dentin is the deeper layer — demineralized and softened but with intact collagen fibers and no bacteria. It can be remineralized and SHOULD be preserved under a well-sealing restoration, per MID principles.' },
            { q: 'What is resin infiltration (Icon technique) and when is it indicated?', a: 'Resin infiltration (Icon, DMG) is a microinvasive technique for ICDAS 1–3 non-cavitated smooth surface and proximal caries. After application of 15% HCl acid (to open pore system), low-viscosity resin infiltrant (TEGDMA) is applied and light-cured. The resin fills the pores of the demineralized enamel, halting caries progression and restoring optical properties. It avoids conventional cavity preparation for early lesions.' },
          ],
          relatedTopics: ['gv-black-classification', 'gic-restoration', 'caries-management'],
          preTestQuestions: [
            { id: 'mi-pre1', question: 'In MID, affected dentin should be:', options: ['Completely removed like infected dentin', 'Preserved — it can be remineralized under a sealing restoration', 'Stained blue and all removed', 'Dried and left exposed'], correctIndex: 1, explanation: 'Affected dentin (deep, demineralized, bacteria-free, intact collagen) should be PRESERVED in MID. Under a well-sealed restoration, it can remineralize and become part of healthy dentin. Only infected (superficial, bacteria-laden, denatured collagen) dentin must be excavated.' },
            { id: 'mi-pre2', question: 'ICDAS score 4 represents:', options: ['Sound surface', 'First visible enamel change', 'Distinct cavity with dentin visible', 'Dark dentin shadow seen through enamel without cavity'], correctIndex: 3, explanation: 'ICDAS 4: a dark shadow from dentin is visible through apparently intact enamel — no frank cavitation yet. This represents dentinal caries visible radiographically or through shadow without a visible cavity opening.' },
            { id: 'mi-pre3', question: 'Resin infiltration (Icon technique) is indicated for:', options: ['ICDAS 5–6 cavitated lesions', 'ICDAS 1–3 early non-cavitated proximal or smooth surface lesions', 'Root caries only', 'Caries removal in primary teeth under GA'], correctIndex: 1, explanation: 'Resin infiltration is a microinvasive technique for ICDAS 1–3 non-cavitated white spot lesions (WSL) and proximal caries — it halts progression without preparation.' },
          ],
          postTestQuestions: [
            { id: 'mi-post1', question: 'The primary goal of Minimal Intervention Dentistry is to:', options: ['Remove all soft dentin regardless of bacterial status', 'Preserve maximum tooth structure by early detection, prevention, and minimal operative intervention', 'Use only amalgam restorations', 'Replace all restorations every 5 years'], correctIndex: 1, explanation: 'MID philosophy: detect caries early → prevent or arrest with remineralization → if restoration needed, remove only infected dentin → use adhesive materials that seal without requiring retentive cavity shapes.' },
            { id: 'mi-post2', question: 'Caries detector dye stains:', options: ['Only infected dentin (completely specific)', 'Primarily infected dentin but may also stain sound dentin (not 100% specific)', 'Only bacteria in dentinal tubules', 'Affected dentin exclusively'], correctIndex: 1, explanation: 'Caries indicator dyes (basic fuchsin, acid red) were meant to selectively stain denatured collagen in infected dentin. However, they also stain some sound dentin (low specificity) — leading to unnecessary removal. They are no longer routinely recommended for selective caries removal.' },
            { id: 'mi-post3', question: 'Preventive Resin Restoration (PRR) is indicated for:', options: ['Large Class II cavities', 'Fissure caries limited to enamel with small pit involvement — seal caries and remaining fissures', 'All teeth with ICDAS score 0', 'Root caries in elderly patients'], correctIndex: 1, explanation: 'PRR: a conservative approach where minimal preparation removes only the cavitated portion of fissure caries → restored with composite or GIC → remaining fissures of the same tooth are sealed with pit and fissure sealant. Preserves sound tooth structure.' },
            { id: 'mi-post4', question: 'DIAGNOdent detects caries using:', options: ['Electrical conductance', 'Laser fluorescence of bacterial porphyrins in carious tissue', 'X-ray transmission', 'Fiber optic transillumination'], correctIndex: 1, explanation: 'DIAGNOdent uses a laser beam (655 nm) — bacterial porphyrins in carious dentin fluoresce when excited. The device measures fluorescence intensity and provides a numerical reading correlating with caries depth. Best for early occlusal caries detection.' },
            { id: 'mi-post5', question: 'Which technique is the gold standard for detecting interproximal (proximal) caries in posterior teeth?', options: ['ICDAS clinical examination', 'DIAGNOdent laser', 'Bitewing radiographs', 'Fiber optic transillumination (FOTI)'], correctIndex: 2, explanation: 'Bitewing radiographs (horizontal bite-wing) remain the gold standard for detecting interproximal caries — they can detect lesions that have reached the outer dentin layer, which are not visible clinically. Recommended every 12–18 months for high-caries-risk patients.' },
          ],
          flashcards: [
            { front: 'MID 4 principles', back: 'Detect early → Prevent/remineralize → Remove only infected dentin → Seal adhesively' },
            { front: 'Infected vs affected dentin', back: 'Infected: bacteria, denatured collagen → REMOVE; Affected: no bacteria, viable collagen → PRESERVE' },
            { front: 'ICDAS 1–2 management', back: 'Non-operative: fluoride varnish, MI paste, oral hygiene, diet advice' },
            { front: 'Resin infiltration (Icon)', back: 'ICDAS 1–3 non-cavitated lesions; HCl opens pores; TEGDMA fills them' },
            { front: 'DIAGNOdent', back: 'Laser fluorescence device — detects early occlusal caries from bacterial porphyrins' },
            { front: 'Gold standard for proximal caries', back: 'Bitewing radiographs' },
          ],
        },
        {
          slug: 'caries-management',
          title: 'Caries Detection & Risk Assessment',
          shortDescription: 'Caries etiology, risk factors, detection methods, and prevention strategies.',
          difficulty: 'medium',
          estimatedMinutes: 30,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the multifactorial etiology of dental caries (Keyes triad)',
            'Identify high-risk patients using caries risk assessment tools',
            'Compare detection methods for occlusal, proximal, and root caries',
            'Outline a comprehensive caries prevention protocol',
          ],
          notes: `<h2>Caries Detection & Risk Assessment</h2>
<h3>Etiology of Dental Caries</h3>
<p><strong>Keyes Triad (1960) — Three interacting factors</strong>:</p>
<ol>
<li><strong>Host (tooth)</strong>: Tooth morphology, enamel quality, saliva (flow, buffering capacity, antibacterials)</li>
<li><strong>Microorganism</strong>: Mutans streptococci (primary — S. mutans, S. sobrinus — initiation); Lactobacillus (progression); Actinomyces (root caries)</li>
<li><strong>Substrate (diet)</strong>: Fermentable carbohydrates (especially sucrose); frequency of consumption more important than amount</li>
</ol>
<p><strong>Newbrun added "Time"</strong> — Keyes triad must interact over sufficient time for caries to develop.</p>
<h3>Caries Risk Assessment</h3>
<p><strong>High-risk indicators</strong>: High S. mutans count, low salivary flow (xerostomia), low salivary buffer capacity, frequent sugar intake, active caries lesions, poor oral hygiene, high plaque score, no fluoride use, immunocompromised, radiation-induced xerostomia, fixed orthodontic appliances</p>
<p>Tools: <strong>CAMBRA</strong> (Caries Management by Risk Assessment — USA); <strong>Cariogram</strong> (Sweden)</p>
<h3>Detection Methods</h3>
<ul>
<li><strong>Occlusal caries</strong>: Clinical examination (explorer — soft/sticky pit; tactile), DIAGNOdent (laser fluorescence), ICDAS scoring</li>
<li><strong>Proximal caries</strong>: Bitewing radiographs (gold standard); FOTI (fiber optic transillumination); contact point examination under light</li>
<li><strong>Smooth surface caries</strong>: Direct visual with drying, ICDAS criteria</li>
<li><strong>Root caries</strong>: Clinical probing (soft/leathery texture), ICDAS root surface codes; Actinomyces are primary pathogens</li>
</ul>
<h3>Prevention</h3>
<ul>
<li>Fluoride: toothpaste (1000–5000 ppm), varnish (22,600 ppm NaF — 22.6%), rinses, systemic supplements for high-risk</li>
<li>Fissure sealants (resin-based): for high-risk patients/pit and fissure caries prevention</li>
<li>Diet counseling: reduce frequency of fermentable carbohydrate intake</li>
<li>Xylitol: inhibits S. mutans; non-fermentable by cariogenic bacteria</li>
<li>CPP-ACP (MI Paste/GC Tooth Mousse): calcium phosphate remineralization; especially for white spot lesions</li>
</ul>`,
          keyPoints: [
            'Keyes triad: Host + Microorganism + Substrate (diet) — all three needed for caries',
            'S. mutans: primary caries initiator; Lactobacillus: progression; Actinomyces: root caries',
            'Sucrose: most cariogenic dietary factor; frequency > quantity',
            'Bitewing radiographs: gold standard for proximal caries',
            'Fluoride varnish (22,600 ppm): highest concentration for topical fluoride application',
            'Xylitol: non-fermentable; inhibits S. mutans; anti-caries sugar substitute',
          ],
          mnemonics: [
            '"HOST-MICRO-DIET = The Keyes Trio" + Time (Newbrun)',
            '"Sucrose = King Caries, Xylitol = Caries Killer"',
          ],
          clinicalRelevance: 'High-caries-risk patients (xerostomia from medications, radiation therapy, Sjögren\'s) need aggressive prevention: high-fluoride prescription toothpaste (5000 ppm), 6-monthly fluoride varnish applications, MI paste, and frequent recall. S. mutans colonization of a child by the primary caregiver occurs in the "window of infectivity" (19–31 months).',
          vivaQuestions: [
            { q: 'What is the role of saliva in caries prevention?', a: 'Saliva is the most important host defense against caries: 1) Mechanical cleansing — washes away food debris and bacteria; 2) Buffer capacity — bicarbonate system neutralizes plaque acids (pH rises back above 5.5); 3) Antimicrobials — lysozyme, lactoferrin, IgA, peroxidase system; 4) Remineralization — supersaturated with calcium and phosphate, actively remineralizes early lesions; 5) Pellicle formation — protective coating over teeth. Xerostomia (dry mouth) severely increases caries risk.' },
            { q: 'Why is sucrose more cariogenic than other sugars?', a: 'Sucrose is uniquely cariogenic because: 1) S. mutans and S. sobrinus have glucosyltransferase enzymes that convert sucrose specifically into sticky, insoluble glucans (extracellular matrix of biofilm) — these glucans allow bacteria to adhere tightly to tooth surfaces and resist salivary clearance; 2) Both glucose and fructose components are readily fermented to lactic acid. No other sugar can be used to make these specific glucan polymers — making sucrose the most cariogenic dietary carbohydrate.' },
          ],
          relatedTopics: ['minimal-intervention', 'gv-black-classification', 'gic-restoration'],
          preTestQuestions: [
            { id: 'cm-pre1', question: 'The primary pathogen responsible for initiation of dental caries is:', options: ['Lactobacillus acidophilus', 'Actinomyces viscosus', 'Streptococcus mutans', 'Porphyromonas gingivalis'], correctIndex: 2, explanation: 'Streptococcus mutans (and S. sobrinus) are the primary caries-initiating bacteria. They are highly acidogenic (produce lactic acid from fermentable carbohydrates) and aciduric (survive at low pH), and produce glucans for biofilm adhesion.' },
            { id: 'cm-pre2', question: 'According to Keyes triad, which three factors are essential for dental caries?', options: ['Bacteria, saliva, and fluoride', 'Host, microorganism, and substrate (diet)', 'Enamel, dentin, and pulp', 'Plaque, calculus, and gingival disease'], correctIndex: 1, explanation: 'Keyes triad (1960): dental caries requires all three factors simultaneously — a susceptible host (tooth), cariogenic microorganisms, and a fermentable substrate (diet). Remove any one factor and caries will not progress.' },
            { id: 'cm-pre3', question: 'The most cariogenic dietary sugar is:', options: ['Fructose', 'Glucose', 'Sucrose', 'Sorbitol'], correctIndex: 2, explanation: 'Sucrose is the most cariogenic sugar — S. mutans uses sucrose SPECIFICALLY to synthesize insoluble glucans (plaque matrix) via glucosyltransferases. Sucrose provides both metabolic energy and structural material for the cariogenic biofilm.' },
          ],
          postTestQuestions: [
            { id: 'cm-post1', question: 'Xylitol prevents caries primarily because:', options: ['It kills S. mutans directly', 'It is non-fermentable by cariogenic bacteria; inhibits S. mutans metabolism and adhesion', 'It remineralizes enamel directly', 'It is sweeter than sucrose'], correctIndex: 1, explanation: 'Xylitol is a 5-carbon sugar alcohol that cariogenic bacteria (S. mutans) cannot ferment into acid. Additionally, xylitol forms a xylitol-5-phosphate compound inside S. mutans that starves the bacteria and inhibits their adhesion and acid production — reducing S. mutans counts with habitual use.' },
            { id: 'cm-post2', question: 'Root caries is primarily associated with which pathogen?', options: ['Streptococcus mutans', 'Lactobacillus', 'Actinomyces viscosus/naeslundii', 'Candida albicans'], correctIndex: 2, explanation: 'Actinomyces species (A. viscosus, A. naeslundii) are the primary pathogens in root caries — they colonize exposed root cementum and dentin, produce acid at lower fermentable carbohydrate concentrations than S. mutans, and are adapted to the oral environment of the gingival sulcus.' },
            { id: 'cm-post3', question: 'The fluoride concentration in prescription high-fluoride toothpaste for high-risk patients is:', options: ['500 ppm', '1000–1500 ppm', '5000 ppm', '22,600 ppm'], correctIndex: 2, explanation: 'Prescription high-fluoride toothpaste contains 5000 ppm (0.5%) fluoride — recommended for high-caries-risk patients (xerostomia, radiation, orthodontics). Standard adult toothpaste is 1000–1500 ppm.' },
            { id: 'cm-post4', question: 'The "window of infectivity" for S. mutans colonization in children is approximately:', options: ['At birth to 6 months', '6–12 months (teething)', '19–31 months (primary dentition period)', 'At 6 years (first permanent molar eruption)'], correctIndex: 2, explanation: 'The window of infectivity (Caufield, 1993): S. mutans transmission from primary caregiver to child most commonly occurs between 19–31 months, when primary molars erupt and create new retentive surfaces. Reducing caregiver S. mutans load (xylitol, proper dental care) during this period reduces child caries risk.' },
            { id: 'cm-post5', question: 'Fluoride varnish concentration used clinically is:', options: ['1000 ppm', '2500 ppm', '5000 ppm', '22,600 ppm (5% NaF)'], correctIndex: 3, explanation: 'Clinical fluoride varnish (e.g., Duraphat) contains 5% sodium fluoride = 22,600 ppm fluoride. The high concentration is safe because only a small volume (~0.25–0.5 mL) is applied, and the varnish slowly releases fluoride over 24–48 hours at the tooth surface.' },
          ],
          flashcards: [
            { front: 'Keyes triad', back: 'Host + Microorganism + Substrate (diet) + Time (Newbrun)' },
            { front: 'Primary caries initiator', back: 'Streptococcus mutans (S. mutans, S. sobrinus)' },
            { front: 'Root caries pathogen', back: 'Actinomyces viscosus/naeslundii' },
            { front: 'Window of infectivity', back: '19–31 months — S. mutans transmission from caregiver to child' },
            { front: 'Fluoride varnish concentration', back: '22,600 ppm (5% NaF) — applied topically in small volumes' },
            { front: 'Xylitol mechanism', back: 'Non-fermentable; inhibits S. mutans metabolism and biofilm adhesion' },
          ],
        },
      ],
    },
  ],
};
