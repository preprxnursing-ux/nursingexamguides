// OB / Maternal-Newborn & Pediatrics Strategic Blended Study Guides
// Covers: ob-antepartum, ob-emergencies, newborn, peds-growth, peds-gi-renal-neuro, ob-peds-final
// Zero AI/medical disclaimers. Pure pathophysiology, hold limits, comparison matrices & exam priority algorithms.

export const GUIDES_OB_PEDS = {
  'ob-antepartum': {
    pathophysiology: [
      '<strong>GTPAL &amp; Naegele Rule</strong> quantify obstetric history precisely: <mark>G (Total Pregnancies including current)</mark> | <mark>T (Term ≥ 37 wk)</mark> | <mark>P (Preterm 20–36.6 wk)</mark> | <mark>A (Abortions/Miscarriages/Ectopics &lt; 20 wk)</mark> | <mark>L (Living children; Twins count as 1 G/T/P delivery yet +2 L!)</mark>. Naegele EDD = <mark>LMP − 3 Months + 7 Days (+ 1 Year)</mark>.',
      '<strong>Supine Vena Cava (Aortocaval) Compression</strong>: Lying flat on back past ~20 weeks compresses IVC & aorta dropping maternal BP and fetal O2—place <mark>LEFT LATERAL</mark> tilt immediately!',
      '<strong>Pregnancy Signs Classification</strong>: <mark>Presumptive</mark> (amenorrhea, nausea, quickening, urinary frequency — patient feels); <mark>Probable</mark> (Goodell, Chadwick, Hegar, positive urine hCG, ballottement — examiner suspects); <mark>Positive</mark> (Ultrasound visualization, audible FHR via Doppler 10–12 wk, examiner palpates fetal kicks — 100% proof!).'
    ],
    holdLimits: [
      { drug: 'Rho(D) Immune Globulin (RhoGAM)', className: 'Rh Isoimmunization Guard', holdLimit: 'Give ONLY to <mark>Rh-NEGATIVE mothers with NEGATIVE indirect Coombs</mark>; NEVER inject into newborn!', rescue: 'Administer IM at <mark>28 weeks gestation AND within 72 hr postpartum</mark> of Rh+ baby (+ post-amnio/trauma/miscarriage)', cue: 'Blocks maternal IgG antibodies from attacking future Rh+ pregnancies (<mark>erythroblastosis fetalis</mark>)' },
      { drug: 'Live Vaccines &amp; Pregnancy Med Bans', className: 'Prenatal Contraindications', holdLimit: 'STRICTLY AVOID <mark>MMR, Varicella, Nasal Flu (LAIV)</mark>, ACEi/ARBs, Warfarin, Isotretinoin, & Tetracyclines in pregnancy', rescue: 'Give <mark>Tdap (27–36 wk EVERY pregnancy!)</mark> & inactivated Influenza shot safely', cue: 'Give live Rubella/MMR postpartum if non-immune (delay conceiving 1–3 mo!)' },
      { drug: 'Insulin &amp; GDM Screening Protocol', className: 'Gestational Diabetes', holdLimit: 'Screen @ <mark>24–28 wk</mark>: 1-hr 50g OGTT (<mark>≥ 130–140 fails → 3-hr 100g OGTT</mark>); Insulin is gold standard (keep Fasting &lt; 95, 1h &lt; 140)', rescue: 'Immediate infant heel-stick BG <mark>&lt; 40–45 mg/dL</mark> watch at birth (hyperinsulinemia!)', cue: 'Insulin demand <mark>DOUBLES/TRIPLES</mark> 2nd–3rd trimester (placental lactogen), then crashes after birth!' }
    ],
    comparisonTitle: 'Antepartum Signs, High-Risk Disorders & Diagnostics Matrix',
    comparisonHeaders: ['Condition / Test', 'Timing / Criteria', 'Classic Key Finding', 'Priority Nurse Action'],
    comparisonRows: [
      ['<mark>Hyperemesis Gravidarum</mark>', 'Refractory nausea/emesis &lt; 20 wk', '<mark>+ Ketonuria, weight loss &gt; 5%</mark>, hypokalemia/alkalosis', 'NPO brief rest → <mark>IV Lactated Ringer’s + Thiamine (B1)</mark> + Ondansetron/Vit B6'],
      ['<mark>Ectopic Pregnancy</mark>', '6–10 wk sudden lower unilateral pain', '<mark>Knife-like unilateral pelvic pain + referred shoulder-tip pain</mark> + shock', 'Never vag exam roughly; 2 IVs + <mark>Methotrexate</mark> (early intact) or STAT surgery!'],
      ['<mark>Hydatidiform Mole (Molar)</mark>', 'Rapid huge uterus &gt; dates, zero FHR', '"<mark>Snowstorm</mark>" ultrasound, grape vesicles, <mark>sky-high hCG</mark>, early HTN &lt; 20w', 'D&C suction evacuation + <mark>weekly/monthly hCG × 6–12 mo + NO pregnancy 1 yr</mark>!'],
      ['<mark>NST vs. BPP</mark>', '3rd trimester fetal surveillance', 'Reactive NST = <mark>≥ 2 Accels (15×15 at ≥ 32w)</mark> in 20 min; BPP max 10/10', 'Sleepy fetus? Acoustic vibrostimulate or offer cold juice; <mark>BPP ≤ 4 = deliver!</mark>']
    ],
    algorithm: [
      '1. Naegele Calculation Check: LMP = October 10 → Subtract 3 mo (July) + Add 7 days (17) + 1 yr = <mark>July 17</mark>. McDonald Fundal Height (20–36 wk) = <mark>cm ≈ weeks ± 2</mark>.',
      '2. Prenatal Infection Screen (<mark>TORCH &amp; GBS</mark>): Swab rectovaginal <mark>Group B Strep (GBS) at 35–37 weeks</mark> → Intrapartum <mark>IV Penicillin G / Ampicillin</mark> every 4 hr during labor (or prior GBS newborn)!',
      '3. Amniocentesis &amp; Rh Watch: <mark>Empty bladder FIRST pre-15 wk</mark> vs full bladder early if ordered per scan; verify ultrasound guidance; give <mark>RhoGAM</mark> if mom Rh-negative!',
      '4. Danger Signs Call List Every Prenatal Visit: Visual spots/scotomata, severe frontal headache, epigastric/RUQ pain, <mark>&lt; 10 kicks/2 hr</mark>, vaginal bleeding, fluid gush!'
    ],
    cueCallouts: [
      'Fundal Height Divergence Trap: Fundal height jumping <mark>4+ cm ABOVE dates</mark> points toward <mark>twins, polyhydramnios, macrosomia (GDM), or molar pregnancy</mark>; <mark>4+ cm BELOW dates</mark> signals <mark>IUGR or oligohydramnios</mark>!',
      'Supine Hypotension Reflex Check: Whenever a pregnant woman turns pale, sweaty, or dizzy flat on her back on an exam table → <mark>Left lateral tilt</mark> FIRST fixes BP immediately!'
    ]
  },

  'ob-emergencies': {
    pathophysiology: [
      '<strong>Umbilical Cord Prolapse</strong>: Presenting fetal part fails to seal cervix on membrane rupture (<mark>polyhydramnios / breech / prematurity</mark>) → pulsing cord loops out compressing fetal umbilical vessels → abrupt deep bradycardia (<mark>FHR 60s bpm</mark>).',
      '<strong>Shoulder Dystocia</strong>: Fetal head delivers and snaps tightly back against maternal perineum (<mark>"Turtle Sign"</mark>) while anterior fetal shoulder wedges behind symphysis pubis (<mark>macrosomia / GDM</mark>) risking asphyxia & <mark>Erb-Duchenne brachial palsy / clavicle fracture</mark>.',
      '<strong>Uterine Rupture vs. Amniotic Fluid Embolism (AFE)</strong>: Complete tear (<mark>prior classical vertical scar + Pitocin</mark>) causes <mark>sudden tearing pain, loss of fetal station, vanishing contractions, palpable fetal limbs in abdomen</mark>; AFE launches anaphylactoid <mark>sudden respiratory distress + cyanosis + cardiovascular collapse + severe DIC</mark>!'
    ],
    holdLimits: [
      { drug: 'Oxytocin (Pitocin) Emergency Stop', className: 'Uterotonic Infusions', holdLimit: 'STOP Pitocin STAT if <mark>tachysystole (&gt; 5 contractions in 10 min or lasting &gt; 90 sec)</mark>, Category II/III late/prolonged decels, cord prolapse, or suspected rupture', rescue: 'Turn <mark>Left Lateral</mark>, push <mark>LR 500 mL bolus</mark>, give <mark>O2 10 L NRB</mark>, consider <mark>Terbutaline 0.25 mg SubQ</mark> to relax tetany', cue: 'Never speed oxytocin when FHR drops or resting uterine tone refuses to relax!' },
      { drug: 'Prohibited Maneuver: FUNDAL PRESSURE', className: 'Dystocia Black-Box Trap', holdLimit: 'STRICTLY FORBIDDEN during Shoulder Dystocia — worsens impaction, uterine rupture, & hypoxic brain death', rescue: 'Execute <mark>McRoberts (flex knees tight to abdomen) + Suprapubic Pressure</mark> immediately', cue: 'Record exact time from head delivery to body birth & notify NICU STAT' },
      { drug: 'Carboprost / Methylergonovine', className: 'Emergency Uterotonics', holdLimit: 'Hold <mark>Carboprost (Hemabate)</mark> in ASTHMA; Hold <mark>Methylergonovine (Methergine)</mark> in HYPERTENSION / Preeclampsia', rescue: 'Oxytocin or <mark>Misoprostol (Cytotec)</mark> + aggressive manual bimanual uterine compression', cue: 'DIC/AFE bleeding needs immediate massive transfusion <mark>1:1:1 RBC:FFP:Platelets</mark>' }
    ],
    comparisonTitle: 'High-Stakes Intrapartum Emergencies Matrix',
    comparisonHeaders: ['OB Emergency', 'Hallmark Recognition Cues', 'EXACT First Physical Maneuver', 'Fatal Action to AVOID'],
    comparisonRows: [
      ['<mark>Umbilical Cord Prolapse</mark>', '<mark>Palpated pulsing cord</mark> in vagina/vulva + sudden severe bradycardia', '<mark>Sterile gloved fingers STAY IN vagina</mark> lifting fetal head off cord + <mark>Knee-Chest / Trendelenburg</mark> → STAT C-Section!', 'NEVER push cord back inside uterus or pull your hand out pre-birth!'],
      ['<mark>Shoulder Dystocia</mark>', 'Head delivers & retracts tightly (<mark>"Turtle Sign"</mark>)', '<mark>McRoberts Maneuver</mark> (knees to chest) + <mark>SUPRAPUBIC pressure</mark> above symphysis!', '<mark>NEVER apply FUNDAL pressure</mark> downward on top of uterus!'],
      ['<mark>Uterine Rupture</mark>', 'Sudden ripping pain, <mark>loss of station</mark>, stopped contractions, shock, FHR loss', 'Two large-bore IVs, rapid blood/LR, <mark>STAT emergency laparotomy/C-section</mark>!', 'Continuing oxytocin or attempting forceps/vacuum extraction!'],
      ['<mark>Amniotic Fluid Embolism</mark>', 'Abrupt acute dyspnea/cyanosis + cardiac arrest → <mark>fulminant DIC bleeding</mark>', 'Immediate CPR/intubation + pressors + massive 1:1:1 transfusion + crash birth', 'Delaying airway control or treating simple anxiety!']
    ],
    algorithm: [
      '1. Cord Prolapse Protocol: Call emergency help → Insert <mark>sterile gloved fingers to push presenting part OFF cord continuously until baby is delivered in OR</mark> → Cover exposed cord in <mark>warm sterile 0.9% NS gauze</mark> → Position <mark>Knee-Chest or Trendelenburg</mark> → Stop Pitocin &amp; apply 10 L O2.',
      '2. Late Decelerations / Fetal Hypoxia (<mark>L-I-O-N</mark>): <mark>Left lateral</mark> position → <mark>IV LR fluid bolus</mark> → <mark>Oxygen 10 L NRB</mark> → <mark>Notify MD &amp; Turn Oxytocin OFF</mark>.',
      '3. Variable Decelerations (<mark>Cord Compression</mark>): Reposition side-to-side / Knee-chest FIRST → Vaginal exam to rule out prolapse → Prepare <mark>Amnioinfusion</mark> (warm sterile NS/LR via IUPC)!',
      '4. Uterine Inversion (<mark>Red fleshy mass inside/outside vagina + immediate shock</mark>): Do NOT pull cord/placenta! Leave IV open, call MD STAT, administer tocolytic (<mark>terbutaline/nitro</mark>) to manually push fundus back up → then oxytocin!'
    ],
    cueCallouts: [
      'Vaginal Hand Lifesaver Rule: In a prolapsed umbilical cord, your sterile fingers <mark>NEVER leave the vagina</mark> even while rolling down the hallway to the OR until the OB surgeon lifts the baby out!',
      'Post-Shoulder-Dystocia Newborn Check: Always inspect the newborn immediately for <mark>asymmetric Moro reflex (brachial plexus Erb palsy)</mark> and <mark>clavicle crepitus fracture</mark>!'
    ]
  },

  'newborn': {
    pathophysiology: [
      '<strong>Newborn Cardiorespiratory &amp; Thermal Transition</strong>: Clamping umbilical cord spikes systemic resistance closing foramen ovale & ductus arteriosus; <mark>COLD STRESS</mark> burns scarce brown fat forcing rapid anaerobic acidosis, tachypnea, & severe <mark>HYPOGLYCEMIA</mark>!',
      '<strong>APGAR Scoring (1 &amp; 5 min)</strong> measures <mark>0, 1, 2</mark> across Appearance (<mark>acrocyanosis pink body/blue hands-feet = 1!</mark>), Pulse (<mark>≥ 100 = 2</mark>), Grimace (<mark>cry/cough = 2</mark>), Activity (<mark>active flexion = 2</mark>), Respiration (<mark>strong cry = 2</mark>); Score <mark>7–10 = routine</mark>, <mark>4–6 = stimulate/O2/PPV</mark>, <mark>≤ 3 = full resuscitation</mark>.',
      '<strong>Physiologic vs. Pathologic Jaundice</strong>: <mark>Physiologic (&gt; 24 hours post-birth)</mark> peaks days 3–5 safely as fetal RBCs turn over; <mark>Pathologic (APPEARS &lt; 24 HOURS OF LIFE!)</mark> indicates ABO/Rh hemolytic disease risking acute bilirubin encephalopathy (<mark>KERNICTERUS</mark> lethargy/opisthotonos)!'
    ],
    holdLimits: [
      { drug: 'Phytonadione (Vitamin K1 IM)', className: 'Hemorrhagic Disease Guard', holdLimit: 'Administer within 1st hr into <mark>Vastus Lateralis (mid-anterolateral thigh)</mark>; wear gloves (universal blood/vernix safety)', rescue: 'Prevents newborn GI/intracranial hemorrhage before gut flora synthesizes Vit K', cue: 'Standard neonatal dose <mark>0.5–1 mg IM</mark>; verify consent/clean needle safety' },
      { drug: 'Erythromycin 0.5% Ophthalmic Ointment', className: 'Ophthalmia Neonatorum', holdLimit: 'Apply clean ribbon lower conjunctival sac inner-to-outer within 1–2 hr (protects against maternal <mark>gonorrhea/chlamydia</mark> blindness!)', rescue: 'Do NOT flush out mild blurred eyes immediately post-drop', cue: 'Administer alongside Vitamin K after golden-hour bonding if stable' },
      { drug: 'Neonatal Hepatitis B Vaccine &amp; HBIG', className: 'Viral Prevention', holdLimit: 'If mother is <mark>HBsAg-POSITIVE</mark>, MUST give infant BOTH <mark>HBIG + Hep B vaccine at separate thigh sites within 12 hours of birth</mark>!', rescue: 'Verify maternal HBsAg status prior to discharge', cue: 'Breastfeeding IS safe once infant receives HBIG + Hep B shot within 12 hr!' }
    ],
    comparisonTitle: 'Newborn Assessment Norms, Birth Trauma & Transition Matrix',
    comparisonHeaders: ['Condition / Sign', 'Benign Normal Newborn Finding', 'Pathologic / Emergency Alert', 'Targeted Newborn Action'],
    comparisonRows: [
      ['Head Swelling (<mark>Caput vs Cephalohematoma</mark>)', '<mark>Caput Succedaneum</mark> crosses suture lines, soft edema fades in days', '<mark>Cephalohematoma</mark> NEVER crosses suture lines (blood pool → <mark>jaundice risk!</mark>)', 'Monitor bilirubin; never aspirate; avoid pressure over tense swelling'],
      ['<mark>Neonatal Jaundice</mark> Timing', 'Appears <mark>&gt; 24 hours</mark> post-birth; clears day 7–10', '<mark>Appears &lt; 24 HOURS</mark> OR Bilirubin rising fast / poor feeding lethargy', 'Phototherapy: <mark>Opaque eye shields, bare skin except diaper, ZERO lotions/oils, feed Q2–3h!</mark>'],
      ['<mark>IDM Hypoglycemia</mark> (Big Baby)', 'Alert stable feeding; heel glucose ≥ 45 mg/dL', '<mark>Heel stick &lt; 40–45 mg/dL</mark>, jittery, high-pitched cry, temp &lt; 36.5°C', 'Skin-to-skin warmth + <mark>feed breastmilk/formula immediately</mark> (or D10W IV if lethargic) + recheck 30m!'],
      ['<mark>Breathing</mark> Transition', 'HR 110–160; RR 30–60; brief &lt; 20s periodic pauses', '<mark>Expiratory GRUNTING, nasal flaring, seesaw retractions, central cyanosis</mark>', 'Suction mouth-then-nose if needed, O2/CPAP/NRP resuscitation STAT!']
    ],
    algorithm: [
      '1. Immediate Birth Stabilization (<mark>Neutral Thermal Environment</mark>): Dry thoroughly with warm blankets → discard wet towels → <mark>skin-to-skin on mom’s chest</mark> + pre-warmed knit cap (head = huge heat-loss surface!) → delay first bath until temp stabilizes <mark>≥ 36.5°C × 2+ hr (6–24h)</mark>.',
      '2. Bulb Suctioning Order: Always suction <mark>MOUTH FIRST, THEN NOSE ("M" before "N")</mark> gently along cheek wall (never deep center pharynx → stops vagal bradycardia & nasal gasping aspiration!).',
      '3. Umbilical Cord &amp; Circumcision Care: Expect <mark>2 Arteries + 1 Vein ("AVA")</mark>; keep cord dry, folded diaper BELOW stump (falls off day 7–14); Circumcision = sterile petroleum gauze 24h (Gomco/Mogen) unless Plastibell plastic ring (NO petroleum on Plastibell; falls off in ~5–8 days!) &amp; check first void!',
      '4. Infant Safe Sleep + Car Seat Rule: Always <mark>BACK to sleep</mark> on firm bare crib (zero bumpers/blankets/toys); Car seat <mark>REAR-facing back seat</mark> at 45° with <mark>armpit-level chest clip</mark> and NO puffy coats under harness!'
    ],
    cueCallouts: [
      'Phototherapy Burns Trap: NEVER apply petroleum jelly, creams, or baby lotions under phototherapy lights (cooks delicate newborn skin!), and remove eye patches briefly during feeds in normal light to assess eyes/bond!',
      'NAS Opioid Withdrawal Newborn: Protect overstimulated NAS babies (<mark>high cry, frantic fist-sucking, sneezing, acidic watery stools</mark>) via <mark>tight swaddling, dim quiet clustering, small high-calorie feeds, and zinc barrier paste</mark>!'
    ]
  },

  'peds-growth': {
    pathophysiology: [
      '<strong>Exact Growth Benchmarks</strong>: Birth weight <mark>DOUBLES at ~5–6 months</mark> and <mark>TRIPLES at 12 months</mark>; height grows <mark>50% by 1 year</mark>; anterior fontanel (diamond) closes <mark>12–18 months</mark>; posterior fontanel (triangle) closes <mark>6–8 weeks</mark>.',
      '<strong>Erikson Psychosocial Stages</strong>: Infant (<mark>Trust vs. Mistrust</mark>); Toddler 1–3 yr (<mark>Autonomy vs. Shame/Doubt — "NO!" rituals</mark>); Preschooler 3–6 yr (<mark>Initiative vs. Guilt — magical/egocentric, fears mutilation/band-aids fix leaks!</mark>); School-Age 6–12 yr (<mark>Industry vs. Inferiority — peers, rules, collections</mark>); Adolescent 12–18 yr (<mark>Identity vs. Role Confusion — privacy &amp; body image</mark>).',
      '<strong>Piaget Cognitive Progression</strong>: Sensorimotor (0–2 yr <mark>object permanence</mark>); Preoperational (2–7 yr magical egocentric); Concrete Operational (7–11 yr conservation &amp; logic); Formal Operational (12+ abstract).'
    ],
    holdLimits: [
      { drug: 'Pediatric Vaccine Contraindications', className: 'CDC Immunization Safety', holdLimit: 'HOLD live vaccines (<mark>MMR, Varicella, Rotavirus, LAIV</mark>) in <mark>Pregnancy &amp; Severe Immunosuppression (chemo/low CD4)</mark>; NEVER give <mark>Rotavirus</mark> after <mark>intussusception</mark>; wait <mark>11 months post-IVIG</mark> for MMR/Varicella!', rescue: 'NEVER delay shots for mild colds, ear infections, fever &lt; 100.4°F, or antibiotics! Egg allergy can get Flu & MMR safely!', cue: 'Anaphylaxis (prior dose) or <mark>encephalopathy ≤ 7d post-DTaP</mark> = permanent DTaP contraindication' },
      { drug: 'Infant Dietary Toxin &amp; Milk Rules', className: 'Nutrition Boundaries', holdLimit: 'STRICTLY FORBIDDEN <mark>&lt; 12 months: HONEY</mark> (<mark>Clostridium botulinum spores!</mark>) and plain regular cow’s milk (iron anemia + GI bleed!)', rescue: 'Give Breastmilk/Iron Formula <mark>0–12 mo</mark> → <mark>WHOLE Vitamin-D milk ages 1–2 yr</mark> (brain myelin fat!) → 1%/skim ≥ 2 yr', cue: 'Start single-grain iron rice/oat cereal ~<mark>6 months</mark> (introduce 1 new food q3–5 days); <mark>No juices/sodas</mark>' },
      { drug: 'Acetaminophen / Ibuprofen Weight Dosing', className: 'Pediatric Antipyretics', holdLimit: 'NEVER give <mark>Ibuprofen &lt; 6 months</mark>; STRICTLY BAN <mark>ASPIRIN / Pepto-Bismol salicylates</mark> in pediatric viral fevers (<mark>Reye Syndrome!</mark>)', rescue: 'Weight-based <mark>mg/kg</mark> dosing with calibrated oral syringe (never kitchen teaspoons!)', cue: 'Only pediatric aspirin exceptions: specialist-managed <mark>Kawasaki Disease &amp; Rheumatic Carditis</mark>' }
    ],
    comparisonTitle: 'Pediatric Milestones, Play & Hospital Communication Blueprint',
    comparisonHeaders: ['Age Stage', 'Key Motor / Language Milestones', 'Primary Hospital Fear & Play Type', 'Nurse Care Strategy'],
    comparisonRows: [
      ['Infant (0–12 mo)', '3–4m roll front→back; <mark>6m sits w/ support</mark>; 9m pincer/cruise; <mark>12m walks/2–3 words</mark>', '<mark>Stranger anxiety (6–8m+)</mark>; Solitary sensory play', 'Let parents hold infant, keep predictable routines, soothing pacifier'],
      ['Toddler (1–3 yr)', '15m walks well; 2yr 2-word phrases & kicks ball; 3yr rides tricycle', '<mark>Separation anxiety</mark> (protest/despair); <mark>Parallel play</mark> (side-by-side)', 'Offer simple 2 choices ("red cup or blue?"), honor bedtime rituals, lock toxins!'],
      ['Preschool (3–6 yr)', 'Balances 1 foot, copies shapes, dresses self, draws stick people', '<mark>Body mutilation fears</mark> (thinks illness = punishment!); <mark>Associative dramatic play</mark>', 'Give medical play toy stethoscopes/syringes BEFORE exam; cover needle holes with bandages!'],
      ['School-Age / Teen', '6–12yr sports/clubs/conservation; 12–18yr peer acceptance', 'Loss of control (school-age); Body image/privacy (teen)', 'Explain procedures simply/factually; involve teen privately in health plans!']
    ],
    algorithm: [
      '1. Choking Hazard Prevention (Birth–4 yr): Strictly avoid <mark>hot dogs, whole grapes, popcorn, nuts, raw carrots, hard candy, latex balloons</mark> (cut food tiny or quarter lengthwise!).',
      '2. Pediatric Assessment Sequence: Inspect/auscultate <mark>heart, lungs, &amp; abdomen FIRST while calm/quiet in parent’s lap</mark> → leave invasive ears, throat, &amp; BP for <mark>LAST</mark>!',
      '3. Pain Scales by Age: <mark>FLACC</mark> (2 mo–7 yr preverbal behavioral); <mark>Wong-Baker FACES / Oucher</mark> (≥ 3–4 yr); <mark>Numeric 0–10</mark> (≥ 8 yr).',
      '4. Vaccine Injection Sites: Vastus lateralis anterolateral thigh for <mark>infants &amp; toddlers &lt; 3 yr</mark> (use 22–25G, 5/8–1 inch needle); Deltoid ≥ 3 yr once muscle well developed; MMR/Varicella go <mark>SubQ</mark>, DTaP/DTap/IPV/HepB go <mark>IM</mark>!'
    ],
    cueCallouts: [
      'Drowning &amp; Firearms Prevention: Toddlers drown silently in <mark>2 inches of bath/bucket water</mark> in 30 seconds (empty mop buckets, 4-sided 4-ft self-latching pool fences!); lock ALL firearms unloaded separately from locked ammo!',
      'Separation Anxiety Stage Warning: Watch the quiet toddler (<mark>"Detachment/Despair" phase</mark>) who stops crying and ignores parents returning—it is deep trauma grief, NOT "adjusting well!"'
    ]
  },

  'peds-gi-renal-neuro': {
    pathophysiology: [
      '<strong>Pediatric GI Surgical Emergencies</strong>: <mark>Pyloric Stenosis</mark> = hungry non-bilious <mark>projectile vomiting + RUQ olive mass + hypokalemic hypochloremic metabolic ALKALOSIS</mark>; <mark>Intussusception</mark> = knees-to-chest colic + <mark>currant-jelly stool + sausage mass</mark>; <mark>Hirschsprung</mark> = failure to pass <mark>meconium &lt; 48h + ribbon stools → fever/explosive toxic enterocolitis</mark>; <mark>TEF/EA</mark> = frothy bubbles + coughing/choking/cyanosis on first feed.',
      '<strong>Nephrotic Syndrome vs. PSGN vs. HUS</strong>: <mark>Nephrotic</mark> = massive 4+ <mark>proteinuria + low albumin + high lipids + anasarca</mark> (<mark>Prednisone!</mark>); <mark>PSGN</mark> = post-strep tea <mark>hematuria + oliguria + HIGH BP encephalopathy</mark>; <mark>HUS</mark> = post-undercooked beef (<mark>E. coli O157:H7</mark>) triad of <mark>hemolytic anemia + thrombocytopenia + AKI</mark>!',
      '<strong>Increased ICP &amp; Meningitis</strong>: Early infant ICP = <mark>high-pitched shrill cry, bulging anterior fontanel, widened sutures, sunset eyes</mark>; Late Cushing Triad = <mark>bradycardia + wide pulse pressure + irregular respirations</mark>. <mark>Myelomeningocele</mark> requires <mark>PRONE + moist sterile saline dressing + strict LATEX-FREE care</mark>!'
    ],
    holdLimits: [
      { drug: 'Wilms Tumor (Nephroblastoma)', className: 'Absolute Palpation Ban', holdLimit: 'POST SIGN AT BED: "<mark>DO NOT PALPATE ABDOMEN!</mark>" — prevents fragile renal capsule rupture & metastatic tumor seeding!', rescue: 'Handle gently during diaper/bath prep prior to nephrectomy + chemo', cue: 'Firm painless unilateral flank mass noticed during routine bath' },
      { drug: 'Appendicitis &amp; Hirschsprung Traps', className: 'GI Perforation Prevention', holdLimit: 'NEVER apply heat, give laxatives, or administer rectal enemas/temps in suspected Appendicitis or Hirschsprung enterocolitis!', rescue: 'Sudden mysterious <mark>pain disappearance + rising HR/guarding = RUPTURE/PERITONITIS</mark> → Surgeon STAT!', cue: 'Keep NPO on IV fluids; post-op perforated appendicitis = <mark>Semi-Fowler</mark> pelvic drainage' },
      { drug: 'Chelation &amp; Anticonvulsant Rescue', className: 'Lead / Status Epilepticus', holdLimit: 'Wait for <mark>confirmed urine output</mark> before infusing nephrotoxic IV CaNa2-EDTA lead chelation (BLL ≥ 45); never double or orally give pills during active seizure', rescue: 'Seizure ≥ 5 min (Status Epilepticus) → <mark>IV/IN Midazolam or IV Lorazepam / PR Diazepam STAT</mark>', cue: 'Lead diet = rich <mark>IRON + CALCIUM + VITAMIN C</mark> + flushed COLD tap water only + wet wiping!' }
    ],
    comparisonTitle: 'Pediatric GI, Renal & Neurological Differentiation Matrix',
    comparisonHeaders: ['Condition', 'Diagnostic Hallmarks', 'Priority Intervention', 'Critical Complication Trap'],
    comparisonRows: [
      ['<mark>Pyloric Stenosis</mark>', '4-wk male, hungry projectile non-bilious vomit, <mark>RUQ olive mass</mark>', 'Fix fluids &amp; <mark>K+/Cl- alkalosis BEFORE</mark> pyloromyotomy; slow upright feeds post-op', 'Going to OR BEFORE fixing hypokalemia/metabolic alkalosis!'],
      ['<mark>Intussusception</mark>', 'Colicky knees-to-chest, <mark>currant-jelly stool</mark>, RUQ sausage mass', 'Pneumatic/hydrostatic air enema; if <mark>normal brown stool passes → STOP &amp; call MD STAT!</mark>', 'Performing enema blindly after bowel already spontaneously reduced!'],
      ['<mark>Cleft Lip vs. Palate</mark>', 'Incomplete fusion of upper lip / hard-soft palate', 'Lip post-op: <mark>Supine/Side ONLY (NO prone!)</mark>, elbow restraints, syringe/Haberman', 'Sucking pacifiers/straws/metal spoons ripping surgical sutures!'],
      ['<mark>Bacterial Meningitis</mark>', 'Fever, photophobia, nuchal rigidity, petechiae, +Kernig/Brudzinski', '<mark>DROPLET Isolation IMMEDIATELY</mark> (until 24h on Abx) + dim quiet room + IV Abx STAT', 'Doing Lumbar Puncture FIRST when signs of brain herniation (blown pupil/bradycardia) exist!']
    ],
    algorithm: [
      '1. Acute Pediatric Diarrhea Moderate Dehydration: Avoid plain water, juice, &amp; soda → Give <mark>small frequent sips/syringe 5–10 mL q5m of Oral Rehydration Solution (Pedialyte)</mark>; if shock → <mark>20 mL/kg 0.9% NS bolus</mark> (confirm voiding BEFORE adding IV K+!).',
      '2. Celiac Disease Lifelong Gluten-Free Plan: Ban <mark>BROW (Barley, Rye, Oats*, Wheat + Malt/Soy Sauce/Breadings)</mark> → Feed <mark>Rice, Corn, Potatoes, Quinoa, Plain Meat/Fruits/Veggies</mark>.',
      '3. Open <mark>Myelomeningocele</mark> Newborn Care: Place <mark>PRONE (diaper open BELOW sac)</mark> + cover sac with <mark>sterile warm moist 0.9% NS dressing</mark> + <mark>100% LATEX-FREE precautions</mark> + track daily <mark>head circumference</mark> (hydrocephalus!).',
      '4. Simple Febrile Seizure (<mark>6 mo–5 yr, &lt; 15 min</mark>): Benign prognosis (no brain damage!), side-lying airway, loosen neck clothes, time seizure (&gt; 5 min = 911), NEVER use cold ice baths or put objects in mouth!'
    ],
    cueCallouts: [
      'Gower Sign Muscular Dystrophy: Young boy walking hands up shins/thighs to stand with big firm pseudohypertrophy calves = <mark>Duchenne Muscular Dystrophy</mark> → watch progressive cardiopulmonary failure!',
      'TEF/EA 3 C’s Immediate Stop: The second a newborn exhibits <mark>Coughing, Choking, &amp; Cyanosis + Frothy Bubbles</mark> on 1st feed → STOP feeding STAT (NPO!), HOB up 30–45°, gentle suction, notify surgeon!'
    ]
  },

  'ob-peds-final': {
    pathophysiology: [
      'Cumulative Maternal-Child Synthesis unites <mark>3rd-trimester bleeding emergencies, EFM VEAL CHOP rescue, MgSO4 &amp; uterotonic safety</mark>, <mark>newborn thermoregulation/hypoglycemia/phototherapy</mark>, and <mark>high-acuity pediatric respiratory/cardiac/GI/neuro crises</mark>.',
      'Prioritize <mark>Maternal Hemorrhage (boggy displaced fundus &gt; 1 pad/15m)</mark>, <mark>Cord Prolapse / Late Decels</mark>, and <mark>Pediatric Airway Threats (Epiglottitis drooling tripod / Infant RSV apnea / Tetralogy hypercyanotic spell / Post-shunt ICP bradycardia)</mark> first every shift!'
    ],
    holdLimits: [
      { drug: 'Magnesium Sulfate &amp; Uterotonics', className: 'OB Critical Meds', holdLimit: 'MgSO4 hold if <mark>RR &lt; 12, DTR 0+, UOP &lt; 30 mL/hr</mark>; Carboprost NO Asthma; Methergine NO HTN', rescue: '<mark>IV Calcium Gluconate 1 g</mark> for Mg toxicity; Fundal massage + empty full bladder!', cue: 'Full bladder pushing fundus UP &amp; RIGHT blocks uterine clamping causing hemorrhage!' },
      { drug: 'Pediatric Digoxin &amp; Kawasaki Aspirin', className: 'Peds Cardiology Exception', holdLimit: 'Hold Digoxin if infant <mark>1-min apical &lt; 90–110 bpm</mark> (child &lt; 70); check K+ on Lasix; Kawasaki gets <mark>IVIG + High-Dose Aspirin</mark>', rescue: 'Never double missed/vomited digoxin doses; delay <mark>MMR/Varicella 11 mo post-IVIG</mark>', cue: 'Vomiting &amp; bradycardia are earliest pediatric digoxin toxicity warnings!' },
      { drug: 'Cystic Fibrosis &amp; Epiglottitis Precautions', className: 'Pediatric Airway/GI', holdLimit: 'NEVER examine throat / tongue blade in <mark>Epiglottitis (drooling/tripod/stridor)</mark>; NEVER give CF Pancrelipase after meal', rescue: 'Prepare emergency intubation + IV Ceftriaxone; CF takes <mark>enzymes WITH every meal/snack</mark> + high-cal/protein/fat + salt!', cue: 'Croup = barky viral cough → cool mist + <mark>racemic epi + dexamethasone</mark>' }
    ],
    comparisonTitle: 'Cumulative OB/Peds Must-Know Synthesis Matrix',
    comparisonHeaders: ['High-Risk Pair', 'Option / Disease A', 'Option / Disease B', 'Critical Priority Rule'],
    comparisonRows: [
      ['<mark>Previa vs. Abruptio</mark>', 'Previa: <mark>Painless bright red</mark> + soft uterus', 'Abruptio: <mark>Painful dark</mark> + board-like rigid uterus + DIC', 'ZERO vaginal exams before ultrasound clears previa!'],
      ['<mark>VEAL CHOP Intrapartum</mark>', 'Early = Head (normal!); Accel = Okay', 'Variable = Cord (turn!); <mark>Late = Placenta (L-I-O-N!)</mark>', 'Late Decels: <mark>Left lateral + IV bolus + O2 + Stop Pitocin!</mark>'],
      ['<mark>Epiglottitis vs. Croup</mark>', 'Epiglottitis: <mark>4 D’s (Drooling/Dysphagia/Distress/Tripod)</mark>', 'Croup: Barky seal cough, hoarse, viral subglottic steeple', 'Epiglottitis: Upright in parent lap + airway cart (NO tongue blade!)'],
      ['<mark>Nephrotic vs. PSGN</mark>', 'Nephrotic: <mark>4+ Proteinuria + Anasarca</mark> → Prednisone', 'PSGN: <mark>Tea Hematuria + High BP</mark> post-strep', 'PSGN watches Q4H BP/neuro encephalopathy; Nephrotic prevents infection!']
    ],
    algorithm: [
      '1. Postpartum Bleeding Immediate Check: <mark>Massage boggy uterus FIRST while palpating bladder (empty if distended/shifted right!)</mark> → check clots/perineum laceration if fundus IS already firm → IV oxytocin &amp; 2nd-line uterotonic!',
      '2. Tetralogy of Fallot Hypercyanotic "Tet Spell": <mark>KNEE-CHEST position IMMEDIATELY (raises SVR!) → 100% O2 → Calm infant → Morphine/Propranolol</mark>.',
      '3. Shoulder Dystocia: <mark>McRoberts + Suprapubic Pressure (ABSOLUTE ZERO FUNDAL PRESSURE!)</mark>.',
      '4. Infant Safe Feeding &amp; Development: No honey/cow milk &lt; 1 yr → Whole milk 1–2 yr → Birth weight doubles 5–6m / triples 12m → Rear-facing car seat ≥ 2 yr (chest clip at armpits, no bulky coats!).'
    ],
    cueCallouts: [
      'Postpartum Psychosis vs. Blues Alert: Tearful baby blues resolve ≤ 2 wk; command hallucinations or wanting to harm self/infant = <mark>POSTPARTUM PSYCHOSIS EMERGENCY → ZERO unsupervised baby contact + urgent inpatient psych care!</mark>',
      'RSV Bronchiolitis Care: <mark>Contact + Droplet Precautions</mark>, gentle nasal bulb suction BEFORE feeds to protect sucking/airway, and monitor preterm infants closely for sudden apneic pauses!'
    ]
  }
};
