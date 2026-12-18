// Maternal-Newborn Part 1 Question Bank (Antepartum/GTPAL, Third-Trimester Bleeding & Preeclampsia, Intrapartum & EFM VEAL CHOP)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_OB_1 = [
  // ==================== DOMAIN 28: ob-antepartum (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'ob-ap-01',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A pregnant client at her initial prenatal visit gives the following obstetric history: <mark>pregnant right now (4th pregnancy), delivered a healthy son at 39 weeks, delivered twins alive at 35 weeks, and experienced one spontaneous miscarriage at 9 weeks</mark>. What is her exact <mark>GTPAL</mark>?',
    cues: 'Obstetric GTPAL Parity | <mark>Twins = 1 Delivery (Para) + 2 Living Children</mark>',
    options: [
      { key: 'A', text: 'G4 T1 P1 A1 L2' },
      { key: 'B', text: '<mark>G4 T1 P1 A1 L3</mark>' },
      { key: 'C', text: 'G4 T1 P2 A1 L3' },
      { key: 'D', text: 'G3 T1 P1 A1 L3' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<strong>G</strong> (total pregnancies including current) = 4; <strong>T</strong> (Term deliveries ≥ 37 wks) = 1; <strong>P</strong> (Preterm delivery episodes 20–36 wks: twin birth counts as ONE delivery!) = 1; <strong>A</strong> (Abortions/miscarriages < 20 wks) = 1; <strong>L</strong> (Living individual children: 1 singleton + 2 twins) = <mark>3</mark>.',
    distractorAudit: {
      A: 'Living Count Error: Twins add TWO individual living children (1 + 2 = 3).',
      B: 'Correct GTPAL: G4 T1 P1 A1 L3.',
      C: 'Para Inflation Trap: Multiple gestations (twins/triplets) count as ONE birth event (P1), not two.',
      D: 'Current Pregnancy Error: Gravida always counts the current pregnancy!'
    },
    masteryRule: 'GTPAL Multiples Law: Twins/Triplets = +1 Gravida, +1 Term/Preterm Birth Event (P), +2/+3 Living Children (L)!'
  },
  {
    id: 'ob-ap-02',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Using <mark>Naegele’s Rule</mark>, calculate the Estimated Date of Birth (EDB) for a prenatal client whose last normal menstrual period (<mark>LMP</mark>) began on <mark>October 18, 2026</mark>.',
    cues: 'Naegele’s Rule | <mark>LMP Oct 18 → -3 Months + 7 Days + 1 Year</mark>',
    options: [
      { key: 'A', text: 'July 11, 2027' },
      { key: 'B', text: '<mark>July 25, 2027</mark>' },
      { key: 'C', text: 'January 25, 2027' },
      { key: 'D', text: 'August 25, 2027' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Naegele’s Rule = Subtract 3 calendar months from LMP (<mark>Oct → July</mark>), Add 7 days (<mark>18 + 7 = 25</mark>), and Add 1 year (<mark>2026 → 2027</mark>) = <mark>July 25, 2027</mark>.',
    distractorAudit: {
      A: 'Sign Error: Subtracting 7 days gives 11 instead of adding +7.',
      B: 'Correct Date: Oct 18 - 3 mo (July) + 7 days (25) + 1 yr (2027).',
      C: 'Added 3 Months Trap: Adding months pushes into January prematurely.',
      D: 'Month Counting Error: Oct - 3 = July (month 10 - 3 = 7).'
    },
    masteryRule: 'Naegele’s EDB = First Day LMP - 3 Months + 7 Days + 1 Year.'
  },
  {
    id: 'ob-ap-03',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During a routine 30-week prenatal non-stress test lying flat on her back, a pregnant client suddenly becomes <mark>pale, clammy, lightheaded, and hypotensive (BP 82/46 mmHg) with decelerating FHR</mark>. What is the FIRST bedside action?',
    cues: 'Supine Hypotensive Syndrome | <mark>30 Wks Supine + BP 82/46</mark>',
    options: [
      { key: 'A', text: 'Elevate foot of bed straight into Trendelenburg supine.' },
      { key: 'B', text: '<mark>Turn the client immediately onto her LEFT lateral side (or place wedge under right hip)</mark> to lift the heavy gravid uterus off the <mark>inferior vena cava</mark>.' },
      { key: 'C', text: 'Start immediate CPR chest compressions.' },
      { key: 'D', text: 'Administer IV furosemide 40 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A heavy second/third-trimester uterus compresses the abdominal <mark>inferior vena cava and aorta</mark> when supine, starving maternal cardiac preload and placental perfusion; shifting to the <mark>left lateral position</mark> restores BP instantly!',
    distractorAudit: {
      A: 'Worsens Compression: Heavy baby presses even harder upward onto vena cava.',
      B: 'Correct Priority: Immediate left-lateral tilt unloads vena cava preload cleanly.',
      C: 'Premature Code: Client is breathing with a pulse—fix positional compression first.',
      D: 'Shock Escalator: Diuretics drop preload further.'
    },
    masteryRule: 'Pregnancy Hypotension While Lying Flat = Supine Vena Cava Compression → Turn LEFT Lateral Immediately!'
  },
  {
    id: 'ob-ap-04',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An <mark>Rh-negative pregnant client (indirect Coombs negative)</mark> at <mark>28 weeks gestation</mark> (and again post-amniocentesis or after miscarriage/abdominal trauma) asks why she needs an intramuscular <mark>Rho(D) immune globulin (RhoGAM)</mark> injection now. Which explanation is accurate?',
    cues: 'Rh Isoimmunization Shield | <mark>28 Wks & Within 72h Post-Birth (If Baby Rh+)</mark>',
    options: [
      { key: 'A', text: 'It cures existing chronic maternal anti-Rh antibodies already formed years ago.' },
      { key: 'B', text: '<mark>RhoGAM destroys any stray fetal Rh-positive red blood cells entering maternal circulation BEFORE the mother’s immune system makes permanent antibodies</mark> that could destroy future Rh+ fetuses (erythroblastosis fetalis).' },
      { key: 'C', text: 'RhoGAM is administered directly to the newborn infant after birth.' },
      { key: 'D', text: 'Only given if the mother is Rh-positive and baby is Rh-negative.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'RhoGAM prevents isoimmunization in unsensitized <mark>Rh-negative mothers (Cooombs negative!)</mark>; administer routinely at <mark>28 weeks gestation, after amniocentesis/ectopic/miscarriage/trauma, and within 72 hours post-delivery if newborn proves Rh-positive</mark>.',
    distractorAudit: {
      A: 'Prevention Only: Once maternal Indirect Coombs turns POSITIVE, sensitization already happened and RhoGAM no longer helps.',
      B: 'Correct Mechanism & Timing: Prevents hemolytic disease in subsequent pregnancies.',
      C: 'Wrong Recipient: ALWAYS injected IM into the MOTHER, never the baby!',
      D: 'Reversed Blood Types: Only Rh-NEGATIVE mothers face incompatibility risk with Rh+ babies.'
    },
    masteryRule: 'RhoGAM = Unsensitized (Indirect Coombs Negative) Rh-NEGATIVE Mother Only → Give IM to MOM at 28 Wk + < 72h Post-Birth (If Baby Rh+) + After Amniocentesis/Miscarriage/Trauma!'
  },
  {
    id: 'ob-ap-05',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'At <mark>9 weeks gestation</mark>, a client arrives in the ED with <mark>severe sharp unilateral stabbing RLQ pelvic pain, scant dark vaginal spotting, referred right shoulder-tip pain, and BP 88/52 mmHg</mark>. What pregnancy complication requires immediate surgical prep?',
    cues: 'First-Trimester Ruptured Ectopic | <mark>Unilateral Pelvic Pain + Shoulder Referral + Shock</mark>',
    options: [
      { key: 'A', text: 'Benign round ligament stretching pain.' },
      { key: 'B', text: '<mark>Ruptured Ectopic Tubal Pregnancy</mark> causing intraperitoneal hemorrhage irritating the diaphragm (referred shoulder Kehr pain) → two large-bore IVs, type & cross, NPO, STAT salpingectomy OR.' },
      { key: 'C', text: 'Normal expected implantation bleeding.' },
      { key: 'D', text: 'Placenta previa.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic ruptured ectopic triad: <mark>missed period/positive hCG + sudden sharp unilateral pelvic tear + referred shoulder pain (blood under diaphragm!) + hemorrhagic shock</mark>. Never give methotrexate once ruptured/unstable—prep emergency surgery STAT!',
    distractorAudit: {
      A: 'Fatal Miss: Benign round ligament ache never causes BP 88/52 and shoulder referral.',
      B: 'Correct Emergency: Ruptured tubal ectopic hemorrhage.',
      C: 'Timing/Acuity Error: Mild spotting doesn’t drop BP to 88/52.',
      D: 'Trimester Mismatch: Previa occurs after 20 weeks, not 9 weeks.'
    },
    masteryRule: 'First Trimester Unilateral Tear + Shoulder Pain + Low BP = Ruptured Ectopic Pregnancy → 2 Large-Bore IVs + Type/Cross + STAT OR (Unruptured Stable = IM Methotrexate, Avoid Folate/Sun/Alcohol!).'
  },
  {
    id: 'ob-ap-06',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client at <mark>16 weeks gestation</mark> has a uterine fundal height measuring at the umbilicus (<mark>22 cm—far too large for dates</mark>), absent fetal heart tones, severe hyperemesis, early pre-eclampsia hypertension, and brownish prune-juice vaginal discharge passing <mark>grape-like fluid vesicles</mark>. What condition is present and what long follow-up is mandatory?',
    cues: 'Gestational Trophoblastic Disease (Molar Pregnancy) | <mark>Large Uterus + No FHT + Grape Vesicles + High hCG</mark>',
    options: [
      { key: 'A', text: 'Normal healthy twin gestation requiring iron alone.' },
      { key: 'B', text: '<mark>Hydatidiform Mole (Molar Pregnancy)</mark> — prepare vacuum curettage evacuation, follow serial <mark>serum hCG levels down to zero for 6–12 months</mark>, and <mark>strictly avoid pregnancy for 1 full year</mark> (screen choriocarcinoma!).' },
      { key: 'C', text: 'Cervical insufficiency needing immediate cerclage stitch.' },
      { key: 'D', text: 'Normal physiological quickening.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Proliferating molar trophoblasts balloon the uterus huge ("snowstorm ultrasound"), spike sky-high hCG (severe vomiting & preeclampsia < 20 wks!), shed grape-like vesicles without a fetus, and risk malignant <mark>choriocarcinoma</mark>—requiring <mark>1 year of strict contraception while tracking serial hCG</mark>!',
    distractorAudit: {
      A: 'No Fetal Heartbeat: Twin gestation shows two clear fetal heartbeats and no grape vesicles.',
      B: 'Correct Management: Evacuation + serial hCG tracking + strict 1-year birth control (new pregnancy masks choriocarcinoma rising hCG!).',
      C: 'Opposite Presentation: Incompetent cervix causes painless cervical dilation around 16–22 wks without preeclampsia or vesicles.',
      D: 'Normal Milestone Trap: Quickening (first fetal flutter) starts ~16–20 wks.'
    },
    masteryRule: 'Molar Pregnancy = Fundus Huge for Dates + High hCG/Hyperemesis/Preeclampsia < 20 Wks + Snowstorm Ultrasound + Grape Vesicles → Track hCG x 1 Yr (Avoid Pregnancy 1 Yr!).'
  },
  {
    id: 'ob-ap-07',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Interpreting a third-trimester <mark>Non-Stress Test (NST)</mark> strip over 20 minutes: baseline FHR is 140 bpm with moderate variability and <mark>two distinct fetal heart accelerations peaking ≥ 15 bpm above baseline lasting ≥ 15 seconds</mark> coinciding with fetal kicks. How does the nurse classify this strip?',
    cues: 'Antepartum Fetal Surveillance | <mark>NST ≥ 32 Wks Criteria (15×15 × 2 in 20 Min)</mark>',
    options: [
      { key: 'A', text: 'Non-reactive abnormal strip requiring emergency C-section.' },
      { key: 'B', text: '<mark>Reactive (Reassuring / Normal)</mark> strip confirming intact fetal autonomic oxygenation; if initially non-reactive after 20m, extend to 40m or offer <mark>cold drink/juice/vibroacoustic stimulation</mark> before ordering a Biophysical Profile (BPP).' },
      { key: 'C', text: 'Late uteroplacental insufficiency deceleration.' },
      { key: 'D', text: 'Positive contraction stress test emergency.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'At ≥ 32 weeks, <mark>2+ accelerations ≥ 15 bpm × 15 sec within 20 minutes</mark> (10×10 if < 32 wks!) defines a reassuring <mark>Reactive NST</mark>. Sleep cycles often cause initial quiet strips—give mom oral cold water/juice or gentle vibroacoustic wake-up before escalating to BPP!',
    distractorAudit: {
      A: 'Reversed Reading: Two 15×15 accels IS healthy reactivity.',
      B: 'Correct Interpretation: Normal oxygenation and autonomic reactivity.',
      C: 'Opposite Wave: Accelerations go UP cleanly; decelerations drop DOWN.',
      D: 'Wrong Test: CST requires induced contractions checking for late decelerations (Negative CST = good; Positive CST = bad!).'
    },
    masteryRule: 'Reactive NST (GOOD!) = ≥ 2 Accels (15 bpm × 15 sec) in 20 Min (10×10 if <32 wk); CST = NEGATIVE = GOOD (No Late Decels) / POSITIVE = BAD!'
  },
  {
    id: 'ob-ap-08',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'At <mark>26 weeks gestation</mark>, an asymptomatic client takes the standard <mark>1-hour 50-g oral Glucose Challenge Screening Test (GCT)</mark> and scores <mark>158 mg/dL</mark>. What is the nurse’s next step?',
    cues: 'Gestational Diabetes (GDM) Screening | <mark>1-Hr ≥ 130–140 Screening → 3-Hr Diagnostic GTT</mark>',
    options: [
      { key: 'A', text: 'Diagnose Type 1 diabetes immediately and begin high-dose insulin today.' },
      { key: 'B', text: '<mark>Schedule the diagnostic 3-hour 100-g fasting Oral Glucose Tolerance Test (OGTT)</mark> — remember 1-hr screen (cutoff ≥ 130–140 mg/dL) requires fasting 3-hour diagnostic confirmation!' },
      { key: 'C', text: 'Reassure client that 158 mg/dL is comfortably normal in pregnancy.' },
      { key: 'D', text: 'Start oral glyburide/metformin without repeat fasting blood draws.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Routine GDM screening occurs at <mark>24–28 weeks</mark>: the non-fasting 1-hour 50-g GCT only <mark>screens</mark> (abnormal ≥ 130–140 mg/dL); diagnosis requires failing 2+ draws on the <mark>fasting 3-hour 100-g OGTT</mark> (managed first with diet/exercise, then <mark>Insulin</mark>!).',
    distractorAudit: {
      A: 'Premature Diagnosis: A positive 1-hr screen alone isn’t diagnostic yet.',
      B: 'Correct Next Step: Perform confirmatory fasting 3-hour OGTT.',
      C: 'Unsafe Miss: ≥ 140 exceeds threshold consistently.',
      D: 'Premature Drug: Nutrition/exercise + insulin remain gold standard only after confirmed OGTT.'
    },
    masteryRule: 'GDM Screening (24–28 Wks): 1-Hr 50g Screen (Non-Fasting) ≥ 130–140 → Order Confirmatory Fasting 3-Hr 100g OGTT! (Infant Risk = Macrosomia + Hypoglycemia At Birth!).'
  },
  {
    id: 'ob-ap-09',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'At <mark>36 weeks gestation</mark>, a prenatal client undergoes routine vaginal-rectal swab screening for <mark>Group B Streptococcus (GBS)</mark> and returns <mark>POSITIVE</mark>. Which antepartum/intrapartum plan protects the newborn from fatal neonatal GBS sepsis/meningitis?',
    cues: 'GBS Screening Protocol | <mark>Swab at 35–37 Wks • Treat Strictly INTRAPARTUM IV Penicillin</mark>',
    options: [
      { key: 'A', text: 'Administer immediate 7-day oral amoxicillin today at 36 weeks only.' },
      { key: 'B', text: '<mark>Reassure client GBS is harmless flora for adults and wait until ACTIVE LABOR onset or membrane rupture (ROM) to infuse IV Penicillin G (or Ampicillin/Cefazolin) ≥ 4 hours before birth</mark>.' },
      { key: 'C', text: 'Mandate automatic emergency Cesarean birth solely due to GBS.' },
      { key: 'D', text: 'Ignore completely since newborns have full IgG immunity to GBS.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Treating GBS orally at 36 weeks fails because vaginal flora rapidly recolonizes before delivery! Administer <mark>IV Penicillin G (or Ampicillin) intrapartum during active labor/ROM</mark> (at least 4 hours pre-delivery) to shield the passing infant cleanly.',
    distractorAudit: {
      A: 'Recolonization Failure: Antepartum oral pills wear off before delivery leaving newborn unprotected.',
      B: 'Correct Standard: Intrapartum IV Penicillin G q4h during labor blocks vertical transmission.',
      C: 'Unnecessary Surgery: Planned vaginal delivery with IV antibiotics is completely safe (if scheduled C-section before labor & intact membranes, abx aren’t even required!).',
      D: 'Fatal Neonatal Sepsis: Untreated GBS causes lethal early neonatal pneumonia and meningitis.'
    },
    masteryRule: 'GBS Screen = 35–37 Wks Vaginal/Rectal Swab → Positive Treated ONLY During Active Labor/ROM w/ IV Penicillin G (≥ 4h Pre-Birth)!'
  },
  {
    id: 'ob-ap-10',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>maternal prenatal blood test result</mark> indicates an <mark>acute pregnancy fetal danger</mark> if <mark>Rubella titer returns NON-IMMUNE (< 1:8 / negative)</mark> at the first trimester prenatal visit?',
    cues: 'TORCH Infections & Maternal Vaccination | <mark>MMR Live Vaccine BANNED Until Immediate Postpartum</mark>',
    options: [
      { key: 'A', text: 'Administer subcutaneous MMR live vaccine immediately today at 10 weeks.' },
      { key: 'B', text: '<mark>Advise strict avoidance of ill rash contacts during pregnancy, hold MMR vaccine strictly throughout pregnancy, and vaccinate POSTPARTUM before hospital discharge (teaching 1–3 month contraception post-shot!)</mark>.' },
      { key: 'C', text: 'Tell mother non-immune rubella means she already passed immunity cleanly to fetus.' },
      { key: 'D', text: 'Administer Varicella live vaccine now at 14 weeks instead.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'First-trimester <mark>Rubella infection</mark> causes devastating congenital blindness, deafness, and heart defects (PDA/cataracts)! Because <mark>MMR and Varicella are LIVE attenuated vaccines</mark>, NEVER give them during pregnancy—vaccinate immediately postpartum + require <mark>≥ 4 weeks (1 month) pregnancy avoidance</mark> (breastfeeding is safe!).',
    distractorAudit: {
      A: 'Fetal Teratogen Violation: Live MMR/Varicella are STRICTLY BANNED during pregnancy.',
      B: 'Correct Bundle: Strict prenatal avoidance → Postpartum MMR pre-discharge → Avoid conception 1 month (safe to breastfeed!).',
      C: 'Opposite Fact: Non-immune means zero protective antibodies exist.',
      D: 'Same Contraindication: Varicella is also live and strictly forbidden in pregnancy.'
    },
    masteryRule: 'Prenatal Live Vaccines Banned (MMR, Varicella, Nasal Flu) → Give Postpartum Pre-Discharge + Avoid Pregnancy 1 Month (Tdap Safe Every Pregnancy 27–36 Wks; Inactivated Flu Shot Safe Any Trimester!).'
  },
  {
    id: 'ob-ap-11',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which physiological adaptation during a healthy <mark>normal pregnancy</mark> causes <mark>mild lowered hematocrit/hemoglobin ("physiologic anemia" Hgb 11.2 g/dL)</mark> without signifying dangerous pathologic disease?',
    cues: 'Normal Maternal Cardiovascular Adaptation | <mark>Plasma Volume Up ~45–50% > RBC Rise ~20–30%</mark>',
    options: [
      { key: 'A', text: 'Acute internal gastrointestinal bleeding in every pregnant adult.' },
      { key: 'B', text: '<mark>Maternal plasma volume expands ~45–50% disproportionately faster than red blood cell mass expands (~20–30%), creating healthy hemodilution</mark> (plus mild pulse rise +10–15 bpm and 2nd-trimester physiologic BP dip).' },
      { key: 'C', text: 'Bone marrow failure destroying platelets down to 20,000.' },
      { key: 'D', text: 'Severe life-threatening polycythemia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Plasma dilutional expansion supplies placental flow and offsets normal delivery blood loss—making Hgb ≥ 11.0 (10.5 in 2nd tri) normal! Remember true gestational emergencies: <mark>platelets < 100k, Hgb < 10.5–11</mark>, or <mark>BP rising ≥ 140/90</mark> (normal 2nd-trimester BP actually drops slightly from progesterone vasodilation!).',
    distractorAudit: {
      A: 'False Alarm: Normal pregnancy hemodilution accounts for mild Hgb dip.',
      B: 'Correct Physiology: Plasma volume surge dilutes RBC concentration while protecting maternal reserve.',
      C: 'HELLP Syndrome Alert: Marked thrombocytopenia (< 100k) is NEVER normal pregnancy.',
      D: 'Opposite Change: Hemoconcentration (high Hct in preeclampsia) warns of intravascular depletion.'
    },
    masteryRule: 'Normal Pregnancy Labs: Mild Hgb 11–12 Dilutional ("Physiologic Anemia"), Mild WBC Up (12–15k Labor), Slightly ↑Heart Rate (+10–15 bpm), Slightly ↓2nd-Tri BP!'
  },
  {
    id: 'ob-ap-12',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A pregnant client at 10 weeks suffers severe <mark>Hyperemesis Gravidarum</mark> with <mark>5% body weight loss, positive urine ketones, dry mucosa, and hypokalemia K+ 3.1 mEq/L</mark>. What is the PRIORITY hospital inpatient management?',
    cues: 'Hyperemesis Gravidarum | <mark>Dehydration + Starvation Ketonuria + Electrolyte Loss</mark>',
    options: [
      { key: 'A', text: 'Force large spicy high-fat meals immediately upon arrival.' },
      { key: 'B', text: '<mark>NPO gut rest initially alongside IV crystalloid hydration + Thiamine (Vitamin B1) + Potassium replacement + IV antiemetics (Ondansetron/Metoclopramide/Vitamin B6-Doxylamine)</mark> before slowly advancing to small frequent dry bland carbs.' },
      { key: 'C', text: 'Give oral thiazide diuretic and iron pills on an empty stomach.' },
      { key: 'D', text: 'Reassure client that 10% weight loss with ketonuria is typical mild morning sickness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Intractable vomiting with dehydration/ketonuria depletes potassium and B1 (Wernicke encephalopathy risk!); stabilize via <mark>NPO rest, IV fluids + Vitamin B1 + electrolytes, and antiemetics</mark>, then reintroduce <mark>dry crackers/toast before rising, small low-fat protein meals, and separate liquids 30m between meals</mark>!',
    distractorAudit: {
      A: 'Emesis Trigger: Heavy greasy foods worsen hyperemesis vomiting immediately.',
      B: 'Correct Bundle: Corrects dehydration, ketosis, electrolytes, and B1 safety first.',
      C: 'Harms Both: Diuretics worsen shock; oral iron triggers brutal nausea.',
      D: 'Threshold Confusion: Weight loss > 5%, ketonuria, and hypokalemia define pathologic Hyperemesis Gravidarum requiring hospitalization.'
    },
    masteryRule: 'Hyperemesis Gravidarum (>5% Wt Loss + Ketonuria) = NPO + IV Hydration + Electrolytes + Thiamine + IV Antiemetics → Advance Dry Crackers Before Rising + Liquids Between Meals!'
  },
  {
    id: 'ob-ap-13',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Reviewing prenatal screening tests between weeks 11 and 20, which test diagnoses fetal <mark>open neural tube defects (spina bifida / anencephaly)</mark> vs. <mark>Down Syndrome (Trisomy 21)</mark> via maternal <mark>MSAFTP blood screen</mark>?',
    cues: 'MSAFTP Maternal Serum Alpha-Fetoprotein | <mark>High AFP = Open Tube Defect; Low AFP = Down Syndrome</mark>',
    options: [
      { key: 'A', text: 'Low MSAFP strongly suggests spina bifida; High MSAFP confirms Trisomy 21.' },
      { key: 'B', text: '<mark>HIGH MSAFP alerts to Open Neural Tube Defects (spina bifida/omphalocele leaking fetal AFP into amniotic fluid) or underestimated gestational age</mark>; <mark>LOW MSAFP alerts to Trisomy 21 (Down Syndrome)</mark> (follow with targeted ultrasound & amniocentesis).' },
      { key: 'C', text: 'MSAFP alone definitively proves diagnosis requiring immediate delivery without ultrasound.' },
      { key: 'D', text: 'Dietary maternal folic acid supplementation raises spina bifida incidence.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>"HIP" (High AFP = Open Spine/Neural Tube) & "Low Down" (Low AFP = Down Syndrome)</mark>. Always verify accurate gestational dates first by ultrasound before jumping to amniocentesis! Daily <mark>Folic Acid 400–800 mcg</mark> BEFORE conception cuts neural tube defects up to 70%!',
    distractorAudit: {
      A: 'Reversed Pattern: Open neural leaks AFP HIGH; Trisomy 21 keeps AFP LOW.',
      B: 'Correct Interpretation: Guides confirmatory ultrasound/amniocentesis cleanly.',
      C: 'Screening vs Diagnostic Trap: Quad/MSAFP is ONLY a screen (most abnormal highs simply come from wrong LMP dating or twins!).',
      D: 'Opposite Effect: Folic acid prevents spina bifida.'
    },
    masteryRule: 'MSAFP Screen (15–20 Wks) = HIGH ("Open Hole") → Spina Bifida / Twins / Wrong Dates; LOW ("Down") → Trisomy 21! Prevent w/ Pre-Conception Folic Acid 400–800 mcg!'
  },
  {
    id: 'ob-ap-14',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Preparing a client at <mark>17 weeks gestation</mark> for a diagnostic <mark>transabdominal Amniocentesis</mark> vs. a third-trimester amniocentesis for lung maturity, what <mark>bladder instruction</mark> differs sharply from an early ultrasound?',
    cues: 'Amniocentesis Bladder Prep | <mark>Verify Bladder & RhoGAM Post-Tap</mark>',
    options: [
      { key: 'A', text: 'Always keep bladder bursting full right during amniocentesis needle insertion at 28 weeks.' },
      { key: 'B', text: '<mark>Empty bladder immediately BEFORE mid/late amniocentesis needle puncture</mark> (prevents puncturing bladder! Whereas <mark>early 1st-trimester ultrasound alone uses a FULL bladder</mark> to push uterus up for viewing), monitor FHR/contractions, and give <mark>RhoGAM if Rh-negative</mark>!' },
      { key: 'C', text: 'Expect steady gushing amniotic fluid leakage and fever 38.5°C cleanly afterward.' },
      { key: 'D', text: 'Skip fetal monitoring completely after needle removal.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the bladder rule cleanly: <mark>Early pelvic ultrasound = FULL bladder</mark> (acoustic window elevates tiny uterus); <mark>Amniocentesis = EMPTY bladder BEFORE puncture</mark> (avoid piercing urinary bladder! Keep RhoGAM ready for Rh-neg moms and watch <mark>L/S lung maturity ratio ≥ 2:1</mark>!).',
    distractorAudit: {
      A: 'Bladder Perforation Risk: Late pregnancy needle puncture needs an EMPTY bladder.',
      B: 'Correct Bundle: Empty bladder + ultrasound guidance + FHR monitor + RhoGAM if Rh-neg.',
      C: 'PROM / Chorioamnionitis Red Flags: Fluid leaking or fever after amniocentesis = immediate hospital evaluation!',
      D: 'Safety Breach: Monitor FHR and uterine irritability 30–60m post-procedure.'
    },
    masteryRule: 'Bladder Rule: Early Pregnancy Ultrasound = FULL Bladder; Amniocentesis = EMPTY Bladder First + RhoGAM (if Rh-) + Report Fever/Fluid Leak/Cramps; Fetal Lung L/S Ratio ≥ 2:1 = Mature!'
  },
  {
    id: 'ob-ap-15',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>presumptive vs. probable vs. positive pregnancy sign</mark> provides <mark>100% POSITIVE objective proof of a living fetus</mark> (ruling out molar pregnancy, tumors, and false hormones)?',
    cues: 'Pregnancy Sign Tiers | <mark>Presumptive (Mom Feels) vs Probable (Examiner Signs) vs Positive (Fetus Seen/Heard)</mark>',
    options: [
      { key: 'A', text: 'Amenorrhea, nausea, quickening, and positive home urine hCG pregnancy strip.' },
      { key: 'B', text: '<mark>Auscultating distinct fetal heart tones (Doppler ~10–12w), visualizing gestational sac/fetus on ultrasound, OR examiner palpating independent fetal movement</mark>.' },
      { key: 'C', text: 'Goodell (soft cervix), Chadwick (bluish-purple vagina), and Hegar (soft lower uterine segment) signs.' },
      { key: 'D', text: 'Braxton Hicks contractions and ballottement.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the clean 3-tier classification: <mark>Presumptive</mark> (mom feels: nausea, amenorrhea, breast tenderness, fatigue, quickening); <mark>Probable</mark> (examiner/lab cues that could be tumors/moles: +hCG, Goodell/Chadwick/Hegar, ballottement, Braxton Hicks); <mark>POSITIVE</mark> (100% baby: <mark>FHR heard, Ultrasound fetus seen, Examiner feels fetal kicks/outline</mark>).',
    distractorAudit: {
      A: 'Presumptive + Probable Trap: Quickening is subjective presumptive; positive hCG can occur in molar pregnancy/tumors (Probable!).',
      B: 'Correct Positive Proof: Only seeing/hearing/examiner-feeling the actual fetus proves pregnancy 100%.',
      C: 'Probable Signs Trap: Pelvic vascularity signs are Probable.',
      D: 'Probable Signs Trap: Can mimic fibroids/pelvic masses.'
    },
    masteryRule: 'Positive Signs of Pregnancy (Only 3!) = Hear Fetal Heartbeat (110–160), See Fetus on Ultrasound, Examiner Feels Fetal Movement/Outline! (+hCG Test = PROBABLE Only!).'
  },
  {
    id: 'ob-ap-16',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'At a routine prenatal teaching visit for a client taking <mark>oral ferrous sulfate (iron) prenatal supplements</mark> for iron-deficiency anemia, what simple nutrition pairing improves absorption safely without harming folate?',
    cues: 'Prenatal Iron + Folic Acid | <mark>Vitamin C Boost • Milk/Antacid Separation</mark>',
    options: [
      { key: 'A', text: 'Wash down prenatal iron tablet every morning with a tall cold glass of whole milk.' },
      { key: 'B', text: '<mark>Take iron tablet between meals with orange juice (Vitamin C) and separate from dairy milk, calcium antacids, coffee/tea, and prenatal calcium by ≥ 2 hours</mark> while increasing fiber/water for mild constipation.' },
      { key: 'C', text: 'Avoid dietary dark leafy greens and citrus completely.' },
      { key: 'D', text: 'Take iron alongside calcium Tums simultaneously at noon.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Ascorbic acid (Vitamin C) keeps ferrous iron soluble for duodenal absorption, whereas calcium in milk/antacids and tannins in tea/coffee block uptake; warn pregnant clients normal <mark>dark green-black stools and mild constipation</mark> occur cleanly.',
    distractorAudit: {
      A: 'Calcium Block Trap: Milk inhibits oral iron absorption up to 50%.',
      B: 'Correct Teaching: Vitamin C + water spacing + stool-softening fiber.',
      C: 'Folate Deprivation: Leafy greens supply crucial neural-tube folate.',
      D: 'Antacid Interference: Calcium carbonate blocks iron absorption.'
    },
    masteryRule: 'Prenatal Iron = Take With Vitamin C (OJ) Between Meals; Avoid Milk/Tums/Tea x 2h; Expect Harmless Dark Green/Black Stool + Push Fiber/Water!'
  },
  {
    id: 'ob-ap-17',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client at <mark>16 weeks gestation</mark> with a history of two painless second-trimester pregnancy losses (<mark>cervical insufficiency / incompetent cervix</mark>) asks what procedure strengthens her cervix cleanly around week 12–14 until term.',
    cues: 'Cervical Insufficiency Management | <mark>Prophylactic McDonald Cerclage</mark>',
    options: [
      { key: 'A', text: 'Immediate elective Pitocin labor induction at 20 weeks.' },
      { key: 'B', text: '<mark>Transvaginal cervical Cerclage purse-string suture placement (12–14 wks) removed cleanly around 36–37 weeks</mark> — report sudden pink fluid gush, contractions, pelvic pressure, or fever STAT!' },
      { key: 'C', text: 'Routine high-impact aerobic exercise and sexual intercourse daily.' },
      { key: 'D', text: 'Remove cerclage stitch ONLY after active pushing stage 2 finishes at 40 weeks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A painless dilating cervix gets reinforced via surgical purse-string <mark>cerclage suture</mark> at 12–14 weeks and <mark>removed around 36–37 weeks</mark> (or IMMEDIATELY if preterm active labor/ROM erupts—pulling against a closed stitched cervix causes catastrophic <mark>uterine rupture</mark>!).',
    distractorAudit: {
      A: 'Previable Fetal Loss: Wrong intervention.',
      B: 'Correct Management: Cerclage reinforcement + activity/pelvic rest + report contractions/ROM STAT so suture comes out before labor tears cervix!',
      C: 'Triggers Dilation: Pelvic rest avoids cervical stimulation.',
      D: 'Cervical/Uterine Tear: Cerclage MUST come out BEFORE active labor pushes against it (unless scheduled C-section).'
    },
    masteryRule: 'Cervical Insufficiency = Painless 2nd-Trimester Dilation → Cerclage Stitch Placed 12–14 Wk, Removed 36–37 Wk (or STAT If Labor/ROM Starts!).'
  },
  {
    id: 'ob-ap-18',
    domains: ['ob-antepartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Interpreting a third-trimester <mark>Biophysical Profile (BPP)</mark> totaling <mark>8 out of 10</mark> (2 points each for fetal breathing, movement, tone, and reactive NST; <mark>0 points for amniotic fluid index — oligohydramnios AFI < 5 cm</mark>), what clinical alert applies despite the high numerical score?',
    cues: 'BPP Interpretation Nuance | <mark>Total 8/10 w/ Oligohydramnios Needs Close Action!</mark>',
    options: [
      { key: 'A', text: 'Normal 8/10 means ignore the zero amniotic fluid score completely for 4 weeks.' },
      { key: 'B', text: '<mark>Even though 8/10 generally reassures acute oxygenation, scoring 0 strictly on Amniotic Fluid Volume (oligohydramnios) signals chronic placental insufficiency or ROM and requires expedited obstetric delivery/close surveillance</mark>.' },
      { key: 'C', text: 'Polyhydramnios is proven by AFI < 5 cm.' },
      { key: 'D', text: 'Give oral furosemide immediately to shrink amniotic fluid further.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'On the 5-component <mark>BPP (0–10: Tone, Movement, Breathing, Fluid, NST — 2 pts each)</mark>, normal = 8–10 ONLY IF amniotic fluid is normal! <mark>Oligohydramnios (single pocket < 2 cm / AFI < 5 cm)</mark> risks cord compression and chronic uteroplacental failure—prompting immediate evaluation/induction!',
    distractorAudit: {
      A: 'Classic Trap: 8/10 with 0 points for fluid is NEVER routinely ignored.',
      B: 'Correct Nuance: Recognizes oligohydramnios exception on BPP.',
      C: 'Opposite Volume: Polyhydramnios (>2,000 mL / AFI > 24 cm) associates with esophageal atresia/GDM; Oligohydramnios (<300 mL / AFI < 5) signals renal agenesis/PROM/insufficiency!',
      D: 'Fatal Dehydration Trap: Never give furosemide to dry amniotic fluid.'
    },
    masteryRule: 'BPP (Max 10): 8–10 Normal ONLY If Amniotic Fluid Is Normal (2 pts)! BPP ≤ 4 = Urgent Delivery; Oligohydramnios (AFI < 5 cm) = Cord Compression / Renal / IUGR Alert!'
  },
  {
    id: 'ob-ap-19',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'Teaching a prenatal client at 24 weeks gestation the urgent <mark>Pregnancy Danger Signs requiring immediate clinic/ED call</mark>, which red flags MUST she report immediately? (Select all that apply.)',
    cues: 'Antepartum Red Flags | <mark>Preterm Labor • PROM • Preeclampsia • Bleeding • Decreased Kicks</mark>',
    options: [
      { key: 'A', text: '<mark>Any vaginal bleeding or sudden clear gush/trickle of fluid (ROM)</mark>.' },
      { key: 'B', text: '<mark>Severe unremitting headache, visual spots/blurring, sudden face/hand puffiness, or persistent epigastric RUQ pain</mark> (preeclampsia!).' },
      { key: 'C', text: '<mark>Marked decrease in fetal kick counts (< 10 distinct kicks over 2 hours while resting on side)</mark>.' },
      { key: 'D', text: '<mark>Regular rhythmic painful contractions/low backache before 37 weeks, fever > 38°C, or severe dysuria</mark>.' },
      { key: 'E', text: 'Mild ankle swelling at the end of a long summer standing shift resolving overnight with left lateral rest.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Teaching exact danger signs empowers mothers to catch previa/abruption, premature rupture of membranes (PROM), severe preeclampsia/HELLP, preterm labor, infection, and fetal hypoxia (<mark>< 10 kicks in 2h</mark>) hours earlier.',
    distractorAudit: {
      A: 'Correct Red Flag: Previa, abruption, or cord-prolapse PROM risk.',
      B: 'Correct Red Flag: Classic severe preeclampsia/HELLP target-organ signs.',
      C: 'Correct Red Flag: Fetal compromise check (< 10 movements in 2h → NST STAT!).',
      D: 'Correct Red Flag: Preterm labor / pyelonephritis sepsis.',
      E: 'Expected Physiologic Edema: Dependent ankle edema eased overnight by elevation is normal (unlike sudden facial/hand swelling!).'
    },
    masteryRule: 'Pregnancy Red Flags = Bleeding, Clear Fluid Gush, < 10 Kicks/2 Hr, Headache/Vision/Face-Hand Swell/RUQ Pain, Fever/Chills, Regular Preterm Cramps < 37 Wk!'
  },
  {
    id: 'ob-ap-20',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which dietary and environmental teratogen bans protect early fetal development during pregnancy? (Select all that apply.)',
    cues: 'Prenatal Environmental & Food Safety | <mark>Listeria • Toxoplasmosis • Mercury • Teratogens</mark>',
    options: [
      { key: 'A', text: 'Avoid <mark>raw/unpasteurized soft cheeses (feta/brie), cold deli meats unless heated steaming hot, and raw sushi</mark> (<mark>Listeria</mark> stillbirth/miscarriage risk!).' },
      { key: 'B', text: 'Avoid changing <mark>cat litter boxes</mark> and wear gloves gardening (<mark>Toxoplasmosis</mark> brain/eye congenital lesions!).' },
      { key: 'C', text: 'Eliminate <mark>high-mercury predator fish</mark> (shark, swordfish, king mackerel, tilefish) and strictly abstain from <mark>ALL alcohol (Fetal Alcohol Syndrome!), tobacco, and illicit drugs</mark>.' },
      { key: 'D', text: 'Keep sauna/hot tub sessions ≤ 104°F calmly for 30 minutes daily during organogenesis.' },
      { key: 'E', text: 'Limit dietary caffeine strictly ≤ 200 mg/day (~1 small 12-oz brewed cup coffee).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Listeria (unheated deli/unpasteurized cheese), Toxoplasma (cat litter/raw meat), Methylmercury (large fish), zero safe alcohol dose (FAS microcephaly/smooth philtrum!), and extreme hyperthermia (<mark>hot tubs > 101–102°F cause neural tube defects!</mark>) guide prenatal safety.',
    distractorAudit: {
      A: 'Correct Listeria Shield: Heat deli meats steaming hot; pasteurized dairy only.',
      B: 'Correct Toxoplasma Shield: Avoid litter boxes completely.',
      C: 'Correct Brain Shield: Zero alcohol, zero smoke, low-mercury salmon/shrimp < 12 oz/wk.',
      D: 'Hyperthermia Teratogen Trap: Hot tubs and saunas raise core maternal temp causing neural tube spina bifida defects!',
      E: 'Correct Limit: Keep caffeine ≤ 200 mg/day.'
    },
    masteryRule: 'Pregnancy Bans = Unheated Deli/Unpasteurized Soft Cheese (Listeria), Cat Litter (Toxoplasma), Shark/Swordfish (Mercury), Hot Tubs (Neural Tube!), ANY Alcohol (FAS!), High Caffeine (>200 mg)!'
  },
  {
    id: 'ob-ap-21',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which evidence-based remedies safely ease common harmless <mark>physiologic discomforts of pregnancy</mark> across trimesters 1 through 3? (Select all that apply.)',
    cues: 'Normal Prenatal Discomfort Care | <mark>Nausea • Heartburn • Leg Cramps • Round Ligament • Backache</mark>',
    options: [
      { key: 'A', text: 'Morning sickness nausea: eat dry crackers/toast <mark>before getting out of bed</mark>, small frequent low-fat bland meals, Vitamin B6 + ginger.' },
      { key: 'B', text: 'Painful nighttime calf cramp: straighten leg and <mark>dorsiflex foot toes upward toward shin</mark> (check NOT warm red swollen unilateral DVT first!).' },
      { key: 'C', text: 'Late heartburn/pyrosis: small frequent meals, stay upright post-meals, low-fat foods, approved calcium carbonate antacids (avoid sodium bicarb!).' },
      { key: 'D', text: 'Supine varicose veins/ankle swelling: elevate legs above heart, rest <mark>left lateral</mark>, wear support hose, avoid tight knee-socks or prolonged standing.' },
      { key: 'E', text: 'Use routine Fleet sodium phosphate enemas daily for mild prenatal progesterone constipation.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Progesterone slows gut motility and relaxes vessels causing safe discomforts eased cleanly with crackers pre-rise, foot dorsiflexion calf stretch, upright small meals, and leg elevation/left-lateral tilt—while severe dehydration/unilateral hot calf pain separates benign discomforts from pathology!',
    distractorAudit: {
      A: 'Correct Remedy.',
      B: 'Correct Remedy: Dorsiflexion stretches cramping gastrocnemius safely (never massage if DVT suspected!).',
      C: 'Correct Remedy: Avoid sodium bicarbonate antacids (edema/fluid overload!).',
      D: 'Correct Remedy: Restores venous return safely.',
      E: 'Preterm Labor & Electrolyte Hazard: Harsh stimulant/phosphate enemas trigger contractions—use fiber + water + mild stool softener instead.'
    },
    masteryRule: 'Pregnancy Comforts: Dry Crackers Pre-Rise (Nausea), Dorsiflex Calf Cramp (Verify No DVT!), Left Side/Elevate (Edema), Pelvic Tilts (Backache), Fiber+Water (Constipation).'
  },
  {
    id: 'ob-ap-22',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting nutritional targets during <mark>healthy normal-BMI singleton pregnancy and lactation</mark>, which caloric and micronutrient standards are evidence-based? (Select all that apply.)',
    cues: 'Prenatal Nutrition Benchmarks | <mark>Weight Gain • Extra Calories • Folic Acid • Hydration</mark>',
    options: [
      { key: 'A', text: 'Target healthy normal-BMI total pregnancy weight gain: <mark>25 to 35 lb</mark> (~1–4 lb total in 1st trimester, then ~1 lb/week in 2nd–3rd trimesters; underweight = 28–40 lb; obese = 11–20 lb).' },
      { key: 'B', text: 'Extra calorie need: ZERO extra needed in 1st trimester; <mark>+340 kcal/day in 2nd trimester; +452 kcal/day in 3rd trimester; +330–400 kcal/day during breastfeeding</mark>.' },
      { key: 'C', text: 'Folic acid supplement <mark>400–800 mcg/day</mark> starting before conception through pregnancy (prevents neural tube defects).' },
      { key: 'D', text: '"Eating for two" means doubling calorie intake to 4,000 kcal/day from week 4.' },
      { key: 'E', text: 'Drink 8–10 glasses (2–3 L) fluid daily + extra protein (~71 g/day) + calcium/vitamin D + iron.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: '"Eating for two" is a classic myth: 1st trimester needs zero extra calories, adding just ~340 kcal (an apple + yogurt + handful of almonds!) in 2nd and ~450 kcal in 3rd trimester for healthy 25–35 lb total gain.',
    distractorAudit: {
      A: 'Correct BMI Gain Brackets.',
      B: 'Correct Calorie Brackets: 0 → +340 → +452.',
      C: 'Correct Neural Tube Prevention.',
      D: 'Obesity/GDM/Macrosomia Trap: Excess gain drives GDM, preeclampsia, and C-section macrosomia.',
      E: 'Correct Hydration/Protein Goal.'
    },
    masteryRule: 'Pregnancy Calories = +0 (Tri 1) → +340 (Tri 2) → +452 (Tri 3) → +330–400 (Breastfeeding); Normal BMI Weight Gain = 25–35 lb!'
  },
  {
    id: 'ob-ap-23',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-risk maternal infections</mark> require targeted prenatal screening and specialized delivery or prophylactic newborn actions? (Select all that apply.)',
    cues: 'TORCH & Perinatal Infection Rules | <mark>HSV Lesions • HIV ART • Syphilis Penicillin • GBS</mark>',
    options: [
      { key: 'A', text: '<mark>Active visible genital Herpes Simplex (HSV) lesions/prodrome tingling at labor onset</mark> → schedule <mark>Cesarean delivery</mark> immediately before vaginal exposure causes lethal neonatal encephalitis!' },
      { key: 'B', text: '<mark>HIV-positive pregnancy</mark> → maintain continuous ART prenatal + intrapartum <mark>IV Zidovudine (ZDV)</mark> if viral load high + scheduled C-section at 38 wks if VL > 1,000 + <mark>avoid breastfeeding cleanly</mark> in U.S. resource-rich settings + infant oral ZDV prophylaxis.' },
      { key: 'C', text: '<mark>Syphilis positive RPR/FTA-ABS</mark> → treat aggressively with <mark>IM Benzathine Penicillin G</mark> (even if penicillin-allergic, desensitize & give Penicillin! Only cure crossing placenta to save fetus!).' },
      { key: 'D', text: 'Avoid routine internal fetal scalp electrodes or fetal scalp pH sampling in HIV or active Hepatitis/HSV.' },
      { key: 'E', text: 'Instruct HIV-positive mothers in the U.S. strictly to breastfeed exclusively alongside maternal triple ART.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Active genital HSV ulcers at labor mandate C-section; HIV uses maternal ART + ZDV + avoiding scalp electrodes/breastfeeding (in U.S. safe-formula countries per classic board testing!); Syphilis requires Penicillin G desensitization even in penicillin allergy so congenital syphilis doesn’t kill/deform fetus!',
    distractorAudit: {
      A: 'Correct HSV Law: Visible lesions/prodrome at delivery = Cesarean.',
      B: 'Correct HIV Protocol: Cuts vertical mother-to-child transmission < 1%.',
      C: 'Correct Syphilis Mandate: Penicillin G is the ONLY fetal curative regimen.',
      D: 'Correct Invasive Avoidance: Scalp pokes break infant skin barriers inviting blood viral entry.',
      E: 'Transmission Hazard: In standard U.S. NCLEX/ATI/HESI criteria where formula is safe, breastfeeding stays contraindicated for HIV+ mothers.'
    },
    masteryRule: 'Perinatal Infections: Active Genital HSV Lesions at Labor = C-Section; Syphilis = Desensitize & Give Penicillin G; HIV = ART + No Scalp Electrode + Formula Feeding (U.S.)!'
  },
  {
    id: 'ob-ap-24',
    domains: ['ob-antepartum'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>maternal-fetal clinical findings</mark> confirm effective stabilization of a prenatal client hospitalized for <mark>severe pregestational/gestational diabetes (GDM)</mark>? (Select all that apply.)',
    cues: 'Pregnant Glycemic Targets | <mark>Tighter Fetal-Safe Glucose Thresholds</mark>',
    options: [
      { key: 'A', text: 'Fasting morning blood glucose consistently <mark>< 95 mg/dL</mark>.' },
      { key: 'B', text: '1-hour postprandial glucose <mark>< 140 mg/dL</mark> (or 2-hour postprandial <mark>< 120 mg/dL</mark>).' },
      { key: 'C', text: 'Reactive non-stress tests, normal fetal growth without severe polyhydramnios, and zero maternal hypoglycemia/ketonuria.' },
      { key: 'D', text: 'Sustained fasting blood sugars averaging 190 mg/dL safely without adjustment.' },
      { key: 'E', text: 'Client plans postpartum 4–12 week 75-g 2-hr OGTT follow-up screen (GDM raises lifetime Type 2 diabetes risk dramatically!).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Pregnancy demands much tighter glycemic control (<mark>Fasting < 95, 1h < 140, 2h < 120</mark>) to prevent fetal macrosomia (shoulder dystocia!), polyhydramnios, stillbirth, and newborn hyperinsulinemic hypoglycemia—and ~50% of GDM mothers later develop Type 2 DM!',
    distractorAudit: {
      A: 'Correct Pregnancy Fasting Goal: < 95 mg/dL.',
      B: 'Correct Post-Meal Goals: 1h < 140 / 2h < 120 mg/dL.',
      C: 'Correct Fetal Wellness Indicators.',
      D: 'Macrosomia & Stillbirth Failure: Fasting 190 destroys fetal oxygenation and spikes birth injury.',
      E: 'Correct Postpartum Screening: Re-screen 4–12 weeks postpartum (insulin requirement drops abruptly immediately after placenta delivers!).'
    },
    masteryRule: 'Pregnancy Sugar Targets = Fasting < 95, 1h < 140, 2h < 120 mg/dL (Tighter Than Non-Pregnant!); Immediately Post-Placenta Birth Maternal Insulin Need Plummets!'
  },

  // ==================== DOMAIN 29: ob-bleeding-pih (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'ob-bp-01',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A pregnant client at <mark>33 weeks gestation</mark> arrives on L&D triage soaking a pad with <mark>painless, bright red vaginal bleeding</mark>. The abdomen feels completely soft and non-tender, with FHR 146 bpm. Which procedure is <mark>STRICTLY FORBIDDEN (CONTRAINDICATED)</mark> until ultrasound clarifies placental position?',
    cues: 'Placenta Previa Mandate | <mark>Painless Bright Red Bleeding at 33 Wks</mark>',
    options: [
      { key: 'A', text: 'External continuous fetal heart rate telemetry monitoring.' },
      { key: 'B', text: '<mark>Digital sterile vaginal cervical examination (SVE) or pelvic speculum probing</mark> — could tear directly across low-lying vascular placenta causing catastrophic exsanguination!' },
      { key: 'C', text: 'Starting large-bore IV access and typing/crossmatching blood.' },
      { key: 'D', text: 'Transabdominal bedside ultrasound scan.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Painless bright red bleeding in the 2nd/3rd trimester with a soft uterus defines suspected <mark>Placenta Previa</mark> until transabdominal ultrasound rules it out; <mark>ZERO fingers, speculums, tampons, or enemas enter the vagina</mark> (placental tearing triggers lethal hemorrhage within seconds!).',
    distractorAudit: {
      A: 'Safe Non-Invasive Priority: External monitor tracks fetal oxygenation cleanly.',
      B: 'Correct Absolute Ban: "NO Vaginal Exam!" on bleeding late-pregnancy clients until ultrasound clears previa!',
      C: 'Essential Readiness: Preps Type/Screen and large-bore IV safely.',
      D: 'Diagnostic Gold Standard: Transabdominal scan locates placental edge non-invasively.'
    },
    masteryRule: 'Painless Bright Red 3rd-Tri Bleed + Soft Uterus = Placenta Previa → ABSOLUTELY NO VAGINAL EXAM! ("Pelvic Rest, Put Sign Over Bed!")'
  },
  {
    id: 'ob-bp-02',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing <mark>Placenta Previa</mark> vs. <mark>Abruptio Placentae (Placental Abruption)</mark>: a cocaine-using client with chronic hypertension at 36 weeks arrives clutching her belly in <mark>excruciating constant stabbing abdominal pain</mark>. On exam, the uterus feels <mark>board-like, rigid, and tender</mark> with minimal dark red vaginal ooze, dropping FHR (<mark>bradycardia 85 bpm</mark>), and falling fibrinogen. What emergency occurred?',
    cues: 'Placental Abruption Triad | <mark>Painful Rigid Board Uterus + Cocaine/HTN + Fetal Distress/DIC</mark>',
    options: [
      { key: 'A', text: 'Complete placenta previa.' },
      { key: 'B', text: '<mark>Abruptio Placentae (premature placental detachment)</mark> trapping retroplacental clot hemorrhage → expect emergency Cesarean delivery, massive blood/clotting factor (FFP/cryoprecipitate) prep for <mark>DIC</mark>, and oxygenation.' },
      { key: 'C', text: 'Normal uncomplicated Braxton Hicks contractions.' },
      { key: 'D', text: 'Early benign bloody show of labor.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the clean contrast: <mark>Previa = Painless, Bright red, Soft uterus</mark>; <mark>Abruption = Painful stabbing tearing, Board-like RIGID tender uterus, Dark/concealed bleed (even zero visible bleeding if concealed behind placenta!), fetal distress, and high risk of DIC shock</mark> (top causes = HTN, cocaine, blunt MVC trauma, smoking!).',
    distractorAudit: {
      A: 'Opposite Features: Previa is painless with a soft relaxed uterus.',
      B: 'Correct Emergency: Severe abruption + concealed shock + DIC requires immediate delivery.',
      C: 'Fatal Miss: Painful board rigidity + fetal bradycardia is never Braxton Hicks.',
      D: 'Bloody Show Trap: Scanty mucus-blood show lacks rigid tetanic pain and shock.'
    },
    masteryRule: 'Previa = Painless + Bright Red + Soft Uterus (No SVE!); Abruption = PAINFUL + Board-Like RIGID Uterus + Dark/Concealed Bleed + Cocaine/HTN/Trauma + Watch DIC!'
  },
  {
    id: 'ob-bp-03',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While monitoring a client at 35 weeks receiving <mark>continuous IV Magnesium Sulfate (2 g/hr)</mark> for severe preeclampsia (<mark>BP 166/104, 3+ proteinuria, headache</mark>), the bedside nurse finds <mark>patellar deep tendon reflexes completely absent (0+), respiratory rate 10/min, and Foley output 18 mL over the past hour</mark>. What MUST the nurse do FIRST?',
    cues: 'Magnesium Toxicity Rescue | <mark>Absent DTRs (0+) + RR 10 + UOP 18 mL/hr</mark>',
    options: [
      { key: 'A', text: 'Increase magnesium infusion up to 3 g/hr to prevent seizures.' },
      { key: 'B', text: '<mark>STOP the IV Magnesium Sulfate infusion IMMEDIATELY, assess oxygenation/airway, draw STAT Mg level, notify provider STAT, and administer IV Calcium Gluconate 10% (1 g over 3 min)</mark>.' },
      { key: 'C', text: 'Give oral furosemide 40 mg and observe for 2 more hours.' },
      { key: 'D', text: 'Check fetal scalp electrode immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Because magnesium clears ONLY via kidneys, <mark>oliguria (< 30 mL/hr)</mark> causes rapid Mg accumulation: <mark>DTRs vanish FIRST (0+)</mark>, followed quickly by <mark>respiratory paralysis (< 12/min)</mark> and <mark>cardiac arrest</mark>. Immediately <mark>STOP MgSO4</mark> and push antidote <mark>IV Calcium Gluconate 1 g</mark>!',
    distractorAudit: {
      A: 'Lethal Overdose: Adding magnesium stops breathing within minutes.',
      B: 'Correct Sequence: Halt source + protect airway + IV Calcium Gluconate antidote.',
      C: 'Delayed Toxicity: Fails to stop continuous Mg overload or antagonize neuromuscular block.',
      D: 'Wrong Priority: Maternal breathing rescue saves both mother and baby immediately.'
    },
    masteryRule: 'Magnesium Toxicity Sequence = Low Urine (<30) → DTRs Disappear First (0+) → RR < 12 → Cardiac Arrest → STOP Infusion + Push IV Calcium Gluconate!'
  },
  {
    id: 'ob-bp-04',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client at 34 weeks with mild gestational hypertension reports <mark>sudden severe continuous burning upper right abdominal / epigastric pain ("worst heartburn/stomach ache"), blurred double vision, and flashing spots</mark>. Labs return: <mark>Platelets 64,000/mm³, AST 240 U/L, ALT 210 U/L, LDH elevated</mark>. What lethal variant occurred?',
    cues: 'Severe Preeclampsia Variant | <mark>RUQ Pain + Platelets 64k + Liver AST/ALT ↑ + Hemolysis</mark>',
    options: [
      { key: 'A', text: 'Benign simple spicy-food indigestion needing oral ranitidine alone.' },
      { key: 'B', text: '<mark>HELLP Syndrome (Hemolysis, Elevated Liver enzymes, Low Platelets)</mark> — prepare immediate MgSO4 seizure shield, careful BP control, gentle liver handling (prevent hepatic capsule rupture!), and urgent delivery.' },
      { key: 'C', text: 'Normal physiologic pregnancy anemia.' },
      { key: 'D', text: 'Early benign Braxton Hicks labor.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'RUQ/epigastric pain in preeclampsia means dangerous <mark>liver capsule swelling/subcapsular hematoma</mark> on the verge of rupture alongside <mark>HELLP</mark> microvascular RBC destruction and platelet plunge (<mark>NEVER perform abdominal massage/trauma and avoid epidural if platelets < 70–80k!</mark>); definitive cure for Preeclampsia/HELLP = <mark>delivery of the baby and placenta</mark>!',
    distractorAudit: {
      A: 'Deadly Dismissal: Treating HELLP epigastric pain as mild GERD kills mother and fetus from liver rupture/stroke!',
      B: 'Correct Diagnosis & Care: HELLP emergency → stabilize BP/MgSO4 + avoid liver palpation + deliver.',
      C: 'Severe Lab Misread: Platelets 64k and AST 240 are critical crises.',
      D: 'Irrelevant Mismatch.'
    },
    masteryRule: 'Preeclampsia Epigastric/RUQ Pain + High AST/ALT + Low Platelets (<100k) = HELLP Syndrome Emergency! (Cure = Delivery; Protect Liver From Trauma; Hold Epidural if Platelets Low!).'
  },
  {
    id: 'ob-bp-05',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'At <mark>36 weeks gestation</mark>, a hospitalized preeclamptic client suddenly enters an <mark>active Eclamptic tonic-clonic seizure</mark> in bed. What is the bedside nurse’s IMMEDIATE sequence?',
    cues: 'Active Eclampsia Seizure | <mark>Side-Lying + Airway + MgSO4</mark>',
    options: [
      { key: 'A', text: 'Insert an emergency hard plastic oral airway between clenched teeth.' },
      { key: 'B', text: '<mark>Turn client onto LEFT side (lateral recovery), pad rails/protect head, apply high-flow O2 mask, suction post-ictal secretions, call for STAT help/Magnesium Sulfate loading bolus, and assess FHR after maternal airway stabilizes</mark>.' },
      { key: 'C', text: 'Rush client immediately out the hallway door into OR supine before airway/seizure stabilizes.' },
      { key: 'D', text: 'Give oral labetalol water immediately during convulsions.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'During active eclamptic seizure, protect maternal brain/airway FIRST (<mark>left side-lying + padded rails + O2 + MgSO4 bolus</mark>—NEVER force oral items or hold limbs!); fetal decelerations normally rebound quickly once mother breathes and perfuses placenta again—wait till mother stabilizes before rushing C-section!',
    distractorAudit: {
      A: 'Oral/Airway Trauma: Never wedge hard devices into seizing jaws.',
      B: 'Correct Rescue: Stabilizes mother first (protects baby best!) + MgSO4 bolus stops repeat seizures.',
      C: 'Surgical Hazard: Operating during active maternal hypoxia/seizure raises fatality—stabilize mother first, deliver once post-ictal stable.',
      D: 'Aspiration Error: Zero oral intake during convulsions.'
    },
    masteryRule: 'Active Eclampsia Seizure = Left Lateral + Pad Rails + High-Flow O2 + IV MgSO4 Bolus (4–6 g) + Stabilize Mother BEFORE Delivery Prep!'
  },
  {
    id: 'ob-bp-06',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Reviewing the <mark>hypertensive emergency drugs safe during severe Preeclampsia (SBP ≥ 160 or DBP ≥ 110 persisting ≥ 15 min)</mark>, which oral/IV agents drop stroke-risk blood pressure safely without harming placental flow or baby?',
    cues: 'Preeclampsia Acute BP Lowering | <mark>Labetalol IV • Hydralazine IV • Nifedipine PO (NEVER ACEi!)</mark>',
    options: [
      { key: 'A', text: 'IV Enalaprilat (ACE inhibitor) or Oral Losartan.' },
      { key: 'B', text: '<mark>IV Labetalol, IV Hydralazine, or Oral Immediate-Release Nifedipine</mark> (plus maintenance Methyldopa) lowering BP cautiously to ~140–150/90–100 (NOT dropping below placental threshold!).' },
      { key: 'C', text: 'IV Sodium Nitroprusside continuously for 5 days.' },
      { key: 'D', text: 'Subcutaneous Furosemide 80 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember classic OB BP drugs <mark>"Good Momma: Labetalol, Hydralazine, Nifedipine, Methyldopa"</mark>! Avoid ACEi/ARBs (fetal renal death), loop diuretics (worsen maternal hemoconcentration/placental hypoperfusion!), and nitroprusside (fetal cyanide poisoning!).',
    distractorAudit: {
      A: 'Fetal Teratogen: ACEi/ARB destroy fetal kidneys.',
      B: 'Correct Safe Regimen: ACOG/hospital standard severe hypertension rescues.',
      C: 'Fetal Cyanide Risk: Avoid prolonged nitroprusside in pregnancy.',
      D: 'Worsens Hypoperfusion: Preeclampsia already suffers constricted leaky intravascular dehydration—diuretics starve the placenta!'
    },
    masteryRule: 'Pregnancy Safe Antihypertensives = Labetalol IV/PO, Hydralazine IV, Nifedipine PO, Methyldopa (BAN ACEi/ARB, Diuretics, Nitroprusside!).'
  },
  {
    id: 'ob-bp-07',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Why does a mother with <mark>severe preeclampsia</mark> show <mark>generalized pitting facial/hand edema AND sudden oliguria (< 30 mL/hr) paired with elevated hematocrit (Hct 43%)</mark> at the exact same time?',
    cues: 'Preeclampsia Pathophysiology | <mark>Vasospasm + Leaky Endothelium = Third-Spacing Hemoconcentration</mark>',
    options: [
      { key: 'A', text: 'She actually has massive excess circulating arterial blood volume requiring aggressive diuretics.' },
      { key: 'B', text: '<mark>Severe systemic arterial vasospasm damages endothelial capillary junctions, leaking fluid/albumin OUT of bloodstream into face/hands/lungs</mark>, leaving the intravascular space <mark>hemoconcentrated and dehydrated</mark> while starving kidney & placenta perfusion!' },
      { key: 'C', text: 'Excess dietary oral protein directly caused hypervolemia.' },
      { key: 'D', text: 'Kidneys are over-producing dilute urine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This core concept explains preeclampsia care: although mom looks swollen/puffy externally, fluid leaked out of her blood vessels (<mark>intravascularly dry & hemoconcentrated Hct ↑</mark>), so we NEVER restrict sodium sharply or give diuretics—instead guard carefully against pulmonary crackles from excess IVF + MgSO4!',
    distractorAudit: {
      A: 'Fatal Patho Mistake: Diuretics further contract depleted intravascular plasma killing placenta!',
      B: 'Correct Pathophysiology: Endothelial vasospasm leaks fluid outward, raising Hct and starving kidneys/placenta.',
      C: 'Opposite Factor: Protein loss via urine drops oncotic pressure.',
      D: 'Opposite Volume: Vasospasm shrinks GFR into oliguria.'
    },
    masteryRule: 'Preeclampsia Patho = Intense Arterial Vasospasm → Face/Hand Puffy Edema + Oliguria + High Hct (Dry Inside!) → Watch Crackles (Pulm Edema), Never Diurese Routinely!'
  },
  {
    id: 'ob-bp-08',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'At <mark>29 weeks gestation</mark>, a client hospitalized for stable painless marginal placenta previa / preterm contractions receives two IM doses of <mark>Betamethasone 12 mg 24 hours apart</mark>. What is the exact clinical purpose of this corticosteroid?',
    cues: 'Antenatal Corticosteroid Timing | <mark>24–34 Weeks Preterm Delivery Threat</mark>',
    options: [
      { key: 'A', text: 'To halt acute uterine contractions immediately like terbutaline.' },
      { key: 'B', text: '<mark>Accelerate fetal lung surfactant production (reducing neonatal Respiratory Distress Syndrome, intraventricular hemorrhage, and NEC)</mark> cleanly over 24–48 hours while monitoring maternal <mark>blood glucose spikes</mark>!' },
      { key: 'C', text: 'To lower maternal severe preeclampsia hypertension rapidly.' },
      { key: 'D', text: 'To dissolve vaginal placenta previa tissue.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Betamethasone / Dexamethasone (24–34+6 wks)</mark> stimulates fetal alveolar Type II surfactant maturity before preterm delivery; warn diabetic moms that transient hyperglycemia strikes for 48–72 hours requiring closer insulin coverage!',
    distractorAudit: {
      A: 'Tocolytic Confusion: Tocolytics (Nifedipine/Terbutaline/MgSO4/Indomethacin) relax uterus 48h to give Betamethasone time to work!',
      B: 'Correct Mechanism & Side Effect: Accelerates fetal surfactant; monitor maternal hyperglycemia.',
      C: 'Opposite BP Effect: Steroids mildly retain fluid/glucose rather than curing HTN.',
      D: 'Impossible Anatomy.'
    },
    masteryRule: 'Preterm Birth (24–34 Wks) = Give Mom Betamethasone IM (2 Doses 24h Apart) for Fetal Lung Surfactant (+ Monitor Maternal BG ↑)!'
  },
  {
    id: 'ob-bp-09',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Comparing <mark>Preterm Labor Tocolytic Medications</mark> used temporarily for 48 hours to allow Betamethasone maturation, which maternal vital sign or clinical cue <mark>FORBIDS giving Terbutaline (beta-2 agonist)</mark> or <mark>Indomethacin (> 32 wks)</mark>?',
    cues: 'Preterm Tocolytic Safety Traps | <mark>Terbutaline Maternal HR > 120 • Indomethacin Ductus Closure</mark>',
    options: [
      { key: 'A', text: 'Giving Terbutaline safely when resting maternal HR already exceeds <mark>120 bpm (or diabetic DKA / chest pain / cardiac disease)</mark>.' },
      { key: 'B', text: '<mark>HOLD Terbutaline if maternal HR > 120 bpm, chest pain, pulmonary edema, or uncontrolled hyperthyroid/DM</mark>; use <mark>Indomethacin (< 32 weeks ONLY — risks premature fetal ductus arteriosus closure & oligohydramnios after 32 wks!)</mark>; watch <mark>Nifedipine hypotension (never stack w/ MgSO4 neuromuscular synergy without strict caution!)</mark>.' },
      { key: 'C', text: 'Infuse MgSO4 for 6 continuous weeks straight for fetal lung growth.' },
      { key: 'D', text: 'Administer tocolytics actively during chorioamnionitis fever 39°C or severe abruption.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Tocolytics buy 48 hours ONLY for healthy preterm fetuses (< 34–36 wks): NEVER stop labor if mom/baby face <mark>chorioamnionitis, severe preeclampsia/abruption, lethal fetal anomaly, or fetal distress</mark>! Hold Terbutaline at maternal <mark>HR > 120</mark>, keep Indomethacin strictly <mark>< 32 weeks</mark>, and cap MgSO4 neuroprotection/tocolysis < 48h (neonatal bone/hypocalcemia risk > 5 days!).',
    distractorAudit: {
      A: 'Fatal Maternal Pulmonary Edema/Arrhythmia: Beta-agonist tachycardia crashes cardiac overload.',
      B: 'Correct Comprehensive Tocolytic Rules.',
      C: 'FDA Fetal Bone Warning: Long MgSO4 > 5–7 days depletes fetal bone calcium.',
      D: 'Fatal Sepsis/Abruption Trap: Infection/abruption require immediate DELIVERY, never stopping contractions!'
    },
    masteryRule: 'Tocolytics (Buy 48h for Betamethasone): Terbutaline (Hold Maternal HR > 120); Indomethacin (< 32 Wks Only); BAN Tocolytics If Abruption, Severe Preeclampsia, or Infection (Chorio)!'
  },
  {
    id: 'ob-bp-10',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>environmental & room safety measures</mark> are mandatory when admitting a client with <mark>severe preeclampsia (hyperreflexia +4, ankle clonus, BP 168/106)</mark> onto the antepartum unit?',
    cues: 'Severe Preeclampsia Milieu | <mark>Low-Stimulation Seizure Prevention Setup</mark>',
    options: [
      { key: 'A', text: 'Place near bright loud nurses’ station entrance with harsh ceiling fluorescent glare and continuous visitors.' },
      { key: 'B', text: '<mark>Assign quiet private darkened low-stimulation room far from elevator noise, pad side rails, keep bed lowest locked, station suction + O2 + IV Calcium Gluconate at bedside, cluster nursing care gently, and assess DTRs/clonus/lung crackles hourly</mark>.' },
      { key: 'C', text: 'Encourage vigorous hallway ambulation every hour.' },
      { key: 'D', text: 'Serve high-caffeine coffee to curb MgSO4 sleepiness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'CNS cortical hyperirritability triggers eclamptic seizures easily from loud noises, jarring bed bumps, bright flashing lights, and stress; a <mark>dark quiet low-stim room + seizure/Calcium Gluconate readiness + strict bedrest left-lateral positioning</mark> keeps mom/fetus safe.',
    distractorAudit: {
      A: 'Seizure Trigger: Bright lights and commotion detonate eclampsia.',
      B: 'Correct Seizure-Preventive Milieu.',
      C: 'Fall/Placental Hazard: Severe preeclampsia with BP 168 + MgSO4 + clonus needs calming bedrest.',
      D: 'Vasospasm/CNS Irritant: Caffeine raises BP and neuro excitability.'
    },
    masteryRule: 'Severe Preeclampsia Room = Quiet, Dark, Low-Stimulation, Left-Lateral Bedrest, Padded Rails + Suction + O2 + IV Calcium Gluconate Ready!'
  },
  {
    id: 'ob-bp-11',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Assessing patellar deep tendon reflexes (<mark>DTRs</mark>) and <mark>ankle clonus</mark> in a preeclamptic client prior to magnesium titration, the nurse briskly dorsiflexes the foot upward and observes <mark>4 rapid sustained rhythmic beat oscillations ("beats")</mark> of the foot against her palm. How is this documented and interpreted?',
    cues: 'Preeclampsia Neuro Exam | <mark>4+ Hyperreflexia With Positive Ankle Clonus</mark>',
    options: [
      { key: 'A', text: '0+ absent reflex indicating excessive magnesium toxicity.' },
      { key: 'B', text: '<mark>+4 hyperreflexia with sustained positive ankle clonus</mark> indicating severe CNS irritability and <mark>imminent eclamptic seizure risk</mark>.' },
      { key: 'C', text: 'Normal healthy 2+ maternal reflex.' },
      { key: 'D', text: 'Expected improvement showing safe outpatient discharge readiness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal DTR = <mark>2+</mark>. <mark>3+–4+ brisk reflexes paired with oscillatory ankle clonus beats</mark> confirm worsening cortical excitability heralding eclampsia seizure; conversely, <mark>0–1+ sluggish/absent reflexes</mark> on MgSO4 confirm rising magnesium overdose!',
    distractorAudit: {
      A: 'Opposite Extreme: 0+ is floppy magnesium suppression; rhythmic oscillating foot jerks = hyperactive 4+ clonus!',
      B: 'Correct Interpretation: Immediate seizure alert / check MgSO4 therapeutic flow.',
      C: 'False Normal: Normal 2+ kicks once smoothly without rhythmic beating.',
      D: 'Unstable Danger: Positive clonus demands intensive inpatient monitoring.'
    },
    masteryRule: 'DTR Scale in Preeclampsia: 0 (None) = MgSO4 Toxicity (STOP!); 2+ = Safe Goal; 3+–4+ w/ Clonus Beats = Imminent Eclampsia Seizure Alert!'
  },
  {
    id: 'ob-bp-12',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client at 31 weeks gestation with known <mark>complete placenta previa</mark> stabilized safely overnight without fresh bleeding asks whether she can walk around the mall after discharge today. What strict home/inpatient activity precaution governs placenta previa?',
    cues: 'Conservative Previa Guardrails | <mark>Pelvic Rest • Bedrest • Immediate Return Rules</mark>',
    options: [
      { key: 'A', text: '"Moderate sexual intercourse and jogging help soften cervical tissue safely."' },
      { key: 'B', text: '<mark>"Observe strict PELVIC REST (NOTHING enters vagina — zero sex/tampons/douching), modified bedrest/no heavy lifting, maintain ready transport/bleed readiness (< 20 min to hospital if home), and prep planned scheduled Cesarean at 36–37 wks."</mark>' },
      { key: 'C', text: '"Vaginal delivery using aggressive oxytocin Pitocin is completely safe for complete previa."' },
      { key: 'D', text: '"Use mild weekly cleansing vaginal douches."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>complete placenta previa covers the cervical internal os</mark>; labor contractions or vaginal insertion rip open maternal sinuses fatally (<mark>Cesarean birth mandatory</mark>!). Enforce strict <mark>pelvic rest</mark> ("nothing in vagina") and immediate ER readiness for any recurring red bleed.',
    distractorAudit: {
      A: 'Hemorrhage Trigger: Intercourse triggers sudden life-threatening placental bleeding.',
      B: 'Correct Teaching: Strict pelvic rest + C-section delivery planning + bleeding red flags.',
      C: 'Fatal Mistake: Vaginal birth through a complete previa shears the placenta off completely, killing baby and mom!',
      D: 'Infection & Bleed Hazard: Never douche in pregnancy.'
    },
    masteryRule: 'Complete Placenta Previa = Strict Pelvic Rest (Nothing in Vagina!) + Zero Vaginal Exams + Mandatory Cesarean Delivery!'
  },
  {
    id: 'ob-bp-13',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguishing <mark>Chronic Hypertension</mark> vs. <mark>Gestational Hypertension</mark> vs. <mark>Preeclampsia</mark> in prenatal triage: a first-time mother at <mark>28 weeks gestation</mark> with normal baseline BP 106/68 pre-pregnancy now presents with <mark>BP 148/94 mmHg (repeated twice 4h apart) and urine protein/creatinine ratio 0.45 (or 2+ dipstick)</mark>. What is her exact diagnosis?',
    cues: 'Hypertensive Disorders of Pregnancy | <mark>≥ 20 Wks + BP ≥ 140/90 + Proteinuria/Organ Injury</mark>',
    options: [
      { key: 'A', text: 'Chronic Hypertension (< 20 weeks onset).' },
      { key: 'B', text: '<mark>Preeclampsia</mark> (new-onset BP ≥ 140/90 AFTER 20 weeks gestation accompanied by proteinuria or target-organ dysfunction).' },
      { key: 'C', text: 'Gestational Hypertension (zero proteinuria or organ cues).' },
      { key: 'D', text: 'Eclampsia (requires active tonic-clonic seizures).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Onset < 20 weeks = <mark>Chronic HTN</mark>; Onset ≥ 20 weeks BP ≥ 140/90 WITHOUT proteinuria/organ signs = <mark>Gestational HTN</mark>; ≥ 20 weeks BP ≥ 140/90 WITH proteinuria (≥ 300 mg/24h / 0.3 P/C ratio) OR thrombocytopenia/high Cr/liver/pulmonary edema/headache = <mark>Preeclampsia</mark>; adding seizures = <mark>Eclampsia</mark>!',
    distractorAudit: {
      A: 'Timeline Error: Prior baseline was normal 106/68 pre-20 wks.',
      B: 'Correct Match: ≥ 20 wks + HTN + proteinuria = Preeclampsia.',
      C: 'Missing Protein Rule: Presence of proteinuria upgrades Gestational HTN to Preeclampsia.',
      D: 'No Seizure Yet: Seizures define Eclampsia.'
    },
    masteryRule: '< 20 Wks HTN = Chronic; ≥ 20 Wks HTN Only = Gestational HTN; ≥ 20 Wks HTN + Proteinuria/Organ Damage = Preeclampsia; + Seizures = Eclampsia!'
  },
  {
    id: 'ob-bp-14',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-risk prenatal history factor</mark> prompts providers to prescribe daily <mark>low-dose Aspirin 81 mg PO starting at 12–16 weeks gestation</mark> to lower preeclampsia incidence dramatically?',
    cues: 'Preeclampsia Prevention | <mark>Low-Dose Aspirin 81 mg Prophylaxis</mark>',
    options: [
      { key: 'A', text: 'History of severe early preeclampsia in a prior pregnancy, chronic hypertension, diabetes, renal/lupus autoimmune disease, or multifetal twins.' },
      { key: 'B', text: 'Starting high-dose 1,000 mg aspirin solely at 39 weeks during active labor.' },
      { key: 'C', text: 'Replacing magnesium sulfate intrapartum completely with baby aspirin.' },
      { key: 'D', text: 'Avoiding all preventive prenatal screening visits.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'ACOG strongly recommends daily <mark>low-dose aspirin (81 mg)</mark> initiated around <mark>12–16 weeks</mark> in high-risk preeclampsia candidates (prior preeclampsia, chronic HTN, T1/T2DM, twins, lupus/CKD) to improve early spiral artery remodeling safely.',
    distractorAudit: {
      A: 'Correct Indication: Evidence-based prophylaxis cuts preterm preeclampsia significantly.',
      B: 'Wrong Dose & Too Late: 81 mg works strictly early during placental vascular remodeling.',
      C: 'Acute Seizure Trap: Baby aspirin never replaces IV MgSO4 in acute severe preeclampsia.',
      D: 'Unsafe Care.'
    },
    masteryRule: 'High-Risk Preeclampsia Prophylaxis = Low-Dose Aspirin 81 mg Daily Started at 12–16 Wks (Prior Preeclampsia, Chronic HTN, DM, Twins, SLE/CKD)!'
  },
  {
    id: 'ob-bp-15',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A postpartum mother 6 hours after severe abruption delivery begins <mark>bleeding briskly around every peripheral IV catheter, soaking four pads, with oozing gums, BP 82/46, Platelets 38,000, and Fibrinogen 90 mg/dL</mark>. What emergency fluid/blood preparation takes priority?',
    cues: 'Post-Abruption DIC Crisis | <mark>IV Oozing + Platelets 38k + Low Fibrinogen</mark>',
    options: [
      { key: 'A', text: 'Infuse rapid 3 L plain D5W without blood products.' },
      { key: 'B', text: '<mark>Activate massive transfusion / DIC resuscitation protocol: transfuse PRBCs + Fresh Frozen Plasma (FFP) + Cryoprecipitate (restores Fibrinogen!) + Platelets</mark>, treat uterine tone/cause, and insert/track strict Foley UOP.' },
      { key: 'C', text: 'Give subcutaneous Enoxaparin monotherapy only while hypotensive.' },
      { key: 'D', text: 'Remove all IV lines so puncture oozing stops.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Abruption/amniotic embolism/dead-fetus syndrome consume clotting proteins catastrophically (<mark>DIC</mark>); <mark>Cryoprecipitate</mark> specifically replaces depleted <mark>fibrinogen</mark>, alongside FFP clotting factors, platelets, and PRBCs!',
    distractorAudit: {
      A: 'Dilutional Coagulopathy: Plain fluids worsen clotting dilution fatally.',
      B: 'Correct DIC Bundle: Cryoprecipitate/FFP/Platelets/PRBCs + reverse shock.',
      C: 'Controversial/Unsafe Alone: Active hypotensive postpartum bleed needs immediate factor replacement first.',
      D: 'Fatal Access Loss: Pulling IVs abandons shock resuscitation.'
    },
    masteryRule: 'OB DIC (Post-Abruption / AFE / Sepsis) = Cryoprecipitate (Fibrinogen!) + FFP + Platelets + PRBCs + Eliminate Source!'
  },
  {
    id: 'ob-bp-16',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'In a triage evaluation of late-pregnancy vaginal bleeding, a client passes a <mark>small pink mucus plug streak ("bloody show") accompanied by mild irregular lower cramps after a routine cervical check</mark>, with stable vitals and reassuring Category I fetal heart strip. How does this differ from placenta previa or abruption?',
    cues: 'Benign Labor Cervical Show vs OB Hemorrhage | <mark>Thick Pink Mucoid Streak</mark>',
    options: [
      { key: 'A', text: 'Requires instant crash Cesarean within 5 minutes.' },
      { key: 'B', text: '<mark>Scanty thick pink/brownish mucus-mixed show indicates normal early cervical effacement/ripening</mark> rather than active frank thin red blood hemorrhage—monitor reassuringly while teaching true red bleeding thresholds (>1 soaked pad).' },
      { key: 'C', text: 'Proves complete ruptured uterus.' },
      { key: 'D', text: 'Confirms severe HELLP thrombocytopenia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal cervical thinning releases thick mucoid <mark>bloody show</mark> (or minor post-exam spotting), whereas true <mark>frank thin bright/dark pouring blood soaking pads</mark> signals previa/abruption emergencies!',
    distractorAudit: {
      A: 'Unneeded Surgery: Reassuring strip + mucoid show = normal ripening.',
      B: 'Correct Differentiation: Clear mucus mixture vs pouring hemorrhage.',
      C: 'Clinical Mismatch: Rupture causes excruciating ripping pain, lost fetal station, and profound bradycardia.',
      D: 'No HELLP Labs/Cues.'
    },
    masteryRule: 'Thick Pink Mucus = Normal Bloody Show; Painless Bright Pouring Blood = Previa (No SVE!); Painful Rigid Uterus + Dark/Concealed Bleed = Abruption!'
  },
  {
    id: 'ob-bp-17',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Twenty-four hours <mark>POSTPARTUM</mark>, a preeclamptic mother whose baby delivered smoothly develops <mark>worsening severe frontal headache, scotomata flashing eye spots, BP 172/106, and 4+ ankle clonus</mark>. Why MUST magnesium sulfate continue post-birth?',
    cues: 'Postpartum Eclampsia Trap | <mark>Risk Persists 24–48+ Hours After Delivery!</mark>',
    options: [
      { key: 'A', text: 'Delivering the placenta cures preeclampsia instantaneously within 30 minutes 100% of the time.' },
      { key: 'B', text: '<mark>High risk for POSTPARTUM Eclampsia seizures persists strongly for the first 24–48 hours (up to 4–6 weeks!) post-birth — continue IV MgSO4 for at least 24 hours postpartum</mark>, control severe BP, and monitor DTRs/UOP!' },
      { key: 'C', text: 'Stop magnesium sulfate in delivery room before closing surgical drape.' },
      { key: 'D', text: 'Give oral Methylergonovine (Methergine) immediately to tighten fundus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Roughly 25–30% of eclamptic seizures occur <mark>AFTER birth</mark> (mostly first 48h, rarely up to 6 wks postpartum!); maintain <mark>IV MgSO4 for ≥ 24 hours postpartum</mark> while awaiting diuresis shift—and NEVER give <mark>Methylergonovine (Methergine)</mark> to hypertensive/preeclamptic mothers!',
    distractorAudit: {
      A: 'Deadly Postpartum Myth: Postpartum eclampsia kills unmonitored discharges!',
      B: 'Correct Standard: Maintain IV MgSO4 ≥ 24h post-delivery + watch sudden headache/vision post-discharge.',
      C: 'Premature Stop: High seizure danger peaks right in the first 24h post-delivery.',
      D: 'Fatal Hypertensive Stroke: Methylergonovine triggers severe vasoconstriction crisis—strictly contraindicated in hypertension/preeclampsia!'
    },
    masteryRule: 'Preeclampsia Recovery = Continue IV MgSO4 ≥ 24 Hr POSTPARTUM (Postpartum Diuresis Signals Recovery!) + NEVER Give Methylergonovine in HTN/Preeclampsia!'
  },
  {
    id: 'ob-bp-18',
    domains: ['ob-bleeding-pih'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which postpartum bedside physiological sign reliably heralds that a preeclamptic client’s systemic endothelial vasospasm is <mark>finally resolving 24–48 hours after birth</mark>?',
    cues: 'Preeclampsia Recovery Milestone | <mark>Mobilization of Third-Space Edema</mark>',
    options: [
      { key: 'A', text: 'Oliguria dropping steadily below 15 mL/hr.' },
      { key: 'B', text: '<mark>Profuse brisk spontaneous DIURESIS (urine output jumping markedly > 100–200 mL/hr) accompanied by clearing edema, normalizing BP, and vanishing clonus</mark>.' },
      { key: 'C', text: 'Rising liver AST up to 600 U/L.' },
      { key: 'D', text: 'New onset 4+ visual halos.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'As placental vasoactive toxins wash out 24–48h post-birth, vessels relax and draw massive interstitial edema fluid back into the bloodstream—triggering profound <mark>recovery diuresis</mark> (monitor closely for transient pulmonary crackles during fluid shift!).',
    distractorAudit: {
      A: 'Worsening AKI: Oliguria means deteriorating kidney perfusion.',
      B: 'Correct Sign of Resolution: Massive diuresis confirms mobilized edema.',
      C: 'Worsening HELLP: Spiking LFTs demand escalation.',
      D: 'Imminent Eclampsia: Visual scotomata signal seizure warning.'
    },
    masteryRule: 'Preeclampsia Recovery Proof = Brisk Spontaneous Postpartum Diuresis + Falling BP + Clearing Clonus + Recovering Platelets!'
  },
  {
    id: 'ob-bp-19',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical findings</mark> differentiate <mark>Severe Preeclampsia (with Severe Features)</mark> from mild gestational hypertension? (Select all that apply.)',
    cues: 'Severe Preeclampsia Diagnostic Criteria | <mark>Organ Dysfunction + BP ≥ 160/110</mark>',
    options: [
      { key: 'A', text: 'Sustained <mark>BP ≥ 160 mmHg systolic or ≥ 110 mmHg diastolic</mark> taken ≥ 4h apart (or immediately requiring antihypertensive rescue).' },
      { key: 'B', text: '<mark>Thrombocytopenia (Platelets < 100,000/mm³)</mark> or <mark>doubled liver transaminases (AST/ALT) with severe RUQ/epigastric pain</mark>.' },
      { key: 'C', text: '<mark>Progressive renal insufficiency (Serum Creatinine > 1.1 mg/dL)</mark> or <mark>pulmonary edema crackles</mark>.' },
      { key: 'D', text: '<mark>New-onset cerebral/visual disturbances</mark> (unrelieved headache, blurred vision, photophobia, hyperreflexia/clonus).' },
      { key: 'E', text: 'Mild transient evening dependent pedal swelling relieved after resting supine.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'ACOG Severe Features require ONLY ONE severe end-organ abnormality alongside HTN: BP ≥ 160/110, Platelets < 100k, AST/ALT 2× + RUQ pain, Cr > 1.1, pulmonary edema, or cerebral/visual symptoms (even mild dependent edema isn’t diagnostic!).',
    distractorAudit: {
      A: 'Correct Severe Feature.',
      B: 'Correct Severe Feature (HELLP track).',
      C: 'Correct Severe Feature (Renal/Pulmonary).',
      D: 'Correct Severe Feature (CNS).',
      E: 'Normal Dependent Change: Mild lower ankle swelling doesn’t define severity.'
    },
    masteryRule: 'Severe Preeclampsia Cues = BP ≥ 160/110, Platelets < 100k, AST/ALT 2× + RUQ Pain, Cr > 1.1, Lung Crackles, Unrelieved Headache/Vision Changes!'
  },
  {
    id: 'ob-bp-20',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which immediate nursing assessments and safety protocols are mandatory throughout <mark>continuous IV Magnesium Sulfate administration</mark>? (Select all that apply.)',
    cues: 'MgSO4 Hourly Safety Audit | <mark>Pump • UOP • RR • DTRs • Antidote • FHR</mark>',
    options: [
      { key: 'A', text: 'Administer strictly as a <mark>piggyback infusion on an electronic smart infusion pump</mark> (NEVER main maintenance line bolus!) with continuous FHR monitoring.' },
      { key: 'B', text: 'Monitor <mark>hourly Foley urine output (must stay ≥ 30 mL/hr)</mark>, <mark>respiratory rate (≥ 12/min)</mark>, level of consciousness, and deep tendon reflexes (DTRs).' },
      { key: 'C', text: 'Keep an ampule/vial of <mark>10% IV Calcium Gluconate (1 g) + syringe</mark> clearly labeled and ready right at bedside.' },
      { key: 'D', text: 'Expect gentle warm facial flushing and lethargy during initial 4–6 g loading bolus (warn mom beforehand!).' },
      { key: 'E', text: 'Allow magnesium sulfate infusion safely as primary antihypertensive substitute without Labetalol/Hydralazine when BP hits 182/114.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'KEY EXAM PEARL: <mark>Magnesium Sulfate prevents ECLAMPTIC SEIZURES ONLY (mild brief vasodilator drop during bolus)—it is NOT a primary blood-pressure drug!</mark> You STILL must administer Labetalol/Hydralazine/Nifedipine when BP reaches ≥ 160/110 while watching MgSO4 hourly UOP/RR/DTRs + keeping Calcium Gluconate at bedside!',
    distractorAudit: {
      A: 'Correct Safety: Piggyback pump prevents runaway bolus during fluid boluses.',
      B: 'Correct Hourly Trio: UOP ≥ 30, RR ≥ 12, DTRs ≥ 1+.',
      C: 'Correct Antidote Readiness.',
      D: 'Correct Counseling: Warm flushing/sweating during load bolus scares moms unless forewarned.',
      E: 'Common Misconception Trap: MgSO4 stops SEIZURES; Labetalol/Hydralazine/Nifedipine stop hypertensive STROKE!'
    },
    masteryRule: 'MgSO4 Does NOT Cure High BP (Prevents Seizures Only → Give Labetalol/Hydralazine for BP ≥ 160/110!); Always Smart-Pump Piggyback + UOP/RR/DTRs + Calcium Gluconate at Bedside!'
  },
  {
    id: 'ob-bp-21',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting an inpatient admitted with <mark>threatened first-trimester abortion (miscarriage)</mark> or <mark>postpartum bleeding</mark>, which accurate pad-quantification and client teaching practices prevent concealed shock? (Select all that apply.)',
    cues: 'Obstetric Blood Loss Quantification | <mark>Weigh Pads (1 g = 1 mL) • Save Tissue • Shock Cues</mark>',
    options: [
      { key: 'A', text: '<mark>Weigh saturated peri-pads cleanly on a gram scale</mark> (subtracting dry pad weight: <mark>1 gram weight increase = 1 mL blood</mark>) rather than eyeballing!' },
      { key: 'B', text: 'Report <mark>saturating ≥ 1 full peripad within 1 hour (or 15 min urgent postpartum!)</mark>, passage of golf-ball clots, dizziness, or rising tachycardia immediately.' },
      { key: 'C', text: 'Teach spontaneous miscarriage clients to save any passed tissue/clots cleanly for pathology inspection, rest, and expect RhoGAM if Rh-negative.' },
      { key: 'D', text: 'Tell a client with inevitable miscarriage bleeding to use heavy vaginal tampons for comfort cleanly.' },
      { key: 'E', text: 'Remember young healthy pregnant mothers mask up to <mark>1,500 mL blood loss BEFORE systolic BP drops</mark> due to expanded blood volume—watch rising HR and pallor FIRST!' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Visual blood estimates under-guess hemorrhage by 50%! Weighing pads (<mark>1 g = 1 mL</mark>), avoiding vaginal tampons (infection + hidden hemorrhage!), giving RhoGAM if Rh-neg, and spotting compensatory <mark>tachycardia BEFORE hypotension</mark> save maternal lives!',
    distractorAudit: {
      A: 'Correct QBL Standard: Objective gram-to-mL measurement.',
      B: 'Correct Bleed Alert.',
      C: 'Correct Miscarriage Care: Confirm complete vs incomplete products + emotional grief support + RhoGAM.',
      D: 'Sepsis/Retained Bleed Ban: Nothing goes inside vagina during miscarriage bleeding.',
      E: 'Correct Pregnancy Physiology: Hypervolemia hides BP drops until severe hemorrhage—watch HR!'
    },
    masteryRule: 'OB QBL Rule: 1 Gram Saturated Pad Weight = 1 mL Blood; Young Moms Mask Blood Loss Until Late (Watch Tachycardia First!); Nothing in Vagina!'
  },
  {
    id: 'ob-bp-22',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which risk factors strongly predispose a pregnant client to <mark>Abruptio Placentae</mark> vs. <mark>Placenta Previa</mark>? (Select all accurate risk associations.)',
    cues: '3rd-Trimester Hemorrhage Risk Profiles | <mark>Abruption vs Previa</mark>',
    options: [
      { key: 'A', text: '<mark>Abruptio Placentae risks</mark>: chronic/gestational hypertension, cocaine/methamphetamine vasoconstriction, abdominal motor-vehicle trauma, cigarette smoking, and sudden uterine decompression.' },
      { key: 'B', text: '<mark>Placenta Previa risks</mark>: prior Cesarean scar(s), prior D&C uterine curettage, multiparity, twins (large placenta), advanced maternal age, and smoking.' },
      { key: 'C', text: 'Previa clients face elevated risk for <mark>Placenta Accreta Spectrum</mark> (placenta growing abnormally deeply into prior C-section scar!).' },
      { key: 'D', text: 'Abruption routinely causes completely painless soft belly without uterine tenderness.' },
      { key: 'E', text: 'Every woman wearing a tight seatbelt improperly high across upper uterus during an MVC requires post-crash fetal monitoring even without initial cramps (<mark>abruption watches ≥ 4h!</mark>).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Know both risk patterns: Vasospasm/trauma (<mark>HTN, Cocaine, Crash Trauma → Abruption</mark>); Endometrial scarring (<mark>Prior C-sections/D&C/Multiparity → Previa & Accreta</mark>); post-MVC crash monitoring runs ≥ 4 hours cleanly!',
    distractorAudit: {
      A: 'Correct Abruption Risks.',
      B: 'Correct Previa Risks.',
      C: 'Correct Accreta Alert: Prior C-section + anterior previa = extreme surgical hemorrhage preparation.',
      D: 'Opposite Abruption Presentation: Abruption causes painful rigid board-like uterus.',
      E: 'Correct Trauma Rule: Wear seatbelt low under belly across hip bones; monitor post-MVC abruption ≥ 4–24h.'
    },
    masteryRule: 'Abruption Risks = HTN + Cocaine + Trauma; Previa Risks = Prior C-Section/D&C/Twins (+ Watch Accreta Invasion!)!'
  },
  {
    id: 'ob-bp-23',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications are CONTRAINDICATED in pregnant clients with active severe preeclampsia / chronic hypertension</mark>? (Select all that apply.)',
    cues: 'Obstetric Hypertension Medication Bans | <mark>Protect Fetal Kidneys & Maternal Flow</mark>',
    options: [
      { key: 'A', text: '<mark>ACE Inhibitors (Lisinopril, Enalapril)</mark> and <mark>ARBs (Losartan)</mark> — cause fatal fetal renal failure, oligohydramnios, and skull malformation.' },
      { key: 'B', text: '<mark>Methylergonovine (Methergine)</mark> — severe ergot arterial spasm triggers stroke in preeclamptic postpartum hemorrhage!' },
      { key: 'C', text: '<mark>Routine Loop/Thiazide Diuretics (Furosemide/HCTZ)</mark> — deplete already low preeclamptic intravascular volume further harming placenta (use cautiously ONLY for acute pulmonary edema crackles!).' },
      { key: 'D', text: 'IV Labetalol and Oral Nifedipine.' },
      { key: 'E', text: 'Chronic <mark>Sodium Nitroprusside</mark> (fetal thiocyanate/cyanide toxicity risk).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'ACEi/ARBs injure fetal kidneys; Methergine blasts maternal HTN strokes; diuretics dry up placental volume (reserve only for acute lung crackles); nitroprusside poisons fetal hemoglobin—leaving <mark>Labetalol, Hydralazine, Nifedipine, Methyldopa</mark> as clean winners!',
    distractorAudit: {
      A: 'Correct Absolute Ban.',
      B: 'Correct Severe Ban.',
      C: 'Correct Routine Ban (Pulmonary edema exception only).',
      D: 'Safe First-Line Rescues: Labetalol and Nifedipine treat preeclampsia HTN safely.',
      E: 'Correct Toxic Ban.'
    },
    masteryRule: 'OB HTN Med Bans = ACEi/ARB, Methergine (in PPH!), Routine Diuretics, Nitroprusside; Use Labetalol, Hydralazine, Nifedipine!'
  },
  {
    id: 'ob-bp-24',
    domains: ['ob-bleeding-pih'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which maternal and fetal responses confirm safe effective emergency intervention following acute <mark>third-trimester bleeding or severe preeclampsia treatment</mark>? (Select all that apply.)',
    cues: 'OB High-Risk Stabilization Evaluation | <mark>Target End-Points</mark>',
    options: [
      { key: 'A', text: 'Severe BP <mark>178/112 lowers smoothly down into safer 142–150 / 90–98 mmHg range</mark> post-IV Labetalol (maintaining placental perfusion without sudden crash to 80/40!).' },
      { key: 'B', text: 'Client on MgSO4 stays awake/orientable with <mark>DTRs 1–2+, RR 16/min, UOP 45 mL/hr, serum Mg 5.4 mEq/L, and zero seizures</mark>.' },
      { key: 'C', text: 'Category I fetal heart tracing maintains baseline 135 bpm with <mark>moderate variability (6–25 bpm)</mark> and accelerations.' },
      { key: 'D', text: 'Vaginal bleeding pad weight stabilizes smoothly with warm skin and stable HR 84 bpm.' },
      { key: 'E', text: 'Serum Magnesium rises abruptly to 9.8 mEq/L with RR 8/min.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Safe BP drop without hypotension shock, therapeutic MgSO4 4–7 mEq/L with intact reflexes/RR/UOP, reassuring Category I EFM strip, and stable QBL verify maternal-fetal stability.',
    distractorAudit: {
      A: 'Correct Evaluation: Safe controlled BP reduction protecting placenta.',
      B: 'Correct Evaluation: Therapeutic MgSO4 window cleanly maintained.',
      C: 'Correct Evaluation: Optimal fetal acid-base oxygenation.',
      D: 'Correct Evaluation: Hemostasis/stabilization achieved.',
      E: 'Toxic Overdose Failure: RR 8 + Mg 9.8 requires immediate stop + IV Calcium Gluconate.'
    },
    masteryRule: 'Severe Preeclampsia Safe Target BP = ~140–150 / 90–100 (NEVER Crash < 110/60 → Starves Placenta!) + Mg 4–7 mEq/L w/ Intact DTRs/UOP ≥ 30/RR ≥ 12!'
  },

  // ==================== DOMAIN 30: ob-intrapartum (18 Single + 5 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'ob-in-01',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Reviewing a laboring client’s electronic fetal monitor (<mark>EFM</mark>) strip on continuous <mark>Oxytocin (Pitocin)</mark>, the nurse sees repetitive V/W-shaped <mark>Variable Decelerations</mark> dropping abruptly to 85 bpm returning briskly with contractions. Applying <mark>VEAL CHOP</mark>, what is the VERY FIRST bedside intervention?',
    cues: 'EFM Interpretation (VEAL CHOP) | <mark>Variable Decels → Cord Compression</mark>',
    options: [
      { key: 'A', text: 'Administer immediate terbutaline subcutaneously before moving patient.' },
      { key: 'B', text: '<mark>Reposition the mother IMMEDIATELY (left-to-right lateral or knee-chest position) to relieve umbilical cord compression</mark>, check for prolapsed cord if severe/prolonged, and hydrate/apply O2 as needed.' },
      { key: 'C', text: 'Increase oxytocin dose immediately to speed Stage 2 delivery.' },
      { key: 'D', text: 'Document normal head compression requiring zero positional adjustment.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>VEAL CHOP MINE</mark>: <strong>V</strong>ariable → <strong>C</strong>ord Compression → <strong>M</strong>ove Mother (Reposition side-to-side/knee-chest, stop Pitocin if recurrent/severe, perform SVE ONLY to rule out occult/prolapsed cord, prep amnioinfusion if oligohydramnios!).',
    distractorAudit: {
      A: 'Slower Systemic Step: Changing maternal posture frees mechanical cord pinching immediately without waiting.',
      B: 'Correct First Action: Repositioning immediately shifts fetal presenting part off the compressed cord.',
      C: 'Fatal Compromise: Increasing contractions crushes cord tighter.',
      D: 'Early Decel Trap: Head compression causes benign EARLY mirror-image decels, NOT abrupt V/W variable drops!'
    },
    masteryRule: 'VEAL CHOP: Variable = Cord Compression → Reposition Mother (Move!); Early = Head Compression (Normal!); Accel = Okay!; Late = Placental Insufficiency → STOP Pitocin + Left Side + Bolus + O2!'
  },
  {
    id: 'ob-in-02',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which fetal heart rate tracing finding represents <mark>benign normal Head Compression (Early Decelerations)</mark> requiring ONLY continued routine support rather than emergency rescue?',
    cues: 'Early vs Late Decel Geometry | <mark>Symmetrical Mirror Alignment With Contraction Peak</mark>',
    options: [
      { key: 'A', text: 'Gradual drop starting AFTER contraction peak with nadir returning well AFTER contraction ends.' },
      { key: 'B', text: '<mark>Gradual smooth symmetrical U-shaped dip mirroring the uterine contraction directly—onset at start of contraction, lowest point right AT contraction peak, returning cleanly to baseline before contraction ends</mark> (with moderate variability).' },
      { key: 'C', text: 'Absent variability (flat straight baseline line) paired with drops down to 70 bpm for 4 minutes.' },
      { key: 'D', text: 'Sharp jagged V-shaped plunges unrelated to contraction rhythm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal <mark>Early Decelerations</mark> occur commonly in active transition/pushing (4–10 cm) when pelvic pressure squeezes fetal head transiently stimulating vagus nerve cleanly in exact mirror alignment—Category I normal, ZERO rescue intervention needed!',
    distractorAudit: {
      A: 'Late Deceleration Emergency: Delayed onset/recovery after contraction peak = uteroplacental hypoxia!',
      B: 'Correct Match: Smooth mirror overlap = Early head compression (benign!).',
      C: 'Category III Crisis: Absent variability + prolonged/late decel = fetal acidemia emergency!',
      D: 'Variable Decelerations: Abrupt jagged drops = cord compression.'
    },
    masteryRule: 'Early Decels = Mirror Contraction Peak (Head Compression = Benign, Do Nothing!); Late Decels = Lag Behind Contraction Peak (Placental Hypoxia = STOP Pitocin + LION!)'
  },
  {
    id: 'ob-in-03',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>Active Stage 1 Phase (7 cm dilated, moderate contractions q3m)</mark>, a laboring mother’s amniotic membranes <mark>spontaneously rupture (AROM/SROM)</mark> soaking the bed with greenish-brown fluid. What are the nurse’s TWO immediate priorities?',
    cues: 'Rupture of Membranes (ROM) | <mark>Check FHR First + Assess Fluid Color/Odor/Temp</mark>',
    options: [
      { key: 'A', text: 'Help client walk calmly down corridor for 20 minutes first before touching Doppler.' },
      { key: 'B', text: '<mark>Assess Fetal Heart Rate IMMEDIATELY for 1 full minute (rules out occult cord prolapse swept down with gush!) AND note TACO fluid traits</mark> (Time, Amount, Color [<mark>green meconium aspiration alert!</mark>], Odor [foul = infection!]).' },
      { key: 'C', text: 'Take blood pressure next hour and discharge client quietly.' },
      { key: 'D', text: 'Start immediate vaginal douche to rinse green fluid.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Water breaking creates immediate danger of <mark>umbilical cord prolapse</mark> AND exposes baby to infectious ascending bacteria; check <mark>FHR immediately first</mark> + document <mark>TACO (green = meconium distress/post-dates; foul/cloudy = chorioamnionitis)</mark> + check maternal temp q2h!',
    distractorAudit: {
      A: 'Cord Prolapse Fatality: Never ambulate before confirming reassuring FHR & engaged fetal head post-ROM!',
      B: 'Correct Priority #1: Immediate FHR check + TACO assessment.',
      C: 'Omission Trap: Post-ROM requires immediate FHR + q2h temperature check.',
      D: 'Infection Hazard: Never douche after membrane rupture.'
    },
    masteryRule: 'Immediate Action Upon Water Breaking (ROM) = Assess FHR IMMEDIATELY (Cord Prolapse Check!) + Document TACO (Green = Meconium; Foul = Infection → Check Temp q2h!).'
  },
  {
    id: 'ob-in-04',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Ten minutes after receiving an <mark>intrapartum lumbar Epidural regional nerve block</mark>, the laboring mother voices sudden dizziness and nausea, and BP plunges from <mark>122/74 down to 82/46 mmHg</mark> with FHR slowing down toward 100 bpm. What is the FIRST bedside nursing intervention?',
    cues: 'Epidural Sympathetic Hypotension | <mark>BP 82/46 + Nausea 10m Post-Epidural</mark>',
    options: [
      { key: 'A', text: 'Sit patient straight up 90° and restrict IV fluids.' },
      { key: 'B', text: '<mark>Turn onto LEFT lateral position immediately, open rapid non-medicated isotonic LR/NS IV fluid bolus, apply O2 10 L non-rebreather, elevate legs, and prepare IV Ephedrine/Phenylephrine vasopressor if persistent</mark>.' },
      { key: 'C', text: 'Speed up IV Oxytocin drip immediately.' },
      { key: 'D', text: 'Administer IV furosemide.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Epidural blockade shuts down sympathetic vascular tone below T10, pooling blood rapidly into legs (<mark>maternal hypotension → placental starvation!</mark>). Prevent via <mark>500–1,000 mL pre-load IV bolus before insertion</mark>; treat via <mark>Left Lateral + rapid IV bolus + O2 + IV Ephedrine/Phenylephrine</mark> (and check bladder catheter since epidural masks urinary urgency!).',
    distractorAudit: {
      A: 'Shock Syncope: Sitting upright worsens venous pooling fatally.',
      B: 'Correct Priority Rescue: Restores preload & placental perfusion swiftly.',
      C: 'Fetal Hypoxia: Contractions during maternal hypotension crush FHR worse.',
      D: 'Shock Escalation: Diuretics cut blood volume further.'
    },
    masteryRule: 'Epidural Hypotension = Preload w/ 500–1,000 mL IV LR/NS Before Insertion! If BP Drops Post-Block → Left Lateral + Rapid IV Bolus + O2 + IV Ephedrine/Phenylephrine + Foley Bladder Check!'
  },
  {
    id: 'ob-in-05',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>EFM Baseline Variability</mark> status serves as the single most reliable real-time proof of a <mark>well-oxygenated non-acidotic fetal central nervous system</mark>?',
    cues: 'EFM Gold-Standard Reassurance | <mark>Moderate Variability (6–25 bpm)</mark>',
    options: [
      { key: 'A', text: 'Absent variability (flat smooth ruler line 0 bpm amplitude) for 90 minutes.' },
      { key: 'B', text: '<mark>Moderate baseline variability (fluctuations 6 to 25 bpm amplitude)</mark> around a normal baseline of 110–160 bpm.' },
      { key: 'C', text: 'Sinusoidal smooth undulating wave pattern (sine wave).' },
      { key: 'D', text: 'Marked prolonged fetal tachycardia HR 195 bpm.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'NICHD Category I reassurance anchors on <mark>Moderate Variability (6–25 bpm)</mark>, reflecting smooth fetal autonomic parasympathetic/sympathetic interplay with zero metabolic acidemia; <mark>Absent variability + late/variable decels or Sinusoidal wave (severe fetal anemia/hypoxia!) = Category III emergency requiring STAT delivery</mark>!',
    distractorAudit: {
      A: 'Ominous Category II/III Alert: Absent variability signals potential fetal acidemia (rule out brief narcotic/sleep drug window carefully).',
      B: 'Correct Gold Standard: Moderate variability (6–25 bpm) proves healthy fetal oxygenation.',
      C: 'Fatal Emergency Wave: Smooth sine-wave sinusoidal tracing = extreme fetal Rh anemia / feto-maternal hemorrhage!',
      D: 'Infection/Hypoxia Alert: Maternal fever (chorio), hypoxia, or drugs cause fetal tachycardia > 160.'
    },
    masteryRule: 'Best Predictor of Non-Acidotic Healthy Fetus = MODERATE Variability (6–25 bpm)! Category III Emergency (Deliver STAT!) = Absent Variability + Late/Variable/Bradycardia OR Sinusoidal Wave!'
  },
  {
    id: 'ob-in-06',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During first-stage labor cervical checks, a mother becomes flushed, intensely irritable ("Don’t touch me! I’m hot, nauseated, and shaking! I want to go home right now!"), and cervical exam shows <mark>8–10 cm dilated with contractions every 1.5–2 minutes lasting 80 seconds</mark>. Which labor phase has she entered and how does the nurse coach?',
    cues: 'Stage 1 Transition Phase (8–10 cm) | <mark>Irritability • Vomiting • Trembling • Urge to Push</mark>',
    options: [
      { key: 'A', text: 'Early Latent Phase (0–3 cm); send client out shopping casually.' },
      { key: 'B', text: '<mark>Transition Phase (Stage 1: 8–10 cm)</mark> — coach firm <mark>pant-blow breathing</mark> to stop premature pushing until <mark>full 10 cm dilation</mark> confirms (prevents cervical edema/tearing!).' },
      { key: 'C', text: 'Stage 3 Placental expulsion.' },
      { key: 'D', text: 'False Braxton Hicks labor.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Stage 1 phases cleanly: <mark>Latent (0–3/5 cm: talkative, calm)</mark> → <mark>Active (4/6–7 cm: focused, 39–60s)</mark> → <mark>Transition (8–10 cm: shortest & most intense! Nausea, tremors, chills/sweats, intense irritability, urge to push)</mark>. Always verify <mark>10 cm complete dilation BEFORE pushing</mark>!',
    distractorAudit: {
      A: 'Wrong Phase: Talkative calm describes Latent 0–3 cm.',
      B: 'Correct Recognition & Care: 8–10 cm Transition behaviors + pant-blow until 10 cm complete.',
      C: 'Stage 3 Trap: Starts AFTER baby delivers until placenta delivers (5–30m).',
      D: 'True Labor: Progressive dilation to 8–10 cm is active true labor.'
    },
    masteryRule: 'Stage 1 Phases: Latent (0–5 cm Happy), Active (6–7 cm Serious), Transition (8–10 cm Angry/Hot/Shaking/Rectal Pressure → Pant-Blow Until 10 cm Complete!).'
  },
  {
    id: 'ob-in-07',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Immediately following smooth birth of the newborn infant, the nurse initiates <mark>Stage 3 (placental delivery)</mark> while watching the mother closely. Which classic bedside signs confirm that the <mark>placenta has detached cleanly from the uterine wall</mark> and is ready for gentle delivery?',
    cues: 'Stage 3 Placental Separation Signs | <mark>Lengthening Cord • Sudden Blood Gush • Globular Firm Fundus</mark>',
    options: [
      { key: 'A', text: 'Boggy flat soft uterus sinking below pubis.' },
      { key: 'B', text: '<mark>Sudden gush of dark blood, umbilical cord visibly lengthening out of vagina, and uterus rising upward turning round/globular and firm</mark> (DO NOT pull forcefully on cord before separation—risks fatal <mark>uterine inversion</mark>!).' },
      { key: 'C', text: 'Abrupt cessation of maternal shivering.' },
      { key: 'D', text: 'Sharp drop in maternal blood pressure down to 70/40.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Detachment pulls placenta down into lower segment, rising uterus upward into a firm <mark>globular ball</mark>, lengthening the cord clamp outward, and releasing a brief gush of retroplacental blood. Pulling hard on an attached cord turns the uterus inside-out (<mark>uterine inversion shock</mark>!).',
    distractorAudit: {
      A: 'Atony Risk: Boggy flaccid uterus post-delivery causes hemorrhage.',
      B: 'Correct Separation Cues: Rising globular firm uterus + cord lengthening + blood gush → inspect intact cotyledons (ensure zero retained lobes!).',
      C: 'Expected Postpartum Shaking: Harmless maternal post-birth shivering occurs normally.',
      D: 'Hemorrhage Alert: BP 70/40 signals severe blood loss.'
    },
    masteryRule: 'Stage 3 Placental Separation Cues = Uterus Rises Globular & Firm + Cord Lengthens + Sudden Gush Blood (NEVER Tug Unseparated Cord → Uterine Inversion; Inspect Placenta Intact!).'
  },
  {
    id: 'ob-in-08',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which objective exam pattern confirms <mark>True Labor</mark> rather than <mark>False (Braxton Hicks) Labor</mark> when triaging a 38-week mother calling from home?',
    cues: 'True vs False Labor Differential | <mark>Progressive Cervical Dilation/Effacement + Back-to-Front Regularity</mark>',
    options: [
      { key: 'A', text: 'Irregular cramping felt strictly in lower groin that disappears after drinking water and walking comfortably.' },
      { key: 'B', text: '<mark>Regular rhythmic contractions increasing progressively in intensity/frequency/duration radiating from lower back around to abdomen, NOT eased by walking/hydration, producing measurable cervical effacement and dilation</mark>.' },
      { key: 'C', text: 'Stable firm long posterior cervix completely closed at 0 cm after 6 hours.' },
      { key: 'D', text: 'Contractions slowing down calmly after a warm shower.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Cervical change (effacement + dilation)</mark> is the definitive hallmark separating True Labor from False Labor! True contractions start in the back radiating anteriorly, intensify with walking, and refuse to fade with hydration/rest.',
    distractorAudit: {
      A: 'False Labor (Braxton Hicks): Stops with walking, rest, and oral hydration.',
      B: 'Correct Match: Back-to-front progressive intensity + cervical change.',
      C: 'False Labor Proof: Zero cervical change over hours = false labor.',
      D: 'False Labor Cue: Comfort measures slow false cramps.'
    },
    masteryRule: 'True Labor = Regular Increasing Back-to-Front Contractions + Stronger When Walking + Progressive Cervical Dilation/Effacement; False = Irregular, Eased by Walking/Hydration, Zero Cervix Change!'
  },
  {
    id: 'ob-in-09',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which maternal <mark>Fetal Station</mark> measurement during a sterile vaginal exam confirms the fetal presenting vertex head has reached the <mark>maternal ischial spines ("engaged at zero station")</mark>?',
    cues: 'Leopold & Station Mechanics | <mark>Station -5 to +5 Landmark = Ischial Spines (0)</mark>',
    options: [
      { key: 'A', text: 'Station -3 cm (high floating above inlet — unsafe for AROM!).' },
      { key: 'B', text: '<mark>Station 0 cm</mark> (engaged directly at level of ischial spines; positive numbers +1 to +5 sit lower toward crowning birth!).' },
      { key: 'C', text: 'Station +4 cm (head crowning visibly on perineum).' },
      { key: 'D', text: 'Station -5 cm (high breech).' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Station 0</mark> = biparietal/presenting edge level with maternal <mark>ischial spines</mark> (engaged safely!). Negative stations (-5 to -1) mean high unengaged head (<mark>DO NOT rupture membranes AROM at -3 floating head → massive Cord Prolapse risk!</mark>); positive stations (+1 to +5) descend toward crowning.',
    distractorAudit: {
      A: 'Floating Danger: High negative station (-3) risks umbilical cord prolapse if membranes rupture prematurely.',
      B: 'Correct Landmark: Station 0 = Engaged at Ischial Spines.',
      C: 'Pushing Delivery Imminent: +4 is right at vaginal outlet.',
      D: 'Floating Head.'
    },
    masteryRule: 'Fetal Station 0 = Engaged at Ischial Spines (- = Above/Floating [Never AROM at High Negative!]; + = Below/Descending Toward Delivery!).'
  },
  {
    id: 'ob-in-10',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A laboring woman at 6 cm requests <mark>IV Butorphanol (Stadol) or Nalbuphine (Nubain)</mark> systemic opioid analgesia. What critical timing and maternal history rule MUST the nurse check first?',
    cues: 'Intrapartum Opioid Analgesia Safety | <mark>Delivery Imminent Neonatal Apnea • Opioid Dependence Precipitant</mark>',
    options: [
      { key: 'A', text: 'Give IV opioid pain medication cleanly at 9.5 cm right as the head begins crowning for immediate delivery.' },
      { key: 'B', text: '<mark>Confirm maternal history has ZERO chronic opioid dependence (mixed agonist-antagonists like Nubain/Stadol trigger violent maternal & fetal withdrawal!), administer ONLY during established active labor > 2–4 hours BEFORE anticipated birth</mark> (if delivered < 1–4h post-dose, ready <mark>Neonatal Naloxone</mark>!).' },
      { key: 'C', text: 'Expect zero temporary decrease in fetal EFM baseline variability after IV opioids.' },
      { key: 'D', text: 'Force walking immediately around hallway unattended right after IV push.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Systemic opioids cross the placenta fast, temporarily flattening fetal EFM variability benignly for ~30–60m and depressing newborn breathing if birth happens at peak drug (< 1–4 hours)! Also <mark>NEVER give Nubain/Stadol to a mom on chronic methadone/heroin</mark> (acute withdrawal harms fetus severely!).',
    distractorAudit: {
      A: 'Neonatal Apnea Hazard: Giving opioids right before birth delivers a deeply depressed apneic newborn needing resuscitation/Naloxone.',
      B: 'Correct Bundle: Rule out maternal opioid dependence + avoid right pre-delivery + fall safety.',
      C: 'EFM Confusion Trap: Opioids temporarily blunt FHR variability mimicking minimal variability calmly without hypoxia.',
      D: 'Fall Risk: Bedrest + raised rails after IV opioid sedation.'
    },
    masteryRule: 'Intrapartum IV Opioids = Active Labor NOT Near Imminent Delivery (< 1–4h Window Risk = Depressed Newborn!), Never Give Stadol/Nubain to Opioid-Dependent Mom (Withdrawal!), Temporary ↓EFM Variability!'
  },
  {
    id: 'ob-in-11',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before starting an <mark>Amnioinfusion</mark> (infusing warm sterile 0.9% NS or LR into the amniotic cavity via an <mark>intrauterine pressure catheter [IUPC]</mark>), which exact EFM scenario indicates it, and what danger sign requires halting infusion?',
    cues: 'Amnioinfusion Indications & Watch | <mark>Recurrent Severe Variable Decels / Oligohydramnios + Polyhydramnios Watch</mark>',
    options: [
      { key: 'A', text: 'Treat painless complete placenta previa bleeding calmly with amnioinfusion.' },
      { key: 'B', text: '<mark>Indicated strictly for persistent Variable Decelerations / Oligohydramnios / thick meconium dilution</mark> (membranes already ruptured!) — monitor closely that fluid drains freely out vaginally (<mark>never let uterine resting tone rise > 20–25 mmHg or uterine overdistention!</mark>).' },
      { key: 'C', text: 'Infuse cold refrigerated 4°C sterile water rapidly.' },
      { key: 'D', text: 'Keep cervix tightly sealed so zero fluid exits.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Amnioinfusion cushions a pinched umbilical cord when amniotic fluid drained low (<mark>recurrent variable decels</mark>). Warm fluid safely, confirm intact outflow onto chux pads (inflow ≥ outflow equilibrium prevents iatrogenic <mark>uterine overdistention/rupture</mark>!), and NEVER run in intact membranes, chorioamnionitis, previa, or fetal bradycardia needing immediate OR!',
    distractorAudit: {
      A: 'Fatal Rupture/Embolism: Previa/intact membranes strictly ban IUPC insertion.',
      B: 'Correct Standard: Cushions variable cord compression safely while watching I&O outflow parity.',
      C: 'Neonatal Hypothermia & Vasospasm: Always use body-warm/room-temp sterile isotonic saline/LR.',
      D: 'Uterine Rupture Hazard: Trapped inflow skyrockets resting intrauterine tone fatally.'
    },
    masteryRule: 'Amnioinfusion = For Recurrent Variable Decels / Oligohydramnios (Post-ROM Only!) → Watch Outflow Matches Inflow & Resting Tone Normal (<20–25 mmHg); BAN in Previa/Chorio/Late Decels!'
  },
  {
    id: 'ob-in-12',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before applying <mark>transabdominal Leopold Maneuvers</mark> on a term laboring patient to identify fetal lie, presentation, and where to place the <mark>fetal Doppler ultrasound</mark> for clearest <mark>Point of Maximal Impulse (PMI)</mark>, what simple step improves accuracy and comfort?',
    cues: 'Leopold Maneuvers Mechanics | <mark>Empty Bladder • Warm Hands • Fetal Back PMI</mark>',
    options: [
      { key: 'A', text: 'Keep client’s urinary bladder completely bursting full and press with icy gloved fingertips.' },
      { key: 'B', text: '<mark>Have mom empty bladder first, position supine slightly tilted left lateral (wedge under right hip), warm hands cleanly, and place FHR Doppler directly over the smooth curved FETAL BACK</mark> (below umbilicus if vertex/cephalic; above umbilicus if breech!).' },
      { key: 'C', text: 'Always place the Doppler high near the xiphoid sternum in normal head-down cephalic presentation.' },
      { key: 'D', text: 'Force flat un-tilted rigid legs straight.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'An empty bladder avoids tenderness and allows lower pelvic grip cleanly; knees slightly flexed relax abdominal wall; FHR transmits clearest straight through the <mark>fetal upper back shoulder</mark> (<mark>RUQ/LUQ above umbilicus = Breech; RLQ/LLQ below umbilicus = Cephalic Vertex</mark>!).',
    distractorAudit: {
      A: 'Discomfort & Inaccuracy: Cold hands tense abdominal rectus muscles; full bladder blocks lower pole.',
      B: 'Correct Technique: Empty bladder + warm hands + slight left tilt + Doppler on fetal back.',
      C: 'Presentation Clues: FHR loud above umbilicus flags possible BREECH presentation!',
      D: 'Muscle Tension: Slightly flexing knees relaxes rectus muscles cleanly.'
    },
    masteryRule: 'Leopold Maneuvers = Empty Bladder + Warm Hands + Slight Knee Flex/Tilt → Find Smooth Hard Fetal Back → Doppler Over Back (Below Umbilicus = Cephalic; Above = Breech!).'
  },
  {
    id: 'ob-in-13',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Interpreting an internal <mark>Bishop Score</mark> pre-induction assessment on a post-dates 41-week multigravida vs. primigravida (<mark>dilation, effacement, station, cervical consistency, position</mark>), when is the cervix favorable for starting <mark>IV Oxytocin directly</mark> without first needing prostaglandin cervical ripening (<mark>Misoprostol / Dinoprostone</mark>)?',
    cues: 'Induction Readiness (Bishop Score) | <mark>≥ 8 Ripened Ready vs < 6 Needs Prostaglandin First</mark>',
    options: [
      { key: 'A', text: 'Bishop Score 2 (closed, firm, posterior, 0% effaced).' },
      { key: 'B', text: '<mark>Bishop Score ≥ 8 (or ≥ 6 multigravida)</mark> indicating a soft, anterior, partially dilated/effaced ripe cervix ready for Oxytocin induction.' },
      { key: 'C', text: 'Complete placenta previa with Bishop Score 9.' },
      { key: 'D', text: 'Transverse shoulder fetal lie with Bishop Score 10.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Starting Pitocin against an unripe firm closed cervix (Bishop < 6) fails into painful exhaustion and C-section; ripen first with <mark>Dinoprostone / Misoprostol / Foley balloon</mark> (waiting ≥ 4–12h per prostaglandin before Pitocin!) until Bishop reaches ≥ 8.',
    distractorAudit: {
      A: 'Needs Ripening First: Closed firm posterior cervix needs prostaglandins before oxytocin.',
      B: 'Correct Threshold: Bishop ≥ 8 predicts high vaginal induction success.',
      C: 'Absolute Vaginal Contraindication: Complete previa strictly forbids induction!',
      D: 'Malpresentation Contraindication: Transverse lie strictly requires C-section.'
    },
    masteryRule: 'Bishop Score: ≥ 8 = Ripe/Favorable for Oxytocin Induction; ≤ 6 = Ripen First With Misoprostol/Dinoprostone/Foley (Monitor Tachysystole & Wait Washout Before Starting Pitocin!).'
  },
  {
    id: 'ob-in-14',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>Stage 2 active pushing</mark>, a nulliparous mother has been pushing vigorously using <mark>closed-glottis Valsalva breath-holding for 15 seconds straight every contraction</mark>, and FHR shows deepening variable/late dips. What coaching change restores placental oxygen cleanly?',
    cues: 'Stage 2 Pushing Coaching | <mark>Open-Glottis Exhale Pushing vs Prolonged Valsalva Hypoxia</mark>',
    options: [
      { key: 'A', text: 'Force mother to hold her breath maximally for 30 continuous seconds each push while holding ankles flat.' },
      { key: 'B', text: '<mark>Coach open-glottis spontaneous pushing in shorter 5–7 second grunts while gently exhaling ("pushing as if moving bowels smoothly"), resting completely and taking deep cleansing breaths between contractions</mark>.' },
      { key: 'C', text: 'Keep mother strictly supine without hip wedge.' },
      { key: 'D', text: 'Start IV magnesium sulfate to stop Stage 2 completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prolonged > 10-second purple-faced Valsalva breath-holding shuts off maternal venous return to the right heart, crashing maternal cardiac output and starving placental O2! Short <mark>open-glottis 5–7 sec pushes + full rest + upright/squatting/side-lying</mark> keep baby well oxygenated.',
    distractorAudit: {
      A: 'Fetal Acidosis Driver: >10–30s closed-glottis breath-holding plunges maternal cardiac output and perineal tearing.',
      B: 'Correct Coaching: Protects fetal perfusion and pelvic floor integrity.',
      C: 'Vena Cava Strain: Upright/squatting/side-lying widens pelvic outlet and relieves vena cava.',
      D: 'Wrong Phase Medication: MgSO4 suppresses necessary pushing contractions.'
    },
    masteryRule: 'Stage 2 Pushing = Open-Glottis Exhale Push (5–7 Sec Short Bursts, NO Long Breath-Holding!) + Deep Cleansing Breaths Between + Upright/Side Position!'
  },
  {
    id: 'ob-in-15',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following <mark>Vacuum-Assisted or Forceps-Assisted Vaginal Delivery</mark> due to maternal exhaustion in Stage 2, what focused newborn AND maternal checks take priority in the first hour?',
    cues: 'Operative Vaginal Birth Checks | <mark>Neonatal Cephalohematoma/CN VII vs Maternal 3rd/4th Tear</mark>',
    options: [
      { key: 'A', text: 'Assume zero skull swelling occurs cleanly under vacuum pressure.' },
      { key: 'B', text: '<mark>Inspect newborn scalp closely for <mark>caput succedaneum</mark> vs. <mark>cephalohematoma</mark> (crosses vs stops at suture line → jaundice watch!), brachial palsy/facial nerve symmetry, AND inspect mom closely for severe perineal 3rd/4th-degree lacerations + hematomas + urinary retention</mark>.' },
      { key: 'C', text: 'Give mother an immediate cleansing enema for rectal comfort after a 4th-degree tear.' },
      { key: 'D', text: 'Leave vacuum suction cup attached for 45 minutes continuously.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Operative deliveries stretch maternal pelvic sphincters (<mark>3rd/4th-degree lacerations → NEVER insert rectal suppositories/enemas/thermometers!</mark> Ice packs x 24h!) and traumatize neonatal scalp (<mark>subgaleal hemorrhage emergency / cephalohematoma hyperbilirubinemia / facial nerve palsy</mark>).',
    distractorAudit: {
      A: 'Trauma Blindspot: Always inspect skull/neuro symmetry carefully post-vacuum/forceps.',
      B: 'Correct Dual Assessment: Newborn skull/nerve/jaundice + Maternal sphincter/rectal bans.',
      C: 'Fatal Suture Tear: ZERO rectal suppositories, rectal temps, or enemas in 3rd/4th-degree perineal repairs (give oral stool softeners instead!).',
      D: 'Necrosis Trap: Limit vacuum pulls strictly per OB cap.'
    },
    masteryRule: 'Post-Vacuum/Forceps: Newborn = Watch Cephalohematoma (Doesn’t Cross Sutures → Jaundice!), Subgaleal Bleed, Facial Palsy; Mother w/ 3rd–4th Tear = NO Rectal Meds/Temps/Enemas!'
  },
  {
    id: 'ob-in-16',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which maternal temperature and fetal vital-sign trend during prolonged labor 18 hours post-rupture of membranes warns of ascending <mark>intra-amniotic infection (Chorioamnionitis)</mark>?',
    cues: 'Chorioamnionitis Diagnostic Cues | <mark>Fever ≥ 38.0°C + Maternal/Fetal Tachycardia + Foul Fluid</mark>',
    options: [
      { key: 'A', text: 'Temp 36.8°C, maternal HR 82, FHR 138, clear odorless fluid.' },
      { key: 'B', text: '<mark>Maternal fever ≥ 38.0°C (100.4°F), sustained fetal baseline tachycardia (> 160 bpm), maternal tachycardia (> 100 bpm), uterine fundal tenderness, and foul cloudy fluid</mark> → start broad-spectrum IV antibiotics (Ampicillin + Gentamicin) and expedite birth!' },
      { key: 'C', text: 'Isolated mild maternal shivering immediately after epidural placement with temp 36.9°C.' },
      { key: 'D', text: 'FHR 135 bpm with accelerations cleanly during contractions.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Fetal tachycardia (> 160 bpm)</mark> frequently appears as the <mark>EARLIEST warning clue</mark> of maternal chorioamnionitis fever/sepsis alongside foul amniotic fluid and uterine tenderness—start IV <mark>Ampicillin + Gentamicin</mark> promptly and continue labor toward birth (never give tocolytics to stop labor during infection!).',
    distractorAudit: {
      A: 'Normal Intrapartum: Afebrile reassuring baseline.',
      B: 'Correct Sepsis Cluster: Fever + Dual Tachycardia + Uterine Tenderness + Foul Fluid = Chorioamnionitis!',
      C: 'Benign Side Effect: Transient non-febrile shivering occurs harmlessly after anesthesia/birth.',
      D: 'Normal Reassuring Tracing.'
    },
    masteryRule: 'Chorioamnionitis (Prolonged ROM!) = Maternal Fever ≥ 38.0°C + FETAL TACHYCARDIA (>160 Earliest Clue!) + Foul Fluid + Tender Uterus → IV Abx STAT + Deliver (No Tocolytics!).'
  },
  {
    id: 'ob-in-17',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>EFM Tracing Classification (Category I vs II vs III)</mark> represents a critical <mark>Category III emergency</mark> demanding immediate intrauterine resuscitation AND urgent obstetric preparation for expedited/Cesarean birth?',
    cues: 'NICHD 3-Tier FHR Classification | <mark>Category III = Absent Variability + Recurrent Decels OR Sinusoidal</mark>',
    options: [
      { key: 'A', text: 'Baseline 135, moderate variability, early decelerations, zero late/variable.' },
      { key: 'B', text: '<mark>Absent baseline variability paired with recurrent Late Decelerations, recurrent Variable Decelerations, sustained fetal bradycardia (< 110 bpm), OR Sinusoidal pattern</mark>.' },
      { key: 'C', text: 'Baseline 145, moderate variability, three 15×15 accelerations.' },
      { key: 'D', text: 'Minimal variability cleanly resolving into moderate 30 minutes after Mom wakes from sleeping narcotic.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Category I = Normal reassuring (110–160 + Moderate variability + no late/variable); Category II = Indeterminate (e.g. minimal variability, sporadic variable/late with moderate variability → LION & watch closely!); <mark>Category III = Abnormal Acidemia Emergency</mark> (Absent variability + recurrent decels/bradycardia OR Sinusoidal)!',
    distractorAudit: {
      A: 'Category I Reassuring: Normal baseline + moderate variability + early benign decels.',
      B: 'Correct Category III Definition: Immediate hypoxia/acidemia rescue & delivery prep.',
      C: 'Category I Reassuring: Healthy accelerations.',
      D: 'Transient Drug/Sleep Shift: Moderate recovery reassuringly excludes Category III.'
    },
    masteryRule: 'Category I = Normal Routine Care; Category II = Watch & Resuscitate (LION); Category III (Absent Variability + Decels/Bradycardia OR Sinusoidal) = Emergency Delivery!'
  },
  {
    id: 'ob-in-18',
    domains: ['ob-intrapartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A laboring woman with continuous lumbar epidural anesthesia complains of <mark>sudden feeling of bladder fullness/pressure right above her pubic bone and slowing labor descent</mark> despite zero urge to pee. What immediate assessment and care prevents both <mark>bladder trauma and obstructed labor</mark>?',
    cues: 'Intrapartum Epidural Bladder Check | <mark>Distended Full Bladder Blocks Fetal Descent</mark>',
    options: [
      { key: 'A', text: 'Increase Pitocin rate aggressively directly into a tight full bladder.' },
      { key: 'B', text: '<mark>Palpate suprapubic bladder fullness every 2 hours and perform sterile intermittent straight catheterization (or Foley per policy)</mark> to empty bladder cleanly—a full bladder mechanically blocks fetal head descent and causes postpartum uterine atony!' },
      { key: 'C', text: 'Have client walk unassisted directly with numb epidural legs into bathroom.' },
      { key: 'D', text: 'Restrict all IV fluids to 10 mL/hr.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Epidural blocks erase sensation while heavy IV pre-loads fill the bladder fast; a distended bladder sits squarely in front of the cervix, blocking Stage 2 descent and pushing the postpartum uterus out of midline into hemorrhage!',
    distractorAudit: {
      A: 'Uterine Trauma Trap: Pushing Pitocin against an obstructing full bladder causes severe pain/tearing.',
      B: 'Correct Priority: Routine q2h suprapubic palpation + sterile straight catheterization protects labor mechanics and uterine tone.',
      C: 'Fall Collapse: Heavy leg motor block makes walking impossible safely.',
      D: 'Hypotension Hazard: Epidurals need reliable hydration.'
    },
    masteryRule: 'Epidural Numbness Hides Full Bladder → Palpate Suprapubically q2h + Straight Cath (Full Bladder Blocks Fetal Descent AND Causes Postpartum Boggy Atony!).'
  },
  {
    id: 'ob-in-19',
    domains: ['ob-intrapartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When persistent <mark>Late Decelerations (uteroplacental insufficiency)</mark> appear on the EFM monitor during Stage 1 labor, identify ALL components of the emergency <mark>Intrauterine Resuscitation ("LION / SPOIL")</mark> bundle! (Select all that apply.)',
    cues: 'Intrauterine Resuscitation Order | <mark>STOP Pitocin • Left Side • IV Bolus • O2</mark>',
    options: [
      { key: 'A', text: '<mark>STOP IV Oxytocin (Pitocin) infusion immediately</mark> to stop tetanic uterine squeezing.' },
      { key: 'B', text: '<mark>Turn mother onto LEFT lateral side</mark> (relieves vena cava compression, boosting placental inflow).' },
      { key: 'C', text: '<mark>Infuse non-oxytocin isotonic IV fluid bolus (500–1,000 mL LR/NS)</mark> to restore maternal preload/BP (if no HF/preeclampsia overload!).' },
      { key: 'D', text: '<mark>Administer high-flow Oxygen 8–10 L/min via non-rebreather face mask</mark> and notify provider promptly.' },
      { key: 'E', text: 'Increase Pitocin rate upward to deliver baby faster despite hypoxemia.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>STOP Pitocin → Left Side → IV Bolus → O2 Mask → Notify Provider (plus Terbutaline if tachysystole persists!)</mark>. All four steps rapidly maximize intervillous blood flow and fetal O2.',
    distractorAudit: {
      A: 'Correct Action #1: Removes uterine contraction squeeze.',
      B: 'Correct Action: Maximizes cardiac preload.',
      C: 'Correct Action: Boosts maternal-placental perfusion pressure.',
      D: 'Correct Action: Elevates maternal arterial O2 diffusion gradient.',
      E: 'Fatal Hypoxia: Accelerating Pitocin worsens late decelerations into fetal arrest!'
    },
    masteryRule: 'Late Decels Rescue = 1) Turn Off Pitocin, 2) Left Lateral Position, 3) IV Fluid Bolus, 4) 10 L/min O2 Non-Rebreather, 5) Call OB (+ Terbutaline if Tachysystole!).'
  },
  {
    id: 'ob-in-20',
    domains: ['ob-intrapartum'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which maternal parameters confirm safe administration criteria BEFORE titrating <mark>IV Oxytocin (Pitocin)</mark> upward during labor induction? (Select all that apply.)',
    cues: 'Safe Oxytocin Titration Audit | <mark>Contraction Spacing • Resting Tone • Reassuring FHR</mark>',
    options: [
      { key: 'A', text: 'Reassuring <mark>Category I fetal heart tracing</mark> (normal baseline 110–160, moderate variability, zero late decels).' },
      { key: 'B', text: 'Uterine contractions spaced safely (<mark>≤ 5 contractions in 10 minutes</mark>), lasting < 60–90 seconds with full ≥ 60-second resting relaxation between peaks.' },
      { key: 'C', text: 'Dedicated smart infusion pump piggybacked into the <mark>proximal primary main IV port</mark> (never solo primary line—so turning Pitocin off leaves main hydration running!).' },
      { key: 'D', text: 'Confirmed vertex cephalic fetal engagement (zero complete placenta previa, transverse lie, or prior classical vertical C-section scar!).' },
      { key: 'E', text: 'Frequent tachysystole coupling (7 strong 95-second contractions in 10 minutes) with late dips.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Pitocin piggybacks strictly into the <mark>closest proximal port</mark> (minimal residual tubing volume when clamped!), advances only when contractions stay ≤ 5 in 10 min with reassuring FHR, and is strictly BANNED in transverse lie, previa, active herpes, or prior classical vertical uterine scars (<mark>uterine rupture!</mark>).',
    distractorAudit: {
      A: 'Correct Mandate: Never push Pitocin over fetal distress.',
      B: 'Correct Mandate: Uterus MUST relax completely between contractions so placenta refills with blood!',
      C: 'Correct Pump Setup: Piggyback proximal port + smart pump stops instantly without flushing pitocin bolus.',
      D: 'Correct Contraindication Check: Classical vertical C-section scars rupture easily under Pitocin.',
      E: 'Stop Condition: > 5 contractions in 10 min = Tachysystole → STOP Pitocin immediately!'
    },
    masteryRule: 'Pitocin = Piggyback Proximal Port + Smart Pump + Stop If > 5 Contractions/10m (Tachysystole!) or Late Decels + BAN Prior Classical Vertical Scar / Previa!'
  },
  {
    id: 'ob-in-21',
    domains: ['ob-intrapartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>non-pharmacologic labor pain and comfort techniques</mark> effectively relieve back-labor pain and support cervical progression safely? (Select all that apply.)',
    cues: 'Non-Pharm Comfort & Back Labor (Occiput Posterior) | <mark>Counterpressure • Water • Breathing</mark>',
    options: [
      { key: 'A', text: 'Firm <mark>sacral counterpressure</mark> with heel of hand, tennis balls, and hands-and-knees positioning when baby sits <mark>Occiput Posterior (OP intense back labor!)</mark>.' },
      { key: 'B', text: 'Warm shower/hydrotherapy jet over lower back (if membranes intact or facility ROM policy clears water cleanly) and frequent upright rocking/birthing ball.' },
      { key: 'C', text: 'Focused effleurage light abdominal massage and paced breathing rhythms matched to contraction waves (with continuous partner/doula support!).' },
      { key: 'D', text: 'Avoid hyperventilation tingling numbness in fingers/lips during fast transition breathing by breathing slowly or cupping hands briefly over nose/mouth.' },
      { key: 'E', text: 'Keep all healthy low-risk laboring mothers flat flat supine immobilized without repositioning.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Hands-and-knees + sacral counterpressure rotate stubborn OP babies cleanly while cutting sacral pain; gravity-upright birthing balls, warm showers, effleurage, and paced calm breathing prevent maternal respiratory alkalosis (hand-cupping fixes dizzy hyperventilation!).',
    distractorAudit: {
      A: 'Correct OP Back Labor Relief: Gravity rotates fetal occiput anteriorly cleanly.',
      B: 'Correct Hydrotherapy/Gravity Support.',
      C: 'Correct Gate-Control Comfort.',
      D: 'Correct Hypocapnia Fix: Dizzy tingling hands from fast blowing = calm pacing / cupped-hand breath.',
      E: 'Harmful Restriction: Supine slows labor and compresses vena cava.'
    },
    masteryRule: 'Intense Back Labor = Occiput Posterior Baby → Hands-and-Knees + Firm Sacral Counterpressure; Tingling Fingers/Dizzy During Fast Breathing = Respiratory Alkalosis (Slow Down/Cup Hands!).'
  },
  {
    id: 'ob-in-22',
    domains: ['ob-intrapartum'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Following <mark>Stage 4 (first 1–2 hours immediate recovery post-placenta)</mark>, which expected physiological findings versus danger warnings separate normal recovery from complications? (Select all that apply.)',
    cues: 'Stage 4 Maternal Recovery | <mark>Firm Midline Fundus • Shaking • Pulse</mark>',
    options: [
      { key: 'A', text: 'Uterus feels <mark>firm, midline, around umbilicus level (U/0) or 1 fingerbreadth below</mark>.' },
      { key: 'B', text: 'Brief harmless maternal <mark>postpartum shaking chills</mark> eased cleanly with warm blankets (check temp to rule out fever > 38°C!).' },
      { key: 'C', text: 'Mild physiologic <mark>puerperal bradycardia (HR 50–65 bpm)</mark> occurring normally for 24–48h post-birth as uterine blood volume returns into maternal core (versus tachycardia > 100 = hemorrhage!).' },
      { key: 'D', text: 'Boggy soft fundus displaced far up and right above umbilicus with pooling dark blood.' },
      { key: 'E', text: 'Moderate lochia rubra < 1 pad/hour with small nickel-sized clots (report golf-ball clots or soaking 1 pad in 15 min!).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Remember classic postpartum traps cleanly: mild maternal <mark>shivering</mark> and mild <mark>bradycardia (50–70 bpm)</mark> are NORMAL Stage 4 recovery! Conversely, <mark>tachycardia (> 100–110 bpm)</mark>, <mark>boggy displaced fundus</mark>, or <mark>soaking pad ≤ 15–60 min</mark> screams Postpartum Hemorrhage!',
    distractorAudit: {
      A: 'Correct Normal Position: Firm midline at/slightly below navel.',
      B: 'Normal Post-Birth Shivering: Warm blankets reassure mom cleanly.',
      C: 'Crucial Normal Pearl: Healthy puerperal bradycardia (50–70 bpm) reflects sudden preload return—tachycardia signals bleeding!',
      D: 'Hemorrhage Alert: Displaced boggy fundus = FULL BLADDER causing uterine atony → massage & void/cath STAT!',
      E: 'Normal Lochia Amount.'
    },
    masteryRule: 'Stage 4 Normal Tricks = Brief Harmless Shivering + Mild Bradycardia (50–70 bpm)! Abnormal = Tachycardia (>100), Boggy High Right-Shifted Fundus (Full Bladder!), Heavy Pad Soak!'
  },
  {
    id: 'ob-in-23',
    domains: ['ob-intrapartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-C-section OR preparation</mark> safeguards protect a mother scheduled for non-emergent or urgent Cesarean delivery under spinal anesthesia? (Select all that apply.)',
    cues: 'Cesarean Pre-Op Preparation | <mark>Aspiration Prophylaxis • Foley • Wedge Tilt • Labs</mark>',
    options: [
      { key: 'A', text: 'Administer ordered non-particulate clear oral antacid (<mark>Sodium Citrate / Bicitra</mark>) + <mark>IV Famotidine / Metoclopramide</mark> pre-op to neutralize lethal acidic aspiration pneumonitis risk!' },
      { key: 'B', text: 'Insert indwelling <mark>Foley urinary catheter</mark> neatly before surgical drape to decompress bladder away from the uterine incision.' },
      { key: 'C', text: 'Maintain a <mark>15° left lateral hip wedge tilt</mark> on the OR table until baby is delivered (preventing supine vena cava hypotension).' },
      { key: 'D', text: 'Confirm Type & Screen, baseline CBC, NPO status, signed consent, and zero nail polish/jewelry.' },
      { key: 'E', text: 'Keep mother flat completely without left tilt throughout full spinal onset while giving zero IV preload.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clear liquid citrate antacid (Bicitra) buffers dangerous stomach acid cleanly without irritating lungs if aspirated; Foley protects bladder from accidental scalpel injury; 15° left hip tilt + IV LR bolus protects maternal BP during spinal block!',
    distractorAudit: {
      A: 'Correct Aspiration Shield: Non-particulate Bicitra neutralizes acid safely (unlike chalky particulate Maalox!).',
      B: 'Correct Surgical Shield: Empty bladder sits low beneath uterine flap.',
      C: 'Correct Perfusion Tilt: Prevents supine hypotension.',
      D: 'Correct Checklist.',
      E: 'Shock Catastrophe: Supine spinal without fluid preload crashes BP immediately.'
    },
    masteryRule: 'C-Section Pre-Op = Non-Particulate Antacid (Bicitra!) + IV LR Preload + Foley Cath + 15° Left Wedge Tilt on OR Table + Sequential Compression Devices!'
  }
];
