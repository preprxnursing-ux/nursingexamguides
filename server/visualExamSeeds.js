// Dedicated Visual-Required Clinical Question Bank (Strict 5/5 Exam Setting Criteria)
// Zero AI/medical disclaimers. Every item requires direct inspection of its paired exact SVG Clinical Exhibit.

export const VISUAL_EXAM_QUESTIONS = [
  // ==================== CARDIAC & TELEMETRY ECG STRIPS (25 mm/s) ====================
  {
    id: 'vis-ecg-01',
    domains: ['crit-cardiac', 'cardiovascular', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspect the 12-lead ECG exhibit obtained 5 minutes after ED arrival for a 62-year-old diaphoretic man with crushing chest pain and BP 138/84 mmHg. Based strictly on the ECG territory shown, which prescribed order MUST the nurse <mark>QUESTION AND HOLD</mark>?',
    cues: 'ECG Territory Audit | <mark>Leads II, III, aVF + V4R (3 mm ST Elevation) → Preload-Dependent Right Ventricular MI</mark>',
    exhibit: {
      id: 'ex-ecg-inf-rv',
      type: 'ecg',
      preset: 'inferior-rv-stemi',
      title: '12-Lead Strip: Leads II, III, aVF + Right-Sided V4R (25 mm/s)',
      caption: 'Evaluate ST-segment morphology and involved coronary leads before administering ACS orders.'
    },
    rationaleVisualCue: 'The strip demonstrates <mark>3 mm convex ST-segment elevation across inferior leads (II, III, aVF) and right-sided V4R</mark>, confirming Right Coronary Artery (RCA) inferior/right-ventricular infarction.',
    options: [
      { key: 'A', text: 'Chewed non-enteric aspirin 324 mg STAT' },
      { key: 'B', text: '<mark>Sublingual nitroglycerin 0.4 mg Q5min PRN chest pain</mark>' },
      { key: 'C', text: 'Emergent primary PCI catheterization lab activation' },
      { key: 'D', text: 'Isotonic 0.9% sodium chloride IV bolus 250 mL as ordered' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Right ventricular infarction accompanying inferior STEMI (<mark>II, III, aVF + V4R ST elevation</mark>) relies strictly on high venous preload to passively push blood across the stiff right ventricle into the lungs. <mark>Nitroglycerin, morphine, and diuretics venodilate abruptly and trigger severe hypotensive shock</mark>.',
    distractorAudit: {
      A: 'Standard Life-Saver: Non-enteric chewed aspirin reduces platelet aggregation immediately.',
      B: 'Correct Hold Priority: Venodilators like nitroglycerin collapse RV preload and cause refractory shock.',
      C: 'Gold-Standard Reperfusion: Immediate PCI within 90 minutes restores RCA patency.',
      D: 'Protective Support: Gentle isotonic fluid boluses maintain RV filling pressure.'
    },
    masteryRule: 'ST Elevation in II, III, aVF + V4R = Right Ventricular STEMI → HOLD Nitroglycerin & Morphine; Support Preload With 0.9% NS + PCI!'
  },
  {
    id: 'vis-ecg-02',
    domains: ['crit-cardiac', 'cardiovascular'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examine the precordial <mark>Leads V2–V4 telemetry exhibit</mark> for a 58-year-old woman with acute chest pressure, nausea, and BP 118/74 mmHg. Which reperfusion priority is indicated by this strip?',
    cues: 'Anterior Wall STEMI | <mark>Leads V2–V4 Showing 4 mm Tombstone ST Elevation + Pathologic Q Waves (LAD Occlusion)</mark>',
    exhibit: {
      id: 'ex-ecg-ant-stemi',
      type: 'ecg',
      preset: 'anterior-stemi',
      title: '12-Lead Strip: Precordial Leads V2–V4 (25 mm/s)',
      caption: 'Analyze J-point displacement and Q-wave depth across the anterior precordial leads.'
    },
    rationaleVisualCue: 'Marked <mark>4 mm upward ST-segment elevation ("tombstone" J-point lift ≥ 2 mm in V2–V4) with deep Q waves</mark> identifies acute Left Anterior Descending (LAD) Anterior STEMI.',
    options: [
      { key: 'A', text: 'Reassure the client that findings represent benign early repolarization and repeat ECG in 4 hours.' },
      { key: 'B', text: '<mark>Activate STAT Primary PCI (door-to-balloon < 90 minutes), administer aspirin 324 mg + P2Y12 inhibitor, and monitor closely for anterior cardiogenic shock or bundle branch block</mark>.' },
      { key: 'C', text: 'Administer oral ibuprofen 800 mg for presumed acute pericarditis.' },
      { key: 'D', text: 'Schedule an outpatient exercise stress test next week.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'The LAD supplies the largest mass of the left ventricle; <mark>4 mm tombstone ST elevation across V2–V4</mark> signals massive anterior wall ischemia progressing rapidly to pump failure/VTach unless opened by <mark>STAT PCI (< 90 min)</mark> or fibrinolytics (< 30 min if no PCI center).',
    distractorAudit: {
      A: 'Fatal Delay: Pathologic 4 mm localized ST elevation + Q waves is acute infarction, never benign.',
      B: 'Correct Reperfusion Priority: Rapid LAD recanalization preserves LV ejection fraction.',
      C: 'Contraindicated Error: NSAIDs worsen myocardial rupture/ischemia and miss localized STEMI.',
      D: 'Lethal Error: Exercise stress testing is strictly contraindicated during acute STEMI.'
    },
    masteryRule: '4 mm ST Elevation in V2–V4 = LAD Anterior STEMI → STAT PCI (< 90 min), Chewed Aspirin, Watch Left Heart Failure & Cardiogenic Shock!'
  },
  {
    id: 'vis-ecg-03',
    domains: ['crit-cardiac', 'cardiovascular', 'pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspect the 25 mm/s rhythm strip above for an awake client reporting palpitations with <mark>BP 116/74 mmHg and SpO2 98%</mark>. Vagal Valsalva maneuvers failed to convert the rhythm. What is the exact <mark>FIRST-LINE pharmacologic rescue</mark>?',
    cues: 'SVT Rhythm Strip | <mark>Regular Narrow QRS at 194 bpm (~1.55 Large Boxes) • Buried P Waves • Stable BP</mark>',
    exhibit: {
      id: 'ex-ecg-svt',
      type: 'ecg',
      preset: 'svt',
      title: 'Telemetry Strip: Narrow-Complex Regular Rhythm (25 mm/s)',
      caption: 'Calculate rate using the 1500/large-box method and evaluate QRS width and regularity.'
    },
    rationaleVisualCue: 'R-R spacing spans <mark>~1.55 large boxes (300 / 1.55 ≈ 194 bpm)</mark> with crisp <mark>narrow QRS (< 0.08s)</mark> and hidden P waves—diagnostic of <mark>Supraventricular Tachycardia (SVT)</mark>.',
    options: [
      { key: 'A', text: '<mark>Administer Adenosine 6 mg FAST IV push (1–2 sec) into a large proximal vein followed IMMEDIATELY by a 20 mL normal saline flush while recording telemetry</mark>.' },
      { key: 'B', text: 'Deliver an immediate unsynchronized 200 J defibrillation shock.' },
      { key: 'C', text: 'Infuse adenosine 6 mg diluted in 50 mL D5W over 15 minutes.' },
      { key: 'D', text: 'Administer atropine 1 mg IV push.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Regular narrow-complex SVT at <mark>194 bpm</mark> in a stable client unresponsive to vagal maneuvers requires <mark>Adenosine 6 mg rapid IV slam (< 2 sec) + instant 20 mL NS flush</mark> because its serum half-life is < 10 seconds. Warn the patient of a brief 5-second chest-flushing/pause sensation.',
    distractorAudit: {
      A: 'Correct ACLS Technique: Two-syringe stopcock method delivers adenosine intact to the AV node.',
      B: 'R-on-T VFib Hazard: Unsynchronized shock on a perfusing narrow tachycardia can trigger fatal VFib.',
      C: 'Zero Effect: Adenosine degrades in blood within seconds if infused slowly.',
      D: 'Worsens Tachycardia: Atropine accelerates heart rate instead of blocking AV nodal re-entry.'
    },
    masteryRule: 'Narrow Regular ~194 bpm (Stable SVT) = Vagal First → Adenosine 6 mg Rapid IV Push (1–2 sec) + Immediate 20 mL NS Flush!'
  },
  {
    id: 'vis-ecg-04',
    domains: ['crit-cardiac', 'cardiovascular'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Review the 25 mm/s rhythm strip above for a client admitted with dyspnea and fatigue (<mark>BP 104/68 mmHg, SpO2 94%</mark>). Select ALL accurate interpretations and priority interventions for this rhythm.',
    cues: 'ECG Strip Audit | <mark>Irregularly Irregular R-R + Absent P Waves + Wavy Baseline (~124 bpm)</mark>',
    exhibit: {
      id: 'ex-ecg-afib',
      type: 'ecg',
      preset: 'atrial-fibrillation',
      title: 'Telemetry Strip: Irregular Rhythm Evaluation (25 mm/s)',
      caption: 'Examine R-R interval consistency and baseline activity between QRS complexes.'
    },
    rationaleVisualCue: 'Clearly varying <mark>R-R intervals (irregularly irregular)</mark>, <mark>absent discrete P waves</mark>, and <mark>undulating fibrillatory f-waves</mark> confirm <mark>Atrial Fibrillation with Rapid Ventricular Response (~124 bpm)</mark>.',
    options: [
      { key: 'A', text: '<mark>Identify the rhythm as Atrial Fibrillation (irregularly irregular with absent P waves)</mark>.' },
      { key: 'B', text: '<mark>Monitor for loss of "atrial kick" (reduced cardiac output) and assess anticoagulation status to prevent embolic stroke</mark>.' },
      { key: 'C', text: '<mark>Prepare prescribed rate-control agents such as IV diltiazem or metoprolol if ventricular rate remains elevated</mark>.' },
      { key: 'D', text: 'Immediate unsynchronized defibrillation at 360 J while the patient is awake and conversing.' },
      { key: 'E', text: '<mark>Verify duration (< 48 hours vs unknown) and rule out left atrial thrombus by TEE before elective cardioversion</mark>.' },
      { key: 'F', text: 'Reassure the client that fibrillating atria eliminate the risk of thromboembolism.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Quivering atria lose synchronized <mark>atrial kick (20–30% CO drop)</mark> and pool blood in the left atrial appendage, risking devastating embolic stroke. Management centers on <mark>rate control (diltiazem/metoprolol)</mark>, <mark>anticoagulation</mark>, and <mark>TEE clearance before cardioversion if > 48 hr</mark>.',
    distractorAudit: {
      A: 'Correct Identification: Irregular R-R + absent P waves = A-Fib.',
      B: 'Correct Hemodynamic & Stroke Audit: Atrial stasis requires anticoagulation assessment.',
      C: 'Correct Rate Control: Slows rapid ventricular filling time.',
      D: 'Unsafe Trauma Trap: Defibrillation is ONLY for pulseless VFib/VT; unstable pulse A-Fib gets synchronized cardioversion under sedation.',
      E: 'Correct Stroke Shield: Cardioverting unanticoagulated > 48h A-Fib launches atrial clots to the brain.',
      F: 'Opposite Reality: A-Fib is a leading cause of ischemic stroke.'
    },
    masteryRule: 'Irregularly Irregular + No P Waves = A-Fib → Rate Control + Anticoagulation Shield + TEE Before Cardioversion If > 48 Hours!'
  },
  {
    id: 'vis-ecg-05',
    domains: ['crit-cardiac', 'cardiovascular', 'pharm-cv'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Analyze the 25 mm/s rhythm strip above. The client is <mark>dizzy, clammy, diaphoretic, with BP 78/46 mmHg</mark>. What is the <mark>IMMEDIATE nursing priority</mark> for this rhythm?',
    cues: 'Bradycardia Strip | <mark>Regular Rhythm at 42 bpm (~7.1 Large Boxes) With Upright P Before Each Narrow QRS</mark>',
    exhibit: {
      id: 'ex-ecg-sb',
      type: 'ecg',
      preset: 'sinus-bradycardia',
      title: 'Telemetry Strip: Slow Regular Sinus Rhythm (25 mm/s)',
      caption: 'Count R-R intervals and verify P-to-QRS 1:1 conduction.'
    },
    rationaleVisualCue: 'Each <mark>P wave precedes a narrow QRS 1:1 (PR 0.16s)</mark>, while R-R spans <mark>~7.1 large boxes (300 / 7.1 ≈ 42 bpm)</mark> — confirming <mark>Symptomatic Sinus Bradycardia</mark>.',
    options: [
      { key: 'A', text: '<mark>Administer Atropine 1 mg IV push (repeat Q3–5min up to 3 mg max) and apply transcutaneous pacing pads if unresponsive</mark>.' },
      { key: 'B', text: 'Administer IV metoprolol 5 mg push to slow automaticity.' },
      { key: 'C', text: 'Document normal athletic variant and take no action.' },
      { key: 'D', text: 'Deliver IV adenosine 6 mg rapid push.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'While asymptomatic bradycardia needs no drugs, <mark>BP 78/46 + dizziness + diaphoresis</mark> makes this <mark>Symptomatic Sinus Bradycardia (HR 42 bpm)</mark>: immediate first-line rescue is <mark>Atropine 1 mg IV</mark>, backed by <mark>transcutaneous pacing / dopamine / epinephrine infusion</mark>.',
    distractorAudit: {
      A: 'Correct ACLS Bradycardia Rescue: Atropine blocks vagal tone to raise SA nodal firing immediately.',
      B: 'Fatal Depressant: Beta-blockers crash heart rate further into asystole.',
      C: 'Neglect Trap: BP 78/46 and diaphoresis prove acute hypoperfusion shock, not benign rest.',
      D: 'AV Block Trap: Adenosine arrests AV conduction, worsening severe bradycardia.'
    },
    masteryRule: 'Symptomatic Sinus Bradycardia (HR < 50 + Hypotension/Diaphoresis) = Atropine 1 mg IV STAT + Transcutaneous Pacing Standby!'
  },
  {
    id: 'vis-ecg-06',
    domains: ['crit-cardiac', 'cardiovascular'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Examine the 25 mm/s rhythm strip above for a client with <mark>syncope and BP 74/40 mmHg</mark>. Notice the relationship between the atrial P waves and the slow ventricular QRS complexes. Which intervention is the <mark>DEFINITIVE PRIORITY</mark>?',
    cues: 'Third-Degree AV Block | <mark>Regular P Waves (75 bpm) Marching Independently of Escape QRS (36 bpm) • Complete AV Dissociation</mark>',
    exhibit: {
      id: 'ex-ecg-3deg',
      type: 'ecg',
      preset: 'third-degree-block',
      title: 'Telemetry Strip: Atrial & Ventricular Dissociation Audit (25 mm/s)',
      caption: 'Measure P-P intervals vs R-R intervals and check whether PR intervals stay constant or vary.'
    },
    rationaleVisualCue: 'Atrial <mark>P waves march regularly at 75 bpm</mark> while slow wide escape <mark>QRS complexes fire independently at 36 bpm</mark> with completely varying PR intervals = <mark>Complete Third-Degree AV Block</mark>.',
    options: [
      { key: 'A', text: '<mark>Apply transcutaneous pacing pads and initiate emergency pacing immediately while preparing for permanent pacemaker insertion (atropine is unreliable below the AV node)</mark>.' },
      { key: 'B', text: 'Administer IV diltiazem infusion to regularize PR intervals.' },
      { key: 'C', text: 'Prepare for vagal carotid sinus massage.' },
      { key: 'D', text: 'Administer IV amiodarone 150 mg bolus.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'In <mark>Third-Degree Complete Heart Block</mark>, zero sinus impulses cross the damaged His-Purkinje system; a slow infranodal escape pacemaker keeps the patient barely alive at <mark>36 bpm</mark>. <mark>Immediate transcutaneous pacing</mark> (or dopamine/epinephrine drip) bridges to permanent pacemaker—never rely solely on atropine or give AV blockers!',
    distractorAudit: {
      A: 'Correct Life-Saving Priority: Complete heart block demands immediate electrical capture via transcutaneous pacing.',
      B: 'Lethal Asystole Trap: Calcium channel blockers further suppress escape pacemakers.',
      C: 'Vagal Arrest Trap: Vagal stimulation obliterates nodal firing completely.',
      D: 'Suppresses Escape Rhythm: Amiodarone knocks out the slow ventricular escape rhythm.'
    },
    masteryRule: 'Independent Regular P Waves + Slow Independent Regular QRS = Third-Degree Block → Immediate Transcutaneous Pacing + Permanent Pacemaker!'
  },
  {
    id: 'vis-ecg-07',
    domains: ['crit-cardiac', 'cardiovascular', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Inspect the 25 mm/s telemetry strip showing <mark>wide monomorphic complexes at 168 bpm</mark>. Upon entering the room IMMEDIATELY after seeing this alarm, what is the nurse’s <mark>VERY FIRST assessment/action</mark>?',
    cues: 'Monomorphic VTach | <mark>Wide Bizarre QRS (> 0.16s) at 168 bpm → Check Patient Pulse & Consciousness First!</mark>',
    exhibit: {
      id: 'ex-ecg-vtach',
      type: 'ecg',
      preset: 'ventricular-tachycardia',
      title: 'Telemetry Strip: Rapid Wide-Complex Rhythm (25 mm/s)',
      caption: 'Identify QRS width (>0.12s) and regular ventricular rate (~168 bpm), then select the immediate bedside sequence.'
    },
    rationaleVisualCue: 'Regular <mark>wide bizarre monomorphic QRS complexes (> 0.16s / 4 small boxes) at 168 bpm</mark> with AV dissociation indicate <mark>Monomorphic Ventricular Tachycardia</mark>.',
    options: [
      { key: 'A', text: 'Immediately shock the patient at 200 J before checking responsiveness or pulse.' },
      { key: 'B', text: '<mark>Assess the patient directly—check responsiveness and palpate a carotid pulse FIRST (pulseless = CPR + immediate unsync defib; pulse + unstable = synchronized cardioversion; pulse + stable = IV amiodarone)</mark>.' },
      { key: 'C', text: 'Re-apply limb leads and ask the patient to hold their breath.' },
      { key: 'D', text: 'Administer IV adenosine 6 mg rapid push as first-line drug.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '"Treat the patient, not just the monitor!" Wide-complex <mark>VTach at 168 bpm</mark> can be pulseless (CPR + Unsync Defib STAT), unstable with pulse (Sedate + Sync Cardioversion), or stable with pulse (Amiodarone 150 mg over 10 min)—you MUST check responsiveness & <mark>carotid pulse first</mark> before choosing shock mode vs drugs.',
    distractorAudit: {
      A: 'Harm Trap: Shocking an awake stable client unsynchronized causes severe trauma and R-on-T arrest.',
      B: 'Correct Priority Assessment: Pulse presence dictates ACLS arrest vs cardioversion vs amiodarone path.',
      C: 'Delay Trap: True regular monomorphic wide VTach requires urgent clinical evaluation, not lead troubleshooting.',
      D: 'Ineffective & Unsafe: Adenosine is for narrow SVT, not ventricular tachycardia.'
    },
    masteryRule: 'Monitor Shows Wide-Complex VTach → Assess Patient Responsiveness & Carotid Pulse FIRST (Pulseless = Unsync Defib; Unstable Pulse = Sync Cardioversion; Stable = Amiodarone)!'
  },
  {
    id: 'vis-ecg-08',
    domains: ['crit-cardiac', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspect the 25 mm/s rhythm strip above triggered on telemetry after a client with <mark>K+ 2.8 mEq/L</mark> received IV haloperidol (<mark>preceding QTc 540 ms</mark>). What is the <mark>STAT drug of choice</mark> if the patient still has a pulse?',
    cues: 'Torsades Strip | <mark>Polymorphic Wide QRS Twisting Around Isoelectric Line + QTc 540 ms → IV Magnesium Sulfate!</mark>',
    exhibit: {
      id: 'ex-ecg-torsades',
      type: 'ecg',
      preset: 'torsades',
      title: 'Telemetry Strip: Twisting Polymorphic Complex (25 mm/s)',
      caption: 'Observe the sinusoidal spindle twisting of QRS polarity around the isoelectric baseline.'
    },
    rationaleVisualCue: 'Classic <mark>spindle-shaped twisting QRS amplitude around the baseline</mark> with preceding <mark>prolonged QTc 540 ms</mark> confirms <mark>Torsades de Pointes</mark>.',
    options: [
      { key: 'A', text: '<mark>Administer IV Magnesium Sulfate 1–2 g over 5–15 minutes, stop QTc-prolonging drugs, and correct low potassium</mark>.' },
      { key: 'B', text: 'Administer IV amiodarone 300 mg push.' },
      { key: 'C', text: 'Administer IV procainamide infusion.' },
      { key: 'D', text: 'Administer IV sotalol 80 mg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Giving Class Ia/III antiarrhythmics (<mark>amiodarone, procainamide, sotalol</mark>) prolongs ventricular repolarization (<mark>QTc</mark>) even more and perpetuates Torsades! <mark>IV Magnesium Sulfate 1–2 g</mark> immediately stabilizes myocardial membrane early afterdepolarizations.',
    distractorAudit: {
      A: 'Correct Antidote: IV Magnesium Sulfate is the specific rapid treatment for Torsades with a pulse.',
      B: 'QT Prolongation Trap: Amiodarone can worsen polymorphic VTach triggered by long QTc.',
      C: 'Contraindicated Drug: Procainamide lengthens QT interval.',
      D: 'Triggering Agent Trap: Sotalol is itself a classic cause of Torsades.'
    },
    masteryRule: 'Twisting Ribbon QRS + Long QTc = Torsades de Pointes → IV Magnesium Sulfate 1–2 g STAT (Unsync Defib If Pulseless)!'
  },

  // ==================== PHARMACOLOGY VIALS, MAR & SYRINGE DOSAGE CALC ====================
  {
    id: 'vis-ph-01',
    domains: ['med-admin-calc', 'pharm-endocrine', 'pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Review the <mark>U-100 Regular Insulin vial & calibrated syringe exhibit</mark>. A client with Type 1 diabetes has a pre-meal blood glucose of 286 mg/dL, and the sliding scale orders <mark>14 units Regular Insulin SubQ now</mark>. Verify the exhibit and select the SAFE nursing action.',
    cues: 'U-100 Insulin Calibration | <mark>Vial = 100 units/mL; Syringe Scale Reads 10 + 2 Minor Ticks (= 14 Units) → Verify With Second RN</mark>',
    exhibit: {
      id: 'ex-med-reg-14u',
      type: 'med-syringe',
      preset: 'insulin-regular-14u',
      title: 'Regular Insulin (U-100) Vial & Prepared Syringe Audit',
      caption: 'Confirm the concentration on the vial matches the U-100 syringe graduation line.'
    },
    rationaleVisualCue: 'The U-100 syringe shows major marks every 10 units and minor ticks every 2 units; the black rubber plunger stops at <mark>2 minor ticks past 10 = exact 14 units</mark> matching the 100 units/mL U-100 vial.',
    options: [
      { key: 'A', text: '<mark>Confirm the 14-unit U-100 dose independently with a second licensed nurse before injecting SubQ into the abdomen 30 minutes prior to eating</mark>.' },
      { key: 'B', text: 'Draw the 14 units into a standard 3 mL syringe at the 1.4 mL mark instead.' },
      { key: 'C', text: 'Administer Regular insulin intravenously without checking if the patient is in DKA.' },
      { key: 'D', text: 'Massage the abdominal subcutaneous site vigorously for 60 seconds after injecting.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Insulin is an ISMP <mark>High-Alert Medication</mark>: always draw in a calibrated <mark>U-100 insulin syringe</mark> (never a tuberculin/3 mL syringe!), verify <mark>14 units</mark> against the MAR with a <mark>second nurse double-check</mark>, inject SubQ 30 min pre-meal (Regular onset 30–60 min), and rotate abdominal sites.',
    distractorAudit: {
      A: 'Correct Safe Practice: Exact U-100 measurement + dual RN check prevents fatal hypoglycemia.',
      B: '10x Overdose Fatal Trap: 1.4 mL of U-100 = 140 UNITS (10 times the ordered dose!).',
      C: 'Route Error: SubQ sliding scale doses must NOT be pushed IV unless ordered as DKA drip.',
      D: 'Absorption Error: Massaging subcutaneous insulin speeds erratic absorption.'
    },
    masteryRule: 'U-100 Syringe Ticks (2 units/line on 50-U syringe) → Verify Exact Units + Dual Nurse Check; Never Substitute mL Syringe!'
  },
  {
    id: 'vis-ph-02',
    domains: ['med-admin-calc', 'pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Examine the <mark>Regular + NPH Mixed Insulin U-100 exhibit</mark>. The provider prescribes <mark>10 units Regular + 18 units NPH insulin SubQ (28 units total)</mark> before breakfast. Select ALL mandatory safe steps to prepare this exact syringe.',
    cues: 'Clear Before Cloudy Mixing | <mark>Air Into NPH (18 U) → Air Into Regular (10 U) → Draw Regular (10 U) → Draw NPH to 28 U Mark</mark>',
    exhibit: {
      id: 'ex-med-mix-28u',
      type: 'med-syringe',
      preset: 'insulin-mix-28u',
      title: 'Mixed Regular + NPH Insulin U-100 Preparation',
      caption: 'Verify final combined unit level (28 units) and vial contamination safeguards.'
    },
    rationaleVisualCue: 'Final plunger level aligns at <mark>28 units (2 units below 30)</mark>: <mark>10 units Clear Regular drawn FIRST, then 18 units Cloudy NPH added cleanly to reach 28 units</mark>.',
    options: [
      { key: 'A', text: '<mark>Gently roll the cloudy NPH vial between palms (never shake) to resuspend particles before drawing</mark>.' },
      { key: 'B', text: '<mark>Inject 18 units of air into the cloudy NPH vial FIRST, then inject 10 units of air into the clear Regular vial</mark>.' },
      { key: 'C', text: '<mark>Draw 10 units of CLEAR Regular insulin FIRST, then draw 18 units of CLOUDY NPH slowly up to the exact 28-unit mark ("Clear before Cloudy")</mark>.' },
      { key: 'D', text: 'Draw cloudy NPH insulin into the syringe FIRST so residual protamine enters the clear Regular vial.' },
      { key: 'E', text: '<mark>Discard and restart if more than 28 units is pulled into the syringe from the second NPH vial (never push mixed insulin back into a vial)</mark>.' },
      { key: 'F', text: 'Wait 4 hours after mixing before injecting NPH + Regular.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: '"NR-RN": <mark>Air NPH → Air Regular → Draw Regular (Clear) → Draw NPH (Cloudy) to 28 U total</mark>. Drawing cloudy protamine-containing NPH first contaminates the Regular vial and alters rapid onset! If you overdraw NPH past 28 U, discard the syringe completely.',
    distractorAudit: {
      A: 'Correct Technique: Rolling prevents frothing and protein denaturation.',
      B: 'Correct Pressure Sequence: Pressurizes both vials safely without contaminating Regular.',
      C: 'Correct "Clear Before Cloudy" Rule: Regular stays pure; total = 28 units.',
      D: 'Contamination Error: Protamine zinc from NPH ruins the Regular vial.',
      E: 'Correct Safety Disposal: Never return mixed insulin into a single-agent vial.',
      F: 'Stability Error: Short-acting + NPH mixtures should be administered promptly.'
    },
    masteryRule: 'Mixed Insulin = Roll NPH → Air NPH → Air Regular → Draw Clear Regular FIRST → Draw Cloudy NPH to Total Units!'
  },
  {
    id: 'vis-ph-03',
    domains: ['med-admin-calc', 'pharm-cv', 'pharm-high-alert'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Inspect the <mark>Heparin Sodium vial & 3 mL syringe exhibit</mark> for a post-op DVT prophylaxis patient ordered <mark>Heparin 4,000 units SubQ Q12H</mark>. Confirm the drawn volume on the syringe and select ALL safe administration checks.',
    cues: 'Heparin Calculation & SubQ | <mark>4,000 / 5,000 = 0.8 mL (Exact Meniscus at 0.8 mL) • Abdomen 2 Inches From Umbilicus</mark>',
    exhibit: {
      id: 'ex-med-hep-08',
      type: 'med-syringe',
      preset: 'heparin-08ml',
      title: 'Heparin Sodium 5,000 units/mL Vial & 3 mL Syringe',
      caption: 'Calculate Desired/Have volume and inspect the black stopper line against 0.1 mL minor ticks.'
    },
    rationaleVisualCue: 'Dimensional check: <mark>4,000 units ÷ 5,000 units/mL = 0.8 mL</mark>. The 3 mL syringe stopper rests at <mark>0.8 mL (three 0.1 mL ticks past 0.5)</mark>.',
    options: [
      { key: 'A', text: '<mark>Verify the prepared 0.8 mL volume matches the 4,000-unit order via a second-nurse High-Alert double-check</mark>.' },
      { key: 'B', text: '<mark>Pinch a generous abdominal subcutaneous fold at least 2 inches away from the umbilicus, insert at 90° (or 45° if very thin), and DO NOT aspirate</mark>.' },
      { key: 'C', text: '<mark>Do NOT massage the injection site afterward (prevents capillary bleeding and large hematoma formation)</mark>.' },
      { key: 'D', text: 'Administer deeply IM into the deltoid and massage briskly for 30 seconds.' },
      { key: 'E', text: '<mark>Verify baseline platelet count & aPTT trends and monitor for bleeding/HIT (> 50% platelet drop)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Exact calculation: <mark>Desired 4,000 ÷ On-hand 5,000 = 0.8 mL</mark>. SubQ heparin requires <mark>abdomen ≥ 2 inches from umbilicus, NO aspiration, NO rubbing/massage</mark> (reduces hematoma risk), plus ongoing platelet audit for <mark>Heparin-Induced Thrombocytopenia (HIT)</mark> and <mark>Protamine Sulfate</mark> antidote readiness.',
    distractorAudit: {
      A: 'Correct Safety & Calculation: 0.8 mL verified with second RN.',
      B: 'Correct SubQ Technique: No aspiration prevents tissue trauma.',
      C: 'Correct Hematoma Prevention: Gentle pressure only, never massage.',
      D: 'Hemorrhage Trap: Never give heparin IM or massage post-injection.',
      E: 'Correct Lab Monitoring: Protects against heparin bleeding & HIT.'
    },
    masteryRule: 'Heparin (D/H = 4,000/5,000 = 0.8 mL) → Abdomen ≥ 2 in From Umbilicus, NO Aspirate, NO Massage, Antidote = Protamine Sulfate!'
  },
  {
    id: 'vis-ph-04',
    domains: ['med-admin-calc', 'pharm-cns', 'pharm-basics'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspect the <mark>Morphine Sulfate vial & 3 mL syringe exhibit</mark> for a post-op client with severe pain (8/10), <mark>BP 118/72 mmHg, HR 86 bpm, and RR 14/min</mark>. The provider orders <mark>Morphine 4 mg IV push Q4H PRN</mark>. Which syringe reading & administration plan is SAFE?',
    cues: 'IV Opioid Push Safety | <mark>4 mg ÷ 10 mg/mL = 0.4 mL • Give Slowly Over 4–5 Min Diluted • Hold If RR < 12!</mark>',
    exhibit: {
      id: 'ex-med-morph-04',
      type: 'med-syringe',
      preset: 'morphine-04ml',
      title: 'Morphine Sulfate 10 mg/mL Vial & Calibrated 3 mL Syringe',
      caption: 'Confirm ordered volume (mL) from concentration and check respiratory hold limits.'
    },
    rationaleVisualCue: 'Concentration = 10 mg/mL → <mark>4 mg ÷ 10 mg/mL = 0.4 mL</mark>, confirmed by the stopper resting cleanly at the <mark>4th minor 0.1 mL line below 0.5</mark>.',
    options: [
      { key: 'A', text: '<mark>Confirm 0.4 mL (4 mg), dilute per policy, administer SLOWLY IV push over 4–5 minutes while monitoring respiratory rate (hold if RR < 12/min or excessive sedation)</mark>.' },
      { key: 'B', text: 'Push 4.0 mL rapidly over 10 seconds to relieve severe pain immediately.' },
      { key: 'C', text: 'Hold the 0.4 mL dose automatically because RR 14/min constitutes respiratory depression.' },
      { key: 'D', text: 'Administer 0.8 mL since the patient rates pain 8/10.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '4 mg from a 10 mg/mL vial equals <mark>0.4 mL</mark>. With normal <mark>RR 14/min (> 12 hold limit)</mark> and stable BP, give slowly over <mark>4–5 minutes</mark> to avoid sudden chest-wall rigidity, hypotension, and apnea—keep <mark>Naloxone (Narcan)</mark> available.',
    distractorAudit: {
      A: 'Correct Math & IV Push Safety: 0.4 mL slow push + clear RR < 12 hold awareness.',
      B: '10x Fatal Overdose: 4.0 mL = 40 mg rapid push causes immediate respiratory arrest.',
      C: 'Unnecessary Hold: Hold threshold for opioids is RR < 12/min (14/min is normal).',
      D: 'Unauthorized Double Dose: 0.8 mL = 8 mg (double the prescribed order).'
    },
    masteryRule: 'Morphine 4 mg From 10 mg/mL = 0.4 mL → Push Slowly Over 4–5 Min, HOLD If RR < 12/min, Antidote = Naloxone!'
  },
  {
    id: 'vis-ph-05',
    domains: ['pharm-cv', 'pharm-high-alert', 'cardiovascular', 'med-admin-calc'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Examine the <mark>Digoxin MAR Order, Vial & Bedside Audit exhibit</mark> before morning medication pass (<mark>Apical HR 52 bpm, Serum K+ 3.1 mEq/L, Ordered: Digoxin 0.125 mg IV</mark>). What MUST the nurse do?',
    cues: 'Dual Digoxin Hold Trap | <mark>Apical HR 52 bpm (< 60 Hold Limit!) + Hypokalemia 3.1 mEq/L (Triples Digoxin Toxicity!)</mark>',
    exhibit: {
      id: 'ex-med-dig-05',
      type: 'med-syringe',
      preset: 'digoxin-mar-05ml',
      title: 'Digoxin 0.25 mg/mL MAR, Prepared 0.5 mL Syringe & Vitals Alert',
      caption: 'Cross-check prepared volume against patient apical pulse and serum potassium before administering.'
    },
    rationaleVisualCue: 'Although 0.125 mg ÷ 0.25 mg/mL = 0.5 mL mathematically matches the syringe, the MAR warning reveals <mark>Apical HR 52 bpm (< 60 hold limit)</mark> and <mark>K+ 3.1 mEq/L</mark>.',
    options: [
      { key: 'A', text: '<mark>HOLD the 0.5 mL Digoxin dose immediately, assess for visual halos/nausea/dysrhythmias, and notify the provider of bradycardia (HR 52) and hypokalemia (K+ 3.1)</mark>.' },
      { key: 'B', text: 'Administer half the syringe (0.25 mL) since apical pulse is only 8 beats below 60.' },
      { key: 'C', text: 'Administer the 0.5 mL dose and simultaneously push IV furosemide 40 mg.' },
      { key: 'D', text: 'Administer the 0.5 mL dose because 0.5 mL mathematically equals 0.125 mg.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Never blindly push a mathematically accurate syringe without checking hold parameters! <mark>Apical HR < 60 bpm in adults</mark> mandates an automatic <mark>HOLD</mark>. Worse yet, <mark>hypokalemia (K+ 3.1 mEq/L)</mark> frees cardiac Na+/K+ ATPase sites for digoxin binding—triggering lethal ventricular toxicity (antidote = <mark>Digibind / Digifab</mark>).',
    distractorAudit: {
      A: 'Correct Clinical Judgment: Holds drug immediately and addresses both bradycardia and low K+.',
      B: 'Illegal Prescribing: Nurses cannot arbitrarily split/reduce scheduled medication orders.',
      C: 'Fatal Escalation: Loop diuretic furosemide wastes even more potassium, precipitating digoxin arrest.',
      D: 'Procedural Blindness Trap: Right math does not override unsafe vital/lab parameters.'
    },
    masteryRule: 'Digoxin Double Check = Full 1-Min Apical HR (< 60 Adult → HOLD) + K+ (< 3.5 → Hypokalemia Triggers Toxicity!) + Therapeutic 0.5–2.0 ng/mL!'
  },
  {
    id: 'vis-ph-06',
    domains: ['pharm-ans', 'pharm-high-alert', 'med-admin-calc', 'peds-resp-cardiac'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspect the <mark>Epinephrine 1 mg/mL vial & 1 mL syringe exhibit</mark> for an adult developing acute <mark>anaphylactic stridor, urticaria, and wheezing</mark> after IV penicillin. Verify the syringe & vial concentration and select the SAFE route/action.',
    cues: 'Anaphylaxis Epinephrine Safety | <mark>1 mg/mL (1:1,000) Concentration = 0.3 mL (0.3 mg) IM Vastus Lateralis ONLY!</mark>',
    exhibit: {
      id: 'ex-med-epi-03',
      type: 'med-syringe',
      preset: 'epi-anaphylaxis-03ml',
      title: 'Epinephrine 1 mg/mL (1:1,000) & 1 mL Tuberculin Syringe',
      caption: 'Confirm exact volume at 0.3 mL and match concentration (1 mg/mL vs 0.1 mg/mL) to safe route.'
    },
    rationaleVisualCue: 'High-concentration <mark>1 mg/mL (1:1,000)</mark> vial drawn to <mark>0.3 mL (0.3 mg)</mark> in the 1 mL syringe MUST go <mark>IM into the mid-outer thigh (vastus lateralis)</mark>—never rapid IV push.',
    options: [
      { key: 'A', text: '<mark>Stop penicillin immediately, inject the verified 0.3 mL (0.3 mg) of 1 mg/mL Epinephrine IM into the anterolateral thigh (vastus lateralis), apply O2, and raise legs if hypotensive</mark>.' },
      { key: 'B', text: 'Push the 0.3 mL of 1 mg/mL Epinephrine undiluted IV push into the running forearm IV.' },
      { key: 'C', text: 'Inject 0.3 mL SubQ slowly over 5 minutes and wait 30 minutes before calling rapid response.' },
      { key: 'D', text: 'Give oral diphenhydramine 25 mg alone and discard the epinephrine.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Epinephrine 1 mg/mL (1:1,000) IM into vastus lateralis</mark> produces rapid, reliable alpha-1 vasoconstriction (reversing laryngeal edema/shock) and beta-2 bronchodilation! Pushing concentrated 1:1,000 IV undiluted risks fatal hypertensive crisis/VFib (<mark>0.1 mg/mL 1:10,000</mark> is the IV code concentration).',
    distractorAudit: {
      A: 'Correct Life-Saving Sequence: IM anterolateral thigh reverses airway closure within minutes.',
      B: 'Concentration Hazard: 1:1,000 pushed IV push causes malignant hypertension/dysrhythmias.',
      C: 'Delayed Absorption: SubQ takes too long in hypotensive shock; IM thigh absorbs fastest.',
      D: 'Fatal Delay: Antihistamines never stop airway bronchospasm or vasogenic shock.'
    },
    masteryRule: 'Anaphylaxis Rescue = Epinephrine 0.3 mg (0.3 mL of 1 mg/mL) IM Vastus Lateralis FIRST; Never IV Push 1:1,000!'
  },

  // ==================== MATERNITY / OB EFM & TOCODYNAMOMETER STRIPS ====================
  {
    id: 'vis-ob-01',
    domains: ['ob-intrapartum', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Analyze the <mark>FHR and uterine tocodynamometer strip above</mark> recorded during active labor (7 cm dilated). Notice how the FHR waveform behaves relative to each contraction curve. What is the correct etiology and nursing action?',
    cues: 'EFM Mirror Image | <mark>Smooth Uniform Dips Onset-to-Peak-to-Recovery Aligned Directly Over UC Peaks → Early Decel (Head Compression)</mark>',
    exhibit: {
      id: 'ex-ob-early',
      type: 'fhr-toco',
      preset: 'early-decel',
      title: 'EFM Strip Audit A: FHR Baseline & Contraction Alignment (3 cm/min)',
      caption: 'Compare the nadir (lowest point) of each deceleration vertically with the peak of the contraction below.'
    },
    rationaleVisualCue: 'FHR dips smoothly from 138 to 110 bpm with <mark>nadir occurring synchronously AT the peak of each contraction</mark> (mirror image) and moderate baseline variability—diagnostic of <mark>Early Decelerations</mark>.',
    options: [
      { key: 'A', text: '<mark>Identify benign Early Decelerations caused by vagal fetal head compression during contractions; document and continue routine labor monitoring</mark>.' },
      { key: 'B', text: 'Prepare for immediate crash Cesarean section for fetal asphyxia.' },
      { key: 'C', text: 'Discontinue Pitocin immediately, apply 10 L/min non-rebreather O2, and administer terbutaline.' },
      { key: 'D', text: 'Perform an emergent sterile vaginal exam for umbilical cord prolapse.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'By **VEAL CHOP**: <mark>E = Early decels → H = Head compression</mark>. Uniform, gradual mirroring of contraction onset, peak, and return reflects normal vagal response as the fetal head descends against the dilating cervix—benign Category I requiring only supportive documentation.',
    distractorAudit: {
      A: 'Correct Assessment & Plan: Early decels mirror contractions and require zero emergency intervention.',
      B: 'Unnecessary Surgery Trap: Crash C-section is for Category III persistent late/absent variability or cord prolapse.',
      C: 'Late Decel Protocol Mismatch: LION rescue applies to Late decels (uteroplacental insufficiency), not Early.',
      D: 'Variable Decel Mismatch: Abrupt V/W drops signal Cord Compression, not smooth mirroring early dips.'
    },
    masteryRule: 'VEAL CHOP: Early Decel Mirrors Contraction Peak = Head Compression → Benign! Continue Normal Labor Care!'
  },
  {
    id: 'vis-ob-02',
    domains: ['ob-intrapartum', 'ob-emergencies', 'ob-peds-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Analyze the <mark>FHR and tocodynamometer strip above</mark> for a laboring client receiving IV <mark>oxytocin (Pitocin)</mark>. Based strictly on the visual relationship between FHR nadir and contraction peak, select ALL priority <mark>LION rescue actions</mark>.',
    cues: 'EFM Late Decel Strip | <mark>FHR Onset & Nadir Occur AFTER Contraction Peak → Uteroplacental Insufficiency (LION + Stop Pitocin!)</mark>',
    exhibit: {
      id: 'ex-ob-late',
      type: 'fhr-toco',
      preset: 'late-decel',
      title: 'EFM Strip Audit B: Post-Contraction FHR Dips (3 cm/min)',
      caption: 'Observe horizontal lag between the contraction apex (blue curve) and FHR nadir (black curve).'
    },
    rationaleVisualCue: 'Smooth FHR decelerations <mark>begin AFTER contraction onset and hit their nadir clearly AFTER each contraction peak</mark>, recovering slowly after the uterus relaxes = <mark>Late Decelerations</mark>.',
    options: [
      { key: 'A', text: '<mark>Turn the client immediately onto her LEFT lateral side (L) to optimize vena cava and placental blood flow</mark>.' },
      { key: 'B', text: '<mark>Discontinue the IV oxytocin (Pitocin) infusion immediately to reduce uterine compression of spiral arteries</mark>.' },
      { key: 'C', text: '<mark>Increase primary IV maintenance isotonic crystalloid bolus (I) and apply oxygen at 10 L/min via non-rebreather mask (O)</mark>.' },
      { key: 'D', text: '<mark>Notify the obstetric provider (N) if late decelerations persist despite intrauterine resuscitation</mark>.' },
      { key: 'E', text: 'Document normal fetal head compression and increase Pitocin by 2 mU/min.' },
      { key: 'F', text: 'Place the client flat supine and restrict IV fluids.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'By **VEAL CHOP**: <mark>L = Late decels → P = Placental insufficiency</mark> (hypoxemia/uterine tachysystole/maternal hypotension). Immediate intrauterine resuscitation = **STOP Pitocin + LION** (<mark>Left lateral → IV fluid bolus → Oxygen 10 L NRB → Notify provider</mark>).',
    distractorAudit: {
      A: 'Correct Intrauterine Resuscitation: Unloads vena cava instantly.',
      B: 'Correct Priority: Oxytocin must be shut off immediately whenever late decels appear.',
      C: 'Correct Perfusion & O2 Boost: Maximizes maternal-fetal oxygen delivery.',
      D: 'Correct Escalation: Persistent late decels may require terbutaline or operative birth.',
      E: 'Dangerous Error: Confuses Late with Early decels; raising Pitocin causes fetal hypoxia.',
      F: 'Shock Escalator: Supine position compresses vena cava and cuts placental perfusion.'
    },
    masteryRule: 'Nadir AFTER UC Peak = Late Decel (Placental Insufficiency) → STOP Oxytocin + LION (Left Lateral, IV Fluid, O2 10 L NRB, Notify)!'
  },
  {
    id: 'vis-ob-03',
    domains: ['ob-intrapartum', 'ob-emergencies', 'ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Inspect the <mark>EFM strip above</mark> showing <mark>sharp, abrupt V/W-shaped drops down to 72–76 bpm</mark> occurring inconsistently relative to contractions. What is the etiology and <mark>VERY FIRST bedside action</mark>?',
    cues: 'EFM Variable Decel | <mark>Abrupt Steep V/W Drops (< 30 Sec Onset) → Cord Compression → Reposition Client First!</mark>',
    exhibit: {
      id: 'ex-ob-var',
      type: 'fhr-toco',
      preset: 'variable-decel',
      title: 'EFM Strip Audit C: Abrupt V/W Decelerations (3 cm/min)',
      caption: 'Note steep < 30 sec drop slope and lack of uniform temporal alignment with contractions.'
    },
    rationaleVisualCue: 'Abrupt steep <mark>V/W-shaped FHR plunges (< 30 sec from baseline 138 down to ~74 bpm)</mark> occurring independently of contraction peaks indicate <mark>Variable Decelerations</mark>.',
    options: [
      { key: 'A', text: '<mark>Identify Umbilical Cord Compression and IMMEDIATELY reposition the mother (side-to-side, knee-chest, or Trendelenburg); perform sterile vaginal exam if recurrent/severe to rule out cord prolapse</mark>.' },
      { key: 'B', text: 'Increase Pitocin rate to push the fetus quickly through the pelvis.' },
      { key: 'C', text: 'Inform the client these represent healthy fetal accelerations.' },
      { key: 'D', text: 'Push any protruding umbilical cord forcefully back up into the uterus.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'By **VEAL CHOP**: <mark>V = Variable decels (sharp V/W/U plunges) → C = Cord compression</mark>. <mark>Maternal repositioning (left/right lateral or knee-chest)</mark> takes gravity off the umbilical cord instantly; prepare for <mark>amnioinfusion</mark> (oligohydramnios) or sterile gloved lift if <mark>cord prolapse</mark> is palpated (NEVER push cord back in!).',
    distractorAudit: {
      A: 'Correct First Action: Repositioning immediately relieves mechanical cord pinching.',
      B: 'Hypoxia Escalator: Stronger contractions crush a compressed cord harder.',
      C: 'Opposite Interpretation: Steep drops below 80 bpm are decelerations, not accelerations.',
      D: 'Lethal Cord Vasospasm Trap: Never force a prolapsed cord back into the uterus—hold presenting part UP with gloved hand until OR delivery!'
    },
    masteryRule: 'VEAL CHOP: Abrupt V/W Plunges = Variable Decels (Cord Compression) → Reposition Mother First + Check For Cord Prolapse!'
  },
  {
    id: 'vis-ob-04',
    domains: ['ob-intrapartum', 'ob-emergencies'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Evaluate the <mark>Category III EFM tracing above</mark> recorded at 6 cm dilation (<mark>flat ruler-like baseline around 136 bpm with < 2 bpm fluctuation + shallow late dips</mark>). What does this strip signify?',
    cues: 'Category III Critical EFM | <mark>Absent Baseline Variability (< 2 bpm Flat Line) + Late Decels = Impending Fetal Acidemia!</mark>',
    exhibit: {
      id: 'ex-ob-absent',
      type: 'fhr-toco',
      preset: 'absent-variability',
      title: 'EFM Strip Audit D: Baseline Variability Assessment (3 cm/min)',
      caption: 'Examine peak-to-trough FHR baseline oscillation amplitude closely.'
    },
    rationaleVisualCue: 'The FHR tracing is an almost <mark>flat straight line (< 2 bpm amplitude = Absent Variability)</mark> coupled with subtle post-contraction dips—classic <mark>Category III abnormal pattern</mark>.',
    options: [
      { key: 'A', text: '<mark>Category III Emergency indicating likely fetal acidemia/hypoxia: stop uterotonics immediately, perform full intrauterine resuscitation (LION), notify OB STAT, and prepare for emergent operative/Cesarean delivery</mark>.' },
      { key: 'B', text: 'Reassuring Category I sleeping fetus; encourage ambulation off the monitor.' },
      { key: 'C', text: 'Healthy fetal CNS oxygenation; re-evaluate in 2 hours.' },
      { key: 'D', text: 'Administer IV morphine 10 mg to deepen fetal sleep.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Baseline variability (<mark>moderate 6–25 bpm</mark>) is the single best bedside marker of healthy fetal oxygenation/CNS reserve! <mark>Absent variability (< 2 bpm flat line) paired with late/variable decels or bradycardia = Category III emergency</mark> demanding STAT resuscitation & expedited delivery.',
    distractorAudit: {
      A: 'Correct Category III Emergency Response: Prevents hypoxic brain injury/stillbirth.',
      B: 'Lethal Delay: Normal fetal sleep causes minimal variability temporarily WITHOUT late decels; flat + late dips is never benign.',
      C: 'Opposite Interpretation: Absent variability reflects exhausted fetal autonomic reserve.',
      D: 'Depressant Error: Opioids worsen CNS depression.'
    },
    masteryRule: 'Flat EFM Line (< 2 bpm Absent Variability) + Decels = Category III Fetal Acidemia Alert → Stop Pitocin + LION + STAT Delivery Prep!'
  },
  {
    id: 'vis-ob-05',
    domains: ['ob-intrapartum', 'ob-antepartum'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Review the <mark>20-minute Non-Stress Test / Intrapartum EFM exhibit above</mark>. Analyze the baseline rate, baseline variability amplitude, and upward transient peaks. How should the nurse document this tracing?',
    cues: 'Reassuring Category I | <mark>Baseline ~138 bpm + Moderate Variability (6–25 bpm) + Two 15×15 Accelerations</mark>',
    exhibit: {
      id: 'ex-ob-mod',
      type: 'fhr-toco',
      preset: 'moderate-variability',
      title: 'EFM Strip Audit E: Fetal Well-Being & Variability Check (3 cm/min)',
      caption: 'Assess baseline rate, jagged oscillation amplitude, and upward excursions.'
    },
    rationaleVisualCue: 'Baseline stays inside <mark>110–160 bpm (~138 bpm)</mark> with crisp <mark>6–15 bpm jagged oscillations (moderate variability)</mark> and <mark>two upward accelerations peaking > 15 bpm above baseline</mark>.',
    options: [
      { key: 'A', text: '<mark>Category I / Reactive NST showing reassuring fetal oxygenation, moderate variability, and accelerations ("VEAL CHOP: A = Accelerations = Okay")</mark>.' },
      { key: 'B', text: 'Marked fetal tachycardia requiring IV adenosine.' },
      { key: 'C', text: 'Persistent sinusoidal Category III pattern needing STAT C-section.' },
      { key: 'D', text: 'Severe variable decelerations needing amnioinfusion.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'By **VEAL CHOP**: <mark>A = Accelerations (15 bpm × 15 sec if ≥ 32 wks; 10×10 if < 32 wks) = O (Okay!)</mark>. Paired with baseline <mark>110–160 bpm</mark> and <mark>moderate variability (6–25 bpm)</mark>, this proves intact fetal autonomic oxygenation—simply document reassuring Category I.',
    distractorAudit: {
      A: 'Correct Interpretation: Moderate variability + accelerations prove strong fetal well-being.',
      B: 'Threshold Error: Baseline ~138 bpm is dead-center normal (tachycardia is > 160 bpm for ≥ 10 min).',
      C: 'Pattern Error: Smooth deadly sinusoidal waves lack jagged beat-to-beat variability.',
      D: 'Direction Error: Peaks rise UPWARD (accelerations), not downward dips.'
    },
    masteryRule: 'Baseline 110–160 + Moderate Variability (6–25 bpm) + Accelerations = Reassuring Category I ("O = Okay!")!'
  },

  // ==================== CRITICAL CARE MONITORS, ABG/LABS & BURN CHARTS ====================
  {
    id: 'vis-cc-01',
    domains: ['crit-sepsis-burns', 'crit-hf-shock', 'leadership-predictor'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Examine the <mark>NGN Bedside Hemodynamic Monitor exhibit</mark> for a febrile client with urosepsis (<mark>Lactate 4.4 mmol/L</mark>) unresponsive to a 500 mL saline bolus. Select ALL <mark>Hour-1 Sepsis Bundle priorities</mark> required NOW.',
    cues: 'Septic Shock Monitor | <mark>HR 128 • BP 78/44 (MAP 55 mmHg!) • SpO2 91% • Temp 39.2°C • Lactate 4.4</mark>',
    exhibit: {
      id: 'ex-mon-sepsis',
      type: 'monitor',
      preset: 'shock-sepsis',
      title: 'NGN Bedside Monitor: Severe Hypotension & Tachycardia',
      caption: 'Evaluate MAP (< 65 mmHg), heart rate, oxygenation, and fever/lactate alert.'
    },
    rationaleVisualCue: 'Monitor reveals <mark>MAP 55 mmHg (BP 78/44 — critical below 65 mmHg target!)</mark>, compensatory <mark>HR 128</mark>, <mark>SpO2 91%</mark>, and <mark>Temp 39.2°C / Lactate 4.4 mmol/L</mark>.',
    options: [
      { key: 'A', text: '<mark>Draw two sets of blood cultures FIRST (before antibiotics, without delaying infusion) and administer broad-spectrum IV antibiotics within 1 hour</mark>.' },
      { key: 'B', text: '<mark>Administer rapid isotonic crystalloid resuscitation (30 mL/kg 0.9% NS or LR) to restore intravascular preload</mark>.' },
      { key: 'C', text: '<mark>Initiate titrated IV Norepinephrine (Levophed) if MAP remains < 65 mmHg despite fluid resuscitation</mark>.' },
      { key: 'D', text: '<mark>Apply supplemental oxygen for SpO2 91% and repeat serum lactate within 2–4 hours to track clearance</mark>.' },
      { key: 'E', text: 'Administer IV furosemide 40 mg to reduce HR 128 and BP 78/44.' },
      { key: 'F', text: 'Wait for urine culture sensitivity results (48 hours) before giving first antibiotic dose.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Distributive <mark>septic shock (MAP 55 < 65 mmHg + Lactate > 4)</mark> causes massive vasodilation and capillary leak. Hour-1 Bundle saves lives: <mark>Lactate → Blood Cultures x2 → Broad-Spectrum IV Antibiotics → 30 mL/kg Crystalloids → Norepinephrine titrated for MAP ≥ 65 mmHg</mark>.',
    distractorAudit: {
      A: 'Correct Sepsis Sequence: Cultures before antibiotics maximizes pathogen yield without delaying rescue.',
      B: 'Correct Volume Expansion: Fills vasodilated vascular tank.',
      C: 'Correct First-Line Vasopressor: Norepinephrine restores MAP ≥ 65 mmHg reliably.',
      D: 'Correct Perfusion Tracking: Declining lactate confirms tissue resuscitation.',
      E: 'Fatal Diuretic Trap: Drops preload catastrophically in shock.',
      F: 'Mortality Spike Trap: Every hour of antibiotic delay slashes septic shock survival sharply.'
    },
    masteryRule: 'Sepsis Monitor (MAP < 65 + Tachycardia + Lactate > 2) = Cultures → IV Abx (< 1h) → 30 mL/kg Crystalloids → Norepinephrine (MAP ≥ 65)!'
  },
  {
    id: 'vis-cc-02',
    domains: ['crit-neuro', 'neuro-msk'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspect the <mark>NGN Neuro ICU Monitor exhibit</mark> for a traumatic brain injury client 4 hours post-craniotomy. Identify the specific physiologic syndrome shown and the <mark>priority nursing actions</mark>.',
    cues: 'Cushing Triad Monitor | <mark>HR 48 (Bradycardia!) • BP 192/76 (Widening PP 116 mmHg!) • RR 10 Irregular • ICP 28 mmHg</mark>',
    exhibit: {
      id: 'ex-mon-cushing',
      type: 'monitor',
      preset: 'cushing-icp',
      title: 'NGN Neuro ICU Monitor: Intracranial Pressure & Vitals Audit',
      caption: 'Calculate pulse pressure (SBP - DBP) and compare HR, RR, and ICP against normal thresholds.'
    },
    rationaleVisualCue: 'Monitor displays <mark>BP 192/76 (Widening Pulse Pressure = 116 mmHg)</mark>, <mark>HR 48 bpm (Bradycardia)</mark>, <mark>RR 10 irregular (Bradypnea)</mark>, and <mark>ICP 28 mmHg (Normal < 15)</mark>—diagnostic of <mark>Cushing Triad</mark>.',
    options: [
      { key: 'A', text: '<mark>Recognize Cushing Triad (impending brainstem herniation from ICP 28 mmHg): notify neurosurgery STAT, keep HOB 30° midline neutral, prepare IV mannitol / hypertonic saline, and prevent hypoxia/hypercapnia</mark>.' },
      { key: 'B', text: 'Administer IV labetalol push aggressively to lower BP 192/76 down to 110/70 immediately.' },
      { key: 'C', text: 'Place the head of bed flat at 0° to rest the neck.' },
      { key: 'D', text: 'Perform vigorous chest physiotherapy and prolonged suctioning for 45 seconds.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Normal <mark>ICP is 5–15 mmHg</mark>. When ICP climbs to <mark>28 mmHg</mark>, the dying brainstem reflexively drives SBP up (widening pulse pressure to keep CPP alive), slowing HR (<mark>48 bpm</mark>) and respirations (<mark>10/min</mark>). Aggressive BP lowering drops Cerebral Perfusion Pressure (<mark>CPP = MAP - ICP</mark>) fatally—elevate <mark>HOB 30° neutral + osmotic diuretic (Mannitol) + STAT neurosurgery</mark>!',
    distractorAudit: {
      A: 'Correct Herniation Rescue: Directly relieves intracranial volume while preserving CPP.',
      B: 'Cerebral Ischemia Trap: Slashing compensatory hypertension starves the brain of CPP.',
      C: 'ICP Spike Error: Flat/Trendelenburg impedes jugular venous drainage.',
      D: 'ICP Spike Error: Prolonged suctioning > 10–15 sec raises CO2 and triggers cerebral vasodilation.'
    },
    masteryRule: 'Cushing Triad (Widening Pulse Pressure + Bradycardia + Irregular Respirations + High ICP) = Late Brain Herniation → STAT Neurosurgery, HOB 30° Neutral, Mannitol!'
  },
  {
    id: 'vis-cc-03',
    domains: ['crit-hf-shock', 'crit-cardiac', 'cardiovascular'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Analyze the <mark>NGN Critical Care Monitor exhibit</mark> for a client 2 hours after blunt chest trauma who now has <mark>muffled heart sounds and distended neck veins (JVD)</mark>. Identify this emergency and its <mark>STAT bedside treatment</mark>.',
    cues: 'Beck Triad / Tamponade | <mark>BP 82/64 (Narrow PP 18 mmHg!) • HR 124 • CVP 19 mmHg (High!) + Muffled Heart Sounds</mark>',
    exhibit: {
      id: 'ex-mon-tamp',
      type: 'monitor',
      preset: 'tamponade-beck',
      title: 'NGN Critical Care Monitor: Trauma Hemodynamics',
      caption: 'Calculate pulse pressure (82 - 64 = 18 mmHg) and inspect CVP filling pressure.'
    },
    rationaleVisualCue: 'Monitor reveals <mark>BP 82/64 (narrowing pulse pressure = 18 mmHg!)</mark>, <mark>CVP 19 mmHg (markedly elevated normal 2–8)</mark>, and <mark>HR 124</mark>—completing <mark>Beck Triad</mark> with muffled heart sounds.',
    options: [
      { key: 'A', text: '<mark>Recognize Cardiac Tamponade (Beck Triad: Hypotension + High CVP/JVD + Muffled Heart Sounds): prepare IMMEDIATELY for emergent pericardiocentesis and give supportive IV fluids</mark>.' },
      { key: 'B', text: 'Administer IV furosemide 80 mg push to bring down CVP 19 mmHg.' },
      { key: 'C', text: 'Administer IV nitroglycerin drip for chest pressure.' },
      { key: 'D', text: 'Place the patient in Trendelenburg and monitor Q4H.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Blood/fluid trapped inside the rigid pericardial sac squeezes all heart chambers shut (<mark>narrow pulse pressure 18 mmHg</mark>, backup <mark>CVP 19 mmHg</mark>, <mark>pulsus paradoxus > 10 mmHg</mark>). Diuretics/nitroglycerin drop ventricular filling fatally—only <mark>emergent pericardiocentesis</mark> (or surgical window) decompresses the heart.',
    distractorAudit: {
      A: 'Correct Rescue: Pericardiocentesis immediately restores ventricular filling and cardiac output.',
      B: 'Obstructive Shock Trap: Loop diuretics slash preload further when squeezed chambers need volume.',
      C: 'Fatal Venodilator: Nitroglycerin collapses blood pressure immediately.',
      D: 'Fatal Delay: Tamponade arrests into PEA within minutes without decompression.'
    },
    masteryRule: 'Beck Triad (Hypotension + Narrow Pulse Pressure + High CVP/JVD + Muffled Sounds) = Cardiac Tamponade → STAT Pericardiocentesis!'
  },
  {
    id: 'vis-cc-04',
    domains: ['crit-endocrine', 'endocrine', 'pharm-endocrine'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Review the <mark>EHR Critical Lab Flowsheet exhibit</mark> for a 24-year-old Type 1 diabetic presenting with Kussmaul respirations and fruity breath. Order and select ALL <mark>priority DKA management steps</mark> based on these exact lab values.',
    cues: 'DKA Lab Panel | <mark>pH 7.16 • PaCO2 24 • HCO3- 11 • Glucose 548 mg/dL • K+ 5.6 mEq/L • Gap 26</mark>',
    exhibit: {
      id: 'ex-lab-dka',
      type: 'lab-panel',
      preset: 'dka-panel',
      title: 'EHR Critical Care Flowsheet: Metabolic Crisis Panel',
      caption: 'Examine arterial pH, bicarbonate, glucose, anion gap, and serum potassium.'
    },
    rationaleVisualCue: 'Flowsheet confirms <mark>pH 7.16 + HCO3- 11 (severe metabolic acidosis)</mark>, <mark>PaCO2 24 (Kussmaul respiratory compensation)</mark>, <mark>Glucose 548</mark>, and <mark>initial high K+ 5.6 mEq/L</mark>.',
    options: [
      { key: 'A', text: '<mark>Infuse 0.9% Sodium Chloride (Isotonic Normal Saline) 1 L FIRST to correct severe dehydration before starting insulin</mark>.' },
      { key: 'B', text: '<mark>Start continuous IV REGULAR Insulin drip (0.1 U/kg/hr) AFTER verifying K+ is ≥ 3.3 mEq/L</mark>.' },
      { key: 'C', text: '<mark>Add IV Potassium Chloride (KCl) once urine output is confirmed and serum K+ drops below 5.0–5.2 mEq/L (insulin drives K+ sharply intracellularly!)</mark>.' },
      { key: 'D', text: '<mark>Switch IV fluids to D5-0.45% NS when blood glucose reaches ~200–250 mg/dL to prevent cerebral edema while clearing ketones</mark>.' },
      { key: 'E', text: 'Push IV Regular Insulin 50 units bolus STAT BEFORE starting IV fluids while starting NPH drip.' },
      { key: 'F', text: 'Administer IV sodium bicarbonate 2 ampules routinely for pH 7.16.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'DKA Golden Sequence: (1) <mark>0.9% NS fluid bolus FIRST</mark> restores renal perfusion; (2) <mark>IV Regular Insulin drip</mark> clears anion-gap ketoacidosis; (3) Watch the **Potassium Cliff** — total body K+ is depleted despite <mark>initial 5.6 reading</mark>, so add KCl as K+ drops; (4) <mark>Add D5W when BG hits 200–250 mg/dL</mark> so insulin stays on until anion gap closes!',
    distractorAudit: {
      A: 'Correct Step 1: Volume restoration precedes insulin safely.',
      B: 'Correct Insulin Regimen: Only Regular insulin goes IV.',
      C: 'Correct Electrolyte Shield: Prevents fatal hypokalemia once insulin shifts K+ into cells.',
      D: 'Correct Transition: Keeps ketones clearing without causing hypoglycemia.',
      E: 'Hypokalemic & Osmotic Hazard: Never give NPH IV or slam large insulin boluses before hydration.',
      F: 'Cerebral Edema Hazard: Bicarbonate is avoided in DKA unless pH < 6.9.'
    },
    masteryRule: 'DKA Lab Panel (pH < 7.3 + HCO3- < 15 + Ketones + BG > 250) = Fluids (0.9% NS) FIRST → IV Regular Insulin Drip → Add K+ → Switch to D5W at BG ≤ 250!'
  },
  {
    id: 'vis-cc-05',
    domains: ['fluid-electrolytes', 'gi-hepatic', 'medsurg-final'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Analyze the <mark>EHR ABG & Electrolyte Flowsheet exhibit</mark> for a post-op client with continuous <mark>nasogastric (NG) suctioning for 4 days</mark>. Identify the acid-base disorder and select ALL priority interventions.',
    cues: 'Metabolic Alkalosis Lab | <mark>pH 7.51 (High!) • HCO3- 34 (High!) • PaCO2 46 • K+ 2.9 (Low!) • Cl- 88 (Low!)</mark>',
    exhibit: {
      id: 'ex-lab-alk',
      type: 'lab-panel',
      preset: 'metabolic-alkalosis-ng',
      title: 'EHR Flowsheet: Nasogastric Suctioning ABG & BMP',
      caption: 'Evaluate arterial pH, bicarbonate, potassium, and chloride trends.'
    },
    rationaleVisualCue: '<mark>pH 7.51 (alkalemia)</mark> moves in the same direction as <mark>HCO3- 34 mEq/L</mark> alongside <mark>K+ 2.9 and Cl- 88</mark> from gastric HCl loss = <mark>Hypokalemic Hypochloremic Metabolic Alkalosis</mark>.',
    options: [
      { key: 'A', text: '<mark>Identify Partially Compensated Metabolic Alkalosis caused by continuous loss of gastric hydrochloric acid and potassium</mark>.' },
      { key: 'B', text: '<mark>Monitor telemetry for U waves / ventricular ectopy and administer prescribed IV Potassium Chloride + 0.9% Sodium Chloride</mark>.' },
      { key: 'C', text: '<mark>Verify suction settings (low intermittent for Salem sump) and avoid irrigating NG tubes with plain water</mark>.' },
      { key: 'D', text: 'Administer IV furosemide 40 mg and sodium bicarbonate to balance urine output.' },
      { key: 'E', text: '<mark>Monitor for tetany, paresthesias, and hypoventilation caused by alkalemia and hypokalemia</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'NG suctioning strips gastric <mark>H+, Cl-, and K+</mark>, leaving <mark>pH 7.51, HCO3- 34, K+ 2.9, Cl- 88</mark>. Alkalemia lowers free ionized calcium (risking tetany) while <mark>K+ 2.9</mark> predisposes to flat T waves, U waves, and lethal dysrhythmias—treat with <mark>0.9% NS + KCl replacement</mark>!',
    distractorAudit: {
      A: 'Correct ROME Analysis: Both pH (7.51) and HCO3- (34) rise together = Metabolic Alkalosis.',
      B: 'Correct Cardiac & Electrolyte Rescue: NS + KCl corrects volume, chloride, and K+ 2.9.',
      C: 'Correct GI Safety: Plain water washes out extra electrolytes; always irrigate with 0.9% NS.',
      D: 'Fatal Escalator: Loop diuretics + bicarb worsen alkalosis and hypokalemia.',
      E: 'Correct Cue Monitoring: Neuromuscular excitability and slowed RR compensation occur.'
    },
    masteryRule: 'NG Suctioning / Vomiting = Acid Loss → Metabolic Alkalosis (pH > 7.45, HCO3- > 26, Low K+/Cl-) → Replace 0.9% NS + KCl!'
  },
  {
    id: 'vis-cc-06',
    domains: ['crit-renal', 'renal', 'fluid-electrolytes', 'pharm-high-alert'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Review the <mark>EHR Renal & Electrolyte Flowsheet exhibit</mark> for an oliguric Acute Kidney Injury client now showing <mark>peaked T waves</mark> on telemetry. What is the <mark>VERY FIRST emergency IV medication</mark> to protect the heart?',
    cues: 'CRITICAL Hyperkalemia | <mark>Serum K+ 6.8 mEq/L + Cr 4.9 + Peaked T Waves → IV Calcium Gluconate FIRST!</mark>',
    exhibit: {
      id: 'ex-lab-k68',
      type: 'lab-panel',
      preset: 'hyperkalemia-aki',
      title: 'EHR Critical Chemistry: Oliguric Renal Failure Panel',
      caption: 'Identify the immediate life-threatening electrolyte flag and renal markers.'
    },
    rationaleVisualCue: 'Flowsheet flags <mark>Serum K+ 6.8 mEq/L (CRITICAL HIGH)</mark> alongside <mark>Creatinine 4.9 mg/dL & BUN 64 mg/dL</mark>—explaining peaked T waves and imminent VFib/sine-wave arrest.',
    options: [
      { key: 'A', text: '<mark>Administer IV Calcium Gluconate 10% (1 g slowly over 2–5 min on telemetry) FIRST to stabilize the myocardial cell membrane within 1–3 minutes</mark>.' },
      { key: 'B', text: 'Administer oral sodium zirconium cyclosilicate (Lokelma) alone and recheck K+ tomorrow.' },
      { key: 'C', text: 'Administer IV spironolactone 50 mg to boost renal output.' },
      { key: 'D', text: 'Infuse Lactated Ringer’s 1,000 mL wide open.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Order of Hyperkalemia Rescue (<mark>K+ 6.8 + ECG Peaked T Waves</mark>): (1) **Protect Heart STAT (< 3 min)**: <mark>IV Calcium Gluconate</mark> (does NOT lower K+, stabilizes threshold membrane!); (2) **Shift K+ Intracellularly (15–30 min)**: <mark>IV Regular Insulin 10 U + D50W + Albuterol</mark>; (3) **Eliminate K+**: Loop diuretic (if urine), <mark>Lokelma/Patiromer</mark>, or <mark>Emergent Hemodialysis</mark>!',
    distractorAudit: {
      A: 'Correct Cardiac Shield: Only IV Calcium stops immediate VFib/asystole while insulin+D50W/dialysis are prepared.',
      B: 'Fatal Delay: GI binders take hours and never shield an unstable myocardium.',
      C: 'Potassium-Sparing Hazard: Spironolactone traps MORE potassium!',
      D: 'Potassium-Containing Fluid Error: LR contains 4 mEq/L K+; oliguric AKI risks overload & hyperkalemia.'
    },
    masteryRule: 'K+ > 6.5 With ECG Changes (Peaked T Waves) = IV Calcium Gluconate FIRST (Protects Heart!) → Regular Insulin + D50W → Dialysis!'
  },
  {
    id: 'vis-cc-07',
    domains: ['crit-sepsis-burns', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspect the <mark>shaded Adult Rule of Nines Burn Chart exhibit</mark> for an <mark>80 kg client</mark> rescued 30 minutes ago from a house fire. Calculate total <mark>%TBSA</mark> from the shaded regions and determine the <mark>EXACT hourly Lactated Ringer’s rate for the FIRST 8 hours</mark> using the Parkland Formula.',
    cues: 'Parkland Burn Calculation | <mark>Ant Trunk (18%) + Entire R Arm (9%) + Ant R Leg (9%) = 36% TBSA • 80 kg • 4×80×36</mark>',
    exhibit: {
      id: 'ex-burn-36',
      type: 'burn-chart',
      preset: 'parkland-36',
      title: 'Rule of Nines Burn Assessment: 80 kg Adult Thermal Injury',
      caption: 'Sum ONLY the orange-shaded partial/full-thickness zones on anterior & posterior figures.'
    },
    rationaleVisualCue: 'Shaded burn zones equal <mark>Anterior Trunk (18%) + Anterior/Posterior Right Arm (4.5% + 4.5% = 9%) + Anterior Right Leg (9%) = 36% TBSA</mark>. Parkland: <mark>4 mL × 80 kg × 36 = 11,520 mL / 24h → 5,760 mL in first 8h ÷ 8h = 720 mL/hr</mark>.',
    options: [
      { key: 'A', text: '<mark>36% TBSA — Infuse Lactated Ringer’s at 720 mL/hr for the first 8 hours post-burn</mark>' },
      { key: 'B', text: '36% TBSA — Infuse Lactated Ringer’s at 1,440 mL/hr for the first 8 hours post-burn' },
      { key: 'C', text: '27% TBSA — Infuse Lactated Ringer’s at 540 mL/hr for the first 8 hours post-burn' },
      { key: 'D', text: '45% TBSA — Infuse Lactated Ringer’s at 900 mL/hr for the first 8 hours post-burn' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Calculate TBSA directly from the visual diagram: <mark>18% + 9% + 9% = 36%</mark>. Apply Parkland: <mark>4 mL × 80 kg × 36% = 11,520 mL</mark> total over 24 hours. Half (<mark>5,760 mL</mark>) runs over the FIRST 8 hours starting from the <mark>TIME OF BURN INJURY</mark>: <mark>5,760 ÷ 8 = 720 mL/hr</mark> (titrate to urine output ≥ 30–50 mL/hr).',
    distractorAudit: {
      A: 'Correct Visual TBSA & Parkland Math: 36% TBSA → 5,760 mL first 8h → 720 mL/hr.',
      B: 'Double-Rate Error: Confuses full 24h total divided by 8 instead of giving HALF in first 8 hours.',
      C: 'Omitted Anterior Leg Error: Misses shaded 9% on anterior right leg (18+9 = 27%).',
      D: 'Overcount Error: Counts unshaded head or posterior zones.'
    },
    masteryRule: 'Sum Shaded Rule of Nines Zones → Parkland (4 mL × kg × %TBSA): Give HALF Over First 8 Hr From Time of Burn (Target UOP ≥ 30–50 mL/hr)!'
  },
  {
    id: 'vis-cc-08',
    domains: ['crit-sepsis-burns', 'crit-resp-vent', 'leadership-predictor'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Evaluate the <mark>Adult Rule of Nines Burn Chart exhibit</mark> for a <mark>70 kg client</mark> pulled from an enclosed warehouse explosion (<mark>singed nasal hairs, carbonaceous sputum, hoarse voice</mark>). Calculate total %TBSA AND select the <mark>SINGLE HIGHEST FIRST PRIORITY</mark>.',
    cues: 'Airway Thermal Burn + 45% TBSA | <mark>Head/Neck (9%) + Ant Trunk (18%) + Both Arms (18%) = 45% TBSA • Hoarseness/Soot → INTUBATE STAT!</mark>',
    exhibit: {
      id: 'ex-burn-45',
      type: 'burn-chart',
      preset: 'parkland-45',
      title: 'Rule of Nines Burn Chart: Enclosed Explosion Injury (70 kg)',
      caption: 'Sum shaded head, neck, anterior trunk, and bilateral arm zones while noting facial/airway cues.'
    },
    rationaleVisualCue: 'Shaded zones = <mark>Head & Neck (4.5% + 4.5% = 9%) + Ant Trunk (18%) + Right Arm (9%) + Left Arm (9%) = 45% TBSA</mark>. Facial/neck shading + soot/hoarseness signals imminent glottic edema.',
    options: [
      { key: 'A', text: '<mark>45% TBSA — Prepare IMMEDIATELY for early endotracheal intubation + 100% humidified O2 BEFORE laryngeal edema closes the airway completely</mark>.' },
      { key: 'B', text: '45% TBSA — Apply ice-cold water immersion packs to the chest and face first.' },
      { key: 'C', text: '36% TBSA — Apply silver sulfadiazine cream to both arms before calling airway team.' },
      { key: 'D', text: '54% TBSA — Debride facial blisters immediately with dry gauze.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'By **ABCs**: even though <mark>45% TBSA</mark> requires aggressive Parkland fluid resuscitation (<mark>4 × 70 × 45 = 12,600 mL/24h</mark>), <mark>Head/Neck burn + hoarseness + soot sputum</mark> means laryngeal edema will slam the trachea shut within minutes—secure <mark>early endotracheal intubation FIRST</mark>!',
    distractorAudit: {
      A: 'Correct ABC Priority & TBSA Math: Early intubation prevents fatal airway loss while verifying 45% TBSA.',
      B: 'Hypothermia & Vasoconstriction Trap: Never pack large burns in ice.',
      C: 'TBSA & Delay Error: Misses 9% head/neck zone and delays critical airway rescue.',
      D: 'Miscalculation & Infection Trap: Posterior trunk is unshaded (not 54%), and never rupture/scrub blisters aggressively.'
    },
    masteryRule: 'Head/Neck Burn + Hoarse Voice/Soot = Airway (Early Endotracheal Intubation STAT!) Before Wound Care or Calculations!'
  },

  // ==================== PHASE 3 SHOWCASE: NGN MULTI-TAB & INTERACTIVE HOT-SPOT QUESTIONS ====================
  {
    id: 'vis-ngn-multi-01',
    domains: ['crit-renal', 'renal', 'crit-cardiac', 'cardiovascular', 'fluid-electrolytes', 'medsurg-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Review all three EHR tabs above (<mark>ECG Telemetry Strip</mark>, <mark>Renal Lab Flowsheet</mark>, and <mark>U-100 Regular Insulin Order</mark>) for an oliguric AKI client showing acute membrane instability. Which sequence of interventions MUST the nurse execute <mark>FIRST</mark>?',
    cues: 'NGN 3-Tab Crisis | <mark>ECG: Tall Peaked T Waves + Wide QRS (0.16s) + Lab: K+ 6.8 mEq/L CRITICAL → Protect Heart FIRST!</mark>',
    exhibits: [
      {
        tabLabel: 'ECG Strip',
        id: 'ex-multi-ecg-k',
        type: 'ecg',
        preset: 'hyperkalemia-peaked-t',
        title: 'Lead II Telemetry Strip (25 mm/s): Acute Conduction Audit',
        caption: 'Measure T-wave height/symmetry and QRS duration (> 0.12s) using the caliper tool.'
      },
      {
        tabLabel: 'Lab / ABG Panel',
        id: 'ex-multi-lab-k',
        type: 'lab-panel',
        preset: 'hyperkalemia-aki',
        title: 'EHR Critical Chemistry Flowsheet: Renal & Potassium Panel',
        caption: 'Cross-reference critical potassium and creatinine levels with telemetry findings.'
      },
      {
        tabLabel: 'Medication MAR / Vial',
        id: 'ex-multi-mar-ins',
        type: 'med-syringe',
        preset: 'insulin-regular-14u',
        title: 'MAR Potassium-Shifting Prep: Regular Insulin (U-100)',
        caption: 'Regular insulin shifts K+ intracellularly (given IV with D50W AFTER myocardial stabilization).'
      }
    ],
    rationaleVisualCue: 'Tab 1 (ECG) shows <mark>8.5 mm tall narrow-base peaked T waves & widened QRS (0.16s)</mark>; Tab 2 (Labs) confirms <mark>K+ 6.8 mEq/L CRITICAL HIGH & Cr 4.9</mark>; Tab 3 (MAR) clarifies Regular Insulin shifts K+ secondarily AFTER <mark>IV Calcium Gluconate</mark> stabilizes the cardiac membrane.',
    options: [
      { key: 'A', text: '<mark>Administer IV Calcium Gluconate 10% (1 g slowly over 2–5 min) STAT to stabilize the cardiac membrane FIRST, followed by IV Regular Insulin + D50W (to shift K+) and emergent dialysis</mark>.' },
      { key: 'B', text: 'Inject Regular Insulin 14 units SubQ alone without IV dextrose or calcium gluconate first.' },
      { key: 'C', text: 'Give oral potassium-binding resin alone and re-evaluate serum K+ in 12 hours.' },
      { key: 'D', text: 'Infuse Lactated Ringer’s 1,000 mL bolus to flush out serum creatinine.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Cross-referencing all 3 hospital tabs prevents fatal error: <mark>K+ 6.8 mEq/L</mark> has already poisoned myocardial conduction (<mark>widened QRS 0.16s + peaked T waves</mark>). <mark>IV Calcium Gluconate</mark> restores the cardiac action potential threshold within 1–3 minutes (insulin + D50W shifts K+ over 15–30 minutes without protecting the heart immediately!).',
    distractorAudit: {
      A: 'Correct Multi-Tab Priority: Stabilizes dying cardiac membrane STAT before shifting/eliminating K+.',
      B: 'Hypoglycemia & Cardiac Arrest Trap: SubQ insulin without dextrose causes hypoglycemia and acts too slowly for wide-QRS arrest.',
      C: 'Fatal Delay: GI binders take hours while wide-QRS hyperkalemia progresses rapidly to sine-wave VFib.',
      D: 'Potassium Overload Trap: LR adds extra potassium into oliguric AKI.'
    },
    masteryRule: 'NGN Multi-Tab Hyperkalemia (K+ ≥ 6.5 + Peaked T / Wide QRS) = IV Calcium Gluconate FIRST → IV Regular Insulin + D50W → Dialysis!'
  },
  {
    id: 'vis-hotspot-01',
    domains: ['vital-signs-assessment', 'cardiovascular', 'nursing-process', 'medsurg-final', 'pharm-cv'],
    type: 'hotspot',
    ncjmm: 'Recognize Cues',
    stem: 'Before administering scheduled <mark>Digoxin 0.125 mg IV</mark> to an adult client, the nurse must count the apical heart rate for 1 full minute. <mark>Click directly on the anatomical auscultation site on the chest diagram</mark> corresponding to the <mark>Mitral Valve / Point of Maximal Impulse (PMI)</mark>.',
    cues: 'Apical Pulse Landmark | <mark>5th Left Intercostal Space (5th LICS) at Left Midclavicular Line (MCL)</mark>',
    exhibit: {
      id: 'ex-anat-chest',
      type: 'anatomy',
      preset: 'auscultation-chest',
      title: 'Anterior Thoracic Rib Cage & Auscultation Landmark Map',
      caption: 'Click directly on the anatomical point where the stethoscope diaphragm should be placed for the apical pulse.'
    },
    hotspotTarget: {
      xPct: 60.5,
      yPct: 71.4,
      rPct: 7.5,
      label: '5th Left Intercostal Space (LICS), Left Midclavicular Line — Mitral / Apical PMI'
    },
    rationaleVisualCue: 'Count downward along the patient’s left rib cage (<mark>1st → 2nd → 3rd → 4th → 5th intercostal space between Ribs 5 and 6</mark>) laterally out to the dashed <mark>Left Midclavicular Line (MCL)</mark> — the apical cardiac apex landmark.',
    options: [],
    correctKeys: [],
    pathoRationale: 'Counting apical rate before digoxin/beta-blockers requires placing the stethoscope diaphragm cleanly at the <mark>5th Left Intercostal Space at the Left Midclavicular Line</mark> (cardiac apex / Mitral area), listening a full 60 seconds and holding if adult HR < 60 bpm.',
    distractorAudit: {
      HOTSPOT: '2nd RICS = Aortic; 2nd LICS = Pulmonic; 3rd LICS = Erb’s Point; 4th LICS = Tricuspid; ONLY 5th LICS Left MCL = Mitral / Apical PMI.'
    },
    masteryRule: '"APE To Man": Aortic (2nd RICS), Pulmonic (2nd LICS), Erb’s (3rd LICS), Tricuspid (4th LICS), Mitral/Apical PMI (5th LICS Left MCL)!'
  },
  {
    id: 'vis-hotspot-02',
    domains: ['med-admin-calc', 'safety-restraints', 'pharm-basics', 'foundations-final'],
    type: 'hotspot',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to administer a <mark>2.5 mL deep intramuscular (IM) viscous medication</mark> to an adult client. To avoid injury to the <mark>sciatic nerve and major blood vessels</mark>, <mark>click directly on the safest deep IM target pocket</mark> on the lateral hip diagram.',
    cues: 'Safe Adult IM Landmark | <mark>Ventrogluteal Site = Palm on Greater Trochanter, Index on ASIS, Middle Finger Spread Toward Iliac Crest</mark>',
    exhibit: {
      id: 'ex-anat-vg',
      type: 'anatomy',
      preset: 'ventrogluteal-im',
      title: 'Lateral Hip Ventrogluteal IM Injection Landmarks',
      caption: 'Click inside the safe gluteus medius/minimus triangle clear of the sciatic nerve.'
    },
    hotspotTarget: {
      xPct: 53.9,
      yPct: 46.0,
      rPct: 8.5,
      label: 'Ventrogluteal V-Triangle Safe Deep IM Site'
    },
    rationaleVisualCue: 'The safe <mark>Ventrogluteal V-triangle</mark> lies cleanly above the <mark>Greater Trochanter</mark>, posterior to the <mark>ASIS</mark>, and inferior to the <mark>Iliac Crest</mark> — completely clear of the posterior dashed <mark>Sciatic Nerve</mark>!',
    options: [],
    correctKeys: [],
    pathoRationale: 'The <mark>Ventrogluteal site</mark> targets thick gluteus medius/minimus muscle free of large nerves and blood vessels (holding up to 3 mL safely in adults). Posterior dorsogluteal injections risk devastating <mark>sciatic nerve palsy</mark>.',
    distractorAudit: {
      HOTSPOT: 'Posterior hip risks sciatic nerve injury; clicking Greater Trochanter or ASIS bone is unsafe; target the soft muscle center of the ASIS–Iliac Crest–Trochanter V-triangle.'
    },
    masteryRule: 'Deep Adult IM Injection (> 1–2 mL) = Ventrogluteal Site (Triangle Between Greater Trochanter, ASIS & Iliac Crest — Safe From Sciatic Nerve)!'
  }
];
