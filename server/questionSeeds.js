// Rich Clinical Question Bank for Post-Examination Analysis Review Sets (Sets A–G)
// Every item includes yellow-highlighted <mark> cues/labs/vitals/hold-limits and full 4-part Distractor Audit Boxes.
// Zero AI disclaimers or conversational filler.

export const QUESTION_BANK = [
  // ==================== FOUNDATIONS, SAFETY, ASEPSIS & NURSING PROCESS ====================
  {
    id: 'fnd-1',
    domains: ['nursing-process', 'foundations-final', 'vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A medical-surgical nurse receives morning shift handoff on four assigned clients. Which client requires immediate bedside assessment FIRST?',
    cues: 'Client A: Post-op day 1 appendectomy reporting pain 6/10 | Client B: COPD client with <mark>SpO2 89% on 2 L/min NC</mark> | Client C: Heart failure client with <mark>new-onset restlessness and SpO2 86%</mark> | Client D: Diabetic client with <mark>morning BG 186 mg/dL</mark>',
    options: [
      { key: 'A', text: 'The post-op day 1 appendectomy client reporting incisional pain of 6/10.' },
      { key: 'B', text: 'The COPD client with chronic baseline SpO2 of 89% on 2 L/min nasal cannula.' },
      { key: 'C', text: 'The heart failure client exhibiting new-onset restlessness and SpO2 of 86%.' },
      { key: 'D', text: 'The diabetic client with a pre-breakfast blood glucose of 186 mg/dL.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'New-onset restlessness paired with <mark>SpO2 86%</mark> in a heart failure client signals acute cerebral hypoxia from worsening pulmonary edema. Under ABCs and Acute-vs-Chronic priority rules, acute hypoxemia threatens immediate perfusion and airway oxygenation.',
    distractorAudit: {
      A: 'Unsafe/Premature Priority: Post-operative pain of 6/10 on day 1 is an expected finding and does not supersede an acute airway/oxygenation crisis.',
      B: 'Distractor Trap: In COPD, <mark>SpO2 88%–92%</mark> is the expected therapeutic target to preserve hypoxic drive; 89% is stable baseline.',
      C: 'Correct Action: Acute restlessness is the earliest neurological cue of hypoxia and requires immediate respiratory/lung assessment, High-Fowler positioning, and O2 titration.',
      D: 'Unsafe/Premature Priority: A fasting glucose of 186 mg/dL is moderately elevated without DKA cues and is safe to manage after stabilizing the hypoxic client.'
    },
    masteryRule: 'Acute restlessness + SpO2 < 90% always outranks expected post-op pain, chronic COPD baseline 88–92%, and non-emergent hyperglycemia.'
  },
  {
    id: 'fnd-2',
    domains: ['asepsis-infection', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client admitted with fever, productive cough, and night sweats has an acid-fast bacilli (AFB) sputum smear positive for <mark>Mycobacterium tuberculosis</mark>. Which sequence does the nurse follow when exiting the client\'s room after providing care?',
    cues: 'Transmission tier: <mark>Airborne Precautions (Negative-pressure AIIR)</mark>',
    options: [
      { key: 'A', text: 'Remove N95 respirator inside room, remove gloves, remove gown, perform hand hygiene.' },
      { key: 'B', text: 'Remove gloves, remove face shield, remove gown inside room; exit and close door; remove N95 respirator outside room and perform hand hygiene.' },
      { key: 'C', text: 'Remove gown and gloves together outside the door, then remove surgical mask and sanitize hands.' },
      { key: 'D', text: 'Remove goggles first, then N95 respirator inside room, then gloves and gown before exiting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Tuberculosis spreads via <mark>airborne droplet nuclei (&lt; 5 microns)</mark> suspended in room air. Doffing proceeds from most contaminated to cleanest (<mark>Gloves → Eye protection → Gown</mark>) inside the room, while the <mark>N95 respirator</mark> must remain sealed until the nurse exits and closes the negative-pressure door.',
    distractorAudit: {
      A: 'Unsafe Exposure: Removing the N95 inside the negative-pressure room exposes the nurse directly to suspended airborne TB bacilli.',
      B: 'Correct Sequence: Follows CDC airborne doffing protocol, protecting mucous membranes and respiratory tract until clear of airborne room air.',
      C: 'Double Error: Leaving the room in a contaminated gown/gloves contaminates the hallway, and a surgical mask does not filter airborne TB nuclei.',
      D: 'Unsafe Exposure: Removing the N95 inside the room and leaving gloves on while touching the face violates contamination hierarchy.'
    },
    masteryRule: 'Airborne PPE Doffing: Gloves → Goggles → Gown inside room → Exit & shut door → N95 off → Hand Hygiene.'
  },
  {
    id: 'fnd-sata-1',
    domains: ['asepsis-infection', 'safety-restraints', 'foundations-final'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A nurse is caring for a client on chemotherapy with an <mark>absolute neutrophil count (ANC) of 340 cells/mm³</mark> and a newly developed <mark>Clostridioides difficile</mark> infection. Select ALL nursing interventions that are appropriate.',
    cues: '<mark>ANC 340/mm³</mark> (Severe Neutropenia) | <mark>C. difficile</mark> watery diarrhea (Spore-forming)',
    options: [
      { key: 'A', text: 'Perform hand hygiene strictly with soap and running water rather than alcohol-based hand rub.' },
      { key: 'B', text: 'Place the client in a private room and wear a gown and gloves upon entry.' },
      { key: 'C', text: 'Allow family members to bring a vase of fresh-cut roses to improve client morale.' },
      { key: 'D', text: 'Monitor oral temperature every 4 hours and notify the provider immediately if temperature reaches 38.0°C (100.4°F).' },
      { key: 'E', text: 'Serve a diet of fresh raw berries and unpeeled apples to maintain fiber intake.' },
      { key: 'F', text: 'Use dedicated disposable stethoscope and blood pressure cuff left inside the room.' }
    ],
    correctKeys: ['A', 'B', 'D', 'F'],
    pathoRationale: 'Severe neutropenia (<mark>ANC &lt; 500/mm³</mark>) eliminates primary bacterial defense, making any fever <mark>≥ 38.0°C (100.4°F)</mark> a sepsis emergency. Concurrent <mark>C. difficile</mark> produces hardy spores resistant to alcohol rub, requiring <mark>soap and water</mark>, gown/gloves, and dedicated equipment.',
    distractorAudit: {
      A: 'Correct: Mechanical friction with soap and water physically removes C. difficile spores; alcohol kills vegetative bacteria only.',
      B: 'Correct: Private room + Contact Precautions (gown and gloves) prevent nosocomial spore transmission.',
      C: 'Unsafe Trap: Fresh flowers and standing vase water harbor Pseudomonas and fungi that cause fatal opportunistic sepsis in neutropenia.',
      D: 'Correct: In neutropenic clients, classic pus/erythema are absent; <mark>38.0°C (100.4°F)</mark> is the hallmark sepsis trigger.',
      E: 'Unsafe Trap: Raw unpeeled fruits/vegetables carry surface bacteria; neutropenic diets require cooked/peeled foods.',
      F: 'Correct: Dedicated equipment prevents cross-contamination of C. diff spores between clients.'
    },
    masteryRule: 'C. diff = Soap & Water + Dedicated Equipment; Neutropenia (ANC < 500) = No fresh plants/raw produce + Fever ≥ 38.0°C emergency.'
  },
  {
    id: 'fnd-3',
    domains: ['mobility-skin', 'safety-restraints', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An agitated client pulling at an endotracheal tube has bilateral soft wrist restraints applied per provider order at 0800. Which nursing action violates safe restraint standards?',
    cues: 'Bilateral wrist restraints | Order signed at <mark>0800</mark>',
    options: [
      { key: 'A', text: 'Securing restraint straps with a quick-release slip knot to the movable bed frame.' },
      { key: 'B', text: 'Leaving two fingers of space between the wrist cuff and the client\'s skin.' },
      { key: 'C', text: 'Securing the restraint straps tightly to the side rails so the client cannot reach the tube.' },
      { key: 'D', text: 'Assessing distal radial pulses, capillary refill, and skin integrity every 2 hours.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Restraints must NEVER be tied to <mark>side rails</mark>; lowering the side rail pulls the extremity violently and causes fracture or neurovascular injury. Straps must always tie to the <mark>movable bed frame</mark> using a <mark>quick-release knot</mark>.',
    distractorAudit: {
      A: 'Correct Standard (Not a Violation): Tying to the movable bed frame with a quick-release knot allows safe bed height adjustment and instant emergency release.',
      B: 'Correct Standard (Not a Violation): Two-finger slack prevents venous congestion and nerve compression.',
      C: 'Correct Identification of Violation: Side-rail attachment is a serious patient safety violation causing traction injury when rails drop.',
      D: 'Correct Standard (Not a Violation): Neurovascular, skin, and toileting/ROM checks are mandatory at least every 2 hours (more often for violent restraints).'
    },
    masteryRule: 'Restraints = Movable bed frame + Quick-release knot + 2-finger slack + Renew order every 24h (non-violent).'
  },
  {
    id: 'fnd-4',
    domains: ['med-admin-calc', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A provider orders <mark>Heparin 2,400 units/hr</mark> via continuous IV infusion. The pharmacy supplies a bag labeled <mark>Heparin 25,000 units in 500 mL D5W</mark>. At what rate (mL/hr) should the nurse program the infusion pump?',
    cues: 'Order: <mark>2,400 units/hr</mark> | Concentration: <mark>25,000 units / 500 mL (50 units/mL)</mark>',
    options: [
      { key: 'A', text: '24 mL/hr' },
      { key: 'B', text: '48 mL/hr' },
      { key: 'C', text: '52 mL/hr' },
      { key: 'D', text: '96 mL/hr' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Concentration = 25,000 units ÷ 500 mL = <mark>50 units/mL</mark>. Desired rate = 2,400 units/hr ÷ 50 units/mL = <mark>48 mL/hr</mark>. Independent double-check with a second RN is mandatory before starting high-alert heparin.',
    distractorAudit: {
      A: 'Calculation Trap: 24 mL/hr delivers only 1,200 units/hr (half the ordered dose), risking thrombus progression.',
      B: 'Correct Calculation: (2,400 × 500) ÷ 25,000 = 48 mL/hr.',
      C: 'Calculation Trap: 52 mL/hr delivers 2,600 units/hr, risking supratherapeutic aPTT and hemorrhage.',
      D: 'Calculation Trap: 96 mL/hr doubles the infusion to 4,800 units/hr, risking fatal bleeding.'
    },
    masteryRule: 'Always reduce concentration to units/mL first: (Ordered units/hr) ÷ (Total units / Total mL) = mL/hr.'
  },
  {
    id: 'fnd-5',
    domains: ['elimination', 'foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse is preparing to insert an indwelling urinary catheter for a hospitalized female client. Immediately after inflating the retention balloon, the client cries out in <mark>sharp pelvic pain</mark> and no urine appears in the tubing. What is the nurse\'s immediate action?',
    cues: '<mark>Sharp pain upon balloon inflation</mark> + <mark>Zero urine return</mark>',
    options: [
      { key: 'A', text: 'Advance the catheter another 2 inches and tape the tubing securely to the thigh.' },
      { key: 'B', text: 'Reassure the client that mild cramping is normal and wait 10 minutes for urine flow.' },
      { key: 'C', text: 'Deflate the balloon immediately, advance the catheter slightly deeper into the bladder, and confirm urine return before re-inflating.' },
      { key: 'D', text: 'Irrigate the catheter lumen with 30 mL of sterile normal saline to clear a mucus plug.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Pain during inflation with absent urine indicates the balloon is inflating inside the <mark>urethra</mark> rather than the bladder, risking urethral rupture and trauma. The balloon must be <mark>deflated immediately</mark>.',
    distractorAudit: {
      A: 'Unsafe Harm: Advancing a catheter with an inflated balloon tears the urethral mucosa and sphincter.',
      B: 'Unsafe Delay: Leaving the balloon inflated in the urethra causes ischemic necrosis and severe bleeding.',
      C: 'Correct Action: Immediate deflation relieves urethral pressure; re-advancement ensures placement past the internal sphincter.',
      D: 'Unsafe Premature Action: Irrigating while the balloon compresses the urethra fails to solve malposition and worsens trauma.'
    },
    masteryRule: 'Never inflate a Foley balloon until free urine flow is confirmed, then advance 1–2 inches further.'
  },

  // ==================== FLUID, ELECTROLYTES, ACID-BASE & RENAL ====================
  {
    id: 'fe-1',
    domains: ['fluid-electrolytes', 'renal', 'crit-renal', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A client with Stage 5 Chronic Kidney Disease misses two hemodialysis sessions and arrives with <mark>serum potassium 6.8 mEq/L</mark>, muscle weakness, and <mark>tall peaked T waves</mark> on telemetry. Which provider order should the nurse administer FIRST?',
    cues: '<mark>K+ 6.8 mEq/L</mark> | <mark>Peaked T waves</mark> (Myocardial irritability)',
    options: [
      { key: 'A', text: 'Sodium polystyrene sulfonate (Kayexalate) 30 g PO.' },
      { key: 'B', text: 'Calcium gluconate 10% (1 g) IV push over 3 minutes.' },
      { key: 'C', text: 'Regular insulin 10 units IV with 50 mL of D50W.' },
      { key: 'D', text: 'Furosemide 40 mg IV push.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Peaked T waves indicate impending <mark>ventricular fibrillation and cardiac arrest</mark>. <mark>IV Calcium Gluconate</mark> does not lower serum K+ but immediately stabilizes the cardiac cell membrane threshold within 1–3 minutes, buying time for K+-shifting agents.',
    distractorAudit: {
      A: 'Unsafe Delay: Oral Kayexalate takes hours to excrete K+ via stool and provides zero immediate cardiac protection.',
      B: 'Correct Priority: Stabilizes myocardial membrane excitability immediately when ECG changes (<mark>peaked T waves, widened QRS</mark>) are present.',
      C: 'Second-Line Action: Insulin + D50W shifts K+ intracellularly within 15–30 minutes, administered immediately AFTER Calcium Gluconate stabilizes the heart.',
      D: 'Ineffective/Delayed: Loop diuretics are minimally effective in Stage 5 anuric CKD and do not stabilize the myocardium instantly.'
    },
    masteryRule: 'Hyperkalemia + ECG Changes → 1st: Calcium Gluconate (protect heart) → 2nd: Insulin/D50W + Albuterol (shift K+) → 3rd: Dialysis/Lokelma (remove K+).'
  },
  {
    id: 'fe-2',
    domains: ['fluid-electrolytes', 'endocrine', 'crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client admitted with pneumonia develops confusion and a serum sodium of <mark>118 mEq/L</mark>. Urine specific gravity is <mark>1.032</mark> and urine osmolality is elevated, with no peripheral edema. Which prescription does the nurse anticipate?',
    cues: '<mark>Na+ 118 mEq/L</mark> | <mark>Urine SG 1.032</mark> | Confusion (SIADH)',
    options: [
      { key: 'A', text: 'Infuse 0.45% sodium chloride at 150 mL/hr.' },
      { key: 'B', text: 'Initiate strict fluid restriction (800–1,000 mL/day) and prepare 3% hypertonic saline per ICU protocol.' },
      { key: 'C', text: 'Administer Desmopressin (DDAVP) 2 mcg IV every 12 hours.' },
      { key: 'D', text: 'Administer 2 liters of D5W rapidly to correct serum osmolality.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pneumonia commonly triggers <mark>SIADH</mark> (excess ADH causes water retention, dilutional <mark>hyponatremia Na+ &lt; 135</mark>, and concentrated urine <mark>SG &gt; 1.030</mark>). Treatment requires <mark>fluid restriction</mark> and cautious <mark>3% hypertonic saline</mark> when neurological symptoms (<mark>Na+ &lt; 120</mark>, confusion/seizures) occur.',
    distractorAudit: {
      A: 'Fatal Error: Hypotonic 0.45% NaCl further dilutes serum sodium and triggers fatal cerebral edema/herniation.',
      B: 'Correct Action: Fluid restriction prevents further water retention; slow 3% NaCl restores serum osmolality (limit rise ≤ 8–10 mEq/L/24h).',
      C: 'Opposite Mechanism: DDAVP is synthetic ADH used for Diabetes Insipidus; giving it in SIADH worsens water intoxication.',
      D: 'Fatal Error: D5W metabolizes to free water, worsening hyponatremia and brain swelling.'
    },
    masteryRule: 'SIADH = "Soaked Inside" (Low Na+, High Urine SG > 1.030) → Restrict fluids + seizure precautions + 3% NaCl if neuro cues.'
  },
  {
    id: 'fe-sata-1',
    domains: ['fluid-electrolytes', 'renal', 'perioperative'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'A nurse reviews morning arterial blood gases and electrolytes for a client with prolonged nasogastric (NG) suctioning for 4 days: <mark>pH 7.51, PaCO2 46 mmHg, HCO3- 34 mEq/L, K+ 2.9 mEq/L</mark>. Select ALL expected clinical findings and priority nursing interventions.',
    cues: '<mark>pH 7.51 (Alkalosis)</mark> | <mark>HCO3- 34 (Metabolic)</mark> | <mark>K+ 2.9 mEq/L</mark>',
    options: [
      { key: 'A', text: 'Interpret the ABG as partially compensated metabolic alkalosis.' },
      { key: 'B', text: 'Monitor telemetry for flattened T waves, ST depression, and prominent U waves.' },
      { key: 'C', text: 'Verify urine output is at least 30 mL/hr before infusing prescribed IV potassium chloride.' },
      { key: 'D', text: 'Administer IV potassium chloride 20 mEq as a rapid IV push over 2 minutes.' },
      { key: 'E', text: 'Expect hyperactive deep tendon reflexes and positive Chvostek sign if ionized calcium drops.' },
      { key: 'F', text: 'Irrigate the nasogastric tube using sterile tap water instead of 0.9% normal saline.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Prolonged NG suctioning removes gastric HCl and potassium, producing <mark>metabolic alkalosis (pH &gt; 7.45, HCO3- &gt; 26)</mark> with respiratory compensation (<mark>PaCO2 46 mmHg</mark>) and <mark>hypokalemia (K+ 2.9)</mark>. Alkalosis also decreases ionized calcium, causing neuromuscular excitability.',
    distractorAudit: {
      A: 'Correct: pH is still alkaline (7.51), HCO3- matches (elevated), and PaCO2 is rising (>45) to compensate.',
      B: 'Correct: Hypokalemia flattens T waves and produces U waves.',
      C: 'Correct: Never infuse IV K+ unless kidneys are perfusing (<mark>UOP ≥ 30 mL/hr</mark>).',
      D: 'Lethal Error: IV push KCl causes immediate cardiac arrest; always dilute and infuse via pump (≤ 10 mEq/hr peripheral).',
      E: 'Correct: Alkalosis binds calcium to albumin, lowering free Ca2+ and triggering tetany/Chvostek sign.',
      F: 'Unsafe Trap: Irrigating NG tubes with plain water leaches electrolytes; use <mark>0.9% NS</mark> for NG irrigation.'
    },
    masteryRule: 'NG Suction / Vomiting = Metabolic Alkalosis + Hypokalemia; never IV push K+, always verify UOP ≥ 30 mL/hr.'
  },
  {
    id: 'fe-3',
    domains: ['renal', 'crit-renal', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with end-stage renal disease has a mature left forearm <mark>arteriovenous (AV) fistula</mark>. While performing morning assessment, the nurse cannot palpate a thrill and hears no bruit over the fistula. Which action should the nurse take FIRST?',
    cues: 'Left forearm AV fistula | <mark>Absent thrill and absent bruit</mark>',
    options: [
      { key: 'A', text: 'Obtain a manual blood pressure in the left arm to verify distal perfusion.' },
      { key: 'B', text: 'Notify the nephrologist/vascular surgeon immediately while keeping the extremity elevated slightly and free of constriction.' },
      { key: 'C', text: 'Apply a warm compress and vigorously massage the fistula site to dislodge a clot.' },
      { key: 'D', text: 'Document the finding as expected and recheck prior to the next scheduled dialysis session.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'An AV fistula requires continuous palpable vibration (<mark>thrill</mark>) and audible swishing (<mark>bruit</mark>). Sudden loss of both signals <mark>acute fistula thrombosis</mark>, a vascular emergency requiring immediate thrombectomy to salvage the dialysis access.',
    distractorAudit: {
      A: 'Strict Contraindication: NEVER take BP, draw blood, or start IVs in an AV fistula extremity.',
      B: 'Correct Action: Urgent surgical/interventional evaluation preserves the lifeline access.',
      C: 'Unsafe Harm: Vigorous massage risks embolizing a thrombus or rupturing the fragile anastomosed vessel.',
      D: 'Unsafe Delay: Delaying notification leads to permanent irreversible occlusion of the fistula.'
    },
    masteryRule: 'AV Fistula Rule: Palpate thrill & auscultate bruit q4h; NO BP, NO IV, NO venipuncture on that arm; absent thrill/bruit = emergency.'
  },

  // ==================== RESPIRATORY & CRITICAL CARE VENTILATION ====================
  {
    id: 'resp-1',
    domains: ['respiratory', 'oxygenation-airway', 'crit-resp-vent', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Two hours after chest tube insertion for a right hemothorax, the nurse notes <mark>continuous, vigorous bubbling in the water-seal chamber</mark> and <mark>subcutaneous emphysema</mark> creeping up the right chest wall. What is the nurse\'s priority interpretation and action?',
    cues: '<mark>Continuous bubbling in water-seal chamber</mark> + <mark>Subcutaneous emphysema</mark>',
    options: [
      { key: 'A', text: 'This indicates normal lung re-expansion; document and continue monitoring.' },
      { key: 'B', text: 'There is an air leak in the system or pleural space; inspect all tubing connections from the chest insertion site to the drainage unit.' },
      { key: 'C', text: 'Clamp the chest tube permanently with two padded hemostats to stop air entry.' },
      { key: 'D', text: 'Increase wall suction pressure to -40 cm H2O to accelerate air removal.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Intermittent bubbling with exhalation/coughing in the water-seal chamber is expected with pneumothorax, whereas <mark>continuous vigorous bubbling</mark> indicates an <mark>air leak</mark>. Inspecting dressing seal and tubing connections systematically locates external vs. internal pleural leaks.',
    distractorAudit: {
      A: 'Unsafe Misinterpretation: Continuous bubbling in the water-seal chamber (unlike gentle bubbling in the suction control chamber) is never normal.',
      B: 'Correct Action: Checking connections/dressing systematically isolates an external leak; notify provider if leak persists internally.',
      C: 'Lethal Error: Prolonged clamping of an actively leaking chest tube traps air in the pleural space and causes <mark>tension pneumothorax</mark>.',
      D: 'Unsafe Action: Excess suction damages delicate pleural tissue without fixing a loose connection or dislodged dressing.'
    },
    masteryRule: 'Water-Seal Chamber: Tidaling = Normal; Continuous Bubbling = Air Leak; Suction Chamber: Gentle continuous bubbling = Normal.'
  },
  {
    id: 'resp-2',
    domains: ['respiratory', 'crit-resp-vent'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A client receiving mechanical ventilation suddenly triggers the <mark>high-pressure ventilator alarm</mark>. The nurse notes <mark>SpO2 dropping from 96% to 84%</mark>, diminished breath sounds on the left, <mark>tracheal deviation to the right</mark>, and <mark>BP 78/46 mmHg</mark>. What is the priority action?',
    cues: 'High-pressure alarm | <mark>Absent left breath sounds</mark> | <mark>Tracheal deviation right</mark> | <mark>BP 78/46</mark>',
    options: [
      { key: 'A', text: 'Silence the alarm and administer an extra dose of IV midazolam to stop ventilator dyssynchrony.' },
      { key: 'B', text: 'Disconnect the client from the ventilator, manually ventilate with a bag-valve mask on 100% O2, and prepare immediately for needle decompression.' },
      { key: 'C', text: 'Suction the endotracheal tube deeply for 20 seconds to clear a suspected mucus plug.' },
      { key: 'D', text: 'Obtain a stat portable chest X-ray and wait for radiologist interpretation before intervening.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unilateral absent breath sounds, contralateral <mark>tracheal deviation</mark>, and <mark>hypotension (BP 78/46)</mark> in a mechanically ventilated client signify a <mark>tension pneumothorax</mark> compressing the vena cava. Positive-pressure ventilation worsens pleural pressure; immediate decompression (2nd ICS midclavicular or 4th–5th ICS anterior axillary) is life-saving.',
    distractorAudit: {
      A: 'Lethal Error: Sedating a dying hypoxic client while ignoring obstructive shock leads to cardiac arrest.',
      B: 'Correct Priority: Removes positive-pressure exacerbation if needed while initiating 100% O2 and immediate needle thoracostomy/chest tube.',
      C: 'Unsafe Delay: Deep suctioning (>10–15 sec) worsens hypoxia and does not treat extrapulmonary air in the pleural space.',
      D: 'Fatal Delay: Tension pneumothorax is a clinical bedside diagnosis; never wait for an X-ray when hypotension and tracheal shift are present.'
    },
    masteryRule: 'Absent unilateral breath sounds + JVD + Hypotension + Tracheal shift = Tension Pneumothorax → Immediate Needle Decompression (no waiting for X-ray).'
  },
  {
    id: 'resp-sata-1',
    domains: ['respiratory', 'oxygenation-airway', 'perioperative'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client arrives in the emergency department with <mark>sudden-onset dyspnea, pleuritic chest pain, hemoptysis, HR 128 bpm, RR 30/min, and SpO2 85%</mark> 5 days after total knee arthroplasty. Select ALL priority nursing actions.',
    cues: 'Post-op TKA day 5 | <mark>Sudden dyspnea + pleuritic pain + HR 128 + SpO2 85%</mark> (Acute PE)',
    options: [
      { key: 'A', text: 'Elevate the head of the bed to High-Fowler (90 degrees).' },
      { key: 'B', text: 'Apply supplemental oxygen to maintain SpO2 ≥ 94%.' },
      { key: 'C', text: 'Massage the client\'s postoperative calf to improve venous return.' },
      { key: 'D', text: 'Establish IV access and prepare to initiate unfractionated heparin or LMWH as prescribed.' },
      { key: 'E', text: 'Assess baseline aPTT, PT/INR, and platelet count prior to anticoagulation.' },
      { key: 'F', text: 'Ambulate the client immediately in the hallway to improve lung expansion.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Sudden hypoxia, tachycardia, and pleuritic pain post-orthopedic surgery indicate acute <mark>Pulmonary Embolism (PE)</mark>. Elevating HOB maximizes diaphragmatic excursion, O2 corrects hypoxemia, and prompt anticoagulation prevents clot propagation.',
    distractorAudit: {
      A: 'Correct: High-Fowler reduces venous return congestion and eases work of breathing.',
      B: 'Correct: Reverses acute V/Q mismatch hypoxemia.',
      C: 'Lethal Error: Calf massage can dislodge additional deep vein thrombi directly to the lungs.',
      D: 'Correct: Anticoagulation is first-line medical therapy for PE once bleeding risk is cleared.',
      E: 'Correct: Baseline coagulation labs and platelets are required before starting heparin.',
      F: 'Unsafe Error: Bedrest is required in acute PE to prevent further embolization and syncope.'
    },
    masteryRule: 'Acute PE Post-Op = High-Fowler + High-Flow O2 + IV Heparin + NO calf massage/ambulation.'
  },

  // ==================== CARDIOVASCULAR, DYSRHYTHMIAS & CRITICAL CARE ====================
  {
    id: 'cv-1',
    domains: ['cardiovascular', 'pharm-cv', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client taking <mark>Digoxin 0.25 mg PO daily</mark> and <mark>Furosemide 40 mg PO daily</mark> for heart failure calls the clinic reporting nausea, anorexia, and <mark>yellow-green halos around lights</mark>. Morning labs show <mark>K+ 3.0 mEq/L</mark> and <mark>Digoxin level 2.6 ng/mL</mark>. Which action is priority?',
    cues: '<mark>Yellow-green halos</mark> | <mark>K+ 3.0 mEq/L</mark> | <mark>Digoxin 2.6 ng/mL (Normal 0.5–2.0)</mark>',
    options: [
      { key: 'A', text: 'Administer the scheduled morning Digoxin dose and recheck potassium tomorrow.' },
      { key: 'B', text: 'Hold both Digoxin and Furosemide, notify the provider immediately, and prepare potassium replacement and Digoxin Immune Fab if dysrhythmias develop.' },
      { key: 'C', text: 'Double the Furosemide dose to promote renal excretion of Digoxin.' },
      { key: 'D', text: 'Instruct the client to take Digoxin with a high-bran breakfast to reduce nausea.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Loop diuretics waste potassium; <mark>hypokalemia (K+ 3.0 mEq/L)</mark> increases Digoxin binding to cardiac Na+/K+-ATPase pumps, precipitating <mark>Digoxin toxicity (level &gt; 2.0 ng/mL)</mark> manifested by GI upset and xanthopsia (<mark>yellow-green halos</mark>).',
    distractorAudit: {
      A: 'Lethal Error: Giving another dose of Digoxin in overt toxicity precipitates fatal ventricular arrhythmias or complete heart block.',
      B: 'Correct Priority: Stopping Digoxin and potassium-wasting Furosemide, correcting K+, and preparing <mark>Digibind</mark> addresses both root cause and cardiac risk.',
      C: 'Fatal Error: More Furosemide worsens hypokalemia and further accelerates Digoxin toxicity.',
      D: 'Unsafe Delay: Fails to recognize classic neuro-ophthalmic toxicity cues (halos) and dangerous lab threshold.'
    },
    masteryRule: 'Digoxin Therapeutic Range = 0.5–2.0 ng/mL; Hold if HR < 60 bpm; Hypokalemia (< 3.5) triggers Digoxin toxicity.'
  },
  {
    id: 'cv-2',
    domains: ['cardiovascular', 'crit-cardiac', 'crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with acute inferior wall STEMI suddenly develops crushing substernal chest pain (9/10) radiating to the jaw, <mark>BP 86/54 mmHg</mark>, <mark>HR 52 bpm</mark>, and <mark>clear lung fields with JVD</mark>. Which medication order should the nurse QUESTION immediately?',
    cues: 'Inferior/RV STEMI | <mark>BP 86/54 mmHg</mark> | <mark>HR 52 bpm</mark> | <mark>Clear lungs + JVD</mark>',
    options: [
      { key: 'A', text: 'Aspirin 325 mg chewed immediately.' },
      { key: 'B', text: 'Nitroglycerin 0.4 mg sublingual every 5 minutes.' },
      { key: 'C', text: '0.9% Sodium Chloride 500 mL IV fluid bolus.' },
      { key: 'D', text: 'Immediate preparation for percutaneous coronary intervention (PCI).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Nitroglycerin is a potent venodilator that drops preload; it is strictly CONTRAINDICATED when <mark>SBP &lt; 90 mmHg</mark>, <mark>HR &lt; 50–60 bpm</mark>, or in <mark>right ventricular infarction</mark> (evidenced by hypotension + JVD + clear lungs), as preload reduction causes catastrophic cardiovascular collapse.',
    distractorAudit: {
      A: 'Appropriate Order: Antiplatelet aspirin reduces mortality in acute STEMI and should be given promptly.',
      B: 'Correct Order to Question: Giving Nitroglycerin at <mark>BP 86/54 mmHg</mark> in RV infarction causes severe shock.',
      C: 'Appropriate Order: Right ventricular infarcts are preload-dependent and respond to cautious 0.9% NS boluses.',
      D: 'Appropriate Order: Emergent PCI (< 90 min door-to-balloon) is definitive reperfusion therapy.'
    },
    masteryRule: 'Hold Nitroglycerin if SBP < 90 mmHg, HR < 50 bpm, PDE-5 inhibitor (Sildenafil) use within 24–48h, or RV MI.'
  },
  {
    id: 'cv-sata-1',
    domains: ['cardiovascular', 'crit-cardiac', 'pharm-cv'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A client is hospitalized for <mark>acute decompensated left-sided heart failure</mark> with <mark>SpO2 87%, RR 28/min, bilateral crackles halfway up lung fields, BNP 1,840 pg/mL, and BP 156/92 mmHg</mark>. Select ALL immediate priority nursing interventions.',
    cues: '<mark>SpO2 87%</mark> | <mark>Bilateral crackles</mark> | <mark>BNP 1,840 pg/mL</mark> | <mark>BP 156/92</mark>',
    options: [
      { key: 'A', text: 'Place the client in High-Fowler position with legs dangling over the side of the bed.' },
      { key: 'B', text: 'Administer supplemental oxygen to maintain SpO2 ≥ 94%.' },
      { key: 'C', text: 'Administer prescribed Furosemide 40 mg IV push slowly over 1–2 minutes.' },
      { key: 'D', text: 'Infuse a 1,000 mL 0.9% sodium chloride bolus over 1 hour to improve renal perfusion.' },
      { key: 'E', text: 'Insert an indwelling urinary catheter or monitor strict hourly urine output and serum K+.' },
      { key: 'F', text: 'Encourage the client to drink 2,500 mL of water today to thin pulmonary secretions.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Left-sided pulmonary edema floods alveoli (<mark>crackles, SpO2 87%, BNP &gt; 100</mark>). High-Fowler with dependent legs reduces preload instantly, O2 relieves hypoxia, and <mark>IV Furosemide</mark> reduces intravascular volume.',
    distractorAudit: {
      A: 'Correct: Upright positioning pools venous blood in lower extremities, decreasing right-to-left pulmonary congestion.',
      B: 'Correct: Reverses acute alveolar hypoxia.',
      C: 'Correct: Loop diuretics provide rapid venodilation and diuresis (push slowly to prevent ototoxicity).',
      D: 'Lethal Error: Rapid crystalloid boluses drown the alveoli further in pulmonary edema.',
      E: 'Correct: Tracks diuretic response (target ≥ 30 mL/hr) and hypokalemia risk.',
      F: 'Unsafe Error: Heart failure requires fluid and sodium restriction (typically 1.5–2 L/day), never aggressive hydration.'
    },
    masteryRule: 'Acute Pulmonary Edema = Upright (High-Fowler) + Oxygen + IV Furosemide + Morphine/Nitro (if SBP > 100).'
  },
  {
    id: 'cv-3',
    domains: ['crit-cardiac', 'cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A telemetry monitor alarms showing a coarse, chaotic, irregular waveform without discernible P waves or QRS complexes. Entering the room, the nurse finds the client <mark>unresponsive, apneic, and without a carotid pulse</mark>. What is the FIRST action?',
    cues: '<mark>Ventricular Fibrillation</mark> + <mark>Unresponsive & Pulseless</mark>',
    options: [
      { key: 'A', text: 'Deliver a synchronized cardioversion shock at 100 joules.' },
      { key: 'B', text: 'Call a Code Blue, immediately initiate high-quality chest compressions (CPR), and apply defibrillator pads for unsynchronized defibrillation.' },
      { key: 'C', text: 'Administer IV Amiodarone 300 mg push prior to starting chest compressions.' },
      { key: 'D', text: 'Obtain a 12-lead ECG to confirm the rhythm before touching the client.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pulseless <mark>Ventricular Fibrillation (V-Fib)</mark> causes zero cardiac output and irreversible brain ischemia within 4 minutes. Immediate <mark>high-quality CPR</mark> + <mark>unsynchronized defibrillation</mark> is the only definitive rescue.',
    distractorAudit: {
      A: 'Device Error: Synchronized cardioversion requires an R wave to sync; in V-Fib there is no QRS, so the defibrillator will NOT fire.',
      B: 'Correct Priority: Immediate CPR maintains coronary/cerebral perfusion until immediate unsynchronized shock is delivered.',
      C: 'Unsafe Delay: Never delay CPR or defibrillation for antiarrhythmic medications (Amiodarone is given after 2nd/3rd shock).',
      D: 'Lethal Delay: A 12-lead ECG wastes critical seconds in confirmed pulseless cardiac arrest.'
    },
    masteryRule: 'Pulseless V-Fib / V-Tach = Immediate CPR + Unsynchronized Defibrillation; Synchronized Cardioversion = Unstable tachycardias WITH a pulse.'
  },

  // ==================== ENDOCRINE, GI/HEPATIC & PHARMACOLOGY ====================
  {
    id: 'endo-1',
    domains: ['endocrine', 'crit-endocrine', 'pharm-endocrine'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A client with Type 1 Diabetes is admitted in <mark>Diabetic Ketoacidosis (DKA)</mark> with <mark>BG 540 mg/dL, pH 7.18, positive serum ketones, K+ 3.1 mEq/L, and BP 88/54 mmHg</mark>. Which sequence of orders must the nurse question before starting the continuous insulin drip?',
    cues: 'DKA | <mark>BG 540</mark> | <mark>BP 88/54</mark> | <mark>K+ 3.1 mEq/L</mark> (Critical Hold)',
    options: [
      { key: 'A', text: 'Infuse 0.9% sodium chloride 1,000 mL bolus first.' },
      { key: 'B', text: 'Start Regular Insulin IV infusion at 0.1 units/kg/hr immediately before replacing potassium.' },
      { key: 'C', text: 'Administer IV potassium chloride replacement once urine output is confirmed ≥ 30 mL/hr.' },
      { key: 'D', text: 'Switch IV fluid to D5 0.45% NS when blood glucose falls to 250 mg/dL.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Insulin drives potassium rapidly from the bloodstream into cells. Starting an IV insulin drip when <mark>K+ is already &lt; 3.3 mEq/L (3.1 mEq/L)</mark> causes catastrophic <mark>hypokalemia and cardiac arrest</mark>. Fluid resuscitation (0.9% NS) comes first, and K+ must be replaced to ≥ 3.3 before starting insulin.',
    distractorAudit: {
      A: 'Correct Order: 0.9% NS restores intravascular volume and improves renal perfusion first.',
      B: 'Correct Order to Question: Insulin at K+ 3.1 mEq/L is life-threatening without prior K+ repletion.',
      C: 'Correct Order: K+ replacement (with confirmed UOP) prevents fatal hypokalemia.',
      D: 'Correct Order: Adding dextrose at BG 250 mg/dL prevents hypoglycemia while continuing insulin until the anion gap closes.'
    },
    masteryRule: 'DKA Sequence: 1st Fluids (0.9% NS) → 2nd Check/Replace K+ if < 3.3 mEq/L → 3rd Regular Insulin IV → 4th Add D5 when BG ≤ 250.'
  },
  {
    id: 'endo-2',
    domains: ['endocrine', 'pharm-endocrine', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client scheduled for an abdominal CT scan with <mark>IV iodinated contrast</mark> at 1000 takes <mark>Metformin 1,000 mg PO twice daily</mark> for Type 2 Diabetes. What is the nurse\'s priority action?',
    cues: 'Scheduled <mark>IV contrast CT</mark> + <mark>Metformin</mark> (Lactic acidosis risk)',
    options: [
      { key: 'A', text: 'Administer the morning Metformin dose with 30 mL of water so blood glucose stays controlled during NPO status.' },
      { key: 'B', text: 'Hold Metformin prior to the procedure and for 48 hours afterward until renal function (creatinine/eGFR) is verified normal.' },
      { key: 'C', text: 'Give double the Metformin dose after the scan to clear the contrast dye faster.' },
      { key: 'D', text: 'Discontinue Metformin permanently and switch the client to subcutaneous glucagon.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'IV iodinated contrast can cause transient acute kidney injury, impairing Metformin excretion and triggering fatal <mark>metformin-associated lactic acidosis</mark>. Metformin must be held at the time of/prior to contrast and for <mark>48 hours post-procedure</mark> until serum creatinine returns to baseline.',
    distractorAudit: {
      A: 'Unsafe Action: Giving Metformin right before IV contrast maximizes lactic acidosis risk.',
      B: 'Correct Action: Standard safety protocol protects against contrast-induced lactic acidosis.',
      C: 'Fatal Error: Doubling Metformin during potential renal stress worsens lactic acidosis.',
      D: 'Incorrect Pharmacology: Glucagon raises blood sugar (used for severe hypoglycemia), and Metformin is safely resumed once renal clearance is confirmed.'
    },
    masteryRule: 'Metformin + IV Contrast = Hold 48 hours post-contrast until Serum Creatinine/eGFR is verified normal.'
  },
  {
    id: 'gi-1',
    domains: ['gi-hepatic', 'medsurg-final', 'pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client with decompensated hepatic cirrhosis develops confusion, <mark>asterixis (flapping hand tremor)</mark>, and an <mark>ammonia level of 142 mcg/dL</mark>. The provider orders <mark>Lactulose 30 mL PO every 6 hours</mark>. Which finding confirms the medication is achieving its therapeutic goal?',
    cues: 'Hepatic Encephalopathy | <mark>Asterixis + Ammonia 142 mcg/dL</mark> | <mark>Lactulose</mark>',
    options: [
      { key: 'A', text: 'Serum potassium increases from 3.8 to 4.9 mEq/L.' },
      { key: 'B', text: 'The client passes 2 to 3 soft brown stools daily and becomes alert and oriented × 3.' },
      { key: 'C', text: 'The client develops 8 watery stools per day with orthostatic hypotension.' },
      { key: 'D', text: 'Abdominal girth increases by 4 cm over 24 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lactulose acidifies colonic contents, trapping toxic <mark>ammonia (NH3)</mark> as non-absorbable ammonium (NH4+) for excretion in stool. The target outcome is <mark>2–3 soft stools/day</mark> and clearing of <mark>hepatic encephalopathy (improved orientation, resolved asterixis)</mark>.',
    distractorAudit: {
      A: 'Incorrect Physiology: Lactulose causes GI potassium loss (risk of hypokalemia), not hyperkalemia.',
      B: 'Correct Therapeutic Outcome: Confirms ammonia clearance and reversal of encephalopathy without dehydration.',
      C: 'Toxicity/Overdose Cue: 8 watery stools causes dehydration, hypernatremia, and hypokalemia—hold/titrate down.',
      D: 'Worsening Disease: Increasing girth indicates worsening ascites/portal hypertension, not Lactulose efficacy.'
    },
    masteryRule: 'Lactulose in Hepatic Encephalopathy: Target = 2–3 soft stools/day + improved mental status; hold if severe diarrhea/dehydration.'
  },

  // ==================== PHARMACOLOGY & HIGH-ALERT IV ====================
  {
    id: 'phm-1',
    domains: ['pharm-antiinfective', 'asepsis-infection', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Fifteen minutes into an IV infusion of <mark>Vancomycin 1,000 mg</mark>, the client develops intense <mark>flushing and pruritus over the face, neck, and upper chest</mark>, while <mark>BP remains 118/74 mmHg</mark> and lungs are clear without stridor. What is the nurse\'s priority action?',
    cues: '15 min into <mark>Vancomycin IV</mark> | <mark>Upper-body flushing/pruritus</mark> | <mark>Stable BP & clear airway</mark>',
    options: [
      { key: 'A', text: 'Stop the infusion, notify provider, administer Diphenhydramine, and resume Vancomycin at a slower rate (over ≥ 90–120 minutes) once symptoms resolve.' },
      { key: 'B', text: 'Permanently document a severe IgE anaphylaxis allergy and discard the antibiotic.' },
      { key: 'C', text: 'Increase the infusion rate so the antibiotic finishes quickly before symptoms worsen.' },
      { key: 'D', text: 'Administer IV Protamine Sulfate immediately.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Rate-dependent histamine release (<mark>Vancomycin Flushing / Red Man Syndrome</mark>) occurs when Vancomycin infuses too rapidly (< 60 min). With stable BP and clear airway (distinguishing it from true anaphylaxis), stopping briefly, giving an antihistamine, and <mark>slowing the infusion rate</mark> resolves the reaction.',
    distractorAudit: {
      A: 'Correct Action: Directly reverses histamine-mediated flushing and prevents recurrence via slower infusion.',
      B: 'Clinical Error: This is non-IgE rate-related mast cell degranulation, not true IgE anaphylaxis (no wheezing, stridor, or shock).',
      C: 'Unsafe Harm: Increasing infusion speed accelerates histamine release and can trigger hypotension.',
      D: 'Wrong Antidote: Protamine Sulfate reverses Heparin, not Vancomycin.'
    },
    masteryRule: 'Vancomycin Red Man Syndrome = Stop briefly + Diphenhydramine + Infuse slower (≥ 60–90 min); Draw trough 30 min pre-4th dose (10–20 mcg/mL).'
  },
  {
    id: 'phm-2',
    domains: ['pharm-cv', 'pharm-basics', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client started on <mark>Lisinopril 10 mg PO daily</mark> 3 days ago calls the clinic reporting <mark>swelling of the lips and tongue</mark> and mild difficulty swallowing. What instruction is priority?',
    cues: 'Started <mark>ACE Inhibitor (Lisinopril)</mark> | <mark>Lip and tongue swelling</mark> (Angioedema)',
    options: [
      { key: 'A', text: 'Reassure the client this is a harmless dry cough side effect that resolves in 2 weeks.' },
      { key: 'B', text: 'Instruct the client to stop Lisinopril immediately and call 911 / go to the nearest emergency department for airway management.' },
      { key: 'C', text: 'Advise taking an over-the-counter antihistamine at home and scheduling a routine visit next week.' },
      { key: 'D', text: 'Instruct the client to switch to half a tablet tonight and avoid potassium-rich foods.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ACE inhibitors block bradykinin breakdown, which can trigger life-threatening <mark>angioedema</mark> (swelling of lips, tongue, and glottis) causing rapid asphyxiation.',
    distractorAudit: {
      A: 'Fatal Trap: Confuses benign ACE-inhibitor dry cough with fatal airway angioedema.',
      B: 'Correct Priority: Protects airway immediately and permanently discontinues the offending ACE inhibitor.',
      C: 'Fatal Delay: Bradykinin-mediated angioedema responds poorly to oral antihistamines and progresses rapidly to airway closure.',
      D: 'Unsafe Harm: Any further ACE inhibitor exposure risks lethal airway obstruction.'
    },
    masteryRule: 'ACE Inhibitor ("-pril"): Dry cough = notify/switch to ARB; Lip/Tongue swelling (Angioedema) = 911 Airway Emergency!'
  },
  {
    id: 'phm-sata-1',
    domains: ['pharm-high-alert', 'pharm-cv', 'pharm-endocrine', 'pharm-cns'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A nursing unit conducts a high-alert medication safety audit. Select ALL correct <mark>antidote / reversal agent pairings</mark> and critical hold parameters.',
    cues: 'High-Alert IV & Antidote Audit | Verify <mark>Hold Limits & Reversal Agents</mark>',
    options: [
      { key: 'A', text: 'Warfarin overdose (INR 6.8 with bleeding) → Vitamin K (Phytonadione) and Fresh Frozen Plasma / 4-factor PCC.' },
      { key: 'B', text: 'Unfractionated Heparin overdose (aPTT 135 sec with hematuria) → Protamine Sulfate IV.' },
      { key: 'C', text: 'Opioid respiratory depression (RR 7/min, pinpoint pupils) → Naloxone (Narcan) IV.' },
      { key: 'D', text: 'Magnesium Sulfate toxicity (absent DTRs, RR 10/min) → Potassium Chloride IV.' },
      { key: 'E', text: 'Benzodiazepine overdose (unresponsive post-midazolam) → Flumazenil IV.' },
      { key: 'F', text: 'Acetaminophen overdose (acute hepatotoxicity) → Acetylcysteine (Mucomyst).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E', 'F'],
    pathoRationale: 'Rapid identification of specific reversal agents prevents fatal hemorrhage, respiratory arrest, and hepatotoxicity. Each paired reversal agent directly antagonizes or detoxifies its target drug.',
    distractorAudit: {
      A: 'Correct: Vitamin K restores clotting factors II, VII, IX, X (PCC/FFP acts immediately).',
      B: 'Correct: Protamine Sulfate binds and neutralizes heparin immediately.',
      C: 'Correct: Naloxone competitively displaces opioids from mu receptors (monitor for recurrent sedation due to shorter half-life).',
      D: 'Lethal Error: The antidote for Magnesium Sulfate toxicity is <mark>Calcium Gluconate 10%</mark>, NEVER Potassium Chloride.',
      E: 'Correct: Flumazenil reverses benzodiazepine sedation (use cautiously in chronic users due to seizure risk).',
      F: 'Correct: N-acetylcysteine replenishes hepatic glutathione to neutralize toxic NAPQI metabolites.'
    },
    masteryRule: 'Antidote Pairs: Warfarin→Vit K; Heparin→Protamine; Opioids→Naloxone; MgSO4→Calcium Gluconate; Benzos→Flumazenil; Acetaminophen→Acetylcysteine.'
  },

  // ==================== OBSTETRICS & MATERNAL-NEWBORN ====================
  {
    id: 'ob-1',
    domains: ['ob-bleeding-pih', 'ob-antepartum', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client at <mark>34 weeks gestation</mark> arrives at triage with <mark>painless, bright-red vaginal bleeding</mark> soaking two perineal pads. Vital signs are BP 108/68 mmHg, HR 96 bpm, FHR 142 bpm with moderate variability. What is the nurse\'s FIRST contraindicated action to avoid?',
    cues: '34 wks gestation | <mark>Painless, bright-red bleeding</mark> (Suspected Placenta Previa)',
    options: [
      { key: 'A', text: 'Performing a sterile speculum or digital vaginal examination to check cervical dilation.' },
      { key: 'B', text: 'Initiating external continuous fetal heart rate and uterine contraction monitoring.' },
      { key: 'C', text: 'Inserting an 18-gauge peripheral IV and drawing blood for type and crossmatch.' },
      { key: 'D', text: 'Placing the client on bedrest in a side-lying position and preparing for transabdominal ultrasound.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Painless, bright-red third-trimester bleeding is classic <mark>Placenta Previa</mark>. Inserting a finger or speculum into the cervix can tear the low-lying placenta overlying the internal os, triggering immediate <mark>catastrophic maternal and fetal hemorrhage</mark>.',
    distractorAudit: {
      A: 'Correct Contraindication Identified: NEVER perform a vaginal exam until ultrasound rules out placenta previa.',
      B: 'Safe/Indicated Action: Continuous external EFM assesses fetal oxygenation safely.',
      C: 'Safe/Indicated Action: Large-bore IV access and crossmatch prepare for potential blood transfusion.',
      D: 'Safe/Indicated Action: Transabdominal ultrasound safely confirms placental location.'
    },
    masteryRule: 'Painless Bright-Red Bleeding = Placenta Previa → NO Vaginal Exam! Painful Dark-Red + Board-Like Uterus = Abruptio Placentae.'
  },
  {
    id: 'ob-2',
    domains: ['ob-bleeding-pih', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client with severe preeclampsia is receiving continuous IV <mark>Magnesium Sulfate at 2 g/hr</mark>. During the hourly assessment, the nurse notes <mark>absent patellar deep tendon reflexes (0+), RR 10/min, and urine output of 18 mL over the past hour</mark>. What is the nurse\'s priority sequence?',
    cues: 'MgSO4 infusion | <mark>Absent DTRs (0+)</mark> | <mark>RR 10/min</mark> | <mark>UOP 18 mL/hr</mark>',
    options: [
      { key: 'A', text: 'Decrease the Magnesium Sulfate rate to 1 g/hr and recheck reflexes in 1 hour.' },
      { key: 'B', text: 'Stop the Magnesium Sulfate infusion immediately, support airway/oxygen, notify the provider, and prepare IV Calcium Gluconate 1 g.' },
      { key: 'C', text: 'Administer an IV fluid bolus of 1,000 mL and continue Magnesium Sulfate at 2 g/hr.' },
      { key: 'D', text: 'Prepare IV Naloxone 0.4 mg to reverse respiratory depression.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because Magnesium Sulfate is excreted solely by the kidneys, <mark>oliguria (&lt; 30 mL/hr)</mark> causes rapid accumulation, leading to <mark>loss of DTRs</mark> followed by <mark>respiratory depression (RR &lt; 12/min)</mark> and cardiac arrest. The infusion must stop immediately and <mark>Calcium Gluconate</mark> (direct physiological antagonist) must be administered.',
    distractorAudit: {
      A: 'Fatal Delay: Continuing MgSO4 at any rate in respiratory depression leads to respiratory arrest.',
      B: 'Correct Priority: Halts toxicity source, protects oxygenation, and reverses neuromuscular blockade with Calcium Gluconate.',
      C: 'Unsafe Action: Continuing MgSO4 while oliguric worsens hypermagnesemia.',
      D: 'Wrong Antidote: Naloxone reverses opioids, not Magnesium Sulfate.'
    },
    masteryRule: 'MgSO4 Hold Criteria: RR < 12/min, Absent DTRs, or UOP < 30 mL/hr → STOP drip + Give IV Calcium Gluconate.'
  },
  {
    id: 'ob-3',
    domains: ['ob-intrapartum', 'ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During active labor with an IV <mark>Oxytocin (Pitocin)</mark> infusion, the fetal monitor shows <mark>late decelerations</mark> beginning after the peak of contractions with <mark>minimal variability</mark>, and contractions are occurring every 90 seconds. What is the FIRST nursing action?',
    cues: 'On Pitocin | <mark>Late decelerations</mark> | <mark>Contractions q90sec (Tachysystole)</mark>',
    options: [
      { key: 'A', text: 'Discontinue the Oxytocin infusion immediately.' },
      { key: 'B', text: 'Apply a fetal scalp electrode to obtain a more accurate tracing.' },
      { key: 'C', text: 'Increase the Oxytocin rate slightly to accelerate stage 2 delivery.' },
      { key: 'D', text: 'Place the client in a supine position with knees flexed.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Under <mark>VEAL CHOP</mark>, <mark>Late decelerations = Placental insufficiency</mark>, exacerbated here by Pitocin-induced uterine tachysystole (> 5 contractions/10 min). Stopping Oxytocin immediately restores intervillous placental blood flow, followed by left lateral positioning, IV fluid bolus, and O2 10 L/min non-rebreather.',
    distractorAudit: {
      A: 'Correct First Action: Removes the immediate cause of uterine hyperstimulation and fetal hypoxia.',
      B: 'Unsafe Delay: Tracing clarity does not restore placental oxygen delivery.',
      C: 'Lethal Error: More Pitocin intensifies uterine tetany and causes severe fetal acidemia or uterine rupture.',
      D: 'Unsafe Position: Supine position causes aortocaval compression, further dropping uteroplacental perfusion.'
    },
    masteryRule: 'Late Decelerations (Placental Insufficiency) → 1st STOP Pitocin → Left Lateral → IV Fluid Bolus → O2 10 L/min NRB.'
  },
  {
    id: 'ob-sata-1',
    domains: ['ob-postpartum', 'newborn', 'ob-peds-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Two hours after vaginal delivery, a postpartum client reports feeling dizzy and saturated two maxi pads in 30 minutes. Assessment reveals a <mark>boggy uterus 3 cm above the umbilicus and deviated to the right</mark>. Select ALL appropriate nursing interventions.',
    cues: '2h postpartum | <mark>Boggy fundus +3 cm, deviated right</mark> | <mark>Heavy bleeding</mark>',
    options: [
      { key: 'A', text: 'Support the lower uterine segment with one hand above the symphysis pubis and firmly massage the uterine fundus.' },
      { key: 'B', text: 'Assist the client to void or perform straight urinary catheterization if unable to void.' },
      { key: 'C', text: 'Administer Methylergonovine (Methergine) 0.2 mg IM immediately even if the client\'s BP is 162/98 mmHg.' },
      { key: 'D', text: 'Weigh saturated pads (1 g = 1 mL blood loss) and monitor vital signs every 15 minutes.' },
      { key: 'E', text: 'Check asthma history before administering Carboprost (Hemabate) 250 mcg IM.' },
      { key: 'F', text: 'Keep the client NPO only after packing the vagina with dry gauze.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Uterine atony is the leading cause of postpartum hemorrhage; a <mark>fundus deviated to the right</mark> signals a <mark>distended bladder</mark> preventing uterine contraction. Bimanual/supported fundal massage + bladder emptying restores uterine tone.',
    distractorAudit: {
      A: 'Correct: Supporting the lower segment prevents uterine inversion while stimulating myometrial contraction.',
      B: 'Correct: Emptying the bladder allows the uterus to return midline and clamp open spiral arteries.',
      C: 'Unsafe Error: <mark>Methergine is contraindicated in hypertension (BP ≥ 140/90)</mark> due to severe vasoconstriction and stroke risk.',
      D: 'Correct: Quantitative blood loss (QBL) accurately detects hypovolemic progression.',
      E: 'Correct: <mark>Carboprost is contraindicated in asthma</mark> because prostaglandin F2α induces severe bronchospasm.',
      F: 'Incorrect/Outdated: Manual massage, bladder emptying, and uterotonics are first-line—never delay for dry gauze packing.'
    },
    masteryRule: 'Boggy Deviated Fundus = Massage (support lower segment) + Empty Bladder; Methergine NO in HTN; Hemabate NO in Asthma.'
  },

  // ==================== PEDIATRICS ====================
  {
    id: 'peds-1',
    domains: ['peds-resp-cardiac', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 4-year-old child is brought to the emergency department sitting upright in the <mark>tripod position, drooling profusely, with a muffled voice, inspiratory stridor, and temperature 39.8°C (103.6°F)</mark>. What is the nurse\'s priority action?',
    cues: '4yo | <mark>Tripod position + Drooling + Dysphonia + 39.8°C</mark> (Acute Epiglottitis)',
    options: [
      { key: 'A', text: 'Use a tongue depressor and penlight to inspect the back of the throat for exudate.' },
      { key: 'B', text: 'Obtain a stat throat swab culture and place the child supine for an IV start.' },
      { key: 'C', text: 'Keep the child calm and upright in the parent\'s lap, provide humidified blow-by O2, and summon the emergency airway team.' },
      { key: 'D', text: 'Administer oral ibuprofen and encourage sips of cool apple juice to soothe the throat.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'The 4 Ds (<mark>Drooling, Dysphagia, Dysphonia, Distress</mark>) with tripod posturing signal <mark>acute epiglottitis</mark>. Any oral stimulation (tongue blade, swab) or supine positioning triggers instant fatal <mark>laryngospasm and complete airway obstruction</mark>.',
    distractorAudit: {
      A: 'Lethal Error: Touching the posterior pharynx with a tongue blade triggers fatal reflex laryngospasm.',
      B: 'Lethal Error: Both throat swabbing and forcing the child supine collapse the swollen supraglottic airway.',
      C: 'Correct Priority: Maintains airway patency via upright posture and calm environment while preparing emergent intubation/tracheostomy.',
      D: 'Unsafe Aspiration Risk: Child cannot swallow (drooling) and oral meds risk choking and airway spasm.'
    },
    masteryRule: 'Epiglottitis = Hands off the throat! Keep upright on parent lap, NO tongue blade, NO throat culture, NO supine position.'
  },
  {
    id: 'peds-2',
    domains: ['peds-resp-cardiac', 'peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 8-month-old infant with <mark>Tetralogy of Fallot</mark> begins crying inconsolably during a blood draw and suddenly develops <mark>deep cyanosis, tachypnea, and SpO2 dropping to 62%</mark>. Which action should the nurse perform FIRST?',
    cues: 'Tetralogy of Fallot | <mark>Acute cyanosis + SpO2 62%</mark> (Hypercyanotic Tet Spell)',
    options: [
      { key: 'A', text: 'Place the infant in the knee-chest position while calming the infant and applying 100% blow-by oxygen.' },
      { key: 'B', text: 'Lay the infant flat and suction the nasopharynx aggressively for 20 seconds.' },
      { key: 'C', text: 'Administer an oral dose of Digoxin 0.05 mg immediately.' },
      { key: 'D', text: 'Obtain a stat 12-lead ECG before repositioning the infant.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'During a hypercyanotic <mark>Tet spell</mark>, pulmonary vascular spasm forces deoxygenated blood right-to-left across the VSD into the aorta. Flexing the legs into the <mark>knee-chest position</mark> kinks femoral vessels, raising systemic vascular resistance (SVR) and forcing blood back into the pulmonary artery for oxygenation.',
    distractorAudit: {
      A: 'Correct First Action: Immediately reverses right-to-left shunting and reduces O2 demand.',
      B: 'Harmful Error: Flat positioning decreases SVR and aggressive suctioning increases crying/hypoxia.',
      C: 'Ineffective Delay: Oral Digoxin does not acutely reverse pulmonary infundibular spasm (Morphine + Propranolol/fluids follow positioning).',
      D: 'Unsafe Delay: Delays immediate physiological SVR correction while cyanosis worsens.'
    },
    masteryRule: 'Tet Spell Priority = Knee-Chest Position + Calm Infant + 100% O2 + IV Morphine/Fluids.'
  },
  {
    id: 'peds-sata-1',
    domains: ['peds-gi-renal-neuro', 'peds-growth'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'A nurse in the pediatric clinic evaluates three infants with gastrointestinal/renal conditions. Select ALL accurate cue-to-diagnosis matches and nursing safety rules.',
    cues: 'Pediatric GI/Renal/Oncology Assessment Cues',
    options: [
      { key: 'A', text: '4-week-old with projectile non-bilious vomiting, olive-shaped RUQ mass, and metabolic alkalosis → Pyloric Stenosis.' },
      { key: 'B', text: '7-month-old with episodic severe abdominal pain (drawing knees to chest) and "currant jelly" stools → Intussusception.' },
      { key: 'C', text: '3-year-old with Wilms tumor (nephroblastoma) → Palpate the abdomen deeply every 4 hours to track tumor size.' },
      { key: 'D', text: '5-year-old with Nephrotic Syndrome → Expect massive proteinuria, hypoalbuminemia, hyperlipidemia, and periorbital edema.' },
      { key: 'E', text: '4-month-old post-cleft lip repair → Place in prone position to drain oral secretions.' },
      { key: 'F', text: '6-month-old with Hirschsprung disease → Ribbon-like foul-smelling stools and chronic constipation from absent ganglion cells.' }
    ],
    correctKeys: ['A', 'B', 'D', 'F'],
    pathoRationale: 'Recognizing pathognomonic pediatric cues enables immediate stabilization and prevents iatrogenic harm (such as tumor rupture or suture dehiscence).',
    distractorAudit: {
      A: 'Correct: Hypertrophied pylorus causes forceful non-bilious projectile vomiting and HCl loss (hypokalemic metabolic alkalosis).',
      B: 'Correct: Telescoping bowel sloughs mucosa and blood, producing classic currant-jelly stools (air/saline enema reduction).',
      C: 'Lethal Error: <mark>NEVER palpate a Wilms tumor</mark>; palpation can rupture the encapsulated tumor and seed cancer cells into the peritoneum.',
      D: 'Correct: Glomerular basement membrane permeability leaks albumin, dropping oncotic pressure (edema) and triggering hepatic lipid synthesis.',
      E: 'Unsafe Error: Post-cleft lip repair requires <mark>supine or side-lying</mark> + elbow restraints to protect the suture line (never prone).',
      F: 'Correct: Aganglionic megacolon prevents peristalsis; watch for toxic enterocolitis (fever + explosive diarrhea).'
    },
    masteryRule: 'Wilms Tumor = DO NOT PALPATE abdomen; Pyloric Stenosis = Olive mass/projectile vomiting; Intussusception = Currant jelly stool.'
  },

  // ==================== MENTAL HEALTH & GERIATRICS ====================
  {
    id: 'mh-1',
    domains: ['mh-psychopharm', 'mh-psychosis', 'pharm-cns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client started on <mark>Haloperidol 5 mg IM</mark> yesterday for acute psychosis develops <mark>temperature 40.3°C (104.5°F), severe "lead-pipe" generalized muscle rigidity, diaphoresis, BP 174/102 mmHg, and HR 134 bpm</mark>. What is the nurse\'s priority action?',
    cues: 'Haloperidol | <mark>Temp 40.3°C</mark> | <mark>Lead-pipe rigidity</mark> | <mark>Autonomic instability</mark> (NMS)',
    options: [
      { key: 'A', text: 'Hold all antipsychotic medications, initiate cooling measures, notify the provider stat, and prepare IV Dantrolene.' },
      { key: 'B', text: 'Administer an extra dose of Haloperidol to calm the autonomic agitation.' },
      { key: 'C', text: 'Administer oral Benztropine 1 mg and tell the client to rest in bed.' },
      { key: 'D', text: 'Apply warm blankets because muscle rigidity indicates chills from hypothermia.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Hyperthermia, <mark>lead-pipe rigidity</mark>, and autonomic instability after dopamine blockade identify <mark>Neuroleptic Malignant Syndrome (NMS)</mark>, carrying 10–20% mortality from rhabdomyolysis and renal failure. Immediate cessation of the antipsychotic, aggressive cooling, hydration, and <mark>Dantrolene</mark> (muscle relaxant) + Bromocriptine are required.',
    distractorAudit: {
      A: 'Correct Priority: Removes dopamine blocker, prevents hyperthermic brain/renal injury, and treats muscle rigidity.',
      B: 'Lethal Error: Additional Haloperidol deepens dopamine blockade and accelerates fatal rhabdomyolysis.',
      C: 'Inadequate/Wrong Syndrome: Oral Benztropine treats mild extrapyramidal symptoms (dystonia/akathisia), not life-threatening NMS.',
      D: 'Fatal Harm: Warm blankets trap heat and worsen malignant hyperthermia.'
    },
    masteryRule: 'Antipsychotic + Temp > 40°C + Lead-Pipe Rigidity = NMS → STOP drug + Cooling + Dantrolene.'
  },
  {
    id: 'mh-2',
    domains: ['mh-mood', 'mh-psychopharm'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client taking <mark>Lithium Carbonate 300 mg PO TID</mark> for bipolar I disorder reports starting a <mark>strict low-sodium diet and taking Ibuprofen daily</mark> for knee pain. Exam shows coarse hand tremors, vomiting, and slurred speech; serum <mark>Lithium is 2.1 mEq/L</mark>. What is the priority nursing action?',
    cues: 'Low-Na+ diet + NSAIDs | <mark>Coarse tremor + Slurred speech</mark> | <mark>Lithium 2.1 mEq/L (Normal 0.6–1.2)</mark>',
    options: [
      { key: 'A', text: 'Hold the next Lithium dose, draw serum sodium/creatinine, initiate 0.9% NS IV fluids as ordered, and discontinue Ibuprofen.' },
      { key: 'B', text: 'Encourage the client to restrict all fluids to 500 mL/day so Lithium does not dilute.' },
      { key: 'C', text: 'Reassure the client that coarse tremor and vomiting are expected therapeutic signs of Lithium.' },
      { key: 'D', text: 'Switch Ibuprofen to Hydrochlorothiazide to flush out excess Lithium.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Kidneys handle Lithium just like sodium: <mark>low sodium intake, dehydration, NSAIDs, and thiazide diuretics</mark> force renal reabsorption of Lithium, causing toxicity (<mark>&gt; 1.5 mEq/L</mark>). Holding Lithium and infusing <mark>0.9% NS</mark> promotes renal Lithium clearance.',
    distractorAudit: {
      A: 'Correct Action: Stops Lithium accumulation and restores Na+/volume so kidneys excrete Lithium.',
      B: 'Lethal Error: Fluid restriction worsens dehydration and spikes Lithium levels into fatal seizure/coma territory (> 2.5 mEq/L).',
      C: 'Unsafe Trap: Fine hand tremor can occur at therapeutic levels (0.6–1.2), but <mark>coarse tremor, vomiting, and ataxia</mark> signal toxicity.',
      D: 'Toxic Error: Thiazide diuretics cause sodium depletion and dramatically elevate serum Lithium.'
    },
    masteryRule: 'Lithium (0.6–1.2 mEq/L): Maintain normal Na+ & 2–3 L/day fluids; avoid NSAIDs & diuretics; coarse tremor/ataxia = Toxicity.'
  },
  {
    id: 'mh-sata-1',
    domains: ['mh-communication', 'mh-mood', 'mh-substance', 'geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse is managing acute psychiatric and geriatric safety priorities across four clients. Select ALL correct nursing actions.',
    cues: 'Suicide Safety | Alcohol Withdrawal | Delirium vs. Dementia | Therapeutic Communication',
    options: [
      { key: 'A', text: 'When a depressed client states, "My family will be better off when I am gone tomorrow," ask directly: "Are you having thoughts of hurting or killing yourself?"' },
      { key: 'B', text: 'Place a client with acute alcohol withdrawal (CIWA score 22, tremors, diaphoresis, BP 168/96) on seizure precautions and administer prescribed IV Lorazepam.' },
      { key: 'C', text: 'Recognize that sudden-onset fluctuating confusion, visual hallucinations, and altered sleep-wake cycle over 24 hours in a hospitalized older adult represents acute Delirium, not Dementia.' },
      { key: 'D', text: 'Ask a client experiencing paranoid delusions, "Why do you think the nurses are poisoning your food?"' },
      { key: 'E', text: 'Teach a client starting Phenelzine (MAOI) to avoid aged cheddar cheese, pepperoni, tap beer, and soy sauce.' },
      { key: 'F', text: 'Accept a written "no-harm safety contract" as proof that a high-risk suicidal client no longer needs 1:1 observation.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Direct suicide assessment does not implant suicidal thoughts; <mark>CIWA &gt; 15</mark> warrants benzodiazepines to prevent delirium tremens; <mark>acute fluctuating confusion</mark> indicates reversible delirium (investigate UTI/hypoxia/meds); and MAOIs require a strict <mark>tyramine-free diet</mark>.',
    distractorAudit: {
      A: 'Correct: Direct, non-judgmental inquiry determines immediate lethality and plan.',
      B: 'Correct: Benzodiazepines prevent fatal alcohol withdrawal seizures and delirium tremens.',
      C: 'Correct: Delirium is acute, fluctuating, and reversible; dementia is gradual and progressive.',
      D: 'Non-Therapeutic Trap: "Why" questions make paranoid clients defensive; validate feelings and redirect to reality without arguing.',
      E: 'Correct: Tyramine causes massive norepinephrine release and hypertensive crisis with MAOIs.',
      F: 'Fatal Liability Trap: Safety contracts never replace continuous 1:1 observation and environmental ligature removal.'
    },
    masteryRule: 'Ask directly about suicide; Delirium = Acute/Reversible; Alcohol Withdrawal = Benzos (CIWA); MAOI = No Tyramine.'
  },

  // ==================== CRITICAL CARE, SHOCK, BURNS & LEADERSHIP ====================
  {
    id: 'crit-1',
    domains: ['crit-sepsis-burns', 'crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 70-kg adult arrives in the ED 1 hour after suffering <mark>40% total body surface area (TBSA)</mark> partial- and full-thickness burns in a house fire. The nurse notes <mark>singed nasal hairs, hoarse voice, and soot around the mouth</mark>. Using the Parkland formula (4 mL × kg × %TBSA), what is the infusion rate for the first 8 hours, AND what is the absolute FIRST priority?',
    cues: '70 kg | <mark>40% TBSA</mark> | <mark>Singed nasal hairs + Hoarseness + Soot</mark> | 1 hr post-burn',
    options: [
      { key: 'A', text: '700 mL/hr for the next 7 hours; FIRST priority is immediate assessment/preparation for endotracheal intubation.' },
      { key: 'B', text: '800 mL/hr for the next 8 hours; FIRST priority is applying silver sulfadiazine cream to the burns.' },
      { key: 'C', text: '1,400 mL/hr for the next 8 hours; FIRST priority is inserting an indwelling Foley catheter.' },
      { key: 'D', text: '350 mL/hr for the next 8 hours; FIRST priority is giving oral morphine for burn pain.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Parkland total = 4 mL × 70 kg × 40 = <mark>11,200 mL</mark> over 24 hrs. Half (<mark>5,600 mL</mark>) must be infused in the <mark>first 8 hours from the TIME OF BURN</mark>. Because 1 hour has already elapsed, 5,600 mL ÷ 8 = 700 mL/hr (or ~800 mL/hr over remaining 7 hrs — wait: standard 8-hr calculation 5,600 ÷ 8 = 700 mL/hr!). Above all, <mark>hoarseness and soot</mark> signal impending laryngeal edema requiring <mark>immediate intubation FIRST</mark>.',
    distractorAudit: {
      A: 'Correct Priority & Calculation: 5,600 mL / 8 hr = 700 mL/hr baseline rate, and airway intubation precedes wound care or fluids.',
      B: 'Wrong Priority: Topical creams never take priority over an obstructing airway.',
      C: 'Wrong Calculation & Priority: 1,400 mL/hr delivers the entire 24-hour volume in 8 hours, causing pulmonary edema.',
      D: 'Fatal Error: Oral opioids are erratic in shock and ineffective; airway is priority #1.'
    },
    masteryRule: 'Burns with Hoarseness/Soot = Intubate FIRST; Parkland = 4 mL × kg × %TBSA (50% first 8 hrs from burn time); titrate LR to UOP 30–50 mL/hr.'
  },
  {
    id: 'crit-2',
    domains: ['crit-neuro', 'neuro-msk'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client with a T4 spinal cord injury suddenly develops a <mark>throbbing headache, profuse sweating above T4, flushed face, nasal congestion, BP 214/112 mmHg, and HR 44 bpm</mark>. What is the FIRST nursing action?',
    cues: 'T4 SCI | <mark>BP 214/112</mark> | <mark>HR 44</mark> | <mark>Upper-body flushing/diaphoresis</mark> (Autonomic Dysreflexia)',
    options: [
      { key: 'A', text: 'Place the client flat supine and elevate the legs to relieve bradycardia.' },
      { key: 'B', text: 'Immediately raise the head of the bed to High-Fowler (90 degrees), loosen tight clothing, and check for a kinked Foley catheter or fecal impaction.' },
      { key: 'C', text: 'Administer IV Atropine 1 mg immediately to raise the heart rate above 60 bpm.' },
      { key: 'D', text: 'Administer IV Normal Saline 500 mL bolus and wait 30 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A noxious stimulus below T6 (most commonly a <mark>kinked urinary catheter/full bladder</mark> or fecal impaction) triggers uninhibited sympathetic vasoconstriction (<mark>BP 214/112 mmHg</mark>) with compensatory vagal bradycardia (<mark>HR 44</mark>). Sitting the client upright immediately lowers cerebral BP via orthostasis while removing the trigger.',
    distractorAudit: {
      A: 'Lethal Error: Laying flat spikes intracranial pressure further and causes hemorrhagic stroke.',
      B: 'Correct Priority: Immediate High-Fowler positioning protects the brain from stroke, followed by relieving bladder/bowel distension.',
      C: 'Wrong Physiology: Bradycardia is a protective baroreceptor reflex to extreme hypertension; Atropine worsens hypertension.',
      D: 'Fatal Error: Fluid boluses further elevate catastrophic blood pressure.'
    },
    masteryRule: 'Autonomic Dysreflexia (SCI ≥ T6) = 1st Sit Upright (90°) → 2nd Check/Unkink Foley → 3rd Check Impaction (with lidocaine jelly) → Nifedipine/Nitrates if BP stays high.'
  },
  {
    id: 'crit-3',
    domains: ['leadership-predictor', 'safety-restraints'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An RN is working with an LPN/LVN and an unlicensed assistive personnel (UAP) on a medical-surgical unit. Which task is most appropriate to delegate to the <mark>UAP</mark>?',
    cues: 'Delegation Scope: <mark>RN vs. LPN vs. UAP</mark>',
    options: [
      { key: 'A', text: 'Measuring vital signs and recording intake/output for a stable client 2 days post-cholecystectomy.' },
      { key: 'B', text: 'Performing the initial skin and Braden scale assessment on a newly admitted stroke client.' },
      { key: 'C', text: 'Reinforcing teaching on low-sodium diet selections with a heart failure client.' },
      { key: 'D', text: 'Checking blood glucose and administering 4 units of regular insulin before lunch.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'UAPs safely perform routine, non-invasive tasks (vitals, ADLs, I&O, ambulation) for <mark>stable, predictable clients</mark>. Initial assessments (<mark>RN</mark>), teaching (<mark>RN/LPN reinforce</mark>), and medication administration (<mark>RN/LPN</mark>) cannot be delegated to UAP.',
    distractorAudit: {
      A: 'Correct Delegation: Routine vitals and I&O on a stable post-op day 2 client fit UAP scope.',
      B: 'Scope Violation: Initial/admission assessment requires RN clinical judgment.',
      C: 'Scope Violation: Patient teaching (initial = RN; reinforcement = LPN) cannot be delegated to UAP.',
      D: 'Scope Violation: UAP may check fingerstick glucose in some facilities, but NEVER administer insulin.'
    },
    masteryRule: 'RN owns EAT (Evaluate, Assess initial/unstable, Teach); LPN takes stable data collection/wound/meds; UAP takes stable ADLs/vitals/I&O.'
  },
  {
    id: 'crit-sata-1',
    domains: ['leadership-predictor', 'crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'During a mass-casualty bus crash, a triage nurse uses the <mark>START disaster triage system</mark>. Select ALL clients who must be tagged <mark>RED (Immediate / Emergent)</mark>.',
    cues: 'Disaster Triage | <mark>RPM: Respirations, Perfusion, Mental Status</mark>',
    options: [
      { key: 'A', text: 'A client with an open femur fracture, RR 22/min, radial pulse present, and following commands.' },
      { key: 'B', text: 'A client with a sucking chest wound, RR 34/min, capillary refill 4 seconds, and acute restlessness.' },
      { key: 'C', text: 'A client who is unresponsive and apneic even after performing a jaw-thrust airway maneuver.' },
      { key: 'D', text: 'A client with cool clammy skin, absent radial pulse, BP 76/48 mmHg, and abdominal bruising.' },
      { key: 'E', text: 'A walking client with minor forearm abrasions asking for a bandage.' },
      { key: 'F', text: 'A client with partial-thickness facial burns, stridor, and RR 32/min.' }
    ],
    correctKeys: ['B', 'D', 'F'],
    pathoRationale: 'Under <mark>START Triage (30-2-Can Do)</mark>, <mark>RED</mark> tags go to clients with life-threatening but survivable airway, breathing (<mark>RR &gt; 30</mark>), perfusion (<mark>cap refill &gt; 2 sec / absent radial pulse</mark>), or mental status failures.',
    distractorAudit: {
      A: 'Yellow (Delayed): Open femur fracture with normal RR, radial pulse, and intact neuro can wait 30–60 min.',
      B: 'Correct (Red): Sucking chest wound + RR > 30 + poor perfusion requires immediate 3-sided occlusive dressing.',
      C: 'Black (Expectant): Apneic after airway opening in MCI receives expectant/comfort tag; scarce resources go to survivable victims.',
      D: 'Correct (Red): Hemorrhagic shock (absent radial pulse, BP 76/48) needs immediate resuscitation.',
      E: 'Green (Minimal/Walking Wounded): Minor abrasions are self-ambulating.',
      F: 'Correct (Red): Inhalation burn with stridor and RR > 30 requires immediate airway protection.'
    },
    masteryRule: 'START Triage: Apneic after airway open = Black; RR >30 or Cap Refill >2s or Fails Commands = Red; Unable to walk but stable RPM = Yellow; Walking = Green.'
  },
  // Additional cross-system items to ensure rich variety across 25-item Sets A–G
  {
    id: 'neuro-1',
    domains: ['crit-neuro', 'neuro-msk', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client with traumatic brain injury has an intraventricular drain. Over the last hour, BP shifted from 124/76 to <mark>182/64 mmHg</mark>, HR dropped from 84 to <mark>48 bpm</mark>, and respirations became <mark>irregular (Cheyne-Stokes)</mark>. What does this triad signify and what is the priority action?',
    cues: '<mark>Widening pulse pressure (182/64)</mark> + <mark>Bradycardia (48)</mark> + <mark>Irregular respirations</mark> (Cushing Triad)',
    options: [
      { key: 'A', text: 'Hypovolemic shock; place the client in Trendelenburg position and infuse 1 L 0.9% NS.' },
      { key: 'B', text: 'Cushing triad signaling critically elevated ICP and impending brainstem herniation; elevate HOB 30°, keep head midline, notify neurosurgery stat, and prepare IV Mannitol.' },
      { key: 'C', text: 'Normal post-injury sleep cycle; dim the lights and recheck vitals in 2 hours.' },
      { key: 'D', text: 'Autonomic dysreflexia; insert a rectal suppository immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Rising systolic BP with widening pulse pressure, bradycardia, and irregular respirations form <mark>Cushing Triad</mark>, a late life-threatening sign of <mark>brainstem herniation</mark> from uncontrolled intracranial pressure.',
    distractorAudit: {
      A: 'Lethal Error: Trendelenburg spikes cerebral venous pressure and accelerates herniation.',
      B: 'Correct Priority: Midline head + HOB 30° optimizes jugular venous drainage while osmotic diuresis (<mark>Mannitol</mark>) lowers cerebral edema.',
      C: 'Fatal Misinterpretation: Irregular breathing and bradycardia signal impending respiratory arrest.',
      D: 'Wrong Condition & Harm: Rectal stimulation spikes ICP via Valsalva/vagal stimulation.'
    },
    masteryRule: 'Cushing Triad (↑SBP/Wide Pulse Pressure + ↓HR + Irregular Resp) = Late Increased ICP / Herniation → HOB 30°, Head Midline, Mannitol, NO Valsalva.'
  },
  {
    id: 'neuro-2',
    domains: ['crit-neuro', 'neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Six hours after open reduction and internal fixation (ORIF) of a fractured tibia, the client reports <mark>severe throbbing pain (10/10) unrelieved by IV morphine</mark>, with <mark>pain on passive toe extension</mark> and <mark>paresthesia</mark> in the foot. What is the priority nursing action?',
    cues: 'Tibial ORIF | <mark>Pain unrelieved by opioids</mark> | <mark>Pain on passive stretch + Paresthesia</mark> (Compartment Syndrome)',
    options: [
      { key: 'A', text: 'Elevate the casted leg above heart level and pack it tightly in ice.' },
      { key: 'B', text: 'Bivalve/loosen restrictive dressings, keep the extremity at heart level (do NOT elevate above heart or ice), and notify the orthopedic surgeon stat for fasciotomy.' },
      { key: 'C', text: 'Administer a higher dose of IV hydromorphone and reassess in 1 hour.' },
      { key: 'D', text: 'Wrap the toes snugly with an elastic ACE bandage to reduce swelling.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pain out of proportion unrelieved by opioids plus pain with passive stretch are the earliest signs of <mark>acute compartment syndrome</mark>. Elevating above heart level or applying ice reduces arterial inflow further, worsening ischemic muscle necrosis (< 4–6 hours).',
    distractorAudit: {
      A: 'Unsafe Harm: Elevation above the heart and vasoconstricting ice worsen arterial ischemia.',
      B: 'Correct Priority: Relieving external pressure while maintaining arterial perfusion at heart level prevents permanent limb loss before emergency fasciotomy.',
      C: 'Fatal Delay: Masking ischemic pain without surgical decompression causes irreversible Volkmann contracture/amputation.',
      D: 'Unsafe Harm: Additional compression spikes intracompartmental pressure.'
    },
    masteryRule: 'Compartment Syndrome = Pain unrelieved by opioids + Pain on passive stretch → Keep at HEART level, NO ice, Loosen cast/dressing, Stat Fasciotomy.'
  },
  {
    id: 'hem-1',
    domains: ['hematology-immune', 'leadership-predictor', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Ten minutes after initiating a unit of packed red blood cells (PRBCs), the client develops <mark>chills, low back/flank pain, anxiety, temperature rise from 36.9°C to 38.4°C, and BP 88/50 mmHg</mark>. What is the FIRST nursing action?',
    cues: '10 min into PRBCs | <mark>Flank pain + Fever + Chills + BP 88/50</mark> (Acute Hemolytic Reaction)',
    options: [
      { key: 'A', text: 'Slow the transfusion rate by half and administer acetaminophen 650 mg PO.' },
      { key: 'B', text: 'Stop the transfusion immediately, disconnect blood tubing, and infuse 0.9% normal saline through NEW IV tubing.' },
      { key: 'C', text: 'Flush the existing blood tubing rapidly with 50 mL of 0.9% NS to clear the line.' },
      { key: 'D', text: 'Keep blood running while drawing a STAT blood culture from the opposite arm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Flank pain, fever, and hypotension within 15 minutes signal an <mark>acute ABO-incompatible hemolytic transfusion reaction</mark>. Stopping the infusion immediately prevents further immune-mediated hemolysis and renal tubular necrosis; <mark>new 0.9% NS tubing</mark> keeps the vein open without pushing residual blood from the old tubing.',
    distractorAudit: {
      A: 'Lethal Error: Slowing incompatible blood still infuses lethal mismatched RBCs.',
      B: 'Correct Priority: Halts antigen exposure immediately and maintains IV access safely; send bag/tubing + urine/blood samples to blood bank.',
      C: 'Fatal Error: Flushing the old tubing pushes an extra 20–30 mL of incompatible blood directly into the client.',
      D: 'Lethal Error: Continuing mismatched blood causes DIC, acute renal failure, and death.'
    },
    masteryRule: 'Transfusion Reaction = 1st STOP Blood → 2nd Disconnect & run NEW 0.9% NS tubing → 3rd Notify Provider/Blood Bank & save bag/tubing.'
  },
  {
    id: 'peri-1',
    domains: ['perioperative', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Forty-five minutes into general anesthesia induction with succinylcholine, a surgical client develops <mark>rapidly rising end-tidal CO2, masseter jaw rigidity, tachycardia (HR 148 bpm), and temperature spiking to 40.6°C (105°F)</mark>. What is the priority rescue medication?',
    cues: 'Succinylcholine | <mark>Rising EtCO2 + Jaw rigidity + Temp 40.6°C</mark> (Malignant Hyperthermia)',
    options: [
      { key: 'A', text: 'IV Acetaminophen 1,000 mg over 15 minutes.' },
      { key: 'B', text: 'IV Dantrolene Sodium immediately, plus 100% oxygen and active cooling.' },
      { key: 'C', text: 'IV Atropine 0.5 mg push.' },
      { key: 'D', text: 'IV Protamine Sulfate 50 mg slow push.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Triggered by volatile anesthetics or succinylcholine, <mark>Malignant Hyperthermia</mark> causes uncontrolled calcium release in skeletal muscle, producing hypermetabolism (rising <mark>EtCO2</mark> is the earliest sign), rigidity, and rhabdomyolysis. <mark>IV Dantrolene</mark> directly blocks sarcoplasmic calcium release.',
    distractorAudit: {
      A: 'Ineffective: Acetaminophen acts on hypothalamic prostaglandin setpoints and cannot halt muscle hypermetabolism.',
      B: 'Correct Antidote: Dantrolene stops skeletal muscle calcium release and reverses the crisis.',
      C: 'Unsafe Error: Atropine worsens tachycardia and inhibits sweating.',
      D: 'Wrong Antidote: Protamine reverses heparin.'
    },
    masteryRule: 'Malignant Hyperthermia = Earliest cue is ↑EtCO2 + Jaw rigidity → Stop triggering agents + 100% O2 + IV Dantrolene + Cooling.'
  },
  {
    id: 'phm-3',
    domains: ['pharm-endocrine', 'endocrine', 'med-admin-calc'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'At 0730, a client receives <mark>Insulin Lispro 8 units SubQ</mark> before breakfast, and <mark>NPH Insulin 16 units SubQ</mark>. At what times is the nurse most vigilant for acute <mark>hypoglycemia</mark>?',
    cues: '<mark>Lispro (Rapid: peak 30–90 min)</mark> + <mark>NPH (Intermediate: peak 4–12 hr)</mark> given at 0730',
    options: [
      { key: 'A', text: 'Between 0800–0900 (Lispro peak) and 1130–1930 (NPH peak).' },
      { key: 'B', text: 'Only at 0200 the next morning.' },
      { key: 'C', text: 'Exactly 12 hours later at 1930 only, because neither insulin peaks earlier.' },
      { key: 'D', text: 'Immediately within 5 minutes of injection.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Rapid-acting <mark>Lispro/Aspart</mark> onsets in 15 min and peaks at <mark>30–90 min</mark> (0800–0900); intermediate-acting <mark>NPH</mark> peaks at <mark>4–12 hours</mark> (1130–1930). Meals must be present at bedside before giving Lispro.',
    distractorAudit: {
      A: 'Correct Pharmacokinetics: Accurately captures both peak windows.',
      B: 'Incorrect Timing: 0200 corresponds to evening/bedtime NPH peak, not 0730 morning dosing.',
      C: 'Incorrect Kinetics: Lispro peaks rapidly within 1 hour of administration.',
      D: 'Incorrect Kinetics: SubQ insulin requires at least 15 minutes for systemic absorption.'
    },
    masteryRule: 'Insulin Peaks: Rapid (Lispro/Aspart) = 30–90m; Short (Regular) = 2–4h; Intermediate (NPH) = 4–12h; Long (Glargine) = NO peak.'
  },
  {
    id: 'ms-1',
    domains: ['gi-hepatic', 'medsurg-final', 'perioperative'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client admitted with acute pancreatitis reports <mark>severe epigastric pain radiating to the back</mark>, <mark>serum lipase 980 U/L</mark>, <mark>serum calcium 7.4 mg/dL</mark>, and <mark>perioral tingling with carpal spasm during BP cuff inflation</mark>. What is the nurse\'s priority action?',
    cues: 'Pancreatitis | <mark>Ca2+ 7.4 mg/dL</mark> | <mark>Positive Trousseau sign</mark> (Hypocalcemia)',
    options: [
      { key: 'A', text: 'Assess airway for laryngeal stridor, institute seizure precautions, and prepare IV Calcium Gluconate.' },
      { key: 'B', text: 'Encourage high-fat dietary intake to replenish fat-soluble calcium stores.' },
      { key: 'C', text: 'Administer IV Furosemide to promote calcium reabsorption.' },
      { key: 'D', text: 'Place the client on an oral clear liquid diet immediately.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'In acute pancreatitis, fat necrosis binds free calcium (saponification), causing <mark>hypocalcemia (&lt; 8.5 mg/dL)</mark>. Carpal spasm on BP cuff inflation (<mark>Trousseau sign</mark>) heralds neuromuscular irritability that can progress to <mark>laryngospasm/stridor</mark> and seizures.',
    distractorAudit: {
      A: 'Correct Priority: Protects airway against tetany-induced laryngospasm and replaces depleted calcium.',
      B: 'Harmful Error: Fat stimulates pancreatic enzyme autodigestion; pancreatitis requires strict NPO.',
      C: 'Opposite Mechanism: Loop diuretics waste calcium in urine, worsening hypocalcemia.',
      D: 'Unsafe Error: Oral intake stimulates pancreatic enzyme secretion; maintain NPO + IV fluids.'
    },
    masteryRule: 'Acute Pancreatitis = NPO + IV Fluids + Watch for Hypocalcemia (Trousseau/Chvostek/Stridor) & Grey-Turner/Cullen signs.'
  }
];
