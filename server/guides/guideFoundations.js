// Foundations of Nursing Strategic Blended Study Guides (Units 3, 4, 5, 6, 7, 8 & 10 Final)
// Zero AI/medical disclaimers. Pure pathophysiology, hold limits, comparison matrices & exam priority algorithms.

export const GUIDES_FOUNDATIONS = {
  'vital-signs-assessment': {
    pathophysiology: [
      'Normal adult vital benchmarks anchor early deterioration detection: <mark>Temp 36.5–37.5°C (97.7–99.5°F)</mark>, <mark>HR 60–100 bpm</mark>, <mark>RR 12–20/min</mark>, <mark>BP &lt; 120/80 mmHg</mark>, and <mark>SpO2 95%–100%</mark> (<mark>88%–92%</mark> chronic COPD target).',
      '<strong>Orthostatic (Postural) Hypotension</strong> is confirmed when position change from supine to standing triggers a <mark>Systolic BP drop ≥ 20 mmHg</mark>, <mark>Diastolic BP drop ≥ 10 mmHg</mark>, OR compensatory <mark>HR jump &gt; 20 bpm</mark> accompanied by dizziness/lightheadedness.',
      '<strong>Pulse Deficit</strong> (Apical HR − Radial HR simultaneously by 2 nurses) identifies <mark>Atrial Fibrillation</mark> or weak premature beats failing to perfuse peripherally (<mark>apical beats exceed palpable radial pulses</mark>).',
      '<strong>Auscultation & Physical Assessment Sequence</strong>: Standard sequence is <mark>Inspect → Palpate → Percuss → Auscultate</mark>; EXCEPTION = <mark>ABDOMINAL EXAM</mark>, where sequence becomes <mark>Inspect → Auscultate FIRST → Percuss → Palpate LAST</mark> so palpation does not alter bowel motility or rupture tenderness/AAA.'
    ],
    holdLimits: [
      { drug: 'Antihypertensives (ACEi / ARB / CCB / BB)', className: 'Pre-Dose Vital Gate', holdLimit: 'Hold if <mark>SBP &lt; 90–100 mmHg</mark>, positive orthostatic drop <mark>≥ 20 SBP</mark>, or <mark>HR &lt; 60</mark> (Beta-Blocker)', rescue: 'Return client to supine/semi-Fowler & recheck in 15 min', cue: 'Teach slow 3-step dangling (<mark>sit → dangle → stand</mark>) before ambulation' },
      { drug: 'Apical Digoxin Check', className: 'Inotrope / Antiarrhythmic', holdLimit: 'Hold & verify if <mark>1-min APICAL pulse &lt; 60 bpm</mark> (adult) or <mark>&lt; 70–90 bpm</mark> (child/infant)', rescue: 'Check serum digoxin level & K+ (&lt; 3.5 mEq/L)', cue: 'Never rely on radial pulse alone or a 15-second shortcut in irregular rhythms' },
      { drug: 'Acetaminophen / Ibuprofen (Fever)', className: 'Antipyretic Analgesic', holdLimit: 'Hold acetaminophen if acute hepatic failure / total &gt; <mark>3,000–4,000 mg/day</mark>; avoid NSAIDs in GI bleed/AKI/renal', rescue: '<mark>N-Acetylcysteine (Mucomyst)</mark> for acetaminophen overdose', cue: 'Draw <mark>blood cultures BEFORE antibiotics</mark> in spiking fever (<mark>≥ 38.3°C / 101°F</mark>)' }
    ],
    comparisonTitle: 'Abnormal Lung, Heart & Vital Sign Differential Matrix',
    comparisonHeaders: ['Assessment Cue', 'Physiologic Origin', 'Prototypical Disorder', 'Immediate Bedside Action'],
    comparisonRows: [
      ['Fine Crackles (Rales) + <mark>S3 Gallop</mark>', 'Fluid popping collapsed alveoli & stiff LV filling', '<mark>Left-Sided Heart Failure / Pulmonary Edema</mark>', 'Sit High-Fowler, apply O2, assess SpO2 & lung height'],
      ['High-Pitched <mark>Inspiratory Stridor</mark>', 'Critical upper airway narrowing (larynx/trachea)', 'Anaphylaxis, Croup, <mark>Post-Thyroidectomy Edema</mark>', 'Do NOT tongue-blade/suppress; prepare airway + racemic epi'],
      ['Expiratory Wheezes → <mark>Sudden Silent Chest</mark>', 'Severe bronchospasm progressing to zero airflow', 'Acute Asthma → <mark>Impending Respiratory Arrest</mark>', 'Prepare emergency intubation + albuterol/epinephrine STAT'],
      ['<mark>Bradycardia + Widening Pulse Pressure</mark> + Irregular RR', 'Brainstem compression (<mark>Cushing Triad</mark>)', '<mark>Late Increased ICP / Brain Herniation</mark>', 'HOB 30° midline, notify neurosurgery STAT, avoid straining']
    ],
    algorithm: [
      '1. Verify cuff size before acting on odd BPs: bladder width <mark>40% limb circumference</mark> (too narrow = falsely HIGH BP; too wide = falsely LOW BP); keep arm supported at <mark>heart level</mark>.',
      '2. Perform <mark>5-Site Cardiac Auscultation ("APE To Man")</mark>: Aortic (2nd RICS) → Pulmonic (2nd LICS) → Erb Point (3rd LICS) → Tricuspid (4th LICS) → Mitral/PMI (<mark>5th LICS Midclavicular Line</mark>).',
      '3. Assess Pain via PQRST & developmental fit (<mark>FLACC</mark> 2 mo–7 yr; <mark>FACES</mark> ≥ 3 yr; <mark>PAINAD</mark> non-verbal dementia; Numeric 0–10); remember <mark>self-report is gold standard</mark> even when vital signs look normal.',
      '4. For Pulse Oximetry false-low troubleshooting: warm cold vasoconstricted fingers, remove dark acrylic/gel nail polish, avoid bright overhead lamp glare, or shift sensor to earlobe/forehead.'
    ],
    cueCallouts: [
      'Rectal Temperature Contraindications: STRICTLY avoid rectal thermometers in <mark>neutropenia (ANC &lt; 500)</mark>, <mark>thrombocytopenia (&lt; 50k)</mark>, <mark>cardiac arrhythmias/acute MI</mark> (vagal bradycardia!), diarrhea, and rectal surgery.',
      'Abdominal Sequence Trap: Always <mark>AUSCULTATE ALL 4 QUADRANTS FIRST</mark> (listen 5 full min per quadrant before declaring absent bowel sounds!) before touching a pulsating AAA mass or tender appendix.'
    ]
  },

  'mobility-skin': {
    pathophysiology: [
      'Prolonged capillary interface pressure (<mark>&gt; 32 mmHg</mark>) over bony prominences (<mark>sacrum, coccyx, heels, trochanters, occiput</mark>) cuts off microcirculation, triggering tissue ischemia, shear, and friction ulcers.',
      '<strong>Braden Scale</strong> quantifies 6 risk domains (Sensory Perception, Moisture, Activity, Mobility, Nutrition, Friction/Shear) scored <mark>6 to 23</mark>: Lower scores mean HIGHER risk (<mark>≤ 18 = At Risk; ≤ 12 = High Risk; ≤ 9 = Very High Risk</mark>).',
      '<strong>Immobility Multi-System Cascade</strong>: triggers venous stasis (<mark>DVT/PE</mark>), alveolar basal pooling (<mark>atelectasis/hypostatic pneumonia</mark>), urinary stasis/calcium stone mobilization (<mark>renal calculi</mark>), negative nitrogen muscle atrophy, and <mark>foot drop contractures</mark>.',
      '<strong>Wound Dehiscence vs. Evisceration</strong>: Dehiscence = wound edges separate; Evisceration = visceral organs protrude through parted incision (<mark>surgical emergency</mark> demanding sterile wet 0.9% NS protection!).'
    ],
    holdLimits: [
      { drug: 'Enoxaparin (LMWH Prophylaxis)', className: 'Anticoagulant VTE Guard', holdLimit: 'Hold if <mark>platelets drop ≥ 50% (HIT)</mark> or active surgical/GI bleeding', rescue: 'Protamine sulfate (partial LMWH reversal)', cue: 'Inject SubQ abdomen ≥ 2 in from umbilicus; <mark>DO NOT expel factory air bubble or rub site</mark>' },
      { drug: 'SCDs / Antiembolic Stockings', className: 'Mechanical DVT Prophylaxis', holdLimit: 'Hold & notify STAT if <mark>unilateral warm swollen calf (+Homan risk/DVT)</mark> or severe <mark>PAD leg ischemia</mark>', rescue: 'Do NOT massage painful calf (dislodges clot into PE!)', cue: 'Remove TED hose Q8H briefly for skin check & measure calf circumference' },
      { drug: 'Hydrocolloid / Enzymatic Debriders', className: 'Topical Wound Dressings', holdLimit: 'Avoid occlusive hydrocolloids over <mark>deep tunneling/infected wounds</mark>', rescue: 'Culture wound bed cleanly (<mark>swab viable tissue post-NS flush, NEVER dry eschar/pus</mark>)', cue: 'Protect periwound intact skin from moisture-associated maceration' }
    ],
    comparisonTitle: 'NPIAP Pressure Injury Staging & Treatment Blueprint',
    comparisonHeaders: ['Stage / Type', 'Tissue Layer Depth & Appearance', 'Classic Exam Distinguisher', 'Targeted Wound Intervention'],
    comparisonRows: [
      ['Stage 1', 'Intact epidermis with <mark>NON-BLANCHABLE erythema</mark>', 'Does NOT turn white when pressed with finger', 'Offload Q2H bed / Q1H chair, moisture barrier, zero massage'],
      ['Stage 2', 'Partial-thickness dermis loss; shallow pink-red ulcer or <mark>intact serum blister</mark>', 'Zero slough/eschar; no fat exposed', 'Moist healing (<mark>hydrocolloid / foam</mark>), keep intact blisters clean'],
      ['Stage 3', 'Full-thickness skin loss exposing <mark>subcutaneous fat</mark>', 'May show tunneling/undermining/slough; no muscle/bone', 'Fill dead space lightly with moist saline gauze/alginate + high protein'],
      ['Stage 4 & <mark>Unstageable</mark>', 'Stage 4 shows <mark>muscle, tendon, or exposed bone</mark>; Unstageable is hidden by <mark>yellow slough / black eschar</mark>', 'Cannot assign number if wound base obscured!', 'Surgical/enzymatic debridement (EXCEPT stable dry heel eschar on PVD/PAD!)']
    ],
    algorithm: [
      '1. Reposition immobile clients <mark>at least EVERY 2 HOURS in bed</mark> (max <mark>30° lateral tilt</mark> off trochanter; keep HOB <mark>≤ 30°</mark> unless eating/resp distress to stop sacral shearing!) and <mark>Q15–60min in chairs</mark>; <mark>FLOAT HEELS completely off mattress</mark> with pillows under calves.',
      '2. Assistive Devices — <strong>Cane ("COAL")</strong>: Hold on <mark>STRONG unaffected side</mark>; advance <mark>Cane + Weak leg together</mark>, then strong leg.',
      '3. <strong>Crutches Mechanics</strong>: Leave <mark>2–3 fingerbreadths</mark> below axillary pad; flex elbows ~30° bearing ALL weight on <mark>HANDS</mark> (never lean armpits → prevents radial crutch palsy!); Stairs = <mark>"Up With Good, Down With Bad!"</mark>',
      '4. If <mark>Wound Evisceration</mark> occurs: Stay with patient, call surgeon STAT, position <mark>Low-Fowler knees flexed</mark>, cover viscera with <mark>STERILE 0.9% NS-soaked gauze</mark> (never push back inside or apply dry gauze!).'
    ],
    cueCallouts: [
      'Heel Eschar Exception: Leave stable, dry, hard, intact black eschar on an ischemic heel/foot <mark>UNTOUCHED without debridement</mark> unless signs of wet infection develop (eschar acts as sterile cover over poor arterial flow).',
      'Pressure Injury Nutrition: Tissue healing requires <mark>1.2–1.5 g/kg/day protein</mark>, adequate fluids, <mark>Vitamin C</mark>, and <mark>Zinc</mark>.'
    ]
  },

  'safety-restraints': {
    pathophysiology: [
      '<strong>Falls Prevention (Morse Fall Scale)</strong> stratifies high risk via <mark>prior fall within 3 months</mark>, secondary medical diagnosis, ambulatory aids, <mark>IV heparin/access tether</mark>, impaired gait, and overestimation of ability.',
      '<strong>Orthostatic Syncope, Nocturia & Polypharmacy</strong> (<mark>benzodiazepines, loop diuretics at night, opioids, antihypertensives, diphenhydramine</mark>) cause the majority of inpatient nighttime hip fractures.',
      '<strong>Restraint Asphyxiation & Strangulation Mechanism</strong>: Full 4 side-rails UP (climbing over footboard/side gaps!) and tying straps to movable bed rails trap necks/chests fatally; mechanical/chemical restraints are <mark>strictly last-resort</mark> after medical triggers (hypoxia, urinary retention, pain) and verbal de-escalation fail.'
    ],
    holdLimits: [
      { drug: 'Mechanical Restraint Order Clock', className: 'CMS / TJC Federal Law', holdLimit: 'NEVER write <mark>PRN restraint orders</mark>; Adult order max <mark>4 hours</mark> (Ages 9–17 = <mark>2 hr</mark>; Age &lt; 9 = <mark>1 hr</mark>)', rescue: 'Behavioral restraint requires <mark>face-to-face MD exam ≤ 1 hour</mark>', cue: 'Check circulation/ROM/skin Q15min; release/toilet/hydrate Q2H; STOP ASAP once calm' },
      { drug: 'Zolpidem / Lorazepam in Elders', className: 'Beers Criteria Sedatives', holdLimit: 'Avoid chronic bedtime hypnotics in adults <mark>≥ 65 yr</mark> (doubles hip-fracture delirium falls)', rescue: 'Flumazenil for acute benzo OD (seizure hazard in chronic tolerance)', cue: 'Use daytime light, quiet dark sleep room, & timed Q2H toileting first' },
      { drug: 'Fire / Oxygen Combustion Safety', className: 'NFPA / OSHA Safety', holdLimit: 'Zero <mark>petroleum jelly (Vaseline), aerosol sprays, sparks, or smoking</mark> within O2 zone', rescue: 'Shut off main O2 zone valve ONLY if immediate hazard while protecting ventilated patients', cue: 'Execute <mark>RACE</mark> (Rescue → Alarm → Contain → Extinguish/Evacuate) & <mark>PASS</mark>' }
    ],
    comparisonTitle: 'Hospital Safety & Emergency Code Action Blueprint',
    comparisonHeaders: ['Safety Threat', 'High-Yield Rule / Metric', 'Permitted Action', 'Strict Prohibited Trap'],
    comparisonRows: [
      ['Fire Response (<mark>RACE + PASS</mark>)', 'Rescue clients in immediate danger FIRST', 'Move ambulatory patients first; close doors/windows (<mark>Contain</mark>)', 'Throwing water on electrical Class C fire or leaving doors propped'],
      ['Active <mark>Tonic-Clonic Seizure</mark>', 'Duration ≥ 5 min = Status Epilepticus (<mark>IV Lorazepam</mark>)', '<mark>Turn onto SIDE</mark>, pad rails, loosen collar, TIME seizure, suction ready', 'NEVER insert tongue blade/fingers in mouth or restrain flailing limbs'],
      ['Restraint Knot & Tie Point', 'Must permit instant single-pull emergency release', 'Tie <mark>quick-release slipknot</mark> ONLY to <mark>fixed non-moving bed frame</mark>', 'NEVER tie restraints to movable <mark>side rails</mark> (crushes limbs when lowered!)'],
      ['<mark>Poison / Hazmat Spill</mark> (MSDS)', 'Protect staff & unexposed rooms immediately', 'Isolate spill, check <mark>SDS/Safety Data Sheet</mark>, evacuate downwind', 'Pouring dry chemical acid water indiscriminately or sweeping dry powder']
    ],
    algorithm: [
      '1. Universal Fall Check Every Exit: Bed <mark>LOWEST locked position</mark> + ONLY <mark>2 upper rails up</mark> (4 rails = restraint!) + call light in reach + non-skid footwear + clutter-free pathway.',
      '2. Seizure Bedside Prep (All At-Risk Rooms): <mark>Oxygen + Suction setup tested</mark> + padded side rails + zero rectal temps/glass thermometers.',
      '3. Fire Extinguisher Operation (<mark>PASS</mark>): <mark>Pull pin → Aim at BASE of fire → Squeeze handle → Sweep side to side</mark>. Use Class A (wood/paper), Class B (grease/liquids), Class C (electrical fires).',
      '4. Radiation Therapy Safety (<mark>Internal Brachytherapy</mark>): <mark>Time (≤ 30 min/shift)</mark> + <mark>Distance (≥ 6 ft)</mark> + <mark>Lead Shielding</mark> + No pregnant staff/visitors &lt; 18 + keep long-handled forceps & lead container in room.'
    ],
    cueCallouts: [
      '4-Rails Trap: Raising all 4 side rails on an alert/confused adult is LEGALLY a <mark>restraint</mark> unless the client specifically requests rails for repositioning OR is sedated/post-op anesthesia recovery.',
      'Sudden Nocturnal Agitation First Check: Always verify <mark>pulse oximetry (hypoxia)</mark>, <mark>fingerstick glucose</mark>, and <mark>full bladder urinary retention</mark> BEFORE sedation or restraint calls!'
    ]
  },

  'med-admin-calc': {
    pathophysiology: [
      'Safe medication administration rests on <mark>6 Rights</mark> (Client, Med, Dose, Time, Route, Documentation) plus 4 clinical rights (Indication, Assessment/Hold Limits, Evaluation, Right to Refuse) verified across <mark>3 label checks</mark> and <mark>2 unique client identifiers</mark>.',
      '<strong>ISMP Error Rules</strong>: ALWAYS include a <mark>leading zero (0.5 mg, NEVER .5 mg)</mark>; NEVER write a <mark>trailing zero (5 mg, NEVER 5.0 mg)</mark> to eliminate 10× decimal overdose errors; trace all IV/enteral tubing lines from patient site to pump source before attaching.',
      '<strong>Enteral / Oral Form Rules</strong>: NEVER crush <mark>Enteric-Coated (EC)</mark>, <mark>Extended-Release (ER/XR/SR/XL)</mark>, or <mark>Sublingual (SL)</mark> formulations (dumping full 12–24 hr dose causes lethal shock/toxicity!).',
      '<strong>High-Alert Double-Check Drugs</strong>: IV Heparin, IV Insulin, Opioids (PCA), Chemotherapy, concentrated IV KCl/3% NaCl, and Pediatric weight-based (<mark>mg/kg</mark>) orders require independent 2-RN verification.'
    ],
    holdLimits: [
      { drug: 'Insulin IV / SubQ Mixing Rule', className: 'High-Alert Endocrine', holdLimit: 'Verify <mark>2-RN check</mark>; NEVER mix <mark>Glargine/Detemir</mark> with ANY other insulin in one syringe', rescue: 'Draw <mark>"Clear BEFORE Cloudy"</mark> (Regular/Lispro first, then NPH!)', cue: 'Give rapid Lispro/Aspart ONLY when food tray sits right in front of patient' },
      { drug: 'Pediatric mg/kg Safe Ceiling', className: 'Weight-Based Dosing', holdLimit: 'Hold & call pharmacy/MD STAT if calculated dose exceeds <mark>safe daily max mg/kg/day</mark>', rescue: 'Convert <mark>lb ÷ 2.2 = kg</mark> cleanly before multiplying', cue: 'Round final <mark>mL/hr</mark> infusion pump rates per standard rounding rules; round weight cleanly per facility' },
      { drug: 'Parenteral / Z-Track IM', className: 'Intramuscular Injection', holdLimit: 'Avoid deltoid for large volumes (&gt; 1–2 mL); pick <mark>VENTROGLUTEAL</mark> site in adults/toddlers & <mark>Vastus Lateralis</mark> in infants', rescue: 'Use <mark>Z-track technique</mark> (pull skin 1 in laterally, wait 10 sec post-push) for irritating iron dextran/haloperidol', cue: 'Never inject SubQ/IM opioids into edematous shock limbs; avoid buttock sciatic nerve' }
    ],
    comparisonTitle: 'Essential Nursing Dosage Calculation Formulas & Conversions',
    comparisonHeaders: ['Calculation Type', 'Exact Board Formula', 'Worked Clinical Benchmark', 'Common Exam Trap'],
    comparisonRows: [
      ['Tablets / Liquid Dose (<mark>D/H × V</mark>)', '<mark>(Desired ÷ Have) × Vehicle</mark>', 'Order 750 mg; on hand 500 mg/5 mL → (750÷500)×5 = <mark>7.5 mL</mark>', 'Mixing <mark>mcg vs mg</mark> without × 1,000 conversion first!'],
      ['Smart Pump <mark>IV mL/hr</mark>', '<mark>Total Volume (mL) ÷ Hours</mark>', 'Infuse 1,000 mL LR over 8 hr → 1,000÷8 = <mark>125 mL/hr</mark>', '30-minute mini-bag = <mark>Volume ÷ 0.5 hr</mark> (e.g., 50 mL/30m = 100 mL/hr)'],
      ['Gravity Drip <mark>gtt/min</mark>', '<mark>(Volume mL × Drop Factor gtt/mL) ÷ Time in MINUTES</mark>', '500 mL × 15 gtt/mL ÷ 240 min = 31.25 → <mark>31 gtt/min</mark>', 'Always round <mark>drops/min</mark> to the nearest WHOLE drop!'],
      ['Weight Titration (<mark>mcg/kg/min</mark>)', '<mark>(Dose mcg/kg/min × kg × 60 min) ÷ Conc (mcg/mL)</mark>', 'Dopamine 5 mcg/kg/m × 80 kg × 60 ÷ 1,600 mcg/mL = <mark>15 mL/hr</mark>', 'Multiply <mark>mg/mL bag × 1,000</mark> first to get mcg/mL concentration!']
    ],
    algorithm: [
      '1. Standard Conversions Memorized: <mark>1 kg = 2.2 lb</mark> | <mark>1 g = 1,000 mg = 1,000,000 mcg</mark> | <mark>1 L = 1,000 mL</mark> | <mark>1 tsp = 5 mL; 1 tbsp = 15 mL; 1 oz = 30 mL</mark>.',
      '2. Eye Drop / Ear Drop Rules: Drops NEVER touch eyeball/ear canal; <mark>press inner canthus (punctal occlusion)</mark> 1–2 min for timolol/systemic eye drops; <mark>Ear adult = UP & BACK</mark>; <mark>Ear child &lt; 3 yr = DOWN & BACK</mark>.',
      '3. Transdermal Patches: Wear gloves (avoid nurse absorption!), <mark>REMOVE old patch first</mark> before applying new site (date/time/initials on patch!), NEVER cut fentanyl matrix patches or apply heating pads over patch (<mark>fatal rapid dumping overdose!</mark>).',
      '4. Feeding Tube Meds: Flush <mark>15–30 mL water BEFORE, BETWEEN EACH MED, and AFTER</mark> (never mix all crushed pills in one muddy cup!); hold tube feeding 1–2 hr around phenytoin/levothyroxine/fluoroquinolones.'
    ],
    cueCallouts: [
      'Insulin Drawing Order: <mark>"Clear to Cloudy — RN"</mark> (Air into Cloudy NPH → Air into Clear Regular → Draw Clear Regular → Draw Cloudy NPH). Prevents contaminating fast-acting Regular vial with long protamine!',
      'Enteral Safety Check: Never crush <mark>metoprolol succinate XL, oxycodone ER, potassium K-Dur, or omeprazole delayed pellets</mark>!'
    ]
  },

  'oxygenation-airway': {
    pathophysiology: [
      'Ventilation moves air into alveoli (<mark>PaCO2 35–45 mmHg</mark>); Diffusion & Perfusion exchange O2 across alveolar-capillary beds (<mark>PaO2 80–100 mmHg</mark>; <mark>SpO2 95%–100%</mark>).',
      'Early Cerebral Hypoxia Cues = <mark>unexplained restlessness, anxiety, confusion, and tachycardia/tachypnea</mark> BEFORE late cyanosis or bradycardia ever appears!',
      'Chronic CO2 retainers (advanced COPD) rely partly on <mark>hypoxic chemoreceptor drive</mark>—flooding with uncontrolled 10 L/min O2 spikes PaO2 dangerously causing hypercapnic CO2 narcosis; target <mark>SpO2 88%–92%</mark>.',
      'Incentive Spirometry (<mark>slow deep INHALATION</mark> — NOT blowing out!) splints alveoli open post-op to prevent hypostatic atelectasis and pneumonia.'
    ],
    holdLimits: [
      { drug: 'High-Flow Nasal O2 in Chronic COPD', className: 'Oxygen Therapy', holdLimit: 'Do NOT push SpO2 unnecessarily to 100% if chronic COPD retainer; target <mark>88%–92%</mark>', rescue: 'Switch to precise <mark>24%–28% Venturi mask</mark> if RR slows & drowsiness deepens', cue: 'Never withhold needed O2 during genuine acute desaturation (&lt; 88%)!' },
      { drug: 'Simple Face Mask', className: 'Low-Flow O2 Device', holdLimit: 'NEVER run simple mask <mark>&lt; 5–6 L/min</mark> (patient rebreathes exhaled CO2 inside dead space!)', rescue: 'Switch to nasal cannula if requiring ≤ 4 L/min', cue: 'Delivers ~35%–50% FiO2 at 6–10 L/min cleanly' },
      { drug: 'Non-Rebreather Mask (NRB)', className: 'High-Concentration O2', holdLimit: 'NEVER run NRB without <mark>reservoir bag ≥ 2/3 inflated</mark> throughout inspiration', rescue: 'Set wall flow <mark>10–15 L/min</mark> (delivers ~60%–95% FiO2)', cue: 'Inspect one-way valve flaps so room air stays sealed out' }
    ],
    comparisonTitle: 'Oxygen Delivery, Suctioning & Airway Clearance Blueprint',
    comparisonHeaders: ['Device / Skill', 'Exact Flow & FiO2 Range', 'Primary Clinical Indication', 'Critical Safety / Technique Rule'],
    comparisonRows: [
      ['Nasal Cannula', '1–6 L/min (<mark>24%–44% FiO2</mark>)', 'Mild-moderate hypoxia, stable COPD (1–2 L)', 'Add humidification ≥ 4 L/min; pad behind ears'],
      ['<mark>Venturi Mask</mark>', 'Color-coded jets (<mark>24%–50% exact FiO2</mark>)', 'Chronic hypercapnic <mark>COPD exacerbation</mark>', '<mark>Most accurate fixed FiO2</mark>; keep air ports uncovered'],
      ['<mark>Non-Rebreather</mark>', '10–15 L/min (<mark>60%–95% FiO2</mark>)', 'Trauma, severe hypoxia, <mark>CO poisoning (100%)</mark>', 'Pre-fill reservoir bag before placing on face'],
      ['Endotracheal / Trach <mark>Suctioning</mark>', 'Wall vacuum <mark>80–120 mmHg</mark> adult', 'Coarse rhonchi, visible mucus, high vent peak pressure', '<mark>100% Pre-O2</mark>; ZERO suction advancing; <mark>≤ 10–15 sec</mark> on exit']
    ],
    algorithm: [
      '1. Sudden Hypoxia (<mark>SpO2 &lt; 90%</mark>) → First physically raise <mark>HOB to High-Fowler 90°</mark>, check pulse oximeter placement, inspect airway patency, then apply/titrate O2.',
      '2. Perform <mark>Incentive Spirometry</mark> correctly: Sit upright, exhale completely outside mouthpiece, wrap lips tight around mouthpiece, <mark>INHALE SLOWLY & DEEPLY</mark>, hold breath <mark>3–5 seconds</mark>, cough/huff post-op (10× every hour awake!).',
      '3. Oral/Oropharyngeal Suctioning (Yankauer) vs Nasotracheal: Use <mark>clean technique</mark> orally; <mark>STERILE technique</mark> for deep tracheobronchial suctioning (<mark>≤ 10–15 sec/pass</mark>; stop immediately if HR drops bradycardic or SpO2 crashes!).',
      '4. Chest Physiotherapy / Postural Drainage: Schedule <mark>BEFORE meals (or ≥ 1.5–2 hr after)</mark> to avoid vomiting/aspiration, preceded 20 min earlier by bronchodilator.'
    ],
    cueCallouts: [
      'Incentive Spirometry Myth: Patients often try BLOWING OUT into the spirometer—teach them to <mark>SUCK IN SLOWLY LIKE A MILKSHAKE</mark> so the floating piston rises smoothly.',
      'O2 Toxicity Guard: Never ignore skin breakdown on nostrils/ears, and use water-based lubricant (NOT petroleum Vaseline!) on dry lips around oxygen.'
    ]
  },

  'elimination': {
    pathophysiology: [
      'Urinary output normally reaches <mark>≥ 30 mL/hr</mark> (0.5 mL/kg/hr); sudden drops signal prerenal hypoperfusion/shock or blocked postrenal catheter obstruction requiring immediate bladder scanning.',
      '<strong>Normal Bowel Elimination & Ostomy Stool Consistency</strong> follows GI water absorption cleanly: <mark>Ileostomy</mark> drains continuous <mark>liquid-to-paste</mark> enzyme-rich stool (HIGH dehydration/K+/Na+ loss + rapid skin burns!); <mark>Ascending/Transverse Colostomy</mark> = mushy/semi-formed; <mark>Descending/Sigmoid Colostomy</mark> = solid formed stool.',
      '<strong>Urinary Retention vs. UTI</strong>: Retention triggers suprapubic dullness, <mark>bladder scan &gt; 300–400 mL</mark>, overflow dribbling, and acute elder delirium; Catheter-Associated UTI (CAUTI) escalates steeply past <mark>day 2–4</mark> of unnecessary Foley insertion.'
    ],
    holdLimits: [
      { drug: 'Indwelling Foley Catheter Care', className: 'CAUTI Prevention Law', holdLimit: 'Do NOT place solely for incontinence; remove daily ASAP; never drain <mark>&gt; 750–1,000 mL</mark> overly fast if policy clamps slow in chronic bladder spasms', rescue: 'Use external condom/purewick or bladder scan ≥ 300–400 mL straight-cath first', cue: 'Collect sterile UA specimen from <mark>port sampling valve</mark>—NEVER from collection bag!' },
      { drug: 'Sodium Phosphate (Fleet) Enema', className: 'Hyperosmolar Laxative', holdLimit: 'CONTRAINDICATED in <mark>CKD/Renal failure, Heart Failure, Suspected Bowel Obstruction/Appendicitis, Neutropenia/Thrombocytopenia</mark>', rescue: 'Switch to gentle isotonic saline or polyethylene glycol / docusate', cue: 'Risk of fatal <mark>hyperphosphatemia & hypocalcemic tetany</mark> in renal disease' },
      { drug: 'Clostridioides difficile (C. diff) Protocol', className: 'Enteric Spore Infection', holdLimit: 'Hold antimotility drugs (<mark>loperamide/diphenoxylate</mark>!) which trap C. diff toxin → <mark>Toxic Megacolon</mark>', rescue: 'Oral <mark>Vancomycin</mark> or <mark>Fidaxomicin</mark> + IV fluids', cue: 'MANDATORY <mark>Contact Isolation + SOAP &amp; WATER Handwashing</mark> (alcohol gel FAILS!)' }
    ],
    comparisonTitle: 'Ostomy Location, Stool Assessment & Stoma Health Matrix',
    comparisonHeaders: ['Stoma / Condition', 'Normal Expected Finding', 'Abnormal Emergency Alert', 'Targeted Nursing Care'],
    comparisonRows: [
      ['Healthy Stoma Mucosa', '<mark>Moist, shiny beefy pink-red</mark> (slight bleed on gentle rub normal)', '<mark>Pale gray, purple, dark dusky, or black necrotic</mark>', 'Measure pouch wafer cut only <mark>1/8 in (2–3 mm) larger</mark> than stoma; call surgeon for duskiness!'],
      ['<mark>Ileostomy</mark> (Small Bowel)', 'Continuous liquid green-brown enzyme stool', '<mark>High output &gt; 1.5–2 L/day</mark> + dry skin/low K+ OR zero stool &gt; 4–6h', 'NEVER give laxatives or routine enemas to ileostomy; monitor hydration/skin barrier'],
      ['<mark>Sigmoid Colostomy</mark>', 'Formed solid brown stool once/day', 'Hard impaction, nausea, swelling, absent output', 'Cut wafer snugly, limit gas/odor foods (cabbage/beans/eggs/soda), chew well'],
      ['Acute <mark>Fecal Impaction</mark>', 'Hard stool blocking rectum with <mark>watery seepage</mark> oozing around', 'Brisk <mark>vagal bradycardia / syncope</mark> during digital check', 'Stop disimpaction immediately if HR drops bradycardic or bleeding occurs!']
    ],
    algorithm: [
      '1. Enema Safe Administration: Position <mark>LEFT LATERAL SIMS</mark> (follows sigmoid colon anatomy!), warm fluid slightly (~100–105°F), insert lubricated tip <mark>3–4 inches</mark> toward umbilicus, hang bag max <mark>12–18 inches above anus</mark> (lower bag if cramping!).',
      '2. Ostomy Wafer Care: Clean gently with warm water only (no alcohol/oily soaps that stop seal sticking!), empty pouch when <mark>1/3 to 1/2 full</mark> so weight doesn’t pull flange off skin; <mark>avoid enteric-coated/SR meds</mark> in ileostomies (pass unabsorbed straight into bag!).',
      '3. Sterile Foley Placement Check (Female vs Male): If female catheter accidentally enters vagina → <mark>LEAVE IT INSIDE AS VISUAL MARKER</mark> while grabbing a brand-new sterile catheter to enter urethra cleanly!',
      '4. Suspected UTI Post-Void Residual: Perform bedside <mark>Bladder Scan</mark> immediately after patient tries voiding cleanly before inserting unnecessary indwelling tubing.'
    ],
    cueCallouts: [
      'Ostomy Med Trap: Never give <mark>laxatives, suppositories, or extended-release capsules</mark> casually to an ileostomy client (<mark>watery shock + intact undigested pills</mark>!).',
      'Impaction Clue: Paradoxical <mark>continuous liquid fecal oozing</mark> in a constipated immobile elder is classic <mark>overflow around a hard fecal impaction</mark>—NEVER treat with anti-diarrheal Imodium!'
    ]
  },

  'foundations-final': {
    pathophysiology: [
      'Comprehensive Foundations synthesizes NCJMM <mark>ABC prioritization</mark>, safe <mark>delegation boundaries (RN vs. LPN vs. UAP)</mark>, transmission precautions, fluid/electrolyte ECG threats, and core medication safety holds.',
      'Acute deterioration (<mark>new hypoxia/stridor, post-op hemorrhage BP 80/48, acute sudden delirium SpO2 87%, anaphylaxis/chest pain</mark>) ALWAYS takes absolute #1 priority ahead of chronic baseline conditions, discharge teaching, or pain ratings without ABC threat.',
      '<strong>Ethical & Legal Safeguards</strong>: <mark>Informed Consent</mark> requires surgeon explanation + competent unsedated adult signature; <mark>HIPAA</mark> limits EHR viewing strictly to assigned direct care; <mark>Incident Reports</mark> stay out of medical charts.'
    ],
    holdLimits: [
      { drug: 'Potassium Chloride (KCl) IV', className: 'Lethal If Pushed', holdLimit: 'Hold if <mark>UOP &lt; 30 mL/hr</mark> or <mark>K+ &gt; 5.0 mEq/L</mark>', rescue: 'Never push IV; infuse ≤ 10 mEq/hr peripheral via pump', cue: 'Hyperkalemia (>5.5/peaked T) → <mark>IV Calcium Gluconate STAT</mark>' },
      { drug: 'Warfarin / Heparin Safety', className: 'High-Alert Anticoagulants', holdLimit: 'Warfarin INR goal <mark>2.0–3.0</mark> (hold &gt; 3.5/bleed); Heparin aPTT <mark>1.5–2.5× control</mark>', rescue: '<mark>Vitamin K/PCC</mark> for Warfarin; <mark>Protamine Sulfate</mark> for Heparin', cue: 'Report ≥ 50% platelet plunge (<mark>HIT</mark>) or tarry melena immediately' },
      { drug: 'Insulin / Opioid Holds', className: 'Metabolic / CNS Holds', holdLimit: 'Hold opioids if <mark>RR &lt; 12</mark>; verify K+ ≥ 3.3 before IV Regular insulin in DKA', rescue: '<mark>Naloxone</mark> (short ~30–90m half-life!); 15g fast carb if alert BG &lt; 70', cue: 'Always assess pain/RR pre-opioid and recheck 30 min IV / 60 min PO' }
    ],
    comparisonTitle: 'Cumulative Foundations Delegation, Isolation & Safety Grid',
    comparisonHeaders: ['Domain', 'RN Exclusive / Strict Rule', 'LPN / LVN Scope', 'UAP / Unlicensed Scope'],
    comparisonRows: [
      ['<mark>Scope of Practice</mark>', 'EAT (<mark>Evaluate, Assess initial/unstable, Teach</mark>), IV push/blood', 'Stable chronic meds (PO/IM/SQ), sterile dressings, trach suction, reinforce', 'ADLs, routine vitals on stable clients, I&O, ambulation, non-dysphagic feed'],
      ['<mark>Isolation Quick Sort</mark>', 'Airborne (<mark>MTV: Measles/TB/Varicella</mark> → N95)', 'Droplet (Flu, Pertussis, Meningitis → Mask)', 'Contact + <mark>Soap/Water (C. diff)</mark> vs gel (MRSA)'],
      ['<mark>ABG ROME Ladder</mark>', 'pH 7.35–7.45 | CO2 35–45 | HCO3- 22–26', 'Resp Acid/Alk moves <mark>Opposite</mark> pH', 'Met Acid/Alk moves <mark>Equal</mark> with pH'],
      ['<mark>Line & Device Safety</mark>', 'NG initial check = <mark>X-Ray</mark>; CVC out = <mark>Valsalva + Flat</mark>', 'Chest tube continuous water-seal bubbling = <mark>Air Leak</mark>', 'Foley bag ALWAYS <mark>below bladder off floor</mark>']
    ],
    algorithm: [
      '1. Four-Client Triage Step: Eliminate stable/chronic/expected options first; choose the patient with active <mark>Airway &gt; Breathing &gt; Circulation &gt; Acute Neuro/Safety threat</mark>.',
      '2. Medication Error Response: <mark>Assess victim FIRST → Call MD → Monitor VS → Document purely objective facts in EHR (ZERO mention of "incident report") → File internal variance report</mark>.',
      '3. Legal AMA Exit: Competent adult may leave → MD explains medical risks, RN pulls IV lines calmly, offers discharge info without holding belongings/locking doors.',
      '4. Pre-Op Verification: Verify <mark>NPO 6–8 hr solids</mark>, unsedated signed consent, K+/INR/pregnancy cleared, metal/dentures out, allergy check.'
    ],
    cueCallouts: [
      'Top Predictor Trap: When choosing between "Assess patient’s lungs/SpO2" vs "Call healthcare provider," if immediate assessment cues aren’t gathered yet, <mark>ASSESS FIRST</mark>; if cues clearly show airway closure or emergency already confirmed, <mark>TAKE ACTION STAT</mark>!',
      'Delegation Catch: UAPs NEVER inspect fresh surgical wounds, check initial stroke dysphagia swallows, or take first vitals on newly post-op unstable patients.'
    ]
  }
};
