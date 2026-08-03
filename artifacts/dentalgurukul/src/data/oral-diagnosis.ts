import { Subject } from "./subjects";

export const oralDiagnosisSubject: Subject = {
  slug: "oral-diagnosis",
  title: "Oral Medicine & Diagnosis",
  units: [
    {
      id: "odx-u1",
      title: "Oral Mucosal Diseases",
      topics: [
        {
          slug: "oral-mucosal-lesions",
          title: "Oral Mucosal Lesions: White & Red Lesions",
          shortDescription: "Clinical features, diagnosis and management of white and red lesions of the oral mucosa",
          difficulty: "medium",
          estimatedMinutes: 55,
          yearTag: "BDS3",
          highYield: true,
          learningObjectives: [
            "Classify white lesions of the oral mucosa",
            "Describe clinical features of leukoplakia and erythroplakia",
            "Diagnose OSMF: clinical stages and management",
            "Understand lichen planus: types and malignant potential",
            "Identify candidiasis types and management"
          ],
          notes: `<h2>White Lesions of the Oral Mucosa</h2>
<h3>Classification of White Lesions</h3>
<ul>
  <li>Removable (pseudomembranous) vs Non-removable</li>
  <li>Reactive: frictional keratosis, chemical burns, nicotinic stomatitis</li>
  <li>Infective: pseudomembranous candidiasis, hairy leukoplakia (EBV)</li>
  <li>Potentially malignant: leukoplakia, OSMF, lichen planus (erosive)</li>
  <li>Non-pre-malignant: white sponge naevus, leukoedema</li>
</ul>
<h3>Leukoplakia</h3>
<p><strong>Definition (WHO 2005)</strong>: A white plaque of questionable risk, having excluded (other) known diseases or disorders that carry no increased risk for cancer.</p>
<ul>
  <li>Most common potentially malignant disorder (PMD)</li>
  <li>Prevalence 1–2% worldwide</li>
  <li>Most common site: buccal mucosa and commissures (India); floor of mouth and tongue (higher risk sites)</li>
  <li>Types: homogeneous (flat, uniform white — lower risk) and non-homogeneous (speckled/erythroleukoplakia, verrucous, nodular — higher risk)</li>
  <li>Malignant transformation: 0.13–17.5% (overall ~5%); speckled leukoplakia highest</li>
</ul>
<h4>Diagnosis of Leukoplakia</h4>
<ol>
  <li>Rule out removable white lesions (candidiasis, coated tongue)</li>
  <li>Rule out known causes (tobacco use, chronic trauma) — provisional leukoplakia</li>
  <li>Remove cause for 4–6 weeks → if persists → biopsy</li>
  <li>Definitive diagnosis = histopathology</li>
</ol>
<h4>Toluidine Blue (Tolonium Chloride) Staining</h4>
<p>1% toluidine blue applied to lesion. Positive (blue staining) = areas of dysplasia/malignancy (DNA uptake). Not 100% specific — can have false positives.</p>
<h3>Erythroplakia</h3>
<p>Red velvety patch on oral mucosa; cannot be attributed to other diagnoses. Floor of mouth, ventral tongue, soft palate. >50% malignant potential at diagnosis — often in situ or invasive carcinoma. Biopsy mandatory.</p>
<h3>Oral Submucous Fibrosis (OSMF)</h3>
<p><strong>Cause</strong>: Areca nut (arecoline → ↑ collagen synthesis, ↓ collagenase). Also: capsaicin, nutritional deficiency (iron, B12).</p>
<ul>
  <li>Features: burning sensation, blanching, leathery mucosa, progressive trismus (interincisal distance reduction), vesicles, fibrous bands palpable in cheeks</li>
  <li>Malignant transformation: 7.6%</li>
</ul>
<h4>Staging (Khanna & Andrade)</h4>
<ul>
  <li>Stage I: stomatitis (burning, blisters)</li>
  <li>Stage II: fibrosis; IID ≥35 mm (IIA), 26–35 mm (IIB), <25 mm (IIC)</li>
  <li>Stage III: very advanced; IID <15 mm; severe dysphagia</li>
</ul>
<h3>Oral Lichen Planus (OLP)</h3>
<p>Chronic immunological mucocutaneous disease; T-cell mediated (CD8+ cytotoxic) basal cell destruction.</p>
<ul>
  <li>Prevalence ~1–2% of population; middle-aged women</li>
  <li>Types (Andreasen): reticular (most common), erosive, atrophic, papular, plaque-like, bullous</li>
  <li>Wickham's striae: white lacy/reticular pattern</li>
  <li>Most common site: buccal mucosa (bilateral), tongue, gingiva</li>
  <li>Malignant transformation: 0.4–5% (controversial; mainly erosive type)</li>
  <li>Skin: Koebner phenomenon, flexor surfaces, purple papules; 4 P's: Purple, Pruritic, Polygonal, Papules</li>
</ul>
<h4>Histopathology of OLP</h4>
<ul>
  <li>Dense band-like lymphocytic infiltrate at epithelial-connective tissue interface</li>
  <li>Vacuolar (liquefaction) degeneration of basal cells</li>
  <li>Civatte (colloid/hyaline) bodies — degenerate basal keratinocytes</li>
  <li>Max Joseph spaces — subepithelial cleft formation</li>
  <li>Saw-tooth rete ridges</li>
</ul>
<h3>Oral Candidiasis</h3>
<p>Candida albicans is a commensal; becomes pathogenic with predisposing factors: antibiotics, steroids, immunosuppression, xerostomia, diabetes, HIV.</p>
<ul>
  <li><strong>Pseudomembranous (thrush)</strong>: creamy white curdy plaques removable by scraping; reveals erythematous base</li>
  <li><strong>Erythematous (atrophic)</strong>: red patches; includes acute atrophic (antibiotic sore mouth) and chronic atrophic (denture stomatitis)</li>
  <li><strong>Chronic hyperplastic (candidal leukoplakia)</strong>: white patch not removable; biopsy needed; pre-malignant potential</li>
  <li><strong>Angular cheilitis</strong>: Candida ± Staphylococcus at commissures; predisposed by loss of vertical dimension</li>
</ul>
<h4>Diagnosis</h4>
<ul>
  <li>Smear: PAS stain shows hyphae and pseudohyphae</li>
  <li>Culture: Sabouraud dextrose agar (cream colonies)</li>
</ul>
<h4>Treatment</h4>
<ul>
  <li>Topical: nystatin, clotrimazole</li>
  <li>Systemic: fluconazole (azole antifungal)</li>
</ul>`,
          keyPoints: [
            "Leukoplakia: most common PMD; speckled type has highest malignant potential",
            "Erythroplakia: >50% malignant potential at diagnosis — biopsy immediately",
            "OSMF: caused by areca nut; 7.6% malignant transformation; trismus",
            "OLP: reticular type most common; erosive has highest malignant potential",
            "OLP histology: band-like lymphocytic infiltrate + vacuolar degeneration of basal layer + Civatte bodies",
            "Pseudomembranous candidiasis: white plaques removable by scraping (unlike leukoplakia)"
          ],
          mnemonics: [
            "OLP 4 P's for skin: Purple, Pruritic, Polygonal, Papules",
            "OLP histology: VALVE — Vacuolar degeneration, Atrophy, Lymphocytic band, Vacuolation/Civatte bodies, Rete ridges (saw-tooth)",
            "OSMF = Often Scary Malignant Fibrosis from areca nut"
          ],
          clinicalRelevance: "These lesions are commonly encountered in dental practice, especially in India. Recognising erythroplakia and high-risk leukoplakia for urgent biopsy referral is a core competency. OSMF management requires both medical (intralesional steroids, hyaluronidase) and surgical approaches for advanced cases. OLP management uses topical corticosteroids.",
          vivaQuestions: [
            { q: "Define leukoplakia. What is its most dangerous clinical variant?", a: "Leukoplakia is a white plaque of questionable risk on the oral mucosa, after exclusion of other known diseases. Speckled (erythroleukoplakia) is the most dangerous variant, with the highest rate of malignant transformation." },
            { q: "What are the histopathological features of oral lichen planus?", a: "Dense band-like lymphocytic infiltrate at the epithelial-connective tissue junction, vacuolar (liquefaction) degeneration of basal cells, Civatte bodies (apoptotic basal keratinocytes), Max Joseph spaces (subepithelial clefts), and saw-tooth rete ridges." },
            { q: "How does pseudomembranous candidiasis differ from leukoplakia?", a: "Pseudomembranous candidiasis (thrush) produces creamy-white curdy plaques that can be wiped off with a gauze, revealing a red erythematous base. Leukoplakia is a non-removable white patch that cannot be scraped off." },
            { q: "What is the cause and malignant potential of OSMF?", a: "OSMF is caused by areca nut (arecoline stimulates fibroblasts to overproduce collagen and inhibits collagenase). Malignant transformation rate is approximately 7.6%." }
          ],
          relatedTopics: ["oral-squamous-cell-carcinoma", "oral-ulcers"],
          preTestQuestions: [
            {
              id: "odx-oml-pre1",
              question: "Which white lesion of the oral mucosa is removable by scraping?",
              options: ["Leukoplakia", "Lichen planus", "Pseudomembranous candidiasis", "White sponge naevus"],
              correctIndex: 2,
              explanation: "Pseudomembranous candidiasis (thrush) plaques can be wiped off with a gauze; leukoplakia and lichen planus cannot be removed."
            }
          ],
          postTestQuestions: [
            {
              id: "odx-oml-post1",
              question: "Civatte bodies in oral lichen planus represent:",
              options: ["Neutrophilic microabscesses", "Apoptotic/degenerate basal keratinocytes", "Dyskeratotic cells in upper epithelium", "Melanin granules"],
              correctIndex: 1,
              explanation: "Civatte (colloid/hyaline) bodies are degenerate keratinocytes that have undergone apoptosis at the basal layer, a hallmark of OLP."
            },
            {
              id: "odx-oml-post2",
              question: "Oral submucous fibrosis is caused by:",
              options: ["Alcohol", "Tobacco smoking", "Areca nut", "Candida"],
              correctIndex: 2,
              explanation: "OSMF is caused by areca nut (betel nut); arecoline stimulates fibroblasts to increase collagen production and inhibits collagenase activity."
            }
          ],
          flashcards: [
            { front: "Most common potentially malignant oral disorder?", back: "Leukoplakia" },
            { front: "White lesion removable by scraping?", back: "Pseudomembranous candidiasis (thrush)" },
            { front: "OSMF causative agent?", back: "Areca nut (arecoline)" },
            { front: "OLP histology hallmark?", back: "Band-like lymphocytic infiltrate at epithelium-CT junction + vacuolar basal degeneration + Civatte bodies" },
            { front: "Erythroplakia malignant potential?", back: ">50% — biopsy immediately" }
          ]
        },
        {
          slug: "oral-ulcers",
          title: "Oral Ulcers: Aphthous & Vesiculobullous Diseases",
          shortDescription: "Recurrent aphthous stomatitis, pemphigus, pemphigoid, and other vesiculobullous conditions",
          difficulty: "medium",
          estimatedMinutes: 50,
          yearTag: "BDS3",
          highYield: true,
          learningObjectives: [
            "Classify and describe recurrent aphthous stomatitis (RAS)",
            "Differentiate pemphigus vulgaris from mucous membrane pemphigoid",
            "Describe herpes simplex oral manifestations",
            "Understand erythema multiforme and Stevens-Johnson syndrome",
            "Know Nikolsky sign and its significance"
          ],
          notes: `<h2>Oral Ulcers</h2>
<h3>Recurrent Aphthous Stomatitis (RAS)</h3>
<p>Most common cause of recurrent oral ulcers. Aetiology uncertain: immune-mediated (T-cell), iron/B12/folate deficiency, stress, trauma, SLS in toothpaste, Behçet's syndrome.</p>
<table border="1" cellpadding="4">
  <tr><th>Type</th><th>Minor (MiRAS)</th><th>Major (MaRAS)</th><th>Herpetiform</th></tr>
  <tr><td>Frequency</td><td>80%</td><td>10%</td><td>10%</td></tr>
  <tr><td>Size</td><td><10 mm</td><td>>10 mm (up to 3 cm)</td><td>1–2 mm (multiple)</td></tr>
  <tr><td>Number</td><td>1–5</td><td>1–3</td><td>10–100 (cluster)</td></tr>
  <tr><td>Duration</td><td>7–14 days</td><td>6 weeks; may scar</td><td>7–14 days</td></tr>
  <tr><td>Site</td><td>Non-keratinised mucosa</td><td>Any site including palate, tonsils</td><td>Non-keratinised mucosa</td></tr>
</table>
<h3>Vesiculobullous Diseases</h3>
<h4>Pemphigus Vulgaris</h4>
<ul>
  <li>Autoimmune; IgG antibodies against desmoglein 3 (DSG3, desmosome component)</li>
  <li>Intraepithelial (suprabasal) split → fragile blisters that rupture easily</li>
  <li>Oral lesions in 50–70% as first sign; skin blisters in axilla, groin</li>
  <li><strong>Nikolsky sign positive</strong>: lateral pressure causes blister/epithelial sloughing</li>
  <li>Histology: acantholysis (loss of intercellular adhesion) → Tzanck cells (round acantholytic cells)</li>
  <li>Direct immunofluorescence: IgG in intercellular spaces (fish-net/chicken-wire pattern)</li>
  <li>Treatment: systemic corticosteroids ± immunosuppressants</li>
</ul>
<h4>Mucous Membrane Pemphigoid (Cicatricial Pemphigoid)</h4>
<ul>
  <li>Autoimmune; IgG/IgA against BP180, BP230 (basement membrane zone antigens)</li>
  <li>Subepithelial split → thicker, more intact blisters</li>
  <li>Predominantly affects mucous membranes (oral, conjunctival, genital); skin involvement minimal</li>
  <li>Oral: desquamative gingivitis (diffuse erythema of gingiva), buccal and palatal blisters</li>
  <li>Ocular involvement → symblepharon → blindness if untreated</li>
  <li>Nikolsky sign positive (less consistently than pemphigus)</li>
  <li>Direct immunofluorescence: IgG linear band at basement membrane zone</li>
  <li>Histology: subepithelial cleft; intact epithelium above</li>
</ul>
<h4>Comparison: Pemphigus vs Pemphigoid</h4>
<table border="1" cellpadding="4">
  <tr><th>Feature</th><th>Pemphigus Vulgaris</th><th>Mucous Membrane Pemphigoid</th></tr>
  <tr><td>Split level</td><td>Intraepithelial (suprabasal)</td><td>Subepithelial (basement membrane)</td></tr>
  <tr><td>Antigen</td><td>Desmoglein 3 (DSG3)</td><td>BP180, BP230</td></tr>
  <tr><td>Blister fragility</td><td>Very fragile — rupture easily</td><td>More intact</td></tr>
  <tr><td>Scarring</td><td>No scarring</td><td>Scarring (cicatricial)</td></tr>
  <tr><td>DIF pattern</td><td>Intercellular (fish-net)</td><td>Linear BMZ band</td></tr>
  <tr><td>Acantholysis</td><td>Present (Tzanck cells)</td><td>Absent</td></tr>
</table>
<h3>Herpes Simplex (HSV-1)</h3>
<ul>
  <li><strong>Primary herpetic gingivostomatitis</strong>: children 6 months–5 years; prodrome (fever, malaise) → multiple small vesicles on any oral mucosa → painful ulcers + acute marginal gingivitis; self-limiting 10–14 days</li>
  <li><strong>Recurrent herpes labialis (cold sore)</strong>: reactivation at same site (lip vermilion/perioral); triggered by sunlight, stress, immunosuppression; prodromal tingling → vesicles → crust</li>
  <li>Treatment: topical/systemic acyclovir</li>
</ul>
<h3>Erythema Multiforme (EM)</h3>
<ul>
  <li>Hypersensitivity reaction: most commonly triggered by HSV (EM minor) or drugs (EM major/SJS)</li>
  <li>Target (iris) lesions on skin</li>
  <li>Oral: diffuse swollen haemorrhagic lips with crusting (pathognomonic), widespread ulceration</li>
  <li>Stevens-Johnson Syndrome (SJS): severe form; mucocutaneous; drug-induced</li>
  <li>Toxic Epidermal Necrolysis (TEN): most severe; >30% body surface area detachment</li>
</ul>`,
          keyPoints: [
            "Minor aphthous ulcers: most common (80%), <10 mm, non-keratinised mucosa, heals 7–14 days without scarring",
            "Major aphthous: >10 mm, heals in 6 weeks, may scar",
            "Pemphigus: suprabasal split, DSG3 antibody, fish-net DIF, Tzanck cells",
            "MMP: subepithelial split, BMZ antibody, linear DIF, scarring, desquamative gingivitis",
            "Nikolsky sign positive in pemphigus (strongly) and MMP",
            "Primary herpetic gingivostomatitis: children; HSV-1; acute marginal gingivitis + vesicles on any oral surface"
          ],
          mnemonics: [
            "Pemphigus = Pit (intraePIThelial) = fragile; Pemphigoid = Protected (subepithelial) = intact blisters",
            "DSG3 = DeSmoGlein 3 for pemphigus",
            "EM = Erythema Multiforme: target lesions + haemorrhagic lips"
          ],
          clinicalRelevance: "RAS is the most common oral ulcerative condition encountered in practice. Differentiating pemphigus from MMP is crucial as both require systemic immunosuppressive therapy but with different urgency (pemphigus is more dangerous, can be fatal). Desquamative gingivitis should prompt biopsy with DIF to identify MMP or pemphigus.",
          vivaQuestions: [
            { q: "What is Nikolsky sign and in which conditions is it positive?", a: "Nikolsky sign: lateral pressure on apparently normal mucosa/skin adjacent to a blister causes epithelial sloughing due to poor intercellular adhesion. Positive in pemphigus vulgaris (strongly positive), mucous membrane pemphigoid, and Stevens-Johnson syndrome." },
            { q: "Differentiate pemphigus vulgaris from mucous membrane pemphigoid.", a: "Pemphigus: suprabasal split, DSG3 autoantibody, fragile blisters, acantholysis, Tzanck cells, DIF shows fish-net IgG intercellular pattern, no scarring. MMP: subepithelial split, BP180/BP230 autoantibody, intact blisters, DIF shows linear BMZ band, causes scarring (ocular → blindness)." },
            { q: "What are the three types of recurrent aphthous stomatitis?", a: "Minor (MiRAS): 80%, <10 mm, 1–5 ulcers, heals 7–14 days, non-keratinised mucosa. Major (MaRAS): 10%, >10 mm, heals 6 weeks with scarring. Herpetiform: 10%, clusters of 10–100 tiny (1–2 mm) ulcers." },
            { q: "Describe primary herpetic gingivostomatitis.", a: "First infection with HSV-1, typically in children 6 months–5 years. Features: fever, irritability, malaise (prodrome), followed by widespread oral vesicles that rupture into painful ulcers involving any oral mucosal surface, and acute marginal gingivitis. Self-limiting in 10–14 days; systemic acyclovir if severe." }
          ],
          relatedTopics: ["oral-mucosal-lesions", "oral-squamous-cell-carcinoma"],
          preTestQuestions: [
            {
              id: "odx-ulc-pre1",
              question: "In pemphigus vulgaris, the split occurs:",
              options: ["Below the basement membrane", "Suprabasal (intraepithelial)", "In the granular layer", "In the stratum corneum"],
              correctIndex: 1,
              explanation: "In pemphigus vulgaris, IgG antibodies against desmoglein-3 cause acantholysis and suprabasal intraepithelial splitting, producing fragile blisters."
            }
          ],
          postTestQuestions: [
            {
              id: "odx-ulc-post1",
              question: "Direct immunofluorescence in mucous membrane pemphigoid shows:",
              options: ["Intercellular fish-net IgG", "Linear IgG/IgA at basement membrane zone", "Granular IgA at dermal papillae", "No fluorescence"],
              correctIndex: 1,
              explanation: "MMP shows linear deposition of IgG (and/or IgA, complement) at the basement membrane zone on DIF, corresponding to autoantibodies against BP180 and BP230."
            },
            {
              id: "odx-ulc-post2",
              question: "The most common trigger for recurrent herpes labialis is:",
              options: ["Candida infection", "Ultraviolet light (sunlight)", "Areca nut use", "Vitamin C deficiency"],
              correctIndex: 1,
              explanation: "UV radiation from sunlight is the most common trigger for recurrent herpes labialis (cold sores) by reactivating latent HSV-1 in the trigeminal ganglion."
            }
          ],
          flashcards: [
            { front: "Pemphigus vulgaris autoantigen?", back: "Desmoglein-3 (DSG3)" },
            { front: "MMP autoantigen?", back: "BP180 and BP230 (basement membrane zone)" },
            { front: "DIF pattern in pemphigus?", back: "Fish-net/intercellular IgG pattern" },
            { front: "DIF pattern in MMP?", back: "Linear band at BMZ" },
            { front: "Most common type of aphthous ulcer?", back: "Minor aphthous (MiRAS) — 80% of cases" }
          ]
        }
      ]
    },
    {
      id: "odx-u2",
      title: "Salivary Gland Diseases & Temporomandibular Disorders",
      topics: [
        {
          slug: "salivary-gland-disorders",
          title: "Salivary Gland Diseases",
          shortDescription: "Xerostomia, sialadenitis, sialolithiasis, tumours of salivary glands",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS3",
          highYield: true,
          learningObjectives: [
            "Define xerostomia and its causes",
            "Describe Sjögren syndrome",
            "Diagnose sialolithiasis and its management",
            "Classify salivary gland tumours",
            "Describe pleomorphic adenoma and Warthin tumour"
          ],
          notes: `<h2>Salivary Gland Diseases</h2>
<h3>Xerostomia (Dry Mouth)</h3>
<p>Subjective sensation of dry mouth; may or may not reflect reduced salivary flow (hyposalivation).</p>
<h4>Causes</h4>
<ul>
  <li>Drugs (most common): anticholinergics, antihistamines, antidepressants (TCAs), antihypertensives, diuretics, antipsychotics</li>
  <li>Sjögren syndrome</li>
  <li>Radiation therapy (head and neck)</li>
  <li>Dehydration</li>
  <li>Anxiety</li>
  <li>HIV-associated salivary gland disease</li>
</ul>
<h4>Consequences</h4>
<ul>
  <li>Rampant caries (cervical caries)</li>
  <li>Oral candidiasis</li>
  <li>Burning mouth, difficulty swallowing/speaking</li>
  <li>Angular cheilitis</li>
</ul>
<h3>Sjögren Syndrome (SS)</h3>
<p>Autoimmune disease targeting exocrine glands (salivary, lacrimal). Two forms:</p>
<ul>
  <li><strong>Primary SS</strong>: xerostomia + xerophthalmia (keratoconjunctivitis sicca) without another autoimmune disease</li>
  <li><strong>Secondary SS</strong>: above + another autoimmune disease (RA, SLE, scleroderma)</li>
</ul>
<h4>Autoantibodies</h4>
<ul>
  <li>Anti-Ro/SSA and Anti-La/SSB — pathognomonic for Sjögren</li>
  <li>Also: RF, ANA</li>
</ul>
<h4>Diagnosis (ACR/EULAR 2016)</h4>
<ul>
  <li>Labial salivary gland biopsy: focal lymphocytic sialadenitis; focus score ≥1 (≥50 lymphocytes per 4 mm²)</li>
  <li>Anti-Ro/SSA antibody positive</li>
  <li>Schirmer's test: ≤5 mm/5 min (reduced lacrimal flow)</li>
  <li>Unstimulated whole salivary flow ≤0.1 mL/min</li>
</ul>
<h3>Sialolithiasis (Salivary Calculi)</h3>
<ul>
  <li>Most common in submandibular gland duct (Wharton's duct) — 80–90%; alkaline mucous saliva, tortuous duct, uphill flow</li>
  <li>Parotid: 5–10%; Sublingual: rare</li>
  <li>Presents as: pain and swelling at mealtimes (sialogenic pain), intermittent swelling of gland, palpable stone in floor of mouth</li>
  <li>Diagnosis: lower occlusal radiograph, ultrasound, CBCT</li>
  <li>Treatment: massage and hydration for small stones, transoral removal, lithotripsy, or sialadenectomy for recurrent cases</li>
</ul>
<h3>Salivary Gland Tumours</h3>
<h4>Classification</h4>
<ul>
  <li>Benign: pleomorphic adenoma (most common), Warthin tumour (adenolymphoma), myoepithelioma, oncocytoma</li>
  <li>Malignant: mucoepidermoid carcinoma (most common malignant SG tumour), adenoid cystic carcinoma, acinic cell carcinoma, polymorphous adenocarcinoma</li>
</ul>
<h4>Pleomorphic Adenoma (Mixed Tumour)</h4>
<ul>
  <li>Most common salivary gland tumour (~60%); benign but locally invasive</li>
  <li>Most common site: parotid gland (superficial lobe)</li>
  <li>Well-encapsulated (but capsule incomplete → high recurrence after incomplete removal)</li>
  <li>Histology: epithelial cells, myoepithelial cells, stroma showing chondroid, myxoid, osseous areas (pleomorphic)</li>
  <li>Can undergo malignant transformation → carcinoma ex pleomorphic adenoma</li>
  <li>Treatment: superficial parotidectomy (must protect facial nerve)</li>
</ul>
<h4>Warthin Tumour (Adenolymphoma / Papillary Cystadenoma Lymphomatosum)</h4>
<ul>
  <li>Second most common benign SG tumour</li>
  <li>Exclusively in parotid gland (tail); bilateral in 10%</li>
  <li>Male predisposition; smoking associated</li>
  <li>Histology: oncocytic (oxyphilic) epithelium + lymphoid stroma with germinal centres</li>
  <li>Hot on Tc-99m pertechnetate scan (increased uptake)</li>
</ul>
<h4>Mucoepidermoid Carcinoma</h4>
<ul>
  <li>Most common malignant SG tumour; also most common in children</li>
  <li>Parotid most common site; also occurs in minor salivary glands (palate)</li>
  <li>Grading: low, intermediate, high grade</li>
  <li>Histology: mucous cells, epidermoid (squamous) cells, intermediate cells</li>
</ul>
<h4>Adenoid Cystic Carcinoma</h4>
<ul>
  <li>Most common malignant tumour of minor salivary glands (palate); submandibular gland</li>
  <li>Notorious for perineural invasion and skip lesions</li>
  <li>Cribriform pattern (Swiss cheese) — most common histological pattern</li>
  <li>Slow-growing but relentless; late distant metastasis to lungs</li>
  <li>Worst histological pattern: solid (highest grade, worst prognosis)</li>
</ul>`,
          keyPoints: [
            "Most common site of salivary calculus: submandibular gland (Wharton's duct) — 80%",
            "Sjögren antibodies: Anti-Ro/SSA and Anti-La/SSB",
            "Most common SG tumour: pleomorphic adenoma (parotid)",
            "Warthin tumour: bilateral, parotid only, hot on Tc scan",
            "Most common malignant SG tumour: mucoepidermoid carcinoma",
            "Adenoid cystic carcinoma: perineural invasion, cribriform pattern, minor salivary glands"
          ],
          mnemonics: [
            "WARthin = W for Wharton-like (WRONG — Warthin is in parotid); remember bilateral, WARM on Tc scan",
            "Pleomorphic = Pleases all histologists — mixed epithelial + myoepithelial + stromal",
            "ACC = Adenoid Cystic Carcinoma = Always Creeps along nerves (perineural)"
          ],
          clinicalRelevance: "Salivary gland pathology is encountered regularly. Recognising the triad of bilateral parotid swelling, dry eyes, and dry mouth should prompt investigation for Sjögren syndrome (screen with SSA/SSB antibodies, minor gland biopsy). A painless unilateral parotid swelling in an adult is pleomorphic adenoma until proven otherwise. Pain + facial nerve involvement = malignant.",
          vivaQuestions: [
            { q: "Why is submandibular gland the most common site for sialolithiasis?", a: "Three reasons: (1) saliva is more alkaline (pH 7.4) and mucous (higher mucin → inspissation), (2) Wharton's duct is long (5 cm), narrow at the ostium, and tortuous, (3) flow is uphill against gravity from gland to floor of mouth." },
            { q: "What are the autoantibodies in Sjögren syndrome?", a: "Anti-Ro/SSA and Anti-La/SSB are characteristic. Also RF and ANA. The labial minor salivary gland biopsy showing focal lymphocytic sialadenitis with focus score ≥1 is the gold standard diagnostic criterion." },
            { q: "What is carcinoma ex pleomorphic adenoma?", a: "Malignant transformation of a long-standing (>10 years) pleomorphic adenoma. Risk increases with duration (1–5% over 10 years; up to 10% over 20 years). Presents as rapid growth, pain, or facial nerve involvement in a known parotid lump." },
            { q: "Describe adenoid cystic carcinoma and its characteristic feature.", a: "ACC is the most common malignant minor salivary gland tumour. It has a cribriform (Swiss cheese) histological pattern. It is notorious for perineural invasion with skip lesions along nerve sheaths, causing pain, paresthesia, and post-excision recurrence. Despite slow growth, it has poor long-term prognosis due to late pulmonary metastasis." }
          ],
          relatedTopics: ["oral-mucosal-lesions", "oral-squamous-cell-carcinoma"],
          preTestQuestions: [
            {
              id: "odx-sg-pre1",
              question: "The most common site for salivary calculi is:",
              options: ["Parotid gland", "Submandibular gland", "Sublingual gland", "Minor salivary glands"],
              correctIndex: 1,
              explanation: "Submandibular gland accounts for 80–90% of cases due to its alkaline mucous saliva, upward flow against gravity, and the long tortuous Wharton's duct."
            }
          ],
          postTestQuestions: [
            {
              id: "odx-sg-post1",
              question: "Warthin tumour is characterised by all EXCEPT:",
              options: ["Exclusively parotid gland", "Bilateral occurrence", "Hot on Tc-99m scan", "Perineural invasion"],
              correctIndex: 3,
              explanation: "Perineural invasion is characteristic of adenoid cystic carcinoma, NOT Warthin tumour. Warthin tumour is benign (adenolymphoma) found exclusively in the parotid, can be bilateral, and shows increased uptake on Tc-99m pertechnetate scan."
            },
            {
              id: "odx-sg-post2",
              question: "Which salivary gland tumour shows cribriform 'Swiss cheese' pattern?",
              options: ["Pleomorphic adenoma", "Mucoepidermoid carcinoma", "Adenoid cystic carcinoma", "Warthin tumour"],
              correctIndex: 2,
              explanation: "Adenoid cystic carcinoma's most common histological pattern is cribriform (Swiss cheese appearance); the solid pattern is the worst prognostic type."
            }
          ],
          flashcards: [
            { front: "Most common salivary gland tumour?", back: "Pleomorphic adenoma (parotid, 60% of all SG tumours)" },
            { front: "Warthin tumour: site and scan finding?", back: "Exclusively parotid, bilateral (10%), hot on Tc-99m pertechnetate scan" },
            { front: "Most common malignant SG tumour?", back: "Mucoepidermoid carcinoma" },
            { front: "Perineural invasion characteristic of?", back: "Adenoid cystic carcinoma" },
            { front: "Sjögren syndrome antibodies?", back: "Anti-Ro/SSA and Anti-La/SSB" }
          ]
        }
      ]
    }
  ]
};
