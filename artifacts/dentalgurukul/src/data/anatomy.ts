import { Subject } from "./subjects";

export const anatomySubject: Subject = {
  slug: "anatomy",
  title: "Head, Neck & Brain Anatomy",
  units: [
    {
      id: "anat-u1",
      title: "Skull & Cranial Bones",
      topics: [
        {
          slug: "norma-views-foramina",
          title: "Norma Views, Sutures & Foramina",
          shortDescription: "The five norma views of the skull, cranial sutures, fontanelles and key foramina relevant to dentistry.",
          difficulty: "medium",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the five norma views of the skull and identify structures in each",
            "Name the major cranial sutures and their clinical significance",
            "Locate the anterior and posterior fontanelles and state their closure times",
            "Identify key foramina and their contents relevant to dental anaesthesia",
          ],
          notes: `<h2>Norma Views of the Skull</h2>
<p>The skull is examined from five views: <strong>norma verticalis</strong> (superior), <strong>norma occipitalis</strong> (posterior), <strong>norma frontalis</strong> (anterior), <strong>norma lateralis</strong> (lateral), and <strong>norma basalis</strong> (inferior).</p>
<h3>Norma Verticalis</h3>
<p>Shows: sagittal suture (between parietal bones), coronal suture (frontal-parietal), lambdoid suture (parietal-occipital). The bregma is the junction of sagittal + coronal sutures; lambda is the junction of sagittal + lambdoid sutures.</p>
<h3>Norma Lateralis</h3>
<p>Shows the <strong>pterion</strong> — the H-shaped junction of frontal, parietal, temporal and sphenoid bones. This is the thinnest part of the skull vault and overlies the anterior division of the middle meningeal artery. Fracture here causes extradural haematoma. The <strong>squamosal suture</strong> separates temporal from parietal bones.</p>
<h3>Norma Basalis</h3>
<p>Key structures: foramen magnum (CN XII exits, medulla enters), jugular foramen (CN IX, X, XI), foramen ovale (V3 — mandibular nerve, basis of all inferior alveolar nerve block anatomy), foramen rotundum (V2 — maxillary nerve), foramen spinosum (middle meningeal artery), internal acoustic meatus (CN VII, VIII), stylomastoid foramen (CN VII exit), incisive foramen (nasopalatine nerve, nasopalatine vessels), greater palatine foramen (greater palatine nerve and artery — basis of palatal injection), lesser palatine foramen (lesser palatine nerve — soft palate sensation).</p>
<h3>Fontanelles</h3>
<ul>
  <li><strong>Anterior fontanelle</strong> (bregma): largest; diamond-shaped; closes at <strong>18 months</strong>. Bulging = raised ICP; sunken = dehydration.</li>
  <li><strong>Posterior fontanelle</strong> (lambda): triangular; closes at <strong>2–3 months</strong>.</li>
  <li>Mastoid fontanelle: closes at 1 year.</li>
  <li>Sphenoidal fontanelle: closes at 6 months.</li>
</ul>
<h3>Cranial Sutures</h3>
<p>Sutures are fibrous joints allowing growth. Premature fusion = <strong>craniosynostosis</strong>. Sagittal craniosynostosis causes scaphocephaly (boat-shaped skull). Coronal craniosynostosis causes brachycephaly. All sutures eventually ossify in adulthood.</p>
<h3>Radiographic Landmarks</h3>
<p><strong>Reid's baseline</strong>: line from inferior orbital margin to upper border of external auditory meatus — used as a reference for skull X-rays. <strong>Frankfurt horizontal plane</strong>: from upper border of EAM to lower orbital margin — used in cephalometry.</p>`,
          keyPoints: [
            "Pterion = thinnest skull = middle meningeal artery = extradural haematoma risk",
            "Foramen ovale transmits V3 (mandibular nerve) — basis of inferior alveolar block",
            "Greater palatine foramen transmits greater palatine nerve and artery — used for palatal infiltration",
            "Anterior fontanelle closes at 18 months; posterior at 2–3 months",
            "Bregma = coronal + sagittal suture junction; Lambda = lambdoid + sagittal suture junction",
          ],
          mnemonics: [
            "IOOCM for norma basalis foramina contents: Incisive (nasopalatine), Ovale (V3), Ovale-adjacent spinosum (MMA), Carotid canal (ICA), Magnum (medulla + XII)",
            "SOFT for fontanelles closure order: Sphenoidal (6m), pOsterior (2-3m), Frontal/mastoid (12m), anTerior (18m) — Anterior is LAST",
          ],
          clinicalRelevance: "Knowledge of foramen ovale and foramen rotundum is essential for understanding the anatomical basis of inferior alveolar and infraorbital nerve blocks. The greater and lesser palatine foramina guide palatal injection sites for maxillary molar extraction.",
          vivaQuestions: [
            { q: "What passes through foramen ovale and why is it important in dentistry?", a: "Foramen ovale transmits the mandibular division of the trigeminal nerve (V3), the lesser petrosal nerve, and the accessory meningeal artery. In dentistry, V3 is the most important nerve — it supplies sensation to the lower teeth, lower lip, and anterior 2/3 of the tongue (via lingual nerve), and motor supply to the muscles of mastication. The inferior alveolar nerve, a branch of V3, is blocked at the mandibular foramen in the inferior alveolar nerve block, the most common dental local anaesthesia technique." },
            { q: "What is the clinical significance of the pterion?", a: "The pterion is the H-shaped junction of the frontal, parietal, temporal, and sphenoid bones at the temporal fossa. It is the thinnest area of the skull vault (only 2–3 mm thick) and underlies the anterior division of the middle meningeal artery. A blow to the temple causing a temporal bone fracture may rupture this artery, resulting in extradural (epidural) haematoma — a neurosurgical emergency characterised by a lucid interval followed by rapid neurological deterioration." },
            { q: "Name the major cranial sutures and what bones they connect.", a: "The coronal suture connects the frontal and parietal bones. The sagittal suture connects the two parietal bones. The lambdoid suture connects the parietal bones to the occipital bone. The squamosal suture connects the temporal and parietal bones. Premature fusion of any suture (craniosynostosis) leads to compensatory skull deformities — sagittal synostosis causes scaphocephaly, coronal synostosis causes brachycephaly or plagiocephaly." },
            { q: "What are the contents of the foramen magnum?", a: "The foramen magnum transmits the medulla oblongata and its meningeal coverings, the vertebral arteries and their meningeal branches, the anterior and posterior spinal arteries, and the roots of the accessory nerve (CN XI — spinal root). The hypoglossal nerves (CN XII) exit via the hypoglossal canals just lateral to the foramen magnum, not through it directly." },
            { q: "Describe the greater palatine foramen and its clinical application.", a: "The greater palatine foramen is located in the horizontal plate of the palatine bone, typically medial to the upper third molar, approximately 1 cm medial to the gingival margin. It transmits the greater palatine nerve (branch of V2/maxillary) and greater palatine artery. Clinically, injection of local anaesthetic at this foramen (greater palatine nerve block) anaesthetises the hard palate mucosa from the maxillary canine to the posterior hard palate — useful for palatal procedures during upper molar extractions." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-norma-pre1", question: "The pterion overlies which artery, damage to which causes extradural haematoma?", options: ["Superficial temporal artery", "Middle meningeal artery", "Internal carotid artery", "Anterior meningeal artery"], correctIndex: 1, explanation: "The pterion overlies the anterior division of the middle meningeal artery. Fracture at pterion → arterial rupture → extradural haematoma." },
            { id: "anat-norma-pre2", question: "Which nerve passes through the foramen ovale?", options: ["Ophthalmic nerve (V1)", "Maxillary nerve (V2)", "Mandibular nerve (V3)", "Facial nerve (VII)"], correctIndex: 2, explanation: "Foramen ovale transmits the mandibular nerve V3. V1 passes through superior orbital fissure; V2 through foramen rotundum." },
            { id: "anat-norma-pre3", question: "The anterior fontanelle normally closes at:", options: ["2–3 months", "6 months", "12 months", "18 months"], correctIndex: 3, explanation: "The anterior fontanelle (at bregma) is the largest and last to close — at approximately 18 months of age. The posterior fontanelle closes at 2–3 months." },
          ],
          postTestQuestions: [
            { id: "anat-norma-post1", question: "Which suture connects the frontal bone to the parietal bones?", options: ["Sagittal suture", "Lambdoid suture", "Squamosal suture", "Coronal suture"], correctIndex: 3, explanation: "The coronal suture separates the frontal bone anteriorly from the two parietal bones posteriorly." },
            { id: "anat-norma-post2", question: "Which view of the skull best shows the pterion?", options: ["Norma verticalis", "Norma frontalis", "Norma lateralis", "Norma basalis"], correctIndex: 2, explanation: "The pterion is a lateral structure best seen in norma lateralis (side view of skull)." },
            { id: "anat-norma-post3", question: "Greater palatine foramen is located medial to which tooth?", options: ["Upper first molar", "Upper second molar", "Upper third molar", "Upper second premolar"], correctIndex: 2, explanation: "The greater palatine foramen is located medial to the upper third molar, approximately 1 cm from the gingival margin." },
            { id: "anat-norma-post4", question: "What is Reid's baseline?", options: ["Line from nasion to menton", "Line from inferior orbital margin to upper border of EAM", "Line from SN to Frankfort horizontal", "Line from bregma to gonion"], correctIndex: 1, explanation: "Reid's baseline (orbitomeatal line) runs from the inferior orbital margin to the upper border of the external auditory meatus. It is the standard reference for skull radiography positioning." },
            { id: "anat-norma-post5", question: "Which foramen transmits the lesser petrosal nerve to the otic ganglion?", options: ["Foramen ovale", "Foramen spinosum", "Foramen lacerum", "Carotid canal"], correctIndex: 0, explanation: "The lesser petrosal nerve (carrying parasympathetic fibres from CN IX to the otic ganglion) exits the skull via the foramen ovale alongside the mandibular nerve V3." },
          ],
          flashcards: [
            { front: "What passes through foramen ovale?", back: "Mandibular nerve V3, lesser petrosal nerve, accessory meningeal artery" },
            { front: "Pterion overlies which artery?", back: "Anterior division of the middle meningeal artery — rupture causes extradural haematoma" },
            { front: "Anterior fontanelle closure time?", back: "18 months (largest fontanelle, last to close)" },
            { front: "Greater palatine foramen — location and contents?", back: "Medial to upper third molar; transmits greater palatine nerve (V2) and artery" },
            { front: "Reid's baseline", back: "From inferior orbital margin to upper border of external auditory meatus — skull X-ray reference" },
          ],
        },
        {
          slug: "mandible-maxilla-anatomy",
          title: "Mandible & Maxilla: Foramina & Landmarks",
          shortDescription: "Detailed anatomy of mandible and maxilla including foramina, processes, and dental surgical landmarks.",
          difficulty: "medium",
          estimatedMinutes: 40,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the parts of the mandible and identify surgical landmarks",
            "Locate the mandibular foramen and explain its relevance to IANB",
            "Identify maxillary foramina relevant to maxillary anaesthesia",
            "Explain the pterygomaxillary fissure and its contents",
          ],
          notes: `<h2>Mandible Anatomy</h2>
<p>The mandible is the only movable bone of the skull. It consists of: <strong>body</strong> (horizontal part bearing teeth), <strong>two rami</strong> (vertical parts), and various processes.</p>
<h3>Parts of the Ramus</h3>
<ul>
  <li><strong>Condylar process</strong>: head (condyle) + neck; articulates with temporal bone in TMJ</li>
  <li><strong>Coronoid process</strong>: attachment for temporalis muscle</li>
  <li><strong>Mandibular notch/sigmoid notch</strong>: between coronoid and condylar processes</li>
  <li><strong>Angle of mandible</strong>: junction of ramus and body; attachment of masseter and medial pterygoid</li>
</ul>
<h3>Key Foramina of the Mandible</h3>
<ul>
  <li><strong>Mandibular foramen</strong> (lingula): on medial surface of ramus; transmits inferior alveolar nerve and vessels; at midpoint of ramus height, 1 cm above occlusal plane; covered by lingula (Spix's spine); site of inferior alveolar nerve block (IANB)</li>
  <li><strong>Mental foramen</strong>: on lateral surface of body, below and between premolars (usually below 2nd premolar); transmits mental nerve and vessels; important in implant planning; mental nerve block here</li>
</ul>
<h3>Maxilla</h3>
<p>Paired bones forming: hard palate (palatine process), floor of orbit (orbital surface), anterior wall of maxillary sinus (infratemporal surface), and alveolar process bearing upper teeth.</p>
<h3>Key Foramina of Maxilla</h3>
<ul>
  <li><strong>Infraorbital foramen</strong>: below orbital rim; mental foramen of upper face; transmits infraorbital nerve (V2), artery, vein; used for infraorbital nerve block for upper anterior teeth</li>
  <li><strong>Posterior superior alveolar (PSA) foramina</strong>: on infratemporal surface; transmits PSA nerve and vessels to upper molars (except mesiobuccal root of 1st molar)</li>
  <li><strong>Incisive foramen</strong>: in midline of hard palate behind upper central incisors; transmits nasopalatine nerve and vessels</li>
</ul>
<h3>Pterygomaxillary Fissure</h3>
<p>Vertical fissure between pterygoid process of sphenoid and posterior surface of maxilla. Leads to pterygopalatine fossa. Transmits maxillary artery (terminal branch), posterior superior alveolar nerve, and palatine vessels. Important in pterygomaxillary injections (Gow-Gates technique landmark).</p>
<h3>Mylohyoid Groove & Line</h3>
<p>Mylohyoid groove runs from mandibular foramen downward — transmits mylohyoid nerve (motor to mylohyoid and anterior digastric). Mylohyoid line = attachment for mylohyoid muscle, separating submandibular fossa below from sublingual fossa above.</p>`,
          keyPoints: [
            "Mandibular foramen (covered by lingula) is the target of the inferior alveolar nerve block",
            "Mental foramen is below and between premolars — transmits mental nerve",
            "Infraorbital foramen transmits infraorbital nerve V2 — basis of infraorbital block",
            "Incisive foramen transmits nasopalatine nerve — anterior palatal injections",
            "Pterygomaxillary fissure leads to pterygopalatine fossa and is a landmark for Gow-Gates",
          ],
          mnemonics: [
            "LIPS for mandibular landmarks: Lingula covers mandibular foramen, Internal oblique ridge, Pterygomandibular raphe, Sigmoid notch",
            "PSA, MSA, ASA for maxillary nerve branches to upper teeth: Posterior Superior Alveolar (molars), Middle Superior Alveolar (premolars), Anterior Superior Alveolar (incisors, canine)",
          ],
          clinicalRelevance: "The lingula covering the mandibular foramen is the key landmark for the inferior alveolar nerve block — the most common dental injection. Incorrect positioning leads to failed blocks or complications. The mental foramen location is critical for implant placement in the anterior mandible to avoid nerve injury.",
          vivaQuestions: [
            { q: "Describe the location of the mandibular foramen and its relevance to inferior alveolar nerve block.", a: "The mandibular foramen is on the medial surface of the ramus, covered by the lingula (Spix's spine). It is located at approximately the midpoint of the ramus height, about 1 cm above the occlusal plane of the lower molars, and in the antero-posterior direction at the midpoint of the ramus. The inferior alveolar nerve and vessels enter here. For the IANB, the needle is directed toward this foramen, approaching from the contralateral premolar region, penetrating the pterygomandibular space, and depositing anaesthetic medial to the lingula." },
            { q: "What is the lingula and why is it clinically important?", a: "The lingula (Spix's spine) is a small bony projection on the medial surface of the ramus that partially covers the mandibular foramen. It gives attachment to the sphenomandibular ligament. Clinically, it is the landmark for the inferior alveolar nerve block — the needle must pass just medial and posterior to the lingula to deposit anaesthetic near the inferior alveolar nerve. If the needle hits the lingula, the injection is too anterior and will fail." },
            { q: "Where is the mental foramen and what are its surgical implications?", a: "The mental foramen is on the lateral surface of the mandibular body, typically below and between the apices of the first and second premolars, approximately 13 mm from the inferior border. The mental nerve (terminal branch of the inferior alveolar nerve) exits here along with the mental artery and vein. Surgically, it must be identified during anterior mandibular implant placement, bone grafting, or flap procedures to prevent mental nerve damage which causes paraesthesia or anaesthesia of the lower lip and chin." },
            { q: "Describe the contents of the pterygopalatine fossa.", a: "The pterygopalatine fossa is a small pyramidal space medial to the pterygomaxillary fissure. It contains: the maxillary nerve (V2) and its branches, the pterygopalatine ganglion (parasympathetic relay for lacrimal, nasal, and palatine glands), the third part of the maxillary artery and its branches, and the pterygoid plexus of veins. The fossa communicates with the infratemporal fossa via the pterygomaxillary fissure, the nasal cavity via the sphenopalatine foramen, and the orbit via the inferior orbital fissure." },
            { q: "What muscles attach to the mandible and what are their actions?", a: "Masseter (origin: zygomatic arch; insertion: lateral ramus/angle; action: elevation, protrusion). Temporalis (origin: temporal fossa; insertion: coronoid process; action: elevation and retrusion). Medial pterygoid (origin: medial pterygoid plate; insertion: medial ramus/angle; action: elevation, protrusion). Lateral pterygoid (origin: lateral pterygoid plate and greater wing sphenoid; insertion: condyle and articular disc; action: protrusion and depression — the only jaw-opening muscle among the muscles of mastication). Digastric anterior belly (mental symphysis; depression)." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-mand-pre1", question: "The lingula covers which foramen?", options: ["Mental foramen", "Incisive foramen", "Mandibular foramen", "Infraorbital foramen"], correctIndex: 2, explanation: "The lingula (Spix's spine) partially covers the mandibular foramen on the medial ramus surface — key landmark for inferior alveolar nerve block." },
            { id: "anat-mand-pre2", question: "The mental foramen is located:", options: ["Below the canine", "Below and between the premolars", "Below the first molar", "At the symphysis menti"], correctIndex: 1, explanation: "Mental foramen is typically below and between the first and second premolars. The mental nerve exits here." },
            { id: "anat-mand-pre3", question: "Which nerve exits through the infraorbital foramen?", options: ["Supraorbital nerve", "Infraorbital nerve (V2)", "Anterior superior alveolar nerve", "Zygomaticofacial nerve"], correctIndex: 1, explanation: "The infraorbital nerve, a branch of V2 (maxillary nerve), exits through the infraorbital foramen below the orbital rim." },
          ],
          postTestQuestions: [
            { id: "anat-mand-post1", question: "Temporalis muscle inserts onto which part of the mandible?", options: ["Angle", "Body", "Coronoid process", "Condyle"], correctIndex: 2, explanation: "Temporalis inserts onto the coronoid process and anterior border of the ramus. It elevates and retrudes the mandible." },
            { id: "anat-mand-post2", question: "The mylohyoid line divides which two fossae on the medial surface of the mandible?", options: ["Mandibular and mental", "Submandibular and sublingual", "Pterygoid and mandibular", "Parotid and sublingual"], correctIndex: 1, explanation: "The mylohyoid line divides the submandibular fossa (below) from the sublingual fossa (above) on the medial surface of the mandible." },
            { id: "anat-mand-post3", question: "Which structure is transmitted by the incisive foramen in the palate?", options: ["Greater palatine nerve", "Lesser palatine nerve", "Nasopalatine nerve and vessels", "Anterior superior alveolar nerve"], correctIndex: 2, explanation: "The incisive foramen in the midline of the hard palate transmits the nasopalatine nerve (V2) and nasopalatine vessels. Injection here anaesthetises the anterior hard palate." },
            { id: "anat-mand-post4", question: "The posterior superior alveolar foramen is located on which surface of the maxilla?", options: ["Orbital surface", "Nasal surface", "Infratemporal surface", "Anterior surface"], correctIndex: 2, explanation: "The PSA foramina are on the infratemporal (posterior) surface of the maxilla. The PSA nerve passes through them to supply the upper molars." },
            { id: "anat-mand-post5", question: "Which muscle opens the jaw (depresses the mandible)?", options: ["Masseter", "Temporalis", "Medial pterygoid", "Lateral pterygoid"], correctIndex: 3, explanation: "The lateral pterygoid is the only muscle of mastication that opens the jaw by protracting and depressing the mandible. The other three (masseter, temporalis, medial pterygoid) all close the jaw." },
          ],
          flashcards: [
            { front: "Lingula covers which foramen?", back: "Mandibular foramen — inferior alveolar nerve and vessels enter here" },
            { front: "Mental foramen location?", back: "Below and between premolars (usually 2nd premolar area) — mental nerve exits" },
            { front: "Infraorbital foramen — contents and clinical use?", back: "Infraorbital nerve V2 — infraorbital block for upper anterior teeth anaesthesia" },
            { front: "Pterygomaxillary fissure leads to?", back: "Pterygopalatine fossa (contains V2, pterygopalatine ganglion, maxillary artery)" },
            { front: "Muscle attached to coronoid process?", back: "Temporalis muscle — elevation and retrusion of mandible" },
          ],
        },
      ],
    },
    {
      id: "anat-u2",
      title: "Muscles of Mastication & TMJ",
      topics: [
        {
          slug: "muscles-of-mastication",
          title: "Four Muscles of Mastication",
          shortDescription: "Origins, insertions, nerve supply and actions of masseter, temporalis, medial and lateral pterygoid muscles.",
          difficulty: "medium",
          estimatedMinutes: 35,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the origin, insertion, nerve supply and action of all four muscles of mastication",
            "Explain which muscle opens and which muscles close the jaw",
            "Identify which muscles are palpable clinically",
            "Relate muscle anatomy to TMD and trismus",
          ],
          notes: `<h2>Muscles of Mastication</h2>
<p>All four muscles of mastication are derived from the <strong>first pharyngeal arch</strong> and are supplied by the <strong>mandibular nerve (V3)</strong> via its branches. They move the mandible during mastication, speech and deglutition.</p>
<h3>Masseter</h3>
<table border="1" cellpadding="4"><tr><th>Feature</th><th>Detail</th></tr>
<tr><td>Origin</td><td>Zygomatic arch (superficial head) and deep surface of arch (deep head)</td></tr>
<tr><td>Insertion</td><td>Lateral surface of ramus and angle of mandible</td></tr>
<tr><td>Nerve</td><td>Masseteric nerve (CN V3)</td></tr>
<tr><td>Action</td><td>Elevation (jaw closure), some protrusion</td></tr></table>
<p>The masseter is the most powerful muscle of mastication for its size. Hypertrophy in bruxers causes widening of the lower face (prominent angle). It is palpable when patient clenches.</p>
<h3>Temporalis</h3>
<p>Origin: temporal fossa and deep temporal fascia. Insertion: coronoid process and anterior border of ramus. Nerve: deep temporal branches of V3. Actions: <strong>elevation</strong> (anterior fibres) and <strong>retrusion</strong> (posterior fibres). The only muscle that retrudes the mandible. Fan-shaped; palpable over temple during clenching.</p>
<h3>Medial Pterygoid</h3>
<p>Origin: medial surface of lateral pterygoid plate (deep head) and maxillary tuberosity/pyramidal process of palatine (superficial head). Insertion: medial surface of ramus and angle (symmetrical to masseter). Nerve: V3. Actions: elevation, protrusion, and lateral movements (mediotrusion). Together with masseter it forms a sling around the mandibular angle.</p>
<h3>Lateral Pterygoid</h3>
<p>Two heads: <strong>superior head</strong> (greater wing of sphenoid → articular disc and condyle neck) and <strong>inferior head</strong> (lateral pterygoid plate → condyle neck). Nerve: V3. Actions:</p>
<ul>
  <li><strong>Both heads together</strong>: bilateral contraction → protrusion and jaw opening</li>
  <li><strong>Unilateral contraction</strong>: lateral excursion (jaw moves to opposite side)</li>
  <li><strong>Superior head alone</strong>: stabilises disc during closure</li>
</ul>
<p>This is the <strong>only jaw-opening muscle</strong> among the muscles of mastication. Spasm causes trismus and anterior disc displacement.</p>
<h3>Clinical Relevance</h3>
<p>Trismus (restricted jaw opening) is assessed by measuring inter-incisal distance (normal ≥40 mm). Causes include masseter/temporalis spasm, ankylosis, ramus fracture, or pericoronitis. Referred pain from trigger points in temporalis is a common cause of headache in bruxers.</p>`,
          keyPoints: [
            "All four muscles of mastication are supplied by V3 (mandibular nerve) and derived from the 1st pharyngeal arch",
            "Lateral pterygoid is the ONLY jaw-opening muscle among the four muscles of mastication",
            "Temporalis is the only muscle that retrudes the mandible (posterior fibres)",
            "Masseter + medial pterygoid form a sling around the mandibular angle",
            "Normal inter-incisal opening is ≥40 mm; <20 mm = severe trismus",
          ],
          mnemonics: [
            "TMML for muscles of mastication: Temporalis, Masseter, Medial pterygoid, Lateral pterygoid — all V3",
            "OPEN = Only Pterygoid (lateral) Enables Neck opening — lateral pterygoid opens the jaw; all others close",
          ],
          clinicalRelevance: "Temporomandibular disorders (TMD) commonly involve spasm of the lateral pterygoid and masseter. Botulinum toxin injection into masseter reduces bruxism-related hypertrophy. Trismus after inferior alveolar block is usually due to haematoma in the medial pterygoid, or needle trauma causing muscle spasm.",
          vivaQuestions: [
            { q: "Which muscle opens the jaw and how?", a: "The lateral pterygoid muscle opens the jaw. Its inferior head contracts bilaterally to pull the condyle and disc forward and downward onto the articular eminence (translation), thereby depressing the mandible. The suprahyoid muscles (digastric, geniohyoid, mylohyoid) also assist in jaw opening when the hyoid is fixed. The lateral pterygoid is unique among the muscles of mastication in being a jaw opener; all others (masseter, temporalis, medial pterygoid) are jaw closers/elevators." },
            { q: "Describe the origin and insertion of the masseter.", a: "The masseter has two heads. The superficial head originates from the anterior two-thirds of the lower border of the zygomatic arch. The deep head originates from the inner surface of the zygomatic arch. Both heads insert onto the lateral surface of the ramus and angle of the mandible. The superficial head is larger and more superficial. Together, the masseter and medial pterygoid form a sling or hammock around the lower mandible, producing powerful biting force (up to 700 N at the molars)." },
            { q: "What is trismus and what are its causes?", a: "Trismus is restricted mouth opening, defined as inter-incisal distance less than 40 mm. Causes in dentistry include: pericoronitis (especially around partially erupted lower third molars causing masticatory muscle spasm), post-injection complication from inferior alveolar block (haematoma or direct trauma to medial pterygoid), TMJ disorders (disc displacement, arthritis), fractures of the condyle or ramus, neoplasms of the infratemporal fossa, oral submucous fibrosis (the most common cause of trismus in India), scarring from burns or radiation therapy, and tetanus (masseter spasm = lockjaw)." },
            { q: "How does unilateral contraction of lateral pterygoid move the jaw?", a: "Unilateral contraction of the lateral pterygoid on one side moves the jaw to the opposite (contralateral) side. This is because the muscle pulls the ipsilateral condyle forward and medially, while the contralateral condyle acts as a hinge. This movement (lateral excursion or laterotrusion) is used for grinding food. In lateral deviation during jaw opening, the jaw deviates towards the side of a restricted or damaged condyle because the lateral pterygoid on that side cannot pull the condyle forward normally." },
            { q: "Which muscles retract the mandible and from what do they arise?", a: "The posterior fibres of the temporalis muscle are responsible for retrusion of the mandible. They arise from the posterior part of the temporal fossa and insert on the coronoid process and anterior ramus border. Their horizontal fibre direction allows them to pull the condyle posteriorly (retraction). The digastric and geniohyoid muscles also assist in retrusion when the hyoid is fixed. There is no dedicated retractor among the four muscles of mastication — only temporalis posterior fibres serve this function." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-mast-pre1", question: "Which muscle of mastication OPENS the jaw?", options: ["Masseter", "Temporalis", "Medial pterygoid", "Lateral pterygoid"], correctIndex: 3, explanation: "Lateral pterygoid is the only jaw-opening muscle among the four muscles of mastication. It protracts the condyle forward, depressing the mandible." },
            { id: "anat-mast-pre2", question: "The posterior fibres of temporalis perform which action?", options: ["Elevation", "Protrusion", "Retrusion", "Lateral excursion"], correctIndex: 2, explanation: "Posterior fibres of temporalis retract/retrude the mandible. Anterior fibres elevate. It is the only muscle that retrudes the mandible." },
            { id: "anat-mast-pre3", question: "All muscles of mastication are supplied by which nerve?", options: ["Facial nerve (VII)", "Mandibular nerve V3", "Maxillary nerve V2", "Glossopharyngeal nerve IX"], correctIndex: 1, explanation: "All four muscles of mastication (masseter, temporalis, medial and lateral pterygoid) are supplied by branches of V3 (mandibular nerve), derived from the first pharyngeal arch." },
          ],
          postTestQuestions: [
            { id: "anat-mast-post1", question: "Which muscles form a sling around the mandibular angle?", options: ["Masseter and lateral pterygoid", "Masseter and medial pterygoid", "Temporalis and masseter", "Medial and lateral pterygoid"], correctIndex: 1, explanation: "Masseter (lateral) and medial pterygoid (medial) form a muscular sling around the mandibular angle, working together to elevate the jaw." },
            { id: "anat-mast-post2", question: "Normal inter-incisal distance (mouth opening) is:", options: ["20–25 mm", "25–30 mm", "30–40 mm", "≥40 mm"], correctIndex: 3, explanation: "Normal inter-incisal opening is ≥40 mm. Less than 30 mm is considered significant trismus." },
            { id: "anat-mast-post3", question: "Lateral pterygoid unilateral contraction moves jaw to which side?", options: ["Same side as contracting muscle", "Opposite side to contracting muscle", "Straight forward", "Inferiorly only"], correctIndex: 1, explanation: "Unilateral contraction of lateral pterygoid moves jaw to the opposite (contralateral) side — used for grinding movements." },
            { id: "anat-mast-post4", question: "Which process does the temporalis muscle insert onto?", options: ["Condylar process", "Coronoid process", "Angle of mandible", "Body of mandible"], correctIndex: 1, explanation: "Temporalis inserts onto the coronoid process and anterior border of the ramus of the mandible." },
            { id: "anat-mast-post5", question: "Trismus following inferior alveolar nerve block is most commonly due to:", options: ["Allergy to local anaesthetic", "Haematoma in medial pterygoid", "Fracture of mandible", "Damage to lingual nerve"], correctIndex: 1, explanation: "Post-IANB trismus is most commonly caused by haematoma formation in the medial pterygoid muscle from needle puncture, or muscle spasm from the injection." },
          ],
          flashcards: [
            { front: "Which muscle opens the jaw?", back: "Lateral pterygoid (inferior head bilateral contraction)" },
            { front: "Which muscle retrudes the mandible?", back: "Temporalis — posterior fibres" },
            { front: "Nerve supply of all muscles of mastication?", back: "Mandibular nerve V3 (motor branches)" },
            { front: "Normal inter-incisal opening?", back: "≥40 mm; <20 mm = severe trismus" },
            { front: "Masseter + medial pterygoid form?", back: "A muscular sling around the angle of the mandible — powerful jaw closure" },
          ],
        },
        {
          slug: "temporomandibular-joint",
          title: "Temporomandibular Joint (TMJ)",
          shortDescription: "Anatomy of the TMJ including articular surfaces, disc, ligaments, movements and clinical relevance.",
          difficulty: "hard",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the articular surfaces and disc of the TMJ",
            "Classify TMJ movements: rotation vs translation",
            "Name the three ligaments of the TMJ and their roles",
            "Correlate TMJ anatomy with disc displacement disorders",
          ],
          notes: `<h2>Temporomandibular Joint</h2>
<p>The TMJ is a <strong>synovial, condylar, bicondylar</strong> joint — the only joint in the body where both left and right joints must move simultaneously. It has unique features: an <strong>articular disc</strong> dividing it into two compartments, and articular surfaces covered by <strong>fibrocartilage</strong> (not hyaline cartilage), making it more resistant to wear.</p>
<h3>Articular Surfaces</h3>
<ul>
  <li><strong>Temporal component</strong>: mandibular (glenoid) fossa + articular tubercle (eminence)</li>
  <li><strong>Mandibular component</strong>: condylar head (condyle)</li>
  <li>Surfaces covered by dense fibrous tissue with fibrocartilage</li>
</ul>
<h3>Articular Disc</h3>
<p>A biconcave fibrocartilaginous disc divides the joint into:</p>
<ul>
  <li><strong>Upper compartment</strong> (disc-temporal): translatory (gliding) movements — condyle slides forward</li>
  <li><strong>Lower compartment</strong> (disc-condyle): rotary (hinge) movements — condyle rotates in socket</li>
</ul>
<p>The disc is attached peripherally to the capsule and to the condyle via collateral ligaments. Posteriorly, the <strong>bilaminar zone (retrodiscal tissue)</strong> is highly vascular and innervated — displacement of the disc onto this tissue causes pain.</p>
<h3>Joint Capsule & Synovial Membrane</h3>
<p>A fibrous capsule encloses the joint. The synovial membrane lines the capsule (except over articular surfaces). Synovial fluid provides nutrition and lubrication.</p>
<h3>Ligaments</h3>
<ol>
  <li><strong>Lateral (temporomandibular) ligament</strong>: the true ligament; on lateral surface of capsule; prevents posterior displacement of condyle; most important restraint</li>
  <li><strong>Sphenomandibular ligament</strong>: accessory; from spine of sphenoid to lingula; remnant of Meckel's cartilage</li>
  <li><strong>Stylomandibular ligament</strong>: accessory; from styloid process to angle of mandible; limits extreme protrusion</li>
</ol>
<h3>Movements</h3>
<p>Opening: first 12–15 mm = <strong>rotation</strong> (hinge) in lower compartment; beyond 12–15 mm = <strong>translation</strong> (condyle moves forward onto eminence) in upper compartment. Full opening = combined rotation + translation. Protrusion: condyle translates forward bilaterally. Lateral excursion: working side condyle rotates; non-working (balancing) side condyle translates (Bennett movement).</p>
<h3>Nerve Supply</h3>
<p>Auriculotemporal nerve (CN V3) — sensory. Masseteric nerve (CN V3) — sensory to joint capsule.</p>
<h3>Blood Supply</h3>
<p>Superficial temporal artery, deep auricular artery, ascending pharyngeal artery (all branches of external carotid).</p>`,
          keyPoints: [
            "TMJ is a bicondylar synovial joint — both joints must move simultaneously",
            "Upper compartment: translation; lower compartment: rotation (hinge)",
            "Articular surfaces covered by fibrocartilage (not hyaline) — more wear resistant",
            "Bilaminar zone (retrodiscal tissue) = vascular + innervated = source of TMD pain when disc displaces posteriorly",
            "Lateral TMJ ligament is the only true ligament; sphenomandibular + stylomandibular are accessory",
          ],
          mnemonics: [
            "UPPER Translation, LOWER Rotation — UTR, LR (UT = Up Translates, LR = Lower Rotates)",
            "TMJ ligaments: LSS = Lateral (true), Sphenomandibular, Stylomandibular — Lateral is the LARGE one",
          ],
          clinicalRelevance: "Anterior disc displacement with reduction produces clicking on opening (disc returns to normal position at maximum opening). Without reduction, it produces closed lock — restricted opening with deviation toward affected side. Arthrocentesis (joint lavage) is the first-line surgical treatment for closed lock.",
          vivaQuestions: [
            { q: "Why is the TMJ considered unique among synovial joints?", a: "The TMJ is unique in several ways: it is a bicondylar joint where both sides must move simultaneously; the articular surfaces are covered by fibrocartilage rather than hyaline cartilage; there is an interposed articular disc dividing it into two functional compartments allowing two different types of movement; and the joint undergoes both rotation and translation during normal function. It is also the only joint that moves in all three planes of space." },
            { q: "Describe the articular disc and its attachments.", a: "The articular disc is a biconcave oval fibrocartilaginous structure that divides the TMJ into upper and lower compartments. It is thin in the middle and thicker at the anterior and posterior bands. The disc is attached anteriorly to the superior head of lateral pterygoid and the capsule; laterally and medially to the condyle via collateral ligaments; and posteriorly to the bilaminar zone (retrodiscal tissue) which is highly vascular and innervated. The disc normally sits on top of the condyle in a 12 o'clock position, moving forward with the condyle during translation." },
            { q: "What is anterior disc displacement with reduction?", a: "Anterior disc displacement with reduction occurs when the articular disc is displaced anteriorly in the closed mouth position but returns to its normal position over the condyle during opening. This is the most common internal derangement of the TMJ. It produces a reciprocal click — clicking on both opening (disc reduces/recaptures) and closing (disc dislocates again). The opening click typically occurs early in the opening cycle, while the closing click occurs at a smaller inter-incisal distance. Treatment is usually conservative — splint therapy, physiotherapy, NSAIDs." },
            { q: "What are the two types of movement in the TMJ?", a: "The TMJ performs two types of movement. Rotation (hinge movement) occurs in the lower compartment between the condyle and the inferior surface of the disc. This accounts for approximately the first 12–15 mm of mouth opening, purely rotating within the glenoid fossa. Translation (gliding movement) occurs in the upper compartment between the disc-condyle complex and the articular eminence. The condyle slides forward and downward onto the eminence. From 12–15 mm onwards, opening involves combined rotation and translation, allowing maximum opening of 40–50 mm." },
            { q: "What is the nerve supply of the TMJ and why is referred pain common?", a: "The TMJ is supplied primarily by the auriculotemporal nerve (a branch of V3) posteriorly, and the masseteric nerve (V3) anterolaterally. The deep temporal and lateral pterygoid nerves also contribute. Since V3 also supplies the teeth, gingiva, cheek mucosa, tongue (via lingual nerve), and ear, TMJ pain is often referred to these structures. Patients may present with ear pain, headache, toothache or neck pain originating from the TMJ. Conversely, dental pain can be referred to the TMJ region." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-tmj-pre1", question: "Which compartment of the TMJ performs translatory movements?", options: ["Lower compartment", "Upper compartment", "Both equally", "Neither — TMJ only rotates"], correctIndex: 1, explanation: "The upper compartment (disc-temporal) performs translation; the lower compartment (disc-condyle) performs rotation (hinge movement)." },
            { id: "anat-tmj-pre2", question: "The articular surfaces of the TMJ are covered by:", options: ["Hyaline cartilage", "Fibrocartilage", "Elastic cartilage", "Periosteum"], correctIndex: 1, explanation: "Unlike most synovial joints, the TMJ articular surfaces are covered by dense fibrous tissue with fibrocartilage — making it more resistant to compression and wear." },
            { id: "anat-tmj-pre3", question: "What is the true ligament of the TMJ?", options: ["Sphenomandibular ligament", "Stylomandibular ligament", "Lateral temporomandibular ligament", "Pterygomandibular raphe"], correctIndex: 2, explanation: "The lateral (temporomandibular) ligament is the true ligament of the TMJ. The sphenomandibular and stylomandibular ligaments are accessory ligaments at a distance from the joint." },
          ],
          postTestQuestions: [
            { id: "anat-tmj-post1", question: "First-line surgical treatment for TMJ closed lock is:", options: ["Total joint replacement", "Arthroscopy", "Arthrocentesis (joint lavage)", "Condylotomy"], correctIndex: 2, explanation: "Arthrocentesis (closed joint lavage with two needles) is the least invasive surgical option for closed lock — it removes inflammatory mediators and breaks adhesions." },
            { id: "anat-tmj-post2", question: "The bilaminar zone of the TMJ is significant because it is:", options: ["Avascular and aneural — protects disc", "Vascular and innervated — source of TMD pain", "Made of hyaline cartilage", "Attachment site of medial pterygoid"], correctIndex: 1, explanation: "The bilaminar zone (retrodiscal tissue) posterior to the disc is highly vascular and richly innervated. Disc displacement onto this tissue causes pain (TMD)." },
            { id: "anat-tmj-post3", question: "The sphenomandibular ligament is a remnant of:", options: ["Reichert's cartilage", "Meckel's cartilage", "Nasal capsule cartilage", "Spheno-occipital synchondrosis"], correctIndex: 1, explanation: "The sphenomandibular ligament is derived from the perichondrium of Meckel's cartilage (1st arch cartilage), which forms the skeleton of the early mandible." },
            { id: "anat-tmj-post4", question: "Sensory supply of the TMJ is mainly from which nerve?", options: ["Maxillary nerve V2", "Auriculotemporal nerve V3", "Facial nerve VII", "Lesser occipital nerve"], correctIndex: 1, explanation: "The auriculotemporal nerve (branch of V3) is the main sensory nerve to the TMJ capsule and surrounding structures." },
            { id: "anat-tmj-post5", question: "Pure rotation in the TMJ accounts for approximately how much of mouth opening?", options: ["0–5 mm", "5–10 mm", "12–15 mm", "25–30 mm"], correctIndex: 2, explanation: "Pure rotation (lower compartment hinge movement) accounts for approximately the first 12–15 mm of inter-incisal opening. Beyond this, translation begins." },
          ],
          flashcards: [
            { front: "TMJ upper compartment movement?", back: "Translation (gliding) — disc-temporal compartment" },
            { front: "TMJ lower compartment movement?", back: "Rotation (hinge) — disc-condyle compartment" },
            { front: "Articular surface covering of TMJ?", back: "Fibrocartilage (not hyaline) — more wear resistant" },
            { front: "Bilaminar zone significance?", back: "Vascular + innervated retrodiscal tissue — pain source in anterior disc displacement" },
            { front: "True ligament of TMJ?", back: "Lateral (temporomandibular) ligament — prevents posterior condyle displacement" },
          ],
        },
      ],
    },
    {
      id: "anat-u3",
      title: "Triangles of Neck & Salivary Glands",
      topics: [
        {
          slug: "triangles-of-neck",
          title: "Triangles of the Neck",
          shortDescription: "Anterior and posterior triangles of the neck with boundaries, subdivisions and clinically relevant contents.",
          difficulty: "medium",
          estimatedMinutes: 40,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Define the anterior and posterior triangles with their boundaries",
            "List the subdivisions and contents of the anterior triangle",
            "Identify structures in the carotid triangle relevant to dentistry",
            "Describe cervical lymph node levels and their drainage",
          ],
          notes: `<h2>Triangles of the Neck</h2>
<p>The neck is divided into <strong>anterior</strong> and <strong>posterior</strong> triangles by the sternocleidomastoid (SCM) muscle.</p>
<h3>Anterior Triangle</h3>
<p>Boundaries: midline anteriorly, SCM posterolaterally, mandible superiorly. Contents include major vessels, nerves and lymph nodes. It is subdivided into four triangles:</p>
<ul>
  <li><strong>Submental triangle</strong>: unpaired; between anterior bellies of digastric and hyoid; contains submental lymph nodes and anterior jugular veins</li>
  <li><strong>Digastric/Submandibular triangle</strong>: bounded by two bellies of digastric and mandible; contains submandibular gland, facial artery/vein, submandibular lymph nodes, hypoglossal nerve, mylohyoid nerve</li>
  <li><strong>Carotid triangle</strong>: bounded by SCM, posterior digastric, omohyoid superior belly; contains common carotid artery, internal/external carotid arteries, internal jugular vein, vagus nerve, hypoglossal nerve (CN XII), ansa cervicalis, cervical sympathetic chain</li>
  <li><strong>Muscular (visceral) triangle</strong>: bounded by midline, SCM, omohyoid; contains strap muscles (sternohyoid, sternothyroid, thyrohyoid), thyroid gland, parathyroid glands, trachea, oesophagus</li>
</ul>
<h3>Posterior Triangle</h3>
<p>Boundaries: SCM anteriorly, trapezius posteriorly, clavicle inferiorly. Divided by omohyoid inferior belly into: <strong>occipital triangle</strong> (superior, larger) and <strong>subclavian triangle</strong> (inferior, smaller). Contents: brachial plexus roots, subclavian artery (third part), accessory nerve (CN XI — at risk in posterior triangle surgery/lymph node biopsy), cervical plexus branches, lymph nodes.</p>
<h3>Cervical Lymph Nodes</h3>
<p>Arranged into levels I–VI (Memorial Sloan Kettering system, used for neck dissection planning):</p>
<ul>
  <li>Level I: submental (IA) and submandibular (IB) — drain lip, floor of mouth, anterior oral cavity</li>
  <li>Level II: upper deep cervical (jugulodigastric) — drain tonsil, posterior oral cavity, oropharynx; <strong>jugulodigastric node = tonsillar node</strong>, most commonly enlarged in tonsillitis</li>
  <li>Level III: middle deep cervical (jugulo-omohyoid) — drain oral cavity, oropharynx</li>
  <li>Level IV: lower deep cervical — drain larynx, thyroid, oesophagus</li>
  <li>Level V: posterior triangle — drain nasopharynx, scalp, neck</li>
  <li>Level VI: anterior compartment — drain thyroid, larynx</li>
</ul>
<p><strong>Virchow's node</strong> (left supraclavicular): enlarged by intra-abdominal malignancy (gastric cancer via thoracic duct). Sentinel node for oral cancer: level IB/II nodes.</p>`,
          keyPoints: [
            "Anterior triangle subdivisions: submental, submandibular, carotid, muscular",
            "Carotid triangle contains common carotid, IJV, vagus nerve, hypoglossal nerve",
            "Jugulodigastric (tonsillar) node at Level II — most commonly enlarged in tonsillitis and oral cavity cancer",
            "CN XI runs through posterior triangle — at risk in posterior triangle lymph node biopsy",
            "Virchow's node (left supraclavicular) = metastatic intra-abdominal cancer",
          ],
          mnemonics: [
            "SCAM for anterior triangle boundaries: Sternocleidomastoid, Central midline, Above (mandible), Medially (nothing more) — SCM, midline, mandible",
            "SLAVED for carotid triangle contents: Sympathetic chain, Lymph nodes, Arteries (common+external+internal carotid), Vagus, External jugular, Digastric posteriorly",
          ],
          clinicalRelevance: "In oral cancer staging, the neck nodes (levels I–III especially) are assessed clinically and with imaging. Palpable Level II jugulodigastric lymphadenopathy is often the first clinical sign of a tonsillar or posterior oral cavity cancer. Radical neck dissection removes levels I–V including SCM, IJV and CN XI; modified radical and selective neck dissections preserve some structures.",
          vivaQuestions: [
            { q: "What are the boundaries of the submandibular (digastric) triangle?", a: "The submandibular (digastric) triangle is bounded superiorly by the lower border of the mandible, anteroinferiorly by the anterior belly of the digastric, and posteroinferiorly by the posterior belly of the digastric and stylohyoid muscle. Its floor is formed by the mylohyoid and hyoglossus muscles. It contains the submandibular salivary gland, the facial artery and vein, submandibular lymph nodes (Level IB), the hypoglossal nerve (CN XII), and the mylohyoid nerve." },
            { q: "What structures are at risk during posterior triangle lymph node biopsy?", a: "The accessory nerve (CN XI) is the most important structure at risk during posterior triangle surgery. It runs from the jugular foramen, through the SCM, across the posterior triangle superficially (beneath the investing fascia), to innervate the trapezius. Damage causes inability to shrug the shoulder and lateral winging of the scapula. The brachial plexus roots, phrenic nerve (C3,4,5 — can cause ipsilateral diaphragm paralysis), and the external jugular vein are also at risk." },
            { q: "What is the jugulodigastric node and why is it clinically important?", a: "The jugulodigastric (tonsillar) node is a large lymph node at Level II, located at the junction of the posterior belly of the digastric muscle with the internal jugular vein. It is the most commonly enlarged lymph node in tonsillitis and pharyngitis. It is also the sentinel node for drainage from the palatine tonsils and the posterior oral cavity. In oral and oropharyngeal cancer, Level II involvement is common and has prognostic significance. A firm, non-tender enlarged node here in an adult should raise suspicion of malignancy." },
            { q: "Name the strap muscles and their innervation.", a: "The strap muscles are: sternohyoid (C1–3 via ansa cervicalis), sternothyroid (C2–3 via ansa cervicalis), thyrohyoid (C1 via hypoglossal nerve), and omohyoid (C1–3 via ansa cervicalis). They are infrahyoid muscles that depress the hyoid during swallowing and speech. The ansa cervicalis is a loop of nerves from C1–C3 that supplies most strap muscles. Thyrohyoid is unique — supplied by C1 fibres carried on the hypoglossal nerve (the only exception to CN XII being purely motor to tongue)." },
            { q: "Describe the contents of the carotid sheath.", a: "The carotid sheath is a fascial sleeve containing the common carotid artery (medially), internal jugular vein (laterally), and vagus nerve (CN X, posteriorly between the two vessels). The carotid sheath extends from the base of skull to the aortic arch. Palpation of the carotid pulse (in the carotid triangle at the level of the thyroid cartilage) accesses the common carotid artery within this sheath. Carotid body tumours (chemodectomas) arise at the bifurcation of the common carotid artery within the sheath." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-neck-pre1", question: "The jugulodigastric (tonsillar) lymph node is at cervical level:", options: ["Level I", "Level II", "Level III", "Level IV"], correctIndex: 1, explanation: "The jugulodigastric (tonsillar) node is at Level II, at the junction of the posterior belly of the digastric with the IJV." },
            { id: "anat-neck-pre2", question: "Which cranial nerve runs across the posterior triangle and is at risk during surgery?", options: ["CN VII", "CN IX", "CN X", "CN XI"], correctIndex: 3, explanation: "CN XI (accessory nerve) runs across the posterior triangle from SCM to trapezius. Damage causes shoulder droop and inability to shrug." },
            { id: "anat-neck-pre3", question: "Which triangle contains the submandibular salivary gland?", options: ["Submental triangle", "Carotid triangle", "Digastric/Submandibular triangle", "Muscular triangle"], correctIndex: 2, explanation: "The submandibular gland lies in the digastric (submandibular) triangle, bounded by the digastric bellies and inferior border of the mandible." },
          ],
          postTestQuestions: [
            { id: "anat-neck-post1", question: "Virchow's node is located at:", options: ["Level II right side", "Level IV left side", "Left supraclavicular fossa", "Right submental region"], correctIndex: 2, explanation: "Virchow's node is in the left supraclavicular fossa. It receives lymph from the thoracic duct and drains intra-abdominal organs — enlargement suggests gastric or pelvic cancer." },
            { id: "anat-neck-post2", question: "Which nerve is contained within the carotid sheath?", options: ["Hypoglossal nerve", "Phrenic nerve", "Vagus nerve (CN X)", "Accessory nerve (CN XI)"], correctIndex: 2, explanation: "The vagus nerve runs posteriorly within the carotid sheath, between the common carotid artery and internal jugular vein." },
            { id: "anat-neck-post3", question: "Level IA lymph nodes are the submental nodes. Which teeth do they primarily drain?", options: ["Upper molars", "Lower incisors and chin", "Tonsils", "Posterior tongue"], correctIndex: 1, explanation: "Level IA (submental) nodes drain the lower lip, chin, lower incisors and floor of mouth. Level IB (submandibular) drains the anterior oral cavity and upper/lower teeth." },
            { id: "anat-neck-post4", question: "The ansa cervicalis supplies all strap muscles except:", options: ["Sternohyoid", "Thyrohyoid", "Omohyoid", "Sternothyroid"], correctIndex: 1, explanation: "Thyrohyoid is supplied by C1 fibres carried on the hypoglossal nerve, not directly by the ansa cervicalis. All other strap muscles are supplied by the ansa cervicalis (C1–C3)." },
            { id: "anat-neck-post5", question: "Which level neck nodes are primarily dissected in a selective neck dissection for oral cavity cancer?", options: ["Levels IV–VI", "Levels II–IV only", "Levels I–III", "Level V only"], correctIndex: 2, explanation: "Oral cavity cancers metastasise predictably to Levels I, II, and III. Selective neck dissection targeting I–III (supraomohyoid neck dissection) is standard for N0 necks in oral cavity SCC." },
          ],
          flashcards: [
            { front: "Anterior triangle boundaries?", back: "Midline anteriorly, SCM posterolaterally, mandible superiorly" },
            { front: "Jugulodigastric node level and clinical significance?", back: "Level II — tonsillar node; enlarged in tonsillitis and oral/oropharyngeal cancer" },
            { front: "Contents of carotid sheath?", back: "Common carotid artery, internal jugular vein, vagus nerve (CN X)" },
            { front: "CN XI in posterior triangle?", back: "Accessory nerve crosses posterior triangle to trapezius — at risk in lymph node biopsy; damage = shoulder droop" },
            { front: "Virchow's node?", back: "Left supraclavicular node — metastases from intra-abdominal cancer (gastric, pancreatic, pelvic)" },
          ],
        },
        {
          slug: "salivary-glands-anatomy",
          title: "Salivary Glands",
          shortDescription: "Anatomy of parotid, submandibular and sublingual glands — ducts, nerve supply, relations and clinical significance.",
          difficulty: "medium",
          estimatedMinutes: 40,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Describe the location, duct and type of secretion of each major salivary gland",
            "Trace the course of Stensen's and Wharton's ducts",
            "Explain the parasympathetic innervation of each gland",
            "Identify the facial nerve relationship to the parotid gland",
          ],
          notes: `<h2>Major Salivary Glands</h2>
<h3>Parotid Gland</h3>
<p><strong>Largest</strong> salivary gland; predominantly <strong>serous</strong> secretion. Location: in the parotid bed between the ramus of mandible anteriorly, mastoid process posteriorly, and external auditory meatus superiorly.</p>
<p><strong>Stensen's duct</strong>: 5–6 cm long; crosses masseter muscle; pierces buccinator; opens opposite the upper second molar. Palpable on masseter when jaw is clenched.</p>
<p><strong>Facial nerve relations</strong>: the facial nerve (CN VII) enters the posteromedial surface of the parotid via the stylomastoid foramen and divides within the gland into temporofacial and cervicofacial divisions, then into five branches (temporal, zygomatic, buccal, marginal mandibular, cervical — TZBBMC). The nerve passes through but is not functionally associated with the parotid. The gland is divided by the nerve into superficial and deep lobes — relevant to parotidectomy.</p>
<p><strong>Parasympathetic innervation</strong>: glossopharyngeal nerve (CN IX) → tympanic nerve → lesser petrosal nerve → otic ganglion (in infratemporal fossa) → auriculotemporal nerve (V3) → parotid.</p>
<p>The Frey's syndrome (auriculotemporal nerve syndrome) occurs after parotid surgery — sweating and flushing over parotid region during eating, due to aberrant regeneration of parasympathetic fibres into sympathetic sweat gland fibres.</p>
<h3>Submandibular Gland</h3>
<p><strong>Mixed</strong> (seromucous) gland; approximately 70% of resting salivary flow. Size: walnut. Located in the submandibular triangle; hooks around the posterior border of mylohyoid muscle — superficial part below mylohyoid, deep part above mylohyoid in floor of mouth.</p>
<p><strong>Wharton's duct</strong>: 5 cm long; passes forward in the floor of mouth between the tongue and mylohyoid; opens at the <strong>sublingual caruncle</strong> (papilla) beside the lingual frenum.</p>
<p><strong>Parasympathetic innervation</strong>: facial nerve (CN VII) → chorda tympani (through petrotympanic fissure into infratemporal fossa) → joins lingual nerve (V3) → submandibular ganglion (on hyoglossus) → postganglionic fibres to gland.</p>
<p><strong>Sialolithiasis</strong>: submandibular duct stones = most common (80–85% of all salivary calculi) — due to long, tortuous, uphill course; high mucin + calcium content of secretion.</p>
<h3>Sublingual Gland</h3>
<p><strong>Smallest</strong> major gland; predominantly <strong>mucous</strong>. Located beneath the sublingual mucosa in the floor of mouth, resting on mylohyoid. No single large duct — opens via multiple small ducts of Rivinus along the sublingual fold. Some fibres drain into Wharton's duct via Bartholin's duct.</p>
<p><strong>Parasympathetic innervation</strong>: same as submandibular — chorda tympani → lingual nerve → submandibular ganglion → postganglionic to sublingual gland.</p>`,
          keyPoints: [
            "Parotid is largest (serous); submandibular is largest contributor to resting flow (mixed); sublingual is smallest (mucous)",
            "Stensen's duct opens opposite upper second molar; Wharton's duct at sublingual caruncle",
            "Facial nerve runs through (not with) parotid, dividing it into superficial and deep lobes",
            "Submandibular gland = most common site of salivary calculi (80–85%) — long tortuous uphill duct",
            "Chorda tympani (from VII) → lingual nerve (V3) → submandibular ganglion → submandibular + sublingual glands",
          ],
          mnemonics: [
            "3S for parotid parasympathetics: IX → tympanic nerve → lesser petrosal → otic ganglion (in Sphenoidal infratemporal) → auriculotemporal → Serous parotid",
            "Stones in Sub-mandibular: Sub-mandibular duct is Submarine (goes uphill from floor forward) — stones fall there; 80% of stones",
          ],
          clinicalRelevance: "Parotid tumours are the most common salivary gland tumours (80% of all salivary tumours); 80% are benign (pleomorphic adenoma most common). The facial nerve is at risk during parotidectomy — a nerve stimulator is used intraoperatively. Submandibular gland calculi cause post-prandial (mealtime) swelling and pain — diagnosed with floor-of-mouth X-ray or ultrasound; treated by duct exploration or gland excision.",
          vivaQuestions: [
            { q: "What is the relationship of the facial nerve to the parotid gland?", a: "The facial nerve exits the stylomastoid foramen and enters the posteromedial aspect of the parotid gland. Within the gland, it divides into two main trunks: the temporofacial and cervicofacial divisions. These divide further into five terminal branches: temporal, zygomatic, buccal, marginal mandibular, and cervical (mnemonic: To Zanzibar By Motor Car). The nerve physically divides the gland into superficial and deep lobes. The facial nerve is not functionally associated with the parotid (it provides no secretomotor fibres to it) but is anatomically embedded in the gland, making superficial parotidectomy technically challenging." },
            { q: "Describe the parasympathetic innervation of the parotid gland.", a: "The parasympathetic secretomotor supply to the parotid gland follows a complex pathway: the glossopharyngeal nerve (CN IX) carries preganglionic parasympathetic fibres that travel via the tympanic nerve (Jacobson's nerve) through the middle ear, then as the lesser petrosal nerve out through the foramen ovale to the otic ganglion located in the infratemporal fossa just below the foramen ovale. Postganglionic fibres from the otic ganglion join the auriculotemporal nerve (branch of V3) and travel with it to the parotid gland. This is why the otic ganglion relay matters clinically — in auriculotemporal nerve syndrome (Frey's syndrome)." },
            { q: "Why are submandibular calculi the most common salivary stones?", a: "Submandibular gland calculi account for 80–85% of all salivary stones due to several factors: the Wharton's duct has a long (5 cm), tortuous course that runs upward (against gravity) from the gland in the submandibular triangle to the sublingual caruncle in the floor of mouth; the submandibular gland produces a more viscous, mucin-rich, calcium-phosphate-rich secretion; and the duct is narrowest at its opening. These factors promote stasis and mineral precipitation. Clinical features: mealtime syndrome — pain and swelling in the submandibular region during eating, resolving after a while." },
            { q: "What is Frey's syndrome?", a: "Frey's syndrome (auriculotemporal nerve syndrome) is a complication of parotidectomy or parotid trauma. It is caused by aberrant re-innervation — damaged parasympathetic fibres from the otic ganglion regenerate along the auriculotemporal nerve and form new connections with sympathetic fibres that normally supply sweat glands of the overlying skin. This results in gustatory sweating and flushing over the parotid region when the patient eats (the parasympathetic stimulus intended to increase saliva production instead triggers sweating). Treatment options include antiperspirants, botulinum toxin injection, or interposition of fascial flap during initial surgery (SMAS) to prevent aberrant regeneration." },
            { q: "Describe the course of Wharton's duct.", a: "Wharton's duct (submandibular duct) is approximately 5 cm long. It arises from the superficial part of the submandibular gland, passes forward and medially on the surface of hyoglossus muscle in the floor of mouth, runs between the sublingual gland laterally and genioglossus medially, and opens at the sublingual papilla (caruncle) on either side of the lingual frenum. Notably, the duct passes under the lingual nerve — the nerve spirals under then over the duct (lingual nerve loops under Wharton's duct from lateral to medial). This is surgically important during submandibular gland excision." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-sal-pre1", question: "Stensen's duct opens opposite which tooth?", options: ["Upper first molar", "Upper second molar", "Upper third molar", "Lower second molar"], correctIndex: 1, explanation: "Stensen's (parotid) duct pierces the buccinator and opens on the buccal mucosa opposite the upper second molar (parotid papilla)." },
            { id: "anat-sal-pre2", question: "Which salivary gland produces the most saliva at rest?", options: ["Parotid", "Sublingual", "Minor salivary glands", "Submandibular"], correctIndex: 3, explanation: "The submandibular gland contributes approximately 60–65% of resting salivary flow despite being smaller than the parotid." },
            { id: "anat-sal-pre3", question: "Parasympathetic supply to the submandibular gland travels via:", options: ["Lesser petrosal → otic ganglion", "Chorda tympani → lingual nerve → submandibular ganglion", "Greater petrosal → pterygopalatine ganglion", "Auriculotemporal nerve → otic ganglion"], correctIndex: 1, explanation: "Chorda tympani (CN VII branch) → joins lingual nerve (V3) → submandibular ganglion → postganglionic to submandibular and sublingual glands." },
          ],
          postTestQuestions: [
            { id: "anat-sal-post1", question: "The most common site of salivary calculi is:", options: ["Parotid gland", "Sublingual gland", "Submandibular gland/duct", "Minor salivary glands"], correctIndex: 2, explanation: "Submandibular duct calculi account for 80–85% of all salivary stones due to its long uphill course, viscous mucin-rich secretion, and calcium-rich saliva." },
            { id: "anat-sal-post2", question: "Frey's syndrome follows parotid surgery and is characterised by:", options: ["Dry mouth and facial palsy", "Gustatory sweating over parotid region", "Difficulty chewing", "Bilateral parotid swelling"], correctIndex: 1, explanation: "Frey's syndrome = gustatory sweating (and flushing) over the parotid/cheek region on eating — due to aberrant regeneration of parasympathetic fibres into sympathetic sweat gland fibres." },
            { id: "anat-sal-post3", question: "Wharton's duct opens at:", options: ["Below tongue on buccal mucosa", "Sublingual caruncle beside lingual frenum", "Opposite upper second molar", "At sublingual fold only"], correctIndex: 1, explanation: "Wharton's duct opens at the sublingual papilla (caruncle) on either side of the lingual frenum in the floor of mouth." },
            { id: "anat-sal-post4", question: "The facial nerve divides within the parotid into how many main branches?", options: ["Three", "Four", "Five", "Six"], correctIndex: 2, explanation: "The facial nerve divides into five terminal branches: temporal, zygomatic, buccal, marginal mandibular, and cervical (To Zanzibar By Motor Car)." },
            { id: "anat-sal-post5", question: "Which gland is predominantly mucous secreting?", options: ["Parotid", "Submandibular", "Sublingual", "Minor serous glands of tongue"], correctIndex: 2, explanation: "The sublingual gland is predominantly mucous secreting. Parotid = serous; submandibular = mixed (seromucous)." },
          ],
          flashcards: [
            { front: "Stensen's duct — opening location?", back: "Opposite upper second molar on buccal mucosa (parotid papilla)" },
            { front: "Wharton's duct — opening location?", back: "Sublingual caruncle (papilla) beside lingual frenum" },
            { front: "Most common salivary stone location?", back: "Submandibular duct — 80–85% of all calculi" },
            { front: "Frey's syndrome?", back: "Post-parotidectomy gustatory sweating — aberrant parasympathetic regeneration into sweat gland fibres" },
            { front: "CN IX → parotid gland pathway?", back: "CN IX → tympanic nerve → lesser petrosal → otic ganglion → auriculotemporal nerve → parotid" },
          ],
        },
      ],
    },
    {
      id: "anat-u4",
      title: "Cranial Nerves V & VII",
      topics: [
        {
          slug: "trigeminal-nerve",
          title: "Trigeminal Nerve (CN V)",
          shortDescription: "The three divisions of CN V, their branches, ganglia, and applications to dental anaesthesia.",
          difficulty: "hard",
          estimatedMinutes: 55,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Name the three divisions of CN V and their exit foramina",
            "List the branches of V3 relevant to dental local anaesthesia",
            "Describe the trigeminal ganglion and its location",
            "Explain the sensory and motor functions of CN V",
          ],
          notes: `<h2>Trigeminal Nerve (CN V)</h2>
<p>The trigeminal nerve is the <strong>largest cranial nerve</strong> and provides sensation to the entire face and scalp (except angle of jaw and behind ear — C2/C3), and motor supply to the muscles of mastication.</p>
<h3>Trigeminal Ganglion (Gasserian Ganglion)</h3>
<p>Located in Meckel's cave (a dural recess) on the apex of the petrous temporal bone. Contains cell bodies of sensory neurons. Three divisions arise here.</p>
<h3>V1 — Ophthalmic Division</h3>
<p>Exits via <strong>superior orbital fissure</strong>. Sensory to: forehead, upper eyelid, cornea, nose (bridge). Branches: frontal (supraorbital + supratrochlear nerves — exit supraorbital foramen), nasociliary, lacrimal. Corneal reflex: afferent = nasociliary (V1); efferent = facial nerve (VII).</p>
<h3>V2 — Maxillary Division</h3>
<p>Exits via <strong>foramen rotundum</strong> → pterygopalatine fossa → continues as infraorbital nerve → exits through <strong>infraorbital foramen</strong>. Sensory to: middle face, upper teeth, maxillary sinus, upper lip, soft palate, nasal mucosa. Key branches: infraorbital nerve (upper incisors, canines, premolars), posterior superior alveolar (PSA) nerve (upper molars), middle superior alveolar (MSA) nerve, greater palatine nerve (hard palate), lesser palatine nerve (soft palate), nasopalatine nerve (anterior hard palate).</p>
<h3>V3 — Mandibular Division</h3>
<p>Exits via <strong>foramen ovale</strong>. Only division with both sensory AND motor fibres. Branches:</p>
<ul>
  <li><strong>Inferior alveolar nerve (IAN)</strong>: enters mandibular foramen → runs in inferior alveolar canal → supplies all lower teeth; terminal branch = mental nerve (exits mental foramen, supplies lower lip/chin)</li>
  <li><strong>Lingual nerve</strong>: sensory to anterior 2/3 of tongue (general sensation) and floor of mouth; chorda tympani joins it in infratemporal fossa</li>
  <li><strong>Buccal nerve</strong>: sensory to buccal mucosa and buccal gingiva of lower molars (NOT motor — common misconception)</li>
  <li><strong>Auriculotemporal nerve</strong>: sensory to scalp, temporal region, TMJ, external auditory meatus, ear; carries postganglionic parasympathetic fibres from otic ganglion to parotid</li>
  <li><strong>Motor branches</strong>: masseteric, deep temporal, medial pterygoid, lateral pterygoid, mylohyoid, anterior digastric</li>
</ul>
<h3>Local Anaesthesia Applications</h3>
<p>IANB blocks IAN + lingual nerve (in pterygomandibular space). Buccal nerve block needed separately for buccal gingiva. PSA block anaesthetises upper molars (except mesiobuccal root of first molar = MSA territory). Infraorbital block anaesthetises upper incisors, canines, premolars and upper lip.</p>`,
          keyPoints: [
            "V1 exits superior orbital fissure; V2 exits foramen rotundum; V3 exits foramen ovale",
            "V3 is the only division with motor fibres (muscles of mastication)",
            "IANB blocks inferior alveolar nerve AND lingual nerve in pterygomandibular space",
            "Buccal nerve is sensory (not motor) — must be blocked separately for buccal gingival procedures",
            "Trigeminal ganglion lies in Meckel's cave on apex of petrous temporal bone",
          ],
          mnemonics: [
            "SOF ROT OVAL for divisions: V1 = Superior Orbital Fissure, V2 = fORamen ROTundum, V3 = foramen OVAL-e",
            "IALBA for V3 branches: Inferior Alveolar, Lingual, Buccal, Auriculotemporal + motor branches",
          ],
          clinicalRelevance: "The inferior alveolar nerve block (IANB) is the most commonly performed dental nerve block — targeting V3 in the pterygomandibular space. Understanding V3 anatomy prevents complications: lingual nerve paraesthesia (too deep injection), facial palsy (too posterior entering parotid), and haematoma (pterygoid plexus puncture).",
          vivaQuestions: [
            { q: "What are the branches of the mandibular nerve relevant to dentistry?", a: "The mandibular nerve (V3) exits foramen ovale and gives: (1) Inferior alveolar nerve — enters mandibular foramen, runs through inferior alveolar canal, supplies all lower teeth, exits as mental nerve at mental foramen to supply lower lip and chin; (2) Lingual nerve — sensory to anterior 2/3 tongue, floor of mouth, lingual gingiva; receives chorda tympani for taste and submandibular gland secretion; (3) Buccal nerve — sensory to buccal mucosa and gingiva; (4) Auriculotemporal nerve — sensory to TMJ, ear, temple; secretomotor to parotid; (5) Motor branches to muscles of mastication, mylohyoid, and anterior digastric." },
            { q: "What is the pterygomandibular space and why is it important?", a: "The pterygomandibular space is a potential space between the medial pterygoid muscle (medially) and the medial surface of the ramus of the mandible (laterally). It is bounded superiorly by the lateral pterygoid and inferiorly by the parotid gland. The inferior alveolar nerve and lingual nerve pass through this space before the IAN enters the mandibular foramen. This space is the target for the inferior alveolar nerve block — the needle penetrates the pterygomandibular raphe (the ligament between the pterygomandibular space) and deposits anaesthetic near both nerves simultaneously, blocking both the IAN and lingual nerve." },
            { q: "Describe the course of the lingual nerve.", a: "The lingual nerve is a branch of the posterior division of V3. It descends in the infratemporal fossa medial to the lateral pterygoid and is joined by the chorda tympani (from CN VII) just below the skull base. It passes between the medial pterygoid and the ramus, entering the pterygomandibular space. It crosses over the floor of mouth on the surface of hyoglossus, passing lateral then inferior then medial to Wharton's duct (making a loop). It finally distributes to the anterior 2/3 of tongue (general sensation) and floor of mouth. The lingual nerve is at risk during lower third molar extraction and implant placement in the lingual lower posterior region." },
            { q: "Why do inferior alveolar nerve blocks sometimes fail?", a: "IANB failure can occur due to: (1) Accessory innervation — the mylohyoid nerve may contribute to lower incisor supply; (2) Anatomical variation — high mandibular foramen; (3) Bifid inferior alveolar nerve canal; (4) Injection too anterior (needle hits lingula before reaching correct depth); (5) Inflamed tissue — lower pH reduces unionised LA fraction, less membrane penetration; (6) Operator error — incorrect technique or patient movement; (7) Local variation in nerve position. Accessory nerve supply from the mylohyoid, cervical nerves (C2/C3), and contralateral IAN crossing the midline can supply lower incisors, explaining residual pulpal sensitivity after successful block." },
            { q: "What is trigeminal neuralgia and how does it relate to CN V anatomy?", a: "Trigeminal neuralgia (tic douloureux) is a chronic pain condition characterised by severe, lancinating, electric shock-like pain lasting seconds, confined to one or more divisions of the trigeminal nerve (most commonly V2 and V3). There are trigger zones (light touch, eating, speaking). The most common cause is vascular compression of the trigeminal nerve root entry zone — usually the superior cerebellar artery. Secondary causes include MS (demyelination), tumours, or AVMs. Anatomically, the root entry zone where myelination changes from CNS to PNS myelin is most vulnerable to compression. Treatment: carbamazepine first-line; surgical: microvascular decompression (Jannetta procedure) is curative in appropriate candidates." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-V-pre1", question: "V2 (maxillary nerve) exits the skull through:", options: ["Superior orbital fissure", "Foramen ovale", "Foramen rotundum", "Foramen spinosum"], correctIndex: 2, explanation: "V2 (maxillary nerve) exits through foramen rotundum into the pterygopalatine fossa." },
            { id: "anat-V-pre2", question: "The buccal nerve in dentistry is:", options: ["Motor to buccinator muscle", "Sensory to buccal mucosa and gingiva", "A branch of facial nerve VII", "Motor to lateral pterygoid"], correctIndex: 1, explanation: "The buccal nerve (long buccal nerve) is a sensory branch of V3, supplying buccal mucosa and gingiva of lower molar region. It is NOT motor (buccinator motor supply = facial nerve)." },
            { id: "anat-V-pre3", question: "In an inferior alveolar nerve block, which two nerves are typically blocked?", options: ["IAN and buccal nerve", "IAN and lingual nerve", "IAN and auriculotemporal nerve", "IAN and mental nerve"], correctIndex: 1, explanation: "IANB deposits anaesthetic in the pterygomandibular space, blocking both the inferior alveolar nerve AND the lingual nerve which runs nearby." },
          ],
          postTestQuestions: [
            { id: "anat-V-post1", question: "Corneal reflex afferent limb is via which nerve?", options: ["V1 (nasociliary)", "V2 (maxillary)", "V3 (mandibular)", "CN VII (facial)"], correctIndex: 0, explanation: "Corneal reflex: afferent = nasociliary nerve (branch of V1 ophthalmic); efferent = facial nerve (CN VII) closing the eye." },
            { id: "anat-V-post2", question: "Which nerve supplies taste and general sensation to the anterior 2/3 of tongue respectively?", options: ["Lingual nerve for both", "Chorda tympani (taste) and lingual nerve (general sensation)", "Glossopharyngeal for both", "Lingual nerve (taste) and hypoglossal (general)"], correctIndex: 1, explanation: "General sensation to anterior 2/3 tongue = lingual nerve (V3). Taste from anterior 2/3 = chorda tympani (CN VII branch). The chorda tympani joins the lingual nerve." },
            { id: "anat-V-post3", question: "The trigeminal ganglion is located in:", options: ["Middle cranial fossa — Meckel's cave", "Posterior cranial fossa", "Cavernous sinus", "Infratemporal fossa"], correctIndex: 0, explanation: "The trigeminal (Gasserian/semilunar) ganglion is located in Meckel's cave (a dural cave) near the apex of the petrous temporal bone in the middle cranial fossa." },
            { id: "anat-V-post4", question: "Mental nerve is the terminal branch of:", options: ["Lingual nerve", "Buccal nerve", "Inferior alveolar nerve", "Auriculotemporal nerve"], correctIndex: 2, explanation: "The mental nerve is the terminal branch of the inferior alveolar nerve, exiting the mental foramen to supply lower lip, chin, and labial gingiva of lower anteriors." },
            { id: "anat-V-post5", question: "Which nerve provides sensation to the TMJ?", options: ["Facial nerve VII", "Lingual nerve V3", "Auriculotemporal nerve V3", "Inferior alveolar nerve"], correctIndex: 2, explanation: "The auriculotemporal nerve (branch of V3) provides sensory innervation to the TMJ, external auditory meatus, and temporal skin." },
          ],
          flashcards: [
            { front: "V1, V2, V3 exit foramina?", back: "V1: superior orbital fissure; V2: foramen rotundum; V3: foramen ovale" },
            { front: "Which V division has motor fibres?", back: "V3 (mandibular) only — to muscles of mastication + mylohyoid + anterior digastric" },
            { front: "Lingual nerve carries taste from?", back: "Chorda tympani (CN VII) joins lingual nerve — taste from anterior 2/3 tongue" },
            { front: "Target of IANB?", back: "Pterygomandibular space — blocks IAN AND lingual nerve simultaneously" },
            { front: "Buccal nerve is sensory/motor?", back: "SENSORY — to buccal mucosa and gingiva (buccinator motor = facial nerve VII)" },
          ],
        },
        {
          slug: "facial-nerve-anatomy",
          title: "Facial Nerve (CN VII) & Bell's Palsy",
          shortDescription: "Course of CN VII, its five groups of branches, and the clinical significance of upper and lower motor neuron facial palsy.",
          difficulty: "hard",
          estimatedMinutes: 45,
          yearTag: "BDS1",
          highYield: true,
          learningObjectives: [
            "Trace the intracranial, intratemporal, and extratemporal course of CN VII",
            "List the five terminal branches of CN VII",
            "Differentiate UMN from LMN facial nerve palsy",
            "Explain the chorda tympani and its dental relevance",
          ],
          notes: `<h2>Facial Nerve (CN VII)</h2>
<p>CN VII has the <strong>longest intratemporal course</strong> of any cranial nerve — running through the facial canal (Fallopian canal) in the petrous temporal bone. It has both motor and sensory (special) components plus parasympathetic fibres.</p>
<h3>Functions</h3>
<ul>
  <li><strong>Motor</strong>: muscles of facial expression (and stapedius, posterior digastric, stylohyoid)</li>
  <li><strong>Parasympathetic</strong>: submandibular, sublingual, lacrimal, nasal, and palatine glands</li>
  <li><strong>Special sensory (taste)</strong>: anterior 2/3 of tongue (via chorda tympani)</li>
  <li><strong>Cutaneous sensation</strong>: small area around ear (via nervus intermedius)</li>
</ul>
<h3>Course</h3>
<ol>
  <li>Arises in brainstem (pons) as two roots — motor root + nervus intermedius</li>
  <li>Enters internal auditory meatus with CN VIII</li>
  <li>In facial canal — three segments: labyrinthine (shortest, narrowest = most vulnerable), tympanic (horizontal), mastoid (vertical)</li>
  <li>Geniculate ganglion (sensory ganglion for taste) at the genu</li>
  <li>Branches within temporal bone: greater petrosal nerve (lacrimal/nasal glands via pterygopalatine ganglion), nerve to stapedius, chorda tympani</li>
  <li>Exits stylomastoid foramen → enters parotid gland → five terminal branches</li>
</ol>
<h3>Five Terminal Branches (Extratemporal)</h3>
<p>Mnemonic: <strong>To Zanzibar By Motor Car</strong></p>
<ul>
  <li><strong>Temporal</strong>: forehead, frontalis, orbicularis oculi (upper)</li>
  <li><strong>Zygomatic</strong>: orbicularis oculi (lower), zygomaticus</li>
  <li><strong>Buccal</strong>: buccinator, orbicularis oris, zygomaticus major (motor to cheek)</li>
  <li><strong>Marginal mandibular</strong>: depressor labii and chin muscles; most vulnerable during submandibular gland surgery</li>
  <li><strong>Cervical</strong>: platysma</li>
</ul>
<h3>Chorda Tympani</h3>
<p>Arises in mastoid segment → crosses middle ear → exits petrotympanic fissure → joins lingual nerve in infratemporal fossa. Carries: (1) parasympathetic secretomotor to submandibular and sublingual glands (via submandibular ganglion), (2) special sensory taste fibres from anterior 2/3 tongue. Damaged in middle ear surgery or parotid surgery causing loss of taste and reduced submandibular secretion.</p>
<h3>Bell's Palsy (Idiopathic LMN Facial Nerve Palsy)</h3>
<p>Sudden onset unilateral LMN facial palsy of unknown cause (possibly HSV-1 reactivation in geniculate ganglion). Features ALL muscles of ipsilateral face including forehead (distinguishing it from UMN palsy):</p>
<ul>
  <li>Inability to close eye (lagophthalmos) → corneal exposure keratitis</li>
  <li>Loss of forehead wrinkling</li>
  <li>Drooping corner of mouth</li>
  <li>Loss of taste, hyperacusis, reduced lacrimation (depending on level of lesion)</li>
</ul>
<p>Treatment: prednisolone within 72 hours; antivirals (aciclovir/valaciclovir) if severe; eye care (lubricating drops, eye pad at night).</p>
<h3>UMN vs LMN Facial Palsy</h3>
<p><strong>UMN lesion</strong> (above facial nucleus, e.g., stroke): lower face affected (contralateral side); forehead SPARED because frontalis receives bilateral cortical representation. <strong>LMN lesion</strong> (at/below facial nucleus, e.g., Bell's palsy, parotid tumour): ALL ipsilateral facial muscles affected including forehead.</p>`,
          keyPoints: [
            "CN VII has motor (facial expression), parasympathetic (lacrimal + salivary glands), and taste (anterior 2/3 tongue via chorda tympani) functions",
            "Five terminal branches: Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical (TZBMC)",
            "Bell's palsy = LMN = forehead INVOLVED; UMN (stroke) = forehead SPARED (bilateral cortical supply)",
            "Chorda tympani = taste anterior 2/3 tongue + secretomotor to submandibular/sublingual glands",
            "Marginal mandibular branch most at risk in submandibular surgery → depressor labii paralysis",
          ],
          mnemonics: [
            "To Zanzibar By Motor Car = Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical",
            "Bell's Palsy vs Stroke: Bell's = Both forehead and lower face (LMN all same side); Stroke = lower face only (forehead spared by bilateral cortical input)",
          ],
          clinicalRelevance: "Bell's palsy is managed with prednisolone 25 mg BD for 10 days if within 72 hours of onset. Dentists may encounter patients on corticosteroids for Bell's palsy or may diagnose it incidentally. The buccal branch of CN VII (motor to buccinator) is NOT the buccal nerve of V3 (sensory) — a common confusion in dental vivas. The marginal mandibular nerve is at risk in submandibular gland surgery.",
          vivaQuestions: [
            { q: "How do you differentiate upper motor neuron from lower motor neuron facial palsy?", a: "In upper motor neuron (UMN) facial palsy (e.g., due to stroke or intracranial tumour), the forehead is spared because the upper face (frontalis, orbicularis oculi) has bilateral cortical representation — the intact hemisphere compensates. Only the contralateral lower face is affected. In lower motor neuron (LMN) facial palsy (e.g., Bell's palsy, parotid tumour, petrous fracture), the entire ipsilateral face is affected including the forehead — the patient cannot wrinkle their forehead on that side. LMN palsy also causes ipsilateral signs including loss of taste, hyperacusis, and reduced lacrimation depending on the level of lesion." },
            { q: "Describe the course of the chorda tympani nerve.", a: "The chorda tympani arises from the facial nerve in its mastoid (vertical) segment within the facial canal. It passes through the posterior canaliculus, crosses the middle ear medial to the malleus handle but lateral to the long process of incus, exits the petrotympanic fissure at the base of skull, and enters the infratemporal fossa. Here it joins the posterior surface of the lingual nerve and travels with it into the floor of mouth. The chorda tympani carries two sets of fibres: (1) preganglionic parasympathetic fibres that relay in the submandibular ganglion to innervate submandibular and sublingual glands, and (2) special sensory (taste) fibres from the anterior 2/3 of the tongue." },
            { q: "What are the complications of Bell's palsy in the dental context?", a: "Bell's palsy affects the motor supply to all facial muscles on the affected side. Dental implications include: inability to close the mouth and maintain a lip seal (drooling, difficulty with food and drink), inability to blink properly (lagophthalmos — risk of corneal exposure and keratitis), altered facial appearance affecting patient confidence, and difficulty with denture retention due to poor muscle tone. Patients treated with systemic corticosteroids (prednisolone) for Bell's palsy require consideration of adrenal suppression for dental procedures if on long-term steroid therapy. The parotid region should be examined to exclude a parotid tumour compressing CN VII." },
            { q: "What is the greater petrosal nerve and what does it supply?", a: "The greater petrosal nerve arises from the geniculate ganglion of CN VII in the facial canal. It carries preganglionic parasympathetic fibres and exits the petrous temporal bone through the hiatus of the facial canal, crosses the middle cranial fossa floor, passes through the cartilage of the foramen lacerum, and joins the deep petrosal nerve (sympathetic) to form the nerve of the pterygoid canal (Vidian nerve). This nerve enters the pterygopalatine fossa and synapses in the pterygopalatine ganglion. Postganglionic parasympathetic fibres supply the lacrimal gland (via zygomaticotemporal and lacrimal nerves), and the mucous glands of the nasal cavity, palate, and nasopharynx." },
            { q: "Which branch of CN VII is most at risk during submandibular gland surgery?", a: "The marginal mandibular branch of the facial nerve is most at risk during submandibular gland surgery. It runs just below the inferior border of the mandible (or up to 1 cm below), often in the fascia overlying the submandibular gland. It supplies the depressor labii inferioris, depressor anguli oris, and mentalis muscles. If damaged, it causes drooping of the ipsilateral lower lip, inability to depress the lower lip, and aesthetic deformity when smiling. To avoid injury, incisions in the submandibular region should be placed at least 2 cm below the inferior mandibular border." },
          ],
          relatedTopics: [],
          preTestQuestions: [
            { id: "anat-VII-pre1", question: "In Bell's palsy (LMN facial palsy), the forehead is:", options: ["Spared (not affected)", "Affected (unable to wrinkle forehead)", "Hyperkinetic", "Bilaterally affected"], correctIndex: 1, explanation: "LMN facial palsy (Bell's palsy) affects ALL ipsilateral facial muscles including the forehead (frontalis) — the patient cannot wrinkle the forehead on that side." },
            { id: "anat-VII-pre2", question: "The chorda tympani carries which two types of fibres?", options: ["Motor and sensory", "Parasympathetic and taste (special sensory)", "Sympathetic and motor", "Parasympathetic and general sensory"], correctIndex: 1, explanation: "Chorda tympani carries: (1) preganglionic parasympathetic to submandibular/sublingual glands and (2) taste fibres from anterior 2/3 tongue." },
            { id: "anat-VII-pre3", question: "The first-line treatment for Bell's palsy within 72 hours is:", options: ["Aciclovir alone", "Prednisolone (corticosteroids)", "Surgical decompression", "Physiotherapy alone"], correctIndex: 1, explanation: "Prednisolone (corticosteroids) is the first-line treatment for Bell's palsy when started within 72 hours of onset — improves recovery rates significantly. Antivirals may be added." },
          ],
          postTestQuestions: [
            { id: "anat-VII-post1", question: "CN VII exits the skull through which foramen?", options: ["Foramen ovale", "Foramen magnum", "Stylomastoid foramen", "Jugular foramen"], correctIndex: 2, explanation: "CN VII exits through the stylomastoid foramen at the base of skull, then enters the parotid gland." },
            { id: "anat-VII-post2", question: "Motor supply to buccinator comes from which nerve?", options: ["Buccal nerve (V3)", "Buccal branch of facial nerve (VII)", "Inferior alveolar nerve", "Marginal mandibular nerve (VII)"], correctIndex: 1, explanation: "Buccinator motor supply = buccal branch of facial nerve (CN VII). The buccal nerve of V3 is sensory only — a critical distinction in dental vivas." },
            { id: "anat-VII-post3", question: "Which branch of CN VII is at greatest risk in submandibular gland surgery?", options: ["Temporal branch", "Zygomatic branch", "Buccal branch", "Marginal mandibular branch"], correctIndex: 3, explanation: "Marginal mandibular branch runs near inferior border of mandible, at risk during submandibular gland surgery — damage causes lower lip drooping." },
            { id: "anat-VII-post4", question: "UMN facial palsy (stroke) causes facial weakness on which side?", options: ["Ipsilateral lower face", "Contralateral lower face (forehead spared)", "Bilateral facial weakness", "Ipsilateral entire face"], correctIndex: 1, explanation: "UMN facial palsy: contralateral lower face affected. The forehead is spared due to bilateral cortical representation." },
            { id: "anat-VII-post5", question: "Greater petrosal nerve carries parasympathetic fibres to which gland?", options: ["Parotid gland", "Submandibular gland", "Lacrimal gland and nasal glands", "Sublingual gland"], correctIndex: 2, explanation: "Greater petrosal nerve → pterygopalatine ganglion → lacrimal gland + nasal/palatine mucosal glands. (Parotid = lesser petrosal via otic ganglion; submandibular = chorda tympani via submandibular ganglion)." },
          ],
          flashcards: [
            { front: "Five terminal branches of CN VII?", back: "Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical — To Zanzibar By Motor Car" },
            { front: "Bell's palsy vs stroke: forehead involvement?", back: "Bell's palsy (LMN) = forehead AFFECTED; Stroke (UMN) = forehead SPARED" },
            { front: "Chorda tympani functions?", back: "Taste anterior 2/3 tongue + parasympathetic to submandibular/sublingual glands" },
            { front: "CN VII exits through?", back: "Stylomastoid foramen — then enters parotid gland" },
            { front: "Motor to buccinator = which nerve?", back: "Buccal branch of facial nerve (VII) — NOT the buccal nerve of V3" },
          ],
        },
      ],
    },
  ],
};
