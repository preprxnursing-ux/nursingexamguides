// Critical Care Part 1 Question Bank
// Covers: crit-cardiac, crit-hf-shock, crit-resp-vent, crit-endocrine
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_CRITICAL_1 = [
  // ==================== DOMAIN 46: crit-cardiac (16 Single + 6 SATA = 22 new; +7 existing = 29 total) ====================
  {
    id: 'cc-cd-01',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 62-year-old man arrives in the ED diaphoretic with <mark>crushing substernal chest pain radiating to his left jaw</mark>, BP 148/88, HR 96, SpO2 97%, and a 12-lead ECG within 6 minutes showing <mark>3 mm ST-segment elevations in leads II, III, and aVF (inferior wall STEMI)</mark>. Right-sided lead V4R also shows ST elevation. Which medication MUST the nurse <mark>QUESTION AND HOLD</mark>?',
    cues: 'Inferior/Right Ventricular Wall STEMI Trap | <mark>Leads II, III, aVF + V4R Involvement → Preload-Dependent RV Infarct! HOLD NITROGLYCERIN & MORPHINE (Venodilation Crashes BP Into Shock!); Give 0.9% NS Bolus & PCI STAT!</mark>',
    options: [
      { key: 'A', text: 'Chewed non-enteric-coated aspirin 324 mg.' },
      { key: 'B', text: '<mark>Sublingual or IV NITROGLYCERIN — right ventricular infarction (II, III, aVF + V4R) depends critically on preload; venodilators crash preload and cause refractory hypotension!</mark>' },
      { key: 'C', text: 'Immediate activation of primary Percutaneous Coronary Intervention (PCI) lab (< 90 min door-to-balloon).' },
      { key: 'D', text: 'Continuous cardiac telemetry and IV heparin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic Critical Care / Galen/Chamberlain high-yield trap! <mark>Leads II, III, aVF = Inferior STEMI</mark> (Right Coronary Artery), which frequently extends into the <mark>Right Ventricle (check V4R!)</mark>. The infarcted right ventricle acts like a stiff conduit that CANNOT pump blood forward to the lungs unless venous preload stays high! <mark>Nitroglycerin and morphine venodilate sharply and drop BP to 60/30</mark>—give gentle <mark>0.9% NS fluid bolus</mark> and rush to <mark>PCI</mark>!',
    distractorAudit: {
      A: 'Life-Saving Standard: Aspirin (non-enteric chewed!) cuts STEMI mortality immediately.',
      B: 'Correct Lethal Trap: Nitroglycerin (and morphine/diuretics!) crashes preload in RV inferior MI!',
      C: 'Gold-Standard Reperfusion: Primary PCI < 90 min is urgent target.',
      D: 'Standard ACS Bundle: Telemetry & anticoagulation support safe reperfusion.'
    },
    masteryRule: 'STEMI Leads II, III, aVF + V4R = Right Ventricular Infarct → HOLD Nitroglycerin/Morphine/Diuretics (Preload-Dependent → Fluids + PCI)!'
  },
  {
    id: 'cc-cd-02',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A telemetry monitor alarms showing narrow-complex regular tachycardia at <mark>194/min (SVT)</mark> in a patient who is <mark>alert, BP 118/76, with mild palpitations</mark>. Vagal Valsalva maneuvers fail to slow the rhythm. What is the exact <mark>FIRST-LINE drug & administration technique</mark>?',
    cues: 'Stable SVT Rapid Bolus | <mark>ADENOSINE 6 mg IV Rapid Push (< 1–2 Sec!) Directly Into Large Proximal Vein + Instant 20 mL Saline Flush + Brief Asystole Expected on Monitor!</mark>',
    options: [
      { key: 'A', text: 'Infuse adenosine 6 mg diluted in 100 mL D5W slowly over 30 minutes.' },
      { key: 'B', text: '<mark>Administer ADENOSINE 6 mg FAST IV push over 1–2 seconds into the closest proximal large-bore IV (antecubital), followed IMMEDIATELY by a 20 mL normal saline flush while recording ECG strip (brief ~3–6 sec flatline asystole pause expected)</mark>.' },
      { key: 'C', text: 'Administer unsynchronized defibrillation shock at 200 Joules immediately.' },
      { key: 'D', text: 'Give IV atropine 1 mg push.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Adenosine has an ultra-short half-life < 10 seconds</mark>! Slow infusion breaks it down before it even touches the AV node! Use <mark>two-syringe stopcock method</mark>: slam <mark>6 mg FAST (1–2 sec) + 20 mL NS flush right behind it</mark> (may repeat 12 mg if ineffective). Warn the awake patient they’ll feel a <mark>brief 5-second chest pressure/impending doom flash</mark> while a short asystole pause resets sinus rhythm! Unstable SVT (hypotension/chest pain/confusion) gets <mark>SYNCHRONIZED cardioversion</mark> (NOT unsync shock)!',
    distractorAudit: {
      A: 'Zero Efficacy: Slow infusion destroys adenosine in < 10 seconds before reaching the AV node.',
      B: 'Correct Exact Technique: Rapid proximal IV push + instant 20 mL flush + warn patient of brief pause/flush.',
      C: 'VFib Hazard: Unsynchronized shock on a pulse-present narrow SVT can deliver on the T wave and trigger fatal R-on-T VFib!',
      D: 'Wrong Direction: Atropine speeds up bradycardia, worsening tachycardia!'
    },
    masteryRule: 'Stable SVT Post-Vagal = Adenosine 6 mg SLAM Fast (1–2 Sec) + Instant 20 mL NS Flush! Unstable Pulse Tachycardia = SYNCHRONIZED Cardioversion!'
  },
  {
    id: 'cc-cd-03',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'The ICU monitor shows wide-complex bizarre chaotic oscillations (<mark>Ventricular Fibrillation / Pulseless VTach</mark>). The nurse checks the patient and confirms <mark>NO responsiveness, NO normal breathing, and NO carotid pulse</mark>. What single emergency action takes ABSOLUTE priority over medications?',
    cues: 'Pulseless VFib / VTach Rescue | <mark>High-Quality CPR Chest Compressions + Immediate UNSYNCHRONIZED DEFIBRILLATION (Shock ASAP! Epinephrine 1 mg After 2nd Shock, Amiodarone 300 mg After 3rd Shock)</mark>',
    options: [
      { key: 'A', text: 'Press the SYNC button on the defibrillator to deliver synchronized cardioversion at 50 J.' },
      { key: 'B', text: '<mark>Begin immediate high-quality CPR compressions while charging the defibrillator and deliver an IMMEDIATE UNSYNCHRONIZED DEFIBRILLATION shock (biphasic 120–200 J; monophasic 360 J), then resume CPR immediately for 2 minutes</mark>.' },
      { key: 'C', text: 'Administer IV adenosine 6 mg STAT before touching chest.' },
      { key: 'D', text: 'Draw arterial blood gas and check potassium level first.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ACLS shock rules cold: <mark>PULSELESS VFib / VTach = UNSYNCHRONIZED DEFIBRILLATION STAT + CPR</mark> (Sync button fails to fire in chaotic VFib because there are no R waves to sync to!). Shockable rhythm drug cycle: <mark>Shock 1 → CPR → Rhythm check/Shock 2 → CPR + Epinephrine 1 mg IV Q3–5m → Shock 3 → CPR + Amiodarone 300 mg IV (then 150 mg)</mark>. Non-shockable (<mark>Asystole / PEA</mark>) = <mark>NO SHOCK — High-quality CPR + Epinephrine 1 mg STAT + Fix H’s & T’s</mark>!',
    distractorAudit: {
      A: 'Device Freeze Trap: SYNC mode won’t shock VFib cleanly because no organized QRS R-waves exist!',
      B: 'Correct Priority Rescue: CPR + immediate unsynchronized defibrillation saves myocardium within seconds.',
      C: 'Useless/Wrong Rhythm: Adenosine doesn’t treat ventricular arrest.',
      D: 'Fatal Delay: Never delay chest compressions/defib for labs.'
    },
    masteryRule: 'Shockable Arrest (VFib / Pulseless VT) = CPR + UNSYNCHRONIZED DEFIB STAT! Non-Shockable (Asystole / PEA) = NO SHOCK, CPR + Epinephrine + Fix H’s & T’s!'
  },
  {
    id: 'cc-cd-04',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A telemetry patient receiving IV haloperidol and sotalol with serum potassium 2.9 mEq/L develops a <mark>twisting polymorphic wide-complex ventricular tachycardia ("ribbon twisting around baseline")</mark>. Which specific emergency medication MUST the nurse administer IV STAT for <mark>TORSADES DE POINTES</mark>?',
    cues: 'Torsades de Pointes Rescue | <mark>Prolonged QTc (> 500 ms) → Twisting Polymorphic VTach → IV MAGNESIUM SULFATE 1–2 g Over 5–15 Min + Stop QTc-Prolonging Meds & Fix K+!</mark>',
    options: [
      { key: 'A', text: 'IV Amiodarone 300 mg push.' },
      { key: 'B', text: '<mark>IV MAGNESIUM SULFATE (1–2 g bolus diluted over 5–15 min; or immediate unsync defib if pulseless!), discontinue QT-prolonging drugs, and replace low potassium</mark>.' },
      { key: 'C', text: 'IV Calcium gluconate 1 g push.' },
      { key: 'D', text: 'IV Digoxin 0.5 mg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Giving <mark>amiodarone/procainamide/sotalol</mark> to Torsades actually <mark>LENGTHENS the QTc further</mark> and worsens twisting arrest! Immediate specific drug for Torsades de Pointes = <mark>IV MAGNESIUM SULFATE 1–2 g</mark> (stabilizes myocardial repolarization immediately!) + <mark>unsync defibrillation if pulseless</mark> + overdrive pacing/isoproterenol if bradycardic + fix low K+!',
    distractorAudit: {
      A: 'QTc Worsening Trap: Class III antiarrhythmics like amiodarone/sotalol lengthen QT and perpetuate Torsades!',
      B: 'Correct Specific Rescue: IV Magnesium Sulfate is ACLS #1 targeted treatment for Torsades de Pointes.',
      C: 'Wrong Rhythm/Electrolyte: Calcium gluconate stabilizes hyperkalemic peaked T waves, not hypokalemic Torsades.',
      D: 'Toxic Miss: Does not terminate polymorphic VT.'
    },
    masteryRule: 'Twisting Ribbon VTach (Torsades de Pointes, QTc > 500 ms) = IV MAGNESIUM SULFATE 1–2 g STAT + Defib If Pulseless (Avoid Amiodarone/Sotalol)!'
  },
  {
    id: 'cc-cd-05',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An elderly patient post-inferior MI develops a rhythm strip with <mark>completely dissociated P waves (rate 84/min) and regular independent wide QRS complexes (rate 34/min) — P waves march steadily right through QRS/T waves</mark>, alongside <mark>BP 74/42 mmHg and confusion</mark>. Identify this block and priority emergency intervention.',
    cues: '3rd-Degree Complete AV Heart Block | <mark>Atria (P) & Ventricles (QRS) Completely Dissociated ("If P’s and Q’s Don’t Agree, You Have a 3rd Degree!") + Unstable Symptomatic → TRANSCUTANEOUS PACING STAT!</mark>',
    options: [
      { key: 'A', text: 'First-degree AV block — observe routinely without pacing.' },
      { key: 'B', text: '<mark>Third-degree (Complete) AV Heart Block with symptomatic hypotension — initiate immediate TRANSCUTANEOUS PACING (plus analgesics/sedation once capturing!) and prepare dopamine/epinephrine drip & permanent pacemaker</mark>.' },
      { key: 'C', text: 'Administer IV metoprolol 5 mg push to slow atrial P-wave rate.' },
      { key: 'D', text: 'Wait for oral atropine capsules to work over 2 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the heart-block poem: <mark>"PR gets longer, longer, drops = Wenckebach (Type I); Some Ps don’t get through = Mobitz II (needs pacemaker!); If Ps & Qs don’t agree = 3rd Degree Complete Block!"</mark> In 3rd-degree block, atropine works only at the AV node (often FAILS on infranodal wide-QRS escape beats!)—so go straight to <mark>TRANSCUTANEOUS PACING (TCP) pads STAT</mark> (verify mechanical radial/femoral pulse with every pacing spike!) + sedation/pain control!',
    distractorAudit: {
      A: 'Fatal Miss: First-degree block has constant PR > 0.20s with 1:1 conduction—NOT complete dissociation at HR 34 and shock BP 74/42!',
      B: 'Correct Rescue: Unstable 3rd-degree block = immediate Transcutaneous Pacing (verify mechanical pulse capture!) + catecholamine bridge.',
      C: 'Fatal Asystole Error: Beta-blockers kill remaining ventricular escape rhythm!',
      D: 'Too Slow & Wrong Route: Complete infranodal block fails oral/IV atropine.'
    },
    masteryRule: 'Symptomatic 2nd-Deg Type II or 3rd-Degree Heart Block ("P’s & Q’s Don’t Agree") → Immediate TRANSCUTANEOUS PACING (Verify Pulse Capture!)!'
  },
  {
    id: 'cc-cd-06',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting the telemetry strip of a patient with a <mark>newly implanted VVI permanent pacemaker (set at 70 bpm)</mark>, the nurse notes <mark>vertical pacemaker spikes occurring at 70/min WITH NO QRS complex immediately following several spikes</mark>, while HR palpates at <mark>44/min</mark>. What malfunction is present?',
    cues: 'Pacemaker Malfunction Recognition | <mark>Spike Without QRS Immediately Following = FAILURE TO CAPTURE! (vs Spike Falling Inside/Right On Own Beats = Failure to Sense! vs No Spike At All = Failure to Pace!)</mark>',
    options: [
      { key: 'A', text: '<mark>FAILURE TO CAPTURE (lead dislodgement, battery depletion, fibrosis, or low mA output — pacemaker fires spike, myocardium fails to depolarize/contract)</mark>.' },
      { key: 'B', text: 'Failure to sense (oversensing or undersensing).' },
      { key: 'C', text: 'Normal expected biventricular resynchronization.' },
      { key: 'D', text: 'Normal pacemaker standby sleep mode.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Nail the 3 Pacemaker Errors easily: (1) <mark>Failure to PACE</mark> = HR < preset rate with <mark>NO spike</mark> when needed! (2) <mark>Failure to CAPTURE</mark> = <mark>Spike APPEARS, followed by NO QRS</mark> (treat temporarily by turning onto <mark>LEFT SIDE</mark> if transvenous tip shifted, raising mA, & notify MD STAT)! (3) <mark>Failure to SENSE</mark> = Pacemaker ignores native QRS and fires <mark>spike RIGHT ON T-wave/QRS</mark> (risks R-on-T VFib)! Discharge rule: <mark>NO arm raise > shoulder / heavy lifting > 5–10 lb on pacemaker side × 4–6 wk, NO MRI (unless MRI-conditional), avoid strong magnets/security wands over chest!</mark>',
    distractorAudit: {
      A: 'Correct Diagnosis: Vertical spike NOT followed by a QRS depolarization = Failure to Capture.',
      B: 'Wrong Pattern: Failure to sense fires erratic extra spikes on top of the patient’s own QRS/T waves.',
      C: 'Unsafe Miss: Missing QRS after spikes drops cardiac output into syncope/arrest!',
      D: 'False Term: Demand standby pauses spikes ONLY when intrinsic HR EXCEEDS 70, NOT when intrinsic HR drops to 44!'
    },
    masteryRule: 'Pacemaker Malfunctions: No Spike Below Rate = Fail to Pace | Spike With NO QRS = Fail to CAPTURE | Spike On Native T/QRS = Fail to SENSE!'
  },
  {
    id: 'cc-cd-07',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two days after blunt steering-wheel chest trauma (or post-open-heart CABG surgery when chest-tube output suddenly stops!), an ICU patient develops <mark>BECK TRIAD: hypotension 76/48, severely distended neck veins (JVD), and muffled distant heart sounds</mark>, plus <mark>pulsus paradoxus > 12 mmHg</mark>. What emergency requires immediate <mark>PERICARDIOCENTESIS</mark>?',
    cues: 'Cardiac Tamponade Emergency | <mark>Beck Triad = Hypotension + JVD + Muffled Heart Sounds (+ Pulsus Paradoxus & Sudden Chest Tube Stop!) → STAT Pericardiocentesis (NOT Fluid Restriction/Diuretics!)</mark>',
    options: [
      { key: 'A', text: '<mark>ACUTE CARDIAC TAMPONADE (obstructive shock from blood/fluid compressing ventricles inside stiff pericardial sac) → STAT PERICARDIOCENTESIS / pericardial window + gentle IV fluid preload bridge</mark>.' },
      { key: 'B', text: 'Tension pneumothorax with unilateral hyperresonance and tracheal deviation.' },
      { key: 'C', text: 'Acute mitral regurgitation causing loud holosystolic murmur.' },
      { key: 'D', text: 'Stable post-op fluid overload treated with IV furosemide 80 mg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember <mark>CARDIAC TAMPONADE = BECK TRIAD: (1) Hypotension (narrow pulse pressure!), (2) JVD, (3) Muffled heart sounds</mark> + <mark>pulsus paradoxus (> 10 mmHg SBP drop on inspiration)</mark> + <mark>equalized CVP/PADP pressures</mark>! Post-CABG <mark>mediastinal chest tube suddenly stopping drainage</mark> warns blood clotted inside the pericardium! Emergency = <mark>STAT PERICARDIOCENTESIS</mark> (never diuretics—diuretics drop filling pressure into instant PEA arrest!).',
    distractorAudit: {
      A: 'Correct Classic Diagnosis & Rescue: Beck triad + sudden stopped chest tube = Tamponade → STAT pericardiocentesis!',
      B: 'Contrast Obstructive Shock: Tension pneumothorax has ABSENT lung sounds on one side + tracheal shift (needle decompression), rather than muffled heart tones & equalized pressures.',
      C: 'Wrong Murmur: Tamponade muffles/silences heart sounds.',
      D: 'Fatal Error: Furosemide eliminates compensatory filling preload and triggers rapid PEA arrest in tamponade!'
    },
    masteryRule: 'Cardiac Tamponade ("Beck Triad") = Hypotension + JVD + Muffled Heart Sounds (+ Pulsus Paradoxus / Stopped CABG Tube) → STAT Pericardiocentesis!'
  },
  {
    id: 'cc-cd-08',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 68-year-old man with chronic uncontrolled hypertension suddenly screams of <mark>maximal "TEARING / RIPPING" chest pain radiating straight through to the interscapular back</mark>. Exam reveals <mark>BP 218/114 in the right arm vs 164/82 in the left arm</mark>, diminished radial pulse, and wide mediastinum on CXR. What is the IMMEDIATE blood-pressure/drug priority for <mark>AORTIC DISSECTION</mark>?',
    cues: 'Acute Aortic Dissection Emergency | <mark>Tearing Interscapular Back Pain + Asymmetric Arm BPs → Lower HR < 60 & SBP 100–120 IMMEDIATELY via IV BETA-BLOCKER FIRST (Esmolol/Labetalol) Then Nicardipine! (ZERO Anticoagulants/tPA!)</mark>',
    options: [
      { key: 'A', text: 'Administer IV alteplase (tPA) and heparin bolus immediately for suspected MI.' },
      { key: 'B', text: '<mark>Give IV BETA-BLOCKER FIRST (labetalol or esmolol) to drop heart rate (< 60) and shear force, plus nicardipine/clevidipine if needed (goal SBP 100–120 mmHg), and prep STAT CT angiogram & emergency vascular repair</mark>.' },
      { key: 'C', text: 'Infuse pure IV nitroprusside first without any beta-blocker.' },
      { key: 'D', text: 'Reassure client it is thoracic muscle strain and discharge with naproxen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge double trap! (1) Giving <mark>heparin/aspirin/tPA</mark> thinking "chest pain = MI" triggers fatal exsanguination into the pericardium/pleura! (2) Giving a vasodilator like <mark>nitroprusside FIRST before beta-blockade</mark> triggers reflex tachycardia that rips the intimal aortic tear wider! Rule: <mark>IV BETA-BLOCKER FIRST (esmolol/labetalol drops shear dp/dt + HR < 60!) → THEN vasodilator (nicardipine) if SBP still > 120</mark>!',
    distractorAudit: {
      A: 'Fatal Hemorrhage Trap: Thrombolytics/anticoagulants in aortic dissection cause lethal rupture!',
      B: 'Correct Anti-Impulse Rescue: Beta-blocker FIRST (cuts shear force & HR) → nicardipine/surgical repair.',
      C: 'Shear-Force Trap: Pure vasodilators cause reflex tachycardia that tears the dissection wider unless beta-blocked first!',
      D: 'Fatal Misdiagnosis: Tearing back pain + asymmetric arm BPs = aortic dissection!'
    },
    masteryRule: 'Aortic Dissection = Tearing Back Pain + Asymmetric Arm BPs → IV BETA-BLOCKER FIRST (Esmolol/Labetalol, HR < 60 / SBP 100–120), NEVER tPA/Heparin!'
  },
  {
    id: 'cc-cd-09',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client arrives with <mark>new-onset ATRIAL FIBRILLATION of UNKNOWN duration (irregularly irregular pulse, absent P waves, wavy fibrillatory baseline, HR 118, stable BP 126/78)</mark>. Why MUST the cardiologist verify <mark>3 weeks of therapeutic anticoagulation OR a Transesophageal Echocardiogram (TEE)</mark> BEFORE synchronized elective cardioversion?',
    cues: 'Atrial Fibrillation Embolic Stroke Guard | <mark>AFib > 48 Hr / Unknown Duration → Left Atrial Appendage Blood Clot Risk → TEE or 3 Wk Anticoagulation Pre-Cardioversion + 4 Wk Post-Cardioversion!</mark>',
    options: [
      { key: 'A', text: 'So the myocardium gains extra calcium reserves before shock.' },
      { key: 'B', text: '<mark>Because stagnant blood in fibrillating atria > 48 hours forms mural thrombi — restoring sudden strong atrial kick via cardioversion can dislodge a clot straight to the brain causing an EMBOLIC STROKE unless cleared via TEE or ≥ 3 weeks anticoagulation</mark>!' },
      { key: 'C', text: 'Because atrial fibrillation always switches into sinus bradycardia naturally in 48 hours.' },
      { key: 'D', text: 'To permanently lower serum troponin before sedation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know AFib’s two killers: (1) <mark>Rapid Ventricular Rate (RVR)</mark> cuts ventricular filling time → rate control with <mark>diltiazem, metoprolol, or amiodarone</mark>; (2) <mark>Atrial blood stasis > 48 hours (or unknown duration)</mark> forms left atrial appendage clots → shocking back to organized atrial contraction fires a <mark>massive embolic stroke</mark> unless cleared by <mark>TEE</mark> or <mark>≥ 3 wk pre- & 4 wk post-anticoagulation</mark>!',
    distractorAudit: {
      A: 'Wrong Physiology: Coagulation thrombus prevention—not calcium—drives TEE/anticoagulation.',
      B: 'Correct Stroke Physiology: Prevents atrial clot embolization upon restored atrial kick.',
      C: 'Untrue Natural Course: Uncontrolled AFib frequently persists or clots without treatment.',
      D: 'Unrelated.'
    },
    masteryRule: 'AFib (> 48 Hr / Unknown Duration) Pre-Cardioversion = MUST Clear Atrial Clot via TEE or ≥ 3 Wk Anticoagulation (+ 4 Wk After) to Prevent Embolic Stroke!'
  },
  {
    id: 'cc-cd-10',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Interpreting a pulmonary artery (<mark>Swan-Ganz</mark>) catheter in an ICU patient: <mark>CVP = 2 mmHg (low), PAWP (wedge) = 4 mmHg (low), Cardiac Output = 3.0 L/min (low), and SVR = 1,750 dynes·s/cm⁵ (high)</mark>. What exact hemodynamic shock state fits these numbers?',
    cues: 'Hemodynamic Profiling | <mark>Normal CVP 2–8, PAWP 6–12, CO 4–8, SVR 800–1200; Low CVP/PAWP + Low CO + High SVR = HYPOVOLEMIC SHOCK (Give Volume!)</mark>',
    options: [
      { key: 'A', text: '<mark>HYPOVOLEMIC SHOCK — empty venous return (low CVP & PAWP) drops cardiac output while intense compensatory vasoconstriction spikes SVR (needs rapid IV fluid/blood resuscitation)</mark>.' },
      { key: 'B', text: 'Cardiogenic shock (where PAWP/CVP jump HIGH > 18–20).' },
      { key: 'C', text: 'Early warm distributive septic shock (where SVR drops LOW < 700).' },
      { key: 'D', text: 'Severe fluid overload pulmonary edema.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know exact Swan-Ganz hemodynamic norms & signatures: <mark>CVP (RV preload) = 2–8 mmHg</mark>; <mark>PAWP/PCWP (LV preload) = 6–12 mmHg</mark>; <mark>CO = 4–8 L/min</mark>; <mark>SVR (afterload) = 800–1,200</mark>. (1) <mark>Hypovolemic</mark> = ↓ CVP, ↓ PAWP, ↓ CO, ↑ SVR. (2) <mark>Cardiogenic</mark> = ↑↑ CVP, ↑↑ PAWP (> 18!), ↓↓ CO, ↑↑ SVR. (3) <mark>Distributive/Septic</mark> = ↓ CVP, ↓ PAWP, ↑/variable CO early, ↓↓ SVR (< 700 vasodilation!)!',
    distractorAudit: {
      A: 'Correct Hemodynamics: Low preload (CVP 2 / PAWP 4) + Low CO + High compensatory SVR = Hypovolemic Shock.',
      B: 'Opposite Preload: Cardiogenic pump failure backs fluid up producing HIGH CVP & PAWP > 18.',
      C: 'Opposite Resistance: Septic vasodilation produces very LOW SVR < 700.',
      D: 'Opposite Volume: Overload raises CVP & PAWP well above normal.'
    },
    masteryRule: 'Hemodynamics: Normal CVP 2–8 | PAWP 6–12 | CO 4–8 | SVR 800–1200 → Low All + High SVR = Hypovolemic | High CVP/PAWP + Low CO = Cardiogenic | Very Low SVR = Septic!'
  },
  {
    id: 'cc-cd-11',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient post-CABG with an <mark>indwelling radial arterial line</mark> displays a sudden flat dampened arterial waveform with <mark>BP reading 62/50 mmHg</mark>, while the patient sits awake talking cleanly (<mark>palpable strong carotid/brachial pulse, cuff BP 122/74</mark>). What is the nurse’s FIRST bedside action?',
    cues: 'Arterial Line Troubleshooting | <mark>Treat the Patient FIRST (Check Pulse/Cuff BP!), Then Level Phlebostatic Axis (4th ICS Mid-Axillary), Zero Transducer, Flush/Check Kinks/300 mmHg Bag Pressure!</mark>',
    options: [
      { key: 'A', text: 'Start norepinephrine drip immediately at 20 mcg/min based on the arterial waveform alone.' },
      { key: 'B', text: '<mark>Confirm patient perfusion clinically & verify manual cuff BP FIRST, then inspect the A-line tubing for kinks/clots, verify 300 mmHg pressure-bag inflation, and re-level/re-zero transducer at the phlebostatic axis (4th ICS, mid-axillary line)</mark>.' },
      { key: 'C', text: 'Pull out the radial arterial line catheter immediately without pressure dressing.' },
      { key: 'D', text: 'Inject 10 mL IV potassium through the radial arterial line.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Golden ICU axiom: <mark>"Treat the PATIENT, not the monitor!"</mark> A dampened/wrong A-line reading occurs from a kinked wrist, deflated pressure bag (< 300 mmHg), air bubble, clot, or transducer raised too high above the <mark>phlebostatic axis (4th intercostal space, half-AP diameter mid-chest)</mark>. Raising transducer too HIGH gives falsely LOW BP; dropping transducer too LOW gives falsely HIGH BP! And <mark>NEVER inject ANY IV medications into an arterial line</mark> (limb necrosis)!',
    distractorAudit: {
      A: 'Iatrogenic Hypertensive Crisis Trap: Giving high-dose Levophed when cuff BP is 122/74 causes stroke!',
      B: 'Correct Troubleshooting: Check patient + cuff first → inspect bag 300 mmHg/kinks/bubbles/phlebostatic level & zero.',
      C: 'Hemorrhage Risk: Arterial lines require firm prolonged 5–10+ min direct pressure when removed by trained protocol.',
      D: 'Lethal Intra-Arterial Error: NEVER infuse medications/potassium via arterial lines!'
    },
    masteryRule: 'A-Line Drop = Assess Patient + Cuff BP FIRST! Transducer Level = Phlebostatic Axis (4th ICS Mid-AP), Bag @ 300 mmHg, ZERO Meds Down A-Line!'
  },
  {
    id: 'cc-cd-12',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which medication is <mark>FIRST-LINE emergency pharmacotherapy</mark> for <mark>symptomatic SINUS BRADYCARDIA (HR 38/min, BP 82/50, dizzy/diaphoretic)</mark> while setting up transcutaneous pacing pads?',
    cues: 'Symptomatic Sinus Bradycardia | <mark>IV ATROPINE 1 mg Bolus (Up to 3 mg Max) + Transcutaneous Pacing/Dopamine/Epi Backup</mark>',
    options: [
      { key: 'A', text: '<mark>IV ATROPINE 1 mg rapid bolus (repeat Q3–5 min up to 3 mg total)</mark> while applying pacing pads.' },
      { key: 'B', text: 'IV Adenosine 6 mg push.' },
      { key: 'C', text: 'IV Diltiazem 20 mg push.' },
      { key: 'D', text: 'Oral atenolol 50 mg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Current ACLS symptomatic bradycardia algorithm: <mark>Atropine 1 mg IV bolus every 3–5 min (max 3 mg)</mark> blocks vagal muscarinic braking at the SA/AV node! If atropine fails (common in 2nd-degree Type II / 3rd-degree blocks), start <mark>Transcutaneous Pacing, Dopamine infusion (5–20 mcg/kg/min), or Epinephrine infusion (2–10 mcg/min)</mark> immediately!',
    distractorAudit: {
      A: 'Correct ACLS First-Line: Atropine 1 mg IV (max 3 mg) for symptomatic sinus bradycardia.',
      B: 'Lethal Slowing: Adenosine worsens bradycardia into prolonged asystole!',
      C: 'Lethal Slowing: CCB diltiazem crashes HR/BP further.',
      D: 'Lethal Slowing: Beta-blockers worsen symptomatic bradycardia.'
    },
    masteryRule: 'Symptomatic Sinus Bradycardia = IV Atropine 1 mg (Max 3 mg) → If Unresponsive (or 3rd-Deg Block), Pacing / Dopamine / Epinephrine!'
  },
  {
    id: 'cc-cd-13',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which assessment finding immediately after <mark>percutaneous coronary intervention (PCI / femoral cardiac catheterization)</mark> demands the <mark>FASTEST emergency vascular intervention</mark>?',
    cues: 'Post-PCI Groin & Re-Occlusion Emergencies | <mark>Absent Pedal Pulse + Cool Pale Leg (6 P’s Thrombosis) or Sudden Tense Swelling/Back Pain (Retroperitoneal Bleed!) or Recurrent Chest Pain/ST Rise (Acute Stent Thrombosis!)</mark>',
    options: [
      { key: 'A', text: 'Warm pink toes with 2+ palpable dorsalis pedis pulses and soft flat groin dressing.' },
      { key: 'B', text: '<mark>Previously 2+ left dorsalis pedis pulse suddenly ABSENT, foot cool/pale with tingling numbness, and expanding firm pulsatile hematoma in the left groin puncture site</mark>.' },
      { key: 'C', text: 'Clear urine output 55 mL/hr after gentle IV hydration.' },
      { key: 'D', text: 'Mild groggy sleepiness 1 hour after procedural midazolam.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Post-femoral PCI priority checks: keep leg <mark>straight</mark> (HOB ≤ 15–30° per closure protocol × 2–6 hr), check <mark>groin site + distal pulses/temp/cap refill Q15min initially</mark>. Sudden <mark>loss of distal pulse + cool pale paresthesias ("6 P’s")</mark> OR <mark>sudden flank/low-back pain + tachycardia/hypotension (retroperitoneal hematoma!)</mark> OR <mark>recurrent chest pain (acute in-stent thrombosis!)</mark> = call cardiologist STAT & apply firm manual pressure above puncture!',
    distractorAudit: {
      A: 'Reassuring Baseline: Intact distal perfusion and clean groin.',
      B: 'Correct #1 Vascular Emergency: Acute arterial thrombosis/occlusion + expanding femoral hematoma threatens limb loss & hemorrhage!',
      C: 'Protective Outcome: Good kidney flushing of contrast dye.',
      D: 'Expected Recovery: Mild post-sedation drowsiness.'
    },
    masteryRule: 'Post-Femoral Cath Checks = Keep Leg Straight + Compare Bilateral Pulses/Color/Temp + Watch Sudden Hypotension/Back Pain (Retroperitoneal Bleed)!'
  },
  {
    id: 'cc-cd-14',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>ECG waveform hallmark</mark> confirms a life-threatening <mark>HYPERKALEMIA (K+ 7.2 mEq/L)</mark> cardiac conduction emergency rather than acute ischemia or hypokalemia?',
    cues: 'Electrolyte ECG Fingerprints | <mark>Hyperkalemia = Tall TENTED PEAKED T Waves → Flat P → Wide QRS → Sine Wave Arrest! Hypokalemia = Flat/Inverted T + Prominent U WAVE + ST Depression!</mark>',
    options: [
      { key: 'A', text: '<mark>Tall, narrow, symmetric "TENTED PEAKED" T waves progressing to flattened P waves and a WIDENED QRS complex</mark>.' },
      { key: 'B', text: 'Prominent U waves after flat T waves.' },
      { key: 'C', text: 'Shortened QT interval with bradycardia only.' },
      { key: 'D', text: 'Sawtooth regular atrial flutter baseline at 300/min.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know K+ & Ca++ ECG patterns cold: <mark>HYPERkalemia</mark> = everything spikes/widens dangerously (<mark>Peaked T waves → Loss of P → Wide QRS → Sine wave → VFib/Asystole</mark> — push <mark>IV Calcium Gluconate STAT</mark> to stabilize membrane!). <mark>HYPOkalemia</mark> = everything flattens downward (<mark>Flat T + U wave + ST depression</mark>). <mark>HYPERcalcemia</mark> = <mark>SHORTENED QT</mark>; <mark>HYPOcalcemia</mark> = <mark>PROLONGED QT</mark>!',
    distractorAudit: {
      A: 'Correct Hyperkalemia ECG Cascade: Peaked T → lost P → wide QRS!',
      B: 'Opposite K+ Trap: Prominent U wave + flat T = HYPOkalemia!',
      C: 'Calcium Shift: Shortened QT marks HYPERcalcemia.',
      D: 'Atrial Rhythm: Sawtooth baseline = Atrial Flutter.'
    },
    masteryRule: 'ECG Ions: High K+ = Tented Peaked T → Wide QRS (IV Ca Gluconate!) | Low K+ = U Wave + Flat T | Low Ca++ = Long QT | High Ca++ = Short QT!'
  },
  {
    id: 'cc-cd-15',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-fibrinolytic (alteplase / tenecteplase) screening check</mark> is an <mark>ABSOLUTE CONTRAINDICATION</mark> forcing the ICU nurse to hold thrombolytics and route a STEMI patient strictly to mechanical PCI?',
    cues: 'Thrombolytic (tPA) Absolute Contraindications | <mark>Any Prior Intracranial Hemorrhage, Ischemic Stroke < 3 Mo, Active Internal Bleeding, Suspected Aortic Dissection, Major Surgery/Head Trauma < 3 Wk–3 Mo</mark>',
    options: [
      { key: 'A', text: 'Type 2 diabetes mellitus controlled on metformin.' },
      { key: 'B', text: '<mark>History of any prior hemorrhagic stroke/intracranial bleed OR ischemic stroke within the past 3 months (or active internal bleeding / aortic dissection)</mark>.' },
      { key: 'C', text: 'Mild controlled hypertension 138/84 mmHg.' },
      { key: 'D', text: 'Uncomplicated left ankle sprain 1 year ago.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Systemic fibrinolytics dissolve EVERY clot in the body—if a fragile cerebral aneurysm, recent intracranial infarct/surgery, active GI bleed, or aortic dissection exists, <mark>tPA triggers instant fatal intracranial or catastrophic hemorrhage</mark>!',
    distractorAudit: {
      A: 'Not Contraindicated: Diabetes increases ACS risk cleanly without banning tPA.',
      B: 'Correct Absolute Contraindication: Any prior brain bleed, recent stroke < 3 mo, active bleed, or aortic dissection forbids tPA!',
      C: 'Safe Threshold: Only severe uncontrolled HTN (> 185/110) must be lowered pre-tPA.',
      D: 'Irrelevant History: Old healed minor joint sprains pose zero bleed hazard.'
    },
    masteryRule: 'Fibrinolytic (tPA) Absolute Bans = ANY Prior Brain Bleed + Ischemic Stroke < 3 Mo + Active Internal Bleed + Aortic Dissection + Recent Head Trauma/Surgery!'
  },
  {
    id: 'cc-cd-16',
    domains: ['crit-cardiac'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Receiving report on four cardiac ICU/step-down patients, which patient MUST the nurse evaluate <mark>FIRST</mark>?',
    cues: 'Cardiac ICU Triage | <mark>Chest Tube Suddenly Stopped Draining Post-CABG With Drop in BP 78/48 & JVD vs Asymptomatic Occasional PVCs / Scheduled Warfarin Teaching</mark>',
    options: [
      { key: 'A', text: 'A post-MI day 3 patient showing 2 isolated unifocal PVCs/min, awake, BP 124/76.' },
      { key: 'B', text: '<mark>A 6-hour post-CABG patient whose mediastinal chest tube drained 150 mL/hr earlier and abruptly stopped to 0 mL/hr while BP drops to 76/44 and neck veins distend</mark>.' },
      { key: 'C', text: 'A stable atrial fibrillation patient with controlled HR 78/min waiting for discharge Eliquis counseling.' },
      { key: 'D', text: 'A chronic heart failure patient asking for extra dietary sodium guidance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Abrupt cessation of post-CABG mediastinal chest tube drainage PLUS falling BP + rising CVP/JVD = <mark>clotted tube precipitating lethal ACUTE CARDIAC TAMPONADE</mark> — immediate emergency surgical decompression/pericardiocentesis!',
    distractorAudit: {
      A: 'Low Acuity: Isolated rare PVCs with stable hemodynamics require observation/K+/Mg+ check only.',
      B: 'Correct #1 Emergency: Clotted post-CABG drain → acute pericardial tamponade!',
      C: 'Discharge Ready: Controlled HR and stable.',
      D: 'Teaching Request: Zero acute instability.'
    },
    masteryRule: 'Post-CABG Drain Drops to ZERO + BP Falls + JVD Rises = CARDIAC TAMPONADE Emergency → Call Surgeon STAT!'
  },
  {
    id: 'cc-cd-17',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-priority ICU interventions belong in the immediate initial ACS / STEMI management bundle ("MONA-B" modernized)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Acute Coronary Syndrome Bundle | <mark>12-Lead ECG ≤ 10 Min, Chewed Aspirin 162–325 mg, Oxygen ONLY If SpO2 < 90–94%, P2Y12 Inhibitor + Anticoagulant, Primary PCI < 90 Min (Hold Nitro If RV MI/SBP < 90/PDE-5 Use!)</mark>',
    options: [
      { key: 'A', text: '<mark>Obtain and interpret a 12-lead ECG within 10 minutes of arrival</mark>.' },
      { key: 'B', text: '<mark>Administer chewed non-enteric-coated aspirin 162–325 mg immediately (plus P2Y12 inhibitor like ticagrelor/clopidogrel & heparin)</mark>.' },
      { key: 'C', text: '<mark>Apply supplemental O2 ONLY if SpO2 < 90% (or dyspnea/CHF—avoid hyperoxia vasoconstriction if room-air SpO2 ≥ 94%!)</mark>.' },
      { key: 'D', text: '<mark>Verify no recent sildenafil/tadalafil (PDE-5 inhibitor) and adequate BP/no V4R RV infarct BEFORE giving nitroglycerin</mark>.' },
      { key: 'E', text: 'Administer high-dose 15 L/min nonrebreather O2 routinely even if room-air SpO2 is 99%.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Modern AHA ACS guidelines stress <mark>12-lead ECG ≤ 10 min</mark>, <mark>chewed aspirin immediately</mark>, <mark>targeted O2 ONLY if hypoxic (< 90%)</mark> because excess 100% O2 causes hyperoxic coronary vasoconstriction, and checking <mark>Viagra/Cialis/Levitra (24–48 hr!) + RV infarct/SBP < 90</mark> before nitroglycerin!',
    distractorAudit: {
      A: 'AHA Standard: Door-to-ECG ≤ 10 min.',
      B: 'AHA Standard: Dual antiplatelet + anticoagulant STAT.',
      C: 'Updated Evidence: Normoxic O2 worsens free-radical injury/vasoconstriction.',
      D: 'Critical Nitro Check: PDE-5 inhibitors + Nitro = fatal distributive shock!',
      E: 'Outdated Trap: Routine high-flow O2 when SpO2 99% is harmful.'
    },
    masteryRule: 'Modern ACS Bundle: ECG ≤ 10 Min + Chew Aspirin + O2 ONLY If SpO2 < 90% + Check Viagra/Cialis & RV MI Pre-Nitro + PCI < 90 Min!'
  },
  {
    id: 'cc-cd-18',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical findings represent BECK TRIAD plus supporting hemodynamic signs of ACUTE CARDIAC TAMPONADE</mark>? <mark>Select all that apply.</mark>',
    cues: 'Cardiac Tamponade Checklist | <mark>Hypotension / Narrowed Pulse Pressure, Jugular Venous Distension, Muffled Heart Sounds, Pulsus Paradoxus (> 10 mmHg Inspiratory SBP Drop), Electrical Alternans</mark>',
    options: [
      { key: 'A', text: '<mark>Systemic hypotension with narrowed pulse pressure and tachycardia</mark>.' },
      { key: 'B', text: '<mark>Distended jugular veins (elevated CVP) with clear lung fields</mark>.' },
      { key: 'C', text: '<mark>Distant muffled heart sounds on auscultation</mark>.' },
      { key: 'D', text: '<mark>Pulsus paradoxus (systolic BP dropping > 10 mmHg during inspiration) and electrical alternans on ECG</mark>.' },
      { key: 'E', text: 'Bounding wide pulse pressure (190/50) with hyperactive loud S3 gallop.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Pericardial fluid compresses all 4 heart chambers equally → <mark>narrow pulse pressure + hypotension + JVD + muffled heart tones (Beck Triad) + pulsus paradoxus > 10 mmHg + swinging-heart electrical alternans</mark>. Notice clear lungs help distinguish tamponade from LV failure!',
    distractorAudit: {
      A: 'Beck Triad #1: Hypotension + narrow pulse pressure.',
      B: 'Beck Triad #2: JVD from blocked RV inflow.',
      C: 'Beck Triad #3: Muffled distant S1/S2 through fluid.',
      D: 'Classic Signs: Pulsus paradoxus > 10 mmHg + electrical alternans.',
      E: 'Opposite Pattern: Wide pulse pressure marks AR/Cushing triad, NOT tamponade.'
    },
    masteryRule: 'Tamponade = Beck Triad (Low BP + JVD + Muffled Heart Sounds) + Pulsus Paradoxus > 10 mmHg + Electrical Alternans!'
  },
  {
    id: 'cc-cd-19',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>discharge instructions are MANDATORY for a client returning home with a newly implanted PERMANENT PACEMAKER</mark>? <mark>Select all that apply.</mark>',
    cues: 'Permanent Pacemaker Teaching | <mark>Keep Operative-Side Arm Below Shoulder & No Lift > 5–10 lb × 4–6 Wk, Check Pulse Daily, Carry Pacemaker ID Card, Avoid Direct Magnets/Security Wands Directly Over Generator, Report Fever/Hiccups/Dizziness</mark>',
    options: [
      { key: 'A', text: '<mark>Avoid lifting > 5–10 lb or raising the operative-side elbow above shoulder height for 4–6 weeks while leads anchor in heart wall</mark>.' },
      { key: 'B', text: '<mark>Check daily radial pulse for 1 full minute and report rates below programmed threshold, dizziness, or persistent chest hiccups (diaphragmatic pacing = lead perforation!)</mark>.' },
      { key: 'C', text: '<mark>Carry pacemaker medical ID card, notify airport TSA (walk straight through—do NOT let handheld magnet wand linger directly over generator!), and keep cell phone on opposite ear/pocket</mark>.' },
      { key: 'D', text: '<mark>Inspect incision daily for redness, warmth, swelling, or drainage and verify MRI-compatibility before any future MRI scan</mark>.' },
      { key: 'E', text: 'Avoid home microwave ovens permanently because they stop all modern pacemakers.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember classic pacemaker teaching truths & myths: (1) <mark>NO arm abduction above shoulder × 4–6 wk</mark> (prevents transvenous lead dislodgement!); (2) <mark>Persistent hiccups</mark> warn a shifted ventricular lead is pacing the diaphragm!; (3) <mark>Modern microwaves ARE shielded and safe</mark>—keep strong <mark>arc welders, MRI (unless labeled conditional!), and security wands</mark> off the chest!',
    distractorAudit: {
      A: 'Critical Lead Guard: Protects fresh endocardial lead fixation.',
      B: 'Critical Malfunction Alert: Pulse below set rate or diaphragmatic hiccups signals failure/perforation.',
      C: 'Critical EMI Guard: TSA ID + opposite-side cell phone + no stationary wand.',
      D: 'Infection & MRI Guard: Incision check + MRI screen.',
      E: 'Outdated Myth: Modern shielded microwave ovens are completely safe for pacemakers!'
    },
    masteryRule: 'Pacemaker Home Rules: No Arm Over Shoulder × 4–6 Wk + Daily Pulse + Persistent Hiccups = Lead Shift! (Modern Microwaves ARE Safe!)'
  },
  {
    id: 'cc-cd-20',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical indications require IMMEDIATE SYNCHRONIZED CARDIOVERSION vs UNSYNCHRONIZED DEFIBRILLATION</mark>? <mark>Select all that apply.</mark>',
    cues: 'Cardioversion vs Defibrillation Rules | <mark>SYNC Cardioversion = UNSTABLE PULSE-PRESENT Tachyarrhythmias (Unstable AFib, Flutter, SVT, VTach WITH Pulse) | UNSYNC Defib = PULSELESS VTach & VFib!</mark>',
    options: [
      { key: 'A', text: '<mark>UNSTABLE Atrial Fibrillation with RVR 168/min, chest pain, and BP 76/48 → SYNCHRONIZED Cardioversion</mark>.' },
      { key: 'B', text: '<mark>UNSTABLE Monomorphic Ventricular Tachycardia WITH a palpable weak carotid pulse and BP 72/40 → SYNCHRONIZED Cardioversion</mark>.' },
      { key: 'C', text: '<mark>PULSELESS Ventricular Tachycardia or Ventricular Fibrillation → UNSYNCHRONIZED Defibrillation immediately</mark>.' },
      { key: 'D', text: '<mark>Sedate awake unstable patients briefly pre-cardioversion if time/hemodynamics allow, and ALWAYS verify SYNC indicator marker dot sits cleanly on EVERY R wave</mark>.' },
      { key: 'E', text: 'Asystole flatline → Deliver 360 J unsynchronized defibrillation shocks.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember the simple split: <mark>HAS A PULSE (Unstable Tachy) → SYNC Cardioversion (50–100–200 J, avoids shocking vulnerable T wave!)</mark>. <mark>NO PULSE (VFib / Pulseless VT) → UNSYNC Defib STAT</mark>. <mark>ASYSTOLE / PEA → NEVER SHOCK (CPR + Epi + H’s & T’s)!</mark>',
    distractorAudit: {
      A: 'Exact Match: Unstable AFib w/ pulse → Sync cardioversion.',
      B: 'Exact Match: VT WITH pulse unstable → Sync cardioversion.',
      C: 'Exact Match: Pulseless VT/VFib → Unsync defibrillation.',
      D: 'Safety Step: Confirm R-wave sync marker + brief analgesia/sedation if alert.',
      E: 'ACLS Rule Violation: NEVER shock Asystole or PEA!'
    },
    masteryRule: 'Pulse + Unstable Tachy = SYNC Cardioversion | No Pulse VT/VF = UNSYNC Defib | Asystole/PEA = ZERO Shock (CPR + Epi)!'
  },
  {
    id: 'cc-cd-21',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>parameters confirm accurate and safe ARTERIAL LINE / SWAN-GANZ HEMODYNAMIC monitoring</mark> in the ICU? <mark>Select all that apply.</mark>',
    cues: 'Invasive Hemodynamic Accuracy | <mark>Phlebostatic Axis (4th ICS Mid-Axillary), Pressure Bag @ 300 mmHg, Perform Square-Wave Dynamic Response Check, Zero Air-to-Fluid Reference, Allen Test Before Radial A-Line</mark>',
    options: [
      { key: 'A', text: '<mark>Verify collateral ulnar circulation (Allen test / Doppler) prior to radial arterial line placement</mark>.' },
      { key: 'B', text: '<mark>Level and zero the transducer to the phlebostatic axis (4th intercostal space, mid-axillary/half-AP chest depth) whenever bed height or head-of-bed changes</mark>.' },
      { key: 'C', text: '<mark>Keep continuous flush normal saline bag pressurized to 300 mmHg (never add heparin unnecessarily if policy uses plain NS) and never leave PAWP wedge balloon inflated post-measurement</mark>.' },
      { key: 'D', text: '<mark>Check distal hand/finger color, warmth, and capillary refill every 1–2 hours with radial A-lines</mark>.' },
      { key: 'E', text: 'Leave the Pulmonary Artery wedge balloon continuously inflated between shifts so readings stay steady.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Leaving a Swan-Ganz PAWP balloon wedged continuously occludes pulmonary artery blood flow and causes <mark>catastrophic pulmonary infarction or PA rupture</mark>! Always deflate passively right after capturing wedge tracing and confirm waveform jumps back to PA tracing!',
    distractorAudit: {
      A: 'Safe: Protects hand circulation via ulnar artery.',
      B: 'Accurate: Re-leveling at phlebostatic axis eliminates hydrostatic errors.',
      C: 'Safe & Accurate: 300 mmHg resists arterial pressure backflow; deflate PAWP balloon immediately.',
      D: 'Safe Limb Check: Detects distal ischemia/embolism early.',
      E: 'Fatal Lung Necrosis Trap: Never leave wedge balloon inflated continuously!'
    },
    masteryRule: 'Invasive Lines: Phlebostatic Level (4th ICS Mid-Chest) + 300 mmHg Flush Bag + NEVER Leave Wedge Balloon Inflated (Pulmonary Infarction)!'
  },
  {
    id: 'cc-cd-22',
    domains: ['crit-cardiac'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medications belong in lifelong secondary-prevention therapy post-STEMI</mark> (assuming zero contraindications) to prevent re-infarction, stent thrombosis, and remodeling? <mark>Select all that apply.</mark>',
    cues: 'Post-MI Evidence-Based 4–5 Drug Bundle | <mark>Dual Antiplatelet Therapy (Aspirin + Clopidogrel/Ticagrelor — NEVER Stop Early Post-Stent!), High-Intensity Statin, Beta-Blocker, ACEI/ARB</mark>',
    options: [
      { key: 'A', text: '<mark>Low-dose daily Aspirin (81 mg lifelong) PLUS P2Y12 inhibitor (ticagrelor, prasugrel, or clopidogrel — crucial to prevent lethal stent thrombosis!)</mark>.' },
      { key: 'B', text: '<mark>High-intensity statin (atorvastatin 40–80 mg or rosuvastatin 20–40 mg) regardless of baseline LDL</mark>.' },
      { key: 'C', text: '<mark>Cardioselective beta-blocker (metoprolol succinate/carvedilol) to cut myocardial O2 demand and arrhythmias</mark>.' },
      { key: 'D', text: '<mark>ACE inhibitor (or ARB) started early especially if reduced EF, diabetes, or anterior MI to prevent ventricular remodeling</mark>.' },
      { key: 'E', text: 'Routine lifelong daily oral ibuprofen 800 mg TID.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know post-MI secondary prevention (<mark>DAPT + High-Intensity Statin + Beta-Blocker + ACEI</mark>): <mark>NEVER stop clopidogrel/ticagrelor early after coronary stenting</mark>—premature stoppage even for minor dental cleaning without cardiologist approval causes fatal acute stent thrombosis! NSAIDs like ibuprofen (E) raise MI recurrence and bleed risk.',
    distractorAudit: {
      A: 'Life-Saving DAPT: Prevents coronary stent thrombosis.',
      B: 'Plaque Stabilizer: High-intensity statin stabilizes vulnerable plaques.',
      C: 'Anti-Ischemic/Antiarrhythmic: Cuts mortality post-MI.',
      D: 'Anti-Remodeling: Prevents post-MI heart failure dilation.',
      E: 'Harmful NSAID Trap: Raises post-MI rupture, CHF, and GI bleed risk!'
    },
    masteryRule: 'Post-MI Quad = DAPT (Aspirin + Ticagrelor/Clopidogrel — NEVER Stop Stent Meds Early!) + High-Dose Statin + Beta-Blocker + ACEI/ARB!'
  },

  // ==================== DOMAIN 47: crit-hf-shock (16 Single + 6 SATA = 22 new; +4 existing = 26 total) ====================
  {
    id: 'cc-hs-01',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 71-year-old with systolic heart failure awakens in <mark>ACUTE FLASH PULMONARY EDEMA</mark>: sitting bolt upright gasping at <mark>RR 36/min, SpO2 82%, coarse crackles up to both apices, coughing PINK FROTHY SPUTUM, BP 188/104, and HR 128</mark>. What exact position & rapid treatment bundle relieves pulmonary drowning FIRST?',
    cues: 'Flash Pulmonary Edema (ADHF) Rescue | <mark>High-Fowler Dangling Legs ("LMNOP" = Lasix IV + Morphine Carefully + Nitroglycerin IV + Oxygen/BiPAP + Position Upright Legs Down!)</mark>',
    options: [
      { key: 'A', text: 'Place supine Trendelenburg and infuse 1,000 mL 0.9% NS bolus rapidly.' },
      { key: 'B', text: '<mark>Place HIGH-FOWLER upright with legs dangling over bedside, apply non-invasive BiPAP / high-flow O2, give IV NITROGLYCERIN & IV FUROSEMIDE (Lasix) STAT to slash preload/afterload and shift lung fluid</mark>.' },
      { key: 'C', text: 'Administer IV propranolol 10 mg bolus immediately.' },
      { key: 'D', text: 'Insert urinary Foley first before turning on oxygen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know <mark>PINK FROTHY SPUTUM + diffuse bilateral crackles + BP 188/104 = FLASH PULMONARY EDEMA</mark>! High-Fowler + <mark>legs dangling</mark> uses gravity immediately to pool venous blood into the legs away from flooded lungs while <mark>O2/BiPAP (CPAP positive airway pressure forces alveolar fluid back into capillaries!)</mark> + <mark>IV Nitroglycerin</mark> + <mark>IV Furosemide</mark> clear the edema! Note: <mark>BiPAP/IV Nitro act EVEN FASTER than Lasix</mark> in acute preload shift!',
    distractorAudit: {
      A: 'Drowning Error: Flat/Trendelenburg + 1 L NS bolus floods flooded alveoli fatally!',
      B: 'Correct Rescue: High-Fowler legs down + O2/BiPAP + IV Nitro + IV Lasix!',
      C: 'Cardiogenic Failure Trigger: Acute IV beta-blockade in decompensated acute pulmonary edema worsens pump collapse!',
      D: 'Wrong Priority: Airway/breathing (upright + O2/BiPAP) ALWAYS precedes catheter placement!'
    },
    masteryRule: 'Flash Pulmonary Edema (Pink Frothy Sputum) = High-Fowler Legs Dangling + O2/BiPAP + IV Nitro + IV Furosemide!'
  },
  {
    id: 'cc-hs-02',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following an acute blunt cervical spine fracture (<mark>C6 trauma</mark>), a patient exhibits <mark>BP 74/42 mmHg, HR 44/min (BRADYCARDIA!), warm dry flushed skin, and loss of sympathetic tone below injury</mark>. Identify this specific shock state and why bradycardia separates it from hemorrhagic shock.',
    cues: 'Neurogenic Shock Signature | <mark>Hypotension + BRADYCARDIA + Warm Dry Skin (Unlike ALL Other Shocks Which Have Tachycardia!) → Fluids + Vasopressors (Norepinephrine/Phenylephrine) + Atropine</mark>',
    options: [
      { key: 'A', text: '<mark>NEUROGENIC SHOCK — loss of thoracic T1–L2 sympathetic vasoconstriction and cardiac accelerator tone leaves unopposed vagal parasympathetic tone causing HYPOTENSION + BRADYCARDIA + warm dry skin</mark>.' },
      { key: 'B', text: 'Acute occult intra-abdominal hemorrhagic shock.' },
      { key: 'C', text: 'Late cold cardiogenic shock.' },
      { key: 'D', text: 'Anaphylactic shock from latex.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Huge ICU/trauma giveaway! EVERY other shock (<mark>hypovolemic, cardiogenic, anaphylactic, septic</mark>) triggers compensatory <mark>TACHYCARDIA (HR 120–140)</mark>. ONLY <mark>NEUROGENIC SHOCK</mark> (SCI at/above <mark>T6</mark>) presents with <mark>HYPOTENSION + BRADYCARDIA + WARM DRY SKIN</mark> because descending sympathetic fibers to heart & vessels got severed leaving pure parasympathetic vagal slowing! Treat with cautious fluids (avoid overload!), vasopressor (<mark>norepinephrine/phenylephrine</mark>), and <mark>atropine</mark> for symptomatic bradycardia!',
    distractorAudit: {
      A: 'Correct Classic Match: High SCI (≥ T6) + Low BP + BRADYCARDIA + Warm Dry Skin = Neurogenic Shock!',
      B: 'Wrong HR/Skin: Hemorrhagic shock causes severe TACHYCARDIA and cold clammy vasoconstricted skin.',
      C: 'Wrong HR/Skin: Cardiogenic shock produces TACHYCARDIA, cold clammy skin, JVD, and crackles.',
      D: 'Wrong Signs: Anaphylaxis presents with tachycardia, stridor/wheezing, hives, and angioedema.'
    },
    masteryRule: 'ONLY Shock With BRADYCARDIA + Warm Dry Skin = NEUROGENIC SHOCK (SCI Above T6)! All Other Shocks = Tachycardia!'
  },
  {
    id: 'cc-hs-03',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Five minutes after starting IV ceftriaxone, a hospitalized patient develops <mark>hoarse inspiratory stridor, swollen tongue/lips, diffuse urticarial hives, wheezing, and BP 68/38 mmHg</mark>. What is the IMMEDIATE single FIRST-LINE drug, dose, and route?',
    cues: 'Anaphylactic Shock #1 Rescue | <mark>STOP Infusion + IM EPINEPHRINE 0.3–0.5 mg (Adult) Into Mid-Anterolateral Thigh (Vastus Lateralis) IMMEDIATELY! (Before Benadryl or Steroids!)</mark>',
    options: [
      { key: 'A', text: 'Give oral diphenhydramine 25 mg first and observe for 30 minutes.' },
      { key: 'B', text: '<mark>STOP the antibiotic infusion immediately, call rapid response, give IM EPINEPHRINE (1:1,000, 0.3–0.5 mg) into the outer mid-thigh (vastus lateralis) STAT, maintain high-flow O2/airway prep, and start rapid isotonic IV fluid bolus</mark>.' },
      { key: 'C', text: 'Give IV methylprednisolone alone first because it reverses bronchospasm in 30 seconds.' },
      { key: 'D', text: 'Lower the head of bed upright to Trendelenburg only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know anaphylaxis order cold: <mark>EPINEPHRINE IM (anterolateral thigh 0.3–0.5 mg adult; 0.15 mg child) IS ALWAYS FIRST</mark>—nothing else rescues airway edema + vasodilation shock in seconds! Antihistamines (<mark>diphenhydramine/famotidine</mark>) and steroids (<mark>methylprednisolone — takes hours for biphasic protection!</mark>) are secondary adjuncts ONLY AFTER IM epinephrine!',
    distractorAudit: {
      A: 'Fatal Asphyxiation Delay: Diphenhydramine does NOT reverse throat angioedema or anaphylactic shock!',
      B: 'Correct #1 Rescue: Stop trigger + IM Epinephrine mid-outer thigh STAT + O2/airway + IV fluids!',
      C: 'Delayed Mechanism: Steroids take 4–6 hours to prevent late biphasic reactions, zero acute laryngeal rescue.',
      D: 'Incomplete: Position supine legs-up if hypotensive (unless vomiting/dyspnea forces slight elevation) ONLY after Epinephrine/airway!'
    },
    masteryRule: 'Anaphylaxis First Action = STOP Trigger + IM EPINEPHRINE Outer Thigh STAT (Never Wait For Benadryl or Steroids First)!'
  },
  {
    id: 'cc-hs-04',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An ICU patient in <mark>CARDIOGENIC SHOCK post-anterior STEMI</mark> has <mark>PAWP 24 mmHg, CI 1.5 L/min/m², cold mottled extremities, oliguria, and BP 88/54 mmHg</mark>. Why is <mark>DOBUTAMINE</mark> (sometimes paired with norepinephrine if SBP < 80) chosen instead of infusing 3 liters of 0.9% NS?',
    cues: 'Cardiogenic Shock Pharmacology | <mark>High PAWP (> 18–24) Means LV Fluid Overload Already Exists → Fluid Bolus Floods Lungs! Use DOBUTAMINE (Beta-1 Inotrope Boosts Squeeze!) / Milrinone + Norepinephrine If Hypotensive</mark>',
    options: [
      { key: 'A', text: 'Because rapid 3 L fluid boluses always cure pump failure without congestion.' },
      { key: 'B', text: '<mark>Because PAWP 24 mmHg proves severe LV volume backup/overload already exists — DOBUTAMINE provides beta-1 positive inotropy to boost myocardial contractility/stroke volume while mild beta-2 vasodilation unloads afterload</mark>.' },
      { key: 'C', text: 'Because dobutamine drops heart rate below 40/min via vagal block.' },
      { key: 'D', text: 'Because cardiogenic shock requires massive vasoconstriction alone without inotropy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Do NOT dump huge fluid boluses into <mark>CARDIOGENIC SHOCK</mark> when PAWP is 24 and lungs crackle—that causes instant drowning pulmonary edema! Support failing pump contractility with <mark>DOBUTAMINE</mark> (beta-1 inotrope—watch tachycardia/PVCs!) or <mark>MILRINONE</mark> (PDE-3 inodilator—great if on beta-blockers, watch hypotension!), and add <mark>NOREPINEPHRINE</mark> if MAP < 65!',
    distractorAudit: {
      A: 'Pulmonary Edema Trap: 3 L NS into PAWP 24 floods lungs fatally!',
      B: 'Correct Physiology: Boosts beta-1 pump contractility/CO without worsening congestion.',
      C: 'Opposite Effect: Beta-1 agonists raise myocardial oxygen demand and heart rate.',
      D: 'Afterload Failure: Pure alpha vasoconstriction against a dead LV increases myocardial strain and worsens CO unless paired with inotropy.'
    },
    masteryRule: 'Cardiogenic Shock (High PAWP > 18 + Cold Wet Lungs) = DOBUTAMINE / Milrinone (Inotrope!) + Avoid Big Fluid Boluses! (Add Norepinephrine If BP Crashes!)'
  },
  {
    id: 'cc-hs-05',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>vasopressor IV infusion nursing precaution</mark> prevents catastrophic <mark>tissue necrosis and limb loss</mark> during high-dose <mark>NOREPINEPHRINE (Levophed) or DOPAMINE</mark> therapy?',
    cues: 'Vasopressor Extravasation & Line Safety | <mark>Infuse via CENTRAL VENOUS LINE; Never Push Through Unprimed Bolus Port; If Peripheral Line Extravasates (Blanching/Cold Pain) → STOP Infusion, Leave Catheter Briefly & Inject PHENTOLAMINE SQ Locally!</mark>',
    options: [
      { key: 'A', text: 'Push norepinephrine through a fragile 24-gauge hand vein indefinitely while applying ice packs if it swells.' },
      { key: 'B', text: '<mark>Administer through a verified CENTRAL VENOUS line whenever possible (titrate via dedicated smart-pump port—never flush/bolus!), check peripheral sites Q15–30m if temporary, and inject antidote PHENTOLAMINE into blanched tissue if extravasation occurs</mark>.' },
      { key: 'C', text: 'Turn off continuous arterial/BP cuff monitoring during titration.' },
      { key: 'D', text: 'Stop norepinephrine abruptly without weaning as soon as one BP reads 102/68.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Levophed ("Leave ’em dead" if peripheral extravasates!) and dopamine cause severe alpha-1 ischemic <mark>skin/muscle sloughing</mark> if leaked outside a tiny wrist/hand vein! Infuse centrally; if temporary peripheral extravasates (<mark>hard pale blanched cool painful skin</mark>), STOP pump, <mark>aspirate drug, inject PHENTOLAMINE (Regitine) SQ around site</mark> immediately, and NEVER apply cold ice (cold vasoconstricts worse!). Titrate gradually down—NEVER stop abruptly!',
    distractorAudit: {
      A: 'Tissue Necrosis Trap: Fragile 24g hand vein + ice = severe ischemic skin sloughing!',
      B: 'Correct Safety Protocol: Central access + dedicated port + Phentolamine antidote if extravasation occurs.',
      C: 'Unsafe Monitoring: Titrating potent pressors requires continuous A-line or Q5–15min BP checks.',
      D: 'Rebound Crash Error: Abrupt cessation plunges MAP straight back into shock!'
    },
    masteryRule: 'Norepinephrine/Dopamine = Central Line Preferred + Dedicated Port + If Extravasation = STOP + Inject PHENTOLAMINE SQ Locally (Zero Ice)!'
  },
  {
    id: 'cc-hs-06',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'An ICU patient stabilized temporarily post-massive anterior STEMI is supported by an <mark>Intra-Aortic Balloon Pump (IABP)</mark> via the right femoral artery. How must the balloon time its inflation/deflation cycle, and which bedside check detects <mark>limb/renal occlusion</mark>?',
    cues: 'Intra-Aortic Balloon Pump (IABP) Timing & Checks | <mark>INFLATES in DIASTOLE (Boosts Coronary Perfusion!) & DEFLATES Right Before SYSTOLE (Cuts LV Afterload!) + Keep HOB ≤ 30°, Straight Leg, Hourly Pedal Pulse & Left Radial Pulse (Migration!) + UOP!</mark>',
    options: [
      { key: 'A', text: 'Inflates during systole to block aortic blood flow forward and keeps leg flexed at 90°.' },
      { key: 'B', text: '<mark>Inflates during DIASTOLE (raising coronary artery perfusion!) and deflates right before SYSTOLE (lowering afterload & myocardial O2 work!); keep femoral leg straight, HOB ≤ 30°, check right pedal pulses PLUS left radial pulse (balloon migration!), and track urine output hourly</mark>.' },
      { key: 'C', text: 'Allow the patient to sit dangling out of bed in a recliner twice daily.' },
      { key: 'D', text: 'Leave a stopped deflated IABP balloon motionless inside the aorta for 12 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact IABP mechanics: <mark>Diastolic Inflation</mark> ("dicrotic notch!") drives oxygen-rich blood backward down the coronary arteries; <mark>Pre-Systolic Deflation</mark> drops aortic resistance ("vacuum effect") so weak LV pumps easier! Two classic complications: (1) <mark>Migration UPWARD blocks LEFT SUBCLAVIAN artery</mark> → check <mark>LEFT RADIAL PULSE</mark>! (2) <mark>Migration DOWNWARD blocks RENAL arteries</mark> → watch <mark>sudden drop in Urine Output</mark>! Also NEVER leave deflated > 30 min (massive aortic clot risk!)!',
    distractorAudit: {
      A: 'Fatal Afterload Trap: Systolic inflation slams blood back against the contracting LV causing instant shock!',
      B: 'Correct ICU Care: Diastolic inflation + pre-systolic deflation + straight leg + HOB ≤ 30° + check right pedal, LEFT radial pulse & hourly UOP!',
      C: 'Catheter Kink/Tear: Sitting up > 30° kinks/dislodges the femoral IABP shaft fatally.',
      D: 'Thrombus/Embolism Hazard: Stationary deflated balloon > 30 min collects deadly clots!'
    },
    masteryRule: 'IABP = Inflates DIASTOLE (Feeds Coronaries!) + Deflates Pre-SYSTOLE (Cuts Afterload!) + Check R Pedal + LEFT Radial Pulse + Hourly UOP + Keep Straight HOB ≤ 30°!'
  },
  {
    id: 'cc-hs-07',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>LEFT-SIDED HEART FAILURE</mark> from <mark>RIGHT-SIDED HEART FAILURE</mark> cleanly during emergency triage:',
    cues: 'Left vs Right Heart Failure | <mark>LEFT = LUNGS ("L" = Lung Crackles, Dyspnea, Orthopnea, PND, Pink Frothy Sputum, S3); RIGHT = REST OF BODY (JVD, Hepatomegaly/RUQ Pain, Ascites, Dependent Leg Edema, Weight Gain!)</mark>',
    options: [
      { key: 'A', text: '<mark>Left-sided backs blood into PULMONARY veins causing orthopnea, PND, crackles, tachypnea, and pink frothy sputum; Right-sided backs fluid into SYSTEMIC veins causing JVD, hepatomegaly, ascites, sacral/ankle edema, and daily weight gain</mark>.' },
      { key: 'B', text: 'Left-sided causes only dry ankles; right-sided causes pink frothy pulmonary sputum.' },
      { key: 'C', text: 'Elevated BNP (< 100 pg/mL) confirms severe cardiogenic pulmonary edema.' },
      { key: 'D', text: 'Sudden weight gain of 1 lb in 1 month demands immediate ER furosemide drip.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Memory anchor: <mark>L</mark>eft = <mark>L</mark>ungs (<mark>orthopnea, paroxysmal nocturnal dyspnea, crackles, hypoxia, pink frothy sputum, S3</mark>); <mark>R</mark>ight = <mark>R</mark>est of body (<mark>JVD, enlarged liver/RUQ tenderness, ascites, peripheral pitting edema</mark>)—note the #1 cause of Right-sided HF IS Left-sided HF! Remember daily weights: <mark>≥ 2 lb in 24 hr OR ≥ 5 lb in 1 week</mark> = call provider!',
    distractorAudit: {
      A: 'Correct Match: L = Lungs; R = Systemic veins (JVD/liver/legs).',
      B: 'Reversed Anatomy: Pink frothy sputum is pure Left-sided LV alveolar flooding.',
      C: 'Opposite Value: Elevated BNP (> 100–400+ pg/mL) confirms HF; < 100 rules HF out!',
      D: 'Wrong Weight Alert: Daily weight threshold = ≥ 2 lb/day or ≥ 5 lb/week.'
    },
    masteryRule: 'Left HF = Lungs (Crackles/Orthopnea/Pink Frothy) | Right HF = Rest of Body (JVD/Ascites/Leg Edema) | Daily Weight Call = ≥ 2 lb/day or ≥ 5 lb/wk!'
  },
  {
    id: 'cc-hs-08',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with end-stage dilated cardiomyopathy supported by a continuous-flow <mark>Left Ventricular Assist Device (LVAD)</mark> arrives in urgent care awake and talking coherently—yet the triage nurse tries to palpate a radial pulse and <mark>CANNOT FEEL ANY PULSE</mark>, and automated NIBP fails repeatedly. What should the nurse recognize immediately?',
    cues: 'Continuous-Flow LVAD Resuscitation Pearl | <mark>NO Palpable Pulse & Standard NIBP Often Fail Normally on Continuous-Flow LVADs! Listen Over Apex for Continuous HUM + Check DOPPLER MAP (Goal 70–85) + Treat Driveline & Batteries Gently (Check Before Chest Compressions!)</mark>',
    options: [
      { key: 'A', text: 'Assume cardiac arrest instantly in an awake talking patient and begin aggressive chest compressions.' },
      { key: 'B', text: '<mark>Recognize continuous-flow LVADs eliminate palpable pulse & distort standard automated cuffs — assess perfusion via capillary refill/mental status, auscultate left chest for continuous mechanical HUM, measure Mean Arterial Pressure (MAP) via DOPPLER + manual cuff (goal 70–85 mmHg), and safeguard driveline/power controller</mark>.' },
      { key: 'C', text: 'Unplug both battery packs simultaneously to reset the pump.' },
      { key: 'D', text: 'Submerge the external controller and driveline in a warm tub bath.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge critical-care update question! Continuous rotary-flow <mark>LVADs (HeartMate 3)</mark> pump blood smoothly without systolic-diastolic pulsatility—so an awake healthy LVAD patient <mark>frequently has ZERO radial pulse</mark>! Never start CPR on an awake patient or rip/disconnect both batteries (<mark>only swap 1 power source at a time!</mark>). Assess MAP via <mark>Doppler + manual cuff (goal 70–85)</mark> and never take BP/needle-stick near the sterile abdominal driveline exit site!',
    distractorAudit: {
      A: 'Lethal Trauma Trap: Chest compressions on an awake LVAD patient can dislodge ventricular inflow cannulas fatally!',
      B: 'Correct LVAD Protocol: Check mental status/perfusion + apical HUM + Doppler MAP (70–85) + protect driveline.',
      C: 'Fatal Pump Stop: Never disconnect BOTH power leads simultaneously!',
      D: 'Electrocution/Pump Death: Controller/batteries must stay dry always (special shower bag only).'
    },
    masteryRule: 'Awake Continuous-Flow LVAD = No Pulse Is NORMAL! Check Mental Status + Chest HUM + Doppler MAP (70–85) + Never Unplug Both Batteries!'
  },
  {
    id: 'cc-hs-09',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Arrange the <mark>four progressive stages of SHOCK</mark> correctly when a trauma patient drops <mark>BP from 118/76 to 108/82 (narrowed pulse pressure!), HR rises from 78 to 118, skin turns cool/pale, restlessness emerges, and urine output dips to 25 mL/hr</mark>. Identify the exact current stage:',
    cues: 'Stages of Shock | <mark>Stage 1 Initial (Subtle Anaerobic Lactate) → Stage 2 COMPENSATORY (Tachycardia, Narrow Pulse Pressure, Cool Clammy Skin, Restless, Oliguria, BP Still Near Normal!) → Stage 3 Progressive (BP Crashes < 90, Acidosis, MODS) → Stage 4 Refractory</mark>',
    options: [
      { key: 'A', text: '<mark>COMPENSATORY STAGE — sympathetic baroreceptors, RAAS, and ADH maintain borderline-normal BP via tachycardia (HR 118), cool vasoconstricted skin, narrow pulse pressure, and oliguria (ACT NOW before Stage 3 BP collapse!)</mark>.' },
      { key: 'B', text: 'Irreversible refractory shock.' },
      { key: 'C', text: 'Initial cellular-only stage with zero vital sign changes.' },
      { key: 'D', text: 'Resolved recovery stage.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Huge critical-care rule: <mark>HYPOTENSION IS A LATE SIGN (Stage 3 Progressive) OF SHOCK</mark>! Do NOT wait for BP 80/40 before acting! Catch shock in <mark>Stage 2 COMPENSATORY</mark> via <mark>tachycardia, cool clammy skin, restlessness/anxiety, tachypnea, narrowed pulse pressure, and falling UOP (< 30 mL/hr)</mark>!',
    distractorAudit: {
      A: 'Correct Stage Match: Tachycardia + narrow pulse pressure + cool skin + oliguria BEFORE systolic BP drops < 90 = Compensatory Shock!',
      B: 'Wrong Stage: Refractory stage shows refractory severe hypotension, DIC, and multi-organ failure.',
      C: 'Too Early: Initial stage (< 15% loss) lacks overt HR 118 + cool clammy skin + oliguria.',
      D: 'Unsafe Dismissal: Normal-looking SBP 108 hides active compensated shock!'
    },
    masteryRule: 'Systolic Hypotension (< 90) Is a LATE Shock Sign! Catch Compensatory Shock Early via Tachycardia + Narrow Pulse Pressure + Cool Skin + Restless + ↓ UOP!'
  },
  {
    id: 'cc-hs-10',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medications are CORE guideline-directed survival therapies (GDMT)</mark> for chronic Heart Failure with Reduced Ejection Fraction (<mark>HFrEF, EF ≤ 40%</mark>)—versus acute decompensated shock?',
    cues: 'Chronic HFrEF Survival Pillars | <mark>ARNI (Sacubitril/Valsartan) or ACEI/ARB + Beta-Blocker (Carvedilol/Metoprolol Succinate/Bisoprolol) + Aldosterone Antagonist (Spironolactone) + SGLT2 Inhibitor (Empagliflozin/Dapagliflozin)!</mark>',
    options: [
      { key: 'A', text: '<mark>ARNI (sacubitril-valsartan, or ACEI/ARB) + evidence-based Beta-Blocker (carvedilol/metoprolol succinate) + Spironolactone + SGLT2 inhibitor (dapagliflozin/empagliflozin)</mark>.' },
      { key: 'B', text: 'Chronic oral verapamil + daily ibuprofen 800 mg TID.' },
      { key: 'C', text: 'High-dose continuous oral prednisone + daily pioglitazone.' },
      { key: 'D', text: 'Strict avoidance of all ACE inhibitors and SGLT2 inhibitors.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know both chronic HFrEF GDMT pillars and what <mark>WORSENS HF (avoid non-DHP CCBs verapamil/diltiazem, NSAIDs, and TZDs like pioglitazone!)</mark>! Note crucial <mark>ARNI (Entresto)</mark> exam tip: <mark>Wait 36 FULL HOURS after stopping an ACE inhibitor (lisinopril) BEFORE starting sacubitril/valsartan</mark> to prevent fatal facial/airway <mark>ANGIOEDEMA</mark>!',
    distractorAudit: {
      A: 'Correct 4-Pillar GDMT: Proven mortality reduction in HFrEF.',
      B: 'Lethal HF Contraindications: Verapamil drops contractility severely; NSAIDs hoard salt/water.',
      C: 'Fluid Overload Hazards: Steroids & pioglitazone trigger acute HF decompensation.',
      D: 'Opposite Guidelines: Those 2 classes cut HF deaths & hospitalizations dramatically!'
    },
    masteryRule: 'HFrEF 4 Pillars = ARNI (36-Hr Washout From ACEI!) + Carvedilol/Metoprolol Succinate + Spironolactone + SGLT2 Inhibitor! Avoid NSAIDs/Verapamil/Pioglitazone!'
  },
  {
    id: 'cc-hs-11',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>fluid resuscitation choice</mark> is first-line immediately in <mark>HYPOVOLEMIC HEMORRHAGIC SHOCK</mark> while awaiting typed and crossmatched packed RBCs?',
    cues: 'Hypovolemic Shock Resuscitation | <mark>Two Large-Bore IVs (16–18G) + Rapid ISOTONIC Crystalloid (0.9% NS or Lactated Ringer’s) → Warmed PRBCs (Massive Transfusion 1:1:1 RBC:FFP:Plt If Trauma Bleed!)</mark>',
    options: [
      { key: 'A', text: 'D5W hypotonic solution through a 24-gauge foot IV slowly at 50 mL/hr.' },
      { key: 'B', text: '<mark>Insert two large-bore IV catheters (16–18G) and infuse rapid warmed ISOTONIC crystalloid (0.9% NaCl or Lactated Ringer’s) while preparing type-and-crossmatched warmed PRBCs</mark>.' },
      { key: 'C', text: 'Give IV furosemide 40 mg and strict Trendelenburg head-down permanently.' },
      { key: 'D', text: 'Administer 0.45% half-normal saline only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Intravascular collapse requires fluids that <mark>STAY INSIDE THE BLOOD VESSELS</mark>! Hypotonic fluids (<mark>D5W, 0.45% NS</mark>) escape rapidly into cells/interstitium causing shock & cerebral edema. Infuse warmed <mark>0.9% NS or Lactated Ringer’s</mark> rapidly via <mark>16–18G</mark> lines + control bleeding + blood products! Note: severe head/hemorrhagic trauma avoids deep <mark>Trendelenburg</mark> (spikes ICP and impairs diaphragmatic breathing)—use <mark>supine flat or modified leg elevation (passive leg raise)</mark>!',
    distractorAudit: {
      A: 'Wrong Tonicity & Gauge: D5W leaves vessels fast and tiny 24G cannot resuscitate shock.',
      B: 'Correct Standard: Warmed isotonic 0.9% NS / LR via dual large-bore access + blood prep.',
      C: 'Shock Accelerator: Furosemide kills hypovolemic shock.',
      D: 'Hypotonic Error: 0.45% NS shifts intravascular fluid outward.'
    },
    masteryRule: 'Hypovolemic Shock = Dual 16–18G Lines + Warmed Isotonic 0.9% NS or LR + Blood Prep + Flat/Modified Legs Up (Never Deep Trendelenburg Head-Down)!'
  },
  {
    id: 'cc-hs-12',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>clinical parameter</mark> provides the MOST direct real-time indicator that global <mark>tissue perfusion and end-organ oxygenation are reversing out of SHOCK</mark>?',
    cues: 'Shock Resuscitation Success Indicators | <mark>Clearing/Falling Serum LACTATE + Urine Output ≥ 30 mL/hr (≥ 0.5 mL/kg/hr) + MAP ≥ 65 mmHg + Improving Alertness</mark>',
    options: [
      { key: 'A', text: 'Serum lactate rising steadily from 3.4 to 7.8 mmol/L.' },
      { key: 'B', text: '<mark>Serum lactate trending downward toward normal (< 2.0 mmol/L), urine output rising ≥ 30 mL/hr (≥ 0.5 mL/kg/hr), MAP ≥ 65 mmHg, and clearing mental status</mark>.' },
      { key: 'C', text: 'Heart rate rising from 118 to 148/min with mottled cyanotic knees.' },
      { key: 'D', text: 'Anuria for 4 consecutive hours despite high-dose norepinephrine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Anaerobic cellular hypoxia produces lactic acid (<mark>lactate > 2–4 mmol/L</mark>) while kidneys shut off first (<mark>oliguria < 30 mL/hr</mark>)! Falling <mark>lactate clearance + UOP ≥ 30 mL/hr + MAP ≥ 65 + warm skin/alert cognition</mark> confirm true microvascular resuscitation rather than fake BP numbers masking worsening ischemia!',
    distractorAudit: {
      A: 'Worsening Shock: Rising lactate proves ongoing anaerobic cellular dying.',
      B: 'Correct Resuscitation Success: Falling lactate + UOP ≥ 30 + MAP ≥ 65 + alert cognition.',
      C: 'Deteriorating Perfusion: Mottled knees & rising HR = failing compensation.',
      D: 'End-Organ Shutdown: Anuria signals severe ongoing renal ischemia.'
    },
    masteryRule: 'Shock Reversal Proof = Lactate Falling (< 2.0) + UOP ≥ 30 mL/hr (0.5 mL/kg/hr) + MAP ≥ 65 + Clear Mentation!'
  },
  {
    id: 'cc-hs-13',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client receiving IV <mark>MILRINONE</mark> for refractory decompensated heart failure develops <mark>BP dropping to 82/46 mmHg and bursts of ventricular tachycardia</mark>. Why does this drug drop blood pressure while boosting cardiac contractility?',
    cues: 'Milrinone (PDE-3 Inodilator) | <mark>Increases cAMP → Boosts Contractility (Inotropy) AND Vasodilates Arteries/Veins (Drops SVR/BP!) + High Arrhythmia Risk</mark>',
    options: [
      { key: 'A', text: '<mark>Milrinone is a phosphodiesterase-3 (PDE-3) "inodilator" — it boosts cardiac squeeze while causing systemic arterial & venous vasodilation (dropping preload/afterload and potentially causing severe hypotension & arrhythmias)</mark>.' },
      { key: 'B', text: 'Milrinone acts strictly as an alpha-1 vasoconstrictor identical to phenylephrine.' },
      { key: 'C', text: 'Milrinone blocks aldosterone at the distal renal tubule only.' },
      { key: 'D', text: 'Milrinone permanently heals scarred necrotic myocardium.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember <mark>Milrinone = Inotrope + Vasodilator ("Inodilator")</mark> via PDE-3 inhibition! Because it works downstream of beta-1 receptors, it works great even if the patient took chronic beta-blockers—yet its arterial vasodilation frequently demands <mark>telemetry + close BP/potassium/renal checks</mark> (cleared renally)!',
    distractorAudit: {
      A: 'Correct Mechanism: PDE-3 inhibition boosts cAMP → inotropy + vasodilation (hypotension/arrhythmia alert!).',
      B: 'Opposite Drug: Phenylephrine is pure alpha-1 vasoconstriction with zero inotropy.',
      C: 'Wrong Class: Describes spironolactone/eplerenone.',
      D: 'False Healing: Temporary hemodynamic support/bridge only.'
    },
    masteryRule: 'Milrinone = PDE-3 "Inodilator" (Works Even On Beta-Blockers!) → Boosts Contractility + Drops Afterload, Watch Hypotension & Ventricular Arrhythmias!'
  },
  {
    id: 'cc-hs-14',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>non-pharmacologic bedside habit</mark> helps an outpatient with chronic Heart Failure catch fluid decompensation days BEFORE ending up in the ICU with flash pulmonary edema?',
    cues: 'Heart Failure Daily Weight Early-Warning Rule | <mark>Weigh Every Morning Same Time/Scale AFTER Voiding Pre-Breakfast; Call MD For Gain ≥ 2–3 lb in 1 Day or ≥ 5 lb in 1 Week!</mark>',
    options: [
      { key: 'A', text: 'Weigh once monthly at bedtime after heavy supper while wearing heavy coats.' },
      { key: 'B', text: '<mark>Weigh every single morning right after urinating, before breakfast, in similar light clothing on the same scale — and notify clinic for sudden gain ≥ 2–3 lb in 24 hr or ≥ 5 lb in 1 week</mark>.' },
      { key: 'C', text: 'Restrict daily weights completely because scales create stress.' },
      { key: 'D', text: 'Stop taking furosemide on days when ankle socks leave deep indents.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '1 liter of retained water weighs ~<mark>2.2 lb (1 kg)</mark>! Catching a <mark>2–3 lb overnight jump</mark> lets clinic double an oral diuretic early at home before lungs fill with pink frothy fluid!',
    distractorAudit: {
      A: 'Inconsistent Data: Clothing, food, and time variability hide fluid retention.',
      B: 'Correct HF Standard: Same morning condition post-void pre-breakfast + 2–3 lb/day or 5 lb/wk call threshold.',
      C: 'Dangerous Omission: Missing the earliest fluid overload indicator.',
      D: 'Decompensation Error: Pitting ankle edema signals fluid retention requiring diuretic adherence/MD call.'
    },
    masteryRule: '1 L Water = 2.2 lb! Daily HF Weight = Morning Post-Void Pre-Breakfast → Call ≥ 2–3 lb/Day or ≥ 5 lb/Week!'
  },
  {
    id: 'cc-hs-15',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Following successful <mark>Return of Spontaneous Circulation (ROSC)</mark> after an out-of-hospital cardiac arrest, a comatose patient remains unresponsive. Which post-arrest ICU temperature & oxygenation management protects hypoxic brain neurons (<mark>Targeted Temperature Management / Post-ROSC</mark>)?',
    cues: 'Post-ROSC Neuroprotection | <mark>Targeted Temp Control (32–36°C / Prevent Fever ≥ 37.7°C!), Avoid Hypoxia & Hyperoxia (Titrate SpO2 92–98%), Keep MAP ≥ 65 mmHg</mark>',
    options: [
      { key: 'A', text: 'Warm the patient aggressively to 39.5°C to accelerate cerebral awakening.' },
      { key: 'B', text: '<mark>Maintain Targeted Temperature Management (prevent fever strictly / maintain goal 32–36°C or ≤ 37.5°C per protocol while treating shivering), titrate O2 to SpO2 92–98%, and sustain MAP ≥ 65 mmHg</mark>.' },
      { key: 'C', text: 'Let blood pressure stay 68/40 to prevent cerebral hyperemia.' },
      { key: 'D', text: 'Run 100% FiO2 indefinitely with arterial PaO2 > 400 mmHg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hyperthermia post-ROSC dramatically accelerates ischemic neuronal death! Preventing fever rigorously (goal TTM <mark>32–36°C</mark> / fever-avoidance < 37.5°C), preventing hyperoxic lung/brain free radicals (<mark>titrate SpO2 92–98%</mark>), and guarding <mark>MAP ≥ 65 mmHg</mark> preserve long-term neurological survival!',
    distractorAudit: {
      A: 'Neuronal Destruction: Fever sharply worsens post-arrest anoxic brain necrosis!',
      B: 'Correct Post-ROSC Bundle: Targeted temp/fever prevention + SpO2 92–98% + MAP ≥ 65.',
      C: 'Secondary Brain Ischemia: Hypotension starves injured brain tissue.',
      D: 'Hyperoxia Injury: Prolonged PaO2 > 300 worsens reperfusion oxidative injury.'
    },
    masteryRule: 'Post-ROSC Brain Guard = TTM / Zero Fever + Titrate SpO2 92–98% + Maintain MAP ≥ 65 mmHg!'
  },
  {
    id: 'cc-hs-16',
    domains: ['crit-hf-shock'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which ICU shock patient MUST be assessed and rescued <mark>FIRST</mark>?',
    cues: 'ICU Shock Acuity Triage | <mark>Stridor + Swollen Tongue + BP 66/34 Post-Contrast (Imminent Anaphylactic Airway Loss) vs Stable Resuscitated Hypovolemia</mark>',
    options: [
      { key: 'A', text: 'A patient recovering from mild hypovolemic shock whose HR fell to 84, BP 118/72, and UOP rose to 45 mL/hr.' },
      { key: 'B', text: '<mark>A patient 3 minutes after IV contrast injection clutching his throat with inspiratory stridor, swollen lips, hives, and BP 64/34 mmHg</mark>.' },
      { key: 'C', text: 'A chronic stable HFrEF patient with 1+ bilateral ankle edema awaiting morning weight.' },
      { key: 'D', text: 'A post-op patient on norepinephrine tapering off cleanly at 1 mcg/min with MAP 74.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immediate <mark>airway asphyxiation (stridor + angioedema) + distributive shock (BP 64/34)</mark> after contrast kills in minutes without <mark>IM Epinephrine STAT + airway management</mark>!',
    distractorAudit: {
      A: 'Resolved Shock: Normal vitals and strong UOP.',
      B: 'Correct #1 Airway/Shock Emergency: Active anaphylactic stridor + BP 64/34 → Epinephrine IM + airway STAT!',
      C: 'Chronic Baseline: Non-emergent.',
      D: 'Weaning Smoothly: Positive trend.'
    },
    masteryRule: 'Anaphylactic Stridor + BP Collapse = Absolute #1 ICU Airway/Shock Emergency → IM Epinephrine STAT!'
  },
  {
    id: 'cc-hs-17',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>classic clinical cues distinguish CARDIOGENIC SHOCK</mark> from hypovolemic shock? <mark>Select all that apply.</mark>',
    cues: 'Cardiogenic Shock Signs | <mark>Elevated CVP & Elevated PAWP (> 18 mmHg), Jugular Venous Distension, Bibasilar Pulmonary Crackles, Cold Clammy Skin, Low Cardiac Output, Hypotension</mark>',
    options: [
      { key: 'A', text: '<mark>Elevated PAWP (> 18 mmHg) and elevated CVP (> 12 mmHg)</mark>.' },
      { key: 'B', text: '<mark>Pulmonary crackles, tachypnea, dyspnea, and jugular venous distension (JVD)</mark>.' },
      { key: 'C', text: '<mark>Severe drop in Cardiac Output (< 2.5 L/min) with cool, clammy, mottled skin and oliguria</mark>.' },
      { key: 'D', text: 'Flat neck veins with PAWP 3 mmHg and CVP 1 mmHg.' },
      { key: 'E', text: '<mark>Narrowed pulse pressure, S3 gallop, and rising serum lactate</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Cardiogenic pump failure leaves too much fluid stuck behind the weak ventricle (<mark>HIGH CVP, HIGH PAWP > 18, JVD, wet lung crackles</mark>) while starved forward flow causes <mark>cold mottled skin, high lactate, oliguria, and hypotension</mark>! Flat veins + PAWP 3 (D) = Hypovolemic shock.',
    distractorAudit: {
      A: 'Cardiogenic Signature: Elevated filling pressures behind failed pump.',
      B: 'Cardiogenic Signature: Pulmonary edema crackles + systemic JVD.',
      C: 'Cardiogenic Signature: Low output + high SVR cold skin + oliguria.',
      D: 'Hypovolemic Trap: Empty CVP 1 / PAWP 3.',
      E: 'Cardiogenic Signature: S3 overload gallop + lactate hypoxia.'
    },
    masteryRule: 'Cardiogenic Shock = High CVP/PAWP + JVD + Wet Lungs + Cold Clammy Skin + High Lactate!'
  },
  {
    id: 'cc-hs-18',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which immediate steps make up the rapid emergency response to <mark>ACUTE DECOMPENSATED HEART FAILURE WITH FLASH PULMONARY EDEMA</mark>? <mark>Select all that apply.</mark>',
    cues: 'LMNOP Flash Pulmonary Edema | <mark>High-Fowler Legs Down, High-Flow O2 / BiPAP Positive Pressure, IV Nitroglycerin (Preload/Afterload), IV Furosemide, Carefully Monitored IV Morphine Only If Severe Air Hunger Without Hypercapnia</mark>',
    options: [
      { key: 'A', text: '<mark>Assist immediately into High-Fowler sitting position with legs dangling downward off bed edge</mark>.' },
      { key: 'B', text: '<mark>Deliver high-flow oxygen / initiate Non-Invasive Positive Pressure Ventilation (BiPAP/CPAP) to recruit flooded alveoli</mark>.' },
      { key: 'C', text: '<mark>Administer IV loop diuretic (furosemide/bumetanide) AND IV vasodilator (nitroglycerin if SBP allows) to unload preload rapidly</mark>.' },
      { key: 'D', text: '<mark>Monitor strict hourly urine output, serum potassium, and continuous ECG/SpO2</mark>.' },
      { key: 'E', text: 'Infuse 2,000 mL lactated Ringer’s bolus rapidly wide-open.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Positioning upright + dangling legs + <mark>BiPAP</mark> + <mark>IV Nitro + IV Furosemide</mark> rapidly breaks alveolar drowning! Never dump fluid boluses into pulmonary edema.',
    distractorAudit: {
      A: 'Immediate Relief: Gravity pools venous return away from thorax.',
      B: 'Immediate Relief: Positive pressure pushes alveolar fluid back into capillaries.',
      C: 'Immediate Relief: Rapid preload/afterload drop & diuresis.',
      D: 'Ongoing Safety: Tracks response & diuretic K+ wasting.',
      E: 'Fatal Overload: 2 L LR kills in flash pulmonary edema!'
    },
    masteryRule: 'Flash Pulmonary Edema = Sit Upright Legs Down + O2/BiPAP + IV Nitro + IV Furosemide + Hourly I&O/K+!'
  },
  {
    id: 'cc-hs-19',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>shock states match accurately with their signature clinical & hemodynamic pattern</mark>? <mark>Select all that apply.</mark>',
    cues: '5-Shock Differentiation | <mark>Hypovolemic (Cold/Low Preload) | Cardiogenic (Cold/High Preload) | Septic (Warm Early Low SVR) | Neurogenic (Warm + BRADYCARDIA) | Anaphylactic (Airway Angioedema/Wheeze + Low SVR)</mark>',
    options: [
      { key: 'A', text: '<mark>Hypovolemic Shock → Low CVP/PAWP, cold clammy skin, high SVR, tachycardia</mark>.' },
      { key: 'B', text: '<mark>Early Septic Shock → Warm flushed skin, bounding tachycardia, very LOW SVR (< 700), fever/lactate</mark>.' },
      { key: 'C', text: '<mark>Neurogenic Shock → High SCI ≥ T6, hypotension, BRADYCARDIA, warm dry skin</mark>.' },
      { key: 'D', text: '<mark>Anaphylactic Shock → Bronchospasm/laryngeal stridor, hives, sudden vasodilation hypotension → IM Epinephrine</mark>.' },
      { key: 'E', text: 'Cardiogenic Shock → PAWP 2 mmHg, empty flat neck veins, cured by rapid 4 L NS fluid challenge.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clean 5-shock summary! Notice E turns cardiogenic upside-down—cardiogenic has <mark>PAWP > 18 mmHg + JVD</mark> and gets drowned by 4 L NS.',
    distractorAudit: {
      A: 'Exact Match: Low preload + cold high SVR.',
      B: 'Exact Match: Warm distributive low SVR.',
      C: 'Exact Match: Hypotension + bradycardia + warm dry skin.',
      D: 'Exact Match: Airway angioedema + vasodilation → Epinephrine IM.',
      E: 'Flipped Profile: Cardiogenic has HIGH PAWP/JVD, NOT PAWP 2 mmHg.'
    },
    masteryRule: 'Master the 5 Shocks: Low All = Hypovolemic | High PAWP + Cold = Cardiogenic | Low SVR Warm = Septic | Low BP + Brady = Neurogenic | Stridor/Hives = Anaphylaxis!'
  },
  {
    id: 'cc-hs-20',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>safety checks are essential when managing a patient on an INTRA-AORTIC BALLOON PUMP (IABP)</mark>? <mark>Select all that apply.</mark>',
    cues: 'IABP Bedside Checklist | <mark>Keep Cannulated Leg Straight (Zero Hip Flex > 30°), Check Distal Foot Pulse + LEFT Radial Pulse + Hourly UOP, Watch Helium Leak/Coffee-Ground Rust Blood in Tubing, Never Leave Stationary > 30 Min</mark>',
    options: [
      { key: 'A', text: '<mark>Maintain bedrest with head of bed ≤ 30° and keep the femoral cannulated leg straight (logroll gently for back skin care)</mark>.' },
      { key: 'B', text: '<mark>Assess right pedal pulses/temp/color AND left radial pulse plus hourly urine output frequently (catches distal occlusion or upward/downward catheter migration!)</mark>' },
      { key: 'C', text: '<mark>Put IABP on standby/stop ONLY briefly (< 30 min) because stationary balloon promotes rapid aortic thrombus formation</mark>.' },
      { key: 'D', text: '<mark>Inspect helium tubing immediately for blood/rust flecks—if balloon rupture occurs, STOP pumping STAT and call surgeon!</mark>' },
      { key: 'E', text: 'Assist the patient to dangle at the edge of the bed with knees bent 90° for breakfast.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Blood inside helium tubing signals <mark>balloon rupture</mark> (stop IABP STAT—prevent fatal helium gas embolism!). Checking <mark>left radial pulse + pedal pulses + hourly UOP</mark> detects catheter migration early!',
    distractorAudit: {
      A: 'Correct: HOB ≤ 30° & straight hip prevent kinks/migration.',
      B: 'Correct: Catches leg ischemia, subclavian block, or renal artery block.',
      C: 'Correct: Never exceed 30 min stationary.',
      D: 'Correct: Blood in helium tubing = balloon tear → clamp/stop STAT!',
      E: 'Catastrophic Flex Error: Hip flexion ≥ 90° kinks/dislodges catheter!'
    },
    masteryRule: 'IABP Traps: Blood in Helium Tube = Rupture (Stop STAT!) | Left Radial Pulse Loss = Migrated Up! | UOP Drop = Blocked Renal! | Never Sit Upright!'
  },
  {
    id: 'cc-hs-21',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>food & fluid discharge habits</mark> support outpatient stability in a client with chronic Heart Failure (<mark>NYHA Class III</mark>)? <mark>Select all that apply.</mark>',
    cues: 'HF Self-Management | <mark>Low-Sodium Diet (~1,500–2,000 mg/Day — Fresh Foods, Herbs/Lemon, NO Canned/Deli Meats), Daily Morning Weight Log, Fluid Restriction If Prescribed, Annual Flu/Pneumococcal/COVID Vaccines</mark>',
    options: [
      { key: 'A', text: '<mark>Limit dietary sodium (~2,000 mg/day max) by choosing fresh fruits/meats seasoned with herbs/garlic/lemon instead of canned soups or deli ham</mark>.' },
      { key: 'B', text: '<mark>Keep daily morning weight record and notify provider for ≥ 2–3 lb overnight gain or worsening pillow orthopnea</mark>.' },
      { key: 'C', text: '<mark>Take morning furosemide consistently (plus eating high-K+ foods unless taking spironolactone/ACEI with hyperkalemia)</mark>.' },
      { key: 'D', text: '<mark>Stay up to date on annual influenza and pneumococcal vaccines to prevent respiratory decompensation</mark>.' },
      { key: 'E', text: 'Use daily potassium chloride salt substitutes liberally alongside spironolactone + lisinopril without checking labs.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the HF nutrition trap (Option E): patients told to cut table salt often grab <mark>"Salt Substitutes" (pure KCl!)</mark>—deadly when combined with <mark>ACEIs/ARBs + spironolactone</mark>!',
    distractorAudit: {
      A: 'Safe Diet: Fresh whole foods seasoned without salt.',
      B: 'Safe Monitoring: Tracks weight & rising pillow orthopnea.',
      C: 'Safe Med Adherence: Morning loop diuretic + K+ tailored to regimen.',
      D: 'Safe Prevention: Pneumonia/flu trigger #1 acute HF hospital admissions.',
      E: 'Hyperkalemia Trap: KCl salt substitutes + spironolactone + lisinopril = fatal hyperkalemia!'
    },
    masteryRule: 'HF Home = Low Na+ (No Canned/Deli) + Daily Morning Weight + Vaccines + Watch "No-Salt" KCl Substitutes on ACEI/Spironolactone!'
  },
  {
    id: 'cc-hs-22',
    domains: ['crit-hf-shock'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which cues alert the ICU nurse that a patient with <mark>severe Left Ventricular Assist Device (LVAD) support</mark> needs <mark>immediate emergency evaluation</mark>? <mark>Select all that apply.</mark>',
    cues: 'LVAD Complication Red Flags | <mark>Low-Flow / Suction Alarms, Dark Tea-Colored Urine (Hemolysis/Pump Thrombosis!), Sudden Neuro Deficit (Stroke!), Driveline Purulent Redness, Fever, Low Battery Alarm</mark>',
    options: [
      { key: 'A', text: '<mark>Sudden dark tea-colored urine and high LDH (signals red blood cell hemolysis from pump thrombosis!)</mark>' },
      { key: 'B', text: '<mark>Continuous "Low-Flow" or "Pump Stop" controller alarm with sudden syncope or dyspnea</mark>.' },
      { key: 'C', text: '<mark>Sudden facial droop, slurred speech, or one-sided weakness (stroke risk on anticoagulated LVAD)</mark>.' },
      { key: 'D', text: '<mark>Purulent foul drainage, warmth, or redness along the abdominal driveline exit tunnel</mark>.' },
      { key: 'E', text: 'Continuous smooth whirring hum over the left precordium while Doppler MAP reads 78 mmHg.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Top 4 LVAD killers = <mark>Pump Thrombosis (tea-colored hemolysis urine + power spikes!), Bleeding/Stroke, Right Ventricular Failure / Low-Flow tamponade, and Driveline Infection</mark>! Option E (steady hum + MAP 78) proves normal LVAD function!',
    distractorAudit: {
      A: 'Pump Thrombosis Emergency: Tea urine + LDH spike = clot inside rotor shearing RBCs!',
      B: 'Flow Emergency: Low-flow alarm = hypovolemia, tamponade, RV failure, or kinked cannula.',
      C: 'Stroke Emergency: High hemorrhagic & ischemic stroke risk despite INR goal.',
      D: 'Sepsis Threat: Driveline infection tracks straight into pump pocket.',
      E: 'Normal Working LVAD: Smooth hum + Doppler MAP 70–85!'
    },
    masteryRule: 'LVAD Alarms: Tea Urine = Pump Clot Hemolysis | Low Flow = Empty/Tamponade/RV Fail | Driveline Pus = Pocket Sepsis | Smooth Hum = Normal!'
  },

  // ==================== DOMAIN 48: crit-resp-vent (15 Single + 6 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'cc-rv-01',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An ICU patient intubated 4 hours ago for status asthmaticus triggers a sudden <mark>HIGH-PRESSURE VENTILATOR ALARM</mark> with <mark>SpO2 dropping from 98% to 84%</mark>. Using the <mark>DOPE</mark> troubleshooting mnemonic, what bedside check & action comes FIRST?',
    cues: 'High-Pressure Vent Alarm ("DOPE") | <mark>D = Dislodged Tube | O = Obstruction (Kinked Bite/Mucus Plug → Suction!) | P = Pneumothorax (Absent Breath Sounds + Tracheal Shift!) | E = Equipment Malfunction (Disconnect & Bag With 100% O2!)</mark>',
    options: [
      { key: 'A', text: 'Silence the alarm permanently and wait 15 minutes to see if SpO2 rebounds.' },
      { key: 'B', text: '<mark>Assess the PATIENT & breath sounds immediately: check for bitten/kinked tube or thick secretions (suction gently), rule out dislodgement or tension pneumothorax (trachea/breath sounds), and if distress/unclear cause persists → DISCONNECT ventilator and hand-bag manually with 100% O2</mark>!' },
      { key: 'C', text: 'Increase tidal volume to 1,000 mL immediately to overcome peak pressure.' },
      { key: 'D', text: 'Give IV morphine 10 mg before looking at chest rise.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the two vent alarms cold! <mark>HIGH-PRESSURE ALARM = Airway RESISTANCE / BLOCKAGE (DOPE: Dislodged ETT, Obstruction [biting tube, secretions, bronchospasm], Pneumothorax, Equipment/water in tubing)</mark>! <mark>LOW-PRESSURE ALARM = AIR LEAK / DISCONNECTION (Disconnected circuit, deflated ETT cuff leak, extubation!)</mark> Always <mark>assess patient FIRST—if acutely hypoxic and cause isn’t cleared in seconds, DISCONNECT and bag with 100% O2 ambu-bag</mark>!',
    distractorAudit: {
      A: 'Fatal Hypoxia Error: NEVER silence critical alarms without finding & fixing the airway block.',
      B: 'Correct DOPE Rescue: Assess patient/ETCO2/chest rise → clear obstruction/bite/pneumothorax → hand-bag 100% O2 if unresolved!',
      C: 'Barotrauma Hazard: Raising Vt above high pressure blows open alveolar pneumothorax!',
      D: 'Unsafe Priority: Sedating a hypoxic obstructed airway without fixing tube block/pneumothorax kills!'
    },
    masteryRule: 'Vent Alarms: HIGH Pressure = Resistance/Block ("DOPE": Dislodged, Obstruction/Bite/Mucus, Pneumothorax) | LOW Pressure = Disconnect/Cuff Leak!'
  },
  {
    id: 'cc-rv-02',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Immediately after difficult emergency endotracheal intubation, which tool provides the <mark>MOST RELIABLE REAL-TIME bedside confirmation</mark> that the ETT sits inside the trachea rather than the esophagus?',
    cues: 'ETT Placement Verification | <mark>GOLD STANDARD Real-Time Bedside = Continuous WAVEFORM CAPNOGRAPHY (Colorimetric/Quantitative CO2) + Bilateral Breath Sounds & Chest Rise → Final Depth Confirmation via Chest X-Ray (2–5 cm Above Carina)</mark>',
    options: [
      { key: 'A', text: 'Checking condensation fog inside the clear plastic tube alone.' },
      { key: 'B', text: '<mark>Continuous quantitative WAVEFORM CAPNOGRAPHY (ETCO2 detector) showing sustained exhaled CO2 waves, paired with bilateral breath sounds/no epigastric gurgling (followed by CXR verifying tip 2–5 cm above carina)</mark>.' },
      { key: 'C', text: 'Waiting 45 minutes for an arterial blood gas.' },
      { key: 'D', text: 'Listening only over the left stomach area.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember <mark>fog/mist inside tubing can trick you even in esophageal intubations</mark>! Immediately verify with <mark>continuous waveform capnography (ETCO2 ≥ 6 normal breaths)</mark> + auscultate <mark>epigastrium first (should be silent!), then bilateral lungs</mark> → mark cm depth at teeth/lip → get <mark>portable Chest X-Ray (tip 2–5 cm above carina)</mark>. If breath sounds heard ONLY on right chest = <mark>right mainstem bronchus migration (pull back slightly!)</mark>!',
    distractorAudit: {
      A: 'Unreliable Trap: Vapor fog occurs in gastric air too.',
      B: 'Correct Gold-Standard Sequence: Waveform capnography + bilateral chest auscultation + CXR depth 2–5 cm above carina.',
      C: 'Fatal Wait: 45 minutes of esophageal ventilation causes anoxic cardiac arrest.',
      D: 'Incomplete: Epigastric gurgling actually confirms ESOPHAGEAL misplacement—must pull immediately!'
    },
    masteryRule: 'ETT Placement = Immediate WAVEFORM CAPNOGRAPHY (ETCO2) + Equal Bilateral Lung Sounds (Silent Epigastrium) + CXR 2–5 cm Above Carina!'
  },
  {
    id: 'cc-rv-03',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient with severe sepsis develops <mark>Acute Respiratory Distress Syndrome (ARDS)</mark>: bilateral diffuse "white-out" pulmonary infiltrates, non-cardiogenic normal wedge pressure (PAWP 10 mmHg), and <mark>PaO2 58 mmHg despite FiO2 0.80 (P/F ratio = 72)</mark>. Which ventilator strategy & positioning improve survival?',
    cues: 'ARDS Protective Ventilation & Proning | <mark>LOW Tidal Volume (4–6 mL/kg Ideal Body Weight — Permissive Hypercapnia!), High PEEP (Watch BP!), & PRONE POSITIONING ≥ 12–16 Hr/Day!</mark>',
    options: [
      { key: 'A', text: 'High tidal volumes 12 mL/kg IBW with zero PEEP.' },
      { key: 'B', text: '<mark>Lung-protective LOW TIDAL VOLUME ventilation (4–6 mL/kg Ideal Body Weight, plateau pressure ≤ 30 cm H2O), titrated PEEP (monitoring hypotension from high intrathoracic pressure!), and PRONE POSITIONING</mark>.' },
      { key: 'C', text: 'Force continuous high FiO2 1.0 indefinitely without PEEP.' },
      { key: 'D', text: 'Routine 3 L normal saline fluid boluses every shift.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ARDSNet ICU gold standards! Stiff non-compliant ARDS lungs rupture fatally under large tidal volumes (<mark>volutrauma/barotrauma</mark>)—use <mark>LOW tidal volumes (4–6 mL/kg IBW based on HEIGHT, not actual obese weight!)</mark>, recruit collapsed dorsal alveoli with <mark>titrated PEEP (watch drop in venous return / BP + pneumothorax!)</mark>, and flip <mark>PRONE 12–16 hr/day</mark> to expand dorsal lung units & match V/Q perfusion!',
    distractorAudit: {
      A: 'Alveolar Rupture Trap: 12 mL/kg volutrauma destroys ARDS lungs fatally.',
      B: 'Correct Survival Standard: Low Vt 4–6 mL/kg IBW + PEEP + Prone positioning!',
      C: 'Oxygen Toxicity Trap: FiO2 1.0 without PEEP damages alveoli without opening collapsed dorsal regions.',
      D: 'Pulmonary Edema Trap: ARDS lungs leak fiercely—avoid conservative/excess fluid overload!'
    },
    masteryRule: 'ARDS Survival Triad = Low Vt (4–6 mL/kg IBW by HEIGHT!) + PEEP (Watch BP/Pneumo!) + PRONE Positioning (Protect Skin/ETT/Eyes)!'
  },
  {
    id: 'cc-rv-04',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting a closed <mark>water-seal CHEST TUBE drainage system</mark> in a patient 24 hours after thoracic surgery for pneumothorax, the nurse observes <mark>continuous vigorous bubbling inside the WATER-SEAL chamber (B)</mark> throughout both inspiration and expiration, whereas the suction chamber (C) bubbles gently as ordered. What does continuous water-seal bubbling indicate?',
    cues: 'Chest Tube Chamber Check | <mark>Water-Seal Chamber: Gentle "Tidaling" With Breaths = NORMAL; Intermittent Bubbling Early Pneumo = Clearing Air; CONTINUOUS VIGOROUS BUBBLING = AIR LEAK (Check Tubing Tape → Clamp Briefly Inch-by-Inch Only If Ordered to Locate Leak)!</mark>',
    options: [
      { key: 'A', text: 'Expected normal lung re-expansion with zero leak.' },
      { key: 'B', text: '<mark>An unwanted AIR LEAK in the system or chest pleural space — inspect every tubing connection from chest dressing down to collection box starting closest to the patient</mark>.' },
      { key: 'C', text: 'Normal expected continuous bubbling identical to the wet suction control chamber.' },
      { key: 'D', text: 'Clamped occluded tube causing tension pneumothorax.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Do NOT mix up Chamber B (Water Seal) vs Chamber C (Suction Control)! <mark>Suction Chamber (C)</mark> = SHOULD bubble gently continuously! <mark>Water-Seal Chamber (B)</mark> = should rise/fall gently with breathing (<mark>TIDALING</mark> — note: tidaling stops either when <mark>lung fully re-expanded OR tube is kinked/clotted!</mark>). <mark>CONTINUOUS bubbling in the WATER-SEAL chamber = AIR LEAK</mark>! Fix loose taped connections FIRST; if bubbling persists, briefly clamp near insertion site to tell whether leak is patient-side (lung tear—UNCLAMP STAT!) vs tubing/box leak!',
    distractorAudit: {
      A: 'Reversed Interpretation: Normal lung re-expansion stops bubbling AND stops tidaling.',
      B: 'Correct Assessment: Continuous water-seal bubbling = Air Leak → inspect tubing connections starting at chest dressing!',
      C: 'Classic Chamber Mix-Up: Wet Suction Control chamber bubbles gently continuously; Water-Seal should NEVER bubble continuously!',
      D: 'Opposite Effect: An occluded tube halts tidaling & bubbling completely.'
    },
    masteryRule: 'Water-Seal Chamber: Tidaling = Normal Patent Tube | Stopped Tidaling = Expanded Lung OR Kink/Clot | Continuous Bubbling = AIR LEAK (Never Clamp Routine Transport!)'
  },
  {
    id: 'cc-rv-05',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While turning a patient with a left chest tube, <mark>two chest tube scenarios occur on separate days</mark>: (1) Tubing slips accidentally off the plastic collection box connector; (2) The entire chest tube gets pulled completely OUT of the chest wall leaving an open hissing chest wound. What is the exact <mark>IMMEDIATE bedside action for EACH</mark>?',
    cues: 'Chest Tube Emergencies | <mark>Tubing Disconnected From Box → Dip Distal Tip 2 cm Into Bottle of STERILE WATER (Emergency Water Seal!) | Tube Pulled Out of Chest → Apply 3-Sided Occlusive Vaseline Gauze (Let Air Out, Stop Sucking In!) — NEVER Clamp Unnecessarily!</mark>',
    options: [
      { key: 'A', text: 'Clamp the chest tube permanently with two hemostats for 4 hours in both emergencies.' },
      { key: 'B', text: '<mark>(1) Disconnected tube: Immediately submerge open tube end ~2 cm into a bottle of STERILE WATER/SALINE to restore emergency water seal; (2) Tube pulled out of chest: Cover open wound immediately with STERILE OCCLUSIVE PETROLEUM GAUZE taped on THREE SIDES ("flutter valve") and give O2/call MD STAT!</mark>' },
      { key: 'C', text: 'Push the unsterile pulled-out tube straight back inside the chest cavity quickly.' },
      { key: 'D', text: 'Tape all 4 edges airtight tightly across an open pulled-out wound without provider check.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This pair appears on almost EVERY critical-care / predictor exam! (1) <mark>Tubing pops off box</mark> → clean quick-reconnect OR dip tube tip <mark>1–2 inches into STERILE WATER/NS</mark> (air bubbles out, cannot suck back in!). (2) <mark>Tube rips out of chest wall</mark> → <mark>STERILE Vaseline/occlusive dressing taped on 3 SIDES</mark> (or gloved hand first while someone grabs gauze!) lets trapped pleural air escape on exhalation while sealing inward sucking on inhalation—preventing fatal <mark>tension pneumothorax</mark>! Never tape all 4 sides if air is still escaping from a torn lung!',
    distractorAudit: {
      A: 'Tension Pneumo Trap: Clamping an actively leaking chest tube causes lethal tension pneumothorax in minutes!',
      B: 'Correct Dual Rescue: Bottle of sterile water (tube off box) + 3-sided Vaseline occlusive dressing (tube out of chest).',
      C: 'Empyema/Laceration Error: Never shove an unsterile pulled chest tube back in!',
      D: 'Tension Trap: Sealing 4 sides airtight traps leaking lung air inside the thorax unless carefully monitored/instructed!'
    },
    masteryRule: 'Chest Tube Off Box = Dip Tip 2 cm in STERILE WATER! Chest Tube Out of Chest = 3-Sided STERILE OCCLUSIVE Gauze! NEVER Clamp Without Order!'
  },
  {
    id: 'cc-rv-06',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which arterial blood gas (<mark>ABG</mark>) profile represents <mark>PARTIALLY COMPENSATED RESPIRATORY ACIDOSIS</mark> in an intubated COPD exacerbation patient?',
    cues: 'ABG Mastery | <mark>pH 7.31 (Acid), PaCO2 58 (High Respiratory Acid!), HCO3- 29 (Kidneys Retaining Base Moving Out of Normal 22–26 Toward Compensation, Yet pH Still < 7.35!)</mark>',
    options: [
      { key: 'A', text: '<mark>pH 7.31 | PaCO2 58 mmHg | HCO3- 29 mEq/L</mark>.' },
      { key: 'B', text: 'pH 7.38 | PaCO2 56 mmHg | HCO3- 32 mEq/L.' },
      { key: 'C', text: 'pH 7.30 | PaCO2 58 mmHg | HCO3- 24 mEq/L.' },
      { key: 'D', text: 'pH 7.49 | PaCO2 30 mmHg | HCO3- 23 mEq/L.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '3-Step ROME ABG check (Normal: <mark>pH 7.35–7.45, PaCO2 35–45, HCO3- 22–26</mark>): <mark>A</mark> = pH 7.31 (acid!), PaCO2 58 (matches acid = Resp Acidosis!), HCO3- 29 (out of 22–26 range trying to fix pH, yet pH still abnormal < 7.35 = <mark>PARTIALLY Compensated</mark>!). <mark>B</mark> = pH 7.38 inside 7.35–7.45 = <mark>FULLY Compensated</mark>! <mark>C</mark> = HCO3- 24 untouched inside normal = <mark>UNCOMPENSATED</mark>! <mark>D</mark> = Uncompensated Resp Alkalosis!',
    distractorAudit: {
      A: 'Exact Match: Abnormal pH (7.31) + Matching High CO2 (58) + Moving Abnormal HCO3- (29) = Partially Compensated Respiratory Acidosis!',
      B: 'Fully Compensated Trap: pH 7.38 is back inside 7.35–7.45 normal range!',
      C: 'Uncompensated Trap: HCO3- 24 has not shifted outside 22–26 yet!',
      D: 'Opposite Direction: Low CO2 + high pH = Respiratory Alkalosis.'
    },
    masteryRule: 'ABG Compensation Check: Companion Ion Inside Normal (22–26 / 35–45) = UNCOMPENSATED | Companion Moved + pH Abnormal = PARTIAL | pH Back in 7.35–7.45 = FULL!'
  },
  {
    id: 'cc-rv-07',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>evidence-based ICU VAP (Ventilator-Associated Pneumonia) Prevention Bundle</mark> cuts ICU mortality most reliably during mechanical ventilation?',
    cues: 'VAP Prevention Bundle | <mark>HOB Elevated 30–45°, Daily Sedation Vacation + Spontaneous Breathing Trial (SBT), Chlorhexidine (CHG) Oral Care, Stress Ulcer Prophylaxis (PPI/H2), DVT Prophylaxis, Subglottic Suction</mark>',
    options: [
      { key: 'A', text: 'Keep HOB completely flat supine 0° continuously and never lighten sedation until week 3.' },
      { key: 'B', text: '<mark>Maintain Head of Bed elevated 30–45°, perform daily "sedation vacation" + Spontaneous Breathing Trial readiness screen, routine oral care with 0.12% chlorhexidine (CHG) + teeth brushing, and GI/DVT prophylaxis</mark>.' },
      { key: 'C', text: 'Routinely instill 10 mL normal saline down the endotracheal tube before every suction pass.' },
      { key: 'D', text: 'Change clean closed-suction ventilator circuits daily unnecessarily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the modern ICU VAP bundle AND outdated myths! <mark>HOB 30–45° + Daily Sedation Holiday/SBT + Oral CHG + Subglottic drainage + Ulcer/DVT prophylaxis</mark> slash VAP dramatically! Modern evidence strictly <mark>BANS routine normal saline instillation down ETTs prior to suctioning</mark> (flushes biofilm bacteria deeper into alveoli and crashes SpO2!), and circuits only change when visibly soiled/malfunctioning!',
    distractorAudit: {
      A: 'VAP Trigger: Supine positioning drains contaminated oropharyngeal secretions down around the cuff.',
      B: 'Correct Bundle: Exact IHI/SCCM VAP prevention elements.',
      C: 'Outdated Harmful Myth: Normal saline ETT boluses wash bacteria straight into distal alveoli!',
      D: 'Infection Risk: Frequent unnecessary circuit breaks expose airways and spike VAP.'
    },
    masteryRule: 'VAP Bundle = HOB 30–45° + Daily Sedation Holiday/SBT + Oral CHG + GI/DVT Prophylaxis + NEVER Routine NS Down ETT Pre-Suction!'
  },
  {
    id: 'cc-rv-08',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before suctioning an intubated ICU patient with thick audible rhonchi, what <mark>exact sequence prevents severe suction-induced hypoxemia and mucosal necrosis</mark>?',
    cues: 'Endotracheal Suctioning Safety | <mark>Pre-Oxygenate 100% O2 30–60 Sec → Sterile Inline Pass WITHOUT Suction → Apply Intermittent Suction ≤ 10–15 Sec Only While Withdrawing → Let Rest 1 Min Between Passes (Max 2–3)</mark>',
    options: [
      { key: 'A', text: 'Apply continuous maximal suction while pushing catheter down, holding 35 seconds at a time without pre-oxygenation.' },
      { key: 'B', text: '<mark>Hyperoxygenate with 100% O2 for 30–60 sec beforehand, advance catheter gently with ZERO suction until resistance then pull back 1 cm, apply intermittent suction ONLY while withdrawing for ≤ 10–15 sec, and allow SpO2 recovery before next pass</mark>.' },
      { key: 'C', text: 'Set wall suction pressure to maximum 250 mmHg.' },
      { key: 'D', text: 'Suction automatically every hour on the clock regardless of lung sounds or ventilator waves.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Keep airway suction safe: <mark>hyperoxygenate 100% before/after</mark>, keep suction vacuum <mark>80–120 mmHg (adults ≤ 150 mmHg)</mark>, NEVER exceed <mark>10–15 seconds per pass</mark>, apply suction ONLY during withdrawal, watch for <mark>vagal bradycardia or hypoxia PVCs</mark> (stop suction immediately & oxygenate if HR drops!), and suction ONLY when clinically indicated (rhonchi, visible mucus, high peak pressures, sawtooth flow-volume loop)—not mindless clock schedules!',
    distractorAudit: {
      A: 'Mucosal Stripping/Hypoxia: Suctioning on insertion strips tracheal mucosa; 35 seconds causes cardiac arrest!',
      B: 'Correct Exact Steps: 100% pre-O2 + zero suction on advance + ≤ 10–15 sec intermittent on exit.',
      C: 'Trauma Pressure: > 150 mmHg tears tracheal epithelium; keep adult wall suction ~80–120 mmHg.',
      D: 'Unnecessary Trauma: Routine scheduled suctioning harms mucosa—suction PRN clinical cues.'
    },
    masteryRule: 'ETT Suction = Hyperoxygenate 100% + No Suction Going Down + ≤ 10–15 Sec Only Coming Out (80–120 mmHg)! Stop If HR/SpO2 Drops!'
  },
  {
    id: 'cc-rv-09',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'During a morning <mark>Spontaneous Breathing Trial (SBT)</mark> to evaluate extubation readiness, which clinical change requires <mark>IMMEDIATELY aborting the SBT and returning the patient to full ventilator support</mark>?',
    cues: 'Weaning / SBT Failure Criteria | <mark>RR > 35/min, SpO2 < 90%, HR Jump > 20% or > 130/min, Paradoxical Abdominal Breathing ("See-Saw"), Severe Diaphoresis/Agitation, RSBI (f/Vt) > 105</mark>',
    options: [
      { key: 'A', text: 'Respiratory rate 18/min, SpO2 97%, calm alert nods, and tidal volume 480 mL.' },
      { key: 'B', text: '<mark>Respiratory rate climbing to 38/min, SpO2 dropping to 87%, heart rate jumping from 82 to 134/min, profuse diaphoresis, and inward abdominal sucking on inspiration (respiratory muscle fatigue)</mark>.' },
      { key: 'C', text: 'BP steady 124/76 with mild cough clearing small mucus.' },
      { key: 'D', text: 'RSBI (Rapid Shallow Breathing Index) calculated at 52 breaths/min/L.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know exact SBT failure rules: <mark>RR > 35/min, SpO2 < 90%, HR > 130–140 or > 20% rise, accessory muscle fatigue / paradoxical breathing, agitation/sweat, or RSBI > 105</mark> mean diaphragm failure—stop SBT immediately before respiratory arrest! An <mark>RSBI < 105</mark> (Option D: 52!) predicts weaning SUCCESS alongside strong cough, intact gag, minimal secretions, and positive <mark>cuff-leak test</mark> (rules out lethal laryngeal edema post-extubation!).',
    distractorAudit: {
      A: 'Weaning Success: Calm breathing, strong Vt, normal RR/SpO2.',
      B: 'Correct SBT Abort Criteria: Tachypnea 38 + hypoxia 87% + HR 134 + sweat + fatigue demand immediate rest!',
      C: 'Expected Readiness: Cough ability predicts safe post-extubation airway clearance.',
      D: 'Passing Predictor: RSBI < 105 supports extubation readiness.'
    },
    masteryRule: 'Abort Weaning Trial STAT If: RR > 35, SpO2 < 90%, HR ↑ > 20%, Sweat/Fatigue, or RSBI > 105! (RSBI < 105 + Cuff-Leak = Ready to Extubate!)'
  },
  {
    id: 'cc-rv-10',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'One hour after extubation from a 6-day intubation, a patient develops <mark>high-pitched inspiratory STRIDOR, hoarse squeaking voice, suprasternal retractions, and rising panic</mark>. What emergency complication and immediate treatment apply?',
    cues: 'Post-Extubation Laryngeal Edema (Stridor) | <mark>Inspiratory Stridor = Upper Airway Swelling → High-Humidity O2 + STAT NEBULIZED RACEMIC EPINEPHRINE + IV Dexamethasone + Prep Re-Intubation Tray STAT!</mark>',
    options: [
      { key: 'A', text: 'Reassure him mild sore throat hoarseness lasts days and send him to regular floor immediately.' },
      { key: 'B', text: '<mark>Acute post-extubation LARYNGEAL EDEMA (airway obstruction!) — sit upright, give cool humidified O2 + STAT NEBULIZED RACEMIC EPINEPHRINE + IV corticosteroids, and keep emergency re-intubation box at bedside</mark>!' },
      { key: 'C', text: 'Administer oral ibuprofen and cough syrup with water.' },
      { key: 'D', text: 'Lower head flat and give IV morphine 6 mg for restlessness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Mild hoarseness without stridor is common post-ETT, BUT <mark>audible INSPIRATORY STRIDOR + retractions</mark> signals severe <mark>glottic/laryngeal swelling closing the windpipe</mark>! Rescue = <mark>Racemic Epinephrine nebulizer (vasoconstricts swollen vocal cords STAT!) + IV Dexamethasone + Heliox/O2 + immediate re-intubation readiness</mark>!',
    distractorAudit: {
      A: 'Fatal Airway Closure: Stridor + retractions means imminent total airway occlusion!',
      B: 'Correct Rescue: Sit upright + humidified O2 + Racemic Epi + IV steroids + re-intubation readiness!',
      C: 'Aspiration & Ineffective Error: Never feed pills/water during acute laryngeal stridor!',
      D: 'Respiratory Arrest Error: Morphine suppresses hypoxic drive and worsens airway obstruction!'
    },
    masteryRule: 'Post-Extubation Mild Hoarse = Expect | INSPIRATORY STRIDOR + Retractions = Laryngeal Edema Emergency → Upright + Racemic Epi + IV Steroid + Intubation Kit!'
  },
  {
    id: 'cc-rv-11',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical triad identifies MASSIVE / HIGH-RISK PULMONARY EMBOLISM (PE)</mark> obstructing right ventricular outflow in a post-op patient who suddenly collapses while walking to the bathroom?',
    cues: 'Massive Pulmonary Embolism (Obstructive Shock) | <mark>Sudden Dyspnea/Tachypnea + Pleuritic Chest Pain + Hypoxia + Tachycardia + Obstructive Shock (High CVP/JVD + Hypotension!) → STAT Oxygen, CTA Chest, Anticoagulation (or Systemic tPA/Thrombectomy If Shock!)</mark>',
    options: [
      { key: 'A', text: '<mark>Sudden severe dyspnea, pleuritic chest pain, tachypnea, tachycardia, acute SpO2 drop, JVD/hypotension (right heart strain) — elevate HOB, apply high-flow O2 STAT, start IV heparin/CTA or systemic thrombolysis/thrombectomy if unstable</mark>.' },
      { key: 'B', text: 'Gradual productive yellow sputum over 3 weeks with chronic ankle edema.' },
      { key: 'C', text: 'Slow resting bradycardia 46/min with 100% SpO2.' },
      { key: 'D', text: 'Diffuse hyperresonance with absent unilateral breath sounds cured by chest tube.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know PE vs Tension Pneumo fast! Both cause sudden dyspnea, tachycardia, JVD, and shock—yet <mark>PE keeps CLEAR bilateral breath sounds with sudden sharp pleuritic pain & acute hypoxia/unexplained tachycardia (D-dimer/CTA)</mark>, whereas <mark>Tension Pneumothorax causes ABSENT unilateral breath sounds + tracheal deviation</mark>! Massive shock PE (<mark>BP < 90</mark>) needs emergency <mark>thrombolysis (alteplase) or catheter embolectomy</mark>, not just warfarin later!',
    distractorAudit: {
      A: 'Correct Classic Match: Sudden dyspnea + pleuritic pain + hypoxia + tachycardia + RV strain/JVD shock.',
      B: 'Chronic Bronchitis/Infection: Gradual purulent cough is pneumonia/COPD, not acute saddle PE.',
      C: 'Opposite Vitals: PE virtually always causes sudden tachycardia/tachypnea.',
      D: 'Tension Pneumothorax: Absent lung sounds on one hemithorax differentiates pneumo from PE.'
    },
    masteryRule: 'Sudden Post-Op Dyspnea + Pleuritic Pain + SpO2 Crash + Tachycardia + Bilateral Clear Lungs = PULMONARY EMBOLISM → HOB Up + O2 STAT + Heparin / tPA (If Shock)!'
  },
  {
    id: 'cc-rv-12',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>ABG & electrolyte hazard</mark> develops when an acute hyperventilating panic or mechanical-ventilator patient’s respiratory rate is accidentally set too fast (<mark>RR 28/min, Vt 700 mL</mark>), driving <mark>pH 7.56, PaCO2 23 mmHg, HCO3- 23 mEq/L</mark>?',
    cues: 'Severe Respiratory Alkalosis Consequences | <mark>Blowing Off Too Much CO2 → High pH Binds Calcium Tighter to Albumin → Symptomatic HYPOCALCEMIA (Circumoral Tingling, Carpopedal Tetany) + Cerebral Vasoconstriction!</mark>',
    options: [
      { key: 'A', text: '<mark>Acute RESPIRATORY ALKALOSIS — triggers perioral numbness, finger tingling, muscle carpopedal tetany (low ionized Ca++), and lightheadedness; reduce ventilator rate/minute ventilation (or coach slow breathing if spontaneous)</mark>.' },
      { key: 'B', text: 'Severe metabolic acidosis requiring IV sodium bicarbonate.' },
      { key: 'C', text: 'Hyperkalemic cardiac paralysis requiring calcium gluconate for peaked T waves.' },
      { key: 'D', text: 'Normal expected post-op ventilation goal.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Remember the acid-base ionization shift: <mark>ALKALOSIS lowers free ionized Ca++ (calcium binds tighter to albumin!) → tingling lips/fingers & tetany + cerebral vasoconstriction</mark>! <mark>ACIDOSIS frees Ca++ and shifts K+ OUT of cells → hyperkalemia</mark>! Lower excessive minute ventilation cleanly.',
    distractorAudit: {
      A: 'Correct Mechanism & Action: Low CO2 + pH 7.56 = Resp Alkalosis → ionized hypocalcemia tingling/tetany → lower RR/Vt!',
      B: 'Opposite Acid-Base: Giving bicarbonate to pH 7.56 triggers lethal alkalotic seizures.',
      C: 'Opposite Shift: Alkalosis drives K+ INTO cells (HYPOkalemia), not hyperkalemia.',
      D: 'Unsafe Over-Ventilation: pH 7.56 reduces cerebral perfusion dangerously.'
    },
    masteryRule: 'Over-Ventilated Low PaCO2 (pH > 7.45) = Respiratory Alkalosis → Tingling Lips/Tetany (Low Ionized Ca++!) → Decrease Ventilator Rate / Slow Breaths!'
  },
  {
    id: 'cc-rv-13',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>ICU safety check prevents lethal HYPOXIC BAROTRAUMA / CARDIAC ARREST</mark> right after increasing <mark>PEEP from 5 cm H2O to 16 cm H2O</mark> in a patient with severe ARDS?',
    cues: 'High PEEP Complications | <mark>High PEEP Compresses Thoracic Vena Cava → Drops Venous Return (HYPOTENSION / ↓ Cardiac Output!) + Raises Peak Alveolar Pressure → Pneumothorax Risk!</mark>',
    options: [
      { key: 'A', text: 'Stop all blood pressure monitoring because PEEP improves cardiac output automatically.' },
      { key: 'B', text: '<mark>Monitor BLOOD PRESSURE / cardiac output closely (high intrathoracic pressure drops venous return → treat hypotension with cautious fluids/vasopressors) AND watch suddenly spiked peak pressures + absent unilateral breath sounds (tension pneumothorax!)</mark>' },
      { key: 'C', text: 'Turn off continuous pulse oximetry once PEEP exceeds 12 cm H2O.' },
      { key: 'D', text: 'Disconnect the PEEP valve every 15 minutes to let all alveoli collapse back down.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the double danger of <mark>HIGH PEEP (> 10–15 cm H2O)</mark>: (1) Positive chest pressure squeezes the vena cava → <mark>HYPOTENSION</mark> (especially if hypovolemic!); (2) Over-distends stiff alveoli → <mark>BAROTRAUMA PNEUMOTHORAX</mark>! Also remember <mark>NEVER disconnect PEEP unnecessarily</mark> ("derecruitment")—always use closed inline suctioning!',
    distractorAudit: {
      A: 'Reversed Hemodynamics: High PEEP cuts preload/CO in most hypovolemic or normal lungs.',
      B: 'Correct ICU Guard: Watch immediate BP drop (↓ venous return) & sudden unilateral absent breath sounds (pneumothorax)!',
      C: 'Monitoring Error: Keep continuous SpO2 & capnography active.',
      D: 'Derecruitment Harm: Breaking PEEP collapses recruited ARDS alveoli immediately and crashes SpO2!'
    },
    masteryRule: 'High PEEP Watchlist = 1. Hypotension (Squeezed Venous Return!) + 2. Tension Pneumothorax! Use Closed Inline Suctioning (Never Break PEEP)!'
  },
  {
    id: 'cc-rv-14',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>oxygen delivery device & flow rule</mark> delivers a <mark>precise, exact fixed FiO2 (e.g., 24%, 28%, 35%, or 40%)</mark> ideal for a chronic CO2-retaining COPD patient where uncontrolled 100% flow risks hypercapnic narcosis?',
    cues: 'Oxygen Delivery Devices | <mark>VENTURI MASK (Fixed Exact FiO2 via Color-Coded Jet Valves 24–50%!) | Non-Rebreather (60–95% at 10–15 L/min — Keep Reservoir Bag Inflated!)</mark>',
    options: [
      { key: 'A', text: '<mark>VENTURI MASK (air-entrainment mask) — delivers exact fixed FiO2 regardless of erratic patient breathing pattern (best precision for chronic hypercapnic COPD)</mark>.' },
      { key: 'B', text: 'Simple face mask running at 2 L/min.' },
      { key: 'C', text: 'Uninflated nonrebreather mask at 4 L/min.' },
      { key: 'D', text: 'Uncalibrated nasal cannula at 12 L/min.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know exact O2 device rules: (1) <mark>VENTURI MASK = most precise FiO2</mark> (24%–50%, gold for COPD!). (2) <mark>Simple Face Mask</mark> = <mark>NEVER run < 5–6 L/min</mark> (patient rebreathes exhaled CO2 inside the mask!). (3) <mark>Non-Rebreather</mark> = run <mark>10–15 L/min</mark> so reservoir bag stays <mark>2/3 inflated even on inspiration</mark> (target COPD SpO2 = <mark>88–92%</mark>—never let a true hypoxic patient suffocate though!).',
    distractorAudit: {
      A: 'Correct Device Match: Venturi delivers exact steady FiO2 cleanly.',
      B: 'CO2 Rebreathing Hazard: Running a simple mask < 5 L/min fails to flush exhaled CO2!',
      C: 'Suffocation Hazard: Nonrebreather below 10 L/min collapses bag and traps CO2!',
      D: 'Drying/Barotrauma: Standard nasal cannula caps cleanly at 1–6 L/min (use heated High-Flow Nasal Cannula for high flows).'
    },
    masteryRule: 'Most Precise O2 = VENTURI Mask (24–50% COPD) | Simple Mask ≥ 5 L/min | Nonrebreather ≥ 10–15 L/min (Bag 2/3 Full)!'
  },
  {
    id: 'cc-rv-15',
    domains: ['crit-resp-vent'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Four ICU patients require respiratory checks. Which patient demands the <mark>FIRST immediate beside action</mark>?',
    cues: 'Respiratory ICU Triage | <mark>Post-Thoracentesis/Subclavian Central Line Absent Left Breath Sounds + Tracheal Shift Right + BP 76/44 (Tension Pneumothorax!) vs Mild Stable Tidaling</mark>',
    options: [
      { key: 'A', text: 'A ventilated ARDS patient breathing steadily with HOB 35° and SpO2 94% on PEEP 10.' },
      { key: 'B', text: '<mark>A patient 10 minutes after left subclavian central line insertion exhibiting sudden severe dyspnea, SpO2 81%, ABSENT breath sounds on the left chest, trachea shifted right, JVD, and BP 74/42</mark>.' },
      { key: 'C', text: 'A day-2 chest tube patient showing gentle 2-cm tidaling in the water-seal column with SpO2 97%.' },
      { key: 'D', text: 'A stable COPD patient on Venturi 28% with SpO2 90% eating breakfast calmly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Left subclavian line attempt → <mark>IATROGENIC TENSION PNEUMOTHORAX (Absent breath sounds on affected left side + hyperresonance + JVD + BP 74/42 + tracheal deviation AWAY to right)</mark> — immediate <mark>needle thoracostomy decompression (2nd ICS midclavicular / 4th–5th anterior axillary) + chest tube STAT</mark>!',
    distractorAudit: {
      A: 'Stable Baseline: Goal ARDS SpO2 & HOB.',
      B: 'Correct #1 Emergency: Tension pneumothorax kills via twisted vena cava obstructive shock in minutes!',
      C: 'Normal Expected Sign: Gentle tidaling confirms patent functioning chest tube.',
      D: 'Target Stability: SpO2 90% is ideal COPD goal.'
    },
    masteryRule: 'Absent Unilateral Breath Sounds + JVD + Trachea Shifted Away + Shock BP Post-Subclavian/Trauma = TENSION PNEUMOTHORAX → Needle Decompression STAT!'
  },
  {
    id: 'cc-rv-16',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which troubleshooting causes trigger a <mark>HIGH-PRESSURE VENTILATOR ALARM</mark> vs a Low-Pressure alarm? <mark>Select all that apply.</mark>',
    cues: 'High-Pressure Vent Causes | <mark>Thick Mucus Plug / Bronchospasm, Patient Biting/Gagging/Coughing Against ETT, Kinked Tubing / Water Condensation Pool, Pneumothorax, Right Mainstem Slip</mark>',
    options: [
      { key: 'A', text: '<mark>Thick retained endotracheal secretions blocking the airway (needs suctioning)</mark>.' },
      { key: 'B', text: '<mark>Patient biting the oral endotracheal tube or violently coughing/fighting ventilator synchrony</mark>.' },
      { key: 'C', text: '<mark>Water pooled inside dependent ventilator tubing or kinked compressed circuit</mark>.' },
      { key: 'D', text: '<mark>Sudden tension pneumothorax or severe bronchospasm</mark>.' },
      { key: 'E', text: 'Accidental complete disconnection of the ventilator hose from the ETT.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>HIGH pressure = RESISTANCE/BLOCKAGE</mark> (secretions, biting, water kink, bronchospasm, pneumothorax). Disconnection or cuff leak (E) = <mark>LOW-PRESSURE ALARM</mark>!',
    distractorAudit: {
      A: 'High-Pressure: Airway resistance block.',
      B: 'High-Pressure: Tube kink/bite spikes peak pressure.',
      C: 'High-Pressure: Water pooling narrows circuit diameter.',
      D: 'High-Pressure: Chest compression / severe bronchospasm raises pressure.',
      E: 'Low-Pressure Trap: Complete circuit pop-off drops pressure to zero!'
    },
    masteryRule: 'High Pressure = Blockage/Resistance (Mucus, Bite, Water/Kink, Pneumo) | Low Pressure = Leak (Popped Circuit / Deflated Cuff)!'
  },
  {
    id: 'cc-rv-17',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>PRONE POSITIONING nursing protections</mark> are MANDATORY while nursing an intubated ARDS patient prone for 16 hours? <mark>Select all that apply.</mark>',
    cues: 'ICU Proning Safety Checklist | <mark>Protect ETT/Airway During Flip (RT At Head!), Pad Eyes/Forehead/Knees/Ears/Breasts/Genitalia, Tape Eyes Shut With Lubricant (Corneal Ulcer!), Keep Feeding Careful/Monitor Pressures, Have Crash/Flip Plan Ready</mark>',
    options: [
      { key: 'A', text: '<mark>Keep Respiratory Therapist dedicated strictly to stabilizing the ETT at head of bed throughout the coordinated turn</mark>.' },
      { key: 'B', text: '<mark>Apply ocular lubricant and gently tape eyelids shut + use cushioned prone head cradle to protect eyes, nose, ears, breasts, iliac crests, and knees</mark>.' },
      { key: 'C', text: '<mark>Ensure EKG leads move onto patient’s BACK (leaving chest open!) and reposition limbs/head gently every 2 hours ("swimmer position")</mark>.' },
      { key: 'D', text: '<mark>Keep HOB tilted slightly upward (reverse Trendelenburg ~10–15°) to limit facial edema and tube reflux</mark>.' },
      { key: 'E', text: 'Leave rigid plastic chest-tube connectors directly underneath the sternum weight-bearing.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Proning dramatically rescues ARDS hypoxia—yet fatal pressure injuries (corneal ulcers, facial necrosis, breast/genital injury) and accidental ETT pull-out happen without disciplined <mark>swimmer-turn padding, eye lube/tape, RT at the head, and moving ECG patches to the back</mark>!',
    distractorAudit: {
      A: 'Critical Airway Rule: Dedicated airway holder prevents accidental extubation during flip.',
      B: 'Critical Pressure Rule: Protects corneas, ears, face, knees, and chest.',
      C: 'Critical Monitoring Rule: Back ECG leads prevent chest ulcers & stay clear if emergency flip needed.',
      D: 'Swelling Control: Gentle reverse Trendelenburg reduces head/airway edema.',
      E: 'Necrosis Error: Rigid tubing beneath prone trunk drills immediate deep pressure necrosis!'
    },
    masteryRule: 'ARDS Proning = RT Holds ETT + Eye Lube/Tape + Foam Pads Face/Knees + Move ECG Pads to Back + Swimmer Turns Q2H!'
  },
  {
    id: 'cc-rv-18',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>ABG pairs match accurately with their clinical acid-base condition</mark>? <mark>Select all that apply.</mark>',
    cues: 'ICU ABG Recognition | <mark>COPD Chronic Retention = Compensated Resp Acidosis | Heroin Overdose = Uncompensated Resp Acidosis | DKA Kussmaul = Partially Compensated Met Acidosis | GI NG Suction/Vomiting = Metabolic Alkalosis</mark>',
    options: [
      { key: 'A', text: '<mark>Acute opioid overdose (RR 5/min): pH 7.21, PaCO2 66, HCO3- 25 → Uncompensated Respiratory Acidosis</mark>.' },
      { key: 'B', text: '<mark>Severe Diabetic Ketoacidosis with Kussmaul breathing: pH 7.22, PaCO2 24, HCO3- 11 → Partially Compensated Metabolic Acidosis</mark>.' },
      { key: 'C', text: '<mark>Continuous NG tube suctioning losing gastric HCl: pH 7.51, PaCO2 46, HCO3- 34 → Partially Compensated Metabolic Alkalosis</mark>.' },
      { key: 'D', text: '<mark>Stable end-stage COPD outpatient: pH 7.37, PaCO2 58, HCO3- 33 → Fully Compensated Respiratory Acidosis</mark>.' },
      { key: 'E', text: 'Hyperventilating panic attack: pH 7.24, PaCO2 60, HCO3- 25 → Respiratory Alkalosis.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 scenarios (A–D) match ROME precisely! Panic hyperventilation (E) blows off CO2 (PaCO2 LOW < 35 and pH HIGH > 7.45), whereas PaCO2 60 / pH 7.24 is respiratory acidosis!',
    distractorAudit: {
      A: 'Exact Match: Low RR holds CO2 → uncompensated resp acidosis.',
      B: 'Exact Match: Low HCO3- 11 + fast Kussmaul CO2 blow-off (24), pH still low 7.22 = partial comp met acidosis.',
      C: 'Exact Match: Acid loss raises HCO3- 34 + mild hypoventilation PaCO2 46.',
      D: 'Exact Match: Long-standing high CO2 balanced by kidney HCO3- 33 bringing pH inside 7.35–7.45!',
      E: 'Flipped Acid-Base: Panic drops PaCO2 (< 35) and raises pH (> 7.45)!'
    },
    masteryRule: 'ROME ABG Link: Opioid Slow Breath = Resp Acidosis | DKA/Diarrhea/Shock = Met Acidosis | Vomiting/NG Suction = Met Alkalosis | Panic = Resp Alkalosis!'
  },
  {
    id: 'cc-rv-19',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which nursing rules prevent harm when managing a <mark>WATER-SEAL CHEST TUBE SYSTEM</mark>? <mark>Select all that apply.</mark>',
    cues: 'Chest Tube Bedside Safety | <mark>Keep Drainage Box BELOW Chest Level Always, Coil Loops Flat on Bed (No Dependent U-Loop Clots!), Never Strip/Milk Tubing Aggressively, Keep Sterile Water + Vaseline Gauze At Bedside</mark>',
    options: [
      { key: 'A', text: '<mark>Keep collection drainage unit strictly BELOW chest level at all times (especially during transfers) so fluid cannot siphon back into pleural space</mark>.' },
      { key: 'B', text: '<mark>Avoid dependent U-shaped sagging loops of tubing below the bed; coil straight/gently across mattress</mark>.' },
      { key: 'C', text: '<mark>Keep sterile Vaseline occlusive gauze + sterile water bottle immediately accessible at bedside for emergencies</mark>.' },
      { key: 'D', text: '<mark>Report sudden bright-red drainage ≥ 100–200 mL/hr immediately as active intrathoracic hemorrhage</mark>.' },
      { key: 'E', text: 'Aggressively strip/milk the silicone tubing with hand rollers every hour.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>aggressive tubing stripping creates extreme negative intrathoracic pressure (> -400 cm H2O!)</mark> that tears lung tissue and spikes bleeding—gentle hand-over-hand squeezing only if clot visibly obstructs per facility policy! Keep box below chest and watch bright red bleeding ≥ 100–150 mL/hr!',
    distractorAudit: {
      A: 'Safe: Prevents retrograde fluid backflow.',
      B: 'Safe: Eliminates fluid-filled U-traps blocking drainage.',
      C: 'Emergency Ready: Sterile water + Vaseline gauze at bedside.',
      D: 'Hemorrhage Alert: ≥ 100–150 mL/hr bright red calls surgeon STAT.',
      E: 'Lung Tear Hazard: Routine aggressive chest-tube stripping damages pleura dangerously!'
    },
    masteryRule: 'Chest Tube Care = Box Always Below Chest + No Dependent U-Loops + NO Aggressive Stripping + Vaseline Gauze & Sterile Water At Bedside!'
  },
  {
    id: 'cc-rv-20',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>pre-extubation assessment checks</mark> verify a mechanically ventilated ICU patient is ready for safe tube removal? <mark>Select all that apply.</mark>',
    cues: 'Extubation Readiness Checklist | <mark>Successful 30–120 Min SBT (RSBI < 105, Stable Vitals/ABG), Positive CUFF-LEAK Test (Rules Out Laryngeal Edema!), Strong Cough + Minimal Secretions, Follows Commands Awake</mark>',
    options: [
      { key: 'A', text: '<mark>Passes Spontaneous Breathing Trial smoothly with stable SpO2 ≥ 92% on FiO2 ≤ 40–50% and PEEP ≤ 5–8</mark>.' },
      { key: 'B', text: '<mark>Awake, follows simple commands ("squeeze fingers, lift head off pillow"), and demonstrates strong cough with minimal thin secretions</mark>.' },
      { key: 'C', text: '<mark>Positive cuff-leak test present (audible air flow around deflated cuff confirming absence of severe laryngeal edema)</mark>.' },
      { key: 'D', text: '<mark>Hemodynamically stable off high-dose vasopressors with corrected severe metabolic acidosis</mark>.' },
      { key: 'E', text: 'Deeply sedated RASS -4 on Propofol 50 mcg/kg/min with absent gag reflex.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Never extubate a deeply sedated (<mark>RASS -4</mark>) patient without gag/head-lift airway protection or missing cuff-leak! Always have <mark>O2, suction, bag-mask, racemic epi, and re-intubation tray</mark> ready right at bedside!',
    distractorAudit: {
      A: 'Ready: Passed low-support SBT.',
      B: 'Ready: Neuro airway protection + cough strength.',
      C: 'Ready: Cuff-leak excludes severe subglottic swelling.',
      D: 'Ready: Stable cardiovascular reserve.',
      E: 'Airway Collapse Error: RASS -4 without gag leads to immediate hypoxic arrest upon tube removal!'
    },
    masteryRule: 'Extubation Ready = Passed SBT + Awake Following Commands/Head-Lift + Strong Cough + Audible Cuff Leak!'
  },
  {
    id: 'cc-rv-21',
    domains: ['crit-resp-vent'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-yield tracheostomy emergency & routine care actions</mark> protect patients with fresh surgical tracheostomies (< 7 days)? <mark>Select all that apply.</mark>',
    cues: 'Fresh Tracheostomy Safety | <mark>Keep Obturator + Duplicate Same-Size & 1-Size Smaller Trach At Bedside Always! NEVER Remove Tie Completely Without Second Helper Holding Flanges; Humidify O2 Continuously!</mark>',
    options: [
      { key: 'A', text: '<mark>Tape the sterile obturator and keep two spare sterile tracheostomy tubes (exact size + one size smaller) visibly at head of bed</mark>.' },
      { key: 'B', text: '<mark>Have a second person hold the trach faceplate gently whenever changing soiled neck ties—NEVER cut old tie off unattended before securing new tie!</mark>' },
      { key: 'C', text: '<mark>Keep humidified oxygen over tracheostomy collar continuously because bypassed nose/upper airway dries secretions into deadly mucus plugs</mark>.' },
      { key: 'D', text: '<mark>If fresh (< 7 days) trach accidentally pops completely out: cover stoma / ventilate via bag-mask mouth-and-nose with stoma occluded or call emergency airway STAT (do NOT blindly jam curved trach into false tissue track!)</mark>' },
      { key: 'E', text: 'Leave two fingers unable to fit under neck ties (pull ties completely strangulation-tight).' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Fresh tracheostomy stoma (< 7 days) hasn’t formed a firm healed tract yet—if pulled out, blind jamming pushes the tube into pre-tracheal soft tissue causing lethal asphyxiation! Keep <mark>obturator + 2 spare tubes (same + smaller size)</mark> at bedside, use <mark>1–2 finger snugness under ties</mark>, keep <mark>humidified air</mark>, and get 2nd pair of hands for tie swaps!',
    distractorAudit: {
      A: 'Standard Trach Safety: Obturator + same/smaller spare tubes always visible.',
      B: 'Critical Rule: Two-person tie swap prevents coughing ejection of tube.',
      C: 'Secretion Guard: Bypassed nasal mucosa needs constant humidification to prevent fatal mucus plugs.',
      D: 'Fresh Trach Decannulation Guard: Avoid blind false-passage force in fresh < 7d stomas—bag-mask & summon airway STAT (or carefully insert obturator-guided only if established mature stoma per trained team).',
      E: 'Tightness Error: One finger should slide smoothly beneath clean trach ties!'
    },
    masteryRule: 'Trach Bedside Kit = Obturator + Same-Size & 1-Size Smaller Trach + Suction + Humidified O2 + Two-Person Tie Changes (1 Finger Fit)!'
  },

  // ==================== DOMAIN 49: crit-endocrine (15 Single + 6 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'cc-en-01',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 24-year-old with Type 1 diabetes arrives in <mark>DIABETIC KETOACIDOSIS (DKA)</mark>: Kussmaul deep rapid breathing (RR 32), fruity acetone breath, <mark>blood glucose 612 mg/dL, arterial pH 7.14, HCO3- 10 mEq/L, positive ketones, and initial serum potassium 2.9 mEq/L</mark>. What exact <mark>treatment sequence MUST the nurse verify FIRST</mark>?',
    cues: 'DKA Exact Sequence & Potassium Trap | <mark>Step 1 = IV 0.9% NS Fluid Resuscitation FIRST! → Step 2 = CHECK K+! If K+ < 3.3 mEq/L, HOLD INSULIN & Replace IV Potassium FIRST (Or Insulin Drives Remaining K+ Intracellularly Causing Fatal Hypokalemic Cardiac Arrest!)</mark>',
    options: [
      { key: 'A', text: 'Push IV Regular Insulin 20 units bolus STAT BEFORE giving fluids or checking potassium 2.9.' },
      { key: 'B', text: '<mark>Infuse rapid 0.9% NS IV fluid resuscitation FIRST AND replace IV Potassium IMMEDIATELY (HOLD starting IV Regular Insulin drip until K+ climbs ≥ 3.3 mEq/L!)</mark>.' },
      { key: 'C', text: 'Give subcutaneous long-acting glargine insulin and push 2 ampules IV sodium bicarbonate.' },
      { key: 'D', text: 'Encourage oral orange juice and oral metformin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This DKA sequence is the single highest-tested endocrine safety law on nursing exams: (1) <mark>0.9% NS IVF FIRST</mark> (reverses osmotic shock and actually drops glucose mildly alone!); (2) <mark>CHECK SERUM K+ BEFORE STARTING INSULIN!</mark> (< 3.3 = <mark>HOLD INSULIN + GIVE K+</mark>; 3.3–5.2 = give insulin + add K+ to fluids once voiding; > 5.2 = give insulin, hold K+ initially!); (3) Only <mark>IV REGULAR INSULIN</mark> goes IV! (4) When glucose hits <mark>200–250 mg/dL</mark>, ADD <mark>D5 0.45% NS</mark> (keep insulin running until <mark>ANION GAP CLOSES & HCO3- ≥ 18 / pH > 7.30</mark>, NOT just normal sugar!!); (5) Give <mark>first SubQ basal/bolus insulin 1–2 hours BEFORE stopping IV insulin drip</mark>!',
    distractorAudit: {
      A: 'Fatal K+ Crash Trap: Pushing insulin at K+ 2.9 drives serum K+ below ~1.8 instantly causing fatal ventricular fibrillation!',
      B: 'Correct Life-Saving Sequence: 0.9% NS FIRST + hold insulin until K+ ≥ 3.3 via IV replacement!',
      C: 'Wrong Route & Buffer: Never give glargine IV or routine bicarb unless pH < 6.9!',
      D: 'Fatal Delay: Metformin/oral sugar have zero role in acute Type 1 DKA coma.'
    },
    masteryRule: 'DKA Exact Sequence: 1. 0.9% NS First → 2. Check K+ (HOLD Insulin If K+ < 3.3!) → 3. IV Regular Insulin Drip → 4. Add D5 at BG 200–250 (Keep Insulin Until Anion Gap Closes!)!'
  },
  {
    id: 'cc-en-02',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>DIABETIC KETOACIDOSIS (DKA)</mark> from <mark>HYPEROSMOLAR HYPERGLYCEMIC STATE (HHS)</mark> in an elderly Type 2 diabetic presenting with confusion, extreme dehydration, <mark>blood glucose 1,080 mg/dL, serum osmolality 365 mOsm/kg, pH 7.36, and negative serum/urine ketones</mark>:',
    cues: 'DKA vs HHS Comparison | <mark>HHS = Older Type 2 + BG Often > 600–1,000+ + Extreme Dehydration/Neuro Deficit + High Osmolality > 320 + ZERO Significant Ketones/Acidosis (Enough Basal Insulin Stops Lipolysis!) — Primary Emergency = MASSIVE IV FLUIDS!</mark>',
    options: [
      { key: 'A', text: '<mark>HYPEROSMOLAR HYPERGLYCEMIC STATE (HHS) — older Type 2 diabetes with small residual insulin preventing ketosis/Kussmaul acidosis, causing severe hyperosmolar (> 320) dehydration (needs even MORE aggressive 0.9% NS fluids than DKA + lower-rate IV regular insulin!)</mark>.' },
      { key: 'B', text: 'Classic Type 1 Diabetic Ketoacidosis requiring routine sodium bicarbonate.' },
      { key: 'C', text: 'Insulin-shock hypoglycemia.' },
      { key: 'D', text: 'Primary adrenal insufficiency.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know why HHS has ZERO acidosis/ketones: Type 2 pancreas still trickles <mark>just enough insulin to suppress fat lipolysis/ketogenesis</mark>, yet not enough to clear blood sugar—pushing glucose soaring to <mark>800–1,200+ mg/dL</mark> and stripping 8–12 L of body water (<mark>highest mortality rate via coma/seizures/thromboembolism</mark>)! Rehydrate aggressively with isotonic NS first!',
    distractorAudit: {
      A: 'Correct Comparison: Type 2 + BG 1,080 + Osmolality 365 + pH 7.36 + Neg ketones = HHS!',
      B: 'Wrong State: DKA features pH < 7.30, positive ketones, and Kussmaul rapid deep breathing.',
      C: 'Opposite Sugar: BG is 1,080, not < 70.',
      D: 'Opposite Sugar: Addisonian crisis drops glucose (hypoglycemia).'
    },
    masteryRule: 'DKA (Type 1) = Acidosis + Ketones + Kussmaul + BG 300–700 | HHS (Type 2) = BG 600–1,200+ + Severe Neuro Dehydration (Osm > 320) + NO Ketones/Acidosis!'
  },
  {
    id: 'cc-en-03',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Before discontinuing an IV <mark>Regular Insulin infusion in DKA</mark> after the anion gap closes (HCO3- 20, pH 7.36, BG 178), what critical timing step prevents immediate rebound ketoacidosis?',
    cues: 'DKA IV-to-SubQ Insulin Bridge | <mark>Administer First Subcutaneous Basal/Short-Acting Insulin Dose 1–2 HOURS BEFORE Stopping the IV Regular Insulin Drip (IV Insulin Half-Life Is Only 5–10 Minutes!)</mark>',
    options: [
      { key: 'A', text: 'Turn off the IV insulin pump completely 2 hours before giving any subcutaneous insulin.' },
      { key: 'B', text: '<mark>Administer the prescribed subcutaneous insulin dose 1–2 HOURS BEFORE discontinuing the IV Regular Insulin infusion so continuous basal insulin overlap prevents sudden DKA rebound</mark>.' },
      { key: 'C', text: 'Stop all insulin permanently once fingerstick hits 190 mg/dL.' },
      { key: 'D', text: 'Switch abruptly to oral glipizide without subcutaneous overlap.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'IV Regular Insulin clears the bloodstream in <mark>5 to 10 minutes</mark>, whereas subcutaneous insulin takes <mark>1–2 hours</mark> to absorb into peak action! Stopping the IV pump first leaves zero insulin inside a Type 1 body, shooting patients straight back into DKA within hours!',
    distractorAudit: {
      A: 'Rebound DKA Trap: 2-hour zero-insulin gap restarts fatal ketoacidosis!',
      B: 'Correct Bridge Protocol: Give SubQ dose 1–2 hours BEFORE shutting off IV regular drip!',
      C: 'Fatal Relapse: Type 1 diabetics require lifelong exogenous basal insulin.',
      D: 'Wrong Type: Oral sulfonylureas fail in insulin-absent Type 1 DM.'
    },
    masteryRule: 'DKA Transition Rule = Give First SubQ Insulin 1–2 HOURS BEFORE Turning Off IV Regular Insulin Drip!'
  },
  {
    id: 'cc-en-04',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with poorly controlled Graves disease develops sudden <mark>THYROID STORM (thyrotoxic crisis)</mark> 8 hours after emergency appendectomy: <mark>temperature 105.1°F (40.6°C), HR 168/min atrial fibrillation, BP 184/96, extreme delirium/agitation, and chest tightness</mark>. Which exact <mark>drug order & antipyretic warning</mark> protect this patient?',
    cues: 'Thyroid Storm Rescue & Traps | <mark>Propranolol (Blocks HR/Sympathetic) + PTU/Methimazole FIRST → Give Lugol/KI Iodine 1 Hour LATER! + Hydrocortisone + Cooling (Acetaminophen/Blanket — ABSOLUTELY NO ASPIRIN!)</mark>',
    options: [
      { key: 'A', text: 'Give high-dose ASPIRIN 975 mg to break fever 105.1°F and give iodine BEFORE antithyroid PTU.' },
      { key: 'B', text: '<mark>Administer Beta-Blocker (propranolol/esmolol) for severe tachycardia + Thionamide (PTU/methimazole) FIRST, follow ≥ 1 hour later with Potassium Iodide (Lugol’s) + Hydrocortisone, and cool with Acetaminophen/ice blanket (NEVER Aspirin!)</mark>.' },
      { key: 'C', text: 'Administer IV levothyroxine 200 mcg bolus immediately.' },
      { key: 'D', text: 'Warm with heated blankets to prevent shivering.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Two classic high-level exam traps in Thyroid Storm! (1) <mark>GIVE PTU/METHIMAZOLE BEFORE IODINE (wait ~1 hr!)</mark>—giving Lugol’s iodine first supplies raw iodine substrate to an unblocked thyroid gland to build EVEN MORE hormone! (PTU also uniquely blocks peripheral T4→T3 conversion!). (2) <mark>NEVER GIVE ASPIRIN (salicylates)</mark> for fever—aspirin <mark>displaces thyroxine off thyroid-binding globulin</mark>, surging FREE active thyroid hormone into lethal cardiac collapse!',
    distractorAudit: {
      A: 'Double Lethal Trap: Aspirin frees bound thyroid hormone worsening storm; iodine before PTU fuels new T3/T4 synthesis!',
      B: 'Correct Rescue Order: Propranolol + PTU FIRST → Iodine 1 hr later + Hydrocortisone + Acetaminophen/cooling!',
      C: 'Fatal Poisoning: Levothyroxine treats hypothyroidism (Myxedema Coma), NOT hyperthyroid storm!',
      D: 'Fatal Hyperthermia: External heat worsens 105°F metabolic fever.'
    },
    masteryRule: 'Thyroid Storm = 1. Propranolol + PTU FIRST → 2. Iodine (Lugol/SSKI) 1 Hr Later → 3. Hydrocortisone + Acetaminophen/Cool! ZERO ASPIRIN!'
  },
  {
    id: 'cc-en-05',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An elderly woman with neglected hypothyroidism stops taking levothyroxine for 4 months during winter and arrives in <mark>MYXEDEMA COMA</mark>: <mark>unresponsive stupor, rectal temperature 33.8°C (92.8°F), HR 40/min, BP 78/46, hypoventilation (PaCO2 64 mmHg, hyponatremia Na+ 121), and facial non-pitting edema</mark>. What two critical steps accompany <mark>IV Levothyroxine</mark>?',
    cues: 'Myxedema Coma Rescue | <mark>Airway/Mechanical Ventilation FIRST + IV LEVOTHYROXINE + IV HYDROCORTISONE (Rule Out Adrenal Failure!) + GRADUAL Passive Warming (Blankets — Never Rapid Hot Blankets Which Cause Shock!)</mark>',
    options: [
      { key: 'A', text: 'Give rapid hot-water heating blankets immediately without airway monitoring and push IV sedatives.' },
      { key: 'B', text: '<mark>Secure airway / prepare mechanical ventilation FIRST, infuse IV LEVOTHYROXINE + IV HYDROCORTISONE (covers concurrent adrenal crisis!), and apply GRADUAL passive warm blankets (never rapid active heat that vasodilates into shock!)</mark>.' },
      { key: 'C', text: 'Administer IV propylthiouracil (PTU) and beta-blocker propranolol STAT.' },
      { key: 'D', text: 'Push 2 L cold 0.9% NS and oral potassium supplements.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Myxedema Coma traps: (1) <mark>Hypoventilation/CO2 narcosis + airway swelling kills fastest → Intubate/Support Airway FIRST</mark>! (2) Always pair <mark>IV Hydrocortisone</mark> alongside IV Levothyroxine because autoimmune thyroid failure often coexists with adrenal insufficiency—fixing thyroid rate without cortisol triggers <mark>fatal Addisonian adrenal shock</mark>! (3) <mark>Warm GRADUALLY passively</mark>—aggressive heat blankets vasodilate cold stiff vessels causing cardiovascular collapse! And <mark>avoid narcotics/benzos</mark> (hypometabolism turns tiny doses lethal!).',
    distractorAudit: {
      A: 'Vascular Collapse + Apnea: Rapid vasodilation crashes BP 78/46; sedatives stop breathing completely!',
      B: 'Correct Rescue Bundle: Airway/vent + IV Levothyroxine + IV Hydrocortisone + passive slow rewarming.',
      C: 'Fatal Opposite Meds: PTU/propranolol treat Thyroid Storm, killing bradycardic myxedema coma instantly.',
      D: 'Hypothermia/Na+ Error: Cold fluids worsen 92.8°F hypothermia.'
    },
    masteryRule: 'Myxedema Coma = Intubate/Airway + IV Levothyroxine + IV Hydrocortisone + Slow PASSIVE Warming + ZERO Sedatives/Opioids!'
  },
  {
    id: 'cc-en-06',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with chronic <mark>Addison disease (primary adrenal insufficiency)</mark> runs out of oral hydrocortisone during severe viral gastroenteritis and collapses into <mark>ADDISONIAN CRISIS</mark>: <mark>BP 66/38 mmHg, nausea/vomiting, bronze hyperpigmentation, glucose 46 mg/dL, Na+ 124 mEq/L, and K+ 6.4 mEq/L</mark>. Identify the exact life-saving triad:',
    cues: 'Addisonian Crisis Emergency | <mark>Low BP + Low Glucose + Low Na+ + HIGH K+ ("Low Cortisol & Aldosterone Drops Everything Except K+!") → STAT IV HYDROCORTISONE + IV D5 0.9% NS Bolus (Monitor Hyperkalemia!)</mark>',
    options: [
      { key: 'A', text: 'IV furosemide, oral spironolactone, and fluid restriction.' },
      { key: 'B', text: '<mark>STAT IV HYDROCORTISONE (Solu-Cortef 100 mg bolus + infusion), rapid IV D5 0.9% Normal Saline (fixes hypotension, hypoglycemia & hyponatremia simultaneously!), and cardiac/K+ 6.4 monitoring</mark>.' },
      { key: 'C', text: 'IV potassium chloride 40 mEq push.' },
      { key: 'D', text: 'Strict low-sodium diet and high-dose oral potassium.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember Addison vs Cushing: <mark>ADDISON = Everything LOW except K+ & Calcium! (Low cortisol → Hypotension + HYPOglycemia; Low aldosterone → Low Na+ + HIGH K+ 6.4!)</mark>. Give <mark>IV Hydrocortisone STAT + IV D5 0.9% NS</mark> (fixes BP, sugar, Na+, AND shifts K+ down!). Never give K+-sparing spironolactone or IV K+! Teach lifelong rule: <mark>"NEVER stop steroids abruptly + DOUBLE/TRIPLE steroid stress dose during illness/surgery/fever + carry IM Solu-Cortef emergency kit!"</mark>',
    distractorAudit: {
      A: 'Fatal Electrolyte Crash: Spironolactone spikes K+ 6.4 fatally; furosemide worsens BP 66/38 shock.',
      B: 'Correct Rescue Triad: IV Hydrocortisone + IV D5 0.9% NS + hyperkalemia cardiac guard!',
      C: 'Cardiac Arrest Error: Never give K+ to K+ 6.4!',
      D: 'Opposite Diet: Addison needs generous salt/hydration, NOT salt restriction or high K+!'
    },
    masteryRule: 'Addisonian Crisis (Low BP, Low BG, Low Na+, HIGH K+) = IV HYDROCORTISONE + IV D5 0.9% NS STAT! Never Stop Steroids Abruptly (Stress-Dose During Illness)!'
  },
  {
    id: 'cc-en-07',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>SIADH (Syndrome of Inappropriate Antidiuretic Hormone)</mark> from <mark>DIABETES INSIPIDUS (DI)</mark> in a patient recovering 48 hours after traumatic brain injury / transsphenoidal pituitary surgery:',
    cues: 'SIADH vs DI Polar Opposites | <mark>SIADH = SOAKED INSIDE! (Low UOP Concentrated Dark Urine + High Urine Osmolality + Low Serum Na+ < 120 Seizure Risk → FLUID RESTRICTION + 3% NS + Loop/Tolvaptan); DI = DRY INSIDE! (Massive 4–10 L Pale Dilute Urine + High Serum Na+ > 150 → IV Fluids + DESMOPRESSIN/DDAVP!)</mark>',
    options: [
      { key: 'A', text: '<mark>SIADH retains excessive free water (concentrated scant urine, serum Na+ drops dangerously < 125 → FLUID RESTRICTION & seizure precautions / 3% NS if seizing); Diabetes Insipidus dumps massive dilute pale urine (4–12 L/day, specific gravity < 1.005, serum Na+ spikes > 150 → IV fluids + DESMOPRESSIN/VASOPRESSIN!)</mark>.' },
      { key: 'B', text: 'Diabetes Insipidus causes massive glycosuria and serum Na+ 118 mEq/L.' },
      { key: 'C', text: 'SIADH causes 8 liters/day of clear watery urine cured by extra oral free water.' },
      { key: 'D', text: 'Both conditions require desmopressin (DDAVP) nasal spray.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Word hook wins every time: <mark>SIADH = "Soaked Inside" (Too much ADH keeps water inside → dilutes serum Na+ → brain swelling seizures!)</mark> → <mark>RESTRICT FLUIDS (800–1,000 mL/day), Seizure Safety, 3% Hypertonic NaCl SLOWLY if symptomatic/seizing (never raise Na+ > 8–10 mEq/24 hr = osmotic demyelination!)</mark>. <mark>DI = "Dry Inside" (Zero ADH → massive water leak → hypernatremia > 150 + hypovolemia!)</mark> → <mark>Replace IV/PO water + DESMOPRESSIN (DDAVP)!</mark>',
    distractorAudit: {
      A: 'Correct Opposites: SIADH (concentrated low UOP, low Na+ → Restrict Fluids) vs DI (huge dilute urine, high Na+ → Fluids + DDAVP).',
      B: 'Name Confusion Trap: "Insipidus" = tasteless dilute water urine (NO sugar—unlike Diabetes Mellitus!); serum Na+ runs HIGH (> 145–160), not 118!',
      C: 'Swapped Conditions: Pushing free water into SIADH triggers fatal hyponatremic cerebral herniation!',
      D: 'Fatal Mix-Up: Giving DDAVP to SIADH locks in even more toxic free water!'
    },
    masteryRule: 'SIADH = "Soaked Inside" (Scant Dark Urine + Low Na+ → Fluid Restrict + 3% NS If Seizing) | DI = "Dry Inside" (Massive Pale Urine < 1.005 SG + High Na+ → Water + DDAVP)!'
  },
  {
    id: 'cc-en-08',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An ICU patient with <mark>severe SIADH hyponatremia (Na+ 114 mEq/L)</mark> and generalized seizures starts receiving <mark>3% HYPERTONIC SALINE IV</mark>. Why MUST the nurse track serum sodium every 2–4 hours and limit correction speed to <mark>≤ 8–10 mEq/L over 24 hours</mark>?',
    cues: 'Hypertonic 3% NaCl Cerebral Protection | <mark>Overly Rapid Na+ Correction (> 10–12 mEq/24 Hr) Causes Irreversible OSMOTIC DEMYELINATION SYNDROME (ODS / Central Pontine Myelinolysis — Locked-In Paralysis/Coma) + Monitor Lung Crackles!</mark>',
    options: [
      { key: 'A', text: 'So blood sugar drops below 70 mg/dL quickly.' },
      { key: 'B', text: '<mark>Because raising serum Na+ too rapidly shrinks swollen brain neurons violently causing irreversible OSMOTIC DEMYELINATION SYNDROME (ODS — locked-in quadriplegia/dysarthria/coma) — plus infuse via ICU pump watching pulmonary fluid overload</mark>.' },
      { key: 'C', text: 'Because 3% NaCl stops urine output permanently.' },
      { key: 'D', text: 'Because Na+ above 125 causes acute hypokalemic cardiac arrest.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the golden sodium mantra: <mark>"From low to high, your pons will die!"</mark> Correct acute symptomatic seizures gently by ~4–6 mEq/L early, NEVER exceeding <mark>8–10 mEq/L total rise in 24 hours</mark>, to prevent permanent brainstem <mark>Osmotic Demyelination Syndrome (ODS)</mark>!',
    distractorAudit: {
      A: 'Wrong Molecule: Hypertonic saline shifts water/Na+, not glucose.',
      B: 'Correct Physiology: Prevents irreversible Osmotic Demyelination Syndrome & fluid overload.',
      C: 'Wrong Mechanism: Na+ correction doesn’t shut kidneys down.',
      D: 'Wrong Electrolyte: ODS brainstem demyelination is the classic rapid Na+ correction hazard.'
    },
    masteryRule: 'SIADH 3% Hypertonic NaCl = Raise Na+ SLOWLY (≤ 8–10 mEq/24 Hr) to Prevent Irreversible Osmotic Demyelination Syndrome ("Low to High, Pons Will Die")!'
  },
  {
    id: 'cc-en-09',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 38-year-old woman presents with episodic paroxysmal spells of <mark>pounding headache, profuse sweating, palpitations HR 142/min, and sudden BP 236/128 mmHg</mark> caused by a catecholamine-secreting adrenal tumor (<mark>PHEOCHROMOCYTOMA</mark>). Which physical nursing exam & pre-op sequence MUST be strictly enforced?',
    cues: 'Pheochromocytoma Rules | <mark>DO NOT PALPATE ABDOMEN (Triggers Lethal Catecholamine Hypertensive Stroke!) + Pre-Op ALPHA-BLOCKER FIRST (Phenoxybenzamine) BEFORE Beta-Blocker!</mark>',
    options: [
      { key: 'A', text: 'Deeply palpate the flank mass hourly and start propranolol alone before alpha blockade.' },
      { key: 'B', text: '<mark>Strictly AVOID abdominal palpation (may squeeze tumor into fatal hypertensive crisis!), avoid caffeine/smoking, and give ALPHA-BLOCKER FIRST (phenoxybenzamine) days before adding any beta-blocker prior to adrenalectomy</mark>.' },
      { key: 'C', text: 'Collect a spot random glucose only and skip 24-hour urine metanephrines.' },
      { key: 'D', text: 'Place patient flat supine when BP reaches 236/128.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know TWO classic Pheochromocytoma "NEVERs": (1) <mark>NEVER palpate the abdomen</mark> (just like pediatric Wilms tumor—squeezing releases lethal epinephrine/norepinephrine blast!); (2) <mark>ALWAYS give ALPHA-BLOCKER (phenoxybenzamine) FIRST BEFORE adding a beta-blocker</mark> (giving beta-blocker alone causes unopposed alpha-1 vasoconstriction → fatal stroke!). Diagnose with <mark>plasma free metanephrines / 24-hr urine VMA & catecholamines</mark> (avoid vanilla/coffee/bananas/chocolate if testing VMA!).',
    distractorAudit: {
      A: 'Double Lethal Trap: Palpating squeezes catecholamine blast; solo beta-blockade triggers unopposed alpha-1 crisis!',
      B: 'Correct Safety Bundle: ZERO palpation + Alpha-blocker FIRST → then Beta-blocker + HOB Up.',
      C: 'Wrong Diagnostic Test: Diagnosis requires plasma/24-hr urine metanephrines & catecholamines.',
      D: 'Unsafe Position: Elevate HOB ~45° during severe hypertensive surges.'
    },
    masteryRule: 'Pheochromocytoma = Headache + Sweat + Tachycardia + Extreme BP → ZERO Abdominal Palpation! Pre-Op = ALPHA-Blocker FIRST, Beta-Blocker SECOND!'
  },
  {
    id: 'cc-en-10',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Twelve hours after a <mark>total thyroidectomy</mark>, a post-op patient reports <mark>tingling around the lips and fingertips</mark>, shows inward wrist flexion when a BP cuff inflates (<mark>Trousseau sign</mark>), and develops <mark>laryngeal inspiratory stridor</mark>. Which two emergency trays belong at bedside immediately?',
    cues: 'Post-Thyroidectomy Emergencies | <mark>Hypocalcemia From Parathyroid Stunning/Removal (Chvostek/Trousseau → IV CALCIUM GLUCONATE!) + Hematoma Tracheal Compression/Airway Collapse (Tracheostomy Kit + Suction!)</mark>',
    options: [
      { key: 'A', text: 'Potassium chloride 40 mEq IV push and oral calcium carbonate only tomorrow.' },
      { key: 'B', text: '<mark>IV CALCIUM GLUCONATE STAT (treats acute hypocalcemic tetany/laryngospasm!) PLUS bedside emergency TRACHEOSTOMY / airway intubation kit & suction (protecting airway compression/hematoma)</mark>.' },
      { key: 'C', text: 'IV magnesium sulfate bolus and flat supine positioning.' },
      { key: 'D', text: 'Oral levothyroxine tablet crushed into cold water immediately.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Two deadly complications share the first 24–48 hr post-thyroidectomy: (1) Accidental removal/ischemia of <mark>parathyroid glands</mark> plunges serum calcium → <mark>lip/finger tingling → positive Chvostek/Trousseau → LARYNGOSPASM stridor/seizures</mark> → <mark>IV CALCIUM GLUCONATE at bedside STAT</mark>! (2) Arterial neck bleed hematoma behind dressings compresses the trachea → keep <mark>tracheostomy kit, suture/clip cutter, & suction at bedside</mark>, check <mark>BEHIND the neck/nape</mark> for pooled blood, and avoid flexing neck!',
    distractorAudit: {
      A: 'Fatal Airway/Speed Error: Oral tablets won’t abort active laryngeal hypocalcemic stridor in seconds!',
      B: 'Correct Bedside Essentials: IV Calcium Gluconate STAT + emergency airway/trach tray!',
      C: 'Wrong Ion: Magnesium worsens hypocalcemic neuromuscular blockade.',
      D: 'Aspiration & Wrong Hormone: Thyroid hormone won’t replace parathyroid calcium in 60 seconds!'
    },
    masteryRule: 'Post-Thyroidectomy Bedside = IV CALCIUM GLUCONATE (Lip Tingling / Trousseau / Stridor!) + Trach Kit + Check Back of Neck For Pooled Bleed!'
  },
  {
    id: 'cc-en-11',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Forty-eight hours after <mark>transsphenoidal hypophysectomy</mark> (pituitary tumor resection via nasal passage), the patient reports <mark>constant clear watery fluid dripping down the back of his throat</mark> and dripping from one nostril when leaning forward. How does the nurse test and manage this complication?',
    cues: 'Transsphenoidal Post-Op CSF Leak Alert | <mark>Clear Nasal Drip Testing POSITIVE FOR GLUCOSE or "HALO/TARGET RING" on Gauze = CSF LEAK (Meningitis Risk!) → HOB Up, Do NOT Blow Nose/Cough/Sneeze/Pack Nose, Call Neurosurgeon STAT!</mark>',
    options: [
      { key: 'A', text: 'Have the patient blow his nose forcefully into tissues and insert nasal suction.' },
      { key: 'B', text: '<mark>Check drip on gauze for yellow "HALO" ring & test for GLUCOSE (CSF contains glucose unlike normal nasal mucus!) — keep HOB elevated 30°, forbid nose blowing/coughing/straining/toothbrushing, and call neurosurgeon STAT</mark>.' },
      { key: 'C', text: 'Tell the patient clear fluid post-nasal surgery is completely normal sinus mucus.' },
      { key: 'D', text: 'Lay the patient completely flat at 0° to slow nasal dripping.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal sinus mucus lacks glucose and makes a uniform spot; <mark>cerebrospinal fluid (CSF)</mark> tests positive on urine glucose dipstick and dries into a clear outer ring around blood (<mark>"Halo sign"</mark>)! An open dural CSF fistula risks fatal bacterial <mark>meningitis</mark>: forbid <mark>nose-blowing, sneezing, coughing, straws, toothbrushing (soft mouth swabs only for 2 weeks!)</mark>, keep HOB 30°, give stool softeners!',
    distractorAudit: {
      A: 'Brain Pressure/Infection Hazard: Blowing/nasal suction pulls bacteria straight into cranial CSF!',
      B: 'Correct Protocol: Halo/glucose CSF test + HOB 30° + zero nose blowing/straining + STAT neurosurgeon!',
      C: 'Fatal Meningitis Miss: Constant post-nasal swallow/clear drip after pituitary surgery = CSF leak until proven otherwise!',
      D: 'ICP/Leak Worsening: Flat position raises cranial CSF pressure across the leak!'
    },
    masteryRule: 'Post-Transsphenoidal Clear Drip = Check Halo Sign & Glucose (CSF Leak!) → HOB 30°, NO Nose-Blowing/Straws/Toothbrush/Straining, Call Surgeon!'
  },
  {
    id: 'cc-en-12',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre-discharge teaching for chronic HYDROCORTISONE / FLUDROCORTISONE replacement</mark> in Addison disease prevents life-threatening crisis?',
    cues: 'Chronic Adrenal Replacement Teaching | <mark>Take Cortisol Morning/Early Afternoon Mimicking Circadian Rhythm With Food, NEVER Stop Abruptly, Double-Triple Dose During Acute Fever/Illness/Trauma ("Sick Day Rule"), Wear MedicAlert + IM Emergency Kit</mark>',
    options: [
      { key: 'A', text: 'Take the largest cortisol dose right at midnight and skip doses completely when sick with vomiting flu.' },
      { key: 'B', text: '<mark>Take full morning/split early doses with food, NEVER stop abruptly, INCREASE ("stress-dose") steroids during illness/fever/surgery (or give emergency IM Solu-Cortef if vomiting prevents keeping pills down!), and wear MedicAlert ID</mark>.' },
      { key: 'C', text: 'Limit dietary salt permanently to < 500 mg/day.' },
      { key: 'D', text: 'Substitute over-the-counter ibuprofen whenever fatigue occurs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal adrenal cortisol peaks at ~0800 AM—mirroring it cuts insomnia/ulcers! During stress (<mark>fever, dental extraction, trauma, severe flu vomiting</mark>), normal adrenals surge cortisol 3–10×; Addison patients CANNOT, so vomiting/skipping even 24 hr drops them into shock unless they <mark>stress-dose or inject IM emergency hydrocortisone & go to ED</mark>!',
    distractorAudit: {
      A: 'Fatal Crisis Trap: Skipping doses during GI flu vomiting triggers instantaneous lethal Addisonian shock!',
      B: 'Correct Survival Education: Circadian morning timing + zero abrupt stop + stress-dose/IM kit + MedicAlert ID.',
      C: 'Salt-Wasting Error: Hypoaldosteronism wastes sodium—Addison patients need adequate salt/hydration.',
      D: 'GI Bleed & Ineffective Error: NSAIDs worsen steroid gastric irritation and replace zero cortisol.'
    },
    masteryRule: 'Addison Lifelong Law = Morning/Early Doses + NEVER Stop Abruptly + Increase Dose During Illness/Surgery + Emergency IM Solu-Cortef If Vomiting!'
  },
  {
    id: 'cc-en-13',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Inspecting morning labs of a client hospitalized 2 days for <mark>severe Diabetes Insipidus</mark> treated with <mark>DESMOPRESSIN (DDAVP)</mark>, which outcome shows the dose is currently <mark>TOO HIGH (water intoxication hazard)</mark>?',
    cues: 'Desmopressin Over-Correction Watch | <mark>Excess DDAVP Flips DI Into IATROGENIC SIADH (Daily Weight Gain + Concentrated Low Output + Serum Na+ Dropping Toward < 130 mEq/L + Headache/Confusion!)</mark>',
    options: [
      { key: 'A', text: 'Urine output normalizing from 8 L/day down to 1.8 L/day with serum Na+ 140 mEq/L and urine SG 1.015.' },
      { key: 'B', text: '<mark>Rapid 2.5 kg overnight weight gain, urine output falling < 20 mL/hr, urine specific gravity 1.032, and serum sodium dropping to 124 mEq/L with new headache</mark>.' },
      { key: 'C', text: 'Balanced intake matching urine output with soft normal skin turgor.' },
      { key: 'D', text: 'Serum osmolality stabilizing cleanly at 286 mOsm/kg.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Too much Desmopressin (synthetic ADH) produces the exact <mark>mirror complication: iatrogenic SIADH / Water Intoxication</mark>! Watch <mark>daily weights, hourly I&O, urine specific gravity, and serum Na+</mark> closely so you hold DDAVP immediately if <mark>Na+ drops < 135 or weight spikes sharply</mark>!',
    distractorAudit: {
      A: 'Ideal Success: Normal UOP, Na+ 140, and SG 1.015.',
      B: 'Correct Toxicity Alert: Water overload weight gain + low UOP + Na+ 124 + headache = DDAVP Water Intoxication!',
      C: 'Balanced Recovery: Isovolemic homeostasis.',
      D: 'Target Osmolality: Normal serum osmolality 275–295 mOsm/kg.'
    },
    masteryRule: 'Desmopressin Monitoring = Watch Daily Weight + I&O + Serum Na+! Weight Spike + Na+ Drop (< 130) = Excess DDAVP Water Intoxication (Hold & Restrict Water)!'
  },
  {
    id: 'cc-en-14',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical triad distinguishes CUSHING SYNDROME (excess cortisol)</mark> from Addison disease during an inpatient endocrine evaluation?',
    cues: 'Cushing Excess Profile | <mark>HIGH Glucose (Steroid Diabetes), HIGH BP, HIGH Na+ Retention/LOW K+, Central Truncal Obesity + Buffalo Hump + Moon Face + Purple Abdominal Striae + Fragile Bruising/Osteoporosis/Infection Risk</mark>',
    options: [
      { key: 'A', text: '<mark>Moon face, truncal obesity with thin arms/legs, supraclavicular buffalo hump, purple abdominal striae, hypertension, hyperglycemia, hypokalemia, and paper-thin easy bruising</mark>.' },
      { key: 'B', text: 'Diffuse bronze hyperpigmentation, weight loss, severe hypoglycemia, and hyperkalemia.' },
      { key: 'C', text: 'Exophthalmos, resting tremor, and heat intolerance with weight plunge.' },
      { key: 'D', text: 'Cold dry skin, slow speech, bradycardia, and non-pitting facial swelling.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the endocrine opposites cleanly: <mark>CUSHING = Too Much Cortisol (Everything UP: High BP, High Glucose, High Na+/Fluid, Weight/Fat Center + Thin Muscle Arms, Purple Striae, Low K+, Infection/Ulcer/Fracture Risk!)</mark>. Option B = <mark>Addison</mark>; C = <mark>Graves Hyperthyroid</mark>; D = <mark>Myxedema Hypothyroid</mark>!',
    distractorAudit: {
      A: 'Exact Cushing Triad: Moon face + buffalo hump + purple striae + HTN + hyperglycemia + hypokalemia!',
      B: 'Addison Trap: Bronze skin + low BP + low glucose + high K+.',
      C: 'Graves Trap: Exophthalmos + heat intolerance + weight loss.',
      D: 'Hypothyroid Trap: Cold, bradycardia, myxedema.'
    },
    masteryRule: 'Cushing = High BP + High Glucose + High Na+ / Low K+ + Moon Face/Buffalo Hump/Purple Striae! Never Stop Chronic Exogenous Prednisone Abruptly!'
  },
  {
    id: 'cc-en-15',
    domains: ['crit-endocrine'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which <mark>critical-care endocrine patient requires IMMEDIATE #1 intervention</mark> on morning rounds?',
    cues: 'Endocrine Emergency Triage | <mark>Post-Thyroidectomy Tingling Lips + Inspiratory Stridor (Airway Laryngospasm!) vs Stable DKA Anion Gap Closing Smoothly</mark>',
    options: [
      { key: 'A', text: 'A DKA patient whose anion gap closed, pH 7.36, BG 176, awaiting subQ insulin transition bridge.' },
      { key: 'B', text: '<mark>A 14-hour post-thyroidectomy patient gripping the neck with inspiratory stridor, positive Chvostek twitching, and severe carpopedal wrist spasm</mark>.' },
      { key: 'C', text: 'A Cushing patient with morning blood glucose 168 mg/dL receiving sliding-scale coverage.' },
      { key: 'D', text: 'A Diabetes Insipidus patient with urine output 85 mL/hr and normal Na+ 141 post-DDAVP.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acute <mark>hypocalcemic tetany progressing into inspiratory laryngeal stridor</mark> post-thyroidectomy seals the glottis within minutes unless <mark>IV Calcium Gluconate STAT + emergency airway control</mark> occur immediately!',
    distractorAudit: {
      A: 'Resolving Smoothly: Planned transition step.',
      B: 'Correct #1 Airway Emergency: Hypocalcemic laryngospasm/stridor threatens imminent asphyxiation!',
      C: 'Non-Emergent Hyperglycemia: Routine insulin adjustment.',
      D: 'Controlled Response: Balanced UOP & normal Na+.'
    },
    masteryRule: 'Post-Thyroidectomy Stridor + Tingling/Tetany = #1 Airway Emergency → IV Calcium Gluconate STAT + Emergency Trach/Intubation Standby!'
  },
  {
    id: 'cc-en-16',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>rules govern POTASSIUM management during active IV insulin treatment for DKA</mark>? <mark>Select all that apply.</mark>',
    cues: 'DKA Potassium Protocol | <mark>Confirm Adequate Urine Output First, HOLD Insulin If Initial K+ < 3.3 Until Repleted, Add IV KCl If K+ 3.3–5.2 Once Voiding (Even When K+ Looks "Normal" 4.2 Because Total Body K+ Is Severely Depleted!)</mark>',
    options: [
      { key: 'A', text: '<mark>If initial serum K+ is < 3.3 mEq/L, HOLD insulin infusion and replace IV potassium FIRST until K+ ≥ 3.3</mark>.' },
      { key: 'B', text: '<mark>Once urine output is confirmed and K+ sits 3.3–5.2 mEq/L, add IV KCl into maintenance bags alongside insulin because insulin pushes K+ intracellularly</mark>.' },
      { key: 'C', text: '<mark>If initial K+ is > 5.2 mEq/L, start insulin/fluids without adding K+ initially and recheck BMP Q2H</mark>.' },
      { key: 'D', text: '<mark>Recognize initial "normal" or high K+ in acidotic DKA hides massive TOTAL-BODY K+ urinary wasting</mark>.' },
      { key: 'E', text: 'Push 40 mEq potassium chloride IV push over 1 minute via syringe whenever K+ drops.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember WHY initial DKA potassium often looks 4.5–5.5 despite huge total body loss: <mark>H+ acidosis shifts K+ OUT of cells into serum while osmotic diuresis flushes K+ into urine</mark>! The moment IV insulin + NS fix acidosis, K+ plunges violently into cells → fatal arrhythmias unless replaced safely (<mark>ALWAYS diluted infusion pump ≤ 10–20 mEq/hr, NEVER IV push!</mark>)!',
    distractorAudit: {
      A: 'Exact Protocol: Hold insulin < 3.3 K+.',
      B: 'Exact Protocol: Infuse KCl between 3.3–5.2 once voiding.',
      C: 'Exact Protocol: Hold KCl > 5.2 and recheck Q2H.',
      D: 'Core Concept: Total body K+ depletion despite initial normal/high reading.',
      E: 'FATAL MEDICATION ERROR: NEVER IV PUSH Potassium Chloride!'
    },
    masteryRule: 'DKA Potassium Golden Rules: Check Void + Hold Insulin < 3.3 + Add Pump-Diluted KCl 3.3–5.2 + NEVER IV Push K+!'
  },
  {
    id: 'cc-en-17',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical differences cleanly separate DKA from HHS</mark>? <mark>Select all that apply.</mark>',
    cues: 'DKA vs HHS Comparison Checklist | <mark>DKA = Type 1 Mostly, Rapid < 24 Hr, pH < 7.30, Ketones+, Kussmaul/Fruity Breath | HHS = Elderly Type 2, Gradual Days, BG > 600–1,000, Osm > 320, NO Acidosis/Ketones</mark>',
    options: [
      { key: 'A', text: '<mark>DKA presents typically in Type 1 DM with rapid (< 24 hr) onset, metabolic acidosis (pH < 7.30, HCO3- < 15–18), positive ketones, and Kussmaul breathing</mark>.' },
      { key: 'B', text: '<mark>HHS presents typically in older Type 2 DM over days–weeks with extreme hyperglycemia (> 600–1,000+ mg/dL) and serum osmolality > 320 mOsm/kg</mark>.' },
      { key: 'C', text: '<mark>HHS lacks significant ketonuria/ketoacidosis and lacks fruity acetone breath or Kussmaul respirations</mark>.' },
      { key: 'D', text: '<mark>Both DKA and HHS require immediate isotonic 0.9% NS volume resuscitation FIRST before insulin</mark>.' },
      { key: 'E', text: 'HHS has severe ketoacidosis pH 6.9 with negative blood glucose elevation (< 150 mg/dL).' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 traits (A–D) define DKA vs HHS cleanly! Euglycemic DKA exists rarely on SGLT2 inhibitors, NOT HHS < 150 mg/dL with pH 6.9!',
    distractorAudit: {
      A: 'DKA Match: Rapid, acidotic, ketotic, Kussmaul.',
      B: 'HHS Match: Elderly Type 2, massive sugar & osmolality > 320.',
      C: 'HHS Match: Residual insulin blocks ketogenesis.',
      D: 'Shared Rescue: Isotonic 0.9% NS FIRST in both!',
      E: 'Contradiction: HHS has sky-high sugar > 600 and minimal/no acidosis.'
    },
    masteryRule: 'DKA = Fast + Acid + Ketones + Kussmaul | HHS = Slow + Elderly Type 2 + Sugar 600–1,200 + Osm > 320 + NO Acid/Ketones!'
  },
  {
    id: 'cc-en-18',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>medications and cooling interventions belong in the emergency management of THYROID STORM</mark>? <mark>Select all that apply.</mark>',
    cues: 'Thyroid Storm 5-Part Protocol | <mark>Beta-Blocker (Propranolol/Esmolol), PTU/Methimazole FIRST, Lugol/KI Iodine 1 Hr LATER, Hydrocortisone/Dexamethasone, Acetaminophen + Cooling Blanket (ZERO Aspirin!)</mark>',
    options: [
      { key: 'A', text: '<mark>Beta-blocker (propranolol or esmolol) to rapidly blunt severe tachycardia, tremors, and hyperadrenergic storm</mark>.' },
      { key: 'B', text: '<mark>Propylthiouracil (PTU) or methimazole administered FIRST to halt new thyroid hormone synthesis (PTU also blocks T4 → T3 conversion)</mark>.' },
      { key: 'C', text: '<mark>Potassium iodide (Lugol’s/SSKI) given ≥ 1 hour AFTER thionamide to block hormone release</mark>.' },
      { key: 'D', text: '<mark>IV hydrocortisone plus acetaminophen and external cooling blankets</mark>.' },
      { key: 'E', text: 'Oral aspirin 1,000 mg Q4H to rapidly bring fever down.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>5 steps of Thyroid Storm</mark>: Propranolol + PTU FIRST → Iodine 1 hr later → Hydrocortisone → Acetaminophen + Ice Blanket. Aspirin (E) kicks free T4 off carrier proteins fatally!',
    distractorAudit: {
      A: 'Correct: Beta-blocker tames 160+ HR & storm.',
      B: 'Correct: PTU/methimazole blocks synthesis FIRST.',
      C: 'Correct: Iodine blocks hormone release AFTER PTU.',
      D: 'Correct: Steroids block T4→T3 + stress; acetaminophen cools.',
      E: 'FATAL TRAP: Aspirin worsens thyroid storm by freeing protein-bound T4!'
    },
    masteryRule: 'Thyroid Storm Checklist = Beta-Blocker + PTU First → Iodine 1 Hr Later → Hydrocortisone + Acetaminophen/Cool (NEVER Aspirin)!'
  },
  {
    id: 'cc-en-19',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>clinical findings differentiate SIADH from DIABETES INSIPIDUS</mark> when reviewing daily lab/intake-output sheets? <mark>Select all that apply.</mark>',
    cues: 'SIADH vs DI Lab Table | <mark>SIADH: Low UOP, High Urine SG (> 1.030), Low Serum Na+ (< 130), Low Serum Osm (< 275) | DI: High UOP (> 4 L/d), Low Urine SG (< 1.005), High Serum Na+ (> 145), High Serum Osm (> 295)</mark>',
    options: [
      { key: 'A', text: '<mark>SIADH: Low urine output, dark concentrated urine with high specific gravity (> 1.025–1.030), and low serum Na+ (< 135)</mark>.' },
      { key: 'B', text: '<mark>DI: Massive pale polyuria (4–12 L/day), watery urine specific gravity < 1.005, intense thirst, and rising serum Na+ (> 145–160)</mark>.' },
      { key: 'C', text: '<mark>SIADH priority interventions: Fluid restriction (~800–1,000 mL/day), seizure precautions, daily weights, and slow 3% NaCl only if severe neuro crisis</mark>.' },
      { key: 'D', text: '<mark>DI priority interventions: Aggressive hypotonic/free-water fluid replacement + Desmopressin (DDAVP) + strict hourly I&O</mark>.' },
      { key: 'E', text: 'DI presents with concentrated dark urine 200 mL/24 hr and serum Na+ 118 mEq/L.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know every lab direction cleanly: Urine Specific Gravity (<mark>1.005 = Dilute DI</mark> vs <mark>> 1.030 = Concentrated SIADH</mark>) moves opposite to Serum Sodium! Option E swaps the two conditions.',
    distractorAudit: {
      A: 'Exact SIADH Match: Low UOP + High SG + Low Serum Na+.',
      B: 'Exact DI Match: Huge UOP + Low SG + High Serum Na+.',
      C: 'Exact SIADH Care: Restrict fluid + seizure safety.',
      D: 'Exact DI Care: Fluids + DDAVP.',
      E: 'Flipped Profile: Scant dark urine + Na+ 118 = SIADH, not DI!'
    },
    masteryRule: 'Urine SG & Serum Na+ Move Opposite! SIADH = Urine SG High (> 1.030) + Serum Na+ Low | DI = Urine SG Low (< 1.005) + Serum Na+ High!'
  },
  {
    id: 'cc-en-20',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>physical cues alert the nurse to acute HYPOCALCEMIA (parathyroid injury / acute pancreatitis / alkalosis)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Hypocalcemia Tetany Checklist | <mark>Numbness/Tingling Around Lips & Fingers (Earliest!), Positive Chvostek (Facial Tap Twitch), Positive Trousseau (BP Cuff Carpal Spasm), Hyperactive Reflexes, Prolonged QT Interval, Laryngeal Stridor</mark>',
    options: [
      { key: 'A', text: '<mark>Circumoral numbness (around mouth/lips) and tingling paresthesias in fingers/toes</mark>.' },
      { key: 'B', text: '<mark>Positive Chvostek sign (ipsilateral facial/cheek twitch when tapping facial nerve anterior to ear)</mark>.' },
      { key: 'C', text: '<mark>Positive Trousseau sign (carpal hand/wrist flexion spasm when BP cuff inflated > SBP for 2–3 min)</mark>.' },
      { key: 'D', text: '<mark>Prolonged QT interval on ECG and risk of acute inspiratory laryngospasm</mark>.' },
      { key: 'E', text: 'Marked flaccid hyporeflexia, constipation, and shortened QT interval.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>"CATS Go Numb"</mark> for Hypocalcemia (<mark>Convulsions, Arrhythmias [Long QT!], Tetany [Chvostek/Trousseau!], Stridor/Spasms, Numbness around lips/fingers!</mark>). Hypercalcemia (E) causes sluggish stones/bones/groans/hyporeflexia & SHORT QT!',
    distractorAudit: {
      A: 'Earliest Sign: Circumoral & acral tingling.',
      B: 'Classic Sign: Chvostek facial tap twitch.',
      C: 'Most Specific Sign: Trousseau BP-cuff carpal spasm.',
      D: 'Life-Threatening Signs: Prolonged QT + laryngeal stridor!',
      E: 'Opposite Calcium State: Sluggish hyporeflexia + short QT = HYPERcalcemia!'
    },
    masteryRule: 'Hypocalcemia ("CATS Go Numb") = Convulsions, Long QT Arrhythmias, Tetany (Chvostek/Trousseau), Stridor, Lip/Finger Numbness → IV Calcium Gluconate!'
  },
  {
    id: 'cc-en-21',
    domains: ['crit-endocrine'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which lab and clinical criteria verify safe resolution of <mark>DIABETIC KETOACIDOSIS (DKA)</mark> permitting transition off the IV insulin drip? <mark>Select all that apply.</mark>',
    cues: 'DKA Resolution Criteria | <mark>Blood Glucose < 200 mg/dL, Venous/Arterial pH > 7.30, Serum Bicarbonate ≥ 15–18 mEq/L, NORMALIZED ANION GAP (< 12 mEq/L), Alert Tolerating Oral Fluids + 1–2 Hr SubQ Insulin Overlap</mark>',
    options: [
      { key: 'A', text: '<mark>Normalized serum anion gap (≤ 12 mEq/L) confirming ketoacid production has cleared</mark>.' },
      { key: 'B', text: '<mark>Arterial/venous pH > 7.30 and serum bicarbonate ≥ 15–18 mEq/L</mark>.' },
      { key: 'C', text: '<mark>Blood glucose consistently < 200 mg/dL (supported via D5 half-NS while finishing gap closure)</mark>.' },
      { key: 'D', text: '<mark>Alert mentation, stable K+ ≥ 3.5 mEq/L, and first SubQ insulin dose administered 1–2 hours prior to drip stop</mark>.' },
      { key: 'E', text: 'Blood glucose drops to 235 mg/dL while anion gap stays 24 mEq/L and pH stays 7.19.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Do NOT stop IV insulin just because glucose drops below 250 mg/dL (Option E)! Add <mark>D5 0.45% NS</mark> at BG 200–250 to protect brain/sugar while continuing IV insulin until <mark>ANION GAP closes + pH > 7.30 + HCO3- ≥ 18</mark>!',
    distractorAudit: {
      A: 'Primary Metabolic Endpoint: Closed anion gap.',
      B: 'Primary Acid-Base Endpoint: pH > 7.30 & HCO3- ≥ 15–18.',
      C: 'Glycemic Target: Sustained < 200 mg/dL.',
      D: 'Safe Transition Check: Overlap SubQ 1–2 hr + stable K+.',
      E: 'Premature Stop Trap: Gap 24 & pH 7.19 mean severe DKA is STILL active—add D5 fluid and KEEP insulin running!'
    },
    masteryRule: 'Stop IV DKA Insulin ONLY When: Anion Gap Closed (≤ 12) + pH > 7.30 + HCO3- ≥ 15–18 + SubQ Insulin Given 1–2 Hr Beforehand!'
  }
];
