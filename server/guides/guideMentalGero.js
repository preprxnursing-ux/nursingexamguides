// Mental Health & Geriatrics Strategic Blended Study Guides
// Covers: mh-communication, mh-mood, mh-psychosis, mh-anxiety-personality, mh-substance, geriatrics-cognition, geriatrics-polypharm
// Zero AI/medical disclaimers. Pure pathophysiology, hold limits, comparison matrices & exam priority algorithms.

export const GUIDES_MENTAL_GERO = {
  'mh-communication': {
    pathophysiology: [
      '<strong>Therapeutic Communication</strong> centers completely on the client’s feelings and coping using <mark>Reflection, Restating, Clarification, Broad Openings, Exploring, &amp; Intentional Silence</mark>—eliminating nontherapeutic blocks (<mark>"Why?"</mark>, false reassurance clichés, giving personal advice, changing subject, & defending staff).',
      '<strong>Psychiatric Civil &amp; Legal Rights</strong>: Clients on <mark>INVOLUNTARY holds</mark> lose ONLY the right to sign out AMA prematurely while acute harm persists—they <mark>RETAIN legal counsel access, uncensored legal mail, dignity, least-restrictive setting, and refusal of non-emergency routine medications</mark>.',
      '<strong>Tarasoff Duty to Warn &amp; Protect</strong>: Credible threat of serious harm against an identifiable named third party <mark>OVERRIDES HIPAA confidentiality</mark> immediately—notify attending psychiatrist, security, police, & intended target!',
      '<strong>Mandatory Abuse Reporting</strong>: Suspected child or vulnerable elder abuse (<mark>TEN-4: Torso, Ear, Neck bruises ≤ 4 yr; stocking-glove scald burns; conflicting story</mark>) mandates immediate CPS/APS reporting on <mark>reasonable suspicion alone (NO proof required!)</mark>.'
    ],
    holdLimits: [
      { drug: 'Psychiatric Restraint / Seclusion Limits', className: 'CMS Federal Patient Safety', holdLimit: 'NO PRN orders! Max duration <mark>4 hr Adult | 2 hr (9–17 yr) | 1 hr (&lt; 9 yr)</mark>; stop ASAP once calm!', rescue: 'Obtain <mark>MD face-to-face eval ≤ 1 hour</mark>; tie quick-release to FIXED bed frame (never side rails!)', cue: 'Check neurovascular safety Q15m; release/ROM/fluid/toilet Q2H' },
      { drug: '1:1 Constant Suicide Precautions', className: 'Inpatient Suicide Milieu', holdLimit: 'UNBROKEN line-of-sight 24/7 (<mark>ZERO locked bathroom/shower doors!</mark>); assign near nurses’ station', rescue: 'Perform <mark>oral cheek checks post-meds</mark>; remove shoelaces, belts, drawstrings, cords, metal cutlery', cue: 'Asking DIRECTLY ("Are you thinking of suicide?") NEVER plants the idea — ALWAYS inspect visitor bags!' },
      { drug: 'Certified Medical Interpreter Standard', className: 'Informed Consent Law', holdLimit: 'NEVER use minor children, neighbors, or abusive partners to interpret clinical/consent sessions', rescue: 'Separate suspect partner quietly via routine excuse BEFORE IPV abuse screening', cue: 'Speak directly to the <mark>CLIENT</mark>, not toward the interpreter!' }
    ],
    comparisonTitle: 'Defense Mechanisms, Boundaries & Verbal De-Escalation Matrix',
    comparisonHeaders: ['Technique / Defense', 'Clinical Example / Cue', 'Therapeutic vs. Nontherapeutic', 'Nurse Priority Response'],
    comparisonRows: [
      ['<mark>Displacement</mark> vs. <mark>Sublimation</mark>', 'Slams door at home after boss yell vs joins boxing gym for anger', 'Healthy (Sublimation) vs Neutral Target Swap', 'Help client recognize real anger trigger & build constructive outlet'],
      ['<mark>Splitting</mark> vs. <mark>Denial</mark>', '"You’re angelic, night nurse is evil!" vs "I don’t have an alcohol problem!"', 'Splitting blocks unified milieu; Denial shields pain', 'Hold <mark>cross-shift team huddles</mark> & enforce identical unit rules without anger!'],
      ['<mark>Verbal De-Escalation</mark>', 'Pacing, clenched fists, rising yelling in lounge', 'Keep <mark>door exit behind RN</mark>, 1–2 arm lengths, remove peers', 'Low calm voice + clear simple choices; NEVER crowd, touch suddenly, or threaten restraints!'],
      ['<mark>Termination Phase</mark>', 'Old symptoms briefly return right before discharge week', 'Expected separation anxiety regression', 'Acknowledge loss calmly, summarize client’s achieved skills, reinforce outpatient link']
    ],
    algorithm: [
      '1. Highest Suicide Risk Red Flags: Plan + Lethal Means + Prior Attempt + <mark>Giving away pets/belongings + Updating will</mark> + <mark>Sudden mysterious shift from deep weeping depression to serene calm peace</mark> → 1:1 Watch STAT!',
      '2. Therapeutic Question Filter: Eliminate every option starting with <mark>"Why did you..."</mark>, <mark>"Don’t worry, everything happens for a reason"</mark>, <mark>"You should..."</mark>, or <mark>"Dr. X is wonderful"</mark>.',
      '3. Gift / Boundary Trap: Politely decline personal expensive watches/money and never share personal phone/social media ("Thank you, as your nurse I can’t accept personal gifts; my care covers the whole team equally").',
      '4. Group Leadership: Redirect monopolizers gently without humiliation; invite quieter peers gently without coercing public trauma disclosure.'
    ],
    cueCallouts: [
      'Written No-Harm Contracts Trap: Never rely on signed "no-suicide safety contracts" to drop 1:1 observation or clear a suicidal client!',
      'Interpreter Legal Error: Even fluent 12-year-old family members MUST NOT translate medical diagnoses, trauma screening, or surgical informed consent.'
    ]
  },

  'mh-mood': {
    pathophysiology: [
      '<strong>Major Depressive Disorder (SIGECAPS)</strong>: <mark>≥ 5 of 9 symptoms for ≥ 2 consecutive weeks</mark> (MUST include <mark>depressed mood OR anhedonia</mark>), vs. <mark>Dysthymia</mark> (<mark>≥ 2 years</mark> chronic lower-grade low mood).',
      '<strong>SSRI Energy-Before-Mood Danger Window</strong>: Physical energy &amp; initiative recover in <mark>weeks 1–2</mark> BEFORE deep suicidal hopelessness lifts (takes <mark>4–6 weeks</mark>)—creating the <mark>PEAK SUICIDE EXECUTION WINDOW</mark>!',
      '<strong>Bipolar I vs. Bipolar II</strong>: Bipolar I features at least one <mark>full MANIC episode (DIGFAST — severe impairment, grandiosity, psychosis, or hospitalization)</mark>; Bipolar II features <mark>HYPOMANIA + Major Depression</mark> without ever hitting full psychotic mania.',
      '<strong>Postpartum Mood Tiers</strong>: <mark>Baby Blues</mark> (days 2–14 mild crying, self-resolves); <mark>Postpartum Depression</mark> (&gt; 2 wk sadness/guilt); <mark>POSTPARTUM PSYCHOSIS</mark> (hallucinations, confusion, infanticide commands → <mark>NEVER leave mom alone with newborn + psychiatric emergency STAT!</mark>).'
    ],
    holdLimits: [
      { drug: 'Lithium Carbonate (Mood Stabilizer)', className: 'Narrow TI (0.6–1.2 mEq/L)', holdLimit: 'HOLD STAT & draw level if <mark>≥ 1.5 mEq/L</mark>, <mark>COARSE hand tremor, persistent vomiting/diarrhea, ataxia, slurred speech, or oliguria</mark>', rescue: '0.9% NS IV hydration (hemodialysis if severe &gt; 2.5–3.0); monitor <mark>Cr, TSH, Na+, Pregnancy (Ebstein heart defect!)</mark>', cue: 'Keep <mark>STEADY normal salt + 2.5–3 L water daily</mark>; avoid <mark>NSAIDs (ibuprofen/naproxen) &amp; thiazides</mark>!' },
      { drug: 'Lamotrigine (Lamictal) / Carbamazepine / Valproate', className: 'Anticonvulsant Mood Stabilizers', holdLimit: 'STOP Lamotrigine STAT for <mark>ANY new rash/mouth blisters (Stevens-Johnson Syndrome!)</mark>; Valproate = <mark>LFTs/Platelets/NO Pregnancy (neural tube!)</mark>; Carbamazepine = <mark>CBC/ANC + Na+</mark>', rescue: 'Send SJS rash straight to ED/burn protocol immediately', cue: 'Carbamazepine breaks birth control pills; avoid grapefruit juice!' },
      { drug: 'Electroconvulsive Therapy (ECT) Holds', className: 'Somatic Mood Rescue', holdLimit: 'HOLD morning <mark>anticonvulsants &amp; benzodiazepines</mark> pre-ECT (prevent therapeutic seizure!)', rescue: 'Pre-op NPO 6–8h, void bladder, consent, metal/dentures out; <mark>Atropine + Anesthetic + Succinylcholine</mark>', cue: 'Post-ECT side-lying until gag returns → temporary confusion & short-term memory haze normal!' }
    ],
    comparisonTitle: 'Mood Episode Differential & Intervention Matrix',
    comparisonHeaders: ['Condition / Medication', 'Cardinal Assessment Cues', 'Medical / Metabolic Focus', 'Priority Nursing Intervention'],
    comparisonRows: [
      ['<mark>Acute Bipolar I Mania</mark>', '<mark>DIGFAST</mark>: Sleeps 1–2h <mark>not tired</mark>, flight of ideas, grandiosity, pacing, spends money', 'Dehydration exhaustion + renal/lithium collapse', 'Private low-stimuli room, <mark>portable high-cal FINGER FOODS</mark>, calm brief limits, NO competitive games!'],
      ['<mark>Severe Melancholic MDD</mark>', 'Psychomotor slowing, <mark>worthlessness</mark>, poor nutrition, sudden calm flip', 'Distinguish normal grief (waves, intact self-worth!) from MDD', 'Brief consistent quiet presence + 1-step choices + continuous suicide screen'],
      ['<mark>Seasonal Affective (SAD)</mark>', 'Winter lethargy, hypersomnia, carb craving, low serotonin', 'Melatonin oversupply in short winter daylight', 'Morning <mark>10,000-lux UV-filtered light box 20–30 min</mark> (eyes open; NOT before bed!)'],
      ['<mark>Lithium Side Effect vs Toxicity</mark>', 'Benign: <mark>mild FINE tremor</mark> + thirst (0.8 mEq/L)', '<mark>COARSE tremor, GI vomiting/diarrhea, ataxia, slurred speech (&gt; 1.5)</mark>', 'NEVER stop abruptly on fine tremor; HOLD STAT & draw BMP/Lithium for coarse GI/neuro!']
    ],
    algorithm: [
      '1. Sudden Improvement in Deeply Depressed Client Day 7–14 of SSRI: <mark>Heighten suicide assessment immediately</mark> (do NOT cancel 1:1 watch or grant unsupervised pass!).',
      '2. Acute Manic De-Escalation: Speak slowly in brief non-argumentative directives → guide to quiet low-stimuli area → hand portable <mark>sandwich/shake finger foods</mark> while pacing.',
      '3. Lithium Lab Trough Timing: Draw morning blood sample <mark>12 hours after evening dose</mark> before morning pills; switch fever/pain from ibuprofen to <mark>acetaminophen</mark>.',
      '4. Never abruptly stop SSRIs/SNRIs ("FINISH" electric brain-zap withdrawal) or trigger SSRI-induced bipolar manic switch.'
    ],
    cueCallouts: [
      'Speech Pattern Trap: <mark>Flight of Ideas</mark> (fast connected topic jumps in MANIA) ≠ <mark>Word Salad</mark> (completely scrambled nonsense words in SCHIZOPHRENIA) ≠ <mark>Clang</mark> (rhyming words)!',
      'Manic Dehydration Emergency: Manic pacing for days with dry cracked lips, UOP 15 mL/hr, HR 132, + lithium = imminent physiological collapse &amp; toxic lithium level!'
    ]
  },

  'mh-psychosis': {
    pathophysiology: [
      '<strong>Positive vs. Negative Schizophrenia Symptoms</strong>: <mark>Positive</mark> = ADDED psychotic states (<mark>hallucinations, delusions, disorganized speech/behavior — respond best to D2 antipsychotics</mark>); <mark>Negative ("5 A’s")</mark> = SUBTRACTED normal functioning (<mark>Affect flat, Avolition, Alogia, Anhedonia, Asociality — drive long-term disability</mark>).',
      '<strong>Hallucination Clue Differential</strong>: <mark>AUDITORY voices</mark> dominate primary Schizophrenia; <mark>VISUAL monsters/insects or TACTILE ("bugs crawling")</mark> point FIRST toward <mark>medical delirium, alcohol withdrawal DTs, or stimulant intoxication</mark>!',
      '<strong>Psychosis Timeline Ladder</strong>: <mark>Brief Psychotic (&lt; 1 mo)</mark> → <mark>Schizophreniform (1–6 mo)</mark> → <mark>Schizophrenia (≥ 6 mo)</mark> | <mark>Schizoaffective</mark> = ≥ 2 weeks pure hallucinations/delusions WITHOUT major mood symptoms + mood episodes.'
    ],
    holdLimits: [
      { drug: 'Clozapine (Clozaril — Gold for Refractory)', className: 'Atypical Antipsychotic (Zero EPS)', holdLimit: 'HOLD STAT & run emergency <mark>CBC / Absolute Neutrophil Count (ANC)</mark> for ANY <mark>sore throat, fever, or mouth ulcers</mark> (<mark>Agranulocytosis REMS!</mark>)', rescue: 'Monitor <mark>constipation/paralytic ileus, early myocarditis (chest pain/HR!), seizures, drooling &amp; weight</mark>', cue: 'Lowest EPS/TD risk—never combine with agranulocytosis-inducing Carbamazepine!' },
      { drug: 'Haloperidol / Fluphenazine (High-Potency 1st-Gen)', className: 'Typical D2 Antagonist', holdLimit: 'HOLD STAT if <mark>104°F fever + "lead-pipe" rigidity + CK sky-high (NMS!)</mark> or QTc &gt; 500 ms (IV Haldol Torsades!); acute neck/eye dystonia!', rescue: 'NMS → <mark>Dantrolene + Bromocriptine</mark>; Acute Dystonia → <mark>IV/IM Benztropine/Benadryl</mark>; Akathisia → <mark>Propranolol</mark>', cue: 'NEVER give Benztropine for <mark>Tardive Dyskinesia</mark> (lip-smacking AIMS — worsens TD!!)' },
      { drug: 'Olanzapine / Quetiapine / Risperidone', className: 'Atypical Metabolic & Prolactin Alerts', holdLimit: 'Verify oral tolerability BEFORE long-acting monthly depot injections (LAI paliperidone); monitor metabolic syndrome &amp; elder dementia stroke/death Black Box', rescue: 'Risperidone galactorrhea/amenorrhea (hyperprolactinemia) → consult switch to <mark>Aripiprazole</mark>', cue: 'Track baseline &amp; routine <mark>Weight, Waist, BP, Fasting Glucose/A1c, &amp; Lipids</mark>!' }
    ],
    comparisonTitle: 'Antipsychotic Extrapyramidal Syndromes (EPS) & Emergencies Matrix',
    comparisonHeaders: ['Syndrome / Timing', 'Signature Motor / Vital Cue', 'Pathology / Trap', 'Exact Targeted Rescue'],
    comparisonRows: [
      ['<mark>Acute Dystonia</mark> (Hours–Days)', 'Neck twisted <mark>torticollis</mark>, locked upward eyes (<mark>oculogyric</mark>), jaw/larynx spasm', 'Can acutely occlude laryngeal airway!', '<mark>IV/IM Benztropine (Cogentin) or Diphenhydramine STAT</mark>'],
      ['<mark>Akathisia</mark> (Days–Weeks)', 'Unbearable internal leg restlessness, tapping, continuous pacing', 'Looks like worsening psychosis — raising Haldol worsens & risks suicide!', '<mark>Propranolol</mark> (beta-blocker) or Benzo + lower/switch antipsychotic'],
      ['<mark>Tardive Dyskinesia</mark> (Months–Years)', 'Involuntary rhythmic <mark>lip-smacking, tongue rolling, cheek puffing</mark> (<mark>AIMS screen!</mark>)', 'Often irreversible striatal hypersensitivity', '<mark>Taper/Stop typical</mark> (switch Clozapine) + VMAT2 (<mark>Valbenazine</mark>); <mark>ZERO Cogentin!</mark>'],
      ['<mark>Neuroleptic Malignant (NMS)</mark>', '<mark>Fever 104°F + Lead-Pipe Rigidity + Labile BP + Dark Cola Urine (CK ↑↑)</mark>', 'Life-threatening autonomic/rhabdo collapse', 'STOP antipsychotic STAT + cool + IVF + <mark>Dantrolene + Bromocriptine</mark>']
    ],
    algorithm: [
      '1. Managing Auditory/Command Hallucinations: Never play along or argue → <mark>Validate REAL emotion ("sounds scary") → Gentle reality ("I don’t hear them") → Ask COMMAND safety ("Are voices telling you to harm anyone?")</mark> → Redirect to music/walk.',
      '2. Paranoid "Poisoned Food" Delusion: Never taste tray food yourself or debate kitchen checks → Offer <mark>factory-sealed closed containers &amp; unpeeled whole fruits (bananas/oranges)</mark>; approach visibly from front without whispering.',
      '3. Acute Catatonic Waxy Flexibility / Mutism: Administer first-line <mark>LORAZEPAM challenge</mark> (ECT if malignant/refractory) while preventing DVT/dehydration/pressure injuries; avoid high-dose typical Haldol monotherapy (triggers NMS!).',
      '4. Low-Potency Chlorpromazine Teaching: Dangle legs before standing (orthostatic drop), wear broad sunscreen (photosensitivity), prevent anticholinergic constipation/urinary retention.'
    ],
    cueCallouts: [
      'Speech Pattern Nuances: <mark>Circumstantial</mark> ("Circles endlessly around details, finally answers") vs <mark>Tangential</mark> ("Veers off on tangent & NEVER answers") vs <mark>Neologism</mark> (invented word) vs <mark>Ideas of Reference</mark> (TV weather sends secret personal code).',
      'Relapse Family Rule: High <mark>Expressed Emotion</mark> (harsh family criticism/hostility) + cannabis/stimulants trigger rapid psychotic relapse—teach supportive low-stress communication & LAI adherence!'
    ]
  },

  'mh-anxiety-personality': {
    pathophysiology: [
      '<strong>Peplau 4 Anxiety Levels</strong>: <mark>Mild</mark> (sharpens perception — great learning!); <mark>Moderate</mark> (narrows field — guided problem-solving!); <mark>Severe</mark> (only scattered details — redirect/calm!); <mark>PANIC</mark> (total cognitive tunnel, terror, somatic hyperventilation — <mark>ZERO complex teaching, STAY WITH CLIENT + short calm directives!</mark>).',
      '<strong>Trauma Timeline</strong>: Symptoms lasting <mark>3 days–1 month</mark> = <mark>Acute Stress Disorder</mark>; persisting <mark>&gt; 1 month</mark> across Intrusion, Avoidance, Negative Mood, & Hyperarousal = <mark>PTSD</mark>.',
      '<strong>Eating Disorders &amp; Refeeding Danger</strong>: <mark>Anorexia</mark> = critically low BMI (&lt; 18.5), lanugo, amenorrhea, bradycardia &lt; 45 (<mark>hospitalize STAT!</mark>) — feeding too rapidly spikes insulin crashing <mark>PHOSPHORUS, K+, &amp; Mg++ → REFEEDING SYNDROME heart failure!</mark>; <mark>Bulimia</mark> = normal weight, <mark>Russell knuckles, swollen parotids, tooth erosion, ↓ K+ metabolic alkalosis</mark>!'
    ],
    holdLimits: [
      { drug: 'Benzodiazepines (Lorazepam / Alprazolam)', className: 'Acute Panic Bridge ONLY', holdLimit: 'NEVER stop chronic daily benzos cold turkey (fatal withdrawal seizures!); ZERO alcohol/opioid stacking', rescue: '<mark>Flumazenil</mark> overdose antidote (caution seizures in chronic tolerance/TCA OD!)', cue: 'Use short-term only while waiting 4–6 wk for daily SSRIs/CBT to kick in' },
      { drug: 'Buspirone (BuSpar) &amp; Prazosin', className: 'Non-Habit GAD & PTSD', holdLimit: 'Buspirone does NOT work PRN for immediate panic (takes <mark>2–4 wk scheduled daily</mark>! Avoid grapefruit!); Prazosin causes <mark>1st-dose orthostatic syncope</mark>', rescue: 'Give Prazosin AT BEDTIME specifically to quiet <mark>PTSD trauma nightmares</mark>', cue: 'Ideal non-addictive GAD option for substance-use history' },
      { drug: 'Anorexia Hospital Telemetry Gates', className: 'Medical Stabilization', holdLimit: 'Admit inpatient STAT for <mark>HR &lt; 40–45 bpm, SBP &lt; 80, Temp &lt; 36°C, or K+ &lt; 3.0 mEq/L</mark>; hold rapid high-calorie jump if Phos drops!', rescue: 'Check daily <mark>Phosphorus, K+, Mg++</mark> &amp; telemetry ("Start Low, Go Slow")', cue: 'Post-void morning <mark>gown-only blind weights</mark> + <mark>60–90 min post-meal bathroom supervision</mark>' }
    ],
    comparisonTitle: 'Personality Disorders, OCD/PTSD & Dissociation Matrix',
    comparisonHeaders: ['Cluster / Disorder', 'Cardinal Behavioral Signature', 'Classic Differential Trap', 'Therapeutic Nurse Strategy'],
    comparisonRows: [
      ['<mark>Borderline PD</mark> (Cluster B)', '<mark>SPLITTING (saint vs monster)</mark>, abandonment terror, cutting/NSSI', 'Turns nurses against each other via secret exceptions', '<mark>Unified cross-shift rules + DBT distress-tolerance skills</mark> + neutral wound care'],
      ['<mark>Antisocial PD</mark> (Cluster B)', 'Charming deceit, zero remorse, rule manipulation', 'Granting small "just once" rule favors enables manipulation', 'Matter-of-fact <mark>unyielding limits + immediate logical consequences</mark>'],
      ['<mark>Avoidant vs Schizoid PD</mark>', 'Both appear isolated socially', 'Avoidant <mark>CRAVES friends</mark> (fears rejection); Schizoid <mark>prefers solitude</mark>', 'Avoidant builds gradual social safety; Schizoid respects gentle space'],
      ['<mark>OCD vs OCPD</mark>', 'OCD: torturing intrusive rituals; OCPD: rigid righteous perfectionism', '<mark>NEVER abruptly ban OCD rituals Day 1</mark> (causes panic!)', 'Allow safe time early → gradual Exposure &amp; Response Prevention + SSRI']
    ],
    algorithm: [
      '1. Acute Panic Attack Care: <mark>Stay physically WITH client → Quiet low-stimuli spot → Brief 3–5 word grounding directives ("Look at me, breathe slowly")</mark> → Wait until panic passes before problem-solving (plus ECG/SpO2 rule-out on first-time chest SOB!).',
      '2. Dissociative PTSD Flashback: <mark>NEVER touch unexpectedly from behind!</mark> Speak visibly from front in calm voice orienting present safe location ("You’re safe in hospital Room 4B today") + 5-4-3-2-1 sensory grounding.',
      '3. Systematic Desensitization (Phobias): <mark>1. Teach relaxation (PMR/breathing) FIRST → 2. Build ranked fear hierarchy → 3. Graded paired exposure</mark>.',
      '4. Conversion vs Factitious vs Malingering: Conversion = unconscious neuro deficit + <mark>la belle indifférence</mark>; Factitious = deliberate fake solely for sick role; Malingering = fake for external cash/drugs/jail dodge!'
    ],
    cueCallouts: [
      'Refeeding Electrolyte Trap: Starved Anorexia clients fed aggressively experience sudden insulin-driven <mark>HYPOPHOSPHATEMIA (&lt; 2.0)</mark> + CHF crackles/arrhythmias within 72 hr—always monitor Phosphate/K+/Mg++ daily!',
      'Derealization vs Depersonalization: Reality testing remains INTACT in both (<mark>Depersonalization = detached from own body; Derealization = surroundings foggy/unreal</mark>).'
    ]
  },

  'mh-substance': {
    pathophysiology: [
      '<strong>Alcohol Withdrawal Clock</strong>: <mark>6–12 hr</mark> (shakes/tremor, anxiety, nausea); <mark>12–48 hr</mark> (withdrawal seizures / tactile hallucinations); <mark>48–72 hr PEAK DANGER = DELIRIUM TREMENS (DTs: severe confusion, autonomic BP/HR/Temp storm, terrifying visual bugs/snakes — ~15%+ fatal untreated!)</mark>.',
      '<strong>Wernicke-Korsakoff B1 Emergency</strong>: Thiamine deficiency causes confusion + <mark>ataxia + ophthalmoplegia/nystagmus</mark>—administering pure IV glucose BEFORE thiamine precipitates irreversible Korsakoff psychosis (<mark>confabulation + amnesia</mark>)!',
      '<strong>Opioid vs. Stimulant vs. PCP Toxidromes</strong>: Opioids OD = <mark>pinpoint pupils + RR &lt; 8 + coma</mark> (vs miserable non-fatal wet-flu withdrawal); Stimulants (Cocaine/Meth) = <mark>dilated pupils + extreme HTN/tachycardia + hyperthermia + chest vasospasm</mark>; PCP = <mark>vertical/horizontal nystagmus + violent rage + pain anesthesia</mark>!'
    ],
    holdLimits: [
      { drug: 'Benzodiazepines (CIWA-Ar Protocol) &amp; Thiamine', className: 'Alcohol Detox Rescue', holdLimit: 'Treat <mark>CIWA-Ar ≥ 8–15</mark> rapidly with IV/PO benzos (<mark>Lorazepam safer in cirrhosis!</mark>); ALWAYS push <mark>IV THIAMINE BEFORE GLUCOSE</mark>!', rescue: 'Check & replace <mark>Magnesium + K+ + Phosphate</mark> alongside seizure precautions', cue: 'Never start Disulfiram while ANY blood ethanol remains!' },
      { drug: 'Naloxone (Narcan) &amp; Buprenorphine (Suboxone)', className: 'Opioid Antidotes / Partial Agonist', holdLimit: 'Monitor post-Naloxone <mark>≥ 2–4 hr</mark> (short 30–90m half-life risks rebound fentanyl/methadone arrest!); Hold Buprenorphine 1st dose until <mark>MILD-MOD WITHDRAWAL (COWS ≥ 8–12)</mark>!', rescue: 'Premature Suboxone precipitates agonizing withdrawal; dissolve film sublingually only!', cue: 'Maintain pregnant OUD safely on <mark>Methadone or Buprenorphine</mark> (NEVER cold-turkey detox = fetal demise!)' },
      { drug: 'Disulfiram / Naltrexone / Acamprosate', className: 'Alcohol Relapse Meds', holdLimit: 'Disulfiram = ZERO alcohol (mouthwash/cough syrup/vanilla extract/aftershave) for <mark>14 days post-stop</mark>; Naltrexone = check <mark>LFTs &amp; 7–10d opioid-free</mark>; Acamprosate = safe in cirrhosis (check <mark>Renal CrCl!</mark>)', rescue: 'Supportive hydration &amp; BP support for acetaldehyde Antabuse reaction', cue: 'Avoid pure <mark>Beta-Blockers</mark> in acute cocaine chest pain (causes unopposed alpha coronary vasospasm → give <mark>IV Benzos FIRST</mark>!)' }
    ],
    comparisonTitle: 'Intoxication vs. Withdrawal Differential & NAS Matrix',
    comparisonHeaders: ['Substance', 'Acute Intoxication / Overdose', 'Withdrawal Syndrome', 'Priority Clinical Rule'],
    comparisonRows: [
      ['<mark>Alcohol (ETOH)</mark>', 'Slurred ataxia, respiratory coma at extreme BAC', '<mark>48–72h DTs: Fever, HR 136, BP 190/104, visual bugs, seizures</mark>', 'Life-threatening! CIWA <mark>IV Benzos + Thiamine BEFORE D50 + Mg++</mark>'],
      ['<mark>Opioids (Fentanyl/Heroin)</mark>', '<mark>PINPOINT pupils, RR 6/min, coma</mark> → <mark>NALOXONE</mark>', '<mark>Dilated pupils, yawning, tearing, goosebumps, cramps/diarrhea</mark>', 'Rarely fatal in healthy adults → <mark>Clonidine/Buprenorphine</mark>; observe Naloxone ≥ 2–4h!'],
      ['<mark>Cocaine / Methamphetamine</mark>', '<mark>DILATED pupils, BP 210/115, chest spasm, fever, bugs</mark>', '"Crash" severe exhaustion, depression, suicide risk', 'Treat overdose with <mark>IV BENZODIAZEPINES</mark> & cooling (<mark>NO propranolol!</mark>)'],
      ['<mark>Neonatal Abstinence (NAS)</mark>', 'In-utero methadone/heroin/fentanyl dependency', 'Shrill cry, tremors, frantic fist-suck, sneezing, <mark>acid diarrhea</mark>', '<mark>Tight swaddle, dim quiet cluster care, high-cal small feeds, zinc cream</mark> (Finnegan)']
    ],
    algorithm: [
      '1. Sudden Alcoholic Hypoglycemia Coma: Draw BMP/glucose → Infuse <mark>IV Thiamine 100 mg BEFORE or simultaneously prior to IV D50W glucose</mark>!',
      '2. Suspected Impaired Coworker RN: Protect patients immediately → Document <mark>objective factual cues/waste errors</mark> → Report privately to <mark>Nurse Manager/Supervisor</mark> (NEVER cover shifts, hide narcotics, or confront dangerously alone!).',
      '3. Smoking Cessation Med Checks: Nicotine Gum = <mark>"Chew &amp; Park"</mark> (zero acidic coffee/soda 15 min prior!); <mark>Bupropion</mark> = NO seizures/bulimia/anorexia; <mark>Varenicline</mark> = take after meals w/ water + watch vivid dreams/mood!',
      '4. Motivational Interviewing &amp; Family Care: Reflect ambivalence softly ("On one hand..."), treat relapse without shame, stop spousal enabling (fake sick calls) via <mark>Al-Anon</mark> boundaries.'
    ],
    cueCallouts: [
      'St. John’s Wort OTC Trap: Triggers <mark>Serotonin Syndrome</mark> with SSRIs/tramadol AND induces CYP450 making <mark>birth control pills &amp; warfarin FAIL</mark>!',
      'PCP Safety Alert: Verbal "talk-down" FAILS on PCP vertical/horizontal nystagmus + super-strength rage—use low stimulation, keep safe distance, &amp; sedate via IV benzos!'
    ]
  },

  'geriatrics-cognition': {
    pathophysiology: [
      '<strong>Acute Delirium vs. Chronic Dementia</strong>: <mark>DELIRIUM</mark> = sudden hours–days onset, <mark>waxing/waning fluctuating alertness/attention</mark>, visual hallucinations, and <mark>REVERSIBLE medical cause</mark> (Silent UTI, Hypoxia SpO2, Meds/Beers, Urinary Retention/Fecal Impaction, Subdural Hematoma!); <mark>DEMENTIA</mark> = insidious years decline with intact alertness until late stage.',
      '<strong>Dementia Subtypes</strong>: <mark>Alzheimer</mark> = smooth amnesia/4 A’s; <mark>Vascular</mark> = abrupt <mark>"stepwise"</mark> drops post-strokes; <mark>Lewy Body</mark> = early vivid <mark>visual hallucinations + Parkinsonism + lethal haloperidol hypersensitivity!</mark>; <mark>Frontotemporal</mark> = early social disinhibition; <mark>Depression Pseudodementia</mark> = rapid onset answering <mark>"I don’t know!"</mark> with high distress (reversible!).',
      '<strong>Alzheimer 4 A’s</strong>: <mark>Amnesia</mark> (memory loss), <mark>Aphasia</mark> (speech/understanding), <mark>Apraxia</mark> (forgets motor sequences like dressing), <mark>Agnosia</mark> (fails to recognize fork/stove/faces).'
    ],
    holdLimits: [
      { drug: 'Donepezil (Aricept) &amp; Rivastigmine Patch', className: 'Cholinesterase Inhibitors', holdLimit: 'Hold & notify for symptomatic <mark>BRADYCARDIA / AV block / syncope falls</mark>, GI weight plunge, or double stacked patches!', rescue: 'MUST <mark>locate &amp; REMOVE old rivastigmine patch</mark> before applying fresh dated rotated patch; NEVER combine with anticholinergic Benadryl/Oxybutynin!', cue: 'Modestly slows symptoms temporarily (NOT a cure!)' },
      { drug: 'Antipsychotics in Elderly Dementia', className: 'FDA Black Box Mortality', holdLimit: 'STRICT Black Box Warning: Typical/atypical antipsychotics sharply increase <mark>stroke &amp; death in dementia psychosis</mark>; ZERO Haldol in <mark>Lewy Body</mark>!', rescue: 'Use non-drug <mark>Validation + Comfort checks (pain/toilet/lights)</mark> first', cue: 'Avoid routine 4-side-rail restraints &amp; needless Foley "tethers"' },
      { drug: 'Subdural Hematoma Post-Fall Screen', className: 'Anticoagulant Elder Trap', holdLimit: 'Hold Eliquis/Warfarin/Aspirin &amp; obtain <mark>STAT Non-Contrast Head CT</mark> if elder on thinners shows confusion/headache/dragged leg even <mark>2–3 WEEKS after minor bump!</mark>', rescue: 'Brain atrophy stretches bridging veins making chronic subdural bleeds silent initially', cue: 'Confusion, falls &amp; incontinence are <mark>NEVER "just normal old age"!</mark>' }
    ],
    comparisonTitle: 'Delirium, Dementia Subtypes & Elder Communication Blueprint',
    comparisonHeaders: ['Condition / Sensory Need', 'Core Distinguishing Clues', 'Immediate Workup / Risk', 'Evidence-Based Nursing Approach'],
    comparisonRows: [
      ['<mark>Acute Delirium</mark> (Medical Emergency!)', 'Sudden onset, fluctuating attention, worse at night, visual illusions', 'Check <mark>SpO2, BG, UA, Bladder Scan, Impaction, Meds</mark> STAT!', 'Fix hypoxia/infection/retention FIRST; quiet calm reorientation'],
      ['<mark>Sundowning Agitation</mark>', 'Late-afternoon dusk pacing/fear when shadows lengthen', 'Circadian melatonin drop + fatigue + shadow illusions', 'Bright morning daylight, <mark>even shadow-free evening lamps</mark>, calm music, cut PM naps/caffeine'],
      ['<mark>Moderate Dementia Validation</mark>', '"I need to go cook dinner for my little kids right now!"', 'Harsh confrontation causes humiliation/rage', '<mark>Validate love/emotion + gentle reality/safety + redirect</mark> (folding warm towels)'],
      ['<mark>Presbycusis</mark> (High-Pitch Loss)', 'Misses high female consonants & background TV chatter', 'Shouting raises pitch distorting speech worse!', 'Mute TV, face in good light at eye level, <mark>LOWER vocal pitch</mark>, check hearing-aid wax/battery']
    ],
    algorithm: [
      '1. Sudden Confused Elder Triage: Always suspect <mark>HYPOXIA (check SpO2!) + Silent UTI/Sepsis + Urinary Retention + Hip Fracture/Subdural Bleed</mark> before psychiatric labeling!',
      '2. Adaptive Mealtime &amp; Swallowing: Quiet distraction-free space → <mark>one dish at a time on high-contrast plate</mark> (white food on dark red/blue plate!) → sit upright 90° (+ 30 min post) → finger foods if utensil apraxia; <mark>AGS Comfort Hand-Feeding beats PEG tubes</mark> in end-stage dementia!',
      '3. Wandering Protection Without Restraints: Visual exit door camouflage/strips + wearable wander-guard alarm + low bed + cushioned mats + room near desk + circular safe walking path.',
      '4. Advance Directives &amp; Caregiver Support: Execute <mark>Living Will + Healthcare Proxy (DPOAH)</mark> while competent (remember DNR NEVER halts pain/O2/comfort care!); screen overwhelmed caregivers early for <mark>respite care</mark>!'
    ],
    cueCallouts: [
      'Geriatric Hydration Assessment Trap: Never pinch hand-back skin in elders (age-thin elastin tents naturally!)—ALWAYS assess skin turgor over the <mark>FOREHEAD, CLAVICLE, or STERNUM</mark>!',
      'Mini-Cog Reversible Rule: Any positive screen (abnormal clock / &lt; 3 recall) requires ruling out <mark>Vitamin B12 deficiency, Hypothyroidism (TSH), Electrolytes, Polypharmacy, &amp; Depression</mark> FIRST!'
    ]
  },

  'geriatrics-polypharm': {
    pathophysiology: [
      '<strong>Geriatric Pharmacokinetics ("Start Low, Go Slow")</strong>: Loss of muscle mass drops baseline creatinine (<mark>making serum Cr 1.0 mg/dL look fake-normal despite 40–50% fallen GFR!</mark>); <mark>LESS total body water</mark> spikes digoxin/lithium peaks; <mark>MORE body fat</mark> stretches diazepam half-lives for days; <mark>LOWER albumin</mark> floods unbound active warfarin/phenytoin!',
      '<strong>AGS Beers Criteria</strong> flags Potentially Inappropriate Medications (<mark>Diphenhydramine/"PM" aids, Amitriptyline, Oxybutynin, Cyclobenzaprine, Diazepam, Glyburide, Chronic Oral NSAIDs, &amp; Long-Term PPIs &gt; 8 wk</mark>) driving delirium, GI/AKI injury, and lethal hip fractures.',
      '<strong>Prescribing Cascade</strong> occurs when Drug A’s undetected side effect (e.g., <mark>Amlodipine ankle swelling</mark>) gets mistaken for a new disease and treated with Drug B (<mark>Furosemide → low K+/gout → K+ pill/Allopurinol</mark>) instead of deprescribing Drug A!'
    ],
    holdLimits: [
      { drug: 'Cumulative Anticholinergics &amp; Beers List', className: 'Delirium & Fall Hazards', holdLimit: 'AVOID <mark>Diphenhydramine (Tylenol PM!), Hydroxyzine, Amitriptyline, Oxybutynin, Cyclobenzaprine</mark> in elders ≥ 65 yr', rescue: 'Reverse severe anticholinergic delirium ("Dry/Red/Hot/Mad/Retention") safely; switch insomnia to non-drug/Ramelteon', cue: 'Oxybutynin cancels Donepezil memory benefit &amp; causes acute BPH bladder retention!' },
      { drug: 'Oral NSAIDs ("Triple Whammy" AKI)', className: 'NSAID / ACEI / Diuretic Trap', holdLimit: 'Avoid chronic <mark>Ibuprofen / Naproxen / Ketorolac</mark> in elders, especially alongside <mark>ACEi/ARB + Diuretic</mark> (crushes renal GFR!) or anticoagulants!', rescue: 'Switch arthritis to <mark>topical Diclofenac gel</mark>, PT, heat, or acetaminophen (≤ 2–3 g/day!)', cue: 'Watch painless silent elder GI bleed (<mark>tarry black melena</mark>) &amp; rising Cr!' },
      { drug: 'Glyburide &amp; Triple CNS Stacks', className: 'Hypoglycemia & Syncope', holdLimit: 'AVOID <mark>Glyburide</mark> &amp; solo sliding-scale insulin in frail elders (relax A1c ~7.5–8.0%!); question orders stacking <mark>3+ CNS depressants (Benzo + Opioid + Sedative/Z-drug)</mark>!', rescue: 'Give diuretics in <mark>MORNING</mark> (prevent 2 AM bathroom falls); measure <mark>supine-to-standing orthostatic BP</mark>!', cue: 'Check <mark>Nitrofurantoin ban when CrCl &lt; 30</mark> &amp; fluoroquinolone tendon/delirium risk!' }
    ],
    comparisonTitle: 'Geriatric Polypharmacy, OTC/Herbal & Eye-Drop Hazards Matrix',
    comparisonHeaders: ['Medication / OTC Class', 'Hidden Mechanism / Trap', 'Acute Elder Warning Cue', 'Safe Alternative / Action'],
    comparisonRows: [
      ['<mark>"PM" Pain / Cold Meds</mark>', 'Conceal strong anticholinergic <mark>Diphenhydramine</mark>', 'Sudden nocturnal delirium, dry skin, bladder retention', 'Check ALL bottles physically ("<mark>Brown-Bag Med Rec</mark>"); stop PM dips!'],
      ['<mark>Timolol Eye Drops</mark> (Glaucoma)', 'Nasolacrimal duct absorbs straight into systemic veins!', '<mark>Resting bradycardia 46/min</mark>, syncope, or asthma wheezing', 'Teach <mark>PUNCTAL OCCLUSION (press inner corner 1–2 min)</mark> after every drop!'],
      ['<mark>4 "G" Herbals + Warfarin/DOAC</mark>', '<mark>Ginkgo, Garlic, Ginseng, Ginger</mark> (+ Fish oil/Vit E)', 'Epistaxis, bruising, bleeding gums, <mark>chronic subdural bleed</mark>', 'Review ALL supplements/herbals routinely; cut bleeding herbals cleanly!'],
      ['<mark>Alendronate</mark> &amp; <mark>PPIs (&gt; 8 Wk)</mark>', 'Bisphosphonate erodes esophagus; long PPI lowers acid', 'Retrosternal burn; <mark>C. diff diarrhea, low Mg/B12, hip fracture</mark>', 'Alendronate: <mark>Plain water empty stomach + Upright 30m</mark>; step-down PPIs when clear!']
    ],
    algorithm: [
      '1. Formal "Brown-Bag" Med Reconciliation Every Transition: Inspect ALL <mark>prescriptions, eye drops, inhalers, OTCs, vitamins, &amp; herbals</mark> physically → strip brand/generic duplicates (<mark>Prinivil + Lisinopril</mark>!) → sync onto ONE primary pharmacy.',
      '2. Always Ask Before Adding Pill #9: "<mark>Could this new ankle edema, cough, dizziness, or confusion be an adverse effect of a current drug?</mark>" (breaks Prescribing Cascades early!).',
      '3. Deadly Hyperkalemia Stack Alert: Screen <mark>ACEi/ARB + Spironolactone + "No-Salt/Lite-Salt" KCl substitutes</mark> routinely (peaked T waves!).',
      '4. Low-Vision / Arthritis Adherence Boost: Request <mark>easy-open non-childproof caps (ONLY if zero grandchildren visit!)</mark> + large-font color weekly pillbox + active Teach-Back.'
    ],
    cueCallouts: [
      'Fleet Enema &amp; Milk of Magnesia Trap: Both pack heavy <mark>Phosphate / Magnesium loads</mark> that trigger lethal arrhythmias &amp; coma in elderly Stage 3–5 CKD—use gentle osmotic PEG/docusate instead!',
      'Warfarin vs Eliquis Elder Teaching: Warfarin keeps Vitamin K leafy greens <mark>CONSISTENT</mark> weekly + INR 2–3; Eliquis needs ZERO INR labs yet requires strict kidney checks &amp; never doubling missed doses!'
    ]
  }
};
