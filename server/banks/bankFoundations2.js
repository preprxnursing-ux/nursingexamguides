// Foundations Units 6-10 Question Bank (Medication Admin/Calc, Oxygenation/Airway, Elimination, Fluid/Electrolytes, Foundations Final)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_FOUNDATIONS_2 = [
  // ==================== DOMAIN 6: med-admin-calc (17 Single + 5 SATA = 22 new; +3 existing = 25 total) ====================
  {
    id: 'fn-mc-01',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A provider orders <mark>ceftriaxone 1 g in 100 mL 0.9% NS</mark> to infuse IV over <mark>30 minutes</mark>. What rate (in mL/hr) should the nurse program on the electronic infusion pump?',
    cues: 'IV Pump Rate | <mark>100 mL / 0.5 hr</mark>',
    options: [
      { key: 'A', text: '50 mL/hr' },
      { key: 'B', text: '100 mL/hr' },
      { key: 'C', text: '<mark>200 mL/hr</mark>' },
      { key: 'D', text: '300 mL/hr' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Electronic pump rate = Total Volume (mL) ÷ Time (hours): <mark>100 mL ÷ 0.5 hr = 200 mL/hr</mark>.',
    distractorAudit: {
      A: 'Reversed Math Error: Dividing 100 × 0.5 under-infuses over 2 hours.',
      B: '1-Hour Confusion: 100 mL/hr infuses over 60 minutes, not 30.',
      C: 'Correct Calculation: 100 mL over 0.5 hr = 200 mL/hr.',
      D: 'Over-Infusion Risk: 300 mL/hr completes in 20 minutes.'
    },
    masteryRule: 'Pump mL/hr = Volume (mL) ÷ Hours (30 min = 0.5 hr, 15 min = 0.25 hr).'
  },
  {
    id: 'fn-mc-02',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Order: <mark>Heparin sodium 1,200 units/hr</mark> continuous IV infusion. Pharmacy supplies <mark>25,000 units in 500 mL D5W</mark>. What pump rate (mL/hr) delivers the prescribed hourly dose?',
    cues: 'High-Alert Heparin Infusion | <mark>25,000 units / 500 mL = 50 units/mL</mark>',
    options: [
      { key: 'A', text: '12 mL/hr' },
      { key: 'B', text: '<mark>24 mL/hr</mark>' },
      { key: 'C', text: '48 mL/hr' },
      { key: 'D', text: '50 mL/hr' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Concentration = 25,000 units ÷ 500 mL = <mark>50 units/mL</mark>. Hourly rate = 1,200 units/hr ÷ 50 units/mL = <mark>24 mL/hr</mark>.',
    distractorAudit: {
      A: 'Under-Anticoagulation Error: 12 mL/hr delivers only 600 units/hr (clot expansion risk).',
      B: 'Correct Dose: 24 mL/hr × 50 units/mL = 1,200 units/hr.',
      C: 'Double-Dose Hemorrhage: 48 mL/hr delivers 2,400 units/hr.',
      D: 'Concentration Trap: 50 is units per mL, not mL/hr.'
    },
    masteryRule: 'IV Drip Calculation: (Ordered Dose/hr ÷ Bag Concentration [Units/mL]) = mL/hr + Two-RN Double-Check.'
  },
  {
    id: 'fn-mc-03',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A pediatric client weighing <mark>44 lb</mark> is prescribed <mark>amoxicillin 40 mg/kg/day divided every 8 hours</mark>. Pharmacy dispenses <mark>250 mg/5 mL</mark> suspension. How many mL should the nurse administer per dose?',
    cues: 'Weight-Based Dosing | <mark>44 lb = 20 kg • 40 mg/kg/day ÷ 3 doses</mark>',
    options: [
      { key: 'A', text: '2.7 mL per dose' },
      { key: 'B', text: '<mark>5.3 mL per dose</mark>' },
      { key: 'C', text: '16 mL per dose' },
      { key: 'D', text: '8 mL per dose' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Weight: 44 lb ÷ 2.2 = <mark>20 kg</mark>. Daily total: 20 kg × 40 mg = <mark>800 mg/day</mark>. Every 8h = 3 doses/day → 800 ÷ 3 = 266.67 mg/dose. Volume: (266.67 ÷ 250) × 5 mL = <mark>5.33 mL → 5.3 mL</mark>.',
    distractorAudit: {
      A: 'Halving Error: Corresponds to 10 kg or 20 mg/kg/day.',
      B: 'Correct Rounded Volume: 5.3 mL every 8h equals 800 mg/day safely.',
      C: 'Total Daily Error: 16 mL gives the entire 24-hour dose in one swallow (3x overdose!).',
      D: 'q12h Error: Dividing by 2 doses (q12h) instead of 3 (q8h) overdoses single administration.'
    },
    masteryRule: 'Verify "Per Day" vs "Per Dose" Language Before Dividing Pounds by 2.2!'
  },
  {
    id: 'fn-mc-04',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which medication on a client’s MAR must NEVER be crushed or dissolved before giving via a nasogastric feeding tube?',
    cues: 'Oral Formulation Safety | <mark>Extended-Release vs Immediate-Release</mark>',
    options: [
      { key: 'A', text: 'Acetaminophen 325 mg immediate-release scored tablet.' },
      { key: 'B', text: '<mark>Morphine sulfate extended-release (MS Contin) 30 mg capsule/tablet</mark>.' },
      { key: 'C', text: 'Furosemide 20 mg standard uncoated tablet.' },
      { key: 'D', text: 'Potassium chloride liquid elixir 20 mEq diluted in water.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Crushing <mark>extended-release (ER, XR, SR, XL, Contin) or enteric-coated (EC)</mark> formulations dumps the entire 12-to-24-hour opioid/drug bolus at once, causing <mark>fatal respiratory depression</mark>.',
    distractorAudit: {
      A: 'Crushable Form: Uncoated immediate-release acetaminophen dissolves safely.',
      B: 'Correct Prohibition: Crushing MS Contin causes immediate lethal opioid overdose.',
      C: 'Crushable Form: Plain furosemide tablet is immediate-release.',
      D: 'Preferred NG Form: Liquid elixirs safely flush through enteral tubes when diluted.'
    },
    masteryRule: 'NEVER Crush ER / XR / SR / XL / LA / Contin / Enteric-Coated (EC) / Sublingual Medications.'
  },
  {
    id: 'fn-mc-05',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares an <mark>intramuscular (IM) injection of 2 mL viscous antibiotic</mark> for an underweight older adult. Which anatomical landmark is safest and avoids sciatic nerve or radial injury?',
    cues: 'IM Landmark Selection | <mark>Safest Deep Muscle Site for 2 mL</mark>',
    options: [
      { key: 'A', text: 'Dorsogluteal upper inner quadrant.' },
      { key: 'B', text: '<mark>Ventrogluteal site</mark> located using palm heel on greater trochanter, index on anterior superior iliac spine.' },
      { key: 'C', text: 'Deltoid muscle (1 inch below acromion).' },
      { key: 'D', text: 'Periumbilical abdomen 2 inches lateral to umbilicus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'The <mark>ventrogluteal site</mark> lacks major nerves and blood vessels, tolerates up to 3 mL safely in adults, and avoids <mark>dorsogluteal sciatic nerve injury</mark> or deltoid overfill (>1–2 mL max).',
    distractorAudit: {
      A: 'Obsolete Nerve Risk: Dorsogluteal sits dangerously near the sciatic nerve and superior gluteal artery.',
      B: 'Correct Gold Standard: Ventrogluteal is preferred for adult deep IM > 1 mL.',
      C: 'Volume Limit Exceeded: Deltoid accepts ≤ 1–2 mL max in well-developed muscles—too small for wasted elderly arms.',
      D: 'Wrong Route: Periumbilical abdomen is exclusively subcutaneous (heparin/insulin), never IM.'
    },
    masteryRule: 'Adult Deep IM (>1–3 mL) = Ventrogluteal Preferred; Deltoid ≤ 1–2 mL; Infants = Vastus Lateralis; NEVER Dorsogluteal.'
  },
  {
    id: 'fn-mc-06',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Order: <mark>0.9% Sodium Chloride 1,000 mL IV over 8 hours</mark>. Gravity microdrip tubing delivers <mark>60 gtt/mL</mark>. What manual drip rate (gtt/min) should the nurse set?',
    cues: 'Gravity Drip Rate | <mark>Volume 1,000 mL / 480 min × 60 gtt/mL</mark>',
    options: [
      { key: 'A', text: '31 gtt/min' },
      { key: 'B', text: '<mark>125 gtt/min</mark>' },
      { key: 'C', text: '21 gtt/min' },
      { key: 'D', text: '83 gtt/min' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'With <mark>60 gtt/mL microdrip tubing</mark>, gtt/min equals mL/hr directly: 1,000 mL ÷ 8 hr = <mark>125 mL/hr = 125 gtt/min</mark>.',
    distractorAudit: {
      A: 'Wrong Drop Factor: 31 corresponds to 15 gtt/mL macrodrip.',
      B: 'Correct Calculation: (1,000 × 60) ÷ (8 × 60) = 125 gtt/min.',
      C: 'Wrong Drop Factor: 21 corresponds to 10 gtt/mL macrodrip.',
      D: 'Time Math Error: Corresponds to 12 hours instead of 8.'
    },
    masteryRule: 'Microdrip Rule (60 gtt/mL): gtt/min Always Equals Exact mL/hr Rate!'
  },
  {
    id: 'fn-mc-07',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse mistakenly administers <mark>50 mg of oral metoprolol to the wrong client</mark> due to bypassing barcode scanning during an emergency bell. After discovering the error, what is the nurse’s VERY FIRST action?',
    cues: 'Medication Error Protocol | <mark>Wrong Beta-Blocker Given</mark>',
    options: [
      { key: 'A', text: 'Complete the hospital medication variance incident report immediately.' },
      { key: 'B', text: '<mark>Assess the client directly at bedside (apical HR, blood pressure, dizziness/LOC) and monitor continuously</mark>.' },
      { key: 'C', text: 'Delete the medication administration timestamp from the MAR quietly.' },
      { key: 'D', text: 'Call the client’s family first before checking vital signs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Client safety is ALWAYS first after any medication error: <mark>assess airway, vital signs, and toxicity cues at bedside</mark>, notify the provider immediately, document objective clinical response, and file a separate incident report.',
    distractorAudit: {
      A: 'Delayed Rescue: Paperwork follows bedside assessment and provider notification.',
      B: 'Correct Priority: Immediate hemodynamic check protects against severe bradycardia/hypotension.',
      C: 'Illegal Falsification: Altering EHR records destroys clinical safety tracking.',
      D: 'Premature Call: Gather vitals and notify provider first before structured open disclosure.'
    },
    masteryRule: 'After Any Medication Error: 1) Assess Client Immediately, 2) Notify Provider, 3) Chart Objectively, 4) File Confidential Incident Report.'
  },
  {
    id: 'fn-mc-08',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When mixing <mark>Regular (clear) insulin 8 units and NPH (cloudy) insulin 16 units</mark> in one single syringe for pre-breakfast injection, which drawing order prevents contamination of the short-acting vial?',
    cues: 'Insulin Mixing Technique | <mark>RN (Regular First, NPH Second)</mark>',
    options: [
      { key: 'A', text: 'Inject 8 units air into Regular → Inject 16 units air into NPH → Draw 16 units NPH → Draw 8 units Regular.' },
      { key: 'B', text: '<mark>Roll NPH gently → Inject 16 units air into NPH → Inject 8 units air into Regular → Draw 8 units Regular (clear) FIRST → Draw 16 units NPH (cloudy) SECOND</mark>.' },
      { key: 'C', text: 'Shake NPH vial vigorously → Draw NPH first → Draw Regular second.' },
      { key: 'D', text: 'Draw insulin glargine (Lantus) together with Regular insulin into the same syringe.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Follow <mark>"Air into Cloudy, Air into Clear → Draw Clear (Regular) FIRST, Draw Cloudy (NPH) LAST"</mark> so cloudy protamine suspension never contaminates the clear Regular vial (needed pure for IV DKA rescue).',
    distractorAudit: {
      A: 'Vial Contamination: Drawing cloudy NPH first pushes NPH protamine particles into the Regular vial.',
      B: 'Correct Mixing Order: Clear before cloudy (RN mnemonic) after equalizing pressure with air.',
      C: 'Protein Destruction: Vigorously shaking NPH denatures insulin crystals and causes foaming inaccurate dosing.',
      D: 'Precipitation Hazard: Long-acting insulin glargine and detemir have acidic pH and MUST NEVER be mixed in any syringe.'
    },
    masteryRule: 'Mix Insulin = Air Cloudy → Air Clear → Draw Clear (Regular) → Draw Cloudy (NPH); NEVER Mix Glargine/Detemir.'
  },
  {
    id: 'fn-mc-09',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When instilling <mark>timolol ophthalmic drops</mark> for glaucoma, which step prevents systemic beta-blocker bradycardia and bronchospasm absorption?',
    cues: 'Ophthalmic Drops Safety | <mark>Nasolacrimal Duct Occlusion</mark>',
    options: [
      { key: 'A', text: 'Drop medication directly onto the central pupil cornea and squeeze eyelids tightly shut.' },
      { key: 'B', text: '<mark>Instill 1 drop into the lower conjunctival sac and apply gentle finger pressure over the inner canthus (lacrimal punctum) for 1–2 minutes</mark>.' },
      { key: 'C', text: 'Instill both prescribed eye drops immediately within 5 seconds before blinking.' },
      { key: 'D', text: 'Wipe excess drops outward from outer to inner canthus across the tear duct.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Systemic absorption occurs down the nasolacrimal duct to nasal mucosa; <mark>punctal occlusion at the inner canthus for 1–2 minutes</mark> keeps drops in the eye and prevents systemic hypotension/bradycardia.',
    distractorAudit: {
      A: 'Corneal Injury & Overflow: Dropping onto cornea triggers painful blink reflex expelling medication.',
      B: 'Correct Technique: Lower conjunctival pocket holds drop gently while punctal occlusion blocks systemic drainage.',
      C: 'Washout Error: Separate different eye drops by at least 5 minutes (ointment last).',
      D: 'Contamination Sweep: Wipe inner to outer canthus with clean tissue.'
    },
    masteryRule: 'Eye Drops: Lower Conjunctival Sac + Inner Canthus Occlusion 1–2 Min + Wait 5 Min Between Drops (Ointment Last).'
  },
  {
    id: 'fn-mc-10',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client must receive both an <mark>albuterol (SABA) metered-dose inhaler</mark> and a <mark>fluticasone (ICS) inhaler</mark> at 0800. Which administration sequence maximizes efficacy and prevents oral candidiasis?',
    cues: 'Inhaler Sequencing | <mark>Bronchodilator First • Rinse & Spit Post-Steroid</mark>',
    options: [
      { key: 'A', text: 'Inhale fluticasone steroid first, wait 1 minute, then inhale albuterol.' },
      { key: 'B', text: '<mark>Inhale albuterol FIRST, wait 5 minutes for bronchodilation, inhale fluticasone SECOND, then rinse mouth and spit water</mark>.' },
      { key: 'C', text: 'Use fluticasone alone whenever acute wheezing occurs and omit albuterol.' },
      { key: 'D', text: 'Swallow water immediately after fluticasone without spitting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Albuterol opens constricted bronchioles first</mark> so steroid mist penetrates deep lower airways; <mark>rinsing and spitting</mark> after inhaled corticosteroids clears residual throat drug that feeds oral thrush (<em>Candida</em>).',
    distractorAudit: {
      A: 'Ineffective Order: Steroids hit tight closed airways when taken before bronchodilators.',
      B: 'Correct Inhaler Bundle: SABA opens bronchi → 5 min wait → ICS deposits deeply → rinse & spit.',
      C: 'Delayed Rescue Hazard: Inhaled steroids do NOT relieve acute bronchospasm.',
      D: 'Thrush Trap: Swallowing passes drug down esophagus without clearing posterior pharyngeal mucosa cleanly.'
    },
    masteryRule: 'Inhalers: Bronchodilator (Albuterol) FIRST → Wait 5 Min → Corticosteroid (Fluticasone) → Rinse & Spit.'
  },
  {
    id: 'fn-mc-11',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Order: <mark>Dopamine 5 mcg/kg/min IV infusion</mark> for a septic client weighing <mark>80 kg</mark>. Concentration supplied: <mark>400 mg dopamine in 250 mL D5W</mark>. Calculate the exact pump rate in mL/hr.',
    cues: 'Weight-Based Titration | <mark>5 × 80 × 60 = 24,000 mcg/hr (24 mg/hr)</mark>',
    options: [
      { key: 'A', text: '10 mL/hr' },
      { key: 'B', text: '<mark>15 mL/hr</mark>' },
      { key: 'C', text: '24 mL/hr' },
      { key: 'D', text: '30 mL/hr' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hourly mcg needed: 5 mcg × 80 kg × 60 min = 24,000 mcg/hr = <mark>24 mg/hr</mark>. Bag concentration: 400 mg ÷ 250 mL = <mark>1.6 mg/mL</mark>. Pump rate: 24 mg/hr ÷ 1.6 mg/mL = <mark>15 mL/hr</mark>.',
    distractorAudit: {
      A: 'Under-Titration Error: Gives only 16 mg/hr (~3.3 mcg/kg/min).',
      B: 'Correct ICU Math: 24 mg/hr ÷ 1.6 mg/mL = 15 mL/hr.',
      C: 'Unit Conversion Error: 24 is mg/hr, forgetting to divide by 1.6 mg/mL concentration.',
      D: 'Double Dose Hazard: Causes dangerous tachycardia and tachyarrhythmias.'
    },
    masteryRule: 'mcg/kg/min Formula: [(Dose × kg × 60) ÷ 1000] ÷ (Bag mg ÷ Bag mL) = Exact mL/hr.'
  },
  {
    id: 'fn-mc-12',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When administering <mark>iron dextran or irritating deep intramuscular oil-based medications</mark> using the <mark>Z-track method</mark>, why does the nurse pull the skin laterally 1 inch prior to needle entry?',
    cues: 'Z-Track Injection | <mark>Sealing Medication Deep in Muscle</mark>',
    options: [
      { key: 'A', text: 'To decrease needle length needed to hit the dermis.' },
      { key: 'B', text: '<mark>To create a zigzag tissue seal when released, trapping irritating drug inside muscle so it cannot leak backward and stain subcutaneous tissue</mark>.' },
      { key: 'C', text: 'To permit rapid vigorous rubbing over the skin puncture afterward.' },
      { key: 'D', text: 'To inject quickly in under 1 second before muscle contraction.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Retracting skin tautly laterally aligns subcutaneous layers offset from deep muscle; releasing after slow 10-second injection seals the track, preventing painful leakage or permanent iron tattooing.',
    distractorAudit: {
      A: 'Depth Error: Still requires 90° deep IM length (1.5 inch adult).',
      B: 'Correct Mechanism: Broken tissue planes lock medication inside muscle belly.',
      C: 'Contraindicated Massage: NEVER massage after Z-track—it squeezes drug back up the tract.',
      D: 'Speed Hazard: Inject slowly (10 sec/mL) and wait 10 seconds before withdrawing.'
    },
    masteryRule: 'Z-Track = Retract Laterally → Inject 90° Slowly → Wait 10 Sec → Withdraw → Release Skin → NEVER Massage.'
  },
  {
    id: 'fn-mc-13',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Reading a handwritten/verbal order transcribed on a rapid floor admission: <mark>"Morphine Sulfate 4.0 mg IV q4h PRN"</mark> or <mark>".5 mg Digoxin PO"</mark>. Why must the nurse clarify BEFORE dispensing per Joint Commission "Do Not Use" rules?',
    cues: 'TJC "Do Not Use" Abbreviation Safety | <mark>Trailing Zero & Naked Decimal</mark>',
    options: [
      { key: 'A', text: '"4.0 mg" and ".5 mg" are acceptable decimal shorthand when legible.' },
      { key: 'B', text: '<mark>Trailing zeros ("4.0") risk 10-fold overdose (read as 40 mg) and naked leading decimals (".5") risk 10-fold overdose (read as 5 mg)</mark>.' },
      { key: 'C', text: 'Trailing zeros only apply to insulin units ("U").' },
      { key: 'D', text: 'Convert ".5 mg" automatically to "5 mg" per standard pharmacy rule.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Joint Commission mandates <mark>leading zero before decimals (0.5 mg, NEVER .5 mg)</mark> and forbids <mark>trailing zeros (4 mg, NEVER 4.0 mg)</mark> to eliminate fatal 10-fold dosing misreads.',
    distractorAudit: {
      A: 'Fatal Trap: Decimal points vanish on faxes/scans, turning 4.0 into 40 mg and .5 into 5 mg.',
      B: 'Correct Safety Mandate: "Always Lead, Never Trail" (0.5 valid; 4.0 dangerous).',
      C: 'Narrow Trap: Both "U" and trailing zeros are banned across ALL medications.',
      D: '10x Lethal Overdose: Digoxin 5 mg would trigger immediate cardiac arrest.'
    },
    masteryRule: 'Zero Rule: "Always a Leading Zero (0.5 mg); NEVER a Trailing Zero (4 mg, not 4.0 mg)."'
  },
  {
    id: 'fn-mc-14',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client wears a <mark>fentanyl transdermal patch (50 mcg/hr)</mark> scheduled for replacement every 72 hours. Which action demonstrates safe narcotic patch management?',
    cues: 'Transdermal Patch Safety | <mark>Remove Old • Clean • Fold Sticky Side • Witness Waste</mark>',
    options: [
      { key: 'A', text: 'Leave the old patch attached for 12 extra hours to prevent withdrawal while placing the new one beside it.' },
      { key: 'B', text: 'Apply a mild electric heating pad over the patch to speed absorption for breakthrough pain.' },
      { key: 'C', text: '<mark>Remove the old patch completely, wash old residue with water, fold sticky edges together, flush/witness-waste per policy, and date/time/initial a fresh non-hairy site</mark>.' },
      { key: 'D', text: 'Cut a 50 mcg/hr matrix patch diagonally in half if the dose is lowered to 25 mcg/hr.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Leaving old patches causes double-dosing; <mark>external heat (heating pads/hot tubs/fever) dumps lethal fentanyl surges</mark>; cutting patches destroys matrix delivery; residual fentanyl on removed patches requires witnessed wasting.',
    distractorAudit: {
      A: 'Cumulative Overdose: Residual fentanyl keeps absorbing from old patches.',
      B: 'Fatal Thermal Surge: Heat accelerates transdermal vasodilation into respiratory arrest.',
      C: 'Correct Protocol: Rotates flat dry intact non-hairy skin + safely wastes active narcotic residue.',
      D: 'Matrix Rupture Hazard: NEVER cut transdermal opioid patches.'
    },
    masteryRule: 'Fentanyl Patch: Remove Old → Clean Water (No Soap/Alcohol) → Rotate Site → NO Heat Pads → Never Cut → Witness Waste.'
  },
  {
    id: 'fn-mc-15',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While checking the <mark>right to safe dose / lab check</mark> before giving morning medications, the nurse finds a client taking <mark>subcutaneous enoxaparin 40 mg daily</mark> and <mark>oral warfarin 5 mg</mark>. Which step ensures safe subcutaneous heparin/enoxaparin technique?',
    cues: 'Subcutaneous Anticoagulant Technique | <mark>Love Handles • Do Not Expel Air • No Rubbing</mark>',
    options: [
      { key: 'A', text: 'Expel the tiny 0.2 mL nitrogen air bubble from the prefilled syringe, aspirate blood, and massage firmly.' },
      { key: 'B', text: '<mark>Keep the prefilled air lock bubble intact, inject at 90° into abdominal "love handles" (≥ 2 inches from umbilicus), do NOT aspirate, and do NOT massage</mark>.' },
      { key: 'C', text: 'Insert at a 15° intradermal angle until a visible bleb forms.' },
      { key: 'D', text: 'Inject into the bruised hematoma left from yesterday’s dose.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prefilled enoxaparin/heparin syringes include a tiny <mark>air lock bubble</mark> to clear the hub and seal drug inside fat; <mark>aspirating or massaging ruptures capillaries</mark> creating massive ecchymoses.',
    distractorAudit: {
      A: 'Dose Loss & Bruising: Expelling air wastes active drug in needle dead space; aspirating/rubbing causes hematomas.',
      B: 'Correct Technique: Air bubble seals full dose; 90° into pinched abdomen ≥ 2" from navel; zero aspiration/massage.',
      C: 'Wrong Layer: 15° bleb is intradermal (TB/allergy test), not subcutaneous.',
      D: 'Absorption Error: Never inject into bruised/indurated tissue.'
    },
    masteryRule: 'SubQ Anticoagulant: 2+ Inches From Umbilicus, Keep Air Lock Bubble, 90° Pinch, NO Aspirate, NO Massage.'
  },
  {
    id: 'fn-mc-16',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Order: <mark>Potassium Chloride 40 mEq IV</mark> to infuse in <mark>1,000 mL 0.9% NS</mark> over <mark>5 hours</mark> (rate = 200 mL/hr) via peripheral forearm IV. Before hanging, what safety ceiling must the nurse verify?',
    cues: 'Peripheral IV Potassium Rate | <mark>Max Peripheral Rate ≤ 10 mEq/hr</mark>',
    options: [
      { key: 'A', text: 'This rate delivers 8 mEq/hr (safe ≤ 10 mEq/hr peripheral ceiling) — confirm urine output ≥ 30 mL/hr and hang via infusion pump.' },
      { key: 'B', text: 'Hold because any KCl rate > 2 mEq/hr causes cardiac arrest.' },
      { key: 'C', text: 'Give 40 mEq straight via 2-minute IV push first to normalize faster.' },
      { key: 'D', text: 'Hang via wide-open gravity flow without a smart pump.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '40 mEq ÷ 5 hr = <mark>8 mEq/hr</mark>, which falls safely below the standard <mark>10 mEq/hr peripheral vein maximum</mark> (central line max 20–40 mEq/hr on telemetry), provided renal <mark>urine output ≥ 30 mL/hr</mark> and pump control are confirmed.',
    distractorAudit: {
      A: 'Correct Verification: 8 mEq/hr ≤ 10 mEq/hr limit; still confirm UOP ≥ 30 mL/hr and smart pump.',
      B: 'Incorrect Threshold: 10 mEq/hr is the standard safe peripheral ceiling.',
      C: 'Instant Fatal Arrest: IV push KCl stops the heart immediately.',
      D: 'Runaway Bolus Trap: Potassium MUST ALWAYS run on an electronic volumetric infusion pump.'
    },
    masteryRule: 'IV Potassium Rules: Confirm UOP ≥ 30 mL/hr + Infusion Pump Always + Peripheral Max 10 mEq/hr + NEVER IV Push.'
  },
  {
    id: 'fn-mc-17',
    domains: ['med-admin-calc'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Order: <mark>Acetaminophen 650 mg PO</mark> every 6 hours PRN fever. Supply: <mark>Acetaminophen oral suspension 160 mg / 5 mL</mark>. How many mL should the nurse measure per dose (round to tenth)?',
    cues: 'Dosage Formula | <mark>(650 ÷ 160) × 5 mL</mark>',
    options: [
      { key: 'A', text: '16.5 mL' },
      { key: 'B', text: '<mark>20.3 mL</mark>' },
      { key: 'C', text: '12.4 mL' },
      { key: 'D', text: '4.1 mL' }
    ],
    correctKeys: ['B'],
    pathoRationale: '(Desired 650 mg ÷ Have 160 mg) × 5 mL = 4.0625 × 5 = <mark>20.3125 → 20.3 mL</mark>.',
    distractorAudit: {
      A: 'Under-Dose Error: Corresponds to ~528 mg.',
      B: 'Correct Dose: 20.3 mL × (160/5) = 649.6 mg (within clinical tolerance).',
      C: 'Under-Dose Error: Corresponds to ~400 mg.',
      D: 'Missing Volume Multiplier: 4.1 is 650 ÷ 160 without multiplying by the 5 mL vehicle.'
    },
    masteryRule: 'Formula Always Includes Vehicle: (Desired / Have) × Vehicle (mL).'
  },
  {
    id: 'fn-mc-18',
    domains: ['med-admin-calc'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'To prevent wrong-patient and wrong-route medication errors during busy hospital shifts, which actions are essential? (Select all that apply.)',
    cues: 'Medication Safety Rights | <mark>Verify • Check Allergies • Oral vs IV Syringes</mark>',
    options: [
      { key: 'A', text: 'Verify <mark>two unique client identifiers</mark> (full name + DOB/MRN) and scan barcode at bedside BEFORE giving.' },
      { key: 'B', text: 'Pre-pour morning medications for four clients into labeled paper cups at the med room to save hallway time.' },
      { key: 'C', text: 'Measure oral liquid solutions strictly in <mark>oral/ENFit-incompatible syringes</mark>—never standard Luer-lock IV syringes.' },
      { key: 'D', text: 'Confirm serum labs, apical pulse/BP holds, and allergy cross-reactions directly at the bedside.' },
      { key: 'E', text: 'Label every syringe drawn away from the bedside immediately with drug name, concentration, dose, and time.' }
    ],
    correctKeys: ['A', 'C', 'D', 'E'],
    pathoRationale: 'Bedside barcode + two-ID checks, oral-only ENFit syringes (preventing catastrophic IV push of oral liquids), immediate syringe labeling, and pre-dose hold checks block lethal errors.',
    distractorAudit: {
      A: 'Correct Safety Mandate: Stops wrong-client mix-ups.',
      B: 'High-Risk Violation: Batch pre-pouring causes wrong-patient swaps and lost drug identities.',
      C: 'Correct Route Lockout: Oral syringes physically cannot connect to IV needleless ports.',
      D: 'Correct Check: Verifies therapeutic hold safety prior to administration.',
      E: 'Correct Standard: Unlabeled syringes must be discarded immediately.'
    },
    masteryRule: 'Never Pre-Pour Multi-Client Cups; Never Put Oral Liquids in Luer-Lock IV Syringes; Discard Unlabeled Syringes.'
  },
  {
    id: 'fn-mc-19',
    domains: ['med-admin-calc'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse administers medications through a client’s <mark>nasogastric (NG) feeding tube</mark>. Which procedural steps ensure tube patency and safe drug absorption? (Select all that apply.)',
    cues: 'Enteral Tube Med Admin | <mark>Position • Separate • Flush Sequence</mark>',
    options: [
      { key: 'A', text: 'Pause continuous enteral formula and place HOB at <mark>30°–45°</mark> before confirming gastric placement.' },
      { key: 'B', text: 'Crush all three ordered tablets together inside a single mortar cup to flush once quickly.' },
      { key: 'C', text: 'Flush with <mark>15–30 mL water BEFORE, BETWEEN each separate medication (15 mL), and AFTER</mark> final dose.' },
      { key: 'D', text: 'Hold enteral feeding for 1–2 hours before/after medications requiring empty-stomach absorption (e.g., <mark>phenytoin, levothyroxine, fluoroquinolones</mark>).' },
      { key: 'E', text: 'Reconnect continuous low wall suction immediately within 2 minutes of pushing oral potassium through the NG.' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pathoRationale: 'Giving enteral medications requires <mark>upright 30–45°</mark>, dissolving drugs <mark>individually</mark> with <mark>15–30 mL water flushes between each</mark>, and pausing formula around chelated drugs like phenytoin/levothyroxine.',
    distractorAudit: {
      A: 'Correct Safety: Prevents formula/pill incompatibility and regurgitation.',
      B: 'Precipitation Hazard: Mixing multiple crushed pills clogs narrow tubes and alters chemical stability.',
      C: 'Correct Flush Protocol: Clears lumen between distinct drugs and delivers full dose.',
      D: 'Correct Absorption Rule: Formula calcium/proteins bind phenytoin and ciprofloxacin, causing therapeutic failure.',
      E: 'Wasted Dose Error: Clamp tube 30–60 min after meds so stomach absorbs drug instead of suctioning it into canister.'
    },
    masteryRule: 'NG Meds: Dissolve Individually + Flush 15–30 mL Between Each + Clamp Suction 30–60 Min Post-Dose.'
  },
  {
    id: 'fn-mc-20',
    domains: ['med-admin-calc'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which medication pairs require <mark>independent two-RN safety verification</mark> prior to administration due to severe harm potential (ISMP High-Alert list)? (Select all that apply.)',
    cues: 'ISMP High-Alert Medications | <mark>Two-RN Double-Check Pairs</mark>',
    options: [
      { key: 'A', text: '<mark>IV Regular Insulin infusion and SubQ mealtime insulin</mark>.' },
      { key: 'B', text: '<mark>Continuous IV Heparin and pediatric PCA opioid infusions</mark>.' },
      { key: 'C', text: '<mark>IV Chemotherapy agents and concentrated Potassium Chloride infusions</mark>.' },
      { key: 'D', text: 'Oral docusate sodium 100 mg stool softener.' },
      { key: 'E', text: '<mark>Blood product transfusions (PRBCs / Platelets)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Insulin, heparin/anticoagulants, IV opioids/PCA, chemotherapy, concentrated electrolytes, and blood products cause fatal toxicity upon slight calculation errors and demand dual verification.',
    distractorAudit: {
      A: 'Correct High-Alert: Slight insulin misdosing causes severe hypoglycemic coma.',
      B: 'Correct High-Alert: Heparin hemorrhage and PCA overdose require double verification.',
      C: 'Correct High-Alert: Extravasation/myelosuppression and hyperkalemic arrest carry lethal risk.',
      D: 'Routine OTC Med: Stool softeners carry minimal lethality.',
      E: 'Correct High-Alert: Two-clinician bedside check prevents fatal ABO hemolytic transfusion reactions.'
    },
    masteryRule: 'ISMP High-Alert PINCH: Potassium, Insulin, Narcotics/Opioids, Chemotherapy, Heparin/Blood.'
  },
  {
    id: 'fn-mc-21',
    domains: ['med-admin-calc'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which statements reflect accurate <mark>dimensional analysis / nursing rounding conventions</mark> on proctored dosage exams? (Select all that apply.)',
    cues: 'Dosage Rounding Conventions | <mark>Drops • Adults • Pediatrics</mark>',
    options: [
      { key: 'A', text: 'Manual gravity drip rates (<mark>gtt/min</mark>) are always rounded to the <mark>nearest WHOLE number</mark> (you cannot count half a drop).' },
      { key: 'B', text: 'Wait until the <mark>very final calculation step</mark> before rounding decimals (never round intermediate weight conversions beyond 1–2 extra decimals prematurely).' },
      { key: 'C', text: 'Adult IV pump rates ≥ 10 mL/hr are routinely rounded to nearest whole mL/hr (or tenth per institutional pediatric pump rule), while small doses < 1 mL round to hundredths.' },
      { key: 'D', text: '1 kilogram = 2.2 pounds, 1 teaspoon = 5 mL, 1 tablespoon = 15 mL, 1 fluid ounce = 30 mL.' },
      { key: 'E', text: '1 gram = 100 milligrams and 1 milligram = 100 micrograms.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Metric factor is <mark>1,000 (not 100!)</mark>: 1 g = 1,000 mg and 1 mg = 1,000 mcg; gravity drops round to whole drops, small volumes < 1 mL round to hundredths, and premature rounding distorts pediatric dosing.',
    distractorAudit: {
      A: 'Correct Standard: Drops fall as whole physical integers.',
      B: 'Correct Precision: Mid-calculation rounding compounds drift.',
      C: 'Correct Convention: Matches standard nursing exam/ISMP precision tiers.',
      D: 'Correct Equivalents: Exact household-to-metric and weight anchors.',
      E: '10x Fatal Factor Trap: 1 g = 1,000 mg and 1 mg = 1,000 mcg.'
    },
    masteryRule: 'Metric Base = 1,000 (1 kg = 1,000 g; 1 g = 1,000 mg; 1 mg = 1,000 mcg); Round gtt/min Whole; Keep < 1 mL to Hundredths.'
  },
  {
    id: 'fn-mc-22',
    domains: ['med-admin-calc'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A nurse reviews medication schedules before administration. Which drugs MUST be administered on an <mark>empty stomach</mark> for reliable bioavailability or protection? (Select all that apply.)',
    cues: 'Meal-Medication Absorption Timing | <mark>Empty Stomach Priority Meds</mark>',
    options: [
      { key: 'A', text: '<mark>Levothyroxine</mark> (take 30–60 min before breakfast; avoid Ca/Fe for 4 hours).' },
      { key: 'B', text: '<mark>Sucralfate</mark> (take 1 hour before meals to coat active ulcer crater).' },
      { key: 'C', text: '<mark>Alendronate (bisphosphonate)</mark> (empty stomach with 8 oz plain water; remain upright ≥ 30 min).' },
      { key: 'D', text: '<mark>Omeprazole (PPI)</mark> (30–60 minutes prior to the first meal of the day).' },
      { key: 'E', text: 'Ibuprofen 600 mg and Prednisone 20 mg.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Levothyroxine, sucralfate, alendronate, and PPIs lose dramatic absorption or esophageal/ulcer efficacy if mixed with food, whereas NSAIDs and corticosteroids require food/milk to protect gastric mucosa.',
    distractorAudit: {
      A: 'Correct Timing: Food/supplements chelate levothyroxine poorly.',
      B: 'Correct Timing: Forms protective paste over clean empty gastric mucosa.',
      C: 'Correct Timing: Food slashes bisphosphonate absorption near zero; upright prevents pill esophagitis.',
      D: 'Correct Timing: Activated parietal proton pumps pre-meal maximize acid block.',
      E: 'Opposite Rule (With Food): NSAIDs and oral steroids cause severe GI mucosal bleeding if taken fasting.'
    },
    masteryRule: 'Empty Stomach = Levothyroxine, Sucralfate, Alendronate (Stand Upright!), PPIs, Rifampin; Give WITH Food = Steroids, NSAIDs.'
  },

  // ==================== DOMAIN 7: oxygenation-airway (15 Single + 5 SATA = 20 new; +6 existing = 26 total) ====================
  {
    id: 'fn-ox-01',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe smoke inhalation and acute hypoxia (SpO2 83%)</mark> arrives via EMS wearing a non-rebreather mask at 12 L/min, yet the nurse notices the <mark>plastic reservoir bag collapses completely flat during every inhalation</mark>. What is the nurse’s PRIORITY fix?',
    cues: 'Non-Rebreather Mechanics | <mark>Reservoir Bag Collapses Flat</mark>',
    options: [
      { key: 'A', text: 'Switch the client down to a simple face mask at 4 L/min.' },
      { key: 'B', text: '<mark>Increase the wall oxygen flow rate to 15 L/min (ensure bag stays ≥ 2/3 inflated) and verify mask valves/seal</mark>.' },
      { key: 'C', text: 'Tape the exhalation flutter holes shut so O2 cannot escape.' },
      { key: 'D', text: 'Discontinue oxygen for 10 minutes to recalibrate the bag.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A non-rebreather reservoir bag must remain <mark>at least two-thirds inflated throughout inspiration</mark> (typically 10–15 L/min); if the bag collapses flat, flow is insufficient for minute ventilation and the client risks CO2 rebreathing and hypoxia.',
    distractorAudit: {
      A: 'Fatal Downgrade: Simple masks at < 5 L/min trap CO2 and deliver far lower FiO2 (< 40%).',
      B: 'Correct Rescue: Turning flow to 15 L/min keeps high-FiO2 (80–95%) reservoir distended.',
      C: 'Suffocation Risk: Exhalation flutter valves prevent rebreathing expired CO2.',
      D: 'Hypoxic Hazard: Never remove O2 when SpO2 is 83%.'
    },
    masteryRule: 'Non-Rebreather Mask: Flow 10–15 L/min + Flush Bag First + Keep Reservoir ≥ 2/3 Inflated During Inhalation!'
  },
  {
    id: 'fn-ox-02',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which oxygen delivery device supplies the <mark>most precise, consistent FiO2 (e.g., exact 28% or 31%)</mark> for a chronic hypercapnic <mark>COPD client</mark> regardless of fluctuating breathing depth?',
    cues: 'Precision Low-Flow O2 | <mark>Exact FiO2 in COPD Hypercapnia</mark>',
    options: [
      { key: 'A', text: 'Standard nasal cannula at 4 L/min' },
      { key: 'B', text: 'Simple face mask at 8 L/min' },
      { key: 'C', text: '<mark>Venturi (air-entrainment) mask</mark> with calibrated color jet adapter' },
      { key: 'D', text: 'Non-rebreather mask at 15 L/min' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Unlike nasal cannulas or simple masks whose delivered FiO2 fluctuates with mouth breathing and respiratory rate, a <mark>Venturi mask</mark> entrains fixed room-air-to-O2 ratios delivering an exact FiO2 (24%–50%) ideal for COPD targeting <mark>SpO2 88%–92%</mark>.',
    distractorAudit: {
      A: 'Variable Delivery: FiO2 fluctuates widely with tachypnea and mouth breathing.',
      B: 'Variable Medium FiO2: Cannot lock exact 28% threshold cleanly.',
      C: 'Correct Device: Venturi mask ensures fixed precision FiO2 preventing CO2 narcosis.',
      D: 'Over-Oxygenation Risk: Excessive FiO2 (90%+) in chronic CO2 retainers worsens V/Q mismatch and hypercapnic somnolence.'
    },
    masteryRule: 'Precision FiO2 Needed (COPD) = Venturi Mask (24%–50% Exact) Targeting SpO2 88%–92%.'
  },
  {
    id: 'fn-ox-03',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>open sterile tracheal suctioning</mark> of a client with thick mucus plugs, the cardiac monitor shows <mark>heart rate suddenly dropping from 88 to 48 bpm and SpO2 falling to 85%</mark> after 12 seconds of suction. What must the nurse do immediately?',
    cues: 'Tracheal Suction Complication | <mark>Acute Vagal Bradycardia + Desaturation</mark>',
    options: [
      { key: 'A', text: 'Continue suctioning for another 15 seconds rapidly to clear remaining secretions.' },
      { key: 'B', text: '<mark>Stop suctioning immediately, withdraw catheter gently, and manually hyperoxygenate with 100% O2</mark>.' },
      { key: 'C', text: 'Inject 10 mL sterile normal saline into the tracheostomy tube while suctioning continuously.' },
      { key: 'D', text: 'Increase wall vacuum pressure from 120 mmHg up to 200 mmHg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Airway suctioning removes oxygen along with mucus and triggers <mark>vagal nerve stimulation → sudden bradycardia/arrhythmia</mark>. Immediately <mark>cease suction, pull catheter out, and re-oxygenate with 100% O2</mark>.',
    distractorAudit: {
      A: 'Arrest Risk: Prolonged hypoxia + vagal reflex triggers asystole.',
      B: 'Correct Rescue: Halting suction reverses vagal firing and restores alveolar O2.',
      C: 'Outdated Harm: Routine saline instillation drops SpO2 and washes bacteria into deep alveoli.',
      D: 'Mucosal Trauma: Vacuum above 120–150 mmHg rips tracheal mucosa.'
    },
    masteryRule: 'Suction Rules: Hyperoxygenate Before/After, Limit Pass ≤ 10–15 Sec, Continuous Vacuum ≤ 120 mmHg ONLY on Withdrawal, STOP Immediately for Bradycardia/Hypoxia.'
  },
  {
    id: 'fn-ox-04',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Three days post-tracheostomy placement, a client coughs forcefully and <mark>the entire outer tracheostomy tube pops out onto the neck</mark>, leaving the client gasping with <mark>SpO2 82%</mark>. What must the bedside nurse do FIRST?',
    cues: 'Emergency Trach Decannulation | <mark>Day 3 Immature Stoma + SpO2 82%</mark>',
    options: [
      { key: 'A', text: 'Immediately jam the curved inner cannula back into the trachea without an obturator.' },
      { key: 'B', text: '<mark>Spread the stoma gently open with a sterile tracheal dilator/hemostat, attempt reinsertion using a sterile spare trach with obturator (or if unavailable, ventilate orally/cover stoma via BVM)</mark> and call Rapid Response.' },
      { key: 'C', text: 'Cover the stoma tightly with occlusive tape and leave client flat supine.' },
      { key: 'D', text: 'Walk to supply room for a fresh kit before touching the airway.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Within the first 72 hours (immature stoma tract), tissues close quickly; always maintain <mark>a spare sterile trach of identical size + smaller backup + obturator + tracheal dilator</mark> visibly taped at the bedside to preserve/re-establish airway without creating a false tract.',
    distractorAudit: {
      A: 'False Passage Trauma: Pushing a rigid trach tube without its smooth-tipped obturator tears false anterior tissue planes.',
      B: 'Correct Airway Rescue: Opens/stabilizes stoma with bedside obturator/spreader or BVM ventilation while team responds.',
      C: 'Suffocation Error: Covering stoma completely in upper airway obstruction blocks breathing; supine worsens collapse.',
      D: 'Fatal Delay: Never leave an apneic/hypoxic client.'
    },
    masteryRule: 'Emergency Bedside Trach Kit = Same-Size Spare Trach + One-Size Smaller + Obturator + Tracheal Dilator.'
  },
  {
    id: 'fn-ox-05',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a post-abdominal surgery client how to use an <mark>incentive spirometer (IS)</mark> every hour while awake, which technique reflects correct mastery?',
    cues: 'Incentive Spirometry Teaching | <mark>Sustained Deep Inhalation</mark>',
    options: [
      { key: 'A', text: 'Take a normal breath in, seal lips, and blow forcefully out into the mouthpiece.' },
      { key: 'B', text: '<mark>Sit upright, exhale normally, seal lips tightly around mouthpiece, inhale SLOWLY and DEEPLY raising piston to target, hold 3–5 seconds, then exhale</mark>.' },
      { key: 'C', text: 'Use rapidly 10 times straight in 20 seconds without pausing between breaths.' },
      { key: 'D', text: 'Practice only before bedtime after taking sedating pain medicine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Incentive spirometry measures <mark>sustained slow maximal INSPIRATION</mark> (mimicking a deep yawn/sigh) held 3–5 seconds to splint open collapsed alveoli and prevent atelectasis.',
    distractorAudit: {
      A: 'Exhale Trap: Blowing OUT works for peak expiratory flow meters, not incentive spirometry.',
      B: 'Correct Technique: Slow deep inhalation + 3–5 sec hold maximizes alveolar recruitment.',
      C: 'Hyperventilation Risk: Rapid uninterrupted breaths cause dizziness and hypocapnia; rest briefly between 10 hourly breaths.',
      D: 'Underuse Trap: Must be used 10 times every 1–2 hours while awake.'
    },
    masteryRule: 'Incentive Spirometer = Inhale SLOWLY & DEEPLY + Hold 3–5 Sec (10 Breaths/Hr While Awake); Peak Flow = Blow OUT Hard.'
  },
  {
    id: 'fn-ox-06',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>unilateral right lower lobe pneumonia</mark> experiences refractory hypoxemia (<mark>SpO2 89%</mark>) when lying flat or on their right side. Which bed positioning optimizes arterial oxygenation via gravity-matched perfusion?',
    cues: 'Unilateral Lung Positioning | <mark>Affected Right Lung vs Healthy Left Lung</mark>',
    options: [
      { key: 'A', text: 'Right side-lying ("bad lung down") to drain exudate into dependent bronchi.' },
      { key: 'B', text: '<mark>Left side-lying ("good lung down")</mark> so gravity directs pulmonary blood flow predominantly into the healthy left alveoli.' },
      { key: 'C', text: 'Supine Trendelenburg with head tilted down 15°.' },
      { key: 'D', text: 'Prone with head pressed directly on pillow without turning.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pulmonary perfusion follows gravity; placing the <mark>healthy ("good") left lung dependent (down)</mark> matches increased capillary blood flow to healthy ventilated alveoli, lowering V/Q shunting immediately.',
    distractorAudit: {
      A: 'Worsens V/Q Shunt: Lying on the diseased right lung shunts blood past consolidated fluid-filled alveoli, dropping SpO2.',
      B: 'Correct Physiology: "Good Lung Down" optimizes V/Q matching for unilateral pneumonia/collapse.',
      C: 'Airway/Diaphragm Strain: Trendelenburg pushes abdominal organs into lungs, dropping lung volume.',
      D: 'Discomfort/Injury: Routine proning belongs to severe bilateral ARDS under ICU protocols.'
    },
    masteryRule: 'Unilateral Lung Disease = "Good Lung Down" for V/Q Matching (Opposite Postural Drainage!).'
  },
  {
    id: 'fn-ox-07',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While inserting an <mark>oropharyngeal airway (OPA)</mark> into an unresponsive apneic adult during emergency bag-mask resuscitation, how should the nurse measure and position the device?',
    cues: 'Emergency Adjunct Airway | <mark>Unresponsive OPA vs Conscious NPA</mark>',
    options: [
      { key: 'A', text: 'Insert an OPA into an alert client who has an intact gag reflex.' },
      { key: 'B', text: '<mark>Measure from corner of mouth to earlobe/jaw angle, insert inverted (tip toward roof of mouth), then rotate 180° once touching soft palate</mark>.' },
      { key: 'C', text: 'Push tip straight downward onto the posterior tongue in infants and adults identically without rotation.' },
      { key: 'D', text: 'Lubricate liberally with Vaseline jelly before insertion.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Proper OPA sizing (<mark>mouth corner to mandibular angle</mark>) and <mark>180° rotation in adults</mark> lifts the tongue off the posterior pharynx; OPAs are strictly contraindicated if a <mark>gag reflex is present</mark> (use nasopharyngeal airway instead).',
    distractorAudit: {
      A: 'Aspiration/Laryngospasm Risk: Gag reflex rejects rigid OPA, triggering violent vomiting.',
      B: 'Correct Adult Technique: Prevents pushing tongue backward into glottis (use tongue blade without 180° flip in children).',
      C: 'Mucosal/Tongue Risk: Adult insertion rotates 180° cleanly past the hard palate.',
      D: 'Combustion & Aspiration: Never use oil-based jelly in oxygen airways.'
    },
    masteryRule: 'Unresponsive/No Gag = OPA (Rotate 180° Adult); Semiconscious/Intact Gag = NPA (Contraindicated in Basilar Skull Fracture!).'
  },
  {
    id: 'fn-ox-08',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with cystic fibrosis is scheduled for <mark>chest physiotherapy (postural drainage + percussion) and nebulized bronchodilator therapy</mark>. When should CPT be timed relative to meals and inhalers?',
    cues: 'CPT & Secretion Clearance | <mark>Time Around Meals + Bronchodilators</mark>',
    options: [
      { key: 'A', text: 'Immediately after finishing lunch to loosen heavy mucus efficiently.' },
      { key: 'B', text: '<mark>Perform CPT 1 hour BEFORE meals (or ≥ 2 hours AFTER meals) and AFTER giving bronchodilator/mucolytic treatment</mark>.' },
      { key: 'C', text: 'Percuss firmly directly over lower floating ribs and spinal vertebrae.' },
      { key: 'D', text: 'Substitute sterile tap water percussion directly onto bare skin without towel.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Postural drainage inversions right after meals precipitate vomiting/aspiration; giving <mark>bronchodilators 20–30 minutes before CPT</mark> dilates airways so percussion clears mobilized secretions cleanly.',
    distractorAudit: {
      A: 'Aspiration Risk: Postprandial head-down inversions trigger immediate gastric emesis.',
      B: 'Correct Sequence: Bronchodilator opens bronchi → fasting window prevents vomiting → CPT clears mucus.',
      C: 'Organ/Bone Trauma: Never percuss over kidneys, liver, sternum, spine, or bare skin.',
      D: 'Bruising Trap: Place thin cotton shirt/towel over chest wall and cup hands.'
    },
    masteryRule: 'Chest Physiotherapy = 1 Hr Before or 2 Hr After Meals + After Bronchodilator + Over Towel (Never Spine/Kidneys/Breasts).'
  },
  {
    id: 'fn-ox-09',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Checking a home <mark>high-pressure green oxygen cylinder gauge</mark> before transporting a client to diagnostics, the indicator needle enters the <mark>red danger zone (< 500 psi)</mark>. What is the nurse’s safest action?',
    cues: 'Transport Oxygen Tank Check | <mark>< 500 psi Red Zone</mark>',
    options: [
      { key: 'A', text: 'Proceed with 45-minute MRI transport since needle is not yet at zero.' },
      { key: 'B', text: '<mark>Swap for a full backup cylinder (≥ 2,000 psi) prior to leaving the nursing floor</mark>.' },
      { key: 'C', text: 'Turn the liter flow down to 0.5 L/min to make oxygen stretch during transport.' },
      { key: 'D', text: 'Shake the metal tank sideways to read residual gas pressure.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Transport safety requires verifying tank pressure > 500 psi (ideally full ~2,000 psi) before departure; never run down oxygen below 500 psi or reduce prescribed flow rates for hypoxia.',
    distractorAudit: {
      A: 'Mid-Hall Hypoxia Hazard: Tank will empty completely before MRI finishes.',
      B: 'Correct Transport Rule: Always secure a full cylinder before leaving unit wall oxygen.',
      C: 'Unsafe Rationing: Reducing ordered O2 starves the client.',
      D: 'Ineffective Myth: Compressed gas pressure drops cleanly on gauge without liquid sloshing.'
    },
    masteryRule: 'Portable O2 Tank Check: Swap Before Leaving Floor Anytime Gauge < 500 psi (Full Tank ≈ 2,000 psi).'
  },
  {
    id: 'fn-ox-10',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During care of a newly alert post-operative client with a <mark>humidified 6 L/min simple face mask</mark>, which finding indicates proper fit and prevents facial skin pressure breakdown?',
    cues: 'Oxygen Mask Care | <mark>Skin Protection & Minimum 5 L/min Flow</mark>',
    options: [
      { key: 'A', text: 'Flow is set below 4 L/min to keep mask quiet.' },
      { key: 'B', text: '<mark>Flow set ≥ 5–6 L/min to flush exhaled CO2, elastic strap padded gently above ears, and nasal bridge checked q2–4h</mark>.' },
      { key: 'C', text: 'Mask kept loose 3 inches off chin while eating without switching to cannula.' },
      { key: 'D', text: 'Water condensation drained directly back upward into the sterile humidifier bottle.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Simple masks MUST run at <mark>≥ 5 L/min</mark> (else exhaled CO2 accumulates inside the mask cup and gets rebreathed); ear/cheek padding prevents pressure ulcers.',
    distractorAudit: {
      A: 'CO2 Rebreathing Hazard: Flow < 5 L/min fails to flush dead-space mask CO2.',
      B: 'Correct Care: Prevents both hypercapnia and medical-device-related pressure injuries.',
      C: 'Drop in FiO2: Convert temporarily to nasal cannula during meals for hypoxic clients.',
      D: 'Contamination Hazard: Condensate water in tubing is contaminated—drain OUT into trash, never backward into reservoir.'
    },
    masteryRule: 'Simple Face Mask Minimum Flow = 5 L/min (Prevent CO2 Rebreathing); Drain Condensation Outward (Never Back Into Bottle).'
  },
  {
    id: 'fn-ox-11',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An alert client wearing a <mark>two-piece tracheostomy with disposable inner cannula</mark> requires routine twice-daily trach care. How must the nurse prevent accidental decannulation while changing soiled cloth ties?',
    cues: 'Tracheostomy Tie Change Safety | <mark>Prevent Accidental Tube Cough-Out</mark>',
    options: [
      { key: 'A', text: 'Cut old soiled ties off completely first before opening new Velcro ties.' },
      { key: 'B', text: '<mark>Have a second nurse hold the outer flange securely in place OR secure new clean ties cleanly BEFORE cutting and removing the old ties</mark>.' },
      { key: 'C', text: 'Pull ties tight enough so zero fingers fit beneath the neck strap.' },
      { key: 'D', text: 'Clean around the stoma site using hydrogen peroxide soaked directly into deep airway.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'One strong cough with untied flanges expels the entire tracheostomy tube; maintaining <mark>two-person hold or old-ties-on-until-new-secured</mark> with <mark>one-to-two-finger slack</mark> protects the airway.',
    distractorAudit: {
      A: 'Decannulation Risk: Leaving flanges unanchored invites airway expulsion if client coughs.',
      B: 'Correct Standard: Ensures continuous flange stability and one-finger comfortable neck tension.',
      C: 'Jugular/Skin Restriction: Tight ties choke venous drainage and ulcerate neck skin.',
      D: 'Irritation/Aspiration Trap: Clean skin gently with sterile NS / dilute per policy—never drip solutions into stoma.'
    },
    masteryRule: 'Trach Tie Change: Leave Old Ties Attached Until New Ones Are Secured (or 2-Nurse Flange Hold) + 1–2 Finger Slack.'
  },
  {
    id: 'fn-ox-12',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'When performing <mark>oropharyngeal (mouth) vs. nasotracheal/endotracheal suctioning</mark>, what critical difference governs catheter technique?',
    cues: 'Yankauer vs Deep Tracheal Suction | <mark>Clean vs Sterile + Duration</mark>',
    options: [
      { key: 'A', text: 'Deep endotracheal suction uses clean gloves and reusable Yankauer tips.' },
      { key: 'B', text: '<mark>Oropharyngeal Yankauer uses clean technique; deep nasotracheal/trach/ETT suctioning uses strict STERILE technique</mark>.' },
      { key: 'C', text: 'Apply high continuous suction while inserting catheter downward to prevent gagging.' },
      { key: 'D', text: 'Advance catheter past sharp resistance forcefully against carina.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oral secretions are non-sterile (clean Yankauer), whereas lower trachea/bronchi must stay sterile to avoid VAP/pneumonia; <mark>NEVER apply suction while advancing downward</mark> (mucosal stripping + hypoxia).',
    distractorAudit: {
      A: 'VAP Violation: Putting non-sterile clean tips into trachea introduces severe pneumonia.',
      B: 'Correct Differentiation: Sterile lower airway, clean upper oral cavity.',
      C: 'Mucosal Avulsion Hazard: Vent open during insertion → apply intermittent suction ONLY while withdrawing smoothly with rotation.',
      D: 'Vagal/Trauma Hazard: Pull back 1–2 cm upon touching carina resistance before suctioning.'
    },
    masteryRule: 'Lower Airway Suction = Sterile + Hyperoxygenate + Zero Suction Going Down + Pull Back 1–2 cm off Carina + ≤ 10–15 Sec Withdrawal.'
  },
  {
    id: 'fn-ox-13',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client on mechanical ventilation shows <mark>thick tenacious secretions despite adequate IV fluid balance</mark>, and <mark>peak airway pressure alarms</mark> begin sounding. What nursing evaluation explains the cause?',
    cues: 'Airway Resistance | <mark>Secretion Plugging + High-Pressure Alarm</mark>',
    options: [
      { key: 'A', text: 'Tubing disconnection dropped airway resistance.' },
      { key: 'B', text: '<mark>Secretion obstruction/mucus plugging in the ETT narrowing the lumen</mark> triggered high-pressure alarm → verify heated humidity and perform sterile suction.' },
      { key: 'C', text: 'Cuff leak deflated the ETT balloon.' },
      { key: 'D', text: 'Client lung compliance normalized completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Thick secretions obstructing the artificial airway force the ventilator to generate higher driving pressure to push tidal volume, triggering <mark>HIGH-pressure alarms</mark>.',
    distractorAudit: {
      A: 'Low-Pressure Alarm Cause: Disconnection loses pressure.',
      B: 'Correct Analysis: Obstruction increases peak pressure → suctioning + adequate humidification restores patency.',
      C: 'Low-Pressure Alarm Cause: Cuff leak triggers low-pressure/low-volume alarm.',
      D: 'Opposite Physiology: High compliance lowers peak pressures.'
    },
    masteryRule: 'High-Pressure Vent Alarm = Secretions / Kink / Biting / Pneumo / Bronchospasm; Low-Pressure = Disconnect / Cuff Leak.'
  },
  {
    id: 'fn-ox-14',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which technique maximizes airway clearance during <mark>huff coughing (forced expiratory technique)</mark> compared to explosive repeated coughing in a client with COPD or cystic fibrosis?',
    cues: 'Airway Clearance | <mark>Huff Coughing Prevents Airway Collapse</mark>',
    options: [
      { key: 'A', text: 'Lie flat supine and cough continuously six times without breathing in.' },
      { key: 'B', text: '<mark>Take a slow deep breath, hold 2–3 seconds, then force air out smoothly with open glottis whispering "HA-HA-HA"</mark>.' },
      { key: 'C', text: 'Exhale completely to residual volume before straining Valsalva.' },
      { key: 'D', text: 'Use pursed-lip inhalation with nose pinched closed.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In emphysema/CF, high intrathoracic pressure during violent closed-glottis coughing collapses floppy small airways and traps secretions; <mark>open-glottis huffing</mark> propels mucus upward while preserving bronchiole patency.',
    distractorAudit: {
      A: 'Collapse & Fatigue: Supine prolonged violent coughing exhausts diaphragm and collapses alveoli.',
      B: 'Correct Technique: "Huffing" shears secretions upward without airway snap-shut.',
      C: 'Valsalva Risk: Raises ICP and drops venous preload unnecessarily.',
      D: 'Reversed Breathing: Pursed-lip breathing applies to slow prolonged EXHALATION, not inhalation.'
    },
    masteryRule: 'COPD Breath Control: Inhale Through Nose (2 Sec) → Exhale Slow Pursed-Lips (4+ Sec); Coughing = Open-Glottis Huffing.'
  },
  {
    id: 'fn-ox-15',
    domains: ['oxygenation-airway'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older post-operative client using a <mark>nasal cannula at 5 L/min</mark> for 48 hours complains of painful dry nasal burning and mild epistaxis. What supportive change is most appropriate?',
    cues: 'O2 Side Effect | <mark>High Nasal Cannula Flow (> 4 L/min) Dryness</mark>',
    options: [
      { key: 'A', text: 'Apply petroleum-based lip balm generously inside the nares.' },
      { key: 'B', text: '<mark>Attach a bubble humidifier bottle (distilled/sterile water) for flows ≥ 4 L/min and apply water-soluble nasal gel</mark>.' },
      { key: 'C', text: 'Shut off nasal oxygen immediately without checking SpO2.' },
      { key: 'D', text: 'Increase cannula flow to 10 L/min to moisten mucosa.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dry compressed oxygen delivered via nasal cannula <mark>at 4 L/min or higher</mark> desiccates nasal mucosa unless <mark>humidified</mark> and paired with <mark>water-soluble lubricant</mark> (never oil-based Vaseline).',
    distractorAudit: {
      A: 'Fire/Lipoid Pneumonia Hazard: Oil ignites in high O2 and scars lungs if aspirated.',
      B: 'Correct Action: Humidification ≥ 4 L/min preserves mucosal moisture safely.',
      C: 'Hypoxia Trap: Discontinuing O2 without orders/SpO2 stability endangers client.',
      D: 'Excessive Flow: Nasal cannulas cap at 6 L/min (~44% FiO2)—10 L/min only increases turbinate trauma without extra oxygenation.'
    },
    masteryRule: 'Nasal Cannula Ceiling = 6 L/min (24%–44%); Add Humidifier Anytime Flow ≥ 4 L/min.'
  },
  {
    id: 'fn-ox-16',
    domains: ['oxygenation-airway'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse teaches <mark>pursed-lip breathing</mark> to a client experiencing acute COPD dyspnea (SpO2 89%, RR 28). Which physiologic benefits occur when performed correctly? (Select all that apply.)',
    cues: 'COPD Pursed-Lip Mechanics | <mark>Intrinsic PEEP + Prolong Exhalation</mark>',
    options: [
      { key: 'A', text: 'Creates gentle positive back-pressure inside airways (<mark>auto-PEEP</mark>), splinting floppy bronchioles open during expiration.' },
      { key: 'B', text: 'Prolongs exhalation time (twice as long as inhalation) to blow off trapped <mark>CO2</mark>.' },
      { key: 'C', text: 'Slows respiratory rate and reduces dyspnea anxiety.' },
      { key: 'D', text: 'Encourages forceful rapid hyperventilation to wash out dead-space oxygen.' },
      { key: 'E', text: 'Helps prevent premature small-airway air-trapping collapse.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Pursed-lip breathing slows exhalation against partial lip resistance, keeping alveoli/bronchioles open longer to expel retained CO2 and improve tidal gas exchange.',
    distractorAudit: {
      A: 'Correct Mechanism: Splints diseased bronchioles open.',
      B: 'Correct Mechanism: Expels hypercapnic air trapping.',
      C: 'Correct Outcome: Restores calm breathing cadence.',
      D: 'Worsens Trapping: Rapid hyperventilation increases dead-space fatigue and air-trapping.',
      E: 'Correct Mechanism: Reduces late-expiratory dynamic airway compression.'
    },
    masteryRule: 'Pursed-Lip Breathing = Auto-PEEP Splints Bronchioles Open → Less Air Trapping → Lower CO2 & RR.'
  },
  {
    id: 'fn-ox-17',
    domains: ['oxygenation-airway'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'During assessment of a client with an established <mark>cuffed tracheostomy tube</mark>, which findings signal urgent airway safety intervention? (Select all that apply.)',
    cues: 'Cuffed Tracheostomy Emergencies | <mark>Vocalization Leak • SubQ Emphysema • Stridor</mark>',
    options: [
      { key: 'A', text: 'Client suddenly <mark>speaks loudly or air gushes upward around mouth while cuff is inflated</mark> (cuff rupture/underinflation).' },
      { key: 'B', text: 'Palpable <mark>rice-krispies crackling subcutaneous emphysema</mark> spreading along neck and clavicles.' },
      { key: 'C', text: 'Clear gentle misting inside a cool mist tracheostomy collar.' },
      { key: 'D', text: 'Bright red pulsating blood spurting around the tracheostomy stoma site synchronized with heartbeat.' },
      { key: 'E', text: 'SpO2 plunging to 84% with inability to pass a suction catheter down the inner cannula (mucus plug obstruction).' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Voice/air leak means lost seal/aspiration risk; <mark>subcutaneous emphysema</mark> means false tracheal tear; <mark>pulsatile stoma bleed</mark> means innominate artery fistula (catastrophic); blocked catheter + SpO2 84% requires immediate <mark>inner cannula removal/swap</mark>!',
    distractorAudit: {
      A: 'Correct Alert: Inflated cuff should prevent vocal cord air passage—leakage signals cuff rupture or underinflation.',
      B: 'Correct Alert: Air escaping into neck soft tissues demands surgical evaluation.',
      C: 'Expected Humidification: Warmed/cool sterile mist prevents dried crusts.',
      D: 'Correct Lethal Alert: Innominate artery erosion requires immediate surgical emergency & digital pressure rescue.',
      E: 'Correct Obstruction Rescue: Remove occluded disposable inner cannula immediately to restore lumen.'
    },
    masteryRule: 'Cuff Speech = Leak; Neck Crackles = SubQ Air Tear; Suction Stuck = Pull Inner Cannula Out STAT!'
  },
  {
    id: 'fn-ox-18',
    domains: ['oxygenation-airway'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which steps protect a client undergoing <mark>endotracheal intubation</mark> or immediate verification of ETT placement? (Select all that apply.)',
    cues: 'ETT Placement Verification | <mark>Waveform Capnography Gold Standard</mark>',
    options: [
      { key: 'A', text: 'Continuous <mark>end-tidal waveform capnography (ETCO2)</mark> immediately post-insertion (gold standard).' },
      { key: 'B', text: 'Auscultate bilaterally over lung fields AND epigastrium to confirm absence of stomach gurgling.' },
      { key: 'C', text: 'Observe symmetrical chest rise and obtain follow-up portable <mark>chest radiograph (tip 2–4 cm above carina)</mark>.' },
      { key: 'D', text: 'Rely solely on moisture condensation inside the plastic ETT barrel to verify tracheal placement.' },
      { key: 'E', text: 'Document exact centimeter depth mark at the client’s incisor teeth/lip line every shift.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: '<mark>Waveform capnography (ETCO2)</mark> instantly differentiates trachea from esophagus; chest auscultation, chest X-ray tip confirmation, and charting centimeter lip depth monitor dislodgment or right mainstem migration.',
    distractorAudit: {
      A: 'Correct Gold Standard: Sustained CO2 waveforms prove alveolar gas exchange.',
      B: 'Correct Check: Right mainstem advancement silences left chest breath sounds; esophageal placement gurgles over stomach.',
      C: 'Correct Confirmation: CXR confirms anatomical height above carina.',
      D: 'Unreliable Trap: Esophageal air can produce moisture vapor inside tubing—never rely on condensation.',
      E: 'Correct Surveillance: Shift in cm depth alerts inward migration or impending extubation.'
    },
    masteryRule: 'ETT Placement Proof: 1) Waveform ETCO2 (Immediate Gold Standard), 2) Auscultate Stomach/Lungs, 3) CXR Tip 2–4 cm Above Carina.'
  },
  {
    id: 'fn-ox-19',
    domains: ['oxygenation-airway'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which actions improve oxygenation in a hospitalized client with <mark>severe acute pulmonary secretions and early postoperative atelectasis</mark>? (Select all that apply.)',
    cues: 'Airway Clearance Bundle | <mark>Ambulation • Hydration • Splinting</mark>',
    options: [
      { key: 'A', text: 'Early progressive <mark>ambulation</mark> paired with <mark>adequate oral/IV hydration</mark> (unless fluid-restricted) to liquefy thick mucus.' },
      { key: 'B', text: 'Administer ordered analgesia 30 minutes prior and teach <mark>incisional pillow splinting</mark> before deep breathing and coughing.' },
      { key: 'C', text: 'Maintain <mark>High-Fowler / semi-Fowler positioning</mark> so diaphragm descends downward freely.' },
      { key: 'D', text: 'Restrict all oral fluids strictly below 500 mL/day regardless of cardiac function.' },
      { key: 'E', text: 'Coach hourly <mark>incentive spirometry</mark> (10 slow deep breaths).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Mobilization, hydration, splinted pain-controlled deep expansion, diaphragm-lowering upright position, and IS aggressively reverse postoperative alveolar collapse.',
    distractorAudit: {
      A: 'Correct Bundle: Fluid thins mucus viscosity for mucociliary clearance.',
      B: 'Correct Bundle: Pain control + splinting lets abdominal surgery clients take full deep breaths.',
      C: 'Correct Positioning: Gravity drops abdominal contents away from lung bases.',
      D: 'Harmful Error: Fluid restriction thickens secretions into obstructive mucus plugs.',
      E: 'Correct Bundle: Reopens basilar alveoli hourly.'
    },
    masteryRule: 'Atelectasis Recovery = High-Fowler + Ambulate Early + Hydrate + Pain-Controlled Splinted Deep Breathing/IS.'
  },
  {
    id: 'fn-ox-20',
    domains: ['oxygenation-airway'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Reviewing a post-op client’s bedside respiratory status, which findings confirm <mark>successful resolution of acute hypoxemia</mark>? (Select all that apply.)',
    cues: 'Hypoxia Resolution Evaluation | <mark>Compare Objective Cues</mark>',
    options: [
      { key: 'A', text: 'Alert, calm orientation to person, place, time, and situation (restlessness resolved).' },
      { key: 'B', text: 'Unlabored respiratory rate decreased from 29 to <mark>16 breaths/min</mark> without accessory muscle retraction.' },
      { key: 'C', text: 'Pulse oximetry rising smoothly to <mark>96%–98%</mark> (or 88%–92% in known hypercapnic COPD).' },
      { key: 'D', text: 'New dusky gray circumoral pallor around the lips.' },
      { key: 'E', text: 'Heart rate slowing from compensatory 124 bpm down to baseline 78 bpm.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Oxygenation restoration terminates sympathetic stress: restlessness clears, tachypnea and tachycardia resolve toward baseline, and SpO2 meets disease-appropriate goals.',
    distractorAudit: {
      A: 'Correct Improvement: Cerebral oxygenation restores calm mental clarity.',
      B: 'Correct Improvement: Work of breathing normalizes.',
      C: 'Correct Improvement: Hemoglobin saturation reaches target range.',
      D: 'Deterioration Cue: Circumoral cyanosis/pallor indicates worsening hypoxemia.',
      E: 'Correct Improvement: Normalizing cardiac rate confirms decreased hypoxic sympathetic drive.'
    },
    masteryRule: 'Evaluating O2 Therapy Success = Calm Mental Status + Normalized RR/HR + Target SpO2 (Zero Accessory Muscle Use).'
  },

  // ==================== DOMAIN 8: elimination (18 Single + 5 SATA = 23 new; +2 existing = 25 total) ====================
  {
    id: 'fn-el-01',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Six hours after removal of an indwelling Foley catheter, a postoperative client reports <mark>suprapubic pressure and inability to void</mark>. What should the nurse do FIRST?',
    cues: 'Post-Catheter Voiding Trial | <mark>Bladder Scan BEFORE Straight Cath</mark>',
    options: [
      { key: 'A', text: 'Insert an indwelling Foley catheter immediately using an invasive kit.' },
      { key: 'B', text: '<mark>Perform a non-invasive portable bedside bladder ultrasound scan</mark> to measure exact residual volume.' },
      { key: 'C', text: 'Administer IV furosemide 40 mg to stimulate kidney output.' },
      { key: 'D', text: 'Wait until morning rounds (10 more hours) to see if spontaneous void occurs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Always apply least-invasive verification first: a <mark>bladder scanner</mark> distinguishes true urinary retention (> 300–500 mL needing intermittent straight cath per order) from low urine production/dehydration, avoiding unnecessary CAUTI catheterization.',
    distractorAudit: {
      A: 'Premature Invasive Step: Blind re-insertion without measuring volume increases CAUTI risk if oliguria is renal/fluid-related.',
      B: 'Correct Priority: Objective scan confirms retention (>300 mL) vs oliguria (<100 mL).',
      C: 'Dangerous Trap: Giving a diuretic into an obstructed/retentive bladder causes painful overdistention and rupture/hydronephrosis.',
      D: 'Urosepsis/Damage Risk: 16 hours of acute retention causes bladder injury.'
    },
    masteryRule: 'Inability to Void Post-Cath / Post-Op → Non-Invasive Bladder Scan FIRST (Not Immediate Re-Catheterization or Diuretics!).'
  },
  {
    id: 'fn-el-02',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'On day 2 following sigmoid colon resection, the nurse assesses the client’s new abdominal colostomy stoma and observes it is <mark>pale dusky purple-black and cold to touch with dark blood ooze</mark>. What is the PRIORITY action?',
    cues: 'Stoma Assessment Emergency | <mark>Purple-Black Cold Stoma</mark>',
    options: [
      { key: 'A', text: 'Reassure the client that dark bruising is normal for 7 days post-op and place a dark opaque pouch.' },
      { key: 'B', text: '<mark>Notify the surgeon IMMEDIATELY</mark>; this signals acute stoma <mark>ischemia/necrosis</mark> requiring urgent surgical revision.' },
      { key: 'C', text: 'Irrigate the stoma vigorously with warm saline enema fluid.' },
      { key: 'D', text: 'Cut the adhesive wafer flange tighter right against the stoma edge to compress bleeding.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A healthy stoma MUST remain <mark>beefy red or pink and moist</mark>; a <mark>dusky blue, purple, black, or dry pale white stoma</mark> indicates compromised mesenteric arterial blood supply (necrosis) requiring STAT surgical intervention.',
    distractorAudit: {
      A: 'Fatal Miss: Necrotic bowel sloughs and leads to fecal peritonitis.',
      B: 'Correct Emergency Escalation: Dusky/black stoma = vascular necrosis emergency.',
      C: 'Perforation Risk: Irrigating ischemic necrosing bowel tears fragile mucosa.',
      D: 'Strangulation Error: Wafer opening must leave <mark>1/8 inch (2–3 mm)</mark> clearance—tight flanges strangulate stoma perfusion!'
    },
    masteryRule: 'Stoma Color: Beefy Red & Moist = Healthy; Pale/Dusky/Black = Ischemia/Necrosis → Notify Surgeon STAT (Wafer Cut 1/8" Larger!).'
  },
  {
    id: 'fn-el-03',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While inserting an <mark>indwelling Foley catheter in an adult male client</mark>, the nurse inflates the 10 mL balloon, and the client <mark>cries out in sharp severe pain and zero urine drains</mark>. What must the nurse do immediately?',
    cues: 'Foley Insertion Error | <mark>Severe Pain on Balloon Inflation + No Urine</mark>',
    options: [
      { key: 'A', text: 'Pull gently downward on the catheter to seat the balloon securely.' },
      { key: 'B', text: '<mark>STOP inflation immediately, deflate the balloon completely, and advance the catheter fully to the bifurcation hub before re-attempting inflation</mark>.' },
      { key: 'C', text: 'Inject 10 more mL sterile water rapidly so the balloon clears prostatic resistance.' },
      { key: 'D', text: 'Administer IV morphine to help the client tolerate balloon expansion.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sharp pain during balloon inflation with no urine flow indicates the balloon is expanding <mark>inside the prostatic/penile urethra</mark> rather than the bladder—continuing inflation ruptures the urethra.',
    distractorAudit: {
      A: 'Urethral Tear: Pulling an inflated urethral balloon shreds the mucosa.',
      B: 'Correct Rescue: Immediate deflation prevents urethral rupture; advance catheter all the way to the Y-hub until urine flows cleanly.',
      C: 'Catastrophic Injury: Overinflating inside urethra causes severe hemorrhage and stricture.',
      D: 'Masking Trauma: Opioids hide ongoing urethral tearing.'
    },
    masteryRule: 'Pain on Balloon Inflation = Balloon Is in Urethra → Deflate STAT + Advance Full Length to Y-Bifurcation!'
  },
  {
    id: 'fn-el-04',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A bedbound client receiving opioid analgesia has had no bowel movement in 7 days and exhibits <mark>oozing small liquid brown stool streaking around a hard palpable rectal mass</mark>. While performing ordered <mark>manual fecal disimpaction</mark>, the client’s HR suddenly drops from <mark>76 to 44 bpm with dizziness</mark>. What is the priority action?',
    cues: 'Manual Disimpaction Crisis | <mark>Liquid Overflow + Vagal Bradycardia (HR 44)</mark>',
    options: [
      { key: 'A', text: 'Finish breaking apart the remaining fecal mass rapidly within 2 minutes.' },
      { key: 'B', text: '<mark>STOP the procedure immediately, remove gloved finger slowly, assess vitals/ECG, and position flat</mark> until heart rate recovers.' },
      { key: 'C', text: 'Administer a tap-water soap suds enema right away to speed clearance.' },
      { key: 'D', text: 'Give oral loperamide for watery diarrhea.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Digital rectal manipulation stimulates the <mark>parasympathetic vagus nerve</mark>, precipitating severe <mark>bradycardia and vasovagal syncope</mark> (especially in older/cardiac adults); cease stimulation immediately if HR plunges or dizziness occurs.',
    distractorAudit: {
      A: 'Cardiac Arrest Risk: Continued vagal stimulation worsens AV block and asystole.',
      B: 'Correct Priority: Immediate cessation ends vagal firing safely.',
      C: 'Aggravates Vagal Shock: Rectal fluid instillation amplifies vagal distention.',
      D: 'Fatal Misdiagnosis Trap: Small liquid oozing around a rock-hard rectum is OVERFLOW around impaction—antidiarrheals worsen impaction and risk perforation.'
    },
    masteryRule: 'Watery Ooze + Constipation History = Fecal Impaction Overflow! Stop Digital Disimpaction Immediately if HR Drops (Vagal Syncope).'
  },
  {
    id: 'fn-el-05',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>cleansing enema administration</mark> for an adult client prior to bowel imaging, the client complains of intense abdominal cramping after 350 mL has instilled. What is the safest bedside adjustment?',
    cues: 'Enema Administration | <mark>Cramping After 350 mL + Left Sims</mark>',
    options: [
      { key: 'A', text: 'Raise the enema bag 36 inches above the bed so all 1,000 mL finishes faster.' },
      { key: 'B', text: '<mark>Clamp the tubing temporarily (30–60 sec) or lower bag height (keep ≤ 12–18 inches above rectum) until cramping eases</mark>, coaching slow mouth breathing.' },
      { key: 'C', text: 'Pull out the rectal tip halfway while keeping solution flowing fast.' },
      { key: 'D', text: 'Instruct the client to bear down hard against the clamped tubing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High hydrostatic bag height (> 18 inches) blasts solution rapidly against colonic stretch receptors, risking perforation/cramping; <mark>clamping temporarily and lowering height ≤ 12–18 inches in Left Sims position</mark> lets bowel spasm relax smoothly.',
    distractorAudit: {
      A: 'Perforation Hazard: Raising to 36 inches spikes intraluminal pressure dangerously.',
      B: 'Correct Technique: Pausing flow + low height (≤ 18 in) restores comfort safely.',
      C: 'Expulsion/Leakage: Dislodging tubing floods bed without finishing preparation.',
      D: 'Worsens Cramp: Valsalva expels solution prematurely.'
    },
    masteryRule: 'Cleansing Enema: Left Sims Position + Tip 3–4 Inches Toward Umbilicus + Bag ≤ 18 Inches Max + Clamp Briefly for Cramps.'
  },
  {
    id: 'fn-el-06',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with a <mark>new ascending ileostomy (right lower quadrant)</mark> asks what consistency and management to expect compared to a descending sigmoid colostomy. Which explanation is clinically accurate?',
    cues: 'Ileostomy vs Colostomy Physiology | <mark>Liquid Digestive Output + Fluid/K+ Risk</mark>',
    options: [
      { key: 'A', text: '"Expect formed solid brown stool once daily, so routine enema irrigation will keep it clean."' },
      { key: 'B', text: '"Because output bypasses the large colon’s water-reabsorbing loop, expect <mark>continuous liquid-to-paste enzymatic drainage—empty pouch at 1/3 full, protect skin barrier tightly, and monitor dehydration/hypokalemia</mark>."' },
      { key: 'C', text: '"Take osmotic laxatives every morning if liquid stool fills the pouch."' },
      { key: 'D', text: '"Swallow enteric-coated extended-release tablets normally because the small bowel absorbs them completely."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'An <mark>ileostomy</mark> bypasses the entire water-absorbing colon, discharging <mark>continuous digestive-enzyme liquid output</mark> that digests unprotected peristomal skin rapidly and depletes fluids, sodium, and potassium; <mark>NEVER irrigate an ileostomy</mark> and avoid time-release pills that wash out undissolved.',
    distractorAudit: {
      A: 'Sigmoid Trap: Formed daily stool and scheduled irrigation apply to left-sided descending/sigmoid colostomies ONLY.',
      B: 'Correct Teaching: Continuous corrosive liquid drains → empty at 1/3–1/2 full, ensure tight barrier ring, hydrate + replace K+.',
      C: 'Dehydration Crisis: Laxatives precipitate hypovolemic shock in ileostomy clients.',
      D: 'Absorption Failure: Time-release/enteric tablets appear intact in the pouch—use chewables/liquids.'
    },
    masteryRule: 'Ileostomy = Continuous Enzyme Liquid (NEVER Irrigate, High Dehydration/Low K+ Risk, Avoid ER/EC Pills); Sigmoid Colostomy = Formed.'
  },
  {
    id: 'fn-el-07',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When obtaining a <mark>sterile urine culture specimen from a client with an existing indwelling Foley catheter</mark>, from which site must the nurse aspirate the sample?',
    cues: 'Sterile Catheter Urine Sample | <mark>Port Scrubbing vs Drainage Bag Trap</mark>',
    options: [
      { key: 'A', text: 'Open the bottom drainage bag spigot cleanly and catch 10 mL into a sterile cup.' },
      { key: 'B', text: '<mark>Clamp tubing briefly below the sampling port if empty, scrub needleless sampling port with alcohol/CHG 15 sec, let dry, and aspirate via sterile syringe</mark>.' },
      { key: 'C', text: 'Disconnect the catheter-to-tubing junction for 5 seconds and let urine drip into a specimen cup.' },
      { key: 'D', text: 'Pierce the rubber drainage tubing shaft gently with a 21-gauge needle.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Drainage bag urine sits stagnant and heavily colonized (false positives), and breaking the closed junction introduces CAUTI pathogens; use the <mark>built-in disinfected sampling port</mark> exclusively.',
    distractorAudit: {
      A: 'Invalid Sample: Stagnant bag urine yields false bacterial colonization.',
      B: 'Correct Asepsis: Port aspiration keeps closed circuit sterile and captures fresh kidney/bladder urine.',
      C: 'CAUTI Breach: NEVER disconnect a closed Foley drainage junction.',
      D: 'Leak Hazard: Puncturing silicone/latex catheter shafts ruins balloon/drainage lumens (use needleless sampling port).'
    },
    masteryRule: 'Foley Urine Culture = Aspirate ONLY From Scrubbed Needleless Port (Never From Bag or Disconnected Junction!).'
  },
  {
    id: 'fn-el-08',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Six hours after <mark>transurethral resection of the prostate (TURP)</mark> with <mark>continuous bladder irrigation (CBI)</mark>, the nurse observes drainage tubing turning <mark>thick ketchup-red with large clots, client bladder spasms 9/10, and zero outflow despite 300 mL inflow over 45 min</mark>. What is the priority nursing action?',
    cues: 'CBI TURP Obstruction | <mark>No Outflow + Ketchup-Red Clots + Severe Spasm</mark>',
    options: [
      { key: 'A', text: 'Increase continuous irrigation flow rate to maximum wide-open to force clots downward.' },
      { key: 'B', text: '<mark>Stop continuous CBI inflow, check for tubing kinks, perform prescribed gentle sterile manual syringe irrigation (50 mL NS) to clear clots, and notify urologist</mark>.' },
      { key: 'C', text: 'Administer oral ibuprofen and recheck outflow in 2 hours.' },
      { key: 'D', text: 'Pull out the three-way Foley catheter completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Running CBI inflow against a clot-obstructed outlet acutely overdistends the surgical bladder capsule, triggering hemorrhagic spasm and rupture; pause inflow, clear kinks, gently manually irrigate per order to restore <mark>light pink ("fruit punch")</mark> drainage.',
    distractorAudit: {
      A: 'Rupture Hazard: Forcing more inflow into a plugged bladder triggers extreme hemorrhage and perforation.',
      B: 'Correct Protocol: Stop inflow against blockage, remove clot obstruction safely per protocol, track exact Net Urine Output (Total Out minus CBI In).',
      C: 'Delayed Rupture: Bladder overdistention cannot wait 2 hours.',
      D: 'Hemorrhage Loss: Traction catheter compresses prostatic bed bleeding—never pull.'
    },
    masteryRule: 'CBI Flow Rule: Keep Drainage Light Pink; If Blocked/Bright Ketchup-Red + Severe Spasm → PAUSE Inflow, Check Kinks, Gently Irrigate Per Order.'
  },
  {
    id: 'fn-el-09',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which client undergoing bowel preparation should <mark>NEVER receive a fleet sodium phosphate enema or harsh stimulant laxative</mark>?',
    cues: 'Enema/Laxative Contraindications | <mark>Acute Appendicitis / Paralytic Ileus / Renal Failure</mark>',
    options: [
      { key: 'A', text: 'Healthy 45-year-old preparing for outpatient screening colonoscopy.' },
      { key: 'B', text: 'Client presenting with <mark>acute fever, leukocytosis, rebound RLQ abdominal tenderness (suspected appendicitis), or stage 4 CKD</mark>.' },
      { key: 'C', text: 'Ambulatory post-knee surgery client taking daily stool softeners.' },
      { key: 'D', text: 'Client consuming adequate dietary fiber and 2,000 mL water daily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Enemas or peristaltic laxatives inside <mark>acute appendicitis/bowel obstruction</mark> violently rupture the inflamed bowel wall, while <mark>phosphate enemas cause lethal hyperphosphatemia and hypocalcemia</mark> in renal disease.',
    distractorAudit: {
      A: 'Safe Candidate: Pre-colonoscopy prep is standard.',
      B: 'Correct Contraindications: Acute surgical abdomen risks perforation; CKD risks fatal phosphate toxicity.',
      C: 'Low-Risk Profile: Docusate softens stool gently.',
      D: 'No Enema Needed: Normal physiology.'
    },
    masteryRule: 'NEVER Give Enemas/Laxatives in Acute Unexplained Abdomen (Appendicitis) or Suspected Obstruction; Avoid Phosphate Enemas in Renal Failure.'
  },
  {
    id: 'fn-el-10',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client recovering from <mark>urinary tract infection and acute dehydration</mark> undergoes repeat urinalysis. Which lab result confirms adequate hydration and resolution?',
    cues: 'Urinalysis Normal Parameters | <mark>Specific Gravity • Leukocyte Esterase • Nitrites</mark>',
    options: [
      { key: 'A', text: 'Urine specific gravity 1.036, positive leukocyte esterase, positive nitrites.' },
      { key: 'B', text: '<mark>Pale straw clear urine, specific gravity 1.012, negative nitrites, negative leukocyte esterase</mark>.' },
      { key: 'C', text: 'Dark amber urine with specific gravity 1.032 and 3+ protein.' },
      { key: 'D', text: 'Urine output 18 mL/hr with cloudy sediment.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal <mark>urine specific gravity is 1.005–1.030</mark> (well-hydrated ~1.010–1.020), and resolution of gram-negative UTI clears bacterial <mark>nitrites</mark> and neutrophil <mark>leukocyte esterase</mark>.',
    distractorAudit: {
      A: 'Active Infection & Dehydration: > 1.030 concentrated + positive nitrites/leukocytes = unresolved UTI.',
      B: 'Correct Normalization: Well-hydrated neutral specific gravity and sterile negative dipstick.',
      C: 'Dehydration & Glomerular Leak: High specific gravity + proteinuria remains abnormal.',
      D: 'Oliguria Emergency: < 30 mL/hr signals renal hypoperfusion or catheter kink.'
    },
    masteryRule: 'Normal Urine Specific Gravity = 1.005–1.030 (>1.030 = Concentrated/Dehydrated; <1.005 Fixed = Diabetes Insipidus).'
  },
  {
    id: 'fn-el-11',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>bladder retraining</mark> for a cognitively intact client experiencing <mark>stress urinary incontinence</mark> (coughing/laughing leaks) after childbirth, which intervention is most effective?',
    cues: 'Urinary Incontinence Types | <mark>Stress (Pelvic Muscle Weakness) vs Urge</mark>',
    options: [
      { key: 'A', text: 'Restrict daily fluid intake below 800 mL so the bladder stays nearly empty.' },
      { key: 'B', text: '<mark>Perform daily Kegel pelvic floor muscle contractions (hold 5–10 sec, relax 10 sec, 3 sets/day)</mark> and brace pelvic floor before coughing.' },
      { key: 'C', text: 'Request permanent indwelling Foley catheter placement for convenience.' },
      { key: 'D', text: 'Practice Credé manual suprapubic compression maneuver.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Stress incontinence stems from weakened pelvic floor sphincter support during intra-abdominal pressure spikes; <mark>Kegel pelvic floor strengthening</mark> and "the knack" pre-cough squeeze cure/improve leakage without risking concentrated-urine UTIs.',
    distractorAudit: {
      A: 'Irritation/UTI Hazard: Fluid restriction concentrates acidic urine, irritating the detrusor and causing UTIs.',
      B: 'Correct First-Line Therapy: Builds pelvic sphincter tone safely.',
      C: 'CAUTI Abuse: Chronic catheters must never replace incontinence rehabilitation.',
      D: 'Wrong Indication: Credé maneuver expresses neurogenic flaccid retention bladders (overflow), not stress sphincter weakness.'
    },
    masteryRule: 'Stress Incontinence = Kegel Exercises + Weight Control; Urge/Overactive = Timed Voiding + Avoid Caffeine/Bladder Irritants.'
  },
  {
    id: 'fn-el-12',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client how to obtain a <mark>clean-catch midstream urine specimen</mark> at home for suspected cystitis, which instruction ensures the lab sample is uncontaminated?',
    cues: 'Clean-Catch Midstream Technique | <mark>Meatal Prep + Void Initial Stream Into Toilet</mark>',
    options: [
      { key: 'A', text: 'Collect the very first 10 mL burst directly into the sterile cup before wiping.' },
      { key: 'B', text: '<mark>Cleanse urethral meatus front-to-back with antiseptic wipe, start urinating into toilet briefly to flush distal flora, then catch midstream cleanly</mark> without touching inside rim.' },
      { key: 'C', text: 'Bring the morning urine sample in a rinsed kitchen jar left at room temp for 8 hours.' },
      { key: 'D', text: 'Wipe peri-area from anus toward pubis twice.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'The initial urine stream flushes normal distal urethral flora into the toilet so the <mark>midstream specimen</mark> inside a sterile container accurately isolates true bladder pathogens.',
    distractorAudit: {
      A: 'Skin/Urethral Contamination: Initial stream catches external perineal bacteria.',
      B: 'Correct Specimen Technique: Captures sterile midstream urine after antiseptic cleanse.',
      C: 'Overgrowth Error: Unrefrigerated >1–2 hours multiplies contaminant bacteria wildly.',
      D: 'Fecal Contamination: Always wipe front-to-back.'
    },
    masteryRule: 'Clean-Catch Midstream: Clean Front-to-Back → Pee Initial Stream in Toilet → Catch Midstream in Sterile Cup → Lab < 30–60 Min (or Refrigerate).'
  },
  {
    id: 'fn-el-13',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized client presents with <mark>severe oliguria</mark> requiring immediate clinical investigation rather than reassurance?',
    cues: 'Hourly Renal Perfusion Threshold | <mark>Minimum Adult UOP 30 mL/hr</mark>',
    options: [
      { key: 'A', text: 'Client voiding 450 mL over an 8-hour night shift (56 mL/hr).' },
      { key: 'B', text: '<mark>Post-op client draining only 40 mL total over the past 2 hours (20 mL/hr) with BP 94/58 mmHg</mark>.' },
      { key: 'C', text: 'Client voiding 1,850 mL clear pale yellow urine in 24 hours.' },
      { key: 'D', text: 'Client drinking 1,500 mL oral fluid with urine output 1,400 mL/day.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Minimum safe adult renal perfusion output is <mark>≥ 30 mL/hr</mark> (0.5 mL/kg/hr); <mark>20 mL/hr alongside borderline hypotension</mark> indicates prerenal hypovolemia or catheter kink requiring immediate assessment.',
    distractorAudit: {
      A: 'Adequate Output: 56 mL/hr exceeds the 30 mL/hr floor.',
      B: 'Correct Oliguria Alert: < 30 mL/hr for 2 consecutive hours threatens ischemic AKI — verify Foley patency/bladder scan + fluid status + call provider.',
      C: 'Normal Total: ~77 mL/hr is healthy.',
      D: 'Balanced I&O: Output closely tracks fluid intake.'
    },
    masteryRule: 'Report Adult Urine Output < 30 mL/hr Immediately (Check Tubing Kink → Bladder Scan → Assess Volume/BP → Notify MD).'
  },
  {
    id: 'fn-el-14',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client diagnosed with <mark>urostomy (ileal conduit)</mark> asks about normal mucus strands appearing inside the clear urostomy drainage pouch. How should the nurse respond?',
    cues: 'Ileal Conduit (Urostomy) Teaching | <mark>Intestinal Mucus in Urine Is Normal</mark>',
    options: [
      { key: 'A', text: '"Mucus shreds mean an immediate severe kidney rejection infection—come to the ED."' },
      { key: 'B', text: '<mark>"Because surgeons create the conduit from a small piece of your intestine, intestinal lining naturally secretes harmless mucus shreds into your urine—stay well hydrated to keep flow smooth."</mark>' },
      { key: 'C', text: '"Restrict water below 1 L/day to dry up mucus production."' },
      { key: 'D', text: '"Wait until the bag completely fills to the top before emptying."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In an ileal conduit, ureters drain into an isolated segment of ileum whose goblet cells continue lifelong <mark>mucus secretion</mark>; generous hydration (<mark>2,000–3,000 mL/day</mark>) prevents mucus plugs and stones, whereas foul odor/hematuria/flank pain signals UTI.',
    distractorAudit: {
      A: 'False Alarm: Scanty mucus shreds in an ileal conduit are expected normal anatomy.',
      B: 'Correct Education: Reassures client accurately while encouraging high hydration.',
      C: 'Stone/UTI Risk: Restricting fluids thickens mucus plugs and causes obstructive pyelonephritis.',
      D: 'Seal Failure Risk: Heavy full bags pull off peristomal wafers; empty at 1/3–1/2 full (attach bedside overnight night drainage bag!).'
    },
    masteryRule: 'Ileal Conduit Urostomy: Mucus in Urine Is NORMAL; Push 2–3 L Fluids; NEVER Insert Rectal/Foley Suppositories; Connect Night Bag.'
  },
  {
    id: 'fn-el-15',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Prior to removing a <mark>postoperative client’s indwelling urinary catheter</mark>, which nursing step is essential to avoid urethral trauma?',
    cues: 'Foley Removal Protocol | <mark>Verify Complete Balloon Deflation</mark>',
    options: [
      { key: 'A', text: 'Cut the clear inflation valve arm cleanly with scissors to speed passive draining.' },
      { key: 'B', text: '<mark>Attach a slip-tip syringe to the inflation port and allow passive/gentle aspiration of the exact documented mL volume (typically 10 mL) until the balloon completely collapses before gentle steady removal</mark>.' },
      { key: 'C', text: 'Tug quickly with 3 mL left in balloon to ease passage past the sphincter.' },
      { key: 'D', text: 'Insert an extra 5 mL sterile water first to break calcium crusts.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Confirming complete syringe withdrawal of the exact instilled volume ensures a flat balloon without mucosal laceration; <mark>cutting the inflation port valve can trap the fluid inside</mark> when internal lumen rubber snaps shut.',
    distractorAudit: {
      A: 'Retention Hazard: Cutting the port valve frequently causes lumen recoil, trapping an inflated balloon inside the bladder.',
      B: 'Correct Protocol: Passive/gentle syringe withdrawal collapses the balloon cleanly before smooth withdrawal and documented first void within 4–6h.',
      C: 'Urethral Mutilation: Any retained balloon tears the internal sphincter.',
      D: 'Risk Escalation: Adding more volume increases over-distention or burst fragments.'
    },
    masteryRule: 'Foley Removal: Aspirate Entire Documented Balloon Volume Gently Into Syringe → Smooth Withdraw → Document First Void Within 4–6 Hr.'
  },
  {
    id: 'fn-el-16',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with acute constipation asks how <mark>bulk-forming laxatives (psyllium/Metamucil)</mark> work compared to stimulant laxatives like senna. Which client teaching point is <mark>MOST critical for preventing esophageal/bowel obstruction</mark>?',
    cues: 'Bulk-Forming Laxative Safety | <mark>Full Glass of Water Immediately</mark>',
    options: [
      { key: 'A', text: 'Swallow the dry psyllium powder straight followed by a tiny sip of juice at bedtime.' },
      { key: 'B', text: '<mark>Stir briskly into 8 oz of cool water, drink IMMEDIATELY before thickening, and follow with another full 8-oz glass of water</mark>.' },
      { key: 'C', text: 'Expect explosive liquid diarrhea within 15 minutes of swallowing.' },
      { key: 'D', text: 'Take simultaneously at the exact same minute as oral digoxin and warfarin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Psyllium absorbs water and swells rapidly into a dense gel; swallowing without <mark>full hydration swells into an obstructing esophageal or intestinal mass</mark> (expect gentle onset in 12–72 hours).',
    distractorAudit: {
      A: 'Asphyxiation/Impaction Hazard: Dry psyllium swells in the esophagus or lumen.',
      B: 'Correct Safety Teaching: Immediate double hydration ensures safe gentle fecal bulk without obstruction.',
      C: 'Slow Onset Trap: Bulk laxatives take 12–72 hours (unlike rapid sorbitol/magnesium citrate).',
      D: 'Binding Trap: Fiber binds oral medications—separate psyllium by 2 hours from digoxin/warfarin/thyroid meds.'
    },
    masteryRule: 'Psyllium (Metamucil) = Drink With 8 oz + Extra 8 oz Water Immediately; Separate Other Meds by 2 Hrs!'
  },
  {
    id: 'fn-el-17',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an adult client’s bedside stool specimen reveals <mark>black, sticky, tar-like, foul-smelling feces (melena)</mark> in a client who takes daily high-dose ibuprofen for arthritis. What does this signify?',
    cues: 'Stool Color Diagnostics | <mark>Black Tarry Melena vs Bright Hematochezia</mark>',
    options: [
      { key: 'A', text: 'Low-rectal hemorrhoid bleeding near the anal verge.' },
      { key: 'B', text: '<mark>Upper gastrointestinal bleeding (stomach/duodenal peptic ulcer digested by gastric acid)</mark> — confirm not taking bismuth or oral iron, and check Hgb/vitals.' },
      { key: 'C', text: 'Complete biliary obstruction preventing bile pigment entry.' },
      { key: 'D', text: 'Expected response to high-fiber whole grains.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Blood exposed to gastric hydrochloric acid and intestinal bacteria turns <mark>jet-black and tarry (melena)</mark>, signaling <mark>NSAID-induced upper GI ulcer hemorrhage</mark> (rule out benign darkening from Pepto-Bismol or iron pills).',
    distractorAudit: {
      A: 'Bright Red Trap: Hemorrhoids and lower colonic lesions bleed bright red (hematochezia).',
      B: 'Correct Correlation: Chronic NSAID + tarry black stool = bleeding peptic ulcer until ruled out.',
      C: 'Clay Stool Trap: Biliary blockage produces pale gray/clay-colored stools.',
      D: 'False Normalcy: Fiber produces soft light-brown stools, never black tarry ooze.'
    },
    masteryRule: 'Stool Hues: Black Tarry = Upper GI Bleed (Verify vs Iron/Bismuth); Bright Red = Lower GI/Hemorrhoids; Clay/Gray = Biliary Obstruction.'
  },
  {
    id: 'fn-el-18',
    domains: ['elimination'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>urinary retention from benign prostatic hyperplasia (BPH)</mark> undergoes catheter insertion and <mark>900 mL of dark urine drains within the first 5 minutes</mark>. Why do protocols monitor vitals closely during rapid decompression?',
    cues: 'Rapid Bladder Decompression | <mark>Clamp/Monitor Vasovagal Hypotension & Hematuria</mark>',
    options: [
      { key: 'A', text: 'Sudden bladder emptying shifts large blood volume into pelvic vessels, triggering <mark>vasovagal hypotension, syncope, or bladder mucosal bleeding</mark>.' },
      { key: 'B', text: 'Draining > 500 mL guarantees spontaneous recovery of kidney failure within 1 hour.' },
      { key: 'C', text: 'Quick decompression immediately shrinks prostate tissue size permanently.' },
      { key: 'D', text: 'Rapid draining raises systemic hypertension to > 200 mmHg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Sudden release of massive intravesical pressure triggers splanchnic vasodilation and vagal bradycardia (<mark>hypotension/syncope</mark>) plus mucosal decompression hematuria; assess vitals and hematuria closely per institutional decompression policy.',
    distractorAudit: {
      A: 'Correct Mechanism: Sudden vascular shift drops cerebral perfusion.',
      B: 'Post-Obstructive Diuresis Alert: Kidney recovery can trigger dangerous polyuria/electrolyte loss rather than instant normalization.',
      C: 'Anatomical Myth: Catheters drain urine past enlarged tissue without shrinking prostatic adenoma.',
      D: 'Opposite Change: Vasovagal decompression lowers blood pressure (though unrelieved pain before drainage raises BP).'
    },
    masteryRule: 'Massive Bladder Decompression (>750–1,000 mL): Monitor Vitals for Vasovagal Hypotension + Post-Obstructive Diuresis.'
  },
  {
    id: 'fn-el-19',
    domains: ['elimination'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse implements the hospital <mark>CAUTI (Catheter-Associated UTI) Reduction Bundle</mark>. Which evidence-based actions sharply reduce catheter infections? (Select all that apply.)',
    cues: 'CAUTI Prevention Bundle | <mark>Indications • Closed System • Early Removal</mark>',
    options: [
      { key: 'A', text: 'Insert indwelling catheters ONLY for strict medical indications (e.g., acute retention/obstruction, critical I&O, selected surgeries)—never purely for staff incontinence convenience.' },
      { key: 'B', text: 'Maintain a completely <mark>closed sterile drainage system</mark> and secure tubing with a leg stat-lock to prevent urethral friction.' },
      { key: 'C', text: 'Perform daily <mark>soap-and-water perineal and catheter meatal care</mark> (avoiding harsh antiseptics or prophylactic antibiotic creams).' },
      { key: 'D', text: 'Routinely instill sterile antibiotic bladder rinses every shift as prophylaxis.' },
      { key: 'E', text: 'Review daily medical necessity and discontinue Foley at the earliest eligible postoperative milestone.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Duration is the #1 CAUTI driver; limiting placements, keeping closed dependent systems anchored cleanly, basic daily soap/water meatal hygiene, and daily early-removal audits cut CAUTIs dramatically.',
    distractorAudit: {
      A: 'Correct Bundle: Condom catheters, external wicks, or timed toileting replace unnecessary Foleys.',
      B: 'Correct Bundle: Prevents tugging micro-tears and biofilm entry.',
      C: 'Correct Bundle: Mild daily hygiene clears crusts without disrupting protective flora.',
      D: 'Harmful Resistance: Routine antibiotic bladder irrigations breed multidrug-resistant CAUTIs.',
      E: 'Correct Bundle: Every extra catheter day adds ~3–7% infection risk.'
    },
    masteryRule: 'CAUTI Prevention = Avoid Unnecessary Foleys + Closed Dependent System + Anchored Stat-Lock + Daily Removal Review.'
  },
  {
    id: 'fn-el-20',
    domains: ['elimination'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which teaching points ensure <mark>safe long-term colostomy pouching and peristomal skin protection</mark> at home? (Select all that apply.)',
    cues: 'Ostomy Home Education | <mark>Wafer Sizing • Diet • Emptying Threshold</mark>',
    options: [
      { key: 'A', text: 'Measure stoma weekly during the first 6–8 weeks as post-op edema shrinks, cutting the barrier opening <mark>1/8 inch (2–3 mm) larger</mark> than stoma diameter.' },
      { key: 'B', text: 'Empty drainable pouch when it becomes <mark>1/3 to 1/2 full</mark> with stool or gas.' },
      { key: 'C', text: 'Clean peristomal skin gently with mild non-lotion warm water, pat dry completely, and avoid oily soaps or baby wipes that block wafer adhesion.' },
      { key: 'D', text: 'Include high-gas odor foods (broccoli, carbonated soda, eggs, fish) freely right before travel without pouch deodorants.' },
      { key: 'E', text: 'Report stoma turning black/white, skin ulceration, or absence of output > 24h with abdominal cramping.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Proper 1/8" sizing prevents both stoma strangulation and caustic fecal leakage onto bare skin; water-only gentle prep ensures tight seal; monitoring ischemia or blockage signs prevents emergency obstruction.',
    distractorAudit: {
      A: 'Correct Fit: Stoma shrinks over first 6–8 weeks; 1/8" gap prevents choking tissue or eroding surrounding epidermis.',
      B: 'Correct Timing: Overfilled pouches tear free from skin.',
      C: 'Correct Prep: Oils/moisturizers prevent hydrocolloid adhesion.',
      D: 'Gas/Odor Trap: Teach awareness of gas/odor triggers (beans, cabbage, eggs, beer) and chew food thoroughly.',
      E: 'Correct Red Flags: Necrosis or acute ostomy obstruction needs prompt surgical attention.'
    },
    masteryRule: 'Ostomy Rule: Cut Wafer 1/8" Larger, Empty at 1/3 Full, Water Only (No Oily Soap), Report Pale/Black Stoma or Zero Output.'
  },
  {
    id: 'fn-el-21',
    domains: ['elimination'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized clients require <mark>immediate assessment of bowel or bladder obstruction/injury</mark>? (Select all that apply.)',
    cues: 'Elimination Danger Cues | <mark>High-Pitched Tinkles • Absent Bowel Sounds • CVA Pain</mark>',
    options: [
      { key: 'A', text: 'Client with 3 days of bilious vomiting, rigid abdominal distention, and <mark>high-pitched tinkling bowel sounds shifting into silence</mark>.' },
      { key: 'B', text: 'Client reporting high fever <mark>39.3°C, chills, dysuria, and sharp costovertebral angle (CVA) flank tenderness</mark>.' },
      { key: 'C', text: 'Client passing brown soft formed stool once every morning at 0830.' },
      { key: 'D', text: 'Post-appendectomy client whose <mark>Foley catheter stopped draining for 3 consecutive hours</mark> despite 150 mL/hr IV fluids.' },
      { key: 'E', text: 'Client with descending colostomy experiencing mild expected gas on post-op day 3.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'Hyperactive high-pitched metallic sounds escalating into silence with bilious vomiting signal <mark>strangulated small-bowel obstruction</mark>; CVA tenderness + high fever = <mark>acute pyelonephritis</mark>; 3 hours of anuria despite IV fluids = catheter occlusion or AKI.',
    distractorAudit: {
      A: 'Correct Emergency: Transition from tinkling hyperperistalsis to silent rigid abdomen signals perforation/necrosis.',
      B: 'Correct Emergency: Pyelonephritis escalates swiftly to urosepsis.',
      C: 'Healthy Baseline: Normal defecation pattern.',
      D: 'Correct Emergency: Zero urine x 3h during IV hydration signals mechanical kink/obstruction or renal failure.',
      E: 'Expected Recovery: Flatus on day 3 signals returning postoperative peristalsis.'
    },
    masteryRule: 'Bowel Obstruction = High-Pitched Tinkles → Silent Rigidity; Pyelonephritis = Fever + Flank CVA Tenderness; Foley Zero Flow = Scan/Unkink STAT.'
  },
  {
    id: 'fn-el-22',
    domains: ['elimination'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which interventions safely promote natural bowel regularity without causing laxative dependency in hospitalized older adults? (Select all that apply.)',
    cues: 'Bowel Elimination Wellness | <mark>Fiber • Fluids • Privacy • Gastrocolic Reflex</mark>',
    options: [
      { key: 'A', text: 'Increase <mark>dietary fiber gradually (25–30 g/day) alongside 2,000 mL/day fluids</mark> (unless fluid-restricted).' },
      { key: 'B', text: 'Schedule toileting <mark>20–30 minutes after breakfast</mark> utilizing the natural gastrocolic reflex with warm beverage.' },
      { key: 'C', text: 'Place footstool under feet on commode/toilet to mimic physiological squatting relaxation of puborectalis muscle.' },
      { key: 'D', text: 'Administer daily bisacodyl stimulant suppositories indefinitely to empty the colon every morning.' },
      { key: 'E', text: 'Encourage ambulation within safety limits and ensure closed-door privacy.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Synchronizing <mark>warm morning fluid + gastrocolic reflex timing + squatting foot elevation + fiber/hydration + ambulation</mark> restores peristalsis naturally without weakening colonic tone from chronic stimulant overuse.',
    distractorAudit: {
      A: 'Correct Synergy: Fiber without fluids worsens hard impaction—pair both cleanly.',
      B: 'Correct Reflex: Gastric stretch + warm coffee/tea activates strong colonic mass peristalsis.',
      C: 'Correct Anatomy: Raising knees straightens the anorectal angle for effortless passage.',
      D: 'Dependency Trap: Chronic stimulant use causes "cathartic colon" loss of intrinsic tone.',
      E: 'Correct Measure: Gravity movement and relaxation drop sympathetic sphincter spasm.'
    },
    masteryRule: 'Natural Bowel Protocol = Gradual Fiber + Fluids + Ambulate + Post-Breakfast Toilet + Footstool.'
  },
  {
    id: 'fn-el-23',
    domains: ['elimination'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'When evaluating <mark>postoperative paralytic ileus</mark> recovery versus mechanical obstruction, which clinical indicators confirm <mark>returning bowel function</mark>? (Select all that apply.)',
    cues: 'Post-Op Bowel Recovery | <mark>Indicators Before Clear Liquid Diet</mark>',
    options: [
      { key: 'A', text: 'Passing spontaneous <mark>flatus (gas)</mark> rectally.' },
      { key: 'B', text: 'Soft, non-distended, non-tender abdomen on gentle palpation.' },
      { key: 'C', text: 'Return of active, normal-pitched gurgling bowel sounds in all four quadrants.' },
      { key: 'D', text: 'Persistent green bilious nausea when clamping the nasogastric tube.' },
      { key: 'E', text: 'Spontaneous passage of soft stool or colostomy output.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Passing <mark>flatus</mark> is the single earliest clinical proof that coordinated GI motility has returned; a soft non-distended abdomen with active normal gurgles precedes safe diet advancement.',
    distractorAudit: {
      A: 'Correct Milestone: Flatus proves coordinated peristalsis through the surgical bowel.',
      B: 'Correct Exam: Absence of guarding/distention confirms safe decompression.',
      C: 'Correct Auscultation: Normal active motility.',
      D: 'Ileus Failure: Bilious nausea on clamping proves ongoing GI stasis needing continued NG decompression.',
      E: 'Correct Milestone: Stool proves unobstructed distal passage.'
    },
    masteryRule: 'First Proof of Returning Post-Op Motility = Passing Flatus + Soft Abdomen + Normal Bowel Sounds.'
  },

  // ==================== DOMAIN 9: fluid-electrolytes (17 Single + 5 SATA = 22 new; +4 existing = 26 total) ====================
  {
    id: 'fn-fe-01',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Interpret the following arterial blood gas (ABG) obtained on a postoperative client experiencing persistent NG tube vomiting and suction loss: <mark>pH 7.51, PaCO2 43 mmHg, HCO3- 32 mEq/L</mark>. What acid-base disorder is present?',
    cues: 'ABG Interpretation | <mark>pH 7.51 (Alkalosis) • PaCO2 43 (Normal) • HCO3 32 (High)</mark>',
    options: [
      { key: 'A', text: 'Uncompensated respiratory acidosis' },
      { key: 'B', text: '<mark>Uncompensated metabolic alkalosis</mark>' },
      { key: 'C', text: 'Partially compensated respiratory alkalosis' },
      { key: 'D', text: 'Fully compensated metabolic acidosis' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High pH (<mark>7.51 > 7.45</mark>) indicates alkalosis; elevated <mark>HCO3- (32 > 26)</mark> matches the metabolic alkalotic side ("Metabolic Equal"), while normal <mark>PaCO2 (43 inside 35–45)</mark> shows zero respiratory compensation yet—classic gastric acid loss via NG suction.',
    distractorAudit: {
      A: 'Wrong Direction: Acidosis requires pH < 7.35.',
      B: 'Correct ABG: Alkalemic pH + elevated HCO3- + normal PaCO2 = Uncompensated metabolic alkalosis.',
      C: 'Wrong Driver: PaCO2 is completely normal (43); respiratory alkalosis drops PaCO2 < 35.',
      D: 'Opposite Direction: Fully compensated puts pH back inside 7.35–7.45.'
    },
    masteryRule: 'ROME: Respiratory Opposite (pH↓ PaCO2↑ = Acidosis); Metabolic Equal (pH↑ HCO3↑ = Alkalosis); Other Value Normal = Uncompensated.'
  },
  {
    id: 'fn-fe-02',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'After a subtotal thyroidectomy 18 hours ago, a client reports <mark>tingling around the mouth and fingertips</mark>. Inflating a manual BP cuff on the arm triggers <mark>carpal flexion spasm</mark>. What is the PRIORITY nursing action?',
    cues: 'Post-Thyroidectomy Parathyroid Loss | <mark>Circumoral Tingling + Trousseau Sign</mark>',
    options: [
      { key: 'A', text: 'Reassure the client that nerve tingling is minor post-op swelling and chart it.' },
      { key: 'B', text: '<mark>Assess airway/inspiratory stridor IMMEDIATELY, notify surgeon STAT, and prepare IV Calcium Gluconate</mark>.' },
      { key: 'C', text: 'Administer IV furosemide 40 mg to reduce neck swelling.' },
      { key: 'D', text: 'Have the client breathe rapidly into a paper bag to treat hyperventilation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Accidental parathyroid removal/stunning drops serum <mark>calcium (< 8.5 mg/dL)</mark>, causing neuromuscular excitability (circumoral numbness, <mark>positive Trousseau & Chvostek signs</mark>) that progresses rapidly to fatal <mark>laryngeal stridor and tetany</mark>.',
    distractorAudit: {
      A: 'Airway Collapse Risk: Hypocalcemic laryngospasm kills rapidly if untreated.',
      B: 'Correct Emergency: Airway patency check + STAT IV Calcium Gluconate reverses tetany immediately (keep tracheostomy tray at bedside!).',
      C: 'Worsens Hypocalcemia: Loop diuretics waste even more calcium into urine.',
      D: 'Misdiagnosis Trap: Waiting assumes anxiety while post-thyroidectomy surgical hypocalcemia threatens stridor.'
    },
    masteryRule: 'Post-Thyroidectomy Circumoral Paresthesia + Positive Trousseau/Chvostek = Acute Hypocalcemia → Check Stridor + IV Calcium Gluconate STAT!'
  },
  {
    id: 'fn-fe-03',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A client with <mark>severe hyperkalemia (K+ 6.8 mEq/L)</mark> displays <mark>tall tented peaked T waves and widening QRS complexes</mark> on cardiac telemetry. Which prescribed order MUST the nurse infuse <mark>FIRST</mark>?',
    cues: 'Lethal Hyperkalemia ECG | <mark>K+ 6.8 + Peaked T Waves + Widened QRS</mark>',
    options: [
      { key: 'A', text: 'Oral Sodium Zirconium Cyclosilicate (Lokelma) or Kayexalate suspension.' },
      { key: 'B', text: '<mark>IV Calcium Gluconate 10% (1 g slow IV push/infusion over 3–5 min)</mark>.' },
      { key: 'C', text: 'IV Normal Saline at 50 mL/hr.' },
      { key: 'D', text: 'Oral furosemide 20 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Once ECG depolarization alters (<mark>peaked T, widened QRS</mark>), lethal V-Fib/asystole is imminent. <mark>IV Calcium Gluconate</mark> acts within 1–3 minutes to raise cardiac threshold potential and <mark>stabilize the myocardium</mark> BEFORE Regular Insulin + D50W shifts K+ intracellularly.',
    distractorAudit: {
      A: 'Too Slow Trap: GI K+ binders take hours to excrete potassium.',
      B: 'Correct Priority #1: Stabilizes cardiac cell membrane instantly (followed rapidly by IV Insulin+D50W / Albuterol shift, then binders/dialysis removal).',
      C: 'Insufficient Action: Saline alone cannot stabilize repolarizing myocardium.',
      D: 'Delayed Oral Route: Too slow for acute QRS widening.'
    },
    masteryRule: 'Hyperkalemia + ECG Changes Sequence: 1) Stabilize Heart (IV Calcium Gluconate) → 2) Shift Inward (IV Insulin+D50W / Albuterol) → 3) Excrete (Binder/Dialysis).'
  },
  {
    id: 'fn-fe-04',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized client requires <mark>hypototonic IV solution (e.g., 0.45% NaCl)</mark> cautiously rather than hypertonic saline, and what fatal complication must the nurse monitor against?',
    cues: 'IV Fluid Tonicity | <mark>Hypotonic Cellular Hydration Shift</mark>',
    options: [
      { key: 'A', text: 'Client with severe acute head trauma and ICP 26 mmHg.' },
      { key: 'B', text: '<mark>Alert client with mild cellular dehydration / DKA hyperosmolar phase (normal head exam)</mark> — monitor closely for <mark>intracellular cerebral edema or sudden vascular collapse</mark>.' },
      { key: 'C', text: 'Client with major burn hypovolemic shock BP 70/40.' },
      { key: 'D', text: 'Client with severe symptomatic hyponatremia Na+ 114 mEq/L seizing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hypotonic fluids (<mark>0.45% NS, D5W once dextrose metabolizes</mark>) pull water <mark>INTO cells</mark> to rehydrate intracellular dehydration—making them strictly <mark>CONTRAINDICATED in high ICP/burns/trauma/shock/hyponatremia</mark> due to fatal cerebral edema and intravascular depletion.',
    distractorAudit: {
      A: 'Fatal Brain Herniation: Hypotonic fluids swell injured brain cells, skyrocketing ICP.',
      B: 'Correct Physiology & Watch: Safely rehydrates hypernatremic/intracellular deficit while watching closely for confusion/cerebral shift.',
      C: 'Worsens Shock: Burns/hemorrhage lose vascular fluid and require Isotonic 0.9% NS / LR.',
      D: 'Fatal Swelling: Hyponatremia seizing needs 3% hypertonic saline, never hypotonic water.'
    },
    masteryRule: 'Isotonic (0.9% NS, LR) = Expand Vascular Space Safely; Hypotonic (0.45% NS) = Hydrate Cells (BAN in High ICP/Burns/Shock); Hypertonic (3% NS) = Shrink Swollen Brain/Raise Na+ Slowly!'
  },
  {
    id: 'fn-fe-05',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>SIADH and serum sodium 116 mEq/L</mark> develops generalized tonic-clonic seizures. The ICU provider orders <mark>3% Hypertonic Saline IV</mark>. What critical limit protects the client from <mark>osmotic demyelination syndrome (ODS / central pontine myelinolysis)</mark>?',
    cues: '3% Saline Safety Ceiling | <mark>Hyponatremia Correction Rate</mark>',
    options: [
      { key: 'A', text: 'Raise serum sodium rapidly back to 140 mEq/L within the first 4 hours.' },
      { key: 'B', text: '<mark>Infuse strictly via central line/smart pump with q2–4h serum Na+ checks, limiting serum Na+ rise to ≤ 8–10 mEq/L per 24 hours</mark>.' },
      { key: 'C', text: 'Encourage client to drink 2 liters of free water simultaneously.' },
      { key: 'D', text: 'Infuse 3% saline wide open via gravity tubing alongside furosemide.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Overly rapid osmotic shrinking of adapted brain cells shears myelin sheaths inside the pons (<mark>irreversible locked-in paralysis / ODS</mark>); raise Na+ enough only to halt acute seizures (<mark>max 8–10 mEq/L over 24 hours</mark>).',
    distractorAudit: {
      A: 'Lethal Brain Demyelination: Correcting 116 → 140 in 4 hours causes fatal osmotic pontine myelinolysis.',
      B: 'Correct Safety Protocol: Controlled pump + hourly neuro checks + strict Na+ rate ceiling (and lung crackles FVO monitoring).',
      C: 'Worsens Cerebral Edema: Free oral water worsens SIADH dilutional hyponatremia.',
      D: 'Pulmonary Edema Hazard: Hypertonic 3% saline draws massive vascular fluid rapidly—always pump-controlled.'
    },
    masteryRule: '3% Saline For Severe Hyponatremia: Pump + q2–4h Na+ + Max Rise ≤ 8–10 mEq/L Per 24 Hrs (Prevent ODS) + Monitor Lung Crackles!'
  },
  {
    id: 'fn-fe-06',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receiving <mark>IV furosemide for heart failure</mark> has a serum potassium of <mark>2.8 mEq/L</mark>. Which characteristic <mark>ECG finding</mark> should the nurse expect on cardiac telemetry?',
    cues: 'Hypokalemia ECG Signature | <mark>K+ 2.8 mEq/L vs Hyperkalemia</mark>',
    options: [
      { key: 'A', text: 'Tall peaked narrow T waves and widened QRS.' },
      { key: 'B', text: '<mark>Flattened/inverted T waves, ST-segment depression, and prominent U waves</mark> (plus frequent PVCs).' },
      { key: 'C', text: 'Elevated concave ST segments across all 12 leads.' },
      { key: 'D', text: 'Shortened QT interval with delta waves.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember "No Pot, No T": <mark>hypokalemia flattens T waves and reveals prominent U waves</mark> after the T wave, predisposing to Torsades de Pointes and digoxin toxicity.',
    distractorAudit: {
      A: 'Opposite Electrolyte: Tall peaked T waves characterize HYPERkalemia.',
      B: 'Correct ECG: Flat/inverted T + ST depression + U wave + muscle weakness/ileus = Hypokalemia.',
      C: 'Pericarditis/STEMI Trap: Global ST elevation signals inflammation or infarction.',
      D: 'Hypercalcemia/WPW Trap: Short QT comes with high calcium, not low K+.'
    },
    masteryRule: 'Hyperkalemia = Peaked T + Wide QRS; Hypokalemia = Flat T + Depressed ST + Prominent U Wave + Ileus!'
  },
  {
    id: 'fn-fe-07',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Interpret this ABG from a panicked client hyperventilating rapidly at <mark>RR 36/min</mark>: <mark>pH 7.53, PaCO2 24 mmHg, HCO3- 23 mEq/L</mark>. What condition is present?',
    cues: 'ABG Analysis | <mark>pH 7.53 + Low PaCO2 24 + Normal HCO3 23</mark>',
    options: [
      { key: 'A', text: 'Uncompensated respiratory acidosis' },
      { key: 'B', text: '<mark>Uncompensated respiratory alkalosis</mark>' },
      { key: 'C', text: 'Uncompensated metabolic alkalosis' },
      { key: 'D', text: 'Partially compensated respiratory alkalosis' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High pH (<mark>7.53</mark>) + low <mark>PaCO2 (24 < 35)</mark> move in opposite directions ("Respiratory Opposite"), while normal <mark>HCO3- (23 within 22–26)</mark> confirms acute uncompensated status.',
    distractorAudit: {
      A: 'Opposite Direction: Hypoventilation retains CO2 (>45) causing acidosis (pH < 7.35).',
      B: 'Correct Match: Hyperventilation blows off acidic CO2, driving pH upward cleanly.',
      C: 'Wrong Driver: HCO3- is completely normal at 23.',
      D: 'Wrong Compensation: Zero renal HCO3- excretion change has occurred yet.'
    },
    masteryRule: 'Hyperventilation / Anxiety / Early PE / Salicylate Early Phase = Blow Off CO2 → Respiratory Alkalosis (pH↑, PaCO2↓).'
  },
  {
    id: 'fn-fe-08',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with chronic <mark>COPD</mark> presents with stable arterial blood gases: <mark>pH 7.37, PaCO2 56 mmHg, HCO3- 32 mEq/L</mark>. How does the nurse classify this ABG?',
    cues: 'ABG Compensation | <mark>Normal pH 7.37 + Elevated PaCO2 56 + Elevated HCO3 32</mark>',
    options: [
      { key: 'A', text: 'Uncompensated metabolic alkalosis' },
      { key: 'B', text: '<mark>Fully compensated respiratory acidosis</mark>' },
      { key: 'C', text: 'Partially compensated respiratory acidosis' },
      { key: 'D', text: 'Completely normal baseline pulmonary gases' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Even though <mark>pH 7.37 sits inside normal 7.35–7.45</mark>, it leans strictly toward the <mark>acidotic (< 7.40)</mark> side while both <mark>PaCO2 (56 ↑)</mark> and compensatory renal <mark>HCO3- (32 ↑)</mark> remain abnormal—defining <mark>fully compensated respiratory acidosis</mark>.',
    distractorAudit: {
      A: 'Wrong Primary Driver: pH < 7.40 leans acidotic (COPD CO2 retention), not primary alkalosis.',
      B: 'Correct Classification: Normal pH leaning < 7.40 + dual abnormal PaCO2/HCO3 = Fully compensated respiratory acidosis.',
      C: 'Compensation Distinction: Partially compensated leaves pH still outside 7.35–7.45 (< 7.35).',
      D: 'False Normal Trap: Retaining PaCO2 56 mmHg requires active renal bicarbonate retention.'
    },
    masteryRule: 'Normal pH (7.35–7.45) + Abnormal PaCO2 & HCO3 = FULLY COMPENSATED (<7.40 = Acidosis Side; >7.40 = Alkalosis Side).'
  },
  {
    id: 'fn-fe-09',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving continuous <mark>IV magnesium sulfate</mark> has a serum magnesium of <mark>5.8 mEq/L</mark> alongside <mark>absent patellar deep tendon reflexes (0+), RR 10/min, and facial flushing</mark>. What is the PRIORITY sequence?',
    cues: 'Hypermagnesemia Toxicity | <mark>Mg 5.8 + Absent DTRs + RR 10</mark>',
    options: [
      { key: 'A', text: 'Slow magnesium rate by half and monitor DTRs in 1 hour.' },
      { key: 'B', text: '<mark>STOP magnesium infusion immediately, support airway/oxygenation, notify provider STAT, and administer IV Calcium Gluconate 10%</mark>.' },
      { key: 'C', text: 'Administer IV potassium chloride 20 mEq rapidly.' },
      { key: 'D', text: 'Place client flat supine and offer oral fluids.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal Mg is <mark>1.3–2.1 mEq/L</mark> (therapeutic OB eclampsia 4–7 mEq/L); however, <mark>loss of DTRs and RR < 12/min</mark> signal neuromuscular blockade progressing directly to cardiac arrest. <mark>STOP infusion + IV Calcium Gluconate</mark> immediately.',
    distractorAudit: {
      A: 'Fatal Continuation: Never keep infusing magnesium once DTRs vanish or RR < 12.',
      B: 'Correct Rescue: Halting source + Calcium Gluconate directly antagonizes magnesium at neuromuscular junctions.',
      C: 'Wrong Antidote: Potassium worsens paralysis risk.',
      D: 'Aspiration Hazard: Supine depressed respiratory client risks immediate aspiration/arrest.'
    },
    masteryRule: 'MgSO4 Toxicity Cues = Absent DTRs, RR < 12/min, UOP < 30 mL/hr, Hypotension → STOP + IV Calcium Gluconate.'
  },
  {
    id: 'fn-fe-10',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An ICU client with prolonged diarrhea exhibits <mark>refractory hypokalemia (K+ 2.9) and refractory hypocalcemia (Ca2+ 7.6)</mark> that fail to rise despite repeated IV KCl and calcium infusions. Which hidden electrolyte deficit MUST be corrected first?',
    cues: 'Electrolyte Interdependence | <mark>Refractory Low K+ & Low Ca2+</mark>',
    options: [
      { key: 'A', text: 'Hypernatremia' },
      { key: 'B', text: '<mark>Hypomagnesemia (low Mg2+ < 1.3 mEq/L)</mark>' },
      { key: 'C', text: 'Hyperphosphatemia' },
      { key: 'D', text: 'Hyperchloremia' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Intracellular <mark>magnesium</mark> is an essential cofactor for the Na+/K+-ATPase pump and parathyroid hormone (PTH) release; <mark>low Mg2+ prevents renal K+ retention and blocks Ca2+ mobilization</mark> until Mg2+ is replaced.',
    distractorAudit: {
      A: 'Unrelated Axis: High sodium does not lock renal potassium wasting.',
      B: 'Correct Link: Replacing low Magnesium unlocks K+ and Ca2+ recovery.',
      C: 'Inverse Ca Link: High phosphate binds calcium low, but does not drive classic refractory K+ wasting.',
      D: 'Non-Factor: Chloride tracks acid-base rather than intracellular K+ pumps.'
    },
    masteryRule: 'Refractory Low K+ and Low Ca2+ Won’t Fix Until You Check & Replace Low Magnesium (Mg2+)!'
  },
  {
    id: 'fn-fe-11',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A bedridden elderly client has <mark>BUN 44 mg/dL, serum creatinine 1.1 mg/dL, sodium 152 mEq/L, Hct 51%, flat neck veins, dry sticky tongue furrows, and dark amber urine (specific gravity 1.036)</mark>. Which fluid state does this reflect?',
    cues: 'Fluid Volume Deficit (Dehydration) | <mark>BUN:Cr > 20:1 + Na 152 + Flat Veins</mark>',
    options: [
      { key: 'A', text: 'Fluid volume excess (FVE) / hypervolemia' },
      { key: 'B', text: '<mark>Extracellular fluid volume deficit (hypovolemia) & hypernatremic dehydration</mark>' },
      { key: 'C', text: 'Syndrome of Inappropriate Antidiuretic Hormone (SIADH)' },
      { key: 'D', text: 'Intrinsic acute tubular necrosis' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hemoconcentration (<mark>Hct 51%, Na 152, urine SG 1.036</mark>), prerenal <mark>BUN:Cr ratio 40:1 (> 20:1)</mark>, dry longitudinal tongue furrows, and flat supine neck veins confirm severe dehydration.',
    distractorAudit: {
      A: 'Opposite State: FVE drops Hct/BUN via dilution and distends jugular veins.',
      B: 'Correct Analysis: Concentrated blood + BUN:Cr > 20:1 + flat neck veins = fluid deficit.',
      C: 'Opposite Na/SG: SIADH causes dilutional HYPOnatremia (<135) and fluid excess.',
      D: 'Renal Ratio Clue: Intrinsic ATN lowers BUN:Cr ≤ 10–15:1 with fixed 1.010 specific gravity.'
    },
    masteryRule: 'Dehydration Labs = ↑BUN (BUN:Cr >20:1), ↑Hct, ↑Na+, ↑Urine SG (>1.030); Overload (FVE) = ↓Hct, Crackles, JVD, +Wt Gain!'
  },
  {
    id: 'fn-fe-12',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized client should NEVER receive <mark>Lactated Ringer’s (LR)</mark> IV maintenance infusion?',
    cues: 'IV Solution Contraindications | <mark>LR Contains Potassium & Lactate</mark>',
    options: [
      { key: 'A', text: 'A client experiencing acute post-op hemorrhage requiring volume expansion.' },
      { key: 'B', text: 'A client with <mark>end-stage liver cirrhosis (lactic acidosis) OR acute renal failure with K+ 6.1 mEq/L</mark>.' },
      { key: 'C', text: 'A client in the first 8 hours of a major 35% TBSA thermal burn.' },
      { key: 'D', text: 'A healthy client undergoing routine laparoscopic gallbladder surgery.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lactated Ringer’s contains <mark>potassium (~4 mEq/L) and sodium lactate</mark> converted into bicarbonate by a healthy liver; in <mark>hyperkalemia/renal failure</mark> it adds fatal K+, and failing livers cannot clear lactate (worsening lactic acidosis).',
    distractorAudit: {
      A: 'Safe Indication: Balanced isotonic LR works well in normal-renal acute hemorrhage.',
      B: 'Correct Contraindication: Hyperkalemia/AKI and hepatic lactic acidosis require 0.9% NS instead of LR.',
      C: 'Standard Burn Protocol: Parkland resuscitation uses LR heavily in major burns.',
      D: 'Routine Surgical Fluid: Safe in normal hepatic/renal status.'
    },
    masteryRule: 'Avoid Lactated Ringer (LR) in Hyperkalemia (K+ > 5.0), Renal Failure, and Severe Liver Failure/Lactic Acidosis (Use 0.9% NS).'
  },
  {
    id: 'fn-fe-13',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client with metastatic breast cancer presents with <mark>serum calcium 13.4 mg/dL, severe muscle weakness, deep lethargy, constipation, and shortened QT interval</mark>. What is the nurse’s PRIORITY intervention alongside provider orders?',
    cues: 'Severe Hypercalcemia | <mark>Ca 13.4 + Lethargy + Polyuria/Dehydration</mark>',
    options: [
      { key: 'A', text: 'Restrict fluids and administer oral hydrochlorothiazide.' },
      { key: 'B', text: '<mark>Administer rapid isotonic 0.9% NS IV hydration followed by calcitonin/zoledronic acid/loop diuretic</mark> and telemetry.' },
      { key: 'C', text: 'Infuse IV Calcium Chloride 1 g to stabilize muscle weakness.' },
      { key: 'D', text: 'Start high-dairy milkshake supplements for weakness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Malignancy hypercalcemia (> 12–13 mg/dL) induces dehydration; aggressive <mark>0.9% NS IV hydration</mark> restores GFR so kidneys excrete calcium, aided by <mark>calcitonin (fast onset), bisphosphonates (zoledronate), and furosemide</mark>.',
    distractorAudit: {
      A: 'Worsens Calcium Retention: Thiazide diuretics REABSORB calcium and worsen hypercalcemia!',
      B: 'Correct Priority: Saline calciuresis + calcitonin/bisphosphonate drops toxic serum calcium.',
      C: 'Fatal Mistake: Client is already severely hypercalcemic.',
      D: 'Adds Calcium Trap: Avoid vitamin D/calcium foods.'
    },
    masteryRule: 'Hypercalcemia ("Bones, Stones, Groans, Overtones"): Infuse 0.9% NS + Calcitonin/Bisphosphonates/Loop Diuretic (NEVER Thiazides!).'
  },
  {
    id: 'fn-fe-14',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which chronic metabolic lab pairing exhibits the <mark>inverse relationship between calcium and phosphorus</mark> commonly seen in end-stage renal disease?',
    cues: 'Ca2+ / PO4 Inverse Rule | <mark>Renal Failure Retention</mark>',
    options: [
      { key: 'A', text: 'Elevated phosphorus (6.8 mg/dL) paired with low serum calcium (7.4 mg/dL).' },
      { key: 'B', text: 'High phosphorus always elevates calcium proportionally to 13 mg/dL.' },
      { key: 'C', text: 'Zero relationship exists between phosphorus binders and serum calcium.' },
      { key: 'D', text: 'Phosphate deficiency directly triggers acute hypokalemic U waves.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Calcium and phosphorus move like a <mark>teeter-totter (inversely)</mark>: failing kidneys fail to excrete phosphorus (<mark>hyperphosphatemia 6.8</mark>) and cannot activate Vitamin D, driving <mark>hypocalcemia (7.4)</mark> and secondary hyperparathyroidism.',
    distractorAudit: {
      A: 'Correct Relationship: High Phosphate ↔ Low Calcium (treat with phosphate binders WITH meals!).',
      B: 'Inverse Error: Rarely do both rise simultaneously without ectopic calcification/crisis.',
      C: 'False Statement: Calcium acetate / sevelamer bind dietary phosphate specifically to protect Ca/PO4 balance.',
      D: 'Wrong Ion: U waves track hypokalemia, not phosphate.'
    },
    masteryRule: 'Calcium ↔ Phosphorus Teeter-Totter: When PO4 Rises (Renal Failure), Calcium Drops → Give Phosphate Binders WITH Meals.'
  },
  {
    id: 'fn-fe-15',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client admitted in septic shock with severe lactic acidosis displays these blood gases: <mark>pH 7.21, PaCO2 29 mmHg, HCO3- 12 mEq/L, and Kussmaul deep rapid breathing</mark>. Interpret this acid-base disturbance.',
    cues: 'ABG Recognition | <mark>pH 7.21 ↓ + HCO3 12 ↓ + PaCO2 29 ↓</mark>',
    options: [
      { key: 'A', text: 'Uncompensated metabolic acidosis' },
      { key: 'B', text: '<mark>Partially compensated metabolic acidosis</mark>' },
      { key: 'C', text: 'Fully compensated respiratory alkalosis' },
      { key: 'D', text: 'Combined respiratory and metabolic alkalosis' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acidotic pH (<mark>7.21</mark>) aligns with severely depleted <mark>HCO3- (12)</mark>, while lungs hyperventilate (Kussmaul) lowering <mark>PaCO2 (29 < 35)</mark>—because pH has NOT yet returned to 7.35–7.45, compensation is <mark>partial</mark>.',
    distractorAudit: {
      A: 'Missed Compensation: PaCO2 29 is clearly below normal 35–45 showing active respiratory compensation.',
      B: 'Correct Interpretation: All three values abnormal + pH matches low HCO3- = Partially compensated metabolic acidosis.',
      C: 'Direction Error: pH is strongly acidotic (7.21), not compensated alkalosis.',
      D: 'Sign Error: Low pH cannot be alkalosis.'
    },
    masteryRule: 'All 3 Values Abnormal + pH Out of Normal Range = PARTIALLY Compensated Acid-Base Disorder.'
  },
  {
    id: 'fn-fe-16',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>daily clinical parameter</mark> serves as the single most accurate objective indicator of true total body fluid gain or loss over 24 hours?',
    cues: 'Fluid Balance Gold Standard | <mark>1 kg Weight = 1 Liter Fluid</mark>',
    options: [
      { key: 'A', text: 'Skin turgor pinch over the back of an 80-year-old client’s hand.' },
      { key: 'B', text: '<mark>Daily weight measured at the same time each morning on the same calibrated scale wearing similar light clothing</mark> (1 kg change = 1 L fluid).' },
      { key: 'C', text: 'Oral mucous membrane sheen inspection at shift change.' },
      { key: 'D', text: 'Self-reported thirst sensation on admission.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unlike imprecise insensible-loss estimates or age-distorted dorsal hand turgor, <mark>1 kilogram (2.2 lb) of rapid body weight gain or loss equals exactly 1 liter (1,000 mL) of retained or lost water</mark>.',
    distractorAudit: {
      A: 'Elderly Pitfall: Loss of subcutaneous elastin makes back-of-hand tenting normal in older adults (check sternum/forehead instead).',
      B: 'Correct Gold Standard: Daily weight tracks silent fluid retention days before crackles appear.',
      C: 'Variable Trap: Mouth-breathing alters oral moisture independently of hydration.',
      D: 'Blunted Elderly Drive: Thirst reflex diminishes markedly with aging.'
    },
    masteryRule: 'Daily Weight = Best Fluid Balance Indicator (1 kg = 2.2 lb = 1,000 mL Fluid; Report ≥ 2–3 lb in 24 Hr or 5 lb in 1 Wk!).'
  },
  {
    id: 'fn-fe-17',
    domains: ['fluid-electrolytes'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving rapid normal saline IV resuscitation develops <mark>new basilar inspiratory crackles, bounding 4+ pulses, neck vein distention (JVD), and SpO2 falling from 97% to 90%</mark>. What is the nurse’s PRIORITY action?',
    cues: 'Acute Fluid Volume Overload (FVE) | <mark>Crackles + JVD + SpO2 90% During IVF</mark>',
    options: [
      { key: 'A', text: 'Elevate foot of bed 30° and speed up IV fluids to improve cardiac output.' },
      { key: 'B', text: '<mark>Slow/stop excessive IV fluid infusion, elevate HOB to High-Fowler’s, apply O2, and notify provider for IV loop diuretic (furosemide)</mark>.' },
      { key: 'C', text: 'Switch infusion rapidly from 0.9% NS to 3% hypertonic saline.' },
      { key: 'D', text: 'Document normal hydration response and assess weight tomorrow.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Iatrogenic <mark>circulatory fluid overload</mark> causes acute hydrostatic pulmonary edema; immediately halt the excess inflow, sit client upright to pool venous return downward, oxygenate, and diurese.',
    distractorAudit: {
      A: 'Drowning Hazard: Increasing fluids and Trendelenburg floods alveoli fatally.',
      B: 'Correct Rescue: Halts overload, drops preload via gravity, restores oxygenation, and requests furosemide.',
      C: 'Pulmonary Surge Trap: 3% hypertonic draws even more interstitial water into an already overloaded vascular bed.',
      D: 'Failure to Rescue: Crackles + falling SpO2 is active pulmonary edema.'
    },
    masteryRule: 'Sudden Crackles + JVD + Bounding Pulse + Falling SpO2 During IV Fluids = Circulatory Overload → Slow Rate, High-Fowler, O2, Request Furosemide!'
  },
  {
    id: 'fn-fe-18',
    domains: ['fluid-electrolytes'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'Which bedside cues should alert the nurse to screen urgently for <mark>hypocalcemia (< 8.5 mg/dL)</mark>? (Select all that apply.)',
    cues: 'Hypocalcemia Clinical Cues | <mark>Neuromuscular Excitability</mark>',
    options: [
      { key: 'A', text: '<mark>Positive Chvostek sign</mark> (facial twitching upon tapping facial nerve anterior to ear).' },
      { key: 'B', text: '<mark>Positive Trousseau sign</mark> (carpal spasm within 3 min of BP cuff inflation above SBP).' },
      { key: 'C', text: '<mark>Perioral/fingertip numbness, muscle cramps, hyperactive DTRs, and high-pitched laryngeal stridor</mark>.' },
      { key: 'D', text: 'Absent deep tendon reflexes, extreme flaccid drowsiness, and kidney stones.' },
      { key: 'E', text: '<mark>Prolonged QT interval</mark> on 12-lead ECG.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Low extracellular calcium lowers neuronal depolarization threshold ("CATS go numb": Convulsions, Arrhythmias/Prolonged QT, Tetany, Stridor/Spasms).',
    distractorAudit: {
      A: 'Correct Cue: Classic facial nerve irritability sign.',
      B: 'Correct Cue: More sensitive/specific latent tetany test.',
      C: 'Correct Cue: Stridor demands immediate airway + Calcium Gluconate emergency action.',
      D: 'Opposite State: Hypoactive DTRs, lethargy, and stones represent HYPERcalcemia or hypermagnesemia.',
      E: 'Correct ECG Cue: Hypocalcemia prolongs ST/QT duration, risking Torsades.'
    },
    masteryRule: 'Hypocalcemia ("CATS Go Numb") = Convulsions, Arrhythmias (Long QT), Tetany (Chvostek/Trousseau), Stridor/Numbness.'
  },
  {
    id: 'fn-fe-19',
    domains: ['fluid-electrolytes'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Identify all clinical scenarios capable of triggering dangerous <mark>hyperkalemia (K+ > 5.0 mEq/L)</mark>. (Select all that apply.)',
    cues: 'Etiologies of Hyperkalemia | <mark>Cellular Release + Decreased Renal Excretion</mark>',
    options: [
      { key: 'A', text: '<mark>Acute Kidney Injury (oliguric phase) or ESRD</mark> failing to excrete daily potassium.' },
      { key: 'B', text: '<mark>Major crush injuries, rhabdomyolysis, massive thermal burns, or tumor lysis syndrome</mark> spilling intracellular K+.' },
      { key: 'C', text: 'Concurrent administration of <mark>Lisinopril (ACEi) + Spironolactone + oral KCl salt substitutes</mark>.' },
      { key: 'D', text: 'High-output nasogastric suctioning paired with IV loop diuretic furosemide.' },
      { key: 'E', text: '<mark>Addisonian adrenal insufficiency (aldosterone deficiency)</mark> retaining potassium.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Kidney failure, cell destruction (burns/crush/lysis), RAAS-blocking drug stacks (ACEi + K-sparing diuretic), and low aldosterone retain massive potassium; conversely, NG suction + loop diuretics waste K+ low.',
    distractorAudit: {
      A: 'Correct Cause: Kidneys excrete 90% of potassium.',
      B: 'Correct Cause: Massive cell rupture dumps huge intracellular K+ pools.',
      C: 'Correct Drug Stack: ACEi + Spironolactone + salt substitutes (KCl) trigger lethal hyperkalemia.',
      D: 'Opposite Cause (Hypokalemia): Gastric/renal wasting drops K+ < 3.5.',
      E: 'Correct Cause: Lack of aldosterone stops K+ renal excretion.'
    },
    masteryRule: 'Hyperkalemia Traps = Renal Failure + Burns/Crush + ACEi/ARB/Spironolactone/Salt-Substitutes + Addison Crisis.'
  },
  {
    id: 'fn-fe-20',
    domains: ['fluid-electrolytes'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients represent high priority for monitoring <mark>fluid volume excess (hypervolemia)</mark>? (Select all that apply.)',
    cues: 'Hypervolemia Clinical Indicators | <mark>Venous Pressure + Crackles + Daily Weight</mark>',
    options: [
      { key: 'A', text: 'Client with NYHA Class III heart failure gaining <mark>1.8 kg (4 lb) over 48 hours</mark>.' },
      { key: 'B', text: 'Client with cirrhosis developing <mark>tense abdominal ascites, bilateral 3+ pitting ankle edema, and crackles</mark>.' },
      { key: 'C', text: 'Client with end-stage renal disease receiving uncontrolled rapid 0.9% NS infusion.' },
      { key: 'D', text: 'Client displaying flat neck veins, SBP 82 mmHg, and dry sunken eyes.' },
      { key: 'E', text: 'Client on high-dose IV corticosteroids experiencing sodium/water retention and elevated BP.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Heart failure, cirrhosis, renal oliguria, and corticosteroid retention cause isotonic/water expansion manifesting as <mark>rapid weight gain, crackles, JVD, pitting edema, and hypertension</mark>.',
    distractorAudit: {
      A: 'Correct FVE: 1.8 kg gain = ~1.8 L retained fluid in 2 days.',
      B: 'Correct FVE: Portal hypertension + third-spacing/edema + pulmonary congestion.',
      C: 'Correct FVE: Non-excreting kidneys overload rapidly under unrestricted isotonic saline.',
      D: 'Opposite Deficit: Hypotension + flat veins = Fluid Volume Deficit.',
      E: 'Correct FVE: Mineralocorticoid steroid spillover retains Na+ and water.'
    },
    masteryRule: 'FVE Trio = Sudden Weight Gain + Dependent Edema/Ascites + Pulmonary Crackles/JVD.'
  },
  {
    id: 'fn-fe-21',
    domains: ['fluid-electrolytes'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Match each primary clinical trigger with the correct <mark>expected acid-base disturbance</mark>. (Select all accurate matches.)',
    cues: 'Acid-Base Causes Matrix | <mark>Metabolic vs Respiratory Drivers</mark>',
    options: [
      { key: 'A', text: 'Acute opioid overdose (RR 6/min) → <mark>Respiratory Acidosis</mark>.' },
      { key: 'B', text: 'Diabetic ketoacidosis (DKA) / Severe prolonged diarrhea → <mark>Metabolic Acidosis</mark>.' },
      { key: 'C', text: 'High continuous NG suction / Hyperemesis vomiting HCl → <mark>Metabolic Alkalosis</mark>.' },
      { key: 'D', text: 'Panic attack hyperventilation (RR 34/min) / Mechanical over-ventilation → <mark>Respiratory Alkalosis</mark>.' },
      { key: 'E', text: 'Severe COPD exacerbation trapping CO2 → Metabolic Alkalosis.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Hypoventilation (opioids/COPD) traps acidic CO2 (<mark>Respiratory Acidosis</mark>); DKA ketoacids/diarrhea bicarbonate loss cause <mark>Metabolic Acidosis</mark>; losing stomach HCl (NG/vomiting) causes <mark>Metabolic Alkalosis</mark>; blowing off CO2 causes <mark>Respiratory Alkalosis</mark>.',
    distractorAudit: {
      A: 'Correct Match: Slow breathing traps PaCO2 > 45.',
      B: 'Correct Match: Lower GI loses alkaline HCO3-; DKA builds acidic ketones.',
      C: 'Correct Match: Upper GI loss removes stomach acid (HCl).',
      D: 'Correct Match: Excess ventilation lowers PaCO2 < 35.',
      E: 'Wrong Direction: COPD traps CO2 causing RESPIRATORY ACIDOSIS, not alkalosis.'
    },
    masteryRule: 'Upper GI Loss (Vomit/NG) = Met Alkalosis; Lower GI Loss (Diarrhea/DKA) = Met Acidosis; Slow Breath (Opioid/COPD) = Resp Acidosis; Fast Breath = Resp Alkalosis.'
  },
  {
    id: 'fn-fe-22',
    domains: ['fluid-electrolytes'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which dietary patient teaching choices correctly advise a client on a <mark>high-potassium diet</mark> while taking loop diuretics (furosemide 40 mg daily)? (Select all that apply.)',
    cues: 'Potassium-Rich Nutrition | <mark>Verify Top Dietary Sources</mark>',
    options: [
      { key: 'A', text: '<mark>Baked potatoes with skin, sweet potatoes, spinach, and avocado</mark>.' },
      { key: 'B', text: '<mark>Bananas, cantaloupe, oranges, dried apricots, and tomatoes</mark>.' },
      { key: 'C', text: '<mark>Lentils, kidney beans, and cooked salmon</mark>.' },
      { key: 'D', text: 'White refined rice, applesauce, and cream cheese.' },
      { key: 'E', text: 'Remind client NOT to add commercial KCl salt substitutes if simultaneously taking Lisinopril without MD clearance.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Potatoes, dark leafy greens, avocados, citrus/melons/bananas, dried fruits, legumes, and fish supply dense dietary potassium, whereas refined grains/dairy fats are very low.',
    distractorAudit: {
      A: 'Correct High-K+: Baked potato with skin (~900 mg) actually beats a banana (~420 mg)!',
      B: 'Correct High-K+: Classic potassium fruits and tomatoes.',
      C: 'Correct High-K+: Beans and fish pack heavy K+.',
      D: 'Low-K+ Trap: Applesauce and white rice are low-potassium kidney-safe foods.',
      E: 'Correct Drug Check: Stacking dietary salt-sub KCl + ACEi causes rebound hyperkalemia.'
    },
    masteryRule: 'Top High-K+ Foods: Potatoes (With Skin), Spinach, Avocado, Tomato, Bananas, Oranges, Melons, Beans (Avoid Salt-Sub w/ ACEi/Spironolactone).'
  },

  // ==================== DOMAIN 10: foundations-final (12 Single + 5 SATA = 17 new; +9 existing = 26 total) ====================
  {
    id: 'fn-ff-01',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A nurse receives morning report on four medical clients. Which client MUST the nurse see FIRST?',
    cues: 'Cumulative Foundations Shift Triage | <mark>Compare 4 Medical Patients</mark>',
    options: [
      { key: 'A', text: 'Client 2 days post-cholecystectomy reporting incisional aching rated 5/10.' },
      { key: 'B', text: 'Client with chronic renal failure scheduled for morning hemodialysis at 0900.' },
      { key: 'C', text: 'Client receiving an initial <mark>IV ceftriaxone piggyback 5 minutes ago who now reports throat tightness, hoarse voice, and itching palms</mark>.' },
      { key: 'D', text: 'Client with type 2 diabetes whose pre-breakfast blood glucose is 162 mg/dL.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Throat tightness + hoarseness + palmar pruritus minutes after starting an antibiotic signal <mark>rapidly progressing anaphylactic laryngeal edema</mark>—stop infusion immediately, protect airway, and administer IM <mark>Epinephrine</mark>.',
    distractorAudit: {
      A: 'Low Acuity: Mild stable surgical pain waits safely.',
      B: 'Scheduled Routine: Stable HD prep waits.',
      C: 'Correct Priority #1: Acute anaphylactic airway closure kills within minutes.',
      D: 'Routine Coverage: 162 mg/dL needs pre-meal sliding scale, non-emergent.'
    },
    masteryRule: 'Throat Tightness / Hoarseness / Stridor Minutes Post-Antibiotic = Anaphylaxis → STOP Drug + IM Epinephrine 1:1000 Outer Thigh.'
  },
  {
    id: 'fn-ff-02',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client on fluid overload precautions with <mark>BP 174/96 mmHg, HR 62 bpm, RR 22/min, and serum K+ 3.1 mEq/L</mark> is due for morning oral medications: Lisinopril 10 mg, Furosemide 40 mg, and Digoxin 0.125 mg. Which medications must the nurse <mark>HOLD</mark> right now?',
    cues: 'Medication Hold Synthesis | <mark>BP 174/96 • HR 62 • K+ 3.1 mEq/L</mark>',
    options: [
      { key: 'A', text: 'Hold Lisinopril only because potassium is low.' },
      { key: 'B', text: '<mark>Hold Furosemide AND Digoxin</mark> (hypokalemia 3.1 worsens K+ loss and precipitates lethal Digoxin toxicity); give Lisinopril (BP 174/96) and notify MD for K+ replacement.' },
      { key: 'C', text: 'Hold all three medications automatically.' },
      { key: 'D', text: 'Give all three medications because HR > 60 and BP is elevated.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hypokalemia (<mark>K+ 3.1 < 3.5</mark>) directly intensifies <mark>digoxin binding</mark> on cardiac cells triggering lethal arrhythmias, while furosemide drops K+ even deeper; meanwhile, Lisinopril (ACEi) lowers BP 174/96 and actually slightly spares potassium.',
    distractorAudit: {
      A: 'Reversed Drug Logic: ACE inhibitors conserve potassium slightly rather than wasting it.',
      B: 'Correct Clinical Synthesis: Holding loop K-waster + hypokalemia-sensitized digoxin prevents ventricular fibrillation.',
      C: 'Unsafe Omission: Leaving BP 174/96 untreated skips a safe needed ACEi.',
      D: 'Toxic Oversight: Ignoring K+ 3.1 triggers fatal digoxin arrhythmia despite HR 62.'
    },
    masteryRule: 'K+ < 3.5 Trap: HOLD Loop Diuretics (Furosemide) AND Digoxin Immediately (Notify MD for KCl Replacement)!'
  },
  {
    id: 'fn-ff-03',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which assignment is SAFE to delegate to an experienced assistive personnel (AP/UAP) on a medical-surgical unit?',
    cues: 'Foundations Delegation Matrix | <mark>Stable Non-Licensed Care vs Assessment/Sterile/Teaching</mark>',
    options: [
      { key: 'A', text: 'Inserting an intermittent straight urinary catheter for a client with urinary retention.' },
      { key: 'B', text: 'Checking residual urine via <mark>portable bladder scanner</mark> on a stable alert client and documenting exact mL reading.' },
      { key: 'C', text: 'Reinforcing dietary low-sodium instruction during lunch tray delivery.' },
      { key: 'D', text: 'Monitoring a postoperative client’s initial transfer immediately after spinal anesthesia wears off.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Non-invasive <mark>bladder scanning</mark> on a stable client falls cleanly within trained UAP task scope (unlike invasive sterile catheterization, RN/LPN diet teaching, or high-fall initial post-spinal transfer).',
    distractorAudit: {
      A: 'Sterile Invasive Violation: Urinary catheter insertion requires nursing licensure.',
      B: 'Correct Delegation: Non-invasive point-of-care measurement on stable client.',
      C: 'Educational Scope Violation: Dietary reinforcement belongs to LPN/RN, never UAP.',
      D: 'Fall/Neuro Hazard: Initial post-anesthesia ambulation/orthostatic stability requires RN evaluation.'
    },
    masteryRule: 'UAP May Use Non-Invasive Point Devices (Vitals on Stable, Bladder Scan, Fingerstick Glucose, I&O, Empty Foley) — Never Invasive Sterile Tasks, Teaching, or Unstable Care.'
  },
  {
    id: 'fn-ff-04',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>left femur skeletal traction</mark> suddenly reports <mark>escalating crushing thigh pain 10/10 unresponsive to IV morphine, tingling toes, and tight shiny skin over the calf</mark>. What must the nurse suspect and do first?',
    cues: 'Neurovascular Emergency | <mark>Unrelieved Opioid Pain + Tight Calf + Paresthesia</mark>',
    options: [
      { key: 'A', text: 'Give a second dose of IV morphine and elevate the leg sharply on three high pillows above the heart.' },
      { key: 'B', text: '<mark>Suspect acute compartment syndrome — check 6 Ps, place limb neutral AT heart level (never high above heart), ensure zero tight bandages/straps, and notify orthopedic surgeon STAT</mark>.' },
      { key: 'C', text: 'Remove the hanging skeletal traction weights completely onto the floor.' },
      { key: 'D', text: 'Apply a cold ice pack wrapped tightly with an elastic Ace bandage.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pain unrelieved by opioids + paresthesia signals rising intracompartmental pressure choking capillaries (<mark>Compartment Syndrome</mark>); raising leg HIGH worsens arterial inflow loss and ice causes vasoconstriction—keep <mark>AT heart level</mark>, loosen constricting wraps, and call surgeon for fasciotomy.',
    distractorAudit: {
      A: 'Ischemia Trap: High elevation reduces arterial perfusion pressure into the choked compartment; narcotics alone mask necrosis.',
      B: 'Correct Priority: Recognizes #1 early hallmark (disproportionate pain + paresthesia) and avoids harmful cold/elevation.',
      C: 'Spasm/Fracture Trap: Never drop skeletal traction weights without surgeon order (keep hanging free!).',
      D: 'Vasoconstriction Harm: Tight ice wraps choke microvascular circulation worse.'
    },
    masteryRule: 'Compartment Syndrome (#1 Early Cue = Pain Unrelieved by Opioids + Paresthesia): Limb Neutral AT Heart Level, Loosen/Bivalve Cast, NO Ice, STAT Surgeon!'
  },
  {
    id: 'fn-ff-05',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-administration diagnostic lab alert</mark> prohibits giving a scheduled dose of oral <mark>warfarin 5 mg</mark>?',
    cues: 'Anticoagulant Safety Limit | <mark>INR Therapeutic vs Toxic Bleeding Range</mark>',
    options: [
      { key: 'A', text: 'INR 2.3 in a client with stable atrial fibrillation.' },
      { key: 'B', text: '<mark>INR 5.2 alongside new dark tarry stools and bleeding gums</mark>.' },
      { key: 'C', text: 'Platelet count 210,000/mm³ and hemoglobin 13.4 g/dL.' },
      { key: 'D', text: 'aPTT 32 seconds in a client receiving warfarin monotherapy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Therapeutic warfarin target is typically <mark>INR 2.0–3.0</mark> (2.5–3.5 mechanical valves); an <mark>INR > 4.0–5.0 with active bleeding cues</mark> demands immediate hold, provider notification, and reversal with <mark>Vitamin K (phytonadione) +/- FFP/PCC</mark>.',
    distractorAudit: {
      A: 'Goal Reached: INR 2.3 is strictly inside target therapeutic range.',
      B: 'Correct Hold: Supratherapeutic INR 5.2 + clinical GI/gingival bleeding = critical hemorrhage threat.',
      C: 'Normal Labs: Safe platelet and hemoglobin baseline.',
      D: 'Wrong Lab Trap: Warfarin tracks PT/INR; Heparin tracks aPTT.'
    },
    masteryRule: 'Warfarin = PT/INR (Goal 2–3, Hold ≥ 4–5 + Bleeding, Antidote = Vitamin K); Heparin = aPTT (Goal 1.5–2.5x Normal ~60–80s, Antidote = Protamine).'
  },
  {
    id: 'fn-ff-06',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving an enteral gastrostomy (PEG) tube bolus feeding coughs suddenly and demonstrates <mark>new crackles, SpO2 dropping from 97% to 88%, and white milky formula suctioned from the airway</mark>. What is the FIRST bedside action?',
    cues: 'Enteral Aspiration Crisis | <mark>Milk Formula in Airway + SpO2 88%</mark>',
    options: [
      { key: 'A', text: 'Stop tube feeding immediately, elevate HOB ≥ 30°–45°, <mark>clear/suction airway, and apply supplemental oxygen</mark>.' },
      { key: 'B', text: 'Flush the PEG tube with 50 mL water rapidly to clear formula.' },
      { key: 'C', text: 'Lower the bed flat supine and check gastric residual volume first.' },
      { key: 'D', text: 'Order an urgent barium swallow study before stopping the feeding pump.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Formula aspiration requires immediate <mark>pump cessation, airway suctioning, upright positioning, and oxygenation</mark>—never flush fluid down an aspirating GI tract or flatten HOB.',
    distractorAudit: {
      A: 'Correct Sequence: Halts source + clears airway + protects breathing before MD notification/CXR.',
      B: 'Aspiration Flood: Water flushes increase pulmonary drowning volume.',
      C: 'Fatal Position: Flat supine worsens gastric regurgitation directly into bronchi.',
      D: 'Dangerous Delay: Stop source and suction airway immediately.'
    },
    masteryRule: 'Tube Feed Aspiration = STOP Pump Immediately + Raise HOB + Suction Airway + Apply O2 + Call Provider.'
  },
  {
    id: 'fn-ff-07',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a culturally diverse adult with <mark>chronic type 2 diabetes and low English proficiency</mark> how to draw insulin pre-discharge, what educational method verifies safe comprehension best?',
    cues: 'Patient Education & Health Literacy | <mark>Certified Interpreter + Teach-Back</mark>',
    options: [
      { key: 'A', text: 'Have the client’s 11-year-old bilingual grandson translate insulin unit steps.' },
      { key: 'B', text: '<mark>Use a certified medical interpreter paired with visual teach-back demonstration ("Show me how you dial 12 units on this pen")</mark>.' },
      { key: 'C', text: 'Ask strictly, "Do you understand everything on the handout?"' },
      { key: 'D', text: 'Hand out an English 14-page pharmacology booklet.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Teach-back return demonstration</mark> through a <mark>certified medical interpreter</mark> proves actual psychomotor skill safely (minors/family fail medical terminology and privacy standards; closed yes/no questions elicit polite false agreement).',
    distractorAudit: {
      A: 'Unethical/Inaccurate: Minor family translators violate privacy and misstate high-alert insulin doses.',
      B: 'Correct Standard: Qualified interpreter + physical return demonstration.',
      C: 'Closed-Question Trap: Embarrassed learners nod "yes" despite high error risk.',
      D: 'Literacy Barrier: Unread English handouts yield dangerous dosing failures.'
    },
    masteryRule: 'High-Alert Learning Standard = Certified Medical Interpreter + Return-Demonstration Teach-Back (Never Minors or Yes/No Questions).'
  },
  {
    id: 'fn-ff-08',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>ethical nursing principle</mark> is honored when a nurse carefully informs a client of a small medication-timing delay honestly and checks vitals rather than hiding the mistake?',
    cues: 'Nursing Ethics Matrix | <mark>Veracity • Beneficence • Fidelity • Justice</mark>',
    options: [
      { key: 'A', text: 'Justice' },
      { key: 'B', text: '<mark>Veracity (truth-telling) and Accountability</mark>' },
      { key: 'C', text: 'Paternalism' },
      { key: 'D', text: 'Nonmaleficence only' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Core bioethical definitions tested consistently: <mark>Veracity = truth-telling</mark>; <mark>Autonomy = self-determination</mark>; <mark>Beneficence = doing good</mark>; <mark>Nonmaleficence = doing zero harm</mark>; <mark>Fidelity = keeping promises</mark>; <mark>Justice = fairness</mark>.',
    distractorAudit: {
      A: 'Resource Fairness: Justice addresses equitable distribution of care.',
      B: 'Correct Ethical Match: Honest disclosure upholds Veracity.',
      C: 'Autonomy Violation: Paternalism overrides patient choice.',
      D: 'Harm-Avoidance Focus: Nonmaleficence avoids injury, whereas honesty specifically reflects Veracity.'
    },
    masteryRule: 'Ethics Keys: Autonomy (Choice), Veracity (Truth), Fidelity (Promises), Justice (Fairness), Beneficence (Help), Nonmaleficence (Zero Harm).'
  },
  {
    id: 'fn-ff-09',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which step in <mark>donning sterile isolation PPE before caring for a client with disseminated herpes zoster (shingles)</mark> prevents gaps in coverage?',
    cues: 'Disseminated Shingles (Airborne + Contact) | <mark>Complete Protective Barrier</mark>',
    options: [
      { key: 'A', text: 'Wear standard surgical mask and clean gloves only.' },
      { key: 'B', text: '<mark>Place in negative-pressure AIIR and don Gown → Fit-Tested N95 Respirator → Goggles/Face Shield → Gloves (tucked smoothly over gown cuffs)</mark>.' },
      { key: 'C', text: 'Wear sterile gloves without gown since skin contact is brief.' },
      { key: 'D', text: 'Assign a pregnant nurse who has never had chickenpox or vaccination.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unlike localized dermatomal shingles (Contact only if dry/covered, or Contact+standard), <mark>disseminated zoster sheds airborne varicella droplets AND infectious vesicle fluid</mark>, demanding <mark>Airborne (AIIR + N95) + Contact (Gown + Gloves)</mark> and strict immune screening of caregivers.',
    distractorAudit: {
      A: 'Insufficient Protection: Surgical mask lets airborne zoster droplet nuclei bypass freely.',
      B: 'Correct Complete PPE: Combines Airborne + Contact barrier in clean-to-protected donning sequence.',
      C: 'Uniform Contamination: Scrubs carry varicella vesicles across rooms.',
      D: 'Fetal Teratogen Hazard: Varicella-non-immune pregnant staff must NEVER enter varicella/disseminated zoster rooms.'
    },
    masteryRule: 'Disseminated Shingles / Chickenpox = AIIR Negative Pressure + N95 + Gown + Gloves (Immune Staff Only; Keep Non-Immune Pregnant Out!).'
  },
  {
    id: 'fn-ff-10',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving <mark>0.9% NS through a right forearm 20-gauge peripheral IV</mark> reports sharp burning pain, and the nurse inspects <mark>taut swollen blanched pale skin cool to touch</mark> around the catheter site. What is the FIRST action?',
    cues: 'IV Site Complication | <mark>Swollen Pale Cool Skin = Infiltration vs Phlebitis</mark>',
    options: [
      { key: 'A', text: 'Flush firmly with 10 mL normal saline to test vein patency.' },
      { key: 'B', text: '<mark>STOP the IV infusion immediately, remove the infiltrated catheter gently, elevate the arm slightly, and apply compress per fluid type</mark>.' },
      { key: 'C', text: 'Lower the IV pump rate to 20 mL/hr and reassess at midnight.' },
      { key: 'D', text: 'Apply a tight tourniquet above the insertion site.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cool, pale, swollen tissue around an IV indicates <mark>non-vesicant infiltration</mark> (vs warm red cord = phlebitis); immediately clamp/stop infusion to halt interstitial fluid buildup and remove the catheter (Note: if a <mark>vesicant/pressor extravasates</mark>, pause infusion and aspirate/inject specific antidote BEFORE/DURING removal per policy!).',
    distractorAudit: {
      A: 'Tissue Rupture Hazard: Flushing forces more caustic/volume fluid directly into soft tissue.',
      B: 'Correct Priority: Immediate stop + remove catheter + elevate arm protects tissues (restart in opposite extremity if needed).',
      C: 'Compartment Injury: Continuing an infiltrated pump drives tissue necrosis.',
      D: 'Ischemia Hazard: Tourniquets block distal arterial blood.'
    },
    masteryRule: 'IV Pale/Cool/Swollen = Infiltration (STOP + Remove + Elevate); Warm/Red/Tender Streak = Phlebitis (STOP + Remove + Warm Compress); Blistering Pressor/Chemo = Extravasation (STOP + Antidote Phentolamine/Cold-Warm Protocol).'
  },
  {
    id: 'fn-ff-11',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nasogastric (NG) tube placement confirmation method</mark> is the gold standard before infusing the VERY FIRST enteral feeding or medication dose?',
    cues: 'Initial NG Tube Placement | <mark>Gold Standard Verification</mark>',
    options: [
      { key: 'A', text: 'Auscultate over the left upper abdomen while pushing 30 mL of air ("whoosh test").' },
      { key: 'B', text: '<mark>Confirm placement via abdominal radiographic X-ray image</mark> (then check gastric aspirate pH ≤ 5.5 and external cm marking before subsequent doses).' },
      { key: 'C', text: 'Submerge distal NG end into a cup of water and look for air bubbles.' },
      { key: 'D', text: 'Ask the client if they can speak two sentences loudly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Both the "air whoosh" auscultation test and water-cup bubble test fail repeatedly and miss bronchial intubation; <mark>initial radiographic X-ray</mark> is mandatory before first use, supplemented by <mark>gastric pH ≤ 5.5 and cm mark tracking</mark> between uses.',
    distractorAudit: {
      A: 'Banned Outdated Test: Bronchial intubation can still transmit loud air sounds through the diaphragm ("whoosh" misleads!).',
      B: 'Correct Gold Standard: Radiograph proves tip lies below diaphragm in stomach before any infusion.',
      C: 'Aspiration/Unreliable Risk: Submerged ends risk sucking water upward into trachea if mistakenly placed in lungs.',
      D: 'Incomplete Screen: Soft feeding tubes can pass beside vocal cords while client still whispers.'
    },
    masteryRule: 'Initial NG Confirmation = Chest/Abdominal X-Ray Gold Standard; Ongoing = Aspirate pH ≤ 5.5 + Measure External cm Mark.'
  },
  {
    id: 'fn-ff-12',
    domains: ['foundations-final'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'An older client recovering from hip fracture surgery experiences <mark>sudden severe dyspnea, chest pain, SpO2 84%, petechial rash across the upper chest and axillae, and acute confusion</mark> 36 hours post-injury. What complication does this cluster identify?',
    cues: 'Long Bone Fracture Crisis | <mark>Upper Chest Petechiae + Hypoxia + Confusion</mark>',
    options: [
      { key: 'A', text: 'Benign mild antibiotic drug eruption.' },
      { key: 'B', text: '<mark>Fat Embolism Syndrome (FES)</mark> requiring immediate high-flow oxygen, immobilization, and respiratory/ICU stabilization.' },
      { key: 'C', text: 'Uncomplicated deep vein thrombosis only.' },
      { key: 'D', text: 'Hypocalcemic Chvostek tetany.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Within 24–72 hours of long-bone (femur/pelvis) fracture, marrow fat globules obstruct pulmonary capillaries and trigger inflammatory <mark>upper-chest/axillary/conjunctival petechiae + severe hypoxemia + sudden CNS confusion</mark>.',
    distractorAudit: {
      A: 'Fatal Miss: Petechiae with SpO2 84% after femur trauma is NEVER benign rash.',
      B: 'Correct Recognition: Hypoxemia + Neurological agitation + Upper-body petechiae = Classic Fat Embolism triad.',
      C: 'Missed Pulmonary Crisis: FES triggers diffuse ARDS-like microvascular failure beyond local DVT.',
      D: 'Symptom Mismatch: Petechiae do not occur in hypocalcemia.'
    },
    masteryRule: 'Femur/Pelvic Fracture + 24–72h Sudden Hypoxemia + Confusion + Chest/Conjunctival Petechiae = Fat Embolism Syndrome!'
  },
  {
    id: 'fn-ff-13',
    domains: ['foundations-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients can be <mark>safely cared for by an LPN/VN</mark> under RN supervision? (Select all that apply.)',
    cues: 'Foundations Care Assignment | <mark>LPN Predictable Scope</mark>',
    options: [
      { key: 'A', text: 'Stable client 4 days post-stroke requiring <mark>oral antihypertensives, wound dressing change, and reinforced transfer training</mark>.' },
      { key: 'B', text: 'Client 2 weeks post-op with an <mark>established healed tracheostomy</mark> requiring routine sterile suctioning and tube feeding.' },
      { key: 'C', text: 'Newly admitted chest pain client requiring initial admission assessment and IV nitroglycerin titration.' },
      { key: 'D', text: 'Stable client awaiting discharge requiring subcutaneous <mark>enoxaparin</mark> administration.' },
      { key: 'E', text: 'Client experiencing acute transfusion hives and hypotension 10 minutes into PRBC infusion.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'LPNs excel at <mark>stable chronic/established recovery management, oral/SubQ/IM meds, sterile suctioning/dressings on established lines, and teaching reinforcement</mark>; RNs keep acute admissions, blood reactions, and IV vasoactive titrations.',
    distractorAudit: {
      A: 'Correct LPN Fit: Predictable recovery + dressing + reinforced training.',
      B: 'Correct LPN Fit: Established healed trach + enteral feeds stay inside LPN competency.',
      C: 'RN Only: Unstable chest pain, admission plan, and IV drip titration.',
      D: 'Correct LPN Fit: Safe SubQ injection.',
      E: 'RN Only: Acute anaphylactic/hemolytic transfusion emergency.'
    },
    masteryRule: 'LPN Scope = Stable Predictable Clients, Established Trach/G-Tube/Dressings, Oral/IM/SubQ Meds, Data Collection, Reinforce Teaching.'
  },
  {
    id: 'fn-ff-14',
    domains: ['foundations-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When preparing a client for discharge with a new <mark>prescription for home anticoagulation (warfarin)</mark>, which key safety topics must the nurse teach? (Select all that apply.)',
    cues: 'Home Anticoagulant Teaching | <mark>Diet Consistency • Bleeding Watch • Tool Safety</mark>',
    options: [
      { key: 'A', text: 'Maintain <mark>consistent moderate weekly intake of dark green Vitamin K vegetables</mark> rather than swinging drastically between zero greens and huge salads.' },
      { key: 'B', text: 'Use a <mark>soft-bristle toothbrush and electric razor</mark> to avoid mucosal/skin bleeding.' },
      { key: 'C', text: 'Check with provider/pharmacist before adding <mark>NSAIDs (ibuprofen/naproxen), aspirin, or herbal St. John’s wort/ginkgo/garlic</mark>.' },
      { key: 'D', text: 'Avoid routine outpatient PT/INR blood checks once daily dose stays steady for 1 week.' },
      { key: 'E', text: 'Report pink/red urine, black tarry stools, coffee-ground emesis, or unusual bruising immediately.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Safe warfarin use balances <mark>consistent Vitamin K intake</mark> (not total elimination!), soft bleeding precautions, strict drug/herbal interaction avoidance, ongoing INR lab tracking, and bleeding sign recognition.',
    distractorAudit: {
      A: 'Correct Nutrition Rule: Consistency keeps INR predictable (sudden spinach binges drop INR and cause clots!).',
      B: 'Correct Safety Tool: Electric razors and soft brushes cut laceration risk.',
      C: 'Correct Interaction Rule: NSAIDs/ginkgo compound fatal bleeding risk.',
      D: 'Fatal Omission: Warfarin requires lifelong periodic PT/INR lab monitoring.',
      E: 'Correct Red Flags: Early occult/internal hemorrhage cues.'
    },
    masteryRule: 'Warfarin Home Rule: Consistent (Not Zero) Vitamin K Greens + Electric Razor/Soft Brush + Avoid NSAIDs/Ginkgo + Lifelong INR Checks.'
  },
  {
    id: 'fn-ff-15',
    domains: ['foundations-final'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'Reviewing four abnormal laboratory reports simultaneously, which <mark>critical panic values</mark> demand <mark>immediate provider escalation</mark>? (Select all that apply.)',
    cues: 'Critical Lab Panic Values | <mark>Life-Threatening Ranges</mark>',
    options: [
      { key: 'A', text: '<mark>Serum Potassium 6.4 mEq/L</mark> (Normal 3.5–5.0).' },
      { key: 'B', text: '<mark>Platelet count 22,000/mm³</mark> (Normal 150,000–400,000).' },
      { key: 'C', text: '<mark>Absolute Neutrophil Count (ANC) 280/mm³</mark> with temp 38.3°C.' },
      { key: 'D', text: 'Serum Sodium 138 mEq/L (Normal 135–145).' },
      { key: 'E', text: '<mark>Blood Glucose 42 mg/dL</mark> with slurred speech.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'K+ > 6.0 (fatal arrhythmia), Platelets < 50,000 / < 20,000 (spontaneous intracranial hemorrhage), ANC < 500 + fever (neutropenic sepsis), and BG < 70/50 neuroglycopenia are urgent life threats.',
    distractorAudit: {
      A: 'Correct Panic: Arrhythmia risk requires immediate telemetry + rescue.',
      B: 'Correct Panic: Platelets ~20k risk spontaneous brain bleed (implement bleeding precautions immediately!).',
      C: 'Correct Panic: Febrile neutropenia sepsis emergency.',
      D: 'Normal Value: 138 mEq/L sits squarely normal.',
      E: 'Correct Panic: Neuroglycopenia requires immediate dextrose rescue.'
    },
    masteryRule: 'Panic Alerts: K+ < 2.8 or > 6.0; Platelets < 20–50k; ANC < 500 + Fever ≥ 38°C; Glucose < 55 w/ Neuro Cues; INR > 4.5.'
  },
  {
    id: 'fn-ff-16',
    domains: ['foundations-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which actions protect the <mark>right to confidentiality (HIPAA)</mark> on an acute inpatient hospital unit? (Select all that apply.)',
    cues: 'HIPAA Privacy Standards | <mark>EHR Screens • Hallways • Family Access</mark>',
    options: [
      { key: 'A', text: 'Log off or lock computer workstation monitors immediately whenever stepping away from charting carts.' },
      { key: 'B', text: 'Decline giving diagnostic status over the telephone to an unverified caller lacking the client’s authorized PIN/consent.' },
      { key: 'C', text: 'Discuss client room diagnosis casually inside the crowded hospital cafeteria elevator with a coworker.' },
      { key: 'D', text: 'Allow a unit clerk to look up a hospitalized neighbor’s lab test out of personal curiosity.' },
      { key: 'E', text: 'Verify client permission before sharing prognosis updates with visitors present at bedside.' }
    ],
    correctKeys: ['A', 'B', 'E'],
    pathoRationale: 'HIPAA permits sharing protected health information strictly on a <mark>need-to-know basis for active treatment</mark> or with explicit patient consent—public hallway talk and unauthorized EHR lookups break federal privacy law.',
    distractorAudit: {
      A: 'Correct Safeguard: Prevents passing eyes reading protected screens.',
      B: 'Correct Safeguard: Phone callers must verify identity/authorization code before clinical release.',
      C: 'HIPAA Breach: Elevators and cafeterias are public areas.',
      D: 'Illegal Snooping: Looking up friends/neighbors outside direct care warrants termination and federal fines.',
      E: 'Correct Safeguard: Client controls visitor disclosure.'
    },
    masteryRule: 'HIPAA Rule = Need-to-Know Direct Care Only; Lock Screens Always; No Public Elevator Talk; Never Look Up Friends/Coworkers.'
  },
  {
    id: 'fn-ff-17',
    domains: ['foundations-final'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'When evaluating the effectiveness of <mark>interdisciplinary teamwork and QSEN safety culture</mark> on a nursing floor, which indicators confirm high safety compliance? (Select all that apply.)',
    cues: 'QSEN Safety & Quality Improvement | <mark>Root Cause • Two-ID • Time-Out</mark>',
    options: [
      { key: 'A', text: 'Universal surgical <mark>"Time-Out"</mark> performed verifying correct patient, exact procedure, and marked operative site before any incision.' },
      { key: 'B', text: 'Using non-punitive <mark>Root Cause Analysis (RCA)</mark> after near-misses to fix flawed medication workflow systems.' },
      { key: 'C', text: 'Administering blood products via dual RN verification and scanning barcodes reliably.' },
      { key: 'D', text: 'Bypassing barcode scanning when alarms beep slowly during peak discharge hours.' },
      { key: 'E', text: 'Structured <mark>SBAR escalation</mark> during patient condition deterioration.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Universal protocol surgical time-outs, system-focused RCAs (not punitive blaming), dual high-alert checks, and SBAR escalation anchor national patient safety standards.',
    distractorAudit: {
      A: 'Correct QSEN Safety: Prevents wrong-site/wrong-patient surgery.',
      B: 'Correct QI: RCA repairs underlying system failures cleanly.',
      C: 'Correct Safety: Prevents fatal ABO mismatch.',
      D: 'Workaround Hazard: Workarounds around safety alarms cause most lethal errors.',
      E: 'Correct Communication: Standardizes rapid accurate handoffs.'
    },
    masteryRule: 'QSEN Safety Culture = Time-Out + SBAR + Barcode Adherence (Never Workarounds) + Non-Punitive Root Cause Analysis.'
  }
];
