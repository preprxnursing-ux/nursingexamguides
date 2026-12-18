// Mental Health Part 2 & Geriatrics Question Bank
// Covers: mh-substance, mh-psychopharm, geriatrics-cognition, geriatrics-polypharm
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_MENTAL_GERO_2 = [
  // ==================== DOMAIN 42: mh-substance (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'mh-su-01',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Forty-eight hours after last alcohol drink, a 52-year-old man admitted for femur fracture repair develops <mark>profuse diaphoresis, coarse tremor, HR 128/min, BP 184/102, severe agitation, and terrified hallucinations of giant spiders crawling across his sheets</mark>. Identify this emergency and its primary drug rescue.',
    cues: 'Delirium Tremens (DTs) Emergency | <mark>48–72 Hr Post-Alcohol → Autonomic Storm (Tachycardia/HTN/Sweat/Fever) + Visual/Tactile Hallucinations + Seizures → IV BENZODIAZEPINES (Lorazepam/Chlordiazepoxide) + Thiamine BEFORE Glucose!</mark>',
    options: [
      { key: 'A', text: 'Benign early hangover treated with black coffee and oral ibuprofen.' },
      { key: 'B', text: '<mark>Alcohol Withdrawal Delirium (Delirium Tremens — DTs)</mark> — administer <mark>CIWA-guided IV BENZODIAZEPINES (lorazepam/diazepam/chlordiazepoxide) STAT plus IV THIAMINE (Vitamin B1) BEFORE IV dextrose</mark>!' },
      { key: 'C', text: 'Acute opioid withdrawal treated with IV naloxone.' },
      { key: 'D', text: 'Acute schizophrenia onset treated with haloperidol monotherapy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the Alcohol Withdrawal Clock cold! <mark>6–12 hr</mark>: tremor ("shakes"), insomnia, nausea, anxiety. <mark>12–48 hr</mark>: withdrawal seizures / brief tactile-visual hallucinations. <mark>48–72 hr (PEAK DANGER)</mark>: <mark>DELIRIUM TREMENS (DTs)</mark> = severe confusion, <mark>autonomic storm (high BP, HR > 120, fever, drenched sweat), terrifying visual bugs</mark>! Fatal without <mark>IV Benzodiazepines (lorazepam safer in liver cirrhosis!)</mark> + <mark>THIAMINE (Vitamin B1) BEFORE dextrose</mark> to stop <mark>Wernicke encephalopathy</mark>!',
    distractorAudit: {
      A: 'Fatal Delay: Unmedicated DTs carry up to ~15–20% mortality from arrhythmias, seizures, and hyperthermia.',
      B: 'Correct Rescue Protocol: CIWA benzodiazepines calm GABA rebound storm + thiamine pre-dextrose protects brain!',
      C: 'Wrong Substance & Drug: Alcohol DTs are lethal (unlike uncomfortable opioid withdrawal); naloxone blocks opioids, NOT alcohol!',
      D: 'Wrong Cause & Risk: Visual bugs + 48 hr post-drink = DTs; haloperidol lowers seizure threshold in alcohol withdrawal!'
    },
    masteryRule: 'Alcohol DTs (48–72 Hr) = Autonomic Storm + Visual Bugs → IV BENZODIAZEPINES (Lorazepam if Cirrhosis!) + THIAMINE BEFORE GLUCOSE!'
  },
  {
    id: 'mh-su-02',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An unconscious, malnourished man with chronic alcohol use arrives in the ED with <mark>confusion, wide-based staggering gait (ataxia), and paralyzed jerky side-to-side eye movements (nystagmus/ophthalmoplegia)</mark>, plus blood glucose <mark>48 mg/dL</mark>. Which exact order of IV injections prevents permanent <mark>Wernicke-Korsakoff brain injury</mark>?',
    cues: 'Wernicke Encephalopathy Rescue | <mark>Confusion + Ataxia + Eye Palsy = B1 Deficiency → ALWAYS Give IV THIAMINE (Vitamin B1) FIRST / IMMEDIATELY BEFORE IV D50W Glucose!</mark>',
    options: [
      { key: 'A', text: 'Push IV D50W glucose alone and hold vitamins until discharge.' },
      { key: 'B', text: '<mark>Administer IV THIAMINE (Vitamin B1) IMMEDIATELY BEFORE or concurrently prior to infusing IV dextrose (glucose)</mark>.' },
      { key: 'C', text: 'Give oral folic acid after 48 hours of dextrose infusion.' },
      { key: 'D', text: 'Administer IV flumazenil STAT.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Thiamine (B1) is a critical cofactor for brain pyruvate dehydrogenase carbohydrate metabolism! Flooding a thiamine-depleted alcoholic brain with pure IV glucose rapidly burns up residual B1 and triggers acute <mark>Wernicke hemorrhagic brainstem damage → irreversible Korsakoff psychosis (severe anterograde amnesia + confabulation!)</mark>. Always give <mark>THIAMINE FIRST before (or simultaneously prior to) IV glucose</mark>!',
    distractorAudit: {
      A: 'Brain Necrosis Trap: Pure dextrose without thiamine precipitates catastrophic acute Wernicke encephalopathy!',
      B: 'Correct Metabolic Order: IV Thiamine FIRST → Glucose!',
      C: 'Wrong Vitamin & Delay: Folic acid treats megaloblastic anemia; B1 must go BEFORE glucose.',
      D: 'Wrong Drug: Flumazenil reverses benzodiazepines and causes withdrawal seizures.'
    },
    masteryRule: 'Alcoholic Hypoglycemia / Wernicke Triad (Confusion + Ataxia + Eye Palsy) = THIAMINE (Vit B1) FIRST, THEN GLUCOSE!'
  },
  {
    id: 'mh-su-03',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>OPIOID INTOXICATION/OVERDOSE</mark> from <mark>OPIOID WITHDRAWAL</mark> in the Emergency Department:',
    cues: 'Opioid Overdose vs Withdrawal | <mark>Overdose = Pinpoint Pupils (Miosis), RR < 8, Coma → NALOXONE (Watch 30–60 Min Re-Overdose!); Withdrawal = Yawning, Rhinorrhea, Dilated Pupils, Gooseflesh, Diarrhea/Cramps → CLONIDINE / Buprenorphine</mark>',
    options: [
      { key: 'A', text: '<mark>Overdose presents with PINPOINT pupils (miosis), RR 6/min, and unresponsiveness (treat with NALOXONE and monitor closely for recurrent respiratory depression); Withdrawal presents with DILATED pupils, yawning, lacrimation, rhinorrhea, gooseflesh ("cold turkey"), muscle cramps, and diarrhea</mark>.' },
      { key: 'B', text: 'Opioid withdrawal causes grand mal seizures and death more often than alcohol withdrawal.' },
      { key: 'C', text: 'Naloxone lasts 24 hours continuously after a single spray so discharge after 15 minutes is safe.' },
      { key: 'D', text: 'Opioid overdose causes wide dilated pupils and severe hypertension.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the contrast cold: <mark>OPIOID OVERDOSE = Pinpoint Pupils + RR < 10 + Coma</mark> → <mark>NALOXONE (Narcan)</mark> (half-life only ~30–90 min vs long-acting methadone/fentanyl/oxycodone! MUST monitor ≥ 2–4 hr for <mark>RE-NARCOTIZATION / rebound arrest</mark>!). <mark>OPIOID WITHDRAWAL</mark> = miserable flu-like storm (dilated pupils, gooseflesh, yawning, tearing, diarrhea—treat with <mark>clonidine, buprenorphine, or methadone</mark>) — very uncomfortable, rarely fatal in healthy adults, UNLIKE alcohol/benzo withdrawal seizures!',
    distractorAudit: {
      A: 'Correct Match: Pinpoint/RR crash (Overdose → Naloxone + observe) vs Flu/gooseflesh/dilated (Withdrawal → Clonidine/Buprenorphine).',
      B: 'Reversed Lethality Fact: ALCOHOL and BENZO withdrawals kill via DTs/seizures; opioid withdrawal rarely kills alone.',
      C: 'Rebound Arrest Trap: Naloxone wears off in ~30–60 min while opioids linger → recurrent coma/arrest if discharged early!',
      D: 'Opposite Toxicology: Dilated pupils + HTN + tachycardia signal STIMULANTS (cocaine/methamphetamine) or anticholinergics/withdrawal!'
    },
    masteryRule: 'Opioid OD = Pinpoint Pupils + RR Crash → NALOXONE + Observe ≥ 2–4 Hr (Short Half-Life!) | Withdrawal = Dilated + Gooseflesh + Flu-Like + Diarrhea!'
  },
  {
    id: 'mh-su-04',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client recovering from Alcohol Use Disorder takes <mark>DISULFIRAM (Antabuse)</mark> daily to maintain abstinence. Which over-the-counter items trigger a violent <mark>acetaldehyde reaction (flushing, throbbing headache, projectile vomiting, hypotension, tachycardia)</mark>?',
    cues: 'Disulfiram (Antabuse) Aversion Teaching | <mark>ZERO Hidden Alcohol (Mouthwash, Cough Syrup, Vanilla Extract, Aftershave, Vinegar/Sauces) + Wait ≥ 14 Days Post-Stop!</mark>',
    options: [
      { key: 'A', text: 'Aged cheddar cheese and pepperoni pizza.' },
      { key: 'B', text: '<mark>Alcohol-containing mouthwash, liquid cough/cold elixirs, vanilla/almond cooking extracts, wine vinegar, and cologne/aftershave (even absorbed topically!)</mark>.' },
      { key: 'C', text: 'Fresh bananas and scrambled eggs.' },
      { key: 'D', text: 'Grapefruit juice and multivitamins.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the 3 Alcohol Relapse Drugs cleanly: (1) <mark>DISULFIRAM (Antabuse)</mark> blocks aldehyde dehydrogenase → ANY <mark>trace alcohol</mark> (mouthwash, NyQuil, vanilla extract, hand sanitizer, wine sauces, aftershave!) causes violent acetaldehyde sickness for up to <mark>2 weeks AFTER stopping</mark>! (2) <mark>NALTREXONE (Vivitrol)</mark> blocks opioid mu-receptors → cuts cravings/high for alcohol & opioids (check <mark>LFTs</mark> + MUST be <mark>opioid-free 7–10 days</mark> or precipitates violent withdrawal!). (3) <mark>ACAMPROSATE</mark> cuts post-withdrawal cravings safely in <mark>liver disease</mark> (cleared by <mark>KIDNEYS</mark>—check Cr!).',
    distractorAudit: {
      A: 'Wrong Mechanism: Aged cheese/tyramine triggers hypertensive crisis with MAOIs, NOT Antabuse!',
      B: 'Correct Hidden Alcohol Traps: Antabuse reacts violently to alcohol in cough syrups, mouthwash, extracts, and topical lotions.',
      C: 'Safe Food: Zero ethanol.',
      D: 'Wrong Enzyme Trap: Grapefruit impacts statins/CCBs/buspirone, not Antabuse aldehyde dehydrogenase.'
    },
    masteryRule: 'Alcohol Maintenance Meds: Disulfiram = NO Mouthwash/Cough Syrup/Extracts (14 Days!) | Naltrexone = Check LFTs & Opioid-Free! | Acamprosate = Safe In Liver Failure (Renal Check)!'
  },
  {
    id: 'mh-su-05',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 29-year-old arrives in the ED after bingeing <mark>cocaine / methamphetamine</mark> with <mark>BP 206/118 mmHg, HR 146/min, chest tightness, wide dilated pupils, temp 102.4°F, and paranoia</mark>. Which antihypertensive class is <mark>AVOIDED (contraindicated)</mark> in acute cocaine chest pain/HTN?',
    cues: 'Cocaine / Stimulant Emergency Trap | <mark>Treat With IV BENZODIAZEPINES First (+ Cooling/Nitro/Alpha Block); AVOID Pure Non-Selective Beta-Blockers ("Unopposed Alpha Vasoconstriction")!</mark>',
    options: [
      { key: 'A', text: 'IV Lorazepam (benzodiazepine) to reduce CNS catecholamine drive.' },
      { key: 'B', text: '<mark>Pure BETA-BLOCKERS (e.g., propranolol/metoprolol monotherapy) — blocking beta-2 vasodilation leaves alpha-1 coronary/systemic vasoconstriction UNOPPOSED, worsening hypertension and myocardial ischemia!</mark>' },
      { key: 'C', text: 'Active external cooling blankets and IV hydration.' },
      { key: 'D', text: '12-lead ECG and serial cardiac troponins.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic high-level pharmacology test trap! In <mark>cocaine/amphetamine toxicity</mark>, catecholamines flood both alpha and beta receptors. First-line treatment = <mark>IV BENZODIAZEPINES (lorazepam/diazepam)</mark> (calms sympathetic surge, lowers HR/BP, stops seizures!) + nitroglycerin/phentolamine if needed. <mark>NEVER give pure beta-blockers like propranolol</mark> (causes <mark>unopposed alpha-1 coronary vasospasm</mark> → worse MI/HTN)!',
    distractorAudit: {
      A: 'Correct First-Line Treatment: IV benzos lower sympathetic drive, HR, BP, and seizures simultaneously.',
      B: 'Correct Contraindicated Trap: Unopposed alpha-adrenergic vasospasm worsens coronary spasm and HTN.',
      C: 'Correct Supportive Care: Cocaine hyperthermia & rhabdomyolysis need cooling and IVF.',
      D: 'Correct Cardiac Screen: Cocaine causes acute vasospastic STEMI even in 20-year-olds!'
    },
    masteryRule: 'Cocaine Overdose = Dilated Pupils + HTN + Tachycardia + Chest Pain → IV BENZOS First-Line! NO Pure Beta-Blockers (Unopposed Alpha Spasm)!'
  },
  {
    id: 'mh-su-06',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pregnancy & neonatal medication choice</mark> is gold-standard for <mark>opioid use disorder (OUD) during pregnancy</mark> to prevent fetal hypoxia/stillbirth from sudden maternal withdrawal?',
    cues: 'Pregnancy OUD Care | <mark>Maintained on METHADONE or BUPRENORPHINE (Never Cold-Turkey Detox During Pregnancy!); Monitor Infant With Finnegan Score for Neonatal Abstinence Syndrome (NAS)</mark>',
    options: [
      { key: 'A', text: 'Abrupt cold-turkey opioid detoxification at 24 weeks gestation.' },
      { key: 'B', text: '<mark>Maintenance therapy with METHADONE or BUPRENORPHINE throughout pregnancy (NEVER abrupt withdrawal, which causes placental abruption/fetal death) and screen newborn for Neonatal Abstinence Syndrome (NAS)</mark>.' },
      { key: 'C', text: 'Repeated high-dose IV naloxone shots weekly during pregnancy.' },
      { key: 'D', text: 'Discharge the newborn after 12 hours without observation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Abrupt maternal opioid withdrawal causes violent uterine contractions, fetal hypoxia, meconium aspiration, and fetal demise! Standard care = <mark>Methadone or Buprenorphine maintenance</mark> throughout pregnancy, plus <mark>5–7 days inpatient newborn observation (Finnegan NAS score)</mark> for high-pitched shrill cry, frantic fist-sucking, sneezing, vomiting/diarrhea, and tremors (treated with swaddling, low lights, and oral morphine/methadone taper if high Finnegan!).',
    distractorAudit: {
      A: 'Fetal Death Trap: Acute maternal opioid withdrawal triggers fetal distress, preterm labor, and stillbirth!',
      B: 'Correct Maternal/Neonatal Standard: Methadone/buprenorphine maintenance + newborn NAS Finnegan monitoring.',
      C: 'Fetal Distress Error: Naloxone precipitates violent fetal withdrawal instantly.',
      D: 'Missed NAS Window: Methadone NAS often peaks 48–96+ hours post-birth!'
    },
    masteryRule: 'Pregnant OUD = Maintain on Methadone or Buprenorphine (NEVER Cold-Turkey!) → Newborn NAS = Swaddle Tight, Quiet Dark Room, Finnegan Scoring!'
  },
  {
    id: 'mh-su-07',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Before starting <mark>BUPRENORPHINE (Subutex/Suboxone)</mark> induction in a person using daily heroin or oxycodone, why MUST the nurse wait until <mark>mild-to-moderate withdrawal symptoms (COWS score ≥ 8–12)</mark> appear?',
    cues: 'Buprenorphine Precipitated Withdrawal Trap | <mark>Partial Agonist With Huge Receptor Affinity Strips Full Agonists Off Mu-Receptors → Wait For Mild-Mod Withdrawal Before Dose 1!</mark>',
    options: [
      { key: 'A', text: 'So the medication tastes sweeter.' },
      { key: 'B', text: '<mark>Because buprenorphine is a high-affinity partial agonist — giving it while full opioids still occupy receptors kicks them off abruptly and triggers violent PRECIPITATED WITHDRAWAL</mark>.' },
      { key: 'C', text: 'Because buprenorphine only absorbs into an empty stomach during fever.' },
      { key: 'D', text: 'To prevent naloxone-induced hypertension.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Suboxone (<mark>Buprenorphine + Naloxone</mark>): <mark>Buprenorphine</mark> grips mu-opioid receptors far tighter than heroin/oxycodone, yet only partially activates them. Giving it too early (while intoxicated!) rips full agonists off → <mark>agonizing precipitated withdrawal</mark>! Also teach: dissolve sublingual film cleanly (naloxone stays inactive sublingually—it ONLY triggers withdrawal if someone crushes/injects the film IV!).',
    distractorAudit: {
      A: 'Nonsense.',
      B: 'Correct Receptor Mechanism: Wait until mild-moderate withdrawal (yawning, sweating, dilated pupils) before first sublingual buprenorphine dose!',
      C: 'Wrong Rationale: Sublingual films absorb directly across oral mucosa regardless of fever.',
      D: 'Wrong Mechanism: Naloxone in Suboxone acts as an IV-abuse deterrent, poorly absorbed sublingually.'
    },
    masteryRule: 'Buprenorphine (Suboxone) = Dissolve Under Tongue + Wait For Mild-Mod Withdrawal First (Or Precipitates Violent Withdrawal)!'
  },
  {
    id: 'mh-su-08',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with Alcohol Use Disorder admitted to the medical unit shows a <mark>CIWA-Ar score of 18</mark> (nausea, drenching sweat, constant visible tremor, anxiety 6/7). Which clinical action aligns with <mark>symptom-triggered CIWA-Ar management</mark>?',
    cues: 'CIWA-Ar Alcohol Protocol | <mark>CIWA ≥ 8–10 Mild-Mod; ≥ 15 Severe (High Seizure/DT Risk!) → Give Protocol Benzodiazepine STAT & Reassess Q1H</mark>',
    options: [
      { key: 'A', text: 'Reassess again in 12 hours without giving sedatives.' },
      { key: 'B', text: '<mark>Administer prescribed symptom-triggered benzodiazepine immediately (e.g., IV/PO lorazepam or chlordiazepoxide), institute seizure/fall precautions, and reassess CIWA-Ar in 1 hour</mark>.' },
      { key: 'C', text: 'Tell the client to drink two cups of strong black coffee to sober up.' },
      { key: 'D', text: 'Administer oral naltrexone immediately to stop shaking.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>CIWA-Ar ≥ 15 = SEVERE withdrawal</mark> on the verge of seizures and DTs! Symptom-triggered benzodiazepines titrated hourly cut total sedation needed and prevent respiratory complications while eliminating seizure progression. Give <mark>Thiamine + Folate + Multivitamin ("banana bag")</mark> too!',
    distractorAudit: {
      A: 'Seizure Delay: Leaving CIWA 18 unmedicated for 12 hours risks status epilepticus and DTs.',
      B: 'Correct CIWA Protocol: Immediate symptom-triggered benzo + seizure safety + 1-hr rescore.',
      C: 'Wrong Intervention: Caffeine accelerates tachycardia, tremor, and seizure risk!',
      D: 'Wrong Phase: Naltrexone supports chronic relapse prevention AFTER detox, NOT acute shaking withdrawal!'
    },
    masteryRule: 'CIWA-Ar Score ≥ 15 = Severe Withdrawal → Protocol Benzodiazepine STAT + Seizure Safety + Q1H Rescore!'
  },
  {
    id: 'mh-su-09',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>smoking cessation agent</mark> carries alerts for <mark>vivid dreams, neuropsychiatric mood shifts/suicidal ideation, and nausea</mark> (take after eating with full glass of water), vs <mark>bupropion (Zyban)</mark> which lowers seizure threshold?',
    cues: 'Nicotine Cessation Pharm | <mark>Varenicline (Chantix) = Partial Nicotinic Agonist (Vivid Dreams/Mood Watch/Nausea); Bupropion = NO Seizures/Eating Disorders!</mark>',
    options: [
      { key: 'A', text: '<mark>Varenicline (Chantix)</mark> — partial nicotinic agonist requiring mood/suicidality monitoring and taking with food/water for nausea.' },
      { key: 'B', text: 'Clozapine.' },
      { key: 'C', text: 'Flumazenil.' },
      { key: 'D', text: 'Acamprosate.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the Big 3 smoking cessation options: (1) <mark>Nicotine Replacement (patch/gum/lozenge)</mark> — take patch off at night if <mark>vivid insomnia dreams</mark>; rotate skin site; <mark>gum = "chew and park" (no acidic soda/coffee 15 min prior!)</mark>. (2) <mark>Bupropion (Zyban/Wellbutrin)</mark> — NO in <mark>seizure disorder or bulimia/anorexia</mark>! (3) <mark>Varenicline (Chantix)</mark> — take after meals with full water; watch vivid dreams & mood swings!',
    distractorAudit: {
      A: 'Correct Drug Match: Varenicline matches partial nicotinic agonist + vivid dreams/mood check + post-meal nausea tip.',
      B: 'Wrong Indication: Antipsychotic.',
      C: 'Wrong Indication: Benzo antidote.',
      D: 'Wrong Substance: Alcohol craving medication.'
    },
    masteryRule: 'Smoking Meds: Nicotine Gum = Chew-and-Park (No Coffee/Soda 15 Min!) | Bupropion = NO Seizures/Eating Disorders | Varenicline = Mood + With Food!'
  },
  {
    id: 'mh-su-10',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which behavioral sign by an adolescent using <mark>inhalants ("huffing" spray paint / glue / nitrous oxide)</mark> vs <mark>PCP ("angel dust")</mark> alerts the ED nurse to <mark>immediate violent physical pain-insensitivity and nystagmus</mark>?',
    cues: 'Club & Street Toxidromes | <mark>PCP = Superhuman Strength, Violent Belligerence, Vertical/Horizontal NYSTAGMUS, High Pain Tolerance; Inhalants = Paint Rash Around Nose/Mouth + Arrhythmias ("Sudden Sniffing Death")</mark>',
    options: [
      { key: 'A', text: '<mark>Phencyclidine (PCP) intoxication — presents with extreme rage/psychosis, horizontal & vertical NYSTAGMUS, superhuman strength, anesthesia to pain, and hyperthermia (use calm low-stimulus safety + benzos, NEVER try verbal debate/crowding!)</mark>.' },
      { key: 'B', text: 'Simple cannabis intoxication.' },
      { key: 'C', text: 'Heroin pin-point overdose.' },
      { key: 'D', text: 'Nicotine gum overdose.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Classic ER toxicology pearls: <mark>PCP</mark> = bizarre vertical/horizontal <mark>nystagmus + belligerent violence + painless super-strength</mark> → <mark>NEVER leave alone, minimal stimulation ("talk-down" fails on PCP—give IV benzos & monitor rhabdomyolysis/airway!)</mark>. <mark>Inhalants ("huffing")</mark> = metallic/paint odor, mouth-nose rash, sudden lethal <mark>ventricular arrhythmia ("sudden sniffing death")</mark>!',
    distractorAudit: {
      A: 'Correct Toxidrome: PCP = nystagmus + pain insensitivity + violent agitation.',
      B: 'Wrong Profile: Cannabis causes conjunctival injection (red eyes), tachycardia, slowed time, appetite ("munchies").',
      C: 'Opposite CNS State: Heroin causes limp sedation & pinpoint pupils.',
      D: 'Unrelated.'
    },
    masteryRule: 'PCP = Nystagmus + Violent Rage + Zero Pain Perception → Low Stimuli + IV Benzos (Watch Rhabdo)! Inhalants = Perioral Rash + Sudden Arrhythmia!'
  },
  {
    id: 'mh-su-11',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>motivational interviewing nurse statement</mark> represents the <mark>CONTEMPLATION or PREPARATION stage</mark> of Transtheoretical Change rather than confrontational lecturing in a substance-use clinic?',
    cues: 'Motivational Interviewing & Stages of Change | <mark>Precontemplation (Not Thinking) → Contemplation (Ambivalent Pros/Cons) → Preparation (Making Concrete Date/Plan) → Action → Maintenance → Relapse Normalization</mark>',
    options: [
      { key: 'A', text: '"Look at your liver tests—if you take one more drink you’re clearly going to die by age 40!"' },
      { key: 'B', text: '<mark>"On one hand drinking helps you relax after work, and on the other hand you’re worried about losing custody of your kids. How do you see those two sides balancing right now?"</mark>' },
      { key: 'C', text: '"Why don’t you have enough willpower to stop drinking today?"' },
      { key: 'D', text: '"Since you relapsed last Saturday after 4 months sober, your entire recovery failed and we have to start from scratch."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Motivational Interviewing (MI) <mark>rolls with resistance</mark>, expresses empathy, and <mark>develops discrepancy</mark> softly ("On one hand... on the other hand...") so the <mark>CLIENT voices their own reasons for change</mark>! Relapse is treated non-judgmentally as a common <mark>learning checkpoint</mark>—never "starting at zero" failure!',
    distractorAudit: {
      A: 'Confrontational Resistance Trap: Fear-mongering/lecturing entrenches denial.',
      B: 'Correct MI Technique: Mirrors ambivalence gently to elicit client-driven motivation in Contemplation stage.',
      C: 'Blaming/Judgmental: "Why lack willpower?" triggers shame & dropout.',
      D: 'Demoralizing Relapse Error: Relapse is part of chronic recovery learning, NOT total failure.'
    },
    masteryRule: 'Motivational Interviewing = Roll With Resistance + Reflect Ambivalence ("On One Hand... On Other Hand...") + Normalize Relapse Recovery Learning!'
  },
  {
    id: 'mh-su-12',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>impaired-colleague suspicion action</mark> protects patients safely while following nursing ethics & legal chain-of-command?',
    cues: 'Impaired Nurse / Chemical Diversion Law | <mark>Document Objective Facts Privately & Report Immediately to Nurse Manager/Supervisor (NEVER Confront Alone or Hide/Cover Shifts!)</mark>',
    options: [
      { key: 'A', text: 'Confront the coworker angrily at the nurses’ station and take over all their morphine pulls quietly without telling management so they don’t lose their job.' },
      { key: 'B', text: '<mark>Protect patient safety immediately, document objective factual observations (slurred speech, narcotic waste discrepancies, sleeping on shift), and report privately up the chain of command to the Nurse Manager / Charge RN</mark>.' },
      { key: 'C', text: 'Ignore it unless a patient is visibly injured by a wrong dose.' },
      { key: 'D', text: 'Tell the rest of the staff in the breakroom to watch them closely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Every state nurse practice act requires <mark>immediate factual reporting to the supervisor/manager (never enabling by covering shifts/charting, and never spreading gossip or confronting unsafely alone)</mark>. Peer assistance/diversion programs rehabilitate impaired nurses safely AFTER patient protection comes first!',
    distractorAudit: {
      A: 'Enabling Hazard: Covering shifts privately leaves patients dangerously exposed and falsifies accountability.',
      B: 'Correct Legal Standard: Objective documentation + immediate private supervisory escalation.',
      C: 'Negligence: Waiting for patient harm violates licensure duty to protect.',
      D: 'Breakroom Gossip: Breaches professionalism without activating safe patient intervention.'
    },
    masteryRule: 'Impaired Colleague = NEVER Cover Up or Gossip → Document Objective Cues + Report Immediately to Nurse Manager / Supervisor!'
  },
  {
    id: 'mh-su-13',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A client with chronic cirrhosis and alcohol dependence is started on <mark>ACAMPROSATE (Campral)</mark> vs <mark>NALTREXONE (Vivitrol)</mark> for maintenance abstinence. Which pre-medication check distinguishes them safely?',
    cues: 'Acamprosate vs Naltrexone Organ Check | <mark>Naltrexone = Check LFTs (Hepatotoxic!) & Ensure 7–10 Days Opioid-Free! Acamprosate = Safe in Liver Cirrhosis, Check RENAL Cr (Renally Cleared!)</mark>',
    options: [
      { key: 'A', text: '<mark>Acamprosate is safe in liver cirrhosis but requires baseline RENAL function check (contraindicated if CrCl ≤ 30 mL/min); Naltrexone requires baseline LIVER enzymes (LFTs) and must NOT be given to anyone currently taking opioids</mark>.' },
      { key: 'B', text: 'Naltrexone prevents opioid withdrawal if given alongside morphine.' },
      { key: 'C', text: 'Acamprosate triggers severe vomiting with mouthwash.' },
      { key: 'D', text: 'Both require weekly ANC white blood cell checks.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Nail the organ rule cleanly: <mark>Naltrexone</mark> blocks opioids (precipitates withdrawal if ANY opioids on board!) + liver metabolized (watch <mark>hepatotoxicity/LFTs</mark>). <mark>Acamprosate</mark> spares the liver completely (great in alcoholic cirrhosis!) and is cleared 100% by the <mark>kidneys (hold in severe CKD)</mark>!',
    distractorAudit: {
      A: 'Correct Organ Match: Acamprosate = Renal check (liver-safe); Naltrexone = Liver check + zero opioids!',
      B: 'Violent Precipitated Withdrawal Trap: Naltrexone knocks morphine off receptors causing agonizing withdrawal!',
      C: 'Wrong Med: Disulfiram (Antabuse) reacts with mouthwash, NOT acamprosate.',
      D: 'Wrong Med: Weekly ANC applies to clozapine, not alcohol maintenance meds.'
    },
    masteryRule: 'Alcohol Recovery Pair: Liver Cirrhosis Patient → Use ACAMPROSATE (Check Kidneys!) | Naltrexone → Check LFTs & Must Be 7–10 Days Opioid-Free!'
  },
  {
    id: 'mh-su-14',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>electrolyte deficiency</mark> MUST be corrected alongside thiamine during acute <mark>alcohol withdrawal</mark> to stop refractory arrhythmias (<mark>torsades de pointes</mark>) and seizures?',
    cues: 'Alcohol Electrolyte Triad | <mark>HYPOMAGNESEMIA (Cannot Fix K+ Without Mg++!) + Hypokalemia + Hypophosphatemia</mark>',
    options: [
      { key: 'A', text: '<mark>Hypomagnesemia (Mg++ < 1.5 mEq/L) and Hypokalemia — replace MAGNESIUM alongside potassium or K+ wasting continues</mark>.' },
      { key: 'B', text: 'Severe hypercalcemia from dairy overconsumption.' },
      { key: 'C', text: 'Hypernatremia > 165 mEq/L.' },
      { key: 'D', text: 'Elevated serum iron.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Alcohol acts directly on renal tubules to waste <mark>MAGNESIUM (Mg++) and POTASSIUM (K+)</mark>, and chronic malnutrition drops <mark>Phosphate</mark>! Crucially, <mark>low Mg++ prevents renal potassium retention AND causes torsades de pointes + irritability/seizures</mark>—always check and replace Mg++!',
    distractorAudit: {
      A: 'Correct Electrolyte Priority: Mg++ + K+ depletion drives seizures and arrhythmias in alcohol withdrawal.',
      B: 'Wrong Electrolyte: Alcoholics are typically hypocalcemic/hypomagnesemic.',
      C: 'Rare/Wrong Primary Pattern: Hyponatremia ("beer potomania") is far more common.',
      D: 'Unrelated.'
    },
    masteryRule: 'Alcohol Withdrawal Labs = Low Thiamine (B1) + Low MAGNESIUM + Low K+ + Low Phosphate! Always Fix Mg++ Before K+ Will Stick!'
  },
  {
    id: 'mh-su-15',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>codependency and enabling behaviors</mark> asks the psychiatric nurse, "<mark>Should I keep calling my husband’s boss with fake flu excuses whenever he’s hungover so he keeps his paycheck?</mark>" How does the nurse guide the spouse?',
    cues: 'Codependency & Enabling Recovery | <mark>Support Boundaries, Let User Face Natural Consequences, Refer Spouse to Al-Anon</mark>',
    options: [
      { key: 'A', text: '"Yes, protecting his job avoids conflict at home and helps him stay calm."' },
      { key: 'B', text: '<mark>"Calling in sick shields him from seeing the real consequences of drinking and keeps the cycle going. Let’s talk about healthy boundaries for you and connecting with Al-Anon support."</mark>' },
      { key: 'C', text: '"Hide all his car keys in the freezer and lock him inside the basement."' },
      { key: 'D', text: '"Pour all his vodka bottles down the sink while screaming so he realizes you care."' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Enabling</mark> removes natural painful consequences that motivate recovery (covering shifts, paying DUI bail, calling in sick)! Encourage healthy boundaries + self-care via <mark>Al-Anon / Nar-Anon</mark> while avoiding ineffective confrontation or nagging.',
    distractorAudit: {
      A: 'Enabling Trap: Shields the addict from hitting accountability.',
      B: 'Correct Family Teaching: Explains enabling loop calmly + builds boundaries + Al-Anon referral.',
      C: 'Unsafe Illegal Action: False imprisonment escalates domestic volatility.',
      D: 'Ineffective Power Struggle: Pouring out alcohol without internal motivation fuels covert drinking.'
    },
    masteryRule: 'Stop Enabling = Stop Shielding Natural Consequences (Fake Sick Calls / Bailing Out) + Refer Family to Al-Anon!'
  },
  {
    id: 'mh-su-16',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>herbal supplement warning</mark> must a nurse check when a recovering depressive client mentions taking <mark>St. John’s Wort</mark> alongside prescribed <mark>citalopram</mark>?',
    cues: 'Herbal Drug Interaction Alert | <mark>St. John’s Wort + SSRI = Fatal SEROTONIN SYNDROME + Induced CYP450 Failure of Birth Control/Warfarin/Cyclosporine</mark>',
    options: [
      { key: 'A', text: 'Mild harmless relaxation with zero interactions.' },
      { key: 'B', text: '<mark>Life-threatening SEROTONIN SYNDROME (clonus, fever, diaphoresis, agitation) PLUS potent CYP450 induction causing oral contraceptive/warfarin failure</mark>.' },
      { key: 'C', text: 'Profound bradycardia and hypothermia.' },
      { key: 'D', text: 'Immediate pinpoint opioid arrest.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>St. John’s Wort</mark> is #1 herbal trap on nursing boards: (1) raises serotonin → lethal <mark>Serotonin Syndrome</mark> with SSRIs/SNRIs/MAOIs/tramadol/triptans! (2) Strongly induces CYP450 → causes <mark>birth control pills, warfarin, digoxin, and transplant immunosuppressants to FAIL</mark>!',
    distractorAudit: {
      A: 'Dangerous Herbal Myth: "Natural" does NOT mean interaction-free!',
      B: 'Correct Dual Alert: Serotonin Syndrome + CYP450 breakdown of contraceptives/anticoagulants.',
      C: 'Opposite Vital Signs: Serotonin excess causes tachycardia & hyperthermia.',
      D: 'Wrong Class: Not an opioid.'
    },
    masteryRule: 'St. John’s Wort Warning = Serotonin Syndrome With SSRIs + Fails Birth Control & Warfarin (CYP Inducer)!'
  },
  {
    id: 'mh-su-17',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'During outpatient follow-up 1 hour after receiving an <mark>intramuscular naloxone rescue</mark> for fentanyl-laced heroin overdose in a community clinic, the patient insists he feels totally fine and demands to go home now. What is the nurse’s safest guidance?',
    cues: 'Post-Naloxone Re-Narcotization Window | <mark>Naloxone Wears Off in 30–90 Min While Fentanyl/Methadone Last Hours → MUST Stay Observed at ED ≥ 2–4 Hr!</mark>',
    options: [
      { key: 'A', text: 'Let him walk out alone because he looks alert at 15 minutes.' },
      { key: 'B', text: '<mark>Explain clearly that naloxone wears off in ~30–90 minutes while opioids remain active far longer, placing him at lethal risk of falling back into respiratory arrest without 2–4 hours ED monitoring</mark>.' },
      { key: 'C', text: 'Suggest taking extra oral oxycodone tonight to smooth out rebound discomfort.' },
      { key: 'D', text: 'Tell him one naloxone dose permanently protects him from fentanyl for 48 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Short half-life (<mark>30–90 minutes</mark>) of naloxone means patients revived from fentanyl/methadone/extended-release oxycodone routinely lapse straight back into <mark>fatal apnea ("re-narcotization")</mark> once naloxone clears! Continuous pulse ox + capnography for several hours is mandatory.',
    distractorAudit: {
      A: 'Rebound Arrest Trap: Early discharge leads to fatal unattended hypoxia once naloxone wears off.',
      B: 'Correct Patient Safety Counseling: Clear half-life warning ensures ED observation.',
      C: 'Fatal Poisoning: Adding opioids spikes rebound respiratory collapse.',
      D: 'False Duration: Protection ends in under ~1–1.5 hr.'
    },
    masteryRule: 'Naloxone Half-Life = Short (~30–90 Min)! Watch For Rebound Respiratory Arrest Over Next 2–4 Hr!'
  },
  {
    id: 'mh-su-18',
    domains: ['mh-substance'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which hospitalized substance-withdrawal client represents the <mark>HIGHEST acute emergency requiring immediate bedside intervention</mark>?',
    cues: 'Withdrawal Triage Hierarchy | <mark>Alcohol/Benzo DTs (Fever, Confusion, Autonomic Storm, Seizures) Outrank Uncomfortable Opioid Flu Withdrawal</mark>',
    options: [
      { key: 'A', text: 'A client withdrawing from oxycodone reporting nasal congestion, yawning, goosebumps, and mild stomach cramps (VS normal).' },
      { key: 'B', text: '<mark>A client 60 hours post-alcohol intake with temperature 102.2°F, HR 138/min, BP 190/104, soaked sheets, and shouting at invisible snakes on the wall</mark>.' },
      { key: 'C', text: 'A client on nicotine patches day 2 craving a cigarette.' },
      { key: 'D', text: 'A cannabis cessation client reporting mild irritability and vivid dreams.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Uncomfortable opioid "flu" (<mark>Option A</mark>) rarely kills—whereas <mark>Delirium Tremens (fever + autonomic tachycardia/HTN + visual snakes + 60 hr post-drink)</mark> carries lethal seizure, hyperthermia, and cardiovascular collapse risk unless treated immediately with <mark>IV benzodiazepines</mark>!',
    distractorAudit: {
      A: 'Moderate Discomfort Only: Stable vitals, non-lethal opioid withdrawal symptoms.',
      B: 'Correct #1 Emergency: Full-blown Delirium Tremens (DTs) autonomic storm!',
      C: 'Routine Counseling: Expected mild craving.',
      D: 'Benign Withdrawal: Non-emergent insomnia/irritability.'
    },
    masteryRule: 'Withdrawal Acuity Rule: Alcohol & Benzodiazepine Withdrawal Kill (Seizures/DTs) — Opioid Withdrawal Is Miserable But Rarely Fatal!'
  },
  {
    id: 'mh-su-19',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which clinical signs belong to <mark>OPIOID WITHDRAWAL</mark> (versus overdose) measured on the Clinical Opiate Withdrawal Scale (COWS)? <mark>Select all that apply.</mark>',
    cues: 'Opioid Withdrawal Storm | <mark>Dilated Pupils (Mydriasis), Yawning, Rhinorrhea/Lacrimation, Piloerection ("Gooseflesh"), GI Cramps/Diarrhea, Joint Aches</mark>',
    options: [
      { key: 'A', text: '<mark>Dilated pupils (mydriasis) and photophobia</mark>.' },
      { key: 'B', text: '<mark>Frequent yawning, runny nose (rhinorrhea), and watery tearing eyes (lacrimation)</mark>.' },
      { key: 'C', text: '<mark>Piloerection ("goosebumps / cold turkey skin") and profuse sweating</mark>.' },
      { key: 'D', text: '<mark>Abdominal cramping, nausea/vomiting, watery diarrhea, and deep bone/muscle aches</mark>.' },
      { key: 'E', text: 'Pinpoint pupils (1 mm) with respiratory rate 6/min.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Opioid withdrawal presents like the <mark>"wet flu from head to toe"</mark>: runny eyes/nose, yawning, goosebumps, dilated pupils, sweating, bone aches, vomiting/diarrhea! Pinpoint pupils + RR 6 (Option E) is <mark>OVERDOSE</mark>!',
    distractorAudit: {
      A: 'Withdrawal Sign: Rebound sympathetic pupil dilation.',
      B: 'Withdrawal Sign: Hyperactive autonomic tearing/yawning/rhinorrhea.',
      C: 'Withdrawal Sign: Piloerection + diaphoresis.',
      D: 'Withdrawal Sign: Rebound gut hypermotility + bone aches.',
      E: 'Overdose Trap: Pinpoint pupils + respiratory depression = OVERDOSE!'
    },
    masteryRule: 'Opioid Withdrawal = Wet Flu + Dilated Pupils + Goosebumps + Diarrhea! Opioid Overdose = Pinpoint Pupils + Coma + RR < 8!'
  },
  {
    id: 'mh-su-20',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>essential nursing interventions belong in the ACUTE ALCOHOL WITHDRAWAL / DTs protocol</mark>? <mark>Select all that apply.</mark>',
    cues: 'Acute Alcohol Detox Bundle | <mark>CIWA-Guided IV/PO Benzos, IV Thiamine Before Glucose, Magnesium/K+/Folate Replacement, Calm Dim Environment, Seizure Precautions</mark>',
    options: [
      { key: 'A', text: '<mark>Titrate symptom-triggered benzodiazepines (lorazepam/chlordiazepoxide) using frequent CIWA-Ar checks</mark>.' },
      { key: 'B', text: '<mark>Administer IV THIAMINE (Vitamin B1) BEFORE giving any IV dextrose/glucose infusions</mark>.' },
      { key: 'C', text: '<mark>Check and replace Magnesium, Potassium, Phosphate, and Folate levels</mark>.' },
      { key: 'D', text: '<mark>Maintain padded bedrails, suction readiness, calm low lighting, and quiet reassurance (never reinforce visual hallucinations)</mark>.' },
      { key: 'E', text: 'Give oral disulfiram (Antabuse) immediately at admission to dry out blood ethanol faster.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember: <mark>NEVER give Disulfiram (Antabuse) until blood alcohol is 0 and client has been completely alcohol-free ≥ 12–24+ hours</mark>—giving Antabuse to an intoxicated/withdrawing patient triggers severe acetaldehyde shock!',
    distractorAudit: {
      A: 'Correct Standard: Symptom-triggered benzos prevent DTs/seizures.',
      B: 'Correct Standard: Thiamine pre-glucose halts Wernicke brain necrosis.',
      C: 'Correct Standard: Electrolyte replenishment prevents torsades/weakness.',
      D: 'Correct Standard: Safe seizure milieu & calm reality grounding.',
      E: 'Fatal Trigger Error: Giving Antabuse while alcohol remains in blood causes severe vomiting/hypotensive shock!'
    },
    masteryRule: 'Alcohol Detox Bundle: CIWA Benzos + Thiamine BEFORE Dextrose + Mg/K+/Phos + Seizure Safety! (Zero Antabuse Until Sober & Abstinent!)'
  },
  {
    id: 'mh-su-21',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medications are properly matched to their substance-use indication</mark>? <mark>Select all that apply.</mark>',
    cues: 'Addiction Pharmacotherapy Matrix | <mark>Naloxone (Opioid OD) | Methadone/Buprenorphine (Opioid Maintenance) | Naltrexone (Alcohol/Opioid Craving) | Chlordiazepoxide (Alcohol Withdrawal) | Varenicline (Tobacco)</mark>',
    options: [
      { key: 'A', text: '<mark>Chlordiazepoxide / Lorazepam → prevent seizures & DTs during acute alcohol withdrawal</mark>.' },
      { key: 'B', text: '<mark>Naltrexone → reduce alcohol cravings/euphoria or block opioid relapse (ONLY after ≥ 7–10 days opioid-free + normal LFTs)</mark>.' },
      { key: 'C', text: '<mark>Clonidine → blunt sympathetic sweating/tachycardia/GI anxiety during opioid withdrawal</mark>.' },
      { key: 'D', text: '<mark>Varenicline / Nicotine Patch → smoking cessation support</mark>.' },
      { key: 'E', text: 'Disulfiram → immediate emergency antidote for fentanyl respiratory depression.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clean matrix across alcohol, opioids, and nicotine! Note E reverses the opioid overdose antidote (<mark>Naloxone</mark>, NOT Disulfiram).',
    distractorAudit: {
      A: 'Exact Match: Benzos stabilize alcohol GABA withdrawal.',
      B: 'Exact Match: Naltrexone cuts alcohol reward & blocks opioids post-detox.',
      C: 'Exact Match: Alpha-2 agonist calms opioid autonomic storm (check BP/HR before!).',
      D: 'Exact Match: Standard smoking cessation therapies.',
      E: 'Wrong Antidote: Naloxone rescues fentanyl OD; Disulfiram blocks alcohol aldehyde metabolism.'
    },
    masteryRule: 'Addiction Meds: Alcohol Detox = Benzos | Alcohol Maintenance = Disulfiram / Naltrexone / Acamprosate | Opioid OD = Naloxone | Opioid Detox = Clonidine/Buprenorphine!'
  },
  {
    id: 'mh-su-22',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>findings identify STIMULANT (Cocaine / Methamphetamine) OVERDOSE</mark> versus CNS depressant toxicity? <mark>Select all that apply.</mark>',
    cues: 'Stimulant Sympathomimetic Toxidrome | <mark>Dilated Pupils, Severe Hypertension, Tachycardia, Hyperthermia, Agitation/Paranoia, Coronary Vasospasm/Seizures</mark>',
    options: [
      { key: 'A', text: '<mark>Widely dilated pupils (mydriasis) and intense chest pain from coronary vasospasm</mark>.' },
      { key: 'B', text: '<mark>Severe hypertension (e.g., 210/116 mmHg) and marked sinus tachycardia (144/min)</mark>.' },
      { key: 'C', text: '<mark>Hyperthermia (103°F), profuse sweating, paranoia, and tactile "cocaine bugs" formication</mark>.' },
      { key: 'D', text: '<mark>Seizure risk and rhabdomyolysis from extreme neuromuscular excitation</mark>.' },
      { key: 'E', text: 'Pinpoint pupils, RR 6/min, bradycardia 44/min, and flaccid coma.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Sympathomimetic catecholamine surge lights up everything upward: <mark>BP UP, HR UP, Temp UP, Pupils WIDE, Chest Spasm, Paranoia, Seizures</mark>! Option E describes CNS/opioid depression.',
    distractorAudit: {
      A: 'Stimulant Toxidrome: Alpha/beta vasospasm + mydriasis.',
      B: 'Stimulant Toxidrome: Extreme HTN & tachycardia.',
      C: 'Stimulant Toxidrome: Hyperthermia + paranoia/formication.',
      D: 'Stimulant Toxidrome: Status epilepticus & muscle breakdown.',
      E: 'Depressant Trap: Opioid overdose.'
    },
    masteryRule: 'Stimulant Overdose = Everything UP (BP, HR, Temp, Pupils Wide, Psychosis/Seizures) → Cool + IV Benzos (NO Pure Beta-Blockers)!'
  },
  {
    id: 'mh-su-23',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>evidence-based nursing care steps comfort a newborn experiencing NEONATAL ABSTINENCE SYNDROME (NAS)</mark> while reducing neuro-excitability? <mark>Select all that apply.</mark>',
    cues: 'Neonatal Abstinence Syndrome (NAS) | <mark>Tight Swaddling/Skin-to-Skin, Dim Quiet Environment, Small Frequent High-Calorie Feeds, Non-Nutritive Pacifier, Barrier Skin Cream for Acidic Stools</mark>',
    options: [
      { key: 'A', text: '<mark>Swaddle snugly in flexed midline position and hold gently with vertical gentle rocking/skin-to-skin</mark>.' },
      { key: 'B', text: '<mark>Keep nursery lights dim, voices whispered, and stimuli clustered minimally</mark>.' },
      { key: 'C', text: '<mark>Provide small frequent high-calorie feeds (24 kcal/oz if ordered) and gentle chin support for disorganized sucking</mark>.' },
      { key: 'D', text: '<mark>Apply zinc-oxide barrier paste promptly because watery acidic NAS stools rapidly excoriate perianal skin</mark>.' },
      { key: 'E', text: 'Place under bright overhead social playroom lights with loud music to distract from crying.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'NAS infants suffer extreme CNS hyperirritability, high-pitched crying, frantically sucking fists, sweating, and watery diarrhea! Non-pharmacologic care (<mark>swaddling, quiet dark cluster-care, high-calorie small feeds, barrier diaper paste</mark>) often stabilizes mild-moderate NAS without needing morphine!',
    distractorAudit: {
      A: 'Correct Soothing: Snug containment stops jittery startles.',
      B: 'Correct Environment: Dim quiet clustering lowers CNS overstimulation.',
      C: 'Correct Nutrition: Replaces hypermetabolic crying/jitter calorie burn.',
      D: 'Correct Skin Protection: Prevents severe diaper excoriation from watery stools.',
      E: 'Aggravation Error: Bright lights & noise trigger seizures and inconsolable screaming in NAS.'
    },
    masteryRule: 'NAS Newborn Care = Swaddle Snugly + Dim/Quiet Cluster Care + High-Calorie Small Feeds + Zinc Barrier Cream (+ Finnegan Morphine If High)!'
  },
  {
    id: 'mh-su-24',
    domains: ['mh-substance'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>patient education rules are MANDATORY</mark> for a client prescribed <mark>DISULFIRAM (Antabuse)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Disulfiram Teaching | <mark>Zero Alcohol (Foods/Meds/Lotions/Mouthwash), Read Every Label, Wait 14 Days After Stopping Before Any Alcohol, Carry Medical Alert ID</mark>',
    options: [
      { key: 'A', text: '<mark>Eliminate ALL hidden alcohol products: mouthwash, cold syrups, vanilla extract, wine vinegars, and alcohol aftershaves/lotions</mark>.' },
      { key: 'B', text: '<mark>Understand severe reaction symptoms: pounding headache, chest pain, violent vomiting, flushing, and dangerous BP drops</mark>.' },
      { key: 'C', text: '<mark>Continue avoiding all alcohol for at least 14 FULL DAYS AFTER taking the final disulfiram tablet</mark>.' },
      { key: 'D', text: 'Only take disulfiram on mornings when alcohol cravings feel light while drinking 1 beer safely.' },
      { key: 'E', text: '<mark>Verify client has been completely alcohol-free ≥ 12–24 hours (zero BAC) before initiating the very first dose</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Even tiny cooking sauces, hand-rub vapors, or stopping Antabuse 3 days ago before a wedding toast (< 14 days!) cause severe hemodynamic collapse!',
    distractorAudit: {
      A: 'Correct: Zero oral or topical ethanol.',
      B: 'Correct: Recognizes dangerous acetaldehyde reaction.',
      C: 'Correct: Enzyme inhibition lasts up to 2 weeks post-stop.',
      D: 'Fatal Trap: Never drink even 1 light beer on Antabuse!',
      E: 'Correct Initiation: Requires zero blood alcohol beforehand.'
    },
    masteryRule: 'Disulfiram Law = 100% Alcohol-Free For 12–24 Hr Pre-Start + Zero Hidden Med/Food/Lotion Alcohol + Wait ≥ 14 Days Post-Stop!'
  },

  // ==================== DOMAIN 43: mh-psychopharm (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'mh-pp-01',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with treatment-resistant melancholia started on <mark>PHENELZINE (Nardil — MAOI)</mark> asks which <mark>lunch tray items could trigger a fatal HYPERTENSIVE CRISIS</mark>. Which tray MUST the nurse intercept immediately?',
    cues: 'MAOI Tyramine Hypertensive Crisis | <mark>AVOID Aged Cheeses, Cured/Smoked Meats (Salami/Pepperoni), Draft Tap Beer/Red Wine, Fermented Soy/Pickles/Sauerkraut, Yeast Extracts, Overripe Bananas/Avocados</mark>',
    options: [
      { key: 'A', text: 'Fresh roasted chicken breast, steamed broccoli, white rice, and fresh apple slices.' },
      { key: 'B', text: '<mark>Aged sharp cheddar cheese, dry cured pepperoni/salami sandwich, soy sauce stir-fry, and Chianti red wine (or tap beer)</mark>.' },
      { key: 'C', text: 'Scrambled fresh eggs, cream cheese on fresh bagel, and orange juice.' },
      { key: 'D', text: 'Grilled fresh salmon fillet, baked potato, and fresh green beans.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'MAOIs block intestinal/hepatic MAO degradation of dietary <mark>tyramine</mark>, flooding sympathetic nerve endings with massive norepinephrine → <mark>HYPERTENSIVE CRISIS (BP > 220/130, occipital pounding headache, stiff neck, diaphoresis, intracerebral hemorrhage!)</mark> Treat crisis with <mark>IV PHENTOLAMINE</mark> or nitroprusside/labetalol! Safe dairy = <mark>fresh cream cheese, cottage cheese, ricotta, yogurt</mark> (NOT aged/hard/blue cheeses!).',
    distractorAudit: {
      A: 'Safe Tray: Fresh un-fermented meats/veggies/fruits are safe.',
      B: 'Tyramine Crisis Bomb: Aged cheddar + cured pepperoni/salami + soy sauce + Chianti wine = massive tyramine load!',
      C: 'Safe Tray: Un-aged soft cream cheese and fresh eggs contain minimal tyramine.',
      D: 'Safe Tray: Freshly cooked fish and vegetables are low-tyramine.'
    },
    masteryRule: 'MAOI Tyramine Ban = Aged Cheeses, Cured Meats (Salami/Pepperoni/Bologna), Tap Beer/Red Wine, Soy Sauce/Sauerkraut! Antidote = IV Phentolamine!'
  },
  {
    id: 'mh-pp-02',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A psychiatrist plans to switch a client from <mark>FLUOXETINE (Prozac)</mark> to an MAOI (<mark>tranylcypromine</mark>). How long MUST the mandatory <mark>washout interval</mark> be after stopping fluoxetine before starting an MAOI (versus other shorter-half-life SSRIs)?',
    cues: 'SSRI-to-MAOI Washout Rule | <mark>Standard SSRIs (Sertraline/Citalopram) → MAOI = Wait 2 WEEKS (14 Days); FLUOXETINE (Ultra-Long Active Metabolite) → MAOI = Wait 5 FULL WEEKS!</mark>',
    options: [
      { key: 'A', text: 'Switch the very next morning (0-day overlap).' },
      { key: 'B', text: '<mark>Wait at least 5 FULL WEEKS after discontinuing FLUOXETINE before starting any MAOI (versus 2 weeks after other SSRIs or switching back from MAOI to SSRI) to prevent fatal Serotonin Syndrome</mark>.' },
      { key: 'C', text: 'Take both together at half-dose for 10 days.' },
      { key: 'D', text: 'Wait 48 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This exact distinction wins high-level pharmacology exams: Standard SSRIs/MAOIs require a <mark>14-day (2-week) washout</mark>, EXCEPT <mark>FLUOXETINE (Prozac)</mark> whose active metabolite norfluoxetine lingers for weeks—requiring a <mark>5-WEEK (35-day) washout before starting an MAOI</mark> to avoid fatal Serotonin Syndrome!',
    distractorAudit: {
      A: 'Fatal Serotonin Storm: Cross-tapering SSRI + MAOI triggers lethal hyperthermia/clonus!',
      B: 'Correct Exact Washout: 5 weeks off Fluoxetine → MAOI (2 weeks for all other SSRIs/MAOI switches).',
      C: 'Contraindicated Combination: Combining SSRI + MAOI is strictly lethal.',
      D: 'Too Short: 48 hours leaves massive active norfluoxetine circulating.'
    },
    masteryRule: 'SSRI ↔ MAOI Washout = 2 WEEKS Standard | FLUOXETINE (Prozac) → MAOI = 5 WEEKS (Long Norfluoxetine Half-Life)!'
  },
  {
    id: 'mh-pp-03',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A nurse compares a client presenting with <mark>SEROTONIN SYNDROME</mark> (on venlafaxine + linezolid/tramadol) versus <mark>NEUROLEPTIC MALIGNANT SYNDROME (NMS)</mark> (on haloperidol). Which neuromuscular exam finding uniquely pinpoints <mark>SEROTONIN SYNDROME</mark>?',
    cues: 'Serotonin Syndrome vs NMS | <mark>Serotonin Syndrome = Fast Onset (Hours), HYPERREFLEXIA & ANKLE/OCULAR CLONUS, Shivering, Diarrhea; NMS = Days, LEAD-PIPE Muscle Rigidity & Bradyreflexia, CK Sky-High</mark>',
    options: [
      { key: 'A', text: 'Generalized immobile "lead-pipe" rigidity with absent reflexes.' },
      { key: 'B', text: '<mark>Rapid onset (within hours) with HYPERREFLEXIA (4+ DTRs), sustained ANKLE CLONUS, ocular clonus, shivering, and diarrhea</mark>.' },
      { key: 'C', text: 'Pinpoint pupils with respiratory rate 6/min.' },
      { key: 'D', text: 'Painless smooth lip smacking after 4 years of therapy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the neuromuscular giveaway fast! <mark>SEROTONIN SYNDROME</mark> = hyperexcitable <mark>CLONUS + 4+ HYPERREFLEXIA + Shivering + Sweat + Diarrhea</mark> (fast onset hours after combining SSRI/SNRI + <mark>tramadol, linezolid, ondansetron, triptans, MAOI, dextromethorphan, or St. John’s Wort</mark>) → Stop meds + cooling + <mark>benzodiazepines + CYPROHEPTADINE (serotonin antagonist)</mark>! <mark>NMS</mark> = <mark>LEAD-PIPE rigidity + sluggish/absent reflexes + Dantrolene/Bromocriptine</mark>!',
    distractorAudit: {
      A: 'NMS Signature: Lead-pipe stiffness + decreased reflexes = Neuroleptic Malignant Syndrome.',
      B: 'Correct Serotonin Signature: Hyperreflexia + sustained clonus + shivering + fast onset!',
      C: 'Opioid Signature: Morphine/fentanyl overdose.',
      D: 'TD Signature: Chronic Tardive Dyskinesia.'
    },
    masteryRule: 'Clonus + Hyperreflexia + Shivering (SSRI + Tramadol/Linezolid/MAOI) = SEROTONIN SYNDROME (Cyproheptadine + Benzos) | Lead-Pipe Rigidity (Antipsychotic) = NMS (Dantrolene)!'
  },
  {
    id: 'mh-pp-04',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>older tricyclic antidepressant (TCA) safety rule</mark> protects a depressed client prescribed <mark>AMITRIPTYLINE</mark> for neuropathic pain and sleep?',
    cues: 'Tricyclic Antidepressant (TCA) Hazards | <mark>Anticholinergic + Orthostatic + Lethal Cardiotoxic Overdose (Widened QRS Arrhythmias → IV Sodium Bicarbonate! — Dispense Small Non-Lethal Amounts in Suicide Risk!)</mark>',
    options: [
      { key: 'A', text: 'Give a 90-day supply at discharge to an actively suicidal client to cut copays.' },
      { key: 'B', text: '<mark>Monitor baseline ECG (QRS/QTc prolongation), dispense ONLY limited 1-week amounts if suicide risk exists (lethal cardiac overdose via widened QRS arrhythmias!), and teach orthostatic/anticholinergic precautions</mark>.' },
      { key: 'C', text: 'Take first thing at 0700 morning while driving to work for alertness.' },
      { key: 'D', text: 'Combine freely with MAOIs for rapid mood synergy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know why SSRIs replaced TCAs (<mark>amitriptyline, nortriptyline, imipramine, doxepin</mark>) first-line: TCAs cause fatal <mark>QRS-widening ventricular arrhythmias, seizures, and coma</mark> with as little as a 1–2 week overdose supply! Treat TCA overdose with <mark>IV SODIUM BICARBONATE</mark> (narrows QRS and stabilizes Na+ channels)! Give at <mark>bedtime</mark> (histamine sedation!) and check <mark>glaucoma/BPH urinary retention</mark>!',
    distractorAudit: {
      A: 'Fatal Overdose Supply Error: Never dispense a large multi-month TCA supply to an unstable depressed patient!',
      B: 'Correct Safe Protocol: Small quantity limits + baseline ECG + anticholinergic/orthostatic safety.',
      C: 'Sedation/Accident Hazard: Heavy histamine drowsiness makes bedtime dosing preferred.',
      D: 'Hypertensive/Serotonin Toxicity: Combining TCAs + MAOIs causes severe crises.'
    },
    masteryRule: 'TCAs (Amitriptyline) = Strong Anticholinergic + Orthostatic + BEDTIME + Lethal Overdose Cardiotoxicity (Antidote = IV Sodium Bicarbonate)!'
  },
  {
    id: 'mh-pp-05',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client taking <mark>TRAZODONE</mark> at bedtime for major-depression insomnia complains on morning rounds of a <mark>painful persistent penile erection lasting 4.5 hours</mark> unrelated to sexual desire. What is the nurse’s IMMEDIATE emergency priority?',
    cues: 'Trazodone Priapism Emergency | <mark>Erection > 4 Hours = Urologic Emergency (Irreversible Cavernosal Necrosis & Permanent Erectile Dysfunction) → ED STAT!</mark>',
    options: [
      { key: 'A', text: 'Apply warm compresses and wait 24 hours to see if it settles naturally.' },
      { key: 'B', text: '<mark>Treat as an immediate urologic emergency (PRIAPISM > 4 hours), HOLD trazodone permanently, notify provider STAT, and arrange emergency urology drainage/phenylephrine</mark>.' },
      { key: 'C', text: 'Reassure him it is a harmless therapeutic sign that trazodone is working.' },
      { key: 'D', text: 'Give sildenafil orally to relax penile smooth muscle.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know unique antidepressant signature alerts: <mark>TRAZODONE → PRIAPISM</mark> (> 4 hr = ischemic emergency causing permanent impotence if untreated!); <mark>BUPROPION → SEIZURES</mark> (NO in epilepsy/bulimia/anorexia; ZERO sexual dysfunction/weight gain!); <mark>MIRTAZAPINE → APPETITE/WEIGHT GAIN + SEDATION</mark> (great for frail underweight elderly!); <mark>DULOXETINE / VENLAFAXINE → Elevated BP + Diabetic Neuropathy Pain</mark>!',
    distractorAudit: {
      A: 'Permanent Organ Injury: Past 4–6 hours, ischemic thrombosis destroys erectile tissue permanently.',
      B: 'Correct Urologic Emergency: Priapism > 4 hours requires immediate ED aspiration/intracavernosal alpha-agonist.',
      C: 'Unsafe Misinformation: Trazodone-induced priapism is a black-box urologic emergency!',
      D: 'Catastrophic Worsening: Sildenafil increases engorgement further!'
    },
    masteryRule: 'Trazodone = PRIAPISM (> 4 Hr = ED STAT!) | Bupropion = Zero Weight/Sex Side Effects But SEIZURE Risk | Mirtazapine = Gains Weight + Sleep!'
  },
  {
    id: 'mh-pp-06',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which antidepressant is BEST suited for a depressed young adult deeply distressed by <mark>SSRI-induced erectile dysfunction, orgasmic delay, and weight gain</mark>—provided the client has <mark>NO history of seizures or eating disorders</mark>?',
    cues: 'Bupropion (Wellbutrin) Profile | <mark>NDRI = ZERO Sexual Dysfunction + Minimal Weight Gain (Often Modest Weight Loss) + Smoking Cessation; STRICT NO In Seizures or Bulimia/Anorexia!</mark>',
    options: [
      { key: 'A', text: 'Paroxetine (Paxil).' },
      { key: 'B', text: '<mark>Bupropion (Wellbutrin — norepinephrine-dopamine reuptake inhibitor, no serotonin effect → spares sexual function & weight)</mark>.' },
      { key: 'C', text: 'Mirtazapine (Remeron).' },
      { key: 'D', text: 'Amitriptyline.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because <mark>BUPROPION</mark> works via norepinephrine & dopamine (zero serotonin!), it avoids <mark>SSRI sexual side effects</mark> completely and does not cause weight gain/sedation—take early in day to avoid <mark>insomnia</mark>! Strictly contraindicated in <mark>seizure disorders, head trauma, alcohol/benzo detox, and bulimia/anorexia</mark>!',
    distractorAudit: {
      A: 'Worst SSRI Option: Paroxetine has the HIGHEST SSRI weight gain, sedation, anticholinergic impact, and sexual dysfunction!',
      B: 'Correct First Choice: Bupropion spares sexual function and weight cleanly.',
      C: 'Heavy Weight Gain: Mirtazapine strongly boosts appetite and sleep.',
      D: 'Multiple Side Effects: TCAs cause heavy weight gain, sedation, and sexual dysfunction.'
    },
    masteryRule: 'Best For SSRI Sexual Dysfunction + Fatigue = BUPROPION (Zero Sex/Weight Impact; Contradicted ONLY If Seizures or Bulimia/Anorexia)!'
  },
  {
    id: 'mh-pp-07',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert heart-rhythm ECG warning</mark> must the nurse monitor when administering high-dose <mark>HALOPERIDOL IV, ZIPRASIDONE, QUETIAPINE, or CITALOPRAM (> 40 mg/day)</mark>?',
    cues: 'Psychotropic QTc Prolongation | <mark>Check Baseline/Serial ECG (QTc > 500 ms = High Risk Torsades de Pointes!) + Keep K+ & Mg++ Normal</mark>',
    options: [
      { key: 'A', text: '<mark>QTc interval prolongation (> 470–500 ms) placing the patient at risk for fatal TORSADES DE POINTES ventricular tachycardia</mark>.' },
      { key: 'B', text: 'Peaked T waves from isolated hypernatremia.' },
      { key: 'C', text: 'Immediate ST-depression from vitamin C intake.' },
      { key: 'D', text: 'Shortened PR interval with mild alkalosis.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know key QTc-prolonging psychotropic drugs (<mark>IV Haloperidol, Ziprasidone, Thioridazine, Citalopram > 40 mg/day or > 20 mg > 60 yr, Chlorpromazine, Methadone</mark>)! Combined with <mark>hypokalemia or hypomagnesemia</mark>, prolonged <mark>QTc (> 500 ms)</mark> degenerates into twisting polymorphic <mark>Torsades de Pointes</mark> (treat acute Torsades with <mark>IV MAGNESIUM SULFATE</mark>!).',
    distractorAudit: {
      A: 'Correct ECG Safety Alert: Prolonged QTc → Torsades de Pointes! Especially IV Haloperidol, Ziprasidone, Citalopram > 40 mg.',
      B: 'Wrong Pattern: Peaked T waves indicate Hyperkalemia.',
      C: 'Incorrect Cause: Unrelated.',
      D: 'Wrong Mechanism: QTc lengthens, PR does not shorten dangerously.'
    },
    masteryRule: 'QTc Prolongers = IV Haloperidol, Ziprasidone, Citalopram (> 40 mg), Methadone → Watch QTc > 500 ms & Keep K+/Mg++ Full (Torsades = IV MgSO4)!'
  },
  {
    id: 'mh-pp-08',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>SSRI/SNRI discontinuation symptom cluster</mark> strikes a client who runs out of <mark>PAROXETINE (Paxil) or VENLAFAXINE (Effexor XR)</mark> for 3 straight days?',
    cues: 'Antidepressant Discontinuation Syndrome | <mark>FINISH Mnemonic = Flu-like, Insomnia, Nausea, Imbalance/Dizziness, Sensory "Electric Brain Zaps", Hyperarousal → Taper Slowly!</mark>',
    options: [
      { key: 'A', text: '<mark>Flu-like fatigue, dizziness/imbalance, nausea, vivid nightmares, irritability, and electric-shock paresthesias ("brain zaps") — teach NEVER stop abruptly, always taper over weeks</mark>.' },
      { key: 'B', text: 'Immediate catatonic waxy flexibility lasting 6 months.' },
      { key: 'C', text: 'Sudden severe thyroid storm.' },
      { key: 'D', text: 'Spontaneous resolution of depression permanently.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Short-half-life SSRIs/SNRIs (<mark>paroxetine & venlafaxine worst!</mark>) trigger intense <mark>Antidepressant Discontinuation Syndrome (FINISH)</mark> if stopped abruptly without medical tapering—distinct from addictive craving, yet miserable! Restarting/tapering smoothly resolves symptoms in days.',
    distractorAudit: {
      A: 'Correct Syndrome: FINISH symptoms ("brain zaps," flu ache, vertigo) appear within 24–72 hr of abrupt stop.',
      B: 'Wrong Mechanism: Not catatonia.',
      C: 'Wrong Gland: Thyroid unaffected.',
      D: 'Relapse Risk: Relapse returns rapidly after abrupt cutoff.'
    },
    masteryRule: 'Short-Half-Life SSRI/SNRI (Paroxetine/Venlafaxine) Abrupt Stop = "FINISH" Brain-Zap Withdrawal → Always Taper Gradually!'
  },
  {
    id: 'mh-pp-09',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client on an <mark>MAOI antidepressant</mark> eats leftover aged parmesan salad at a restaurant and arrives in the ED holding the back of his head screaming with <mark>BP 234/134 mmHg, stiff neck, nausea, and sweating</mark>. What is the nurse’s IMMEDIATE emergency drug intervention?',
    cues: 'MAOI Hypertensive Crisis Antidote | <mark>Occipital Headache + Stiff Neck + BP 234/134 → Elevate HOB, Continuous Telemetry, IV PHENTOLAMINE (Alpha-Blocker) or Nitroprusside STAT!</mark>',
    options: [
      { key: 'A', text: 'Give oral propranolol monotherapy and lay supine flat.' },
      { key: 'B', text: '<mark>Place in high-Fowler/HOB 45°, establish continuous cardiac/BP monitoring, and prepare/administer STAT IV PHENTOLAMINE (short-acting alpha-1 blocker) or nitroprusside per order</mark>.' },
      { key: 'C', text: 'Administer IM epinephrine 0.3 mg.' },
      { key: 'D', text: 'Give a dose of tramadol for the occipital headache.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Massive tyramine norepinephrine surge creates severe alpha-mediated hypertensive stroke emergency! <mark>HOB UP (lowers cerebral arterial pressure slightly)</mark> + <mark>IV PHENTOLAMINE (alpha-blocker)</mark> reverses vasoconstriction directly! Giving pure beta-blocker (A) causes unopposed alpha vasoconstriction; epi (C) kills; tramadol (D) triggers Serotonin Syndrome with MAOI!',
    distractorAudit: {
      A: 'Unopposed Alpha Trap + Position Error: Flat supine spikes cranial BP; beta-only worsens alpha vasoconstriction.',
      B: 'Correct Rescue: HOB elevated + IV Phentolamine (direct alpha antagonist) or nitroprusside.',
      C: 'Fatal Catecholamine Overload: Epinephrine worsens lethal stroke.',
      D: 'Serotonin Syndrome Hazard: Tramadol + MAOI = fatal serotonin storm!'
    },
    masteryRule: 'MAOI Tyramine Crisis (Occipital Headache + Extreme BP) = HOB UP + IV PHENTOLAMINE STAT (Never Epinephrine or Unopposed Beta-Blocker)!'
  },
  {
    id: 'mh-pp-10',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which over-the-counter cold medicine ingredient MUST be <mark>STRICTLY AVOIDED by every patient taking an MAOI (phenelzine / tranylcypromine / selegiline)</mark>?',
    cues: 'MAOI Deadly OTC Interactions | <mark>AVOID Pseudoephedrine/Phenylephrine (Hypertensive Crisis) & Dextromethorphan (Serotonin Syndrome)!</mark>',
    options: [
      { key: 'A', text: 'Plain normal saline nasal mist.' },
      { key: 'B', text: '<mark>Pseudoephedrine/phenylephrine decongestants (hypertensive stroke!) and dextromethorphan cough suppressants (fatal Serotonin Syndrome!)</mark>' },
      { key: 'C', text: 'Plain menthol throat lozenges without active sympathomimetics.' },
      { key: 'D', text: 'Oral docusate stool softener.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dietary tyramine gets all the spotlight, but OTC cough/cold syrups (<mark>Robitussin DM = Dextromethorphan → Serotonin Syndrome; Sudafed = Pseudoephedrine → Hypertensive Crisis!</mark>) are deadly board traps for MAOI patients! Plain saline spray and pharmacist verification are safe!',
    distractorAudit: {
      A: 'Safe Non-Medicated Relief: Saline nasal spray has zero systemic vasoactive drugs.',
      B: 'Correct Lethal Drug Traps: Sympathomimetic nasal decongestants trigger HTN crisis; DM cough syrups trigger serotonin toxicity!',
      C: 'Generally Safe: Check label always, menthol lacks DM/pseudoephedrine.',
      D: 'Safe Stool Softener: Zero MAOI interaction.'
    },
    masteryRule: 'MAOI = NO Tyramine Foods + NO Sudafed (Decongestants → HTN Crisis) + NO Dextromethorphan Cough Syrup / Meperidine / Tramadol (Serotonin Storm)!'
  },
  {
    id: 'mh-pp-11',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 9-year-old boy starting <mark>METHYLPHENIDATE (Ritalin / Concerta)</mark> for ADHD has lost 3 lb over 6 weeks and takes 2 hours to fall asleep at bedtime. Which nursing timing & nutrition adjustments resolve BOTH problems without stopping effective school focus?',
    cues: 'ADHD Stimulant Management | <mark>Give Morning/Early-Afternoon Only (After Breakfast!), High-Calorie Breakfast/Bedtime Snacks, Track Height/Weight Monthly</mark>',
    options: [
      { key: 'A', text: 'Administer sustained-release methylphenidate at 2000 right before sleep.' },
      { key: 'B', text: '<mark>Administer IMMEDIATELY AFTER a hearty breakfast (never late afternoon/evening), offer calorie-dense breakfast & evening snacks once appetite returns, and monitor monthly height/weight growth charts</mark>.' },
      { key: 'C', text: 'Give on an empty stomach at midnight.' },
      { key: 'D', text: 'Mix extended-release Concerta beads in hot oatmeal after crushing thoroughly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ADHD CNS stimulants (<mark>methylphenidate, amphetamine salts</mark>) suppress midday appetite and delay sleep onset! Give <mark>WITH or right AFTER breakfast</mark> (before peak suppression hits!), avoid doses past ~1600, serve nutrient-rich breakfast + evening snacks, check <mark>height/weight + BP/HR</mark>, and NEVER crush extended-release tablets/capsules (immediate dose-dumping overdose)! Note: <mark>Atomoxetine (Strattera)</mark> is the non-stimulant ADHD option (watch suicidal ideation/LFTs!).',
    distractorAudit: {
      A: 'Insomnia Error: Nighttime stimulant dosing destroys sleep.',
      B: 'Correct Nursing Plan: Post-breakfast morning timing preserves calorie intake & nocturnal sleep.',
      C: 'Wrong Timing: Midnight worsens anorexia and total insomnia.',
      D: 'Toxic Overdose Error: Crushing ER Concerta/Adderall XR dumps full 12-hour dose at once!'
    },
    masteryRule: 'Stimulants (Ritalin/Adderall) = Give Morning AFTER Breakfast + Never Late Day + High-Calorie Evening Snack + Track Growth Curve + Do NOT Crush ER!'
  },
  {
    id: 'mh-pp-12',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which medication acts as a <mark>selective melatonin receptor agonist</mark> for sleep-onset insomnia that causes <mark>ZERO physical dependence, zero next-day withdrawal, and zero respiratory depression</mark> compared to zolpidem or temazepam?',
    cues: 'Sleep Pharm Safety | <mark>RAMELTEON (Rozerem) = Non-Controlled Melatonin Agonist; vs ZOLPIDEM (Ambien — Take Right At Bed With ≥ 7–8 Hr Sleep, Watch Sleep-Driving/Walking & Elderly Falls!)</mark>',
    options: [
      { key: 'A', text: '<mark>Ramelteon (Rozerem)</mark> — targets MT1/MT2 melatonin receptors without DEA controlled abuse risk (avoid heavy high-fat dinner simultaneously, which delays onset).' },
      { key: 'B', text: 'Secobarbital (barbiturate).' },
      { key: 'C', text: 'Alprazolam 2 mg TID.' },
      { key: 'D', text: 'Oral diphenhydramine nightly in an 82-year-old.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know insomnia pharm differences: <mark>Ramelteon (Rozerem)</mark> = non-scheduled melatonin agonist, safe for substance-history clients! <mark>Zolpidem (Ambien)</mark> = take ONLY when getting <mark>7–8 full hr sleep</mark> (avoid bizarre <mark>complex sleep-driving/sleep-eating</mark>!). <mark>Diphenhydramine (Benadryl)</mark> is strictly on the <mark>Beers Criteria AVOID list</mark> in adults ≥ 65 (acute anticholinergic delirium/falls/urinary retention)!',
    distractorAudit: {
      A: 'Correct Choice: Zero abuse potential, zero withdrawal, circadian MT1/MT2 agonist.',
      B: 'High Toxicity: Barbiturates carry extreme fatal overdose & dependence danger.',
      C: 'High Dependence/Fall Risk: Heavy daytime benzo dosing.',
      D: 'Beers Criteria Violation: First-generation antihistamines precipitate elderly delirium and hip fractures!'
    },
    masteryRule: 'Insomnia Meds: Safest Non-Habit = RAMELTEON | Zolpidem = Need 7–8 Hr Bedtime + Watch Sleep-Walking | AVOID Benadryl/Diphenhydramine in Elderly (Beers List)!'
  },
  {
    id: 'mh-pp-13',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>FDA Black Box Warning</mark> must be closely discussed and monitored for the first few weeks when initiating <mark>ANY antidepressant (SSRI, SNRI, TCA, or atypical)</mark> in children, adolescents, and young adults under age 25?',
    cues: 'Antidepressant Black Box Warning (< 25 Yr) | <mark>Monitor Closely for Worsening Agitation, Akathisia, & Suicidal Thinking/Behavior During First 1–4 Weeks & Dose Changes</mark>',
    options: [
      { key: 'A', text: 'Irreversible renal dialysis dependence within 72 hours.' },
      { key: 'B', text: '<mark>Increased risk of suicidal thinking and behavior in children, adolescents, and young adults ≤ 24 years—schedule weekly monitoring during initial weeks and dose changes</mark>.' },
      { key: 'C', text: 'Permanent total alopecia within 48 hours.' },
      { key: 'D', text: 'Guaranteed 24-hour manic euphoria in all teenagers.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'All antidepressants carry the <mark>FDA Black Box Warning for increased suicidality in ages ≤ 24 during early initiation/dose shifts</mark> (partially due to early activation/energy returning before mood improves—monitor closely rather than withholding helpful meds!). Teach parents/family exact red flags (<mark>new agitation, panic, insomnia, self-harm talk</mark>).',
    distractorAudit: {
      A: 'False Risk: SSRIs do not induce rapid dialysis.',
      B: 'Correct Black Box Warning: Tight early suicidal behavior watch in youth/young adults.',
      C: 'False Side Effect: Not a standard Black Box alert.',
      D: 'Overgeneralization: Only predisposed bipolar patients switch to mania.'
    },
    masteryRule: 'Universal Antidepressant Black Box = Closely Monitor Children/Teens/Young Adults ≤ 24 Yr Weekly Initially For Emerging Agitation or Suicidality!'
  },
  {
    id: 'mh-pp-14',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medication reconciliation catch</mark> requires calling the prescriber IMMEDIATELY before administering evening doses?',
    cues: 'Psychotropic Contraindication Catch | <mark>Sertraline + Phenelzine (SSRI + MAOI = Fatal Serotonin Storm!) or Lithium + Ibuprofen + HCTZ or Clozapine + Carbamazepine (Double Bone-Marrow Suppression!)</mark>',
    options: [
      { key: 'A', text: 'Sertraline 50 mg PO morning + Cognitive Behavioral Therapy weekly.' },
      { key: 'B', text: '<mark>Fluoxetine 20 mg PO daily scheduled CONCURRENTLY with Phenelzine (MAOI) 15 mg TID</mark>.' },
      { key: 'C', text: 'Buspirone 10 mg BID + morning escitalopram 10 mg.' },
      { key: 'D', text: 'Lithium 300 mg BID + scheduled kidney/thyroid monitoring.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'HOLD IMMEDIATELY! <mark>Fluoxetine + Phenelzine (SSRI + MAOI together)</mark> is a potentially lethal contraindication causing acute fulminant <mark>Serotonin Syndrome (105°F fever, clonus, seizures, cardiac collapse)</mark>. Remember also: <mark>Clozapine + Carbamazepine</mark> doubles fatal agranulocytosis risk!',
    distractorAudit: {
      A: 'Gold Standard: SSRI + CBT is evidence-based optimal care.',
      B: 'Correct Lethal Catch: SSRI + MAOI concurrent order MUST be held and clarified STAT!',
      C: 'Common Clinical Bridge: Combining Buspirone + SSRI needs routine monitoring (weak serotonin add-on) but is widely prescribed, unlike lethal MAOI+SSRI!',
      D: 'Proper Care: Standard lithium monitoring.'
    },
    masteryRule: 'Never Co-Administer: SSRI/SNRI + MAOI (Serotonin Death!) | Clozapine + Carbamazepine (Double Bone Marrow Failure!) | Lithium + NSAIDs!'
  },
  {
    id: 'mh-pp-15',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which antidepressant choice causes <mark>hypertensive blood pressure elevations</mark> at higher doses (check BP routinely!) while also uniquely treating <mark>chronic diabetic peripheral neuropathy and fibromyalgia pain</mark>?',
    cues: 'SNRI Dual Action | <mark>VENLAFAXINE (Effexor) & DULOXETINE (Cymbalta) = Serotonin + Norepinephrine (Check Blood Pressure + Liver on Duloxetine; Treats Neuropathic Pain!)</mark>',
    options: [
      { key: 'A', text: '<mark>SNRIs — Duloxetine (Cymbalta) and Venlafaxine (Effexor)</mark>.' },
      { key: 'B', text: 'Buspirone.' },
      { key: 'C', text: 'Fluphenazine.' },
      { key: 'D', text: 'Haloperidol.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>SNRIs (Duloxetine, Venlafaxine)</mark> boost both serotonin and norepinephrine → norepinephrine raises <mark>BP</mark> (especially venlafaxine > 150 mg/day—monitor BP!) and enhances descending spinal pain inhibition (<mark>diabetic neuropathy, fibromyalgia, chronic musculoskeletal pain</mark>). Avoid <mark>duloxetine</mark> in heavy alcohol/liver disease!',
    distractorAudit: {
      A: 'Correct Drug Match: Duloxetine & Venlafaxine treat depression/GAD plus neuropathic pain while elevating norepinephrine BP.',
      B: 'Non-Analgesic: Buspirone lacks neuropathic pain efficacy.',
      C: 'Wrong Class: First-gen antipsychotic.',
      D: 'Wrong Class: Antipsychotic.'
    },
    masteryRule: 'SNRIs (Duloxetine / Venlafaxine) = Fix Depression + Diabetic Neuropathy/Fibromyalgia Pain — Monitor Elevated Blood Pressure (+ Avoid Liver Failure With Duloxetine)!'
  },
  {
    id: 'mh-pp-16',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which client statement shows accurate understanding after starting <mark>CARBAMAZEPINE (Tegretol)</mark> for Bipolar Disorder maintenance?',
    cues: 'Carbamazepine Mastery | <mark>Agranulocytosis (Fever/Sore Throat → CBC!), SIADH Hyponatremia, Birth Control Failure (CYP450 Inducer), Grapefruit Avoid, No Concurrent Clozapine</mark>',
    options: [
      { key: 'A', text: '"My low-dose birth control pill stays 100% effective alongside carbamazepine without backup protection."' },
      { key: 'B', text: '<mark>"I will report fever, mouth sores, unusual bruising, or new skin rash immediately for a STAT blood count, and use non-hormonal/barrier backup contraception since carbamazepine speeds breakdown of birth control pills."</mark>' },
      { key: 'C', text: '"I’ll drink two glasses of grapefruit juice daily with my morning dose."' },
      { key: 'D', text: '"Regular CBC and sodium tests are unnecessary after month 1."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know <mark>Carbamazepine (Tegretol)</mark> big 4: (1) <mark>Bone marrow suppression / Agranulocytosis & Aplastic Anemia</mark> (CBC + report fever/sore throat/bruising STAT!), (2) <mark>CYP450 AUTO-INDUCER → breaks down itself + oral birth control pills + warfarin</mark> (backup barrier contraception!), (3) <mark>SIADH Hyponatremia</mark>, (4) <mark>Avoid grapefruit juice</mark> (spikes carbamazepine toxicity)!',
    distractorAudit: {
      A: 'Unintended Pregnancy Trap: Carbamazepine induces liver enzymes destroying oral estrogen/progestin pills!',
      B: 'Correct Safe Understanding: Spots bone-marrow/rash alerts AND understands hormonal contraceptive failure.',
      C: 'Toxicity Error: Grapefruit inhibits CYP3A4 → builds toxic carbamazepine levels!',
      D: 'Lab Safety Error: Ongoing CBC, LFTs, and serum Na+ remain essential.'
    },
    masteryRule: 'Carbamazepine = Bone Marrow (CBC/Fever/Bruising) + SIADH (Low Na+) + Breaks Birth Control Pills + NO Grapefruit + NO Clozapine!'
  },
  {
    id: 'mh-pp-17',
    domains: ['mh-psychopharm'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which <mark>psychiatric medication check</mark> is the HIGHEST immediate bedside priority among four hospitalized clients?',
    cues: 'Psychopharm Safety Triage | <mark>Clozapine ANC 380/mm³ With Fever vs Mild Lithium Fine Tremor / SSRI Dry Mouth / Quetiapine Weight Check</mark>',
    options: [
      { key: 'A', text: 'A client on sertraline reporting mild dry mouth at 10 AM.' },
      { key: 'B', text: '<mark>A client on clozapine whose morning CBC shows WBC 1,800/mm³ and ANC 380/mm³ with temperature 101.4°F</mark>.' },
      { key: 'C', text: 'A client on lithium 0.8 mEq/L reporting mild fine finger tremor while writing.' },
      { key: 'D', text: 'A client on olanzapine asking for low-sugar cafeteria menu options.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>ANC 380/mm³ (< 500 = severe agranulocytosis) + fever 101.4°F</mark> = life-threatening neutropenic sepsis! Hold clozapine permanently/immediately, initiate <mark>reverse/neutropenic protective isolation + STAT blood cultures + IV broad-spectrum antibiotics</mark>!',
    distractorAudit: {
      A: 'Minor Expected Effect: Non-urgent hydration/gum tip.',
      B: 'Correct #1 Emergency: Severe clozapine agranulocytosis + febrile neutropenia → immediate isolation/hold/IV Abx!',
      C: 'Benign Expected Effect: Level 0.8 is therapeutic with harmless mild fine tremor.',
      D: 'Positive Self-Management: Encouraging dietary insight.'
    },
    masteryRule: 'Clozapine ANC < 500–1,000 + Fever = Agranulocytosis Neutropenic Sepsis Emergency → Hold STAT + Cultures + IV Broad-Spectrum Antibiotics!'
  },
  {
    id: 'mh-pp-18',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>foods and beverages MUST BE STRICTLY AVOIDED by clients on MAOI antidepressants</mark> (phenelzine, tranylcypromine, isocarboxazid, selegiline)? <mark>Select all that apply.</mark>',
    cues: 'High-Tyramine Food List | <mark>Aged Cheese, Cured/Smoked Meat (Salami/Pepperoni), Draft Tap Beer/Red Wine, Fermented Soy/Sauerkraut, Overripe Avocados/Bananas</mark>',
    options: [
      { key: 'A', text: '<mark>Aged cheeses (sharp cheddar, Swiss, blue cheese, aged parmesan)</mark>.' },
      { key: 'B', text: '<mark>Cured, smoked, or fermented meats (pepperoni, Genoa salami, dry sausage, cured liverwurst)</mark>.' },
      { key: 'C', text: '<mark>Unpasteurized tap/draft beer, Chianti red wine, fermented soy sauce, and sauerkraut</mark>.' },
      { key: 'D', text: 'Fresh cottage cheese, plain fresh chicken breast, and crisp green apples.' },
      { key: 'E', text: '<mark>Broad fava beans, concentrated yeast extracts (Marmite), and very overripe brown-spotted bananas/avocados</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Bacterial aging/fermentation converts amino acid tyrosine into vasoactive <mark>tyramine</mark>! Freshly prepared meats, fresh milk, cottage/cream cheese, and crisp fresh fruits remain safe!',
    distractorAudit: {
      A: 'High Tyramine: Avoid aged/ripened cheeses.',
      B: 'High Tyramine: Avoid fermented/cured meats.',
      C: 'High Tyramine: Avoid draft beer, red wine, soy/sauerkraut.',
      D: 'SAFE Exception: Unaged cottage cheese & fresh cooked poultry/fruit lack tyramine.',
      E: 'High Tyramine: Fava beans, yeast spreads, and overripe spoiled fruit spike BP.'
    },
    masteryRule: 'Rule of Thumb for MAOI Diet: Anything Aged, Smoked, Pickled, Fermented, or Spoiled = HIGH TYRAMINE → Ban!'
  },
  {
    id: 'mh-pp-19',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>medications and supplements increase risk of fatal SEROTONIN SYNDROME</mark> when combined with SSRIs/SNRIs? <mark>Select all that apply.</mark>',
    cues: 'Serotonergic Hazard Combos | <mark>MAOIs, Linezolid (Zyvox!), Tramadol, Triptans (Sumatriptan), St. John’s Wort, Dextromethorphan, Meperidine</mark>',
    options: [
      { key: 'A', text: '<mark>MAOIs (phenelzine, tranylcypromine) or linezolid antibiotic (weak MAOI!)</mark>.' },
      { key: 'B', text: '<mark>Tramadol, meperidine, or fentanyl opioid combinations</mark>.' },
      { key: 'C', text: '<mark>St. John’s Wort herbal supplement or high-dose dextromethorphan cold syrup</mark>.' },
      { key: 'D', text: '<mark>Migraine triptans (sumatriptan) or lithium/buspirone additive combinations</mark>.' },
      { key: 'E', text: 'Plain oral calcium carbonate (Tums) for mild heartburn.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the hidden clinical culprits that frequently trigger <mark>Serotonin Syndrome</mark> when added to home SSRIs/SNRIs in hospitals: <mark>Linezolid antibiotic + Tramadol analgesic + Ondansetron/Triptans + St. John’s Wort + Dextromethorphan</mark>!',
    distractorAudit: {
      A: 'High Risk: Linezolid has direct MAO-inhibition!',
      B: 'High Risk: Tramadol & meperidine boost synaptic serotonin strongly.',
      C: 'High Risk: St. John’s Wort & DM directly amplify serotonin.',
      D: 'Moderate/Additive Risk: Triptans/lithium require heightened monitoring.',
      E: 'Safe Exception: Calcium antacid carries zero serotonergic risk.'
    },
    masteryRule: 'Hidden Serotonin Killers Added to SSRIs: LINEZOLID + TRAMADOL + ST. JOHN’S WORT + DEXTROMETHORPHAN + MAOIs!'
  },
  {
    id: 'mh-pp-20',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which teaching points apply accurately to <mark>SSRI therapy (Sertraline, Fluoxetine, Escitalopram)</mark>? <mark>Select all that apply.</mark>',
    cues: 'SSRI Patient Counseling Checklist | <mark>Full Therapeutic Mood Response Takes 4–6 Weeks, Report Sexual Dysfunction Rather Than Quitting, Avoid Abrupt Stop, Take Morning If Activating (Fluoxetine)</mark>',
    options: [
      { key: 'A', text: '<mark>Expect full antidepressant improvement in 4 to 6 weeks rather than overnight (mild nausea/headache early often fades in 1–2 weeks)</mark>.' },
      { key: 'B', text: '<mark>Take activating SSRIs (especially fluoxetine) in the morning if insomnia occurs</mark>.' },
      { key: 'C', text: '<mark>Do NOT abruptly stop taking the medication once mood improves; taper gradually with prescriber to avoid brain-zap discontinuation symptoms & relapse</mark>.' },
      { key: 'D', text: '<mark>Report decreased libido, anorgasmia, or erectile changes to prescriber instead of silently quitting (switch/dose options exist!)</mark>' },
      { key: 'E', text: 'Avoid all aged cheddar cheese and pepperoni permanently like MAOIs.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'SSRIs do <mark>NOT</mark> require tyramine food restrictions (making E false—only MAOIs require tyramine restriction!). Setting realistic <mark>4–6 week timeline</mark>, warning about early sexual side effects gently, and prohibiting abrupt cessation maximize adherence!',
    distractorAudit: {
      A: 'Correct Timeline: 4–6 wk for full mood benefit.',
      B: 'Correct Practical Tip: Morning dosing reduces SSRI insomnia.',
      C: 'Correct Safety: Slow taper prevents discontinuation syndrome & relapse.',
      D: 'Correct Adherence Pearl: Open discussion keeps patient safely treated.',
      E: 'MAOI Mix-Up Trap: Tyramine diet applies ONLY to MAOIs, NOT SSRIs!'
    },
    masteryRule: 'SSRIs = 4–6 Weeks Full Effect + Never Stop Suddenly + Report Sexual Side Effects + Zero Tyramine Food Ban!'
  },
  {
    id: 'mh-pp-21',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>high-yield medication–monitoring pairs</mark> are clinically accurate across psychiatric pharmacology? <mark>Select all that apply.</mark>',
    cues: 'Psych Pharm Lab Monitoring Pairs | <mark>Valproate = LFTs/Platelets/Pregnancy | Lithium = Cr/TSH/Na+/Level 0.6–1.2 | Clozapine = ANC | Olanzapine = Glucose/Lipids/Wt</mark>',
    options: [
      { key: 'A', text: '<mark>Valproic acid (Depakote) → Monitor LFTs, platelet count/CBC, ammonia, and strict pregnancy prevention (neural tube defects)</mark>.' },
      { key: 'B', text: '<mark>Lithium → Therapeutic trough 0.6–1.2 mEq/L + BUN/Creatinine, TSH, and serum Sodium</mark>.' },
      { key: 'C', text: '<mark>Clozapine → Mandatory ANC white blood cell tracking + monitor bowel habits (ileus) & glucose/lipids</mark>.' },
      { key: 'D', text: '<mark>Olanzapine → Monitor BMI/weight, fasting blood glucose, and lipid panel for metabolic syndrome</mark>.' },
      { key: 'E', text: 'Buspirone → Draw weekly trough serum levels keeping 10–20 mcg/mL.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 lab pairings (A–D) represent core nursing exam safety anchors! Buspirone requires NO routine blood trough drug levels (10–20 mcg/mL applies to <mark>phenytoin / theophylline</mark>!).',
    distractorAudit: {
      A: 'Exact Match: Liver + platelets + neural tube teratogen.',
      B: 'Exact Match: 0.6–1.2 mEq/L + Renal/TSH/Na+.',
      C: 'Exact Match: ANC + bowel motility + metabolic.',
      D: 'Exact Match: Highest metabolic syndrome monitoring.',
      E: 'Wrong Range/Med: Buspirone has no blood level monitoring (10–20 is phenytoin/theophylline).'
    },
    masteryRule: 'Psych Lab Quartet: Lithium (0.6–1.2 + Cr/TSH/Na) | Depakote (LFT/Plt/Preg) | Clozapine (ANC/Bowel) | Olanzapine (Weight/Glc/Lipid)!'
  },
  {
    id: 'mh-pp-22',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>clinical signs differentiate SEROTONIN SYNDROME from ANTICHOLINERGIC TOXICITY</mark>? <mark>Select all that apply.</mark>',
    cues: 'Serotonin vs Anticholinergic Toxidrome | <mark>Serotonin = WET Diaphoresis, Hyperactive Bowel/Diarrhea, CLONUS/Hyperreflexia; Anticholinergic = DRY ("Dry as Bone, Red as Beet, Hot as Hare, Blind as Bat, Mad as Hatter", Absent Bowel Sounds, Urinary Retention)</mark>',
    options: [
      { key: 'A', text: '<mark>Profuse wet diaphoresis and hyperactive bowel sounds/diarrhea point strongly toward SEROTONIN SYNDROME rather than dry anticholinergic toxicity</mark>.' },
      { key: 'B', text: '<mark>Sustained ankle clonus and brisk 4+ hyperreflexia confirm SEROTONIN SYNDROME</mark>.' },
      { key: 'C', text: '<mark>Hot dry flushed skin ("red as a beet, dry as a bone"), silent bowel sounds, dilated pupils, and distended urinary bladder indicate ANTICHOLINERGIC TOXICITY</mark>.' },
      { key: 'D', text: '<mark>Physostigmine (under close cardiac watch) reverses severe anticholinergic delirium, while Cyproheptadine + benzos treat Serotonin Syndrome</mark>.' },
      { key: 'E', text: 'Anticholinergic overdose causes explosive watery diarrhea and hyper-salivation.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember the classic rhyme: Anticholinergic = <mark>Dry as a bone (no sweat!), Absent bowel/urinary retention, Red flush, Dilated, Delirious</mark>! Cholinergic/Serotonin = <mark>WET sweat + hyperactive diarrhea + clonus</mark>!',
    distractorAudit: {
      A: 'Correct Differentiator: Sweat & diarrhea = Serotonin (vs dry skin/ileus = Anticholinergic).',
      B: 'Correct Differentiator: Clonus & hyperreflexia = Serotonin!',
      C: 'Correct Toxidrome: Classic anticholinergic dry flushed retention.',
      D: 'Correct Antidotes: Cyproheptadine (Serotonin) vs Physostigmine (Anticholinergic—not for TCA OD!).',
      E: 'Opposite Cholinergic Profile: Explosive diarrhea & drooling = Cholinergic SLUDGE toxicity (atropine treats it!), NOT anticholinergic.'
    },
    masteryRule: 'Serotonin = WET Sweat + Diarrhea + CLONUS | Anticholinergic = DRY Skin + Silent Bowel + Urinary Retention + "Mad as Hatter"!'
  },
  {
    id: 'mh-pp-23',
    domains: ['mh-psychopharm'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which medication counseling statements given by a nurse to a patient prescribed <mark>ZOLPIDEM (Ambien)</mark> or <mark>HYDROXYZINE</mark> for acute anxiety/insomnia are SAFE and ACCURATE? <mark>Select all that apply.</mark>',
    cues: 'Sleep & Non-Benzo Anxiolytic Safety | <mark>Zolpidem = Take ONLY Right Before Getting 7–8 Hr Sleep, Zero Alcohol, Watch Sleep-Driving/Walking; Hydroxyzine = Dry Mouth/Drowsy Anticholinergic</mark>',
    options: [
      { key: 'A', text: '<mark>"Take zolpidem IMMEDIATELY before getting into bed ONLY when you have 7 to 8 full hours to sleep."</mark>' },
      { key: 'B', text: '<mark>"Avoid all alcohol and opioid pain meds while taking either zolpidem or hydroxyzine."</mark>' },
      { key: 'C', text: '<mark>"Notify your provider immediately if family notices complex sleep behaviors such as sleep-walking, cooking, or driving while half asleep on zolpidem."</mark>' },
      { key: 'D', text: 'Take zolpidem 2 hours before driving home from work so it kicks in as your head hits the pillow.' },
      { key: 'E', text: '<mark>"Expect mild dry mouth and drowsiness with hydroxyzine—and avoid chronic daily use in older adults ≥ 65 due to fall/confusion risk."</mark>' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Non-benzodiazepine Z-drugs (<mark>zolpidem, eszopiclone, zaleplon</mark>) strike within 15–30 minutes and carry FDA Black Box warnings for <mark>fatal sleep-driving, sleep-cooking, and daytime sedation</mark> if taken early or mixed with alcohol! First-gen antihistamine <mark>hydroxyzine</mark> gives quick non-addictive anxiety relief in young adults, but risks elderly anticholinergic falls.',
    distractorAudit: {
      A: 'Correct Timing: Take at bedside with ≥ 7–8 hr window.',
      B: 'Correct Safety: Zero alcohol/opioid stacking.',
      C: 'Correct Black Box Stop Signal: Complex sleep behaviors require immediate discontinuation!',
      D: 'Lethal Crash Trap: Never drive after taking zolpidem!',
      E: 'Correct Beers/Elderly Guard: Dry mouth + drowsy falls risk in ≥ 65.'
    },
    masteryRule: 'Zolpidem = Bedside + 7–8 Hr Window + Zero Alcohol + STOP If Sleep-Driving/Walking! Hydroxyzine = Fast Non-Habit PRN (Caution ≥ 65)!'
  },

  // ==================== DOMAIN 44: geriatrics-cognition (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'gr-cg-01',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An 80-year-old woman hospitalized for hip fracture repair becomes <mark>suddenly agitated at 11 PM, pulls at her IV line, sees snakes on the ceiling, fluctuates between drowsiness and shouting, and had completely sharp clear memory just 2 days ago before admission</mark>. Which condition and immediate nursing priority apply?',
    cues: 'Acute Delirium vs Dementia | <mark>DELIRIUM = SUDDEN Onset (Hours–Days) + FLUCTUATING Alertness/Attention + REVERSIBLE Medical Cause (UTI, Hypoxia, Meds, Pain) → Investigate Underlying Trigger STAT!</mark>',
    options: [
      { key: 'A', text: 'Irreversible progression of end-stage Alzheimer dementia.' },
      { key: 'B', text: '<mark>ACUTE DELIRIUM — assess immediately for reversible physiological triggers (Check SpO2/hypoxia FIRST, UTI/urinary retention, electrolytes, unrecognized pain, anticholinergic/opioid meds)</mark>!' },
      { key: 'C', text: 'Chronic paranoid schizophrenia starting suddenly at age 80.' },
      { key: 'D', text: 'Apply 4-point wrist restraints immediately without vital signs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the #1 Geriatrics distinction cold: <mark>DELIRIUM = ACUTE/SUDDEN onset (hours–days), WAXING/WANING fluctuating consciousness, impaired attention, visual hallucinations, REVERSIBLE medical etiology</mark> (Remember <mark>Hypoxia, Infection/UTI, Electrolytes, Drug Toxicity/Beers Meds, Urinary Retention, Unrelieved Pain</mark>!). <mark>DEMENTIA = SLOW INSIDIOUS onset (months–years), CLEAR alertness until very late, irreversible progressive decline</mark>!',
    distractorAudit: {
      A: 'Fatal Miss: Assuming acute post-op confusion is permanent dementia misses lethal hypoxia, sepsis, or UTI!',
      B: 'Correct Priority: Delirium is a medical emergency symptom → hunt hypoxia/UTI/retention/meds STAT!',
      C: 'Wrong Age & Course: Schizophrenia rarely begins acutely post-op at age 80 with waxing/waning drowsiness.',
      D: 'Restraint Hazard: Restraints worsen delirium terror, injury, and hypoxia—treat cause and use calm reorientation!'
    },
    masteryRule: 'Delirium = SUDDEN + FLUCTUATING Alertness + REVERSIBLE Medical Cause (Check SpO2, UTI, Retention, Meds, Pain)! Dementia = SLOW Insidious + Intact Consciousness!'
  },
  {
    id: 'gr-cg-02',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 84-year-old resident with moderate <mark>Alzheimer dementia</mark> becomes tearful every afternoon around 5 PM asking to leave the memory-care dining room: "<mark>I have to walk home right now to cook dinner for my little kids before the school bus arrives!</mark>" Her children are actually in their 50s. What is the BEST therapeutic response (<mark>Validation + Gentle Redirection</mark>)?',
    cues: 'Moderate-Late Dementia Communication | <mark>Do NOT Harshly Argue/Confront ("Your Kids Are 50 Years Old!") → VALIDATE Underlying Emotion + Reassure Safety + Distract/Redirect Calmly</mark>',
    options: [
      { key: 'A', text: '"Mrs. Lane, remember you’re 84 and your children grew up 35 years ago! You live in a nursing home now!"' },
      { key: 'B', text: '<mark>"You always took such loving care of your family and worked hard making dinner. Your children are safe right now—while we wait, can you help me fold these warm napkins before supper?"</mark>' },
      { key: 'C', text: 'Lock her in her bedroom until 8 PM sundowning passes.' },
      { key: 'D', text: 'Promise falsely, "Your husband is pulling his car up front right now in 5 minutes."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Contrast <mark>Delirium / Early Mild Dementia</mark> (simple factual reorientation helps!) vs <mark>Moderate-Severe Dementia</mark> where forcing harsh memory failure ("Your husband died 10 years ago!") inflicts repeated grief trauma and rage! Instead use <mark>VALIDATION THERAPY + REDIRECTION</mark>: honor the real love/feeling (<mark>"You took great care of your kids"</mark>), avoid lying about pickups, and offer a comforting familiar purposeful task (<mark>folding towels, music, snack</mark>)!',
    distractorAudit: {
      A: 'Confrontation Distress: Forcing memory failure in moderate dementia triggers humiliation and agitation.',
      B: 'Correct Validation + Redirection: Honors caring role, reassures safety without false promises, engages comforting hands-on task.',
      C: 'Illegal Seclusion Hazard: Increases sundowning panic and wandering falls.',
      D: 'False Lie Trap: False promises collapse trust 5 minutes later when no car appears.'
    },
    masteryRule: 'Moderate-Severe Dementia = Validate Emotion + Avoid Harsh Memory Tests + Calm Purposeful Redirection! (Save Reality Orientation For Early Stage / Delirium!)'
  },
  {
    id: 'gr-cg-03',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>environmental strategy</mark> specifically softens late-afternoon <mark>SUNDOWNING agitation</mark> in residents with Alzheimer dementia?',
    cues: 'Sundowning Prevention | <mark>Bright Daytime Daylight Exposure, Minimize Evening Shadows (Soft Well-Lit Rooms), Structured Calm Routine, Restrict Late Afternoon Caffeine/Naps, Low Glare/Noise</mark>',
    options: [
      { key: 'A', text: 'Schedule noisy medical baths and large family parties at 7:00 PM under flickering shadows.' },
      { key: 'B', text: '<mark>Maximize bright morning/daytime natural light, keep late-afternoon rooms evenly illuminated (eliminate eerie shadows), maintain calm predictable twilight routine, and cut caffeine/long daytime naps</mark>.' },
      { key: 'C', text: 'Administer PRN haloperidol and diphenhydramine every evening at 4:00 PM.' },
      { key: 'D', text: 'Turn off all hallway lights at 4 PM so residents feel sleepy earlier.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sundowning spikes at dusk when <mark>dimming shadows, circadian melatonin decline, fatigue, and sensory confusion</mark> distort visual perceptions! Even bright indoor evening lighting (no shadows!), morning sunlight, daytime structured activity without long naps, soothing music, and basic comfort checks (toileting/pain/hunger!) drastically reduce sundowning without lethal elderly sedative/antipsychotic harm!',
    distractorAudit: {
      A: 'Sensory Overload Trigger: Chaotic evening noise and bathing trigger intense sundowning aggression.',
      B: 'Correct Non-Pharm Bundle: Bright day light + shadow-free twilight + calm routine + zero afternoon caffeine.',
      C: 'Black Box / Beers Hazard: Antipsychotics raise dementia death (CVA/cardiac Black Box!); diphenhydramine triggers acute delirium!',
      D: 'Shadow Illusion Trap: Darkening hallways at 4 PM worsens visual illusions and wandering falls.'
    },
    masteryRule: 'Sundowning Care = Morning Light + Evening Even Lighting (No Shadows!) + Toilet/Pain Check + Calm Music (NEVER Antipsychotics/Benadryl First!)'
  },
  {
    id: 'gr-cg-04',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>diagnostic & nursing comparison</mark> cleanly distinguishes <mark>PSEUDODEMENTIA (Depression in Older Adults)</mark> from true <mark>ALZHEIMER DEMENTIA</mark>?',
    cues: 'Depression (Pseudodementia) vs Alzheimer Dementia | <mark>Depression = Rapid Onset, Answers "I DON’T KNOW!" With Insight & Distress Over Memory; Dementia = Slow Onset, Hides/Confabulates Errors ("Near-Miss") Without Noticing Deficit!</mark>',
    options: [
      { key: 'A', text: '<mark>Depressed elders often reply "I don’t know" with little effort and express intense distress over memory lapses (reversible with depression treatment); Alzheimer patients try to cover gaps (confabulate / "near-miss") and often minimize or seem unaware of severe errors</mark>.' },
      { key: 'B', text: 'Alzheimer dementia clears completely after 4 weeks of sertraline.' },
      { key: 'C', text: 'Depressed elders always have positive amyloid plaques and gradual 5-year decline.' },
      { key: 'D', text: 'Only vascular stroke causes daytime sadness.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Classic Geropsychiatric differential! Older adults with severe depression present looking "demented" (<mark>pseudodementia</mark>)—slow speech, poor concentration—yet on cognitive testing they complain bitterly about forgetting and give up quickly (<mark>"I don’t know, my memory is ruined!"</mark>). Treating depression <mark>restores baseline cognition</mark>! True dementia tries hard, <mark>confabulates</mark>, and loses insight (<mark>anosognosia</mark>)!',
    distractorAudit: {
      A: 'Correct Classic Clue: "I don’t know" + high self-distress = Depression (treatable!); Confabulating/hiding deficits = Dementia.',
      B: 'Untrue Prognosis: True Alzheimer’s only slows modestly with cholinesterase inhibitors—depression is what reverses cleanly!',
      C: 'Wrong Pathology: Amyloid/tau characterizes Alzheimer disease, not depression.',
      D: 'False Exclusivity: Depression occurs widely across aging.'
    },
    masteryRule: 'Depression Pseudodementia = Complains About Memory & Answers "I Don’t Know" (Reversible!) | Dementia = Confabulates / Minimizes Deficits (Progressive)!'
  },
  {
    id: 'gr-cg-05',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with mild-to-moderate Alzheimer disease starts <mark>DONEPEZIL (Aricept)</mark> daily at bedtime. What <mark>realistic therapeutic expectation & cardinal side effects</mark> MUST the nurse teach the family?',
    cues: 'Donepezil / Cholinesterase Inhibitors | <mark>MODEST Temporary Slowing Only (Not a Cure!); Watch GI Cramping/Nausea/Diarrhea, Vivid Nightmares, BRADYCARDIA/Syncope & Bronchospasm!</mark>',
    options: [
      { key: 'A', text: 'Expect permanent regeneration of lost brain neurons restoring full teenage memory within 1 month.' },
      { key: 'B', text: '<mark>Explain it modestly slows cognitive decline temporarily (does NOT cure or halt underlying disease), and report dizziness/syncope/BRADYCARDIA (excess cholinergic vagal tone!), GI nausea/diarrhea, or vivid dreams</mark>.' },
      { key: 'C', text: 'Combine with nightly diphenhydramine (Benadryl) to boost acetylcholine effects.' },
      { key: 'D', text: 'Give double doses on days the resident feels more forgetful.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Alzheimer pharmacology inside out: (1) <mark>Cholinesterase inhibitors (Donepezil, Rivastigmine patch, Galantamine)</mark> raise brain acetylcholine → modest temporary slowdown only! Watch <mark>vagal BRADYCARDIA / heart block / syncope falls, GI nausea/diarrhea/weight loss, insomnia/vivid nightmares (switch bedtime dose to morning if nightmares disturb!)</mark>. (2) <mark>Memantine (Namenda)</mark> blocks excess glutamate/NMDA excitotoxicity in <mark>moderate-to-severe stage</mark>. NEVER mix Donepezil (pro-cholinergic) with anticholinergic Benadryl (they cancel each other out and worsen confusion)!',
    distractorAudit: {
      A: 'False Cure Expectation: Donepezil slows symptom progression modestly—never cures or reverses neuron death.',
      B: 'Correct Teaching: Modest temporary benefit + monitor cholinergic bradycardia/syncope + GI side effects.',
      C: 'Pharmacologic Antagonism Trap: Anticholinergic Benadryl blocks acetylcholine directly, canceling Donepezil and worsening delirium!',
      D: 'Toxicity Error: Doubling causes severe cholinergic crisis (bradycardia, vomiting, bronchospasm).'
    },
    masteryRule: 'Donepezil (Aricept) = Slows Decline Modestly (No Cure!) + Watch BRADYCARDIA/Syncope & Nausea/Diarrhea + NEVER Give With Anticholinergics!'
  },
  {
    id: 'gr-cg-06',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>wandering safety modification</mark> protects an ambulatory resident with moderate dementia in a skilled nursing facility WITHOUT using chemical or physical restraints?',
    cues: 'Wandering Safe Environmental Design | <mark>Camouflage Exit Doors (Murals/Stop Signs), Motion/Alarm Bracelets, Low Bed With Floor Mats, Move Room Near Nurses’ Station, Safe Enclosed Walking Garden</mark>',
    options: [
      { key: 'A', text: 'Raise all 4 full bedrails up at night and tie a waist vest restraint.' },
      { key: 'B', text: '<mark>Place visual camouflage/strip barriers across exit doors, use wearable wander-guard alarm bracelets, position bed low with cushioned floor mats, assign room near station, and offer safe enclosed circular walking paths</mark>.' },
      { key: 'C', text: 'Administer PRN IM lorazepam whenever the client stands up to walk.' },
      { key: 'D', text: 'Hide the client’s eyeglasses and slippers so they stay in bed.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '4 bedrails UP = <mark>a physical restraint that causes fatal neck/chest entrapment and climbing-over hip fractures</mark>! Safe wandering protection uses <mark>wander alarms, disguised exit murals/visual tape strips, safe circular indoor/garden loops, low beds + floor pads, and keeping eyeglasses/hearing aids/well-lit paths intact</mark>!',
    distractorAudit: {
      A: 'Entrapment & Restraint Error: 4 full rails + vest restraint increase deadly strangulation & fall height.',
      B: 'Correct Least-Restrictive Design: Visual exit blocks + wander-guard + safe loop + low bed.',
      C: 'Chemical Restraint Trap: PRN benzos in elderly trigger falls and paradoxical agitation!',
      D: 'Sensory Deprivation Hazard: Hiding glasses causes falls and hallucinations.'
    },
    masteryRule: 'Wandering Dementia = ZERO 4-Side-Rails or PRN Benzos → Use Wander-Guard Bracelet, Low Bed + Mats, Camouflaged Exits, Safe Circular Loop!'
  },
  {
    id: 'gr-cg-07',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>VASCULAR DEMENTIA</mark> vs <mark>LEWY BODY DEMENTIA</mark> vs <mark>ALZHEIMER DISEASE</mark> cleanly by hallmark clinical pattern:',
    cues: 'Major Dementia Subtypes | <mark>Alzheimer = Smooth Gradual Short-Term Memory Loss; Vascular = "STEPWISE" Sudden Drops Post-TIA/Stroke; Lewy Body = Early Vivid VISUAL Hallucinations + Parkinsonism + Severe Antipsychotic Sensitivity!</mark>',
    options: [
      { key: 'A', text: '<mark>Alzheimer progresses smoothly/gradually; Vascular shows abrupt "STEPWISE" decline following focal strokes/HTN; Lewy Body presents early with fluctuating attention, vivid realistic visual hallucinations, REM sleep acting-out, Parkinsonian shuffling, and life-threatening hypersensitivity to haloperidol!</mark>' },
      { key: 'B', text: 'Lewy Body dementia is safely cured with high-dose IM haloperidol 10 mg.' },
      { key: 'C', text: 'Frontotemporal dementia features early severe Alzheimer short-term memory loss while social politeness stays flawless.' },
      { key: 'D', text: 'Vascular dementia has zero connection to hypertension, diabetes, or atrial fibrillation.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know these 3 diagnostic clues: <mark>Alzheimer</mark> = smooth gradual amnesia/aphasia/apraxia; <mark>Vascular</mark> = <mark>STEPWISE</mark> jumps down after small strokes (control BP/lipids/antiplatelets!); <mark>Lewy Body</mark> = <mark>Visual hallucinations + Parkinson rigidity + extreme neuroleptic sensitivity</mark> (giving haloperidol can cause fatal catatonic collapse!). <mark>Frontotemporal (Pick’s)</mark> = early socially inappropriate <mark>personality/disinhibition shift</mark> BEFORE memory drops!',
    distractorAudit: {
      A: 'Correct Neurocognitive Comparison: Smooth (Alzheimer) vs Stepwise (Vascular) vs Visual Hallucinations + Parkinsonism (Lewy Body).',
      B: 'Lethal Neuroleptic Trap: Lewy Body patients suffer catastrophic neuroleptic reactions to typical antipsychotics like haloperidol!',
      C: 'Reversed Symptom Order: Frontotemporal hits personality/behavior/language FIRST while early memory stays relatively intact.',
      D: 'Wrong Risk Factors: HTN, diabetes, smoking, and AFib are top vascular dementia causes.'
    },
    masteryRule: 'Smooth Decline = Alzheimer | Stepwise Drops = Vascular (Control BP!) | Early Visual Hallucinations + Parkinsonism = Lewy Body (NO Haloperidol!) | Disinhibited Behavior First = Frontotemporal!'
  },
  {
    id: 'gr-cg-08',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>normal physiologic aging changes</mark> vs <mark>ABNORMAL pathologic red flags</mark> guide geriatric physical assessment accurately?',
    cues: 'Normal Aging vs Pathology | <mark>Normal = Presbyopia, Presbycusis (High-Pitch Loss), Stiffer Vessels (Wider Pulse Pressure), Mildly Reduced GFR, Nocturia; ABNORMAL = Sudden Delirium, New Dysphagia, Stress/Urge Incontinence Accepted as Untreatable, Orthostatic Syncope</mark>',
    options: [
      { key: 'A', text: 'Acute nighttime confusion and 2-word disorientation are inevitable normal aging changes.' },
      { key: 'B', text: '<mark>Presbycusis (high-frequency hearing loss), presbyopia (near-focus lens stiffening), slightly stiffer arteries/systolic creep, and decreased skin turgor over forearm (assess sternum/clavicle instead!) are normal—whereas acute confusion, urinary incontinence, and sudden loss of independence are PATHOLOGIC and must be investigated!</mark>' },
      { key: 'C', text: 'Normal aging shrinks total brain capacity by 60% causing daily wandering by age 75.' },
      { key: 'D', text: 'Heart rate at rest normally doubles to 130/min after age 70.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Top geriatrics board principle: <mark>Confusion, urinary incontinence, falling, and acute weight loss are NEVER "just normal old age"</mark>—always investigate reversible pathology! Check <mark>skin turgor on the FOREHEAD or STERNUM/CLAVICLE</mark> in elders because normal age-related dermal elastin loss makes hand-dorsum tenting falsely look dehydrated!',
    distractorAudit: {
      A: 'Ageism Trap: Acute confusion is NEVER normal aging—always screen delirium triggers!',
      B: 'Correct Separation: Distinguishes expected sensory/vascular/forearm elastin aging from treatable disease.',
      C: 'Ageism Myth: Healthy aging preserves orientation and functional judgment.',
      D: 'Opposite Change: Elderly SA-node fibrosis slows maximal heart rate responsiveness under stress!'
    },
    masteryRule: 'Never Blame "Just Old Age" For Confusion, Incontinence, or Falls! Check Skin Turgor at STERNUM/FOREHEAD (Not Back of Hand)!'
  },
  {
    id: 'gr-cg-09',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 82-year-old widow recovering in the hospital from mild dehydration has <mark>mild presbycusis (high-frequency hearing loss)</mark> and frequently mishears hurried female staff voices. What <mark>communication technique</mark> improves comprehension IMMEDIATELY?',
    cues: 'Presbycusis Communication | <mark>Face Directly in Good Light (Lip Reading), Lower Vocal PITCH (Not Shouting High-Pitched!), Short Clear Sentences, Eliminate Background TV Noise, Verify Hearing Aid Battery/Wax</mark>',
    options: [
      { key: 'A', text: 'Stand behind her shoulder and shout loudly in a high-pitched voice while the TV blasts.' },
      { key: 'B', text: '<mark>Mute background TV/hall noise, stand facing her directly in clear light at eye level, speak slowly in a slightly LOWER vocal pitch using clear simple phrases, and verify functional clean hearing aids</mark>.' },
      { key: 'C', text: 'Address all discharge instructions exclusively to her daughter while ignoring the alert client.' },
      { key: 'D', text: 'Cover your mouth with a clipboard while speaking quickly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In <mark>presbycusis</mark>, high-frequency hair cells fail first—so <mark>shouting loudly raises pitch</mark> and distorts words even worse! Lowering vocal pitch calmly, cutting background noise, facing directly for lip cues, and checking for impacted <mark>cerumen wax or dead hearing-aid batteries</mark> transform comprehension cleanly.',
    distractorAudit: {
      A: 'Pitch/Noise Error: Shouting spikes pitch and background TV scrambles high consonants.',
      B: 'Correct Presbycusis Technique: Low pitch + eye-level lighting + quiet room + hearing aid check.',
      C: 'Dignity Violation: Excluding an alert competent elder infantilizes the client.',
      D: 'Blocks Lip Cues: Hiding mouth eliminates visual speech reinforcement.'
    },
    masteryRule: 'Presbycusis = High-Frequency Hearing Loss → Lower Your Voice PITCH, Face Clearly in Light, Mute TV, Check Wax/Batteries (Don’t Shout)!'
  },
  {
    id: 'gr-cg-10',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>cardinal cognitive deficits ("4 A’s of Alzheimer Disease")</mark> correlate with late-stage functional safety hazards like burns, choking, and medication errors?',
    cues: '4 A’s of Alzheimer Dementia | <mark>Amnesia (Memory Loss), Aphasia (Language/Speech), Apraxia (Unable to Perform Learned Motor Tasks Like Buttoning/Toothbrushing), Agnosia (Fails to Recognize Objects/Faces Like Stove/Fork)</mark>',
    options: [
      { key: 'A', text: '<mark>Amnesia (memory loss), Aphasia (expressive/receptive language decline), Apraxia (inability to execute purposeful motor tasks despite intact muscles), and Agnosia (inability to recognize familiar objects/faces such as a toothbrush or hot stove)</mark>.' },
      { key: 'B', text: 'Anhedonia, Alogia, Ataxia, and Anasarca.' },
      { key: 'C', text: 'Asthma, Anemia, Arrhythmia, and Acidosis.' },
      { key: 'D', text: 'Akathesia, Anorexia, Amenorrhea, and Ascites.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Safety plans flow straight from the <mark>4 A’s</mark>: <mark>Agnosia</mark> (puts hairspray in coffee or fails to recognize toilet/spouse!) → label rooms with <mark>pictures + color contrast</mark> & lock toxic cleaners! <mark>Apraxia</mark> (forgets step-by-step dressing sequence) → hand one clothing item at a time! <mark>Aphasia</mark> → short simple one-step directions! <mark>Dysphagia</mark> late stage → upright positioning, thick fluids, small bites!',
    distractorAudit: {
      A: 'Correct 4 A’s: Amnesia, Aphasia, Apraxia, Agnosia.',
      B: 'Wrong Syndromes: Mixes schizophrenia negatives & CHF edema.',
      C: 'Medical Terms: Unrelated to Alzheimer diagnostic 4 A’s.',
      D: 'Mixed Terms: Unrelated.'
    },
    masteryRule: 'Alzheimer 4 A’s = Amnesia + Aphasia (Language) + Apraxia (Motor Steps) + Agnosia (Object/Face Recognition)!'
  },
  {
    id: 'gr-cg-11',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>mealtime intervention</mark> keeps caloric intake high while preventing silent aspiration in a client with <mark>advanced Alzheimer dementia and apraxia/distractibility</mark>?',
    cues: 'Advanced Dementia Nutrition & Dysphagia | <mark>Quiet Distraction-Free Dining, One Food/Utensil At a Time, High-Contrast Plate vs Tablecloth, Upright 90° Chin-Tuck If Dysphagia, Hand Finger Foods Gently</mark>',
    options: [
      { key: 'A', text: 'Place 7 different small dishes, complex silverware, and hot coffee all in front of the client at once while loud TV plays.' },
      { key: 'B', text: '<mark>Serve one simple course at a time in a quiet calm area using contrasting plate/table colors (e.g., red/blue plate on white mat), sit upright 90°, cue gently one bite at a time, and offer nutritious finger foods if utensil apraxia impairs eating</mark>.' },
      { key: 'C', text: 'Pour fluids through a thin fast straw while reclining at 20°.' },
      { key: 'D', text: 'Rush feeding rapidly in 5 minutes and lay flat immediately afterward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Visual contrast sensitivity declines markedly in Alzheimer disease (<mark>white mashed potatoes on a white plate on a white tablecloth literally turn invisible!</mark>). Serving <mark>one dish at a time on high-contrast dishes</mark> in a quiet room, sitting upright 90° (stay upright 30 min after!), and offering easy finger foods combat starvation and aspiration pneumonia!',
    distractorAudit: {
      A: 'Overwhelm/Visual Chaos: Too many items + TV scatter distractible dementia attention.',
      B: 'Correct Adaptive Feeding: Color contrast + one dish + upright 90° + calm pacing + finger-food backup.',
      C: 'Aspiration Hazard: Reclining + fast thin straw floods weak swallowing reflex!',
      D: 'Pocketing/Aspiration Hazard: Rushing causes cheek pocketing and fatal reflux aspiration.'
    },
    masteryRule: 'Dementia Meals = Quiet Room + One Course At a Time + High-Contrast Plate + Upright 90° (+ 30 Min Post) + Finger Foods If Utensil Apraxia!'
  },
  {
    id: 'gr-cg-12',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>hospital fall-prevention & delirium-prevention protocol</mark> is clinically proven to cut inpatient geriatric falls without restraining mobility?',
    cues: 'Hospital Elder Life Delirium/Fall Bundle | <mark>Non-Skid Socks, Glasses & Hearing Aids ON, Low Bed, Call Light + Commode Near, Clear Pathway, Scheduled Toileting Q2H, Early PT Mobility</mark>',
    options: [
      { key: 'A', text: 'Keep the bed in highest position with 4 bedrails locked up and insert routine Foley catheter so patient stays dry.' },
      { key: 'B', text: '<mark>Place bed in lowest locked position with 2 upper rails only, ensure clean eyeglasses & working hearing aids, offer scheduled toileting Q2H, clear cluttered cords, provide non-skid footwear, and encourage supervised ambulation</mark>.' },
      { key: 'C', text: 'Give zolpidem 10 mg HS to keep frail elders asleep continuously.' },
      { key: 'D', text: 'Turn bathroom lights off completely at night to save energy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Preventing iatrogenic hospital harm (<mark>CAUTI, falls, deconditioning, delirium</mark>) means: <mark>NEVER place unnecessary Foley catheters</mark> ("tether trap" drives delirium + falls + CAUTI!), avoid sedatives, keep bed low with <mark>upper 2 rails ONLY</mark>, leave <mark>glasses/hearing aids ON</mark>, use <mark>scheduled Q2H toileting</mark> (most hospital falls happen rushing unattended to the bathroom at night!), and keep a soft bathroom nightlight!',
    distractorAudit: {
      A: 'Multiple Harm Triggers: High bed + 4 rails = restraint/entrapment fall; unnecessary Foley = CAUTI + delirium!',
      B: 'Correct Bundle: Low bed + sensory aids + Q2H toileting + non-skid socks + clutter-free floor.',
      C: 'Beers Criteria Hazard: Hypnotic sleeping pills spike elderly nighttime hip fracture falls!',
      D: 'Nighttime Trip Hazard: Soft bathroom/path lighting prevents missteps.'
    },
    masteryRule: 'Geriatric Safety = Avoid Foleys/Sedatives/4-Rails → Glasses & Hearing Aids ON + Low Bed + Scheduled Q2H Toileting + Clear Floor + Non-Skid Socks!'
  },
  {
    id: 'gr-cg-13',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An exhausted adult daughter caring full-time at home for her father with late-stage Alzheimer dementia confides while weeping: "<mark>He doesn’t even know my name anymore, keeps me awake every night wandering, and sometimes I feel angry enough to scream at him!</mark>" What is the nurse’s PRIORITY intervention?',
    cues: 'Caregiver Role Strain Prevention | <mark>Validate Guilt-Free Exhaustion, Screen Safety Gently, Activate Respite Care / Adult Day Health / Support Groups Immediately</mark>',
    options: [
      { key: 'A', text: 'Scold her sternly: "A loving daughter should NEVER feel frustrated with a sick parent!"' },
      { key: 'B', text: '<mark>Validate her exhaustion nonjudgmentally ("Caring 24/7 is deeply exhausting and anger is an honest signal you need relief"), assess home safety gently, and connect immediately with respite care, adult day programs, and Alzheimer caregiver support</mark>.' },
      { key: 'C', text: 'Tell her to stay awake 24 hours a day beside his bed without outside help.' },
      { key: 'D', text: 'Change the subject to his blood pressure medications only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unrelieved <mark>Caregiver Role Strain</mark> is the #1 precursor to elder neglect/abuse and caregiver breakdown! Validating burnout calmly without shaming empowers exhausted families to accept <mark>respite care, home health aides, adult day care, and caregiver support groups</mark> before harm occurs.',
    distractorAudit: {
      A: 'Shaming Trap: Scolding deepens caregiver isolation and conceals escalating abuse risk.',
      B: 'Correct Priority Intervention: Empathic burnout validation + concrete respite/support relief.',
      C: 'Burnout Accelerator: 24/7 sleepless solo care causes collapse.',
      D: 'Avoidance Error: Ignoring acute caregiver crisis misses major safety intervention.'
    },
    masteryRule: 'Caregiver Burnout = Validate Exhaustion Without Shame + Screen Safety + Connect to Respite Care & Support Groups!'
  },
  {
    id: 'gr-cg-14',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'When performing a <mark>Mini-Cog cognitive screen</mark> in primary care (<mark>3-word recall + Clock Drawing Test</mark>), an older client recalls only 1 of 3 words and draws all numbers bunched onto the right half of the clock circle. What does this screen prompt?',
    cues: 'Mini-Cog Screening Interpretation | <mark>0 Words OR (1–2 Words + Abnormal Clock Drawing) = Positive Screen → Comprehensive Dementia/Reversible Medical Workup (TSH, B12, CMP, Meds, Depression!)</mark>',
    options: [
      { key: 'A', text: 'Normal expected aging requiring zero follow-up.' },
      { key: 'B', text: '<mark>Positive screen for cognitive impairment — perform comprehensive reversible medical evaluation first (TSH, Vitamin B12, folate, electrolytes/renal, syphilis/med review, depression PHQ-9) before diagnosing irreversible dementia</mark>.' },
      { key: 'C', text: 'Immediate guardianship court filing without any lab tests.' },
      { key: 'D', text: 'Start risperidone 4 mg daily automatically.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the reversible dementia mimics (<mark>DEMENTIA / Vit B12, Hypothyroidism TSH, Depression, Drugs, subdural hematoma, UTI/Electrolytes</mark>)! Positive Mini-Cog (<mark>visuospatial clock defect + impaired recall</mark>) is a screening flag—NOT a diagnosis—requiring complete reversible lab & medication review!',
    distractorAudit: {
      A: 'Missed Impairment: Crowded half-clock + 1/3 recall is abnormal (positive screen).',
      B: 'Correct Next Step: Check reversible medical/metabolic/drug/mood mimics FIRST (B12, TSH, CMP, med list, depression)!',
      C: 'Premature Legal Action: Never strip autonomy from a single screening score without full medical/capacity eval.',
      D: 'Harmful Antipsychotic Error: Risperidone does not treat amnesia and raises stroke/death risk in elders!'
    },
    masteryRule: 'Positive Cognitive Screen (Mini-Cog/MMSE) → ALWAYS Rule Out Reversible Causes First: B12 + TSH + Med Review + Depression + Electrolytes!'
  },
  {
    id: 'gr-cg-15',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which legal directive preserves an alert 74-year-old client’s authentic <mark>end-of-life and dementia medical wishes BEFORE decision-making capacity declines</mark>?',
    cues: 'Advance Directives & Capacity | <mark>Living Will (Treatment Preferences) + Durable Power of Attorney for Healthcare (DPOAH — Surrogate Decisions When Incapacitated) Executed While Competent!</mark>',
    options: [
      { key: 'A', text: 'Wait until the client reaches end-stage silent dementia so the family guesses alone.' },
      { key: 'B', text: '<mark>Complete BOTH a Living Will (specifying CPR, ventilator, and feeding tube wishes) AND a Durable Power of Attorney for Healthcare (naming a trusted proxy) while decisional capacity is still intact</mark>.' },
      { key: 'C', text: 'Ask the nurse to sign legally as the surrogate financial power of attorney.' },
      { key: 'D', text: 'Assume having a DNR bracelet automatically cancels pain medication.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Advance Directives clearly: <mark>Living Will</mark> states concrete treatments desired/declined at terminal end-of-life; <mark>Durable Power of Attorney for Healthcare (Healthcare Proxy)</mark> lets a chosen surrogate speak across unpredictable medical scenarios ONLY IF the client loses capacity! Note: <mark>DNR NEVER stops active medical care, oxygen, antibiotics, or aggressive comfort/pain control</mark>!',
    distractorAudit: {
      A: 'Missed Capacity Window: Advance directives cannot be newly executed once decisional capacity is lost!',
      B: 'Correct Proactive Legal Plan: Living Will + Healthcare Proxy while fully competent.',
      C: 'Ethical Conflict: Nurses/hospital staff must NOT act as patients’ legal surrogate or witness if prohibited by facility policy.',
      D: 'Common Myth: DNR means No Chest Compressions/Intubation ONLY if arrest occurs—full comfort/care continues!'
    },
    masteryRule: 'Advance Directives (While Competent!): Living Will (Exact Wishes) + Healthcare Proxy/DPOAH (Trusted Voice When Incapacitated) — DNR Still Gets Full Comfort/Care!'
  },
  {
    id: 'gr-cg-16',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>older-adult sudden neurologic symptom</mark> 3 weeks after a seemingly minor slip-and-fall hitting the head (while taking apixaban or aspirin) indicates a <mark>CHRONIC SUBDURAL HEMATOMA</mark> rather than primary Alzheimer dementia?',
    cues: 'Chronic Subdural Hematoma Trap in Elders | <mark>Age-Related Brain Atrophy Stretches Bridging Veins → Minor Fall + Anticoagulant → Gradual/Subacute Headache, Lethargy, Hemiparesis Weeks Later</mark>',
    options: [
      { key: 'A', text: 'Stable mild presbyopia.' },
      { key: 'B', text: '<mark>Subacute progressive confusion, fluctuating drowsiness, worsening headache, and slight one-sided leg dragging 2–3 weeks after a mild head bump while on anticoagulation — get STAT Head CT!</mark>' },
      { key: 'C', text: 'Normal presbycusis over 10 years.' },
      { key: 'D', text: 'Gradual osteoarthritis finger swelling.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Aging shrinks brain parenchyma, stretching fragile cortical bridging veins inside a fixed skull space! Even a minor bump without initial LOC slowly leaks venous blood over <mark>weeks</mark>—especially on <mark>warfarin, apixaban, rivaroxaban, or clopidogrel</mark>—mimicking dementia/stroke until <mark>STAT non-contrast Head CT</mark> saves their life!',
    distractorAudit: {
      A: 'Benign Vision Aging: Unrelated.',
      B: 'Correct Urgent Catch: Post-fall delayed neuro decline on anticoagulant = Subdural Hematoma → STAT Head CT!',
      C: 'Benign Sensory Aging: Decades-long high-pitch drop.',
      D: 'Musculoskeletal Aging: Unrelated to head trauma.'
    },
    masteryRule: 'Elder Minor Fall + Anticoagulant + Confusion/Lethargy/Weakness Weeks Later = Chronic SUBDURAL HEMATOMA → STAT Non-Contrast Head CT!'
  },
  {
    id: 'gr-cg-17',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which intervention safely prevents <mark>aspiration and malnutrition</mark> in a palliative end-stage dementia client versus when a family asks about surgical <mark>PEG feeding tube placement</mark>?',
    cues: 'End-Stage Dementia Nutrition Ethics | <mark>Careful Hand-Feeding ("Comfort Feeding") Outperforms PEG Tubes (PEG Fails to Prolong Life, Increases Agitation/Aspiration/Pressure Ulcers in Advanced Dementia)</mark>',
    options: [
      { key: 'A', text: 'Tell the family a surgical PEG tube cures aspiration risk completely and prevents pressure injuries in end-stage dementia.' },
      { key: 'B', text: '<mark>Educate gently that evidence shows PEG feeding tubes in advanced dementia do NOT prolong survival or stop aspiration (and often trigger restraints/pulls/diarrhea), recommending attentive small-bite Comfort Hand-Feeding instead</mark>.' },
      { key: 'C', text: 'Syringe-squirt thick puree rapidly into a semi-reclined sleepy mouth.' },
      { key: 'D', text: 'Use thin watery broth through a straw for faster hydration.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Top evidence-based palliative nursing guideline (AGS / Choosing Wisely): <mark>Feeding tubes in advanced end-stage dementia do NOT prolong life, heal ulcers, or prevent aspiration of oral secretions</mark>—and trigger agitation requiring wrist restraints! Attentive <mark>comfort hand-feeding</mark> honors taste pleasure and human closeness safely.',
    distractorAudit: {
      A: 'Evidence Myth: PEG tubes worsen reflux aspiration, agitation, and infection in end-stage dementia.',
      B: 'Correct Evidence-Based Counseling: Honest compassionate support for comfort hand-feeding over futile PEG tubes.',
      C: 'Aspiration Hazard: Never force food rapidly into a sleepy/reclined patient.',
      D: 'Aspiration Hazard: Thin liquids through straws choke dysphagic elders.'
    },
    masteryRule: 'Advanced End-Stage Dementia = Comfort Hand-Feeding > PEG Tubes (PEG Does Not Extend Life or Stop Aspiration & Triggers Restraints)!'
  },
  {
    id: 'gr-cg-18',
    domains: ['geriatrics-cognition'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which hospitalized 81-year-old client requires the <mark>FIRST immediate nursing assessment</mark>?',
    cues: 'Geriatric Cognition Triage | <mark>New Sudden Delirium + SpO2 Drop / Acute Flank Pain vs Chronic Stable Memory Loss</mark>',
    options: [
      { key: 'A', text: 'An 85-year-old resident with chronic Alzheimer dementia asking the aide for a third time what time lunch is.' },
      { key: 'B', text: '<mark>An 81-year-old post-op cholecystectomy client who was alert 2 hours ago, now suddenly confused, pulling oxygen mask off, HR 118, SpO2 87%</mark>.' },
      { key: 'C', text: 'A 79-year-old elder asking help fastening his hearing aid battery.' },
      { key: 'D', text: 'An 88-year-old resident with mild osteoarthritis requesting warm socks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Acute sudden confusion + HR 118 + SpO2 87%</mark> is textbook <mark>HYPOXIC DELIRIUM</mark> (atelectasis, pulmonary embolism, pneumonia, fluid overload)! Oxygenate/check airway & lungs FIRST before assuming behavioral dementia!',
    distractorAudit: {
      A: 'Baseline Dementia: Repetitive questioning is chronic stable baseline.',
      B: 'Correct #1 ABC Emergency: Acute hypoxia (SpO2 87%) presenting as sudden delirium!',
      C: 'Routine Assistance: Non-urgent sensory support.',
      D: 'Comfort Care: Non-emergent.'
    },
    masteryRule: 'New Sudden Confusion in Hospitalized Elder = Hypoxia Until Proven Otherwise! Check SpO2, Temp, Urine, Retention, & Pain FIRST!'
  },
  {
    id: 'gr-cg-19',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which characteristics cleanly distinguish <mark>ACUTE DELIRIUM</mark> from <mark>CHRONIC DEMENTIA</mark>? <mark>Select all that apply.</mark>',
    cues: 'Delirium vs Dementia Comparison | <mark>Delirium = Rapid Hours–Days Onset, Fluctuating Attention/Awareness ("Sun-Up Better, Dusk Worse"), Reversible Physiological Cause, Visual Hallucinations</mark>',
    options: [
      { key: 'A', text: '<mark>Abrupt sudden onset developing over hours to a few days rather than years</mark>.' },
      { key: 'B', text: '<mark>Rapidly fluctuating alertness and attention span ("lucid at 9 AM, thrashing and hallucinating at 2 PM")</mark>.' },
      { key: 'C', text: '<mark>Typically REVERSIBLE once the underlying trigger (hypoxia, UTI, electrolyte shift, urinary retention, medication) is corrected</mark>.' },
      { key: 'D', text: '<mark>Prominent visual illusions/hallucinations and disrupted sleep-wake cycle</mark>.' },
      { key: 'E', text: 'Steady smooth progressive loss of memory over 4–8 years with clear daytime alertness.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>Delirium = Medical Emergency, Sudden, Fluctuating, Reversible, Attention Shot</mark>. Option E defines <mark>Alzheimer Dementia</mark>. Note also: elders WITH chronic dementia can get superimposed <mark>delirium</mark> ("delirium superimposed on dementia") anytime a UTI, fecal impaction, or pain strikes!',
    distractorAudit: {
      A: 'Delirium Hallmark: Acute onset.',
      B: 'Delirium Hallmark: Waxing/waning fluctuations.',
      C: 'Delirium Hallmark: Potentially reversible medical trigger.',
      D: 'Delirium Hallmark: Vivid visual hallucinations & inverted sleep cycle.',
      E: 'Dementia Hallmark: Slow 4–8 yr gradual progression with clear alertness.'
    },
    masteryRule: 'Delirium 4 Signs = Sudden + Fluctuating Awareness + Visual Illusions + Reversible Cause (UTI / Hypoxia / Meds / Constipation / Retention)!'
  },
  {
    id: 'gr-cg-20',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-yield reversible medical triggers</mark> should the nurse check immediately when a quiet elderly inpatient develops <mark>sudden unexplained nocturnal agitation / delirium</mark>? <mark>Select all that apply.</mark>',
    cues: 'Delirium Trigger Screen (DELIRIUMS) | <mark>Hypoxia (SpO2), UTI/Infection, Urinary Retention / Fecal Impaction, Medications (Anticholinergics/Opioids/Benzos), Electrolytes (Low Na+)/Hypoglycemia, Untreated Pain</mark>',
    options: [
      { key: 'A', text: '<mark>Pulse oximetry & lung assessment for HYPOXIA (pneumonia, PE, atelectasis)</mark>.' },
      { key: 'B', text: '<mark>Bladder scan for acute URINARY RETENTION and stool assessment for severe FECAL IMPACTION</mark>.' },
      { key: 'C', text: '<mark>Urinalysis/vitals for silent UTI/sepsis (elders often show confusion instead of fever!)</mark>' },
      { key: 'D', text: '<mark>Medication reconciliation for newly started anticholinergics, diphenhydramine, zolpidem, opioids, or hypoglycemia</mark>.' },
      { key: 'E', text: 'Immediate transfer to long-term locked memory unit without running vital signs or labs.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Classic geriatric pearl: <mark>Elderly UTIs and pneumonia often present with ZERO fever and ZERO dysuria—their ONLY early cue is SUDDEN NEW CONFUSION OR A FALL</mark>! Always check <mark>SpO2, glucose, bladder scan, bowel history, pain, and Beers meds</mark>!',
    distractorAudit: {
      A: 'Priority #1 Check: Hypoxia triggers instant brain confusion.',
      B: 'Hidden Elder Trigger: Bladder distension & fecal impaction cause intense painless agitation in dementia.',
      C: 'Classic Elder Presentation: Silent UTI/sepsis presents as sudden delirium/falls before fever!',
      D: 'Common Trigger: Diphenhydramine/opioids/hypoglycemia rapidly scramble elderly brains.',
      E: 'Negligent Ageism: Transferring delirium without treating medical emergencies risks death.'
    },
    masteryRule: 'Sudden Elder Confusion Checklist = SpO2 (Hypoxia!) + Fingerstick Glucose + Bladder Scan (Retention!) + Bowel/Impaction + UA/UTI + Beers Meds!'
  },
  {
    id: 'gr-cg-21',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which nursing practices optimize <mark>communication and independence in mild-to-moderate Alzheimer Dementia</mark>? <mark>Select all that apply.</mark>',
    cues: 'Dementia Supportive Care | <mark>One-Step Simple Instructions, Maintain Consistent Daily Routine, Label Doors With Pictures/Words, Large Clock/Calendar, Never Argue</mark>',
    options: [
      { key: 'A', text: '<mark>Break bathing and dressing into calm single one-step instructions ("Pick up your blue shirt")</mark>.' },
      { key: 'B', text: '<mark>Maintain a predictable daily schedule of meals, hygiene, and familiar caregivers</mark>.' },
      { key: 'C', text: '<mark>Post large-print clocks, calendars, and simple picture labels on bathroom and closet doors</mark>.' },
      { key: 'D', text: '<mark>Validate underlying emotions calmly and redirect rather than testing memory ("Remember what I told you 5 minutes ago?!")</mark>.' },
      { key: 'E', text: 'Reorganize bedroom furniture weekly to keep the brain challenged.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Predictability + one-step concrete cues preserve dignity and autonomy as executive memory fades! Changing room layout (Option E) guarantees falls and panic.',
    distractorAudit: {
      A: 'Effective: Bypasses multi-step apraxia overload.',
      B: 'Effective: Routine lowers anxiety & behavioral outbursts.',
      C: 'Effective: Visual labels compensate for agnosia & amnesia.',
      D: 'Effective: Zero shaming + gentle validation.',
      E: 'Hazard: Moving furniture disorients spatial memory and causes falls.'
    },
    masteryRule: 'Dementia Independence = Fixed Routine + Fixed Furniture + Picture Door Labels + One-Step Prompts + Zero Memory Quizzes!'
  },
  {
    id: 'gr-cg-22',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical differences separate NORMAL AGING from PATHOLOGY</mark> in adults aged 75+? <mark>Select all that apply.</mark>',
    cues: 'Healthy Aging Benchmarks | <mark>Normal = High-Pitch Hearing Loss, Presbyopia, Mildly Slower Recall Speed, Reduced Subcutaneous Fat/Thinner Skin; Pathologic = Urinary Incontinence, Sudden Falls, Acute Delirium, Unexplained Weight Loss</mark>',
    options: [
      { key: 'A', text: '<mark>Slight slowing in speed of information retrieval (while overall vocabulary and judgment stay intact) is normal aging</mark>.' },
      { key: 'B', text: '<mark>Gradual loss of near-vision lens elasticity (presbyopia) and high-pitched consonants (presbycusis) are normal aging</mark>.' },
      { key: 'C', text: '<mark>Sudden loss of bladder control (new urinary incontinence) is ABNORMAL and warrants evaluation for UTI, retention, prolapse, or diuretics</mark>.' },
      { key: 'D', text: '<mark>Decreased thirst sensation and lower total body water raise dehydration risk quickly during heat or illness</mark>.' },
      { key: 'E', text: 'Regular monthly falling and forgetting close family names are expected normal consequences of turning 75.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Aging mildly slows processing speed, lowers thirst drive, stiffens lenses/arteries, and narrows high-pitch hearing—yet <mark>recurrent falls, acute confusion, and urinary incontinence are ALWAYS treatable/abnormal red flags</mark>!',
    distractorAudit: {
      A: 'Normal: Mild retrieval slowing with intact intellect.',
      B: 'Normal: Presbyopia + presbycusis.',
      C: 'Abnormal Alert: New incontinence deserves workup—not dismissal!',
      D: 'Normal Physiologic Risk: Blunted osmoreceptor thirst sensation makes elderly vulnerable to rapid dehydration.',
      E: 'Ageism Trap: Recurrent falls & dementia amnesia are NEVER normal aging.'
    },
    masteryRule: 'Normal Elder Aging = Lower Thirst + High-Pitch Hearing Drop + Slower Recall Speed | NEVER Normal = Falls, New Incontinence, Delirium, Amnesia!'
  },
  {
    id: 'gr-cg-23',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>safety checks apply when caring for a client taking DONEPEZIL or RIVASTIGMINE patch</mark> for Alzheimer disease? <mark>Select all that apply.</mark>',
    cues: 'Cholinesterase Inhibitor Care | <mark>Check Apical HR/Dizziness (Bradycardia/AV Block Risk!), Remove Old Rivastigmine Patch Before Applying New One (Overdose!), Take Oral Donepezil Consistently, Avoid Anticholinergics</mark>',
    options: [
      { key: 'A', text: '<mark>Always locate and REMOVE the previous rivastigmine transdermal patch completely before placing a fresh patch on a clean rotated site</mark>.' },
      { key: 'B', text: '<mark>Monitor heart rate/orthostatic BP and report unexplained dizziness, syncope, or bradycardia (cholinergic vagal slowing)</mark>.' },
      { key: 'C', text: '<mark>Avoid concurrent over-the-counter anticholinergics (diphenhydramine/Benadryl, oxybutynin) that directly cancel out drug action</mark>.' },
      { key: 'D', text: '<mark>Track weekly body weight and nausea/diarrhea (give with food or adjust timing if GI upset occurs)</mark>.' },
      { key: 'E', text: 'Leave two rivastigmine patches stacked on the skin simultaneously if memory seems foggy today.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Stacked transdermal <mark>rivastigmine patches</mark> cause fatal cholinergic crisis (severe vomiting, bradycardia, bronchospasm, seizures)! Always date/initial patches and verify old patch removal!',
    distractorAudit: {
      A: 'Critical Patch Rule: Remove old patch BEFORE placing new one to stop accidental double overdose!',
      B: 'Critical Cardiac Rule: Watch vagal bradycardia/syncope.',
      C: 'Critical Interaction Rule: Avoid anticholinergics.',
      D: 'GI/Nutrition Guard: Track anorexia/diarrhea/weight loss.',
      E: 'Overdose Error: Double-patching induces acute cholinergic toxicity!'
    },
    masteryRule: 'Rivastigmine Patch / Donepezil = Remove Old Patch First + Watch Bradycardia/Syncope + Weight/GI + NO Benadryl/Oxybutynin!'
  },
  {
    id: 'gr-cg-24',
    domains: ['geriatrics-cognition'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which behavioral outcomes demonstrate successful implementation of a <mark>DELIRIUM PREVENTION & RECOVERY CARE PLAN</mark> for a hospitalized 82-year-old? <mark>Select all that apply.</mark>',
    cues: 'Delirium Resolution Outcomes | <mark>Alert Oriented x3–4, Sustained Attention Across Conversation, Sleeps Uninterrupted Nighttime Without Sedatives, Resolves Trigger (Afebrile/Normal SpO2/Clear Void), Zero Falls/Restraints</mark>',
    options: [
      { key: 'A', text: '<mark>Client sustains attention clearly during morning conversation and shows steady orientation to person/place/situation</mark>.' },
      { key: 'B', text: '<mark>Oxygen saturation maintains ≥ 94% on room air, infection/retention resolved, and zero physical or chemical restraints were used</mark>.' },
      { key: 'C', text: '<mark>Sleeps 6–7 restorative nighttime hours using daytime light, warmth, and ear/eye comfort without hypnotic sleeping pills</mark>.' },
      { key: 'D', text: 'Client stops speaking entirely after receiving IV haloperidol 5 mg Q4H and 4-point wrist ties.' },
      { key: 'E', text: '<mark>Ambulated safely in hallway with physical therapy wearing non-skid shoes and glasses</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Hypoactive ("quietly sedated by haloperidol/restraints") delirium is frequently MISSED and carries higher mortality! True recovery shows <mark>restored attention, resolved medical cause, natural sleep, and safe mobility without restraints/sedatives</mark>!',
    distractorAudit: {
      A: 'True Recovery: Clear sustained attention.',
      B: 'True Recovery: Underlying physiological trigger cleared without restraints.',
      C: 'True Recovery: Restored circadian sleep without Beers sedatives.',
      D: 'Hypoactive Chemical Restraint Trap: Haloperidol stupor masks unresolved pathology and hikes mortality.',
      E: 'True Recovery: Safe early mobility.'
    },
    masteryRule: 'Hospital Elder Life Victory = Alert Attention + Medical Trigger Resolved + Natural Night Sleep + Safe Ambulation + ZERO Restraints/Sleeping Pills!'
  },

  // ==================== DOMAIN 45: geriatrics-polypharm (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'gr-pp-01',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which medication on a 79-year-old client’s home reconciliation list violates the <mark>AGS BEERS CRITERIA</mark> and carries the highest risk of <mark>anticholinergic delirium, urinary retention, blurry vision, and fall fractures</mark>?',
    cues: 'AGS Beers Criteria High-Alert Targets | <mark>First-Gen Antihistamines (Diphenhydramine/Promethazine/Hydroxyzine), Long-Acting Benzos (Diazepam), TCAs (Amitriptyline), Muscle Relaxants (Cyclobenzaprine), Sliding-Scale Insulin Only, Oral NSAIDs Chronic</mark>',
    options: [
      { key: 'A', text: 'Acetaminophen 500 mg PRN morning stiffness.' },
      { key: 'B', text: '<mark>Diphenhydramine (Benadryl / Tylenol PM) 50 mg nightly PLUS Amitriptyline 50 mg + Cyclobenzaprine 10 mg</mark>.' },
      { key: 'C', text: 'Vitamin D3 1,000 IU daily.' },
      { key: 'D', text: 'Low-dose lisinopril 10 mg daily with annual potassium/creatinine monitoring.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>"PM" OTC sleep aids (diphenhydramine/doxylamine), amitriptyline, oxybutynin, and cyclobenzaprine</mark> carry massive cumulative <mark>ANTICHOLINERGIC BURDEN</mark> in elders ≥ 65! Aging shrinks brain acetylcholine reserves—stacking anticholinergics triggers acute <mark>delirium, constipation, dry mouth, tachycardia, blurry vision falls, and acute urinary retention</mark>!',
    distractorAudit: {
      A: 'Generally Preferred Analgesic: Acetaminophen is safer than chronic oral NSAIDs (watch 2–3 g/day liver limit in elders!).',
      B: 'Correct Beers Danger Stack: Triple-anticholinergic cocktail = guaranteed elderly delirium, urinary retention & hip fracture!',
      C: 'Supportive Bone Supplement: Safe/recommended for osteoporosis fall-fracture reduction.',
      D: 'Evidence-Based Therapy: Safe with renal/K+ follow-up.'
    },
    masteryRule: 'Beers Criteria Enemy #1 = Anticholinergics ("Tylenol PM / Benadryl", Amitriptyline, Cyclobenzaprine, Oxybutynin) → Elderly Delirium + Urinary Retention + Falls!'
  },
  {
    id: 'gr-pp-02',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Why do older adults face dramatically higher <mark>digoxin, vancomycin, dabigatran, and benzodiazepine drug toxicity</mark> even when taking standard young-adult doses with a "normal-looking" serum creatinine of <mark>1.0 mg/dL</mark>?',
    cues: 'Geriatric Pharmacokinetics Trap | <mark>Lower Muscle Mass Masks Declining GFR (Cr Looks "Normal" Despite 40–50% Renal Drop!) + Decreased Hepatic Clearance + Increased Fat/Lower Total Body Water</mark>',
    options: [
      { key: 'A', text: 'Aging livers and kidneys clear drugs twice as fast as teenagers.' },
      { key: 'B', text: '<mark>Age-related loss of skeletal muscle mass produces less baseline creatinine (making serum Cr 1.0 mg/dL look deceptive while actual Creatinine Clearance/GFR has fallen 30–50%!) PLUS reduced total body water spikes water-soluble drug peaks and fat-soluble diazepam half-lives lengthen markedly</mark>.' },
      { key: 'C', text: 'Gastric acid spikes sharply above young-adult pH 1.0 causing hyper-metabolism.' },
      { key: 'D', text: 'Serum albumin doubles after age 75 creating excessive bound inactive drugs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL 4 ADME aging shifts cleanly: (1) <mark>Absorption</mark>: slower GI motility, higher gastric pH (less dramatic overall than clearance); (2) <mark>Distribution</mark>: <mark>LESS body water + LESS lean muscle</mark> (spikes <mark>digoxin, lithium, gentamicin</mark> toxicity!), <mark>MORE body fat</mark> (traps lipophilic <mark>diazepam/lidocaine</mark> for days!), <mark>LOWER serum albumin</mark> (higher FREE active unbound warfarin/phenytoin → bleeding/ataxia!); (3) <mark>Metabolism</mark>: slower hepatic Phase I CYP; (4) <mark>Excretion</mark>: <mark>falling GFR despite deceptive "normal" Cr 1.0</mark> → <mark>"START LOW, GO SLOW!"</mark>',
    distractorAudit: {
      A: 'Opposite Physiology: Hepatic and renal clearance DECREASE substantially with age.',
      B: 'Correct Pharmacokinetic Mastery: Sarcopenia masks low GFR; lower body water + higher body fat + low albumin amplify toxicity!',
      C: 'Opposite Shift: Aging causes mild achlorhydria (higher gastric pH), not hyperacidity.',
      D: 'Opposite Shift: Malnutrition/aging often LOWERS albumin, leaving MORE toxic FREE unbound warfarin/phenytoin!'
    },
    masteryRule: 'Geriatric ADME = "Start Low, Go Slow!" Low Muscle Masks Low GFR + Less Water (High Digoxin/Lithium) + More Fat (Long Diazepam) + Low Albumin (More Free Warfarin)!'
  },
  {
    id: 'gr-pp-03',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 83-year-old woman discharged after knee arthritis starts taking over-the-counter <mark>naproxen 500 mg twice daily</mark> alongside her prescribed lisinopril, furosemide, and low-dose aspirin—resulting in <mark>"prescribing cascade" ankle swelling, rising creatinine 2.4 mg/dL, BP 172/96, and dark tarry stools (melena)</mark>. What is the nurse’s PRIORITY teaching & action?',
    cues: 'Chronic NSAID Risk in Elders (Beers Criteria) | <mark>NSAIDs Cause GI Bleed + Acute Kidney Injury + Heart Failure/HTN Fluid Retention (Triple Whammy With ACEI + Diuretic!)</mark>',
    options: [
      { key: 'A', text: 'Recommend adding ibuprofen 800 mg TID to control rising knee swelling faster.' },
      { key: 'B', text: '<mark>Hold naproxen immediately, alert provider to dark melena GI bleed & Cr 2.4 acute kidney injury ("triple whammy" ACEI + Diuretic + NSAID renal ischemia), and check Hgb/Hct STAT</mark>.' },
      { key: 'C', text: 'Double furosemide without reporting creatinine or black stools.' },
      { key: 'D', text: 'Reassure her dark black stools simply reflect dietary greens.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the lethal geriatric <mark>"TRIPLE WHAMMY"</mark>: <mark>ACEI/ARB + Diuretic + NSAID</mark> shuts down both afferent and efferent glomerular blood flow → sudden prerenal <mark>Acute Kidney Injury</mark>! Plus chronic oral NSAIDs cause silent fatal <mark>upper GI ulcer bleeds (melena)</mark> in elders (often painless!). Avoid chronic systemic NSAIDs per <mark>Beers Criteria</mark> (prefer acetaminophen, topical diclofenac gel, PT, heat)!',
    distractorAudit: {
      A: 'Fatal Stacking: Adding ibuprofen multiplies GI perforation and acute renal shutdown.',
      B: 'Correct Rescue: Stop naproxen STAT + report melena/Cr 2.4 + check Hgb/Hct!',
      C: 'Renal/Shock Trap: Doubling diuretic in hypovolemic/GI-bleed AKI crashes GFR further!',
      D: 'GI Bleed Miss: Tarry melena (+ elevated Cr on NSAID) = upper GI bleed until proven otherwise (only iron/bismuth mimic harmless dark stool without tarry bleed!).'
    },
    masteryRule: 'Geriatric NSAID Law = Avoid Chronic Oral NSAIDs (Beers List!): Prevent "Triple Whammy" AKI (ACEI+Diuretic+NSAID) & Painless GI Bleed (Melena)!'
  },
  {
    id: 'gr-pp-04',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'What is a <mark>"PRESCRIBING CASCADE"</mark> in geriatric polypharmacy, exemplified when a patient started on amlodipine develops <mark>calcium-channel-blocker ankle edema</mark>?',
    cues: 'Prescribing Cascade Concept | <mark>Treating an Undetected Drug Side Effect With a SECOND Prescription Drug Instead of Adjusting the Original Culprit!</mark>',
    options: [
      { key: 'A', text: 'Deprescribing unnecessary vitamins carefully every 6 months.' },
      { key: 'B', text: '<mark>Misinterpreting an adverse side effect of Drug A (e.g., amlodipine ankle edema or metoclopramide tremor) as a new disease and prescribing Drug B (furosemide → dehydration/low K+ → K+ supplement → GI ulcer → PPI) instead of discontinuing/adjusting Drug A!</mark>' },
      { key: 'C', text: 'Using one single pharmacy and generic pill organizer.' },
      { key: 'D', text: 'Administering timed medications simultaneously at 0900.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic geriatric cascade: <mark>Amlodipine → ankle edema → misdiagnosed CHF → Furosemide → gout/hypokalemia → Allopurinol/KCl → gastric upset → PPI → C. diff/B12 deficiency/hip fracture</mark>! Always ask first: <mark>"Could this new symptom be a SIDE EFFECT of a current drug?"</mark> before adding pill #9!',
    distractorAudit: {
      A: 'Good Practice: Proactive deprescribing breaks cascades.',
      B: 'Correct Definition: Prescribing Drug B to treat Drug A’s side effect creates harmful multi-drug chains.',
      C: 'Protective Tool: Single-pharmacy med reconciliation prevents cascades.',
      D: 'Administrative Practice: Unrelated.'
    },
    masteryRule: 'Prescribing Cascade = Prescribing New Pill B For Side Effect of Pill A! Ask "Is This New Symptom Drug-Induced?" Before Adding Meds!'
  },
  {
    id: 'gr-pp-05',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 86-year-old man living alone takes <mark>metoprolol, lisinopril, tamsulosin (Flomax), and morning furosemide</mark>. He reports waking dizzy at 2 AM and nearly fainting standing up from the toilet. What <mark>combined nursing assessment & teaching</mark> lowers nocturnal fall risk?',
    cues: 'Geriatric Orthostatic Syncope Reduction | <mark>Check Lying-to-Standing Orthostatic BP (Drop ≥ 20 SBP or ≥ 10 DBP Within 1–3 Min), Rise in 3 Slow Stages, Take Diuretic Before 1600, Careful First-Dose Alpha-Blocker (Tamsulosin)!</mark>',
    options: [
      { key: 'A', text: 'Move furosemide to 2100 bedtime so daytime ankles stay slim.' },
      { key: 'B', text: '<mark>Measure formal supine-to-standing orthostatic vitals (≥ 20 SBP or ≥ 10 DBP drop), teach slow 3-stage dangling before standing, advise morning/early-afternoon furosemide timing, and alert prescriber to consider deprescribing over-tight BP targets</mark>.' },
      { key: 'C', text: 'Encourage hot lengthy steam baths right before standing up quickly.' },
      { key: 'D', text: 'Eliminate all daytime water intake completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Blunted elder baroreceptors + vasodilator stacking (<mark>beta-blocker + ACEI + alpha-blocker tamsulosin + diuretic</mark>) precipitate lethal hip-fracture syncope on nighttime toilet trips! Define <mark>Orthostatic Hypotension = ≥ 20 mmHg drop in SBP OR ≥ 10 mmHg drop in DBP within 1–3 min of standing</mark>. Give diuretics in <mark>morning</mark>, avoid <mark>hot baths/alcohol</mark>, dangle legs slowly, and coordinate safe BP deprescribing!',
    distractorAudit: {
      A: 'Nighttime Fall/Nocturia Trap: Evening loop diuretics force frail elders up half-asleep 4 times at night!',
      B: 'Correct Bundle: Formal orthostatic check (≥ 20/10) + slow stage dangling + morning diuretic + prescriber review.',
      C: 'Syncope Trigger: Hot water causes massive venous pooling and sudden drop in cerebral perfusion.',
      D: 'Dehydration/AKI Hazard: Fluid restriction worsens orthostasis.'
    },
    masteryRule: 'Orthostatic Hypotension = ≥ 20 SBP or ≥ 10 DBP Drop on Standing → Morning Diuretics + Slow Dangling + Review Alpha-Blocker/BP Stacking!'
  },
  {
    id: 'gr-pp-06',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>type 2 diabetes oral/injectable agent</mark> sits high on the <mark>AGS Beers Criteria AVOID list</mark> in frail older adults due to prolonged, severe, unpredictable overnight <mark>HYPOGLYCEMIA</mark>?',
    cues: 'Beers Criteria Diabetes Danger | <mark>Long-Acting Sulfonylureas (GLYBURIDE / Chlorpropamide) → Severe Prolonged Hypoglycemia! (Relax Elder HbA1c Target ~7.5–8.5% in Frailty!)</mark>',
    options: [
      { key: 'A', text: '<mark>Glyburide (long-acting sulfonylurea with active renal metabolites that accumulate in older kidneys causing prolonged overnight hypoglycemic coma)</mark>.' },
      { key: 'B', text: 'Metformin (when eGFR ≥ 45 mL/min and held 48 hr around IV iodinated contrast).' },
      { key: 'C', text: 'Sitagliptin (DPP-4 inhibitor adjusted for renal function).' },
      { key: 'D', text: 'Topical moisture barrier ointment.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Two big geriatric diabetes pearls: (1) <mark>GLYBURIDE</mark> (and chlorpropamide) accumulate in declining elderly kidneys triggering multi-day severe hypoglycemia falls/stroke—avoid per Beers Criteria! (2) Avoid aggressive <mark>"A1c < 6.5%" overtreatment</mark> and <mark>sliding-scale insulin monotherapy</mark> in frail elders—relax target toward <mark>~7.5–8.0%</mark> because one bad 42 mg/dL fall/arrhythmia kills today!',
    distractorAudit: {
      A: 'Correct Beers Culprit: Glyburide causes prolonged severe hypoglycemia in elders.',
      B: 'Generally Safe First-Line: Metformin carries low hypoglycemia risk when renal function ≥ 30–45 mL/min.',
      C: 'Low Hypoglycemia Risk: DPP-4 inhibitors rarely cause solo hypoglycemia.',
      D: 'Unrelated Topical Care: Non-hypoglycemic.'
    },
    masteryRule: 'Elder Diabetes Beers Trap = AVOID GLYBURIDE & Solo Sliding-Scale Insulin! Target Gentle HbA1c (~7.5–8.0%) So Hypoglycemia Doesn’t Cause Lethal Falls!'
  },
  {
    id: 'gr-pp-07',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'An 80-year-old client taking <mark>ALENDRONATE (Fosamax — oral bisphosphonate)</mark> for osteoporosis asks how to prevent <mark>severe esophageal ulceration</mark> while maximizing absorption. Which routine instruction is EXACT?',
    cues: 'Oral Bisphosphonate Law | <mark>First Thing Empty Stomach With 6–8 Oz PLAIN WATER ONLY (Never Coffee/Juice/Milk!) + Remain UPRIGHT (Sitting/Standing) ≥ 30 Minutes Before Breakfast or Lying Down!</mark>',
    options: [
      { key: 'A', text: 'Swallow with warm calcium-fortified orange juice right before climbing back into bed for an hour nap.' },
      { key: 'B', text: '<mark>Take first thing on an empty stomach with a full 6–8 oz glass of PLAIN WATER only, stay strictly UPRIGHT (sitting/standing) for at least 30 minutes, and wait ≥ 30 min before food, calcium, coffee, or other meds</mark>.' },
      { key: 'C', text: 'Chew tablet thoroughly with breakfast oatmeal.' },
      { key: 'D', text: 'Take at 2200 bedtime with milk.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Bisphosphonates (<mark>alendronate, risedronate</mark>) have terrible < 1% bioavailability blocked instantly by calcium/food/juice/coffee AND burn holes through esophageal mucosa if the pill stalls in a recumbent esophagus! <mark>Empty stomach + FULL PLAIN WATER + UPRIGHT ≥ 30 min + zero other pills/food for 30 min</mark> (report jaw pain = rare ONJ osteonecrosis!).',
    distractorAudit: {
      A: 'Ulcer + Zero Absorption Trap: Juice/calcium block absorption; lying back burns the esophagus!',
      B: 'Correct Exact Protocol: Plain water + empty stomach + upright ≥ 30 min pre-breakfast.',
      C: 'Mucosal Burn: Crushing/chewing or taking with food destroys esophagus and blocks absorption.',
      D: 'Severe Reflux Ulcer Error: Bedtime + milk blocks uptake and erodes esophagus.'
    },
    masteryRule: 'Alendronate Rule = Empty Stomach + 6–8 Oz PLAIN WATER + Stay UPRIGHT ≥ 30 Min Before Breakfast/Pills (Zero Lying Down!)'
  },
  {
    id: 'gr-pp-08',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An older client taking <mark>DIGOXIN 0.25 mg daily + Furosemide 40 mg daily</mark> calls complaining of <mark>poor appetite, nausea, yellow-green halos around bedside lamps, and resting pulse 52/min</mark>. What is the nurse’s IMMEDIATE step?',
    cues: 'Geriatric Digoxin Toxicity | <mark>Low Renal Mass + Furosemide Hypokalemia → Toxicity > 2.0 ng/mL (Nausea/Anorexia, Yellow-Green Halos, Bradycardia) → HOLD Digoxin & Check Digoxin Level + Serum K+ + Cr STAT!</mark>',
    options: [
      { key: 'A', text: 'Give today’s 0.25 mg dose with extra potassium-free toast and recheck vision next month.' },
      { key: 'B', text: '<mark>HOLD digoxin immediately, draw STAT serum DIGOXIN level, POTASSIUM, and CREATININE, place on ECG telemetry, and prepare Digoxin Immune Fab (Digibind) if life-threatening toxicity</mark>.' },
      { key: 'C', text: 'Administer calcium channel blocker verapamil to treat bradycardia.' },
      { key: 'D', text: 'Explain yellow halos simply mean routine cataract aging.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic aging + furosemide setup: reduced elder GFR concentrates digoxin while loop diuretic drops serum <mark>K+</mark>, sensitizing myocardium to digoxin arrhythmias! Therapeutic digoxin target in heart failure elders is tighter today (<mark>0.5–0.9 ng/mL; toxic ≥ 2.0</mark>). Early GI (<mark>anorexia/nausea</mark>) + visual (<mark>yellow-green xanthopsia halos</mark>) + <mark>HR < 60</mark> = HOLD STAT!',
    distractorAudit: {
      A: 'Fatal Arrhythmia Progression: Continuing digoxin during bradycardia/halos triggers ventricular fibrillation/complete heart block.',
      B: 'Correct Rescue: Hold drug + STAT Digoxin/K+/Cr levels + ECG telemetry (+ Digibind if severe/K+ > 5–6).',
      C: 'Fatal AV Block: Verapamil slows AV node further and raises serum digoxin!',
      D: 'Toxic Miss: Yellow-green halos + anorexia + HR 52 on digoxin is classic toxicity!'
    },
    masteryRule: 'Elder on Digoxin + Furosemide = Watch Anorexia/Nausea + Yellow-Green Halos + HR < 60 → HOLD Dose & Check Digoxin Level + K+ + Creatinine STAT!'
  },
  {
    id: 'gr-pp-09',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>high-risk geriatric antibiotic</mark> on the Beers Criteria should be <mark>AVOIDED in an 80-year-old woman with Creatinine Clearance < 30 mL/min</mark> for a simple lower urinary tract infection?',
    cues: 'Renal Beers Antibiotic Alert | <mark>Avoid NITROFURANTOIN (Macrobid) When CrCl < 30 mL/min (Ineffective Urine Concentration + Pulmonary Fibrosis/Peripheral Neuropathy!); Watch Fluoroquinolone Tendon Rupture & CNS Confusion!</mark>',
    options: [
      { key: 'A', text: '<mark>Nitrofurantoin (Macrobid) — fails to reach therapeutic urine levels when CrCl < 30 mL/min and risks chronic pulmonary toxicity/neuropathy</mark>.' },
      { key: 'B', text: 'Fosfomycin renally evaluated per culture susceptibility.' },
      { key: 'C', text: 'Encouraging mild clean morning hydration.' },
      { key: 'D', text: 'Verification of culture & sensitivity prior to narrowing antibiotic.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the two famous geriatric antibiotic Beers alerts: (1) <mark>NITROFURANTOIN</mark> fails in <mark>CrCl < 30 mL/min</mark> + causes lung/nerve damage long-term; (2) <mark>FLUOROQUINOLONES (ciprofloxacin/levofloxacin)</mark> carry Black Box warnings in elders ≥ 60 (especially with steroids!) for <mark>Achilles tendon rupture, aortic aneurysm dissection, and acute CNS delirium</mark>!',
    distractorAudit: {
      A: 'Correct Beers Alert: Nitrofurantoin contraindicated below CrCl 30 mL/min.',
      B: 'Reasonable Alternative: When kidney-adjusted & culture-guided.',
      C: 'Supportive Care: Helps flush mild bladder stasis.',
      D: 'Good Stewardship: Culture-directed targeting stops resistance/C. diff.'
    },
    masteryRule: 'Elder UTI Antibiotics = NO Nitrofurantoin If CrCl < 30! Watch Fluoroquinolone Achilles Tendon Rupture + CNS Delirium!'
  },
  {
    id: 'gr-pp-10',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 85-year-old man who sees <mark>four separate specialists</mark> brings a brown grocery bag containing 19 half-empty pill bottles (duplicate generic + brand lisinopril, expired warfarin, OTC aspirin, magnesium, and St. John’s Wort) to clinic. Which <mark>structured "brown-bag" medication reconciliation step</mark> prevents severe adverse drug events?',
    cues: 'Polypharmacy "Brown-Bag" Med Rec | <mark>Verify ALL Prescription, OTC, Herbal, Eye Drops & Inhalers Visually → Match Actual Doses Taken → Flag Duplicates & Deprescribe With Single Primary Pharmacy</mark>',
    options: [
      { key: 'A', text: 'Ask quickly "Are your medicines mostly the same?" without looking inside the bottles.' },
      { key: 'B', text: '<mark>Inspect every physical bottle (including eye drops, inhalers, OTCs, vitamins, and herbals), compare what he ACTUALLY swallows daily against the active EHR list, discard expired/duplicate bottles safely, and align one single pharmacy</mark>.' },
      { key: 'C', text: 'Tell him to combine leftover random blood pressure pills into one shared jar.' },
      { key: 'D', text: 'Ignore over-the-counter herbals because they lack FDA drug actions.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Transition-of-care / specialist fragmentation causes ~50% of serious elder medication errors (<mark>taking both brand Prinivil + generic Lisinopril = double-dose hypotension/AKI</mark>!). Physical <mark>brown-bag visual inspection</mark> catches expired drugs, eye drops (timolol causes systemic bradycardia/bronchospasm!), and dangerous OTC herbals!',
    distractorAudit: {
      A: 'Superficial Miss: Verbal "same as always" misses brand/generic duplicates and OTC herbals!',
      B: 'Correct Best Practice: Visual bottle-by-bottle inspection + OTC/drop/herbal check + duplicate cleanup + single pharmacy.',
      C: 'Fatal Mix Hazard: Mixing loose pills destroys dose identification.',
      D: 'Herbal Hazard: Ginkgo/garlic/ginseng bleed with warfarin/apixaban; St. John’s Wort kills drug efficacy!'
    },
    masteryRule: 'Brown-Bag Med Rec = Inspect ALL Bottles (Prescriptions + OTC + Eye Drops + Herbals), Catch Brand/Generic Duplicates, Consolidate 1 Pharmacy!'
  },
  {
    id: 'gr-pp-11',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>anticoagulant & dietary/lab rule</mark> applies safely to an 81-year-old client with non-valvular atrial fibrillation taking <mark>WARFARIN (Coumadin)</mark> vs <mark>APIXABAN (Eliquis)</mark>?',
    cues: 'Geriatric Anticoagulation Mastery | <mark>Warfarin = Consistent Steady Vitamin K Greens + INR 2–3 (Antidote = Vitamin K / 4-Factor PCC); Apixaban = No Routine INR Labs, Check Renal Cr & Zero Missed Doses</mark>',
    options: [
      { key: 'A', text: 'Clients on warfarin must eat ZERO green vegetables permanently.' },
      { key: 'B', text: '<mark>Keep Vitamin K leafy-green intake CONSISTENT weekly on warfarin (monitoring INR 2.0–3.0; reverse severe bleed with IV Vitamin K + 4-factor PCC), whereas apixaban needs no routine INR tracking or Vitamin K consistency but requires periodic renal/Hgb checks and strict fall/bleed precautions</mark>.' },
      { key: 'C', text: 'Double the next dose of apixaban whenever a morning tablet is missed.' },
      { key: 'D', text: 'Take high-dose ibuprofen daily alongside warfarin for joint stiffness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the classic board catch: <mark>Warfarin clients do NOT ban spinach/kale</mark>—they keep Vitamin K intake <mark>CONSISTENT</mark> week to week so INR stays steady (<mark>2.0–3.0</mark>; mechanical valves 2.5–3.5)! DOACs (<mark>apixaban, rivaroxaban</mark>) have far fewer food interactions and zero INR monitoring, yet NEVER skip doses (ultra-short half-life!) and watch <mark>creatinine/bleeding cues (pink urine, tarry stools, coffee-ground emesis, head trauma)</mark>!',
    distractorAudit: {
      A: 'Classic Diet Trap: Sudden swings in Vitamin K crash/spike INR; consistent moderate greens keep INR stable!',
      B: 'Correct Anticoagulant Mastery: Consistent Vit K/INR (Warfarin) vs fixed non-INR + renal check (Apixaban).',
      C: 'Hemorrhage Hazard: Never double-up anticoagulants for missed doses.',
      D: 'GI Bleed Trap: Combining NSAIDs + anticoagulants causes massive GI/intracranial bleeding!'
    },
    masteryRule: 'Warfarin = STEADY Vitamin K Greens + INR 2–3 (Reversal = Vit K + PCC) | DOAC (Eliquis) = Check Kidneys, No Routine INR, Zero NSAIDs!'
  },
  {
    id: 'gr-pp-12',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 80-year-old with advanced open-angle glaucoma takes daily <mark>TIMOLOL ophthalmic eye drops</mark> and presents to clinic complaining of <mark>new resting bradycardia 46/min, wheezing, and dizziness</mark>. What crucial assessment insight connects these symptoms?',
    cues: 'Systemic Absorption of Eye Drops | <mark>Timolol = Beta-Blocker Absorbed Systemically via Nasolacrimal Duct → Causes Bradycardia, Heart Block & Asthma Bronchospasm! (Teach Punctal Occlusion!)</mark>',
    options: [
      { key: 'A', text: 'Eye drops act purely locally inside the eyeball and never enter systemic blood circulation.' },
      { key: 'B', text: '<mark>Ophthalmic TIMOLOL drains via the tear duct into nasal mucosa straight into systemic circulation as an un-metabolized BETA-BLOCKER, causing bradycardia and asthma bronchospasm — teach PUNCTAL OCCLUSION (press inner canthus 1–2 min after drop!) and notify prescriber</mark>.' },
      { key: 'C', text: 'Squeeze both eyes tightly and rub vigorously after instilling the drop.' },
      { key: 'D', text: 'Double the morning eye drop frequency to stimulate pulse rate.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge geriatric pharmacology pearl! Nasal mucosa absorbs liquid eye drops right into systemic veins bypassing liver first-pass metabolism! <mark>Timolol</mark> (and betaxolol) drops can trigger severe <mark>bradycardia (< 50 bpm), decompensated CHF, or status asthmaticus</mark>! Teaching <mark>nasolacrimal PUNCTAL OCCLUSION (press gentle finger at inner eye corner 1–2 minutes)</mark> blocks systemic absorption!',
    distractorAudit: {
      A: 'False Assumption: Eye drops bypass first-pass liver metabolism straight through nasal vessels!',
      B: 'Correct Mechanism & Technique: Systemic beta-blockade + Punctal occlusion (press inner canthus 1–2 min)!',
      C: 'Spills Medication: Squeezing blinks/pushes eye drop straight out onto cheek.',
      D: 'Toxic Overdose: More timolol slows heart rate further toward complete AV block.'
    },
    masteryRule: 'Eye Drops Can Go Systemic! TIMOLOL Drop = Beta-Blocker (Watch HR < 50 & Asthma!) → Teach PUNCTAL OCCLUSION (Press Inner Eye Corner 1–2 Min)!'
  },
  {
    id: 'gr-pp-13',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medication-induced GI adverse effect</mark> places elderly patients hospitalized on prolonged broad-spectrum antibiotics plus <mark>OMEPRAZOLE (PPI)</mark> at compounded risk?',
    cues: 'Chronic Proton Pump Inhibitor (PPI) Beers Alert | <mark>Long-Term PPIs (> 8 Wk Without Valid Indication) → Higher C. difficile Infection, Osteoporotic Hip Fractures, Hypomagnesemia & B12 Deficiency</mark>',
    options: [
      { key: 'A', text: '<mark>Severe Clostridioides difficile (C. diff) infectious diarrhea, reduced calcium/magnesium/B12 absorption leading to osteoporotic fractures, and higher pneumonia risk</mark>.' },
      { key: 'B', text: 'Accelerated calcium uptake turning elderly bones overly dense.' },
      { key: 'C', text: 'Excessive gastric acid rebound causing hyper-digestion.' },
      { key: 'D', text: 'Immediate complete eradication of intestinal C. difficile.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'On the <mark>AGS Beers Criteria</mark>, avoiding unjustified <mark>chronic PPIs (> 8 weeks)</mark> prevents <mark>C. difficile infection</mark> (stomach acid is body’s first barrier against ingested C. diff spores!), <mark>osteoporotic hip/spine fractures</mark>, <mark>hypomagnesemia</mark>, and <mark>Vitamin B12 deficiency</mark>! Step down to PRN famotidine/antacids if mild GERD resolves.',
    distractorAudit: {
      A: 'Correct Beers PPI Alert: C. diff + bone fractures + low Mg++/B12.',
      B: 'Opposite Effect: Lower gastric acid reduces calcium absorption and weakens bone density.',
      C: 'Wrong Framing: Rebound acid occurs AFTER stopping PPIs too rapidly (taper gently), whereas staying on PPI long-term causes hypoacidity infections/fractures.',
      D: 'Opposite Effect: Suppressing stomach acid INVITES C. diff spore survival!'
    },
    masteryRule: 'Long-Term PPIs (> 8 Wk) in Elders = Beers List Flag → Raises C. diff Diarrhea + Hip Fractures + Low Mg++/B12! Deprescribe When No Longer Needed!'
  },
  {
    id: 'gr-pp-14',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>electrolyte & heart rate danger</mark> emerges rapidly when an 82-year-old starts taking <mark>SPIRONOLACTONE + LISINOPRIL + daily salt-substitute (potassium chloride)</mark>?',
    cues: 'Aldosterone/ACEI Hyperkalemia Stack | <mark>K+-Sparing Diuretic + ACE Inhibitor + KCl Salt Substitute → Lethal HYPERKALEMIA (K+ > 5.5–6.5, Peaked T Waves, Cardiac Arrest)</mark>',
    options: [
      { key: 'A', text: 'Severe hypokalemia requiring IV potassium boluses.' },
      { key: 'B', text: '<mark>Severe life-threatening HYPERKALEMIA (peaked T waves, widened QRS, muscle weakness/ascending paralysis, ventricular fibrillation arrest)</mark> — stop salt substitute & check BMP/ECG STAT!' },
      { key: 'C', text: 'Hypercalcemic kidney stones.' },
      { key: 'D', text: 'Acute respiratory alkalosis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Aging kidneys already excrete potassium slower! Stacking <mark>Lisinopril (blocks aldosterone) + Spironolactone (blocks aldosterone receptor) + "No-Salt/Lite-Salt" KCl substitute</mark> drives deadly <mark>HYPERKALEMIA</mark> rapidly! Always ask older heart-failure patients if they buy "sodium-free salt substitutes" (almost pure KCl!)!',
    distractorAudit: {
      A: 'Opposite Polarity: Loop/thiazide diuretics waste K+; ACEI + spironolactone + KCl substitute hoard K+ fatally!',
      B: 'Correct Lethal Alert: Triple K+-retaining stack → Hyperkalemia peaked T waves / cardiac arrest!',
      C: 'Wrong Ion: Does not elevate serum calcium dangerously.',
      D: 'Wrong Shift: Severe hyperkalemia frequently associates with mild renal Type 4 acidosis, not alkalosis.'
    },
    masteryRule: 'Deadly Elder K+ Stack = ACEI/ARB + Spironolactone + Potassium Salt Substitutes ("No-Salt") → Hyperkalemia Arrest!'
  },
  {
    id: 'gr-pp-15',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>practical geriatric medication administration adaptation</mark> helps an arthritic older adult with mild macular degeneration open bottles and take complex doses safely at home?',
    cues: 'Adherence Aids for Elders | <mark>Non-Childproof Easy-Open Caps (If No Children Visit!), Large-Print Color-Coded Weekly Pillboxes, Simplified Once-Daily Timing, Teach-Back Verification</mark>',
    options: [
      { key: 'A', text: 'Hand over 12 tiny-font childproof amber bottles without visual aids or teach-back.' },
      { key: 'B', text: '<mark>Request easy-open non-childproof caps from the pharmacist (if zero grandchildren reside/visit), use large-font high-contrast pill organizers, sync refills once monthly, and confirm accuracy via patient teach-back</mark>.' },
      { key: 'C', text: 'Dump all weekly morning and bedtime medications loose into one single bowl.' },
      { key: 'D', text: 'Tell the client to crush enteric-coated and extended-release tablets smoothly into pudding.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Joint rheumatoid/osteoarthritis makes push-and-turn caps agonizing, leading elderly adults to leave lids off or skip doses! Switching safely to <mark>non-childproof easy-open caps (confirming zero young children visit!)</mark> + large-print labeled weekly organizers + <mark>teach-back</mark> cuts hospitalizations cleanly. <mark>NEVER crush enteric-coated (EC), extended-release (ER/XR/SR/XL), or sublingual tablets</mark>!',
    distractorAudit: {
      A: 'Adherence Barrier: Childproof caps + tiny 6-pt labels block arthritic/low-vision self-care.',
      B: 'Correct Adaptive Plan: Easy-open caps (child safety checked!) + large-font weekly organizer + teach-back.',
      C: 'Mix-Up Hazard: Combining morning vs sleeping pills causes nighttime falls & daytime coma.',
      D: 'Toxic Overdose Trap: Crushing ER/XR dumps toxic full-day dose immediately!'
    },
    masteryRule: 'Elder Adherence Aids = Easy-Open Caps (Verify Zero Visiting Kids!) + Large-Print Pill Organizers + Teach-Back + NEVER Crush ER/EC Tablets!'
  },
  {
    id: 'gr-pp-16',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>overactive bladder / urinary incontinence medication</mark> in an 80-year-old male with dementia and BPH is MOST likely to trigger acute <mark>urinary retention AND severe confusion</mark>?',
    cues: 'Anticholinergic Bladder Trap | <mark>OXYBUTYNIN / TOLTERODINE = Strong Antimuscarinic → Worsens Dementia Delirium + Blocks Bladder Emptying in BPH! (Try Timed Voiding / Mirabegron First!)</mark>',
    options: [
      { key: 'A', text: '<mark>Oxybutynin (Ditropan) — strong anticholinergic crosses blood-brain barrier triggering delirium and acute urinary retention in BPH</mark>.' },
      { key: 'B', text: 'Scheduled Q2H daytime timed voiding and pelvic floor (Kegel) training.' },
      { key: 'C', text: 'Stopping evening diuretics before bedtime.' },
      { key: 'D', text: 'Avoiding evening bladder-irritant caffeine and carbonated soda.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember <mark>Oxybutynin</mark> is notorious in older adults for crossing the blood-brain barrier → <mark>cancels donepezil, precipitates delirium, dries mouth, and triggers acute overflow urinary retention</mark> in BPH! Use non-drug <mark>bladder retraining, timed voiding, cutting evening caffeine</mark> first!',
    distractorAudit: {
      A: 'Correct Drug Trap: Strong antimuscarinic worsens BPH obstruction and dementia.',
      B: 'Gold-Standard Non-Pharm: Safest initial urinary urgency therapy.',
      C: 'Helpful Prevention: Shifts diuresis safely to daytime.',
      D: 'Helpful Prevention: Removes detrusor bladder irritants.'
    },
    masteryRule: 'Oxybutynin in Elders = High Delirium + BPH Urinary Retention Risk + Cancels Donepezil! Try Timed Voiding & Caffeine Cut First!'
  },
  {
    id: 'gr-pp-17',
    domains: ['geriatrics-polypharm'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Reviewing four older adults’ new hospital admission medication lists, which order MUST the nurse <mark>QUESTION AND HOLD IMMEDIATELY</mark> before giving?',
    cues: 'Polypharmacy High-Alert Interception | <mark>Apixaban + Daily Naproxen + Aspirin + Warfarin Duplicate or Oral KCl + Spironolactone + Hyperkalemia 6.1 or Morphine + Lorazepam + Diphenhydramine Elder Triple Sedation!</mark>',
    options: [
      { key: 'A', text: 'Acetaminophen 500 mg PO Q8H PRN osteoarthritis knee ache (normal LFTs).' },
      { key: 'B', text: '<mark>An 84-year-old weighing 48 kg with acute delirium ordered Diphenhydramine 50 mg IV + Lorazepam 2 mg IV + Cyclobenzaprine 10 mg PO Q6H</mark>.' },
      { key: 'C', text: 'Polyethylene glycol 17 g daily for opioid prevention.' },
      { key: 'D', text: 'Calcium citrate + Vitamin D3 daily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hold & call immediately! <mark>Diphenhydramine 50 IV + Lorazepam 2 mg IV + Cyclobenzaprine</mark> in a frail 48-kg 84-year-old guarantees profound <mark>CNS respiratory arrest, severe anticholinergic worsening of delirium, and lethal falls</mark>! Remember also: <mark>3+ CNS-active drugs (benzos + Z-drugs + opioids + anticholinergics + antipsychotics) sharply multiply elderly fall fractures</mark>!',
    distractorAudit: {
      A: 'Appropriate Analgesic: Safe acetaminophen dosing within hepatic limit.',
      B: 'Correct Lethal Hold: Triple Beers-criteria CNS/anticholinergic sedation storm in frail 48-kg delirious elder!',
      C: 'Appropriate Prophylaxis: Gentle osmotic laxative.',
      D: 'Safe Supplement: Osteoporosis protection.'
    },
    masteryRule: 'Never Stack 3+ CNS-Depressing/Beers Drugs (Benzo + Antihistamine + Muscle Relaxant/Opioid) in Frail Elders → Respiratory Arrest & Lethal Hip Fractures!'
  },
  {
    id: 'gr-pp-18',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which medications belong on the <mark>AGS BEERS CRITERIA list as Potentially Inappropriate Medications (PIMs)</mark> to avoid routinely in adults ≥ 65 years? <mark>Select all that apply.</mark>',
    cues: 'AGS Beers Criteria Hall of Fame | <mark>Diphenhydramine/Hydroxyzine, Long-Acting Benzos (Diazepam), Glyburide, Chronic Oral NSAIDs, TCAs (Amitriptyline), Muscle Relaxants (Cyclobenzaprine), Antipsychotics For Dementia Agitation</mark>',
    options: [
      { key: 'A', text: '<mark>First-generation antihistamines (diphenhydramine, chlorpheniramine, promethazine, hydroxyzine)</mark>.' },
      { key: 'B', text: '<mark>Long-acting sulfonylureas (glyburide) and sliding-scale insulin alone without basal control</mark>.' },
      { key: 'C', text: '<mark>Tricyclic antidepressants (amitriptyline, doxepin > 6 mg) and skeletal muscle relaxants (cyclobenzaprine, methocarbamol)</mark>.' },
      { key: 'D', text: '<mark>Chronic oral NSAIDs (indomethacin, ketorolac, naproxen) and long-half-life benzodiazepines (diazepam)</mark>.' },
      { key: 'E', text: 'Low-dose morning lisinopril or topical diclofenac gel used for knee arthritis.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the core Beers Criteria hitters: <mark>First-gen antihistamines (delirium/falls), Glyburide (prolonged hypoglycemia), TCAs/Muscle relaxants (anticholinergic falls), Oral NSAIDs especially Ketorolac (GI bleed/AKI/CHF), Long Benzos (days-long hangover falls), Chronic PPIs > 8 wk</mark>!',
    distractorAudit: {
      A: 'Beers Avoid: Severe anticholinergic delirium/falls.',
      B: 'Beers Avoid: Prolonged hypoglycemia danger.',
      C: 'Beers Avoid: Heavy anticholinergic sedation & fractures.',
      D: 'Beers Avoid: GI bleed/AKI/CV (NSAIDs, esp. ketorolac!) + days-long sedation (diazepam).',
      E: 'Safe Exception: Topical NSAID gel (minimal systemic load) & appropriate ACEI.'
    },
    masteryRule: 'Beers Criteria Top 6 to Avoid in Elders: Diphenhydramine + Glyburide + Amitriptyline/Cyclobenzaprine + Ketorolac/Oral NSAIDs + Diazepam/Benzo + PPI > 8 Wk!'
  },
  {
    id: 'gr-pp-19',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>physiologic aging changes alter drug pharmacokinetics</mark> in adults ≥ 75 years, requiring "<mark>Start Low, Go Slow</mark>" dosing? <mark>Select all that apply.</mark>',
    cues: 'Aging Pharmacokinetics (ADME) | <mark>Decreased Total Body Water, Increased Body Fat, Decreased Albumin, Reduced Hepatic CYP Clearance, Lower Renal GFR (Masked By Low Muscle Creatinine!)</mark>',
    options: [
      { key: 'A', text: '<mark>Decreased total body water & lean muscle mass (concentrates water-soluble drugs like digoxin and gentamicin into toxic levels)</mark>.' },
      { key: 'B', text: '<mark>Increased proportion of body fat (prolongs lipid-soluble drugs like diazepam and lidocaine for days)</mark>.' },
      { key: 'C', text: '<mark>Decreased serum albumin (increases toxic FREE unbound fractions of protein-bound warfarin and phenytoin)</mark>.' },
      { key: 'D', text: '<mark>Progressive drop in renal GFR masked by low muscle-mass creatinine (1.0 mg/dL can still mean GFR 35 mL/min!)</mark>.' },
      { key: 'E', text: 'Rapid doubling of hepatic cytochrome P450 clearance enzymes after age 75.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 ADME changes (A–D) push drug concentrations HIGHER and LONGER—requiring weight/CrCl-based dose reductions ("Start low, go slow"). Aging slows liver Phase I oxidative metabolism rather than speeding it up!',
    distractorAudit: {
      A: 'Correct Water Shift: Concentrates water-soluble drugs.',
      B: 'Correct Fat Shift: Extends fat-soluble sedative half-lives.',
      C: 'Correct Protein Shift: Less albumin → more active unbound free drug.',
      D: 'Correct Renal Shift: Calculate eGFR/CrCl rather than trusting "normal" serum Cr 1.0!',
      E: 'Opposite Shift: Hepatic Phase I oxidative CYP slows down with age.'
    },
    masteryRule: 'Elder ADME = Less Water + More Fat + Less Albumin + Slow CYP + Low GFR (Masked by Low Muscle Cr) → ALWAYS "Start Low, Go Slow"!'
  },
  {
    id: 'gr-pp-20',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-alert safety steps reduce elder FALLS caused by cardiovascular/urologic/sedative medications</mark>? <mark>Select all that apply.</mark>',
    cues: 'Medication-Related Fall Prevention | <mark>Check Standing Orthostatic BP, Morning Diuretic Timing, Lowest Effective Dose, Taper Unnecessary Sedatives, Avoid Hot Showers Post-Vasodilators</mark>',
    options: [
      { key: 'A', text: '<mark>Measure supine AND standing BP (1–3 min) before and after starting antihypertensives or alpha-blockers like tamsulosin/prazosin</mark>.' },
      { key: 'B', text: '<mark>Schedule once-daily loop/thiazide diuretics (furosemide, HCTZ) in the morning/early afternoon to stop hazardous dark bathroom trips</mark>.' },
      { key: 'C', text: '<mark>Teach slow 3-stage positional changes (sit upright → dangle feet 1–2 min → stand slowly holding walker)</mark>.' },
      { key: 'D', text: '<mark>Collaborate with prescriber to safely deprescribe duplicate antihypertensives or chronic bedtime hypnotics (zolpidem/lorazepam)</mark>.' },
      { key: 'E', text: 'Encourage vigorous exercise or hot tub soaking immediately after taking bedtime prazosin.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Preventing drug-induced hip fractures saves lives (up to ~20–25% of older adults die within 1 year after a hip fracture!). Morning diuretics, careful tamsulosin/prazosin dosing, dangling slowly, and stripping chronic sedatives prevent nocturnal bathroom syncope!',
    distractorAudit: {
      A: 'Safe: Catches silent orthostatic drops ≥ 20/10.',
      B: 'Safe: Keeps diuresis during awake daylight.',
      C: 'Safe: Gives sluggish elder baroreceptors time to adjust.',
      D: 'Safe: Cuts polypharmacy fall burden.',
      E: 'Syncope Hazard: Heat/exercise post-vasodilator causes massive hypotension.'
    },
    masteryRule: 'Stop Drug Falls = Standing BP Check + Morning Diuretics + Slow Dangling + Cut Z-Drugs/Benzos + Avoid Hot Tubs After Vasodilators!'
  },
  {
    id: 'gr-pp-21',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical findings indicate systemic ANTICHOLINERGIC TOXICITY ("anticholinergic toxidrome")</mark> in an older adult taking diphenhydramine, oxybutynin, and amitriptyline? <mark>Select all that apply.</mark>',
    cues: 'Anticholinergic Mnemonic ("Blind, Mad, Red, Hot, Dry, Full") | <mark>Blurry Vision/Dilated Pupils, Agitated Delirium, Flushed Warm Dry Skin (NO Sweat!), Hypoactive Bowel Sounds, Urinary Retention</mark>',
    options: [
      { key: 'A', text: '<mark>Dry mucous membranes and warm, flushed, completely DRY skin ("dry as a bone, red as a beet")</mark>.' },
      { key: 'B', text: '<mark>Blurry near vision with dilated pupils ("blind as a bat")</mark>.' },
      { key: 'C', text: '<mark>Acute confused delirium and picking at air hallucinations ("mad as a hatter")</mark>.' },
      { key: 'D', text: '<mark>Absent/sluggish bowel sounds (constipation) and distended urinary retention ("can’t see, can’t pee, can’t spit, can’t shit")</mark>.' },
      { key: 'E', text: 'Pinpoint pupils, wet drenched skin, drooling, and watery diarrhea.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember both parts of the board favorite: <mark>"Can’t see, can’t pee, can’t spit, can’t shit"</mark> + <mark>"Hot as a hare, Dry as a bone, Red as a beet, Blind as a bat, Mad as a hatter"</mark>! Option E describes <mark>CHOLINERGIC SLUDGE overdose</mark> (too much donepezil/pesticide—exact opposite!).',
    distractorAudit: {
      A: 'Anticholinergic Match: Dry flushed hyperthermic skin.',
      B: 'Anticholinergic Match: Cycloplegic blurry vision + mydriasis.',
      C: 'Anticholinergic Match: Central muscarinic delirium.',
      D: 'Anticholinergic Match: Ileus + urinary retention.',
      E: 'Opposite Cholinergic Crisis: SLUDGE/DUMBELS (pinpoint + wet + diarrhea).'
    },
    masteryRule: 'Anticholinergic Toxicity = Dry + Red + Blurry + Retention + Delirium! Cholinergic Crisis = Wet + Pinpoint + Diarrhea + Bradycardia!'
  },
  {
    id: 'gr-pp-22',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>herbal and over-the-counter interaction warnings</mark> must geriatric nurses check carefully during routine med reconciliation? <mark>Select all that apply.</mark>',
    cues: 'Geriatric Herbal Traps | <mark>The 4 "G" Bleeders (Ginkgo, Garlic, Ginseng, Ginger + Fish Oil/Vitamin E) Bleeding With Warfarin/Apixaban | St. John’s Wort Drug Failure | Diphenhydramine "PM" Confusion</mark>',
    options: [
      { key: 'A', text: '<mark>Ginkgo biloba, high-dose garlic, ginseng, ginger, and high-dose vitamin E significantly increase bleeding risk alongside warfarin, apixaban, or aspirin</mark>.' },
      { key: 'B', text: '<mark>St. John’s Wort induces CYP450 enzymes causing dangerously LOW subtherapeutic blood levels of warfarin, digoxin, and statins</mark>.' },
      { key: 'C', text: '<mark>Hidden diphenhydramine in "PM" pain relievers (Tylenol PM, Advil PM) causes severe nighttime elder delirium and urinary retention</mark>.' },
      { key: 'D', text: '<mark>Magnesium-containing antacids (Milk of Magnesia) and Fleet phosphate enemas can trigger dangerous hypermagnesemia/hyperphosphatemia in elderly CKD</mark>.' },
      { key: 'E', text: 'Over-the-counter herbals are strictly tested for zero drug interactions by the FDA before store sale.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the <mark>4 "G" Anticoagulant Bleeders (Ginkgo, Garlic, Ginger, Ginseng)</mark>, the <mark>"PM" Hidden Benadryl Trap</mark>, and <mark>renal Fleet enema / Milk of Magnesia toxicity</mark> in reduced elderly GFR!',
    distractorAudit: {
      A: 'Correct Bleed Alert: 4 "G" herbals potentiate anticoagulants/antiplatelets.',
      B: 'Correct CYP Alert: St. John’s Wort strips warfarin/digoxin blood levels.',
      C: 'Correct OTC Trap: "PM" almost always contains anticholinergic diphenhydramine/doxylamine!',
      D: 'Correct Renal Trap: Avoid magnesium laxatives & Fleet sodium-phosphate enemas in elderly CKD!',
      E: 'Dangerous Myth: Dietary supplements bypass pre-market FDA efficacy/interaction drug approval!'
    },
    masteryRule: 'Geriatric OTC Traps = 4 "G" Bleeders (Ginkgo/Garlic/Ginseng/Ginger) + Hidden "PM" Diphenhydramine + No Fleet Enemas/Mg Laxatives in CKD!'
  },
  {
    id: 'gr-pp-23',
    domains: ['geriatrics-polypharm'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which outcomes verify <mark>safe deprescribing and polypharmacy optimization</mark> in an 84-year-old community elder after a comprehensive pharmacist-nurse review? <mark>Select all that apply.</mark>',
    cues: 'Deprescribing Victory Metrics | <mark>Duplicate Brand/Generic Eliminated, Beers Anticholinergics/Benzos Safely Tapered, Zero Nocturnal Syncope Falls, Intact Cognition, Clear Single Up-to-Date Med List</mark>',
    options: [
      { key: 'A', text: '<mark>Duplicate brand-and-generic antihypertensives removed and single accurate current medication list carried to every appointment</mark>.' },
      { key: 'B', text: '<mark>Nocturnal diphenhydramine ("PM") and unnecessary chronic PPI safely discontinued with improved daytime alertness and zero falls</mark>.' },
      { key: 'C', text: '<mark>Standing blood pressure remains stable without ≥ 20 mmHg orthostatic drop on toileting</mark>.' },
      { key: 'D', text: '<mark>Client accurately demonstrates teach-back of pill organizer colors, timing, and red-flag bleeding/hypoglycemia symptoms</mark>.' },
      { key: 'E', text: 'Stopped prescribed warfarin and insulin abruptly overnight without prescriber review to get total pill count down to zero.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Effective deprescribing targets <mark>inappropriate, duplicate, and cascade drugs</mark> safely while <mark>preserving life-saving therapies</mark> (anticoagulants for AFib, insulin for diabetes, antihypertensives at gentler safe elder targets) alongside clear teach-back!',
    distractorAudit: {
      A: 'Safe Success: Eliminated lethal brand/generic duplication.',
      B: 'Safe Success: Beers delirium/fracture culled cleanly.',
      C: 'Safe Success: Preserved cerebral perfusion standing up.',
      D: 'Safe Success: Proven teach-back mastery.',
      E: 'Reckless Deprescribing Error: Never arbitrarily dump essential life-saving drugs like warfarin/insulin!'
    },
    masteryRule: 'Smart Deprescribing = Cut Duplicates, Cascades & Beers Hazards — Keep Essential Meds at Safe Elder Doses + Verify Teach-Back!'
  }
];
