import { Subject } from "./subjects";

export const physiologySubject: Subject = {
  slug: "physiology",
  title: "General Physiology",
  units: [
    {
      id: "phy-u1",
      title: "Blood & Cardiovascular Physiology",
      topics: [
        {
          slug: "blood-haemoglobin-coagulation",
          title: "Blood Composition, Haemoglobin & Coagulation",
          shortDescription: "Formed elements, plasma proteins, haemoglobin types, blood groups and the coagulation cascade.",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the composition of blood and normal ranges of formed elements",
            "Classify haemoglobin types and explain their oxygen-carrying properties",
            "Explain ABO and Rh blood group systems with clinical significance",
            "Outline the intrinsic and extrinsic coagulation pathways",
          ],
          notes: `<h2>Blood Composition</h2>
<p>Blood consists of <strong>plasma (55%)</strong> and <strong>formed elements (45%)</strong>. Total blood volume: ~5L in adult. Haematocrit (PCV): 45% male, 40% female.</p>
<h3>Plasma Proteins</h3>
<ul>
  <li><strong>Albumin (60%)</strong>: synthesised in liver; oncotic pressure (25 mmHg); transport of fatty acids, bilirubin, drugs; low in malnutrition, liver disease, nephrotic syndrome</li>
  <li><strong>Globulins (35%)</strong>: alpha, beta, gamma; immunoglobulins (antibodies); transport proteins (transferrin, ceruloplasmin, caeruloplasmin)</li>
  <li><strong>Fibrinogen (4%)</strong>: precursor for fibrin; coagulation</li>
</ul>
<h3>Formed Elements</h3>
<table border="1" cellpadding="4">
  <tr><th>Cell</th><th>Normal Count</th><th>Function</th></tr>
  <tr><td>Erythrocytes (RBC)</td><td>4.5–5.5 × 10¹²/L (M); 4.0–5.0 (F)</td><td>O₂/CO₂ transport; biconcave disc; no nucleus; lifespan 120 days</td></tr>
  <tr><td>Leucocytes (WBC)</td><td>4–11 × 10⁹/L</td><td>Immune defence; differential: neutrophils 60–70%, lymphocytes 20–30%, monocytes 5%, eosinophils 2–4%, basophils <1%</td></tr>
  <tr><td>Platelets (thrombocytes)</td><td>150–400 × 10⁹/L</td><td>Primary haemostasis; no nucleus; lifespan 7–10 days; from megakaryocytes</td></tr>
</table>
<h3>Haemoglobin</h3>
<p>Each Hb molecule: 4 globin chains (quaternary structure) + 4 haem groups (each haem = protoporphyrin IX + Fe²⁺). One Hb carries 4 O₂ molecules.</p>
<ul>
  <li><strong>HbA (adult)</strong>: α₂β₂ — predominant adult form</li>
  <li><strong>HbA₂</strong>: α₂δ₂ — 2.5% in adults; elevated in β-thalassaemia trait</li>
  <li><strong>HbF (fetal)</strong>: α₂γ₂ — higher O₂ affinity (less interaction with 2,3-BPG); replaces HbF by 6 months of age</li>
  <li><strong>HbS (sickle cell)</strong>: Glu→Val substitution β-chain position 6; polymerises when deoxygenated; sickle cell disease in Indian population (particularly in tribal populations)</li>
  <li><strong>Methaemoglobin</strong>: Fe³⁺ (oxidised) instead of Fe²⁺; cannot carry O₂; caused by nitrites, benzocaine, prilocaine (dental relevance)</li>
</ul>
<h3>Oxygen-Haemoglobin Dissociation Curve</h3>
<p>Sigmoidal shape due to cooperativity. Right shift (decreased affinity, more O₂ released): increased CO₂, decreased pH, increased temperature, increased 2,3-BPG (high altitude, anaemia). Left shift (increased affinity): decreased CO₂, increased pH, decreased temperature, decreased 2,3-BPG, CO poisoning (carboxyHb), fetal HbF.</p>
<h3>Blood Groups</h3>
<p><strong>ABO system</strong>: determined by H antigen on RBC modified by enzymes. Type A: A antigen + anti-B antibodies; Type B: B antigen + anti-A antibodies; Type AB: both antigens, no antibodies (universal recipient); Type O: no antigens (H antigen only), anti-A + anti-B antibodies (universal donor).</p>
<p><strong>Rh system</strong>: D antigen most important; Rh+ = D antigen present; Rh- = absent. Erythroblastosis fetalis: Rh- mother, Rh+ father → Rh+ fetus → maternal anti-D IgG crosses placenta in 2nd pregnancy → haemolysis → hydrops fetalis. Prevention: anti-D immunoglobulin (RhoGAM) given to Rh- mother within 72h of delivery/miscarriage.</p>
<h3>Haemostasis & Coagulation</h3>
<p><strong>Primary haemostasis</strong>: vascular spasm → platelet adhesion (von Willebrand factor – exposed collagen) → platelet activation (TXA₂, ADP) → platelet aggregation → white thrombus (platelet plug).</p>
<p><strong>Secondary haemostasis</strong> (coagulation cascade): Extrinsic pathway: tissue factor (factor III) + VII → activates X. Intrinsic pathway: XII → XI → IX → VIII → X. Common pathway: X + V → prothrombin activator → thrombin (II) → fibrinogen (I) → fibrin → XIII cross-links fibrin. Monitored by PT/INR (extrinsic), aPTT (intrinsic).</p>
<p>Dental relevance: haemophilia A (factor VIII deficiency) — prolonged aPTT, haemarthrosis. Von Willebrand disease — most common inherited bleeding disorder, impaired primary haemostasis.</p>`,
          keyPoints: [
            "HbF has higher O₂ affinity than HbA — lower interaction with 2,3-BPG (γ vs β chains)",
            "Prilocaine and benzocaine can cause methaemoglobinaemia — Fe³⁺ cannot carry O₂",
            "O-D dissociation curve: right shift = decreased affinity = more O₂ delivered to tissues (exercise, fever, acidosis, anaemia)",
            "Type O = universal donor (no ABO antigens); Type AB = universal recipient (no ABO antibodies)",
            "PT/INR monitors extrinsic pathway (warfarin effect); aPTT monitors intrinsic pathway (heparin/haemophilia)",
          ],
          mnemonics: [
            "Right shift in O₂ curve: CADET = CO₂ (increased), Acidosis, DPG (2,3-BPG), Exercise, Temperature — all shift right (less O₂ affinity, more delivery)",
            "Coagulation TIP: Tenase (VIII+IX), IXa, Xa → Prothrombinase (V+X) → Thrombin → Fibrin — Intrinsic = XII→XI→IX; Extrinsic = III+VII",
          ],
          clinicalRelevance: "Methaemoglobinaemia from prilocaine or benzocaine is a rare but serious complication of dental anaesthesia — presents with cyanosis, brown blood, and O₂ saturation of 85% on pulse oximetry despite normal PaO₂. Treatment: methylene blue 1–2 mg/kg IV. In anticoagulated patients, knowing which test monitors which pathway (INR for warfarin, aPTT for heparin) guides dental management decisions.",
          vivaQuestions: [
            { q: "What is the difference between HbA, HbF, and HbS?", a: "HbA (adult haemoglobin) = α₂β₂ — the predominant form after birth, accounting for 97% of adult Hb. HbF (fetal haemoglobin) = α₂γ₂ — present in the fetus and newborn; the γ-chains interact less with 2,3-BPG than β-chains, resulting in higher O₂ affinity, which is essential for O₂ extraction from maternal blood across the placenta. HbF is normally replaced by HbA by 6 months of age. HbS (sickle Hb) = α₂β₂ with a single amino acid substitution of glutamate to valine at position 6 of the β-chain. This causes HbS to polymerise into rigid fibres when deoxygenated, distorting RBCs into sickle shape — causing vaso-occlusion, haemolytic anaemia, and sickle cell crises." },
            { q: "What is methaemoglobinaemia and how does it relate to dentistry?", a: "Methaemoglobinaemia occurs when the iron in haemoglobin is oxidised from the ferrous (Fe²⁺) to the ferric state (Fe³⁺), forming methaemoglobin. Fe³⁺ cannot bind or transport oxygen. Dental relevance: prilocaine (a local anaesthetic used in dentistry, notably in citanest) and benzocaine (topical anaesthetic) can cause methaemoglobinaemia, particularly at high doses or in susceptible individuals (G6PD deficiency, infants with immature NADH-methaemoglobin reductase). Clinical features: cyanosis, brown/chocolate-coloured blood, O₂ saturation of approximately 85% on pulse oximetry despite normal PaO₂ on blood gas analysis. Treatment: methylene blue 1–2 mg/kg IV (which acts as an electron acceptor to regenerate Fe²⁺)." },
            { q: "Explain erythroblastosis fetalis and its prevention.", a: "Erythroblastosis fetalis (haemolytic disease of the newborn) occurs when Rh-negative mother becomes sensitised to the Rh-D antigen (by a previous Rh-positive pregnancy, miscarriage, or transfusion). In a subsequent pregnancy with Rh-positive fetus, maternal anti-D IgG antibodies cross the placenta, bind fetal RBCs expressing D antigen, and cause immune haemolysis. This results in foetal anaemia, hydrops fetalis (oedema from high-output cardiac failure), jaundice (kernicterus), and potentially death. Prevention: anti-D immunoglobulin (RhoGAM) given within 72 hours of delivery, miscarriage, or invasive procedure (amniocentesis) in Rh-negative mothers — prevents sensitisation by destroying fetal RBCs before maternal immune response develops." },
            { q: "Describe the coagulation cascade with dental implications.", a: "The coagulation cascade has three pathways: Extrinsic (initiated by tissue factor TF/III released from damaged tissue, combines with factor VII → activates X), Intrinsic (XII → XI → IX, which with cofactor VIII → activates X), and Common (Xa + Va → prothrombin activator → converts prothrombin [II] to thrombin → thrombin converts fibrinogen [I] to fibrin → factor XIII cross-links fibrin into stable clot). Dental implications: Warfarin inhibits synthesis of factors II, VII, IX, X (and Protein C, S) — monitored by INR; target INR 2–3 for most indications; dental extractions generally safe up to INR 4 with local haemostatic measures. Haemophilia A (VIII deficiency) — aPTT prolonged, PT normal; requires factor VIII replacement or DDAVP for dental procedures." },
            { q: "What factors shift the oxygen-haemoglobin dissociation curve to the right?", a: "The oxygen-haemoglobin dissociation curve is shifted to the right (decreased O₂ affinity = more O₂ unloaded at tissues) by: increased CO₂ (Bohr effect — CO₂ decreases pH and directly forms carbamino-Hb reducing O₂ affinity), decreased pH (acidosis — from exercise lactic acid, CO₂), increased 2,3-bisphosphoglycerate/BPG (adaption to altitude, anaemia — BPG binds β-chains stabilising T state), and increased temperature (fevers, exercising muscle). All these conditions occur in metabolically active tissues needing more O₂. Left shift (increased affinity, less O₂ delivery) occurs with alkalosis, hypothermia, decreased 2,3-BPG, CO poisoning (forms carboxyHb with high affinity), and HbF (fetal Hb)." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "phy-bld-pre1", question: "Prilocaine can cause which haemoglobin complication?", options: ["Carboxyhaemoglobinaemia", "Methaemoglobinaemia", "Sickle cell crisis", "Haemolytic anaemia"], correctIndex: 1, explanation: "Prilocaine (and benzocaine) can oxidise haemoglobin Fe²⁺ to Fe³⁺ → methaemoglobin, which cannot carry O₂. Treatment: methylene blue." },
            { id: "phy-bld-pre2", question: "Universal blood donor (no ABO antigens) is blood group:", options: ["A", "B", "AB", "O"], correctIndex: 3, explanation: "Blood group O has no A or B antigens on RBCs (only H antigen) — universal donor for red cells. Has anti-A and anti-B antibodies in plasma." },
            { id: "phy-bld-pre3", question: "PT/INR monitors which coagulation pathway?", options: ["Intrinsic pathway only", "Extrinsic + common pathways", "Intrinsic + common pathways", "Fibrinolytic pathway"], correctIndex: 1, explanation: "PT (prothrombin time) and INR monitor the extrinsic pathway (factor VII) and common pathway (II, V, X). Warfarin monitoring uses INR." },
          ],
          postTestQuestions: [
            { id: "phy-bld-post1", question: "Haemoglobin F has higher O₂ affinity than HbA because:", options: ["It has more iron atoms", "γ-chains interact less with 2,3-BPG than β-chains", "It has α₄ chains", "It is smaller in size"], correctIndex: 1, explanation: "HbF (α₂γ₂): γ-chains bind 2,3-BPG less strongly than β-chains, meaning less T-state stabilisation, resulting in higher O₂ affinity — essential for placental O₂ transfer." },
            { id: "phy-bld-post2", question: "Von Willebrand disease affects:", options: ["Secondary haemostasis only", "Primary haemostasis — platelet adhesion to collagen", "Extrinsic pathway only", "Fibrinolysis"], correctIndex: 1, explanation: "Von Willebrand factor (vWF) is required for platelet adhesion to exposed subendothelial collagen at the site of vessel injury. vWD impairs primary haemostasis, causing mucosal bleeding." },
            { id: "phy-bld-post3", question: "Haemophilia A is deficiency of which clotting factor?", options: ["Factor VII", "Factor VIII", "Factor IX", "Factor X"], correctIndex: 1, explanation: "Haemophilia A = factor VIII deficiency (most common haemophilia, X-linked recessive). Haemophilia B (Christmas disease) = factor IX deficiency." },
            { id: "phy-bld-post4", question: "In erythroblastosis fetalis, maternal antibodies that cross the placenta are:", options: ["IgM anti-D", "IgG anti-D", "IgA anti-D", "IgE anti-A"], correctIndex: 1, explanation: "Only IgG crosses the placenta (all four subclasses). IgM is too large. Maternal IgG anti-D causes haemolysis of Rh+ fetal RBCs." },
            { id: "phy-bld-post5", question: "Normal platelet count is:", options: ["50–100 × 10⁹/L", "100–150 × 10⁹/L", "150–400 × 10⁹/L", "400–600 × 10⁹/L"], correctIndex: 2, explanation: "Normal platelet count: 150–400 × 10⁹/L. Thrombocytopenia <150; severe <50 × 10⁹/L increases bleeding risk for surgical procedures." },
          ],
          flashcards: [
            { front: "Haematocrit (PCV) normal values?", back: "Males: 45%; Females: 40%" },
            { front: "Methaemoglobinaemia — cause and treatment in dentistry?", back: "Prilocaine/benzocaine oxidises Hb Fe²⁺ to Fe³⁺; treat with methylene blue 1–2 mg/kg IV" },
            { front: "O₂ dissociation curve right shift = ?", back: "Decreased affinity = more O₂ released to tissues — caused by ↑CO₂, ↑temp, ↑2,3-BPG, acidosis" },
            { front: "PT/INR monitors?", back: "Extrinsic + common coagulation pathway — warfarin effect" },
            { front: "Erythroblastosis fetalis prevention?", back: "Anti-D immunoglobulin (RhoGAM) to Rh- mother within 72h of Rh+ fetal exposure" },
          ],
        },
        {
          slug: "cardiovascular-physiology",
          title: "Cardiac Cycle & Blood Pressure Regulation",
          shortDescription: "Cardiac action potentials, the cardiac cycle, heart sounds, cardiac output, and blood pressure regulation.",
          difficulty: "hard",
          estimatedMinutes: 50,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the phases of the cardiac action potential and why the plateau is unique",
            "List the events of the cardiac cycle correlated with pressure changes",
            "Calculate cardiac output and explain Starling's law",
            "Describe baroreceptor reflex and RAAS in blood pressure control",
          ],
          notes: `<h2>Cardiac Action Potential</h2>
<p>Cardiac muscle action potential has 5 phases (0–4), unique from skeletal muscle due to the <strong>plateau phase (Phase 2)</strong>:</p>
<ul>
  <li><strong>Phase 0</strong>: Rapid depolarisation — fast Na⁺ influx (voltage-gated Na⁺ channels); +30 mV</li>
  <li><strong>Phase 1</strong>: Early repolarisation — Na⁺ channels inactivate; transient outward K⁺ current</li>
  <li><strong>Phase 2</strong>: <strong>Plateau</strong> — UNIQUE to cardiac muscle; L-type Ca²⁺ channels open (slow Ca²⁺ influx) balanced by K⁺ efflux; maintains depolarisation for 200–300 ms, allowing full ventricular contraction before repolarisation; prevents tetanus</li>
  <li><strong>Phase 3</strong>: Rapid repolarisation — Ca²⁺ channels close, K⁺ efflux increases</li>
  <li><strong>Phase 4</strong>: Resting membrane potential (−90 mV in ventricular myocytes)</li>
</ul>
<p>SA node pacemaker cells lack fast Na⁺ channels; depolarise slowly via <strong>If (funny) current</strong> and T-type Ca²⁺ channels → spontaneous rate 60–100 bpm.</p>
<h3>Cardiac Cycle (Duration: ~0.8 s at 75 bpm)</h3>
<ol>
  <li>Atrial systole (0.1 s): adds 30% blood to ventricles (atrial kick)</li>
  <li>Isovolumetric contraction: AV valves close → <strong>S1 heart sound</strong>; pressure rises, no ejection yet</li>
  <li>Rapid ejection: aortic/pulmonary valves open when ventricular pressure > arterial; stroke volume ejected</li>
  <li>Reduced ejection</li>
  <li>Isovolumetric relaxation: semilunar valves close → <strong>S2 heart sound</strong>; no inflow yet</li>
  <li>Rapid filling: AV valves open; ventricular filling (rapid phase)</li>
  <li>Reduced filling (diastasis)</li>
</ol>
<p><strong>S1</strong> = AV valve closure = start of systole. <strong>S2</strong> = semilunar valve closure = end of systole. <strong>S3</strong> = rapid ventricular filling (young and fit, or heart failure in elderly). <strong>S4</strong> = stiff/non-compliant ventricle (hypertension, HOCM) = atrial systole into stiff ventricle.</p>
<h3>Cardiac Output & Starling's Law</h3>
<p><strong>CO = Heart Rate × Stroke Volume</strong> = 70 bpm × 70 mL = ~5 L/min. Frank-Starling's law: increased preload (end-diastolic volume) → increased stretch of ventricular fibres → increased force of contraction → increased stroke volume. Ensures left and right ventricular outputs are matched.</p>
<h3>Blood Pressure Regulation</h3>
<p><strong>Baroreceptor reflex</strong>: carotid sinus and aortic arch baroreceptors detect increased BP → afferent signal (CN IX from carotid sinus, CN X from aortic arch) → nucleus tractus solitarius (NTS) in medulla → activates parasympathetic (vagus) = decreased HR, decreased contractility; inhibits sympathetic → decreased TPR → BP falls.</p>
<p><strong>RAAS</strong>: decreased BP/blood volume → juxtaglomerular cells release renin → converts angiotensinogen → angiotensin I → ACE (lung) → angiotensin II → vasoconstriction (AT1 receptors) + aldosterone secretion (adrenal cortex) + ADH release (hypothalamus) + salt/water retention → increased BP.</p>
<h3>Dental Relevance of Cardiovascular Physiology</h3>
<p><strong>Vasovagal syncope</strong>: anxiety/pain triggers strong vagal stimulation → bradycardia + peripheral vasodilation → cerebral hypoperfusion → loss of consciousness. Management: lay flat (Trendelenburg) + elevate legs. <strong>Local anaesthetic with adrenaline</strong>: adrenaline binds β₁ receptors in heart → tachycardia; α₁ in vessels → vasoconstriction, raises BP. Maximum adrenaline 200 mcg per dental appointment.</p>`,
          keyPoints: [
            "Plateau phase (Phase 2) unique to cardiac AP — L-type Ca²⁺ channels; prevents tetanic contraction",
            "S1 = AV valve closure; S2 = semilunar valve closure; S3 = heart failure elderly; S4 = stiff ventricle",
            "CO = HR × SV = 5 L/min; Starling's law: preload ↑ → SV ↑",
            "Vasovagal syncope = anxiety-triggered vagal reflex → bradycardia + hypotension → faint; treat with Trendelenburg position",
            "RAAS: renin → ANG I → ACE → ANG II → aldosterone + vasoconstriction",
          ],
          mnemonics: [
            "Cardiac AP phases 0-4: 0=Na in fast, 1=transient K out, 2=Ca in (Plateau), 3=K out fast, 4=rest — 'NaKCaK' = 0-1-2-3-4",
            "RAAS: Renin Ate An Aldosterone Sandwich — Renin→Angiotensinogen→Angiotensin I→ACE→Angiotensin II→Aldosterone",
          ],
          clinicalRelevance: "Hypertensive patients are at risk of hypertensive crisis during dental procedures — stress, inadequate pain control, and high-dose adrenaline in LA. Use plain LA or felypressin for hypertensive patients; maximum 2 cartridges (1:80,000) per appointment. Monitor BP before starting. Vasovagal syncope is the most common medical emergency in dental practice — immediately lay patient flat and elevate legs.",
          vivaQuestions: [
            { q: "Why is the plateau phase unique to cardiac muscle and what is its significance?", a: "The plateau phase (Phase 2) is unique to cardiac muscle and is absent in skeletal muscle action potentials. It is produced by the balanced opening of voltage-gated L-type (long-lasting, slow) calcium channels, allowing Ca²⁺ influx which counteracts K⁺ efflux, maintaining the membrane potential near 0 mV for 200–300 ms. The significance of the plateau is twofold: (1) it maintains depolarisation for the duration required for a complete ventricular contraction, preventing premature relaxation; (2) it creates a prolonged refractory period (absolute refractory period = entire systole) preventing re-excitation before the heart fully relaxes — this prevents tetanic (sustained) contraction of the heart, which would be fatal as it would prevent diastolic filling." },
            { q: "Describe the Frank-Starling mechanism and its clinical relevance.", a: "The Frank-Starling law states that the force of cardiac muscle contraction is directly related to the initial length of the muscle fibres (preload/end-diastolic volume) — within physiological limits. Increased venous return → greater end-diastolic volume → stretching of sarcomeres → increased overlap of actin and myosin → greater force of contraction → increased stroke volume. This mechanism ensures that: (1) the right and left ventricles are automatically matched in output (any imbalance self-corrects), and (2) the heart ejects whatever venous return it receives without requiring neurohormonal input. Clinical relevance: in heart failure, the Starling curve is shifted downward/right — the heart requires greater preload to achieve the same stroke volume; eventually the curve plateaus and pulmonary congestion results from excessive preload." },
            { q: "Explain the baroreceptor reflex.", a: "Baroreceptors are stretch-sensitive mechanoreceptors in the carotid sinus (adventitia of carotid bifurcation, innervated by CN IX) and aortic arch (CN X). They fire continuously at normal BP; increased firing with increased BP. Afferent signals reach the nucleus tractus solitarius (NTS) in the dorsomedial medulla. From NTS, the reflex pathway: (1) activates the dorsal vagal motor nucleus and nucleus ambiguus → parasympathetic output via vagus → decreased HR and contractility; (2) inhibits the rostral ventrolateral medulla (vasomotor centre) → decreased sympathetic output to heart and blood vessels → decreased HR, contractility, and peripheral vascular resistance. Net result: decreased BP. The reflex operates within seconds (fast autonomic response). Baroreflex failure occurs in autonomic neuropathy (e.g., diabetes) — causing postural hypotension." },
            { q: "Describe vasovagal syncope and its management in the dental chair.", a: "Vasovagal syncope (neurocardiogenic syncope, common fainting) is the most common medical emergency in the dental clinic. Mechanism: emotional stress, anxiety, pain, or sight of blood triggers excessive vagal (parasympathetic) activation → bradycardia + peripheral vasodilation → decreased cardiac output → cerebral hypoperfusion → loss of consciousness. The patient may feel nauseated, pale, and sweaty before fainting. Management: (1) lay the patient flat immediately (Trendelenburg position — legs elevated 30° — increases venous return and cerebral perfusion); (2) loosen tight clothing; (3) ensure airway; (4) supplemental O₂ if available; (5) if unconscious, check pulse and breathing; (6) recovery usually within minutes. Prevention: treat dental anxiety, ensure patient has eaten, avoid prolonged waiting, use premedication if needed." },
            { q: "What are the effects of adrenaline in LA on the cardiovascular system?", a: "Adrenaline (epinephrine) at concentrations used in dental local anaesthetics (1:80,000 or 1:100,000) has predominantly β₁ adrenergic effects on the heart — increasing heart rate (positive chronotropy) and contractility (positive inotropy), increasing cardiac output and blood pressure. At low doses, β₂ vasodilation in muscle vascular beds slightly offsets α₁ vasoconstriction in skin. However, intravascular injection (even small amounts) can cause a marked vasopressor response: sudden severe tachycardia (palpitations) and hypertension. Dental management: always aspirate before injection; maximum 200 mcg adrenaline per appointment; use plain LA (prilocaine + felypressin) or reduced concentration (1:200,000) in patients with cardiovascular disease; absolute contraindication with tricyclic antidepressants (severe pressor response)." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "phy-cv-pre1", question: "Phase 2 (plateau phase) of cardiac action potential is due to:", options: ["Rapid Na⁺ influx", "L-type Ca²⁺ channel opening", "Rapid K⁺ efflux", "Na⁺/K⁺ ATPase pump"], correctIndex: 1, explanation: "The plateau (Phase 2) is maintained by L-type (slow) Ca²⁺ channel influx, balancing K⁺ efflux and maintaining membrane potential near 0 mV for 200–300 ms." },
            { id: "phy-cv-pre2", question: "S2 heart sound is caused by:", options: ["Mitral valve opening", "AV valve closure (start of systole)", "Semilunar valve closure (end of systole)", "Rapid ventricular filling"], correctIndex: 2, explanation: "S2 = closure of aortic and pulmonary (semilunar) valves at the beginning of diastole (end of systole). S1 = AV valve closure at start of systole." },
            { id: "phy-cv-pre3", question: "Which position should a vasovagal syncope patient be placed in immediately?", options: ["Sitting upright", "Trendelenburg (flat with legs elevated)", "Left lateral decubitus", "Semi-reclined 45°"], correctIndex: 1, explanation: "Trendelenburg position (flat + legs elevated) increases venous return, improves cardiac output and cerebral perfusion — first-line management for vasovagal syncope." },
          ],
          postTestQuestions: [
            { id: "phy-cv-post1", question: "Cardiac output = Heart Rate × Stroke Volume. Normal CO is approximately:", options: ["2 L/min", "5 L/min", "8 L/min", "10 L/min"], correctIndex: 1, explanation: "Normal cardiac output = 70 bpm × 70 mL = approximately 5 L/min at rest." },
            { id: "phy-cv-post2", question: "In RAAS, which enzyme converts angiotensin I to angiotensin II?", options: ["Renin", "ACE (angiotensin-converting enzyme)", "Aldosterone synthase", "Neprilysin"], correctIndex: 1, explanation: "ACE (angiotensin-converting enzyme), found primarily in pulmonary vascular endothelium, converts angiotensin I (10 aa) to angiotensin II (8 aa) by removing two C-terminal amino acids. ACE inhibitors (lisinopril, enalapril) block this step." },
            { id: "phy-cv-post3", question: "Maximum dose of adrenaline in dental local anaesthesia per appointment is:", options: ["100 mcg", "200 mcg", "500 mcg", "1000 mcg"], correctIndex: 1, explanation: "Maximum adrenaline dose per dental appointment = 200 mcg (equivalent to approximately 11 cartridges of 1:100,000 or 5.5 cartridges of 1:80,000 concentration)." },
            { id: "phy-cv-post4", question: "Baroreceptors that signal via CN IX are located in the:", options: ["Aortic arch", "Carotid sinus", "Right atrium", "Renal hilum"], correctIndex: 1, explanation: "Carotid sinus baroreceptors are innervated by the carotid sinus nerve (branch of CN IX — glossopharyngeal). Aortic arch baroreceptors use CN X (vagus)." },
            { id: "phy-cv-post5", question: "Frank-Starling law states that increased preload causes:", options: ["Decreased stroke volume", "No change in stroke volume", "Increased stroke volume via increased sarcomere stretch", "Decreased heart rate"], correctIndex: 2, explanation: "Starling's law: ↑preload → ↑end-diastolic volume → ↑sarcomere stretch → ↑actin-myosin overlap → ↑force of contraction → ↑stroke volume." },
          ],
          flashcards: [
            { front: "Cardiac AP Phase 2 (Plateau)?", back: "L-type Ca²⁺ influx — unique to cardiac muscle; prevents tetanus; 200–300 ms duration" },
            { front: "S1 and S2 heart sounds?", back: "S1 = AV valve closure (start systole); S2 = semilunar valve closure (start diastole)" },
            { front: "Vasovagal syncope management?", back: "Lay flat — Trendelenburg position (legs elevated) — increases venous return and cerebral perfusion" },
            { front: "RAAS pathway?", back: "Renin → Ang I → ACE → Ang II → Aldosterone + vasoconstriction + ADH" },
            { front: "Starling's law?", back: "Preload ↑ → sarcomere stretch ↑ → force ↑ → stroke volume ↑ — matches right and left output" },
          ],
        },
      ],
    },
    {
      id: "phy-u2",
      title: "Respiratory & Renal Physiology",
      topics: [
        {
          slug: "respiratory-physiology",
          title: "Respiratory Physiology & Lung Volumes",
          shortDescription: "Lung volumes, mechanics of breathing, gas exchange, CO₂ transport and control of respiration.",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Define and calculate lung volumes and capacities",
            "Explain pulmonary compliance and surfactant",
            "Describe gas exchange and oxygen transport",
            "Explain the central and peripheral control of breathing",
          ],
          notes: `<h2>Lung Volumes & Capacities</h2>
<table border="1" cellpadding="4">
  <tr><th>Volume/Capacity</th><th>Definition</th><th>Normal Value</th></tr>
  <tr><td>Tidal Volume (TV)</td><td>Air per normal breath</td><td>500 mL</td></tr>
  <tr><td>Inspiratory Reserve Volume (IRV)</td><td>Extra air on max inspiration</td><td>3000 mL</td></tr>
  <tr><td>Expiratory Reserve Volume (ERV)</td><td>Extra air on max expiration</td><td>1200 mL</td></tr>
  <tr><td>Residual Volume (RV)</td><td>Air remaining after max expiration (NOT measurable by spirometry)</td><td>1200 mL</td></tr>
  <tr><td>Vital Capacity (VC)</td><td>TV + IRV + ERV</td><td>4700 mL</td></tr>
  <tr><td>Total Lung Capacity (TLC)</td><td>VC + RV</td><td>5900 mL</td></tr>
  <tr><td>Functional Residual Capacity (FRC)</td><td>ERV + RV (lung volume at end of normal expiration)</td><td>2400 mL</td></tr>
  <tr><td>Inspiratory Capacity (IC)</td><td>TV + IRV</td><td>3500 mL</td></tr>
</table>
<p><strong>Spirometry</strong>: measures all except RV, FRC, TLC. Helium dilution or body plethysmograph for RV.</p>
<p><strong>FEV₁/FVC ratio</strong>: obstructive lung disease (asthma, COPD) = decreased ratio <70% (FEV₁ more affected); restrictive disease (fibrosis) = both reduced but ratio preserved (>70%).</p>
<h3>Mechanics of Breathing</h3>
<p><strong>Inspiration</strong>: diaphragm (primary muscle, CN phrenic C3–5) contracts → domes descend → intrathoracic volume increases → intrapulmonary pressure falls below atmospheric → air flows in. External intercostals assist (T1–11 intercostal nerves).</p>
<p><strong>Surfactant</strong>: phospholipid (DPPC — dipalmitoyl phosphatidylcholine); produced by Type II pneumocytes; reduces surface tension in alveoli; prevents alveolar collapse (atelectasis). Deficiency in premature newborns → neonatal respiratory distress syndrome (NRDS) — treated with exogenous surfactant + CPAP.</p>
<p><strong>Compliance</strong> = change in volume / change in pressure. Decreased compliance (stiff lungs) = pulmonary fibrosis. Increased compliance (floppy lungs) = emphysema. Work of breathing increased in both.</p>
<h3>Gas Exchange & Transport</h3>
<p><strong>Alveolar gas equation</strong>: PAO₂ = PiO₂ − (PaCO₂/RQ) ≈ 100 mmHg. Normal AaDO₂ gradient <15 mmHg. Increased in V/Q mismatch, shunt, diffusion impairment.</p>
<p><strong>O₂ transport</strong>: 97% as oxyhaemoglobin + 3% dissolved. <strong>CO₂ transport</strong>: 70% as bicarbonate (CO₂ + H₂O ↔ H₂CO₃ ↔ HCO₃⁻ + H⁺ via carbonic anhydrase in RBCs) + 23% carbaminoHb + 7% dissolved.</p>
<h3>Control of Respiration</h3>
<p><strong>Medullary respiratory centres</strong>: Dorsal respiratory group (DRG) — inspiratory; Ventral respiratory group (VRG) — expiratory. Pontine centres: apneustic centre (prolongs inspiration), pneumotaxic centre (switches inspiration off).</p>
<p><strong>Central chemoreceptors</strong>: ventral surface of medulla; respond to CO₂/pH changes in CSF; most potent respiratory stimulus. <strong>Peripheral chemoreceptors</strong>: carotid bodies (CN IX) and aortic bodies (CN X); respond to ↓PaO₂, ↑PaCO₂, ↓pH. <strong>Hypoxic drive</strong> in COPD: chronic CO₂ retention → central receptors adapt → O₂ becomes primary drive — giving 100% O₂ may remove hypoxic drive and cause apnoea.</p>`,
          keyPoints: [
            "RV cannot be measured by spirometry — requires helium dilution or body plethysmography",
            "FEV₁/FVC <70% = obstructive disease; >70% with reduced VC = restrictive disease",
            "Surfactant (DPPC) from Type II pneumocytes — prevents alveolar collapse; absent in premature babies → NRDS",
            "CO₂ transport: 70% as bicarbonate via carbonic anhydrase in RBCs",
            "In COPD patients, giving 100% O₂ may remove hypoxic drive — risk of respiratory depression",
          ],
          mnemonics: [
            "Lung volumes: TIE RV on a cap: Tidal, IRV, ERV, RV — capacities: VCI (Vital Capacity = IRV+TV+ERV), FRC = ERV+RV, IC = IRV+TV, TLC = all",
            "CO₂ transport 70-23-7: 70% bicarb, 23% carbamino-Hb, 7% dissolved — 'Seventy-Twenty-Three-Seven'",
          ],
          clinicalRelevance: "Dental patients with COPD should not receive high-flow O₂ during sedation or emergencies — their respiratory drive may be hypoxia-dependent. Patients with asthma (obstructive pattern) may have aspirin-sensitive asthma (Samter's triad) — avoid aspirin, NSAIDs. Nitrous oxide dental sedation is contraindicated in severe COPD and in patients with vitamin B12 deficiency (irreversibly oxidises cobalt in B12).",
          vivaQuestions: [
            { q: "What is surfactant and what happens when it is deficient?", a: "Pulmonary surfactant is a mixture of phospholipids (mainly dipalmitoyl phosphatidylcholine, DPPC) and proteins (SP-A, SP-B, SP-C, SP-D) produced by Type II alveolar pneumocytes. It reduces surface tension in alveoli, preventing collapse during expiration (by Laplace's law: pressure = 2T/r; surfactant reduces T, especially in small alveoli, preventing them from emptying into larger ones). Deficiency in premature neonates (<34 weeks gestation) — Type II cells immature — causes Neonatal Respiratory Distress Syndrome (NRDS), formerly hyaline membrane disease: grunting, cyanosis, intercostal recession at birth. Treatment: exogenous surfactant instillation via ET tube + CPAP/mechanical ventilation. Antenatal corticosteroids (betamethasone) accelerate surfactant production in premature labour." },
            { q: "How is CO₂ transported in blood?", a: "Carbon dioxide produced in tissues is transported in blood in three forms: (1) As bicarbonate (HCO₃⁻) — 70%: CO₂ diffuses into RBCs, where carbonic anhydrase rapidly converts it to carbonic acid (H₂CO₃), which dissociates to H⁺ + HCO₃⁻. HCO₃⁻ exits RBC via chloride shift (Cl⁻ enters to maintain electrical neutrality). H⁺ is buffered by Hb. (2) As carbamino-Hb — 23%: CO₂ binds to N-terminal amino groups of Hb chains (not to haem). Deoxygenated Hb binds CO₂ better (Haldane effect). (3) Dissolved in plasma — 7%: CO₂ is more soluble than O₂. At the lungs, all forms release CO₂ for exhalation." },
            { q: "Explain the ventilation-perfusion (V/Q) ratio and its clinical significance.", a: "V/Q ratio is the ratio of alveolar ventilation to pulmonary blood flow. Normal overall V/Q = 0.8. It varies in the lung: apex has higher V/Q (better ventilated than perfused due to gravity); base has lower V/Q (better perfused than ventilated). V/Q mismatch impairs gas exchange: low V/Q regions (e.g., mucus plugging, pneumonia) = perfusion without ventilation = wasted perfusion = shunt-like effect → hypoxaemia. High V/Q regions (e.g., pulmonary embolism) = ventilation without perfusion = wasted ventilation = dead space → hypocapnia in that region. Assessment: A-a gradient; 100% O₂ corrects hypoxaemia from V/Q mismatch but NOT true shunt (R→L cardiac shunt)." },
            { q: "Describe the control of breathing and chemoreceptors.", a: "Breathing is controlled by respiratory centres in the brainstem: dorsal respiratory group (DRG, nucleus tractus solitarius) generates basic rhythm and inspiratory drive; ventral respiratory group (Bötzinger complex, pre-Bötzinger complex) generates expiratory rhythm and forced breathing; pneumotaxic centre (nucleus parabrachialis, pons) limits inspiration duration; apneustic centre (lower pons) promotes inspiration. Chemical control: central chemoreceptors on ventrolateral medullary surface respond to changes in CO₂/pH of CSF — the most potent stimulus; even 1 mmHg rise in PaCO₂ increases ventilation 1–4 L/min. Peripheral chemoreceptors (carotid bodies, CN IX; aortic bodies, CN X) respond to PaO₂ <60 mmHg, increased PaCO₂, and decreased pH. In COPD with chronic CO₂ retention, central receptors are chronically reset to high CO₂ — hypoxic drive (peripheral chemoreceptors responding to low O₂) becomes the primary stimulus." },
            { q: "Differentiate obstructive from restrictive lung disease using spirometry.", a: "Obstructive lung disease (asthma, COPD, bronchiectasis): increased airway resistance → impaired expiratory flow; FEV₁ markedly reduced while FVC is less affected → FEV₁/FVC ratio reduced (<70%); TLC may be increased (air trapping); RV increased. Restrictive lung disease (pulmonary fibrosis, neuromuscular disease, chest wall deformity): reduced lung compliance or expansion → reduced lung volumes; FVC reduced, FEV₁ also reduced but proportionally → FEV₁/FVC ratio normal or increased (>70%); TLC reduced. Flow-volume loop: obstructive = scooped-out expiratory curve (concave); restrictive = smaller loop maintaining normal shape." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "phy-res-pre1", question: "Surfactant is produced by which lung cell?", options: ["Type I pneumocytes", "Type II pneumocytes", "Clara cells", "Alveolar macrophages"], correctIndex: 1, explanation: "Type II pneumocytes (granular pneumocytes) produce pulmonary surfactant (DPPC). Type I cells are thin for gas exchange. Clara cells produce mucus and metabolise toxins in bronchioles." },
            { id: "phy-res-pre2", question: "FEV₁/FVC ratio <70% indicates:", options: ["Restrictive lung disease", "Normal lungs", "Obstructive lung disease", "Pulmonary fibrosis specifically"], correctIndex: 2, explanation: "FEV₁/FVC <70% = obstructive pattern (asthma, COPD) — expiratory flow is reduced relatively more than total capacity. Restrictive disease has reduced FVC but normal or high FEV₁/FVC." },
            { id: "phy-res-pre3", question: "Which form carries the most CO₂ in blood?", options: ["Dissolved CO₂", "Carbamino-Hb", "Bicarbonate (HCO₃⁻)", "Carbonic acid"], correctIndex: 2, explanation: "70% of CO₂ is transported as bicarbonate (formed in RBCs via carbonic anhydrase, then transported to lungs where it converts back to CO₂)." },
          ],
          postTestQuestions: [
            { id: "phy-res-post1", question: "Residual volume (RV) cannot be measured by:", options: ["Helium dilution method", "Body plethysmography", "Spirometry", "Nitrogen washout"], correctIndex: 2, explanation: "RV is the air remaining after maximal expiration — cannot be exhaled into a spirometer. Indirect methods: helium dilution, nitrogen washout, or body plethysmography." },
            { id: "phy-res-post2", question: "The most potent stimulus for ventilation is:", options: ["Decreased PaO₂ <60 mmHg", "Increased PaCO₂", "Decreased blood pH", "Increased temperature"], correctIndex: 1, explanation: "Rising PaCO₂ detected by central chemoreceptors in the medulla is the most potent respiratory stimulus — even 1 mmHg rise markedly increases ventilation." },
            { id: "phy-res-post3", question: "In COPD patients on long-term high-flow O₂, there is risk of:", options: ["Oxygen toxicity to retina", "Removal of hypoxic drive causing respiratory depression", "Increased CO₂ production", "Peripheral vasodilation only"], correctIndex: 1, explanation: "In severe COPD with chronic CO₂ retention, central chemoreceptors are reset. Hypoxia (PaO₂ <60) becomes the primary respiratory drive (hypoxic drive). High-flow O₂ corrects hypoxaemia and removes this drive → risk of hypoventilation and CO₂ retention worsening." },
            { id: "phy-res-post4", question: "Chloride shift in RBCs occurs to maintain electroneutrality when:", options: ["O₂ enters the RBC", "HCO₃⁻ exits the RBC during CO₂ transport", "H⁺ leaves the RBC", "CO₂ binds to Hb"], correctIndex: 1, explanation: "When HCO₃⁻ exits the RBC (during CO₂ loading in tissues), Cl⁻ enters via the anion exchanger (Band 3 protein) to maintain electrical neutrality — the Hamburger or chloride shift." },
            { id: "phy-res-post5", question: "Neonatal respiratory distress syndrome (NRDS) is caused by:", options: ["Meconium aspiration", "Deficiency of surfactant in premature lungs", "Excessive fluid in lungs at birth", "Choanal atresia"], correctIndex: 1, explanation: "NRDS (hyaline membrane disease) occurs in premature neonates (<34 weeks) due to immature Type II pneumocytes producing insufficient surfactant → alveolar collapse → respiratory failure." },
          ],
          flashcards: [
            { front: "Residual Volume (RV)?", back: "Air remaining after maximum expiration — CANNOT be measured by spirometry" },
            { front: "FEV₁/FVC <70% indicates?", back: "Obstructive lung disease (asthma, COPD)" },
            { front: "CO₂ transport: percentages?", back: "70% bicarbonate, 23% carbamino-Hb, 7% dissolved" },
            { front: "Surfactant — cell and function?", back: "Type II pneumocytes; reduces alveolar surface tension; prevents alveolar collapse (DPPC)" },
            { front: "COPD and O₂ risk?", back: "May remove hypoxic drive → respiratory depression; use controlled low-flow O₂ (28% Venturi)" },
          ],
        },
      ],
    },
    {
      id: "phy-u3",
      title: "Pain Physiology & Dental Physiology",
      topics: [
        {
          slug: "pain-physiology",
          title: "Pain Physiology & Gate Control Theory",
          shortDescription: "Nociceptors, pain pathways, Gate Control Theory, endogenous opioids and dental pain mechanisms.",
          difficulty: "medium",
          estimatedMinutes: 40,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Classify pain fibres and their properties",
            "Describe the spinothalamic tract pathway for pain",
            "Explain the Gate Control Theory of pain",
            "Relate endogenous opioids to dental pain management",
          ],
          notes: `<h2>Pain Physiology</h2>
<p><strong>IASP definition of pain</strong>: "An unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage."</p>
<h3>Pain Receptors (Nociceptors)</h3>
<p>Free nerve endings in skin, muscles, joints, and viscera. Stimulated by: mechanical pressure, heat (>45°C), cold (<15°C), and chemical mediators (bradykinin, prostaglandins, substance P, histamine, K⁺).</p>
<h3>Pain Fibres</h3>
<table border="1" cellpadding="4">
  <tr><th>Fibre Type</th><th>Myelination</th><th>Diameter</th><th>Conduction Velocity</th><th>Pain Type</th></tr>
  <tr><td>Aδ (A-delta)</td><td>Lightly myelinated</td><td>1–5 μm</td><td>5–30 m/s</td><td>First pain — sharp, well-localised, fast</td></tr>
  <tr><td>C fibres</td><td>Unmyelinated</td><td>0.2–1.5 μm</td><td>0.5–2 m/s</td><td>Second pain — slow, dull, burning, poorly localised</td></tr>
</table>
<p>In the dental pulp: Aδ fibres respond to cold (hydrodynamic stimulus) → sharp pain in reversible pulpitis. C fibres respond to heat → slow throbbing pain in irreversible pulpitis and necrosis.</p>
<h3>Spinothalamic Tract (Anterolateral System)</h3>
<ol>
  <li>1st order neuron: periphery → dorsal horn of spinal cord (synapse in substantia gelatinosa, Rexed laminae I and V)</li>
  <li>2nd order neuron: crosses in anterior white commissure → contralateral spinothalamic tract → thalamus (VPL nucleus)</li>
  <li>3rd order neuron: thalamus → somatosensory cortex (postcentral gyrus — conscious pain perception)</li>
</ol>
<p><strong>Trigeminal pain</strong>: 1st order neurons travel via CN V → trigeminal nucleus in pons/medulla (spinal trigeminal nucleus: V = pars caudalis for pain/temperature) → 2nd order crosses → VPM thalamus → somatosensory cortex.</p>
<h3>Gate Control Theory (Melzack & Wall, 1965)</h3>
<p>Proposed that pain transmission is modulated in the dorsal horn. A "gate" in the substantia gelatinosa (SG) of the dorsal horn controls transmission:</p>
<ul>
  <li><strong>Large diameter myelinated fibres (Aβ)</strong> — touch, pressure — CLOSE the gate → inhibit pain transmission → explains why rubbing a hurt area relieves pain</li>
  <li><strong>Small diameter fibres (Aδ and C)</strong> — nociceptors — OPEN the gate → facilitate pain transmission</li>
  <li><strong>Descending control</strong> from brain also modulates gate (periaqueductal grey, raphe nuclei)</li>
</ul>
<p>Applications: TENS (transcutaneous electrical nerve stimulation) stimulates Aβ fibres → closes gate. Acupuncture, massage, and distraction techniques also work via this mechanism.</p>
<h3>Endogenous Opioids</h3>
<p>Brain produces endogenous opioid peptides: <strong>endorphins</strong> (β-endorphin, hypothalamus/pituitary), <strong>enkephalins</strong> (widely distributed, particularly substantia gelatinosa), <strong>dynorphins</strong>. These bind opioid receptors (μ, δ, κ) → inhibit adenylyl cyclase → reduce neuronal excitability → analgesia. Exercise, stress, acupuncture trigger endorphin release.</p>
<h3>Referred Pain</h3>
<p>Pain perceived at a site distant from its origin. Mechanism: <strong>convergence theory</strong> — primary afferent neurons from different body parts converge on the same 2nd order neuron → brain misidentifies origin. Example: myocardial ischaemia → pain referred to left arm and jaw (via C8–T2 convergence). Dental relevance: upper molar pain may be referred to ear (auriculotemporal nerve territory); lower molar pain to ear or neck.</p>`,
          keyPoints: [
            "Aδ fibres: first pain (sharp, fast) — responds to cold in dental pulp (reversible pulpitis)",
            "C fibres: second pain (slow, dull) — responds to heat in pulp (irreversible pulpitis, necrosis)",
            "Gate Control Theory: large Aβ fibres CLOSE the gate; Aδ/C fibres OPEN it",
            "Spinothalamic tract crosses in anterior white commissure — hence lesion gives contralateral pain/temperature loss",
            "Referred dental pain: upper molars → cheek/ear; lower molars → ear/neck; cardiac pain → jaw",
          ],
          mnemonics: [
            "Pain fibres: ABCs of pain: Aβ = touch (closes gate), Aδ = first sharp pain, C = chronic dull pain",
            "Spinothalamic tract crosses: PAIN is CONTRA-lateral (spinothalamic crosses early in spinal cord; dorsal columns do NOT cross until medulla — so cord hemisection = Brown-Séquard syndrome: ipsilateral proprioception loss + contralateral pain/temperature loss)",
          ],
          clinicalRelevance: "Understanding Aδ vs C fibre responses helps explain why cold testing (Aδ) differentiates reversible (sharp, brief, resolves) from irreversible pulpitis (lingers). Referred pain from lower molars to the ear is commonly misdiagnosed as otitis media — dental examination required. Gate control theory explains why TENS units and vibration (Vibraject) reduce injection discomfort in dentistry.",
          vivaQuestions: [
            { q: "Explain the Gate Control Theory of pain and its clinical applications.", a: "The Gate Control Theory, proposed by Melzack and Wall (1965), states that pain transmission in the dorsal horn of the spinal cord (substantia gelatinosa) is modulated by a gate mechanism. Large-diameter myelinated Aβ fibres (carrying touch, vibration, pressure) activate inhibitory interneurons that 'close the gate' — reducing transmission of pain signals from Aδ and C fibres to higher centres. Conversely, small-diameter Aδ and C fibres 'open the gate' by inhibiting these interneurons. Descending pathways from the periaqueductal grey matter and raphe nuclei also modulate the gate. Clinical applications: TENS (transcutaneous electrical nerve stimulation) stimulates Aβ fibres, closing the gate; rubbing an injured area relieves pain (Aβ input); vibration devices (Vibraject) during dental injections; acupuncture; distraction techniques in paediatric dentistry." },
            { q: "What is the difference between Aδ and C fibres in dental pulp pain?", a: "Aδ fibres are lightly myelinated, with conduction velocity 5–30 m/s, and mediate 'first pain' — sharp, well-localised, and fast. In the dental pulp, Aδ fibres are concentrated in the outer dentine and odontoblastic layer; they respond to fluid movement in dentinal tubules (hydrodynamic theory of dentinal sensitivity) triggered by cold, osmotic changes, or mechanical stimuli. This produces the characteristic sharp, well-localised pain of dentinal hypersensitivity and reversible pulpitis that resolves quickly after stimulus removal. C fibres are unmyelinated, slow-conducting (0.5–2 m/s), and mediate 'second pain' — slow, dull, burning, throbbing, poorly localised. In irreversible pulpitis, the main C fibre pain (spontaneous, lingering, nocturnal, throbbing) predominates due to pulp inflammation activating C nociceptors directly." },
            { q: "Describe the anatomy of the pain pathway from tooth to cerebral cortex.", a: "Dental pain signals from the tooth pulp travel via small myelinated Aδ and unmyelinated C fibres in the inferior alveolar nerve (lower teeth) or superior alveolar nerves (upper teeth) → to the trigeminal ganglion (Gasserian ganglion) — the first-order neuron cell body. From there, central processes descend as the spinal trigeminal tract to synapse in the spinal trigeminal nucleus pars caudalis (in the medulla/upper cervical cord at C1–C2 level). Second-order neurons cross the midline and ascend in the trigeminal lemniscus (quintothalamic tract) to the VPM (ventral posteromedial) nucleus of the thalamus. Third-order neurons from VPM project to the somatosensory cortex (postcentral gyrus, face area — homunculus) for conscious pain localisation." },
            { q: "What are endogenous opioids and how do they modulate pain?", a: "Endogenous opioids are neurotransmitters/neuromodulators that naturally activate opioid receptors (μ, δ, κ) to produce analgesia. Three families: β-endorphin (from hypothalamus and anterior pituitary — from POMC precursor), enkephalins (widely distributed in CNS and dorsal horn — from proenkephalin), and dynorphins (from prodynorphin). Mechanism of action: opioid receptors are G-protein coupled (Gi) — when activated, they decrease cAMP, open K⁺ channels (hyperpolarisation), close voltage-gated Ca²⁺ channels, reducing neuronal excitability and neurotransmitter release. Result: decreased pain transmission at dorsal horn level and reduced perception at higher centres. Endogenous opioid release is triggered by: intense exercise (endorphin rush), acupuncture, stress, and certain pain relief techniques. Exogenous opioids (morphine, codeine, tramadol) mimic this mechanism." },
            { q: "What is the hydrodynamic theory of dentinal sensitivity?", a: "The hydrodynamic theory, proposed by Brannstrom, is the most widely accepted explanation for dentinal hypersensitivity. Dentinal tubules contain fluid and extend from the pulp to the dentino-enamel junction. External stimuli (cold, heat, air blast, osmotic/tactile stimuli) cause rapid movement of this dentinal fluid either inward or outward. This fluid movement mechanically deforms the Aδ fibre endings (positioned in the inner dentine and around odontoblastic processes) at the dentinal tubule openings, triggering an action potential and producing sharp, well-localised pain. Cold causes outward fluid movement (faster); heat causes inward movement. This explains why cold is the most effective vitality test stimulus, why air drying is painful in exposed dentine, and why desensitising agents (potassium nitrate, fluoride varnish, GIC) block tubules to reduce fluid movement." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "phy-pain-pre1", question: "Aδ fibres in dental pulp respond to which stimulus in reversible pulpitis?", options: ["Spontaneous pain", "Heat", "Cold (hydrodynamic mechanism)", "Percussion"], correctIndex: 2, explanation: "Aδ fibres respond to cold via fluid movement in dentinal tubules (hydrodynamic theory) — producing sharp, brief pain in reversible pulpitis that resolves quickly." },
            { id: "phy-pain-pre2", question: "Gate Control Theory: which fibres CLOSE the gate to reduce pain?", options: ["C fibres", "Aδ fibres", "Large Aβ fibres (touch/vibration)", "Sympathetic fibres"], correctIndex: 2, explanation: "Large diameter Aβ fibres (touch, vibration, pressure) activate SG interneurons that CLOSE the gate — explaining why rubbing relieves pain and TENS works." },
            { id: "phy-pain-pre3", question: "The spinothalamic tract crosses in which location?", options: ["Internal capsule", "Anterior white commissure of the spinal cord", "Medial lemniscus in medulla", "Cerebral peduncle"], correctIndex: 1, explanation: "Spinothalamic tract (pain and temperature): 2nd order neuron crosses in the anterior white commissure at the same segmental level — hence lesions cause contralateral pain/temperature loss BELOW the level." },
          ],
          postTestQuestions: [
            { id: "phy-pain-post1", question: "C fibres in the pulp respond mainly to:", options: ["Cold stimuli (well-localised)", "Heat and tissue damage (dull throbbing pain)", "Touch only", "Osmotic changes only"], correctIndex: 1, explanation: "C fibres carry second pain (slow, dull, throbbing) from heat and direct tissue damage. In irreversible pulpitis, C fibre-mediated spontaneous aching/throbbing pain predominates." },
            { id: "phy-pain-post2", question: "Referred cardiac pain to the jaw is mediated via convergence of:", options: ["C2–C4 dermatomes", "C8–T2 dermatomes and CN V", "V1 and C3 convergence", "CN IX and CN X"], correctIndex: 1, explanation: "Cardiac pain (via T1–T2 sympathetic afferents) can converge with somatic pain fibres from the jaw (via CN V and C8) on the same 2nd order neurons, causing referred pain to the jaw, ear, and left arm." },
            { id: "phy-pain-post3", question: "TENS (Transcutaneous Electrical Nerve Stimulation) reduces pain by:", options: ["Blocking C fibres directly", "Releasing opioids systemically", "Stimulating Aβ fibres to close the pain gate", "Inducing local anaesthesia"], correctIndex: 2, explanation: "TENS stimulates large Aβ fibres (low intensity, high frequency setting) → activates SG inhibitory interneurons → closes pain gate in dorsal horn (Gate Control Theory)." },
            { id: "phy-pain-post4", question: "The hydrodynamic theory of dentinal hypersensitivity was proposed by:", options: ["Melzack and Wall", "Brannstrom", "Hunter", "Andrews"], correctIndex: 1, explanation: "Brannstrom proposed the hydrodynamic (fluid movement) theory — fluid in dentinal tubules is displaced by stimuli, deforming Aδ fibre endings → pain." },
            { id: "phy-pain-post5", question: "Endogenous opioids include all EXCEPT:", options: ["β-Endorphin", "Enkephalin", "Dynorphin", "Substance P"], correctIndex: 3, explanation: "β-Endorphin, enkephalins, and dynorphins are endogenous opioids. Substance P is an excitatory neuropeptide that INCREASES pain transmission — not an endogenous analgesic." },
          ],
          flashcards: [
            { front: "Aδ vs C fibres in dental pain?", back: "Aδ = sharp, fast, cold response (reversible pulpitis); C = slow, dull, throbbing, heat response (irreversible pulpitis)" },
            { front: "Gate Control Theory: who closes the gate?", back: "Large Aβ fibres (touch/vibration) close the gate; Aδ/C fibres open it; TENS works via Aβ stimulation" },
            { front: "Spinothalamic tract crossing?", back: "Crosses in anterior white commissure at spinal cord level — contralateral pain/temperature below lesion" },
            { front: "Hydrodynamic theory of dentinal sensitivity?", back: "Brannstrom: fluid movement in dentinal tubules → Aδ fibre deformation → sharp pain (cold moves fluid fastest)" },
            { front: "Referred pain mechanism?", back: "Convergence theory: afferents from different areas converge on same 2nd order neuron — brain misidentifies source" },
          ],
        },
      ],
    },
  ],
};
