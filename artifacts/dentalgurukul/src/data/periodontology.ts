import { Subject } from "./subjects";

export const periodontologySubject: Subject = {
  slug: "periodontology",
  title: "Periodontology",
  units: [
    {
      id: "perio-u1",
      title: "Periodontium: Anatomy & Histology",
      topics: [
        {
          slug: "periodontium-anatomy",
          title: "Anatomy & Histology of the Periodontium",
          shortDescription: "Gingiva, periodontal ligament, alveolar bone, and cementum",
          difficulty: "medium",
          estimatedMinutes: 50,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Describe the components of the periodontium",
            "Explain the histology of gingiva and junctional epithelium",
            "Describe periodontal ligament fibres and functions",
            "Understand alveolar bone and cementum histology",
            "Define clinical gingival anatomy: sulcus depth, biologic width"
          ],
          notes: `<h2>The Periodontium</h2>
<p>The periodontium (Greek: peri = around, odontos = tooth) comprises the investing and supporting tissues of the tooth: gingiva, periodontal ligament (PDL), alveolar bone, and cementum.</p>
<h3>Gingiva</h3>
<h4>Parts</h4>
<ul>
  <li><strong>Marginal (free) gingiva</strong>: collar of gingiva not attached to tooth; forms the gingival sulcus; 1 mm wide</li>
  <li><strong>Attached gingiva</strong>: firmly bound to underlying cementum and alveolar bone; stippled (orange-peel appearance); extends from mucogingival junction to base of sulcus</li>
  <li><strong>Interdental (col) gingiva</strong>: fills interproximal space below contact point; non-keratinised col area susceptible to disease</li>
</ul>
<h4>Gingival Sulcus</h4>
<ul>
  <li>V-shaped groove between free gingiva and tooth surface</li>
  <li>Normal depth: 0–3 mm (clinically 1–3 mm); histological depth: 0.5 mm</li>
  <li>Lined by sulcular (crevicular) epithelium — thin, non-keratinised squamous epithelium</li>
  <li>Contains gingival crevicular fluid (GCF) — transudate; increases in inflammation</li>
</ul>
<h4>Gingival Epithelium Types</h4>
<ul>
  <li><strong>Oral epithelium</strong>: keratinised or parakeratinised stratified squamous</li>
  <li><strong>Sulcular epithelium</strong>: non-keratinised; faces tooth but not attached</li>
  <li><strong>Junctional epithelium (JE)</strong>: attaches gingiva to tooth at base of sulcus; epithelial attachment; no rete ridges; rapid turnover (1–6 days vs 6–12 days for oral epithelium); provides seal; 2 mm height</li>
</ul>
<h4>Biologic Width</h4>
<p>Supracrestal attached tissue = junctional epithelium (≈1 mm) + supracrestal connective tissue attachment (≈1 mm) = ≈2 mm total. Crown margins placed within biologic width cause bone resorption and periodontal problems.</p>
<h3>Periodontal Ligament (PDL)</h3>
<p>Dense fibrous connective tissue that connects cementum to alveolar bone; width 0.15–0.38 mm (narrowest at mid-root); contains fibroblasts, osteoblasts, cementoblasts, epithelial rests of Malassez, blood vessels, nerves.</p>
<h4>Principal Fibres (Sharpey's Fibres where embedded)</h4>
<ul>
  <li><strong>Alveolar crest fibres</strong>: crest of alveolar bone → cervical cementum; resist lateral forces; first to be destroyed in periodontitis</li>
  <li><strong>Horizontal fibres</strong>: right angles to root; resist lateral forces</li>
  <li><strong>Oblique fibres</strong>: most numerous; oblique to long axis; suspend tooth; resist vertical forces</li>
  <li><strong>Apical fibres</strong>: apex → surrounding bone; resist tilting</li>
  <li><strong>Interradicular fibres</strong>: furcation area of multi-rooted teeth</li>
</ul>
<h4>Functions of PDL</h4>
<ul>
  <li>Supportive (suspends tooth)</li>
  <li>Sensory (proprioception; pain)</li>
  <li>Nutritive (blood supply to cementum)</li>
  <li>Formative (cementoblasts, osteoblasts)</li>
  <li>Homeostatic (remodelling)</li>
</ul>
<h3>Alveolar Bone</h3>
<ul>
  <li>Alveolar bone proper (cribriform plate): lines the socket; perforated by Volkmann's canals and Sharpey's fibres; lamina dura on X-ray</li>
  <li>Supporting bone: trabecular (spongy) bone between alveolar bone proper and cortical plates</li>
  <li>Interdental septum: bone between adjacent teeth</li>
  <li>Interradicular septum: between roots of multi-rooted teeth</li>
</ul>
<h3>Cementum</h3>
<ul>
  <li>Mineralised avascular tissue covering root; 45–50% mineral (hydroxyapatite); 50–55% organic (collagen type I)</li>
  <li><strong>Primary cementum (acellular, afibrillar)</strong>: formed before eruption; mainly in cervical region; no cells, no Sharpey's fibres</li>
  <li><strong>Secondary cementum (cellular, intrinsic)</strong>: formed after eruption; apical and furcation; contains cementocytes in lacunae</li>
  <li>Slower turnover than bone; does not resorb under normal conditions</li>
  <li>Cementum overlaps enamel (60–65%), meets enamel edge-to-edge (30%), leaves dentin gap (5–10%) at CEJ</li>
</ul>`,
          keyPoints: [
            "Normal gingival sulcus depth: 0–3 mm clinically",
            "Junctional epithelium: no rete ridges, rapid turnover 1–6 days, provides seal",
            "Biologic width ≈2 mm (JE 1 mm + CT attachment 1 mm)",
            "Oblique PDL fibres: most numerous; resist axial (vertical) forces",
            "Alveolar crest fibres: first destroyed in periodontitis",
            "Lamina dura = alveolar bone proper (cribriform plate) on radiograph"
          ],
          mnemonics: [
            "PDL fibres from apex to crest: A-H-O-A-I = Apical, Horizontal, Oblique (most numerous), Alveolar crest, Interradicular",
            "Biologic Width = JE (1) + CT (1) = 2 mm → 'two is the magic number'",
            "CEJ cementum overlaps enamel 60% rule of thirds: 60-30-10"
          ],
          clinicalRelevance: "Biologic width violation by subgingival crown margins triggers bone loss. Probing depth assessment uses the sulcus as a reference. Understanding fibre anatomy explains why alveolar crest fibres show early destruction in periodontitis on X-ray (loss of lamina dura). PDL space widening on X-ray indicates occlusal trauma or early periapical disease.",
          vivaQuestions: [
            { q: "What is biologic width and its clinical significance?", a: "Biologic width (supracrestal attached tissue) = junctional epithelium (~1 mm) + supracrestal connective tissue attachment (~1 mm) ≈ 2 mm. If crown margins encroach on this space, the body responds with bone resorption to re-establish the attachment, causing periodontal breakdown." },
            { q: "Describe the principal fibres of the PDL.", a: "From alveolus to apex: Alveolar crest fibres (resist lateral), Horizontal fibres (lateral), Oblique fibres (most numerous — resist vertical), Apical fibres (resist tilting), Interradicular fibres (furcation area). They insert into cementum and alveolar bone as Sharpey's fibres." },
            { q: "What is junctional epithelium? Give its characteristics.", a: "JE is the epithelium that attaches gingiva to the tooth surface at the base of the sulcus. Characteristics: no rete ridges, non-keratinised, rapid cell turnover (1–6 days), ~2 mm height, has hemidesmosomes, permeable (allows passage of GCF)." },
            { q: "What is lamina dura on a radiograph?", a: "Lamina dura is the radiodense line representing the alveolar bone proper (cribriform plate) lining the tooth socket. Loss of lamina dura suggests early periodontitis, periapical disease, hyperparathyroidism, or Paget's disease." }
          ],
          relatedTopics: ["periodontal-disease-classification", "periodontitis-management"],
          preTestQuestions: [
            {
              id: "perio-an-pre1",
              question: "The most numerous fibres of the periodontal ligament are:",
              options: ["Alveolar crest fibres", "Horizontal fibres", "Oblique fibres", "Apical fibres"],
              correctIndex: 2,
              explanation: "Oblique fibres are the most numerous PDL fibres; they run obliquely from alveolar bone (coronally) to cementum (apically), resisting vertical and intrusive forces."
            }
          ],
          postTestQuestions: [
            {
              id: "perio-an-post1",
              question: "Biologic width consists of:",
              options: ["Junctional epithelium only", "Sulcular epithelium + junctional epithelium", "Junctional epithelium + supracrestal connective tissue", "Sulcus depth + PDL width"],
              correctIndex: 2,
              explanation: "Biologic width = junctional epithelium (~1 mm) + supracrestal (supraalveolar) connective tissue attachment (~1 mm) = ~2 mm total."
            },
            {
              id: "perio-an-post2",
              question: "Which PDL fibres are the first to be destroyed in periodontitis?",
              options: ["Apical fibres", "Oblique fibres", "Alveolar crest fibres", "Horizontal fibres"],
              correctIndex: 2,
              explanation: "Alveolar crest fibres are the most cervical PDL fibres and are the first to be affected by the apical migration of plaque and inflammation in periodontitis."
            }
          ],
          flashcards: [
            { front: "Normal gingival sulcus depth?", back: "0–3 mm (clinically); 0.5 mm histologically" },
            { front: "Biologic width measurement?", back: "~2 mm (JE 1 mm + supraalveolar CT 1 mm)" },
            { front: "Most numerous PDL fibres?", back: "Oblique fibres (resist vertical forces)" },
            { front: "Lamina dura represents?", back: "Alveolar bone proper (cribriform plate) on radiograph" },
            { front: "Junctional epithelium turnover time?", back: "1–6 days (fastest in the mouth)" }
          ]
        }
      ]
    },
    {
      id: "perio-u2",
      title: "Periodontal Disease Classification & Pathogenesis",
      topics: [
        {
          slug: "periodontal-disease-classification",
          title: "Classification & Pathogenesis of Periodontal Diseases",
          shortDescription: "2017 classification, plaque-induced diseases, and disease pathogenesis",
          difficulty: "hard",
          estimatedMinutes: 55,
          yearTag: "BDS3",
          highYield: true,
          learningObjectives: [
            "Apply the 2017 AAP/EFP periodontal classification",
            "Describe the pathogenesis of gingivitis and periodontitis",
            "Understand staging and grading of periodontitis",
            "Explain Page and Schroeder lesion stages",
            "Differentiate gingivitis from periodontitis"
          ],
          notes: `<h2>Classification of Periodontal Diseases (2017 World Workshop)</h2>
<h3>Major Categories</h3>
<ol>
  <li><strong>Periodontal Health, Gingival Diseases and Conditions</strong>
    <ul>
      <li>Periodontal health on an intact periodontium</li>
      <li>Gingivitis: dental plaque-induced (with/without modifying factors) and non-plaque-induced</li>
    </ul>
  </li>
  <li><strong>Periodontitis</strong>
    <ul>
      <li>Necrotising periodontal diseases (NUG, NUP, NS)</li>
      <li>Periodontitis (replaces "chronic" and "aggressive")</li>
      <li>Periodontitis as manifestation of systemic diseases</li>
    </ul>
  </li>
  <li><strong>Other Periodontal Conditions</strong></li>
  <li><strong>Peri-implant Diseases</strong>: peri-implant health, peri-implant mucositis, peri-implantitis</li>
</ol>
<h3>Periodontitis: Staging & Grading</h3>
<h4>Staging (Severity & Complexity)</h4>
<table border="1" cellpadding="4">
  <tr><th>Stage</th><th>CAL (mm)</th><th>Radiographic Bone Loss</th><th>Key Features</th></tr>
  <tr><td>I</td><td>1–2</td><td>Coronal third (<15%)</td><td>No tooth loss due to perio</td></tr>
  <tr><td>II</td><td>3–4</td><td>Coronal third (15–33%)</td><td>Maximum probing ≤5 mm</td></tr>
  <tr><td>III</td><td>≥5</td><td>Extending to mid or apical third</td><td>Tooth loss ≤4 due to perio; vertical ≥3 mm bone loss; furcation Class II/III; bite collapse</td></tr>
  <tr><td>IV</td><td>≥5</td><td>Extending to mid or apical third</td><td>Tooth loss ≥5; masticatory dysfunction; hypermobility ≥2; ≤20 remaining teeth</td></tr>
</table>
<h4>Grading (Rate of Progression & Risk)</h4>
<ul>
  <li><strong>Grade A (Slow)</strong>: no evidence of progression; no risk factors; non-smoker, normoglycaemic</li>
  <li><strong>Grade B (Moderate)</strong>: some evidence; moderate risk; smoker <10 cig/day; HbA1c <7%</li>
  <li><strong>Grade C (Rapid)</strong>: evidence of rapid progression; high risk; smoker ≥10 cig/day; HbA1c ≥7%; molar/incisor distribution; poor biofilm control</li>
</ul>
<h3>Pathogenesis of Gingivitis</h3>
<p>Page and Schroeder (1976) described four histological stages:</p>
<table border="1" cellpadding="4">
  <tr><th>Stage</th><th>Onset</th><th>Cells</th><th>Key Features</th></tr>
  <tr><td>Initial lesion</td><td>2–4 days</td><td>Neutrophils, macrophages</td><td>↑GCF, vasodilation, PMN migration; no clinical signs</td></tr>
  <tr><td>Early lesion</td><td>4–7 days</td><td>Lymphocytes (T-cells)</td><td>Bleeding on probing; JE proliferates; collagen loss; clinically erythematous</td></tr>
  <tr><td>Established lesion</td><td>2–3 weeks</td><td>Plasma cells (B-cells)</td><td>Chronic gingivitis; IgG-dominated; collagen further lost; reversible</td></tr>
  <tr><td>Advanced lesion</td><td>Months–years</td><td>Plasma cells + osteoclasts</td><td>Periodontitis; bone resorption; irreversible; pocket formation</td></tr>
</table>
<h3>Key Pathogens</h3>
<p><strong>Red complex</strong> (most virulent; Socransky): <em>Porphyromonas gingivalis</em>, <em>Treponema denticola</em>, <em>Tannerella forsythia</em></p>
<p><strong>Orange complex</strong>: <em>Fusobacterium nucleatum</em>, <em>Prevotella intermedia</em></p>
<p><em>Aggregatibacter actinomycetemcomitans</em> (Aa) — associated with aggressive/Grade C periodontitis; produces leukotoxin</p>
<h3>Necrotising Periodontal Diseases</h3>
<ul>
  <li><strong>Necrotising Ulcerative Gingivitis (NUG/ANUG/Vincent's angina)</strong>: painful punched-out ulcers at interdental papillae with grey pseudomembrane; fetid odour; fusospirochaetal organisms (Fusobacterium + Treponema vincenti); associated with stress, poor nutrition, HIV, smoking; treatment: debridement + metronidazole + supportive</li>
  <li><strong>Necrotising Ulcerative Periodontitis (NUP)</strong>: NUG with bone exposure/sequestration; commonly in HIV patients</li>
</ul>`,
          keyPoints: [
            "2017 classification: gingivitis + periodontitis (staging/grading) replaces 1999 chronic/aggressive terminology",
            "Staging = severity (I–IV); Grading = rate of progression (A–C)",
            "Red complex: P. gingivalis, T. denticola, T. forsythia — most virulent",
            "Aa produces leukotoxin — Grade C/molar-incisor pattern",
            "Page & Schroeder: advanced lesion = periodontitis (bone loss, irreversible)",
            "NUG: punched-out papillae, pseudomembrane, fetid odour, fusospirochaetal"
          ],
          mnemonics: [
            "RED complex = Real Evil Disease-causers: P. gingivalis, T. denticola, T. forsythia",
            "Page & Schroeder stages: Initial → Early → Established → Advanced (IIEA... remember as progressively worse)",
            "NUG = Night, Ulcers, Grey (pseudomembrane) — stressed student's disease"
          ],
          clinicalRelevance: "The 2017 classification is the current standard for diagnosis and treatment planning. Staging guides the extent of treatment (Stage I–II: non-surgical; Stage III–IV: may need surgery). Grading identifies modifiable risk factors — diabetes control and smoking cessation are integral to periodontal therapy. NUG requires immediate treatment with debridement and systemic metronidazole.",
          vivaQuestions: [
            { q: "What is the current (2017) classification of periodontitis?", a: "The 2017 World Workshop AAP/EFP classification uses Staging (I–IV, based on severity: CAL, bone loss, tooth loss) and Grading (A–C, based on rate of progression: Grade A slow, Grade B moderate, Grade C rapid with risk factors like smoking and poorly controlled diabetes). 'Chronic' and 'Aggressive' periodontitis terminology has been abandoned." },
            { q: "Describe the red complex organisms.", a: "The red complex (Socransky 1998) represents the most pathogenic periodontal bacteria: Porphyromonas gingivalis, Treponema denticola, and Tannerella forsythia. They are strongly associated with deep pockets and clinical attachment loss." },
            { q: "Describe the stages of gingival lesion pathogenesis (Page & Schroeder).", a: "Initial (2–4 days): PMNs, vasodilation, GCF increase, no clinical signs. Early (4–7 days): lymphocytes, clinical erythema, BOE, collagen loss. Established (2–3 weeks): plasma cells, chronic gingivitis, IgG-dominated, reversible. Advanced (months): plasma cells + osteoclasts, bone loss, irreversible pocket, periodontitis." },
            { q: "What is NUG? Give its clinical features.", a: "Necrotising Ulcerative Gingivitis (ANUG) is an acute infection caused by fusospirochaetal organisms. Features: painful punched-out necrotic ulcers at interdental papillae, grey pseudomembrane, characteristic fetid breath, bleeding; associated with stress, smoking, poor nutrition, HIV." }
          ],
          relatedTopics: ["periodontium-anatomy", "periodontitis-management"],
          preTestQuestions: [
            {
              id: "perio-dc-pre1",
              question: "In Page and Schroeder's pathogenesis, the 'established lesion' is dominated by:",
              options: ["Neutrophils", "T-lymphocytes", "Plasma cells", "Osteoclasts"],
              correctIndex: 2,
              explanation: "The established lesion (2–3 weeks) is characterised by plasma cell dominance and IgG antibody production, corresponding clinically to chronic gingivitis."
            }
          ],
          postTestQuestions: [
            {
              id: "perio-dc-post1",
              question: "The red complex periodontal pathogens include all EXCEPT:",
              options: ["Porphyromonas gingivalis", "Tannerella forsythia", "Fusobacterium nucleatum", "Treponema denticola"],
              correctIndex: 2,
              explanation: "Fusobacterium nucleatum belongs to the orange complex. The red complex consists of P. gingivalis, T. forsythia, and T. denticola."
            },
            {
              id: "perio-dc-post2",
              question: "NUG is associated with which organisms?",
              options: ["Red complex bacteria only", "Fusospirochaetal organisms (Fusobacterium + Treponema vincenti)", "Actinomyces species", "Candida albicans"],
              correctIndex: 1,
              explanation: "NUG/ANUG involves a fusospirochaetal complex: predominantly Fusobacterium nucleatum and Treponema vincenti (spirochaetes), along with Prevotella intermedia."
            }
          ],
          flashcards: [
            { front: "Red complex pathogens?", back: "Porphyromonas gingivalis, Treponema denticola, Tannerella forsythia" },
            { front: "Page & Schroeder advanced lesion?", back: "Periodontitis with bone loss; plasma cells + osteoclasts; irreversible" },
            { front: "2017 classification: Staging vs Grading?", back: "Staging = severity (I–IV by CAL/bone loss); Grading = rate/risk (A–C by progression evidence)" },
            { front: "NUG hallmark?", back: "Punched-out interdental papillae + grey pseudomembrane + fetid odour" },
            { front: "Aa virulence factor?", back: "Leukotoxin (destroys neutrophils)" }
          ]
        }
      ]
    },
    {
      id: "perio-u3",
      title: "Periodontal Treatment",
      topics: [
        {
          slug: "periodontitis-management",
          title: "Non-Surgical & Surgical Periodontal Therapy",
          shortDescription: "Phases of periodontal therapy, SRP, periodontal surgeries, and supportive care",
          difficulty: "hard",
          estimatedMinutes: 55,
          yearTag: "BDS3",
          highYield: true,
          learningObjectives: [
            "Describe the phases of periodontal treatment",
            "Explain subgingival debridement and SRP",
            "List indications for periodontal surgery",
            "Describe flap designs: Widman, modified Widman, Kirkland flap",
            "Explain resective and regenerative surgeries",
            "Understand bone grafts and guided tissue regeneration (GTR)"
          ],
          notes: `<h2>Periodontal Therapy</h2>
<h3>Phases of Periodontal Treatment</h3>
<ol>
  <li><strong>Systemic Phase</strong>: Control systemic diseases (diabetes, CVD), medications review, antibiotic pre-medication if needed</li>
  <li><strong>Phase I (Cause-Related / Non-Surgical)</strong>: Patient education, OHI, scaling and root planing (SRP), caries and restorative therapy, occlusal adjustment, extraction of hopeless teeth; antibiotics if needed</li>
  <li><strong>Re-evaluation</strong>: 4–8 weeks after Phase I; assess response; decide if surgery needed</li>
  <li><strong>Phase II (Surgical / Corrective)</strong>: Periodontal surgery (if pockets >5 mm persist, furcation, osseous defects)</li>
  <li><strong>Phase III (Supportive Periodontal Therapy / SPT)</strong>: Recall maintenance; every 3–6 months; reinforcement of OHI, professional cleaning</li>
</ol>
<h3>Scaling and Root Planing (SRP)</h3>
<ul>
  <li><strong>Scaling</strong>: removal of calculus and plaque from tooth surface (supra and subgingival)</li>
  <li><strong>Root planing</strong>: removal of contaminated cementum and smoothing root surface; creates biocompatible surface</li>
  <li>Instruments: hand instruments (scalers, curettes — Gracey and Universal) and power-driven (ultrasonic, sonic)</li>
  <li><strong>Gracey curettes</strong>: area-specific (each curette for a specific tooth surface); blade offset 70° from shank; one cutting edge used</li>
  <li><strong>Universal curettes</strong>: one curette for all surfaces; blade at 90°; two cutting edges</li>
  <li>Gold standard for non-surgical treatment of periodontitis Stage I–III</li>
</ul>
<h3>Periodontal Pocket Types</h3>
<ul>
  <li><strong>Gingival (pseudo) pocket</strong>: pocket formed by gingival enlargement without apical migration of JE (gingival hyperplasia)</li>
  <li><strong>True (infra/suprabony) pocket</strong>: apical migration of JE with bone loss</li>
  <li><strong>Suprabony (supra-alveolar) pocket</strong>: base of pocket coronal to alveolar crest; horizontal bone loss</li>
  <li><strong>Infrabony (intrabony) pocket</strong>: base apical to alveolar crest; vertical bone loss; classified by remaining bony walls (1-, 2-, 3-wall defects)</li>
</ul>
<h3>Periodontal Surgeries</h3>
<h4>Gingivectomy</h4>
<ul>
  <li>Excision of gingival tissue to eliminate pockets</li>
  <li>Indicated: gingival pockets (pseudopockets), gingival hyperplasia</li>
  <li>Contraindicated: infrabony pockets (need access to bone), inadequate attached gingiva</li>
  <li>Technique: external bevel incision; Crane-Kaplan pocket marker; Blake's gingivectomy knife</li>
</ul>
<h4>Periodontal Flap Surgery</h4>
<ul>
  <li><strong>Original Widman Flap (1918)</strong>: initial incision 2 mm from free gingival margin; access for root debridement; partial thickness</li>
  <li><strong>Neumann Flap (1920)</strong>: mucoperiosteal (full-thickness) flap; wider access</li>
  <li><strong>Modified Widman Flap (Ramfjord & Nissle 1974)</strong>: three incisions (internal bevel, sulcular, interdental); full-thickness; preserves maximum tissue; pocket reduction is secondary to access; most commonly used flap</li>
  <li><strong>Undisplaced Flap (Kirkland Flap)</strong>: repositioned at original level; access + pocket reduction</li>
  <li><strong>Apically Displaced Flap</strong>: flap sutured apically; pocket elimination + increases attached gingiva</li>
</ul>
<h4>Osseous Surgery</h4>
<ul>
  <li><strong>Osteoplasty</strong>: reshaping non-supporting bone (bone architecture correction) — removes bone not supporting teeth</li>
  <li><strong>Ostectomy</strong>: removal of supporting bone to eliminate pocket — results in loss of attachment</li>
  <li><strong>Resective approach</strong>: establishes positive bone architecture; pocket elimination</li>
</ul>
<h3>Regenerative Procedures</h3>
<h4>Bone Grafts</h4>
<ul>
  <li><strong>Autograft</strong>: from patient (intraoral: healing extraction socket, cortical bone; extraoral: iliac crest); osteogenic + osteoconductive + osteoinductive</li>
  <li><strong>Allograft</strong>: from other human (FDBA — freeze-dried bone allograft; DFDBA — demineralised FDBA); osteoinductive (DFDBA) + osteoconductive</li>
  <li><strong>Xenograft</strong>: from another species (Bio-Oss, bovine); osteoconductive only</li>
  <li><strong>Alloplast</strong>: synthetic (HA, TCP, bioglass); osteoconductive; no antigenicity</li>
</ul>
<h4>Guided Tissue Regeneration (GTR)</h4>
<ul>
  <li>Principle: exclude fast-proliferating epithelium and fibroblasts from root surface using a membrane; allow slow PDL cells and osteoblasts to repopulate → true regeneration</li>
  <li>Membranes: non-resorbable (e-PTFE/Gore-Tex — must be retrieved) or resorbable (collagen, PLA/PGA — Resolut, Bio-Gide)</li>
  <li>Best results: 3-wall intrabony defects, Class II furcations</li>
</ul>`,
          keyPoints: [
            "Phase I (non-surgical) = SRP; gold standard for Stage I–III periodontitis",
            "Re-evaluation 4–8 weeks after Phase I before deciding surgery",
            "Modified Widman Flap (Ramfjord 1974): three incisions, most commonly used periodontal flap",
            "Gingivectomy: external bevel; contraindicated in infrabony pockets and inadequate attached gingiva",
            "GTR: membrane excludes epithelium; allows PDL/bone cells to regenerate; best for 3-wall defects",
            "Gracey curettes: area-specific; blade offset 70°; one cutting edge"
          ],
          mnemonics: [
            "Phases of perio Tx: S-RE-S-SPT (Systemic → RE-evaluation → Surgery → Supportive Perio Therapy)",
            "GTR = Get The (PDL) Regeneration — membrane keeps epithelium out",
            "Gracey = Grace-y = area-Specific (one surface each)"
          ],
          clinicalRelevance: "SRP remains the cornerstone of periodontal treatment and produces significant clinical improvement in most cases. Surgery is reserved for residual deep pockets (>5 mm) and osseous defects. GTR and bone grafts are used when regeneration of lost attachment is the goal. SPT every 3–6 months maintains treatment gains and prevents recurrence.",
          vivaQuestions: [
            { q: "Describe the phases of periodontal treatment.", a: "Phase I (cause-related): OHI, SRP, caries control, occlusal adjustment. Re-evaluation (4–8 weeks). Phase II (surgical corrective): flap surgery, osseous surgery, regenerative procedures. Phase III (SPT): maintenance every 3–6 months." },
            { q: "What is the Modified Widman Flap? How does it differ from gingivectomy?", a: "MWF (Ramfjord): three incisions — internal bevel (1 mm from free gingival margin), crevicular, and interdental horizontal. Full-thickness mucoperiosteal flap providing access to root surface and alveolar bone while preserving maximum tissue. Unlike gingivectomy, it does not eliminate pockets by excision but allows access; it does not require adequate attached gingiva." },
            { q: "What is guided tissue regeneration? What cell types does it favour?", a: "GTR uses a barrier membrane placed between flap and root surface to exclude fast-proliferating epithelial cells and oral fibroblasts, while allowing PDL cells and osteoblasts (slow-proliferating) to repopulate the root surface. This achieves true periodontal regeneration: new PDL, cementum, and alveolar bone." },
            { q: "Differentiate ostectomy from osteoplasty.", a: "Osteoplasty: reshaping of non-supporting (buccal/lingual) bone for architectural correction; no loss of attachment. Ostectomy: removal of supporting bone (alveolar bone proper) to eliminate infrabony pockets; results in loss of tooth support. Ostectomy is used more cautiously due to irreversible bone sacrifice." }
          ],
          relatedTopics: ["periodontal-disease-classification", "periodontium-anatomy"],
          preTestQuestions: [
            {
              id: "perio-tx-pre1",
              question: "The gold standard non-surgical treatment for periodontitis is:",
              options: ["Gingivectomy", "Scaling and root planing", "Modified Widman Flap", "Guided tissue regeneration"],
              correctIndex: 1,
              explanation: "Scaling and root planing (SRP) is the gold standard Phase I non-surgical treatment; it removes calculus and contaminated cementum, reducing inflammation and pocket depths."
            }
          ],
          postTestQuestions: [
            {
              id: "perio-tx-post1",
              question: "GTR membranes work by:",
              options: ["Delivering antibiotics to the pocket", "Excluding epithelium and allowing PDL cells to regenerate", "Providing scaffold for bone ingrowth only", "Stimulating osteoclast activity"],
              correctIndex: 1,
              explanation: "GTR membranes physically exclude fast-proliferating epithelial cells and fibroblasts from the root surface, allowing space for PDL progenitor cells and osteoblasts to produce new attachment apparatus."
            },
            {
              id: "perio-tx-post2",
              question: "The Modified Widman Flap is credited to:",
              options: ["Neumann", "Widman", "Ramfjord and Nissle", "Kirkland"],
              correctIndex: 2,
              explanation: "The Modified Widman Flap was described by Ramfjord and Nissle in 1974. The original Widman flap was described by Widman in 1918; Neumann described the mucoperiosteal flap in 1920."
            }
          ],
          flashcards: [
            { front: "Phase I periodontal therapy?", back: "Cause-related: OHI + Scaling and Root Planing (SRP)" },
            { front: "Modified Widman Flap by?", back: "Ramfjord and Nissle (1974)" },
            { front: "GTR membrane purpose?", back: "Exclude epithelium; allow PDL cells + osteoblasts to regenerate attachment" },
            { front: "Best defect type for GTR?", back: "3-wall intrabony defect" },
            { front: "Gracey curette characteristic?", back: "Area-specific; blade offset 70°; one cutting edge used" }
          ]
        }
      ]
    }
  ]
};
