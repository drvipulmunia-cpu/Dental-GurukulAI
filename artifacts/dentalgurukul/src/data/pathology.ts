import { Subject } from "./subjects";

export const pathologySubject: Subject = {
  slug: "pathology",
  title: "General & Oral Pathology",
  units: [
    {
      id: "path-u1",
      title: "Cell Injury & Inflammation",
      topics: [
        {
          slug: "cell-injury",
          title: "Cell Injury, Death & Adaptations",
          shortDescription: "Mechanisms of cell injury, necrosis, apoptosis and cellular adaptations",
          difficulty: "medium",
          estimatedMinutes: 50,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Distinguish reversible from irreversible cell injury",
            "Compare necrosis and apoptosis",
            "Describe cellular adaptations: hypertrophy, atrophy, metaplasia, dysplasia",
            "Understand free radical injury"
          ],
          notes: `<h2>Cell Injury</h2>
<p>Cells maintain homeostasis; when stressed beyond adaptive limits, injury occurs.</p>
<h3>Causes of Cell Injury</h3>
<ul>
  <li><strong>Hypoxia</strong> — most common; ischaemia, anaemia, respiratory failure</li>
  <li>Physical agents — trauma, radiation, temperature extremes</li>
  <li>Chemical agents — drugs, toxins, free radicals</li>
  <li>Infectious agents — viruses, bacteria, fungi</li>
  <li>Immunological reactions — hypersensitivity, autoimmunity</li>
  <li>Genetic derangements</li>
  <li>Nutritional imbalances</li>
</ul>
<h3>Reversible Injury (Sublethal)</h3>
<p>Changes are reversible if the injurious stimulus is removed:</p>
<ul>
  <li>Cell swelling (hydropic change) — earliest change; Na/K pump failure → water influx</li>
  <li>Fatty change (steatosis) — lipid accumulation; seen in liver, heart, kidney</li>
  <li>EM: mitochondrial swelling, ER dilatation, membrane blebs</li>
</ul>
<h3>Irreversible Injury → Cell Death</h3>
<table border="1" cellpadding="4">
  <tr><th>Feature</th><th>Necrosis</th><th>Apoptosis</th></tr>
  <tr><td>Stimulus</td><td>Pathologic</td><td>Physiologic or pathologic</td></tr>
  <tr><td>Cell size</td><td>Enlarged (swelling)</td><td>Reduced (shrinkage)</td></tr>
  <tr><td>Nucleus</td><td>Pyknosis → karyorrhexis → karyolysis</td><td>Fragmentation (ladder pattern)</td></tr>
  <tr><td>Plasma membrane</td><td>Disrupted</td><td>Intact; apoptotic bodies</td></tr>
  <tr><td>Inflammation</td><td>Frequent</td><td>Absent</td></tr>
  <tr><td>Energy</td><td>None required</td><td>ATP-dependent (caspases)</td></tr>
</table>
<h3>Types of Necrosis</h3>
<ul>
  <li><strong>Coagulative</strong> — most common; ischaemic infarcts (except brain); proteins denature; ghost outlines preserved</li>
  <li><strong>Liquefactive</strong> — brain infarcts, pyogenic abscesses; hydrolytic enzymes dominate</li>
  <li><strong>Caseous</strong> — tuberculosis; cheese-like; granulomatous inflammation</li>
  <li><strong>Fat necrosis</strong> — acute pancreatitis, trauma to fat; saponification (chalky-white deposits)</li>
  <li><strong>Fibrinoid</strong> — immune complex vasculitis, malignant hypertension; homogeneous pink material in vessel walls</li>
  <li><strong>Gangrenous</strong> — dry (coagulative) vs wet (liquefactive + superinfection)</li>
</ul>
<h3>Cellular Adaptations</h3>
<ul>
  <li><strong>Hypertrophy</strong> — ↑ cell size; work overload (cardiac hypertrophy), hormonal (uterus in pregnancy)</li>
  <li><strong>Hyperplasia</strong> — ↑ cell number; hormonal, compensatory; can precede dysplasia</li>
  <li><strong>Atrophy</strong> — ↓ cell size; disuse, denervation, ischaemia, malnutrition</li>
  <li><strong>Metaplasia</strong> — change from one adult cell type to another; reversible; e.g., columnar→squamous in cervix/bronchus</li>
  <li><strong>Dysplasia</strong> — disordered growth; pre-neoplastic</li>
</ul>
<h3>Free Radical Injury</h3>
<p>ROS (O₂⁻, H₂O₂, OH•) damage lipids (peroxidation), proteins, and DNA. Antioxidants: SOD, catalase, glutathione peroxidase, vitamins C and E.</p>`,
          keyPoints: [
            "Cell swelling is the earliest reversible change due to Na/K ATPase failure",
            "Point of no return: irreversible mitochondrial injury + plasma membrane damage",
            "Coagulative necrosis = most common type; liquefactive seen in brain and abscesses",
            "Caseous necrosis is pathognomonic of TB",
            "Apoptosis is ATP-dependent, uses caspases, no inflammation",
            "Metaplasia is reversible; dysplasia is pre-neoplastic"
          ],
          mnemonics: [
            "CHIN for necrosis types: Coagulative, liquefactive (H for hydrolytic), caseous (I for infectious/TB), faN necrosis",
            "HARMD for causes of cell injury: Hypoxia, Agents (chemical), Radiation, Microbes, Deficiencies",
            "Apoptosis = A-Poptosis = ATP-dependent Programmed death"
          ],
          clinicalRelevance: "Understanding cell injury patterns is fundamental to diagnosing myocardial infarction (coagulative necrosis), brain stroke (liquefactive), TB (caseous), and pancreatitis (fat necrosis). Oral mucosal changes (leukoplakia with dysplasia) directly correlate with these pathological principles.",
          vivaQuestions: [
            { q: "What is the earliest morphological change in cell injury?", a: "Cell swelling (hydropic change) due to failure of the Na/K ATPase pump leading to intracellular sodium and water accumulation." },
            { q: "Differentiate coagulative and liquefactive necrosis.", a: "Coagulative: proteins denature, architecture preserved as ghost outlines, occurs in ischaemic infarcts of solid organs (heart, kidney, spleen). Liquefactive: hydrolytic enzymes digest cells, results in liquid mass, occurs in brain infarcts and pyogenic abscesses." },
            { q: "What are the key differences between apoptosis and necrosis?", a: "Apoptosis is programmed, ATP-dependent, uses caspases, produces apoptotic bodies, no inflammation. Necrosis is accidental, results in cell swelling and membrane disruption, triggers inflammation." },
            { q: "Name the types of cellular adaptation with examples.", a: "Hypertrophy (cardiac muscle in hypertension), Hyperplasia (endometrial hyperplasia), Atrophy (disuse atrophy of muscles), Metaplasia (Barrett's oesophagus), Dysplasia (CIN in cervix)." },
            { q: "What is caseous necrosis? Where is it seen?", a: "Cheese-like necrosis with granulomatous inflammation, pathognomonic of tuberculosis. Granuloma contains Langhans giant cells, epithelioid cells, lymphocytes, and central caseous necrosis." }
          ],
          relatedTopics: ["inflammation-acute", "granulomatous-inflammation", "neoplasia-general"],
          preTestQuestions: [
            {
              id: "path-ci-pre1",
              question: "Which type of necrosis is seen in a cerebral infarct?",
              options: ["Coagulative", "Caseous", "Liquefactive", "Fibrinoid"],
              correctIndex: 2,
              explanation: "Brain has abundant phospholipids and hydrolytic enzymes; liquefactive necrosis results in a liquid cavity."
            },
            {
              id: "path-ci-pre2",
              question: "Apoptosis requires:",
              options: ["Inflammation", "Membrane disruption", "ATP and caspases", "Lysosomal enzymes only"],
              correctIndex: 2,
              explanation: "Apoptosis is an energy-dependent (ATP) process activated via caspase cascade; membrane integrity is maintained."
            }
          ],
          postTestQuestions: [
            {
              id: "path-ci-post1",
              question: "Caseous necrosis is pathognomonic of:",
              options: ["Syphilis", "Tuberculosis", "Fungal infection", "Actinomycosis"],
              correctIndex: 1,
              explanation: "Caseous (cheese-like) necrosis with granulomatous inflammation is the hallmark of TB."
            },
            {
              id: "path-ci-post2",
              question: "Which adaptation involves change from one differentiated cell type to another?",
              options: ["Hypertrophy", "Hyperplasia", "Metaplasia", "Dysplasia"],
              correctIndex: 2,
              explanation: "Metaplasia is the reversible replacement of one adult cell type by another; e.g., columnar to squamous in the cervix."
            },
            {
              id: "path-ci-post3",
              question: "Fat necrosis is characteristically seen in:",
              options: ["Liver cirrhosis", "Acute pancreatitis", "Renal infarct", "Pulmonary tuberculosis"],
              correctIndex: 1,
              explanation: "Activated pancreatic lipases in acute pancreatitis digest peripancreatic fat; saponification produces chalky-white deposits."
            }
          ],
          flashcards: [
            { front: "Earliest reversible change in cell injury?", back: "Cell swelling (hydropic change) — Na/K ATPase failure" },
            { front: "Type of necrosis in brain infarct?", back: "Liquefactive necrosis" },
            { front: "Type of necrosis in tuberculosis?", back: "Caseous necrosis" },
            { front: "Apoptosis pathway enzymes?", back: "Caspases (cysteine-aspartate proteases)" },
            { front: "Metaplasia vs Dysplasia?", back: "Metaplasia = reversible cell-type change; Dysplasia = disordered growth, pre-neoplastic" }
          ]
        },
        {
          slug: "inflammation-acute",
          title: "Acute & Chronic Inflammation",
          shortDescription: "Vascular and cellular events in acute inflammation, mediators, and chronic inflammation patterns",
          difficulty: "medium",
          estimatedMinutes: 55,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Describe the vascular changes in acute inflammation",
            "Explain the cellular events: margination, rolling, adhesion, transmigration",
            "List chemical mediators and their sources",
            "Distinguish acute from chronic inflammation",
            "Describe granulomatous inflammation"
          ],
          notes: `<h2>Acute Inflammation</h2>
<p>Acute inflammation is the immediate (minutes to days) vascular and cellular response to injury, aiming to eliminate the injurious agent and begin healing.</p>
<h3>Cardinal Signs</h3>
<p><strong>PRISH</strong>: Pain (dolor), Redness (rubor), Immobility (functio laesa), Swelling (tumor), Heat (calor)</p>
<h3>Vascular Changes</h3>
<ol>
  <li><strong>Transient vasoconstriction</strong> — seconds</li>
  <li><strong>Vasodilation</strong> — arterioles, mediated by histamine, NO → increased blood flow → redness and heat</li>
  <li><strong>Increased vascular permeability</strong> — protein-rich exudate leaks → swelling</li>
  <li><strong>Stasis</strong> — slowing of blood flow due to increased viscosity</li>
</ol>
<h3>Cellular Events (Leukocyte Recruitment)</h3>
<ol>
  <li><strong>Margination</strong> — WBCs move to periphery as RBCs form rouleaux</li>
  <li><strong>Rolling</strong> — mediated by selectins (P-selectin, E-selectin) on endothelium interacting with sialyl-Lewis X on neutrophils</li>
  <li><strong>Adhesion</strong> — firm adhesion via integrins (LFA-1, Mac-1) binding ICAM-1 on endothelium; upregulated by IL-1, TNF, LTB4</li>
  <li><strong>Transmigration (diapedesis)</strong> — through intercellular junctions; PECAM-1 (CD31)</li>
  <li><strong>Chemotaxis</strong> — directed movement toward C5a, LTB4, IL-8, bacterial products (fMLP)</li>
  <li><strong>Phagocytosis</strong> — opsonisation (IgG, C3b) → engulfment → killing by ROS, NO, lysosomal enzymes</li>
</ol>
<h3>Chemical Mediators</h3>
<table border="1" cellpadding="4">
  <tr><th>Mediator</th><th>Source</th><th>Main Effect</th></tr>
  <tr><td>Histamine</td><td>Mast cells, basophils, platelets</td><td>Vasodilation, ↑permeability (immediate)</td></tr>
  <tr><td>Serotonin</td><td>Platelets, enterochromaffin cells</td><td>Vasodilation, ↑permeability</td></tr>
  <tr><td>Prostaglandins (PGI2, PGE2)</td><td>Arachidonic acid via COX</td><td>Vasodilation, pain, fever</td></tr>
  <tr><td>Leukotrienes (LTB4)</td><td>Arachidonic acid via LOX</td><td>LTB4: chemotaxis; LTC4/D4/E4: bronchoconstriction, ↑permeability</td></tr>
  <tr><td>C3a, C5a</td><td>Complement system</td><td>Anaphylatoxins, chemotaxis (C5a)</td></tr>
  <tr><td>IL-1, TNF-α</td><td>Macrophages</td><td>Fever, acute phase proteins, endothelial activation</td></tr>
  <tr><td>IL-8 (CXCL8)</td><td>Macrophages, endothelium</td><td>Neutrophil chemotaxis</td></tr>
  <tr><td>Nitric oxide</td><td>Endothelium, macrophages</td><td>Vasodilation, bactericidal</td></tr>
  <tr><td>Platelet-activating factor (PAF)</td><td>Leukocytes, endothelium, mast cells</td><td>Platelet aggregation, ↑permeability, bronchoconstriction</td></tr>
</table>
<h3>Outcomes of Acute Inflammation</h3>
<ul>
  <li>Resolution — complete restoration</li>
  <li>Organisation with fibrosis — scar formation</li>
  <li>Abscess formation</li>
  <li>Chronic inflammation</li>
</ul>
<h3>Chronic Inflammation</h3>
<p>Persists >4–6 weeks. Characterised by: mononuclear infiltrate (lymphocytes, plasma cells, macrophages), tissue destruction, fibrosis, angiogenesis.</p>
<p><strong>Granulomatous inflammation</strong>: specialised form; activated macrophages (epithelioid cells) + Langhans giant cells + lymphocytes. Causes: TB, leprosy, sarcoidosis, fungal infections, foreign body, Crohn's disease.</p>`,
          keyPoints: [
            "Neutrophils are first responders in acute inflammation (6–24 h); macrophages follow (24–48 h)",
            "Selectins mediate rolling; integrins mediate firm adhesion",
            "C5a is the most potent chemotactic complement fragment",
            "COX pathway → prostaglandins; LOX pathway → leukotrienes",
            "Granuloma = collection of epithelioid macrophages + Langhans giant cells",
            "IL-1, TNF-α, IL-6 cause systemic acute phase response (fever, CRP, fibrinogen)"
          ],
          mnemonics: [
            "PRISH for cardinal signs: Pain, Redness, Immobility, Swelling, Heat",
            "MARC for leukocyte steps: Margination → Adhesion → Rolling → Chemotaxis (simplified)",
            "TLC for granuloma: TB, Leprosy, Crohn's (T-L-C diseases)"
          ],
          clinicalRelevance: "Periapical abscess, pulpitis, periodontal disease, and oral ulcers all involve acute and chronic inflammation. NSAIDs work by inhibiting COX and reducing prostaglandins. Granulomatous inflammation in the jaws can be seen in TB osteomyelitis and Crohn's disease with oral manifestations.",
          vivaQuestions: [
            { q: "What is the first vascular change in acute inflammation?", a: "Brief transient vasoconstriction (seconds), followed by vasodilation (arterioles) due to histamine and NO, increasing blood flow and causing redness and heat." },
            { q: "Describe the steps of leukocyte recruitment.", a: "Margination → Rolling (selectin–sialyl-Lewis X) → Firm adhesion (integrins–ICAM) → Transmigration/diapedesis (PECAM-1) → Chemotaxis (C5a, LTB4, IL-8) → Phagocytosis." },
            { q: "What cells predominate in acute vs chronic inflammation?", a: "Acute: neutrophils (first 6–24 h), then monocytes/macrophages. Chronic: lymphocytes, plasma cells, macrophages; also fibroblasts." },
            { q: "What is a granuloma? Name conditions causing granulomatous inflammation.", a: "A granuloma is a focal collection of activated macrophages (epithelioid cells), often with Langhans giant cells and lymphocytes. Causes: TB, leprosy, sarcoidosis, fungal infections, Crohn's disease, foreign body reactions." },
            { q: "Name the chemical mediators derived from arachidonic acid.", a: "COX pathway: prostaglandins (PGE2, PGI2, TXA2), thromboxane. LOX pathway: leukotrienes (LTB4 – chemotaxis; LTC4/D4/E4 – bronchoconstriction, vascular permeability)." }
          ],
          relatedTopics: ["cell-injury", "granulomatous-inflammation", "wound-healing"],
          preTestQuestions: [
            {
              id: "path-infl-pre1",
              question: "Which molecule mediates rolling of neutrophils on endothelium?",
              options: ["Integrin", "Selectin", "PECAM-1", "ICAM-1"],
              correctIndex: 1,
              explanation: "P- and E-selectins on endothelium interact with sialyl-Lewis X on neutrophils to mediate the rolling step."
            },
            {
              id: "path-infl-pre2",
              question: "The most potent chemotactic agent for neutrophils is:",
              options: ["IL-1", "TNF-α", "C5a", "Histamine"],
              correctIndex: 2,
              explanation: "C5a (complement fragment) is the most potent chemotactic factor for neutrophils; it also acts as an anaphylatoxin."
            }
          ],
          postTestQuestions: [
            {
              id: "path-infl-post1",
              question: "Granulomatous inflammation is characterised by:",
              options: ["Neutrophil infiltration", "Epithelioid macrophages and Langhans giant cells", "Fibrinoid necrosis", "Vascular proliferation"],
              correctIndex: 1,
              explanation: "Granulomas consist of aggregated activated (epithelioid) macrophages; Langhans giant cells are the fused form with peripheral nuclei."
            },
            {
              id: "path-infl-post2",
              question: "Fever is caused by which cytokines?",
              options: ["IL-8 and LTB4", "IL-1, TNF-α, and IL-6", "IFN-γ and IL-4", "IL-5 and IL-13"],
              correctIndex: 1,
              explanation: "IL-1, TNF-α, and IL-6 are the primary endogenous pyrogens; they act on the hypothalamus via PGE2 to raise the set point."
            }
          ],
          flashcards: [
            { front: "First cells in acute inflammation?", back: "Neutrophils (6–24 hours)" },
            { front: "Molecules mediating rolling?", back: "Selectins (P-selectin, E-selectin)" },
            { front: "Molecules mediating firm adhesion?", back: "Integrins (LFA-1, Mac-1) bind ICAM-1" },
            { front: "COX pathway product relevant to pain and fever?", back: "PGE2 (prostaglandin E2)" },
            { front: "Hallmark of granulomatous inflammation?", back: "Epithelioid macrophages + Langhans giant cells" }
          ]
        }
      ]
    },
    {
      id: "path-u2",
      title: "Neoplasia",
      topics: [
        {
          slug: "neoplasia-general",
          title: "Neoplasia: Benign & Malignant Tumours",
          shortDescription: "Classification, nomenclature, carcinogenesis, and tumour spread",
          difficulty: "hard",
          estimatedMinutes: 60,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Define neoplasia and classify tumours",
            "List differences between benign and malignant tumours",
            "Explain carcinogenesis: initiation, promotion, progression",
            "Describe routes of tumour spread",
            "Understand tumour markers and their clinical use"
          ],
          notes: `<h2>Neoplasia</h2>
<p>A neoplasm is an abnormal mass of tissue with uncontrolled, autonomous growth that persists after cessation of the inciting stimulus (oncologist Willis).</p>
<h3>Classification</h3>
<ul>
  <li><strong>Benign</strong> — suffix "-oma"; localised, well-differentiated, slow, no metastasis</li>
  <li><strong>Malignant</strong> — "carcinoma" (epithelial) or "sarcoma" (mesenchymal); invasive, metastasize</li>
</ul>
<h3>Benign vs Malignant — Key Differences</h3>
<table border="1" cellpadding="4">
  <tr><th>Feature</th><th>Benign</th><th>Malignant</th></tr>
  <tr><td>Differentiation</td><td>Well differentiated</td><td>Poorly/undifferentiated</td></tr>
  <tr><td>Growth rate</td><td>Slow</td><td>Rapid, variable</td></tr>
  <tr><td>Invasion</td><td>Non-invasive, expansile</td><td>Locally invasive</td></tr>
  <tr><td>Metastasis</td><td>Absent</td><td>Present</td></tr>
  <tr><td>Mitoses</td><td>Rare, normal</td><td>Frequent, atypical</td></tr>
  <tr><td>Nuclear changes</td><td>Normal N:C ratio</td><td>Increased N:C, hyperchromatism, pleomorphism</td></tr>
  <tr><td>Recurrence</td><td>Rare</td><td>Common</td></tr>
</table>
<h3>Carcinogenesis</h3>
<p>Multi-step process involving activation of proto-oncogenes and inactivation of tumour suppressor genes.</p>
<ul>
  <li><strong>Initiation</strong> — irreversible mutation by carcinogen (chemical, radiation, virus)</li>
  <li><strong>Promotion</strong> — clonal expansion of initiated cells; reversible; promoters include hormones, chronic inflammation</li>
  <li><strong>Progression</strong> — acquisition of malignant properties (invasion, metastasis)</li>
</ul>
<h3>Oncogenes & Tumour Suppressors</h3>
<ul>
  <li><strong>Oncogenes</strong>: mutated proto-oncogenes; gain of function; dominant (one allele mutation sufficient). Examples: RAS (point mutation), MYC (amplification), HER2/neu (breast, stomach), BCL-2 (lymphoma)</li>
  <li><strong>Tumour suppressor genes</strong>: loss of function; recessive (both alleles need inactivation — Knudson "two-hit hypothesis"). Examples: RB (retinoblastoma, osteosarcoma), TP53 (most common mutation in human cancer — "guardian of the genome"), APC (colorectal), BRCA1/2 (breast/ovarian)</li>
</ul>
<h3>Routes of Spread</h3>
<ol>
  <li><strong>Local invasion</strong> — destruction of adjacent tissues via proteases</li>
  <li><strong>Lymphatic spread</strong> — most common for carcinomas; regional nodes first</li>
  <li><strong>Haematogenous spread</strong> — most common for sarcomas; liver (portal drainage), lungs (systemic veins)</li>
  <li><strong>Transcoelomic (seeding)</strong> — through body cavities (peritoneum, pleura); e.g., ovarian carcinoma → pseudomyxoma peritonei</li>
  <li><strong>Perineural invasion</strong> — adenoid cystic carcinoma of salivary glands</li>
</ol>
<h3>Tumour Markers</h3>
<table border="1" cellpadding="4">
  <tr><th>Marker</th><th>Tumour</th></tr>
  <tr><td>PSA</td><td>Prostate carcinoma</td></tr>
  <tr><td>AFP</td><td>Hepatocellular carcinoma, germ cell tumours</td></tr>
  <tr><td>CEA</td><td>Colorectal, pancreatic, gastric carcinoma</td></tr>
  <tr><td>CA-125</td><td>Ovarian carcinoma</td></tr>
  <tr><td>CA 19-9</td><td>Pancreatic carcinoma</td></tr>
  <tr><td>hCG</td><td>Choriocarcinoma, gestational trophoblastic disease</td></tr>
  <tr><td>S-100</td><td>Melanoma, neural tumours, Langerhans cell histiocytosis</td></tr>
</table>`,
          keyPoints: [
            "Benign tumours are non-invasive and do not metastasise",
            "TP53 is the most commonly mutated gene in human cancer",
            "Carcinomas spread via lymphatics; sarcomas via blood",
            "RB gene — prototypical tumour suppressor; two-hit hypothesis",
            "Adenoid cystic carcinoma spreads by perineural invasion",
            "N:C ratio increased in malignant cells"
          ],
          mnemonics: [
            "LIMP for malignancy features: Local invasion, anaplasia (I), Metastasis, Pleomorphism",
            "Two-hit: both copies of TSG must be inactivated (one germline + one somatic)",
            "TP53 = 'Guardian of the Genome' — arrests cell cycle at G1/S for DNA repair"
          ],
          clinicalRelevance: "Oral cancer (squamous cell carcinoma) is the most common oral malignancy in India. Understanding carcinogenesis, invasion, and lymph node spread is critical for staging and treatment planning. Adenoid cystic carcinoma of minor salivary glands demonstrates perineural spread, requiring wider margins.",
          vivaQuestions: [
            { q: "What is the 'two-hit hypothesis' of tumour suppressor genes?", a: "Knudson proposed that both alleles of a tumour suppressor gene must be inactivated for neoplasia to occur. In hereditary cancers, one mutation is germline; in sporadic cancers, both are somatic." },
            { q: "Name routes of tumour spread.", a: "Local invasion, lymphatic spread (carcinomas), haematogenous spread (sarcomas), transcoelomic/seeding (ovarian CA), and perineural spread (adenoid cystic carcinoma)." },
            { q: "What is anaplasia? Name its features.", a: "Anaplasia is loss of differentiation in malignant cells. Features: pleomorphism, increased N:C ratio, hyperchromatism, prominent nucleoli, atypical mitoses, tumour giant cells." },
            { q: "What is TP53 and why is it important?", a: "TP53 (tumour protein p53) is the most commonly mutated gene in human cancers (~50%). It is the 'guardian of the genome' — it arrests cell cycle at G1/S checkpoint for DNA repair or triggers apoptosis if damage is irreparable." }
          ],
          relatedTopics: ["oral-squamous-cell-carcinoma", "inflammation-acute"],
          preTestQuestions: [
            {
              id: "path-neo-pre1",
              question: "The most common route of spread for carcinomas is:",
              options: ["Haematogenous", "Lymphatic", "Transcoelomic", "Perineural"],
              correctIndex: 1,
              explanation: "Carcinomas (epithelial tumours) primarily spread via lymphatics to regional lymph nodes."
            }
          ],
          postTestQuestions: [
            {
              id: "path-neo-post1",
              question: "Which tumour marker is associated with hepatocellular carcinoma?",
              options: ["CEA", "PSA", "AFP", "CA-125"],
              correctIndex: 2,
              explanation: "Alpha-fetoprotein (AFP) is elevated in hepatocellular carcinoma and non-seminomatous germ cell tumours."
            },
            {
              id: "path-neo-post2",
              question: "Perineural invasion is characteristic of which salivary gland tumour?",
              options: ["Pleomorphic adenoma", "Mucoepidermoid carcinoma", "Warthin tumour", "Adenoid cystic carcinoma"],
              correctIndex: 3,
              explanation: "Adenoid cystic carcinoma has a propensity for perineural invasion and is known for skip lesions along nerves."
            }
          ],
          flashcards: [
            { front: "Most common gene mutation in human cancers?", back: "TP53 (tumour protein p53)" },
            { front: "Benign vs malignant epithelial tumour nomenclature?", back: "Benign: adenoma/papilloma; Malignant: carcinoma" },
            { front: "Two-hit hypothesis relates to?", back: "Tumour suppressor genes (e.g., RB, TP53) — both alleles need inactivation" },
            { front: "AFP elevated in?", back: "Hepatocellular carcinoma and non-seminomatous germ cell tumours" },
            { front: "Adenoid cystic carcinoma spread?", back: "Perineural invasion" }
          ]
        }
      ]
    },
    {
      id: "path-u3",
      title: "Oral Pathology",
      topics: [
        {
          slug: "oral-squamous-cell-carcinoma",
          title: "Oral Squamous Cell Carcinoma",
          shortDescription: "Epidemiology, risk factors, pathology, staging, and prognosis of OSCC",
          difficulty: "hard",
          estimatedMinutes: 55,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "State the epidemiology of OSCC in India",
            "List risk factors: tobacco, alcohol, HPV, betel nut",
            "Describe pre-malignant lesions and conditions",
            "Explain pathological features and TNM staging",
            "Discuss prognosis and treatment principles"
          ],
          notes: `<h2>Oral Squamous Cell Carcinoma (OSCC)</h2>
<p>OSCC accounts for >90% of oral malignancies. India has one of the highest incidences worldwide due to prevalent tobacco and betel nut use.</p>
<h3>Epidemiology</h3>
<ul>
  <li>Most common oral malignancy</li>
  <li>Male:Female = 2–3:1 (historically); gap narrowing</li>
  <li>Peak age: 5th–6th decade</li>
  <li>Most common site in India: buccal mucosa (due to tobacco quid habits)</li>
  <li>Most common site globally: lateral border of tongue and floor of mouth</li>
</ul>
<h3>Risk Factors</h3>
<ul>
  <li><strong>Tobacco</strong> — smoking and smokeless (gutka, pan masala, betel quid); 90% of OSCC</li>
  <li><strong>Alcohol</strong> — synergistic effect with tobacco; acts as solvent increasing mucosal permeability</li>
  <li><strong>Betel nut (areca nut)</strong> — contains arecoline; associated with OSMF (pre-malignant)</li>
  <li><strong>HPV</strong> — especially HPV-16 and HPV-18; oropharyngeal cancers; better prognosis than tobacco-related</li>
  <li><strong>Actinic radiation</strong> — UV light; lip carcinoma</li>
  <li><strong>Nutritional deficiencies</strong> — iron (Plummer-Vinson syndrome → post-cricoid carcinoma)</li>
  <li><strong>Chronic trauma</strong> — ill-fitting dentures, sharp teeth</li>
  <li><strong>Immunosuppression</strong> — organ transplant recipients</li>
</ul>
<h3>Pre-malignant Lesions & Conditions</h3>
<ul>
  <li><strong>Leukoplakia</strong> — white patch not removable by rubbing; most common pre-malignant lesion; 5–10% malignant transformation; speckled leukoplakia has highest risk</li>
  <li><strong>Erythroplakia</strong> — red velvety patch; highest malignant potential (>50%); often already carcinoma-in-situ at diagnosis</li>
  <li><strong>OSMF</strong> — oral submucous fibrosis; betel nut; 7.6% transformation rate; trismus</li>
  <li><strong>Chronic hyperplastic candidiasis</strong> — Candida-associated leukoplakia</li>
  <li><strong>Conditions</strong>: Lichen planus (erosive), discoid lupus, tertiary syphilis, xeroderma pigmentosum</li>
</ul>
<h3>Pathological Features</h3>
<ul>
  <li>Macroscopic: ulceroproliferative > ulcerative > proliferative > papillary</li>
  <li>Microscopic: nests/islands of atypical squamous cells, keratin pearls (well-differentiated), increased mitoses, stromal desmoplasia</li>
  <li>Grading: well (G1), moderately (G2), poorly differentiated (G3)</li>
  <li>Spread: local → submandibular and jugulodigastric nodes → distant (lung, liver)</li>
</ul>
<h3>TNM Staging (AJCC 8th ed.)</h3>
<ul>
  <li>T1: ≤2 cm, DOI ≤5 mm</li>
  <li>T2: ≤2 cm DOI 5–10 mm, OR >2–4 cm DOI ≤10 mm</li>
  <li>T3: >4 cm OR any tumour with DOI >10 mm</li>
  <li>T4a: lip/oral cavity — invades adjacent structures (cortical bone, inferior alveolar nerve, floor of mouth, skin)</li>
  <li>T4b: very advanced local disease (masticator space, pterygoid plates, skull base, ICA)</li>
  <li>N0–N3 based on nodal number, size, laterality, ENE (extra-nodal extension)</li>
  <li>DOI = Depth of Invasion (new in 8th ed.)</li>
</ul>
<h3>Prognosis</h3>
<p>5-year survival ~50% overall. Poor prognostic indicators: large T stage, nodal involvement (halves survival), ENE, poor differentiation, perineural and lymphovascular invasion, positive margins.</p>`,
          keyPoints: [
            "Most common oral malignancy in India: buccal mucosa OSCC",
            "Erythroplakia has the highest malignant potential (>50%)",
            "Speckled leukoplakia has highest risk among leukoplakias",
            "OSMF (oral submucous fibrosis) caused by betel nut — 7.6% malignant transformation",
            "HPV-16/18 associated OSCC: oropharynx, better prognosis",
            "8th edition AJCC: depth of invasion (DOI) now included in T staging"
          ],
          mnemonics: [
            "LATER for OSCC sites in India: Lip, Alveolus, Tongue, Erythema (buccal mucosa), Retromolar",
            "SALT for risk factors: Smokeless tobacco, Alcohol, Lip (UV), Tobacco smoke",
            "TNM = Tumour, Nodes, Metastasis"
          ],
          clinicalRelevance: "OSCC is the most clinically relevant oral malignancy for dentists. Early recognition of pre-malignant lesions (leukoplakia, erythroplakia, OSMF) enables timely referral and biopsy. Dentists perform initial screening using visual examination, toluidine blue staining, and VELscope. Histopathological biopsy remains the gold standard.",
          vivaQuestions: [
            { q: "What is the most common site of OSCC in India?", a: "Buccal mucosa, due to the prevalent habit of keeping tobacco/betel quid in the cheek. Globally, the lateral border of the tongue and floor of mouth are most common." },
            { q: "Differentiate leukoplakia and erythroplakia.", a: "Leukoplakia: white patch not removable by rubbing; 5–10% malignant transformation. Erythroplakia: red velvety patch; >50% malignant potential; often carcinoma-in-situ at diagnosis." },
            { q: "What is the significance of depth of invasion in OSCC staging?", a: "The AJCC 8th edition incorporated DOI into T staging because tumour thickness >5 mm correlates with increased nodal metastasis and worse prognosis. DOI differs from tumour thickness." },
            { q: "What is OSMF? What is its malignant potential?", a: "Oral submucous fibrosis is a chronic, progressive scarring disease caused by areca nut; features: blanching, trismus, burning sensation. Malignant transformation rate: 7.6%." },
            { q: "What are the histological features of well-differentiated OSCC?", a: "Nests of atypical squamous cells with keratin pearl (squamous pearl) formation, increased N:C ratio, atypical mitoses, stromal desmoplasia, and inflammatory infiltrate." }
          ],
          relatedTopics: ["neoplasia-general", "leukoplakia", "oral-mucosal-lesions"],
          preTestQuestions: [
            {
              id: "path-oscc-pre1",
              question: "Which pre-malignant lesion has the highest malignant potential?",
              options: ["Leukoplakia", "Erythroplakia", "OSMF", "Lichen planus"],
              correctIndex: 1,
              explanation: "Erythroplakia has >50% malignant potential and is often carcinoma-in-situ at the time of diagnosis."
            }
          ],
          postTestQuestions: [
            {
              id: "path-oscc-post1",
              question: "HPV strains most commonly associated with oral cancer are:",
              options: ["HPV 6 and 11", "HPV 16 and 18", "HPV 31 and 33", "HPV 2 and 4"],
              correctIndex: 1,
              explanation: "HPV-16 and HPV-18 are high-risk strains; HPV-16 is particularly associated with oropharyngeal SCC with better prognosis than tobacco-related SCC."
            },
            {
              id: "path-oscc-post2",
              question: "The new parameter added to T staging in AJCC 8th edition for OSCC is:",
              options: ["Tumour volume", "Depth of invasion", "Lymphovascular invasion", "Tumour grade"],
              correctIndex: 1,
              explanation: "Depth of invasion (DOI) was added in the AJCC 8th edition (2017) because >10 mm DOI significantly predicts nodal metastasis and worse outcomes."
            }
          ],
          flashcards: [
            { front: "Most common site of OSCC in India?", back: "Buccal mucosa (due to tobacco/betel quid habits)" },
            { front: "Pre-malignant lesion with highest malignant potential?", back: "Erythroplakia (>50%)" },
            { front: "OSMF causative agent?", back: "Areca nut (betel nut) — arecoline" },
            { front: "HPV types in oropharyngeal cancer?", back: "HPV-16 and HPV-18" },
            { front: "Gold standard for OSCC diagnosis?", back: "Histopathological biopsy (incisional biopsy)" }
          ]
        },
        {
          slug: "pulp-periapical-pathology",
          title: "Pulp & Periapical Pathology",
          shortDescription: "Pulpitis, pulp necrosis, and periapical diseases",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS2",
          highYield: true,
          learningObjectives: [
            "Classify pulp diseases",
            "Describe acute and chronic pulpitis",
            "Explain periapical granuloma, cyst, and abscess",
            "Understand pulp calcifications"
          ],
          notes: `<h2>Pulp & Periapical Pathology</h2>
<h3>Pulp Diseases</h3>
<h4>Classification</h4>
<ul>
  <li>Pulpitis: reversible vs irreversible</li>
  <li>Pulp necrosis</li>
  <li>Pulp calcifications</li>
</ul>
<h3>Reversible Pulpitis</h3>
<p>Mild inflammation; pulp capable of recovery if stimulus removed. Pain on stimulus, no spontaneous pain. Histology: hyperaemia, mild inflammatory infiltrate.</p>
<h3>Irreversible Pulpitis</h3>
<ul>
  <li><strong>Acute suppurative</strong>: intense throbbing pain, aggravated by heat, relieved by cold; neutrophil infiltrate; pus</li>
  <li><strong>Chronic hyperplastic (pulp polyp)</strong>: in young patients with large carious exposure; granulation tissue polyp; pink, soft mass in pulp chamber</li>
  <li><strong>Chronic ulcerative</strong>: painless ulcer on exposed pulp surface</li>
</ul>
<h3>Pulp Necrosis</h3>
<p>Dead pulp tissue. Types: coagulative (dry) or liquefactive (wet = suppurative). Clinical: tooth darkens, no response to vitality tests.</p>
<h3>Pulp Calcifications (Dentinal Dysplasia)</h3>
<ul>
  <li><strong>Pulp stones (denticles)</strong>: discrete masses of calcified tissue in pulp chamber
    <ul>
      <li>True denticles: contain dentinal tubules, lined by odontoblasts</li>
      <li>False denticles: concentric lamellae of calcified material</li>
    </ul>
  </li>
  <li><strong>Diffuse calcification</strong>: irregular calcified deposits along vessels/nerves</li>
</ul>
<h3>Periapical Diseases</h3>
<h4>Periapical Granuloma</h4>
<ul>
  <li>Most common periapical lesion (50%)</li>
  <li>Chronic granulation tissue; lymphocytes, plasma cells, macrophages</li>
  <li>Epithelial rests of Malassez may proliferate → cyst</li>
  <li>X-ray: well-defined radiolucency at apex, continuous with PDL space</li>
</ul>
<h4>Periapical (Radicular) Cyst</h4>
<ul>
  <li>Most common odontogenic cyst (60%)</li>
  <li>Lined by non-keratinised stratified squamous epithelium (from Malassez rests)</li>
  <li>Contains: cholesterol crystals (Rushton bodies = haematogenous origin), foam cells</li>
  <li>X-ray: well-defined radiolucency with corticated margin at apex</li>
</ul>
<h4>Acute Periapical Abscess</h4>
<ul>
  <li>Collection of pus at apex; intense pain</li>
  <li>Can spread: cellulitis, Ludwig's angina, osteomyelitis</li>
  <li>X-ray: may be normal early; widened PDL space → later radiolucency</li>
</ul>
<h4>Phoenix Abscess</h4>
<p>Acute exacerbation of chronic periapical granuloma; also called "acute on chronic" abscess. Patient may give history of previous intermittent pain.</p>`,
          keyPoints: [
            "Periapical granuloma = most common periapical lesion (50%)",
            "Radicular cyst = most common odontogenic cyst (60%); from epithelial rests of Malassez",
            "Pulp polyp = chronic hyperplastic pulpitis; young patients, large carious exposure",
            "Rushton bodies (haematogenous hyaline bodies) are pathognomonic of radicular cyst",
            "Phoenix abscess = acute on chronic periapical abscess",
            "Ludwig's angina = spread of lower molar infection to floor of mouth; airway emergency"
          ],
          mnemonics: [
            "3Gs of periapical lesion: Granuloma (most common), cyst (enlarGed granuloma), abscess (Goes acute)",
            "Rushton bodies = Red blood cell hyaline breakdown products in cyst wall"
          ],
          clinicalRelevance: "These conditions are the primary reason patients present for root canal treatment. Distinguishing reversible from irreversible pulpitis guides the treatment decision (filling vs RCT). Periapical granuloma and cyst cannot be distinguished clinically — histopathology is required. Spread to fascial spaces is a dental emergency.",
          vivaQuestions: [
            { q: "What is a Phoenix abscess?", a: "An acute exacerbation of a pre-existing chronic periapical granuloma. Also termed 'acute on chronic' periapical abscess. The tooth was previously asymptomatic (in the chronic phase) and acutely flares up." },
            { q: "What are Rushton bodies?", a: "Hyaline (eosinophilic) bodies found in the wall of radicular cysts. They are derived from degenerate red blood cells trapped in the cyst wall. Their presence is pathognomonic of radicular cyst." },
            { q: "What are the differences between periapical granuloma and cyst on X-ray and histology?", a: "X-ray: Both show periapical radiolucency; cysts tend to be larger with a more distinct corticated (sclerotic) border. Histology: Granuloma has chronic inflammatory tissue without epithelium; radicular cyst has a non-keratinised squamous epithelial lining." },
            { q: "What is pulp polyp? Describe its histology.", a: "Chronic hyperplastic pulpitis; seen in young patients with large carious pulp exposure. A pink, fleshy, painless polypoid mass fills the pulp chamber. Histology: granulation tissue covered by stratified squamous epithelium (from oral epithelium ingrowth)." }
          ],
          relatedTopics: ["inflammation-acute", "odontogenic-cysts"],
          preTestQuestions: [
            {
              id: "path-pulp-pre1",
              question: "The most common odontogenic cyst is:",
              options: ["Dentigerous cyst", "Radicular (periapical) cyst", "OKC", "Lateral periodontal cyst"],
              correctIndex: 1,
              explanation: "Radicular (periapical/apical periodontal) cyst accounts for 60% of all jaw cysts and is the most common odontogenic cyst."
            }
          ],
          postTestQuestions: [
            {
              id: "path-pulp-post1",
              question: "Rushton bodies are characteristic of:",
              options: ["Dentigerous cyst", "OKC", "Radicular cyst", "Nasopalatine duct cyst"],
              correctIndex: 2,
              explanation: "Rushton (hyaline) bodies are eosinophilic structures derived from red blood cells, found in the wall of radicular cysts."
            },
            {
              id: "path-pulp-post2",
              question: "Epithelial rests of Malassez are remnants of:",
              options: ["Dental lamina", "Enamel organ", "Hertwig's epithelial root sheath", "Reduced enamel epithelium"],
              correctIndex: 2,
              explanation: "Epithelial rests of Malassez are remnants of HERS in the periodontal ligament; they can proliferate in response to infection to form radicular cysts."
            }
          ],
          flashcards: [
            { front: "Most common periapical lesion?", back: "Periapical granuloma (50%)" },
            { front: "Most common odontogenic cyst?", back: "Radicular (periapical) cyst (60%)" },
            { front: "Rushton bodies found in?", back: "Radicular cyst wall" },
            { front: "Pulp polyp (chronic hyperplastic pulpitis) seen in?", back: "Young patients with large carious pulp exposure" },
            { front: "Phoenix abscess =?", back: "Acute on chronic periapical abscess (exacerbation of granuloma)" }
          ]
        }
      ]
    }
  ]
};
