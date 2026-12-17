// Clinical Knowledge Bank for Blended Unit Master Study Guides
// Zero AI disclaimers or filler. Pure clinical pathophysiology, hold limits, comparison matrices, and priority algorithms.

export const DOMAIN_GUIDES = {
  'nursing-process': {
    pathophysiology: [
      'The NCSBN Clinical Judgment Measurement Model (NCJMM) operationalizes ADPIE across six cognitive steps: <mark>Recognize Cues</mark>, <mark>Analyze Cues</mark>, <mark>Prioritize Hypotheses</mark>, <mark>Generate Solutions</mark>, <mark>Take Action</mark>, and <mark>Evaluate Outcomes</mark>.',
      'Subjective cues (patient-reported dyspnea, crushing chest pain 8/10) must be immediately paired with objective cues (<mark>SpO2 87% on room air</mark>, <mark>BP 84/52 mmHg</mark>, <mark>RR 28/min</mark>) before selecting an intervention.',
      'Assessment always precedes intervention unless an immediate life-threatening <mark>Airway/Breathing/Circulation (ABC)</mark> failure is already confirmed by visible cues (e.g., active cyanosis, apnea, pulselessness).'
    ],
    holdLimits: [
      { drug: 'Furosemide (Loop Diuretic)', className: 'Diuretic', holdLimit: 'Hold if <mark>K+ &lt; 3.5 mEq/L</mark> or <mark>SBP &lt; 90 mmHg</mark>', rescue: 'IV Potassium replacement per protocol', cue: 'Monitor daily weight & I&O; report <mark>UOP &lt; 30 mL/hr</mark>' },
      { drug: 'Metoprolol (Beta-1 Blocker)', className: 'Antihypertensive', holdLimit: 'Hold if <mark>HR &lt; 60 bpm</mark> or <mark>SBP &lt; 100 mmHg</mark>', rescue: 'Atropine for symptomatic bradycardia', cue: 'Assess apical pulse for <mark>full 60 seconds</mark> pre-dose' },
      { drug: 'Morphine Sulfate (Opioid)', className: 'Opioid Analgesic', holdLimit: 'Hold if <mark>RR &lt; 12/min</mark> or excessive sedation', rescue: '<mark>Naloxone (Narcan)</mark> 0.4 mg IV push', cue: 'Assess pain AND respiratory rate before administration' }
    ],
    comparisonTitle: 'Priority Framework Matrix: Acute vs. Stable Cue Sorting',
    comparisonHeaders: ['Framework', 'First-to-See Trigger', 'Delayed/Delegate Candidate', 'Exam Trap to Avoid'],
    comparisonRows: [
      ['ABCs (Airway/Breathing/Circulation)', '<mark>Stridor</mark>, <mark>SpO2 &lt; 90%</mark>, new-onset chest pain', 'Chronic productive cough in stable COPD', 'Assessing pain before clearing an obstructed airway'],
      ['Acute vs. Chronic', '<mark>Sudden confusion</mark> in post-op day 1 client', 'Baseline dementia disorientation at bedtime', 'Treating expected baseline findings as acute instability'],
      ['Unstable vs. Expected', '<mark>BP 82/48 mmHg</mark>, <mark>HR 128 bpm</mark> post-op', 'Low-grade temp <mark>37.8°C (100.0°F)</mark> 12h post-op', 'Delegating initial admission assessment to an LPN/UAP']
    ],
    algorithm: [
      '1. Scan vital signs and lab values for immediate physiological threats (<mark>SpO2 &lt; 90%</mark>, <mark>RR &lt; 10 or &gt; 28</mark>, <mark>SBP &lt; 90 mmHg</mark>, <mark>K+ &lt; 3.0 or &gt; 5.5 mEq/L</mark>).',
      '2. Verify whether the stem already provides sufficient assessment data; if yes, <mark>Take Action immediately</mark> rather than choosing "continue to monitor."',
      '3. Apply least-invasive-first only when the airway is patent; use positioning (High-Fowler) and O2 titration before waiting on provider callbacks.',
      '4. Never delegate <mark>EAT</mark> (Evaluate, Assess initial/unstable, Teach) to UAP or LPN.'
    ],
    cueCallouts: [
      'Critical Cue Rule: If a question states the patient is restless with <mark>SpO2 88%</mark>, restlessness is an early cerebral cue of <mark>hypoxia</mark> — apply O2 and raise HOB first, never administer sedatives.',
      'Documentation Trap: Never chart subjective opinions ("patient seems angry"); record verbatim quotes and measurable vitals.'
    ]
  },

  'asepsis-infection': {
    pathophysiology: [
      'Breaking the chain of infection requires matching transmission mode to barrier precautions: <mark>Airborne</mark> (droplet nuclei &lt; 5 microns: TB, Measles, Varicella), <mark>Droplet</mark> (&gt; 5 microns within 3–6 ft: Influenza, Pertussis, Meningococcal meningitis, Rubella), and <mark>Contact</mark> (MRSA, VRE, C. difficile, RSV).',
      'Central line-associated bloodstream infections (CLABSI) and catheter-associated UTIs (CAUTI) spike when aseptic hubs are not scrubbed for <mark>15 seconds</mark> or Foley bags are raised above bladder level.',
      'Neutropenic patients (<mark>ANC &lt; 500/mm³</mark>) lack inflammatory response; a single temperature of <mark>38.0°C (100.4°F)</mark> constitutes an oncologic sepsis emergency.'
    ],
    holdLimits: [
      { drug: 'Vancomycin IV', className: 'Glycopeptide', holdLimit: 'Hold & verify if <mark>trough &gt; 20 mcg/mL</mark> or <mark>Cr rises &gt; 0.3 mg/dL</mark>', rescue: 'Slow infusion over <mark>≥ 60–90 min</mark> for Red Man Syndrome', cue: 'Draw trough <mark>30 min before</mark> the 4th dose' },
      { drug: 'Gentamicin (Aminoglycoside)', className: 'Aminoglycoside', holdLimit: 'Hold if <mark>tinnitus/vertigo</mark> or <mark>oliguria &lt; 30 mL/hr</mark>', rescue: 'Nephrology/dose adjustment', cue: 'Monitor <mark>BUN/Creatinine</mark> & peak/trough levels' },
      { drug: 'Metronidazole / Oral Vancomycin', className: 'C. diff Therapy', holdLimit: 'Hold Metronidazole if severe neurotoxicity; avoid alcohol', rescue: 'Supportive hydration', cue: '<mark>Soap and water handwashing</mark> mandatory for C. diff spores' }
    ],
    comparisonTitle: 'Isolation Precautions & PPE Sequence Comparison',
    comparisonHeaders: ['Precaution Tier', 'Prototypical Pathogens', 'Room & Mask Requirement', 'Critical Donning/Doffing Rule'],
    comparisonRows: [
      ['Airborne', '<mark>Tuberculosis</mark>, Measles (Rubeola), Varicella, Disseminated Zoster', 'Negative-pressure <mark>AIIR</mark> (≥12 ACH), <mark>N95 respirator</mark>', 'Remove N95 <mark>outside</mark> the closed door'],
      ['Droplet', '<mark>Meningococcal meningitis</mark>, Pertussis, Influenza, Diphtheria', 'Private room or cohort; <mark>Surgical mask</mark> within 3–6 ft', 'Mask client during transport'],
      ['Contact / Enteric', '<mark>C. difficile</mark>, MRSA, VRE, RSV, Scabies', 'Gown + Gloves; dedicated stethoscope/BP cuff', '<mark>Soap & water</mark> required for C. diff (alcohol gel fails)']
    ],
    algorithm: [
      '1. Donning Order (Clean → Protected): <mark>Hand Hygiene → Gown → Mask/N95 → Goggles/Face Shield → Gloves</mark>.',
      '2. Doffing Order (Dirtiest → Cleanest): <mark>Gloves → Goggles/Face Shield → Gown → Mask/N95 (outside room if Airborne) → Hand Hygiene</mark>.',
      '3. Sterile Field Breach Rules: Moisture strike-through, turning back on field, reaching across field, or dropping below waist level = <mark>Contaminated — discard and restart</mark>.',
      '4. For neutropenic precautions: <mark>No fresh flowers/potted plants</mark>, no raw fruits/vegetables, private room with positive-pressure HEPA filtration.'
    ],
    cueCallouts: [
      'PPE Exam Trap: Gloves are always <mark>last on, first off</mark>; gown + gloves come off inside the patient room, while N95 comes off outside the door.',
      'Sterile Perimeter Rule: The outer <mark>1-inch (2.5 cm) border</mark> of any sterile drape is considered non-sterile.'
    ]
  },

  'fluid-electrolytes': {
    pathophysiology: [
      'Potassium (<mark>3.5–5.0 mEq/L</mark>) governs myocardial repolarization: <mark>Hyperkalemia (&gt; 5.0)</mark> produces peaked T waves, widened QRS, and lethal V-Fib; <mark>Hypokalemia (&lt; 3.5)</mark> produces flattened T waves, U waves, ileus, and potentiates <mark>digoxin toxicity</mark>.',
      'Sodium (<mark>135–145 mEq/L</mark>) controls CNS cell volume: rapid <mark>hyponatremia (&lt; 120 mEq/L)</mark> causes cerebral edema, seizures, and coma; rapid overcorrection risks osmotic demyelination syndrome (limit rise to <mark>≤ 8–10 mEq/L per 24 hr</mark>).',
      'ABG Interpretation via ROME: <mark>pH 7.35–7.45</mark>, <mark>PaCO2 35–45 mmHg</mark> (Respiratory Opposite), <mark>HCO3- 22–26 mEq/L</mark> (Metabolic Equal).'
    ],
    holdLimits: [
      { drug: 'Potassium Chloride (KCl) IV', className: 'Electrolyte', holdLimit: 'Hold if <mark>UOP &lt; 30 mL/hr</mark> or <mark>K+ &gt; 5.0 mEq/L</mark>', rescue: 'Never give IV push/bolus (lethal arrest)', cue: 'Max peripheral rate <mark>10 mEq/hr</mark>; dilute & use infusion pump' },
      { drug: 'Regular Insulin + D50W (Hyperkalemia)', className: 'Potassium Shift', holdLimit: 'Hold if <mark>glucose &lt; 70 mg/dL</mark> without dextrose', rescue: 'IV <mark>Calcium Gluconate 10%</mark> first to stabilize myocardium', cue: 'Calcium protects heart; Insulin/Albuterol shifts K+; Kayexalate/Lokelma excretes K+' },
      { drug: '3% Hypertonic Saline', className: 'Hypertonic Fluid', holdLimit: 'Hold if <mark>Na+ rises &gt; 8–10 mEq/L/24h</mark> or pulmonary edema', rescue: 'Loop diuretic + D5W if overcorrected', cue: 'Monitor neuro status hourly in ICU via central line' }
    ],
    comparisonTitle: 'Critical Electrolyte & ABG Reference Matrix',
    comparisonHeaders: ['Imbalance', 'Normal Range', 'Hallmark Bedside / ECG Cue', 'First-Line Nursing Action'],
    comparisonRows: [
      ['Hyperkalemia', '3.5–5.0 mEq/L', '<mark>Peaked T waves</mark>, widened QRS, muscle weakness', 'Place on cardiac monitor; give <mark>IV Calcium Gluconate</mark>'],
      ['Hypocalcemia', '8.5–10.5 mg/dL', '<mark>Chvostek & Trousseau signs</mark>, laryngeal stridor', 'Check airway/stridor; keep <mark>IV Calcium Gluconate</mark> at bedside'],
      ['Hypermagnesemia', '1.3–2.1 mEq/L', '<mark>Absent DTRs</mark>, <mark>RR &lt; 12/min</mark>, flushing, hypotension', 'Stop MgSO4 infusion; administer <mark>Calcium Gluconate</mark>'],
      ['Metabolic Acidosis (DKA)', 'pH &lt; 7.35, HCO3 &lt; 22', '<mark>Kussmaul respirations</mark>, fruity breath, anion gap &gt; 12', '0.9% NS fluid resuscitation followed by Regular Insulin IV']
    ],
    algorithm: [
      '1. Check <mark>ECG & airway</mark> first in K+ (&gt;5.5) and Ca2+ (&lt;8.0 stridor) abnormalities.',
      '2. Verify <mark>urine output ≥ 30 mL/hr</mark> before infusing any potassium-containing IV fluid.',
      '3. Assess ABG in 3 steps: (a) pH Acidotic/Alkalotic, (b) PaCO2 vs HCO3 match, (c) Fully/Partially/Uncompensated (normal pH = fully compensated).'
    ],
    cueCallouts: [
      'IV Fluid Trap: <mark>0.9% NS</mark> is isotonic; <mark>Lactated Ringer (LR)</mark> contains K+ and is contraindicated in hyperkalemia or severe liver failure.',
      'Magnesium–Calcium Link: Hypomagnesemia prevents potassium and calcium correction until <mark>Mg2+</mark> is replaced first.'
    ]
  },

  'respiratory': {
    pathophysiology: [
      'COPD causes chronic air trapping and CO2 retention; excessive O2 can abolish hypoxic drive and cause CO2 narcosis — target <mark>SpO2 88%–92%</mark> via low-flow nasal cannula (1–2 L/min) or <mark>24%–28% Venturi mask</mark>.',
      'Pulmonary Embolism (PE) acutely increases pulmonary vascular resistance, triggering <mark>sudden dyspnea</mark>, <mark>pleuritic chest pain</mark>, <mark>tachycardia</mark>, and <mark>impending doom</mark>.',
      'Tension Pneumothorax shifts the mediastinum to the unaffected side, collapsing the vena cava (<mark>absent breath sounds</mark>, <mark>tracheal deviation</mark>, <mark>JVD</mark>, <mark>hypotension</mark>).'
    ],
    holdLimits: [
      { drug: 'Albuterol (SABA)', className: 'Bronchodilator', holdLimit: 'Caution if <mark>HR &gt; 130 bpm</mark> or severe dysrhythmia', rescue: 'Monitor K+ (shifts K+ intracellularly)', cue: 'Administer <mark>BEFORE</mark> inhaled corticosteroids (wait 5 min)' },
      { drug: 'Enoxaparin / Heparin (PE/DVT)', className: 'Anticoagulant', holdLimit: 'Hold if <mark>platelets &lt; 100,000</mark> (HIT) or active bleed', rescue: '<mark>Protamine Sulfate</mark>', cue: 'Monitor <mark>aPTT (60–80 sec)</mark> for unfractionated heparin' },
      { drug: 'Theophylline', className: 'Methylxanthine', holdLimit: 'Hold if serum level <mark>&gt; 20 mcg/mL</mark> or seizures/tachycardia', rescue: 'Activated charcoal / beta-blocker', cue: 'Narrow therapeutic index: <mark>10–20 mcg/mL</mark>' }
    ],
    comparisonTitle: 'Chest Tube & Acute Respiratory Differentiation Matrix',
    comparisonHeaders: ['Condition / Chamber', 'Expected Finding', 'Abnormal Emergency Cue', 'Immediate Priority Action'],
    comparisonRows: [
      ['Water-Seal Chamber', '<mark>Tidaling</mark> (rises on inspiration, falls on expiration)', '<mark>Continuous vigorous bubbling</mark> (air leak)', 'Clamp briefly near dressing to locate leak; never clamp long-term'],
      ['Chest Tube Dislodgement', 'Sterile occlusive dressing intact', 'Tube pulled completely out of chest wall', 'Apply <mark>3-sided sterile occlusive dressing</mark>; notify provider'],
      ['Status Asthmaticus', 'Audible expiratory wheezing', '<mark>Silent chest</mark> (no air movement)', 'Prepare for <mark>emergent intubation</mark>; give IV steroids + SABA'],
      ['COPD vs. PE', 'COPD: barrel chest, SpO2 88–92%', 'PE: <mark>sudden SpO2 drop</mark>, hemoptysis, HR 126', 'High-Fowler position, high-flow O2, prepare <mark>heparin</mark>']
    ],
    algorithm: [
      '1. Sudden hypoxia or respiratory distress → <mark>Raise HOB to High-Fowler (90°)</mark> and assess airway/breath sounds immediately.',
      '2. Apply oxygen (<mark>88%–92% for COPD</mark>; <mark>≥ 94% for PE/pneumonia/asthma</mark>).',
      '3. If chest tube disconnects from tubing → submerge distal tube end <mark>2 cm into sterile water</mark> immediately.'
    ],
    cueCallouts: [
      'Silent Chest Trap: Disappearance of wheezing in an acute asthma patient with rising agitation is NOT improvement — it signals <mark>complete airway obstruction</mark>.',
      'Pulmonary TB Isolation: Confirm <mark>3 negative morning sputum AFB smears</mark> before discontinuing Airborne Precautions.'
    ]
  },

  'cardiovascular': {
    pathophysiology: [
      'Left-Sided Heart Failure causes pulmonary venous congestion (<mark>crackles</mark>, <mark>pink frothy sputum</mark>, <mark>orthopnea</mark>, <mark>S3 gallop</mark>); Right-Sided Heart Failure causes systemic venous backup (<mark>JVD</mark>, <mark>hepatomegaly</mark>, <mark>dependent pitting edema</mark>, <mark>ascites</mark>).',
      'Acute Coronary Syndrome (STEMI) requires immediate myocardial reperfusion (<mark>PCI within 90 minutes</mark> door-to-balloon) alongside <mark>Aspirin 162–325 mg chewed</mark>, <mark>Nitroglycerin</mark>, <mark>Oxygen (only if SpO2 &lt; 90%)</mark>, and <mark>Morphine</mark> for refractory pain.',
      'PAD (Arterial) presents with <mark>intermittent claudication</mark>, <mark>cool/pale hairless legs</mark>, and <mark>dangling legs for relief</mark>; PVD (Venous) presents with <mark>warm/brownish stasis dermatitis</mark>, <mark>edema</mark>, and <mark>elevation for relief</mark>.'
    ],
    holdLimits: [
      { drug: 'Digoxin', className: 'Cardiac Glycoside', holdLimit: 'Hold if <mark>apical HR &lt; 60 bpm</mark> or level <mark>&gt; 2.0 ng/mL</mark>', rescue: '<mark>Digibind (Digoxin Immune Fab)</mark>', cue: 'Visual halos (yellow-green) + hypokalemia (<mark>K+ &lt; 3.5</mark>) trigger toxicity' },
      { drug: 'Nitroglycerin (SL/IV)', className: 'Vasodilator', holdLimit: 'Hold if <mark>SBP &lt; 90 mmHg</mark> or <mark>PDE-5 inhibitor (Sildenafil)</mark> within 24–48h', rescue: 'IV fluids & supine leg elevation', cue: 'Give 1 tablet q5min × 3 max; call 911 if pain persists after 1st dose' },
      { drug: 'Warfarin (Coumadin)', className: 'Vitamin K Antagonist', holdLimit: 'Hold if <mark>INR &gt; 3.0–3.5</mark> (or &gt; 4.0) / active bleeding', rescue: '<mark>Vitamin K (Phytonadione)</mark> / FFP', cue: 'Therapeutic <mark>INR 2.0–3.0</mark> (2.5–3.5 mechanical valve)' }
    ],
    comparisonTitle: 'PAD vs. PVD & Left vs. Right Heart Failure Matrix',
    comparisonHeaders: ['Condition', 'Perfusion / Congestion Cues', 'Positioning Rule', 'Priority Diagnostic / Intervention'],
    comparisonRows: [
      ['Left-Sided HF', '<mark>Crackles</mark>, <mark>pink frothy sputum</mark>, dyspnea, BNP &gt; 100', 'High-Fowler with legs dependent', 'IV <mark>Furosemide</mark>, O2, morphine/nitroglycerin'],
      ['Right-Sided HF', '<mark>JVD</mark>, <mark>peripheral edema</mark>, weight gain &gt; 2 lb/24h', 'Semi-Fowler; elevate edematous legs', 'Daily weights, <mark>2 g Na+ restriction</mark>, diuretics'],
      ['PAD (Arterial)', 'Cool, pale, <mark>absent pedal pulses</mark>, sharp toe ulcers', '<mark>Dangle legs down</mark> (NEVER elevate above heart)', 'Doppler ABI; avoid compression stockings'],
      ['PVD (Venous)', 'Warm, edematous, <mark>brownish hemosiderin ankles</mark>', '<mark>Elevate legs above heart</mark>', 'Compression stockings, avoid prolonged standing']
    ],
    algorithm: [
      '1. Acute Chest Pain → Obtain <mark>12-lead ECG within 10 minutes</mark>, chew <mark>Aspirin 325 mg</mark>, check BP before Nitroglycerin.',
      '2. Acute Pulmonary Edema → <mark>Sit upright (High-Fowler)</mark>, apply O2, administer <mark>IV Furosemide</mark> slow push.',
      '3. Hypertensive Crisis (<mark>BP &gt; 180/120</mark> with target organ damage) → Titrate IV nicardipine/labetalol; lower MAP by <mark>≤ 25% in first hour</mark> to avoid cerebral ischemia.'
    ],
    cueCallouts: [
      'Weight Gain Alarm: In heart failure, a weight gain of <mark>≥ 2 lb (0.9 kg) in 24 hours</mark> or <mark>5 lb in 1 week</mark> indicates fluid overload requiring provider notification.',
      'ACE Inhibitor Alert: Dry hacking cough (bradykinin) or <mark>angioedema (lip/tongue swelling)</mark> requires immediate discontinuation and airway assessment.'
    ]
  },

  'endocrine': {
    pathophysiology: [
      'DKA (Type 1 DM) presents with <mark>BG 250–600 mg/dL</mark>, <mark>pH &lt; 7.30</mark>, <mark>serum ketones</mark>, and <mark>Kussmaul respirations</mark>; HHS (Type 2 DM) presents with <mark>BG &gt; 600 mg/dL</mark>, <mark>serum osmolality &gt; 320 mOsm/kg</mark>, severe dehydration, and <mark>NO ketosis/acidosis</mark>.',
      'Thyroid Storm triggers extreme hypermetabolism (<mark>temp &gt; 40°C/104°F</mark>, <mark>HR &gt; 140 bpm</mark>, agitation); Myxedema Coma triggers hypothermia, bradycardia, and hypoventilation.',
      'Addisonian Crisis (adrenal insufficiency) causes <mark>refractory hypotension</mark>, <mark>hyponatremia</mark>, and <mark>hyperkalemia</mark>; Cushing Syndrome causes <mark>hyperglycemia</mark>, <mark>hypernatremia</mark>, <mark>hypokalemia</mark>, and <mark>moon face/buffalo hump</mark>.'
    ],
    holdLimits: [
      { drug: 'Regular Insulin IV (DKA)', className: 'Rapid/Short Insulin', holdLimit: 'Hold IV insulin if <mark>K+ &lt; 3.3 mEq/L</mark> (replace K+ first!)', rescue: 'Switch to <mark>D5 0.45% NS</mark> when BG hits <mark>250 mg/dL</mark>', cue: 'Insulin drives K+ into cells; monitor hourly BMP & BG' },
      { drug: 'Metformin', className: 'Biguanide', holdLimit: 'Hold <mark>48 hr before & after IV iodinated contrast</mark> or <mark>eGFR &lt; 30</mark>', rescue: 'Sodium bicarbonate / dialysis if lactic acidosis', cue: 'Prevents fatal <mark>metformin-associated lactic acidosis</mark>' },
      { drug: 'Levothyroxine', className: 'Thyroid Hormone', holdLimit: 'Hold & notify if <mark>HR &gt; 100 bpm</mark> or chest pain', rescue: 'Beta-blocker for tachycardia', cue: 'Take <mark>first thing in morning on empty stomach</mark> 30–60 min pre-meal' }
    ],
    comparisonTitle: 'Endocrine Emergency Differentiation Matrix',
    comparisonHeaders: ['Crisis Pair', 'Key Lab / Vital Divergence', 'Immediate Life Threat', 'First-Line Intervention'],
    comparisonRows: [
      ['DKA vs. HHS', 'DKA: <mark>ketones + pH &lt; 7.3</mark>; HHS: <mark>BG &gt; 600, no ketones</mark>', 'Hypovolemic shock & <mark>hypokalemia</mark> during insulin', '<mark>0.9% NS bolus</mark> first, verify K+ ≥ 3.3, then Regular Insulin IV'],
      ['SIADH vs. Diabetes Insipidus', 'SIADH: <mark>Na+ &lt; 135, high urine SG (&gt;1.030)</mark>; DI: <mark>Na+ &gt; 145, SG &lt; 1.005</mark>', 'SIADH: seizures; DI: hypovolemic shock (4–15 L/day UOP)', 'SIADH: <mark>fluid restriction</mark>; DI: <mark>Desmopressin (DDAVP)</mark> + fluids'],
      ['Addison vs. Cushing', 'Addison: <mark>Low Na+, High K+, BP 76/44</mark>; Cushing: <mark>High Na+, Low K+</mark>', 'Addisonian vascular collapse', 'Addison Crisis: <mark>IV Hydrocortisone</mark> + 0.9% NS + D5W']
    ],
    algorithm: [
      '1. Conscious Hypoglycemia (<mark>BG &lt; 70 mg/dL</mark>) → Give <mark>15 g fast-acting carb</mark> (4 oz juice), recheck in 15 min.',
      '2. Unconscious Hypoglycemia → Give <mark>IV D50W (25–50 mL)</mark> or <mark>IM Glucagon 1 mg</mark> (turn on side for vomiting).',
      '3. Post-Thyroidectomy → Check <mark>voice/stridor</mark> (RLN injury/hematoma) & <mark>Chvostek/Trousseau</mark> (hypocalcemia); keep <mark>trach tray & IV Calcium Gluconate</mark> at bedside.'
    ],
    cueCallouts: [
      'Insulin Peak Alert: <mark>Lispro/Aspart</mark> peaks 30–90 min (give with food); <mark>Regular</mark> peaks 2–4 hr; <mark>NPH</mark> peaks 4–12 hr; <mark>Glargine</mark> has NO peak (never mix in same syringe).',
      'Sick-Day Rule: Type 1 diabetics MUST continue basal insulin when ill and check urine ketones if <mark>BG &gt; 240 mg/dL</mark>.'
    ]
  },

  'ob-bleeding-pih': {
    pathophysiology: [
      '<mark>Placenta Previa</mark> (low implantation over cervical os) produces <mark>painless, bright-red vaginal bleeding</mark> with a soft, relaxed uterus; <mark>Abruptio Placentae</mark> (premature separation) produces <mark>painful, dark-red bleeding</mark>, <mark>board-like rigid abdomen</mark>, and <mark>fetal distress</mark>.',
      'Preeclampsia with Severe Features manifests as <mark>BP ≥ 160/110 mmHg</mark>, <mark>proteinuria</mark>, <mark>persistent headache/visual scotomata</mark>, and <mark>RUQ/epigastric pain</mark> (hepatic capsule stretch / HELLP syndrome).'
    ],
    holdLimits: [
      { drug: 'Magnesium Sulfate IV', className: 'Seizure Prophylaxis', holdLimit: 'Hold IMMEDIATELY if <mark>RR &lt; 12/min</mark>, <mark>absent DTRs</mark>, or <mark>UOP &lt; 30 mL/hr</mark>', rescue: '<mark>Calcium Gluconate 1 g IV</mark> over 3 min', cue: 'Therapeutic level: <mark>4–7 mEq/L (4.8–8.4 mg/dL)</mark>' },
      { drug: 'Labetalol / Hydralazine IV', className: 'Antihypertensive', holdLimit: 'Hold if <mark>HR &lt; 60 bpm</mark> (Labetalol) or <mark>BP drops too rapidly</mark>', rescue: 'Maintain uteroplacental perfusion (SBP 140–150)', cue: 'Monitor continuous FHR during IV antihypertensives' }
    ],
    comparisonTitle: 'Third-Trimester Bleeding: Placenta Previa vs. Abruptio Placentae',
    comparisonHeaders: ['Feature', 'Placenta Previa', 'Abruptio Placentae', 'Critical Exam Rule'],
    comparisonRows: [
      ['Bleeding Character', '<mark>Painless, bright-red</mark> vaginal blood', '<mark>Painful, dark-red</mark> (or concealed)', 'NEVER perform a <mark>digital vaginal exam</mark> in unknown bleeding'],
      ['Uterine Tone', 'Soft, nontender, relaxed', '<mark>Rigid, board-like</mark>, severe tenderness', 'Assess fundal height & abdominal rigidity'],
      ['Fetal / Maternal Risk', 'Maternal hemorrhage', '<mark>Fetal hypoxia</mark> & maternal <mark>DIC</mark>', 'Establish 2 large-bore IVs, type & crossmatch, prepare C-section']
    ],
    algorithm: [
      '1. Unknown third-trimester bleeding → <mark>NO vaginal exam</mark> (ultrasound first); place on left lateral position, start <mark>18G IV</mark>, continuous FHR monitoring.',
      '2. Preeclampsia on MgSO4 → Assess <mark>DTRs, RR, UOP hourly</mark>; keep <mark>Calcium Gluconate</mark> drawn/at bedside.',
      '3. Eclamptic Seizure → <mark>Turn to left side</mark>, protect airway, apply O2, administer MgSO4 bolus; prepare for delivery once stabilized.'
    ],
    cueCallouts: [
      'HELLP Syndrome Cue: <mark>Hemolysis, Elevated Liver enzymes, Low Platelets (&lt; 100,000)</mark> — RUQ pain + nausea in a pregnant patient is an urgent red flag.',
      'Betamethasone IM is given at <mark>24–34 weeks</mark> to accelerate fetal lung surfactant production when preterm birth is anticipated.'
    ]
  },

  'ob-intrapartum': {
    pathophysiology: [
      'Fetal Heart Rate (FHR) baseline is <mark>110–160 bpm</mark>. Variability (<mark>moderate: 6–25 bpm</mark>) is the single best indicator of fetal acid-base balance; absent/minimal variability + late decelerations signals <mark>uteroplacental insufficiency</mark>.',
      'Oxytocin (Pitocin) overstimulation causes <mark>uterine tachysystole (&gt; 5 contractions in 10 min</mark> or resting tone &gt; 20 mmHg), cutting off placental O2 transfer.'
    ],
    holdLimits: [
      { drug: 'Oxytocin (Pitocin) IV', className: 'Uterotonic', holdLimit: 'STOP infusion immediately for <mark>late decelerations</mark> or <mark>&gt; 5 contractions / 10 min</mark>', rescue: 'Left lateral position, O2 10 L/min non-rebreather, IV bolus, Terbutaline 0.25 mg SubQ', cue: 'Never run Pitocin without a secondary primary maintenance line' }
    ],
    comparisonTitle: 'VEAL CHOP EFM Strip Interpretation & Nursing Action',
    comparisonHeaders: ['FHR Pattern (VEAL)', 'Cause (CHOP)', 'Strip Visual Cue', 'First-Line Nursing Action'],
    comparisonRows: [
      ['<mark>V</mark>ariable Decelerations', '<mark>C</mark>ord Compression', 'Abrupt V/U/W drops varying with contractions', '<mark>Reposition client</mark> (left/right/knee-chest); amnioinfusion'],
      ['<mark>E</mark>arly Decelerations', '<mark>H</mark>ead Compression', 'Gradual mirror image of contraction', '<mark>Normal finding</mark> — continue monitoring'],
      ['<mark>A</mark>ccelerations', '<mark>O</mark>xygenated (OK)', '≥ 15 bpm for ≥ 15 sec (≥ 32 wks)', '<mark>Reassuring</mark> — fetal well-being'],
      ['<mark>L</mark>ate Decelerations', '<mark>P</mark>lacental Insufficiency', 'Starts AFTER peak, recovers AFTER end', '<mark>STOP Pitocin</mark>, left lateral, O2 10L NRB, IV fluid bolus']
    ],
    algorithm: [
      '1. Non-reassuring strip (Late decels / Absent variability) → <mark>Stop Oxytocin</mark> → <mark>Reposition Left Lateral</mark> → <mark>IV Lactated Ringer bolus</mark> → <mark>O2 10 L/min NRB</mark> → Notify provider.',
      '2. Epidural Analgesia → Pre-hydrate with <mark>500–1000 mL LR/NS</mark>; if maternal hypotension (<mark>SBP &lt; 90</mark>) occurs, turn left lateral, elevate legs, give IV Ephedrine.'
    ],
    cueCallouts: [
      'Amniotomy (AROM) Priority: Immediately after membrane rupture, <mark>assess FHR for 1 full minute</mark> to rule out occult umbilical cord prolapse.',
      'Labor Stages: Stage 1 (0–10 cm: Latent 0–5, Active 6–10); Stage 2 (10 cm to birth); Stage 3 (placental expulsion); Stage 4 (first 1–2 hr recovery).'
    ]
  },

  'ob-postpartum': {
    pathophysiology: [
      'Postpartum Hemorrhage (PPH) is defined as blood loss <mark>≥ 1,000 mL</mark> (or any loss causing hypovolemia); <mark>Uterine atony</mark> (boggy, displaced fundus above umbilicus) is the #1 cause.',
      'A full bladder displaces the uterus <mark>upward and to the right</mark>, preventing effective uterine involution and triggering hemorrhage.'
    ],
    holdLimits: [
      { drug: 'Methylergonovine (Methergine)', className: 'Ergot Alkaloid', holdLimit: 'CONTRAINDICATED in <mark>Hypertension / Preeclampsia (BP ≥ 140/90)</mark>', rescue: 'Use Oxytocin or Misoprostol instead', cue: 'Causes severe peripheral vasoconstriction & stroke risk in HTN' },
      { drug: 'Carboprost (Hemabate)', className: 'Prostaglandin F2α', holdLimit: 'CONTRAINDICATED in <mark>Asthma</mark>', rescue: 'Bronchodilator if bronchospasm occurs', cue: 'Causes severe diarrhea & bronchoconstriction' }
    ],
    comparisonTitle: 'BUBBLE-HE Assessment & Postpartum Complications',
    comparisonHeaders: ['BUBBLE-HE Element', 'Normal Postpartum Finding', 'Red Flag Cue', 'Priority Intervention'],
    comparisonRows: [
      ['<mark>U</mark>terus (Fundus)', 'Firm, midline at umbilicus (descends 1 cm/day)', '<mark>Boggy, deviated to right</mark>', 'Massage fundus until firm (support lower segment) & <mark>empty bladder</mark>'],
      ['<mark>L</mark>ochia', 'Rubra (1–3d) → Serosa (4–10d) → Alba', '<mark>Saturating &gt; 1 pad in 1 hr</mark> / clots &gt; golf ball', 'Fundal massage, weigh pads (1 g = 1 mL), start uterotonics'],
      ['<mark>H</mark>omans / DVT', 'Negative, equal warm calves', 'Unilateral calf swelling, redness, warmth', 'Bedrest, elevate leg, <mark>DO NOT massage</mark>, Doppler ultrasound'],
      ['<mark>E</mark>motional', 'Baby blues (peaks day 3–5, resolves &lt; 2 wks)', 'Hallucinations / thoughts of harming infant', 'Immediate psychiatric safety & separation (<mark>Postpartum Psychosis</mark>)']
    ],
    algorithm: [
      '1. Boggy Uterus + Heavy Lochia → <mark>Massage fundus immediately</mark> while supporting symphysis pubis → Have client <mark>void or straight-catheterize</mark> → Infuse Oxytocin.',
      '2. Rho(D) Immune Globulin (RhoGAM): Administer IM within <mark>72 hours postpartum</mark> if mother is <mark>Rh-negative</mark> and newborn is <mark>Rh-positive</mark> (indirect Coombs negative).'
    ],
    cueCallouts: [
      'Uterotonic Trap: Always check <mark>Blood Pressure before Methergine</mark> and <mark>Asthma history before Hemabate</mark>!',
      'Perineal Hematoma Cue: Severe, unrelenting rectal/perineal pressure with normal firm midline fundus and light lochia = concealed hematoma.'
    ]
  },

  'peds-resp-cardiac': {
    pathophysiology: [
      '<mark>Acute Epiglottitis</mark> (H. influenzae type B) causes rapid supraglottic edema (<mark>4 Ds: Drooling, Dysphagia, Dysphonia, Distress</mark>, tripod posture, high fever). Visual throat inspection can trigger fatal laryngospasm.',
      '<mark>Tetralogy of Fallot</mark> (VSD, Pulmonary Stenosis, Overriding Aorta, RVH) causes acute hypercyanotic <mark>"Tet Spells"</mark> during crying/feeding due to increased right-to-left shunting.',
      '<mark>Kawasaki Disease</mark> is an acute systemic vasculitis causing <mark>coronary artery aneurysms</mark> if untreated.'
    ],
    holdLimits: [
      { drug: 'Pediatric Digoxin', className: 'Cardiac Glycoside', holdLimit: 'Hold if <mark>Infant HR &lt; 90–110 bpm</mark> or <mark>Child HR &lt; 70 bpm</mark>', rescue: 'Digibind', cue: 'Give 1 hr before or 2 hr after meals; re-dose ONLY if vomited? NO — never repeat a vomited dose' },
      { drug: 'High-Dose Aspirin (Kawasaki)', className: 'Antiplatelet/Anti-inflammatory', holdLimit: 'Monitor for <mark>bleeding/tinnitus</mark>; avoid live viral vaccines/varicella exposure (Reye risk)', rescue: 'Switch to low-dose ASA post-afebrile', cue: 'Only pediatric indication where <mark>Aspirin</mark> is standard of care' }
    ],
    comparisonTitle: 'Pediatric Airway & Cardiac Emergency Matrix',
    comparisonHeaders: ['Condition', 'Classic Bedside Triad / Cues', 'Strict Contraindication', 'Immediate Nursing Action'],
    comparisonRows: [
      ['Epiglottitis', '<mark>Tripod position, drooling</mark>, muffled voice, sudden high fever', '<mark>NO tongue blade, NO throat culture, NO supine</mark>', 'Keep calm on parent lap, prepare <mark>emergent intubation/trach</mark>'],
      ['Croup (LTB)', '<mark>Barking seal cough</mark>, inspiratory stridor, worse at night', 'Avoid agitating child', 'Cool mist, <mark>Racemic Epinephrine</mark> nebulizer + Dexamethasone'],
      ['Tetralogy of Fallot', '<mark>Cyanotic Tet Spell</mark> with agitation/feeding', 'Avoid crying/dehydration', 'Place in <mark>knee-chest position</mark>, 100% O2, Morphine'],
      ['Kawasaki Disease', 'Fever ≥ 5 days, <mark>strawberry tongue</mark>, peeling hands/feet', 'Avoid live vaccines (MMR/Varicella) for 11 mo post-IVIG', 'Administer <mark>IVIG</mark> + High-dose <mark>Aspirin</mark>']
    ],
    algorithm: [
      '1. Child in Tripod Position + Drooling → <mark>Leave child upright in caregiver arms</mark>, apply blow-by O2, summon airway/anesthesia team immediately.',
      '2. Hypercyanotic Tet Spell → <mark>Knee-chest position</mark> immediately (increases systemic vascular resistance to push blood into pulmonary artery), calm infant, 100% O2.',
      '3. RSV Bronchiolitis → <mark>Contact + Droplet</mark> precautions, nasal suction BEFORE feeding, monitor for apnea in infants &lt; 2 mo.'
    ],
    cueCallouts: [
      'Coarctation of the Aorta Cue: <mark>Bounding upper extremity pulses + high arm BP</mark> paired with <mark>weak/absent femoral pulses + cool legs</mark>.',
      'Cystic Fibrosis Rule: Administer <mark>pancreatic enzymes (Pancrelipase)</mark> immediately BEFORE every meal and snack (mix beads in applesauce, never hot food).'
    ]
  },

  'mh-psychopharm': {
    pathophysiology: [
      '<mark>Neuroleptic Malignant Syndrome (NMS)</mark> is a life-threatening dopamine blockade reaction from antipsychotics (Haloperidol) causing <mark>lead-pipe rigidity</mark>, <mark>hyperthermia (&gt; 40°C)</mark>, autonomic instability, and elevated CK.',
      '<mark>Serotonin Syndrome</mark> results from excess serotonin (SSRI + MAOI/Linezolid/Tramadol/St. John Wort) causing <mark>hyperreflexia, clonus, diaphoresis, agitation, and fever</mark>.',
      '<mark>Lithium Toxicity (&gt; 1.5 mEq/L)</mark> is triggered by hyponatremia, dehydration, NSAIDs, or thiazide diuretics.'
    ],
    holdLimits: [
      { drug: 'Lithium Carbonate', className: 'Mood Stabilizer', holdLimit: 'Hold if <mark>serum level &gt; 1.2–1.5 mEq/L</mark>, coarse hand tremor, vomiting, ataxia', rescue: 'IV 0.9% NS hydration; hemodialysis if &gt; 2.5', cue: 'Therapeutic range: <mark>0.6–1.2 mEq/L</mark>; maintain stable <mark>Na+ & water intake</mark>' },
      { drug: 'Clozapine (Clozaril)', className: 'Atypical Antipsychotic', holdLimit: 'Hold if <mark>WBC &lt; 3,000</mark> or <mark>ANC &lt; 1,500 (1,000)</mark> / fever / sore throat', rescue: 'Monitor for <mark>agranulocytosis</mark> & myocarditis', cue: 'Requires REMS ANC monitoring before dispensing' },
      { drug: 'Phenelzine (MAOI)', className: 'Antidepressant', holdLimit: 'Avoid <mark>tyramine foods</mark> (aged cheese, cured meats, tap beer) & SSRIs (14-day washout)', rescue: '<mark>IV Phentolamine</mark> for hypertensive crisis', cue: 'Occipital headache + <mark>BP 210/120</mark> = hypertensive crisis' }
    ],
    comparisonTitle: 'Psychopharmacology Emergencies: NMS vs. Serotonin Syndrome vs. Lithium Toxicity',
    comparisonHeaders: ['Emergency', 'Triggering Agents', 'Distinguishing Neuromuscular Cue', 'Priority Treatment'],
    comparisonRows: [
      ['<mark>NMS</mark>', 'Haloperidol, Fluphenazine, Risperidone', '<mark>Lead-pipe muscle rigidity</mark>, bradyreflexia, ↑↑ CK', '<mark>STOP antipsychotic</mark>, cooling blankets, <mark>Dantrolene</mark> + Bromocriptine'],
      ['<mark>Serotonin Syndrome</mark>', 'SSRI + SNRI / MAOI / Tramadol / St. John Wort', '<mark>Hyperreflexia & ankle clonus</mark>, myoclonus, agitation', '<mark>STOP serotonergic drugs</mark>, benzodiazepines, <mark>Cyproheptadine</mark>'],
      ['<mark>Lithium Toxicity</mark>', 'Lithium + Dehydration / NSAIDs / Thiazides', 'Coarse tremor, slurred speech, ataxia, polyuria', '<mark>HOLD Lithium</mark>, check serum level & Na+, infuse <mark>0.9% NS</mark>'],
      ['<mark>Acute Dystonia</mark>', 'First-gen antipsychotics (hours–days)', 'Torticollis, oculogyric crisis, laryngospasm', 'Administer <mark>IM Benztropine</mark> or <mark>IV Diphenhydramine</mark>']
    ],
    algorithm: [
      '1. Fever + Muscle Rigidity on Antipsychotic → <mark>Hold antipsychotic immediately</mark>, assess airway/temp, draw CK, initiate cooling & <mark>Dantrolene</mark>.',
      '2. Fever + Clonus/Hyperreflexia on SSRI → <mark>Hold SSRI</mark>, monitor hyperthermia, administer benzodiazepines/<mark>Cyproheptadine</mark>.',
      '3. Patient on MAOI develops sudden occipital headache + neck stiffness → Check <mark>BP immediately</mark>; prepare <mark>IV Phentolamine</mark>.'
    ],
    cueCallouts: [
      'NMS vs. Serotonin Exam Key: <mark>Lead-pipe rigidity = NMS (Dantrolene)</mark>; <mark>Clonus & Hyperreflexia = Serotonin Syndrome (Cyproheptadine)</mark>.',
      'Lithium Diet Trap: Never restrict sodium or put a Lithium patient on a low-salt diet — <mark>low Na+ forces kidneys to reabsorb Lithium</mark>.'
    ]
  },

  'crit-sepsis-burns': {
    pathophysiology: [
      'Sepsis-induced distributive shock causes widespread vasodilation, capillary leak, and tissue hypoxia (<mark>Serum Lactate &gt; 2–4 mmol/L</mark>, <mark>MAP &lt; 65 mmHg</mark>).',
      'Major thermal burns (&gt; 20% TBSA) trigger massive capillary permeability shifts in the first 24 hours, causing hypovolemic burn shock, <mark>hyperkalemia</mark> (cell lysis), and <mark>hemoconcentration (elevated Hct)</mark>.',
      'Inhalation injury signs (<mark>singed nasal hairs</mark>, <mark>sooty sputum</mark>, <mark>hoarseness/stridor</mark>) indicate impending upper airway edema requiring immediate intubation BEFORE the airway swells shut.'
    ],
    holdLimits: [
      { drug: 'Norepinephrine (Levophed)', className: 'Vasopressor', holdLimit: 'Never infuse without adequate <mark>fluid resuscitation</mark> first; check line for extravasation', rescue: '<mark>Phentolamine</mark> local infiltration if extravasates', cue: 'Titrate to maintain <mark>MAP ≥ 65 mmHg</mark> via central line' },
      { drug: 'Lactated Ringer (Parkland)', className: 'Crystalloid Burn Resuscitation', holdLimit: 'Titrate up/down to keep <mark>UOP 30–50 mL/hr</mark> (0.5 mL/kg/hr); <mark>1–2 mL/kg/hr</mark> in electrical burns', rescue: 'Avoid fluid creep/pulmonary edema', cue: '<mark>4 mL × kg × %TBSA</mark>: give <mark>50% in first 8 hrs from time of burn</mark>, 50% over next 16 hrs' }
    ],
    comparisonTitle: 'Hour-1 Sepsis Bundle & Burn Resuscitation Matrix',
    comparisonHeaders: ['Protocol', 'Trigger Cues', 'Time-Critical Targets', 'Nursing Priority'],
    comparisonRows: [
      ['Hour-1 Sepsis Bundle', '<mark>Temp &gt;38°C or &lt;36°C</mark>, HR &gt;90, RR &gt;20, <mark>Lactate &gt;2</mark>, MAP &lt;65', 'Cultures → Broad-spectrum Abx → <mark>30 mL/kg crystalloid</mark>', 'Draw <mark>blood cultures BEFORE antibiotics</mark> (never delay Abx &gt;45m)'],
      ['Inhalation Burn', '<mark>Closed-space fire</mark>, facial burns, <mark>sooty sputum, hoarseness</mark>', 'Immediate prophylactic intubation', 'Assess airway FIRST; <mark>100% O2</mark> for CO poisoning (pulse ox unreliable)'],
      ['Parkland Burn Formula', 'Partial/Full-thickness burns ≥ 20% TBSA', '<mark>4 mL × kg × %TBSA</mark> over 24 hr', 'Calculate 8-hr half from <mark>TIME OF INJURY</mark>, not ED arrival']
    ],
    algorithm: [
      '1. Burn Patient Arrives → <mark>Airway/Stridor/Hoarseness check FIRST</mark> → Establish 2 large-bore IVs → Calculate Parkland from time of burn → Titrate LR to <mark>UOP 30–50 mL/hr</mark>.',
      '2. Suspected Sepsis → Measure <mark>Lactate</mark> → Obtain <mark>2 sets blood cultures</mark> → Infuse <mark>broad-spectrum IV antibiotics</mark> → Rapid <mark>30 mL/kg crystalloid</mark> → Norepinephrine if <mark>MAP &lt; 65</mark> persists.'
    ],
    cueCallouts: [
      'CO Poisoning Trap: Standard pulse oximetry reads <mark>falsely normal (99–100%)</mark> in carbon monoxide poisoning because it cannot distinguish carboxyhemoglobin from oxyhemoglobin — use <mark>CO-oximetry</mark> and <mark>100% O2</mark>.',
      'Burn Lab Shifts: Emergent phase (first 24–48h) = <mark>Hyperkalemia, Hyponatremia, High Hct</mark>; Diuretic phase (48–72h+) = <mark>Hypokalemia</mark>.'
    ]
  },

  'leadership-predictor': {
    pathophysiology: [
      'Safe clinical delegation follows scope-of-practice boundaries: <mark>UAP</mark> performs routine, stable ADLs, vitals on stable clients, I&O, and ambulation; <mark>LPN/LVN</mark> performs focused data collection on stable clients, wound care, tracheostomy suctioning, enteral feedings, and PO/IM/SubQ meds (state-dependent).',
      'The <mark>RN retains absolute responsibility</mark> for <mark>EAT</mark>: initial & unstable <mark>Assessment</mark>, <mark>Evaluation</mark> of interventions/labs, <mark>Teaching</mark>, IV push meds, blood product administration, and TPN.'
    ],
    holdLimits: [
      { drug: 'Blood Transfusion (PRBCs)', className: 'Blood Product', holdLimit: 'STOP IMMEDIATELY for <mark>chills, fever (&gt;1°C rise), flank pain, urticaria, hypotension</mark>', rescue: 'Keep IV open with <mark>NEW 0.9% NS tubing</mark> (never flush old tubing!)', cue: 'Only RN initiates transfusion; remain at bedside for <mark>first 15 minutes</mark>' }
    ],
    comparisonTitle: 'Delegation & Mass Casualty START Triage Matrix',
    comparisonHeaders: ['Category / Role', 'Assigned Tasks / Color Tag', 'Strictly Prohibited / Delayed', 'Exam Priority Rule'],
    comparisonRows: [
      ['UAP (Unlicensed)', 'Stable vitals, bed baths, ambulation, I&O, specimen transport', 'Initial assessment, teaching, meds, unstable clients', 'Delegate predictable, non-invasive tasks'],
      ['LPN / LVN', 'Stable med pass (PO/IM), Foley, dressing changes, chronic reinforce teaching', 'IV push meds, blood transfusion, admission assessment, TPN', 'Assign stable clients with predictable outcomes'],
      ['Red Tag (Emergent)', '<mark>Airway compromise, tension pneumo, shock</mark>', 'Not expectant — rapid life-saving fix possible', 'Treat FIRST in disaster triage'],
      ['Black Tag (Expectant)', '<mark>Massive head trauma, pulseless/apneic</mark> in MCI', 'Do NOT spend scarce MCI resources on CPR', 'Comfort measures only during mass casualty']
    ],
    algorithm: [
      '1. Four-Patient Prioritization: (a) <mark>Airway/Breathing threat</mark> (stridor, SpO2 &lt;90%) → (b) <mark>Acute Circulation/Perfusion drop</mark> (chest pain, BP 80/40, new hemorrhage) → (c) <mark>Acute Neuro change</mark> → (d) Unexpected complication vs expected post-op discomfort.',
      '2. Incident Reports: Complete objectively, <mark>NEVER place in the patient chart</mark>, and <mark>NEVER document "incident report filed"</mark> in nursing notes.'
    ],
    cueCallouts: [
      'Float Nurse Assignment Rule: When floating to an unfamiliar unit (e.g., Med-Surg RN floated to ICU/OB), assign <mark>stable patients requiring general nursing skills</mark>, NEVER high-acuity specialty procedures.',
      'Legal Priority: An <mark>informed consent</mark> is invalid if the patient received opioids/sedatives beforehand; the RN witnesses the signature AFTER the provider explains risks/benefits/alternatives.'
    ]
  }
};

// Map every topic_domain in seedData to one of the deep guide profiles (or enrich dynamically with unit title & tags)
const DOMAIN_ALIAS = {
  'vital-signs-assessment': 'nursing-process',
  'mobility-skin': 'asepsis-infection',
  'safety-restraints': 'leadership-predictor',
  'med-admin-calc': 'fluid-electrolytes',
  'oxygenation-airway': 'respiratory',
  'elimination': 'fluid-electrolytes',
  'foundations-final': 'nursing-process',
  'perioperative': 'respiratory',
  'hematology-immune': 'asepsis-infection',
  'gi-hepatic': 'endocrine',
  'renal': 'fluid-electrolytes',
  'neuro-msk': 'cardiovascular',
  'medsurg-final': 'cardiovascular',
  'pharm-basics': 'nursing-process',
  'pharm-ans': 'cardiovascular',
  'pharm-cv': 'cardiovascular',
  'pharm-resp-gi': 'respiratory',
  'pharm-endocrine': 'endocrine',
  'pharm-antiinfective': 'asepsis-infection',
  'pharm-cns': 'mh-psychopharm',
  'pharm-high-alert': 'crit-sepsis-burns',
  'ob-antepartum': 'ob-bleeding-pih',
  'ob-emergencies': 'ob-intrapartum',
  'newborn': 'ob-postpartum',
  'peds-growth': 'peds-resp-cardiac',
  'peds-gi-renal-neuro': 'peds-resp-cardiac',
  'ob-peds-final': 'ob-postpartum',
  'mh-communication': 'mh-psychopharm',
  'mh-mood': 'mh-psychopharm',
  'mh-psychosis': 'mh-psychopharm',
  'mh-anxiety-personality': 'mh-psychopharm',
  'mh-substance': 'mh-psychopharm',
  'geriatrics-cognition': 'mh-psychopharm',
  'geriatrics-polypharm': 'leadership-predictor',
  'crit-cardiac': 'cardiovascular',
  'crit-hf-shock': 'cardiovascular',
  'crit-resp-vent': 'respiratory',
  'crit-endocrine': 'endocrine',
  'crit-renal': 'fluid-electrolytes',
  'crit-neuro': 'crit-sepsis-burns'
};

export function getGuideProfile(topicDomain, unitTitle, focusTags = []) {
  const key = DOMAIN_GUIDES[topicDomain] ? topicDomain : (DOMAIN_ALIAS[topicDomain] || 'nursing-process');
  const base = DOMAIN_GUIDES[key];
  return {
    unitFocusHeader: `${unitTitle} — High-Yield Clinical Blueprint (${focusTags.join(' • ')})`,
    ...base
  };
}
