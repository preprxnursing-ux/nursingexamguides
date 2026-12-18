// Critical Care Part 2 & Leadership / Predictor Comprehensive Bank
// Covers: crit-renal, crit-neuro, crit-sepsis-burns, leadership-predictor
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_CRITICAL_2 = [
  // ==================== DOMAIN 50: crit-renal (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'cc-rn-01',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 68-year-old arrives dehydrated from 4 days of severe gastroenteritis with <mark>BP 84/48, urine output 18 mL/hr, BUN 52 mg/dL, Creatinine 2.1 mg/dL (BUN:Cr ratio 25:1), Urine Na+ 8 mEq/L, and FENa 0.4%</mark>. Contrast this <mark>PRERENAL AKI</mark> against <mark>INTRARENAL Acute Tubular Necrosis (ATN)</mark>:',
    cues: 'Prerenal vs Intrarenal ATN | <mark>Prerenal = BUN:Cr ≥ 20:1, Urine Na+ < 20, FENa < 1% (Thirsty Kidneys Reabsorb Na+ & Water → Responds Fast to 0.9% NS!); Intrarenal ATN = BUN:Cr ~10:1, Urine Na+ > 40, FENa > 2%, Muddy Brown Granular Casts!</mark>',
    options: [
      { key: 'A', text: '<mark>PRERENAL AKI (hypoperfusion — BUN:Cr > 20:1, FENa < 1%, urine Na+ < 20) — treat immediately with IV isotonic crystalloid resuscitation (unlike ATN with muddy brown casts & FENa > 2%, which does not respond rapidly to fluids alone)</mark>.' },
      { key: 'B', text: 'Postrenal obstruction caused by nephrolithiasis requiring diuretics only.' },
      { key: 'C', text: 'Intrarenal glomerulonephritis proved by white blood cell casts.' },
      { key: 'D', text: 'Normal expected dehydration needing oral potassium only.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the 3 AKI types cleanly: (1) <mark>PRERENAL</mark> (hypovolemia, HF low CO, NSAID+ACEI, sepsis): intact tubules squeeze back every drop of Na+/water → <mark>BUN:Cr ≥ 20:1, FENa < 1%, Urine Na+ < 20, High Urine Specific Gravity</mark>! (2) <mark>INTRARENAL (ATN from prolonged ischemia, gentamicin/vancomycin, contrast dye, myoglobin rhabdo)</mark>: dead sloughed tubular cells spill sodium → <mark>BUN:Cr ~10–15:1, Urine Na+ > 40, FENa > 2%, MUDDY BROWN GRANULAR CASTS</mark>! (3) <mark>POSTRENAL</mark> (BPH, stones, tumor): mechanical urinary blockage → <mark>bladder scan / Foley / nephrostomy relieves STAT</mark>!',
    distractorAudit: {
      A: 'Correct Exact Match: Hypovolemic BP 84/48 + BUN:Cr 25:1 + Urine Na+ 8 + FENa 0.4% = Prerenal AKI!',
      B: 'Wrong Type & Drug: Giving loop diuretics to postrenal obstruction/hypovolemia worsens kidney injury.',
      C: 'Wrong Microscopy: WBC casts indicate acute interstitial nephritis or pyelonephritis.',
      D: 'Fatal K+ Trap: Giving oral K+ to oliguric 18 mL/hr AKI triggers hyperkalemia!'
    },
    masteryRule: 'Prerenal = BUN:Cr ≥ 20:1 + FENa < 1% + Urine Na+ < 20 (Fluids Rescue!) | Intrarenal ATN = BUN:Cr ~10:1 + FENa > 2% + Muddy Brown Casts!'
  },
  {
    id: 'cc-rn-02',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient in oliguric Acute Kidney Injury has <mark>serum potassium 6.8 mEq/L</mark> and the ECG monitor suddenly shows <mark>tall tented peaked T waves with widening QRS complexes</mark>. Which medication MUST be pushed IV FIRST over 2–5 minutes to <mark>protect the heart from ventricular fibrillation in < 60 seconds</mark>?',
    cues: 'Hyperkalemia 5-Step Emergency Rescue | <mark>Step 1 = IV CALCIUM GLUCONATE 1–2 g (Protects Heart Membrane IMMEDIATELY; Does NOT Lower Serum K+!) → Step 2 = IV Regular Insulin + D50W / Neb Albuterol (Shifts K+ Into Cells!) → Step 3 = Loop Diuretic / Patiromer-ZS-9 / HEMODIALYSIS (Removes K+ From Body!)</mark>',
    options: [
      { key: 'A', text: 'Oral sodium polystyrene sulfonate (Kayexalate) monotherapy.' },
      { key: 'B', text: '<mark>IV CALCIUM GLUCONATE 10% (1–2 g slowly over 2–5 min on cardiac telemetry) FIRST to immediately stabilize the cardiac membrane, followed promptly by IV Regular Insulin + D50W & beta-agonist albuterol to shift K+ intracellularly and hemodialysis/diuretic to excrete K+</mark>!' },
      { key: 'C', text: 'IV amiodarone push alone without lowering potassium.' },
      { key: 'D', text: 'IV furosemide bolus in an anuric patient as the sole action.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know what EVERY hyperkalemia drug actually does! (1) <mark>IV Calcium Gluconate = ONLY immediate membrane stabilizer (acts in 1–3 min, lasts 30–60 min; zero effect on blood K+ number!)</mark>. (2) <mark>IV Regular Insulin + D50W</mark> + <mark>High-dose nebulized Albuterol</mark> = temporary intracellular SHIFTERS (~15–30 min, check fingerstick Q30–60m for delayed insulin hypoglycemia!). (3) <mark>Dialysis, Furosemide (if making urine!), Sodium Zirconium Cyclosilicate / Patiromer</mark> = true EXCRETION!',
    distractorAudit: {
      A: 'Fatal Speed Trap: Gut binders take hours to act and carry colonic necrosis risk (never first-line for widened QRS K+ 6.8!).',
      B: 'Correct ACLS Hyperkalemia Sequence: Stabilize Heart (Ca Gluconate) → Shift K+ (Insulin+D50 / Albuterol) → Eliminate K+ (Dialysis)!',
      C: 'Fails Cause: Arrhythmia persists until myocardial Na+/K+ membrane stabilizes.',
      D: 'Anuric Failure: Furosemide fails when kidneys make zero urine!'
    },
    masteryRule: 'K+ > 6.5 + ECG Changes = 1. IV CALCIUM GLUCONATE First (Shields Heart!) → 2. IV Regular Insulin + D50W & Albuterol (Shifts) → 3. Dialysis (Removes)!'
  },
  {
    id: 'cc-rn-03',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'While checking a patient’s mature <mark>left forearm arteriovenous (AV) dialysis fistula</mark> prior to morning medications, the nurse <mark>feels NO palpable vibration ("thrill") and hears NO audible whooshing ("bruit") with the stethoscope</mark>. What is the nurse’s IMMEDIATE action?',
    cues: 'AV Fistula Occlusion Emergency | <mark>Assess Thrill (Palpate Vibration) + Bruit (Auscultate Whoosh) Every Shift — Absent Thrill/Bruit = Clotted Thrombosed Access → Notify Vascular/Nephrologist STAT! (Strict "NO BP/IV/Venipuncture" Limb Alert!)</mark>',
    options: [
      { key: 'A', text: 'Reassure patient silence means the fistula has healed completely and wrap tightly with ACE bandage.' },
      { key: 'B', text: '<mark>Keep the arm un-compressed, avoid all blood pressures/venipunctures/IVs on that limb, and notify the nephrologist / vascular access team IMMEDIATELY for suspected AV fistula thrombosis</mark>!' },
      { key: 'C', text: 'Draw blood cultures directly from the silent fistula limb to check infection.' },
      { key: 'D', text: 'Take a manual tight BP cuff reading on the left arm to confirm occlusion.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know AV Fistula/Graft non-negotiables cold: (1) <mark>Palpate THRILL + Auscultate BRUIT</mark> every shift—absence means urgent clot requiring rapid thrombectomy/angioplasty (< 24 hr) before losing lifetime dialysis lifeline! (2) <mark>NEVER measure BP, start IVs, draw blood, sleep on, or apply tight sleeves/watch/constricting bands on the fistula arm</mark>! (3) Hold <mark>dialyzable medications</mark> (like many beta-blockers, water-soluble antibiotics, lisinopril/water-soluble meds) until AFTER dialysis if ordered!',
    distractorAudit: {
      A: 'Access Loss Error: Absence of thrill/bruit = thrombosis emergency, NOT healing!',
      B: 'Correct Priority Rescue: Immediate nephrologist/vascular STAT alert + zero limb compression.',
      C: 'Strict Forbidden Violation: NEVER puncture or draw blood from a dialysis fistula limb outside hemodialysis cannulation!',
      D: 'Clot Crushing Violation: Cuff inflation crushes residual flow and violates "Limb Alert" protocol.'
    },
    masteryRule: 'AV Fistula Check = Feel THRILL + Hear BRUIT Every Shift! Silence = Clot Emergency (Call MD STAT!) + ZERO BP / IV / Needles / Tight Sleeves on Arm!'
  },
  {
    id: 'cc-rn-04',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Near the end of a patient’s very first <mark>aggressive 4-hour hemodialysis session</mark> (BUN dropped sharply from 132 to 38 mg/dL), the patient suddenly develops <mark>throbbing headache, nausea, restlessness, blurred vision, and generalized tonic-clonic seizure</mark>. What caused this reaction (<mark>Dialysis Disequilibrium Syndrome</mark>)?',
    cues: 'Dialysis Disequilibrium Syndrome (DDS) | <mark>Rapid BUN Removal Out of Blood Leaves Higher Urea Trapped Inside Brain → Osmotic Water Shift Into Brain → Cerebral Edema! → STOP/Slow Dialysis, Anticonvulsants, Prevent With Short Gentle First Sessions!</mark>',
    options: [
      { key: 'A', text: '<mark>Dialysis Disequilibrium Syndrome — rapid drop in blood BUN creates an osmotic gradient pulling water INTO brain cells causing cerebral edema (stop/slow dialysis & notify MD for seizure/osmotic rescue!)</mark>' },
      { key: 'B', text: 'Expected beneficial electrolyte clearance needing faster blood pump speed.' },
      { key: 'C', text: 'Acute pericarditis friction rub.' },
      { key: 'D', text: 'Mild routine caffeine headache.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Because urea crosses the blood-brain barrier slowly, aggressive initial hemodialysis strips blood urea faster than brain urea clears—so water rushes INTO hyperosmolar brain tissue causing acute <mark>cerebral edema / seizures (DDS)</mark>! Prevent by running <mark>first 1–2 dialysis sessions shorter & slower</mark>; if DDS hits mid-run → <mark>stop/slow dialysis, protect airway, IV mannitol/3% NaCl/benzodiazepine per MD</mark>!',
    distractorAudit: {
      A: 'Correct Physiology & Action: Cerebral osmotic edema from ultra-fast initial BUN drop → slow/stop run + neuro/seizure rescue.',
      B: 'Lethal Brain Herniation: Speeding pump pulls BUN even faster and worsens seizures!',
      C: 'Wrong Symptom Cluster: Uremic pericarditis presents with pleuritic chest pain relieved leaning forward + friction rub.',
      D: 'Fatal Dismissal: Headache + confusion + seizure at end of 1st dialysis = DDS!'
    },
    masteryRule: '1st Heavy Dialysis + Headache/Restless/Seizure = Dialysis Disequilibrium Syndrome (Cerebral Edema From Fast BUN Drop) → Slow/Stop Run!'
  },
  {
    id: 'cc-rn-05',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'During <mark>PERITONEAL DIALYSIS (PD)</mark> dwell drainage, the nurse observes two separate findings: (1) On Tuesday morning, the outflow effluent bag looks <mark>CLOUDY, opaque, and fibrinous</mark> with abdominal rebound tenderness & fever 101.2°F; (2) On Wednesday afternoon, <mark>outflow stops draining completely at only 400 mL</mark> despite 2,000 mL infused. Identify exact actions for BOTH:',
    cues: 'Peritoneal Dialysis (PD) Complications | <mark>Cloudy Effluent = PERITONITIS! (Send Culture STAT & Give Intraperitoneal/IV Antibiotics!) | Slow/Stopped Drain = Kinked Tubing / CONSTIPATION / Reposition Side-to-Side (Never Force Pull With Syringe!)</mark>',
    options: [
      { key: 'A', text: 'Cloudy yellow fluid is normal protein nutrition; clamp drain tightly for 24 hours.' },
      { key: 'B', text: '<mark>(1) Cloudy effluent + abdominal tenderness = PERITONITIS emergency (collect effluent sample for WBC/Gram stain/culture STAT & start antibiotics); (2) Poor drain outflow = check tubing kinks, turn patient side-to-side / raise HOB, and treat constipation (never irrigate forcefully without order!)</mark>' },
      { key: 'C', text: 'Give high-dose oral magnesium phosphate enemas daily and flush catheter with unsterile tap water.' },
      { key: 'D', text: 'Pull out the surgically tunneled PD Tenckhoff catheter immediately at bedside.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the #1 Peritoneal Dialysis emergency: <mark>CLOUDY DRAINAGE EFFLUENT = PERITONITIS until proven otherwise</mark> (normal PD effluent is crystal-clear pale yellow; pink-tinged can appear after first implant/menstruation, green = bowel perforation, brown/fecal = perforation, milky white = chyle/triglycerides). For <mark>slow/incomplete outflow</mark>, check kinks/clamps first, <mark>turn side-to-side/ambulate gently</mark>, lower bag further below abdomen, and <mark>prevent constipation</mark> (full colon pushes right against PD catheter tip!)',
    distractorAudit: {
      A: 'Sepsis Trap: Cloudy PD fluid + tender belly is peritonitis emergency!',
      B: 'Correct Dual Protocol: Culture + antibiotics for cloudy peritonitis; unkink/turn side-to-side/clear constipation for sluggish drain.',
      C: 'Phosphate/Contamination Error: Unsterile water guarantees peritonitis; phosphate enemas poison CKD patients!',
      D: 'Surgical Access Destruction: Tunneled Dacron cuffs require surgical removal only if refractory.'
    },
    masteryRule: 'PD Rules: CLOUDY Fluid = Peritonitis (Culture STAT + Abx!) | Slow Drain = Unkink + Turn Side-to-Side + Check Constipation!'
  },
  {
    id: 'cc-rn-06',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following severe <mark>Prerenal ATN ischemic kidney injury</mark>, a hospitalized client enters the <mark>DIURETIC PHASE of AKI</mark>, suddenly producing <mark>4,600 mL of dilute pale urine over 24 hours</mark>. What electrolyte and volume dangers dominate THIS recovery phase (versus the earlier oliguric phase)?',
    cues: 'AKI Phase Shift | <mark>Oliguric Phase (< 400 mL/24 Hr) = Volume OVERLOAD + HYPERkalemia + Acidosis | Diuretic Phase (3–5+ L/24 Hr!) = HYPOVOLEMIA + HYPOkalemia + HYPOnatremia! (Don’t Think They Are Cured Too Early!)</mark>',
    options: [
      { key: 'A', text: 'Acute pulmonary fluid overload and severe hyperkalemia.' },
      { key: 'B', text: '<mark>HYPOVOLEMIA (dehydration/hypotension) and HYPOKALEMIA / HYPONATREMIA from massive high-volume tubular water and electrolyte dumping — monitor BP/weights/electrolytes & switch to electrolyte replacement</mark>.' },
      { key: 'C', text: 'Immediate normalization of BUN/Cr within 4 hours requiring zero IV fluids.' },
      { key: 'D', text: 'Severe hypercalcemic bone fractures.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the 3 AKI recovery phases: (1) <mark>Oliguric</mark> (< 400 mL/day): fluid overload, <mark>HYPERkalemia</mark>, high Phos/low Ca++, acidosis; (2) <mark>Diuretic</mark> (healing tubules filter fluid fast BEFORE regaining concentrating ability → <mark>3–5 L urine/day!</mark>): sudden swing from overload/high K+ into <mark>DEHYDRATION/SHOCK + HYPOKALEMIA + HYPONATREMIA</mark>! (BUN/Cr still lags elevated early in diuretic phase!); (3) <mark>Recovery</mark> (3–12 months).',
    distractorAudit: {
      A: 'Earlier Oliguric Trap: Those characterize the oliguric phase, NOT 4.6 L/day polyuric wasting!',
      B: 'Correct Phase-Shift Risk: Massive dilute diuresis risks rapid hypovolemic shock and plunging K+/Na+!',
      C: 'Lagging Labs: Serum BUN/Cr still remain temporarily elevated early in the diuretic phase.',
      D: 'Wrong Shift: Calcium issues stay hypocalcemic early.'
    },
    masteryRule: 'AKI Flip: Oliguric (< 400 mL) = Overload + HIGH K+ | Diuretic Phase (3–5 L/Day!) = Dehydration + LOW K+ + LOW Na+!'
  },
  {
    id: 'cc-rn-07',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-procedure & post-procedure nursing protocol</mark> prevents <mark>Contrast-Associated Acute Kidney Injury (CA-AKI)</mark> and lactic acidosis in a diabetic patient scheduled for coronary angiography with IV iodinated dye?',
    cues: 'IV Contrast Kidney & Metformin Rule | <mark>Isotonic 0.9% NS Pre/Post-Hydration (Check Baseline Cr/eGFR!) + HOLD METFORMIN Day Of & For 48 Hr Post-Contrast Until Kidney Function Verified Normal!</mark>',
    options: [
      { key: 'A', text: 'Keep NPO without any IV fluids, give metformin 1,000 mg right with contrast, and add ketorolac.' },
      { key: 'B', text: '<mark>Check baseline creatinine/eGFR + shellfish/iodine contrast reaction history, hydrate cleanly with IV isotonic 0.9% NS before & after contrast, and HOLD METFORMIN for 48 hours post-contrast until stable renal function is confirmed</mark>.' },
      { key: 'C', text: 'Administer nephrotoxic gentamicin simultaneously for prophylaxis.' },
      { key: 'D', text: 'Double oral furosemide prior to dye without IV saline.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember why we <mark>HOLD METFORMIN for 48 hr after IV iodinated contrast</mark>: if IV contrast stuns renal tubules transiently, retained metformin causes <mark>rare fatal LACTIC ACIDOSIS</mark>! Best proven protection against contrast AKI = <mark>IV ISOTONIC 0.9% NS hydration pre- and post-procedure</mark> + holding nephrotoxins (NSAIDs, aminoglycosides)!',
    distractorAudit: {
      A: 'Multiple AKI & Lactic Acidosis Errors: Dehydration + metformin + NSAID guarantees nephrotoxic injury.',
      B: 'Correct Bundle: Baseline Cr + pre/post 0.9% NS hydration + hold metformin 48 hr until renal recheck!',
      C: 'Nephrotoxic Synergy: Aminoglycosides dramatically multiply contrast ATN.',
      D: 'Dehydration Hazard: Pre-contrast furosemide dehydration spikes contrast-dye nephropathy!'
    },
    masteryRule: 'IV Iodinated Contrast = Check Baseline Cr + IV 0.9% NS Pre/Post Hydration + HOLD METFORMIN 48 Hr Until Normal Renal Re-Check!'
  },
  {
    id: 'cc-rn-08',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient with septic AKI undergoes continuous <mark>CRRT (Continuous Renal Replacement Therapy)</mark>. What core clinical advantage makes CRRT safer than rapid 3-hour intermittent hemodialysis in a septic patient on norepinephrine with MAP 66 mmHg—and what <mark>citrate anticoagulation lab alert</mark> must the ICU nurse watch?',
    cues: 'CRRT ICU Monitoring | <mark>Gentle Slow 24-Hr Clearance Preserves Hypotensive Pressor-Dependent BP! + Regional Citrate Anticoagulation Binds Serum Calcium → Check Frequent IONIZED CALCIUM + Warm Fluids!</mark>',
    options: [
      { key: 'A', text: '<mark>CRRT clears fluids and solutes slowly 24/7 with minimal hypotensive hemodynamic crashes in pressor-dependent ICU shock; watch for regional CITRATE-induced HYPOCALCEMIA (check ionized Ca++!), circuit clotting, and hypothermia</mark>.' },
      { key: 'B', text: 'CRRT runs 3× faster than hemodialysis to finish in 60 minutes.' },
      { key: 'C', text: 'CRRT requires zero circuit anticoagulation or hypothermia warming monitoring.' },
      { key: 'D', text: 'Citrate locks cause severe acute hypercalcemia.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know CRRT inside ICU exams: rapid standard hemodialysis shifts 2–4 L in 3 hr—crashing shocky ICU patients immediately! <mark>CRRT removes solute/fluid slowly over 24 hours continuously</mark> (stabilizing MAP!). Because <mark>citrate anticoagulation chelates calcium</mark> in the filter circuit, track <mark>systemic IONIZED CALCIUM</mark> continuously (replace IV CaCl2/Ca-gluconate via dedicated systemic port!) + warm blood lines to avoid <mark>hypothermia</mark>!',
    distractorAudit: {
      A: 'Correct ICU Profile: Gentle continuous hemodynamic tolerance + Citrate hypocalcemia & hypothermia vigilance.',
      B: 'Opposite Speed: CRRT is ultra-slow continuous therapy (24/7), NOT rapid 1-hr shifts.',
      C: 'Unsafe Monitoring: Clotted filters lose precious blood volume and hypothermia triggers coagulopathy.',
      D: 'Opposite Ion Shift: Citrate binds Ca++ → severe HYPOCALCEMIA (tingling/arrhythmia/tetany)!'
    },
    masteryRule: 'CRRT = Best For Shocky Unstable ICU AKI (Gentle 24-Hr Clearance) → Watch Citrate HYPOCALCEMIA (Ionized Ca++!), Hypothermia & Circuit Clotting!'
  },
  {
    id: 'cc-rn-09',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>hematologic complication of Chronic Kidney Disease (CKD / ESRD)</mark> results directly from failing kidney synthesis of <mark>erythropoietin (EPO)</mark>, and which lab MUST be replete BEFORE <mark>Epoetin alfa (Epogen)</mark> can raise hemoglobin safely?',
    cues: 'CKD Anemia & Epoetin Alfa Rules | <mark>Normocytic Anemia From Low Renal EPO → Check IRON STORES (Ferritin/Transferrin Sat) First + HOLD Epoetin If Hemoglobin > 11 g/dL or Uncontrolled HTN (Stroke/Thrombosis Black Box!)</mark>',
    options: [
      { key: 'A', text: 'Administer epoetin alfa if Hgb is 12.8 g/dL and BP is 196/112 to raise Hgb to 15 g/dL.' },
      { key: 'B', text: '<mark>Verify adequate IRON stores (serum ferritin / TSAT) before/during Epoetin alfa therapy AND hold dose when Hgb approaches 11–12 g/dL or BP is severely uncontrolled (Black Box thrombosis/stroke/MI risk!)</mark>.' },
      { key: 'C', text: 'Transfuse 4 units packed RBCs weekly as routine first-line CKD anemia maintenance.' },
      { key: 'D', text: 'Restrict all dietary protein and iron while taking epoetin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Two classic Epoetin/Darbepoetin exam traps: (1) You can’t bake red blood cell bread without flour (<mark>IRON!</mark>)—check iron/ferritin alongside EPO! (2) Pushing Hemoglobin above <mark>11–12 g/dL</mark> triggers fatal <mark>AV fistula clots, strokes, DVT, and severe Hypertension</mark> (monitor BP closely & hold Hgb > 11–12 per protocol)!',
    distractorAudit: {
      A: 'Black Box Thrombosis/Stroke Error: Raising Hgb > 11–12 g/dL or dosing into BP 196/112 triggers stroke/MI!',
      B: 'Correct Safe Protocol: Iron adequacy + Hgb ceiling (< 11 g/dL) + BP control.',
      C: 'Allosensitization Hazard: Avoid unnecessary RBC transfusions in ESRD transplant candidates (creates HLA transplant antibodies!).',
      D: 'Opposite Support: Iron supplementation supports erythropoiesis cleanly.'
    },
    masteryRule: 'CKD Epoetin Alfa = Need IRON Ready + Monitor BP Closely + HOLD If Hgb ≥ 11–12 g/dL (Stroke/Clot Black Box!)'
  },
  {
    id: 'cc-rn-10',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An ESRD patient awaiting hemodialysis takes <mark>SEVELAMER (Renvela) or CALCIUM ACETATE (PhosLo)</mark> for <mark>hyperphosphatemia (Phos 7.4 mg/dL, Ca++ 7.6 mg/dL)</mark>. When MUST the patient swallow this phosphorus binder to actually work?',
    cues: 'CKD Bone-Mineral Regulation | <mark>High Phosphorus Pulls Calcium Into Bones/Vessels → Take Phosphate Binders WITH / RIGHT BEFORE EVERY MEAL & SNACK! (Plus Low-Phos Diet: Limit Dairy, Cola, Nuts, Chocolate!)</mark>',
    options: [
      { key: 'A', text: 'On a completely empty stomach at 0300 AM.' },
      { key: 'B', text: '<mark>Take phosphate binders IMMEDIATELY WITH (or right before) EVERY MEAL AND PROTEIN SNACK so they bind dietary phosphorus directly inside the gut before absorption</mark>.' },
      { key: 'C', text: 'Take simultaneously with oral iron and ciprofloxacin inside fasting gastric juice.' },
      { key: 'D', text: 'Skip binders on days eating cheese, dark colas, and peanut butter.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember how phosphate binders work: they act like gut magnets grabbing <mark>FOOD phosphorus</mark> before it enters the blood! Taking Sevelamer/PhosLo on an empty stomach wastes the dose 100%! Also watch <mark>secondary hyperparathyroidism / renal osteodystrophy</mark> (low active Vitamin D calcitriol + high Phos → bone fractures + itchy vascular calcifications!).',
    distractorAudit: {
      A: 'Zero Efficacy: Empty stomach gives the binder zero food phosphate to trap!',
      B: 'Correct Mealtime Rule: Swallow right WITH meals/snacks (avoid dark colas, dairy excess, nuts, chocolate).',
      C: 'Binding Interference: Calcium/sevelamer binds oral iron & fluoroquinolones blocking antibiotic absorption!',
      D: 'Opposite Timing: High-phosphate cheese/nuts/cola snacks NEED binders most!'
    },
    masteryRule: 'Phosphate Binders (Sevelamer / Calcium Acetate) = MUST Take WITH Meals/Snacks! Low-Phos Diet = Cut Dark Cola, Dairy, Nuts, Processed Meats!'
  },
  {
    id: 'cc-rn-11',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client arrives in the ED writhing with <mark>excruciating left flank pain radiating into the groin/testicle ("renal colic")</mark>, nausea, and <mark>gross hematuria</mark> from an acute obstructing ureteral calculus (<mark>nephrolithiasis</mark>). Two hours later he develops <mark>rigors, temperature 102.9°F (39.4°C), and BP 84/48</mark>. Which TWO actions matter most?',
    cues: 'Obstructed Infected Kidney Stone Emergency | <mark>Obstruction + Fever/Rigors (Urosepsis!) = TRUE UROLOGIC EMERGENCY → Strain Urine For Stone, Hydration/Analgesia + Urgent Urology Drainage (Ureteral Stent/Nephrostomy) + IV Abx STAT!</mark>',
    options: [
      { key: 'A', text: 'Discharge home immediately with oral tamsulosin and instructions to stay on strict bedrest without fluids.' },
      { key: 'B', text: '<mark>Recognize obstructing stone + fever 102.9°F + hypotension = UROSEPSIS EMERGENCY requiring IV fluids, blood/urine cultures + STAT IV antibiotics, and emergency urologic decompression (stent/nephrostomy), alongside straining all urine for stone analysis</mark>.' },
      { key: 'C', text: 'Clamp the Foley catheter for 6 hours to build hydrostatic flushing pressure.' },
      { key: 'D', text: 'Give high-dose oral ibuprofen without assessing serum creatinine or cultures.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Simple non-infected kidney stone = pain control (ketorolac/morphine) + fluids + strain ALL urine + walk if able + tamsulosin. <mark>HOWEVER: Obstructed Kidney Stone + FEVER/CHILLS/HYPOTENSION = Septic Push-Behind-Plug ("Pyonephrosis")</mark>—pushing pus straight into renal veins into fatal septic shock unless <mark>decompressed urgently via ureteral stent or percutaneous nephrostomy + STAT IV Abx</mark>!',
    distractorAudit: {
      A: 'Fatal Sepsis Discharge: Fever + hypotension behind an obstructed stone kills rapidly!',
      B: 'Correct Urologic Emergency: Infected obstructed stone = STAT Abx + fluids + emergency stent/nephrostomy + strain urine.',
      C: 'Urosepsis / Rupture Error: Clamping worsens septic pelvic reflux.',
      D: 'AKI/Sepsis Hazard: NSAIDs worsen kidney ischemia in hypotensive sepsis.'
    },
    masteryRule: 'Kidney Stone Routine = Fluids + Strain Urine + Analgesia + Ambulate | Kidney Stone + FEVER/Low BP = Infected Obstruction Urosepsis → IV Abx + Urgent Stent/Nephrostomy!'
  },
  {
    id: 'cc-rn-12',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>uremic toxin clinical cues</mark> indicate an end-stage CKD client urgently needs <mark>initiation or intensification of hemodialysis</mark> ("<mark>AEIOU</mark>" dialysis emergencies)?',
    cues: 'Urgent Dialysis Indications ("AEIOU") | <mark>Acidosis (Refractory pH < 7.1), Electrolytes (K+ > 6.5/ECG), Intoxications (Lithium/Salicylates/Methanol), Overload (Refractory Pulmonary Edema), Uremia (Pericardial Friction Rub, Encephalopathy Asterixis, Bleeding!)</mark>',
    options: [
      { key: 'A', text: 'Stable chronic anemia Hgb 10.4 g/dL and mild ankle trace edema.' },
      { key: 'B', text: '<mark>Audible pericardial friction rub (uremic pericarditis!), flapping hand tremor (asterixis / uremic encephalopathy), refractory K+ 6.9 mEq/L, and diuretic-unresponsive pulmonary edema</mark>.' },
      { key: 'C', text: 'Isolated mild dry skin itch controlled by lotion with normal electrolytes.' },
      { key: 'D', text: 'Mild fasting glucose 128 mg/dL.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>AEIOU</mark> for emergent dialysis! Particularly catch <mark>UREMIC PERICARDIAL FRICTION RUB</mark> (scratchy leather sound + chest pain better leaning forward—risks hemorrhagic tamponade unless dialyzed STAT; note: avoid heavy systemic heparin in uremic pericarditis!) and <mark>UREMIC ENCEPHALOPATHY (asterixis liver/renal flap + confusion)</mark>!',
    distractorAudit: {
      A: 'Chronic Manageable CKD: Does not need crash dialysis.',
      B: 'Correct AEIOU Indications: Uremic pericarditis/asterixis + refractory K+ + refractory edema = Dialysis STAT!',
      C: 'Chronic Uremic Pruritus: Managed with phosphate binders/emollients.',
      D: 'Unrelated.'
    },
    masteryRule: 'Emergent Dialysis ("AEIOU"): Acidosis + Electrolytes (High K+) + Intoxications + Overload (Pulmonary Edema) + Uremia (Pericardial Friction Rub / Asterixis)!'
  },
  {
    id: 'cc-rn-13',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Following <mark>TURP (Transurethral Resection of the Prostate)</mark> with <mark>Continuous Bladder Irrigation (CBI)</mark>, the nurse observes bright-red thick clots occluding outflow while the patient complains of severe painful <mark>lower suprapubic bladder spasms and urge to void</mark>. What is the nurse’s PRIORITY bedside action?',
    cues: 'Post-TURP CBI Troubleshooting | <mark>Check Tubing Kinks First → Titrate Clear 0.9% NS CBI Rate Faster (Light Pink "Fruit Punch" Goal; NEVER Dark Ketchup Clots!) → Manually Irrigate Clots With Sterile NS Piston Syringe Per Order → Give Belladonna-Opioid/Oxybutynin ONLY After Confirming Patent Outflow!</mark>',
    options: [
      { key: 'A', text: 'Give oxybutynin bladder-relaxant immediately without checking catheter patency.' },
      { key: 'B', text: '<mark>Inspect catheter & outflow tubing for kinks/clot obstruction FIRST, manually irrigate gently with sterile 0.9% NS per order to clear obstructing clots (ensure intake ≤ output!), and keep CBI flowing briskly enough for pale pink urine (hold anticholinergic spasm meds if catheter is blocked!)</mark>.' },
      { key: 'C', text: 'Switch the CBI solution bottle to sterile water for clearer visualization.' },
      { key: 'D', text: 'Remove the large 3-way Foley catheter completely at bedside.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the #1 Post-TURP / CBI rule: <mark>Bladder spasms can just mean the Foley is blocked by a blood clot</mark>—check patency & clear clots FIRST before masking obstruction with spasm medication! Also NEVER run plain <mark>sterile water</mark> for continuous CBI because open prostatic venous sinuses absorb hypotonic fluid → fatal <mark>TURP Syndrome (acute dilutional hyponatremia/cerebral edema!)</mark>—ALWAYS use <mark>0.9% Normal Saline</mark>!',
    distractorAudit: {
      A: 'Masking Obstruction Trap: Treating spasms before clearing a clotted catheter causes bladder distension & worsening hemorrhage!',
      B: 'Correct CBI Priority: Verify patency/unkink/irrigate clots per order → maintain pale-pink 0.9% NS CBI flow.',
      C: 'TURP Syndrome Hazard: Hypotonic sterile water absorbs via open prostatic veins causing severe hyponatremic seizures!',
      D: 'Hemorrhage Loss of Tamponade: Never pull a post-TURP 3-way traction catheter—its large balloon directly tamponades prostatic bed bleeding!'
    },
    masteryRule: 'CBI Post-TURP = Always Use 0.9% NS (Not Water!), Target Light Pink Outflow, Check Patency/Clots BEFORE Giving Spasm Meds, Never Pull Traction Foley!'
  },
  {
    id: 'cc-rn-14',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications MUST be avoided or adjusted in Acute Kidney Injury / Stage 4–5 CKD</mark> because of direct nephrotoxicity or fatal metabolite/electrolyte buildup?',
    cues: 'Renal Drug Danger List | <mark>NSAIDs (Ibuprofen/Ketorolac), Aminoglycosides (Gentamicin — Check Troughs!), IV Iodinated Contrast, Vancomycin (Check Trough 10–20/AUC!), Fleet Phosphate Enemas & Milk of Magnesia, Morphine Active Metabolites/Meperidine!</mark>',
    options: [
      { key: 'A', text: '<mark>Ketorolac/Ibuprofen (NSAIDs), Fleet sodium-phosphate enemas, Milk of Magnesia, Gentamicin without troughs, and Meperidine (neurotoxic normeperidine seizures!)</mark>.' },
      { key: 'B', text: 'Hydromorphone (Dilaudid) or Fentanyl carefully renally adjusted under monitoring.' },
      { key: 'C', text: 'Acetaminophen within safe daily ceiling.' },
      { key: 'D', text: 'Sevelamer carbonate taken with meals.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know why <mark>Morphine</mark> & <mark>Meperidine (Demerol)</mark> sit on CKD red lists: active <mark>M3G/M6G morphine metabolites</mark> and <mark>normeperidine</mark> accumulate in failing kidneys causing prolonged respiratory coma or <mark>myoclonus seizures</mark> (<mark>fentanyl / cautious hydromorphone</mark> safer!). Also <mark>Fleet enemas + Milk of Magnesia</mark> cause toxic <mark>hyperphosphatemia/hypermagnesemia</mark>!',
    distractorAudit: {
      A: 'Correct Danger Stack: NSAIDs, Mg/Phos laxatives, unmonitored aminoglycosides, and meperidine are classic renal hazards.',
      B: 'Relatively Safer Analgesics: Fentanyl lacks toxic active renal metabolites.',
      C: 'Relatively Safe: Liver-metabolized analgesic.',
      D: 'Intended CKD Drug: Safely binds gut phosphate.'
    },
    masteryRule: 'CKD/AKI Drug Ban = NSAIDs (Ketorolac!) + Fleet/Milk of Magnesia + Meperidine (Seizures!) + Gentamicin/Vancomycin Without Levels!'
  },
  {
    id: 'cc-rn-15',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Forty-eight hours after receiving a <mark>cadaveric KIDNEY TRANSPLANT</mark>, the patient develops <mark>sudden fever 101.6°F, rising serum creatinine from 1.2 to 2.6 mg/dL, graft site tenderness/swelling over the lower abdomen, weight gain, and oliguria</mark>. How should the nurse interpret these findings and educate on lifelong <mark>immunosuppression</mark>?',
    cues: 'Acute Kidney Transplant Rejection | <mark>Fever + Tender Swollen Graft + Rising Creatinine + Falling UOP + Hypertension = ACUTE REJECTION → Report STAT (High-Dose Steroids/ATG); Lifesaving Lifelong Tacrolimus/Mycophenolate/Prednisone!</mark>',
    options: [
      { key: 'A', text: 'Expected minor scar healing; discontinue tacrolimus immediately to let kidneys strengthen naturally.' },
      { key: 'B', text: '<mark>ACUTE TRANSPLANT REJECTION — notify transplant team IMMEDIATELY for urgent biopsy/high-dose IV methylprednisolone rescue, and reinforce NEVER stopping lifelong anti-rejection meds (tacrolimus/mycophenolate — avoid live vaccines & grapefruit!)</mark>.' },
      { key: 'C', text: 'Routine bladder spasm relieved by stopping fluids completely.' },
      { key: 'D', text: 'Administer live MMR/Varicella booster immediately tomorrow.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Renal Transplant Rejection Cues cold: <mark>Fever + Graft Tenderness/Swelling (new kidney sits right in anterior iliac fossa!) + Rising BUN/Cr + Falling UOP + Weight Gain + HTN</mark>! Note <mark>hyperacute rejection</mark> hits within minutes–hours on OR table; <mark>acute rejection</mark> strikes days–months (often reversible with pulse IV steroids if caught early!). Lifelong <mark>tacrolimus</mark> requires <mark>trough blood monitoring (nephrotoxic/hyperglycemia/hyperkalemia/tremor + ZERO grapefruit!)</mark> and <mark>NO live vaccines</mark>!',
    distractorAudit: {
      A: 'Graft Death Error: Stopping tacrolimus causes total irreversible transplant loss!',
      B: 'Correct Rescue & Education: Report acute rejection cues STAT; never skip immunosuppressants; avoid grapefruit/live vaccines.',
      C: 'Wrong Condition: Creatinine jumping 1.2 → 2.6 + graft tenderness = parenchymal rejection.',
      D: 'Live Vaccine Contraindication: Live vaccines can cause disseminated infection in immunosuppressed transplant recipients!'
    },
    masteryRule: 'Kidney Transplant Rejection = Fever + Tender/Swollen Iliac Graft + Rising Cr + Falling UOP → Report STAT! Lifelong Immunosuppression = Zero Missed Doses + Zero Grapefruit + Zero Live Vaccines!'
  },
  {
    id: 'cc-rn-16',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which renal patient requires <mark>IMMEDIATE bedside rescue priority</mark> over the other three?',
    cues: 'Renal ICU Triage | <mark>Dialysis Patient K+ 7.1 With Widened QRS vs Cloudy Peritoneal Effluent Stable Vitals vs Scheduled Pre-Dialysis Weight</mark>',
    options: [
      { key: 'A', text: 'An ESRD patient waiting calmly for routine afternoon dialysis with stable vitals and K+ 4.7.' },
      { key: 'B', text: '<mark>An oliguric AKI patient whose K+ returned 7.1 mEq/L while telemetry just shifted from peaked T waves into a wide bizarre QRS pattern</mark>.' },
      { key: 'C', text: 'A post-TURP patient draining clear pale-pink 0.9% NS CBI without pain.' },
      { key: 'D', text: 'A CKD patient asking when to swallow sevelamer with lunch.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Widening QRS at <mark>K+ 7.1 mEq/L</mark> sits <mark>seconds–minutes away from ventricular fibrillation / sine-wave cardiac arrest</mark>—push <mark>IV Calcium Gluconate STAT</mark>, Insulin+D50W, Albuterol, and crash dialysis!',
    distractorAudit: {
      A: 'Stable Pre-Dialysis: Safe baseline.',
      B: 'Correct #1 Imminent Arrest: K+ 7.1 widening QRS kills in seconds without IV Calcium Gluconate!',
      C: 'Target Post-TURP: Clear pale pink without spasms is goal.',
      D: 'Educational Query: Non-emergent.'
    },
    masteryRule: 'K+ > 6.5–7.0 + Widening QRS = Immediate Pre-Arrest Emergency → IV Calcium Gluconate STAT!'
  },
  {
    id: 'cc-rn-17',
    domains: ['crit-renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>electrolyte & hematologic lab cluster</mark> characterizes untreated chronic <mark>End-Stage Renal Disease (ESRD)</mark> before hemodialysis?',
    cues: 'Classic Chronic ESRD Lab Signature | <mark>HIGH K+, HIGH Phosphorus, HIGH BUN/Cr/Mg++, LOW Calcium (Inverse Ca/Phos!), LOW Hgb/Hct (Normocytic Anemia), Metabolic ACIDOSIS (Low HCO3-!)</mark>',
    options: [
      { key: 'A', text: '<mark>Hyperkalemia, Hyperphosphatemia, HYPOCALCEMIA, Normocytic Anemia (low EPO), Metabolic Acidosis (low HCO3-), and elevated BUN/Creatinine</mark>.' },
      { key: 'B', text: 'Hypokalemia, Hypophosphatemia, Hypercalcemia, Polycythemia, and Metabolic Alkalosis.' },
      { key: 'C', text: 'Normal electrolytes with elevated albumin 6.0 g/dL.' },
      { key: 'D', text: 'Hypernatremia 175 with potassium 2.1.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Failed kidneys retain <mark>K+, Phosphorus, H+ Acid, Magnesium, BUN/Cr</mark>; fail to activate Vitamin D (so calcium drops = <mark>HYPOCALCEMIA</mark> because high phosphate also pulls Ca++ down!); and fail to make EPO (<mark>Anemia</mark>)! Teach ESRD diet carefully: limit <mark>K+ (bananas, oranges, potatoes, tomatoes, avocado, salt substitutes!), Phosphorus (dairy/cola/nuts), Sodium & Fluids (interdialytic weight gain limits!)</mark>, while giving <mark>adequate protein ONCE on dialysis</mark> (dialysis strips amino acids)!',
    distractorAudit: {
      A: 'Exact ESRD Lab Pattern: High K/Phos/BUN/Cr + Low Ca/Hgb/HCO3-!',
      B: 'Inverted Profile: Every value points opposite.',
      C: 'Wrong Pattern: ESRD typically causes hypoalbuminemia/protein wasting.',
      D: 'Wrong Profile: Rarely high Na+ / low K+ in pre-dialysis ESRD.'
    },
    masteryRule: 'Untreated ESRD = HIGH K+, Phos, Mg, BUN/Cr | LOW Ca++, Hgb (No EPO), HCO3- (Acidosis)!'
  },
  {
    id: 'cc-rn-18',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>AV FISTULA PROTECTION RULES</mark> must ALL hospital staff and the ESRD patient follow continuously? <mark>Select all that apply.</mark>',
    cues: 'AV Fistula Limb Alert Precautions | <mark>NO BP Cuffs, NO Venipuncture/IV Lines, Palpate Thrill & Auscultate Bruit Regularly, No Tight Watches/Sleeves/Carrying Heavy Groceries on Access Arm, Place Limb-Alert Wristband</mark>',
    options: [
      { key: 'A', text: '<mark>Place a visible "Limb Alert / No BP, No IV, No Needlesticks" wristband and bedside sign on the fistula side</mark>.' },
      { key: 'B', text: '<mark>Assess palpable vibration (thrill) and auscultate machinery-like murmur (bruit) every shift and report absence immediately</mark>.' },
      { key: 'C', text: '<mark>Instruct patient never to sleep on that arm, wear tight watchbands/cuffs, or carry heavy grocery bags with the fistula arm</mark>.' },
      { key: 'D', text: '<mark>Wait ~6–12 weeks for surgical AV fistula maturation before hemodialysis cannulation (unlike synthetic AV graft which matures faster ~2–4 wk)</mark>.' },
      { key: 'E', text: 'Use the AV fistula arm for emergency peripheral IV saline boluses whenever hand veins look small.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember surgical difference too: <mark>AV Fistula</mark> (native vein-artery anastomosis) takes <mark>~6–12 weeks</mark> to arterialize/mature cleanly yet lasts longest with fewest clots/infections; <mark>AV Graft</mark> (synthetic) heals faster (~2–4 wk) yet clots/infects easier! Neither is EVER used for BP or non-dialysis IVs/labs!',
    distractorAudit: {
      A: 'Mandatory Alert: Prevents accidental cuff/needle destruction.',
      B: 'Critical Assessment: Thrill + Bruit confirm open flow.',
      C: 'Patient Teaching: Prevents external compression thrombosis.',
      D: 'Accurate Timing: Fistula takes ~6–12 wk (longer than graft) to mature.',
      E: 'Fatal Access Violation: NEVER place peripheral IVs into an AV fistula limb!'
    },
    masteryRule: 'Fistula Law = NO BP / NO Needles / NO Tight Sleeves + Check Thrill & Bruit + Fistula Matures Slowly (~6–12 Wk)!'
  },
  {
    id: 'cc-rn-19',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which foods MUST be <mark>RESTRICTED in an oliguric ESRD patient with recurrent HYPERKALEMIA (K+ 5.8 mEq/L)</mark>? <mark>Select all that apply.</mark>',
    cues: 'High-Potassium Dietary Restrictions | <mark>Bananas, Oranges/Orange Juice, Tomatoes/Marinara, Potatoes/French Fries, Avocados, Cantaloupe/Dried Fruits, Spinach, KCl Salt Substitutes</mark>',
    options: [
      { key: 'A', text: '<mark>Orange juice, cantaloupe, and bananas</mark>.' },
      { key: 'B', text: '<mark>Baked potatoes, French fries, and tomato marinara sauce</mark>.' },
      { key: 'C', text: '<mark>Avocados, dried raisins/prunes, and spinach</mark>.' },
      { key: 'D', text: '<mark>Potassium-chloride salt substitutes ("Lite Salt / No-Salt")</mark>.' },
      { key: 'E', text: 'Crisp peeled apples, white rice, green beans, and canned pears (drained).' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know top potassium bombs cold: <mark>Potatoes (worst hidden K+!), Tomatoes, Oranges/Bananas/Melons, Avocados, Dried fruit, Spinach, & KCl Salt Substitutes</mark>! Low-K+ swaps (<mark>apples, berries, grapes, peaches/pears, green beans, white bread/rice</mark>) keep serum K+ safe between dialysis!',
    distractorAudit: {
      A: 'High K+ Trap: Citrus, melon, bananas.',
      B: 'High K+ Trap: Potatoes & tomatoes pack huge potassium.',
      C: 'High K+ Trap: Avocados, spinach, dried fruit.',
      D: 'Hidden K+ Bomb: Pure KCl salt substitutes trigger lethal hyperkalemia!',
      E: 'Safe Low-K+ Choices: Apples, white rice, green beans, drained pears.'
    },
    masteryRule: 'Cut High-K+ Foods: Potatoes, Tomatoes, Oranges, Bananas, Melons, Avocados, Spinach, KCl Salt Substitutes! Eat Apples, Grapes & Green Beans!'
  },
  {
    id: 'cc-rn-20',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-dialysis safety checks and medication holds</mark> MUST the floor nurse verify on the morning of scheduled intermittent hemodialysis?',
    cues: 'Pre-Dialysis Morning Checklist | <mark>Hold Dialyzable Meds (Water-Soluble Abx, Lisinopril, Many Antihypertensives Unless Ordered Due to Intradialytic Hypotension!), Check Dry Weight & Pre-Dialysis Vitals, Assess Fistula Thrill/Bruit</mark>',
    options: [
      { key: 'A', text: '<mark>Measure baseline pre-dialysis weight (compares to dry weight!), standing/sitting BP, temperature, and serum K+</mark>.' },
      { key: 'B', text: '<mark>Verify which scheduled morning medications (especially vasodilators/antihypertensives that cause severe intradialytic hypotension and water-soluble antibiotics/vitamins that dialyze right out!) should be HELD until AFTER dialysis</mark>.' },
      { key: 'C', text: '<mark>Palpate AV fistula thrill & auscultate bruit clearly prior to transport</mark>.' },
      { key: 'D', text: '<mark>Avoid invasive arterial/anticoagulant-risky procedures immediately before/during heparinized hemodialysis</mark>.' },
      { key: 'E', text: 'Administer full morning IV hydralazine + metoprolol + nifedipine right before dialysis without calling nephrologist.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Giving strong <mark>antihypertensives/vasodilators right before hemodialysis</mark> causes catastrophic <mark>intradialytic hypotension</mark> when ultrafiltration removes 2–3 liters! And giving dialyzable <mark>IV vancomycin/water-soluble meds</mark> 30 min before dialysis wastes the dose straight into the dialysate drain! Verify hold list with dialysis RN/MD!',
    distractorAudit: {
      A: 'Essential Baseline: Pre-dialysis weight & BP guide fluid ultrafiltration goal.',
      B: 'Critical Pharm Safety: Hold dialyzable & BP-crashing meds until post-dialysis per order.',
      C: 'Access Verification: Confirms patent fistula pre-chair.',
      D: 'Bleed Protection: Hemodialysis routinely uses heparin anticoagulation.',
      E: 'Shock Error: Stacking 3 antihypertensives pre-ultrafiltration crashes BP!'
    },
    masteryRule: 'Morning of Dialysis = Weigh + Vitals + Check Thrill/Bruit + Call/Hold BP-Dropping & Dialyzable Meds Until AFTER Dialysis!'
  },
  {
    id: 'cc-rn-21',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>manifestations belong to ACUTE KIDNEY TRANSPLANT REJECTION</mark> requiring immediate transplant team reporting? <mark>Select all that apply.</mark>',
    cues: 'Acute Renal Transplant Rejection | <mark>Sudden Fever (> 100.4°F), Pain/Swelling/Hardness Over Iliac Transplant Graft, Rising Creatinine/BUN, Oliguria (< 30 mL/hr), Sudden Weight Gain/HTN</mark>',
    options: [
      { key: 'A', text: '<mark>Sudden oliguria or anuria dropping well below baseline output</mark>.' },
      { key: 'B', text: '<mark>Tenderness, warmth, firmness, and swelling over the lower-quadrant transplanted kidney site</mark>.' },
      { key: 'C', text: '<mark>Abrupt fever ≥ 100.4°F (38°C) and flu-like malaise</mark>.' },
      { key: 'D', text: '<mark>Sharp upward spike in serum creatinine/BUN, blood pressure elevation, and sudden fluid weight gain</mark>.' },
      { key: 'E', text: 'Immediate brisk diuresis of 3,000 mL clear urine with creatinine falling to 0.8 mg/dL.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember where a kidney transplant lives: <mark>anterior lower iliac fossa (RLQ/LLQ)</mark>, NOT back flank! Acute T-cell/antibody attack swells that superficial kidney causing <mark>graft tenderness + fever + oliguria + jumping Cr + weight/BP surge</mark>. Option E shows joyful healthy graft function!',
    distractorAudit: {
      A: 'Rejection Red Flag: Falling urine output.',
      B: 'Rejection Red Flag: Iliac fossa graft inflammation.',
      C: 'Rejection Red Flag: Immune fever cytokine surge.',
      D: 'Rejection Red Flag: Rising Cr + fluid retention HTN.',
      E: 'Healthy Graft Function: Brisk urine output + normalizing Cr.'
    },
    masteryRule: 'Kidney Transplant Rejection = Iliac Graft Pain/Swelling + Fever + Rising Cr + Oliguria + Weight/BP Jump → Report Immediately!'
  },
  {
    id: 'cc-rn-22',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which steps prevent <mark>CATHETER-ASSOCIATED URINARY TRACT INFECTION (CAUTI)</mark> across inpatient critical-care and acute units? <mark>Select all that apply.</mark>',
    cues: 'CAUTI Prevention Bundle | <mark>Insert ONLY For Strict Indications (Never Just Nurse Convenience!), Strict Sterile Insertion, Closed Drainage System Always, Bag Strictly BELOW Bladder Never Touching Floor, Remove Daily ASAP ("Nurse-Driven Protocol")</mark>',
    options: [
      { key: 'A', text: '<mark>Avoid placing indwelling Foleys for incontinence or nursing convenience — use external condom/wick catheters or scheduled toileting instead</mark>.' },
      { key: 'B', text: '<mark>Maintain strict surgical sterile technique on insertion and secure tubing properly to thigh to stop urethral friction</mark>.' },
      { key: 'C', text: '<mark>Keep collection bag ALWAYS below bladder level (never resting on the floor) without dependent tubing loops</mark>.' },
      { key: 'D', text: '<mark>Review Foley necessity DAILY and remove immediately once strict I&O/obstruction/peri-op criteria resolve</mark>.' },
      { key: 'E', text: 'Disconnect the drainage tubing daily to irrigate with sterile water routinely for cleanliness.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Duration is the #1 CAUTI driver! Breaking a closed drainage system routinely (E) introduces ascending gram-negative rods straight into the bladder!',
    distractorAudit: {
      A: 'Core Evidence: Restricting Foley placement prevents CAUTI best.',
      B: 'Core Evidence: Aseptic insertion + securement lock.',
      C: 'Core Evidence: Gravity flow below bladder off the floor prevents reflux.',
      D: 'Core Evidence: Daily stop-order prompts earliest safe removal.',
      E: 'Infection Breach: Never break closed sterile drainage or routinely irrigate clean Foleys!'
    },
    masteryRule: 'CAUTI Bundle = Strict Indications Only + Aseptic Securement + Bag Below Bladder Off Floor + Never Break Closed System + Daily Removal Audit!'
  },
  {
    id: 'cc-rn-23',
    domains: ['crit-renal'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>findings confirm successful recovery during and after emergency HYPERKALEMIA (K+ 6.9) + Oliguric AKI intervention</mark>? <mark>Select all that apply.</mark>',
    cues: 'Hyperkalemia & AKI Recovery Proof | <mark>Peaked T Waves & Wide QRS Normalize to Sinus, K+ Drops Safely Toward 4.0–4.9, Glucose Stays Safe Post-Insulin+D50W, UOP Recovers ≥ 30 mL/hr</mark>',
    options: [
      { key: 'A', text: '<mark>Telemetry rhythm returns cleanly from wide QRS / peaked T waves back to narrow-QRS normal sinus rhythm</mark>.' },
      { key: 'B', text: '<mark>Serial serum potassium decreases safely into 4.0–4.9 mEq/L post-dialysis/shifters</mark>.' },
      { key: 'C', text: '<mark>Blood glucose remains stable (85–150 mg/dL) during hourly monitoring after IV regular insulin + D50W</mark>.' },
      { key: 'D', text: '<mark>Urine output restores steadily ≥ 30–50 mL/hr with creatinine beginning to trend downward</mark>.' },
      { key: 'E', text: 'Client remains anuric with K+ climbing to 7.4 mEq/L while awaiting morning labs.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember that <mark>IV Regular Insulin + D50W</mark> drops potassium fast, BUT D50 glucose burns off faster than insulin clears in renal failure—meaning <mark>DELAYED REBOUND HYPOGLYCEMIA</mark> hits 2–4 hours later unless checked hourly!',
    distractorAudit: {
      A: 'Cardioprotection Proven: Normal QRS/T restoration.',
      B: 'Electrolyte Clearance Proven: Safe normal K+ range.',
      C: 'Safety Checked: Guarded against delayed post-insulin-D50 hypoglycemia in AKI!',
      D: 'Renal Recovery Proven: Rising urine output + falling Cr.',
      E: 'Unresolved Crisis: Persistent anuria + K+ 7.4 demands STAT rescue dialysis!'
    },
    masteryRule: 'Post-Hyperkalemia Rescue Checks = Narrow QRS Returned + K+ Normalizing + Hourly Glucose Checks (Avoid Delayed Post-D50/Insulin Hypoglycemia in AKI!)!'
  },

  // ==================== DOMAIN 51: crit-neuro (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'cc-nr-01',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 67-year-old man arrives in the ED with sudden <mark>right-sided facial droop, slurred expressive aphasia, and dense right arm paralysis that began cleanly 55 MINUTES AGO ("Last Known Well")</mark>. What single emergency diagnostic test MUST occur <mark>BEFORE ANY aspirin, heparin, or IV thrombolytic (alteplase/tenecteplase)</mark> can be given?',
    cues: 'Acute Stroke Door-to-CT Law | <mark>STAT NON-CONTRAST HEAD CT (Rule Out Hemorrhagic vs Ischemic Stroke Within 20–25 Min!) + Fingerstick Glucose (Rule Out Stroke-Mimic Hypoglycemia!) + Swallow Screen Before Anything PO!</mark>',
    options: [
      { key: 'A', text: 'Give chewed aspirin 324 mg and start IV alteplase immediately in the ambulance.' },
      { key: 'B', text: '<mark>Obtain a STAT NON-CONTRAST HEAD CT (rules out intracranial hemorrhage!) AND fingerstick glucose immediately before ANY antiplatelet or thrombolytic</mark>.' },
      { key: 'C', text: 'Give a cup of water with oral clopidogrel to test swallowing first.' },
      { key: 'D', text: 'Wait for a 24-hour brain MRI before calling the stroke team.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the #1 Acute Stroke time-clock law: <mark>Ischemic & Hemorrhagic strokes look 100% IDENTICAL on physical exam</mark>! Giving aspirin/tPA BEFORE a <mark>STAT Non-Contrast Head CT</mark> turns a brain bleed into instant fatal brainstem herniation! Also grab <mark>fingerstick blood glucose STAT</mark> (BG 28 mimics stroke!). Keep <mark>STRICT NPO UNTIL FORMAL DYSPHAGIA SWALLOW SCREEN PASSES</mark>!',
    distractorAudit: {
      A: 'Fatal Brain Bleed Error: Giving tPA/aspirin blindly without ruling out intracranial hemorrhage kills!',
      B: 'Correct Stroke Protocol: STAT Non-contrast Head CT + Blood Glucose FIRST before antithrombotics!',
      C: 'Aspiration Pneumonia Trap: NEVER give oral water/pills to a stroke patient before formal swallow screening!',
      D: 'Time-Is-Brain Violation: 1.9 million neurons die per minute—CT within ≤ 20–25 min, IV thrombolytic window ≤ 3–4.5 hr!'
    },
    masteryRule: 'Sudden Stroke Deficits = 1. Fingerstick Glucose + STAT NON-CONTRAST HEAD CT FIRST (Rule Out Bleed!) + Strict NPO Until Swallow Screen Passes!'
  },
  {
    id: 'cc-nr-02',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Head CT confirms <mark>zero hemorrhage</mark> (acute left MCA ischemic stroke, symptom onset 75 minutes ago), and <mark>IV ALTEPLASE (tPA)</mark> is ordered—yet current <mark>BP reads 198/112 mmHg</mark>. What strict pre- & post-thrombolytic blood-pressure threshold & line safety rules apply?',
    cues: 'Ischemic Stroke Thrombolytic BP Law | <mark>Must Gently Lower BP < 185/110 BEFORE Starting tPA (IV Labetalol/Nicardipine) & Keep < 180/105 For First 24 Hr Post-tPA! (ZERO Invasive Foley/NG/A-Line/Venipuncture × 24 Hr If Avoidable!)</mark>',
    options: [
      { key: 'A', text: 'Push tPA immediately at BP 198/112 and aggressively drop BP to 100/60.' },
      { key: 'B', text: '<mark>Gently lower BP below 185/110 mmHg (via IV labetalol/nicardipine) BEFORE infusing tPA, keep BP < 180/105 for 24 hr post-tPA (DO NOT crash BP too low < 150!), and avoid anticoagulants/antiplatelets & invasive Foley/NG punctures × 24 hr</mark>.' },
      { key: 'C', text: 'Place two fresh nasogastric tubes and arterial lines immediately after starting alteplase.' },
      { key: 'D', text: 'Start IV heparin infusion simultaneously alongside alteplase.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact Stroke BP rules cleanly: (1) <mark>Getting tPA</mark> → <mark>< 185/110 BEFORE tPA</mark>, <mark>< 180/105 for 24 hr AFTER tPA</mark> (prevents fatal hemorrhagic transformation!). (2) <mark>NOT getting tPA (permissive hypertension!)</mark> → DO NOT treat ischemic stroke BP unless <mark>> 220/120</mark> because collateral brain penumbra NEEDS pressure to perfuse! (3) Avoid <mark>aspirin/heparin/Foley/NG/IM shots for 24 hr post-tPA</mark>!',
    distractorAudit: {
      A: 'Double Trap: tPA > 185/110 causes brain hemorrhage; crashing BP to 100/60 infarcts salvageable brain penumbra!',
      B: 'Correct Stroke Pharmacology: < 185/110 pre-tPA, < 180/105 post-tPA, zero heparin/aspirin/unneeded lines × 24 hr.',
      C: 'Hemorrhage Trigger: Post-tPA Foley/NG/arterial punctures cause massive mucosal bleeding!',
      D: 'Fatal Bleed Error: Never give heparin/aspirin/warfarin for 24 hr post-tPA until 24-hr CT clears bleed!'
    },
    masteryRule: 'Ischemic Stroke tPA BP Law: Pre-tPA < 185/110 | Post-tPA < 180/105 | Non-tPA Permissive HTN Up to 220/120! No Heparin/Aspirin/NG/Foley × 24 Hr Post-tPA!'
  },
  {
    id: 'cc-nr-03',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 46-year-old woman screaming "<mark>THE WORST THUNDERCLAP HEADACHE OF MY LIFE!</mark>" collapses briefly with nuchal rigidity and photophobia. Head CT shows <mark>Subarachnoid Hemorrhage (SAH)</mark> from a ruptured berry aneurysm. Which specific calcium-channel blocker prevents <mark>delayed cerebral VASOSPASM</mark> without crashing systemic BP dangerously?',
    cues: 'Subarachnoid Hemorrhage (SAH) Care | <mark>NIMODIPINE (Oral/NG Capsule Only — NEVER Give IV Because Accidental IV Administration Causes Fatal Shock!) + Aneurysm Precaution (Quiet Dim Room, Stool Softeners, Zero Straining, HOB 30°!)</mark>',
    options: [
      { key: 'A', text: 'Push nimodipine liquid capsule contents directly IV push.' },
      { key: 'B', text: '<mark>Administer oral/enteral NIMODIPINE (check BP beforehand; NEVER administer IV due to fatal cardiac arrest risk!), enforce aneurysm precautions (dim quiet room, strict bedrest HOB 30°, stool softeners—zero Valsalva straining!), and prepare urgent coiling/clipping</mark>.' },
      { key: 'C', text: 'Administer IV alteplase thrombolysis immediately.' },
      { key: 'D', text: 'Encourage vigorous daily enemas and coughing exercises.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge SAH Black Box warning & nursing bundle! Peak <mark>cerebral vasospasm</mark> strikes days 4–14 after SAH—give <mark>NIMODIPINE enterally (PO/NG only!)</mark> to dilate cerebral arterioles (<mark>FATAL Black Box Error if withdrawn into an IV syringe and pushed IV → instant arrest!</mark>). Keep <mark>HOB 30°, dim quiet room, zero straining/Valsalva</mark> (avoid sudden ICP spike rupturing aneurysm again!).',
    distractorAudit: {
      A: 'BLACK BOX LETHAL ERROR: Accidental IV injection of oral nimodipine capsule contents causes fatal shock/cardiac arrest!',
      B: 'Correct Bundle: Enteral Nimodipine (check BP!) + dim/quiet aneurysm precautions + zero straining.',
      C: 'Fatal Brain Bleed Error: Never give tPA to hemorrhagic SAH!',
      D: 'Re-Rupture Trigger: Valsalva coughing/straining spikes ICP and re-bleeds the aneurysm!'
    },
    masteryRule: 'Thunderclap SAH ("Worst Headache") = NIMODIPINE PO/NG ONLY (Black Box: NEVER Give IV!) + Quiet Dim HOB 30° + Zero Straining/Enemas!'
  },
  {
    id: 'cc-nr-04',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient with severe Traumatic Brain Injury (TBI) has an External Ventricular Drain (<mark>EVD</mark>) measuring <mark>ICP = 26 mmHg</mark> (normal 5–15) and <mark>MAP = 72 mmHg</mark>. Calculate the <mark>Cerebral Perfusion Pressure (CPP)</mark>, identify whether it is safe, and select the priority osmotic medication:',
    cues: 'CPP Formula & Mannitol Protocol | <mark>CPP = MAP − ICP (Goal ≥ 60–70 mmHg; Here 72 − 26 = 46 CRITICAL BRAIN ISCHEMIA!) → MANNITOL IV (Must Use IN-LINE FILTER For Crystals! Check Serum Osmolality < 320 & Pulmonary Edema!) + 3% Hypertonic Saline!</mark>',
    options: [
      { key: 'A', text: 'CPP = 98 mmHg (safe overload); withhold treatment and lower HOB flat.' },
      { key: 'B', text: '<mark>CPP = 46 mmHg (CRITICAL hypoperfusion < 60 goal!)</mark> — elevate head midline 30°, drain CSF per EVD order, optimize MAP, and administer <mark>IV MANNITOL via a MICRON FILTER NEEDLE/IN-LINE FILTER</mark> (watching serum osmolality ≤ 320 mOsm/kg & urine output)!' },
      { key: 'C', text: 'Infuse rapid D5W hypotonic free water and lower systolic BP to 80 mmHg.' },
      { key: 'D', text: 'Perform chest physiotherapy and flex neck sharply forward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact TBI math & osmotic rules cold! <mark>CPP = MAP − ICP</mark> (Normal 60–100; keep ≥ 60–70!). Here <mark>72 − 26 = 46 mmHg</mark> → brain is starving! Lower ICP cleanly: (1) <mark>HOB 30° + head/neck strictly midline</mark> (kinking neck blocks jugular venous return!); (2) Avoid <mark>fever, hypoxia, hypercarbia (keep PaCO2 ~35–40 — never hyperventilate long-term!), straining, and suctioning > 10–15 sec</mark>; (3) Infuse <mark>MANNITOL (warm slightly if crystallized, ALWAYS use micron IN-LINE FILTER! Check osmolality ≤ 320 mOsm/kg, BP, & crackles — initial preload bump can trigger HF/AKI!)</mark>. NEVER give hypotonic D5W to brain injury (swells brain)!',
    distractorAudit: {
      A: 'Wrong Formula: Added MAP + ICP instead of subtracting (72 - 26 = 46!).',
      B: 'Correct ICU Math & Care: CPP 46 critically low → midline 30° + drain EVD + Mannitol through micron filter watching Osm ≤ 320!',
      C: 'Brain Herniation Error: Hypotonic D5W swells cerebral edema; low BP starves CPP further!',
      D: 'ICP Spiking Triggers: Head-down chest PT and neck flexion skyrocket ICP immediately!'
    },
    masteryRule: 'CPP = MAP − ICP (Goal ≥ 60–70!) | Lower ICP = HOB 30° Midline + No Fever/Hypercarbia/Straining/D5W + MANNITOL Through MICRON FILTER (Check Osm ≤ 320)!'
  },
  {
    id: 'cc-nr-05',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A young man with a healed <mark>T4 Spinal Cord Injury (SCI)</mark> suddenly turns flushed above his chest, drenched in forehead sweat, complaining of a <mark>pounding headache, nasal stuffiness, HR 46/min, and BP 228/124 mmHg</mark> (<mark>AUTONOMIC DYSREFLEXIA</mark>). What is the <mark>EXACT FIRST-SECOND PHYSICAL ACTION</mark> before touching any pills?',
    cues: 'Autonomic Dysreflexia Emergency (SCI T6 & Above!) | <mark>BP 228/124 + Pounding Headache + Sweat Above Injury + Bradycardia → 1. SIT STRAIGHT UPRIGHT 90° (Feet Down!) FIRST → 2. Loosen Tight Clothing/Binders → 3. Find/Fix Trigger (Kinked Foley / Full Bladder FIRST, Then Fecal Impaction With Lidocaine Jelly!) → Antihypertensives (Nifedipine/Nitro)!</mark>',
    options: [
      { key: 'A', text: 'Place completely flat in Trendelenburg and insert a dry unlubricated finger straight into the rectum first.' },
      { key: 'B', text: '<mark>SIT PATIENT STRAIGHT UPRIGHT (High-Fowler 90° legs dangling!) IMMEDIATELY FIRST to drop cranial BP via orthostasis, loosen tight belts/TED hose, then check/unkink Foley catheter or bladder scan FIRST (and gently clear fecal impaction with anesthetic jelly ONLY if bladder is empty!)</mark>' },
      { key: 'C', text: 'Give oral acetaminophen and wait 1 hour.' },
      { key: 'D', text: 'Administer IV norepinephrine to raise heart rate above 60.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This exact step-order question appears on nearly EVERY nursing board exam! Triggered ONLY in <mark>SCI at T6 or ABOVE</mark> by noxious pelvic/skin signals below the lesion (85% = <mark>FULL DISTENDED BLADDER / KINKED FOLEY</mark>; next = <mark>FECAL IMPACTION</mark>, tight shoes/pressure injury!). Step 1: <mark>SIT UP 90° STAT</mark> (uses neurogenic orthostasis immediately to pull BP off cerebral vessels preventing stroke!). Step 2: <mark>Loosen tight clothing/shoes/binders</mark>. Step 3: <mark>Unkink/catheterize bladder FIRST</mark> (with anesthetic lube!). Step 4: If bladder clear, apply <mark>lidocaine jelly before gently disimpacting stool</mark> (otherwise digging triggers WORSE hypertensive stroke!). Step 5: <mark>Fast antihypertensive (nitroglycerin paste/IV labetalol/nicardipine)</mark>!',
    distractorAudit: {
      A: 'Stroke Inducer: Trendelenburg spikes lethal intracranial hemorrhage; unanesthetized rectal exam spikes autonomic storm worse!',
      B: 'Correct Exact Sequence: Sit upright 90° FIRST → loosen clothes → check/empty bladder → anesthetic rectal check → vasodilator!',
      C: 'Fatal Delay: Unchecked BP 228/124 causes hemorrhagic stroke in minutes.',
      D: 'Lethal Pressor Error: Reflex baroreceptor bradycardia 46 is compensatory—raising BP further ruptures cerebral arteries!'
    },
    masteryRule: 'Autonomic Dysreflexia (SCI ≥ T6: Pounding Headache + BP 220+ + Upper Sweat + Bradycardia) = 1. SIT UPRIGHT 90° STAT! → 2. Loosen Clothes → 3. Fix Bladder/Foley FIRST!'
  },
  {
    id: 'cc-nr-06',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU nurse cares for a patient with escalating <mark>GUILLAIN-BARRÉ SYNDROME (GBS)</mark> showing symmetric <mark>ascending paralysis</mark> now reaching the lower ribs/hips after starting in the feet 3 days ago. Which two bedside airway tests alert the nurse that <mark>IMMEDIATE elective intubation</mark> is needed BEFORE respiratory arrest strikes?',
    cues: 'Guillain-Barré Ascending Airway Crisis | <mark>Track Serial Forced Vital Capacity (FVC < 15–20 mL/kg) + Negative Inspiratory Force (NIF Worse Than -20 to -30 cm H2O) + Weak Cough/Bulbar Swallowing (DO NOT Wait For Hypoxia SpO2 Drop — Late Sign!) + Plasmapheresis / IVIG!</mark>',
    options: [
      { key: 'A', text: 'Wait until pulse oximetry drops below 80% before alerting the airway team.' },
      { key: 'B', text: '<mark>Monitor serial bedside pulmonary mechanics — Forced Vital Capacity (FVC dropping < 15–20 mL/kg), Negative Inspiratory Force (NIF weaker than -25 to -30 cm H2O), weak cough, and trouble swallowing secretions — intubate PROACTIVELY before SpO2 crashes! (Treat with IVIG or Plasmapheresis!)</mark>' },
      { key: 'C', text: 'Administer high-dose oral corticosteroids monotherapy as gold-standard rescue.' },
      { key: 'D', text: 'Reassure the patient ascending leg weakness never reaches the diaphragm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the crucial neuromuscular ventilatory rule: <mark>In GBS and Myasthenic Crisis, pulse oximetry stays 98% RIGHT UP UNTIL THE DIAPHRAGM QUITS COMPLETELY</mark>! Serial <mark>FVC / NIF</mark> ("count to 20 on one breath") + swallow/cough strength catch diaphragm fatigue hours before hypercapnic arrest! Note: <mark>Corticosteroids are NOT effective in GBS</mark>—use <mark>Plasmapheresis or IVIG</mark>! Contrast <mark>GBS = Ascending</mark> vs <mark>Botulism = Descending</mark>!',
    distractorAudit: {
      A: 'Respiratory Arrest Trap: Waiting for low SpO2 or cyanosis in neuromuscular failure causes anoxic arrest!',
      B: 'Correct Proactive Airway Protocol: Track serial FVC/NIF/swallow + IVIG/Plasmapheresis.',
      C: 'Evidence Trap: Unlike MS/MG, steroids fail in Guillain-Barré Syndrome!',
      D: 'Fatal Anatomy Error: Ascending GBS paralyzes phrenic diaphragm (C3–C5) rapidly!'
    },
    masteryRule: 'Guillain-Barré (Ascending Post-Infection) = Serial FVC/NIF & Swallow/Voice Checks (Intubate BEFORE SpO2 Drops!) + IVIG or Plasmapheresis (NOT Steroids)!'
  },
  {
    id: 'cc-nr-07',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A patient with <mark>MYASTHENIA GRAVIS (MG)</mark> taking <mark>pyridostigmine (Mestinon)</mark> presents to the ED in acute respiratory distress, swallowing failure, and weak muscle strength. Distinguish <mark>MYASTHENIC CRISIS (too little acetylcholine/med)</mark> from <mark>CHOLINERGIC CRISIS (pyridostigmine overdose)</mark>:',
    cues: 'Myasthenic vs Cholinergic Crisis | <mark>Both Cause Severe Weakness & Airway Failure! Cholinergic Crisis = Excess SLUDGE Parasympathetic Cues (Salivation, Lacrimation, Urination/Diarrhea, Pinpoint Miosis, Fasciculations, Bradycardia → HOLD Pyridostigmine & Give ATROPINE!) | Myasthenic = Dry/No SLUDGE (Missed Dose/Infection → Secure Airway, Give IVIG/Plasmapheresis / Increase Mestinon!)</mark>',
    options: [
      { key: 'A', text: '<mark>Securing airway/ventilation FIRST is priority in BOTH crises — then inspect for SLUDGE cholinergic excess (drooling, sweating, pinpoint pupils, bradycardia, diarrhea = Cholinergic Crisis → HOLD pyridostigmine + give ATROPINE; absence of SLUDGE with worsened infection/missed pills = Myasthenic Crisis → IVIG/plasmapheresis & pyridostigmine!)</mark>' },
      { key: 'B', text: 'Give double pyridostigmine right away before checking breathing or SLUDGE signs.' },
      { key: 'C', text: 'Both crises improve immediately with oral propranolol.' },
      { key: 'D', text: 'Myasthenic weakness worsens right after sleeping and improves cleanly by 9 PM fatigue.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know MG pharmacology & crisis rescue cold: Give <mark>pyridostigmine 30–60 minutes BEFORE meals</mark> so chewing/swallowing muscles hit peak strength during eating! In an acute crisis: (1) <mark>AIRWAY/VENTILATION FIRST</mark> regardless of type; (2) Look for <mark>SLUDGE + Pinpoint pupils + Bradycardia</mark> = <mark>Cholinergic Overdose</mark> → <mark>HOLD pyridostigmine + give ATROPINE</mark>; No SLUDGE (+ recent missed meds/infection) = <mark>Myasthenic Crisis</mark> → <mark>IVIG/Plasmapheresis + restart med</mark>! Avoid <mark>aminoglycosides, magnesium, beta-blockers, & fluoroquinolones</mark> in MG (worsen neuromuscular block!).',
    distractorAudit: {
      A: 'Correct Exact Distinction: Airway/breathing #1, then SLUDGE cues separate Cholinergic (Atropine/Hold) from Myasthenic (Restart/IVIG).',
      B: 'Lethal Overdose Trap: Giving more pyridostigmine during cholinergic crisis worsens airway bronchorrhea and paralysis!',
      C: 'Contraindicated Drug: Beta-blockers worsen MG weakness!',
      D: 'Opposite Fatigue Pattern: MG weakness is BEST in the morning after rest and WORSENS with use/late afternoon ("fatigability")!'
    },
    masteryRule: 'Myasthenia Gravis = Worse Late Day (Take Pyridostigmine 30–60 Min Pre-Meal!) | Crisis = Airway FIRST! SLUDGE + Pinpoint = Cholinergic (Atropine) vs Dry = Myasthenic!'
  },
  {
    id: 'cc-nr-08',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A patient post-motor vehicle crash presents with <mark>severe bruising behind the ear (Battle sign), bruising around both eyes ("raccoon eyes"), and clear fluid leaking from the right ear canal (otorrhea)</mark>. Which critical diagnosis (<mark>Basilar Skull Fracture</mark>) dictates avoiding <mark>nasogastric tube / nasotracheal suctioning</mark>?',
    cues: 'Basilar Skull Fracture Safety | <mark>Battle Sign + Raccoon Eyes + CSF Otorrhea/Rhinorrhea = Basilar Skull Fracture → STRICTLY FORBID Nasogastric Tube / Nasal Suction (Can Pass Straight Through Fractured Cribriform Plate Into Brain!) — Use Oral-Gastric Tube If Needed!</mark>',
    options: [
      { key: 'A', text: 'Insert an NG tube cleanly through the right nostril and pack sterile cotton tightly into the ear canal.' },
      { key: 'B', text: '<mark>Suspect BASILAR SKULL FRACTURE — STRICTLY FORBID ALL nasogastric tubes, nasal airways, or nasal suctioning (use OROGASTRIC route if decompression needed!), place loose sterile drip gauze BELOW ear/nose (never pack tightly!), and notify neurosurgery STAT</mark>.' },
      { key: 'C', text: 'Irrigate the leaking right ear canal briskly with warm tap water.' },
      { key: 'D', text: 'Document normal bilateral orbital bruising requiring outpatient ice only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic neuro-trauma safety trap: fractured thin ethmoid/sphenoid skull base (<mark>Battle sign behind ear, Raccoon eyes, CSF halo ear/nose drip</mark>) leaves direct pathways into the meninges! Passing an <mark>NG tube blindly through the nose can literally enter the frontal cranial vault</mark>! Never plug/pack leaking CSF (traps pressure & infection)—tape a <mark>loose sterile gauze pad underneath</mark> to catch drips & test for <mark>Halo ring + Glucose</mark>!',
    distractorAudit: {
      A: 'Brain Perforation + Meningitis Trap: Nasal insertion enters cranial vault; tight ear packing traps CSF bacteria.',
      B: 'Correct Basilar Protocol: NO nasal tubes/suction (use oral route!) + loose catch pad + neurosurgery STAT.',
      C: 'Fatal Meningitis Error: Irrigating a torn dural ear fracture pushes bacteria straight onto meninges!',
      D: 'Missed Skull Fracture: Battle sign + raccoon eyes + clear otorrhea = basilar skull fracture!'
    },
    masteryRule: 'Basilar Skull Fracture (Battle Sign + Raccoon Eyes + CSF Drip) = ZERO NG Tubes / Nasal Suction + ZERO Tight Packing/Ear Irrigation!'
  },
  {
    id: 'cc-nr-09',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>diagnostic & safety contrast</mark> cleanly differentiates <mark>DECORTICATE (flexor)</mark> from <mark>DECEREBRATE (extensor)</mark> posturing in a comatose TBI patient?',
    cues: 'Brain Herniation Posturing Prognosis | <mark>DECORTICATE = Arms Flexed Tightly Inward Toward "CORE" (Cortex/Midbrain Damage); DECEREBRATE = Arms/Wrists Rigidly EXTENDED Outward ("E" = Worse Brainstem/Pons Damage!)</mark>',
    options: [
      { key: 'A', text: '<mark>Decorticate pulls flexed arms inward toward the chest "CORE" (damage above midbrain); Decerebrate thrusts arms stiffly EXTENDED & pronated outward with legs extended (more ominous deeper brainstem/pons injury — transition from decorticate → decerebrate signals worsening herniation!)</mark>.' },
      { key: 'B', text: 'Decorticate posturing indicates mild benign sleepiness.' },
      { key: 'C', text: 'Decerebrate posturing carries a better prognosis than normal purposeful withdrawal.' },
      { key: 'D', text: 'Flaccid unresponsiveness with fixed 8 mm dilated pupils scores GCS 15.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Glasgow Coma Scale (GCS <mark>3 to 15</mark>; <mark>≤ 8 = Coma / "Less than 8, Intubate!"</mark>): Abnormal Flexion (<mark>Decorticate = arms pulled to CORE</mark>) scores Motor = <mark>3</mark>; Abnormal Extension (<mark>Decerebrate = E for Extension, worse brainstem herniation!</mark>) scores Motor = <mark>2</mark>. Moving from 3 → 2 marks acute downward herniation demanding immediate ICP intervention!',
    distractorAudit: {
      A: 'Correct Neuroanatomy & Prognosis: Flexed toward Core (Decorticate) vs Extended Brainstem (Decerebrate = worse!).',
      B: 'False Minimization: Any abnormal posturing signals severe structural CNS injury.',
      C: 'Reversed Prognosis: Purposeful localization/withdrawal > Decorticate > Decerebrate > Flaccid.',
      D: 'Opposite Scale End: Deeply flaccid comatose scores GCS 3 (minimum!), whereas GCS 15 = alert oriented obeying commands.'
    },
    masteryRule: 'GCS ≤ 8 = Intubate! Decorticate (Arms Flexed to CORE, M=3) → Decerebrate (Arms EXTENDED Out, M=2 = Worse Brainstem Herniation!)'
  },
  {
    id: 'cc-nr-10',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications and level checks</mark> keep a patient safe while initiating chronic <mark>PHENYTOIN (Dilantin)</mark> for post-stroke seizures (<mark>therapeutic range 10–20 mcg/mL</mark>)?',
    cues: 'Phenytoin (Dilantin) High-Alert Rules | <mark>IV Compatible ONLY With 0.9% Normal Saline (Precipitates in Dextrose!), Infuse Slow ≤ 50 mg/min (Purple Glove Syndrome / Arrhythmias!), Strict Dental Floss/Hygiene (Gingival Hyperplasia!), Zero Abrupt Stop, Decreases Birth Control!</mark>',
    options: [
      { key: 'A', text: 'Push IV phenytoin rapidly over 30 seconds mixed in D5W alongside oral warfarin.' },
      { key: 'B', text: '<mark>Flush/dilute IV phenytoin ONLY with 0.9% Normal Saline (precipitates into solid crystals in D5W!), infuse slowly ≤ 50 mg/min via large central/proximal vein with telemetry, monitor trough 10–20 mcg/mL, teach meticulous dental hygiene (gingival hyperplasia), and use backup birth control</mark>.' },
      { key: 'C', text: 'Stop phenytoin cold turkey on discharge if seizure-free for 2 weeks.' },
      { key: 'D', text: 'Tell patient harmless reddish-pink gums are allergic anaphylaxis requiring stopping brushing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL 5 famous Phenytoin (Dilantin) board rules: (1) <mark>0.9% NS ONLY</mark> (crystals form instantly in Dextrose/D5W!); (2) Infuse <mark>≤ 50 mg/min</mark> (faster causes severe hypotension, bradycardia, arrhythmias) through large vein (watch extravasation <mark>"Purple Glove Syndrome"</mark>!); (3) Therapeutic trough <mark>10–20 mcg/mL</mark> (watch ataxia/nystagmus/slurred speech toxicity!); (4) Soft <mark>brushing/flossing/dentist visits</mark> control <mark>gingival hyperplasia</mark>; (5) CYP450 inducer breaks down <mark>oral contraceptives & warfarin</mark>; hold tube feedings 1–2 hr around enteral doses!',
    distractorAudit: {
      A: 'Multiple Fatal Errors: Fast push arrests heart; D5W precipitates solid crystals!',
      B: 'Correct Mastery: 0.9% NS only + ≤ 50 mg/min + 10–20 mcg/mL + dental care + contraceptive/CYP caution.',
      C: 'Status Epilepticus Trap: Abrupt anticonvulsant cutoff precipitates life-threatening status epilepticus!',
      D: 'Opposite Care: Continuing gentle oral brushing/flossing + dental cleanings reduces phenytoin gum overgrowth.'
    },
    masteryRule: 'Phenytoin (Dilantin) = 0.9% NS Only (No D5W!) + ≤ 50 mg/min + Level 10–20 + Dental Care (Gingival Hyperplasia) + Breaks Birth Control + Never Stop Abruptly!'
  },
  {
    id: 'cc-nr-11',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which early clinical sign differentiates <mark>ACUTE ISCHEMIC STROKE</mark> from <mark>BELL’S PALSY (CN VII facial nerve palsy)</mark> in an urgent-care patient waking with left facial drooping?',
    cues: 'Bell’s Palsy vs Stroke | <mark>Stroke Spares UPPER Forehead Movement (Bilateral Cortical Forehead Innervation!); Bell’s Palsy Paralyses ENTIRE One Side (Cannot Wrinkle Forehead OR Close Eyelid — Protect Cornea With Tears + Night Tape!)</mark>',
    options: [
      { key: 'A', text: '<mark>Bell’s palsy paralyzes BOTH the upper forehead/eyelid AND lower mouth on that side (unable to wrinkle forehead or close eye — needs artificial tears & eye patch/tape at night + early prednisone!), whereas central cerebral stroke drops the lower face while preserving forehead wrinkling and typically adds arm/speech/leg deficits</mark>.' },
      { key: 'B', text: 'Bell’s palsy requires immediate IV alteplase thrombolysis within 3 hours.' },
      { key: 'C', text: 'Central ischemic stroke paralyzes the ear drum causing pure unilateral eyelid drop without arm weakness.' },
      { key: 'D', text: 'Bell’s palsy never affects closing the ipsilateral eye.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember forehead anatomy cleanly: upper forehead muscles receive bilateral brain cortex wiring—so an upper motor neuron <mark>STROKE leaves forehead wrinkling intact</mark>! Lower motor neuron <mark>BELL’S PALSY (CN VII viral inflammation)</mark> knocks out <mark>entire half-face (forehead won’t wrinkle + eye won’t shut!)</mark> → Protect exposed dry eye with <mark>artificial tears hourly + lubricating ointment & tape eyelid closed at sleep</mark>!',
    distractorAudit: {
      A: 'Correct Neuro Exam Rule: Entire half-face including forehead + dry unclosing eye = Bell’s palsy; forehead spared + arm/speech drop = Stroke!',
      B: 'Wrong Treatment: Bell’s palsy treats with short early oral prednisone + eye lubrication—NOT tPA!',
      C: 'Reversed Finding: Central stroke leaves forehead wrinkling intact.',
      D: 'Opposite Clinical Fact: Inability to blink/close the affected eye risks severe corneal ulceration without eye lube/taping!'
    },
    masteryRule: 'Forehead Paralyzed + Can’t Shut Eye + No Arm/Speech Deficit = Bell’s Palsy (Prednisone + Eye Drops/Night Tape!) | Forehead Intact + Mouth Droop + Arm Weak = Stroke!'
  },
  {
    id: 'cc-nr-12',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An ICU patient with <mark>PARKINSON DISEASE</mark> admitted for pneumonia misses two morning doses of <mark>CARBIDOPA-LEVODOPA (Sinemet)</mark> because NPO orders weren’t clarified, and develops <mark>high fever, extreme generalized rigidity, and severe dysphagia</mark>. What two rules govern Sinemet administration in hospital?',
    cues: 'Parkinson Carbidopa-Levodopa ICU Rules | <mark>NEVER Hold/Delay Scheduled Carbidopa-Levodopa Unnecessarily ("Give On Exact Time!" Or Causes Deadly Neuroleptic-Like Withdrawal Rigidity!) + Avoid High-Protein Meals Right At Pill Time + NEVER Give Dopamine Blockers (Haloperidol/Metoclopramide!)</mark>',
    options: [
      { key: 'A', text: 'Give metoclopramide (Reglan) and haloperidol IV for mild nausea and confusion.' },
      { key: 'B', text: '<mark>Give CARBIDOPA-LEVODOPA strictly ON TIME (clarify sip-of-water/NG/oral-dissolve plan early if NPO!), separate peak heavy protein meals if wearing-off occurs, and STRICTLY AVOID dopamine-blocking drugs (haloperidol, metoclopramide/Reglan, prochlorperazine!)</mark>.' },
      { key: 'C', text: 'Give a non-selective MAOI antidepressant concurrently with levodopa.' },
      { key: 'D', text: 'Tell the patient dark harmless sweat/urine discoloration indicates acute kidney failure.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge hospital medication safety error: giving <mark>metoclopramide (Reglan)</mark> for nausea or <mark>haloperidol</mark> for night delirium to a Parkinson patient wipes out dopamine completely—locking them into severe rigidity/aspiration crisis! Give Sinemet <mark>on exact schedule</mark>, avoid <mark>large protein loads right with pills</mark> (competes for gut/BBB transport!), warn harmless <mark>dark sweat/urine</mark> happens normally, and check <mark>orthostatic BP</mark>!',
    distractorAudit: {
      A: 'Fatal Antagonism Trap: Metoclopramide & haloperidol cross BBB and destroy Parkinsonian dopamine control!',
      B: 'Correct Hospital Protocol: On-time exact dosing + protein spacing + zero Reglan/Haldol!',
      C: 'Hypertensive Crisis: Levodopa + non-selective MAOI spikes lethal catecholamine BP!',
      D: 'Benign Side Effect: Carbidopa-levodopa harmlessly darkens urine/saliva/sweat—warn patient so they don’t panic.'
    },
    masteryRule: 'Parkinson Hospital Rules = Give SINEMET On Exact Schedule! ZERO Haloperidol/Metoclopramide (Reglan)! Separate Heavy Protein! Warn Harmless Dark Urine!'
  },
  {
    id: 'cc-nr-13',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-operative and post-operative positioning / suctioning precaution</mark> applies specifically after <mark>SUPRATENTORIAL vs INFRATENTORIAL (posterior fossa) CRANIOTOMY</mark>?',
    cues: 'Craniotomy Positioning Split | <mark>Supratentorial = HOB 30° Midline + Turn Non-Operative Side (Sometimes Ordered); Infratentorial (Posterior Brainstem!) = Keep FLAT / Side-Lying Low ~0–15° Initially (Avoid Brainstem Weight Shift!) & Zero Neck Flexion!</mark>',
    options: [
      { key: 'A', text: '<mark>Supratentorial craniotomy → keep HOB elevated 30° with head strictly neutral midline (avoid extreme hip flexion or Trendelenburg); Infratentorial (posterior fossa) → keep flat/low-angle side-lying per surgeon initially so unsupported cerebellum doesn’t herniate downward onto the brainstem</mark>.' },
      { key: 'B', text: 'Place every craniotomy patient in deep Trendelenburg head-down 30° for 48 hours.' },
      { key: 'C', text: 'Give tap-water enemas and encourage forceful Valsalva coughing every hour.' },
      { key: 'D', text: 'Rest patient directly flat on top of a large freshly removed bone-flap craniectomy defect without helmet.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know exact surgical nuance: <mark>SUPRATENTORIAL</mark> (front/top brain) = <mark>HOB 30° midline</mark> drains venous blood smoothly; <mark>INFRATENTORIAL</mark> (cerebellum/brainstem near foramen magnum) = <mark>flat/side-lying off incision</mark> for 24–48 hr per order so brainstem doesn’t slump downward! Avoid <mark>Valsalva coughing/straining/neck bending/Trendelenburg</mark> in ALL brain surgeries, and never rest weight directly onto an unprotected craniectomy missing-bone site!',
    distractorAudit: {
      A: 'Correct Exact Distinction: Supratentorial HOB 30° vs Infratentorial flat/side-lying off brainstem!',
      B: 'Brain Herniation Trap: Trendelenburg spikes ICP fatally in craniotomy!',
      C: 'Bleed/ICP Trigger: Enemas & Valsalva straining blow out surgical hemostasis!',
      D: 'Brain Compression Hazard: Craniectomy defects need non-operative positioning & helmet out of bed.'
    },
    masteryRule: 'Supratentorial Craniotomy = HOB 30° Midline | Infratentorial (Posterior Brainstem) = Flat/Low Side-Lying Off Site | ALL = Zero Valsalva/Trendelenburg!'
  },
  {
    id: 'cc-nr-14',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an ICU patient with an <mark>External Ventricular Drain (EVD)</mark> monitoring ICP and draining CSF continuously, how MUST the <mark>EVD drainage collection buretrol/transducer height be leveled</mark> whenever the nurse raises or lowers the bed height or head angle?',
    cues: 'External Ventricular Drain (EVD) Leveling | <mark>Zero & Level EVD Precisely to the TRAGUS OF THE EAR (Foramen of Monro!) Every Time Bed/HOB Changes — Clamp Briefly ONLY During Bed-Height Moves, NEVER Leave Clamped Unmonitored!</mark>',
    options: [
      { key: 'A', text: 'Leave EVD fixed permanently at the height of the knee phlebostatic axis.' },
      { key: 'B', text: '<mark>Clamp EVD briefly while adjusting bed/HOB, then immediately re-level laser/carpenter line precisely to the TRAGUS OF THE EAR (Foramen of Monro) and unclamp cleanly (check ordered mmHg/cmH2O height!)</mark>.' },
      { key: 'C', text: 'Drop the EVD chamber onto the floor if ICP reads 22 mmHg so 200 mL CSF pours rapidly.' },
      { key: 'D', text: 'Disconnect tubing routinely to flush EVD with 10 mL tap water.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cardiac A-line transducer levels to <mark>4th ICS mid-axillary (Phlebostatic axis)</mark>; Neuro <mark>EVD levels to the TRAGUS OF THE EAR (outer corner of eye = Foramen of Monro!)</mark>. Dropping an open EVD onto the floor drains massive CSF rapidly collapsing ventricles into <mark>subdural hemorrhage / fatal herniation</mark>; leaving it clamped while raised causes acute obstructive hydrocephalus!',
    distractorAudit: {
      A: 'Wrong Anatomy Landmark: 4th ICS is cardiac phlebostatic axis; EVD neuro landmark = Tragus of ear!',
      B: 'Correct ICU Skill: Clamp temporarily during bed move → re-level to tragus → unclamp promptly!',
      C: 'Ventricular Collapse Error: Dropping EVD below ordered cm/tragus siphons CSF rapidly causing lethal subdural bleed/herniation!',
      D: 'FATAL MENINGITIS TRAP: Never flush an EVD routinely without strict neurosurgical sterile protocol!'
    },
    masteryRule: 'EVD Landmark = TRAGUS OF THE EAR (Foramen of Monro)! Clamp During Bed Height Adjustment → Re-Level Tragus → Open Promptly! Zero Routine Flush!'
  },
  {
    id: 'cc-nr-15',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which finding after starting <mark>ACUTE STROKE DYSPHAGIA SAFETY PRECAUTIONS</mark> indicates the patient requires <mark>modified thickened liquids / speech-language pathology (SLP) NPO status</mark> rather than regular thin oral water?',
    cues: 'Post-Stroke Aspiration Watch | <mark>Wet "Gurgly" Vocal Quality After Sip Test, Coughing/Throat-Clearing, Pocketing Food in Affected Cheek, Weak Gag → Keep NPO Until Formal SLP Dysphagia Evaluation!</mark>',
    options: [
      { key: 'A', text: 'Clear crisp voice, brisk cough, smooth prompt swallow, and symmetrical tongue.' },
      { key: 'B', text: '<mark>Wet "gurgly" voice quality right after small sip, delayed cough reflex, facial drooling, or cheek food pocketing — keep STRICT NPO and consult Speech-Language Pathology (SLP)!</mark>' },
      { key: 'C', text: 'Alert comprehension nodding appropriately to instructions.' },
      { key: 'D', text: 'BP 146/86 mmHg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Aspiration pneumonia kills more stroke patients after day 3 than the initial infarct! Even before formal dysphagia swallow clears, remember: <mark>NEVER hand ANY pill or sip of water post-stroke without passing bedside swallow screen</mark> (<mark>wet/gurgly voice = silent pharyngeal pooling right above vocal cords → NPO + SLP STAT!</mark>). When cleared with mild dysphagia: sit upright 90°, <mark>chin-tuck</mark> downward, place food on <mark>UNAFFECTED strong cheek</mark>!',
    distractorAudit: {
      A: 'Safe Swallow: Crisp voice & clean swallow without cough.',
      B: 'Correct Dysphagia Red Flag: Wet gurgly voice/pocketing → strict NPO + SLP consult!',
      C: 'Cognition Intact: Does not guarantee pharyngeal cranial nerve safety.',
      D: 'Acceptable Stroke BP: Unrelated to aspiration protection.'
    },
    masteryRule: 'Post-Stroke NPO Until Swallow Screen Passes! Wet "Gurgly" Voice = Aspiration Hazard → Strict NPO + SLP! Feed On STRONG Side With Chin-Tuck!'
  },
  {
    id: 'cc-nr-16',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Before approaching an unconscious trauma patient whose family verified organ donor registration, which <mark>ethical/procedural separation rule</mark> governs <mark>BRAIN DEATH declaration & Organ Procurement Organization (OPO)</mark> contact?',
    cues: 'Brain Death & Organ Procurement Ethics | <mark>Verify Irreversible Loss of Whole Brain + Brainstem Reflexes (Apnea Test, Zero Gag/Corneal/Pupillary/Oculocephalic Reflexes, Normothermia, Zero Sedatives!) + Separate Bedside Care Team From Organ Procurement Team Request!</mark>',
    options: [
      { key: 'A', text: 'Withdraw mechanical ventilation immediately before calling the Organ Procurement Organization.' },
      { key: 'B', text: '<mark>Confirm strict brain-death preconditions (normothermic, zero sedatives/paralytics, irreversible cause + absent brainstem reflexes/apnea test), notify the designated Organ Procurement Organization (OPO) early per policy while keeping organ-perfusing BP/O2 stable, and let trained OPO coordinators lead sensitive family donation discussions separately</mark>.' },
      { key: 'C', text: 'Perform brain-death apnea testing while body temperature is 32°C and propofol drip runs at 50 mcg/kg/min.' },
      { key: 'D', text: 'Have the primary bedside nurse demand signed donation papers during CPR.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know key clinical & legal boundaries: (1) Brain death CANNOT be declared during <mark>hypothermia (< 36°C), heavy sedation/paralytics, or severe electrolyte/shock confounders</mark> (mimic coma!); (2) <mark>Mandatory OPO referral</mark> happens smoothly in severe brain injury while keeping organs perfused (<mark>MAP ≥ 65, normal oxygenation/temperature, treat diabetes insipidus if pituitary dies!</mark>); (3) Separate treating clinician from transplant/procurement team (<mark>avoid conflict of interest</mark>)!',
    distractorAudit: {
      A: 'Organ Loss & Policy Violation: Turning vent off prematurely destroys viable organs before OPO evaluation.',
      B: 'Correct Ethical/Clinical Protocol: Strict non-confounded brain death + OPO notification + separate trained requester + maintain organ perfusion.',
      C: 'Invalid Confounded Test: Hypothermia 32°C & propofol invalidates brain death reflexes completely!',
      D: 'Conflict of Interest & Insensitivity: Coercing family during CPR breaches ethics & federal rules.'
    },
    masteryRule: 'Brain Death Check = Zero Sedatives/Paralytics + Normal Temp (≥ 36°C) + Absent Brainstem Reflexes/Apnea! Always Notify OPO Before Stopping Vent & Keep Care/Donor Teams Separate!'
  },
  {
    id: 'cc-nr-17',
    domains: ['crit-neuro'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which ICU neurological client requires <mark>IMMEDIATE first bedside rescue</mark>?',
    cues: 'Neuro ICU Priority | <mark>T4 Paraplegic Suddenly Confused/Sweating With BP 236/126 & HR 44 (Autonomic Dysreflexia!) vs Stable Mild Bell Palsy vs Chronic Parkinson Resting Tremor</mark>',
    options: [
      { key: 'A', text: 'A Guillain-Barré client recovering smoothly in step-down with stable FVC 2,800 mL.' },
      { key: 'B', text: '<mark>A T5 spinal-cord-injured client suddenly clutching a throbbing headache with flushed sweaty chest, nasal congestion, BP 236/126 mmHg, and HR 44/min</mark>.' },
      { key: 'C', text: 'A Bell’s palsy client asking for fresh bedtime eye lubricating ointment.' },
      { key: 'D', text: 'A post-stroke client day 5 practicing safe chin-tuck nectar swallows with SLP.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'BP <mark>236/126 mmHg + pounding headache + flushing above T5 + HR 44</mark> = acute <mark>Autonomic Dysreflexia</mark> sitting seconds from catastrophic hemorrhagic stroke! Sit upright 90° STAT & release kinked Foley/bladder!',
    distractorAudit: {
      A: 'Improving Stable GBS: Normal FVC.',
      B: 'Correct #1 Stroke Emergency: Acute Autonomic Dysreflexia → Sit Up 90° STAT + Check Foley/Bladder!',
      C: 'Routine Eye Comfort: Non-emergent.',
      D: 'Safe Rehab Progress: Supervised SLP trial.'
    },
    masteryRule: 'SCI T6+ + BP 230+ + Headache + Sweat = Autonomic Dysreflexia Emergency → SIT UP 90° FIRST & Unkink Foley!'
  },
  {
    id: 'cc-nr-18',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nursing interventions safely manage SEVERE INCREASED INTRACRANIAL PRESSURE (ICP > 20 mmHg)</mark> in an ICU traumatic brain injury patient? <mark>Select all that apply.</mark>',
    cues: 'ICP Control Bundle | <mark>HOB 30° Head STRICTLY Midline, Cluster Minimal Suctioning (< 10–15 Sec + 100% O2), Treat Fever Aggressively, Stool Softeners (No Valsalva!), Avoid Hypotonic D5W, Mannitol / 3% NaCl</mark>',
    options: [
      { key: 'A', text: '<mark>Elevate head of bed ~30° and keep head/neck strictly midline (avoid lateral rotation or steep hip flexion)</mark>.' },
      { key: 'B', text: '<mark>Pre-oxygenate 100% before limiting suctioning to ≤ 10–15 seconds, and prevent hypoxia/hypercapnia (PaCO2 > 45 dilates brain vessels!)</mark>' },
      { key: 'C', text: '<mark>Prevent hyperthermia aggressively (cooling/acetaminophen) and administer stool softeners to prevent Valsalva straining</mark>.' },
      { key: 'D', text: '<mark>Administer isotonic/hypertonic fluids (0.9% NS, 3% NaCl, or filter-infused Mannitol)—avoiding hypotonic D5W/0.45% NS</mark>.' },
      { key: 'E', text: 'Cluster physical baths, forceful coughing, painful heel sticks, and vigorous suctioning all consecutively together.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>clustering painful/stimulating procedures all at once causes cumulative ICP spikes (> 35–40 mmHg)</mark>—space nursing tasks out calmly while checking ICP recovery between steps! Keep <mark>PaCO2 35–40, Temp ≤ 37.5°C, Na+ ≥ 135–145, HOB 30° midline</mark>!',
    distractorAudit: {
      A: 'Correct: Maximizes internal jugular venous drainage.',
      B: 'Correct: Hypoxia and high CO2 trigger potent cerebral vasodilation!',
      C: 'Correct: Cuts cerebral O2 demand & Valsalva pressure.',
      D: 'Correct: Prevents osmotic water shift into swollen brain.',
      E: 'ICP Spike Hazard: Clustering stressful procedures together drives prolonged herniation spikes!'
    },
    masteryRule: 'ICP Care = Space Stimuli Out + HOB 30° Midline + Zero Fever/Hypoxia/Hypercapnia/Valsalva + No Hypotonic D5W!'
  },
  {
    id: 'cc-nr-19',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-thrombolytic exclusion checks</mark> would <mark>DISQUALIFY an acute ischemic stroke patient from receiving IV ALTEPLASE (tPA)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Stroke tPA Exclusion Screen | <mark>CT Shows Blood/Hemorrhage, Last Known Well > 4.5 Hr, Platelets < 100,000 or INR > 1.7 / Recent DOAC/Therapeutic LMWH, Active Bleeding / Recent GI Bleed or Brain/Spine Surgery < 3 Mo, Persistent BP ≥ 185/110 Refractory to IV Labetalol</mark>',
    options: [
      { key: 'A', text: '<mark>Head CT reveals subtle acute intracranial hemorrhage or subarachnoid blood</mark>.' },
      { key: 'B', text: '<mark>Last Known Well time confirmed > 4.5 hours ago (or woke up with symptoms last seen normal 8 hr ago)</mark>.' },
      { key: 'C', text: '<mark>Platelets 68,000/mm³ (< 100k), INR 2.2 on warfarin (> 1.7), or took apixaban 3 hours ago</mark>.' },
      { key: 'D', text: '<mark>Intracranial/intraspinal surgery or major head trauma within past 3 months, or uncontrollable BP > 185/110</mark>.' },
      { key: 'E', text: 'Age 72 with hypertension controlled cleanly at 156/84 mmHg and CT negative for bleed.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know exact stroke tPA safety gates: <mark>Last Known Well ≤ 3–4.5 hr</mark> (NOTE: if patient wakes up with stroke symptoms, clock starts at <mark>LAST TIME SEEN NORMAL BEFORE BED</mark>, NOT wake-up time!), clean negative CT, INR ≤ 1.7, Platelets ≥ 100k, and BP < 185/110!',
    distractorAudit: {
      A: 'Absolute Exclusion: Brain bleed = zero tPA!',
      B: 'Time-Window Exclusion: Clock starts from "Last Known Well," NOT morning wake-up!',
      C: 'Coagulopathy Exclusion: Low platelets / elevated INR / active DOAC forbid systemic tPA.',
      D: 'Bleed/BP Exclusion: Recent CNS surgery or refractory BP > 185/110.',
      E: 'ELIGIBLE Patient: Age 72 + controlled 156/84 + clean CT = prime candidate!'
    },
    masteryRule: 'Stroke Clock Starts @ "LAST KNOWN WELL" (≤ 4.5 Hr)! Disqualify tPA For: CT Blood, Plt < 100k, INR > 1.7 / Recent DOAC, Neuro Surgery < 3 Mo, or BP ≥ 185/110!'
  },
  {
    id: 'cc-nr-20',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-priority emergency actions</mark> apply step-by-step when a T3 paraplegic patient develops <mark>AUTONOMIC DYSREFLEXIA (BP 224/118, pounding headache)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Autonomic Dysreflexia Rapid Order | <mark>1. Sit High-Fowler 90° First → 2. Loosen Tight Clothing/Socks/Binders → 3. Inspect/Unkink/Flush or Replace Foley Bladder FIRST → 4. Lidocaine Jelly Before Rectal Impaction Check → 5. Rapid Antihypertensive & Neuro Check</mark>',
    options: [
      { key: 'A', text: '<mark>Elevate head of bed upright to 90° immediately with legs lowered</mark>.' },
      { key: 'B', text: '<mark>Remove tight abdominal binders, compression stockings, shoes, and constricting sheets</mark>.' },
      { key: 'C', text: '<mark>Inspect indwelling urinary catheter for kinks/clots or scan bladder for retention FIRST (most common trigger!)</mark>.' },
      { key: 'D', text: '<mark>If bladder is empty, apply topical anesthetic (lidocaine jelly) prior to gently checking/removing rectal fecal impaction</mark>.' },
      { key: 'E', text: 'Leave patient flat supine while manually disimpacting stool first without anesthetic jelly.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember every single step (A–D) in sequence! Option E causes lethal cerebral hemorrhage because supine posture spikes cranial BP while unanesthetized rectal irritation accelerates sympathetic firing!',
    distractorAudit: {
      A: 'Step 1: Sit up 90° drops BP instantly.',
      B: 'Step 2: Strip tight skin stimuli.',
      C: 'Step 3: Check/empty bladder FIRST.',
      D: 'Step 4: Anesthetize rectum with lidocaine before gentle stool check.',
      E: 'Stroke Inducer: Supine + unlubricated rectal dig triggers lethal stroke!'
    },
    masteryRule: 'Autonomic Dysreflexia 1-2-3-4 = Sit 90° → Loosen Clothes → Empty/Unkink Bladder → Lidocaine Jelly + Stool Check → Vasodilator!'
  },
  {
    id: 'cc-nr-21',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medications MUST BE AVOIDED (or used only with extreme specialist warning) in MYASTHENIA GRAVIS</mark> because they worsen neuromuscular weakness and precipitate respiratory crisis? <mark>Select all that apply.</mark>',
    cues: 'Myasthenia Gravis Dangerous Drug Ban | <mark>Aminoglycosides (Gentamicin), Fluoroquinolones (Ciprofloxacin), Macrolides, IV Magnesium Sulfate, Beta-Blockers, Non-Depolarizing Muscle Relaxants / Sedatives</mark>',
    options: [
      { key: 'A', text: '<mark>Aminoglycoside antibiotics (gentamicin, tobramycin) and fluoroquinolones (ciprofloxacin/levofloxacin)</mark>.' },
      { key: 'B', text: '<mark>High-dose IV magnesium sulfate (blocks presynaptic ACh release!)</mark>.' },
      { key: 'C', text: '<mark>Beta-blockers (propranolol, metoprolol) and calcium channel blockers</mark>.' },
      { key: 'D', text: '<mark>Strong respiratory-depressing opioids and benzodiazepines without airway protection</mark>.' },
      { key: 'E', text: 'Scheduled morning oral pyridostigmine given 45 minutes prior to breakfast.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the MG drug trap list: <mark>Magnesium, Aminoglycosides, Fluoroquinolones, Beta-blockers, & Benzos/Opioids</mark> block neuromuscular junction acetylcholine transmission fatally! Option E (<mark>pyridostigmine 30–60 min pre-meal</mark>) is exact life-saving therapy!',
    distractorAudit: {
      A: 'Avoid in MG: Blocks ACh transmission.',
      B: 'Avoid in MG: Magnesium directly stops ACh release at NMJ!',
      C: 'Avoid in MG: Worsen muscle weakness.',
      D: 'Avoid Without Airway: Blunts failing ventilatory drive.',
      E: 'GOLD-STANDARD Therapy: Pyridostigmine pre-meal prevents chewing fatigue & choking!'
    },
    masteryRule: 'MG Drug Hazards = Magnesium + Gentamicin + Cipro + Beta-Blockers + Benzos! Safe = Pyridostigmine 30–60 Min Pre-Meal!'
  },
  {
    id: 'cc-nr-22',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical differences distinguish RIGHT-HEMISPHERE STROKE from LEFT-HEMISPHERE STROKE</mark> when guiding nursing safety and communication? <mark>Select all that apply.</mark>',
    cues: 'Left vs Right Stroke Lateralization | <mark>LEFT Brain ("Language/Logic") = RIGHT Hemiplegia + APHASIA (Expressive/Receptive) + Slow Cautious Anxious Style | RIGHT Brain ("Spatial/Safety Blindness") = LEFT Hemiplegia + Spatial/Left Neglect + IMPULSIVE Overconfident Fall Risk!</mark>',
    options: [
      { key: 'A', text: '<mark>Left-hemisphere stroke → RIGHT-sided paralysis + APHASIA (Broca expressive or Wernicke receptive speech/comprehension deficits) + slow cautious behavior</mark>.' },
      { key: 'B', text: '<mark>Right-hemisphere stroke → LEFT-sided paralysis + LEFT-SIDE SPATIAL NEGLECT (ignores left plate food/left arm) + IMPULSIVE overconfident safety errors (high fall risk!)</mark>.' },
      { key: 'C', text: '<mark>For Left-hemisphere Broca/Wernicke aphasia: use short slow sentences, simple yes/no questions, picture communication boards, and avoid finishing sentences impatiently</mark>.' },
      { key: 'D', text: '<mark>For Right-hemisphere left neglect: cue scanning head left, safeguard left limb from burns/doorways, and supervise transfers tightly due to impulsivity</mark>.' },
      { key: 'E', text: 'Right-hemisphere stroke produces pure expressive aphasia with flawless balance and zero fall hazard.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Memory hook: <mark>LEFT = Language (Aphasia) + Right Weakness + Cautious</mark>; <mark>RIGHT = Reckless Impulsive Fall Risk + Left Weakness + Spatial Neglect</mark>! Right-brain strokes frequently try leaping out of bed thinking nothing is wrong, landing hard on their paralyzed left side!',
    distractorAudit: {
      A: 'Exact Left-Brain Match: Right motor deficit + aphasia + cautious.',
      B: 'Exact Right-Brain Match: Left motor deficit + neglect + impulsive falls!',
      C: 'Correct Aphasia Strategy: Simple calm prompts + communication boards.',
      D: 'Correct Neglect/Safety Care: Scan left + protect paralyzed limb + supervise impulsive stand-ups.',
      E: 'Flipped Profile: Language centers sit in the LEFT hemisphere for > 95% of adults, and Right strokes are HIGHEST impulsive fall risk!'
    },
    masteryRule: 'LEFT Stroke = Language (Aphasia) + Right Weakness + Slow/Cautious | RIGHT Stroke = Reckless Impulsivity (Fall Hazard!) + Left Weakness + Spatial Neglect!'
  },
  {
    id: 'cc-nr-23',
    domains: ['crit-neuro'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which outcomes demonstrate effective neuro-protective ICU care in a patient recovering from <mark>SUBARACHNOID HEMORRHAGE (SAH) or SEVERE TBI</mark>? <mark>Select all that apply.</mark>',
    cues: 'Neuro ICU Stabilization Outcomes | <mark>CPP Consistently ≥ 60–70 mmHg, ICP < 15–20 mmHg, Serum Na+ Stable 135–145 (Zero SIADH/CSW/DI Swing), Equal Brisk PERRLA Pupils, Zero Seizures/Vasospasm</mark>',
    options: [
      { key: 'A', text: '<mark>ICP stabilized < 15 mmHg and Cerebral Perfusion Pressure consistently maintained at 65–80 mmHg</mark>.' },
      { key: 'B', text: '<mark>Serum sodium maintained within 135–145 mEq/L without acute hyponatremic seizures or severe polyuria</mark>.' },
      { key: 'C', text: '<mark>Pupils remain equal, round, and briskly reactive to light with rising GCS motor localization</mark>.' },
      { key: 'D', text: '<mark>Zero late vasospasm deficits while tolerating scheduled oral/NG nimodipine with stable MAP</mark>.' },
      { key: 'E', text: 'Serum osmolality reaches 358 mOsm/kg alongside unequal blown 7 mm right pupil and HR 42/min.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Osmolality <mark>358 mOsm/kg (> 320 danger!)</mark> + <mark>blown 7 mm pupil (CN III uncal herniation!) + HR 42 (Cushing bradycardia!)</mark> in Option E signal acute fatal brain herniation and mannitol-induced hyperosmolar AKI!',
    distractorAudit: {
      A: 'Target Neuro Perfusion: Safe ICP & CPP.',
      B: 'Target Electrolyte Balance: Zero SIADH/DI crash.',
      C: 'Positive Recovery: Intact cranial nerves & improving GCS.',
      D: 'Vasospasm Guarded: Enteral nimodipine tolerated safely.',
      E: 'Herniation Emergency: Blown pupil + bradycardia + Osm 358 > 320 ceiling!'
    },
    masteryRule: 'Neuro Stability = ICP < 15–20 + CPP ≥ 60–70 + Equal Brisk Pupils + Na+ 135–145 + Serum Osm ≤ 320 on Mannitol!'
  },

  // ==================== DOMAIN 52: crit-sepsis-burns (19 Single + 6 SATA = 25 new; +3 existing = 28 total) ====================
  {
    id: 'cc-sb-01',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 74-year-old nursing home resident arrives in the ED confused with urosepsis: <mark>Temp 102.8°F, HR 128, RR 26, BP 78/44 mmHg, and serum lactate 4.8 mmol/L</mark>. Following the <mark>Surviving Sepsis 1-Hour Bundle</mark>, in what EXACT sequence must cultures, antibiotics, fluids, and vasopressors occur?',
    cues: 'Surviving Sepsis 1-Hour Bundle | <mark>1. Draw Lactate & Two Sets BLOOD CULTURES FIRST (Without Delaying > 45 Min!) → 2. STAT Broad-Spectrum IV Antibiotics → 3. Infuse 30 mL/kg Crystalloid Bolus → 4. Start NOREPINEPHRINE First-Line Vasopressor If MAP < 65 Despite Fluids!</mark>',
    options: [
      { key: 'A', text: 'Give IV antibiotics first, draw blood cultures 6 hours later, and start dopamine before giving fluids.' },
      { key: 'B', text: '<mark>Measure serum lactate & draw TWO sets of peripheral/site BLOOD CULTURES IMMEDIATELY BEFORE giving STAT broad-spectrum IV antibiotics (within 1 hr!), begin 30 mL/kg isotonic crystalloid bolus rapidly, and start NOREPINEPHRINE if MAP stays < 65 mmHg</mark>!' },
      { key: 'C', text: 'Give oral levofloxacin and observe blood pressure for 4 hours before IV access.' },
      { key: 'D', text: 'Infuse 250 mL D5W slowly and give IV hydrocortisone alone.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the <mark>Surviving Sepsis 1-Hour Bundle</mark> order cold! Every 1-hour delay in IV antibiotics boosts septic shock death ~7–8%! Draw <mark>blood cultures (2 sets) BEFORE pushing IV antibiotics</mark> (so antibiotics don’t sterilize cultures falsely—never delay antibiotics > 45 min waiting on hard sticks though!), push <mark>30 mL/kg balanced crystalloid (LR or NS)</mark> for hypotension or <mark>lactate ≥ 4 mmol/L</mark>, and <mark>NOREPINEPHRINE is undisputed #1 first-line vasopressor (goal MAP ≥ 65!)</mark> (add vasopressin/epinephrine second-line)!',
    distractorAudit: {
      A: 'Culture Masking + Wrong Pressor: Antibiotics before cultures hide exact pathogen; norepinephrine—not dopamine—is #1 septic pressor!',
      B: 'Correct 1-Hr Bundle: Lactate + 2 blood cultures BEFORE STAT broad-spectrum IV Abx + 30 mL/kg crystalloid + Norepinephrine (MAP ≥ 65)!',
      C: 'Fatal Septic Delay: Septic shock requires IV broad-spectrum meds & volume STAT.',
      D: 'Wrong Fluid & Missing Bundle: Steroids help ONLY refractory pressor-dependent septic shock AFTER fluids + norepinephrine.'
    },
    masteryRule: 'Sepsis 1-Hr Bundle = 1. Lactate + 2 Blood Cultures → 2. Broad-Spectrum IV Abx STAT → 3. 30 mL/kg Crystalloid → 4. NOREPINEPHRINE (MAP ≥ 65)!'
  },
  {
    id: 'cc-sb-02',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A firefighter rescued from a house fire arrives alert with <mark>singed nasal hairs, soot around the lips/tongue, coughing black carbonaceous sputum, and newly developing HOARSE voice with inspiratory stridor</mark>—even though his chest burns cover only 12% and SpO2 still reads 97% on mask. What is the nurse’s IMMEDIATE #1 priority?',
    cues: 'Thermal Inhalation Airway Emergency | <mark>Singed Nasal Hairs + Carbonaceous Soot + Hoarse Voice/Stridor = Impending Thermal Glottic Swelling! → PREPARE EMERGENCY ENDOTRACHEAL INTUBATION STAT + 100% O2 (Before Edema Seals Airway Shut!)</mark>',
    options: [
      { key: 'A', text: 'Wait until SpO2 falls below 88% before calling anesthesia because chest burns are small.' },
      { key: 'B', text: '<mark>Notify emergency anesthesia/MD STAT for IMMEDIATE PROPHYLACTIC ENDOTRACHEAL INTUBATION while delivering humidified 100% O2 (watch carbon monoxide / cyanide too!) BEFORE rapid airway edema seals the larynx shut!</mark>' },
      { key: 'C', text: 'Give oral water sips to soothe hoarse vocal cords.' },
      { key: 'D', text: 'Apply soothing topical ointment inside nostrils and move to floor unit.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This burn airway rule saves lives on every exam! Superheated smoke scalds the supraglottic larynx—<mark>massive mucosal swelling explodes over 1–4 hours until the airway seals 100% impassable</mark>! Wait for cyanosis/SpO2 crash and even a skilled anesthesiologist CANNOT pass a tube (emergency surgical cricothyroidotomy!). Also remember: standard <mark>pulse oximetry FAKE-READS 99–100% in CARBON MONOXIDE POISONING</mark>—check <mark>CO-oximetry carboxyhemoglobin (treat with 100% Nonrebreather O2 / Hyperbaric)</mark>!',
    distractorAudit: {
      A: 'Fatal Airway Closure Trap: Waiting for low SpO2 guarantees impossible intubation once cords swell shut!',
      B: 'Correct #1 Rescue: Early prophylactic intubation + 100% O2 (+ check CO/cyanide levels)!',
      C: 'Aspiration Error: Oral fluids risk aspiration before securing swollen airway.',
      D: 'Fatal Under-Triage: Carbonaceous sputum + hoarseness = urgent ICU intubation, never floor care!'
    },
    masteryRule: 'Inhalation Burn Cues (Singed Nasal Hairs + Soot + Black Sputum + Hoarse Voice/Stridor) = INTUBATE EARLY STAT! (And Pulse Ox Fools You In Carbon Monoxide — Check Carboxyhemoglobin + 100% O2!)'
  },
  {
    id: 'cc-sb-03',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An <mark>80 kg adult</mark> sustained partial- and full-thickness thermal burns covering <mark>40% Total Body Surface Area (%TBSA)</mark> at <mark>10:00 AM</mark>, arriving in the ED at <mark>12:00 PM (2 hours post-burn!)</mark>. Using the standard <mark>Parkland Burn Formula (4 mL × kg × %TBSA Lactated Ringer’s)</mark>, what exact rate (mL/hr) MUST infuse over the remaining first 6 hours?',
    cues: 'Parkland Burn Resuscitation Math & Clock Trap | <mark>Total 24-Hr LR = 4 mL × 80 kg × 40 = 12,800 mL → First HALF (6,400 mL) Over First 8 Hr FROM TIME OF BURN (10 AM → 6 PM = 6 Hr Left!) → 6,400 / 6 Hr = 1,067 mL/hr!</mark>',
    options: [
      { key: 'A', text: '800 mL/hr (6,400 mL divided by 8 hours starting from hospital arrival).' },
      { key: 'B', text: '<mark>1,067 mL/hr (Total 24-hr = 4 × 80 × 40 = 12,800 mL; First HALF = 6,400 mL given in first 8 hr FROM TIME OF BURN 10:00 AM → only 6 hr left until 6:00 PM → 6,400 ÷ 6 = 1,067 mL/hr!)</mark>' },
      { key: 'C', text: '400 mL/hr (6,400 mL divided over 16 hours).' },
      { key: 'D', text: '1,600 mL/hr using D5W solution.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This math problem trips up thousands of students unless you catch TWO traps: (1) <mark>Count the 8-hour first half FROM THE EXACT TIME OF BURN, NOT hospital arrival time!</mark> Here burn = 10:00 AM + arrival 12:00 PM = <mark>6 hours remaining</mark> to infuse the first half! (<mark>4 × 80 × 40 = 12,800 mL total → Half = 6,400 mL ÷ 6 hr = 1,067 mL/hr</mark>; second half 6,400 mL infuses over next 16 hr = 400 mL/hr). (2) Always titrate real-time rate up or down to <mark>Urine Output target 30–50 mL/hr (0.5 mL/kg/hr thermal; 75–100 mL/hr high-voltage electrical!)</mark>!',
    distractorAudit: {
      A: 'Arrival-Time Trap: Forgot to subtract the 2 hours elapsed between burn injury (10 AM) and ED arrival (12 PM)!',
      B: 'Correct Exact Math: 4 × 80 × 40 = 12,800; 6,400 ÷ 6 hr remaining = 1,067 mL/hr Lactated Ringer’s!',
      C: 'Half-Interval Swap: 400 mL/hr is the rate for Hours 8–24 (second half), NOT initial emergent Hours 0–8!',
      D: 'Wrong Fluid: Use isotonic Lactated Ringer’s (NOT hypotonic D5W) to restore intravascular burn plasma loss!'
    },
    masteryRule: 'Parkland = 4 mL × kg × %TBSA (LR!) → 1/2 in First 8 Hr FROM TIME OF BURN + 1/2 Over Next 16 Hr! Titrate LR Rate to UOP 30–50 mL/hr (75–100 mL/hr Electrical)!'
  },
  {
    id: 'cc-sb-04',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Using the adult <mark>Rule of Nines</mark>, estimate the total %TBSA burn surface area for a patient with burns covering the <mark>ENTIRE ANTERIOR CHEST & ABDOMEN (front trunk), ENTIRE LEFT ARM (front & back), and PERINEUM/GENITALIA</mark>:',
    cues: 'Adult Rule of Nines | <mark>Head Total 9% (4.5 Front/4.5 Back), Each Arm Total 9% (4.5/4.5), Anterior Trunk 18% (9 Chest + 9 Abdomen), Posterior Trunk 18%, Each Leg Total 18% (9 Front/9 Back), Perineum 1%! (Exclude Superficial Erythema 1st-Degree Sunburn!)</mark>',
    options: [
      { key: 'A', text: '19% TBSA.' },
      { key: 'B', text: '<mark>28% TBSA (18% entire anterior trunk + 9% entire left arm + 1% perineum = 28%)</mark>.' },
      { key: 'C', text: '37% TBSA.' },
      { key: 'D', text: '45% TBSA.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Exact Rule of Nines add-up: <mark>Anterior trunk = 18% (9 chest + 9 abdomen) + Entire left arm = 9% + Perineum = 1% → 28%</mark>! Remember: NEVER include superficial 1st-degree redness without blisters (like sunburn) in Parkland %TBSA math—count ONLY <mark>partial-thickness (2nd-degree blistered) and full-thickness (3rd-degree leathery/painless)</mark> areas!',
    distractorAudit: {
      A: 'Math Error: Missed either half trunk or entire arm.',
      B: 'Exact Math: 18% + 9% + 1% = 28%!',
      C: 'Overestimate: Adding extra arm/trunk area.',
      D: 'Overestimate.'
    },
    masteryRule: 'Rule of Nines: Head 9% | Arm 9% | Front Trunk 18% | Back Trunk 18% | Leg 18% | Perineum 1% (Count ONLY 2nd & 3rd Degree!)'
  },
  {
    id: 'cc-sb-05',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>fluid & electrolyte shift separates the EMERGENT/RESUSCITATIVE Burn Phase (First 24–48 Hr)</mark> from the <mark>ACUTE DIURETIC Phase (48–72+ Hr Post-Burn)</mark>?',
    cues: 'Burn Electrolyte Shift | <mark>Emergent 0–48 Hr (Capillary Leak!) = HYPOVOLEMIA + High Hct (Hemoconcentration!) + HYPERKALEMIA (Dead Cells Spill K+!) + HYPONATREMIA + Metabolic Acidosis | Acute 48–72+ Hr (Fluid Remobilization!) = DIURESIS + HYPOKALEMIA + Low Hct Anemia!</mark>',
    options: [
      { key: 'A', text: '<mark>First 24–48 Hr: Massive capillary leak shifts plasma out → HYPOVOLEMIA, high hematocrit, HYPERKALEMIA (lysed cell K+ leak!), & hyponatremia; Days 2–5: Capillary seals and fluid shifts BACK into vessels → heavy DIURESIS, fluid overload risk, & HYPOKALEMIA!</mark>' },
      { key: 'B', text: 'First 24 hours always features severe hypokalemia requiring immediate 80 mEq IV K+ push.' },
      { key: 'C', text: 'First 24 hours shows diluted low hematocrit 18% from excess fluid mobilization.' },
      { key: 'D', text: 'Hyperkalemia never occurs after deep third-degree thermal or electrical burns.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the flip cold! During <mark>0–48 hr</mark>: ruptured/burned red blood & muscle cells dump massive intracellular <mark>POTASSIUM → HYPERKALEMIA</mark>, while plasma leaks out of capillaries leaving thick blood (<mark>high Hct, low BP, hyponatremia</mark>). Once capillaries heal ~48–72 hr: interstitial edema rushes BACK into circulation (watch <mark>CHF crackles</mark> in elders!) and washes K+ out in urine → <mark>HYPOKALEMIA</mark>!',
    distractorAudit: {
      A: 'Correct Exact Timeline: Hyperkalemia + High Hct + Low Volume early → Diuresis + Hypokalemia + Fluid Mobilization days 2–5!',
      B: 'Fatal K+ Bolus Error: Giving K+ during the first 24–48 hr emergent cell-lysis phase precipitates lethal hyperkalemic arrest!',
      C: 'Flipped Timeline: Early capillary leak concentrates RBCs (HIGH Hct), while hemodilution drops Hct later at 48–72 hr.',
      D: 'Opposite Fact: Extensive burns & electrical burns dump huge amounts of lethal potassium!'
    },
    masteryRule: 'Burn Emergent (0–48 Hr) = Leak Shock + High Hct + HIGH K+ + Low Na+ → Diuretic Shift (48–72+ Hr) = CHF Watch + LOW K+!'
  },
  {
    id: 'cc-sb-06',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A lineman grabs a high-voltage power line and arrives with small charred entry/exit wounds on his right palm and left foot, <mark>dark tea-reddish brown urine (myoglobinuria)</mark>, and <mark>CK 64,000 U/L</mark>. Beyond spinal stabilization & continuous ECG telemetry, what specific <mark>renal-rescue urine output target & fluid priority</mark> prevent fatal rhabdomyolysis AKI?',
    cues: 'High-Voltage Electrical Burn & Rhabdomyolysis | <mark>Small Surface Wounds Hide Massive Deep Muscle Necrosis + Myoglobin Blocks Kidneys → Push LR Aggressive Hydration to High Urine Output Target 75–100 mL/hr (Until Urine Clears Pale Pink/Yellow!) + Telemetry × 24–48 Hr!</mark>',
    options: [
      { key: 'A', text: 'Use 15% Rule of Nines surface size to restrict fluids at 40 mL/hr.' },
      { key: 'B', text: '<mark>Recognize massive hidden deep-muscle rhabdomyolysis (myoglobinuria!) → infuse aggressive LR hydration targeting HIGHER urine output 75–100 mL/hr until urine clears free of dark red-brown myoglobin, plus continuous cardiac arrhythmia monitoring</mark>.' },
      { key: 'C', text: 'Restrict fluids immediately to protect kidneys from dark tea urine.' },
      { key: 'D', text: 'Discharge after applying antibiotic ointment to the small palm wound.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Rule of Nines <mark>FAILS completely in high-voltage electrical burns</mark> because electricity cooks deep muscle/bone along vessels/nerves between tiny skin holes! <mark>Myoglobin</mark> from shattered skeletal muscle plugs renal tubules like mud unless flushed aggressively with LR to <mark>75–100 mL/hr UOP</mark> (normal thermal burn target = 30–50 mL/hr!), plus telemetry for delayed <mark>ventricular fibrillation</mark> & <mark>compartment syndrome</mark>!',
    distractorAudit: {
      A: 'Fatal AKI Error: Surface-based fluid limits ignore hidden internal muscle destruction and plug kidneys permanently!',
      B: 'Correct Protocol: High UOP target 75–100 mL/hr flushes toxic myoglobin casts + cardiac telemetry.',
      C: 'Renal Death Error: Fluid restriction cements myoglobin casts in renal tubules!',
      D: 'Lethal Discharge: Small electrical entry/exit wounds hide cardiac arrest & compartment syndrome!'
    },
    masteryRule: 'Electrical Burn + Dark Tea Urine (Myoglobin) = Push LR Aggressive Until Urine Clears @ UOP 75–100 mL/hr + 24–48 Hr ECG Telemetry + Watch Compartment Syndrome!'
  },
  {
    id: 'cc-sb-07',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult with a <mark>circumferential full-thickness (3rd-degree) leathery burn wrapping 360° around his right forearm</mark> develops worsening <mark>throbbing forearm pain, tense woody tightness, pale cool fingers, and disappearing radial Doppler pulse</mark> despite arm elevation. What bedside surgical procedure immediately restores limb perfusion?',
    cues: 'Circumferential Burn Compartment Syndrome | <mark>Tight Leathery Eschar Tourniquet + Vanishing Pulse / High Chest Peak Pressure → Immediate Bedside ESCHAROTOMY (No Anesthesia Needed Across Insensate 3rd-Degree Eschar!)!</mark>',
    options: [
      { key: 'A', text: 'Wrap tightly with compressive elastic bandage and apply ice.' },
      { key: 'B', text: '<mark>Summon burn surgeon STAT for an immediate ESCHAROTOMY (linear longitudinal slit cutting tight leathery dead eschar cleanly down to subcutaneous fat to release vascular compression!)</mark>' },
      { key: 'C', text: 'Drop the arm below heart level and wait 12 hours.' },
      { key: 'D', text: 'Apply mafenide acetate cream thickly and give aspirin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Circumferential 3rd-degree burns form a rigid non-stretchy leather tourniquet as Parkland resuscitation edema swells tissues beneath! On a forearm/leg → <mark>loss of pulse / compartment syndrome</mark>; on a 360° circumferential CHEST burn → <mark>crushing thoracic wall restricts lung expansion / spikes ventilator pressures</mark> → <mark>STAT bedside ESCHAROTOMY</mark> restores pulse and breathing in seconds!',
    distractorAudit: {
      A: 'Amputation Accelerator: Elastic squeeze + cold ice worsens ischemic loss!',
      B: 'Correct Rescue: Emergent bedside Escharotomy cuts tight dead leather ring immediately!',
      C: 'Limb Loss Delay: 12 hours of arterial cutoff causes permanent Volkmann necrosis/amputation.',
      D: 'Ineffective: Topical cream cannot relieve mechanical compartment pressure.'
    },
    masteryRule: '360° Circumferential Burn + Lost Pulse / Pale Limb (or Rising Chest Peak Pressure!) = Bedside ESCHAROTOMY STAT!'
  },
  {
    id: 'cc-sb-08',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Distinguish the two classic <mark>topical burn antimicrobial creams</mark>—<mark>SILVER SULFADIAZINE (Silvadene)</mark> vs <mark>MAFENIDE ACETATE (Sulfamylon)</mark>—by key toxicities and anatomical penetrations:',
    cues: 'Burn Topical Drug Comparison | <mark>Silvadene = Cooling Soothing (Do NOT Use Near Face/Eyes/Sulfa Allergy; Causes Transient LEUKOPENIA!) | Sulfamylon = Best Thick ESCHAR Penetration (Great For Burned EARS/Nose Cartilage!) — BUT Sharp Stinging Pain + METABOLIC ACIDOSIS!</mark>',
    options: [
      { key: 'A', text: '<mark>Silver sulfadiazine (Silvadene) soothes burns but causes transient LEUKOPENIA and avoids face/sulfa allergies; Mafenide acetate (Sulfamylon) penetrates thick eschar/ear cartilage best yet causes sharp stinging pain (pre-medicate!) and systemic METABOLIC ACIDOSIS (carbonic anhydrase inhibition!)</mark>.' },
      { key: 'B', text: 'Mafenide acetate is painless and reverses metabolic acidosis.' },
      { key: 'C', text: 'Silver sulfadiazine penetrates thick bone cartilage better than any agent and stains clothes permanently dark black like silver nitrate.' },
      { key: 'D', text: 'Both creams should be left thick and unwashed between shifts without sterile cleansing.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know exact burn topical board nuggets: (1) <mark>Silvadene (Silver Sulfadiazine)</mark> → check <mark>WBC/ANC (leukopenia!)</mark>, avoid <mark>sulfa allergy</mark>, avoid face/eyes! (2) <mark>Sulfamylon (Mafenide)</mark> → <mark>BEST eschar penetration</mark> (ear/nose burns prevent chondritis!), yet causes severe <mark>stinging pain (give morphine/analgesic 30 min pre-dressing!)</mark> + <mark>hyperchloremic metabolic acidosis</mark>! (3) <mark>Silver Nitrate solution</mark> → <mark>hyponatremia/hypokalemia + stains everything dark brown/black</mark>! (4) <mark>Bacitracin</mark> → safe for <mark>FACE</mark> burns!',
    distractorAudit: {
      A: 'Exact Pharmacology Match: Silvadene (leukopenia/sulfa) vs Sulfamylon (eschar penetration + sting pain + metabolic acidosis)!',
      B: 'Opposite Effects: Sulfamylon stings intensely and CAUSES metabolic acidosis.',
      C: 'Drug Mix-Up: Silver NITRATE liquid stains linen/skin black & depletes Na+/K+, whereas Sulfamylon penetrates thick eschar.',
      D: 'Sepsis Hazard: Gently wash off old greasy cream prior to sterile re-application so exudate doesn’t trap bacteria.'
    },
    masteryRule: 'Silvadene = Leukopenia + No Face/Sulfa | Sulfamylon = Ear/Eschar Penetration + STINGS (Pre-Med Pain!) + Metabolic Acidosis | Bacitracin = Facial Burns!'
  },
  {
    id: 'cc-sb-09',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>coagulation & clinical profile</mark> identifies lethal <mark>DISSEMINATED INTRAVASCULAR COAGULATION (DIC)</mark> developing inside an ICU patient with septic shock and MODS?',
    cues: 'Disseminated Intravascular Coagulation (DIC) | <mark>Massive Micro-Clotting Consumes ALL Platelets & Factors → Simultaneous Micro-Thrombi (Acrocyanosis/MODS) + Uncontrolled Bleeding/Oozing (IV Sites/Gums/Foley) | Labs = Low Platelets, Low Fibrinogen, Prolonged PT/PTT, Sky-High D-DIMER!</mark>',
    options: [
      { key: 'A', text: '<mark>Falling platelets (< 50k), falling fibrinogen (< 100–150 mg/dL), prolonged PT/aPTT, sharply elevated D-DIMER, and simultaneous oozing from every IV catheter, central line, gums, and Foley alongside cyanotic finger ischemia</mark>.' },
      { key: 'B', text: 'Sky-high platelets 950,000, elevated fibrinogen 800, and zero oozing.' },
      { key: 'C', text: 'Shortened PT/PTT with zero D-dimer elevation.' },
      { key: 'D', text: 'Isolated mildly low potassium 3.3 mEq/L.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember DIC’s deadly paradox: <mark>CLOTTING AND BLEEDING AT THE EXACT SAME TIME</mark>! Sepsis/abruption/trauma triggers thousands of micro-clots that consume every platelet & fibrinogen molecule until the patient bleeds uncontrollably from every puncture site! Lab signature: <mark>↓ Platelets, ↓ Fibrinogen, ↑ PT/aPTT, ↑↑ D-dimer</mark>! Treat the <mark>UNDERLYING CAUSE (sepsis/delivery!)</mark> STAT + replace <mark>Cryoprecipitate (fibrinogen!), FFP, & Platelets</mark>!',
    distractorAudit: {
      A: 'Exact DIC Signature: ↓ Platelets, ↓ Fibrinogen, ↑ PT/PTT, ↑↑ D-dimer + oozing every line/mucosa.',
      B: 'Opposite Labs: DIC consumes platelets & fibrinogen down sharply!',
      C: 'Opposite Labs: Fibrinolysis drives D-dimer sky-high and lengthens PT/PTT.',
      D: 'Unrelated Electrolyte: Does not reflect consumptive coagulopathy.'
    },
    masteryRule: 'DIC = Bleeding + Clotting Simultaneously! Labs = ↓ Platelets + ↓ Fibrinogen + ↑ PT/aPTT + ↑↑ D-Dimer → Fix Cause + Cryoprecipitate/FFP/Platelets!'
  },
  {
    id: 'cc-sb-10',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>nutritional & GI ulcer prevention priorities</mark> support survival in a patient with <mark>45% TBSA severe burns</mark> during the acute hypermetabolic phase?',
    cues: 'Major Burn Hypermetabolism & Curling Ulcer | <mark>Massive Caloric Burn Demand (Enteral High-Calorie / High-Protein + Vitamin C & Zinc Starting Within 24–48 Hr!) + Daily PPI/H2 Blocker Preventing CURLING Stress Ulcer!</mark>',
    options: [
      { key: 'A', text: 'Keep strict NPO without nutritional feeds for 14 days to let metabolism cool.' },
      { key: 'B', text: '<mark>Initiate early enteral high-calorie, high-protein nutrition (with Vitamin C & Zinc for wound/graft healing!) within 24–48 hr AND give stress-ulcer prophylaxis (IV/PO PPI or famotidine) to prevent bleeding CURLING gastric ulcers</mark>.' },
      { key: 'C', text: 'Feed a strict 1,000 kcal/day low-protein weight-loss diet.' },
      { key: 'D', text: 'Administer daily ibuprofen 800 mg TID for burn pain.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Severe burns trigger the <mark>highest catabolic hypermetabolism in all of medicine</mark> (resting energy demand can double!). Early <mark>enteral gut nutrition (preserves gut mucosal barrier against bacterial translocation!)</mark> packed with <mark>protein, calories, Vitamin C & Zinc</mark> + <mark>PPI preventing mucosal CURLING ULCER</mark> bleed are crucial! (Recall <mark>Curling = Burn stomach ulcer</mark>; <mark>Cushing = Brain/ICP stomach ulcer</mark>!).',
    distractorAudit: {
      A: 'Bacterial Sepsis + Wasting: NPO starves gut mucosa causing bacterial translocation sepsis.',
      B: 'Correct Burn Standard: Early enteral high-protein/high-calorie/Vit C/Zinc + PPI for Curling ulcer!',
      C: 'Severe Malnutrition: Low-protein starvation stalls skin grafts and kills via sepsis.',
      D: 'GI Bleed & AKI Trap: High-dose NSAIDs cause severe Curling ulcer bleeding and renal shutdown!'
    },
    masteryRule: 'Severe Burns = Early Enteral High-Protein/High-Calorie + Vit C & Zinc + PPI For CURLING Ulcer! (Curling = Burn Ulcer; Cushing = Brain ICP Ulcer!)'
  },
  {
    id: 'cc-sb-11',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'What <mark>pain control route</mark> is mandatory during the first 24–48 hours of <mark>emergent resuscitation for major ≥ 30% TBSA burns</mark> (and 30 minutes prior to wound hydrotherapy/debridement)?',
    cues: 'Burn Analgesia Route Law | <mark>STRICTLY IV ROUTE (Small Frequent Titrated IV Opioids — Morphine/Fentanyl) During Shock/Capillary Leak! NEVER IM or SubQ (Edema & Poor Perfusion Trap Meds Until Diuresis Causes Delayed Overdose!)</mark>',
    options: [
      { key: 'A', text: 'Inject large IM morphine shots into burned or swollen thigh muscles every 3 hours.' },
      { key: 'B', text: '<mark>Administer carefully titrated small IV doses of opioid analgesia (morphine or fentanyl) into patent IV access, avoiding IM/SubQ routes completely during emergent shock/edema</mark>.' },
      { key: 'C', text: 'Withhold all opioids permanently during debridement so vitals stay clear.' },
      { key: 'D', text: 'Give oral extended-release oxycodone tabs during burn shock.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic burn pharmacology rule! Because <mark>hypovolemic burn shock & massive interstitial edema impair muscle/subcutaneous perfusion</mark>, <mark>IM or SubQ opioid injections sit unabsorbed in cold tissue</mark> (leaving the patient agonizingly untreated!)—and then 48 hours later when fluid shifts back into circulation, <mark>multiple stacked IM doses flood the bloodstream at once causing fatal respiratory arrest</mark>! Always use <mark>IV route</mark>!',
    distractorAudit: {
      A: 'Stacked Delayed Overdose Trap: Unabsorbed IM pools cause zero relief now and fatal overdose 2 days later!',
      B: 'Correct Burn Route: Small frequent titrated IV opioids pre-wound care & continuously.',
      C: 'Cruel Shock Escalation: Uncontrolled burn pain drives neurogenic shock and catecholamine exhaustion.',
      D: 'GI Ileus Trap: Acute burn shock shuts down gut motility causing erratic absorption.'
    },
    masteryRule: 'Major Burns = IV Analgesia ONLY During Emergent Shock (Never IM/SubQ — Risk Delayed Reabsorption Overdose + Zero Gut Motility For PO)!'
  },
  {
    id: 'cc-sb-12',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>SEPSIS vs SEPTIC SHOCK</mark> under modern Sepsis-3 clinical criteria during ICU morning huddles:',
    cues: 'Sepsis vs Septic Shock | <mark>SEPSIS = Infection + Organ Dysfunction (SOFA Rise ≥ 2: Confusion, Low Plt, High Cr/Bilirubin, Low PaO2); SEPTIC SHOCK = Sepsis PLUS Persistent Hypotension Needing VASOPRESSORS For MAP ≥ 65 AND Serum LACTATE > 2 mmol/L Despite Adequate Fluid Resuscitation!</mark>',
    options: [
      { key: 'A', text: '<mark>Septic Shock requires BOTH persistent hypotension needing vasopressors to keep MAP ≥ 65 mmHg AND elevated serum lactate > 2 mmol/L despite adequate 30 mL/kg IV crystalloid resuscitation</mark>.' },
      { key: 'B', text: 'Any localized skin pimple with WBC 11,200 is defined as Septic Shock.' },
      { key: 'C', text: 'Septic Shock means temperature 100.5°F with normal lactate 0.9 and normal BP.' },
      { key: 'D', text: 'Sepsis requires positive blood cultures before starting antibiotics.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know exact Sepsis-3 definitions: Simple localized infection ≠ Sepsis; <mark>Sepsis = Life-threatening dysregulated host organ dysfunction (SOFA ≥ 2)</mark>; <mark>Septic Shock = Vasopressor needed for MAP ≥ 65 + Lactate > 2 mmol/L despite adequate fluids</mark> (~40% mortality)! Up to 30–50% of sepsis cases have negative cultures (never wait for final culture growth to start Abx!).',
    distractorAudit: {
      A: 'Exact Sepsis-3 Criterion: Vasopressor-dependent MAP ≥ 65 + Lactate > 2 post-fluids.',
      B: 'Incorrect Over-Call: Mild localized leukocytosis without organ failure isn’t shock.',
      C: 'Wrong Criteria: Normal lactate & normal BP lack shock perfusion failure.',
      D: 'Fatal Delay Myth: Draw cultures quickly FIRST, then start broad Abx immediately within 1 hour without waiting days for growth!'
    },
    masteryRule: 'Sepsis = Infection + Organ Failure (SOFA ≥ 2) | Septic Shock = Pressors For MAP ≥ 65 + Lactate > 2 Despite 30 mL/kg Fluids!'
  },
  {
    id: 'cc-sb-13',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>wound assessment difference</mark> accurately distinguishes a <mark>DEEP PARTIAL-THICKNESS (2nd-degree)</mark> burn from a <mark>FULL-THICKNESS (3rd-degree)</mark> burn?',
    cues: 'Burn Depth Classification | <mark>Partial-Thickness (2nd-Deg) = Moist Shiny Pink/Red, FLUID-FILLED BLISTERS, SEVERE SHARP PAIN (Intact Nerve Endings!); Full-Thickness (3rd-Deg) = Waxy White / Charred Black / Leathery Tan, DRY, ZERO PAIN In Center (Destroyed Nerve Endings!)</mark>',
    options: [
      { key: 'A', text: '<mark>Partial-thickness (2nd-degree) shows moist pink/red weeping tissue with intact fluid-filled blisters and severe acute pain; Full-thickness (3rd-degree) appears dry, leathery, waxy white or charred black with ABSENT pain sensation inside the burned center</mark>.' },
      { key: 'B', text: 'Full-thickness 3rd-degree burns hurt 10× more intensely on light touch inside the black eschar than superficial blisters.' },
      { key: 'C', text: 'Superficial 1st-degree sunburn requires immediate skin grafting.' },
      { key: 'D', text: 'Always pop and peel all intact burn blisters aggressively on arrival.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Classic exam surprise: <mark>3rd-degree (full-thickness) burns destroy all dermal nerve endings—making the deep charred center PAINLESS</mark> (while surrounding partial-thickness borders hurt badly!), needing <mark>surgical debridement & skin grafting</mark>! Leave small/clean intact <mark>blisters unbroken</mark> early when possible unless huge/ruptured per burn center protocol!',
    distractorAudit: {
      A: 'Correct Match: Moist/blistered/agonizing (2nd) vs dry/leathery/waxy/painless center (3rd).',
      B: 'Reversed Sensory Exam: Destroyed dermis nerve fibers make deep 3rd-degree centers insensate!',
      C: 'Wrong Severity: 1st-degree epidermis heals cleanly in ~3–7 days without grafting or scarring.',
      D: 'Infection Risk: Intact fluid blisters act as a natural sterile biologic barrier initially.'
    },
    masteryRule: '2nd-Deg Burn = Moist Blisters + Severe Pain | 3rd-Deg Burn = Dry Waxy/Charred Leather + Insensate Center (Needs Grafting & Escharotomy Watch!)'
  },
  {
    id: 'cc-sb-14',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>vasopressor/adjunct escalation sequence</mark> matches Surviving Sepsis guidelines when a septic shock patient stays hypotensive (<mark>MAP 52 mmHg</mark>) despite completing 30 mL/kg LR and climbing norepinephrine to high rates?',
    cues: 'Refractory Septic Shock Escalation | <mark>1. Norepinephrine First-Line (MAP ≥ 65) → 2. Add Fixed-Dose VASOPRESSIN (0.03 Units/Min) or Epinephrine → 3. IV HYDROCORTISONE (200 mg/Day Refractory Shock!)</mark>',
    options: [
      { key: 'A', text: 'Discontinue norepinephrine immediately and switch exclusively to oral midodrine.' },
      { key: 'B', text: '<mark>Keep NOREPINEPHRINE as first-line vasopressor targeting MAP ≥ 65 mmHg, add second-line VASOPRESSIN (0.03 units/min) or epinephrine, and initiate IV HYDROCORTISONE for vasopressor-refractory septic shock</mark>.' },
      { key: 'C', text: 'Give high-dose IV dopamine 25 mcg/kg/min as initial monotherapy for renal protection.' },
      { key: 'D', text: 'Push IV furosemide 120 mg to boost urine output at MAP 52.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact vasopressor hierarchy: <mark>Norepinephrine = undisputed #1 in Septic Shock</mark>; <mark>Vasopressin (fixed 0.03 U/min—never titrated up freely, spares catecholamines!)</mark> comes next; <mark>IV Hydrocortisone</mark> rescues refractory pressor-dependent sepsis! Remember: <mark>"Low-dose dopamine for kidney protection" is an OUTDATED DISPROVEN MYTH</mark> (dopamine causes more arrhythmias & worse mortality in sepsis than Levophed!).',
    distractorAudit: {
      A: 'Fatal Drop: Oral midodrine won’t sustain acute shock MAP 52.',
      B: 'Correct Surviving Sepsis Protocol: Norepinephrine + Vasopressin + Stress-dose IV Hydrocortisone.',
      C: 'Outdated Toxic Myth: Dopamine raises ventricular arrhythmias/mortality and offers zero renal protection!',
      D: 'Shock Worsening Error: Diuresing MAP 52 causes instant oliguric arrest!'
    },
    masteryRule: 'Refractory Septic Shock = 1. Norepinephrine (MAP ≥ 65) → 2. Fixed Vasopressin (0.03 U/min) → 3. IV Hydrocortisone (NO "Renal-Dose Dopamine" Myth!)'
  },
  {
    id: 'cc-sb-15',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Following <mark>split-thickness autograft skin surgery</mark> to the left anterior thigh for a 3rd-degree burn, which postoperative nursing action protects delicate graft vascularization?',
    cues: 'Fresh Skin Graft Care | <mark>IMMOBILIZE Grafted Extremity (Elevated, Zero Shearing/Friction/Weight-Bearing × ~5–7 Days), Keep Moist Donor Site Clean/Healed, Watch Hematoma/Fluid Pockets Lifting Graft</mark>',
    options: [
      { key: 'A', text: 'Start aggressive daily passive knee range-of-motion physical therapy 6 hours after grafting.' },
      { key: 'B', text: '<mark>Keep the newly grafted limb IMMOBILIZED and gently elevated for ~5–7 days per surgeon (zero rubbing, shearing, or tight bedding), while keeping donor site clean/intact so capillaries grow into the graft</mark>.' },
      { key: 'C', text: 'Scrub the fresh graft briskly every shift with stiff dry gauze.' },
      { key: 'D', text: 'Leave hematoma clots pooled underneath the graft sheet untouched indefinitely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Fresh split-thickness skin grafts survive by plasma imbibition & tiny fragile capillary buds growing from the wound bed over <mark>3–7 days</mark>! Any shearing motion or pooled blood/pus underneath <mark>snaps capillaries and kills the graft</mark>! Immobilize + elevate until surgeon clears gentle ROM!',
    distractorAudit: {
      A: 'Graft Shear Destruction: Moving a fresh joint graft tears delicate new capillary ingrowth!',
      B: 'Correct Post-Op Care: Immobilize + elevate ~5–7 days; inspect for hematoma/infection.',
      C: 'Destroys Graft: Scrubbing wipes away fragile transplanted epidermis.',
      D: 'Graft Failure Trap: Fluid/blood lifting the graft starves it of oxygen—notify surgeon early!'
    },
    masteryRule: 'Fresh Burn Skin Graft = IMMOBILIZE & Elevate × 5–7 Days (Zero Shear/Scrub!) Until Capillary Ingrowth Takes Hold!'
  },
  {
    id: 'cc-sb-16',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an ICU septic-shock patient on <mark>Multiple Organ Dysfunction Syndrome (MODS)</mark> Day 5, which progression order typically marks sequential organ failure (<mark>lungs → kidneys/liver/heart → GI/DIC/brain</mark>)?',
    cues: 'MODS Pathophysiology Sequence | <mark>LUNGS Typically Fail FIRST (ARDS!) → Acute Kidney Injury / Hepatic Bilirubin Jump / Gut Ischemia / Coagulopathy DIC / Altered Mentation (Prevented Best By Early Sepsis Resuscitation!)</mark>',
    options: [
      { key: 'A', text: '<mark>Lungs are typically the FIRST organ to fail (acute hypoxemic respiratory failure / ARDS), followed by AKI oliguria, liver cholestasis, paralytic GI bacterial translocation, DIC, and cardiac/neuro failure</mark>.' },
      { key: 'B', text: 'Only the thyroid gland fails in MODS while lungs stay 100% spared.' },
      { key: 'C', text: 'MODS carries a 99% cure rate using oral multivitamins alone.' },
      { key: 'D', text: 'Elevated urine output > 80 mL/hr proves end-stage renal MODS.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Because pulmonary capillary beds filter all inflammatory cytokines & microthrombi from the entire venous circulation first, <mark>LUNGS / ARDS fail FIRST</mark> in MODS! Once ≥ 2 organ systems fail simultaneously, mortality jumps sharply (~50–80%+)—so early 1-hour sepsis bundle rescue is paramount!',
    distractorAudit: {
      A: 'Correct Sequence: Lungs/ARDS fail first in systemic cytokine-ischemia storm.',
      B: 'Incorrect Organ: ARDS, AKI, coagulopathy, liver, gut, and myocardium dominate MODS.',
      C: 'Untrue Prognosis: Established multi-organ MODS carries ~50–80% mortality.',
      D: 'Opposite Renal Sign: Oliguria/anuria (< 30 mL/hr) + rising Cr mark renal MODS.'
    },
    masteryRule: 'MODS Organ Order = LUNGS Fail First (ARDS!) → Kidneys/Liver/Gut/Heart/DIC/Brain! Best Cure = Early 1-Hr Sepsis Prevention!'
  },
  {
    id: 'cc-sb-17',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU nurse enters the room of an immunocompromised neutropenic patient (<mark>ANC 210/mm³</mark>) who just spiked <mark>temperature 100.6°F (38.1°C) and mild confusion with BP 94/54</mark>. Why is <mark>FEBRILE NEUTROPENIA</mark> a true <mark>sepsis emergency</mark> despite minimal pus or normal-looking chest X-ray?',
    cues: 'Febrile Neutropenia Emergency | <mark>ANC < 500 + Single Temp ≥ 38.3°C (101°F) or ≥ 38.0°C (100.4°F) × 1 Hr = STAT Broad-Spectrum Antipseudomonal IV Antibiotics < 1 Hr! (Lack Neutrophils → ZERO Pus/Crackles Until Fulminant Septic Shock!)</mark>',
    options: [
      { key: 'A', text: 'Wait until morning chest X-ray shows dense purulent lobar consolidation before ordering antibiotics.' },
      { key: 'B', text: '<mark>Recognize neutropenic patients lack white blood cells to form pus, infiltrates, or abscesses — draw STAT peripheral/line blood cultures and infuse broad-spectrum antipseudomonal IV antibiotics (e.g., cefepime/piperacillin-tazobactam) IMMEDIATELY within 1 hour, plus ZERO rectal temps/suppositories!</mark>' },
      { key: 'C', text: 'Insert a rectal thermometer and give ibuprofen monotherapy to hide the fever.' },
      { key: 'D', text: 'Bring fresh cut flowers and raw salad greens to boost morale.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL neutropenia rules cold: (1) Without neutrophils, <mark>ZERO pus, ZERO red angry wound swelling, ZERO dense CXR infiltrate</mark> form—a <mark>lone temp ≥ 100.4°F (38.0°C) × 1 hr or ≥ 101°F once</mark> may be the ONLY clue before fulminant gram-negative shock kills! (2) <mark>NO rectal temps, NO suppositories/enemas, NO live flowers/standing vase water (Pseudomonas!), NO raw unwashed fruits/veggies, strict handwashing + private room</mark>!',
    distractorAudit: {
      A: 'Fatal Delay Trap: Neutropenic sepsis rarely makes visible pus/CXR shadows until fatal shock!',
      B: 'Correct Rescue: Cultures + antipseudomonal IV Abx < 1 hr + zero rectal trauma.',
      C: 'Perforation & Masking Error: Rectal thermometers tear fragile mucosa risking fatal sepsis; antipyretics without Abx kill!',
      D: 'Infection Trap: Fresh flower water breeds Pseudomonas; raw unpeeled salads harbor bacteria/fungi.'
    },
    masteryRule: 'Febrile Neutropenia (ANC < 500 + T ≥ 100.4–101°F) = Cultures + IV Antipseudomonal Abx < 1 Hr STAT! ZERO Rectal Temps / Fresh Flowers / Raw Produce!'
  },
  {
    id: 'cc-sb-18',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>poisoning antidote</mark> rescues a patient rescued from a smoky house fire presenting with <mark>severe lactic acidosis (lactate 14 mmol/L!), almond/cherry-red blood, hypoxia despite 100% O2, and altered consciousness</mark> (<mark>CYANIDE TOXICITY from burning plastics/foam</mark>)?',
    cues: 'Fire Smoke Cyanide Antidote | <mark>Smoke + Severe Lactate (> 8–10 mmol/L!) + Unresponsive Hypoxia = CYANIDE POISONING → IV HYDROXOCOBALAMIN (Cyanokit — Turns Urine Harmless Wine-Red!)</mark>',
    options: [
      { key: 'A', text: '<mark>IV HYDROXOCOBALAMIN (Cyanokit — Vitamin B12a binds cyanide directly into harmless excreted cyanocobalamin, turning urine temporary harmless port-wine red!)</mark>' },
      { key: 'B', text: 'Oral activated charcoal 50 g.' },
      { key: 'C', text: 'IV naloxone 2 mg.' },
      { key: 'D', text: 'IV protamine sulfate.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Burning furniture/carpet polyurethane releases lethal <mark>hydrogen cyanide gas</mark> alongside carbon monoxide! Cyanide shuts down cellular cytochrome oxidase → anaerobic <mark>lactate spikes > 8–10 mmol/L</mark>. Rescue = <mark>IV HYDROXOCOBALAMIN (Cyanokit)</mark> (far safer in smoke/CO co-poisoning than old nitrites, which caused methemoglobinemia!). Reassure staff: bright <mark>red-burgundy skin & urine color</mark> post-Cyanokit is benign drug tint!',
    distractorAudit: {
      A: 'Correct Exact Antidote: Hydroxocobalamin safely binds cyanide in fire smoke victims.',
      B: 'Wrong Route: Cyanide gas is inhaled, not swallowed!',
      C: 'Wrong Toxin: Naloxone reverses opioids.',
      D: 'Wrong Drug: Protamine reverses unfractionated heparin.'
    },
    masteryRule: 'House Fire Smoke + Sky-High Lactate (> 8–10) + Coma = CYANIDE POISONING → IV HYDROXOCOBALAMIN (Harmless Wine-Red Urine Expected)!'
  },
  {
    id: 'cc-sb-19',
    domains: ['crit-sepsis-burns'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which burn or sepsis patient requires the <mark>HIGHEST immediate #1 rescue action</mark>?',
    cues: 'Burn/Sepsis ICU Triage | <mark>Circumferential 3rd-Degree Chest Burn With Peak Vent Pressure Spiking & Dropping SpO2 (Escharotomy!) or Singed Nasal Hairs + Hoarse Stridor vs Stable Healed Autograft</mark>',
    options: [
      { key: 'A', text: 'A day-6 partial-thickness burn patient asking for IV morphine 30 minutes prior to wound wash.' },
      { key: 'B', text: '<mark>A 30-minute post-arrival fire victim with carbonaceous soot in pharynx, singed nasal hairs, brassy hoarse voice, and newly audible inspiratory stridor</mark>.' },
      { key: 'C', text: 'A sepsis survivor day 4 afebrile on narrow oral antibiotics with normal lactate 1.1.' },
      { key: 'D', text: 'A post-graft burn patient resting steadily with immobilized elevated thigh.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Brassy hoarseness + soot + <mark>inspiratory stridor</mark> = seconds-to-minutes before total supraglottic airway swelling obliterates breathing—intubate STAT!',
    distractorAudit: {
      A: 'Routine Pre-Med: Appropriate planned analgesia.',
      B: 'Correct #1 Airway Emergency: Inhalation burn stridor demands immediate endotracheal intubation!',
      C: 'Resolved Sepsis: Stable oral stepdown.',
      D: 'Proper Post-Op Rest: Stable graft protection.'
    },
    masteryRule: 'Inhalation Stridor + Hoarseness + Carbonaceous Soot = #1 Immediate Intubation Emergency!'
  },
  {
    id: 'cc-sb-20',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which immediate steps make up the <mark>SURVIVING SEPSIS 1-HOUR BUNDLE</mark> for septic shock? <mark>Select all that apply.</mark>',
    cues: 'Sepsis 1-Hour Bundle Checklist | <mark>Measure Serum Lactate (Remeasure If > 2), Draw 2 Sets Blood Cultures BEFORE Abx, Administer Broad-Spectrum IV Antibiotics < 1 Hr, Give 30 mL/kg Crystalloid For Hypotension/Lactate ≥ 4, Start Norepinephrine If MAP < 65!</mark>',
    options: [
      { key: 'A', text: '<mark>Measure initial serum lactate level (and repeat within 2–4 hr if > 2 mmol/L)</mark>.' },
      { key: 'B', text: '<mark>Obtain at least TWO sets of blood cultures prior to starting antibiotics (without delaying > 45 min)</mark>.' },
      { key: 'C', text: '<mark>Infuse broad-spectrum empiric IV antibiotics within 1 hour of sepsis recognition</mark>.' },
      { key: 'D', text: '<mark>Begin rapid 30 mL/kg IV crystalloid bolus for hypotension or lactate ≥ 4 mmol/L, and start NOREPINEPHRINE if MAP stays < 65</mark>.' },
      { key: 'E', text: 'Wait 48 hours for culture susceptibility results before hanging first antibiotic.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Exact 5 core bundle steps (A–D)! Delaying first-hour empiric IV antibiotics kills rapidly.',
    distractorAudit: {
      A: 'Bundle Step 1: Lactate measurement & trending.',
      B: 'Bundle Step 2: 2 sets blood cultures pre-antibiotics.',
      C: 'Bundle Step 3: Broad-spectrum IV Abx < 1 hr.',
      D: 'Bundle Step 4 & 5: 30 mL/kg crystalloid + Norepinephrine for MAP < 65.',
      E: 'Mortality Violation: Never wait for final cultures to start empiric antibiotics!'
    },
    masteryRule: 'Sepsis 1-Hr = Lactate + 2 Blood Cultures → Broad IV Abx → 30 mL/kg Fluids → Norepinephrine (MAP ≥ 65)!'
  },
  {
    id: 'cc-sb-21',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which cues alert the burn-unit nurse to <mark>INHALATION THERMAL AIRWAY INJURY</mark> requiring early intubation prep? <mark>Select all that apply.</mark>',
    cues: 'Inhalation Burn Indicators | <mark>Confined Enclosed-Space Fire History, Singed Nasal Hairs/Eyebrows, Black Carbonaceous Sputum, Hoarse Voice / Brassy Cough / Stridor, Facial/Neck/Oral Blistering</mark>',
    options: [
      { key: 'A', text: '<mark>History of being trapped inside an enclosed smoke-filled structure fire</mark>.' },
      { key: 'B', text: '<mark>Singed nasal vibrissae hairs, charred eyebrows, and soot coating oral/pharyngeal mucosa</mark>.' },
      { key: 'C', text: '<mark>Coughing thick black carbonaceous sputum</mark>.' },
      { key: 'D', text: '<mark>Progressive hoarseness, brassy barking cough, difficulty swallowing saliva, or inspiratory stridor</mark>.' },
      { key: 'E', text: 'Isolated small 2% scald blister on the left calf from spilled hot tea outdoors.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Superheated steam/smoke inside enclosed fires triggers all 4 cues (A–D)—intubate proactively while airways remain visibly passable!',
    distractorAudit: {
      A: 'High-Risk Mechanism: Enclosed smoke exposure.',
      B: 'Classic Facial Sign: Singed nasal hairs + oral soot.',
      C: 'Lower Airway Clue: Carbonaceous black sputum.',
      D: 'Imminent Closure: Hoarseness/stridor = intubate STAT!',
      E: 'No Inhalation Risk: Small outdoor scald leg burn.'
    },
    masteryRule: 'Inhalation Injury Cues = Enclosed Space + Singed Nose Hairs/Soot + Black Sputum + Hoarse Stridor → Intubate Proactively!'
  },
  {
    id: 'cc-sb-22',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which expected physiological lab patterns occur during the <mark>FIRST 24–48 HOURS (Emergent/Resuscitative Phase)</mark> of a major 50% TBSA burn? <mark>Select all that apply.</mark>',
    cues: 'Emergent Burn Labs (0–48 Hr) | <mark>HYPERKALEMIA (Dead Cells Spill K+), HYPONATREMIA (Water & Na+ Leak Out), ELEVATED HEMOCONCENTRATED HEMATOCRIT, METABOLIC ACIDOSIS (Lactate), Low Urine Output If Under-Resuscitated</mark>',
    options: [
      { key: 'A', text: '<mark>Elevated serum POTASSIUM (hyperkalemia) from lysed burned tissue & red cells</mark>.' },
      { key: 'B', text: '<mark>Decreased serum SODIUM (hyponatremia) from massive third-space sodium/plasma shifting</mark>.' },
      { key: 'C', text: '<mark>Elevated HEMATOCRIT (hemoconcentration) as plasma leaks out leaving RBCs thick</mark>.' },
      { key: 'D', text: '<mark>Metabolic acidosis (low HCO3- / high lactate) from tissue hypoperfusion</mark>.' },
      { key: 'E', text: 'Profuse 5,000 mL polyuria alongside severe hypokalemia K+ 2.4 during Hour 4.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the exact Emergent (0–48 hr) 4-pack: <mark>High K+, Low Na+, High Hct, Low HCO3-/Metabolic Acidosis</mark>! Profuse polyuria + low K+ arrives later around Hours 48–72+ during capillary remobilization!',
    distractorAudit: {
      A: 'Emergent Phase: Cell lysis K+ release.',
      B: 'Emergent Phase: Third-space Na+ loss.',
      C: 'Emergent Phase: Plasma leak concentrates Hct.',
      D: 'Emergent Phase: Hypovolemic lactic acidosis.',
      E: 'Later Phase Trap: Polyuria + low K+ hits during the Acute Diuretic phase (Days 2–5), NOT Hour 4!'
    },
    masteryRule: 'First 48 Hr Burn Labs = HIGH K+ + LOW Na+ + HIGH Hct + Acidosis! (Never Add K+ To Initial Emergent Burn Fluids!)'
  },
  {
    id: 'cc-sb-23',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>aseptic & wound-management measures prevent burn sepsis</mark>—the #1 cause of late mortality in major burn centers? <mark>Select all that apply.</mark>',
    cues: 'Burn Infection Prevention | <mark>Strict Protective Hand Hygiene + Sterile Gown/Mask/Gloves During Open Wound Care, Monitor Temperature & Change in Odor/Purulence, Early Excision & Grafting, Tetanus Prophylaxis (Tdap/TIG), Pre-Med IV Analgesics Before Debridement</mark>',
    options: [
      { key: 'A', text: '<mark>Use strict aseptic sterile gowns, caps, masks, and sterile gloves during open burn dressing changes and hydrotherapy</mark>.' },
      { key: 'B', text: '<mark>Pre-medicate with IV opioid analgesia ~20–30 minutes BEFORE daily burn cleansing/debridement</mark>.' },
      { key: 'C', text: '<mark>Verify Tetanus toxoid (Tdap) immunization status immediately upon burn admission</mark>.' },
      { key: 'D', text: '<mark>Avoid fresh cut flowers, potted soil plants, and raw unwashed produce inside acute burn unit rooms (Pseudomonas/Aspergillus hazard!)</mark>' },
      { key: 'E', text: 'Soak open 40% TBSA burns inside a shared community bathtub without disinfection.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Burn wound sepsis kills most ICU burn survivors past Week 1! Avoid <mark>Pseudomonas (fresh flower vase water/shared immersion tubs → modern burn centers use single-use shower carts over immersion tubs!)</mark>, verify <mark>tetanus status</mark>, wear full sterile barrier attire, and pre-medicate IV analgesia!',
    distractorAudit: {
      A: 'Standard Sterile Care: Protects raw exposed dermis.',
      B: 'Humane & Safe: Prevents pain shock during cleansing.',
      C: 'Standard Trauma Protocol: Anaerobic burns carry tetanus risk.',
      D: 'Pseudomonas/Fungal Guard: Zero fresh plants/flowers or unwashed produce.',
      E: 'Cross-Contamination Hazard: Shared immersion tubs spread lethal MDR Pseudomonas!'
    },
    masteryRule: 'Burn Sepsis Defense = Sterile Barriers + Single-Patient Showering (No Tub Immersion) + IV Analgesia Pre-Care + Tetanus Check + Zero Plants/Flowers!'
  },
  {
    id: 'cc-sb-24',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>clinical signs indicate COMPARTMENT SYNDROME</mark> from circumferential burns or crush trauma requiring emergency <mark>ESCHAROTOMY / FASCIOTOMY</mark>? <mark>Select all that apply.</mark>',
    cues: 'Burn/Trauma Compartment 6 P’s | <mark>Pain Out of Proportion (Escalating Deep Ache Unrelieved By Opioids + Pain on Passive Stretch!), Pressure Tense Woody Hard Limb, Paresthesia (Numbness/Tingling), Pallor, Paralysis, Pulselessness (LATE Sign!)</mark>',
    options: [
      { key: 'A', text: '<mark>Progressive deep throbbing pain escalating despite IV opioid doses and excruciating on passive toe/finger stretching (Earliest classic warning!)</mark>' },
      { key: 'B', text: '<mark>Tense, wooden-hard forearm/calf swelling and new tingling paresthesias in digits</mark>.' },
      { key: 'C', text: '<mark>Delayed capillary refill, cool pale extremity, and vanishing Doppler pulse (late severe threat!)</mark>' },
      { key: 'D', text: '<mark>For circumferential chest burn: rapidly rising mechanical ventilator peak airway pressures & dropping tidal volume</mark>.' },
      { key: 'E', text: 'Warm supple forearm with bounding 2+ radial pulse and smooth comfort.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>PULSELESSNESS IS A VERY LATE SIGN</mark>—muscle ischemia destroys nerves permanently before the radial/pedal pulse disappears! Catch <mark>unrelieved escalating pain on passive stretch + tense woodiness + tingling paresthesia</mark> FIRST and get STAT escharotomy/fasciotomy! (Never wrap ice or elevate way above heart in pure arterial compartment compression—keep limb neutral heart level!)',
    distractorAudit: {
      A: 'Earliest Alert: Unrelieved stretch pain out of proportion!',
      B: 'Classic Alert: Tense pressure + digital paresthesia.',
      C: 'Late Alert: Pallor + vanishing pulse.',
      D: 'Thoracic Alert: Tight 360° chest eschar suffocates ventilation!',
      E: 'Normal Reassuring: Intact perfusion.'
    },
    masteryRule: 'Compartment Syndrome = Pain Out of Proportion / Passive Stretch + Tense Pressure + Paresthesia FIRST (Pulselessness Is LATE!) → Escharotomy/Fasciotomy STAT!'
  },
  {
    id: 'cc-sb-25',
    domains: ['crit-sepsis-burns'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which physiological benchmarks prove <mark>effective fluid resuscitation during the first 24 hours of a major 45% TBSA burn</mark> using Lactated Ringer’s? <mark>Select all that apply.</mark>',
    cues: 'Burn Resuscitation Success | <mark>Adult Urine Output Consistently 30–50 mL/hr (0.5 mL/kg/hr; 75–100 mL/hr Electrical!), Normalizing Lactate & Base Deficit, Alert Clear Mentation, MAP ≥ 65–70 mmHg, Balanced Hematocrit Trend</mark>',
    options: [
      { key: 'A', text: '<mark>Hourly adult urine output steadily maintained at 30–50 mL/hr (0.5 mL/kg/hr; or 75–100 mL/hr with clear urine for electrical myoglobinuria)</mark>.' },
      { key: 'B', text: '<mark>Mean Arterial Pressure ≥ 65 mmHg with warm palpable pulses in unburned limbs</mark>.' },
      { key: 'C', text: '<mark>Improving serum lactate (< 2 mmol/L) and normalizing hemoconcentrated hematocrit</mark>.' },
      { key: 'D', text: '<mark>Clear alert orientation (when unintubated/unsedated) without hypoxic restlessness</mark>.' },
      { key: 'E', text: 'Anuria for 6 straight hours with lactate rising to 9.4 mmol/L.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: '<mark>Hourly Urine Output (30–50 mL/hr thermal; 75–100 mL/hr electrical; 1 mL/kg/hr peds < 30 kg)</mark> is the single best real-time bedside guide for titrating Parkland Lactated Ringer’s up or down every hour!',
    distractorAudit: {
      A: 'GOLD STANDARD Endpoint: Hourly UOP 30–50 mL/hr (0.5 mL/kg/hr).',
      B: 'Circulatory Success: MAP ≥ 65 mmHg.',
      C: 'Metabolic Success: Lactate & Hct normalizing.',
      D: 'Neurologic Success: Clear brain perfusion.',
      E: 'Shock Failure: Anuria + rising lactate require urgent fluid/airway/vasopressor rescue!'
    },
    masteryRule: 'Best Bedside Guide For Burn Fluids = Hourly Urine Output! Target: Adult Thermal = 30–50 mL/hr | Pediatric (< 30 kg) = 1 mL/kg/hr | Electrical = 75–100 mL/hr!'
  },

  // ==================== DOMAIN 53: leadership-predictor (38 Single + 12 SATA = 50 new; +4 existing = 54 total) ====================
  {
    id: 'lp-pr-01',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized client task on a busy medical-surgical floor is <mark>SAFE to delegate to an experienced Unlicensed Assistive Personnel (UAP / CNA)</mark>?',
    cues: 'Delegation UAP vs LPN vs RN | <mark>RN Only ("EAT" = Evaluate, Assess Initial/Unstable, Teach Initial, IV Push/Blood, Care Plan) | UAP = Routine Stable ADLs, Baths, Transfers, Stable Ambulation, Routine Vital Signs, I&O, Specimen Collection</mark>',
    options: [
      { key: 'A', text: 'Measure first vital signs and orthostatic tolerance on a newly admitted chest-pain patient returning 15 minutes post-PCI.' },
      { key: 'B', text: '<mark>Assist a stable day-3 right hip arthroplasty patient (cleared by PT) with morning sponge bath, walker ambulation to chair, and recording intake/output</mark>.' },
      { key: 'C', text: 'Reinforce wound-infection signs prior to hospital discharge.' },
      { key: 'D', text: 'Check lung sounds and titrate O2 flow rate for sudden SpO2 85%.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the universal delegation law (<mark>EAT = Evaluate, Assess, Teach belong to RN ONLY!</mark>): <mark>NEVER delegate newly unstable, fresh post-op/first-time ambulation, initial assessments, clinical interpretation, or blood/IV meds to UAPs</mark>! Stable chronic/day-3 routine hygiene, stable ambulation cleared by PT, routine vitals on stable patients, and measuring urine/intake go cleanly to a UAP!',
    distractorAudit: {
      A: 'Unstable Fresh Post-Op Trap: Fresh 15-min post-PCI vitals/bleed checks belong strictly to the RN!',
      B: 'Correct UAP Delegation: Stable cleared day-3 routine ADL/ambulation/I&O fits UAP scope cleanly.',
      C: 'Teaching Trap: Teaching/reinforcing discharge symptoms goes to LPN (reinforce) or RN (teach)—NEVER UAP!',
      D: 'Assessment & Titration Trap: Respiratory distress SpO2 85% requires RN evaluation immediately!'
    },
    masteryRule: 'RN Only = "EAT" (Evaluate, Assess Unstable/Initial, Teach Initial) + IV Push/Blood! UAP = Routine Stable ADLs, Stable Vitals, I&O, Simple Stable Mobility!'
  },
  {
    id: 'lp-pr-02',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which patient assignment is MOST appropriate for the charge nurse to assign to a <mark>Licensed Practical Nurse (LPN / LVN)</mark> rather than an RN or UAP?',
    cues: 'LPN / LVN Scope Assignment | <mark>LPN Owns Stable Predictable Patients: Routine PO/IM/SubQ Meds, Sterile Dressing Changes, Chronic Trach Suctioning, Ostomy Care, Fingerstick Glucose, Reinforcing Established RN Teaching!</mark>',
    options: [
      { key: 'A', text: 'A newly admitted DKA patient needing initial assessment, IV regular insulin drip titration, and complex acidosis teaching.' },
      { key: 'B', text: '<mark>A stable 66-year-old day-4 pneumonia/chronic tracheostomy patient needing scheduled oral antibiotics, sterile leg ulcer dressing change, and tracheal suctioning</mark>.' },
      { key: 'C', text: 'A post-MI patient starting a 1st unit packed RBC transfusion + IV nitroglycerin drip.' },
      { key: 'D', text: 'An acutely suicidal admission needing initial intake safety care plan.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know classic <mark>LPN/LVN safe assignments</mark>: <mark>Stable predictable chronic/subacute patients</mark> getting oral/IM/SubQ meds, <mark>sterile wound dressing changes, established gastrostomy/trach suctioning, Foley insertion on stable adults, and reinforcing pre-taught education</mark>! Keep unstable admissions, <mark>IV push/titrated drips/TPN/blood transfusions</mark>, initial assessments, and initial discharge teaching strictly with the <mark>RN</mark>!',
    distractorAudit: {
      A: 'RN Only: Unstable DKA initial assessment + IV insulin titration + initial teaching.',
      B: 'Correct LPN Assignment: Stable predictable chronic/subacute sterile dressings, oral meds, and established trach suctioning!',
      C: 'RN Only: Blood product monitoring & titrated vasoactive drips belong strictly to RN.',
      D: 'RN Only: Acute psych admission risk assessment & care-plan initiation belong to RN.'
    },
    masteryRule: 'LPN Best Assignment = Stable Predictable Patients (PO/IM/SQ Meds, Sterile Dressings, Established Trach Suction, Reinforce Teaching) — NEVER Unstable, Blood, IV Push, or Initial Teaching!'
  },
  {
    id: 'lp-pr-03',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Using <mark>START Mass Casualty Disaster Triage</mark>, assign color tags accurately to four blast victims: Victim 1 has <mark>open femur fracture, RR 22, radial pulse intact, obeys commands</mark>; Victim 2 has <mark>RR 36/min, absent radial pulse, cap refill 4 sec, moans inconsistently</mark>; Victim 3 has <mark>no spontaneous breathing even after head-tilt jaw-thrust airway opening</mark>; Victim 4 walks over talking calmly with <mark>forearm abrasion</mark>. Identify <mark>RED (Immediate)</mark> vs <mark>BLACK (Expectant)</mark>:',
    cues: 'START Disaster Triage ("30 – 2 – Can Do") | <mark>GREEN = Walking Wounded | Open Airway If Apneic → Still No Breath = BLACK (Dead/Expectant!) | RR > 30 OR Cap Refill > 2s / No Radial Pulse OR Won’t Obey Commands = RED (Immediate)! | All Passed Stable Fracture = YELLOW (Delayed)!</mark>',
    options: [
      { key: 'A', text: 'Victim 1 is RED; Victim 3 is RED (give 30 min continuous solo CPR during mass casualty).' },
      { key: 'B', text: '<mark>Victim 2 = RED (Immediate — RR > 30, absent radial pulse/poor perfusion, altered mental status!); Victim 3 = BLACK (Expectant/Deceased — apneic after one airway reposition!); Victim 1 = YELLOW (Delayed); Victim 4 = GREEN (Minor Walking)</mark>.' },
      { key: 'C', text: 'Victim 4 is RED because he is loud and demanding attention.' },
      { key: 'D', text: 'Victim 1 is GREEN and Victim 2 is YELLOW.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lock in <mark>START Mass Casualty Triage ("30 – 2 – Can Do")</mark>: (1) Can walk? → <mark>GREEN (Minor)</mark>. (2) Breathing? If NO → open airway ONCE; still NO → <mark>BLACK (Expectant/Deceased — NEVER burn scarce hands doing solo prolonged CPR in mass-casualty disaster!)</mark>; starts breathing → <mark>RED</mark>. (3) <mark>RR > 30</mark>? → <mark>RED</mark>. (4) <mark>Cap refill > 2 sec / No radial pulse</mark>? → <mark>RED</mark>. (5) Fails simple command ("Squeeze my fingers")? → <mark>RED</mark>. Passes all three (< 30, < 2s/pulse+, follows commands) = <mark>YELLOW (Delayed — e.g., stable femur/humerus fracture!)</mark>!',
    distractorAudit: {
      A: 'Mass-Casualty Trap: Victim 1 has stable perfusion/RR/cognition (Yellow); Victim 3 stays apneic post-airway (Black in MCI resource scarcity!).',
      B: 'Exact START Match: V2=Red, V3=Black, V1=Yellow, V4=Green!',
      C: 'Noise Bias Trap: Walking wounded talking calmly = GREEN regardless of complaining!',
      D: 'Swapped Tags: Unstable shock V2 must go RED!'
    },
    masteryRule: 'START Disaster Triage ("30 – 2 – Can Do"): Walks = GREEN | Apneic Post-Jaw-Thrust = BLACK | Fail Any (RR > 30, Cap Refill > 2s/No Radial, No Obey) = RED | Passes = YELLOW!'
  },
  {
    id: 'lp-pr-04',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Just 30 minutes before scheduled elective hernia repair, after receiving <mark>pre-op IV midazolam (Versed)</mark>, a patient tells the nurse, "<mark>Wait—nobody actually explained the mesh complications, and I’m not sure I want surgery today!</mark>" Meanwhile the surgical consent sits unsigned. What is the nurse’s EXACT legal duty regarding <mark>INFORMED CONSENT</mark>?',
    cues: 'Informed Consent Nurse vs Surgeon Law | <mark>Physician/Surgeon Explains Procedure, Risks, Benefits & Alternatives! Nurse ONLY Witnesses Voluntary Signature of Competent Alert UNSEDATED Adult — NEVER Let Midazolam-Sedated Patient Sign or Give Risks Yourself! Stop Transport & Call Surgeon STAT!</mark>',
    options: [
      { key: 'A', text: 'Explain surgical mesh complications yourself quickly and guide the drowsy patient’s hand to sign the form.' },
      { key: 'B', text: '<mark>HALT surgical transport immediately, notify the SURGEON/anesthesia to re-explain risks/alternatives and address doubts, and note consent CANNOT be newly signed while sedated under midazolam</mark>!' },
      { key: 'C', text: 'Tell him he has to proceed anyway because the operating room is already reserved.' },
      { key: 'D', text: 'Ask the family visitor in the lobby to sign for the adult without consulting the surgeon.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the nurse’s EXACT 3 informed-consent rules: (1) <mark>SURGEON/Provider performing procedure</mark> explains risks, benefits, alternatives—NOT the nurse! (2) Nurse witnesses <mark>voluntary, competent, un-sedated signature</mark> (having already received opioids/midazolam invalidates fresh consent!). (3) If the patient <mark>voices doubts or requests withdrawal at ANY moment</mark> → <mark>ADVOCATE immediately, halt transport, call surgeon STAT</mark>!',
    distractorAudit: {
      A: 'Double Legal Violation: Nurses cannot obtain initial risk disclosure AND sedated patients cannot sign valid consent!',
      B: 'Correct Legal Advocacy: Stop OR roll + call surgeon + cannot sign while midazolam-sedated.',
      C: 'Coercion/Battery Violation: Competent patients may withdraw consent at any point right up to anesthesia!',
      D: 'Invalid Surrogate: Family cannot override/sign for a competent adult.'
    },
    masteryRule: 'Informed Consent: Surgeon Explains | Nurse Witnesses Voluntary UNSEDATED Signature Only | Any Patient Doubt or Pre-Op Sedation = HALT Transport & Call Surgeon!'
  },
  {
    id: 'lp-pr-05',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse mistakenly administers <mark>metoprolol 50 mg to the wrong patient</mark> (same last name in Room 412B instead of 412A). After checking the wrong patient’s HR/BP immediately and notifying the attending provider + Nurse Manager cleanly, how MUST the <mark>INCIDENT REPORT (Variance Report)</mark> be handled in the patient’s chart?',
    cues: 'Incident Report Legal Rule | <mark>Document Objective Clinical Facts + Vital Signs + Provider Notice + Patient Response Inside EHR — NEVER Mention "Incident Report Filed" or Point Blame Inside the Medical Record! (Keep Incident Report Separate For Internal Risk Management!)</mark>',
    options: [
      { key: 'A', text: 'Write prominently in the EHR progress note: "Filed an incident report today because pharmacy gave wrong label."' },
      { key: 'B', text: '<mark>Record ONLY objective clinical facts in the EHR (medication/dose given, VS monitored, provider notified, patient response), complete the separate confidential risk-management Incident Report internally, and NEVER refer to the incident report inside the patient’s chart</mark>.' },
      { key: 'C', text: 'Hide the medication mistake completely because the patient’s blood pressure stayed 116/72.' },
      { key: 'D', text: 'Staple a photocopy of the Incident Report directly inside the paper discharge folder.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This legal documentation trap appears constantly! Incident/Occurrence reports belong strictly to <mark>confidential internal Quality/Risk Management</mark>—writing <mark>"Incident report filed"</mark> inside the legal EHR chart waives risk-management confidentiality and invites malpractice subpoena discovery! Document ONLY factual clinical care in the chart; file the incident report separately within 24 hr!',
    distractorAudit: {
      A: 'Legal Subpoena Trap: Mentioning "incident report" or blaming coworkers inside the medical chart breaches risk-management protocol!',
      B: 'Correct Legal Standard: Objective facts in EHR + separate internal incident report + zero cross-mention in chart.',
      C: 'Ethical Falsification Error: Every medication error requires honest provider notice, monitoring, and occurrence reporting—even with stable vitals!',
      D: 'Wrong Handling: Incident reports NEVER go into discharge/patient folders.'
    },
    masteryRule: 'Medication Error Protocol = 1. Assess Patient STAT → 2. Call Provider → 3. Document Objective Facts in EHR (NEVER Write "Incident Report Filed"!) → 4. File Separate Risk Report!'
  },
  {
    id: 'lp-pr-06',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which action constitutes a <mark>HIPAA PRIVACY BREACH</mark> requiring immediate compliance escalation rather than permissible routine healthcare communication?',
    cues: 'HIPAA Confidentiality Violations | <mark>Looking Up Celebrities/Coworkers/Family Out of Curiosity Without Direct Care Need, Posting Any De-Identified Photo With Room/Date Clues on Social Media, Loud Elevator Case Gossip, Leaving Unattended Chart Open!</mark>',
    options: [
      { key: 'A', text: 'Discussing a hospitalized patient’s wound status quietly behind closed doors with the physical therapist directly assigned to his care.' },
      { key: 'B', text: '<mark>Opening the electronic health record of a hospitalized nurse colleague or estranged cousin out of friendly concern when you are NOT assigned to their clinical care</mark>.' },
      { key: 'C', text: 'Reporting a child’s suspicious cigarette burn pattern confidentially to Child Protective Services.' },
      { key: 'D', text: 'Sharing blood glucose trends cleanly during bedside shift handoff with the oncoming nurse.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember HIPAA’s iron law: <mark>"Need to Know" for active direct treatment, payment, operations, or mandatory public-health/abuse law only</mark>! Accessing your <mark>own family member’s, coworker’s, neighbor’s, or celebrity’s chart</mark>—even with zero malicious intent—is an automatic audit-logged fireable HIPAA federal breach!',
    distractorAudit: {
      A: 'Permitted Direct Care: Assigned interprofessional care team communication is allowed.',
      B: 'Correct HIPAA Violation: Snooping in any chart without direct assigned care need triggers immediate termination/fines!',
      C: 'Mandatory Legal Exception: Suspected child/elder abuse & communicable diseases override HIPAA cleanly.',
      D: 'Permitted Shift Handoff: Essential continuity of care.'
    },
    masteryRule: 'HIPAA Rule = "Need-to-Know Direct Care Only"! Zero Chart Snooping (Even Friends/Family/Self!), Zero Social Media Clues, Zero Elevator/Cafeteria Gossip!'
  },
  {
    id: 'lp-pr-07',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Match each foundational <mark>NURSING ETHICAL PRINCIPLE</mark> cleanly to its clinical bedside conflict: <mark>A competent Jehovah’s Witness adult with hemoglobin 6.2 g/dL calmly refuses life-saving packed RBCs while accepting non-blood volume expanders/EPO</mark>. Honoring his informed refusal upholds which ethical principle?',
    cues: 'Bioethics Core 6 | <mark>AUTONOMY (Self-Determination Even If MD/RN Disagrees!) | Beneficence (Do Good) | Nonmaleficence (Do No Harm) | Justice (Fair Resource Allocation) | Fidelity (Keep Promises) | Veracity (Tell Honest Truth)</mark>',
    options: [
      { key: 'A', text: '<mark>AUTONOMY — respecting a competent informed adult’s self-determination to accept or decline specific medical interventions (while offering bloodless volume/iron/EPO alternatives cleanly)</mark>.' },
      { key: 'B', text: 'Paternalism (secretly infusing RBCs while asleep to "save him").' },
      { key: 'C', text: 'Justice breach.' },
      { key: 'D', text: 'Violation of veracity.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know all 6 ethical terms cold: <mark>Autonomy</mark> = competent patient’s self-rule ("My body, my informed choice—even refusing blood or chemo!"); <mark>Beneficence</mark> = acting for patient good; <mark>Nonmaleficence</mark> = "First do NO harm" (holding unsafe double meds!); <mark>Justice</mark> = fair triage/care equity; <mark>Fidelity</mark> = honoring commitments; <mark>Veracity</mark> = honesty (never lying about fatal prognosis!). Note: while <mark>competent ADULTS can refuse blood</mark>, courts typically intervene via <mark>parens patriae</mark> if parents refuse life-saving blood for a <mark>MINOR child</mark>!',
    distractorAudit: {
      A: 'Exact Match: Competent adult’s religious blood refusal = Autonomy!',
      B: 'Illegal Battery: Forced/secret transfusion of a competent refuser is battery!',
      C: 'Wrong Term: Justice covers fairness across populations/triage.',
      D: 'Wrong Term: Veracity means truthfulness.'
    },
    masteryRule: 'Ethics: Autonomy = Patient Choice | Beneficence = Do Good | Nonmaleficence = Zero Harm | Justice = Fair | Fidelity = Keep Word | Veracity = Truth!'
  },
  {
    id: 'lp-pr-08',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Following a serious <mark>"wrong-side nerve block" SENTINEL EVENT</mark> in same-day surgery where a nurse bypassed pre-op verification because the surgeon felt rushed, which <mark>Quality Improvement (QI) framework</mark> investigates underlying system failures (<mark>non-punitive Just Culture</mark>) rather than firing staff first?',
    cues: 'Quality Improvement (RCA + PDSA + Just Culture) | <mark>ROOT CAUSE ANALYSIS (RCA — Retrospective Investigation After a Sentinel Event Asking "Why/System Fix"!) vs FMEA (Proactive Before Failure!) + PDSA (Plan-Do-Study-Act) + Universal Protocol Time-Out!</mark>',
    options: [
      { key: 'A', text: '<mark>ROOT CAUSE ANALYSIS (RCA) guided by JUST CULTURE — identifies broken workflow barriers retroactively (e.g., enforcing Universal Protocol site-marking + active surgical Time-Out!) rather than blaming/firing individuals for system design gaps</mark>.' },
      { key: 'B', text: 'Immediate silent termination of the circulating nurse without examining surgical Time-Out workflow.' },
      { key: 'C', text: 'Allow surgeons to skip Time-Out checklists whenever operating schedules run 20 minutes late.' },
      { key: 'D', text: 'Hide sentinel events from accreditation boards permanently.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the QI Trio cleanly: (1) <mark>RCA (Root Cause Analysis)</mark> = <mark>AFTER</mark> an adverse sentinel event ("What system holes lined up Swiss-Cheese style?"); (2) <mark>FMEA (Failure Mode & Effects Analysis)</mark> = <mark>PROACTIVE BEFORE</mark> launching a new pump/process ("Where COULD it fail?"); (3) <mark>PDSA (Plan-Do-Study-Act)</mark> = rapid iterative cycle testing a small fix! Always enforce Joint Commission <mark>Universal Protocol: 1. Pre-procedure verify, 2. Surgeon marks site WITH patient awake, 3. Hard-stop Team TIME-OUT right before incision</mark>!',
    distractorAudit: {
      A: 'Correct QI Standard: Retroactive RCA + Just Culture + Universal Protocol hard-stop Time-Out.',
      B: 'Punitive Shame Culture: Firing human error hides broken workflow so next nurse repeats the wrong-side block!',
      C: 'Sentinel Trigger: Never skip hard-stop Time-Out for schedule pressure!',
      D: 'Cover-Up Violation: Sentinel transparency drives safety.'
    },
    masteryRule: 'QI Terms: RCA = Look Back AFTER Event | FMEA = Predict BEFORE New Process | PDSA = Plan-Do-Study-Act! Wrong-Site Fix = Universal Protocol Hard-Stop TIME-OUT!'
  },
  {
    id: 'lp-pr-09',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>SBAR phone escalation script</mark> demonstrates high-reliability critical communication when calling an on-call hospitalist at 0200 AM for sudden <mark>post-op pulmonary embolism signs</mark>?',
    cues: 'SBAR Closed-Loop Handoff | <mark>S = Situation (Who + Urgent Problem Now!) | B = Background (Relevant Surgery/Med History!) | A = Assessment (Exact Current Vitals/Labs/Exam!) | R = Recommendation (Specific Action Requested Right Now!)</mark>',
    options: [
      { key: 'A', text: '"Hi Doctor, Bed 12 looks kinda sick and weird tonight, maybe come check whenever morning rounds start?"' },
      { key: 'B', text: '<mark>"Situation: This is RN Alex calling about Mr. Jones in 412 with sudden chest pain and SpO2 84%. Background: He is 2 days post-op left knee replacement. Assessment: RR 30, HR 128, BP 92/58, lungs clear, I placed him on 10 L nonrebreather. Recommendation: I need you at bedside STAT for CTA chest/anticoagulation orders."</mark>' },
      { key: 'C', text: 'Read his entire 14-page admission social history before mentioning SpO2 84%.' },
      { key: 'D', text: 'Ask the UAP to call the doctor while you check other patients.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Effective night-shift escalation leads cleanly with <mark>URGENCY + EXACT NUMBERS</mark> (Situation → focused Background → objective Assessment → direct clear Recommendation) and finishes with <mark>read-back verification</mark> of any telephone orders!',
    distractorAudit: {
      A: 'Vague Non-Urgent Delay: Fails to state vitals, context, or needed action.',
      B: 'Text-Book SBAR: Crisp Situation, Background, objective Assessment, and urgent Recommendation!',
      C: 'Buried Lead Hazard: Burying acute hypoxia under 14 pages wastes critical minutes.',
      D: 'Scope Violation: Clinical SBAR MD escalation belongs strictly to licensed nurses (RN/LPN per policy), NEVER UAP!'
    },
    masteryRule: 'SBAR = Situation (Problem STAT!) → Focused Background → Objective Vitals/Assessment → Direct Recommendation (+ Read Back All Verbal/Phone Orders!)'
  },
  {
    id: 'lp-pr-10',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An alert, mentally competent 58-year-old post-MI patient insists angrily on signing out <mark>Against Medical Advice (AMA)</mark> right before morning stress-echo testing. Which nursing step protects patient autonomy AND hospital legal accountability cleanly?',
    cues: 'AMA Discharge Protocol | <mark>Notify Provider to Explain Specific Risks (Re-Infarction/Death!), Maintain Nonjudgmental Support, Ask to Sign AMA Form (If Refuses Signature, Witness & Document Facts Verbatim!), Provide Appropriate Safe Meds/Discharge Instructions Anyway (Never Withhold Belongings/Clothes!)</mark>',
    options: [
      { key: 'A', text: 'Lock the bedroom door, take away his street shoes/wallet, and threaten to call police unless he stays.' },
      { key: 'B', text: '<mark>Summon the provider to explain exact medical risks of leaving early calmly, document objective discussion verbatim, ask him to sign the AMA form (document if he declines!), remove IV catheters cleanly, and still offer safe outpatient prescriptions/follow-up instructions without shaming</mark>.' },
      { key: 'C', text: 'Leave the patient’s central IV catheter inside his arm as he walks out to punish him.' },
      { key: 'D', text: 'Refuse to explain any warning signs to call 911 because he chose AMA.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know AMA legal facts cold: (1) Holding a competent adult’s clothes/keys/body against their will = <mark>FALSE IMPRISONMENT</mark>! (2) Removing IV lines before exit + educating calmly on exact 911 danger signs + provider risk explanation + charting verbatim objective quotes fulfills ethical/legal standards even if the client refuses to sign the paper AMA form (<mark>note refusal with witness in chart—never force a pen!</mark>)!',
    distractorAudit: {
      A: 'False Imprisonment Error: Confiscating shoes/locking competent non-psych adults inside violates federal law!',
      B: 'Correct Ethical/Legal AMA Protocol: MD risk talk + remove IVs + voluntary signature (witness refusal if declined) + supportive discharge teaching.',
      C: 'Negligence Hazard: Discharging with open IV access invites fatal hemorrhage/infection!',
      D: 'Abandonment Risk: Always offer supportive safety instructions & open door to return!'
    },
    masteryRule: 'AMA Competent Adult = Never Hold Clothes/Lock Doors (False Imprisonment!) → Call MD For Risk Talk + Pull IVs + Witness AMA Form (or Refusal) + Give Safe Return Info!'
  },
  {
    id: 'lp-pr-11',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized patient assignment MUST the nurse prioritize <mark>FIRST</mark> during 0700 shift report using the <mark>Unstable vs Stable / Acute vs Chronic / ABC</mark> clinical judgment framework?',
    cues: 'Shift Report Bedside Priority | <mark>Unstable Acute Airway/Hemodynamic Change (2 Hr Post-Thyroidectomy Tight Neck Dressing + Stridor) Outranks Stable Chronic Pain/Discharge Teaching/Delayed Routine Meds!</mark>',
    options: [
      { key: 'A', text: 'A day-5 COPD patient with chronic SpO2 90% on 2 L NC asking for coffee.' },
      { key: 'B', text: '<mark>A 3-hour post-total thyroidectomy patient complaining of tight pressure around her neck dressing, difficulty swallowing, and faint inspiratory squeak</mark>.' },
      { key: 'C', text: 'A day-3 post-appendectomy patient requesting scheduled morning stool softener.' },
      { key: 'D', text: 'A diabetic outpatient waiting for blood glucose discharge teaching at 1000.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember priority rules cleanly: (1) <mark>Airway & Breathing threat NOW</mark> beats stable chronic hypoxia (SpO2 90% in chronic COPD = baseline normal!); (2) <mark>Post-thyroidectomy tight neck + swallow difficulty + faint squeak (early stridor!)</mark> = arterial hematoma compressing trachea → minutes from total airway loss!',
    distractorAudit: {
      A: 'Chronic Expected Baseline: COPD SpO2 90% on 2 L is stable goal.',
      B: 'Correct #1 Emergency: Post-thyroidectomy neck hematoma airway compression!',
      C: 'Routine Comfort Med: Low acuity.',
      D: 'Scheduled Education: Can wait until airway emergencies are rescued.'
    },
    masteryRule: 'Triage Pyramid = 1. Immediate Unstable ABC Threat (Post-Op Stridor/Bleed/Shock) → 2. Acute Potential Instability → 3. Stable Chronic / Routine / Discharge Teaching!'
  },
  {
    id: 'lp-pr-12',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before starting a unit of <mark>packed Red Blood Cells (PRBCs)</mark>, what <mark>exact 5-part bedside verification & tubing protocol</mark> prevents fatal ABO hemolytic transfusion reactions?',
    cues: 'Blood Transfusion Protocol | <mark>Two-Licensed-Person Bedside Check (Patient Name + DOB + MRN + Blood Bank ID + ABO/Rh + Expiration!), 0.9% NS ONLY Prime (Never D5W/LR!), Start Slowly First 15 Min Staying Bedside, Finish Within ≤ 4 Hours!</mark>',
    options: [
      { key: 'A', text: 'Prime blood Y-tubing with Lactated Ringer’s, infuse fast in 20 minutes, and compare names at the nurses’ desk alone.' },
      { key: 'B', text: '<mark>Verify baseline VS, inspect bag & perform TWO-RN bedside verification (2 patient identifiers + ABO/Rh + unit ID + expiry), prime Y-tubing strictly with 0.9% Normal Saline ONLY, infuse SLOWLY (2 mL/min) staying bedside first 15 minutes, and finish unit ≤ 4 hours</mark>.' },
      { key: 'C', text: 'Pre-hang IV furosemide directly into the blood tubing port.' },
      { key: 'D', text: 'Hang blood left unrefrigerated in the hallway for 6 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL 5 transfusion absolutes cold! (1) <mark>0.9% NS ONLY</mark> (D5W lyses RBCs; LR calcium clots blood in tubing!); (2) <mark>Zero meds pushed into blood line</mark>; (3) <mark>2-person check AT BEDSIDE</mark>; (4) <mark>Stay bedside first 15 minutes slow drip</mark> (ABO incompatibility kills fast within first 15–50 mL!); (5) <mark>Max hang time 4 hours</mark> (bacterial sepsis!). If fever/chills/flank pain/hypotension/dark urine start → <mark>STOP BLOOD STAT + Disconnect & Keep Vein Open With Fresh 0.9% NS Tubing + Save Bag/Tubing For Blood Bank + Call MD!</mark>',
    distractorAudit: {
      A: 'Multiple Fatal Errors: LR clots RBCs via calcium; fast initial rate worsens massive hemolytic shock; desk check swaps patients!',
      B: 'Correct Safe Protocol: 2-person bedside match + 0.9% NS + slow 15-min bedside watch + ≤ 4 hr.',
      C: 'Contamination/Clumping Error: NEVER infuse medications with blood!',
      D: 'Bacterial Sepsis Trap: Unrefrigerated blood > 30 min pre-hang / > 4 hr hang grows fatal bacteria!'
    },
    masteryRule: 'Blood Transfusion = 0.9% NS Only (No LR/D5W/Meds!) + 2-RN Bedside ID Check + Slow First 15 Min Bedside + ≤ 4 Hr Hang! Reaction → STOP + Fresh NS Line + Save Bag!'
  },
  {
    id: 'lp-pr-13',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Ten minutes into a PRBC transfusion, the patient develops <mark>sudden severe low-back flank pain, rigors/chills, fever 102.4°F, BP dropping to 82/46, and dark red urine</mark>. Identify this <mark>ACUTE HEMOLYTIC TRANSFUSION REACTION</mark> vs <mark>TACO</mark> vs <mark>TRALI</mark>:',
    cues: 'Transfusion Reaction Differentiation | <mark>ABO Acute Hemolytic = Fever + Chills + LOW BACK/FLANK PAIN + Hypotension + Red Hemoglobinuria (< 15 Min → STOP STAT!) | TACO (Overload) = High BP + JVD + Crackles (Lasix + Upright!) | TRALI (Lung Injury) = Acute ARDS Hypoxia < 6 Hr + Normal/Low BP!</mark>',
    options: [
      { key: 'A', text: '<mark>ACUTE HEMOLYTIC (ABO mismatch) reaction — STOP transfusion IMMEDIATELY, disconnect blood tubing right at hub (do NOT flush existing blood inside line into patient!), hang fresh 0.9% NS line, monitor vitals/UOP, send bag/tubing/labs (Coombs/type/urine) back to blood bank STAT!</mark>' },
      { key: 'B', text: 'Mild allergic itching — give oral diphenhydramine and resume the same unit faster.' },
      { key: 'C', text: 'Transfusion-Associated Circulatory Overload (TACO) requiring IV furosemide 80 mg.' },
      { key: 'D', text: 'Expected minor cold bag shiver — stack three warm blankets and keep infusing.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the crucial line-flush trap on nursing exams: when stopping an acute reaction, <mark>DO NOT flush the saline already sitting inside the blood Y-tubing</mark>—that shoves an extra 15–25 mL of mismatched blood straight into the vein! <mark>Disconnect old Y-set cleanly at catheter hub and attach brand-new primed 0.9% NS tubing</mark>!',
    distractorAudit: {
      A: 'Correct Emergency Rescue: Low back pain + fever + low BP + dark urine = ABO Hemolytic → STOP + new 0.9% NS tubing + send bag/blood/urine STAT!',
      B: 'Fatal Resume Trap: Only mild hives (urticaria alone without airway/fever/BP drop) can sometimes pause/give Benadryl/resume—NEVER hemolytic shock!',
      C: 'Wrong Hemodynamics: TACO has HIGH BP + JVD + crackles without flank pain/red hemoglobinuria.',
      D: 'Fatal Dismissal: Never ignore fever/chills/flank pain during transfusion!'
    },
    masteryRule: 'Flank Pain + Fever + Chills + Low BP During Blood = ABO Hemolytic Reaction → STOP STAT, New 0.9% NS Line (Never Flush Old Blood Tubing!), Send Bag & Labs!'
  },
  {
    id: 'lp-pr-14',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>float-nurse room assignment strategy</mark> ensures safe scope matching when an experienced <mark>Mother-Baby Postpartum RN</mark> floats for one shift to an Adult Medical-Surgical Telemetry floor?',
    cues: 'Float Nurse Safe Assignment | <mark>Assign Float RN Patients With Familiar Transferrable Needs (Stable Post-Op Abdominal Wound Care, Routine Oral Meds, Simple Discharge Prep) — NEVER Assign Unfamiliar High-Tech ICU Titrated Pressors, Chemo, or Complex Dysrhythmia Care!</mark>',
    options: [
      { key: 'A', text: 'Assign her the two most unstable cardiogenic-shock patients on IABP, CRRT, and titrated norepinephrine.' },
      { key: 'B', text: '<mark>Assign stable post-operative abdominal surgery patients needing routine pain/wound care, Foley/ambulation monitoring, and clean telemetry basics paired with an experienced unit resource buddy</mark>.' },
      { key: 'C', text: 'Give her a double 10-patient load because postpartum RNs work quickly.' },
      { key: 'D', text: 'Tell her to perform complex cardiac defibrillation protocols without orientation or backup.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Safe floating assigns <mark>lower-acuity patients whose clinical needs overlap closely with the nurse’s core competence</mark> (post-op surgical incisions, routine med pass, DVT/VTE prevention, wound care—Mother-Baby RNs care for C-section surgical patients daily!) while reserving complex telemetry/pressors/chemotherapy for core floor RNs!',
    distractorAudit: {
      A: 'Malpractice Trap: IABP/CRRT/shock pressors require dedicated ICU competency.',
      B: 'Correct Safe Assignment: Transfers post-op abdominal surgical skills smoothly with clear resource buddy.',
      C: 'Burnout/Error Hazard: Overloading a float nurse compromises safety.',
      D: 'Unsafe Practice: Never leave float nurses unsupported on unfamiliar high-risk procedures.'
    },
    masteryRule: 'Float Nurse Assignment Rule = Match Familiar Overlapping Skills (e.g., Post-Op Surgical Care for OB/Postpartum RN) + Stable Acuity + Unit Buddy!'
  },
  {
    id: 'lp-pr-15',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>conflict-resolution approach</mark> solves chronic scheduling friction between day-shift and night-shift RNs constructively instead of fueling resentment?',
    cues: 'Leadership Conflict Resolution | <mark>COLLABORATING (Win-Win Mutual Goal Solving — Takes Time Yet Builds Permanent Respect!); Avoid Competing (Win-Lose) or Avoiding Chronic Safety Friction!</mark>',
    options: [
      { key: 'A', text: 'Avoiding all meetings indefinitely hoping both shifts get tired of complaining.' },
      { key: 'B', text: '<mark>Collaborating — bring representatives from both shifts together around shared patient safety data to build a win-win handoff & restock checklist both teams co-own</mark>.' },
      { key: 'C', text: 'Competing aggressively by publicly shaming the night nurses in a unit-wide email.' },
      { key: 'D', text: 'Giving everything exclusively to day shift every month.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the 5 conflict styles cleanly: <mark>Collaborating (Win-Win)</mark> = best for lasting team solutions; <mark>Compromising (Lose-Lose / Both Give A Little)</mark> = quick middle fix when equal power & tight deadline; <mark>Competing (Win-Lose)</mark> = ONLY right during emergencies ("Stop! Push Epi now!"); <mark>Accommodating / Smoothing</mark> = yield gently on trivial issues; <mark>Avoiding</mark> = cools explosive tempers briefly only!',
    distractorAudit: {
      A: 'Unresolved Breakdown: Avoidance lets chronic shift conflict fester into missed care.',
      B: 'Correct Leadership Style: Collaboration creates lasting mutual buy-in and patient safety.',
      C: 'Toxic Competing: Shaming escalates inter-shift hostility.',
      D: 'Resentment Driver: One-sided accommodation breeds high turnover.'
    },
    masteryRule: 'Conflict Styles: Everyday Unit Goal = Collaborating (Win-Win) | True Code Emergency = Competing (Directive Control) | Equal Urgent Deadline = Compromising!'
  },
  {
    id: 'lp-pr-16',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>isolation precaution & Personal Protective Equipment (PPE) sequence</mark> prevents self-contamination when leaving an <mark>AIRBORNE ISOLATION (Tuberculosis / Measles / Disseminated Varicella)</mark> negative-pressure room?',
    cues: 'Transmission Isolation & PPE Sequence | <mark>AIRBORNE (MTV = Measles, TB, Varicella/Shingles Disseminated) = N95 + Negative-Pressure AIIR Door Shut! DOFFING Order Inside/Outside Door = 1. Gloves → 2. Goggles/Shield → 3. Gown → 4. N95 LAST OUTSIDE Closed Door + Hand Hygiene!</mark>',
    options: [
      { key: 'A', text: 'Pull off the N95 respirator FIRST beside the coughing patient’s bed, then remove gloves outside.' },
      { key: 'B', text: '<mark>Doff in clean-to-dirty safety order: 1. Gloves (dirtiest!) → 2. Goggles/Face Shield → 3. Gown (inside-out) → exit room & shut negative-pressure door → 4. Remove N95 respirator by straps OUTSIDE room + immediate hand hygiene!</mark>' },
      { key: 'C', text: 'Wear a loose surgical ear-loop mask with room door propped wide open for airflow.' },
      { key: 'D', text: 'Put patient on Contact precautions only with alcohol gel instead of soap-water for C. diff.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know CDC Isolation & Doffing Rules Cold! (1) <mark>DONNING (Put ON) = Gown → Mask/N95 → Goggles → Gloves</mark>; (2) <mark>DOFFING (Take OFF)</mark> = <mark>Gloves FIRST (heaviest contamination!) → Goggles → Gown → Hand Hygiene → N95 LAST OUTSIDE closed Airborne room</mark>! (3) <mark>Airborne = "My Chicken Hez TB" (Measles, Chickenpox/Varicella, Disseminated Herpes Zoster, TB → N95 + Negative Pressure Door Shut!)</mark>; <mark>Droplet = Pertussis, Influenza, Meningococcal Meningitis, Mumps, Rubella, RSV (Surgical Mask ≤ 3–6 ft!)</mark>; <mark>Contact + SOAP & WATER (Not Alcohol Gel!)</mark> = <mark>Clostridioides difficile (C. diff) spores & Norovirus!</mark>',
    distractorAudit: {
      A: 'Inhalation Hazard: Pulling N95 off inside an airborne TB room exposes lungs directly!',
      B: 'Correct CDC Protocol: Gloves → Goggles → Gown → Exit & close door → N95 straps last + Hand hygiene!',
      C: 'Transmission Breach: TB/Measles/Varicella pass freely around loose surgical masks & open doors.',
      D: 'Spore Survival Trap: Alcohol hand sanitizer does NOT kill C. diff spores—wash hands vigorously with SOAP & RUNNING WATER!'
    },
    masteryRule: 'DOFFING = Gloves → Goggles → Gown → Close Door → N95 Last! C. diff = Gown/Gloves + SOAP & WATER! Airborne ("MTV") = N95 + Negative Pressure!'
  },
  {
    id: 'lp-pr-17',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>high-alert pharmacy/bedside safety check</mark> stops fatal <mark>"look-alike / sound-alike" & "wrong-route" medication deaths</mark> (ISMP / Joint Commission National Patient Safety Goals)?',
    cues: 'Medication Error Prevention | <mark>Two Patient Identifiers Every Med Pass, Barcode Scanning Without Workarounds, Zero Trailing Zeros (Write 5 mg NOT 5.0 mg!), Include Leading Zero (0.5 mg NOT .5 mg!), Independent 2-RN Double Check For Insulin/Heparin/Chemo/PCA, Dedicated Non-Luer Enteral (ENFit) Tubing!</mark>',
    options: [
      { key: 'A', text: 'Chart "Morphine .5 mg IV q4h PRN" and override barcode scanner warnings if hurried.' },
      { key: 'B', text: '<mark>Require TWO patient identifiers + bedside barcode scan, write leading zero (0.5 mg) and NEVER trailing zero (5 mg, NOT 5.0 mg!), perform independent 2-RN double checks on high-alert IV insulin/heparin/chemo, and connect tube feeds ONLY via dedicated ENFit enteral lines</mark>.' },
      { key: 'C', text: 'Bypass smart-pump drug-library guardrails whenever the pump beeps slowly.' },
      { key: 'D', text: 'Pre-pour morning medications for 6 patients together into unmarked paper cups.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic ISMP Safety Rules! Why ban trailing zeros (<mark>5.0 mg</mark>)? If the decimal dot disappears on fax/scan, <mark>5.0 reads as 50 mg (10× fatal overdose!)</mark> Why mandate leading zeros (<mark>0.5 mg</mark>)? Writing <mark>.5 mg</mark> looks like <mark>5 mg</mark>! Never bypass barcode scanners or smart-pump dose limits, and always trace tubing lines back from patient port to pump source!',
    distractorAudit: {
      A: 'Multiple Fatal Error Triggers: Missing leading zero (.5 looks like 5!) + overriding barcode warnings!',
      B: 'Correct ISMP Bundle: 2 identifiers + barcode + 0.5 / no 5.0 + 2-RN high-alert double check + trace lines.',
      C: 'Fatal Dose Bypass: Overriding smart pumps eliminates overdose guardrails.',
      D: 'Room Swap Error: Pre-pouring 6 unlabeled cups guarantees wrong-patient errors!'
    },
    masteryRule: 'ISMP Med Safety = Leading Zero (0.5 mg) + ZERO Trailing Zero (5 mg, Not 5.0!) + 2 IDs + Never Bypass Barcode/Smart-Pump + Trace Every Line!'
  },
  {
    id: 'lp-pr-18',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>integrated predictor prioritization scenario</mark> tests maternal-newborn, pediatric, med-surg, and psych acuity ALL together? Among four stable-looking calls, whom must the float-charge RN evaluate <mark>FIRST</mark>?',
    cues: 'Cross-Specialty National Predictor Triage | <mark>Active Postpartum Fundal/Bleed Risk or Infant Drooling Stridor or Chest Pain/Sepsis Beats Routine Stable Discharge/Teaching/Expected Findings!</mark>',
    options: [
      { key: 'A', text: 'A 10-hour-old term newborn sleeping peacefully with mild bluish hands and feet (acrocyanosis) and pink trunk.' },
      { key: 'B', text: '<mark>A 2-hour postpartum client complaining of dizziness and heavy continuous perineal pressure despite a firm contracted midline uterus (occult vaginal/cervical laceration or vulvar hematoma!)</mark>' },
      { key: 'C', text: 'A type 2 diabetic patient with pre-lunch glucose 146 mg/dL waiting for meal tray.' },
      { key: 'D', text: 'A hospitalized depressed client day 5 politely asking what time art therapy starts.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic high-level predictor trap! When the fundus is <mark>FIRM and MIDLINE</mark> yet the patient keeps <mark>bleeding briskly or feels intense rectal/perineal pressure with tachycardia/dizziness</mark>, think <mark>UNREPAIRED VAGINAL/CERVICAL LACERATION OR HIDDEN VULVAR/PELVIC HEMATOMA</mark> trapping hundreds of mL quietly until hemorrhagic shock hits! Assess perineum/vitals/call OB STAT!',
    distractorAudit: {
      A: 'Normal Newborn Finding: Peripheral acrocyanosis < 24 hr is benign.',
      B: 'Correct #1 Emergency: Firm fundus + continuous bleed/severe rectal pressure + dizziness = hidden laceration or hematoma hemorrhage!',
      C: 'Stable Finding: Glucose 146 is routine pre-meal range.',
      D: 'Positive Psych Engagement: Routine query.'
    },
    masteryRule: 'Postpartum Predictor Trap: FIRM Fundus + Steady Trickling Red Blood or Severe Perineal/Rectal Pressure = Hidden LACERATION or HEMATOMA!'
  },
  {
    id: 'lp-pr-19',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>integrated pharmacology safety check</mark> prevents a fatal drug interaction across medical-surgical, cardiac, and psychiatric care?',
    cues: 'High-Yield Predictor Pharm Checks | <mark>Hold Lisinopril For Lip/Tongue Swelling (Angioedema!) | Hold Metformin Pre-CT Contrast | Hold Digoxin If HR < 60 or K+ 2.8 | Hold Warfarin INR 6.2 + Bleeding (Vit K + PCC!)</mark>',
    options: [
      { key: 'A', text: 'Give morning lisinopril 20 mg despite new swollen lower lip and hoarse voice ("mild normal ACE cough").' },
      { key: 'B', text: '<mark>HOLD lisinopril permanently, assess airway/SpO2 STAT, and notify provider immediately when a patient reports new lip, tongue, or facial swelling (ACE-inhibitor ANGIOEDEMA emergency — unlike benign dry cough!)</mark>.' },
      { key: 'C', text: 'Give carvedilol 25 mg immediately to a severe acute asthma patient experiencing active wheezing SpO2 86%.' },
      { key: 'D', text: 'Administer IV furosemide 80 mg right before administering morning IV gentamicin peak.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Distinguish harmless annoying dry <mark>ACE-inhibitor bradykinin cough</mark> (switch to ARB like losartan outpatient) from lethal <mark>ANGIOEDEMA (lip, tongue, throat swelling → asphyxiation emergency — stop ACEI permanently & protect airway!)</mark>. Remember also: <mark>Carvedilol (non-selective beta-blocker) worsens acute asthma bronchospasm</mark>; <mark>Loop diuretics + Aminoglycosides (furosemide + gentamicin/vancomycin)</mark> multiply permanent ototoxicity deafness!',
    distractorAudit: {
      A: 'Fatal Airway Asphyxiation Trap: Lip/tongue swelling is ANGIOEDEMA (never benign ACE cough)!',
      B: 'Correct Airway Rescue: Permanent ACEI hold + immediate airway/provider escalation.',
      C: 'Bronchospasm Error: Non-selective beta-blockade triggers severe asthma bronchoconstriction.',
      D: 'Ototoxicity Synergy: Loop diuretics + aminoglycosides destroy inner ear hair cells permanently.'
    },
    masteryRule: 'ACEI Dry Cough = Switch to ARB | ACEI Swollen Lips/Tongue/Hoarse = ANGIOEDEMA Airway Emergency! (Loop + Gentamicin = Ototoxicity Deafness!)'
  },
  {
    id: 'lp-pr-20',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older client recovering from total hip replacement day 2 develops sudden <mark>pleuritic chest pain, shortness of breath, and petechial rash across the neck/axillae/conjunctivae plus acute confusion</mark> after long-bone femur manipulation. Identify this <mark>FAT EMBOLISM SYNDROME (FES)</mark> emergency!',
    cues: 'Fat Embolism Syndrome vs DVT/PE | <mark>Long-Bone/Pelvis Fracture (12–72 Hr) → Triad = HYPOXEMIA/ARDS + NEUROLOGIC CONFUSION + PETECHIAL RASH Over Chest/Neck/Axillae/Eyes! → High-Flow O2/Airway Support + Gentle Immobilization (DO NOT Use Routine Heparin!)</mark>',
    options: [
      { key: 'A', text: '<mark>FAT EMBOLISM SYNDROME (FES) — hypoxia + altered mental status + classic upper-chest/neck/axillary petechiae within 24–72 hr of long-bone/hip trauma; maintain immobilization, give high-flow O2/intubation prep, and summon ICU team STAT</mark>!' },
      { key: 'B', text: 'Routine post-op morphine allergy cured by ibuprofen alone.' },
      { key: 'C', text: 'Normal expected surgical bruise resolving without oxygen.' },
      { key: 'D', text: 'Hypoglycemic reaction solved with orange juice.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the #1 Orthopedics Predictor Triad: <mark>Long-bone (femur/tibia) or pelvic trauma/arthroplasty (12–72 hr post-injury)</mark> + <mark>Sudden Dyspnea/Hypoxia + Acute Confusion/Agitation + PETECHIAL RASH across anterior chest, neck, axillae, & conjunctivae</mark> = <mark>FAT EMBOLISM SYNDROME</mark>! Early immobilization + high-flow O2/ICU respiratory support saves lives (unlike blood PE, fat droplets don’t dissolve with heparin/tPA!).',
    distractorAudit: {
      A: 'Correct Classic Triad: Hypoxia + neuro delirium + neck/chest/axillary petechiae post-femur/hip fracture = Fat Embolism!',
      B: 'Missed Lethal Syndrome: Petechiae + hypoxia + confusion is systemic fat embolization, not drug rash.',
      C: 'Fatal Minimization: Respiratory/neuro failure with petechiae is an ICU emergency.',
      D: 'Wrong Cause & Unsafe: Oral juice risks aspiration in acute hypoxic confusion.'
    },
    masteryRule: 'Long-Bone Fracture + Sudden Hypoxia + Acute Confusion + Upper Chest/Neck/Axilla Petechiae = FAT EMBOLISM SYNDROME → O2/Airway + ICU STAT!'
  },
  {
    id: 'lp-pr-21',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>integrated surgical positioning & postoperative complication pair</mark> is clinically ACCURATE across predictor specialties?',
    cues: 'Post-Op Positioning Mastery | <mark>Total Hip Arthroplasty (Posterior Approach) = Keep Abducted (Abduction Pillow!), Avoid Hip Flexion > 90° / Crossing Legs / Internal Rotation | Above-Knee Amputation = Prone Briefly Q3–4H After 24 Hr (Avoid Pillow Under Stump > 48 Hr Hip Flexion Contracture!)</mark>',
    options: [
      { key: 'A', text: '<mark>Posterior Total Hip Replacement → keep legs abducted with wedge pillow, NEVER flex hip > 90°, NEVER cross legs/ankles or internally rotate toes inward (prevents dislocation!); Amputation Stump → limit long-term stump pillows after 24–48 hr & lie PRONE briefly to prevent hip flexion contractures!</mark>' },
      { key: 'B', text: 'Posterior hip arthroplasty should sit in low toilet seats with knees pulled tightly to chest.' },
      { key: 'C', text: 'Always prop an amputation stump permanently upright on two thick pillows for 3 weeks.' },
      { key: 'D', text: 'Keep post-op tonsillectomy children flat supine so secretions drain backward cleanly.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Two classic ortho/surgical traps nailed cleanly! (1) Posterior Total Hip = NO flexing > 90° (<mark>raised toilet seat, grabbers, never tie own shoes early!</mark>), NO crossing legs (<mark>abduction pillow!</mark>), NO twisting inward. (2) Amputation Stump = elevate mildly first 24 hr ONLY if ordered for initial edema, then <mark>NO continuous pillow under stump/knee + lie PRONE 20–30 min TID</mark> to stop crippling <mark>hip flexion contracture</mark> so a prosthetic fits cleanly! (3) Post-tonsillectomy = <mark>side-lying/prone + watch frequent swallowing ("clearing blood silently!")</mark>!',
    distractorAudit: {
      A: 'Correct Surgical Match: Hip dislocation guard + Amputation hip contracture prevention!',
      B: 'Dislocation Trap: Sitting low & flexing > 90° pops the new hip prosthesis straight out of the socket!',
      C: 'Contracture Trap: Propping amputation stump on pillows long-term locks permanent hip flexion contracture ruining prosthetic walking!',
      D: 'Bleeding/Aspiration Error: Post-tonsillectomy uses side/prone drainage + monitors frequent swallowing!'
    },
    masteryRule: 'Posterior Total Hip = NO Flex > 90° / NO Crossed Legs / Abduction Pillow | Amputation = Lie PRONE Daily & Ditch Stump Pillows Early (Prevent Contracture)!'
  },
  {
    id: 'lp-pr-22',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>chest tube or central venous catheter (CVC) removal</mark> in a patient sitting semi-upright, what exact breathing maneuver MUST the nurse coach the patient to perform the instant the catheter pulls out to prevent fatal <mark>VENOUS AIR EMBOLISM</mark>?',
    cues: 'Air Embolism Prevention & Rescue | <mark>CVC Removal = Supine/Trendelenburg + Take Deep Breath & HOLD / Bear Down (VALSALVA!) + Immediate Air-Tight Petroleum Gauze! | If Suspect Air Embolism (Sudden Dyspnea/Chest Pain/"Mill-Wheel" Murmur) = CLAMP LINE + DURANT LEFT LATERAL TRENDELENBURG (Left Side Down, Head Down!)</mark>',
    options: [
      { key: 'A', text: 'Have patient sit upright 90° taking rapid deep gasping inhalations while pulling a central line.' },
      { key: 'B', text: '<mark>Place flat/slight Trendelenburg during CVC removal, instruct patient to take a deep breath, HOLD it, and bear down slightly (VALSALVA maneuver — keeps intrathoracic venous pressure positive!) while covering instantly with airtight petroleum occlusive dressing; if air embolism hits → clamp line & turn onto LEFT SIDE HEAD DOWN (Durant position)!</mark>' },
      { key: 'C', text: 'Turn patient onto RIGHT side high-Fowler if massive venous air embolism enters right atrium.' },
      { key: 'D', text: 'Ask patient to sniff sharply inward through a straw during CVC pull.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Negative inhalation sucks room air straight down an open neck/subclavian catheter tract into the right heart (<mark>air lock stops circulation instantly!</mark>)—<mark>Valsalva breath-hold + Trendelenburg</mark> pushes venous pressure positive so zero air enters! If air DOES enter (<mark>sudden dyspnea, tachycardia, hypotension, churning "mill-wheel" heart murmur</mark>) → clamp line, <mark>100% O2</mark>, & flip into <mark>DURANT POSITION (LEFT lateral decubitus + Trendelenburg head-down)</mark> so buoyant air bubble floats harmlessly up into the right ventricle apex away from the pulmonary outflow tract!',
    distractorAudit: {
      A: 'Air Embolism Inducer: Deep inhalation upright sucks massive room air straight into SVC!',
      B: 'Correct Removal & Rescue: Trendelenburg + Valsalva hold + airtight gauze; Durant Left-Side Head-Down rescues acute air embolism!',
      C: 'Fatal Air Lock Error: High-Fowler right-side floats the air bubble straight into the pulmonary artery outflow shutting off lungs!',
      D: 'Sucking Hazard: Sniffing/inhaling pulls negative chest vacuum sucking air inside.'
    },
    masteryRule: 'CVC Removal = Trendelenburg + VALSALVA Breath-Hold + Airtight Dressing! Acute Air Embolism Rescue = Clamp + 100% O2 + LEFT Side Head-Down (Durant Position)!'
  },
  {
    id: 'lp-pr-23',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>evidence-based cancer chemotherapy toxicity emergency</mark> occurs 24–72 hours after treating high-turnover leukemia/lymphoma, producing <mark>SKY-HIGH POTASSIUM, HIGH PHOSPHORUS, HIGH URIC ACID, and SEVERE HYPOCALCEMIA (Acute Kidney Failure!)</mark>?',
    cues: 'Tumor Lysis Syndrome (TLS) Oncology Emergency | <mark>Massive Tumor Cell Burst = Spills Intracellular K+ (↑↑), Phosphorus (↑↑ → Crashes Ca++ ↓↓!), & Purine Uric Acid (↑↑ Plugs Kidneys!) → Aggressive IV Hydration + ALLOPURINOL / RASBURICASE + Monitor Telemetry/Ca/K!</mark>',
    options: [
      { key: 'A', text: '<mark>TUMOR LYSIS SYNDROME (TLS) — treat prophylactically and acutely with aggressive IV 0.9% NS hydration + ALLOPURINOL or RASBURICASE (breaks down uric acid crystals!), monitor continuous ECG for hyperkalemia, and avoid extra dietary/IV potassium & phosphorus</mark>.' },
      { key: 'B', text: 'Hypercalcemia of malignancy treated with high-dose potassium boluses.' },
      { key: 'C', text: 'SIADH water intoxication requiring strict fluid restriction.' },
      { key: 'D', text: 'Spinal cord compression requiring emergency laminectomy only.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the 3 high-yield Oncologic Emergencies cleanly: (1) <mark>TUMOR LYSIS SYNDROME</mark>: rapid chemo blast bursts tumor cells → <mark>HIGH K+, HIGH Phos, HIGH Uric Acid, LOW Ca++</mark> (Remember <mark>everything goes UP except Calcium goes DOWN!</mark>) → Prevent/treat with <mark>aggressive IV hydration + Allopurinol/Rasburicase</mark>! (2) <mark>HYPERCALCEMIA OF MALIGNANCY</mark>: breast/lung/myeloma bone lysis → High Ca++ lethargy/polyuria/constipation → <mark>IV 0.9% NS + Calcitonin + Zoledronic acid</mark>! (3) <mark>SUPERIOR VENA CAVA (SVC) SYNDROME</mark>: facial/neck/arm edema + purple JVD morning congestion → <mark>radiation/stent/steroids</mark>!',
    distractorAudit: {
      A: 'Exact Match: ↑ K+, ↑ Phos, ↑ Uric Acid, ↓ Ca++ post-chemo = Tumor Lysis Syndrome → Aggressive IVF + Allopurinol/Rasburicase!',
      B: 'Wrong Ion: Tumor lysis drops calcium (HYPOcalcemia), whereas bone mets cause HYPERcalcemia.',
      C: 'Fluid Restriction Harm: Restricting fluids in TLS plugs kidneys solid with uric acid & calcium-phosphate crystals!',
      D: 'Wrong Emergency: Spinal cord compression presents with new severe back pain + leg weakness/bladder loss → IV Dexamethasone STAT + MRI!'
    },
    masteryRule: 'Tumor Lysis Syndrome = Chemo Blasts Tumor → ↑ K+, ↑ Phos, ↑ Uric Acid, ↓ Ca++ ("All UP Except Ca++!") → Aggressive IVF + Allopurinol/Rasburicase!'
  },
  {
    id: 'lp-pr-24',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-shift assignment & safety rule</mark> governs a pregnant nurse assigned to a patient receiving <mark>internal radiation therapy (sealed cesium/iridium BRACHYTHERAPY implant for cervical cancer)</mark>?',
    cues: 'Internal Sealed Brachytherapy Safety | <mark>TIME (Max ~30 Min/Shift!), DISTANCE (≥ 6 Feet — Stand Near Doorways/Shield!), SHIELDING (Lead Apron/Container/Long Forceps If Implant Dislodges!) | NO Pregnant Staff or Visitors < 18 Yr! Private Room + Sign + Bedrest/Foley!</mark>',
    options: [
      { key: 'A', text: 'Assign pregnant nurses to spend 2 hours bathing the patient up close wearing only cotton scrubs.' },
      { key: 'B', text: '<mark>Do NOT assign pregnant nurses or allow visitors < 18 yr; enforce TIME (≤ 30 min/shift rotating staff!), DISTANCE (≥ 6 ft when possible), and LEAD SHIELDING, keep bedrest/Foley intact so source stays positioned, and keep LONG-HANDLED FORCEPS + LEAD CONTAINER in room in case implant dislodges (NEVER touch with gloved hand!)</mark>.' },
      { key: 'C', text: 'Pick up a dislodged radioactive pellet bare-handed or with standard nitrile gloves and toss it in trash.' },
      { key: 'D', text: 'Send patient daily on hallway walking laps while internal sealed implant stays inside.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL 5 Brachytherapy board rules: (1) <mark>NO pregnant nurses or underage (< 18) visitors</mark>; (2) Rotate non-pregnant nurses (<mark>≤ 30 min/shift, ≥ 6 ft distance, lead apron + dosimeter badge</mark>); (3) <mark>Sealed internal radiation</mark> patient stays in private room on strict bedrest/low-residue diet + Foley so source doesn’t slip out (<mark>body fluids aren’t radioactive in sealed implants, UNLIKE unsealed I-131 radioiodine thyroid ablation where urine/sweat/saliva ARE radioactive — flush twice & isolate!</mark>); (4) If source falls onto sheet → <mark>NEVER touch with hands—grab with LONG-HANDLED FORCEPS into LEAD CONTAINER</mark>!',
    distractorAudit: {
      A: 'Fetal Teratogen Error: Pregnant nurses must NEVER care for active brachytherapy patients!',
      B: 'Correct Radiation Bundle: Time + Distance + Lead Shield + No Pregnant/Minors + Long Forceps & Lead Pig at bedside!',
      C: 'Severe Radiation Burn: Direct hand/glove pickup burns fingers severely.',
      D: 'Radiation Exposure & Dislodgement: Brachytherapy stays strictly confined in private shielded room.'
    },
    masteryRule: 'Sealed Brachytherapy = No Pregnant Staff/< 18 Visitors + Time/Distance/Shield + Long Forceps & Lead Pig (Never Touch Source!) | Unsealed Radioiodine (I-131) = Radioactive Body Fluids (Flush Double!)'
  },
  {
    id: 'lp-pr-25',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>clinical scenario illustrates proper NURSE ADVOCACY & CHAIN OF COMMAND escalation</mark> when a resident insists on giving a <mark>10× wrong pediatric medication dose</mark> verbally over the phone?',
    cues: 'Chain of Command Safety Escalation | <mark>Question Unsafe Order Respectfully With Facts Directly First → If Prescriber Refuses/Ignores, REFUSE to Administer Unsafe Order & Escalate Immediately Up Nursing/Medical Chain (Charge RN → Nurse Manager/Supervisor → Attending MD/Chief!)</mark>',
    options: [
      { key: 'A', text: 'Give the 10× overdose quietly anyway because "the doctor ordered it and bears all legal blame."' },
      { key: 'B', text: '<mark>Politely present weight-based safety concern to the resident; if unresolved, DO NOT administer the unsafe dose and escalate immediately up the Chain of Command (Charge RN / Nursing Supervisor / Attending Physician & Pharmacist)</mark>!' },
      { key: 'C', text: 'Change the order dose independently on your own without telling any physician.' },
      { key: 'D', text: 'Wait until morning rounds to clarify while skipping every dose all night.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know nursing legal liability cold: <mark>"The doctor ordered it" is ZERO legal defense</mark>—every licensed nurse bears direct accountability to catch and refuse unsafe orders! First clarify respectfully directly with prescriber; if still unsafe, <mark>hold medication & escalate IMMEDIATELY up Charge RN → Nursing Supervisor → Attending</mark> while documenting factual escalation!',
    distractorAudit: {
      A: 'Fatal Negligence Trap: Giving a clear 10× overdose makes the nurse fully liable alongside the prescriber!',
      B: 'Correct Professional Advocacy: Clarify directly → Hold unsafe dose → Escalate Chain of Command STAT!',
      C: 'Practicing Without License: Nurses cannot unilaterally rewrite/prescribe new doses.',
      D: 'Delay Harm: Skipping urgent pediatric treatment overnight harms the child—escalate STAT!'
    },
    masteryRule: 'Unsafe Order = Clarify Respectfully With MD → If Refused, NEVER Give It! Escalate Chain of Command (Charge RN → Supervisor → Attending) STAT!'
  },
  {
    id: 'lp-pr-26',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Reviewing four newly admitted patients across med-surg, OB, and pediatrics on a general nursing predictor exam, which patient has the <mark>HIGHEST priority acute risk</mark>?',
    cues: 'Predictor Multi-Specialty Triage | <mark>Post-Appendectomy Acute Board-Like Abdomen & Rigors vs Pre-Op Mild Anxiety / Routine Pregnancy Braxton-Hicks / Mild Post-Vaccination Sore Arm</mark>',
    options: [
      { key: 'A', text: 'A 36-week pregnant client experiencing irregular painless tightening relieved by walking (Braxton-Hicks).' },
      { key: 'B', text: '<mark>A 14-year-old 12 hours post-appendectomy with sudden T 103.2°F, rigid board-like abdomen, HR 136/min, and BP 88/52</mark>.' },
      { key: 'C', text: 'A 2-year-old crying mildly at the DTaP injection site soreness.' },
      { key: 'D', text: 'A pre-op knee replacement patient stating mild nervousness about tomorrow morning.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sudden <mark>fever 103.2°F + rigid board-like abdomen + HR 136 + BP 88/52</mark> signals <mark>septic peritonitis / intra-abdominal hemorrhage / anastomotic leak shock</mark> — urgent surgical/sepsis resuscitation!',
    distractorAudit: {
      A: 'Benign False Labor: Painless irregular tightening eased by walking = Braxton-Hicks.',
      B: 'Correct #1 Emergency: Post-op rigid board-like abdomen + T 103.2 + shock = peritonitis sepsis!',
      C: 'Expected Minor Reaction: Comfort with cool cloth/acetaminophen.',
      D: 'Routine Pre-Op Anxiety: Calm therapeutic listening.'
    },
    masteryRule: 'Post-Op Rigid Board-Like Abdomen + Fever + Tachycardia + Low BP = Acute Peritonitis / Shock → #1 Priority!'
  },
  {
    id: 'lp-pr-27',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>high-yield nursing pharmacology calculation check</mark> applies safely before pushing or programming high-alert <mark>IV HEPARIN</mark> for acute DVT/PE?',
    cues: 'High-Alert Heparin & Weight Protocol | <mark>Monitor aPTT (Target ~1.5–2.5× Control = ~46–70 Sec; Anti-Xa Per Protocol!) + Platelets (Watch > 50% Drop = HIT!! Swap to Argatroban/Bivalirudin!) + Protamine Sulfate Antidote + Independent 2-RN Pump Check!</mark>',
    options: [
      { key: 'A', text: 'Monitor INR 2.0–3.0 exclusively and switch immediately to enoxaparin (Lovenox) if HIT thrombocytopenia strikes.' },
      { key: 'B', text: '<mark>Monitor aPTT (goal ~1.5–2.5× baseline) or anti-Xa, obtain independent 2-RN pump double-check, track serial PLATELETS closely (drop ≥ 50% = Heparin-Induced Thrombocytopenia HIT → STOP ALL HEPARIN/LMWH STAT!), and keep PROTAMINE SULFATE as antidote</mark>.' },
      { key: 'C', text: 'Massage subcutaneous abdomen heparin injection sites briskly and aspirate deeply.' },
      { key: 'D', text: 'Reverse severe IV heparin bleeding with oral Vitamin K.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know EVERY anticoagulant contrast cold! <mark>Heparin</mark> → <mark>aPTT</mark> → Antidote <mark>PROTAMINE SULFATE</mark>; <mark>Warfarin</mark> → <mark>PT/INR (2–3)</mark> → Antidote <mark>VITAMIN K + 4-Factor PCC</mark>! Huge HIT trap: when <mark>Heparin-Induced Thrombocytopenia (HIT — platelets plunge ≥ 50% creating paradoxical white-clot arterial/venous thromboses!)</mark> hits, <mark>STOP ALL heparin flushes, heparin-coated catheters, AND Lovenox/LMWH</mark> (cross-reacts!), and switch to a <mark>direct thrombin inhibitor (argatroban/bivalirudin)</mark>!',
    distractorAudit: {
      A: 'Fatal HIT Error: Enoxaparin (LMWH) cross-reacts with HIT antibodies—switch to argatroban instead; INR monitors warfarin!',
      B: 'Correct Anticoagulant Mastery: aPTT + 2-RN check + HIT platelet surveillance + Protamine antidote.',
      C: 'Hematoma Error: NEVER aspirate or rub SubQ heparin/enoxaparin sites (leave tiny air-lock bubble in prefilled Lovenox syringe upright & inject ≥ 2 inches from umbilicus!).',
      D: 'Wrong Antidote: Vitamin K reverses Warfarin, NOT IV heparin!'
    },
    masteryRule: 'Heparin = aPTT (1.5–2.5×) → Antidote Protamine | Warfarin = INR (2–3) → Antidote Vit K + PCC | HIT (Plt ↓ 50%) = Stop ALL Heparin & Lovenox → Give Argatroban!'
  },
  {
    id: 'lp-pr-28',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before delegating <mark>blood-glucose fingerstick checking</mark> or <mark>pulse-oximetry routine spot checks</mark> on a stable medical floor to a UAP, which <mark>Five Rights of Delegation</mark> responsibility STILL belongs irrevocably to the RN?',
    cues: '5 Rights of Delegation Accountability | <mark>Right Task, Right Circumstance, Right Person, Right Direction/Communication, Right SUPERVISION & EVALUATION! (Nurse ALWAYS Owns Final Evaluation & Follow-Up!)</mark>',
    options: [
      { key: 'A', text: 'Once delegated, the RN has zero further responsibility to follow up on abnormal results the UAP obtains.' },
      { key: 'B', text: '<mark>Give clear explicit parameters ("Notify me IMMEDIATELY if fingerstick < 70 or > 250 or if SpO2 < 92%"), verify competency, and ALWAYS retain ultimate RN accountability for supervision, interpreting results, and acting on abnormalities</mark>.' },
      { key: 'C', text: 'Have the UAP interpret the 320 mg/dL reading and inject 8 units SubQ Lispro insulin directly.' },
      { key: 'D', text: 'Delegate morning initial assessment of an unstable newly admitted post-stroke patient to the UAP.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the <mark>5 Rights of Delegation</mark>: <mark>Right Task, Circumstance, Person, Direction/Communication, and Supervision/Evaluation</mark>. Giving exact concrete report thresholds (<mark>"Tell me immediately if BG < 70 or > 250!"</mark>) prevents silent delayed hypo/hyperglycemia disasters, and the RN NEVER sheds accountability for evaluation!',
    distractorAudit: {
      A: 'Abdication Trap: Delegating a task never delegates ultimate RN patient evaluation accountability.',
      B: 'Correct 5 Rights Application: Clear numeric thresholds + competency match + active RN evaluation.',
      C: 'Scope Violation: UAPs cannot administer subcutaneous insulin.',
      D: 'Unstable Trap: Initial admission assessments belong strictly to RN.'
    },
    masteryRule: '5 Rights of Delegation = Task, Circumstance, Person, Clear Direction (Exact Numeric Thresholds to Report!), Supervision/Evaluation (RN Always Owns Final Outcome!)'
  },
  {
    id: 'lp-pr-29',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>high-yield Predictor TB / Airborne / Medication Adherence check</mark> prevents severe <mark>optic neuritis, peripheral neuropathy, and drug-induced hepatotoxicity</mark> during 4-drug <mark>RIPE Tuberculosis treatment</mark>?',
    cues: 'TB RIPE Therapy ("RIPE" Toxicity) | <mark>Rifampin (Harmless ORANGE Sweat/Tears/Urine + Ruined Birth Control/Warfarin!) | Isoniazid/INH (Peripheral Neuropathy → Give VITAMIN B6 Pyridoxine!) | Pyrazinamide (Hyperuricemia/Gout!) | Ethambutol ("E" = EYES Optic Neuritis / Red-Green Color Blindness!)</mark>',
    options: [
      { key: 'A', text: '<mark>Monitor baseline & monthly LFTs (R, I, P all hepatotoxic — warn NO alcohol!), give Vitamin B6 (pyridoxine) for Isoniazid tingling, warn Rifampin turns tears/urine harmless orange & breaks birth control, and check Red-Green vision on Ethambutol ("E for Eyes!")</mark>.' },
      { key: 'B', text: 'Stop all 4 drugs after 10 days once cough slows down.' },
      { key: 'C', text: 'Tell the client orange urine on Rifampin signals fatal acute liver rupture.' },
      { key: 'D', text: 'Encourage daily beer with Isoniazid to relax cough spasms.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'This 4-drug TB hook nails every exam: <mark>R</mark>ifampin = <mark>R</mark>ed-orange fluids + Ruins oral birth control; <mark>I</mark>NH = <mark>I</mark>njures nerves (give B6!) + liver; <mark>P</mark>yrazinamide = liver + gout uric acid; <mark>E</mark>thambutol = <mark>E</mark>yes (red-green blindness/blurry vision → stop & call MD STAT!). Airborne isolation clears ONLY after <mark>3 consecutive negative AFB sputum smears</mark> (usually ~2–3 weeks of multi-drug therapy)!',
    distractorAudit: {
      A: 'Correct Exact RIPE Mastery: Liver/no alcohol + INH/B6 + Rifampin orange/contraceptive + Ethambutol Eyes.',
      B: 'MDR-TB Hazard: Stopping early creates multi-drug-resistant TB—must complete full 6–9 month regimen!',
      C: 'Harmless Effect: Orange tears/urine (ruins soft contacts!) is normal harmless Rifampin dye.',
      D: 'Fulminant Hepatitis Trap: Alcohol + INH/Rifampin destroys liver rapidly!'
    },
    masteryRule: 'TB RIPE = Rifampin (Red-Orange Tears + Breaks Pill) | INH (Nerves → Give Vit B6!) | Pyrazinamide (Liver/Gout) | Ethambutol ("E" = EYES!) + 3 Negative Sputums Off Isolation!'
  },
  {
    id: 'lp-pr-30',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-discharge predictor safety check</mark> accurately matches <mark>CRUTCH GAIT & CANE ambulation mechanics</mark> to prevent axillary radial-nerve palsy and falls?',
    cues: 'Crutch & Cane Safety Law | <mark>Cane = Hold on STRONG (Unaffected) Side + Move Cane Forward WITH Weak Leg ("COAL": Cane Opposite Affected Leg!) | Crutches = 2–3 Fingerbreadths Clearance Below Armpit (Weight On HANDS, NEVER Lean Armpits On Pad = Radial Nerve Crutch Palsy!)</mark>',
    options: [
      { key: 'A', text: 'Hold cane in the weak left hand and rest armpit weight heavily onto crutch top pads.' },
      { key: 'B', text: '<mark>Hold cane on the STRONG unaffected side ("Cane Opposite Affected Leg" — advance cane + weak leg together, then strong leg!), keep 2–3 fingerwidths below crutch axillary pad with elbows slightly flexed (~30°) bearing weight strictly on HANDS, and climb stairs "Up With Good, Down With Bad!"</mark>' },
      { key: 'C', text: 'Lead downward on stairs first with the strong unaffected leg.' },
      { key: 'D', text: 'Remove rubber suction tips off crutches so floors stay silent.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember ALL 3 assistive-device golden rules: (1) <mark>COAL</mark> = <mark>C</mark>ane <mark>O</mark>pposite <mark>A</mark>ffected <mark>L</mark>eg (strong hand!); (2) Crutches = <mark>2–3 fingerwidths below axilla</mark>, weight ONLY on <mark>hands/wrists</mark> (resting armpits causes radial nerve wrist-drop palsy!); (3) Stairs = <mark>"Up With the GOOD (strong leg leads up to heaven!), Down With the BAD (crutches + weak leg go down to hell!)"</mark>!',
    distractorAudit: {
      A: 'Double Safety Hazard: Same-side cane causes imbalance; armpit leaning causes brachial/radial crutch palsy!',
      B: 'Exact Ambulation Rules: COAL + 2–3 fingers under axilla + Up-Good / Down-Bad stairs!',
      C: 'Stair Fall Trap: Going DOWN stairs leads with crutches + BAD leg first ("Down With Bad")!',
      D: 'Slip Hazard: Intact clean rubber tips are essential fall protection!'
    },
    masteryRule: 'Cane = Strong Hand ("COAL")! Crutches = 2–3 Fingers Below Axilla (Hands Bear Weight)! Stairs = "UP With Good, DOWN With Bad!"'
  },
  {
    id: 'lp-pr-31',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>electrolyte & dietary antidote pairing</mark> is clinically accurate for rapid hospital emergencies?',
    cues: 'Predictor Critical Antidotes Matrix | <mark>Heparin → Protamine | Warfarin → Vitamin K/PCC | Opioid → Naloxone | Benzo → Flumazenil | Acetaminophen → Acetylcysteine (Mucomyst) | MgSO4 → Calcium Gluconate | Cholinergic → Atropine | Beta-Blocker → Glucagon | Digoxin → Digibind!</mark>',
    options: [
      { key: 'A', text: 'Acetaminophen overdose → IV Flumazenil.' },
      { key: 'B', text: '<mark>Acetaminophen hepatotoxicity (ALT 2,400!) → Oral/IV N-ACETYLCYSTEINE (Mucomyst); Heparin → Protamine Sulfate; Magnesium toxicity → IV Calcium Gluconate; Beta-blocker severe bradycardia/shock → IV GLUCAGON!</mark>' },
      { key: 'C', text: 'Warfarin INR 9.2 hemorrhage → IV Protamine Sulfate.' },
      { key: 'D', text: 'Organophosphate cholinergic poisoning → Oral pyridostigmine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the full Predictor Antidote Bank! Highlight unique favorites often missed: <mark>Beta-blocker overdose → GLUCAGON</mark> (bypasses blocked beta receptors to activate cardiac cAMP directly!); <mark>Calcium channel blocker overdose → IV CALCIUM + High-Dose Insulin-Glucose</mark>; <mark>Acetaminophen → N-ACETYLCYSTEINE</mark> (best < 8 hr!); <mark>Methanol/Ethylene Glycol antifreeze → FOMEPIZOLE</mark>!',
    distractorAudit: {
      A: 'Wrong Toxin: Flumazenil reverses benzodiazepines (not Tylenol!).',
      B: 'Exact 4-Way Match: Tylenol→NAC, Heparin→Protamine, MgSO4→Calcium Gluconate, Beta-Blocker→Glucagon!',
      C: 'Wrong Anticoagulant: Warfarin takes Vitamin K + 4-Factor PCC; Protamine reverses Heparin!',
      D: 'Fatal Poisoning: Organophosphate cholinergic crisis takes ATROPINE + Pralidoxime (2-PAM)!'
    },
    masteryRule: 'High-Yield Antidotes: Tylenol = Acetylcysteine | Benzo = Flumazenil | Opioid = Naloxone | Warfarin = Vit K + PCC | Heparin = Protamine | MgSO4 = Ca Gluconate | Beta-Blocker = GLUCAGON!'
  },
  {
    id: 'lp-pr-32',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>hematologic transfusion & sickle-cell crisis emergency</mark> demands IMMEDIATE priority IV fluid & oxygenation action first?',
    cues: 'Sickle Cell Vaso-Occlusive & Acute Chest Crisis | <mark>HOP = HYDRATION (D5 1/2NS / NS Rapid IV!) + OXYGEN (If Hypoxic) + PAIN Control (PCA IV Morphine/Hydromorphone) — AVOID Cold Ice Packs & Tight Clothing (Trigger Worse Vasoconstriction Sickling!)</mark>',
    options: [
      { key: 'A', text: 'Apply freezing ice packs onto acutely swollen painful knees and give high-dose furosemide.' },
      { key: 'B', text: '<mark>Infuse aggressive warm IV hydration (dilutes sickled cells!), apply O2 if SpO2 < 95%, deliver rapid scheduled/PCA IV opioids, and assess any new chest pain/fever/infiltrate STAT for ACUTE CHEST SYNDROME</mark>!' },
      { key: 'C', text: 'Give oral aspirin 325 mg alone and restrict fluid intake to 1,000 mL/day.' },
      { key: 'D', text: 'Encourage vigorous mountain-climbing altitude exercise to stimulate RBC growth.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>HOP</mark> (<mark>Hydration, Oxygen, Pain</mark>) for <mark>Sickle Cell Crisis</mark>! Hypoxia, dehydration, infection, stress, high altitude, and <mark>COLD vasoconstriction</mark> bend Hemoglobin S into rigid sickles that plug vessels fatally! <mark>Warm blankets/packs OK—NEVER ICE PACKS</mark> (<mark>ice triggers intense sickling vasospasm!</mark>). Treat pain as genuine emergency (<mark>IV opioids</mark>—never label patients "drug-seeking"!).',
    distractorAudit: {
      A: 'Double Sickling Trigger: Cold ice + diuretic dehydration violently worsens vaso-occlusive sickling!',
      B: 'Correct Sickle Protocol: Aggressive IV Hydration + O2 + Rapid IV Opioids + Acute Chest vigil.',
      C: 'Fluid Restriction Trap: Dehydration cements sickle sludging.',
      D: 'Hypoxia Trigger: High altitude low-O2 precipitates splenic/cerebral infarction.'
    },
    masteryRule: 'Sickle Cell Crisis = "HOP" (IV Hydration FIRST + Oxygen + IV Pain Relief) + Warm Room (NEVER Ice Packs, High Altitude, or Dehydration)!'
  },
  {
    id: 'lp-pr-33',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>evidence-based discharge self-care behavior</mark> confirms effective comprehension across chronic <mark>ASTHMA & COPD action plans</mark>?',
    cues: 'Inhaler Sequence & Asthma Action Plan | <mark>Short-Acting Bronchodilator (ALBUTEROL) FIRST → Wait 5 Min → Inhaled Corticosteroid (FLUTICASONE/BUDESONIDE) SECOND + RINSE MOUTH SPIT WATER (Prevent Thrush!) | Spacer With MDI!</mark>',
    options: [
      { key: 'A', text: 'Inhale fluticasone steroid puff FIRST during an acute asthma attack to open tight airways instantaneously.' },
      { key: 'B', text: '<mark>Administer rescue bronchodilator (Albuterol) FIRST to dilate bronchi (wait ~5 minutes), inhale daily maintenance corticosteroid (Fluticasone) SECOND, rinse/gargle & spit water after steroid puff (prevents oral Candida thrush!), and follow Red/Yellow/Green peak-flow zones</mark>.' },
      { key: 'C', text: 'Keep using albuterol inhaler daily while skipping controller steroids until hospitalized.' },
      { key: 'D', text: 'Swallow residual oral rinse water every morning after steroid puffs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact inhaler order & peak-flow zones! <mark>BRONCHODILATOR (Albuterol) ALWAYS FIRST</mark> opens constricted bronchioles so the <mark>CORTICOSTEROID (Fluticasone/Budesonide) SECOND</mark> reaches deep lungs (NEVER reverse them, and <mark>Albuterol = ONLY rescue med</mark>; inhaled steroids/salmeterol NEVER rescue acute attacks!). <mark>Rinse and spit</mark> stops white <mark>oral candidiasis thrush</mark>. Peak Flow zones: <mark>Green (80–100% personal best) | Yellow (50–79% Caution → Rescue + Action Plan!) | Red (< 50% Emergency → Rescue + 911/ED STAT!)</mark>!',
    distractorAudit: {
      A: 'Fatal Rescue Error: Inhaled steroids take days–weeks and provide ZERO acute bronchodilation during asthma attacks!',
      B: 'Correct Exact Sequence: Bronchodilator 1st → Wait 5 min → Steroid 2nd → Rinse & Spit + Peak-Flow Zones.',
      C: 'Poor Asthma Control: Needing SABA > 2 days/wk signals uncontrolled inflammation needing daily ICS!',
      D: 'Thrush/Systemic Absorption Error: Always rinse AND SPIT out!'
    },
    masteryRule: 'Inhaler Law = ALBUTEROL Rescue 1st → Wait 5 Min → STEROID 2nd → Rinse & Spit! Peak Flow: Green ≥ 80% | Yellow 50–79% | Red < 50% = Emergency!'
  },
  {
    id: 'lp-pr-34',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-shift charge nurse leadership action</mark> handles a newly graduated RN (<mark>week 3 of orientation</mark>) assigned safely to a fast-paced step-down telemetry unit?',
    cues: 'Charge RN Mentorship & Staffing Safety | <mark>Assign Predictable Stable Load Matching Orientation Progress + Pair With Dedicated Experienced Preceptor (Avoid Double-Unstable Telemetry Loads!) + Periodic Supportive Check-Ins</mark>',
    options: [
      { key: 'A', text: 'Assign her the unit’s two highest-acuity unstable post-code patients alone right away to "build tough confidence."' },
      { key: 'B', text: '<mark>Assign predictable stable patients appropriate to her week-3 competency alongside her dedicated preceptor, verify telemetry strip confidence early, and schedule supportive safety check-ins</mark>.' },
      { key: 'C', text: 'Force her to precept an incoming float nurse today.' },
      { key: 'D', text: 'Refuse to answer any policy questions during her first month.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Effective charge nurse leadership matches patient acuity deliberately to competence (<mark>Benner’s Novice-to-Expert</mark>) while pairing preceptor support so new grads don’t drown in unsafe unstable complexity ("eating our young" = zero tolerance!).',
    distractorAudit: {
      A: 'Unsafe Novice Assignment: Sink-or-swim high-acuity assignments drive fatal errors and burnout.',
      B: 'Correct Supportive Leadership: Progressive competency-matched load + preceptor partnership.',
      C: 'Absurd Inexperience Stack: A 3-week novice cannot precept safely.',
      D: 'Hostile Toxic Unit Culture: Psychological safety drives low error rates.'
    },
    masteryRule: 'Charge RN Assignment Rule = Match Patient Acuity to Competence + Support Novice RNs With Experienced Preceptor & Check-Ins!'
  },
  {
    id: 'lp-pr-35',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>classic surgical wound emergency</mark> is unfolding on post-op day 6 after abdominal laparotomy when a coughing patient cries out, "<mark>Something just popped open under my bandage!</mark>" and the nurse spots <mark>pink serosanguinous fluid soaking fresh gauze with bowel loops poking through parted edges</mark>?',
    cues: 'Wound Dehiscence & Evisceration Rescue | <mark>EVISCERATION (Protruding Organs!) = 1. STAY WITH CLIENT & Call Help STAT → 2. Place Low-Fowler Knees Slightly Bent (Slackens Belly Tension!) → 3. Cover Organs IMMEDIATELY With Sterile Normal-Saline-Moistened Gauze (NEVER Shove Bowels Back In or Leave Dry!) → 4. Keep NPO & Prep OR!</mark>',
    options: [
      { key: 'A', text: 'Gently push protruding pink intestinal loops straight back inside using dry sterile towels and tape tightly.' },
      { key: 'B', text: '<mark>Stay calm WITH patient & call surgeon STAT, position Low-Fowler with knees slightly flexed (reduces abdominal pull!), cover exposed viscera IMMEDIATELY with STERILE WARM 0.9% NORMAL-SALINE–SOAKED towels/gauze (never dry gauze or pushing back inside!), keep NPO, and treat shock</mark>!' },
      { key: 'C', text: 'Ask the patient to stand upright slowly and cough deeply again to clear pressure.' },
      { key: 'D', text: 'Cover wound with dry cotton washcloth and wait for evening rounds.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact Evisceration steps cold: (1) <mark>Call help STAT</mark>; (2) <mark>Position Supine/Low-Fowler (~20°) with KNEES BENT/FLEXED</mark> (relaxes rectus abdominis muscle tension!); (3) Cover exposed organs ONLY with <mark>STERILE MOIST WARM 0.9% NS dressings</mark> (keep moist so bowel tissue doesn’t dry/necrose—<mark>NEVER dry gauze & NEVER try shoving bowel loops back in!</mark>); (4) <mark>NPO + IV fluids + VS + surgical OR prep</mark>!',
    distractorAudit: {
      A: 'Perforation/Necrosis Trap: NEVER poke protruding intestines back inside or use dry sticking gauze!',
      B: 'Correct Exact Evisceration Rescue: Low-Fowler + knees bent + sterile moist 0.9% NS cover + NPO + STAT OR!',
      C: 'Spills More Viscera: Standing & coughing forces entire bowel loops onto sheets fatally!',
      D: 'Tissue Necrosis Error: Dry unsterile washcloth dries out and infects exposed bowel.'
    },
    masteryRule: 'Wound EVISCERATION ("Something Popped!") = Low-Fowler + BEND KNEES + Cover With STERILE MOIST 0.9% NS Gauze (NEVER Push Organs Back In!) + NPO + OR STAT!'
  },
  {
    id: 'lp-pr-36',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-operative checklist safety error</mark> MUST the nurse resolve BEFORE allowing the surgical cart to roll into the OR holding bay for elective cholecystectomy?',
    cues: 'Pre-Op Surgical Safety Checklist | <mark>Signed Informed Consent Unsedated, Correct Marked Site, Serum K+ / Pregnancy / INR Cleared, NPO Verified, Remove Metal Jewelry/Dentures/Nail Polish/Hearing Aids (Per Facility), Allergies (Latex/Antibiotics!)</mark>',
    options: [
      { key: 'A', text: 'Patient drank black coffee with cream and ate two scrambled eggs 45 minutes ago for energy.' },
      { key: 'B', text: '<mark>Holding transport & notifying surgeon/anesthesia immediately for ANY missing signed consent, unverified serum K+ < 3.0 / elevated INR, undocumented pregnancy screen, or broken NPO (ate eggs 45 min ago = high aspiration risk!)</mark>' },
      { key: 'C', text: 'Allowing the patient to keep acrylic metal body piercings and loose upper dentures inside during intubation.' },
      { key: 'D', text: 'Skipping allergy review for latex or severe anaphylactic cephalosporin history.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember classic OR aspiration/cardiac traps: eating solid fatty breakfast 45 min prior (<mark>ASA NPO fasting: ≥ 2 hr clear liquids, ≥ 4 hr breastmilk, ≥ 6 hr formula/light toast, ≥ 8 hr fried/fatty meal!</mark>), missing consent, unfixed <mark>K+ 2.8 (arrhythmias under anesthesia!)</mark>, or latex allergy requires immediate hold/call BEFORE induction!',
    distractorAudit: {
      A: 'Aspiration Pneumonia Trap: Solid eggs/milk require ≥ 6–8 hours fasting prior to general anesthesia.',
      B: 'Correct Safety Gate: Holds OR cleanly for broken NPO, missing consent, or dangerous electrolytes/coags.',
      C: 'Airway & Burn Trap: Loose dentures choke intubation; metal jewelry conducts electrocautery grounding burns!',
      D: 'Anaphylaxis Trap: Always check latex (banana/avocado/kiwi cross-reactivity!) & pre-op Ancef/penicillin allergy.'
    },
    masteryRule: 'Pre-Op Hold Triggers = Recent Meal (ASA NPO: 2 Hr Clears / 6–8 Hr Solids!) + Missing Consent + Low K+ (< 3.0) + High INR + Loose Dentures/Metal/Allergy!'
  },
  {
    id: 'lp-pr-37',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>evidence-based outcome</mark> evaluates success cleanly after completing a <mark>PDSA (Plan–Do–Study–Act)</mark> unit quality-improvement project aimed at cutting hospital-acquired pressure injuries (HAPIs)?',
    cues: 'Quality Improvement Evaluation ("Study" Phase) | <mark>Compare Measurable Objective Incidence Rates Pre- vs Post-Intervention (e.g., Unit HAPI Rate Dropped From 4.2% to 0.8% Over 90 Days With ≥ 95% Q2H Turning Audit Compliance!)</mark>',
    options: [
      { key: 'A', text: 'Assume nurses turned patients consistently because posters were taped inside the breakroom.' },
      { key: 'B', text: '<mark>Analyze measurable pre- vs post-implementation unit HAPI rates (dropping from 4.2% to 0.8% per 1,000 patient-days) alongside Braden-score Q2H turn/heel-float audit compliance data over 90 days</mark>.' },
      { key: 'C', text: 'Discipline anyone whose patient had stage 1 erythema without looking at staffing or waffle mattresses.' },
      { key: 'D', text: 'Stop collecting data completely after week 1.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Putting posters up is NOT outcomes evaluation! True QI measures <mark>objective baseline vs post-change rates + process fidelity (% turning compliance)</mark> cleanly over time to adjust ("Act" phase)!',
    distractorAudit: {
      A: 'Assumed Process Trap: Posters alone never prove bedside outcome improvement.',
      B: 'Correct QI "Study" Metric: Objective pre/post HAPI incidence + Braden/turn compliance.',
      C: 'Blame Error: Ignores equipment & staffing system gaps.',
      D: 'Incomplete Cycle: Fails longitudinal sustainability.'
    },
    masteryRule: 'QI "Study" Evaluation Requires Quantitative Pre/Post Outcome Rates + Process Audit Data (Not Just Flyers or Assumptions)!'
  },
  {
    id: 'lp-pr-38',
    domains: ['leadership-predictor'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Acting as <mark>Team Leader / Charge RN</mark> managing 4 complex medical-surgical clients, which client event demands <mark>YOUR IMMEDIATE PERSONAL RN ASSESSMENT FIRST</mark>?',
    cues: 'Comprehensive Predictor Ultimate Priority | <mark>Acute Unresolved Airway / Post-Op Neurovascular / Hemorrhage Shock Signals Beat Scheduled Pain Meds, Stable Abnormal Labs Without Distress, & Teaching!</mark>',
    options: [
      { key: 'A', text: 'A client day-2 post-cholecystectomy rating incisional pain 6/10 requesting scheduled oral oxycodone.' },
      { key: 'B', text: '<mark>A post-femoral-arteriogram client calling out that his right foot suddenly turned cold, numb, and pale while his groin dressing just soaked a palm-sized bright red pool</mark>.' },
      { key: 'C', text: 'A chronic stable diabetic awaiting routine morning metformin with BP 126/78.' },
      { key: 'D', text: 'A stable heart failure client requesting extra salt-free crackers.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acute <mark>arterial occlusion (cold pale numb foot = lost perfusion!) PLUS expanding arterial groin hemorrhage</mark> after femoral arteriogram loses BOTH limb and life within minutes unless you apply <mark>direct manual arterial pressure above puncture site + summon vascular/interventional STAT</mark>!',
    distractorAudit: {
      A: 'Stable Moderate Pain: Treat promptly RIGHT AFTER acute hemorrhage/limb ischemia is controlled (LPN/colleague can assist safely).',
      B: 'Correct #1 Emergency: Post-arterial puncture cold pale foot + pooling bright red groin hemorrhage = immediate limb/life threat!',
      C: 'Routine Med: Zero distress.',
      D: 'Comfort Snack: Non-emergent.'
    },
    masteryRule: 'Post-Arteriogram Cold Numb Pale Foot + Bright Red Groin Bleed = Immediate #1 Emergency → Hold Direct Pressure Proximal & Summon Surgeon STAT!'
  },
  {
    id: 'lp-pr-39',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which tasks may the RN safely delegate to an experienced <mark>UAP (Unlicensed Assistive Personnel)</mark> on an acute adult medical unit? <mark>Select all that apply.</mark>',
    cues: 'Safe UAP Delegation Checklist | <mark>ADLs/Bed Baths, Feeding Stable Non-Dysphagic Patients, Recording Strict I&O, Routine Vitals on Chronic/Stable Patients, Stable Walker Ambulation Cleared by PT, Post-Mortem Care</mark>',
    options: [
      { key: 'A', text: '<mark>Measuring and recording hourly urine output from a stable patient’s established Foley bag (reporting immediately if < 30 mL/hr)</mark>.' },
      { key: 'B', text: '<mark>Assisting a chronic stable arthritis client with morning hygiene, bed linens, and eating breakfast</mark>.' },
      { key: 'C', text: '<mark>Obtaining routine 1200 vital signs and pulse oximetry on stable pre-discharge patients</mark>.' },
      { key: 'D', text: '<mark>Transporting a discharged stable patient safely by wheelchair to front hospital pickup</mark>.' },
      { key: 'E', text: 'Performing the initial bedside swallow dysphagia screening on a newly admitted stroke patient.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>UAP = Routine Stable ADLs, Vitals, I&O, Stable Transport</mark>. Dysphagia swallow screens (Option E) evaluate cranial nerve airway aspiration safety—strictly licensed RN/SLP scope!',
    distractorAudit: {
      A: 'Safe UAP Task: Measuring I&O with clear < 30 mL/hr RN notification parameter.',
      B: 'Safe UAP Task: Basic ADLs & feeding non-dysphagic stable clients.',
      C: 'Safe UAP Task: Routine vitals on stable discharge-ready clients.',
      D: 'Safe UAP Task: Routine wheelchair transport.',
      E: 'Scope Violation: Post-stroke dysphagia screening assesses airway aspiration hazard (RN/SLP only!).'
    },
    masteryRule: 'UAP Scope = Routine ADLs + Stable Vitals + I&O + Feed Non-Dysphagic + Stable Ambulation/Transport (NEVER Initial Assessments, Teaching, Swallow Screens, or Meds)!'
  },
  {
    id: 'lp-pr-40',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which tasks belong strictly to the <mark>REGISTERED NURSE (RN) and MUST NEVER be delegated to an LPN or UAP</mark>? <mark>Select all that apply.</mark>',
    cues: 'Exclusive RN Scope ("EAT" + Unstable + IV/Blood) | <mark>Initial Comprehensive Assessments & Care Plan Initiation, Unstable Acute Assessments, Initial Patient/Discharge Teaching, IV Push Meds/Vasoactive Titration, Blood Transfusion Initiation & 15-Min Verification</mark>',
    options: [
      { key: 'A', text: '<mark>Initial admission physical assessment and developing the nursing care plan</mark>.' },
      { key: 'B', text: '<mark>Initiating, bedside checking, and monitoring the first 15 minutes of a packed RBC blood transfusion</mark>.' },
      { key: 'C', text: '<mark>Titrating IV norepinephrine, insulin drip, or pushing IV emergency morphine/adenosine</mark>.' },
      { key: 'D', text: '<mark>Providing comprehensive initial post-op ostomy or diabetes insulin-pen discharge teaching</mark>.' },
      { key: 'E', text: 'Administering scheduled routine oral lisinopril 10 mg to a stable hypertension client.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clean delegation boundary: A–D stay strictly RN! Routine oral scheduled medications for stable predictable patients (E) fit LPN/LVN scope cleanly.',
    distractorAudit: {
      A: 'RN Exclusive: Initial admission & care planning.',
      B: 'RN Exclusive: Blood product initiation & transfusion monitoring.',
      C: 'RN Exclusive: Titrated high-alert IV drips & IV push.',
      D: 'RN Exclusive: Initial complex teaching (LPNs reinforce previously taught info!).',
      E: 'Safe LPN Scope: Routine PO antihypertensive on stable predictable client.'
    },
    masteryRule: 'Never Delegate to LPN/UAP: Initial Assessment + Care Plan + Initial Teaching + Blood Initiation + IV Push/Titrated Drips!'
  },
  {
    id: 'lp-pr-41',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Using <mark>START Disaster Mass Casualty Triage</mark>, select ALL victims properly tagged <mark>RED (Priority 1 Immediate Life-Saving Care)</mark>. <mark>Select all that apply.</mark>',
    cues: 'START RED Criteria ("30 – 2 – Can Do" Failure) | <mark>RR > 30/min (or Starts Breathing After 1 Airway Open!), Absent Radial Pulse / Cap Refill > 2 Sec, Fails Simple Command ("Squeeze Fingers"), Active Tension Pneumothorax/Hemorrhage Still Alive!</mark>',
    options: [
      { key: 'A', text: '<mark>Adult with sucking chest wound, RR 36/min, SpO2 83%, alert and anxious</mark>.' },
      { key: 'B', text: '<mark>Adult with pelvic trauma, RR 24, ABSENT radial pulse, capillary refill 4.5 sec</mark>.' },
      { key: 'C', text: '<mark>Adult apneic initially who begins gasping breaths at 18/min immediately after a single jaw-thrust airway open</mark>.' },
      { key: 'D', text: '<mark>Adult breathing 20/min with strong pulse who stares blankly and cannot follow a simple "squeeze my hand" command</mark>.' },
      { key: 'E', text: 'Adult walking smoothly down the triage lane holding a superficial bruised thumb.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 failing "30-2-Can Do" (RR > 30, No radial/Cap > 2s, Breathes after airway open, Won’t obey command) get <mark>RED Immediate</mark>! Walking wounded (E) get <mark>GREEN Minor</mark>!',
    distractorAudit: {
      A: 'RED: RR > 30 + sucking chest pneumo.',
      B: 'RED: Absent radial / cap refill > 2 sec shock.',
      C: 'RED: Restored breathing upon opening airway!',
      D: 'RED: Altered mental status (cannot obey simple command).',
      E: 'GREEN Trap: Walking wounded = Minor.'
    },
    masteryRule: 'START RED = Still Alive + Fails ANY of "30 (RR > 30), 2 (Cap Refill > 2s/No Radial), Can Do (Obey Command)" OR Resumes Breathing on Airway Open!'
  },
  {
    id: 'lp-pr-42',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which transmission-based isolation diseases match accurately with their <mark>CDC PRECAUTION CATEGORY & SPECIFIC PPE</mark>? <mark>Select all that apply.</mark>',
    cues: 'CDC Isolation Precautions | <mark>Airborne (N95 + Neg Pressure) = TB, Measles, Chickenpox/Disseminated Zoster | Droplet (Surgical Mask ≤ 3–6 Ft) = Influenza, Pertussis, Meningococcal Meningitis, Mumps, Rubella | Contact (+ SOAP & WATER!) = C. diff, Norovirus | Contact (Alcohol Gel OK) = MRSA, VRE, RSV</mark>',
    options: [
      { key: 'A', text: '<mark>Active Pulmonary Tuberculosis or Measles (Rubeola) → AIRBORNE (Negative-pressure AIIR room, N95 respirator, door closed)</mark>.' },
      { key: 'B', text: '<mark>Meningococcal Meningitis or Pertussis → DROPLET (Surgical mask within 3–6 feet, private room/cohort)</mark>.' },
      { key: 'C', text: '<mark>Clostridioides difficile (C. diff) diarrhea → CONTACT PLUS mandatory SOAP & WATER handwashing (alcohol rubs don’t kill spores!)</mark>' },
      { key: 'D', text: '<mark>Disseminated Herpes Zoster (Shingles blisters over multiple dermatomes / immunocompromised) → AIRBORNE + CONTACT</mark>.' },
      { key: 'E', text: 'Localized shingles blister patch covered cleanly under clothes on one forearm in a healthy patient → Airborne AIIR.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the famous <mark>Shingles (Herpes Zoster)</mark> nuance! Covered localized single-dermatome shingles in immunocompetent host = <mark>Standard Precautions</mark> (cover lesions!). <mark>DISSEMINATED Zoster or Chickenpox (Varicella)</mark> = <mark>AIRBORNE + CONTACT (N95 + gown/gloves + NO non-immune/pregnant staff!)</mark>!',
    distractorAudit: {
      A: 'Exact CDC Match: TB/Measles = Airborne N95.',
      B: 'Exact CDC Match: Meningococcal/Pertussis = Droplet mask.',
      C: 'Exact CDC Match: C. diff = Contact + Soap/Water.',
      D: 'Exact CDC Match: Disseminated zoster = Airborne + Contact.',
      E: 'Nuance Trap: Localized covered shingles in healthy host needs Standard Precautions (keep covered!).'
    },
    masteryRule: 'Airborne = Measles, TB, Varicella, Disseminated Zoster | Droplet = Influenza, Pertussis, Meningitis, Mumps, Rubella | C. diff = Contact + SOAP & WATER!'
  },
  {
    id: 'lp-pr-43',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>legal & ethical nursing documentation principles</mark> protect patients and withstand legal/accreditation audit? <mark>Select all that apply.</mark>',
    cues: 'Legal EHR Charting Rules | <mark>Chart Objective Quotes/Facts (Never Judgments "Drunk/Rude"), Chart Immediately After Care (Never Pre-Chart Before Meds Given!), Correct Errors via Single Strike-Through/Addendum (Never Erase/Delete), Never Document Incident Reports in EHR, Protect Login Passwords</mark>',
    options: [
      { key: 'A', text: '<mark>Document objective measurable observations and exact verbatim client quotes (e.g., "Speech slurred; client stated, \'I drank a pint of vodka\'") rather than labels ("Patient is drunk and belligerent")</mark>.' },
      { key: 'B', text: '<mark>Record interventions ONLY AFTER actually performing/administering them (never pre-chart 0900 meds at 0730!)</mark>.' },
      { key: 'C', text: '<mark>File confidential Occurrence/Incident Reports internally without writing "Incident report completed" inside the medical chart</mark>.' },
      { key: 'D', text: '<mark>Log off EHR terminals before stepping away and never share personal passwords/badges</mark>.' },
      { key: 'E', text: 'Chart routine hourly turning checks identically for all 12 patients using copy-paste before midnight.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Copy-pasting ahead / pre-charting unperformed assessments (<mark>Option E</mark>) constitutes legal falsification of medical records!',
    distractorAudit: {
      A: 'Legal Gold Standard: Objective quotes beat subjective judgments.',
      B: 'Legal Integrity: Never pre-chart future care.',
      C: 'Risk Protection: Keep occurrence reports out of EHR prose.',
      D: 'HIPAA Security: Prevents unauthorized entry under your license.',
      E: 'Falsification Violation: Never copy-paste future/unverified care!'
    },
    masteryRule: 'Legal Charting = Objective Facts/Verbatim Quotes + Zero Pre-Charting + Zero Copy-Paste + Never Write "Incident Report Filed"!'
  },
  {
    id: 'lp-pr-44',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>core predictor safety interventions prevent serious inpatient falls, aspiration, and medication errors</mark>? <mark>Select all that apply.</mark>',
    cues: 'Universal Predictor Safety Checks | <mark>Verify 2 Patient Identifiers + Barcode Every Time, Leave Call Light Reachable + Bed Locked Low, Verify Gastric pH/X-Ray Pre-First NG Feed, Raise HOB ≥ 30–45° For Enteral Feeds, Count 1-Min Apical Pre-Digoxin</mark>',
    options: [
      { key: 'A', text: '<mark>Confirm initial Nasogastric (NG) feeding tube placement by X-RAY before first enteral feed (and check residual/pH/mark length per policy with HOB ≥ 30–45° continuously during feeds!)</mark>' },
      { key: 'B', text: '<mark>Perform full 1-minute apical pulse prior to digoxin (hold < 60 adult; < 70 child; < 90–110 infant!) and check BP/HR before beta-blockers</mark>.' },
      { key: 'C', text: '<mark>Trace every IV, epidural, arterial, and enteral tube cleanly from patient catheter all the way back to infusion pump bag before connecting</mark>.' },
      { key: 'D', text: '<mark>Maintain bed low & locked, two upper side rails up, non-skid socks, and call light within immediate hand reach before exiting</mark>.' },
      { key: 'E', text: 'Verify NG feeding tube position solely by pushing 30 mL air and listening over stomach with stethoscope.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the #1 updated NG tube evidence check: <mark>Auscultating an "air whoosh" over the stomach is OBSOLETE and UNRELIABLE</mark> (lung/pleural air sounds identical to gastric air—fatal aspiration!). Always verify initial placement with <mark>Chest/Abdominal X-ray</mark> and track aspirate <mark>pH ≤ 4–5 + external cm marking</mark>!',
    distractorAudit: {
      A: 'GOLD STANDARD: X-ray initially + HOB ≥ 30–45°.',
      B: 'Cardio Safety: Apical pulse pre-digoxin + VS pre-BB.',
      C: 'ISMP Tubing Trace: Eliminates lethal wrong-route (enteral-into-IV!) errors.',
      D: 'Universal Fall Bundle: Low locked bed + call light + non-skid footwear.',
      E: 'OBSOLETE LETHAL MYTH: "Air-whoosh" stethoscope auscultation fails to distinguish lung from stomach!'
    },
    masteryRule: 'NG Tube Initial Check = X-RAY Gold Standard (NEVER Stethoscope Air-Whoosh!) + HOB ≥ 30–45° + Trace All Lines From Patient to Bag!'
  },
  {
    id: 'lp-pr-45',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>electrolyte emergency–clinical symptom pairings</mark> are clinically ACCURATE on comprehensive nursing predictor exams? <mark>Select all that apply.</mark>',
    cues: 'Electrolyte Predictor Mastery | <mark>Hypokalemia = Muscle Weakness + Ileus + Flat T / U-Wave | Hyperkalemia = Peaked T / Wide QRS + Diarrhea | Hyponatremia = Brain Swelling Confusion/Seizures | Hypercalcemia = Bone/Stone/Groan Lethargy/Constipation | Hypomagnesemia = Torsades + Hyperactive Tremor/Chvostek!</mark>',
    options: [
      { key: 'A', text: '<mark>Hypokalemia (K+ 2.5) → Muscle weakness/leg cramps, hypoactive bowel sounds/ileus, flat T waves, and prominent U wave (increases digoxin toxicity!)</mark>.' },
      { key: 'B', text: '<mark>Hyponatremia (Na+ 118) → Acute cerebral edema symptoms (headache, confusion, lethargy, seizures)</mark>.' },
      { key: 'C', text: '<mark>Hypomagnesemia (Mg++ 1.0) → Hyperactive DTRs, tremors, tetany, and high risk of Torsades de Pointes ventricular arrhythmias</mark>.' },
      { key: 'D', text: '<mark>Hypercalcemia (Ca++ 13.8) → Kidney stones, deep bone pain, severe constipation, depressed reflexes, polyuria, and shortened QT</mark>.' },
      { key: 'E', text: 'Hypermagnesemia (Mg++ 8.2) → Brisk 4+ hyperreflexia and rapid tachycardia RR 34.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember electrolytes by direction! <mark>LOW Ca++ / LOW Mg++ = Neuromuscular EXCITATION (Twitches, Tetany, Seizures, Torsades)</mark>; <mark>HIGH Ca++ / HIGH Mg++ = Neuromuscular DEPRESSION (Absent DTRs 0+, Lethargy, Respiratory Slowing RR < 12!)</mark>. Option E flips Magnesium upside-down!',
    distractorAudit: {
      A: 'Exact K+ Low Match: Weakness + ileus + U-wave + digoxin danger.',
      B: 'Exact Na+ Low Match: Brain cellular swelling confusion/seizures.',
      C: 'Exact Mg++ Low Match: Hyperreflexia + Torsades.',
      D: 'Exact Ca++ High Match: Bones, stones, groans, hyporeflexia, short QT.',
      E: 'Flipped Toxicity: High Mg++ > 8 suppresses reflexes (0+ absent) and slows respirations (< 12)!'
    },
    masteryRule: 'Low Ca++/Mg++ = Twitchy/Tetany/Torsades | High Ca++/Mg++ = Sedated/Absent DTRs/Slow Breath! Low Na+ = Brain Swell Seizures | Low K+ = U Wave & Ileus!'
  },
  {
    id: 'lp-pr-46',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pregnancy & maternal safety integrations</mark> MUST every nursing graduate remember cold on comprehensive Predictor exams? <mark>Select all that apply.</mark>',
    cues: 'OB Comprehensive Predictor Must-Knows | <mark>Supine Hypotension → Left Tilt Wedge! | Placenta Previa = NO Vaginal Exam! | Cord Prolapse = Knee-Chest + Lift Head Until Birth! | Shoulder Dystocia = McRoberts + Suprapubic (NO Fundal!) | MgSO4 Toxicity = Calcium Gluconate! | Carboprost NO Asthma / Methergine NO HTN!</mark>',
    options: [
      { key: 'A', text: '<mark>Late-pregnancy dizziness/hypotension lying flat supine (aortocaval vena cava compression!) → turn immediately onto LEFT LATERAL tilt</mark>.' },
      { key: 'B', text: '<mark>Painless bright-red 3rd-trimester bleeding → strictly avoid digital vaginal exam (suspect placenta previa)</mark>.' },
      { key: 'C', text: '<mark>Shoulder dystocia ("turtle sign") → perform McRoberts hip hyperflexion + suprapubic pressure (NEVER fundal pressure!)</mark>' },
      { key: 'D', text: '<mark>Magnesium sulfate RR 10 / DTR 0+ / UOP 15 mL/hr → STOP MgSO4 STAT and give IV Calcium Gluconate</mark>.' },
      { key: 'E', text: 'Give methylergonovine (Methergine) first-line to lower blood pressure in severe preeclampsia BP 184/112.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clean summary of the 4 biggest OB saves! Methylergonovine (Option E) triggers lethal hypertensive stroke in preeclamptic HTN!',
    distractorAudit: {
      A: 'Exact Rescue: Left lateral unloads vena cava.',
      B: 'Exact Law: Never digital-exam undiagnosed previa.',
      C: 'Exact Rescue: McRoberts + Suprapubic (zero fundal!).',
      D: 'Exact Antidote: Stop MgSO4 + Calcium Gluconate.',
      E: 'FATAL STROKE TRAP: Methergine is CONTRAINDICATED in hypertension!'
    },
    masteryRule: 'OB Top 5: Supine Low BP = Left Side | Painless Bleed = No Vag Exam | Turtle Sign = McRoberts + Suprapubic | Mg Toxic = Ca Gluconate | HTN = NO Methergine!'
  },
  {
    id: 'lp-pr-47',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>high-yield pediatric & psychiatric comprehensive safety checks</mark> match accurately? <mark>Select all that apply.</mark>',
    cues: 'Peds + Psych Predictor Integrations | <mark>Epiglottitis = NO Tongue Blade! | Wilms Tumor = NO Belly Palpation! | Kawasaki = IVIG + Aspirin Exception (11-Mo Live Vaccine Wait!) | SSRI Early Energy ≠ Cured (Watch Suicide Weeks 1–2!) | Lithium + NSAIDs/Low-Salt = Toxic!</mark>',
    options: [
      { key: 'A', text: '<mark>Suspected Epiglottitis (drooling/tripod/stridor) → zero throat inspection/tongue blade; prep airway & IV antibiotics</mark>.' },
      { key: 'B', text: '<mark>Suspected Wilms Tumor flank mass → post "DO NOT PALPATE ABDOMEN" to protect tumor capsule</mark>.' },
      { key: 'C', text: '<mark>Depressed patient suddenly energetic/calm day 10 of SSRI → maintain heightened suicide check (energy precedes mood improvement!)</mark>' },
      { key: 'D', text: '<mark>Client on Lithium → steady normal sodium, 2–3 L water, avoid ibuprofen NSAIDs, watch coarse tremor/GI diarrhea</mark>.' },
      { key: 'E', text: 'Give children aspirin liberally for influenza A and chickenpox high fevers.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 core safeguards (A–D) prevent top peds & psych mortality traps! Aspirin in flu/varicella (E) triggers Reye syndrome.',
    distractorAudit: {
      A: 'Exact Peds Airway Rule: Hands off pharynx in epiglottitis.',
      B: 'Exact Peds Renal Rule: Zero belly palpation in Wilms.',
      C: 'Exact Psych Window: Energy returns weeks before hopelessness fades.',
      D: 'Exact Psych Pharm: Steady Na+ & zero NSAIDs on lithium.',
      E: 'Reye Syndrome Trap: Never aspirin in pediatric flu/varicella (Kawasaki is rare specialist exception!).'
    },
    masteryRule: 'No Tongue Blade = Epiglottitis | No Belly Touch = Wilms | No Aspirin = Kids Viral Fever | Watch Energy-Before-Mood = SSRIs | Steady Salt/No NSAID = Lithium!'
  },
  {
    id: 'lp-pr-48',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which actions demonstrate sound <mark>ETHICAL & INTERPROFESSIONAL LEADERSHIP</mark> when managing scarce ICU beds or sensitive end-of-life transitions? <mark>Select all that apply.</mark>',
    cues: 'Leadership & Ethics Practice | <mark>Objective Acuity Criteria (Justice), Hospice Focus = Comfort/Dignity When Cure Stops, Never Falsify Pain Med Waste (Witness Waste Immediately!), Support Whistleblower Chain-of-Command, Facilitate Family Goals-of-Care Huddles</mark>',
    options: [
      { key: 'A', text: '<mark>Witness wasted partial opioid vials at the exact time of administration with a licensed colleague (never save leftover morphine inside pocket or wait till end of shift!)</mark>' },
      { key: 'B', text: '<mark>Apply objective clinical acuity/benefit criteria fairly when prioritizing scarce ICU transfers (ethical principle of Justice)</mark>.' },
      { key: 'C', text: '<mark>Coordinate palliative care / hospice consults when invasive interventions fail to align with patient values, honoring comfort & symptom relief</mark>.' },
      { key: 'D', text: '<mark>Conduct brief closed-loop team debriefs ("Huddle/SBAR") after rapid responses or near-misses to strengthen unit safety</mark>.' },
      { key: 'E', text: 'Sign off narcotic waste unseen as a favor for a hurried coworker at 0700.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know DEA/Nursing accountability: <mark>NEVER witness narcotic waste unseen</mark> ("Oh I accidentally threw the vial away—just co-sign for me?")—you witness ONLY what you physically watch get wasted down the approved pharmaceutical sink/bin prior to administration!',
    distractorAudit: {
      A: 'DEA/Legal Mandate: Immediate real-time witnessed waste.',
      B: 'Ethical Justice: Fair objective clinical triage.',
      C: 'Compassionate Advocacy: Aligns care with patient goals.',
      D: 'High-Reliability Safety: Post-event huddles catch gaps.',
      E: 'License-Loss Error: Signing unseen narcotic waste enables diversion & falsifies federal records!'
    },
    masteryRule: 'Never Co-Sign Unseen Narcotic Waste! Apply Justice in Triage + Witness Real-Time Waste + Lead SBAR/Post-Code Safety Huddles!'
  },
  {
    id: 'lp-pr-49',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>clinical lab panic thresholds</mark> require immediate notification of the healthcare provider and rapid stabilization? <mark>Select all that apply.</mark>',
    cues: 'Critical Panic Lab Values | <mark>Potassium < 2.8 or > 6.0 | Sodium < 120 or > 160 | Calcium < 7.0 or > 12–13 | Platelets < 20,000 (Spontaneous Bleed!) | INR > 4.5–5.0 | Lactate ≥ 4.0 | Neutrophil ANC < 500 With Fever!</mark>',
    options: [
      { key: 'A', text: '<mark>Serum Potassium 6.4 mEq/L or 2.4 mEq/L</mark>.' },
      { key: 'B', text: '<mark>Platelets 14,000/mm³ (< 20k carries spontaneous intracranial hemorrhage risk → avoid rectal/IM/razor/flossing!)</mark>' },
      { key: 'C', text: '<mark>Warfarin INR 6.8 with epistaxis/coffee-ground emesis</mark>.' },
      { key: 'D', text: '<mark>Serum Lactate 5.2 mmol/L with MAP 58 mmHg</mark>.' },
      { key: 'E', text: 'Hemoglobin 13.8 g/dL, Potassium 4.1 mEq/L, and Sodium 139 mEq/L.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know exact panic thresholds cold! Below <mark>20,000 platelets</mark>, spontaneous brain/GI bleed kills—enforce strict bleeding precautions (<mark>soft/sponge oral swabs, electric razor, zero IM/rectal/suppositories/NSAIDs, hold gentle pressure ≥ 10 min on venipunctures</mark>) + transfuse platelets STAT!',
    distractorAudit: {
      A: 'Panic K+: Fatal arrhythmia zone.',
      B: 'Panic Platelets: < 20,000 spontaneous hemorrhage threat!',
      C: 'Panic Anticoagulation: INR 6.8 + active bleed → hold warfarin + IV Vitamin K + 4-Factor PCC!',
      D: 'Panic Perfusion: Lactate > 4 + MAP < 65 = sepsis bundle STAT!',
      E: 'Completely Normal: Hgb 13.8, K+ 4.1, Na+ 139.'
    },
    masteryRule: 'Panic Values to Call STAT: K+ < 2.8 / > 6.0 | Na+ < 120 | Plt < 20k | ANC < 500 + Fever | INR > 5 | Lactate ≥ 4!'
  },
  {
    id: 'lp-pr-50',
    domains: ['leadership-predictor'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which outcomes verify high-level <mark>NCJMM Clinical Judgment & Patient Safety Integration</mark> across an acute care shift? <mark>Select all that apply.</mark>',
    cues: 'NCJMM Shift Success Check | <mark>Urgent Red Flags Rescued Before Crash, Closed-Loop SBAR Read-Backs Verified, UAP/LPN Delegations Evaluated by RN, Zero Workaround Med Errors, Client Demonstrates Accurate Discharge Teach-Back</mark>',
    options: [
      { key: 'A', text: '<mark>Recognized early compensatory shock cues (HR climb, narrow pulse pressure, restlessness) before systolic hypotension crash</mark>.' },
      { key: 'B', text: '<mark>Performed closed-loop verbal/telephone order read-backs and verified high-alert medications via independent 2-RN check</mark>.' },
      { key: 'C', text: '<mark>Followed up personally to evaluate abnormal vital signs and glucose readings reported by delegated UAPs</mark>.' },
      { key: 'D', text: '<mark>Confirmed safe medication/self-care readiness using active patient "Teach-Back" prior to discharge</mark>.' },
      { key: 'E', text: 'Documented a handwritten note complaining about staffing ratios inside the patient’s permanent progress note.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Mastering all 6 NCJMM layers (<mark>Recognize Cues → Analyze Cues → Prioritize Hypotheses → Generate Solutions → Take Action → Evaluate Outcomes</mark>) means acting early on physiologic trends, evaluating every delegated task, executing closed-loop read-backs, confirming Teach-Back, and never cluttering the clinical medical record with internal staffing grievances (Option E)!',
    distractorAudit: {
      A: 'NCJMM Cue Recognition: Saves lives hours before hypotension.',
      B: 'ISMP High-Reliability: Read-backs + 2-RN checks cut fatal errors.',
      C: 'Delegation Ownership: RN always closes the evaluation loop.',
      D: 'Health Literacy Standard: Teach-Back ("Show me in your own words") proves comprehension.',
      E: 'Unprofessional Charting Error: Never chart unit staffing disputes inside a patient’s EHR!'
    },
    masteryRule: 'Shift Mastery = Early Cues → Prioritize ABC/Unstable → Delegate + Evaluate → Closed-Loop Read-Back → Patient Teach-Back → Clean Objective EHR!'
  }
];
