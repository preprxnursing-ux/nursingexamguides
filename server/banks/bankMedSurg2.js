// Med-Surg Part 2 Question Bank (GI/Hepatic, Renal, Neuro-Musculoskeletal, Cumulative Med-Surg Final)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_MEDSURG_2 = [
  // ==================== DOMAIN 16: gi-hepatic (17 Single + 5 SATA = 22 new; +3 existing = 25 total) ====================
  {
    id: 'ms-gi-01',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with portal hypertension and <mark>bleeding esophageal varices</mark> arrives vomiting bright red blood (<mark>BP 82/46 mmHg, HR 132 bpm, SpO2 90%</mark>). Which emergency nursing actions precede everything else?',
    cues: 'Ruptured Esophageal Varices | <mark>Hematemesis + BP 82/46 + Airway Aspiration Threat</mark>',
    options: [
      { key: 'A', text: 'Administer oral antacids and position supine flat to ease nausea.' },
      { key: 'B', text: '<mark>Protect airway (turn head/suction, O2, prepare urgent endotracheal intubation), establish two large-bore 16–18G IVs, infuse isotonic fluids/PRBCs, and start IV Octreotide</mark>.' },
      { key: 'C', text: 'Wait calmly for morning gastroenterology clinic follow-up labs.' },
      { key: 'D', text: 'Insert an aggressive wide NG tube firmly without endoscopic guidance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Massive variceal hemorrhage threatens instant airway drowning AND exsanguination shock; secure airway + two large-bore IV resuscitation lines + <mark>IV Octreotide</mark> (cuts portal splanchnic blood flow) prior to emergent endoscopic band ligation.',
    distractorAudit: {
      A: 'Aspiration Death: Supine position + oral liquids drown airway in blood.',
      B: 'Correct Priority Bundle: Airway safety + massive volume resuscitation + splanchnic vasoconstriction (Octreotide/Vasopressin).',
      C: 'Fatal Delay: Uncontrolled variceal rupture carries massive acute mortality.',
      D: 'Balloon Scissors Alert: Blind rigid NG passage can tear engorged varices further (note: if Minnesota/Sengstaken-Blakemore balloon tube IS inserted later, ALWAYS tape scissors at bedside to deflate instantly if balloon migrates obstructing airway!).'
    },
    masteryRule: 'Bleeding Varices = Protect Airway + 2 Large-Bore IVs + PRBCs + IV Octreotide → Endoscopic Banding (Blakemore Balloon = Scissors Taped at Bedside!).'
  },
  {
    id: 'ms-gi-02',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'An older client with <mark>advanced cirrhosis and hepatic encephalopathy</mark> (flapping hand tremor / <mark>asterixis</mark>, confusion, <mark>ammonia 142 mcg/dL</mark>) is prescribed <mark>lactulose 30 mL PO q4–6h</mark>. Which finding confirms optimal therapeutic response?',
    cues: 'Hepatic Encephalopathy | <mark>Asterixis + Ammonia 142 → Lactulose Goal</mark>',
    options: [
      { key: 'A', text: 'Zero bowel movements for 48 hours so potassium stays normal.' },
      { key: 'B', text: '<mark>Two to three soft formed/loose stools per day accompanied by clearing mentation and resolution of asterixis</mark>.' },
      { key: 'C', text: 'Twelve watery explosive diarrhea stools/day causing BP 84/48.' },
      { key: 'D', text: 'Sudden high-protein beefsteak meal tolerance without neurologic monitoring.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Lactulose</mark> acidifies colonic lumen, trapping toxic <mark>ammonia (NH3) as non-absorbable ammonium (NH4+)</mark> and clearing it in stools; titrate explicitly to <mark>2–3 soft bowel movements daily</mark> (hold/adjust if dehydration diarrhea > 4–5 watery stools!).',
    distractorAudit: {
      A: 'Toxicity Escalation: Constipation traps nitrogen bacteria, spiking coma rapidly.',
      B: 'Correct Therapeutic Target: 2–3 soft stools/day clears ammonia while preserving hydration/electrolytes.',
      C: 'Dehydration Hazard: Severe diarrhea drops volume/Na+/K+, paradoxically triggering worse coma.',
      D: 'Diet Context: Modern cirrhosis avoids severe chronic protein starvation unless fulminant Grade 4, favoring gentle vegetable/dairy proteins while clearing gut ammonia.'
    },
    masteryRule: 'Lactulose Goal in Cirrhosis = 2–3 Soft Stools/Day + Clearing Mentation/Asterixis (Pair With Oral Rifaximin!).'
  },
  {
    id: 'ms-gi-03',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Preparing a client with severe cirrhosis and tense abdominal ascites for a bedside <mark>large-volume paracentesis (removing 4 L ascitic fluid)</mark>, which immediate pre-procedure nursing safeguard prevents fatal <mark>bladder perforation and hypovolemic shock</mark>?',
    cues: 'Paracentesis Safeguards | <mark>Void Before Needle + IV Albumin Replacement</mark>',
    options: [
      { key: 'A', text: 'Keep client’s bladder full so fluid pushes against the anterior wall.' },
      { key: 'B', text: '<mark>Have client void immediately BEFORE procedure (empty bladder!), measure weight/BP/girth, sit upright/HOB high, and infuse ordered IV Albumin post-tap</mark>.' },
      { key: 'C', text: 'Lay client prone flat during needle insertion.' },
      { key: 'D', text: 'Administer oral magnesium citrate 1 hour before tap.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A full bladder rises directly into the midline trocar zone (<mark>perforation hazard</mark> → void right before!). Pulling ≥ 4–5 liters shifts fluid out of blood vessels, requiring <mark>IV Albumin (salt-poor 25%)</mark> to pull fluid back intravascularly and stop hepatorenal shock.',
    distractorAudit: {
      A: 'Bladder Perforation Risk: Always empty bladder immediately prior to paracentesis!',
      B: 'Correct Safeguard Sequence: Void first → upright → track vitals/drainage → IV Albumin post-tap.',
      C: 'Unsafe Position: Anterior fluid sits upright at lower midline/flank.',
      D: 'Worsens Hypovolemia: Osmotic diarrhea adds shock risk.'
    },
    masteryRule: 'Paracentesis Before & After: 1) EMPTY BLADDER First!, 2) Upright + Baseline Weight/Girth, 3) Large Tap (>4–5 L) → Give IV Albumin + Check BP!'
  },
  {
    id: 'ms-gi-04',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client admitted for suspected <mark>acute appendicitis</mark> (<mark>RLQ McBurney rebound tenderness, fever 38.2°C, WBC 15,600</mark>) abruptly tells the nurse, <mark>"My terrible stomach pain just magically vanished 10 minutes ago!"</mark> Immediately afterward, vitals show <mark>HR 128 bpm, BP 92/54, and board-like rigid abdomen</mark>. How does the nurse act?',
    cues: 'Appendicitis Perforation Red Flag | <mark>Sudden Pain Relief → Rigid Peritonitis Shock</mark>',
    options: [
      { key: 'A', text: 'Document that the inflammation resolved cleanly and cancel surgical consult.' },
      { key: 'B', text: '<mark>Recognize sudden appendiceal rupture/perforation into peritonitis — notify surgeon STAT for emergency surgery, keep NPO, start IV fluids/abx, and apply ZERO heat or laxatives</mark>.' },
      { key: 'C', text: 'Apply a warm heating pad across RLQ and offer clear tea.' },
      { key: 'D', text: 'Perform deep abdominal percussion thoroughly for 5 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When an inflamed distended appendix <mark>ruptures</mark>, intraluminal stretch pressure vanishes briefly ("calm before the storm"), immediately followed by bacterial fecal peritonitis shock (<mark>board-like rigidity, rising HR, high fever</mark>).',
    distractorAudit: {
      A: 'Fatal Misread: Sudden dramatic disappearance of severe RLQ pain signals rupture!',
      B: 'Correct Rescue: Emergent OR washout/appendectomy + sepsis resuscitation.',
      C: 'Contraindicated Perforation Trigger: Heat pads and enemas/laxatives rupture or spread peritonitis wildly.',
      D: 'Unnecessary Trauma: Board-like guarding already confirms peritoneal emergency.'
    },
    masteryRule: 'Appendicitis Sudden Pain Relief + Rigid Board Abdomen = Rupture/Peritonitis Emergency → NPO + IV Fluids + Surgeon STAT (Never Apply Heat or Enemas!).'
  },
  {
    id: 'ms-gi-05',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which bedside measures provide maximum pain/autolytic enzyme protection in a client experiencing severe <mark>acute pancreatitis</mark> (<mark>severe epigastric pain radiating to back, amylase/lipase 4× upper limit, Cullen/Grey-Turner bruising</mark>)?',
    cues: 'Acute Pancreatitis Protocol | <mark>Bowel Rest + Position + Enzyme Alert</mark>',
    options: [
      { key: 'A', text: 'Serve high-fat soft breakfast immediately so pancreatic enzymes digest food.' },
      { key: 'B', text: '<mark>Strict NPO bowel rest, NG suction if intractable vomiting/ileus, IV fluid resuscitation, fetal/side-lying knee-flexed position, and IV opioid pain analgesia (hydromorphone/fentanyl) + Ca2+ check</mark>.' },
      { key: 'C', text: 'Lay flat supine and encourage oral ibuprofen.' },
      { key: 'D', text: 'Give oral pancreatic enzymes now to reduce vomiting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oral intake stimulates cholecystokinin/secretin, worsening pancreatic autodigestion; keep <mark>strictly NPO</mark> with aggressive <mark>IV hydration</mark> (third-spacing shock risk!), fetal knee-chest position, and watch hypocalcemia (<mark>fat saponification binds calcium → tetany!</mark>) + ARDS.',
    distractorAudit: {
      A: 'Enzyme Trigger: Fat/food blasts secretin, worsening pancreatic necrosis.',
      B: 'Correct Bundle: NPO + IVF + knee-flexed comfort + opioid + watch serum Ca2+ (Trousseau/Chvostek) and SpO2.',
      C: 'Worsens Pain & Bleed: Supine stretches retroperitoneal nerve plexus; NSAIDs risk GI bleed.',
      D: 'Chronic vs Acute Trap: Oral enzymes treat chronic malabsorption later, NEVER acute NPO pancreatic inflammation.'
    },
    masteryRule: 'Acute Pancreatitis = NPO + Aggressive IV Fluids + Knees-Flexed Side-Lying + Monitor Hypocalcemia (Fat Necrosis!), Hypoxia (ARDS), & BG!'
  },
  {
    id: 'ms-gi-06',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which diagnostic pattern differentiates <mark>Ulcerative Colitis (UC)</mark> from <mark>Crohn’s Disease</mark> during GI clinical evaluation?',
    cues: 'Inflammatory Bowel Disease Contrast | <mark>Bloody Continuous Mucosa vs Cobblestone Skip Fistulas</mark>',
    options: [
      { key: 'A', text: 'UC causes granulomatous "cobblestone" skip lesions from mouth to anus with frequent perianal fistulas.' },
      { key: 'B', text: '<mark>UC triggers continuous ascending inflammation limited to the colon/rectal mucosa causing 10–20 liquid bloody-mucus stools/day (colectomy is curative)</mark>, whereas Crohn’s causes transmural skip lesions and fistulas anywhere in GI tract.' },
      { key: 'C', text: 'Toxic megacolon occurs ONLY in chronic constipation, never in UC.' },
      { key: 'D', text: 'Crohn’s disease is completely cured after simple appendectomy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Ulcerative Colitis</mark> attacks colon/rectum continuously from anus upward causing profuse <mark>bloody diarrhea, hypokalemia, and toxic megacolon</mark> (cured surgically by total proctocolectomy); <mark>Crohn’s</mark> attacks full wall thickness anywhere mouth-to-anus ("cobblestones/skip/fistulas/B12 deficiency").',
    distractorAudit: {
      A: 'Reversed Profiles: Mouth-to-anus skip cobblestones and fistulas define CROHN’S.',
      B: 'Correct Differential: Explains UC mucosal continuous rectal bleeding vs Crohn’s transmural fistulas.',
      C: 'Emergency Miss: Sudden fever + massive colon dilation + disappearing diarrhea in severe UC = lethal Toxic Megacolon!',
      D: 'False Cure: Crohn’s recurs along remaining bowel segments post-resection.'
    },
    masteryRule: 'UC = Colon Only, Continuous From Rectum, Bloody Diarrhea, Cured by Colectomy (Watch Toxic Megacolon!); Crohn’s = Mouth-to-Anus, Transmural Skip/Cobblestone, Fistulas, Low B12.'
  },
  {
    id: 'ms-gi-07',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following <mark>endoscopic retrograde cholangiopancreatography (ERCP)</mark> for common bile duct gallstone extraction, which assessment finding signals an urgent post-procedure complication?',
    cues: 'Post-ERCP Complications | <mark>Severe Epigastric Back Pain + Fever/Perforation</mark>',
    options: [
      { key: 'A', text: 'Mild transient throat tickle once gag reflex returns.' },
      { key: 'B', text: '<mark>Sudden severe sharp midepigastric radiating back pain, persistent vomiting, high fever/chills, and rigid abdomen (ERCP-induced pancreatitis, cholangitis, or perforation)</mark>.' },
      { key: 'C', text: 'Clearing pale yellow urine output of 65 mL/hr.' },
      { key: 'D', text: 'Return of gag reflex 3 hours post-sedation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cannulating the pancreatic/biliary sphincter frequently provokes <mark>acute post-ERCP pancreatitis</mark>, ascending <mark>cholangitis</mark>, or duodenal perforation—evaluate epigastric pain, lipase, fever, and peritoneal guarding STAT while keeping NPO until gag returns.',
    distractorAudit: {
      A: 'Expected Mild Sensation: Topical spray/scope friction fades harmlessly.',
      B: 'Correct Red Flags: Post-ERCP pancreatitis/perforation/sepsis emergency.',
      C: 'Normal Recovery: Adequate perfusion.',
      D: 'Normal Milestone: Expected recovery milestone before clear liquids.'
    },
    masteryRule: 'Post-ERCP Protocol = Keep NPO Until Gag Returns + Immediately Report Epigastric Back Pain (Pancreatitis), Fever (Cholangitis), or Rigidity (Perforation).'
  },
  {
    id: 'ms-gi-08',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client scheduled for discharge after <mark>gastric bypass / partial gastrectomy</mark> how to avoid late-onset <mark>Dumping Syndrome</mark> (<mark>dizziness, tachycardia, diaphoresis, abdominal cramps 15–30 min after eating</mark>), what nutritional change prevents hyperosmolar rapid gastric emptying?',
    cues: 'Post-Gastrectomy Dumping Syndrome | <mark>High Protein/Fat • Low Simple Sugar • Lie Down Post-Meal</mark>',
    options: [
      { key: 'A', text: 'Drink large sweetened sodas during high-carbohydrate meals while walking briskly afterward.' },
      { key: 'B', text: '<mark>Eat 6 small dry meals high in protein/moderate fat and LOW in simple refined sugars, drink liquids 30–60 minutes BETWEEN meals (not with food), and lie semi-reclined for 20–30 min post-meal</mark>.' },
      { key: 'C', text: 'Sit straight upright 90° and chase sweet pudding with two cups of hot sugary tea.' },
      { key: 'D', text: 'Switch to pure raw fruit juice fasting meals.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Concentrated carbs + liquids dump violently into the small bowel, drawing intravascular plasma water out into the gut lumen (early vasomotor hypotension/diarrhea) followed by insulin-surge reactive hypoglycemia at 2h; <mark>dry small high-protein low-carb meals + reclining</mark> slow emptying cleanly.',
    distractorAudit: {
      A: 'Trigger Cocktail: High sugar + liquid + upright gravity accelerates hyperosmolar dumping immediately.',
      B: 'Correct Prevention: Slows gastric exit cleanly.',
      C: 'Opposite Trigger: Liquids + sweets drive dumping syndrome!',
      D: 'Liquid Sugar Trap: Fruit juice triggers dumping crisis.'
    },
    masteryRule: 'Dumping Syndrome Prevention = 6 Small Dry Meals (High Protein, Low Simple Sugar) + Liquids 30–60 Min BETWEEN Meals + Lie Down Semi-Recumbent 30 Min Post-Meal.'
  },
  {
    id: 'ms-gi-09',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguishing <mark>Gastric Ulcer</mark> vs. <mark>Duodenal Ulcer</mark> pain patterns on history intake, which classic clinical profile belongs to a <mark>Duodenal Ulcer</mark>?',
    cues: 'Peptic Ulcer Disease Differential | <mark>Meal Relief vs Meal Aggravation</mark>',
    options: [
      { key: 'A', text: 'Sharp burning left epigastric pain worsening 30–60 minutes right after eating food, leading to weight loss.' },
      { key: 'B', text: '<mark>Gnawing mid-epigastric pain 2–4 hours AFTER meals and at 0100–0300 AM on an empty stomach, temporarily RELIEVED by eating food or antacids</mark>.' },
      { key: 'C', text: 'Right scapular pain radiating from fatty meal biliary colic.' },
      { key: 'D', text: 'Sudden rigid painless lower abdominal mass.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In <mark>duodenal ulcers</mark>, food closes the pyloric sphincter temporarily buffering acid, so pain strikes 2–4h post-meal/nocturnally when acid hits raw duodenum and is <mark>relieved by food</mark> (often weight gain); in <mark>gastric ulcers</mark>, food irritates stomach lining worsening pain 30–60 min post-meal (weight loss).',
    distractorAudit: {
      A: 'Gastric Ulcer Profile: Pain WITH/soon after eating + vomiting/weight loss = Gastric.',
      B: 'Correct Match: Delayed empty-stomach/2 AM pain eased by eating = Duodenal Ulcer.',
      C: 'Cholecystitis Profile: RUQ to right shoulder/scapula after fried fatty meals = Gallbladder.',
      D: 'Mismatch: Non-ulcer.'
    },
    masteryRule: 'Gastric Ulcer = Food Hurts Soon (30–60m, Weight Loss); Duodenal Ulcer = Empty Stomach/Night Hurts (2–4h Post-Meal, Food Relieves It, Weight Stable/Gain).'
  },
  {
    id: 'ms-gi-10',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with severe <mark>GERD and hiatal hernia</mark> experiences nocturnal heartburn acid reflux aspiration. Which lifestyle adjustments reduce lower esophageal sphincter (LES) relaxation and reflux?',
    cues: 'GERD Prevention | <mark>HOB Elevators • Triggers to Ban • Evening Eating Cutoff</mark>',
    options: [
      { key: 'A', text: 'Drink peppermint tea with dark chocolate right before bedtime while lying flat.' },
      { key: 'B', text: '<mark>Elevate head of bed 6–8 inches on blocks, avoid eating within 3 hours of bedtime, avoid peppermint/chocolate/caffeine/alcohol/fat/smoking, and take PPI pre-breakfast</mark>.' },
      { key: 'C', text: 'Wear a tight abdominal waist trainer overnight.' },
      { key: 'D', text: 'Lie flat on the right side immediately after dinner.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Peppermint, chocolate, caffeine, nicotine, alcohol, and fatty foods relax the LES directly; sitting upright post-meals, avoiding bedtime eating (< 3h), elevating the entire bed head frame (not just stacked pillows curling neck), and loose clothing curb acid reflux.',
    distractorAudit: {
      A: 'Double LES Relaxers: Peppermint + chocolate + lying right after worsen reflux.',
      B: 'Correct Bundle: Gravity + dietary LES tone preservation + pre-meal PPI.',
      C: 'Pressure Trap: Tight belts force stomach acid upward.',
      D: 'Anatomical Gravity Trap: Avoid eating within 3h and stay upright (if lying later, left-side/elevated reduces acid pocket).'
    },
    masteryRule: 'GERD Bans = Peppermint, Chocolate, Caffeine, Alcohol, Fatty Meals, Tight Belts, Late Meals (<3h Pre-Bed); Raise Head of Bed Frame 6–8 Inches!'
  },
  {
    id: 'ms-gi-11',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>acute cholecystitis and cholelithiasis</mark> demonstrates a <mark>positive Murphy sign</mark> during palpation. How is this classic finding elicited and what triggers attacks?',
    cues: 'Gallbladder / Biliary Colic | <mark>Murphy Sign + Fatty Meal Trigger</mark>',
    options: [
      { key: 'A', text: 'Rebound pain over McBurney point triggered by jumping.' },
      { key: 'B', text: '<mark>Sudden inspiratory arrest ("gasping stop") when palpating deeply under the right costal margin as inflamed gallbladder descends against fingertips</mark>, classically triggered by fatty meals.' },
      { key: 'C', text: 'Periumbilical bluish bruising in hemorrhagic pancreatitis.' },
      { key: 'D', text: 'Left lower quadrant tenderness radiating to groin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dietary fat triggers CCK gallbladder contraction against an obstructed stone; deep inspiration pushes the tender inflamed gallbladder straight down onto the examiner’s RUQ fingers causing abrupt breath cessation (<mark>Murphy sign</mark>, pain often radiating to <mark>right shoulder/scapula</mark>).',
    distractorAudit: {
      A: 'Appendicitis Trap: McBurney is RLQ.',
      B: 'Correct Recognition: Inspiratory arrest in RUQ = Murphy sign (avoid meperidine; use low-fat diet/NPO + laparoscopic cholecystectomy).',
      C: 'Cullen Sign Trap: Retroperitoneal pancreatitis blood.',
      D: 'Diverticulitis/Renal Stone: LLQ or ureteral groin radiation.'
    },
    masteryRule: 'Acute Cholecystitis = RUQ Pain to Right Scapula After Fatty Meal + Positive Murphy Sign (Inspiratory Catch) + Clay Stools if CBD Obstructed!'
  },
  {
    id: 'ms-gi-12',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following <mark>laparoscopic cholecystectomy</mark> 6 hours ago, a client reports nagging <mark>right shoulder pain radiating upward from the collarbone</mark> with soft abdomen and normal vitals. What explains this and how does the nurse treat it?',
    cues: 'Post-Laparoscopy Shoulder Pain | <mark>Retained CO2 Diaphragm Irritation</mark>',
    options: [
      { key: 'A', text: 'Immediate pulmonary embolism requiring thrombolytics.' },
      { key: 'B', text: '<mark>Referred phrenic nerve irritation from retained intraperitoneal carbon dioxide (CO2) insufflation gas</mark> — encourage <mark>early ambulation, Sims position, and warm pack/prescribed analgesia</mark>.' },
      { key: 'C', text: 'Dislocated right shoulder from transfer injury.' },
      { key: 'D', text: 'Total bile duct avulsion requiring ice immobilization flat supine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Surgeons inflate the abdomen with <mark>CO2 gas</mark> for laparoscopic visibility; residual subdiaphragmatic gas bubbles irritate the phrenic nerve (C3–C5), referring dull ache to the right shoulder—relieved best by <mark>ambulating</mark> and shifting sides!',
    distractorAudit: {
      A: 'Vitals Stable: Normal SpO2/RR/HR without pleuritic/hypoxic cues separates benign referred CO2 from PE.',
      B: 'Correct Care: Early walking dissolves/expels absorbed CO2 smoothly.',
      C: 'Unlikely Mechanism: Symmetric post-laparoscopic diaphragmatic referral.',
      D: 'Worsens Trapping: Staying flat supine slows gas resorption.'
    },
    masteryRule: 'Post-Laparoscopy Right Shoulder Ache (Stable Vitals) = Retained CO2 Irritating Phrenic Nerve → Early Ambulation + Sim’s Positioning!'
  },
  {
    id: 'ms-gi-13',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing viral hepatitis modes of transmission, which types transmit predominantly via the <mark>fecal-oral contaminated water/food route</mark> rather than bloodborne/sexual exposure?',
    cues: 'Hepatitis Transmission | <mark>Vowels (A & E) = Bowels (Fecal-Oral)</mark>',
    options: [
      { key: 'A', text: 'Hepatitis B and Hepatitis C' },
      { key: 'B', text: '<mark>Hepatitis A and Hepatitis E</mark>' },
      { key: 'C', text: 'Hepatitis B and Hepatitis D' },
      { key: 'D', text: 'Hepatitis C and Hepatitis D' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High-yield board memory rule: <mark>"Vowels hit the Bowels" — Hepatitis A and E</mark> transmit via fecal-oral contamination (raw shellfish, poor handwashing), cause acute illness without chronic carrier progression, whereas <mark>B, C, and D</mark> are blood/body-fluid transmitted (chronic cirrhosis/HCC risk; Hep D requires co-existing Hep B!).',
    distractorAudit: {
      A: 'Bloodborne Trap: B & C transmit via needles, sexual contact, perinatal blood.',
      B: 'Correct Match: Hep A & E = fecal-oral (Vowels = Bowels; Hep E severe in pregnancy!).',
      C: 'Bloodborne Co-Infection: D cannot replicate without HBsAg (Hep B).',
      D: 'Bloodborne Trap: Both parenteral/blood.'
    },
    masteryRule: 'Hepatitis: A & E (Vowels = Bowels / Fecal-Oral / Acute Only); B, C, D = Blood/Sexual (Chronic Cirrhosis; D Needs B!).'
  },
  {
    id: 'ms-gi-14',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client newly diagnosed with <mark>celiac disease (gluten-sensitive enteropathy)</mark> about lifelong safe meal planning, which food item MUST be completely eliminated?',
    cues: 'Celiac Gluten Ban | <mark>BROW (Barley • Rye • Oats* • Wheat)</mark>',
    options: [
      { key: 'A', text: 'Steamed rice, corn tortillas, quinoa, potatoes, and plain baked salmon.' },
      { key: 'B', text: '<mark>Wheat bread, barley soup, rye crackers, standard beer/malt vinegar, and cross-contaminated regular oats</mark>.' },
      { key: 'C', text: 'Fresh citrus fruits, eggs, and plain milk.' },
      { key: 'D', text: '100% pure cornstarch and tapioca pudding.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dietary gluten (<mark>B-R-O-W: Barley, Rye, Oats [unless certified gluten-free], Wheat</mark>) triggers autoimmune blunting of small intestinal villi, malabsorption, iron/B12 deficiency, and steatorrhea; <mark>rice, corn, quinoa, potatoes, meat, fruits, and vegetables are naturally gluten-free</mark>.',
    distractorAudit: {
      A: 'Naturally Safe: Rice, corn, quinoa, potatoes are gluten-free.',
      B: 'Correct Gluten Elimination: Barley/rye/wheat/malt/unlabeled oats destroy villi.',
      C: 'Gluten-Free Staples: Unprocessed dairy, fruits, eggs contain zero gluten.',
      D: 'Safe Thickeners: Corn/tapioca contain no gluten.'
    },
    masteryRule: 'Celiac Diet = Eliminate BROW (Barley, Rye, Regular Oats, Wheat + Soy Sauce/Malt Beer); Safe Grains = Rice, Corn, Quinoa, Potato.'
  },
  {
    id: 'ms-gi-15',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older client recovering from a <mark>mild acute sigmoid diverticulitis flare</mark> (LLQ pain, fever resolved, completing oral metronidazole/ciprofloxacin) asks about long-term prevention diet. What distinction guides diet across acute flare vs. chronic remission?',
    cues: 'Diverticulitis Phases | <mark>Acute Low-Fiber Bowel Rest → Maintenance High-Fiber</mark>',
    options: [
      { key: 'A', text: 'Eat raw high-fiber bran cereal during active painful febrile attacks.' },
      { key: 'B', text: '<mark>During ACUTE attack: NPO/clear liquids progressing to LOW-fiber/low-residue while inflammation heals; AFTER healing remission: transition to HIGH-fiber + heavy hydration</mark> to prevent future flares.' },
      { key: 'C', text: 'Take routine fleet enemas weekly to flush diverticular pouches.' },
      { key: 'D', text: 'Stay on zero-fiber white bread lifelong permanently.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'During active acute <mark>diverticulitis</mark> inflammation, rough bulky stool irritates/perforates micro-abscesses (use clears → <mark>low-fiber</mark>); once healed into asymptomatic <mark>diverticulosis</mark>, switch to <mark>high-fiber + hydration</mark> to soften stool pressure.',
    distractorAudit: {
      A: 'Perforation Risk: High insoluble residue during active inflammation raises intracolonic tearing.',
      B: 'Correct Phase Shift: Acute = Rest/Low-Fiber; Chronic Remission = High-Fiber + 2.5 L Water.',
      C: 'Perforation Hazard: Enemas burst inflamed sigmoid diverticula.',
      D: 'Re-Flare Trap: Lifetime low-fiber creates hard constipation bulbs forming new diverticula.'
    },
    masteryRule: 'Diverticulitis (Acute LLQ Pain/Fever) = NPO/Clears → Low-Fiber; Diverticulosis (Prevention Maintenance) = High-Fiber + Water!'
  },
  {
    id: 'ms-gi-16',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving <mark>total parenteral nutrition (TPN)</mark> through a right subclavian central line finishes the bag 1 hour before the replacement bag arrives from pharmacy. What must the nurse hang temporarily at the exact same mL/hr rate to prevent catastrophic <mark>rebound hypoglycemia</mark>?',
    cues: 'TPN Empty Bag Safety | <mark>Never Run Dry or Drop Straight to NS</mark>',
    options: [
      { key: 'A', text: 'Hang 0.9% Normal Saline at 30 mL/hr.' },
      { key: 'B', text: '<mark>Hang Dextrose 10% in Water (D10W) temporarily at the same hourly TPN rate</mark> while awaiting new TPN bag and monitoring fingerstick BG.' },
      { key: 'C', text: 'Cap the lumen dry for 1 hour until pharmacy delivers.' },
      { key: 'D', text: 'Push 20 units subcutaneous regular insulin proactively.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High-concentration dextrose (D20–D25%) in TPN drives massive endogenous pancreatic insulin secretion; abrupt interruption drops blood glucose sharply into <mark>rebound hypoglycemic coma</mark> unless buffered temporarily with <mark>D10W at matching rate</mark>.',
    distractorAudit: {
      A: 'Hypoglycemia Trap: Normal saline contains zero dextrose—insulin stays high, crashing glucose.',
      B: 'Correct Standard: D10W bridges high endogenous insulin safely.',
      C: 'Seizure/Coma Error: Stopping dextrose abruptly triggers severe rebound hypoglycemia.',
      D: 'Fatal Crash: Adding exogenous insulin accelerates arrest.'
    },
    masteryRule: 'TPN Empty / Interrupted = Infuse D10W at Same Rate! Dedicated Lumen ONLY (Zero Meds/Blood), Change Tubing + Filter q24h, Daily Weights & BG q6h.'
  },
  {
    id: 'ms-gi-17',
    domains: ['gi-hepatic'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Prior to administering a client’s scheduled <mark>percutaneous liver biopsy</mark> under ultrasound guidance, which diagnostic lab review and post-procedure positioning prevent fatal hemorrhage?',
    cues: 'Liver Biopsy Safety | <mark>Coags Baseline + Post-Biopsy Right Side Lying</mark>',
    options: [
      { key: 'A', text: 'Check serum amylase; after biopsy, lie client on the LEFT side for 4 hours.' },
      { key: 'B', text: '<mark>Verify normal PT/INR, aPTT, and platelets (>50–80k) pre-op (hold aspirin/anticoagulants); AFTER biopsy, place client RIGHT side-lying directly over a rolled pillow/pressure site</mark> for ≥ 2–4 hours.' },
      { key: 'C', text: 'Encourage client to breathe rapidly in and out as biopsy needle punctures.' },
      { key: 'D', text: 'Allow heavy lifting 2 hours post-biopsy if vitals stable.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'The liver is hypervascular and sits in the right upper quadrant: <mark>lying on the RIGHT side after biopsy</mark> uses abdominal weight to tamponade the puncture capsule against rib/bed compression, preventing intraperitoneal hemorrhage (hold breath calmly on expiration during exact needle stick!).',
    distractorAudit: {
      A: 'Wrong Side: Lying on the LEFT suspends the bleeding right liver lobe unsupported downward!',
      B: 'Correct Standard: Pre-op coag safety + right-lateral compression post-op + close tachycardia/right shoulder pain watch.',
      C: 'Laceration Hazard: Moving diaphragm during needle insertion slices liver parenchyma—hold breath after exhalation during stick!',
      D: 'Bleed Risk: Restrict strenuous lifting 1–2 weeks post-biopsy.'
    },
    masteryRule: 'Liver Biopsy = Check Platelets/INR Pre-Op + Hold Breath Exhalation During Needle + LIE ON RIGHT SIDE Post-Op (Tamponades Liver Site!).'
  },
  {
    id: 'ms-gi-18',
    domains: ['gi-hepatic'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When caring for a hospitalized client with an <mark>NG tube connected to low intermittent wall suction</mark> for small bowel obstruction, which bedside checks protect safety and acid-base balance? (Select all that apply.)',
    cues: 'NG Suction Management | <mark>Intermittent vs Continuous • Patency • Hypokalemic Alkalosis</mark>',
    options: [
      { key: 'A', text: 'Verify dual-lumen Salem Sump <mark>blue air-vent pigtail</mark> remains open above stomach level allowing continuous air venting (NEVER clamp or tie off blue vent!).' },
      { key: 'B', text: 'Irrigate gently ONLY with prescribed <mark>0.9% normal saline</mark> (NOT plain water, which washes electrolytes out) when checking patency.' },
      { key: 'C', text: 'Provide frequent nasal/oral hygiene and reposition tape/securement cleanly to prevent nares pressure necrosis.' },
      { key: 'D', text: 'Monitor labs for suction-induced <mark>hypokalemia and metabolic alkalosis</mark> (loss of gastric HCl and K+).' },
      { key: 'E', text: 'Clamp suction tubing permanently off on a high-pressure bowel obstruction without checking nausea.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Salem Sump blue vent stops stomach mucosa from getting sucked into ports; saline irrigation prevents electrolyte washout; loss of acid-rich HCl/K+ gastric fluid triggers hypokalemic metabolic alkalosis.',
    distractorAudit: {
      A: 'Correct Mechanics: Blue vent prevents mucosal trauma.',
      B: 'Correct Irrigant: Isotonic NS preserves gastric electrolytes.',
      C: 'Correct Care: Prevents nares ulceration and dry oral parotitis.',
      D: 'Correct Lab Vigilance: Vomiting/NG loss depletes H+ and K+.',
      E: 'Emesis/Aspiration Hazard: Obstruction backs feculent emesis upward immediately if clamped prematurely.'
    },
    masteryRule: 'Salem Sump NG: NEVER Clamp Blue Vent (Keep Above Stomach) + Irrigate With 0.9% NS + Watch Metabolic Alkalosis & Hypokalemia!'
  },
  {
    id: 'ms-gi-19',
    domains: ['gi-hepatic'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which chronic complications indicate <mark>decompensated alcoholic cirrhosis</mark> during head-to-toe assessment? (Select all that apply.)',
    cues: 'Decompensated Cirrhosis Signs | <mark>Portal HTN + Synthetic Failure + Estrogen Accumulation</mark>',
    options: [
      { key: 'A', text: 'Spider angiomas, palmar erythema, gynecomastia, and testicular atrophy (impaired hepatic estrogen breakdown).' },
      { key: 'B', text: 'Caput medusae dilated abdominal veins, splenomegaly (causing <mark>thrombocytopenia</mark>), and bleeding hemorrhoids/varices.' },
      { key: 'C', text: '<mark>Hypoalbuminemia (< 3.0 g/dL)</mark>, pitting edema, tense ascites, prolonged PT/INR, and jaundice.' },
      { key: 'D', text: 'Hypoglycemic/hepatic encephalopathy tremors (<mark>asterixis</mark>) and elevated ammonia.' },
      { key: 'E', text: 'Hyperactive clotting with platelet count 650,000 and INR 0.7.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Failing hepatocytes lose synthesis of albumin (edema/ascites) and clotting factors (high PT/INR bleeding), fail to detoxify ammonia (asterixis) and estrogen (spider angiomas/palmar erythema), and dam portal pressure (splenomegaly trapping platelets, varices, caput medusae).',
    distractorAudit: {
      A: 'Correct Hormonal Cue: Unmetabolized estrogen manifestations.',
      B: 'Correct Portal Congestion: Collateral varices + hypersplenism low platelets.',
      C: 'Correct Synthetic Deficit: ↓Albumin, ↑INR, jaundice.',
      D: 'Correct Neurotoxicity: Asterixis liver flap.',
      E: 'Opposite Clotting: Cirrhosis drops platelets AND prolongs PT/INR strongly.'
    },
    masteryRule: 'Cirrhosis Deficit Trio = Bleeding (↑INR, ↓Platelets), Swelling (↓Albumin Ascites), Brain Confusion (↑Ammonia Asterixis) + Varices!'
  },
  {
    id: 'ms-gi-20',
    domains: ['gi-hepatic'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which medication adjustments and home safety instructions apply to <mark>advanced chronic liver cirrhosis</mark>? (Select all that apply.)',
    cues: 'Cirrhosis Medication Protection | <mark>Avoid Hepatotoxins & Bleeding Triggers</mark>',
    options: [
      { key: 'A', text: 'Strictly <mark>avoid all alcohol, NSAIDs (ibuprofen/naproxen), aspirin</mark>, and unnecessary <mark>acetaminophen (> 2 g/day or avoid entirely)</mark>.' },
      { key: 'B', text: 'Avoid sedatives/benzodiazepines/opioids cautiously unless monitored closely (impaired hepatic clearance precipitates coma!).' },
      { key: 'C', text: 'Use soft-bristled toothbrushes and electric razors, avoiding forceful Valsalva nose-blowing/straining (variceal rupture risk!).' },
      { key: 'D', text: 'Weigh daily, track abdominal girth at umbilical level, and adhere to low-sodium diet (< 2,000 mg) with prescribed <mark>Spironolactone + Furosemide</mark>.' },
      { key: 'E', text: 'Take high-dose niacin and over-the-counter kava supplements for wellness.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'NSAIDs trigger variceal ulcers/HRS; acetaminophen kills injured hepatocytes; sedatives accumulate into encephalopathy; gentle bleeding habits, sodium limits, daily girth/weights, and spironolactone/furosemide control ascites safely.',
    distractorAudit: {
      A: 'Correct Protection: Prevents lethal hepatic necrosis and GI hemorrhage.',
      B: 'Correct Caution: Liver fails to metabolize CNS depressants.',
      C: 'Correct Hemorrhage Prevention: Protects varices and thrombocytopenic mucosa.',
      D: 'Correct Fluid Control: Aldosterone excess drives cirrhotic ascites—spironolactone directly blocks it.',
      E: 'Hepatotoxic Supplements: Kava and high-dose niacin cause fulminant liver failure.'
    },
    masteryRule: 'Cirrhosis Protect = NO Alcohol/NSAIDs/Kava/Heavy Acetaminophen + Avoid Sedatives + Low-Na + Spironolactone + Track Daily Weight & Girth!'
  },
  {
    id: 'ms-gi-21',
    domains: ['gi-hepatic'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which treatment principles safely manage <mark>acute Helicobacter pylori-positive peptic ulcer disease (PUD)</mark> without triggering treatment resistance? (Select all that apply.)',
    cues: 'PUD / H. pylori Therapy | <mark>Quadruple/Triple Antibiotic Eradication</mark>',
    options: [
      { key: 'A', text: 'Complete full 10–14 day course of <mark>PPI + multiple concurrent antibiotics (e.g., Clarithromycin + Amoxicillin or Bismuth + Metronidazole + Tetracycline)</mark> without stopping early.' },
      { key: 'B', text: 'Stop all NSAIDs (ibuprofen, naproxen, meloxicam) immediately and abstain from smoking/alcohol.' },
      { key: 'C', text: 'Expect harmless <mark>temporary dark black tongue/stool</mark> when taking Bismuth subsalicylate, and avoid alcohol totally during Metronidazole (disulfiram reaction!).' },
      { key: 'D', text: 'Substitute milk every hour around the clock to neutralize acid permanently.' },
      { key: 'E', text: 'Wait 1 hour between liquid antacids and other medications (sucralfate, antibiotics, iron) so binding doesn’t block absorption.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Eradicating <em>H. pylori</em> requires complete multi-drug antibiotic + PPI suppression alongside quitting smoking/NSAIDs; milk causes rebound gastric acid secretion (calcium stimulates gastrin!) and must NEVER replace acid suppression.',
    distractorAudit: {
      A: 'Correct Adherence: Prevents antibiotic-resistant recurrent ulcers.',
      B: 'Correct Healing: Removes chemical prostaglandin damage and vasoconstriction.',
      C: 'Correct Drug Counseling: Prevents false GI bleed panic on bismuth and disulfiram vomiting on metronidazole.',
      D: 'Acid Rebound Myth: Calcium and protein in milk stimulate rebound gastric acid production hours later!',
      E: 'Correct Interaction Separation: Prevents antacid chelation.'
    },
    masteryRule: 'H. pylori PUD = Complete Full Multi-Abx + PPI Course, Zero NSAIDs/Smoking, NO Metronidazole + Alcohol, NO Milk-Acid Myth!'
  },
  {
    id: 'ms-gi-22',
    domains: ['gi-hepatic'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'Inspecting an inpatient admitted with <mark>small-bowel vs. large-bowel mechanical obstruction</mark>, which findings point specifically to an <mark>acute high small-bowel obstruction (SBO)</mark>? (Select all that apply.)',
    cues: 'SBO vs LBO Clinical Contrast | <mark>Profuse Early Vomiting vs Gradual Lower Distention</mark>',
    options: [
      { key: 'A', text: 'Early <mark>frequent projectile bilious/green-yellow vomiting</mark> leading rapidly to dehydration and electrolyte disturbances.' },
      { key: 'B', text: '<mark>Colicky cramping mid-upper epigastric/periumbilical pain</mark> occurring in acute rhythmic waves.' },
      { key: 'C', text: 'Early high-pitched tinkling hyperactive bowel sounds proximal to the blockage.' },
      { key: 'D', text: 'Absent vomiting with massive isolated lower colonic distention over 2 weeks as sole initial sign.' },
      { key: 'E', text: 'Inability to pass stool OR flatus once distal bowel empties completely ("obstipation").' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Proximal SBO triggers profuse early vomiting (<mark>fluid/electrolyte metabolic shifts</mark>), wave-like periumbilical cramps, early high-pitched tinkles, and obstipation once distal content clears; LBO produces gradual massive lower distention with very late feculent vomiting.',
    distractorAudit: {
      A: 'Correct SBO: Proximal backup vomits quickly before distending whole colon.',
      B: 'Correct SBO: Mid-abdominal colicky waves.',
      C: 'Correct SBO: Classic obstruction acoustics above tight stricture.',
      D: 'LBO Profile: Gradual painless distention without early vomiting = Large Bowel.',
      E: 'Correct SBO: Complete blockage halts both stool and gas.'
    },
    masteryRule: 'Small Bowel Obstruction (Top) = Profuse Early Bilious Vomiting + Periumbilical Colic + Early Tinkles → NG Decompression + NPO + IV Electrolytes!'
  },

  // ==================== DOMAIN 17: renal (16 Single + 4 SATA = 20 new; +5 existing = 25 total) ====================
  {
    id: 'ms-rn-01',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with Stage 5 CKD has a <mark>mature left forearm arteriovenous (AV) fistula</mark> for hemodialysis. Returning from morning rounds, the nurse discovers a floating phlebotomist preparing to strap a BP cuff and draw blood from the <mark>left arm</mark>. What is the nurse’s IMMEDIATE action?',
    cues: 'Hemodialysis Access Protection | <mark>Restricted Fistula Limb</mark>',
    options: [
      { key: 'A', text: 'Allow one brief 22G blood draw carefully away from the surgical scar.' },
      { key: 'B', text: '<mark>Halt the procedure immediately — strictly enforce "No BP, No IVs, No Venipuncture, No Tight Constriction" on the left fistula arm</mark>, using a limb alert band and opposite right arm.' },
      { key: 'C', text: 'Allow systolic BP cuff checks under 120 mmHg only.' },
      { key: 'D', text: 'Keep left arm wrapped tightly in cold ice sleeves.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Even brief cuff compression or minor needle sticks can thrombose, infect, or rupture high-pressure arterialized AV fistulas—ruining the client’s surgical lifeline.',
    distractorAudit: {
      A: 'Fatal Access Destruction: Any needle trauma clots or infects the fistula.',
      B: 'Correct Lifeline Protection: Restricted Limb Sign + Pink Alert Band + Zero BP/IV/Draws.',
      C: 'Compression Clot: Cuff inflation occludes shunt flow immediately.',
      D: 'Vasospasm Injury: Cold freezes shunt patency.'
    },
    masteryRule: 'AV Fistula Limb = "NO BP, NO IV, NO Blood Draws, NO Tight Watches/Jewelry" + Palpate Thrill & Auscultate Bruit Every Shift (Missing = Emergency Thrombosis!).'
  },
  {
    id: 'ms-rn-02',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'During shift bedside check on a client with a right upper-arm <mark>AV graft</mark>, the nurse palpates over the site and notices the previously strong buzzing <mark>thrill is completely ABSENT and no whooshing bruit can be heard</mark> with the stethoscope. What is the nurse’s FIRST action?',
    cues: 'Dialysis Shunt Thrombosis | <mark>Absent Thrill + Absent Bruit</mark>',
    options: [
      { key: 'A', text: 'Document normal quiet healed graft and monitor at evening rounds.' },
      { key: 'B', text: '<mark>Notify the nephrologist / vascular surgeon STAT</mark> for suspected <mark>acute AV access thrombosis</mark> needing emergent declotting.' },
      { key: 'C', text: 'Massage the hard clot downward firmly toward the wrist.' },
      { key: 'D', text: 'Hang a hot compress over the silent graft overnight.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A patent dialysis fistula/graft ALWAYS exhibits a continuous palpable <mark>buzzing thrill</mark> and audible <mark>whooshing bruit</mark>; silence indicates acute thrombosis requiring immediate interventional thrombectomy before irreversible failure.',
    distractorAudit: {
      A: 'Loses Access Permanently: Silent graft closes completely within hours.',
      B: 'Correct Priority: STAT vascular escalation preserves dialysis access.',
      C: 'Embolization Hazard: Massaging dislodges clots centrally into pulmonary circulation!',
      D: 'Useless Delay: Heat doesn’t lyse graft thrombosis.'
    },
    masteryRule: 'AV Fistula/Graft Check q4–8h: Feel Thrill + Hear Bruit (NEVER Check Capillary Needle Prick); Silent = Notify Vascular Surgeon STAT!'
  },
  {
    id: 'ms-rn-03',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Thirty minutes before a client’s scheduled 0800 <mark>hemodialysis session</mark>, the nurse reviews due morning oral medications: <mark>Lisinopril 20 mg, Water-soluble Vitamin B/C, IV Gentamicin, and Calcium Acetate</mark>. Which medication principle protects against fatal intradialytic hypotension and wasted therapy?',
    cues: 'Pre-Dialysis Medication Hold Rule | <mark>Dialyzable Meds & Antihypertensives</mark>',
    options: [
      { key: 'A', text: 'Give all morning blood-pressure pills and dialyzable antibiotics right before entering dialysis chair.' },
      { key: 'B', text: '<mark>HOLD antihypertensives/vasodilators (Lisinopril) and dialyzable water-soluble medications (Vitamins/many antibiotics) until AFTER dialysis completes</mark> per nephrology protocol.' },
      { key: 'C', text: 'Give double Lisinopril pre-dialysis to prevent fluid shifts.' },
      { key: 'D', text: 'Never administer phosphate binders with breakfast.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Rapid hemodialysis ultrafiltration drops intravascular volume; giving <mark>antihypertensives pre-HD causes severe shock on the machine</mark>, while <mark>water-soluble drugs/vitamins wash right through the dialyzer membrane into the trash</mark>!',
    distractorAudit: {
      A: 'Double Trap: Causes severe machine crash hypotension and removes antibiotics before working.',
      B: 'Correct Pre-HD Rule: Hold BP meds & dialyzable meds till post-HD (verify specific drug list with dialysis RN/MD!).',
      C: 'Shock Catastrophe: Double vasodilators drop intradialytic BP dangerously.',
      D: 'Meal Binding Rule: Phosphate binders (calcium acetate/sevelamer) MUST always go WITH food.'
    },
    masteryRule: 'Pre-Hemodialysis Med Check = HOLD Antihypertensives & Dialyzable Meds/Water-Soluble Vitamins Until AFTER Dialysis!'
  },
  {
    id: 'ms-rn-04',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client performing home <mark>Continuous Ambulatory Peritoneal Dialysis (CAPD)</mark> brings their drained overnight effluent bag to clinic showing <mark>cloudy opaque yellow drainage, abdominal rebound tenderness, and fever 38.4°C</mark>. What complication is present?',
    cues: 'Peritoneal Dialysis Emergency | <mark>Cloudy Effluent Bag + Abdominal Pain + Fever</mark>',
    options: [
      { key: 'A', text: 'Normal expected fibrin protein shedding.' },
      { key: 'B', text: '<mark>Acute bacterial Peritonitis</mark> — culture effluent bag immediately, start intraperitoneal/IV broad-spectrum antibiotics, and inspect exit site/asepsis.' },
      { key: 'C', text: 'Expected improvement in peritoneal membrane clearance.' },
      { key: 'D', text: 'Simple mechanical catheter constipation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'PD outflow must ALWAYS look <mark>clear pale yellow</mark> (like apple juice); <mark>cloudy opaque effluent + abdominal pain/rebound + fever</mark> is #1 diagnostic proof of life-threatening <mark>PD peritonitis</mark> (Note: <mark>brown/feculent = bowel perforation; bright red = bleeding</mark>).',
    distractorAudit: {
      A: 'Sepsis Miss: Faint small fibrin strings can occur safely, but uniformly CLOUDY effluent = infection!',
      B: 'Correct Diagnosis & Care: Send sample for Gram stain/cell count/culture + immediate antibiotics.',
      C: 'Opposite Reality: Inflammation scars membrane permeability.',
      D: 'Slow Outflow Trap: Constipation slows/blocks return flow cleanly without making bag cloudy/febrile.'
    },
    masteryRule: 'Peritoneal Dialysis Outflow Should Be CLEAR Pale Yellow; CLOUDY = Peritonitis Emergency; Slow Outflow = Turn Client Side-to-Side + Check Kinks/Constipation!'
  },
  {
    id: 'ms-rn-05',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Differentiating <mark>Acute Kidney Injury (AKI)</mark> phases: a client 10 days after recovering from septic shock suddenly shifts from <mark>300 mL/day concentrated urine into 4,500 mL/day dilute urine with dropping K+ 3.1, Na+ 130, and orthostatic BP 90/56</mark>. Which AKI phase has begun and what is the risk?',
    cues: 'AKI Diuretic Phase | <mark>Oliguric → Sudden 4.5 L/day Polyuria + Hypovolemia/Low K+</mark>',
    options: [
      { key: 'A', text: 'Oliguric phase — restrict all fluids strictly to 500 mL/day.' },
      { key: 'B', text: '<mark>Diuretic phase (tubules recovering flow before concentrating ability returns)</mark> — replace fluids/electrolytes vigilantly to prevent <mark>hypovolemic dehydration, hyponatremia, and hypokalemia</mark>.' },
      { key: 'C', text: 'Total chronic ESRD requiring permanent transplantation.' },
      { key: 'D', text: 'Postrenal prostate obstruction.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the stark reversal between AKI phases: in the <mark>Oliguric phase (UOP < 400 mL/day)</mark>, watch <mark>FVE, pulmonary edema, and HYPERkalemia</mark>; once healed glomeruli flood into the <mark>Diuretic phase (UOP 3–5+ L/day)</mark>, kidneys can’t reabsorb electrolytes/water yet, risking <mark>dehydration shock and HYPOkalemia</mark>!',
    distractorAudit: {
      A: 'Fatal Shock Error: Restricting fluids during 4.5 L/day diuresis causes hypovolemic shock.',
      B: 'Correct AKI Phase Shift: Reverses K+ and volume needs dramatically — monitor daily BUN/Cr/electrolytes & replace fluids safely.',
      C: 'Recovery Transition: Entering diuretic phase signals tubular healing before the Recovery phase.',
      D: 'Outflow Mismatch: Obstruction blocks urine rather than producing 4.5 L/day.'
    },
    masteryRule: 'AKI Phase Switch: Oliguric (<400 mL/day) = Hyperkalemia & Overload Risk; Diuretic (3–5+ L/day) = Hypokalemia, Hyponatremia & Dehydration Risk!'
  },
  {
    id: 'ms-rn-06',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client arrives in the ED writhing with <mark>excruciating 10/10 left flank pain radiating diagonally into the groin/testicle, nausea, diaphoresis, and microscopic hematuria</mark> from <mark>nephrolithiasis (kidney stone)</mark>. After giving prescribed IV ketorolac/morphine, what critical collection task identifies stone type?',
    cues: 'Renal Calculi Protocol | <mark>Flank-to-Groin Colic → Strain Urine + Push Fluids</mark>',
    options: [
      { key: 'A', text: 'Keep client on strict bedrest and restrict water below 600 mL/day.' },
      { key: 'B', text: '<mark>Strain ALL voided urine carefully through a fine-mesh filter funnel</mark> to capture passed calculi for lab analysis, push 2.5–3 L fluids, and encourage ambulation.' },
      { key: 'C', text: 'Place a Foley catheter solely to measure urine color.' },
      { key: 'D', text: 'Give high-dose oral Vitamin C megadoses immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pain control + aggressive hydration + gravity movement pass small (<5 mm) ureteral stones while <mark>straining every drop of urine</mark> catches the stone to guide dietary/med prevention (calcium oxalate vs uric acid purine vs struvite).',
    distractorAudit: {
      A: 'Impaction Trap: Dehydration and immobility halt stone passage.',
      B: 'Correct Bundle: Pain relief + high fluid wash + ambulate + strain EVERY void.',
      C: 'Harmful Risk: Unneeded catheter invites CAUTI.',
      D: 'Stone Fuel Trap: Megadose Vitamin C metabolizes directly into oxalate, worsening calcium oxalate stones!'
    },
    masteryRule: 'Renal Stone = Severe Flank-to-Groin Pain → IV Analgesia/Tamsulosin + Push Fluids + Ambulate + Strain ALL Urine!'
  },
  {
    id: 'ms-rn-07',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two weeks following untreated streptococcal pharyngitis ("strep throat"), a young client develops <mark>smoky cola-colored hematuria, mild periorbital puffy edema around eyes upon waking, oliguria, and BP 164/96 mmHg</mark>. What condition is present?',
    cues: 'Post-Strep Renal Syndrome | <mark>Cola Urine + Periorbital Edema + High BP</mark>',
    options: [
      { key: 'A', text: 'Nephrotic syndrome (low blood pressure and massive frothy lipidemia).' },
      { key: 'B', text: '<mark>Acute Post-Streptococcal Glomerulonephritis (AGN / Nephritic syndrome)</mark> — restrict sodium/fluids if hypertensive/edematous, track daily weights, and control BP.' },
      { key: 'C', text: 'Simple lower urinary cystitis.' },
      { key: 'D', text: 'Neurogenic bladder.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immune complexes inflame glomeruli 1–2 weeks post-Group A Strep, clogging GFR and leaking RBCs (<mark>tea/cola hematuria</mark>), retaining fluid/salt (<mark>hypertension + morning periorbital facial puffiness</mark>). (Contrast <mark>Nephrotic</mark>: massive >3.5g/day frothy proteinuria, hypoalbuminemia, anasarca edema, hyperlipidemia, typically normal/low BP!).',
    distractorAudit: {
      A: 'Syndrome Confusion: Nephrotic presents with normal/low BP, massive proteinuria, severe generalized anasarca, and clear non-bloody frothy urine.',
      B: 'Correct Match: Cola-red hematuria + HTN + post-strep timing = Acute Glomerulonephritis.',
      C: 'No Hypertension/Periorbital: Lower bladder UTI stays localized with dysuria without glomerular edema/HTN.',
      D: 'Obstruction Trap: Normal glomeruli.'
    },
    masteryRule: 'Nephritic (Post-Strep Glomerulonephritis) = Hematuria (Cola Urine) + HTN + Periorbital Edema; Nephrotic = Massive Proteinuria (>3.5 g) + Hypoalbuminemia + Anasarca + Hyperlipidemia!'
  },
  {
    id: 'ms-rn-08',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Near the conclusion of a client’s rapid first hemodialysis session (BUN dropped from <mark>118 down to 42 mg/dL in 3 hours</mark>), the client develops <mark>intense throbbing headache, nausea, restlessness, and new acute confusion</mark>. What dialysis emergency is starting?',
    cues: 'Hemodialysis Brain Shift | <mark>Rapid BUN Drop + Headache + Confusion</mark>',
    options: [
      { key: 'A', text: 'Normal expected hunger at the end of treatment.' },
      { key: 'B', text: '<mark>Dialysis Disequilibrium Syndrome (DDS)</mark> — blood BUN clears faster than brain-barrier urea, pulling free water osmotically into cerebral cells → <mark>slow/stop blood flow rate immediately and notify nephrologist</mark>.' },
      { key: 'C', text: 'Simple fistula clot.' },
      { key: 'D', text: 'Routine hypokalemia improvement.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When early hemodialysis clears blood BUN far faster than urea exits CSF, the osmotic gradient floods brain cells with water causing <mark>cerebral edema and seizures (DDS)</mark>; immediately slow/halt dialysis and administer mannitol/anticonvulsants if needed (prevent by starting slow shorter initial HD sessions!).',
    distractorAudit: {
      A: 'Fatal Miss: Headache + agitation + confusion during/post-first HD signals cerebral edema.',
      B: 'Correct Emergency: Dialysis Disequilibrium Syndrome → slow/stop HD immediately to halt seizure/herniation.',
      C: 'Symptom Mismatch: Graft thrombosis causes silent arm shunt, not sudden encephalopathy.',
      D: 'Opposite Severity: Mental status decline demands rescue.'
    },
    masteryRule: 'First/Fast HD + Headache + Nausea + Confusion/Twitching = Dialysis Disequilibrium Syndrome → SLOW/STOP HD Immediately!'
  },
  {
    id: 'ms-rn-09',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Reviewing a hospitalized client’s medication list before an <mark>abdominal CT scan with IV iodinated contrast dye</mark>, the nurse checks renal labs (<mark>Cr 1.6 mg/dL</mark>) and medication administration. Which oral drug MUST be <mark>held at the time of contrast and for 48 hours AFTER</mark> until renal function re-verifies safe?',
    cues: 'Contrast-Induced AKI & Drug Hold | <mark>IV Iodinated Contrast + Metformin</mark>',
    options: [
      { key: 'A', text: 'Oral calcium carbonate 500 mg.' },
      { key: 'B', text: '<mark>Metformin (Glucophage)</mark> — contrast AKI impairs metformin clearance, triggering fatal <mark>lactic acidosis</mark>.' },
      { key: 'C', text: 'Oral levothyroxine 50 mcg.' },
      { key: 'D', text: 'Oral docusate 100 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Iodinated IV radiocontrast can trigger transient contrast nephropathy (<mark>hydrate well with IV 0.9% NS pre/post!</mark>), which traps renally cleared <mark>Metformin</mark> and triggers catastrophic <mark>lactic acidosis</mark> unless held 48h and until creatinine normalizes.',
    distractorAudit: {
      A: 'No Contrast Interaction: Calcium carbonate doesn’t cause lactic acidosis.',
      B: 'Correct Mandatory Hold: Hold Metformin ≥ 48h around IV contrast until Cr confirms clear (also assess iodine/kidney baseline + IV NS hydration!).',
      C: 'Safe Morning Maintenance: Non-nephrotoxic.',
      D: 'Safe Stool Softener: Non-systemic.'
    },
    masteryRule: 'IV Contrast CT/Cath Protocol = Hydrate 0.9% NS Before/After + Check Creatinine + HOLD Metformin 48 Hrs Post-Procedure!'
  },
  {
    id: 'ms-rn-10',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Categorize the etiology of <mark>Prerenal, Intrarenal (Intrinsic), and Postrenal Acute Kidney Injury (AKI)</mark>: which client scenario exemplifies <mark>Prerenal AKI</mark>?',
    cues: 'AKI Etiology Classification | <mark>Hypoperfusion Upstream vs Tubular Damage vs Downstream Blockage</mark>',
    options: [
      { key: 'A', text: 'Benign prostatic hyperplasia (BPH) and obstructing bilateral kidney stones.' },
      { key: 'B', text: '<mark>Massive GI hemorrhage / cardiogenic shock / severe dehydration dropping MAP below 60 mmHg</mark> (normal healthy kidneys starved of blood flow; <mark>BUN:Cr > 20:1</mark>).' },
      { key: 'C', text: 'Prolonged IV gentamicin aminoglycoside and rhabdomyolysis myoglobin injuring renal tubules directly.' },
      { key: 'D', text: 'Bladder tumor occluding both ureteral orifices.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prerenal AKI = inadequate <mark>blood flow reaching intact kidneys</mark> (shock, dehydration, severe HF/burns)—rapidly reversible if perfused promptly before progressing into Intrinsic Acute Tubular Necrosis (ATN); BPH/stones = Postrenal; gentamicin/NSAIDs/contrast = Intrarenal.',
    distractorAudit: {
      A: 'Postrenal AKI: Downstream outflow blockage.',
      B: 'Correct Prerenal AKI: Upstream blood pressure/volume drop starving intact nephrons.',
      C: 'Intrarenal (ATN): Direct nephrotoxic cellular injury.',
      D: 'Postrenal AKI: Obstructive uropathy.'
    },
    masteryRule: 'AKI Types: Prerenal = Hypovolemia/Shock/HF ("Low Flow"); Intrarenal = Gentamicin/Contrast/Myoglobin/Glomerulonephritis ("Damaged Filter"); Postrenal = BPH/Stones/Blocked Foley ("Clogged Pipe").'
  },
  {
    id: 'ms-rn-11',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client with <mark>chronic kidney disease (CKD Stage 4)</mark> about appropriate meal choices, which dietary tray item requires <mark>immediate dietitian removal</mark>?',
    cues: 'CKD Renal Diet Restrictions | <mark>Low K+ • Low PO4 • Low Na+ • Controlled Protein</mark>',
    options: [
      { key: 'A', text: 'White bread, grilled chicken breast (measured portion), unsalted green beans, and chilled apple slices.' },
      { key: 'B', text: '<mark>Baked russet potato with skin, orange juice, lentil soup, processed canned ham, and chocolate pudding</mark>.' },
      { key: 'C', text: 'Egg white omelet with blueberries and toasted English muffin.' },
      { key: 'D', text: 'Steamed white rice, grapes, and baked fish.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pre-dialysis CKD restricts <mark>potassium (potatoes, OJ, bananas, tomatoes, lentils), phosphorus (chocolate, cola, dairy, nuts, bran), sodium (canned/cured ham)</mark>, and moderates excessive protein burden while shifting to high-biologic quality (egg whites) once on dialysis.',
    distractorAudit: {
      A: 'Safe Renal Tray: Apples, green beans, white bread, and portioned chicken stay low in K/PO4/Na.',
      B: 'Correct Violations Caught: Huge potassium (potato/OJ/lentils), sodium (ham), and phosphorus (chocolate/beans) overload!',
      C: 'Safe Renal Breakfast: Egg whites provide pure protein with zero yolk phosphorus; blueberries are low K+.',
      D: 'Safe Renal Option: Rice and grapes are low-K+/PO4.'
    },
    masteryRule: 'Renal CKD Diet = Low K+ (No OJ/Bananas/Potatoes/Tomatoes), Low PO4 (No Dairy/Colas/Chocolate/Nuts), Low Na+ (No Canned/Deli Meats); Dialysis Needs Higher Protein!'
  },
  {
    id: 'ms-rn-12',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>autosomal dominant polycystic kidney disease (PKD)</mark> presents with BP 168/98 mmHg, bilateral flank fullness, and hematuria. Which bedside intervention/teaching prevents cyst rupture and progression to ESRD?',
    cues: 'Polycystic Kidney Disease (PKD) | <mark>BP Control + Protect Flanks + No Aspirin/NSAIDs</mark>',
    options: [
      { key: 'A', text: 'Participate freely in high-impact tackle football and heavy weight lifting.' },
      { key: 'B', text: '<mark>Strict antihypertensive control (ACEi/ARB), prompt UTI antibiotic treatment, avoidance of contact sports/constipation/NSAIDs, and adequate hydration</mark>.' },
      { key: 'C', text: 'Take high-dose daily naproxen for dull flank soreness.' },
      { key: 'D', text: 'Perform deep vigorous abdominal palpation over enlarged kidneys daily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Enlarged fluid-filled cysts destroy renal parenchyma and cause severe renin-mediated <mark>hypertension</mark> (leading cause of death alongside berry cerebral aneurysms!); control BP tightly, avoid flank trauma/NSAIDs/dehydration, and monitor neurological headaches.',
    distractorAudit: {
      A: 'Cyst Rupture Hazard: Blunt trauma ruptures brittle cystic kidneys.',
      B: 'Correct Bundle: Strict BP + avoid nephrotoxins/trauma + treat UTIs promptly.',
      C: 'Nephrotoxic Hemorrhage Trap: NSAIDs accelerate CKD failure and cyst bleeding.',
      D: 'Trauma Hazard: Deep flank pressure risks cyst hemorrhage.'
    },
    masteryRule: 'PKD = Strict BP Control (ACEi/ARB) + NO Contact Sports/NSAIDs + Prompt UTI Cure + Watch Sudden Worst Headache (Cerebral Berry Aneurysm!).'
  },
  {
    id: 'ms-rn-13',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Two hours into a hemodialysis run, a client suddenly turns pale, yawns repeatedly, complains of calf cramping, and BP drops from <mark>136/80 down to 82/48 mmHg</mark>. What is the dialysis nurse’s immediate action?',
    cues: 'Intradialytic Hypotension | <mark>Sudden Yawning + Muscle Cramps + BP 82/48</mark>',
    options: [
      { key: 'A', text: 'Increase ultrafiltration fluid removal speed to finish faster.' },
      { key: 'B', text: '<mark>Lower head of chair flat / Trendelenburg, reduce/halt ultrafiltration fluid removal temporarily, and infuse a rapid 100–250 mL 0.9% NS bolus per dialyzer line</mark>.' },
      { key: 'C', text: 'Give oral hydralazine 25 mg immediately.' },
      { key: 'D', text: 'Disconnect needles blindly leaving air in tubing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Excessive rapid fluid pulling outpaces vascular refill, crashing BP; immediately <mark>stop ultrafiltration, lay client flat/legs elevated, and bolus isotonic 0.9% saline</mark> directly through the dialysis venous line.',
    distractorAudit: {
      A: 'Worsens Shock: Pulling more fluid accelerates cardiovascular arrest.',
      B: 'Correct Intradialytic Rescue: Restores central intravascular pressure immediately.',
      C: 'Fatal Drop: Vasodilators kill hypotensive shock.',
      D: 'Air Embolism Hazard: Follow controlled blood-line clamps, never panic disconnect with open lines.'
    },
    masteryRule: 'Intradialytic Hypotension (Yawning/Cramps/Dizziness) = Halt Ultrafiltration + Lay Flat/Legs Up + 0.9% NS Bolus via Circuit!'
  },
  {
    id: 'ms-rn-14',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>end-stage renal disease (ESRD)</mark> presents with pruritic dry skin dusted in fine white crystalline powder (<mark>uremic frost</mark>), pericardial chest friction rub, metallic halitosis, and lethargy. What urgent treatment is indicated?',
    cues: 'Severe Uremia Complications | <mark>Uremic Frost + Uremic Pericarditis</mark>',
    options: [
      { key: 'A', text: 'Routine outpatient moisturizing lotion alone.' },
      { key: 'B', text: '<mark>Urgent initiation of hemodialysis</mark> to clear toxic nitrogenous wastes causing <mark>uremic pericarditis and encephalopathy</mark>.' },
      { key: 'C', text: 'High-protein beef liver diet supplement.' },
      { key: 'D', text: 'Discontinue all kidney appointments since uremia stabilized.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Azotemia/uremia crystallizes urea onto sweat (<mark>uremic frost</mark>), irritates the pericardial sac (<mark>uremic pericarditis</mark>—risking hemorrhagic tamponade!), and blunts consciousness—an <mark>absolute emergency indication for STAT hemodialysis</mark> ("AEIOU": Acidosis, Electrolytes K+, Intoxication, Overload, Uremia)!',
    distractorAudit: {
      A: 'Failure to Treat: Topical cream doesn’t resolve fatal pericarditis/uremia.',
      B: 'Correct Emergent Action: Urgent dialysis resolves uremic pericarditis & encephalopathy.',
      C: 'Worsens BUN/Uremia: Extra dietary protein floods urea higher.',
      D: 'Fatal Neglect: End-stage uremia progresses to coma and cardiac tamponade.'
    },
    masteryRule: 'Urgent Dialysis Indications ("AEIOU") = Refractory Acidosis, Electrolytes (K+ > 6.5), Ingestion/Toxicity, Overload (Pulmonary Edema), Uremia (Pericarditis/Frost/Encephalopathy).'
  },
  {
    id: 'ms-rn-15',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching an older female client recurrent <mark>UTI / cystitis prevention</mark> after completing trimethoprim-sulfamethoxazole, which habit most effectively stops re-infection?',
    cues: 'Recurrent UTI Prevention | <mark>Hygiene • Post-Coital Voiding • Cotton Underwear</mark>',
    options: [
      { key: 'A', text: 'Take scented bubble baths nightly and wear tight synthetic leggings.' },
      { key: 'B', text: '<mark>Void promptly BEFORE and IMMEDIATELY AFTER sexual intercourse, wipe front-to-back, hydrate 2–3 L daily, wear breathable cotton underwear, and avoid spermicides/diaphragms/douching</mark>.' },
      { key: 'C', text: 'Hold urine purposefully for 8–10 hours daily to stretch bladder capacity.' },
      { key: 'D', text: 'Stop antibiotics on day 3 once burning resolves cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Post-coital voiding flushes ascending urethral flora immediately; cotton underwear, front-to-back wiping, regular q2–4h voiding, generous hydration, and avoiding irritating bubble baths/douches block bacterial adherence.',
    distractorAudit: {
      A: 'Urethral Irritation: Scented soaps/bubble baths strip protective mucosa.',
      B: 'Correct Prevention Bundle: Cuts recurrent E. coli colonization dramatically.',
      C: 'Stasis Incubation: Holding stagnant bladder urine breeds rapid bacteria.',
      D: 'Resistant Relapse: Always finish full prescribed antibiotic course.'
    },
    masteryRule: 'UTI Prevention = Void Post-Coitus + Wipe Front-to-Back + Cotton Underwear + Hydrate 2–3 L + Finish Full Abx + Avoid Bubble Baths/Douches.'
  },
  {
    id: 'ms-rn-16',
    domains: ['renal'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspecting an inpatient receiving <mark>extracorporeal shock wave lithotripsy (ESWL)</mark> 4 hours ago for a right kidney stone, the nurse observes moderate flank bruising and pink-tinged urine. What teaching/monitoring is accurate?',
    cues: 'Post-ESWL Recovery | <mark>Expected Hematuria/Bruising vs Obstruction</mark>',
    options: [
      { key: 'A', text: 'Call emergency OR immediately because mild pink urine and flank ecchymosis after shock waves are unexpected hemorrhage.' },
      { key: 'B', text: '<mark>Reassure client that mild hematuria for 24–48h and localized flank bruising are expected; continue straining all urine for gravel fragments, push hydration, and report fever, severe unremitting pain, or persistent dark clots</mark>.' },
      { key: 'C', text: 'Keep client on strict NPO bedrest for 72 hours.' },
      { key: 'D', text: 'Withhold all oral fluids until urine clears.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acoustic shock waves fracture calculi into sand ("gravel"), transiently bruising renal capsule tissue (mild self-limiting pink urine x1–2 days and surface ecchymosis); push water and strain urine while watching infection/obstruction red flags.',
    distractorAudit: {
      A: 'False Panic: Mild transient hematuria/bruising is completely expected post-ESWL.',
      B: 'Correct Guidance: Encourages fragment passage and identifies true red flags (fever/chills, heavy clots, anuria).',
      C: 'Delays Passage: Walking helps stone sand descend smoothly.',
      D: 'Obstruction Trap: Hydration washes fragments past ureters.'
    },
    masteryRule: 'Post-ESWL = Mild Pink Urine (24–48h) & Flank Bruise Expected → Push Fluids + Ambulate + Strain Gravel; Fever/Severe Clots/Anuria = Call MD!'
  },
  {
    id: 'ms-rn-17',
    domains: ['renal'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When performing <mark>peritoneal dialysis (PD) exchanges</mark> at bedside, which nursing practices prevent infectious peritonitis and ensure smooth dialysate outflow? (Select all that apply.)',
    cues: 'PD Procedure Rules | <mark>Warm Bag • Sterile Mask/Technique • Gravity Slow Drain Fix</mark>',
    options: [
      { key: 'A', text: 'Warm dialysate bag cleanly using a <mark>dry electric warming pad or approved incubator</mark> (NEVER microwave!) to body temperature ~37°C to dilate peritoneal vessels and prevent cramping.' },
      { key: 'B', text: 'Have BOTH nurse and client wear surgical masks during open sterile connection spikes/caps with doors/windows closed.' },
      { key: 'C', text: 'If outflow stops sluggishly before all 2 L drains, <mark>reposition client gently side-to-side, raise HOB, check for clamped/kinked tubing, and assess for constipation</mark>.' },
      { key: 'D', text: 'Use a microwave oven on high for 90 seconds to warm PD bags rapidly.' },
      { key: 'E', text: 'Record exact inflow volume vs outflow volume strictly (<mark>negative balance = fluid retention; positive outflow = net UF fluid removed</mark>).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Microwaving creates lethal hot spots burning peritoneum and breaks dextrose into toxic glucose-degradation products; aseptic masking, dry warming, turning side-to-side for omentum obstruction, and strict I&O balancing keep PD safe.',
    distractorAudit: {
      A: 'Correct Warming: Warmth improves peritoneal clearance and comfort.',
      B: 'Correct Asepsis: Prevents oral Staph/Strep catheter contamination.',
      C: 'Correct Drainage Fix: Repositioning floats catheter tip off bowel/omentum cleanly (never pull catheter!).',
      D: 'Burn Hazard: NEVER microwave PD bags.',
      E: 'Correct Tracking: Retained fluid overload warns of obstruction or peritoneal failure.'
    },
    masteryRule: 'PD Rules = Dry Warmer ONLY (NO Microwave!), Masks On Both When Connecting, Slow Drain → Turn Client/Check Constipation, Cloudy Effluent = Peritonitis!'
  },
  {
    id: 'ms-rn-18',
    domains: ['renal'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which chronic systemic manifestations of <mark>End-Stage Renal Disease (CKD Stage 5)</mark> require targeted medication and supportive nursing care? (Select all that apply.)',
    cues: 'CKD Multisystem Effects | <mark>Epoetin Anemia • Renal Osteodystrophy • K+/PO4 Retention</mark>',
    options: [
      { key: 'A', text: '<mark>Normocytic anemia</mark> from failing kidney erythropoietin production (treated with Epoetin alfa + iron, keeping Hgb target ≤ 10–11 g/dL).' },
      { key: 'B', text: '<mark>Renal osteodystrophy</mark> (brittle bones from low calcitriol Vitamin D + hypocalcemia + hyperphosphatemia triggering secondary hyperparathyroidism).' },
      { key: 'C', text: '<mark>Hypertension, fluid overload, hyperkalemia, and metabolic acidosis</mark>.' },
      { key: 'D', text: 'Hyperactive polyuria exceeding 6 liters/day persistently throughout end-stage anuria.' },
      { key: 'E', text: '<mark>Pruritus, uremic frost, peripheral neuropathy, and platelet dysfunction bruising</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'End-stage nephron loss loses EPO (anemia), Vitamin D activation (osteodystrophy), H+/K+/Na+/water clearance (acidosis/HTN/hyperkalemia/edema), and toxin clearance (platelet dysfunction, frost, itch, neuropathy).',
    distractorAudit: {
      A: 'Correct CKD Effect: Missing renal erythropoietin.',
      B: 'Correct CKD Effect: Calcium loss + phosphate retention leaches bone.',
      C: 'Correct CKD Effect: Classic retention triad.',
      D: 'Opposite Stage: End-stage CKD progresses to oliguria/anuria (<100–400 mL/day).',
      E: 'Correct CKD Effect: Uremic toxins impair platelet aggregation cleanly.'
    },
    masteryRule: 'CKD Complications = Anemia (Low EPO), Bone Fractures (↓Vit D/↑PO4), Hyperkalemia, Fluid Overload/HTN, Acidosis, Bleeding, Pruritus!'
  },
  {
    id: 'ms-rn-19',
    domains: ['renal'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications are nephrotoxic</mark> and require intense renal function (creatinine/BUN/UOP) vigilance or avoidance in clients with underlying chronic kidney disease? (Select all that apply.)',
    cues: 'Nephrotoxic Medication Watch | <mark>Protect Remaining Nephrons</mark>',
    options: [
      { key: 'A', text: '<mark>NSAIDs (ketorolac, ibuprofen, naproxen, celecoxib)</mark> constricting afferent renal arterioles.' },
      { key: 'B', text: '<mark>Aminoglycosides (gentamicin, tobramycin, amikacin) and high-trough Vancomycin</mark>.' },
      { key: 'C', text: '<mark>IV Iodinated Radiocontrast Dye and Amphotericin B</mark>.' },
      { key: 'D', text: 'Standard weight-appropriate acetaminophen (for fever without cirrhosis).' },
      { key: 'E', text: '<mark>Cisplatin chemotherapy and Lithium / Cyclosporine</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'NSAIDs, aminoglycosides, vancomycin, contrast dye, amphotericin B, cisplatin, cyclosporine, and lithium directly injure glomeruli/tubules—always verify Cr before dosing and pick acetaminophen for simple fever/ache when liver intact.',
    distractorAudit: {
      A: 'Correct Nephrotoxin: NSAIDs cause severe acute-on-chronic kidney injury.',
      B: 'Correct Nephrotoxin: Require strict trough & Cr monitoring.',
      C: 'Correct Nephrotoxin: Requires pre-hydration / prophylaxis.',
      D: 'Renally Safe Choice: Acetaminophen metabolizes via liver, sparing kidneys.',
      E: 'Correct Nephrotoxin: Monitor renal panels and drug levels tightly.'
    },
    masteryRule: 'Kidney Killers to Avoid/Monitor = NSAIDs, Gentamicin/Vancomycin, IV Contrast, Amphotericin B, Cisplatin, Cyclosporine, Lithium (Use Acetaminophen if Liver Intact!).'
  },
  {
    id: 'ms-rn-20',
    domains: ['renal'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Following <mark>renal kidney transplant surgery</mark> 16 hours ago, which findings indicate <mark>acute transplant organ rejection OR severe post-op vascular thrombosis</mark> requiring immediate surgical alert? (Select all that apply.)',
    cues: 'Post-Renal Transplant Alerts | <mark>Rejection vs Healthy Brisk Diuresis</mark>',
    options: [
      { key: 'A', text: '<mark>Sudden plunge in urine output (< 30 mL/hr or abrupt anuria)</mark> after brisk initial post-op output.' },
      { key: 'B', text: '<mark>New fever, tenderness/swelling over the lower abdominal graft site, rising BUN/Creatinine, and sudden weight gain/HTN</mark>.' },
      { key: 'C', text: 'Clear brisk diuresis of 120 mL/hr paired with dropping serum creatinine.' },
      { key: 'D', text: 'New severe arterial graft-site pain with sudden drop in hemoglobin.' },
      { key: 'E', text: 'Explain to client that lifelong daily <mark>immunosuppressive therapy (tacrolimus/mycophenolate/prednisone)</mark> must NEVER be skipped.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Immediate drop in graft urine output + fever + swollen tender iliac fossa graft + climbing Cr signals acute rejection or arterial thrombosis; lifelong multi-agent immunosuppression (taken exact times daily—avoid grapefruit w/ tacrolimus/cyclosporine!) preserves graft survival.',
    distractorAudit: {
      A: 'Correct Emergency: Transplanted kidneys produce immediate brisk diuresis; sudden cutoff demands STAT Doppler ultrasound.',
      B: 'Correct Acute Rejection Cues: Graft tenderness + fever + ↑Cr + fluid retention.',
      C: 'Expected Healthy Success: Ideal reperfusion outcome.',
      D: 'Correct Vascular Bleed Alert: Iliac anastomosis hemorrhage.',
      E: 'Correct Lifelong Mandate: Stopping immunosuppressants triggers immediate hyperacute/acute rejection.'
    },
    masteryRule: 'Kidney Transplant Red Flags = Sudden Drop in UOP, Tender/Swollen Graft, Fever, ↑Creatinine/Weight; Lifelong Immunosuppressants (No Grapefruit w/ Tacrolimus!).'
  },

  // ==================== DOMAIN 18: neuro-msk (17 Single + 5 SATA = 22 new; +3 existing = 25 total) ====================
  {
    id: 'ms-nm-01',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client arrives in the ED with sudden <mark>left facial droop, arm drift, and slurred dysarthria beginning 45 minutes ago (FAST positive)</mark>. Vital signs show BP 174/94 mmHg. What diagnostic step MUST be completed <mark>FIRST BEFORE giving IV Alteplase (tPA)</mark>?',
    cues: 'Acute Stroke Door-to-CT Mandate | <mark>Ischemic vs Hemorrhagic First Step</mark>',
    options: [
      { key: 'A', text: 'Administer oral aspirin 325 mg right in triage.' },
      { key: 'B', text: '<mark>Perform a STAT non-contrast CT scan of the head</mark> immediately to rule out hemorrhagic stroke (intracerebral bleed).' },
      { key: 'C', text: 'Start IV heparin infusion while waiting for MRI next morning.' },
      { key: 'D', text: 'Give sips of water to test speech hydration.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Ischemic and hemorrhagic strokes look identical clinically at bedside; giving thrombolytics/aspirin/heparin to a brain hemorrhage kills the patient instantly—a <mark>STAT non-contrast head CT</mark> within 25 minutes determines safe eligibility for IV Alteplase (< 3–4.5 hrs from "last known well").',
    distractorAudit: {
      A: 'Fatal Bleed Risk: Antiplatelets never precede ruling out hemorrhage on CT.',
      B: 'Correct #1 Mandate: Non-contrast CT differentiates blood (bright white) from ischemia immediately.',
      C: 'Contraindicated Error: Acute stroke triage forbids blind anticoagulation pre-CT.',
      D: 'Aspiration Risk: ALWAYS keep suspected stroke NPO until formal bedside dysphagia swallow screen passes!'
    },
    masteryRule: 'Acute Stroke Checklist = 1) Exact "Last Known Well" Time (< 4.5h tPA!), 2) STAT Non-Contrast Head CT BEFORE Any Aspirin/tPA, 3) NPO Until Dysphagia Screen!'
  },
  {
    id: 'ms-nm-02',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following a <mark>right posterior total hip arthroplasty</mark>, the nurse assists the client transferring and turning in bed. Which movement or position <mark>DISLOCATES the fresh prosthetic hip joint</mark> and MUST be prevented?',
    cues: 'Total Hip Replacement Precautions | <mark>No Flexion > 90° • No Adduction • No Internal Rotation</mark>',
    options: [
      { key: 'A', text: 'Keeping a triangular wedge abduction pillow snugly between both thighs when turning.' },
      { key: 'B', text: '<mark>Bending forward past 90° to tie shoes/sit on a low toilet, crossing legs/ankles, or rotating surgical toes inward (adduction)</mark>.' },
      { key: 'C', text: 'Using an elevated toilet seat riser and long-handled reacher sock aid.' },
      { key: 'D', text: 'Sleeping supine with toes pointing neutrally straight upward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Flexing the hip acutely (> 90°), crossing legs past midline (adduction), or turning toes inward pops the posterior prosthetic femoral head straight backward out of the acetabular cup (<mark>sudden severe pain, shortened externally/internally rotated leg, audible pop</mark>).',
    distractorAudit: {
      A: 'Correct Protection: Abduction pillow prevents adduction crossing.',
      B: 'Correct Dislocation Traps: Strictly ban > 90° bend, crossing legs, low chairs/toilets.',
      C: 'Correct Equipment: Keeps hip angle safely > 90° open.',
      D: 'Correct Neutral Position: Maintains alignment safely.'
    },
    masteryRule: 'Posterior Total Hip Bans = NO Crossing Legs (Use Abduction Pillow), NO Bending Hip > 90° (High Toilet Seat + Reacher!), Sudden Short Leg + Groin Pain = Dislocation!'
  },
  {
    id: 'ms-nm-03',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When caring for a client in <mark>continuous Buck’s traction or skeletal skeletal traction</mark> for a fractured femur awaiting surgical pinning, which equipment check is non-negotiable on every shift?',
    cues: 'Orthopedic Traction Integrity | <mark>Weights Hang Free • Never Lift Without Order</mark>',
    options: [
      { key: 'A', text: 'Rest the iron weights gently on the foot of the bed frame when changing bed linens.' },
      { key: 'B', text: '<mark>Verify ropes stay aligned in pulley grooves and traction weights hang FREELY in clear air off the floor without touching bed frames, while maintaining continuous alignment (never remove weights manually!)</mark>.' },
      { key: 'C', text: 'Cut knotted ends short if weights slide near the floor.' },
      { key: 'D', text: 'Remove weights every 4 hours during turning so client rests comfortably.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Weights resting on the floor or frame instantly zero out bone-pulling force, slamming sharp fractured bone ends into painful muscle spasms; <mark>weights hang freely 24/7 unless explicitly ordered otherwise by surgeon</mark> (for skeletal pins: check serous drainage vs purulent pin-site osteomyelitis!).',
    distractorAudit: {
      A: 'Break in Traction: Resting weights collapses bone alignment immediately.',
      B: 'Correct Standard: Continuous hanging weights + free pulleys + neurovascular 6 Ps checks.',
      C: 'Improper Fix: Never cut ropes—pull client calmly up toward head of bed if slipping down.',
      D: 'Muscle Spasm Trauma: Intermittent removal breaks continuous reduction.'
    },
    masteryRule: 'Traction Rule #1: Weights Hang FREELY 24/7 (Never Touch Floor/Bed, Never Lift During Bed-Making, Keep Center Alignment!).'
  },
  {
    id: 'ms-nm-04',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older client arrives in the ophthalmology clinic reporting <mark>sudden severe unilateral eye pain, brow ache, nausea/vomiting, rainbow halos around lights, blurred vision, and a rock-hard globe on gentle exam</mark>. Which medication MUST be AVOIDED completely?',
    cues: 'Acute Angle-Closure Glaucoma | <mark>Sudden Eye Pain + Halos + Nausea</mark>',
    options: [
      { key: 'A', text: 'Immediate pupil-constricting miotic drops (Pilocarpine) and IV Acetazolamide/Mannitol.' },
      { key: 'B', text: '<mark>Anticholinergic mydriatic pupil-dilating drops (Atropine, Tropicamide, Scopolamine, Diphenhydramine)</mark>.' },
      { key: 'C', text: 'Topical beta-blocker Timolol eye drops.' },
      { key: 'D', text: 'Urgent ophthalmology laser iridotomy referral.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acute <mark>angle-closure glaucoma</mark> traps aqueous humor behind a dilated/blocked iris angle, spiking IOP > 50–60 mmHg into permanent optic nerve blindness within hours; <mark>mydriatic/anticholinergic drugs (atropine) dilate the pupil wider and seal trabecular drainage shut catastrophically</mark>!',
    distractorAudit: {
      A: 'Correct Emergency: Miotics pull iris away from trabecular meshwork while acetazolamide/mannitol drop aqueous volume.',
      B: 'Correct Hazard Caught: Atropine/anticholinergics trigger irreversible blindness in narrow-angle glaucoma!',
      C: 'Helpful Aqueous Drop: Beta-blocker drops reduce aqueous production safely.',
      D: 'Definitive Cure: Laser peripheral iridotomy drains pressure permanently.'
    },
    masteryRule: 'Acute Angle-Closure Glaucoma (Sudden Eye Pain + Nausea + Halos) = Medical Emergency! Give Miotics (Pilocarpine) + Acetazolamide + Mannitol; NEVER Atropine/Anticholinergics!'
  },
  {
    id: 'ms-nm-05',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client reports sudden onset of <mark>"flashing lights (photopsia), dozens of black floating spots, and a dark gray curtain slowly falling across my left visual field"</mark> without eye pain. What diagnosis demands urgent surgical posture?',
    cues: 'Ocular Retinal Emergency | <mark>Painless Flashing Lights + Floaters + Falling Curtain</mark>',
    options: [
      { key: 'A', text: 'Gradual chronic open-angle glaucoma.' },
      { key: 'B', text: '<mark>Acute Retinal Detachment</mark> — keep supine/position head so gravity settles detached retina back against choroid, cover both eyes gently if ordered, avoid straining/jerking, and refer STAT to retinal surgeon.' },
      { key: 'C', text: 'Routine age-related presbyopia.' },
      { key: 'D', text: 'Viral pink-eye conjunctivitis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Painless <mark>photopsia flashes + shower of floaters + advancing visual curtain</mark> signals separation of the neurosensory retina from pigment epithelium (<mark>Retinal Detachment</mark>) requiring immediate ophthalmologic repair to save sight.',
    distractorAudit: {
      A: 'Chronic Loss Trap: Open-angle glaucoma steals peripheral vision slowly over years without acute flashes/curtain.',
      B: 'Correct Recognition & Care: Supine/dependent positioning + calming bedrest prevents further retinal tearing.',
      C: 'Benign Trap: Reading glasses issue causes zero curtain/flashes.',
      D: 'Surface Infection Trap: No redness/purulent discharge present.'
    },
    masteryRule: 'Painless Flashing Lights + Floaters + Dark Curtain = Retinal Detachment Emergency (Call Ophthalmologist STAT; Protect Eye + Bedrest + Post-Op Gas Bubble Head-Down Rule!).'
  },
  {
    id: 'ms-nm-06',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During acute exacerbation of <mark>Ménière’s disease (inner-ear endolymphatic hydrops)</mark>, a client suffers violent spinning <mark>vertigo, roaring unilateral tinnitus, nausea, and hearing fluctuation</mark>. What immediate nursing action prevents falls and vomiting injury?',
    cues: 'Meniere Vertigo Crisis | <mark>Spinning Room + Tinnitus + Hearing Loss</mark>',
    options: [
      { key: 'A', text: 'Walk client promptly around bright flashing hallways to recalibrate inner ear balance.' },
      { key: 'B', text: '<mark>Keep client flat/quiet in a darkened room with head kept STILL</mark>, raise protective side rails, avoid sudden movement/glare, administer antiemetic/antihistamine (meclizine), and teach long-term <mark>low-sodium diet (< 1,500–2,000 mg) + limit caffeine/alcohol/nicotine</mark>.' },
      { key: 'C', text: 'Encourage shaking head briskly side-to-side to clear fluid.' },
      { key: 'D', text: 'Serve salty broth and strong espresso.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Excess inner-ear endolymph fluid stretches vestibular canals; <mark>motionless quiet dark rest</mark> curbs severe vertigo falls, while a chronic <mark>low-sodium diet + diuretics</mark> and caffeine/nicotine ban minimize endolymph fluid overload.',
    distractorAudit: {
      A: 'Fall/Vomiting Disaster: Movement in bright lights amplifies rotary vertigo and falls.',
      B: 'Correct Acute & Chronic Plan: Immobilize head gently + meclizine + low-Na/no-caffeine fluids.',
      C: 'Triggers Violent Emesis: Sudden head turns worsen labyrinth firing.',
      D: 'Fluid/Vasoconstrictor Triggers: Salt retains endolymph; caffeine spasms cochlear arteries.'
    },
    masteryRule: 'Meniere’s Disease Triad = Vertigo + Tinnitus + Sensorineural Hearing Loss → Quiet Dark Bed + Keep Head Still + Meclizine + Low-Sodium Diet (Avoid Caffeine/Alcohol/Smoking!).'
  },
  {
    id: 'ms-nm-07',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'One day following <mark>right below-knee amputation (BKA)</mark> for diabetic gangrene, which positioning strategy prevents fatal <mark>hip and knee flexion contractures</mark> that would ruin future prosthesis fitting?',
    cues: 'Post-Amputation Positioning | <mark>Prevent Flexion Contractures + Phantom Pain Is Real!</mark>',
    options: [
      { key: 'A', text: 'Prop the residual knee permanently propped high over two soft pillows all shift.' },
      { key: 'B', text: '<mark>Avoid chronic pillow elevation under stump after first 24–48h (never place pillow under knee), have client lie PRONE on stomach for 20–30 minutes 3–4 times daily</mark> to stretch hip flexors flat, and wrap stump with figure-8 elastic compression.' },
      { key: 'C', text: 'Keep head of bed constantly at 75° High-Fowler all day and night.' },
      { key: 'D', text: 'Tell the client burning aching pain felt inside the missing amputated foot is purely imaginary anxiety.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Propping stumps on pillows or sitting perpetually upright flexes hips and knees into permanent contractures disabling prosthetic gait; <mark>daily prone positioning extends hip flat</mark>, <mark>figure-8 wrapping cones residual limb</mark>, and <mark>phantom limb pain is real neuropathic firing</mark> (treat with gabapentin/calcitonin/analgesia!).',
    distractorAudit: {
      A: 'Contracture Trap: Prolonged pillow propping creates permanent knee flexion deformity!',
      B: 'Correct Bundle: Prone hip-extension stretches + figure-8 shrinkage + keep heavy tourniquet visibly at bedside day 1.',
      C: 'Hip Contracture Trap: Constant high sitting shortens psoas/hip flexors.',
      D: 'Unethical Dismissal: Phantom limb pain is real peripheral/central neural pain requiring true treatment.'
    },
    masteryRule: 'Amputation Care = Avoid Chronic Pillows Under Stump/Knee + Lie PRONE 20–30 Min Daily (Hip Extension!) + Figure-8 Wrap + Treat Real Phantom Pain + Bedside Tourniquet!'
  },
  {
    id: 'ms-nm-08',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>Myasthenia Gravis (MG)</mark> admitted with respiratory weakness shows <mark>severe ptosis, weak swallow, nasal voice, and declining negative inspiratory force (NIF)</mark>. How does the bedside team determine <mark>Myasthenic Crisis (under-medicated)</mark> vs. <mark>Cholinergic Crisis (anticholinesterase overdose)</mark> if clinical history is unclear?',
    cues: 'MG Dual Crises | <mark>Airway First → Edrophonium Test + Atropine Standby</mark>',
    options: [
      { key: 'A', text: 'Look for pinpoint pupils, profuse salivation/sweating/diarrhea/bradycardia (SLUDGE) confirming Cholinergic overdose vs weak dry dyspnea confirming Myasthenic under-dosing (giving <mark>Edrophonium/Tensilon test cautiously while keeping Atropine + Intubation tray at bedside</mark>).' },
      { key: 'B', text: 'Immediately inject a triple dose of pyridostigmine IV before assessing secretions.' },
      { key: 'C', text: 'Infuse gentamicin or magnesium sulfate to boost muscle tone.' },
      { key: 'D', text: 'Give strong oral sedatives to rest diaphragm fatigue.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Both crises cause deadly respiratory muscle paralysis! <mark>Cholinergic overdose</mark> shows excessive parasympathetic <mark>SLUDGE secretions + miosis + bradycardia</mark> (treat with <mark>Atropine</mark> + hold pyridostigmine); <mark>Myasthenic under-dosing</mark> improves briefly under <mark>Edrophonium</mark> (keep Atropine ready!). Note: <mark>Aminoglycosides, Magnesium, Beta-blockers, and Benzos trigger Myasthenic crisis</mark>!',
    distractorAudit: {
      A: 'Correct Diagnostic Differentiation: Airway first + SLUDGE cholinergic clues vs Tensilon improvement + Atropine standby.',
      B: 'Lethal Trap: Giving extra pyridostigmine to a cholinergic crisis kills via secretions and bradycardia.',
      C: 'Contraindicated Paralytics: Aminoglycosides (gentamicin) and MgSO4 block acetylcholine junctions worsening MG paralysis!',
      D: 'Respiratory Arrest: Sedatives trigger ventilator failure.'
    },
    masteryRule: 'MG Rules: Give Pyridostigmine 30–60 Min BEFORE Meals (Peak Strength to Chew!); Myasthenic Improves w/ Tensilon; Cholinergic = SLUDGE → Hold Med + Give Atropine!'
  },
  {
    id: 'ms-nm-09',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult presenting with <mark>ascending symmetric leg tingling progressing rapidly upward into thigh weakness and weakening shallow cough 10 days after viral Campylobacter diarrhea</mark> is diagnosed with <mark>Guillain-Barré Syndrome (GBS)</mark>. What is the PRIORITY continuous monitoring parameter?',
    cues: 'Guillain-Barré Syndrome | <mark>Ascending Symmetric Paralysis Toward Diaphragm</mark>',
    options: [
      { key: 'A', text: 'Hourly radial pulse skin color only.' },
      { key: 'B', text: '<mark>Serial respiratory function checks (Vital Capacity, Negative Inspiratory Force, swallow/gag integrity, RR/SpO2) with intubation/ventilator readiness</mark> plus IVIG/plasmapheresis.' },
      { key: 'C', text: 'Encouraging independent stair-climbing exercises daily.' },
      { key: 'D', text: 'Giving live attenuated viral vaccines immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>GBS</mark> causes autoimmune peripheral demyelination climbing upward from toes toward knees → trunk → <mark>diaphragm and cranial swallowing nerves</mark>; silent respiratory arrest precedes cyanosis—monitor FVC/NIF serially and prepare intubation before fatigue kills.',
    distractorAudit: {
      A: 'Fatal Miss: Diaphragmatic arrest kills silently without serial pulmonary mechanics.',
      B: 'Correct Priority #1: Airway/breathing protection + IVIG or plasmapheresis.',
      C: 'Fall/Aspiration Hazard: Ascending weakness causes collapse.',
      D: 'Immune Flare Risk: Post-infectious autoimmune activation contraindicates unnecessary vaccines during acute GBS.'
    },
    masteryRule: 'Guillain-Barré ("Ground-to-Brain Ascending Paralysis") = Watch Ascending Diaphragm Failure (Check FVC/NIF & Swallow!) + IVIG/Plasmapheresis!'
  },
  {
    id: 'ms-nm-10',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a client with newly prescribed <mark>Carbidopa-Levodopa (Sinemet)</mark> for <mark>Parkinson’s disease</mark> (<mark>bradykinesia, pill-rolling resting tremor, cogwheel rigidity, shuffling gait</mark>), which nutritional/drug precaution ensures optimal brain dopamine entry?',
    cues: 'Parkinson’s Disease Care | <mark>High-Protein Meal Interference + Orthostasis + Vitamin B6 Note</mark>',
    options: [
      { key: 'A', text: '"Wash down every levodopa tablet with a thick high-protein whey bodybuilder shake and aged cheddar cheese."' },
      { key: 'B', text: '<mark>"Avoid taking carbidopa-levodopa simultaneously with heavy high-protein meals (amino acids compete for blood-brain transport), rise slowly for orthostatic dizziness, do NOT stop abruptly, and expect harmless dark urine/sweat."</mark>' },
      { key: 'C', text: '"Stop taking carbidopa-levodopa whenever pill-rolling tremor eases on weekends."' },
      { key: 'D', text: '"Combine freely with non-selective MAO-A/B antidepressant phenelzine."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Dietary amino acids compete directly with levodopa across gut and blood-brain barriers—take <mark>30–60 min before protein meals</mark> (or save bulk protein for evening); abrupt stopping risks neuroleptic malignant-like rigidity crisis; non-selective MAOIs trigger hypertensive crisis!',
    distractorAudit: {
      A: 'Transport Block Trap: Whey protein shakes block brain levodopa uptake causing sudden "off" freezing episodes!',
      B: 'Correct Teaching: Preserves mobility smoothly and prevents syncope/hypertensive interaction.',
      C: 'Akinetic Crisis Risk: Never abruptly stop antiparkinsonian drugs.',
      D: 'Hypertensive Crisis: Avoid non-selective MAOIs.'
    },
    masteryRule: 'Parkinson’s Care = Carbidopa-Levodopa Away From Heavy Protein Meals + Watch Orthostasis + High Calorie Soft Bite-Sized Food + Avoid Choking ("Chin Down" / Broad Walker Stability!).'
  },
  {
    id: 'ms-nm-11',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>rheumatoid arthritis (RA)</mark> taking <mark>methotrexate weekly</mark> asks how to manage painful <mark>morning joint stiffness</mark> and safe medication tracking. Which nursing instruction is correct?',
    cues: 'Rheumatoid Arthritis vs Osteoarthritis | <mark>Symmetric Morning Stiffness > 60m + DMARD</mark>',
    options: [
      { key: 'A', text: 'Use vigorous cold ice baths in the morning and run 5 miles during active swollen hot joint flares.' },
      { key: 'B', text: '<mark>Take a warm morning shower to ease prolonged symmetric joint stiffness, pace balanced rest/ROM</mark>, monitor <mark>CBC/liver labs closely on Methotrexate (teratogenic — require contraception, avoid alcohol & live vaccines)</mark>.' },
      { key: 'C', text: 'Double methotrexate daily anytime knuckles hurt slightly.' },
      { key: 'D', text: 'Start pregnancy safely while maintaining full-dose methotrexate.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>RA</mark> causes symmetric warm swollen metacarpal/wrist stiffness > 60 min morning (eased by warm morning heat; acute hot flares rest/ice briefly); <mark>Methotrexate</mark> (taken <mark>ONCE WEEKLY</mark>, never daily!) suppresses bone marrow/liver and causes severe fetal teratogenicity.',
    distractorAudit: {
      A: 'Joint Destruction: High-impact running during active hot synovitis destroys cartilage.',
      B: 'Correct RA Plan: Warm morning bath + DMARD safety (weekly dosing, CBC/LFTs, zero pregnancy/alcohol/live vaccines).',
      C: 'Fatal Myelotoxicity: Daily dosing of weekly methotrexate causes lethal pancytopenia!',
      D: 'Category X Teratogen: Stop methotrexate months before planned conception for men and women.'
    },
    masteryRule: 'RA vs OA: RA = Symmetric, Systemic Fever/Fatigue, Stiffness > 60m Morning (Heat Helps!), Worse After Rest; OA = Asymmetric Wear/Tear, Stiffness < 30m, Worse End of Day! Methotrexate = WEEKLY Only + Monitor CBC/LFTs + Strict Contraception!'
  },
  {
    id: 'ms-nm-12',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following <mark>post-operative cataract lens extraction</mark>, which discharge safety instruction prevents sudden <mark>intraocular pressure spike and retinal/incision dehiscence</mark>?',
    cues: 'Post-Cataract Eye Safety | <mark>Avoid Intraocular Pressure Spikes (Valsalva/Bend)</mark>',
    options: [
      { key: 'A', text: 'Bend completely over at waist to tie shoes and lift heavy 25-lb grocery bags tomorrow.' },
      { key: 'B', text: '<mark>Wear protective metal/plastic eye shield at night, take stool softeners to avoid straining, avoid bending head below waist or lifting > 5–10 lb, avoid rubbing eye, and sleep on non-operative side or back</mark>.' },
      { key: 'C', text: 'Rinse operative eyeball firmly with tap water twice daily.' },
      { key: 'D', text: 'Expect severe blinding deep stabbing pain normally for 3 days.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Preventing Valsalva (<mark>coughing, sneezing, constipation straining, bending below waist, heavy lifting</mark>) protects delicate corneal micro-sutures and intraocular pressure; severe eye pain or sudden vision loss indicates urgent endophthalmitis/hemorrhage!',
    distractorAudit: {
      A: 'IOP Spike Hazard: Bending head down + heavy lifting bursts intraocular pressure.',
      B: 'Correct Bundle: Eye shield + stool softeners + avoid bending/lifting/rubbing + sunglasses for light glare.',
      C: 'Infection Hazard: Keep soap/tap water out; instill ordered antibiotic/steroid drops carefully.',
      D: 'Red Flag Alert: Mild scratchiness resolves with acetaminophen; severe deep eye pain = notify surgeon STAT!'
    },
    masteryRule: 'Post-Eye Surgery Safety = Night Eye Shield + NO Rubbing, NO Bending Below Waist, NO Lifting > 5–10 lb, NO Straining/Valsalva; Severe Pain = Call MD STAT!'
  },
  {
    id: 'ms-nm-13',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>cast care immediately after application of a wet plaster-of-Paris long-leg cast</mark>, which nursing action prevents focal pressure indentations that cause skin ulcers underneath the hardened cast?',
    cues: 'Fresh Wet Cast Handling | <mark>Palms Only • Expose to Air • Elevate on Pillows</mark>',
    options: [
      { key: 'A', text: 'Lift the heavy wet cast firmly using rigid fingertips and blow hot hair-dryer air inside.' },
      { key: 'B', text: '<mark>Support damp cast gently with OPEN FLAT PALMS (never fingertips!) on cloth-covered pillows, leave cast uncovered to air-dry 24–72h</mark>, and monitor neurovascular 6 Ps.' },
      { key: 'C', text: 'Cover wet plaster tightly beneath thick plastic blankets.' },
      { key: 'D', text: 'Slide a long wooden coat-hanger ruler down the cast to relieve itch.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Fingertip dents harden inward into sharp bone-bruising plaster bumps; hot hair dryers burn skin underneath trapped exothermic plaster heat; never stick coat hangers/pens inside casts (scratches cause hidden gangrene osteomyelitis—use cool hair-dryer air gently outside top rim!).',
    distractorAudit: {
      A: 'Dual Injury: Fingertips indent rigid bumps; hot dryers scorch skin.',
      B: 'Correct Technique: Flat palms + open air evaporation + elevation + neurovascular surveillance (report hot spots or foul odor = cast infection!).',
      C: 'Moisture Trap: Plastic blocks evaporation preventing curing.',
      D: 'Skin Laceration Hazard: Inserting rulers scratches invisible abscesses beneath cast.'
    },
    masteryRule: 'Wet Plaster Cast = Support With FLAT PALMS + Air Dry Open (No Fan Heat!) + Never Stick Objects Inside (Cool Air Blow for Itch) + Report Hot Spots/Odor/Numbness!'
  },
  {
    id: 'ms-nm-14',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with severe <mark>acute gouty arthritis</mark> presents with a blazing hot, red, swollen right great toe (podagra, uric acid 10.6 mg/dL). Teaching prevention AFTER the acute flare resolves, which dietary and medication rule is accurate?',
    cues: 'Gout Diet & Meds | <mark>Acute Colchicine/NSAIDs vs Chronic Allopurinol + Purine Bans</mark>',
    options: [
      { key: 'A', text: 'Drink beer nightly with organ liver/sardines to dissolve urate crystals.' },
      { key: 'B', text: '<mark>Limit high-purine foods (organ meats, sardines/anchovies, shellfish, red meats, beer/liquor, high-fructose corn syrup), push water ≥ 2–3 L/day, and take maintenance Allopurinol daily (watching for severe rash/SJS!)</mark>.' },
      { key: 'C', text: 'Take high-dose baby aspirin 81 mg daily during acute toe pain attacks.' },
      { key: 'D', text: 'Restrict fluids below 800 mL/day.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Purines metabolize into sharp uric acid needles: cutting organ meats/shellfish/alcohol/fructose and drinking 2–3 L/day water halts stone & joint crystallization; low-dose aspirin paradoxically blocks renal urate excretion! (Acute = <mark>Colchicine/Indomethacin/Steroids</mark>; Chronic = <mark>Allopurinol/Febuxostat</mark> — warn rash/Steven-Johnson!).',
    distractorAudit: {
      A: 'Worst Trigger Mix: Beer + organ meats + sardines contain massive purines.',
      B: 'Correct Teaching: Low purine + high water flush + daily Allopurinol rash warning.',
      C: 'Paradoxical Harm: Low-dose aspirin raises serum uric acid, prolonging acute attacks!',
      D: 'Urate Stone Risk: Dehydration precipitates kidney urate stones.'
    },
    masteryRule: 'Gout Diet Ban = Organ Meats, Sardines/Shellfish, Beer/Liquor, Fructose; Hydrate 2–3 L/day; Acute = Colchicine/NSAIDs (Never Low-Dose ASA!); Chronic = Allopurinol (Stop if Rash!).'
  },
  {
    id: 'ms-nm-15',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which chronic dietary and weight-bearing instruction effectively halts progression of <mark>postmenopausal osteoporosis</mark> alongside oral <mark>alendronate (Fosamax)</mark>?',
    cues: 'Osteoporosis & Bisphosphonate Rules | <mark>Weight-Bearing Exercise + Upright Pill Law</mark>',
    options: [
      { key: 'A', text: 'Swallow alendronate at bedtime right before lying down with hot coffee.' },
      { key: 'B', text: '<mark>Take alendronate FIRST thing in the morning with 8 oz plain water on an empty stomach and stay upright ≥ 30 minutes before eating</mark>; pair with Calcium + Vitamin D and regular <mark>weight-bearing walking</mark>.' },
      { key: 'C', text: 'Switch exclusively to non-weight-bearing bedrest swimming without strength walking.' },
      { key: 'D', text: 'Drink three diet colas daily for mineral balance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Bisphosphonates (<mark>alendronate</mark>) burn severe <mark>esophageal ulcers</mark> if lodged horizontally and lose absorption with food/coffee/Ca2+; upright empty stomach + plain water + walking exercise + Calcium/Vit D build trabecular bone (watch rare jaw osteonecrosis with dental work!).',
    distractorAudit: {
      A: 'Esophageal Burn Hazard: Lying flat causes corrosive esophagitis; coffee blocks absorption.',
      B: 'Correct Bundle: 8 oz plain water + upright ≥ 30 min + Calcium/Vit D + weight-bearing walking (avoid swimming-only as primary bone load!).',
      C: 'No Gravity Stress: Water buoyancy doesn’t stress hip/spine bones like walking/jogging.',
      D: 'Bone Leaching Trap: Phosphoric acid in dark colas + caffeine leach bone calcium.'
    },
    masteryRule: 'Alendronate ("-dronate") = Empty Stomach + 8 oz Plain Water + Stay Sitting/Standing Upright ≥ 30 Min Before Food/Coffee + Report Jaw Pain or Chest Burn!'
  },
  {
    id: 'ms-nm-16',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an alert client admitted with <mark>multiple sclerosis (MS) exacerbation</mark>, which environmental trigger commonly precipitates sudden temporary worsening of blurred optic vision and leg fatigue (<mark>Uhthoff phenomenon</mark>)?',
    cues: 'Multiple Sclerosis Triggers | <mark>Heat • Fever • Stress Exacerbate Demyelination</mark>',
    options: [
      { key: 'A', text: 'Cool air-conditioned swimming or lukewarm showers.' },
      { key: 'B', text: '<mark>Overheating (hot baths, saunas, summer fever, overexertion)</mark> blocking nerve impulse conduction across demyelinated axons.' },
      { key: 'C', text: 'Scheduled rest periods spaced evenly throughout daytime chores.' },
      { key: 'D', text: 'Reading calm print in cool lighting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Heat dramatically slows axonal conduction along stripped myelin sheaths (<mark>Uhthoff sign</mark>); teach cooling vests, lukewarm showers, rapid fever treatment, self-catheterization if spastic/flaccid neurogenic bladder occurs, and stress pacing.',
    distractorAudit: {
      A: 'Helpful Coolers: Cool water helps MS strength!',
      B: 'Correct Trigger: Hyperthermia/hot tubs abruptly blur vision (diplopia/optic neuritis) and weaken limbs.',
      C: 'Protective Energy Pacing: Prevents fatigue flare-ups.',
      D: 'Helpful Activity: Eye patch helps acute diplopia cleanly.'
    },
    masteryRule: 'Multiple Sclerosis Triggers = HEAT (Hot Baths/Fever), Fatigue, Stress, Infection → Stay Cool, Treat Fevers Early, Alternate Eye Patch for Diplopia!'
  },
  {
    id: 'ms-nm-17',
    domains: ['neuro-msk'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Examining a client in the ED with sudden severe <mark>bacterial trigeminal neuralgia (CN V tic douloureux) facial shock pain</mark>, which simple nursing intervention stops excruciating attacks while awaiting carbamazepine relief?',
    cues: 'Trigeminal Neuralgia Triggers | <mark>Avoid Hot/Cold/Drafts Over Cheek</mark>',
    options: [
      { key: 'A', text: 'Apply oscillating hot-to-ice packs over the painful cheek and serve hot spicy soup.' },
      { key: 'B', text: '<mark>Provide room-temperature soft pureed foods chewed on the unaffected side, shield face from cold AC drafts, avoid vigorous toothbrushing on affected teeth (gentle oral rinses), and administer Carbamazepine/Oxcarbazepine</mark>.' },
      { key: 'C', text: 'Massage facial muscles briskly every 2 hours.' },
      { key: 'D', text: 'Offer crunchy cold apples and crisp ice water.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Light touch, cold drafts, temperature extremes, and vigorous chewing detonate excruciating lightning-bolt CN V trigeminal pain; room-temp soft nutrition on the unaffected cheek and <mark>carbamazepine</mark> (monitor WBC/Na+!) preserve intake safely.',
    distractorAudit: {
      A: 'Triggers Lightning Pain: Extreme temps trigger severe spasms.',
      B: 'Correct Care: Minimizes tactile/thermal trigger zones cleanly.',
      C: 'Excruciating Stimulus: Touching trigger zones provokes shock episodes.',
      D: 'Thermal/Chewing Trigger: Cold crunch causes severe pain.'
    },
    masteryRule: 'Trigeminal Neuralgia (CN V) = Soft Room-Temp Food (Chew Unaffected Side) + Avoid Cold Drafts/Touch + Carbamazepine (Watch Agranulocytosis!).'
  },
  {
    id: 'ms-nm-18',
    domains: ['neuro-msk'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'When performing <mark>neurovascular 6 Ps checks</mark> every 1–2 hours on a freshly casted forearm fracture, which findings indicate acute <mark>Acute Compartment Syndrome</mark>? (Select all that apply.)',
    cues: 'Neurovascular 6 Ps | <mark>Early vs Late Compartment Syndrome Cues</mark>',
    options: [
      { key: 'A', text: '<mark>Severe throbbing crescendo pain out of proportion to injury that escalates despite IV morphine</mark> (and sharp pain on passive finger stretching!).' },
      { key: 'B', text: '<mark>New numbness/tingling paresthesia</mark> in distal fingers.' },
      { key: 'C', text: 'Firm wooden tense forearm compartment pressure with <mark>pallor, coolness, or weak/absent radial pulse (pulselessness = late ominous emergency!)</mark>.' },
      { key: 'D', text: 'Warm pink fingertips with < 2-second capillary refill moving freely without pain.' },
      { key: 'E', text: '<mark>Paralysis / inability to wiggle distal fingers</mark> (late irreversible nerve/muscle ischemia cue).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Memorize the 6 Ps: <mark>Pain (earliest & opioid-resistant + passive stretch pain!), Paresthesia (early), Pressure/Tense swelling, Pallor, Pulselessness (LATE!), Paralysis (LATE!)</mark> — act on Pain/Paresthesia long before pulses disappear!',
    distractorAudit: {
      A: 'Correct Earliest Red Flag: Passive stretch pain + opioid-refractory pain is diagnostic.',
      B: 'Correct Early Nerve Cue: Ischemic nerve paresthesia precedes paralysis.',
      C: 'Correct Tissue/Pulse Alert: Pulselessness means immediate muscle necrosis imminent.',
      D: 'Normal Intact Perfusion: Safe reassuring status.',
      E: 'Correct Late Deficit: Paralysis demands immediate surgical fasciotomy.'
    },
    masteryRule: 'Compartment 6 Ps: Earliest = Pain (Opioid-Unrelieved / Passive Stretch!) & Paresthesia; Late = Pulselessness & Paralysis → Keep Heart Level, Bivalve Cast, NO Ice!'
  },
  {
    id: 'ms-nm-19',
    domains: ['neuro-msk'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which bedside measures safely support recovery and prevent aspiration in a hospitalized client with <mark>acute stroke (left hemisphere / right hemiplegia / dysphagia)</mark>? (Select all that apply.)',
    cues: 'Post-Stroke Nursing Rehabilitation | <mark>Swallow • Visual Neglect • DVT • Independence</mark>',
    options: [
      { key: 'A', text: 'Maintain <mark>strict NPO status until formal bedside speech/swallow screen clears safe food/liquid texture</mark>.' },
      { key: 'B', text: 'Teach visual scanning by placing items initially in intact field then gradually challenging scanning toward affected neglected side once safe.' },
      { key: 'C', text: 'Provide thickened liquids, upright 90° sitting, chin-tuck posture, and place food on the <mark>strong unaffected side of mouth</mark>.' },
      { key: 'D', text: 'Perform all ADLs completely for the client indefinitely so left arm never practices dressing.' },
      { key: 'E', text: 'Apply SCDs, turn q2h, elevate affected hand slightly on pillow to stop dependent shoulder edema/subluxation.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Left-hemisphere strokes produce <mark>right hemiplegia + aphasia</mark> (often anxious/cautious/slow), while right-hemisphere strokes produce <mark>left hemiplegia + impulsiveness + left spatial neglect</mark>; both need strict initial dysphagia screening, DVT protection, shoulder sling support, and active independence coaching.',
    distractorAudit: {
      A: 'Correct Safety Rule: Cuts aspiration pneumonia mortality steeply.',
      B: 'Correct Rehab: Encourages safety first then gentle perceptual scanning retraining.',
      C: 'Correct Swallow Bundle: Protects pharyngeal airway cleanly.',
      D: 'Learned Helplessness Trap: Encourage affected/intact participation to rebuild neural plasticity.',
      E: 'Correct Care: Prevents subluxation shoulder pain and venous clots.'
    },
    masteryRule: 'Left Hemisphere Stroke = Right Hemiplegia + Aphasia + Slow/Cautious; Right Hemisphere Stroke = Left Hemiplegia + Impulsive + Left Neglect (Never Pull Affected Arm!).'
  },
  {
    id: 'ms-nm-20',
    domains: ['neuro-msk'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When caring for a client in <mark>Halo vest external cervical fixation</mark> for unstable C2 cervical fracture, which emergency safety rules apply? (Select all that apply.)',
    cues: 'Halo Vest Traction Safety | <mark>Taped Wrench for CPR • Never Lift by Struts • Pin Care</mark>',
    options: [
      { key: 'A', text: 'Tape the special <mark>hex wrench directly onto the front vest shell</mark> so staff can unbolt the anterior chest plate immediately if CPR compressions are needed!' },
      { key: 'B', text: '<mark>NEVER lift, grab, turn, or reposition the client by holding the metal Halo rods/struts</mark>—always support torso/shoulders neutrally.' },
      { key: 'C', text: 'Inspect all four skull pin sites daily for erythema, purulence, loosening, or severe headache; check chest skin underneath fleece lining daily.' },
      { key: 'D', text: 'Allow driving a personal vehicle once discharge pain eases cleanly.' },
      { key: 'E', text: 'Test tightness weekly with heavy household pliers to confirm zero screw loosening.' }
    ],
    correctKeys: ['A', 'B', 'C'],
    pathoRationale: 'Grabbing metal Halo struts can fracture pins straight through the skull into brain tissue! Taping the <mark>emergency wrench onto the vest</mark> ensures immediate chest access during cardiac arrest; inspect pin sites and underlying thoracic skin pressure daily, and strictly prohibit driving (no head turning!).',
    distractorAudit: {
      A: 'Correct CPR Mandate: Hard plastic vests block external defibrillation/compressions unless quickly unlatched with attached wrench.',
      B: 'Correct Skull Rule: Never pull metal rods.',
      C: 'Correct Surveillance: Prevents osteomyelitis skull pin infection and hidden thoracic ulcers.',
      D: 'Safety Ban: Rigid neck immobilization bans driving completely.',
      E: 'Skull Penetration Hazard: NEVER tighten Halo pins without neurosurgeon torque wrench!'
    },
    masteryRule: 'Halo Vest = Emergency Wrench Taped to Vest (For CPR!) + NEVER Touch/Pull Metal Struts + Report Pin Loosening/Drainage + NO Driving.'
  },
  {
    id: 'ms-nm-21',
    domains: ['neuro-msk'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which findings alert the nurse to immediate <mark>skeletal pin-site osteomyelitis</mark> vs. expected normal initial crusting after external fixator surgery? (Select all that apply.)',
    cues: 'External Fixator Pin Care | <mark>Expected Serous Crust vs Infectious Purulence</mark>',
    options: [
      { key: 'A', text: '<mark>Thick yellow-green purulent drainage, spreading warmth/erythema > 2 cm around pin</mark>, and spiking fever 38.7°C.' },
      { key: 'B', text: '<mark>Sudden loosening/wiggling of skeletal pins inside bone</mark> accompanied by intensifying pain.' },
      { key: 'C', text: 'Scanty clear serous ooze drying mildly around pin base during first 48–72h without heat or fever.' },
      { key: 'D', text: 'Use a separate sterile cotton applicator for EACH individual pin site (never reuse same swab between pins!).' },
      { key: 'E', text: 'Report foul odor or deep bone throbbing promptly to orthopedic surgeon.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Preventing deep bone infection (osteomyelitis) uses <mark>strictly separate sterile swabs per pin</mark> without transferring flora; purulence, spreading cellulitis, fever, foul odor, or loose pins warrant urgent surgeon evaluation.',
    distractorAudit: {
      A: 'Correct Infection Cue: Purulence + fever demands wound culture & IV antibiotics.',
      B: 'Correct Osteomyelitis Cue: Loose pin indicates bone resorption around infected tract.',
      C: 'Expected Post-Op Healing: Clear serous drainage first 48–72h is normal.',
      D: 'Correct Sterile Pin Care: One sterile applicator per single pin entry prevents cross-contamination.',
      E: 'Correct Vigilance: Odor/deep bone ache signals deep infection.'
    },
    masteryRule: 'Pin Site Care = Separate Clean Swab Per Pin! Clear Serous Day 1–3 = Normal; Purulent/Fever/Loose Pin = Osteomyelitis Alert!'
  },
  {
    id: 'ms-nm-22',
    domains: ['neuro-msk'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Teaching clients diagnosed with chronic <mark>migraine headaches</mark> vs. <mark>cluster headaches</mark> about self-management and <mark>Sumatriptan (Imitrex)</mark> safety, which points are accurate? (Select all that apply.)',
    cues: 'Headache & Triptan Pharmacology | <mark>Coronary Vasospasm Exclusion + Early Dose</mark>',
    options: [
      { key: 'A', text: 'Take oral/nasal/SubQ <mark>Sumatriptan at the VERY FIRST sign of migraine aura/pain onset</mark> inside a cool quiet dark room.' },
      { key: 'B', text: '<mark>NEVER administer triptans (Sumatriptan) to clients with Coronary Artery Disease (CAD), uncontrolled hypertension, or Prinzmetal vasospastic angina</mark> (serotonin agonists constrict coronary arteries!).' },
      { key: 'C', text: 'Warn against mixing triptans simultaneously with <mark>SSRIs/SNRIs</mark> without monitoring for <mark>Serotonin Syndrome</mark>.' },
      { key: 'D', text: 'Treat unilateral retro-orbital cluster headache surges promptly with prescribed <mark>high-flow 100% Oxygen non-rebreather mask</mark>.' },
      { key: 'E', text: 'Double preventive propranolol plus sumatriptan freely to abort acute chest tightness after triptan dosing.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Triptans (5-HT1B/1D agonists) abort migraines best early at aura onset, constrict cerebral AND coronary vessels (strict CAD/uncontrolled HTN exclusion!), add serotonin load with SSRIs, while 100% O2 mask aborts cluster attacks.',
    distractorAudit: {
      A: 'Correct Timing: Abortive triptans fail poorly once central sensitization peaks hours later.',
      B: 'Correct Contraindication: Vasoconstriction precipitates STEMI in CAD.',
      C: 'Correct Safety Watch: Serotonin synergy risks agitation, clonus, hyperthermia.',
      D: 'Correct Cluster Rescue: High-flow 100% O2 rapidly stops excruciating cluster pain.',
      E: 'Ischemic Danger: Chest tightness/jaw squeeze post-triptan requires immediate ECG cardiac evaluation—never push more triptan!'
    },
    masteryRule: 'Triptans ("-triptan") = Take at Onset + CONTRAINDICATED in CAD/Uncontrolled HTN (Chest Pain = Stop & ECG!) + Serotonin Risk w/ SSRIs; Cluster Rescue = 100% O2!'
  },

  // ==================== DOMAIN 19: medsurg-final (9 Single + 4 SATA = 13 new; +13 existing = 26 total) ====================
  {
    id: 'ms-fn-01',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A medical-surgical charge nurse evaluates four unstable alerts simultaneously. Which client requires the <mark>FIRST bedside intervention</mark>?',
    cues: 'Med-Surg Comprehensive Triage | <mark>Compare Four Post-Op/Medical Crises</mark>',
    options: [
      { key: 'A', text: 'Client 2 days post-thyroidectomy with <mark>new inspiratory stridor, swollen tense neck dressing, and SpO2 87%</mark>.' },
      { key: 'B', text: 'Client with ulcerative colitis reporting six soft stools this shift and mild cramps.' },
      { key: 'C', text: 'Client with chronic kidney disease waiting for scheduled afternoon AV fistula teaching.' },
      { key: 'D', text: 'Client 3 days post-hip replacement reporting mild morning stiffness 3/10 before physical therapy.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Expanding <mark>post-thyroidectomy neck hematoma + inspiratory stridor + SpO2 87%</mark> threatens complete asphyxiation within minutes—release dressing compression gently if airway critical, summon surgeon/anesthesia STAT with bedside tracheostomy tray, and support O2.',
    distractorAudit: {
      A: 'Correct #1 Airway Emergency: Tracheal compression stridor kills fastest.',
      B: 'Lower Acuity: Monitor fluids/electrolytes calmly after airway rescue.',
      C: 'Elective Teaching: Non-emergent.',
      D: 'Routine Rehab Pain: Pre-medicate 30 min prior to PT safely.'
    },
    masteryRule: 'Comprehensive Med-Surg First Rule: Acute Upper Airway Compromise (Stridor/Neck Hematoma/Anaphylaxis) Beats Everything!'
  },
  {
    id: 'ms-fn-02',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>cirrhosis and upper GI variceal hemorrhage</mark> receives packed RBCs via peripheral catheter, while the nurse also checks scheduled medications: <mark>Lactulose 30 mL, IV Octreotide, Oral Metoprolol 50 mg (current BP 78/42 mmHg, HR 132), and IV Ceftriaxone</mark>. Which medication MUST be held?',
    cues: 'GI Shock Polypharmacy Hold | <mark>BP 78/42 + Active Bleed</mark>',
    options: [
      { key: 'A', text: 'IV Octreotide infusion.' },
      { key: 'B', text: '<mark>Oral Metoprolol (beta-blocker)</mark> because SBP 78 mmHg represents active hemorrhagic shock requiring volume expansion, not beta-blocker hypotension.' },
      { key: 'C', text: 'IV Ceftriaxone prophylactic antibiotic.' },
      { key: 'D', text: 'Packed Red Blood Cells.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'During acute hemorrhage with <mark>BP 78/42 mmHg</mark>, beta-blockers (<mark>metoprolol/nadolol/propranolol</mark>) drop BP fatally and wipe out compensatory tachycardia keeping the brain perfused—save beta-blockers strictly for chronic non-bleeding variceal prophylaxis!',
    distractorAudit: {
      A: 'Lifesaving Drug: IV Octreotide lowers portal venous pressure reducing variceal bleed.',
      B: 'Correct Hold: Never give beta-blockers during active hypotensive hemorrhage.',
      C: 'Guideline Standard: Cirrhotic GI bleeds receive prophylactic IV ceftriaxone to stop spontaneous bacterial peritonitis.',
      D: 'Lifesaving Resuscitation: Replaces lost hemoglobin urgently.'
    },
    masteryRule: 'Active Hemorrhagic Shock = HOLD Antihypertensives/Beta-Blockers/Diuretics! (Propranolol/Nadolol Only Prevents Future Variceal Bleeds When Stable!).'
  },
  {
    id: 'ms-fn-03',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Reviewing morning lab results for four medical-surgical clients, which combination immediately prompts <mark>holding ordered scheduled medications and escalating to the provider</mark>?',
    cues: 'Lab-Drug Hold Triage | <mark>Verify Exact Match Against Lab Alert</mark>',
    options: [
      { key: 'A', text: 'Client scheduled for morning <mark>Heparin SubQ 5,000 units</mark> whose <mark>platelets fell 55% from 240,000 down to 88,000/mm³ over 4 days (HIT alert)</mark>.' },
      { key: 'B', text: 'Client scheduled for <mark>Oral Potassium Chloride</mark> whose serum K+ is 3.3 mEq/L.' },
      { key: 'C', text: 'Client scheduled for <mark>Lisinopril</mark> whose BP is 154/90 and serum K+ is 4.1 mEq/L.' },
      { key: 'D', text: 'Client scheduled for <mark>Levothyroxine</mark> with TSH 9.4 mIU/L.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'A platelet drop ≥ 50% (or < 100k) 4–14 days after heparin exposure signals <mark>Heparin-Induced Thrombocytopenia (HIT)</mark>—a paradox triggering massive arterial/venous clots! STOP ALL heparin (including catheter flushes!) immediately and switch to non-heparin anticoagulant (<mark>argatroban/bivalirudin</mark>).',
    distractorAudit: {
      A: 'Correct Emergency Hold: HIT platelet plunge ≥ 50% demands holding ALL heparin (even flushes!) immediately.',
      B: 'Indicated Dose: Hypokalemia 3.3 appropriately needs KCl replacement.',
      C: 'Indicated Dose: High BP 154/90 with normal K+ 4.1 safely takes Lisinopril.',
      D: 'Indicated Dose: High TSH means hypothyroid state requiring scheduled levothyroxine.'
    },
    masteryRule: 'Platelet Drop ≥ 50% After Heparin = Heparin-Induced Thrombocytopenia (HIT) → Stop ALL Heparin/LMWH Immediately (Even Flushes!) + Start Argatroban!'
  },
  {
    id: 'ms-fn-04',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized client recovering from general surgery displays classic warning cues of <mark>fat embolism vs. pulmonary embolism vs. atelectasis</mark> requiring immediate immobilization and chest radiograph + O2?',
    cues: 'Med-Surg Post-Op Complications | <mark>Day 2 Open Femur Nail + Petechiae + Hypoxia</mark>',
    options: [
      { key: 'A', text: 'Client 24h post-gallbladder surgery with temperature 37.8°C clearing cleanly after incentive spirometry.' },
      { key: 'B', text: 'Client 36h post-open femur fixation displaying <mark>sudden agitation, RR 30/min, SpO2 85%, HR 132, and fine red pinpoint dots across neck/upper chest</mark>.' },
      { key: 'C', text: 'Client 6 days post-appendectomy with mildly itchy pink healing scar.' },
      { key: 'D', text: 'Client passing normal flatus on day 2 post-hernia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Agitation + hypoxemia + upper-chest/conjunctival petechiae 24–72h post long-bone fracture surgery identifies <mark>Fat Embolism Syndrome</mark> requiring immediate <mark>oxygenation, minimal limb jostling, and ICU airway support</mark> (anticoagulants do NOT dissolve fat globules!).',
    distractorAudit: {
      A: 'Mild Atelectasis: Resolves with deep breathing/ambulation.',
      B: 'Correct Acute Recognition: Classic FES triad within 36 hours.',
      C: 'Normal Healing: Mild suture itch without erythema/pus.',
      D: 'Normal Milestone: Returning bowel tone.'
    },
    masteryRule: 'Remember Differential: Venous clot PE = Legs/Pelvis + Pleuritic Pain → Heparin; Fat Embolism = Long-Bone Break + Petechiae + Neuro Confusion → O2 + Steroids/Support (No Heparin Cure!).'
  },
  {
    id: 'ms-fn-05',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe peripheral arterial disease</mark> underwent a right femoropopliteal bypass graft 4 hours ago. Returning from shift break, the nurse checks the foot and finds <mark>absent right dorsalis pedis pulse on BOTH palpation AND handheld Doppler, cool white toes, and sudden burning foot pain</mark>. What is the nurse’s PRIORITY action?',
    cues: 'Post-Vascular Bypass Occlusion | <mark>Lost Doppler Pulse + White Cool Foot</mark>',
    options: [
      { key: 'A', text: 'Elevate the right leg sharply on three pillows and recheck in 2 hours.' },
      { key: 'B', text: '<mark>Notify the vascular surgeon IMMEDIATELY (acute graft thrombosis/occlusion threat requiring emergent return to OR), keep leg warm/level</mark> and prep NPO.' },
      { key: 'C', text: 'Wrap tight SCD sleeves onto the cold leg.' },
      { key: 'D', text: 'Walk the client briskly down the hall to pump graft blood downward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Loss of a previously audible <mark>Doppler pedal pulse</mark> with acute pallor, coolness, and pain post-bypass graft proves acute graft thrombosis risking <mark>limb amputation within hours</mark>; call surgeon STAT!',
    distractorAudit: {
      A: 'Worsens Ischemia: Elevation drains residual collateral perfusion.',
      B: 'Correct Priority: Limb-saving immediate surgical thrombectomy escalation.',
      C: 'Graft Collapse: Compression chokes occluded arteries.',
      D: 'Catastrophic Stress: Never ambulate acutely ischemic limb.'
    },
    masteryRule: 'Post-Fem-Pop Bypass Graft = Check Distal Pedal Pulses/Doppler q15–60m (Keep Knee Straight—Don’t Bend Sharp > 45°!); Lost Pulse/Cold Foot = Notify Surgeon STAT!'
  },
  {
    id: 'ms-fn-06',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When administering <mark>potassium-wasting vs. potassium-sparing medications</mark> to four cardiac/endocrine clients, which client faces immediate danger from drug stacking?',
    cues: 'Med-Surg Drug Interaction Trap | <mark>Hyperkalemic Synergy</mark>',
    options: [
      { key: 'A', text: 'Client taking Furosemide 40 mg + Oral Potassium Chloride 20 mEq daily.' },
      { key: 'B', text: 'Client with chronic renal failure (eGFR 22) taking <mark>Lisinopril + Spironolactone + Trimethoprim-Sulfamethoxazole + Daily Salt Substitute (KCl)</mark>.' },
      { key: 'C', text: 'Client taking Hydrochlorothiazide 25 mg + morning Lisinopril 10 mg (K+ 4.1).' },
      { key: 'D', text: 'Client taking Albuterol nebulizer + Regular Insulin IV for high K+.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'CKD + ACEi (<mark>Lisinopril</mark>) + K-sparing (<mark>Spironolactone</mark>) + TMP (<mark>Bactrim blocks renal K+ excretion like amiloride!</mark>) + dietary KCl salt substitute builds catastrophic hyperkalemic ventricular arrest.',
    distractorAudit: {
      A: 'Balanced Pair: Replacing furosemide losses safely.',
      B: 'Correct Lethal Stack: Four concurrent hyperkalemia forces in ESRD/CKD.',
      C: 'Balanced Routine: Thiazide wastes K+ while ACEi mildly retains—normal K+ 4.1 safe.',
      D: 'Therapeutic Hyperkalemia Rescue: Shifts K+ safely intracellularly.'
    },
    masteryRule: 'Check Every K-Retainer Stack Together: CKD + ACEi/ARB + Spironolactone + NSAIDs + Bactrim + KCl Salt Substitutes = Hyperkalemic Arrest Threat!'
  },
  {
    id: 'ms-fn-07',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>type 2 diabetes and coronary artery disease</mark> reports sudden unexplained <mark>profuse cold sweat, jaw tightness, epigastric nausea, and extreme dizziness</mark> without typical squeezing left chest pain. What must the nurse obtain within 10 minutes?',
    cues: 'Atypical ACS Presentation | <mark>Diabetic Autonomic Neuropathy Masks Classic Chest Pain</mark>',
    options: [
      { key: 'A', text: 'Oral antacid liquid and wait 2 hours.' },
      { key: 'B', text: '<mark>Check capillary blood glucose immediately AND obtain a STAT 12-lead ECG + cardiac troponin</mark> (rule out atypical/silent acute MI alongside hypoglycemia!).' },
      { key: 'C', text: 'Reassure client that absence of sharp chest pain excludes heart attacks completely.' },
      { key: 'D', text: 'Give IM promethazine and leave unattended.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clients with <mark>diabetes, older adults, and women</mark> frequently experience <mark>atypical ACS/MI cues</mark> (isolated jaw ache, indigestion/nausea, cold sweat, shortness of breath, fatigue) without textbook elephant-on-chest pain; check glucose AND STAT 12-lead ECG together.',
    distractorAudit: {
      A: 'Fatal Miss: Treating silent inferior STEMI as stomach acid delays PCI reperfusion.',
      B: 'Correct Priority: Simultaneously differentiates hypoglycemia vs acute myocardial infarction immediately.',
      C: 'Dangerous Myth: Up to 30% of diabetic/elderly MIs lack chest pain!',
      D: 'QT/Neglect Risk: Leaving dizzy diaphoretic chest/jaw symptoms unmonitored risks V-Fib arrest.'
    },
    masteryRule: 'Diabetics, Women & Older Adults Frequently Present With ATYPICAL MI (Nausea, Jaw/Back Ache, Dyspnea, Sweating, Fatigue) → Always Check Fingerstick + STAT 12-Lead ECG!'
  },
  {
    id: 'ms-fn-08',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client hospitalized with <mark>advanced cirrhosis, ascites, and chronic alcohol use</mark> pulls off telemetry leads and appears <mark>disoriented, tremulous, picking at invisible bugs on bedsheets, HR 124, BP 166/98, temp 38.1°C</mark>. Which immediate drug regimen prevents seizures and cardiovascular collapse?',
    cues: 'Med-Surg Psych/Neuro Overlap | <mark>Tremor + Visual Hallucinations + Autonomic Surge (DTs)</mark>',
    options: [
      { key: 'A', text: 'Give oral disulfiram 500 mg immediately.' },
      { key: 'B', text: '<mark>Administer symptom-triggered IV/PO Benzodiazepine (Lorazepam preferred in cirrhosis!) + IV Thiamine BEFORE any Dextrose fluids</mark> and initiate seizure/safety precautions.' },
      { key: 'C', text: 'Apply physical soft four-point leather restraints alone with zero medication.' },
      { key: 'D', text: 'Infuse rapid D10W straight without giving vitamins first.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '48–96 hours post-alcohol cessation triggers lethal <mark>Alcohol Withdrawal Delirium Tremens (DTs)</mark>. In <mark>liver cirrhosis</mark>, choose <mark>Lorazepam/Oxazepam (LOT drugs metabolized via glucuronidation safely!)</mark> over diazepam/chlordiazepoxide, and ALWAYS give <mark>Thiamine BEFORE dextrose</mark> to stop acute <mark>Wernicke encephalopathy</mark>.',
    distractorAudit: {
      A: 'Fatal Trap: Disulfiram provokes toxic reactions and never treats acute withdrawal.',
      B: 'Correct Cirrhosis-Safe Rescue: Lorazepam avoids hepatic accumulation + Thiamine precedes glucose.',
      C: 'Cruelty & Exhaustion Shock: Restraints without benzodiazepines accelerate fatal rhabdomyolysis/arrhythmia.',
      D: 'Wernicke Precipitant: Dextrose burns through depleted B1 stores triggering permanent brain hemorrhage!'
    },
    masteryRule: 'Alcohol Withdrawal in Liver Disease = Benzodiazepine ("LOT": Lorazepam, Oxazepam, Temazepam) + IV Thiamine BEFORE Glucose!'
  },
  {
    id: 'ms-fn-09',
    domains: ['medsurg-final'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Before clearing an elderly client recovering from <mark>severe community-acquired pneumonia + mild acute kidney injury</mark> for home discharge, which cluster confirms safe clinical readiness?',
    cues: 'Safe Med-Surg Discharge Check | <mark>Compare Vital Signs • Renal • Oxygenation</mark>',
    options: [
      { key: 'A', text: 'Afebrile > 24h, RR 16/min, <mark>SpO2 95% on room air</mark>, creatinine returning toward baseline (1.0 mg/dL), able to complete oral antibiotics and teach-back return red flags.' },
      { key: 'B', text: 'Fever 38.4°C with SpO2 89% at rest and new confusion.' },
      { key: 'C', text: 'Serum potassium 6.1 mEq/L awaiting follow-up next Tuesday.' },
      { key: 'D', text: 'Unable to recall which antibiotic bottles belong to morning vs evening.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Discharge readiness combines normalized vital stability off oxygen/IVs, improving organ labs (<mark>Cr/WBC</mark>), and verified teach-back safety understanding.',
    distractorAudit: {
      A: 'Correct Readiness: Physiological resolution + cognitive self-management confirmed.',
      B: 'Active Sepsis/Hypoxia: Unstable for home.',
      C: 'Lethal Panic Lab: K+ 6.1 forbids discharge!',
      D: 'Medication Failure Risk: Needs pillbox/caregiver teach-back first.'
    },
    masteryRule: 'Safe Discharge = Afebrile & Stable Vitals ≥ 24h + Target Room-Air/Home O2 + Cleared Critical Labs + Verified Medication Teach-Back.'
  },
  {
    id: 'ms-fn-10',
    domains: ['medsurg-final'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Match each classic <mark>physical assessment sign</mark> to the acute medical-surgical emergency it heralds! (Select all accurate clinical pairs.)',
    cues: 'Classic Clinical Signs Synthesis | <mark>Cullen • Trousseau • Beck • Cushing • Kernig</mark>',
    options: [
      { key: 'A', text: '<mark>Cullen / Grey Turner bruising</mark> (umbilical/flank ecchymosis) → Retroperitoneal bleeding / Hemorrhagic Pancreatitis / Ruptured AAA.' },
      { key: 'B', text: '<mark>Kehr sign</mark> (referred left shoulder pain) → Splenic rupture / Blood irritating left diaphragm.' },
      { key: 'C', text: '<mark>Kernig & Brudzinski signs</mark> (nuchal neck flexion curling knees/pain) → Acute Meningeal Irritation (Meningitis).' },
      { key: 'D', text: '<mark>Beck triad</mark> (hypotension + JVD + muffled heart sounds) → Cardiac Tamponade.' },
      { key: 'E', text: '<mark>Cushing triad</mark> (narrowing pulse pressure + tachycardia) → Acute Kidney Injury.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Classic board signs map directly to lethal pathology: Cullen/Grey Turner (retroperitoneal blood), Kehr (left diaphragm splenic bleed), Kernig/Brudzinski (meningitis), Beck (tamponade), and Cushing triad (<mark>WIDENING pulse pressure + BRADYCARDIA + irregular breathing = Brain Herniation ICP!</mark>).',
    distractorAudit: {
      A: 'Correct Pair: Retroperitoneal hemorrhage tracking.',
      B: 'Correct Pair: Left diaphragmatic phrenic referral = Splenic rupture.',
      C: 'Correct Pair: Classic meningeal irritation triggers.',
      D: 'Correct Pair: Pericardial compression shock.',
      E: 'Wrong Vital Signs & Condition: Cushing triad = WIDENING pulse pressure + BRADYCARDIA + Cheyne-Stokes = Brain Herniation High ICP!'
    },
    masteryRule: 'Signs Bank: Cullen/Grey-Turner = Retroperitoneal Bleed; Kehr = Left Shoulder Splenic Rupture; Beck = Tamponade; Cushing = High ICP Brain Herniation (Wide PP + Bradycardia!).'
  },
  {
    id: 'ms-fn-11',
    domains: ['medsurg-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-op and post-op endocrine/anticoagulant safety orders</mark> require active verification across hospital med-surg floors? (Select all that apply.)',
    cues: 'Cross-System Med-Surg Safety | <mark>Bridges • Holds • Reversals</mark>',
    options: [
      { key: 'A', text: 'Verify <mark>Enoxaparin/Heparin surgical hold window</mark> (hold therapeutic LMWH 24h pre-op; resume per surgeon hemostasis clearance).' },
      { key: 'B', text: 'Continue long-acting basal <mark>Insulin Glargine</mark> (often at 50–80% dose per NPO protocol!) even while NPO in Type 1 DM so DKA never erupts!' },
      { key: 'C', text: 'Hold <mark>Clopidogrel (Plavix) / Warfarin</mark> days prior to elective major surgery per surgeon bridge plan, and verify INR < 1.5.' },
      { key: 'D', text: 'Discontinue all morning asthma bronchodilators and antiepileptic seizure medications pre-op permanently.' },
      { key: 'E', text: 'Maintain strict perioperative <mark>glycemic control (140–180 mg/dL)</mark> to cut surgical wound infection rates.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Preventing surgical bleeding without triggering DKA or thrombotic strokes requires balancing anticoagulant holds cleanly while preserving Type 1 basal insulin (so ketoacidosis never occurs while NPO!), seizure meds, and inhalers.',
    distractorAudit: {
      A: 'Correct Safety: Prevents catastrophic surgical hematoma.',
      B: 'Critical T1DM Rule: Type 1 diabetics NEVER go without ALL basal insulin or DKA develops inside hours even while NPO!',
      C: 'Correct Bridge Rule: Confirms safe clotting prior to elective incision.',
      D: 'Status Epilepticus/Asthma Hazard: Always keep critical seizure and asthma meds perioperatively.',
      E: 'Correct Surgical Target: Prevents leukocyte impairment.'
    },
    masteryRule: 'NPO Surgery Trap in Type 1 DM = HOLD Mealtime Rapid Insulin, but Give Ordered Reduced Basal Insulin (Prevent DKA!) + Hold Anticoagulants/Metformin Pre-Op.'
  },
  {
    id: 'ms-fn-12',
    domains: ['medsurg-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-priority airway/bleeding safety items MUST stay visible at bedside</mark> immediately following specific medical-surgical procedures? (Select all that apply.)',
    cues: 'Specialty Bedside Emergency Kits | <mark>Match Procedure to Bedside Rescue Gear</mark>',
    options: [
      { key: 'A', text: 'Total Thyroidectomy / Carotid Endarterectomy → <mark>Emergency tracheostomy tray, suction, O2, IV Calcium Gluconate</mark>.' },
      { key: 'B', text: 'New Tracheostomy (Fresh) → <mark>Spare sterile trach (same size + smaller), obturator, tracheal dilator/hemostat</mark>.' },
      { key: 'C', text: 'Chest Tube Drainage System → <mark>Sterile Vaseline/occlusive gauze, tape (3-sided valve!), two rubber-tipped hemostats</mark>.' },
      { key: 'D', text: 'Sengstaken-Blakemore Esophageal Variceal Tube → <mark>Heavy bandage scissors taped prominently</mark> (cut balloons immediately if airway occluded!).' },
      { key: 'E', text: 'Fresh Tonsillectomy Adult/Child → Clear red cranberry Jell-O and sharp potato chips.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Knowing exact bedside emergency tools saves lives within seconds when necks swell, trachs eject, chest tubes pull, or variceal balloons migrate up into the larynx!',
    distractorAudit: {
      A: 'Correct Kit: Hematoma tracheal compression & hypocalcemia rescue.',
      B: 'Correct Kit: Re-establishes fresh trach tract.',
      C: 'Correct Kit: Prevents tension pneumothorax on accidental pull.',
      D: 'Correct Kit: Scissors deflate migrated balloon choking trachea instantly.',
      E: 'Post-Tonsillectomy Mistake: NO red foods/liquids (masks bright blood!), NO rough/crunchy chips, NO straws (suction breaks clot!), watch frequent swallowing!'
    },
    masteryRule: 'Bedside Safety Pairs: Thyroid = Trach Tray+Ca; Chest Tube = Occlusive Gauze; Blakemore = Scissors; Amputation = Tourniquet; Tonsillectomy = NO Red Food/Straws!'
  },
  {
    id: 'ms-fn-13',
    domains: ['medsurg-final'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which outcome improvements validate safe effective hospital stabilization across multi-system Med-Surg care? (Select all that apply.)',
    cues: 'Clinical Evaluation Synthesis | <mark>Target End-Organ Perfusion & Lab Goals</mark>',
    options: [
      { key: 'A', text: 'Post-op hemorrhage patient’s urine output rebounds smoothly from <mark>15 mL/hr back up to ≥ 35–50 mL/hr</mark> following fluid/blood resuscitation.' },
      { key: 'B', text: 'COPD exacerbation client stabilizes comfortably at <mark>SpO2 90% on 28% Venturi mask</mark> with alert oriented mentation and resolved tachypnea.' },
      { key: 'C', text: 'Cirrhosis ascites encephalopathy client passes <mark>3 soft stools/day on lactulose with resolution of hand-flapping asterixis</mark>.' },
      { key: 'D', text: 'Warfarin atrial fibrillation client’s INR spikes sharply to <mark>6.4</mark> with bleeding gums.' },
      { key: 'E', text: 'DKA client’s <mark>anion gap closes cleanly (< 12 mEq/L), venous pH normalizes (≥ 7.30–7.35), and serum K+ stabilizes at 4.1 mEq/L</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Effective clinical outcomes link resuscitation to target end-organ metrics: UOP ≥ 30 mL/hr, COPD 88–92% w/ clear mental status, Lactulose 2–3 soft stools clearing asterixis, and DKA anion gap closure.',
    distractorAudit: {
      A: 'Correct Evaluation: Restored renal perfusion.',
      B: 'Correct Evaluation: Optimal COPD oxygenation without CO2 narcosis.',
      C: 'Correct Evaluation: Effective ammonia clearance.',
      D: 'Toxic Hemorrhage Failure: Supratherapeutic INR 6.4 demands immediate hold + Vitamin K.',
      E: 'Correct Evaluation: Ready to transition IV insulin drip cleanly onto SubQ after overlap.'
    },
    masteryRule: 'DKA Recovery Milestone = STOP IV Insulin ONLY After Anion Gap Closes (< 12) + Overlap First SubQ Dose by 1–2 Hrs Before Stopping Drip!'
  }
];
