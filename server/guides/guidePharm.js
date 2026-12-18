// Pharmacology Complete 8-Unit Strategic Blended Study Guides
// Covers: pharm-basics, pharm-ans, pharm-cv, pharm-resp-gi, pharm-endocrine, pharm-antiinfective, pharm-cns, pharm-high-alert
// Zero AI/medical disclaimers. Pure pharmacology mechanisms, hold limits, antidotes & priority algorithms.

export const GUIDES_PHARM = {
  'pharm-basics': {
    pathophysiology: [
      '<strong>Pharmacokinetics (ADME)</strong>: <mark>First-Pass Effect</mark> destroys fractions of swallowed oral drugs (nitroglycerin, morphine, propranolol) in hepatic portal veins—so IV/SL/IM doses run much lower than PO; <mark>Peak</mark> marks highest toxicity point while <mark>Trough</mark> (drawn right BEFORE next dose) verifies clearance safety.',
      '<strong>Protein Binding &amp; Albumin Displacement</strong>: Warfarin, phenytoin, and furosemide bind heavily (~90–99%) to serum albumin—in <mark>hypoalbuminemia (malnutrition/liver cirrhosis)</mark>, the unbound FREE active drug fraction surges causing rapid toxicity despite "normal" total levels!',
      '<strong>CYP450 Inducers vs. Inhibitors</strong>: Inducers (<mark>Carbamazepine, Phenytoin, Rifampin, St. John’s Wort</mark>) speed drug breakdown causing <mark>contraceptive/warfarin FAILURE</mark>; Inhibitors (<mark>Grapefruit juice, Erythromycin, Ciprofloxacin, Fluconazole, Cimetidine</mark>) stall clearance spiking <mark>statin/CCB/warfarin TOXICITY</mark>!'
    ],
    holdLimits: [
      { drug: 'Vancomycin / Aminoglycoside Levels', className: 'Narrow Therapeutic Index', holdLimit: 'Hold & verify if <mark>Vancomycin trough &gt; 20 mcg/mL</mark> (target 10–20) or <mark>Gentamicin trough &gt; 2 mcg/mL</mark>', rescue: 'Draw TROUGH <mark>0–30 min BEFORE next dose</mark>; Peak 30–60 min post-IV', cue: 'Report tinnitus/vertigo or <mark>UOP &lt; 30 mL/hr</mark> / rising Cr immediately' },
      { drug: 'Pregnancy Teratogenic Risk Checks', className: 'Fetal Drug Safety', holdLimit: 'STRICTLY AVOID known teratogens in pregnancy (<mark>Isotretinoin iPLEDGE 2 birth controls, Warfarin, ACEi/ARBs, Valproate, Methotrexate, Tetracyclines, Thalidomide</mark>)', rescue: 'Verify negative serum/urine pregnancy test BEFORE dispensing', cue: 'Prefer <mark>Heparin/Enoxaparin</mark> (does NOT cross placenta!), Methyldopa/Labetalol/Nifedipine, & Insulin in pregnancy' },
      { drug: 'Beers Criteria Geriatric ADME', className: 'Older Adult Clearance', holdLimit: 'Sarcopenia makes <mark>Cr 1.0 look misleadingly normal</mark> despite 40% GFR drop → avoid <mark>Diphenhydramine, Glyburide, Diazepam, Chronic NSAIDs</mark>', rescue: '"<mark>Start Low, Go Slow</mark>" using CrCl & brown-bag reconciliation', cue: 'Low body water raises digoxin/lithium peaks; low albumin spikes free warfarin' }
    ],
    comparisonTitle: 'CYP450 Interactions, Teratogens & Route Kinetics Matrix',
    comparisonHeaders: ['Concept / Pair', 'Mechanism / Exact Rule', 'Clinical Hazard Example', 'Nursing Safeguard'],
    comparisonRows: [
      ['<mark>CYP450 Inducers</mark> ("CRAP GPS")', 'Rev up liver enzymes → clears partner drugs TOO FAST', '<mark>Rifampin / Carbamazepine / Phenytoin / St. John’s Wort</mark>', 'Oral contraceptives FAIL → require barrier backup!'],
      ['<mark>CYP450 Inhibitors</mark> ("Grapefruit!")', 'Block liver enzymes → partner drugs BUILD UP TOXIC', '<mark>Grapefruit juice</mark> + Atorvastatin/Simvastatin, Amlodipine, Buspirone, Tacrolimus', 'Ban grapefruit permanently for statins, CCBs & cyclosporine/tacrolimus'],
      ['<mark>Agonist vs Antagonist vs Partial</mark>', 'Agonist stimulates; Antagonist blocks; Partial ceiling', 'Morphine (full) vs <mark>Naloxone (antagonist)</mark> vs <mark>Buprenorphine (partial)</mark>', 'Giving partial agonist prematurely knocks full agonist off → withdrawal!'],
      ['<mark>Oral Form Modification Ban</mark>', 'Matrix coatings control timed absorption safely', 'Never crush <mark>ER / XR / SR / XL, Enteric-Coated, or SL tabs</mark>', 'Call pharmacy for liquid or safe alternative if dysphagia present']
    ],
    algorithm: [
      '1. Therapeutic Index Check Before Dosing Narrow-TI Meds: Know key targets — <mark>Digoxin 0.5–2.0 (HF 0.5–0.9)</mark> | <mark>Lithium 0.6–1.2</mark> | <mark>Phenytoin 10–20</mark> | <mark>Theophylline 10–20</mark> | <mark>Warfarin INR 2–3</mark>.',
      '2. Distinguish Allergy vs Side Effect: True <mark>anaphylaxis/hives/bronchospasm/Stevens-Johnson rash</mark> = permanent allergy stop; mild GI nausea or codeine itching/histamine flush = manageable/non-anaphylactic side effect.',
      '3. Timing Drug Absorption Interactions: Separate <mark>Sucralfate / Calcium / Iron / Antacids / Cholestyramine</mark> by <mark>≥ 2 hours</mark> from fluoroquinolones, tetracyclines, and levothyroxine.',
      '4. Perform 3 Label Checks + 2 Identifiers + Teach-Back on every pass.'
    ],
    cueCallouts: [
      'Peak & Trough Trap: When a Trough blood draw is ordered prior to a 10:00 AM IV dose, draw the lab at <mark>09:30–09:55 AM BEFORE hanging the 10:00 AM bag</mark>!',
      'First-Dose Orthostasis / Hypersensitivity: Watch closely for 30–60 min after first doses of <mark>Prazosin/Tamsulosin</mark> (syncope) and IV antibiotics/biologics (anaphylaxis).'
    ]
  },

  'pharm-ans': {
    pathophysiology: [
      '<strong>Sympathetic (Adrenergic — Fight or Flight)</strong>: <mark>Alpha-1</mark> vasoconstricts vessels (↑ BP) & contracts prostate sphincter; <mark>Beta-1</mark> drives heart rate/contractility (↑ CO, ↑ renin); <mark>Beta-2</mark> bronchodilates airways & relaxes uterus.',
      '<strong>Parasympathetic (Cholinergic — Rest & Digest)</strong>: <mark>Muscarinic agonists</mark> (<mark>bethanechol, pilocarpine, donepezil, pyridostigmine</mark>) slow HR, constrict pupils, trigger bladder voiding & gut cramps; overdose causes wet <mark>SLUDGE / DUMBELS</mark>!',
      '<strong>Anticholinergics (Antimuscarinics)</strong> (<mark>atropine, ipratropium, benztropine, oxybutynin, diphenhydramine, scopolamine</mark>) block ACh producing <mark>"Can’t See, Can’t Pee, Can’t Spit, Can’t Shit"</mark> and precipitate acute <mark>Angle-Closure Glaucoma</mark> & urinary retention!'
    ],
    holdLimits: [
      { drug: 'Propranolol vs. Metoprolol (Beta-Blockers)', className: 'Adrenergic Antagonist', holdLimit: 'Hold if <mark>HR &lt; 60 bpm</mark> or <mark>SBP &lt; 90–100</mark>; NEVER give non-selective <mark>Propranolol/Carvedilol</mark> to ASTHMA/COPD!', rescue: 'Masking hypoglycemia warning trap: BBs hide tachycardia (ONLY <mark>sweating</mark> stays visible in diabetics!); NEVER stop abruptly (rebound MI/HTN!)', cue: 'Prefer cardioselective Beta-1 blockers (<mark>Metoprolol, Atenolol, Esmolol</mark>) cautiously in lung disease' },
      { drug: 'Tamsulosin (Flomax) / Prazosin', className: 'Alpha-1 Blocker', holdLimit: 'Hold & check orthostatic BP if dizzy/syncope ("<mark>First-Dose Phenomenon</mark>")', rescue: 'Give very first dose AT BEDTIME; stand up slowly from supine', cue: 'Tamsulosin relaxes prostate cleanly for BPH; Prazosin also halts PTSD nightmares' },
      { drug: 'Atropine / Oxybutynin / Benztropine', className: 'Anticholinergics', holdLimit: 'CONTRAINDICATED in <mark>Narrow-Angle Glaucoma, BPH urinary obstruction, Myasthenia Gravis, & Ileus</mark>', rescue: 'Physostigmine (ICU monitored) for severe pure anticholinergic delirium', cue: 'Check voiding & bowel sounds; contraindicated alongside Donepezil (cancels memory benefit!)' }
    ],
    comparisonTitle: 'Autonomic Cholinergic vs. Anticholinergic Toxidrome Blueprint',
    comparisonHeaders: ['System / Toxidrome', 'Key Drug Classes', 'Classic Clinical Signs', 'Immediate Antidote / Rule'],
    comparisonRows: [
      ['<mark>Cholinergic Crisis (SLUDGE)</mark>', 'Pesticides, Bethanechol, Donepezil/Pyridostigmine OD', '<mark>Salivation/Sweat, Lacrimation, Urination, Diarrhea, GI cramps, Emesis + PINPOINT pupils + Bradycardia</mark>', 'Give <mark>IV ATROPINE</mark> (dries secretions & boosts HR!) + Pralidoxime if organophosphate'],
      ['<mark>Anticholinergic Toxicity</mark>', 'Atropine OD, Diphenhydramine, Scopolamine, TCAs, Oxybutynin', '<mark>"Dry as a bone, Hot as a hare, Red as a beet, Blind as a bat, Mad as a hatter" + DILATED pupils + Retention</mark>', 'Support airway/cooling; check urinary bladder scan; <mark>Physostigmine</mark> if severe (not TCAs)'],
      ['<mark>Catecholamine Pressors</mark>', 'Norepinephrine, Epinephrine, Dopamine, Phenylephrine', '↑ MAP/CO; severe peripheral ischemia if infiltrated', 'Central line preferred; extravasation = STOP & inject <mark>PHENTOLAMINE SQ</mark>!'],
      ['<mark>Alpha-2 Agonist (Clonidine)</mark>', 'Clonidine patch / PO', 'Rebound <mark>HYPERTENSIVE CRISIS</mark> if stopped abruptly + dry mouth/sedation', 'Taper slowly; replace transdermal clonidine patch weekly cleanly']
    ],
    algorithm: [
      '1. Beta-Blocker Pre-Dose Gate: Check <mark>Apical HR ≥ 60</mark> and <mark>SBP ≥ 90–100</mark>; verify no active wheezing if non-selective; remind diabetics to check fingerstick because beta-blockers <mark>mask shaky/fast-heart hypoglycemia cues (sweating remains!)</mark>.',
      '2. Differentiate <mark>Myasthenic vs Cholinergic Crisis</mark>: Airway first in both; SLUDGE wet + pinpoint + bradycardia = Cholinergic OD (<mark>Atropine + hold Mestinon</mark>); dry weakness = Myasthenic (<mark>IVIG/restart Mestinon</mark>).',
      '3. Glaucoma Drop Check: Avoid dilating mydriatics (atropine) in narrow-angle glaucoma; use <mark>Pilocarpine</mark> miotic or <mark>Timolol</mark> (check lungs/HR + press inner eye corner!).',
      '4. Never combine <mark>PDE-5 Inhibitors (Sildenafil/Tadalafil)</mark> with Alpha-1 blockers/Nitrates casually without strict separation (severe syncope shock!).'
    ],
    cueCallouts: [
      'Opioid vs Cholinergic Pupils: Both <mark>Opioids AND Cholinergics cause PINPOINT pupils (miosis)</mark>; separate them fast by bowel/skin (<mark>Opioids = dry/slow RR/constipation</mark>; <mark>Cholinergics = wet sweat/drool/diarrhea</mark>)!',
      'Epinephrine Autoinjector (EpiPen): Inject squarely through clothes into outer mid-thigh, hold <mark>3–10 seconds per device</mark>, seek ED immediately (biphasic rebound!).'
    ]
  },

  'pharm-cv': {
    pathophysiology: [
      '<strong>RAAS Axis Inhibitors (<mark>ACEi "-pril" &amp; ARBs "-sartan"</mark>)</strong> vasodilate arteries/veins and lower aldosterone—sparing <mark>potassium (HYPERkalemia risk!)</mark>; ACE inhibitors block bradykinin breakdown causing dry <mark>bradykinin cough</mark> or lethal <mark>ANGIOEDEMA</mark>.',
      '<strong>Diuretics Electrolyte Polarization</strong>: <mark>Loop (Furosemide)</mark> & <mark>Thiazide (HCTZ)</mark> waste K+ (<mark>HYPOkalemia + sulfa cross-caution + hyperuricemia gout</mark>); <mark>Spironolactone</mark> blocks aldosterone hoarding K+ (<mark>HYPERkalemia + gynecomastia</mark>).',
      '<strong>Anticoagulation Cascades</strong>: Heparin speeds Antithrombin III (<mark>aPTT</mark>); Warfarin blocks Vitamin K Factors II, VII, IX, X (<mark>INR</mark> — takes 3–5 days, bridge with Heparin!); DOACs (Apixaban/Rivaroxaban) block Factor Xa cleanly without INR.'
    ],
    holdLimits: [
      { drug: 'ACE Inhibitors (Lisinopril / Enalapril)', className: 'RAAS Vasodilator', holdLimit: 'Hold & discontinue PERMANENTLY for <mark>lip/tongue/throat ANGIOEDEMA</mark>; hold for <mark>K+ &gt; 5.0–5.5</mark>, acute AKI, or PREGNANCY (Black Box!)', rescue: 'Dry cough alone → switch safely to <mark>ARB (Losartan)</mark>; Wait <mark>36 hr off ACEi</mark> before starting <mark>Entresto (ARNI)</mark>!', cue: 'Monitor K+, Creatinine, and first-dose orthostatic drop' },
      { drug: 'Digoxin (Lanoxin)', className: 'Positive Inotrope / AV Slow', holdLimit: 'Hold & check levels if <mark>1-min APICAL HR &lt; 60 bpm</mark> (adult), <mark>K+ &lt; 3.5</mark>, nausea/anorexia, or <mark>yellow-green halos</mark>', rescue: '<mark>Digoxin Immune Fab (Digibind)</mark> for life-threatening toxicity (> 2.0 ng/mL / arrhythmia)', cue: 'Hypokalemia from Furosemide is the #1 trigger of digoxin arrhythmia!' },
      { drug: 'Warfarin / Heparin / DOACs', className: 'Anticoagulants', holdLimit: 'Hold Warfarin if <mark>INR &gt; 3.5–4.0</mark> or active bleed; Hold Heparin if <mark>aPTT &gt; 90–100 s</mark> or <mark>Plt drop ≥ 50% (HIT!)</mark>', rescue: 'Warfarin → <mark>Vitamin K + 4-Factor PCC</mark>; Heparin → <mark>Protamine Sulfate</mark>; Apixaban → <mark>Andexanet alfa</mark>', cue: 'Keep dietary <mark>Vitamin K greens CONSISTENT</mark> week to week on Warfarin (never eliminate totally!)' },
      { drug: 'Atorvastatin / Simvastatin (Statins)', className: 'HMG-CoA Reductase Inhibitor', holdLimit: 'Hold & check <mark>CK / LFTs STAT</mark> if client develops <mark>unexplained deep muscle pain/weakness (Rhabdomyolysis!)</mark>', rescue: 'Give short-acting statins at bedtime; avoid <mark>grapefruit juice & pregnancy</mark>', cue: 'Watch dark tea-colored urine + elevated CK signaling myopathy' }
    ],
    comparisonTitle: 'Cardiovascular Drug Safety, Labs & Side-Effect Matrix',
    comparisonHeaders: ['Drug / Class', 'Target Parameter / Therapeutic Range', 'Hallmark Toxicity / Adverse Alert', 'Essential Patient Education'],
    comparisonRows: [
      ['<mark>Furosemide</mark> (Loop) vs <mark>Spironolactone</mark>', 'Watch daily weight, I&O, <mark>K+ 3.5–5.0</mark>', 'Lasix: <mark>Hypokalemia + Ototoxicity</mark> (push slow!); Spiro: <mark>Hyperkalemia</mark>', 'Take diuretics in <mark>MORNING</mark> (avoid night falls!); ban KCl salt substitutes on Spiro/ACEi!'],
      ['<mark>Amlodipine / Nifedipine</mark> vs Diltiazem', 'Monitor BP & HR pre-dose', 'Amlodipine: flushing/peripheral ankle edema; Verapamil/Dilt: bradycardia/HF worsen', 'Do NOT drink grapefruit juice; swallow extended-release whole; high-fiber for verapamil constipation'],
      ['<mark>Nitroglycerin SL</mark>', 'Store in original <mark>dark glass tight-capped bottle</mark>', '<mark>Deadly Shock with Sildenafil/Tadalafil (24–48h)</mark>; throbbing headache normal!', 'Sit/lie down pre-tab; take 1 q5m × 3; <mark>Call 911 if pain persists AFTER 1st dose!</mark>'],
      ['<mark>Amiodarone</mark>', 'Monitor TSH, LFTs, PFT/CXR, Eye slit-lamp, ECG', '<mark>Pulmonary Fibrosis</mark> (dry cough/SOB!), hypo/hyperthyroid, hepatotoxic, blue-gray skin', 'Apply broad sunscreen; report cough/SOB STAT; check QTc/bradycardia']
    ],
    algorithm: [
      '1. Combined Heart Failure Check (<mark>Digoxin + Furosemide + Lisinopril</mark>): Check <mark>Apical HR ≥ 60, BP ≥ 90–100, and Serum K+ (3.5–5.0)</mark> daily—balance loop K+ loss vs ACEi K+ retention cleanly!',
      '2. Suspected Statin Rhabdomyolysis: Muscle aches/weakness + tea urine → HOLD statin immediately & draw CK + renal panel!',
      '3. Heparin Bridging to Warfarin: Start BOTH simultaneously when treating acute DVT/PE (<mark>overlap ≥ 5 days until INR hits 2.0–3.0 for 2 consecutive days</mark>) because Warfarin briefly drops Protein C creating initial clotting risk!',
      '4. Nitroglycerin Patch Care: Remove bedtime patch cleanly (<mark>10–12 hr nitrate-free window</mark>) to stop drug tolerance!'
    ],
    cueCallouts: [
      'Ototoxicity Rapid Push Trap: Pushing <mark>IV Furosemide</mark> too fast (&gt; 20–40 mg/min) OR combining with <mark>Gentamicin / Vancomycin</mark> causes permanent irreversible sensorineural deafness!',
      'Statin Myopathy Warning: Normal mild soreness after lifting weights differs sharply from new diffuse unexplained leg/thigh ache on atorvastatin—always report muscle pain STAT!'
    ]
  },

  'pharm-resp-gi': {
    pathophysiology: [
      '<strong>Asthma &amp; COPD Bronchodilation Cascade</strong>: <mark>Beta-2 agonists (Albuterol)</mark> rapidly relax smooth muscle in minutes (<mark>RESCUE</mark>); <mark>Long-acting LABAs (Salmeterol)</mark> NEVER rescue acute attacks (use ONLY paired with ICS in asthma!); <mark>Inhaled Corticosteroids (Fluticasone)</mark> cool chronic airway inflammation over days–weeks.',
      '<strong>Leukotriene Modifiers (<mark>Montelukast / Singulair</mark>)</strong> block inflammatory cysteinyl leukotrienes cleanly at night—carry FDA <mark>Black Box Warning for serious neuropsychiatric agitation/depression/suicidality</mark>.',
      '<strong>GI Acid &amp; Motility Pharmacology</strong>: <mark>PPIs</mark> irreversibly block gastric H+/K+ ATPase pumps (<mark>take pre-breakfast!</mark>); <mark>Metoclopramide (Reglan)</mark> speeds gastric emptying via peripheral cholinergic/central <mark>D2 blockade → causes irreversible Tardive Dyskinesia / EPS</mark>!'
    ],
    holdLimits: [
      { drug: 'Inhaler Sequence (Albuterol vs. Fluticasone)', className: 'Respiratory Rule', holdLimit: 'NEVER use Fluticasone/Salmeterol alone for acute SOB rescue; report <mark>Albuterol overuse (&gt; 2×/wk)</mark>', rescue: 'ALWAYS puff <mark>ALBUTEROL FIRST → Wait 5 min → Puff CORTICOSTEROID SECOND</mark>', cue: 'MUST <mark>rinse mouth &amp; spit water</mark> after steroid inhalers to prevent oral <mark>Candida thrush</mark>!' },
      { drug: 'Theophylline (Methylxanthine)', className: 'Bronchodilator (Narrow TI)', holdLimit: 'Hold & notify STAT if level <mark>&gt; 20 mcg/mL</mark>, tachycardia/PVCs, tremors, insomnia, or seizures', rescue: 'Activated charcoal / IV lidocaine or propranolol (caution in asthma!)', cue: 'Therapeutic <mark>10–20 mcg/mL</mark>; ban excess caffeine/cola/smoking fluctuations!' },
      { drug: 'Metoclopramide (Reglan) / Ondansetron', className: 'Antiemetics', holdLimit: 'Hold Metoclopramide STAT for <mark>lip smacking/facial twitching/Parkinsonism (TD/EPS!)</mark>; AVOID in GI bowel obstruction & Parkinson disease!', rescue: 'Check <mark>QTc interval</mark> with high-dose IV <mark>Ondansetron (Zofran)</mark>', cue: 'Report extrapyramidal involuntary movements immediately before TD turns permanent' }
    ],
    comparisonTitle: 'Respiratory Inhalers & GI Medications Comparison Matrix',
    comparisonHeaders: ['Agent / Class', 'Onset / Maintenance Role', 'Signature Toxicity / Contraindication', 'Must-Know Teaching Point'],
    comparisonRows: [
      ['<mark>Albuterol</mark> vs. <mark>Ipratropium (Atrovent)</mark>', 'Albuterol: fast β2 rescue; Ipratropium: muscarinic COPD bronchodilator', 'Albuterol: tremors, ↑HR, ↓K+; Ipratropium: dry mouth, <mark>peanut/soy caution w/ old Combivent; glaucoma</mark>', 'Wait 1–2 min between puffs of SAME inhaler; 5 min before ICS'],
      ['<mark>Fluticasone / Budesonide (ICS)</mark>', 'Daily chronic inflammation control (days–weeks)', '<mark>Oral candidiasis (thrush)</mark>, dysphonia, osteopenia long-term', 'Use MDI spacer; rinse, gargle & SPIT after every dose!'],
      ['<mark>Sucralfate (Carafate)</mark>', 'Coats peptic ulcer mucosal barrier directly in stomach acid', 'Constipation; binds warfarin, phenytoin, digoxin, cipro if taken together', 'Give on <mark>EMPTY STOMACH 1 hr pre-meals</mark>; space other meds by <mark>2 hr</mark>!'],
      ['<mark>Loperamide</mark> vs. <mark>Bulk/Osmotic Laxatives</mark>', 'Loperamide slows diarrhea; Psyllium/PEG softens stool', 'NEVER give Loperamide in <mark>C. diff or bloody E. coli fever</mark> (toxic megacolon!)', 'Mix <mark>Psyllium (Metamucil)</mark> in 8 oz water, drink IMMEDIATELY pre-jell + extra water']
    ],
    algorithm: [
      '1. MDI Spacer Technique: Shake canister well → Exhale fully → Press once into chamber → <mark>Inhale SLOWLY & DEEPLY</mark> (fast gasp traps spray on tongue!) → Hold breath <mark>10 seconds</mark>.',
      '2. GI Med Timing Rule around Meals: <mark>PPI (Omeprazole)</mark> = 30–60 min BEFORE breakfast | <mark>Sucralfate</mark> = 1 hr BEFORE meals on empty stomach | <mark>Pancrelipase enzymes (Creon)</mark> = IMMEDIATELY WITH every meal/snack (sprinkle on soft acidic applesauce only—NEVER chew/crush beads, wipe child’s mouth so enzymes don’t digest lips!).',
      '3. Misoprostol (Cytotec) NSAID-Ulcer Guard: <mark>FDA BLACK BOX = Abortifacient! Verify negative pregnancy test &amp; strict contraception!</mark>',
      '4. Magnesium Antacids (Maalox/Milk of Magnesia): Cause <mark>diarrhea + hypermagnesemia in CKD</mark>; Calcium/Aluminum antacids cause <mark>constipation</mark>!'
    ],
    cueCallouts: [
      'Beta-Blocker Asthma Trap: Never give non-selective beta-blockers (<mark>propranolol, nadolol, carvedilol, timolol eye drops!</mark>) to asthma patients—they block bronchodilation and defeat Albuterol!',
      'PPI Rebound Trap: Stopping high-dose omeprazole cold-turkey after months triggers massive rebound hyperacidity—taper down gently!'
    ]
  },

  'pharm-endocrine': {
    pathophysiology: [
      '<strong>Insulin Pharmacokinetics</strong> determine exact meal safety: <mark>Rapid (Lispro/Aspart/Glulisine)</mark> = Onset 15m / Peak 1–2h; <mark>Short (Regular — ONLY IV insulin!)</mark> = Onset 30m / Peak 2–4h; <mark>Intermediate (NPH — Cloudy!)</mark> = Onset 1–2h / Peak 4–12h; <mark>Long (Glargine/Detemir/Degludec)</mark> = 24h peakless steady basal.',
      '<strong>Oral &amp; Injectable Type 2 Agents</strong> carry distinct organ signatures: <mark>Metformin</mark> (weight-neutral first-line — rare <mark>lactic acidosis</mark>); <mark>Sulfonylureas</mark> (weight gain + hypoglycemia + sulfa); <mark>SGLT2 inhibitors ("-flozin")</mark> protect heart/kidneys while risking yeast UTIs & euglycemic DKA; <mark>GLP-1 agonists ("-glutide")</mark> drop weight + slow gastric emptying.',
      '<strong>Corticosteroids (<mark>Prednisone/Methylprednisolone</mark>)</strong> suppress immunity &amp; adrenal HPA axis—abrupt withdrawal after &gt; 1–2 weeks triggers fatal <mark>Addisonian Shock</mark>!'
    ],
    holdLimits: [
      { drug: 'Metformin (Glucophage)', className: 'Biguanide', holdLimit: 'Hold <mark>48 hours before &amp; after IV iodinated contrast</mark>; contraindicated in <mark>eGFR &lt; 30</mark>, severe HF/hypoxia, alcoholism', rescue: 'Recheck Creatinine/eGFR normal prior to restarting', cue: 'Report unexplained hyperventilation, myalgia, or severe somnolence (<mark>lactic acidosis</mark>)' },
      { drug: 'Glipizide / Glyburide (Sulfonylureas)', className: 'Insulin Secretagogue', holdLimit: 'Avoid <mark>Glyburide in adults ≥ 65 yr</mark> (Beers Criteria severe overnight hypoglycemia!); hold if NPO', rescue: 'Alert 15/15 rule (15g carb → 15 min) or IV D50W / IM Glucagon', cue: 'Avoid alcohol (triggers disulfiram-like flush + hypoglycemia!)' },
      { drug: 'Prednisone / Chronic Steroids', className: 'Systemic Glucocorticoid', holdLimit: 'NEVER stop chronic systemic corticosteroids <mark>ABRUPTLY</mark> (taper steadily over weeks)', rescue: 'Give in morning with food; monitor BG, K+ (drops!), BP, & <mark>watch silent infection masking</mark>', cue: 'Warn black tarry stools (GI bleed), fluid gain, & avoid live vaccines on high doses' }
    ],
    comparisonTitle: 'Insulin Time-Action Curves & Endocrine Pharmacology Matrix',
    comparisonHeaders: ['Agent / Class', 'Onset / Peak / Key Timing', 'Major Complication / Trap', 'Patient Safety Teaching'],
    comparisonRows: [
      ['<mark>Lispro / Aspart (Rapid)</mark>', 'Onset <mark>10–15m</mark> | Peak <mark>1–2h</mark> | Dur 3–5h', 'Rapid severe hypoglycemia if meal delayed', 'Give <mark>WITHIN 5–15 min of meal</mark> ONLY when tray arrives!'],
      ['<mark>Regular Insulin</mark>', 'Onset 30m | Peak <mark>2–4h</mark> | Dur 5–8h', 'ONLY insulin given <mark>IV</mark> (DKA / Hyperkalemia)', 'Inject SubQ 30 min pre-meal; mix BEFORE NPH ("Clear → Cloudy")'],
      ['<mark>NPH</mark> vs. <mark>Glargine (Lantus)</mark>', 'NPH peaks <mark>4–12h</mark>; Glargine <mark>NO PEAK</mark> (24h)', 'Afternoon NPH peak hypoglycemia without snack', 'Roll cloudy NPH gently; NEVER mix or shake <mark>Glargine</mark> in same syringe!'],
      ['<mark>Levothyroxine</mark> vs. <mark>PTU/Methimazole</mark>', 'Levo takes 4–6 wk full effect; PTU blocks T3/T4', 'Levo OD → tachycardia/angina; PTU/Methimazole → <mark>Agranulocytosis/Hepatitis</mark>', 'Take Levo <mark>empty stomach AM plain water</mark> separate from Ca/Fe/antacids by 4h!']
    ],
    algorithm: [
      '1. Somogyi Effect vs. Dawn Phenomenon (<mark>Both show HIGH 07:00 AM blood sugar!</mark>): Always check <mark>02:00–03:00 AM fingerstick</mark>! If 3 AM sugar is <mark>LOW (&lt; 65)</mark> → <mark>Somogyi rebound</mark> (<mark>DECREASE</mark> evening NPH/basal!); if 3 AM sugar stays <mark>normal/rising</mark> → <mark>Dawn cortisol growth-hormone surge</mark> (<mark>INCREASE</mark> evening basal!).',
      '2. Sulfonylurea + Beta-Blocker Warning: Beta-blockers blunt shaking & racing heart—teach diabetics to trust <mark>diaphoresis (cold sweat) + confusion</mark>!',
      '3. Thyroid Switch / Med Safety: Avoid abrupt brand switching on Levothyroxine; report sore throat/fever STAT on <mark>Methimazole/PTU</mark> (agranulocytosis!).',
      '4. Alendronate Osteoporosis Rule: Morning <mark>plain water ONLY</mark> on empty stomach + sit/stand upright <mark>≥ 30 minutes</mark> (zero juice/coffee/lying down!).'
    ],
    cueCallouts: [
      'Lipodystrophy Prevention: Rotate SubQ insulin sites systematically within the <mark>SAME anatomical region (e.g., abdomen)</mark> ~1 inch apart until area finishes before switching regions (prevents absorption swings!).',
      'GLP-1 / Pioglitazone Alerts: Hold <mark>Pioglitazone</mark> in symptomatic Heart Failure (fluid overload Black Box!); report severe abdominal back-radiating pain (pancreatitis) on <mark>Semaglutide / Exenatide</mark>!'
    ]
  },

  'pharm-antiinfective': {
    pathophysiology: [
      'Always collect <mark>targeted cultures (blood, urine, sputum, wound) BEFORE initiating first antibiotic dose</mark> unless delays compromise immediate septic survival (< 1 hr).',
      '<strong>Beta-Lactam Cross-Sensitivity &amp; Nephrotoxicity</strong>: Anaphylactic severe hives/angioedema/wheezing to <mark>Penicillins</mark> triggers cautious screening against Cephalosporins (<mark>cross-reactivity ~1–2%</mark>, highest with 1st-gen/identical R1 chains) while avoiding Monobactam Aztreonam allergy; <mark>Vancomycin</mark> + <mark>Gentamicin</mark> carry heavy <mark>nephrotoxicity &amp; ototoxicity</mark>!',
      '<strong>Anti-Mycobacterial TB ("RIPE")</strong> requires <mark>6–9+ months of multi-drug adherence</mark> (<mark>Rifampin, Isoniazid, Pyrazinamide, Ethambutol</mark>) strictly eliminating single-drug resistance.'
    ],
    holdLimits: [
      { drug: 'Vancomycin IV', className: 'Glycopeptide', holdLimit: 'Hold infusion tempo if neck/chest flushing erupts (<mark>Vancomycin Flushing Syndrome</mark> — NOT true IgE anaphylaxis, UNLESS wheezing/hypotension!); hold next dose if <mark>Trough &gt; 20 mcg/mL</mark> or rising Cr', rescue: 'Slow infusion over <mark>≥ 60–90+ min</mark> & give antihistamine if mild histamine flush', cue: 'Draw trough <mark>30 min pre-dose</mark> (target 10–20 mcg/mL)' },
      { drug: 'Gentamicin / Tobramycin', className: 'Aminoglycoside', holdLimit: 'Hold & call MD STAT for <mark>tinnitus, ringing ears, vertigo loss of balance</mark>, elevated trough, or <mark>UOP &lt; 30 mL/hr</mark>', rescue: 'Avoid stacking with <mark>Furosemide</mark> (synergistic permanent deafness!) or <mark>Myasthenia Gravis</mark>', cue: 'Monitor peak/trough + daily BUN/Creatinine + baseline auditory screen' },
      { drug: 'Ciprofloxacin / Levofloxacin', className: 'Fluoroquinolone', holdLimit: 'Hold & STOP STAT for <mark>posterior heel/Achilles tendon pain/swelling (Black Box Tendon Rupture!)</mark>, sudden neuropathy, or elder delirium', rescue: 'Rest limb immediately; separate 2 hr from <mark>Calcium/Iron/Milk/Antacids</mark> (chelation blocks absorption!)', cue: 'Risk spikes markedly in <mark>adults ≥ 60 + concomitant steroids</mark>; protect against sunburn!' },
      { drug: 'Sulfonamides (TMP-SMX / Bactrim) &amp; Linezolid', className: 'Antimetabolite / Oxazolidinone', holdLimit: 'Stop Bactrim STAT at <mark>first blistering rash (SJS)</mark>; avoid in <mark>G6PD deficiency, 3rd-trimester/infant &lt; 2 mo (kernicterus)</mark>; NEVER mix <mark>Linezolid + SSRIs</mark> (<mark>Serotonin Syndrome!</mark>)', rescue: 'Drink <mark>2.5–3 L water/day</mark> on Bactrim (prevents kidney crystalluria!)', cue: 'Watch Warfarin INR spikes (Bactrim strongly inhibits CYP2C9!)' }
    ],
    comparisonTitle: 'Antimicrobial Signature Side Effects, Contraindications & Interactions',
    comparisonHeaders: ['Drug / Class', 'Black Box / Signature Organ Hazard', 'Pregnancy / Age Ban', 'Critical Nursing Pearl'],
    comparisonRows: [
      ['<mark>Tetracycline / Doxycycline</mark>', 'Permanent yellow-brown teeth staining, photosensitivity, pill esophagitis', '<mark>NO Pregnancy &amp; NO Children &lt; 8 yr</mark>', 'Swallow upright with full plain water; ban milk/Ca/Fe 2h; sunscreen'],
      ['<mark>Metronidazole (Flagyl)</mark>', 'Violent <mark>Disulfiram alcohol vomiting</mark> + metallic taste + dark brown urine', 'Avoid 1st trimester; check warfarin INR', 'Zero alcohol/mouthwash during therapy + <mark>72 hr after</mark>!'],
      ['<mark>Amphotericin B</mark> (Systemic Fungal)', '"Shake & Bake" fever rigors + severe <mark>nephrotoxicity &amp; hypokalemia</mark>', 'Reserve for severe invasive mycoses', 'Pre-medicate acetaminophen/Benadryl/meperidine; infuse 0.9% NS pre-hydration & watch Cr/K+!'],
      ['<mark>TB RIPE 4-Drug Regimen</mark>', '<mark>R, I, P = Liver Toxicity</mark> (no alcohol!); INH = nerves (<mark>B6!</mark>); Ethambutol = <mark>EYES</mark>', 'Safe in pregnancy with monitoring (avoid PZA per some US specs / keep INH+RIF+EMB)', 'Rifampin turns urine/sweat/tears <mark>harmless orange</mark> & <mark>breaks birth control pills</mark>!']
    ],
    algorithm: [
      '1. Culture-Before-Drug Rule: Draw <mark>blood/urine/wound cultures BEFORE dose #1</mark>, then infuse broad-spectrum Abx immediately.',
      '2. Finish Full Prescribed Course: Never stop oral antibiotics early when fever resolves day 3 (breeds resistant MRSA/ESBL/MDR-TB relapse).',
      '3. Probiotic / C. diff Alert: Assess ANY new severe watery foul-smelling diarrhea with abdominal cramps post-clindamycin/fluoroquinolones/cephalosporins → test <mark>C. diff toxin</mark> + Soap/Water!',
      '4. Acyclovir / Valacyclovir IV: Infuse slowly over 1 hr with vigorous IV hydration to stop <mark>renal crystal precipitation</mark>!'
    ],
    cueCallouts: [
      'Rifampin Contact Lens Trap: Orange tears from Rifampin permanently dye <mark>soft contact lenses bright orange</mark>—wear eyeglasses during TB therapy!',
      'Chloramphenicol / Penicillin / Bactrim Summary: Always double-check true allergy history AND renal Creatinine Clearance before pushing broad anti-infectives!'
    ]
  },

  'pharm-cns': {
    pathophysiology: [
      '<strong>Antiseizure / Antiepileptic Control</strong> (<mark>Phenytoin, Valproate, Carbamazepine, Levetiracetam</mark>) stabilizes hyperexcitable neuronal membranes—abrupt discontinuation of ANY anticonvulsant precipitates fatal <mark>Status Epilepticus</mark>!',
      '<strong>Opioid Analgesics &amp; Reversal</strong> depress brainstem CO2 respiratory drive: sedation ALWAYS precedes fatal respiratory rate crash (<mark>RR &lt; 10–12/min</mark>)—prevent constipation proactively with <mark>Senna + Docusate/PEG daily (never tolerance-develops to constipation!)</mark>.',
      '<strong>Parkinson Dopamine Balance</strong>: <mark>Carbidopa-Levodopa</mark> boosts CNS dopamine (never delay dose! never mix with <mark>Haloperidol/Metoclopramide</mark>!); <mark>SSRIs, TCAs, MAOIs, Lithium, &amp; Antipsychotics</mark> demand strict tyramine, serotonin, lithium-Na+, and QTc monitoring.'
    ],
    holdLimits: [
      { drug: 'Phenytoin (Dilantin) IV / PO', className: 'Hydantoin Anticonvulsant', holdLimit: 'Hold IV if pushed faster than <mark>50 mg/min</mark> (arrhythmia/hypotension!) or mixed in <mark>D5W</mark> (crystallizes!)', rescue: 'Target <mark>10–20 mcg/mL</mark>; hold enteral tube feeds 1–2h around doses', cue: 'Expect <mark>gingival hyperplasia</mark> (soft brush/floss/dentist!), breaks birth control/warfarin!' },
      { drug: 'Opioid Analgesia (Morphine / Fentanyl / Hydromorphone)', className: 'Mu-Opioid Agonist', holdLimit: 'Hold if <mark>RR &lt; 10–12/min</mark>, severe Pasero sedation, or unstable drop in BP; avoid <mark>Meperidine</mark> chronically (normeperidine seizures!)', rescue: '<mark>IV Naloxone 0.1–0.4 mg titrated</mark> (watch <mark>30–90 min re-narcotization</mark> rebound arrest!)', cue: 'NEVER put heat over Fentanyl patches; monitor bowel movements daily!' },
      { drug: 'Valproate / Carbamazepine / Lamotrigine', className: 'Mood & Seizure Stabilizers', holdLimit: 'STOP <mark>Lamotrigine STAT for ANY new rash</mark> (SJS!); Hold Carbamazepine for <mark>sore throat/fever</mark> (ANC!); Avoid Valproate in <mark>pregnancy (spina bifida!)</mark>', rescue: 'Track CBC, LFTs, Platelets, & Drug Levels strictly', cue: 'Carbamazepine induces enzymes breaking birth control pills & avoids grapefruit!' },
      { drug: 'Carbidopa-Levodopa (Sinemet)', className: 'Antiparkinsonian', holdLimit: 'NEVER mix with non-selective MAOIs; strictly avoid dopamine blockers (<mark>Reglan / Haldol / Compazine</mark>)', rescue: 'Give strictly ON SCHEDULE (missing causes akinetic rigidity crisis!)', cue: 'Warn harmless <mark>dark sweat/urine</mark>; watch orthostatic drops & peak-dose dyskinesia' }
    ],
    comparisonTitle: 'CNS, Pain, Anticonvulsant & Psychotropic Toxidrome Matrix',
    comparisonHeaders: ['Agent / Toxidrome', 'Therapeutic / Warning Metric', 'Clinical Signature Cues', 'Urgent Nursing Protocol'],
    comparisonRows: [
      ['<mark>Serotonin Syndrome</mark>', 'SSRI + Tramadol / Linezolid / MAOI / St. John’s Wort', '<mark>HYPERREFLEXIA + ANKLE CLONUS</mark> + sweat + shiver + diarrhea', 'Stop all serotonergics STAT, cool, IV benzos + <mark>Cyproheptadine</mark>'],
      ['<mark>Neuroleptic Malignant (NMS)</mark>', 'Haloperidol / Fluphenazine / Antipsychotics', '<mark>104°F FEVER + "LEAD-PIPE" RIGIDITY</mark> + labile BP + CK sky-high', 'Stop antipsychotic STAT, cool, IVF + <mark>Dantrolene &amp; Bromocriptine</mark>'],
      ['<mark>MAOI Tyramine Crisis</mark>', 'Phenelzine + Aged cheese / Salami / Tap beer / Sudafed', '<mark>BP 230/130</mark>, occipital pounding headache, stiff neck, sweat', 'HOB 45°, cardiac monitor, push <mark>IV PHENTOLAMINE</mark> STAT!'],
      ['<mark>TCA Cardiotoxic OD</mark>', 'Amitriptyline / Nortriptyline overdose', '<mark>WIDENED QRS</mark> ventricular arrhythmias + dry anticholinergic coma', 'Give <mark>IV SODIUM BICARBONATE</mark> STAT + airway (dispense small quantities!)']
    ],
    algorithm: [
      '1. Acute Tonic-Clonic Status Epilepticus (<mark>≥ 5 min</mark>): Support side-lying airway/O2 → Push <mark>IV Lorazepam / IM-IN Midazolam / PR Diazepam STAT</mark> → Load IV Fosphenytoin/Levetiracetam.',
      '2. SSRI ↔ MAOI Washout Clock: Wait <mark>14 days (2 weeks)</mark> between standard SSRIs and MAOIs—AND wait <mark>5 FULL WEEKS</mark> after stopping long-acting <mark>Fluoxetine (Prozac)</mark>!',
      '3. Lithium Steady State (<mark>0.6–1.2 mEq/L</mark>): Steady salt + 2–3 L water + NO NSAIDs/Thiazides; hold & draw STAT level for coarse tremor, vomiting/diarrhea, ataxia!',
      '4. Diazepam / Zolpidem / Gabapentin: Avoid alcohol/opioids; take zolpidem ONLY at bedside with 7–8 hr sleep window; never abruptly stop chronic benzos!'
    ],
    cueCallouts: [
      'Migraine Triptan Trap (<mark>Sumatriptan</mark>): Vasoconstricts cranial vessels cleanly—STRICTLY CONTRAINDICATED in <mark>CAD/angina, uncontrolled HTN, or basilar/hemiplegic migraine</mark>, and watch Serotonin Syndrome if taking SSRIs!',
      'Sumatriptan vs Ergotamine: Give right at <mark>FIRST migraine aura onset</mark>—never wait until severe intractable vomiting hours later!'
    ]
  },

  'pharm-high-alert': {
    pathophysiology: [
      '<strong>ISMP High-Alert Medications</strong> (<mark>Vasoactive Pressors, IV Insulin, IV Heparin/Warfarin, Concentrated Electrolytes [KCl/MgSO4/3% NaCl], Thrombolytics, Chemo, Opioids</mark>) demand double-checks, dedicated smart pumps, and exact organ/vital hold boundaries.',
      '<strong>Vasopressor Receptor Match</strong>: <mark>Norepinephrine</mark> = α1 + modest β1 (#1 Septic Shock!); <mark>Dobutamine</mark> = pure β1 inotrope (Cardiogenic Shock with high PAWP!); <mark>Vasopressin</mark> = V1 vasoconstriction (fixed 0.03 U/min septic backup!); <mark>Dopamine</mark> = dose-dependent (α/β — higher arrhythmia risk!).',
      '<strong>IV Antidote Readiness</strong> means holding the offending pump FIRST, stabilizing airway/hemodynamics, and matching exact reversal kinetics (e.g., short half-life Naloxone needs repeat monitoring!).'
    ],
    holdLimits: [
      { drug: 'Norepinephrine / Dopamine / Vasopressin', className: 'ICU Vasopressors', holdLimit: 'Infuse centrally via dedicated port; wean SLOWLY (<mark>NEVER turn off abruptly!</mark>); verify MAP goal <mark>≥ 65 mmHg</mark>', rescue: 'Extravasation in peripheral vein (cold pale blanched) → STOP, leave needle briefly & inject <mark>PHENTOLAMINE SQ</mark>', cue: 'Correct hypovolemia BEFORE cranking pressors to prevent necrotic bowel/limb ischemia' },
      { drug: 'Magnesium Sulfate IV (OB / Torsades)', className: 'CNS/Neuromuscular Suppressor', holdLimit: 'HOLD STAT if <mark>RR &lt; 12/min</mark>, <mark>Absent Patellar DTRs (0+)</mark>, <mark>UOP &lt; 30 mL/hr</mark>, or level &gt; 7–8 mEq/L', rescue: '<mark>IV Calcium Gluconate 1 g over 3–5 min</mark> STAT at bedside', cue: 'Therapeutic eclampsia prophylaxis 4–7 mEq/L; secondary rescue for <mark>Torsades de Pointes</mark>' },
      { drug: 'Alteplase / Tenecteplase (tPA)', className: 'Fibrinolytic Clot-Buster', holdLimit: 'ABSOLUTE BAN for <mark>ANY prior brain bleed, ischemic stroke &lt; 3 mo, active bleeding, aortic dissection, Plt &lt; 100k, INR &gt; 1.7, Stroke BP ≥ 185/110</mark>', rescue: 'Sudden headache/neuro drop mid-tPA → STOP tPA STAT & emergency Head CT + Cryoprecipitate!', cue: 'Keep Post-tPA Stroke <mark>BP &lt; 180/105</mark> & zero unnecessary pokes/Foley/NG × 24 hr' },
      { drug: 'Concentrated IV KCl / 3% NaCl / IV Insulin', className: 'Lethal Electrolyte Stack', holdLimit: 'NEVER IV Push KCl (max 10 mEq/hr peripheral); HOLD DKA insulin if K+ &lt; 3.3; cap 3% NaCl rise <mark>≤ 8–10 mEq/24h</mark>', rescue: 'Verify 2 RNs at pump + independent glucose/BMP checks Q1–2h', cue: 'Check IV compatibility (<mark>Phenyt in NS ONLY; Blood in 0.9% NS ONLY; Nimodipine PO ONLY!</mark>)' }
    ],
    comparisonTitle: 'Master High-Alert Antidote & Rescue Reference Blueprint',
    comparisonHeaders: ['Toxic Drug / Condition', 'Signature Toxicity Cue', 'Exact Specific Antidote', 'Critical Rescue Administration Rule'],
    comparisonRows: [
      ['<mark>Opioids / Fentanyl</mark>', 'Pinpoint pupils + RR 6/min + coma', '<mark>Naloxone (Narcan)</mark>', 'Titrate slowly to restore breathing; watch <mark>2–4h re-narcotization</mark>!'],
      ['<mark>Benzodiazepines</mark>', 'Somnolence, ataxia, slow breathing', '<mark>Flumazenil</mark>', 'Risk of violent <mark>seizures</mark> in chronic benzo or TCA co-ingestion!'],
      ['<mark>Acetaminophen (Tylenol)</mark>', 'Silent early GI → RUQ pain/ALT spike at 24–72h', '<mark>N-Acetylcysteine (Mucomyst)</mark>', 'Most protective within <mark>8 hours</mark> (smells like rotten eggs PO; use IV if emesis!)'],
      ['<mark>Beta-Blocker / CCB OD</mark>', 'Refractory bradycardia 36/min + shock BP 68/40', '<mark>IV Glucagon</mark> (BB) / <mark>IV Ca++ + High-Dose Insulin</mark>', 'Glucagon activates cardiac cAMP bypassing blocked β-receptors!']
    ],
    algorithm: [
      '1. High-Alert Smart Pump Protocol: Independently verify patient, drug concentration, weight (kg), calculated rate (<mark>mL/hr</mark>), and guardrail limits with a <mark>SECOND RN</mark> before hitting Start.',
      '2. Suspected ICU Pressor/Anticoagulant Crisis: First <mark>STOP offending drug</mark> → <mark>Stabilize Airway/Breathing/Circulation</mark> → <mark>Draw STAT labs/levels</mark> → <mark>Administer Antidote</mark>.',
      '3. Chemotherapeutic Vesicant Extravasation (<mark>Doxorubicin / Vincristine</mark>): Pain/burning/erythema at IV → <mark>STOP infusion STAT</mark> → leave catheter briefly to aspirate back → notify MD for antidote (<mark>Dexrazoxane cold for anthracyclines vs Hyaluronidase warm for vinca alkaloids!</mark>).',
      '4. Never store concentrated Potassium Chloride vials in routine med cabinets—stock ONLY factory premixed bags!'
    ],
    cueCallouts: [
      'Deadly Wrong-Route Twins on Exams: <mark>NIMODIPINE</mark> capsule liquid pushed IV = instant fatal shock (PO/NG ONLY!); <mark>VINCRISTINE</mark> injected intrathecally into spine = 100% fatal neurotoxicity (<mark>IV mini-bag ONLY</mark>!).',
      'Protamine vs Vitamin K + PCC Speed: For life-threatening bleeding on Warfarin, Vitamin K takes ~6–24 hr to build clotting factors—infuse <mark>4-Factor PCC</mark> STAT alongside IV Vitamin K for immediate INR reversal!'
    ]
  }
};
