import { Subject } from "./subjects";

export const biochemistrySubject: Subject = {
  slug: "biochemistry",
  title: "Biochemistry",
  units: [
    {
      id: "bio-u1",
      title: "Biomolecules & Enzymes",
      topics: [
        {
          slug: "amino-acids-proteins",
          title: "Amino Acids & Proteins",
          shortDescription: "Classification of amino acids, protein structure levels, collagen synthesis and scurvy — core dental biochemistry.",
          difficulty: "medium",
          estimatedMinutes: 40,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Classify the 20 standard amino acids and list the essential ones",
            "Describe the four levels of protein structure with examples",
            "Explain collagen synthesis and the role of Vitamin C",
            "Link collagen defects to scurvy and Ehlers-Danlos syndrome",
          ],
          notes: `<h2>Amino Acids</h2>
<p>Amino acids are the building blocks of proteins, each having an amino group (–NH₂), carboxyl group (–COOH), and a variable side chain (R group). All standard amino acids are in the <strong>L-configuration</strong>.</p>
<h3>Classification by R Group</h3>
<ul>
  <li><strong>Non-polar (hydrophobic)</strong>: Gly, Ala, Val, Leu, Ile, Pro, Phe, Trp, Met</li>
  <li><strong>Polar uncharged</strong>: Ser, Thr, Cys, Tyr, Asn, Gln</li>
  <li><strong>Acidic (negatively charged)</strong>: Asp, Glu</li>
  <li><strong>Basic (positively charged)</strong>: Lys, Arg, His</li>
</ul>
<h3>Essential Amino Acids</h3>
<p>Mnemonic: <strong>PVT TIM HaLL</strong> = Phenylalanine, Valine, Threonine, Tryptophan, Isoleucine, Methionine, Histidine, Arginine (conditionally), Leucine, Lysine.</p>
<h3>Protein Structure</h3>
<ol>
  <li><strong>Primary structure</strong>: sequence of amino acids via peptide bonds; determined by DNA</li>
  <li><strong>Secondary structure</strong>: α-helix (right-handed, stabilised by H-bonds) and β-pleated sheet</li>
  <li><strong>Tertiary structure</strong>: 3D folding; stabilised by H-bonds, disulphide bridges, hydrophobic interactions, ionic bonds</li>
  <li><strong>Quaternary structure</strong>: multiple polypeptide chains; e.g., haemoglobin (α₂β₂)</li>
</ol>
<h3>Collagen — The Most Abundant Protein in the Body</h3>
<p>Collagen is the major structural protein of connective tissue, bone, skin, tendons, and dental tissues (dentine, cementum, PDL). Key features:</p>
<ul>
  <li><strong>Glycine every 3rd residue</strong> (Gly-X-Y repeating tripeptide): glycine's small side chain is essential for the tight triple helix</li>
  <li>X and Y positions often contain <strong>proline</strong> and <strong>hydroxyproline</strong></li>
  <li>Triple helix structure: three α-chains wound around each other</li>
  <li><strong>Hydroxylation of proline and lysine</strong>: requires <strong>Vitamin C (ascorbic acid)</strong> as cofactor for prolyl hydroxylase and lysyl hydroxylase</li>
  <li><strong>Scurvy</strong>: Vitamin C deficiency → inadequate hydroxylation → unstable collagen → perifollicular haemorrhages, gingival bleeding, loose teeth, poor wound healing</li>
  <li>Cross-linking of collagen fibres: requires <strong>copper</strong> and <strong>lysyl oxidase</strong>; copper deficiency (Menkes disease) causes lax ligaments</li>
</ul>
<h3>Collagen Types in Oral Tissues</h3>
<table border="1" cellpadding="4">
  <tr><th>Type</th><th>Location</th></tr>
  <tr><td>Type I</td><td>Bone, dentine, cementum, PDL, skin (most abundant)</td></tr>
  <tr><td>Type III</td><td>PDL, gingiva, blood vessel walls</td></tr>
  <tr><td>Type IV</td><td>Basement membranes</td></tr>
</table>
<h3>Haemoglobin Structure</h3>
<p>HbA (adult) = α₂β₂. HbF (fetal) = α₂γ₂ — higher O₂ affinity due to reduced interaction with 2,3-BPG. HbS (sickle cell) = single amino acid substitution Glu→Val at position 6 of β-chain, causing polymerisation when deoxygenated and sickle-shaped RBCs.</p>`,
          keyPoints: [
            "Essential amino acids: PVT TIM HaLL (10 including conditionally essential arginine)",
            "Glycine every 3rd residue in collagen — essential for triple helix formation",
            "Vitamin C required for prolyl/lysyl hydroxylation of collagen — deficiency causes scurvy",
            "Scurvy dental signs: gingival bleeding, loose teeth, poor wound healing",
            "HbS = Glu6Val substitution in β-globin — sickle cell anaemia",
          ],
          mnemonics: [
            "PVT TIM HaLL for essential amino acids: Phenylalanine, Valine, Threonine, Tryptophan, Isoleucine, Methionine, Histidine, Arginine, Leucine, Lysine",
            "SCURVY needs C for collagen: Scurvy = no Vitamin C → no Collagen hydroxylation → Gingival bleeding, Unhealed wounds, Rapid tooth loss, Vitamin deficiency",
          ],
          clinicalRelevance: "Vitamin C deficiency (scurvy) presents to the dentist with haemorrhagic swollen gingivae, loose teeth, and poor wound healing — particularly in alcoholics and elderly patients on poor diets. Enquire about diet history. Collagen disorders like Ehlers-Danlos syndrome cause hypermobile joints, fragile skin, and periodontitis due to defective connective tissue.",
          vivaQuestions: [
            { q: "Why is Vitamin C essential for collagen synthesis?", a: "Vitamin C (ascorbic acid) is a cofactor for prolyl hydroxylase and lysyl hydroxylase enzymes, which add hydroxyl groups to proline and lysine residues in procollagen chains. Hydroxyproline is essential for stabilising the collagen triple helix through hydrogen bonding between chains. Without hydroxylation, the triple helix is unstable and breaks down at body temperature, resulting in defective collagen. Additionally, hydroxylysine is required for the cross-linking between collagen molecules that gives tensile strength. Hence, Vitamin C deficiency causes scurvy — with gingival bleeding, perifollicular haemorrhages, loose teeth, and impaired wound healing." },
            { q: "Describe the structure of collagen and the steps in its synthesis.", a: "Collagen synthesis occurs in several stages: (1) genes encode pre-pro-α chains; (2) translation on rough ER ribosomes produces pre-pro-α chains; (3) signal peptide removed → pro-α chains; (4) hydroxylation of proline and lysine by prolyl/lysyl hydroxylases (requires Vitamin C and oxygen); (5) glycosylation of hydroxylysine residues; (6) three pro-α chains assemble via C-terminal propeptides and form triple helix = procollagen; (7) procollagen secreted from cell → extracellular space; (8) procollagen peptidases remove N- and C-terminal propeptides → tropocollagen; (9) tropocollagen self-assembles into fibrils; (10) lysyl oxidase (requires copper) cross-links fibrils → mature collagen fibre." },
            { q: "What are the dental manifestations of scurvy?", a: "Scurvy (Vitamin C deficiency) has characteristic oral and dental manifestations: haemorrhagic, swollen, spongy gingivae (especially interdental papillae) that bleed easily; perifollicular haemorrhages around hair follicles on skin; loosening and eventual loss of teeth due to failure of collagen in the periodontium and cementum; poor wound healing; petechiae on oral mucosa; corkscrew hairs. The condition is rare in developed countries but still seen in elderly patients with poor diet, alcoholics, infants on formula without supplementation, and persons with malabsorption syndromes." },
            { q: "What is denaturation of proteins?", a: "Denaturation is the disruption of secondary, tertiary, and quaternary protein structure without breaking peptide bonds (primary structure intact). Denaturing agents include heat (increases kinetic energy → disrupts H-bonds and hydrophobic interactions), extremes of pH (alter ionic bonds and charge), heavy metals (form coordinate bonds with sulphydryl groups), organic solvents (compete for H-bonds), and detergents (disrupt hydrophobic interactions). Denaturation is usually irreversible. It destroys enzyme activity and protein function. Clinically relevant: autoclaving at 121°C denatures protein-based prion particles (though complete inactivation requires extended time); alcohol-based hand sanitisers denature bacterial proteins." },
            { q: "Explain the Ninhydrin reaction and its significance.", a: "The ninhydrin reaction is a colorimetric test for amino acids and proteins. When ninhydrin reacts with primary α-amino acids, it produces a purple-blue colour (Ruhemann's purple) due to the reaction with the free α-amino group. Proline and hydroxyproline (secondary amines — imino acids) give a yellow colour. The test is used in: paper chromatography to detect and quantify amino acids, urine testing for aminoaciduria, and forensic applications. In clinical biochemistry, elevated urinary amino acids (aminoaciduria) with specific patterns diagnose inborn errors of metabolism such as phenylketonuria (phenylalanine), cystinuria, and Hartnup disease." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "bio-aa-pre1", question: "Which amino acid must be present at every third position in collagen?", options: ["Proline", "Hydroxyproline", "Glycine", "Lysine"], correctIndex: 2, explanation: "Glycine (smallest amino acid, R=H) must occupy every third position (Gly-X-Y) in the collagen α-chain to fit into the centre of the triple helix." },
            { id: "bio-aa-pre2", question: "Vitamin C deficiency causes scurvy primarily because of impaired:", options: ["DNA synthesis", "Prolyl and lysyl hydroxylation in collagen synthesis", "Amino acid absorption", "Disulphide bond formation"], correctIndex: 1, explanation: "Vitamin C is a cofactor for prolyl hydroxylase and lysyl hydroxylase — required for hydroxylation of proline and lysine in collagen. Without this, triple helix is unstable → scurvy." },
            { id: "bio-aa-pre3", question: "HbS differs from HbA by which amino acid substitution?", options: ["Val→Glu at position 6 of α-chain", "Glu→Val at position 6 of β-chain", "Gly→Ala at position 6 of β-chain", "Lys→Glu at position 6 of α-chain"], correctIndex: 1, explanation: "Sickle cell anaemia (HbS): glutamate (Glu, charged) is replaced by valine (Val, hydrophobic) at position 6 of the β-globin chain — causing hydrophobic interactions and polymerisation when deoxygenated." },
          ],
          postTestQuestions: [
            { id: "bio-aa-post1", question: "Collagen cross-linking requires which mineral?", options: ["Iron", "Zinc", "Copper", "Magnesium"], correctIndex: 2, explanation: "Copper is required for lysyl oxidase, which oxidises lysine and hydroxylysine to form cross-links between collagen molecules. Copper deficiency (Menkes disease) causes lax ligaments and skin fragility." },
            { id: "bio-aa-post2", question: "Which level of protein structure is disrupted in denaturation?", options: ["Primary structure only", "Secondary, tertiary and quaternary (NOT primary)", "Only quaternary", "Only secondary and tertiary"], correctIndex: 1, explanation: "Denaturation disrupts non-covalent interactions (H-bonds, hydrophobic) affecting secondary, tertiary and quaternary structure. Peptide bonds (primary structure) are NOT broken." },
            { id: "bio-aa-post3", question: "Ninhydrin gives a yellow colour with which amino acid?", options: ["Glycine", "Lysine", "Proline", "Alanine"], correctIndex: 2, explanation: "Proline and hydroxyproline are imino acids (secondary amines). Ninhydrin reacts with them to give yellow colour, while primary amino acids give purple-blue (Ruhemann's purple)." },
            { id: "bio-aa-post4", question: "Type I collagen is found in which oral tissue?", options: ["Enamel", "Pulp only", "Dentine, cementum, PDL", "Salivary glands"], correctIndex: 2, explanation: "Type I collagen is the major structural collagen in dentine, cementum, PDL, and alveolar bone — all the tooth-supporting structures." },
            { id: "bio-aa-post5", question: "HbF has higher O₂ affinity than HbA because:", options: ["It has α₄ chains", "γ-chains interact less with 2,3-BPG than β-chains", "It contains more iron", "It is present in adults at higher levels"], correctIndex: 1, explanation: "HbF (α₂γ₂) has γ-chains instead of β-chains. The γ-chains have reduced affinity for 2,3-BPG compared to β-chains, meaning HbF binds O₂ more tightly — facilitating O₂ transfer from maternal to fetal blood." },
          ],
          flashcards: [
            { front: "Essential amino acids mnemonic?", back: "PVT TIM HaLL: Phe, Val, Thr, Trp, Ile, Met, His, Arg (conditional), Leu, Lys" },
            { front: "Vitamin C role in collagen synthesis?", back: "Cofactor for prolyl and lysyl hydroxylase — hydroxyproline stabilises triple helix" },
            { front: "Glycine in collagen?", back: "Every 3rd residue — smallest amino acid (R=H) fits into centre of triple helix" },
            { front: "Copper function in collagen?", back: "Required for lysyl oxidase — cross-links collagen fibrils for tensile strength" },
            { front: "HbS mutation?", back: "Glu→Val at position 6 of β-globin chain — polymerises when deoxygenated" },
          ],
        },
        {
          slug: "enzyme-kinetics-inhibition",
          title: "Enzyme Kinetics & Inhibition",
          shortDescription: "Michaelis-Menten kinetics, enzyme inhibition types, isoenzymes and diagnostic enzymes in blood.",
          difficulty: "hard",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Explain the Michaelis-Menten equation and what Km means",
            "Differentiate competitive from non-competitive inhibition using Lineweaver-Burk plots",
            "List clinically important isoenzymes and their diagnostic use",
            "Identify enzyme cofactors important for dental biochemistry",
          ],
          notes: `<h2>Enzymes</h2>
<p>Enzymes are biological catalysts (mostly proteins) that lower the activation energy of reactions without being consumed. They are highly specific (one enzyme-one substrate) and are not altered by the reaction.</p>
<h3>Enzyme Components</h3>
<ul>
  <li><strong>Apoenzyme</strong>: protein component</li>
  <li><strong>Cofactor</strong>: non-protein component (metal ion or coenzyme)</li>
  <li><strong>Holoenzyme</strong> = apoenzyme + cofactor (fully active enzyme)</li>
  <li><strong>Coenzymes</strong>: organic cofactors; often derived from B vitamins — NAD⁺/NADH (B3/niacin), FAD/FADH₂ (B2/riboflavin), CoA (B5/pantothenic acid), PLP (B6/pyridoxine), TPP (B1/thiamine), biotin (B7)</li>
</ul>
<h3>Michaelis-Menten Kinetics</h3>
<p>The rate of enzyme-catalysed reactions follows: <strong>v = Vmax × [S] / (Km + [S])</strong></p>
<ul>
  <li><strong>Vmax</strong>: maximum velocity (enzyme fully saturated with substrate)</li>
  <li><strong>Km</strong> (Michaelis constant): substrate concentration at which v = ½ Vmax; inversely related to enzyme-substrate affinity (low Km = high affinity)</li>
  <li><strong>Lineweaver-Burk plot</strong> (double reciprocal): plots 1/v vs 1/[S]; y-intercept = 1/Vmax; x-intercept = -1/Km</li>
</ul>
<h3>Enzyme Inhibition</h3>
<table border="1" cellpadding="4">
  <tr><th>Type</th><th>Mechanism</th><th>Effect on Km</th><th>Effect on Vmax</th><th>Example</th></tr>
  <tr><td>Competitive</td><td>Inhibitor competes with substrate for active site</td><td>Increases (apparent)</td><td>No change</td><td>Statins inhibit HMG-CoA reductase (competes with HMG-CoA); methotrexate inhibits DHFR</td></tr>
  <tr><td>Non-competitive</td><td>Binds allosteric site; active site shape unchanged but enzyme activity reduced</td><td>No change</td><td>Decreases</td><td>Aspirin irreversibly inhibits COX (acetylates active site — actually irreversible inhibitor)</td></tr>
  <tr><td>Uncompetitive</td><td>Binds only enzyme-substrate complex</td><td>Decreases</td><td>Decreases</td><td>Rare clinically</td></tr>
  <tr><td>Irreversible</td><td>Covalent modification of enzyme</td><td>N/A</td><td>N/A</td><td>Aspirin acetylates COX; organophosphates inhibit acetylcholinesterase</td></tr>
</table>
<h3>Isoenzymes</h3>
<p>Isoenzymes are different molecular forms of the same enzyme, catalysing the same reaction but with different physical/chemical properties. Clinically important:</p>
<ul>
  <li><strong>Lactate dehydrogenase (LDH)</strong>: 5 isoforms (LDH1–5); LDH1 (H₄) = heart muscle/RBC; LDH5 (M₄) = liver/skeletal muscle; elevated LDH1:LDH2 ratio = myocardial infarction (historically)</li>
  <li><strong>Creatine kinase (CK)</strong>: CK-MM = skeletal muscle; CK-MB = heart; CK-BB = brain; CK-MB elevation = acute MI (gold standard before troponin)</li>
  <li><strong>Alkaline phosphatase (ALP)</strong>: bone (osteoblastic activity), liver, placenta, intestine; elevated in Paget's disease of bone, liver disease, hyperparathyroidism</li>
  <li><strong>Amylase</strong>: salivary (S-type) and pancreatic (P-type) isoforms; total amylase elevated in pancreatitis and parotitis</li>
</ul>
<h3>Regulation of Enzyme Activity</h3>
<ul>
  <li>Allosteric regulation: AMP activates phosphofructokinase-1; ATP inhibits it</li>
  <li>Covalent modification: phosphorylation/dephosphorylation (e.g., glycogen phosphorylase activated by phosphorylation)</li>
  <li>Zymogen activation: pepsinogen→pepsin (low pH); trypsinogen→trypsin (enterokinase)</li>
  <li>Gene induction/repression: enzyme synthesis regulated at transcription level</li>
</ul>`,
          keyPoints: [
            "Km = [S] at ½ Vmax; low Km = high affinity; Competitive inhibition raises apparent Km (Vmax unchanged)",
            "Non-competitive inhibition reduces Vmax without changing Km",
            "CK-MB elevation = myocardial infarction; LDH1:LDH2 reversal = MI",
            "Aspirin irreversibly acetylates COX (cyclooxygenase) — hence antiplatelet effect lasts platelet lifetime (7–10 days)",
            "Isoenzyme pattern of ALP: bone elevation in Paget's disease; liver elevation in biliary obstruction",
          ],
          mnemonics: [
            "Competitive changes Km, Non-competitive changes Vmax: CKNV = Competitive Km, Non-competitive Vmax",
            "CK-MB for MI, LDH1 for heart (H₄ = 4 Heart subunits): MB = Myocardial Band",
          ],
          clinicalRelevance: "Amylase (salivary isoform) elevation is seen in parotitis (mumps or parotid gland disease) as well as pancreatitis. In dentistry, knowing that amylase begins starch digestion in the mouth is relevant. Aspirin's irreversible COX inhibition means dentists must assess bleeding risk in patients taking aspirin — platelets cannot synthesise new COX and remain inhibited for their 7–10-day lifespan.",
          vivaQuestions: [
            { q: "What is Km and what does it tell you about an enzyme?", a: "Km (Michaelis constant) is the substrate concentration at which the enzyme velocity (v) equals half the maximum velocity (Vmax). It is a measure of the affinity between enzyme and substrate: a low Km means the enzyme achieves half-maximal velocity at a low substrate concentration, indicating high affinity. A high Km indicates low affinity. Competitive inhibitors increase the apparent Km (enzyme appears to have lower affinity in the presence of inhibitor) while leaving Vmax unchanged, because with enough substrate, the inhibitor can be displaced. Non-competitive inhibitors reduce Vmax without affecting Km." },
            { q: "How does aspirin inhibit COX and what are the pharmacological consequences?", a: "Aspirin (acetylsalicylic acid) irreversibly inhibits cyclooxygenase (COX-1 and COX-2) by acetylating a serine residue at the active site, permanently inactivating the enzyme. COX converts arachidonic acid to prostaglandins, thromboxane A₂ (TXA₂), and prostacyclin (PGI₂). Inhibition of COX-1 in platelets prevents TXA₂ synthesis, which is a potent platelet aggregator and vasoconstrictor — this is the basis of aspirin's antiplatelet effect. Since platelets are anucleate and cannot synthesise new COX, the inhibition lasts the platelet's lifetime (7–10 days). At higher doses, aspirin has anti-inflammatory and antipyretic effects via COX-2 inhibition in inflamed tissues." },
            { q: "Describe the Lineweaver-Burk plot and how it differentiates inhibitor types.", a: "The Lineweaver-Burk plot (double reciprocal plot) plots 1/v (y-axis) vs 1/[S] (x-axis). A straight line is obtained with: y-intercept = 1/Vmax; x-intercept = -1/Km; slope = Km/Vmax. In competitive inhibition: Km increases (x-intercept shifts towards origin = less negative) but Vmax unchanged (y-intercept unchanged). The line rotates around the y-intercept. In non-competitive inhibition: Vmax decreases (y-intercept increases) but Km unchanged (x-intercept unchanged). The line shifts parallel. In uncompetitive inhibition: both Km and Vmax decrease proportionally (parallel shift)." },
            { q: "Name clinically important isoenzymes and their diagnostic significance.", a: "CK isoforms: CK-MM (skeletal muscle), CK-MB (cardiac muscle — elevated in acute MI, rises 4-8h after MI, peaks 24h, normalises 48-72h), CK-BB (brain — elevated in cerebral infarction). Troponin T/I have now largely replaced CK-MB for MI diagnosis. LDH isoforms: LDH1 (H₄, heart/RBC), LDH5 (M₄, liver/skeletal muscle). LDH1:LDH2 ratio reversal ('flipped') in MI. ALP isoforms: bone isoform elevated by osteoblastic activity (Paget's disease, bone metastases); liver isoform elevated in cholestasis. Amylase: salivary (S-type) elevated in parotitis, pancreatic (P-type) in pancreatitis." },
            { q: "What are coenzymes and how are they derived?", a: "Coenzymes are organic non-protein cofactors that are essential for enzyme activity. Most coenzymes are derived from water-soluble B vitamins: NAD⁺/NADH derived from B3 (niacin) — accepts/donates electrons in oxidation/reduction reactions; FAD/FADH₂ derived from B2 (riboflavin) — electron carrier; Coenzyme A (CoA) derived from B5 (pantothenic acid) — carries acyl groups; Pyridoxal phosphate (PLP) derived from B6 (pyridoxine) — transamination reactions; Thiamine pyrophosphate (TPP) derived from B1 (thiamine) — decarboxylation of α-keto acids; Biotin derived from B7 — carboxylation reactions; Tetrahydrofolate from folate — one-carbon transfers." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "bio-enz-pre1", question: "Competitive inhibition of an enzyme results in:", options: ["Increased Vmax, unchanged Km", "Decreased Vmax, unchanged Km", "Increased apparent Km, unchanged Vmax", "Decreased both Km and Vmax"], correctIndex: 2, explanation: "Competitive inhibitors compete with substrate for the active site — they increase apparent Km (lower apparent affinity) but Vmax remains achievable with excess substrate." },
            { id: "bio-enz-pre2", question: "CK-MB elevation in blood indicates:", options: ["Liver damage", "Skeletal muscle damage", "Myocardial infarction", "Pancreatitis"], correctIndex: 2, explanation: "CK-MB is the cardiac-specific isoform of creatine kinase. Elevation (especially CK-MB >5% of total CK) indicates myocardial infarction." },
            { id: "bio-enz-pre3", question: "Which B vitamin is the precursor to NAD⁺?", options: ["B1 (thiamine)", "B2 (riboflavin)", "B3 (niacin)", "B6 (pyridoxine)"], correctIndex: 2, explanation: "NAD⁺ (nicotinamide adenine dinucleotide) is derived from niacin (B3/nicotinic acid). Niacin deficiency causes pellagra — the 4Ds: diarrhoea, dermatitis, dementia, death." },
          ],
          postTestQuestions: [
            { id: "bio-enz-post1", question: "In the Lineweaver-Burk plot, non-competitive inhibition shows:", options: ["Changed x-intercept, same y-intercept", "Same x-intercept, changed y-intercept", "Both intercepts unchanged", "Parallel line with different slope"], correctIndex: 1, explanation: "Non-competitive inhibition reduces Vmax (changed y-intercept = 1/Vmax increases) without affecting Km (x-intercept = -1/Km unchanged)." },
            { id: "bio-enz-post2", question: "ALP elevation specifically from bone is seen in:", options: ["Viral hepatitis", "Obstructive jaundice", "Paget's disease of bone", "Renal failure"], correctIndex: 2, explanation: "The bone isoform of ALP (from osteoblasts) is dramatically elevated in Paget's disease due to intense osteoblastic activity. ALP is also elevated in liver disease but different isoforms." },
            { id: "bio-enz-post3", question: "Aspirin's antiplatelet effect lasts for:", options: ["24 hours", "3–5 days", "7–10 days (platelet lifespan)", "14 days"], correctIndex: 2, explanation: "Aspirin irreversibly inhibits COX. Platelets are anucleate (cannot make new COX), so the inhibition lasts their entire lifespan of 7–10 days." },
            { id: "bio-enz-post4", question: "Which coenzyme carries acyl groups in metabolism?", options: ["NAD⁺", "FAD", "Coenzyme A (CoA)", "Thiamine pyrophosphate (TPP)"], correctIndex: 2, explanation: "Coenzyme A (CoA), derived from pantothenic acid (B5), forms thioester bonds with acyl groups — key in fatty acid oxidation (acetyl-CoA) and the TCA cycle." },
            { id: "bio-enz-post5", question: "Pepsinogen is activated to pepsin by:", options: ["Trypsin", "Enterokinase", "Low pH (stomach acid)", "Bile salts"], correctIndex: 2, explanation: "Pepsinogen (zymogen) is activated to pepsin by low pH (stomach acid, HCl) and by pepsin itself (autocatalytic activation). This protects the stomach wall from self-digestion." },
          ],
          flashcards: [
            { front: "Km meaning?", back: "[S] at ½ Vmax — low Km = high enzyme-substrate affinity" },
            { front: "Competitive inhibition effect?", back: "Increases apparent Km; Vmax UNCHANGED — overcome by excess substrate" },
            { front: "CK-MB elevated in?", back: "Acute myocardial infarction (rises 4–8h, peaks 24h)" },
            { front: "Aspirin COX inhibition — reversible or irreversible?", back: "IRREVERSIBLE — acetylates serine at active site; antiplatelet effect lasts platelet lifetime (7–10 days)" },
            { front: "NAD⁺ is derived from which vitamin?", back: "B3 (niacin/nicotinic acid) — deficiency causes pellagra (4Ds)" },
          ],
        },
      ],
    },
    {
      id: "bio-u2",
      title: "Carbohydrate & Lipid Metabolism",
      topics: [
        {
          slug: "glycolysis-tca-cycle",
          title: "Glycolysis & TCA Cycle",
          shortDescription: "Ten steps of glycolysis, pyruvate fate, Krebs cycle, oxidative phosphorylation and ATP yield from glucose.",
          difficulty: "hard",
          estimatedMinutes: 55,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe glycolysis: substrates, products, key enzymes and ATP yield",
            "Explain the fate of pyruvate under aerobic and anaerobic conditions",
            "Outline the TCA cycle: entry, reactions, and energy yield",
            "Calculate ATP yield from complete oxidation of one glucose molecule",
          ],
          notes: `<h2>Glycolysis</h2>
<p>Glycolysis occurs in the <strong>cytoplasm</strong> of all cells. It converts <strong>1 glucose (6C) → 2 pyruvate (3C)</strong>, generating a net yield of 2 ATP and 2 NADH.</p>
<h3>Key Enzymes of Glycolysis (Irreversible Steps)</h3>
<ol>
  <li><strong>Hexokinase (glucokinase in liver)</strong>: Step 1 — glucose → glucose-6-phosphate; irreversible; inhibited by G-6-P (hexokinase)</li>
  <li><strong>Phosphofructokinase-1 (PFK-1)</strong>: Step 3 — fructose-6-P → fructose-1,6-bisphosphate; <strong>rate-limiting/commitment step</strong>; stimulated by AMP, F-2,6-BP, insulin; inhibited by ATP, citrate, glucagon</li>
  <li><strong>Pyruvate kinase</strong>: Step 10 — phosphoenolpyruvate → pyruvate; irreversible; inhibited by ATP, acetyl-CoA, glucagon; stimulated by F-1,6-BP</li>
</ol>
<h3>Net Yield of Glycolysis</h3>
<p>2 ATP consumed (steps 1 and 3), 4 ATP produced (steps 7 and 10), 2 NADH produced (step 6). Net = 2 ATP + 2 NADH + 2 pyruvate.</p>
<h3>Fate of Pyruvate</h3>
<ul>
  <li><strong>Aerobic conditions</strong>: pyruvate → acetyl-CoA (by pyruvate dehydrogenase complex — irreversible) + CO₂ + NADH; enters TCA cycle</li>
  <li><strong>Anaerobic conditions</strong>: pyruvate → lactate (by lactate dehydrogenase); regenerates NAD⁺ allowing glycolysis to continue; dental plaque bacteria (streptococci) use this pathway, producing lactic acid that demineralises enamel</li>
</ul>
<h3>TCA Cycle (Krebs Cycle / Citric Acid Cycle)</h3>
<p>Occurs in the <strong>mitochondrial matrix</strong>. Entry: acetyl-CoA (2C) + oxaloacetate (4C) → citrate (6C). Cyclic pathway regenerating oxaloacetate.</p>
<h3>Energy Yield per Turn of TCA Cycle (from 1 acetyl-CoA)</h3>
<ul>
  <li>3 NADH (steps 3, 4, 8)</li>
  <li>1 FADH₂ (step 6)</li>
  <li>1 GTP (step 5 — succinyl-CoA → succinate = substrate-level phosphorylation)</li>
</ul>
<h3>Key TCA Enzymes</h3>
<ul>
  <li><strong>Citrate synthase</strong>: acetyl-CoA + oxaloacetate → citrate (regulated by ATP, NADH)</li>
  <li><strong>Isocitrate dehydrogenase</strong>: rate-limiting step of TCA; activated by ADP; inhibited by ATP, NADH</li>
  <li><strong>α-Ketoglutarate dehydrogenase</strong>: requires TPP (thiamine), FAD, NAD⁺, lipoamide, CoA</li>
</ul>
<h3>Oxidative Phosphorylation</h3>
<p>Electron transport chain (ETC) in inner mitochondrial membrane: NADH → Complex I → CoQ → Complex III → Cytochrome c → Complex IV (cytochrome c oxidase) → O₂. FADH₂ enters at Complex II.</p>
<p>ATP yields: NADH = 2.5 ATP; FADH₂ = 1.5 ATP. Total ATP from 1 glucose (aerobic) = approximately <strong>30–32 ATP</strong>.</p>
<h3>Pasteur Effect & Warburg Effect</h3>
<p><strong>Pasteur effect</strong>: O₂ inhibits glycolysis (aerobic respiration preferred). <strong>Warburg effect</strong>: cancer cells use aerobic glycolysis (glycolysis even in O₂ presence) — high lactate production for biosynthesis.</p>`,
          keyPoints: [
            "PFK-1 is the rate-limiting, commitment step of glycolysis — stimulated by AMP, inhibited by ATP",
            "Net glycolysis yield: 2 ATP + 2 NADH + 2 pyruvate per glucose",
            "Anaerobic: pyruvate → lactate; dental plaque bacteria produce lactic acid → enamel demineralisation",
            "TCA cycle per acetyl-CoA: 3 NADH + 1 FADH₂ + 1 GTP",
            "Total aerobic ATP from glucose: 30–32 ATP (NADH=2.5 ATP; FADH₂=1.5 ATP)",
          ],
          mnemonics: [
            "PFK-1 is regulated: PIK = PFK-1 Increased by AMP (low energy) and Insulin; inhibited by ATP and Citrate (PKAC = PFK-1 Killed by ATP and Citrate)",
            "TCA yield per turn: 3 NADH + 1 FADH₂ + 1 GTP = remember '3-1-1' (three NADH, one FADH₂, one GTP)",
          ],
          clinicalRelevance: "Dental caries is caused by acid produced by glycolysis in oral bacteria (primarily Streptococcus mutans) fermenting dietary sugars via anaerobic glycolysis → lactate → drops oral pH below 5.5 → hydroxyapatite dissolution. Understanding glycolysis regulation helps explain why frequent sugar consumption is more cariogenic than total sugar intake — each feeding episode triggers a new bout of acid production.",
          vivaQuestions: [
            { q: "What is the rate-limiting step of glycolysis and how is it regulated?", a: "Phosphofructokinase-1 (PFK-1), catalysing the conversion of fructose-6-phosphate to fructose-1,6-bisphosphate (step 3), is the rate-limiting and committed step of glycolysis. It is allosterically regulated: activated by AMP (low energy state — stimulates glycolysis to produce ATP), ADP, inorganic phosphate, and fructose-2,6-bisphosphate (which is elevated by insulin); inhibited by ATP (high energy state), citrate (TCA cycle intermediates, indicating sufficient acetyl-CoA), and H⁺ (acidosis). In the liver, glucagon inhibits PFK-1 via reduced fructose-2,6-bisphosphate during fasting." },
            { q: "How does anaerobic glycolysis relate to dental caries?", a: "Oral bacteria, particularly Streptococcus mutans, are facultative anaerobes that can perform anaerobic glycolysis. When dietary sugars (especially sucrose) enter dental plaque, bacteria ferment them through glycolysis. Under the low-oxygen environment of plaque, pyruvate is reduced to lactate by lactate dehydrogenase, regenerating NAD⁺ for continued glycolysis. The lactic acid produced drops the plaque pH below 5.5 (critical pH for enamel hydroxyapatite dissolution). This is described by the Stephan curve — the pH drop after a sugar exposure. Frequent sugar intake prolongs the time below critical pH, increasing caries risk." },
            { q: "Describe the oxidative phosphorylation process and the effect of inhibitors.", a: "Oxidative phosphorylation uses the proton gradient generated by the ETC to synthesise ATP via ATP synthase (chemiosmotic theory, Mitchell). The ETC transports electrons from NADH and FADH₂ through four complexes (I, II, III, IV) to molecular O₂, pumping H⁺ across the inner mitochondrial membrane into the intermembrane space. The resulting electrochemical gradient (proton motive force) drives H⁺ back through ATP synthase (Complex V) → ATP synthesis. Important inhibitors: rotenone (Complex I), antimycin A (Complex III), cyanide/CO/azide (Complex IV — inhibit cytochrome c oxidase), oligomycin (ATP synthase). Uncouplers (DNP, thermogenin in brown fat) allow H⁺ to flow back without ATP synthesis — energy released as heat." },
            { q: "What is the Warburg effect and its clinical significance?", a: "The Warburg effect describes the phenomenon in cancer cells of preferential use of aerobic glycolysis (high glucose uptake + lactate production) even in the presence of oxygen. This seems counterproductive (less ATP per glucose than oxidative phosphorylation) but provides cancer cells with: (1) rapid energy production despite slower per-molecule yield, (2) intermediates for biosynthesis of nucleotides, amino acids, and lipids required for rapid proliferation, (3) NAD⁺ regeneration via lactate dehydrogenase. Clinically, the Warburg effect is exploited in PET scanning — F-18-fluorodeoxyglucose (FDG-PET) detects high glucose uptake in tumours, used for staging oral cancers and detecting metastases." },
            { q: "Describe the role of pyruvate dehydrogenase complex and its cofactors.", a: "Pyruvate dehydrogenase complex (PDC) irreversibly converts pyruvate (3C) to acetyl-CoA (2C) + CO₂ + NADH, linking glycolysis to the TCA cycle. It is a multienzyme complex requiring five cofactors: TPP (thiamine pyrophosphate, from B1), lipoamide, CoA (from B5/pantothenic acid), FAD (from B2/riboflavin), and NAD⁺ (from B3/niacin). PDC is regulated by: activation by AMP, CoA, NAD⁺, pyruvate; inhibition by NADH, acetyl-CoA, ATP. PDC deficiency (thiamine deficiency = beriberi/Wernicke's) causes pyruvate accumulation, reduced acetyl-CoA, and impaired neurological function, as the brain relies on glucose oxidation." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "bio-gly-pre1", question: "The rate-limiting enzyme of glycolysis is:", options: ["Hexokinase", "Phosphoglucose isomerase", "Phosphofructokinase-1 (PFK-1)", "Pyruvate kinase"], correctIndex: 2, explanation: "PFK-1 catalyses the irreversible committed step (fructose-6-P → F-1,6-bisP) and is the rate-limiting, key regulatory enzyme of glycolysis." },
            { id: "bio-gly-pre2", question: "Under anaerobic conditions, pyruvate is converted to:", options: ["Acetyl-CoA", "Oxaloacetate", "Lactate", "Succinate"], correctIndex: 2, explanation: "Anaerobically, pyruvate → lactate (by LDH) to regenerate NAD⁺. In dental plaque bacteria, this produces lactic acid causing enamel demineralisation." },
            { id: "bio-gly-pre3", question: "Per turn of the TCA cycle, how many NADH are produced?", options: ["1", "2", "3", "4"], correctIndex: 2, explanation: "The TCA cycle produces 3 NADH per turn (at isocitrate dehydrogenase, α-ketoglutarate dehydrogenase, and malate dehydrogenase steps)." },
          ],
          postTestQuestions: [
            { id: "bio-gly-post1", question: "Total ATP yield from complete aerobic oxidation of one glucose is approximately:", options: ["8 ATP", "18 ATP", "30–32 ATP", "38 ATP"], correctIndex: 2, explanation: "Modern calculations give 30–32 ATP per glucose aerobically (accounting for actual P/O ratios: NADH=2.5, FADH₂=1.5 ATP). Earlier textbooks stated 36–38 ATP." },
            { id: "bio-gly-post2", question: "Cyanide poisoning causes cellular death by inhibiting:", options: ["Complex I of ETC", "Complex III of ETC", "Complex IV (cytochrome c oxidase)", "ATP synthase (Complex V)"], correctIndex: 2, explanation: "Cyanide, azide, and carbon monoxide all inhibit cytochrome c oxidase (Complex IV) — blocking electron transfer to O₂, shutting down oxidative phosphorylation." },
            { id: "bio-gly-post3", question: "Pyruvate dehydrogenase requires which B vitamin cofactor?", options: ["B2 (riboflavin)", "B3 (niacin)", "B1 (thiamine) as TPP", "B6 (pyridoxine)"], correctIndex: 2, explanation: "Pyruvate dehydrogenase requires TPP (thiamine pyrophosphate) derived from B1. B1 deficiency (beriberi) impairs PDH activity — pyruvate accumulates." },
            { id: "bio-gly-post4", question: "PFK-1 is inhibited by which molecule?", options: ["AMP", "Fructose-2,6-bisphosphate", "ATP", "Insulin"], correctIndex: 2, explanation: "ATP (high energy state) allosterically inhibits PFK-1 — slowing glycolysis when energy is sufficient. AMP activates it." },
            { id: "bio-gly-post5", question: "The Warburg effect in cancer cells refers to:", options: ["Increased mitochondrial ATP production", "Use of aerobic glycolysis (glycolysis + lactate even with O₂)", "Enhanced fatty acid oxidation", "Increased glutamine oxidation"], correctIndex: 1, explanation: "Warburg effect: cancer cells use aerobic glycolysis — high glucose uptake with lactate production even when O₂ is available. Exploited in FDG-PET scanning for tumour detection." },
          ],
          flashcards: [
            { front: "PFK-1 — stimulated by?", back: "AMP, fructose-2,6-bisphosphate, insulin (low energy/high insulin states)" },
            { front: "Net glycolysis yield per glucose?", back: "2 ATP + 2 NADH + 2 pyruvate" },
            { front: "Dental caries connection to glycolysis?", back: "S. mutans → anaerobic glycolysis → lactic acid → pH <5.5 → enamel demineralisation" },
            { front: "TCA cycle yield per acetyl-CoA?", back: "3 NADH + 1 FADH₂ + 1 GTP" },
            { front: "Cyanide inhibits?", back: "Complex IV (cytochrome c oxidase) of ETC → blocks O₂ reduction → ATP synthesis stops" },
          ],
        },
        {
          slug: "lipid-metabolism-cholesterol",
          title: "Lipid Metabolism & Cholesterol",
          shortDescription: "Fatty acid synthesis, beta-oxidation, ketone bodies, cholesterol synthesis and lipoprotein classification.",
          difficulty: "hard",
          estimatedMinutes: 50,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe fatty acid synthesis including the rate-limiting enzyme",
            "Explain beta-oxidation and calculate ATP yield from palmitate",
            "Describe cholesterol synthesis and the site of statin action",
            "Classify lipoproteins and their clinical significance",
          ],
          notes: `<h2>Fatty Acid Synthesis</h2>
<p>Occurs in the <strong>cytoplasm</strong> (cytosol). Raw material: acetyl-CoA (from mitochondria, transported as citrate). Rate-limiting enzyme: <strong>acetyl-CoA carboxylase (ACC)</strong> — converts acetyl-CoA to malonyl-CoA using biotin as cofactor. Activated by insulin, citrate; inhibited by glucagon, palmitoyl-CoA.</p>
<p>Fatty acid synthase (FAS) complex builds the chain two carbons at a time, using NADPH (from HMP/pentose phosphate pathway) as reducing power. End product: <strong>palmitate (16C saturated FA)</strong>.</p>
<h3>Beta-Oxidation of Fatty Acids</h3>
<p>Occurs in <strong>mitochondria</strong>. Fatty acids transported into mitochondria by the <strong>carnitine shuttle</strong> (carnitine palmitoyl transferase I — inhibited by malonyl-CoA to prevent futile cycle). Each round of β-oxidation removes 2C as acetyl-CoA, producing 1 FADH₂ + 1 NADH.</p>
<p>ATP yield from palmitate (16C): 7 rounds of β-oxidation → 8 acetyl-CoA + 7 FADH₂ + 7 NADH. Total: 106 ATP net.</p>
<h3>Ketone Bodies</h3>
<p>Synthesised in liver mitochondria from acetyl-CoA during starvation or uncontrolled diabetes (insufficient oxaloacetate to condense with acetyl-CoA). Types: acetoacetate, β-hydroxybutyrate (main circulating form), acetone (breathed out — fruity odour in DKA). Utilised by: brain, heart, skeletal muscle, kidney (NOT liver — liver lacks thiophorase). Diabetic ketoacidosis (DKA): uncontrolled T1DM → excessive ketone production → metabolic acidosis → Kussmaul breathing (deep rapid).</p>
<h3>Cholesterol Synthesis</h3>
<p>Occurs primarily in the <strong>liver</strong> (and intestine, adrenal gland). Rate-limiting enzyme: <strong>HMG-CoA reductase</strong> (converts HMG-CoA to mevalonate). Statins inhibit HMG-CoA reductase competitively → decrease cholesterol synthesis → upregulate LDL receptors → lower plasma LDL.</p>
<p>Cholesterol is the precursor for: bile acids, steroid hormones (cortisol, aldosterone, testosterone, oestrogen), Vitamin D, cell membranes.</p>
<h3>Lipoproteins</h3>
<table border="1" cellpadding="4">
  <tr><th>Lipoprotein</th><th>Origin</th><th>Function</th><th>Main ApoProt</th></tr>
  <tr><td>Chylomicrons</td><td>Intestine</td><td>Dietary fat → peripheral tissues</td><td>ApoB-48, ApoC-II, ApoE</td></tr>
  <tr><td>VLDL</td><td>Liver</td><td>Endogenous TG → peripheral</td><td>ApoB-100, ApoC-II, ApoE</td></tr>
  <tr><td>IDL</td><td>VLDL remnant</td><td>Intermediate</td><td>ApoB-100, ApoE</td></tr>
  <tr><td>LDL</td><td>IDL</td><td>Cholesterol → cells; "bad"</td><td>ApoB-100</td></tr>
  <tr><td>HDL</td><td>Liver/intestine</td><td>Reverse cholesterol transport; "good"</td><td>ApoA-1</td></tr>
</table>
<p><strong>Familial hypercholesterolaemia</strong>: LDL receptor mutation → elevated LDL → premature atherosclerosis + xanthomas + xanthelasmas + arcus corneae.</p>`,
          keyPoints: [
            "Rate-limiting enzyme of FA synthesis = acetyl-CoA carboxylase (ACC) — requires biotin",
            "Rate-limiting enzyme of cholesterol synthesis = HMG-CoA reductase — target of statins",
            "Carnitine shuttle transports fatty acids into mitochondria for β-oxidation",
            "LDL = bad cholesterol (ApoB-100); HDL = good cholesterol (ApoA-1)",
            "Ketone bodies produced in liver; used by brain in starvation; NOT used by liver",
          ],
          mnemonics: [
            "HMG-CoA reductase Inhibited by Statins: HMGR = H-M-G-R = Hmm, Must Get Reduced cholesterol — statins block this",
            "Fat synthesis in cytoplasm (outside), fat oxidation in mitochondria (inside): SOCI = Synthesis Outside, Catabolism Inside",
          ],
          clinicalRelevance: "Statins are among the most commonly prescribed drugs worldwide. In dentistry, statin users may have drug interactions (e.g., some statins are metabolised by CYP3A4, which can be inhibited by erythromycin and azole antifungals used in dentistry — increasing statin toxicity risk). Ketone body breath (fruity acetone smell) in a patient suggests uncontrolled diabetes — a red flag before dental treatment.",
          vivaQuestions: [
            { q: "What is the rate-limiting step of fatty acid synthesis and how is it regulated?", a: "Acetyl-CoA carboxylase (ACC) catalyses the rate-limiting step: carboxylation of acetyl-CoA to malonyl-CoA, using biotin as a cofactor and ATP. ACC is regulated by: activation by insulin (promotes dephosphorylation/activation of ACC), citrate (allosteric activator indicating sufficient acetyl-CoA), and carbohydrate feeding; inhibition by glucagon (promotes phosphorylation/inactivation), palmitoyl-CoA (product inhibition), and fasting. Malonyl-CoA also inhibits carnitine palmitoyl transferase-I (CPT-I) — preventing fatty acids from entering mitochondria for β-oxidation when synthesis is active (prevents futile cycle)." },
            { q: "How do statins lower cholesterol levels?", a: "Statins (e.g., atorvastatin, rosuvastatin, simvastatin) are competitive inhibitors of HMG-CoA reductase, the rate-limiting enzyme of the mevalonate pathway for cholesterol synthesis in the liver. By inhibiting HMG-CoA reductase, statins reduce intracellular cholesterol synthesis. The reduced intracellular cholesterol causes upregulation of LDL receptors on hepatocytes, which increases clearance of LDL from the plasma. The net result is a significant reduction in plasma LDL-cholesterol (by 30–50%) and modest increases in HDL and reductions in triglycerides. Statins also have pleiotropic anti-inflammatory effects on vessel walls independent of cholesterol lowering." },
            { q: "Describe ketone body synthesis and when it occurs.", a: "Ketone bodies (acetoacetate, β-hydroxybutyrate, acetone) are synthesised in liver mitochondria from acetyl-CoA via HMG-CoA synthase and HMG-CoA lyase. This pathway is activated when acetyl-CoA production (from fatty acid β-oxidation) exceeds oxaloacetate availability for the TCA cycle — which occurs during: prolonged fasting/starvation (low carbohydrate, high fat oxidation), uncontrolled type 1 diabetes mellitus (insulin deficiency → excess fatty acid mobilisation), and low-carbohydrate diets. Ketone bodies are exported to peripheral tissues (heart, skeletal muscle, kidney, and importantly, the brain during prolonged starvation) where they are oxidised for energy. The liver itself cannot use ketone bodies as it lacks succinyl-CoA transferase (thiophorase)." },
            { q: "What is familial hypercholesterolaemia and its dental relevance?", a: "Familial hypercholesterolaemia (FH) is an autosomal dominant disorder caused by mutations in the LDL receptor gene (chromosome 19). The LDL receptor normally removes LDL from plasma; in FH, reduced receptor activity leads to markedly elevated plasma LDL. Clinical features: premature cardiovascular disease (angina, MI before age 40–50), xanthomas (lipid deposits in tendons, especially Achilles), xanthelasmas (around eyes), arcus corneae (grey ring around cornea). Dental relevance: patients with FH are often on statins — dentists using erythromycin or fluconazole (CYP3A4 inhibitors) may increase simvastatin/lovastatin levels, risking myopathy. Ensure medical history includes FH and current lipid-lowering medications." },
            { q: "What is the role of NADPH in fatty acid synthesis?", a: "NADPH is the reducing coenzyme required for fatty acid synthesis — each 2-carbon addition cycle requires 2 NADPH molecules. The main sources of cytoplasmic NADPH are: (1) pentose phosphate pathway (HMP shunt) — glucose-6-phosphate dehydrogenase and 6-phosphogluconate dehydrogenase reactions; (2) malic enzyme — malate → pyruvate; (3) isocitrate dehydrogenase (cytoplasmic). NADPH is also required for cholesterol synthesis, steroid synthesis, and the respiratory burst of phagocytes (NADPH oxidase produces superoxide). G6PD deficiency (X-linked, common in India and Africa) impairs NADPH production, causing haemolytic anaemia when exposed to oxidant drugs (dapsone, primaquine) used in dentistry." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "bio-lip-pre1", question: "The rate-limiting enzyme of cholesterol synthesis is:", options: ["HMG-CoA synthase", "HMG-CoA reductase", "Mevalonate kinase", "Squalene synthase"], correctIndex: 1, explanation: "HMG-CoA reductase (converts HMG-CoA to mevalonate) is the rate-limiting enzyme and the target of statins." },
            { id: "bio-lip-pre2", question: "Which lipoprotein is known as 'good cholesterol'?", options: ["LDL (ApoB-100)", "VLDL", "HDL (ApoA-1)", "Chylomicrons"], correctIndex: 2, explanation: "HDL performs reverse cholesterol transport (peripheral → liver) and is inversely associated with cardiovascular disease risk — 'good cholesterol'. Main apoprotein: ApoA-1." },
            { id: "bio-lip-pre3", question: "Ketone bodies are synthesised in the:", options: ["Muscle", "Brain", "Liver", "Adipose tissue"], correctIndex: 2, explanation: "Ketone bodies are synthesised exclusively in liver mitochondria from acetyl-CoA during fasting or uncontrolled diabetes." },
          ],
          postTestQuestions: [
            { id: "bio-lip-post1", question: "Carnitine shuttle deficiency would impair:", options: ["Fatty acid synthesis", "Cholesterol synthesis", "Fatty acid transport into mitochondria for β-oxidation", "Ketone body utilisation"], correctIndex: 2, explanation: "Carnitine palmitoyl transferase I (CPT-I) transports activated fatty acids into mitochondria for β-oxidation. Its deficiency impairs FA oxidation — hypoglycaemia and muscle weakness." },
            { id: "bio-lip-post2", question: "Acetyl-CoA carboxylase (ACC) requires which cofactor?", options: ["Thiamine (TPP)", "Biotin", "FAD", "Pyridoxal phosphate (PLP)"], correctIndex: 1, explanation: "ACC uses biotin (B7) as a prosthetic group to carry and transfer the carboxyl group (CO₂) to acetyl-CoA, forming malonyl-CoA." },
            { id: "bio-lip-post3", question: "Familial hypercholesterolaemia is caused by a mutation in:", options: ["ApoB-100 gene", "PCSK9 gene", "LDL receptor gene", "HMG-CoA reductase gene"], correctIndex: 2, explanation: "Classic FH is caused by mutations in the LDLR (LDL receptor) gene, preventing clearance of LDL from plasma." },
            { id: "bio-lip-post4", question: "ATP yield from complete oxidation of palmitate (16C) is approximately:", options: ["38 ATP", "80 ATP", "106 ATP", "129 ATP"], correctIndex: 2, explanation: "Palmitate oxidation yields approximately 106 ATP net (7 rounds of β-oxidation → 8 acetyl-CoA × TCA cycle, plus 7 FADH₂ + 7 NADH from β-oxidation)." },
            { id: "bio-lip-post5", question: "Fruity breath (acetone smell) in a dental patient suggests:", options: ["Liver failure", "Renal failure", "Uncontrolled diabetes mellitus (DKA)", "Alcohol intoxication"], correctIndex: 2, explanation: "Fruity/acetone breath indicates ketonaemia, most commonly uncontrolled diabetes mellitus (DKA) where acetone is produced from spontaneous decarboxylation of acetoacetate." },
          ],
          flashcards: [
            { front: "Rate-limiting enzyme of fatty acid synthesis?", back: "Acetyl-CoA carboxylase (ACC) — requires biotin; inhibited by glucagon and palmitoyl-CoA" },
            { front: "HMG-CoA reductase significance?", back: "Rate-limiting enzyme of cholesterol synthesis — target of statins" },
            { front: "Ketone body odour in patient?", back: "Fruity/acetone smell = DKA (uncontrolled diabetes) — caution before dental treatment" },
            { front: "LDL vs HDL roles?", back: "LDL: delivers cholesterol to cells (bad); HDL: reverse cholesterol transport — bad to liver (good)" },
            { front: "NADPH source for fatty acid synthesis?", back: "HMP/pentose phosphate pathway (G6PD + 6PGD reactions)" },
          ],
        },
      ],
    },
    {
      id: "bio-u3",
      title: "Vitamins & Oral Biochemistry",
      topics: [
        {
          slug: "vitamins-minerals",
          title: "Vitamins & Minerals in Dental Context",
          shortDescription: "Fat and water-soluble vitamins with emphasis on deficiency states presenting in the dental clinic.",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "List fat-soluble vitamins and their key functions and deficiency states",
            "Describe B vitamin deficiency oral manifestations (angular stomatitis, glossitis)",
            "Explain Vitamin D and calcium homeostasis",
            "Relate fluoride biochemistry to enamel protection",
          ],
          notes: `<h2>Fat-Soluble Vitamins (A, D, E, K)</h2>
<h3>Vitamin A (Retinol)</h3>
<p>Functions: vision (rhodopsin in rod cells), epithelial differentiation (prevents keratinisation), immune function, growth. Deficiency: night blindness (earliest sign), xerophthalmia, Bitot's spots, keratomalacia, follicular hyperkeratosis. Excess (toxicity): teratogenic in pregnancy (avoid high-dose in pregnancy), hepatotoxicity, increased ICP.</p>
<h3>Vitamin D (Calciferol)</h3>
<p>Synthesised in skin from 7-dehydrocholesterol by UV light → D₃ (cholecalciferol) → hydroxylated in liver → 25-hydroxyvitamin D → further hydroxylated in kidney by 1α-hydroxylase (stimulated by PTH and low calcium) → <strong>1,25-dihydroxyvitamin D (calcitriol) — active form</strong>. Functions: increases intestinal Ca²⁺ absorption (via calbindin D), bone mineralisation, renal Ca reabsorption. Deficiency: rickets (children — bowed legs, delayed eruption, enamel hypoplasia), osteomalacia (adults — bone pain, proximal myopathy). Excess: hypercalcaemia, metastatic calcification.</p>
<h3>Vitamin E (Tocopherol)</h3>
<p>Main fat-soluble antioxidant. Protects polyunsaturated fatty acids from peroxidation. Deficiency (rare): haemolytic anaemia in premature infants, neurological defects.</p>
<h3>Vitamin K</h3>
<p>Required for γ-carboxylation of clotting factors <strong>II, VII, IX, X</strong> and protein C, S. Sources: dietary (K1 from green vegetables), gut bacteria (K2). Deficiency: haemorrhagic disease of newborn (no gut flora, no placental transfer), malabsorption syndromes. Warfarin antagonises Vitamin K. Dental relevance: patients on warfarin — check INR before procedures.</p>
<h2>Water-Soluble Vitamins</h2>
<h3>B Vitamins with Oral Manifestations</h3>
<table border="1" cellpadding="4">
  <tr><th>Vitamin</th><th>Deficiency Condition</th><th>Oral Manifestations</th></tr>
  <tr><td>B2 (Riboflavin)</td><td>Ariboflavinosis</td><td>Angular stomatitis (cheilosis), magenta glossitis, corneal vascularisation</td></tr>
  <tr><td>B3 (Niacin)</td><td>Pellagra (4Ds)</td><td>Glossitis, stomatitis, angular cheilitis; tongue becomes beefy red then black</td></tr>
  <tr><td>B9 (Folate)</td><td>Megaloblastic anaemia</td><td>Glossitis, angular stomatitis, aphthous-like ulcers</td></tr>
  <tr><td>B12 (Cobalamin)</td><td>Pernicious anaemia</td><td>Smooth glossitis (Hunter's glossitis), angular stomatitis, burning tongue</td></tr>
  <tr><td>C (Ascorbic acid)</td><td>Scurvy</td><td>Haemorrhagic gingivitis, loose teeth, poor wound healing, petechiae</td></tr>
  <tr><td>B6 (Pyridoxine)</td><td>Peripheral neuropathy</td><td>Angular stomatitis, glossitis</td></tr>
</table>
<h3>Vitamin B12 — Special Features</h3>
<p>Absorbed in terminal ileum (requires intrinsic factor from gastric parietal cells). Deficiency causes: megaloblastic anaemia, subacute combined degeneration of spinal cord (posterior and lateral columns), glossitis. Pernicious anaemia = autoimmune destruction of parietal cells → no intrinsic factor → B12 malabsorption.</p>
<h2>Fluoride Biochemistry</h2>
<p><strong>Mechanism of fluoride action</strong>:</p>
<ol>
  <li>Topical: F⁻ ions replace OH⁻ in hydroxyapatite → <strong>fluorapatite</strong> [Ca₁₀(PO₄)₆F₂] — less soluble below pH 4.5 vs hydroxyapatite dissolution below pH 5.5</li>
  <li>Enhances remineralisation by promoting calcium and phosphate uptake into reforming crystal</li>
  <li>Inhibits bacterial enzymes (enolase — glycolysis in S. mutans) at low concentrations</li>
  <li>Systemic: during amelogenesis, fluoride incorporates into enamel structure making it more resistant to acid attack</li>
</ol>
<p>Optimal water fluoride: 0.5–0.8 ppm (India); 0.7 ppm (USA). Dental fluorosis (Dean's Index) at >1.5 ppm. Skeletal fluorosis at >4 ppm long-term.</p>`,
          keyPoints: [
            "Active Vitamin D = 1,25-(OH)₂D (calcitriol) — synthesised from cholesterol in skin → liver → kidney",
            "Vitamins A,D,E,K are fat-soluble; B vitamins + C are water-soluble",
            "Scurvy (Vitamin C deficiency) = haemorrhagic gingivitis + loose teeth (collagen defect)",
            "Pernicious anaemia (B12 deficiency) = atrophic glossitis + megaloblastic anaemia + subacute combined degeneration",
            "Fluoride converts hydroxyapatite → fluorapatite, which is less acid-soluble",
          ],
          mnemonics: [
            "ADEK for fat-soluble vitamins (remember: A fat-soluble DEKA = 10 in Greek = only 4 fat-soluble vitamins)",
            "Pellagra 4Ds: Diarrhoea, Dermatitis (sun-exposed photosensitive rash), Dementia, Death — caused by Niacin (B3) deficiency",
          ],
          clinicalRelevance: "Angular stomatitis presenting to the dental clinic should prompt blood tests for iron, folate, B12, and B2 deficiency — the four commonest nutritional deficiencies causing this sign. Smooth atrophic glossitis in an elderly patient suggests B12 deficiency or iron deficiency anaemia. These conditions also predispose to recurrent aphthous stomatitis and oral candidiasis.",
          vivaQuestions: [
            { q: "What are the oral manifestations of Vitamin B12 deficiency?", a: "Vitamin B12 (cobalamin) deficiency causes: (1) Hunter's glossitis — smooth, beefy red atrophic tongue with loss of filiform and fungiform papillae, often painful (glossodynia or burning mouth); (2) angular cheilitis (angular stomatitis); (3) aphthous-like ulcers; (4) oral candidiasis (from immune compromise). Systemic features: megaloblastic macrocytic anaemia (pallor, fatigue), subacute combined degeneration of the spinal cord (posterior column — vibration and position sense loss; lateral column — upper motor neuron signs), and peripheral neuropathy. Pernicious anaemia (autoimmune destruction of gastric parietal cells → no intrinsic factor) is the most common cause in adults." },
            { q: "Explain the biochemistry of Vitamin D activation.", a: "Vitamin D synthesis and activation follows a multi-step process: (1) UV-B radiation converts 7-dehydrocholesterol in skin to pre-vitamin D₃, which isomerises to cholecalciferol (D₃); (2) D₃ is transported to the liver bound to Vitamin D-binding protein and hydroxylated at C25 by 25-hydroxylase to form 25-hydroxyvitamin D (25-OH-D) — the main circulating and storage form; (3) 25-OH-D is transported to the kidney, where 1α-hydroxylase (CYP27B1) adds another hydroxyl group at C1, forming 1,25-dihydroxyvitamin D (calcitriol) — the biologically active form. Renal 1α-hydroxylase is stimulated by PTH (low calcium) and inhibited by high calcium and FGF-23. Calcitriol acts on intestinal epithelial cells to increase calcium absorption by upregulating calbindin-D protein." },
            { q: "Describe the clotting factors dependent on Vitamin K.", a: "Vitamin K is required for post-translational γ-carboxylation of glutamate residues in clotting factors II (prothrombin), VII (proconvertin), IX (Christmas factor), and X (Stuart factor), as well as anticoagulant proteins C, S, and Z. γ-Carboxylation adds carboxyl groups to glutamate residues, enabling the clotting factors to bind calcium (Ca²⁺) and anchor to phospholipid surfaces for coagulation. Without Vitamin K, these factors are produced but non-functional. Warfarin inhibits Vitamin K epoxide reductase, preventing recycling of Vitamin K — its effect is monitored by PT/INR. Dental relevance: INR should be checked before surgical procedures in patients on warfarin; routine procedures are safe if INR ≤3.5–4.0." },
            { q: "How does fluoride protect against dental caries?", a: "Fluoride protects against dental caries through multiple mechanisms: (1) Topical application of fluoride ions (F⁻) results in incorporation into partially demineralised enamel during remineralisation, forming fluorapatite [Ca₁₀(PO₄)₆F₂] instead of hydroxyapatite. Fluorapatite is less acid-soluble — it does not dissolve until pH falls below 4.5, compared to hydroxyapatite dissolution at pH 5.5 (critical pH), providing greater acid resistance. (2) Fluoride enhances remineralisation by attracting calcium and phosphate ions to the enamel surface. (3) At low concentrations, fluoride inhibits bacterial enzymes in dental plaque, particularly enolase (involved in glycolysis), reducing acid production by S. mutans. (4) Systemic fluoride during amelogenesis incorporates into forming enamel." },
            { q: "What is scurvy and what are its oral manifestations?", a: "Scurvy is caused by Vitamin C (ascorbic acid) deficiency. Vitamin C is essential for the hydroxylation of proline and lysine in collagen synthesis (cofactor for prolyl hydroxylase and lysyl hydroxylase). Without adequate collagen, blood vessel walls are fragile, wound healing is impaired, and connective tissues weaken. Classic oral manifestations: haemorrhagic, swollen, spongy gingivae that bleed spontaneously (perifollicular and gingival haemorrhages); loosening and eventually loss of teeth (defective periodontal collagen and cementum); poor wound healing after dental procedures; petechiae on the oral mucosa. Systemic features: corkscrew hairs, perifollicular haemorrhages on skin, delayed wound healing, anaemia, muscle pain. Seen in: alcoholics, elderly on poor diet, infants not receiving supplementation." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "bio-vit-pre1", question: "Active form of Vitamin D is:", options: ["D3 (cholecalciferol)", "25-OH-Vitamin D", "1,25-dihydroxyvitamin D (calcitriol)", "7-dehydrocholesterol"], correctIndex: 2, explanation: "1,25-dihydroxyvitamin D (calcitriol) is the active hormone form, produced in the kidney by 1α-hydroxylase. It increases intestinal calcium absorption." },
            { id: "bio-vit-pre2", question: "Which vitamin deficiency causes haemorrhagic gingivitis and loose teeth?", options: ["Vitamin A", "Vitamin B12", "Vitamin C (Ascorbic acid)", "Vitamin D"], correctIndex: 2, explanation: "Vitamin C deficiency (scurvy) impairs collagen synthesis → haemorrhagic gingivitis, perifollicular haemorrhages, loose teeth, and poor wound healing." },
            { id: "bio-vit-pre3", question: "Fluoride protects enamel primarily by:", options: ["Killing all oral bacteria", "Converting hydroxyapatite to fluorapatite (less acid-soluble)", "Raising plaque pH directly", "Blocking S. mutans adherence only"], correctIndex: 1, explanation: "Fluoride converts hydroxyapatite to fluorapatite during remineralisation, which has a lower critical pH (4.5 vs 5.5) — making enamel more acid-resistant." },
          ],
          postTestQuestions: [
            { id: "bio-vit-post1", question: "Pernicious anaemia results from deficiency of:", options: ["Folate", "Intrinsic factor leading to B12 deficiency", "Iron", "B6 (pyridoxine)"], correctIndex: 1, explanation: "Pernicious anaemia: autoimmune destruction of gastric parietal cells → no intrinsic factor → impaired B12 absorption in terminal ileum → megaloblastic anaemia + neurological signs." },
            { id: "bio-vit-post2", question: "Vitamin K deficiency affects which clotting factors?", options: ["I, II, III, V", "II, VII, IX, X and Protein C, S", "VIII and IX", "V, VII, VIII, X"], correctIndex: 1, explanation: "Vitamin K-dependent clotting factors: II (prothrombin), VII, IX, X — and anticoagulants Protein C and S. Remember '1972' = II, VII, IX, X." },
            { id: "bio-vit-post3", question: "Angular stomatitis (angular cheilitis) is associated with deficiency of:", options: ["B2, B3, B6, folate, B12, or iron", "Vitamins A and D only", "Vitamin C and E", "Fat-soluble vitamins only"], correctIndex: 0, explanation: "Angular stomatitis is associated with deficiency of: B2 (riboflavin), B3 (niacin), B6, folate, B12, and iron — a non-specific sign of multiple nutritional deficiencies." },
            { id: "bio-vit-post4", question: "In rickets (Vitamin D deficiency in children), the dental manifestation is:", options: ["Dental fluorosis", "Enamel hypoplasia and delayed eruption", "Gingival hyperplasia", "Black discolouration of teeth"], correctIndex: 1, explanation: "Vitamin D deficiency during tooth development causes enamel hypoplasia (defective mineralisation) and delayed tooth eruption. Rickets also causes defective dentine formation." },
            { id: "bio-vit-post5", question: "Optimal water fluoridation level in India is:", options: ["0.1–0.2 ppm", "0.5–0.8 ppm", "1.5–2.0 ppm", "3.0–4.0 ppm"], correctIndex: 1, explanation: "India recommends 0.5–0.8 ppm for water fluoridation — lower than the US recommendation of 0.7 ppm, because higher ambient temperatures lead to greater water consumption and fluoride intake." },
          ],
          flashcards: [
            { front: "Active form of Vitamin D?", back: "1,25-dihydroxyvitamin D (calcitriol) — formed in kidney by 1α-hydroxylase (stimulated by PTH)" },
            { front: "Vitamin K-dependent clotting factors?", back: "II, VII, IX, X (and Protein C, S) — γ-carboxylation required for Ca²⁺ binding" },
            { front: "Scurvy oral manifestations?", back: "Haemorrhagic gingivitis + loose teeth + poor wound healing — collagen synthesis defect" },
            { front: "Pernicious anaemia — cause and oral sign?", back: "No intrinsic factor → B12 deficiency → Hunter's atrophic glossitis + megaloblastic anaemia" },
            { front: "Critical pH for enamel dissolution?", back: "5.5 for hydroxyapatite; 4.5 for fluorapatite — fluoride provides more acid resistance" },
          ],
        },
      ],
    },
  ],
};
