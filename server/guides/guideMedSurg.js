// Medical-Surgical Strategic Blended Study Guides (Perioperative, Heme/Immune, GI/Hepatic, Renal, Neuro-MSK & Cumulative Final)
// Zero AI/medical disclaimers. Pure pathophysiology, hold limits, comparison matrices & exam priority algorithms.

export const GUIDES_MEDSURG = {
  'perioperative': {
    pathophysiology: [
      '<strong>Malignant Hyperthermia (MH)</strong> is a fatal genetic hypermetabolic reaction triggered by <mark>succinylcholine</mark> or volatile inhaled anesthetics (<mark>sevoflurane/isoflurane</mark>): <mark>rising End-Tidal CO2 (EARLIEST CUE!)</mark>, <mark>masseter jaw rigidity</mark>, <mark>tachycardia</mark>, and spiking temp <mark>&gt; 104°F</mark> cause rhabdomyolysis unless treated STAT with <mark>IV DANTROLENE</mark>.',
      '<strong>Post-Op Fever Timeline ("5 Ws")</strong>: Day 1–2 = <mark>Wind (Atelectasis/Pneumonia)</mark>; Day 3–4 = <mark>Water (UTI)</mark>; Day 4–5 = <mark>Walking (DVT/Thrombophlebitis)</mark>; Day 5–7+ = <mark>Wound (Surgical Site Infection)</mark>; Anytime = Wonder Drugs (<mark>drug fever</mark>).',
      '<strong>Wound Dehiscence vs. Evisceration</strong>: Sudden <mark>serosanguinous "pink drainage surge"</mark> after coughing signals impending separation; protruding bowel (<mark>evisceration</mark>) risks ischemic necrosis and peritonitis if left dry or pushed back.'
    ],
    holdLimits: [
      { drug: 'Dantrolene Sodium IV (MH Antidote)', className: 'Ryanodine Receptor Blocker', holdLimit: 'Administer STAT <mark>2.5 mg/kg IV push</mark> at first ETCO2 spike + rigidity (never wait for 104°F!)', rescue: '100% O2, active cold IV NS + ice packs, treat hyperkalemia', cue: 'Mix each vial briskly with sterile water (NO bacteriostatic saline); watch liver enzymes' },
      { drug: 'Pre-Op Surgical Medication Holds', className: 'Perioperative Clearance', holdLimit: 'Hold <mark>Warfarin/DOACs/Clopidogrel</mark> (5–7d per surgeon), <mark>Metformin</mark> (contrast/AKI risk), and <mark>NSAIDs/4 Gs herbals</mark> (Ginkgo/Garlic/Ginseng/Ginger)', rescue: 'Give routine morning beta-blockers/seizure/asthma/steroid doses with tiny sip per MD', cue: 'Alert anesthesia STAT if <mark>K+ &lt; 3.2</mark>, elevated INR, pregnancy+, or <mark>latex/banana/avocado allergy</mark>' },
      { drug: 'Post-Op Patient-Controlled Analgesia (PCA)', className: 'Opioid PCA Pump', holdLimit: 'Hold/stop IMMEDIATELY if <mark>RR &lt; 10–12/min</mark>, pinpoint pupils, or Pasero sedation crash', rescue: '<mark>IV Naloxone 0.1–0.4 mg titrated</mark> + airway stimulation/O2', cue: '<mark>PATIENT ONLY pushes button</mark> (strict zero "PCA-by-proxy" by loving family members!)' }
    ],
    comparisonTitle: 'Perioperative Crisis & PACU Triage Blueprint',
    comparisonHeaders: ['Phase / Complication', 'Earliest Red-Flag Cues', 'Underlying Hazard', 'Priority Nurse Action'],
    comparisonRows: [
      ['<mark>Pre-Op Consent Trap</mark>', 'Doubts risk/alternatives OR already got <mark>IV midazolam/morphine</mark>', 'Invalid consent / Legal battery', '<mark>Halt OR transport</mark>; summon surgeon before signing cleanly'],
      ['<mark>Malignant Hyperthermia</mark>', '<mark>Unexplained rising ETCO2</mark> + masseter jaw lock + HR 148', 'Ca2+ muscular hypermetabolism → VFib', 'Stop anesthetic gas, hyperventilate 100% O2, push <mark>IV Dantrolene STAT</mark>'],
      ['PACU <mark>Hypoxia / Airway</mark>', 'Stridor, gurgling, SpO2 86%, restlessness', 'Tongue rollback or laryngospasm', '<mark>Jaw-thrust / Head-tilt</mark> + suction + high-flow O2 before meds'],
      ['Post-Op <mark>Evisceration</mark>', '"Popped feeling" + protruding abdominal viscera', 'Bowel strangulation / shock', 'Stay, call MD STAT, <mark>Low-Fowler knees bent</mark>, <mark>sterile wet 0.9% NS gauze</mark>']
    ],
    algorithm: [
      '1. ASA Pre-Op NPO Rule: Clear liquids <mark>≥ 2 hr</mark>; Breastmilk <mark>≥ 4 hr</mark>; Light non-fat meal <mark>≥ 6 hr</mark>; Fried/fatty solids <mark>≥ 8 hr</mark> before general anesthesia.',
      '2. Universal Protocol Pre-Incision: (1) Pre-procedure verification, (2) Surgeon marks correct site <mark>WITH patient awake</mark>, (3) <mark>Hard-stop Team TIME-OUT</mark> prior to first incision.',
      '3. PACU Primary Survey Sequence: <mark>Airway/Breathing (SpO2/Chest rise) → Circulation (BP/HR/Surgical Dressing Bleed!) → Neuro/Aldrete → Urine output (report anuria &gt; 6–8 hr post-op)</mark>.',
      '4. Prevent Post-Op VTE & Atelectasis: <mark>IS 10×/hr + Splint Cough + Early Ambulation + SCDs/Enoxaparin</mark>; remove dentures, jewelry, nail polish pre-OR.'
    ],
    cueCallouts: [
      'Latex Cross-Reactivity Trap: Clients severely allergic to <mark>bananas, avocados, kiwi, chestnuts, or strawberries</mark> require strict <mark>LATEX-FREE OR prep</mark>!',
      'First Post-Op Void Rule: Normal mild opioid/anesthesia bladder sluggishness resolves—if unable to void within <mark>6–8 hours post-op</mark>, perform bedside <mark>Bladder Scan</mark> before straight catheterizing.'
    ]
  },

  'hematology-immune': {
    pathophysiology: [
      '<strong>Acute Hemolytic Transfusion Reaction (ABO Mismatch)</strong> strikes within the <mark>first 15–50 mL</mark> via complement RBC lysis: <mark>fever, chills, low-back flank pain, tachypnea, hypotension, & dark red hemoglobinuria</mark>.',
      '<strong>Sickle Cell Vaso-Occlusive Crisis</strong>: Hypoxia, dehydration, infection, stress, or cold trigger rigid sickling that plugs capillaries (<mark>extreme ischemic bone pain</mark>, splenic sequestration, <mark>Acute Chest Syndrome</mark>).',
      '<strong>Disseminated Intravascular Coagulation (DIC)</strong> creates paradoxical simultaneous <mark>micro-thromboses AND massive oozing from every IV/mucosa</mark> (<mark>↓ Platelets, ↓ Fibrinogen, ↑ PT/aPTT, ↑↑ D-Dimer</mark>).',
      '<strong>Febrile Neutropenia (<mark>ANC &lt; 500/mm³</mark>)</strong>: Single temperature <mark>≥ 38.3°C (101°F)</mark> or <mark>38.0°C (100.4°F) × 1 hr</mark> demands cultures + antipseudomonal IV antibiotics <mark>&lt; 1 hour</mark> despite zero visible pus!'
    ],
    holdLimits: [
      { drug: 'Packed Red Blood Cells (PRBCs)', className: 'Blood Product', holdLimit: 'Hold & STOP STAT for <mark>chills, temp spike &gt; 1°C, low-back flank pain, dyspnea, BP drop, or hives</mark>', rescue: 'Disconnect blood hub (<mark>DO NOT flush old blood in tubing!</mark>); hang fresh <mark>0.9% NS</mark>', cue: '2-RN bedside verification; <mark>0.9% NS ONLY</mark> (no LR/D5W); finish ≤ 4 hr' },
      { drug: 'Heparin-Induced Thrombocytopenia (HIT)', className: 'Immune Clotting Emergency', holdLimit: 'STOP ALL heparin/flushes/coated lines AND <mark>LMWH/Enoxaparin</mark> STAT if platelets drop <mark>≥ 50%</mark>', rescue: 'Switch to <mark>Argatroban</mark> or <mark>Bivalirudin</mark> (direct thrombin inhibitor)', cue: 'HIT paradoxically causes deadly arterial & venous clots—never give platelets casually!' },
      { drug: 'Epoetin Alfa / Iron Supplements', className: 'Erythropoiesis Therapy', holdLimit: 'Hold Epoetin if <mark>Hgb &gt; 11 g/dL</mark> or severe HTN (thrombosis/stroke risk)', rescue: 'Give oral liquid/ferrous iron with <mark>Vitamin C juice</mark> between meals via straw', cue: 'Warn dark green-black harmless stool (unlike sticky tarry melena); avoid antacids/dairy/tea' }
    ],
    comparisonTitle: 'Hematology & Immune Emergencies Matrix',
    comparisonHeaders: ['Condition', 'Diagnostic Key / Labs', 'Immediate Danger', 'First-Line Intervention'],
    comparisonRows: [
      ['<mark>Transfusion Reactions</mark> (ABO vs TACO vs TRALI)', 'ABO: flank pain/fever &lt;15m; TACO: JVD/HTN crackles; TRALI: hypoxia/ARDS', 'Hemolytic shock / Pulmonary edema', '<mark>ABO: STOP + New NS line</mark>; TACO: Upright + Diuretic; TRALI: O2/Vent'],
      ['<mark>Sickle Cell Crisis</mark>', 'Pain, hypoxia, cold/dehydration trigger; Acute Chest infiltrate/fever', 'Vaso-occlusion, stroke, Acute Chest Syndrome', '<mark>HOP = Hydration IV + Oxygen + IV Opioids</mark> (Warm room; <mark>NO ice packs!</mark>)'],
      ['<mark>Severe Thrombocytopenia</mark> (&lt; 20,000)', 'Petechiae, ecchymoses, epistaxis, melena', 'Spontaneous <mark>intracranial bleed</mark>', '<mark>Bleeding Precautions</mark>: sponge swabs, electric razor, NO IM/rectal/NSAIDs'],
      ['<mark>Tumor Lysis Syndrome</mark> (Post-Chemo)', '<mark>↑ K+, ↑ Phos, ↑ Uric Acid, ↓ Ca++</mark> ("All UP except Ca!")', 'Fatal hyperkalemia & uric-acid AKI', 'Aggressive IV 0.9% NS hydration + <mark>Allopurinol / Rasburicase</mark> + ECG']
    ],
    algorithm: [
      '1. Transfusion Sequence: Vitals baseline → 2-RN bedside ID check → Prime Y-tubing strictly with <mark>0.9% NS</mark> → Infuse slowly <mark>staying at bedside first 15 min</mark> → Monitor VS Q15–60m → Finish ≤ 4 hr.',
      '2. Anaphylaxis Sequence: <mark>STOP allergen → IM Epinephrine 0.3–0.5 mg anterolateral thigh STAT → Airway/O2 → Rapid 0.9% NS bolus → Diphenhydramine & Methylprednisolone AFTER epi</mark>.',
      '3. Neutropenic Precaution Bundle: Private room, strict handwashing, <mark>NO fresh flowers/plants</mark>, NO raw unpeeled fruits/veggies, <mark>ZERO rectal temps/enemas/suppositories</mark>.',
      '4. Pernicious Anemia (<mark>Vitamin B12 Intrinsic Factor Deficiency</mark>): Lifelong <mark>parenteral IM / nasal cyanocobalamin</mark> needed (oral tablets fail without gastric intrinsic factor!).'
    ],
    cueCallouts: [
      'Blood Tubing Fatal Error: NEVER flush remaining blood sitting inside Y-tubing into the vein during a reaction—<mark>detach at catheter hub and attach brand-new primed 0.9% NS tubing</mark>!',
      'HIV CD4 Thresholds: Normal 500–1,500; AIDS <mark>CD4 &lt; 200</mark> or opportunistic infection (<mark>PCP pneumonia → TMP-SMX Bactrim</mark> prophylaxis!).'
    ]
  },

  'gi-hepatic': {
    pathophysiology: [
      '<strong>Cirrhosis & Hepatic Encephalopathy</strong>: Damaged liver fails to clear protein-breakdown <mark>ammonia (NH3)</mark>, crossing the blood-brain barrier causing <mark>confusion, asterixis ("liver flap"), fetor hepaticus, and coma</mark>.',
      '<strong>Upper GI Hemorrhage / Esophageal Varices</strong>: Portal hypertension dilates fragile esophageal veins that rupture into massive bright hematemesis & hemorrhagic shock; non-bleeding stress/NSAID/<em>H. pylori</em> ulcers leak coffee-ground emesis or <mark>melena (black tarry stool)</mark>.',
      '<strong>Acute Pancreatitis</strong>: Premature autodigestive trypsin enzymes trigger severe <mark>epigastric/LUQ pain radiating to the back</mark>, <mark>Cullen/Grey Turner bruising</mark> (retroperitoneal bleed!), <mark>3rd-space shock</mark>, <mark>hypocalcemia</mark>, and <mark>hyperglycemia</mark>.'
    ],
    holdLimits: [
      { drug: 'Lactulose (Hepatic Encephalopathy)', className: 'Ammonia-Lowering Laxative', holdLimit: 'Hold temporarily if severe explosive watery diarrhea (&gt; 5–6 stools/day) causing hypernatremia/shock', rescue: 'IV hydration + electrolytes; add Rifaximin', cue: 'Therapeutic goal = <mark>2 to 3 soft formed-to-loose stools/day</mark> + clearing asterixis!' },
      { drug: 'Octreotide / Vasopressin (Varices)', className: 'Splanchnic Vasoconstrictor', holdLimit: 'Monitor ECG/BP (vasopressin coronary vasospasm risk) & blood glucose', rescue: 'Keep <mark>scissors at bedside</mark> if Blakemore balloon tamponade compresses airway', cue: 'Airway intubation + 2 large-bore IVs + type & cross precede endoscopy banding' },
      { drug: 'Proton Pump Inhibitors (Omeprazole/Pantoprazole)', className: 'Gastric Acid Block', holdLimit: 'Avoid unwarranted long-term &gt; 8 wk PPI use in elders (<mark>C. diff, hip fracture, low Mg/B12</mark>)', rescue: 'Give Sucralfate 1 hr BEFORE meals/separate other meds by 2 hr (coats ulcer base!)', cue: 'Take oral PPI 30–60 min BEFORE first breakfast meal daily' }
    ],
    comparisonTitle: 'GI, Biliary & Hepatic Disorders Differential Matrix',
    comparisonHeaders: ['Disorder Pair', 'Hallmark Pain / Stool Pattern', 'Key Diagnostic / Lab', 'Priority Nursing Management'],
    comparisonRows: [
      ['<mark>Ulcerative Colitis vs. Crohn’s</mark>', 'UC: Continuous bloody diarrhea (LLQ); Crohn’s: Cobblestone skip lesions, fistulas, steatorrhea (RLQ)', 'UC risk: <mark>Toxic Megacolon</mark>; Crohn’s: B12/malabsorption', 'Low-residue during acute flare; high protein/calorie; watch abrupt distended megacolon'],
      ['<mark>Duodenal vs. Gastric Ulcer</mark>', 'Duodenal pain <mark>relieved by food</mark> (returns 2–4 hr/night!); Gastric <mark>worse right after eating</mark>', 'EGD endoscopy + <mark>H. pylori</mark> breath/stool antigen', 'Stop NSAIDs/smoking/alcohol; triple therapy (<mark>PPI + Clarithromycin + Amoxicillin</mark>)'],
      ['<mark>Mechanical vs. Paralytic Ileus</mark>', 'Early mechanical: <mark>high-pitched tinkling rushes</mark>; Late / Ileus: <mark>silent absent sounds</mark> + distension', 'Upright abdominal X-ray air-fluid levels', '<mark>NPO + Low Intermittent NG Suction</mark> + IV NS + Replace <mark>K+</mark> (low K+ stalls gut!)'],
      ['<mark>Paracentesis</mark> (Cirrhosis Ascites)', 'Tense belly causing SOB / diaphragm pressure', 'Serum albumin; monitor post-tap BP/abd girth', '<mark>VOID BLADDER IMMEDIATELY BEFORE</mark> procedure; sit upright; give <mark>IV Albumin</mark> for large taps']
    ],
    algorithm: [
      '1. Acute GI Bleed Priority: <mark>Airway protection first (turn lateral/suction hematemesis) → Dual 16–18G IVs + rapid 0.9% NS/PRBCs → Type & Cross → IV PPI/Octreotide → Urgent Endoscopy</mark>.',
      '2. Acute Pancreatitis Protocol: <mark>Strict NPO + NG suction if vomiting → Aggressive IV crystalloids → Fetal/knee-chest or upright leaning-forward comfort → IV Hydromorphone/Fentanyl → Check Calcium & Glucose</mark>.',
      '3. Cirrhosis Ascites & Esophageal Bleeding Defense: Low sodium (<mark>2 g/day</mark>), <mark>Spironolactone + Furosemide</mark>, avoid <mark>acetaminophen/NSAIDs/alcohol/Valsalva coughing/straining</mark>, and eat <mark>moderate/adequate protein</mark> (only restrict briefly in acute severe coma per order!).',
      '4. Cholecystitis / Murphy Sign: Deep RUQ inspiration arrest; post-laparoscopic <mark>right shoulder referred CO2 pain</mark> → <mark>early ambulation + warm pack + low-fat diet</mark>!'
    ],
    cueCallouts: [
      'Paracentesis Trap: ALWAYS have the patient <mark>VOID IMMEDIATELY BEFORE paracentesis</mark> so the trocar needle doesn’t puncture a full bladder—and give ordered <mark>IV Albumin</mark> post-tap to avoid fatal intravascular hypovolemic shift!',
      'Dumping Syndrome (Post-Gastrectomy): Vasomotor cramps/sweating/dizziness 15–30 min after sugary meals → Eat <mark>small dry high-protein/fat low-carb meals, NO liquids WITH meals (drink 30–60 min after!), and lie down briefly after eating</mark>!'
    ]
  },

  'renal': {
    pathophysiology: [
      '<strong>Acute Kidney Injury (AKI)</strong> tiers: <mark>Prerenal</mark> (shock/dehydration → BUN:Cr ≥ 20:1, FENa &lt; 1%, responds to fluids); <mark>Intrarenal ATN</mark> (ischemia, gentamicin, contrast, myoglobin → FENa &gt; 2%, <mark>muddy brown casts</mark>); <mark>Postrenal</mark> (BPH, obstructing stone → relieve obstruction STAT!).',
      '<strong>AKI Phase Shift Danger</strong>: Oliguric Phase (<mark>&lt; 400 mL/day</mark>) = fluid overload + <mark>HYPERkalemia</mark>; Diuretic Recovery Phase (<mark>3–5 L/day</mark>) flips straight into <mark>dehydration shock + HYPOkalemia</mark>!',
      '<strong>Chronic Kidney Disease (CKD)</strong> wastes bone calcium (<mark>high Phosphorus, low Ca++</mark>), retains <mark>K+/BUN/H+ acidosis</mark>, and stops EPO causing <mark>anemia</mark>.'
    ],
    holdLimits: [
      { drug: 'AV Fistula / Dialysis Graft Limb Law', className: 'Vascular Lifeline Protection', holdLimit: 'STRICT <mark>NO BP cuffs, NO venipuncture, NO IV lines, NO tight watches</mark> on fistula arm', rescue: 'Call vascular/nephrology STAT if palpable <mark>THRILL or audible BRUIT vanishes</mark>', cue: 'Mature AV fistula takes <mark>~6–12 wk</mark>; avoid dialyzable BP meds right pre-HD' },
      { drug: 'Metformin / IV Contrast Protocol', className: 'CA-AKI Guard', holdLimit: 'Hold Metformin day of & <mark>48 hours AFTER IV iodinated contrast</mark> until normal Cr verified', rescue: 'Hydrate with <mark>0.9% NS pre- and post-contrast</mark>; avoid NSAIDs', cue: 'Prevents contrast ATN + fatal metformin lactic acidosis' },
      { drug: 'Phosphate Binders (Sevelamer / PhosLo)', className: 'Bone-Mineral Control', holdLimit: 'Avoid aluminum/magnesium antacids & Fleet enemas in CKD', rescue: 'Low-Phos diet (limit dark colas, dairy, nuts, chocolate)', cue: 'MUST swallow <mark>WITH / RIGHT BEFORE every meal & snack</mark> to bind food phosphate!' }
    ],
    comparisonTitle: 'Hemodialysis vs. Peritoneal Dialysis & Post-TURP CBI Blueprint',
    comparisonHeaders: ['Modality / Issue', 'Normal Expected Sign', 'Emergency Alert Cue', 'Priority Bedside Action'],
    comparisonRows: [
      ['<mark>Hemodialysis Disequilibrium</mark>', 'Gradual BUN clearance over 3–4h', '<mark>Headache, restlessness, confusion, seizure</mark> near end of 1st run', 'Slow/stop dialysis rate; protect airway; prevent via short slow initial runs'],
      ['<mark>Peritoneal Dialysis (PD)</mark>', 'Clear pale-yellow outflow bag', '<mark>CLOUDY opaque effluent</mark> + abd tenderness + fever', '<mark>Peritonitis</mark> emergency → Send culture/WBC STAT & start IP/IV antibiotics!'],
      ['<mark>PD Slow Outflow Drain</mark>', 'Complete 2 L outflow smoothly', 'Only 400 mL drained out', 'Check kinks, lower bag, <mark>turn side-to-side</mark>, treat <mark>constipation</mark> (no syringe push!)'],
      ['<mark>Post-TURP CBI</mark> (3-Way Foley)', 'Light pink "fruit punch" continuous outflow', 'Thick bright ketchup clots + <mark>bladder spasms</mark>', 'Infuse <mark>0.9% NS ONLY (never water!)</mark>; check kinks & irrigate clots BEFORE spasm meds!']
    ],
    algorithm: [
      '1. Hyperkalemia Crisis (<mark>K+ &gt; 6.0 / Peaked T waves</mark>): 1. <mark>IV Calcium Gluconate STAT</mark> (protects heart) → 2. <mark>IV Regular Insulin + D50W</mark> & <mark>Neb Albuterol</mark> (shifts K+ intracellularly) → 3. <mark>Dialysis / Patiromer / Lasix</mark> (removes K+).',
      '2. Infected Obstructed Nephrolithiasis: Stone pain + <mark>FEVER 102°F/rigors</mark> = Urosepsis emergency → Cultures + STAT IV Abx + urgent ureteral stent/nephrostomy + strain all urine!',
      '3. ESRD Diet Limits: Restrict <mark>K+</mark> (potatoes, tomatoes, bananas, oranges, avocado, salt substitutes!), <mark>Phos</mark>, <mark>Na+</mark>, and fluids (daily weight + 500 mL); increase protein once on dialysis.',
      '4. Renal Transplant Rejection: <mark>Fever + Tender swollen lower-quadrant iliac graft + Rising Cr + Oliguria</mark> → Notify transplant team STAT; zero live vaccines & zero grapefruit on tacrolimus!'
    ],
    cueCallouts: [
      'ESRD Salt Substitute Trap: Never tell dialysis patients to use "No-Salt/Lite-Salt" substitutes—they contain <mark>almost pure Potassium Chloride (KCl)</mark> causing lethal hyperkalemia!',
      'CKD Medication Hazards: Ban <mark>NSAIDs (ketorolac/ibuprofen), Fleet phosphate enemas, Milk of Magnesia, Nitrofurantoin (CrCl &lt; 30), and Meperidine</mark>!'
    ]
  },

  'neuro-msk': {
    pathophysiology: [
      '<strong>Acute Compartment Syndrome</strong>: Tight casts or hemorrhage compress nerves/vessels inside unyielding fascia (<mark>escalating pain unrelieved by opioids &amp; pain on passive stretch = EARLIEST CUE; pulselessness = LATE limb-loss sign!</mark>).',
      '<strong>Fat Embolism Syndrome (FES)</strong> strikes <mark>12–72 hr after femur/pelvis fracture</mark>: triad of <mark>acute hypoxemia/dyspnea + neuro confusion + upper-chest/neck/axillary petechial rash</mark>.',
      '<strong>Acute Stroke ("Time Is Brain")</strong>: Sudden unilateral facial/arm droop or aphasia demands <mark>STAT Non-Contrast Head CT (rules out bleed BEFORE aspirin/tPA!)</mark> + <mark>fingerstick glucose</mark> + <mark>NPO until formal dysphagia swallow screen passes</mark>.',
      '<strong>Closed-Angle Glaucoma vs. Retinal Detachment</strong>: Angle-closure causes excruciating eye pain, rainbow halos, blurry stone-hard eye (EMERGENCY <mark>miotic pilocarpine + mannitol — NEVER atropine dilators!</mark>); Detachment causes painless <mark>sudden floaters, light flashes &amp; "dark curtain dropping over vision"</mark>.'
    ],
    holdLimits: [
      { drug: 'Cast & Skeletal Traction Care', className: 'Orthopedic Safety', holdLimit: 'NEVER insert coat hangers/pencils under tight cast; NEVER lift traction weights off floor', rescue: 'Hot spots/foul odor under plaster = infection; tight cast = <mark>keep at HEART level (NO ice/high elevation!) & notify MD to bivalve STAT</mark>', cue: 'Check 6 Ps neurovascular circulation hourly initially; handle wet plaster with <mark>PALMS</mark>, never fingertips!' },
      { drug: 'Mannitol IV (ICP / Glaucoma)', className: 'Osmotic Diuretic', holdLimit: 'Hold if <mark>serum osmolality &gt; 320 mOsm/kg</mark>, anuria, or pulmonary edema crackles', rescue: 'Always infuse via <mark>micron in-line filter</mark> (dissolves crystals)', cue: 'Watch acute HF overload initially, then brisk polyuria hypotension later' },
      { drug: 'Anticholinergics in Glaucoma', className: 'Strict Contraindication', holdLimit: 'CONTRAINDICATED (<mark>Atropine, Benadryl, Scopolamine, Oxybutynin</mark>) in Narrow-Angle Glaucoma', rescue: 'Administer <mark>Pilocarpine</mark> (constricts pupil draining aqueous humor) & Timolol (watch bradycardia/asthma!)', cue: 'Teach <mark>punctal occlusion</mark> (press inner eye corner 1–2 min) for all glaucoma drops' }
    ],
    comparisonTitle: 'Musculoskeletal Trauma, Stroke & Sensory Blueprint',
    comparisonHeaders: ['Disorder / Trauma', 'Cardinal Clinical Signature', 'Positioning / Key Rule', 'Urgent Priority Intervention'],
    comparisonRows: [
      ['<mark>Compartment Syndrome</mark>', '<mark>Unrelieved stretch pain + paresthesia</mark> (pulse loss is LATE!)', 'Keep extremity AT <mark>heart level</mark> (not high!)', 'Remove tight wrap/cast bivalve → STAT <mark>Fasciotomy</mark>'],
      ['<mark>Posterior Total Hip Arthroplasty</mark>', 'Watch hip shortening, internal rotation, sudden pop', 'Use <mark>abduction wedge pillow</mark>; raised toilet seat', '<mark>NO flexion &gt; 90°</mark>, NO crossing legs, NO internal rotation'],
      ['<mark>Left vs. Right Brain Stroke</mark>', 'Left: <mark>Aphasia + Right weak (cautious)</mark>; Right: <mark>Left weak + Neglect + IMPULSIVE</mark>', '<mark>Strict NPO pre-swallow screen</mark>; feed on STRONG side', 'STAT Non-contrast CT; tPA window <mark>≤ 3–4.5 hr</mark> if <mark>BP &lt; 185/110</mark>'],
      ['<mark>Meniere Disease (Inner Ear)</mark>', 'Triad: severe spinning <mark>vertigo + tinnitus + sensorineural loss</mark>', 'Slow head moves, lie still dim quiet room', '<mark>Low-sodium (&lt; 2g) diet</mark> + meclizine/diuretics + avoid caffeine/smoking']
    ],
    algorithm: [
      '1. Acute Suspected Stroke (<mark>"Last Known Well"</mark>): Check fingerstick glucose → <mark>STAT Non-Contrast Head CT (&lt; 20–25 min)</mark> → If negative bleed & ≤ 4.5 hr + <mark>BP &lt; 185/110</mark> → prep IV alteplase → keep NPO until swallow screen!',
      '2. Above-Knee / Below-Knee Amputation Stump: Slight elevation first 24–48h if ordered ONLY, then <mark>NO pillow under residual limb/knee + lie PRONE 20–30 min TID</mark> to stop crippling <mark>hip flexion contracture</mark>; wrap elastic <mark>figure-8 compression</mark> & keep tourniquet at bedside first 48h!',
      '3. Bone Fracture Healing Emergency Alert (<mark>Fat Embolism</mark>): Sudden SOB + SpO2 84% + confusion + upper-chest/neck petechiae post-femur fracture → Immobilize gently + High-Flow O2 STAT + ICU!',
      '4. Craniotomy vs Autonomic Dysreflexia quick check: Elevated ICP → <mark>HOB 30° midline</mark>; SCI ≥ T6 Autonomic Dysreflexia (BP 230/120 + headache) → <mark>SIT STRAIGHT UPRIGHT 90° FIRST</mark> & check Foley/bladder!'
    ],
    cueCallouts: [
      'Traction Rules: <mark>Bucks skin traction</mark> (5–10 lb) & <mark>Skeletal traction</mark> weights MUST hang <mark>freely off the floor at all times</mark>—never lift weights during linen changes, and clean skeletal pin sites carefully for osteomyelitis!',
      'Phantom Limb Pain: Amputee pain inside a missing foot is <mark>real neuropathic nerve pain</mark>—validate sympathetically and treat with prescribed <mark>gabapentin/calcitonin/analgesics</mark>, NEVER dismiss it!'
    ]
  },

  'medsurg-final': {
    pathophysiology: [
      'Cumulative Med-Surg integration pairs multi-system pathophysiology under timed pressure: <mark>Cardiopulmonary collapse (ADHF, PE, STEMI, Pneumothorax)</mark>, <mark>Endocrine/Renal electrolytes (DKA/HHS, K+ &gt; 6.0, Addison/Thyroid crises)</mark>, <mark>GI/Heme hemorrhage</mark>, and <mark>Neurovascular trauma</mark>.',
      'Always separate <strong>Compensated Warning Cues</strong> (<mark>tachycardia, restlessness, narrowed pulse pressure, oliguria</mark>) from <strong>Late Decompensated Collapse</strong> (<mark>hypotension, pulselessness, silent asthma chest, Cushing bradycardia</mark>) to rescue patients BEFORE arrest.'
    ],
    holdLimits: [
      { drug: 'Cardiopulmonary Holds (Digoxin / Nitro / Beta-Blocker)', className: 'Telemetry Gates', holdLimit: 'Digoxin <mark>HR &lt; 60 / K+ &lt; 3.5</mark>; Nitro <mark>SBP &lt; 90 / Viagra / Inferior RV MI (V4R!)</mark>; BB <mark>Asthma/HR &lt; 60</mark>', rescue: 'Digibind / IV Fluids / Atropine', cue: 'Pink frothy sputum → <mark>High-Fowler legs dangling + BiPAP/O2 + IV Nitro + Furosemide</mark>' },
      { drug: 'Insulin / Metformin / Potassium Trio', className: 'Metabolic Holds', holdLimit: 'DKA Insulin <mark>HOLD if K+ &lt; 3.3</mark>; Metformin <mark>HOLD 48h pre/post IV contrast</mark>; IV KCl <mark>HOLD if UOP &lt; 30 mL/hr</mark>', rescue: 'D5 half-NS at DKA BG 200–250 (keep insulin till <mark>Anion Gap closes!</mark>)', cue: 'Addison crisis → <mark>IV Hydrocortisone + D5 0.9% NS</mark> STAT' },
      { drug: 'Blood / Heparin / Warfarin Holds', className: 'Coagulation & Transfusion', holdLimit: 'STOP blood immediately for fever/flank pain/low BP; HIT ↓50% platelets = <mark>NO Heparin OR Lovenox</mark>', rescue: 'Fresh 0.9% NS line at hub; Protamine / Vit K + PCC / Argatroban', cue: 'Ischemic stroke pre-tPA <mark>BP &lt; 185/110</mark> after <mark>negative Head CT</mark>' }
    ],
    comparisonTitle: 'Med-Surg Comprehensive High-Yield Differentiation Grid',
    comparisonHeaders: ['System Pair', 'Condition A Signature', 'Condition B Signature', 'Critical Exam Action'],
    comparisonRows: [
      ['PAD vs. PVD', 'Cool pale hairless, claudication → <mark>Dangle legs down</mark>', 'Warm edematous brown ankles → <mark>Elevate above heart</mark>', 'Zero compression stockings on severe PAD arterial legs!'],
      ['SIADH vs. DI', 'Retains water → <mark>Low Na+ seizures, SG &gt; 1.030</mark>', 'Dumps water → <mark>4–12 L urine, High Na+, SG &lt; 1.005</mark>', 'SIADH: <mark>Restrict fluid + slow 3% NS</mark>; DI: <mark>Water + DDAVP</mark>'],
      ['Addison vs. Cushing', '<mark>Low BP, Low BG, Low Na+, HIGH K+</mark>', '<mark>High BP, High BG, High Na+, LOW K+</mark>', 'Never stop chronic steroids abruptly (Addisonian shock!)'],
      ['DKA vs. HHS', 'Type 1: Acidotic <mark>pH &lt; 7.3, ketones+, Kussmaul</mark>', 'Type 2: <mark>BG &gt; 600–1,000, Osm &gt; 320, NO ketones</mark>', '0.9% NS FIRST in both; fix K+ ≥ 3.3 pre-insulin in DKA']
    ],
    algorithm: [
      '1. Acute Post-Op Chest Pain / SOB → Sit High-Fowler + O2 + check VS/SpO2/ECG/calf swelling (PE vs STEMI vs Pneumothorax).',
      '2. Sudden Unilateral Absent Breath Sounds + JVD + Tracheal Deviation → Prepare emergency <mark>needle decompression + chest tube</mark> (Tension Pneumothorax!).',
      '3. Cirrhosis Confused With Asterixis → Give <mark>Lactulose</mark> targeting 2–3 soft stools/day + avoid sedatives/acetaminophen.',
      '4. Cast/Fracture Unrelieved Stretch Pain → Keep limb at <mark>heart level + bivalve cast STAT</mark> (save limb before pulse disappears!).'
    ],
    cueCallouts: [
      'Malignant Hyperthermia vs Thyroid Storm: Both spike extreme 104°F+ fever & HR! <mark>MH = Intra-op/Post-anesthesia + jaw rigidity + high ETCO2 → IV Dantrolene</mark>; <mark>Thyroid Storm = Graves stress → Propranolol + PTU BEFORE Iodine (NO Aspirin!)</mark>.',
      'Post-Thyroidectomy Bedside Pair: Always keep <mark>Tracheostomy/Intubation kit + IV Calcium Gluconate</mark> beside bed 24–48 hr!'
    ]
  }
};
