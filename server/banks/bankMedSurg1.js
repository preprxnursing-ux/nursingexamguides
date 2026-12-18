// Med-Surg Part 1 Question Bank (Perioperative, Respiratory, Cardiovascular, Hematology-Immune, Endocrine)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_MEDSURG_1 = [
  // ==================== DOMAIN 11: perioperative (16 Single + 4 SATA = 20 new; +5 existing = 25 total) ====================
  {
    id: 'ms-po-01',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Forty minutes into general anesthesia induction with succinylcholine and sevoflurane, the client develops <mark>abrupt end-tidal CO2 spike to 74 mmHg, masseter jaw rigidity, tachycardia HR 148 bpm, and rapidly climbing core temp 40.2°C</mark>. What is the PRIORITY treatment?',
    cues: 'Operating Room Emergency | <mark>ETCO2 Spike + Jaw Rigidity + Fever</mark>',
    options: [
      { key: 'A', text: 'Administer IV acetaminophen and apply ice packs alone.' },
      { key: 'B', text: '<mark>STOP all triggering volatile anesthetics, hyperventilate with 100% O2, and infuse STAT IV Dantrolene sodium</mark>.' },
      { key: 'C', text: 'Give a second dose of succinylcholine to break jaw tightness.' },
      { key: 'D', text: 'Administer IV calcium chloride immediately to stabilize sarcoplasmic reticulum.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Uncontrolled sarcoplasmic calcium release drives sustained skeletal hypermetabolism (<mark>Malignant Hyperthermia</mark>); halting volatile triggers and infusing <mark>IV Dantrolene</mark> reverses hyperthermic rhabdomyolysis and hyperkalemia.',
    distractorAudit: {
      A: 'Fatal Delay: Cooling/acetaminophen never block muscular calcium overload.',
      B: 'Correct Rescue: Stop triggers → 100% O2 → Dantrolene IV STAT → active cooling & K+ watch.',
      C: 'Fatal Trigger: Succinylcholine triggers malignant hyperthermia!',
      D: 'Worsens Calcium Overload: Avoid calcium unless treating concomitant fatal hyperkalemia.'
    },
    masteryRule: 'Malignant Hyperthermia Earliest Sign = Rising ETCO2 + Tachycardia/Jaw Rigidity → STOP Gas + Give IV Dantrolene STAT.'
  },
  {
    id: 'ms-po-02',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'On postoperative day 5 after open abdominal laparotomy, a client coughs sharply and says, "Something popped." The nurse pulls back the binder and sees <mark>pink bowel loops protruding visibly through separated surgical staples</mark>. What is the FIRST bedside action?',
    cues: 'Surgical Evisceration | <mark>Protruding Bowel Loops</mark>',
    options: [
      { key: 'A', text: 'Gently push bowel loops cleanly back inside using sterile gloves.' },
      { key: 'B', text: '<mark>Cover protruding viscera immediately with sterile gauze saturated in warm sterile 0.9% normal saline, position low-Fowler with knees bent, and call surgeon STAT</mark>.' },
      { key: 'C', text: 'Apply dry abdominal pads firmly taped tight with silk tape.' },
      { key: 'D', text: 'Ambulate client gently to relieve abdominal pressure.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Wound evisceration</mark> demands protecting fragile exposed bowel from drying necrosis using <mark>warm sterile saline-soaked gauze</mark> while bending knees/hips slightly (relaxed abdominal tension) prior to immediate OR re-closure.',
    distractorAudit: {
      A: 'Strangulation/Perforation Hazard: NEVER push exposed bowel back into abdomen.',
      B: 'Correct Sequence: Low-Fowler knees flexed + moist warm sterile NS gauze + NPO + IV prep for OR.',
      C: 'Adhesion Tearing: Dry dressings stick to serosa and desiccate tissue.',
      D: 'Extrusion Hazard: Standing drops further viscera out.'
    },
    masteryRule: 'Wound Evisceration = Never Reinsert → Knees Flexed + Sterile Warm Saline Dressings + NPO + Surgeon STAT.'
  },
  {
    id: 'ms-po-03',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Arriving in the Post-Anesthesia Care Unit (PACU) following rhinoplasty, which assessment finding is the nurse’s FIRST priority?',
    cues: 'PACU Arrival Priority | <mark>Airway Patency & Swallow/O2</mark>',
    options: [
      { key: 'A', text: 'Mild shivering temperature 36.0°C (96.8°F).' },
      { key: 'B', text: '<mark>Airway patency, frequent swallowing (occult posterior bleeding), stridor, and respiratory rate/SpO2</mark>.' },
      { key: 'C', text: 'Presence of an intact abdominal bowel sound.' },
      { key: 'D', text: 'Checking last menstrual period date in the electronic chart.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immediate PACU triage follows strict <mark>ABCs</mark>: patent airway, breath sounds, SpO2; after nasal/throat surgery, <mark>frequent swallowing indicates hidden posterior nasal hemorrhage</mark> threatening aspiration.',
    distractorAudit: {
      A: 'Secondary Comfort: Apply warm blankets after airway/breathing are verified clear.',
      B: 'Correct Priority: Post-anesthesia airway protection and occult nasal bleed swallowing override all else.',
      C: 'Low Acuity Day 0: Absent bowel sounds immediately post-anesthesia are normal.',
      D: 'Pre-Op Check: Should already have been cleared before surgery.'
    },
    masteryRule: 'PACU Arrival First Check = Airway & Breathing (Frequent Swallowing Post-ENT/Tonsil/Nasal = Hidden Hemorrhage!).'
  },
  {
    id: 'ms-po-04',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During pre-operative checklist verification 30 minutes before elective hernia repair, which laboratory or clinical cue requires holding transport and notifying anesthesia/surgeon IMMEDIATELY?',
    cues: 'Pre-Op Surgical Clearance | <mark>Stop-Before-OR Triggers</mark>',
    options: [
      { key: 'A', text: 'Serum potassium 4.0 mEq/L and hemoglobin 13.8 g/dL.' },
      { key: 'B', text: '<mark>Serum potassium 2.8 mEq/L (or positive urine hCG pregnancy test, or INR 3.1, or fever 38.9°C)</mark>.' },
      { key: 'C', text: 'NPO adherence since midnight for solid food with small clear water sip 4 hours prior.' },
      { key: 'D', text: 'Signed surgical consent confirmed before pre-op sedation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Severe hypokalemia (<mark>K+ 2.8</mark>) precipitates lethal intraoperative arrhythmias under anesthesia; unrecognized pregnancy, fever/infection, or high INR risk catastrophic surgical morbidity.',
    distractorAudit: {
      A: 'Normal Labs: Safe baseline.',
      B: 'Correct Hold Triggers: Electrolyte arrhythmia, anticoagulation bleeding, infection, or pregnancy must pause elective OR.',
      C: 'ASA Fasting Match: Clear liquids up to 2–4 hours pre-op generally meet ASA fasting guidelines unless protocol differs.',
      D: 'Compliant Standard: Ready for OR transport.'
    },
    masteryRule: 'Pre-Op Red Flags to Hold OR = K+ Abnormal (<3.2 / >5.5), High INR, Fever/URI, Positive Pregnancy Test, Missing Consent.'
  },
  {
    id: 'ms-po-05',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving routine morning <mark>pre-operative medications</mark> has <mark>metoprolol 50 mg PO, metformin 1,000 mg PO, and warfarin 5 mg PO</mark> listed. Which instruction reflects safe pre-op medication management?',
    cues: 'Pre-Op Med Holds | <mark>Beta-Blocker vs Metformin/Anticoagulant</mark>',
    options: [
      { key: 'A', text: 'Hold metoprolol and give warfarin with a full breakfast.' },
      { key: 'B', text: '<mark>Give essential beta-blocker/antihypertensive (metoprolol) with small sip of water per anesthesia order; HOLD warfarin and metformin</mark>.' },
      { key: 'C', text: 'Administer metformin pre-op to prevent intraoperative glucose rise.' },
      { key: 'D', text: 'Hold every single chronic home cardiac and seizure medication completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Beta-blockers and anticonvulsants continue safely with a small sip of water to prevent rebound myocardial ischemia/seizures, whereas <mark>oral hypoglycemics/metformin cause NPO hypoglycemia/lactic acidosis</mark> and anticoagulants cause bleeding.',
    distractorAudit: {
      A: 'Double Hazard: Rebound angina/HTN from abrupt beta-blocker withdrawal + fatal surgical bleed from warfarin.',
      B: 'Correct Rule: Essential beta-blocker stays; metformin/warfarin held per surgical directive.',
      C: 'Lactic Acidosis/NPO Hazard: Metformin stays held around surgery and contrast.',
      D: 'Unsafe Blanketing: Stopping cardiac/anti-seizure meds causes perioperative events.'
    },
    masteryRule: 'Day of Surgery Sips: KEEP Essential Heart/BP/Seizure/Asthma Meds; HOLD Oral Diabetes Meds & Anticoagulants.'
  },
  {
    id: 'ms-po-06',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which sign on postoperative day 1–2 most strongly indicates <mark>postoperative pulmonary atelectasis</mark> rather than wound infection?',
    cues: 'Post-Op Fever Timeline ("5 Ws") | <mark>Day 1–2 Crackles + Low Fever 38.0°C</mark>',
    options: [
      { key: 'A', text: 'Fever 39.2°C with purulent foul surgical incision drainage on Day 5.' },
      { key: 'B', text: '<mark>Low-grade fever 38.1°C, diminished basilar breath sounds/crackles, and mild dyspnea 24 hours post-op</mark>.' },
      { key: 'C', text: 'Unilateral warm swollen calf on Day 6.' },
      { key: 'D', text: 'Flank pain and dysuria on Day 4.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic "5 Ws" post-op fever timing: <mark>Wind (Atelectasis/Pneumonia: Days 1–2)</mark> → Water (UTI: Days 3–4) → Wound (SSI: Days 4–6) → Walking (DVT/PE: Days 5–7+) → Wonder Drugs.',
    distractorAudit: {
      A: 'Wound (Day 4–6+): Classic delayed bacterial SSI.',
      B: 'Correct Timeline ("Wind"): Shallow pain-guarded breathing collapses bases within 24–48h.',
      C: 'Walking (DVT): Later venous stasis complication.',
      D: 'Water (UTI): Catheter infection peaks days 3–4.'
    },
    masteryRule: 'Post-Op Fever "5 Ws": Day 1–2 Wind (Atelectasis — Push IS/Ambulate!); Day 3 Water (UTI); Day 5 Wound (SSI) / Walking (DVT).'
  },
  {
    id: 'ms-po-07',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following spinal anesthesia for total knee arthroplasty, the nurse prepares to prevent <mark>post-dural puncture ("spinal") headache</mark> while monitoring neurological motor return. What guides post-spinal care?',
    cues: 'Post-Spinal Anesthesia Care | <mark>Motor Sensory Return + Hydration</mark>',
    options: [
      { key: 'A', text: 'Stand the client immediately in PACU to confirm strong leg perfusion.' },
      { key: 'B', text: '<mark>Monitor sensory/motor block recession from toes upward, keep supine/low-head initially as ordered, hydrate well, and prevent fall injuries until sensation/motor control returns fully</mark>.' },
      { key: 'C', text: 'Withhold oral and IV fluids for 24 hours to slow CSF volume.' },
      { key: 'D', text: 'Assume zero bladder catheterization need since spinal numbs urgency pain.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Spinal motor blockade eliminates lower extremity balance and <mark>bladder sensation (causing silent painless urinary retention)</mark>; hydration, supine comfort if severe positional headache occurs (or autologous blood patch), and safe transfer clearance prevent falls.',
    distractorAudit: {
      A: 'Fall Collapse: Blocked proprioception/motor fibers collapse legs immediately.',
      B: 'Correct Care: Monitors dermatomal block clearance, hydration, and urinary output.',
      C: 'Headache Trigger: Dehydration worsens CSF leak headaches.',
      D: 'Silent Overdistention: Spinal numbness masks severe bladder retention—bladder scan post-op!'
    },
    masteryRule: 'Spinal Anesthesia Watch: Track Sensory/Motor Return (Do Not Ambulate Until Clear), Bladder Scan Retention, Hydrate/Blood Patch for Severe Upright Headache.'
  },
  {
    id: 'ms-po-08',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client recovering in PACU after abdominal surgery exhibits <mark>snoring loud inspiratory sounds, chin sag, and SpO2 88%</mark> while deeply sedated from opioid/anesthetic carryover. What is the FIRST physical maneuver?',
    cues: 'PACU Obstructed Upper Airway | <mark>Tongue Drop Back Against Pharynx</mark>',
    options: [
      { key: 'A', text: 'Insert an endotracheal tube immediately without checking jaw lift.' },
      { key: 'B', text: '<mark>Perform a head-tilt chin-lift or jaw-thrust maneuver (if C-spine concern), insert oral/nasal airway if needed, and verify breath expansion</mark>.' },
      { key: 'C', text: 'Administer oral sips of ice chips to wake swallowing.' },
      { key: 'D', text: 'Turn the oxygen cannula down to 1 L/min.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Post-anesthetic sedation relaxes pharyngeal muscles causing <mark>posterior tongue obstruction (snoring)</mark>; a simple <mark>jaw-thrust / head-tilt chin-lift</mark> restores the upper airway instantaneously.',
    distractorAudit: {
      A: 'Premature Invasive Step: Basic manual airway opening solves tongue relaxation within seconds.',
      B: 'Correct Priority #1: Least-invasive immediate airway opening + O2 support.',
      C: 'Choking Hazard: Sedated clients will aspirate liquids.',
      D: 'Hypoxia Escalation: Increase/maintain O2 while opening airway.'
    },
    masteryRule: 'Post-Op Snoring + SpO2 Drop = Tongue Falling Back → Jaw-Thrust / Head-Tilt Chin-Lift + Lateral Recovery + Oral/Nasal Airway.'
  },
  {
    id: 'ms-po-09',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which preoperative allergy documented during admission intake requires <mark>switching surgical prep, anesthesia trays, and OR tubing supplies completely</mark>?',
    cues: 'Cross-Allergy Screening | <mark>Seafood Trap vs Latex/Bananas/Propofol Soy-Egg</mark>',
    options: [
      { key: 'A', text: 'Seasonal ragweed mild sneezing.' },
      { key: 'B', text: 'History of <mark>severe hives/anaphylaxis to avocados, kiwis, and rubber balloons</mark>.' },
      { key: 'C', text: 'Mild lactose bloating from milk.' },
      { key: 'D', text: 'Childhood rash to poison ivy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Tropical fruits (<mark>banana, avocado, kiwi, chestnut</mark>) share epitopes with <mark>natural rubber latex</mark>, demanding a strict latex-free OR suite and first-case scheduling before latex dust circulates.',
    distractorAudit: {
      A: 'Non-OR Allergen: Pollen poses minimal anesthesia product risk.',
      B: 'Correct Trigger: Mandates latex-free protocol cart and first morning OR case.',
      C: 'Intolerance Only: Lactose intolerance is not IgE anaphylaxis.',
      D: 'Contact Dermatitis: Unrelated to OR anesthesia/gloves.'
    },
    masteryRule: 'Pre-Op Latex Screen = Always Ask About Bananas, Kiwi, Avocados, Chestnuts & Balloons → Flag Latex-Free OR.'
  },
  {
    id: 'ms-po-10',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two hours after arriving on the medical-surgical floor from PACU, a client’s <mark>Jackson-Pratt (JP) surgical drain</mark> is filled halfway with fluid and no longer compressed flat. How must the nurse manage the bulb?',
    cues: 'Surgical Drain Care | <mark>Re-Establish Negative Pressure Suction</mark>',
    options: [
      { key: 'A', text: 'Leave the rounded bulb expanded so gravity drains slowly without pressure.' },
      { key: 'B', text: '<mark>Open the drainage spout with alcohol wipe, empty fluid into calibrated measuring cup, squeeze the bulb completely flat, and close the plug while compressed</mark>.' },
      { key: 'C', text: 'Disconnect the tubing from the bulb permanently so air escapes.' },
      { key: 'D', text: 'Flush 30 mL tap water back up into the abdominal cavity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A closed JP drain works ONLY via <mark>negative-pressure suction</mark> created by compressing the bulb completely flat before capping the plug; un-squeezed full bulbs allow fluid pooling (<mark>hematoma/seroma infection</mark>).',
    distractorAudit: {
      A: 'Loss of Suction: Uncompressed bulb fails to pull blood/serous exudate out.',
      B: 'Correct Technique: Empties cleanly, quantifies mL output accurately, and restores negative vacuum.',
      C: 'Infection Breach: Breaking closed drainage invites deep surgical peritonitis.',
      D: 'Fatal Contamination: NEVER flush a surgical closed-suction wound drain.'
    },
    masteryRule: 'JP / Hemovac Drains Must Always Stay Compressed Flat to Pull Vacuum; Chart Exact mL & Color Progression (Sanguineous → Serosanguineous → Serous).'
  },
  {
    id: 'ms-po-11',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which surgical team action constitutes the <mark>Universal Protocol "Time-Out"</mark> mandatory immediately before skin incision?',
    cues: 'OR Safety Mandate | <mark>Active Multi-Disciplinary Verification</mark>',
    options: [
      { key: 'A', text: 'Silent verification done solely by the circulating nurse while surgeon begins prepping.' },
      { key: 'B', text: '<mark>All team members stop tasks simultaneously to audibly confirm correct patient identity, exact surgical procedure, and surgeon-marked correct operative site</mark>.' },
      { key: 'C', text: 'Confirming site by reading the family’s handwritten sticky note on the chart.' },
      { key: 'D', text: 'Performing verification after opening the abdomen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Joint Commission Universal Protocol mandates an <mark>active all-team pause before incision</mark> verifying two identifiers, exact procedure, correct marked site (surgeon marks pre-op while patient is alert), and antibiotic timing.',
    distractorAudit: {
      A: 'Passive Violation: Entire OR team (surgeon, anesthesia, scrub, circulator) must actively agree.',
      B: 'Correct Mandate: Prevents wrong-site/wrong-person surgery.',
      C: 'Invalid Source: Only verified surgical consent and pre-op surgeon skin marking count.',
      D: 'Too Late: Never verify after cutting.'
    },
    masteryRule: 'Universal Time-Out = Active All-Team Pause Right Before Incision: Right Patient + Right Procedure + Marked Site.'
  },
  {
    id: 'ms-po-12',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'When is a client in PACU safely meeting <mark>Aldrete discharge criteria</mark> to transfer back to the general surgical inpatient floor?',
    cues: 'PACU Discharge Criteria | <mark>Airway • Stable Vitals • Alert/Baseline LOC • Dry Dressing</mark>',
    options: [
      { key: 'A', text: 'BP 86/48 mmHg, dressing soaked bright red, drowsy to loud shouting.' },
      { key: 'B', text: '<mark>Patent airway without adjuncts, SpO2 ≥ 94%, stable baseline vitals, easily arousable, surgical dressing dry/intact, pain controlled</mark>.' },
      { key: 'C', text: 'Core temperature 34.8°C with vigorous uncontrollable shivering.' },
      { key: 'D', text: 'Complete spinal paralysis still up to umbilicus T10.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Safe PACU discharge requires <mark>stable hemodynamics within 20% of baseline, independent respiratory patency/oxygenation, normothermia, controlled pain/nausea, and intact dry dressings</mark>.',
    distractorAudit: {
      A: 'Active Shock/Bleed: Unstable hypotension and bright soaked bandage forbid floor transfer.',
      B: 'Correct Criteria Met: Aldrete score 8–10 with stable surgical site.',
      C: 'Hypothermia Hazard: Shivering spikes myocardial O2 demand 400%—rewarm before transfer.',
      D: 'Block Still High: Spinal level must recede smoothly below lumbar block safety threshold.'
    },
    masteryRule: 'PACU Discharge Requirements = Stable Vitals, Independent Airway/O2, Alertness, Dry/Marked Dressing, Controlled Pain/Temp.'
  },
  {
    id: 'ms-po-13',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'On day 1 post-colectomy, a client’s initial surgical <mark>abdominal dressing has a dime-sized spot of bright serosanguineous blood</mark>. What is the nurse’s FIRST appropriate action?',
    cues: 'Post-Op Dressing Rule | <mark>Initial Incisional Blood Spot vs Soaked Saturation</mark>',
    options: [
      { key: 'A', text: 'Rip off the entire original surgical dressing immediately to inspect sutures.' },
      { key: 'B', text: '<mark>Outline the blood border with a pen including date/time (trace perimeter), reinforce if clean/ordered, and reassess drainage expansion frequently</mark>.' },
      { key: 'C', text: 'Call a surgical Code Blue for internal hemorrhage.' },
      { key: 'D', text: 'Ignore completely since post-op bandages always stain.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Surgeons generally ask nurses NOT to remove the first sterile OR dressing for 24–48h unless soaked/ordered; <mark>circling the stain perimeter with date/time</mark> tracks accurately whether bleeding has halted or is actively expanding.',
    distractorAudit: {
      A: 'SSI & Clot Hazard: Stripping the initial OR sterile dressing early breaks healing fibrin clots and risks surgical site infection.',
      B: 'Correct Standard: Trace border + timestamp; notify surgeon promptly if spot expands rapidly or vitals destabilize.',
      C: 'Overreaction: Dime-sized spot with stable vitals does not warrant Code Blue.',
      D: 'Unsafe Omission: Without a pen boundary line, later nurses cannot tell if bleeding grew.'
    },
    masteryRule: 'First Post-Op Dressing = Do NOT Remove Early (Reinforce + Outline Spot w/ Time); Call Surgeon Immediately if Rapid Expansion or Drop in BP.'
  },
  {
    id: 'ms-po-14',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'To prevent <mark>postoperative venous thromboembolism (DVT/PE)</mark> in a client undergoing abdominal oncology surgery, which combination reflects best multimodal prophylaxis?',
    cues: 'Post-Op VTE Bundle | <mark>Mechanical + Pharmacologic + Ambulation</mark>',
    options: [
      { key: 'A', text: 'Keep client completely supine in bed with pillows tucked under bent knees for 72 hours.' },
      { key: 'B', text: '<mark>Start early ambulation/ankle pumps, wear intermittent SCDs whenever in bed, and administer prescribed low-dose prophylactic heparin/enoxaparin</mark>.' },
      { key: 'C', text: 'Place tight elastic bandages crossing above the groin crease.' },
      { key: 'D', text: 'Restrict fluids post-op to prevent edema.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Early mobilization, ankle dorsiflexion pumps, mechanical SCD compression sleeves, hydration, and low-molecular-weight heparin prophylaxis neutralize <mark>Virchow’s triad</mark> (stasis, endothelial surgical trauma, hypercoagulability).',
    distractorAudit: {
      A: 'Popliteal Stasis Trap: Bending pillows directly under knees kinks popliteal veins and triggers DVTs!',
      B: 'Correct Multimodal Prevention: Addresses both venous flow and clotting risk.',
      C: 'Tourniquet Hazard: Creased tight bands impede venous outflow.',
      D: 'Hyperviscosity Risk: Dehydration concentrates clotting factors.'
    },
    masteryRule: 'NEVER Place Pillows Under Popliteal Knees (Stasis!); Combine Early Ambulation + Ankle Pumps + SCDs + Prophylactic LMWH.'
  },
  {
    id: 'ms-po-15',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'While monitoring a client’s <mark>Patient-Controlled Analgesia (PCA) morphine pump</mark> postoperatively, the nurse discovers the client’s devoted spouse pressing the green demand button repeatedly while the client snores softly. What must the nurse do FIRST?',
    cues: 'PCA Safety Violation | <mark>"PCA By Proxy" Overdose Trap</mark>',
    options: [
      { key: 'A', text: 'Praise the family member for keeping the client comfortable uninterrupted.' },
      { key: 'B', text: '<mark>Assess the client’s respiratory rate and sedation IMMEDIATELY, and educate spouse firmly that ONLY the client may ever press the PCA button</mark>.' },
      { key: 'C', text: 'Double the hourly basal rate so the spouse can rest.' },
      { key: 'D', text: 'Disconnect the PCA immediately without alternative pain control.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'PCA safety depends on sedation acting as a natural feedback brake (asleep clients stop pressing). Family pressing ("PCA by proxy") bypasses that safeguard and causes <mark>lethal opioid respiratory arrest</mark>.',
    distractorAudit: {
      A: 'Fatal Endorsement: Encourages respiratory overdose.',
      B: 'Correct Priority: Immediate RR/LOC safety check + zero-tolerance education against proxy dosing.',
      C: 'Overdose Escalation: Raising basal rate compounds fatal sedation.',
      D: 'Hasty Removal: Verify safety and correct behavior first while preserving proper pain therapy.'
    },
    masteryRule: 'PCA Rule #1: ONLY the Client Presses the Button (Zero "PCA by Proxy" Family Pressing!).'
  },
  {
    id: 'ms-po-16',
    domains: ['perioperative'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which surgical client is at highest risk for <mark>wound dehiscence</mark> around postoperative days 5 to 10?',
    cues: 'Impaired Wound Healing Risks | <mark>Infection • Diabetes • Steroids • Obesity • Malnutrition</mark>',
    options: [
      { key: 'A', text: 'Healthy 24-year-old athlete post-arthroscopic knee meniscus trim.' },
      { key: 'B', text: '68-year-old client with <mark>severe obesity, poorly controlled diabetes (A1c 10.4%), hypoalbuminemia 2.3 g/dL, chronic prednisone use, and persistent smoker’s cough</mark> post-laparotomy.' },
      { key: 'C', text: '35-year-old non-smoker eating high-protein meals after simple hernia repair.' },
      { key: 'D', text: '29-year-old undergoing minor lipoma excision under local lidocaine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Obesity (high tension), hyperglycemia (impaired leukocyte/angiogenesis), hypoalbuminemia (lack of collagen blocks), chronic steroids (suppress fibroblasts), and smoking cough (vasoconstriction + pressure spikes) create extreme dehiscence risk.',
    distractorAudit: {
      A: 'Minimal Risk: Healthy tissue and arthroscopic tiny portal.',
      B: 'Correct Risk Cluster: Multiple compounded tissue-healing barriers + mechanical coughing strain.',
      C: 'Optimal Healing: High protein and normoglycemia support rapid closure.',
      D: 'Superficial Low Risk: Local minor excision.'
    },
    masteryRule: 'Dehiscence Peak = Days 5–10 Post-Op; High Risks = Obesity, Diabetes, Malnutrition/Low Albumin, Steroids, Smoking, Persistent Coughing.'
  },
  {
    id: 'ms-po-17',
    domains: ['perioperative'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client scheduled for inpatient orthopedic surgery has just arrived at the pre-op holding bay. Which <mark>immediate pre-operative nursing tasks</mark> MUST be completed prior to giving IV pre-op midazolam sedation? (Select all that apply.)',
    cues: 'Pre-Op Sedation Hold Point | <mark>Safety Checks Before CNS Depressants</mark>',
    options: [
      { key: 'A', text: 'Verify <mark>signed, dated, witnessed surgical & anesthesia informed consent forms</mark> are in the medical chart.' },
      { key: 'B', text: 'Have the client empty their bladder, remove dentures/hearing aids/jewelry/nail polish per policy, and apply ID/allergy bands.' },
      { key: 'C', text: 'Confirm <mark>surgeon’s inked site marking</mark> matches the consent and the client’s verbal confirmation.' },
      { key: 'D', text: 'Ask the client to sign consent AFTER giving IV midazolam so they feel calmer reading the form.' },
      { key: 'E', text: 'Raise side rails and lock stretcher wheels immediately once pre-op sedation is given.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Consent MUST be completed BEFORE pre-op sedatives/opioids impair cognition; removing prosthetics prevents airway choking during intubation; raised rails protect medicated clients from falls.',
    distractorAudit: {
      A: 'Correct Legal Rule: Signed consent always precedes sedation.',
      B: 'Correct Prep: Prevents bladder trauma and denture intubation aspiration.',
      C: 'Correct Check: Stops wrong-limb surgery.',
      D: 'Void Consent: Any mind-altering sedation invalidates legal signature capacity.',
      E: 'Correct Fall Safeguard: Sedated clients must stay safely guarded on locked stretchers.'
    },
    masteryRule: 'Checklist Before Pre-Op Sedation = Valid Consent Signed + Void + Prosthetics Out + Site Marked + Labs Cleared → Then Raise Side Rails.'
  },
  {
    id: 'ms-po-18',
    domains: ['perioperative'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Following <mark>postoperative wound dehiscence without protruding organs</mark>, which nursing interventions are appropriate? (Select all that apply.)',
    cues: 'Partial/Full Wound Dehiscence Care | <mark>Protect Bed • Flex Knees • Notify Surgeon</mark>',
    options: [
      { key: 'A', text: 'Keep client in bed in low-Fowler position with <mark>knees flexed</mark> to take strain off abdominal fascia.' },
      { key: 'B', text: 'Cover separated wound edges gently with <mark>sterile saline-moistened dressings</mark>.' },
      { key: 'C', text: 'Keep client <mark>NPO</mark>, start/maintain patent IV access, monitor vitals for shock, and alert surgeon promptly.' },
      { key: 'D', text: 'Teach deep aggressive coughing bursts without an abdominal pillow.' },
      { key: 'E', text: 'Reassure the anxious client calmly while remaining at bedside.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Reducing mechanical tension (flexed knees), preventing tissue desiccation/infection (sterile NS gauze), NPO prep for potential surgical closure, and calm reassurance preserve safety.',
    distractorAudit: {
      A: 'Correct Position: Relaxes rectus abdominis tension.',
      B: 'Correct Dressing: Keeps exposed granulation/fascia sterile and moist.',
      C: 'Correct Prep: NPO and vitals prepare safely for OR exploration.',
      D: 'Evisceration Hazard: Unsplinted coughing pushes internal viscera straight out of the gap.',
      E: 'Correct Emotional Support: Reassurance prevents panic-driven hyperventilation/Valsalva straining.'
    },
    masteryRule: 'Dehiscence/Evisceration Bundle = Stay With Client + Low-Fowler Knees Bent + Sterile Saline Gauze + NPO + Call Surgeon.'
  },
  {
    id: 'ms-po-19',
    domains: ['perioperative'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which postoperative clinical cues signal evolving <mark>internal surgical hemorrhage / hypovolemic shock</mark> BEFORE late drop in blood pressure occurs? (Select all that apply.)',
    cues: 'Early Post-Op Hemorrhage Cues | <mark>Compensatory Tachycardia & Cold Skin</mark>',
    options: [
      { key: 'A', text: 'Resting <mark>heart rate climbing steadily from 78 to 118 bpm</mark> with narrowing pulse pressure.' },
      { key: 'B', text: '<mark>Cool, pale, clammy extremities and prolonged capillary refill > 3 seconds</mark>.' },
      { key: 'C', text: '<mark>New unexplained anxiety, thirst, and restlessness</mark>.' },
      { key: 'D', text: '<mark>Urine output dropping below 25 mL/hr</mark> despite clear catheter tubing.' },
      { key: 'E', text: 'Blood pressure remaining 118/74 mmHg reassuringly excludes all internal bleeding.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Catecholamine vasoconstriction holds SBP near normal until <mark>~30% blood volume loss</mark>! Thus tachycardia, cool clammy skin, oliguria < 30 mL/hr, narrowing pulse pressure, and restlessness precede severe hypotension.',
    distractorAudit: {
      A: 'Correct Early Cue: Heart rate compensates earliest.',
      B: 'Correct Early Cue: Peripheral vasoconstriction shunts blood to core organs.',
      C: 'Correct Early Cue: Early cerebral hypoperfusion anxiety.',
      D: 'Correct Early Cue: Kidneys reduce filtrate immediately as perfusion drops.',
      E: 'Fatal Pitfall: Normal initial BP masks active compensated hemorrhagic shock.'
    },
    masteryRule: 'Never Wait for SBP < 90 to Call Post-Op Hemorrhage! Earliest Cues = Rising HR + Restlessness + Cool Skin + Dropping UOP < 30 mL/hr.'
  },
  {
    id: 'ms-po-20',
    domains: ['perioperative'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client’s family asks about ways to recognize <mark>Malignant Hyperthermia genetic susceptibility</mark> prior to future family surgeries. Which teaching facts are accurate? (Select all that apply.)',
    cues: 'Malignant Hyperthermia Risk & Prevention | <mark>Genetic Trigger Avoidance</mark>',
    options: [
      { key: 'A', text: 'Inheritance follows an <mark>autosomal dominant pattern</mark>—first-degree biological relatives require screening before anesthesia.' },
      { key: 'B', text: 'Avoid all <mark>volatile inhalation gases (sevoflurane, isoflurane, desflurane) and depolarizing succinylcholine</mark>.' },
      { key: 'C', text: 'High temperature is the VERY FIRST warning cue, always appearing hours before CO2 rises.' },
      { key: 'D', text: 'Advise carrying a <mark>Medical Alert bracelet</mark> documenting Malignant Hyperthermia susceptibility.' },
      { key: 'E', text: 'Safe trigger-free anesthetics (such as propofol, regional nerve blocks, opioids) can still be used cleanly.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'MH is autosomal dominant; <mark>hypercarbia (ETCO2 jump), tachycardia, and masseter spasm occur EARLY</mark>—hyperthermia up to 105°F+ is actually a *late* sign! Trigger-free anesthesia and medical alert IDs keep surgery safe.',
    distractorAudit: {
      A: 'Correct Genetics: First-degree family members carry 50% genetic risk.',
      B: 'Correct Triggers: Volatile gases and succinylcholine must be strictly excluded.',
      C: 'Crucial Timing Trap: Rising ETCO2 and tachycardia occur FIRST; extreme fever spikes later after muscle injury begins.',
      D: 'Correct Safeguard: Emergency ID protects unconscious trauma victims.',
      E: 'Correct Safety: Total IV anesthesia (TIVA) / regional anesthesia are safe.'
    },
    masteryRule: 'Malignant Hyperthermia Timing Trap: Rising ETCO2 = Earliest Sign (High Fever = Late Sign!); Autosomal Dominant Family Warning + Medical Alert.'
  },

  // ==================== DOMAIN 12: respiratory (13 Single + 4 SATA = 17 new; +9 existing = 26 total) ====================
  {
    id: 'ms-rs-01',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe bullous emphysema (COPD)</mark> receiving <mark>6 L/min oxygen via simple mask</mark> becomes increasingly <mark>drowsy, difficult to arouse, RR dropping to 9/min, and PaCO2 rising to 76 mmHg</mark>. What is the PRIORITY nursing adjustment?',
    cues: 'COPD CO2 Narcosis | <mark>Over-Oxygenated → Hypoventilation Somnolence</mark>',
    options: [
      { key: 'A', text: 'Shut oxygen off completely onto room air immediately.' },
      { key: 'B', text: '<mark>Titrate oxygen smoothly down to Venturi 24%–28% or NC 1–2 L/min targeting SpO2 88%–92%</mark>, stimulate breathing, and prepare BiPAP/ABG.' },
      { key: 'C', text: 'Crank oxygen mask up to 15 L/min non-rebreather to blow out CO2.' },
      { key: 'D', text: 'Administer PRN lorazepam 1 mg IV for agitation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Excessive FiO2 worsens Haldane effect and V/Q mismatch in chronic hypercapnia, driving life-threatening <mark>CO2 narcosis</mark>. NEVER turn O2 completely off (rebound lethal hypoxia!); titrate gently to <mark>88%–92% SpO2</mark> and apply noninvasive ventilation (BiPAP).',
    distractorAudit: {
      A: 'Rebound Hypoxia Arrest: Abrupt 0% shut-off crashes arterial O2 fatally.',
      B: 'Correct Rescue: Controlled Venturi/low-flow titration targeting 88–92% + BiPAP clearance.',
      C: 'Worsens CO2 Retention: 15 L/min accelerates respiratory acidosis/coma.',
      D: 'Respiratory Arrest: Sedatives halt breathing further.'
    },
    masteryRule: 'COPD Target SpO2 = 88%–92% (Venturi Mask Gold Standard); Never Shut O2 Completely Off if Somnolent — Titrate Down & Start BiPAP!'
  },
  {
    id: 'ms-rs-02',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting the water-seal chest tube drainage unit of a client 12 hours post-right pneumothorax placement, the nurse notices <mark>continuous vigorous bubbling inside the middle water-seal chamber</mark> even during quiet expiration. What does this signify?',
    cues: 'Chest Tube Chamber Audit | <mark>Continuous Water-Seal Bubbling</mark>',
    options: [
      { key: 'A', text: 'Normal healthy suction pressure regulation; chart normal function.' },
      { key: 'B', text: '<mark>Air leak somewhere between the pleural space/insertion dressing, tubing connections, or cracked atrium</mark> — inspect/clamp briefly down tubing systematically per policy to locate leak.' },
      { key: 'C', text: 'Complete lung re-expansion ready for chest tube removal.' },
      { key: 'D', text: 'Blood clot blocking drainage inside the collection chamber.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Continuous bubbling belongs ONLY in the <mark>suction-control chamber</mark> (gentle); <mark>continuous bubbling in the water-seal chamber</mark> proves an abnormal <mark>air leak</mark> needing connection/dressing inspection (never clamp long-term due to tension pneumothorax!).',
    distractorAudit: {
      A: 'Chamber Confusion: Gentle bubbling is normal in SUCTION control, never water-seal.',
      B: 'Correct Interpretation: Check tight connectors and occlusive insertion tape from chest outward.',
      C: 'Opposite Finding: Re-expansion stops intermittent bubbling and stops tidaling.',
      D: 'Obstruction Effect: Clots stop tidaling entirely rather than causing continuous air bubbles.'
    },
    masteryRule: 'Chest Tube Water Seal: Tidaling (Oscillation w/ Breath) = NORMAL; Intermittent Bubbling in Pneumo = NORMAL; Continuous Bubbling = AIR LEAK!'
  },
  {
    id: 'ms-rs-03',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During turning in bed, a client’s chest tube accidentally <mark>pulls completely out of the chest wall insertion site</mark>, leaving an open sucking chest wound. What is the nurse’s IMMEDIATE first action?',
    cues: 'Chest Tube Dislodgement Emergency | <mark>Open Sucking Chest Wound</mark>',
    options: [
      { key: 'A', text: 'Push the unsterile chest tube tip right back into the rib space.' },
      { key: 'B', text: '<mark>Cover the opening immediately with a sterile petroleum/gauze dressing taped tightly on ONLY THREE SIDES</mark> (leaving one side vented) and stay with client.' },
      { key: 'C', text: 'Tape an airtight plastic sheet down firmly on ALL FOUR sides.' },
      { key: 'D', text: 'Leave the hole completely uncovered to equalize lung pressure.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>3-sided occlusive flutter-valve dressing</mark> seals air from rushing in during inspiration while allowing trapped pleural air to escape on exhalation, preventing fatal <mark>tension pneumothorax</mark>.',
    distractorAudit: {
      A: 'Empyema & Trauma Hazard: Never re-insert an unsterile dislodged tube.',
      B: 'Correct Rescue: Acts as a life-saving one-way valve while team preps chest re-insertion.',
      C: 'Tension Pneumothorax Trap: Taping 4 sides traps air inside pleural space, collapsing mediastinum and heart!',
      D: 'Open Pneumothorax Failure: Uncovered wound causes mediastinal flutter and lung collapse.'
    },
    masteryRule: 'Dislodged Chest Tube = 3-Sided Occlusive Dressing (Flutter Valve); Tubing Disconnects From Atrium = Submerge Tip 1–2 Inches in Sterile Water Bottle!'
  },
  {
    id: 'ms-rs-04',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Three days post-total knee replacement, a client abruptly complains of <mark>sharp knife-like pleuritic chest pain, extreme apprehension ("I feel like I’m going to die"), HR 134 bpm, RR 32/min, and SpO2 83%</mark>. Which action comes FIRST?',
    cues: 'Suspected Pulmonary Embolism (PE) | <mark>Post-Op Surgery + Sudden Pleuritic Dyspnea + Doom</mark>',
    options: [
      { key: 'A', text: 'Lay client completely flat supine and await afternoon V/Q scan.' },
      { key: 'B', text: '<mark>Elevate head of bed to High-Fowler’s (90°), apply high-flow oxygen immediately, assess vitals/D-dimer, and notify Rapid Response/MD for anticoagulation</mark>.' },
      { key: 'C', text: 'Administer PRN oral ibuprofen and warm compress to chest wall.' },
      { key: 'D', text: 'Ambulate client gently to improve deep venous return.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Abrupt hypoxia + tachycardia + pleuritic pain + impending doom after orthopedic surgery screams <mark>Pulmonary Embolism</mark>; immediate <mark>High-Fowler’s + high-flow O2</mark> stabilizes right-ventricular/alveolar oxygenation first before CT-PA and heparin.',
    distractorAudit: {
      A: 'Worsens Dyspnea: Flat supine impairs diaphragm mechanics and worsens hypoxia.',
      B: 'Correct Priority #1: Upright + O2 rescues ventilation immediately while initiating STAT CTA/heparin pathway.',
      C: 'Fatal Delay: Ignoring SpO2 83% risks imminent cardiopulmonary arrest.',
      D: 'Embolism Risk: Ambulating risks showering additional clot burden from leg veins.'
    },
    masteryRule: 'Post-Op/Immobile + Sudden Chest Pain + Dyspnea + Tachycardia + Doom = Pulmonary Embolism → HOB Up + High-Flow O2 First → CTA + Heparin.'
  },
  {
    id: 'ms-rs-05',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following diagnostic <mark>bronchoscopy with conscious sedation and topical lidocaine spray</mark>, the client returns to the unit hungry and requests apple juice. What must the nurse verify BEFORE offering ANY food or liquids?',
    cues: 'Post-Bronchoscopy Aspiration Guard | <mark>Topical Throat Anesthesia</mark>',
    options: [
      { key: 'A', text: 'Normal serum amylase level.' },
      { key: 'B', text: '<mark>Intact return of gag reflex, cough reflex, and clean swallowing clearance</mark> (keep strictly NPO until topical numbness wears off).' },
      { key: 'C', text: 'Presence of bilateral lower extremity pedal pulses.' },
      { key: 'D', text: 'Clear urine output > 30 mL/hr.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pharyngeal lidocaine paralyzes protective laryngeal reflexes for 2–4 hours; giving liquids prematurely causes silent <mark>aspiration pneumonia</mark>—verify return of <mark>gag/swallow reflexes</mark> with small cool water test only after sensory clearance.',
    distractorAudit: {
      A: 'Wrong Procedure: Amylase monitors post-ERCP pancreatitis, not bronchoscopy.',
      B: 'Correct Airway Safety: NPO until gag reflex fully returns.',
      C: 'Cardiac Cath Confusion: Pedal pulses track femoral arterial angiography.',
      D: 'Unrelated Parameter: Urine output does not check vocal cord protection.'
    },
    masteryRule: 'Post-Bronchoscopy / Post-EGD = Strict NPO Until Full Gag & Swallow Reflex Returns (Also Report Persistent Hemoptysis > Blood-Tinged Sputum!).'
  },
  {
    id: 'ms-rs-06',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>status asthmaticus</mark> arrives in the ED with audible wheezes, RR 34/min, speaking in two-word gasps, and SpO2 86%. Which medication order should the nurse administer <mark>FIRST</mark>?',
    cues: 'Status Asthmaticus Emergency | <mark>Two-Word Gasps + SpO2 86%</mark>',
    options: [
      { key: 'A', text: 'Oral montelukast 10 mg tablet.' },
      { key: 'B', text: '<mark>High-flow O2 + Nebulized Albuterol (with Ipratropium) SABA immediately, followed promptly by IV Methylprednisolone</mark>.' },
      { key: 'C', text: 'Salmeterol (long-acting beta-agonist) dry-powder inhaler monotherapy.' },
      { key: 'D', text: 'IV morphine sulfate 4 mg to calm hyperventilation anxiety.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Short-acting beta-2 agonist (Albuterol) + O2</mark> reverses acute smooth-muscle bronchospasm within minutes, while systemic IV corticosteroids curb late-phase airway edema over 4–6 hours.',
    distractorAudit: {
      A: 'Chronic Controller Trap: Leukotriene blockers never treat acute bronchospasm.',
      B: 'Correct Rescue Order: Fast bronchodilation + oxygenation first, systemic steroid next.',
      C: 'Black-Box Error: LABAs take too long for onset and carry asthma death warnings if used as acute rescue.',
      D: 'Fatal Respiratory Depression: Opioids depress hypoxic drive in impending fatigue.'
    },
    masteryRule: 'Acute Asthma Rescue = Oxygen + Albuterol (+ Ipratropium) FIRST → IV Methylprednisolone SECOND (NEVER Sedatives/Montelukast/Salmeterol Alone!).'
  },
  {
    id: 'ms-rs-07',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two hours after a bedside <mark>thoracentesis removing 1,200 mL of right pleural effusion</mark>, the client develops <mark>absent breath sounds on the right chest, tracheal deviation toward the left, JVD, and BP 80/46 mmHg</mark>. What emergency occurred?',
    cues: 'Post-Thoracentesis Complication | <mark>Absent Right Sounds + Tracheal Shift Left + JVD + Shock</mark>',
    options: [
      { key: 'A', text: 'Expected post-procedure soreness resolving spontaneously.' },
      { key: 'B', text: '<mark>Tension pneumothorax</mark> compressing mediastinal vena cava return → prepare STAT <mark>needle decompression / chest tube insertion</mark>.' },
      { key: 'C', text: 'Acute bronchitis.' },
      { key: 'D', text: 'Right ventricular hypertrophy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Visceral pleural puncture during thoracentesis lets pressurized air trap inside the right hemithorax, pushing the trachea away toward the unaffected left side and kinking vena cava venous return (<mark>obstructive shock</mark>).',
    distractorAudit: {
      A: 'Fatal Miss: Tracheal shift + BP 80/46 is immediate obstructive cardiac arrest threat.',
      B: 'Correct Diagnosis & Rescue: Tension pneumothorax requires immediate needle decompression (2nd ICS MCL / 4th–5th AAL) followed by chest tube.',
      C: 'Mismatch: Bronchitis produces normal tracheal midline and bilateral rhonchi.',
      D: 'Chronic Condition: Doesn’t produce sudden absent breath sounds or shifted trachea.'
    },
    masteryRule: 'Tension Pneumothorax = Absent Breath Sounds + Trachea Deviated AWAY + JVD + Hypotension → STAT Needle Decompression + Chest Tube (Limit Thoracentesis ≤ 1,000–1,500 mL/tap).'
  },
  {
    id: 'ms-rs-08',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client begins the 4-drug <mark>RIPE regimen (Rifampin, Isoniazid, Pyrazinamide, Ethambutol)</mark> for active pulmonary tuberculosis. Which outpatient statement requires <mark>immediate provider follow-up</mark> rather than reassurance?',
    cues: 'TB RIPE Toxicity Audit | <mark>Harmless Orange Tears vs Toxic Visual/Liver Cues</mark>',
    options: [
      { key: 'A', text: '"My morning urine and contact lenses turned bright reddish-orange."' },
      { key: 'B', text: '"I have developed <mark>yellow eyes/skin (jaundice), persistent nausea, dark tea urine, and difficulty reading red-green traffic lights</mark>."' },
      { key: 'C', text: '"I take supplemental Vitamin B6 (pyridoxine) daily alongside isoniazid."' },
      { key: 'D', text: '"I use backup barrier condoms because rifampin lowers my birth control pill effectiveness."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Red-orange body fluids from <mark>Rifampin</mark> are harmless expected effects; however, <mark>jaundice/RUQ pain (hepatotoxicity from Isoniazid/Rifampin/Pyrazinamide)</mark> and <mark>red-green optic neuritis blindness (Ethambutol)</mark> require urgent drug cessation.',
    distractorAudit: {
      A: 'Expected Rifampin Effect: Warn clients cleanly that orange tears stain soft contacts permanently.',
      B: 'Correct Toxicity Caught: Drug-induced hepatitis and Ethambutol optic neuritis demand immediate hold.',
      C: 'Correct Prophylaxis: B6 prevents Isoniazid peripheral neuropathy.',
      D: 'Correct Teaching: Rifampin potently induces CYP450, neutralizing oral contraceptives and warfarin.'
    },
    masteryRule: 'RIPE Toxicity Alerts: Rifampin (Red-Orange Harmless + CYP450 Clears OCPs); Isoniazid (Liver + Peripheral Neuropathy → Give B6); Pyrazinamide (Liver + Gout); Ethambutol (EYE Red-Green Optic Neuritis!).'
  },
  {
    id: 'ms-rs-09',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized client on a general pulmonary floor represents <mark>bacterial community-acquired pneumonia stabilization priority</mark> prior to starting ordered <mark>IV levofloxacin</mark>?',
    cues: 'Pneumonia Bundle Sequence | <mark>Cultures BEFORE First Antibiotic</mark>',
    options: [
      { key: 'A', text: 'Infuse IV levofloxacin right away, then collect sputum and blood cultures tomorrow morning.' },
      { key: 'B', text: '<mark>Draw two sets of blood cultures and collect deep sputum specimen BEFORE infusing the first dose of IV levofloxacin</mark> (while ensuring rapid < 1 hr administration).' },
      { key: 'C', text: 'Keep client completely bedbound with fluid intake limited to 800 mL/day.' },
      { key: 'D', text: 'Give antitussive codeine syrup continuously to suppress all productive coughing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Starting antibiotics prior to specimen collection sterilizes cultures falsely without changing mortality, so sepsis guidelines mandate <mark>cultures immediately BEFORE the first antibiotic dose</mark> (plus pushing 2.5–3 L hydration to thin sputum).',
    distractorAudit: {
      A: 'Diagnostic Failure: Prior antibiotic suppresses culture growth, masking resistant MRSA/Pseudomonas.',
      B: 'Correct Sequence: Rapid cultures pre-antibiotic preserve targeted sensitivity.',
      C: 'Thickens Plugs: Dehydration worsens lobar consolidation.',
      D: 'Retains Infected Mucus: Suppressing productive cough traps bacterial exudate inside lungs.'
    },
    masteryRule: 'Pneumonia/Sepsis Mandate: Collect Blood & Sputum Cultures BEFORE Infusing First Antibiotic Dose!'
  },
  {
    id: 'ms-rs-10',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'After a <mark>client with active pulmonary TB</mark> completes 3 weeks of compliant RIPE outpatient medications, what exact evidence clears the client to end airborne home/hospital quarantine safely?',
    cues: 'TB Contagion Clearance | <mark>Three Negative Sputum AFB Smears</mark>',
    options: [
      { key: 'A', text: 'A negative chest radiograph showing zero scarring.' },
      { key: 'B', text: 'A negative tuberculin PPD Mantoux skin induration test.' },
      { key: 'C', text: '<mark>Three consecutive negative morning sputum AFB smears (collected 8–24 hours apart) plus symptomatic clinical improvement</mark>.' },
      { key: 'D', text: 'Absence of fever for 24 hours.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Both PPD skin tests and QuantiFERON stay positive lifelong post-exposure and chest scars persist; ONLY <mark>three consecutive negative acid-fast bacilli (AFB) sputum smears</mark> prove non-infectious sputum.',
    distractorAudit: {
      A: 'False Expectation: Fibrotic lung calcifications stay visible long after cure.',
      B: 'Immune Memory Trap: PPD stays permanently positive after active infection.',
      C: 'Correct Clearance Standard: Three negative AFB smears confirm clearance.',
      D: 'Incomplete Clearance: Symptom improvement occurs weeks before mycobacterial kill finishes (full 6–9 mo regimen still required!).'
    },
    masteryRule: 'TB Non-Infectious Milestone = 3 Consecutive Negative AFB Sputum Smears (Treatment Runs 6–9 Months Full Regimen!).'
  },
  {
    id: 'ms-rs-11',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which arterial blood gas (ABG) pattern characterizes the <mark>earliest phase of acute asthmatic bronchospasm</mark> BEFORE respiratory muscle exhaustion causes hypercapnia?',
    cues: 'Asthma Escalation Red Flag | <mark>Early Alkalosis → Normalizing PaCO2 Danger!</mark>',
    options: [
      { key: 'A', text: 'Early mild <mark>respiratory alkalosis (PaCO2 29 mmHg, pH 7.49)</mark> from tachypnea; if PaCO2 subsequently rises to <mark>42–55 mmHg while distress worsens</mark>, muscles are fatiguing toward arrest.' },
      { key: 'B', text: 'Metabolic alkalosis with PaCO2 68 mmHg from onset.' },
      { key: 'C', text: 'A "normal" PaCO2 of 43 mmHg during extreme RR 36 asthma attack proves the attack has resolved.' },
      { key: 'D', text: 'Serum potassium always climbs to 6.5 mEq/L after heavy nebulized albuterol.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'In severe acute asthma, early hyperventilation blows off CO2 (<mark>low PaCO2 < 35</mark>); when a gasping exhausted asthmatic shifts from low PaCO2 into <mark>"normal" (40–45) or high PaCO2</mark>, impending respiratory arrest requires emergent intubation!',
    distractorAudit: {
      A: 'Correct Physiology: Normalizing/rising PaCO2 in exhausted asthma signals impending ventilatory failure.',
      B: 'Wrong Track: Asthma attacks drive respiratory (PaCO2), not primary HCO3 changes.',
      C: 'Deadly Exam Trap: A "normal" PaCO2 during RR 36 means diaphragm fatigue can no longer ventilate—intubate readiness!',
      D: 'Opposite Beta-2 Effect: Albuterol shifts K+ INTO cells, lowering serum K+.'
    },
    masteryRule: 'Severe Asthma Attack Warning Trap: Normal or Rising PaCO2 Despite Intense Tachypnea = Impending Respiratory Arrest!'
  },
  {
    id: 'ms-rs-12',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Preparing a client with suspected pleural effusion for a bedside <mark>thoracentesis</mark>, which body position widens posterior intercostal spaces safely?',
    cues: 'Thoracentesis Positioning | <mark>Leaning Forward Over Bedside Table</mark>',
    options: [
      { key: 'A', text: 'Flat prone with arms straight along sides.' },
      { key: 'B', text: '<mark>Sitting upright on side of bed leaning comfortably forward over a padded overbed cardiac table</mark> (or unaffected side-lying if unable to sit).' },
      { key: 'C', text: 'Trendelenburg head-down 30°.' },
      { key: 'D', text: 'Supine high-extension with shoulders arched back.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Leaning upright over a bedside table pulls scapulae laterally and separates posterior ribs cleanly while gravity pools pleural effusion basally; instruct client NOT to cough or move during needle entry.',
    distractorAudit: {
      A: 'Blocks Approach & Breathing: Prone impairs respiratory excursion and rib spacing.',
      B: 'Correct Position: Optimal anatomical intercostal exposure.',
      C: 'Effusion Shift: Fluid slides upward toward apex dangerously.',
      D: 'Compresses Posterior Ribs: Narrow posterior spaces increase pneumothorax/vascular tear.'
    },
    masteryRule: 'Thoracentesis Position = Upright Leaning Forward Over Padded Table (Don’t Cough/Move; Post-Procedure X-Ray + Check Trachea Midline!).'
  },
  {
    id: 'ms-rs-13',
    domains: ['respiratory'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client with cystic fibrosis takes <mark>pancreatic enzyme replacement capsules (pancrelipase / Creon)</mark>. Which mealtime observation confirms correct therapeutic administration?',
    cues: 'Cystic Fibrosis GI Management | <mark>Pancrelipase Timing & Diet</mark>',
    options: [
      { key: 'A', text: 'Taking capsules strictly 2 hours after eating only when fatty stools occur.' },
      { key: 'B', text: '<mark>Swallowing pancrelipase immediately BEFORE or WITH every meal and high-protein/high-calorie snack</mark> (never chewed or mixed into hot alkaline foods) resulting in decreased steatorrhea.' },
      { key: 'C', text: 'Chewing enzyme pellets thoroughly before swallowing with warm milk.' },
      { key: 'D', text: 'Switching to a strict very-low-fat, low-calorie 1,200 kcal diet.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Exogenous pancreatic lipase/amylase/protease must mix directly with food in the duodenum; swallow right before/with EVERY meal/snack (sprinkle uncrushed granules onto acidic applesauce if pediatric) while delivering high-calorie, high-protein, high-fat nutrition + ADEK fat-soluble vitamins.',
    distractorAudit: {
      A: 'Malabsorption Error: Delayed dosing after meals misses digestive chyme completely.',
      B: 'Correct Practice: Paired directly with high-calorie food reduces bulky foul floating stools.',
      C: 'Oral Ulceration & Inactivation: Chewing active digestive enzymes ulcerates mouth mucosa and gastric acid destroys unwrapped enzymes.',
      D: 'Growth Failure Trap: CF requires ~120–150% extra calories and full healthy fats covered by enzymes.'
    },
    masteryRule: 'CF Pancrelipase = Take WITH Every Meal/Snack (NEVER Chew/Crush!), High-Calorie/Protein/Fat Diet + Fat-Soluble Vitamins A, D, E, K.'
  },
  {
    id: 'ms-rs-14',
    domains: ['respiratory'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When caring for a client connected to a <mark>wet-suction or dry-suction chest tube drainage system</mark>, which nursing actions keep the system safe and functional? (Select all that apply.)',
    cues: 'Chest Tube Maintenance Rules | <mark>Height • Tubing Coils • Clamping Bans</mark>',
    options: [
      { key: 'A', text: 'Keep the entire drainage collection chamber strictly <mark>below chest level</mark> at all times (never lift above chest).' },
      { key: 'B', text: 'Coil extra chest tubing neatly flat on the mattress avoiding dependent gravity loops filled with blood/fluid.' },
      { key: 'C', text: 'Routinely strip and milk the tubing aggressively toward the chamber every 2 hours.' },
      { key: 'D', text: 'Keep two rubber-tipped hemostat clamps and sterile Vaseline/occlusive gauze visibly taped at the bedside.' },
      { key: 'E', text: 'Monitor for expected <mark>tidaling (water rising on inhalation, falling on exhalation)</mark> in non-suction or temporarily paused suction checks.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Preventing backward fluid reflux (<mark>below chest level</mark>), avoiding dependent traps, and verifying tidaling protect pleural negative pressure; <mark>aggressive stripping/milking creates lethal -400 cmH2O vacuum pressures tearing lung parenchyma</mark>!',
    distractorAudit: {
      A: 'Correct Rule: Lifting chamber floods pleural cavity back via gravity.',
      B: 'Correct Rule: Dependent fluid loops block pleural air/blood exit.',
      C: 'Harmful Obsolete Myth: Aggressive tubing stripping ruptures visceral lung capillaries (squeeze gently only if active clot policy specifies).',
      D: 'Correct Emergency Readiness: Clamps ONLY used momentarily for leak troubleshooting or atrium swap per order.',
      E: 'Correct Physiology: Tidaling proves patent communication with pleural intrapleural swings.'
    },
    masteryRule: 'Chest Tube: Keep Below Chest, Avoid Dependent Loops, NEVER Strip Aggressively, NEVER Clamp Routinely During Transport!'
  },
  {
    id: 'ms-rs-15',
    domains: ['respiratory'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized clients exhibit strong risk factors for <mark>Acute Pulmonary Embolism (PE)</mark> requiring vigilant respiratory surveillance? (Select all that apply.)',
    cues: 'PE Risk Factors (Virchow Triad) | <mark>Stasis • Hypercoagulability • Trauma</mark>',
    options: [
      { key: 'A', text: 'Client 4 days post-total hip arthroplasty refusing prophylactic anticoagulation.' },
      { key: 'B', text: 'Client with metastatic adenocarcinoma and long-term central venous catheter.' },
      { key: 'C', text: 'Young female smoker taking <mark>combined oral estrogen-progestin contraceptives</mark> after a 14-hour flight.' },
      { key: 'D', text: 'Client with chronic untreated <mark>atrial fibrillation</mark> or recent fractured pelvis.' },
      { key: 'E', text: 'Healthy 26-year-old athlete 12 hours post-wisdom tooth extraction walking steadily.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Major orthopedic joint surgery, malignancy hypercoagulability, smoking + estrogen + prolonged immobility, and pelvic/venous trauma directly trigger DVT/PE embolization.',
    distractorAudit: {
      A: 'High Risk: Hip/knee arthroplasty holds highest surgical DVT/PE rate.',
      B: 'High Risk: Cancer releases tissue factor hypercoagulability.',
      C: 'High Risk: Estrogen + nicotine + flight venous stasis = classic PE triad.',
      D: 'High Risk: Pelvic trauma and stagnant atrial blood pool thromboemboli.',
      E: 'Low Risk: Ambulatory minor oral procedure.'
    },
    masteryRule: 'Top PE Triggers: Major Ortho Surgery, Cancer, Smoking + Estrogen + Prolonged Travel, Obesity/Trauma/A-Fib.'
  },
  {
    id: 'ms-rs-16',
    domains: ['respiratory'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client with severe <mark>chronic obstructive pulmonary disease (COPD)</mark> is experiencing unintended 12-lb weight loss and severe mealtime dyspnea. Which nutritional interventions improve caloric intake without worsening respiratory acidosis? (Select all that apply.)',
    cues: 'COPD Nutrition Counseling | <mark>Small Dense Meals • High Protein/Healthy Fat</mark>',
    options: [
      { key: 'A', text: 'Serve <mark>5–6 small nutrient-dense meals daily</mark> instead of three heavy stomach-distending plates.' },
      { key: 'B', text: 'Rest 30 minutes before eating and use ordered <mark>nasal cannula O2 during meals</mark> + bronchodilator 30 min prior.' },
      { key: 'C', text: 'Emphasize <mark>high-protein, moderate healthy-fat foods</mark> while avoiding excessive simple carbohydrates (which generate more CO2 when metabolized).' },
      { key: 'D', text: 'Drink two tall cold glasses of carbonated water immediately with each bite of food.' },
      { key: 'E', text: 'Choose soft, easy-to-chew high-calorie foods avoiding gas-forming broccoli/cabbage bloat.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Gastric fullness pushes up on a flattened COPD diaphragm; small non-gas-forming high-protein meals with O2/rest support breathing, while avoiding high-sugar simple carbs reduces CO2 respiratory quotient burden.',
    distractorAudit: {
      A: 'Correct Strategy: Prevents upward diaphragm splinting.',
      B: 'Correct Strategy: Digestion increases O2 demand—keep O2 on while eating!',
      C: 'Correct Physiology: Carbohydrate oxidation produces highest CO2/O2 ratio.',
      D: 'Bloat/Fullness Error: Drink liquids primarily BETWEEN meals so fluid doesn’t fill stomach early; avoid carbonated fizz.',
      E: 'Correct Strategy: Preserves chewing energy and prevents diaphragm-pushing bloat.'
    },
    masteryRule: 'COPD Eating Plan = Small Dense Meals + Keep O2 On + Rest Before Eating + Drink Liquids Between Meals + Limit Excess Carbs/Gas.'
  },
  {
    id: 'ms-rs-17',
    domains: ['respiratory'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which findings confirm appropriate outpatient asthma control using a <mark>Peak Expiratory Flow Rate (PEFR) Asthma Action Plan</mark>? (Select all that apply.)',
    cues: 'Peak Flow Action Zones | <mark>Green ≥ 80% • Yellow 50–79% • Red < 50%</mark>',
    options: [
      { key: 'A', text: 'Green Zone (<mark>80%–100% of personal best</mark>): Continue daily maintenance controller inhalers normally.' },
      { key: 'B', text: 'Yellow Zone (<mark>50%–79% of personal best</mark>): Caution — initiate short-acting rescue inhaler and recheck/call provider per plan.' },
      { key: 'C', text: 'Red Zone (<mark>< 50% of personal best</mark>): Medical Alert — take immediate SABA rescue puffs and seek emergency ED care/911 STAT.' },
      { key: 'D', text: 'Measurement is performed by inhaling slowly in and recording only the lowest of 3 consecutive blows.' },
      { key: 'E', text: 'Reset personal best reference value every 12 months (or during growth in children) while symptom-free.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'PEFR stands upright, takes deep breath, blows OUT as hard/fast as possible x3, and records the <mark>HIGHEST (not lowest!) value</mark> matched against Green (≥80%), Yellow (50–79%), and Red (<50%) emergency tiers.',
    distractorAudit: {
      A: 'Correct Zone: Good control.',
      B: 'Correct Zone: Narrowing airways need rescue bronchodilation.',
      C: 'Correct Zone: Severe acute obstruction emergency.',
      D: 'Technique Error: Blow OUT maximally fast x3 and chart the HIGHEST number!',
      E: 'Correct Baseline: Personal best beats generic population charts.'
    },
    masteryRule: 'Peak Flow Meter = Stand + Blow Out Hard/Fast ×3 → Record HIGHEST; Red Zone < 50% = SABA + Call 911/ED Now.'
  },

  // ==================== DOMAIN 13: cardiovascular (13 Single + 4 SATA = 17 new; +9 existing = 26 total) ====================
  {
    id: 'ms-cv-01',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with acute chest pain 9/10 arrives in the emergency bay with <mark>BP 108/68 mmHg, HR 96 bpm, SpO2 94%</mark>. The client mentions taking <mark>sildenafil (Viagra) 100 mg 6 hours ago</mark>. Which standard ACS order MUST the nurse immediately HOLD and notify the provider?',
    cues: 'ACS Pharmacology Trap | <mark>Chest Pain + Sildenafil Within 24h</mark>',
    options: [
      { key: 'A', text: 'Chewable aspirin 325 mg PO' },
      { key: 'B', text: '<mark>Sublingual or IV Nitroglycerin</mark>' },
      { key: 'C', text: 'Supplemental oxygen therapy if SpO2 drops < 90%' },
      { key: 'D', text: '12-lead ECG within 10 minutes' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Combining nitric-oxide donor <mark>nitrates (nitroglycerin)</mark> with PDE-5 inhibitors (<mark>sildenafil/tadalafil within 24–48 hours</mark>) triggers profound synergistic arterial vasodilation and <mark>fatal refractory circulatory shock</mark>.',
    distractorAudit: {
      A: 'Safe Priority: Aspirin antiplatelet inhibits thrombus growth safely.',
      B: 'Correct Fatal Hold: Nitrates + sildenafil within 24–48h = absolute contraindication!',
      C: 'Safe Action: Oxygen stays indicated for hypoxia (< 90–94%).',
      D: 'Immediate Standard: 12-lead ECG identifies STEMI within 10 minutes.'
    },
    masteryRule: 'CRITICAL NITRO RULE: Ask Male & Female Clients (Pulmonary HTN!) About PDE-5 Inhibitors (Sildenafil/Tadalafil Last 24–48h) BEFORE Every Dose of Nitroglycerin!'
  },
  {
    id: 'ms-cv-02',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which symptom cluster confirms predominantly <mark>LEFT-sided heart failure (pulmonary congestion)</mark> rather than isolated right-sided failure?',
    cues: 'Heart Failure Sides | <mark>Left = Lungs vs Right = Rest of Body</mark>',
    options: [
      { key: 'A', text: '3+ pitting sacral edema, hepatomegaly, ascites, and weight gain without cough.' },
      { key: 'B', text: '<mark>Dyspnea on exertion, orthopnea (3-pillow upright sleeping), paroxysmal nocturnal dyspnea, bibasilar crackles, S3 gallop, and pink frothy sputum</mark>.' },
      { key: 'C', text: 'Isolated jugular venous distention (JVD) with clear lung fields bilaterally.' },
      { key: 'D', text: 'Facial plethora and bounding lower extremity varicosities.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Weak left ventricular pumping backs pressure straight backward into pulmonary veins (<mark>L = Lungs</mark>), causing orthopnea, crackles, hypoxemia, and pink frothy pulmonary edema.',
    distractorAudit: {
      A: 'Right-Sided Failure: Dependent leg edema, liver engorgement, and ascites reflect systemic venous backup (Right = Rest of Body).',
      B: 'Correct Left-Sided Cluster: Pulmonary venous hydrostatic flooding.',
      C: 'Right-Sided Cue: JVD with clear lungs points to right ventricular failure or cor pulmonale.',
      D: 'Non-Specific Vascular: Lacks pulmonary interstitial edema.'
    },
    masteryRule: 'Heart Failure Mnemonic: LEFT = LUNGS (Crackles, Orthopnea, Frothy Sputum, S3); RIGHT = REST OF BODY (JVD, Edema, Ascites, Hepatomegaly).'
  },
  {
    id: 'ms-cv-03',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>hypertensive emergency (BP 228/134 mmHg, severe headache, blurred vision)</mark> starts a continuous <mark>IV sodium nitroprusside (Nipride) or nicardipine drip</mark>. What is the safe systolic blood pressure lowering ceiling during the FIRST hour?',
    cues: 'Hypertensive Crisis Safety | <mark>Prevent Watershed Cerebral Stroke</mark>',
    options: [
      { key: 'A', text: 'Plunge BP all the way down to 110/70 mmHg within 15 minutes.' },
      { key: 'B', text: '<mark>Reduce Mean Arterial Pressure (MAP) gradually by NO MORE than 20%–25% during the first 1–2 hours</mark> via arterial line/frequent monitoring.' },
      { key: 'C', text: 'Keep the clear nitroprusside IV bag exposed directly to bright sunny window light.' },
      { key: 'D', text: 'Give oral sublingual nifedipine bites repeatedly every 5 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Chronically hypertensive brains shift cerebral autoregulation upward; plunging BP precipitously > 25% starves cerebral perfusion and triggers <mark>watershed ischemic stroke</mark> and renal shutdown.',
    distractorAudit: {
      A: 'Watershed Stroke Hazard: Dropping 228 → 110 instantly crashes brain/kidney perfusion.',
      B: 'Correct Guideline: Cautious ≤ 25% initial reduction stabilizes end organs safely.',
      C: 'Photodegradation Toxin: Nitroprusside MUST be wrapped in opaque foil/amber shield to prevent cyanide toxicity.',
      D: 'Uncontrolled Drop Hazard: Rapid sublingual nifedipine causes unpredictable fatal ischemic strokes.'
    },
    masteryRule: 'Hypertensive Crisis Rule: Drop MAP ≤ 20–25% First 1–2 Hrs (NEVER Fast to Normal!) + Wrap Nitroprusside From Light + Watch Cyanide/Thiocyanate.'
  },
  {
    id: 'ms-cv-04',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching self-care to a client with chronic <mark>lower-extremity peripheral arterial disease (PAD)</mark> experiencing pain after walking 1 block (intermittent claudication), which limb-positioning habit promotes distal arterial perfusion?',
    cues: 'PAD vs PVD Positioning | <mark>Gravity Helps Arterial Inflow</mark>',
    options: [
      { key: 'A', text: 'Elevate legs high above heart level on three pillows while resting.' },
      { key: 'B', text: '<mark>Keep legs in a neutral or slightly dependent (dangling) position</mark>, apply gradual walk-rest-walk training, and avoid crossing legs or tight constricting socks.' },
      { key: 'C', text: 'Use a hot water bottle directly on numb cool toes to vasodilate arteries.' },
      { key: 'D', text: 'Wear tight thigh-high elastic support compression stockings constantly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In <mark>PAD (arterial inflow blockage)</mark>, gravity assists oxygenated blood downward toward feet (<mark>dangle/dependent</mark>), whereas elevation worsens ischemic rest pain; keep limbs warm via ambient socks/blankets—never direct heating pads on insensate skin!',
    distractorAudit: {
      A: 'Ischemic Pain Trap: Elevation drains gravity inflow from narrow arteries, aggravating rest pain (elevation is for VENOUS PVD!).',
      B: 'Correct PAD Care: Dependent gravity flow + collateral-building graded walking + zero tobacco/nicotine.',
      C: 'Thermal Burn Hazard: Neuropathic/ischemic feet burn silently without feeling pain.',
      D: 'Contraindicated Compression: Tight compression chokes marginal arterial perfusion.'
    },
    masteryRule: 'PAD (Artery) = Dangle Legs Down + Walk-Rest-Walk + Quit Smoking; PVD (Vein) = Elevate Legs Above Heart + Compression Hose!'
  },
  {
    id: 'ms-cv-05',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During assessment of an older hypertensive smoker admitted for chest checkup, the nurse discovers a <mark>pulsatile abdominal midline mass above the umbilicus with an audible systolic bruit</mark>. What MUST the nurse avoid doing?',
    cues: 'Abdominal Aortic Aneurysm (AAA) | <mark>Pulsatile Midline Mass + Bruit</mark>',
    options: [
      { key: 'A', text: 'Measure heart rate, bilateral femoral/pedal pulses, and blood pressure gently.' },
      { key: 'B', text: '<mark>Perform deep or repeated abdominal palpation over the pulsating mass</mark> (strictly prohibit palpation and notify surgeon immediately if tearing flank/back pain appears).' },
      { key: 'C', text: 'Establish two large-bore IV lines if ruptured AAA signs emerge.' },
      { key: 'D', text: 'Report sudden severe ripping lumbar back pain with falling BP STAT.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Deeply palpating an <mark>abdominal aortic aneurysm (AAA)</mark> increases wall tension and can <mark>rupture the fragile aorta instantaneously</mark> into fatal retroperitoneal hemorrhage.',
    distractorAudit: {
      A: 'Safe Check: Distal pulse checks verify graft/iliac perfusion gently.',
      B: 'Correct Prohibition: Put "DO NOT PALPATE ABDOMEN" warning clearly and avoid straining/hypertension.',
      C: 'Appropriate Prep: Preps safely for surgical vascular repair.',
      D: 'Correct Emergency Escalation: Tearing back/flank pain + hypotension + Grey Turner bruising = rupturing AAA.'
    },
    masteryRule: 'Suspected Abdominal Aortic Aneurysm = Pulsatile Midline Mass + Bruit → NEVER Palpate Deeply; Sudden Tearing Back/Flank Pain + Shock = Rupture STAT!'
  },
  {
    id: 'ms-cv-06',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client experiencing recurrent angina takes <mark>sublingual nitroglycerin 0.4 mg tablets</mark>. At 1400, crushing chest pain starts while resting. The client places tablet #1 under tongue; 5 minutes later, pain remains 6/10. What is the exact safe patient teaching instruction?',
    cues: 'Sublingual Nitro Protocol | <mark>Sit Down + Call 911 Timing</mark>',
    options: [
      { key: 'A', text: 'Swallow all three tablets simultaneously with warm water.' },
      { key: 'B', text: '<mark>Sit/lie down first, call 911/EMS IMMEDIATELY if pain persists or worsens after 1 tablet at 5 minutes (taking up to 2 more tablets q5m × 3 total max while waiting on EMS)</mark>.' },
      { key: 'C', text: 'Wait 45 minutes through five tablets before calling emergency services.' },
      { key: 'D', text: 'Transfer tablets into a clear weekly plastic pill organizer on the bathroom window.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Updated AHA guidelines direct calling <mark>911 immediately if chest pain is NOT completely relieved 5 minutes after the FIRST sublingual nitroglycerin</mark> (you may repeat a 2nd and 3rd tablet q5min while EMS responds, sitting down to avoid syncope).',
    distractorAudit: {
      A: 'First-Pass Destruction & Syncope: Swallowing destroys bioavailability via liver; 3 at once crashes BP fatally.',
      B: 'Correct AHA Guideline: Call 911 at 5 min after Dose #1, max 3 doses in 15 min, sit first.',
      C: 'Myocardial Death Delay: "Time is muscle"—45 min delay kills myocardium.',
      D: 'Potency Loss: Keep nitroglycerin strictly inside its original dark glass tight-capped bottle (replace every 6 months/or when non-tingling if old).'
    },
    masteryRule: 'Sublingual Nitro = Sit First → Dose #1 → Wait 5 Min → If Unrelieved Call 911 STAT (Max 3 Doses 5 Min Apart) + Dark Glass Bottle!'
  },
  {
    id: 'ms-cv-07',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Three hours following <mark>right femoral artery coronary percutaneous coronary intervention (PCI/stent)</mark>, the client develops <mark>sudden severe lower flank/back pain, BP dropping from 124/78 to 82/48 mmHg, HR rising to 128 bpm, yet the right groin dressing appears clean and dry</mark>. What complication must the nurse suspect?',
    cues: 'Post-Cardiac Cath Hidden Crisis | <mark>Flank Pain + Shock + Clean Groin Site</mark>',
    options: [
      { key: 'A', text: 'Benign mild muscle stiffness from lying flat 3 hours.' },
      { key: 'B', text: '<mark>Retroperitoneal hemorrhage</mark> bleeding silently upward behind the puncture artery → apply manual pressure above puncture, lay flat, infuse rapid IV fluids, and call interventional team STAT.' },
      { key: 'C', text: 'Normal vagal reaction to contrast dye clearance.' },
      { key: 'D', text: 'Expected improvement in myocardial preload.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A high femoral arterial stick can bleed silently posteriorly into the vast <mark>retroperitoneal cavity</mark>, producing severe <mark>flank/back pain, falling Hgb, and hemorrhagic shock</mark> while the superficial groin skin stays deceptively dry.',
    distractorAudit: {
      A: 'Lethal Delay: Back ache + BP 82/48 + HR 128 post-femoral cath is shock until proven otherwise.',
      B: 'Correct Escalation: Life-threatening retroperitoneal bleed post-PCI.',
      C: 'Vagal Mismatch: Vagal reaction drops HR AND BP right at sheath pull; HR 128 tachycardia proves hemorrhage.',
      D: 'Opposite Shock Physiology: Falling BP + rising HR signals failing intravascular volume.'
    },
    masteryRule: 'Post-Femoral Cath + Back/Flank Pain + Tachycardia + Falling BP (Even w/ Clean Groin!) = Retroperitoneal Bleed Emergency!'
  },
  {
    id: 'ms-cv-08',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which cardiac biomarker rises earliest (<mark>within 3–4 hours</mark>) and remains the <mark>most specific gold-standard laboratory indicator of acute myocardial necrosis</mark>?',
    cues: 'ACS Biomarker Specificity | <mark>Troponin I / T vs CK-MB vs BNP</mark>',
    options: [
      { key: 'A', text: 'B-type Natriuretic Peptide (BNP)' },
      { key: 'B', text: '<mark>Cardiac Troponin I / T</mark>' },
      { key: 'C', text: 'Total Creatine Kinase (CK) only' },
      { key: 'D', text: 'Serum Alkaline Phosphatase' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Cardiac-specific Troponin I and T</mark> rise within 3–4 hours of myocardial cell injury, remain elevated 7–14 days, and never rise from simple skeletal muscle intramuscular injections.',
    distractorAudit: {
      A: 'Heart Failure Marker: BNP (> 100–400 pg/mL) signals ventricular stretch from HF volume overload, not specific MI necrosis.',
      B: 'Correct Gold Standard: Troponin confirms myocardial cell death with highest sensitivity/specificity.',
      C: 'Non-Specific Enzyme: Total CK rises from skeletal trauma, IM shots, and exercise.',
      D: 'Liver/Bone Enzyme: Unrelated to myocardium.'
    },
    masteryRule: 'MI Confirm Gold Standard = Serial Troponin I/T + 12-Lead ECG; Heart Failure Stretch Marker = BNP (> 100 pg/mL).'
  },
  {
    id: 'ms-cv-09',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older client taking <mark>digoxin 0.25 mg daily and furosemide 40 mg daily</mark> reports <mark>anorexia, nausea, mild confusion, and seeing yellow-green halos around bedside wall lamps</mark>. What is the nurse’s PRIORITY action?',
    cues: 'Cardiac Toxicity Recognition | <mark>Anorexia + GI + Yellow-Green Halos</mark>',
    options: [
      { key: 'A', text: 'Administer morning digoxin with dry crackers to settle nausea.' },
      { key: 'B', text: '<mark>HOLD digoxin immediately, place on cardiac telemetry, draw STAT serum digoxin level (> 2.0 ng/mL toxic) and serum potassium</mark>, and notify provider (prepare Digibind if severe).' },
      { key: 'C', text: 'Schedule routine outpatient eye refraction next month.' },
      { key: 'D', text: 'Double furosemide to flush digoxin quickly through urine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Anorexia/nausea/vomiting plus <mark>xanthopsia (yellow-green visual halos)</mark> and bradyarrhythmias define <mark>digoxin toxicity</mark>, often provoked by diuretic-induced <mark>hypokalemia</mark>.',
    distractorAudit: {
      A: 'Fatal Dose Addition: Never give another dose when GI/visual toxicity cues exist.',
      B: 'Correct Priority: Hold digoxin, check K+ and digoxin trough (< 0.5–2.0 therapeutic; target HF 0.5–0.9), anticipate Digoxin Immune Fab (Digibind).',
      C: 'Wrong Etiology: Yellow halos reflect drug neuro-retinal toxicity, not eyeglasses.',
      D: 'Fatal K+ Drop: Extra loop diuretic drops K+ lower, worsening digoxin binding into ventricular fibrillation.'
    },
    masteryRule: 'Digoxin Tox Cues = Anorexia/Nausea (Earliest GI), Yellow-Green Halos, Bradycardia/PVCs; Triggers = Low K+ (< 3.5) & Renal Failure → Antidote = Digibind!'
  },
  {
    id: 'ms-cv-10',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which client teaching point protects a client diagnosed with <mark>infective endocarditis (or prosthetic heart valve)</mark> from recurrent valvular vegetative seeding?',
    cues: 'Endocarditis Prevention | <mark>Bacteremia Prophylaxis + Oral Hygiene</mark>',
    options: [
      { key: 'A', text: '"Avoid routine brushing or dental checkups permanently to avoid gum bleeding."' },
      { key: 'B', text: '<mark>"Notify dentists and surgeons before invasive dental/oral procedures so prophylactic antibiotics are taken as prescribed, brush gently with soft brush, and avoid IV illicit drug injection."</mark>' },
      { key: 'C', text: '"Stop IV antibiotics as soon as fever resolves after 3 days."' },
      { key: 'D', text: '"Expect mild black splinter streaks under fingernails and worsening dyspnea quietly at home."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oral streptococci trigger bacteremic seeding onto damaged/prosthetic valves during gum manipulation; gentle hygiene + <mark>pre-dental antibiotic prophylaxis</mark> + full 4–6 week IV antibiotic completion save valve leaflets.',
    distractorAudit: {
      A: 'Periodontal Hazard: Skipping cleanings increases chronic gum bacteremia.',
      B: 'Correct Prevention: Antibiotic pre-medication before invasive oral/dental work + soft hygiene + full long-course antibiotics.',
      C: 'Relapse Fatal Error: Valve vegetations require 4–6 weeks continuous IV bactericidal treatment.',
      D: 'Embolic Cues: Splinter hemorrhages, Osler nodes, Janeway lesions, and new murmurs signal active embolization.'
    },
    masteryRule: 'Infective Endocarditis = 4–6 Wk IV Abx (PICC) + Dental Pre-Proc Prophylaxis (Prosthetic/Prior IE) + Watch New Murmur / Splinter Hemorrhages / Systemic Emboli.'
  },
  {
    id: 'ms-cv-11',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examining a client complaining of <mark>sharp substernal chest pain worse when taking a deep breath or lying flat supine, yet relieved noticeably when sitting upright and leaning forward</mark>, the nurse hears a scratchy high-pitched sound at the left sternal border. What diagnosis fits best?',
    cues: 'Chest Pain Differential | <mark>Leaning Forward Relieves + Scratchy Friction Rub</mark>',
    options: [
      { key: 'A', text: 'Uncomplicated gastroesophageal reflux.' },
      { key: 'B', text: '<mark>Acute Pericarditis</mark> (monitor closely for worsening pericardial effusion / cardiac tamponade).' },
      { key: 'C', text: 'Chronic stable exertional angina.' },
      { key: 'D', text: 'Inferior wall STEMI relieved promptly by antacids.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Inflamed pericardial layers rub together producing a <mark>pericardial friction rub</mark> and pleuritic pain <mark>relieved by sitting upright/leaning forward</mark> (pulling heart away from chest/pleura), treated with NSAIDs + <mark>colchicine</mark> while monitoring for muffled sounds/tamponade.',
    distractorAudit: {
      A: 'Posture/Sound Mismatch: GERD doesn’t create a heartbeat-synchronized friction rub.',
      B: 'Correct Analysis: Pleuritic pain eased by leaning forward + scratchy rub + diffuse concave ST elevation = Pericarditis.',
      C: 'Exertion Trap: Angina does not vary sharply with leaning forward or breathing.',
      D: 'False Match: MI pain isn’t eased merely by leaning forward.'
    },
    masteryRule: 'Pericarditis Triad = Pleuritic Pain Relieved Leaning Forward + Pericardial Friction Rub + Diffuse ST Elevation (Watch Tamponade!).'
  },
  {
    id: 'ms-cv-12',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to send a client home on <mark>Lisinopril (ACE inhibitor)</mark> for chronic heart failure with reduced ejection fraction. Which delayed adverse reaction requires <mark>calling 911 immediately</mark> rather than waiting for a clinic appointment?',
    cues: 'ACE Inhibitor Adverse Alert | <mark>Harmless Dry Cough vs Airway Angioedema</mark>',
    options: [
      { key: 'A', text: 'Mild non-productive dry tickling cough.' },
      { key: 'B', text: '<mark>Sudden swelling of the lips, tongue, face, or throat tightness (angioedema)</mark>.' },
      { key: 'C', text: 'Slight morning lightheadedness when rising fast out of bed.' },
      { key: 'D', text: 'Target blood pressure stabilizing at 118/72 mmHg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Bradykinin accumulation causes a non-emergent <mark>dry cough</mark> (switch to ARB like losartan) OR catastrophic <mark>bradykinin angioedema swelling of tongue/larynx</mark> choking the airway within minutes—an absolute lifelong contraindication to ALL ACE inhibitors.',
    distractorAudit: {
      A: 'Non-Emergent Switch: Annoying dry cough prompts switching to an ARB at clinic, not 911.',
      B: 'Correct Emergency: Swollen lips/tongue/glottis = bradykinin angioedema airway arrest risk.',
      C: 'Managed Orthostasis: Advise rising slowly (legs dangle first).',
      D: 'Goal Achieved: Ideal therapeutic pressure.'
    },
    masteryRule: 'ACE Inhibitor ("-pril") Watch: Dry Cough → Switch to ARB; Tongue/Lip Swelling (Angioedema) → Airway Emergency 911 + Stop Forever + Watch K+ ↑ & Pregnancy Ban!'
  },
  {
    id: 'ms-cv-13',
    domains: ['cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Prior to administering morning <mark>metoprolol succinate 50 mg PO</mark> to a client with chronic stable heart failure and atrial fibrillation, vital signs show <mark>BP 92/58 mmHg and apical HR 52 bpm</mark>. What is the nurse’s safest action?',
    cues: 'Beta-Blocker Hold Parameters | <mark>HR 52 + SBP 92</mark>',
    options: [
      { key: 'A', text: 'Give half the tablet (25 mg) now and document.' },
      { key: 'B', text: '<mark>Hold metoprolol completely, assess symptoms of hypoperfusion (dizziness/chest pain), and notify provider</mark>.' },
      { key: 'C', text: 'Administer full 50 mg because atrial fibrillation requires rate suppression.' },
      { key: 'D', text: 'Give metoprolol alongside IV hydralazine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Standard nursing hold thresholds for beta-blockers are <mark>apical HR < 60 bpm or SBP < 90–100 mmHg</mark>; both boundaries are breached here, risking cardiogenic collapse.',
    distractorAudit: {
      A: 'Unordered Dose Error: Never independently halve/give partial doses without explicit order; HR 52 still forbids beta-blockade.',
      B: 'Correct Safety Action: Hold drug, evaluate client perfusion, document & notify prescriber.',
      C: 'Bradycardic Shock Risk: Rate 52 is already bradycardic.',
      D: 'Vasodilator Collapse: Adding hydralazine drops SBP 92 into shock.'
    },
    masteryRule: 'Beta-Blocker Hold Thresholds = Apical HR < 60 bpm or SBP < 100 (or <90–100 per order) + Wheezing Asthma/COPD Alert for Non-Selective Beta-2 Blockers!'
  },
  {
    id: 'ms-cv-14',
    domains: ['cardiovascular'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client admitted with <mark>acute decompensated heart failure and pulmonary edema</mark> sits gasping with <mark>RR 32, SpO2 85%, crackles to apices, and BP 156/92 mmHg</mark>. Which immediate interventions execute priority pulmonary edema rescue? (Select all that apply.)',
    cues: 'Flash Pulmonary Edema Bundle | <mark>LMNOP Rescue Priorities</mark>',
    options: [
      { key: 'A', text: 'Position upright in <mark>High-Fowler’s with legs dangling over edge of bed</mark> if BP tolerates.' },
      { key: 'B', text: 'Apply <mark>high-flow O2 / BiPAP non-invasive positive-pressure ventilation</mark>.' },
      { key: 'C', text: 'Administer <mark>IV Furosemide (Lasix)</mark> loop diuretic and prescribed <mark>IV Nitroglycerin / Morphine</mark> cautiously to cut preload/afterload.' },
      { key: 'D', text: 'Infuse rapid 1,000 mL normal saline bolus to wash out alveoli.' },
      { key: 'E', text: 'Insert Foley catheter if critically unstable for strict hourly UOP tracking.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Remember classic acute pulmonary edema rescue (<mark>Position upright + O2/BiPAP + Loop diuretic Furosemide + Nitroglycerin vasodilator + I&O/Foley</mark>) to dump venous preload and clear flooded alveoli immediately.',
    distractorAudit: {
      A: 'Correct Preload Drop: Gravity pools blood away from flooded lungs.',
      B: 'Correct Oxygenation: BiPAP forces alveolar water backward out of air spaces.',
      C: 'Correct Pharmacotherapy: Rapid venodilation + forceful diuresis clears lung congestion.',
      D: 'Fatal Drowning Mistake: Fluid bolus kills fluid-overloaded pulmonary edema.',
      E: 'Correct Monitoring: Tracks exact response to high-dose IV furosemide.'
    },
    masteryRule: 'Acute Pulmonary Edema = Upright Legs Dangled + O2/BiPAP + IV Furosemide + IV Nitroglycerin (Watch BP) + Strict Foley I&O.'
  },
  {
    id: 'ms-cv-15',
    domains: ['cardiovascular'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which chronic <mark>heart failure self-management teaching points</mark> significantly lower hospital readmission rates? (Select all that apply.)',
    cues: 'Heart Failure Discharge Education | <mark>MAWDS Daily Habits</mark>',
    options: [
      { key: 'A', text: 'Weigh yourself every morning after voiding before breakfast in light clothes; <mark>call clinic if gain ≥ 2–3 lb in 1 day or ≥ 5 lb in 1 week</mark>.' },
      { key: 'B', text: 'Restrict dietary sodium strictly (< 1,500–2,000 mg/day) by avoiding canned soups, cured meats, and boxed sauces.' },
      { key: 'C', text: 'Take NSAIDs (ibuprofen/naproxen) daily for joint aches rather than consulting your cardiologist.' },
      { key: 'D', text: 'Adhere strictly to fluid restriction if prescribed (typically 1.5–2 L/day) and complete annual flu/pneumonia vaccines.' },
      { key: 'E', text: 'Report worsening orthopnea ("needing extra pillows to sleep"), persistent dry cough, or tighter shoes immediately.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Daily weight thresholds catch fluid retention 3–5 days before pulmonary edema; low sodium, fluid adherence, vaccination, and early symptom recognition keep HF stable, whereas <mark>NSAIDs retain sodium/water and precipitate renal AKI + acute HF decompensation</mark>.',
    distractorAudit: {
      A: 'Correct Threshold: ≥ 2–3 lb/24h or 5 lb/wk = call cardiologist for diuretic tweak.',
      B: 'Correct Diet: Eliminating hidden sodium halts fluid holding.',
      C: 'HF Decompensation Trap: NSAIDs constrict renal afferent arterioles and cause acute fluid overload!',
      D: 'Correct Habits: Vaccines block respiratory infections—the top trigger of acute HF flare.',
      E: 'Correct Red Flags: Early congestion cues.'
    },
    masteryRule: 'HF Red Weight Alert = +2–3 lb in 1 Day or +5 lb in 1 Wk; BAN NSAIDs in Heart Failure!'
  },
  {
    id: 'ms-cv-16',
    domains: ['cardiovascular'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Before administering ordered <mark>IV fibrinolytic thrombolytic therapy (Alteplase / tPA)</mark> for an acute STEMI when PCI lab is > 120 minutes away, which findings are <mark>ABSOLUTE contraindications</mark> requiring immediate stop? (Select all that apply.)',
    cues: 'Fibrinolytic Bleeding Screens | <mark>tPA Absolute Exclusions</mark>',
    options: [
      { key: 'A', text: 'History of <mark>prior hemorrhagic intracranial stroke</mark> at ANY point in life.' },
      { key: 'B', text: 'Active internal GI bleeding or major intracranial/spinal surgery within past 3 months.' },
      { key: 'C', text: 'Known suspected aortic dissection or severe refractory uncontrolled hypertension > 185/110.' },
      { key: 'D', text: 'Moderate hyperlipidemia controlled on oral atorvastatin.' },
      { key: 'E', text: 'Ischemic stroke within past 3 months or known cerebral aneurysm/AVM.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Thrombolytics lyse ALL systemic fibrin clots non-selectively; prior hemorrhagic bleed, active bleeding, recent major surgery/stroke, aortic dissection, and cerebral lesions risk fatal catastrophic hemorrhage.',
    distractorAudit: {
      A: 'Correct Absolute Exclusion: Any past hemorrhagic bleed bans tPA forever.',
      B: 'Correct Absolute Exclusion: Active internal bleeding turns fatal instantly.',
      C: 'Correct Absolute Exclusion: tPA bursts aortic dissections.',
      D: 'Safe History: Statin use is standard CAD care, not an exclusion.',
      E: 'Correct Absolute Exclusion: Recent ischemic infarct transforms into hemorrhagic stroke.'
    },
    masteryRule: 'NEVER Give tPA With Any Prior Brain Bleed, Active Bleeding, Recent Major Trauma/Surgery (<3 wk/mo), Recent Stroke, or Suspected Dissection.'
  },
  {
    id: 'ms-cv-17',
    domains: ['cardiovascular'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which findings distinguish <mark>chronic venous insufficiency (PVD)</mark> from peripheral arterial disease (PAD) during lower-limb inspection? (Select all that apply.)',
    cues: 'Venous PVD Characteristics | <mark>Warm • Brownish • Wet Medial Ulcer</mark>',
    options: [
      { key: 'A', text: '<mark>Bilateral warm lower legs with dull aching/heaviness relieved by elevation</mark>.' },
      { key: 'B', text: '<mark>Brownish/rusty hemosiderin skin discoloration</mark> around the ankles (brawny indurated edema).' },
      { key: 'C', text: '<mark>Irregularly shaped, weeping, shallow ulcers over the medial malleolus</mark> with intact palpable pedal pulses.' },
      { key: 'D', text: 'Deep punched-out painful dry black gangrenous ulcer on great toe tip with absent pulse.' },
      { key: 'E', text: 'Thickened brittle nails, cold pale feet, and pain worse with leg elevation.' }
    ],
    correctKeys: ['A', 'B', 'C'],
    pathoRationale: 'Venous pooling leaks RBC iron into skin (<mark>brown staining</mark>), creates warm edematous legs relieved by <mark>elevation/compression</mark>, keeps arterial pulses intact, and produces wet <mark>medial malleolus</mark> ulcers.',
    distractorAudit: {
      A: 'Correct PVD: Stasis pooling causes aching heaviness eased by lifting legs.',
      B: 'Correct PVD: Breakdown of stagnant extravasated hemoglobin stains lower skin brown.',
      C: 'Correct PVD: Medial ankle shallow weeping borders + normal arterial inflow pulses.',
      D: 'Arterial PAD Trap: Deep dry pale punched-out distal toe ulcers with absent pulse = PAD.',
      E: 'Arterial PAD Trap: Cold hairless limbs hurt when elevated.'
    },
    masteryRule: 'Venous PVD = Warm, Brown Staining, Swollen Wet Medial Ankle Ulcer, Normal Pulses, Eased by Elevation.'
  },

  // ==================== DOMAIN 14: hematology-immune (18 Single + 5 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'ms-hm-01',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Twelve minutes after starting a unit of <mark>packed red blood cells (PRBCs)</mark>, the client develops <mark>sudden severe flank/lumbar pain, chills, temperature rising from 36.9°C to 38.6°C, BP falling to 84/50, and dark red urine</mark>. What is the FIRST priority action?',
    cues: 'Acute Hemolytic Transfusion Reaction | <mark>Flank Pain + Fever + Shock + Hemoglobinuria</mark>',
    options: [
      { key: 'A', text: 'Slow transfusion down by 50% and give IV diphenhydramine.' },
      { key: 'B', text: '<mark>STOP the transfusion IMMEDIATELY, disconnect blood tubing at the catheter hub, hang fresh 0.9% NS on new primary tubing to maintain open IV access, notify MD & blood bank, and return bag/tubing</mark>.' },
      { key: 'C', text: 'Flush the blood remaining in the existing Y-tubing cleanly into the vein with 50 mL NS.' },
      { key: 'D', text: 'Wait 15 more minutes to confirm fever exceeds 39°C.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ABO-incompatible acute hemolytic crisis triggers intravascular RBC destruction, DIC, shock, and acute renal failure; NEVER flush remaining blood inside the tubing into the patient—clamp, swap to brand-new NS line at hub, treat shock, and return bag + sample to blood bank.',
    distractorAudit: {
      A: 'Fatal Continuation: Continuing mismatched blood causes DIC and fatal shock.',
      B: 'Correct Protocol: Stops RBC lysis instantly while preserving shock resuscitation access via clean new tubing.',
      C: 'Fatal Mistake: Flushing the existing blood line pushes ~20–30 mL more incompatible blood right into circulation!',
      D: 'Failure to Rescue: Every second infusing mismatched blood accelerates DIC and AKI.'
    },
    masteryRule: 'ANY Transfusion Reaction = 1) STOP Blood STAT, 2) Keep IV Open With NEW 0.9% NS Tubing (NEVER Flush Existing Blood Line!), 3) Vitals + Notify MD + Blood Bank w/ Bag & Urine/Blood Samples.'
  },
  {
    id: 'ms-hm-02',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adolescent with <mark>sickle cell disease</mark> arrives in the ED in acute <mark>vaso-occlusive pain crisis</mark> reporting 10/10 severe aching hips and knees, SpO2 90%, and dry oral mucosa. What are the three core immediate bedside priorities (<mark>HOP</mark>)?',
    cues: 'Sickle Cell Vaso-Occlusive Crisis | <mark>HOP: Hydration • Oxygenation • Pain</mark>',
    options: [
      { key: 'A', text: 'Fluid restriction, ice packs on painful joints, and oral aspirin.' },
      { key: 'B', text: '<mark>Aggressive IV isotonic Hydration (0.9% NS/D5½NS), Oxygenation if hypoxic, and scheduled IV Opioid Pain analgesia (morphine/hydromorphone)</mark>.' },
      { key: 'C', text: 'IM meperidine every 4 hours and vigorous joint jogging.' },
      { key: 'D', text: 'Administer only cold compresses and delay opioids pending outpatient clinic approval.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dehydration, hypoxia, acidosis, cold, and stress trigger hemoglobin S polymerization into rigid sickled cells jamming microvessels. <mark>IV hydration</mark> lowers blood viscosity, <mark>O2</mark> halts sickling, and <mark>IV opioids</mark> relieve severe ischemic crisis.',
    distractorAudit: {
      A: 'Crisis Escalators: Dehydration and cold packs cause severe vasoconstriction and worse sickling! (Use warm blankets/moist heat!).',
      B: 'Correct Priority Bundle: HOP breaks microvascular sickling cleanly.',
      C: 'Toxicity Hazard: Meperidine metabolite normeperidine triggers seizures in repeated dosing; painful joints need rest.',
      D: 'Unethical Harm: Cold triggers vasoconstriction; acute ischemic bone pain warrants prompt scheduled IV opioids.'
    },
    masteryRule: 'Sickle Cell Crisis = HOP (Aggressive IV Hydration + O2 + IV Opioids + Warmth) — NEVER Ice Packs, Never Fluid Restrict, Never Meperidine!'
  },
  {
    id: 'ms-hm-03',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following an accidental bee sting in the clinic courtyard, a client develops <mark>widespread hives, inspiratory stridor, swollen tongue, BP 76/42 mmHg, and HR 136 bpm</mark>. Which medication MUST the nurse administer <mark>FIRST</mark>?',
    cues: 'Anaphylactic Shock | <mark>Stridor + Swollen Tongue + BP 76/42</mark>',
    options: [
      { key: 'A', text: 'Oral cetirizine 10 mg tablet.' },
      { key: 'B', text: '<mark>Intramuscular Epinephrine (1:1,000) into the mid-outer anterolateral thigh (vastus lateralis)</mark> immediately.' },
      { key: 'C', text: 'IV methylprednisolone 125 mg slow push alone.' },
      { key: 'D', text: 'Subcutaneous diphenhydramine alone while watching BP.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Only <mark>IM Epinephrine</mark> rapidly reverses BOTH anaphylactic airway closure (beta-2 bronchodilation) AND distributive shock vasodilation (alpha-1 vasoconstriction); antihistamines and steroids only help secondarily later.',
    distractorAudit: {
      A: 'Airway Swelling Trap: Swollen tongue makes swallowing unsafe and oral drugs act far too slowly.',
      B: 'Correct #1 Rescue: Vastus lateralis IM Epinephrine saves life immediately (followed by O2, IV 0.9% NS, antihistamines, steroids).',
      C: 'Slow Onset Trap: Steroids require 4–6 hours to blunt inflammation.',
      D: 'Fails Shock/Airway: Diphenhydramine stops itching/hives weakly without bronchodilating or raising BP.'
    },
    masteryRule: 'Anaphylaxis #1 Immediate Action = Epinephrine IM Mid-Outer Thigh STAT (Then O2 + IV Fluids + H1/H2 Blockers + Steroids).'
  },
  {
    id: 'ms-hm-04',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Ten days after starting chemotherapy for acute leukemia, a client’s lab report shows <mark>Platelets 14,000/mm³</mark> (<mark>thrombocytopenia</mark>). Which nursing intervention is <mark>CONTRAINDICATED</mark> on the bleeding-precaution care plan?',
    cues: 'Severe Thrombocytopenia | <mark>Platelets 14,000/mm³ Bleeding Precautions</mark>',
    options: [
      { key: 'A', text: 'Use an electric razor, soft sponge oral swab, and daily stool softeners.' },
      { key: 'B', text: '<mark>Administer daily prophylactic aspirin/NSAIDs, check rectal temperature, or give unnecessary intramuscular injections</mark>.' },
      { key: 'C', text: 'Monitor urine, stool, gums, and neuro status (headache/confusion) closely for bleeding.' },
      { key: 'D', text: 'Hold firm direct pressure for ≥ 5–10 minutes after essential venipuncture.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'With platelets < 20,000/mm³, mucosal trauma from rectal probes/suppositories/enemas, IM hematomas, and antiplatelet drugs (<mark>ASA/NSAIDs</mark>) trigger uncontrollable hemorrhage and intracranial bleeding.',
    distractorAudit: {
      A: 'Safe Measure: Eliminates razor/brush trauma and Valsalva strain.',
      B: 'Correct Prohibitions Caught: Strict bans on IM shots, rectal temps/enemas, flossing, razor blades, and NSAIDs/ASA.',
      C: 'Critical Surveillance: Sudden headache with Platelets 14k signals intracranial bleed emergency!',
      D: 'Correct Hemostasis: Prolonged manual pressure prevents post-draw hematomas.'
    },
    masteryRule: 'Thrombocytopenia (<50k / <20k) Bans: NO ASA/NSAIDs, NO IM Injections, NO Rectal Temps/Suppositories/Enemas, NO Razor Blades/Flossing; Watch Headache = ICH Bleed!'
  },
  {
    id: 'ms-hm-05',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While reviewing IV fluid priming before picking up <mark>1 unit of PRBCs from the blood bank</mark>, which <mark>sole IV carrier solution</mark> is compatible inside blood-administration Y-tubing?',
    cues: 'Blood Product Compatibility | <mark>18–20G Catheter + Single Compatible Fluid</mark>',
    options: [
      { key: 'A', text: 'Dextrose 5% in Water (D5W)' },
      { key: 'B', text: '<mark>0.9% Normal Saline (Isotonic NaCl) ONLY</mark>' },
      { key: 'C', text: 'Lactated Ringer’s (LR)' },
      { key: 'D', text: '0.45% Hypotonic Saline' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Only isotonic <mark>0.9% Normal Saline</mark> preserves red cell membranes; <mark>D5W/hypotonic causes osmotic hemolysis</mark>, <mark>Lactated Ringer’s calcium causes clotting inside the bag/line</mark>, and no medications ever mix with blood.',
    distractorAudit: {
      A: 'Hemolysis Hazard: Dextrose hypotonicity swells and lyses donor RBCs.',
      B: 'Correct Compatibility: Isotonic 0.9% NS + 18–20G IV + 170–260 micron blood filter.',
      C: 'Clotting Hazard: Calcium inside LR neutralizes citrate anticoagulant, clotting blood inside tubing!',
      D: 'Hemolysis Hazard: Hypotonicity bursts erythrocytes.'
    },
    masteryRule: 'Blood Tubing Compatibility = ONLY 0.9% Normal Saline (NEVER D5W, LR, or Medications!) + Start Within 30 Min of Pickup + Finish ≤ 4 Hrs + Stay First 15 Min!'
  },
  {
    id: 'ms-hm-06',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older client taking <mark>oral ferrous sulfate (iron) 325 mg</mark> for iron-deficiency anemia asks how to take it for maximum gut absorption and safety. Which guidance is correct?',
    cues: 'Oral Iron Therapy | <mark>Vitamin C Helps • Milk/Antacids Block • Dark Stools Normal</mark>',
    options: [
      { key: 'A', text: 'Take with a tall glass of milk and calcium-rich antacid before bedtime.' },
      { key: 'B', text: '<mark>Take on an empty stomach with citrus/Vitamin C (orange juice) 1h before or 2h after meals</mark>; use straw if liquid to protect teeth; expect <mark>harmless dark greenish-black stools</mark> and prevent constipation.' },
      { key: 'C', text: 'Stop taking iron immediately if stools turn dark green.' },
      { key: 'D', text: 'Wash down with black tea or coffee for energy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acidic <mark>Vitamin C</mark> doubles non-heme iron absorption, whereas <mark>dairy/calcium, antacids, tea/coffee tannins, and tetracyclines/PPIs block absorption</mark>; harmless greenish-black stool occurs normally (distinct from sticky tarry GI bleed).',
    distractorAudit: {
      A: 'Chelation Block: Milk and calcium antacids lock oral iron out of absorption.',
      B: 'Correct Counseling: Optimizes iron uptake, avoids liquid tooth staining, prepares for harmless dark stool & high-fiber constipation relief.',
      C: 'Harmless Misunderstanding: Green/black color is benign iron residue (verify NOT tarry melena).',
      D: 'Tannin Trap: Tea/coffee tannins severely bind dietary iron.'
    },
    masteryRule: 'Oral Iron = Take Empty Stomach + Vitamin C (OJ); Avoid Milk/Antacids/Tea; Liquid = Use Straw; Expect Green-Black Stools + Constipation.'
  },
  {
    id: 'ms-hm-07',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>pernicious anemia</mark> (lacking gastric intrinsic factor) demonstrates macrocytic <mark>Vitamin B12 deficiency</mark> alongside tingling glove-and-stocking paresthesias. What lifelong route of B12 replacement is required?',
    cues: 'Pernicious Anemia Mechanics | <mark>Absent Intrinsic Factor → Oral B12 Fails</mark>',
    options: [
      { key: 'A', text: 'Oral cyanocobalamin tablets with leafy spinach alone permanently.' },
      { key: 'B', text: '<mark>Parenteral cyanocobalamin (IM intramuscular or deep SubQ / high-dose intranasal/sublingual B12)</mark> lifelong to bypass missing gastric intrinsic factor.' },
      { key: 'C', text: 'Oral folic acid monotherapy instead of Vitamin B12.' },
      { key: 'D', text: 'Six-week course of IM iron dextran only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Autoimmune loss of parietal-cell <mark>intrinsic factor</mark> renders gut absorption of oral dietary/low-dose pill B12 impossible, causing permanent <mark>spinal demyelination neuropathy</mark> unless replaced parenterally/intranasally lifelong.',
    distractorAudit: {
      A: 'Absorption Failure: Oral swallowed B12 washes straight out unabsorbed without intrinsic factor.',
      B: 'Correct Therapy: Bypasses stomach defects cleanly lifelong.',
      C: 'Fatal Neuropathy Trap: Giving folic acid alone fixes anemia blood counts on paper while irreversible spinal cord B12 nerve damage worsens silently!',
      D: 'Wrong Deficiency: Pernicious anemia is macrocytic B12 (MCV > 100), NOT microcytic iron.'
    },
    masteryRule: 'Pernicious Anemia = Missing Gastric Intrinsic Factor + Beefy Red Smooth Tongue + Paresthesia → Lifelong IM/Intranasal Vitamin B12 (Never Treat With Folate Alone!).'
  },
  {
    id: 'ms-hm-08',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client admitted with septic shock develops <mark>oozing blood simultaneously from every IV site, Foley tubing, oral gums, and surgical staples alongside rising D-dimer, dropping fibrinogen, prolonged PT/aPTT, and plummeting platelets (31,000/mm³)</mark>. What hematologic crisis is occurring?',
    cues: 'ICU Bleeding + Microthrombi Paradox | <mark>Oozing Everywhere + ↓Platelets + ↓Fibrinogen + ↑D-Dimer</mark>',
    options: [
      { key: 'A', text: 'Simple Vitamin K dietary deficiency.' },
      { key: 'B', text: '<mark>Disseminated Intravascular Coagulation (DIC)</mark> — treat underlying sepsis aggressively while replacing consumed clotting factors (FFP, Cryoprecipitate, Platelets, PRBCs).' },
      { key: 'C', text: 'Isolated immune thrombocytopenia (ITP) with high fibrinogen.' },
      { key: 'D', text: 'Uncomplicated deep vein thrombosis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sepsis/trauma/abruption sparks chaotic <mark>microvascular clotting across organs</mark>, consuming ALL platelets and fibrinogen until simultaneous systemic bleeding erupts (<mark>low Platelets, low Fibrinogen, high PT/aPTT, sky-high D-dimer</mark>).',
    distractorAudit: {
      A: 'Lab Mismatch: Simple Vitamin K shortage leaves platelets and fibrinogen completely normal.',
      B: 'Correct Diagnosis: Consumed factors + fibrin degradation D-dimer + diffuse multi-site oozing = DIC emergency.',
      C: 'Lab Mismatch: ITP drops platelets alone while PT, aPTT, fibrinogen, and D-dimer stay normal.',
      D: 'Local vs Systemic: DVT does not consume fibrinogen or ooze from gums/IVs.'
    },
    masteryRule: 'DIC Lab Signature = ↑PT/aPTT, ↑D-Dimer, ↓Platelets, ↓Fibrinogen → Cure Underlying Sepsis/Trigger + Replace Cryoprecipitate/FFP/Platelets/PRBCs!'
  },
  {
    id: 'ms-hm-09',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Forty minutes into a rapid PRBC transfusion, an older client with heart failure develops <mark>dyspnea, orthopnea, basilar crackles, BP rising sharply from 118/72 to 168/94 mmHg, and distended neck veins</mark> without fever or hives. What reaction occurred and what fixes it?',
    cues: 'Transfusion Circulatory Overload (TACO) | <mark>Crackles + Hypertension + JVD (Afebrile)</mark>',
    options: [
      { key: 'A', text: 'Acute hemolytic incompatibility; infuse 1 L 0.9% NS fast.' },
      { key: 'B', text: '<mark>Transfusion-Associated Circulatory Overload (TACO)</mark> → <mark>stop/slow infusion, sit upright High-Fowler, apply O2, and give prescribed IV Furosemide</mark>.' },
      { key: 'C', text: 'Simple allergic urticaria; continue at 250 mL/hr.' },
      { key: 'D', text: 'Anaphylaxis; lay flat and push fluid bolus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unlike TRALI (non-cardiogenic hypotension/fever acute lung injury) or hemolytic reaction (fever/flank pain/hypotension), <mark>TACO presents with HYPERTENSION, JVD, and pulmonary edema crackles</mark> from volume rate exceeding cardiac capacity.',
    distractorAudit: {
      A: 'Fatal Flood Trap: Rapid NS bolus kills volume-overloaded pulmonary edema!',
      B: 'Correct Differentiation & Rescue: Upright + O2 + Diuretic relieves hydrostatic TACO overload.',
      C: 'Wrong Reaction: No itching/hives; volume rate is drowning the lungs.',
      D: 'Shock Mismatch: BP surged to 168/94 with JVD, opposite of anaphylactic hypotension.'
    },
    masteryRule: 'TACO (Volume Overload) = High BP + JVD + Crackles → Upright + O2 + IV Furosemide; Hemolytic/TRALI = Hypotension + Fever → Stop & New 0.9% NS!'
  },
  {
    id: 'ms-hm-10',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized client with <mark>Systemic Lupus Erythematosus (SLE)</mark> displays the single most urgent life-threatening organ involvement requiring immediate escalation?',
    cues: 'SLE Flare Prioritization | <mark>Facial Butterfly Rash vs Lupus Nephritis</mark>',
    options: [
      { key: 'A', text: 'Chronic mild malar butterfly rash across bridge of nose after brief sun.' },
      { key: 'B', text: 'Client reporting bilateral morning knuckle joint stiffness 4/10.' },
      { key: 'C', text: '<mark>Sudden weight gain 3 kg, periorbital/pedal edema, BP 172/98 mmHg, foamy dark urine, and creatinine rising from 0.9 to 2.9 mg/dL (Lupus Nephritis)</mark>.' },
      { key: 'D', text: 'Fatigue requiring an afternoon nap.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'While butterfly malar rash, photosensitivity, and fatigue characterize chronic SLE flares, <mark>immune-complex glomerulonephritis (Lupus Nephritis)</mark> destroys kidneys rapidly—monitor BUN/Cr, urinalysis protein, daily weights, and BP urgently.',
    distractorAudit: {
      A: 'Expected Chronic Finding: Teach broad-spectrum sunscreen SPF ≥ 30–50 and wide-brim hats.',
      B: 'Low Acuity: Arthralgia managed safely on routine NSAIDs/hydroxychloroquine.',
      C: 'Correct Priority: Leading cause of SLE morbidity/mortality requiring aggressive immunosuppression/steroids.',
      D: 'Expected Baseline: Chronic fatigue paced with planned rest periods.'
    },
    masteryRule: 'SLE Priority Alert = Rising BUN/Cr + Proteinuria + Sudden Edema/HTN = Lupus Nephritis Flare (Always Track Renal Function + Teach Sun Protection & Avoid Live Vaccines on Immunosuppressants!).'
  },
  {
    id: 'ms-hm-11',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While infusing <mark>IV doxorubicin (vesicant chemotherapy)</mark> via peripheral cannula, the client suddenly reports sharp stinging at the catheter, and blood return disappears. What is the nurse’s IMMEDIATE step?',
    cues: 'Chemotherapy Vesicant Extravasation | <mark>Stinging + Lost Blood Return</mark>',
    options: [
      { key: 'A', text: 'Flush forcefully with 20 mL saline to test catheter position.' },
      { key: 'B', text: '<mark>STOP the vesicant infusion IMMEDIATELY, leave the cannula temporarily in place while aspirating residual drug, call MD/pharmacy STAT for specific extravasation antidote (e.g., dexrazoxane), and apply thermal pack per agent</mark>.' },
      { key: 'C', text: 'Finish remaining 15 mL over 5 minutes to avoid wasting chemo.' },
      { key: 'D', text: 'Pull out IV immediately, flush nothing, and apply hot compress to all vesicants equally.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Vesicants destroy deep tendons/tissue; <mark>stop pump immediately, leave needle briefly to aspirate residual caustic drug from subcutaneous space</mark>, inject specific protocol antidote, and apply agent-specific cold or warm pack.',
    distractorAudit: {
      A: 'Necrosis Disaster: Flushing pushes blistering doxorubicin deeper into muscle.',
      B: 'Correct ONS Oncology Standard: Halts flow + aspirates drug + delivers targeted antidote.',
      C: 'Negligence: Finishes blistering tissue necrosis.',
      D: 'Antidote Trap: Vinca alkaloids (vincristine) need WARM packs, while anthracyclines (doxorubicin) need COLD + dexrazoxane—never pull catheter before aspirating/checking antidote route.'
    },
    masteryRule: 'Vesicant Extravasation = STOP Infusion Immediately + Keep Catheter Momentarily to Aspirate Residual Drug + Antidote + Agent-Specific Compress!'
  },
  {
    id: 'ms-hm-12',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client living with HIV has a <mark>CD4+ T-cell count dropping to 140 cells/mm³</mark> and presents with progressive exertional dyspnea, nonproductive dry cough, SpO2 87%, and fever. Which opportunistic pneumonia is suspected FIRST?',
    cues: 'HIV CD4 Thresholds | <mark>CD4 < 200 + Dry Cough + Severe Exertional Desaturation</mark>',
    options: [
      { key: 'A', text: 'Routine mild allergic seasonal rhinitis.' },
      { key: 'B', text: '<mark>Pneumocystis jirovecii pneumonia (PCP)</mark> requiring high-dose IV TMP-SMX (Bactrim) +/- corticosteroids.' },
      { key: 'C', text: 'Normal immunocompetent status needing zero prophylaxis.' },
      { key: 'D', text: 'Uncomplicated viral conjunctivitis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Once <mark>CD4 < 200 cells/mm³</mark>, clients meet AIDS diagnostic criteria and face severe <mark>PCP (Pneumocystis jirovecii)</mark> hypoxia; oral TMP-SMX prophylaxis begins as soon as CD4 drops < 200.',
    distractorAudit: {
      A: 'Misses Hypoxia: SpO2 87% + CD4 140 is opportunistic alveolar disease.',
      B: 'Correct Diagnosis & Drug: PCP presents with fever, dry cough, diffuse ground-glass infiltrates, and marked hypoxemia.',
      C: 'Diagnostic Error: CD4 < 200 (or AIDS-defining illness) defines clinical AIDS.',
      D: 'Organ Mismatch: Lung hypoxia isn’t ocular.'
    },
    masteryRule: 'HIV AIDS Threshold = CD4 < 200 → Start TMP-SMX Prophylaxis for PCP (CD4 < 50 = MAC Azithromycin + CMV Watch); Require ≥ 95–100% ART Adherence!'
  },
  {
    id: 'ms-hm-13',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>polycythemia vera</mark> (<mark>Hct 64%, Hgb 21 g/dL, ruddy plethoric face, generalized pruritus after warm showers</mark>) asks what preventive measures stop fatal blood clots. Which teaching is priority?',
    cues: 'Polycythemia Vera Safety | <mark>Hct 64% Hyperviscosity + Post-Shower Itch</mark>',
    options: [
      { key: 'A', text: '"Eat high-iron liver and red spinach daily to maintain blood strength."' },
      { key: 'B', text: '<mark>"Keep scheduled therapeutic phlebotomy appointments, stay well hydrated (2–3 L/day), wear compression/ambulate to avoid DVT, and shower in cool/lukewarm water to curb itch."</mark>' },
      { key: 'C', text: '"Take hot baths daily to speed peripheral blood clotting."' },
      { key: 'D', text: '"Restrict oral water tightly so blood thickness decreases."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Excess RBC mass thickens blood into sludge (<mark>stroke, MI, DVT, hypertension</mark>); <mark>periodic therapeutic phlebotomy (target Hct < 45%), vigorous hydration, low-dose aspirin, and avoiding hot showers (histamine pruritus)</mark> prevent thrombosis.',
    distractorAudit: {
      A: 'Opposite Need: Extra iron fuels even more RBC production—limit iron supplements!',
      B: 'Correct Bundle: Phlebotomy lowers RBC mass; fluids thin plasma; cool showers stop histamine itch.',
      C: 'Triggers Histamine Storm: Hot baths cause agonizing aquagenic pruritus and clot dehydration.',
      D: 'Fatal Clot Risk: Dehydration turns Hct 64% into thrombotic stroke immediately.'
    },
    masteryRule: 'Polycythemia Vera (Thick Sludgy Blood) = Periodic Phlebotomy + High Hydration + Ambulate + Aspirin + Cool Showers (NO Iron Supplements!).'
  },
  {
    id: 'ms-hm-14',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which immediate nursing action must occur after noticing <mark>mild generalized hives (urticaria) and pruritus ONLY</mark> (normal vitals, zero wheezing/hypotension) during a platelet transfusion?',
    cues: 'Mild Allergic Transfusion Reaction | <mark>Urticaria Only + Stable Vitals</mark>',
    options: [
      { key: 'A', text: 'Increase platelet rate wide open to finish before hives worsen.' },
      { key: 'B', text: '<mark>STOP the transfusion immediately, keep vein open with new 0.9% NS tubing, assess airway/lungs closely, notify provider for IV diphenhydramine (may resume cautiously per policy/order ONLY for pure mild antihistamine-responsive urticaria)</mark>.' },
      { key: 'C', text: 'Discard platelet bag directly into bedside sharps box without reporting.' },
      { key: 'D', text: 'Infuse calcium gluconate immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pause ANY transfusion reaction first (<mark>safety rule #1</mark>) and monitor airways for anaphylaxis! If isolated mild urticaria without dyspnea/fever responds promptly to diphenhydramine, blood bank/MD policy determines whether that single unit may cautiously resume (whereas fever, chills, hemolysis, or dyspnea NEVER restart!).',
    distractorAudit: {
      A: 'Anaphylaxis Escalation: Never push allergens faster when hives appear.',
      B: 'Correct Protocol: Stop first → verify airway clear → diphenhydramine per MD/blood bank policy.',
      C: 'Policy Breach: Blood bank requires documentation/tracing of every transfusion reaction.',
      D: 'Wrong Antidote: Calcium doesn’t reverse IgE plasma protein urticaria.'
    },
    masteryRule: 'Mild Urticaria Only = Stop First + Keep New 0.9% NS + Check Airway + Diphenhydramine (Never Restart Fever/Hemolytic/Wheezing!).'
  },
  {
    id: 'ms-hm-15',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client treated for leukemia with bulky tumor mass starts high-dose chemotherapy and 24 hours later presents with <mark>serum uric acid 13.8 mg/dL, potassium 6.2 mEq/L, phosphorus 7.1 mg/dL, and calcium 7.0 mg/dL</mark>. What oncologic emergency occurred?',
    cues: 'Tumor Lysis Syndrome (TLS) | <mark>↑K+ • ↑PO4 • ↑Uric Acid • ↓Ca2+</mark>',
    options: [
      { key: 'A', text: 'Syndrome of Inappropriate Antidiuretic Hormone (SIADH).' },
      { key: 'B', text: '<mark>Tumor Lysis Syndrome (TLS)</mark> — infuse aggressive IV hydration + allopurinol / rasburicase and treat urgent hyperkalemia.' },
      { key: 'C', text: 'Superior Vena Cava Syndrome.' },
      { key: 'D', text: 'Hypercalcemia of malignancy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Rapid cancer cell lysis spills intracellular <mark>potassium, phosphorus (which crashes serum calcium down!), and nucleic purines (uric acid)</mark>, threatening acute uric-acid kidney failure and hyperkalemic arrest.',
    distractorAudit: {
      A: 'Wrong Electrolyte Panel: SIADH causes low Na+, not hyperkalemia/hyperphosphatemia/uric acid.',
      B: 'Correct Oncologic Emergency: TLS triad (↑K, ↑PO4, ↑Uric Acid, ↓Ca) treated via aggressive IVF + Allopurinol/Rasburicase.',
      C: 'Anatomical Mass Trap: SVC syndrome presents with facial/arm/neck edema and dyspnea from mediastinal vein compression.',
      D: 'Opposite Calcium Direction: TLS causes HYPOcalcemia from high phosphate binding!'
    },
    masteryRule: 'Tumor Lysis Syndrome (Post-Chemo Cell Burst) = ↑K+, ↑PO4, ↑Uric Acid, ↓Ca2+ → Push Heavy IV Hydration + Allopurinol/Rasburicase!'
  },
  {
    id: 'ms-hm-16',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with small-cell lung cancer develops <mark>progressively worsening facial swelling, bloodshot swollen eyes, distended neck/chest veins, and severe stridor/dyspnea when lying flat</mark>. What oncologic emergency must the nurse elevate immediately?',
    cues: 'Oncologic Mass Compression | <mark>Face/Neck Swelling + Engorged Chest Veins + Supine Stridor</mark>',
    options: [
      { key: 'A', text: 'Spinal cord compression.' },
      { key: 'B', text: '<mark>Superior Vena Cava (SVC) Syndrome</mark> — sit upright High-Fowler, apply O2, avoid upper-arm venipuncture/BP cuffs on swollen limbs, and prepare emergent radiation/steroids.' },
      { key: 'C', text: 'Febrile neutropenia.' },
      { key: 'D', text: 'Hypercalcemic dehydration.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Mediastinal tumor invasion/thrombus compresses the thin-walled <mark>Superior Vena Cava</mark>, blocking venous drainage from head, neck, and arms (<mark>Stokes sign tight shirt collar, periorbital edema, JVD, cerebral/laryngeal edema</mark>).',
    distractorAudit: {
      A: 'Motor/Bowel Deficit Trap: Cord compression presents with back pain, leg weakness, and urinary retention.',
      B: 'Correct Recognition & Care: Upright airway protection + emergency tumor shrinkage.',
      C: 'Fever/Infection Trap: Neutropenia has fever without engorged facial veins.',
      D: 'Dehydration Trap: Does not engorge upper torso venous collaterals.'
    },
    masteryRule: 'Upper Face/Arm Edema + Distended Neck/Chest Veins + Early Morning Periorbital Puffiness in Cancer = Superior Vena Cava Syndrome!'
  },
  {
    id: 'ms-hm-17',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'After undergoing a <mark>blood transfusion for severe iron-deficiency anemia (admission Hgb 6.8 g/dL)</mark>, which outcome 24 hours later confirms effective blood volume and oxygen-carrying restoration without overload?',
    cues: 'Post-PRBC Transfusion Evaluation | <mark>Expected Hgb Rise + Clear Lungs</mark>',
    options: [
      { key: 'A', text: 'Hemoglobin 7.9 g/dL (1 unit PRBCs expected ~1 g/dL rise), clear bilateral lung bases, stable HR 82, reduced exertional dyspnea.' },
      { key: 'B', text: 'Hemoglobin 16.5 g/dL with pink frothy sputum.' },
      { key: 'C', text: 'Positive hemolytic direct Coombs antibody screen and tea-colored urine.' },
      { key: 'D', text: 'Fever 39.1°C requiring immediate broad-spectrum antibiotics.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'One single unit of PRBCs typically raises adult <mark>hemoglobin by ~1 g/dL (Hct ~3%)</mark> while improving oxygen delivery (slowing compensatory HR and clearing dyspnea) with normal clear lungs.',
    distractorAudit: {
      A: 'Correct Outcome: 6.8 → 7.9 matches ~1 g/dL expected response cleanly.',
      B: 'Overload/Error Trap: 1 unit cannot raise Hgb by 10 points; pink froth signals pulmonary overload.',
      C: 'Delayed Hemolytic Reaction: Coombs positive + hemoglobinuria signals delayed incompatibility.',
      D: 'Bacterial Contamination/FNHTR: High fever indicates sepsis or reaction.'
    },
    masteryRule: '1 Unit PRBCs Expected Yield ≈ +1 g/dL Hemoglobin (and +3% Hematocrit); Monitor Clear Lungs & Stable Temp!'
  },
  {
    id: 'ms-hm-18',
    domains: ['hematology-immune'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving <mark>subcutaneous filgrastim (Neupogen / G-CSF)</mark> to accelerate neutrophil recovery after chemotherapy complains of aching deep pain in the lower back and sternum bones. How should the nurse counsel the client?',
    cues: 'Hematopoietic Growth Factor Side Effect | <mark>Filgrastim / Epoetin Bone Pain</mark>',
    options: [
      { key: 'A', text: '"Stop filgrastim forever because bone pain means sudden acute leukemia relapse."' },
      { key: 'B', text: '<mark>"Deep sternum and pelvic bone ache is an expected therapeutic sign of active white-cell bone marrow stimulation—ask provider about acetaminophen (never mask untreated neutropenic fever)"</mark>.' },
      { key: 'C', text: '"Apply ice packs directly over the bone marrow biopsy scar continuously."' },
      { key: 'D', text: '"Draw blood cultures before every subcutaneous filgrastim dose."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Colony-stimulating factors (<mark>filgrastim/pegfilgrastim</mark>) rapidly expand hematopoietic precursor cells inside rigid flat marrow cavities (pelvis/sternum), causing manageable <mark>bone pain</mark> signaling marrow recovery (unlike Epoetin alfa which raises <mark>BP & thrombus risks if Hgb exceeds 11 g/dL</mark>).',
    distractorAudit: {
      A: 'Wrong Conclusion: Bone pain reflects intended marrow expansion.',
      B: 'Correct Teaching: Reassure client and monitor ANC climb (also check temp BEFORE giving acetaminophen in neutropenia!).',
      C: 'Misdirected Action: Cold fails to ease marrow expansion ache.',
      D: 'Unnecessary Trauma: Only draw cultures if fever/sepsis arises.'
    },
    masteryRule: 'Filgrastim (G-CSF) = Expected Bone Marrow Pain + Stops When ANC Recovers; Epoetin Alfa = Hold if BP Spikes or Hgb ≥ 11–12 g/dL (Clot Risk)!'
  },
  {
    id: 'ms-hm-19',
    domains: ['hematology-immune'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Before initiating any <mark>PRBC blood transfusion</mark>, which strict patient-safety steps are mandatory? (Select all that apply.)',
    cues: 'Pre-Transfusion Verification Bundle | <mark>Type/Cross • Consent • Two-RN Check • Baseline Vitals</mark>',
    options: [
      { key: 'A', text: 'Confirm <mark>signed blood transfusion informed consent</mark>, patent <mark>18–20G IV</mark>, and primed <mark>0.9% NS Y-tubing</mark>.' },
      { key: 'B', text: 'Record complete <mark>baseline vital signs</mark> immediately before hanging blood (hold & notify MD if client already has unexplained new fever > 38°C).' },
      { key: 'C', text: 'Perform an <mark>independent two-licensed-person bedside verification</mark> matching blood bag donor number, ABO/Rh group, expiration date, and recipient wristband ID.' },
      { key: 'D', text: 'Allow the blood bag to warm casually on the kitchen counter for 3 hours before hanging so it matches body heat.' },
      { key: 'E', text: 'Begin infusion slowly (~2 mL/min) and <mark>remain directly at the bedside for the first 15 minutes</mark> (peak hemolytic window), then infuse entire unit within ≤ 4 hours total.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Consent, baseline vitals, two-RN ID/ABO verification, slow first-15-min bedside monitoring, and 4-hour bacterial spoilage cap prevent lethal ABO/septic reactions.',
    distractorAudit: {
      A: 'Correct Prep: Consent + 18–20G + 0.9% NS filter set.',
      B: 'Correct Baseline: Baseline temp separates pre-existing fever from acute febrile reaction.',
      C: 'Correct Two-RN Safety: Eliminates clerical misidentification—the #1 cause of fatal ABO mismatch!',
      D: 'Bacterial Sepsis Hazard: Start blood within 30 minutes of blood-bank pickup and NEVER leave unrefrigerated > 4 hours (only approved medical blood warmers may warm blood!).',
      E: 'Correct Window: First 15 min detects acute hemolysis/anaphylaxis earliest.'
    },
    masteryRule: 'Blood Protocol: Consent + Baseline Vitals + 2-RN ABO Check + 0.9% NS Only + Start <30m + Stay 15m + Finish ≤ 4h.'
  },
  {
    id: 'ms-hm-20',
    domains: ['hematology-immune'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which educational teaching measures prevent <mark>recurrent sickle cell vaso-occlusive crises</mark> at home? (Select all that apply.)',
    cues: 'Sickle Cell Home Prevention | <mark>Preventing Dehydration • Hypoxia • Infection • Cold</mark>',
    options: [
      { key: 'A', text: 'Maintain generous daily <mark>oral fluid hydration (3–4 L/day)</mark> especially in summer heat or mild illness.' },
      { key: 'B', text: 'Dress warmly in cold weather, avoid swimming in icy pools, and avoid high-altitude unpressurized flights or extreme strenuous exhaustion.' },
      { key: 'C', text: 'Stay up-to-date on <mark>pneumococcal, influenza, meningococcal, and COVID vaccines</mark> (functional asplenia increases lethal sepsis risk).' },
      { key: 'D', text: 'Take prescribed <mark>hydroxyurea</mark> consistently to boost protective fetal hemoglobin (HbF) and report fever ≥ 38.3°C immediately.' },
      { key: 'E', text: 'Restrict fluid intake strictly after 5 PM to prevent nocturnal bedwetting.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Autosplenectomy renders sickle-cell patients exquisitely vulnerable to encapsulated bacteria (<mark>pneumococcus</mark>—fever ≥ 38°C/101°F needs urgent ED evaluation); preventing hypoxia/dehydration/cold and taking <mark>hydroxyurea</mark> slashes crisis hospitalizations.',
    distractorAudit: {
      A: 'Correct Prevention: Prevents red cell sludging and hyperviscosity.',
      B: 'Correct Prevention: Prevents hypoxic/hypothermic microvascular vasoconstriction.',
      C: 'Correct Prevention: Infarcted spleens fail to clear encapsulated pathogens.',
      D: 'Correct Disease Modifier: Hydroxyurea elevates HbF (monitor WBC/platelets for bone marrow suppression!).',
      E: 'Dangerous Dehydration: Evening fluid restriction triggers overnight crises.'
    },
    masteryRule: 'Sickle Cell Prevention = High Hydration + Warmth + No High-Altitude Hypoxia + Vaccines (Asplenia!) + Hydroxyurea + Urgent Fever Check.'
  },
  {
    id: 'ms-hm-21',
    domains: ['hematology-immune'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which long-term <mark>immunocompromised neutropenia home precautions</mark> protect a chemotherapy survivor safely after discharge? (Select all that apply.)',
    cues: 'Neutropenic Home Teaching | <mark>ANC < 500 Food/Pet/Crowd Safety</mark>',
    options: [
      { key: 'A', text: 'Avoid changing cat litter boxes, cleaning bird cages, or digging bare-handed in garden soil (<mark>Toxoplasma/Aspergillus</mark>).' },
      { key: 'B', text: 'Eat thoroughly cooked meats/eggs, pasteurized juices, and peeled/cooked fruits—avoid raw salad bars, sushi, and soft unpasteurized cheeses.' },
      { key: 'C', text: 'Avoid crowded indoor venues and sick contacts; wash hands scrupulously and wear clean mask in clinic waiting rooms.' },
      { key: 'D', text: 'Receive live attenuated nasal influenza (FluMist) and live zoster vaccines immediately while ANC is 400.' },
      { key: 'E', text: 'Measure oral temperature whenever feeling chills or malaise and go to ED STAT if ≥ <mark>38.0°C (100.4°F)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Preventing fungal/parasitic environmental exposure, raw foodborne pathogens, and live-vaccine infection while escalating single low-grade fevers ≥ 38.0°C immediately keeps neutropenic clients alive.',
    distractorAudit: {
      A: 'Correct Ban: Litter and potting soil harbor lethal opportunistic fungi/parasites.',
      B: 'Correct Diet: Low-microbial food preparation blocks enteric bacteremia.',
      C: 'Correct Hygiene: Cuts community droplet and contact transmission.',
      D: 'Lethal Live-Vaccine Risk: Live attenuated viruses replicate uncontrollably in severe immunosuppression!',
      E: 'Correct Red Alert: 100.4°F (38.0°C) once = immediate ED sepsis evaluation.'
    },
    masteryRule: 'Neutropenia Home Rules: No Cat Litter/Soil/Flowers, Cook Thoroughly, NO Live Vaccines, Check Oral Temp Only → ≥ 100.4°F (38.0°C) = ED STAT!'
  },
  {
    id: 'ms-hm-22',
    domains: ['hematology-immune'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which laboratory and physical cues differentiate <mark>Iron-Deficiency Anemia</mark> from <mark>Vitamin B12 / Folate Deficiency</mark>? (Select all that apply.)',
    cues: 'Anemia Differential | <mark>Microcytic Ferritin vs Macrocytic MCV</mark>',
    options: [
      { key: 'A', text: 'Iron-deficiency produces <mark>low MCV (microcytic, pale hypochromic)</mark>, very <mark>low serum ferritin</mark>, spoon-shaped nails (koilonychia), and pica (craving ice/starch).' },
      { key: 'B', text: 'Vitamin B12 and Folate deficiencies both produce <mark>high MCV > 100 fL (macrocytic megaloblastic)</mark> RBCs.' },
      { key: 'C', text: 'Vitamin B12 deficiency uniquely causes symmetric glove-and-stocking <mark>neurologic paresthesias/ataxia</mark>, whereas Folate deficiency causes anemia WITHOUT nerve damage.' },
      { key: 'D', text: 'Oral iron absorption increases strongly when swallowed alongside calcium carbonate antacids.' },
      { key: 'E', text: 'Chronic occult GI bleed (colon polyp/ulcer) is a classic adult trigger for newly discovered iron-deficiency anemia.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Microcytic low-ferritin iron anemia (adult men/postmenopausal women → screen colonoscopy for GI bleed!) contrasts cleanly with macrocytic B12/Folate anemias (only B12 causes peripheral/spinal nerve degeneration).',
    distractorAudit: {
      A: 'Correct Iron Cues: Low MCV + low ferritin + pica + koilonychia.',
      B: 'Correct Megaloblastic Cue: Impaired DNA synthesis produces large immature ovalocytes (MCV > 100).',
      C: 'Correct Key Distinction: Folate has NO neuropathy; B12 causes demyelinating paresthesias.',
      D: 'Opposite Effect: Calcium/antacids block iron uptake (Vitamin C boosts it).',
      E: 'Correct Clinical Workup: Occult colorectal/gastric bleed must always be excluded in adult iron deficiency.'
    },
    masteryRule: 'Microcytic (↓MCV/↓Ferritin + Pica) = Iron Deficiency (Screen Adult GI Bleed); Macrocytic (↑MCV) = B12 (w/ Neuropathy) vs Folate (No Neuropathy).'
  },
  {
    id: 'ms-hm-23',
    domains: ['hematology-immune'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>multiple myeloma</mark> presents with severe thoracic spine pain, fatigue, serum calcium 12.6 mg/dL, and elevated urine Bence Jones proteins. Which safety interventions protect kidneys and fragile bones? (Select all that apply.)',
    cues: 'Multiple Myeloma Care | <mark>Avoid Pathologic Fractures + Hydrate Kidneys</mark>',
    options: [
      { key: 'A', text: 'Encourage generous <mark>hydration (2.5–3 L/day)</mark> to flush hypercalcemia and prevent Bence Jones renal tubule precipitation.' },
      { key: 'B', text: 'Use extreme gentleness during turning (log-rolling / lift devices), avoiding heavy lifting to prevent <mark>pathologic fractures</mark>.' },
      { key: 'C', text: 'Perform sudden aggressive manual chiropractic spinal manipulation to relieve back stiffness.' },
      { key: 'D', text: 'Monitor closely for new leg weakness or loss of bowel/bladder control (<mark>spinal cord compression</mark> emergency).' },
      { key: 'E', text: 'Administer ordered bisphosphonates (zoledronic acid) and monitor renal function/infections closely.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Punchedd-out osteolytic bone lesions shatter easily under rough handling or sudden vertebral collapse (cord compression!), while heavy hydration prevents light-chain AKI.',
    distractorAudit: {
      A: 'Correct Renal Shield: Clears hypercalcemia and myeloma proteins.',
      B: 'Correct Bone Safety: Gentle support prevents spontaneous fractures.',
      C: 'Catastrophic Fracture Hazard: Spinal manipulation snaps osteolytic vertebrae into paralysis.',
      D: 'Correct Neuro Alert: Acute cord compression requires STAT MRI + IV dexamethasone.',
      E: 'Correct Therapy: Bisphosphonates curb osteoclast bone lysis and hypercalcemia.'
    },
    masteryRule: 'Multiple Myeloma ("CRAB": High Calcium, Renal Failure, Anemia, Bone Lytic Fractures) = High Hydration + Gentle Handling (No Heavy Lift) + Watch Cord Compression!'
  },

  // ==================== DOMAIN 15: endocrine (15 Single + 4 SATA = 19 new; +7 existing = 26 total) ====================
  {
    id: 'ms-en-01',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An alert client with type 1 diabetes is sweating profusely, trembling, and has a bedside capillary blood glucose of <mark>51 mg/dL</mark>. What is the FIRST priority intervention using the <mark>15/15 rule</mark>?',
    cues: 'Conscious Hypoglycemia | <mark>Alert + BG 51 mg/dL</mark>',
    options: [
      { key: 'A', text: 'Administer 2 units of subcutaneous regular insulin to balance rebound.' },
      { key: 'B', text: '<mark>Give 15 g of fast-acting simple carbohydrate orally (4 oz orange juice or 3–4 glucose tablets), recheck BG in 15 minutes</mark>, and repeat if still < 70 mg/dL.' },
      { key: 'C', text: 'Serve a rich chocolate fudge brownie paired with a high-fat peanut butter sandwich first.' },
      { key: 'D', text: 'Wait 45 minutes until the lunch tray arrives.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Alert clients with <mark>BG < 70 mg/dL</mark> require immediate oral <mark>15 g simple rapid sugar</mark> (fat/protein in chocolate slows gastric emptying dangerously!), recheck in 15 min, then follow with complex carb/protein snack once > 70.',
    distractorAudit: {
      A: 'Fatal Hypoglycemic Coma: Insulin drops 51 mg/dL into fatal neuroglycopenia.',
      B: 'Correct 15/15 Rule: Fast pure sugar raises BG swiftly without fat delay.',
      C: 'Delayed Absorption Trap: Fats in chocolate and peanut butter slow glucose absorption.',
      D: 'Brain Injury Risk: Never delay treating BG 51.'
    },
    masteryRule: 'Hypoglycemia < 70 mg/dL: Alert = 15 g Juice/Glucose Tabs → Recheck 15 Min (Follow w/ Complex Carb/Protein); Unresponsive/No Swallow = D50W IV Push or Glucagon IM!'
  },
  {
    id: 'ms-en-02',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A medical nurse finds a diabetic client <mark>unresponsive and diaphoretic with shallow snoring respirations and a glucometer reading of 34 mg/dL</mark>. No IV catheter is patent yet. What is the safest immediate action?',
    cues: 'Unconscious Hypoglycemia Without IV | <mark>BG 34 + Obtunded + No IV</mark>',
    options: [
      { key: 'A', text: 'Pour 4 oz of warm apple juice slowly into the client’s mouth.' },
      { key: 'B', text: '<mark>Administer prescribed IM/SubQ Glucagon 1 mg (or intranasal glucagon), turn client onto their side (recovery position)</mark>, and establish IV access.' },
      { key: 'C', text: 'Administer Regular Insulin 10 units intramuscularly.' },
      { key: 'D', text: 'Elevate foot of bed and recheck in 30 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'NEVER put liquids or glucose gel orally into an unconscious/non-swallowing client (fatal aspiration); give <mark>IM/Intranasal Glucagon</mark> immediately (or <mark>IV Dextrose 50% in water</mark> if IV is patent) and place lateral in case glucagon triggers rebound vomiting.',
    distractorAudit: {
      A: 'Aspiration Drowning: Unconscious throats lack gag protection.',
      B: 'Correct Rescue: Glucagon mobilizes liver glycogen immediately; lateral recovery protects against post-glucagon emesis.',
      C: 'Lethal Error: Insulin worsens fatal hypoglycemia.',
      D: 'Fatal Delay: Severe brain damage progresses rapidly at BG 34.'
    },
    masteryRule: 'Unconscious Hypoglycemia (<70): Have IV → D50W IV Push; No IV → IM/Intranasal Glucagon + Side-Lying (Vomiting Risk Once Awakening!).'
  },
  {
    id: 'ms-en-03',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A nurse injects <mark>insulin lispro (Humalog) 10 units SubQ at 0745</mark>. At 0805, hospital kitchen delivery cancels the breakfast cart due to an elevator outage until 0915. What emergency problem occurs if unaddressed?',
    cues: 'Rapid-Acting Insulin Kinetics | <mark>Lispro Onset 15 Min • Peak 30–90 Min</mark>',
    options: [
      { key: 'A', text: 'No issue—rapid insulin doesn’t peak until 8 hours later.' },
      { key: 'B', text: '<mark>Severe rapid-onset hypoglycemia</mark> peaking during the fasting window; bring immediate carbohydrates/snack trays to the client immediately and monitor BG closely.' },
      { key: 'C', text: 'Diabetic ketoacidosis.' },
      { key: 'D', text: 'Immediate hyperosmolar coma.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Rapid-acting insulins (Lispro, Aspart, Glulisine)</mark> begin lowering glucose in <mark>15 minutes and peak in 30–90 minutes</mark>; NEVER inject until the food tray is physically at bedside!',
    distractorAudit: {
      A: 'Kinetics Trap: 8-hour peak describes intermediate NPH (peaks 4–12h), not rapid Lispro.',
      B: 'Correct Rescue: Provide immediate meal replacement carbs within 15 minutes of Lispro injection.',
      C: 'Opposite State: Insulin clears ketones; lack of food drops BG.',
      D: 'Opposite State: Glucose crashes low.'
    },
    masteryRule: 'Insulin Peaks: Rapid (Lispro/Aspart) Onset 15m/Peak 1–2h (Food In Room First!); Short (Regular) Peak 2–4h; NPH Peak 4–12h; Glargine NO Peak!'
  },
  {
    id: 'ms-en-04',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Compare <mark>Diabetic Ketoacidosis (DKA)</mark> vs. <mark>Hyperosmolar Hyperglycemic State (HHS)</mark>: which clinical triad uniquely defines <mark>DKA</mark>?',
    cues: 'DKA vs HHS Differential | <mark>Type 1 Ketosis + Acidosis vs Type 2 Extreme Hyperosmolarity</mark>',
    options: [
      { key: 'A', text: 'Blood glucose 950 mg/dL, serum pH 7.38, absent urine/serum ketones.' },
      { key: 'B', text: '<mark>Blood glucose 380–550 mg/dL, arterial pH < 7.30 with low HCO3- (<15), positive blood/urine ketones, fruity acetone breath, and deep rapid Kussmaul breathing</mark>.' },
      { key: 'C', text: 'Blood glucose 45 mg/dL with elevated serum sodium 160.' },
      { key: 'D', text: 'Severe fluid overload with crackles and low osmolarity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Total insulin absence in Type 1 DM breaks down fat into acidic ketone bodies (<mark>pH < 7.30 + ketones + Kussmaul compensation + fruity breath</mark>), whereas residual insulin in Type 2 HHS stops ketogenesis while driving massive <mark>hyperglycemia (> 600–1,000+ mg/dL) and extreme osmotic dehydration</mark>.',
    distractorAudit: {
      A: 'HHS Profile: BG > 600, normal pH (> 7.30), absent ketones = HHS.',
      B: 'Correct DKA Profile: Ketoacidosis + Kussmaul breathing + moderate-high BG.',
      C: 'Hypoglycemia Trap: Wrong direction.',
      D: 'Opposite Volume Status: Both DKA and HHS cause massive osmotic polyuria dehydration.'
    },
    masteryRule: 'DKA = Type 1, Acidosis (pH < 7.30), Positive Ketones, Kussmaul, Fruity Breath (BG ~300–600); HHS = Type 2, BG > 600–1000, NO Ketones/Acidosis, Severe Neuro Dehydration.'
  },
  {
    id: 'ms-en-05',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ED client in <mark>DKA (BG 540 mg/dL, pH 7.18, BP 84/52)</mark> has initial labs returning <mark>serum potassium 2.9 mEq/L</mark>. The provider already ordered "0.9% NS 1,000 mL bolus + Regular Insulin IV drip 0.1 units/kg/hr." What MUST the nurse do BEFORE starting the IV insulin drip?',
    cues: 'DKA Potassium-First Law | <mark>K+ 2.9 mEq/L Before Insulin Drip</mark>',
    options: [
      { key: 'A', text: 'Start the Regular Insulin drip immediately at double rate to clear ketones faster.' },
      { key: 'B', text: '<mark>Infuse 0.9% NS bolus first, HOLD starting the IV Insulin drip temporarily, and call MD STAT for IV Potassium Chloride replacement</mark> until K+ ≥ 3.3 mEq/L.' },
      { key: 'C', text: 'Give IV insulin plus oral kayexalate.' },
      { key: 'D', text: 'Switch fluids immediately to D50W.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Insulin drives glucose AND extracellular potassium rapidly <mark>inside cells</mark>; starting an insulin drip when serum K+ is <mark>< 3.3 mEq/L</mark> crashes K+ under 2.0 and causes instant <mark>lethal V-Fib cardiac arrest</mark>!',
    distractorAudit: {
      A: 'Fatal Arrhythmia: Starting insulin at K+ 2.9 precipitates lethal hypokalemic arrest.',
      B: 'Correct ICU Law: 1) Resuscitate NS fluids, 2) Replace K+ if < 3.3 BEFORE starting insulin drip, 3) Monitor K+ q1–2h.',
      C: 'Double Hypokalemia Trap: Binder lowers K+ even worse.',
      D: 'Premature Dextrose: Add D5 0.45% NS ONLY later when BG drops down to ≤ 200–250 mg/dL while closing anion gap.'
    },
    masteryRule: 'DKA Treatment Order: 1) 0.9% NS Bolus → 2) Check K+! HOLD Insulin if K+ < 3.3 & Replace First → 3) Start Regular Insulin IV Drip → 4) Add D5 When BG Drops ≤ 200–250.'
  },
  {
    id: 'ms-en-06',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with poorly controlled diabetes exhibits a <mark>3 AM blood glucose of 48 mg/dL followed by a sharp 7 AM fasting blood glucose spike to 290 mg/dL</mark>. How should the nurse distinguish <mark>Somogyi Effect</mark> from <mark>Dawn Phenomenon</mark>?',
    cues: 'Morning Hyperglycemia Causes | <mark>0300 Hypoglycemia (48) → 0700 Rebound (290)</mark>',
    options: [
      { key: 'A', text: 'Dawn phenomenon: treat by raising bedtime NPH dose higher tonight.' },
      { key: 'B', text: '<mark>Somogyi Effect (nocturnal hypoglycemia triggering counter-regulatory epinephrine/glucagon rebound)</mark> → LOWER bedtime insulin dose or add protein bedtime snack.' },
      { key: 'C', text: 'Both require aggressively doubling evening regular insulin.' },
      { key: 'D', text: 'Client secretly ate a full cake at 6:55 AM.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Check 2–3 AM fingerstick: if BG <mark>crashes low at 0300 (< 70 mg/dL)</mark> then rebounds high at 0700, it’s <mark>Somogyi rebound</mark> (reduce evening insulin!). If BG stays normal/climbs smoothly overnight without crashing low due to morning cortisol/GH surge, it’s <mark>Dawn Phenomenon</mark> (increase/adjust evening insulin timing).',
    distractorAudit: {
      A: 'Fatal Somogyi Trap: Raising evening insulin drives 3 AM BG 48 even lower into coma!',
      B: 'Correct Physiology: 0300 dip = Somogyi → reduce evening dose or adjust bedtime snack.',
      C: 'Fatal Mistake: Doubling worsens nocturnal seizures.',
      D: 'Unproven Bias: 0300 documented hypoglycemia explains physiological hormone rebound.'
    },
    masteryRule: 'Check 0200–0300 AM Blood Glucose! Low at 3 AM + High at 7 AM = Somogyi (Decrease Bedtime Insulin); Steady Climb w/ No Low = Dawn Phenomenon (Increase Evening Insulin).'
  },
  {
    id: 'ms-en-07',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older client with <mark>long-standing hypothyroidism</mark> who stopped taking levothyroxine for months is admitted unconscious with <mark>temp 34.4°C (93.9°F), HR 40 bpm, BP 78/44 mmHg, RR 8/min, hyponatremia, and facial myxedema puffiness</mark>. What is the PRIORITY sequence?',
    cues: 'Myxedema Coma Emergency | <mark>Hypothermia + Bradycardia + Hypoventilation + Hypotension</mark>',
    options: [
      { key: 'A', text: 'Give oral levothyroxine crushed down NG tube and wrap under high electric heat blanket.' },
      { key: 'B', text: '<mark>Secure airway/mechanical ventilation, infuse cautious isotonic fluids + IV Hydrocortisone (cover adrenal insufficiency) + IV Levothyroxine, and rewarm gradually with warm blankets</mark>.' },
      { key: 'C', text: 'Infuse rapid 2 L cold saline and give IV morphine for shivering.' },
      { key: 'D', text: 'Apply cold ice packs to correct hyponatremia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Myxedema coma</mark> causes fatal respiratory acidosis, bradycardia, shock, and coma; preserve airway/ventilation first, give <mark>IV levothyroxine + IV hydrocortisone</mark>, and <mark>warm gently (avoid electric external vasodilating heat pads</mark> that crash hypotension worse!).',
    distractorAudit: {
      A: 'Double Trap: Gut absorption fails in ileus coma, and electric heat pads cause peripheral vasodilation shock.',
      B: 'Correct Rescue: Airway → IV Levothyroxine + Hydrocortisone + Passive Warm Blankets.',
      C: 'Fatal Mistake: Cold fluid and opioids hasten respiratory arrest.',
      D: 'Harmful Cold: Cooling a 34.4°C hypothermic client kills.'
    },
    masteryRule: 'Myxedema Coma = Airway/Ventilation + IV Levothyroxine + IV Hydrocortisone + Gradual Passive Warming (NEVER Fast External Heat).'
  },
  {
    id: 'ms-en-08',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which bedside emergency equipment MUST be stationed immediately beside the bed of a client returning to the floor 2 hours after a <mark>total thyroidectomy</mark>?',
    cues: 'Post-Thyroidectomy Airway Safety | <mark>Hematoma Compression • RLN Injury • Tetany</mark>',
    options: [
      { key: 'A', text: 'Chest tube insertion tray and extra Foley kit.' },
      { key: 'B', text: '<mark>Emergency tracheostomy tray, suction, oxygen, and IV Calcium Gluconate</mark> (plus regular neck/behind-pillow bleeding checks).' },
      { key: 'C', text: 'High-heat hypothermia pads and continuous bladder irrigation.' },
      { key: 'D', text: 'Two liters of oral tap water and soft diet.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Post-thyroidectomy risks two rapid airway catastrophes: <mark>expanding neck hematoma</mark> choking the trachea (blood drains behind the neck pillow!) and <mark>hypocalcemic laryngeal tetany/stridor</mark>—keep <mark>trach tray + O2 + suction + IV Calcium Gluconate</mark> ready at bedside and support neck in semi-Fowler.',
    distractorAudit: {
      A: 'Wrong Procedure: Thoracic drainage doesn’t treat tracheal hematoma.',
      B: 'Correct Readiness: Addresses both tracheal hematoma compression and parathyroid hypocalcemia.',
      C: 'Irrelevant Equipment: Used in hypothermia/TURP.',
      D: 'Vocal Cord Check First: Verify swallow/voice (avoid hoarseness testing only vs persistent breathy aphonia RLN palsy).'
    },
    masteryRule: 'Post-Thyroidectomy Bedside Gear = Tracheostomy Tray + Suction + O2 + IV Calcium Gluconate + Check Behind Neck for Hidden Blood Pooling!'
  },
  {
    id: 'ms-en-09',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following traumatic brain injury, a neuro-ICU client suddenly excretes <mark>950 mL/hr of crystal-clear, colorless urine with specific gravity 1.002, serum sodium rising to 156 mEq/L, and extreme thirst</mark>. What pituitary imbalance occurred and what drug fixes it?',
    cues: 'Posterior Pituitary Excess vs Deficit | <mark>Polyuria + SG 1.002 + High Na+ 156</mark>',
    options: [
      { key: 'A', text: 'SIADH — enforce strict 800 mL/day fluid restriction.' },
      { key: 'B', text: '<mark>Diabetes Insipidus (DI — missing ADH)</mark> — monitor hourly I&O/weights, replace hypotonic/IV fluids, and administer <mark>Desmopressin (DDAVP) or IV Vasopressin</mark>.' },
      { key: 'C', text: 'Addisonian crisis — give hydrocortisone and restrict water.' },
      { key: 'D', text: 'DKA — infuse IV regular insulin immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>"DI = Dry Inside"</mark> (missing ADH): massive dilute polyuria (<mark>UOP > 250–1,000 mL/hr, SG < 1.005</mark>) dehydrates the brain, spiking <mark>serum Na+ > 145–155</mark>. Replace missing ADH using <mark>Desmopressin (DDAVP)</mark>!',
    distractorAudit: {
      A: 'Fatal Opposite Trap: SIADH causes LOW urine output, dark concentrated SG > 1.030, and LOW Na+ (< 135)—fluid restricting a DI patient causes fatal hypernatremic dehydration!',
      B: 'Correct Match: Missing ADH → Massive dilute output + High Na+ → Desmopressin + fluid match.',
      C: 'Opposite Electrolytes: Addison drops Na+ low.',
      D: 'No Ketones/Glucose Mentioned: SG 1.002 watery dilute urine without glycosuria matches DI.'
    },
    masteryRule: 'DI ("Dry Inside": Low ADH) = High Dilute UOP (SG <1.005) + High Na+ (>145) → Give Fluids + Desmopressin; SIADH ("Soaked Inside": High ADH) = Low Concentr. UOP + Low Na+ (<135) → Restrict Fluids + 3% NaCl!'
  },
  {
    id: 'ms-en-10',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which classic physical features distinguish <mark>Cushing Syndrome (chronic cortisol excess)</mark> from Addison disease?',
    cues: 'Adrenal Cortex Profiles | <mark>Excess Glucocorticoid/Mineralocorticoid</mark>',
    options: [
      { key: 'A', text: 'Hypotension, bronze skin hyperpigmentation, weight loss, hyponatremia, and hyperkalemia.' },
      { key: 'B', text: '<mark>Moon face, buffalo hump (cervicodorsal fat pad), truncal obesity with thin spindly limbs, purple abdominal striae, hyperglycemia, HTN, hypokalemia, and infection/skin fragility</mark>.' },
      { key: 'C', text: 'Extreme weight loss with tachycardia and exophthalmos.' },
      { key: 'D', text: 'Periorbital edema, bradycardia, and cold intolerance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Excess cortisol breaks down peripheral limb protein/collagen (thin arms/legs, easy bruising, striae), redistributes central fat (moon face, buffalo hump), spikes blood glucose and BP, wastes K+, and blunts immunity.',
    distractorAudit: {
      A: 'Addison Disease Trap: Bronze skin + hypotension + ↓Na+/↑K+ = adrenal insufficiency.',
      B: 'Correct Cushing Cluster: Central obesity/thin limbs + purple striae + ↑Glucose + ↑BP + ↑Na+/↓K+.',
      C: 'Graves Hyperthyroidism: Exophthalmos and weight loss.',
      D: 'Hypothyroidism Trap: Cold intolerance and bradycardia.'
    },
    masteryRule: 'Cushing ("Puffed Up & Sugary") = Moon Face, Buffalo Hump, Purple Striae, Thin Arms, ↑BG, ↑BP, ↑Na, ↓K, High Infection Risk; Addison = Low BP, Bronze Skin, ↓Na, ↑K, ↓BG!'
  },
  {
    id: 'ms-en-11',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client diagnosed with <mark>pheochromocytoma (adrenal medulla catecholamine tumor)</mark> awaits surgical resection with <mark>BP 206/118 mmHg, HR 128 bpm, pounding headache, and profuse sweating</mark>. Which physical exam or medication rule is CRITICAL?',
    cues: 'Pheochromocytoma Crisis Guard | <mark>NEVER Palpate Abdomen + Alpha Before Beta</mark>',
    options: [
      { key: 'A', text: 'Palpate deep right/left flank tightly to assess tumor size every shift.' },
      { key: 'B', text: '<mark>NEVER palpate the abdomen</mark> (triggers lethal catecholamine storm), keep calm dark quiet environment, and give <mark>alpha-blocker (phenoxybenzamine/phentolamine) BEFORE beta-blockade</mark>.' },
      { key: 'C', text: 'Administer unopposed propranolol beta-blocker monotherapy immediately.' },
      { key: 'D', text: 'Offer caffeinated dark coffee daily and elevate HOB flat.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pressing the abdomen squeezes massive epinephrine/norepinephrine dumps into blood (<mark>hypertensive stroke</mark>). Giving an unopposed beta-blocker leaves alpha vasoconstriction raging unchallenged (<mark>paradoxical BP surge</mark>), so always block <mark>alpha FIRST, beta SECOND</mark>.',
    distractorAudit: {
      A: 'Fatal Trigger: Deep abdominal palpation precipitates hypertensive crisis.',
      B: 'Correct Safety Protocol: Zero palpation + Alpha-blockade first → then Beta-blockade + avoid caffeine/smoking/straining.',
      C: 'Paradoxical Storm: Unopposed beta-blockade leaves alpha receptors constricting violently.',
      D: 'Sympathetic Trigger: Caffeine/tyramine provoke catecholamine surges.'
    },
    masteryRule: 'Pheochromocytoma (5 Hs: HTN, Headache, Hyperhidrosis, Hypermetabolism, Hyperglycemia) = NO Abdominal Palpation + Alpha-Blocker FIRST Before Beta-Blocker!'
  },
  {
    id: 'ms-en-12',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>Graves hyperthyroidism</mark> taking <mark>Propylthiouracil (PTU) or Methimazole</mark> calls the outpatient clinic reporting <mark>a new sudden sore throat and fever 38.4°C (101.2°F)</mark>. What is the nurse’s PRIORITY instruction?',
    cues: 'Antithyroid Drug Toxicity | <mark>Sore Throat + Fever on PTU/Methimazole</mark>',
    options: [
      { key: 'A', text: '"Gargle warm salt water and continue taking your morning thyroid doses normally."' },
      { key: 'B', text: '<mark>"Hold your next dose and come in IMMEDIATELY today for a STAT CBC with white-cell differential to rule out fatal drug-induced agranulocytosis."</mark>' },
      { key: 'C', text: '"Double the PTU dose for 3 days so thyroid storm cannot start."' },
      { key: 'D', text: '"Take aspirin 650 mg every 4 hours for sore throat."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Thionamides (<mark>PTU & Methimazole</mark>) carry a rare lethal risk of <mark>agranulocytosis (granulocyte/neutrophil destruction)</mark>, presenting classically as <mark>sore throat + fever</mark>; verify WBC/ANC immediately before continuing!',
    distractorAudit: {
      A: 'Fatal Delay: Missing agranulocytosis progresses rapidly into overwhelming sepsis.',
      B: 'Correct Priority: Immediate hold + STAT CBC/ANC check.',
      C: 'Toxic Overdose: Increases marrow suppression.',
      D: 'Thyroid Storm Hazard: Never use aspirin in Graves/hyperthyroidism (displaces T4).'
    },
    masteryRule: 'PTU / Methimazole Red Alert = Sore Throat or Fever → Hold Dose & STAT WBC/CBC (Rule Out Agranulocytosis)!'
  },
  {
    id: 'ms-en-13',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which laboratory measurement evaluates the <mark>long-term glycemic control</mark> of a client with diabetes over the preceding <mark>2 to 3 months</mark>?',
    cues: 'Long-Term Diabetic Target | <mark>HbA1c 120-Day RBC Span</mark>',
    options: [
      { key: 'A', text: 'Random postprandial fingerstick capillary glucose.' },
      { key: 'B', text: '<mark>Glycosylated Hemoglobin (HbA1c — target < 6.5%–7.0% for most nonpregnant adults)</mark>.' },
      { key: 'C', text: 'Fasting morning urine dipstick ketone strip.' },
      { key: 'D', text: '2-hour oral glucose tolerance value.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Glucose binds irreversibly onto hemoglobin inside circulating red blood cells (lifespan ~120 days), giving an objective <mark>2–3 month average glycemic profile</mark> resistant to 1-day fasting tricks.',
    distractorAudit: {
      A: 'Snapshot Only: Reflects only the past few hours.',
      B: 'Correct Gold Standard: HbA1c < 7.0% lowers microvascular retinopathy/nephropathy complications sharply.',
      C: 'Acute Stress/DKA: Ketones don’t measure 90-day baseline.',
      D: 'Diagnostic Screening: OGTT diagnoses GDM/diabetes acutely.'
    },
    masteryRule: 'HbA1c = 2–3 Month Glucose Average (Goal < 7.0%; ≥ 6.5% = Diabetes Diagnosis).'
  },
  {
    id: 'ms-en-14',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>radioactive iodine (I-131)</mark> therapy given orally to ablate overactive Graves thyroid tissue, what discharge teaching protects household members from unsealed radiation?',
    cues: 'Unsealed Radiation Precautions (I-131) | <mark>Bodily Fluids & Toilet Flushing</mark>',
    options: [
      { key: 'A', text: 'Share utensils, towels, and sleep closely with infants immediately tonight since half-life is 1 hour.' },
      { key: 'B', text: '<mark>Flush toilet TWICE after every void, sleep alone/keep 6 ft distance initially, launder clothes/towels separately, use disposable/separate utensils, and avoid pregnant women/children</mark> for prescribed days.' },
      { key: 'C', text: 'Collect urine cleanly in bedside glass jars permanently.' },
      { key: 'D', text: 'Start breast-feeding immediately after swallowing the pill.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unlike sealed cervical implants, oral <mark>I-131 is UNSEALED systemic radiation</mark> excreted in <mark>urine, saliva, sweat, and breast milk</mark>, requiring double-flushing toilets, separated linens/utensils, and strict avoidance of infants/pregnancy.',
    distractorAudit: {
      A: 'Fetal/Pediatric Thyroid Hazard: Infants absorb excreted I-131 causing lifelong cretinism/cancer.',
      B: 'Correct Safeguards: Prevents salivary/urinary radioactive exposure.',
      C: 'Spill Hazard: Double-flushing safely dilutes renal excretion.',
      D: 'Contraindicated: Breastfeeding must stop cleanly before I-131.'
    },
    masteryRule: 'Oral Radioactive I-131 (Unsealed Radiation) = Flush Toilet 2×, Separate Utensils/Laundry, Sleep Alone, Zero Kids/Pregnant Exposure (Monitor Post-Ablation Hypothyroidism!).'
  },
  {
    id: 'ms-en-15',
    domains: ['endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with type 1 diabetes calls the clinic during a viral gastroenteritis episode asking whether to <mark>skip morning insulin completely because they cannot keep solid breakfast down</mark>. What is the PRIORITY "Sick-Day Rule"?',
    cues: 'Diabetes Sick-Day Rules | <mark>Stress Hormones Spike BG + Ketone Risk Even NPO!</mark>',
    options: [
      { key: 'A', text: '"Skip ALL insulin anytime you are sick or eating lightly."' },
      { key: 'B', text: '<mark>"NEVER omit scheduled basal/maintenance insulin; check capillary BG & urine ketones every 3–4 hours, drink carb/electrolyte fluids every hour, and call provider if BG > 250–300, moderate ketones, or persistent vomiting."</mark>' },
      { key: 'C', text: '"Exercise vigorously for 45 minutes to burn excess ketone acid."' },
      { key: 'D', text: '"Stop checking blood glucose until your appetite fully returns."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Illness cortisol/epinephrine surges trigger hepatic glucose dumping and severe <mark>DKA even while fasting</mark>; NEVER stop basal insulin during sickness, check glucose/ketones q3–4h, sip electrolyte fluids, and notify MD if moderate/large ketones appear.',
    distractorAudit: {
      A: 'Fastest Path to DKA: Omitting basal insulin during viral illness precipitates DKA rapidly.',
      B: 'Correct Sick-Day Protocol: Prevents dehydration and ketoacidosis safely.',
      C: 'Worsens Ketogenesis: Exercising while BG > 250 with ketones worsens DKA acidosis!',
      D: 'Blind Hazard: Illness triggers unpredictable glycemic swings.'
    },
    masteryRule: 'Diabetes Sick-Day Rules: NEVER Skip Basal Insulin! Check BG & Ketones q3–4h + Hydrate + Avoid Exercise if Ketones Positive!'
  },
  {
    id: 'ms-en-16',
    domains: ['endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Identify all expected <mark>classic microvascular and macrovascular chronic complications of uncontrolled diabetes mellitus</mark> requiring proactive nursing screening. (Select all that apply.)',
    cues: 'Long-Term Diabetes Screening | <mark>Retinopathy • Nephropathy • Neuropathy • CAD</mark>',
    options: [
      { key: 'A', text: 'Diabetic <mark>nephropathy</mark> (screen annual urine <mark>microalbumin-to-creatinine ratio</mark> + serum creatinine/eGFR).' },
      { key: 'B', text: 'Diabetic <mark>retinopathy</mark> (annual dilated fundoscopic eye exam — leading cause of adult blindness).' },
      { key: 'C', text: 'Peripheral sensory <mark>neuropathy & gastroparesis</mark> (annual 10-g monofilament foot exam, early satiety).' },
      { key: 'D', text: 'Accelerated coronary/peripheral atherosclerosis (silent MI without chest pain due to autonomic neuropathy!).' },
      { key: 'E', text: 'Autoimmune destruction of bone marrow platelets directly caused by insulin glargine.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Chronic hyperglycemia glycosylates basement membranes and small nerves, driving eye/kidney/foot/gut damage plus high silent myocardial infarction risk.',
    distractorAudit: {
      A: 'Correct Screen: Microalbuminuria detects earliest diabetic kidney disease before BUN/Cr rises (ACEi/ARB protects!).',
      B: 'Correct Screen: Prevents irreversible retinal neovascular blindness.',
      C: 'Correct Screen: Monofilament loss predicts painless foot ulcerations.',
      D: 'Correct Cardiac Alert: Diabetic cardiac neuropathy can make MI present solely as nausea, fatigue, or dyspnea!',
      E: 'False Claim: Glargine does not cause bone-marrow thrombocytopenia.'
    },
    masteryRule: 'Diabetic Micro/Macro Screening: Annual Dilated Eye, Annual Urine Microalbumin, Monofilament Foot Exam Daily Check, Silent MI Vigilance!'
  },
  {
    id: 'ms-en-17',
    domains: ['endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When teaching self-injection rotation and skin preparation for <mark>daily subcutaneous insulin</mark>, which instructions are accurate? (Select all that apply.)',
    cues: 'SubQ Insulin Technique | <mark>Abdomen Fastest Absorption • Site Rotation</mark>',
    options: [
      { key: 'A', text: '<mark>Rotate sites systematically 1 inch apart within the SAME anatomical region</mark> (e.g., all abdominal quadrants) until finished before moving to thighs/arms.' },
      { key: 'B', text: 'Know that <mark>abdomen (≥ 2 inches from umbilicus) absorbs fastest</mark>, followed by posterior upper arm, thigh, and buttocks.' },
      { key: 'C', text: 'Keep unopened extra insulin vials/pens refrigerated (36°–46°F; NEVER freeze!), while active in-use vials/pens stay comfortable at room temp for ~28 days.' },
      { key: 'D', text: 'Massage the injected insulin site vigorously right after withdrawing needle to spread peak faster.' },
      { key: 'E', text: 'Avoid injecting into lipohypertrophy lumps, bruises, or actively exercised muscles right before running.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Rotating 1 inch apart within the same region preserves consistent daily absorption kinetics (<mark>abdomen fastest</mark>); avoiding lipohypertrophy lumps, freezing, and vigorous massage prevents erratic hypoglycemic crashes.',
    distractorAudit: {
      A: 'Correct Pattern: Intra-region rotation stabilizes day-to-day uptake; avoid jumping daily between abdomen and leg.',
      B: 'Correct Gradient: Abdomen fastest → Arm → Thigh → Buttock slowest.',
      C: 'Correct Storage: Unopened cold, active room-temp reduces stinging.',
      D: 'Erratic Surge Hazard: Massaging (or injecting into running legs pre-jog) dumps insulin far too fast.',
      E: 'Correct Rule: Lipohypertrophy blocks predictable insulin uptake.'
    },
    masteryRule: 'Insulin Sites: Abdomen Fastest; Rotate 1 Inch Inside Same Region; Unopened Fridge (No Freeze) / In-Use Room Temp ~28 Days; NEVER Massage.'
  },
  {
    id: 'ms-en-18',
    domains: ['endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which symptoms match <mark>hyperthyroidism (Graves disease)</mark> vs. <mark>hypothyroidism</mark>? (Select all accurate <mark>hyperthyroid</mark> findings.)',
    cues: 'Thyroid Metabolic Extreme | <mark>High T3/T4 + Suppressed TSH</mark>',
    options: [
      { key: 'A', text: '<mark>Heat intolerance, diaphoresis, weight loss despite voracious appetite, fine hand tremors, and tachycardia/palpitations</mark>.' },
      { key: 'B', text: '<mark>Exophthalmos (protruding eyes unable to close fully)</mark> requiring artificial tears and taped eyelid protection at night.' },
      { key: 'C', text: '<mark>Suppressed low TSH with elevated free T4 and T3</mark>.' },
      { key: 'D', text: 'Extreme cold intolerance, weight gain, constipation, coarse dry hair, and bradycardia.' },
      { key: 'E', text: 'Hyperactive diarrhea and insomnia.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Excess thyroid hormone accelerates basal metabolism globally: high heart rate, heat intolerance, diarrhea, tremors, weight loss, negative feedback <mark>low TSH + high free T4</mark>, and autoimmune <mark>exophthalmos</mark> needing corneal lubrication.',
    distractorAudit: {
      A: 'Correct Hyperthyroid: Classic hypermetabolic sympathetic picture.',
      B: 'Correct Graves Feature: Protect dry corneas via dark glasses, head elevation, and artificial tears/ointment.',
      C: 'Correct Feedback Labs: Pituitary shuts off TSH when thyroid hormones flood high.',
      D: 'Opposite Hypothyroid: Slow metabolism = cold intolerance, weight gain, constipation, bradycardia, high TSH.',
      E: 'Correct Hyperthyroid: Hyper-motile gut and CNS wakefulness.'
    },
    masteryRule: 'Hyperthyroid = Fast Everything + Heat Intolerance + Exophthalmos + ↓TSH/↑T4; Hypothyroid = Slow Everything + Cold Intolerance + ↑TSH/↓T4.'
  },
  {
    id: 'ms-en-19',
    domains: ['endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>SIADH secondary to small-cell lung cancer</mark> has serum sodium <mark>123 mEq/L</mark>. Which safe nursing interventions treat SIADH effectively? (Select all that apply.)',
    cues: 'SIADH Nursing Bundle | <mark>Fluid Restriction • Seizure Safety • Tolvaptan/Demeclocycline</mark>',
    options: [
      { key: 'A', text: '<mark>Strict fluid restriction (often 800–1,000 mL/day total)</mark> including oral ice chips and IV KVO pacing.' },
      { key: 'B', text: '<mark>Implement seizure precautions</mark> (low bed, padded side rails, suction, O2) and hourly neuro checks for headache/confusion.' },
      { key: 'C', text: 'Encourage high-sodium oral diet (or cautiously monitor ordered IV hypertonic saline if Na < 120 w/ neuro signs) and daily weights.' },
      { key: 'D', text: 'Offer unrestricted pitchers of free iced water to dilute thick blood.' },
      { key: 'E', text: 'Administer ordered vasopressin receptor antagonist (<mark>tolvaptan</mark>) or <mark>demeclocycline</mark> while checking serum Na+ closely to avoid rapid rise > 8–10 mEq/24h.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Excess ADH traps pure free water, swelling neurons; restrict water intake strictly, monitor seizure status, replace sodium carefully without rapid ODS overcorrection, and block ADH receptors via tolvaptan/demeclocycline.',
    distractorAudit: {
      A: 'Correct Foundation: Cuts dilutional water expansion immediately.',
      B: 'Correct Safeguard: Brain swelling triggers hyponatremic seizures.',
      C: 'Correct Measure: Supports safe osmotic equilibrium and daily fluid balance tracking.',
      D: 'Fatal Swelling: Free water dives Na+ deeper into cerebral herniation.',
      E: 'Correct Pharmacotherapy: Antagonizes excessive ADH cleanly under Na+ ceiling checks.'
    },
    masteryRule: 'SIADH = Excess ADH → Low UOP/High Urine SG + Low Na+ (<135) + Edema of Brain → Fluid Restrict + Seizure Watch + Slow Na+ Rise!'
  }
];
