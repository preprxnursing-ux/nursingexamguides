// Domain Boost Question Bank (30 additional unique scenarios across Foundations, Resp, CV, Pharm, OB, Peds, Psych, Critical Care)

export const QUESTION_BANK_BOOST = [
  // Foundations & Safety
  {
    id: 'boost-fnd-1',
    domains: ['vital-signs-assessment', 'nursing-process', 'foundations-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A nurse measures orthostatic vital signs on a client admitted with dehydration. Lying supine: <mark>BP 118/74 mmHg, HR 76 bpm</mark>. Standing after 2 minutes: <mark>BP 92/58 mmHg, HR 104 bpm</mark>, and the client reports dizziness. How should the nurse interpret and respond?',
    cues: 'Supine 118/74, HR 76 → Standing <mark>92/58 (-26 SBP), HR 104 (+28 bpm)</mark> + Dizziness',
    options: [
      { key: 'A', text: 'Assist the client back to a supine/seated position immediately, protect from falling, and notify the provider of positive orthostatic hypotension.' },
      { key: 'B', text: 'Instruct the client to remain standing for 5 more minutes to allow baroreceptors to adapt.' },
      { key: 'C', text: 'Document normal hydration status because diastolic BP dropped less than 20 mmHg.' },
      { key: 'D', text: 'Ambulate the client down the hall to stimulate venous return.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Positive orthostatic hypotension is defined as a drop in <mark>SBP ≥ 20 mmHg</mark>, a drop in <mark>DBP ≥ 10 mmHg</mark>, or a <mark>HR rise ≥ 20 bpm</mark> within 1–3 minutes of standing, signaling intravascular volume depletion and high fall risk.',
    distractorAudit: {
      A: 'Correct Priority: Prevents syncopal fall injury and escalates hypovolemia for IV fluid repletion.',
      B: 'Fall Hazard: Keeping a dizzy hypotensive client upright risks syncope and head trauma.',
      C: 'Assessment Error: Both SBP (-26) and HR (+28) exceed orthostatic thresholds.',
      D: 'Unsafe Error: Ambulating an actively orthostatic client causes imminent collapse.'
    },
    masteryRule: 'Positive Orthostatics = ↓SBP ≥ 20, ↓DBP ≥ 10, or ↑HR ≥ 20 bpm → Lay client down immediately & prevent falls.'
  },
  {
    id: 'boost-fnd-2',
    domains: ['mobility-skin', 'safety-restraints', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A physical therapist teaches a client with a <mark>left fractured ankle</mark> (non-weight-bearing) how to ascend stairs using axillary crutches. Which sequence demonstrates safe crutch technique?',
    cues: 'Left leg non-weight-bearing | <mark>Ascending stairs with crutches</mark>',
    options: [
      { key: 'A', text: 'Advance the unaffected right leg up first, followed by the crutches and affected left leg together.' },
      { key: 'B', text: 'Advance both crutches and the affected left leg up first, followed by the right leg.' },
      { key: 'C', text: 'Rest full body weight directly onto the axillary pads between each step.' },
      { key: 'D', text: 'Place both crutches under one arm and hop upward.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Recall <mark>"Up with the Good, Down with the Bad"</mark>: going UP stairs, the strong unaffected leg climbs first to pull body weight safely, while going DOWN stairs, crutches and the affected leg lead first.',
    distractorAudit: {
      A: 'Correct Technique: Strong right leg supports lifting body weight up the step safely.',
      B: 'Reversed Sequence: Advancing the affected leg first belongs to descending stairs ("Down with the Bad").',
      C: 'Nerve Injury Hazard: Resting on axillary pads compresses the brachial plexus (crutch palsy); weight goes on hands with 2–3 finger clearance below axilla.',
      D: 'Fall Hazard: Single-arm hopping destabilizes balance on stairs.'
    },
    masteryRule: 'Crutch Stairs = "Up with the Good, Down with the Bad"; 2–3 fingers under axilla; elbows flexed 20–30°.'
  },
  {
    id: 'boost-fnd-3',
    domains: ['oxygenation-airway', 'respiratory', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to perform <mark>open endotracheal suctioning</mark> on a client with a tracheostomy and thick secretions (<mark>SpO2 90%</mark>). Which technique prevents hypoxemia and mucosal trauma?',
    cues: 'Tracheostomy suctioning | <mark>SpO2 90%</mark> | Hypoxia & Trauma Prevention',
    options: [
      { key: 'A', text: 'Hyperoxygenate with 100% O2 for 30 seconds prior, apply intermittent suction ONLY while withdrawing for ≤ 10–15 seconds, and use sterile gloves.' },
      { key: 'B', text: 'Apply continuous suction while inserting the catheter until resistance is met, for 25 seconds.' },
      { key: 'C', text: 'Instill 10 mL of sterile normal saline into the tracheostomy before every suction pass.' },
      { key: 'D', text: 'Perform 5 consecutive passes without resting so secretions clear faster.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Suctioning strips alveolar oxygen and can trigger vagal bradycardia/bronchospasm. <mark>Pre-oxygenation</mark>, <mark>intermittent suction on withdrawal only</mark>, <mark>≤ 10–15 seconds</mark>, and sterile technique protect airway oxygenation and mucosa.',
    distractorAudit: {
      A: 'Correct Standard: Minimizes desaturation and tracheal mucosal shearing.',
      B: 'Harmful Error: Suctioning during insertion and exceeding 15 seconds causes severe hypoxia and mucosal necrosis.',
      C: 'Outdated Harm: Routine saline instillation drops SpO2 and flushes biofilm bacteria deeper into bronchioles.',
      D: 'Unsafe Error: Limit to 2–3 passes max with 30–60 sec recovery/re-oxygenation between passes.'
    },
    masteryRule: 'Trach Suction = Hyperoxygenate → Insert WITHOUT suction → Intermittent suction while withdrawing ≤ 10–15 sec → Wait 30–60s between passes.'
  },
  // Respiratory & Critical Care Resp
  {
    id: 'boost-resp-1',
    domains: ['respiratory', 'crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with severe <mark>Acute Respiratory Distress Syndrome (ARDS)</mark> on mechanical ventilation has <mark>PaO2 52 mmHg despite FiO2 80% and PEEP 14 cm H2O</mark>. Which positioning intervention improves alveolar recruitment and oxygenation?',
    cues: 'Refractory hypoxemia ARDS | <mark>PaO2 52 on FiO2 80% + PEEP 14</mark>',
    options: [
      { key: 'A', text: 'Initiate scheduled prone positioning (16 hours/day) while monitoring ETT security and pressure points.' },
      { key: 'B', text: 'Place the client flat supine with zero PEEP.' },
      { key: 'C', text: 'Place the client in Trendelenburg position.' },
      { key: 'D', text: 'Disconnect PEEP every 2 hours to rest the alveoli.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Refractory hypoxemia (unresponsive to high FiO2) is the hallmark of <mark>ARDS</mark>. <mark>Prone positioning</mark> redistributes lung perfusion away from dependent collapsed alveoli, improving V/Q matching and survival.',
    distractorAudit: {
      A: 'Correct Evidence-Based Care: Improves dorsal alveolar recruitment and PaO2/FiO2 ratio.',
      B: 'Fatal Error: Removing PEEP collapses alveoli immediately, worsening fatal hypoxemia.',
      C: 'Harmful Error: Abdominal organs push upward against the diaphragm, reducing lung volume.',
      D: 'Fatal Error: Loss of PEEP causes immediate alveolar derecruitment and barotrauma on re-inflation.'
    },
    masteryRule: 'ARDS = Refractory hypoxemia + Bilateral infiltrates ("white-out") → Low Tidal Volume (6 mL/kg) + PEEP + Prone Positioning.'
  },
  {
    id: 'boost-resp-2',
    domains: ['respiratory', 'oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with an acute asthma exacerbation has had loud <mark>expiratory wheezing</mark> for 2 hours. On reassessment, the nurse hears <mark>no wheezing and barely audible breath sounds</mark>, while <mark>RR is 34/min, SpO2 is 84%, and the client cannot speak full sentences</mark>. What does this indicate?',
    cues: 'Asthma | <mark>Wheezing disappeared → Silent chest + SpO2 84% + Unable to speak</mark>',
    options: [
      { key: 'A', text: 'Impending respiratory arrest from severe bronchospasm ("silent chest"); prepare immediately for endotracheal intubation, IV corticosteroids, and continuous nebulized beta-agonists.' },
      { key: 'B', text: 'The prior albuterol dose resolved the bronchospasm; reduce monitoring to every 4 hours.' },
      { key: 'C', text: 'Administer oral Montelukast and discharge home.' },
      { key: 'D', text: 'Give IV Lorazepam to slow respiratory rate to 16/min.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Wheezing requires airflow; when airways constrict completely, airflow ceases and wheezing vanishes (<mark>silent chest</mark>), signaling imminent <mark>status asthmaticus respiratory arrest</mark>.',
    distractorAudit: {
      A: 'Correct Emergency Action: Recognizes silent chest as fatal airway closure and prepares immediate airway rescue.',
      B: 'Fatal Misinterpretation: SpO2 84% and inability to speak prove worsening obstruction, not improvement.',
      C: 'Fatal Delay: Montelukast is a chronic controller, useless in acute status asthmaticus.',
      D: 'Lethal Error: Benzodiazepines depress respiratory drive during severe hypercapnia/hypoxia.'
    },
    masteryRule: 'Acute Asthma: Disappearing wheezes + Agitation/SpO2 drop = Silent Chest (Imminent Arrest) → Prepare Intubation!'
  },
  // Cardiovascular
  {
    id: 'boost-cv-1',
    domains: ['cardiovascular', 'crit-cardiac', 'pharm-cv'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client with acute decompensated heart failure is receiving a continuous <mark>Dopamine</mark> or <mark>Furosemide</mark> regimen and reports sudden <mark>ringing in the ears (tinnitus) and muffled hearing</mark> after an IV bolus of <mark>Furosemide 120 mg</mark>. What caused this and how is it prevented?',
    cues: 'Rapid IV <mark>Furosemide 120 mg</mark> | <mark>New tinnitus & hearing loss</mark>',
    options: [
      { key: 'A', text: 'Loop diuretic-induced ototoxicity from rapid high-dose IV push; stop push, notify provider, and administer high-dose IV Furosemide slowly (≤ 20–40 mg/min).' },
      { key: 'B', text: 'Normal transient response to diuresis; repeat 120 mg push in 15 minutes.' },
      { key: 'C', text: 'Hyperkalemia; administer Kayexalate immediately.' },
      { key: 'D', text: 'Hypoglycemia; administer D50W IV.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'High-dose IV loop diuretics (<mark>Furosemide, Bumetanide</mark>) infused too rapidly cause <mark>ototoxicity</mark> (tinnitus, reversible or permanent hearing loss), especially alongside aminoglycosides.',
    distractorAudit: {
      A: 'Correct Pharmacology: Slow IV infusion rate prevents cochlear toxicity.',
      B: 'Harmful Error: Repeating rapid boluses causes permanent deafness.',
      C: 'Opposite Electrolyte: Loop diuretics cause hypokalemia, not hyperkalemia.',
      D: 'Wrong Mechanism: Tinnitus is cochlear toxicity, not neuroglycopenia.'
    },
    masteryRule: 'IV Furosemide = Push SLOWLY (≤ 20–40 mg/min) to prevent Ototoxicity; monitor K+ (<3.5 hold) & daily weights.'
  },
  {
    id: 'boost-cv-2',
    domains: ['cardiovascular', 'crit-hf-shock'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'After a blunt steering-wheel chest impact, a trauma client develops <mark>BP 78/52 mmHg, HR 132 bpm, muffled distant heart sounds, and distended jugular neck veins (JVD)</mark> with clear bilateral breath sounds. What emergency is occurring?',
    cues: 'Chest trauma | <mark>Hypotension + Muffled heart sounds + JVD</mark> (Beck Triad)',
    options: [
      { key: 'A', text: 'Cardiac tamponade; prepare immediately for emergent pericardiocentesis and IV fluid support.' },
      { key: 'B', text: 'Tension pneumothorax; prepare for needle thoracostomy on the side with absent breath sounds.' },
      { key: 'C', text: 'Left-sided heart failure; administer IV Furosemide 80 mg.' },
      { key: 'D', text: 'Simple rib fracture; apply an elastic chest binder.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Beck Triad</mark> (<mark>Hypotension, JVD, Muffled heart sounds</mark>) with clear lungs indicates blood filling the pericardial sac (<mark>cardiac tamponade</mark>), compressing ventricular filling and causing obstructive shock.',
    distractorAudit: {
      A: 'Correct Identification: Pericardiocentesis evacuates pericardial fluid immediately to restore ventricular filling.',
      B: 'Differential Trap: Tension pneumothorax shows unilateral absent breath sounds and tracheal deviation, whereas lungs are clear here.',
      C: 'Lethal Error: Diuretics drop preload further in preload-dependent obstructive shock.',
      D: 'Unsafe Delay: Fails to recognize Beck triad obstructive shock.'
    },
    masteryRule: 'Beck Triad (Hypotension + JVD + Muffled Heart Sounds) = Cardiac Tamponade → Emergent Pericardiocentesis.'
  },
  {
    id: 'boost-cv-sata-1',
    domains: ['cardiovascular', 'pharm-cv', 'crit-cardiac'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A client with <mark>peripheral arterial disease (PAD)</mark> of the lower extremities reports calf pain after walking two blocks. Select ALL accurate nursing assessments and client education points.',
    cues: 'PAD (Arterial Insufficiency) | <mark>Intermittent Claudication</mark>',
    options: [
      { key: 'A', text: 'Expect cool, pale, shiny hairless skin with diminished or absent dorsalis pedis pulses and pain on elevation.' },
      { key: 'B', text: 'Teach the client to keep legs in a dependent (dangled) position at rest rather than elevating them above heart level.' },
      { key: 'C', text: 'Apply tight knee-high elastic compression stockings continuously.' },
      { key: 'D', text: 'Instruct the client to avoid smoking, crossing legs, and applying direct heating pads to numb feet.' },
      { key: 'E', text: 'Encourage walking to the point of mild claudication pain, resting until pain subsides, then resuming.' },
      { key: 'F', text: 'Elevate both legs on three pillows above heart level whenever seated.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'In <mark>PAD</mark>, narrowed arteries fail to deliver oxygenated blood distally; gravity (dangling) assists arterial inflow, smoking cessation prevents vasospasm, and graded walking builds collateral circulation.',
    distractorAudit: {
      A: 'Correct: Classic arterial ischemia cues (6 Ps + hairless cool skin).',
      B: 'Correct: Dependent positioning uses gravity to maximize distal arterial perfusion.',
      C: 'Contraindicated Harm: Compression stockings squeeze already compromised arteries and worsen ischemia (used in PVD/venous, NOT PAD).',
      D: 'Correct: Nicotine is a potent vasoconstrictor and heating pads burn insensate ischemic feet.',
      E: 'Correct: Graded exercise stimulates collateral vessel growth.',
      F: 'Harmful Error: Elevating legs above heart level worsens arterial ischemia ("rest pain").'
    },
    masteryRule: 'PAD (Arterial) = Cool/Pale/No pulses → Dangle legs, NO compression stockings; PVD (Venous) = Warm/Edema/Brown ankles → Elevate legs + Compression.'
  },
  // Pharmacology & IV Safety
  {
    id: 'boost-phm-1',
    domains: ['pharm-cv', 'pharm-basics', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client receiving a continuous unfractionated <mark>Heparin IV drip</mark> for a deep vein thrombosis has a baseline aPTT of 30 seconds. Four hours later, the stat <mark>aPTT returns at 128 seconds</mark> (therapeutic target <mark>60–80 seconds</mark>) and the client develops gross hematuria. What is the nurse\'s priority action?',
    cues: 'Heparin IV | <mark>aPTT 128 sec (Target 60–80)</mark> | <mark>Gross hematuria</mark>',
    options: [
      { key: 'A', text: 'Stop the Heparin infusion immediately, notify the provider, and prepare IV Protamine Sulfate.' },
      { key: 'B', text: 'Administer oral Vitamin K 10 mg and continue Heparin at half rate.' },
      { key: 'C', text: 'Increase the Heparin rate because aPTT should be above 150 seconds.' },
      { key: 'D', text: 'Check an INR before pausing the Heparin drip.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Therapeutic aPTT on heparin is <mark>1.5–2.5× control (60–80 sec)</mark>. An aPTT of 128 sec with active bleeding requires immediate cessation of heparin and reversal with <mark>Protamine Sulfate</mark>.',
    distractorAudit: {
      A: 'Correct Priority: Halts anticoagulation and neutralizes circulating heparin immediately.',
      B: 'Wrong Antidote & Harm: Vitamin K reverses Warfarin, not Heparin.',
      C: 'Fatal Error: Exceeding 100 sec risks catastrophic intracranial/GI hemorrhage.',
      D: 'Wrong Lab: INR monitors Warfarin; aPTT monitors unfractionated Heparin.'
    },
    masteryRule: 'Heparin = Monitor aPTT (60–80 sec) + Platelets (HIT < 100,000); Antidote = Protamine Sulfate.'
  },
  {
    id: 'boost-phm-2',
    domains: ['pharm-antiinfective', 'pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client prescribed <mark>Ciprofloxacin (Fluoroquinolone)</mark> for complicated pyelonephritis calls the clinic on day 4 reporting new <mark>pain and swelling in the right Achilles tendon</mark>. What instruction is priority?',
    cues: 'Ciprofloxacin | <mark>Acute Achilles tendon pain & swelling</mark>',
    options: [
      { key: 'A', text: 'Stop taking Ciprofloxacin immediately, rest the ankle, avoid weight-bearing, and contact the provider for an alternative antibiotic.' },
      { key: 'B', text: 'Continue Ciprofloxacin and stretch the calf vigorously twice daily.' },
      { key: 'C', text: 'Take Ciprofloxacin with a double dose of calcium antacids.' },
      { key: 'D', text: 'Switch to Levofloxacin from the same drug class.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Fluoroquinolones (<mark>-floxacin</mark>) carry an FDA Black Box Warning for <mark>tendinitis and Achilles tendon rupture</mark> (especially in clients &gt; 60 or on corticosteroids). Stop the drug immediately at first tendon pain.',
    distractorAudit: {
      A: 'Correct Priority: Prevents complete Achilles tendon rupture.',
      B: 'Unsafe Harm: Continuing the drug and stretching risks complete tendon tear.',
      C: 'Wrong Advice: Calcium/antacids chelate fluoroquinolones and continuing the drug risks rupture.',
      D: 'Class Error: Levofloxacin is also a fluoroquinolone carrying the identical Black Box risk.'
    },
    masteryRule: 'Fluoroquinolones (-floxacin) = Black Box Tendon Rupture (stop immediately at Achilles pain) + Photosensitivity + Separate from Calcium/Iron by 2h.'
  },
  // OB & Pediatrics
  {
    id: 'boost-ob-1',
    domains: ['ob-emergencies', 'ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During delivery of the fetal head, the head retracts tightly against the perineum (<mark>"turtle sign"</mark>) and the anterior shoulder fails to deliver (<mark>shoulder dystocia</mark>). Which nursing maneuvers are priority FIRST?',
    cues: '<mark>Turtle sign</mark> | <mark>Shoulder Dystocia</mark>',
    options: [
      { key: 'A', text: 'Flex the client\'s thighs sharply onto her abdomen (McRoberts maneuver) and apply firm suprapubic pressure (NEVER fundal pressure).' },
      { key: 'B', text: 'Apply vigorous fundal pressure at the top of the uterus to push the baby down.' },
      { key: 'C', text: 'Place the client in Trendelenburg and tell her to push continuously.' },
      { key: 'D', text: 'Pull forcefully on the fetal head downward.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>McRoberts maneuver</mark> flattens the sacrum and rotates the symphysis pubis upward, while <mark>suprapubic pressure</mark> dislodges the impacted anterior shoulder. Fundal pressure impacts the shoulder tighter and risks <mark>uterine rupture</mark>.',
    distractorAudit: {
      A: 'Correct Emergency Action: Safely frees the anterior shoulder and prevents brachial plexus palsy.',
      B: 'Strict Contraindication: Fundal pressure worsens shoulder impaction and can rupture the uterus.',
      C: 'Ineffective: Trendelenburg does not open the pelvic outlet.',
      D: 'Harmful Error: Excessive traction on the head causes Erb palsy / clavicular fracture.'
    },
    masteryRule: 'Shoulder Dystocia (Turtle Sign) = McRoberts Maneuver + Suprapubic Pressure (NEVER Fundal Pressure).'
  },
  {
    id: 'boost-peds-1',
    domains: ['peds-resp-cardiac', 'peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 2-month-old infant hospitalized with <mark>RSV bronchiolitis</mark> has copious thick nasal secretions, nasal flaring, and <mark>SpO2 89%</mark>. What is the priority nursing sequence before bottle-feeding?',
    cues: '2-month-old RSV | <mark>Nasal flaring + Thick nasal secretions + SpO2 89%</mark>',
    options: [
      { key: 'A', text: 'Instill sterile saline drops and bulb-suction the nares gently BEFORE feeding and place on Contact + Droplet precautions.' },
      { key: 'B', text: 'Feed a full 6-oz bottle quickly while the infant is crying.' },
      { key: 'C', text: 'Suction the nares aggressively AFTER feeding to clear formula.' },
      { key: 'D', text: 'Administer oral cough suppressant (Dextromethorphan) prior to feeds.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Young infants are obligatory <mark>nose breathers</mark>; clearing nasal mucus with saline + bulb suction <mark>BEFORE feeds</mark> prevents aspiration and respiratory exhaustion. RSV spreads via droplets and fomites (<mark>Contact + Droplet</mark>).',
    distractorAudit: {
      A: 'Correct Priority: Opens nasal airway before sucking/swallowing and prevents nosocomial RSV spread.',
      B: 'Aspiration Hazard: Congested nasal passages force mouth-breathing during feeds, causing choking/aspiration.',
      C: 'Vomiting/Aspiration Trap: Post-feed suctioning stimulates the gag reflex and vomiting.',
      D: 'Contraindicated in Infants: OTC cough suppressants are unsafe in infants and impair secretion clearance.'
    },
    masteryRule: 'RSV Bronchiolitis = Contact + Droplet Isolation + Suction nares BEFORE feeds/sleep + Monitor for apnea.'
  },
  {
    id: 'boost-peds-2',
    domains: ['peds-gi-renal-neuro', 'peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 7-year-old child presents 10 days after streptococcal pharyngitis with <mark>tea-colored smoky urine, mild periorbital edema, BP 138/88 mmHg, and elevated ASO titer</mark>. Which disorder and priority monitoring apply?',
    cues: 'Post-Strep | <mark>Tea-colored hematuria + HTN 138/88 + ASO+</mark> (Acute Glomerulonephritis)',
    options: [
      { key: 'A', text: 'Acute Post-Streptococcal Glomerulonephritis (AGN); monitor blood pressure q4h, daily weights, strict I&O, and restrict sodium/fluids if oliguric.' },
      { key: 'B', text: 'Nephrotic syndrome; expect massive frothy proteinuria with hypotension.' },
      { key: 'C', text: 'Intussusception; prepare for immediate air enema.' },
      { key: 'D', text: 'Encourage a high-sodium, high-potassium diet with 3 L/day fluids.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Immune complexes inflame glomeruli post-Group A Strep, trapping RBCs (<mark>tea-colored hematuria</mark>), dropping GFR (oliguria), and triggering <mark>hypertension</mark> (risk of hypertensive encephalopathy/seizures).',
    distractorAudit: {
      A: 'Correct Diagnosis & Care: Distinguishes AGN (hematuria + HTN) and guards against hypertensive encephalopathy.',
      B: 'Differential Trap: Nephrotic syndrome presents with massive proteinuria, severe anasarca, and normal/low BP (not gross hematuria + HTN).',
      C: 'Wrong System: Intussusception presents with currant-jelly stools and episodic colic.',
      D: 'Unsafe Error: Excess fluid/Na+/K+ in oliguric AGN worsens hypertension and hyperkalemia.'
    },
    masteryRule: 'AGN (Post-Strep) = Tea-colored urine + HTN → Monitor BP/Seizures; Nephrotic Syndrome = Massive proteinuria + Generalized edema + Prednisone.'
  },
  // Mental Health & Geriatrics
  {
    id: 'boost-mh-1',
    domains: ['mh-communication', 'mh-psychosis', 'mh-mood'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client admitted with schizophrenia stands near the nurses\' station looking frightened and whispers, <mark>"The voices are telling me right now to jump out of the third-floor window."</mark> What is the nurse\'s FIRST therapeutic and safety response?',
    cues: '<mark>Active command hallucinations</mark> instructing self-harm',
    options: [
      { key: 'A', text: 'Acknowledge the client\'s fear without validating the hallucination as real ("I don\'t hear the voices, but I can see you are frightened; I will stay with you to keep you safe") and initiate 1:1 observation.' },
      { key: 'B', text: 'Argue firmly: "Those voices are fake and impossible, stop listening to them."' },
      { key: 'C', text: 'Tell the client to go lie down alone in their bedroom until the voices fade.' },
      { key: 'D', text: 'Ask: "What else are the voices saying about your family?"' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Command hallucinations directing self-harm or violence carry immediate lethality. Validate emotion + present reality gently + ensure continuous <mark>1:1 safety observation</mark>.',
    distractorAudit: {
      A: 'Correct Therapeutic & Safety Priority: Combines reality orientation, empathy, and immediate suicide protection.',
      B: 'Non-Therapeutic Trap: Arguing reinforces paranoid defensiveness.',
      C: 'Fatal Safety Error: Isolating a client experiencing suicidal command hallucinations risks immediate self-harm.',
      D: 'Non-Therapeutic Trap: Exploring delusional/hallucinatory content deepens preoccupation; redirect to reality and safety.'
    },
    masteryRule: 'Command Hallucinations = 1:1 Safety Priority + Validate feeling + Present reality ("I don\'t hear them") + Never argue or reinforce.'
  },
  {
    id: 'boost-mh-2',
    domains: ['mh-anxiety-personality', 'mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with generalized anxiety disorder escalates to <mark>panic-level anxiety</mark>: hyperventilating, clutching chest, trembling, and unable to focus on multi-step instructions. What is the priority nursing action?',
    cues: '<mark>Panic-level anxiety</mark> | Hyperventilating | Scattered perception',
    options: [
      { key: 'A', text: 'Stay with the client in a quiet low-stimulus area, use short calm sentences, and model slow deep breathing.' },
      { key: 'B', text: 'Leave the client alone for 15 minutes to regain composure independently.' },
      { key: 'C', text: 'Provide a detailed pamphlet on cognitive-behavioral therapy techniques.' },
      { key: 'D', text: 'Place the client in a crowded group therapy session for distraction.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'During <mark>panic-level anxiety</mark>, learning and problem-solving are impossible; the client needs calm physical presence, decreased stimuli, and simple concrete commands.',
    distractorAudit: {
      A: 'Correct Intervention: Co-regulates breathing and lowers sensory overload.',
      B: 'Unsafe Error: Leaving a panicking client worsens terror and risk of impulsive injury.',
      C: 'Ineffective Timing: Teaching only works in mild-to-moderate anxiety, never panic.',
      D: 'Harmful Error: Crowds/noise intensify panic.'
    },
    masteryRule: 'Panic Anxiety = Stay with client + Quiet environment + Short firm sentences + Slow breathing (NO teaching during panic).'
  }
];
