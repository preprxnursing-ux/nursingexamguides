// Pediatrics Part 1 Question Bank (Growth/Development/Immunizations & Pediatric Respiratory/Cardiac Emergencies)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_PEDS_1 = [
  // ==================== DOMAIN 34: peds-growth (18 Single + 6 SATA = 24 new; +7 existing = 31 total) ====================
  {
    id: 'pd-gr-01',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'At a 12-month well-child checkup, an infant who weighed <mark>7 lb 4 oz (3.3 kg) at birth</mark> now weighs <mark>22 lb (10 kg)</mark>, walks holding furniture ("cruising"), says "mama/dada" specifically, and drops Cheerios cleanly using a refined pincer grasp. How does the nurse interpret this <mark>1-year weight & motor growth</mark>?',
    cues: 'Infant Weight Doubling & Tripling | <mark>Birth 7.25 lb → 12 Mo 22 lb (3×) + Pincer/Cruise</mark>',
    options: [
      { key: 'A', text: 'Severe failure to thrive requiring gastrostomy tube placement.' },
      { key: 'B', text: '<mark>Expected normal 12-month growth — birth weight normally DOUBLES by 4–6 months and TRIPLES by 12 months</mark> along with refined pincer grasp and cruising.' },
      { key: 'C', text: 'Dangerous childhood obesity requiring 1% skim milk at 12 months.' },
      { key: 'D', text: 'Delayed fine motor milestone needing neurology workup.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact pediatric benchmarks: birth weight <mark>doubles at ~5–6 months and TRIPLES by 12 months</mark> (~7.25 × 3 = 21.75 lb!); height grows 50% by 1 year! Switch from formula/breastmilk to <mark>WHOLE vitamin-D milk at 12 months</mark> (brain myelination needs full fat until age 2—never skim milk under 2!).',
    distractorAudit: {
      A: 'Normal Growth Trap: 3× birth weight at 1 year is textbook normal.',
      B: 'Correct Assessment: 3× birth weight + cruising + refined pincer = spot-on 12-month milestones.',
      C: 'Skim Milk Hazard: Toddlers < 2 years need WHOLE milk fat for central nervous system myelin growth!',
      D: 'Normal Milestone: Refined pincer grasp develops ~9–11 months.'
    },
    masteryRule: 'Birth Weight Doubles @ 5–6 Mo & TRIPLES @ 12 Mo! Milk Rule = Breastmilk/Formula 0–12 Mo (NO Cow’s Milk/Honey < 1 Yr!) → WHOLE Milk 1–2 Yrs → Low-Fat ≥ 2 Yrs!'
  },
  {
    id: 'pd-gr-02',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>household food is STRICTLY FORBIDDEN for ALL infants under 12 months of age</mark> due to fatal neurotoxic paralysis (<mark>Clostridium botulinum</mark> spores)?',
    cues: 'Infant Dietary Toxin Ban | <mark>Zero Honey Under 12 Months (< 1 Yr)</mark>',
    options: [
      { key: 'A', text: 'Iron-fortified rice/oatmeal infant cereal starting ~6 months.' },
      { key: 'B', text: '<mark>Raw or cooked Honey (including honey-sweetened pacifiers, yogurt, or baked honey graham crackers under 12 months)</mark>.' },
      { key: 'C', text: 'Mashed pureed avocado or sweet potatoes at 7 months.' },
      { key: 'D', text: 'Pasteurized infant iron formula.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immature infant gut flora allows ingested <em>Clostridium botulinum</em> spores inside <mark>honey</mark> (and corn syrup sometimes) to germinate and release botulinum neurotoxin causing <mark>floppy weak sucking, constipation, cranial nerve palsy, and infant respiratory arrest</mark>!',
    distractorAudit: {
      A: 'Safe 6-Month First Solid: Single-grain iron cereal is standard ~6 mo when tongue extrusion fades & neck/sitting control develops.',
      B: 'Correct Prohibition: Strict NO honey < 12 months (wait 4–7 days between introducing new single solids to catch allergies cleanly!).',
      C: 'Safe 6–8 Month Solids.',
      D: 'Safe Birth Nutrition.'
    },
    masteryRule: 'Infant Nutrition Under 1 Yr (<12 Mo) = NO Honey (Botulism!), NO Whole Cow’s Milk (GI Microbleed Anemia!), NO Choking Hot Dogs/Grapes/Popcorn/Nuts! Solids Start ~6 Mo!'
  },
  {
    id: 'pd-gr-03',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When caring for a hospitalized <mark>2-year-old toddler ("Autonomy vs. Shame & Doubt" — Erikson)</mark> crying loudly as parents step out for lunch (<mark>Protesting Separation Anxiety</mark>), what nursing play & communication approach best supports coping?',
    cues: 'Toddler Hospitalization | <mark>Autonomy • Parallel Play • Regression Normal • Rituals</mark>',
    options: [
      { key: 'A', text: 'Scold the toddler for newly wetting diapers after previously being toilet trained.' },
      { key: 'B', text: '<mark>Provide parallel play (pushing toy blocks beside another toddler), simple concrete choices ("Red cup or blue cup for medicine?"), reassuring parents to say goodbye firmly rather than sneaking out quietly, and accept temporary regression warmly</mark>.' },
      { key: 'C', text: 'Explain abstract organ failure pathophysiology 3 days ahead of a quick vaccine poke.' },
      { key: 'D', text: 'Have parents sneak out while toddler sleeps so crying never happens.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Toddlers need familiar home security rituals, clear short two-option choices honoring <mark>Autonomy</mark>, <mark>parallel play</mark> (side-by-side without forced sharing), gentle acceptance of normal stress regression (bedwetting/thumb-sucking), and <mark>honest parent goodbye rituals</mark> ("I’ll be back right after lunch" builds Trust rather than terrifying sneaking out!).',
    distractorAudit: {
      A: 'Shaming Damages Autonomy: Brief developmental regression during hospitalization is expected and heals post-discharge.',
      B: 'Correct Developmental Care: Preserves autonomy, parallel play, honest trust, and safe choices.',
      C: 'Preoperational Trap: Prepare toddlers RIGHT BEFORE minor pokes (avoid days of terror buildup!) without using terrifying metaphors like "put you to sleep."',
      D: 'Destroys Trust: Sneaking away destroys security making future parent exits terrifying!'
    },
    masteryRule: 'Play Types: Infant = Solitary; Toddler (1–3) = PARALLEL (No Forced Sharing + Simple 2-Choice Autonomy + Parents Say Real Goodbye!); Preschool (3–6) = Associative/Make-Believe; School Age = Cooperative Rules; Teen = Peer Social!'
  },
  {
    id: 'pd-gr-04',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Reviewing the <mark>12-month childhood immunization visit</mark> for a healthy thriving child, which vaccine pair represents <mark>LIVE attenuated viral vaccines</mark> normally first started around <mark>12 to 15 months</mark> (and strictly withheld from pregnant mothers or profoundly immunocompromised kids)?',
    cues: '12–15 Month Immunization Milestone | <mark>Live MMR + Varicella Start</mark>',
    options: [
      { key: 'A', text: 'Hep B and DTaP' },
      { key: 'B', text: '<mark>MMR (Measles, Mumps, Rubella) and Varicella (Chickenpox)</mark> (+ Hepatitis A & PCV booster; repeat second MMR/Varicella at 4–6 yrs!).' },
      { key: 'C', text: 'IPV (Inactivated Polio) and Hib' },
      { key: 'D', text: 'Meningococcal MCV4 and Tdap (given at age 11–12 yrs!)' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember vaccine milestone anchors cleanly: Birth = <mark>Hep B</mark>; 2–4–6 Mo = <mark>"B DR HIP" (Hep B, DTaP, Rotavirus [oral live—wash hands after diapers!], Hib, IPV, PCV)</mark>; <mark>12–15 Mo = MMR + Varicella + Hep A</mark>; 4–6 Yrs = DTaP, IPV, MMR, Varicella boosters; <mark>11–12 Yrs = Tdap + Meningococcal (MCV4) + HPV</mark>!',
    distractorAudit: {
      A: 'Early Inactivated Vaccines: Hep B starts birth; DTaP starts 2–4–6 mo.',
      B: 'Correct Live 12–15 Mo Pair: MMR & Varicella start ≥ 12 months (maternal antibodies blunt them if given younger!).',
      C: '2–4–6 Mo Killed/Conjugate Vaccines.',
      D: 'Preteen 11–12 Yr Vaccines.'
    },
    masteryRule: 'Vaccine Schedule = Birth: Hep B; 2–4–6m: DTaP/Rotavirus/Hib/IPV/PCV ("B DR HIP"); 12–15m: MMR + Varicella + Hep A; 4–6y: DTaP/IPV/MMR/Var; 11–12y: Tdap + MCV4 + HPV!'
  },
  {
    id: 'pd-gr-05',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-vaccine clinic screening finding</mark> represents a <mark>FALSE contraindication</mark> so the child CAN safely receive scheduled immunizations today without delay?',
    cues: 'Immunization Myths vs Real Contraindications | <mark>Mild Cold/Low Fever vs Anaphylaxis/Severe Immunosuppression</mark>',
    options: [
      { key: 'A', text: 'Severe anaphylactic throat shock reaction to a previous dose of the exact same vaccine or gelatin/neomycin component.' },
      { key: 'B', text: '<mark>Mild runny nose cold, low-grade temperature 37.9°C (100.2°F), mild diaper rash, or currently finishing oral amoxicillin for ear infection</mark>.' },
      { key: 'C', text: 'Active pregnancy or severe leukemia chemotherapy (<mark>blocks LIVE MMR/Varicella/Rotavirus</mark>!).' },
      { key: 'D', text: 'Progressive encephalopathy occurring within 7 days of prior pertussis DTaP vaccine (<mark>drops pertussis → give DT only!</mark>).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Do NOT miss immunization opportunities over <mark>minor illnesses with mild low fever (< 38°C/101°F), antibiotics, breastmilk jaundice, or prematurity</mark>! True bans = <mark>prior anaphylaxis, moderate-to-severe high febrile illness, severe immunocompromise/pregnancy (live vaccines!), and prior pertussis encephalopathy</mark>!',
    distractorAudit: {
      A: 'Real Absolute Contraindication: Never repeat anaphylactic allergen.',
      B: 'Correct Safe Clear Pass: Mild URI, antibiotics, or mild low temp do NOT defer routine shots!',
      C: 'Real Live-Vaccine Ban: Chemo/pregnancy forbid MMR & Varicella.',
      D: 'Real Pertussis Contraindication: Give DT without pertussis after encephalopathy.'
    },
    masteryRule: 'SAFE to Vaccinate = Mild Cold/Runny Nose, Taking Antibiotics, Prematurity (Chronologic Age!), Mild Low Fever; REAL Bans = Anaphylaxis, Moderate/Severe High-Fever Illness, Pregnancy/Severe Immunosuppression (NO Live Shots!).'
  },
  {
    id: 'pd-gr-06',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>preschooler (ages 3–6, Piaget Preoperational & Erikson Initiative vs. Guilt)</mark> hospitalized preparation fear dominates procedure reactions, requiring Band-Aids and non-mutilating explanations?',
    cues: 'Preschooler Magical Thinking | <mark>Intact Body Integrity Fear + Band-Aid Security</mark>',
    options: [
      { key: 'A', text: 'Fear of missing peer sports championships and acne scarring.' },
      { key: 'B', text: '<mark>Fear of bodily mutilation, castration/blood leaking out endlessly after tiny needle pokes, and "Magical Thinking" guilt blaming illness on prior misbehavior</mark> — reassure gently ("Not your fault!"), let them play with stethoscopes/bandages on dolls, and apply colorful Band-Aids right after pokes!' },
      { key: 'C', text: 'Fully mastered abstract algebra conservation logic.' },
      { key: 'D', text: 'Total absence of fear toward needles or dark hospital shadows.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Preschoolers believe monsters are real ("animism"), assume bad shots punish "naughty thoughts" (<mark>magical thinking guilt!</mark>), and genuinely panic that body fluids leak completely out of needle holes unless patched with a magical Band-Aid!',
    distractorAudit: {
      A: 'Adolescent Identity: Peer acceptance and body acne belong to teens (12–18 yrs).',
      B: 'Correct Pediatric Approach: Doll play + magical-guilt reassurance + immediate Band-Aid!',
      C: 'Formal Operations Trap: Abstract logic arrives only after age 11–12+.',
      D: 'Developmental Reality: Preschoolers fear bodily invasion dramatically.'
    },
    masteryRule: 'Preschool (3–6y) = "Initiative vs Guilt" + Magical Thinking (Believe Illness Is Punishment → Reassure!) + Body-Integrity Mutilation Fear (Give Band-Aids Fast + Doll Play!).'
  },
  {
    id: 'pd-gr-07',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During developmental screening of an infant, which gross-motor skill timing indicates normal neuro-muscular progress vs. concerning delay requiring prompt referral?',
    cues: 'Infant Gross Motor Progression | <mark>Roll (4–6m) → Sit Unassisted (7–8m) → Pull Stand/Cruise (9–11m)</mark>',
    options: [
      { key: 'A', text: 'Unable to hold head upright at all (<mark>persistent severe head lag</mark>) or roll over by <mark>7–8 months</mark>.' },
      { key: 'B', text: 'Head steady at 4 months, rolls abdomen-to-back at 4–5m & back-to-abdomen at 5–6m, sits unsupported cleanly at <mark>7–8 months</mark>, pulls to stand ~9–10m, walks well around 12–15m.' },
      { key: 'C', text: 'Builds tall 10-block towers cleanly at 5 months.' },
      { key: 'D', text: 'Pedals tricycle smoothly at 9 months.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cephalocaudal motor milestones follow strict head-to-toe progression: head steady 3–4m, roll front→back 4–5m / back→front 5–6m, <mark>sit alone unsupported 7–8m</mark>, crawl/pull-up 9–10m, walk 12–15m (<mark>severe head lag > 4–6m or zero walking > 18m = Refer!</mark>).',
    distractorAudit: {
      A: 'Developmental Red Flag: Severe persistent head lag > 4–6m signals hypotonia/cerebral palsy needing PT/neuro referral!',
      B: 'Correct Progression.',
      C: 'Impossible Age: Block stacking develops in toddlers (18m ~3–4 blocks; 3 yrs ~9–10 blocks).',
      D: 'Preschool Milestone: Tricycle pedaling arrives at age 3 years!'
    },
    masteryRule: 'Motor Anchors: Head Hold 3–4m; Sit Alone 7–8m; Crude Pincer 8–9m; Cruise 10m; Walk 12–15m (Refer >18m!); Tricycle = Age 3 Yrs!'
  },
  {
    id: 'pd-gr-08',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching parents home <mark>poison prevention</mark> for curious climbing 18-month toddlers who suddenly swallow an unknown household drain cleaner or liquid detergent pod, what immediate poison control advice replaced outdated vomiting syrups?',
    cues: 'Pediatric Poisoning Emergency | <mark>Call Poison Control 1-800-222-1222 • NEVER Syrup of Ipecac</mark>',
    options: [
      { key: 'A', text: 'Induce immediate aggressive vomiting using Syrup of Ipecac or finger-gagging.' },
      { key: 'B', text: '<mark>NEVER induce vomiting</mark> (caustic acids/hydrocarbons burn esophagus twice coming back up!) — clear mouth remnants safely, save bottle container, assess airway/breathing, and <mark>call Poison Control (1-800-222-1222) or 911 if unresponsive/drooling/stridor</mark> immediately!' },
      { key: 'C', text: 'Store brightly colored bleach/detergent capsules under unlocked lower bathroom sinks cleanly.' },
      { key: 'D', text: 'Tell kids purple vitamin gummies are "candy pills."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Syrup of Ipecac was banned/retired completely by AAP because regurgitating corrosive bleach/drain cleaners or hydrocarbons causes severe secondary esophageal perforation and aspiration pneumonia! Keep high locked cabinets and save Poison Control number visibly.',
    distractorAudit: {
      A: 'Obsolete Lethal Practice: Never induce vomiting for caustic/hydrocarbon poisoning.',
      B: 'Correct AAP Mandate: Keep container + airway check + Poison Control / 911 STAT.',
      C: 'Toddler Trap: Store locked high up (cabinet latches fail climbing toddlers!).',
      D: 'Poisoning Trap: Never call medicines "candy"!'
    },
    masteryRule: 'Pediatric Ingestion = NO Syrup of Ipecac / No Induced Vomiting (Burns Twice!), Lock Meds/Cleaners High, Call Poison Control 1-800-222-1222 (or 911 If Dyspnea/Seizure!).'
  },
  {
    id: 'pd-gr-09',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Piaget cognitive concept</mark> explains why an <mark>8-year-old school-age child ("Concrete Operational")</mark> finally understands that pouring juice from a short wide glass into a tall skinny glass retains the exact same amount of juice (<mark>Conservation</mark>) AND thrives collecting/organizing structured sports cards?',
    cues: 'School-Age Cognitive & Psychosocial | <mark>Concrete Operational (Conservation) + Erikson Industry vs Inferiority</mark>',
    options: [
      { key: 'A', text: 'Infant Object Permanence (8–9 months peek-a-boo!).' },
      { key: 'B', text: '<mark>Piaget Concrete Operational Conservation & Classification + Erikson Industry vs. Inferiority</mark> (thrives on structured board games with rules, science crafts, merit badges, and logical explanations of medical procedures!).' },
      { key: 'C', text: 'Preschool Egocentric Animism.' },
      { key: 'D', text: 'Formal Operational philosophical abstraction.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Match Piaget + Erikson smoothly: Birth–2y = Sensorimotor (Object permanence ~8–9m) / Trust vs Autonomy; 2–7y = Preoperational (Egocentric, Magical thinking) / Initiative; <mark>7–11y = Concrete Operational (Conservation! Logic! Classifying!) / Industry vs Inferiority (Rules/Teams/Accomplishment!)</mark>; 12+y = Formal Operational / Identity!',
    distractorAudit: {
      A: 'Infant Milestone: Peek-a-boo 8–9 mo.',
      B: 'Correct Match: Conservation + competitive structured rules = School Age 6–12 yrs.',
      C: 'Preschool 2–6y Stage.',
      D: 'Teen ≥ 12y Stage.'
    },
    masteryRule: 'Age Stages: Infant = Trust/Sensorimotor (Object Permanence 8–9m); Toddler = Autonomy/Parallel; Preschool = Initiative/Magical; School Age = Industry/Concrete (Conservation & Rules!); Teen = Identity/Formal (Peers!).'
  },
  {
    id: 'pd-gr-10',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An infant presenting for <mark>routine 2-month vaccines</mark> weighs 5.2 kg. Which exact <mark>IM needle gauge, length, and injection landmark</mark> MUST the pediatric nurse use safely?',
    cues: 'Infant IM Injection Landmark | <mark>Vastus Lateralis + 25G 5/8"–1"</mark>',
    options: [
      { key: 'A', text: 'Adult deltoid shoulder 21G 1.5-inch needle.' },
      { key: 'B', text: '<mark>Anterolateral Thigh (Vastus Lateralis) using a short fine 22–25G, 5/8" to 1" needle at 90°</mark> (and note oral <mark>Rotavirus vaccine drops</mark> given inside cheek beforehand — wash hands cleanly after soiled diapers x1–2 wks!).' },
      { key: 'C', text: 'Dorsogluteal buttock upper quadrant.' },
      { key: 'D', text: 'Ventrogluteal deep 1.5" needle exclusively at 2 months.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Under age 18–24 months (until child walks solidly building gluteal/deltoid mass!), <mark>Vastus Lateralis (middle outer thigh)</mark> is the ONLY standard pediatric IM site using max 1 mL volume per site! Plus oral <mark>Rotavirus live vaccine</mark> MUST finish before age 8 months and sheds temporarily in stool.',
    distractorAudit: {
      A: 'Nerve/Bone Trauma: Infant deltoid cannot hold 0.5–1 mL IM vaccines safely (deltoid allowed cleanly around ≥ 18m–3y+ once muscular).',
      B: 'Correct Standard: Vastus lateralis + ≤ 1" 25G + Rotavirus oral hygiene.',
      C: 'Sciatic Injury Ban: NEVER use dorsogluteal in babies/kids!',
      D: 'Overlong Needle: 1.5" pierces femur bone in small infants!'
    },
    masteryRule: 'Infant/Toddler < 18–24 Mo IM Shots = Vastus Lateralis Outer Thigh ONLY (≤ 1 mL/site, 23–25G, 5/8–1"); Oral Rotavirus = Live Stool Shedding Handwash!'
  },
  {
    id: 'pd-gr-11',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During a preschool school-readiness physical exam of a <mark>6-year-old male</mark>, an observant clinic nurse notes <mark>multiple healing linear looped electrical-cord bruises across his back, circular cigarette burns on palms, and a spiral humeral fracture in a non-walking 6-month-old</mark>. What is the nurse’s NON-NEGOTIABLE legal duty?',
    cues: 'Child Maltreatment Legal Mandate | <mark>Mandated Reporter • Suspicion Only Needed</mark>',
    options: [
      { key: 'A', text: 'Confront angry parents harshly alone demanding confession before calling authorities.' },
      { key: 'B', text: '<mark>Report suspected child abuse IMMEDIATELY to Child Protective Services (CPS) / designated child abuse hotline per state mandated-reporter law</mark> (you only need reasonable SUSPICION, NEVER absolute proof! Maintain non-judgmental tone ensuring child safety and objective body-diagram charting).' },
      { key: 'C', text: 'Promise child secrecy and send family home quietly if father apologizes.' },
      { key: 'D', text: 'Wait until 3 more suspicious ER visits confirm intentional injury.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Red-flag abuse indicators (<mark>spiral fractures in non-ambulatory babies, patterned strap/iron/cigarette burns, "glove/sock" immersion scalds, inconsistent injury stories vs developmental milestone, torn frenulum</mark>) legally mandate <mark>immediate good-faith CPS reporting</mark> with neutral factual charting!',
    distractorAudit: {
      A: 'Child Danger Escalation: Confronting abusers causes parents to flee with injured child silently.',
      B: 'Correct Legal Duty: Report suspicion immediately + objective diagram charting + non-judgmental child protection.',
      C: 'Illegal Negligence: Nurses cannot waive child safety reporting.',
      D: 'Fatal Delay: Shaken baby / abuse kills if delayed.'
    },
    masteryRule: 'Child Abuse Signs = Spiral Fracture Non-Walker, Patterned/Immersion Burns, Story Doesn’t Fit Development → Mandated Immediate CPS Report (Suspicion Only Needed; Stay Objective Non-Confrontational!).'
  },
  {
    id: 'pd-gr-12',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>adolescent (ages 12–18 — Erikson Identity vs. Role Confusion)</mark> hospital privacy and legal consent standard balances confidentiality with life-threatening emergencies safely?',
    cues: 'Adolescent Care & Consent Rules | <mark>Minor Exceptions • Peer Bonding • Suicide Safety Override</mark>',
    options: [
      { key: 'A', text: 'Always insist parents stay in the room for every single psychosocial, STI, and contraception interview question.' },
      { key: 'B', text: '<mark>Interview adolescent privately part of every visit, maintain STI/contraception/emancipated minor statutory privacy cleanly, foster peer virtual/visit contact, AND break confidentiality ONLY when client expresses self-harm/suicide, abuse, or lethal threat to others</mark>.' },
      { key: 'C', text: 'Keep suicidal adolescent’s active lethal plan strictly secret from parents out of confidentiality.' },
      { key: 'D', text: 'Exclude teenager from choices over chronic diabetes care schedules.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Adolescents require private respectful HEADSS communication, peer connectedness (worst stress of adolescent hospitalization = <mark>separation from friends + altered body appearance</mark>!), legal access for emancipated/pregnant/STI care per law, yet <mark>life-safety threats (suicide/homicide/abuse) ALWAYS override confidentiality</mark>!',
    distractorAudit: {
      A: 'Silences Teen Truth: Teens hide pregnancy, depression, and vaping when parents sit right beside them.',
      B: 'Correct Practice: Balances private trust + legal exceptions + mandatory safety reporting.',
      C: 'Fatal Ethical Breach: Never conceal active suicidal plans!',
      D: 'Autonomy Violation: Involve adolescents actively in self-management control.'
    },
    masteryRule: 'Teen Hospitalization #1 Stressor = Peer Isolation & Body Image! Private Interview + Involve in Care + Break Confidentiality ONLY for Suicide/Harm/Abuse!'
  },
  {
    id: 'pd-gr-13',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pediatric vital-sign baseline range</mark> correctly matches normal healthy awake parameters for a <mark>3-month-old infant vs. 10-year-old school child</mark>?',
    cues: 'Pediatric Normal Vitals Trend | <mark>HR & RR Higher in Babies • BP Higher With Age</mark>',
    options: [
      { key: 'A', text: '3-month infant normal HR 60–80 bpm and RR 12–18/min.' },
      { key: 'B', text: '<mark>Infants breathe faster and beat faster (HR ~100–160 bpm, RR ~30–60/min, SBP ~70–90 mmHg)</mark>, smoothly slowing down by <mark>school-age 10 yrs (HR ~70–110 bpm, RR ~18–26/min, SBP ~95–115 mmHg)</mark>.' },
      { key: 'C', text: 'Infant hypotension SBP 50 mmHg occurs as an earliest warning sign BEFORE HR climbs.' },
      { key: 'D', text: 'Always assess radial pulse first in a 4-month infant.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Two critical pediatric resuscitation rules: 1) Kids compensate cardiac output via <mark>tachycardia FIRST</mark>—falling BP is a <mark>TERRIFYING VERY LATE PRE-ARREST SIGN</mark>! 2) Always auscultate <mark>apical HR x 60 sec</mark> (or brachial/femoral pulse) in infants (< 2 yrs), and count breathing <mark>FIRST before disturbing/waking baby</mark>!',
    distractorAudit: {
      A: 'Bradycardic Arrest Trap: HR 60 in a 3-month infant is profound hypoxia bradycardia needing PPV/compressions!',
      B: 'Correct Physiology.',
      C: 'Fatal Timing Trap: Pediatric blood pressure holds steady through extreme shock, then crashes abruptly right before arrest!',
      D: 'Wrong Pulse Site: Use apical 60s or brachial pulse in chubby infants < 1–2 yrs.'
    },
    masteryRule: 'Pediatric Exam Order = Count Respirations & Heartbeat FIRST While Calm/Quiet → Invasive Ears/Throat/Temp LAST! Watch Hypotension = LATE Crash Sign in Kids!'
  },
  {
    id: 'pd-gr-14',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching parents fever comfort measures for a viral febrile <mark>4-year-old child (temp 39.1°C / 102.4°F)</mark> at home, which fever-reduction approach is safe and prevents lethal complications?',
    cues: 'Pediatric Fever Care | <mark>Weight-Based APAP/Ibuprofen • NO Aspirin • NO Cold Alcohol Rubs</mark>',
    options: [
      { key: 'A', text: 'Give children’s chewable Aspirin 162 mg plus rub skin briskly with icy rubbing alcohol!' },
      { key: 'B', text: '<mark>Administer weight-appropriate pediatric Acetaminophen (or Ibuprofen ONLY if ≥ 6 months old and well-hydrated!)</mark> using calibrated oral mL syringe, dress in <mark>light single cotton layer</mark>, push cool oral popsicles/fluids, and NEVER use cold ice baths or aspirin!' },
      { key: 'C', text: 'Bundle child deeply under heavy wool quilts until shivering heats higher.' },
      { key: 'D', text: 'Give oral Ibuprofen aggressively to a dehydrated 2-month newborn.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prevent shivering (cold alcohol/ice baths constrict vessels, triggering shivering that SPIKES core fever higher and causes alcohol inhalation coma!) and prevent <mark>Reye syndrome encephalopathy</mark> (strict NO Aspirin in viral fever kids < 18!). Note Ibuprofen requires age <mark>≥ 6 months + adequate hydration</mark> (AKI risk if dehydrated)!',
    distractorAudit: {
      A: 'Double Fatality: Aspirin = Reye Syndrome; Alcohol rubs = inhalation hypoglycemia/coma + shivering spike!',
      B: 'Correct Bundle: Light clothing + oral fluids + weight-based APAP (or Ibuprofen ≥ 6m hydrated).',
      C: 'Hyperthermia Trap: Heavy blankets trap dangerous heat.',
      D: 'Age & Renal Ban: Never give ibuprofen < 6 months or dehydrated.'
    },
    masteryRule: 'Pediatric Fever = Light Clothing + Hydration + Weight-Based Acetaminophen (Ibuprofen ≥ 6 Mo Only If Hydrated!) — NEVER Aspirin (Reye!), NEVER Alcohol Rubs / Ice Baths!'
  },
  {
    id: 'pd-gr-15',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized toddler demonstrates <mark>normal toddler language & vocal progress</mark> vs. a <mark>speech/hearing delay requiring early audiology referral at 24 months</mark>?',
    cues: 'Language Milestones & Autism Screening | <mark>12m 1–3 Words → 24m 2-Word Phrases ("Want milk!")</mark>',
    options: [
      { key: 'A', text: '24-month toddler saying zero words, lacking eye contact, failing to turn to name called, and not pointing or imitating.' },
      { key: 'B', text: '<mark>By 12 months: 1–3 distinct words + responds to name</mark>; <mark>by 18 months: ≥ 10–20 words</mark>; <mark>by 24 months (2 yrs): 50+ words + spontaneous 2-word telegraphic phrases ("Me go," "More juice") + M-CHAT-R autism screen clear</mark>.' },
      { key: 'C', text: '3-year-old reciting complete fluent paragraph narratives at 12 months.' },
      { key: 'D', text: 'Ignoring absent babbling at 12 months totally till age 6.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know key language checkpoints: 12m = mama/dada specific + 1–3 words; <mark>24m (2 yrs) = 2-word sentences ("2 @ 2")</mark>; <mark>3 yrs = 3-word phrases ("3 @ 3")</mark>! Absence of babbling/pointing by 12m, single words by 16m, or 2-word phrases by 24m triggers urgent <mark>hearing test + M-CHAT autism screening (at 18 & 24 mo!)</mark>.',
    distractorAudit: {
      A: 'Autism/Deafness Alert: Lack of name response/pointing/eye contact at 24m demands STAT audiology + M-CHAT/early intervention!',
      B: 'Correct Progression: Clean age-matched word counts.',
      C: 'Unrealistic Timing.',
      D: 'Delayed Critical Window: Early intervention speech/ABA works best < 3 yrs.'
    },
    masteryRule: 'Speech Rule of Age = 1 Yr: 1–3 Words; 2 Yrs: 2-Word Sentences ("Want Cookie") + M-CHAT Autism Screen (18 & 24m); 3 Yrs: 3-Word Sentences; No Name Response = Hearing Check!'
  },
  {
    id: 'pd-gr-16',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before a school-age child takes the <mark>2nd dose of Human Papillomavirus (HPV) and Meningococcal (MCV4) & Tdap</mark> series at age 11–12 years, what vaccine safety timing prevents syncope falls in preteen clinics?',
    cues: 'Preteen 11–12 Yr Immunization Safety | <mark>Post-Shot Fainting Watch (15 Min Sitting!)</mark>',
    options: [
      { key: 'A', text: 'Stand teens straight up immediately against hard tile floor right after HPV injection.' },
      { key: 'B', text: '<mark>Keep adolescent SEATED or lying down during vaccine injection AND observe calmly seated in clinic for ≥ 15 minutes afterward</mark> (prevents sudden <mark>post-HPV vasovagal syncope concussion</mark>!) while reminding HPV starts BEFORE sexual debut for peak cancer protection.' },
      { key: 'C', text: 'Tell parents HPV protects ONLY young girls against cervical cancer.' },
      { key: 'D', text: 'Skip Meningococcal booster completely before college dorm entry.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Adolescent HPV/Tdap/MCV4 injections trigger notable transient <mark>vasovagal syncope (fainting)</mark> within 15 minutes; keep them seated 15 min post-injection! Recommend <mark>HPV to BOTH boys and girls at 11–12 yrs</mark> (prevents cervical, anal, penile, and throat cancers cleanly!) and <mark>MCV4 booster at 16–18 yrs</mark> pre-college dorms.',
    distractorAudit: {
      A: 'Skull Fracture Hazard: Standing right post-HPV causes sudden vasovagal head drops.',
      B: 'Correct Bundle: 15-min seated watch + both sexes 11–12y cancer prevention.',
      C: 'Sex Bias Myth: HPV protects BOTH males & females against multiple lethal cancers.',
      D: 'Meningitis Dorm Hazard: Close college dorm/military quarters spike meningococcal risk—booster at 16–18 yrs!'
    },
    masteryRule: 'Age 11–12 Shots = Tdap + Meningococcal (Booster @ 16–18!) + HPV (Both Boys & Girls!) → Sit 15 Min Post-Shot (Vasovagal Fainting Watch!).'
  },
  {
    id: 'pd-gr-17',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching parents dental and safety care for a <mark>toddler cutting baby primary teeth (12–24 months)</mark>, which oral health habit prevents painful rampant <mark>"Baby Bottle Tooth Decay" (Early Childhood Caries)</mark>?',
    cues: 'Infant/Toddler Dental Caries | <mark>No Bedtime Milk/Juice Bottles + Brush Twice Daily</mark>',
    options: [
      { key: 'A', text: 'Tuck toddler smoothly into crib every night sucking a warm bottle of sweetened apple juice or milk.' },
      { key: 'B', text: '<mark>NEVER put baby to bed with milk, formula, or juice bottles (plain water only if needed), transition cleanly to open/sippy cups by 12–15 months, wipe gums/brush first tooth twice daily with tiny rice-grain smear fluoride toothpaste, and establish 1st dentist visit by Age 1</mark>!' },
      { key: 'C', text: 'Wait until all adult teeth emerge at age 7 before first dental brushing.' },
      { key: 'D', text: 'Give children unrestricted fruit juice bottles all afternoon.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pooling nighttime lactose/fructose bathes upper front baby teeth overnight feeding cariogenic <em>Streptococcus mutans</em> (<mark>severe anterior maxillary tooth rot</mark>); plain water only at sleep, cup weaning at 12–15m, rice-grain smear < 3 yrs (<mark>pea-sized ≥ 3 yrs</mark>), and dental visit at 12m save teeth!',
    distractorAudit: {
      A: 'Classic Dental Destruction: Causes severe early childhood bottle caries.',
      B: 'Correct AAP/AAPD Guidance: Cup weaning + water only at bed + rice-smear fluoride + 1st tooth/1st birthday dentist.',
      C: 'Neglect Error: Primary baby teeth preserve permanent jaw spacing and nutrition.',
      D: 'Juice Limit Violation: AAP limits/bans juice < 1 yr and caps max 4 oz/day in toddlers 1–3 yrs!'
    },
    masteryRule: 'Prevent Bottle Tooth Decay = Zero Bedtime Milk/Juice Bottles (Water Only!), Wean Bottle ~12–15 Mo, Rice-Grain Fluoride (<3y) / Pea (≥3y), Dentist @ Age 1!'
  },
  {
    id: 'pd-gr-18',
    domains: ['peds-growth'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>infant/toddler hydration and pain relief outcome</mark> evaluates accurate bedside recovery after outpatient treatment using the <mark>Wong-Baker FACES Scale (child age 5)</mark>?',
    cues: 'Preschool Pain Evaluation | <mark>FACES Self-Report Score + Play Engagement</mark>',
    options: [
      { key: 'A', text: 'Five-year-old rates pain dropping from 8/10 sad face down to 2/10 slight smile, drinks 120 mL fluids happily, and plays with coloring crayons calmly.' },
      { key: 'B', text: 'Child remains rigidly silent motionless in fetal position staring blankly to "score 0/10" avoiding another needle poke.' },
      { key: 'C', text: 'Nurse guesses 1/10 pain without showing FACES chart because child stopped crying loudly.' },
      { key: 'D', text: 'Child sleeps heavily with shallow RR 8/min.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Children age ≥ 3 reliably self-report pain using <mark>Wong-Baker FACES</mark>; remember exhausted silent sleeping or motionless freezing (<mark>behavioral coping myth!</mark>) does NOT mean zero pain—correlate self-report with relaxed play/fluid intake!',
    distractorAudit: {
      A: 'Correct Evaluation: Behavioral play + lowered self-report + drinking = real comfort.',
      B: 'Silent Freeze Trap: Scared kids lie still hiding pain to avoid more shots!',
      C: 'Bias Error: Quiet kids still hurt severely; let child pick FACE directly.',
      D: 'Opioid Overdose Emergency: RR 8/min demands rescue.'
    },
    masteryRule: 'Pediatric Pain Scales: Infant/Preverbal (<3y) = FLACC / NIPS; Preschool/School (3–8y) = Wong-Baker FACES / Oucher; Older (≥8y) = Numeric 0–10; Silence ≠ Zero Pain!'
  },
  {
    id: 'pd-gr-19',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>choking and drowning injury-prevention rules</mark> protect toddlers (1–3 years) and preschoolers (3–6 years) at home? (Select all that apply.)',
    cues: 'Leading Toddler Injury Prevention | <mark>Choking Foods • Water Drowning • Lead/Burns</mark>',
    options: [
      { key: 'A', text: 'Strictly avoid choking hazards under age 4–5 years: <mark>whole grapes/cherry tomatoes (quarter lengthwise!), hot dogs (cut strips never coin discs!), popcorn, raw carrots, whole nuts, hard candy, and spoonfuls of sticky peanut butter</mark>.' },
      { key: 'B', text: 'Require constant <mark>within-arm’s-reach ("touch supervision")</mark> around bathtubs, buckets, toilets (latch toilet lids!), and 4-sided self-latching pool fences (drowning kills silently in seconds!).' },
      { key: 'C', text: 'Set home water heater thermostat strictly <mark>≤ 120°F (48.9°C)</mark>, turn pot handles inward on back stove burners, and install window guards/stair gates top & bottom.' },
      { key: 'D', text: 'Verify pre-1978 home paint isn’t peeling/flaking (<mark>childhood Lead Poisoning screening @ 1 & 2 yrs</mark>!).' },
      { key: 'E', text: 'Leave toddler safely with an older 6-year sibling watching the full bathtub alone for 3 minutes.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Preventing accidental death (the #1 killer of children > age 1!) eliminates coin-shaped foods (<4 yrs), enforces constant adult touch-supervision near water/tubs/5-gallon buckets, caps water heaters ≤ 120°F, turns pot handles inward, and guards pre-1978 lead dust!',
    distractorAudit: {
      A: 'Correct Choking Bans: Always sit upright eating—never run with food!',
      B: 'Correct Drowning Shield: Toddlers drown silently in just 2 inches of water/buckets.',
      C: 'Correct Burn/Fall Shield: 120°F max prevents rapid toddler scalds.',
      D: 'Correct Lead Shield: Screen @ 12 & 24 mo; high calcium/iron/Vit C foods cut lead gut absorption!',
      E: 'Fatal Negligence: Six-year-olds cannot supervise toddler tub safety.'
    },
    masteryRule: 'Toddler Safety = NO Whole Grapes/Hot-Dog Coins/Popcorn/Nuts (<4–5y), Touch-Supervise Tubs/Buckets/4-Sided Pool Fence, Water Heater ≤ 120°F, Pot Handles Back, Pre-1978 Lead Watch!'
  },
  {
    id: 'pd-gr-20',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pediatric congenital orthopedic / developmental red flags</mark> observed during infant checkups warrant early orthopedic/neurologic specialist referral? (Select all that apply.)',
    cues: 'Developmental Hip Dysplasia (DDH) & Clubfoot | <mark>Ortolani/Barlow Click • Asymmetric Glute Folds</mark>',
    options: [
      { key: 'A', text: '<mark>Developmental Dysplasia of the Hip (DDH)</mark>: positive <mark>Ortolani ("clunk" relocating) / Barlow</mark> hip click, asymmetric gluteal/thigh skin folds, and shortened femur (<mark>Galeazzi/Allis sign</mark>) → treat < 6 mo using <mark>Pavlik harness worn 24/7 (only remove straps per MD skin rule, check skin under straps cleanly, shirt underneath!)</mark>.' },
      { key: 'B', text: '<mark>Talipes Equinovarus (Clubfoot)</mark> rigid foot turning sharply inward/downward → begin prompt serial <mark>Ponseti casting</mark> right in early infancy checking distal toe warmth/cap refill carefully!' },
      { key: 'C', text: '<mark>Adolescent Idiopathic Scoliosis</mark> positive <mark>Adams forward-bend screen</mark> showing uneven rib hump / shoulder height (> 25–40° curve gets TLSO brace 16–23h/day over cotton undershirt!).' },
      { key: 'D', text: 'Mild physiologic toddler bowlegs (genu varum) under age 18–24 months resolving spontaneously once walking strengthens.' },
      { key: 'E', text: '<mark>Persistent severe infant head lag > 4–6 months</mark> or persistent fisted hands beyond 4–6 months.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'DDH (Ortolani/Barlow/uneven thigh folds → Pavlik harness hips abducted "frog-leg"!), Clubfoot (serial Ponseti casts neurovascular checks!), Scoliosis (Adams bend uneven shoulders/rib hump → TLSO brace over thin tee!), and persistent head lag catch early treatable pediatric deformities cleanly.',
    distractorAudit: {
      A: 'Correct DDH Alert: Never adjust Pavlik harness straps yourself without ortho mark—check skin creases daily!',
      B: 'Correct Clubfoot Care: Serial casting early fixes alignment cleanly.',
      C: 'Correct Scoliosis Screen: School screening pre-growth spurt.',
      D: 'Normal Bowleg Stage: Toddlers naturally stand mild bowlegged up to ~2 yrs (then mild knock-kneed 2–5 yrs)!',
      E: 'Correct Neuro Alert.'
    },
    masteryRule: 'DDH = Asymmetric Thigh Folds / Hip Clunk / Short Leg → Pavlik Harness (Don’t Adjust Straps, Shirt Under!); Clubfoot = Serial Cast (Check Toes!); Scoliosis = Uneven Shoulders on Bend → Brace Over Tee!'
  },
  {
    id: 'pd-gr-21',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pediatric hospitalization atraumatic care strategies</mark> reduce psychological distress and needle fear across all pediatric ages? (Select all that apply.)',
    cues: 'Atraumatic Pediatric Care Principles | <mark>Topical Anesthetics • Treatment Room Separation • Family-Centered</mark>',
    options: [
      { key: 'A', text: 'Apply topical <mark>EMLA / LMX4 lidocaine cream 30–60 minutes prior</mark> (or sucrose pacifier + containment swaddling for infants < 6 mo!) before planned venipuncture/IV insertion.' },
      { key: 'B', text: 'Perform painful invasive procedures inside a separate <mark>Treatment Room</mark> rather than the child’s hospital bed ("Safe Sanctuary Bed").' },
      { key: 'C', text: 'Never ask parents to forcibly pin children down harshly; let parents hold comforting <mark>"hug holds"</mark> with child life distraction bubbles/tablets.' },
      { key: 'D', text: 'Treat the hospital crib cleanly as an all-purpose injection & spinal-tap pain table so procedures move fast.' },
      { key: 'E', text: 'Encourage family-centered care keeping rooming-in, favorite transitional lovey blanket, and consistent nurse care.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Atraumatic care separates safe sleeping beds from painful treatment rooms, pre-numbs skin with topical anesthetics (and oral sucrose pacifiers in newborns!), partners parents cleanly for comfort rather than punitive pinning, and respects comfort objects.',
    distractorAudit: {
      A: 'Correct Analgesia: Cuts procedural fear dramatically.',
      B: 'Correct Safe Bed Law: Keeps hospital room emotionally safe.',
      C: 'Correct Comfort Hold.',
      D: 'Traumatic Association Hazard: Doing painful pokes inside the crib destroys sleep trust!',
      E: 'Correct Family-Centered Care.'
    },
    masteryRule: 'Atraumatic Pediatric Care = Painful Pokes in Treatment Room (Bed Stays Safe!) + Pre-Numb (EMLA/Sucrose) + Comfort Hug Hold + Transitional Blanket!'
  },
  {
    id: 'pd-gr-22',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medication administration safeguards</mark> protect infants and toddlers during pediatric oral/otic/IV drug delivery? (Select all that apply.)',
    cues: 'Safe Pediatric Drug Technique | <mark>Inside Cheek Side • Pinna Down/Back < 3y • Pacifier Drip Trap</mark>',
    options: [
      { key: 'A', text: 'Squirt oral liquid medications gently in tiny slow amounts along the <mark>side inside of the infant’s cheek pocket</mark> while stroking gently under chin to encourage natural swallow (NEVER squirt straight down central throat!).' },
      { key: 'B', text: 'Pull external ear <mark>pinna DOWN and BACK</mark> when instilling eardrops in children <mark>younger than 3 years</mark> (and UP and BACK ≥ 3 yrs).' },
      { key: 'C', text: 'Avoid mixing unpleasant oral medications into a full 8-oz formula feeding bottle (if baby stops at 3 oz, half dose stays lost and baby learns to refuse milk!).' },
      { key: 'D', text: 'Ensure accurate <mark>weight in kilograms (kg)</mark> before calculating safe mg/kg/dose brackets.' },
      { key: 'E', text: 'Squeeze all 5 mL liquid medicine briskly toward back epiglottis while infant cries flat on back.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Prevent choking aspiration by dribbling slow cheek-side swallows upright, pull pinna down/back < 3y, never spoil a full milk bottle with bitter meds (mix with 1 tsp applesauce/special med-pacifier instead!), and base every dose strictly on exact kg weight!',
    distractorAudit: {
      A: 'Correct Technique: Side-of-cheek slow swallows prevent gagging.',
      B: 'Correct Pinna Anatomy.',
      C: 'Correct Nutrition Safeguard: Don’t ruin full bottle intake or risk half-dosing.',
      D: 'Correct Precision Mandate.',
      E: 'Choking Aspiration Hazard: Never squirt back of throat while flat/crying!'
    },
    masteryRule: 'Kids Oral Meds = Sit Semi-Upright + Cheek Pocket Slow (Never Throat Back or Full Formula Bottle!); Ear Drops < 3y = Pinna DOWN & Back!'
  },
  {
    id: 'pd-gr-23',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Reviewing <mark>pediatric childhood lead poisoning (blood lead level ≥ 3.5–5 mcg/dL; critical chelation ≥ 45 mcg/dL)</mark>, which clinical risks, sources, and nutritional defenses MUST parents know? (Select all that apply.)',
    cues: 'Childhood Lead Toxicity | <mark>Pre-1978 Paint • Neurocognitive Injury • Iron/Ca/Vit C Shield</mark>',
    options: [
      { key: 'A', text: 'Top exposures include <mark>peeling lead paint/window dust in homes built before 1978</mark>, old plumbing water pipes, contaminated soil, and imported glazed pottery/toys.' },
      { key: 'B', text: 'Lead irreversibly harms developing brains causing <mark>cognitive deficits, learning disability, hyperactivity, anemia, and seizures/coma at high levels</mark>.' },
      { key: 'C', text: 'Serve a diet rich in <mark>Iron, Calcium, and Vitamin C</mark> (low dietary iron/calcium causes gut cells to absorb FAR more toxic lead!).' },
      { key: 'D', text: 'Wash toddler hands and toys frequently, wet-mop window sills (never dry-sweep lead dust!), and run cold tap water briefly before cooking.' },
      { key: 'E', text: 'Advise boiling cold lead-pipe tap water rapidly for 5 minutes to destroy lead metal atoms completely.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Lead competes directly against Iron and Calcium channels in the gut (keep well-fed on Iron/Calcium/Vit C!). Wet-wipe dust rather than dry-vacuuming/sweeping; run cold tap flushing pipes; note <mark>boiling water ACTUALLY CONCENTRATES lead higher</mark> as water steam boils away!',
    distractorAudit: {
      A: 'Correct Environmental Sources.',
      B: 'Correct Neuro/Heme Harm.',
      C: 'Correct Nutrition Block: Iron & Calcium competitively block GI lead absorption.',
      D: 'Correct Hygiene/Flushing.',
      E: 'Physics Hazard: Boiling evaporates pure water and CONCENTRATES toxic lead levels even higher!'
    },
    masteryRule: 'Lead Poisoning (Pre-1978 Homes!) = Wet-Mop Dust (Never Dry Sweep!), Cold Tap Flush (Never Boil → Concentrates Lead!), Feed Iron + Calcium + Vit C; Chelate Succimer/EDTA if Level ≥ 45!'
  },
  {
    id: 'pd-gr-24',
    domains: ['peds-growth'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>clinical findings</mark> confirm appropriate growth, development, and wellness safety across well-child visits from infancy through adolescence? (Select all that apply.)',
    cues: 'Pediatric Wellness Evaluation | <mark>Verify Accurate Age Milestones</mark>',
    options: [
      { key: 'A', text: 'Six-month infant rolls smoothly both ways, babbles consonants, tracks smiling faces cleanly, and doubles birth weight.' },
      { key: 'B', text: 'Fourteen-month toddler walks steadily independently, stacks 2 blocks, drinks from cup, and sits rear-facing inside back seat.' },
      { key: 'C', text: 'Nine-year-old organizes school sports cards fairly with friends (Industry) and reads food labels for mild peanut avoidance.' },
      { key: 'D', text: 'Four-year-old rides tricycle smoothly, draws a 3–4 part stick person, and speaks clearly understood by strangers.' },
      { key: 'E', text: 'Eighteen-month toddler fails to speak ANY single meaningful words, avoids eye contact totally, and shows persistent left head tilt.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Normal progressive gross/fine motor, language, psychosocial Industry/Autonomy, and car-seat safety confirm healthy childhood trajectories.',
    distractorAudit: {
      A: 'Correct 6m Milestone.',
      B: 'Correct 14m Milestone.',
      C: 'Correct 9y Milestone.',
      D: 'Correct 4y Milestone.',
      E: 'Red Flag Delay: Zero words + absent eye contact at 18m requires STAT audiology & M-CHAT autism referral!'
    },
    masteryRule: 'Key Screening Referrals = Head Lag > 4–6m, No Roll > 6m, No Sit > 9m, No Babble/Pointing > 12m, Zero Single Words > 16m, No 2-Word Phrases or Eye Contact > 18–24m!'
  },

  // ==================== DOMAIN 35: peds-resp-cardiac (19 Single + 6 SATA = 25 new; +5 existing = 30 total) ====================
  {
    id: 'pd-rc-01',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 4-year-old child rushes into the ED sitting upright leaning forward on open hands (<mark>tripod posture</mark>), mouth open <mark>drooling thick saliva, muffled "hot-potato" voice, absent cough, high fever 39.8°C, and acute inspiratory stridor</mark>. What nursing/medical bedside intervention MUST NEVER be attempted?',
    cues: 'Acute Epiglottitis Airway Law | <mark>Drooling + Dysphagia + Dysphonia + Tripod + NO Cough</mark>',
    options: [
      { key: 'A', text: 'Keep child calm sitting upright in mother’s lap with humidified blow-by O2 and crash intubation tray standing ready.' },
      { key: 'B', text: '<mark>Inspect the posterior throat with a wooden tongue depressor, swab a throat culture, lay child flat supine, OR insert painful routine IV pokes upsetting child before secured anesthesia airway!</mark>' },
      { key: 'C', text: 'Prepare immediate controlled airway team (ENT/anesthesia) and IV antibiotics once airway is intubated/secured.' },
      { key: 'D', text: 'Monitor for sudden airway obstruction cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>4 Ds of Epiglottitis (<em>H. influenzae</em> B swelling cherry-red epiglottis)</mark>: <mark>Drooling, Dysphagia, Dysphonia, Distress</mark> (with high fever, tripod stance, and ZERO barky cough!). Touching the throat with a <mark>tongue blade/swab or distressing/laying child flat</mark> triggers fatal instant <mark>laryngospasm asphyxiation</mark>!',
    distractorAudit: {
      A: 'Correct Lifesaving Calm Care: Mom’s lap upright + gentle O2 + emergency airway team.',
      B: 'Correct Absolute Ban: "Hands OFF the Mouth/Throat!" No tongue depressor, no throat culture, no forcing supine!',
      C: 'Correct Action: Secure airway under controlled anesthesia first, then IV abx (Ceftriaxone).',
      D: 'Correct Vigilance.'
    },
    masteryRule: 'Epiglottitis ("4 Ds": Drooling, Dysphagia, Dysphonia, Distress + Tripod + High Fever, NO Bark!) = HANDS OFF MOUTH! (NO Tongue Blade, NO Throat Culture, Don’t Lay Flat!) + Keep Calm in Mom’s Lap + Stat Intubation Tray!'
  },
  {
    id: 'pd-rc-02',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Contrasting <mark>Laryngotracheobronchitis (Viral Croup)</mark> vs. Epiglottitis: a 2-year-old wakes at 0200 AM with a <mark>hoarse barking "seal-like" cough, low-grade fever 38.0°C, and inspiratory stridor when crying</mark> without drooling. What immediate treatments clear croup airway edema quickly?',
    cues: 'Viral Croup ("Seal Bark") | <mark>Cool Mist • Oral Dexamethasone • Nebulized Racemic Epinephrine</mark>',
    options: [
      { key: 'A', text: 'Oral antibiotics alone and hot sauna steam only.' },
      { key: 'B', text: '<mark>Cool humidified mist air, single-dose oral/IM Dexamethasone steroid</mark>, and <mark>nebulized Racemic Epinephrine</mark> (if stridor at rest — monitor in ED ≥ 2–4h after epi for <mark>rebound airway edema!</mark>).' },
      { key: 'C', text: 'Immediate blind tongue-blade throat scraping.' },
      { key: 'D', text: 'Heavy cough-suppressant codeine syrup.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Viral Croup (<mark>Parainfluenza virus, gradual onset, barky seal cough, low fever, NO drooling, "Steeple sign" on X-ray</mark>) improves dramatically via <mark>cool humidified air/night air</mark> + <mark>Dexamethasone</mark> (anti-inflammatory!) + <mark>nebulized Racemic Epinephrine</mark> for stridor AT REST (watch ≥ 2–4h post-racemic epi for rebound swelling before discharge!).',
    distractorAudit: {
      A: 'Viral Not Bacterial: Antibiotics fail viral croup.',
      B: 'Correct Bundle: Cool mist + Dexamethasone + Racemic Epi (watch rebound 2–4h post-epi!).',
      C: 'Unneeded Panic: Epiglottitis warning still keeps calm, yet croup barky cough treats medically smoothly.',
      D: 'Pediatric Hazard: Sedatives/codeine suppress breathing.'
    },
    masteryRule: 'Croup = Seal-Bark Cough + Low Fever (No Drool, "Steeple Sign") → Cool Mist + Dexamethasone + Racemic Epi (If Stridor @ Rest; Observe 2–4h for Rebound!).'
  },
  {
    id: 'pd-rc-03',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 9-month-old infant with <mark>Tetralogy of Fallot (TOF)</mark> suddenly turns deeply dusky cyanotic blue (<mark>SpO2 58%</mark>), hyperventilates rapidly, and loses consciousness during intense crying (<mark>Hypercyanotic "Tet Spell"</mark>). What is the nurse’s IMMEDIATE #1 priority position/action?',
    cues: 'Tetralogy of Fallot ("Tet Spell") | <mark>Sudden Blue Hypoxia in Infant</mark>',
    options: [
      { key: 'A', text: 'Stretch infant flat extended straight along examination bed.' },
      { key: 'B', text: '<mark>Place infant IMMEDIATELY in KNEE-CHEST position (flex knees tightly against chest) — increases systemic vascular resistance forcing more blood UP into the lungs! — while applying 100% O2, calming infant, and giving IV/IM Morphine + isotonic fluid bolus</mark>.' },
      { key: 'C', text: 'Give oral furosemide 20 mg immediately.' },
      { key: 'D', text: 'Hold infant upright dangling feet vertically downward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember TOF’s 4 defects (<mark>PROVe: Pulmonary stenosis, RV hypertrophy, Overriding aorta, VSD</mark>): during crying/stress, infundibular pulmonary spasm forces deoxygenated right-ventricle blood straight out the aorta! Folding knees into <mark>Knee-Chest position</mark> kinks femoral arteries raising systemic resistance so blood detours BACK into the lungs cleanly!',
    distractorAudit: {
      A: 'Worsens Shunt: Extended posture drops systemic resistance feeding blue right-to-left blood straight out aorta.',
      B: 'Correct Priority #1 Rescue: Knee-chest + 100% O2 + Morphine (relaxes pulmonary infundibular spasm!) + IV fluids.',
      C: 'Shock Hazard: Fluid depletion shrinks right ventricular outflow worse.',
      D: 'Dangling Fails: Gravity lowers SVR worsening right-to-left hypoxia.'
    },
    masteryRule: 'Tetralogy of Fallot ("PROVe": Pulm Stenosis, RVH, Overriding Aorta, VSD; Boot-Shaped Heart) → Acute Blue "Tet Spell" = KNEE-CHEST Position First + 100% O2 + Morphine + Fluid Bolus!'
  },
  {
    id: 'pd-rc-04',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examining a hospitalized toddler with <mark>Kawasaki Disease (mucocutaneous lymph node vasculitis)</mark> presenting with <mark>5+ days high fever > 39°C, bright strawberry tongue, cracked cherry lips, peeling hands/feet, swollen cervical node, and bilateral non-purulent red eyes</mark>, which <mark>unique pediatric Aspirin rule + IVIG sequence</mark> prevents fatal <mark>coronary artery aneurysms</mark>?',
    cues: 'Kawasaki Disease Paradox | <mark>Only Pediatric Condition Prescribing High-Dose Aspirin!</mark>',
    options: [
      { key: 'A', text: 'Hold all Aspirin strictly forever in Kawasaki disease.' },
      { key: 'B', text: '<mark>Infuse High-Dose IV Immunoglobulin (IVIG) within first 10 days PLUS prescribed High-Dose-then-Low-Dose Aspirin</mark> (the classic exception where Aspirin antiplatelet/anti-inflammatory prevents lethal <mark>coronary artery aneurysms</mark> — monitor cardiac echoes & delay live MMR/Varicella shots for <mark>11 months post-IVIG</mark>!).' },
      { key: 'C', text: 'Treat solely with oral amoxicillin drops for strawberry scarlet tongue.' },
      { key: 'D', text: 'Give live MMR & Varicella vaccines right on discharge day after IVIG.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know TWO huge nursing traps on Kawasaki Disease: 1) Normally aspirin is banned in kids (Reye syndrome!), YET <mark>Kawasaki explicitly REQUIRES IVIG + Aspirin</mark> to stop coronary aneurysms/MI! (Warn parents: stop ASA and call MD ONLY if child gets chickenpox/flu!). 2) Huge IVIG antibodies neutralize live vaccines—wait <mark>11 months after IVIG before giving MMR or Varicella</mark>!',
    distractorAudit: {
      A: 'Coronary Aneurysm Trap: Aspirin prevents thrombosis inside dilated inflamed coronary arteries!',
      B: 'Correct Treatment & Vaccine Exception: IVIG + Aspirin + Echocardiograms + Delay Live MMR/Varicella 11 Months Post-IVIG!',
      C: 'Wrong Disease: Strep scarlet fever takes penicillin; Kawasaki vasculitis requires IVIG + ASA.',
      D: 'Live Vaccine Inactivation: IVIG passively blocks live MMR/Varicella viral replication for 11 months!'
    },
    masteryRule: 'Kawasaki Disease (5+ Day High Fever + Strawberry Tongue + Red Cracked Lips + Peeling Hands + Red Eyes) = IVIG + ASPIRIN (Prevent Coronary Aneurysm!) + Delay Live MMR/Varicella 11 Months Post-IVIG!'
  },
  {
    id: 'pd-rc-05',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When caring for an infant with <mark>RSV Bronchiolitis</mark> (<mark>thick nasal/bronchial secretions, tachypnea RR 68, wheezing, crackles, feeding fatigue</mark>), what priority interventions clear the <mark>obligate nose-breather’s</mark> airway BEFORE feeding?',
    cues: 'RSV Infant Bronchiolitis | <mark>Suction Bulb/Saline Pre-Feeds • Contact/Droplet • Monitor Apnea</mark>',
    options: [
      { key: 'A', text: 'Start immediate routine oral antibiotics and chronic steroid inhalers for every RSV baby.' },
      { key: 'B', text: '<mark>Place on Contact (+ Droplet per policy) isolation, perform gentle nasal saline drops + bulb/nasopharyngeal suctioning immediately BEFORE every feeding and sleep</mark>, keep humidified O2 if SpO2 < 90%, hydrate IV/small feeds (hold PO if RR > 60–70 aspiration!), and watch young infants for apnea.' },
      { key: 'C', text: 'Force thick large 8-oz bottles rapidly while baby breathes RR 72/min.' },
      { key: 'D', text: 'Cohort RSV infant directly next to an immune-suppressed post-transplant toddler.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Young infants under 4–6 months are <mark>obligate nose breathers</mark>; clogged RSV mucus stops both breathing and sucking simultaneously! Gentle nasal saline + bulb suction <mark>BEFORE meals</mark> clears airway cleanly, while <mark>RR > 60–70</mark> forbids oral nipples due to aspiration (use IV fluids instead!). Note: preemies (<29w / CHD/CLD) get <mark>Palivizumab / Nirsevimab</mark> prevention!',
    distractorAudit: {
      A: 'Viral Failure: RSV is viral—antibiotics and routine steroids show no benefit.',
      B: 'Correct Bundle: Contact isolation + pre-feed nasal suction + O2/hydration + hold PO if RR > 60–70.',
      C: 'Aspiration Pneumonia: Feeding fast at RR 72 causes immediate choking.',
      D: 'Fatal Spread: Never put RSV near transplant/chemo kids!'
    },
    masteryRule: 'RSV Bronchiolitis = Obligate Nose Breathers → Nasal Saline + Suction BEFORE Feeds + Contact Precautions + Watch Apnea + Hold Oral Bottles/Give IV Fluids If RR > 60–70!'
  },
  {
    id: 'pd-rc-06',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing congenital heart defects (<mark>Left-to-Right "Increased Pulmonary Blood Flow" vs. Obstructive</mark>): assessing a 4-month-old infant with <mark>severe Coarctation of the Aorta (CoA)</mark>, what classic vital-sign asymmetry confirms the diagnosis instantly?',
    cues: 'Coarctation of the Aorta | <mark>Bounding High BP Arms vs Weak Absent Femoral/Leg BP</mark>',
    options: [
      { key: 'A', text: 'High bounding BP in legs and absent radial pulses in arms.' },
      { key: 'B', text: '<mark>Elevated hypertension + bounding full radial/brachial pulses in UPPER extremities, contrasted sharply with weak/absent femoral pulses, cool mottled feet, and ≥ 20 mmHg LOWER blood pressure in LOWER extremities</mark>!' },
      { key: 'C', text: 'Severe cyanotic clubbing equally across all four extremities from day 1.' },
      { key: 'D', text: 'Normal equal 4-extremity BPs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Narrowing of the aortic arch just past the subclavian artery traps massive high pressure in the head/arms (<mark>high arm BP, nosebleeds, dizziness</mark>) while starving blood downward (<mark>weak/absent femoral pulses, cool pale legs, leg cramps</mark>) — ALWAYS check <mark>4-extremity BPs and bilateral femoral pulses</mark> in pediatric exams!',
    distractorAudit: {
      A: 'Reversed Anatomy: Upper body gets hyper-perfused; lower body gets starved.',
      B: 'Correct Hallmark Sign: High BP Arms + Low/Absent Femoral Pulses & BP Legs.',
      C: 'Wrong Class: Acyanotic obstruction (except critical ductal-dependent newborns crashing as PDA closes!).',
      D: 'Rules Out Severe CoA.'
    },
    masteryRule: 'Coarctation of the Aorta (Check All 4 Limbs!) = HIGH BP / Bounding Pulses Upper Arms + LOW BP / Weak/Absent Femoral Pulses Legs!'
  },
  {
    id: 'pd-rc-07',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Administering scheduled oral <mark>Digoxin elixir 25 mcg (0.025 mg)</mark> to a <mark>6-month-old infant with congestive heart failure from a large Ventricular Septal Defect (VSD)</mark>, what exact <mark>apical pulse cutoff</mark> mandates HOLDING the dose and alerting pediatric cardiology?',
    cues: 'Infant Digoxin Toxicity & Hold Cutoff | <mark>Hold Infant Apical < 90–110 bpm</mark>',
    options: [
      { key: 'A', text: 'Hold infant digoxin only when apical HR falls below 45 bpm.' },
      { key: 'B', text: '<mark>Auscultate apical heart rate for 1 FULL MINUTE — hold infant digoxin if apical HR < 90–110 bpm</mark> (older child < 70; adult < 60), give <mark>1h before or 2h after meals</mark>, NEVER re-dose if baby vomits afterward, and watch early toxicity cue of <mark>vomiting/poor feeding & bradycardia</mark>!' },
      { key: 'C', text: 'Mix infant digoxin cleanly inside full 6-oz milk bottle.' },
      { key: 'D', text: 'Give a double extra dose immediately if infant spits up 10 minutes later.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember exact pediatric apical digoxin safety holds cleanly: <mark>Infant (<2y) < 90–110 bpm; Child < 70 bpm; Teen/Adult < 60 bpm</mark>. Early digoxin toxicity in babies shows <mark>nausea/vomiting, feeding refusal, and sudden bradycardia</mark>—and NEVER re-dose vomiting!',
    distractorAudit: {
      A: 'Fatal Bradycardia Cutoff: HR 45 is severe arrest threshold in infants!',
      B: 'Correct Safety Rules: Full 60s apical HR (<90–110 hold infant), calibrated dropper, no mix in bottle, NEVER re-dose vomiting.',
      C: 'Lost Dose Hazard: Half-finished bottle drops heart failure control.',
      D: 'Overdose Hazard: Repeating vomited doses causes lethal digoxin toxicity—call MD if > 1 missed dose!'
    },
    masteryRule: 'Pediatric Digoxin Holds = Infant < 90–110 bpm; Child < 70 bpm; Adult < 60 bpm! Never Mix in Bottle, Never Repeat Vomited Dose (Vomiting = Toxicity Warning!).'
  },
  {
    id: 'pd-rc-08',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which feeding modifications prevent rapid exhaustion and aspiration while maintaining nutrition for a <mark>3-month-old infant with congestive heart failure (VSD / AV canal defect)</mark> who sweats and tires quickly mid-bottle?',
    cues: 'Infant Heart Failure Feeding Strategy | <mark>High-Calorie • Soft Nipple • Max 20–30 Min Feed • Rest</mark>',
    options: [
      { key: 'A', text: 'Allow infant to cry hard for 20 minutes first so hunger boosts intake, then feed 45+ minutes slowly.' },
      { key: 'B', text: '<mark>Feed small frequent upright semi-Fowler feeds BEFORE overt crying exhaustion, use high-calorie concentrated formula (24–30 kcal/oz), fit wide/soft cross-cut nipple (easy low-suck effort), burp frequently, and stop active bottle work at 20–30 minutes</mark> (finishing via NG/gavage if tiring!).' },
      { key: 'C', text: 'Give high-sodium electrolyte sports drinks alongside routine 20 kcal formula.' },
      { key: 'D', text: 'Restrict daily calorie density strictly to prevent cardiac workload.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'CHF babies burn huge calories just breathing and sucking! Feeding <mark>every 3 hours with high-calorie formula, soft preemie/cross-cut nipples, semi-upright posture, early calming (before crying!), and stopping bottle effort at 20–30 min</mark> prevents hypoxic exhaustion while fueling vital weight growth!',
    distractorAudit: {
      A: 'Hypoxic Crash: Crying and prolonged >30m sucking burns more calories than food supplies!',
      B: 'Correct Cardiac Feeding Plan.',
      C: 'Fluid/Sodium Overload: Extra sodium worsens HF pulmonary edema.',
      D: 'Growth Failure Trap: Cardiac babies need MORE concentrated calories (~120–150 kcal/kg/day) in LESS fluid volume!'
    },
    masteryRule: 'Infant HF Feeding = High-Calorie Dense Formula + Soft Cross-Cut Nipple + Feed Early (No Crying!) + Stop ≤ 20–30 Min + Upright Semi-Fowler (Earliest CHF Cues = Sweating Forehead With Feeds, Periorbital Edema, Weight Spike!).'
  },
  {
    id: 'pd-rc-09',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two weeks after an untreated Group A beta-hemolytic streptococcal throat infection, an 8-year-old develops <mark>migratory hot swollen large joints (knees/elbows), a non-itchy faint pink ring rash (<mark>erythema marginatum</mark>), subcutaneous painless nodules, involuntary jerky grimacing movements (<mark>Sydenham chorea</mark>), and a new mitral heart murmur</mark>. What condition requires penicillin prophylaxis?',
    cues: 'Acute Rheumatic Fever (Jones Criteria) | <mark>Post-Strep Autoimmune Valvulitis</mark>',
    options: [
      { key: 'A', text: 'Kawasaki disease.' },
      { key: 'B', text: '<mark>Acute Rheumatic Fever (Jones Criteria post-GABHS pharyngitis)</mark> — confirm ASO titer, treat actively with Penicillin + Aspirin/Steroids for joint/carditis inflammation, support rest/safety for Sydenham chorea, and require <mark>long-term Penicillin prophylaxis against permanent mitral valve stenosis</mark>!' },
      { key: 'C', text: 'Acute Lyme tick disease.' },
      { key: 'D', text: 'Henoch-Schönlein purpura.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prevent Rheumatic Heart Disease simply by completing <mark>10 full days of Amoxicillin/Penicillin for Strep Throat</mark>! Classic Major Jones signs (<mark>"JONES": Joints migratory, O = Carditis murmur, Nodules subQ, Erythema marginatum, Sydenham chorea</mark>) demand anti-inflammatories + prolonged Penicillin secondary prophylaxis preventing permanent valve scarring!',
    distractorAudit: {
      A: 'Differential Clue: Kawasaki hits toddlers < 5y with peeling hands/strawberry tongue/cracked lips without migratory arthritis or Sydenham chorea.',
      B: 'Correct Match & Prevention: JONES criteria post-strep → Treat + Long-term Penicillin.',
      C: 'Single Bullseye Rash: Lyme causes erythema migrans tick bullseye rather than erythema marginatum rings/chorea.',
      D: 'Buttock Purpura: HSP causes palpable leg/buttock purpura + joint/gut bleed.'
    },
    masteryRule: 'Rheumatic Fever (Post-Strep Throat → High ASO Titer!) = "JONES" (Joints Migratory, Carditis/Murmur, SubQ Nodules, Erythema Marginatum, Sydenham Chorea) → Full Penicillin Prophylaxis + Bedrest!'
  },
  {
    id: 'pd-rc-10',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following an uncomplicated outpatient <mark>tonsillectomy and adenoidectomy (T&A)</mark> in a 6-year-old child, the recovery nurse sees the child <mark>swallowing repeatedly every few seconds while resting drowsily, clearing throat often, and SpO2 dipping slightly</mark>. What is the PRIORITY immediate nursing check?',
    cues: 'Post-Tonsillectomy Hemorrhage #1 Early Cue | <mark>Frequent Swallowing / Throat Clearing</mark>',
    options: [
      { key: 'A', text: 'Offer cherry-red gelatin and strawberry milkshake through a bright plastic straw cleanly.' },
      { key: 'B', text: '<mark>Inspect the posterior throat gently with a penlight (do NOT touch/gag throat!) and monitor vitals/vomiting immediately for occult bright red POST-TONSILLECTOMY HEMORRHAGE</mark> — keep child side-lying/semi-prone initially and call ENT surgeon STAT if active bleeding present!' },
      { key: 'C', text: 'Encourage forceful hard coughing to clear throat tickle immediately.' },
      { key: 'D', text: 'Give children’s chewable Ibuprofen or Aspirin immediately for throat soreness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know EVERY classic post-tonsillectomy rule: <mark>Frequent swallowing = #1 earliest silent bleeding cue</mark> (monitor day 0 AND again around <mark>Days 5–10 when throat scabs slough off!</mark>). BANS = <mark>NO red/brown foods/drinks (masks blood!), NO straws/forks (breaks clot!), NO coughing/clearing throat, NO NSAIDs/Aspirin (bleeding risk—use Acetaminophen!)</mark>; give cool clear/pale liquids & soft popsicles!',
    distractorAudit: {
      A: 'Double Trap: Red dye masks fresh hemorrhage in vomit; straws exert negative sucking dislodging tonsillar clots!',
      B: 'Correct #1 Rescue: Penlight throat check + call surgeon STAT if fresh trickle.',
      C: 'Clot Disruption: Violent coughing tears open ligated tonsil beds.',
      D: 'Hemorrhage Trap: Use Acetaminophen ONLY (avoid NSAIDs/ASA unless specifically cleared by ENT).'
    },
    masteryRule: 'Post-Tonsillectomy = Frequent Swallowing = Earliest Hemorrhage Sign! Side-Lying Recovery → Watch Bleeding Days 0 & 5–10 → NO Red Foods, NO Straws, NO Hard Chips, NO Aspirin/NSAIDs (Acetaminophen + Cool Pale Ice Pops!).'
  },
  {
    id: 'pd-rc-11',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A newborn delivers with a prenatally diagnosed <mark>Patent Ductus Arteriosus (PDA)</mark> vs. <mark>Transposition of the Great Arteries (TGA)</mark>. In a severely cyanotic <mark>TGA newborn</mark> whose survival depends entirely on keeping the ductus arteriosus patent until arterial switch surgery, which continuous infusion keeps the PDA open?',
    cues: 'Ductal-Dependent Congenital Heart Survival | <mark>Prostaglandin E1 (Alprostadil) vs Indomethacin</mark>',
    options: [
      { key: 'A', text: 'IV Indomethacin or Ibuprofen immediately.' },
      { key: 'B', text: '<mark>Continuous IV Prostaglandin E1 (Alprostadil) infusion</mark> to hold the <mark>ductus arteriosus wide OPEN</mark> (watch closely for drug-induced <mark>APNEA & hypotension</mark> — keep intubation/ventilator ready!), whereas <mark>Indomethacin/Ibuprofen CLOSES</mark> an unwanted preterm PDA!' },
      { key: 'C', text: 'Oral furosemide monotherapy.' },
      { key: 'D', text: 'High-flow 100% pure O2 to close the ductus fast.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember this clean opposite pharmacology rule: <mark>Need Ductus OPEN (TGA, Hypoplastic Left Heart, Critical Pulm Atresia) = Prostaglandin E1 (Alprostadil IV — watch APNEA/fever/hypotension!)</mark>; <mark>Need Preemie PDA CLOSED (machinery murmur, bounding pulses, wide pulse pressure) = Indomethacin / Ibuprofen IV</mark>!',
    distractorAudit: {
      A: 'Fatal Closure: Indomethacin snaps a ductal-dependent baby’s lifeline shut immediately!',
      B: 'Correct Rescue: Prostaglandin E1 keeps ductus patent while watching apnea tightly.',
      C: 'Fails Ductal Mixing.',
      D: 'O2 Closes Ductus Trap: High arterial PaO2 triggers natural ductal closure!'
    },
    masteryRule: 'Keep PDA OPEN (Cyanotic TGA/HLHS Emergency) = IV Prostaglandin E1 (Alprostadil — Watch Apnea!); CLOSE Unwanted Preemie PDA (Machinery Murmur + Wide Pulse Pressure) = Indomethacin / Ibuprofen!'
  },
  {
    id: 'pd-rc-12',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching parents of a 5-year-old child with <mark>Cystic Fibrosis (CF)</mark> (<mark>defective CFTR chloride channel causing thick sticky mucus plugging lungs, pancreas, and sweat glands — high "salty kiss" sweat chloride > 60 mEq/L</mark>), which home pulmonary therapy order maximizes mucus clearance before bedtime?',
    cues: 'Cystic Fibrosis Daily Airway Sequence | <mark>Bronchodilator → Mucolytic → CPT Vest → Inhaled Abx</mark>',
    options: [
      { key: 'A', text: 'CPT chest percussion FIRST → Albuterol LAST.' },
      { key: 'B', text: '<mark>1) Albuterol Bronchodilator (opens bronchioles) → 2) Dornase alfa / Hypertonic saline (thins thick DNA mucus) → 3) Chest Physiotherapy / High-Frequency Vest / Flutter PEP (clears mobilized sputum!) → 4) Inhaled Tobramycin Antibiotic LAST (coats clean open airways)</mark> + give <mark>Pancrelipase WITH every meal/snack</mark>!' },
      { key: 'C', text: 'Withhold pancreatic enzymes when eating ice cream snacks.' },
      { key: 'D', text: 'Limit salt strictly in hot summer sports completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clear airways BEFORE inhaled antibiotics coat them: <mark>Bronchodilator opens tubes → Mucolytic liquefies slime → CPT/Vest shakes it out → Inhaled Abx settles into clean lungs</mark>! Note CF kids lose massive sweat salt in heat (push fluids + salt!) and need <mark>Pancrelipase enzymes WITH every fat/protein snack & Vitamins A, D, E, K</mark>!',
    distractorAudit: {
      A: 'Blocked Sequence: Mucus clogs un-dilated bronchi.',
      B: 'Correct CF Sequence & Nutrition.',
      C: 'Steatorrhea Trap: Snacks with fat/protein STILL need pancrelipase capsules!',
      D: 'Hyponatremic Heatstroke Trap: CF kids lose huge sweat sodium—encourage liberal salt/electrolytes during fever/summer play!'
    },
    masteryRule: 'CF Sequence = Albuterol → Dornase/HTS Mucolytic → CPT/Vest (1h Pre or 2h Post Meals) → Inhaled Tobramycin; Sweat Test Cl > 60; Enzymes WITH Every Meal/Snack + Fat-Soluble ADEK + Extra Salt in Heat!'
  },
  {
    id: 'pd-rc-13',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized child presenting with <mark>congenital or acquired cardiopulmonary dysfunction</mark> requires <mark>IMMEDIATE bedside resuscitation priority</mark>?',
    cues: 'Pediatric Cardiopulmonary Triage | <mark>Compare Four Children</mark>',
    options: [
      { key: 'A', text: '6-year-old post-tonsillectomy eating pale green ice pop calmly with HR 96 and clear airway.' },
      { key: 'B', text: '<mark>3-year-old child sitting rigid tripod, mouth wide open drooling saliva silently with high fever 39.6°C and sudden stridor</mark>.' },
      { key: 'C', text: '8-year-old with CF finishing afternoon flutter-valve vest coughing loose clear sputum cleanly.' },
      { key: 'D', text: '2-year-old with chronic asymptomatic ASD soft heart murmur awaiting outpatient echo.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acute <mark>epiglottitis tripod drooling stridor</mark> threatens total upper airway occlusion within minutes—far outranking stable post-op recovery, normal CF airway clearance, or routine clinic murmurs.',
    distractorAudit: {
      A: 'Stable Recovery.',
      B: 'Correct #1 Emergency: Imminent complete airway blockage.',
      C: 'Effective Clearance.',
      D: 'Chronic Low Acuity.'
    },
    masteryRule: 'Pediatric Airway Triage = Epiglottitis Tripod Drool / Foreign Body Stridor / Tet Spell Hypoxia > Everything Else!'
  },
  {
    id: 'pd-rc-14',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A toddler playing unsupervised suddenly bursts into <mark>frantic silent coughing, hands clutching throat, unable to emit ANY cry or sound, turning dusky blue</mark> (<mark>complete severe foreign-body airway obstruction</mark>). What is the nurse’s IMMEDIATE rescue technique for a <mark>conscious choking 2-year-old vs. 6-month infant</mark>?',
    cues: 'Pediatric Choking BLS Rescue | <mark>1+ Yr Abdominal Thrusts vs < 1 Yr Back Slaps & Chest Thrusts</mark>',
    options: [
      { key: 'A', text: 'Perform immediate blind finger sweeps deep into back of throat while choking.' },
      { key: 'B', text: '<mark>For a CONSCIOUS choking 2-year-old (≥ 1 yr): perform rapid inward-upward ABDOMINAL THRUSTS (Heimlich) until expelled</mark> (whereas for <mark>< 1 yr Infant: alternate 5 firm BACK SLAPS between shoulder blades + 5 two-finger CHEST THRUSTS</mark> — NEVER abdominal thrusts in infants < 1 yr!).' },
      { key: 'C', text: 'Perform strong abdominal belly thrusts on a 5-month-old infant.' },
      { key: 'D', text: 'Leave child standing silently while giving gentle back rubs during strong cough.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know age splits + silent-vs-cough rules: if a child <mark>coughs forcefully aloud</mark>, encourage coughing WITHOUT thumping (avoid wedging object deeper!); once <mark>silent/unable to cry/cyanotic</mark>: <mark>≥ 1 yr = Abdominal Thrusts (Heimlich)</mark>; <mark>< 1 yr = 5 Back Slaps + 5 Chest Thrusts</mark> (abdominal thrusts rupture huge infant liver!). Zero blind finger sweeps ever!',
    distractorAudit: {
      A: 'Fatal Impaction Trap: Blind sweeps push toys/grapes straight past vocal cords!',
      B: 'Correct AHA Rescue.',
      C: 'Liver Rupture Hazard: Infants < 1 yr have unprotected soft livers below ribs—NEVER perform abdominal thrusts < 1 yr!',
      D: 'Wrong Action on Complete Block: Silent hypoxia needs immediate thrust expulsion; only forceful audible coughing stays hands-off.'
    },
    masteryRule: 'Choking Rescue (Silent/No Cry!): Age < 1 Yr = 5 Back Slaps + 5 Chest Thrusts (NEVER Abdominal Thrusts!); Age ≥ 1 Yr = Abdominal Thrusts; Unresponsive = CPR (Look in Mouth Before Each Breath — No Blind Sweep!).'
  },
  {
    id: 'pd-rc-15',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examining a 3-week-old baby with <mark>severe Congenital Left-to-Right Shunt (VSD / PDA / ASD)</mark>, why do parents notice <mark>acyanotic pink skin at rest</mark> early, yet rapid progression into <mark>tachypnea, wet lung crackles, diaphoretic forehead sweating while bottle-feeding, and slow weight gain</mark>?',
    cues: 'Acyanotic CHD Hemodynamics | <mark>Left-to-Right Floods Lungs → CHF Without Initial Cyanosis</mark>',
    options: [
      { key: 'A', text: 'High right-heart pressure forces blue venous blood straight out aorta immediately.' },
      { key: 'B', text: '<mark>Higher pressure on the left side shunts oxygenated red blood BACK into the right heart/pulmonary arteries, flooding the lungs excessively ("Increased Pulmonary Blood Flow")</mark> causing classic <mark>congestive heart failure (CHF)</mark> without cyanosis initially!' },
      { key: 'C', text: 'Left-to-right shunts starve lungs completely of blood.' },
      { key: 'D', text: 'Sweating solely during feeds always proves hyperthyroidism.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Left-to-right defects (VSD, ASD, PDA, AV canal) pump red oxygenated blood BACK into lungs (<mark>acyanotic yet drowning lungs in wet CHF!</mark>). Hallmark infant CHF cues = <mark>resting tachypnea, crackles, sweating profusely on scalp/forehead during feeds, fatigue/poor weight gain, and hepatomegaly</mark> (treat w/ Digoxin + Furosemide + High-Cal small feeds!).',
    distractorAudit: {
      A: 'Reversed Right-to-Left Trap: Cyanotic TOF/TGA shunt deoxygenated blue blood out systemically.',
      B: 'Correct Pathophysiology: Left → Right floods lungs → CHF cues!',
      C: 'Opposite Physiology: Pulm stenosis/TOF starve lungs.',
      D: 'CHF Sympathetic Distress Trap: Feeding fatigue sweating is classic infant CHF!'
    },
    masteryRule: 'Acyanotic CHD (VSD/ASD/PDA) = Left-to-Right Lung Flood → Infant CHF (Feeding Sweat/Fatigue, Periorbital Edema, Weight Gain/Poor Growth, Hepatomegaly); Cyanotic CHD (TOF/TGA) = Right-to-Left Blue Hypoxia!'
  },
  {
    id: 'pd-rc-16',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before scheduling a child with <mark>severe unrepaired Tetralogy of Fallot or Prosthetic Cardiac Valve</mark> for deep gum dental extraction, what preventive <mark>AHA prophylaxis</mark> prevents catastrophic valves/septum <mark>Infective Endocarditis</mark>?',
    cues: 'Pediatric Endocarditis Prophylaxis | <mark>Amoxicillin 1 Hr Prior to Invasive Dental/Oral Work</mark>',
    options: [
      { key: 'A', text: 'No antibiotics needed; simply prescribe ibuprofen afterward.' },
      { key: 'B', text: '<mark>Administer prescribed oral Amoxicillin (or Clindamycin/Azithromycin if penicillin-allergic) 30–60 minutes BEFORE invasive gingival/oral dental procedures</mark> alongside gentle daily brushing.' },
      { key: 'C', text: 'Avoid all brushing or dentist visits completely for 10 years.' },
      { key: 'D', text: 'Give live varicella injection right on morning of root canal.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unrepaired cyanotic CHD (TOF), prosthetic valves, and prior endocarditis carry peak bacterial vegetation seeding risks during bleeding dental manipulation—give <mark>prophylactic Amoxicillin 1h pre-dental</mark>!',
    distractorAudit: {
      A: 'Vegetative Sepsis Risk.',
      B: 'Correct AHA Guideline: Protects high-risk CHD hearts during gingival bleeding.',
      C: 'Periodontal Decay Increases Bacteremia.',
      D: 'Ineffective Against Oral Viridans Strep.'
    },
    masteryRule: 'High-Risk CHD (Prosthetic Valve / Unrepaired Cyanotic / Prior IE) = Pre-Dental Amoxicillin 30–60m Prior + Maintain Scrupulous Oral Hygiene!'
  },
  {
    id: 'pd-rc-17',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following pediatric <mark>Cardiac Catheterization via right femoral artery/vein</mark> to close an atrial septal defect (ASD), which post-procedure assessment finding requires <mark>IMMEDIATE bedside pressure/emergency intervention</mark>?',
    cues: 'Post-Pediatric Cardiac Cath | <mark>Supine Straight Leg • Pulse/Bleeding Check Priority</mark>',
    options: [
      { key: 'A', text: 'Right leg lying gently straight for 4–6 hours with warm pink toes and audible strong pedal pulse.' },
      { key: 'B', text: '<mark>Sudden bright red arterial blood soaking groin dressing (or expanding hard hematoma), OR sudden cold pale numb right foot with ABSENT dorsalis pedis pulse</mark>!' },
      { key: 'C', text: 'Child sleeping calmly sipping clear apple juice.' },
      { key: 'D', text: 'Soft dry pressure bandage at groin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Post-cath risks arterial hemorrhage OR femoral thrombus embolism starving the leg! Keep leg <mark>straight for 4–6 hours</mark>, monitor dressing/pulses/temp/cap refill q15m x 4 → q30m → q1h. If active groin bleeding erupts: <mark>apply firm direct gloved manual pressure 1 inch ABOVE puncture site immediately</mark> and notify cardiologist STAT!',
    distractorAudit: {
      A: 'Normal Expected Care.',
      B: 'Correct Emergency: Groin hemorrhage (direct pressure above site!) or arterial leg thrombosis (lost pulse/cold foot = STAT vascular rescue!).',
      C: 'Normal Recovery.',
      D: 'Safe Dressing.'
    },
    masteryRule: 'Post-Peds Cardiac Cath = Keep Cath Leg Straight 4–6 Hrs + Check Distal Pulses/Temp q15m + Check Dressing; Sudden Bleed = Immediate Firm Direct Manual Pressure 1" ABOVE Puncture!'
  },
  {
    id: 'pd-rc-18',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 7-year-old boy with <mark>moderate persistent Asthma</mark> struggles triggering standard pressurized MDI inhaler buttons with fast shaky hands and forgets spacer mouthwashes. Which teaching adjustment improves bronchial delivery sharply?',
    cues: 'Pediatric Asthma Delivery | <mark>Valved Holding Chamber Spacer + Rinse Mouth + Asthma Action Plan</mark>',
    options: [
      { key: 'A', text: 'Throw away spacer so child shoots mist straight against back teeth.' },
      { key: 'B', text: '<mark>Attach a Valved Holding Chamber (Spacer — or spacer + snug toddler facemask if < 4–5 yrs!) so child inhales smoothly without hand-breath coordination, give school nurse an updated Red/Yellow/Green Asthma Action Plan + spare rescue Albuterol, and rinse mouth after steroid inhalers</mark>!' },
      { key: 'C', text: 'Keep inhaler locked permanently away in the family car trunk.' },
      { key: 'D', text: 'Use Ibuprofen to dilate constricted bronchioles.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Every pediatric MDI (especially inhaled steroids and rescue albuterol!) works dramatically better with a <mark>valved spacer</mark> eliminating coordination errors and dropping oral thrush!',
    distractorAudit: {
      A: 'Wastes Drug on Tongue/Teeth.',
      B: 'Correct Pediatric Strategy.',
      C: 'Fatal Delay: Albuterol rescue MUST remain immediately accessible at school & home.',
      D: 'Bronchospasm Risk: NSAIDs/aspirin can trigger aspirin-sensitive asthma exacerbations!'
    },
    masteryRule: 'Pediatric Inhaler = ALWAYS Use Spacer (Mask if < 4–5 Yrs!) + Rinse Post-ICS + School Rescue Albuterol + Avoid Smoke/NSAID Triggers!'
  },
  {
    id: 'pd-rc-19',
    domains: ['peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>clinical follow-up evaluation</mark> confirms effective resolution of an acute exacerbation in a child admitted 48 hours ago with <mark>Status Asthmaticus</mark> OR <mark>RSV Bronchiolitis</mark>?',
    cues: 'Pediatric Respiratory Recovery | <mark>Work of Breathing • Feeding • SpO2</mark>',
    options: [
      { key: 'A', text: 'Quiet absent breath sounds bilaterally despite RR 48/min.' },
      { key: 'B', text: '<mark>Unlabored respiratory rate returning inside normal age baseline without nasal flaring or retractions, SpO2 ≥ 95% on room air, clear breath air movement, and playful hydration/oral tolerance</mark>.' },
      { key: 'C', text: 'Refusal of all liquids with < 1 wet diaper in 14 hours.' },
      { key: 'D', text: 'Need for continuous racemic epinephrine every 20 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Resolving distress restores effortless normal-rate breathing, room-air SpO2 ≥ 94–95%, oral intake, and active playfulness.',
    distractorAudit: {
      A: 'Silent Chest Danger: Absent breath sounds = severe obstruction!',
      B: 'Correct Outcome.',
      C: 'Dehydration Failure: < 1 wet diaper in 14h requires urgent IV hydration.',
      D: 'Worsening Instability.'
    },
    masteryRule: 'Peds Respiratory Recovery = Calm Behavior + No Flaring/Retractions + Age-Normal RR + Room-Air SpO2 ≥ 94–95% + Good Wet Diapers!'
  },
  {
    id: 'pd-rc-20',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Match ALL characteristic features of <mark>Acute Epiglottitis</mark> vs. <mark>Viral Croup</mark> to ensure swift accurate pediatric triage! (Select all accurate diagnostic cues.)',
    cues: 'Pediatric Stridor Differential | <mark>Epiglottitis vs Croup</mark>',
    options: [
      { key: 'A', text: '<mark>Epiglottitis</mark>: abrupt sudden fulminant onset within hours, high fever ≥ 39°C, toxic anxious appearance, <mark>drooling, dysphagia, muffled voice, tripod sitting, NO cough</mark>.' },
      { key: 'B', text: '<mark>Viral Croup</mark>: gradual onset over 1–3 days preceded by runny-nose cold, low fever, <mark>harsh barking seal cough</mark>, hoarse cry, worse at night, NO drooling.' },
      { key: 'C', text: '<mark>Epiglottitis</mark> prevention dropped > 95% sharply thanks to routine childhood <mark>Hib (Haemophilus influenzae type B)</mark> vaccination!' },
      { key: 'D', text: 'Both epiglottitis and croup routinely demand aggressive deep wooden throat swabbing in triage right away.' },
      { key: 'E', text: '<mark>Epiglottitis X-ray</mark> shows classic "Thumbprint sign"; <mark>Croup X-ray</mark> shows subglottic "Steeple sign."' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Prevented hugely by Hib vaccine, Epiglottitis hits suddenly with 4 Ds + fever + zero cough + Thumbprint sign (NO throat exam!); Croup builds slowly with cold + seal bark + Steeple sign (Cool mist + Dexamethasone + Racemic Epi)!',
    distractorAudit: {
      A: 'Correct Epiglottitis.',
      B: 'Correct Croup.',
      C: 'Correct Hib Impact.',
      D: 'Fatal Throat Exam Trap: NEVER probe an epiglottitis mouth/throat!',
      E: 'Correct Radiograph Signs: Thumbprint (swollen epiglottis) vs Steeple (narrow subglottis).'
    },
    masteryRule: 'Epiglottitis = Sudden, High Fever, Drooling, Muffled, Tripod, ZERO Cough, Thumbprint (Hands Off Mouth! Hib Vaccine Prevents!); Croup = Gradual Cold, Barking Seal, Steeple (Cool Mist + Dex + Racemic Epi!).'
  },
  {
    id: 'pd-rc-21',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical signs across the three distinct phases of Kawasaki Disease</mark> warn nurses of acute vascular inflammation and late coronary danger? (Select all that apply.)',
    cues: 'Kawasaki 3 Clinical Phases | <mark>Acute Febrile → Subacute Peeling/Aneurysm → Convalescent</mark>',
    options: [
      { key: 'A', text: '<mark>Acute Phase</mark>: high sustained antibiotic-resistant fever ≥ 5 days, bilateral conjunctival injection (red eyes NO pus!), red cracked lips, strawberry tongue, swollen red palms/soles, irritable cry, cervical lymph node ≥ 1.5 cm.' },
      { key: 'B', text: '<mark>Subacute Phase</mark>: fever subsides while feverish skin breaks into dramatic <mark>desquamation peeling starting at fingers/toes/perineum</mark>, platelets skyrocket high (> 450k–1M), and <mark>coronary artery aneurysms peak!</mark>' },
      { key: 'C', text: 'Give scheduled <mark>High-Dose IVIG + Aspirin</mark> early (< 10 days from fever onset!) plus soft cool comfort foods and clear petroleum lip balm.' },
      { key: 'D', text: 'Expect extreme inconsolable irritability easing steadily post-IVIG infusion (monitor heart failure fluid overload & allergic reaction during IVIG drip!).' },
      { key: 'E', text: 'Assume zero cardiac echocardiography follow-up is ever needed once fever fades cleanly on Day 7.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember subacute Kawasaki holds HIGHEST <mark>coronary artery aneurysm / thrombosis risk</mark> right as fever resolves and fingers/toes peel cleanly! Serial echocardiograms monitor coronary lumen integrity while IVIG + Aspirin protect endothelium.',
    distractorAudit: {
      A: 'Correct Acute Phase.',
      B: 'Correct Subacute Phase: Peeling fingers + skyrocketing platelets + coronary aneurysm danger!',
      C: 'Correct Treatment & Comfort.',
      D: 'Correct IVIG Monitoring: Infuse slowly watching BP/crackles/chills.',
      E: 'Fatal Omission: Serial echocardiograms at baseline, 2 wks, and 6–8 wks are mandatory!'
    },
    masteryRule: 'Kawasaki Subacute Trap = Fever Gone + Peeling Fingers/Toes + Huge Platelets = PEAK Coronary Aneurysm Risk (Serial Echos + Aspirin + Delay Live MMR/Varicella 11 Mo!).'
  },
  {
    id: 'pd-rc-22',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Identifying the four structural defects inside <mark>Tetralogy of Fallot (TOF)</mark> ("PROVe") and chronic compensatory signs, select ALL true facts! (Select all that apply.)',
    cues: 'Tetralogy of Fallot ("PROVe") | <mark>Chronic Cyanosis • Polycythemia • Squatting Compensation</mark>',
    options: [
      { key: 'A', text: '<mark>Pulmonary Stenosis</mark> (obstructs right ventricle outflow toward lungs).' },
      { key: 'B', text: '<mark>Right Ventricular Hypertrophy</mark> (thickened muscle pumping hard against stenotic outlet → boot-shaped heart on X-ray!).' },
      { key: 'C', text: '<mark>Overriding Aorta + large Ventricular Septal Defect (VSD)</mark> dumping unoxygenated blue blood directly out systemic aorta.' },
      { key: 'D', text: 'Chronic hypoxia triggers <mark>polycythemia (Hct ↑ → clot/stroke dehydration danger!), clubbed fingers, and older toddlers spontaneously SQUATTING during play</mark> (self-induced knee-chest raising SVR!).' },
      { key: 'E', text: 'Always restrict oral water hydration tightly in cyanotic TOF polycythemia.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know "PROVe": Pulmonary stenosis, RV hypertrophy, Overriding aorta, VSD! Chronic low O2 stimulates EPO → thick polycythemia (push hydration to prevent cerebral stroke clots! Watch squatting compensation -> knee-chest Tet spell rescue!).',
    distractorAudit: {
      A: 'Correct P.',
      B: 'Correct R.',
      C: 'Correct O & V.',
      D: 'Correct Compensations: Clubbing + Polycythemia + Squatting!',
      E: 'Stroke Hazard: Polycythemia + Dehydration causes lethal brain venous thrombosis—keep hydrated!'
    },
    masteryRule: 'TOF = "PROVe" (Pulm Stenosis, RVH, Overriding Aorta, VSD) + Squatting Children + Boot-Shaped Heart + Polycythemia Hydration!'
  },
  {
    id: 'pd-rc-23',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting home self-care for a school-age child diagnosed with <mark>Cystic Fibrosis (CF)</mark>, which clinical findings and parent skills match textbook safe care? (Select all that apply.)',
    cues: 'Cystic Fibrosis Comprehensive Home Plan | <mark>Sweat Test • Fat-Soluble Vitamins • Genetics</mark>',
    options: [
      { key: 'A', text: 'Autosomal <mark>recessive</mark> inheritance (requires defective gene carrier from BOTH parents — 25% chance each pregnancy!).' },
      { key: 'B', text: 'Gold-standard diagnostic confirmation uses the <mark>Quantitative Pilocarpine Iontophoresis Sweat Chloride Test (> 60 mEq/L abnormal!)</mark> alongside stool trypsin/genetic screen (parents notice baby tastes "salty" when kissed!).' },
      { key: 'C', text: 'Administer water-miscible fat-soluble <mark>Vitamins A, D, E, and K</mark> daily alongside high-calorie/high-protein/high-fat meals covered by <mark>Pancrelipase</mark>!' },
      { key: 'D', text: 'Clean nebulizer cups/spacers daily thoroughly and avoid cross-colonizing <em>Burkholderia cepacia</em> / <em>Pseudomonas</em> between CF patients (keep ≥ 6 ft apart at clinics!).' },
      { key: 'E', text: 'Restrict all dietary fat strictly to zero grams daily forever.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Autosomal recessive CF blocks chloride/water secretion making lungs thick with <em>Pseudomonas/B. cepacia</em> (strict 6-ft CF infection barrier!) and plugging pancreatic ducts (give enzymes WITH every meal + Vitamins ADEK + high calorie/fat!). Sweat test Cl- > 60 mEq/L confirms.',
    distractorAudit: {
      A: 'Correct Genetics: Autosomal recessive 25%.',
      B: 'Correct Diagnosis: Sweat Chloride > 60 mEq/L ("Salty kiss!").',
      C: 'Correct Malabsorption Fix: ADEK vitamins + enzymes + extra calories.',
      D: 'Correct CF Foundation Infection Rule: Prevent deadly B. cepacia cross-spread between CF peers!',
      E: 'Growth Failure Trap: CF kids need generous healthy fats covered by enzymes.'
    },
    masteryRule: 'CF = Autosomal Recessive (25%), Sweat Cl > 60 ("Salty Kiss"), Keep 6 Ft Away From Other CF Patients (B. cepacia!), Enzymes w/ Meals + ADEK + Extra Salt/Calories!'
  },
  {
    id: 'pd-rc-24',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pediatric congestive heart failure (CHF) nursing interventions</mark> safely optimize comfort, fluid balance, and weight tracking on a pediatric cardiac unit? (Select all that apply.)',
    cues: 'Pediatric CHF Management | <mark>Exact Diaper Weighing • Semi-Fowler • Potassium Foods</mark>',
    options: [
      { key: 'A', text: 'Weigh diapers meticulously before/after voiding (<mark>1 gram wet diaper gain = 1 mL urine output</mark>) alongside daily nude morning weights on the SAME scale.' },
      { key: 'B', text: 'Elevate crib head gently (<mark>30°–45° semi-Fowler / infant seat</mark>) reducing diaphragm compression and dyspnea.' },
      { key: 'C', text: 'Offer quiet soothing clustering care (prevent excessive long exhausting crying!) and monitor serum <mark>K+ when giving Furosemide + Digoxin</mark>.' },
      { key: 'D', text: 'Note earliest fluid retention sign in babies often appears as <mark>periorbital eye puffiness and sudden rapid weight jump</mark> before ankle swelling!' },
      { key: 'E', text: 'Infuse rapid wide-open 40 mL/kg IV crystalloid boluses routinely every morning into congested CHF infants.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Exact diaper weight (1g = 1mL), daily morning scale tracking, semi-Fowler relief, clustered energy-saving rest, early periorbital puffiness detection, and Digoxin/Lasix K+ monitoring protect CHF infants; large fluid boluses flood fragile lungs!',
    distractorAudit: {
      A: 'Correct Output Metric.',
      B: 'Correct Positioning.',
      C: 'Correct Care & Med Safety.',
      D: 'Correct Pediatric Cue: Babies swell around EYES first (gravity supine) before dependent legs!',
      E: 'Pulmonary Edema Fatality: CHF fluid limits forbid blind big boluses.'
    },
    masteryRule: 'Peds CHF = Earliest Edema Around EYES + Diaper Weight (1g = 1mL) + Daily Weights + Cluster Rest + Furosemide/Digoxin K+ Watch!'
  },
  {
    id: 'pd-rc-25',
    domains: ['peds-resp-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>high-risk pediatric respiratory emergencies</mark> warrant immediate airway preparedness rather than routine nasal saline alone? (Select all that apply.)',
    cues: 'Pediatric Respiratory Danger Checklist | <mark>Apnea • Nasal Flaring • Cyanosis • Foreign Body</mark>',
    options: [
      { key: 'A', text: '<mark>Head bobbing</mark> in an exhausted breathless infant using accessory neck scalene muscles to pull each breath!' },
      { key: 'B', text: '<mark>Seesaw paradoxical abdominal breathing</mark>, deep suprasternal/substernal retractions, and <mark>expiratory grunting</mark>.' },
      { key: 'C', text: '<mark>Apneic pauses > 20 seconds</mark> accompanied by bradycardia HR < 100 or pale cyanosis in an RSV newborn.' },
      { key: 'D', text: 'Asymmetric diminished left lung breath sounds with localized monophonic wheeze after toddler played with loose peanuts (<mark>bronchial foreign body aspiration!</mark>).' },
      { key: 'E', text: 'Calm sleeping infant breathing effortlessly at RR 36/min with SpO2 98%.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Head bobbing (infants!), seesaw chest/belly retractions, expiratory grunting, > 20-sec apnea w/ bradycardia, and unilateral asymmetric wheezing post-peanut play scream imminent respiratory failure/aspiration!',
    distractorAudit: {
      A: 'Correct Exhaustion Emergency: Head bobbing signals imminent respiratory arrest in infants!',
      B: 'Correct Severe Distress.',
      C: 'Correct RSV Apnea Emergency.',
      D: 'Correct Foreign Body Alert: Sudden coughing choking turning into asymmetric wheeze = bronchoscopy peanut removal STAT!',
      E: 'Healthy Normal Baseline.'
    },
    masteryRule: 'Infant Respiratory Arrest Warning = Head Bobbing + Grunting + Deep Retractions + Apnea > 20s + Asymmetric Post-Toy/Nut Wheeze!'
  }
];
