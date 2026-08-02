import { Subject } from './subjects';

export const oralSurgerySubject: Subject = {
  slug: 'oral-surgery',
  title: 'Oral & Maxillofacial Surgery',
  units: [
    // ============================================================
    // UNIT 1 — PRINCIPLES & ARMAMENTARIUM
    // ============================================================
    {
      id: 'os-u1',
      title: 'Principles, Asepsis & Armamentarium',
      topics: [
        {
          slug: 'os-surgical-principles',
          title: 'Basic Principles of Oral Surgery',
          shortDescription: 'Halstead\'s principles, wound healing, patient assessment, and informed consent.',
          difficulty: 'easy',
          estimatedMinutes: 20,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'List Halstead\'s seven principles of surgery',
            'Explain the phases of wound healing',
            'Describe pre-operative assessment and patient preparation',
            'Enumerate indications and contraindications for oral surgery',
          ],
          notes: `<h2>Basic Principles of Oral Surgery</h2>
<h3>Definition</h3>
<p>Oral and Maxillofacial Surgery (OMFS) is the specialty of dentistry dealing with the diagnosis, surgical, and adjunctive treatment of diseases, injuries, and defects of the oral and maxillofacial region.</p>
<h3>Halstead's Seven Principles of Surgery</h3>
<ol>
<li><strong>Gentle tissue handling</strong> — every time tissue is grasped, cells are killed</li>
<li><strong>Adequate exposure</strong> — sufficient access to visualise and work safely</li>
<li><strong>Haemostasis</strong> — control bleeding at every step</li>
<li><strong>Asepsis</strong> — sterile technique throughout</li>
<li><strong>Sharp dissection</strong> — less traumatic than blunt dissection</li>
<li><strong>Tension-free wound closure</strong> — prevents wound dehiscence</li>
<li><strong>Dead-space elimination</strong> — prevents haematoma/seroma</li>
</ol>
<h3>Pre-operative Assessment</h3>
<ul>
<li><strong>History</strong>: Chief complaint, medical history, drug history, allergies, bleeding tendency</li>
<li><strong>Examination</strong>: General, extra-oral, intra-oral, radiographic</li>
<li><strong>Investigations</strong>: CBC, bleeding time, clotting time, blood glucose, ECG if indicated</li>
</ul>
<h3>Informed Consent</h3>
<p>Must be obtained for all surgical procedures. Patient must understand the procedure, risks, benefits, and alternatives. Written consent required for major procedures.</p>
<h3>Wound Healing</h3>
<ul>
<li><strong>Haemostasis</strong> (0–3 hours): Platelet plug, fibrin clot</li>
<li><strong>Inflammation</strong> (1–5 days): PMNs, macrophages clean debris</li>
<li><strong>Proliferation</strong> (3 days–3 weeks): Fibroblasts, angiogenesis, epithelialisation</li>
<li><strong>Remodelling</strong> (3 weeks–1 year): Collagen cross-linking, scar maturation</li>
</ul>
<h3>Types of Wound Healing</h3>
<ul>
<li><strong>Primary intention</strong>: Clean wound with well-approximated edges; least scar</li>
<li><strong>Secondary intention</strong>: Wound left open; granulation tissue fills defect</li>
<li><strong>Tertiary (delayed primary)</strong>: Wound cleaned and closed after 4–5 days; used in contaminated wounds</li>
</ul>`,
          keyPoints: [
            'Halstead\'s 7 principles: tissue handling, exposure, haemostasis, asepsis, sharp dissection, tension-free closure, dead-space elimination',
            'Wound healing phases: Haemostasis → Inflammation → Proliferation → Remodelling',
            'Primary intention = least scarring; secondary = open healing with granulation',
            'Informed consent is mandatory before any surgical procedure',
            'ASA classification helps risk-stratify patients before surgery',
          ],
          mnemonics: [
            'Halstead\'s "GHASTS D": Gentle handling, Haemostasis, Asepsis, Sharp dissection, Tension-free closure, S (exposure), Dead-space',
            'Wound healing "HIPR": Haemostasis, Inflammation, Proliferation, Remodelling',
          ],
          clinicalRelevance: 'These principles guide every surgical decision. Failure to follow them leads to post-operative complications including wound dehiscence, infection, haematoma, and poor healing.',
          vivaQuestions: [
            { q: 'List Halstead\'s principles of surgery.', a: 'Gentle tissue handling, adequate exposure, haemostasis, asepsis, sharp dissection, tension-free wound closure, and elimination of dead space.' },
            { q: 'What are the four phases of wound healing?', a: 'Haemostasis (0–3 hours), Inflammation (1–5 days), Proliferation (3 days–3 weeks), and Remodelling (3 weeks–1 year).' },
            { q: 'What is the difference between primary and secondary intention healing?', a: 'Primary intention occurs when wound edges are well-approximated with minimal tissue loss, resulting in less scar. Secondary intention occurs in open wounds where granulation tissue fills the defect, resulting in more scar formation.' },
            { q: 'What investigations would you order before a major oral surgery?', a: 'CBC (haemoglobin, WBC, platelets), bleeding time, clotting time, PT/aPTT, fasting blood glucose, HbA1c if diabetic, ECG if >40 years or cardiac history, chest X-ray if indicated.' },
          ],
          relatedTopics: ['os-suturing', 'os-asepsis', 'os-medically-compromised'],
          preTestQuestions: [
            { id: 'os-sp-pre1', question: 'Which of the following is NOT one of Halstead\'s principles of surgery?', options: ['Gentle tissue handling', 'Adequate exposure', 'Use of antibiotics prophylactically', 'Haemostasis'], correctIndex: 2, explanation: 'Halstead\'s 7 principles are: gentle tissue handling, adequate exposure, haemostasis, asepsis, sharp dissection, tension-free closure, and dead-space elimination. Prophylactic antibiotics are not one of them.' },
            { id: 'os-sp-pre2', question: 'The phase of wound healing primarily responsible for collagen synthesis and epithelialisation is:', options: ['Haemostasis', 'Inflammatory phase', 'Proliferative phase', 'Remodelling phase'], correctIndex: 2, explanation: 'The proliferative phase (3 days–3 weeks) is characterised by fibroblast activity, collagen synthesis, angiogenesis, and epithelialisation.' },
            { id: 'os-sp-pre3', question: 'Tertiary (delayed primary) wound closure is indicated in:', options: ['Clean surgical wounds', 'Contaminated/infected wounds', 'Superficial abrasions', 'Incisional wounds'], correctIndex: 1, explanation: 'Delayed primary closure is used for contaminated wounds. The wound is left open for 4–5 days to allow debridement and reduction of bacterial load before closure.' },
          ],
          postTestQuestions: [
            { id: 'os-sp-post1', question: 'The cell primarily responsible for wound contraction in the proliferative phase is:', options: ['Fibroblast', 'Myofibroblast', 'Macrophage', 'Mast cell'], correctIndex: 1, explanation: 'Myofibroblasts, which have contractile properties similar to smooth muscle, are responsible for wound contraction during the proliferative phase.' },
            { id: 'os-sp-post2', question: 'Wound tensile strength reaches approximately what percentage at 6 weeks?', options: ['20%', '50%', '70%', '100%'], correctIndex: 1, explanation: 'At 6 weeks post-surgery, wound tensile strength is approximately 50–60% of original tissue strength. Full strength (around 80%) may take up to a year.' },
            { id: 'os-sp-post3', question: 'Which growth factor plays a key role in wound healing by stimulating fibroblast proliferation?', options: ['TNF-α', 'IL-1', 'TGF-β', 'INF-γ'], correctIndex: 2, explanation: 'TGF-β (transforming growth factor-beta) is a key mediator that stimulates fibroblast proliferation, collagen synthesis, and wound contraction.' },
            { id: 'os-sp-post4', question: 'Dead space in a wound most commonly leads to:', options: ['Keloid formation', 'Haematoma or seroma', 'Wound dehiscence', 'Neuroma'], correctIndex: 1, explanation: 'Dead space (areas not obliterated by tissue apposition) accumulates blood or serous fluid, creating haematoma or seroma, which predisposes to infection.' },
            { id: 'os-sp-post5', question: 'Informed consent for oral surgical procedures requires that the patient understands:', options: ['Only the procedure itself', 'Procedure, risks, and alternatives', 'Only the post-op instructions', 'Only the anaesthetic method'], correctIndex: 1, explanation: 'Valid informed consent requires disclosure of the nature of the procedure, risks and benefits, and alternatives, including no treatment.' },
          ],
          flashcards: [
            { front: 'Halstead\'s 7 principles (mnemonic GHASTS D)', back: 'Gentle tissue handling, Haemostasis, Asepsis, Sharp dissection, Tension-free closure, Space (adequate exposure), Dead-space elimination' },
            { front: 'Phase 1 of wound healing', back: 'Haemostasis — platelet plug, fibrin clot formation (0–3 hours)' },
            { front: 'Phase 2 of wound healing', back: 'Inflammation — neutrophils then macrophages clean wound debris (1–5 days)' },
            { front: 'Phase 3 of wound healing', back: 'Proliferation — fibroblasts, angiogenesis, epithelialisation (3 days–3 weeks)' },
            { front: 'Phase 4 of wound healing', back: 'Remodelling — collagen cross-linking, scar maturation (3 weeks–1 year)' },
          ],
        },
        {
          slug: 'os-suturing',
          title: 'Suturing Materials and Techniques',
          shortDescription: 'Classification of sutures, properties, needle types, and suturing techniques used in oral surgery.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Classify suture materials as absorbable vs. non-absorbable',
            'Compare monofilament vs. multifilament (braided) sutures',
            'Describe properties of common suture materials: silk, vicryl, catgut, nylon',
            'List suturing techniques used in oral surgery',
          ],
          notes: `<h2>Suturing Materials and Techniques</h2>
<h3>What is a Suture?</h3>
<p>A suture is a strand used to approximate wound edges, facilitate haemostasis, and close dead space.</p>
<h3>Classification of Sutures</h3>
<h4>Based on Absorption:</h4>
<ul>
<li><strong>Absorbable</strong>: Lose tensile strength within 60 days. Broken down by hydrolysis (synthetic) or proteolysis (natural).</li>
<li><strong>Non-absorbable</strong>: Retain tensile strength >60 days. Require removal.</li>
</ul>
<h4>Based on Structure:</h4>
<ul>
<li><strong>Monofilament</strong>: Single strand — lower tissue drag, less wicking effect, less tissue reaction (e.g., nylon, polypropylene, PDS)</li>
<li><strong>Multifilament (braided)</strong>: Multiple strands twisted/braided — better handling, higher tissue reaction, more wicking (e.g., silk, vicryl)</li>
</ul>
<h3>Common Suture Materials</h3>
<table>
<tr><th>Suture</th><th>Type</th><th>Tensile strength</th><th>Notes</th></tr>
<tr><td>Silk</td><td>Non-absorbable, braided</td><td>Lost in 1 year</td><td>Most popular in oral surgery; easy to handle but causes tissue reaction</td></tr>
<tr><td>Catgut (plain)</td><td>Absorbable, natural</td><td>7–10 days</td><td>Dissolved by proteolytic enzymes; causes significant tissue reaction</td></tr>
<tr><td>Chromic catgut</td><td>Absorbable, natural</td><td>21 days</td><td>Chrome treatment delays absorption; less tissue reaction than plain</td></tr>
<tr><td>Vicryl (polyglactin)</td><td>Absorbable, synthetic, braided</td><td>21–28 days</td><td>Hydrolysis; minimal tissue reaction; commonly used in oral surgery</td></tr>
<tr><td>PDS (polydioxanone)</td><td>Absorbable, synthetic, monofilament</td><td>42 days</td><td>Slow absorption; used where prolonged support needed</td></tr>
<tr><td>Nylon (Ethilon)</td><td>Non-absorbable, monofilament</td><td>Permanent</td><td>Minimal tissue reaction; good for skin closure</td></tr>
<tr><td>Prolene (polypropylene)</td><td>Non-absorbable, monofilament</td><td>Permanent</td><td>Excellent knot security; used for fine closure</td></tr>
</table>
<h3>Suture Sizes</h3>
<p>Expressed as number of zeros: 2-0, 3-0 (coarser) → 4-0, 5-0, 6-0 (finer). In oral surgery, <strong>3-0 is most commonly used</strong>.</p>
<h3>Suturing Techniques</h3>
<ul>
<li><strong>Simple interrupted</strong>: Most common; each stitch tied separately; best for most oral wounds</li>
<li><strong>Continuous (running)</strong>: Single suture runs entire wound; faster but if breaks, entire wound opens</li>
<li><strong>Horizontal mattress</strong>: Everts wound edges; good for flap surgery</li>
<li><strong>Vertical mattress</strong>: Best eversion; reduces dead space</li>
<li><strong>Figure-of-eight</strong>: Used at extraction sockets to control bleeding</li>
<li><strong>Sling suture</strong>: Used in periodontal surgery to support papilla</li>
</ul>
<h3>Knot Tying</h3>
<p>Most common: <strong>Reef knot (square knot)</strong> — 3 throws for absorbable, 2 for non-absorbable monofilament. Surgeon's knot adds an extra throw to the first pass for security.</p>`,
          keyPoints: [
            '3-0 silk is the most common suture used in routine oral surgery',
            'Vicryl (polyglactin 910) is the most popular synthetic absorbable suture in oral surgery',
            'Monofilament = less infection risk; Braided = better handling',
            'Catgut absorbed by proteolysis; synthetic absorbables by hydrolysis',
            'Figure-of-eight suture is specifically used at extraction sockets',
            'Simple interrupted suture is the most commonly used technique',
          ],
          mnemonics: [
            '"Vicryl Wins Vivas" — Vicryl (polyglactin) is the answer to most viva questions about synthetic absorbable sutures',
            '"Never Can Provide Pure Silk" — Non-absorbable sutures: Nylon, Cotton, Prolene, Polyester, Silk',
          ],
          clinicalRelevance: 'Correct suture selection reduces infection, promotes healing, and avoids complications. Using non-absorbable sutures intra-orally requires timely removal (5–7 days) to prevent epithelial embedding and sinus formation.',
          vivaQuestions: [
            { q: 'What is the most commonly used suture in oral surgery?', a: '3-0 silk is the most commonly used suture in routine oral surgery due to ease of handling, good knot security, and visibility.' },
            { q: 'Compare monofilament and multifilament sutures.', a: 'Monofilament: single strand, less tissue drag, less wicking, less infection risk, but harder to handle and more memory. Multifilament (braided): better handling, better knot security, but more wicking effect and higher tissue reaction/infection risk.' },
            { q: 'How is catgut absorbed?', a: 'Plain catgut is absorbed by proteolysis (enzymatic digestion by tissue enzymes). Chromic catgut is treated with chromic acid to delay absorption. Both cause significant tissue reaction compared to synthetic absorbables.' },
            { q: 'What is the figure-of-eight suture and when is it used?', a: 'The figure-of-eight suture crosses from one side of the socket to the other in a figure-of-eight pattern. It is used at extraction sockets to control post-extraction haemorrhage and hold blood clot in place.' },
          ],
          relatedTopics: ['os-surgical-principles', 'os-exodontia-principles'],
          preTestQuestions: [
            { id: 'os-su-pre1', question: 'Vicryl (polyglactin 910) sutures are absorbed by:', options: ['Proteolysis', 'Hydrolysis', 'Phagocytosis', 'Bacterial action'], correctIndex: 1, explanation: 'Synthetic absorbable sutures like Vicryl are broken down by hydrolysis (reaction with water), which is more predictable and causes less tissue reaction than the proteolysis seen with natural sutures like catgut.' },
            { id: 'os-su-pre2', question: 'The most commonly used suture in routine oral surgery is:', options: ['3-0 nylon', '3-0 silk', '4-0 vicryl', '2-0 catgut'], correctIndex: 1, explanation: '3-0 silk is the most widely used suture in routine oral surgery due to its excellent handling properties, good knot security, and easy visibility in the oral cavity.' },
            { id: 'os-su-pre3', question: 'Which suturing technique is specifically used at extraction sockets to control bleeding?', options: ['Simple interrupted', 'Continuous mattress', 'Figure-of-eight', 'Sling suture'], correctIndex: 2, explanation: 'The figure-of-eight suture is used at extraction sockets. It crosses from buccal to lingual papillae in a figure-8 pattern, compressing the socket margins and stabilising the blood clot.' },
          ],
          postTestQuestions: [
            { id: 'os-su-post1', question: 'The tensile strength of chromic catgut is maintained for approximately:', options: ['3–5 days', '7–10 days', '21 days', '60 days'], correctIndex: 2, explanation: 'Chromic catgut maintains tensile strength for approximately 21 days (compared to 7–10 days for plain catgut). Chrome treatment delays enzymatic breakdown.' },
            { id: 'os-su-post2', question: 'Which suture has the LEAST tissue reactivity?', options: ['Silk', 'Plain catgut', 'Chromic catgut', 'Nylon (monofilament)'], correctIndex: 3, explanation: 'Monofilament nylon (Ethilon) has the least tissue reactivity. Silk has significant tissue reaction; catgut has the highest among absorbables due to proteolytic breakdown products.' },
            { id: 'os-su-post3', question: 'A "sling suture" is used in:', options: ['Extraction sockets', 'Periapical surgery', 'Periodontal flap surgery', 'Fracture repair'], correctIndex: 2, explanation: 'The sling suture is used in periodontal flap surgery to support individual papillae and maintain flap position around teeth without placing sutures directly over the bone.' },
            { id: 'os-su-post4', question: 'PDS (polydioxanone) is characterised by all EXCEPT:', options: ['Synthetic absorbable', 'Monofilament', 'Tensile strength maintained for 42 days', 'Absorbed by proteolysis'], correctIndex: 3, explanation: 'PDS is a synthetic absorbable monofilament suture absorbed by hydrolysis (not proteolysis). It maintains tensile strength for approximately 42 days — longer than Vicryl.' },
            { id: 'os-su-post5', question: 'The number of throws required for a square reef knot with silk suture is:', options: ['1', '2', '3', '4'], correctIndex: 1, explanation: 'A standard reef (square) knot requires 3 throws (1-2-1 or 1-1-1) for non-absorbable sutures like silk. For monofilament sutures, more throws are needed due to their springback (memory).' },
          ],
          flashcards: [
            { front: 'Most common suture in oral surgery', back: '3-0 Silk' },
            { front: 'Vicryl (polyglactin 910)', back: 'Synthetic absorbable, braided; absorbed by hydrolysis in ~70 days; tensile strength lost by 21–28 days' },
            { front: 'Plain catgut absorption mechanism', back: 'Proteolysis (enzymatic breakdown); absorbed in 7–10 days' },
            { front: 'Figure-of-eight suture use', back: 'Extraction socket haemostasis and blood clot retention' },
            { front: 'Monofilament advantage', back: 'Less tissue drag, less wicking (capillary action), less infection risk' },
          ],
        },
        {
          slug: 'os-asepsis',
          title: 'Asepsis, Sterilisation & Infection Control',
          shortDescription: 'Methods of sterilisation and disinfection, cross-infection control, universal precautions in oral surgery.',
          difficulty: 'easy',
          estimatedMinutes: 18,
          yearTag: 'FinalBDS',
          highYield: false,
          learningObjectives: [
            'Differentiate sterilisation from disinfection',
            'Describe methods of sterilisation: autoclaving, dry heat, chemical, radiation',
            'Enumerate universal precautions in oral surgery',
            'Explain the Spaulding classification of instruments',
          ],
          notes: `<h2>Asepsis, Sterilisation and Infection Control</h2>
<h3>Key Definitions</h3>
<ul>
<li><strong>Asepsis</strong>: Absence of pathogenic micro-organisms from a working environment</li>
<li><strong>Antisepsis</strong>: Prevention of infection by inhibiting growth of micro-organisms on living tissue</li>
<li><strong>Sterilisation</strong>: Complete destruction of ALL micro-organisms including spores</li>
<li><strong>Disinfection</strong>: Destruction of most pathogens but NOT spores</li>
</ul>
<h3>Spaulding Classification of Instruments</h3>
<ul>
<li><strong>Critical</strong>: Enter sterile tissue/bloodstream → must be sterilised (e.g., surgical instruments, needles)</li>
<li><strong>Semi-critical</strong>: Contact mucous membranes → high-level disinfection minimum (e.g., mirrors, probes)</li>
<li><strong>Non-critical</strong>: Contact intact skin → low-level disinfection (e.g., X-ray head, chair)</li>
</ul>
<h3>Methods of Sterilisation</h3>
<ul>
<li><strong>Autoclaving (moist heat)</strong>: 121°C at 15 psi for 15–20 min, or 134°C at 30 psi for 3–5 min. Gold standard for most instruments.</li>
<li><strong>Dry heat (hot air oven)</strong>: 160°C for 2 hours, or 170°C for 1 hour. For oils, powders, glass. Damages rubber/plastics.</li>
<li><strong>Chemical (ETO — ethylene oxide)</strong>: Gas sterilisation at low temperature. For heat-sensitive items.</li>
<li><strong>Radiation (gamma rays)</strong>: Industrial sterilisation of single-use items.</li>
<li><strong>Glutaraldehyde (2%)</strong>: High-level disinfectant; 10 hours for sterilisation, 20–30 min for disinfection.</li>
</ul>
<h3>Universal Precautions</h3>
<p>All patients treated as potentially infectious. Key measures:</p>
<ul>
<li>Gloves (change for every patient), mask, protective eyewear, gown</li>
<li>Safe needle disposal — never recap by two-handed technique</li>
<li>Proper sharps disposal in puncture-resistant containers</li>
<li>Handwashing — most important single infection control measure</li>
</ul>`,
          keyPoints: [
            'Autoclave (121°C/15 psi/15 min) = gold standard sterilisation for most instruments',
            'Dry heat oven used for oils, powders, and glass (not suitable for rubber)',
            'Sterilisation kills ALL organisms including spores; disinfection does NOT kill spores',
            'Critical instruments must be sterilised; semi-critical need high-level disinfection',
            'Handwashing is the single most important infection control measure',
          ],
          mnemonics: [
            '"Critical = Sterile, Semi = Soak (high-level), Non = Nice wipe (low-level)"',
            'Autoclave: "1-5-5" rule: 121°C, 15 psi, 15 minutes',
          ],
          clinicalRelevance: 'Inadequate sterilisation causes healthcare-associated infections, can transmit HIV, hepatitis B/C, and other blood-borne pathogens. Regulatory compliance is mandatory for dental practice.',
          vivaQuestions: [
            { q: 'What is the difference between sterilisation and disinfection?', a: 'Sterilisation destroys ALL micro-organisms including bacterial spores. Disinfection destroys most pathogens but does NOT kill spores. Sterilisation is absolute; disinfection is partial.' },
            { q: 'What are the parameters for autoclave sterilisation?', a: '121°C at 15 psi for 15–20 minutes (gravity cycle), or 134°C at 30 psi for 3–5 minutes (flash cycle). The gold standard for most dental instruments.' },
            { q: 'What is the Spaulding classification?', a: 'Instruments are classified as: Critical (enter sterile tissues — must be sterilised), Semi-critical (contact mucous membranes — high-level disinfection minimum), and Non-critical (contact intact skin — low-level disinfection).' },
          ],
          relatedTopics: ['os-surgical-principles', 'os-infections'],
          preTestQuestions: [
            { id: 'os-as-pre1', question: 'The most reliable method of sterilisation for surgical instruments is:', options: ['Dry heat oven', 'Autoclaving', '2% Glutaraldehyde soak', 'UV light exposure'], correctIndex: 1, explanation: 'Autoclaving (steam under pressure) is the gold standard for sterilising most dental surgical instruments as it reliably destroys all micro-organisms including spores.' },
            { id: 'os-as-pre2', question: 'Dry heat sterilisation at 160°C is recommended for how long?', options: ['30 minutes', '1 hour', '2 hours', '4 hours'], correctIndex: 2, explanation: 'Standard dry heat sterilisation is 160°C for 2 hours, or 170°C for 1 hour. Dry heat is preferred for items that cannot tolerate moisture (oils, powders, glass instruments).' },
            { id: 'os-as-pre3', question: 'Which type of instrument requires sterilisation according to Spaulding classification?', options: ['Non-critical instruments', 'Semi-critical instruments', 'Critical instruments', 'Environmental surfaces'], correctIndex: 2, explanation: 'Critical instruments penetrate soft tissue or bone and must be sterilised. Examples include forceps, elevators, scalers, and surgical burs.' },
          ],
          postTestQuestions: [
            { id: 'os-as-post1', question: 'Ethylene oxide (ETO) sterilisation is used for:', options: ['Surgical steel instruments', 'Heat-sensitive items like endoscopes', 'Glass syringes', 'Cotton swabs'], correctIndex: 1, explanation: 'ETO is a gas sterilisation method used for heat-sensitive and moisture-sensitive items that cannot withstand autoclaving, such as endoscopes, rubber goods, and electronic equipment.' },
            { id: 'os-as-post2', question: '2% glutaraldehyde achieves sterilisation in:', options: ['20–30 minutes', '1 hour', '3 hours', '10 hours'], correctIndex: 3, explanation: '2% glutaraldehyde (Cidex) achieves high-level disinfection in 20–30 minutes but requires 10 hours to achieve complete sterilisation (including spore destruction).' },
            { id: 'os-as-post3', question: 'The single most important infection control measure in dental practice is:', options: ['Wearing gloves', 'Handwashing', 'Using a mask', 'Autoclaving instruments'], correctIndex: 1, explanation: 'Proper handwashing (hand hygiene) remains the single most important measure for preventing cross-infection in healthcare settings, as confirmed by WHO and CDC guidelines.' },
            { id: 'os-as-post4', question: 'Dental mirrors and probes fall under which Spaulding category?', options: ['Critical', 'Semi-critical', 'Non-critical', 'Ultra-critical'], correctIndex: 1, explanation: 'Dental mirrors and probes contact mucous membranes but do not penetrate soft tissue — classified as semi-critical. They require high-level disinfection at minimum, but sterilisation is preferred.' },
            { id: 'os-as-post5', question: 'The recommended method for disposal of used dental needles is:', options: ['In the regular waste bin', 'In a puncture-resistant sharps container', 'Recapping with two hands then disposal', 'Bending before disposal'], correctIndex: 1, explanation: 'Used needles must be disposed of immediately in a puncture-resistant sharps container (hard-walled, leak-proof). Two-handed recapping is prohibited as it is the most common cause of needlestick injury.' },
          ],
          flashcards: [
            { front: 'Autoclave parameters (standard)', back: '121°C at 15 psi for 15–20 minutes' },
            { front: 'Dry heat oven parameters', back: '160°C for 2 hours OR 170°C for 1 hour' },
            { front: 'Critical instruments example', back: 'Forceps, elevators, scalers, surgical burs — must be sterilised' },
            { front: 'Difference: sterilisation vs. disinfection', back: 'Sterilisation kills ALL organisms including spores; disinfection kills most but NOT spores' },
            { front: 'ETO sterilisation used for', back: 'Heat-sensitive items (endoscopes, plastics, rubber goods)' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 2 — LOCAL ANESTHESIA (Malamed)
    // ============================================================
    {
      id: 'os-u2',
      title: 'Local Anesthesia in Dentistry',
      topics: [
        {
          slug: 'os-la-pharmacology',
          title: 'Pharmacology of Local Anesthetics',
          shortDescription: 'Mechanism of action, chemistry, pharmacokinetics, and vasoconstrictors of dental local anesthetics.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Explain the mechanism of action of local anaesthetics',
            'Compare amide vs. ester local anaesthetics',
            'Describe the role and pharmacology of vasoconstrictors',
            'List maximum doses of common local anaesthetic agents',
          ],
          notes: `<h2>Pharmacology of Local Anesthetics</h2>
<h3>Definition</h3>
<p>Local anaesthetics are drugs that produce reversible blockade of nerve conduction when applied to a nerve in adequate concentration, without affecting consciousness.</p>
<h3>Mechanism of Action</h3>
<p>LA molecules (base form) penetrate the nerve membrane and inside the axon, the ionised form (cation) binds to <strong>voltage-gated sodium channels from the inside</strong>, blocking Na⁺ influx and preventing depolarisation. No action potential = no pain transmission.</p>
<p><strong>Key concept</strong>: LA works better in alkaline (less inflamed) tissue. In infected/acidotic tissue, LA exists mostly in ionised form → cannot cross lipid membrane → reduced efficacy.</p>
<h3>Chemistry: Amide vs. Ester</h3>
<table>
<tr><th>Feature</th><th>Amide</th><th>Ester</th></tr>
<tr><td>Examples</td><td>Lidocaine, Mepivacaine, Bupivacaine, Articaine, Prilocaine</td><td>Procaine, Benzocaine, Tetracaine, Cocaine</td></tr>
<tr><td>Metabolism</td><td>Liver (microsomal enzymes)</td><td>Plasma (pseudocholinesterase)</td></tr>
<tr><td>Allergenicity</td><td>Rare</td><td>More common (PABA metabolite)</td></tr>
<tr><td>Stability</td><td>More stable</td><td>Less stable</td></tr>
</table>
<h3>Common Dental Local Anaesthetics</h3>
<ul>
<li><strong>Lidocaine (lignocaine) 2%</strong>: Most widely used in dentistry. 1:80,000 or 1:100,000 epinephrine. Max dose: 4.4 mg/kg (plain), higher with vasoconstrictor.</li>
<li><strong>Mepivacaine 3%</strong>: No vasoconstrictor needed; used when vasoconstrictors are contraindicated.</li>
<li><strong>Bupivacaine 0.5%</strong>: Longest acting; used for post-op pain control (up to 8 hours).</li>
<li><strong>Articaine 4%</strong>: Unique — both amide and ester groups; better bone penetration; most popular in Europe.</li>
<li><strong>Prilocaine</strong>: Least cardiovascular toxicity; risk of methaemoglobinaemia in high doses.</li>
</ul>
<h3>Vasoconstrictors</h3>
<ul>
<li><strong>Epinephrine (adrenaline)</strong>: Most common. 1:50,000 (highest concentration used), 1:80,000, 1:100,000, 1:200,000. Increases onset, prolongs duration, reduces systemic toxicity, provides haemostasis.</li>
<li><strong>Felypressin</strong>: Used with prilocaine; no β-adrenergic effects; safer in cardiac patients.</li>
</ul>
<h3>Contraindications to Vasoconstrictors</h3>
<p>Absolute: Phaeochromocytoma, uncontrolled hyperthyroidism, cocaine use. Relative: Severe hypertension, unstable angina, recent MI (within 6 months).</p>`,
          keyPoints: [
            'LA blocks Na⁺ channels from INSIDE the nerve — must penetrate membrane in base form',
            'Acidic (infected) tissue → more ionised LA → reduced efficacy',
            'Amides (lidocaine) metabolised in liver; Esters metabolised by plasma pseudocholinesterase',
            'Esters cause more allergic reactions (PABA metabolite)',
            'Lidocaine 2% with 1:100,000 epinephrine = gold standard dental LA',
            'Bupivacaine = longest acting LA (good for post-op pain)',
          ],
          mnemonics: [
            '"Amy\'s Esters Plasma" — Amides metabolised by liver, Esters by Plasma pseudocholinesterase',
            'Amides: "Lilly MeBu APt" — Lidocaine, Mepivacaine, Bupivacaine, Articaine, Prilocaine',
            'Esters: "CPTB" — Cocaine, Procaine, Tetracaine, Benzocaine',
          ],
          clinicalRelevance: 'LA pharmacology determines drug selection for patient medical status. Liver disease → amides require dose reduction. Pseudocholinesterase deficiency → avoid esters. Cardiac disease → minimise epinephrine concentration.',
          vivaQuestions: [
            { q: 'Explain the mechanism of action of local anaesthetics.', a: 'LA molecules in their base form (uncharged) cross the lipid nerve membrane. Inside the axon, they become ionised (cationic form) and bind to voltage-gated Na⁺ channels from the internal side, blocking Na⁺ influx. This prevents membrane depolarisation and action potential propagation, resulting in reversible conduction block.' },
            { q: 'Why does local anaesthesia fail in infected tissues?', a: 'Infected tissues have a lower pH (acidic). At low pH, LA molecules exist predominantly in the ionised (cationic) form and cannot cross the lipid nerve membrane. Since the uncharged base form is needed for membrane penetration, the drug cannot reach its intracellular target, resulting in reduced anaesthetic efficacy.' },
            { q: 'Compare amide and ester local anaesthetics.', a: 'Amides (lidocaine, bupivacaine, mepivacaine): metabolised in the liver, rare allergic reactions, more stable in solution. Esters (procaine, benzocaine): metabolised by plasma pseudocholinesterase, higher allergy risk due to PABA metabolite, less stable.' },
            { q: 'What are the roles of vasoconstrictors in local anaesthesia?', a: 'Vasoconstrictors: 1) Slow systemic absorption, reducing peak plasma LA concentration and systemic toxicity; 2) Prolong duration of anaesthesia; 3) Improve onset; 4) Provide surgical haemostasis (epinephrine).' },
          ],
          relatedTopics: ['os-la-maxillary', 'os-la-mandibular', 'os-la-complications'],
          preTestQuestions: [
            { id: 'os-lap-pre1', question: 'Local anaesthetics block nerve conduction by binding to:', options: ['Potassium channels', 'Calcium channels', 'Voltage-gated sodium channels', 'Acetylcholine receptors'], correctIndex: 2, explanation: 'Local anaesthetics block voltage-gated Na⁺ channels from the intracellular side, preventing sodium influx and action potential propagation.' },
            { id: 'os-lap-pre2', question: 'Which local anaesthetic is metabolised by plasma pseudocholinesterase?', options: ['Lidocaine', 'Bupivacaine', 'Procaine', 'Mepivacaine'], correctIndex: 2, explanation: 'Ester-type LA agents (procaine, benzocaine, tetracaine, cocaine) are metabolised by plasma pseudocholinesterase. Amide-type agents are metabolised by liver enzymes.' },
            { id: 'os-lap-pre3', question: 'Local anaesthesia is less effective in infected tissue because:', options: ['Increased vascularity removes the drug faster', 'Acidic pH shifts LA to ionised form unable to cross membranes', 'Bacteria inactivate the drug', 'Oedema dilutes the drug'], correctIndex: 1, explanation: 'At the acidic pH of infected tissue, LA exists predominantly as the ionised cation, which cannot cross the lipid nerve membrane to reach its intracellular target.' },
          ],
          postTestQuestions: [
            { id: 'os-lap-post1', question: 'Prilocaine in high doses can cause:', options: ['Methaemoglobinaemia', 'Malignant hyperthermia', 'Agranulocytosis', 'Renal failure'], correctIndex: 0, explanation: 'Prilocaine is metabolised to orthotoluidine, which converts haemoglobin to methaemoglobin. High doses (>600 mg) can cause clinically significant methaemoglobinaemia, especially in patients with G6PD deficiency.' },
            { id: 'os-lap-post2', question: 'The maximum dose of lidocaine with epinephrine is:', options: ['2.2 mg/kg', '4.4 mg/kg', '7.0 mg/kg', '9.0 mg/kg'], correctIndex: 2, explanation: 'Lidocaine with vasoconstrictor: maximum dose is 7 mg/kg (up to 500 mg absolute maximum). Without vasoconstrictor: 4.4 mg/kg (up to 300 mg).' },
            { id: 'os-lap-post3', question: 'Articaine 4% is unique among dental LAs because:', options: ['It has no vasoconstrictor', 'It contains both amide and ester groups', 'It is the only topical anaesthetic', 'It does not cross the blood-brain barrier'], correctIndex: 1, explanation: 'Articaine is unique in that it contains both an amide link and an ester side chain, giving it properties of both classes. It also has a thiophene ring, which enhances lipid solubility and bone penetration.' },
            { id: 'os-lap-post4', question: 'Felypressin as a vasoconstrictor is used with:', options: ['Lidocaine', 'Bupivacaine', 'Prilocaine', 'Mepivacaine'], correctIndex: 2, explanation: 'Felypressin is used as the vasoconstrictor with prilocaine (Citanest with octapressin). It acts on vasopressin receptors rather than adrenergic receptors, making it safer in cardiac patients.' },
            { id: 'os-lap-post5', question: 'The local anaesthetic with the LONGEST duration of action is:', options: ['Lidocaine', 'Mepivacaine', 'Prilocaine', 'Bupivacaine'], correctIndex: 3, explanation: 'Bupivacaine (Marcaine) has the longest duration of action among dental LAs — up to 8 hours for soft tissue anaesthesia — making it valuable for post-operative pain control.' },
          ],
          flashcards: [
            { front: 'LA mechanism of action', back: 'Blocks voltage-gated Na⁺ channels from INSIDE the nerve → prevents depolarisation' },
            { front: 'Why LA fails in infection', back: 'Acidic pH → LA stays ionised → cannot cross lipid membrane' },
            { front: 'Amide LAs (5 examples)', back: 'Lidocaine, Mepivacaine, Bupivacaine, Articaine, Prilocaine (remember: "Lilly MeBu APt")' },
            { front: 'Ester LAs (4 examples)', back: 'Cocaine, Procaine, Tetracaine, Benzocaine (remember: "CPTB")' },
            { front: 'Bupivacaine use', back: 'Longest-acting LA; used for post-operative pain control (up to 8 hours)' },
          ],
        },
        {
          slug: 'os-la-mandibular',
          title: 'Inferior Alveolar Nerve Block & Mandibular Anaesthesia',
          shortDescription: 'IANB technique, Gow-Gates, Akinosi, and supplemental mandibular anaesthesia techniques.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Describe the technique of inferior alveolar nerve block (IANB)',
            'Identify the landmarks for IANB',
            'Describe the Gow-Gates and Akinosi techniques as alternatives to IANB',
            'List the nerves anaesthetised by IANB',
          ],
          notes: `<h2>Inferior Alveolar Nerve Block (IANB)</h2>
<h3>Overview</h3>
<p>The IANB (Halsted technique) is the most commonly used injection in dentistry for mandibular anaesthesia. It anaesthetises the inferior alveolar nerve as it enters the mandibular foramen.</p>
<h3>Nerves Anaesthetised by IANB</h3>
<ul>
<li><strong>Inferior alveolar nerve</strong>: All mandibular teeth on the injected side, buccal periodontium and bone of premolars and molars</li>
<li><strong>Mental nerve</strong> (terminal branch): Skin of lower lip, chin</li>
<li><strong>Incisive nerve</strong>: Pulp of mandibular anterior teeth</li>
<li><strong>Lingual nerve</strong> (usually anaesthetised simultaneously): Anterior 2/3 of tongue, floor of mouth, lingual gingiva of mandibular teeth</li>
</ul>
<h3>Mandibular Foramen Location</h3>
<p>Located on the medial (inner) surface of the ramus, at the level of the occlusal plane in adults. In children, the foramen is <strong>below</strong> the occlusal plane → inject higher in children.</p>
<h3>IANB (Halsted) Technique</h3>
<ol>
<li>Patient's mouth wide open; locate the retromolar triangle</li>
<li>Palpate the internal oblique ridge (coronoid notch)</li>
<li>Syringe barrel over the contralateral premolars (pointing across from the opposite side)</li>
<li>Insert needle just medial to the internal oblique ridge, at the height of the pterygomandibular raphe</li>
<li>Advance ~20–25 mm until bone is contacted, withdraw 1 mm, aspirate, inject 1.5 mL slowly</li>
<li>Withdraw halfway, deposit 0.5 mL for lingual nerve</li>
</ol>
<h3>Signs of Successful IANB</h3>
<p>Tingling/numbness of lower lip and chin (mental nerve — indicates good IAN block).</p>
<h3>Alternative Techniques</h3>
<ul>
<li><strong>Gow-Gates technique</strong>: Injection at neck of condyle; anaesthetises all branches of mandibular nerve (V3). Higher success rate. Wider mouth opening, needle directed toward tragus of ear. Slower onset (5 min).</li>
<li><strong>Akinosi (closed-mouth) technique</strong>: Used when trismus prevents mouth opening. Needle inserted parallel to maxillary occlusal plane along maxillary tuberosity. Technique of choice for trismus.</li>
<li><strong>Buccal nerve block</strong>: Separate injection needed for buccal soft tissues of lower molars (long buccal nerve not blocked by IANB).</li>
</ul>
<h3>Causes of Failed IANB</h3>
<ul>
<li>Injection too low or too high</li>
<li>Aberrant anatomy (bifid mandibular canal)</li>
<li>Accessory innervation (nerve to mylohyoid)</li>
<li>Active infection (acidic pH)</li>
<li>Overlapping innervation from contralateral side (lower incisors)</li>
</ul>`,
          keyPoints: [
            'IANB anaesthetises IAN, lingual nerve, mental nerve, and incisive nerve',
            'Syringe barrel directed across from OPPOSITE side premolars',
            'Needle advanced 20–25 mm; aspiration mandatory before injection',
            'Sign of successful IANB = tingling/numbness of lower lip and chin',
            'Gow-Gates: at condyle neck, anaesthetises entire V3 — highest success rate',
            'Akinosi (closed mouth): for trismus patients',
            'Long buccal nerve NOT blocked by IANB → separate buccal nerve block needed',
          ],
          mnemonics: [
            '"IAN blocks Lower 4 structures" — Inferior alveolar, Anterior teeth (incisive), Numbness of lip (mental), Lingual nerve',
            'Akinosi = "A-kinosi = A-trismus" (for when patient cannot open)',
          ],
          clinicalRelevance: 'IANB is the fundamental technique for all mandibular posterior dental procedures. Failure is the most common cause of inadequate anaesthesia. Understanding alternative techniques is essential for clinical problem-solving.',
          vivaQuestions: [
            { q: 'List the nerves anaesthetised by a standard IANB.', a: 'The inferior alveolar nerve (all mandibular teeth, periodontium), lingual nerve (anterior 2/3 tongue, floor of mouth, lingual gingiva), mental nerve (lower lip, chin), and incisive nerve (pulp of anterior mandibular teeth).' },
            { q: 'What is the technique of choice for a patient with trismus who needs mandibular anaesthesia?', a: 'The Akinosi (closed-mouth or Vazirani-Akinosi) technique. The patient keeps the mouth closed, and the needle is inserted along the medial surface of the ramus, parallel to the maxillary occlusal plane, just lateral to the pterygomandibular raphe, directed posteriorly along the maxillary tuberosity.' },
            { q: 'Why does IANB sometimes fail for mandibular incisors?', a: 'Mandibular incisors may receive overlapping innervation from the contralateral incisive nerve crossing the midline. A bilateral IANB or supplemental infiltration is sometimes required for reliable incisor anaesthesia.' },
          ],
          relatedTopics: ['os-la-pharmacology', 'os-la-maxillary', 'os-la-complications'],
          preTestQuestions: [
            { id: 'os-lam-pre1', question: 'In the Halsted (standard) IANB technique, the syringe barrel is directed over:', options: ['Ipsilateral canine', 'Ipsilateral first molar', 'Contralateral premolars', 'Contralateral molars'], correctIndex: 2, explanation: 'In the standard IANB, the syringe barrel is positioned over the contralateral (opposite side) premolars. This directs the needle medially across the midline to approach the mandibular foramen on the injection side.' },
            { id: 'os-lam-pre2', question: 'The Gow-Gates technique deposits LA solution at the:', options: ['Mandibular foramen', 'Neck of the condyle', 'Mental foramen', 'Pterygomandibular space'], correctIndex: 1, explanation: 'The Gow-Gates technique targets the neck of the condyle, injecting near the condylar neck. This anaesthetises the entire mandibular division (V3) including all branches, providing a more comprehensive block with higher success rates.' },
            { id: 'os-lam-pre3', question: 'A sign of a successful IANB is:', options: ['Anaesthesia of the upper lip', 'Tingling/numbness of the lower lip and chin', 'Numbness of the tongue only', 'Reduced salivation'], correctIndex: 1, explanation: 'Tingling and numbness of the lower lip and chin indicates successful anaesthesia of the mental nerve (terminal branch of IAN), confirming the inferior alveolar nerve has been blocked.' },
          ],
          postTestQuestions: [
            { id: 'os-lam-post1', question: 'The long buccal nerve is NOT blocked by standard IANB. It is a branch of:', options: ['Inferior alveolar nerve', 'Lingual nerve', 'Buccal branch of mandibular nerve (V3)', 'Facial nerve'], correctIndex: 2, explanation: 'The long buccal (buccinator) nerve is a branch of the anterior division of the mandibular nerve (V3). It supplies the buccal soft tissues of the lower molars and requires a separate buccal nerve block.' },
            { id: 'os-lam-post2', question: 'In children, the mandibular foramen is located:', options: ['At the occlusal plane', 'Above the occlusal plane', 'Below the occlusal plane', 'At the same position as adults'], correctIndex: 2, explanation: 'In children, the mandibular foramen is located below the occlusal plane because the mandible is smaller. This means the injection site must be slightly higher than in adults to correctly target the foramen.' },
            { id: 'os-lam-post3', question: 'Bifid mandibular canal is a cause of failed IANB. Its incidence is approximately:', options: ['0.1%', '1%', '8%', '25%'], correctIndex: 2, explanation: 'Bifid mandibular canal occurs in approximately 0.9–8% of patients (varies by study). When present, a second IAN canal means only one is anaesthetised by the standard technique, causing partial anaesthetic failure.' },
            { id: 'os-lam-post4', question: 'The Akinosi closed-mouth technique is especially useful for:', options: ['Upper molar anaesthesia', 'Patients with trismus', 'Children', 'Patients allergic to epinephrine'], correctIndex: 1, explanation: 'The Akinosi (Vazirani-Akinosi) closed-mouth block is the technique of choice when trismus (inability to open the mouth) prevents the standard IANB approach.' },
            { id: 'os-lam-post5', question: 'The nerve to mylohyoid, when present as an accessory nerve, can cause incomplete IANB because it supplies:', options: ['The tongue', 'The mandibular first molar pulp (partially)', 'The upper lip', 'The TMJ'], correctIndex: 1, explanation: 'The nerve to mylohyoid branches from the inferior alveolar nerve before it enters the mandibular foramen. It may provide accessory innervation to the mandibular first molar, causing pulpal anaesthesia failure even with a successful IAN block.' },
          ],
          flashcards: [
            { front: 'Nerves blocked by IANB', back: 'Inferior alveolar, Lingual, Mental, Incisive nerves' },
            { front: 'Gow-Gates injection site', back: 'Neck of the condyle — anaesthetises entire V3' },
            { front: 'Akinosi technique indication', back: 'Trismus — performed with mouth CLOSED' },
            { front: 'Sign of successful IANB', back: 'Tingling/numbness of lower lip and chin (mental nerve)' },
            { front: 'Why separate buccal nerve block needed', back: 'Long buccal nerve is NOT anaesthetised by IANB' },
          ],
        },
        {
          slug: 'os-la-complications',
          title: 'Complications of Local Anaesthesia',
          shortDescription: 'Local and systemic complications of dental LA: toxicity, allergy, trismus, haematoma, needle breakage.',
          difficulty: 'hard',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'List local and systemic complications of local anaesthesia',
            'Describe the management of LA toxicity and anaphylaxis',
            'Explain the causes and management of trismus after LA injection',
            'Identify facial nerve palsy as a complication of IANB',
          ],
          notes: `<h2>Complications of Local Anaesthesia</h2>
<h3>Classification</h3>
<p><strong>Local complications</strong>: Trismus, haematoma, facial nerve palsy, infection, needle breakage, burning on injection, paraesthesia, tissue sloughing, oedema.</p>
<p><strong>Systemic complications</strong>: LA overdose/toxicity, allergy, psychogenic reactions (vasovagal syncope, hyperventilation), drug interactions.</p>
<h3>Local Complications</h3>
<h4>Trismus</h4>
<p>Restricted mouth opening after LA injection. Causes: Multiple injections, contaminated solution, bleeding into pterygoid space, low-grade infection. Management: Warm moist heat, jaw exercises, NSAIDs, muscle relaxants; usually resolves in 1–2 weeks.</p>
<h4>Haematoma</h4>
<p>Accumulation of blood in tissues after arterial puncture (most common with PSA and infraorbital blocks). Management: Pressure immediately, cold pack, reassure patient. Resolves in 7–14 days.</p>
<h4>Facial Nerve Palsy</h4>
<p>Uncommon complication of IANB if needle is placed too posteriorly and LA enters the parotid gland, blocking the facial nerve branches. Temporary; resolves as LA wears off. Protect the eye (tape closed).</p>
<h4>Needle Breakage</h4>
<p>Risk: Bending needle before injection, using fine (30-gauge) needles. Prevention: Never bend needles, insert to <2/3 needle length, never redirect without partial withdrawal. If broken: leave if visible and remove with haemostat; if lost, refer for surgical retrieval.</p>
<h4>Paraesthesia</h4>
<p>Persistent altered sensation. Most common after mandibular blocks (lingual nerve > IAN). Usually transient but can be permanent. Associated with articaine and prilocaine use in some reports.</p>
<h3>Systemic Complications</h3>
<h4>LA Overdose (Toxicity)</h4>
<p>Due to inadvertent intravascular injection or dose exceeded. <strong>CNS effects</strong> (first): tingling of lips/tongue, metallic taste, dizziness → seizures. <strong>CVS effects</strong> (higher doses): arrhythmias, cardiovascular collapse. Management: O₂, ventilation, benzodiazepines for seizures, CPR.</p>
<h4>Allergy</h4>
<p>True allergy to amides is rare. More common with esters (PABA metabolite). Anaphylaxis management: Epinephrine 0.3 mg IM (lateral thigh), O₂, supine position, call emergency services, antihistamine, corticosteroids.</p>
<h4>Vasovagal Syncope</h4>
<p>Most common systemic complication in dental office. Not a true LA complication. Management: Lay patient flat (Trendelenburg), loosen clothing, O₂, spirit of ammonia.</p>`,
          keyPoints: [
            'Facial nerve palsy after IANB = needle too posterior → LA into parotid gland',
            'Haematoma most common with PSA block (posterior superior alveolar)',
            'First sign of LA CNS toxicity = tingling lips, metallic taste, then seizures',
            'True allergy to amide LAs is rare; esters cause more allergic reactions',
            'Vasovagal syncope = most common "medical emergency" in dental office',
            'Paraesthesia (especially lingual nerve) is a known complication of mandibular blocks',
          ],
          mnemonics: [
            '"Too Posterior Affects Face" — IANB placed too posteriorly → into parotid → Facial nerve palsy',
            'LA toxicity sequence: "Taste → Tingle → Tremors → Convulsions → Coma → Cardiovascular collapse"',
          ],
          clinicalRelevance: 'Complications can range from minor (haematoma) to life-threatening (anaphylaxis, cardiovascular collapse). Every dentist must be able to identify and manage these emergencies.',
          vivaQuestions: [
            { q: 'What is the most common local complication of IANB?', a: 'Trismus is the most common local complication. Multiple injections, contaminated solution, or haemorrhage into the pterygoid muscle space can cause muscle spasm and restricted mouth opening. It usually resolves in 1–2 weeks with conservative management.' },
            { q: 'How does facial nerve palsy occur as a complication of IANB?', a: 'If the needle is placed too posteriorly during IANB, it may penetrate the parotid gland. LA deposited within the parotid capsule diffuses to block the facial nerve branches passing through the gland, causing temporary ipsilateral facial palsy. The eye must be protected with tape as the blink reflex is lost.' },
            { q: 'Describe the management of anaphylaxis in the dental office.', a: 'Stop the offending agent. Immediately administer epinephrine 0.3 mg IM into the anterolateral thigh (0.3 mL of 1:1000). Place patient supine with legs elevated. Administer 100% O₂. Call emergency medical services. Follow with antihistamines (diphenhydramine) and corticosteroids (hydrocortisone IV). Monitor and be prepared for CPR.' },
          ],
          relatedTopics: ['os-la-pharmacology', 'os-la-mandibular', 'os-medically-compromised'],
          preTestQuestions: [
            { id: 'os-lac-pre1', question: 'Facial nerve palsy following IANB is caused by:', options: ['Intravascular injection', 'Needle placed too anteriorly', 'LA deposited into the parotid gland (needle too posterior)', 'Excessive injection volume'], correctIndex: 2, explanation: 'Facial nerve palsy after IANB results from the needle being placed too posteriorly and entering the parotid gland. LA diffuses to block the facial nerve branches within the parotid, causing temporary ipsilateral facial paralysis.' },
            { id: 'os-lac-pre2', question: 'The first signs of LA systemic toxicity affecting the CNS are:', options: ['Convulsions', 'Unconsciousness', 'Tingling of lips, metallic taste, dizziness', 'Cardiac arrhythmia'], correctIndex: 2, explanation: 'The CNS is more sensitive to LA than the cardiovascular system. Early CNS signs of overdose include circumoral tingling, metallic taste, tinnitus, and dizziness. This progresses to seizures at higher plasma levels.' },
            { id: 'os-lac-pre3', question: 'The most common complication causing haematoma in the maxilla is associated with:', options: ['Infiltration injection', 'Posterior superior alveolar (PSA) block', 'Inferior alveolar nerve block', 'Mental nerve block'], correctIndex: 1, explanation: 'The PSA block has the highest risk of haematoma formation because the needle is inserted deep near the pterygoid plexus of veins. Inadvertent puncture of these vessels causes rapid haematoma formation in the infratemporal fossa.' },
          ],
          postTestQuestions: [
            { id: 'os-lac-post1', question: 'The drug of choice for anaphylaxis in the dental office is:', options: ['Diphenhydramine (antihistamine) IM', 'Hydrocortisone IV', 'Epinephrine 0.3 mg IM (1:1000)', 'Oxygen inhalation'], correctIndex: 2, explanation: 'Epinephrine (adrenaline) 0.3 mg IM (1:1000 concentration) injected into the anterolateral thigh is the first-line treatment for anaphylaxis. It reverses bronchospasm and peripheral vasodilation and is life-saving.' },
            { id: 'os-lac-post2', question: 'Paraesthesia after mandibular nerve block is most commonly associated with:', options: ['Inferior alveolar nerve — permanent', 'Lingual nerve — usually transient', 'Buccal nerve — permanent', 'Mental nerve — transient'], correctIndex: 1, explanation: 'Lingual nerve paraesthesia is the most common post-injection paraesthesia after mandibular blocks, occurring in approximately 1:26,000 injections. It is usually transient (resolves in 8 weeks in most cases) but can rarely be permanent.' },
            { id: 'os-lac-post3', question: 'A broken needle during injection should be managed by:', options: ['Injecting more LA to visualise it', 'Leaving it without intervention if asymptomatic and inaccessible', 'Always surgically removing it immediately', 'Imaging and selective surgical retrieval if symptomatic or migrating'], correctIndex: 3, explanation: 'Management of broken needles: if visible and accessible, remove immediately with haemostat. If inaccessible, refer for imaging (CT/CBCT) to locate, then surgical retrieval if the needle is symptomatic, migrating, or causing problems.' },
            { id: 'os-lac-post4', question: 'Trismus following LA injection is managed with:', options: ['Immediate surgery', 'Warm moist heat, jaw exercises, NSAIDs', 'Ice packs and antibiotics only', 'Corticosteroid injection'], correctIndex: 1, explanation: 'Post-injection trismus is managed conservatively: warm moist heat (increases circulation, reduces spasm), physiotherapy/jaw exercises, NSAIDs for pain/inflammation, and muscle relaxants. It usually resolves spontaneously in 1–2 weeks.' },
            { id: 'os-lac-post5', question: 'The most common "systemic complication" seen in the dental office (not a true LA reaction) is:', options: ['Anaphylaxis', 'LA overdose seizure', 'Vasovagal syncope (fainting)', 'Hypertensive crisis'], correctIndex: 2, explanation: 'Vasovagal syncope is the most common systemic medical emergency encountered in the dental office. It is not a true LA complication but is triggered by anxiety, pain, or sight of blood, causing reflex bradycardia and vasodilation → decreased cerebral perfusion → transient loss of consciousness.' },
          ],
          flashcards: [
            { front: 'Facial nerve palsy after IANB', back: 'Needle too posterior → LA into parotid gland → blocks facial nerve branches' },
            { front: 'Most common haematoma-risk injection', back: 'Posterior superior alveolar (PSA) block — near pterygoid plexus' },
            { front: 'First-line drug for anaphylaxis', back: 'Epinephrine 0.3 mg IM (1:1000) into anterolateral thigh' },
            { front: 'CNS toxicity sequence', back: 'Tingling lips → metallic taste → dizziness → seizures → cardiovascular collapse' },
            { front: 'Most common dental office "emergency"', back: 'Vasovagal syncope — lay flat, O₂, aromatic ammonia' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 3 — EXODONTIA
    // ============================================================
    {
      id: 'os-u3',
      title: 'Exodontia — Tooth Extraction',
      topics: [
        {
          slug: 'os-exodontia-principles',
          title: 'Principles of Tooth Extraction',
          shortDescription: 'Indications, contraindications, instruments (forceps & elevators), and principles of forceps extraction.',
          difficulty: 'medium',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'List the indications and contraindications for tooth extraction',
            'Classify elevators and forceps used in oral surgery',
            'Describe the principles of tooth extraction using forceps',
            'Identify the correct forcep for each tooth',
          ],
          notes: `<h2>Principles of Tooth Extraction</h2>
<h3>Indications for Extraction</h3>
<ol>
<li>Grossly carious tooth with no restorative value</li>
<li>Periodontal disease with severe bone loss</li>
<li>Periapical pathology not amenable to endodontic treatment</li>
<li>Fractured teeth not restorable</li>
<li>Impacted teeth causing problems (pain, infection, cyst, crowding)</li>
<li>Orthodontic reasons (extractions for space)</li>
<li>Teeth in the line of a fracture (interfering with reduction)</li>
<li>Supernumerary teeth causing problems</li>
<li>Pre-radiation therapy (to prevent osteoradionecrosis)</li>
<li>Deciduous teeth not exfoliating normally</li>
</ol>
<h3>Contraindications</h3>
<p><strong>Local</strong>: Acute infection in adjacent tissues (cellulitis, Ludwig's angina), teeth in malignant tissue, teeth in an irradiated field.</p>
<p><strong>Systemic</strong> (relative): Uncontrolled diabetes, blood dyscrasias, anticoagulant therapy, bisphosphonates (ONJ risk), immunocompromised, cardiovascular disease (unstable), pregnancy (1st and 3rd trimester — relative).</p>
<h3>Elevators</h3>
<ul>
<li><strong>Straight elevator (Warwick James)</strong>: Most versatile; single-rooted teeth</li>
<li><strong>Cryer's elevator</strong>: Right (R) and left (L) pair; for lower molar roots (interdigitation between roots)</li>
<li><strong>Coupland's elevator</strong>: Three sizes (No. 1, 2, 3); bone expansion and interdental use</li>
<li><strong>Winter's cross-bar elevator</strong>: For horizontally impacted lower third molars</li>
<li><strong>Apexo elevator</strong>: For removal of root tips</li>
</ul>
<h3>Principles of Elevator Use (WHEEL AND AXLE)</h3>
<p>Elevators work by: 1) Wedge principle, 2) Wheel and axle principle, 3) Lever principle.</p>
<h3>Forceps Design</h3>
<p>Blades (match root morphology), shanks, handles. Working end = blades grip the root, not the crown.</p>
<h3>Key Forceps for Specific Teeth</h3>
<ul>
<li><strong>Upper incisors/canine</strong>: No. 1 forceps (straight)</li>
<li><strong>Upper premolars</strong>: No. 6 (premolar) forceps</li>
<li><strong>Upper molars</strong>: No. 17 (Hawk-beak forceps) — right and left</li>
<li><strong>Upper wisdom teeth</strong>: No. 67 (bayonet) for straight, No. 17 for buccal root trifurcation</li>
<li><strong>Lower incisors/canines/premolars</strong>: No. 74 (lower anterior)</li>
<li><strong>Lower molars</strong>: No. 73 (bifurcated lower molar forceps) — "cow-horn" for root bifurcation</li>
</ul>
<h3>Principles of Forceps Extraction</h3>
<ol>
<li><strong>Expansion</strong>: Dilate alveolar socket by pressure/movement</li>
<li><strong>Luxation</strong>: Loosen PDL attachments</li>
<li><strong>Delivery</strong>: Extract tooth along path of least resistance</li>
</ol>
<p>Movements: Buccal/labial → lingual/palatal → rotational (for single-conical roots only) → traction (outward).</p>`,
          keyPoints: [
            'Forceps blades should grip ROOT not crown to avoid fracture',
            'Upper molar forceps (No. 17) are right and left specific due to palatal root',
            'Lower molar forceps No. 73 (cow-horn) engage the bifurcation',
            'Bisphosphonate therapy = risk of ONJ (osteonecrosis of the jaw) after extraction',
            'Cryer\'s elevators come in right and left pairs for lower molar root removal',
            'Principle movements: expansion → luxation → delivery (buccal then lingual then rotation then traction)',
          ],
          mnemonics: [
            '"WILD" extraction principles: W-edge (elevator), I-nfiltrate (anaesthesia), L-uxate (PDL detachment), D-eliver (forceps traction)',
            '"UPPER HAWKs are Partners" — Upper molars use Hawk-beak (No. 17) forceps, paired right and left',
          ],
          clinicalRelevance: 'Extraction technique directly determines complication rates. Improper technique causes root fracture, alveolar bone fracture, displacement into adjacent spaces, and dry socket.',
          vivaQuestions: [
            { q: 'List four indications for tooth extraction.', a: 'Grossly carious/unrestorable tooth, severe periodontal disease with bone loss, periapical pathology not amenable to endodontic treatment, orthodontic extractions, impacted teeth causing complications, teeth in fracture line, pre-radiation therapy, supernumerary teeth.' },
            { q: 'What is a "cow-horn" forcep and when is it used?', a: 'The cow-horn (No. 73) is a lower molar forcep with pointed beaks that engage the bifurcation area between the buccal and lingual roots. As pressure is applied, the beaks wedge into the bifurcation, raising the tooth occlusally. Used for mandibular molar extraction.' },
            { q: 'What movements are used during forceps extraction?', a: 'Buccal pressure → lingual/palatal pressure (expansion of socket) → figure-of-eight or rotational movement for teeth with single conical roots → traction/delivery in the path of least resistance. Multi-rooted and curved root teeth should NOT be rotated.' },
          ],
          relatedTopics: ['os-extraction-complications', 'os-surgical-extraction'],
          preTestQuestions: [
            { id: 'os-ep-pre1', question: 'Which elevator is specifically designed for removal of lower molar roots?', options: ['Straight (Warwick James)', 'Apexo elevator', 'Cryer\'s elevator (right and left pair)', 'Coupland\'s No. 1'], correctIndex: 2, explanation: 'Cryer\'s elevator comes in a right and left pair. The pointed working end is designed to interdigitate between the mesial and distal roots of lower molars, using the interseptal bone as a fulcrum for root removal.' },
            { id: 'os-ep-pre2', question: 'The correct forceps for extraction of upper molars are:', options: ['Straight forceps (No. 1)', 'No. 74 lower anterior forceps', 'No. 17 hawk-beak forceps (paired right/left)', 'No. 73 cow-horn forceps'], correctIndex: 2, explanation: 'Upper molar forceps (No. 17/17A and 17/17L) have a pointed beak on one side to engage the palatal root and a more rounded beak for the two buccal roots. They are right and left specific due to the asymmetrical root pattern.' },
            { id: 'os-ep-pre3', question: 'The most important principle to prevent crown fracture during extraction is:', options: ['Apply maximum force quickly', 'Grip the crown tightly in the forceps', 'Apply forceps as far apically as possible to grip the root', 'Use rotational movement for all teeth'], correctIndex: 2, explanation: 'Forceps blades should be placed as far apically as possible to grip the root, not the crown. Gripping the crown concentrates forces on the weakest part of the tooth (caries-weakened crown) and causes fracture.' },
          ],
          postTestQuestions: [
            { id: 'os-ep-post1', question: 'Which of the following is an ABSOLUTE contraindication to extraction?', options: ['Uncontrolled diabetes', 'Anticoagulant therapy', 'Tooth in irradiated field without specialist input', 'Controlled hypertension'], correctIndex: 2, explanation: 'A tooth in an irradiated field (within 6 months of radiation or high cumulative doses) is an absolute contraindication for routine extraction due to the risk of osteoradionecrosis (ORN). Specialist referral and hyperbaric oxygen may be needed.' },
            { id: 'os-ep-post2', question: 'The "bayonet" forcep (No. 67) is used for:', options: ['Lower molars', 'Upper anterior teeth', 'Upper third molars and roots in difficult access', 'Lower premolars'], correctIndex: 2, explanation: 'Bayonet forceps have an angled (bayonet-shaped) shank to allow access to posterior upper teeth, especially upper third molars and roots in the tuberosity region where a straight instrument cannot be positioned.' },
            { id: 'os-ep-post3', question: 'For a tooth with a single conical root, which additional movement is permissible?', options: ['No additional movement', 'Rotational movement', 'Intrusive (apical) pressure', 'Rapid jerking movement'], correctIndex: 1, explanation: 'Rotational movement is permissible for teeth with single, conical, straight roots (e.g., upper incisors, some lower premolars). Multi-rooted teeth, teeth with curved roots, or ankylosed teeth should never be rotated as this leads to root fracture.' },
            { id: 'os-ep-post4', question: 'Bisphosphonate therapy as a contraindication to extraction is due to risk of:', options: ['Haemorrhage', 'Drug interaction with LA', 'Osteonecrosis of the jaw (BRONJ/MRONJ)', 'Postoperative infection'], correctIndex: 2, explanation: 'Bisphosphonate/antiresorptive-related osteonecrosis of the jaw (MRONJ) is a serious complication in patients on bisphosphonates (especially IV for cancer) where exposed bone fails to heal after extraction. Risk must be assessed before any dentoalveolar surgery.' },
            { id: 'os-ep-post5', question: 'Winter\'s cross-bar elevator is specifically designed for:', options: ['Root tip removal', 'Horizontal (mesioangular) lower third molar extraction', 'Upper canine removal', 'Lower second premolar extraction'], correctIndex: 1, explanation: 'Winter\'s cross-bar elevator has a T-bar handle and is specifically designed to remove horizontally impacted (mesioangular) lower third molars. The cross-bar design allows generation of powerful rotational force.' },
          ],
          flashcards: [
            { front: 'Forceps for lower molars', back: 'No. 73 (cow-horn) — beaks engage bifurcation area' },
            { front: 'Forceps for upper molars', back: 'No. 17 hawk-beak — right (17) and left (17L) specific' },
            { front: 'Cryer\'s elevator', back: 'Right and left pair; for mandibular molar root removal using interseptal bone as fulcrum' },
            { front: 'Winter\'s cross-bar elevator', back: 'For horizontally impacted lower third molars' },
            { front: 'Key rule for forceps placement', back: 'Grip ROOT not crown — place blades as far apically as possible' },
          ],
        },
        {
          slug: 'os-extraction-complications',
          title: 'Complications of Tooth Extraction',
          shortDescription: 'Intra-operative and post-operative complications including dry socket, haemorrhage, oroantral fistula.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Classify complications of extraction as intra-operative and post-operative',
            'Describe the aetiology, diagnosis, and management of dry socket',
            'Explain the management of post-extraction haemorrhage',
            'Describe oroantral communication and its management',
          ],
          notes: `<h2>Complications of Tooth Extraction</h2>
<h3>Classification</h3>
<p><strong>Intra-operative</strong>: Root fracture, alveolar bone fracture, displacement of root, oroantral communication, haemorrhage, jaw fracture, soft tissue injury.</p>
<p><strong>Immediate post-operative</strong>: Haemorrhage, pain, trismus.</p>
<p><strong>Delayed post-operative</strong>: Dry socket (alveolar osteitis), infection, oroantral fistula, nerve injury, jaw fracture.</p>
<h3>Dry Socket (Alveolar Osteitis)</h3>
<p><strong>Definition</strong>: Painful disruption of blood clot with exposed alveolar bone 2–4 days after extraction.</p>
<p><strong>Incidence</strong>: 2–3% of all extractions; 25–40% of mandibular third molar extractions.</p>
<p><strong>Risk factors</strong>: Smoking, oral contraceptive pills, female sex, mandibular location, excessive trauma, poor oral hygiene, pre-existing infection.</p>
<p><strong>Diagnosis</strong>: Severe radiating pain, empty socket with no clot, exposed bone, foul odour.</p>
<p><strong>Management</strong>: Irrigate socket with saline/chlorhexidine, alvogyl (eugenol-based dressing) packed into socket, analgesics, review in 2–3 days, change dressing as needed. Antibiotics only if systemic signs of infection.</p>
<h3>Post-Extraction Haemorrhage</h3>
<p><strong>Primary</strong>: At time of extraction. <strong>Reactionary</strong>: Within first 24 hours (clot dislodges). <strong>Secondary</strong>: Days later, due to infection.</p>
<p><strong>Local causes</strong>: Granulation tissue, vessel damage, broken root tip, soft tissue tear.</p>
<p><strong>Systemic causes</strong>: Anticoagulant therapy, blood dyscrasias, liver disease, hypertension.</p>
<p><strong>Management</strong>: Pressure with gauze pack (bite for 30 min). If persisting: figure-of-eight suture, oxidised cellulose (Surgicel), local vasoconstrictors (epinephrine-soaked gauze), surgical re-exploration. Check for systemic cause.</p>
<h3>Oroantral Communication (OAC)</h3>
<p>Communication between oral cavity and maxillary sinus, usually after upper molar extraction (roots within sinus floor).</p>
<p><strong>Diagnosis</strong>: Valsalva test (nose-blowing sign), fluid/air passage through socket, CT confirmation.</p>
<p><strong>Management</strong>:
<ul>
<li>Small OAC (<3 mm): Conservative — allow clot formation, no nose-blowing, decongestants</li>
<li>Larger OAC: Immediate surgical closure — buccal advancement flap (Rehrmann) or palatal island flap</li>
<li>If missed and becomes Oroantral Fistula (OAF): Caldwell-Luc surgery + flap closure</li>
</ul>
</p>`,
          keyPoints: [
            'Dry socket = most common delayed complication; highest risk = mandibular 3rd molar; smoking is #1 risk factor',
            'Dry socket managed with Alvogyl (eugenol-based) socket dressing — NOT antibiotics routinely',
            'OAC diagnosis: Valsalva (nose-blowing) test — air/bubbles through socket',
            'Post-extraction bleeding: first-line = 30 min biting on gauze pack',
            'Primary haemorrhage = during extraction; Reactionary = within 24 hrs; Secondary = days later (infection)',
            'OAC >3 mm = surgical closure with Rehrmann (buccal advancement) flap',
          ],
          mnemonics: [
            '"DRY SOCKET Smokers": Disruption of clot, Radiating pain, Yellow/empty socket, Smoking is #1 risk, Over-trauma, Contraceptive pills (OCP), Klebsiella (infection), Exposed bone, Third molar site',
            '"Rehrmann for large OAC" — the standard buccal advancement flap used for oroantral closure',
          ],
          clinicalRelevance: 'Dry socket is the most common complication a dental student encounters post-extraction. Proper recognition and dressing change technique is a core clinical skill. Unrecognised OAC leads to chronic sinusitis.',
          vivaQuestions: [
            { q: 'Define dry socket and state its incidence.', a: 'Dry socket (alveolar osteitis) is painful disruption or premature loss of the post-extraction blood clot from the socket with exposed alveolar bone, occurring 2–4 days after extraction. Incidence is 2–3% overall and up to 25–40% after mandibular third molar extractions.' },
            { q: 'How would you diagnose and manage oroantral communication?', a: 'Diagnosis: Valsalva test (patient closes mouth, occludes nostril, gently blows — air bubbles seen in socket). Management: <3 mm — conservative (maintain clot, no nose-blowing, decongestants, antibiotics). >3 mm — surgical closure within 24–48 hours using Rehrmann buccal advancement flap or palatal rotation flap.' },
            { q: 'Classify post-extraction haemorrhage.', a: 'Primary: occurring at time of extraction (immediate). Reactionary: within 24 hours, often when vasoconstrictor effect wears off or clot is dislodged. Secondary: days after extraction, due to infection causing vessel erosion.' },
          ],
          relatedTopics: ['os-exodontia-principles', 'os-surgical-extraction', 'os-medically-compromised'],
          preTestQuestions: [
            { id: 'os-ec-pre1', question: 'Dry socket most commonly occurs after extraction of:', options: ['Upper central incisors', 'Upper molars', 'Mandibular third molars', 'Lower incisors'], correctIndex: 2, explanation: 'Mandibular third molars have the highest incidence of dry socket (25–40%). Risk factors include impacted position, traumatic extraction, smoking, OCP use, poor blood supply in dense mandibular bone, and pre-existing infection.' },
            { id: 'os-ec-pre2', question: 'The Valsalva test is used to diagnose:', options: ['Dry socket', 'Oroantral communication', 'Facial nerve injury', 'Mandibular fracture'], correctIndex: 1, explanation: 'The Valsalva manoeuvre (nostril blocked, gentle nasal exhalation) creates positive pressure in the sinus. In oroantral communication, air bubbles or fluids pass through the socket into the oral cavity, confirming the communication.' },
            { id: 'os-ec-pre3', question: 'The FIRST line of management for post-extraction haemorrhage is:', options: ['Figure-of-eight suture', 'Apply pressure with gauze pack for 30 minutes', 'Systemic haemostatics', 'Fresh frozen plasma transfusion'], correctIndex: 1, explanation: 'The first management step for post-extraction haemorrhage is to apply pressure by having the patient bite firmly on a gauze pack for at least 30 minutes. This promotes haemostasis by direct compression. Further steps are taken only if bleeding continues.' },
          ],
          postTestQuestions: [
            { id: 'os-ec-post1', question: 'The most appropriate treatment for dry socket is:', options: ['Antibiotics and analgesics alone', 'Re-extraction of the site', 'Irrigation and alvogyl (eugenol) socket dressing', 'Bone grafting'], correctIndex: 2, explanation: 'Dry socket is managed by thorough saline/chlorhexidine irrigation to remove debris, followed by placement of a medicated (eugenol-based, e.g., Alvogyl) dressing. This provides significant pain relief. Dressings changed every 2–3 days. Antibiotics only for systemic infection signs.' },
            { id: 'os-ec-post2', question: 'Secondary haemorrhage after extraction is usually caused by:', options: ['Failure of initial haemostasis', 'Anticoagulant medication', 'Infection eroding blood vessel walls', 'Trauma to adjacent teeth'], correctIndex: 2, explanation: 'Secondary haemorrhage (occurring days after extraction) is typically caused by wound infection. Bacterial enzymes and inflammation erode blood vessel walls in the socket, causing delayed haemorrhage, usually around day 5–10.' },
            { id: 'os-ec-post3', question: 'The buccal advancement flap used to close oroantral communication is called:', options: ['Palatal rotation flap', 'Rehrmann flap', 'Bichat fat pad flap', 'Free mucosal graft'], correctIndex: 1, explanation: 'The Rehrmann flap (buccal advancement flap) is the most commonly used technique for oroantral communication/fistula closure. A trapezoidal buccal flap is raised and advanced medially to cover the defect, with periosteal releasing incision to allow tension-free closure.' },
            { id: 'os-ec-post4', question: 'Risk of dry socket is INCREASED by:', options: ['Female sex on OCP', 'Upper molar extractions', 'Maxillary location', 'Atraumatic extraction technique'], correctIndex: 0, explanation: 'Oral contraceptive pills (particularly high-oestrogen OCP) increase fibrinolytic activity, which can lead to premature dissolution of the blood clot, increasing dry socket risk. Female sex is also a risk factor, especially during high-oestrogen phases of the cycle.' },
            { id: 'os-ec-post5', question: 'An unclosed oroantral communication that has epithelialised is called:', options: ['OAC', 'OAF (oroantral fistula)', 'Antral sinusitis', 'Bony defect'], correctIndex: 1, explanation: 'When an oroantral communication (OAC) remains open for >48–72 hours, it becomes epithelialised and forms a permanent tract called an oroantral fistula (OAF). OAF requires Caldwell-Luc antral wash-out followed by flap closure.' },
          ],
          flashcards: [
            { front: 'Dry socket definition', back: 'Painful loss of clot with exposed bone, 2–4 days post-extraction' },
            { front: 'Dry socket treatment', back: 'Irrigate + Alvogyl eugenol dressing; change every 2–3 days' },
            { front: 'Dry socket #1 risk factor', back: 'Smoking — inhibits clot formation and healing' },
            { front: 'Valsalva test', back: 'Diagnoses oroantral communication — air bubbles in socket on nose-blowing' },
            { front: 'OAC surgical closure flap', back: 'Rehrmann buccal advancement flap (most common)' },
          ],
        },
        {
          slug: 'os-surgical-extraction',
          title: 'Surgical Extraction & Impacted Teeth',
          shortDescription: 'Transalveolar (surgical) extraction technique, classification and management of impacted mandibular third molars.',
          difficulty: 'hard',
          estimatedMinutes: 35,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Describe the technique of transalveolar (surgical) extraction',
            'Classify impacted mandibular third molars using Pell & Gregory and Winter\'s classification',
            'State the indications and contraindications for third molar removal',
            'Describe the surgical technique for removal of impacted lower third molar',
          ],
          notes: `<h2>Surgical Extraction & Impacted Teeth</h2>
<h3>Transalveolar (Surgical) Extraction</h3>
<p>Surgical extraction is indicated when simple forceps extraction is not possible or likely to fail.</p>
<p><strong>Indications</strong>: Retained roots, severely curved roots, hypercementosis, ankylosis, impacted teeth, fragile roots (endodontically treated, calcified).</p>
<h4>Steps of Surgical Extraction:</h4>
<ol>
<li><strong>Flap design</strong>: Envelope (simple) or Three-cornered (triangular) flap with one relieving incision</li>
<li><strong>Bone removal</strong>: Using bur/chisel to expose root; remove buccal bone</li>
<li><strong>Root sectioning</strong>: Divide multi-rooted teeth with bur to extract each root separately</li>
<li><strong>Elevation and removal</strong>: Elevators, then removal of each section</li>
<li><strong>Wound debridement</strong>: Remove all fragments, sharp bone spicules, granulation tissue</li>
<li><strong>Wound closure</strong>: Sutures (3-0 silk, interrupted)</li>
</ol>
<h3>Impacted Mandibular Third Molar</h3>
<p><strong>Definition</strong>: A tooth that has failed to erupt into the normal functional position by the expected time due to lack of space or abnormal angulation.</p>
<h3>Winter's Classification (Angulation)</h3>
<ul>
<li><strong>Mesioangular</strong>: Most common (~44%); most easily removed</li>
<li><strong>Vertical</strong>: Second most common (~38%)</li>
<li><strong>Horizontal</strong>: Third; most difficult to remove</li>
<li><strong>Distoangular</strong>: Least common; most difficult to remove with highest complication risk</li>
</ul>
<h3>Pell & Gregory Classification</h3>
<p><strong>Relation to ramus (A-B-C)</strong>: Class I — tooth entirely anterior to anterior border of ramus; Class II — tooth partially covered by ramus; Class III — tooth mostly within ramus.</p>
<p><strong>Depth in bone (1-2-3)</strong>: Position A — occlusal surface at/above level of adjacent molar; Position B — between CEJ and occlusal plane of adjacent molar; Position C — below CEJ of adjacent molar.</p>
<h3>Indications for Removal</h3>
<p>Pericoronitis, caries (in 3rd molar or adjacent 2nd molar), periodontal disease, orthodontic reason, cyst formation, failed eruption causing pain, pre-prosthetic or pre-radiation.</p>
<h3>Impacted Lower Third Molar Surgery</h3>
<ol>
<li>Ward's incision (or modified Ward's): releases flap around 2nd molar, extends distal to 3rd molar</li>
<li>Mucoperiosteal flap raised</li>
<li>Bone guttering with bur along buccal and distal surfaces</li>
<li>Tooth sectioned (crown-root sectioning using fissure bur)</li>
<li>Delivery of crown first, then root(s)</li>
<li>Debridement, smooth bone edges, copious irrigation</li>
<li>Interrupted sutures</li>
</ol>`,
          keyPoints: [
            'Mesioangular = most common impaction; Distoangular = most difficult + highest complication risk',
            'Winter\'s classification: angulation (Mesio-, Vertical, Horizontal, Disto-)',
            'Pell & Gregory: Class I/II/III (ramus relation) × Position A/B/C (depth)',
            'Ward\'s incision used for lower 3rd molar surgery',
            'Pericoronitis is the most common indication for 3rd molar removal',
            'Distoangular impaction has highest risk of inferior alveolar nerve injury',
          ],
          mnemonics: [
            'Winter\'s angulations in frequency: "Most Vertical Human Dinosaurs" — Mesio (44%), Vertical (38%), Horizontal, Distoangular',
            '"HARD is Disto" — Distoangular is the most difficult and has highest complications',
          ],
          clinicalRelevance: 'Third molar surgery is the most common OMFS procedure in dental practice. Correct classification guides difficulty assessment, patient counselling, and decision on referral vs. in-office removal.',
          vivaQuestions: [
            { q: 'Classify impacted third molars according to Winter\'s classification.', a: 'Based on angulation to long axis of second molar: Mesioangular (most common, ~44%), Vertical (~38%), Horizontal, Distoangular (least common, most difficult to remove). There is also Buccoangular and Linguoangular, which are less common.' },
            { q: 'What is Pell and Gregory classification?', a: 'Two-part classification: Ramus relation (Class I: entirely anterior to ramus; Class II: partially under ramus; Class III: mostly in ramus) and Depth (Position A: at/above occlusal plane of 2nd molar; Position B: between CEJ and occlusal plane; Position C: below CEJ of 2nd molar). Class III Position C is the most difficult.' },
            { q: 'What are the immediate complications of third molar surgery?', a: 'Haemorrhage, inferior alveolar nerve damage (anaesthesia, paraesthesia of lower lip), lingual nerve damage (anaesthesia, taste disturbance), trismus, infection, dry socket, oroantral communication (upper 3rd molars), TMJ injury, fracture of tuberosity.' },
          ],
          relatedTopics: ['os-exodontia-principles', 'os-extraction-complications'],
          preTestQuestions: [
            { id: 'os-se-pre1', question: 'The most common angulation of impacted mandibular third molar is:', options: ['Vertical', 'Mesioangular', 'Horizontal', 'Distoangular'], correctIndex: 1, explanation: 'Mesioangular impaction is the most common (~43%), followed by vertical (~38%), horizontal (~3%), and distoangular (~6%). Despite lower frequency, distoangular is the most difficult to remove.' },
            { id: 'os-se-pre2', question: 'In Pell and Gregory classification, Class III indicates:', options: ['Tooth entirely in front of ramus', 'Tooth partially covered by anterior border of ramus', 'Tooth mostly within the ramus', 'Tooth below the level of the second molar CEJ'], correctIndex: 2, explanation: 'Pell and Gregory Class III means the tooth is located mostly within the mandibular ramus. This provides the most limited access and bone removal required, making extraction most difficult. (Ramus relation: I = entirely anterior, II = partially under, III = mostly within ramus)' },
            { id: 'os-se-pre3', question: 'The incision used for standard lower third molar surgery is:', options: ['Linear incision from mid-ramus to first molar', 'Ward\'s incision', 'Horizontal crestal incision', 'Semilunar incision'], correctIndex: 1, explanation: 'Ward\'s incision (or modified Ward\'s) is the standard incision for lower third molar surgery. It consists of a crestal incision along the external oblique ridge extending distally to the third molar, with a mesial relieving incision if needed.' },
          ],
          postTestQuestions: [
            { id: 'os-se-post1', question: 'The most common INDICATION for mandibular third molar removal is:', options: ['Prophylactic removal in young adults', 'Pericoronitis', 'Caries in the third molar', 'Orthodontic crowding'], correctIndex: 1, explanation: 'Pericoronitis (infection of the pericoronal flap — operculum — around a partially erupted 3rd molar) is the most common clinical indication for mandibular third molar removal, particularly recurrent episodes requiring definitive management.' },
            { id: 'os-se-post2', question: 'Which impaction type has the HIGHEST risk of postoperative complications including nerve damage?', options: ['Mesioangular', 'Vertical', 'Horizontal', 'Distoangular'], correctIndex: 3, explanation: 'Distoangular impaction has the highest complication rate. The distal angulation places the roots against the anterior border of the ramus, requiring more bone removal and deeper access. The proximity to the IAN canal increases nerve damage risk.' },
            { id: 'os-se-post3', question: 'After removal of impacted lower 3rd molar, the incision is closed with:', options: ['Continuous horizontal mattress', 'Simple interrupted sutures (3-0 silk)', 'No sutures needed', 'Deep mattress sutures only'], correctIndex: 1, explanation: 'Simple interrupted sutures (3-0 silk) are the standard for wound closure after mandibular third molar surgery. One suture is typically placed at the distal aspect of the second molar, with additional sutures if needed.' },
            { id: 'os-se-post4', question: 'An impacted tooth at Pell & Gregory Position C means its occlusal surface is:', options: ['At or above the occlusal plane of the second molar', 'Between CEJ and occlusal plane of second molar', 'Below the cervical line (CEJ) of the second molar', 'At the same level as the inferior alveolar canal'], correctIndex: 2, explanation: 'Position C (deepest) means the highest point of the impacted tooth is at or below the CEJ of the adjacent second molar. This indicates significant depth of impaction requiring more bone removal.' },
            { id: 'os-se-post5', question: 'The nerve most commonly damaged during lower third molar surgery (causing temporary or permanent lip anaesthesia) is:', options: ['Lingual nerve', 'Inferior alveolar nerve', 'Mental nerve', 'Long buccal nerve'], correctIndex: 1, explanation: 'The inferior alveolar nerve (IAN), which runs in the mandibular canal, is the nerve most associated with temporary or permanent paraesthesia after lower third molar surgery. Incidence of permanent IAN damage is approximately 1–2%.' },
          ],
          flashcards: [
            { front: 'Most common third molar impaction', back: 'Mesioangular (~44%)' },
            { front: 'Most difficult third molar impaction', back: 'Distoangular — highest complication risk' },
            { front: 'Pell & Gregory Class III', back: 'Tooth mostly within mandibular ramus — most difficult access' },
            { front: 'Pell & Gregory Position C', back: 'Impacted tooth below CEJ of adjacent second molar — deepest' },
            { front: 'Ward\'s incision', back: 'Standard incision for lower third molar surgery' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 4 — OROFACIAL INFECTIONS
    // ============================================================
    {
      id: 'os-u4',
      title: 'Orofacial Infections',
      topics: [
        {
          slug: 'os-infections',
          title: 'Fascial Space Infections & Ludwig\'s Angina',
          shortDescription: 'Spread of dental infections through fascial spaces, Ludwig\'s angina pathology and emergency management.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Name the primary and secondary fascial spaces involved in dental infections',
            'Describe the pathways of spread from each tooth to specific spaces',
            'Define Ludwig\'s angina and describe its clinical features and emergency management',
            'Discuss surgical drainage principles for deep space infections',
          ],
          notes: `<h2>Fascial Space Infections</h2>
<h3>Overview</h3>
<p>Dental infections spread along the path of least resistance through fascial spaces (potential spaces between fascial layers). The destination space depends on which tooth is infected and whether the apex is above or below the muscle attachments.</p>
<h3>Primary Fascial Spaces</h3>
<ul>
<li><strong>Canine (infraorbital) space</strong>: Upper canine apex above levator labii → spreads to canine fossa → periorbital cellulitis</li>
<li><strong>Buccal space</strong>: Upper/lower posterior tooth apex above buccinator → buccal swelling</li>
<li><strong>Sublingual space</strong>: Lower anterior teeth below mylohyoid → floor of mouth swelling</li>
<li><strong>Submental space</strong>: Lower incisors through mentalis → submental triangle</li>
<li><strong>Submandibular space</strong>: Lower molar apex below mylohyoid attachment → submandibular swelling</li>
<li><strong>Masseteric (submasseteric) space</strong>: Lower 3rd molar → lateral to masseter; causes severe trismus</li>
<li><strong>Pterygomandibular space</strong>: Between medial pterygoid and mandible ramus; severe trismus</li>
<li><strong>Parapharyngeal space</strong>: Adjacent to pharynx; airway compromise risk</li>
</ul>
<h3>Secondary Fascial Spaces</h3>
<ul>
<li><strong>Temporal space</strong>: Infratemporal region; from pterygomandibular space spread</li>
<li><strong>Retropharyngeal space</strong>: Posterior to pharynx; can track to mediastinum → descending necrotising mediastinitis</li>
</ul>
<h3>Ludwig's Angina</h3>
<p><strong>Definition</strong>: Bilateral, brawny (firm, non-pitting) cellulitis of the submandibular, sublingual, and submental spaces simultaneously. A true surgical and medical emergency.</p>
<p><strong>Most common cause</strong>: Lower 2nd and 3rd molar periapical infections (80%).</p>
<p><strong>Organism</strong>: Mixed flora — Streptococcus (most common), anaerobes.</p>
<h4>Clinical Features:</h4>
<ul>
<li>Rapid onset, bilateral floor of mouth swelling, tongue elevated/pushed posteriorly</li>
<li>Brawny (firm, woody) consistency — not fluctuant</li>
<li>Trismus, drooling, dysphagia, dysphonia, stridor (late — airway compromise)</li>
<li>High fever, toxic appearance</li>
</ul>
<h4>Management — Priority ORDER:</h4>
<ol>
<li><strong>Airway management FIRST</strong>: Awake fibreoptic intubation preferred; tracheostomy if intubation not possible</li>
<li><strong>Hospitalisation</strong> and IV high-dose antibiotics (Penicillin G + Metronidazole)</li>
<li><strong>Surgical drainage</strong>: External neck incision (bilateral submandibular incisions) + through-and-through drains</li>
<li>Treat causative tooth (extract/root canal)</li>
</ol>
<p><strong>Mortality rate</strong>: 50% historically; now 5–10% with aggressive management.</p>`,
          keyPoints: [
            'Lower molar apex BELOW mylohyoid → submandibular space; ABOVE → sublingual space',
            'Ludwig\'s angina = bilateral brawny cellulitis of submandibular + sublingual + submental spaces simultaneously',
            'Ludwig\'s is a LIFE-THREATENING emergency — airway management is first priority',
            'Tongue is pushed up and back in Ludwig\'s — risk of asphyxiation',
            'Most common cause: lower 2nd/3rd molar periapical infection',
            'Retropharyngeal space infection can spread to mediastinum → fatal mediastinitis',
          ],
          mnemonics: [
            '"Ludwig\'s: 3 Spaces, 1 Emergency" — Submandibular + Sublingual + Submental = Ludwig\'s Angina',
            '"AIRWAY FIRST" in Ludwig\'s — the rest follows',
          ],
          clinicalRelevance: 'Fascial space infections can rapidly progress to airway obstruction, mediastinitis, and death. Recognising Ludwig\'s angina and ensuring airway control is a life-saving emergency skill for all dentists.',
          vivaQuestions: [
            { q: 'Define Ludwig\'s angina and state its primary cause.', a: 'Ludwig\'s angina is a bilateral, brawny, indurated cellulitis involving the submandibular, sublingual, and submental spaces simultaneously. The most common cause is periapical infection of lower second or third molars (80% of cases). It is a life-threatening emergency due to risk of airway obstruction.' },
            { q: 'How does the depth of the root apex relative to the mylohyoid muscle determine the space involved in mandibular molar infection?', a: 'If the mandibular molar apex is above the mylohyoid attachment, pus perforation pushes infection into the sublingual space. If the apex is below the mylohyoid attachment (as is the case for 2nd and 3rd molar roots in most adults), pus tracks into the submandibular space. This anatomical relationship is crucial in predicting spread.' },
            { q: 'What is the first priority in managing Ludwig\'s angina?', a: 'Airway management is the absolute first priority. The elevated, posteriorly displaced tongue can cause complete airway obstruction. Awake fibreoptic intubation is preferred; if this fails, immediate tracheostomy or cricothyroidotomy is performed. IV antibiotics and surgical drainage follow after the airway is secured.' },
          ],
          relatedTopics: ['os-osteomyelitis', 'os-antimicrobials', 'os-medically-compromised'],
          preTestQuestions: [
            { id: 'os-inf-pre1', question: 'Ludwig\'s angina involves which fascial spaces?', options: ['Masseteric, pterygomandibular, and parapharyngeal', 'Submandibular, sublingual, and submental', 'Buccal, canine, and submental', 'Temporal, infratemporal, and masseteric'], correctIndex: 1, explanation: 'Ludwig\'s angina classically involves bilateral cellulitis of three spaces: submandibular, sublingual, and submental. This bilateral, firm (brawny) floor-of-mouth involvement distinguishes it from simple space infections.' },
            { id: 'os-inf-pre2', question: 'The first priority in management of Ludwig\'s angina is:', options: ['IV antibiotics', 'Surgical drainage', 'Airway management', 'Removal of causative tooth'], correctIndex: 2, explanation: 'Airway management is the absolute first priority in Ludwig\'s angina. The elevated, posteriorly displaced tongue can rapidly obstruct the airway. Awake fibreoptic intubation or tracheostomy must precede all other interventions.' },
            { id: 'os-inf-pre3', question: 'A lower second molar abscess with the apex BELOW the mylohyoid attachment spreads to:', options: ['Sublingual space', 'Submandibular space', 'Buccal space', 'Canine space'], correctIndex: 1, explanation: 'When the root apex of mandibular second/third molars perforates the lingual cortex below the mylohyoid attachment (as commonly occurs), pus tracks into the submandibular space, presenting as a submandibular swelling.' },
          ],
          postTestQuestions: [
            { id: 'os-inf-post1', question: 'The "brawny" consistency of swelling in Ludwig\'s angina is due to:', options: ['Fluctuant pus accumulation', 'Serosanguinous exudate without frank pus — cellulitis with oedema', 'Abscess with central necrosis', 'Calcified lymph nodes'], correctIndex: 1, explanation: 'Ludwig\'s angina is characterised by brawny (woody, non-pitting) induration rather than fluctuance. It is a rapidly spreading cellulitis with oedema, not a frank abscess. This distinguishes it and also explains why simple aspiration typically yields no pus in early stages.' },
            { id: 'os-inf-post2', question: 'Descending necrotising mediastinitis, a life-threatening complication of odontogenic infection, spreads via:', options: ['Canine space → orbit → cranial', 'Submental space → anterior chest wall', 'Retropharyngeal/parapharyngeal space → mediastinum', 'Buccal space → infratemporal → skull base'], correctIndex: 2, explanation: 'Infection in the retropharyngeal and parapharyngeal spaces can track inferiorly through the deep cervical fascia into the mediastinum, causing descending necrotising mediastinitis — a condition with >20–40% mortality even with aggressive surgical treatment.' },
            { id: 'os-inf-post3', question: 'Severe trismus is a hallmark of which space infection?', options: ['Canine space', 'Buccal space', 'Masseteric (submasseteric) or pterygomandibular space', 'Submental space'], correctIndex: 2, explanation: 'Masseteric (submasseteric) and pterygomandibular space infections cause severe trismus because they are directly adjacent to the muscles of mastication (masseter and medial pterygoid). Spasm of these muscles prevents mouth opening.' },
            { id: 'os-inf-post4', question: 'The most common organism in odontogenic fascial space infections is:', options: ['Staphylococcus aureus', 'Streptococcus (viridans group) with anaerobes', 'Pseudomonas aeruginosa', 'Enterococcus faecalis'], correctIndex: 1, explanation: 'Odontogenic infections are typically polymicrobial: aerobic Streptococci (particularly Streptococcus milleri/anginosus group) are the most common initial organisms, followed by obligate anaerobes as the infection matures.' },
            { id: 'os-inf-post5', question: 'Cavernous sinus thrombosis can result from spread of infection from the:', options: ['Lower molar periapical abscess via submandibular space', 'Upper canine apex via infraorbital veins and angular vein', 'Pericoronitis around lower third molar', 'Periodontal abscess from lower incisors'], correctIndex: 1, explanation: 'Cavernous sinus thrombosis is a feared complication of maxillary canine/incisor infections spreading via the infraorbital → angular → ophthalmic veins (valveless) to the cavernous sinus. This is why upper lip/canine fossa infections ("danger triangle of face") are particularly serious.' },
          ],
          flashcards: [
            { front: 'Ludwig\'s angina definition', back: 'Bilateral brawny cellulitis of submandibular + sublingual + submental spaces' },
            { front: 'Ludwig\'s first priority', back: 'AIRWAY — fibreoptic intubation or tracheostomy' },
            { front: 'Ludwig\'s most common cause', back: 'Lower 2nd/3rd molar periapical infection (80%)' },
            { front: 'Mandibular molar below mylohyoid → which space?', back: 'Submandibular space' },
            { front: 'Cavernous sinus thrombosis risk from', back: 'Upper canine/incisor infection spreading via infraorbital → angular → ophthalmic veins' },
          ],
        },
        {
          slug: 'os-osteomyelitis',
          title: 'Osteomyelitis of the Jaws',
          shortDescription: 'Classification, pathogenesis, clinical features, and management of osteomyelitis and osteoradionecrosis.',
          difficulty: 'hard',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: false,
          learningObjectives: [
            'Classify osteomyelitis of the jaws',
            'Describe the pathogenesis of acute suppurative osteomyelitis',
            'Explain Brodie\'s abscess and Garré\'s osteomyelitis',
            'Outline management principles including sequestrectomy',
          ],
          notes: `<h2>Osteomyelitis of the Jaws</h2>
<h3>Definition</h3>
<p>Inflammation of bone and bone marrow (osteomyelitis), usually of infectious origin. Mandible is more commonly affected than maxilla due to its denser cortical bone and less vascularity.</p>
<h3>Classification</h3>
<p><strong>Suppurative</strong>: Acute or Chronic (with or without sequestrum)</p>
<p><strong>Non-suppurative</strong>: Garré's (proliferative periostitis), Diffuse sclerosing, Focal sclerosing</p>
<h3>Acute Suppurative Osteomyelitis</h3>
<p><strong>Route of infection</strong>: Periapical abscess (most common), periodontal, surgical, haematogenous.</p>
<p><strong>Pathogenesis</strong>: Bacteria → periosteal stripping → subperiosteal abscess → vascular thrombosis → bone necrosis → sequestrum (dead avascular bone) + involucrum (new periosteal bone)</p>
<p><strong>Clinical features</strong>: Severe pain, swelling, fever, trismus, paraesthesia of inferior alveolar nerve (Vincents sign), lymphadenopathy, fistula formation.</p>
<p><strong>Radiograph</strong>: Initially no changes (bone loss >30–40% needed). Later: "moth-eaten" radiolucent pattern, sequestrum (dense radiopaque fragment).</p>
<h3>Chronic Osteomyelitis</h3>
<p>Develops from untreated acute or low-grade initial infection. Features: persistent fistulae, bone destruction, sequestrum.</p>
<h3>Garré's Osteomyelitis (Proliferative Periostitis)</h3>
<p>Non-suppurative; subperiosteal new bone formation ("onion skin" appearance on radiograph). Common in children/young adults. Associated with low-grade infection from lower first molar.</p>
<h3>Management</h3>
<ul>
<li><strong>Acute</strong>: IV penicillin (or clindamycin if penicillin-allergic), debridement, remove causative tooth</li>
<li><strong>Chronic</strong>: Sequestrectomy (removal of dead bone/sequestrum), decortication, long-term antibiotics</li>
<li><strong>Hyperbaric oxygen (HBO)</strong>: Adjunct for refractory cases and osteoradionecrosis (ORN)</li>
</ul>
<h3>Osteoradionecrosis (ORN)</h3>
<p>Exposed necrotic bone in irradiated field lasting >3 months without healing. Marx's 3H's: Hypoxia, Hypocellularity, Hypovascularity. Prevention: dental clearance before radiation. Management: Marx protocol with HBO, sequestrectomy, resection for severe cases.</p>`,
          keyPoints: [
            'Mandible > Maxilla in osteomyelitis (denser bone, less vascularity)',
            'Sequestrum = dead avascular bone fragment; Involucrum = new periosteal bone around it',
            'Garré\'s osteomyelitis = "onion skin" periosteal reaction in children from lower first molar',
            'ORN = Marx\'s 3H\'s: Hypoxia, Hypocellularity, Hypovascularity',
            'Vincent\'s sign = paraesthesia of lower lip = inferior alveolar nerve involved in osteomyelitis',
          ],
          mnemonics: [
            '"SMART" for osteomyelitis: Sequestrum, Moth-eaten bone, Abscess, Refractory to basic antibiotics, Trismus/pain',
            '"Garré = Going onion" — proliferative periostitis with "onion skin" radiograph',
          ],
          clinicalRelevance: 'Osteomyelitis requires early aggressive management to prevent bone loss. ORN is an increasing complication as head and neck cancer treatment becomes more common in dental practice demographics.',
          vivaQuestions: [
            { q: 'What is a sequestrum and involucrum in osteomyelitis?', a: 'A sequestrum is a piece of dead, avascular cortical bone that has separated from the viable bone. It appears as a dense radiopaque fragment on X-ray. An involucrum is the shell of new periosteal bone formed around the sequestrum by the body\'s attempt to wall off the infection.' },
            { q: 'What is Garré\'s osteomyelitis?', a: 'Garré\'s osteomyelitis (proliferative periostitis of Garré) is a non-suppurative chronic osteomyelitis characterised by a solid, hard, non-tender bony expansion due to subperiosteal new bone formation. It occurs in children and young adults, typically associated with a low-grade periapical infection of the lower first molar. Radiographically, it shows an "onion-skin" layering of subperiosteal new bone.' },
          ],
          relatedTopics: ['os-infections', 'os-medically-compromised'],
          preTestQuestions: [
            { id: 'os-om-pre1', question: 'Which jaw is more commonly affected by osteomyelitis?', options: ['Maxilla (more vascular)', 'Mandible (denser cortex, less collateral blood supply)', 'Both equally', 'Depends on the patient\'s age'], correctIndex: 1, explanation: 'The mandible is far more commonly affected than the maxilla. The maxilla has a richer blood supply with multiple small arteries, allowing greater host defence. The mandible is denser with less collateral circulation — once the IAN is compromised, large segments become ischaemic.' },
            { id: 'os-om-pre2', question: 'Garré\'s osteomyelitis is characterised radiographically by:', options: ['Radiolucent moth-eaten pattern', '"Onion skin" periosteal new bone formation', 'Dense ground-glass opacification', 'Well-defined cyst-like radiolucency'], correctIndex: 1, explanation: 'Garré\'s osteomyelitis (proliferative periostitis) shows characteristic "onion skin" layering of subperiosteal new bone on radiographs. This indicates non-suppurative periosteal reaction typically seen in children and young adults.' },
            { id: 'os-om-pre3', question: 'Vincent\'s sign in osteomyelitis refers to:', options: ['Trismus from pterygomandibular spread', 'Paraesthesia of the lower lip from inferior alveolar nerve involvement', 'Pus discharge from multiple fistulae', 'Pathological fracture of mandible'], correctIndex: 1, explanation: 'Vincent\'s sign is paraesthesia (altered sensation — numbness/tingling) of the lower lip on the affected side, indicating that the inferior alveolar nerve within the mandibular canal is compromised by the osteomyelitis. It signals severe bone involvement.' },
          ],
          postTestQuestions: [
            { id: 'os-om-post1', question: 'Marx\'s 3H theory for osteoradionecrosis describes:', options: ['Haemorrhage, Hypertension, Hyperglycaemia', 'Hypoxia, Hypocellularity, Hypovascularity', 'Hyperkeratosis, Hyperplasia, Hypercementosis', 'Hypersensitivity, Hyperaemia, Hyperplasia'], correctIndex: 1, explanation: 'Marx\'s 3H theory proposes that radiation damage leads to Hypoxia (reduced oxygen tension), Hypocellularity (reduced cell viability and activity), and Hypovascularity (endoarteritis obliterans reducing blood supply) — creating tissue unable to heal after trauma or infection.' },
            { id: 'os-om-post2', question: 'The definitive management of chronic osteomyelitis with sequestrum formation is:', options: ['Long-term oral antibiotics alone', 'Sequestrectomy and decortication', 'Hyperbaric oxygen alone', 'Corticosteroid therapy'], correctIndex: 1, explanation: 'Chronic osteomyelitis with sequestrum formation requires surgical management: sequestrectomy (removal of the dead bone fragment) and decortication (removal of overlying cortical bone to improve vascularity and allow antibiotic penetration). Long-term antibiotics are adjunctive.' },
            { id: 'os-om-post3', question: 'The antibiotic of first choice for osteomyelitis in non-penicillin-allergic patients is:', options: ['Metronidazole', 'Tetracycline', 'Penicillin G (IV for acute, amoxicillin PO for follow-up)', 'Ciprofloxacin'], correctIndex: 2, explanation: 'Penicillin (high-dose IV Penicillin G for acute phase) remains first-line for odontogenic osteomyelitis. Metronidazole is added for anaerobic coverage. Clindamycin is used in penicillin-allergic patients.' },
            { id: 'os-om-post4', question: 'The radiographic appearance of acute osteomyelitis in its early stages is:', options: ['"Moth-eaten" radiolucency', 'Onion skin periosteal reaction', 'Dense sclerotic bone', 'Normal appearance (changes delayed 30–40% bone loss needed for visibility)'], correctIndex: 3, explanation: 'Conventional radiographs appear normal in early acute osteomyelitis because approximately 30–40% of bone mineral content must be lost before radiographic changes are visible. CT/MRI are more sensitive for early detection.' },
            { id: 'os-om-post5', question: 'The primary recommendation BEFORE head and neck radiation therapy to prevent ORN is:', options: ['Prophylactic antibiotics during radiation', 'Dental clearance (extraction of all periodontally compromised/carious teeth)', 'Fluoride gel application', 'Chlorhexidine mouthwash daily'], correctIndex: 1, explanation: 'Dental clearance before radiation is the most important preventive measure for ORN. All teeth with doubtful prognosis should be extracted at least 2–3 weeks (ideally longer) before radiation, allowing healing in well-vascularised tissue.' },
          ],
          flashcards: [
            { front: 'Sequestrum', back: 'Dead avascular bone fragment in osteomyelitis — dense radiopaque on X-ray' },
            { front: 'Involucrum', back: 'New periosteal bone formed around sequestrum' },
            { front: 'Garré\'s osteomyelitis', back: 'Proliferative periostitis — "onion skin" bone in children; lower first molar infection' },
            { front: 'Marx\'s 3Hs (ORN)', back: 'Hypoxia, Hypocellularity, Hypovascularity' },
            { front: 'Vincent\'s sign', back: 'Paraesthesia of lower lip = IAN involved in osteomyelitis' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 5 — CYSTS AND TUMOURS OF THE JAWS
    // ============================================================
    {
      id: 'os-u5',
      title: 'Cysts & Tumours of the Jaws',
      topics: [
        {
          slug: 'os-jaw-cysts',
          title: 'Cysts of the Jaws — Classification & Management',
          shortDescription: 'WHO classification, pathogenesis, radiology, and surgical management of odontogenic and non-odontogenic jaw cysts.',
          difficulty: 'hard',
          estimatedMinutes: 35,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Classify jaw cysts using the WHO classification',
            'Describe the clinical, radiological, and histological features of common jaw cysts',
            'Compare enucleation vs. marsupialization in cyst management',
            'Describe the keratocystic odontogenic tumour (OKC) and its behaviour',
          ],
          notes: `<h2>Cysts of the Jaws</h2>
<h3>Definition</h3>
<p>A cyst is a pathological cavity lined by epithelium, surrounded by fibrous connective tissue, and usually containing fluid or semi-solid material.</p>
<h3>WHO Classification (2017)</h3>
<h4>Odontogenic Cysts:</h4>
<ul>
<li><strong>Inflammatory</strong>: Periapical (radicular) cyst, Residual cyst</li>
<li><strong>Developmental</strong>: Dentigerous cyst, Eruption cyst, Lateral periodontal cyst, Gingival cyst, Keratocystic odontogenic tumour (KCOT/OKC)</li>
</ul>
<h4>Non-Odontogenic Cysts:</h4>
<ul>
<li>Nasopalatine duct cyst (incisive canal cyst), Nasolabial cyst, Stafne's bone cyst (lingual salivary gland inclusion), Traumatic/haemorrhagic bone cyst</li>
</ul>
<h3>Periapical (Radicular) Cyst</h3>
<p><strong>Most common jaw cyst</strong>. Arises from Rests of Malassez stimulated by pulpal necrosis/inflammation.</p>
<p><strong>Radiograph</strong>: Well-defined round/oval periapical radiolucency with thin cortical margin, continuous with lamina dura loss at apex.</p>
<p><strong>Management</strong>: Endodontic treatment (small cyst); periapical surgery (apicoectomy + cystectomy) if >2 cm or not resolving; enucleation after extraction.</p>
<h3>Dentigerous (Follicular) Cyst</h3>
<p><strong>Second most common</strong> odontogenic cyst. Surrounds crown of unerupted tooth (attached at CEJ). Most common around lower third molars and upper canines.</p>
<p><strong>Radiograph</strong>: Well-defined unilocular radiolucency surrounding crown of unerupted tooth; tooth displaced.</p>
<p><strong>Management</strong>: Enucleation + extraction of associated impacted tooth.</p>
<h3>Odontogenic Keratocyst (OKC / KCOT)</h3>
<p><strong>Arises from</strong>: Remnants of dental lamina.</p>
<p><strong>Unique features</strong>: High recurrence rate (25–60%), potential for aggressive behaviour, associated with Gorlin-Goltz syndrome (multiple OKCs + basal cell naevi + calcified falx cerebri + bifid ribs).</p>
<p><strong>Histology</strong>: 6–8 cell layer epithelium, parakeratinised corrugated surface, flat epithelial-connective tissue interface, basal layer of palisaded columnar cells ("tombstone" basal cells).</p>
<p><strong>Radiograph</strong>: Well-defined uni/multilocular radiolucency; often large, advancing along cancellous bone with minimal expansion.</p>
<p><strong>Management</strong>: Enucleation + Carnoy's solution (chemical fixation of residual epithelial remnants) to reduce recurrence; or resection for large/recurrent lesions.</p>
<h3>Nasopalatine Duct Cyst</h3>
<p>Most common non-odontogenic cyst. Arises from remnants of nasopalatine duct. Midline anterior palate, "heart-shaped" radiolucency between upper central incisors (>6 mm = suspicious).</p>
<h3>Treatment Principles</h3>
<p><strong>Enucleation</strong>: Complete removal of cyst lining. Used for small-medium cysts.</p>
<p><strong>Marsupialization (Partsch operation)</strong>: Creating a surgical window to decompress; used for large cysts where enucleation risks damaging vital structures; allows cyst to shrink before definitive removal.</p>`,
          keyPoints: [
            'Periapical cyst = most common jaw cyst (arises from Rests of Malassez)',
            'Dentigerous cyst = 2nd most common; surrounds crown of unerupted tooth at CEJ',
            'OKC has HIGH recurrence (25–60%); associated with Gorlin-Goltz syndrome',
            'OKC histology: parakeratinised corrugated epithelium, flat interface, "tombstone" basal cells',
            'Carnoy\'s solution applied to OKC socket reduces recurrence',
            'Nasopalatine duct cyst = most common NON-odontogenic cyst; "heart-shaped" between upper centrals',
            'Marsupialization for large cysts = decompress first, then definitive removal later',
          ],
          mnemonics: [
            '"OKC is KINKY" — Keratinised corrugated, I (interface flat), N (no expansion), K (Gorlin-Goltz), Y (Yes, high recurrence)',
            '"PRIDE" of cyst frequency: Periapical (most), Residual, (dentigerous), I, Dentigerous (2nd)',
          ],
          clinicalRelevance: 'OKCs are the most clinically significant cysts due to high recurrence and association with Gorlin-Goltz syndrome. All jaw cysts require histopathological confirmation to rule out neoplasm.',
          vivaQuestions: [
            { q: 'What are the unique histological features of OKC?', a: 'OKC (keratocystic odontogenic tumour) shows: 1) Thin, uniform 6–8 cell layer epithelium; 2) Parakeratinised corrugated surface; 3) Flat (non-scalloped) epithelial-connective tissue interface; 4) Palisaded columnar basal cells with hyperchromatic nuclei ("tombstone" appearance); 5) Daughter cysts (satellite cysts) in the wall.' },
            { q: 'What is Gorlin-Goltz syndrome?', a: 'Gorlin-Goltz syndrome (naevoid basal cell carcinoma syndrome) is an autosomal dominant condition featuring: multiple OKCs of the jaw, multiple basal cell carcinomas of skin, calcification of falx cerebri, bifid ribs, frontal bossing, and cardiac fibromas. The PTCH1 gene (tumour suppressor) mutation is causative.' },
            { q: 'When would you choose marsupialization over enucleation for a jaw cyst?', a: 'Marsupialization (Partsch I operation) is preferred when: the cyst is very large and enucleation risks damage to vital structures (IAN, maxillary sinus floor, floor of nasal cavity, involved teeth), in young patients where growth plates may be compromised by extensive surgery, or as a pre-operative decompression before definitive enucleation.' },
          ],
          relatedTopics: ['os-jaw-tumours', 'os-oral-cancer'],
          preTestQuestions: [
            { id: 'os-jc-pre1', question: 'The most common odontogenic cyst is:', options: ['Dentigerous cyst', 'Periapical (radicular) cyst', 'OKC', 'Lateral periodontal cyst'], correctIndex: 1, explanation: 'The periapical (radicular) cyst is the most common jaw cyst, arising from Rests of Malassez stimulated by chronic periapical inflammation from a necrotic tooth.' },
            { id: 'os-jc-pre2', question: 'The keratocystic odontogenic tumour (OKC) is associated with:', options: ['Down syndrome', 'Gorlin-Goltz syndrome', 'Gardner syndrome', 'Sturge-Weber syndrome'], correctIndex: 1, explanation: 'OKC is associated with Gorlin-Goltz syndrome (naevoid basal cell carcinoma syndrome) — multiple OKCs + multiple basal cell carcinomas + calcified falx cerebri + bifid ribs + other features. PTCH1 gene mutation.' },
            { id: 'os-jc-pre3', question: 'The application of Carnoy\'s solution after OKC enucleation is done to:', options: ['Control haemorrhage', 'Fix residual epithelial remnants and daughter cysts to reduce recurrence', 'Promote bone healing', 'Sterilise the socket'], correctIndex: 1, explanation: 'Carnoy\'s solution (absolute alcohol, chloroform, acetic acid, ferric chloride) is a chemical fixative applied to the bone cavity after OKC enucleation. It penetrates the bone surface and destroys residual epithelial cell rests and satellite cysts, significantly reducing the recurrence rate.' },
          ],
          postTestQuestions: [
            { id: 'os-jc-post1', question: 'The dentigerous cyst is attached to the tooth at:', options: ['Root apex', 'Middle of the root', 'Cemento-enamel junction (CEJ)', 'Anywhere along the root'], correctIndex: 2, explanation: 'The dentigerous cyst surrounds the crown of an unerupted tooth, with the cyst wall attached at the CEJ. The cyst fluid accumulates between the crown and the reduced enamel epithelium of the dental follicle.' },
            { id: 'os-jc-post2', question: 'A "heart-shaped" midline radiolucency between the upper central incisors is characteristic of:', options: ['Periapical cyst', 'Traumatic bone cyst', 'Nasopalatine duct (incisive canal) cyst', 'Residual cyst'], correctIndex: 2, explanation: 'The nasopalatine duct cyst typically presents as a well-defined, often heart-shaped radiolucency in the midline of the anterior palate, between the upper central incisor roots. It is the most common non-odontogenic jaw cyst.' },
            { id: 'os-jc-post3', question: 'The recurrence rate of OKC is approximately:', options: ['<5%', '5–10%', '25–60%', '>80%'], correctIndex: 2, explanation: 'OKC has a high recurrence rate of approximately 25–60%, the highest of any jaw cyst. This is attributed to: thin fragile cyst wall prone to incomplete removal, satellite (daughter) cysts, and the odontogenic epithelial origin that persists in surrounding soft tissues.' },
            { id: 'os-jc-post4', question: 'Marsupialization (Partsch I) is preferred over enucleation when:', options: ['Cyst is small (<2 cm)', 'Cyst shows malignant transformation', 'Cyst is very large and involves vital structures (e.g., IAN, sinus)', 'Histopathology confirms OKC'], correctIndex: 2, explanation: 'Marsupialization is indicated for very large cysts where complete enucleation risks damage to vital structures (inferior alveolar nerve, teeth, maxillary sinus). The cyst is opened and sutured to oral mucosa, allowing decompression and gradual shrinkage over months.' },
            { id: 'os-jc-post5', question: 'Rests of Malassez are involved in the pathogenesis of:', options: ['Dentigerous cyst', 'OKC', 'Periapical (radicular) cyst', 'Nasopalatine duct cyst'], correctIndex: 2, explanation: 'Periapical (radicular) cysts arise from the epithelial Rests of Malassez (remnants of Hertwig\'s epithelial root sheath in the PDL). These rests proliferate in response to chronic periapical inflammation, forming the cyst lining.' },
          ],
          flashcards: [
            { front: 'Most common jaw cyst', back: 'Periapical (radicular) cyst — from Rests of Malassez' },
            { front: 'OKC recurrence rate', back: '25–60% — highest of any jaw cyst' },
            { front: 'OKC histology — 4 features', back: '1) Parakeratinised corrugated epithelium 2) Flat interface 3) Tombstone basal cells 4) Satellite cysts' },
            { front: 'Gorlin-Goltz syndrome', back: 'Multiple OKCs + basal cell carcinomas + calcified falx cerebri + bifid ribs' },
            { front: 'Marsupialization (Partsch I)', back: 'Cyst decompression by creating surgical window — for large cysts near vital structures' },
          ],
        },
        {
          slug: 'os-jaw-tumours',
          title: 'Odontogenic Tumours — Ameloblastoma',
          shortDescription: 'Classification of odontogenic tumours, clinical features and surgical management of ameloblastoma.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Classify odontogenic tumours using WHO 2017 classification',
            'Describe the clinical, radiological, and histological features of ameloblastoma',
            'Compare conservative vs. radical management of ameloblastoma',
            'Describe the features of odontoma, cemento-ossifying fibroma, and CEOT',
          ],
          notes: `<h2>Odontogenic Tumours — Ameloblastoma</h2>
<h3>WHO Classification of Odontogenic Tumours (2017)</h3>
<h4>Benign Epithelial:</h4>
<ul>
<li>Ameloblastoma (most common), Squamous odontogenic tumour, Calcifying epithelial odontogenic tumour (CEOT/Pindborg tumour), Adenomatoid odontogenic tumour (AOT)</li>
</ul>
<h4>Benign Mixed (Epithelial + Ectomesenchyme):</h4>
<ul>
<li>Ameloblastic fibroma, Primordial odontogenic tumour</li>
</ul>
<h4>Benign Mesenchymal:</h4>
<ul>
<li>Odontogenic myxoma/myxofibroma, Cementoblastoma, Cemento-ossifying fibroma</li>
</ul>
<h4>Odontomas (Hamartomas, not true neoplasms):</h4>
<ul>
<li>Complex odontoma (disorganised), Compound odontoma (mini tooth-like structures)</li>
</ul>
<h3>Ameloblastoma</h3>
<p><strong>Most common benign odontogenic tumour</strong>. Locally invasive, slow-growing, highly recurrent. Malignant transformation rare.</p>
<p><strong>Location</strong>: 80% mandible (molar-ramus region); 20% maxilla.</p>
<p><strong>Radiograph</strong>: Classic "soap bubble" or "honeycomb" multilocular radiolucency; may be unilocular. Root resorption common. Tooth displacement.</p>
<h4>Histological variants:</h4>
<ul>
<li><strong>Follicular</strong>: Islands of odontogenic epithelium with central stellate reticulum-like cells</li>
<li><strong>Plexiform</strong>: Interconnecting cords/strands of epithelium</li>
<li><strong>Acanthomatous, Granular cell, Desmoplastic, Basal cell</strong></li>
</ul>
<h4>Clinical variants:</h4>
<ul>
<li><strong>Solid/multicystic</strong>: Classic; most common; most aggressive (requires radical surgery)</li>
<li><strong>Unicystic</strong>: 15%; occurs in younger patients; better prognosis; can be treated more conservatively</li>
<li><strong>Peripheral (extraosseous)</strong>: Soft tissue only; excision curative</li>
</ul>
<h3>Management</h3>
<p><strong>Conservative (enucleation/curettage)</strong>: High recurrence (50–90% for solid). Used for unicystic types.</p>
<p><strong>Radical surgery (resection with margins)</strong>: Marginal or segmental resection with 1 cm clear margins. Recurrence rate <15%. This is the treatment of choice for solid/multicystic ameloblastoma.</p>
<h3>Calcifying Epithelial Odontogenic Tumour (CEOT / Pindborg Tumour)</h3>
<p>Pindborg tumour. Associated with unerupted tooth. Histology: Polyhedral epithelial cells with Liesegang ring calcifications (AMYLOID deposits). Radiograph: "driven snow" appearance (fine calcifications).</p>
<h3>Adenomatoid Odontogenic Tumour (AOT)</h3>
<p>2/3 rule: Anterior jaw, young females, associated with unerupted tooth (usually upper canine). Histology: Duct-like structures. Radiograph: "snow storm" calcifications within radiolucency. Excellent prognosis — enucleation curative (does not recur).</p>`,
          keyPoints: [
            'Ameloblastoma = most common benign odontogenic tumour; 80% in mandible molar-ramus',
            '"Soap bubble/honeycomb" radiolucency = classic ameloblastoma appearance',
            'Solid/multicystic ameloblastoma requires RADICAL resection with 1 cm margins',
            'Unicystic ameloblastoma: younger patients, better prognosis, can treat conservatively',
            'AOT: "2/3 rule" — anterior, female, associated with upper canine; enucleation curative',
            'CEOT (Pindborg): Liesegang ring calcifications, "driven snow" appearance, amyloid deposits',
          ],
          mnemonics: [
            '"Ameloblastoma is RADICAL" — requires radical surgery; conservative = high recurrence',
            '"AOT = Always in Anterior, Adolescent female, undr cAnine Tooth" — 2/3 rule',
          ],
          clinicalRelevance: 'Ameloblastoma is the most clinically significant odontogenic tumour. Inadequate surgery leads to recurrence requiring more extensive resection. Students must know when radical vs. conservative management is appropriate.',
          vivaQuestions: [
            { q: 'What is the radiographic appearance of ameloblastoma?', a: 'Ameloblastoma characteristically shows a multilocular "soap bubble" or "honeycomb" radiolucency with well-defined corticated margins. Root resorption and tooth displacement are common. Unilocular presentation is also seen, especially in unicystic type.' },
            { q: 'Compare conservative and radical treatment of ameloblastoma.', a: 'Conservative (enucleation/curettage): simple removal without bone margins; high recurrence (50–90%) due to tumour infiltration into cancellous bone beyond visible margins. Radical (marginal/segmental resection with 1 cm clear bone margins): recurrence rate <15%; standard treatment for solid/multicystic ameloblastoma. Conservative approach acceptable only for unicystic ameloblastoma.' },
            { q: 'What is the "2/3 rule" for AOT?', a: 'AOT (Adenomatoid Odontogenic Tumour) follows the "2/3 rule": 2/3 of cases occur in the anterior jaw (incisors/canines region); 2/3 are in females; 2/3 are associated with an unerupted tooth (usually the upper canine). The tumour is benign with no recurrence after enucleation.' },
          ],
          relatedTopics: ['os-jaw-cysts', 'os-oral-cancer'],
          preTestQuestions: [
            { id: 'os-jt-pre1', question: 'The most common benign odontogenic tumour is:', options: ['Odontoma', 'Ameloblastoma', 'AOT', 'CEOT'], correctIndex: 1, explanation: 'Ameloblastoma is the most common clinically significant benign odontogenic tumour, though technically odontomas (hamartomas) are more frequently found. Ameloblastoma is the most important because of its locally aggressive behaviour and high recurrence.' },
            { id: 'os-jt-pre2', question: 'The classic radiographic appearance of ameloblastoma is:', options: ['Ground glass appearance', '"Soap bubble" or "honeycomb" multilocular radiolucency', 'Dense radiopaque mass', '"Heart-shaped" midline lucency'], correctIndex: 1, explanation: 'Ameloblastoma classically presents as a multilocular "soap bubble" or "honeycomb" pattern on radiographs. The multilocularity is due to bony septa within the tumour, though unilocular presentation is also possible.' },
            { id: 'os-jt-pre3', question: 'The treatment of choice for solid/multicystic ameloblastoma is:', options: ['Enucleation alone', 'Radiation therapy', 'Radical resection with 1 cm bone margins', 'Marsupialization'], correctIndex: 2, explanation: 'Solid/multicystic ameloblastoma requires radical surgical resection with at least 1 cm clear bony margins. Conservative enucleation alone has a recurrence rate of 50–90% because tumour cells infiltrate bone beyond the visible radiographic margins.' },
          ],
          postTestQuestions: [
            { id: 'os-jt-post1', question: 'Histologically, ameloblastoma shows islands of odontogenic epithelium with peripheral cells resembling:', options: ['Stratum basale', 'Ameloblasts (tall columnar cells with reversed polarity — nucleus away from basement membrane)', 'Myoepithelial cells', 'Goblet cells'], correctIndex: 1, explanation: 'Ameloblastoma shows peripheral cells resembling ameloblasts — tall columnar cells with the nucleus polarised away from the basement membrane (reversed nuclear polarity), with cytoplasmic vacuolisation above the nucleus (Stellate reticulum in the centre).' },
            { id: 'os-jt-post2', question: 'Adenomatoid Odontogenic Tumour (AOT) is associated with unerupted:', options: ['Lower third molar', 'Lower first premolar', 'Upper canine (most common)', 'Upper central incisor'], correctIndex: 2, explanation: 'AOT is most commonly associated with the upper canine — the unerupted tooth most frequently found in this tumour. The "2/3 rule": anterior jaw, female, unerupted upper canine in 2/3 of cases.' },
            { id: 'os-jt-post3', question: 'Liesegang ring calcifications and amyloid-like material are characteristic of:', options: ['Ameloblastoma', 'Odontoma', 'Calcifying epithelial odontogenic tumour (CEOT/Pindborg)', 'AOT'], correctIndex: 2, explanation: 'The Pindborg tumour (CEOT) shows characteristic Liesegang ring (concentric ring) calcifications and amyloid-like material within the polyhedral epithelial cells. Radiographically described as "driven snow" calcifications.' },
            { id: 'os-jt-post4', question: 'Compound odontoma contains:', options: ['A single mass of disorganised dental tissues', 'Multiple small tooth-like structures (denticles)', 'Cystic degeneration of ameloblasts', 'Only calcified material without tooth structures'], correctIndex: 1, explanation: 'Compound odontoma contains numerous small tooth-like structures (denticles) that resemble miniature rudimentary teeth with recognisable enamel, dentine, cementum, and pulp arranged in a coordinated pattern. Contrast with complex odontoma (disorganised mass of dental tissues).' },
            { id: 'os-jt-post5', question: 'Unicystic ameloblastoma differs from solid ameloblastoma in that:', options: ['It is always benign and does not recur', 'It occurs in older patients', 'It has a better prognosis and can be treated more conservatively', 'It is always in the maxilla'], correctIndex: 2, explanation: 'Unicystic ameloblastoma (UAE) occurs in younger patients, typically associated with an unerupted tooth, and has a better prognosis and lower recurrence rate than solid/multicystic ameloblastoma. Conservative enucleation is acceptable for types I and II, while type III (with mural invasion) may need marginal resection.' },
          ],
          flashcards: [
            { front: 'Ameloblastoma radiograph', back: '"Soap bubble/honeycomb" multilocular radiolucency, 80% in mandible molar-ramus' },
            { front: 'Treatment of solid ameloblastoma', back: 'Radical resection with 1 cm margins — enucleation has 50–90% recurrence' },
            { front: 'AOT "2/3 rule"', back: '2/3 anterior jaw, 2/3 female, 2/3 associated with unerupted upper canine' },
            { front: 'CEOT (Pindborg tumour)', back: 'Liesegang ring calcifications, amyloid deposits, "driven snow" X-ray' },
            { front: 'Unicystic ameloblastoma', back: 'Younger patients; better prognosis; can treat conservatively (enucleation)' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 6 — MAXILLOFACIAL TRAUMA
    // ============================================================
    {
      id: 'os-u6',
      title: 'Maxillofacial Trauma',
      topics: [
        {
          slug: 'os-mandible-fractures',
          title: 'Mandibular Fractures — Classification & Management',
          shortDescription: 'Classification, clinical features, radiological assessment, and principles of management of mandibular fractures.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Classify mandibular fractures by site, displacement, and dentition status',
            'Describe the clinical signs of mandibular fractures',
            'Explain the management principles: IMF, open reduction, ORIF',
            'Describe the management of condylar process fractures',
          ],
          notes: `<h2>Mandibular Fractures</h2>
<h3>Incidence</h3>
<p>Mandible is the most commonly fractured facial bone (except the nasal bones). Common sites: condyle (36%), body (21%), angle (20%), parasymphysis (14%), symphysis (9%), ramus (4%).</p>
<h3>Classification</h3>
<h4>By Site:</h4>
<p>Symphysis, Parasymphysis, Body, Angle, Ramus, Condylar, Coronoid, Alveolar process</p>
<h4>By Displacement:</h4>
<ul>
<li><strong>Favourable</strong>: Muscle pull tends to maintain alignment (buccal/superior displacement of muscle)→ fragments stay reduced</li>
<li><strong>Unfavourable</strong>: Muscle pull distract fragments apart</li>
</ul>
<h4>By Condition of Teeth/Bone:</h4>
<p>Dentshed-Zach: Class I (teeth on both sides of fracture), II (teeth only on one side), III (edentulous)</p>
<h3>Clinical Features</h3>
<ul>
<li><strong>Malocclusion</strong>: Most reliable sign (displacement of fracture)</li>
<li><strong>Abnormal mobility</strong>: Pathological mobility at fracture site</li>
<li><strong>Trismus</strong>: Pain and muscle spasm</li>
<li><strong>Paraesthesia/anaesthesia of lower lip and chin</strong>: IAN involvement</li>
<li><strong>Step deformity</strong>: At fracture site (felt bimanually)</li>
<li><strong>Intra-oral laceration</strong>: Often visible along alveolus at fracture</li>
<li><strong>Sublingual haematoma</strong>: Floor of mouth bruising — pathognomonic of mandibular fracture</li>
</ul>
<h3>Radiological Investigation</h3>
<p>Orthopantomogram (OPG) — most useful overview. PA mandible (postero-anterior). Right and left lateral obliques. CT scan (gold standard for complex fractures, condylar fractures).</p>
<h3>Management Principles</h3>
<h4>1. Intermaxillary Fixation (IMF)</h4>
<p>Wiring upper and lower teeth together to immobilise fracture. Methods: Erich arch bars + wire, IMF screws. Duration: 4–6 weeks. Used for simple undisplaced fractures in dentate patients.</p>
<h4>2. Open Reduction and Internal Fixation (ORIF)</h4>
<p>Surgical approach to fracture; plating with titanium miniplates (Champy's principle). Indications: Displaced unfavourable fractures, condylar fractures (some), edentulous patients, comminuted fractures. Most commonly used approach today.</p>
<h4>Champy's Principle</h4>
<p>Ideal osteosynthesis lines for mandible: Superior border (tension band) and inferior border (compression zone). Plate placed along or just below the inferior border of the mandible (single plate adequate at symphysis in tension zone; two plates at angle). All fixation to be supplemented by dental occlusion.</p>
<h3>Condylar Fractures</h3>
<p>Most common mandibular fracture site. Frequently bilateral (from indirect force). Management controversy: Closed (IMF 2–4 weeks) vs. Open (ORIF). General consensus: Closed treatment for most condylar fractures; open if condyle displaced into middle cranial fossa, foreign body, inability to achieve occlusion.</p>`,
          keyPoints: [
            'Condyle = most common fracture site (36%); Angle = second (20%)',
            'Malocclusion = most reliable clinical sign of mandibular fracture',
            'Sublingual haematoma = pathognomonic (highly specific) for mandibular fracture',
            'ORIF with titanium miniplates (Champy\'s principle) = current gold standard for displaced fractures',
            'IMF = jaw wired shut 4–6 weeks; used for simple undisplaced fractures',
            'Condylar fractures usually treated closed (IMF); open if severe displacement/dislocation',
          ],
          mnemonics: [
            '"MAITS" signs of mandible fracture: Malocclusion, Abnormal mobility, IAN paraesthesia, Trismus, Sublingual haematoma',
            '"Champy Plates Along the Ideal Line" — tension band along lower border',
          ],
          clinicalRelevance: 'Mandibular fractures are common trauma presentations. Early recognition prevents complications like malocclusion, infection, and malunion. ORIF has replaced extended IMF as the preferred management in most centres.',
          vivaQuestions: [
            { q: 'What is the most common site of mandibular fracture?', a: 'The condylar process is the most common site (approximately 36%), followed by the body (21%) and angle (20%). Condylar fractures commonly result from indirect force transmitted through the symphysis region.' },
            { q: 'What is sublingual haematoma and what does it signify?', a: 'Sublingual haematoma is bruising/haematoma in the floor of the mouth and sublingual region, visible as a bluish discolouration. It is pathognomonic (highly specific) for mandibular fracture, as blood from the fracture tracks into the submucosal floor-of-mouth tissue.' },
            { q: 'Explain Champy\'s principle of osteosynthesis for mandibular fractures.', a: 'Champy\'s principle states that a mandibular fracture must be stabilised along the ideal lines of osteosynthesis: the tension band (superior/outer border) where bending forces create tension, and the compression zone (inferior border) where compression occurs. A plate placed along the inferior border at these locations resists bending forces. At the angle region, two small plates are needed (superior and inferior); at the symphysis, a single plate is adequate.' },
          ],
          relatedTopics: ['os-midface-fractures', 'os-surgical-principles'],
          preTestQuestions: [
            { id: 'os-mf-pre1', question: 'The most commonly fractured site in the mandible is:', options: ['Symphysis', 'Body', 'Condylar process', 'Coronoid process'], correctIndex: 2, explanation: 'The condylar process is the most commonly fractured site in the mandible (~36%). The condyle acts as a weak point that fractures under indirect transmitted forces, protecting the skull base from more serious injury.' },
            { id: 'os-mf-pre2', question: 'The most reliable clinical sign of mandibular fracture is:', options: ['Trismus', 'Malocclusion', 'Swelling over mandible', 'Sublingual haematoma'], correctIndex: 1, explanation: 'Malocclusion (change in dental bite/occlusion) is the most reliable sign of mandibular fracture as it indicates displacement at the fracture site. However, sublingual haematoma is considered pathognomonic (most specific).' },
            { id: 'os-mf-pre3', question: 'Intermaxillary fixation (IMF) involves:', options: ['Plating of the fracture with titanium', 'Wiring the upper and lower teeth together to immobilise the fracture', 'External fixation with pins and bars', 'Application of interdental wires only'], correctIndex: 1, explanation: 'IMF involves wiring or attaching the upper and lower jaws together (via arch bars, eyelet wires, or IMF screws) so that the dental occlusion acts as a guide and the closed jaws immobilise the fracture. Duration is typically 4–6 weeks.' },
          ],
          postTestQuestions: [
            { id: 'os-mf-post1', question: 'An "unfavourable" mandibular fracture means:', options: ['The fracture is comminuted', 'Muscle pull distracts fracture fragments (fragments are pulled apart)', 'Fracture is in an edentulous jaw', 'Fracture involves the condyle'], correctIndex: 1, explanation: 'An unfavourable fracture is one where the direction of the fracture line combined with muscle pull tends to distract (pull apart) the fragments, making spontaneous reduction unstable. Favourable fractures are stabilised by muscle pull.' },
            { id: 'os-mf-post2', question: 'Which radiograph provides the best overview for diagnosing mandibular fractures?', options: ['Periapical X-ray', 'Bitewing X-ray', 'Orthopantomogram (OPG)', 'Lateral skull X-ray'], correctIndex: 2, explanation: 'The OPG (panoramic radiograph) is the single most useful radiograph for evaluating mandibular fractures as it provides a panoramic view of the entire mandible from condyle to condyle in a single image.' },
            { id: 'os-mf-post3', question: 'Champy\'s plates are placed at which anatomical location for angle fractures?', options: ['Along the inferior border only', 'Along the superior border only', 'Two plates: one along external oblique ridge (superior) and one below (inferior border)', 'Transcutaneous at right angles to fracture'], correctIndex: 2, explanation: 'At the mandibular angle, Champy\'s technique requires two miniplates: one along the external oblique ridge (tension zone) and one at the inferior border (compression zone). This two-plate technique provides three-dimensional stability.' },
            { id: 'os-mf-post4', question: 'The duration of intermaxillary fixation for a simple mandibular body fracture in an adult is:', options: ['1–2 weeks', '2–3 weeks', '4–6 weeks', '8–12 weeks'], correctIndex: 2, explanation: 'IMF for mandibular body fractures is maintained for 4–6 weeks in adults — the time required for adequate bony union. In children, 2–3 weeks may suffice due to faster healing.' },
            { id: 'os-mf-post5', question: 'Pathognomonic (highly specific) sign of mandibular fracture is:', options: ['Malocclusion', 'Trismus', 'Sublingual haematoma', 'Paraesthesia of lower lip'], correctIndex: 2, explanation: 'Sublingual haematoma (floor-of-mouth bruising) is pathognomonic for mandibular fracture. Blood from the fractured bone tracks into the sublingual/floor-of-mouth tissues, appearing as a bluish-purple discolouration. This finding virtually confirms mandibular fracture.' },
          ],
          flashcards: [
            { front: 'Most common mandible fracture site', back: 'Condylar process (36%)' },
            { front: 'Pathognomonic sign of mandible fracture', back: 'Sublingual haematoma' },
            { front: 'Most reliable clinical sign', back: 'Malocclusion' },
            { front: 'Champy\'s principle', back: 'Plate along tension band (superior/outer border) and compression zone (inferior border)' },
            { front: 'IMF duration for adult body fracture', back: '4–6 weeks' },
          ],
        },
        {
          slug: 'os-midface-fractures',
          title: 'Midface & Zygomatic Fractures — Le Fort Classification',
          shortDescription: 'Le Fort classification, clinical signs of midface fractures, zygomatic complex fractures, and management.',
          difficulty: 'hard',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Describe Le Fort I, II, and III fractures with fracture lines and clinical features',
            'List the signs of zygomatic complex fractures',
            'Explain "crumple zone" and CSF rhinorrhoea significance',
            'Describe the management of zygomatic fractures',
          ],
          notes: `<h2>Midface & Zygomatic Fractures</h2>
<h3>Le Fort Classification (1901)</h3>
<p>René Le Fort described three horizontal levels of midface fracture through cadaver experiments, noting fracture lines always pass through the pterygoid plates.</p>
<h4>Le Fort I (Horizontal/Guérin's Fracture)</h4>
<ul>
<li>Fracture line: above the apices of upper teeth, through piriform aperture, lateral wall of maxilla, across the pterygoid plates (low)</li>
<li>Result: "floating palate" — mobile tooth-bearing alveolus</li>
<li>Clinical: malocclusion, mobile upper teeth/palate, epistaxis, periorbital oedema</li>
</ul>
<h4>Le Fort II (Pyramidal Fracture)</h4>
<ul>
<li>Fracture line: nasofrontal suture, medial orbital wall, infraorbital rim, anterior and posterior maxillary walls, pterygoid plates (mid)</li>
<li>Result: pyramidal middle third of face mobile</li>
<li>Clinical: bilateral black eyes (periorbital ecchymosis), subconjunctival haemorrhage, flattening of face, nasal deformity, CSF rhinorrhoea possible</li>
</ul>
<h4>Le Fort III (Craniofacial Dysjunction)</h4>
<ul>
<li>Fracture line: nasofrontal suture, entire orbital floor and wall, zygomatic arch, pterygoid plates (high)</li>
<li>Result: complete separation of midface from cranial base ("craniofacial dysjunction")</li>
<li>Clinical: "dishface" deformity, severe periorbital oedema (panda eyes), CSF rhinorrhoea, epistaxis, telecanthus</li>
</ul>
<h3>CSF Rhinorrhoea</h3>
<p>Leak of cerebrospinal fluid from cribriform plate fracture → halo test (blood-stained CSF on filter paper shows concentric rings). Indicates anterior cranial fossa injury → risk of meningitis.</p>
<h3>Zygomatic Complex Fractures</h3>
<p>Most common midface fracture (after nasal bones). Zygomatic complex detaches at four sutures: frontozygomatic, zygomaticomaxillary, zygomaticotemporal, and sphenozygomatic.</p>
<p><strong>Clinical signs</strong>: Infraorbital paraesthesia (infraorbital nerve), diplopia (trapped inferior rectus), flattening of cheek, trismus (depressed arch impinging on coronoid), subconjunctival haemorrhage (no posterior limit), periorbital ecchymosis, palpable step deformity.</p>
<p><strong>Radiograph</strong>: OM (Occipito-mental view) — "Waters' view" — standard for midface and zygomatic fractures. "Elephant trunk" appearance of zygomatic arch.</p>
<p><strong>Management</strong>: Elevation via temporal approach (Gillies approach — elevator under temporal fascia) or transoral zygomatic buttress approach (Keen's approach). ORIF if unstable.</p>`,
          keyPoints: [
            'Le Fort fractures all pass through pterygoid plates',
            'Le Fort I = floating palate; Le Fort II = pyramidal; Le Fort III = craniofacial dysjunction',
            'CSF rhinorrhoea = cribriform plate fracture = meningitis risk',
            '"Panda eyes" (bilateral periorbital ecchymosis) = Le Fort II/III; also look for "halo sign"',
            'Zygomatic fracture: infraorbital paraesthesia + diplopia + flattened cheek + trismus',
            'Waters\' view (OM 30°) = standard X-ray for midface/zygomatic fractures',
          ],
          mnemonics: [
            '"Le Fort levels: 1=Low (palate), 2=Level with nose (pyramidal), 3=Level with skull (craniofacial)"',
            '"Zygomatic FITS": Flattened cheek, Infraorbital paraesthesia, Trismus (coronoid), Subconjunctival haemorrhage',
          ],
          clinicalRelevance: 'Midface fractures are life-threatening emergencies requiring ABC assessment first. CSF rhinorrhoea demands neurosurgical consultation. All patients with "panda eyes" from trauma require CT evaluation.',
          vivaQuestions: [
            { q: 'Describe Le Fort III fracture and its clinical features.', a: 'Le Fort III (craniofacial dysjunction) involves separation of the entire midface from the cranial base. Fracture lines pass through the nasofrontal suture, both orbital walls, zygomatic arches, and pterygoid plates. Clinically: "dishface" deformity (midface retruded), bilateral periorbital ecchymosis ("panda eyes"), subconjunctival haemorrhage, CSF rhinorrhoea, epistaxis, telecanthus, severe malocclusion, and a mobile midface ("floating face").' },
            { q: 'What is the halo sign and what does it indicate?', a: 'The halo sign (ring sign) is demonstrated when blood-tinged CSF from the nose or ear is placed on a white filter paper or bed sheet. The watery CSF spreads outward from the central blood spot creating a yellowish/clear ring or "halo." It indicates CSF rhinorrhoea/otorrhoea from a skull base fracture (cribriform plate), signalling meningitis risk.' },
            { q: 'Describe the Gillies temporal approach for zygomatic fracture reduction.', a: 'The Gillies approach is an indirect method to elevate depressed zygomatic fractures. A 2 cm incision is made in the temporal region (within the hairline), and a periosteal elevator is passed deep to the temporalis fascia (superficial layer) and superficial to the temporalis muscle, reaching the depressed zygoma. The elevator is used to lift the zygoma back into position. The temporal fascia protects the facial nerve branches.' },
          ],
          relatedTopics: ['os-mandible-fractures'],
          preTestQuestions: [
            { id: 'os-midf-pre1', question: 'Which structure do ALL Le Fort fractures have in common?', options: ['Orbital floor', 'Nasal bones', 'Pterygoid plates', 'Zygomatic arch'], correctIndex: 2, explanation: 'All three Le Fort fracture patterns have in common fracture through the pterygoid plates (posterior maxilla). This is the anatomical basis of Le Fort\'s original classification.' },
            { id: 'os-midf-pre2', question: 'A "floating palate" with minimal periorbital involvement suggests:', options: ['Le Fort I', 'Le Fort II', 'Le Fort III', 'Zygomatic complex fracture'], correctIndex: 0, explanation: 'Le Fort I (Guérin\'s fracture/transverse fracture) results in a "floating palate" — the tooth-bearing alveolus and palate are mobile but separate from the upper facial skeleton. Periorbital involvement is minimal.' },
            { id: 'os-midf-pre3', question: 'The standard radiographic view for diagnosing zygomatic fractures is:', options: ['OPG (orthopantomogram)', 'PA skull', 'Occipito-mental (OM/Waters\') view', 'Lateral skull X-ray'], correctIndex: 2, explanation: 'The occipito-mental (OM/Waters\') view at 30° is the standard plain radiograph for midface and zygomatic complex fractures. It shows the zygomatic arches ("elephant trunk"), orbital floors, and maxillary sinus haemorrhage.' },
          ],
          postTestQuestions: [
            { id: 'os-midf-post1', question: 'CSF rhinorrhoea following midface trauma indicates:', options: ['Maxillary sinus haemorrhage', 'Cribriform plate fracture — risk of meningitis', 'Nasal mucosal tear only', 'Inferior turbinate injury'], correctIndex: 1, explanation: 'CSF rhinorrhoea indicates fracture of the cribriform plate of the ethmoid bone, through which cerebrospinal fluid can escape from the anterior cranial fossa. This creates a risk of ascending bacterial meningitis and requires urgent neurosurgical assessment.' },
            { id: 'os-midf-post2', question: 'Infraorbital nerve paraesthesia following midface trauma is a sign of:', options: ['Le Fort I fracture', 'Le Fort III fracture', 'Zygomatic complex or Le Fort II fracture involving the infraorbital rim/floor', 'Mandibular fracture'], correctIndex: 2, explanation: 'The infraorbital nerve runs through the infraorbital foramen. Zygomatic complex fractures and Le Fort II fractures commonly involve the infraorbital rim and floor, causing paraesthesia or anaesthesia of the cheek, upper lip, and upper teeth on the affected side.' },
            { id: 'os-midf-post3', question: 'Diplopia in zygomatic fractures is due to:', options: ['Optic nerve damage', 'Trapping of the inferior rectus muscle/orbital fat in orbital floor fracture', 'Superior oblique muscle injury', 'Lens displacement'], correctIndex: 1, explanation: 'Diplopia (double vision) occurs when the inferior rectus muscle or surrounding orbital fat becomes trapped in the fracture line of the orbital floor. The muscle restriction prevents full elevation of the globe, causing vertical diplopia.' },
            { id: 'os-midf-post4', question: 'In the Gillies temporal approach for zygomatic reduction, the elevator is inserted:', options: ['Superficial to temporalis fascia', 'Between the temporalis muscle and the zygoma directly', 'Deep to temporalis fascia but superficial to temporalis muscle', 'Through the intraoral buccal sulcus'], correctIndex: 2, explanation: 'In the Gillies approach, the elevator passes deep to the superficial layer of the temporal fascia (deep temporal fascia) but remains superficial to the temporalis muscle. This plane gives access to the zygomatic arch while protecting the temporal branch of the facial nerve above.' },
            { id: 'os-midf-post5', question: 'Trismus in zygomatic complex fracture is caused by:', options: ['Nerve damage', 'Depressed zygomatic arch impinging on the coronoid process of mandible', 'TMJ injury', 'Mandibular condyle fracture'], correctIndex: 1, explanation: 'Trismus in zygomatic fracture results from mechanical obstruction: the depressed zygomatic arch presses against the coronoid process or the temporalis muscle, physically preventing jaw opening.' },
          ],
          flashcards: [
            { front: 'Le Fort I features', back: '"Floating palate" — alveolus and palate mobile; fracture above tooth apices' },
            { front: 'Le Fort III features', back: '"Craniofacial dysjunction" — entire midface separates from skull; panda eyes, CSF rhinorrhoea' },
            { front: 'All Le Fort fractures share', back: 'Fracture through pterygoid plates' },
            { front: 'Waters\' view (OM view)', back: 'Standard X-ray for midface and zygomatic fractures' },
            { front: 'Gillies approach for zygoma', back: 'Temporal incision, elevator deep to temporal fascia — reduces depressed zygoma' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 7 — TMJ DISORDERS
    // ============================================================
    {
      id: 'os-u7',
      title: 'TMJ Disorders',
      topics: [
        {
          slug: 'os-tmj-mpds',
          title: 'Myofascial Pain Dysfunction Syndrome (MPDS)',
          shortDescription: 'Aetiology, diagnosis, and conservative management of MPDS and internal derangement of the TMJ.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Define and describe the aetiology of MPDS',
            'Describe Laskin\'s criteria for MPDS diagnosis',
            'Outline conservative management of TMJ pain-dysfunction',
            'Describe TMJ internal derangement and its Wilkes classification',
          ],
          notes: `<h2>Myofascial Pain Dysfunction Syndrome (MPDS)</h2>
<h3>Definition</h3>
<p>MPDS is a form of temporomandibular disorder (TMD) characterised by orofacial pain, restricted jaw movement, and tenderness of masticatory muscles, without organic (structural) TMJ pathology.</p>
<h3>Aetiology (Laskin's Psychophysiological Theory)</h3>
<p>Emotional stress → muscle tension (parafunctional habits: bruxism, clenching) → muscle fatigue → spasm → pain → further muscle dysfunction. Occlusal factors play a minor role.</p>
<h3>Laskin's Diagnostic Criteria (1969)</h3>
<ol>
<li>Unilateral pain in the preauricular area, jaw, or face</li>
<li>Masticatory muscle tenderness on palpation</li>
<li>Clicking or popping sounds in the TMJ</li>
<li>Restriction of mandibular movement (limited opening)</li>
<li>Normal radiographic TMJ appearance (no structural changes)</li>
</ol>
<h3>Clinical Features</h3>
<ul>
<li>Dull, aching pain — worse on chewing, better at rest</li>
<li>Limited jaw opening (typically 20–25 mm; normal >40 mm)</li>
<li>Joint sounds: clicking, crepitus</li>
<li>Tenderness on palpation of muscles of mastication (masseter, temporalis, lateral pterygoid most commonly)</li>
<li>Headache, earache, neck pain</li>
</ul>
<h3>Management (Conservative First)</h3>
<ul>
<li><strong>Patient education</strong>: Explain the condition; reduce anxiety</li>
<li><strong>Soft diet</strong>: Reduce masticatory stress</li>
<li><strong>NSAIDs</strong>: Ibuprofen, naproxen</li>
<li><strong>Muscle relaxants</strong>: Diazepam short-term</li>
<li><strong>Physiotherapy</strong>: Heat, ultrasound, jaw exercises</li>
<li><strong>Occlusal splint (Michigan splint)</strong>: Hard acrylic, full arch, worn at night; reduces bruxism load</li>
<li><strong>Psychological support</strong>: Counselling, stress management, biofeedback</li>
</ul>
<p><strong>Surgery</strong> (only if conservative fails): Arthrocentesis → Arthroscopy → Arthroplasty. Avoid aggressive surgery.</p>
<h3>TMJ Internal Derangement (ID)</h3>
<p><strong>Definition</strong>: Abnormal relationship between articular disc and condyle.</p>
<p><strong>Types</strong>: Disc displacement with reduction (DDwR) — clicking; Disc displacement without reduction (DDwoR) — limited opening (closed lock).</p>
<p><strong>Wilkes Classification</strong>: Stages I–V (I = early disc displacement, V = severe — perforated disc, osteoarthritis).</p>
<p><strong>Management</strong>: Arthrocentesis (lavage of upper joint space) → Arthroscopy → Open arthroplasty (disc repair/replacement).</p>`,
          keyPoints: [
            'MPDS = muscle-based pain dysfunction, NOT structural TMJ pathology',
            'Laskin\'s 5 criteria include normal radiograph — key distinguishing feature from organic TMJ disease',
            'Treatment is conservative first — splints, NSAIDs, physiotherapy, biofeedback',
            'Michigan splint (hard acrylic occlusal guard) = primary surgical-conservative treatment',
            'TMJ clicking = disc displacement WITH reduction; "Closed lock" = disc displacement WITHOUT reduction',
            'Arthrocentesis (joint lavage) = least invasive surgical approach for TMJ disorders',
          ],
          mnemonics: [
            '"MPDS has 5 Laskin signs: Pain, Palpation-tender, Popping/click, Preauricular, Plain (normal) X-ray"',
            '"Michigan Splint for MPDS" — hard acrylic night guard reduces bruxism force',
          ],
          clinicalRelevance: 'MPDS is the most common reason for facial pain in young adults and is frequently misdiagnosed. Conservative management resolves most cases. Overly aggressive surgical management is to be avoided.',
          vivaQuestions: [
            { q: 'State Laskin\'s diagnostic criteria for MPDS.', a: 'Laskin\'s 5 criteria: 1) Unilateral preauricular/orofacial pain; 2) Tenderness on palpation of masticatory muscles; 3) Clicking or crepitus of the TMJ; 4) Restricted mandibular movement; 5) Normal radiographic appearance of the TMJ. Presence of 3 or more criteria makes MPDS the diagnosis.' },
            { q: 'What is the difference between disc displacement with and without reduction?', a: 'Disc displacement with reduction (DDwR): the disc is displaced anteriorly in closed position, but "reduces" (returns to normal position) as the mouth opens, producing a CLICK. Disc displacement without reduction (DDwoR — "closed lock"): the disc remains anteriorly displaced and does not reduce on opening, resulting in limited, painful mouth opening without a click.' },
            { q: 'Describe the Michigan splint and its role in MPDS management.', a: 'The Michigan splint is a hard acrylic full-arch occlusal appliance (usually maxillary), worn especially at night. It provides: even distribution of masticatory forces, disclusion of posterior teeth (reduces loading), reduction of bruxism damage, and allows muscle deprogramming. It is the main conservative appliance for MPDS and parafunctional habits.' },
          ],
          relatedTopics: ['os-tmj-ankylosis'],
          preTestQuestions: [
            { id: 'os-mpds-pre1', question: 'According to Laskin\'s criteria, MPDS is distinguished from organic TMJ disease by:', options: ['Presence of severe pain', 'Normal radiographic appearance of the TMJ', 'Bilateral involvement', 'Presence of joint crepitus'], correctIndex: 1, explanation: 'The key distinguishing criterion in Laskin\'s MPDS criteria is a normal radiographic appearance of the TMJ — indicating that the pain and dysfunction arise from muscle spasm, not structural TMJ pathology.' },
            { id: 'os-mpds-pre2', question: 'The occlusal appliance most commonly used for MPDS is:', options: ['Soft silicone night guard', 'Michigan hard acrylic splint', 'Repositioning splint', 'Mandibular advancement device'], correctIndex: 1, explanation: 'The Michigan splint (maxillary hard acrylic full-coverage splint) is the gold standard occlusal appliance for MPDS. It is hard (not soft), full-arch coverage, and provides even contact in centric relation.' },
            { id: 'os-mpds-pre3', question: 'A TMJ click that disappears at wider mouth opening ("reciprocal click") indicates:', options: ['TMJ ankylosis', 'MPDS', 'Disc displacement with reduction', 'Disc displacement without reduction'], correctIndex: 2, explanation: 'A reciprocal click (click on opening and again on closing) indicates disc displacement with reduction. The opening click occurs when the condyle slides under the posterior band of the displaced disc; the closing click occurs when the condyle slips back off the disc.' },
          ],
          postTestQuestions: [
            { id: 'os-mpds-post1', question: 'The least invasive surgical treatment for TMJ internal derangement is:', options: ['Open arthroplasty', 'Arthroscopy', 'Arthrocentesis (joint lavage)', 'Condylectomy'], correctIndex: 2, explanation: 'Arthrocentesis is the least invasive TMJ surgical procedure. It involves inserting two needles into the upper joint space and lavaging with normal saline to remove inflammatory mediators, lyse adhesions, and improve disc mobility. It is often effective for acute closed lock.' },
            { id: 'os-mpds-post2', question: 'The Wilkes classification for internal derangement of the TMJ goes from stages:', options: ['A to E', 'I (mild) to V (severe)', '0 to 4', 'Grade 1 to Grade 4'], correctIndex: 1, explanation: 'The Wilkes classification divides TMJ internal derangement into five stages (I–V): Stage I (early disc displacement, no morphological change), to Stage V (severe: perforated disc, severe degenerative joint disease, osteoarthritis).' },
            { id: 'os-mpds-post3', question: 'The parafunctional habit most associated with MPDS is:', options: ['Thumb-sucking', 'Bruxism (teeth grinding) and clenching', 'Mouth breathing', 'Tongue-thrusting'], correctIndex: 1, explanation: 'Bruxism (nocturnal tooth grinding) and jaw clenching are the parafunctional habits most strongly associated with MPDS. They cause excessive loading of the masticatory muscles and TMJ, leading to muscle fatigue, spasm, and pain.' },
            { id: 'os-mpds-post4', question: 'The most common masticatory muscle found tender on palpation in MPDS is:', options: ['Buccinator', 'Medial pterygoid', 'Temporalis and masseter', 'Mylohyoid'], correctIndex: 2, explanation: 'The temporalis (especially the anterior and middle thirds) and masseter are the most commonly tender muscles in MPDS. The lateral pterygoid is also frequently involved (pain on resisted protrusion).' },
            { id: 'os-mpds-post5', question: 'A patient with "closed lock" (sudden limited opening without click) of the TMJ most likely has:', options: ['Disc displacement with reduction', 'Disc displacement without reduction (closed lock)', 'TMJ ankylosis', 'MPDS alone'], correctIndex: 1, explanation: 'Sudden onset limited opening without a preceding click (or click that has disappeared) is classic for disc displacement without reduction (acute closed lock). The disc is stuck anterior to the condyle and does not reduce on opening attempts.' },
          ],
          flashcards: [
            { front: 'MPDS key differentiator', back: 'Normal TMJ radiograph — no structural TMJ changes' },
            { front: 'Michigan splint', back: 'Hard acrylic, full-arch, maxillary night guard — first-line appliance for MPDS/bruxism' },
            { front: 'DDwR vs DDwoR', back: 'DDwR: click on opening (disc reduces); DDwoR: NO click, limited opening (closed lock)' },
            { front: 'Arthrocentesis', back: 'Least invasive TMJ surgery — joint lavage with saline via two needles' },
            { front: 'Laskin\'s criteria key point', back: '5 criteria, all 5 needed: Pain, Palpation, Popping, Poor opening, Plain X-ray normal' },
          ],
        },
        {
          slug: 'os-tmj-ankylosis',
          title: 'Temporomandibular Joint Ankylosis',
          shortDescription: 'Classification, aetiology, clinical features, and surgical management of TMJ ankylosis.',
          difficulty: 'hard',
          estimatedMinutes: 20,
          yearTag: 'FinalBDS',
          highYield: false,
          learningObjectives: [
            'Classify TMJ ankylosis as true vs. false and fibrous vs. bony',
            'List common causes of TMJ ankylosis',
            'Describe the clinical features including bird face deformity',
            'Outline the surgical management: gap arthroplasty vs. interpositional arthroplasty vs. total joint replacement',
          ],
          notes: `<h2>TMJ Ankylosis</h2>
<h3>Definition</h3>
<p>TMJ ankylosis is an abnormal union of the articular surfaces of the TMJ (or adjacent structures), resulting in restricted or complete absence of jaw movement.</p>
<h3>Classification</h3>
<p><strong>True ankylosis</strong>: Involves the joint itself — fibrous or bony union of the condyle to the glenoid fossa/temporal bone.</p>
<p><strong>False ankylosis (pseudo-ankylosis/extra-articular)</strong>: Restriction outside the joint — coronoid hyperplasia, depressed zygomatic arch, scarring, masseter fibrosis, trismus dura.</p>
<h3>Aetiology of True Ankylosis</h3>
<ul>
<li>Trauma (condylar fracture in children — most common cause)</li>
<li>Infection (septic arthritis — spreading from middle ear, mastoiditis)</li>
<li>Rheumatoid arthritis</li>
<li>Radiation fibrosis</li>
</ul>
<h3>Clinical Features</h3>
<ul>
<li>Restricted or absent mouth opening (most important feature)</li>
<li><strong>Bird face (retrognathic) deformity</strong>: In childhood ankylosis — arrested condylar growth → mandibular hypoplasia → receding chin, class II malocclusion</li>
<li>Facial asymmetry (unilateral): chin deviated to affected side</li>
<li>Crossbite and severe malocclusion</li>
<li>Poor oral hygiene (cannot access oral cavity)</li>
<li>Psychosocial impact</li>
</ul>
<h3>Radiography</h3>
<p>CT scan (gold standard): shows condylar morphology, extent of fusion, degree of bony mass. OPG: shows density change, loss of joint space.</p>
<h3>Surgical Management</h3>
<h4>Gap Arthroplasty:</h4>
<p>Creation of a false joint by removing a 10–15 mm segment of bone just above/at the condylar neck. Simple, fast; higher re-ankylosis risk without interposition.</p>
<h4>Interpositional Arthroplasty:</h4>
<p>Gap arthroplasty + interposition of material between surfaces: temporalis fascia/muscle, dermis, alloplastic (Silastic, Proplast). Reduces re-ankylosis risk.</p>
<h4>Total Joint Replacement (TJR):</h4>
<p>Prosthetic condyle + glenoid fossa replacement. Used in severe cases, failed re-ankylosis. Provides immediate stable occlusion.</p>
<p><strong>Aggressive post-operative physiotherapy</strong> is critical to prevent re-ankylosis.</p>`,
          keyPoints: [
            'Most common cause of TMJ ankylosis = condylar fracture in children',
            'Bird face deformity = arrested condylar growth → mandibular hypoplasia → receding chin',
            'Gap arthroplasty = remove 10–15 mm bone section to create false joint space',
            'CT scan = gold standard for assessing TMJ ankylosis extent',
            'Post-operative jaw exercises are MANDATORY to prevent re-ankylosis',
          ],
          mnemonics: [
            '"BITE in childhood → Bird Face" — condylar fracture in childhood → ankylosis → bird face (retrognathia)',
            '"GAP = Get A Path for movement" — gap arthroplasty creates movement space',
          ],
          clinicalRelevance: 'Childhood TMJ ankylosis is a serious condition causing progressive facial deformity and functional disability. Early surgical intervention is essential to allow mandibular growth and prevent psychological impact.',
          vivaQuestions: [
            { q: 'What is "bird face deformity" in TMJ ankylosis?', a: 'Bird face (retrognathia) deformity occurs when TMJ ankylosis develops in childhood. The condyle (which is a growth centre) stops functioning, causing arrest of mandibular growth. The mandible remains small while the maxilla continues to grow, resulting in: receding chin (retrognathia), prominent nose, deep mentolabial sulcus, Class II malocclusion, and a profile resembling a bird\'s beak. This is the characteristic facial deformity of childhood TMJ ankylosis.' },
            { q: 'What is gap arthroplasty?', a: 'Gap arthroplasty is the creation of a false joint by removing a 10–15 mm segment of bone at or just above the ankylosed condylar neck. This creates a gap (space) that allows mandibular movement. Without interposition of material, re-ankylosis rate is high. Interpositional arthroplasty reduces re-ankylosis by placing material (temporalis fascia, alloplastic) between the cut surfaces.' },
          ],
          relatedTopics: ['os-tmj-mpds', 'os-mandible-fractures'],
          preTestQuestions: [
            { id: 'os-ank-pre1', question: 'The most common cause of TMJ ankylosis in children is:', options: ['Rheumatoid arthritis', 'Condylar fracture', 'Infection from middle ear', 'Radiation therapy'], correctIndex: 1, explanation: 'Condylar fracture in childhood is the most common cause of TMJ ankylosis. Children\'s condyles are highly vascular with active growth centres — haemarthrosis after fracture can lead to fibrous then bony fusion, causing ankylosis and arrested growth.' },
            { id: 'os-ank-pre2', question: '"Bird face deformity" in TMJ ankylosis is caused by:', options: ['Zygomatic hypoplasia', 'Arrested condylar growth leading to mandibular hypoplasia', 'Bilateral maxillary expansion', 'Temporal muscle fibrosis'], correctIndex: 1, explanation: 'Bird face (retrognathia) results from arrested mandibular growth when ankylosis develops during childhood. The condyle, which is a secondary cartilaginous growth centre, stops functioning. The mandible fails to grow forward, creating a receding chin while the midface continues to develop.' },
            { id: 'os-ank-pre3', question: 'The gold standard investigation for assessing TMJ ankylosis is:', options: ['OPG (panoramic radiograph)', 'CT scan of TMJ', 'MRI of TMJ', 'Lateral skull radiograph'], correctIndex: 1, explanation: 'CT scan (particularly coronal sections) is the gold standard for assessing TMJ ankylosis. It defines the extent of bony fusion, condylar morphology, relationship to skull base structures, and aids surgical planning.' },
          ],
          postTestQuestions: [
            { id: 'os-ank-post1', question: 'Gap arthroplasty for TMJ ankylosis involves removal of a bone segment of approximately:', options: ['2–3 mm', '5–7 mm', '10–15 mm', '25–30 mm'], correctIndex: 2, explanation: 'Gap arthroplasty creates a false joint by removing approximately 10–15 mm of bone at the condylar neck/ankylotic mass. This provides adequate space for jaw movement. Too small a gap → re-ankylosis; too large → instability and bite problems.' },
            { id: 'os-ank-post2', question: 'The most important post-operative measure to prevent re-ankylosis after gap arthroplasty is:', options: ['Long-term antibiotics', 'Corticosteroid injection into joint', 'Aggressive physiotherapy and jaw exercises', 'Wearing occlusal splint'], correctIndex: 2, explanation: 'Aggressive jaw physiotherapy (mouth-opening exercises, physiotherapy devices, Therabite) immediately after surgery is critical to prevent re-ankylosis. The new gap must be exercised to maintain the created space and prevent fibrous union.' },
            { id: 'os-ank-post3', question: 'Total joint replacement for TMJ ankylosis is indicated in:', options: ['First-time surgery in children', 'All cases of bony ankylosis', 'Failed previous surgeries with re-ankylosis, or severe cases in adults', 'MPDS not responding to splints'], correctIndex: 2, explanation: 'Total TMJ replacement (prosthetic condyle + fossa) is indicated for failed previous surgical attempts (re-ankylosis), severe ankylosis in adult patients, or as primary surgery when autogenous options are limited. Not used in growing children due to growth effects.' },
            { id: 'os-ank-post4', question: 'Which of the following is an example of FALSE (pseudo) ankylosis of the TMJ?', options: ['Bony fusion of condyle to glenoid fossa', 'Fibrous adhesions within the joint space', 'Coronoid hyperplasia causing mechanical limitation', 'Post-radiation joint fibrosis'], correctIndex: 2, explanation: 'False (extra-articular) ankylosis involves restriction of jaw movement due to pathology outside the joint itself. Coronoid hyperplasia is a classic example — the enlarged coronoid process impinges on the zygomatic arch, mechanically preventing mouth opening without any intra-articular pathology.' },
            { id: 'os-ank-post5', question: 'Interpositional arthroplasty differs from gap arthroplasty in that it:', options: ['Uses a larger gap', 'Places a biological or alloplastic material between the cut bony surfaces to prevent re-fusion', 'Is done endoscopically', 'Replaces the entire joint with a prosthesis'], correctIndex: 1, explanation: 'Interpositional arthroplasty places a material (temporalis myofascial flap, dermis, cartilage, or alloplastic material like Silastic) in the gap created between the cut bone surfaces. This interposition reduces re-ankylosis by creating a physical barrier to bony re-fusion.' },
          ],
          flashcards: [
            { front: 'Most common cause of childhood TMJ ankylosis', back: 'Condylar fracture' },
            { front: 'Bird face deformity', back: 'Arrested condylar growth → mandibular hypoplasia → receding chin + class II malocclusion' },
            { front: 'Gap arthroplasty', back: 'Remove 10–15 mm bone at condylar neck to create false joint' },
            { front: 'False (pseudo) ankylosis example', back: 'Coronoid hyperplasia — extra-articular mechanical restriction' },
            { front: 'Post-op must after ankylosis surgery', back: 'Aggressive jaw physiotherapy — prevents re-ankylosis' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 8 — SALIVARY GLANDS & PRE-PROSTHETIC SURGERY
    // ============================================================
    {
      id: 'os-u8',
      title: 'Salivary Glands & Pre-prosthetic Surgery',
      topics: [
        {
          slug: 'os-salivary-glands',
          title: 'Salivary Gland Disorders',
          shortDescription: 'Salivary calculi (sialolithiasis), sialadenitis, ranula, mucocele, and salivary gland tumours relevant to oral surgery.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Describe sialolithiasis — features, investigation, and management',
            'Explain the difference between mucocele and ranula',
            'Classify salivary gland tumours',
            'Describe the management of pleomorphic adenoma',
          ],
          notes: `<h2>Salivary Gland Disorders</h2>
<h3>Sialolithiasis (Salivary Calculi)</h3>
<p><strong>Most common site</strong>: Wharton's duct of submandibular gland (80–90%) — due to tortuous upward course, thick mucoid secretion, high calcium content.</p>
<p><strong>Clinical features</strong>: Obstructive swelling of the gland during eating ("meal-time syndrome"), pain, tenderness, possible infection (sialadenitis).</p>
<p><strong>Investigation</strong>: Plain X-ray (80% submandibular calculi are radiopaque); ultrasound; sialography (introduces contrast into duct); CT.</p>
<p><strong>Management</strong>: Small stone (near duct orifice): probe and milking, or intraoral incision over stone. Large stone within gland: excision of gland (submandibulectomy). Newer: Extracorporeal shock wave lithotripsy (ESWL), sialendoscopy.</p>
<h3>Mucocele</h3>
<p>Most common salivary gland lesion. Mucous extravasation cyst from ruptured minor salivary gland duct (not a true cyst — no epithelial lining). <strong>Most common site: lower lip</strong>.</p>
<p><strong>Management</strong>: Surgical excision of mucocele + associated minor salivary gland to prevent recurrence.</p>
<h3>Ranula</h3>
<p>Retention cyst of the sublingual gland or minor salivary gland. Named for frog belly appearance (Latin: rana = frog). <strong>Location: floor of mouth</strong>.</p>
<p><strong>Simple ranula</strong>: Confined to sublingual space.</p>
<p><strong>Plunging ranula</strong>: Extends through mylohyoid → appears in neck. Management: Marsupialization (for simple) or excision of sublingual gland (definitive).</p>
<h3>Sialadenitis</h3>
<p><strong>Acute suppurative</strong>: Parotid > submandibular. Staphylococcus aureus most common. Dehydration, debilitation, post-surgical patients. Management: Hydration, antibiotics (anti-staphylococcal), massage, promote salivary flow, incision and drainage if abscess.</p>
<p><strong>Chronic recurrent parotitis</strong>: Repeated episodes; dilated sialectatic ducts on sialography ("bunch of grapes").</p>
<h3>Salivary Gland Tumours</h3>
<p>80% benign, 20% malignant. Parotid is most commonly involved gland.</p>
<ul>
<li><strong>Pleomorphic adenoma</strong>: Most common salivary tumour (60–70%). Parotid, female > male. Slow-growing, painless. "Mixed tumour" — both epithelial and mesenchymal elements. Risk of malignant transformation (carcinoma ex pleomorphic adenoma). Management: <strong>Superficial parotidectomy</strong> (preserving facial nerve). Enucleation alone → high recurrence.</li>
<li><strong>Warthin's tumour (adenolymphoma)</strong>: Parotid, bilateral (10%), males, smokers. Lymphoid stroma + oncocytic epithelium. Hot on Tc-99m scan.</li>
<li><strong>Mucoepidermoid carcinoma</strong>: Most common malignant salivary tumour. Parotid most common site; minor salivary glands — palate most common site.</li>
<li><strong>Adenoid cystic carcinoma</strong>: Most common malignant salivary tumour in minor salivary glands; perineural invasion; "Swiss cheese" histology (cribriform pattern); slow-growing but haematogenous spread to lungs.</li>
</ul>`,
          keyPoints: [
            'Sialolithiasis: 80% in Wharton\'s duct (submandibular) — tortuous duct, thick secretion',
            'Mucocele = mucus extravasation cyst; most common on LOWER LIP; not a true cyst',
            'Ranula = floor of mouth; plunging ranula breaks through mylohyoid into neck',
            'Pleomorphic adenoma = most common salivary tumour; treat with superficial parotidectomy NOT enucleation',
            'Warthin\'s tumour: hot on Tc-99m scan, bilateral, smokers, men',
            'Adenoid cystic carcinoma: perineural invasion, "Swiss cheese" histology, poor long-term prognosis',
          ],
          mnemonics: [
            '"WARM submandibular salivary stone" — Wharton\'s duct is the commonest site (tortuous, upward flow, rich calcium)',
            '"Pleomorphic = Parotidectomy (superficial)" — never just enucleate',
          ],
          clinicalRelevance: 'Salivary gland disorders are common presenting conditions in general dental and OMFS practice. Recognising sialolithiasis, ranula, and differentiating benign from malignant tumours guides appropriate management and referral.',
          vivaQuestions: [
            { q: 'Why is sialolithiasis most common in the submandibular gland?', a: 'Three factors predispose the submandibular gland to calculus formation: 1) Wharton\'s duct is long and tortuous with an upward course against gravity; 2) Submandibular gland secretion is thicker and more mucoid; 3) Higher calcium and phosphate content in submandibular secretions — these factors combined slow flow and increase precipitation of calcium salts.' },
            { q: 'Differentiate mucocele from ranula.', a: 'Mucocele: mucous extravasation cyst from ruptured minor salivary gland duct; NOT a true cyst (no epithelial lining); most common site = lower lip; fluctuant, bluish; treated by excision. Ranula: retention cyst of the sublingual gland; TRUE cyst with partial epithelial lining; location = floor of mouth; may be simple (confined) or plunging (through mylohyoid into neck); treated by marsupialization or sublingual gland excision.' },
            { q: 'Why should pleomorphic adenoma not be treated by simple enucleation?', a: 'Pleomorphic adenoma has a thin, incomplete, pseudocapsule with microscopic tumour protrusions (pseudopods) that breach the capsule. Simple enucleation ruptures the capsule, leaves microscopic tumour nests, and results in recurrence in 20–45% of cases. Superficial parotidectomy with a cuff of normal tissue around the tumour is required to excise all pseudopods while preserving the facial nerve.' },
          ],
          relatedTopics: ['os-oral-cancer'],
          preTestQuestions: [
            { id: 'os-sg-pre1', question: 'The most common site for salivary calculi is:', options: ['Parotid gland (Stensen\'s duct)', 'Sublingual gland', 'Submandibular gland (Wharton\'s duct)', 'Minor salivary glands'], correctIndex: 2, explanation: 'Wharton\'s duct of the submandibular gland accounts for 80–90% of salivary calculi due to its tortuous upward course, thick mucoid secretion, and higher calcium/phosphate content in submandibular saliva.' },
            { id: 'os-sg-pre2', question: 'The most common benign tumour of the salivary glands is:', options: ['Warthin\'s tumour', 'Monomorphic adenoma', 'Pleomorphic adenoma', 'Oncocytoma'], correctIndex: 2, explanation: 'Pleomorphic adenoma accounts for approximately 60–70% of all salivary gland tumours and is the most common benign salivary neoplasm. It occurs predominantly in the parotid gland and is more common in females.' },
            { id: 'os-sg-pre3', question: 'Mucocele of the lower lip is best managed by:', options: ['Marsupialization', 'Needle aspiration', 'Surgical excision including the associated minor salivary gland', 'Intralesional corticosteroid injection'], correctIndex: 2, explanation: 'Mucocele is best managed by complete surgical excision of the mucocele along with the associated minor salivary gland(s) that produced the lesion. Excision alone without removing the gland leads to high recurrence rates.' },
          ],
          postTestQuestions: [
            { id: 'os-sg-post1', question: 'A plunging ranula differs from a simple ranula in that it:', options: ['Is found in the palate', 'Extends through the mylohyoid muscle into the neck', 'Involves the parotid gland', 'Is always infected'], correctIndex: 1, explanation: 'A plunging (diving) ranula extends through a gap in the mylohyoid muscle into the submandibular or neck region, presenting as a neck swelling. It arises from the sublingual gland but may appear predominantly in the neck with only a small oral component or none.' },
            { id: 'os-sg-post2', question: 'Warthin\'s tumour (papillary cystadenoma lymphomatosum) characteristically:', options: ['Occurs in children', 'Is the most common malignant salivary tumour', 'Is bilateral in ~10% of cases, occurs in men who smoke, and is hot on Tc-99m scan', 'Always requires total parotidectomy'], correctIndex: 2, explanation: 'Warthin\'s tumour is bilateral in ~10% of cases; occurs predominantly in older males who smoke; is the only salivary tumour that concentrates technetium-99m (hot on nuclear scan). It is benign and treated by superficial parotidectomy or enucleation (lower recurrence risk than pleomorphic adenoma).' },
            { id: 'os-sg-post3', question: 'The most common malignant salivary gland tumour overall is:', options: ['Adenoid cystic carcinoma', 'Acinar cell carcinoma', 'Mucoepidermoid carcinoma', 'Carcinoma ex pleomorphic adenoma'], correctIndex: 2, explanation: 'Mucoepidermoid carcinoma is the most common malignant salivary gland tumour overall. In minor salivary glands, adenoid cystic carcinoma is more common. Mucoepidermoid carcinoma has three histological grades; low grade has a good prognosis.' },
            { id: 'os-sg-post4', question: 'Perineural invasion is a characteristic feature of which salivary gland malignancy?', options: ['Mucoepidermoid carcinoma', 'Pleomorphic adenoma', 'Adenoid cystic carcinoma', 'Warthin\'s tumour'], correctIndex: 2, explanation: 'Adenoid cystic carcinoma is notorious for perineural invasion (spreading along nerve sheaths), which explains its high recurrence rate, painful symptoms, facial nerve involvement, and distant metastasis to lungs despite slow local growth. Histologically, it shows a cribriform (Swiss cheese) pattern.' },
            { id: 'os-sg-post5', question: 'The treatment of pleomorphic adenoma of the parotid is:', options: ['Simple enucleation', 'Superficial parotidectomy with facial nerve preservation', 'Total parotidectomy with facial nerve sacrifice', 'Radiation therapy alone'], correctIndex: 1, explanation: 'Superficial parotidectomy with facial nerve identification and preservation is the standard treatment for pleomorphic adenoma of the superficial lobe of the parotid. Simple enucleation has a 20–45% recurrence rate due to pseudopodal projections through the pseudocapsule.' },
          ],
          flashcards: [
            { front: 'Most common sialolithiasis site', back: 'Wharton\'s duct (submandibular gland) — 80–90%' },
            { front: 'Mucocele site and type', back: 'Lower lip; mucous extravasation cyst (NOT a true cyst — no epithelial lining)' },
            { front: 'Ranula site', back: 'Floor of mouth; from sublingual gland' },
            { front: 'Pleomorphic adenoma treatment', back: 'Superficial parotidectomy — NOT enucleation (recurrence risk)' },
            { front: 'Adenoid cystic carcinoma feature', back: 'Perineural invasion; "Swiss cheese" (cribriform) histology; lung metastases' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 9 — MEDICALLY COMPROMISED PATIENTS
    // ============================================================
    {
      id: 'os-u9',
      title: 'Medically Compromised Patients in Oral Surgery',
      topics: [
        {
          slug: 'os-medically-compromised',
          title: 'Dental Management of Medically Compromised Patients',
          shortDescription: 'Pre-operative assessment and management modifications for patients with cardiovascular disease, diabetes, bleeding disorders, and on anticoagulants.',
          difficulty: 'hard',
          estimatedMinutes: 35,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'Describe pre-operative assessment of the medically compromised patient',
            'State management modifications for patients with cardiovascular disease',
            'Explain the management of diabetic patients for oral surgery',
            'Describe anticoagulant management for dental extractions',
          ],
          notes: `<h2>Dental Management of Medically Compromised Patients</h2>
<h3>Pre-operative Risk Assessment</h3>
<p><strong>ASA Classification</strong>: I (normal healthy) → II (mild systemic disease) → III (severe, not incapacitating) → IV (incapacitating, life-threatening) → V (moribund). ASA III/IV need medical consultation before elective surgery.</p>
<h3>Cardiovascular Disease</h3>
<h4>Hypertension</h4>
<ul>
<li>BP <160/100: routine dental treatment safe</li>
<li>BP 160–180/100–110: elective surgery may proceed with caution; stress reduction</li>
<li>BP >180/110: defer elective treatment; refer for control</li>
<li>Limit epinephrine: maximum 2 carpules (36 µg epinephrine) per appointment; avoid 1:50,000 concentration</li>
</ul>
<h4>Ischaemic Heart Disease (IHD) / Angina</h4>
<ul>
<li>Defer elective surgery for 6 months post-MI</li>
<li>Patient's own GTN spray available at chair</li>
<li>Morning appointments (lower endogenous catecholamines); stress reduction; anxiolytics</li>
<li>LA with low-concentration epinephrine (1:200,000) is acceptable; avoid gingival retraction cord with epinephrine</li>
</ul>
<h4>Cardiac Pacemaker</h4>
<p>Ultrasonic scalers, pulp testers may interfere — use with caution. MRI-compatible pacemakers are increasingly common but always check. Modern pacemakers generally safe with dental equipment.</p>
<h3>Diabetes Mellitus</h3>
<ul>
<li>Assess control: HbA1c (well-controlled <7.5%); fasting blood glucose (normal 70–110 mg/dL)</li>
<li><strong>Morning appointments</strong>: after breakfast and insulin dose</li>
<li>Poorly controlled diabetes: increased infection risk, impaired healing, delayed haemostasis</li>
<li>Emergency surgery: check blood glucose; brief consultation with physician</li>
<li>Antibiotics: prophylactic cover for major surgery in poorly controlled DM</li>
<li>Hypoglycaemia risk: give sugary drink, glucose tablets immediately if symptomatic</li>
</ul>
<h3>Anticoagulant / Antiplatelet Therapy</h3>
<h4>Warfarin (anticoagulant)</h4>
<ul>
<li>Check INR before surgery. If INR ≤3.5: can proceed with simple extractions — local haemostatic measures (socket packing with oxidised cellulose, suturing, tranexamic acid 5% mouthwash)</li>
<li>INR >3.5: contact prescribing physician; do NOT stop warfarin without physician input — stroke risk</li>
<li><strong>DO NOT routinely stop warfarin</strong> for simple dental extractions (ADA/BNF guidelines)</li>
</ul>
<h4>Newer anticoagulants (DOACs): Rivaroxaban, Apixaban, Dabigatran</h4>
<p>Generally: omit morning dose on day of surgery; resume evening; local haemostasis measures. Check individual drug guidelines.</p>
<h4>Antiplatelet drugs (Aspirin, Clopidogrel)</h4>
<p><strong>DO NOT stop antiplatelet therapy</strong> before simple dental extractions. Aspirin increases bleeding time but risk of thromboembolism from stopping outweighs benefit. Local measures (suturing, packing) are adequate.</p>
<h3>Bleeding Disorders</h3>
<ul>
<li><strong>Haemophilia A</strong> (Factor VIII deficiency): replace Factor VIII to 50% before extraction; haematologist involvement</li>
<li><strong>Haemophilia B</strong> (Factor IX deficiency): replace Factor IX</li>
<li><strong>Von Willebrand disease</strong>: DDAVP (desmopressin) increases VWF; tranexamic acid</li>
<li><strong>Thrombocytopaenia</strong>: Safe for extraction if platelets >80,000/µL; consult haematologist if <50,000/µL</li>
</ul>
<h3>Bisphosphonate Therapy</h3>
<ul>
<li>IV bisphosphonates (for cancer): high risk of MRONJ — avoid elective extractions; if essential, dental oncology team input, prophylactic antibiotics, primary wound closure</li>
<li>Oral bisphosphonates (for osteoporosis): low risk — can proceed with standard precautions; drug holiday not proven to reduce risk</li>
</ul>`,
          keyPoints: [
            'Do NOT stop warfarin for simple extractions — check INR, if ≤3.5 use local haemostasis',
            'Do NOT stop aspirin/clopidogrel before dental extractions',
            'Defer elective surgery 6 months after MI',
            'Maximum epinephrine in cardiac patient = 2 carpules of 1:100,000 (36 µg)',
            'HbA1c <7.5% = well-controlled diabetes = safe for routine surgery',
            'Haemophilia A = Factor VIII deficiency; Haemophilia B = Factor IX deficiency',
          ],
          mnemonics: [
            '"ABCDE" of pre-op medical assessment: A-llergy/Anaesthesia, B-leeding, C-ardiovascular, D-iabetes/Drugs, E-ndocrine/other',
            '"DON\'T STOP warfarin or aspirin" — the key message for anticoagulated patients in dentistry',
          ],
          clinicalRelevance: 'Managing medically compromised patients is essential for safe dental practice. The key principle is risk assessment and modification of technique, not blanket refusal of treatment. Liaison with the patient\'s physician is essential for complex cases.',
          vivaQuestions: [
            { q: 'Can you extract a tooth in a patient taking warfarin? What is your approach?', a: 'Yes, in most cases. Do NOT routinely stop warfarin. Check the INR within 24–72 hours before surgery. If INR is ≤3.5, proceed with extraction using local haemostatic measures: socket packing with oxidised cellulose (Surgicel) or haemostatic gauze, interrupted sutures, tranexamic acid 5% mouthwash post-operatively, avoid NSAIDs. If INR >3.5, refer to prescribing physician to review anticoagulation before proceeding.' },
            { q: 'How would you manage a diabetic patient for tooth extraction?', a: 'Assess control: HbA1c and fasting blood glucose. Schedule morning appointments after breakfast and usual insulin dose. Well-controlled diabetes (HbA1c <7.5%): routine extraction with standard care. Poorly controlled: prophylactic antibiotics, close monitoring, physician consultation for major surgery. Post-op: monitor healing closely (impaired in diabetes). Always have glucose available for hypoglycaemia.' },
            { q: 'What is the maximum dose of epinephrine recommended in a cardiac patient?', a: 'For cardiovascular disease patients, the maximum recommended dose is 40 µg epinephrine per appointment — equivalent to approximately 2 cartridges of 1:100,000 epinephrine concentration (each 2.2 mL cartridge contains ~22 µg). Avoid 1:50,000 concentration and epinephrine-impregnated gingival retraction cord.' },
          ],
          relatedTopics: ['os-la-pharmacology', 'os-extraction-complications'],
          preTestQuestions: [
            { id: 'os-mc-pre1', question: 'For a patient on warfarin with an INR of 3.2 requiring simple tooth extraction, the correct management is:', options: ['Stop warfarin 3 days before extraction', 'Proceed with extraction, use local haemostatic measures', 'Refuse treatment until INR is <2.0', 'Give vitamin K to reverse anticoagulation'], correctIndex: 1, explanation: 'For simple dental extractions, if INR ≤3.5, proceed without stopping warfarin. Use local haemostatic measures: oxidised cellulose socket packing, sutures, tranexamic acid mouthwash. Stopping warfarin risks stroke/thromboembolism — the bleeding risk from extraction is much less than this.' },
            { id: 'os-mc-pre2', question: 'For a patient who suffered a myocardial infarction 3 months ago, elective dental surgery should be:', options: ['Performed immediately with epinephrine-free LA', 'Deferred until at least 6 months post-MI', 'Performed after taking aspirin prophylaxis', 'Performed only under general anaesthesia'], correctIndex: 1, explanation: 'Elective oral surgery should be deferred for at least 6 months after a myocardial infarction. The risk of re-infarction and cardiac complications is highest in the first 6 months. Emergency treatment required before 6 months must be performed in a hospital setting.' },
            { id: 'os-mc-pre3', question: 'The maximum amount of epinephrine recommended per appointment for a cardiac patient is:', options: ['10 µg (0.5 carpule 1:100,000)', '40 µg (2 carpules of 1:100,000)', '100 µg', '0 µg (epinephrine contraindicated)'], correctIndex: 1, explanation: 'The recommended maximum is 40 µg epinephrine (approximately 2 carpules of 1:100,000) per appointment for cardiac patients. This is based on the endogenous catecholamine response to pain being worse than this dose of exogenous epinephrine — adequate analgesia actually reduces cardiac risk.' },
          ],
          postTestQuestions: [
            { id: 'os-mc-post1', question: 'Which bleeding time test is specifically used to assess platelet function?', options: ['Prothrombin time (PT/INR)', 'Activated partial thromboplastin time (aPTT)', 'Ivy bleeding time (BT)', 'Thrombin time'], correctIndex: 2, explanation: 'Ivy bleeding time (BT) measures primary haemostasis and platelet function (platelet count, platelet aggregation, vascular response). PT/INR tests the extrinsic pathway (warfarin effect); aPTT tests the intrinsic pathway (heparin effect, haemophilia).' },
            { id: 'os-mc-post2', question: 'Haemophilia B is caused by deficiency of:', options: ['Factor VIII', 'Factor IX', 'Von Willebrand factor', 'Factor XI'], correctIndex: 1, explanation: 'Haemophilia B (Christmas disease) is caused by deficiency of Factor IX. Haemophilia A is Factor VIII deficiency. Both are X-linked recessive conditions.' },
            { id: 'os-mc-post3', question: 'A well-controlled diabetic patient for routine extraction is identified by HbA1c:', options: ['>10%', '>8%', '<7.5%', '<5%'], correctIndex: 2, explanation: 'HbA1c <7.5% is considered well-controlled diabetes for dental surgical purposes. These patients can undergo routine extractions with standard care. HbA1c >8–9% indicates poorly controlled diabetes with increased infection, healing, and metabolic risks.' },
            { id: 'os-mc-post4', question: 'The drug of choice for immediate management of a hypoglycaemic dental patient who is conscious is:', options: ['Glucagon IM injection', 'IV dextrose 50%', 'Glucose drink/sugar tablets orally', 'Epinephrine SC'], correctIndex: 2, explanation: 'For a conscious, able-to-swallow patient with hypoglycaemia, oral glucose (sugary drink, glucose tablets, juice) is the first-line treatment — fastest and safest in a conscious patient. If unconscious: glucagon IM or IV dextrose by medical personnel.' },
            { id: 'os-mc-post5', question: 'Regarding bisphosphonate therapy and dental extractions, which statement is TRUE?', options: ['Always stop oral bisphosphonates 3 months before extraction', 'IV bisphosphonates carry a much higher MRONJ risk than oral bisphosphonates', 'Bisphosphonate patients cannot have any extractions', 'MRONJ risk is unrelated to dose or duration of bisphosphonate therapy'], correctIndex: 1, explanation: 'IV bisphosphonates (used for bone metastases in cancer patients) carry a substantially higher risk of MRONJ (up to 1–10%) compared to oral bisphosphonates for osteoporosis (<1%). Risk increases with duration and cumulative dose. IV bisphosphonate patients require specialist input before extractions.' },
          ],
          flashcards: [
            { front: 'INR threshold for dental extraction on warfarin', back: '≤3.5 — proceed with LOCAL haemostasis; do NOT stop warfarin' },
            { front: 'Post-MI elective surgery waiting period', back: '6 months minimum' },
            { front: 'Max epinephrine per appointment in cardiac patient', back: '40 µg = 2 carpules of 1:100,000' },
            { front: 'Haemophilia A vs B', back: 'A = Factor VIII deficiency; B (Christmas) = Factor IX deficiency' },
            { front: 'IV bisphosphonates dental risk', back: 'High MRONJ risk — specialist input required before extractions' },
          ],
        },
      ],
    },

    // ============================================================
    // UNIT 10 — ORAL CANCER
    // ============================================================
    {
      id: 'os-u10',
      title: 'Oral Cancer & Premalignant Lesions',
      topics: [
        {
          slug: 'os-oral-cancer',
          title: 'Oral Cancer — Diagnosis and Management',
          shortDescription: 'Epidemiology, risk factors, TNM staging, clinical features, biopsy technique, and management of oral squamous cell carcinoma.',
          difficulty: 'hard',
          estimatedMinutes: 30,
          yearTag: 'FinalBDS',
          highYield: true,
          learningObjectives: [
            'State the epidemiology and risk factors for oral squamous cell carcinoma (OSCC)',
            'Describe the clinical features and common sites of OSCC',
            'Explain TNM staging and its clinical relevance',
            'Outline the multidisciplinary management of oral cancer',
          ],
          notes: `<h2>Oral Cancer</h2>
<h3>Epidemiology</h3>
<p>Oral cancer is the 6th most common cancer worldwide. In India, it is the most common cancer in males. Oral cavity SCC (OSCC) accounts for >90% of oral cancers.</p>
<h3>Risk Factors</h3>
<ul>
<li><strong>Tobacco</strong>: Smoking (cigarettes, bidis) and smokeless (betel nut with tobacco, gutka, khaini) — most important risk factor</li>
<li><strong>Alcohol</strong>: Synergistic effect with tobacco</li>
<li><strong>Betel quid</strong> (pan with areca nut): Associated with oral submucous fibrosis (OSF) → premalignant</li>
<li><strong>HPV 16 and 18</strong>: Oropharyngeal cancer (tonsil, base of tongue)</li>
<li><strong>Chronic irritation</strong>: Ill-fitting dentures, sharp teeth</li>
<li><strong>Iron deficiency</strong>: Plummer-Vinson syndrome (sideropenic dysphagia) — predisposes to oral and oesophageal cancer</li>
<li><strong>Immunosuppression</strong>: HIV, organ transplant</li>
<li><strong>Radiation</strong>: Prior head and neck radiation</li>
</ul>
<h3>Common Sites</h3>
<p>Lateral border of tongue > floor of mouth > lower lip > alveolus. ("Lucky lateral tongue floor")</p>
<h3>Clinical Features</h3>
<ul>
<li><strong>Early</strong>: White patch (leukoplakia), red patch (erythroplakia — more sinister), mixed red-white patch, ulcer that fails to heal >3 weeks</li>
<li><strong>Advanced</strong>: Indurated (firm, raised, rolled) edges ulcer, fixation to underlying structures, lymphadenopathy, dysphagia, trismus, nerve involvement (paraesthesia)</li>
</ul>
<p><strong>Erythroplakia</strong> carries the highest risk of malignancy (>50%); more dangerous than leukoplakia.</p>
<h3>Diagnosis</h3>
<p><strong>Biopsy</strong>: Mandatory for all suspicious lesions. Incisional biopsy (wedge biopsy) from active advancing edge, not necrotic centre. Must include both normal and abnormal tissue. Never perform FNAC as first step for intraoral lesions (risk of seeding).</p>
<h3>TNM Staging (AJCC 8th ed)</h3>
<p><strong>T (Tumour)</strong>: T1 (≤2 cm), T2 (2–4 cm), T3 (>4 cm), T4a/b (invades adjacent structures). DOI (depth of invasion) is now included in T staging.</p>
<p><strong>N (Nodes)</strong>: N0 (no nodes), N1 (single ipsilateral ≤3 cm), N2 (single ipsilateral 3–6 cm or multiple), N3 (>6 cm or extranodal extension).</p>
<p><strong>M (Metastasis)</strong>: M0 (none), M1 (distant).</p>
<h3>Management</h3>
<p><strong>Multidisciplinary team</strong>: OMFS, oncologist, radiation oncologist, prosthodontist, physiotherapist, nutritionist.</p>
<ul>
<li><strong>Surgery</strong>: Wide local excision with 1–1.5 cm clear margins + neck dissection (for nodes or clinically N0 T2+)</li>
<li><strong>Radiotherapy</strong>: Post-operative if margins are close; primary for unresectable; palliative</li>
<li><strong>Chemotherapy</strong>: Cisplatin + 5-FU with concurrent radiation for advanced disease</li>
</ul>
<h3>Premalignant Lesions</h3>
<ul>
<li><strong>Leukoplakia</strong>: White patch that cannot be scraped off and not attributable to another condition. 3–17% malignant transformation. Verrucous leukoplakia — higher risk.</li>
<li><strong>Erythroplakia</strong>: Red velvety patch; >50% show dysplasia/CIS/invasive carcinoma at biopsy.</li>
<li><strong>Oral Submucous Fibrosis (OSF)</strong>: From areca nut; restricted mouth opening; 7–13% malignant transformation. Management: stop habit, intralesional steroids, physiotherapy, surgery.</li>
<li><strong>Actinic Cheilitis</strong>: Solar radiation damage to lower lip vermilion; premalignant.</li>
</ul>`,
          keyPoints: [
            'OSCC is most common cancer in Indian males; lateral tongue = most common site',
            'Erythroplakia > leukoplakia in malignant potential (>50% vs 3–17%)',
            'Tobacco + alcohol = synergistic risk; betel nut + areca → OSF → malignancy',
            'Biopsy: incisional, from advancing edge, NOT necrotic centre',
            'T staging now includes DOI (depth of invasion) per AJCC 8th edition',
            'Wide local excision + neck dissection = primary treatment; free margins >1 cm essential',
          ],
          mnemonics: [
            '"Lateral Floor Lower Lip" — common sites of oral cancer in frequency order',
            '"ERYTHRO is EVIL" — Erythroplakia has higher malignant transformation than leukoplakia',
            '"TOBACCO + ALCOHOL = TROUBLE" — synergistic risk ×15 compared to either alone',
          ],
          clinicalRelevance: 'Early detection of oral cancer by routine examination is a core dental duty. Any ulcer not healing in 3 weeks must be biopsied. Late diagnosis dramatically worsens prognosis (5-year survival: Stage I ~80–90%, Stage IV ~20–30%).',
          vivaQuestions: [
            { q: 'What is the most common site of oral squamous cell carcinoma in India?', a: 'In India, the most common site is the buccal mucosa (due to tobacco quid habit placed in the cheek). However, globally and in the West, the lateral border of the tongue and floor of mouth are most common. Buccal mucosa carcinoma is particularly common in India due to widespread smokeless tobacco and betel quid use.' },
            { q: 'Compare leukoplakia and erythroplakia in terms of malignant potential.', a: 'Leukoplakia: white patch, malignant transformation rate 3–17% (higher in non-homogeneous/verrucous types, floor of mouth, ventral tongue). Erythroplakia: red velvety patch, much higher risk — >50% show severe dysplasia, carcinoma in situ, or invasive carcinoma at biopsy. Erythroplakia is therefore considered more dangerous despite being less common.' },
            { q: 'How should a biopsy be taken from a suspected oral carcinoma?', a: 'Incisional (wedge) biopsy is performed. The biopsy should be taken from the most suspicious area at the active advancing edge of the lesion, avoiding the necrotic/sloughed centre. The sample must include both abnormal tissue and a margin of adjacent normal tissue for comparison. Local anaesthesia without vasoconstrictors (or with minimal epinephrine) is used. Never use punch biopsy alone, and FNAC is not the initial approach for intraoral squamous lesions.' },
          ],
          relatedTopics: ['os-jaw-tumours', 'os-jaw-cysts'],
          preTestQuestions: [
            { id: 'os-oc-pre1', question: 'The most common type of oral cancer is:', options: ['Adenocarcinoma', 'Mucoepidermoid carcinoma', 'Basal cell carcinoma', 'Squamous cell carcinoma (SCC)'], correctIndex: 3, explanation: 'Squamous cell carcinoma (SCC) accounts for >90% of all oral cancers. It arises from the squamous epithelium lining the oral cavity.' },
            { id: 'os-oc-pre2', question: 'Which premalignant lesion has the HIGHEST risk of malignant transformation?', options: ['Leukoplakia', 'Erythroplakia', 'Oral submucous fibrosis', 'Actinic cheilitis'], correctIndex: 1, explanation: 'Erythroplakia has the highest malignant transformation rate (>50% show dysplasia, CIS, or invasive carcinoma at biopsy) compared to other premalignant conditions. It must be biopsied urgently.' },
            { id: 'os-oc-pre3', question: 'The correct site for incisional biopsy of a suspected oral carcinoma is:', options: ['The necrotic centre of the lesion', 'The advancing edge of the lesion (margin between lesion and normal tissue)', 'The most painful area', 'Random area within the lesion'], correctIndex: 1, explanation: 'Biopsy should be taken from the advancing (active) edge of the lesion, including both abnormal tissue and a margin of normal tissue. The necrotic centre has destroyed/non-viable cells that give poor histological information.' },
          ],
          postTestQuestions: [
            { id: 'os-oc-post1', question: 'In the AJCC 8th edition, which new factor was added to T staging of oral cavity cancer?', options: ['Perineural invasion', 'Lymphovascular invasion', 'Depth of invasion (DOI)', 'Bone erosion'], correctIndex: 2, explanation: 'The AJCC 8th edition (2017) added depth of invasion (DOI) to the T-staging criteria for oral cavity cancers. DOI >10 mm upstages T1 to T2 (or T2 to T3), as deeper invasion correlates with increased nodal metastasis risk and worse prognosis.' },
            { id: 'os-oc-post2', question: 'Oral submucous fibrosis is strongly associated with:', options: ['Smoking cigarettes', 'Consumption of betel nut (areca nut)', 'HPV infection', 'Iron deficiency'], correctIndex: 1, explanation: 'Oral submucous fibrosis (OSF) is caused by habitual chewing of areca nut (betel nut), regardless of whether tobacco is added. Arecoline in areca nut stimulates fibroblast proliferation and collagen production, causing progressive submucosal fibrosis.' },
            { id: 'os-oc-post3', question: 'Plummer-Vinson syndrome, which predisposes to oral cancer, is characterised by:', options: ['Hypercalcaemia, renal stones, bone pain', 'Iron deficiency anaemia, dysphagia, post-cricoid web', 'Jaundice, hepatosplenomegaly, portal hypertension', 'Dry mouth, dry eyes, arthritis'], correctIndex: 1, explanation: 'Plummer-Vinson syndrome (Patterson-Brown-Kelly): iron deficiency anaemia + dysphagia + post-cricoid web. It predisposes to oral, pharyngeal, and oesophageal squamous cell carcinoma. More common in women.' },
            { id: 'os-oc-post4', question: 'The 5-year survival rate for Stage I oral cancer is approximately:', options: ['20–30%', '40–50%', '60–70%', '80–90%'], correctIndex: 3, explanation: 'Stage I oral cancer (T1N0M0) has an 80–90% 5-year survival rate when treated appropriately. This underscores the critical importance of early detection through routine oral examination. Late-stage (IV) disease has only ~20–30% 5-year survival.' },
            { id: 'os-oc-post5', question: 'The standard surgical treatment of N0 neck in T2 oral squamous cell carcinoma includes:', options: ['Observation only', 'Elective neck dissection (END)', 'Chemotherapy', 'Radiotherapy only to the neck'], correctIndex: 1, explanation: 'For T2 (and T1 with DOI >4 mm) oral SCC with a clinically N0 neck, elective neck dissection (END) or sentinel node biopsy is recommended. The occult nodal metastasis rate in T2 SCC is 20–30% — too high to observe safely. END provides staging information and prevents nodal relapse.' },
          ],
          flashcards: [
            { front: 'Most common oral cancer type', back: 'Squamous cell carcinoma (SCC) — >90%' },
            { front: 'Most common site (India vs global)', back: 'India: buccal mucosa; Global: lateral tongue/floor of mouth' },
            { front: 'Erythroplakia malignant transformation', back: '>50% — highest among premalignant lesions' },
            { front: 'Oral submucous fibrosis cause', back: 'Areca nut (betel nut) chewing; malignant transformation 7–13%' },
            { front: 'Biopsy site for oral cancer', back: 'Advancing edge of lesion — NOT the necrotic centre' },
          ],
        },
      ],
    },
  ],
};
