// Pharmacology Part 2 Question Bank (Endocrine, Anti-Infectives, CNS/Psychotropics, High-Alert IV Titrations & Antidotes)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_PHARM_2 = [
  // ==================== DOMAIN 24: pharm-endocrine (16 Single + 5 SATA = 21 new; +4 existing = 25 total) ====================
  {
    id: 'ph-en-01',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares morning <mark>NPH Insulin 18 units SubQ</mark> at 0700 for a client with type 2 diabetes. When will this intermediate-acting insulin <mark>peak</mark> and pose the highest daytime <mark>hypoglycemia trap</mark>?',
    cues: 'NPH Intermediate Kinetics | <mark>Onset 1–2h • Peak 4–12h (Afternoon Risk)</mark>',
    options: [
      { key: 'A', text: 'Within 15 minutes at breakfast.' },
      { key: 'B', text: '<mark>Approximately 4 to 12 hours after injection (mid-to-late afternoon ~1100–1700)</mark> — confirm lunch & afternoon snack adherence!' },
      { key: 'C', text: 'Exactly 24 hours later with zero distinct peak.' },
      { key: 'D', text: 'May safely be administered IV push in DKA.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember insulin peaks cleanly: <mark>Lispro/Aspart (30–90m)</mark>; <mark>Regular (2–4h — ONLY insulin safe for IV!)</mark>; <mark>NPH Cloudy (peak 4–12h, duration 16–24h)</mark>; <mark>Glargine/Detemir (NO significant peak, lasts ~24h)</mark>.',
    distractorAudit: {
      A: 'Rapid-Acting Trap: 15 min onset describes Lispro/Aspart.',
      B: 'Correct Kinetic Window: Midday/afternoon hypoglycemia strikes NPH recipients who skip lunch.',
      C: 'Basal Glargine Profile: Peakless 24h describes Glargine (Lantus).',
      D: 'Fatal Cloud Mistake: NEVER inject cloudy NPH IV — ONLY clear Regular Insulin goes IV!'
    },
    masteryRule: 'Insulin Peaks: Rapid 0.5–2h; Short (Regular — ONLY IV Insulin!) 2–4h; Intermediate (NPH Cloudy) 4–12h; Long (Glargine/Detemir — Never Mix!) Peakless!'
  },
  {
    id: 'ph-en-02',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client with <mark>hypothyroidism</mark> starting daily <mark>Levothyroxine (Synthroid) 75 mcg PO</mark>, which dosing rule prevents incomplete drug absorption and cardiac angina injury?',
    cues: 'Levothyroxine Teaching | <mark>Empty Stomach Morning • Ca/Fe Separate 4h • Lifelong</mark>',
    options: [
      { key: 'A', text: 'Take at bedtime alongside calcium Tums and ferrous sulfate vitamins.' },
      { key: 'B', text: '<mark>Take on an empty stomach with plain water 30–60 min before breakfast at the SAME time daily; separate Calcium, Iron, Sucralfate, or Antacids by ≥ 4 hours; continue lifelong</mark>, and report <mark>chest pain/palpitations/insomnia</mark>.' },
      { key: 'C', text: 'Stop immediately once fatigue resolves after 2 months.' },
      { key: 'D', text: 'Switch carelessly between different generic/brand manufacturers monthly without TSH checks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Food, calcium, iron, sucralfate, and PPIs block levothyroxine absorption sharply; full effect takes 4–6 weeks; lifelong daily dosing at consistent morning hour avoids erratic TSH swings, while angina/tachycardia signal overdose!',
    distractorAudit: {
      A: 'Malabsorption Error: Calcium/iron/antacids bind levothyroxine cleanly into stool.',
      B: 'Correct Bundle: Morning fasting + 4h mineral spacing + lifelong consistency + hyperthyroid overdose cues.',
      C: 'Myxedema Relapse: Stopping causes severe fatigue, coldness, and coma.',
      D: 'Narrow TI Brand Rule: Maintain same manufacturer when possible (re-check TSH if changed).'
    },
    masteryRule: 'Levothyroxine = Empty Stomach Morning w/ Plain Water (4h Away From Calcium/Iron/Antacids) + Lifelong + Report Chest Pain/Tachycardia (Overdose!).'
  },
  {
    id: 'ph-en-03',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult taking <mark>Glipizide (second-generation Sulfonylurea)</mark> for type 2 diabetes picks up an evening cocktail at a restaurant after skipping afternoon snacks. Why is <mark>Glipizide / Glyburide</mark> uniquely hazardous with alcohol, <mark>sulfa allergies</mark>, and <mark>renal failure</mark>?',
    cues: 'Sulfonylurea Traps | <mark>Profound Hypoglycemia • Alcohol Flush • Sulfa Cross-Sensitivity</mark>',
    options: [
      { key: 'A', text: 'Sulfonylureas never cause hypoglycemia regardless of fasting.' },
      { key: 'B', text: '<mark>Sulfonylureas stimulate pancreatic beta cells continuously even during low blood sugar (severe prolonged hypoglycemia!), cause disulfiram-like flushing with alcohol, and cross-react in severe sulfa allergies</mark>.' },
      { key: 'C', text: 'Sulfonylureas exclusively treat Type 1 Diabetes.' },
      { key: 'D', text: 'Always administer sulfonylureas right before bedtime without dinner.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Glipizide/Glimepiride/Glyburide</mark> force beta-cell insulin exocytosis regardless of glucose levels (high <mark>hypoglycemia</mark> especially in elderly/CKD—avoid Glyburide in renal impairment!), trigger disulfiram alcohol flush, and share sulfonamide structure.',
    distractorAudit: {
      A: 'Deadly Myth: Sulfonylureas and Insulin are the top oral/SubQ drivers of severe ER hypoglycemia!',
      B: 'Correct Safety Profile: Take 30 min pre-breakfast WITH meal guarantee + ban alcohol + screen sulfa allergy.',
      C: 'No Beta Cells Left: Type 1 DM lacks pancreatic beta cells—oral sulfonylureas completely fail in T1DM.',
      D: 'Nocturnal Hypoglycemia Risk: Take 30m before breakfast/first meal.'
    },
    masteryRule: 'Sulfonylureas ("Glip-/Glim-/Glyb-") = Force Insulin Out → High Hypoglycemia Risk + Disulfiram Alcohol Reaction + Screen Sulfa Allergy + Take 30m Before Food!'
  },
  {
    id: 'ph-en-04',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>non-insulin Type 2 diabetes agent</mark> carries a documented risk of <mark>Fournier gangrene / genital mycotic yeast infections, euglycemic DKA, dehydration hypotension, and improved HF survival</mark> via renal glucose excretion (<mark>SGLT2 inhibitor</mark>)?',
    cues: 'SGLT2 Inhibitor ("-flozin") Profile | <mark>Empagliflozin / Canagliflozin / Dapagliflozin</mark>',
    options: [
      { key: 'A', text: 'Pioglitazone (TZD)' },
      { key: 'B', text: '<mark>Empagliflozin (Jardiance) — SGLT2 inhibitor</mark> excreting excess glucose in urine (watch UTIs, yeast infections, orthostatic volume depletion, and perineal Fournier pain/swelling!)' },
      { key: 'C', text: 'Acarbose (alpha-glucosidase inhibitor)' },
      { key: 'D', text: 'Sitagliptin (DPP-4 inhibitor)' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>"-flozins" (Empagliflozin, Dapagliflozin, Canagliflozin)</mark> block renal proximal SGLT2 glucose reabsorption, flushing sugar & osmotic fluid into urine—lowering weight, BP, and HF mortality, while feeding urinary bacterial/fungal <mark>UTIs/yeast</mark> and risking perineal necrotizing infection!',
    distractorAudit: {
      A: 'Heart Failure Trap: Thiazolidinediones (Pioglitazone/Rosiglitazone) retain sodium/fluid causing BLACK-BOX CHF pulmonary edema and fractures!',
      B: 'Correct Class Profile: Watch genital yeast/UTIs, hydration hypotension, and Fournier gangrene red flags.',
      C: 'GI Gas Drug: Acarbose ("take with first bite of meal!") slows carb breakdown causing flatulence/diarrhea—treat any low BG w/ pure DEXTROSE/glucose tabs, never table sugar sucrose!',
      D: 'Pancreatitis/Joint Watch: DPP-4 "-gliptins" trigger rare severe pancreatitis/joint pain.'
    },
    masteryRule: 'SGLT2 ("-flozin") = Pee Out Sugar (Good for Heart/Kidney; Watch Yeast/UTI/Dehydration/Fournier!); TZD ("-glitazone") = Retains Fluid (BAN in HF + Bladder Cancer/Fractures!).'
  },
  {
    id: 'ph-en-05',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client taking chronic high-dose oral <mark>Prednisone 40 mg daily</mark> for severe Crohn’s flare runs low on refills and abruptly stops pills on Friday. Within 48 hours, weakness, nausea, hypoglycemia, and BP 80/48 mmHg appear. Why MUST systemic corticosteroids NEVER be stopped suddenly?',
    cues: 'HPA Axis Adrenal Suppression | <mark>Chronic Steroid Taper Mandate</mark>',
    options: [
      { key: 'A', text: 'Sudden stopping causes permanent Graves hyperthyroidism.' },
      { key: 'B', text: '<mark>Exogenous steroids shut down pituitary ACTH and atrophy adrenal cortex cortisol production (<mark>HPA axis suppression</mark>); abrupt cessation precipitates fatal acute <mark>Addisonian Adrenal Crisis</mark></mark> — ALWAYS taper gradually!' },
      { key: 'C', text: 'Steroids drop blood glucose and boost wound collagen dangerously when stopped.' },
      { key: 'D', text: 'Only topical 1% hydrocortisone cream carries systemic adrenal crisis risk.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Systemic steroids taken > 7–14 days suppress native cortisol; tapering slowly allows adrenal glands to wake back up—AND any major surgery/trauma requires temporary <mark>"stress-dose" extra IV hydrocortisone</mark>!',
    distractorAudit: {
      A: 'Wrong Gland: Suppresses adrenal HPA cortex, not thyroid.',
      B: 'Correct Physiology: Taper slowly + double/stress-dose during severe infection/OR + monitor hyperglycemia, GI ulcers, infection, osteoporosis, cataracts.',
      C: 'Opposite Active Effect: Active steroids raise BG and thin skin/delay wound healing.',
      D: 'Route Confusion: High oral/IV systemic doses drive profound HPA suppression.'
    },
    masteryRule: 'Systemic Glucocorticoids ("-sone" / "-olone") = ALWAYS Taper Slowly (Never Abrupt → Adrenal Crisis!), Give Morning w/ Food (Mimic Natural Cortisol & Shield Stomach), Watch Sugar ↑ / Infection / K+ ↓!'
  },
  {
    id: 'ph-en-06',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which client started on a <mark>GLP-1 receptor agonist (Semaglutide / Liraglutide / Dulaglutide)</mark> requires <mark>immediate cessation</mark> and emergency clinical workup?',
    cues: 'GLP-1 Agonist Red Alerts | <mark>Severe Epigastric Back Pain • Medullary Thyroid Tumor Ban</mark>',
    options: [
      { key: 'A', text: 'Client losing 2 lb safely per month with mild early satiety nausea.' },
      { key: 'B', text: '<mark>Client developing sudden excruciating boring midepigastric pain radiating straight through to the back with relentless vomiting (Acute Pancreatitis) OR history of Medullary Thyroid Carcinoma (MEN-2)</mark>.' },
      { key: 'C', text: 'Client taking once-weekly SubQ abdominal injection cleanly on Sundays.' },
      { key: 'D', text: 'Client’s HbA1c falling nicely from 8.4% down to 6.8%.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>GLP-1 agonists ("-glutide")</mark> delay gastric emptying (warning: hold pre-op per ASA anesthesia aspiration guidelines!) causing manageable early mild fullness—HOWEVER, acute severe <mark>pancreatitis pain</mark> demands instant permanent stop, and personal/family <mark>Medullary Thyroid Cancer / MEN-2</mark> is a strict Black-Box contraindication!',
    distractorAudit: {
      A: 'Expected Side Effect: Mild satiety/nausea eases via small low-fat meals.',
      B: 'Correct Black-Box Alert: Acute pancreatitis & thyroid C-cell tumor risk.',
      C: 'Correct Routine: Weekly SubQ adherence.',
      D: 'Desired Efficacy: HbA1c target met cleanly.'
    },
    masteryRule: 'GLP-1 ("-glutide") Alerts = Stop Immediately for Severe Back/Epigastric Pain (Pancreatitis!), Contraindicated in Medullary Thyroid Cancer / MEN-2 + Hold Pre-Surgery (Delayed Gastric Emptying Aspiration Risk!).'
  },
  {
    id: 'ph-en-07',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Before administering <mark>Acarbose (alpha-glucosidase inhibitor)</mark> prescribed to blunt post-meal carbohydrate glucose spikes, what unique <mark>hypoglycemia rescue trap</mark> applies if the client simultaneously takes insulin or sulfonylurea and crashes to BG 52 mg/dL?',
    cues: 'Acarbose + Hypoglycemia Trap | <mark>Sucrose Can’t Break Down → Must Use Pure Glucose/Dextrose!</mark>',
    options: [
      { key: 'A', text: 'Give a candy spoon of cane table sugar (sucrose) only—works instantaneously.' },
      { key: 'B', text: '<mark>Acarbose blocks intestinal digestion of complex starches and table sugar (sucrose); treat hypoglycemia strictly using PURE GLUCOSE/DEXTROSE tablets/gel, milk (lactose), or IV D50W</mark> (and take Acarbose WITH very first bite of meal!).' },
      { key: 'C', text: 'Take acarbose 2 hours after eating dinner.' },
      { key: 'D', text: 'Expect complete constipation without any flatulence.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acarbose blocks brush-border sucrase enzymes—table sugar (sucrose) sits unabsorbed! Rescue low BG exclusively with <mark>pure glucose/dextrose tabs, gel, milk, or IV D50</mark> while monitoring GI gas and liver transaminases.',
    distractorAudit: {
      A: 'Fatal Failure: Sucrose needs blocked sucrase enzymes to absorb.',
      B: 'Correct Mechanism & Rescue: Pure monosaccharide glucose/dextrose bypasses enzyme block cleanly.',
      C: 'Timing Failure: Must mix with first bite of meal.',
      D: 'Opposite Side Effect: Undigested carbs ferment into heavy gas/flatulence/diarrhea.'
    },
    masteryRule: 'Acarbose = Take With FIRST Bite of Meal; Rescue Low BG ONLY With Pure Glucose/Dextrose or Milk (Table Sugar/Juice Fails!).'
  },
  {
    id: 'ph-en-08',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>central Diabetes Insipidus</mark> begins <mark>Desmopressin (DDAVP) intranasal spray</mark>. Which serious electrolyte complication signals that the prescribed dose is <mark>EXCESSIVE ("Water Intoxication")</mark>?',
    cues: 'Desmopressin Overdose Alert | <mark>Too Much ADH = Iatrogenic SIADH</mark>',
    options: [
      { key: 'A', text: 'Serum sodium rising to 154 mEq/L with 500 mL/hr output.' },
      { key: 'B', text: '<mark>Sudden drop in urine output (< 30 mL/hr), weight gain > 2 lb/day, pounding headache, nausea, drowsiness, and serum Sodium falling < 130 mEq/L</mark>.' },
      { key: 'C', text: 'Urine specific gravity stabilizing smoothly at 1.012.' },
      { key: 'D', text: 'Decreased excessive nighttime urination.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Too much exogenous ADH (Desmopressin) swings Diabetes Insipidus completely over to iatrogenic <mark>SIADH fluid overload and hyponatremic cerebral edema</mark>—monitor daily weight, hourly I&O, specific gravity, headache, and Na+!',
    distractorAudit: {
      A: 'Under-Dosed DI: Still losing excessive dilute urine and dehydrating.',
      B: 'Correct Overdose Recognition: Oliguria + weight spike + ↓Na+ + headache = Water Intoxication → hold DDAVP & notify MD.',
      C: 'Ideal Goal: Restored normal concentrating range.',
      D: 'Desired Improvement: Nocturia resolves safely.'
    },
    masteryRule: 'Desmopressin (DDAVP) Overdose Turns DI Into SIADH → Watch Headache, Weight Gain, Low UOP & ↓Na+ < 135 (Clear Nasal Congestion Before Nasal Spray!).'
  },
  {
    id: 'ph-en-09',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client taking <mark>Fludrocortisone (Florinef — mineralocorticoid)</mark> alongside Hydrocortisone for primary <mark>Addison disease</mark>, which daily symptom signals <mark>mineralocorticoid EXCESS requiring dose adjustment</mark>?',
    cues: 'Addison Mineralocorticoid Replacement | <mark>Too Much Aldosterone → HTN, Edema, Low K+</mark>',
    options: [
      { key: 'A', text: 'Orthostatic dizziness with BP 84/50.' },
      { key: 'B', text: '<mark>Rapid weight gain, ankle swelling/crackles, elevated BP 162/96, and hypokalemia (K+ 3.0 mEq/L)</mark>.' },
      { key: 'C', text: 'Normal stable energy and BP 118/74.' },
      { key: 'D', text: 'Serum potassium 6.1 mEq/L.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Fludrocortisone mimics <mark>aldosterone (saves Na+ & Water, wastes K+)</mark>: insufficient dose leaves Addison low BP/hyponatremia/high K+, while <mark>excess dose triggers hyperaldosteronism (HTN, edema, rapid weight gain, hypokalemia!)</mark>. Remind client NEVER stop meds during illness—stress calls for higher dose!',
    distractorAudit: {
      A: 'Under-Dosed Signal: Still hypotensive lacking aldosterone support.',
      B: 'Correct Toxicity Alert: Aldosterone excess fluid/Na+ retention + K+ wasting.',
      C: 'Balanced Baseline: Target wellness.',
      D: 'Under-Dosed Addison Crisis: High K+ means aldosterone still deficient.'
    },
    masteryRule: 'Addison Lifelong Dual Care = Hydrocortisone (Stress-Dose During Fever/Surgery!) + Fludrocortisone (Monitor BP/Weight ↑ & K+ ↓ for Overdose) + Wear Medical Alert ID!'
  },
  {
    id: 'ph-en-10',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>Lugol Solution / Strong Potassium Iodine (SSKI)</mark> nursing safety rule protects a surgical Graves client prepping for subtotal thyroidectomy?',
    cues: 'Pre-Op Thyroid Iodine Shrinkage | <mark>SSKI Through Straw • Stain Prevention • Post-PTU Rule</mark>',
    options: [
      { key: 'A', text: 'Give iodine completely by itself BEFORE starting any antithyroid PTU/methimazole during storm.' },
      { key: 'B', text: '<mark>Dilute drops in fruit juice/milk drinking through a STRAW (masks metallic brass taste & prevents teeth staining)</mark>, verify allergy/post-PTU timing (10–14 days pre-op to shrink thyroid vascularity), and report <mark>iodism</mark> (brassy taste, sore gums, rash).' },
      { key: 'C', text: 'Give straight undiluted onto open gums before bedtime.' },
      { key: 'D', text: 'Use solely as lifelong thyroid hormone replacement.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'SSKI/Lugol inhibits thyroid hormone release rapidly (given ≥ 1h AFTER PTU during storm!) and involutes vascular spongy glands pre-thyroidectomy to cut operative bleeding; sipping diluted juice via <mark>straw</mark> shields teeth and gastric mucosa!',
    distractorAudit: {
      A: 'Hormone Surge Trap: Unblocked iodine feeds fresh T3/T4 synthesis if given prior to PTU/methimazole!',
      B: 'Correct Administration: Diluted in juice via straw + check brassy iodism toxicity.',
      C: 'Mucosal Corrosion & Stain: Concentrated iodine burns throat and stains teeth brown.',
      D: 'Short-Term Only: Iodine escape phenomenon limits long-term maintenance.'
    },
    masteryRule: 'Lugol / SSKI Iodine = Shrinks Pre-Op Thyroid Vascularity; Storm Rule = PTU FIRST → Iodine ≥ 1 Hr LATER; Dilute in Juice/Milk w/ Straw!'
  },
  {
    id: 'ph-en-11',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older client taking <mark>Pioglitazone (Actos — Thiazolidinedione)</mark> for type 2 diabetes returns after 6 weeks reporting <mark>swollen feet, 5-lb weight gain, and shortness of breath when lying flat</mark>. What caused these cues?',
    cues: 'TZD Black-Box Cardiac Failure | <mark>Fluid Retention Exacerbating Heart Failure</mark>',
    options: [
      { key: 'A', text: 'Acute hypoglycemia resolving cleanly with crackers.' },
      { key: 'B', text: '<mark>TZD-induced renal sodium and fluid retention precipitating decompensated heart failure</mark> — hold pioglitazone immediately and contact provider (plus check LFTs, fractures, bladder cancer warning!).' },
      { key: 'C', text: 'Desirable muscle mass expansion.' },
      { key: 'D', text: 'Acute thyroid storm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Thiazolidinediones ("-glitazones")</mark> carry an FDA Black-Box Warning for causing or worsening <mark>congestive heart failure</mark> via fluid retention alongside elevated fractures in women and rare hepatotoxicity/bladder cancer.',
    distractorAudit: {
      A: 'Mismatch: TZDs alone rarely cause hypoglycemia.',
      B: 'Correct Black-Box Recognition: Dyspnea + edema + rapid weight gain on Actos = HF emergency stop!',
      C: 'Fatal Delay: Rapid 5-lb orthopnea gain is lung/peripheral fluid overload, never healthy muscle.',
      D: 'Wrong Organ.'
    },
    masteryRule: 'Pioglitazone ("-glitazone") = FDA Black-Box Heart Failure Overload Warning (Watch Orthopnea/Edema/Weight Gain!) + Avoid Active Liver Disease & Track Fractures!'
  },
  {
    id: 'ph-en-12',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Administering <mark>Salmon Calcitonin nasal spray or SubQ injection</mark> OR <mark>Cinacalcet (Sensipar)</mark> for hypercalcemia/Paget bone pain or secondary hyperparathyroidism, which immediate nursing check keeps calcium safely balanced?',
    cues: 'Calcium-Lowering Endocrinology | <mark>Hypocalcemic Tetany Watch + Alternate Nostrils</mark>',
    options: [
      { key: 'A', text: 'Give high-dose oral vitamin D simultaneously to block drug completely.' },
      { key: 'B', text: '<mark>Alternate nostrils daily for Calcitonin nasal spray, inspect nasal mucosa for ulceration, monitor serum Calcium for abrupt rebound hypocalcemia (Chvostek/Trousseau/tetany), and keep emergency parenteral Calcium Gluconate accessible</mark>.' },
      { key: 'C', text: 'Never prime the nasal calcitonin pump before very first use.' },
      { key: 'D', text: 'Skip skin-test/allergy check completely even with severe salmon fish anaphylaxis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Salmon calcitonin rapidly lowers serum Ca2+ (risking hypocalcemia tetany!) and triggers allergic reactions in severe fish-protein allergies; alternate nostrils daily and prime new refrigerated pumps gently at room temp.',
    distractorAudit: {
      A: 'Counterproductive Regimen: Wait until hypocalcemia requires correction.',
      B: 'Correct Protocol: Alternate nostrils + nasal exam + hypocalcemia tetany check + fish allergy screen.',
      C: 'Dose Failure: Unprimed pump sprays empty air.',
      D: 'Allergy Trap: Derived from synthetic salmon calcitonin protein—screen allergies cleanly!'
    },
    masteryRule: 'Calcitonin-Salmon = Lowers Ca2+ Fast (Paget/Osteoporosis/Hypercalcemia) → Alternate Nostrils Daily, Screen Salmon Allergy, Watch Low-Ca Tetany!'
  },
  {
    id: 'ph-en-13',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Evaluating a client taking <mark>Metformin (biguanide) 1,000 mg BID</mark> at outpatient follow-up, which finding confirms safe effective baseline care vs. rare <mark>Metformin-Associated Lactic Acidosis (MALA)</mark> warning?',
    cues: 'Metformin Vigilance | <mark>Alcohol Binge • Contrast AKI • Renal Cr > 1.4/1.5 Hold</mark>',
    options: [
      { key: 'A', text: 'Combine heavy weekend binge drinking freely while taking metformin.' },
      { key: 'B', text: '<mark>Warn client to report sudden extreme muscle pain, malaise, rapid deep breathing (Kussmaul hyperventilation), severe abdominal nausea, or dizziness immediately (MALA lactic acidosis); take WITH meals for GI mild diarrhea ease, track Vitamin B12/renal eGFR, and strictly avoid binge alcohol</mark>.' },
      { key: 'C', text: 'Expect frequent severe overnight hypoglycemia comas when metformin is used monotherapy.' },
      { key: 'D', text: 'Continue metformin aggressively whenever eGFR plunges to 18 mL/min.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Metformin</mark> decreases hepatic gluconeogenesis cleanly WITHOUT causing weight gain or hypoglycemia as monotherapy! Danger strikes ONLY when <mark>renal failure (eGFR < 30 / IV contrast), sepsis hypoxia, liver failure, or binge alcohol</mark> triggers fatal <mark>lactic acidosis</mark>.',
    distractorAudit: {
      A: 'Fatal Synergy: Alcohol + Metformin blocks lactate clearance into deadly acidosis.',
      B: 'Correct Safety Profile: GI with-meal comfort + alcohol/contrast/renal holds + early acidosis cues.',
      C: 'Mechanism Clarity: Metformin monotherapy virtually NEVER causes hypoglycemia.',
      D: 'FDA Contraindication: Metformin is BANNED at eGFR < 30 mL/min!'
    },
    masteryRule: 'Metformin = First-Line T2DM (No Weight Gain, Zero Monotherapy Hypoglycemia, Take w/ Meals!) → Hold at eGFR < 30 / 48h IV Contrast / Sepsis / Alcohol (Watch MALA Lactic Acidosis!).'
  },
  {
    id: 'ph-en-14',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>basal long-acting insulin (Glargine / Lantus or Detemir / Levemir)</mark> preparation mistake creates an immediate dangerous erratic insulin bolus peak?',
    cues: 'Basal Insulin Preparation Law | <mark>Clear Appearance + Zero Syringe Mixing</mark>',
    options: [
      { key: 'A', text: 'Administering at the same consistent evening hour once daily using its own dedicated needle.' },
      { key: 'B', text: '<mark>Drawing insulin Glargine together inside the SAME syringe as Lispro or Regular insulin (acidic glargine precipitates/clouds unpredictably!), OR injecting cloudy-looking glargine</mark>.' },
      { key: 'C', text: 'Rolling NPH gently rather than shaking vigorously.' },
      { key: 'D', text: 'Injecting basal Glargine SubQ cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Insulin <mark>glargine</mark> is formulated at acidic pH 4 so it micro-precipitates slowly inside neutral subcutaneous fat for a 24h peakless release; mixing it with neutral Regular/Lispro ruins pH kinetics unpredictably. Glargine MUST ALWAYS stay <mark>crystal clear</mark> and inject ALONE!',
    distractorAudit: {
      A: 'Safe Routine: Exact daily basal time without mixing.',
      B: 'Correct Error Caught: NEVER mix Glargine/Detemir/Degludec with ANY other insulin, and discard if cloudy!',
      C: 'Proper NPH Care: NPH is cloudy and mixes safely AFTER clear Regular.',
      D: 'Correct Route: Subcutaneous ONLY (never IV!).'
    },
    masteryRule: 'Glargine (Lantus) / Detemir = ALWAYS Crystal Clear, NEVER Mix in Syringe With ANY Insulin, NEVER Give IV, Peakless ~24 Hr Coverage!'
  },
  {
    id: 'ph-en-15',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client diagnosed with <mark>pituitary gigantism/acromegaly</mark> or <mark>bleeding esophageal varices</mark> receives subcutaneous or continuous IV <mark>Octreotide (Sandostatin — somatostatin analog)</mark>. Which side effects require cardiac and metabolic checking?',
    cues: 'Octreotide Endocrine Effects | <mark>Gallstones • Glucose Swings • Sinus Bradycardia</mark>',
    options: [
      { key: 'A', text: 'Massive tachycardia and hyperthyroidism.' },
      { key: 'B', text: '<mark>Cholelithiasis (gallstones from slowed gallbladder emptying), mild sinus bradycardia, abdominal fat malabsorption steatorrhea, and fluctuating hypo/hyperglycemia</mark>.' },
      { key: 'C', text: 'Sudden severe Cushing striae.' },
      { key: 'D', text: 'Severe hemorrhagic bladder stones.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Somatostatin analog <mark>octreotide</mark> inhibits growth hormone, glucagon, insulin, and CCK gallbladder squeeze—producing <mark>gallstones, GI loose stools, glucose swings, and cardiac bradycardia/conduction slowing</mark>.',
    distractorAudit: {
      A: 'Opposite HR: Octreotide causes bradycardia/conduction blocks, not tachycardia.',
      B: 'Correct Monitoring: Watch ECG HR, blood glucose, and RUQ biliary colic/gallstones.',
      C: 'Wrong Axis: Somatostatin does not stimulate cortisol excess.',
      D: 'Organ Error: Affects biliary gallbladder stones, not renal cystitis.'
    },
    masteryRule: 'Octreotide (Acromegaly / Variceal Bleed / Carcinoid) = Watch Gallstones (Cholelithiasis), Sinus Bradycardia, and Glucose Fluctuations!'
  },
  {
    id: 'ph-en-16',
    domains: ['pharm-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older adult taking chronic daily <mark>Prednisone</mark> develops worsening blurry vision, burning epigastric hunger pain relieved poorly, and elevated blood pressure. Which prophylactic <mark>co-prescriptions/preventive screenings</mark> commonly accompany chronic oral steroid regimens?',
    cues: 'Chronic Steroid Prophylaxis | <mark>Stomach Acid Shield + Bone Protection + Eye Exams</mark>',
    options: [
      { key: 'A', text: 'High-dose nightly aspirin + salt tablets.' },
      { key: 'B', text: '<mark>PPI/H2 gastric ulcer protection (take steroids WITH meals), Calcium + Vitamin D + DEXA bone scans/weight-bearing walking, regular eye exams (cataracts/glaucoma), and low-sodium/high-potassium balanced diet</mark>.' },
      { key: 'C', text: 'Routine live virus shingles vaccine (Zostavax) without consulting.' },
      { key: 'D', text: 'Strict zero-potassium banana ban.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Chronic systemic corticosteroids damage gastric mucosa (<mark>take w/ food + PPI</mark>), thin trabecular bone (<mark>osteoporosis → Ca/Vit D/DEXA</mark>), spike <mark>IOP/cataracts</mark>, retain Na+/water (<mark>low-Na</mark>), waste <mark>K+</mark>, and suppress immunity (<mark>avoid live vaccines & crowds</mark>).',
    distractorAudit: {
      A: 'Ulcer Rupture + Edema: ASA + steroids multiply GI bleed exponentially!',
      B: 'Correct Comprehensive Shield: Protects stomach, bones, eyes, electrolytes, and blood pressure.',
      C: 'Disseminated Infection Risk: High systemic steroid doses ban live vaccines.',
      D: 'Opposite Electrolyte: Steroids WASTE potassium (monitor ↓K+!).'
    },
    masteryRule: 'Chronic Systemic Steroids = Give w/ Food (+ PPI), Monitor Blood Sugar & K+ ↓, DEXA + Ca/Vit D (Bones), Eye Exam (Glaucoma/Cataracts), No Live Vaccines, TAPER Never Stop Abrupt!'
  },
  {
    id: 'ph-en-17',
    domains: ['pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized clients require <mark>immediate stress-dose extra IV hydrocortisone</mark> rather than routine baseline oral maintenance doses? (Select all that apply.)',
    cues: 'Adrenal Crisis Prevention | <mark>Chronic Steroid / Addison Patients Facing Acute Physiologic Stress</mark>',
    options: [
      { key: 'A', text: 'Addison disease client presenting with <mark>severe community-acquired pneumonia and fever 39.2°C</mark>.' },
      { key: 'B', text: 'Client taking prednisone 20 mg daily for lupus for 2 years scheduled for <mark>major open abdominal emergency surgery</mark>.' },
      { key: 'C', text: 'Adrenal-insufficiency client experiencing <mark>persistent vomiting unable to keep oral hydrocortisone pills down</mark>.' },
      { key: 'D', text: 'Healthy client taking a 3-day mild topical hydrocortisone 0.5% cream for mosquito bites.' },
      { key: 'E', text: 'Client with HPA axis suppression involved in an acute traumatic femur fracture.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Healthy adrenals surge 3–10× cortisol during sepsis, fever, trauma, or major surgery; clients with Addison disease or chronic oral steroid HPA suppression CANNOT surge cortisol internally and crash into fatal shock unless given urgent parenteral stress dosing!',
    distractorAudit: {
      A: 'Correct Need: Acute sepsis/fever demands 2–3× steroid increase.',
      B: 'Correct Need: Surgical trauma demands IV perioperative hydrocortisone.',
      C: 'Correct Need: Vomiting prevents oral tablet absorption—switch STAT to parenteral IV/IM hydrocortisone!',
      D: 'Zero HPA Risk: Mild short topical cream does not suppress adrenals.',
      E: 'Correct Need: Trauma precipitates shock without stress-dose steroids.'
    },
    masteryRule: 'Addison / Chronic Steroid Rule = Infection, Fever, Trauma, Surgery, or Intractable Vomiting → Urgent Parenteral Stress-Dose Hydrocortisone!'
  },
  {
    id: 'ph-en-18',
    domains: ['pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>Insulin Safety Errors</mark> must nurses prevent continuously across acute hospital wards? (Select all that apply.)',
    cues: 'High-Alert Insulin Safeguards | <mark>Syringe Unit Scales • Pump Priming • Overlap Rule</mark>',
    options: [
      { key: 'A', text: 'Draw insulin ONLY inside a calibrated <mark>U-100 insulin syringe</mark> (measuring in Units, NEVER mL tuberculin syringe!) and confirm with a second RN.' },
      { key: 'B', text: 'Never inject <mark>rapid-acting Lispro/Aspart</mark> unless meal tray is verified present OR client is actually eating.' },
      { key: 'C', text: 'In DKA transition, administer the FIRST <mark>SubQ basal insulin dose 1–2 hours BEFORE turning OFF the IV Regular insulin drip</mark> so rebound ketoacidosis doesn’t erupt!' },
      { key: 'D', text: 'Prime new IV Regular insulin tubing by flushing 20–50 mL insulin mixture cleanly through plastic line (saturates PVC insulin plastic binding sites) before connecting.' },
      { key: 'E', text: 'Abbreviate "10 units" as "10 U" cleanly in handwritten paper notes.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Insulin units require dedicated U-100 syringes + 2-RN checks; IV insulin half-life is ~5 minutes so SubQ basal MUST overlap 1–2h BEFORE stopping DKA drip; prime tubing so first doses don’t adsorb onto plastic; NEVER write "U" (reads as 0 → 100 units!) — write full word "units"!',
    distractorAudit: {
      A: 'Correct Mandate: Prevents 10x tuberculin syringe disaster.',
      B: 'Correct Meal Rule: Prevents 15-min fasting crash.',
      C: 'Correct ICU DKA Overlap Rule: IV insulin vanishes in minutes—overlap SubQ 1–2h!',
      D: 'Correct PVC Saturation: Flushes plastic binding sites ensuring true rate reaches patient.',
      E: 'TJC Banned Trap: Writing "U" turns 10U into 100 units—always spell out "units"!'
    },
    masteryRule: 'Insulin Law: Never Write "U" (Spell "units"), Dedicated U-100 Syringe + 2-RN Check, Food In Room Before Rapid Lispro, Overlap SubQ 1–2h Before Stopping DKA Drip!'
  },
  {
    id: 'ph-en-19',
    domains: ['pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which medication adjustments are mandatory if a pregnant client develops <mark>Gestational Diabetes (GDM)</mark> or chronic <mark>Hypothyroidism / Hyperthyroidism</mark> during gestation? (Select all that apply.)',
    cues: 'Pregnancy Endocrine Safety | <mark>Insulin Safe • PTU vs Methimazole Trimester • ↑Levothyroxine</mark>',
    options: [
      { key: 'A', text: '<mark>Insulin</mark> is the gold-standard first-line medication for Gestational Diabetes because insulin does NOT cross the placental barrier.' },
      { key: 'B', text: '<mark>Levothyroxine dose typically INCREASES (~25–30%)</mark> during early pregnancy to protect fetal neurological brain development (safe across all trimesters!).' },
      { key: 'C', text: 'Avoid oral radioactive <mark>Iodine-131</mark> strictly throughout pregnancy/lactation (destroys fetal thyroid gland permanently!).' },
      { key: 'D', text: 'In 1st-trimester hyperthyroidism, <mark>PTU is traditionally preferred</mark> (less embryopathy) switching to Methimazole in 2nd/3rd trimesters (less maternal liver toxicity).' },
      { key: 'E', text: 'Start Lisinopril immediately in pregnancy to prevent GDM kidney protein.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Insulin stays outside placental circulation safely; hypothyroid pregnancy demands prompt levothyroxine dose increases for fetal brain development; I-131 destroys fetal thyroid; PTU (1st trimester) / Methimazole (2nd–3rd) manage Graves; ACE inhibitors kill fetal kidneys!',
    distractorAudit: {
      A: 'Correct Gold Standard: Safe placental exclusion.',
      B: 'Correct Obstetric Endocrine: Hypothyroid mothers need HIGHER levothyroxine during pregnancy!',
      C: 'Correct Contraindication: Verify negative pregnancy test prior to I-131.',
      D: 'Correct Trimester Switch: Balances teratogenic risk vs maternal hepatotoxicity.',
      E: 'Fatal Fetal Renal Failure: ACEi/ARB strictly contraindicated in ALL pregnancy trimesters!'
    },
    masteryRule: 'Pregnancy Endocrine = Insulin First-Line GDM, INCREASE Levothyroxine (Safe!), NO I-131, PTU (Tri 1) → Methimazole (Tri 2–3), NO ACEi/ARBs!'
  },
  {
    id: 'ph-en-20',
    domains: ['pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>clinical findings</mark> verify therapeutic improvement during treatment of <mark>Hypothyroidism (Levothyroxine)</mark> vs. <mark>Hyperthyroidism (Methimazole / PTU)</mark>? (Select all that apply.)',
    cues: 'Thyroid Therapy Evaluation | <mark>Normalized Basal Metabolic Cues & TSH/T4</mark>',
    options: [
      { key: 'A', text: 'Hypothyroid client on Levothyroxine: resting HR climbs from 50 to <mark>72 bpm</mark>, constipation/cold intolerance resolve, energy improves, and TSH normalizes down into 0.4–4.0 mIU/L.' },
      { key: 'B', text: 'Hyperthyroid client on Methimazole: trembling ceases, <mark>weight stabilizes/regains gently</mark>, heat intolerance clears, and HR slows from 134 down to 78 bpm.' },
      { key: 'C', text: 'Hypothyroid client develops HR 138, atrial fibrillation, chest angina, and insomnia (signals <mark>Levothyroxine overdose toxicity</mark> requiring hold/MD notification!).' },
      { key: 'D', text: 'Expect serum TSH normalization completely within 24 hours of pill #1.' },
      { key: 'E', text: 'Notify provider immediately if sore throat/fever erupts during Methimazole/PTU.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Levothyroxine restores HR, bowel motility, warmth, and energy slowly over 4–8 weeks (tachycardia/AFib/angina signals overdose); antithyroids normalize tachycardia/tremor/weight cleanly unless rare agranulocytosis fever/sore throat erupts.',
    distractorAudit: {
      A: 'Correct Hypothyroid Outcome: Normal metabolic recovery.',
      B: 'Correct Hyperthyroid Outcome: Slowed sympathetic hypermetabolism.',
      C: 'Correct Toxicity Alert: Overdose mimics hyperthyroidism/AFib.',
      D: 'Kinetic Delay Trap: Full steady-state TSH normalization takes 4–8 weeks.',
      E: 'Correct Danger Vigilance: Rules out agranulocytosis STAT.'
    },
    masteryRule: 'Thyroid Outcomes Take 4–8 Weeks Full Steady-State: Too Much Levothyroxine = AFib/Angina/Insomnia; PTU/Methimazole Sore Throat = STAT WBC!'
  },
  {
    id: 'ph-en-21',
    domains: ['pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>insulin injection and patient safety rules</mark> apply to emergency <mark>DKA/HHS IV Regular Insulin management</mark> AND chronic outpatient pen use? (Select all that apply.)',
    cues: 'Acute IV Insulin & Home Pen Safety | <mark>Zero Shared Pens • Drop Safety Ceiling</mark>',
    options: [
      { key: 'A', text: 'During IV DKA insulin infusion, check <mark>capillary glucose hourly</mark> and <mark>serum potassium every 1–2 hours</mark>, lowering glucose cautiously ~50–75 mg/dL per hour to avoid cerebral edema.' },
      { key: 'B', text: '<mark>NEVER share an insulin pen between two clients</mark> even when changing the disposable needle tip (microscopic blood reflux spreads Hepatitis/HIV!).' },
      { key: 'C', text: 'Remove the outer disposable needle cleanly after every home insulin pen injection (leaving needles attached leaks insulin & draws air bubbles inside!).' },
      { key: 'D', text: 'Keep IV Regular Insulin running aggressively at full speed after BG hits 150 mg/dL without adding dextrose.' },
      { key: 'E', text: 'Prime 2 units upward into open air before dialing prescribed home pen dose to confirm smooth drop clearance.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Hourly BG + K+ checks prevent DKA cerebral edema and hypokalemic arrest; add D5 0.45% NS once BG hits ~200–250 mg/dL so insulin can stay running safely to finish clearing ketoacidosis; NEVER share personal pens across patients and remove needles after each injection!',
    distractorAudit: {
      A: 'Correct DKA Titration: Controlled hourly decline avoids cerebral edema.',
      B: 'Correct CDC Infection Mandate: One pen = One patient strictly.',
      C: 'Correct Pen Care: Prevents leakage and air distortion.',
      D: 'Hypoglycemia Trap: Must add D5 when BG falls ≤ 200–250 until anion gap closes!',
      E: 'Correct Air-Prime: Confirms functional pen flow.'
    },
    masteryRule: 'Insulin Pen = Strictly 1 Client Only + Prime 2 Units + Remove Needle Post-Shot; IV DKA = Check BG q1h / K+ q1–2h + Add D5 at BG 200–250!'
  },

  // ==================== DOMAIN 25: pharm-antiinfective (17 Single + 5 SATA = 22 new; +3 existing = 25 total) ====================
  {
    id: 'ph-ai-01',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before infusing an initial dose of <mark>IV Cefazolin or Ceftriaxone (Cephalosporin)</mark> for surgical prophylaxis, the nurse inspects the allergy band listing <mark>"Penicillin — Severe Anaphylactic Throat Swelling & Hives."</mark> What is the nurse’s PRIORITY action?',
    cues: 'Beta-Lactam Cross-Allergy Check | <mark>Severe Anaphylactic Penicillin Reaction</mark>',
    options: [
      { key: 'A', text: 'Infuse cefazolin rapidly because penicillins and cephalosporins share zero cross-sensitivity.' },
      { key: 'B', text: '<mark>HOLD the cephalosporin immediately and consult provider/pharmacist</mark> (strictly avoid cross-reactive beta-lactams when prior Penicillin reaction involved <mark>severe IgE anaphylaxis, stridor, or Stevens-Johnson</mark>).' },
      { key: 'C', text: 'Pre-treat with oral acetaminophen and run cephalosporin half-speed.' },
      { key: 'D', text: 'Give amoxicillin-clavulanate orally instead.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'While newer 3rd-generation cephalosporins have low cross-reactivity in mild non-IgE rashes, a documented history of <mark>severe IgE anaphylaxis or angioedema to penicillin</mark> warrants holding beta-lactams cleanly to confirm safe non-beta-lactam alternatives (e.g. Vancomycin, Clindamycin, Aztreonam!).',
    distractorAudit: {
      A: 'Anaphylactic Risk: Severe IgE penicillin anaphylaxis mandates holding cross-reactive first-gen cefazolin until verified.',
      B: 'Correct Priority: Protects airway + calls MD for non-cross-reactive antibiotic.',
      C: 'Ineffective Shield: Acetaminophen doesn’t block IgE mast cell degranulation.',
      D: 'Direct Suicide Risk: Amoxicillin IS a penicillin!'
    },
    masteryRule: 'Severe Anaphylactic Penicillin Allergy = Hold Beta-Lactams (Check With MD/Pharm for Aztreonam / Vancomycin / Macrolide / Fluoroquinolone) + Observe 30 Min Post-First Dose!'
  },
  {
    id: 'ph-ai-02',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult treated for osteomyelitis with <mark>IV Vancomycin 1,500 mg</mark> develops <mark>intense itching, fiery redness flushing across face, neck, and upper chest ("Red Man Syndrome") and mild BP drop to 96/60 mmHg</mark> 12 minutes into a rapid infusion. What caused this and how does the nurse fix it?',
    cues: 'Vancomycin Rate Toxicity | <mark>Upper Torso Flushing (Red Man / Infusion Reaction)</mark>',
    options: [
      { key: 'A', text: 'True irreversible lifelong IgE anaphylaxis requiring lifetime vancomycin ban.' },
      { key: 'B', text: '<mark>Non-allergic rate-related mast-cell histamine dump from infusing too rapidly</mark> → <mark>STOP/pause infusion immediately, give diphenhydramine + vitals check, notify MD, and resume SLOWER over ≥ 90–120 minutes</mark>.' },
      { key: 'C', text: 'Speed IV pump up to clear medication faster.' },
      { key: 'D', text: 'Administer calcium gluconate IV push.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember classic <mark>Vancomycin Infusion Reaction ("Red Man")</mark>: rate-dependent direct histamine degranulation (if NO wheezing/angioedema/shock!)—pause immediately, treat itching/hypotension with <mark>diphenhydramine + fluids</mark>, then restart <mark>slower over ≥ 90–120 minutes</mark> cleanly!',
    distractorAudit: {
      A: 'Distinction Trap: Unless airway stridor/wheezing occurs, Red Man is rate-dependent histamine release, NOT true IgE ban.',
      B: 'Correct Protocol: Pause → Antihistamine/vitals → Infuse slower (≥ 60–120 min, max ≤ 10–15 mg/min) + monitor trough 10–20 & Cr!',
      C: 'Shock Hazard: Faster infusion drops BP sharply worse.',
      D: 'Wrong Antidote: Calcium doesn’t stop mast-cell histamine.'
    },
    masteryRule: 'Vancomycin Red Man Syndrome = Too Fast! Pause + Give Diphenhydramine + Resume SLOWER (≥ 90–120 Min) + Monitor Trough (10–20 Pre-4th) & BUN/Cr!'
  },
  {
    id: 'ph-ai-03',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching an athlete prescribed <mark>Ciprofloxacin or Levofloxacin (Fluoroquinolone)</mark> for severe pyelonephritis, what specific black-box musculoskeletal injury MUST trigger <mark>stopping the drug immediately</mark>?',
    cues: 'Fluoroquinolone ("-floxacin") Black Box | <mark>Tendonitis & Achilles Rupture</mark>',
    options: [
      { key: 'A', text: 'Expected temporary orange-red tear staining.' },
      { key: 'B', text: '<mark>New Achilles heel, calf, shoulder, or hand tendon pain/swelling/inflammation</mark> → <mark>STOP ciprofloxacin immediately, rest joint, and call provider</mark> (<mark>Achilles Tendon Rupture</mark> risk, heightened with corticosteroids or age > 60!).' },
      { key: 'C', text: 'Mild bitter saliva taste.' },
      { key: 'D', text: 'Harmless bluish fingernail sheen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Fluoroquinolones carry FDA Black-Box warnings for <mark>tendinitis/Achilles rupture</mark>, <mark>peripheral neuropathy</mark>, <mark>aortic aneurysm dissection</mark>, and <mark>Myasthenia Gravis crisis</mark>. Take cleanly with full water separated 2h from <mark>antacids/calcium/iron/sucralfate</mark>, and avoid heavy sunburn!',
    distractorAudit: {
      A: 'Rifampin/Phenazopyridine Trap: Cipro doesn’t turn tears orange.',
      B: 'Correct Black-Box Alert: Instant stop + rest tendon at first heel/calf pain.',
      C: 'Non-Emergent Note: Minor taste doesn’t warrant emergency hold.',
      D: 'Minocycline/Amiodarone Effect: Blue pigment isn’t cipro hallmark.'
    },
    masteryRule: 'Fluoroquinolones ("-floxacin") = STOP Immediately at Heel/Tendon Pain (Achilles Rupture!), Space 2h From Milk/Antacids/Iron/Ca, Sunscreen, Hydrate!'
  },
  {
    id: 'ph-ai-04',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a college student starting oral <mark>Doxycycline (Tetracycline)</mark> for chlamydia/acne or Lyme disease, which safety instruction prevents esophageal burns, sunburns, absorption block, and fetal injury?',
    cues: 'Doxycycline / Tetracycline Teaching | <mark>Sun • Dairy • Upright • Zero Pregnancy/Kids < 8</mark>',
    options: [
      { key: 'A', text: 'Swallow dry right before lying flat in bed with cold milkshakes and go tanning.' },
      { key: 'B', text: '<mark>Swallow upright with full glass water (stay upright 30 min to avoid pill esophagitis!), separate 2h from dairy/calcium/iron/antacids, wear strong sunscreen (severe photosensitivity!), and avoid in pregnancy or children < 8 years (permanent tooth staining/bone arrest)</mark>.' },
      { key: 'C', text: 'Take expired old tetracycline bottles remaining from last year smoothly.' },
      { key: 'D', text: 'Rely solely on oral contraceptive pills without backup barrier birth control.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Tetracyclines bind Ca2+/Mg2+/Fe2+/dairy cleanly out of absorption, sear esophageal ulcers if swallowed dry lying down, sensitize skin to extreme blistering sunburns, permanently stain developing yellow-brown enamel in fetuses/children < 8, and become kidney-toxic (Fanconi syndrome) if expired!',
    distractorAudit: {
      A: 'Quadruple Mistake: Dairy chelates drug; supine causes pill ulcer; sun burns skin.',
      B: 'Correct Bundle: Upright water + separate dairy/minerals + sunscreen + pregnancy/under-8 ban + never expired!',
      C: 'Fanconi Renal Toxicity Trap: Expired degraded tetracycline destroys renal proximal tubules!',
      D: 'Backup Protection Safe Habit: Always check contraception caution alongside broad-spectrum antibiotics if GI upset occurs.'
    },
    masteryRule: 'Tetracyclines ("-cycline") = No Pregnancy/Age < 8 (Tooth Stain!), Upright Full Water, 2h Away From Dairy/Antacids/Iron, Sunscreen, Discard Expired!'
  },
  {
    id: 'ph-ai-05',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client prescribed <mark>oral Metronidazole (Flagyl)</mark> for bacterial vaginosis or <em>C. difficile</em> / trichomoniasis MUST avoid what substance during treatment AND for <mark>72 hours afterward</mark> to prevent violent projectile vomiting and shock?',
    cues: 'Metronidazole Disulfiram Alert | <mark>Alcohol & Alcohol-Containing Mouthwash/Syrups</mark>',
    options: [
      { key: 'A', text: 'Fresh citrus grapefruit oranges.' },
      { key: 'B', text: '<mark>All Alcoholic beverages (wine, beer, liquor) and alcohol-based cough syrups/mouthwashes</mark> (<mark>Disulfiram-like reaction</mark>: pounding headache, intense flushing, vomiting, hypotension!).' },
      { key: 'C', text: 'Milk, plain cheese, and plain yogurt.' },
      { key: 'D', text: 'Dietary leafy greens.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Metronidazole blocks acetaldehyde dehydrogenase identically to disulfiram; even hidden alcohol in elixirs or sauces triggers explosive nausea/flushing/tachycardia—also warn benign <mark>harmless dark reddish-brown urine</mark> and bitter metallic taste!',
    distractorAudit: {
      A: 'Wrong Trap: Alcohol triggers the disulfiram storm, not citrus.',
      B: 'Correct Warning: Zero alcohol during therapy + 3 full days after last dose (also dark brown urine harmless!).',
      C: 'Safe Dairy: Food/dairy actually eases stomach upset safely (unlike doxycycline!).',
      D: 'Safe Greens: Zero Vitamin K issue (though metronidazole DOES boost Warfarin INR dangerously!).'
    },
    masteryRule: 'Metronidazole (Flagyl) = ZERO Alcohol (+ 72h Post-Dose → Disulfiram Reaction!), Harmless Dark Brown Urine/Metallic Taste, Spikes Warfarin INR!'
  },
  {
    id: 'ph-ai-06',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching an adult starting <mark>Trimethoprim-Sulfamethoxazole (TMP-SMX / Bactrim)</mark> for an acute urinary tract infection, which emergency sign and daily prevention habit are priority?',
    cues: 'Sulfonamide Safety | <mark>Push Fluids (Crystalluria) + Stop at ANY Rash (SJS) + Sun/K+</mark>',
    options: [
      { key: 'A', text: 'Restrict fluids under 800 mL/day and ignore itchy purple target blisters.' },
      { key: 'B', text: '<mark>Drink 2,000–3,000 mL water daily to prevent sulfa renal crystal stones, wear sunscreen, STOP immediately and call MD at the VERY FIRST skin rash/blister or mouth sore (Stevens-Johnson Syndrome!)</mark>, and monitor high K+/Warfarin INR.' },
      { key: 'C', text: 'Use safely in third-trimester pregnancy near delivery without kernicterus check.' },
      { key: 'D', text: 'Give confidently with severe known sulfonamide allergy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sulfonamides precipitate painful crystals in dehydrated renal tubules (push fluids!), trigger fatal <mark>Stevens-Johnson Syndrome (STOP at any new rash/fever!)</mark>, spike serum potassium & warfarin INR, and risk neonatal kernicterus near term.',
    distractorAudit: {
      A: 'Dual Fatality: Concentrates crystals + progresses SJS skin sloughing.',
      B: 'Correct Teaching: High fluids + immediate stop at rash + sunscreen + K+/INR watch.',
      C: 'Kernicterus Hazard: Sulfas displace neonatal bilirubin causing kernicterus brain injury near term/under 2 months.',
      D: 'Allergy Ban: Contraindicated in sulfa hypersensitivity.'
    },
    masteryRule: 'TMP-SMX (Bactrim) = Push 2–3 L Fluids (Prevent Stones!), STOP at First Sign of Rash (SJS!), Sunscreen, Watch ↑K+ & ↑INR, Avoid Near-Term Pregnancy/G6PD!'
  },
  {
    id: 'ph-ai-07',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult with systemic invasive fungal meningitis starts <mark>IV Amphotericin B ("Amphoterrible")</mark>. Which prophylactic pre-medication and toxicity labs protect against severe <mark>shaking rigors and acute renal failure</mark>?',
    cues: 'Systemic Antifungal Toxicity | <mark>Amphotericin B Infusion Rigors + Nephrotoxicity + ↓K+/↓Mg2+</mark>',
    options: [
      { key: 'A', text: 'Infuse rapid 10-minute IV push boluses without premedication.' },
      { key: 'B', text: '<mark>Pre-medicate 30–60 min prior with Acetaminophen + Diphenhydramine +/- Hydrocortisone/Meperidine (prevents severe chills/rigors!), infuse slowly (2–6h), pre-hydrate with 0.9% NS, and monitor BUN/Creatinine and low K+/Mg2+ daily</mark>.' },
      { key: 'C', text: 'Expect hyperkalemia K+ 6.5 and hypermagnesemia constantly.' },
      { key: 'D', text: 'Combine with gentamicin freely to speed renal recovery.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Standard <mark>Amphotericin B</mark> triggers violent cytokine fever/rigor chills (prevented via pre-medications!), severe afferent renal vasoconstriction (<mark>pre-hydrate 0.9% NS + daily Cr/BUN</mark>), and marked renal <mark>K+ and Mg2+ wasting</mark>!',
    distractorAudit: {
      A: 'Fatal Shock/Arrhythmia: Fast push triggers severe hypotension and cardiac arrest.',
      B: 'Correct Bundle: Pre-meds + slow pump + saline load + Cr/K+/Mg2+ tracking.',
      C: 'Opposite Electrolyte Loss: Amphotericin WASTES Potassium and Magnesium!',
      D: 'Cumulative Renal Destruction: Stacking gentamicin/cyclosporine destroys kidneys fast.'
    },
    masteryRule: 'Amphotericin B ("Amphoterrible") = Pre-Medicate Chills/Rigors (APAP/Benadryl) + Slow Drip + 0.9% NS Saline Hydration + Watch Cr ↑ & K+/Mg2+ ↓!'
  },
  {
    id: 'ph-ai-08',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Macrolide antibiotic (Erythromycin, Azithromycin, Clarithromycin)</mark> safety monitor catches a dangerous potentially fatal ventricular arrhythmia when co-prescribed with <mark>Ondansetron or Amiodarone</mark>?',
    cues: 'Macrolide Safety | <mark>Penicillin Alternative + QT Prolongation + CYP3A4</mark>',
    options: [
      { key: 'A', text: 'Achilles tendon rupture within 48h.' },
      { key: 'B', text: '<mark>QT interval prolongation risking Torsades de Pointes</mark> (plus GI cramping, hepatic LFT rise, and potent CYP3A4 inhibition spiking warfarin/statins/theophylline with erythromycin/clarithromycin).' },
      { key: 'C', text: 'Disulfiram vomiting with grape juice.' },
      { key: 'D', text: 'Permanent yellow-brown enamel in adults.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Macrolides offer an essential beta-lactam alternative for mild-to-severe penicillin allergies, YET prolong cardiac <mark>QT interval</mark>, stir GI motilin cramping (give w/ food if upset), and inhibit CYP3A4 (except cleaner Azithromycin which has fewer CYP interactions yet still prolongs QT!).',
    distractorAudit: {
      A: 'Fluoroquinolone Trap: Tendon rupture is "-floxacin."',
      B: 'Correct Alert: Additive QT Torsades risk alongside Ondansetron/Amiodarone/low K+.',
      C: 'Metronidazole Trap: Disulfiram belongs to Flagyl.',
      D: 'Tetracycline Childhood Trap: Tooth enamel staining strikes pediatric doxycycline/tetracycline.'
    },
    masteryRule: 'Macrolides (Azithromycin / Erythromycin) = Safe Penicillin Alternative + Watch QT Prolongation (Torsades!) + GI Upset + Erythromycin/Clarithromycin CYP3A4 Toxicity!'
  },
  {
    id: 'ph-ai-09',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving high-dose <mark>IV Acyclovir</mark> for herpes encephalitis vs. oral <mark>Oseltamivir (Tamiflu)</mark> for influenza asks about preventing <mark>acute kidney crystal failure</mark> and optimizing flu start timing. What guidance applies?',
    cues: 'Antiviral Renal & Timing Protection | <mark>Acyclovir Crystal Flushing • Tamiflu ≤ 48h</mark>',
    options: [
      { key: 'A', text: 'Infuse IV Acyclovir fast in 10 minutes with strict 500 mL fluid limit.' },
      { key: 'B', text: '<mark>Infuse IV Acyclovir SLOWLY over ≥ 1 hour paired with heavy IV/oral hydration (prevents intratubular acyclovir crystal AKI!)</mark>, and start oral <mark>Oseltamivir within 48 hours of flu symptom onset</mark>.' },
      { key: 'C', text: 'Start Oseltamivir 7 days after flu fever finishes as cure.' },
      { key: 'D', text: 'Give Oseltamivir instead of annual inactivated influenza vaccination permanently.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Rapid poorly hydrated IV Acyclovir precipitates sharp insoluble crystals inside renal tubules causing acute obstructive renal failure—infuse slowly ≥ 60 min + heavy IV/oral hydration! Antivirals (<mark>Oseltamivir</mark>) only shorten influenza ~1–2 days if begun within <mark>≤ 48 hours</mark> of onset (never replace vaccines!).',
    distractorAudit: {
      A: 'Crystal Renal Failure: Bolusing dry kidneys precipitates tubular crystals.',
      B: 'Correct Bundle: Slow IV Acyclovir + hydration saves nephrons; <48h Tamiflu shortens viral shedding.',
      C: 'Too Late: Ineffective after 48h symptom window.',
      D: 'Vaccine Rule: Flu vaccine stays #1 primary prevention.'
    },
    masteryRule: 'IV Acyclovir = Infuse Slow (≥ 1 Hr) + Heavy Hydration (Prevent Crystal AKI!); Oseltamivir (Tamiflu) = Start Within 48 Hrs of Flu Onset (Doesn’t Replace Flu Shot!).'
  },
  {
    id: 'ph-ai-10',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clindamycin</mark> or <mark>broad-spectrum cephalosporin/fluoroquinolone</mark> superinfection red flag requires immediate discontinuation evaluation rather than giving over-the-counter loperamide?',
    cues: 'Antibiotic Superinfection Alert | <mark>C. diff Pseudomembranous Colitis</mark>',
    options: [
      { key: 'A', text: 'Mild temporary nausea eased by yogurt.' },
      { key: 'B', text: '<mark>Severe watery foul-smelling diarrhea (≥ 3–10 loose stools/day), fever, crampy abdominal pain, and leukocytosis (Clostridioides difficile colitis)</mark> — stop offending antibiotic, place on Contact + Soap-and-Water hygiene, and treat with <mark>Oral Vancomycin or Fidaxomicin</mark>.' },
      { key: 'C', text: 'One mild soft formed stool per morning.' },
      { key: 'D', text: 'Immediate disappearance of lung crackles.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Clindamycin</mark> (along with cephalosporins & fluoroquinolones) wipes out normal anaerobic gut flora allowing virulent <mark>C. difficile</mark> overgrowth—NEVER give antimotility loperamide! Verify toxin PCR, institute Contact + Soap/Water washing, and use <mark>ORAL Vancomycin</mark> (note IV vancomycin stays in blood and FAILS gut C. diff!).',
    distractorAudit: {
      A: 'Benign Flora Support: Mild nausea without severe watery feverish diarrhea.',
      B: 'Correct Priority: Classic Clindamycin → C. diff → Oral Vancomycin/Fidaxomicin!',
      C: 'Normal Output: Not C. diff.',
      D: 'Therapeutic Cure: Desired response.'
    },
    masteryRule: 'Clindamycin / Broad-Spectrum + Foul Watery Diarrhea/Fever = C. diff Alert! NO Loperamide; Contact + Soap/Water; Give ORAL Vancomycin (IV Fails Gut Lumen!).'
  },
  {
    id: 'ph-ai-11',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client diagnosed with <mark>methicillin-resistant Staphylococcus aureus (MRSA) pneumonia or bacteremia</mark> is prescribed <mark>Linezolid (Zyvox)</mark> instead of IV vancomycin. Which critical food and antidepressant interaction causes sudden <mark>hypertensive crisis and Serotonin Syndrome</mark>?',
    cues: 'Linezolid Hidden MAOI Trap | <mark>SSRIs (Serotonin Crisis) + Tyramine Foods</mark>',
    options: [
      { key: 'A', text: 'Linezolid acts as a mild weak reversible <mark>MAO inhibitor</mark> — check <mark>SSRI/SNRI antidepressant stacks (Serotonin Syndrome hyperthermia/clonus!)</mark>, avoid excessive <mark>tyramine foods</mark>, and monitor <mark>weekly CBC platelets</mark>.' },
      { key: 'B', text: 'Combine aggressively with daily fluoxetine and aged blue cheese cleanly.' },
      { key: 'C', text: 'Linezolid turns urine bright green harmlessly.' },
      { key: 'D', text: 'Zero bone marrow effect occurs even at 6 weeks.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Students frequently forget <mark>Linezolid (Zyvox)</mark> inhibits MAO weakly: co-administering SSRIs/SNRIs triggers rapid <mark>Serotonin Syndrome</mark>, heavy aged cheese/cured meat triggers HTN, and > 14 days causes reversible <mark>thrombocytopenia</mark>!',
    distractorAudit: {
      A: 'Correct Hidden Trap: Prevents serotonin toxicity, tyramine surge, and platelet drop.',
      B: 'Serotonin & Hypertensive Crisis: High-risk combination.',
      C: 'Wrong Med: Propofol/methylene blue turn fluids green/blue, not linezolid.',
      D: 'Myelosuppression Trap: Check weekly CBC for thrombocytopenia after 2 weeks.'
    },
    masteryRule: 'Linezolid (Zyvox MRSA) = Weak MAOI → Watch SSRIs (Serotonin Syndrome!) + Limit High Tyramine + Check Weekly Platelets!'
  },
  {
    id: 'ph-ai-12',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Reviewing a hospitalized client taking <mark>Phenazopyridine (Pyridium)</mark> alongside an antibiotic for painful acute cystitis urinary burning, what expected side effect MUST the nurse preview so the client doesn’t panic?',
    cues: 'Urinary Analgesic (Phenazopyridine) | <mark>Red-Orange Urine & Contact Staining + Max 2-Day Masking</mark>',
    options: [
      { key: 'A', text: '"If urine turns bright reddish-orange, stop immediately—it proves kidney rupture bleeding."' },
      { key: 'B', text: '<mark>"Phenazopyridine turns urine harmlessly bright reddish-orange (stains underwear and soft contact lenses!), relieves bladder burning only without curing bacteria—take for 2 days max alongside full antibiotics."</mark>' },
      { key: 'C', text: '"Phenazopyridine alone cures bacterial E. coli UTI safely without antibiotics."' },
      { key: 'D', text: '"Expect permanent crystal blue tears indefinitely."' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Phenazopyridine</mark> is an azo-dye topical urinary anesthetic ONLY (does NOT kill bacteria—limit ≤ 2 days so it won’t mask lingering infection!); warn clients urine turns bright red-orange staining fabric/soft contacts.',
    distractorAudit: {
      A: 'False Hematuria Panic: Reddish-orange dye is expected.',
      B: 'Correct Teaching: Prevents false hematuria ER panic, stops soft contact staining, limits to 2 days alongside real antimicrobials.',
      C: 'Dangerous Sepsis Error: Does zero antibacterial killing!',
      D: 'Color Mismatch: Dye is reddish-orange, not blue.'
    },
    masteryRule: 'Phenazopyridine (Pyridium) = Bladder Pain Relief Only (Not Antibiotic — Use ≤ 2 Days w/ Abx) + Expected Red-Orange Urine/Stains!'
  },
  {
    id: 'ph-ai-13',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with uncomplicated acute <mark>vulvovaginal candidiasis (thrush) vs. tinea pedis</mark> starts oral <mark>Fluconazole (Diflucan)</mark> or long-course <mark>Ketoconazole/Voriconazole</mark>. Which organ labs and cardiac drug checks govern systemic "-azole" antifungals?',
    cues: 'Systemic Azole Antifungals | <mark>LFT Hepatotoxicity • CYP450/Warfarin/Statin/QT Spike</mark>',
    options: [
      { key: 'A', text: 'Expect rapid spontaneous drop in warfarin INR to zero.' },
      { key: 'B', text: '<mark>Monitor AST/ALT liver transaminases (hepatotoxicity), prolonged QT interval, and potent CYP450 inhibition spiking Warfarin INR, Statins, and Phenytoin</mark>.' },
      { key: 'C', text: 'Always administer oral fluconazole alongside ergotamines cleanly.' },
      { key: 'D', text: 'Assume azoles have zero fetal risk at high chronic doses.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Azoles inhibit fungal CYP-ergosterol synthesis AND cross-inhibit human hepatic <mark>CYP3A4/2C9</mark>, driving <mark>hepatotoxicity (report dark urine/jaundice/anorexia!)</mark>, QT prolongation, and massive drug buildup with warfarin/statins.',
    distractorAudit: {
      A: 'Opposite Interaction: Azoles SPIKE warfarin INR dangerously high causing bleeds!',
      B: 'Correct Surveillance: LFTs + CYP drug check + QT watch.',
      C: 'Ergot Ischemia Hazard: CYP inhibition causes limb vasospasm gangrene.',
      D: 'Teratogenic Alert: High chronic fluconazole poses early pregnancy risks.'
    },
    masteryRule: 'Azole Antifungals ("-conazole") = Watch Liver AST/ALT (Hepatotoxic!), Potent CYP Inhibitor (↑Warfarin INR / Statin Risk!), Watch QT Prolongation!'
  },
  {
    id: 'ph-ai-14',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>HIV Antiretroviral Therapy (ART)</mark> adherence teaching principle prevents rapid viral drug resistance and monitors early systemic toxicity?',
    cues: 'HIV ART Adherence & Toxicity | <mark>95–100% Consistency • Abacavir HLA-B*5701 • Tenofovir Renal</mark>',
    options: [
      { key: 'A', text: '"Skip pills on weekends so the immune system practices fighting independently."' },
      { key: 'B', text: '<mark>"Take combination ART strictly every single day without missing doses (≥ 95% adherence stops viral mutations!), expect CD4 rise + undetectable viral load, and report Abacavir fever/rash/GI hypersensitivity (HLA-B*5701 screen!) or Tenofovir renal Cr/bone drop."</mark>' },
      { key: 'C', text: '"Once viral load reads Undetectable, discard lifelong medications cleanly."' },
      { key: 'D', text: '"Combine protease inhibitors with over-the-counter St. John’s Wort freely."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Missing even occasional ART doses invites rapid mutant HIV strains; screen <mark>HLA-B*5701 BEFORE Abacavir</mark> (never re-challenge hypersensitivity rash/fever!), check kidney/bone on Tenofovir, watch Efavirenz vivid night dreams/teratogenicity, and ban <mark>St. John’s Wort</mark> CYP-inducer treatment failure!',
    distractorAudit: {
      A: 'Resistance Failure: Drug holidays breed resistant HIV mutations.',
      B: 'Correct Bundle: Strict daily multi-drug adherence + hypersensitivity/renal screening.',
      C: 'Viral Rebound: Latent HIV rebounds immediately upon stopping ART.',
      D: 'CYP Inducer Destruction: St. John’s Wort clears protease inhibitors/NNRTIs into viral failure!'
    },
    masteryRule: 'HIV ART Law = Never Take "Drug Holidays" (Strict Daily Multi-Drug) + Screen HLA-B*5701 Pre-Abacavir (Never Rechallenge!) + Watch Renal (Tenofovir) + Zero St. John’s Wort!'
  },
  {
    id: 'ph-ai-15',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving <mark>oral Nitrofurantoin (Macrobid)</mark> for uncomplicated lower bladder UTI reports harmless brownish urine vs. new dry cough and shortness of breath after months of suppression. How does the nurse distinguish benign vs. serious cues?',
    cues: 'Nitrofurantoin Counseling | <mark>Brown Urine Normal • Pulmonary Fibrosis/Peripheral Neuropathy</mark>',
    options: [
      { key: 'A', text: 'Reassure chronic dyspnea and chest crackles are normal urinary dye.' },
      { key: 'B', text: '<mark>Take WITH food/milk (improves absorption + cuts nausea), reassure harmless brownish-rust urine discoloration, verify eGFR > 30 (ineffective/toxic in CKD!), and report any new cough/dyspnea (rare pulmonary toxicity!) or foot numbness</mark>.' },
      { key: 'C', text: 'Crush macrocrystals into open juice in a 39-week full-term laboring mother.' },
      { key: 'D', text: 'Take in severe stage 5 kidney failure (CrCl 12 mL/min).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Nitrofurantoin concentrates inside urine ONLY when kidneys filter adequately (<mark>ineffective/neurotoxic if eGFR < 30!</mark>); taking WITH food enhances bioavailability and turns urine harmless brownish rust, yet chronic dyspnea signals rare <mark>interstitial pulmonary fibrosis</mark> (and avoid near-term pregnancy 38–42 wk due to neonatal G6PD hemolysis!).',
    distractorAudit: {
      A: 'Fatal Miss: Pulmonary pneumonitis/fibrosis requires urgent discontinuation.',
      B: 'Correct Bundle: Food timing + benign brown color + renal eGFR > 30 + pulmonary/nerve red flags.',
      C: 'Neonatal Hemolysis: Unsafe at 38–42 weeks pregnancy/labor.',
      D: 'Clearance Trap: Fails urinary concentration below eGFR 30.'
    },
    masteryRule: 'Nitrofurantoin (Macrobid) = Lower UTI Only (Not Pyelonephritis!), Take w/ Food, Harmless Brown Urine, BAN if eGFR < 30 or Near-Term Labor, Stop for New Cough!'
  },
  {
    id: 'ph-ai-16',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Administering <mark>IV Gentamicin or Tobramycin (Aminoglycoside)</mark> for life-threatening <em>Pseudomonas</em> sepsis, which two <mark>permanent disabling organ toxicities</mark> demand pre-dose creatinine checks and baseline cranial nerve checks?',
    cues: 'Aminoglycoside Paired Toxicities | <mark>Ototoxicity (CN VIII) & Nephrotoxicity</mark>',
    options: [
      { key: 'A', text: 'Cataracts and hyperkalemia.' },
      { key: 'B', text: '<mark>Irreversible Ototoxicity (CN VIII vestibular vertigo/balance loss + cochlear tinnitus/hearing loss) AND Nephrotoxicity (rising BUN/Cr, proteinuria, oliguria)</mark>.' },
      { key: 'C', text: 'Acute gout flares and orange skin.' },
      { key: 'D', text: 'Extreme weight gain and hypoglycemia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Aminoglycosides (<mark>"Mean Mice": Gentamicin, Tobramycin, Amikacin, Streptomycin, Neomycin</mark>) concentrate in inner-ear perilymph AND renal cortex tubules—check <mark>peaks/troughs, serum Cr, and hold immediately for tinnitus/vertigo/ringing</mark> (cochlear deafness can be PERMANENT!).',
    distractorAudit: {
      A: 'Wrong Organs: Affects inner ear & renal tubules.',
      B: 'Correct Signature Pair: CN VIII hearing/balance + acute tubular necrosis (plus neuromuscular weakness trap in Myasthenia Gravis!).',
      C: 'Wrong Class: Rifampin turns orange; diuretics cause gout.',
      D: 'Metabolic Mismatch: Non-endocrine.'
    },
    masteryRule: 'Aminoglycosides ("-mycin" Except Azithro/Clarithro/Erythro/Vanco/Clinda!) = Check Peak/Trough + BUN/Cr + Hold & Report Tinnitus/Vertigo (Permanent Deafness!).'
  },
  {
    id: 'ph-ai-17',
    domains: ['pharm-antiinfective'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which objective assessment after 72 hours of targeted <mark>IV Piperacillin-Tazobactam (Zosyn)</mark> confirms therapeutic antimicrobial resolution of severe intra-abdominal infection?',
    cues: 'Antibiotic Efficacy Evaluation | <mark>Temp • WBC/Bands • Lactate • Hemodynamics</mark>',
    options: [
      { key: 'A', text: 'WBC climbs from 16,500 up to 24,000 with rising fever 39.4°C.' },
      { key: 'B', text: '<mark>Temperature normalizing < 37.5°C, WBC trending cleanly downward toward 4,500–11,000 with shrinking bands, serum lactate < 2.0, and resolving abdominal pain</mark>.' },
      { key: 'C', text: 'New onset of 8 foul watery stools per day.' },
      { key: 'D', text: 'Sudden appearance of pruritic hives and wheezing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clearance of systemic infection lowers fever curve, WBC/left-shift bands, and tissue lactate while resolving localized pain without superinfection colitis or hypersensitivity.',
    distractorAudit: {
      A: 'Treatment Failure: Rising WBC/temp signals resistant pathogen or undrained abscess.',
      B: 'Correct Evaluation: All systemic infection biomarkers improving.',
      C: 'C. diff Superinfection: New diarrhea requires urgent stop/test.',
      D: 'IgE Anaphylaxis Warning: Requires immediate stop and epinephrine.'
    },
    masteryRule: 'Antibiotic Success = Falling Temp + Normalized WBC/Bands + Lactate < 2.0 + Site Clearing (Zero New Diarrhea/Rash!).'
  },
  {
    id: 'ph-ai-18',
    domains: ['pharm-antiinfective'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which antibiotic stewardship principles prevent multi-drug resistant "superbugs" and anaphylactic harm across clinical practice? (Select all that apply.)',
    cues: 'Antimicrobial Stewardship | <mark>Cultures • Narrow Spectrum • Full Course • Allergies</mark>',
    options: [
      { key: 'A', text: 'Obtain <mark>blood, urine, sputum, or wound cultures BEFORE starting the first dose</mark> of empiric broad-spectrum antibiotics.' },
      { key: 'B', text: 'De-escalate from broad empiric vancomycin/cefepime to targeted narrow-spectrum drug once culture sensitivities return.' },
      { key: 'C', text: 'Teach clients to finish the <mark>entire prescribed course</mark> even after symptoms clear completely after 3 days.' },
      { key: 'D', text: 'Save leftover half-bottles of azithromycin/amoxicillin at home for next winter’s viral colds.' },
      { key: 'E', text: 'Verify true allergy severity and cross-reactivity BEFORE hanging any first antibiotic dose.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Cultures pre-dose preserve microbial identity; targeted de-escalation protects commensal microbiome; full-course completion eradicates persister bacteria cleanly; never treat viral colds or hoard leftovers!',
    distractorAudit: {
      A: 'Correct Standard: Ensures accurate pathogen identification.',
      B: 'Correct Stewardship: Minimizes C. diff and MRSA/VRE pressure.',
      C: 'Correct Adherence: Prevents partial resistant relapse.',
      D: 'Resistance Driver: Unfinished leftovers create sub-inhibitory mutant survival + viral colds need zero antibiotics!',
      E: 'Correct Safety: Stops anaphylaxis proactively.'
    },
    masteryRule: 'Stewardship = Culture BEFORE First Dose + Narrow Down Once Sensitivities Return + Finish Full Course (Zero Leftovers / Zero Viral Prescriptions!).'
  },
  {
    id: 'ph-ai-19',
    domains: ['pharm-antiinfective'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Reviewing the four standard <mark>first-line anti-tuberculosis (RIPE)</mark> drugs, select ALL accurate toxicity-to-drug matches requiring routine client monitoring! (Select all that apply.)',
    cues: 'RIPE Individual Drug Match | <mark>Rifampin • Isoniazid • Pyrazinamide • Ethambutol</mark>',
    options: [
      { key: 'A', text: '<mark>Rifampin</mark>: benign red-orange body fluids (urine/sweat/tears — remove soft contacts!), potent CYP450 inducer clearing oral contraceptives/warfarin, and rare hepatotoxicity.' },
      { key: 'B', text: '<mark>Isoniazid (INH)</mark>: peripheral neuropathy numbness/tingling prevented with daily <mark>Vitamin B6 (Pyridoxine)</mark> + severe hepatotoxicity (avoid alcohol!).' },
      { key: 'C', text: '<mark>Pyrazinamide</mark>: hepatotoxicity + elevated uric acid triggering <mark>acute gout arthralgias</mark>.' },
      { key: 'D', text: '<mark>Ethambutol</mark>: optic neuritis reducing visual acuity and <mark>red-green color discrimination</mark> (baseline & monthly eye checks!).' },
      { key: 'E', text: 'Isoniazid safely boosts warfarin and oral contraceptive effectiveness identically to placebo.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember RIPE cleanly: R = Red-Orange + OCPs fail (CYP inducer); I = INH Neuropathy (B6!) + Liver; P = Pyrazinamide Hepatotoxicity + Gout; E = Ethambutol EYES (Red-Green)! Note ALL R-I-P hurt liver (avoid alcohol/acetaminophen!).',
    distractorAudit: {
      A: 'Correct Rifampin Match.',
      B: 'Correct Isoniazid Match.',
      C: 'Correct Pyrazinamide Match.',
      D: 'Correct Ethambutol Match.',
      E: 'Interaction Trap: Rifampin wipes out OCPs (use backup condoms!), while INH inhibits warfarin/phenytoin clearance into toxicity!'
    },
    masteryRule: 'RIPE: R = Red-Orange + Clears OCPs; I = Neuropathy (B6) + Liver; P = Gout + Liver; E = Eyes (Red-Green Optic Neuritis); ZERO Alcohol on TB Meds!'
  },
  {
    id: 'ph-ai-20',
    domains: ['pharm-antiinfective'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients demonstrate <mark>severe nephrotoxicity / ototoxicity / bleeding</mark> precautions specific to antibiotic therapy? (Select all that apply.)',
    cues: 'High-Risk Antimicrobial Monitoring | <mark>Peak/Trough • Hydration • INR • K+</mark>',
    options: [
      { key: 'A', text: 'Client taking <mark>TMP-SMX or Metronidazole + Warfarin</mark> requiring strict repeat PT/INR checks (both raise INR dangerously!).' },
      { key: 'B', text: 'Client receiving <mark>Vancomycin + Gentamicin</mark> concurrently needing daily BUN/Creatinine, urine output checks, and pre-dose troughs.' },
      { key: 'C', text: 'Client receiving high-dose <mark>IV Piperacillin/Penicillin G</mark> monitored in kidney failure for hypokalemia/hyperkalemia sodium load and lowered <mark>seizure threshold</mark>.' },
      { key: 'D', text: 'Client taking oral <mark>Cefuroxime / Cefotetan (or Metronidazole)</mark> instructed strictly to avoid alcohol (<mark>disulfiram reaction</mark>).' },
      { key: 'E', text: 'Client taking pure topical bacitracin ointment requiring hourly arterial blood gases and daily troughs.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'TMP-SMX and Metronidazole spike warfarin bleeding dramatically; Vanco+Gentamicin amplify kidney/hearing injury; massive IV penicillins in CKD trigger neurotoxicity seizures; cefotetan/metronidazole spark disulfiram emesis with ethanol.',
    distractorAudit: {
      A: 'Correct Interaction: Watch bruising & INR closely.',
      B: 'Correct Dual-Nephrotoxin Watch.',
      C: 'Correct High-Dose Penicillin Alert: Renally adjust to stop neurotoxic myoclonus/seizures.',
      D: 'Correct Disulfiram Alert: Certain cephalosporins (cefotetan/cefazolin rare MTT side chain) & metronidazole require zero alcohol.',
      E: 'Overkill Trap: Topical bacitracin stays non-systemic.'
    },
    masteryRule: 'TMP-SMX & Flagyl Spike Warfarin INR! Vanco + Aminoglycoside Double AKI Risk! High-Dose Renal Penicillin = Seizure Alert!'
  },
  {
    id: 'ph-ai-21',
    domains: ['pharm-antiinfective'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-administration & patient education facts</mark> apply accurately to <mark>oral Phenoxymethylpenicillin (Penicillin V) / Amoxicillin</mark> and <mark>Cephalosporins</mark>? (Select all that apply.)',
    cues: 'Beta-Lactam Safe Teaching | <mark>Finish Course • GI Relief • Allergy Screen</mark>',
    options: [
      { key: 'A', text: 'Ask specifically what happened during any reported "allergy" (simple upset tummy vs hives/throat swelling) AND observe client closely for <mark>30 minutes after very first dose</mark>.' },
      { key: 'B', text: 'Warn patients taking oral <mark>Amoxicillin-Clavulanate (Augmentin)</mark> that taking with meals reduces diarrhea/GI nausea.' },
      { key: 'C', text: 'Instruct families to <mark>refrigerate reconstituted liquid Amoxicillin/Cefdinir suspensions per bottle label, shake well before measuring in mL oral syringe, and discard after 10–14 days</mark>.' },
      { key: 'D', text: 'Suggest using hormonal birth control pills cleanly without counseling backup protection during severe antibiotic vomiting/diarrhea.' },
      { key: 'E', text: 'Monitor client for worsening watery foul diarrhea weeks AFTER finishing therapy (<mark>delayed C. diff alert</mark>!).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Clarifying IgE severity, shaking refrigerated pediatric suspensions accurately, administering Augmentin w/ food, using backup barrier contraception if GI vomiting/diarrhea hits OCP absorption, and watching delayed C. diff colitis protect patients thoroughly.',
    distractorAudit: {
      A: 'Correct Safety: 30-minute observation catches acute Type I reactions.',
      B: 'Correct Tolerance: Food curbs clavulanate GI cramps cleanly.',
      C: 'Correct Pediatric Technique: Oral syringe + shake + expiration discard.',
      D: 'Pregnancy Risk Trap: Antibiotic-induced GI upset/malabsorption + rifampin drops oral contraceptive protection—use condoms!',
      E: 'Correct Vigilance: Post-antibiotic C. diff can emerge up to 4–8 weeks later!'
    },
    masteryRule: 'Liquid Kids Abx = Shake Well + Refrigerate + Exact mL Oral Syringe + Discard 14d; Severe Allergy Check Before First Dose!'
  },
  {
    id: 'ph-ai-22',
    domains: ['pharm-antiinfective'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting infectious culture sensitivities and therapeutic <mark>Vancomycin IV orders</mark>, which statements reflect safe, accurate clinical practice? (Select all that apply.)',
    cues: 'Vancomycin Gold-Standard Rules | <mark>Route Split • Trough 10–20 • Infuse ≥ 60–90 Min</mark>',
    options: [
      { key: 'A', text: 'IV Vancomycin penetrates bloodstream/lungs/bones for systemic MRSA, whereas <mark>ORAL Vancomycin is NOT absorbed systemically and stays exclusively inside the gut to cure severe C. difficile</mark>.' },
      { key: 'B', text: 'Draw steady-state <mark>trough blood draw 15–30 minutes BEFORE the 4th scheduled IV dose</mark>, targeting <mark>10–20 mcg/mL</mark> (avoiding > 20 nephrotoxicity!).' },
      { key: 'C', text: 'Never administer Vancomycin via Intramuscular (IM) injection (causes extreme sterile tissue necrosis!).' },
      { key: 'D', text: 'Check peripheral IV site frequently because acidic Vancomycin strongly irritates small veins (prefer central/PICC for prolonged > 5–7 day therapy).' },
      { key: 'E', text: 'Hold Vancomycin automatically whenever serum trough reads 12 mcg/mL.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Oral Vanco treats gut C. diff locally while IV treats systemic MRSA; troughs target 10–20 mcg/mL (15–20 for deep meningitis/pneumonia/endocarditis!) pre-4th dose; slow ≥ 60–120m drip protects veins and blocks Red Man Syndrome.',
    distractorAudit: {
      A: 'Correct Route Principle: Oral stays in bowel; IV treats systemic tissue.',
      B: 'Correct Target: 10–20 mcg/mL pre-4th dose balances efficacy without AKI.',
      C: 'Correct Ban: IV ONLY—extreme tissue vesicant.',
      D: 'Correct Access Care: Rotate fragile peripheral sites or place PICC.',
      E: 'Unwarranted Hold: 12 mcg/mL sits squarely INSIDE safe therapeutic range!'
    },
    masteryRule: 'Vancomycin = IV MRSA vs ORAL C. diff; Pre-4th Trough 10–20 mcg/mL; Infuse ≥ 60–120 Min (Red Man!); Watch Vein Phlebitis & BUN/Cr!'
  },

  // ==================== DOMAIN 26: pharm-cns (16 Single + 5 SATA = 21 new; +4 existing = 25 total) ====================
  {
    id: 'ph-cn-01',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following an acute postoperative <mark>hydromorphone/morphine overdose</mark>, the nurse administers <mark>IV Naloxone (Narcan) 0.4 mg</mark>. Five minutes later, the client wakes up alert breathing <mark>18/min</mark>. Thirty minutes later, why MUST the nurse stay at bedside watching respirations vigilantly?',
    cues: 'Opioid Reversal Half-Life Trap | <mark>Naloxone Wears Off Faster Than Long-Acting Opioids</mark>',
    options: [
      { key: 'A', text: 'Naloxone permanently destroys every narcotic molecule after one dose.' },
      { key: 'B', text: '<mark>Naloxone has a short half-life (~30–60 minutes) whereas morphine/oxycodone/methadone last 4–24 hours — client frequently crashes back into recurrent respiratory depression (re-narcotization!)</mark>, plus sudden pain/hypertension surge.' },
      { key: 'C', text: 'Naloxone induces irreversible fatal bradycardia 2 hours later.' },
      { key: 'D', text: 'Once client awakens, discharge immediately without monitoring.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>"Narcan wears off BEFORE the narcotic!" (< 60 min vs 4–24h)</mark>. Monitor breathing continuously for ≥ 2–4 hours repeating cautious small Naloxone doses as needed—and titrate gently in chronic pain/dependent clients to avoid violent withdrawal pulmonary edema/pain storms!',
    distractorAudit: {
      A: 'Fatal Assumption: Naloxone only blocks receptors temporarily for ~30–60 min.',
      B: 'Correct Vigilance: Watch rebound hypoventilation closely + repeat dosing readiness.',
      C: 'Opposite Surge: Abrupt pain rebound triggers sympathetic tachycardia/HTN/vomiting.',
      D: 'Fatal Release: Re-sedation kills unmonitored overdose discharges.'
    },
    masteryRule: 'Naloxone (Narcan) Critical Trap = Short Half-Life (30–60 Min) < Long Opioid Duration (4–24h) → Continuous Monitoring for Re-Sedation!'
  },
  {
    id: 'ph-cn-02',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult taking <mark>Phenelzine or Tranylcypromine (MAOI Antidepressant)</mark> eats a deli platter of aged cheddar cheese, pepperoni salami, and red tap beer. One hour later, BP surges to <mark>226/132 mmHg with explosive occipital headache, stiff neck, nausea, and chest palpitations</mark>. What is the PRIORITY rescue?',
    cues: 'MAOI Tyramine Hypertensive Crisis | <mark>Aged Cheese/Cured Meat + BP 226/132</mark>',
    options: [
      { key: 'A', text: 'Give oral fluoxetine 20 mg and lay completely flat.' },
      { key: 'B', text: '<mark>Place on cardiac monitor, elevate HOB safely, notify ED provider STAT, and administer rapid IV Phentolamine (alpha-blocker) or Nicardipine/Nitroprusside</mark>.' },
      { key: 'C', text: 'Give IV propranolol beta-blocker monotherapy immediately.' },
      { key: 'D', text: 'Reassure client that mild cheese bloating settles calmly in 4 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'MAOIs block intestinal breakdown of <mark>tyramine</mark>, flooding the bloodstream with vasoconstrictive norepinephrine (<mark>BP > 220/120 hypertensive stroke crisis!</mark>). Infuse alpha-blocker <mark>IV Phentolamine</mark> (avoid unopposed beta-blockers!), and ban ALL aged cheeses, cured meats, soy sauce, tap beer, red wine, fava beans, and OTC <mark>pseudoephedrine/dextromethorphan/SSRIs (14-day washout!)</mark>.',
    distractorAudit: {
      A: 'Fatal Serotonin Crisis: Adding an SSRI kills via Serotonin Syndrome!',
      B: 'Correct Rescue: IV Phentolamine drops catecholamine hypertension swiftly.',
      C: 'Paradoxical Surge Hazard: Unopposed Beta blockade leaves alpha-1 vasoconstriction raging fatally.',
      D: 'Hemorrhagic Stroke Risk: Occipital headache + BP 226/132 is active hypertensive emergency.'
    },
    masteryRule: 'MAOI Foods Banned = Aged/Fermented Tyramine (Aged Cheese, Salami, Tap Beer, Red Wine, Soy Sauce, Avocados Overripe) + Ban SSRIs/Cold Meds (14-Day Washout!) → Crisis Antidote = IV Phentolamine!'
  },
  {
    id: 'ph-cn-03',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client stabilized on <mark>Lithium Carbonate (serum trough 0.9 mEq/L)</mark> for Bipolar I Disorder starts <mark>Ibuprofen daily for knee arthritis AND Hydrochlorothiazide for mild ankle swelling</mark> during a summer heatwave. Four days later, <mark>coarse hand tremors, slurred speech, ataxia, vomiting, and confusion</mark> appear (<mark>Lithium 2.1 mEq/L</mark>). Why did Lithium spike into severe toxicity?',
    cues: 'Lithium Toxicity Precipitants | <mark>Dehydration • Low Na+ • NSAIDs • Thiazides • ACEi</mark>',
    options: [
      { key: 'A', text: 'High sodium intake pushed lithium rapidly out into urine.' },
      { key: 'B', text: '<mark>Dehydration, hyponatremia, NSAIDs (Ibuprofen cuts renal prostaglandins), and Thiazide/Loop diuretics/ACE inhibitors force kidneys to reabsorb Lithium furiously in place of Sodium</mark>!' },
      { key: 'C', text: 'Thiazides turn lithium harmlessly inert inside stool.' },
      { key: 'D', text: 'Therapeutic lithium trough target is 2.0–3.5 mEq/L.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Kidneys treat <mark>Lithium identically to Sodium</mark>: dehydration, sweating, low-salt diets, thiazide/loop diuretics, ACE inhibitors, and <mark>NSAIDs (Ibuprofen/Naproxen!)</mark> trigger massive proximal renal Lithium reabsorption! Keep <mark>normal consistent salt + 2–3 L hydration</mark>, target <mark>0.6–1.2 mEq/L</mark>, use acetaminophen instead of NSAIDs, and prep <mark>hemodialysis if Li > 2.0–2.5 + coma/seizures</mark>!',
    distractorAudit: {
      A: 'Reversed Electrolyte Law: HIGH salt pushes lithium OUT safely (lowering levels); LOW salt/sweat/dehydration pulls lithium INTO toxicity!',
      B: 'Correct Mechanisms: Every classic precipitant (NSAIDs + Thiazides + Heat dehydration) drives toxic Li retention.',
      C: 'Opposite Reality: Thiazides spike lithium dangerously.',
      D: 'Toxic Window Trap: Normal maint is 0.6–1.2 mEq/L; > 1.5–2.0 is severe neurotoxicity!'
    },
    masteryRule: 'Lithium (Goal 0.6–1.2; > 1.5 Toxic!) = Normal Consistent Salt + 2.5–3 L Water + NO NSAIDs/Thiazides/ACEi + Watch Early Nausea/Coarse Tremor → Severe > 2.0–2.5 = Hemodialysis!'
  },
  {
    id: 'ph-cn-04',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which monitoring step is STRICTLY REQUIRED by federal FDA REMS pharmacy registry before releasing every single outpatient refill of <mark>Clozapine (Clozaril — atypical antipsychotic)</mark>?',
    cues: 'Clozapine Black-Box REMS | <mark>Life-Threatening Agranulocytosis</mark>',
    options: [
      { key: 'A', text: 'Routine weekly fasting hemoglobin A1c only.' },
      { key: 'B', text: '<mark>Current Absolute Neutrophil Count (ANC) verifying no agranulocytosis (< 1,000–1,500/mm³ hold alert)</mark> — teach client to report ANY sore throat, fever, or mouth sores STAT!' },
      { key: 'C', text: 'Monthly serum lithium trough.' },
      { key: 'D', text: 'Daily urinary specific gravity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clozapine conquers refractory treatment-resistant schizophrenia when others fail, yet carries a severe black-box risk of lethal <mark>agranulocytosis</mark> alongside myocarditis, seizures, and severe constipation/metabolic weight gain—pharmacies physically cannot dispense without verified passing <mark>ANC labs</mark>!',
    distractorAudit: {
      A: 'Incomplete Check: Metabolic weight/lipids/glucose matter too, yet ANC is the strict legal dispensary lock!',
      B: 'Correct Mandate: Strict weekly/biweekly/monthly ANC tracking stops fatal neutropenic sepsis.',
      C: 'Wrong Med: Lithium tracks lithium.',
      D: 'Wrong Condition: Doesn’t screen neutrophil count.'
    },
    masteryRule: 'Clozapine = Refractory Schizophrenia Gold Standard → MANDATORY Frequent ANC (WBC Neutrophil) Blood Draws + Hold & STAT CBC at Any Fever/Sore Throat!'
  },
  {
    id: 'ph-cn-05',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Two days after receiving intramuscular <mark>Haloperidol (Haldol) 5 mg</mark> for acute psychosis, a young adult develops <mark>sudden painful twisting neck spasm (torticollis), upward fixed rolled eyes (oculogyric crisis), and thick protruding tongue stiffness</mark> with normal temperature 37.0°C. What acute EPS reaction occurred and what rescues it STAT?',
    cues: 'Acute Extrapyramidal Dystonia | <mark>Twisted Neck + Rolled Eyes + Normal Temp</mark>',
    options: [
      { key: 'A', text: 'Neuroleptic Malignant Syndrome; infuse IV Dantrolene only.' },
      { key: 'B', text: '<mark>Acute Dystonia (EPS dopamine blockade spasm)</mark> → administer immediate <mark>IM/IV Benztropine (Cogentin) or Diphenhydramine (Benadryl)</mark> restoring ACh/dopamine balance rapidly.' },
      { key: 'C', text: 'Give a higher second dose of Haloperidol 10 mg IM.' },
      { key: 'D', text: 'Permanent irreversible Tardive Dyskinesia needing zero intervention.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Afebrile painful spasmodic neck/eye/laryngeal twisting hours-to-days after high-potency D2 blockade (Haloperidol, Fluphenazine, Metoclopramide) is <mark>Acute Dystonia</mark>—check airway stridor and push <mark>Benztropine or Diphenhydramine</mark> immediately for dramatic minutes-long relief (vs <mark>NMS</mark> which shows high fever 40°C + lead-pipe rigidity + ↑CK → Stop drug + Dantrolene!).',
    distractorAudit: {
      A: 'Differential Error: NMS features burning high fever (>39–40°C), autonomic BP swings, altered LOC, and generalized lead-pipe rigidity, NOT isolated torticollis at 37°C!',
      B: 'Correct Acute EPS Rescue: Benztropine/Diphenhydramine relieves acute dystonic laryngospasm within minutes.',
      C: 'Cruel Escalation: Extra haloperidol causes fatal laryngeal dystonic asphyxiation.',
      D: 'Wrong Timeline: TD takes months/years (lip smacking/pill-rolling) without acute painful spasm relief from Cogentin.'
    },
    masteryRule: 'EPS Emergencies: Acute Dystonia (Torticolis/Rolled Eyes, Normal Temp) = Give Benztropine/Diphenhydramine STAT; Akathisia (Restless Pacing) = Propranolol/Benzo; NMS (40°C Fever + Lead-Pipe Rigidity + ↑CK) = STOP Antipsychotic + Dantrolene + Cooling!'
  },
  {
    id: 'ph-cn-06',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client with <mark>generalized tonic-clonic epilepsy</mark> starting long-term oral <mark>Phenytoin (Dilantin — target serum 10–20 mcg/mL)</mark>, which oral hygiene and IV infusion rules prevent complications?',
    cues: 'Phenytoin Safety Triad | <mark>Gingival Hyperplasia • Level 10–20 • IV 0.9% NS Only</mark>',
    options: [
      { key: 'A', text: 'Flush IV Phenytoin lines strictly with D5W and skip dental cleanings when gums puff.' },
      { key: 'B', text: '<mark>Perform meticulous daily soft-brush oral/gum care and dental checkups (reduces painless <mark>gingival hyperplasia</mark>), NEVER stop abruptly (status epilepticus!), infuse IV phenytoin SLOWLY (≤ 50 mg/min) ONLY in 0.9% NS (precipitates in D5W!), and watch nystagmus/ataxia (> 20) + SJS rash</mark>.' },
      { key: 'C', text: 'Drink alcohol nightly and omit contraception backup safely.' },
      { key: 'D', text: 'Infuse rapid 1,000 mg IV push in 2 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Phenytoin causes <mark>gingival gum overgrowth</mark>, precipitates instantaneously into white crystals inside <mark>D5W</mark> (use 0.9% NS ONLY ≤ 50 mg/min!), induces CYP450 neutralizing oral contraceptives/warfarin, triggers <mark>ataxia/nystagmus > 20 mcg/mL</mark>, and causes <mark>fetal hydantoin teratogenicity</mark>!',
    distractorAudit: {
      A: 'Crystal Embolus Hazard: D5W crystallizes IV phenytoin immediately inside tubing!',
      B: 'Correct Bundle: Soft gum hygiene + NS-only slow IV + level 10–20 + never abruptly stop.',
      C: 'Contraceptive Failure: CYP450 induction breaks hormonal birth control.',
      D: 'Purple Glove & Arrest Hazard: Rapid IV causes hypotension, bradycardia, and severe purple-glove limb necrosis.'
    },
    masteryRule: 'Phenytoin (Level 10–20 mcg/mL) = Soft Dental Care (Gingival Hyperplasia!) + IV 0.9% NS ONLY Slow ≤ 50 mg/min (Crystals in D5W!) + Nystagmus/Ataxia Toxicity + Teratogen + Breaks OCPs!'
  },
  {
    id: 'ph-cn-07',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client taking <mark>Sertraline (SSRI) 100 mg daily</mark> for major depression starts <mark>Tramadol</mark> and over-the-counter <mark>St. John’s Wort</mark>. Hours later, the nurse observes <mark>agitation, fever 39.4°C, diaphoresis, racing HR 132, dilated pupils, trembling ankle clonus, and hyperactive 4+ deep tendon reflexes</mark>. What condition requires halting all serotonergic meds STAT?',
    cues: 'Serotonin Syndrome Triad | <mark>Mental Confusion + Fever/Sweat + Hyperreflexia/Clonus</mark>',
    options: [
      { key: 'A', text: 'Neuroleptic Malignant Syndrome from Haloperidol.' },
      { key: 'B', text: '<mark>Serotonin Syndrome</mark> — discontinue ALL serotonergic agents (SSRIs, SNRIs, Tramadol, Triptans, Linezolid, St. John’s Wort), support cooling/hydration/benzos, and administer <mark>Cyproheptadine</mark>.' },
      { key: 'C', text: 'Normal expected first-week SSRI adjustment.' },
      { key: 'D', text: 'Opioid withdrawal.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember how to split the two feverish psych crises cleanly on every board exam: <mark>Serotonin Syndrome</mark> strikes rapidly within hours of stacking serotonergic drugs (<mark>SSRI/SNRI + Tramadol/Triptan/Linezolid/St. John’s Wort/MAOI</mark>) with <mark>CLONUS / HYPERREFLEXIA / SHIVERING / DIARRHEA</mark> (treat w/ Cyproheptadine); <mark>NMS</mark> follows dopamine blockers (<mark>Haloperidol</mark>) with <mark>"LEAD-PIPE" MUSCLE RIGIDITY & Absent Reflexes</mark> (treat w/ Dantrolene)!',
    distractorAudit: {
      A: 'Distinction Trap: Haloperidol NMS features "lead-pipe" stiff rigidity & suppressed reflexes, NOT 4+ ankle clonus + SSRI/St. John’s Wort!',
      B: 'Correct Identification & Care: Stop all serotonin boosters + cooling + benzos + Cyproheptadine.',
      C: 'Fatal Miss: Hyperthermia + clonus kills fast via rhabdomyolysis/DIC.',
      D: 'Symptom Mismatch: Opioid withdrawal shows rhinorrhea, yawning, goosebumps, normal temp, no clonus.'
    },
    masteryRule: 'Serotonin Syndrome (SSRI+Tramadol/Triptan/Linezolid/St. John’s) = Fever + Sweating + HYPERREFLEXIA/ANKLE CLONUS → Stop All + Benzos + Cooling + Cyproheptadine!'
  },
  {
    id: 'ph-cn-08',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following accidental <mark>overdose of oral Lorazepam (Ativan — Benzodiazepine)</mark>, the ICU resident considers administering <mark>IV Flumazenil (Romazicon)</mark>. Before pushing Flumazenil in a chronic heavy daily benzodiazepine or tricyclic-overdose user, what <mark>life-threatening complication</mark> MUST the nurse prepare against?',
    cues: 'Benzodiazepine Reversal Warning | <mark>Flumazenil Precipitates Status Epilepticus</mark>',
    options: [
      { key: 'A', text: 'Massive hypoglycemic shock.' },
      { key: 'B', text: '<mark>Severe refractory withdrawal SEIZURES (status epilepticus) and cardiac arrhythmias</mark> — prefer gentle airway/breathing support first if chronic user or mixed TCA overdose, and keep seizure airway rescue ready!' },
      { key: 'C', text: 'Permanent kidney stone blockage.' },
      { key: 'D', text: 'Rebound extreme sedation immediately after pushing Flumazenil.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Yes, <mark>Flumazenil</mark> reverses benzodiazepine overdose cleanly in naive procedural-sedation overshoots, BUT ripping GABA sedation off a chronically dependent brain (or mixed <mark>tricyclic antidepressant / seizure</mark> overdose!) triggers <mark>uncontrollable refractory seizures</mark> that won’t respond even to normal benzodiazepine rescue!',
    distractorAudit: {
      A: 'Wrong System: GABA receptors do not drive insulin crashes.',
      B: 'Correct ICU Caution: Check history before pushing Flumazenil; prepare airway/seizure safeguards (and watch re-sedation too since Flumazenil wears off fast!).',
      C: 'Wrong Organ.',
      D: 'Initial Awakening Trap: Immediate reaction is abrupt awakening + agitation/seizures (late re-sedation follows later).'
    },
    masteryRule: 'Benzo Antidote = Flumazenil (ONLY Naive Procedural Overdose Safely — Precipitates Refractory Seizures in Chronic Benzo/TCA Overdose!) + Taper Chronic Benzos Never Abrupt!'
  },
  {
    id: 'ph-cn-09',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A depressed adolescent starts <mark>Fluoxetine (Prozac — SSRI)</mark>. Two weeks later, the teen’s mother notices the teen suddenly has noticeably higher physical energy, starts giving away prized guitar gear, and stops crying. How does the nurse interpret this <mark>FDA SSRI Black-Box danger period</mark>?',
    cues: 'SSRI Early Energy Suicide Paradox | <mark>Weeks 1–4 Activated Energy Before Mood Lift</mark>',
    options: [
      { key: 'A', text: 'Complete miraculous lifelong remission—discontinue close monitoring.' },
      { key: 'B', text: '<mark>HIGHEST SUICIDE COMPLETION RISK</mark>: physical energy improves faster (weeks 1–2) than deep suicidal despair lifts (4–6 weeks), enabling the client to carry out a fatal suicide plan — <mark>perform direct suicide risk assessment immediately</mark>!' },
      { key: 'C', text: 'Expected acute Serotonin Syndrome requiring dantrolene.' },
      { key: 'D', text: 'Normal healthy teenager maturity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'FDA Black-Box warns that during weeks 1–4 of starting/adjusting antidepressants in children, teens, and young adults (<25 yrs), <mark>psychomotor energy surges BEFORE depressed hopelessness clears</mark>—monitor weekly closely for warning cues (giving possessions away, sudden calm euphoria)!',
    distractorAudit: {
      A: 'Fatal Misinterpretation: Sudden energized calm + giving away belongings screams imminent suicide attempt.',
      B: 'Correct Priority: Immediate suicide lethality assessment & safety observation.',
      C: 'Wrong Mechanism: No fever/clonus/autonomic storm present.',
      D: 'Dangerous Dismissal: Giving away valued possessions is an acute suicide cue.'
    },
    masteryRule: 'Antidepressant Black-Box Paradox = Weeks 1–4 Energy Returns Before Mood Lifts → PEAK Suicide Attempt Window in Teens/Young Adults (<25)!'
  },
  {
    id: 'ph-cn-10',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult taking <mark>Valproic Acid (Depakote)</mark> vs. <mark>Carbamazepine (Tegretol)</mark> vs. <mark>Lamotrigine (Lamictal)</mark> for bipolar stabilization/seizures reports specific warning cues. Match each mood-stabilizer/antiepileptic strictly to its signature life-threatening Black-Box warning!',
    cues: 'Mood-Stabilizer Black-Box Alerts | <mark>Valproate • Carbamazepine • Lamotrigine</mark>',
    options: [
      { key: 'A', text: 'Valproic acid carries zero pregnancy neural tube risk.' },
      { key: 'B', text: '<mark>Valproic Acid = Hepatotoxicity, Pancreatitis & Neural Tube Spina Bifida Teratogen; Carbamazepine = Aplastic Anemia/Agranulocytosis & SJS (HLA-B*1502); Lamotrigine = Deadly Stevens-Johnson Syndrome Skin Rash</mark> (STOP at ANY new rash!).' },
      { key: 'C', text: 'Lamotrigine never causes serious skin rashes when doubled fast.' },
      { key: 'D', text: 'Carbamazepine shrinks hepatic enzyme clearance cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know these three massive safety flags cleanly: <mark>Valproate (Liver + Pancreas + Severe Pregnancy Neural Tube + ↓Platelets)</mark>; <mark>Carbamazepine (Bone Marrow Aplastic Anemia/WBC + Low Na+ SIADH + CYP Inducer)</mark>; <mark>Lamotrigine (Titrate SLOW to prevent fatal SJS blister rash — stop at ANY rash!)</mark>.',
    distractorAudit: {
      A: 'Worst Teratogen Error: Valproic acid carries highest neural tube/IQ defect risk in pregnancy!',
      B: 'Correct Safety Triad: Exact matched black-box toxicities.',
      C: 'Fatal Dose-Escalation Trap: Rushing lamotrigine upward (or stacking w/ Valproate!) spikes fatal SJS rash.',
      D: 'Opposite Effect: Carbamazepine is a strong CYP450 INDUCER that even auto-induces its own metabolism!'
    },
    masteryRule: 'Valproate = Liver/Pancreas/Spina Bifida; Carbamazepine = CBC Bone Marrow/SJS/↓Na+; Lamotrigine = STOP at First Skin Rash (SJS)!'
  },
  {
    id: 'ph-cn-11',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching parents of an 8-year-old starting morning <mark>Methylphenidate (Ritalin) or Mixed Amphetamine Salts (Adderall)</mark> for ADHD, which timing and physical growth checks stop insomnia and weight loss?',
    cues: 'ADHD Stimulants Teaching | <mark>Give Morning/Pre-4 PM • Breakfast Before Pill • Height/Weight</mark>',
    options: [
      { key: 'A', text: 'Give extended-release stimulant at 2000 bedtime cleanly to settle night waking.' },
      { key: 'B', text: '<mark>Give dose BEFORE 0800–0900 morning (last short-acting dose ≥ 4–6h before bed!), serve nutrient-dense FULL breakfast BEFORE morning pill hits appetite suppression, monitor weekly weight/height growth curves, and watch BP/HR</mark> (avoid abruptly stopping or sharing!).' },
      { key: 'C', text: 'Avoid weighing the child permanently once appetite decreases.' },
      { key: 'D', text: 'Pair morning Adderall freely with caffeine energy drinks and MAOIs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'CNS stimulants kill daytime appetite and delay sleep; feed a hefty breakfast FIRST before the morning dose kicks in, dose last short-acting tab by 1500–1600, track height/weight closely ("drug holidays" weekends/summer if provider approves!), and never mix with caffeine/MAOIs.',
    distractorAudit: {
      A: 'Severe Insomnia Trap: Nighttime stimulants keep children wide awake all night.',
      B: 'Correct Bundle: Morning timing + big pre-pill breakfast + regular growth tracking + cardiovascular check.',
      C: 'Growth Failure Risk: Missed anorexia stunts linear growth curves.',
      D: 'Arrhythmia/Hypertensive Crisis: Stacking caffeine/MAOIs causes tachycardia/HTN surges.'
    },
    masteryRule: 'ADHD Stimulants (Methylphenidate/Adderall) = Morning/Early Afternoon (Prevent Insomnia!), Big Breakfast BEFORE Med, Track Growth & HR/BP, Schedule II Controlled!'
  },
  {
    id: 'ph-cn-12',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with severe generalized anxiety asks how <mark>Buspirone (BuSpar)</mark> differs from <mark>Alprazolam (Xanax)</mark> when starting daily outpatient therapy today. What patient expectation prevents premature abandonment?',
    cues: 'Non-Habit Anxiolytic Contrast | <mark>Buspirone 2–4 Week Lag vs Immediate Benzo</mark>',
    options: [
      { key: 'A', text: 'Take Buspirone strictly PRN whenever a panic attack strikes abruptly for instant 15-min calm.' },
      { key: 'B', text: '<mark>"Take Buspirone consistently every day—it takes 2 to 4 weeks for full anxiety relief (does NOT work PRN for panic attacks!), causes ZERO physical dependence/sedation/withdrawal, and avoid grapefruit juice."</mark>' },
      { key: 'C', text: 'Buspirone shares severe respiratory arrest when paired lightly with evening meals.' },
      { key: 'D', text: 'Switch abruptly off high-dose daily Alprazolam straight onto Buspirone with zero taper.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Buspirone</mark> lacks GABA sedation, abuse liability, and withdrawal—making it ideal for chronic GAD, YET takes <mark>2–4 weeks daily dosing</mark> (fails PRN panic!) and builds toxicity with <mark>grapefruit juice/MAOIs</mark>. Switching straight from heavy daily Xanax without tapering triggers life-threatening benzo withdrawal seizures!',
    distractorAudit: {
      A: 'PRN Failure Trap: Buspirone never aborts acute panic attacks PRN.',
      B: 'Correct Teaching: Daily consistency, 2–4 wk wait, zero dependence, no grapefruit.',
      C: 'Wrong Class: Benzos suppress respiration; Buspirone spares breathing cleanly.',
      D: 'Withdrawal Seizure Trap: Buspirone doesn’t prevent benzodiazepine withdrawal seizures—taper Xanax gradually!'
    },
    masteryRule: 'Buspirone (BuSpar) = Take Daily Chronic GAD ONLY (Fails PRN Panic! Takes 2–4 Wks!) + Zero Addiction/Respiration Loss + Avoid Grapefruit & Never Cross-Cover Benzo Taper!'
  },
  {
    id: 'ph-cn-13',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before administering <mark>Acetaminophen (Tylenol)</mark> aggressively across multiple postoperative PRN + combination tablets (<mark>Percocet = Oxycodone/Acetaminophen</mark>), what total <mark>24-hour adult daily ceiling</mark> protects the liver from fulminant necrosis?',
    cues: 'Acetaminophen Hidden Dose Stack | <mark>Max 3,000–4,000 mg/Day Healthy (≤ 2,000 Liver/EtOH)</mark>',
    options: [
      { key: 'A', text: '10,000 mg per 24 hours cleanly.' },
      { key: 'B', text: '<mark>Strict max 4,000 mg/day in healthy adults (often capped ≤ 3,000 mg/day OTC safety, and ≤ 2,000 mg/day in chronic alcohol use or liver disease)</mark>, carefully summing ALL hidden acetaminophen inside Percocet/Norco/NyQuil!' },
      { key: 'C', text: 'Hidden acetaminophen inside Percocet doesn’t count toward daily limits.' },
      { key: 'D', text: 'Antidote for acute acetaminophen toxicity is IV Naloxone.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Combination opioids (<mark>Percocet, Norco/Vicodin</mark>) + cold remedies + extra fever Tylenol routinely breach the <mark>4 g (4,000 mg) / 2–3 g compromised</mark> liver threshold, producing toxic NAPQI metabolite liver death (antidote = <mark>N-Acetylcysteine / Mucomyst</mark> within 8–10h!).',
    distractorAudit: {
      A: 'Fatal Hepatotoxicity: 10 g/day triggers fulminant liver failure.',
      B: 'Correct Safety Math: Audit every combo MAR ingredient + enforce 2–4 g cap.',
      C: 'Most Common Cause of ER Liver Failure: Ignoring combo-pill acetaminophen!',
      D: 'Wrong Antidote: Naloxone reverses opioids only; N-Acetylcysteine saves the liver from acetaminophen.'
    },
    masteryRule: 'Acetaminophen Daily Ceiling = ≤ 4 g Healthy (≤ 2–3 g Elderly/Alcohol/Liver); Audit Combo Opioids (Percocet/Norco)! Toxicity Antidote = Acetylcysteine!'
  },
  {
    id: 'ph-cn-14',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>Tricyclic Antidepressant (Amitriptyline, Nortriptyline)</mark> overdose clinical presentation creates an immediate lethal ICU cardiac emergency requiring <mark>IV Sodium Bicarbonate</mark>?',
    cues: 'TCA Overdose Cardiotoxicity | <mark>Wide QRS Ventricular Arrhythmias + Anticholinergic Coma + Seizures</mark>',
    options: [
      { key: 'A', text: 'Mild transient weight gain cleanly over 6 months.' },
      { key: 'B', text: '<mark>Wide QRS > 100 msec / Torsades cardiac arrhythmias, profound hypotension, seizures, and anticholinergic hyperthermia/delirium</mark> — monitor ECG closely and give <mark>IV Sodium Bicarbonate</mark>!' },
      { key: 'C', text: 'Extreme watery salivation and pinpoint pupils.' },
      { key: 'D', text: 'Zero suicide lethality risk even if a full 30-day bottle is swallowed.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'TCAs carry a low lethal index ("1–2 week supply kills!"): toxic overdose blocks cardiac fast Na+ channels (<mark>widening QRS into fatal V-Fib/V-Tach!</mark>), causes intense anticholinergic delirium/retention, and triggers refractory seizures—treated urgently via <mark>IV Sodium Bicarbonate</mark> (avoid Flumazenil!).',
    distractorAudit: {
      A: 'Expected Long-Term Side Effect: Gradual antihistamine weight/appetite gain, non-emergent.',
      B: 'Correct Acute Toxicity Rescue: TCA wide QRS emergency → IV Sodium Bicarbonate + telemetry.',
      C: 'Opposite Cholinergic Trap: TCAs cause hot dry flushed skin and dilated pupils.',
      D: 'Major Suicide Risk Alert: NEVER give depressed suicidal clients huge 90-day unrestricted TCA refills!'
    },
    masteryRule: 'TCA ("-tryptiline" / "-ipramine") = Hot Dry Anticholinergic + Orthostatic + DEADLY Cardiac QRS Overdose (Dispense Small Quantities in Suicide Risk; Antidote = IV Sodium Bicarbonate!).'
  },
  {
    id: 'ph-cn-15',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client prescribed <mark>Zolpidem (Ambien) or Eszopiclone (non-benzo "Z-drug" hypnotic)</mark> for severe insomnia, which strict bedside safety warning prevents <mark>complex sleepwalking/sleep-driving disasters and falls</mark>?',
    cues: 'Hypnotic Sleep Med Safety | <mark>Empty Stomach Bed-Ready + 7–8 Hr Window + Zero Alcohol</mark>',
    options: [
      { key: 'A', text: 'Swallow Zolpidem 1 hour before finishing evening chores so drowsiness helps clean dishes.' },
      { key: 'B', text: '<mark>Take ONLY immediately BEFORE getting straight into bed with a full 7–8 hours available for sleep (short fast onset!), empty stomach for fast sleep, zero alcohol/opioids, and watch elderly falls / complex sleep-driving/eating</mark>.' },
      { key: 'C', text: 'Combine nightly with morphine and a glass of wine cleanly.' },
      { key: 'D', text: 'Use long-term indefinitely as primary chronic treatment in elderly fall-prone adults.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Zolpidem hits within 15–30 minutes causing sudden amnesia/balance collapse if still standing; short-term use ONLY right upon climbing into bed for 7–8h sleep (<mark>Beers Criteria fall warning in older adults!</mark>), never paired with alcohol or opioids.',
    distractorAudit: {
      A: 'Fall/Amnesia Trap: Doing chores post-Ambien causes kitchen falls, burns, and sleepwalking amnesia.',
      B: 'Correct Safety Protocol: Straight into bed w/ 7–8h sleep window, zero alcohol.',
      C: 'Fatal Depressant Synergy: Respiratory arrest hazard.',
      D: 'Beers Criteria Violation: Avoid chronic Z-drugs in older adults (high hip fracture delirium!).'
    },
    masteryRule: 'Zolpidem (Ambien) = Take ONLY Straight Into Bed w/ 7–8h Free Sleep Time (Zero Chores/Alcohol!) + Beers Elderly Hip Fracture Warning!'
  },
  {
    id: 'ph-cn-16',
    domains: ['pharm-cns'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>non-opioid pain adjuvant</mark> safely relieves burning shooting diabetic <mark>neuropathic pain</mark> AND post-herpetic shingles neuralgia when tapered carefully without sudden withdrawal seizures?',
    cues: 'Neuropathic Pain Adjuvants | <mark>Gabapentin / Pregabalin / Duloxetine Safety</mark>',
    options: [
      { key: 'A', text: 'High-dose oral ketorolac (Toradol) continuously for 6 months.' },
      { key: 'B', text: '<mark>Gabapentin (Neurontin), Pregabalin (Lyrica), or Duloxetine (SNRI)</mark> — start low to ease dizziness/sedation, monitor mood/suicidality, adjust in renal CKD, and <mark>never stop abruptly</mark>.' },
      { key: 'C', text: 'Sublingual nitroglycerin.' },
      { key: 'D', text: 'Daily naloxone tablets.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Opioids and NSAIDs work poorly on nerve-firing pain; <mark>gabapentinoids (Gabapentin/Pregabalin)</mark> and <mark>SNRIs (Duloxetine/Venlafaxine)</mark> calm hyperexcitable dorsal-horn pain transmission safely when titrated slowly (<mark>avoid abrupt discontinuation</mark> and <mark>ketorolac > 5 days causes lethal GI bleed/AKI!</mark>).',
    distractorAudit: {
      A: '5-Day Ceiling Trap: Ketorolac (Toradol) carries a strict 5-DAY MAXIMUM limit due to severe GI hemorrhage and acute renal failure!',
      B: 'Correct First-Line Nerve Pain Therapy: Titrate smoothly, fall watch, taper off.',
      C: 'Wrong Mechanism: Nitrates dilate coronary vessels only.',
      D: 'Opposite Effect: Blocks analgesia.'
    },
    masteryRule: 'Neuropathic Shooting/Burning Pain = Gabapentin / Pregabalin / Duloxetine (Never Stop Fast!); Ketorolac (Toradol) Max Limit = 5 DAYS TOTAL (GI Bleed/AKI Hazard!).'
  },
  {
    id: 'ph-cn-17',
    domains: ['pharm-cns'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients demonstrate <mark>safe opioid administration & constipation/respiratory monitoring</mark> across surgical and palliative units? (Select all that apply.)',
    cues: 'Clinical Opioid Safeguards | <mark>Pasero Sedation Scale • Respiratory Rate • Meperidine Bans</mark>',
    options: [
      { key: 'A', text: 'Assess BOTH <mark>sedation level AND respiratory rate/depth</mark> BEFORE giving scheduled/PRN morphine (<mark>sedation ALWAYS precedes respiratory arrest!</mark>).' },
      { key: 'B', text: 'Hold opioids immediately and stimulate/oxygenate if <mark>RR < 12/min</mark> or client cannot stay awake during gentle conversation.' },
      { key: 'C', text: 'Question and avoid chronic repeated <mark>Meperidine (Demerol)</mark> orders in elderly/renal clients (toxic metabolite <mark>normeperidine</mark> causes tremors & seizures!).' },
      { key: 'D', text: 'Avoid using <mark>pentazocine/butorphanol/nalbuphine (mixed agonist-antagonist)</mark> in a client physically dependent on chronic full morphine/oxycodone (<mark>precipitates severe acute pain/withdrawal!</mark>).' },
      { key: 'E', text: 'Discontinue all stool softeners/stimulants automatically because bowel cramps adjust within 2 days.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Sedation scores warn of impending apnea minutes earlier than RR drops; Meperidine normeperidine sparks elderly/CKD seizures; mixed agonist-antagonists (nalbuphine/butorphanol) yank pure opioids off receptors sparking immediate withdrawal!',
    distractorAudit: {
      A: 'Correct Pasero Standard: Progressive drowsiness warns earliest.',
      B: 'Correct Hold Ceiling: RR < 12 or obtundation = Hold & Monitor/Naloxone if needed.',
      C: 'Correct Safety Alert: Never give Meperidine repeatedly or in renal dysfunction/MAOIs!',
      D: 'Correct Interaction Alert: Never mix partial agonist-antagonists onto chronic pure opioid users.',
      E: 'Constipation Trap: Never discontinue bowel prophylaxis on scheduled opioids.'
    },
    masteryRule: 'Opioid Rules = Sedation Precedes Apnea! Hold RR < 12; Keep Naloxone Ready; Never Chronic Meperidine (Seizures!); Never Give Nalbuphine/Butorphanol to Chronic Opioid User!'
  },
  {
    id: 'ph-cn-18',
    domains: ['pharm-cns'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which long-term <mark>atypical (second-generation) antipsychotic metabolic/cardiac risks</mark> (<mark>Olanzapine, Quetiapine, Risperidone, Clozapine, Ziprasidone</mark>) require baseline AND periodic physical tracking? (Select all that apply.)',
    cues: '2nd-Gen Antipsychotic Surveillance | <mark>Metabolic Syndrome • QTc • Elderly Stroke Risk</mark>',
    options: [
      { key: 'A', text: 'Track baseline and regular <mark>BMI/weight, waist circumference, fasting blood glucose (new Diabetes/DKA!), and fasting lipid panel</mark> (highest on Olanzapine/Clozapine).' },
      { key: 'B', text: 'Monitor <mark>ECG QT interval</mark> (especially Ziprasidone/Haloperidol IV/Thioridazine) and orthostatic hypotension.' },
      { key: 'C', text: 'Remember FDA Black-Box Warning: increased mortality from stroke/pneumonia when used for <mark>dementia-related psychosis in older adults</mark>.' },
      { key: 'D', text: 'Perform periodic <mark>AIMS (Abnormal Involuntary Movement Scale)</mark> screening for early tongue/lip Tardive Dyskinesia.' },
      { key: 'E', text: 'Guarantee second-generation atypicals carry ZERO risk of NMS or EPS ever.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Atypical antipsychotics cut acute EPS rates nicely yet cause heavy <mark>metabolic syndrome (weight, diabetes, dyslipidemia)</mark>, carry the <mark>elderly dementia black-box death warning</mark>, prolong QT, and STILL carry non-zero EPS/TD/NMS risks requiring AIMS monitoring!',
    distractorAudit: {
      A: 'Correct Metabolic Bundle: Weight + waist + BG + lipids essential.',
      B: 'Correct Cardiac Track: QT prolongation + orthostasis.',
      C: 'Correct FDA Warning: Avoid chemical restraint antipsychotics for dementia agitation.',
      D: 'Correct Screening: Early AIMS catches TD early.',
      E: 'False Security: Though lower than Haloperidol, Risperidone/Olanzapine/etc. CAN still trigger EPS, TD, and fatal NMS!'
    },
    masteryRule: 'Atypical Antipsychotics ("-pine" / "-done" / Aripiprazole) = Track Weight, Glucose, Lipids + Elderly Dementia Black-Box Warning + AIMS Screen (Ziprasidone = Take w/ Food & QT Watch!).'
  },
  {
    id: 'ph-cn-19',
    domains: ['pharm-cns'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Teaching a family about <mark>chronic anti-epileptic drug (AED)</mark> management (<mark>Levetiracetam, Valproate, Phenytoin, Carbamazepine</mark>), which critical safety directives stop breakthrough seizures? (Select all that apply.)',
    cues: 'Epilepsy Lifelong Pharmacology | <mark>Never Stop Fast • Driving Laws • Med Alert</mark>',
    options: [
      { key: 'A', text: '<mark>NEVER abruptly skip or discontinue anticonvulsant medications</mark>—missing doses is the #1 trigger of lethal <mark>Status Epilepticus</mark>.' },
      { key: 'B', text: 'Avoid alcohol, extreme sleep deprivation, and OTC sedating antihistamines/stimulants that lower seizure threshold.' },
      { key: 'C', text: 'Observe strict state DMV driving bans until seizure-free interval clears medically, and wear Medical Alert ID.' },
      { key: 'D', text: 'Report new severe behavioral irritability/suicidal thoughts (FDA AED class warning) or blistering SJS rash immediately.' },
      { key: 'E', text: 'Stop taking antiepileptic drugs automatically if 3 straight months remain seizure-free.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Stopping AEDs prematurely triggers rebound <mark>status epilepticus</mark>—only physicians taper carefully years after seizure-free EEGs! Sleep hygiene, zero alcohol/triggers, suicide/rash surveillance, and state driving clearance save lives.',
    distractorAudit: {
      A: 'Correct #1 Mandate: Strict unbroken dosing prevents status epilepticus.',
      B: 'Correct Trigger Avoidance: Sleep deprivation + EtOH trigger seizures cleanly.',
      C: 'Correct Legal/Safety Standard: Protects self & public motorists.',
      D: 'Correct Class Warning: Watch mood/suicidality on Levetiracetam (Keppra rage!) & SJS rash.',
      E: 'Fatal Relapse Trap: Never self-stop AEDs after brief seizure-free stretches.'
    },
    masteryRule: 'Seizure Med Rules = NEVER Stop Abruptly (#1 Status Epilepticus Cause!), Avoid Sleep Loss/Alcohol, Watch Keppra Irritability/Mood & AED Suicidality/SJS Rash!'
  },
  {
    id: 'ph-cn-20',
    domains: ['pharm-cns'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>psychiatric emergency medication reactions</mark> require immediate drug cessation and emergency antidote/medical stabilization? (Select all that apply.)',
    cues: 'Psychotropic Emergency Recognition | <mark>NMS • Serotonin • Dystonia • Hypertensive • Lithium</mark>',
    options: [
      { key: 'A', text: 'High temp 40.5°C + "lead-pipe" generalized muscle rigidity + BP swings + high CK after starting Haloperidol (<mark>Neuroleptic Malignant Syndrome → STOP + Dantrolene/Bromocriptine</mark>).' },
      { key: 'B', text: 'Ankle clonus + shivering + 39.3°C fever + diarrhea after stacking Fluoxetine + Tramadol (<mark>Serotonin Syndrome → STOP + Cooling/Benzos + Cyproheptadine</mark>).' },
      { key: 'C', text: 'Serum Lithium 2.3 mEq/L + coarse hand tremor + slurred speech + vomiting + ataxia (<mark>Severe Lithium Toxicity → HOLD + IV NS + Hemodialysis eval</mark>).' },
      { key: 'D', text: 'BP 218/128 + stiff occipital headache + chest pain after Phenelzine + salami/aged cheese (<mark>MAOI Hypertensive Crisis → IV Phentolamine</mark>).' },
      { key: 'E', text: 'Slight dry mouth during week 1 of Amitriptyline.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Mastering the exact clinical signatures + emergency fixes for NMS, Serotonin Syndrome, Lithium Toxicity, and MAOI Hypertensive Crisis covers over 80% of critical psychopharmacology board items.',
    distractorAudit: {
      A: 'Correct NMS Emergency.',
      B: 'Correct Serotonin Emergency.',
      C: 'Correct Lithium Emergency.',
      D: 'Correct MAOI Emergency.',
      E: 'Expected Anticholinergic Annoyance: Manage calmly with sugarless candy/sips, not an emergency.'
    },
    masteryRule: '4 Psych Emergencies: NMS = Fever + Lead-Pipe → Dantrolene; Serotonin = Fever + Clonus → Cyproheptadine; MAOI+Cheese = BP 220 → Phentolamine; Lithium >2.0 = Ataxia/Vomiting → Dialysis!'
  },
  {
    id: 'ph-cn-21',
    domains: ['pharm-cns'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which long-acting or stabilization strategies verify successful safe outpatient outcomes in chronic psychiatric pharmacotherapy? (Select all that apply.)',
    cues: 'Psychotropic Outcome Verification | <mark>Clozapine ANC • LAI Depot • Lithium Levels</mark>',
    options: [
      { key: 'A', text: 'Long-acting injectable depot antipsychotics (<mark>Haloperidol Decanoate / Paliperidone Sustenna</mark>) maintain therapeutic steady levels cleanly for clients struggling with daily oral pill adherence.' },
      { key: 'B', text: 'Client on <mark>SSRIs (Escitalopram)</mark> understands full therapeutic mood improvement typically requires <mark>4 to 6 weeks</mark> before judging failure.' },
      { key: 'C', text: 'Client stabilized on <mark>Lithium 0.8 mEq/L</mark> displays zero hand tremors, normal speech, balanced TSH/Creatinine, and steady hydration.' },
      { key: 'D', text: 'Abruptly stopping Venlafaxine/Paroxetine causes zero discontinuation flu-like "brain zaps" or dizziness.' },
      { key: 'E', text: 'Client on <mark>Naltrexone</mark> for alcohol/opioid maintenance confirms complete <mark>opioid abstinence for ≥ 7–10 days PRIOR</mark> to starting so acute precipitated withdrawal doesn’t strike.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Long-acting depots fix non-adherence; SSRIs/SNRIs take 4–6 weeks full mood relief AND require <mark>gradual tapering to avoid painful discontinuation syndrome ("brain zaps"/vertigo, worst on short-half-life Paroxetine/Venlafaxine!)</mark>; Naltrexone blocks mu receptors requiring 7–10 days opioid-free beforehand!',
    distractorAudit: {
      A: 'Correct Adherence Tool: IM depot bridges compliance reliably.',
      B: 'Correct Timeline: Prevents premature week-2 self-discontinuation.',
      C: 'Correct Therapeutic Lithium Outcome: Clean safety labs (watch Lithium-induced hypothyroidism & nephrogenic diabetes insipidus!).',
      D: 'Discontinuation Trap: Stopping Venlafaxine/Paroxetine/SSRIs suddenly triggers severe vertigo, flu aches, nausea, and electric "brain zaps"!',
      E: 'Correct Safety Precaution: Giving opioid-blocker Naltrexone onto active opioids sparks violent precipitated withdrawal!'
    },
    masteryRule: 'SSRI/SNRI Need 4–6 Wks Onset & Taper Slowly (Avoid Discontinuation Zaps!); Naltrexone = Must Be Opioid-Free 7–10 Days First + Watch Liver!'
  },

  // ==================== DOMAIN 27: pharm-high-alert (15 Single + 5 SATA = 20 new; +5 existing = 25 total) ====================
  {
    id: 'ph-ha-01',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU nurse receives STAT verbal/MAR transfer orders to hang a continuous <mark>IV Potassium Chloride 40 mEq/100 mL concentrated piggyback rider</mark> via peripheral hand vein over 1 hour. Why MUST the nurse intercept and hold this order immediately?',
    cues: 'Concentrated IV Potassium Trap | <mark>40 mEq/hr Peripheral Line Exceeds Lethal Max Rate</mark>',
    options: [
      { key: 'A', text: 'Concentrated KCl 40 mEq/hr peripheral pushes effortlessly when diluted.' },
      { key: 'B', text: '<mark>Infusing 40 mEq/hr peripherally exceeds the strict 10 mEq/hr peripheral limit 4-fold</mark> (causing severe burning phlebitis and hyperkalemic cardiac arrest!) — require <mark>central line + telemetry + ≥ 2–4 hr controlled pump rate</mark>, and ALWAYS confirm <mark>urine output ≥ 30 mL/hr</mark>.' },
      { key: 'C', text: 'Switch the 40 mEq potassium rider directly to IV push over 3 minutes.' },
      { key: 'D', text: 'Hang wide-open off-pump on gravity drip.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Joint Commission banned undiluted KCl vials from nursing floors because pushing or racing > 10 mEq/hr peripherally (> 20 mEq/hr centrally on ICU telemetry!) triggers <mark>fatal hyperkalemic ventricular fibrillation</mark>!',
    distractorAudit: {
      A: 'Tissue & Cardiac Hazard: 40 mEq/100 mL destroys peripheral veins and stops heart muscle.',
      B: 'Correct Safety Intercept: Protect vein/heart via central access, continuous ECG, slow pump ≤ 10–20 mEq/hr, and confirm UOP ≥ 30 mL/hr.',
      C: 'Instant Murder Trap: IV push KCl executes capital punishment physiology.',
      D: 'Runaway Overdose Trap: High-alert electrolytes NEVER infuse off smart pumps.'
    },
    masteryRule: 'IV KCl Iron Rules = Never IV Push, Always Smart Pump, Confirm UOP ≥ 30 mL/hr, Peripheral Max 10 mEq/hr (Central Telemetry Max 20 mEq/hr)!'
  },
  {
    id: 'ph-ha-02',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert antidote-to-toxicity emergency pair</mark> correctly reverses acute overdose of <mark>IV/SubQ Beta-Blocker (Metoprolol) OR Calcium Channel Blocker (Verapamil/Diltiazem)</mark> refractory to atropine?',
    cues: 'ICU Toxicology Antidotes | <mark>Refractory Beta-Blocker / CCB Shock</mark>',
    options: [
      { key: 'A', text: 'IV Flumazenil 0.2 mg' },
      { key: 'B', text: '<mark>High-dose IV Glucagon</mark> (bypasses blocked Beta-1 receptors to elevate cAMP contractility/HR!) + <mark>IV Calcium Chloride/Gluconate</mark> (for CCB blockade) + High-Dose Insulin Euglycemia.' },
      { key: 'C', text: 'IV Protamine Sulfate 50 mg' },
      { key: 'D', text: 'Oral Acetylcysteine' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember this prized critical-care antidote: when massive beta-blocker overdose locks cardiac beta-receptors into HR 28/shock where Atropine fails, <mark>IV Glucagon</mark> activates cardiac adenylate cyclase through its own separate glucagon receptor, restoring heart rate and BP immediately!',
    distractorAudit: {
      A: 'Wrong Overdose: Flumazenil reverses benzodiazepines only.',
      B: 'Correct ICU Antidote: High-dose IV Glucagon (and Calcium + Insulin/Dextrose for severe CCB shock!).',
      C: 'Wrong Overdose: Protamine reverses heparin only.',
      D: 'Wrong Overdose: Acetylcysteine saves liver from acetaminophen only.'
    },
    masteryRule: 'Antidote Mastery: Beta-Blocker Overdose Shock = High-Dose IV Glucagon; CCB Shock = IV Calcium + Glucagon + Insulin-Dextrose!'
  },
  {
    id: 'ph-ha-03',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU client receiving continuous <mark>IV Nitroglycerin drip (mcg/min)</mark> for unstable angina develops a sudden drop in blood pressure from <mark>128/78 down to 78/44 mmHg</mark>. What is the bedside nurse’s IMMEDIATE first action?',
    cues: 'Vasoactive IV Drip Titration | <mark>Nitroglycerin Sudden Hypotension BP 78/44</mark>',
    options: [
      { key: 'A', text: 'Leave drip running unchanged and wait 30 minutes to repeat automatic cuff.' },
      { key: 'B', text: '<mark>Titrate down/STOP IV Nitroglycerin drip immediately per titration parameters, lower HOB flat/elevate legs (Shock recovery unless pulmonary edema!), check glass/non-PVC tubing compatibility, and notify provider/infuse cautious NS if ordered</mark>.' },
      { key: 'C', text: 'Increase nitroglycerin pump speed to improve chest pain.' },
      { key: 'D', text: 'Give oral furosemide 80 mg immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'IV nitroglycerin has an ultra-short <mark>2–4 minute half-life</mark>; pausing/titrating down the infusion restores BP within minutes! Remember also standard PVC plastic absorbs up to 80% of nitroglycerin—use <mark>special non-PVC polyethylene tubing & glass bottles</mark>!',
    distractorAudit: {
      A: 'Shock Collapse: Leaving vasodilators infusing at BP 78/44 causes coronary/brain infarction.',
      B: 'Correct ICU Action: Pause vasodilator immediately + recover venous return + non-PVC tubing verify.',
      C: 'Lethal Drop: Vasodilating further halts coronary perfusion.',
      D: 'Shock Escalation: Diuretics crash intravascular preload even further.'
    },
    masteryRule: 'IV Nitroglycerin Drip = Use Glass Bottle + Non-PVC Tubing (Standard PVC Absorbs Drug!) + Check BP q5–15m + Hold/Lower Immediately for SBP < 90–100!'
  },
  {
    id: 'ph-ha-04',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receiving continuous <mark>IV Magnesium Sulfate 2 g/hr</mark> for severe eclampsia prevention has these bedside assessment cues: <mark>BP 128/76, HR 80, RR 14, Urine output 48 mL/hr, Patellar DTRs 2+, Serum Magnesium 5.6 mEq/L</mark>. What is the nurse’s safest action?',
    cues: 'Therapeutic Magnesium Level Audit | <mark>5.6 mEq/L (Target 4–7) + Intact DTRs/UOP/RR</mark>',
    options: [
      { key: 'A', text: 'STOP magnesium immediately and push IV Calcium Gluconate because 5.6 exceeds normal 2.1.' },
      { key: 'B', text: '<mark>Continue current magnesium infusion smoothly and keep monitoring hourly — 4–7 mEq/L is the exact THERAPEUTIC eclamptic seizure-prevention target</mark> paired with intact 2+ DTRs, RR ≥ 12, and UOP ≥ 30 mL/hr!' },
      { key: 'C', text: 'Double drip rate immediately to push magnesium above 12 mEq/L.' },
      { key: 'D', text: 'Remove bedside IV Calcium Gluconate completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Do NOT get fooled by normal baseline Mg (1.3–2.1 mEq/L)! Therapeutic seizure-prevention <mark>obstetric MgSO4 intentionally runs at 4.0–7.0 mEq/L (4.8–8.4 mg/dL)</mark>. As long as <mark>DTRs stay present (+1/+2), RR ≥ 12, and UOP ≥ 30 mL/hr</mark>, continue infusion safely!',
    distractorAudit: {
      A: 'Classic Exam Trap: Stopping at 5.6 mEq/L leaves an eclamptic mother unprotected against lethal tonic-clonic seizures!',
      B: 'Correct Judgment: Therapeutic range 4–7 mEq/L + safe physical indicators.',
      C: 'Fatal Toxicity: Levels > 8–10 mEq/L cause respiratory arrest and cardiac block.',
      D: 'Safety Hazard: ALWAYS keep IV Calcium Gluconate taped/accessible at bedside during any MgSO4 drip!'
    },
    masteryRule: 'OB Eclampsia Magnesium Target = 4.0–7.0 mEq/L! Hold + Give Calcium Gluconate ONLY If Absent DTRs (0), RR < 12, UOP < 30 mL/hr, or Level > 7–8 mEq/L!'
  },
  {
    id: 'ph-ha-05',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>ICU rapid-acting antihypertensive</mark> (<mark>IV Nicardipine, IV Labetalol, IV Esmolol, IV Clevidipine</mark>) safety check prevents severe lipid emulsion overload OR acute pulmonary/arterial collapse?',
    cues: 'Lipid-Formulated ICU Drugs | <mark>Propofol & Clevidipine Tubing Change q12h + Lipid Calorie/Soy-Egg Check</mark>',
    options: [
      { key: 'A', text: 'Leave IV <mark>Propofol</mark> or <mark>Clevidipine</mark> milky lipid emulsion tubing hanging continuously for 96 hours without changing.' },
      { key: 'B', text: '<mark>Change Propofol / Clevidipine lipid infusion tubing & bottle strictly every 12 hours</mark> (bacterial growth medium sepsis risk!), monitor serum triglycerides, keep ventilator airway ready for Propofol apnea, and count lipid calories (1.1 kcal/mL for Propofol!).' },
      { key: 'C', text: 'Push Propofol rapidly to calm non-intubated floor anxiety safely.' },
      { key: 'D', text: 'Use Esmolol liberally in severe decompensated bradycardic heart block.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'White lipid emulsion drips (<mark>Propofol, Clevidipine</mark>) support explosive bacterial contamination—replace bottle & tubing <mark>every 12 hours strictly</mark>, watch green harmless urine/triglycerides/PRIS acidosis on Propofol, and ONLY give Propofol to mechanically ventilated/monitored intubated airways!',
    distractorAudit: {
      A: 'Bacterial Sepsis Hazard: Hanging milky lipids > 12h breeds lethal gram-negative sepsis.',
      B: 'Correct ICU Bundle: 12-hour aseptic swap + triglycerides + strict airway ventilation!',
      C: 'Fatal Apnea: Propofol causes instant apnea within seconds—BANNED on unmonitored general medical wards without airway control.',
      D: 'Fatal Asystole: Beta-blockers kill AV heart blocks.'
    },
    masteryRule: 'Propofol / Clevidipine Milky Lipid Drips = Swap Bottle & Tubing Strictly q12h (Sepsis Growth!) + Intubated Ventilator Airway Only + Track Triglycerides & Green Harmless Urine (Propofol)!'
  },
  {
    id: 'ph-ha-06',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before infusing <mark>IV Alteplase (tPA — Recombinant Tissue Plasminogen Activator)</mark> for an acute <mark>ischemic stroke within the 3-hour window</mark>, what strict systolic/diastolic blood pressure ceiling MUST be controlled gently BEFORE AND FOR 24 HOURS AFTER tPA?',
    cues: 'tPA Neuro Stroke Safety Ceiling | <mark>Prevent Fatal Intracerebral Hemorrhagic Conversion</mark>',
    options: [
      { key: 'A', text: 'Allow BP comfortably up to 220/125 during Alteplase infusion.' },
      { key: 'B', text: '<mark>Must hold BP strictly < 185/110 mmHg PRIOR to tPA bolus</mark> (using IV Labetalol/Nicardipine) and maintain strictly <mark>< 180/105 mmHg for ≥ 24 hours afterward</mark>, checking neuro Q15–30m with ZERO anticoagulants/antiplatelets x 24h!' },
      { key: 'C', text: 'Give subcutaneous Enoxaparin and oral Aspirin immediately alongside IV Alteplase.' },
      { key: 'D', text: 'Insert an aggressive indwelling Foley catheter and central subclavian stick right during tPA.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Uncontrolled arterial pressure during active fibrinolysis blasts ischemic fragile brain capillaries into massive fatal hemorrhagic transformation! Enforce <mark>< 185/110 pre-tPA and < 180/105 post-tPA</mark>, <mark>avoid ALL invasive punctures/Foleys/NGs/blood thinners for 24 hours</mark>, and <mark>stop infusion + STAT Head CT immediately</mark> if sudden headache, vomiting, BP spike, or neuro decline hits!',
    distractorAudit: {
      A: 'Fatal Hemorrhage: High BP blasts tPA clots into brain hemorrhage.',
      B: 'Correct Stroke Protocol: Strict BP ceilings + q15m neuro checks + zero anticoagulants/sticks for 24h.',
      C: 'Fatal Bleed Stack: Hold ASA/Heparin/LMWH for 24 hours until follow-up CT confirms zero hemorrhage!',
      D: 'Uncontrolled Bleed Sites: Place any essential IV lines BEFORE starting tPA; avoid central sticks/NGs/IMs after starting.'
    },
    masteryRule: 'Stroke tPA Laws = Non-Contrast CT First + Last Known Well < 3–4.5h + BP < 185/110 Pre / < 180/105 Post + NO Anticoagulants/Invasive Sticks x 24h + Headache/Neuro Drop = STOP & STAT CT!'
  },
  {
    id: 'ph-ha-07',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which emergency <mark>Iron / Lead / Heavy Metal Chelation Antidote</mark> or <mark>Methemoglobinemia / Cyanide Rescue Pair</mark> matches cleanly for pediatric or ICU toxicology?',
    cues: 'ICU & Pediatric Antidote Mastery | <mark>Deferoxamine • Succimer/EDTA • Methylene Blue • Hydroxocobalamin</mark>',
    options: [
      { key: 'A', text: 'Treat toxic accidental pediatric Iron vitamin overdose using Protamine Sulfate.' },
      { key: 'B', text: '<mark>Iron Overdose → IV Deferoxamine (causes harmless pinkish-orange "vin rose" urine!); Lead Toxicity → Oral Succimer / IV EDTA-Dimercaprol; Benzocaine Methemoglobinemia (chocolate brown blood + SpO2 85% unresponsive to O2) → IV Methylene Blue; Cyanide Smoke → Hydroxocobalamin</mark>.' },
      { key: 'C', text: 'Use Naloxone to clear toxic pediatric lead ingestion.' },
      { key: 'D', text: 'Treat Digoxin intoxication with Vitamin K.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Exact high-alert poisoning antidotes prevent fatal toxicity across specialty ICUs: Iron → Deferoxamine; Lead → Succimer/EDTA (watch kidney & Ca2+ + notify social/paint removal!); Methemoglobinemia (local benzocaine/dapsone spray → SpO2 stuck ~85% despite 100% O2!) → Methylene Blue; House-fire Cyanide → Hydroxocobalamin (Cyanokit — bright harmless pink/red skin & urine!).',
    distractorAudit: {
      A: 'Wrong Class: Protamine fixes heparin only.',
      B: 'Correct Antidote Pairs: Spot-on ICU/Peds board toxicology!',
      C: 'Wrong Class: Naloxone fixes opioids only.',
      D: 'Wrong Class: Digoxin toxicity antidote is Digoxin Immune Fab (Digibind).'
    },
    masteryRule: 'Toxicology Antidotes = Iron → Deferoxamine; Lead → Succimer/EDTA; Cyanide → Hydroxocobalamin; Methemoglobinemia (85% Refractory SpO2 Post-Benzocaine) → Methylene Blue!'
  },
  {
    id: 'ph-ha-08',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU nurse sets up an <mark>insulin regular IV drip (100 units in 100 mL 0.9% NS = 1 unit/mL)</mark> ordered for <mark>DKA at 0.1 units/kg/hr</mark> for a client weighing <mark>70 kg</mark>. What rate (mL/hr) must be verified by TWO RNs on the pump?',
    cues: 'High-Alert Insulin Infusion Math | <mark>0.1 units × 70 kg = 7 units/hr at 1 unit/mL</mark>',
    options: [
      { key: 'A', text: '0.7 mL/hr' },
      { key: 'B', text: '<mark>7 mL/hr</mark>' },
      { key: 'C', text: '70 mL/hr' },
      { key: 'D', text: '14 mL/hr' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Ordered rate = 0.1 units × 70 kg = <mark>7 units/hr</mark>. Standard 1:1 bag (100 units / 100 mL = <mark>1 unit/mL</mark>) means <mark>7 units/hr ÷ 1 unit/mL = 7 mL/hr</mark>. Always execute an independent two-RN bedside calculation check!',
    distractorAudit: {
      A: '10x Under-Dose Error: Fails to clear dangerous ketoacidosis.',
      B: 'Correct Calculation: 7 units/hr = 7 mL/hr.',
      C: '10x Lethal Overdose: 70 units/hr crashes glucose and potassium into lethal arrest!',
      D: 'Double-Dose Error: 0.2 units/kg/hr double prescribed rate.'
    },
    masteryRule: 'Standard 1:1 Regular Insulin Bag (100 units/100 mL) Means Desired Units/Hr = Exact Pump mL/Hr + Mandatory Dual-RN Bedside Verification!'
  },
  {
    id: 'ph-ha-09',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Administering rapid bolus <mark>IV Adenosine 6 mg</mark> for stable refractory <mark>Supraventricular Tachycardia (SVT HR 196 bpm)</mark>, how MUST the nurse inject the syringe so the drug reaches the AV node before enzymes destroy it in under 10 seconds?',
    cues: 'Adenosine Ultra-Short Half-Life (< 10 Sec) | <mark>Large Proximal Antecubital IV + Slam Flush + Telemetry</mark>',
    options: [
      { key: 'A', text: 'Dilute inside a 100 mL bag to run slowly over 30 minutes via small hand vein.' },
      { key: 'B', text: '<mark>Place in a large proximal (antecubital) IV closest to heart with three-way stopcock: push Adenosine RAPIDLY in 1–2 seconds immediately followed by rapid 20 mL 0.9% NS slam flush, running continuous ECG strip</mark> (expect brief 4–6 sec flatline asystole pause!).' },
      { key: 'C', text: 'Panic and start chest compressions during the expected 3-second conversion pause while patient remains awake.' },
      { key: 'D', text: 'Administer orally with warm caffeine coffee.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Adenosine’s serum half-life is <mark>< 10 seconds</mark>! Slow or distal hand drips break down before hitting the heart; slam-push over 1–2 sec + immediate 20 mL NS flush into an antecubital vein while warning the client of brief <mark>4–6 second chest pressure/impending doom pause</mark> on continuous rhythm print!',
    distractorAudit: {
      A: 'Zero Efficacy: Enzymes completely destroy adenosine in < 10 seconds before hitting AV node.',
      B: 'Correct ACLS Technique: Proximal IV + 1–2 sec push + rapid 20 mL flush + continuous ECG.',
      C: 'Expected Transient Pause: A brief 2–6 sec sinus pause precedes normal sinus conversion (stay ready only if prolonged > 10–15s or pulseless!).',
      D: 'Zero Absorption & Antagonist: Caffeine blocks adenosine receptors directly!'
    },
    masteryRule: 'Adenosine (SVT < 10s Half-Life!) = Proximal Large Antecubital IV + Fast 1–2s Push + Immediate 20 mL NS Slam Flush + Print Continuous ECG Strip (Brief Pause Expected!).'
  },
  {
    id: 'ph-ha-10',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU nurse monitors a client receiving <mark>continuous IV Heparin infusion</mark> who is also transitioning onto oral <mark>Warfarin 5 mg</mark> for new pulmonary embolism. Today’s labs read: <mark>aPTT 68 seconds (therapeutic) and INR 1.3 (subtherapeutic)</mark>. Should the nurse discontinue the IV Heparin drip right now?',
    cues: 'Heparin-to-Warfarin Bridge Law | <mark>INR Still 1.3 (< 2.0) + Transient Clotting Factor Drop Trap</mark>',
    options: [
      { key: 'A', text: 'Yes—stop IV heparin immediately after the very first dose of oral warfarin.' },
      { key: 'B', text: '<mark>NO — continue overlapping IV Heparin AND oral Warfarin simultaneously for ≥ 5 days AND until INR stabilizes strictly ≥ 2.0–3.0 on two consecutive draws</mark> (early Protein C/S depletion before factors II/X fall makes early warfarin transiently hypercoagulable!).' },
      { key: 'C', text: 'Hold warfarin forever whenever aPTT hits 68 seconds.' },
      { key: 'D', text: 'Double heparin rate until INR hits 5.0.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because warfarin clears anticoagulant Protein C (< 8h half-life) FASTER than procoagulant Factor II prothrombin (60–72h half-life!), stopping heparin early causes <mark>paradoxical clotting/skin necrosis</mark>. Overlap Heparin + Warfarin for <mark>minimum 5 days AND until therapeutic INR ≥ 2.0–3.0</mark>!',
    distractorAudit: {
      A: 'Fatal Clot Extension: Takes 3–5 days for warfarin to deplete prothrombin II/X.',
      B: 'Correct Anticoagulation Bridge: Prevents fatal recurrent PE during warfarin loading.',
      C: 'Misreads Separate Pathways: aPTT 68 tracks heparin; INR 1.3 tracks warfarin safely.',
      D: 'Hemorrhage Trap: Heparin maintains aPTT 60–80 while warfarin builds INR to 2–3.'
    },
    masteryRule: 'Warfarin Transition Bridge = Overlap Heparin/Enoxaparin ≥ 5 Days AND Until INR Stays ≥ 2.0–3.0 for ≥ 24 Hours (Because Factor II Takes Days & Protein C Drops Fast!).'
  },
  {
    id: 'ph-ha-11',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>neuromuscular blocking paralytic (Succinylcholine, Vecuronium, Rocuronium)</mark> safety mandate is MOST CRITICAL to verify before administering maintenance doses to a ventilated ICU patient?',
    cues: 'ICU Paralytic Safety | <mark>ZERO Analgesia/Sedation Effect + Mandatory Mechanical Ventilation</mark>',
    options: [
      { key: 'A', text: 'Paralytics simultaneously induce deep painless sleep so sedation/opioids aren’t needed.' },
      { key: 'B', text: '<mark>Neuromuscular blockers induce total diaphragm/skeletal paralysis with ZERO analgesia and ZERO amnesia/sedation — ALWAYS infuse continuous Sedation + Analgesia concurrently AND ensure mechanical ventilation is active</mark> (plus keep <mark>Train-of-Four</mark> & eye lubrication!).' },
      { key: 'C', text: 'Give Vecuronium IV push calmly on a general surgical floor without ventilator support.' },
      { key: 'D', text: 'Rely solely on facial grimacing to detect pain during deep paralysis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Nothing terrifies nursing students/patients more than an awake paralyzed ICU client: <mark>Vecuronium/Cisatracurium/Succinylcholine paralyze muscles ONLY</mark>—clients hear, think, and feel 100% surgical pain unless <mark>Sedation + Analgesia</mark> run continuously alongside eye drops/taping (lost blink!), DVT protection, and peripheral nerve <mark>Train-of-Four</mark> monitoring!',
    distractorAudit: {
      A: 'Horrific Psychological Torture: Paralyzed clients feel full pain/panic if sedation isn’t infusing.',
      B: 'Correct ICU Mandate: Ventilated airway + Continuous Sedation + Analgesia + Eye Protection + Train-of-Four.',
      C: 'Instant Fatal Suffocation: Kills any non-ventilated client in minutes.',
      D: 'Impossible Assessment: Paralytics abolish facial/limb movement—monitor unexplained sudden tachycardia/hypertension/tearing instead!'
    },
    masteryRule: 'Paralytics ("-curium" / "-curonium" / Succinylcholine) = Ventilator Mandatory + Continuous Sedation + Analgesia FIRST (Zero Pain/Sleep Effect!) + Eye Gel/Taping + Train-of-Four!'
  },
  {
    id: 'ph-ha-12',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU client receiving continuous <mark>IV Oxytocin (Pitocin)</mark> for labor augmentation exhibits uterine contractions occurring every <mark>90 seconds lasting 100 seconds (<mark>tachysystole > 5 in 10 min</mark>) followed by repetitive late FHR decelerations</mark>. What is the FIRST priority nursing step?',
    cues: 'High-Alert Uterotonic Safety | <mark>Tachysystole + Late Decels</mark>',
    options: [
      { key: 'A', text: 'Increase oxytocin by 4 mU/min to finish stage 1 quickly.' },
      { key: 'B', text: '<mark>TURN OFF / STOP IV Oxytocin infusion IMMEDIATELY</mark>, turn client onto left lateral side, infuse non-oxytocin IV fluid bolus, apply 10 L/min non-rebreather O2 mask, and prepare Terbutaline if hyperstimulation persists.' },
      { key: 'C', text: 'Place client flat supine and hold breath.' },
      { key: 'D', text: 'Check cervical dilation every 5 minutes without shutting Pitocin off.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hyperstimulated tetanic contractions pinch off maternal placental blood exchange causing fetal hypoxia (<mark>late decelerations</mark>); <mark>STOP IV Oxytocin immediately</mark> (primary cause!) while executing intrauterine resuscitation (left side, IV fluids, O2).',
    distractorAudit: {
      A: 'Fetal Asphyxiation & Uterine Rupture: Increasing Pitocin ruptures uterus fatally.',
      B: 'Correct Priority #1: Stop Oxytocin + LION/Intrauterine resuscitation.',
      C: 'Aortocaval Compression: Supine collapses uteroplacental flow further.',
      D: 'Fatal Delay: Oxytocin stops immediately BEFORE further delays.'
    },
    masteryRule: 'OB Oxytocin Stop Triggers = Contractions > 5 in 10 Min (or > 90s Long / Resting < 30–60s) OR Category II/III Late/Prolonged Decelerations → STOP PITOCIN FIRST!'
  },
  {
    id: 'ph-ha-13',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>calcium-channel electrolyte emergency mix-up</mark> (<mark>IV Calcium Chloride vs. IV Calcium Gluconate</mark>) prevents severe tissue necrosis in non-central IV access during urgent hypocalcemia/hyperkalemia rescue?',
    cues: 'High-Alert Parenteral Calcium | <mark>3× Elemental Potency & Peripheral Extravasation</mark>',
    options: [
      { key: 'A', text: 'Calcium Chloride 10% and Calcium Gluconate 10% carry identical elemental calcium mg and identical mild peripheral vein safety.' },
      { key: 'B', text: '<mark>Calcium Chloride delivers 3× more elemental calcium per mL and causes horrific necrosis if extravasated peripherally</mark> (reserve for central code-blue emergencies!), whereas <mark>Calcium Gluconate is safer peripherally infused SLOWLY on cardiac telemetry</mark> (and NEVER mix calcium into bicarbonate/phosphate lines!).' },
      { key: 'C', text: 'Inject undiluted calcium chloride briskly through a tiny 24G hand IV over 10 seconds.' },
      { key: 'D', text: 'Mix IV calcium chloride directly inside sodium bicarbonate syringes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the difference clearly: <mark>1 g Calcium Chloride has 3× elemental Ca2+ of 1 g Calcium Gluconate</mark> and causes devastating sloughing necrosis peripherally; fast IV calcium pushes trigger severe <mark>bradycardia/asystole</mark> (especially if taking Digoxin!), and calcium precipitates instantly into white chalk inside bicarbonate or phosphate!',
    distractorAudit: {
      A: 'ISMP Mixing Trap: 3x concentration error kills or necroses.',
      B: 'Correct Safety Rules: Slow pump + telemetry + peripheral Gluconate preference + incompatible w/ Bicarb.',
      C: 'Tissue & Cardiac Arrest: Rapid push stops heart; hand vein sloughs skin.',
      D: 'Chalk Precipitate Embolus: Calcium + Bicarbonate forms insoluble calcium carbonate rocks!'
    },
    masteryRule: 'IV Calcium = NEVER Push Fast (Bradycardia!), NEVER Mix w/ Sodium Bicarbonate (Chalk Precipitate!), Prefer Gluconate Peripherally (Chloride = 3× Stronger Central Vesicant!).'
  },
  {
    id: 'ph-ha-14',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before starting high-alert <mark>IV Sodium Bicarbonate infusion</mark> OR pushing code-blue ampules, what specific <mark>arterial blood gas, potassium shift, and compatibility check</mark> prevents sudden tetany and line precipitation?',
    cues: 'High-Alert Alkalizer (NaHCO3) | <mark>Drops K+ & Ionized Ca2+ • Incompatible w/ Pressors/Ca</mark>',
    options: [
      { key: 'A', text: 'Mix Norepinephrine pressor directly inside Sodium Bicarbonate bag.' },
      { key: 'B', text: '<mark>Infuse strictly via dedicated flushed line (NEVER mix with catecholamines/norepinephrine or IV calcium!)</mark>, check <mark>pH/serum K+</mark> (alkalosis shifts K+ inward & drops ionized Ca2+ risking tetany!), and monitor respiratory ventilation (produces extra CO2 that must be exhaled!).' },
      { key: 'C', text: 'Infuse blindly in hypoventilating non-intubated clients with high PaCO2 85 mmHg.' },
      { key: 'D', text: 'Use routinely in mild uncomplicated DKA pH 7.25.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'NaHCO3 converts H+ into CO2+H2O (raising brain CO2 if client can’t blow off ventilation!), drops serum K+ and free ionized Ca2+ quickly, inactivates catecholamines (<mark>Norepinephrine/Epi/Dopamine</mark>), and precipitates Calcium! Avoid in routine DKA unless severe <mark>pH < 6.9</mark>!',
    distractorAudit: {
      A: 'Chemical Destruction: Alkaline bicarb destroys pressors instantly.',
      B: 'Correct ICU Rules: Dedicated line + watch K+/Ca2+/ventilation.',
      C: 'Paradoxical Brain Acidosis: Trapped CO2 crosses BBB rapidly worsening cerebral acidosis.',
      D: 'DKA Mistake: Routine DKA resolves cleanly with fluids + insulin (bicarb reserved ONLY for critical pH < 6.9!).'
    },
    masteryRule: 'Sodium Bicarbonate = Separate Flushed Line (Never Mix Pressors/Calcium!) + Shifts K+ & Ca2+ Down + Needs Ventilation to Exhale CO2 + Avoid DKA Unless pH < 6.9!'
  },
  {
    id: 'ph-ha-15',
    domains: ['pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert safety bar</mark> prevents catastrophic double-concentration mistakes across <mark>3% Hypertonic Sodium Chloride</mark> and <mark>concentrated Heparin/Insulin infusions</mark>?',
    cues: 'ISMP High-Alert Storage & Pump Defense | <mark>Standardized Concentrations + Independent Double Check</mark>',
    options: [
      { key: 'A', text: 'Store 23.4% concentrated NaCl vials and 3% bags freely beside routine 0.9% NS saline bags in all general floor cabinets.' },
      { key: 'B', text: '<mark>Segregate 3% Hypertonic Saline off general open racks with bright tall-man warning labels, use pre-mixed pharmacy bags with smart-pump hard limits, require two-RN check, and monitor serum Na+ q2–4h</mark>.' },
      { key: 'C', text: 'Guess infusion rates roughly without smart-pump DERS drug libraries.' },
      { key: 'D', text: 'Override smart pump "Hard Stop" overdose warnings rapidly during rush shifts.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ISMP system defenses physically remove look-alike concentrated bags/vials (<mark>KCl, 23.4%/3% NaCl</mark>) from open floor stock, mandate pharmacy-premixed standardized strengths, enforce smart-pump hard-stop guardrails, and use dual-RN verification.',
    distractorAudit: {
      A: 'Fatal Look-Alike Trap: Storing 3% next to 0.9% NS triggers fatal cerebral myelinolysis swaps.',
      B: 'Correct ISMP System Defense: Segregated storage + standardized premix + smart-pump guardrails + q2–4h labs.',
      C: 'Free-Flow Hazard: High-alert infusions always use smart-pump guardrails.',
      D: 'Fatal Normalization of Deviance: Never bypass a hard-stop alert blindly—recalculate!'
    },
    masteryRule: 'ISMP High-Alert Prevention = Segregated Storage + Standardized Premix Bags + Smart-Pump Guardrails (Don’t Bypass!) + Dual-RN Bedside Check!'
  },
  {
    id: 'ph-ha-16',
    domains: ['pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Verify ALL accurate <mark>Emergency Antidote Rescue Matches</mark> across high-alert poisonings and overdoses! (Select all that apply.)',
    cues: 'Master Antidote Matrix | <mark>Exact Drug-to-Antidote Verification</mark>',
    options: [
      { key: 'A', text: 'Opioids (Morphine/Fentanyl/Heroin) → <mark>Naloxone (Narcan)</mark>.' },
      { key: 'B', text: 'Warfarin (Supratherapeutic INR + Bleed) → <mark>Vitamin K1 (Phytonadione) + FFP / 4-Factor PCC</mark>.' },
      { key: 'C', text: 'Unfractionated Heparin → <mark>Protamine Sulfate</mark>.' },
      { key: 'D', text: 'Acetaminophen (Tylenol) → <mark>N-Acetylcysteine (Mucomyst)</mark>.' },
      { key: 'E', text: 'Magnesium Sulfate Toxicity (Absent DTRs / RR < 12) → IV Potassium Chloride.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Exact life-saving antidote pairings eliminate hesitation during clinical emergencies: Naloxone (opioids), Vitamin K/PCC (warfarin), Protamine (heparin), N-Acetylcysteine (acetaminophen), and <mark>IV Calcium Gluconate (Magnesium/Hyperkalemia cardiac toxicity!)</mark>.',
    distractorAudit: {
      A: 'Correct Pair.',
      B: 'Correct Pair.',
      C: 'Correct Pair.',
      D: 'Correct Pair.',
      E: 'Fatal Reversal Mistake: Magnesium Sulfate toxicity is reversed by IV CALCIUM GLUCONATE, never KCl!'
    },
    masteryRule: 'Top 8 Antidotes: Opioids=Naloxone; Benzos=Flumazenil; Warfarin=Vit K; Heparin=Protamine; Acetaminophen=Acetylcysteine; MgSO4/K+=Calcium Gluconate; Digoxin=Digibind; Cholinergic/Bradycardia=Atropine!'
  },
  {
    id: 'ph-ha-17',
    domains: ['pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Before infusing <mark>IV Chemotherapy</mark> OR targeted monoclonal antibodies (<mark>Rituximab, Trastuzumab, Cisplatin, Vincristine</mark>), which ISMP high-alert mandates save lives? (Select all that apply.)',
    cues: 'High-Alert Oncology Safety | <mark>Vincristine Intrathecal Fatality • Cisplatin Kidneys • Cardiotoxicity</mark>',
    options: [
      { key: 'A', text: '<mark>Vincristine MUST NEVER be given intrathecally (spinal tap)</mark>—dispense strictly in mini-IV piggyback bags (zero syringes!) so accidental spinal paralysis death never occurs!' },
      { key: 'B', text: '<mark>Cisplatin</mark> requires aggressive pre/post IV hydration + antiemetics and kidney/hearing checks (<mark>nephrotoxic + ototoxic</mark>).' },
      { key: 'C', text: '<mark>Doxorubicin / Trastuzumab</mark> require baseline & serial <mark>Echocardiogram (LVEF)</mark> monitoring for cumulative cardiomyopathy/heart failure (doxorubicin also turns urine harmless red!).' },
      { key: 'D', text: 'Pre-medicate <mark>Rituximab / Paclitaxel</mark> with Acetaminophen + Diphenhydramine +/- Steroid and infuse slowly to prevent severe infusion cytokine reactions.' },
      { key: 'E', text: 'Dispose of chemotherapy-contaminated urine/vomitus linens casually without double chemo gloves for 48 hours.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Exact oncology drug pearls: Vincristine strictly IV minibag ONLY (intrathecal = 100% fatal!); Cisplatin = kidney/hearing hydration; Doxorubicin/Trastuzumab = heart LVEF watch (doxorubicin harmless red urine; Cyclophosphamide hemorrhagic cystitis → <mark>Mesna + push fluids</mark>!); handle body fluids with chemo precautions x 48h post-dose!',
    distractorAudit: {
      A: 'Correct ISMP Law: Mini-bag eliminates intrathecal syringe swaps.',
      B: 'Correct Cisplatin Care.',
      C: 'Correct Cardiotoxicity Watch.',
      D: 'Correct Biologic Infusion Prep.',
      E: 'Biohazard Exposure Trap: Body excreta contain active cytotoxic metabolites for ~48 hours—wear chemo PPE & double-flush toilet!'
    },
    masteryRule: 'Chemo Alerts: Vincristine = IV Minibag ONLY (Fatal Spinal!); Doxorubicin = Heart LVEF + Red Urine; Cyclophosphamide = Bloody Bladder (Mesna + Fluids!); Cisplatin = Kidney/Ears!'
  },
  {
    id: 'ph-ha-18',
    domains: ['pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>high-alert safety controls apply specifically to pediatric dosage & infusion management</mark>? (Select all that apply.)',
    cues: 'Pediatric High-Alert Safeguards | <mark>Weight in kg Strictly • Max Single Dose Caps • Micro-Buretrol</mark>',
    options: [
      { key: 'A', text: 'Measure weight exclusively in <mark>kilograms (kg)</mark> on admission (NEVER guess pounds or mix lb/kg!).' },
      { key: 'B', text: 'Verify <mark>safe daily AND safe per-dose maximum range (mg/kg/day)</mark> independently before giving EVERY pediatric drug.' },
      { key: 'C', text: 'Avoid administering <mark>Acetylsalicylic Acid (Aspirin)</mark> to febrile children/teens with viral flu/varicella (<mark>Reye syndrome encephalopathy & hepatic failure!</mark>).' },
      { key: 'D', text: 'Use smart pump volume-limit chamber (or syringe pump) so IV fluid overload never bursts rapidly into fragile small children.' },
      { key: 'E', text: 'Use kitchen household teaspoons freely to measure liquid pediatric antibiotics.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Standardized kg-only scales, mg/kg ceiling verification, smart-pump fluid volume limits, and zero Aspirin in febrile kids (Kawasaki being the unique MD-prescribed exception!) prevent tragic pediatric deaths.',
    distractorAudit: {
      A: 'Correct Mandate: Pounds-vs-kg 2.2x errors devastate infants.',
      B: 'Correct Safety Step: Confirms exact weight-safe therapeutic bracket.',
      C: 'Correct Ban: Reye syndrome links aspirin + viral infection.',
      D: 'Correct Safeguard: Stops iatrogenic pediatric pulmonary edema.',
      E: 'Inaccurate Measure Trap: Kitchen spoons vary 2–9 mL—ALWAYS supply calibrated mL oral syringes!'
    },
    masteryRule: 'Pediatrics = KG Only + Verify Safe mg/kg Range + Calibrated mL Oral Syringes Only + NO Aspirin (Reye Syndrome; Exception = Kawasaki!).'
  },
  {
    id: 'ph-ha-19',
    domains: ['pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert parenteral infusion compatibility rules</mark> prevent precipitation emboli or drug deactivation inside central/peripheral IV tubing? (Select all that apply.)',
    cues: 'IV Y-Site Compatibility Rules | <mark>Dedicated Lines • Flush Before & After • Never Guess</mark>',
    options: [
      { key: 'A', text: 'Dedicate one exclusive lumen strictly to <mark>TPN/Lipids</mark> and another separate reliable lumen to <mark>vasopressors</mark> (NEVER flush or piggyback bolus pushes behind an active pressor line!).' },
      { key: 'B', text: '<mark>NEVER infuse IV Ceftriaxone simultaneously with Calcium-containing fluids (Lactated Ringer’s / TPN)</mark> in neonates or Y-sites (<mark>fatal lung/kidney ceftriaxone-calcium precipitates!</mark>).' },
      { key: 'C', text: 'Always confirm IV compatibility via hospital pharmacist/reference AND flush 0.9% NS cleanly before & after intermittent piggybacks.' },
      { key: 'D', text: 'Stop immediately and clamp/replace entire tubing if solution turns suddenly cloudy, hazy, or forms sparkling white crystals in the Y-site!' },
      { key: 'E', text: 'Piggyback IV Phenytoin smoothly down the continuous TPN maintenance lumen cleanly.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Bolusing behind a norepinephrine line blasts a lethal hypertensive catecholamine surge; Ceftriaxone + Calcium (LR/TPN) forms fatal lung crystal emboli; Phenytoin precipitates instantaneously inside glucose/TPN lines; cloudy tubing gets clamped and swapped immediately!',
    distractorAudit: {
      A: 'Correct Vasopressor/TPN Law: Dedicated lumens prevent runaway boluses and sepsis.',
      B: 'Correct FDA Warning: Ceftriaxone + Calcium (LR) incompatible!',
      C: 'Correct Check & Flush: SAS (Saline-Administer-Saline) protects tubing clarity.',
      D: 'Correct Stop: Never push cloudy/precipitated tubing forward.',
      E: 'Precipitation & TPN Violation: Phenytoin crystallizes immediately outside 0.9% NS dedicated flushing.'
    },
    masteryRule: 'Dedicated Lumens = Pressors (Never Flush!) & TPN (Never Mix!); Ceftriaxone + LR/Calcium = Lethal Crystals; Cloudy Y-Site = Clamp & Swap All!'
  },
  {
    id: 'ph-ha-20',
    domains: ['pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Reviewing institutional <mark>ISMP High-Alert Drug Outcome Audits</mark>, which results validate error-free safe execution at the bedside? (Select all that apply.)',
    cues: 'High-Alert Audit Indicators | <mark>Zero Split Doses • Therapeutic Labs • Reversal Readiness</mark>',
    options: [
      { key: 'A', text: 'Client on IV Heparin maintains therapeutic <mark>aPTT 68 sec (1.5–2.5× control)</mark> with stable hemoglobin/platelets and zero bruising/bleeding.' },
      { key: 'B', text: 'Client on DKA Regular Insulin IV reduces glucose steadily at <mark>60 mg/dL/hr</mark>, maintains K+ 4.0 mEq/L, and closes anion gap cleanly before SubQ overlap.' },
      { key: 'C', text: 'Client on Norepinephrine achieves <mark>MAP 68 mmHg</mark> via central access with warm extremities and urine output climbing to 45 mL/hr.' },
      { key: 'D', text: 'Client receiving IV Vancomycin finishes infusion slowly over 90 min with pre-4th trough <mark>14 mcg/mL</mark> and zero Red Man rash.' },
      { key: 'E', text: 'Client on Morphine PCA achieves pain 3/10 alongside RR 6/min snoring heavily while spouse holds PCA button.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Successful high-alert management keeps therapeutic biomarkers centered cleanly (aPTT, steady glucose/K+, MAP ≥ 65/UOP ≥ 30, trough 10–20) without toxicity or "PCA by proxy" respiratory arrest.',
    distractorAudit: {
      A: 'Correct Outcome.',
      B: 'Correct Outcome.',
      C: 'Correct Outcome.',
      D: 'Correct Outcome.',
      E: 'Acute Respiratory Arrest Failure: RR 6/min + spouse proxy pressing = immediate emergency!'
    },
    masteryRule: 'High-Alert Mastery = Target Labs Met Safely (aPTT 60–80, Trough 10–20, MAP ≥ 65, Anion Gap < 12) With Zero Proxy Overdose or Extravasation!'
  }
];
