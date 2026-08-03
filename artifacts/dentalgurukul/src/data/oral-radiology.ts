import { Subject } from "./subjects";

export const oralRadiologySubject: Subject = {
  slug: "oral-radiology",
  title: "Oral Radiology",
  units: [
    {
      id: "orrad-u1",
      title: "Basics of Dental Radiography",
      topics: [
        {
          slug: "xray-physics",
          title: "X-ray Physics & Radiation Biology",
          shortDescription: "Production of X-rays, properties, units, radiation biology and protection",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Describe how dental X-rays are produced in an X-ray tube",
            "List properties of X-rays",
            "Define units of radiation: roentgen, rad, rem, Sv, Gray",
            "Explain radiation biology: deterministic and stochastic effects",
            "Describe principles of radiation protection (ALARA)"
          ],
          notes: `<h2>X-ray Physics</h2>
<h3>X-ray Tube Components</h3>
<ul>
  <li><strong>Cathode</strong>: tungsten filament (thermionic emission of electrons)</li>
  <li><strong>Anode</strong>: tungsten target on copper rod; positive potential</li>
  <li><strong>Glass envelope</strong>: hard vacuum</li>
  <li><strong>Lead housing</strong>: shields scatter; aluminium filter removes soft (long-wavelength) X-rays</li>
</ul>
<h3>Production of X-rays</h3>
<p>Electrons accelerated by kVp strike tungsten anode → two processes:</p>
<ol>
  <li><strong>Bremsstrahlung (braking radiation)</strong> — 70–80% of X-rays; electrons decelerate near nucleus; produce continuous spectrum</li>
  <li><strong>Characteristic radiation</strong> — electrons eject inner-shell electron (K-shell); outer electron fills vacancy → X-ray of characteristic energy; occurs above threshold kVp (~70 kV for W)</li>
</ol>
<h3>Properties of X-rays</h3>
<ul>
  <li>Electromagnetic radiation; travel at speed of light</li>
  <li>No mass, no charge</li>
  <li>Short wavelength (0.01–0.1 nm)</li>
  <li>Cannot be focused by lenses</li>
  <li>Penetrate matter; degree depends on density and atomic number</li>
  <li>Cause ionisation</li>
  <li>Affect photographic film (black density)</li>
  <li>Cause fluorescence</li>
  <li>Travel in straight lines (diverge from point source)</li>
</ul>
<h3>Radiation Quantities & Units</h3>
<table border="1" cellpadding="4">
  <tr><th>Quantity</th><th>Old Unit</th><th>SI Unit</th><th>Definition</th></tr>
  <tr><td>Exposure</td><td>Roentgen (R)</td><td>C/kg</td><td>Ionisation in air</td></tr>
  <tr><td>Absorbed dose</td><td>rad</td><td>Gray (Gy) = 1 J/kg</td><td>Energy deposited per unit mass</td></tr>
  <tr><td>Equivalent dose</td><td>rem</td><td>Sievert (Sv)</td><td>Absorbed dose × radiation weighting factor (W_R=1 for X-rays)</td></tr>
  <tr><td>Effective dose</td><td>rem</td><td>Sievert (Sv)</td><td>Equivalent dose × tissue weighting factor; accounts for radiosensitivity of organs</td></tr>
</table>
<h3>Radiation Biology</h3>
<h4>Direct vs Indirect Effects</h4>
<ul>
  <li><strong>Direct</strong>: X-ray photon directly ionises DNA</li>
  <li><strong>Indirect</strong>: X-ray ionises water → hydroxyl radicals (OH•) → DNA damage (70–80% of radiation damage)</li>
</ul>
<h4>Cell Radiosensitivity — Bergonié and Tribondeau Law</h4>
<p>Most radiosensitive: rapidly dividing cells, undifferentiated cells, cells with high metabolic rate.</p>
<p>Order: lymphocytes > erythrocytes (normoblasts) > skin cells > GI epithelium > reproductive cells > bone marrow > nerve, muscle (least sensitive)</p>
<h4>Effects of Radiation</h4>
<ul>
  <li><strong>Deterministic (threshold) effects</strong>: occur above threshold dose; severity ↑ with dose; e.g., erythema, cataract, bone marrow suppression, radiation mucositis</li>
  <li><strong>Stochastic (non-threshold) effects</strong>: no safe threshold; probability ↑ with dose; severity independent of dose; e.g., leukaemia, malignancy, hereditary effects</li>
</ul>
<h3>Radiation Protection — ALARA Principle</h3>
<p><strong>ALARA</strong>: As Low As Reasonably Achievable.</p>
<ul>
  <li><strong>Justification</strong>: benefit > risk</li>
  <li><strong>Optimisation</strong>: ALARA; dose reduction techniques</li>
  <li><strong>Dose limitation</strong>: maximum permissible dose (MPD)</li>
</ul>
<h4>MPD Values (ICRP)</h4>
<ul>
  <li>Occupational worker: 50 mSv/year; 20 mSv/year averaged over 5 years</li>
  <li>General public: 1 mSv/year</li>
  <li>Pregnant worker: 1 mSv to fetus during gestation</li>
</ul>
<h4>Radiation Reduction Methods</h4>
<ul>
  <li>Fast speed film (E or F speed) or digital sensors</li>
  <li>Rectangular collimation</li>
  <li>Aluminium filtration (2.5 mm for >70 kVp)</li>
  <li>Long target-object distance (long PID)</li>
  <li>Lead apron with thyroid collar for patients</li>
  <li>Operator stands ≥6 feet or behind protective barrier</li>
</ul>`,
          keyPoints: [
            "Bremsstrahlung produces majority (70–80%) of X-ray photons",
            "Indirect effect via OH• radicals accounts for 70–80% of radiation damage",
            "Lymphocytes are the most radiosensitive cells",
            "Stochastic effects (cancer) have no threshold dose",
            "MPD for occupational workers: 20 mSv/year (averaged over 5 years)",
            "ALARA: As Low As Reasonably Achievable"
          ],
          mnemonics: [
            "ALARA = Always Look At Radiation Amount",
            "B&T Law: Radiosensitivity ∝ Mitosis rate and inversely ∝ differentiation",
            "Gray = absorbed dose (G for Ground level — energy actually absorbed)"
          ],
          clinicalRelevance: "Dental radiographs are the most common source of medical X-ray exposure to the population. Proper collimation, fast sensors, and lead aprons minimise patient dose. Pregnant patients should be shielded; radiographs are not absolutely contraindicated but should follow ALARA. Understanding radiation biology helps explain post-radiation complications like xerostomia and osteoradionecrosis.",
          vivaQuestions: [
            { q: "What is Bremsstrahlung radiation?", a: "Braking radiation produced when high-energy electrons are decelerated by the strong electric field of the tungsten nucleus. It produces a continuous spectrum of X-ray energies and constitutes 70–80% of dental X-ray photons." },
            { q: "Differentiate deterministic and stochastic radiation effects.", a: "Deterministic: have a threshold dose; severity increases with dose (e.g., erythema, cataract, mucositis). Stochastic: no safe threshold; probability increases with dose; severity does not depend on dose (e.g., radiation-induced cancer, leukaemia)." },
            { q: "What is the most radiosensitive cell?", a: "Lymphocytes are the most radiosensitive cells, followed by normoblasts, spermatogonia, and intestinal crypt cells (Bergonié and Tribondeau law: radiosensitivity ↑ with mitotic rate and ↓ with differentiation)." },
            { q: "What is ALARA?", a: "As Low As Reasonably Achievable — the guiding principle of radiation protection. It involves using the minimum radiation dose necessary to obtain diagnostically acceptable images through proper technique, collimation, filtration, fast sensors, and protective shielding." }
          ],
          relatedTopics: ["periapical-radiography", "panoramic-radiography"],
          preTestQuestions: [
            {
              id: "orrad-xp-pre1",
              question: "The majority of X-ray photons produced in a dental X-ray tube are by:",
              options: ["Characteristic radiation", "Bremsstrahlung radiation", "Compton scatter", "Photoelectric effect"],
              correctIndex: 1,
              explanation: "Bremsstrahlung (braking) radiation accounts for 70–80% of photons; characteristic radiation requires threshold kVp and contributes less."
            }
          ],
          postTestQuestions: [
            {
              id: "orrad-xp-post1",
              question: "Stochastic radiation effects differ from deterministic effects in that they:",
              options: ["Have a defined threshold dose", "Increase in severity with dose", "Have no safe threshold dose", "Are always reversible"],
              correctIndex: 2,
              explanation: "Stochastic effects (cancer induction, genetic mutations) have no threshold — any dose carries some risk; probability but not severity increases with dose."
            },
            {
              id: "orrad-xp-post2",
              question: "The SI unit of equivalent dose is:",
              options: ["Gray", "Roentgen", "Sievert", "Rad"],
              correctIndex: 2,
              explanation: "Sievert (Sv) is the SI unit of equivalent and effective dose. For X-rays (W_R = 1), 1 Gy = 1 Sv."
            }
          ],
          flashcards: [
            { front: "Bremsstrahlung radiation?", back: "Braking radiation from electron deceleration near nucleus; continuous spectrum; 70–80% of X-rays" },
            { front: "Most radiosensitive cell?", back: "Lymphocytes" },
            { front: "ALARA stands for?", back: "As Low As Reasonably Achievable" },
            { front: "Gray (Gy) is unit of?", back: "Absorbed dose (1 Gy = 1 J/kg)" },
            { front: "Sievert (Sv) is unit of?", back: "Equivalent dose and effective dose" }
          ]
        },
        {
          slug: "periapical-radiography",
          title: "Intraoral Radiography Techniques",
          shortDescription: "Paralleling, bisecting angle, bitewing, and occlusal radiographic techniques",
          difficulty: "easy",
          estimatedMinutes: 40,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Describe the paralleling (long cone) technique",
            "Describe the bisecting angle technique",
            "Compare advantages and disadvantages of each",
            "Explain bitewing radiography indications",
            "Describe occlusal radiography"
          ],
          notes: `<h2>Intraoral Radiographic Techniques</h2>
<h3>1. Paralleling Technique (Long Cone / Right Angle Technique)</h3>
<p><strong>Principle</strong>: Film/sensor is placed parallel to the long axis of the tooth; X-ray beam is directed perpendicular to both the film and tooth.</p>
<ul>
  <li>Requires film holders (XCP, RINN, Dentsply holders)</li>
  <li>Long target-film distance (40 cm) reduces image magnification</li>
  <li>Most accurate technique — minimal distortion</li>
  <li>Difficult in patients with shallow palate, tori, or low vault</li>
  <li><strong>Advantages</strong>: accurate representation of bone levels, no distortion, reproducible</li>
  <li><strong>Disadvantages</strong>: film holders required, uncomfortable for some patients</li>
</ul>
<h3>2. Bisecting Angle Technique (Short Cone / Isometry)</h3>
<p><strong>Principle</strong> (Cieszynski's rule of isometry): The X-ray beam is directed perpendicular to the bisector of the angle formed between the tooth long axis and the film plane.</p>
<ul>
  <li>Film is placed as close to the tooth as possible</li>
  <li>Short target-film distance (20 cm)</li>
  <li><strong>Errors</strong>: Foreshortening (too steep angle — beam more perpendicular to tooth), Elongation (too flat angle — beam more perpendicular to film)</li>
  <li><strong>Advantages</strong>: no film holders needed, more comfortable</li>
  <li><strong>Disadvantages</strong>: more distortion, not reproducible</li>
</ul>
<h3>3. Bitewing Radiography</h3>
<p>Used to detect interproximal caries (earliest detection), secondary caries under restorations, and crestal bone levels.</p>
<ul>
  <li>Film/sensor placed with tab; patient bites on the tab</li>
  <li>Beam directed at +8° to +10° vertical angulation</li>
  <li>Detects caries before clinical detection in many cases</li>
  <li>Shows crowns of maxillary and mandibular posterior teeth simultaneously</li>
</ul>
<h3>4. Occlusal Radiography</h3>
<p>Used for: salivary calculi, floor of mouth pathology, upper anterior (maxillary anterior occlusal for nasopalatine cyst), mandibular cross-sectional view, fractures.</p>
<ul>
  <li>Film/sensor placed on occlusal plane, patient occludes gently</li>
  <li>Types: topographic (vertex), cross-sectional</li>
</ul>
<h3>Common Radiographic Errors</h3>
<table border="1" cellpadding="4">
  <tr><th>Error</th><th>Cause</th><th>Appearance</th></tr>
  <tr><td>Foreshortening</td><td>Excessive vertical angulation</td><td>Teeth appear shorter</td></tr>
  <tr><td>Elongation</td><td>Insufficient vertical angulation</td><td>Teeth appear longer</td></tr>
  <tr><td>Cone-cutting</td><td>PID not centred on film</td><td>Clear (unexposed) area at corner/edge</td></tr>
  <tr><td>Blurring</td><td>Movement during exposure</td><td>Fuzzy image</td></tr>
  <tr><td>Double exposure</td><td>Film exposed twice</td><td>Overlapping images</td></tr>
  <tr><td>Reticulation</td><td>Extreme temperature changes in processing</td><td>Cracked/cratered appearance</td></tr>
</table>`,
          keyPoints: [
            "Paralleling technique: film parallel to tooth, beam perpendicular — most accurate",
            "Bisecting angle: beam perpendicular to bisector of film-tooth angle",
            "Foreshortening = excessive vertical angulation",
            "Elongation = insufficient vertical angulation",
            "Bitewing: best for detecting interproximal caries",
            "Occlusal radiograph: salivary stones, midpalatal suture, floor of mouth"
          ],
          mnemonics: [
            "FE for errors: Flat = Elongation, Excessive = Foreshortening",
            "Paralleling = Parallel film + Perpendicular beam = Perfect (least distortion)",
            "Bitewing = Bites on the tab; shows Both jaws at once"
          ],
          clinicalRelevance: "Periapical radiographs are essential for diagnosing periapical pathology, root morphology, bone levels, and post-RCT assessment. Bitewing radiographs are the standard of care for detecting approximal caries in posterior teeth. Digital radiography reduces radiation dose by 50–80% compared to conventional film.",
          vivaQuestions: [
            { q: "Explain the paralleling technique and its advantages.", a: "Film placed parallel to the tooth long axis; beam directed perpendicular to both film and tooth; long cone (40 cm). Advantages: minimal distortion, accurate bone level representation, reproducible for comparison." },
            { q: "What is the principle of the bisecting angle technique?", a: "Based on Cieszynski's rule of isometry: the beam is directed perpendicular to the bisector of the angle formed between the film and the tooth. This theoretically produces an image equal in length to the actual tooth." },
            { q: "What causes foreshortening and elongation?", a: "Foreshortening: excessive vertical angulation (beam too steep, more perpendicular to tooth). Elongation: insufficient vertical angulation (beam too flat, more perpendicular to film)." },
            { q: "What is the best radiographic technique to detect interproximal caries?", a: "Bitewing radiography — it shows the crowns of both maxillary and mandibular posterior teeth and is the gold standard for detecting interproximal (approximal) caries, often before clinical detection." }
          ],
          relatedTopics: ["panoramic-radiography", "xray-physics"],
          preTestQuestions: [
            {
              id: "orrad-pr-pre1",
              question: "Foreshortening of a radiographic image is caused by:",
              options: ["Insufficient vertical angulation", "Excessive vertical angulation", "Wrong horizontal angulation", "Film bending"],
              correctIndex: 1,
              explanation: "Excessive vertical angulation directs the beam more perpendicular to the tooth axis, making the image shorter than the actual tooth (foreshortening)."
            }
          ],
          postTestQuestions: [
            {
              id: "orrad-pr-post1",
              question: "Which intraoral radiograph is best for detecting interproximal caries?",
              options: ["Periapical", "Bitewing", "Occlusal", "CBCT"],
              correctIndex: 1,
              explanation: "Bitewing radiographs show both arches simultaneously with no superimposition of the furcation area, making them ideal for interproximal caries detection."
            },
            {
              id: "orrad-pr-post2",
              question: "The paralleling technique uses what film-tooth relationship?",
              options: ["Film parallel to tooth, beam at bisector angle", "Film parallel to tooth, beam perpendicular to both", "Film at bisector angle, beam perpendicular to film", "Film and beam both at bisector angle"],
              correctIndex: 1,
              explanation: "In the paralleling technique, the film is placed parallel to the long axis of the tooth and the beam is directed perpendicular to both the tooth and the film."
            }
          ],
          flashcards: [
            { front: "Paralleling technique principle?", back: "Film parallel to tooth; beam perpendicular to both — minimal distortion" },
            { front: "Bisecting angle principle?", back: "Beam perpendicular to bisector of film-tooth angle (Cieszynski's rule)" },
            { front: "Cause of foreshortening?", back: "Excessive vertical angulation" },
            { front: "Best view for interproximal caries?", back: "Bitewing radiograph" },
            { front: "Occlusal radiograph used for?", back: "Salivary calculi, floor of mouth, maxillary midline fractures, nasopalatine cyst" }
          ]
        }
      ]
    },
    {
      id: "orrad-u2",
      title: "Panoramic & Advanced Imaging",
      topics: [
        {
          slug: "panoramic-radiography",
          title: "Panoramic Radiography (OPG)",
          shortDescription: "Principles of pantomography, indications, limitations, and errors",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Explain the principle of rotational panoramic radiography",
            "List indications and contraindications",
            "Identify common panoramic errors",
            "Describe the ghost image phenomenon",
            "List normal anatomical landmarks on OPG"
          ],
          notes: `<h2>Panoramic Radiography (OPG/Pantomogram)</h2>
<h3>Principle</h3>
<p>Rotational panoramic radiography (pantomography) uses a narrow slit beam and a moving X-ray source and receptor rotating simultaneously around the patient's head. Based on the principle of <strong>tomography</strong> (layer imaging) combined with rotation — only a focal trough (curved image layer) is in focus.</p>
<h3>Components</h3>
<ul>
  <li>Rotating tubehead + receptor arm</li>
  <li>Patient sits/stands in centre of rotation</li>
  <li>Bite block aligns teeth edge-to-edge</li>
  <li>Chin rest and head positioner</li>
</ul>
<h3>Indications</h3>
<ul>
  <li>Assessment of third molar impactions</li>
  <li>Screening for jaw pathology (cysts, tumours)</li>
  <li>Orthodontic treatment planning</li>
  <li>Implant pre-assessment (with CBCT for definitive planning)</li>
  <li>Assessment of facial fractures</li>
  <li>Evaluation of temporomandibular joints (limited)</li>
  <li>Paediatric patients — reduced individual periapical X-rays needed</li>
</ul>
<h3>Limitations</h3>
<ul>
  <li>Limited detail compared to periapical radiographs</li>
  <li>Only one image layer (focal trough) is sharp</li>
  <li>Ghost images of contralateral structures</li>
  <li>Distortion (up to 20–25% magnification)</li>
  <li>Not useful for detecting early interproximal caries</li>
  <li>Airway and cervical spine may create superimposition</li>
</ul>
<h3>Panoramic Errors</h3>
<table border="1" cellpadding="4">
  <tr><th>Error</th><th>Cause</th><th>Appearance</th></tr>
  <tr><td>Smile/frown curve</td><td>Chin too high (smile) or too low (frown)</td><td>Occlusal plane curves up/down</td></tr>
  <tr><td>Anterior blurring/narrowing</td><td>Tongue not on palate / teeth in front of focal trough</td><td>Anterior teeth blurred, appear narrow</td></tr>
  <tr><td>Ghost image</td><td>Bilateral dense structures (spine, hyoid, earrings)</td><td>Blurred, magnified image on contralateral side higher up</td></tr>
  <tr><td>Cervical ghost</td><td>Cervical spine superimposition</td><td>Radiopacity over anterior mandible</td></tr>
  <tr><td>Head rotation</td><td>Patient head rotated</td><td>One side magnified, one side compressed</td></tr>
  <tr><td>Double image</td><td>Patient movement</td><td>Step in image</td></tr>
</table>
<h3>Ghost Image</h3>
<p>Any dense bilateral structure (earrings, vertebral column, hyoid bone) can produce a ghost image. Ghost characteristics:</p>
<ul>
  <li>Appears on the <strong>opposite side</strong> from the real object</li>
  <li>Located <strong>higher</strong> than the real object</li>
  <li>More <strong>blurred and magnified</strong></li>
</ul>
<h3>Normal OPG Anatomy</h3>
<p>Key structures: maxillary sinus, nasal cavity, inferior turbinate, hard palate, nasopalatine canal, mental foramen, inferior alveolar canal, coronoid process, condyle, articular eminence, styloid process, hyoid bone, soft tissue shadow of tongue/palate.</p>`,
          keyPoints: [
            "OPG uses rotational tomography — only focal trough layer is sharp",
            "Ghost image: opposite side, higher, more blurred and magnified",
            "Smile curve = chin too high; frown curve = chin too low",
            "OPG magnification ~20–25%; cannot be used for accurate measurements without correction",
            "Best view for assessing third molar impactions and jaw pathology",
            "Not suitable for detecting interproximal caries"
          ],
          mnemonics: [
            "Ghost = Goes Higher, Opposite, Soft Texture (blurred)",
            "Smile = Chin up; Frown = Chin down",
            "PATS for OPG indications: Pathology screening, Asymmetry, Third molars, Surgery planning"
          ],
          clinicalRelevance: "OPG is the most common radiograph taken in dental practice for comprehensive jaw assessment. It guides third molar removal decisions, implant planning, and orthodontic treatment. Understanding errors prevents misdiagnosis — e.g., confusing a ghost image with a real lesion, or missing anterior pathology due to blurring.",
          vivaQuestions: [
            { q: "What is the principle of panoramic radiography?", a: "Rotational tomography: the X-ray source and film/receptor rotate around the patient in opposite directions while a narrow slit beam passes through the patient. Only the focal trough (curved image layer) is in sharp focus; structures outside this plane are blurred." },
            { q: "Describe the characteristics of a ghost image on OPG.", a: "A ghost image of a dense bilateral structure appears: (1) on the contralateral side from the real structure, (2) at a higher position, and (3) more blurred and magnified than the real structure. Common examples: earrings, cervical vertebrae, hyoid bone." },
            { q: "What causes a 'smile' and 'frown' curve on a panoramic radiograph?", a: "Smile (reversed occlusal curve): chin positioned too high → teeth above focal trough. Frown (exaggerated smile-shaped downward arc): chin too low → teeth below focal trough." },
            { q: "List the limitations of panoramic radiography.", a: "Limited resolution vs periapical; only one focal layer is sharp; ghost images; 20–25% magnification distortion; cannot detect early interproximal caries; spine superimposition on anterior region." }
          ],
          relatedTopics: ["cbct-imaging", "periapical-radiography"],
          preTestQuestions: [
            {
              id: "orrad-opg-pre1",
              question: "A ghost image on OPG appears:",
              options: ["On the same side, same height", "On the opposite side, lower", "On the opposite side, higher and more blurred", "On the same side, higher"],
              correctIndex: 2,
              explanation: "Ghost images appear on the side opposite to the causative structure, at a higher level, and are more blurred and magnified than the real structure."
            }
          ],
          postTestQuestions: [
            {
              id: "orrad-opg-post1",
              question: "A 'smile curve' on OPG is caused by:",
              options: ["Chin positioned too low", "Head tilted laterally", "Chin positioned too high", "Patient movement"],
              correctIndex: 2,
              explanation: "When the chin is positioned too high, the occlusal plane tilts upward anteriorly, creating a smile-shaped curve."
            },
            {
              id: "orrad-opg-post2",
              question: "OPG is most useful for evaluating:",
              options: ["Interproximal caries", "Third molar impactions and jaw pathology", "Periodontal bone loss in detail", "Early periapical lesions"],
              correctIndex: 1,
              explanation: "OPG provides a panoramic view ideal for third molar position, jaw cysts/tumours, and overall maxillofacial assessment, but lacks the detail of periapical radiographs."
            }
          ],
          flashcards: [
            { front: "OPG principle?", back: "Rotational tomography — only focal trough in sharp focus" },
            { front: "Ghost image characteristics?", back: "Opposite side, higher, more blurred and magnified" },
            { front: "Smile curve cause?", back: "Chin too high" },
            { front: "Frown curve cause?", back: "Chin too low" },
            { front: "OPG magnification?", back: "~20–25%" }
          ]
        },
        {
          slug: "cbct-imaging",
          title: "CBCT in Dentistry",
          shortDescription: "Cone beam CT principles, applications, and comparison with medical CT",
          difficulty: "hard",
          estimatedMinutes: 40,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Explain the principle of CBCT",
            "Compare CBCT and medical MDCT",
            "List applications in implantology, orthodontics, endodontics",
            "Discuss radiation dose and justification",
            "Identify artefacts in CBCT"
          ],
          notes: `<h2>Cone Beam CT (CBCT)</h2>
<h3>Principle</h3>
<p>CBCT uses a <strong>cone-shaped X-ray beam</strong> and a 2D area detector that rotate ~180–360° around the patient. A single rotation captures enough projections for 3D reconstruction using filtered back projection or iterative algorithms.</p>
<h3>CBCT vs Medical CT (MDCT)</h3>
<table border="1" cellpadding="4">
  <tr><th>Feature</th><th>CBCT</th><th>Medical CT (MDCT)</th></tr>
  <tr><td>Beam shape</td><td>Cone</td><td>Fan</td></tr>
  <tr><td>Detector</td><td>2D flat panel</td><td>Multiple rows of linear detectors</td></tr>
  <tr><td>Radiation dose</td><td>Lower (11–674 µSv)</td><td>Higher (250–3000 µSv)</td></tr>
  <tr><td>Resolution</td><td>Better (0.07–0.4 mm voxel)</td><td>Less (0.5–1 mm voxel)</td></tr>
  <tr><td>Soft tissue</td><td>Poor</td><td>Excellent</td></tr>
  <tr><td>Cost</td><td>Lower</td><td>Higher</td></tr>
  <tr><td>Scan time</td><td>10–40 seconds</td><td>Seconds per rotation</td></tr>
  <tr><td>Field of view</td><td>Variable (3–24 cm)</td><td>Large (whole body)</td></tr>
</table>
<h3>Applications in Dentistry</h3>
<ul>
  <li><strong>Implantology</strong>: bone volume, density, proximity to nerve (most common indication); pre-implant planning</li>
  <li><strong>Endodontics</strong>: root canal morphology, extra canals, root fractures, periapical pathology not seen on 2D</li>
  <li><strong>Orthodontics</strong>: impacted canines (exact position), skeletal analysis, cleft palate assessment</li>
  <li><strong>Oral surgery</strong>: third molar proximity to IAN, pathology extent</li>
  <li><strong>Periodontics</strong>: bone defects (3D), furcation involvement</li>
  <li><strong>TMJ</strong>: bony morphology, condylar changes</li>
  <li><strong>Maxillofacial trauma</strong>: complex fractures</li>
  <li><strong>Sinus imaging</strong>: pre-sinus lift evaluation</li>
</ul>
<h3>Field of View (FOV)</h3>
<ul>
  <li>Small FOV (3–8 cm): dentoalveolar; endodontics, single implant</li>
  <li>Medium FOV (8–15 cm): one jaw, orthodontics</li>
  <li>Large FOV (15–24 cm): full craniofacial</li>
  <li>Larger FOV = higher dose</li>
</ul>
<h3>CBCT Artefacts</h3>
<ul>
  <li><strong>Beam hardening</strong>: streaks/dark bands near dense objects (amalgam, implants)</li>
  <li><strong>Scatter</strong>: metal restorations scatter beam</li>
  <li><strong>Motion artefact</strong>: blurring if patient moves</li>
  <li><strong>Partial volume effect</strong>: small structures may not be fully resolved</li>
  <li><strong>Ring artefact</strong>: concentric rings from detector malfunction</li>
</ul>
<h3>Justification Criteria (3A's)</h3>
<ul>
  <li><strong>Appropriateness</strong>: will CBCT change the diagnosis/management?</li>
  <li><strong>Adequacy</strong>: is 2D imaging inadequate?</li>
  <li><strong>Availability</strong>: is CBCT available and the dose justified?</li>
</ul>`,
          keyPoints: [
            "CBCT uses cone beam + 2D flat panel detector; single rotation",
            "Better resolution than medical CT but poorer soft tissue contrast",
            "Radiation dose lower than medical CT but higher than conventional dental X-rays",
            "Gold standard for: impacted canine localisation, pre-implant planning, root fractures",
            "Beam hardening artefact from metallic restorations is most common CBCT artefact",
            "Field of view should be selected to match clinical task (ALARA)"
          ],
          mnemonics: [
            "CBCT: Cone Beam = Better at Cortical bone, Teeth",
            "3A justification: Appropriate, Adequate, Available",
            "Small FOV = Safer (lower dose); Large FOV = Loads more anatomy"
          ],
          clinicalRelevance: "CBCT has transformed implant dentistry (critical for IAN distance assessment), endodontics (detecting extra canals and vertical root fractures), and orthodontics (impacted canine localisation with exact 3D position). Clinicians must justify each CBCT with the 3A criteria to avoid unnecessary radiation exposure, especially in children.",
          vivaQuestions: [
            { q: "What is the main advantage of CBCT over conventional periapical radiographs?", a: "CBCT provides three-dimensional volumetric data, eliminating superimposition. This allows accurate assessment of root canal morphology, periapical lesion extent, cortical plate perforation, bone volume for implants, and impacted tooth position that 2D radiographs cannot reliably show." },
            { q: "Compare CBCT with medical CT.", a: "CBCT: cone beam, 2D flat panel detector, lower dose, better spatial resolution, poor soft tissue contrast, smaller FOV. Medical CT: fan beam, multi-row linear detectors, higher dose, lower spatial resolution, excellent soft tissue contrast, large FOV." },
            { q: "What is beam hardening artefact in CBCT?", a: "Beam hardening occurs because lower-energy X-ray photons are preferentially absorbed by dense objects (metals, amalgam, implants), leaving only higher-energy photons. This creates dark streaking or bands around metallic restorations on CBCT images." }
          ],
          relatedTopics: ["panoramic-radiography", "xray-physics"],
          preTestQuestions: [
            {
              id: "orrad-cbct-pre1",
              question: "CBCT differs from medical CT in that it uses:",
              options: ["Fan-shaped beam and linear detectors", "Cone-shaped beam and 2D flat panel detector", "Multiple fan beams simultaneously", "Synchrotron radiation"],
              correctIndex: 1,
              explanation: "CBCT uses a cone-shaped beam and a 2D flat panel (area) detector that rotates once around the patient to collect data for 3D reconstruction."
            }
          ],
          postTestQuestions: [
            {
              id: "orrad-cbct-post1",
              question: "The most common application of CBCT in clinical dentistry is:",
              options: ["Caries detection", "Pre-implant bone assessment and implant planning", "Periodontal probing", "Salivary gland assessment"],
              correctIndex: 1,
              explanation: "CBCT is most commonly used for pre-implant planning — assessing bone volume, height, width, and proximity of the inferior alveolar nerve to ensure safe implant placement."
            }
          ],
          flashcards: [
            { front: "CBCT beam shape?", back: "Cone-shaped beam with 2D flat panel detector" },
            { front: "CBCT vs medical CT resolution?", back: "CBCT has better spatial resolution (0.07–0.4 mm voxel) but poorer soft tissue contrast" },
            { front: "Most common CBCT artefact?", back: "Beam hardening (dark streaks around metals)" },
            { front: "Gold standard for pre-implant bone assessment?", back: "CBCT (cone beam CT)" },
            { front: "3A CBCT justification criteria?", back: "Appropriateness, Adequacy, Availability" }
          ]
        }
      ]
    }
  ]
};
