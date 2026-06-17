import type { Subject } from './subjects';

export const dentalMaterialsSubject: Subject = {
  slug: 'dental-materials',
  title: 'Dental Materials',
  units: [
    {
      id: 'dm-u1',
      title: 'Fundamentals & Cements',
      topics: [
        {
          slug: 'dm-classification',
          title: 'Classification & Properties of Dental Materials',
          shortDescription: 'Overview of dental material types, mechanical properties, and biocompatibility standards.',
          difficulty: 'easy',
          estimatedMinutes: 20,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Classify dental materials by use, origin, and physical state',
            'Define and distinguish stress, strain, elastic modulus, and hardness',
            'Explain the significance of biocompatibility testing (ISO 10993)',
            'Differentiate direct vs indirect restorative materials',
          ],
          notes: `<h2>Classification & Properties of Dental Materials</h2>
<h3>Classification by Use</h3>
<ul>
<li><strong>Preventive</strong>: Pit and fissure sealants, fluoride varnishes</li>
<li><strong>Restorative (Direct)</strong>: Amalgam, composite resin, GIC, RMGIC</li>
<li><strong>Restorative (Indirect)</strong>: Crowns, inlays, onlays, veneers (metal, porcelain, zirconia)</li>
<li><strong>Impression materials</strong>: Alginates, elastomers (addition/condensation silicones, polyethers)</li>
<li><strong>Auxiliary</strong>: Cements (luting, lining, base), waxes, gypsum products, casting alloys</li>
</ul>
<h3>Key Mechanical Properties</h3>
<ul>
<li><strong>Stress</strong>: Force per unit area (MPa). Types: compressive, tensile, shear</li>
<li><strong>Strain</strong>: Deformation per unit length (dimensionless)</li>
<li><strong>Elastic modulus (Young's modulus)</strong>: Stiffness — stress/strain in the elastic range. High modulus = rigid (e.g., metal); low = flexible (e.g., elastomers)</li>
<li><strong>Proportional limit</strong>: Maximum stress where material still behaves elastically</li>
<li><strong>Yield strength</strong>: Stress at which permanent deformation begins</li>
<li><strong>Ultimate tensile strength</strong>: Maximum stress before fracture</li>
<li><strong>Hardness</strong>: Resistance to indentation. Measured by Vickers (VHN), Knoop (KHN), Brinell, Rockwell tests</li>
<li><strong>Toughness</strong>: Energy absorbed before fracture (area under stress-strain curve)</li>
</ul>
<h3>Thermal Properties</h3>
<ul>
<li><strong>Coefficient of thermal expansion (CTE)</strong>: Must match tooth structure to prevent microleakage. Enamel ~11 ppm/°C; composites ~25–40 ppm/°C (mismatch issue)</li>
<li><strong>Thermal conductivity</strong>: Metals conduct heat (risk of pulpal damage); GIC and composites are thermal insulators</li>
</ul>
<h3>Biocompatibility</h3>
<p>ISO 10993 and ADA guidelines require materials to be tested for cytotoxicity, genotoxicity, sensitization, and systemic toxicity before use. No dental material is completely inert — the goal is <em>biocompatibility</em>, not bioinertness.</p>`,
          keyPoints: [
            'Direct restoratives: amalgam, composite, GIC; indirect: metal/ceramic crowns, inlays',
            'Elastic modulus = stiffness; higher = stiffer (metals > ceramics > composites > elastomers)',
            'Proportional limit < yield strength < ultimate strength',
            'CTE mismatch between composite (~35 ppm/°C) and enamel (~11 ppm/°C) → microleakage',
            'Biocompatibility tested per ISO 10993 — does NOT mean bioinert',
          ],
          mnemonics: [
            '"PSRIY" — Preventive, Restorative, Impression, auXiliary (luting/waxes) — four main categories',
            '"PSY-UHT" → Proportional → Yield → Ultimate = ascending failure sequence',
          ],
          clinicalRelevance: 'Choosing the wrong material stiffness can cause restoration fracture or cuspal deflection. CTE mismatch leads to microleakage and secondary caries. Hardness matching prevents antagonist tooth wear.',
          vivaQuestions: [
            { q: 'What is elastic modulus and how does it affect material selection?', a: 'Elastic modulus (Young\'s modulus) measures stiffness — the ratio of stress to strain in the elastic range. A high modulus material (metal, zirconia) is rigid and resists deformation; a low modulus material (composite) flexes slightly. Materials should ideally have a modulus close to dentin (~18 GPa) to distribute stress favorably.' },
            { q: 'Why is CTE mismatch between composite and enamel clinically significant?', a: 'Composite resins have a CTE of ~25–40 ppm/°C vs enamel\'s ~11 ppm/°C. Repeated thermal cycling (hot/cold foods) causes differential expansion and contraction at the margins → microleakage → secondary caries and postoperative sensitivity.' },
            { q: 'Differentiate between proportional limit and yield strength.', a: 'The proportional limit is the maximum stress at which stress and strain remain directly proportional (Hooke\'s law applies). The yield strength is the stress at which a material begins to undergo permanent (plastic) deformation. Yield strength is slightly higher than the proportional limit.' },
          ],
          relatedTopics: ['dental-cements', 'composite-resins', 'dental-amalgam'],
          preTestQuestions: [
            { id: 'dm-cl-pre1', question: 'The elastic modulus of a material is defined as:', options: ['Force per unit area at fracture', 'Ratio of stress to strain in the elastic region', 'Maximum deformation before fracture', 'Resistance to surface indentation'], correctIndex: 1, explanation: 'Elastic modulus (Young\'s modulus) = stress/strain in the elastic (proportional) region. It measures stiffness.' },
            { id: 'dm-cl-pre2', question: 'Which dental material has the closest CTE to enamel?', options: ['Amalgam', 'Composite resin', 'Cast gold alloy', 'Ceramic'], correctIndex: 3, explanation: 'Dental ceramics have a CTE of approximately 11–13 ppm/°C, which closely matches enamel (~11 ppm/°C), making them excellent for veneers and crowns.' },
            { id: 'dm-cl-pre3', question: 'Biocompatibility of dental materials is tested according to:', options: ['ISO 4049', 'ADA Specification 12', 'ISO 10993', 'ANSI/ADA 96'], correctIndex: 2, explanation: 'ISO 10993 is the international standard series for biological evaluation of medical and dental devices, including cytotoxicity and sensitization testing.' },
          ],
          postTestQuestions: [
            { id: 'dm-cl-post1', question: 'Toughness of a material is represented by:', options: ['The slope of the stress-strain curve', 'Area under the stress-strain curve to fracture', 'The maximum stress on the curve', 'The elastic modulus value'], correctIndex: 1, explanation: 'Toughness is the total energy absorbed by a material up to fracture, represented by the area under the entire stress-strain curve.' },
            { id: 'dm-cl-post2', question: 'Which hardness test uses a pyramidal diamond indenter to measure dental ceramic hardness?', options: ['Brinell', 'Rockwell', 'Vickers', 'Shore'], correctIndex: 2, explanation: 'The Vickers hardness test uses a square-based pyramidal diamond indenter, suitable for hard materials like ceramics and metals. Results are expressed as VHN (Vickers Hardness Number).' },
            { id: 'dm-cl-post3', question: 'A material with a high elastic modulus is described as:', options: ['Tough', 'Ductile', 'Resilient', 'Rigid/Stiff'], correctIndex: 3, explanation: 'A high elastic modulus means the material resists deformation under load — it is stiff or rigid (e.g., metals, ceramics).' },
            { id: 'dm-cl-post4', question: 'The CTE of composite resins is approximately:', options: ['11 ppm/°C', '25–40 ppm/°C', '14 ppm/°C', '55 ppm/°C'], correctIndex: 1, explanation: 'Composite resins have a CTE of approximately 25–40 ppm/°C, significantly higher than enamel (11 ppm/°C) and dentin (8 ppm/°C), leading to thermal mismatch and potential microleakage.' },
            { id: 'dm-cl-post5', question: 'Which category of dental material is amalgam classified as?', options: ['Indirect restorative', 'Auxiliary material', 'Direct restorative', 'Impression material'], correctIndex: 2, explanation: 'Amalgam is a direct restorative material — it is placed directly into a prepared cavity and sets in the mouth.' },
          ],
          flashcards: [
            { front: 'Elastic modulus (definition)', back: 'Stress/strain ratio in elastic region — measures stiffness' },
            { front: 'CTE of enamel vs composite', back: 'Enamel: ~11 ppm/°C; Composite: ~25–40 ppm/°C (mismatch → microleakage)' },
            { front: 'Proportional limit', back: 'Max stress where Hooke\'s law applies (material still elastic)' },
            { front: 'Vickers hardness test', back: 'Pyramidal diamond indenter; used for ceramics and metals' },
            { front: 'Toughness', back: 'Energy absorbed to fracture = area under stress-strain curve' },
            { front: 'Biocompatibility standard for dental materials', back: 'ISO 10993' },
          ],
        },
        {
          slug: 'dental-cements',
          title: 'Dental Cements',
          shortDescription: 'Zinc phosphate, ZOE, GIC, RMGIC, resin cements — composition, setting, and uses.',
          difficulty: 'hard',
          estimatedMinutes: 45,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the composition and setting reaction of zinc phosphate cement',
            'Compare GIC and RMGIC in terms of setting, properties, and uses',
            'Explain when each cement is the material of choice for luting, lining, or base',
            'Identify the clinical advantages and disadvantages of ZOE cement',
          ],
          notes: `<h2>Dental Cements</h2>
<h3>1. Zinc Phosphate Cement (ZPC)</h3>
<p><strong>Composition</strong>: Powder — zinc oxide + magnesium oxide; Liquid — phosphoric acid (38% H₃PO₄) + water + aluminum/zinc buffer</p>
<p><strong>Setting reaction</strong>: ZnO + H₃PO₄ → zinc aluminophosphate matrix (exothermic)</p>
<p><strong>Properties</strong>: Low pH at setting (~3.5) — pulpal irritant; good compressive strength; no adhesion (mechanical retention only); thermally insulating</p>
<p><strong>Uses</strong>: Luting of metal crowns, inlays, orthodontic bands; base under restorations</p>
<p><strong>Manipulation</strong>: Spatulate on cool glass slab in increments; figure-8 motion to dissipate heat and raise pH before placing near pulp</p>
<h3>2. Zinc Oxide Eugenol (ZOE)</h3>
<p><strong>Composition</strong>: Powder — ZnO + zinc acetate; Liquid — eugenol + olive oil</p>
<p><strong>Setting reaction</strong>: Chelation — ZnO + eugenol → zinc eugenolate</p>
<p><strong>Properties</strong>: Obtundent (sedative/palliative); eugenol inhibits polymerization of composite and some resins; low strength; good biocompatibility</p>
<p><strong>Uses</strong>: Temporary restoration, pulp capping (with reinforcement), IRM (intermediate restorative material), endodontic sealers, impression paste for edentulous patients</p>
<p><strong>EBA cement</strong>: ZOE modified with ethoxybenzoic acid — improves strength</p>
<h3>3. Glass Ionomer Cement (GIC)</h3>
<p><strong>Composition</strong>: Powder — fluoro-aluminosilicate glass; Liquid — polyacrylic acid + water</p>
<p><strong>Setting</strong>: Acid-base reaction → calcium and aluminum polyacrylate salt matrix; long initial set (24h for full maturity)</p>
<p><strong>Key properties</strong>: Chemical adhesion to tooth (chelation with calcium in enamel/dentin); fluoride release and uptake ("reservoir effect"); biocompatible; brittle (low fracture toughness); sensitive to early moisture</p>
<p><strong>Uses</strong>: Class III/V restorations, cervical lesions, pediatric restorations (ART technique), lining, luting, core build-up</p>
<h3>4. Resin-Modified GIC (RMGIC)</h3>
<p>GIC + HEMA resin. Dual-cure (acid-base + light polymerization). Improved early moisture resistance, improved strength but reduced fluoride release vs conventional GIC. Used as liner, orthodontic band cement, pediatric restorations.</p>
<h3>5. Resin Cements</h3>
<p>Based on dimethacrylate resins (Bis-GMA, UDMA). Require bonding agent. High strength, low film thickness, radiopaque versions available. Used for ceramic veneers, resin-bonded bridges, fiber posts, zirconia crowns.</p>`,
          keyPoints: [
            'Zinc phosphate: lowest pH at set (~3.5) — most irritating; spatulate on cool glass slab to raise pH',
            'ZOE: obtundent/sedative; eugenol inhibits composite polymerization — cannot use under composites',
            'GIC: chemical bonding to tooth + fluoride release — best for Class V and pediatric restorations',
            'RMGIC: better early moisture resistance than GIC; used as liner/orthodontic cement',
            'Resin cement: highest strength; need bonding agent; for ceramics and fiber posts',
          ],
          mnemonics: [
            '"ZPC = Zinc Phosphate Challenges" → pH 3.5, no adhesion, exothermic, spatulate in figure-8',
            '"GIC = Glass with Ion Charm" → fluoride release, chemical bond, brittle but biocompatible',
            '"ZOE Sedates" → obtundent; keeps pulp calm; but KILLS composite polymerization',
          ],
          clinicalRelevance: 'ZOE must never be used as a lining under composite as eugenol inhibits resin polymerization. GIC is material of choice for Class V lesions due to fluoride release and bond to root dentin. Cool glass-slab mixing of ZPC prevents rapid exotherm that irritates the pulp.',
          vivaQuestions: [
            { q: 'Why should ZPC be mixed on a cooled glass slab?', a: 'Mixing ZPC on a cool glass slab slows the exothermic setting reaction, allowing more powder to be incorporated, resulting in a higher powder-liquid ratio, increased strength, and crucially — a slower pH rise, reducing pulpal irritation. The cool slab raises working time and final pH.' },
            { q: 'Why is ZOE contraindicated under composite resin restorations?', a: 'Eugenol (the liquid component of ZOE) inhibits free-radical polymerization of composite resins by acting as a free-radical scavenger. It prevents proper setting of the composite, leading to a weak, soft restoration. A non-eugenol base should be used instead.' },
            { q: 'What is the "fluoride reservoir" effect of GIC?', a: 'GIC releases fluoride ions continuously (initial burst then sustained release). Importantly, it can recharge by absorbing fluoride from fluoride toothpastes and mouthwashes, making it a fluoride reservoir. This provides cariostatic protection at the margins, reducing secondary caries.' },
          ],
          relatedTopics: ['dm-classification', 'composite-resins', 'gic-restoration'],
          preTestQuestions: [
            { id: 'dc-pre1', question: 'The setting reaction of GIC is an:', options: ['Oxidation-reduction reaction', 'Acid-base neutralization reaction', 'Chelation with eugenol', 'Free radical polymerization'], correctIndex: 1, explanation: 'GIC sets by an acid-base reaction between the polyacrylic acid (liquid) and fluoro-aluminosilicate glass (powder), producing a calcium and aluminum polyacrylate salt matrix.' },
            { id: 'dc-pre2', question: 'The pH of freshly mixed zinc phosphate cement is approximately:', options: ['6.5', '5.0', '3.5', '7.0'], correctIndex: 2, explanation: 'Freshly mixed ZPC has a pH of approximately 3.5 due to the phosphoric acid liquid — this is why it is potentially irritating to the pulp. The pH rises to near neutral as it matures.' },
            { id: 'dc-pre3', question: 'ZOE cement is contraindicated as a base under:', options: ['Amalgam', 'Cast gold inlay', 'Composite resin', 'GIC'], correctIndex: 2, explanation: 'Eugenol inhibits free-radical polymerization of composite resins. ZOE must not be used under composites or any resin-based material.' },
          ],
          postTestQuestions: [
            { id: 'dc-post1', question: 'Which cement has the highest compressive strength?', options: ['ZOE', 'GIC', 'Zinc phosphate cement', 'Resin cement'], correctIndex: 3, explanation: 'Resin cements (dimethacrylate-based) have the highest compressive strength among luting cements, often exceeding 200 MPa, making them ideal for ceramic and indirect restorations.' },
            { id: 'dc-post2', question: 'The obtundent (sedative) property of ZOE is due to:', options: ['Zinc oxide', 'Eugenol acting on pulpal nerve fibers (blocks prostaglandins)', 'Zinc eugenolate matrix', 'Low pH of the cement'], correctIndex: 1, explanation: 'Eugenol has an obtundent (pain-relieving) effect on the dental pulp by inhibiting prostaglandin synthesis and blocking nerve impulse transmission — hence its use in sedative dressings and temporary restorations for sensitive teeth.' },
            { id: 'dc-post3', question: 'GIC bonds chemically to tooth structure because:', options: ['It mechanically interlocks with dentinal tubules', 'Polyacrylic acid chelates with calcium in enamel and dentin', 'It shrinks on setting, gripping the cavity walls', 'It releases fluoride that bonds to hydroxyapatite'], correctIndex: 1, explanation: 'GIC achieves chemical adhesion through chelation of polycarboxylate groups from polyacrylic acid with calcium ions in the hydroxyapatite of enamel and dentin — a true chemical bond, not just mechanical interlocking.' },
            { id: 'dc-post4', question: 'RMGIC differs from conventional GIC primarily by:', options: ['Not releasing fluoride', 'Containing HEMA and having light-cured setting as well', 'Setting by ZOE chelation', 'Being purely chemically adhesive without HEMA'], correctIndex: 1, explanation: 'Resin-Modified GIC (RMGIC) contains HEMA (hydroxyethyl methacrylate) and undergoes dual cure: the conventional GIC acid-base reaction plus light-activated free-radical polymerization of the resin component, improving early moisture resistance.' },
            { id: 'dc-post5', question: 'The manipulation technique for zinc phosphate cement to minimize pulpal irritation is:', options: ['Rapid spatulation on a warm slab', 'Incremental addition of powder to liquid with figure-8 motion on a cool glass slab', 'Mixing all powder and liquid together at once', 'Adding liquid incrementally to the powder'], correctIndex: 1, explanation: 'ZPC should be mixed by adding powder incrementally to liquid in small portions using a figure-8 or broad sweeping motion on a cool glass slab — this slows the exothermic reaction, raises working time, and increases the pH at placement, reducing pulpal irritation.' },
          ],
          flashcards: [
            { front: 'Zinc phosphate cement pH at set', back: '~3.5 (acidic) → rises with time; pulp irritant' },
            { front: 'ZOE contraindication', back: 'Under composite resin — eugenol inhibits polymerization' },
            { front: 'GIC adhesion mechanism', back: 'Chemical chelation of polyacrylate with calcium in hydroxyapatite' },
            { front: 'GIC fluoride reservoir', back: 'Releases AND recharges fluoride from toothpastes/rinses' },
            { front: 'RMGIC advantage over GIC', back: 'Better early moisture resistance; dual-cure setting' },
            { front: 'Resin cement use cases', back: 'Ceramic veneers, zirconia crowns, fiber posts, resin-bonded bridges' },
            { front: 'Why mix ZPC on cool glass slab', back: 'Slows exotherm, allows more powder, higher strength, less pulpal irritation' },
          ],
        },
      ],
    },
    {
      id: 'dm-u2',
      title: 'Restorative Materials',
      topics: [
        {
          slug: 'dental-amalgam',
          title: 'Dental Amalgam',
          shortDescription: 'Composition, setting reactions, properties, manipulation, and controversies of dental amalgam.',
          difficulty: 'medium',
          estimatedMinutes: 35,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the composition of amalgam alloy and mercury',
            'Explain gamma-1 and gamma-2 phases and their clinical significance',
            'Outline the correct manipulation steps for amalgam',
            'Discuss the mercury safety controversy and ADA position',
          ],
          notes: `<h2>Dental Amalgam</h2>
<h3>Composition</h3>
<p><strong>Alloy powder</strong>: Silver (~65–70%), Tin (~27–30%), Copper (~6%), with trace zinc and mercury.</p>
<p><strong>Mercury</strong>: ~43–54% by weight in mixed amalgam. Liquid at room temperature; activates the setting reaction.</p>
<h3>Setting Reaction (Traditional Low-Copper Amalgam)</h3>
<p>Ag₃Sn (gamma) + Hg → Ag₂Hg₃ (gamma-1) + Sn₇Hg (gamma-2) + unreacted Ag₃Sn</p>
<ul>
<li><strong>Gamma-1 (Ag₂Hg₃)</strong>: Matrix phase; strong, hard, corrosion-resistant</li>
<li><strong>Gamma-2 (Sn₇Hg)</strong>: Weakest phase; tin-mercury compound; most susceptible to corrosion and creep — <strong>eliminated in high-copper amalgam</strong></li>
</ul>
<h3>High-Copper Amalgam (Modern)</h3>
<p>Contains >6% copper. Copper reacts preferentially with tin to form Cu₆Sn₅ (eta phase), eliminating gamma-2. Result: higher strength, less corrosion, less creep.</p>
<h3>Properties</h3>
<ul>
<li>High compressive strength (300–500 MPa)</li>
<li>Poor tensile strength (fractures at margins)</li>
<li>Corrosion products (oxides, sulfides) seal margins over time (marginal self-sealing)</li>
<li>No chemical adhesion — relies on mechanical retention</li>
<li>Good thermal conductivity — may cause postoperative sensitivity without lining</li>
<li>Creep: dimensional change under sustained load — leads to marginal overhangs</li>
</ul>
<h3>Manipulation</h3>
<ol>
<li>Trituration: mechanical mixing in amalgamator (over-trituration = hot, sticky; under = crumbly)</li>
<li>Condensation: pack in small increments; condenser size = 2/3 cavity width</li>
<li>Carving: within initial set period (3–5 min); remove excess, restore anatomy</li>
<li>Finishing/Polishing: after 24 hours; smooth surface reduces corrosion</li>
</ol>
<h3>Mercury Safety</h3>
<p>The ADA and WHO consider amalgam safe for most patients. Mercury is bound in amalgam and has minimal release. Contraindicated in: pregnancy (precaution), children <6 years, kidney disease, mercury allergy. Minamata Convention (2013) aims to phase down amalgam globally by 2030.</p>`,
          keyPoints: [
            'High-copper amalgam eliminates gamma-2 phase → stronger, less corrosion, less creep',
            'Gamma-1 (Ag₂Hg₃) = matrix; gamma-2 (Sn₇Hg) = weakest, eliminated in high-Cu',
            'Amalgam: high compressive strength, poor tensile strength — never use in thin sections',
            'Corrosion products self-seal margins over time (advantage over composites in wet conditions)',
            'Amalgam requires mechanical retention — no chemical bond to tooth',
            'Finish/polish only after 24h; never burnish wet amalgam (displaces mercury to surface)',
          ],
          mnemonics: [
            '"ASTCZ" → Silver, Tin, Copper, trace Zinc — the 4 ingredients of amalgam alloy',
            '"Gamma-2 is Gone in High-Cu" → Cu eliminates the weak Sn₇Hg phase',
            '"Condense → Carve → Wait 24h → Polish" — amalgam sequence',
          ],
          clinicalRelevance: 'Amalgam is still widely used due to its durability, self-sealing, and low technique sensitivity. The main concerns are mercury waste management and aesthetics. Premature polishing or wet-field burnishing can raise surface mercury levels. High-copper amalgam is the standard today.',
          vivaQuestions: [
            { q: 'What is the gamma-2 phase and why is its elimination important?', a: 'Gamma-2 (Sn₇Hg, tin-mercury phase) is the weakest phase in traditional low-copper amalgam. It is highly susceptible to corrosion and creep, causing marginal breakdown and restoration failure. High-copper amalgam eliminates gamma-2 by reacting copper preferentially with tin to form the stable Cu₆Sn₅ (eta) phase, yielding stronger, more corrosion-resistant restorations.' },
            { q: 'Why should amalgam not be polished immediately after placement?', a: 'Freshly placed amalgam contains free mercury at the surface and is not fully set. Polishing before 24 hours generates heat, increases mercury release, risks distortion of the restoration, and reduces final strength. Minimum 24 hours must elapse before finishing and polishing.' },
            { q: 'What is creep in amalgam and what is its clinical consequence?', a: 'Creep is the slow, time-dependent deformation of amalgam under sustained compressive stress (e.g., occlusal load). It causes the margins of the restoration to flow beyond the cavity walls, creating overhangs. These overhangs trap plaque, causing secondary caries and periodontal problems. High-copper amalgam has significantly reduced creep.' },
          ],
          relatedTopics: ['dm-classification', 'amalgam-restoration', 'composite-resins'],
          preTestQuestions: [
            { id: 'da-pre1', question: 'Which phase of amalgam is most susceptible to corrosion?', options: ['Gamma (Ag₃Sn)', 'Gamma-1 (Ag₂Hg₃)', 'Gamma-2 (Sn₇Hg)', 'Eta (Cu₆Sn₅)'], correctIndex: 2, explanation: 'Gamma-2 (tin-mercury, Sn₇Hg) is the most corrosion-prone and weakest phase of amalgam. Its elimination in high-copper amalgam significantly improves clinical performance.' },
            { id: 'da-pre2', question: 'High-copper amalgam is superior to low-copper amalgam because it:', options: ['Contains no mercury', 'Eliminates the gamma-2 phase', 'Bonds chemically to dentin', 'Has higher thermal expansion'], correctIndex: 1, explanation: 'High-copper amalgam contains >6% copper, which reacts preferentially with tin (instead of mercury) to form Cu₆Sn₅, eliminating the weak and corrosion-prone gamma-2 phase.' },
            { id: 'da-pre3', question: 'Amalgam derives its mechanical retention primarily from:', options: ['Chemical bonding to dentin', 'Undercuts and cavity walls (mechanical interlocking)', 'Corrosion product expansion', 'Bonding agents'], correctIndex: 1, explanation: 'Traditional amalgam has no chemical adhesion to tooth structure. Retention is entirely mechanical — achieved through cavity walls, undercuts, and dovetail features in cavity preparation.' },
          ],
          postTestQuestions: [
            { id: 'da-post1', question: 'The mercury content in final set amalgam restoration is approximately:', options: ['0% (fully reacted)', '27–30% by weight', '43–54% by weight', '65–70%'], correctIndex: 1, explanation: 'In set amalgam, approximately 27–30% mercury remains (most reacted to form gamma-1 and other phases). The original triturated mix is ~50% mercury, but much is consumed in the setting reaction.' },
            { id: 'da-post2', question: 'Creep in amalgam leads to:', options: ['Pulpal inflammation', 'Marginal overhangs and plaque trapping', 'Increased compressive strength', 'Fluoride release'], correctIndex: 1, explanation: 'Creep (slow plastic deformation under load) causes amalgam margins to extend beyond cavity walls, creating overhangs — which trap plaque, cause secondary caries, and damage the periodontium.' },
            { id: 'da-post3', question: 'The term "trituration" in amalgam refers to:', options: ['Condensing amalgam into the cavity', 'Mechanical mixing of alloy powder and mercury', 'Carving of the restoration', 'Burnishing of the surface'], correctIndex: 1, explanation: 'Trituration is the mechanical mixing of amalgam alloy powder and mercury in an amalgamator, forming the plastic mix ready for condensation.' },
            { id: 'da-post4', question: 'Self-sealing of amalgam margins occurs due to:', options: ['Polymerization shrinkage', 'Corrosion products (oxides, sulfides) filling the marginal gap', 'Expansion on setting', 'Fluoride release'], correctIndex: 1, explanation: 'Over time, amalgam corrosion products (silver oxides, tin sulfides) accumulate at the cavity margins and fill the gap between amalgam and tooth, sealing the margin and preventing microleakage — an advantage in wet, contaminated environments.' },
            { id: 'da-post5', question: 'The Minamata Convention (2013) aims to:', options: ['Ban amalgam immediately worldwide', 'Phase down (not ban) amalgam use globally', 'Introduce high-copper amalgam standards', 'Restrict mercury use to dental amalgam only'], correctIndex: 1, explanation: 'The Minamata Convention on Mercury is a global treaty aiming to phase down (not immediately ban) dental amalgam use, encouraging alternatives, and managing mercury waste — with a target for significant reduction by 2030.' },
          ],
          flashcards: [
            { front: 'Amalgam alloy main components', back: 'Silver (~65%), Tin (~27%), Copper (>6% in high-Cu), trace Zinc' },
            { front: 'Gamma-2 phase composition', back: 'Sn₇Hg (tin-mercury) — weakest, most corrosion-prone phase' },
            { front: 'Gamma-1 phase', back: 'Ag₂Hg₃ — matrix phase; strong and corrosion-resistant' },
            { front: 'Effect of high-copper amalgam', back: 'Eliminates gamma-2; forms Cu₆Sn₅ (eta); stronger, less creep' },
            { front: 'When to polish amalgam', back: 'Minimum 24 hours after placement' },
            { front: 'Amalgam creep consequence', back: 'Marginal overhangs → plaque trap → secondary caries' },
          ],
        },
        {
          slug: 'composite-resins',
          title: 'Composite Resins',
          shortDescription: 'Matrix, filler, coupling agent; polymerization; handling; classification by filler size.',
          difficulty: 'hard',
          estimatedMinutes: 40,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the three components of composite resin and their roles',
            'Classify composites by filler particle size (macrofill, microfill, hybrid, nanofill)',
            'Explain polymerization shrinkage and strategies to manage it',
            'Outline the clinical steps for composite placement using incremental layering',
          ],
          notes: `<h2>Composite Resins</h2>
<h3>Three Components</h3>
<ol>
<li><strong>Organic resin matrix</strong>: Bis-GMA (bisphenol A glycidyl dimethacrylate) or UDMA (urethane dimethacrylate). Provides the polymer backbone on curing.</li>
<li><strong>Inorganic filler</strong>: Quartz, silica, barium glass particles. Provides strength, hardness, wear resistance, and radiopacity. Filler loading: 60–90% by weight.</li>
<li><strong>Coupling agent</strong>: Silane (organosilane). Bonds filler to matrix chemically — prevents water ingress at the interface.</li>
</ol>
<h3>Classification by Filler Particle Size</h3>
<ul>
<li><strong>Macrofill (conventional)</strong>: 10–100 µm. High strength, poor polish, surface roughness → poor aesthetics</li>
<li><strong>Microfill</strong>: 0.04–0.4 µm colloidal silica. Excellent polish/aesthetics; lower strength; for Class III/V anterior</li>
<li><strong>Hybrid</strong>: Mix of macro + micro fillers; best balance of strength and polish; most commonly used clinically</li>
<li><strong>Nanofill</strong>: 5–75 nm particles; excellent polish, high strength — superior for anterior aesthetics</li>
<li><strong>Packable/Condensable</strong>: Higher filler load; handles like amalgam; for Class I/II posterior</li>
<li><strong>Flowable</strong>: Lower filler; low viscosity; liner, cervical lesions, fissure sealant, first layer</li>
</ul>
<h3>Polymerization Shrinkage</h3>
<p>Composite shrinks ~1.5–5% volumetrically on polymerization — the biggest clinical problem. Shrinkage creates cuspal deflection, marginal gaps, microleakage, and postoperative sensitivity.</p>
<p><strong>Management</strong>:</p>
<ul>
<li>Incremental layering technique (max 2mm per increment)</li>
<li>Oblique increments in Class II to reduce C-factor stress</li>
<li>Flowable liner to absorb stress</li>
<li>Soft-start polymerization (ramped light output)</li>
<li>Bulk-fill composites (low-shrinkage formulations with up to 4mm increments)</li>
</ul>
<h3>Light Curing</h3>
<p>Camphorquinone (CQ) is the photoinitiator — absorbs blue light at 468 nm. LED curing lights (wavelength 380–500 nm) are standard. Depth of cure: inversely proportional to filler content and shade (darker = less depth).</p>`,
          keyPoints: [
            'Three parts: Bis-GMA matrix + inorganic filler + silane coupling agent',
            'Hybrid composite: best balance strength + polish — most used clinically',
            'Polymerization shrinkage: 1.5–5% volumetric — managed by incremental layering (2mm max)',
            'Photoinitiator: camphorquinone → absorbs blue light at 468 nm',
            'Microfill: best aesthetics/polish; nanofill: aesthetics + strength',
            'ZOE liners must NOT be used under composite (eugenol inhibits polymerization)',
          ],
          mnemonics: [
            '"Composite = Matrix + Filler + Silane (MFS)"',
            '"MiCro = Micro-fill = Beautiful but weak (Class III only)"',
            '"Shrinkage → Increment → 2 mm max" — golden rule of composite placement',
          ],
          clinicalRelevance: 'Incremental technique minimizes polymerization stress. C-factor (ratio of bonded to unbonded surfaces) should be kept low — deep cavities have high C-factor and need incremental placement. Inadequate curing depth in posterior teeth is a common cause of composite failure.',
          vivaQuestions: [
            { q: 'What are the three components of composite resin and the role of each?', a: '1) Organic resin matrix (Bis-GMA or UDMA) — forms the polymer backbone; 2) Inorganic filler (quartz, silica, barium glass) — provides strength, hardness, radiopacity, and wear resistance; 3) Coupling agent (silane) — chemically bonds the filler to the matrix, preventing interfacial failure and water ingress.' },
            { q: 'What is polymerization shrinkage and how do you minimize it?', a: 'Composite shrinks 1.5–5% by volume during free-radical polymerization as monomers form a polymer network. This creates stresses at the tooth-composite interface causing microleakage, sensitivity, and cusp deflection. Minimized by: incremental layering (≤2mm), oblique placement, flowable liner base, soft-start curing, and bulk-fill formulations.' },
            { q: 'What is C-factor and how does it influence composite placement?', a: 'C-factor (configuration factor) = ratio of bonded cavity surfaces to free (unbonded) surfaces. A high C-factor (deep, box-like Class I cavity) concentrates polymerization shrinkage stress at bonded walls → debonding and sensitivity. Managed by incremental layering and using flowable liner on the floor to reduce bonded surface area per increment.' },
          ],
          relatedTopics: ['dental-cements', 'composite-restoration', 'adhesive-dentistry'],
          preTestQuestions: [
            { id: 'cr-pre1', question: 'The coupling agent in composite resin is:', options: ['Camphorquinone', 'Bis-GMA', 'Silane', 'HEMA'], correctIndex: 2, explanation: 'Silane (organosilane) is the coupling agent in composite resins. It bonds the inorganic filler particles to the organic resin matrix via silanol groups, preventing interfacial failure.' },
            { id: 'cr-pre2', question: 'Which composite type provides the best surface polish and aesthetics?', options: ['Macrofill', 'Hybrid', 'Packable', 'Microfill or Nanofill'], correctIndex: 3, explanation: 'Microfill and nanofill composites have the smallest filler particles (0.04–0.4 µm for microfill; 5–75 nm for nanofill), allowing exceptional surface polish — ideal for anterior aesthetic restorations.' },
            { id: 'cr-pre3', question: 'The maximum recommended increment thickness for composite curing is:', options: ['0.5 mm', '1 mm', '2 mm', '4 mm (all cases)'], correctIndex: 2, explanation: 'Standard composites should be placed in increments of maximum 2mm to ensure adequate curing depth and minimize polymerization shrinkage stress. Bulk-fill composites allow up to 4mm only when specifically formulated.' },
          ],
          postTestQuestions: [
            { id: 'cr-post1', question: 'The photoinitiator in most composite resins is:', options: ['HEMA', 'Bis-GMA', 'Camphorquinone', 'Silane'], correctIndex: 2, explanation: 'Camphorquinone (CQ) is the most common photoinitiator in dental composites, absorbing blue light at approximately 468 nm to initiate free-radical polymerization.' },
            { id: 'cr-post2', question: 'Polymerization shrinkage in composite can cause:', options: ['Fluoride release', 'Marginal microleakage and postoperative sensitivity', 'Self-sealing at margins', 'Improved bond to dentin'], correctIndex: 1, explanation: 'Composite shrinks 1.5–5% on polymerization, creating stress at the tooth-restoration interface → marginal gaps, microleakage, secondary caries, and postoperative sensitivity.' },
            { id: 'cr-post3', question: 'A flowable composite is best used as:', options: ['A bulk fill for Class I cavities', 'A first layer liner to absorb shrinkage stress', 'A core build-up material', 'A luting cement for crowns'], correctIndex: 1, explanation: 'Flowable composites have lower filler content and higher elasticity (low modulus). They are used as a thin liner/first layer to absorb polymerization shrinkage stress before packing with a regular hybrid composite.' },
            { id: 'cr-post4', question: 'What is the C-factor?', options: ['Camphorquinone concentration', 'Ratio of bonded to unbonded cavity surfaces', 'Coefficient of thermal expansion', 'Compressive strength factor'], correctIndex: 1, explanation: 'C-factor (configuration factor) is the ratio of bonded (adhesive) surfaces to free (non-bonded) surfaces in a cavity. A high C-factor increases polymerization shrinkage stress and risk of debonding.' },
            { id: 'cr-post5', question: 'Hybrid composites are most commonly used clinically because:', options: ['They have the best polish of all composites', 'They provide the best balance of strength and polish (macro + micro fillers)', 'They are the cheapest composites', 'They release fluoride'], correctIndex: 1, explanation: 'Hybrid composites combine macrofill particles for strength and microfill particles for polishability, giving the best clinical balance — suitable for both anterior and posterior restorations.' },
          ],
          flashcards: [
            { front: 'Composite 3 components', back: 'Bis-GMA matrix + Inorganic filler + Silane coupling agent' },
            { front: 'Best polishable composite type', back: 'Microfill or Nanofill (smallest filler particles)' },
            { front: 'Hybrid composite advantage', back: 'Best balance: strength (macrofill) + polish (microfill)' },
            { front: 'Polymerization shrinkage', back: '1.5–5% volumetric; managed by ≤2mm increments' },
            { front: 'Camphorquinone', back: 'Photoinitiator; absorbs blue light at 468 nm' },
            { front: 'C-factor', back: 'Bonded surfaces / free surfaces — high = more shrinkage stress' },
          ],
        },
      ],
    },
    {
      id: 'dm-u3',
      title: 'Impression & Laboratory Materials',
      topics: [
        {
          slug: 'impression-materials',
          title: 'Impression Materials',
          shortDescription: 'Alginate, polyether, addition and condensation silicones — setting, accuracy, and selection.',
          difficulty: 'hard',
          estimatedMinutes: 40,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Classify impression materials as rigid or elastic, reversible or irreversible',
            'Describe the composition and setting of alginate',
            'Compare addition silicone vs condensation silicone for accuracy',
            'Select the appropriate impression material for crown, denture, and implant cases',
          ],
          notes: `<h2>Impression Materials</h2>
<h3>Classification</h3>
<table>
<tr><th>Category</th><th>Examples</th></tr>
<tr><td>Rigid (non-elastic) — Irreversible</td><td>Zinc oxide eugenol paste, Plaster of Paris</td></tr>
<tr><td>Rigid (non-elastic) — Reversible</td><td>Impression compound</td></tr>
<tr><td>Elastic — Irreversible</td><td>Alginate (hydrocolloid), Polysulfide, Polyether, Addition silicone, Condensation silicone</td></tr>
<tr><td>Elastic — Reversible</td><td>Agar (hydrocolloid)</td></tr>
</table>
<h3>Alginate (Irreversible Hydrocolloid)</h3>
<p><strong>Composition</strong>: Powder — sodium alginate, calcium sulfate (reactor), trisodium phosphate (retarder), fillers; Water is the liquid.</p>
<p><strong>Setting</strong>: Ca²⁺ displaces Na⁺ from sodium alginate → insoluble calcium alginate gel</p>
<p><strong>W:P ratio</strong>: Lower W:P = stronger, stiffer; higher W:P = weaker but more fluid</p>
<p><strong>Properties</strong>: Biocompatible, easy, cheap, adequate for study models; poor accuracy, cannot electroplate; must be poured immediately (syneresis + imbibition cause dimensional change)</p>
<h3>Addition Silicone (Polyvinyl Siloxane, PVS)</h3>
<p><strong>Setting</strong>: Addition reaction — no by-products; highly accurate</p>
<p><strong>Properties</strong>: <strong>Most accurate elastic impression material</strong>; dimensionally stable for weeks; hydrophobic (needs dry field); excellent for crown, bridge, implant impressions</p>
<p><strong>Contamination</strong>: Latex gloves inhibit setting (platinum catalyst poisoned by sulfur in latex — use vinyl gloves)</p>
<h3>Condensation Silicone</h3>
<p><strong>Setting</strong>: Condensation reaction releases ethanol by-product → dimensional shrinkage (~0.5%)</p>
<p><strong>Properties</strong>: Less accurate than addition silicone; must be poured within 1 hour</p>
<h3>Polyether</h3>
<p>Rigid set; most hydrophilic elastic material; excellent accuracy; short working time; absorbed by water (dimensional change if stored wet). Used when moisture control is difficult.</p>`,
          keyPoints: [
            'Alginate: irreversible hydrocolloid; pour immediately (syneresis/imbibition); for study models only',
            'Addition silicone (PVS): most accurate elastic material; stable for weeks; avoid latex gloves',
            'Condensation silicone: releases ethanol → shrinks; pour within 1 hour',
            'Polyether: most hydrophilic elastic; rigid set; ideal in moist conditions',
            'Agar: reversible elastic — requires specialized water-cooled tray',
            'Latex gloves inhibit PVS setting (sulfur poisons platinum catalyst)',
          ],
          mnemonics: [
            '"Add PVS = Add Nothing" → Addition silicone has NO by-products → most accurate',
            '"Condense = Contracts" → Condensation silicone shrinks (ethanol loss)',
            '"PARE" → Polyether Absorbs in wet → Rinse & pour dry',
          ],
          clinicalRelevance: 'Addition silicone is the gold standard for crown and bridge impressions. PVS should be used with vinyl (not latex) gloves. Alginate impressions must be poured within 10–15 minutes. Polyether is rigid on setting — avoid in deep undercuts as it may lock onto teeth.',
          vivaQuestions: [
            { q: 'Why is addition silicone considered the most accurate impression material?', a: 'Addition silicone (PVS) sets via an addition reaction with no by-products, meaning no dimensional change from released substances. It has excellent detail reproduction, long-term dimensional stability (can be poured days later), and high tear resistance — making it the gold standard for crown and implant-level impressions.' },
            { q: 'Why do latex gloves inhibit addition silicone setting?', a: 'Latex gloves contain sulfur compounds (from rubber vulcanization process) that poison the platinum or palladium catalyst used in addition silicone. The sulfur inactivates the catalyst, preventing polymerization. Vinyl or nitrile gloves must be used when handling PVS impression materials.' },
            { q: 'What is the difference between syneresis and imbibition in alginate?', a: 'Syneresis is the spontaneous loss of water from a gel over time, causing shrinkage and dimensional change. Imbibition is the absorption of water from the environment, causing expansion and distortion. Both affect alginate accuracy, which is why alginate impressions must be poured immediately or stored in 100% humidity for up to 1 hour.' },
          ],
          relatedTopics: ['gypsum-products', 'dental-cements', 'dm-classification'],
          preTestQuestions: [
            { id: 'im-pre1', question: 'Addition silicone is most accurate because:', options: ['It is the most hydrophilic material', 'The setting reaction produces no by-products', 'It can be reversibly softened', 'It releases fluoride on setting'], correctIndex: 1, explanation: 'Addition silicone sets via an addition reaction (polyvinyl siloxane) with no by-products — no dimensional change from released substances. This makes it the most dimensionally stable and accurate elastic impression material.' },
            { id: 'im-pre2', question: 'Alginate impressions should ideally be poured within:', options: ['5 minutes', '10–15 minutes', '1 hour', '24 hours'], correctIndex: 1, explanation: 'Alginate is susceptible to both syneresis (water loss → shrinkage) and imbibition (water absorption → expansion). Pour within 10–15 minutes for best accuracy, or store in 100% humidity for maximum 1 hour.' },
            { id: 'im-pre3', question: 'Which impression material sets by an addition reaction, releasing NO by-products?', options: ['Condensation silicone', 'Alginate', 'Addition silicone (PVS)', 'Polyether'], correctIndex: 2, explanation: 'Addition silicone (polyvinyl siloxane, PVS) sets by an addition reaction, releasing no by-products. Condensation silicone releases ethanol, causing shrinkage.' },
          ],
          postTestQuestions: [
            { id: 'im-post1', question: 'Latex gloves inhibit addition silicone because:', options: ['Latex absorbs the catalyst', 'Sulfur compounds in latex poison the platinum catalyst', 'Latex reacts with the silicone matrix', 'Latex reduces setting time too much'], correctIndex: 1, explanation: 'Sulfur compounds from the latex vulcanization process inactivate (poison) the platinum or palladium catalyst in PVS impression materials, preventing polymerization. Vinyl gloves must be used.' },
            { id: 'im-post2', question: 'The most hydrophilic elastic impression material is:', options: ['Addition silicone', 'Condensation silicone', 'Alginate', 'Polyether'], correctIndex: 3, explanation: 'Polyether is the most hydrophilic elastic impression material, performing well in moist conditions. However, it is rigid on setting (hard to remove from deep undercuts) and absorbs water in storage (causing swelling).' },
            { id: 'im-post3', question: 'Condensation silicone differs from addition silicone primarily because:', options: ['It requires a platinum catalyst', 'It releases ethanol as a by-product causing dimensional shrinkage', 'It is more accurate', 'It is hydrophilic'], correctIndex: 1, explanation: 'Condensation silicone sets by a condensation reaction releasing ethanol as a by-product. This causes dimensional shrinkage (~0.5%), reducing its accuracy compared to addition silicone. Must be poured within 1 hour.' },
            { id: 'im-post4', question: 'Reversible hydrocolloid impression material is:', options: ['Alginate', 'Agar (Agar-agar)', 'Polyether', 'ZOE paste'], correctIndex: 1, explanation: 'Agar is the reversible hydrocolloid — it can be converted between gel and sol states by heating and cooling. It requires a specialized water-cooled tray and was the most accurate elastic material before elastomers became available.' },
            { id: 'im-post5', question: 'Which impression material is most appropriate for an implant-level impression?', options: ['Alginate', 'Condensation silicone', 'Addition silicone (PVS)', 'Zinc oxide eugenol paste'], correctIndex: 2, explanation: 'Addition silicone (PVS) is the material of choice for implant impressions due to its exceptional accuracy, long-term dimensional stability (can be poured days later), and excellent detail reproduction required at the implant interface.' },
          ],
          flashcards: [
            { front: 'Most accurate elastic impression material', back: 'Addition silicone (PVS) — no by-products, dimensionally stable for weeks' },
            { front: 'Why alginate must be poured quickly', back: 'Syneresis (water loss → shrinkage) and imbibition (water gain → expansion) cause distortion' },
            { front: 'Condensation silicone by-product', back: 'Ethanol → causes ~0.5% dimensional shrinkage; pour within 1 hour' },
            { front: 'Latex gloves + PVS', back: 'Sulfur in latex poisons platinum catalyst → inhibits setting; use vinyl gloves' },
            { front: 'Most hydrophilic elastic material', back: 'Polyether — works in moist conditions; rigid set' },
            { front: 'Agar impression material', back: 'Reversible hydrocolloid; requires water-cooled tray; gel ⇌ sol by temperature' },
          ],
        },
        {
          slug: 'gypsum-products',
          title: 'Gypsum Products',
          shortDescription: 'Plaster of Paris, dental stone, die stone — composition, setting reactions, and uses.',
          difficulty: 'medium',
          estimatedMinutes: 25,
          yearTag: 'BDS2',
          highYield: false,
          learningObjectives: [
            'Describe the chemical basis of gypsum products and their setting reaction',
            'Differentiate Type I–IV gypsum products by strength and use',
            'Explain the W:P ratio and its effect on final properties',
            'Identify the setting expansion and how it is controlled',
          ],
          notes: `<h2>Gypsum Products</h2>
<h3>Chemistry</h3>
<p>All gypsum products derive from <strong>calcium sulfate hemihydrate</strong> (CaSO₄ · ½H₂O).</p>
<p><strong>Setting reaction</strong>: CaSO₄ · ½H₂O + 1.5H₂O → CaSO₄ · 2H₂O (calcium sulfate dihydrate = gypsum)</p>
<p>This is an exothermic reaction. The set product is calcium sulfate dihydrate — the same mineral as naturally occurring gypsum (selenite).</p>
<h3>Types (ADA/ISO Classification)</h3>
<ul>
<li><strong>Type I — Impression Plaster</strong>: α-hemihydrate; used as impression material for edentulous patients (historical); W:P ~0.50–0.60</li>
<li><strong>Type II — Model/Laboratory Plaster</strong>: β-hemihydrate; weakest; for mounting, study casts not requiring high accuracy; W:P ~0.45–0.50</li>
<li><strong>Type III — Dental Stone (Orthodontic Stone)</strong>: α-hemihydrate, more regular particles; stronger; W:P ~0.28–0.30; for study models and working casts</li>
<li><strong>Type IV — Die Stone (Improved/High-Strength Stone)</strong>: α-hemihydrate with improved particle packing (calcination under steam); lowest W:P (~0.22–0.24); highest strength; for dies requiring accuracy for fixed prosthetics</li>
<li><strong>Type V — High-Strength, High-Expansion Die Stone</strong>: Modified Type IV with controlled expansion to compensate for casting shrinkage</li>
</ul>
<h3>W:P Ratio</h3>
<p>Lower W:P → less porosity → higher compressive strength → higher hardness. Type IV has the lowest W:P (0.22) → strongest. Type II (plaster) has the highest W:P (~0.50) → weakest.</p>
<h3>Setting Expansion</h3>
<p>Gypsum expands slightly on setting (0.06–0.5%) due to crystal growth pushing outward. Type II expands most; Type IV least (or may have controlled expansion in Type V). Potassium sulfate (K₂SO₄) added as accelerator also reduces expansion.</p>`,
          keyPoints: [
            'All gypsum products are calcium sulfate hemihydrate; set to dihydrate (exothermic)',
            'Type II (plaster): highest W:P, weakest; Type IV (die stone): lowest W:P, strongest',
            'Lower W:P → stronger, less porous, harder gypsum',
            'Setting expansion: 0.06–0.5%; controlled by additives (K₂SO₄)',
            'Type IV die stone is the material of choice for crown and bridge working dies',
          ],
          mnemonics: [
            '"Two to Four: Plaster to Stone to Die" → Type II (plaster) → III (stone) → IV (die stone) = increasing strength',
            '"Lower Water = Longer Life (Stronger)" → lower W:P ratio = stronger gypsum',
          ],
          clinicalRelevance: 'Using the wrong gypsum type leads to inaccurate dies and ill-fitting prosthetics. Type IV die stone must be used for crown preparations to minimize die abrasion during wax-up. Study models use Type III. Plaster contamination in stone mixtures significantly reduces strength.',
          vivaQuestions: [
            { q: 'What is the chemical setting reaction of gypsum?', a: 'Calcium sulfate hemihydrate (CaSO₄ · ½H₂O) reacts with 1.5 water molecules to form calcium sulfate dihydrate (CaSO₄ · 2H₂O — set gypsum). This is an exothermic reaction — hence models feel warm during setting.' },
            { q: 'Why is the W:P ratio critical in gypsum products?', a: 'The W:P ratio determines porosity, strength, and hardness. Extra water (beyond what reacts) evaporates, leaving pores → weaker material. Type IV die stone uses the minimum water needed (W:P ~0.22) → near-zero excess water → maximum density and strength for accurate die production.' },
            { q: 'What is the difference between α-hemihydrate and β-hemihydrate gypsum?', a: 'β-hemihydrate (plaster) is produced by dry calcination — irregular, porous particles requiring more water (high W:P). α-hemihydrate (stone) is produced by autoclaving under steam pressure — denser, more regular particles requiring less water (low W:P), giving a stronger set product.' },
          ],
          relatedTopics: ['impression-materials', 'dental-waxes', 'dental-alloys'],
          preTestQuestions: [
            { id: 'gp-pre1', question: 'Type IV gypsum product (die stone) has the:', options: ['Highest W:P ratio and lowest strength', 'Lowest W:P ratio and highest compressive strength', 'Same W:P as dental stone', 'No setting expansion'], correctIndex: 1, explanation: 'Type IV (high-strength die stone) has the lowest W:P ratio (~0.22), resulting in minimum porosity and maximum compressive strength — making it ideal for crown and bridge working dies.' },
            { id: 'gp-pre2', question: 'The setting reaction of gypsum products is:', options: ['Endothermic, producing calcium sulfate monohydrate', 'Exothermic, CaSO₄·½H₂O + 1.5H₂O → CaSO₄·2H₂O', 'Endothermic, producing calcium alginate', 'Exothermic, releasing CO₂'], correctIndex: 1, explanation: 'Gypsum products set by an exothermic reaction: calcium sulfate hemihydrate + water → calcium sulfate dihydrate (set gypsum). The heat released is why freshly set models feel warm.' },
            { id: 'gp-pre3', question: 'The strongest gypsum product used for crown-preparation dies is:', options: ['Type I impression plaster', 'Type II dental plaster', 'Type III dental stone', 'Type IV high-strength die stone'], correctIndex: 3, explanation: 'Type IV (improved/high-strength dental stone, die stone) is the strongest gypsum product with the lowest W:P ratio. Used for dies in crown and bridge fabrication where accuracy and hardness are critical.' },
          ],
          postTestQuestions: [
            { id: 'gp-post1', question: 'α-hemihydrate differs from β-hemihydrate in that it:', options: ['Requires more water (higher W:P)', 'Has more regular and denser particles, requiring less water', 'Is produced by dry calcination', 'Is used as impression plaster'], correctIndex: 1, explanation: 'α-hemihydrate is produced by autoclaving under steam pressure, forming dense, regular prismatic particles. These pack efficiently and require less water → stronger set. β-hemihydrate (plaster) is made by dry calcination → irregular porous particles → more water needed → weaker.' },
            { id: 'gp-post2', question: 'Setting expansion of gypsum is caused by:', options: ['Water evaporation from the mix', 'Crystal growth during setting pushing outward', 'Contraction of the dihydrate crystals', 'CO₂ release during the reaction'], correctIndex: 1, explanation: 'During setting, calcium sulfate dihydrate crystals grow outward from nuclei, pushing against each other and the mold walls, causing setting expansion of 0.06–0.5%.' },
            { id: 'gp-post3', question: 'Which gypsum type is most appropriate for a study model of dental arches?', options: ['Type I', 'Type II', 'Type III', 'Type V'], correctIndex: 2, explanation: 'Type III dental stone is the standard for study/diagnostic models — it provides adequate strength and accuracy for assessment, while being more economical than Type IV, which is reserved for dies.' },
            { id: 'gp-post4', question: 'Potassium sulfate (K₂SO₄) added to gypsum acts as:', options: ['A retarder', 'An accelerator that also reduces setting expansion', 'A plasticizer', 'A whitening agent'], correctIndex: 1, explanation: 'K₂SO₄ is a chemical accelerator for gypsum, reducing setting time. It also reduces setting expansion by modifying crystal growth — an important quality in die materials.' },
            { id: 'gp-post5', question: 'W:P ratio of Type II dental plaster is approximately:', options: ['0.22', '0.30', '0.50', '0.70'], correctIndex: 2, explanation: 'Type II dental plaster has a W:P ratio of approximately 0.45–0.50 — the highest of all stone types. This high water content results in porous, weaker gypsum.' },
          ],
          flashcards: [
            { front: 'Gypsum setting reaction', back: 'CaSO₄·½H₂O + 1.5H₂O → CaSO₄·2H₂O (exothermic)' },
            { front: 'Type IV die stone W:P ratio', back: '~0.22 — lowest water, highest strength' },
            { front: 'Type II dental plaster W:P', back: '~0.45–0.50 — highest water, weakest gypsum' },
            { front: 'α-hemihydrate vs β-hemihydrate', back: 'α: steam autoclaving → denser, less water; β: dry calcination → porous, more water' },
            { front: 'K₂SO₄ in gypsum', back: 'Accelerator + reduces setting expansion' },
            { front: 'Setting expansion of gypsum', back: '0.06–0.5% — outward crystal growth during setting' },
          ],
        },
        {
          slug: 'dental-waxes',
          title: 'Dental Waxes',
          shortDescription: 'Paraffin, carnauba, pattern wax, boxing wax, bite registration wax — composition and use.',
          difficulty: 'easy',
          estimatedMinutes: 20,
          yearTag: 'BDS2',
          highYield: false,
          learningObjectives: [
            'List the major types of dental wax and their source materials',
            'Describe the thermal properties of wax relevant to clinical use',
            'Identify the correct wax for pattern, impression, and processing applications',
            'Explain flow and thermal expansion of wax and their clinical significance',
          ],
          notes: `<h2>Dental Waxes</h2>
<h3>Classification by Source</h3>
<ul>
<li><strong>Natural waxes</strong>: Paraffin (mineral petroleum origin), Carnauba (plant — from Brazilian palm; highest melting point), Beeswax (animal; for boxing wax)</li>
<li><strong>Synthetic waxes</strong>: Polyethylene wax; added for specific properties</li>
</ul>
<h3>Classification by Use</h3>
<ul>
<li><strong>Pattern waxes</strong>: Inlay wax (Type I — hard; used in mouth on preparation; Type II — soft; used on die outside mouth); Casting wax, baseplate wax (for denture tooth arrangement)</li>
<li><strong>Processing waxes</strong>: Boxing wax (surrounds impression for pouring); Beading/utility wax (adapts trays)</li>
<li><strong>Impression waxes</strong>: Bite registration wax, corrective impression wax</li>
</ul>
<h3>Key Properties</h3>
<ul>
<li><strong>Flow</strong>: Deformation under load at a given temperature; low flow needed in pattern wax to resist distortion during transport</li>
<li><strong>Thermal expansion</strong>: Waxes expand significantly with temperature — large CTE (~300–400 ppm/°C). Inlay wax pattern expansion must be compensated in the casting investment.</li>
<li><strong>Residue</strong>: Wax must burn out completely (no ash) during burnout for precision casting. Achieved at 500–700°C.</li>
<li><strong>Melting range</strong>: Not a fixed point; softens over a range. Higher carnauba content = higher softening range.</li>
</ul>`,
          keyPoints: [
            'Carnauba wax: highest melting point; hardener for other waxes',
            'Paraffin: main ingredient of most pattern waxes; from petroleum',
            'Inlay wax Type I: hard, used at oral temperature; Type II: soft, used on die only',
            'Thermal expansion of wax is very high (~300–400 ppm/°C) — investment compensates',
            'Pattern wax must burn out completely at 500–700°C without residue',
          ],
          mnemonics: [
            '"Carnauba is the KING of Wax — Highest Melting Point"',
            '"Pattern → Process → Impression" — 3 categories of dental waxes',
          ],
          clinicalRelevance: 'Inlay wax distortion during removal from preparation or during transport is the main source of error in indirect restorations. Using hard Type I inlay wax and immediate investment minimizes distortion. Boxing wax ensures the impression is properly enclosed for pouring accurate gypsum models.',
          vivaQuestions: [
            { q: 'What is the role of carnauba wax in dental wax formulations?', a: 'Carnauba wax, derived from the Brazilian palm, has the highest melting point among natural waxes (~84–86°C). When added to softer waxes (e.g., paraffin-based inlay wax), it increases the hardness, melting range, and resistance to flow, reducing the risk of pattern distortion at oral temperatures.' },
            { q: 'Why must inlay wax burn out completely?', a: 'Any wax residue left in the casting mold after burnout contaminates the molten metal, causing porosity, inclusions, and inaccurate fit. Inlay wax must be ash-free after burnout at 500–700°C to ensure a clean, accurate casting investment cavity.' },
          ],
          relatedTopics: ['gypsum-products', 'dental-alloys', 'impression-materials'],
          preTestQuestions: [
            { id: 'dw-pre1', question: 'The wax with the highest melting point in dentistry is:', options: ['Paraffin wax', 'Beeswax', 'Carnauba wax', 'Synthetic polyethylene wax'], correctIndex: 2, explanation: 'Carnauba wax (from the Brazilian palm) has the highest melting point (~84–86°C) among natural dental waxes and is added to other waxes to increase hardness and resistance to flow.' },
            { id: 'dw-pre2', question: 'Inlay wax Type II (soft inlay wax) is used:', options: ['Directly in the patient\'s mouth on the prepared tooth', 'On a die outside the patient\'s mouth', 'Only as boxing wax', 'As a bite registration material'], correctIndex: 1, explanation: 'Type II (soft) inlay wax is used at room temperature for indirect wax-up on a die outside the patient\'s mouth. Type I (hard) is used directly in the mouth.' },
            { id: 'dw-pre3', question: 'Boxing wax is classified as a:', options: ['Pattern wax', 'Processing wax', 'Impression wax', 'Bite registration wax'], correctIndex: 1, explanation: 'Boxing wax is a processing wax used to create a box around the impression before pouring gypsum, to control the shape of the base of the poured model.' },
          ],
          postTestQuestions: [
            { id: 'dw-post1', question: 'The CTE of dental waxes compared to other dental materials is:', options: ['Very low (~11 ppm/°C)', 'Similar to enamel', 'Very high (~300–400 ppm/°C)', 'About the same as GIC'], correctIndex: 2, explanation: 'Dental waxes have an extremely high CTE of approximately 300–400 ppm/°C. This thermal expansion must be compensated by the investment material during casting to produce accurately fitting restorations.' },
            { id: 'dw-post2', question: 'Wax burnout temperature to ensure complete elimination is:', options: ['100–200°C', '300–400°C', '500–700°C', '800–900°C'], correctIndex: 2, explanation: 'Wax patterns are completely eliminated at 500–700°C in a furnace (burnout stage). Higher temperatures may damage the investment mold; lower temperatures may leave wax residue.' },
            { id: 'dw-post3', question: 'Which wax is used to adapt the periphery of an impression tray?', options: ['Inlay wax', 'Boxing wax', 'Utility (beading) wax', 'Baseplate wax'], correctIndex: 2, explanation: 'Utility wax (also called beading wax or periphery wax) is a soft, pliable wax used to adapt the borders of an impression tray, improve border extension, and prevent trauma to soft tissues.' },
            { id: 'dw-post4', question: 'Baseplate wax is used in denture construction for:', options: ['Die patterns for inlays', 'Recording jaw relationships and setting up teeth for trial insertion', 'Boxing impressions', 'Bite registration only'], correctIndex: 1, explanation: 'Baseplate wax (pink/red sheets) is used to make record bases for edentulous patients, set up artificial teeth for trial insertion, and record jaw relationships during denture construction.' },
            { id: 'dw-post5', question: 'Which natural wax comes from petroleum refining?', options: ['Beeswax', 'Carnauba wax', 'Paraffin wax', 'Candelilla wax'], correctIndex: 2, explanation: 'Paraffin wax is a mineral wax derived from petroleum refining. It is the main ingredient in most dental pattern waxes due to its controlled melting range and ability to be blended with other waxes.' },
          ],
          flashcards: [
            { front: 'Carnauba wax source', back: 'Brazilian palm; highest melting point in dental waxes' },
            { front: 'Inlay wax Type I vs Type II', back: 'I: hard, used in mouth; II: soft, used on die outside mouth' },
            { front: 'Boxing wax use', back: 'Encloses impression before pouring model — defines model base shape' },
            { front: 'Wax burnout temperature', back: '500–700°C for complete, ash-free elimination' },
            { front: 'CTE of dental waxes', back: '~300–400 ppm/°C — very high; investment compensates' },
            { front: 'Baseplate wax color', back: 'Pink or red sheets; for denture trial setup and jaw records' },
          ],
        },
        {
          slug: 'dental-ceramics',
          title: 'Dental Ceramics & Porcelain',
          shortDescription: 'Composition, types (PFM, all-ceramic, zirconia), sintering, and failure modes.',
          difficulty: 'hard',
          estimatedMinutes: 40,
          yearTag: 'BDS3',
          highYield: true,
          learningObjectives: [
            'Describe the composition of dental porcelain and its main components',
            'Compare PFM, all-ceramic, and zirconia restorations for strength and aesthetics',
            'Explain why ceramics are brittle and how this affects design',
            'Identify the firing/sintering process for dental ceramics',
          ],
          notes: `<h2>Dental Ceramics & Porcelain</h2>
<h3>Composition of Dental Porcelain</h3>
<ul>
<li><strong>Feldspar</strong> (60%): Potassium feldspar (KAlSi₃O₈) — glass former; provides translucency and basic structure</li>
<li><strong>Silica (Quartz/Cristobalite)</strong> (15–25%): Strengthener; structural filler</li>
<li><strong>Alumina (Al₂O₃)</strong> (3–5%): Increases strength and opacity</li>
<li><strong>Metallic oxides</strong>: Colorants (iron, manganese, cobalt) for shade matching</li>
<li><strong>Opacifiers</strong>: TiO₂, ZrO₂, SnO₂ — to mask the metal substructure in PFM</li>
</ul>
<h3>Types of Dental Ceramics</h3>
<p><strong>1. Porcelain-Fused-to-Metal (PFM)</strong>: Ceramic veneered over metal (gold alloy or base metal) substructure. Metal provides strength; porcelain provides aesthetics. CTE of porcelain must match metal exactly — mismatch causes cracking. Risk: porcelain chipping/fracture.</p>
<p><strong>2. All-Ceramic (Feldspathic)</strong>: Pure porcelain; best aesthetics; low strength; for veneers and thin anterior restorations. Includes Dicor (castable), IPS Empress (leucite-reinforced), IPS e.max (lithium disilicate — high strength 360–400 MPa).</p>
<p><strong>3. Zirconia (ZrO₂)</strong>: Strongest dental ceramic (900–1200 MPa); opaque (poor initial aesthetics but improved with monolithic zirconia grades); transformation toughening mechanism (tetragonal → monoclinic on crack propagation); used for posterior crowns, bridges, implant abutments.</p>
<h3>Sintering/Firing Process</h3>
<p>Ceramic powder mixed with binder → built up in layers → fired in a porcelain furnace under vacuum → sintered (glass particles fuse). Each layer may require separate firing. Over-firing causes over-glaze and opacity; under-firing causes porosity.</p>
<h3>Failure Modes</h3>
<p>Ceramics are brittle (low fracture toughness; no plastic deformation). Failure initiates from surface flaws. Tensile stress causes fracture — ceramics handle compression well but fail in tension. Design: avoid sharp internal angles (stress concentrators); adequate thickness (minimum 1.5mm for PFM porcelain, 0.5mm for veneers).</p>`,
          keyPoints: [
            'Feldspathic porcelain: 60% feldspar, 25% silica, alumina — brittle, best aesthetics',
            'PFM: metal strength + porcelain aesthetics; CTE must match between metal and ceramic',
            'Lithium disilicate (IPS e.max): high-strength all-ceramic; 360–400 MPa; press or CAD/CAM',
            'Zirconia: strongest dental ceramic (~900–1200 MPa); transformation toughening mechanism',
            'Ceramics fail in tension; design must avoid stress concentrators and thin sections',
          ],
          mnemonics: [
            '"Feldspar Forms the Framework" → 60% feldspar = glass matrix of porcelain',
            '"Zirconia = Zero Fracture (almost)" → transformation toughening = unique crack resistance',
            '"PFM = Pretty Face over Metal Muscles" → aesthetics on strength',
          ],
          clinicalRelevance: 'CTE mismatch between PFM porcelain and metal alloy causes chipping — the most common PFM failure. Zirconia requires special adhesive protocols (sandblasting + MDP-based resin cement). Lithium disilicate can be etched with HF acid for resin bonding — unlike zirconia.',
          vivaQuestions: [
            { q: 'What is transformation toughening in zirconia?', a: 'Zirconia exists in tetragonal form (metastable) at room temperature. When a crack propagates and reaches the surface, the stress at the crack tip causes tetragonal zirconia to transform to the monoclinic phase, accompanied by a volume expansion of ~3–5%. This expansion squeezes the crack tip shut, resisting further propagation — a mechanism called transformation toughening, making zirconia the strongest dental ceramic.' },
            { q: 'Why is CTE matching critical in PFM restorations?', a: 'The metal substructure and the veneering porcelain must have closely matched CTEs. During cooling from firing temperature, if the metal contracts more than the porcelain, the porcelain will be in tension and crack. If the metal contracts less, the porcelain will be in compression (generally acceptable). The ideal is slightly more metal contraction, placing the porcelain in slight compression — increasing its resistance to fracture.' },
          ],
          relatedTopics: ['dental-alloys', 'dm-classification', 'adhesive-dentistry'],
          preTestQuestions: [
            { id: 'dc-cer-pre1', question: 'The main component of feldspathic dental porcelain is:', options: ['Silica', 'Alumina', 'Feldspar', 'Zirconia'], correctIndex: 2, explanation: 'Feldspar (potassium feldspar, KAlSi₃O₈) makes up approximately 60% of feldspathic porcelain — it forms the glass matrix, providing translucency and the basic structure of the ceramic.' },
            { id: 'dc-cer-pre2', question: 'The transformation toughening mechanism in zirconia involves:', options: ['Leucite crystal precipitation', 'Tetragonal to monoclinic phase transformation at crack tip', 'Alumina infiltration', 'Lithium disilicate crystallization'], correctIndex: 1, explanation: 'Zirconia\'s unique toughening mechanism involves stress-induced transformation of tetragonal ZrO₂ to monoclinic ZrO₂ at a crack tip, with ~3–5% volume expansion that squeezes the crack shut — making zirconia the toughest dental ceramic.' },
            { id: 'dc-cer-pre3', question: 'The strongest all-ceramic material currently used in dentistry is:', options: ['Feldspathic porcelain', 'Leucite-reinforced ceramic (IPS Empress)', 'Lithium disilicate (IPS e.max)', 'Yttria-stabilized zirconia'], correctIndex: 3, explanation: 'Yttria-stabilized zirconia (Y-TZP) has the highest flexural strength among dental ceramics (900–1200 MPa), due to its polycrystalline structure and transformation toughening mechanism.' },
          ],
          postTestQuestions: [
            { id: 'dc-cer-post1', question: 'Dental ceramics fail primarily under which type of stress?', options: ['Compressive stress', 'Tensile stress (brittle fracture from surface flaws)', 'Shear stress only', 'Creep under sustained load'], correctIndex: 1, explanation: 'Ceramics are brittle materials — they have no plastic deformation. They handle compressive loads well but fail catastrophically in tension. Fractures initiate at surface flaws/cracks where tensile stress is concentrated.' },
            { id: 'dc-cer-post2', question: 'In PFM restorations, porcelain chipping most often results from:', options: ['Fluoride exposure', 'CTE mismatch between metal and porcelain', 'Inadequate sintering temperature', 'Too much alumina in the porcelain'], correctIndex: 1, explanation: 'CTE mismatch is the primary cause of porcelain fracture in PFM restorations. If the metal cools (contracts) differently from the porcelain, residual tensile stresses develop in the porcelain, leading to chipping or fracture.' },
            { id: 'dc-cer-post3', question: 'IPS e.max is a:', options: ['Zirconia restoration system', 'Lithium disilicate ceramic — press or CAD/CAM', 'PFM system', 'Feldspathic veneer only material'], correctIndex: 1, explanation: 'IPS e.max (Ivoclar Vivadent) is a lithium disilicate glass-ceramic with flexural strength of 360–400 MPa. Available as pressable (IPS e.max Press) or machinable blocks (IPS e.max CAD). Used for crowns, veneers, inlays.' },
            { id: 'dc-cer-post4', question: 'Lithium disilicate ceramic (e.max) can be adhesively cemented after treatment with:', options: ['Sandblasting only', 'MDP primer only', '4–9% HF etching + silane coupling agent', 'Phosphoric acid only'], correctIndex: 2, explanation: 'Lithium disilicate has a glass phase that can be etched with 4–9% hydrofluoric acid (HF), creating microporosity for micromechanical interlocking. Silane coupling agent is then applied, and resin cement is used — achieving strong, durable adhesive bonding.' },
            { id: 'dc-cer-post5', question: 'The minimum recommended thickness of porcelain in a PFM crown is:', options: ['0.5 mm', '1.0 mm', '1.5 mm', '2.5 mm'], correctIndex: 2, explanation: 'Veneering porcelain in a PFM crown requires a minimum thickness of approximately 1.5 mm for adequate strength, opacity coverage of the metal opaque, and satisfactory aesthetics. Thinner sections may be translucent (showing metal) or chip easily.' },
          ],
          flashcards: [
            { front: 'Main component of feldspathic porcelain', back: 'Feldspar (~60%) — glass matrix, provides translucency' },
            { front: 'Zirconia toughening mechanism', back: 'Tetragonal → monoclinic transformation at crack tip (expansion = crack arrest)' },
            { front: 'Strongest dental ceramic', back: 'Yttria-stabilized zirconia (Y-TZP) — 900–1200 MPa' },
            { front: 'e.max adhesive protocol', back: 'HF etching + silane + resin cement (glass phase can be etched)' },
            { front: 'PFM failure mode', back: 'Porcelain chipping — from CTE mismatch or inadequate support' },
            { front: 'Lithium disilicate strength', back: '360–400 MPa (vs feldspathic ~60–100 MPa)' },
          ],
        },
        {
          slug: 'dental-alloys',
          title: 'Dental Casting Alloys',
          shortDescription: 'Gold alloys, base metal alloys, wrought alloys — classification, properties, and casting.',
          difficulty: 'medium',
          estimatedMinutes: 30,
          yearTag: 'BDS3',
          highYield: false,
          learningObjectives: [
            'Classify dental casting alloys by noble metal content',
            'Compare gold alloys vs base metal alloys for crowns',
            'Describe the lost-wax casting technique',
            'Identify common defects in dental castings and their causes',
          ],
          notes: `<h2>Dental Casting Alloys</h2>
<h3>Classification (ADA/ISO)</h3>
<ul>
<li><strong>High Noble (HN)</strong>: ≥60% noble metals (Au, Pt, Pd) by weight AND ≥40% gold — best corrosion resistance; most biocompatible; e.g., Type III/IV gold alloys</li>
<li><strong>Noble (N)</strong>: ≥25% noble metals but does not meet High Noble criteria</li>
<li><strong>Predominantly Base Metal (PBM)</strong>: <25% noble metals; Ni-Cr, Co-Cr alloys; cheaper, harder, higher modulus; allergy potential (Ni)</li>
</ul>
<h3>Gold Alloy Types (ADA Specification 5)</h3>
<ul>
<li><strong>Type I (Soft)</strong>: >83% gold; for inlays with minimal stress</li>
<li><strong>Type II (Medium)</strong>: Three-quarter and full crowns</li>
<li><strong>Type III (Hard)</strong>: Most versatile — anterior/posterior crowns, abutments, partial denture clasps</li>
<li><strong>Type IV (Extra-Hard)</strong>: Partial denture frameworks, long-span bridges (can be heat-hardened)</li>
</ul>
<h3>Base Metal Alloys</h3>
<ul>
<li><strong>Nickel-Chromium (Ni-Cr)</strong>: Most common base metal for PFM crowns; high strength; Ni allergy in ~10–12% females; Cr provides corrosion resistance (passive oxide layer)</li>
<li><strong>Cobalt-Chromium (Co-Cr)</strong>: For RPD frameworks; excellent stiffness; biocompatible; no Ni allergy risk</li>
<li><strong>Titanium (Ti, Ti-6Al-4V)</strong>: For implants and implant abutments; excellent biocompatibility (osseointegration); difficult to cast (high melting point, reacts with oxygen)</li>
</ul>
<h3>Lost-Wax Casting Technique</h3>
<ol>
<li>Wax pattern fabrication (inlay wax)</li>
<li>Spruing (attachment of sprue wire to allow metal flow)</li>
<li>Investment (encasing in investment material — gypsum-bonded or phosphate-bonded)</li>
<li>Wax burnout (500–700°C — eliminates wax, leaves mold cavity)</li>
<li>Casting (molten metal forced into mold — centrifugal, pressure, or vacuum casting)</li>
<li>Divestment, finishing, polishing</li>
</ol>`,
          keyPoints: [
            'High Noble: ≥60% noble metals, ≥40% Au — best corrosion resistance and biocompatibility',
            'Type III gold alloy: most versatile — anterior/posterior crowns and bridges',
            'Ni-Cr base metal: high strength, cheaper; Ni allergy risk; used for PFM substructure',
            'Co-Cr: for RPD frameworks; no Ni allergy risk',
            'Lost-wax technique: wax pattern → sprue → invest → burnout → cast',
          ],
          mnemonics: [
            '"High Noble = High Class = Gold + Noble Friends (Pt, Pd)"',
            '"Lost-Wax = WSIBC" → Wax → Sprue → Invest → Burnout → Cast',
          ],
          clinicalRelevance: 'Nickel allergy (10–12% of women) is a key contraindication for Ni-Cr PFM crowns — use Ni-free alloys or all-ceramic alternatives. Co-Cr is the alloy of choice for removable partial denture frameworks. Titanium is mandatory for implants due to its osseointegration capability.',
          vivaQuestions: [
            { q: 'What is the difference between High Noble and Noble dental alloys?', a: 'High Noble alloys contain ≥60% noble metals (Au, Pt, Pd, Ir, Os, Re, Rh, Ru) AND ≥40% gold. They have superior corrosion resistance, biocompatibility, and the best clinical longevity. Noble alloys contain ≥25% noble metals but don\'t meet the High Noble gold content threshold. Predominantly Base Metal alloys have <25% noble metals.' },
            { q: 'Why is nickel a concern in dental alloys?', a: 'Nickel (Ni) is a potent contact allergen — approximately 10–12% of women and 1–3% of men are sensitized to nickel. Using Ni-Cr alloys in patients with nickel sensitivity can cause mucosal inflammation, chronic allergic reactions, and delayed hypersensitivity. Ni-free alternatives (Co-Cr, high-noble gold, zirconia, lithium disilicate) should be used in sensitized patients.' },
          ],
          relatedTopics: ['dental-ceramics', 'dental-waxes', 'gypsum-products'],
          preTestQuestions: [
            { id: 'dall-pre1', question: 'A High Noble alloy must contain at minimum:', options: ['25% noble metals only', '60% noble metals AND 40% gold', '50% cobalt + 50% chromium', '80% nickel + 20% chromium'], correctIndex: 1, explanation: 'ADA/ISO classification: High Noble = ≥60% noble metals (Au, Pt, Pd, and other PGMs) AND ≥40% gold. Both criteria must be met.' },
            { id: 'dall-pre2', question: 'Co-Cr alloy is preferred for removable partial denture frameworks because:', options: ['It contains nickel for strength', 'It is biocompatible, rigid, and has no nickel allergy risk', 'It is cheaper than all other alloys', 'It can be cast with lost-wax at low temperatures'], correctIndex: 1, explanation: 'Cobalt-Chromium (Co-Cr) alloy has excellent rigidity (high elastic modulus), corrosion resistance, and biocompatibility — and importantly, contains no nickel, avoiding Ni allergy issues. These properties make it ideal for RPD frameworks.' },
            { id: 'dall-pre3', question: 'In the lost-wax casting technique, the wax is eliminated during:', options: ['Spruing', 'Investing', 'Burnout (500–700°C furnace stage)', 'Casting'], correctIndex: 2, explanation: 'During burnout (500–700°C), the wax pattern is completely vaporized from the investment mold, leaving a cavity exactly the shape of the wax pattern into which molten metal is cast.' },
          ],
          postTestQuestions: [
            { id: 'dall-post1', question: 'Type IV gold alloy (extra-hard) is used for:', options: ['Simple inlay restorations', 'Full-coverage crowns only', 'RPD frameworks and long-span bridges (can be heat-hardened)', 'Only as orthodontic wire'], correctIndex: 2, explanation: 'Type IV gold alloy is the hardest and strongest gold alloy. It can be age (precipitation) hardened for additional strength and is used for RPD frameworks, complex cast restorations, and long-span bridges requiring high rigidity.' },
            { id: 'dall-post2', question: 'The most common dental casting alloy base metal used for PFM crown substructure is:', options: ['Titanium', 'Cobalt-Chromium', 'Nickel-Chromium', 'Iron-Chromium'], correctIndex: 2, explanation: 'Ni-Cr (nickel-chromium) is the most widely used base metal alloy for PFM crown and bridge substructures due to its high strength, stiffness, and lower cost vs gold alloys.' },
            { id: 'dall-post3', question: 'Titanium is used for dental implants primarily because:', options: ['It has the highest compressive strength', 'Its oxide layer (TiO₂) allows osseointegration and is biocompatible', 'It is inexpensive', 'It can be cast easily with standard techniques'], correctIndex: 1, explanation: 'Titanium forms a stable, passive TiO₂ oxide layer that is highly biocompatible and supports direct bone-to-implant contact (osseointegration). It is excellent for implants despite being difficult to cast.' },
            { id: 'dall-post4', question: 'Nickel allergy is most prevalent in:', options: ['Elderly men', 'Young males', 'Women (10–12% sensitization rate)', 'Children under 12'], correctIndex: 2, explanation: 'Nickel sensitization occurs in approximately 10–12% of women (related to nickel jewelry exposure from ear piercing etc.) and only ~1–3% of men — making Ni-Cr alloys potentially problematic for a significant portion of female dental patients.' },
            { id: 'dall-post5', question: 'Porosity in a dental casting most commonly results from:', options: ['Too much gold content', 'Incomplete wax burnout or incorrect casting temperature', 'Overpolishing', 'Using Type IV gold instead of Type III'], correctIndex: 1, explanation: 'Casting porosity (voids in the restoration) is most often caused by incomplete wax burnout (wax residue), incorrect metal temperature, improper casting technique (trapped gas), or investment breakdown — all of which leave gas or voids in the set metal.' },
          ],
          flashcards: [
            { front: 'High Noble alloy criteria', back: '≥60% noble metals AND ≥40% gold' },
            { front: 'Type III gold alloy use', back: 'Most versatile: full crowns, anterior/posterior restorations' },
            { front: 'Ni-Cr alloy concern', back: 'Nickel allergy (10–12% of women) — use Ni-free alternatives' },
            { front: 'Co-Cr use in dentistry', back: 'RPD frameworks; no Ni allergy risk; high rigidity' },
            { front: 'Lost-wax casting sequence', back: 'Wax pattern → Sprue → Invest → Burnout → Cast → Divest → Finish' },
            { front: 'Titanium in dentistry', back: 'Dental implants — TiO₂ layer enables osseointegration' },
          ],
        },
        {
          slug: 'adhesive-dentistry',
          title: 'Adhesive Dentistry & Bonding Agents',
          shortDescription: 'Enamel and dentin bonding mechanisms, generations of bonding systems, and clinical protocol.',
          difficulty: 'hard',
          estimatedMinutes: 40,
          yearTag: 'BDS2',
          highYield: true,
          learningObjectives: [
            'Describe the hybrid layer and its formation in dentin bonding',
            'Differentiate etch-and-rinse, self-etch, and universal adhesive systems',
            'Explain the smear layer and its management in different bonding strategies',
            'Identify the steps in the total-etch bonding technique',
          ],
          notes: `<h2>Adhesive Dentistry & Bonding Agents</h2>
<h3>Enamel Bonding</h3>
<p>Enamel bonding is established by phosphoric acid etching (30–40% H₃PO₄ for 15–30 sec) → creates microporosities in enamel → resin monomer (primer/adhesive) flows in → polymerizes → micromechanical interlocking. Bond strength: 17–25 MPa.</p>
<h3>Dentin Bonding — The Smear Layer</h3>
<p>Cutting dentin creates a smear layer — a 1–2 µm layer of ground dentin debris, bacteria, and dentinal fluid covering the tubule openings. It must either be removed (total-etch) or modified (self-etch) before bonding.</p>
<h3>The Hybrid Layer (Resin-Dentin Interface)</h3>
<p>After acid etching of dentin, collagen fibers are exposed. Primer (containing HEMA) infiltrates and surrounds the wet collagen. Adhesive resin then polymerizes around the primer — creating a composite of resin + collagen = <strong>hybrid layer</strong> (coined by Nakabayashi). This is the foundation of dentin bonding.</p>
<h3>Generations/Strategies of Bonding Systems</h3>
<ul>
<li><strong>Generations 1–3 (historical)</strong>: Low bond strength, largely abandoned</li>
<li><strong>Generation 4 (3-step total etch)</strong>: Etch (phosphoric acid) → Prime → Bond. Highest bond strength (~20–25 MPa dentin). Gold standard. Technique-sensitive (wet dentin required).</li>
<li><strong>Generation 5 (2-step total etch)</strong>: Etch → Prime + Bond combined. Slightly lower bond strength but easier.</li>
<li><strong>Generation 6 (2-step self-etch)</strong>: Self-etch primer (acidic monomer — no rinse) → Bond. No smear layer removal. Weaker enamel bond.</li>
<li><strong>Generation 7 (1-step self-etch / all-in-one)</strong>: All components in one bottle; lowest technique sensitivity; weakest bond strength.</li>
<li><strong>Universal adhesives (8th generation)</strong>: Can be used total-etch, self-etch, or selective-etch mode. Contain 10-MDP (methacryloyloxydecyl dihydrogen phosphate) for chemical bonding to dentin minerals.</li>
</ul>
<h3>Key Concepts</h3>
<ul>
<li><strong>Wet bonding technique</strong>: Dentin must remain moist after acid etching — dry collapse of collagen network prevents resin infiltration → weak bond</li>
<li><strong>Selective enamel etching</strong>: Etch only enamel with phosphoric acid before applying self-etch system → better enamel bond without over-etching dentin</li>
<li><strong>10-MDP</strong>: Functional monomer in universal adhesives; forms chemical bond with calcium in hydroxyapatite (like GIC) in addition to micromechanical retention</li>
</ul>`,
          keyPoints: [
            'Hybrid layer: resin-infiltrated collagen after dentin etching — foundation of dentin bonding',
            'Total-etch (4th gen, 3-step): highest bond strength; wet bonding required after phosphoric acid etch',
            '1-step all-in-one (7th gen): lowest technique sensitivity; lowest bond strength',
            'Universal adhesives: can work in all modes; 10-MDP provides chemical adhesion',
            'Smear layer: removed by acid etch (total-etch) or modified/incorporated (self-etch)',
            'Enamel bond: phosphoric acid etching → micromechanical interlocking; 17–25 MPa',
          ],
          mnemonics: [
            '"Etch → Prime → Bond" = 3-step = Generation 4 (Gold Standard)',
            '"Wet Dentin = Winning Dentin" → must keep dentin moist after total-etch for hybrid layer formation',
            '"Self-etch = Simple but Sacrifices Strength" → easier but lower bond especially on enamel',
          ],
          clinicalRelevance: 'Over-drying dentin after phosphoric acid etching collapses the collagen network — primer cannot penetrate → weak, failed bond. Selective enamel etching with self-etch systems improves enamel bond without compromising dentin. 10-MDP in universal adhesives provides durability via chemical bonding at the nanolayer.',
          vivaQuestions: [
            { q: 'What is the hybrid layer and how is it formed?', a: 'The hybrid layer is a 1–5 µm thick zone of resin-infiltrated collagen at the dentin surface, described by Nakabayashi. It forms when: 1) Phosphoric acid etching removes the smear layer and partially demineralizes dentin, exposing collagen fibers; 2) HEMA-containing primer infiltrates the wet collagen network; 3) Adhesive resin polymerizes within the primer-infiltrated collagen. The resulting resin-collagen composite (hybrid layer) micro-mechanically interlocks the composite to dentin.' },
            { q: 'Why is wet bonding critical in total-etch adhesive systems?', a: 'After phosphoric acid etching, dentin collagen is exposed and held expanded by water. If over-dried, the collagen fibers collapse and tangle together, preventing monomer infiltration. The collapsed collagen network cannot be re-expanded adequately, leaving a gap between the adhesive and dentin → weak bond, nanoleakage, and postoperative sensitivity. Dentin must remain visibly moist (not wet/puddled) for optimal monomer infiltration.' },
          ],
          relatedTopics: ['composite-resins', 'dental-cements', 'composite-restoration'],
          preTestQuestions: [
            { id: 'ad-pre1', question: 'The hybrid layer is formed by:', options: ['Phosphoric acid bonding to enamel hydroxyapatite', 'Resin infiltration into acid-etched and exposed collagen of dentin', 'GIC polyacrylate chelation with calcium', 'Silane coupling to the filler surface'], correctIndex: 1, explanation: 'The hybrid layer (coined by Nakabayashi) forms when resin monomers infiltrate the demineralized, collagen-exposed dentin surface after acid etching, creating a resin-collagen composite interlocking zone.' },
            { id: 'ad-pre2', question: 'The smear layer in dentin is:', options: ['A natural layer of calcium phosphate', '1–2 µm layer of cut dentin debris and bacteria over tubule openings', 'The peritubular dentin', 'The hybrid layer'], correctIndex: 1, explanation: 'The smear layer is a 1–2 µm thin layer of ground dentinal debris, fluid, and bacteria created by cutting/drilling dentin. It plugs dentinal tubules and must be either removed (total-etch) or modified (self-etch) for effective bonding.' },
            { id: 'ad-pre3', question: 'Total-etch 3-step (Generation 4) bonding provides the highest bond strength because:', options: ['No primer is used', 'Phosphoric acid completely removes the smear layer and maximally exposes collagen for resin infiltration', 'Only one bottle is used', 'It does not require wet dentin'], correctIndex: 1, explanation: '3-step total-etch systems remove the smear layer completely with phosphoric acid, then separately prime (HEMA + solvent) and apply adhesive resin — allowing maximum control and optimal hybrid layer formation → highest bond strength.' },
          ],
          postTestQuestions: [
            { id: 'ad-post1', question: '10-MDP in universal adhesives provides:', options: ['UV light curing initiation', 'Chemical bonding to calcium in hydroxyapatite (in addition to micromechanical interlocking)', 'Fluoride release', 'Anti-microbial activity'], correctIndex: 1, explanation: '10-MDP (methacryloyloxydecyl dihydrogen phosphate) is a functional phosphate monomer that chemically bonds to calcium in dentin hydroxyapatite via an ionic exchange at the nanolayer, providing an additional chemical bonding mechanism beyond the micromechanical hybrid layer.' },
            { id: 'ad-post2', question: 'In a self-etch adhesive system, the smear layer is:', options: ['Completely removed before bonding', 'Modified and incorporated into the bonded interface (not removed)', 'Left in place and bonded over without modification', 'Treated with phosphoric acid first'], correctIndex: 1, explanation: 'Self-etch adhesives contain acidic monomers that partially dissolve (modify) the smear layer but do not rinse it away — the smear layer is incorporated into the hybrid layer. This reduces sensitivity but produces slightly lower bond strength than total-etch.' },
            { id: 'ad-post3', question: 'Over-drying dentin after total-etch phosphoric acid etching leads to:', options: ['Better composite adhesion', 'Collagen fiber collapse → poor resin infiltration → weak bond', 'Faster hybrid layer formation', 'Reduced postoperative sensitivity'], correctIndex: 1, explanation: 'Over-drying post-etching collapses the collagen network. Collapsed collagen prevents primer/resin infiltration → incomplete hybrid layer → weak, incomplete bond → postoperative sensitivity and early restoration failure.' },
            { id: 'ad-post4', question: 'Selective enamel etching with a self-etch system means:', options: ['Etching dentin but not enamel', 'Applying phosphoric acid only to enamel margins before self-etch primer', 'Using self-etch primer on enamel only', 'Etching with self-etch acid, then rinsing only the enamel'], correctIndex: 1, explanation: 'Selective enamel etching: apply 37% phosphoric acid only to enamel margins (15–30 sec), rinse, then apply self-etch primer to the whole preparation. This overcomes the weakness of self-etch systems on uncut enamel, while avoiding over-etching of dentin.' },
            { id: 'ad-post5', question: 'Phosphoric acid etching of enamel creates bond via:', options: ['Chemical reaction with fluoride', 'Micromechanical interlocking in created microporosities', 'Collagen hybridization', 'Chelation with calcium'], correctIndex: 1, explanation: 'Phosphoric acid (30–40%) dissolves the inter-rod enamel selectively, creating a honeycomb-like microporosity pattern. Resin flows into these porosities and polymerizes → purely micromechanical interlocking (not chemical bonding on enamel).' },
          ],
          flashcards: [
            { front: 'Hybrid layer', back: 'Resin-infiltrated collagen at dentin surface; foundation of dentin bonding (Nakabayashi)' },
            { front: '3-step total-etch sequence', back: 'Phosphoric acid etch → Primer (HEMA) → Bond separately; highest strength' },
            { front: 'Wet bonding — why?', back: 'Keeps collagen expanded after etching so resin can infiltrate; drying collapses collagen' },
            { front: '10-MDP function', back: 'Chemical bond with calcium in hydroxyapatite — used in universal adhesives' },
            { front: 'Self-etch vs total-etch enamel bond', back: 'Total-etch stronger on enamel; self-etch better on dentin (less technique sensitive)' },
            { front: 'Smear layer definition', back: '1–2 µm cut dentin debris + bacteria; removed (total-etch) or modified (self-etch)' },
          ],
        },
      ],
    },
  ],
};
