// Extended Clinical Question Bank (15 additional distinct scenarios across Endocrine, Peds, Vent, Psych, Calc, Legal & Med-Surg)

export const QUESTION_BANK_CLINICAL = [
  {
    id: 'clin-1',
    domains: ['endocrine', 'crit-endocrine', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with untreated Graves disease is admitted after a motor vehicle crash with <mark>temperature 40.4°C (104.7°F), HR 156 bpm, BP 188/94 mmHg, severe agitation, and pulmonary crackles</mark>. Which medication order should the nurse anticipate FIRST to rapidly block sympathetic cardiac collapse?',
    cues: 'Graves Disease + Trauma | <mark>Temp 40.4°C + HR 156 + Agitation</mark> (Thyroid Storm)',
    options: [
      { key: 'A', text: 'Propranolol (or Esmolol) IV + Propylthiouracil (PTU), followed 1 hour later by Potassium Iodide (Lugol solution).' },
      { key: 'B', text: 'Aspirin 650 mg PO to rapidly lower the 40.4°C fever.' },
      { key: 'C', text: 'Levothyroxine 100 mcg IV push.' },
      { key: 'D', text: 'Apply a hypothermia blanket and administer Lugol solution BEFORE PTU.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Thyroid storm causes massive catecholamine sensitivity and thyroid hormone release. <mark>Beta blockers (Propranolol/Esmolol)</mark> immediately protect the heart from fatal tachyarrhythmias, <mark>PTU</mark> blocks new hormone synthesis + peripheral T4→T3 conversion, and <mark>Lugol iodine</mark> is given ≥ 1 hour AFTER PTU to block release.',
    distractorAudit: {
      A: 'Correct Sequence: Beta-blocker stabilizes HR/BP immediately, PTU stops synthesis, and iodine follows 1 hour later.',
      B: 'Contraindicated Harm: Salicylates (Aspirin) displace thyroid hormone from binding proteins, worsening thyroid storm (use Acetaminophen).',
      C: 'Fatal Error: Levothyroxine adds more thyroid hormone to an already toxic storm.',
      D: 'Wrong Sequence: Giving iodine BEFORE PTU provides raw substrate for the thyroid to synthesize even more thyroid hormone.'
    },
    masteryRule: 'Thyroid Storm = Beta-Blocker + PTU FIRST → Iodine 1 hr LATER + Acetaminophen (NEVER Aspirin).'
  },
  {
    id: 'clin-2',
    domains: ['endocrine', 'crit-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with Addison disease develops gastroenteritis and stops taking oral prednisone for 3 days. In the ED, vital signs show <mark>BP 74/42 mmHg, HR 128 bpm, Na+ 124 mEq/L, K+ 6.1 mEq/L, and blood glucose 52 mg/dL</mark>. What is the priority treatment?',
    cues: 'Stopped Steroids | <mark>BP 74/42 + Na+ 124 + K+ 6.1 + BG 52</mark> (Addisonian Crisis)',
    options: [
      { key: 'A', text: 'Administer IV Hydrocortisone (Solu-Cortef), rapid 0.9% NS + D5W infusion, and monitor cardiac telemetry.' },
      { key: 'B', text: 'Administer IV Regular Insulin without dextrose and restrict sodium.' },
      { key: 'C', text: 'Administer oral Spironolactone 50 mg to balance potassium.' },
      { key: 'D', text: 'Place the client on a low-potassium oral diet and recheck BP in 4 hours.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Abrupt steroid withdrawal precipitates <mark>Addisonian (adrenal) crisis</mark>—deficient cortisol and aldosterone cause refractory hypovolemic shock, <mark>hyponatremia, hyperkalemia, and hypoglycemia</mark>. Immediate <mark>IV Hydrocortisone</mark> + <mark>0.9% NS/D5</mark> restores vascular tone and glucose.',
    distractorAudit: {
      A: 'Correct Priority: Replaces missing glucocorticoids/mineralocorticoids and reverses shock + hypoglycemia.',
      B: 'Fatal Error: Insulin without dextrose crashes BG 52 mg/dL into hypoglycemic coma.',
      C: 'Fatal Error: Spironolactone is potassium-sparing and worsens life-threatening hyperkalemia (K+ 6.1).',
      D: 'Fatal Delay: BP 74/42 requires immediate IV resuscitation.'
    },
    masteryRule: 'Addisonian Crisis = "3 Hs + Low BP": Hyponatremia, Hyperkalemia, Hypoglycemia, Hypotension → IV Hydrocortisone + 0.9% NS + D5.'
  },
  {
    id: 'clin-3',
    domains: ['crit-resp-vent', 'respiratory'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An ICU nurse responds to a <mark>low-pressure ventilator alarm</mark> on a mechanically ventilated client with ARDS. Using the <mark>DOPE mnemonic</mark>, which finding explains a sudden low-pressure / low-exhaled-volume alarm?',
    cues: 'Ventilator <mark>Low-Pressure Alarm</mark> | <mark>DOPE</mark>',
    options: [
      { key: 'A', text: 'Thick secretions obstructing the endotracheal tube or client biting the tube.' },
      { key: 'B', text: 'Tubing disconnection, cuff leak around the ETT, or accidental extubation.' },
      { key: 'C', text: 'Kinked ventilator tubing or water condensation pooling in the circuit.' },
      { key: 'D', text: 'Acute bronchospasm or worsening pulmonary edema.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>low-pressure alarm</mark> indicates air is escaping the circuit (loss of resistance), caused by <mark>tubing disconnection, ETT cuff leak, or extubation</mark>. By contrast, high-pressure alarms signal resistance (secretions, biting, kinked tubing, bronchospasm, pneumothorax).',
    distractorAudit: {
      A: 'High-Pressure Trap: Secretions and tube biting increase airway resistance, triggering the HIGH-pressure alarm.',
      B: 'Correct Cause: Disconnection or cuff leak drops circuit pressure, triggering the LOW-pressure alarm.',
      C: 'High-Pressure Trap: Kinks and water in tubing obstruct flow and raise circuit pressure.',
      D: 'High-Pressure Trap: Stiff lungs and bronchospasm trigger HIGH-pressure alarms.'
    },
    masteryRule: 'Vent Alarms: HIGH Pressure = Obstruction/Resistance (suction, bite block, unkink, pneumo); LOW Pressure = Leak/Disconnection (reattach/cuff).'
  },
  {
    id: 'clin-4',
    domains: ['med-admin-calc', 'pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A provider orders <mark>Vancomycin 1,000 mg in 250 mL 0.9% NS</mark> to infuse over <mark>2 hours</mark> via gravity tubing with a drop factor of <mark>15 gtt/mL</mark>. What is the correct manual drip rate (gtt/min)?',
    cues: 'Volume: <mark>250 mL</mark> | Time: <mark>120 min</mark> | Drop factor: <mark>15 gtt/mL</mark>',
    options: [
      { key: 'A', text: '16 gtt/min' },
      { key: 'B', text: '31 gtt/min' },
      { key: 'C', text: '63 gtt/min' },
      { key: 'D', text: '125 gtt/min' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Formula: (Total Volume mL × Drop Factor gtt/mL) ÷ Total Minutes = (250 × 15) ÷ 120 = 3,750 ÷ 120 = <mark>31.25 → 31 gtt/min</mark>. Infusing over 2 hours prevents rate-related Red Man Syndrome.',
    distractorAudit: {
      A: 'Calculation Trap: 16 gtt/min under-infuses by half (takes 4 hours).',
      B: 'Correct Calculation: (250 × 15) / 120 = 31.25, rounded to nearest whole drop = 31 gtt/min.',
      C: 'Calculation Trap: 63 gtt/min infuses in 1 hour, increasing Red Man Syndrome risk.',
      D: 'Calculation Trap: 125 mL/hr is the pump rate, not the gravity gtt/min rate.'
    },
    masteryRule: 'Gravity Drip Rate: (Volume mL × Drop Factor) ÷ Time in Minutes = gtt/min (round to nearest whole drop).'
  },
  {
    id: 'clin-sata-1',
    domains: ['perioperative', 'mobility-skin', 'vital-signs-assessment'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A nurse is teaching a preoperative client scheduled for open abdominal surgery tomorrow about preventing post-operative complications. Select ALL accurate nursing instructions.',
    cues: 'Pre-Op Teaching | <mark>Atelectasis, DVT, & Informed Consent Safety</mark>',
    options: [
      { key: 'A', text: 'Use the incentive spirometer 10 times every hour while awake by inhaling slowly and deeply, holding for 3–5 seconds.' },
      { key: 'B', text: 'Splint the abdominal incision firmly with a folded pillow or blanket before coughing.' },
      { key: 'C', text: 'Place a pillow tightly beneath the knees continuously in bed to relieve back strain.' },
      { key: 'D', text: 'Perform ankle pumps and calf flexion exercises hourly while in bed and ambulate early as ordered.' },
      { key: 'E', text: 'Sign the surgical informed consent form before receiving any preoperative opioid or sedative.' },
      { key: 'F', text: 'Blow forcefully into the incentive spirometer mouthpiece as hard as possible to raise the piston.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Slow, sustained deep inspiration on an <mark>incentive spirometer</mark> opens collapsed alveoli; splinting protects incisions; ankle pumps prevent venous stasis/DVT; and informed consent requires an alert, unmedicated mind.',
    distractorAudit: {
      A: 'Correct: Slow sustained inhalation maximizes alveolar recruitment.',
      B: 'Correct: Reduces incisional tension and encourages effective deep coughing.',
      C: 'DVT Hazard: Pillows under the knees compress popliteal veins and promote DVT.',
      D: 'Correct: Activates calf muscle venous pump.',
      E: 'Correct Legal Rule: Opioids/benzodiazepines invalidate legal informed consent.',
      F: 'Technique Error: Incentive spirometry requires slow INHALATION, never blowing/exhaling.'
    },
    masteryRule: 'Incentive Spirometer = Slow Deep INHALE (hold 3–5 sec) 10×/hr; NO pillows under knees (DVT risk); Consent BEFORE sedatives.'
  },
  {
    id: 'clin-5',
    domains: ['peds-resp-cardiac', 'peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 3-year-old child presents with <mark>5 days of high fever (39.6°C) unresponsive to antipyretics, bilateral non-purulent conjunctivitis, cracked red lips, a "strawberry tongue," and swollen peeling palms and soles</mark>. What is the priority therapy to prevent long-term cardiac sequelae?',
    cues: 'Fever ≥ 5 days + <mark>Strawberry tongue + Desquamating palms</mark> (Kawasaki Disease)',
    options: [
      { key: 'A', text: 'High-dose IV Immunoglobulin (IVIG) and high-dose Aspirin.' },
      { key: 'B', text: 'Oral Amoxicillin for 10 days and strict bedrest only.' },
      { key: 'C', text: 'Immediate administration of MMR and Varicella live vaccines.' },
      { key: 'D', text: 'Continuous cold water immersion baths.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Kawasaki Disease</mark> causes systemic medium-vessel vasculitis targeting the <mark>coronary arteries</mark>. Administering <mark>IVIG</mark> within 10 days plus <mark>high-dose Aspirin</mark> sharply reduces the risk of fatal coronary artery aneurysms.',
    distractorAudit: {
      A: 'Correct Standard of Care: Prevents coronary artery aneurysms and thrombosis.',
      B: 'Ineffective: Kawasaki is an immune vasculitis, not strep pharyngitis.',
      C: 'Contraindicated Timing: Live vaccines (MMR/Varicella) are ineffective for 11 months after IVIG and Varicella + Aspirin risks Reye syndrome.',
      D: 'Harmful Error: Cold immersion induces shivering and vasoconstriction.'
    },
    masteryRule: 'Kawasaki Disease = IVIG + High-Dose Aspirin (prevents coronary aneurysms); defer live vaccines for 11 months post-IVIG.'
  },
  {
    id: 'clin-6',
    domains: ['mh-substance', 'mh-communication'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Thirty-six hours after his last alcoholic drink, a client exhibits <mark>coarse tremors, diaphoresis, visual hallucinations ("bugs on the wall"), HR 128 bpm, and BP 178/102 mmHg</mark>. Along with IV benzodiazepines, which vitamin deficiency must be corrected BEFORE giving IV dextrose?',
    cues: '36h Alcohol Withdrawal | <mark>Visual hallucinations + Autonomic surge</mark> | <mark>Wernicke Encephalopathy Risk</mark>',
    options: [
      { key: 'A', text: 'Thiamine (Vitamin B1) IV/IM.' },
      { key: 'B', text: 'Vitamin K IM.' },
      { key: 'C', text: 'Ascorbic Acid (Vitamin C) PO.' },
      { key: 'D', text: 'Folic Acid alone without Thiamine.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Chronic alcohol use depletes <mark>Thiamine (Vitamin B1)</mark>, an essential cofactor for glucose metabolism. Infusing IV dextrose before replenishing Thiamine precipitates acute <mark>Wernicke-Korsakoff encephalopathy</mark> (ataxia, ophthalmoplegia, permanent amnesia).',
    distractorAudit: {
      A: 'Correct Priority: Thiamine ("Banana Bag") must precede or accompany dextrose in malnourished/alcoholic clients.',
      B: 'Wrong Indication: Vitamin K treats coagulopathy/warfarin excess, not Wernicke.',
      C: 'Wrong Indication: Vitamin C does not prevent Wernicke encephalopathy.',
      D: 'Incomplete/Unsafe: Folate helps macrocytic anemia, not acute thiamine-dependent cerebral metabolism.'
    },
    masteryRule: 'Alcohol Withdrawal = Benzos (Lorazepam/Chlordiazepoxide via CIWA) + Thiamine (B1) BEFORE IV Dextrose.'
  },
  {
    id: 'clin-7',
    domains: ['pharm-cv', 'hematology-immune'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client taking <mark>Warfarin 5 mg PO daily</mark> for atrial fibrillation has a morning <mark>INR of 4.6</mark> with <mark>bleeding gums and epistaxis</mark>. What is the nurse\'s priority action?',
    cues: 'Warfarin | <mark>INR 4.6 (Target 2.0–3.0)</mark> | <mark>Active mucosal bleeding</mark>',
    options: [
      { key: 'A', text: 'Hold Warfarin, notify the provider, and prepare to administer Vitamin K (Phytonadione).' },
      { key: 'B', text: 'Administer Warfarin at half dose today and give Protamine Sulfate.' },
      { key: 'C', text: 'Instruct the client to eat 3 servings of raw spinach and take today\'s Warfarin dose.' },
      { key: 'D', text: 'Continue Warfarin and schedule a repeat INR in 14 days.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Target INR for atrial fibrillation is <mark>2.0–3.0</mark>. An INR of <mark>4.6 with active bleeding</mark> requires holding Warfarin immediately and administering the antidote <mark>Vitamin K</mark> (plus FFP/PCC if hemorrhage is life-threatening).',
    distractorAudit: {
      A: 'Correct Action: Stops anticoagulation and restores Vitamin K-dependent clotting factors (II, VII, IX, X).',
      B: 'Wrong Antidote & Harm: Protamine reverses Heparin, and any Warfarin worsens bleeding.',
      C: 'Unsafe Trap: Dietary vitamin K is unpredictable and taking Warfarin contradicts reversal.',
      D: 'Fatal Delay: Active bleeding with INR 4.6 risks intracranial or GI hemorrhage.'
    },
    masteryRule: 'Warfarin Target INR = 2.0–3.0 (2.5–3.5 mechanical valve); Antidote = Vitamin K; Keep leafy green Vitamin K intake CONSISTENT (not zero).'
  },
  {
    id: 'clin-8',
    domains: ['leadership-predictor', 'mh-communication', 'geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse mistakenly administers <mark>Metoprolol 50 mg</mark> instead of the ordered 25 mg to a client. After immediately assessing the client\'s BP and HR and notifying the provider, what should the nurse document in the client\'s medical record?',
    cues: 'Medication Error | <mark>Medical Record vs. Incident Report</mark>',
    options: [
      { key: 'A', text: 'Record the medication/dose given, vital signs, provider notification, and clinical interventions; complete the facility incident report separately WITHOUT mentioning the incident report in the chart.' },
      { key: 'B', text: 'Chart: "Error occurred; incident report filed and risk management notified."' },
      { key: 'C', text: 'Document only in the incident report and omit the 50 mg administration from the MAR.' },
      { key: 'D', text: 'Chart that the pharmacy stocked the wrong bin and blamed the night shift.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Objective factual clinical events (dose given, assessment, provider notification, response) belong in the permanent medical record. <mark>Incident reports are internal quality/risk tools</mark> and must NEVER be placed in or referenced in the patient chart (referencing removes legal peer-review protection).',
    distractorAudit: {
      A: 'Correct Legal & Clinical Standard: Maintains chart accuracy and protects quality-assurance privilege.',
      B: 'Legal Trap: Never write "incident report filed" inside the patient chart.',
      C: 'Falsification Violation: Omitting the actual dose administered endangers subsequent clinicians.',
      D: 'Unprofessional Trap: Never chart blame or speculation in clinical documentation.'
    },
    masteryRule: 'Incident Reports = Assess client FIRST → Notify Provider → Chart objective facts ONLY → File Incident Report separately (NEVER mention it in chart).'
  },
  {
    id: 'clin-sata-2',
    domains: ['oxygenation-airway', 'vital-signs-assessment', 'elimination'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A nurse is caring for a client receiving <mark>continuous enteral tube feeding via a nasogastric (NG) tube</mark> and <mark>oxygen via nasal cannula</mark>. Select ALL essential safety interventions to prevent aspiration and infection.',
    cues: 'Continuous NG Tube Feeding | Aspiration & Line Safety',
    options: [
      { key: 'A', text: 'Maintain the head of the bed elevated at least 30° to 45° continuously during feedings.' },
      { key: 'B', text: 'Verify initial tube placement by abdominal X-ray before starting feedings, and check pH/external tube marking prior to intermittent checks.' },
      { key: 'C', text: 'Mix crushed extended-release (ER) antihypertensive tablets directly into the enteral formula bag.' },
      { key: 'D', text: 'Flush the feeding tube with 30 mL of water before and after each medication administration.' },
      { key: 'E', text: 'Hang no more than a 4-hour supply of open enteral formula at room temperature to prevent bacterial overgrowth.' },
      { key: 'F', text: 'Lay the client completely flat supine during bolus feedings to aid gastric emptying.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Preventing aspiration pneumonia requires HOB <mark>30°–45°</mark> and radiographic confirmation of tip placement; flushing prevents tube clogging; and limiting open formula hang time to <mark>4 hours</mark> prevents bacterial gastroenteritis.',
    distractorAudit: {
      A: 'Correct: Gravity prevents gastroesophageal reflux and aspiration.',
      B: 'Correct: X-ray is gold standard for initial placement; pH ≤ 5.5 and cm mark verify ongoing placement (auscultation air bolus is unreliable).',
      C: 'Fatal Medication Trap: NEVER crush extended-release/enteric-coated tablets (causes immediate overdose) and NEVER mix meds into the feeding bag.',
      D: 'Correct: Prevents drug-formula interactions and maintains tube patency.',
      E: 'Correct: Open formula spoils rapidly at room temperature.',
      F: 'Aspiration Hazard: Supine positioning during enteral feeding causes immediate regurgitation and aspiration.'
    },
    masteryRule: 'NG Feeding Safety: HOB ≥ 30–45° + X-ray initial check + Flush 30 mL pre/post meds + NEVER crush ER/EC tabs + 4h max open formula.'
  },
  {
    id: 'clin-9',
    domains: ['pharm-ans', 'pharm-cns', 'geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with Myasthenia Gravis is brought to the ED with <mark>severe muscle weakness, dysphagia, and impending respiratory failure</mark>. How does the nurse differentiate a <mark>Myasthenic Crisis</mark> (under-medication) from a <mark>Cholinergic Crisis</mark> (Pyridostigmine overdose)?',
    cues: 'Myasthenia Gravis | <mark>Severe weakness + Respiratory failure</mark> | <mark>SLUDGE cues vs. Dry strength</mark>',
    options: [
      { key: 'A', text: 'Cholinergic crisis presents with excessive muscarinic secretions (SLUDGE: salivation, lacrimation, diarrhea, miosis, bradycardia) and improves with Atropine.' },
      { key: 'B', text: 'Myasthenic crisis causes pinpoint pupils and profuse watery diarrhea.' },
      { key: 'C', text: 'Both crises are treated identically by administering high-dose IV Pyridostigmine.' },
      { key: 'D', text: 'Cholinergic crisis requires immediate IV Potassium Chloride bolus.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Excess acetylcholinesterase inhibitor (Pyridostigmine/Neostigmine) floods muscarinic receptors, producing <mark>SLUDGE</mark> (Salivation, Lacrimation, Urination, Diarrhea, GI cramps, Emesis) + bradycardia (<mark>Cholinergic Crisis</mark> → hold meds, give <mark>Atropine</mark>). Under-dosing (<mark>Myasthenic Crisis</mark>) lacks SLUDGE and improves with Tensilon/Pyridostigmine. Airway support is #1 in both.',
    distractorAudit: {
      A: 'Correct Differentiation: SLUDGE + miosis + bradycardia identify cholinergic excess treated with Atropine.',
      B: 'Reversed Cues: Miosis and diarrhea belong to cholinergic crisis, not myasthenic under-dosing.',
      C: 'Fatal Error: Giving Pyridostigmine in cholinergic crisis worsens depolarizing blockade and secretions.',
      D: 'Wrong Intervention: Potassium does not reverse cholinergic toxicity.'
    },
    masteryRule: 'MG Crises: Airway/Ventilation FIRST in both! Cholinergic Crisis = SLUDGE + Bradycardia → Atropine; Myasthenic Crisis = Missed dose/infection → Pyridostigmine.'
  },
  {
    id: 'clin-10',
    domains: ['renal', 'crit-renal', 'fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client recovering from septic shock develops acute tubular necrosis (ATN) and enters the <mark>oliguric phase of Acute Kidney Injury (AKI)</mark> with <mark>UOP 15 mL/hr, BUN 58 mg/dL, Creatinine 4.1 mg/dL, and K+ 5.9 mEq/L</mark>. Which finding signals transition into the <mark>diuretic phase</mark>?',
    cues: 'AKI Oliguric Phase | <mark>UOP 15 mL/hr + K+ 5.9</mark> → <mark>Diuretic Phase</mark>',
    options: [
      { key: 'A', text: 'Urine output suddenly increases to 3–5 L/day with rising risk of hypovolemia, hypokalemia, and hyponatremia.' },
      { key: 'B', text: 'Complete anuria (< 50 mL/24h) paired with serum K+ 7.0 mEq/L.' },
      { key: 'C', text: 'Immediate normalization of BUN and Creatinine within 2 hours.' },
      { key: 'D', text: 'Development of severe pulmonary edema and weight gain of 5 kg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'When injured renal tubules begin regenerating, they cannot yet concentrate urine, causing massive osmotic/tubular diuresis (<mark>3–5 L/day</mark>). During the <mark>diuretic phase</mark>, the nurse shifts focus from fluid overload/hyperkalemia to preventing <mark>dehydration, hypotension, and hypokalemia</mark>.',
    distractorAudit: {
      A: 'Correct Physiology: Classic diuretic phase rebound; replace fluids and monitor falling K+/Na+.',
      B: 'Oliguric/Anuric Phase: Indicates worsening tubular necrosis, not recovery.',
      C: 'Incorrect Timeline: BUN/Cr remain elevated early in the diuretic phase and normalize later in the recovery phase.',
      D: 'Oliguric Overload: Pulmonary edema occurs during oliguria, not diuresis.'
    },
    masteryRule: 'AKI Phases: Oliguric (< 400 mL/day → Hyperkalemia + Fluid Overload) → Diuretic (3–5 L/day → Hypokalemia + Dehydration) → Recovery.'
  }
];
