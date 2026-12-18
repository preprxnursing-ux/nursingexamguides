// Pharmacology Part 1 Question Bank (Basics/Kinetics, ANS Drugs, Cardiovascular/Renal Drugs, Respiratory/GI Drugs)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_PHARM_1 = [
  // ==================== DOMAIN 20: pharm-basics (15 Single + 5 SATA = 20 new; +5 existing = 25 total) ====================
  {
    id: 'ph-bs-01',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older adult client with severe chronic malnutrition and liver cirrhosis (<mark>serum albumin 2.1 g/dL</mark>) begins standard maintenance dosing of <mark>phenytoin</mark> and <mark>warfarin</mark>. Why does the nurse anticipate rapid clinical drug toxicity even when total drug levels appear normal?',
    cues: 'Pharmacokinetics | <mark>Hypoalbuminemia (2.1 g/dL) + Protein-Bound Drugs</mark>',
    options: [
      { key: 'A', text: 'Low albumin accelerates renal drug excretion twice as fast.' },
      { key: 'B', text: '<mark>Both warfarin and phenytoin are heavily protein-bound (>90%); low albumin leaves a massive excess of active FREE UNBOUND drug</mark> in plasma causing hemorrhage and ataxia.' },
      { key: 'C', text: 'Albumin prevents absorption across the oral mucosa completely.' },
      { key: 'D', text: 'Free drug fraction carries zero pharmacologic activity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Only the <mark>unbound ("free") drug molecule</mark> crosses membranes and triggers therapeutic/toxic action. When <mark>albumin drops < 3.5 g/dL</mark> (or two highly bound drugs compete), unbound active warfarin/phenytoin surges into toxicity—check <mark>free phenytoin level</mark> and watch bleeding!',
    distractorAudit: {
      A: 'Opposite Effect: Renal elimination slows in malnutrition without clearing bound toxicity.',
      B: 'Correct Pharmacokinetics: Reduced albumin binding sites leave excessive free toxic drug.',
      C: 'Distribution vs Absorption Trap: Albumin binds in bloodstream distribution, not GI oral entry.',
      D: 'Opposite Rule: ONLY unbound free drug is biologically active!'
    },
    masteryRule: 'Low Albumin (< 3.5 g/dL) + Highly Protein-Bound Drug (Warfarin / Phenytoin) = Huge FREE Toxic Drug Spike → Watch Bleed & Check FREE Levels!'
  },
  {
    id: 'ph-bs-02',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Why must <mark>sublingual nitroglycerin</mark> or <mark>IV morphine sulfate</mark> achieve faster, higher bloodstream bioavailability than equivalent oral swallowed tablets?',
    cues: 'First-Pass Effect | <mark>Portal Hepatic Biotransformation</mark>',
    options: [
      { key: 'A', text: 'Oral swallowed tablets bypass the stomach acid directly.' },
      { key: 'B', text: '<mark>Swallowed oral drugs travel via the hepatic portal vein through the liver FIRST ("First-Pass Effect"), losing substantial active drug before systemic circulation</mark>, whereas IV/sublingual/transdermal routes bypass first-pass liver breakdown.' },
      { key: 'C', text: 'Saliva amylase doubles the potency of every oral tablet.' },
      { key: 'D', text: 'Liver CYP450 enzymes activate all oral tablets only once.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oral absorption routes blood directly to the liver via the <mark>portal vein</mark>, destroying most of high-extraction drugs like nitroglycerin or lidocaine (<mark>first-pass metabolism</mark>); parenteral/sublingual routes enter systemic veins directly.',
    distractorAudit: {
      A: 'Opposite Fact: Oral drugs pass through stomach AND portal hepatic vein first.',
      B: 'Correct Pharmacokinetics: Bypassing hepatic first-pass dramatically preserves rapid potency.',
      C: 'Enzyme Error: Salivary amylase breaks down starches, not nitroglycerin.',
      D: 'Prodrug Exception Trap: While codeine/clopidogrel are prodrugs, extensive first-pass mainly reduces bioavailability of nitro/morphine.'
    },
    masteryRule: 'First-Pass Effect = Liver Destroys Oral Dose Before Systemic Blood; IV / Sublingual / Rectal / Inhaled / Transdermal Bypass First-Pass!'
  },
  {
    id: 'ph-bs-03',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client stabilized on oral <mark>warfarin (INR 2.4)</mark> and <mark>oral hormonal contraceptives</mark> begins taking daily herbal <mark>St. John’s Wort</mark> or <mark>Rifampin</mark> (potent <mark>CYP450 enzyme inducers</mark>). What life-threatening complication follows?',
    cues: 'CYP450 Enzyme Induction | <mark>Accelerated Metabolism = Drug Failure + Serotonin Alert</mark>',
    options: [
      { key: 'A', text: 'Warfarin builds up to toxic INR 8.0 within 24 hours.' },
      { key: 'B', text: '<mark>Hepatic CYP450 enzymes rapidly break down warfarin and contraceptives faster, dropping INR below therapeutic (high blood clot risk) and causing unintended contraceptive failure</mark>.' },
      { key: 'C', text: 'Potassium levels double abruptly.' },
      { key: 'D', text: 'Grapefruit juice acts identically as a CYP450 inducer.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Inducers ("CRAP GPS": Carbamazepine, Rifampin, Alcohol chronic, Phenytoin, Griseofulvin, Phenobarbital, St. John’s Wort)</mark> rev up liver enzymes, clearing concurrent meds fast (<mark>subtherapeutic failure: clots, seizures, pregnancy!</mark>). Conversely, <mark>Inhibitors (Grapefruit juice, Erythromycin, Ciprofloxacin, Amiodarone, Azoles, Cimetidine)</mark> poison clearance into toxicity!',
    distractorAudit: {
      A: 'Inhibitor Trap: Grapefruit or Amiodarone INHIBIT metabolism and spike INR high; Inducers drop INR low!',
      B: 'Correct Mechanism: Accelerated liver destruction causes drug failure (plus St. John’s Wort + SSRI triggers Serotonin Syndrome!).',
      C: 'Electrolyte Mismatch: Neither rifampin nor St. John’s Wort causes acute hyperkalemia.',
      D: 'Opposite Effect: Grapefruit juice is a classic intestinal CYP3A4 INHIBITOR causing toxic overdose of statins/CCBs/cyclosporine.'
    },
    masteryRule: 'Inducers (Rifampin, Phenytoin, Carbamazepine, St. John’s Wort) = Clear Concurrent Drugs Fast (Clots/Contraceptive Fail!); Inhibitors (Grapefruit/Macrolides/Azoles/Amiodarone) = Toxicity Overload!'
  },
  {
    id: 'ph-bs-04',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which prescribed medication on a young woman’s chart requires <mark>strict iPLEDGE dual contraception, monthly negative serum pregnancy tests, and an absolute pregnancy ban</mark> due to extreme <mark>teratogenicity</mark>?',
    cues: 'Pregnancy Teratogen Law | <mark>FDA Boxed Teratogen Warning</mark>',
    options: [
      { key: 'A', text: 'Insulin NPH subcutaneous injection' },
      { key: 'B', text: '<mark>Isotretinoin (Accutane), Methotrexate, Warfarin, Valproic Acid, and Lisinopril (ACEi)</mark>' },
      { key: 'C', text: 'Methyldopa or Labetalol for gestational hypertension' },
      { key: 'D', text: 'Oral prenatal folic acid 400–800 mcg' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Drugs causing major birth defects (<mark>Isotretinoin, Methotrexate, Warfarin, Valproate neural tube/craniofacial, ACEi/ARBs renal dysgenesis, Tetracyclines teeth/bone, Statins</mark>) require strict negative pregnancy confirmation and contraception; safe pregnancy HTN uses Labetalol/Nifedipine/Methyldopa and hyperglycemia uses Insulin.',
    distractorAudit: {
      A: 'Safe Pregnancy Gold Standard: Insulin doesn’t cross placenta.',
      B: 'Correct Teratogen List: Cause severe fetal malformations and fetal renal death.',
      C: 'Pregnancy Safe HTN Choices: Labetalol, nifedipine, and methyldopa are first-line pregnancy hypertensives.',
      D: 'Protective Essential Vitamin: Folate prevents fetal neural tube defects.'
    },
    masteryRule: 'High-Alert Fetal Teratogens = Warfarin, Isotretinoin (2 Contraceptions!), Methotrexate, Valproate/Phenytoin, ACEi/ARB, Statins, Tetracyclines, Lithium!'
  },
  {
    id: 'ph-bs-05',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receives an IV antibiotic with an elimination <mark>half-life (t1/2) of 4 hours</mark>. If a single 800 mg concentration peaks at 0800 and no further doses are given, how much active drug remains in the body at <mark>1600 (two half-lives later)</mark>?',
    cues: 'Half-Life Kinetics | <mark>8 Hours ÷ 4-Hr Half-Life = 2 Half-Lives</mark>',
    options: [
      { key: 'A', text: '400 mg' },
      { key: 'B', text: '<mark>200 mg</mark>' },
      { key: 'C', text: '100 mg' },
      { key: 'D', text: '0 mg' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Each half-life drops circulating concentration by 50%: after 1 half-life (1200) → 400 mg; after <mark>2 half-lives (1600) → 200 mg</mark>. Steady-state plateau (as well as near-complete clearance) takes roughly <mark>4 to 5 half-lives</mark>!',
    distractorAudit: {
      A: '1 Half-Life Trap: 400 mg remains at 1200 (4h), not 1600.',
      B: 'Correct Math: 800 → 400 (4h) → 200 mg (8h).',
      C: '3 Half-Lives Trap: 100 mg sits at 2000 (12h).',
      D: 'Premature Zero: Takes 4–5 half-lives (~94–97%) to clear cleanly.'
    },
    masteryRule: 'Half-Life Law = Drops 50% Per t1/2; Reaches Steady State & Near-Total Washout in ~4 to 5 Half-Lives!'
  },
  {
    id: 'ph-bs-06',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Differentiating <mark>Medication Tolerance</mark> vs. <mark>Physical Dependence</mark> vs. <mark>Substance Use Disorder (Addiction)</mark> on a surgical pain unit, what defines <mark>Pharmacologic Tolerance</mark>?',
    cues: 'Pain Receptor Adaptation | <mark>Decreased Effect Requiring Higher Dose</mark>',
    options: [
      { key: 'A', text: 'Manipulative craving behaviors stealing roommate prescriptions.' },
      { key: 'B', text: '<mark>Chronic receptor desensitization over weeks requiring an increased dose to achieve the SAME original pain-relief effect</mark>.' },
      { key: 'C', text: 'Shaking tachycardia occurring strictly when drug stops abruptly.' },
      { key: 'D', text: 'Life-threatening IgE anaphylactic laryngeal swelling.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Tolerance</mark> is purely physiological receptor downregulation needing higher doses for equivalent analgesia (cancer pain patients become tolerant and depend physically without being addicted!); <mark>Dependence</mark> manifests as withdrawal symptoms upon abrupt stop; <mark>Addiction</mark> involves compulsive harmful psychological drug-seeking.',
    distractorAudit: {
      A: 'Addiction Behavior: Compulsive loss of control regardless of harm defines SUD.',
      B: 'Correct Definition: Diminished analgesic effect over time at constant dose = Tolerance.',
      C: 'Withdrawal/Dependence Trap: Autonomic rebound upon cessation = Physical Dependence.',
      D: 'Hypersensitivity Error: Anaphylaxis is immune allergy, not tolerance.'
    },
    masteryRule: 'Tolerance = Need Higher Dose for Same Analgesia; Physical Dependence = Withdrawal If Stopped Fast; Addiction = Compulsive Harmful Loss of Control!'
  },
  {
    id: 'ph-bs-07',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which medication has an <mark>extremely narrow therapeutic index (TI)</mark> where minor dosage changes or mild dehydration rapidly push therapeutic benefit into fatal toxicity?',
    cues: 'Narrow Therapeutic Index | <mark>Need Serial Serum Drug Assays</mark>',
    options: [
      { key: 'A', text: 'Oral amoxicillin 500 mg' },
      { key: 'B', text: '<mark>Lithium (0.6–1.2 mEq/L), Digoxin (0.5–2.0 ng/mL), Phenytoin (10–20 mcg/mL), Warfarin, Vancomycin, and Theophylline (10–20 mcg/mL)</mark>' },
      { key: 'C', text: 'Oral famotidine 20 mg' },
      { key: 'D', text: 'Polyethylene glycol (MiraLAX) powder' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>narrow therapeutic index</mark> leaves minimal margin between the Minimum Effective Concentration and Toxic Concentration—requiring routine blood serum level draws, kidney/liver monitoring, and strict non-substitution brand rules.',
    distractorAudit: {
      A: 'Wide TI: Beta-lactams carry wide safe therapeutic windows.',
      B: 'Correct List: Every listed drug triggers cardiac, neuro, seizure, or renal toxicity just slightly above normal peaks.',
      C: 'Wide TI: H2 blockers rarely accumulate fatally.',
      D: 'Non-Absorbed Laxative: Acts luminally with minimal systemic TI concern.'
    },
    masteryRule: 'Narrow TI Drugs Requiring Serum Drug Monitoring = Lithium (0.6–1.2), Digoxin (0.5–2.0), Phenytoin (10–20), Theophylline (10–20), Vancomycin Trough (10–20).'
  },
  {
    id: 'ph-bs-08',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client taking a prescribed new antibiotic begins scratching widespread itchy urticarial wheals (<mark>IgE Type I mild allergy</mark>), while another client develops flat non-itchy diarrhea from <mark>microbiome side effect</mark>. What is the nurse’s safest clinical distinction?',
    cues: 'True Drug Allergy vs Side Effect | <mark>Stop Allergen Immediately vs Manage Tolerance</mark>',
    options: [
      { key: 'A', text: 'Both responses are benign harmless side effects; continue giving both antibiotics equally.' },
      { key: 'B', text: '<mark>True allergic reactions (hives, rash, wheezing, angioedema) require IMMEDIATE hold and permanent allergy-band alerting</mark> (next dose can trigger fatal anaphylaxis), whereas mild GI nausea/diarrhea is a <mark>side effect</mark> needing symptom assessment (e.g. C. diff watch) and food timing.' },
      { key: 'C', text: 'Mild nausea should always trigger emergency IM epinephrine.' },
      { key: 'D', text: 'Only shortness of breath counts as a medication allergy; full-body hives are normal.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immunologic hypersensitivity (<mark>urticaria, rash, mucosal swelling, bronchospasm</mark>) escalates dangerously on repeat dosing—NEVER re-challenge an IgE allergen; chart exact reaction symptoms (rash vs nausea!) distinctly in EHR allergy sections.',
    distractorAudit: {
      A: 'Anaphylaxis Fatal Error: Re-dosing hives risks airway anaphylactic death!',
      B: 'Correct Separation: Immune hypersensitivity triggers immediate drug hold; side effects are predictable non-immune pharmacologic effects.',
      C: 'Overtreatment Trap: Mild GI side effects don’t warrant epinephrine.',
      D: 'Progressive IgE Warning: Generalized urticaria frequently heralds full anaphylaxis next dose.'
    },
    masteryRule: 'True Immune Allergy (Hives/Rash/Swelling/Wheeze) = STOP Drug Permanently + Document Type; Side Effect (Nausea/Mild Loose Stool) = Differentiate & Treat Symptomatically!'
  },
  {
    id: 'ph-bs-09',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When drawing a <mark>serum peak and trough antibiotic level</mark> for intermittent IV tobramycin infused from 0800 to 0830 (q8h schedule: next dose 1600), when must the nurse schedule the blood draws?',
    cues: 'Peak & Trough Timing | <mark>Trough Pre-Dose • Peak Post-Infusion Completion</mark>',
    options: [
      { key: 'A', text: 'Trough right after infusion ends at 0835; Peak 30 minutes before 1600.' },
      { key: 'B', text: '<mark>Peak: 30 minutes AFTER IV infusion finishes (0900); Trough: Immediately (within 15–30 min) BEFORE next scheduled dose (1530–1555)</mark>.' },
      { key: 'C', text: 'Draw both Peak and Trough from the same active IV infusing catheter while drug drips.' },
      { key: 'D', text: 'Draw Peak halfway through the 30-minute drip at 0815.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>Trough = Lowest Point (draw 15–30 min right BEFORE next dose)</mark> to ensure renal clearance; <mark>Peak = Highest Distributed Point (draw 30 min AFTER IV finish / 1h IM / 1–2h PO)</mark> using a separate non-infusing vein!',
    distractorAudit: {
      A: 'Reversed Times: Trough is lowest just pre-dose; Peak is highest after distribution finishes.',
      B: 'Correct Kinetic Windows: Accurate steady-state safety verification.',
      C: 'Sample Contamination Trap: Drawing from the antibiotic-infusing line produces falsely toxic 10x readings!',
      D: 'Incomplete Delivery: Mid-drip hasn’t delivered the full dose yet.'
    },
    masteryRule: 'Trough = 15–30 Min BEFORE Next Dose (Usually Pre-4th Dose); Peak = 30 Min AFTER IV End (Never Draw From Infusing Line!).'
  },
  {
    id: 'ph-bs-10',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'What does an <mark>antagonist medication</mark> (such as Naloxone or Metoprolol) do pharmacodynamically when binding to cell receptors compared with an <mark>agonist</mark>?',
    cues: 'Receptor Pharmacodynamics | <mark>Affinity vs Intrinsic Activity</mark>',
    options: [
      { key: 'A', text: 'Antagonists hyper-stimulate the receptor at double endogenous speed.' },
      { key: 'B', text: '<mark>Antagonists bind receptors with high affinity and ZERO intrinsic activation, blocking endogenous ligands/agonists (e.g., opioids or epinephrine) from stimulating the cell</mark>.' },
      { key: 'C', text: 'Antagonists permanently destroy all cellular DNA ribosomes.' },
      { key: 'D', text: 'Agonists prevent receptor binding completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Agonists</mark> lock into the receptor AND trigger cellular response (albuterol activates beta-2 → bronchodilation); <mark>Antagonists</mark> sit inside the keyhole blocking agonists without triggering activation (naloxone kicks morphine off mu-opioid receptors instantly restoring breathing).',
    distractorAudit: {
      A: 'Agonist Effect: Stimulation is agonist behavior, not antagonism.',
      B: 'Correct Pharmacodynamics: Competitive receptor occupancy blocks agonist firing.',
      C: 'False Mechanism: Most clinical antagonists bind reversibly without cellular destruction.',
      D: 'Reversed Definitions: Agonists activate receptors!'
    },
    masteryRule: 'Agonist = Binds + Activates Cell Response; Antagonist = Binds + BLOCKS Cell Response (Receptor Keyhole Blocker!).'
  },
  {
    id: 'ph-bs-11',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When caring for a client taking an <mark>immunosuppressive drug (Cyclosporine / Tacrolimus) or statin (Simvastatin/Atorvastatin) or calcium-channel blocker (Nifedipine)</mark>, why does the medication guide ban drinking <mark>grapefruit juice</mark>?',
    cues: 'Food-Drug CYP3A4 Trap | <mark>Grapefruit Juice Toxic Overdose</mark>',
    options: [
      { key: 'A', text: 'Vitamin C destroys stomach acid preventing absorption entirely.' },
      { key: 'B', text: '<mark>Grapefruit inhibits intestinal CYP3A4 enzyme metabolism permanently for ≥ 24 hours, multiplying absorbed active drug levels into acute rhabdomyolysis, hypotension, or renal toxicity</mark>.' },
      { key: 'C', text: 'Grapefruit chelates potassium into insoluble bladder stones.' },
      { key: 'D', text: 'Separating juice by 15 minutes completely avoids any interaction.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Even ONE glass of grapefruit juice irreversibly destroys intestinal gut-wall <mark>CYP3A4 enzymes for 24–72 hours</mark> (you CANNOT simply take the pill at a different time of day!), causing toxic overdose of statins, buspirone, tacrolimus, amiodarone, and CCBs.',
    distractorAudit: {
      A: 'Wrong Mechanism: It INCREASES bioavailability toxic levels dangerously rather than reducing them.',
      B: 'Correct Mechanism: Irreversible gut CYP3A4 inhibition triggers multi-fold serum overdose.',
      C: 'Mineral Myth: Grapefruit issue is CYP3A4 enzyme inhibition.',
      D: 'Time-Separation Myth: Because grapefruit destroys gut enzyme synthesis for days, taking pills at a separate hour does NOT prevent toxicity!'
    },
    masteryRule: 'Grapefruit Juice Permanently Inhibits Gut CYP3A4 for 24–72 Hrs → Toxic Overdose of Statins, Tacrolimus, Cyclosporine, Buspirone, CCBs, Amiodarone (Eliminate Completely, Don’t Just Space Hours!).'
  },
  {
    id: 'ph-bs-12',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to administer a <mark>Schedule II controlled opioid (IV morphine 4 mg)</mark> from an automated dispensing cabinet, using only 2 mg per order and leaving 2 mg unused in the vial. What is the legally compliant disposal process?',
    cues: 'DEA Controlled Substance Law | <mark>Schedule II Partial Dose Waste</mark>',
    options: [
      { key: 'A', text: 'Tuck remaining 2 mg inside nurse’s scrub pocket to finish next scheduled dose cleanly.' },
      { key: 'B', text: '<mark>Have a SECOND licensed nurse visually witness and electronically cosign wasting the exact unused 2 mg immediately at the Pyxis/ADC into an approved pharmaceutical waste container</mark>.' },
      { key: 'C', text: 'Squeeze leftover morphine cleanly into the bedroom trash can alone.' },
      { key: 'D', text: 'Chart "Given 4 mg" even though client received only 2 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Federal DEA diversion law requires <mark>contemporaneous two-nurse witnessed wasting and cosignature</mark> for any unused Schedule II–V narcotic portion; pocketing leftover drug or wasting later unsupervised triggers diversion investigation and felony penalties.',
    distractorAudit: {
      A: 'Drug Diversion Violation: Never carry controlled substances in pockets across unit.',
      B: 'Correct Legal Workflow: Dual-witness immediate pharmaceutical disposal + exact EHR documentation of administered 2 mg + wasted 2 mg.',
      C: 'Environmental & Diversion Hazard: Unwitnessed trash disposal enables diversion and water pollution.',
      D: 'Medical Chart Fraud: Documenting 4 mg given when 2 mg entered client violates dosing and DEA records.'
    },
    masteryRule: 'Controlled Substance Partial Dose = Immediately Dual-RN Witness Waste + Co-Sign (Chart Exact Given vs Wasted; Zero Pocket Holding!).'
  },
  {
    id: 'ph-bs-13',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older client (age 82) with <mark>chronic kidney disease (eGFR 28 mL/min)</mark> receives standard young-adult doses of renally cleared water-soluble medications. Why are elderly adults disproportionately susceptible to rapid medication toxicity?',
    cues: 'Geriatric Pharmacokinetics | <mark>↓GFR • ↓Hepatic Mass • ↓Lean Water • ↑Body Fat</mark>',
    options: [
      { key: 'A', text: 'Aging accelerates kidney creatinine clearance and stomach emptying rapidly.' },
      { key: 'B', text: '<mark>Age-related declines in GFR/renal clearance, lower total body water (concentrating water-soluble drugs), higher adipose % (storing fat-soluble benzos longer), and lower albumin</mark> prolong half-lives markedly.' },
      { key: 'C', text: 'Muscle mass doubles in late 80s boosting clearance.' },
      { key: 'D', text: 'Always double starting doses in older adults ("Start high, finish fast").' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Geriatric prescribing follows <mark>"Start low, go slow"</mark>: lower renal filtration prolongs renally cleared drugs (digoxin/aminoglycosides/lithium), less total body water spikes water-soluble peak levels, more fat lengthens fat-soluble diazepam half-life, and low albumin leaves excess unbound drug!',
    distractorAudit: {
      A: 'Opposite Physiology: Renal GFR and hepatic blood flow decline substantially with aging.',
      B: 'Correct PK Profile: Explains high geriatric toxicity risk accurately.',
      C: 'Opposite Body Composition: Muscle mass shrinks while body fat percentage rises.',
      D: 'Fatal Prescribing Error: Always "Start LOW, Go SLOW."'
    },
    masteryRule: 'Geriatric Pharmacology = "Start Low, Go Slow" (Check Creatinine Clearance + Avoid Beers Anticholinergics/Benzos/Sliding-Scale-Alone/NSAIDs!).'
  },
  {
    id: 'ph-bs-14',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client notices mild ankle soreness and buys <mark>over-the-counter ibuprofen plus an herbal Ginkgo Biloba / Garlic memory supplement</mark> while prescribed daily anticoagulants (<mark>Apixaban or Warfarin</mark>). What counseling is priority?',
    cues: 'Herbal-Drug Interaction Alert | <mark>"4 Gs" Bleeding Herbs</mark>',
    options: [
      { key: 'A', text: '"Over-the-counter vitamins and natural herbs never interfere with prescription drugs."' },
      { key: 'B', text: '<mark>"Stop Ibuprofen, Ginkgo, and Garlic — natural platelet-inhibiting herbs (Ginkgo, Garlic, Ginseng, Ginger) plus NSAIDs stack synergistically with anticoagulants causing life-threatening hemorrhage."</mark>' },
      { key: 'C', text: '"Double your apixaban dose to counteract garlic safely."' },
      { key: 'D', text: '"Take all OTC herbs 2 hours earlier so bleeding risk vanishes."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Many clients falsely equate "natural OTC" with safe; the <mark>"4 Gs" (Garlic, Ginkgo biloba, Ginger, Ginseng) plus Vitamin E/Fish Oil/NSAIDs</mark> inhibit platelets potently, precipitating fatal GI/cerebral bleeds on blood thinners.',
    distractorAudit: {
      A: 'Dangerous Myth: Herbs pack active pharmacologic chemicals with severe interactions.',
      B: 'Correct Counseling: Eliminates hidden bleeding herbs and NSAID synergy cleanly.',
      C: 'Fatal Hemorrhage: Doubling anticoagulant kills.',
      D: 'Systemic Platelet Effect: Antiplatelet lasts days regardless of hour timing.'
    },
    masteryRule: 'Anticoagulant Herbal Traps = "4 Gs" (Ginkgo, Garlic, Ginseng, Ginger) + St. John’s Wort (Drops Warfarin!) + Vitamin E/NSAIDs!'
  },
  {
    id: 'ph-bs-15',
    domains: ['pharm-basics'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which route of medication administration ensures <mark>100% immediate bioavailability with zero absorption lag</mark>, yet carries the highest risk for irreversible overdose reactions if infused too rapidly?',
    cues: 'Route Kinetics & Safety | <mark>IV Direct Systemic Access</mark>',
    options: [
      { key: 'A', text: 'Oral enteric-coated tablet' },
      { key: 'B', text: '<mark>Intravenous (IV) route</mark>' },
      { key: 'C', text: 'Intramuscular deltoid injection' },
      { key: 'D', text: 'Topical transdermal patch' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Intravenous dosing bypasses all membrane barriers (<mark>100% bioavailability, instant onset</mark>), leaving zero time to retrieve or pump out excess drug once infused—requiring meticulous rate checks and slow push verification ("IV push slowly over 2–5 minutes").',
    distractorAudit: {
      A: 'Slow/Variable Route: Takes 45–120 minutes and loses first-pass fraction.',
      B: 'Correct Pharmacokinetics: 100% bioavailability instantly with irreversible systemic exposure.',
      C: 'Tissue Depot Delay: Absorbs over 15–30 minutes depending on perfusion.',
      D: 'Gradual Slow Route: Takes hours to reach steady therapeutic concentration.'
    },
    masteryRule: 'IV = 100% Bioavailability & Fastest Onset (Can’t Undo!) → Double-Check Dose, Compatibility, Dilution & Exact Seconds/Minutes Rate!'
  },
  {
    id: 'ph-bs-16',
    domains: ['pharm-basics'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Applying the expanded <mark>Rights of Safe Medication Administration</mark> before giving morning prescriptions, which verification elements must every RN confirm? (Select all that apply.)',
    cues: 'Clinical Medication Rights | <mark>Comprehensive Pre-Dose Audit</mark>',
    options: [
      { key: 'A', text: 'Right Client (two unique IDs), Right Drug, Right Dose, Right Route, Right Time.' },
      { key: 'B', text: 'Right <mark>Assessment & Clinical Rationale</mark> (checking HR/BP/K+/INR/allergies and knowing WHY client receives the drug).' },
      { key: 'C', text: 'Right <mark>Documentation</mark> immediately AFTER actual bedside administration (never before!).' },
      { key: 'D', text: 'Right to <mark>Refuse</mark> and Right Education.' },
      { key: 'E', text: 'Right Assumption that pharmacy verified kidney dosing automatically so serum creatinine check is unnecessary.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Safe medication delivery merges core 5 rights with <mark>Assessment, Rationale, Education, Documentation (post-dose), Evaluation, and Refusal</mark>—never blindly passing pills without checking patient labs/vitals.',
    distractorAudit: {
      A: 'Correct Core Rights: Foundation of med safety.',
      B: 'Correct Clinical Judgment: Nurses are the final safety shield evaluating HR, BP, Cr, and allergies before dosing.',
      C: 'Correct Documentation Timing: Never chart pre-administration.',
      D: 'Correct Ethical/Teaching Rights: Competent clients may decline after risk education.',
      E: 'Unsafe Blind Trust: Always verify Cr/labs before nephrotoxic/renally cleared doses.'
    },
    masteryRule: 'Safe Admin = 5 Core Rights + Right Reason/Assessment (Labs/Vitals) + Education + Refusal + Document AFTER Giving + Evaluate Outcome!'
  },
  {
    id: 'ph-bs-17',
    domains: ['pharm-basics'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Identify all clinical terms matching <mark>idiosyncratic, paradoxical, or severe life-threatening cutaneous medication reactions</mark> requiring immediate cessation. (Select all that apply.)',
    cues: 'Adverse Drug Reaction Types | <mark>SJS/TEN • Idiosyncratic • Anaphylaxis</mark>',
    options: [
      { key: 'A', text: '<mark>Stevens-Johnson Syndrome (SJS) / Toxic Epidermal Necrolysis (TEN)</mark>: painful blistering skin sloughing, oral/ocular mucosal ulcers, fever after sulfonamides/allopurinol/lamotrigine.' },
      { key: 'B', text: '<mark>Paradoxical excitation</mark>: unexpected extreme agitation and restlessness after giving sedative diphenhydramine or benzodiazepine to an older adult or child.' },
      { key: 'C', text: '<mark>Idiosyncratic reaction</mark>: rare genetically mediated unpredictable response (e.g., G6PD hemolysis on primaquine/sulfas) unrelated to dose magnitude.' },
      { key: 'D', text: 'Expected minor dry mouth after taking anticholinergic oxybutynin.' },
      { key: 'E', text: '<mark>Medication-induced agranulocytosis</mark> dropping neutrophils dangerously low on clozapine/carbimazole/PTU.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Painful target blisters + mouth ulcers signal lethal <mark>SJS/TEN</mark> (treat in Burn ICU!); paradoxical sedative excitation, G6PD genetic hemolysis, and drug-induced agranulocytosis all warrant prompt halting and switch.',
    distractorAudit: {
      A: 'Correct Emergency: SJS/TEN burns skin and corneas off cleanly—STOP offending sulfa/lamotrigine/allopurinol STAT!',
      B: 'Correct Recognition: Diphenhydramine/benzos frequently trigger delirium agitation in elderly/peds.',
      C: 'Correct Definition: Unpredictable individual/genetic response.',
      D: 'Predictable Side Effect: Expected dry mouth treated with sugarless candy/sips, not idiosyncratic crisis.',
      E: 'Correct Danger: Severe infection risk upon dropping ANC.'
    },
    masteryRule: 'Sudden Target Skin Rash + Fever + Mouth/Eye Blisters Post-Sulfa/Allopurinol/Antiepileptic = Stevens-Johnson Syndrome (SJS) → STOP Drug & ED STAT!'
  },
  {
    id: 'ph-bs-18',
    domains: ['pharm-basics'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which medication pairs exhibit hazardous <mark>synergistic additive toxicity</mark> when administered simultaneously without specialist adjustment? (Select all that apply.)',
    cues: 'Dangerous Polypharmacy Stacking | <mark>Bleeding • Sedation • Nephro/Ototoxicity</mark>',
    options: [
      { key: 'A', text: '<mark>Oxycodone (opioid) + Lorazepam (benzodiazepine) + Alcohol</mark> → profound CNS respiratory arrest.' },
      { key: 'B', text: '<mark>Gentamicin (aminoglycoside) + IV Furosemide + Vancomycin</mark> → additive permanent cochlear deafness and AKI.' },
      { key: 'C', text: '<mark>Warfarin + Ibuprofen (NSAID) + Clopidogrel</mark> → severe upper GI and hemorrhagic stroke risk.' },
      { key: 'D', text: 'Acetaminophen 500 mg + gentle saline nasal spray.' },
      { key: 'E', text: '<mark>SSRI (Fluoxetine) + MAOI (Phenelzine) or Tramadol</mark> → fatal hypertensive / Serotonin Syndrome.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'FDA black-box warnings target co-prescribing opioids + benzos (respiratory arrest), stacking ototoxins (gentamicin + loop diuretic), stacking anticoagulants + NSAIDs, and combining serotonergic/MAOI drugs.',
    distractorAudit: {
      A: 'Correct Black-Box Hazard: Synergistic brainstem suppression.',
      B: 'Correct Synergistic Toxicity: Ototoxicity & nephrotoxicity double.',
      C: 'Correct Bleed Stack: Clotting + gastric mucosa protection wiped out.',
      D: 'Safe Combo: Zero toxic synergy.',
      E: 'Correct Crisis Stack: Hypertensive/serotonin lethality.'
    },
    masteryRule: 'Avoid Fatal Stacks: Opioids+Benzos (Breathing Stops), Gentamicin+Furosemide (Deaf/AKI), Warfarin+NSAID (Bleed), SSRI+MAOI (Serotonin Crisis).'
  },
  {
    id: 'ph-bs-19',
    domains: ['pharm-basics'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting an inpatient’s scheduled 0900 oral tablets, which administration practices safely prevent aspiration and preserve exact drug release? (Select all that apply.)',
    cues: 'Safe Oral Med Delivery | <mark>Swallow Posture • Water • Form Integrity</mark>',
    options: [
      { key: 'A', text: 'Sit the client upright at <mark>90° (at least ≥ 45°–60°)</mark> and verify swallowing safely with full water glass when allowed.' },
      { key: 'B', text: 'Give one tablet at a time cleanly if the client has mild slow swallowing fatigue rather than dumping six pills simultaneously.' },
      { key: 'C', text: 'Crush enteric-coated aspirin cleanly into pudding for faster relief.' },
      { key: 'D', text: 'Avoid putting pills inside favorite staple nutrition meals without asking, OR check if drug reacts with applesauce/food first.' },
      { key: 'E', text: 'Inspect client mouth carefully if suspicion of "cheeking" psychiatric/cognitive doses exists.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Upright posture + one-by-one pacing prevents aspiration choking; never hide bitter meds into staple infant/elderly meals blindly or crush EC/ER products; verify mouth swallow cleanly in psych/dementia.',
    distractorAudit: {
      A: 'Correct Aspiration Shield: Upright gravity protects glottis.',
      B: 'Correct Technique: Prevents gagging on pill boluses.',
      C: 'Coating Violation: Crushing enteric-coated ASA exposes stomach mucosa directly to corrosive acid.',
      D: 'Correct Rule: Hiding meds silently destroys trust and causes inconsistent intake if meal goes uneaten.',
      E: 'Correct Safety Check: Ensures swallowed dose without toxic hoarding.'
    },
    masteryRule: 'Oral Med Safety = Sit Upright 90°, One Pill at a Time if Dysphagic, Check Swallow/Cheeking, NEVER Crush EC/ER Tablets.'
  },
  {
    id: 'ph-bs-20',
    domains: ['pharm-basics'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>prescriber medication order components</mark> MUST be explicitly written for an order to be legally complete and executable by the bedside nurse? (Select all that apply.)',
    cues: 'Complete Legal Medication Order | <mark>7 Mandatory Elements</mark>',
    options: [
      { key: 'A', text: 'Client full name and date/time order was written.' },
      { key: 'B', text: 'Generic/exact drug name and numeric dosage strength (e.g., <mark>Metoprolol tartrate 25 mg</mark>).' },
      { key: 'C', text: 'Exact route and frequency/indication (e.g., <mark>PO twice daily; hold for HR < 60 or SBP < 100</mark>).' },
      { key: 'D', text: 'Prescriber’s signature / electronic credential verification.' },
      { key: 'E', text: '"Give morphine PRN pain" omitting exact mg dose, route, and hour interval.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'A valid medication order MUST state Client Name, Date/Time, Drug Name, Dose, Route, Frequency (plus hold/PRN indication if PRN), and Prescriber Signature; hold & clarify any incomplete order immediately.',
    distractorAudit: {
      A: 'Correct Required Field: Establishes legal timestamp and client identity.',
      B: 'Correct Required Field: Clarifies exact salt (tartrate vs succinate!) and mg.',
      C: 'Correct Required Field: Specifies route, frequency, and hold safety boundaries.',
      D: 'Correct Required Field: Prescriber legal accountability.',
      E: 'Illegal Incomplete Order: Missing mg dose, IV/PO route, and q4h interval—clarify BEFORE giving!'
    },
    masteryRule: 'Incomplete Order Missing Dose, Route, Frequency, or PRN Indication = HOLD & Clarify With Prescriber Immediately!'
  },

  // ==================== DOMAIN 21: pharm-ans (17 Single + 6 SATA = 23 new; +2 existing = 25 total) ====================
  {
    id: 'ph-an-01',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>hypertension and severe chronic persistent asthma</mark> is mistakenly prescribed <mark>Propranolol 40 mg PO BID</mark>. Thirty minutes after the first dose, the client develops <mark>loud bilateral wheezing, chest tightness, and SpO2 88%</mark>. Why did propranolol trigger bronchospasm?',
    cues: 'Beta-Blocker Receptor Selectivity | <mark>Non-Selective Beta-1 & Beta-2 Blockade</mark>',
    options: [
      { key: 'A', text: 'Selective Beta-1 blockers exclusively constrict bronchial smooth muscle.' },
      { key: 'B', text: '<mark>Propranolol blocks BOTH cardiac Beta-1 AND pulmonary bronchial Beta-2 receptors</mark>, preventing bronchodilation and triggering severe asthmatic bronchoconstriction.' },
      { key: 'C', text: 'Propranolol triggers direct allergic IgE histamine shock in every asthmatic.' },
      { key: 'D', text: 'Propranolol mimics epinephrine at bronchial beta-2 sites.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>"One Heart (Beta-1), Two Lungs (Beta-2)"</mark>: non-selective beta-blockers (<mark>Propranolol, Nadolol, Carvedilol, Labetalol, Sotalol, Timolol</mark>) block Beta-2 receptors in airways, causing severe bronchospasm in asthma/COPD; use cardioselective Beta-1 blockers (<mark>Metoprolol, Atenolol, Esmolol, Bisoprolol — "AMBE"</mark>) cautiously instead!',
    distractorAudit: {
      A: 'Reversed Selectivity: Cardioselective Beta-1 blockers spare lungs at standard doses.',
      B: 'Correct Receptor Mechanism: Blocking Beta-2 chokes airway smooth muscle shut.',
      C: 'Mechanism Error: Pharmacologic Beta-2 blockade causes bronchospasm directly, not IgE allergy.',
      D: 'Opposite Action: Epinephrine stimulates Beta-2 opening airways; propranolol blocks them.'
    },
    masteryRule: '1 Heart (Beta-1), 2 Lungs (Beta-2): Avoid Non-Selective Beta-Blockers (Propranolol/Carvedilol/Timolol) in Asthma/COPD → Use Cardioselective Beta-1 (Metoprolol/Atenolol)!'
  },
  {
    id: 'ph-an-02',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An adult taking <mark>daily propranolol (or metoprolol) alongside insulin lispro</mark> for diabetes calls complaining of sudden cold sweats and confusion. Which critical beta-blocker safety masking hazard must diabetics be taught?',
    cues: 'Beta-Blocker + Diabetes Trap | <mark>Blocks Sympathetic Tachycardia Warning</mark>',
    options: [
      { key: 'A', text: 'Beta-blockers abolish all sweating during hypoglycemia permanently.' },
      { key: 'B', text: '<mark>Beta-blockers blunt/mask the classic early warning tachycardia, palpitations, and shakiness cues of hypoglycemia</mark> (while <mark>diaphoresis/sweating remains intact</mark> via cholinergic pathways!) — check fingerstick more often.' },
      { key: 'C', text: 'Beta-blockers eliminate hypoglycemia risk completely.' },
      { key: 'D', text: 'Beta-blockers double insulin oral absorption.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hypoglycemia normally triggers adrenergic <mark>tachycardia + tremors + palpitations</mark>; beta-blockade blocks HR rise silently into coma, leaving <mark>diaphoresis (sweating is cholinergic sympathetic!)</mark> as the main remaining cue!',
    distractorAudit: {
      A: 'Critical Distinction Trap: Sweat glands use acetylcholine—diaphoresis STILL occurs even when tachycardia/tremors are masked!',
      B: 'Correct Counseling: Check capillary BG frequently because racing heart warnings are silenced (propranolol also impairs liver glycogen recovery!).',
      C: 'Opposite Risk: Propranolol actually prolongs hypoglycemia recovery.',
      D: 'Wrong Route/Effect: Insulin isn’t oral.'
    },
    masteryRule: 'Beta-Blockers in Diabetics Mask Hypoglycemic Tachycardia & Tremors (Only Sweating Remains!) → Monitor BG Closely!'
  },
  {
    id: 'ph-an-03',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with benign prostatic hyperplasia (BPH) and hypertension receives a <mark>VERY FIRST prescription dose of Prazosin (Minipress) or Terazosin</mark> (Alpha-1 adrenergic blocker). Which instruction prevents catastrophic fainting injury?',
    cues: 'Alpha-1 Blocker Safety | <mark>First-Dose Orthostatic Hypotension</mark>',
    options: [
      { key: 'A', text: 'Take the very first dose at 0700 right before driving to work.' },
      { key: 'B', text: '<mark>Take the FIRST dose (and any dosage increase) strictly AT BEDTIME while lying down</mark> to prevent <mark>first-dose orthostatic syncope</mark>, and rise slowly dangling legs.' },
      { key: 'C', text: 'Combine with over-the-counter sildenafil freely without checking BP.' },
      { key: 'D', text: 'Stand upright quickly to test blood pressure control.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Alpha-1 blockers (<mark>Prazosin, Terazosin, Doxazosin, Tamsulosin</mark>) relax arterial/venous smooth muscle and prostate neck dramatically upon first exposure, causing abrupt pooling (<mark>first-dose syncope</mark>); administer initial dose at bedtime safely.',
    distractorAudit: {
      A: 'Syncope Crash Risk: Fainting while driving causes fatal trauma.',
      B: 'Correct Teaching: Bedtime dosing prevents injury during initial vasodilation adaptation (note: selective alpha-1A <mark>tamsulosin/Flomax</mark> drops BP less but still requires orthostatic caution + floppy iris warning for cataract surgery!).',
      C: 'Additive Hypotension Shock: PDE-5 + Alpha-1 drops BP dangerously.',
      D: 'Fall Trigger: Always rise gradually in 3 stages.'
    },
    masteryRule: 'Alpha-1 Blockers ("-zosin": Prazosin/Doxazosin/Tamsulosin) = Give FIRST Dose at BEDTIME (First-Dose Orthostatic Syncope) + Rise Slowly!'
  },
  {
    id: 'ph-an-04',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A hypertensive client taking a daily <mark>clonidine transdermal patch or oral tablet (central Alpha-2 agonist)</mark> runs out of refills over a 3-day holiday weekend and abruptly stops taking it. What lethal emergency develops within 24–48 hours?',
    cues: 'Clonidine Abrupt Cessation | <mark>Massive Rebound Hypertensive Crisis</mark>',
    options: [
      { key: 'A', text: 'Severe irreversible bradycardia with BP 70/40.' },
      { key: 'B', text: '<mark>Severe life-threatening Rebound Hypertensive Crisis (BP > 220/120, extreme agitation, headache, stroke risk)</mark> — NEVER stop abruptly; taper down slowly over days!' },
      { key: 'C', text: 'Acute hypoglycemia resolving with orange juice.' },
      { key: 'D', text: 'Permanent total urinary anuria.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clonidine inhibits brainstem sympathetic outflow (<mark>central Alpha-2 agonist</mark>); sudden withdrawal unleashes a massive norepinephrine catecholamine storm crashing BP upward fatally (> 220/120 mmHg)!',
    distractorAudit: {
      A: 'Opposite Extremes: Abrupt clonidine stop drives sky-high rebound tachycardia and severe hypertension.',
      B: 'Correct Alert: Clonidine (and beta-blockers!) require gradual tapering; never skip refills or yank patches prematurely without replacement.',
      C: 'Unrelated Glucose Trap: Norepinephrine storm elevates, not drops, glucose.',
      D: 'Side Effect Confusion: Clonidine causes severe dry mouth and drowsiness while active, rebound HTN when stopped.'
    },
    masteryRule: 'Clonidine (Central Alpha-2 Agonist) = Severe Rebound Hypertensive Crisis if Stopped Abruptly (Always Taper!) + Expected Dry Mouth/Sedation!'
  },
  {
    id: 'ph-an-05',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'An older client taking over-the-counter <mark>diphenhydramine (Benadryl), oxybutynin, or amitriptyline (strong Anticholinergic antimuscarinics)</mark> presents to the ED with <mark>severe acute agitation/delirium, flushed red hot dry skin, blurred dilated pupils, HR 128 bpm, absent bowel sounds, and palpable urinary retention</mark>. What toxidrome does this classic mnemonic describe?',
    cues: 'Anticholinergic Toxidrome | <mark>Mad, Red, Hot, Dry, Blind + Urinary Retention</mark>',
    options: [
      { key: 'A', text: 'Cholinergic crisis (treat with atropine).' },
      { key: 'B', text: '<mark>Anticholinergic Toxicity ("Blind as a bat, Mad as a hatter, Red as a beet, Hot as a hare, Dry as a bone, Full as a flask")</mark> — catheterize retention, cool, and prepare <mark>IV Physostigmine</mark> if severe CNS toxicity.' },
      { key: 'C', text: 'Opioid overdose.' },
      { key: 'D', text: 'Hypothyroid myxedema coma.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Blocking muscarinic receptors shuts down sweat glands (hot flushed skin), tears/saliva (dry mouth), gut/bladder contraction (ileus & retention), pupil constriction (dilated blurred vision), and central CNS acetylcholine (delirium)—reversible in severe ICU toxicity via <mark>Physostigmine</mark>.',
    distractorAudit: {
      A: 'Exact Opposite: Cholinergic crisis produces sweating, tearing, pinpoint pupils, diarrhea, bradycardia (SLUDGE).',
      B: 'Correct Toxidrome: Classic anticholinergic manifestations + Physostigmine antidote (note: atropine, benztropine, scopolamine, diphenhydramine, TCAs, oxybutynin!).',
      C: 'Opposite Pupils & Vitals: Opioids cause pinpoint pupils and slow breathing.',
      D: 'Opposite Temp/HR: Myxedema causes hypothermia and bradycardia.'
    },
    masteryRule: 'Anticholinergic ("Can’t See, Can’t Pee, Can’t Spit, Can’t Poop") = Mad, Red, Hot, Dry, Blind → Hold Drug, Scan Bladder, Ban in Narrow-Angle Glaucoma & BPH → Antidote = Physostigmine!'
  },
  {
    id: 'ph-an-06',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following accidental pesticide (<mark>organophosphate acetylcholinesterase inhibitor</mark>) spray inhalation in the ED, a farmworker displays <mark>profuse frothy bronchorrhea, pinpoint pupils, tearing, involuntary urination/diarrhea, vomiting, and HR 38 bpm (<mark>DUMBBELLS / SLUDGE</mark>)</mark>. Which immediate antidote reverses lethal muscarinic bronchospasm?',
    cues: 'Cholinergic Organophosphate Crisis | <mark>SLUDGE + Pinpoint Pupils + Bradycardia</mark>',
    options: [
      { key: 'A', text: 'IV Physostigmine 2 mg' },
      { key: 'B', text: '<mark>Decontaminate skin/clothes outside, suction airway, and infuse high-dose IV Atropine repeatedly until lung secretions dry + Pralidoxime (2-PAM)</mark>.' },
      { key: 'C', text: 'IV Neostigmine 2.5 mg' },
      { key: 'D', text: 'Oral Bethanechol 25 mg' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Organophosphates destroy acetylcholinesterase, drowning lungs in <mark>excess acetylcholine (SLUDGE)</mark>; aggressive repeated <mark>Atropine</mark> blocks flooded muscarinic receptors immediately while <mark>Pralidoxime (2-PAM)</mark> regenerates enzyme activity!',
    distractorAudit: {
      A: 'Fatal Acceleration: Physostigmine adds even more acetylcholine!',
      B: 'Correct Rescue: Strip contaminated clothes + wash + Atropine dries lungs + Pralidoxime rescues enzyme.',
      C: 'Fatal Poison Addition: Neostigmine also inhibits acetylcholinesterase.',
      D: 'Worsens Bronchorrhea: Bethanechol directly stimulates muscarinic receptors!'
    },
    masteryRule: 'Cholinergic Toxicity (SLUDGE / DUMBBELLS = Organophosphates / Excess Neostigmine) → Antidote = ATROPINE (+ Pralidoxime for Nerve Agent/Pesticide)!'
  },
  {
    id: 'ph-an-07',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving continuous <mark>IV Norepinephrine (Levophed)</mark> through a forearm peripheral IV while awaiting central line placement reports sharp local forearm pain, and the site turns <mark>cold, blanched rock-white along the vein</mark>. What emergency antidote is injected locally into the blanched tissue to prevent skin gangrene?',
    cues: 'Vasopressor Alpha-1 Extravasation | <mark>Norepinephrine / Dopamine White Ischemic Blanching</mark>',
    options: [
      { key: 'A', text: 'Topical corticosteroid hydrocortisone cream alone.' },
      { key: 'B', text: '<mark>Phentolamine (Regitine — Alpha-adrenergic antagonist) injected subcutaneously around the blanched extravasation border</mark> after stopping line & aspirating residue (warm compress; NEVER ice!).' },
      { key: 'C', text: 'Apply tightly packed ice bags for 24 hours continuously.' },
      { key: 'D', text: 'Infuse calcium gluconate 50% topically.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Norepinephrine/dopamine constrict alpha-1 local dermal arterioles violently when leaked outside veins, causing deep necrosis; <mark>local SubQ Phentolamine</mark> vasodilates microvascular beds rapidly within minutes to restore pink skin (never apply cold ice—cold worsens alpha vasoconstriction!).',
    distractorAudit: {
      A: 'Useless Neglect: Topical cream cannot reverse deep arteriolar alpha-1 vasospasm.',
      B: 'Correct Rescue: Stop infusion (switch to new central/large line immediately so BP doesn’t crash!) + SubQ Phentolamine local rescue.',
      C: 'Tissue Death Escalator: Ice worsens vasoconstrictive necrosis dramatically.',
      D: 'Wrong Antidote: Calcium doesn’t reverse alpha-1 constriction.'
    },
    masteryRule: 'Norepinephrine / Dopamine / Epinephrine Extravasation = White Ischemic Blanching → STOP Site (Move Pressor to New Line First!) + SubQ PHENTOLAMINE Antidote (NO Ice!).'
  },
  {
    id: 'ph-an-08',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a post-operative client with non-obstructive <mark>acute urinary retention</mark> starting oral <mark>Bethanechol (Urecholine — direct cholinergic muscarinic agonist)</mark>, what critical instruction and adverse monitor apply?',
    cues: 'Direct Muscarinic Bladder Agonist | <mark>Bethanechol Safety & Timing</mark>',
    options: [
      { key: 'A', text: 'Take directly after a big greasy meal and lie supine without standing for 2 hours.' },
      { key: 'B', text: '<mark>Verify urinary tract is completely unobstructed (zero BPH/stone blockage!), take on an EMPTY stomach (1h pre- or 2h post-meal to prevent nausea/vomiting), expect voiding within 30–60 min, and report wheezing/asthma or severe hypotension</mark>.' },
      { key: 'C', text: 'Use freely in severe active asthma and peptic ulcer flare.' },
      { key: 'D', text: 'Combine simultaneously with atropine so voiding balances.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Bethanechol</mark> squeezes the detrusor muscle and relaxes the internal sphincter via M3 activation ("Pee & Sweat"); it is strictly <mark>CONTRAINDICATED in asthma, PUD ulcers, bradycardia, and mechanical bladder obstruction</mark> (could rupture obstructed bladder!).',
    distractorAudit: {
      A: 'Emesis Trap: Taking with food causes severe GI cramping and vomiting.',
      B: 'Correct Teaching: Empty stomach + confirm zero mechanical obstruction + keep atropine available as antidote.',
      C: 'Fatal Contraindications: Muscarinic stimulation worsens asthma bronchospasm and hyperacid ulcers.',
      D: 'Pharmacologic Cancellation: Atropine blocks bethanechol completely.'
    },
    masteryRule: 'Bethanechol = Cholinergic Bladder Stimulant (Empty Stomach!); BAN in Mechanical Obstruction, Asthma, Peptic Ulcers, Bradycardia → Antidote = Atropine!'
  },
  {
    id: 'ph-an-09',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized client must NEVER receive systemic <mark>atropine sulfate or scopolamine</mark> for mild pre-op secretions or mild motion nausea?',
    cues: 'Anticholinergic Contraindications | <mark>Glaucoma • Myasthenia • BPH • Tachyarrhythmia</mark>',
    options: [
      { key: 'A', text: 'Client with mild symptomatic sinus bradycardia HR 38 bpm and BP 80/48.' },
      { key: 'B', text: 'Client with <mark>narrow-angle (closed-angle) glaucoma, obstructive BPH urinary retention, paralytic ileus, or Myasthenia Gravis</mark>.' },
      { key: 'C', text: 'Client undergoing emergency rapid organophosphate exposure treatment.' },
      { key: 'D', text: 'Client requiring palliative excess respiratory "death rattle" drying in hospice.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Anticholinergics dilate pupils (precipitating acute <mark>blindness in narrow-angle glaucoma</mark>), paralyze bladder detrusor (<mark>acute retention in BPH</mark>), halt GI motility (toxic megacolon/ileus), and worsen <mark>Myasthenia Gravis</mark> blockade.',
    distractorAudit: {
      A: 'Lifesaving Indication: IV Atropine 1 mg is first-line ACLS for unstable symptomatic bradycardia!',
      B: 'Correct Prohibitions: Closed-angle glaucoma, BPH, ileus, and MG forbid anticholinergics.',
      C: 'Lifesaving Antidote: Organophosphate poisoning requires massive atropine.',
      D: 'Approved Hospice Comfort: Drying terminal secretions eases breathing comfort.'
    },
    masteryRule: 'Atropine Good For = Unstable Bradycardia + Organophosphate SLUDGE + Drying Hospice Secretions; BANNED In = Narrow-Angle Glaucoma, BPH, Paralytic Ileus, Tachycardia!'
  },
  {
    id: 'ph-an-10',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU client receiving continuous <mark>IV Phenylephrine (pure Alpha-1 agonist)</mark> vs. <mark>IV Dobutamine (predominant Beta-1 agonist)</mark> develops <mark>pale cold pulseless fingers, severe bradycardia HR 44 bpm, and BP 204/116 mmHg</mark>. Which agent explains severe vasoconstrictive hypertension with reflex bradycardia?',
    cues: 'Receptor Profiles | <mark>Pure Alpha-1 Vasoconstriction vs Beta-1 Inotropy</mark>',
    options: [
      { key: 'A', text: 'Dobutamine pure Beta-1 stimulation dropping SVR.' },
      { key: 'B', text: '<mark>Phenylephrine excessive Alpha-1 vasoconstriction raising blood pressure abruptly and triggering baroreceptor-mediated reflex bradycardia</mark> — titrate down promptly.' },
      { key: 'C', text: 'Albuterol selective Beta-2 bronchodilation.' },
      { key: 'D', text: 'Prazosin Alpha-1 blockade.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pure <mark>Alpha-1 agonists (phenylephrine)</mark> squeeze systemic arteries sharply upward without direct Beta-1 cardiac acceleration, causing carotid baroreceptors to reflexively slow SA node rate (<mark>reflex bradycardia</mark>) alongside dangerously high afterload and digital ischemia.',
    distractorAudit: {
      A: 'Inotrope/Mild Vasodilator: Dobutamine increases contractility and heart rate rather than intense blanching hypertension.',
      B: 'Correct ANS Mechanism: Excessive alpha-1 vasoconstriction + baroreceptor reflex bradycardia.',
      C: 'Smooth Muscle Relaxer: Beta-2 relaxes bronchioles and causes mild tachycardia/vasodilation.',
      D: 'Antagonist: Prazosin lowers BP rather than spiking it.'
    },
    masteryRule: 'ANS Receptor Effects: Alpha-1 = Constricts Vessels (↑BP) & Internal Sphincter (Retains Urine); Beta-1 = ↑Heart Rate & Contractility & Renin; Beta-2 = Bronchodilates + Relaxes Uterus.'
  },
  {
    id: 'ph-an-11',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching an athlete with newly prescribed <mark>Epinephrine Auto-Injector (EpiPen 0.3 mg)</mark> for severe peanut anaphylaxis, which self-administration instruction prevents delayed action and tissue loss?',
    cues: 'Outpatient EpiPen Teaching | <mark>Outer Thigh Through Clothes • Call 911 Immediately</mark>',
    options: [
      { key: 'A', text: 'Inject into soft gluteal buttock muscle or fingertip cleanly, then stay home safely without calling EMS.' },
      { key: 'B', text: '<mark>Remove safety cap, jab firmly at 90° into outer mid-thigh (even through light clothing), hold 3–10 seconds per device label, massage lightly, and CALL 911 immediately (biphasic rebound risk)</mark>.' },
      { key: 'C', text: 'Keep syringe inside freezing car glovebox so solution stays stable.' },
      { key: 'D', text: 'Take antihistamine cetirizine first and wait 3 hours before touching EpiPen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Outer thigh (vastus lateralis) achieves peak rapid plasma epinephrine levels; fingers/buttocks absorb poorly or cause digital ischemia/necrosis; <mark>call 911 even if symptoms resolve</mark> because <mark>biphasic anaphylaxis</mark> rebounds 4–8 hours later and EpiPen clears in ~15–20 minutes!',
    distractorAudit: {
      A: 'Fatal Errors: Buttocks fat absorbs slowly; never skip EMS after anaphylaxis!',
      B: 'Correct Bundle: Outer thigh + hold per label + seek emergency transport + carry 2 pens + replace if cloudy/brown or expired.',
      C: 'Potency Destruction: Extreme car heat/freezing degrades epinephrine (check clear liquid window!).',
      D: 'Lethal Delay: Delayed epinephrine kills—administer Epi FIRST at earliest respiratory/systemic signs!'
    },
    masteryRule: 'EpiPen = Outer Thigh (Through Jeans OK) + Hold 3–10 Sec + Call 911 Always (Biphasic Rebound!) + Room Temp Dark Case (Clear Liquid Only!).'
  },
  {
    id: 'ph-an-12',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receiving oral <mark>oxybutynin (Ditropan) or tolterodine</mark> for overactive urge incontinence calls the clinic reporting <mark>severe blurred near vision, extreme dry mouth, 4 days without bowel movement, and pain when attempting to pee</mark>. How does the nurse counsel?',
    cues: 'Muscarinic Antagonist Overactive Bladder | <mark>Excessive Anticholinergic Burden</mark>',
    options: [
      { key: 'A', text: 'Double dose immediately so bladder control strengthens.' },
      { key: 'B', text: '<mark>Hold dose and contact provider — symptoms reflect high anticholinergic toxicity (especially acute urinary retention/constipation/glaucoma trigger)</mark>; assess high-fiber/hydration and report acute retention.' },
      { key: 'C', text: 'Ignore urinary difficulty cleanly for 2 weeks.' },
      { key: 'D', text: 'Combine with diphenhydramine nightly for dry mouth.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oxybutynin blocks M3 receptors to calm bladder spasms, frequently overshooting into <mark>urinary retention, ileus, dry heat stroke, and elderly confusion</mark>—evaluate bladder retention and switch/adjust dose (e.g., beta-3 agonist <mark>mirabegron</mark> lacks anticholinergic confusion!).',
    distractorAudit: {
      A: 'Worsens Toxicity: Causes full bladder retention and delirium.',
      B: 'Correct Priority: Escalates escalating urinary retention & anticholinergic delirium cues.',
      C: 'Urosepsis/Renal Harm: Obstructive urinary retention destroys kidneys rapidly.',
      D: 'Toxic Stack: Stacking diphenhydramine doubles anticholinergic toxicity!'
    },
    masteryRule: 'Oxybutynin ("Anticholinergic Bladder") Watch = Dry Mouth (Chew Sugar-Free Gum), Constipation, Glaucoma/BPH Contraindication, Elderly Confusion → Watch Retention!'
  },
  {
    id: 'ph-an-13',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching an older male client taking <mark>Tamsulosin (Flomax — selective Alpha-1A blocker)</mark> for BPH, what unexpected <mark>ophthalmologic surgical warning</mark> must he report BEFORE elective eye surgery?',
    cues: 'Tamsulosin Ophthalmic Alert | <mark>Intraoperative Floppy Iris Syndrome</mark>',
    options: [
      { key: 'A', text: 'Tamsulosin permanently causes red-green color blindness.' },
      { key: 'B', text: '<mark>Notify the ophthalmologist prior to any cataract surgery</mark> because Alpha-1A blockers cause <mark>Intraoperative Floppy Iris Syndrome (IFIS)</mark>; also avoid taking with PDE-5 inhibitors without caution and rise slowly.' },
      { key: 'C', text: 'Always chew extended-release tamsulosin capsules cleanly in half.' },
      { key: 'D', text: 'Expect prostate shrinkage within 48 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Alpha-1A receptors also innervate the iris dilator muscle; tamsulosin causes billowing <mark>Intraoperative Floppy Iris Syndrome</mark> during cataract surgery unless the eye surgeon adapts micro-hooks pre-op. Also take <mark>30 minutes after same meal daily</mark> without crushing capsules!',
    distractorAudit: {
      A: 'Wrong Drug: Red-green loss belongs to Ethambutol (or sildenafil blue tinge).',
      B: 'Correct Safety Teaching: Protects surgical eye outcome + safe intact swallowing 30m after same daily meal.',
      C: 'Release Violation: Never crush/open extended capsules.',
      D: 'Mechanism Trap: Tamsulosin relaxes smooth muscle tone within days (unlike 5-alpha reductase finasteride which shrinks prostate over 6–12 months and is teratogenic even via skin handling for pregnant women!).'
    },
    masteryRule: 'Tamsulosin (Flomax) = Relax Smooth Muscle Fast (BPH) + Notify Eye Surgeon (Cataract Floppy Iris!) + Take 30m Post-Meal Whole; Finasteride = Shrinks Slow (Months) + Pregnant Women Must NOT Touch Crushed Tablets!'
  },
  {
    id: 'ph-an-14',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which client on an ICU cardiac step-down unit requires <mark>Dopamine</mark> vs. <mark>Norepinephrine</mark> vs. <mark>Isoproterenol / Epinephrine</mark> dose titration awareness when <mark>urine output stays oliguric (15 mL/hr) alongside profound distributive septic shock BP 68/38 mmHg</mark>?',
    cues: 'Vasopressor Comparison | <mark>Norepinephrine First-Line Septic Shock vs Dopamine Arrythmia Risk</mark>',
    options: [
      { key: 'A', text: 'Subcutaneous propranolol bolus.' },
      { key: 'B', text: '<mark>IV Norepinephrine (Levophed — potent Alpha-1 + moderate Beta-1) titrated strictly via central venous line targeting MAP ≥ 65 mmHg</mark> after adequate crystalloid fluid resuscitation.' },
      { key: 'C', text: 'High-dose oral pseudoephedrine tablet.' },
      { key: 'D', text: 'IV nitroprusside.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Surviving Sepsis guidelines designate <mark>Norepinephrine</mark> first-line vasopressor for septic vasodilation (<mark>MAP < 65 mmHg</mark> despite 30 mL/kg crystalloids) because strong Alpha-1 constriction restores organ perfusion pressure with fewer tachyarrhythmias than dopamine.',
    distractorAudit: {
      A: 'Cardiogenic Arrest: Beta-blockers kill vasodilatory shock.',
      B: 'Correct First-Line ICU Pressor: Norepinephrine → target MAP ≥ 65 mmHg + central line preferred + monitor fingers/toes & lactate.',
      C: 'Oral/Slow Ineffective: Fails septic shock collapse.',
      D: 'Shock Catastrophe: Vasodilator drops MAP 48 down to zero.'
    },
    masteryRule: 'Septic Shock MAP < 65 Despite Fluid Resuscitation = IV Norepinephrine First-Line (Target MAP ≥ 65 mmHg; Central Line + Watch Peripheral Toe Ischemia!).'
  },
  {
    id: 'ph-an-15',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with severe spasticity post-spinal cord injury takes oral <mark>Baclofen</mark> (or <mark>Tizanidine / Cyclobenzaprine</mark> muscle relaxants). Which discharge warning prevents life-threatening withdrawal seizures or severe injury?',
    cues: 'Skeletal Muscle Relaxants | <mark>Never Stop Baclofen Abruptly + Fall/Sedation Safety</mark>',
    options: [
      { key: 'A', text: 'Stop intrathecal or oral high-dose baclofen abruptly on weekends whenever spasms feel tolerable.' },
      { key: 'B', text: '<mark>NEVER abruptly discontinue high-dose Baclofen (triggers rebound hyperthermia, hallucinations, severe spasticity crisis, seizures, and rhabdomyolysis)</mark>; avoid driving/alcohol/opioids due to profound CNS sedation.' },
      { key: 'C', text: 'Drink two evening cocktails nightly to assist Cyclobenzaprine relaxation.' },
      { key: 'D', text: 'Expect complete loss of urine color cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Abrupt baclofen withdrawal (especially intrathecal pump failure/missed oral doses) triggers severe GABA-B rebound excitation (<mark>itching, fever, severe spasms, status epilepticus, death</mark>); always taper slowly and ban alcohol/CNS sedatives!',
    distractorAudit: {
      A: 'Withdrawal Fatal Crisis: Sudden baclofen stop is a critical ICU emergency.',
      B: 'Correct Teaching: Strict taper requirement + zero alcohol/driving during CNS depression.',
      C: 'Respiratory Failure Hazard: Alcohol stacks dangerously with cyclobenzaprine/tizanidine.',
      D: 'Wrong Side Effect: Cyclobenzaprine adds strong anticholinergic dry mouth/urinary retention.'
    },
    masteryRule: 'Baclofen Rule = NEVER Stop Abruptly (Rebound Fever/Spasms/Seizures!) + Avoid Alcohol & Driving; Cyclobenzaprine = Anticholinergic Watch!'
  },
  {
    id: 'ph-an-16',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which medication matches <mark>Alzheimer’s mild-to-moderate memory preservation</mark> via <mark>central acetylcholinesterase inhibition (Donepezil / Rivastigmine)</mark> rather than blocking acetylcholine?',
    cues: 'Donepezil Mechanism & Side Effects | <mark>Boosts Brain Acetylcholine vs GI/Bradycardia Alert</mark>',
    options: [
      { key: 'A', text: 'Benztropine (anticholinergic): reverses Alzheimer’s progression.' },
      { key: 'B', text: '<mark>Donepezil (Aricept) at bedtime</mark> boosts CNS acetylcholine slowing symptom decline (monitor for <mark>bradycardia/syncope, nausea, diarrhea, GI bleed, insomnia</mark>; avoid mixing with anticholinergics like diphenhydramine!).' },
      { key: 'C', text: 'Haloperidol high-dose IV nightly.' },
      { key: 'D', text: 'Atropine drops daily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Alzheimer’s lacks central acetylcholine; <mark>Donepezil</mark> raises brain ACh cleanly (does NOT cure/halt neuronal death long-term, slows decline modestly!). Peripheral ACh buildup warns of <mark>bradycardia/AV block syncope, GI upset, and antagonism if combined with Benadryl/Oxybutynin</mark>!',
    distractorAudit: {
      A: 'Memory Destruction Trap: Anticholinergics worsen Alzheimer’s delirium rapidly!',
      B: 'Correct Mechanism & Care: Donepezil at bedtime (watch HR bradycardia + dizziness/GI upset; never mix with anticholinergics!).',
      C: 'Black-Box Mortality Warning: Antipsychotics raise stroke/death in elderly dementia.',
      D: 'Opposite Receptor: Blocks ACh causing severe confusion.'
    },
    masteryRule: 'Donepezil (Alzheimer’s) = Boosts ACh (Modest Slowing, No Cure!) → Watch Bradycardia/Falls/GI Diarrhea & Strictly Avoid Diphenhydramine/Anticholinergics!'
  },
  {
    id: 'ph-an-17',
    domains: ['pharm-ans'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>smoking cessation cholinergic partial agonist (Varenicline / Chantix)</mark> or <mark>bupropion</mark> black-box warning requires close behavioral clinic follow-up?',
    cues: 'Nicotine Cessation Pharmacotherapy | <mark>Neuropsychiatric Mood / Sleep / Seizure Alerts</mark>',
    options: [
      { key: 'A', text: 'Immediate spontaneous thyroid storm.' },
      { key: 'B', text: '<mark>Monitor closely for new depression, vivid nightmares, agitation, or suicidal ideation</mark> (plus lower seizure threshold with <mark>Bupropion</mark>—ban in eating disorders/epilepsy!).' },
      { key: 'C', text: 'Leave nicotine transdermal patches stacked cleanly for 72h straight without taking off.' },
      { key: 'D', text: 'Combine nicotine patch while still smoking two packs per day cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Monitor mood, agitation, and suicidal changes on <mark>Varenicline</mark> & <mark>Bupropion</mark>; keep Bupropion out of seizure/bulimia histories; remove old <mark>24h nicotine patches daily</mark> before rotating (take off at bedtime if vivid insomnia nightmares erupt!) and never smoke concurrently (nicotine toxicity/MI)!',
    distractorAudit: {
      A: 'Wrong Endocrine System: Unrelated.',
      B: 'Correct Surveillance: Psychiatric safety checks + Bupropion seizure contraindication.',
      C: 'Overdose Burn: Stacking/overwearing nicotine patches causes severe arrhythmias.',
      D: 'Coronary Vasospasm: Smoking with patch spikes toxic nicotine overdose.'
    },
    masteryRule: 'Varenicline = Mood/Sleep/Suicide Watch; Bupropion = Seizure Threshold Alert (NO Epilepsy/Bulimia); Nicotine Patch = Rotate Daily + NO Concurrent Smoking!'
  },
  {
    id: 'ph-an-18',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which adverse effects and clinical monitoring steps apply strictly to <mark>Beta-Adrenergic Antagonists (Beta-Blockers: Metoprolol, Carvedilol, Propranolol)</mark>? (Select all that apply.)',
    cues: 'Beta-Blocker Mastery | <mark>Holds • Rebound Angina • Masking • Sexual/Fatigue</mark>',
    options: [
      { key: 'A', text: 'Measure apical pulse 60 seconds and BP prior: <mark>HOLD if HR < 60 bpm or SBP < 90–100 mmHg</mark>.' },
      { key: 'B', text: '<mark>NEVER stop abruptly</mark>—abrupt withdrawal triggers fatal <mark>rebound angina, acute MI, tachycardia, and hypertensive surge</mark>.' },
      { key: 'C', text: 'Monitor heart failure clients closely during initiation for <mark>worsening dyspnea, sudden weight gain, or AV heart block</mark>.' },
      { key: 'D', text: 'Warn diabetic clients that <mark>tachycardic hypoglycemia warnings are masked</mark> (monitor capillary glucose closely).' },
      { key: 'E', text: 'Expect brisk dry hack cough mediated by bradykinin accumulation identically to lisinopril.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Beta-blockers lower heart rate/BP/contractility safely when monitored (<mark>HR ≥ 60, SBP ≥ 100</mark>), tapered carefully on discontinuation, watched during early HF titration, and monitored in diabetics without bradykinin cough.',
    distractorAudit: {
      A: 'Correct Hold: Prevents cardiogenic bradycardia/shock.',
      B: 'Correct Safety Mandate: Upregulated beta receptors fire dangerously upon sudden stop.',
      C: 'Correct Titration Check: Negative inotropy starts gently ("start low, go slow" in HF!).',
      D: 'Correct Diabetic Alert: Masks HR warning cues.',
      E: 'Wrong Drug Class: Bradykinin dry cough occurs with ACE inhibitors ("-pril"), NOT "-olol" beta-blockers!'
    },
    masteryRule: 'Beta-Blockers ("-olol") = Hold HR <60 / SBP <100, Taper Slowly (Never Abrupt!), Mask Diabetic HR Cues, Avoid Non-Selective in Asthma!'
  },
  {
    id: 'ph-an-19',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications demonstrate classic Anticholinergic Side Effects</mark> requiring aggressive constipation, dry-mouth, fall, and retention vigilance in older adults? (Select all that apply.)',
    cues: 'Anticholinergic Drug Burden | <mark>Beers Criteria Geriatric Traps</mark>',
    options: [
      { key: 'A', text: 'First-generation antihistamines (<mark>Diphenhydramine, Hydroxyzine, Promethazine</mark>).' },
      { key: 'B', text: 'Tricyclic Antidepressants (<mark>Amitriptyline, Nortriptyline, Imipramine</mark>).' },
      { key: 'C', text: 'Parkinson’s anticholinergic <mark>Benztropine (Cogentin)</mark> and motion-sickness <mark>Scopolamine patch</mark>.' },
      { key: 'D', text: 'Bladder antispasmodic <mark>Oxybutynin</mark> and inhaled <mark>Ipratropium / Tiotropium</mark> (systemic eye-spray caution!).' },
      { key: 'E', text: 'Pilocarpine and Pyridostigmine.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Diphenhydramine, TCAs, benztropine/scopolamine, and oxybutynin trigger severe geriatric delirium, urinary retention, blurry glare falls, and constipation; note keep <mark>ipratropium/tiotropium inhaler mist completely out of eyes</mark> (pupil dilation glaucoma risk!).',
    distractorAudit: {
      A: 'Correct Anticholinergic: Major cause of elderly delirium/falls.',
      B: 'Correct Anticholinergic: Heavy cardiac/urinary antimuscarinic load.',
      C: 'Correct Anticholinergic: Never touch scopolamine patch then rub eyes (dilated fixed unilateral pupil trap!).',
      D: 'Correct Anticholinergic: Dry mouth, retention, glaucoma warning.',
      E: 'Opposite Class: Pilocarpine and pyridostigmine are CHOLINERGIC agonists.'
    },
    masteryRule: 'Anticholinergic Stack = Benadryl + Amitriptyline (TCAs) + Oxybutynin + Benztropine + Scopolamine (Wash Hands After Patch!)'
  },
  {
    id: 'ph-an-20',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical findings</mark> belong strictly to <mark>Sympathetic ("Fight-or-Flight" Adrenergic Stimulation)</mark> rather than Parasympathetic activation? (Select all that apply.)',
    cues: 'ANS Polarity Check | <mark>Sympathetic Fight-or-Flight Physiology</mark>',
    options: [
      { key: 'A', text: '<mark>Mydriasis (dilated pupils)</mark> to maximize distant vision.' },
      { key: 'B', text: '<mark>Bronchodilation, increased heart rate/contractility, and glycogenolysis raising blood glucose</mark>.' },
      { key: 'C', text: '<mark>Decreased GI peristalsis/bowel sounds and urinary sphincter contraction</mark> (holding bowel/bladder during threat).' },
      { key: 'D', text: 'Pinpoint miosis constriction, watery profuse salivation, and hyperactive diarrhea.' },
      { key: 'E', text: 'Cutaneous/visceral arterial vasoconstriction shunting blood into skeletal muscle.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Adrenergic fight-or-flight dilates pupils and bronchioles, accelerates heart rate and glucose energy, slows GI/bladder emptying, and shunts vascular flow to muscle; parasympathetic "rest-and-digest" constricts pupils, slows HR, salivates, and evacuates gut/bladder.',
    distractorAudit: {
      A: 'Correct Sympathetic: Radial alpha-1 pupil dilation.',
      B: 'Correct Sympathetic: Beta-1 heart, Beta-2 lungs/liver glucose.',
      C: 'Correct Sympathetic: Halts digestion and urination.',
      D: 'Opposite Parasympathetic: SLUDGE rest-and-digest actions.',
      E: 'Correct Sympathetic: Alpha-1 vascular shunting.'
    },
    masteryRule: 'Sympathetic = Dilated Pupils, Dilated Bronchi, Fast Heart, High Glucose, Stopped Gut/Bladder (Same Signs as Anticholinergic Minus Sweat!).'
  },
  {
    id: 'ph-an-21',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe orthostatic hypotension</mark> (from autonomic dysfunction or alpha-blocker therapy) asks for daily safety strategies to avoid syncope and hip fractures. Which teaching steps work? (Select all that apply.)',
    cues: 'Orthostatic Safety Prevention | <mark>Multi-Step Rising + Hydration</mark>',
    options: [
      { key: 'A', text: 'Sit on the side of the bed dangling legs for <mark>1–2 minutes moving ankles</mark> before standing upright.' },
      { key: 'B', text: 'Rise slowly after warm meals or hot showers (vasodilation drops standing BP!).' },
      { key: 'C', text: 'Maintain adequate hydration and wear prescribed waist/knee elastic compression garments if recommended.' },
      { key: 'D', text: 'Spring briskly out of bed directly upright first thing at 0600 to wake circulation rapidly.' },
      { key: 'E', text: 'Sit/lie right back down safely if sudden lightheadedness or tunnel vision starts.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Gradual 3-step position change, calf ankle pumps before standing, avoiding extreme heat/fast rising, maintaining blood volume, and sitting immediately upon pre-syncope aura stop falls cleanly.',
    distractorAudit: {
      A: 'Correct Step: Gives baroreceptors 60–120 sec to constrict leg veins.',
      B: 'Correct Precaution: Postprandial splanchnic blood pooling and hot showers amplify drops.',
      C: 'Correct Support: Boosts central venous return.',
      D: 'Syncope Trigger: Fast morning springing causes blackouts.',
      E: 'Correct Rescue: Halts cerebral hypoperfusion drop before head trauma.'
    },
    masteryRule: 'Prevent Orthostatic Falls = Lie → Sit & Dangle 1–2 Min w/ Ankle Pumps → Stand Slowly (Sit Down Immediately if Dizzy!).'
  },
  {
    id: 'ph-an-22',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which precautions govern safe care for a client using a <mark>transdermal Scopolamine patch (1 mg/72h)</mark> placed behind the ear for postoperative nausea or motion sickness? (Select all that apply.)',
    cues: 'Scopolamine Patch Teaching | <mark>72-Hr Behind-Ear Placement • Handwash Eye Shield</mark>',
    options: [
      { key: 'A', text: 'Apply one patch onto a clean, dry, hairless skin area behind the ear at least 4 hours before travel/surgery and replace every 72 hours (alternating ears).' },
      { key: 'B', text: '<mark>Wash hands thoroughly with soap and water IMMEDIATELY after touching or removing patch</mark> so drug isn’t rubbed into eyes causing temporary unilateral dilated fixed pupil/blur!' },
      { key: 'C', text: 'Remove the metallic foil backing patch prior to <mark>MRI scanning</mark> (prevents electrical thermal skin burns!).' },
      { key: 'D', text: 'Wear in a client with untreated narrow-angle glaucoma safely.' },
      { key: 'E', text: 'Expect mild dry mouth and slight drowsiness; report acute urinary hesitancy or confusion (especially elderly).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Remember three crucial scopolamine patch traps: <mark>72h rotation behind ear, handwashing to avoid dilated eye touch, foil-backing MRI burn risk, and strict glaucoma/elderly delirium avoidance</mark>!',
    distractorAudit: {
      A: 'Correct Timing: Pre-emptive placement behind mastoid bone works 72h.',
      B: 'Correct Eye Safeguard: Unwashed fingers dilate pupil dramatically mimicking brain herniation!',
      C: 'Correct MRI Rule: Foil-backed patches (scopolamine, nitro, fentanyl, clonidine) overheat/burn during MRI!',
      D: 'Glaucoma Exclusion: Antimuscarinic spikes IOP dangerously.',
      E: 'Correct Beers Watch: Watch retention/confusion in older clients.'
    },
    masteryRule: 'Transdermal Patches (Scopolamine/Nitro/Fentanyl/Clonidine): Wash Hands After Touching, Remove Before Defibrillation/MRI (Foil Burns!), Never Cut Matrix Patches!'
  },
  {
    id: 'ph-an-23',
    domains: ['pharm-ans'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Inspecting an ICU client receiving continuous vasoactive <mark>Dopamine infusion</mark>, which dose-dependent physiological changes should the nurse recognize across low vs. high infusion rates? (Select all that apply.)',
    cues: 'Dopamine Dose-Dependent Spectrum | <mark>Beta-1 Cardiac vs Alpha-1 Vasopressor</mark>',
    options: [
      { key: 'A', text: 'Moderate doses (~5–10 mcg/kg/min) stimulate <mark>Beta-1 receptors</mark> strongly, elevating cardiac contractility, stroke volume, and heart rate.' },
      { key: 'B', text: 'High doses (> 10–20 mcg/kg/min) increasingly dominate <mark>Alpha-1 vasoconstriction</mark>, raising SVR and blood pressure sharply (risking tachyarrhythmias & limb ischemia!).' },
      { key: 'C', text: 'Monitor continuously on cardiac ECG telemetry for <mark>sinus tachycardia, PVCs, or ventricular arrhythmias</mark>.' },
      { key: 'D', text: 'Correct profound hypovolemia FIRST with isotonic crystalloids/blood before running high-dose vasopressors.' },
      { key: 'E', text: 'Safely mix dopamine directly inside alkaline sodium bicarbonate IV tubing cleanly.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Correct hypovolemia BEFORE pressors (constricting an empty vascular tank causes severe organ necrosis!); moderate dopamine boosts Beta-1 contractility while high doses fire Alpha-1 vasoconstriction; NEVER mix catecholamines with alkaline bicarbonate (inactivates drug!).',
    distractorAudit: {
      A: 'Correct Receptor Step: Positive inotrope/chronotrope phase.',
      B: 'Correct Receptor Step: Potent alpha-1 vasopressor phase raising MAP & arrhythmias.',
      C: 'Correct Monitoring: High arrhythmia risk requires telemetry.',
      D: 'Correct Golden Rule: Fill vascular volume before squeezing pipes!',
      E: 'Inactivation Hazard: Alkaline sodium bicarbonate chemically destroys catecholamines (dopamine, norepi, epi) instantly!'
    },
    masteryRule: 'Vasopressors Rule: Fill Volume First (Fluids/Blood) Before Squeezing Pipes; Dedicated Line (NEVER Mix w/ Bicarbonate!); Watch PVCs & Cold Toes!'
  },

  // ==================== DOMAIN 22: pharm-cv (12 Single + 5 SATA = 17 new; +10 existing = 27 total) ====================
  {
    id: 'ph-cv-01',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before infusing morning <mark>IV Furosemide (Lasix) 80 mg push</mark> for acute heart failure congestion, the nurse notices <mark>serum potassium 3.0 mEq/L, BP 94/60, and a scheduled co-prescription for oral Digoxin 0.25 mg</mark>. What is the PRIORITY sequence?',
    cues: 'Loop Diuretic Hold & Toxicity Triad | <mark>K+ 3.0 + Furosemide + Digoxin</mark>',
    options: [
      { key: 'A', text: 'Push furosemide fast over 15 seconds while giving digoxin simultaneously.' },
      { key: 'B', text: '<mark>HOLD both Furosemide AND Digoxin, place client on telemetry, notify provider STAT for IV/PO KCl replacement</mark> (and remember never push IV furosemide faster than ~20–40 mg/min to prevent <mark>irreversible ototoxicity</mark>).' },
      { key: 'C', text: 'Give furosemide alone without checking urine output.' },
      { key: 'D', text: 'Administer digoxin with extra sodium crackers.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Giving potassium-wasting <mark>furosemide</mark> when K+ is already 3.0 triggers lethal ventricular arrhythmias amplified catastrophically by <mark>digoxin</mark>; additionally, <mark>rapid IV furosemide bolus (> 20–40 mg/min) causes acute tinnitus/deafness (ototoxicity)</mark>!',
    distractorAudit: {
      A: 'Double Catastrophe: Causes permanent deafness AND fatal hypokalemic digoxin V-Fib.',
      B: 'Correct Priority: Protects heart and ears cleanly.',
      C: 'Unsafe Omission: Ignoring K+ 3.0 drops potassium fatally.',
      D: 'Sodium Harm: Excess salt worsens heart failure overload.'
    },
    masteryRule: 'Furosemide Alerts = Hold K+ < 3.5 / Hypotension + Push SLOW (≤ 20–40 mg/min = Ototoxicity!) + Watch Sulfa-Allergy Note & High Uric Acid/Glucose!'
  },
  {
    id: 'ph-cv-02',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client treated for <mark>heart failure and cirrhosis ascites</mark> starts oral <mark>Spironolactone (Aldactone) 50 mg daily</mark>. Which concurrent laboratory trend or breakfast food triggers immediate nurse intervention?',
    cues: 'Potassium-Sparing Diuretic Alert | <mark>Spironolactone Hyperkalemia Danger</mark>',
    options: [
      { key: 'A', text: 'Serum potassium rising to <mark>5.7 mEq/L</mark> while client sprinkles <mark>potassium chloride "No-Salt" salt substitute</mark> onto eggs alongside Lisinopril.' },
      { key: 'B', text: 'Mild gradual reduction in ankle swelling.' },
      { key: 'C', text: 'Morning sodium 138 mEq/L.' },
      { key: 'D', text: 'Drinking plain water 1,500 mL/day.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Spironolactone</mark> blocks aldosterone, directly <mark>retaining potassium</mark> while excreting water/Na+; stacking it with an ACEi (<mark>Lisinopril</mark>) and KCl salt substitutes drives fatal <mark>hyperkalemia (K+ > 5.0–5.5)</mark> (also warn males of reversible gynecomastia!).',
    distractorAudit: {
      A: 'Correct Toxicity Caught: K+ 5.7 + salt substitutes + ACEi = lethal arrhythmia setup!',
      B: 'Desired Outcome: Fluid mobilization.',
      C: 'Normal Baseline: Healthy sodium.',
      D: 'Safe Hydration: Normal intake unless restricted.'
    },
    masteryRule: 'Spironolactone (Potassium-SPARING!) = Hold if K+ > 5.0! NEVER Give K+ Supplements, Salt Substitutes, or Blind ACEi Stack Without Monitoring K+!'
  },
  {
    id: 'ph-cv-03',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult taking <mark>Atorvastatin (Lipitor) 40 mg at bedtime</mark> for coronary artery disease calls reporting <mark>severe generalized unexplained muscle aching, thigh tenderness, profound weakness, and dark brown tea-colored urine</mark>. What is the PRIORITY advice?',
    cues: 'Statin Adverse Emergency | <mark>Myopathy + Dark Urine = Rhabdomyolysis</mark>',
    options: [
      { key: 'A', text: '"Keep taking atorvastatin cleanly with extra grapefruit juice and stretch vigorously."' },
      { key: 'B', text: '<mark>"STOP atorvastatin immediately and come in STAT for serum Creatine Kinase (CK), liver transaminases (AST/ALT), and renal creatinine evaluation to rule out rhabdomyolysis."</mark>' },
      { key: 'C', text: '"Take double ibuprofen nightly for benign statin stiffness."' },
      { key: 'D', text: '"Wait until your routine 6-month cholesterol lipid panel."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'HMG-CoA reductase inhibitors (<mark>Statins</mark>) carry rare muscle toxicity progressing from benign myalgia into lethal <mark>rhabdomyolysis</mark> (spilling myoglobin that turns urine tea-brown and plugs kidney tubules into AKI!). Take statins in <mark>evening</mark> (peak liver cholesterol synthesis, except long half-life atorvastatin/rosuvastatin anytime) and strictly avoid grapefruit!',
    distractorAudit: {
      A: 'Fatal Kidney Failure: Grapefruit multiplies statin levels causing acute rhabdomyolysis AKI!',
      B: 'Correct Urgent Rescue: Hold statin + STAT CK + IV saline renal protection.',
      C: 'Worsens Kidney Injury: NSAIDs compound myoglobinuric renal failure!',
      D: 'Delayed Renal Failure: CK > 10x destroys kidneys within 24–48h.'
    },
    masteryRule: 'Statin ("-statin") Critical Warning = Unexplained Muscle Pain/Tenderness/Dark Urine → HOLD & Check CK/AST/ALT (Rhabdomyolysis!) + Strictly Avoid Grapefruit & Pregnancy!'
  },
  {
    id: 'ph-cv-04',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Calcium Channel Blocker (CCB)</mark> monitoring parameter differentiates dihydropyridines (<mark>Amlodipine, Nifedipine</mark>) from non-dihydropyridines (<mark>Diltiazem, Verapamil</mark>) during cardiovascular therapy?',
    cues: 'CCB Subclass Split | <mark>Vessels Only (Amlodipine/Nifedipine) vs Heart Node + Vessels (Diltiazem/Verapamil)</mark>',
    options: [
      { key: 'A', text: 'Amlodipine dangerously slows AV node heart rate into heart block just like verapamil.' },
      { key: 'B', text: '<mark>Amlodipine/Nifedipine dilate peripheral arteries primarily (causing reflex tachycardia, headache, flushing, and lower ankle edema)</mark>, whereas <mark>Verapamil/Diltiazem also slow SA/AV nodal conduction (hold for bradycardia/heart block; verapamil causes major constipation!)</mark>.' },
      { key: 'C', text: 'Verapamil is the preferred treatment for severe bradycardic 3rd-degree heart block.' },
      { key: 'D', text: 'All CCBs cause persistent dry bradykinin cough.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know both arms: <mark>"-dipines" (Nifedipine/Amlodipine/Nicardipine)</mark> act purely on peripheral vascular smooth muscle (<mark>ankle edema, flushing, reflex tachycardia, BP drop</mark>); <mark>Diltiazem & Verapamil</mark> slow heart rate & contractility (great for A-Fib rate control/SVT—BANNED in systolic HF & AV block, plus heavy Verapamil <mark>constipation</mark>!).',
    distractorAudit: {
      A: 'Subclass Error: Dihydropyridines do NOT slow AV nodal beats.',
      B: 'Correct Differentiation: Clear distinction between vascular edema vs nodal heart rate + constipation.',
      C: 'Fatal Asystole Trap: Verapamil worsens 2nd/3rd-degree AV block fatally.',
      D: 'Wrong Class: Dry cough belongs strictly to ACE inhibitors.'
    },
    masteryRule: 'CCB Split: "-dipines" (Amlodipine/Nifedipine) = Peripheral Edema + BP Drop; Verapamil/Diltiazem = Slows HR/AV Node (Hold HR <60 / Systolic HF + Constipation on Verapamil!) + NO Grapefruit!'
  },
  {
    id: 'ph-cv-05',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU client receiving continuous <mark>IV Amiodarone</mark> for recurrent refractory ventricular tachycardia develops progressive dyspnea, non-productive cough, crackles, and fine bibasilar infiltrates over weeks of maintenance oral therapy. What rare lethal organ toxicity must the nurse escalate?',
    cues: 'Amiodarone Multi-Organ Toxicity | <mark>Lungs • Thyroid • Liver • Cornea • Blue-Gray Skin</mark>',
    options: [
      { key: 'A', text: 'Transient mild benign dry cough identical to ACE inhibitors.' },
      { key: 'B', text: '<mark>Amiodarone-induced Interstitial Pulmonary Fibrosis (fatal lung toxicity!)</mark> alongside routine checks of <mark>TSH (hypo/hyperthyroid), LFTs, QT prolongation, corneal microdeposits, and blue-gray skin photosensitivity</mark>.' },
      { key: 'C', text: 'Acute gout flare cured by allopurinol.' },
      { key: 'D', text: 'Benign self-limiting seasonal allergy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Amiodarone has a huge multi-week half-life and iodine structure triggering fatal <mark>pulmonary fibrosis (get baseline & periodic PFTs/CXR; report new cough/dyspnea IMMEDIATELY!)</mark>, hypo- or hyperthyroidism, hepatotoxicity, and blue-gray photodermatitis.',
    distractorAudit: {
      A: 'Fatal Dismissal: New dyspnea/cough on amiodarone is NEVER benign—can kill via pulmonary fibrosis!',
      B: 'Correct Surveillance: Pulmonary, thyroid, liver, ocular, QT ECG, and sunscreen protection (plus raises Digoxin/Warfarin doses!).',
      C: 'Wrong Med: Loop/thiazide/pyrazinamide trigger gout.',
      D: 'Dangerous Underestimation: Always evaluate pulmonary crackles on amiodarone.'
    },
    masteryRule: 'Amiodarone Monitoring = PFTs/CXR (Fatal Pulmonary Fibrosis — Report Any Dyspnea/Cough!), TSH, LFTs, QT/HR, Eye Exam, Sunscreen + Lowers Warfarin/Digoxin Dose Requirements!'
  },
  {
    id: 'ph-cv-06',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client admitted with acute heart failure exacerbation receives <mark>IV Nesiritide or Sacubitril/Valsartan (Entresto — ARNI)</mark> transition planning. Looking at the MAR, the nurse spots a current active order for <mark>Lisinopril (ACE inhibitor)</mark> taken yesterday at 1800. What critical medication-washout safety barrier prevents fatal angioedema?',
    cues: 'ARNI / ACEi Fatal Interaction | <mark>Sacubitril/Valsartan (Entresto) + ACEi Washout</mark>',
    options: [
      { key: 'A', text: 'Administer both Entresto and Lisinopril together at 0800 cleanly.' },
      { key: 'B', text: '<mark>Require a strict 36-hour washout gap AFTER stopping an ACE inhibitor (Lisinopril) BEFORE initiating Sacubitril/Valsartan (Entresto)</mark> to prevent catastrophic airway <mark>angioedema</mark>.' },
      { key: 'C', text: 'Substitute double lisinopril alongside potassium chloride salt tabs.' },
      { key: 'D', text: 'Wait 5 minutes between the two medications.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Both neprilysin inhibition (<mark>sacubitril</mark>) and ACE inhibition (<mark>lisinopril</mark>) block bradykinin degradation; co-administration or failing a <mark>36-hour washout gap</mark> triggers lethal synergistic laryngeal angioedema!',
    distractorAudit: {
      A: 'Fatal Airway Emergency: Never overlap ACEi + ARNI.',
      B: 'Correct Safety Mandate: Strictly enforce ≥ 36-hour ACEi washout before starting Entresto.',
      C: 'Double Hazard: Hyperkalemia + untreated HF transition.',
      D: 'Washout Too Short: ACE inhibitor bradykinin risk persists 36 hours.'
    },
    masteryRule: 'Sacubitril/Valsartan (Entresto) Law = Strict 36-Hour Washout After Last ACEi Dose (Avoid Lethal Angioedema; Watch Hypotension & Hyperkalemia!).'
  },
  {
    id: 'ph-cv-07',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>anticoagulant vs. antiplatelet laboratory reversal pair</mark> correctly reverses acute life-threatening hemorrhage for an inpatient on <mark>continuous IV Unfractionated Heparin</mark>?',
    cues: 'Anticoagulant Reversal Matching | <mark>Heparin aPTT → Protamine vs Warfarin → Vitamin K</mark>',
    options: [
      { key: 'A', text: 'IV Vitamin K (phytonadione) 10 mg; monitor PT/INR.' },
      { key: 'B', text: '<mark>Stop heparin drip IMMEDIATELY and administer IV Protamine Sulfate slowly</mark>; monitor <mark>aPTT</mark> (goal baseline ~30–40s; therapeutic 60–80s).' },
      { key: 'C', text: 'IV Idarucizumab; monitor anti-Xa.' },
      { key: 'D', text: 'IV Naloxone 0.4 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Protamine sulfate</mark> positively charged peptide binds negatively charged <mark>Unfractionated Heparin</mark> (and partially neutralizes LMWH Enoxaparin!) instantaneously; <mark>Vitamin K</mark> reverses <mark>Warfarin (INR)</mark>, <mark>Idarucizumab</mark> reverses <mark>Dabigatran</mark>, and <mark>Andexanet alfa</mark> reverses <mark>Apixaban/Rivaroxaban</mark>.',
    distractorAudit: {
      A: 'Wrong Drug Reversal: Vitamin K fixes Warfarin (INR), zero effect on Heparin!',
      B: 'Correct Match: Heparin ↔ aPTT ↔ Protamine Sulfate.',
      C: 'Wrong Direct Agent: Idarucizumab specifically reverses Dabigatran (Pradaxa).',
      D: 'Wrong Class: Naloxone reverses opioids only.'
    },
    masteryRule: 'Antidote Match: Heparin (aPTT) → Protamine Sulfate; Warfarin (INR) → Vitamin K (+ PCC/FFP); Dabigatran → Idarucizumab; Apixaban/Rivaroxaban → Andexanet Alfa!'
  },
  {
    id: 'ph-cv-08',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client newly prescribed a <mark>Nitroglycerin transdermal patch (0.4 mg/hr)</mark> for chronic stable angina prophylaxis, which daily application pattern prevents rapid <mark>nitrate tolerance (loss of drug efficacy)</mark>?',
    cues: 'Transdermal Nitrate Tolerance | <mark>Mandatory Nitrate-Free Patch Holiday Window</mark>',
    options: [
      { key: 'A', text: 'Wear a fresh nitroglycerin patch continuously 24 hours/day, 7 days/week forever.' },
      { key: 'B', text: '<mark>Apply patch on clean hairless skin in the morning and REMOVE it at bedtime for a 10–12 hour nitrate-free period overnight</mark>, rotating sites daily (and remove before MRI/defibrillation!).' },
      { key: 'C', text: 'Use transdermal patch anytime sudden emergency chest pain begins at rest.' },
      { key: 'D', text: 'Massage alcohol lotion liberally under patch to force rapid chest dilation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Continuous 24-hour nitrate exposure depletes vascular sulfhydryl nitric-oxide donors completely (<mark>nitrate tolerance</mark>); a daily <mark>8–12 hour patch-off night window</mark> restores sensitivity cleanly (remember transdermal patches act slowly—use SUBLINGUAL nitro for acute chest pain!).',
    distractorAudit: {
      A: 'Tolerance Failure: Continuous 24h wear renders patches useless within days.',
      B: 'Correct Patch Regimen: On 12–14h daytime / Off 10–12h night + rotate site + foil MRI/defib removal + expect early headaches eased by acetaminophen.',
      C: 'Fatal Emergency Delay: Patches take 30–60 min onset—NEVER use for acute angina relief!',
      D: 'Hypotension Surge: Vasodilation skin prep spikes orthostatic syncope.'
    },
    masteryRule: 'Nitroglycerin Patch = Chronic Prevention Only (Sublingual for Acute Pain!) + Remove 10–12 Hr Every Night (Prevent Tolerance) + Remove Before Defibrillator/MRI!'
  },
  {
    id: 'ph-cv-09',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with elevated serum <mark>triglycerides (580 mg/dL)</mark> and LDL starts oral <mark>Niacin (nicotinic acid)</mark> or <mark>Gemfibrozil</mark>, OR starts bile acid sequestrant <mark>Cholestyramine</mark>. Which specific nursing tip improves adherence or prevents drug absorption loss?',
    cues: 'Non-Statin Lipid Agents | <mark>Niacin Flushing • Cholestyramine Med Spacing • Fibrate Gallstones</mark>',
    options: [
      { key: 'A', text: 'Swallow all oral thyroid, warfarin, and digoxin tablets mixed inside Cholestyramine slurry simultaneously.' },
      { key: 'B', text: '<mark>Take Aspirin 325 mg 30 min prior (with MD order) to reduce harmless Niacin prostaglandin flushing/tingling, AND separate other oral meds by ≥ 1–4 hours from Cholestyramine powder</mark> so resin doesn’t bind them out into stool.' },
      { key: 'C', text: 'Mix Cholestyramine dry powder directly onto tongue without liquids.' },
      { key: 'D', text: 'Combine Gemfibrozil aggressively with maximum-dose simvastatin without rhabdomyolysis watch.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cholestyramine resin binds fat/bile acids AND nearly every other oral pill in the gut (<mark>space drugs 1h before or 4h after!</mark> + hydrate to avoid constipation); <mark>Niacin</mark> prostaglandin cutaneous flushing calms dramatically with low-dose aspirin 30 min prior and cold water (never hot drinks!).',
    distractorAudit: {
      A: 'Malabsorption Error: Resin sweeps co-ingested warfarin/thyroid meds out in feces.',
      B: 'Correct Management: Aspirin blunts prostaglandin flush + proper cholestyramine spacing protects drug absorption.',
      C: 'Choking/Esophageal Obstruction: Must stir Cholestyramine powder fully into 4–6 oz juice/water before drinking.',
      D: 'Rhabdomyolysis Hazard: Combining Gemfibrozil + Statins skyrockets myopathy/rhabdomyolysis.'
    },
    masteryRule: 'Cholestyramine = Mix Liquid Always + Space Other Meds ≥ 1h Before / 4h After + Watch Constipation; Niacin = Flushing (Pre-Dose Aspirin/Cool Drink + Watch LFTs/Gout/Glucose!).'
  },
  {
    id: 'ph-cv-10',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following an acute ischemic coronary stent (PCI), a client begins <mark>dual antiplatelet therapy (Aspirin + Clopidogrel [Plavix])</mark> alongside scheduled <mark>Omeprazole (PPI)</mark>. Which important CYP2C19 drug-interaction and bleeding counseling applies to Clopidogrel?',
    cues: 'Clopidogrel (Plavix) Pharmacogenomics & Safety | <mark>CYP2C19 Prodrug + No Abrupt Stop</mark>',
    options: [
      { key: 'A', text: 'Monitor INR strictly aiming for 2.5–3.5 exclusively.' },
      { key: 'B', text: '<mark>Never stop Clopidogrel abruptly after drug-eluting stent placement (fatal in-stent thrombosis!)</mark>, avoid strong <mark>Omeprazole/Esomeprazole</mark> CYP2C19 inhibitors that block Plavix activation (use Pantoprazole if PPI needed), and stop 5–7 days prior ONLY if cleared by cardiologist before elective surgery.' },
      { key: 'C', text: 'Switch freely to ibuprofen daily for chest ache.' },
      { key: 'D', text: 'Clopidogrel works directly without needing liver activation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Clopidogrel</mark> is an inactive prodrug activated solely by hepatic <mark>CYP2C19</mark>; strong CYP2C19-blocking <mark>omeprazole/esomeprazole</mark> renders Plavix ineffective, clotting fresh coronary stents! (Prefer pantoprazole when GI protection is ordered, and NEVER abruptly stop DAPT post-PCI!).',
    distractorAudit: {
      A: 'Lab Mismatch: Antiplatelets do NOT alter PT/INR (watch platelets/bruising/tarry stool clinically!).',
      B: 'Correct Safety Profile: Prevents stent thrombosis and PPI block.',
      C: 'Dual Danger: Ibuprofen triggers GI ulcer hemorrhage and interferes with aspirin platelet COX-1 acetylation!',
      D: 'Kinetics Trap: Clopidogrel is a classic hepatic prodrug.'
    },
    masteryRule: 'Clopidogrel (Plavix) = Prodrug Activated by CYP2C19 (Avoid Omeprazole — Use Pantoprazole!) + NEVER Stop Post-Stent Without Cardiologist (Fatal Stent Clot!) + Watch GI Bleeding.'
  },
  {
    id: 'ph-cv-11',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>Mannitol (osmotic diuretic)</mark> bedside safety step prevents acute IV crystallization emboli AND monitors rebound congestive lung injury during increased ICP treatment?',
    cues: 'Osmotic Diuretic (Mannitol) Safety | <mark>Crystallization Filter + Fluid Overload</mark>',
    options: [
      { key: 'A', text: 'Administer Mannitol straight from cold pharmacy glass vial if shimmering white crystals exist without filtering.' },
      { key: 'B', text: '<mark>Inspect bag/vial carefully for crystals (warm gently to redissolve ONLY if crystal-free), ALWAYS infuse through an in-line 5-micron filter needle/tubing, monitor Foley urine output closely, and watch lung crackles/serum osmolality (hold > 320 mOsm/kg)</mark>.' },
      { key: 'C', text: 'Administer generously to anuric pulmonary edema heart-failure clients.' },
      { key: 'D', text: 'Keep client fluid-restricted off IV monitoring completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Mannitol crystallizes easily at room/cool temperatures; <mark>warm to dissolve crystals first and ALWAYS use an inline micron filter</mark>. Osmotic fluid pulling expands vascular volume sharply BEFORE diuresis—contraindicated in active HF pulmonary edema, anuria, or intracranial bleeding!',
    distractorAudit: {
      A: 'Crystal Embolus Hazard: Unfiltered crystals obstruct pulmonary/renal capillaries.',
      B: 'Correct ICU Bundle: Warm crystal-clear solution + filter tubing + hourly UOP/crackles + hold serum osmolality > 320.',
      C: 'Fatal Drowning: Mannitol draws massive fluid into lungs initially before renal diuresis—deadly in anuric heart failure!',
      D: 'Shock/Dehydration Risk: Massive osmotic diuresis demands strict hourly I&O + electrolytes.'
    },
    masteryRule: 'Mannitol = Check for Crystals (Warm + Always Use Inline Micron Filter!), Watch Initial Pulmonary Edema Overload, Hold in Anuria / High Osmolality > 320!'
  },
  {
    id: 'ph-cv-12',
    domains: ['pharm-cv'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Direct Oral Anticoagulant (DOAC: Apixaban, Rivaroxaban, Dabigatran)</mark> benefit and limitation must be taught clearly to an atrial fibrillation client switching from warfarin?',
    cues: 'DOACs vs Warfarin Comparison | <mark>Zero Routine INR • Fixed Dose • Take Rivaroxaban w/ Dinner</mark>',
    options: [
      { key: 'A', text: 'DOACs require weekly blood INR clinics and strict dark green vegetable elimination.' },
      { key: 'B', text: '<mark>DOACs work rapidly with NO routine INR lab checks and NO Vitamin K diet restrictions, YET missed doses drop clot protection quickly within 12–24h (adherence critical; take Rivaroxaban 15–20 mg WITH food)</mark>.' },
      { key: 'C', text: 'Dabigatran capsules should be opened and emptied smoothly into morning applesauce.' },
      { key: 'D', text: 'Vitamin K oral pills immediately reverse Apixaban bleeding within 1 hour.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'DOACs (<mark>Apixaban/Eliquis, Rivaroxaban/Xarelto, Dabigatran/Pradaxa</mark>) avoid dietary Vitamin K battles and weekly INR draws, BUT short half-lives make missing 1–2 doses risky for AFib stroke; take higher-dose Rivaroxaban WITH food for absorption, NEVER open Dabigatran capsules (spurs 75% overdose surge!), and note renal clearance monitoring.',
    distractorAudit: {
      A: 'Warfarin Trap: Vitamin K diet & INR monitoring apply ONLY to warfarin.',
      B: 'Correct Patient Teaching: Clarifies huge adherence importance, food rule for Xarelto, and zero INR needed.',
      C: 'Fatal Bleed Surge: Opening Dabigatran capsules jumps bioavailability 75%—swallow whole inside original foil/moisture bottle!',
      D: 'Antidote Error: Vitamin K has ZERO reversal effect on DOACs (Idarucizumab = Dabigatran; Andexanet alfa = Apixaban/Rivaroxaban).'
    },
    masteryRule: 'DOACs (Eliquis/Xarelto/Pradaxa): NO Weekly INR, NO Green Diet Bans, NEVER Skip Doses (Short Half-Life!), Swallow Pradaxa Whole, Take Xarelto 15–20 mg WITH Food!'
  },
  {
    id: 'ph-cv-13',
    domains: ['pharm-cv'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When administering <mark>Hydrochlorothiazide (HCTZ — thiazide diuretic)</mark> vs. <mark>Furosemide (loop diuretic)</mark>, which metabolic/electrolyte abnormalities occur across BOTH drug classes requiring lab surveillance? (Select all that apply.)',
    cues: 'Diuretic Shared Adverse Matrix | <mark>Hypokalemia • Hyperuricemia • Hyperglycemia</mark>',
    options: [
      { key: 'A', text: '<mark>Hypokalemia (< 3.5 mEq/L)</mark> and <mark>hyponatremia / hypomagnesemia</mark>.' },
      { key: 'B', text: '<mark>Hyperuricemia</mark> capable of triggering acute painful <mark>gout attacks</mark>.' },
      { key: 'C', text: '<mark>Mild hyperglycemia</mark> raising blood glucose slightly in diabetics.' },
      { key: 'D', text: 'Orthostatic hypotension and dehydration risk (give in morning!).' },
      { key: 'E', text: 'Severe life-threatening hyperkalemia (K+ > 6.0 mEq/L) identical to spironolactone.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember how Loops & Thiazides compare: BOTH waste <mark>K+, Na+, Mg2+, raise Uric Acid (gout), and raise Glucose</mark> (take morning!), EXCEPT on <mark>Calcium</mark>: Loops LOSE calcium (used in hypercalcemia!), while Thiazides RETAIN calcium (good for osteoporosis stones, dangerous in hypercalcemia)!',
    distractorAudit: {
      A: 'Correct Shared Loss: Both drain K+ and Mg2+.',
      B: 'Correct Shared Side Effect: Both compete with uric acid renal excretion.',
      C: 'Correct Shared Side Effect: Hypokalemia blunts insulin release slightly.',
      D: 'Correct Shared Rule: Morning dosing avoids 0200 fall nocturia.',
      E: 'Opposite Potassium Effect: Potassium-wasting drops K+; only K-sparing (spironolactone/triamterene) elevates K+.'
    },
    masteryRule: 'Loops & Thiazides Both Waste K+/Na+/Mg & Raise Glucose/Uric Acid (Morning Dosing!); Calcium Difference = "Loops Lose Ca2+, Thiazides Keep Ca2+!"'
  },
  {
    id: 'ph-cv-14',
    domains: ['pharm-cv'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which monitoring measures and lifestyle rules ensure safe long-term therapy with <mark>Digoxin (Lanoxin)</mark>? (Select all that apply.)',
    cues: 'Digoxin Safety Bundle | <mark>Apical Pulse • K+ • Kidney • Therapeutic Level</mark>',
    options: [
      { key: 'A', text: 'Auscultate <mark>apical heart rate for a full 60 seconds</mark> pre-dose; hold if adult <mark>< 60 bpm</mark> (children < 70, infants < 90–110 bpm).' },
      { key: 'B', text: 'Keep serum <mark>potassium (3.5–5.0 mEq/L)</mark> and <mark>magnesium</mark> normal cleanly; hypokalemia triggers toxicity even at "normal" serum digoxin concentrations!' },
      { key: 'C', text: 'Target optimal <mark>serum digoxin level (0.5–2.0 ng/mL; heart failure goal 0.5–0.9 ng/mL)</mark> and monitor <mark>creatinine clearance</mark> (renally excreted!).' },
      { key: 'D', text: 'Teach client/family to report <mark>early nausea/anorexia, vomiting, confusion, or yellow-green halos</mark> immediately.' },
      { key: 'E', text: 'Take simultaneously with high-bran/psyllium fiber or St. John’s Wort to double absorption.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Digoxin safety anchors on 60-second apical HR hold, normal K+/renal clearance, low narrow serum targets (0.5–0.9 HF; > 2.0 toxic), and immediate reporting of GI/visual toxicity (high bran/psyllium and St. John’s Wort cut digoxin absorption dangerously!).',
    distractorAudit: {
      A: 'Correct Vital Check: Age-specific apical thresholds.',
      B: 'Correct Electrolyte Law: Hypokalemia sensitizes heart cells directly to digoxin arrhythmias.',
      C: 'Correct Therapeutic Window: Prevents kidney accumulation toxicity.',
      D: 'Correct Early Recognition: Anorexia/nausea appear BEFORE halos and fatal AV block.',
      E: 'Absorption Block Trap: Dietary bran/antacids/St. John’s Wort lower digoxin bioavailability!'
    },
    masteryRule: 'Digoxin 5 Pillars: 1) Apical HR 60s (<60 Adult), 2) Keep K+ ≥ 3.5, 3) Watch Renal Creatinine, 4) Level 0.5–2.0 (>2.0 = Digibind), 5) GI/Halos First Toxicity Signs!'
  },
  {
    id: 'ph-cv-15',
    domains: ['pharm-cv'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert nursing precautions apply to intravenous Heparin Sodium nomogram therapy</mark> for acute DVT/PE? (Select all that apply.)',
    cues: 'IV Heparin Protocol | <mark>aPTT Checks • Weight-Based Pump • HIT Platelets</mark>',
    options: [
      { key: 'A', text: 'Require independent <mark>two-RN verification</mark> of weight calculation, bag concentration, and initial/changed infusion pump mL/hr rate.' },
      { key: 'B', text: 'Monitor <mark>aPTT every 6 hours</mark> initially during titration targeting <mark>1.5–2.5× control (~60–80 seconds)</mark> per hospital weight protocol.' },
      { key: 'C', text: 'Track <mark>platelet counts</mark> serially every 2–3 days for abrupt ≥ 50% fall indicating <mark>Heparin-Induced Thrombocytopenia (HIT)</mark>.' },
      { key: 'D', text: 'Administer intramuscular ketorolac or high-dose aspirin simultaneously to ease DVT discomfort.' },
      { key: 'E', text: 'Keep <mark>IV Protamine Sulfate</mark> antidote immediately accessible in emergency unit stock.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Dual-RN high-alert double-checks, q6h aPTT nomogram titration, platelet HIT surveillance, bleeding precautions (NO IM shots/NSAIDs!), and Protamine accessibility keep continuous IV heparin safe.',
    distractorAudit: {
      A: 'Correct Safety Mandate: Stops pump programming errors.',
      B: 'Correct Lab Monitoring: Prevents under-clotting and overdose hemorrhage.',
      C: 'Correct HIT Shield: Detects immune platelet-clotting reaction promptly.',
      D: 'Hemorrhage Trap: IM shots cause massive muscle hematomas; ketorolac/NSAIDs double GI bleeding.',
      E: 'Correct Rescue Prep: Rapid reversal available.'
    },
    masteryRule: 'IV Heparin Safety = 2-RN Pump Check + aPTT q6h (60–80s) + Platelets (HIT Watch!) + NO IM/NSAIDs + Protamine Sulfate Ready!'
  },
  {
    id: 'ph-cv-16',
    domains: ['pharm-cv'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>vasodilators & anti-hypertensives</mark> carry distinct clinical alerts every nursing student MUST recognize on sitting exams? (Select all that apply.)',
    cues: 'Specialty Vasodilator Alerts | <mark>Hydralazine • Nitroprusside • Minoxidil • Losartan</mark>',
    options: [
      { key: 'A', text: '<mark>Hydralazine</mark>: treats pregnancy/severe HTN, triggers reflex tachycardia & rare <mark>drug-induced lupus-like syndrome</mark> (joint aches/malar rash).' },
      { key: 'B', text: '<mark>Sodium Nitroprusside</mark>: requires opaque light-shielded IV bag/tubing and causes lethal <mark>cyanide / thiocyanate toxicity</mark> in prolonged > 48–72h infusions or renal impairment.' },
      { key: 'C', text: '<mark>Losartan / Valsartan (ARBs)</mark>: block angiotensin II receptors cleanly WITHOUT causing ACEi dry bradykinin cough (yet still <mark>raise K+ and remain strictly contraindicated in Pregnancy!</mark>).' },
      { key: 'D', text: '<mark>Hydralazine + Isosorbide Dinitrate</mark>: combined mortality-lowering vasodilator regimen especially beneficial in Black clients with systolic HFrEF.' },
      { key: 'E', text: 'Losartan safely stimulates pregnancy renal development during trimesters 2–3.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember drug quirks cleanly: Hydralazine (safe in pregnancy HTN crisis; watch lupus syndrome & reflex tachycardia); Nitroprusside (shield from light; monitor metabolic acidosis/confusion for cyanide); ARBs ("-sartan" spare cough, keep K+ high & ban in pregnancy!).',
    distractorAudit: {
      A: 'Correct Drug Fact: Lupus-like arthralgias + safe obstetric crisis role.',
      B: 'Correct ICU Fact: Light protection + cyanide/lactate monitoring.',
      C: 'Correct Distinction: Zero cough vs identical teratogenic & hyperkalemia risk as ACEi.',
      D: 'Correct Evidence-Based HF Note: Guideline-directed survival combo.',
      E: 'Fetal Death Trap: ARBs ("-sartan") carry exact same fetal renal black-box ban as ACE inhibitors!'
    },
    masteryRule: 'ARBs ("-sartan") Fix ACEi Cough, YET Still Raise K+ & Kill Fetuses (Pregnancy Ban!); Hydralazine = Reflex Tachycardia + Drug Lupus; Nitroprusside = Protect From Light + Watch Cyanide!'
  },
  {
    id: 'ph-cv-17',
    domains: ['pharm-cv'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which medication adjustments and home checks verify that an older client on <mark>Lisinopril, Carvedilol, and Furosemide</mark> is achieving optimal heart failure stabilization? (Select all that apply.)',
    cues: 'Heart Failure GDMT Evaluation | <mark>Target Clinical Improvements</mark>',
    options: [
      { key: 'A', text: 'Stable dry daily weights within ±1 lb over 2 weeks with resolution of prior pedal edema.' },
      { key: 'B', text: 'Resting heart rate stable between <mark>62–72 bpm</mark> with BP 114/68 mmHg and absence of orthostatic syncope.' },
      { key: 'C', text: 'Normal serum <mark>potassium 4.2 mEq/L and stable baseline serum creatinine</mark>.' },
      { key: 'D', text: 'Sudden new inability to lie on two pillows accompanied by 5-lb gain in 3 days.' },
      { key: 'E', text: 'Clear lung fields bilaterally and improved walking distance to mailbox without dyspnea.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Goal-directed medical therapy improves weight stability, perfusion BP/HR, balanced electrolytes, clear lungs, and functional exercise tolerance.',
    distractorAudit: {
      A: 'Correct Evaluation: Proves stable euvolemia.',
      B: 'Correct Evaluation: Safe beta-blockade rate control without hypotension.',
      C: 'Correct Evaluation: ACEi/diuretic balance preserved.',
      D: 'Acute Decompensation Failure: Orthopnea + 5 lb in 3 days signals worsening HF failure.',
      E: 'Correct Evaluation: Restored functional stamina and cleared alveoli.'
    },
    masteryRule: 'HF Therapy Success = Dry Daily Weight Stable + Clear Lungs + HR 60–75 + Normal K+/Cr + Improved Exercise Tolerance.'
  },

  // ==================== DOMAIN 23: pharm-resp-gi (17 Single + 6 SATA = 23 new; +2 existing = 25 total) ====================
  {
    id: 'ph-rg-01',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client taking scheduled oral <mark>Theophylline (methylxanthine bronchodilator)</mark> for refractory asthma presents with <mark>serum theophylline 26 mcg/mL, HR 146 bpm, severe nausea/vomiting, tremors, and jittery hyper-excitability</mark>. Which concurrent habit or drug triggers lethal <mark>theophylline seizures</mark>?',
    cues: 'Theophylline Narrow Window (10–20 mcg/mL) | <mark>Level 26 + Tachycardia + Vomiting</mark>',
    options: [
      { key: 'A', text: 'Drinking abundant caffeine/cola/chocolate OR adding <mark>Ciprofloxacin / Cimetidine / Erythromycin</mark> while missing smoking cessation adjustment.' },
      { key: 'B', text: 'Drinking plain water 2 liters daily.' },
      { key: 'C', text: 'Using spacer cleanly on inhaled fluticasone.' },
      { key: 'D', text: 'Eating steamed carrots at dinner.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Theophylline has a tight therapeutic range (<mark>10–20 mcg/mL</mark>; > 20 triggers severe nausea/tachyarrhythmias/status epilepticus!). Caffeine stacks synergistically; CYP inhibitors (<mark>ciprofloxacin, cimetidine, macrolides</mark>) spike levels fast; <mark>smoking accelerates clearance</mark> (quitting smoking requires lowering theophylline dose!).',
    distractorAudit: {
      A: 'Correct Toxicity Triggers: Caffeine + Cipro/Cimetidine + sudden smoking cessation skyrocket toxicity > 20!',
      B: 'Harmless Hydration: Doesn’t inhibit hepatic clearance.',
      C: 'Independent Safe Controller: Zero CYP interference.',
      D: 'Safe Diet: No interaction.'
    },
    masteryRule: 'Theophylline (Goal 10–20 mcg/mL) = BAN Caffeine/Cola/Chocolate, Watch Cipro/Cimetidine/Erythromycin Toxicity (>20 = Tachycardia, Vomiting, Seizures!) + Lower Dose If Client Quits Smoking!'
  },
  {
    id: 'ph-rg-02',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized client taking <mark>Montelukast (Singulair — leukotriene receptor antagonist)</mark> daily at bedtime for exercise/chronic asthma exhibits an <mark>FDA Black-Box neuropsychiatric safety warning</mark> requiring immediate discontinuation evaluation?',
    cues: 'Montelukast Neuropsychiatric Alert | <mark>Not For Acute Rescue + Mood Changes</mark>',
    options: [
      { key: 'A', text: 'Smooth breathing uninterrupted during allergy pollen season.' },
      { key: 'B', text: '<mark>New acute agitation, nightmares, worsening depression, hallucinations, or suicidal behavior</mark> (plus never rely on montelukast to abort an acute wheezing attack!).' },
      { key: 'C', text: 'Mild temporary relief of seasonal nasal stuffiness.' },
      { key: 'D', text: 'Swallowing tablet once nightly at bedtime as ordered.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Montelukast works slowly only as chronic evening maintenance (NEVER acute rescue!) and carries an <mark>FDA Boxed Warning</mark> for serious neuropsychiatric events (agitation, vivid dreams, depression, suicidality) in children and adults.',
    distractorAudit: {
      A: 'Desired Maintenance Benefit: Preventive leukotriene block.',
      B: 'Correct Black-Box Alert: Stop immediately and call prescriber if mood/sleep/suicidal ideation emerges.',
      C: 'Expected Allergic Benefit: Helps allergic rhinitis safely.',
      D: 'Correct Timing: Evening dosing matches circadian asthma flare cleanly.'
    },
    masteryRule: 'Montelukast (Singulair) = Chronic Evening Controller ONLY (Not Rescue!) + FDA Boxed Neuropsychiatric Warning (Agitation/Nightmares/Suicide Watch!).'
  },
  {
    id: 'ph-rg-03',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older hospitalized adult taking <mark>high-dose Omeprazole (PPI) continuously for 4 years</mark> is evaluated for chronic adverse effects. Which long-term systemic risks are directly associated with prolonged proton pump inhibitor suppression of gastric acid?',
    cues: 'Chronic PPI Risks | <mark>C. diff • Osteoporosis Hip Fractures • Pneumonia • Low Mg2+/B12</mark>',
    options: [
      { key: 'A', text: 'Severe gastric hyperacidity tearing esophageal strictures.' },
      { key: 'B', text: '<mark>Clostridioides difficile (C. diff) diarrhea, hip/spine osteoporosis fractures (poor calcium uptake), community pneumonia, hypomagnesemia, and Vitamin B12 deficiency</mark>.' },
      { key: 'C', text: 'Rapid dangerous hypercalcemia and hypermagnesemia.' },
      { key: 'D', text: 'Irreversible thyroid storm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acid sterilizes swallowed spores and dissolves calcium/magnesium/B12 release; chronic achlorhydria on PPIs increases <mark>C. diff superinfection, osteoporosis fractures, pneumonia, hypomagnesemia, and low B12</mark>—always step down or evaluate lowest effective duration!',
    distractorAudit: {
      A: 'Rebound Only After Stopping: Stopping chronic PPI abruptly causes brief rebound acid, not while on it.',
      B: 'Correct Long-Term Complications: Classic board triad — C. diff + Fractures/Low Ca + Low Mg/B12 + Pneumonia.',
      C: 'Opposite Electrolytes: Drops calcium and magnesium low.',
      D: 'Unrelated Axis: No thyroid impact.'
    },
    masteryRule: 'Long-Term PPI ("-prazole") Risks = C. diff Infection, Osteoporosis/Hip Fractures, Hypomagnesemia, Low B12, Pneumonia (Take 30–60 Min Before First Meal!).'
  },
  {
    id: 'ph-rg-04',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with an active bleeding duodenal ulcer is prescribed <mark>Sucralfate (Carafate) 1 g QID</mark> alongside <mark>Maalox antacid</mark> and <mark>oral digoxin</mark>. How should the nurse time Sucralfate administration cleanly?',
    cues: 'Mucosal Protectant Timing | <mark>Sucralfate Acid Barrier Coats Ulcer</mark>',
    options: [
      { key: 'A', text: 'Give Sucralfate mixed directly together inside Maalox liquid right after dinner.' },
      { key: 'B', text: '<mark>Administer Sucralfate on an EMPTY stomach (1 hour BEFORE meals and bedtime)</mark>, and <mark>separate antacids/other medications by ≥ 30–60 minutes to 2 hours</mark> (antacids neutralize stomach acid needed for Sucralfate paste formation!).' },
      { key: 'C', text: 'Crush Sucralfate into morning milkshakes.' },
      { key: 'D', text: 'Expect profound severe explosive watery diarrhea as typical side effect.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sucralfate requires gastric <mark>acid</mark> to polymerize into a protective paste band-aid sticking strictly onto exposed ulcer craters! Antacids wipe out that acid and food dilutes/blocks adherence while sucralfate binds other oral pills.',
    distractorAudit: {
      A: 'Dual Failure: Antacids neutralize the stomach acid needed to activate sucralfate AND bind concurrent pills.',
      B: 'Correct Timing: Empty stomach (1h AC + HS), separate antacids/meds cleanly, prevent mild constipation.',
      C: 'Inactivation: Food blocks ulcer coating.',
      D: 'Opposite GI Effect: Aluminum in sucralfate causes mild CONSTIPATION, never watery diarrhea!'
    },
    masteryRule: 'Sucralfate (Carafate) = Needs Acid on EMPTY Stomach (1h Pre-Meal + Bedtime) + Separate Antacids/Other Meds by ≥ 30–120 Min + Watch Constipation!'
  },
  {
    id: 'ph-rg-05',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving <mark>Metoclopramide (Reglan)</mark> for diabetic gastroparesis nausea develops <mark>involuntary grimacing, pill-rolling tremors, neck muscle spasms, and uncontrollable lip-smacking</mark> after 10 weeks of therapy. What is the PRIORITY action?',
    cues: 'Prokinetic Black-Box Toxicity | <mark>Metoclopramide → Tardive Dyskinesia / EPS</mark>',
    options: [
      { key: 'A', text: 'Increase metoclopramide frequency to every 4 hours for nausea distress.' },
      { key: 'B', text: '<mark>HOLD Metoclopramide immediately and notify provider STAT</mark> — client displays <mark>Extrapyramidal Symptoms (EPS) / potentially irreversible Tardive Dyskinesia (TD)</mark> (FDA limit ≤ 12 weeks!).' },
      { key: 'C', text: 'Give oral promethazine immediately to mask facial movements.' },
      { key: 'D', text: 'Reassure client that lip-smacking reflects healing vagus nerve.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because <mark>Metoclopramide crosses the blood-brain barrier and blocks CNS dopamine receptors</mark>, prolonged use (> 12 weeks) causes potentially <mark>permanent Tardive Dyskinesia</mark> (lip smacking, tongue protrusion, grimacing) and acute dystonia/Parkinsonism—stop immediately!',
    distractorAudit: {
      A: 'Fatal Permanence: Continuing dopamine blockade locks in irreversible TD.',
      B: 'Correct Priority: Discontinue Reglan STAT (Note: also contraindicated in GI obstruction/perforation/bleeding because it accelerates gut motility!).',
      C: 'Doubles Toxicity: Phenothiazine promethazine ALSO blocks dopamine receptors, worsening EPS/TD severely!',
      D: 'False Misread: Involuntary facial/tongue movements are classic TD warning.'
    },
    masteryRule: 'Metoclopramide (Reglan) Alerts = Dopamine Blocker → Watch EPS & Irreversible Tardive Dyskinesia (Limit < 12 Wks!) + BAN in Bowel Obstruction/GI Bleed!'
  },
  {
    id: 'ph-rg-06',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Prior to pushing prescribed <mark>IV Ondansetron (Zofran) 4 mg</mark> for chemotherapy nausea, which cardiac monitoring anomaly requires caution and ECG baseline check?',
    cues: 'Serotonin 5-HT3 Antiemetic Alert | <mark>QTc Prolongation → Torsades de Pointes</mark>',
    options: [
      { key: 'A', text: 'Extreme extrapyramidal dystonic neck spasms (most common).' },
      { key: 'B', text: '<mark>Prolonged QT interval risking fatal Torsades de Pointes</mark> — check baseline ECG, correct <mark>hypokalemia/hypomagnesemia</mark>, and avoid stacking with Amiodarone/Haloperidol.' },
      { key: 'C', text: 'Immediate hypertensive crisis if eating aged cheese.' },
      { key: 'D', text: 'Severe diarrhea always requiring loperamide.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Ondansetron</mark> cleanly spares dopamine EPS (making it safer than metoclopramide/prochlorperazine!), YET prolongs ventricular <mark>QTc interval</mark>—especially dangerous alongside electrolyte deficits (↓K+/↓Mg2+) or other QT-prolonging drugs!',
    distractorAudit: {
      A: 'Dopamine Blocker Trap: Reglan/Compazine cause EPS; Ondansetron rarely does.',
      B: 'Correct Safety Check: Correct low K+/Mg2+ and monitor telemetry QT.',
      C: 'MAOI Trap: Tyramine cheese crisis occurs with MAOIs.',
      D: 'Opposite Bowel Trend: Ondansetron commonly causes headache and mild constipation.'
    },
    masteryRule: 'Ondansetron (Zofran) = Watch QT Prolongation / Torsades (Check ECG & Correct ↓K+/↓Mg2+!) + Watch Headache & Constipation (Zero EPS!).'
  },
  {
    id: 'ph-rg-07',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe gout pain or mild reflux</mark> takes magnesium-containing antacids (<mark>Milk of Magnesia / Mylanta</mark>) versus aluminum/calcium antacids (<mark>Amphojel / Tums</mark>). Which client must strictly AVOID magnesium-based antacids and laxatives?',
    cues: 'Antacid Electrolyte & Organ Traps | <mark>Mg Causes Diarrhea (Safe Renal Only); Al/Ca Cause Constipation</mark>',
    options: [
      { key: 'A', text: 'Client with mild constipation and normal kidney function.' },
      { key: 'B', text: '<mark>Client with Chronic Kidney Disease (Stage 4–5 Renal Failure) or unexplained acute abdominal appendicitis/obstruction</mark>.' },
      { key: 'C', text: 'Healthy young runner with brief post-pizza heartburn.' },
      { key: 'D', text: 'Client recovering smoothly from uncomplicated hemorrhoids.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember simple GI antacid rules: <mark>Magnesium ("M" = Must go to bathroom → Diarrhea)</mark> accumulates fatally into <mark>hypermagnesemia respiratory/cardiac arrest in CKD/renal failure</mark>; <mark>Aluminum & Calcium ("A/C" = Always Constipating)</mark> bind phosphate cleanly in dialysis!',
    distractorAudit: {
      A: 'Safe Benefit: Mild magnesium laxation eases normal constipation when kidneys clear freely.',
      B: 'Correct Prohibition: Failing kidneys retain lethal magnesium toxicity.',
      C: 'Low-Risk Occasional Use: Normal renal clearance.',
      D: 'Helpful Softening: Mild Mg helps avoid hemorrhoid straining if kidneys intact.'
    },
    masteryRule: 'Antacids: Magnesium = Diarrhea (BAN in Renal Failure!); Aluminum/Calcium = Constipation (Safe Renal Phosphate Binders!); Sodium Bicarb = Fluid/HF Overload Trap!'
  },
  {
    id: 'ph-rg-08',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client newly starting inhaled <mark>Tiotropium (Spiriva HandiHaler)</mark> daily for stable COPD maintenance, what critical physical instruction prevents severe poisoning or airway bronchospasm?',
    cues: 'Dry-Powder Anticholinergic Inhaler | <mark>NEVER Swallow Spiriva Capsules!</mark>',
    options: [
      { key: 'A', text: 'Swallow the green tiotropium capsule whole every morning with breakfast water.' },
      { key: 'B', text: '<mark>NEVER swallow capsules orally — pierce capsule strictly inside HandiHaler chamber to INHALE dry powder daily for maintenance (NOT acute rescue!), rinse mouth cleanly afterward, and keep powder out of eyes</mark>.' },
      { key: 'C', text: 'Load two capsules daily anytime acute shortness of breath hits rapidly.' },
      { key: 'D', text: 'Store open loose blister capsules floating inside damp bathroom humidity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because Tiotropium capsules resemble oral pills, clients mistakenly swallow them orally (<mark>zero bronchodilation absorption!</mark>); inhale powder via HandiHaler strictly for chronic maintenance (takes weeks peak—NOT acute rescue!), close eyes/avoid spraying toward pupils (<mark>narrow-angle glaucoma exacerbation!</mark>), and check peanut/milk-protein allergy cautions depending on lactose excipient.',
    distractorAudit: {
      A: 'Major Patient Error: Swallowing capsule orally does zero respiratory good.',
      B: 'Correct Maintenance Counseling: HandiHaler inhalation only, chronic controller only, keep away from eyes.',
      C: 'Slow Onset Trap: Tiotropium isn’t an instant acute rescue inhaler like albuterol.',
      D: 'Moisture Clumping: Pop individual blister cell ONLY right before inhaling.'
    },
    masteryRule: 'Tiotropium (Spiriva) = COPD Chronic Maintenance LAMA → NEVER Swallow Capsule (Pierce & Inhale HandiHaler!), Keep Mist Out of Eyes (Glaucoma!), Dry Mouth Common!'
  },
  {
    id: 'ph-rg-09',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Teaching an anxious pregnant client with <mark>severe GERD</mark> or an older adult with <mark>NSAID-induced gastric ulcer protection</mark>, which <mark>prostaglandin E1 analog (Misoprostol / Cytotec)</mark> carries an absolute <mark>Category X Pregnancy Black-Box Warning</mark>?',
    cues: 'Gastroprotective Pregnancy Teratogen | <mark>Misoprostol (Cytotec) Uterine Contraction Hazard</mark>',
    options: [
      { key: 'A', text: 'Calcium carbonate chewable antacids' },
      { key: 'B', text: '<mark>Misoprostol (Cytotec)</mark> — induces intense uterine cervical ripening/contractions causing miscarriage, abortion, or uterine rupture!' },
      { key: 'C', text: 'Oral famotidine 20 mg' },
      { key: 'D', text: 'Plain sucralfate suspension' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Note the dual board personality of <mark>Misoprostol</mark>: in GI, it protects NSAID ulcers cleanly yet triggers <mark>pregnancy miscarriage/abortion (strict pregnancy ban — negative test < 2 wks prior + dual contraception!)</mark>; in OB labor/delivery, it’s used intentionally for cervical ripening/postpartum hemorrhage!',
    distractorAudit: {
      A: 'Safe Pregnancy Heartburn Relief: Used commonly in gestation.',
      B: 'Correct Black-Box Warning: Stimulates powerful uterine contractions.',
      C: 'Generally Acceptable: H2 blockers remain far safer than Cytotec.',
      D: 'Minimal Systemic Absorption: Non-uterotonic.'
    },
    masteryRule: 'Misoprostol (Cytotec) Dual Role = GI NSAID-Ulcer Protector (CONTRAINDICATED in Pregnancy — Abortifacient!) / OB Labor Induction & PPH Uterotonic!'
  },
  {
    id: 'ph-rg-10',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older ICU client prescribed <mark>Cimetidine (Tagamet — first-generation H2 receptor antagonist)</mark> alongside <mark>Warfarin and Theophylline</mark> develops acute confusion and INR 4.8. Which safer H2 blocker avoids severe CYP450 inhibition and geriatric confusion?',
    cues: 'H2 Blocker Selection | <mark>Cimetidine CYP450 + CNS Confusion vs Famotidine</mark>',
    options: [
      { key: 'A', text: 'Double oral cimetidine dose immediately.' },
      { key: 'B', text: '<mark>Switch from Cimetidine to Famotidine (Pepcid)</mark>, which controls nocturnal stomach acid cleanly with minimal hepatic CYP450 interaction and lower geriatric confusion.' },
      { key: 'C', text: 'Start magnesium hydroxide at full dose in stage 5 CKD.' },
      { key: 'D', text: 'Give oral aspirin 650 mg for ulcer sleep aid.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Cimetidine</mark> strongly inhibits hepatic CYP450 (spiking warfarin, phenytoin, theophylline levels), crosses blood-brain barrier triggering <mark>elderly confusion</mark>, and blocks androgen receptors (gynecomastia/impotence); <mark>Famotidine</mark> avoids these traps safely!',
    distractorAudit: {
      A: 'Worsens Delirium/Bleed: Raises warfarin INR even higher.',
      B: 'Correct Clinical Switch: Famotidine spares CYP450 safely.',
      C: 'Renal Hypermagnesemia: Fatal in ESRD.',
      D: 'Ulcer Hemorrhage: Aspirin worsens bleeding.'
    },
    masteryRule: 'H2 Blockers ("-tidine"): Avoid Cimetidine (Strong CYP450 Inhibitor + Elderly Confusion + Gynecomastia!) → Prefer Famotidine!'
  },
  {
    id: 'ph-rg-11',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>acetylcysteine (Mucomyst) therapy</mark> ordered either via nebulizer for thick cystic fibrosis secretions OR orally/IV for <mark>acute Acetaminophen (Tylenol) overdose</mark> reports sudden bronchospasm wheezing during nebulization or smells an intense "rotten-egg" sulfur odor. What nursing action applies?',
    cues: 'Acetylcysteine Dual Role | <mark>Antidote (APAP) vs Mucolytic Bronchospasm Watch</mark>',
    options: [
      { key: 'A', text: 'Tell client rotten-egg smell indicates lethal bacterial mold contamination and dump vial.' },
      { key: 'B', text: '<mark>Explain that rotten-egg sulfur smell is normal; for inhaled nebulized use, administer bronchodilator beforehand and keep suction ready (liquefied secretions surge!); for IV/PO APAP overdose, administer promptly within 8h while watching anaphylactoid/wheeze cues</mark>.' },
      { key: 'C', text: 'Give acetylcysteine without checking breath sounds even in brittle asthma.' },
      { key: 'D', text: 'Never dilute oral acetylcysteine before swallowing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sulfhydryl groups create the harmless rotten-egg smell (<mark>chill and mix oral antidote into cola/juice with covered straw</mark> to stop emesis!). Nebulization rapidly thins massive mucus requiring suction/pre-bronchodilator and triggers asthmatic bronchospasm in reactive airways!',
    distractorAudit: {
      A: 'Normal Sulfur Odor Trap: Perfectly normal chemical property.',
      B: 'Correct Care: Handles APAP rescue palatability cleanly AND prevents inhaled mucus drowning/bronchospasm.',
      C: 'Bronchospasm Risk: Reactive airways can wheeze sharply on inhaled acetylcysteine.',
      D: 'Emesis Trap: Undiluted oral odor induces immediate vomiting (loosing Tylenol rescue!).'
    },
    masteryRule: 'Acetylcysteine (Mucomyst) = Acetaminophen Overdose Antidote + Mucolytic (Normal Rotten-Egg Odor → Chill Oral in Juice + Straw; Inhaled → Have Suction & Bronchodilator Ready!).'
  },
  {
    id: 'ph-rg-12',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a traveler starting <mark>Loperamide (Imodium)</mark> vs. <mark>Diphenoxylate/Atropine (Lomotil)</mark> for acute non-infectious diarrhea, when MUST anti-motility antidiarrheals be STRICTLY STOPPED and avoided?',
    cues: 'Antidiarrheal Contraindication | <mark>High Fever • Bloody Stool • C. diff Infection</mark>',
    options: [
      { key: 'A', text: 'Mild benign watery traveler’s loose stool without fever.' },
      { key: 'B', text: '<mark>Presence of high fever, bloody/mucoid stools, or suspected bacterial/C. difficile infection</mark> (trapping enterotoxins inside colon risks fatal <mark>Toxic Megacolon</mark>!).' },
      { key: 'C', text: 'Post-ileostomy high liquid stool slowing under GI directive.' },
      { key: 'D', text: 'Chronic non-infectious chemotherapy loose output.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Stopping peristalsis during invasive bacterial enteritis (<mark>C. diff, Salmonella, Shigella, E. coli O157:H7</mark>) traps bacteria and cytotoxins directly against the bowel wall, precipitating septicemia and <mark>Toxic Megacolon perforation</mark>! Note also Lomotil adds trace <mark>Atropine</mark> solely to deter opioid abuse!',
    distractorAudit: {
      A: 'Safe Non-Invasive: Afebrile non-bloody loose stools tolerate short loperamide cleanly.',
      B: 'Correct Contraindication: Fever or blood/pus or C. diff = STOP Loperamide/Lomotil immediately!',
      C: 'Approved High-Output Control: Clinically ordered for ileostomy transit control.',
      D: 'Common Approved Support: Helpful when infection is excluded.'
    },
    masteryRule: 'Antidiarrheals (Loperamide / Lomotil) = NEVER Give With Fever, Bloody Stool, or C. difficile (Risk Toxic Megacolon & Sepsis!) + Hydration First Priority!'
  },
  {
    id: 'ph-rg-13',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which chronic <mark>inhaler/nebulizer rescue distinction</mark> ensures a client with moderate persistent asthma selects the ONLY safe medication for an <mark>acute sudden chest-tightening wheezing episode</mark>?',
    cues: 'Asthma Rescue vs Controller Separation | <mark>SABA Immediate Action vs ICS/LABA Delay</mark>',
    options: [
      { key: 'A', text: 'Salmeterol (long-acting beta-agonist) dry powder disc.' },
      { key: 'B', text: '<mark>Albuterol HFA (short-acting beta-2 agonist / SABA)</mark> — acts within 5 minutes (watch mild transient jitteriness/tremor/tachycardia and hypokalemia!).' },
      { key: 'C', text: 'Fluticasone propionate steroid inhaler alone.' },
      { key: 'D', text: 'Oral Cromolyn or Montelukast evening chewable.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ONLY <mark>SABA (Albuterol / Levalbuterol)</mark> opens acute bronchospasm within minutes (rescue!). Fluticasone (ICS), Salmeterol (LABA), and Montelukast (LTRA) prevent inflammation slowly over hours/weeks and <mark>kill if relied on during acute asphyxiation</mark>!',
    distractorAudit: {
      A: 'Fatal Delay Trap: LABAs take too long and increase severe exacerbation death if taken without ICS.',
      B: 'Correct Rescue Choice: Fast beta-2 dilation within minutes.',
      C: 'Anti-Inflammatory Delay: Takes 1–2 weeks full benefit.',
      D: 'Prophylaxis Only: Mast cell stabilizers and LTRAs never reverse acute spasm.'
    },
    masteryRule: 'Acute Asthma Attack = ONLY Albuterol (SABA) Rescue; NEVER ICS, Salmeterol-Alone (LABA), Cromolyn, or Montelukast! (Shake Albuterol MDI, Wait 1 Min Between Puffs!).'
  },
  {
    id: 'ph-rg-14',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe seasonal allergic rhinitis</mark> takes over-the-counter <mark>Oxymetazoline (Afrin) nasal decongestant spray</mark> continuously every 4 hours for 14 days straight. Why is nasal congestion now far worse than before starting?',
    cues: 'Topical Nasal Decongestant Trap | <mark>Rebound Congestion (Rhinitis Medicamentosa)</mark>',
    options: [
      { key: 'A', text: 'Dose needs doubling to 4 sprays per nostril hourly.' },
      { key: 'B', text: '<mark>Rebound congestion (rhinitis medicamentosa)</mark> from exceeding the strict <mark>3–5 day maximum duration</mark> — discontinue Afrin safely (switch to saline rinse/intranasal steroid like fluticasone) and avoid in hypertension!' },
      { key: 'C', text: 'Sudden bacterial ethmoid sinus abscess.' },
      { key: 'D', text: 'Cholinergic dry nose atrophy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Topical alpha-1 nasal sprays (<mark>oxymetazoline/phenylephrine</mark>) trigger severe local receptor desensitization and rebound vasodilatory swelling (<mark>rhinitis medicamentosa</mark>) if used past <mark>3–5 consecutive days</mark>; oral <mark>pseudoephedrine</mark> also spikes blood pressure/glucose in HTN/BPH/glaucoma!',
    distractorAudit: {
      A: 'Worsens Rebound Severely: Increasing doses worsens ischemic nasal mucosa swelling.',
      B: 'Correct Recognition & Care: Stop after max 3–5 days; intranasal steroids take 1–2 wks safely without rebound.',
      C: 'No Fever/Pus: Chronology matches 14-day spray dependence.',
      D: 'Opposite Congestion: Blood vessels engorge swollen.'
    },
    masteryRule: 'Nasal Spray Decongestants (Afrin/Oxymetazoline) = Max 3–5 Days Only (Rebound Congestion!); Oral Pseudoephedrine = Raises BP & HR (Avoid in HTN/CAD/Glaucoma!).'
  },
  {
    id: 'ph-rg-15',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>non-opioid cough suppressant (Dextromethorphan)</mark> vs. <mark>expectorant (Guaifenesin)</mark> safety check catches a hidden emergency interaction in depressed or elderly clients?',
    cues: 'Cough & Expectorant Safety | <mark>Dextromethorphan + SSRI/MAOI Serotonin Risk; Guaifenesin + Hydration</mark>',
    options: [
      { key: 'A', text: 'Advise mixing high-dose Dextromethorphan freely with Phenelzine (MAOI) or SSRIs.' },
      { key: 'B', text: '<mark>Screen against combining Dextromethorphan with MAOIs/SSRIs (triggers lethal Serotonin Syndrome!)</mark>, avoid suppressing productive wet pneumonia coughs, and push <mark>full glass water hydration with Guaifenesin</mark> to thin mucus.' },
      { key: 'C', text: 'Withhold oral water whenever taking Guaifenesin expectorant.' },
      { key: 'D', text: 'Substitute adult Codeine cough syrup safely for a 3-year-old child.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Dextromethorphan</mark> shares strong serotonergic activity triggering <mark>Serotonin Syndrome</mark> with SSRIs/MAOIs (and suppresses helpful productive coughing); <mark>Guaifenesin</mark> thins secretions ONLY when paired with generous <mark>fluid intake</mark>!',
    distractorAudit: {
      A: 'Serotonin Toxicity Hazard: MAOI + dextromethorphan precipitates fever, clonus, and rigidity!',
      B: 'Correct Safety Profile: Checks SSRI/MAOI interaction + pairs expectorant with hydration.',
      C: 'Defeats Mechanism: Without water, guaifenesin fails to hydrate sputum plugs.',
      D: 'FDA Pediatric Contraindication: Codeine is BANNED in children < 12–18 yrs (fatal ultra-rapid CYP2D6 morphine respiratory arrest!).'
    },
    masteryRule: 'Dextromethorphan = Dry Hacking Cough Only + NO MAOIs/SSRIs (Serotonin Risk!); Guaifenesin = Push Water!; Codeine = BANNED in Kids!'
  },
  {
    id: 'ph-rg-16',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult taking chronic oral <mark>Sulfasalazine or Mesalamine (5-ASA)</mark> for Ulcerative Colitis maintenance reports orange-yellow urine and asks about required safety checks. Which guidance is essential?',
    cues: 'IBD 5-ASA Maintenance | <mark>Sulfa Allergy • Harmless Orange Urine • Hydrate/CBC</mark>',
    options: [
      { key: 'A', text: 'Stop immediately for yellow-orange urine because acute liver failure began.' },
      { key: 'B', text: '<mark>Reassure harmless yellow-orange urine discoloration, verify zero Sulfa/Salicylate allergy before starting, push hydration 2 L/day (prevents sulfa crystalluria stones), and track CBC/renal labs + sun protection</mark>.' },
      { key: 'C', text: 'Double oral dose when bloody diarrhea worsens without calling GI.' },
      { key: 'D', text: 'Give confidently to a client with severe anaphylactic sulfa and aspirin allergies.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sulfasalazine links a <mark>sulfonamide + salicylate</mark>—strictly contraindicated in <mark>sulfa OR aspirin allergies</mark>, stains urine/skin harmless yellow-orange, requires heavy hydration preventing kidney crystals, and drops WBC/platelets occasionally.',
    distractorAudit: {
      A: 'False Alarm: Benign yellow-orange pigment occurs normally.',
      B: 'Correct Bundle: Checks sulfa/ASA allergy, hydration crystal guard, CBC/renal safety.',
      C: 'Flare Trap: Toxic megacolon/flare requires provider escalation.',
      D: 'Fatal Cross-Reaction: Contains BOTH sulfonamide and 5-ASA salicylate!'
    },
    masteryRule: 'Sulfasalazine (UC/Crohn’s) = Screen BOTH Sulfa & Aspirin Allergies + Normal Harmless Orange Urine + Hydrate (Crystal Prevention) + Watch CBC & Folic Acid!'
  },
  {
    id: 'ph-rg-17',
    domains: ['pharm-resp-gi'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving palliative care on high-dose scheduled opioids takes <mark>Docusate sodium (stool softener)</mark> plus <mark>Senna (stimulant)</mark>, OR receives <mark>Methylnaltrexone (Relistor)</mark> for refractory opioid constipation. What nursing rule distinguishes prevention vs. rescue?',
    cues: 'Opioid-Induced Constipation (OIC) | <mark>Tolerance Never Develops to Constipation!</mark>',
    options: [
      { key: 'A', text: 'Expect opioid constipation to vanish automatically after 1 week without prophylactic bowel regimens.' },
      { key: 'B', text: '<mark>Clients NEVER develop tolerance to opioid constipation — start prophylactic Stimulant + Softener (Senna + Docusate or PEG) immediately with scheduled opioids</mark>, and use peripheral mu-antagonist <mark>Methylnaltrexone SubQ</mark> (does NOT cross BBB, spares analgesia!) when unresponsive—verifying zero bowel obstruction first!' },
      { key: 'C', text: 'Use bulk fiber psyllium alone with zero water intake for severe opioid ileus.' },
      { key: 'D', text: 'Give oral Naloxone IV to induce immediate bowel evacuation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pain sedation/nausea tolerances develop smoothly, but gut mu-receptors NEVER adapt (<mark>"The hand that writes the opioid order writes the stimulant bowel order!"</mark>). Plain softeners alone fail without <mark>Senna peristaltic stimulation</mark>, while SubQ <mark>methylnaltrexone</mark> unblocks gut opioids cleanly without reversing brain pain relief!',
    distractorAudit: {
      A: 'Myth Trap: Opioid constipation lasts permanently until drug stops.',
      B: 'Correct Bundle: Prophylactic stimulant+softener on day 1; peripheral Relistor (verify non-obstructed!) spares analgesia.',
      C: 'Impaction Hazard: Dry bulk fiber in an opioid-paralyzed gut builds concrete fecal impaction!',
      D: 'Pain/Withdrawal Crisis: Systemic IV naloxone cancels analgesia and throws client into violent opioid withdrawal.'
    },
    masteryRule: 'Opioid Constipation Never Develops Tolerance → Prescribe Stimulant (Senna) + Softener (NOT Dry Fiber!) From Day 1; Refractory = Methylnaltrexone (Check No Obstruction!).'
  },
  {
    id: 'ph-rg-18',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Teaching an adolescent newly prescribed a <mark>metered-dose inhaler (MDI) with valved holding chamber (Spacer)</mark>, which technique steps ensure maximum deep bronchial deposition? (Select all that apply.)',
    cues: 'MDI + Spacer Psychomotor Mastery | <mark>Shake • Exhale • Slow Deep Inhale • 10s Hold</mark>',
    options: [
      { key: 'A', text: '<mark>Shake the MDI canister vigorously for 5 seconds</mark>, insert cleanly into spacer, and exhale completely away from mouthpiece.' },
      { key: 'B', text: 'Press ONE puff into the spacer and immediately <mark>inhale SLOWLY and DEEPLY over 3–5 seconds</mark> (if spacer whistles, breathing too fast!).' },
      { key: 'C', text: '<mark>Hold breath for a full 10 seconds</mark> before exhaling slowly.' },
      { key: 'D', text: 'Wait <mark>1 full minute</mark> between two prescribed puffs of the same albuterol bronchodilator.' },
      { key: 'E', text: 'Wash plastic spacer weekly using hot dishwashing bleach and towel-scrub interior vigorously.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Shaking suspends propellant cleanly; slow 3–5 sec inhalation + 10-sec breath-hold deposits micro-mist deep past upper throat (1 minute wait allows Puff #1 to open airways for Puff #2!); wash plastic spacers gently in mild soapy warm water and <mark>AIR DRY</mark> (towel rubbing adds static charge sticking medication onto plastic walls!).',
    distractorAudit: {
      A: 'Correct Step: Prepares uniform medication suspension.',
      B: 'Correct Step: Slow inhalation prevents impact against back of throat (whistle = slow down!).',
      C: 'Correct Step: Gravitational settling into small alveoli.',
      D: 'Correct Step: 1-minute spacing lets first bronchodilator puff clear deeper airway passages.',
      E: 'Static Electricity Error: Wash gently in soapy water + air dry completely—NEVER wipe dry inside with cloth!'
    },
    masteryRule: 'MDI Technique: Shake → Exhale → Trigger 1 Puff → Inhale SLOW (No Whistle!) → Hold 10 Sec → Wait 1 Min Before Puff #2; Air Dry Plastic Spacer (No Towel Friction!).'
  },
  {
    id: 'ph-rg-19',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>inhaled corticosteroid (Budesonide, Fluticasone, Beclomethasone)</mark> teaching facts prevent local fungal infection and medication confusion? (Select all that apply.)',
    cues: 'Inhaled Corticosteroid Rules | <mark>Chronic Controller • Thrush Prevention</mark>',
    options: [
      { key: 'A', text: 'Rinse mouth thoroughly with water and <mark>SPIT OUT (never swallow)</mark> immediately after every inhaled corticosteroid dose to prevent <mark>oral candidiasis (thrush)</mark> and hoarse dysphonia.' },
      { key: 'B', text: 'Use a <mark>spacer chamber</mark> cleanly to minimize heavy throat steroid deposition.' },
      { key: 'C', text: 'Always take consistently every day even when feeling completely symptom-free (anti-inflammatory effect builds over 1–2 weeks!).' },
      { key: 'D', text: 'Administer AFTER short-acting Albuterol inhaler (wait 5 min) if both are prescribed at the same time.' },
      { key: 'E', text: 'Substitute Budesonide puffs safely instead of Albuterol whenever severe acute exercise wheezing strikes.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Inhaled steroids block late airway inflammation reliably with daily preventive adherence, minimal systemic Cushing risk when rinsed/spit + spacered, and NEVER treat immediate bronchospasm emergencies.',
    distractorAudit: {
      A: 'Correct Thrush Shield: Clears local steroid residue from tongue/pharynx.',
      B: 'Correct Reduction: Cuts oral candidiasis markedly.',
      C: 'Correct Consistency: Daily adherence keeps eosinophilic inflammation down.',
      D: 'Correct Order: SABA opens passages before ICS arrives.',
      E: 'Acute Death Hazard: ICS does zero rapid muscle bronchodilation!'
    },
    masteryRule: 'Inhaled Steroids ("-sone" / "-nide") = Chronic Daily Prevention (Not Acute Rescue!) + After Albuterol + Rinse & Spit (White Cottage-Cheese Tongue = Thrush → Nystatin Swish/Swallow!).'
  },
  {
    id: 'ph-rg-20',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients require cautious surveillance or avoidance of <mark>Diphenhydramine / Promethazine / Scopolamine</mark> antiemetics/antihistamines? (Select all that apply.)',
    cues: 'Anticholinergic GI/Allergy Contraindications | <mark>Glaucoma • BPH • Elderly • Kids</mark>',
    options: [
      { key: 'A', text: '81-year-old with benign prostatic hyperplasia (BPH) and mild cognitive decline (<mark>high delirium & retention risk</mark>).' },
      { key: 'B', text: 'Client with known <mark>narrow-angle glaucoma</mark> (precipitates blindness IOP surge).' },
      { key: 'C', text: 'IV <mark>Promethazine</mark> given aggressively via fragile small dorsal hand vein (causes <mark>horrific tissue necrosis/gangrene extravasation</mark>!).' },
      { key: 'D', text: 'Commercial long-haul night truck driver operating heavy highway freight immediately afterward.' },
      { key: 'E', text: 'Client with severe acute anaphylaxis throat hives taking Diphenhydramine AFTER IM Epinephrine already stabilized airway.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Elderly Beers delirium, closed-angle glaucoma, severe IV extravasation vesicant gangrene (promethazine should be diluted deep IM or via central/large running IV, NEVER small hand veins!), and driving drowsiness apply; Diphenhydramine IS appropriate adjuvant after Epinephrine in anaphylaxis.',
    distractorAudit: {
      A: 'Correct Beers Alert: Delirium + retention in older BPH males.',
      B: 'Correct Contraindication: Pupil dilation seals trabecular outflow.',
      C: 'Correct Black-Box Alert: Extravasated IV promethazine causes gangrene requiring amputations—prefer dilute large vein or ondansetron!',
      D: 'Correct Sedation Warning: Heavy drowsiness impairs driving safely.',
      E: 'Safe Adjuvant Role: Helpful second-line itch/hive relief strictly AFTER Epinephrine rescues airway/BP.'
    },
    masteryRule: 'Promethazine (Phenergan) = Massive Vesicant Risk in Small IVs (Dilute Deep Large Vein or Switch to Ondansetron!) + Anticholinergic Elderly/Glaucoma Ban!'
  },
  {
    id: 'ph-rg-21',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>clinical laxative pairings</mark> match mechanism cleanly to safe acute or post-op hospital use? (Select all that apply.)',
    cues: 'Laxative Classes Matrix | <mark>Osmotic • Emollient • Stimulant • Bulk</mark>',
    options: [
      { key: 'A', text: '<mark>Docusate sodium (Colace)</mark>: stool softener surfactant letting water penetrate hard stool gently (prevents straining post-MI / post-op!).' },
      { key: 'B', text: '<mark>Polyethylene Glycol (MiraLAX)</mark>: gentle osmotic water binder drawing fluid softly into colon without systemic electrolyte loss.' },
      { key: 'C', text: '<mark>Senna / Bisacodyl</mark>: stimulates colonic peristalsis directly (needed alongside opioids; warn <mark>Senna harmless brownish/amber-pink urine</mark>!).' },
      { key: 'D', text: '<mark>Bisacodyl enteric-coated tablet</mark> crushed directly inside warm milk + antacid cocktail for rapid relief.' },
      { key: 'E', text: '<mark>Magnesium Citrate</mark>: rapid hyperosmolar prep evacuation (strictly contraindicated in renal failure or bowel obstruction!).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Preventing Valsalva post-MI/eye/neuro uses docusate; chronic safe osmotic softening uses PEG; opioid guts need senna stimulus (warning harmless urine color!); NEVER crush enteric bisacodyl OR mix with milk/antacids (dissolves coating inside stomach causing violent gastric cramping/vomiting!).',
    distractorAudit: {
      A: 'Correct Emollient: Reduces cardiac Valsalva vagal strain.',
      B: 'Correct Gentle Osmotic: Gold standard safe daily laxative.',
      C: 'Correct Stimulant: Counteracts opioid peristalsis block.',
      D: 'Enteric Violation: Milk/antacids strip bisacodyl enteric coat prematurely inside stomach causing agonizing gastric cramps!',
      E: 'Correct Osmotic Caution: Fast bowel cleanout banned in CKD/obstruction.'
    },
    masteryRule: 'Bisacodyl Tablets = NEVER Crush & Wait ≥ 1 Hr From Milk/Antacids (Severe Stomach Cramp!); Senna = Expected Harmless Pink/Amber Urine; Docusate = Post-MI Straining Prevention!'
  },
  {
    id: 'ph-rg-22',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an adult receiving <mark>Pancreatic Lipase / Pancrelipase</mark> for chronic pancreatitis and <mark>Ondansetron + Aprepitant</mark> for severe chemotherapy emesis, which nursing facts verify therapeutic clinical judgment? (Select all that apply.)',
    cues: 'Specialty GI/Chemo Regimens | <mark>Anticipatory Nausea • Enzyme Meals • Steatorrhea</mark>',
    options: [
      { key: 'A', text: 'Pre-medicate <mark>chemotherapy antiemetics (Ondansetron + Dexamethasone + Aprepitant) 30–60 MINUTES BEFORE infusing highly emetogenic chemo</mark> (far easier to prevent nausea than break active vomiting!).' },
      { key: 'B', text: 'Assess success of Pancrelipase by verifying reduction in greasy foul floating stools (<mark>steatorrhea</mark>) and healthy weight stabilization.' },
      { key: 'C', text: 'Avoid mixing open Pancrelipase micro-beads into hot scalding soup (heat destroys digestive enzymes cleanly!).' },
      { key: 'D', text: 'Hold antiemetics before chemotherapy completely so true nausea onset determines whether any drug is needed.' },
      { key: 'E', text: 'Assess for high <mark>Lorazepam</mark> benefit in anticipatory pre-chemo nausea triggered simply by walking into infusion clinic.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Preventive antiemetic stacking 30–60 min BEFORE cisplatin/chemo blocks serotonin/NK1 triggers cleanly, while benzodiazepines (lorazepam) break conditioned anticipatory nausea; pancrelipase loses enzyme activity under heat/alkaline foods and clears fatty stools.',
    distractorAudit: {
      A: 'Correct Oncology Practice: Prophylactic dosing pre-chemo prevents refractory vomiting.',
      B: 'Correct Evaluation: Stools become normal formed non-greasy.',
      C: 'Correct Heat Protection: Sprinkle cold/room-temp acidic applesauce only if opened.',
      D: 'Obsolete Harm: Waiting until post-chemo emesis begins yields uncontrollable vomiting.',
      E: 'Correct Strategy: Anticipatory conditioned clinic anxiety responds cleanly to pre-infusion lorazepam.'
    },
    masteryRule: 'Chemo Antiemetics = Always Give Prophylactically 30–60m BEFORE Infusion (Lorazepam for Anticipatory!); Pancrelipase = Take WITH Every Meal/Snack (No Heat/Chewing)!'
  },
  {
    id: 'ph-rg-23',
    domains: ['pharm-resp-gi'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which monitoring measures confirm safe outpatient asthma control on <mark>Omalizumab (Xolair — anti-IgE biologic)</mark> or <mark>Salmeterol/Fluticasone (Advair)</mark> combination inhalers? (Select all that apply.)',
    cues: 'Biologic & Combo Controller Safety | <mark>Post-Injection Anaphylaxis • SABA Drop</mark>',
    options: [
      { key: 'A', text: 'Monitor client directly in clinic for <mark>delayed/acute anaphylaxis (stridor, hives, hypotension) for ≥ 2 hours after early Omalizumab SubQ injections</mark> with Epi ready.' },
      { key: 'B', text: 'Advair combination (<mark>ICS + LABA</mark>) stays strictly for daily scheduled twice-daily control—NEVER use Advair as rescue puffs during acute asthma attacks!' },
      { key: 'C', text: 'Decreased need for Albuterol rescue puffs (< 2 days/week) and zero nighttime awakening coughs confirm successful controller response.' },
      { key: 'D', text: 'Rinse mouth and spit after Advair inhalation consistently.' },
      { key: 'E', text: 'Self-inject Omalizumab rapidly at home during the very first initial loading dose.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Anti-IgE biologics (<mark>Omalizumab</mark>) carry black-box warnings for delayed severe anaphylaxis requiring supervised clinic post-shot observation; Rule of Twos (< 2 rescue puffs/wk daytime, < 2 nights/mo waking) evaluates long-term asthma control; never use LABA/ICS combos for acute attacks.',
    distractorAudit: {
      A: 'Correct Black-Box Protocol: Clinic supervision with epinephrine prevents fatal biologic shock.',
      B: 'Correct Separation: Advair/Symbicort maintenance vs SABA rescue (unless prescriber writes specific SMART budesonide-formoterol plan!).',
      C: 'Correct Asthma Goal: Fewer SABA puffs & uninterrupted sleep show control.',
      D: 'Correct Habit: Prevents fluticasone oral thrush.',
      E: 'Safety Violation: Initial biologic doses MUST be monitored clinically in-office.'
    },
    masteryRule: 'Rule of Twos Good Asthma Control = Rescue Inhaler ≤ 2 Days/Wk, Night Awakening ≤ 2 Nights/Mo; Advair = Daily Control Only + Rinse/Spit; Xolair = Clinic Anaphylaxis Watch!'
  }
];
