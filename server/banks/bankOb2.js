// Maternal-Newborn Part 2 Question Bank (Obstetric Emergencies, Postpartum/PPH/Uterotonics, Newborn Transition/Phototherapy)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_OB_2 = [
  // ==================== DOMAIN 31: ob-emergencies (18 Single + 5 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'ob-em-01',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Moments after artificial amniotomy at station -2, the nurse sees a <mark>glistening pulsating umbilical cord loop protruding visibly through the vaginal introitus</mark> while FHR plunges abruptly to <mark>68 bpm</mark>. What MUST the bedside nurse do <mark>FIRST</mark>?',
    cues: 'Prolapsed Umbilical Cord | <mark>Visible Pulsating Cord + FHR 68 bpm</mark>',
    options: [
      { key: 'A', text: 'Attempt gently pushing the slippery prolapsed cord back up inside the cervix.' },
      { key: 'B', text: '<mark>Don sterile gloves and immediately insert two fingers into the vagina to lift and hold the fetal presenting part UP off the cord continuously (staying inside until STAT C-section delivery!)</mark> while yelling for emergency help, knee-chest/Trendelenburg positioning, stopping Pitocin, and wrapping exposed cord in warm sterile NS gauze.' },
      { key: 'C', text: 'Apply firm fundal pressure downward to push baby out fast.' },
      { key: 'D', text: 'Leave room immediately to fetch surgical scrub clothes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When the cord slips ahead of the baby, the bony fetal head crushes the cord dead against the maternal pelvis! <mark>Do NOT leave the room and NEVER try stuffing the cord back up inside</mark> (spasms vessels!). Keep gloved fingers <mark>elevating the fetal head off the cord inside the vagina continuously ALL THE WAY into the OR</mark> until surgical delivery!',
    distractorAudit: {
      A: 'Cord Vasospasm & Infection: Trying to shove cord inside triggers fatal umbilical artery spasm!',
      B: 'Correct #1 Rescue: Continuous vaginal head elevation + knee-chest/Trendelenburg + Stop Pitocin + Warm NS gauze on exposed cord + STAT Cesarean!',
      C: 'Fatal Crush: Pushing downward slams fetal skull directly into the cord.',
      D: 'Fetal Death Abandonment: Hit call light/yell—your hand stays elevating baby’s head continuously.'
    },
    masteryRule: 'Umbilical Cord Prolapse = Sterile Gloved Hand Inside Vagina Lifting Fetal Head OFF Cord Until C-Section Delivery + Knee-Chest/Trendelenburg + Warm NS Gauze + Stop Pitocin (NEVER Push Cord Back In!).'
  },
  {
    id: 'ob-em-02',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During Stage 2 delivery of an infant weighing > 4,500 g (macrosomic diabetic mother), the <mark>fetal head delivers and immediately retracts tightly backward against the perineum (<mark>"Turtle Sign"</mark>)</mark> without external restitution (<mark>Shoulder Dystocia</mark>). Which emergency maneuver MUST be avoided completely?',
    cues: 'Shoulder Dystocia Emergency | <mark>"Turtle Sign" Macrosomic Delivery</mark>',
    options: [
      { key: 'A', text: 'McRoberts maneuver (sharply flexing mother’s thighs tight upward onto her abdomen) plus firm suprapubic pressure.' },
      { key: 'B', text: '<mark>Applying aggressive downward fundal pressure (Kristeller maneuver) above the belly</mark> — violently jams the anterior shoulder tighter underneath the pubic bone risking fatal fetal hypoxia and <mark>uterine rupture</mark>!' },
      { key: 'C', text: 'Checking newborn afterward closely for fractured clavicle (asymmetric Moro reflex/crepitus) and Erb-Duchenne brachial plexus palsy.' },
      { key: 'D', text: 'Having mother drop legs flat on end of delivery bed ("Gaskin" / all-fours if needed).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>Shoulder Dystocia "Turtle Sign" = McRoberts Maneuver (legs pulled tightly hyperflexed to maternal chest!) + SUPRAPUBIC Pressure directly above pubic symphysis</mark> (pushes anterior fetal shoulder oblique out beneath pubic arch!). <mark>FUNDAL Pressure (top of belly!) is strictly FORBIDDEN</mark> because it drives the shoulder harder into the bone!',
    distractorAudit: {
      A: 'Correct First-Line Rescue: McRoberts flattens sacrum and frees anterior shoulder cleanly.',
      B: 'Correct Fatal Prohibition: NEVER apply fundal pressure in shoulder dystocia (suprapubic ONLY!).',
      C: 'Correct Post-Birth Check: Always screen asymmetric Moro reflex, clavicle bump/crepitus, and limp arm post-dystocia!',
      D: 'Approved Backup: Hands-and-knees Gaskin widens pelvic outlet.'
    },
    masteryRule: 'Shoulder Dystocia ("Turtle Sign") = McRoberts (Knees to Chest) + SUPRAPUBIC Pressure + Post-Birth Check Asymmetric Moro/Clavicle Fracture/Brachial Palsy — NEVER Fundal Pressure!'
  },
  {
    id: 'ob-em-03',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A multigravida attempting VBAC (<mark>prior classical vertical Cesarean scar</mark>) on oxytocin induction suddenly screams of <mark>excruciating abdominal ripping pain</mark>, contractions cease abruptly on toco, fetal presenting station jumps back up high ("recedes"), fetal parts feel sharply right under maternal skin, and <mark>FHR crashes into prolonged bradycardia 50 bpm with BP 72/40</mark>. What emergency occurred?',
    cues: 'Uterine Rupture Triad | <mark>Ripping Pain + Contractions Stop + Fetal Station Recedes + Shock</mark>',
    options: [
      { key: 'A', text: 'Normal fast transition phase.' },
      { key: 'B', text: '<mark>Complete Uterine Rupture</mark> — stop Pitocin immediately, infuse rapid O2/blood/IV resuscitation via two 16–18G lines, and rush directly for <mark>emergent Crash Laparotomy/Cesarean</mark>!' },
      { key: 'C', text: 'Mild Braxton Hicks contractions.' },
      { key: 'D', text: 'Placenta previa.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When a prior uterine scar rips open during strong labor/Pitocin (<mark>Uterine Rupture</mark>), contractions halt suddenly, baby floats upward out of pelvis (<mark>loss of station</mark>) palpated easily beneath skin, and mom plunges into hemorrhagic hypovolemic shock!',
    distractorAudit: {
      A: 'Fatal Miss: Transition increases contractions and descends station downward, opposite of sudden cessation + rising station + shock.',
      B: 'Correct Rescue: Stop Pitocin + massive fluid/blood + immediate Crash OR.',
      C: 'Unsafe Miss: Braxton Hicks never drop BP 72/40 or FHR 50.',
      D: 'Opposite Soft Signs: Previa presents with painless bleeding before shock rather than ripping scar pain + receding station.'
    },
    masteryRule: 'Uterine Rupture (Prior C-Section/Pitocin!) = Sudden Ripping Pain + Cessation of Contractions + Loss of Fetal Station + Fetal Parts Easily Palpated + Shock → Stop Pitocin + Crash C-Section!'
  },
  {
    id: 'ob-em-04',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Immediately during rapid tumultuous membrane rupture and Stage 2 labor, a multipara suddenly <mark>gasps for air clutching her chest, turns deeply cyanotic, drops BP to 64/30 mmHg, arrests into severe hypoxia, and promptly develops diffuse oozing DIC bleeding from every IV puncture</mark>. What ultra-rare obstetric catastrophe occurred?',
    cues: 'Amniotic Fluid Embolism (AFE / Anaphylactoid Syndrome) | <mark>Sudden Dyspnea/Cyanosis + Shock Collapse + Fulminant DIC</mark>',
    options: [
      { key: 'A', text: 'Expected benign hyperventilation anxiety.' },
      { key: 'B', text: '<mark>Amniotic Fluid Embolism (AFE)</mark> triggering acute right heart/pulmonary collapse and fulminant DIC → initiate immediate <mark>high-flow O2/intubation, ACLS CPR/fluid/pressor cardiovascular rescue, emergency perimortem delivery if pregnant, and massive DIC transfusion</mark>.' },
      { key: 'C', text: 'Routine mild chorioamnionitis.' },
      { key: 'D', text: 'Mild transient epidural hypotension.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Amniotic fluid/fetal debris entering maternal uterine veins sparks violent <mark>anaphylactoid pulmonary vasospasm → sudden respiratory arrest/cyanosis → profound cardiogenic shock → rapid lethal DIC</mark> (cryoprecipitate/FFP/PRBCs + ACLS immediately!).',
    distractorAudit: {
      A: 'Fatal Miss: Cyanosis + BP 64/30 + DIC oozing is AFE cardiovascular/coagulation collapse.',
      B: 'Correct Recognition & Care: Airway/O2/ACLS + pressors + massive DIC blood product support.',
      C: 'No Fever Onset: AFE strikes abruptly with cardiopulmonary arrest and DIC without hours of infection fever.',
      D: 'Shock/DIC Scale Difference: Epidural block never triggers immediate cyanosis + fulminant DIC oozing.'
    },
    masteryRule: 'Sudden Labor/Delivery Dyspnea + Cyanosis + Hypotensive Arrest + Explosive DIC Oozing = Amniotic Fluid Embolism (AFE) → Intubate/ACLS + Massive DIC Transfusion!'
  },
  {
    id: 'ob-em-05',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-labor / intrapartum uterine condition</mark> represents an <mark>ABSOLUTE contraindication to vaginal VBAC (Trial of Labor After Cesarean)</mark> due to extreme scar rupture mortality?',
    cues: 'VBAC Eligibility | <mark>Classical Vertical High Scar vs Low-Transverse Scar</mark>',
    options: [
      { key: 'A', text: 'One single prior low-transverse Pfannenstiel uterine C-section scar.' },
      { key: 'B', text: '<mark>Prior Classical Vertical upper uterine C-section incision (or T-shaped uterine incision, prior uterine rupture, or ≥ 3 C-sections)</mark>.' },
      { key: 'C', text: 'Prior uncomplicated normal vaginal birth.' },
      { key: 'D', text: 'Vertex engaged cephalic fetus at 39 weeks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>low-transverse uterine scar</mark> sits in the quiet non-contractile lower segment (safe VBAC candidate!), whereas a <mark>classical vertical upper-segment scar</mark> cuts straight through heavy contractile fundus muscle and rips violently open during contractions!',
    distractorAudit: {
      A: 'Safe VBAC Candidate: Low-transverse ("bikini inside uterus too") supports safe TOLAC/VBAC when hospital OR stands ready.',
      B: 'Correct Contraindication: Note external bikini skin scar does NOT prove internal uterine scar direction—verify operative report!',
      C: 'Highest VBAC Success Factor: Prior vaginal delivery boosts VBAC safety.',
      D: 'Optimal Fetal Lie.'
    },
    masteryRule: 'VBAC Absolute Ban = Prior Classical VERTICAL Uterine Incision (Verify Internal Operative Note, Not Outer Skin Bikini Scar!) or Prior Uterine Rupture!'
  },
  {
    id: 'ob-em-06',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While waiting in labor triage with a <mark>38-week fetus known to be in Frank Breech presentation</mark>, the client’s membranes suddenly rupture at <mark>Station -3</mark>. Why does breech/transverse presentation paired with high floating ROM trigger heightened <mark>Cord Prolapse</mark> vigilance?',
    cues: 'Malpresentation + Pre-Engagement ROM | <mark>Unsealed Pelvic Inlet Gap</mark>',
    options: [
      { key: 'A', text: 'Breech buttocks seal the pelvic inlet tighter than an engaged bony vertex head.' },
      { key: 'B', text: '<mark>Irregular small fetal parts (footling/breech/shoulder) or high floating head fail to fill and plug the maternal pelvis cleanly, allowing umbilical cord loops to sweep straight out beside the baby when amniotic fluid gushes</mark>.' },
      { key: 'C', text: 'Breech infants never have umbilical cords.' },
      { key: 'D', text: 'Have the client immediately stand and bounce on a labor ball cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Footling breech, transverse lie, polyhydramnios, high station (-2/-3), and low-birth-weight prematurity leave open pelvic channels where amniotic rush floats cord downward; check FHR STAT on ROM and avoid walking unengaged moms.',
    distractorAudit: {
      A: 'Opposite Anatomy: Rounded engaged cephalic head plugs pelvis tightly; irregular feet/buttocks leave huge gaps.',
      B: 'Correct Risk Mechanism: Guides urgent FHR check + bedrest assessment post-ROM.',
      C: 'Nonsense Option.',
      D: 'Gravity Prolapse Trigger: Standing upright right after unengaged ROM washes cord out rapidly.'
    },
    masteryRule: 'Top Cord Prolapse Triggers = Footling Breech/Malpresentation, Polyhydramnios, High Station AROM, Twins/Prematurity → Immediate Bedside FHR + Inspect Introitus Post-ROM!'
  },
  {
    id: 'ob-em-07',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An obstetric client undergoing <mark>External Cephalic Version (ECV)</mark> at 37 weeks to rotate a stable breech fetus head-down asks what hospital preparations occur BEFORE and AFTER the physician turns the baby externally.',
    cues: 'External Cephalic Version (ECV) | <mark>Tocolytic Relaxant • Ultrasound • FHR/NST • RhoGAM</mark>',
    options: [
      { key: 'A', text: 'Perform calmly in a rural clinic without ultrasound or surgical C-section backup.' },
      { key: 'B', text: '<mark>Verify reactive NST, ultrasound clear previa/abruption/cord loops, give SubQ Terbutaline tocolytic to relax uterine muscle smoothly, keep emergency OR ready (placental abruption/cord entanglement risk!), monitor FHR continuously after, and give RhoGAM if Rh-negative</mark>.' },
      { key: 'C', text: 'Induce intense Pitocin contractions simultaneously to assist turning.' },
      { key: 'D', text: 'Omit RhoGAM forever in external abdominal versions.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'ECV gently turns breech → vertex under ultrasound using <mark>Terbutaline</mark> uterine relaxation in a facility with <mark>emergency C-section backup</mark> (mechanical turning can pull placenta or knot cord causing acute fetal distress!) + <mark>RhoGAM</mark> for Rh-neg mothers (microscopic fetal-maternal bleed!).',
    distractorAudit: {
      A: 'Fatal Neglect: ECV requires immediate C-section capability if bradycardia/abruption erupts.',
      B: 'Correct Protocol: Reactive NST + Terbutaline + Ultrasound + Post-ECV NST + RhoGAM.',
      C: 'Counterproductive Hazard: Contractions clamp baby stiffly preventing safe turning.',
      D: 'Sensitization Miss: Mechanical pressure leaks tiny fetal RBCs across placenta requiring RhoGAM!'
    },
    masteryRule: 'External Cephalic Version (37 Wk) = Reactive NST + Terbutaline Relaxant + Ultrasound + OR Standby + Post-ECV Monitoring + RhoGAM if Rh-!'
  },
  {
    id: 'ob-em-08',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following immediate birth of a 9-lb infant, strong manual cord pulling before placental detachment suddenly turns the <mark>uterus completely inside-out (smooth beefy red inverted mass protruding vaginally)</mark> while maternal BP plunges to <mark>62/34 mmHg</mark>. What emergency occurred and what is the nurse’s IMMEDIATE action?',
    cues: 'Acute Uterine Inversion | <mark>Protruding Beefy Red Vaginal Mass + Lost Fundus + Shock</mark>',
    options: [
      { key: 'A', text: 'Give high-dose IV Oxytocin immediately to squeeze the inverted uterus tighter outside.' },
      { key: 'B', text: '<mark>DO NOT give uterotonics yet and DO NOT forcibly peel attached placenta! Call STAT OB/OR help, infuse rapid massive IV fluids/blood via two large lines, administer uterine RELAXANT (Terbutaline/Nitroglycerin) while OB manually pushes inverted fundus cleanly back upward</mark>, THEN infuse Oxytocin to firm once repositioned!' },
      { key: 'C', text: 'Cut off the protruding red tissue firmly at bedside.' },
      { key: 'D', text: 'Wait 1 hour for uterus to turn back spontaneously.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Uterine inversion (caused by premature cord traction or vigorous fundal push on relaxed uterus) turns the uterus inside-out trapping severe vagal + hemorrhagic shock; <mark>giving Pitocin clamps the cervical ring tight trapping inversion outside!</mark> Relax cervix first so OB replaces uterus, THEN clamp down with Oxytocin!',
    distractorAudit: {
      A: 'Fatal Clamp Trap: Contracting cervix locks inverted uterus outside permanently!',
      B: 'Correct Rescue: Two huge IVs/shock fluids + stop uterotonics/give Nitro/Terbutaline until manual OB replacement → THEN Oxytocin.',
      C: 'Instant Fatal Murder: Protruding tissue is the mother’s uterus!',
      D: 'Exsanguination Shock: Dies rapidly without immediate manual restoration.'
    },
    masteryRule: 'Uterine Inversion (Absent Abdominal Fundus + Smooth Red Vaginal Mass + Shock) = Resuscitate Shock + Hold Oxytocin/Give Uterine Relaxant Until Replaced → THEN Pitocin!'
  },
  {
    id: 'ob-em-09',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A precipitous labor (<mark>< 3 hours total onset to delivery</mark>) progresses rapidly right inside the triage room as <mark>crowning begins and the doctor has NOT arrived yet</mark>. What is the nurse’s safest solo delivery priority?',
    cues: 'Precipitous Unattended Delivery | <mark>Gentle Head Control • Prevent Perineal Tear & Drop</mark>',
    options: [
      { key: 'A', text: 'Firmly hold the mother’s knees tight together to delay birth until doctor drives in.' },
      { key: 'B', text: '<mark>Remain calmly with mother calling STAT help, support the descending fetal head gently with sterile gloved fingertips controlling rapid "pop-out" explosion (preventing maternal perineal lacerations & newborn brain bleed!), coach panting during crowning, check neck cleanly for loose nuchal cord loop, dry/warm baby skin-to-skin, and await natural placental separation</mark>.' },
      { key: 'C', text: 'Perform an immediate midline scissors episiotomy independently.' },
      { key: 'D', text: 'Tug umbilical cord immediately to pull placenta out fast.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Holding maternal thighs shut kills baby via hypoxia/intracranial trauma; supporting head gently while mother pants through crowning prevents violent skull decompression tearing, check gently for umbilical nuchal cord around neck (slip over head or clamp/cut only if super tight!), and NEVER cut an episiotomy as an RN!',
    distractorAudit: {
      A: 'Fatal Brain/Cord Trauma: Never physically block crowning delivery!',
      B: 'Correct Safe Emergency Delivery: Calm gentle control + nuchal check + immediate dry warm airway care.',
      C: 'Scope & Bleed Violation: Nurses don’t cut surgical episiotomies.',
      D: 'Uterine Inversion Hazard: Let placenta separate naturally gently.'
    },
    masteryRule: 'Precipitous Birth (<3h) = NEVER Push Head Back or Hold Knees Shut! Support Crowning Head Gently + Coach Panting + Slip Loose Nuchal Cord + Dry/Warm Skin-to-Skin!'
  },
  {
    id: 'ob-em-10',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>maternal-fetal complication</mark> warrants strict screening after <mark>Premature Preterm Rupture of Membranes (PPROM at 30 weeks gestation)</mark> managed expectantly in hospital?',
    cues: 'PPROM Inpatient Surveillance | <mark>Chorioamnionitis • Cord Prolapse • Abruption • Preterm RDS</mark>',
    options: [
      { key: 'A', text: 'Give vigorous twice-daily routine digital vaginal exams to track cervical effacement.' },
      { key: 'B', text: '<mark>Prohibit routine digital vaginal exams (sterile speculum ONLY if needed to protect against infection!), monitor q4h temp/FHR tachycardia/uterine tenderness/foul discharge (chorioamnionitis!), give latency antibiotics (Ampicillin + Azithromycin) + Betamethasone + MgSO4 neuroprotection (<32 wks!)</mark>.' },
      { key: 'C', text: 'Encourage warm soaking tub baths twice daily.' },
      { key: 'D', text: 'Discharge home without measuring daily temperatures.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Broken membranes before 37 weeks open direct bacterial highway into amniotic fluid! NEVER put gloved fingers upward into cervix during PPROM (digital SVE rockets chorioamnionitis risk!), give latency antibiotics + Betamethasone + MgSO4 neuroprotection (<32w cerebral palsy protection!), and deliver promptly if fever/fetal tachycardia/abruption arise.',
    distractorAudit: {
      A: 'Direct Sepsis Contamination: Routine digital SVEs push vaginal bacteria directly into amniotic sac!',
      B: 'Correct Bundle: No digital SVEs + latency Abx + Betamethasone + MgSO4 neuroprotection (<32w) + q4h temp/FHR watch.',
      C: 'Ascending Bacteria Hazard: Tub bathing/tampons/sex strictly banned post-ROM.',
      D: 'Sepsis Oversight: Expectant PPROM stays hospitalized closely monitored.'
    },
    masteryRule: 'PPROM (<37 Wks Water Broken) = ZERO Routine Digital Vaginal Exams + Latency Abx + Betamethasone + MgSO4 (<32w Brain Protection) + Monitor Temp & Fetal Tachycardia!'
  },
  {
    id: 'ob-em-11',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During sudden <mark>fetal bradycardia (FHR 75 bpm lasting > 4 minutes)</mark> unresponsive to Pitocin shut-off, left-lateral turn, IV bolus, and O2, which bedside uterine relaxant may the OB order <mark>once STAT before OR</mark> if intense uterine tetany is choking placental blood flow?',
    cues: 'Refractory Tachysystole Rescue | <mark>Emergency Single-Dose SubQ Terbutaline</mark>',
    options: [
      { key: 'A', text: 'IV Methylergonovine 0.2 mg.' },
      { key: 'B', text: '<mark>Terbutaline 0.25 mg SubQ single rescue dose</mark> (beta-2 agonist relaxes uterine smooth muscle hyperstimulation within minutes while prepping urgent C-section).' },
      { key: 'C', text: 'Misoprostol 400 mcg rectally.' },
      { key: 'D', text: 'Extra Pitocin bolus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When uterine tetany/tachysystole crushes FHR despite stopping Pitocin and LION, a single emergency <mark>Terbutaline 0.25 mg SubQ</mark> turns off myometrial spasm temporarily to re-perfuse the baby en route to OR (never give uterotonics like Methergine/Misoprostol before birth!).',
    distractorAudit: {
      A: 'Fatal Tetanic Clamp: Methergine clamps uterus rock-hard killing baby instantly pre-delivery!',
      B: 'Correct Acute Tocolytic Rescue: Relaxes hypertonic contractions swiftly.',
      C: 'Squeezes Harder: Uterotonic misoprostol worsens bradycardia.',
      D: 'Fatal Hypoxia: Doubles contraction squeeze.'
    },
    masteryRule: 'Uterotonic Pre-Birth Rule = NEVER Give Methergine or Carboprost While Baby Is Still Inside Uterus! Terbutaline Relaxes Hyperstimulation!'
  },
  {
    id: 'ob-em-12',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-delivery cervical tear or placental implantation disaster</mark> creates massive risk of <mark>Placenta Accreta Spectrum</mark> requiring planned Cesarean-Hysterectomy standby blood protocols?',
    cues: 'Placenta Accreta Spectrum | <mark>Prior Multiple C-Sections + Anterior Placenta Previa</mark>',
    options: [
      { key: 'A', text: 'First pregnancy with healthy fundal posterior placenta.' },
      { key: 'B', text: '<mark>History of multiple prior Cesarean sections paired with current anterior Placenta Previa</mark> invading directly into/through uterine myometrium (<mark>Accreta / Increta / Percreta</mark>).' },
      { key: 'C', text: 'Mild Braxton Hicks at 34 weeks.' },
      { key: 'D', text: 'Isolated GBS vaginal carrier status.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Damaged uterine decidual scar tissue lets chorionic villi anchor directly into uterine muscle (<mark>Accreta</mark>) or bladder (<mark>Percreta</mark>); trying to pull it out causes lethal postpartum hemorrhage—must prep <mark>massive blood transfusion + planned Cesarean hysterectomy</mark> leaving placenta undisturbed!',
    distractorAudit: {
      A: 'Low Risk: Intact normal decidua separates cleanly.',
      B: 'Correct High-Risk Triad: Multiple C-sections + Previa = screen Accreta via MRI/ultrasound + massive transfusion.',
      C: 'Unrelated Contractions.',
      D: 'Unrelated Colonization.'
    },
    masteryRule: 'Prior C-Section(s) + Anterior Placenta Previa = High Risk for Placenta Accreta (Invasive Placenta → Never Force Separation; Massive Transfusion + C-Hysterectomy Prep!).'
  },
  {
    id: 'ob-em-13',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During <mark>rapid preterm birth (28 weeks, 1,100 g infant)</mark>, a fetal cord blood gas sample is drawn immediately post-delivery alongside <mark>gentle cord milking/delayed clamping if vigorous</mark>. Which umbilical cord <mark>artery/vein normal anatomy count</mark> flags congenital <mark>renal or cardiac anomalies</mark> if missing?',
    cues: 'Umbilical Cord Anatomy Check ("AVA") | <mark>2 Arteries + 1 Vein</mark>',
    options: [
      { key: 'A', text: '1 Artery + 2 Veins ("VAV") normal.' },
      { key: 'B', text: '<mark>Normal umbilical cord MUST show 3 vessels: 2 smaller thick-walled Arteries (carry deoxygenated waste away from fetus) + 1 large thin-walled Vein (carries oxygenated blood TO fetus — "AVA")</mark>; a <mark>2-vessel cord (Single Umbilical Artery)</mark> requires screening newborn kidneys and heart!' },
      { key: 'C', text: 'Four vessels always present.' },
      { key: 'D', text: 'Single umbilical artery never has clinical significance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>AVA = 2 Arteries, 1 Vein</mark> (note reverse of adult circulation: <mark>Umbilical VEIN carries O2-rich blood IN to baby; Umbilical ARTERIES carry waste OUT</mark>!). Counting only 2 vessels (SUA) links strongly to congenital renal, cardiac, or chromosomal trisomy defects!',
    distractorAudit: {
      A: 'Count/Type Reversed: Two arteries + one vein ("AVA") is normal.',
      B: 'Correct Assessment: 3 vessels ("AVA"); 2-vessel SUA prompts renal/cardiac screening.',
      C: 'Wrong Number: Always 3 normally.',
      D: 'Missed Screening Trigger: SUA alerts for kidney/heart ultrasound check.'
    },
    masteryRule: 'Umbilical Cord = "AVA" (2 Arteries OUT, 1 Vein Oxygen IN); 2-Vessel Cord (1 Artery + 1 Vein) → Screen Kidneys & Heart!'
  },
  {
    id: 'ob-em-14',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following vaginal birth of a term infant with <mark>severe Shoulder Dystocia</mark>, the newborn cries weakly and holds the <mark>right arm limp adducted tightly against the side, internally rotated with pronated forearm ("Waiter’s Tip" posture)</mark> and absent right-sided Moro reflex. What injury occurred and what protects healing?',
    cues: 'Birth Brachial Plexus Palsy | <mark>Erb-Duchenne ("Waiter’s Tip") + Immobilize Arm Gently</mark>',
    options: [
      { key: 'A', text: 'Immediate vigorous forceful overhead arm traction physical therapy on day 1.' },
      { key: 'B', text: '<mark>Erb-Duchenne brachial plexus palsy (C5–C6 stretch)</mark> — gently immobilize/pin infant’s shirt sleeve pinned softly across chest resting arm during week 1 to let nerve edema settle cleanly before gentle ROM starts, AND rule out fractured clavicle!' },
      { key: 'C', text: 'Total irreversible spinal cord transection.' },
      { key: 'D', text: 'Normal expected healthy flexed newborn posture.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Traction during shoulder dystocia stretches upper C5–C6 roots (<mark>Erb palsy "waiter’s tip"</mark>) or snaps the <mark>clavicle</mark>; initially rest/support arm lightly pinned to shirt against chest for 5–7 days while swelling drops, then perform gentle ROM (most recover spontaneously without surgery!).',
    distractorAudit: {
      A: 'Nerve Avulsion Hazard: Aggressive stretching day 1 worsens torn nerve edema.',
      B: 'Correct Care: Early protective immobilization → gradual gentle ROM + rule out clavicle crepitus.',
      C: 'Exaggerated Prognosis: Most mild/moderate stretch palsies recover well over weeks-to-months.',
      D: 'Abnormal Asymmetry: Healthy newborns keep both arms flexed symmetrically up near chin.'
    },
    masteryRule: 'Post-Dystocia Limp Internally Rotated Arm ("Waiter’s Tip") + Asymmetric Moro = Erb’s Palsy (C5–C6) → Rest Gently / Check Clavicle Fracture (Greenstick Lump/Crepitus)!'
  },
  {
    id: 'ob-em-15',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which intrapartum amniotic fluid diagnostic test quickly verifies <mark>True Rupture of Membranes (ROM)</mark> vs. urinary incontinence leak using a sterile vaginal speculum swab?',
    cues: 'Amniotic ROM Confirm Tests | <mark>Nitrazine Blue + Ferning Crystallization</mark>',
    options: [
      { key: 'A', text: 'Nitrazine pH paper stays bright yellow-amber (acidic pH 4.5).' },
      { key: 'B', text: '<mark>Nitrazine paper turns deep DARK BLUE (alkaline amniotic pH 7.0–7.5 vs acidic vaginal 4.5)</mark> AND dried slide exhibits <mark>microscopic palm-leaf FERNING arborization pattern</mark> (avoid testing bloody/semen streaks that fake blue!).' },
      { key: 'C', text: 'Ferning proves maternal bladder incontinence.' },
      { key: 'D', text: 'Urinalysis leukocytes prove rupture.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>Blue = Amniotic Fluid (Alkaline 7.0–7.5!)</mark>; acidic vaginal secretions/urine keep Nitrazine yellow! Confirm further via <mark>Ferning test</mark> (sodium chloride drying in delicate fern crystals) or AmniSure protein strip—warning blood, semen, or bacterial vaginosis create false Nitrazine blue!',
    distractorAudit: {
      A: 'Intact Membranes: Yellow pH 4.5–5.5 = vaginal discharge or acidic urine.',
      B: 'Correct Confirmation: Alkaline Dark Blue + Microscopic Ferning crystals.',
      C: 'Wrong Fluid: Urine does not fern cleanly like amniotic fluid.',
      D: 'UTI Screen Only.'
    },
    masteryRule: 'Confirm ROM = Nitrazine Dark BLUE (Alkaline 7.0–7.5!) + Ferning Pattern Under Microscope (Watch False Blue From Blood/Semen!).'
  },
  {
    id: 'ob-em-16',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A laboring client at 39 weeks experiences sudden severe <mark>Umbilical Cord Prolapse</mark>. While one nurse continuously holds fingers inside the vagina lifting baby’s head off the cord en route to the OR, which maternal bed posture maximizes gravity relief off the pelvis?',
    cues: 'Prolapsed Cord Optimal Positioning | <mark>Gravity Unloads Presenting Head</mark>',
    options: [
      { key: 'A', text: 'Upright High-Fowler sitting at 90°.' },
      { key: 'B', text: '<mark>Modified Knee-Chest position (hips elevated high, chest down) OR steep Trendelenburg (head down, pelvis lifted) / exaggerated Sims lateral with hips elevated on pillows</mark>.' },
      { key: 'C', text: 'Squatting deeply upright over birth stool.' },
      { key: 'D', text: 'Sitting cross-legged flat.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Elevating the maternal pelvis higher than her chest (<mark>Knee-Chest or steep Trendelenburg</mark>) uses gravity to slide the baby backward off the crushed cord while the nurse’s sterile hand supports the presenting part manually!',
    distractorAudit: {
      A: 'Crushes Cord Downward: Upright gravity slams fetal skull straight onto cord.',
      B: 'Correct Gravity Relief: Knee-chest / Trendelenburg pulls baby cephalad safely.',
      C: 'Squatting Suffocation: Gravely compresses cord.',
      D: 'Fails Gravity Relief.'
    },
    masteryRule: 'Cord Prolapse Positioning = Knee-Chest or Steep Trendelenburg (Pelvis HIGHER Than Chest!) While Hand Lifts Head Inside Vagina Until Birth!'
  },
  {
    id: 'ob-em-17',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During <mark>Preterm Labor (< 34 wks)</mark> before membranes rupture, a client receives a <mark>4 g loading + 2 g/hr IV Magnesium Sulfate infusion</mark> explicitly ordered right as preterm birth appears inevitable. What distinct protective benefit does Magnesium Sulfate confer on a preterm infant <mark>< 32 weeks</mark> besides temporary contraction slowing?',
    cues: 'Preterm Infant MgSO4 Benefit | <mark>Fetal Neuroprotection Against Cerebral Palsy</mark>',
    options: [
      { key: 'A', text: 'Accelerates alveolar surfactant production directly identically to Betamethasone.' },
      { key: 'B', text: '<mark>Fetal Neuroprotection — reduces risk and severity of intraventricular hemorrhage and Cerebral Palsy in preterm deliveries < 32 weeks</mark>!' },
      { key: 'C', text: 'Cures newborn ABO jaundice permanently.' },
      { key: 'D', text: 'Boosts maternal labor speed cleanly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the THREE famous obstetric uses of IV Magnesium Sulfate cleanly: 1) <mark>Preeclampsia/Eclampsia seizure prevention</mark>, 2) Short-term <mark>tocolysis</mark>, and 3) <mark>Fetal Neuroprotection (< 32 wks) cutting Cerebral Palsy risk</mark> (while still watching neonatal hypotonia/apnea briefly post-birth!).',
    distractorAudit: {
      A: 'Betamethasone Trap: Surfactant maturity comes from antenatal corticosteroids.',
      B: 'Correct Evidence-Based Indication: Standard neuroprotection bundle < 32 weeks.',
      C: 'Wrong Mechanism: Phototherapy treats hyperbilirubinemia.',
      D: 'Opposite Effect: MgSO4 relaxes smooth muscle contractions!'
    },
    masteryRule: '3 OB Roles of IV MgSO4 = 1) Stop Eclamptic Seizures (4–7 mEq/L Target), 2) Short Preterm Tocolysis, 3) Fetal Neuroprotection (< 32 Wks Prevents Cerebral Palsy!) — Watch Mom/Baby Hypotonia!'
  },
  {
    id: 'ob-em-18',
    domains: ['ob-emergencies'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which rapid emergency indicator confirms that an obstetric team’s <mark>Shoulder Dystocia or Cord Prolapse rescue</mark> succeeded safely upon emergency birth?',
    cues: 'Post-OB Emergency Neonatal/Maternal Audit | <mark>APGAR • Blood Gas • Intact Tone</mark>',
    options: [
      { key: 'A', text: 'Newborn transitions with 5-minute <mark>APGAR ≥ 7–9, strong heart rate > 100, symmetrical limb/clavicle movement, warm pink core</mark>, and mother has <mark>firm midline uterus with normal blood loss < 500 mL</mark>.' },
      { key: 'B', text: 'APGAR 2 at 5 minutes with boggy maternal fundus soaking 3 chux.' },
      { key: 'C', text: 'Asymmetric silent lung sounds and cord pH 6.85.' },
      { key: 'D', text: 'Ongoing maternal BP 70/40 post-placenta.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Normal APGAR ≥ 7, symmetrical neuro exam, non-acidotic cord gas, firm maternal uterus, and stable hemodynamics confirm both mother and newborn survived cleanly without permanent injury.',
    distractorAudit: {
      A: 'Correct Outcome.',
      B: 'Resuscitation/PPH Emergency: Requires NICU PPV & maternal PPH management.',
      C: 'Severe Acidemia/Trauma.',
      D: 'Shock Unresolved.'
    },
    masteryRule: 'Emergency Birth Outcome Success = 5-Min APGAR ≥ 7 + Symmetric Neuro/Clavicles + Firm Midline Fundus + Maternal Stable Vitals.'
  },
  {
    id: 'ob-em-19',
    domains: ['ob-emergencies'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting a busy L&D unit’s emergency readiness, which <mark>immediate nursing interventions</mark> apply during confirmed <mark>Umbilical Cord Prolapse</mark>? (Select all that apply.)',
    cues: 'Prolapsed Cord Checklist | <mark>Keep Cord Moist • Elevate Head • Never Reposition Cord Inside</mark>',
    options: [
      { key: 'A', text: 'Insert sterile gloved fingers into vagina to <mark>hold fetal presenting part continuously UP off the compressed cord</mark> until surgical extraction.' },
      { key: 'B', text: 'Place mother into <mark>Knee-Chest, exaggerated Sims with hip pillows, or Trendelenburg position</mark> and apply <mark>8–10 L/min O2 mask</mark>.' },
      { key: 'C', text: '<mark>STOP IV Oxytocin</mark> immediately and summon emergency OR Cesarean team STAT.' },
      { key: 'D', text: 'Wrap any cord exposed externally outside the body lightly in <mark>sterile warm normal saline-soaked gauze</mark> (prevents drying/arterial vasospasm).' },
      { key: 'E', text: 'Gently tuck exposed umbilical cord loop all the way back up past the fetal head inside the uterus.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Holding presenting part upward + Trendelenburg/knee-chest + 10 L O2 + stopping Pitocin + warm moist saline dressing preserve umbilical blood flow until OR extraction; pushing cord manually back in causes instant fatal vessel spasm!',
    distractorAudit: {
      A: 'Correct Primary Lifesaver.',
      B: 'Correct Gravity & Oxygenation.',
      C: 'Correct Contraction Stop + Crash OR.',
      D: 'Correct Cord Care: Moist warm sterile NS prevents vasospastic drying.',
      E: 'Fatal Mistake: NEVER manually reinsert prolapsed cord.'
    },
    masteryRule: 'Prolapsed Cord = Sterile Hand Inside Holding Head Up + Knee-Chest/Trendelenburg + Stop Pitocin + O2 + Warm Moist NS Gauze on Exposed Cord!'
  },
  {
    id: 'ob-em-20',
    domains: ['ob-emergencies'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing <mark>Placental Abruption</mark> vs. <mark>Uterine Rupture</mark> vs. <mark>Placenta Previa</mark>, select ALL accurate clinical features distinguishing <mark>Uterine Rupture</mark>! (Select all that apply.)',
    cues: 'Uterine Rupture Recognition | <mark>Scar + Sudden Ripping + Lost Station + FHR Crash</mark>',
    options: [
      { key: 'A', text: 'Strong risk factor of <mark>prior Cesarean scar / uterine surgery</mark> paired with Oxytocin augmentation.' },
      { key: 'B', text: '<mark>Sudden sharp tearing abdominal sensation followed by abrupt cessation of labor contractions</mark>.' },
      { key: 'C', text: '<mark>Loss of fetal station</mark> (presenting head moves UPWARD) and palpation of fetal limbs easily under maternal abdominal wall.' },
      { key: 'D', text: 'Profound sudden fetal bradycardia/loss of FHR tones and rapid maternal hypovolemic shock.' },
      { key: 'E', text: 'Completely painless bright red vaginal spotting with soft relaxed uterus and intact normal contractions.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Prior scar tearing drops intrauterine pressure instantly (halting contractions!), shoots fetus into peritoneal cavity (loss of station + palpable body parts), and triggers sudden fetal distress + shock.',
    distractorAudit: {
      A: 'Correct Predisposition.',
      B: 'Correct Classic Clue: Tearing + contractions abruptly vanish.',
      C: 'Correct Signature Clue: Station jumps UPWARD + baby parts palpable subcutaneously.',
      D: 'Correct Shock Threat.',
      E: 'Previa Trap: Painless bright red + soft intact uterus = Previa.'
    },
    masteryRule: 'Uterine Rupture vs Abruption: Abruption = Board-Like RIGID Hypertonic Painful Uterus; Rupture = Painful Tear Then Contractions STOP & Baby Floats Upward (Lost Station)!'
  },
  {
    id: 'ob-em-21',
    domains: ['ob-emergencies'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which immediate steps prepare safely for <mark>Shoulder Dystocia</mark> delivery and post-delivery newborn-maternal safety? (Select all that apply.)',
    cues: 'Shoulder Dystocia Team Sequence | <mark>HELPERR Mnemonic</mark>',
    options: [
      { key: 'A', text: 'Call immediately for additional OB, anesthesia, and <mark>NICU pediatric resuscitation team</mark> + document exact time head delivered vs shoulders!' },
      { key: 'B', text: 'Coach mother to STOP pushing temporarily while dropping HOB flat and performing <mark>McRoberts maneuver (knees tightly to abdomen/chest)</mark>.' },
      { key: 'C', text: 'Apply firm steady oblique <mark>suprapubic pressure just ABOVE the pubic bone</mark> (pushing anterior shoulder downward under symphysis).' },
      { key: 'D', text: 'Assess mother afterward for heavy <mark>postpartum hemorrhage atony & deep cervical/vaginal tears</mark> AND screen baby for fractured clavicle/Erb palsy.' },
      { key: 'E', text: 'Apply forceful heavy downward pressure directly on the top uterine fundus.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Stop pushing briefly + McRoberts hyperflexion + Suprapubic pressure (NEVER fundal pressure!) + NICU standby + post-birth mother PPH & newborn clavicle/Moro checks follow ACOG HELPERR safety strictly.',
    distractorAudit: {
      A: 'Correct Communication & Timestamp: Head-to-body time tracks neonatal hypoxia risk.',
      B: 'Correct Positioning.',
      C: 'Correct Suprapubic Angle.',
      D: 'Correct Post-Dystocia Audit: Shoulder dystocia doubles PPH risk & neonatal orthopedic/nerve injury!',
      E: 'Strictly Forbidden: Fundal pressure jams shoulder fatally.'
    },
    masteryRule: 'Shoulder Dystocia = Call Help/NICU + McRoberts (Knees to Ears) + Suprapubic Pressure (NEVER Fundal!) + Watch Postpartum Hemorrhage & Newborn Clavicle/Erb Palsy!'
  },
  {
    id: 'ob-em-22',
    domains: ['ob-emergencies'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which hospitalized clients represent urgent <mark>Obstetric Hemorrhage & Sepsis emergencies</mark> requiring immediate STAT escalation? (Select all that apply.)',
    cues: 'OB Emergency Recognition | <mark>Compare High-Risk Triggers</mark>',
    options: [
      { key: 'A', text: 'Laboring woman with 20h ROM developing <mark>temp 38.4°C, maternal HR 122, fetal baseline tachycardia 174 bpm, and foul amniotic odor</mark>.' },
      { key: 'B', text: 'Post-abruption client soaking pad rapidly with <mark>non-clotting watery bright blood oozing continuously from IV sites</mark>.' },
      { key: 'C', text: 'Preeclamptic mother developing <mark>slurred confusion, RUQ pain, and BP 192/118 mmHg</mark>.' },
      { key: 'D', text: 'Laboring client at 6 cm showing baseline FHR 138, moderate variability, and three accelerations.' },
      { key: 'E', text: 'Immediate postpartum mother with <mark>no palpable abdominal fundus and smooth bleeding red inverted mass</mark> protruding externally.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Chorioamnionitis (fever + dual tachycardia + foul fluid), post-abruption non-clotting DIC, severe preeclampsia stroke/HELLP cues, and uterine inversion are all immediate OB life threats.',
    distractorAudit: {
      A: 'Correct Chorioamnionitis Emergency.',
      B: 'Correct DIC Emergency.',
      C: 'Correct Stroke/HELLP Emergency.',
      D: 'Normal Category I Strip: Calm routine care.',
      E: 'Correct Uterine Inversion Emergency.'
    },
    masteryRule: 'Four Top OB L&D Alarms = Chorioamnionitis (Fever+FHR>160), Abruption/DIC, Severe Preeclampsia/HELLP (BP 160/110 + RUQ/Headache), Uterine Inversion!'
  },
  {
    id: 'ob-em-23',
    domains: ['ob-emergencies'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-delivery placental abnormalities</mark> predispose a mother to catastrophic Stage 3/4 <mark>retained placenta or acute postpartum hemorrhage</mark>? (Select all that apply.)',
    cues: 'Placental Hemorrhage Risks | <mark>Accreta • Succenturiate Lobe • Polyhydramnios Overstretch</mark>',
    options: [
      { key: 'A', text: '<mark>Overdistended uterine fibers</mark> from multifetal twins, severe polyhydramnios, or macrosomic infant (> 4,000 g).' },
      { key: 'B', text: '<mark>Prolonged oxytocin induction / precipitous labor exhaustion</mark> fatiguing uterine smooth muscle recoil.' },
      { key: 'C', text: 'Missing torn <mark>succenturiate accessory lobe / ragged membranes</mark> noticed during nurse/MD inspection of delivered placenta.' },
      { key: 'D', text: 'High parity (Grand Multipara ≥ 5 births) losing myometrial muscle tone.' },
      { key: 'E', text: 'Intact complete shiny placental cotyledons cleanly delivered within 10 minutes.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Think of the <strong>"4 Ts" of Postpartum Hemorrhage</strong>: <mark>Tone (overstretch/exhausted/grand multipara/MgSO4), Tissue (retained placental fragments!), Trauma (lacerations/hematomas), Thrombin (DIC/HELLP)</mark>!',
    distractorAudit: {
      A: 'Correct Tone Risk: Stretched muscle fails to clamp uterine arteries shut.',
      B: 'Correct Tone Risk: Exhausted/oxytocin-desensitized muscle turns boggy.',
      C: 'Correct Tissue Risk: Retained lobe props uterus open preventing arterial clamping (needs D&C/manual sweep!).',
      D: 'Correct Tone Risk: Scarred/multipara myometrium.',
      E: 'Low Risk: Clean complete placenta delivery.'
    },
    masteryRule: 'PPH "4 Ts" = Tone (#1 Most Common! Overstretch/Exhausted/Full Bladder), Tissue (Retained Placenta), Trauma (Tears/Hematoma!), Thrombin (DIC)!'
  },

  // ==================== DOMAIN 32: ob-postpartum (18 Single + 5 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'ob-pp-01',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Two hours after vaginal delivery, the postpartum nurse checks the mother’s belly and finds the <mark>uterine fundus boggy soft, high above the umbilicus (U+2), and shifted noticeably to the RIGHT side</mark>, with pooling bright red clots soaking the pad. What are the nurse’s <mark>FIRST TWO prioritized bedside actions in exact order</mark>?',
    cues: 'Postpartum Hemorrhage #1 Cause | <mark>Boggy High Right-Shifted Fundus</mark>',
    options: [
      { key: 'A', text: 'Leave the bedside immediately to bring an oral ibuprofen pill.' },
      { key: 'B', text: '<mark>Perform IMMEDIATE firm circular fundal massage (supporting lower uterine segment cleanly with opposite hand above pubis!) UNTIL firm, THEN have client empty her full bladder immediately (or straight cath if unable)!</mark>' },
      { key: 'C', text: 'Give oral carboprost and lay flat without touching the fundus.' },
      { key: 'D', text: 'Wait 1 hour to see if uterus contracts on its own.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>boggy uterus shifted up and to the right</mark> proves two classic PPH drivers simultaneously: #1 <mark>Uterine Atony</mark> (fix INSTANTLY with two-handed <mark>fundal massage</mark> anchoring lower uterus at symphysis so it never inverts!) + #2 <mark>Full Distended Bladder</mark> pushing uterus aside so muscles can’t clamp bleeding vessels (void/straight cath next!).',
    distractorAudit: {
      A: 'Exsanguination Neglect: Never leave a bleeding boggy uterus unattended!',
      B: 'Correct Exact Priority: 1) Massage boggy fundus firmly w/ suprapubic anchor + call help/run Oxytocin, 2) Empty obstructing full bladder!',
      C: 'Wrong Sequence & Contraindication Risk: Mechanical massage + bladder emptying act faster and precede uterotonic checks.',
      D: 'Fatal Shock Delay: Postpartum hemorrhage loses 500–1,000+ mL in minutes.'
    },
    masteryRule: 'Boggy High Right-Displaced Fundus = 1) Two-Handed Fundal Massage (Anchor Lower Segment Above Pubis!), 2) Empty Bladder Immediately (Void/Cath), 3) Infuse Oxytocin/Uterotonics + Weigh Pads!'
  },
  {
    id: 'ob-pp-02',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A postpartum client with a medical history of <mark>severe gestational preeclampsia (BP 164/102 mmHg) AND chronic moderate persistent asthma</mark> develops refractory boggy uterine atony hemorrhage unresponsive to initial <mark>IV Oxytocin (Pitocin)</mark>. Looking at backup uterotonic meds (<mark>Methylergonovine, Carboprost, Misoprostol</mark>), which uterotonic can the nurse give <mark>SAFELY</mark>?',
    cues: 'Uterotonic Contraindication Safety Matrix | <mark>HTN Bans Methergine • Asthma Bans Carboprost</mark>',
    options: [
      { key: 'A', text: 'Methylergonovine (Methergine) 0.2 mg IM.' },
      { key: 'B', text: '<mark>Misoprostol (Cytotec) 800–1,000 mcg rectally/sublingually (+/- Tranexamic Acid IV)</mark> — avoiding Methergine (fatal HTN stroke!) AND avoiding Carboprost (fatal asthma bronchospasm!).' },
      { key: 'C', text: 'Carboprost Tromethamine (Hemabate) 250 mcg IM.' },
      { key: 'D', text: 'IV Magnesium Sulfate bolus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This is a TOP-TESTED board matrix! Match contraindications cleanly: <mark>Methylergonovine (Methergine) = CONTRAINDICATED in Hypertension/Preeclampsia</mark> (causes fatal vasoconstrictive stroke!); <mark>Carboprost (Hemabate PGF2alpha) = CONTRAINDICATED in Asthma</mark> (causes violent bronchospasm + intense diarrhea!); leaving <mark>Misoprostol (Cytotec) + IV Tranexamic Acid (TXA)</mark> cleanly safe for BOTH HTN and Asthma!',
    distractorAudit: {
      A: 'Stroke Fatality: Methergine causes extreme arterial spasm in BP 164/102 preeclampsia!',
      B: 'Correct Safe Selection: Misoprostol (+ IV TXA within 3h) clamps bleeding without spiking BP or triggering bronchospasm.',
      C: 'Suffocation Hazard: Carboprost triggers severe asthmatic bronchospasm.',
      D: 'Opposite Effect: Magnesium RELAXES the uterus, worsening postpartum atony hemorrhage!'
    },
    masteryRule: 'Postpartum Uterotonic Bans = Methylergonovine (Methergine) → BAN in HTN/Preeclampsia; Carboprost (Hemabate) → BAN in Asthma (Watch Diarrhea); Misoprostol (Cytotec) + TXA → Safe for Both!'
  },
  {
    id: 'ob-pp-03',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Four hours post-vaginal delivery, a mother’s uterine fundus feels <mark>rock-hard and midline at U/0 (umbilicus)</mark>, yet bright red <mark>trickling blood continues pouring steadily from the vagina</mark>, and her heart rate is climbing to <mark>122 bpm</mark>. What concealed PPH source must the nurse suspect immediately?',
    cues: 'PPH With FIRM Midline Fundus | <mark>Trauma: Vaginal/Cervical Laceration or Retained Fragment</mark>',
    options: [
      { key: 'A', text: 'Uterine atony (needs fundal massage harder).' },
      { key: 'B', text: '<mark>Unrepaired deep cervical, vaginal, or perineal laceration ("Trauma") OR perineal hematoma</mark> — inspect perineum/notify OB STAT for surgical suture repair while supporting IV fluids/type & cross.' },
      { key: 'C', text: 'Normal expected lochia serosa flow.' },
      { key: 'D', text: 'Complete uterine inversion.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When the uterus feels <mark>FIRM and midline</mark> YET bright arterial red bleeding streams steadily or intense rectal pressure pain spikes, <mark>uterine atony is NOT the culprit</mark>! Look immediately for <mark>deep cervical/vaginal lacerations</mark> or an expanding purple <mark>vulvar/vaginal hematoma</mark>!',
    distractorAudit: {
      A: 'Wrong Cause: Atony feels soft/boggy; this uterus is rock-hard firm!',
      B: 'Correct Recognition: Firm fundus + steady bright red bleeding = Cervical/Vaginal Laceration ("Trauma") needing OB sutures!',
      C: 'Shock Hazard: Steady bright trickling + HR 122 bpm is active hemorrhage.',
      D: 'Fundus Missing Trap: Uterine inversion loses abdominal fundus completely.'
    },
    masteryRule: 'Boggy Soft Fundus + Dark Clots = Atony (Massage!); FIRM Midline Fundus + Steady Bright Red Trickle = Cervical/Vaginal Laceration (Call OB to Suture!)!'
  },
  {
    id: 'ob-pp-04',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A postpartum mother 8 hours after an uncomplicated delivery with a small episiotomy reports <mark>agonizing unrelieved throbbing perineal/rectal pressure ("feels like my bottom is splitting open despite Percocet")</mark>, vital signs show <mark>BP 88/54, HR 124</mark>, while her pad shows minimal bleeding and fundus is firm midline. What hidden complication demands raising the sheets immediately?',
    cues: 'Hidden OB Trauma | <mark>Excruciating Perineal/Rectal Pressure + Shock With Clean Pad</mark>',
    options: [
      { key: 'A', text: 'Simple normal mild uterine afterpains.' },
      { key: 'B', text: '<mark>Expanding concealed Vulvar or Vaginal Hematoma</mark> (deep bluish-purple tense bulging mass trapping 500+ mL blood beneath intact skin) — apply ice initially, measure, prep IV fluids, and call OB for surgical evacuation/ligation.' },
      { key: 'C', text: 'Expected minor episiotomy itch.' },
      { key: 'D', text: 'Acute urinary tract infection.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Deep concealed <mark>pelvic/vulvar hematomas</mark> trap massive internal blood behind stretched fascia, producing <mark>severe sharp rectal-pressure pain unresponsive to narcotics + falling BP / tachycardia</mark> while the external peripad looks deceptively clean!',
    distractorAudit: {
      A: 'Fatal Miss: Normal afterpains feel crampy during nursing, never crushing rectal pressure dropping BP to 88/54.',
      B: 'Correct Diagnosis: Inspect perineum directly anytime severe rectal pressure + tachycardia strikes post-birth!',
      C: 'Wrong Severity: Severe pain + shock.',
      D: 'Symptom Mismatch.'
    },
    masteryRule: 'Severe Unrelieved Perineal/Rectal Pressure + Tachycardia/Low BP Despite Firm Fundus & Minimal Pad Blood = Concealed Vulvar/Vaginal Hematoma → Inspect Immediately & Call OB!'
  },
  {
    id: 'ob-pp-05',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Checking expected daily <mark>lochia progression and uterine involution (BUBBLE-HE)</mark> on postpartum Day 5, which finding indicates abnormal <mark>subinvolution / retained placenta or Endometritis infection</mark> requiring immediate OB intervention?',
    cues: 'Normal Involution & Lochia Audit | <mark>Day 5 Expect Serosa @ U-5; Foul Odor or Re-Bleeding Red</mark>',
    options: [
      { key: 'A', text: 'Day 5 fundus firm midline 5 cm below umbilicus with brownish-pink lochia serosa.' },
      { key: 'B', text: '<mark>Fever 38.6°C, tachycardia, persistent boggy tender high uterus (still at umbilicus on Day 5!), and foul-smelling profuse bright red/purulent lochia</mark>.' },
      { key: 'C', text: 'Mild uterine cramping ("afterpains") strictly while breastfeeding newborn.' },
      { key: 'D', text: 'Transition from pink-brown serosa at Day 4–10 toward pale creamy alba by Day 14.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Postpartum fundus descends smoothly <mark>~1 cm (1 fingerbreadth) per day</mark> (by Day 10–14 non-palpable behind symphysis!) and lochia clears <mark>Rubra (Days 1–3) → Serosa (Days 4–10 pink/brown) → Alba (Days 11–6w white/yellow)</mark>. Foul smell + tender high uterus + fever = <mark>Endometritis / Retained tissue</mark>!',
    distractorAudit: {
      A: 'Normal Day 5 Finding: Descended 5 fingerbreadths w/ normal serosa.',
      B: 'Correct Abnormal Red Flags: Subinvolution + foul odor + tender boggy fundus + fever = Endometritis / Retained Placenta (IV Gentamicin + Clindamycin + D&C check!).',
      C: 'Normal Oxytocin Reflex: Breastfeeding triggers endogenous oxytocin contractions shrinking uterus (especially multiparas!).',
      D: 'Normal Progression: Alba phase arrives cleanly.'
    },
    masteryRule: 'Involution = -1 cm/Day (Non-Palpable ~Day 10–14); Lochia = Rubra (1–3d) → Serosa (4–10d) → Alba (11d–6w); Foul Smell / Tender High Uterus / Fever = Endometritis!'
  },
  {
    id: 'ob-pp-06',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspecting the breasts of two postpartum mothers on Day 5: Mother 1 (formula-feeding) has firm swollen tender warm breasts symmetrically (<mark>physiological engorgement</mark>); Mother 2 (breastfeeding) has a <mark>localized hot red tender wedge-shaped lump in her left breast accompanied by flu-like chills, malaise, and fever 39.0°C</mark>. How should Mother 2 be managed?',
    cues: 'Engorgement vs Bacterial Mastitis | <mark>Unilateral Red Wedge + Fever 39°C + Flu Aches</mark>',
    options: [
      { key: 'A', text: 'Tell Mother 2 to stop breastfeeding/pumping the affected breast completely so bacteria heal.' },
      { key: 'B', text: '<mark>Treat Mother 2 for Acute Bacterial Mastitis: start prescribed oral antibiotics (Dicloxacillin / Cephalexin), apply warm wet compresses before feeding, and CONTINUE frequent breastfeeding/pumping (starting affected side or emptying BOTH breasts completely every 2–3h so stagnant milk abscess doesn’t form!)</mark>.' },
      { key: 'C', text: 'Have Mother 1 pump breasts vigorously daily to relieve non-breastfeeding engorgement.' },
      { key: 'D', text: 'Bind Mother 2’s red breast tightly flat with ace wraps and avoid antibiotics.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the huge contrast cleanly: <mark>Non-breastfeeding engorgement</mark> gets <mark>cold ice packs/cabbage leaves, snug supportive bra, and ZERO stimulation/pumping</mark> (pumping signals MORE milk!). Conversely, <mark>Mastitis (unilateral hot red wedge + 39°C fever/flu aches)</mark> needs <mark>antibiotics + warm moist packs + CONTINUED frequent emptying/breastfeeding</mark> (safe for baby unless frank pus/abscess drains—keep empty to prevent abscess!).',
    distractorAudit: {
      A: 'Abscess Disaster: Stopping nursing during mastitis leaves infected stagnant milk clotting into a surgical abscess!',
      B: 'Correct Mastitis Care: Antibiotics + heat + keep breast emptied continuously + check infant latch.',
      C: 'Stimulation Error: Non-nursing engorged mothers must NEVER pump or stimulate warm water on breasts!',
      D: 'Worsens Infection: Abscess emergency requires antibiotics + emptying.'
    },
    masteryRule: 'Engorgement (Formula Mom) = Snug Bra + Cold Packs + NO Warmth/Pumping; Mastitis (Unilateral Red Wedge + 39°C Fever) = Antibiotics + Warmth + KEEP BREASTFEEDING/PUMPING Frequent!'
  },
  {
    id: 'ob-pp-07',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing <mark>Postpartum Blues</mark> vs. <mark>Postpartum Depression</mark> vs. <mark>Postpartum Psychosis</mark> during a Day-10 home health call, a new mother whispers flatly, <mark>"The baby is possessed by dark spirits whispering at me through the wall, and I want to drown both of us tonight to be safe."</mark> What is the IMMEDIATE action?',
    cues: 'Postpartum Psychiatric Emergency | <mark>Hallucinations/Delusions + Harm Thoughts</mark>',
    options: [
      { key: 'A', text: 'Reassure mother gently that tearful "baby blues" are totally normal for 2 weeks and recheck at 6-week clinic.' },
      { key: 'B', text: '<mark>Recognize acute Postpartum Psychosis (true psychiatric & infanticide/suicide emergency!)</mark> — ensure <mark>100% immediate supervision separating infant safely, NEVER leave mother alone, and coordinate immediate emergency psychiatric hospitalization/911 STAT</mark>.' },
      { key: 'C', text: 'Suggest chamomile tea and warm bath tonight alone with infant.' },
      { key: 'D', text: 'Advise sleeping 12 hours uninterrupted leaving baby beside her alone.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know all three clearly: <mark>Baby Blues</mark> = mild teariness/mood swings Days 2–14 resolving cleanly on own; <mark>Postpartum Depression (PPD)</mark> = severe persistent >2 wks sadness/insomnia/worthlessness/inability to bond; <mark>Postpartum Psychosis</mark> = rapid hallucinations/delusions/paranoia commanding harm → <mark>emergency inpatient 911/safety separation STAT</mark>!',
    distractorAudit: {
      A: 'Fatal Neglect: Hallucinations + drowning statements = infanticide emergency, NEVER benign baby blues!',
      B: 'Correct Crisis Rescue: Ensure immediate infant & maternal physical safety + urgent psychiatric inpatient admission.',
      C: 'Fatal Exposure.',
      D: 'Fatal Tragedy Risk.'
    },
    masteryRule: 'Baby Blues (Days 2–14 Self-Limiting) vs PPD (> 2 Wks Depressed Worthlessness → Antidepressants/Therapy) vs Postpartum Psychosis (Hallucinations/Command Infanticide → Emergency Psychiatric Hold & Separate Baby STAT!).'
  },
  {
    id: 'ob-pp-08',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following vaginal birth, an <mark>Rh-negative mother (Indirect Coombs negative)</mark> delivers an <mark>Rh-positive infant (Direct Coombs negative)</mark>. Within how many hours MUST the nurse inject <mark>300 mcg IM RhoGAM</mark> into the mother’s deltoid muscle?',
    cues: 'Postpartum RhoGAM Protocol | <mark>Mom Rh- / Baby Rh+ → Within 72 Hours</mark>',
    options: [
      { key: 'A', text: 'Give directly into the newborn’s thigh within 6 hours.' },
      { key: 'B', text: '<mark>Administer IM to the MOTHER within 72 hours postpartum</mark> (verify Kleihauer-Betke dose if large feto-maternal hemorrhage suspected)!' },
      { key: 'C', text: 'Wait comfortably until 6-week postpartum pelvic visit.' },
      { key: 'D', text: 'Omit because mother received a prenatal dose at 28 weeks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prenatal 28-week RhoGAM clears after ~12 weeks; birth itself causes maximal placental fetal RBC mixing—give postpartum <mark>IM RhoGAM to the Rh-negative mother strictly ≤ 72 hours after delivery</mark> whenever baby tests Rh-positive (and after every miscarriage/ectopic/CVS too!).',
    distractorAudit: {
      A: 'Wrong Recipient: Mother’s immune system makes harmful antibodies, never baby’s.',
      B: 'Correct Standard: ≤ 72h post-birth IM to mother.',
      C: 'Too Late: Sensitization memory locks permanently weeks earlier.',
      D: '28-Week Wear-Off Trap: Both 28w AND < 72h post-birth doses are mandatory!'
    },
    masteryRule: 'RhoGAM Postpartum = Mom Rh-Neg (Unsensitized) + Baby Rh-Pos → IM to MOM Within 72 Hrs After Birth (28w Dose Does NOT Cover Birth Bleed!).'
  },
  {
    id: 'ob-pp-09',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a mother recovering from <mark>Cesarean birth (1 day post-op)</mark> or <mark>2nd-degree vaginal perineal episiotomy repair</mark> about comfort measures and infection protection during the first week home, which hydrotherapy rule applies cleanly?',
    cues: 'Postpartum Episiotomy Perineal Care | <mark>Ice First 24h → Warm Sitz Bath After 24h</mark>',
    options: [
      { key: 'A', text: 'Place hot heating pads straight onto vaginal stitches 2 hours post-birth.' },
      { key: 'B', text: '<mark>Apply cold ICE packs onto episiotomy/perineum during FIRST 24 hours (reduces edema/hematoma!), THEN switch to warm SITZ BATHS after 24 hours</mark>; use warm peri-bottle front-to-back after every void, and change pads every void.' },
      { key: 'C', text: 'Use perfumed tampons cleanly to absorb lochia discharge.' },
      { key: 'D', text: 'Perform deep vigorous wiping back-to-front with dry toilet paper.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember clean thermal sequence: <mark>First 24h = ICE (vasoconstricts edema/bleeding)</mark>; <mark>After 24h = Warm Sitz Bath 20m TID (vasodilates healing circulation & soothes hemorrhoids!)</mark>. Squeeze warm peri-bottle front-to-back, blot dry front-to-back, and ban tampons/sex until ≥ 6-week MD clearance!',
    distractorAudit: {
      A: 'Hemorrhage/Edema Surge: Heat in first 24h dilates raw vessels enlarging hematomas.',
      B: 'Correct Bundle: Ice < 24h → Sitz > 24h + Front-to-back peri-bottle + No tampons/intercourse x 6w.',
      C: 'Toxic Shock & Sepsis Ban: Tampons trap bacteria in raw open placental site.',
      D: 'UTI & Tear Infection: Pat softly front-to-back.'
    },
    masteryRule: 'Perineal Comfort Sequence = ICE First 24h → Warm Sitz Baths AFTER 24h + Peri-Bottle Front-to-Back + Nothing in Vagina x 6 Wks (REEDA Check: Redness, Edema, Ecchymosis, Discharge, Approximation!).'
  },
  {
    id: 'ob-pp-10',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>postpartum bladder-voiding milestone</mark> signals urgent urinary retention / bladder overdistention requiring immediate assessment and straight catheterization if unable to void spontaneously?',
    cues: 'Postpartum Voiding Retention | <mark>4–6 Hr Threshold + Small Frequent Puddles</mark>',
    options: [
      { key: 'A', text: 'Passing 450 mL spontaneously within 3 hours after delivery with firm midline fundus.' },
      { key: 'B', text: '<mark>Unable to void within 4–6 hours post-birth (or post-Foley removal), voiding tiny < 50–100 mL dribbles frequently, AND palpable displaced soft boggy fundus</mark>.' },
      { key: 'C', text: 'Expected physiologic postpartum diuresis outputting 2,800 mL pale urine on Day 2.' },
      { key: 'D', text: 'Mild stinging brushed off cleanly with peri-bottle warmth.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Birth trauma edema and epidural anesthesia stun bladder detrusor tone; frequent small < 100 mL voids (<mark>overflow dribbling</mark>) or zero output by 4–6h overdistends the bladder upward displacing the fundus and triggering severe hemorrhage!',
    distractorAudit: {
      A: 'Healthy Milestone: Normal clean clearance.',
      B: 'Correct Alert: Try warm water over perineum/running tap/privacy first → if unsuccessful, bladder scan & straight catheterize!',
      C: 'Normal Day 2–5 Diuresis: Mother sheds 2–3 L extracellular pregnancy fluid normally!',
      D: 'Manageable Comfort: Warm peri-bottle while voiding eases minor sting cleanly.'
    },
    masteryRule: 'Postpartum Bladder Must Void Within 4–6 Hrs Post-Delivery (Tiny Frequent Dribbles = Overflow Retention!) → Warm Peri-Bottle First, Then Bladder Scan/Straight Cath!'
  },
  {
    id: 'ob-pp-11',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching a breastfeeding mother with mild sore cracked nipples how to prevent painful trauma and establish <mark>deep effective infant latch</mark>, which breastfeeding technique is accurate?',
    cues: 'Lactation Mastery | <mark>Wide Mouth Over Areola • Breaking Suction First • Express Milk</mark>',
    options: [
      { key: 'A', text: 'Pull baby sharply straight backward off nipple immediately when ending feeding.' },
      { key: 'B', text: '<mark>Wait for wide-open "yawning" mouth covering nipple AND generous surrounding AREOLA ("fish lips" flanged outward), break suction gently with clean finger into mouth corner before detaching, apply drops of expressed breast milk/lanolin to air-dry nipples, and feed on demand q2–3h (8–12×/day)</mark>.' },
      { key: 'C', text: 'Wash nipples briskly with harsh drying soap before every single feeding.' },
      { key: 'D', text: 'Supplement routinely with glucose water bottles during the first 48 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Shallow nipple-tip chewing cracks skin painfully and starves let-down; deep wide areolar latch + breaking suction cleanly with a fingertip + air-drying breastmilk + feeding 8–12 times/24h builds robust supply without sore damage.',
    distractorAudit: {
      A: 'Nipple Cracking Trauma: Yanking without breaking vacuum chews and tears skin.',
      B: 'Correct Counseling: Deep areola latch + finger suction-break + breastmilk drop air-dry + 8–12 feeds/day.',
      C: 'Drying/Cracking Harm: Montgomery glands lubricate nipples naturally—skip soap/alcohol!',
      D: 'Supply & Nipple Confusion Trap: Early routine water/formula supplements cut maternal prolactin demand.'
    },
    masteryRule: 'Breastfeeding Gold Rules = Wide Open Mouth Over AREOLA (No Clicking/Pain!), Break Suction With Finger, Air-Dry Own Breastmilk/Lanolin (NO Soap!), 8–12 Feeds/24h!'
  },
  {
    id: 'ob-pp-12',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Postpartum Endocrine / Maternal Infection Condition</mark> triggers <mark>fever > 38°C persisting after Day 1, chills, tachycardia, lower uterine abdominal tenderness, and foul-smelling profuse dark lochia</mark> especially following prolonged membrane rupture or emergency C-section?',
    cues: 'Postpartum Febrile Infection | <mark>Day 2–5 Tender High Uterus + Foul Lochia + 38.6°C</mark>',
    options: [
      { key: 'A', text: 'Mild 24-hour benign post-birth dehydration temp 37.8°C.' },
      { key: 'B', text: '<mark>Postpartum Endometritis (uterine bacterial infection)</mark> requiring broad-spectrum IV antibiotics (Clindamycin + Gentamicin), semi-Fowler positioning (promotes drainage!), and hydration.' },
      { key: 'C', text: 'Normal Day 3 engorgement flush.' },
      { key: 'D', text: 'Benign postpartum bradycardia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember how to differentiate postpartum fevers: Day 1 mild temp ≤ 38°C often comes from labor dehydration; Day 3–4 transient mild temp (<24h) accompanies milk let-down; <mark>persistent fever ≥ 38.0°C (100.4°F) paired with tender subinvoluted uterus & foul lochia = Endometritis</mark> (most common post-C-section!).',
    distractorAudit: {
      A: 'Transient Day-1 Exclusion: Endometritis shows uterine tenderness + foul odor + persistent >38°C after first 24h.',
      B: 'Correct Diagnosis & Care: IV broad-spectrum Abx + Fowler drainage + hand hygiene.',
      C: 'Engorgement Trap: Milk let-down feels warm symmetrically in breasts without foul vaginal odor or tender fundus.',
      D: 'Normal Pulse.'
    },
    masteryRule: 'Postpartum Fever Differential = Day 1 <38°C Dehydration; Unilateral Red Wedge Breast = Mastitis; Tender Boggy Uterus + Foul Lochia = Endometritis; Warm Unilateral Calf = DVT!'
  },
  {
    id: 'ob-pp-13',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized postpartum client faces the <mark>greatest immediate risk of Deep Vein Thrombosis (DVT) / Pulmonary Embolism</mark> due to prolonged hypercoagulable postpartum clotting factors lasting 6 weeks?',
    cues: 'Postpartum Thromboembolism Risk | <mark>C-Section + Obesity/Preeclampsia/Smoking + Hypercoagulable Factor Surge</mark>',
    options: [
      { key: 'A', text: 'Spontaneous vaginal birth mom ambulating smoothly around room at 4 hours post-birth.' },
      { key: 'B', text: '<mark>Emergency Cesarean birth client with gestational obesity, preeclampsia bedrest, and unilateral new calf swelling/warmth on Day 3</mark>.' },
      { key: 'C', text: 'Breastfeeding primipara drinking 2.5 L water daily walking corridors.' },
      { key: 'D', text: 'Client wearing sequential compression devices until full ambulation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pregnancy/postpartum naturally elevates clotting fibrinogen/factors VII–X to prevent birth hemorrhage, multiplying surgical DVT/PE danger after C-section, obesity, infection, and bedrest—encourage early ambulation + SCDs + leg checks daily!',
    distractorAudit: {
      A: 'Protective Mobility: Early ambulation drops DVT risk sharply.',
      B: 'Correct Highest Risk Cluster: Surgical trauma + venous stasis + postpartum hypercoagulability + unilateral warm swollen calf!',
      C: 'Safe Hydration & Mobility.',
      D: 'Effective Mechanical Prophylaxis.'
    },
    masteryRule: 'Postpartum Clotting Factors Stay Elevated ~6 Wks! Highest VTE Risk = C-Section + Immobility/Preeclampsia → Early Ambulate + SCDs + Check Daily Leg Symmetry (Unilateral Swelling = NO Massage!).'
  },
  {
    id: 'ob-pp-14',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During discharge planning, a mother exclusively breastfeeding asks when ovulation and fertility can return so she chooses safe <mark>contraception without dropping her breast milk supply</mark>. Which guidance prevents an unplanned early pregnancy and protects lactation?',
    cues: 'Postpartum Contraception & Breastfeeding | <mark>Estrogen Dries Milk → Progestin-Only Safe!</mark>',
    options: [
      { key: 'A', text: '"Ovulation NEVER happens while menstruating isn’t back yet—start high-dose Estrogen-Progestin pills immediately at Week 1."' },
      { key: 'B', text: '<mark>"Ovulation CAN return BEFORE your very first period (as early as 3–4 weeks if formula-feeding)! Strictly avoid ESTROGEN combination pills early in breastfeeding (estrogen suppresses milk supply & raises clot risk!)—choose Progestin-only minipill, Depo-Provera, implant, IUD, or barrier condoms."</mark>' },
      { key: 'C', text: '"Refit pre-pregnancy cervical diaphragm at 24h post-birth cleanly."' },
      { key: 'D', text: '"Breastfeeding 4 times daily guarantees 100% lifelong sterilization."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Two classic postpartum family planning traps tested reliably: 1) <mark>Mom can ovulate & conceive BEFORE her first postpartum period</mark>! 2) <mark>Estrogen</mark> dries up breast milk AND elevates postpartum blood clots (<mark>use Progestin-Only minipills/IUD/Implant/Barrier</mark> first!); also diaphragms need complete cervical involution refitting at 6 weeks!',
    distractorAudit: {
      A: 'Double Trap: Conception precedes first bleed + Estrogen crashes lactation & spikes VTE.',
      B: 'Correct Counseling: Clears pre-menses fertility myth and picks milk-safe non-estrogen options.',
      C: 'Wrong Fit Window: Must wait until 6-week postpartum involution (and after ≥20% weight swings) to refit diaphragms!',
      D: 'LAM Failure: Lactational amenorrhea ONLY gives modest short protection if exclusively nursing day+night < 6 mo with zero menses.'
    },
    masteryRule: 'Postpartum Contraception = Ovulation Precedes First Period! Wait 6 Wks for Intercourse/Diaphragm Refit; Breastfeeding Mom = Avoid Estrogen Early (Suppresses Milk!) → Use Progestin-Only / Condoms / IUD!'
  },
  {
    id: 'ob-pp-15',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Observing maternal-infant psychological bonding across <mark>Rubin’s Postpartum Adaptation Phases</mark>, a mother on Day 1 rests passively waiting for meals/help while repeatedly recounting every detail of her labor story to visitors ("Taking-In"). On Day 3, she anxiously asks step-by-step demonstration of diaper rash care and infant bath safety. What phase has she entered?',
    cues: 'Rubin’s Maternal Adaptation | <mark>Taking-In (Day 1–2 Passive) → Taking-Hold (Day 2–10 Teachable!)</mark>',
    options: [
      { key: 'A', text: 'Maladaptive complete maternal rejection syndrome.' },
      { key: 'B', text: '<mark>"Taking-Hold" phase (Days 2–10)</mark> — mother regains energy, initiates active baby caregiving independence, and reaches peak <mark>receptiveness for nursing infant-care teaching</mark>!' },
      { key: 'C', text: 'Letting-Go phase (grieving old pre-baby identity weeks later).' },
      { key: 'D', text: 'Severe postpartum psychosis.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Rubin’s clean triad: <mark>Taking-In (Days 1–2)</mark>: passive dependent rest, reliving birth narrative (nurture mom first before heavy lessons!); <mark>Taking-Hold (Days 2–10)</mark>: active hunger for autonomy and newborn skills (<mark>prime teaching window—praise confidence cleanly!</mark>); <mark>Letting-Go</mark>: relinquishing idealized birth/solo role long-term.',
    distractorAudit: {
      A: 'Normal Progression: Asking anxious bathing questions proves healthy caregiving engagement.',
      B: 'Correct Match: Days 2–10 eager skill mastery = Taking-Hold teaching sweet spot.',
      C: 'Later Phase: Letting-go stretches over weeks/months adjusting lifestyle roles.',
      D: 'No Psychosis Present.'
    },
    masteryRule: 'Rubin Phases = Taking-In (Days 1–2 Nurture Mom/Rest) → Taking-Hold (Days 2–10 PRIME Teaching Window! Build Confidence) → Letting-Go (Long-Term Role Shift).'
  },
  {
    id: 'ob-pp-16',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>newborn breastmilk storage rule</mark> safely protects expressed breastmilk for healthy full-term babies at home without wasting critical antibodies?',
    cues: 'Expressed Breastmilk Storage | <mark>4 Hours Room • 4 Days Fridge • 6–12 Mo Freezer • Never Microwave!</mark>',
    options: [
      { key: 'A', text: 'Microwave frozen breastmilk bottles rapidly on high for 45 seconds.' },
      { key: 'B', text: '<mark>Store neatly using Rule of Fours: up to ~4 hours room temp, ~4 days refrigerator back shelf (never door!), and 6–12 months deep freezer; thaw gently under warm tap/water bowl swirl (NEVER microwave!) and discard leftover partially fed bottle after 2 hours</mark>.' },
      { key: 'C', text: 'Save thawed refrozen milk indefinitely back into deep freeze repeatedly.' },
      { key: 'D', text: 'Shake frozen milk vigorously destroying delicate fat lipids.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember CDC/AAP "Rule of 4s" simply: <mark>4h Room Temp / 4 Days Fridge / 6–12m Freezer</mark> (thaw once in fridge/warm bowl—use thawed milk within 24h & NEVER refreeze; discard unfinished saliva-mixed bottle within 2h; NEVER microwave due to uneven scald hotspots destroying maternal IgA antibodies!).',
    distractorAudit: {
      A: 'Scald & Immune Burn Hazard: Microwaving scorches infant throats and destroys immunoglobulins.',
      B: 'Correct CDC Standard: Protects nutrition cleanly.',
      C: 'Bacterial Spoilage: Once thawed, use within 24h—NEVER refreeze!',
      D: 'Fat Globule Shear: Swirl gently rather than hard shaking.'
    },
    masteryRule: 'Breastmilk Storage ("4-4-6/12") = 4 Hr Room Temp / 4 Days Fridge / 6–12 Mo Freezer → Swirl Warm Water Bowl (NEVER Microwave or Refreeze; Toss Leftover Feed > 2h!).'
  },
  {
    id: 'ob-pp-17',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Before administering <mark>Methylergonovine (Methergine) 0.2 mg PO/IM</mark> or <mark>Oxytocin (Pitocin)</mark> postpartum, what maternal vital check is strictly mandatory right prior to <mark>Methylergonovine</mark>?',
    cues: 'Postpartum Medication Hold Check | <mark>BP < 140/90 Mandatory Before Methergine</mark>',
    options: [
      { key: 'A', text: 'Check blood sugar fasting status only.' },
      { key: 'B', text: '<mark>Measure maternal blood pressure immediately prior — strictly HOLD Methylergonovine and call provider if BP ≥ 140/90 mmHg (hypertension/preeclampsia!)</mark>.' },
      { key: 'C', text: 'Only check deep tendon reflexes.' },
      { key: 'D', text: 'Give double dose directly if BP reads 174/106 mmHg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Ergot alkaloids (<mark>Methylergonovine</mark>) trigger intense generalized systemic vasoconstriction alongside uterine cramping; checking BP immediately beforehand prevents catastrophic intracerebral hemorrhage strokes!',
    distractorAudit: {
      A: 'Missed Fatal Parameter: Hypertension, not glucose, stops Methergine.',
      B: 'Correct Pre-Dose Check: Always assess BP prior to every Methergine dose.',
      C: 'Incomplete Check: DTRs govern MgSO4, whereas BP governs Methergine.',
      D: 'Fatal Stroke Error: Giving Methergine at BP 174/106 kills!'
    },
    masteryRule: 'HOLD Methylergonovine (Methergine) Anytime Maternal BP ≥ 140/90 mmHg (Check BP Before Every Dose!).'
  },
  {
    id: 'ob-pp-18',
    domains: ['ob-postpartum'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Evaluating a mother 4 hours after intensive <mark>Postpartum Hemorrhage (PPH) resuscitation</mark> (fundal massage + IV Oxytocin + Misoprostol + bladder emptying + 2 units PRBCs), which findings confirm stable resolution?',
    cues: 'PPH Recovery Benchmarks | <mark>Firm Midline U-1 • Clear Voiding • Stable Vitals & Pad < 1/2h</mark>',
    options: [
      { key: 'A', text: 'Firm midline fundus at/1 cm below umbilicus, scanti-to-moderate lochia rubra (< 1/4 pad per hour), warm pink skin, BP 116/72, HR 78 bpm, and urine output 55 mL/hr.' },
      { key: 'B', text: 'HR rising to 132 bpm with soft high fundus at U+3.' },
      { key: 'C', text: 'Spontaneous passage of 300-mL lemon-sized blood clots with BP 84/48.' },
      { key: 'D', text: 'Anuria < 10 mL/hr over 3 hours.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Hard midline contracted uterus, declining lochia flow, normal HR/BP, warm extremities, and renal urine output > 30–50 mL/hr confirm PPH control and adequate end-organ perfusion.',
    distractorAudit: {
      A: 'Correct Evaluation: All perfusion & hemostasis criteria normalized.',
      B: 'Recurrent Atony Failure: Soft high fundus + HR 132 means re-bleeding!',
      C: 'Active Hemorrhage Failure: Large clots + hypotension need immediate re-rescue.',
      D: 'Shock Oliguria Failure: Anuria signals hypovolemia/AKI or retained Foley clot.'
    },
    masteryRule: 'Postpartum Stability Check = Firm Midline Fundus + Moderate/Scant Lochia + HR < 100 / Normal BP + UOP ≥ 30 mL/hr!'
  },
  {
    id: 'ob-pp-19',
    domains: ['ob-postpartum'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Performing systematic <mark>BUBBLE-HE</mark> postpartum head-to-toe physical nursing assessment, match EVERY letter accurately to its required nursing check! (Select all that apply.)',
    cues: 'Postpartum Assessment Framework | <mark>B-U-B-B-L-E-H-E Acronym Mastery</mark>',
    options: [
      { key: 'A', text: '<mark>B (Breasts)</mark>: Check softness/filling/engorgement vs painful red mastitis wedges & cracked nipples.' },
      { key: 'B', text: '<mark>U (Uterus)</mark>: Palpate firmness, height (cm below umbilicus), and midline position (always support lower segment!).' },
      { key: 'C', text: '<mark>B (Bladder) & B (Bowels)</mark>: Check spontaneous voiding q4–6h / empty non-displacing bladder, bowel sounds, flatus, and stool softeners.' },
      { key: 'D', text: '<mark>L (Lochia) & E (Episiotomy/Incision REEDA)</mark>: Inspect lochia color/amount/clots/odor & inspect perineum/C-section staples (REEDA).' },
      { key: 'E', text: '<mark>H (Homan/Legs DVT watch) & E (Emotional/Bonding)</mark>: Inspect unilateral calf warmth/edema/pain AND assess mood, eye-contact bonding, and baby blues vs depression.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D', 'E'],
    pathoRationale: 'All 8 components of <mark>BUBBLE-HE</mark> systematically protect every major post-birth morbidity risk (mastitis, uterine atony, urinary retention, ileus, hemorrhage/infection, episiotomy hematoma, DVT/PE, and postpartum psychosis/depression!). Note: assess unilateral calf pain/warmth gently without forceful calf squeezing!',
    distractorAudit: {
      A: 'Correct B.',
      B: 'Correct U.',
      C: 'Correct B & B.',
      D: 'Correct L & E.',
      E: 'Correct H & E.'
    },
    masteryRule: 'Postpartum Assessment = BUBBLE-HE: Breasts, Uterus, Bladder, Bowels, Lochia, Episiotomy (REEDA), Homan/Legs (Unilateral Warm Swelling!), Emotional Bonding!'
  },
  {
    id: 'ob-pp-20',
    domains: ['ob-postpartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>evidence-based Comfort & Safety Care Rules</mark> help a non-breastfeeding (formula-feeding) mother suppress lactation safely without triggering rebound engorgement? (Select all that apply.)',
    cues: 'Suppressing Lactation Safely | <mark>Non-Breastfeeding Engorgement Prevention</mark>',
    options: [
      { key: 'A', text: 'Wear a clean <mark>well-fitting supportive sports bra continuously day and night</mark> for the first 3–5 days (no tight painful binding wraps if damaging ribs!).' },
      { key: 'B', text: 'Apply <mark>cold ice packs or chilled green cabbage leaves</mark> briefly inside bra for throbbing comfort.' },
      { key: 'C', text: 'Keep breasts facing <mark>AWAY from warm water streams</mark> in the shower and NEVER pump or hand-express milk!' },
      { key: 'D', text: 'Pump completely empty twice daily so milk pressure goes away.' },
      { key: 'E', text: 'Use prescribed oral analgesics (ibuprofen/acetaminophen) calmly for 48–72h peak swelling.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Lactation operates via supply-and-demand: any nipple stimulation, pumping, or warm shower let-down tells the pituitary to keep cranking prolactin! Cold packs, snug bra, avoiding warm shower spray/stimulation, and analgesics shut down prolactin cleanly within 3–5 days.',
    distractorAudit: {
      A: 'Correct Support.',
      B: 'Correct Suppression: Cold constricts mammary engorgement.',
      C: 'Correct Inhibition: Zero nipple stimulation/heat.',
      D: 'Supply-Demand Error: Pumping stimulates massive milk surge prolonging engorgement!',
      E: 'Correct Comfort.'
    },
    masteryRule: 'Suppress Milk (Formula Mom) = Snug Bra 24/7 + Cold Packs/Chilled Cabbage + Back to Warm Shower + ZERO Pumping/Nipple Stimulation!'
  },
  {
    id: 'ob-pp-21',
    domains: ['ob-postpartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A postpartum mother receives <mark>subcutaneous Rubella (MMR) live vaccine</mark> on the morning of hospital discharge because her prenatal rubella titer tested non-immune (< 1:8). What exact discharge teaching MUST accompany this vaccine? (Select all that apply.)',
    cues: 'Postpartum MMR Vaccination | <mark>Teratogenic Window • Breastfeeding Safe • Egg/Neomycin Note</mark>',
    options: [
      { key: 'A', text: '<mark>Strictly avoid becoming pregnant for at least 1 month (4 weeks)</mark> after receiving live MMR vaccine using reliable contraception.' },
      { key: 'B', text: '<mark>Continue breastfeeding normally</mark>—live attenuated MMR vaccine is completely safe during lactation!' },
      { key: 'C', text: 'Expect mild transient fever, mild arm soreness, or brief joint aches safely within 1–2 weeks.' },
      { key: 'D', text: 'Verify zero history of severe anaphylactic allergy to <mark>neomycin or gelatin</mark> (and avoid if profoundly immunocompromised/pregnant now!).' },
      { key: 'E', text: 'Avoid administering alongside RhoGAM strictly because live virus dies permanently—wait 6 months before any postpartum RhoGAM!' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Wait 4 weeks (1 month) to conceive after postpartum MMR; <mark>breastfeeding is 100% SAFE</mark>! Note: <mark>RhoGAM DOES NOT forbid giving MMR right postpartum (give RhoGAM on schedule! Only re-check rubella immunity titer at 3+ months later because RhoGAM antibodies can slightly blunt MMR response — never delay urgent RhoGAM!)</mark>.',
    distractorAudit: {
      A: 'Correct Mandate: Prevents theoretical congenital rubella embryopathy.',
      B: 'Correct Safety Fact: Safe for nursing infants.',
      C: 'Expected Mild Reaction.',
      D: 'Correct Allergy Check: Neomycin/gelatin screening (standard egg allergy alone no longer bans MMR cleanly).',
      E: 'Fatal Rh Mistake: NEVER withhold urgent 72h RhoGAM waiting on vaccines!'
    },
    masteryRule: 'Postpartum MMR Shot (If Non-Immune) = Breastfeeding Is SAFE + Prevent Pregnancy x 1 Month (4 Wks) + Screen Neomycin/Gelatin + NEVER Delay Urgent RhoGAM!'
  },
  {
    id: 'ob-pp-22',
    domains: ['ob-postpartum'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Before discharging any postpartum client home after vaginal or Cesarean birth, which <mark>Maternal Postpartum Danger Signs</mark> MUST she memorize requiring immediate medical contact? (Select all that apply.)',
    cues: 'Postpartum Discharge Warning Signs | <mark>Late PPH • Endometritis • Late Preeclampsia • VTE • Psychosis</mark>',
    options: [
      { key: 'A', text: '<mark>Saturating ≥ 1 peripad in 1 hour</mark>, passing egg/golf-ball clots, or lochia shifting backward into bright pouring red after turning pink/brown.' },
      { key: 'B', text: '<mark>Fever ≥ 38.0°C (100.4°F)</mark>, foul-smelling lochia, C-section wound pus/opening, or red hot breast wedge.' },
      { key: 'C', text: '<mark>Severe unrelieved headache, visual blurring/spots, sudden epigastric RUQ pain</mark>, or chest pain/shortness of breath (delayed postpartum eclampsia & PE!).' },
      { key: 'D', text: '<mark>Unilateral swollen warm painful calf</mark> OR feelings of hopelessness/desire to hurt self or baby.' },
      { key: 'E', text: 'Mild yellowish-white lochia alba tapering off smoothly during week 3 without fever or odor.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Most maternal deaths occur AFTER discharge in the first 1–6 weeks! Educating mothers on late hemorrhage pads, sepsis fever/foul odor, late postpartum preeclampsia headaches/RUQ pain, PE dyspnea/calf swelling, and PPD/psychosis thoughts saves lives.',
    distractorAudit: {
      A: 'Correct Red Alert (Late PPH / Subinvolution).',
      B: 'Correct Red Alert (Endometritis / Mastitis / SSI).',
      C: 'Correct Red Alert (Late Postpartum Preeclampsia & PE).',
      D: 'Correct Red Alert (DVT & Postpartum Depression/Psychosis).',
      E: 'Normal Recovery: Week 3 pale lochia alba is expected healing.'
    },
    masteryRule: 'Postpartum Home Red Alerts = 1 Pad/Hr Bleed, Temp ≥ 100.4°F / Foul Lochia, Headache/Vision/RUQ Pain (Late Eclampsia!), Dyspnea/Calf Pain (PE/DVT!), Hopeless/Harm Thoughts!'
  },
  {
    id: 'ob-pp-23',
    domains: ['ob-postpartum'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting an <mark>immediate postpartum hemorrhage pharmacologic ladder</mark> on the L&D crash cart, verify ALL accurate drug facts and adverse alerts! (Select all that apply.)',
    cues: 'OB Hemorrhage Drug Ladder | <mark>Oxytocin • Methergine • Carboprost • Misoprostol • TXA</mark>',
    options: [
      { key: 'A', text: '<mark>Oxytocin (Pitocin)</mark>: First-line IV/IM uterotonic — dilute IV never rapid IV push bolus (hypotension/water intoxication hyponatremia at huge doses!).' },
      { key: 'B', text: '<mark>Methylergonovine (Methergine)</mark>: 0.2 mg IM (NEVER IV rapid push — lethal HTN!), HOLD strictly if BP ≥ 140/90!' },
      { key: 'C', text: '<mark>Carboprost (Hemabate)</mark>: 250 mcg IM deep every 15–90m — strictly BANNED in Asthma (bronchospasm!), expect profuse acute diarrhea/chills.' },
      { key: 'D', text: '<mark>Tranexamic Acid (TXA)</mark>: 1 g IV antifibrinolytic stabilizing clots safely within first 3 hours of PPH onset!' },
      { key: 'E', text: 'Administer Carboprost rapidly straight into an asthmatic wheezing client to open airways.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Safe PPH escalation follows Oxytocin first → TXA within 3h → Methergine (ONLY normotensive!) or Carboprost (ONLY non-asthmatic!) or Misoprostol rectally alongside Bakri intrauterine tamponade balloon & massive transfusion!',
    distractorAudit: {
      A: 'Correct Drug Fact: Diluted IV drip or 10 units IM.',
      B: 'Correct Drug Fact: IM only + BP < 140/90 screen.',
      C: 'Correct Drug Fact: Avoid asthma + expect GI diarrhea/fever flush.',
      D: 'Correct Drug Fact: WOMAN trial life-saver IV within 3h of hemorrhage!',
      E: 'Asthma Airway Fatality: Carboprost triggers severe bronchospasm.'
    },
    masteryRule: 'PPH Ladder = Massage + Bladder Empty + Oxytocin (No Fast Push!) + TXA (<3h!) + Methergine (No HTN!) + Hemabate (No Asthma!) + Misoprostol!'
  },

  // ==================== DOMAIN 33: newborn (18 Single + 5 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'ob-nb-01',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'At <mark>1 minute after birth</mark>, a vigorous newborn has: <mark>Heart Rate 128 bpm, strong lusty loud crying respirations, active well-flexed extremities fighting against drying towels, strong grimace/cough when bulb-suctioned, and pink body torso with bluish hands and feet (<mark>acrocyanosis</mark>)</mark>. Calculate the exact <mark>APGAR score</mark> and immediate action.',
    cues: '1-Minute APGAR Scoring | <mark>HR 128 (2) • Cry (2) • Flexed (2) • Cough (2) • Acrocyanosis (1)</mark>',
    options: [
      { key: 'A', text: 'APGAR 10 — start chest compressions immediately.' },
      { key: 'B', text: '<mark>APGAR 9 (deduct 1 point ONLY for bluish acrocyanosis of hands/feet)</mark> — continue routine dry, warm skin-to-skin newborn care smoothly!' },
      { key: 'C', text: 'APGAR 6 — initiate positive pressure ventilation BVM.' },
      { key: 'D', text: 'APGAR 4 — rush intubation in NICU.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<strong>APGAR</strong>: Appearance (pink body/blue hands-feet = 1), Pulse > 100 = 2, Grimace cry/cough = 2, Activity active flexion = 2, Respirations strong cry = 2 → Total = <mark>9</mark>. Scores <mark>7–10 need routine care only</mark>; 4–6 need stimulation/O2/PPV; 0–3 need full resuscitation! Note: <mark>acrocyanosis is NORMAL up to 24–48 hours</mark>!',
    distractorAudit: {
      A: 'Scoring Trap: Almost zero newborns get 10 at 1 minute because peripheral acrocyanosis scores 1.',
      B: 'Correct Score & Care: APGAR 9 = vigorous healthy transition (re-score at 5 minutes!).',
      C: 'Under-Scored: All other 4 domains score max 2.',
      D: 'Under-Scored.'
    },
    masteryRule: 'APGAR (1 & 5 Min): Appearance (Acrocyanosis=1, Pink All Over=2, Pale/Blue Core=0), Pulse (>100=2), Grimace (Cry=2), Activity (Flexed=2), Resp (Strong Cry=2); 7–10 = Routine!'
  },
  {
    id: 'ob-nb-02',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Immediately upon crowning/birth when bulb-suctioning excess clear mucus from a newborn’s upper airway (<mark>remember alphabetical mouth-before-nose law</mark>), in what exact sequence MUST the nurse use the bulb syringe?',
    cues: 'Newborn Bulb Suction Rule | <mark>"M" Comes Before "N" — Mouth Then Nose</mark>',
    options: [
      { key: 'A', text: 'Suction nose deeply first, then mouth cleanly.' },
      { key: 'B', text: '<mark>Compress bulb BEFORE inserting, suction MOUTH FIRST (sides of cheeks), empty/wipe bulb, THEN suction NOSE gently</mark> (suctioning nose first triggers gasping reflex inhaling oral mucus straight into lungs!).' },
      { key: 'C', text: 'Compress bulb while tip sits deeply inside infant’s throat.' },
      { key: 'D', text: 'Always perform aggressive deep blind gastric suctioning on every vigorous baby.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>"M before N"</mark>: irritating delicate nasal mucosa triggers an involuntary gasp/inhalation—suction the <mark>mouth first</mark> so zero oral secretions get inhaled! Also compress bulb BEFORE entering so you never blast air/mucus backward down trachea!',
    distractorAudit: {
      A: 'Aspiration Hazard: Stimulating nose first triggers gag/gasp aspirating oral pool.',
      B: 'Correct Safe Sequence: Compress outside → Mouth cheeks → Nose.',
      C: 'Air Blast Trauma: Squeezing inside mouth blows mucus straight into lungs.',
      D: 'Vagal Bradycardia Trauma: Deep catheter suctioning causes severe vagal bradycardia/apnea unless truly obstructed.'
    },
    masteryRule: 'Newborn Bulb Suction = Compress Outside → MOUTH First → NOSE Second ("M Before N" Alphabetical!) + Avoid Routine Deep Suction!'
  },
  {
    id: 'ob-nb-03',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A newborn delivered in a cool delivery room drops axillary temperature from <mark>36.8°C down to 35.8°C (96.4°F)</mark>. As brown adipose fat breaks down during <mark>cold stress</mark>, what cascade of life-threatening neonatal crises immediately follows?',
    cues: 'Neonatal Cold Stress Cascade | <mark>Hypothermia → ↑O2 Demand → Hypoglycemia → Metabolic Acidosis</mark>',
    options: [
      { key: 'A', text: 'Fever, hypertension, and spontaneous hyperglycemia.' },
      { key: 'B', text: '<mark>Massive non-shivering thermogenesis (burning brown fat!) skyrockets O2 demand and glucose consumption, triggering HYPOGLYCEMIA, HYPOXEMIA, respiratory distress/grunting, and severe METABOLIC ACIDOSIS</mark>!' },
      { key: 'C', text: 'Newborns shiver vigorously like shivering adults cleanly correcting heat.' },
      { key: 'D', text: 'Decreased surfactant consumption.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Newborns <mark>CANNOT shiver</mark>; instead they burn interscapular brown fat using huge oxygen & glucose stores—rapidly precipitating <mark>hypoglycemia (< 40–45 mg/dL)</mark>, lactic acidosis, pulmonary vasoconstriction (<mark>surfactant shutdown → RDS!</mark>), and apnea! Immediately <mark>dry wet vernix/blood, replace wet towels, place skin-to-skin or radiant warmer with knit hat</mark>!',
    distractorAudit: {
      A: 'Opposite Metabolism: Cold burns glucose down dangerously low.',
      B: 'Correct Physiology: Explains why preventing heat loss (36.5°–37.5°C normal axillary!) is priority #1–2 alongside airway!',
      C: 'Physiology Error: Infants lack adult shivering thermogenesis.',
      D: 'Opposite Lung Effect: Acidosis/hypoxia shuts surfactant synthesis off worsening RDS!'
    },
    masteryRule: 'Newborn Normal Temp = 36.5°–37.5°C (97.7°–99.5°F); Cold Stress Burns Glucose & O2 → Hypoglycemia + Respiratory Distress + Acidosis! Prevent All 4 Heat Losses (Dry Immediately, Warm Blankets/Cap, Warm Stethoscope, Away From Draft Windows)!'
  },
  {
    id: 'ob-nb-04',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an <mark>Infant of a Diabetic Mother (IDM — birth weight 4,480 g / 9 lb 14 oz macrosomic)</mark> 1 hour post-delivery, the nurse notes <mark>jittery tremulous chin/hands, weak high-pitched cry, hypotonia, temperature 36.2°C, and heel-stick blood glucose 32 mg/dL</mark>. What is the cause and immediate nursing fix?',
    cues: 'Neonatal Hypoglycemia (< 40–45 mg/dL) | <mark>Macrosomic IDM + Jitteriness + BG 32</mark>',
    options: [
      { key: 'A', text: 'Fetal insulin deficiency at birth requiring immediate SubQ Lispro insulin.' },
      { key: 'B', text: '<mark>Maternal hyperglycemia drove fetal pancreatic hypertrophy/hyperinsulinemia in utero; once umbilical cord cuts off maternal sugar abruptly, excess fetal insulin crashes BG dangerously</mark> — feed breastmilk/formula immediately if alert/stable (or <mark>IV D10W bolus/drip</mark> if < 25–40 or symptomatic/lethargic!).' },
      { key: 'C', text: 'Normal expected newborn transition requiring observation for 6 hours before feeding.' },
      { key: 'D', text: 'Hypercalcemic cardiac overload.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember WHY macrosomic babies of diabetic mothers crash within 1 hour: mom’s extra glucose crossed the placenta making baby’s pancreas crank massive <mark>insulin</mark> (insulin makes baby huge too!). Once cord snaps shut, sugar supply stops while insulin keeps raging (<mark>Jitteriness + Weak Cry + Apnea + Hypothermia + BG < 40–45!</mark>). Feed promptly or push <mark>IV D10W</mark> (<mark>warm lateral outer heel rim</mark> for heelsticks, never central arch bone!).',
    distractorAudit: {
      A: 'Fatal Crash: Baby already suffers hyperinsulinism.',
      B: 'Correct Physiology & Rescue: Feed fast (or IV D10W if severely low/symptomatic/poor suck) + recheck heelstick 30–60m!',
      C: 'Brain Damage Delay: Symptomatic BG 32 risks permanent hypoglycemic seizures.',
      D: 'Electrolyte Mismatch (though IDMs do also get watched cautiously for hypocalcemia too!).'
    },
    masteryRule: 'IDM / LGA / SGA / Cold Newborn Hypoglycemia (< 40–45 mg/dL) = Jittery/Lethargic/Hypotonic/Poor Cry → Feed Right Away or IV D10W (Heelstick = Warm Outer Lateral Heel Edges Only!).'
  },
  {
    id: 'ob-nb-05',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Comparing two jaundiced newborns: Newborn A turns subtly <mark>yellow on face/chest at 14 HOURS OF AGE</mark> (<mark>total bilirubin 13.5 mg/dL</mark>); Newborn B develops mild chest yellow at <mark>68 HOURS (Day 3)</mark> with bilirubin 8.5 mg/dL. How does the nurse prioritize Newborn A?',
    cues: 'Pathologic vs Physiologic Jaundice | <mark>Onset < 24 Hours = Emergency Hemolysis</mark>',
    options: [
      { key: 'A', text: 'Reassure Newborn A’s parents that yellow skin at 14 hours is normal breastfeeding transition.' },
      { key: 'B', text: '<mark>Escalate Newborn A IMMEDIATELY — ANY jaundice appearing BEFORE 24 hours of life is PATHOLOGIC JAUNDICE (ABO/Rh hemolytic erythroblastosis or sepsis!)</mark> risking rapid toxic <mark>Kernicterus (bilirubin encephalopathy)</mark>, needing STAT Coombs, bilirubin, and immediate high-intensity <mark>Phototherapy</mark>!' },
      { key: 'C', text: 'Stop maternal breastfeeding permanently in Newborn B immediately.' },
      { key: 'D', text: 'Put Newborn A straight outside into harsh midday sunlight naked.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember golden timeline: <mark>Before 24 hours = ALWAYS Pathologic (ABO/Rh incompatibility, G6PD, sepsis) → STAT Labs + Phototherapy</mark> (vs <mark>Physiologic Jaundice appearing Days 2–4</mark> peaking < 12–15 as fetal RBCs turn over normally). Note also early colostrum feeds flush meconium bilirubin faster!',
    distractorAudit: {
      A: 'Kernicterus Brain Injury Miss: Jaundice < 24h is NEVER normal physiologic!',
      B: 'Correct Priority: Escalates < 24h pathologic hemolysis immediately.',
      C: 'Wrong Advice: Physiologic/breastfeeding jaundice improves with MORE frequent nursing (8–12×/day) to poop out bilirubin, NOT formula switching!',
      D: 'Sunburn/Hypothermia Trap: Unregulated sunlight burns/freezes infants—use controlled medical phototherapy lights!'
    },
    masteryRule: 'Jaundice < 24 Hours of Life = PATHOLOGIC Emergency (ABO/Rh Hemolysis!) → STAT Direct Coombs/Bili + Phototherapy; Days 2–4 = Physiologic (Feed Frequently to Poop Meconium!).'
  },
  {
    id: 'ob-nb-06',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Caring for a jaundiced term newborn lying naked under <mark>overhead blue LED Phototherapy lights</mark> (total bilirubin 17.8 mg/dL), which bedside rule prevents permanent retinal blindness and thermal burns?',
    cues: 'Phototherapy Safety Bundle | <mark>Eye Shields • Undressed Minimal Diaper • NO Lotions • Feeds & Hydration</mark>',
    options: [
      { key: 'A', text: 'Rub thick oily baby lotion onto skin before turning lights on to keep epidermis soft.' },
      { key: 'B', text: '<mark>Keep opaque protective eye shields snugly fastened whenever lights are ON (check skin & remove shields briefly ONLY during off-light parent feeding/bonding!), cover genitals minimally, turn q2h, apply ZERO lotions/ointments (thermal burns!), and push frequent feeding every 2–3h (excrete stool/urine bilirubin!)</mark>.' },
      { key: 'C', text: 'Leave baby bundled tightly in three cotton receiving blankets under lights.' },
      { key: 'D', text: 'Keep phototherapy lights running constantly while nursing in mom’s arms without eye masks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Phototherapy converts fat-soluble indirect bilirubin into water-soluble isomers excreted in <mark>green-loose stools and dark urine</mark> (so hydration + feeding every 2–3h clears bilirubin rapidly!). Never use skin lotions (fry under lights!), shield eyes consistently, monitor temp q2–4h, and check hydration diapers (≥ 6–8 wet/day)!',
    distractorAudit: {
      A: 'Thermal Skin Burn Hazard: Lotions/oils absorb heat causing skin burns.',
      B: 'Correct Bundle: Retinal shields + maximum exposed skin + zero oils/lotions + temp watch + frequent feeding + turn q2h.',
      C: 'Blocks Therapy: Clothing blocks blue light wavelengths completely.',
      D: 'Retinal Damage Risk: Eyes must ALWAYS stay shielded under active lights!'
    },
    masteryRule: 'Phototherapy = Eye Shields Always (Take Off Briefly w/ Lights OFF for Feeds!) + Naked w/ Minimal Diaper + Turn q2h + NO Lotions/Oils + Frequent Breast/Formula Feeds (Expect Loose Greenish Stool!).'
  },
  {
    id: 'ob-nb-07',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Immediately after delivery stabilization, the nurse prepares three <mark>universal routine newborn medications/procedures</mark>: <mark>Erythromycin 0.5% Ophthalmic Ointment, Vitamin K1 (Phytonadione IM), and Hepatitis B Vaccine IM</mark>. Where MUST Vitamin K be injected and why?',
    cues: 'Standard Newborn Meds | <mark>Erythromycin Eyes (Chlamydia/GC) • Vitamin K (Sterile Gut Clotting)</mark>',
    options: [
      { key: 'A', text: 'Into the deltoid shoulder muscle because newborns have strong upper arm mass.' },
      { key: 'B', text: '<mark>Deep IM into the middle-third anterolateral thigh (Vastus Lateralis) using 25G 5/8" needle</mark> to protect sterile newborn gut lacking Vitamin-K-making bacteria against <mark>hemorrhagic intracranial bleeding</mark>!' },
      { key: 'C', text: 'Inside the newborn gluteal buttock quadrant.' },
      { key: 'D', text: 'Apply Vitamin K directly onto the umbilical cord stump.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Newborn intestines are sterile at birth (zero normal flora synthesizing Vitamin K clotting factors II, VII, IX, X for 1 week!); inject <mark>Vitamin K 0.5–1 mg IM into the Vastus Lateralis</mark> (AND Hepatitis B in the opposite Vastus Lateralis!), while squeezing <mark>Erythromycin ribbon inner-to-outer canthus</mark> (protects against maternal <mark>Gonorrhea/Chlamydia neonatal ophthalmia blindness</mark> — do NOT flush eyes!).',
    distractorAudit: {
      A: 'Nerve/Small Muscle Trap: Infant deltoids lack safe muscle mass (<18 mo = Vastus Lateralis ONLY!).',
      B: 'Correct Landmark & Rationale: Anterolateral vastus lateralis prevents sciatic injury while halting hemorrhagic disease of newborn.',
      C: 'Sciatic Nerve Paralysis Hazard: Never inject gluteal muscles in infants.',
      D: 'Wrong Route: Cord care uses dry open-air folding below diaper.'
    },
    masteryRule: 'Newborn First-Hour Meds = 1) Vitamin K IM Vastus Lateralis (Clotting — Sterile Gut!), 2) Erythromycin Eye Ointment Inner→Outer (Do Not Flush — Blocks GC/Chlamydia!), 3) Hep B IM Opposite Thigh (Wait Consent!).'
  },
  {
    id: 'ob-nb-08',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Palpating a newborn’s scalp at 6 hours post-vacuum birth, the nurse finds a <mark>firm swelling containing dark pooled blood strictly BOUNDED WITHIN the right parietal skull bone that DOES NOT CROSS suture lines</mark> (appeared several hours after delivery). Identify this swelling and its delayed newborn hazard.',
    cues: 'Caput vs Cephalohematoma | <mark>Stops Cleanly at Suture Line → Blood Breakdown Jaundice</mark>',
    options: [
      { key: 'A', text: 'Caput succedaneum (soft generalized scalp edema crossing sutures harmlessly).' },
      { key: 'B', text: '<mark>Cephalohematoma (subperiosteal bleeding bounded cleanly by periosteum AT suture lines)</mark> — resolves over weeks without draining/aspirating (infection risk!) while elevating risk of <mark>hyperbilirubinemia (jaundice)</mark> as pooled blood breaks down!' },
      { key: 'C', text: 'Immediate depressed skull fracture requiring bedside needle aspiration.' },
      { key: 'D', text: 'Hydrocephalus.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember classic spelling cue cleanly: <mark>Caput "Crosses" sutures</mark> (soft fluid edema present AT birth, fades 2–3 days harmlessly); <mark>Cephalohematoma "Stops AT sutures"</mark> (subperiosteal blood appearing hours post-birth → NEVER needle-aspirate! Monitor jaundice!).',
    distractorAudit: {
      A: 'Crosses Sutures Trap: Caput crosses suture lines freely and clears within days.',
      B: 'Correct Match & Watch: Cephalohematoma stays inside one bone border and raises jaundice risk.',
      C: 'Sepsis Trap: Never pierce or drain cephalohematoma with a needle (causes meningitis/osteomyelitis!).',
      D: 'Symmetric Expanding Head: Hydrocephalus expands total head circumference with bulging fontanel.'
    },
    masteryRule: 'Caput ("Crosses Sutures", Soft Edema at Birth, Gone Fast) vs Cephalohematoma (Subperiosteal Blood, NEVER Crosses Sutures, Monitor Jaundice, Never Aspirate!).'
  },
  {
    id: 'ob-nb-09',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>newborn vital sign or physical cue</mark> during transition 3 hours post-birth represents an <mark>abnormal respiratory distress emergency</mark> rather than normal irregular periodic breathing?',
    cues: 'Neonatal Respiratory Distress Signs | <mark>Expiratory Grunting • Nasal Flaring • Seesaw Retractions</mark>',
    options: [
      { key: 'A', text: 'Irregular shallow abdominal breathing pausing briefly <mark>10 seconds without HR/color drop</mark> (< 15–20 sec periodic breathing).' },
      { key: 'B', text: '<mark>Expiratory grunting, flaring nostrils, substernal/intercostal retractions, seesaw breathing, RR 78/min, and central duskiness</mark>!' },
      { key: 'C', text: 'Respirations averaging 44/min calmly during deep sleep.' },
      { key: 'D', text: 'Heart rate 138 bpm when waking quietly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Newborn normal RR = <mark>30–60 breaths/min</mark> (brief <15-sec pause = benign periodic breathing; apnea > 20 sec = abnormal emergency!). <mark>Nasal flaring, chest retractions, expiratory grunting (baby’s auto-PEEP forcing alveoli open!), and cyanosis</mark> demand immediate airway/O2/NICU rescue!',
    distractorAudit: {
      A: 'Normal Periodic Breathing: Pauses < 15–20 seconds with pink normal HR are physiologic.',
      B: 'Correct Emergency: Grunting + nasal flaring + retractions + tachypnea > 60 = Acute Neonatal Respiratory Distress!',
      C: 'Normal Infant RR: 30–60/min is healthy.',
      D: 'Normal Infant HR: 110–160 bpm awake is healthy.'
    },
    masteryRule: 'Newborn Vitals = HR 110–160, RR 30–60, Temp 36.5–37.5°C! Red Distress Signs = Nasal Flaring, Expiratory Grunting, Retractions, Apnea > 20 Sec!'
  },
  {
    id: 'ob-nb-10',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following maternal opioid/heroin use during pregnancy, a 1-day-old newborn demonstrates <mark>piercing shrill high-pitched inconsolable crying, frantic fist-sucking, sneezing/yawning, hyperactive frantic reflexes, sweating, and watery diarrhea (<mark>Neonatal Abstinence Syndrome / NAS</mark>)</mark>. Which soothing nursing strategy calms NAS without triggering overstimulation seizures?',
    cues: 'Neonatal Abstinence Syndrome (NAS) | <mark>Low-Stimulation Swaddling • Morphine Finnegan Protocol</mark>',
    options: [
      { key: 'A', text: 'Administer immediate Naloxone (Narcan) IM push at bedside to clear opioid fast.' },
      { key: 'B', text: '<mark>Place in quiet dimly lit room, swaddle snugly with flexed limbs, offer pacifier cleanly, cluster minimal handling, feed small frequent high-calorie formula</mark>, and score Finnegan every 3–4h for ordered <mark>Oral Morphine/Methadone/Buprenorphine</mark> taper!' },
      { key: 'C', text: 'Play bright flashing musical crib mobiles continuously to distract shrill crying.' },
      { key: 'D', text: 'Bathe and dress every 2 hours while passing vigorously between all nursery staff.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'KEY FATAL TRAP: <mark>NEVER give Naloxone (Narcan) to a baby born to an opioid-dependent mother — abrupt reversal causes violent fatal neonatal withdrawal SEIZURES!</mark> Use dim quiet room, tight flexion swaddling, gentle rocking/pacifier, high-calorie small feeds (burns massive calories shaking!), barrier skin paste for acid diarrhea, and Finnegan-guided oral morphine tapering!',
    distractorAudit: {
      A: 'Fatal Withdrawal Seizures: Naloxone strips receptors catastrophically causing status epilepticus in opioid-dependent newborns!',
      B: 'Correct Bundle: Low stimulation + swaddling + pacifier + frequent high-cal small feeds + Finnegan-scored taper.',
      C: 'Severe Overstimulation: Bright lights and loud chimes worsen NAS tremors/crying sharply.',
      D: 'Cluster Failure: Frequent handling overstimulates CNS irritability.'
    },
    masteryRule: 'Neonatal Abstinence Syndrome (NAS) = NEVER Give Naloxone (Fatal Seizures!) → Dim Quiet Room + Tight Swaddle + Pacifier + Small High-Cal Feeds + Finnegan-Scored Morphine!'
  },
  {
    id: 'ob-nb-11',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>newborn skin finding</mark> examined during newborn physical checkup is <mark>ABNORMAL and suspicious for infection or trauma</mark> rather than a benign harmless newborn variation?',
    cues: 'Benign Newborn Rash vs Pathology | <mark>Mongolian Spots • Milia • Erythema Toxicum vs Petechiae/Jaundice</mark>',
    options: [
      { key: 'A', text: 'Bluish-gray flat patch over lower back/buttocks (<mark>Dermal Melanocytosis / Mongolian spot</mark>) documented cleanly with parents.' },
      { key: 'B', text: '<mark>Generalized non-blanching pinpoint red Petechiae, vesicular fluid herpes blisters, OR jaundice before 24 hours</mark>.' },
      { key: 'C', text: 'Tiny white pearly blocked sebaceous dots across bridge of nose (<mark>Milia</mark>) resolving on their own without squeezing.' },
      { key: 'D', text: 'Small harmless "flea-bite" pink papules with pale yellow centers shifting around trunk (<mark>Erythema Toxicum Neonatorum</mark>).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know benign vs emergency skin signs cleanly: <mark>Mongolian spots</mark> (document carefully so never mistaken for child abuse bruising!), <mark>Milia</mark> (don’t squeeze!), <mark>Stork bites</mark>, and <mark>Erythema Toxicum</mark> are benign normal; whereas <mark>Petechiae (sepsis/thrombocytopenia/TORCH), fluid herpes vesicles, and <24h jaundice</mark> demand STAT pediatric rescue!',
    distractorAudit: {
      A: 'Benign Variation: Always chart Mongolian spot locations clearly so nobody confuses them with bruises later.',
      B: 'Correct Pathologic Red Flags: Petechiae/vesicles = sepsis/thrombocytopenia/HSV emergency!',
      C: 'Benign Variation: Never squeeze white milia.',
      D: 'Benign "Newborn Rash": Erythema toxicum resolves spontaneously without treatment.'
    },
    masteryRule: 'Benign Newborn Skin (Leave Alone!) = Milia, Mongolian Spots (Chart Clearly!), Erythema Toxicum ("Flea-Bite"), Vernix, Lanugo; ABNORMAL = Petechiae, Fluid Blisters, < 24h Jaundice!'
  },
  {
    id: 'ob-nb-12',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Teaching new parents proper <mark>umbilical cord stump care</mark> before discharge from the postpartum unit, which hygiene habit prevents life-threatening <mark>Omphalitis</mark> and speeds natural cord drop-off?',
    cues: 'Umbilical Cord Hygiene | <mark>Keep Clean, Dry, Open Above Folded Diaper</mark>',
    options: [
      { key: 'A', text: 'Submerge infant completely under warm soapy bathtub water daily until stump softens off.' },
      { key: 'B', text: '<mark>Keep stump dry and exposed to air by folding top diaper edge cleanly BELOW the cord, use sponge baths ONLY until cord drops off naturally (1–2 weeks), clean mildly with plain water if soiled, and report spreading belly redness, pus, or foul odor immediately</mark>.' },
      { key: 'C', text: 'Wrap tightly under snug plastic tape with heavy petroleum ointment.' },
      { key: 'D', text: 'Twist loose stump briskly off early at Day 4 to look tidy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Current AAP evidence mandates <mark>dry open-air care</mark> (plain water if stool soils, NO routine alcohol/dyes unless low-resource risk!), folding diaper edge below cord so urine never soaks it, sponge bathing until healed, and never pulling cord off early!',
    distractorAudit: {
      A: 'Infection Risk: Submersion tub baths soak stump continuously until healed (~10–14d).',
      B: 'Correct Bundle: Diaper folded under cord + sponge bath + watch red/pus omphalitis.',
      C: 'Moisture Trap: Seals bacteria anaerobically.',
      D: 'Hemorrhage Risk: Let stump fall off naturally.'
    },
    masteryRule: 'Newborn Cord Care = Fold Diaper BELOW Cord + Dry Open Air + Sponge Baths Only Until Falls Off (1–2 Wks) + Report Red Spreading Skin / Pus / Foul Odor!'
  },
  {
    id: 'ob-nb-13',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following <mark>neonatal male Plastibell or Gomco clamp circumcision</mark> at 24 hours of age, which immediate safety finding requires <mark>calling the provider</mark> versus reassuring normal healing?',
    cues: 'Post-Circumcision Care | <mark>First Void Mandatory • Yellow Exudate Normal • Check Bleed</mark>',
    options: [
      { key: 'A', text: 'Scrub off thick creamy <mark>yellowish-white exudate</mark> Day 2 vigorously with soapy washcloth.' },
      { key: 'B', text: '<mark>Apply generous petroleum jelly (Vaseline) gauze on every diaper change (except Plastibell ring — check specific ring rule!), verify newborn voids within 6–8 hours post-op, expect harmless yellowish healing crust (DO NOT scrub off!)</mark>, and report bright active dripping bleeding, absent void > 8h, or Plastibell ring failure to drop after 7–10 days.' },
      { key: 'C', text: 'Skip verifying urine void completely after procedure.' },
      { key: 'D', text: 'Fasten tight dry cotton gauze directly onto raw glans without lubrication.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the classic exam trap cleanly: <mark>yellowish film crusting Day 2–3 is normal granulation healing</mark>—DO NOT wash/pick it off (pus with foul red spreading swelling is infection!). Apply Vaseline liberally on Gomco/Mogen circums so wet diapers never stick/bleed, and verify first post-op pee cleanly!',
    distractorAudit: {
      A: 'Classic Trap: Scrubbing off normal yellow granulation tissue causes painful bleeding!',
      B: 'Correct Bundle: Check first void + light pressure if mild ooze (or MD if steady bleed) + preserve normal yellow exudate + loose diapers.',
      C: 'Swelling Obstruction Risk: Must verify patent urethral void post-op!',
      D: 'Adhesion Rip: Unlubricated dry gauze tears glans skin upon pulling.'
    },
    masteryRule: 'Post-Circumcision = Verify Void Within 6–8h + Petroleum Jelly on Gomco (No Plastibell Ring Pull!) + DO NOT Wash Off Normal Yellow Exudate Crust + Report Bright Steady Bleeding!'
  },
  {
    id: 'ob-nb-14',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Why MUST the newborn <mark>Phenylketonuria (PKU) metabolic heel-stick screen</mark> wait until <mark>AFTER 24 hours of adequate milk (breastmilk or formula) feedings</mark> rather than drawing cord blood right at minute 1?',
    cues: 'Metabolic Newborn Screen (PKU) | <mark>Protein Milk Challenge Necessary First</mark>',
    options: [
      { key: 'A', text: 'Infant heels are too tiny at minute 1.' },
      { key: 'B', text: '<mark>Newborns only accumulate measurable toxic Phenylalanine blood buildup AFTER ingesting dietary breastmilk/formula protein for ≥ 24 hours</mark> (early cord blood yields false negatives!), and confirm lifelong <mark>low-phenylalanine special formula diet</mark> avoiding meats/eggs/dairy/aspartame if positive!' },
      { key: 'C', text: 'Glucose water feeds work better than milk for PKU screen.' },
      { key: 'D', text: 'PKU fades cleanly by age 5 without diet changes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In utero, mom’s placenta clears fetal phenylalanine cleanly; baby must drink <mark>≥ 24 hours of real breastmilk or protein formula</mark> so abnormal enzyme deficits reveal themselves cleanly on the heel-stick filter card (note if Mom has PKU, strict diet prevents maternal-PKU brain teratogenicity too, and avoid <mark>Aspartame/Equal artificial sweeteners</mark> lifelong!).',
    distractorAudit: {
      A: 'Wrong Reason: Heels stick easily for glucose earlier; enzyme protein digestion is why PKU waits ≥ 24h.',
      B: 'Correct Timing & Diet: ≥ 24h protein feeds before screen + lifelong low-phenylalanine/zero-aspartame diet if positive.',
      C: 'Invalid Screen: Water contains zero phenylalanine protein.',
      D: 'Permanent Intellectual Disability Risk: Skipping diet causes severe brain injury.'
    },
    masteryRule: 'PKU Heel-Stick Screen = Must Feed Breastmilk/Formula ≥ 24 Hrs First (Else False Negative!) + Positive Child Bans High-Protein Meat/Dairy/Eggs & Aspartame (NutraSweet)!'
  },
  {
    id: 'ob-nb-15',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examining a healthy full-term newborn’s <mark>cranial fontanels</mark> while calm and upright, which observation triggers an <mark>urgent neurological or hydration escalation</mark> rather than reassurance?',
    cues: 'Infant Fontanel Assessment | <mark>Bulging Tense = High ICP; Sunken = Dehydration</mark>',
    options: [
      { key: 'A', text: 'Diamond-shaped anterior fontanel soft, flat, gently pulsing smoothly with heartbeat (normally closes by <mark>12–18 months</mark>; triangle posterior closes by <mark>6–8 weeks / 2–3 mo</mark>).' },
      { key: 'B', text: '<mark>Tense, rigid bulging anterior fontanel while infant rests quietly (increased ICP / meningitis / hydrocephalus!) OR deeply sunken fontanel (significant dehydration)</mark>.' },
      { key: 'C', text: 'Anterior fontanel bulging briefly only during intense screaming crying spells then flattening immediately when comforted.' },
      { key: 'D', text: 'Slight asymmetric head molding overlapping skull sutures on Day 1 resolving by Day 4.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact normal closure dates (<mark>Posterior = 2 months; Anterior = 12–18 months</mark>) and resting states: brief crying raises venous bulging transiently, yet a <mark>tense bulging fontanel at calm rest</mark> signals meningitis/bleed/hydrocephalus, while a <mark>sunken crater</mark> warns of dehydration!',
    distractorAudit: {
      A: 'Normal Finding: Flat/soft pulsing + exact closure dates.',
      B: 'Correct Abnormal Red Flags: Resting bulge = High ICP; Sunken = Dehydration.',
      C: 'Expected Physiology: Crying raises intrathoracic venous pressure momentarily.',
      D: 'Normal Vaginal Molding: Overlapping sutures normalize smoothly in days.'
    },
    masteryRule: 'Fontanels = Posterior Closes ~2 Mo; Anterior Closes 12–18 Mo! Calm Resting Bulge = Increased ICP / Meningitis; Sunken = Dehydration!'
  },
  {
    id: 'ob-nb-16',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>newborn heat-loss mechanism</mark> occurs when an unbundled wet newborn lies directly onto a <mark>cold unheated metal exam scale</mark> vs. near an <mark>icy drafty glass window</mark>?',
    cues: '4 Mechanisms of Newborn Heat Loss | <mark>Conduction • Convection • Evaporation • Radiation</mark>',
    options: [
      { key: 'A', text: 'Cold metal touch = Radiation; Glass cold wall across room = Conduction.' },
      { key: 'B', text: '<mark>Cold scale contact = Conduction (pre-warm scale + paper barrier!)</mark>; <mark>Cold window across room without touching = Radiation (move bassinet away from cold windows!)</mark>; Wet vernix/bath = Evaporation (dry STAT!); AC air draft = Convection.' },
      { key: 'C', text: 'Evaporation is eliminated by never bathing babies gently.' },
      { key: 'D', text: 'Convection applies only to microwave warming.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clean physics matches bedside prevention instantly: <mark>Evaporation</mark> (wet amniotic fluid → dry right away & remove wet blankets!); <mark>Conduction</mark> (direct cold object → cover scale/warm stethoscope/place skin-to-skin!); <mark>Convection</mark> (air currents → close doors/shield bassinet!); <mark>Radiation</mark> (heat radiating toward cold exterior glass walls → keep bassinet away from windows!).',
    distractorAudit: {
      A: 'Swapped Definitions: Direct touch = Conduction; Distant cold wall = Radiation.',
      B: 'Correct 4 Mechanisms & Fixes.',
      C: 'Evaporation Trap: Drying birth wetness immediately stops main post-delivery evaporation.',
      D: 'Physics Error.'
    },
    masteryRule: '4 Heat Losses = Evaporation (Wet → Dry STAT), Conduction (Cold Surface → Warm Blanket/Skin-to-Skin), Convection (AC Drafts → Shield), Radiation (Cold Window → Move Crib Away!).'
  },
  {
    id: 'ob-nb-17',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting a term newborn’s diapers over the first week of life, which <mark>stool transition and wet-diaper hydration milestone</mark> confirms healthy intake rather than <mark>delayed Cystic Fibrosis bowel obstruction or severe dehydration</mark>?',
    cues: 'Newborn Output Milestones | <mark>Meconium < 24–48h • "Brick-Dust" Urate Warning • ≥ 6 Wet/Day by Day 4–6</mark>',
    options: [
      { key: 'A', text: 'No passage of any dark tarry meconium within first 48 hours accompanied by distended belly and bilious green vomiting.' },
      { key: 'B', text: '<mark>First void + black sticky meconium passed within 24–48 hours</mark>, shifting smoothly to greenish-brown transitional (Day 3–4) → <mark>seedy yellow mustard stools (breastfed)</mark>, reaching <mark>≥ 6–8 clear pale wet diapers daily once milk increases Day 4–5</mark>.' },
      { key: 'C', text: 'Persistent rusty-red brick-dust uric acid crystal stains on Day 6 with zero wet urine.' },
      { key: 'D', text: 'Thick painful ribbon stools.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Failure to pass <mark>meconium by 24–48 hours</mark> triggers immediate workup for <mark>Hirschsprung disease, Cystic Fibrosis meconium ileus, or imperforate anus</mark>! Brief pinkish "brick-dust" urate crystals Day 1–2 resolve once milk surges—persistence past Day 3–4 with < 6 wet diapers flags dehydration!',
    distractorAudit: {
      A: 'Obstruction Emergency: Absent meconium > 24–48h + green bilious vomit + distention = Hirschsprung/CF ileus/atresia!',
      B: 'Correct Healthy Milestones.',
      C: 'Dehydration Alert: Late uric brick-dust past Day 3 means starving/dehydrated infant needing feeding review!',
      D: 'Hirschsprung Alert: Ribbon stools signal aganglionic stricture.'
    },
    masteryRule: 'Newborn Outputs = Pee & Black Sticky Meconium ≤ 24–48h (No Meconium + Green Vomit = Hirschsprung/CF Ileus!) → Day 5+ ≥ 6 Wet Diapers/Day + Seedy Yellow Breastmilk Stool!'
  },
  {
    id: 'ob-nb-18',
    domains: ['newborn'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Before clearing a 2-day-old newborn for hospital discharge home, which <mark>critical pre-discharge screening battery</mark> MUST verify normal completion?',
    cues: 'Mandatory Newborn Pre-Discharge Screens | <mark>CCHD Pulse Ox • Hearing • Bilirubin • Car Seat • PKU</mark>',
    options: [
      { key: 'A', text: 'Only weigh infant once at minute 1 without checking hearing or congenital heart saturation.' },
      { key: 'B', text: '<mark>Critical Congenital Heart Disease (CCHD) pre/post-ductal SpO2 screen (right hand vs foot ≥ 24h), universal Newborn Hearing screen, Bilirubin risk check, ≥ 24h milk-challenged Metabolic PKU screen, Hep B/Vit K record, AND rear-facing 5-point Car Seat safety check in back seat</mark>!' },
      { key: 'C', text: 'Install car seat strictly forward-facing directly in front passenger airbag seat for watching closely.' },
      { key: 'D', text: 'Allow newborn co-sleeping safely under fluffy pillows between parents.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Standard national AAP discharge screens catch silent ductal-dependent congenital heart defects (<mark>Right hand + Foot SpO2 ≥ 95% with ≤ 3% difference at 24h!</mark>), deafness, early hyperbilirubinemia, PKU/hypothyroid disorders, and ensure safe <mark>rear-facing back-seat car travel</mark>.',
    distractorAudit: {
      A: 'Missed Lethal Screens: CCHD heart screening prevents fatal post-discharge ductus closure shock.',
      B: 'Correct Complete Checklist.',
      C: 'Fatal Car Crash Trap: ALWAYS keep infants/toddlers rear-facing in the BACK SEAT until ≥ 2 yrs (or max rear-facing car-seat height/weight limit)!',
      D: 'SIDS Suffocation Hazard.'
    },
    masteryRule: 'Newborn Discharge Musts = CCHD Screen (Right Hand & Foot ≥ 95% & ≤ 3% Diff @ 24h) + Hearing + Bili + ≥ 24h PKU + Rear-Facing Back Seat (Chest Clip at Armpit Level!).'
  },
  {
    id: 'ob-nb-19',
    domains: ['newborn'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which physical findings reflect <mark>normal harmless newborn physiologic quirks</mark> requiring brief parent reassurance rather than alarming invasive interventions? (Select all that apply.)',
    cues: 'Normal Harmless Newborn Variations | <mark>Pseudomenstruation • Epstein Pearls • Molding • Newborn Gyno</mark>',
    options: [
      { key: 'A', text: 'Transient white vaginal discharge or brief scanty <mark>blood-tinged pseudomenstruation</mark> and mild bilateral breast bud swelling (<mark>witch’s milk</mark> — DO NOT squeeze!) caused by withdrawing maternal pregnancy estrogen.' },
      { key: 'B', text: '<mark>Epstein pearls</mark>: small harmless white epithelial cysts along hard palate roof disappearing spontaneously.' },
      { key: 'C', text: '<mark>Positive Babinski plantar fanning</mark> (toes flare upward cleanly on sole stroke until ~1–2 yrs age) and symmetric Moro/rooting/sucking reflexes.' },
      { key: 'D', text: 'Continuous forceful green bilious vomiting every feeding with visible abdominal peristaltic waves.' },
      { key: 'E', text: 'Transient uncoordinated eye crossing briefly (<mark>pseudostrabismus</mark>) during first weeks (refer ONLY if persistent beyond 4–6 months!).' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Maternal hormone withdrawal causes normal temporary breast engorgement & pseudomenstruation (never squeeze baby breasts!); Epstein pearls stay benign; upward Babinski fanning is NORMAL in infants < 1–2 years (opposite adults!); transient eye crossing settles by ~4–6 months.',
    distractorAudit: {
      A: 'Correct Normal Hormonal Finding.',
      B: 'Correct Benign Oral Cyst.',
      C: 'Correct Infant Neuro Reflex: Babinski toes UP = Normal until ~12–24 months!',
      D: 'Surgical GI Emergency: Green bilious emesis in a newborn = Malrotation/Volvulus/Obstruction STAT!',
      E: 'Correct Normal Ocular Transition.'
    },
    masteryRule: 'Normal Newborn Quirks = Pseudomenstruation/Breast Buds (Don’t Squeeze!), Epstein Pearls, Upward Babinski (< 1–2 Yrs!), Acrocyanosis (< 48h!), Pseudostrabismus (< 4–6 Mo!).'
  },
  {
    id: 'ob-nb-20',
    domains: ['newborn'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Assessing gestational age using the <mark>New Ballard Score</mark>, which physical cues cleanly characterize a <mark>true Preterm (< 37 wks) vs. Post-Term (> 42 wks) newborn</mark>? (Select all accurate matches.)',
    cues: 'Gestational Maturity Assessment | <mark>Preterm vs Post-Term Skin • Ear Recoil • Creases</mark>',
    options: [
      { key: 'A', text: '<mark>Preterm (< 37 wk)</mark>: abundant lanugo fuzz, smooth minimal plantar creases only anteriorly, thin translucent gelatinous skin, floppy slow ear recoil ("unfolded flat ear"), flat nipples, undescended testes/gaping labia.' },
      { key: 'B', text: '<mark>Post-Term (> 42 wk)</mark>: cracked parchment-dry peeling skin, ZERO lanugo/vernix, deep plantar sole creases covering 100% heel, long overgrown fingernails, meconium-stained nails/cord, and <mark>high risk for Meconium Aspiration & Hypoglycemia</mark>.' },
      { key: 'C', text: '<mark>Term (37–41 wk)</mark>: stiff instant ear recoil cartilage, plantar creases ≥ 2/3 sole, descended rugated scrotum / labia majora covering minora.' },
      { key: 'D', text: 'Preterm newborns normally sit with 100% tight flexed square-window wrist 0° recoil and zero lanugo.' },
      { key: 'E', text: 'Small-for-Gestational-Age (SGA) infants need strict temperature & early glucose checks identically to LGA/IDM infants!' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Ballard maturity tracks cartilage stiffness, breast bud, creases, lanugo, and flexion: preterm babies stay limp, smooth-soled, furry, and thin-skinned; post-term babies look skinny/parchment-peeling/meconium-stained; BOTH SGA and LGA infants crash into hypothermia and hypoglycemia!',
    distractorAudit: {
      A: 'Correct Preterm Profile.',
      B: 'Correct Post-Term Profile.',
      C: 'Correct Term Profile.',
      D: 'Opposite Posture: Preterms show wide floppy limp "scarf sign" and obtuse 90° angles.',
      E: 'Correct Risk Recognition: SGA lacks glycogen fat stores; LGA/IDM carries excess insulin—BOTH crash into hypoglycemia!'
    },
    masteryRule: 'Preterm = Smooth Soles, Floppy Ear/Tone, Abundant Lanugo/Vernix; Post-Term = Zero Vernix, Peeling Cracked Skin, Full Sole Creases, Meconium Risk; BOTH SGA & LGA = High Hypoglycemia & Cold Risk!'
  },
  {
    id: 'ob-nb-21',
    domains: ['newborn'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>Car Seat Safety Guidelines (AAP)</mark> must nurses verify at the bedside BEFORE discharging a term or preterm newborn home? (Select all that apply.)',
    cues: 'Infant Car Seat Laws | <mark>Rear-Facing Back Seat • Harness At/Below Shoulders • Armpit Chest Clip</mark>',
    options: [
      { key: 'A', text: 'Place infant <mark>REAR-FACING in the BACK SEAT (center back ideal)</mark>—NEVER in front of an active passenger airbag!' },
      { key: 'B', text: 'Thread 5-point shoulder harness straps <mark>AT OR SLIGHTLY BELOW newborn’s shoulders</mark> for rear-facing seats and fasten retainer chest clip strictly at <mark>armpit level</mark>!' },
      { key: 'C', text: 'Remove bulky winter snowsuits underneath straps (harness tight so you CANNOT pinch excess webbing at shoulder—place warm blanket OVER buckled harness instead!).' },
      { key: 'D', text: 'Complete a <mark>90–120 minute Car-Seat Tolerance Challenge</mark> beforehand for preterm infants <mark>< 37 weeks</mark> watching SpO2/apnea/bradycardia cleanly.' },
      { key: 'E', text: 'Turn seat forward-facing right at age 6 months and 16 lb.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Preventing motor-vehicle fatalities keeps children rear-facing in back seat until age ≥ 2+ / seat max height-weight limit, keeps chest clips at armpit height without fluffy snowsuit padding compromising buckle tension, and runs car-seat O2 checks pre-discharge on preemies!',
    distractorAudit: {
      A: 'Correct Mandate: Airbags crush rear-facing seats fatally.',
      B: 'Correct Fit: Straps AT/BELOW shoulders rear-facing; chest clip at armpit (not soft belly!).',
      C: 'Correct Safety: Puffy coats compress in crashes leaving huge slack—blanket OVER straps only.',
      D: 'Correct Preterm Protocol: Evaluates head-slump airway apnea in upright angle pre-discharge.',
      E: 'Safety Violation: AAP mandates rear-facing as long as possible up to max car-seat limit (at least ≥ 2 years!).'
    },
    masteryRule: 'Car Seat = Rear-Facing Back Seat (Until Max Limit ≥ 2+ Yrs) + Straps At/Below Shoulders + Clip at ARMPITS + Zero Bulky Coats Under Straps + Preemie 90m Tolerance Test!'
  },
  {
    id: 'ob-nb-22',
    domains: ['newborn'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspecting an immediate <mark>Newborn Resuscitation (NRP) Scenario</mark> where a newborn is delivered limp, apneic, and pale with HR <mark>70 bpm</mark> despite initial warming/drying/gentle foot rub stimulation, which immediate NRP priorities follow cleanly? (Select all that apply.)',
    cues: 'Neonatal Resuscitation Program (NRP) | <mark>HR < 100 → Positive Pressure Ventilation First 60s ("Golden Minute")</mark>',
    options: [
      { key: 'A', text: 'Initiate <mark>Positive Pressure Ventilation (PPV via bag-mask at 40–60 breaths/min, starting 21% room air for ≥ 35 wks!)</mark> immediately within the "Golden Minute" (60 sec) whenever apneic or HR < 100 bpm!' },
      { key: 'B', text: 'Position head gently in neutral <mark>"sniffing" alignment</mark> (avoid hyperextending delicate soft newborn trachea!).' },
      { key: 'C', text: 'Apply pre-ductal <mark>pulse oximeter strictly onto the RIGHT hand/wrist</mark> and ECG leads for continuous true heart rate.' },
      { key: 'D', text: 'Start immediate chest compressions if HR remains <mark>< 60 bpm despite 30 seconds of effective ventilating PPV</mark> (3:1 compression-to-ventilation ratio = 90 compressions + 30 breaths/min!).' },
      { key: 'E', text: 'Blast 100% pure oxygen immediately straight onto every crying vigorous term newborn automatically.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Newborn resuscitation hinges on <mark>VENTILATION</mark> (almost all neonatal arrests stem from lung hypoxia!): HR < 100 / apnea = <mark>PPV (21% room air term; 21–30% preterm) in Golden Minute</mark> with neutral sniffing head & Right-wrist pre-ductal SpO2; compress ONLY if HR < 60 after 30s effective ventilation (3:1 ratio)!',
    distractorAudit: {
      A: 'Correct Golden Minute Priority: Ventilation corrects 95% of newborn bradycardias.',
      B: 'Correct Airway Angle: Overextension collapses soft cartilage.',
      C: 'Correct Pre-Ductal Site: Right wrist measures true brain/heart oxygen before PDA mixing.',
      D: 'Correct NRP Compression Trigger: < 60 bpm AFTER 30s good PPV → 3:1 compressions + 100% O2 + Epinephrine.',
      E: 'Retinopathy/Hyperoxia Hazard: Unneeded 100% oxygen damages preterm retinas (ROP) and alveoli—start term PPV at 21%!'
    },
    masteryRule: 'NRP Newborn Rescue = Warm/Dry/Stimulate → HR < 100 or Apnea = PPV (21% Term, 40–60/min) → HR < 60 After 30s Good PPV = Chest Compressions (3:1) + 100% O2 + Epi!'
  },
  {
    id: 'ob-nb-23',
    domains: ['newborn'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>newborn danger warnings</mark> MUST parents be taught thoroughly before hospital discharge requiring immediate pediatrician/ED contact? (Select all that apply.)',
    cues: 'Newborn Home Red Flags | <mark>Fever • Lethargy • Dehydration • Bilious Vomiting • Respiratory</mark>',
    options: [
      { key: 'A', text: '<mark>Axillary/rectal temperature ≥ 38.0°C (100.4°F) OR stubborn hypothermia < 36.1°C (97°F)</mark> even after skin-to-skin warming.' },
      { key: 'B', text: '<mark>Forceful projectile or green/yellow bile-stained vomiting</mark>, refusing 2 consecutive feedings, or extreme lethargy difficult to wake.' },
      { key: 'C', text: '<mark>Fewer than 6 wet diapers/day (by Day 4–5)</mark>, sunken fontanel, or dry crying without tears.' },
      { key: 'D', text: '<mark>Spreading redness/pus/foul odor at umbilical cord/circumcision</mark>, bluish central tongue/lips, or <mark>grunting/retractions/flaring</mark>.' },
      { key: 'E', text: 'Frequent normal sneezing cleaning nose naturally and hiccuping smoothly after feeding.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Newborn sepsis presents deceptively with temperature instability (fever 100.4°F OR low temp < 97°F!), poor feeding, lethargy, and breathing distress; any baby < 28–60 days with fever ≥ 38.0°C (100.4°F) requires immediate full ED sepsis workup!',
    distractorAudit: {
      A: 'Correct Sepsis Red Flag.',
      B: 'Correct GI/Neuro Emergency.',
      C: 'Correct Dehydration Warning.',
      D: 'Correct Infection/Airway Warning.',
      E: 'Normal Reflexes: Newborns sneeze and hiccup normally to clear nasopharynx without illness.'
    },
    masteryRule: 'Newborn < 2 Mo Temp ≥ 38.0°C (100.4°F) OR < 36.1°C = ED STAT! Red Flags = Poor Feed, Lethargy, < 6 Wet Diapers, Green/Projectile Vomit, Grunting/Flaring, Cord Pus!'
  }
];
