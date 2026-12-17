// Additional Clinical Question Bank covering Foundations, Pharm, OB/Newborn, Peds, Psych, Geriatrics, and Critical Care

export const QUESTION_BANK_EXTRA = [
  {
    id: 'ob-4',
    domains: ['ob-emergencies', 'ob-intrapartum', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Immediately following spontaneous rupture of membranes (SROM), the fetal heart rate drops abruptly to <mark>65 bpm</mark> and the nurse feels a <mark>pulsating loop of umbilical cord</mark> protruding into the vagina. What is the nurse\'s FIRST action?',
    cues: 'SROM | <mark>FHR 65 bpm</mark> | <mark>Palpable pulsating umbilical cord</mark>',
    options: [
      { key: 'A', text: 'Gently push the protruding cord back up into the uterine cavity.' },
      { key: 'B', text: 'Insert a sterile gloved hand into the vagina to lift the fetal presenting part off the cord while placing the client in knee-chest or Trendelenburg position.' },
      { key: 'C', text: 'Leave the room immediately to call the obstetrician and retrieve the ultrasound machine.' },
      { key: 'D', text: 'Increase the Oxytocin infusion rate to speed vaginal delivery.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prolapsed umbilical cord compresses fetal oxygenation between the presenting part and maternal pelvis. Keeping a sterile gloved hand continuously elevating the presenting part off the cord (in <mark>knee-chest or Trendelenburg</mark>) maintains umbilical blood flow until emergency Cesarean delivery.',
    distractorAudit: {
      A: 'Fatal Error: Attempting to push the cord back into the uterus causes vasospasm and lethal cord occlusion.',
      B: 'Correct Priority: Relieves mechanical compression immediately; use call light to summon surgical team without removing your hand.',
      C: 'Fatal Abandonment: Leaving the bedside without relieving cord compression causes hypoxic fetal death within minutes.',
      D: 'Lethal Error: Oxytocin contractions crush the cord harder against the pelvic brim.'
    },
    masteryRule: 'Prolapsed Cord = Sterile gloved hand lifts presenting part + Knee-Chest/Trendelenburg + O2 10 L/min + Stat C-Section (NEVER push cord back in).'
  },
  {
    id: 'ob-5',
    domains: ['ob-antepartum', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A prenatal client presents for her first visit: she delivered twin boys at 35 weeks (both living), had one spontaneous miscarriage at 10 weeks, and has a 4-year-old daughter born at 39 weeks. She is currently 12 weeks pregnant. How does the nurse record her <mark>GTPAL</mark>?',
    cues: 'Current pregnancy (12 wks) + <mark>Twins at 35 wks</mark> + <mark>1 miscarriage at 10 wks</mark> + <mark>1 term birth at 39 wks</mark>',
    options: [
      { key: 'A', text: 'G4 T1 P1 A1 L3' },
      { key: 'B', text: 'G4 T2 P1 A1 L3' },
      { key: 'C', text: 'G5 T1 P2 A1 L3' },
      { key: 'D', text: 'G4 T1 P2 A1 L3' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'GTPAL counts <mark>pregnancies/deliveries</mark>, not individual fetuses, except for Living (L): Gravida = 4 (current + twins + miscarriage + daughter); Term (≥37 wks) = 1 (daughter); Preterm (20–36+6 wks) = 1 (twin pregnancy counts as 1 preterm birth event); Abortions (<20 wks) = 1; Living = 3.',
    distractorAudit: {
      A: 'Correct GTPAL: Properly counts multiple gestation as 1 Gravida/1 Preterm delivery event and 2 Living children.',
      B: 'Counting Error: Incorrectly counts current pregnancy or twins twice under Term.',
      C: 'Counting Error: Counts twins as 2 separate pregnancies and 2 separate preterm deliveries.',
      D: 'Counting Error: Counts the twin delivery as 2 preterm deliveries instead of 1.'
    },
    masteryRule: 'GTPAL Rule: Twins = ONE Gravida and ONE Term/Preterm birth event, but TWO Living children.'
  },
  {
    id: 'nb-1',
    domains: ['newborn', 'ob-postpartum', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'At 2 hours of life, a <mark>large-for-gestational-age (LGA, 4,450 g)</mark> newborn born to a mother with gestational diabetes exhibits <mark>jitteriness, weak cry, hypothermia (36.1°C), and heel-stick blood glucose of 32 mg/dL</mark>. What is the priority nursing action?',
    cues: 'LGA 4,450 g | <mark>Jitteriness + Temp 36.1°C + BG 32 mg/dL (&lt; 40–45 mg/dL)</mark>',
    options: [
      { key: 'A', text: 'Wait 1 hour and repeat the heel-stick blood glucose before feeding.' },
      { key: 'B', text: 'Initiate immediate breastfeeding or formula feeding (or IV D10W if unable to feed/symptomatic seizures), place skin-to-skin under warm blankets, and recheck BG in 30–60 minutes.' },
      { key: 'C', text: 'Administer 5 mL of sterile plain water by bottle.' },
      { key: 'D', text: 'Place the newborn directly in a cool mist bassinet.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Newborns of diabetic mothers produce excess fetal insulin in utero; once the umbilical cord is cut, maternal glucose stops, causing acute <mark>neonatal hypoglycemia (&lt; 40–45 mg/dL)</mark> and cold stress. Prompt caloric feeding (or IV D10W) + warming prevents permanent hypoglycemic brain injury.',
    distractorAudit: {
      A: 'Unsafe Delay: BG 32 mg/dL with jitteriness threatens neonatal seizures within minutes.',
      B: 'Correct Priority: Restores glucose substrate and stops cold-stress glucose consumption.',
      C: 'Harmful Error: Plain water adds zero glucose and risks neonatal hyponatremia/water intoxication.',
      D: 'Fatal Harm: Cooling triggers severe cold stress, metabolic acidosis, and worsening hypoglycemia.'
    },
    masteryRule: 'Newborn Hypoglycemia (< 40–45 mg/dL): Jittery/hypothermic LGA or SGA infant → Feed immediately (or D10W IV) + Warm skin-to-skin.'
  },
  {
    id: 'nb-sata-1',
    domains: ['newborn', 'ob-postpartum'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'A 36-hour-old newborn develops jaundice with a total serum bilirubin of <mark>16.8 mg/dL</mark> and is placed under <mark>phototherapy</mark>. Select ALL appropriate nursing interventions.',
    cues: 'Hyperbilirubinemia | <mark>Total Bilirubin 16.8 mg/dL</mark> | <mark>Phototherapy</mark>',
    options: [
      { key: 'A', text: 'Apply opaque protective eye shields before turning on the phototherapy lights and remove them periodically during feedings to assess eyes.' },
      { key: 'B', text: 'Keep the newborn dressed only in a diaper to maximize skin exposure, turning every 2 hours.' },
      { key: 'C', text: 'Apply moisturizing baby oil or lotion to the infant\'s skin before placing under the lights.' },
      { key: 'D', text: 'Encourage frequent feedings every 2–3 hours (8–12 times/day) to promote bilirubin excretion in stool.' },
      { key: 'E', text: 'Monitor axillary temperature closely and assess for loose green stools and dehydration.' },
      { key: 'F', text: 'Supplement every breastfeed with plain sterile water to flush bilirubin through the kidneys.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Phototherapy photo-isomerizes unconjugated bilirubin in the skin into water-soluble lumirubin excreted in <mark>stool and urine</mark>. Protecting retinas, maximizing skin exposure, preventing oil burns, and supporting frequent milk feedings (milk promotes stooling) are essential.',
    distractorAudit: {
      A: 'Correct: Prevents retinal phototoxicity; remove shields briefly during feeds for bonding and conjunctival check.',
      B: 'Correct: Maximizes surface area photo-conversion.',
      C: 'Burn Hazard: Lotions/oils heat up under phototherapy lamps and cause thermal skin burns.',
      D: 'Correct: Bilirubin is cleared primarily in stool (meconium/transitional); frequent feeding prevents enterohepatic recirculation.',
      E: 'Correct: Phototherapy increases insensible water loss and causes loose green bilirubin stools.',
      F: 'Unsafe Error: Water fills the stomach without calories/fat needed to stimulate stooling and causes hyponatremia.'
    },
    masteryRule: 'Phototherapy = Eye shields + Diaper only + Turn q2h + NO lotions/oils + Frequent milk feeds (NO plain water).'
  },
  {
    id: 'peds-3',
    domains: ['peds-growth', 'peds-resp-cardiac', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A nurse prepares to administer oral <mark>Digoxin</mark> to a 6-month-old infant with a ventricular septal defect (VSD). Prior to administration, the infant\'s <mark>apical heart rate is 82 bpm</mark> (normal sleeping infant HR 90–160 bpm). What is the nurse\'s priority action?',
    cues: '6-month-old infant | <mark>Apical HR 82 bpm (Hold limit &lt; 90–110 bpm in infants)</mark>',
    options: [
      { key: 'A', text: 'Administer the Digoxin mixed in 120 mL of infant formula.' },
      { key: 'B', text: 'Hold the Digoxin dose and notify the provider immediately.' },
      { key: 'C', text: 'Recheck a radial pulse for 15 seconds and give the dose if regular.' },
      { key: 'D', text: 'Wake the infant by tapping the foot until HR rises above 110 bpm, then give Digoxin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pediatric Digoxin hold parameters differ strictly from adults: hold if <mark>apical HR &lt; 90–110 bpm in infants</mark> (or <mark>&lt; 70 bpm in older children</mark>). An apical HR of 82 bpm indicates significant bradycardia/toxicity risk.',
    distractorAudit: {
      A: 'Double Error: Giving Digoxin below hold limit causes heart block, AND mixing meds in a full bottle risks incomplete dosing if the infant refuses the bottle.',
      B: 'Correct Priority: Protects infant from Digoxin-induced AV block.',
      C: 'Technique Error: Always assess an <mark>apical pulse for 1 full minute</mark> in infants/children before Digoxin.',
      D: 'Unsafe Manipulation: Artificially elevating HR via crying masks true Digoxin-induced bradycardia.'
    },
    masteryRule: 'Digoxin Hold HR: Adult < 60 bpm | Child < 70 bpm | Infant < 90–110 bpm (always apical 60 sec).'
  },
  {
    id: 'peds-4',
    domains: ['peds-gi-renal-neuro', 'peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 10-year-old child with <mark>Type 1 Diabetes Mellitus</mark> is admitted with <mark>fruity breath, Kussmaul respirations, BG 485 mg/dL, and K+ 5.2 mEq/L</mark>. Two hours after starting 0.9% NS and IV Regular Insulin, which assessment finding requires immediate intervention?',
    cues: 'Pediatric DKA | On IV Insulin | New <mark>severe headache, bradycardia (HR 54), and lethargy</mark>',
    options: [
      { key: 'A', text: 'Blood glucose has decreased from 485 to 360 mg/dL.' },
      { key: 'B', text: 'Child develops a sudden severe headache, irritability, lethargy, and HR dropping to 54 bpm.' },
      { key: 'C', text: 'Urine output increases to 45 mL/hr.' },
      { key: 'D', text: 'Potassium decreases from 5.2 to 4.3 mEq/L.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Children in DKA are uniquely vulnerable to fatal <mark>cerebral edema</mark> during rapid fluid/osmotic shifts. Sudden <mark>headache, lethargy, and bradycardia</mark> indicate rising ICP and impending herniation, requiring immediate HOB 30°, slowing IV fluids, and <mark>IV Mannitol</mark>.',
    distractorAudit: {
      A: 'Expected Response: Gradual BG reduction (~50–75 mg/dL/hr) is desired.',
      B: 'Correct Priority Alarm: Classic pediatric cerebral edema cues requiring emergent neuro intervention.',
      C: 'Expected Response: Improved renal perfusion from fluid resuscitation.',
      D: 'Expected Response: Insulin shifts serum K+ back into cells.'
    },
    masteryRule: 'Pediatric DKA Fatal Complication = Cerebral Edema (Sudden headache, ↓LOC, bradycardia) → Slow fluids + Elevate HOB + IV Mannitol.'
  },
  {
    id: 'pharm-ans-1',
    domains: ['pharm-ans', 'pharm-cv', 'pharm-basics'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with <mark>severe asthma and Type 1 Diabetes</mark> is prescribed <mark>Propranolol 40 mg PO BID</mark> for hypertension. Why must the nurse question this prescription?',
    cues: '<mark>Asthma + Type 1 DM</mark> | Prescribed <mark>Non-selective Beta Blocker (Propranolol)</mark>',
    options: [
      { key: 'A', text: 'Propranolol causes severe gingival hyperplasia and hyperkalemia.' },
      { key: 'B', text: 'Propranolol blocks Beta-2 receptors (triggering bronchospasm in asthma) AND masks sympathetic tachycardia cues of hypoglycemia.' },
      { key: 'C', text: 'Propranolol induces hypertensive crisis when taken with breakfast.' },
      { key: 'D', text: 'Propranolol causes ototoxicity when combined with insulin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Propranolol is a <mark>non-selective beta-1 and beta-2 blocker</mark>. Blocking Beta-2 causes life-threatening <mark>bronchoconstriction</mark> in asthma/COPD, and blocking Beta-1 blunts <mark>tachycardia and tremors</mark> that warn diabetics of hypoglycemia (diaphoresis remains!).',
    distractorAudit: {
      A: 'Wrong Drug Profile: Gingival hyperplasia is linked to Phenytoin/Nifedipine/Cyclosporine.',
      B: 'Correct Pharmacology: Both Beta-2 bronchospasm and hypoglycemia masking make non-selective beta blockers unsafe here (use Beta-1 selective Metoprolol cautiously if needed).',
      C: 'Wrong Drug Profile: Tyramine hypertensive crisis occurs with MAOIs.',
      D: 'Wrong Drug Profile: Ototoxicity occurs with aminoglycosides and loop diuretics.'
    },
    masteryRule: 'Non-Selective Beta Blockers (Propranolol, Nadolol, Carvedilol) = Avoid in Asthma/COPD (Beta-2 bronchospasm) & Watch for masked hypoglycemia.'
  },
  {
    id: 'pharm-cns-1',
    domains: ['pharm-cns', 'mh-psychopharm', 'mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client taking <mark>Sertraline 100 mg daily</mark> for major depression is prescribed <mark>Tramadol</mark> and <mark>Linezolid</mark> during hospitalization. Twelve hours later, the client develops <mark>agitation, diaphoresis, temperature 39.4°C (102.9°F), hyperactive deep tendon reflexes (4+), and sustained ankle clonus</mark>. What condition is occurring?',
    cues: 'SSRI + Tramadol/Linezolid | <mark>Hyperreflexia + Ankle clonus + Temp 39.4°C</mark>',
    options: [
      { key: 'A', text: 'Neuroleptic Malignant Syndrome (NMS).' },
      { key: 'B', text: 'Serotonin Syndrome.' },
      { key: 'C', text: 'Tardive Dyskinesia.' },
      { key: 'D', text: 'Anticholinergic Toxicity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Combining serotonergic agents (SSRI + Tramadol/Linezolid/MAOI/St. John Wort) triggers <mark>Serotonin Syndrome</mark>, distinguished cleanly from NMS by <mark>hyperreflexia, myoclonus, and ankle clonus</mark> (whereas NMS produces lead-pipe rigidity and hyporeflexia).',
    distractorAudit: {
      A: 'Differential Trap: NMS stems from dopamine blockers (antipsychotics) and presents with lead-pipe rigidity, not clonus.',
      B: 'Correct Identification: Stop all serotonergic meds immediately, give benzodiazepines/Cyproheptadine, and cool client.',
      C: 'Wrong Timeline & Cues: Tardive dyskinesia is chronic involuntary lip-smacking/tongue protrusion from long-term antipsychotics.',
      D: 'Wrong Toxidrome: Anticholinergic toxicity causes dry flushed skin, urinary retention, dilated pupils, and absent bowel sounds ("dry as a bone").'
    },
    masteryRule: 'Clonus + Hyperreflexia + SSRI/Tramadol/MAOI = Serotonin Syndrome (Stop drugs + Benzos/Cyproheptadine).'
  },
  {
    id: 'ms-2',
    domains: ['respiratory', 'oxygenation-airway', 'crit-resp-vent'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with severe COPD (baseline <mark>SpO2 89%–91%</mark>) is admitted with pneumonia. An assistive personnel increases the nasal cannula to <mark>6 L/min</mark> to push SpO2 to 99%. Twenty minutes later, the nurse finds the client <mark>somnolent, difficult to arouse, RR 8/min, and ABG pH 7.24, PaCO2 68 mmHg</mark>. What is the nurse\'s priority action?',
    cues: 'COPD on 6 L/min O2 | <mark>Somnolent + RR 8/min + pH 7.24 + PaCO2 68</mark> (CO2 Narcosis)',
    options: [
      { key: 'A', text: 'Abruptly remove all oxygen from the client immediately.' },
      { key: 'B', text: 'Titrate oxygen down via a 24%–28% Venturi mask (or 1–2 L/min NC) targeting SpO2 88%–92%, stimulate breathing, and prepare for BiPAP/ventilatory support.' },
      { key: 'C', text: 'Increase oxygen to a 100% non-rebreather mask at 15 L/min.' },
      { key: 'D', text: 'Administer IV Morphine 2 mg to reduce respiratory effort.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High-flow O2 in chronic hypercapnic COPD worsens V/Q mismatch and blunts hypoxic ventilatory drive, causing <mark>acute hypercapnic respiratory acidosis (CO2 narcosis)</mark>. Never strip O2 completely (causes rebound lethal hypoxia); titrate precisely to <mark>SpO2 88%–92%</mark> with a Venturi mask and prepare non-invasive ventilation (BiPAP).',
    distractorAudit: {
      A: 'Fatal Error: Removing O2 completely causes catastrophic rebound hypoxemia.',
      B: 'Correct Priority: Restores controlled O2 target (88–92%) while preparing ventilatory support for pH 7.24.',
      C: 'Lethal Error: 100% O2 worsens CO2 retention and respiratory arrest.',
      D: 'Fatal Error: Opioids further depress respiratory rate (RR 8/min).'
    },
    masteryRule: 'COPD O2 Target = 88%–92% (1–2 L/min NC or 24–28% Venturi Mask); never strip O2 abruptly if CO2 narcosis occurs.'
  },
  {
    id: 'ms-3',
    domains: ['renal', 'gi-hepatic', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receiving continuous bladder irrigation (CBI) via a 3-way Foley catheter 4 hours post-TURP reports <mark>severe bladder spasms</mark>, and the drainage bag shows <mark>bright-red bloody urine with zero output over the past hour</mark>. What is the FIRST nursing action?',
    cues: 'Post-TURP CBI | <mark>Severe bladder spasms</mark> | <mark>Zero output + Bright-red clots</mark>',
    options: [
      { key: 'A', text: 'Increase the continuous bladder irrigation drip rate to flush the bladder faster.' },
      { key: 'B', text: 'Check the drainage tubing for kinks/clot obstruction and manually irrigate the catheter with 30–50 mL sterile 0.9% NS using an aseptic piston syringe per protocol.' },
      { key: 'C', text: 'Administer Belladonna/Opium suppository and wait 45 minutes.' },
      { key: 'D', text: 'Remove the 3-way Foley catheter immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Zero output during active CBI indicates a <mark>blood clot obstructing outflow</mark>, distending the bladder and triggering spasms and hemorrhage. Increasing CBI inflow without clearing outflow risks <mark>bladder rupture</mark>. Checking for kinks and gently manually irrigating restores patency.',
    distractorAudit: {
      A: 'Fatal Error: Pumping more fluid into an obstructed bladder causes severe pain and bladder perforation.',
      B: 'Correct Priority: Relieves mechanical clot obstruction immediately.',
      C: 'Unsafe Delay: Masks obstruction while bladder distension continues.',
      D: 'Contraindicated Harm: Pulling a post-TURP traction catheter causes severe prostatic fossa hemorrhage.'
    },
    masteryRule: 'Post-TURP CBI: Output MUST ≥ Inflow; Ketchup/clots + Zero output = Stop/Check kinks & manually irrigate (never speed inflow into blocked tube).'
  },
  {
    id: 'ms-sata-2',
    domains: ['endocrine', 'crit-endocrine', 'medsurg-final'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'A nurse is caring for a client 4 hours after a <mark>total thyroidectomy</mark>. Select ALL bedside assessment findings that represent urgent post-operative complications requiring immediate intervention.',
    cues: '4h Post-Thyroidectomy | Airway Hematoma vs. Hypocalcemia vs. Thyroid Storm',
    options: [
      { key: 'A', text: 'Client complains of tightness around the neck dressing and frequent swallowing with dampness on the back of the pillow.' },
      { key: 'B', text: 'Inspiratory stridor and hoarse whispering voice.' },
      { key: 'C', text: 'Tingling around the lips and fingertips with positive Chvostek sign.' },
      { key: 'D', text: 'Temperature 37.3°C (99.1°F) and mild incisional soreness rated 3/10.' },
      { key: 'E', text: 'Temperature spiking to 39.9°C (103.8°F) with HR 146 bpm and extreme agitation.' },
      { key: 'F', text: 'Client prefers Semi-Fowler position with head supported by two pillows.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Post-thyroidectomy emergencies include <mark>hemorrhage/tracheal compression</mark> (blood pools posteriorly on pillow/neck tightness), <mark>parathyroid injury hypocalcemia</mark> (circumoral tingling, stridor/laryngospasm), and <mark>thyroid storm</mark> (hyperthermia + severe tachycardia).',
    distractorAudit: {
      A: 'Correct Alarm: Gravity pulls neck bleeding behind the neck; frequent swallowing = bleeding/edema compressing airway.',
      B: 'Correct Alarm: Stridor signals laryngeal edema or hypocalcemic laryngospasm—keep trach tray at bedside.',
      C: 'Correct Alarm: Accidental parathyroid removal drops Ca2+—prepare IV Calcium Gluconate.',
      D: 'Expected Finding: Mild soreness and low-grade temperature post-op day 0 are expected.',
      E: 'Correct Alarm: Acute Thyroid Storm from surgical thyroid hormone surge.',
      F: 'Expected/Safe Position: Semi-Fowler reduces neck edema and venous oozing.'
    },
    masteryRule: 'Post-Thyroidectomy Bedside Essentials = Tracheostomy tray + Suction + O2 + IV Calcium Gluconate; check behind neck for pooling blood.'
  },
  {
    id: 'ms-4',
    domains: ['cardiovascular', 'crit-cardiac', 'crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with an acute ischemic stroke arrives in the ED <mark>90 minutes after symptom onset</mark> with right-sided hemiparesis and expressive aphasia. Non-contrast head CT is negative for hemorrhage, and <mark>BP is 206/114 mmHg</mark>. What must occur BEFORE administering <mark>IV Alteplase (tPA)</mark>?',
    cues: '90 min onset | CT negative for bleed | <mark>BP 206/114 mmHg (tPA Limit &lt; 185/110)</mark>',
    options: [
      { key: 'A', text: 'Administer tPA immediately because the 4.5-hour window is open.' },
      { key: 'B', text: 'Administer IV Labetalol or Nicardipine to safely lower BP below 185/110 mmHg before infusing tPA.' },
      { key: 'C', text: 'Wait 6 hours to obtain a repeat CT scan before giving aspirin or tPA.' },
      { key: 'D', text: 'Administer oral Aspirin 325 mg and Clopidogrel 300 mg concurrently with tPA.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Thrombolytic therapy (Alteplase/Tenecteplase) within 3–4.5 hours requires <mark>BP &lt; 185/110 mmHg</mark> prior to initiation (and <mark>&lt; 180/105 mmHg</mark> during/24h post) to prevent catastrophic <mark>intracerebral hemorrhage</mark>.',
    distractorAudit: {
      A: 'Fatal Hemorrhage Risk: Infusing tPA at BP 206/114 causes lethal hemorrhagic transformation.',
      B: 'Correct Priority: Titrating IV antihypertensives brings BP safely under the strict 185/110 threshold.',
      C: 'Missed Window: Waiting 6 hours permanently forfeits the 3–4.5 hour thrombolytic window.',
      D: 'Fatal Bleeding Risk: Antiplatelets and anticoagulants are strictly withheld for 24 hours after tPA.'
    },
    masteryRule: 'Ischemic Stroke tPA Rules: Non-contrast CT negative FIRST + Within 3–4.5h + BP < 185/110 pre-tPA + No Aspirin/Heparin × 24h post-tPA.'
  },
  {
    id: 'ms-5',
    domains: ['crit-sepsis-burns', 'hematology-immune', 'asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 76-year-old client with urosepsis has <mark>Temp 39.1°C, HR 122 bpm, RR 26/min, BP 80/46 mmHg (MAP 57), and Serum Lactate 4.6 mmol/L</mark>. Which order from the <mark>Hour-1 Sepsis Bundle</mark> must be completed BEFORE infusing the ordered broad-spectrum IV Piperacillin-Tazobactam?',
    cues: 'Septic Shock | <mark>MAP 57</mark> | <mark>Lactate 4.6 mmol/L</mark> | <mark>Hour-1 Sepsis Bundle</mark>',
    options: [
      { key: 'A', text: 'Obtain two sets of peripheral blood cultures (and urine culture) prior to antibiotic administration.' },
      { key: 'B', text: 'Wait for final 48-hour culture sensitivity results before starting antibiotics.' },
      { key: 'C', text: 'Infuse 2 units of packed red blood cells first.' },
      { key: 'D', text: 'Administer oral acetaminophen and wait 2 hours to see if fever resolves.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Surviving Sepsis Hour-1 Bundle requires: (1) Measure <mark>Lactate</mark>, (2) Obtain <mark>blood cultures BEFORE antibiotics</mark> (so antibiotics do not sterilize samples), (3) Administer <mark>broad-spectrum IV antibiotics</mark>, (4) Infuse <mark>30 mL/kg crystalloid</mark> for hypotension/lactate ≥ 4, and (5) Start <mark>Norepinephrine</mark> if MAP stays &lt; 65.',
    distractorAudit: {
      A: 'Correct Sequence: Drawing cultures first preserves pathogen identification without delaying antibiotics beyond 45–60 min.',
      B: 'Lethal Delay: Every 1-hour delay in broad-spectrum antibiotics increases septic shock mortality by ~7–8%.',
      C: 'Wrong Priority: Crystalloids (30 mL/kg) and cultures/antibiotics precede PRBCs unless severe hemorrhage exists.',
      D: 'Fatal Delay: Antipyretics do not treat septic vasodilation or bacteremia.'
    },
    masteryRule: 'Hour-1 Sepsis Sequence: Lactate → 2 Blood Cultures → Broad-Spectrum IV Abx → 30 mL/kg Crystalloid → Norepinephrine (target MAP ≥ 65).'
  },
  {
    id: 'ms-6',
    domains: ['vital-signs-assessment', 'mobility-skin', 'nursing-process'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During skin assessment of an immobilized post-stroke client, the nurse identifies a <mark>localized, non-blanchable area of intact skin over the sacrum</mark> that feels boggy and warmer than surrounding tissue. How does the nurse stage this pressure injury and intervene?',
    cues: 'Sacrum | <mark>Intact skin + Non-blanchable redness</mark>',
    options: [
      { key: 'A', text: 'Stage 1 Pressure Injury; offload pressure every 2 hours, apply barrier moisture protection, and optimize protein/hydration.' },
      { key: 'B', text: 'Stage 2 Pressure Injury; scrub briskly with povidone-iodine and massage the sacral area.' },
      { key: 'C', text: 'Stage 3 Pressure Injury; apply wet-to-dry saline gauze packing.' },
      { key: 'D', text: 'Unstageable Pressure Injury; prepare for surgical debridement.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Intact skin with <mark>non-blanchable erythema</mark> defines a <mark>Stage 1 Pressure Injury</mark>. Never massage reddened bony prominences (shearing damages capillary beds further); offload pressure q2h and keep skin clean/dry.',
    distractorAudit: {
      A: 'Correct Staging & Care: Accurately classifies Stage 1 intact skin and removes mechanical shear.',
      B: 'Unsafe Harm: Stage 2 involves partial-thickness skin loss (blister/shallow crater), and massaging/iodine destroys fragile tissue.',
      C: 'Wrong Staging: Stage 3 involves full-thickness loss into subcutaneous fat.',
      D: 'Wrong Staging: Unstageable is obscured by slough or eschar.'
    },
    masteryRule: 'Pressure Injury Staging: Stage 1 = Intact non-blanchable; Stage 2 = Partial-thickness/blister; Stage 3 = Subcutaneous fat visible; Stage 4 = Bone/tendon/muscle.'
  },
  {
    id: 'ger-1',
    domains: ['geriatrics-cognition', 'geriatrics-polypharm', 'safety-restraints'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An 84-year-old hospitalized client with urinary retention and mild dementia becomes newly agitated at 2200, pulling at IV tubing. Reviewing the MAR under the <mark>Beers Criteria</mark>, which newly ordered PRN medication should the nurse QUESTION?',
    cues: '84yo | Acute nighttime agitation | <mark>Beers Criteria High-Risk Meds in Older Adults</mark>',
    options: [
      { key: 'A', text: 'Diphenhydramine (Benadryl) 50 mg IV/PO PRN for sleep and agitation.' },
      { key: 'B', text: 'Acetaminophen 650 mg PO PRN for mild osteoarthritis pain.' },
      { key: 'C', text: 'Docusate sodium 100 mg PO daily for stool softening.' },
      { key: 'D', text: 'Cyanocobalamin (Vitamin B12) 1,000 mcg PO daily.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Under AGS <mark>Beers Criteria</mark>, first-generation antihistamines (<mark>Diphenhydramine</mark>) and benzodiazepines exert potent anticholinergic effects in older adults, triggering <mark>acute delirium, urinary retention, falls, and blurred vision</mark>.',
    distractorAudit: {
      A: 'Correct Med to Question: Classic Beers Criteria culprit causing paradoxical delirium and worsening urinary retention.',
      B: 'Safe Option: Acetaminophen (within 2–3 g/day hepatic limits) is first-line geriatric analgesia.',
      C: 'Safe Option: Non-deliriogenic bowel care.',
      D: 'Safe Option: Essential vitamin replacement in older adults.'
    },
    masteryRule: 'Beers Criteria Red Flags in Elderly: Diphenhydramine, Benzodiazepines, Antipsychotics (black box ↑mortality in dementia), Sliding-scale regular insulin.'
  },
  {
    id: 'pharm-resp-1',
    domains: ['pharm-resp-gi', 'respiratory'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with persistent asthma is prescribed both <mark>Albuterol HFA</mark> and <mark>Fluticasone HFA (inhaled corticosteroid)</mark>. Which client teaching statement indicates correct understanding?',
    cues: 'Asthma | <mark>Albuterol (SABA)</mark> + <mark>Fluticasone (ICS)</mark>',
    options: [
      { key: 'A', text: 'I will inhale Fluticasone first, wait 5 minutes, and then take Albuterol.' },
      { key: 'B', text: 'I will inhale Albuterol first to open my airways, wait 5 minutes, take Fluticasone, and rinse my mouth with water afterward.' },
      { key: 'C', text: 'I will use Fluticasone as my rescue inhaler during acute wheezing attacks.' },
      { key: 'D', text: 'I can stop Fluticasone as soon as my breathing feels normal for 2 days.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Bronchodilator (<mark>Albuterol</mark>) always precedes inhaled corticosteroids (<mark>Fluticasone</mark>) by 5 minutes so dilated bronchioles allow deeper steroid deposition; rinsing the mouth prevents <mark>oropharyngeal candidiasis (thrush)</mark>.',
    distractorAudit: {
      A: 'Wrong Sequence: Constricted airways block steroid delivery if Fluticasone goes first.',
      B: 'Correct Teaching: Maximizes drug delivery and prevents oral thrush.',
      C: 'Dangerous Error: Inhaled steroids take days–weeks for anti-inflammatory control and will NOT stop acute bronchospasm.',
      D: 'Non-Adherence Trap: Controller ICS must be taken daily regardless of symptoms.'
    },
    masteryRule: 'Inhaler Sequence: Bronchodilator (Albuterol) FIRST → Wait 5 min → Corticosteroid (Fluticasone/Budesonide) SECOND → Rinse & Spit.'
  },
  {
    id: 'pharm-anti-1',
    domains: ['pharm-antiinfective', 'asepsis-infection'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client newly diagnosed with active pulmonary tuberculosis begins four-drug <mark>RIPE therapy (Rifampin, Isoniazid, Pyrazinamide, Ethambutol)</mark>. Select ALL accurate medication safety instructions.',
    cues: 'Tuberculosis <mark>RIPE Therapy</mark> | Hepatotoxicity, Optic Neuritis, Red-Orange Body Fluids',
    options: [
      { key: 'A', text: 'Inform the client that Rifampin harmlessly turns urine, sweat, and tears a red-orange color and may stain soft contact lenses.' },
      { key: 'B', text: 'Monitor baseline and monthly liver function tests (AST/ALT) and instruct the client to avoid alcohol due to hepatotoxicity.' },
      { key: 'C', text: 'Administer Pyridoxine (Vitamin B6) alongside Isoniazid to prevent peripheral neuropathy.' },
      { key: 'D', text: 'Schedule baseline and periodic visual acuity and red-green color discrimination exams while taking Ethambutol.' },
      { key: 'E', text: 'Instruct the client to stop all four medications after 14 days once cough improves.' },
      { key: 'F', text: 'Advise the client taking Rifampin that oral contraceptives remain 100% effective without backup methods.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'TB requires prolonged multi-drug therapy (6–9 months) to prevent multidrug resistance. Each RIPE agent carries hallmark toxicities: <mark>R</mark>ifampin = red-orange fluids & CYP450 induction (decreases OCPs/warfarin); <mark>I</mark>soniazid = neuropathy (give B6) & hepatotoxicity; <mark>P</mark>yrazinamide = hyperuricemia/hepatotoxicity; <mark>E</mark>thambutol = optic neuritis.',
    distractorAudit: {
      A: 'Correct: Prevents panic over orange secretions and saves contact lenses.',
      B: 'Correct: Rifampin, Isoniazid, and Pyrazinamide are all hepatotoxic.',
      C: 'Correct: Vitamin B6 prevents INH-induced numbness/tingling.',
      D: 'Correct: Ethambutol causes optic neuritis (loss of red-green vision).',
      E: 'Dangerous Error: Stopping early breeds MDR-TB; therapy lasts 6–9 months.',
      F: 'Contraceptive Failure Trap: Rifampin induces liver enzymes and invalidates hormonal birth control—require backup barrier methods.'
    },
    masteryRule: 'TB RIPE: Rifampin = Red-orange + ↓OCPs; Isoniazid = Neuropathy (give B6) + Liver; Pyrazinamide = Gout/Liver; Ethambutol = Eyes.'
  },
  {
    id: 'crit-4',
    domains: ['crit-cardiac', 'cardiovascular', 'pharm-cv'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with a newly inserted temporary transvenous pacemaker has a paced rhythm set at <mark>70 bpm</mark>. On telemetry, the nurse sees <mark>pacemaker spikes that are NOT followed by a QRS complex</mark>, and the client feels dizzy with <mark>HR 38 bpm and BP 82/50 mmHg</mark>. What pacemaker malfunction is occurring?',
    cues: 'Telemetry: <mark>Pacer spikes WITHOUT subsequent QRS</mark> | <mark>HR 38 bpm + BP 82/50</mark>',
    options: [
      { key: 'A', text: 'Failure to sense; decrease the milliamperes (mA) output immediately.' },
      { key: 'B', text: 'Failure to capture; verify electrode pad/lead connections, turn client to left side, increase mA output as ordered, and prepare transcutaneous pacing.' },
      { key: 'C', text: 'Oversensing; turn off the pacemaker generator completely.' },
      { key: 'D', text: 'Normal dual-chamber pacing; continue routine monitoring.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When the pacemaker fires an electrical stimulus (visible pacer spike) but the myocardium fails to depolarize (no QRS complex afterward), this is <mark>Failure to Capture</mark> — caused by lead dislodgement, battery depletion, hypoxia/hyperkalemia, or insufficient <mark>mA output</mark>.',
    distractorAudit: {
      A: 'Wrong Malfunction: Failure to sense shows pacer spikes firing haphazardly on top of native QRS/T waves (R-on-T risk).',
      B: 'Correct Priority: Addresses myocardial capture failure and restores perfusion (HR 38/BP 82/50).',
      C: 'Fatal Error: Turning off the generator leaves a bradycardic client in complete heart block without backup pacing.',
      D: 'Fatal Misinterpretation: Uncaptured spikes with HR 38 and hypotension constitute an unstable emergency.'
    },
    masteryRule: 'Pacemaker Malfunctions: Spike with NO QRS = Failure to Capture (↑mA / check leads); Spike on native QRS/T = Failure to Sense (adjust sensitivity).'
  }
];
