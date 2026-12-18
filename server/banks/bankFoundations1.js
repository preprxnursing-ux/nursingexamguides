// Foundations Units 1-5 Question Bank (115 Clinical Scenarios: Nursing Process, Asepsis, Vital Signs/Assessment, Mobility/Skin, Safety/Restraints)
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_FOUNDATIONS_1 = [
  // ==================== DOMAIN 1: nursing-process (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'fn-np-01',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'During change-of-shift handoff on a medical floor, which client should the nurse assess FIRST?',
    cues: 'Shift Triage | Compare <mark>stridor / hypoxia</mark> vs stable findings',
    options: [
      { key: 'A', text: 'A client 6 hours post-thyroidectomy reporting mild throat soreness with SpO2 98% and clear voice.' },
      { key: 'B', text: 'A client with pneumonia who has <mark>new-onset restlessness, RR 30/min, and SpO2 87%</mark> on 2 L nasal cannula.' },
      { key: 'C', text: 'A client with heart failure scheduled for morning furosemide whose weight decreased 1.2 kg since yesterday.' },
      { key: 'D', text: 'A client requesting PRN acetaminophen for a chronic osteoarthritis knee ache rated 5/10.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Acute <mark>restlessness paired with tachypnea (RR 30) and hypoxemia (SpO2 87%)</mark> signals worsening gas exchange and cerebral hypoxia (Airway/Breathing failure), taking absolute priority over stable chronic pain or expected recovery findings.',
    distractorAudit: {
      A: 'Expected Recovery: Mild incisional soreness with intact oxygenation and normal voice shows no airway compression.',
      B: 'Correct Priority: Cerebral restlessness + SpO2 87% requires immediate bedside airway assessment and O2 escalation.',
      C: 'Expected Response: Daily weight loss of 1.2 kg reflects effective diuresis, not decompensation.',
      D: 'Low Acuity: Chronic stable pain waits safely until hypoxic instability is addressed.'
    },
    masteryRule: 'Restlessness + Tachypnea + SpO2 < 90% = Acute Cerebral Hypoxia → Assess & Oxygenate FIRST.'
  },
  {
    id: 'fn-np-02',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A nurse receives objective cues of <mark>BP 84/50 mmHg, HR 126 bpm, cool clammy skin, and urine output 15 mL over the past hour</mark> in a postoperative client. Which nursing phase must occur BEFORE documenting a finalized diagnosis?',
    cues: 'Post-Op <mark>BP 84/50 + HR 126 + UOP 15 mL/hr</mark>',
    options: [
      { key: 'A', text: 'Analyze Cues & Prioritize Hypotheses: Link hypoperfusion findings to potential hypovolemic shock while initiating rapid resuscitation.' },
      { key: 'B', text: 'Routine Evaluation: Wait 4 hours to recalculate shift intake and output totals.' },
      { key: 'C', text: 'Discharge Planning: Schedule outpatient follow-up labs before morning rounds.' },
      { key: 'D', text: 'Long-Term Goal Setting: Ask the client to list three oral hydration preferences.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Under ADPIE and NCJMM, pairing objective shock cues (<mark>SBP < 90, tachycardia, oliguria < 30 mL/hr, cool skin</mark>) requires immediate cue analysis and life-saving action rather than passive delay.',
    distractorAudit: {
      A: 'Correct Step: Integrates abnormal hemodynamic cues into the acute hypovolemia hypothesis to trigger rapid escalation.',
      B: 'Unsafe Delay: Oliguria with hypotension over 4 hours leads to irreversible acute tubular necrosis and shock.',
      C: 'Irrelevant Scope: Client is acutely unstable; discharge education is inappropriate.',
      D: 'Unsafe Alternative: Oral intake cannot correct active post-op hypovolemic shock.'
    },
    masteryRule: 'SBP < 90 + HR > 120 + UOP < 30 mL/hr = Shock Cues → Analyze & Stabilize Immediately.'
  },
  {
    id: 'fn-np-03',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'An assistive personnel (AP/UAP) reports that an assigned client states, "I feel dizzy when I stand up." Which action should the RN take FIRST?',
    cues: 'UAP Report | <mark>Subjective Dizziness on Standing</mark>',
    options: [
      { key: 'A', text: 'Instruct the AP to ambulate the client to the bathroom to test leg strength.' },
      { key: 'B', text: 'Assess the client directly: <mark>measure lying/standing orthostatic vital signs and assist back to bed</mark>.' },
      { key: 'C', text: 'Request a physical therapy consult before checking the client’s vitals.' },
      { key: 'D', text: 'Document the AP’s statement in the progress note and reassess at noon.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'When unstable subjective cues are relayed, the RN must <mark>directly perform assessment</mark> (orthostatic vitals, fall safety) because assessing an unstable or symptomatic client cannot be delegated.',
    distractorAudit: {
      A: 'Unsafe Ambulation: Walking a dizzy client precipitates syncope and head injury.',
      B: 'Correct Priority: Combines fall-prevention safety with direct RN orthostatic hemodynamic assessment.',
      C: 'Premature Consult: Nursing must rule out acute orthostatic hypotension or dehydration first.',
      D: 'Negligent Delay: Leaving an acute dizziness report unassessed risks an immediate fall.'
    },
    masteryRule: 'Never Delegate Unstable Assessment (EAT Rule): RN Personally Assesses Acute Symptomatic Cues First.'
  },
  {
    id: 'fn-np-04',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which outcome statement written in a nursing care plan is correctly formatted as a measurable <mark>SMART</mark> evaluation goal?',
    cues: 'ADPIE Planning Phase | <mark>Measurable Client-Centered Outcome</mark>',
    options: [
      { key: 'A', text: 'The nurse will check the client’s lung sounds and SpO2 every 2 hours.' },
      { key: 'B', text: 'The client will <mark>ambulate 50 feet with a rolling walker maintaining SpO2 ≥ 93% by 1600 today</mark>.' },
      { key: 'C', text: 'The client will understand how to breathe better before going home.' },
      { key: 'D', text: 'Oxygenation status will improve adequately after respiratory medications.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A valid planning outcome must describe the <mark>client’s behavior</mark> (not the nurse’s task) using observable metrics (<mark>50 feet, SpO2 ≥ 93%</mark>) and a clear deadline (<mark>by 1600 today</mark>).',
    distractorAudit: {
      A: 'Nurse Action Trap: Starts with "The nurse will..."—this is an intervention, not a client outcome.',
      B: 'Correct Outcome: Client-focused, specific, measurable, realistic, and time-bound.',
      C: 'Vague Word Trap: "Understand" cannot be objectively observed or measured.',
      D: 'Ambiguous Trap: "Improve adequately" lacks measurable numeric criteria or timeframe.'
    },
    masteryRule: 'Client Goals Always Start With "The Client Will..." + Numeric Metric + Timeframe.'
  },
  {
    id: 'fn-np-05',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which entry in the electronic health record demonstrates legally defensible objective documentation?',
    cues: 'Legal EHR Charting | <mark>Objective Facts vs Opinion</mark>',
    options: [
      { key: 'A', text: 'Client was belligerent and uncooperative during evening medication pass.' },
      { key: 'B', text: 'Client seems depressed about upcoming surgery and refuses to eat properly.' },
      { key: 'C', text: 'Client stated, <mark>"Take those pills away; I am not swallowing them," and pushed water cup aside. Provider notified at 2015</mark>.' },
      { key: 'D', text: 'Wrong antibiotic dose hung by night nurse; incident report completed and placed in chart.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Defensible EHR documentation uses <mark>exact verbatim client quotes</mark>, observed behaviors, timestamps, and provider notification without subjective labels or internal quality-incident references.',
    distractorAudit: {
      A: 'Subjective Bias: "Belligerent and uncooperative" are judgmental opinions rather than observable facts.',
      B: 'Inferred Diagnosis: "Seems depressed" and "eat properly" are non-specific interpretations.',
      C: 'Correct Charting: Factual, behavioral, time-stamped, and preserves client quote.',
      D: 'Legal Trap: NEVER reference or place an internal hospital incident report inside the patient’s medical record.'
    },
    masteryRule: 'Chart Exact Quotes & Measurable Observations; NEVER Document Incident Reports Inside EHR.'
  },
  {
    id: 'fn-np-06',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A stable post-operative medical unit has an RN, an LPN/VN, and an assistive personnel (AP). Which task is most appropriate to delegate to the <mark>LPN/VN</mark>?',
    cues: 'Delegation Scope | <mark>RN vs LPN vs AP</mark>',
    options: [
      { key: 'A', text: 'Completing the initial hospital admission assessment for a newly arrived heart failure client.' },
      { key: 'B', text: 'Administering <mark>subcutaneous enoxaparin and reinforcing taught incentive spirometry</mark> for a stable day-2 post-op client.' },
      { key: 'C', text: 'Infusing an initial IV push dose of furosemide to a client with acute pulmonary edema.' },
      { key: 'D', text: 'Teaching a newly diagnosed diabetic how to perform first-time insulin self-injection.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'LPN/VNs safely care for <mark>stable, predictable clients</mark>, administer oral/SubQ/IM medications, and <mark>reinforce established teaching</mark>, while RN retains EAT (Evaluation, initial/unstable Assessment, initial Teaching, and IV push/titrated drips).',
    distractorAudit: {
      A: 'RN-Only Task: Initial admission comprehensive assessment requires RN judgment.',
      B: 'Correct LPN Scope: Stable client + SubQ medication + reinforcement of prior teaching.',
      C: 'Out of LPN Scope: IV push diuretics in unstable pulmonary edema belong strictly to the RN.',
      D: 'RN-Only Teaching: Initial patient education and return-demonstration competency cannot be delegated to an LPN.'
    },
    masteryRule: 'RN = EAT (Evaluate, Assess unstable/initial, Teach initial) + IV Push; LPN = Stable Meds + Reinforce Teaching.'
  },
  {
    id: 'fn-np-07',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Thirty minutes after administering IV hydromorphone 1 mg for 9/10 abdominal pain, the nurse returns to evaluate outcomes. What finding requires the FIRST priority action?',
    cues: 'Post-Opioid Evaluation | <mark>RR 8/min vs Pain Score</mark>',
    options: [
      { key: 'A', text: 'Pain score decreased from 9/10 to 4/10.' },
      { key: 'B', text: 'Client states they feel mildly sleepy but opens eyes easily to verbal greeting.' },
      { key: 'C', text: '<mark>Respiratory rate 8/min, shallow breathing, and minimal response to sternal rub</mark>.' },
      { key: 'D', text: 'Blood pressure decreased slightly from 138/84 to 124/76 mmHg.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Evaluation identifies opioid-induced respiratory depression (<mark>RR < 12/min + obtundation</mark>), which demands immediate airway stimulation, O2 support, and IV <mark>naloxone</mark> reversal.',
    distractorAudit: {
      A: 'Expected Therapeutic Response: Pain reduction without toxicity.',
      B: 'Mild Sedation: Easily arousable client without hypoventilation is safe to monitor.',
      C: 'Correct Priority: RR 8/min with unresponsiveness is acute respiratory arrest risk.',
      D: 'Safe Normalization: Slight BP drop reflects pain relief rather than shock.'
    },
    masteryRule: 'Evaluation Compares Actual Response Against Safety Ceilings — RR < 12 Post-Opioid = Rescue Priority.'
  },
  {
    id: 'fn-np-08',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A nurse caring for four medical-surgical clients reviews morning vital signs. Which client cue requires immediate bedside reassessment BEFORE continuing med pass?',
    cues: 'Triage Cues | <mark>Compare Acute Neuro vs Chronic Labs</mark>',
    options: [
      { key: 'A', text: 'Client with osteoarthritis reporting morning stiffness rated 4/10.' },
      { key: 'B', text: 'Client with chronic renal failure whose hemoglobin is <mark>9.8 g/dL</mark> (unchanged from admission).' },
      { key: 'C', text: 'Client 12 hours post-hip arthroplasty who is <mark>newly confused and disoriented to person and place</mark>.' },
      { key: 'D', text: 'Client with type 2 diabetes whose fasting blood glucose is 146 mg/dL.' }
    ],
    correctKeys: ['C'],
    pathoRationale: '<mark>Acute onset confusion</mark> postoperatively is a sentinel neurological/hypoxic cue (possible hypoxia, fat embolism, sepsis, or acute stroke) requiring immediate RN assessment.',
    distractorAudit: {
      A: 'Expected Chronic Finding: Morning stiffness is stable osteoarthritis.',
      B: 'Chronic Baseline: Unchanged anemia in CKD is non-emergent.',
      C: 'Correct Priority: New acute mental status change indicates life-threatening physiologic compromise until ruled out.',
      D: 'Mild Hyperglycemia: 146 mg/dL fasting needs routine coverage, not immediate emergency rescue.'
    },
    masteryRule: 'Acute-Onset Confusion = Hypoxia, Sepsis, Hypoglycemia, or Embolism Until Proven Otherwise.'
  },
  {
    id: 'fn-np-09',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'When a client with acute asthma exacerbation displays <mark>absent wheezing over the right lung base with sudden tachypnea and SpO2 84%</mark>, how does the nurse interpret this cue change?',
    cues: 'Asthma Assessment | <mark>Silent Chest + SpO2 84%</mark>',
    options: [
      { key: 'A', text: 'The bronchodilator has successfully opened the small airways.' },
      { key: 'B', text: 'Airflow has critically dropped into a <mark>silent chest (impending respiratory arrest)</mark>.' },
      { key: 'C', text: 'The client is simply fatigued and ready to sleep.' },
      { key: 'D', text: 'The pulse oximeter probe is likely loose due to peripheral warming.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Wheezing requires air movement; disappearance of wheezes with <mark>severe hypoxemia (SpO2 84%) and tachypnea</mark> reflects severe bronchoconstriction stopping air entry ("silent chest").',
    distractorAudit: {
      A: 'Fatal Misinterpretation: Improved wheezing is accompanied by rising SpO2 and easier breathing, not 84% desaturation.',
      B: 'Correct Analysis: Silent chest is an airway emergency preceding respiratory arrest.',
      C: 'Dangerous Trap: Respiratory fatigue in severe hypoxia heralds arrest.',
      D: 'Unsafe Dismissal: Never blame equipment when tachypnea and hypoxia coexist.'
    },
    masteryRule: 'Disappearing Wheezes + Worsening Hypoxia/Tachypnea = Silent Chest Airway Emergency.'
  },
  {
    id: 'fn-np-10',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An RN is assigning tasks to an AP/UAP for four clients. Which client’s <mark>1200 vital signs</mark> can be safely delegated to the AP?',
    cues: 'UAP Delegation | <mark>Predictable Stable vs Unstable</mark>',
    options: [
      { key: 'A', text: 'A client receiving the first 15 minutes of a packed red blood cell transfusion.' },
      { key: 'B', text: 'A client admitted 20 minutes ago from the ED with diabetic ketoacidosis on an insulin drip.' },
      { key: 'C', text: 'A client 3 days post-appendectomy awaiting discharge this afternoon with <mark>stable vitals for 48 hours</mark>.' },
      { key: 'D', text: 'A client whose BP dropped 30 mmHg after receiving IV nitroglycerin.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Routine vital signs for a <mark>stable client approaching discharge</mark> are predictable and safely delegated to UAP, whereas initial transfusion monitoring, acute ICU admissions, and vasoactive titration require RN judgment.',
    distractorAudit: {
      A: 'RN Safety Mandate: First 15 minutes of blood transfusion carry peak hemolytic/anaphylactic risk.',
      B: 'Unstable Admission: New DKA admission on insulin drip requires continuous RN evaluation.',
      C: 'Correct Delegation: 3-day uncomplicated recovery awaiting discharge is stable and predictable.',
      D: 'Unstable Titration: Acute hypotension post-vasodilator demands direct RN intervention.'
    },
    masteryRule: 'Delegate Routine Vitals Only on Stable/Predictable Clients; Never First-15-Min Blood or Active Drip Titration.'
  },
  {
    id: 'fn-np-11',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client scheduled for knee surgery asks the nurse, "Why do I have to sign this paper? The doctor barely said two sentences to me." What is the nurse’s FIRST action?',
    cues: 'Informed Consent | <mark>Client Questions Procedure Risk</mark>',
    options: [
      { key: 'A', text: 'Explain the surgical risks and anesthesia plan thoroughly so the client can sign.' },
      { key: 'B', text: '<mark>Pause signing and notify the surgeon to return and provide full informed explanation</mark>.' },
      { key: 'C', text: 'Sign as witness now and chart that questions were answered at preoperative check-in.' },
      { key: 'D', text: 'Administer preoperative lorazepam 1 mg first to ease the client’s anxiety.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'The performing provider holds legal responsibility for explaining the procedure, risks, benefits, and alternatives; the nurse’s signature only witnesses <mark>voluntary signature and competence</mark>.',
    distractorAudit: {
      A: 'Scope Violation: Nurses reinforce medical teaching but cannot legally obtain primary informed consent for surgery.',
      B: 'Correct Advocacy: Halts witnessing and recalls the surgeon before signing or sedation.',
      C: 'Fraudulent Documentation: Witnessing an uninformed client violates legal/ethical consent standards.',
      D: 'Consent Invalidation: Giving CNS depressants before consent invalidates legal competence.'
    },
    masteryRule: 'Nurse Witnesses Signature/Capacity; Surgeon Explains Risks/Alternatives BEFORE Pre-Op Sedation.'
  },
  {
    id: 'fn-np-12',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which cluster of assessment cues represents <mark>objective data</mark> requiring immediate documentation and clinical escalation?',
    cues: 'Subjective vs Objective | <mark>Measurable Clinical Evidence</mark>',
    options: [
      { key: 'A', text: '"My chest feels heavy like someone is sitting on me," anxiety reported as severe.' },
      { key: 'B', text: 'Client states nausea began after breakfast and feels weak.' },
      { key: 'C', text: '<mark>BP 88/54 mmHg, HR 118 bpm irregular, diaphoresis across forehead, SpO2 89%</mark>.' },
      { key: 'D', text: 'Family states client has seemed tired for two weeks at home.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Objective data are <mark>measurable, observable findings</mark> obtained via vital signs, physical exam, or diagnostic results (<mark>BP 88/54, HR 118 irregular, diaphoresis, SpO2 89%</mark>), as opposed to reported symptoms.',
    distractorAudit: {
      A: 'Subjective Data: Patient-stated discomfort and anxiety cannot be independently measured.',
      B: 'Subjective Data: Self-reported nausea and weakness are symptoms.',
      C: 'Correct Objective Cluster: Directly measurable vital signs and visible diaphoresis.',
      D: 'Secondary Subjective History: Family report is historical subjective context.'
    },
    masteryRule: 'Subjective = Client Quotes/Symptoms ("I feel..."); Objective = Measured Vitals, Labs & Physical Observations.'
  },
  {
    id: 'fn-np-13',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A nurse calls a healthcare provider using SBAR about a client whose <mark>postoperative surgical drain filled 280 mL of bright red blood in 1 hour and BP fell to 88/56 mmHg</mark>. Which item belongs under the <mark>R (Recommendation)</mark> step?',
    cues: 'SBAR Handoff | <mark>280 mL Red Blood/hr + BP 88/56</mark>',
    options: [
      { key: 'A', text: 'Client had a total abdominal hysterectomy 4 hours ago for uterine fibroids.' },
      { key: 'B', text: 'Baseline BP 2 hours ago was 122/74 mmHg and hemoglobin pre-op was 12.1 g/dL.' },
      { key: 'C', text: 'Surgical site dressing is saturated with 280 mL bright blood in the JP bulb.' },
      { key: 'D', text: '<mark>"I recommend evaluating the client immediately at bedside and ordering STAT hemoglobin, type/cross, and IV fluid bolus."</mark>' }
    ],
    correctKeys: ['D'],
    pathoRationale: 'In SBAR, <mark>R (Recommendation)</mark> states the explicit, timely clinical action requested from the provider (<mark>bedside evaluation, STAT labs, fluid resuscitation</mark>), following Situation, Background, and Assessment.',
    distractorAudit: {
      A: 'Background (B): Surgical procedure history belongs to Background.',
      B: 'Background/Baseline: Pre-op hemoglobin and prior BP provide clinical context.',
      C: 'Assessment (A): Current JP drain volume and dressing cues are clinical assessment findings.',
      D: 'Correct Recommendation (R): Clear, urgent action request for immediate hemorrhage management.'
    },
    masteryRule: 'SBAR: S = Acute Event, B = Relevant Context/Baseline, A = Objective Vitals/Conclusion, R = Explicit Orders Requested.'
  },
  {
    id: 'fn-np-14',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Using Maslow’s Hierarchy of Needs combined with clinical safety, which nursing concern is prioritized FIRST for a client admitted with <mark>alcohol intoxication, BP 108/68, RR 11/min, and loud snoring respirations while supine</mark>?',
    cues: 'Maslow & ABCs | <mark>Loud Snoring Supine + Intoxication</mark>',
    options: [
      { key: 'A', text: 'Disturbed sleep pattern related to frequent vital sign monitoring.' },
      { key: 'B', text: '<mark>Ineffective airway clearance / aspiration risk from tongue relaxation and CNS depression</mark>.' },
      { key: 'C', text: 'Deficient knowledge regarding community alcohol cessation support groups.' },
      { key: 'D', text: 'Powerlessness related to unexpected hospital admission.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Loud snoring in an intoxicated supine client</mark> indicates partial upper airway obstruction by the tongue and high aspiration risk; airway protection always supersedes psychosocial or teaching needs.',
    distractorAudit: {
      A: 'Safety Over Comfort: Airway monitoring overrides uninterrupted sleep.',
      B: 'Correct Priority: Immediate physiological ABC threat requiring lateral recovery positioning and airway clearance.',
      C: 'Premature Teaching: Intoxicated clients cannot retain cessation counseling.',
      D: 'Psychosocial Tier: Self-esteem/coping needs wait until airway is secured.'
    },
    masteryRule: 'Snoring/Gurgling in Obtunded Clients = Tongue/Secretion Airway Obstruction → Recovery Side-Lying Position First.'
  },
  {
    id: 'fn-np-15',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During medication reconciliation on admission, a client states they take "a little white heart pill" every morning but forgot the bottle at home. What is the nurse’s safest action?',
    cues: 'Admission Med Rec | <mark>Unknown Cardiac Medication</mark>',
    options: [
      { key: 'A', text: 'Assume the medication is metoprolol and hold morning doses until afternoon.' },
      { key: 'B', text: '<mark>Contact the client’s outpatient pharmacy or caregiver to verify the exact drug name, dose, and last administration time</mark>.' },
      { key: 'C', text: 'Document "takes unknown heart pill" and administer hospital stock aspirin.' },
      { key: 'D', text: 'Tell the client not to worry because cardiologists always reorder hospital equivalents.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Accurate medication reconciliation requires <mark>two-source verification (outpatient pharmacy / family / previous EHR)</mark> before holding or ordering high-alert cardiac therapy.',
    distractorAudit: {
      A: 'Dangerous Assumption: Assuming digoxin vs beta-blocker vs warfarin risks fatal dosing errors.',
      B: 'Correct Verification: Pharmacy records confirm exact drug strength, regimen, and refill adherence.',
      C: 'Unauthorized Order: Administering unprescribed aspirin violates medication rights.',
      D: 'Omission Trap: Providers rely on accurate admission nursing reconciliation to write safe orders.'
    },
    masteryRule: 'Unclear Home Med List = Verify Directly With Outpatient Pharmacy or Prescription Bottles Immediately.'
  },
  {
    id: 'fn-np-16',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which client on a general surgical unit demonstrates a need for the RN to choose <mark>"Assess Further"</mark> BEFORE notifying the surgeon?',
    cues: 'When Assessment Precedes Notification | <mark>Incomplete Clinical Data</mark>',
    options: [
      { key: 'A', text: 'A client experiencing sudden inspiratory stridor and SpO2 81% post-neck dissection.' },
      { key: 'B', text: 'An AP reports a client "feels warm," and <mark>no current temperature, HR, or wound check</mark> has been measured yet.' },
      { key: 'C', text: 'A client has 350 mL fresh blood on abdominal binder with BP 78/44 and HR 132.' },
      { key: 'D', text: 'A client’s abdominal incision suddenly opens with bowel loops protruding onto the bed.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Notice the difference: A, C, and D provide emergency airway/hemorrhage/evisceration cues demanding immediate action, whereas <mark>"feels warm" without measured vital signs or site inspection</mark> lacks objective assessment data needed for a safe SBAR call.',
    distractorAudit: {
      A: 'Action Already Required: Stridor + SpO2 81% requires immediate airway stabilization, not delayed data gathering.',
      B: 'Correct Cue Gap: Gather objective temp, pulse, BP, and wound check first before calling the surgeon.',
      C: 'Action First: Hypovolemic shock requires urgent resuscitation + rapid call.',
      D: 'Action First: Evisceration requires immediate sterile NS-moistened dressings and supine/knees-flexed position.'
    },
    masteryRule: 'Act Immediately When Emergency Vitals Exist; Assess Objective Data First When Only Vague Subjective Cues Appear.'
  },
  {
    id: 'fn-np-17',
    domains: ['nursing-process'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'An older adult client tells the nurse, "I do not want the physical therapy session today; my leg aches too much." Which nursing response reflects ethical autonomy and therapeutic judgment?',
    cues: 'Client Refusal | <mark>Autonomy + Pain Assessment</mark>',
    options: [
      { key: 'A', text: '"You have to go to physical therapy or your doctor will discharge you."' },
      { key: 'B', text: '<mark>"You have the right to decline; let’s assess your leg pain right now and review if timing analgesia helps later."</mark>' },
      { key: 'C', text: 'Leave the room immediately without assessing the leg and chart "Refused care."' },
      { key: 'D', text: 'Ask the UAP to transfer the client to the wheelchair anyway to prevent DVT.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Competent adults retain the ethical right of <mark>autonomy (refusal)</mark>, while the RN must still investigate <mark>why</mark> acute leg pain worsened (rule out DVT/compartment/infection) and support comfort.',
    distractorAudit: {
      A: 'Coercion Violation: Threatening abandonment breaches patient autonomy and therapeutic trust.',
      B: 'Correct Balance: Respects autonomy while performing necessary clinical pain/DVT evaluation.',
      C: 'Incomplete Care: Simply charting refusal misses potential post-op vascular or pain emergencies.',
      D: 'Battery Risk: Forcing physical care against competent refusal constitutes battery.'
    },
    masteryRule: 'Respect Patient Refusal (Autonomy), Assess Underlying Physical Cause/DVT, and Educate Gently.'
  },
  {
    id: 'fn-np-18',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which tasks are strictly reserved for the <mark>Registered Nurse (RN)</mark> and CANNOT be delegated to an LPN/VN or AP? (Select all that apply.)',
    cues: 'RN Legal Scope | <mark>EAT + Unstable + Blood + IV Push</mark>',
    options: [
      { key: 'A', text: 'Formulating the initial nursing diagnoses and individualized plan of care on admission.' },
      { key: 'B', text: 'Obtaining routine oral temperature and pulse oximetry on a stable client awaiting discharge.' },
      { key: 'C', text: 'Administering initial IV push morphine sulfate and assessing 15-minute respiratory stability.' },
      { key: 'D', text: 'Providing initial comprehensive discharge teaching for new home warfarin therapy.' },
      { key: 'E', text: 'Evaluating whether a client with chest pain achieved pain relief after sublingual nitroglycerin.' }
    ],
    correctKeys: ['A', 'C', 'D', 'E'],
    pathoRationale: 'Under NCJMM and state Nurse Practice Acts, the RN retains <mark>EAT</mark> (Evaluation, initial/unstable Assessment, initial Teaching) plus <mark>IV push medications and care-plan creation</mark>.',
    distractorAudit: {
      A: 'Correct RN Only: Admission planning and nursing diagnosis belong solely to the RN.',
      B: 'Safe UAP Delegation: Routine vitals on a stable pre-discharge client do not require nursing licensure.',
      C: 'Correct RN Only: IV push high-alert opioids and respiratory instability monitoring require RN expertise.',
      D: 'Correct RN Only: Initial teaching on high-alert anticoagulants (warfarin INR/bleeding signs) cannot be delegated.',
      E: 'Correct RN Only: Evaluating acute chest pain resolution after vasodilators is unstable outcome evaluation.'
    },
    masteryRule: 'RN Only = Care Plan + Initial Teaching + Unstable Evaluation + IV Push/Blood Initiation.'
  },
  {
    id: 'fn-np-19',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'During bedside prioritization rounds, which clients require <mark>immediate assessment</mark> before routine stable care? (Select all that apply.)',
    cues: 'High-Priority Cue Recognition | <mark>ABCs & Acute Neuro</mark>',
    options: [
      { key: 'A', text: 'Post-op abdominal client with <mark>absent bowel sounds on day 1</mark> after general anesthesia.' },
      { key: 'B', text: 'Client with <mark>inspiratory stridor and drooling</mark> 2 hours after extubation.' },
      { key: 'C', text: 'Client receiving IV potassium infusion who reports <mark>new numbness around the lips and palpitations</mark>.' },
      { key: 'D', text: 'Client with heart failure showing <mark>new pink frothy sputum and SpO2 85%</mark>.' },
      { key: 'E', text: 'Client requesting assistance brushing teeth before morning visitor arrival.' }
    ],
    correctKeys: ['B', 'C', 'D'],
    pathoRationale: '<mark>Stridor</mark> (upper airway edema), <mark>perioral paresthesia/palpitations on K+ infusion</mark> (hyperkalemic dysrhythmia/neuromuscular cue), and <mark>pink frothy sputum with SpO2 85%</mark> (flash pulmonary edema) are immediate threats to airway, gas exchange, and circulation.',
    distractorAudit: {
      A: 'Expected Recovery: Hypoactive or absent bowel sounds 24h post-general anesthesia are expected.',
      B: 'Correct Priority: Post-extubation laryngeal edema threatens acute complete airway obstruction.',
      C: 'Correct Priority: Neurological paresthesia + palpitations during K+ infusion signals cardiac rhythm emergency.',
      D: 'Correct Priority: Flash pulmonary edema causes severe hypoxic respiratory failure.',
      E: 'Routine Hygiene: Basic ADLs safely wait behind acute cardiopulmonary deterioration.'
    },
    masteryRule: 'Stridor, Arrhythmia Cues During K+, and Pink Frothy Sputum Always Trigger Immediate Rescue.'
  },
  {
    id: 'fn-np-20',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to witness informed consent for a diagnostic colonoscopy. Which criteria must be verified for the consent to be legally valid? (Select all that apply.)',
    cues: 'Legal Informed Consent Elements | <mark>Competence + Provider Disclosure</mark>',
    options: [
      { key: 'A', text: 'The client has NOT yet received preoperative opioid or benzodiazepine sedation.' },
      { key: 'B', text: 'The client can verbalize in their own words the purpose, risks, and alternatives explained by the provider.' },
      { key: 'C', text: 'The bedside nurse personally explained the physician’s procedural complication rates.' },
      { key: 'D', text: 'The client signs voluntarily without pressure from family or medical staff.' },
      { key: 'E', text: 'If English is limited, a certified medical interpreter is used rather than a minor child.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Valid consent requires <mark>decisional capacity (no sedation), verified provider disclosure, voluntariness, and professional medical interpretation</mark> when language barriers exist.',
    distractorAudit: {
      A: 'Correct Mandate: Sedated clients lack legal cognitive competence to consent.',
      B: 'Correct Check: Client teach-back confirms comprehension after provider disclosure.',
      C: 'Scope Violation: Risk/alternative disclosure is the performing provider’s non-delegable duty.',
      D: 'Correct Mandate: Freedom from coercion is an essential legal criterion.',
      E: 'Correct Standard: Qualified medical interpreters preserve accuracy and confidentiality; minors must never translate clinical consent.'
    },
    masteryRule: 'Valid Consent = Alert/Unsedated + Provider Explained + Voluntary + Certified Medical Interpreter.'
  },
  {
    id: 'fn-np-21',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which actions reflect proper use of the <mark>Nursing Process Evaluation phase</mark> after administering IV furosemide 40 mg to a client with fluid volume overload? (Select all that apply.)',
    cues: 'Evaluation Phase | <mark>Therapeutic Response vs Adverse Effect</mark>',
    options: [
      { key: 'A', text: 'Measuring hourly urine output and checking for output ≥ 30 mL/hr or rising diuresis.' },
      { key: 'B', text: 'Auscultating lung bases for clearing of prior bilateral crackles.' },
      { key: 'C', text: 'Reviewing serum potassium results to identify drug-induced <mark>hypokalemia (< 3.5 mEq/L)</mark>.' },
      { key: 'D', text: 'Setting a diagnosis of Excess Fluid Volume prior to looking at intake and output.' },
      { key: 'E', text: 'Measuring blood pressure to detect excessive diuretic-induced hypotension.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Evaluation measures both <mark>desired therapeutic clearance</mark> (increased urine output, clearer lungs) and <mark>safety complications</mark> (hypokalemia, hypotension) to decide whether the plan succeeds or needs revision.',
    distractorAudit: {
      A: 'Correct Evaluation: Quantifies renal diuretic effectiveness directly.',
      B: 'Correct Evaluation: Verifies alveolar fluid mobilization and improved gas exchange.',
      C: 'Correct Safety Audit: Loop diuretics waste K+ rapidly.',
      D: 'Wrong Phase: Formulating nursing diagnoses occurs before intervention, not after.',
      E: 'Correct Safety Audit: Excessive intravascular volume depletion drops BP.'
    },
    masteryRule: 'Evaluation Checks Both Side of the Coin: Desired Clinical Improvement + Adverse Drug Safety Markers.'
  },
  {
    id: 'fn-np-22',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which nursing behaviors violate legal and ethical EHR documentation standards? (Select all that apply.)',
    cues: 'EHR Legal Compliance | <mark>Audit Prohibited Charting Habits</mark>',
    options: [
      { key: 'A', text: 'Pre-charting routine 1200 vital signs at 1115 before assessing the client.' },
      { key: 'B', text: 'Writing a late entry clearly labeled "Late Entry for 0830 Assessment — entered 1015."' },
      { key: 'C', text: 'Sharing an EHR login password temporarily with a floating agency nurse during shift rush.' },
      { key: 'D', text: 'Charting "Incident report filed after fall" in the narrative nursing note.' },
      { key: 'E', text: 'Recording objective wound drainage measurements in centimeters and milliliters.' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pathoRationale: 'Falsifying timestamps by <mark>pre-charting</mark>, <mark>sharing HIPAA credentials</mark>, and <mark>exposing confidential risk-management incident reports inside the medical record</mark> constitute severe legal violations.',
    distractorAudit: {
      A: 'Illegal Falsification: Never chart assessments or medications before actually performing them.',
      B: 'Legal Standard: Properly labeled chronological late entries are legally acceptable.',
      C: 'HIPAA & Fraud Breach: Electronic signatures must reflect only the logged-in clinician.',
      D: 'Liability Trap: Incident reports belong strictly to confidential quality/risk channels, never the client chart.',
      E: 'Correct Documentation: Objective dimensions and drainage volume meet best practice.'
    },
    masteryRule: 'Never Pre-Chart, Never Share Passwords, and Never Mention Incident Reports in Client EHR Notes.'
  },
  {
    id: 'fn-np-23',
    domains: ['nursing-process'],
    type: 'sata',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which principles accurately govern clinical prioritization on NCJMM-style proctored sitting exams? (Select all that apply.)',
    cues: 'NCJMM Triage Rules | <mark>Acute vs Chronic • Actual vs Risk</mark>',
    options: [
      { key: 'A', text: 'Acute physiological deterioration supersedes chronic stable diagnoses.' },
      { key: 'B', text: 'Potential risk nursing diagnoses take priority over active hemorrhage or airway obstruction.' },
      { key: 'C', text: 'Unstable abnormal vitals take priority over client teaching or routine hygiene.' },
      { key: 'D', text: 'When a stem gives complete emergency cues, immediate bedside action beats "document and monitor."' },
      { key: 'E', text: 'Systemic complications (shock, hypoxia) override localized discomfort.' }
    ],
    correctKeys: ['A', 'C', 'D', 'E'],
    pathoRationale: 'Clinical prioritization follows <mark>ABCs, acute-over-chronic, actual-over-risk, systemic-over-local, and active intervention</mark> once critical instability cues are established.',
    distractorAudit: {
      A: 'Correct Rule: Sudden new instability always outranks long-standing controlled illness.',
      B: 'Reversed Logic: Actual present physiological threats always supersede theoretical "Risk for..." problems.',
      C: 'Correct Rule: Survival physiology precedes education and ADLs.',
      D: 'Correct Rule: Passive monitoring during acute hypoxia or shock is unsafe failure to rescue.',
      E: 'Correct Rule: Life-threatening systemic perfusion/oxygen threats come first.'
    },
    masteryRule: 'Prioritize: ABCs > Acute > Actual > Systemic > Action Over Passive Monitoring.'
  },

  // ==================== DOMAIN 2: asepsis-infection (17 Single + 4 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'fn-as-01',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client admitted with confirmed <mark>active pulmonary tuberculosis (TB)</mark> requires an emergency portable CT scan in the radiology department. Which action is mandatory before transport?',
    cues: 'Airborne TB Transport | <mark>Client Mask vs Nurse N95</mark>',
    options: [
      { key: 'A', text: 'Place a fitted N95 particulate respirator on the client and surgical mask on transport staff.' },
      { key: 'B', text: 'Place a <mark>standard surgical mask on the client</mark> while staff wear N95 respirators during transport.' },
      { key: 'C', text: 'Transport the client with only a nasal cannula since airborne droplets evaporate within 3 feet.' },
      { key: 'D', text: 'Delay imaging indefinitely until 6 weeks of RIPE therapy are completed.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clients under <mark>Airborne precautions (TB, Measles, Varicella)</mark> wear a <mark>surgical mask</mark> outside their negative-pressure AIIR room to contain expelled droplet nuclei, while staff wear fit-tested <mark>N95 respirators</mark>.',
    distractorAudit: {
      A: 'Reversed Roles: N95 fit-testing applies to healthcare workers; poorly fitted N95s on breathless clients increase resistance unnecessarily when a surgical mask suffices for source control.',
      B: 'Correct Transport Protocol: Client wears surgical mask for source control; staff wear fit-tested N95s.',
      C: 'Fatal Exposure: TB droplet nuclei (<5 microns) stay suspended in corridor air currents.',
      D: 'Harmful Delay: Emergency imaging proceeds with proper transmission controls.'
    },
    masteryRule: 'Airborne Transport: Surgical Mask on Client (Source Control) + Fit-Tested N95 on Staff.'
  },
  {
    id: 'fn-as-02',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When exiting the airborne isolation room of a client with <mark>measles (rubeola)</mark>, in what exact order should the nurse remove PPE?',
    cues: 'Airborne Doffing Sequence | <mark>Inside Room vs Outside Closed Door</mark>',
    options: [
      { key: 'A', text: 'Remove N95 inside room → Gloves → Gown → Face shield → Hand hygiene.' },
      { key: 'B', text: 'Inside room: <mark>Gloves → Goggles/Face shield → Gown</mark>; Exit and close door; Outside room: <mark>N95 respirator → Hand hygiene</mark>.' },
      { key: 'C', text: 'Remove Gown → Gloves → N95 inside room → Exit → Hand hygiene.' },
      { key: 'D', text: 'Keep gloves on until outside the door to handle clean doorknob safely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Doffing removes the <mark>most contaminated item first (gloves)</mark>, protects eyes before untying the gown, and keeps the <mark>N95 respirator sealed until outside the closed negative-pressure door</mark>.',
    distractorAudit: {
      A: 'Exposure Error: Removing the N95 inside an airborne room allows inhalation of measles aerosols.',
      B: 'Correct Sequence: Gloves → Eye protection → Gown (inside); N95 removed by straps outside closed door + hand hygiene.',
      C: 'Wrong Order & Exposure: Pulling dirty gloves over a gown spreads pathogens, and removing N95 inside exposes lungs.',
      D: 'Contamination Hazard: Wearing dirty patient gloves into the hallway contaminates corridor surfaces.'
    },
    masteryRule: 'Doffing: Gloves → Goggles → Gown (Inside) → Close Door → N95 → Hand Hygiene.'
  },
  {
    id: 'fn-as-03',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client receiving chemotherapy for acute myeloid leukemia has an <mark>absolute neutrophil count (ANC) of 320/mm³</mark> and develops a temperature of <mark>38.2°C (100.8°F)</mark>. What is the priority nursing action?',
    cues: 'Chemotherapy Neutropenia | <mark>ANC 320 + Temp 38.2°C (100.8°F)</mark>',
    options: [
      { key: 'A', text: 'Administer oral acetaminophen 650 mg and recheck temperature in 4 hours.' },
      { key: 'B', text: '<mark>Notify the provider STAT, obtain two sets of peripheral/central blood cultures, and initiate broad-spectrum IV antibiotics</mark>.' },
      { key: 'C', text: 'Obtain a rectal temperature to confirm core accuracy before calling.' },
      { key: 'D', text: 'Wait for a second elevated fever ≥ 39.0°C (102.2°F) to avoid unnecessary antibiotic resistance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Neutropenic clients (<mark>ANC < 500/mm³</mark>) cannot mount pus or normal inflammatory signs; a <mark>single fever ≥ 38.0°C (100.4°F)</mark> is febrile neutropenia requiring emergency cultures and empiric IV antibiotics within 1 hour.',
    distractorAudit: {
      A: 'Masking Sepsis Trap: Antipyretics alone allow fulminant septic shock to progress.',
      B: 'Correct Sepsis Rescue: Cultures followed immediately by empiric IV antimicrobial coverage saves lives.',
      C: 'Contraindicated Trauma: Rectal thermometers risk mucosal tears and lethal gram-negative translocation in neutropenia.',
      D: 'Fatal Delay: Neutropenic sepsis often never reaches 39°C before hypotensive collapse.'
    },
    masteryRule: 'Neutropenia (ANC < 500) + Temp ≥ 38.0°C (100.4°F) = Oncologic Sepsis Emergency (Blood Cultures + IV Abx STAT; NO Rectal Temps).'
  },
  {
    id: 'fn-as-04',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which infection-control observation during urinary catheter (Foley) maintenance requires <mark>immediate correction</mark> to prevent CAUTI?',
    cues: 'CAUTI Prevention | <mark>Closed Gravity Drainage Rules</mark>',
    options: [
      { key: 'A', text: 'The drainage bag is clipped to the lower bed frame below bladder level.' },
      { key: 'B', text: 'An assistive personnel <mark>places the full Foley drainage bag on the client’s abdomen during wheelchair transfer</mark>.' },
      { key: 'C', text: 'The nurse scrubs the sample port with alcohol for 15 seconds before drawing a sterile urine specimen.' },
      { key: 'D', text: 'Tubing is coiled flat on the mattress with no dependent loops.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Raising the Foley bag <mark>above the level of the bladder</mark> causes backward reflux of stagnant bacteria-laden urine directly into the bladder, triggering pyelonephritis and urosepsis.',
    distractorAudit: {
      A: 'Correct Standard: Hanging on non-movable bed frame keeps bag below bladder even when rails move.',
      B: 'Correct Error Identified: Bag on abdomen/lap above bladder level causes immediate retrograde urine reflux.',
      C: 'Correct Asepsis: Port scrubbing maintains closed-system sterility.',
      D: 'Correct Practice: Eliminating dependent loops prevents stagnant pooling.'
    },
    masteryRule: 'Foley Bag Always Stays Below Bladder Level on Non-Movable Frame (Never Side Rail or Lap).'
  },
  {
    id: 'fn-as-05',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While setting up a sterile dressing field for a central venous line change, the nurse notices a small <mark>water droplet spilled from a saline bottle onto the corner of the cloth drape</mark>. What should the nurse do?',
    cues: 'Sterile Field Integrity | <mark>Moisture Strike-Through on Cloth Drape</mark>',
    options: [
      { key: 'A', text: 'Avoid touching the outer 2 inches around the wet corner and continue placing sterile gauze in the center.' },
      { key: 'B', text: 'Cover the wet area with a dry sterile 4x4 pad to restore the barrier.' },
      { key: 'C', text: '<mark>Discard the entire sterile field and open a completely new sterile tray with fresh sterile gloves</mark>.' },
      { key: 'D', text: 'Wait 5 minutes for the sterile saline droplet to evaporate completely.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Moisture on a permeable cloth or paper sterile barrier creates <mark>strike-through capillary wicking</mark>, pulling unsterile microorganisms upward from the table surface and contaminating the entire field.',
    distractorAudit: {
      A: 'Sepsis Trap: Moisture spreads microorganisms rapidly via capillary action beyond 2 inches.',
      B: 'Invalid Patch: Placing dry gauze over wet strike-through wicks contamination upward into the new pad too.',
      C: 'Correct Sterile Standard: Wet = contaminated → discard everything and restart.',
      D: 'Contamination Remains: Evaporation leaves transferred microbes across the drape.'
    },
    masteryRule: 'Sterile + Wet Permeable Surface = Contaminated (Strike-Through) → Discard Entire Field & Restart.'
  },
  {
    id: 'fn-as-06',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client has profuse watery diarrhea testing positive for <mark>Clostridioides difficile (C. difficile)</mark>. Which staff behavior breaks transmission precautions?',
    cues: 'C. diff Enteric Isolation | <mark>Spore Resistance to Alcohol Gel</mark>',
    options: [
      { key: 'A', text: 'Using dedicated disposable stethoscope and blood pressure cuff left inside the room.' },
      { key: 'B', text: 'Cleaning surfaces daily with EPA-approved sodium hypochlorite (bleach) wipes.' },
      { key: 'C', text: 'Applying <mark>60% alcohol-based hand sanitizer gel alone</mark> upon exiting the room without soap-and-water washing.' },
      { key: 'D', text: 'Donning clean gown and gloves prior to entering the client’s room.' }
    ],
    correctKeys: ['C'],
    pathoRationale: '<mark>C. difficile bacterial spores</mark> are impervious to alcohol hand rubs; physical friction and running water using <mark>soap and water</mark> are mandatory to remove spores from hands.',
    distractorAudit: {
      A: 'Correct Precaution: Dedicated equipment stops cross-room vector spread.',
      B: 'Correct Precaution: Sporicidal bleach solutions destroy C. diff spores.',
      C: 'Correct Breach Identified: Alcohol gel fails against bacterial spores; mechanical soap-and-water scrubbing is mandatory.',
      D: 'Correct Precaution: Gown + gloves block contact transmission.'
    },
    masteryRule: 'C. diff / Norovirus = Contact Precautions + Bleach Wipes + MANDATORY Soap & Water Handwashing.'
  },
  {
    id: 'fn-as-07',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Four hospitalized clients require isolation room placement. Only one negative-pressure Airborne Infection Isolation Room (AIIR) and one private room are left. Which client MUST receive the <mark>negative-pressure AIIR</mark>?',
    cues: 'Bed Allocation | <mark>Airborne vs Droplet vs Neutropenic</mark>',
    options: [
      { key: 'A', text: 'A client with suspected <mark>Neisseria meningitidis meningitis</mark>.' },
      { key: 'B', text: 'A client presenting with <mark>cough, night sweats, hemoptysis, and right upper lobe cavitary infiltrate (suspected TB)</mark>.' },
      { key: 'C', text: 'A client with <mark>severe neutropenia (ANC 250/mm³)</mark> post-bone marrow transplant.' },
      { key: 'D', text: 'A client with <mark>vancomycin-resistant enterococcus (VRE)</mark> in a surgical wound.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Negative-pressure AIIR (≥12 air exchanges/hr exhausting outside) is strictly reserved for <mark>Airborne</mark> pathogens (TB, Measles, Varicella, Disseminated Zoster), whereas neutropenic clients need <mark>positive-pressure</mark> HEPA rooms.',
    distractorAudit: {
      A: 'Droplet Precaution: Meningococcal meningitis needs private Droplet room, not negative-pressure AIIR.',
      B: 'Correct AIIR Match: Hemoptysis + night sweats + RUL cavity = active pulmonary TB.',
      C: 'Positive Pressure Needed: Negative pressure sucks hallway pathogens INTO a neutropenic client’s room—fatal error!',
      D: 'Contact Precaution: VRE requires gown/gloves, not airflow isolation.'
    },
    masteryRule: 'Negative Pressure (AIIR) = TB/Measles/Varicella; Positive Pressure HEPA = Neutropenia; Droplet = Meningitis/Pertussis/Flu.'
  },
  {
    id: 'fn-as-08',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'To prevent central line-associated bloodstream infection (CLABSI) before administering IV push antibiotics through a PICC line, how should the nurse disinfect the needleless access hub?',
    cues: 'CLABSI Prevention | <mark>Hub Scrub Time & Dry Rule</mark>',
    options: [
      { key: 'A', text: 'Swipe once rapidly with an alcohol pad and connect syringe immediately while wet.' },
      { key: 'B', text: '<mark>Scrub the hub vigorously with 70% alcohol or chlorhexidine/alcohol for at least 15 seconds and allow to dry completely</mark>.' },
      { key: 'C', text: 'Flush first with 10 mL normal saline before swabbing the hub.' },
      { key: 'D', text: 'Dip the hub briefly in sterile water and wipe dry with gauze.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '"Scrub the Hub" protocol requires <mark>15 full seconds of vigorous friction</mark> with CHG/alcohol or 70% alcohol followed by complete air-drying to disrupt biofilm and microbes.',
    distractorAudit: {
      A: 'Failure Point: Quick wiping while wet neither mechanically removes microbes nor achieves bactericidal dry time.',
      B: 'Correct Bundle: 15-second scrub + full air dry eliminates hub colonization.',
      C: 'Contamination Hazard: Flushing an uncleaned hub drives skin flora directly into the bloodstream.',
      D: 'Non-Antiseptic Error: Sterile water has zero antimicrobial activity.'
    },
    masteryRule: 'CLABSI Rule: Scrub Needleless Hub ≥ 15 Seconds + Let Air Dry Completely Before Every Access.'
  },
  {
    id: 'fn-as-09',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client diagnosed with <mark>pertussis (whooping cough)</mark> is admitted. Which protective equipment is essential when the nurse performs suctioning within 2 feet of the client?',
    cues: 'Droplet Pathogen (Pertussis) | <mark>Within 3 Feet + Splash Potential</mark>',
    options: [
      { key: 'A', text: 'Contact gown and clean gloves only.' },
      { key: 'B', text: '<mark>Surgical mask (or procedural mask), eye shield/goggles, gown, and gloves</mark> for aerosol/splash suctioning.' },
      { key: 'C', text: 'Positive-pressure PAPR hood inside a reverse isolation room.' },
      { key: 'D', text: 'No PPE required if the client stays in a private room with door open.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pertussis requires <mark>Droplet precautions (surgical mask within 3–6 ft)</mark> PLUS standard splash protection (<mark>goggles/face shield, gown, gloves</mark>) during open airway suctioning.',
    distractorAudit: {
      A: 'Incomplete Protection: Leaves respiratory mucosa and conjunctiva exposed to large respiratory droplets.',
      B: 'Correct Precaution: Droplet mask + standard suction splash eye/body barriers.',
      C: 'Wrong Tier: Reverse positive isolation protects immunocompromised clients, not pertussis spread.',
      D: 'Transmission Risk: Open door without mask spreads pertussis droplets.'
    },
    masteryRule: 'Droplet Diseases (SPIDERMAN: Sepsis/Scarlet/Strep, Pertussis, Influenza, Diphtheria, Epiglottitis, Rubella, Mumps, Meningitis, Adenovirus) → Surgical Mask.'
  },
  {
    id: 'fn-as-10',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A nurse teaches a parent how to care for a child recovering from <mark>varicella (chickenpox)</mark> at home. Which statement confirms the parent understands when the child is no longer contagious?',
    cues: 'Varicella Infectivity | <mark>Airborne + Contact Crusting Milestone</mark>',
    options: [
      { key: 'A', text: '"Once her fever disappears for 24 hours, she can return to daycare even if blisters remain."' },
      { key: 'B', text: '"She stays infectious until <mark>every single skin vesicle has crusted and dried over completely</mark>."' },
      { key: 'C', text: '"As soon as calamine lotion stops the itching, the virus cannot spread."' },
      { key: 'D', text: '"She is safe around pregnant aunts after 48 hours of oral acyclovir."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Varicella transmits via both <mark>airborne droplets and direct contact with open vesicular fluid</mark>; clients remain contagious until <mark>100% of lesions have scabbed/crusted dry</mark>.',
    distractorAudit: {
      A: 'Contagious Risk: Open clear/fluid vesicles shed high live viral loads regardless of afebrile status.',
      B: 'Correct Milestone: Complete crusting of all vesicles marks end of contagiousness.',
      C: 'Symptom vs Infectivity Trap: Calamine relieves itch but does not kill live varicella virus.',
      D: 'Teratogenic Hazard: Non-immune pregnant women risk severe congenital varicella and pneumonia from uncrusted lesions.'
    },
    masteryRule: 'Varicella Contagiousness Ends ONLY When ALL Vesicles Have Crusted Over.'
  },
  {
    id: 'fn-as-11',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Which laboratory finding in an older adult presenting from a long-term care facility with acute confusion alerts the nurse to evolving <mark>urosepsis</mark>?',
    cues: 'Older Adult Sepsis | <mark>Left Shift Bands + Lactate</mark>',
    options: [
      { key: 'A', text: 'WBC 7,200/mm³ with urine specific gravity 1.015 and serum albumin 4.0 g/dL.' },
      { key: 'B', text: 'WBC <mark>18,400/mm³ with 16% immature bands (left shift), cloudy foul urine, and serum lactate 3.8 mmol/L</mark>.' },
      { key: 'C', text: 'Mildly dry oral mucosa with BUN 18 mg/dL and hematocrit 41%.' },
      { key: 'D', text: 'Evening temperature of 37.1°C (98.8°F) and urine pH 6.0.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In severe infection, bone marrow releases immature neutrophils (<mark>bands > 8%–10% = left shift</mark>), while tissue hypoperfusion elevates <mark>serum lactate (> 2.0 mmol/L)</mark>; elderly clients often present with delirium before fever.',
    distractorAudit: {
      A: 'Normal Parameters: Normal WBC and specific gravity show no acute sepsis.',
      B: 'Correct Sepsis Cluster: Leukocytosis + left shift + elevated lactate + delirium = urosepsis emergency.',
      C: 'Normal Labs: Mild dryness without abnormal perfusion markers is non-septic.',
      D: 'Older Adult Pitfall: Normal temperature does NOT rule out geriatric sepsis (blunted febrile response).'
    },
    masteryRule: 'Geriatric Sepsis Clue: Acute Confusion + Immature Bands (Left Shift) + Elevated Lactate (Fever Often Absent!).'
  },
  {
    id: 'fn-as-12',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client’s wife enters a neutropenic protective-isolation room carrying a vase of <mark>fresh cut roses and a bowl of unwashed strawberries</mark>. What is the nurse’s priority action?',
    cues: 'Neutropenic Protective Isolation | <mark>Fresh Flowers & Raw Fruit Trap</mark>',
    options: [
      { key: 'A', text: 'Place the vase on the windowsill 6 feet away from the bed and allow washed strawberries.' },
      { key: 'B', text: '<mark>Politely remove the fresh flowers, standing vase water, and raw unpeeled fruit outside the room</mark> and teach safe alternatives.' },
      { key: 'C', text: 'Have the client don an N95 respirator while eating the strawberries.' },
      { key: 'D', text: 'Change the vase water to sterile normal saline so the roses can stay.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Standing vase water harbors <mark>Pseudomonas and Aspergillus</mark>, while raw berries carry enteric fungi/bacteria that become lethal in profound neutropenia.',
    distractorAudit: {
      A: 'Contamination Hazard: Fungal spores aerosolize and raw fruit skin harbors gram-negative bacilli.',
      B: 'Correct Safety Action: Eliminates Pseudomonas/Aspergillus reservoirs while explaining silk flowers and cooked/peeled fruit.',
      C: 'Ineffective Barrier: Eating contaminated food bypasses respiratory masks entirely.',
      D: 'Unsanitary Alternative: Live organic plants still shed mold spores from petals and soil.'
    },
    masteryRule: 'Neutropenic Room Ban: ZERO Fresh Flowers/Plants, ZERO Standing Water, ZERO Raw Unpeeled Produce.'
  },
  {
    id: 'fn-as-13',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A charge nurse must assign a shared semi-private hospital room safely. Which pair of clients can be <mark>safely cohorted together</mark> in the same room?',
    cues: 'Cohort Room Assignment | <mark>Match Identical Confirmed Pathogen</mark>',
    options: [
      { key: 'A', text: 'A client with active MRSA wound infection and a client with a fresh total hip arthroplasty.' },
      { key: 'B', text: 'A client with confirmed <mark>C. difficile</mark> and a client with active <mark>influenza A</mark>.' },
      { key: 'C', text: 'Two clients both confirmed positive for <mark>identical RSV bronchiolitis (same organism, no secondary immunocompromised state)</mark>.' },
      { key: 'D', text: 'A client with active pulmonary TB and a client with measles.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Cohorting requires <mark>identical confirmed organisms</mark> without overlapping open wounds or immunosuppression, avoiding cross-infection between distinct pathogens.',
    distractorAudit: {
      A: 'Cross-Infection Hazard: Putting MRSA near a fresh orthopedic prosthesis risks catastrophic joint infection.',
      B: 'Dual Pathogen Clash: C. diff and Influenza transmit via different routes and infect each other.',
      C: 'Correct Cohorting: Identical confirmed organism (RSV + RSV) safely shares droplet/contact isolation when beds are scarce.',
      D: 'Dual Airborne Clash: Co-exposing TB and measles clients spreads co-infection.'
    },
    masteryRule: 'Safe Cohorting Rule: Same Confirmed Pathogen Only + Never Near Fresh Surgical Wounds or Immunocompromised Clients.'
  },
  {
    id: 'fn-as-14',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'On postoperative day 4 following laparotomy, a client’s incision exhibits <mark>new purulent yellow-green drainage, erythema extending 3 cm from staples, localized warmth, and fever 38.6°C</mark>. Which nursing action occurs FIRST?',
    cues: 'Surgical Site Infection (SSI) | <mark>Purulent Drainage + Fever 38.6°C</mark>',
    options: [
      { key: 'A', text: 'Pack the incision tightly with dry gauze and apply an abdominal binder.' },
      { key: 'B', text: 'Clean the surface with povidone-iodine first, then obtain a culture from the wet swab.' },
      { key: 'C', text: '<mark>Notify the surgeon, obtain a sterile wound culture (from clean wound exudate before antibiotics), and monitor sepsis cues</mark>.' },
      { key: 'D', text: 'Remove all surgical staples independently to allow internal drainage.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Suspected deep SSI demands <mark>provider notification and sterile exudate culture BEFORE starting new antibiotics</mark> (cleaning with antiseptic before swabbing kills organisms needed for accurate culture sensitivity).',
    distractorAudit: {
      A: 'Abscess Trap: Packing tightly without drainage assessment traps purulent infection.',
      B: 'Specimen Contamination Error: Disinfectant kills surface bacteria and yields false-negative culture sensitivity; clean superficial debris gently with sterile NS first.',
      C: 'Correct Sequence: Culturing deep exudate before antibiotic dosing enables targeted organism treatment.',
      D: 'Scope Violation: Staple removal requires explicit provider order; removing all staples risks dehiscence.'
    },
    masteryRule: 'SSI Protocol: Rinse Loose Debris With Sterile Saline (Not Antiseptic) → Culture Exudate BEFORE Antibiotics.'
  },
  {
    id: 'fn-as-15',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While donning sterile gloves before urinary catheterization, the nurse accidentally touches the <mark>outer sterile palm of the left glove against the front of their non-sterile scrub top</mark>. What must the nurse do?',
    cues: 'Surgical Asepsis Break | <mark>Sterile Glove Contacts Uniform</mark>',
    options: [
      { key: 'A', text: 'Wipe the palm with an alcohol prep pad and keep the glove on.' },
      { key: 'B', text: 'Pull only a second sterile glove over the contaminated left glove.' },
      { key: 'C', text: '<mark>Remove the contaminated gloves, perform hand hygiene, and don a brand-new pair of sterile gloves</mark>.' },
      { key: 'D', text: 'Use only the right uncontaminated hand to insert the Foley catheter.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Any contact between a sterile glove and unsterile cloth/skin immediately invalidates sterility; alcohol does not re-sterilize porous latex/nitrile gloves, requiring complete replacement.',
    distractorAudit: {
      A: 'Invalid Shortcut: Alcohol degrades glove integrity and fails to achieve surgical sterility.',
      B: 'Break in Technique: Sliding a clean glove over a contaminated surface risks cuff transfer.',
      C: 'Correct Asepsis: Complete glove replacement protects against iatrogenic CAUTI.',
      D: 'Unsafe Procedure: Single-handed Foley insertion compromises urethral sterility and safety.'
    },
    masteryRule: 'If Doubt Exists About Sterility → It Is Unsterile → Replace Immediately.'
  },
  {
    id: 'fn-as-16',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse sustains an accidental <mark>hollow-bore needlestick injury</mark> immediately after drawing blood from a client whose HIV/hepatitis status is unknown. What is the nurse’s VERY FIRST action?',
    cues: 'Occupational Bloodborne Exposure | <mark>Hollow-Bore Needlestick</mark>',
    options: [
      { key: 'A', text: 'Leave the client room immediately to fill out an occupational health report before washing.' },
      { key: 'B', text: 'Squeeze the puncture site hard and soak the finger in bleach solution.' },
      { key: 'C', text: '<mark>Wash the punctured site immediately and thoroughly with soap and running water</mark>, then report for prompt PEP evaluation.' },
      { key: 'D', text: 'Draw blood silently from the client without consent to verify HIV status.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Immediate mechanical <mark>soap-and-water washing</mark> clears surface bloodborne inoculum first, followed promptly by supervisor notification and employee health <mark>post-exposure prophylaxis (PEP within 2–72 hours)</mark>.',
    distractorAudit: {
      A: 'Time-Lost Error: Cleansing the wound takes priority over paperwork.',
      B: 'Tissue Damage Trap: Bleach burns tissue and milking/squeezing drives blood into deeper microvessels.',
      C: 'Correct Priority: Immediate gentle soap-and-water wash + rapid PEP workflow.',
      D: 'Ethical/Legal Breach: Source testing follows hospital consent and occupational protocols.'
    },
    masteryRule: 'Needlestick First Aid: Wash Immediately With Soap & Water (NEVER Bleach or Harsh Squeezing) → Rapid PEP.'
  },
  {
    id: 'fn-as-17',
    domains: ['asepsis-infection'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which surgical hand-scrubbing and sterile gowning practice aligns strictly with operating room <mark>sterile field boundaries</mark>?',
    cues: 'OR Sterile Perimeter | <mark>Waist Level • Front Only • Back</mark>',
    options: [
      { key: 'A', text: 'Hands held clasped below waist height while waiting for instruments.' },
      { key: 'B', text: 'Arms folded with hands tucked comfortably into the axillary folds of the sterile gown.' },
      { key: 'C', text: '<mark>Gowned front from chest to sterile table/waist level kept above waist and within direct vision at all times</mark>.' },
      { key: 'D', text: 'Turning one’s back briefly toward the sterile Mayo stand to read the wall clock.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Sterile gown surfaces extend ONLY from <mark>chest to waist/table level in front and sleeves from 2 inches above elbow to cuff</mark>; the back, neckline, axillae, and anything below waist are unsterile.',
    distractorAudit: {
      A: 'Unsterile Zone: Dropping hands below waist contaminates gloves.',
      B: 'Unsterile Zone: Axillae harbor sweat and bacteria; sterile sleeves start 2 inches above elbow.',
      C: 'Correct OR Standard: Sterile hands kept in view above waist and below shoulders.',
      D: 'Contamination Hazard: Turning your back leaves the sterile field unattended and risks unsterile contact.'
    },
    masteryRule: 'Sterile Gown Zones: Front Chest-to-Waist & Sleeves Only (Never Axillae, Back, Below Waist, or Out of Sight).'
  },
  {
    id: 'fn-as-18',
    domains: ['asepsis-infection'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to drop sterile supplies onto an open sterile drape during a central-line dressing setup. Which actions maintain surgical asepsis? (Select all that apply.)',
    cues: 'Maintaining Sterile Field | <mark>Perimeter • Trajectory • Height</mark>',
    options: [
      { key: 'A', text: 'Opening the farthest wrapper flap first away from the body, then side flaps, and nearest flap last.' },
      { key: 'B', text: 'Placing the sterile forceps 0.5 inches from the outer edge of the sterile drape.' },
      { key: 'C', text: 'Holding sterile gauze packaging 6 inches above the center of the field and dropping items straight down.' },
      { key: 'D', text: 'Reaching diagonally across the sterile tray to pour sterile saline into the opposite basin.' },
      { key: 'E', text: 'Pouring a small initial splash of newly opened sterile bottle lip into the trash before filling the sterile cup ("lipping").' }
    ],
    correctKeys: ['A', 'C', 'E'],
    pathoRationale: 'Sterile packaging opens <mark>away from the body first</mark> so sleeves never pass over sterile contents; items drop from <mark>6 inches above inside the 1-inch margin</mark>, and opened solution bottle rims are lipped briefly.',
    distractorAudit: {
      A: 'Correct Opening Order: Prevents reaching unsterile arms across the exposed sterile interior.',
      B: 'Margin Violation: The outer 1-inch (2.5 cm) border of any sterile drape is contaminated.',
      C: 'Correct Drop Mechanics: 6-inch clearance prevents accidental wrapper contact with the drape.',
      D: 'Reach Violation: Reaching across sheds lint and skin bacteria onto the sterile field.',
      E: 'Correct Pouring Technique: Lipping flushes microscopic dust/contaminants off a previously opened bottle rim.'
    },
    masteryRule: 'Open Farthest Flap First + Keep All Objects ≥ 1 Inch Inside Border + Never Reach Across.'
  },
  {
    id: 'fn-as-19',
    domains: ['asepsis-infection'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized clients require <mark>Droplet Precautions</mark> (private room + surgical mask within 3–6 feet)? (Select all that apply.)',
    cues: 'Droplet Precautions Classification | <mark>Large Respiratory Droplets > 5 Microns</mark>',
    options: [
      { key: 'A', text: 'Adolescent with suspected <mark>Neisseria meningitidis (meningococcal) meningitis</mark>.' },
      { key: 'B', text: 'Adult with confirmed <mark>seasonal Influenza A</mark>.' },
      { key: 'C', text: 'Toddler with <mark>pertussis (Bordetella pertussis)</mark>.' },
      { key: 'D', text: 'Adult with <mark>disseminated herpes zoster (shingles)</mark>.' },
      { key: 'E', text: 'Infant with <mark>mumps parotitis</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Meningococcal meningitis, influenza, pertussis, and mumps produce heavy respiratory droplets (> 5 microns) settling within 3–6 feet, whereas <mark>disseminated herpes zoster</mark> requires <mark>Airborne + Contact</mark>.',
    distractorAudit: {
      A: 'Correct Droplet: Bacterial meningitis requires surgical mask Droplet barrier + 24h IV antibiotics.',
      B: 'Correct Droplet: Influenza spreads via coughing/sneezing droplets.',
      C: 'Correct Droplet: Pertussis spreads via heavy paroxysmal coughing droplets.',
      D: 'Wrong Tier (Airborne+Contact): Disseminated shingles sheds aerosolized varicella virus.',
      E: 'Correct Droplet: Mumps transmits via respiratory salivary droplets.'
    },
    masteryRule: 'Airborne = MTV (Measles, TB, Varicella/Disseminated Zoster); Droplet = Flu, Pertussis, Meningitis, Mumps.'
  },
  {
    id: 'fn-as-20',
    domains: ['asepsis-infection'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse implements evidence-based measures to prevent <mark>surgical site infections (SSIs)</mark> and <mark>ventilator-associated pneumonia (VAP)</mark>. Which interventions are correct? (Select all that apply.)',
    cues: 'Hospital Infection Bundles | <mark>SSI + VAP Evidence Measures</mark>',
    options: [
      { key: 'A', text: 'Maintain head-of-bed elevation at <mark>30° to 45°</mark> for mechanically ventilated clients.' },
      { key: 'B', text: 'Shave surgical chest hair smoothly with a straight razor 1 hour before incision.' },
      { key: 'C', text: 'Administer prophylactic IV cefazolin <mark>within 60 minutes prior to surgical incision</mark>.' },
      { key: 'D', text: 'Perform routine oral care with <mark>chlorhexidine gluconate (CHG)</mark> per VAP bundle.' },
      { key: 'E', text: 'Keep tight perioperative glycemic control (< 180 mg/dL) to support leukocyte function.' }
    ],
    correctKeys: ['A', 'C', 'D', 'E'],
    pathoRationale: 'HOB 30–45° + CHG oral decontamination reduce VAP microaspiration, while <mark>electric hair clipping (never razors)</mark>, prophylactic antibiotic timing (<60m), and glucose control prevent SSI.',
    distractorAudit: {
      A: 'Correct VAP Bundle: Elevating HOB decreases gastric reflux microaspiration.',
      B: 'SSI Hazard: Straight razors create microscopic skin nicks that breed bacterial SSIs; use electric clippers only if needed.',
      C: 'Correct SCIP Timing: Serum tissue levels peak at incision when infused within 60 minutes prior.',
      D: 'Correct VAP Bundle: Reduces oropharyngeal bacterial colonization.',
      E: 'Correct SSI Measure: Hyperglycemia impairs neutrophil phagocytosis.'
    },
    masteryRule: 'SSI Never Use Razors (Clippers Only) + Abx Within 60 Min Pre-Incision; VAP = HOB 30–45° + CHG + Daily SBT.'
  },
  {
    id: 'fn-as-21',
    domains: ['asepsis-infection'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which findings confirm that <mark>vancomycin</mark> and <mark>gentamicin</mark> antimicrobial monitoring is being conducted safely? (Select all that apply.)',
    cues: 'Antimicrobial Safety & Labs | <mark>Trough Timing + Organ Toxicity</mark>',
    options: [
      { key: 'A', text: 'Drawing a vancomycin trough blood sample <mark>30 minutes before the fourth scheduled dose</mark>.' },
      { key: 'B', text: 'Infusing vancomycin 1 g IV over <mark>90 minutes</mark> via pump to avoid Red Man syndrome flushing.' },
      { key: 'C', text: 'Holding gentamicin and calling the provider when the client develops <mark>new ringing in the ears (tinnitus) and creatinine 2.6 mg/dL</mark>.' },
      { key: 'D', text: 'Administering both gentamicin and IV vancomycin simultaneously in the same Y-site line without checking compatibility.' },
      { key: 'E', text: 'Encouraging hydration and tracking daily serum creatinine and urine output.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Vancomycin requires steady-state <mark>troughs pre-4th dose (10–20 mcg/mL)</mark> and slow ≥60–90 min infusion; gentamicin warrants immediate hold for <mark>ototoxicity (CN VIII tinnitus/vertigo) or rising creatinine</mark>.',
    distractorAudit: {
      A: 'Correct Kinetics: Steady-state trough reflects pre-dose clearance accurately before dose 4.',
      B: 'Correct Rate: Slow infusion prevents histamine-mediated Red Man erythema/hypotension.',
      C: 'Correct Safety Hold: Tinnitus + rising Cr signals aminoglycoside CN VIII/nephrotoxicity.',
      D: 'Synergistic Nephrotoxicity & Incompatibility: Concurrent unchecked delivery compounds renal failure.',
      E: 'Correct Monitoring: Preserves renal perfusion during nephrotoxic therapy.'
    },
    masteryRule: 'Trough = 30 Min Before 4th Dose; Vancomycin Slow ≥60–90 Min; Aminoglycoside Hold = Tinnitus/Oliguria/High Cr.'
  },

  // ==================== DOMAIN 3: vital-signs-assessment (17 Single + 4 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'fn-vs-01',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client admitted with GI dehydration has supine vital signs of <mark>BP 126/78 mmHg and HR 76 bpm</mark>. Three minutes after standing, vitals read <mark>BP 98/64 mmHg and HR 102 bpm</mark>. How should the nurse interpret this finding?',
    cues: 'Orthostatic Assessment | <mark>SBP Drop 28 mmHg + HR Rise 26 bpm</mark>',
    options: [
      { key: 'A', text: 'Normal vagal adaptation to upright standing; allow independent hallway ambulation.' },
      { key: 'B', text: '<mark>Positive orthostatic hypotension</mark> indicating intravascular volume depletion and immediate fall risk.' },
      { key: 'C', text: 'Acute hypertensive crisis requiring IV hydralazine.' },
      { key: 'D', text: 'Primary cardiac conduction block requiring atropine.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Orthostatic hypotension is confirmed by <mark>SBP drop ≥ 20 mmHg, DBP drop ≥ 10 mmHg, OR compensatory HR rise ≥ 20 bpm</mark> within 1–3 minutes of standing; here both criteria are exceeded.',
    distractorAudit: {
      A: 'Fall Hazard: Ambulating a positive orthostatic client causes syncope.',
      B: 'Correct Analysis: SBP dropped 28 mmHg and HR rose 26 bpm—assisting client back supine and rehydrating is vital.',
      C: 'Opposite Value: BP fell into borderline hypotension, not crisis.',
      D: 'Opposite Rate: HR accelerated to 102 bpm reflexively to compensate for volume loss.'
    },
    masteryRule: 'Positive Orthostatics = SBP Drop ≥ 20 OR DBP Drop ≥ 10 OR HR Rise ≥ 20 → Assist Down + Hydrate.'
  },
  {
    id: 'fn-vs-02',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During abdominal physical assessment on a client reporting cramping pain, in what <mark>exact sequence</mark> must the nurse examine the four quadrants?',
    cues: 'Abdominal Exam Order | <mark>Avoid Altering Bowel Sounds or Rupturing</mark>',
    options: [
      { key: 'A', text: 'Inspection → Palpation → Percussion → Auscultation.' },
      { key: 'B', text: '<mark>Inspection → Auscultation → Percussion → Palpation</mark>.' },
      { key: 'C', text: 'Deep palpation over painful area first → Auscultation → Inspection.' },
      { key: 'D', text: 'Percussion → Inspection → Auscultation → Light palpation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Unlike thorax/CV exams, <mark>auscultation comes BEFORE percussion and palpation</mark> in the abdomen because pressing/tapping induces false hyperactive bowel motility and increases guarding/rupture pain.',
    distractorAudit: {
      A: 'General Exam Trap: This chest/MSK order distorts bowel peristalsis before listening.',
      B: 'Correct Sequence: Look → Listen → Percuss → Palpate (light then deep, painful quadrant last).',
      C: 'Unsafe Trauma: Palpating tender areas first triggers guarding and risks rupturing an inflamed appendix.',
      D: 'Wrong Start: Inspection always comes first before any physical contact.'
    },
    masteryRule: 'Abdominal Assessment Order = Inspection → Auscultation → Percussion → Palpation (Tender Quadrant Last).'
  },
  {
    id: 'fn-vs-03',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Upon auscultating a client with acute heart failure, the nurse hears an <mark>extra low-pitched sound immediately after S2 ("lub-dub-ta")</mark> at the cardiac apex with the bell of the stethoscope. What does this signify?',
    cues: 'Cardiac Auscultation | <mark>S3 Gallop ("Ventricular Gallop")</mark>',
    options: [
      { key: 'A', text: 'Normal physiologic closure of the aortic and pulmonic valves.' },
      { key: 'B', text: '<mark>S3 ventricular gallop</mark>, an early hallmark sign of fluid overload and decompensated heart failure.' },
      { key: 'C', text: 'Pericardial friction rub from dry viral inflammation.' },
      { key: 'D', text: 'Benign innocent carotid venous hum.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'An <mark>S3 gallop ("Kentucky" lub-dub-ta)</mark> reflects rapid ventricular filling into a stiff, volume-overloaded ventricle—an early hallmark cue of left ventricular systolic heart failure in adults > 40.',
    distractorAudit: {
      A: 'Normal Sound: Semilunar closure produces crisp S2 alone, without an added S3.',
      B: 'Correct Recognition: S3 = fluid volume overload / heart failure warning.',
      C: 'Scratchy Confusion: Pericardial friction rub is high-pitched leathery scratching heard best sitting leaning forward.',
      D: 'Anatomical Mismatch: S3 is apical over mitral/left ventricle, not carotid.'
    },
    masteryRule: 'S3 ("Ken-tuc-ky" = Ventricular Overload / HF); S4 ("Ten-nes-see" = Stiff Hypertrophied Ventricle / HTN).'
  },
  {
    id: 'fn-vs-04',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>false pulse oximetry reading</mark> risk requires arterial blood gas (ABG) confirmation rather than relying on the finger clip alone?',
    cues: 'Pulse Oximetry Limitation | <mark>Carbon Monoxide vs Anemia vs Hypothermia</mark>',
    options: [
      { key: 'A', text: 'House-fire survivor with <mark>cherry-red skin, carboxyhemoglobin 28%, and SpO2 99%</mark>.' },
      { key: 'B', text: 'Rested marathon runner with HR 52 bpm and warm pink fingertips.' },
      { key: 'C', text: 'Post-op client breathing smoothly at RR 16 with SpO2 97% on room air.' },
      { key: 'D', text: 'Afebrile client seated upright with SpO2 96% and brisk capillary refill.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Standard two-wavelength pulse oximeters cannot differentiate <mark>carboxyhemoglobin (COHb)</mark> from oxyhemoglobin, producing a <mark>falsely normal SpO2 98%–100%</mark> despite lethal cellular hypoxia in house fires.',
    distractorAudit: {
      A: 'Correct Trap Identified: CO binds hemoglobin 200x tighter than O2, faking 99% saturation; treat with 100% O2 non-rebreather and check CO-oximetry ABG.',
      B: 'Accurate Reading: Athletic bradycardia with warm perfusion reads accurately.',
      C: 'Accurate Normal: Warm normoxic readings correlate cleanly.',
      D: 'Accurate Normal: Brisk capillary refill confirms peripheral sensor accuracy.'
    },
    masteryRule: 'Smoke Inhalation / Carbon Monoxide Fakes SpO2 99–100% → Administer 100% Non-Rebreather & Check Co-Oximetry ABG!'
  },
  {
    id: 'fn-vs-05',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While checking a client’s blood pressure manually on the upper arm, the cuff selected is <mark>too narrow (small) for the client’s arm circumference</mark>. What distortion will occur?',
    cues: 'BP Cuff Sizing | <mark>Too Narrow / Loose vs Too Wide</mark>',
    options: [
      { key: 'A', text: 'Falsely LOW systolic and diastolic readings.' },
      { key: 'B', text: '<mark>Falsely HIGH systolic and diastolic blood pressure readings</mark>.' },
      { key: 'C', text: 'Widened pulse pressure with zero systolic change.' },
      { key: 'D', text: 'Accurate MAP once deflated at 2 mmHg per second.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A cuff whose bladder width is <mark>< 40% of arm circumference</mark> requires higher external inflation pressure to compress the brachial artery, yielding a <mark>falsely HIGH blood pressure</mark> (and risking unneeded antihypertensives).',
    distractorAudit: {
      A: 'Opposite Error: Too WIDE a cuff yields falsely LOW blood pressure.',
      B: 'Correct Mechanics: Narrow/small cuff or dangling arm below heart artificially elevates BP.',
      C: 'Inaccurate Physics: Both systolic and diastolic readings shift upward together.',
      D: 'Error Persists: Slow deflation cannot correct wrong bladder sizing.'
    },
    masteryRule: 'BP Cuff Size: Too Narrow = Falsely HIGH BP; Too Wide = Falsely LOW BP (Bladder Width = 40% Arm Circumference).'
  },
  {
    id: 'fn-vs-06',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'During cranial nerve and pupillary assessment of a head-trauma client, the nurse shines a penlight into the left eye and observes the right pupil constrict as well, while the right pupil alone stays fixed at <mark>7 mm</mark> and sluggish when tested directly. How should the nurse document and act?',
    cues: 'Neuro / Cranial Nerve III | <mark>Unilateral Blown/Sluggish 7 mm Pupil</mark>',
    options: [
      { key: 'A', text: 'Document normal bilateral consensual PERRLA and check again in 4 hours.' },
      { key: 'B', text: 'Diagnose early benign cataract formation and request ophthalmology clinic follow-up.' },
      { key: 'C', text: '<mark>Treat unilateral 7 mm sluggish pupil as acute CN III compression (expanding hematoma/uncal herniation) and notify neurosurgery STAT</mark>.' },
      { key: 'D', text: 'Turn off room lights to rest the optic nerve.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'New anisocoria with an enlarged sluggish pupil (<mark>7 mm</mark>) following head trauma signals ipsilateral <mark>oculomotor nerve (CN III) compression</mark> from uncal herniation / rising intracranial pressure.',
    distractorAudit: {
      A: 'Fatal Miss: Fixed/sluggish asymmetry is NEVER normal PERRLA.',
      B: 'Wrong Pathology: Cataracts cloud the lens gradually without acute mydriasis.',
      C: 'Correct Action: Immediate neurosurgical escalation for impending brain herniation.',
      D: 'Unsafe Delay: Resting lights ignores acute intracranial catastrophe.'
    },
    masteryRule: 'New Unilateral Fixed/Dilated Pupil Post-Head Injury = Uncal Herniation (CN III Compression) → STAT Emergency.'
  },
  {
    id: 'fn-vs-07',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When grading peripheral radial pulse strength on physical exam, the nurse feels a <mark>weak, thready pulse that disappears easily with light fingertip pressure</mark>. What grade should be documented?',
    cues: 'Pulse Grading Scale | <mark>0 to 4+ Classification</mark>',
    options: [
      { key: 'A', text: '0 (Absent)' },
      { key: 'B', text: '<mark>1+ (Diminished / Thready)</mark>' },
      { key: 'C', text: '2+ (Normal / Expected)' },
      { key: 'D', text: '4+ (Bounding)' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'On the standard 0–4+ clinical pulse scale: <mark>0 = absent</mark>, <mark>1+ = weak/thready (easily obliterated)</mark>, <mark>2+ = normal/expected</mark>, <mark>3+ = full/increased</mark>, <mark>4+ = bounding</mark>.',
    distractorAudit: {
      A: 'Under-Graded: Pulse is still palpable lightly, though check Doppler if uncertain.',
      B: 'Correct Scale: 1+ signals low stroke volume/hypovolemia or arterial stenosis.',
      C: 'Over-Graded: Normal expected pulse does not fade easily under light touch.',
      D: 'Opposite Finding: 4+ bounding pulses occur in fluid overload or hyperdynamic fever/thyrotoxicosis.'
    },
    masteryRule: 'Pulse Scale: 0 = Absent (Verify Doppler), 1+ = Thready/Weak, 2+ = Normal, 3+ = Increased, 4+ = Bounding.'
  },
  {
    id: 'fn-vs-08',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'On respiratory auscultation, the nurse hears <mark>high-pitched, coarse, continuous whistling/musical sounds predominantly during expiration</mark> across all lung fields. What is the correct term and physiological cause?',
    cues: 'Adventitious Lung Sounds | <mark>High-Pitched Expiratory Musical</mark>',
    options: [
      { key: 'A', text: 'Fine basilar crackles (rales) from alveolar fluid collapse.' },
      { key: 'B', text: '<mark>Sibilant wheezes from air forced through narrowed, bronchoconstricted lower airways</mark>.' },
      { key: 'C', text: 'Pleural friction rub from inflamed parietal and visceral pleura.' },
      { key: 'D', text: 'Bronchovesicular normal breath sounds over the scapulae.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High-pitched musical <mark>wheezes</mark> occur when air passes through severely narrowed bronchioles (asthma, COPD bronchospasm, anaphylaxis), loudest on expiration.',
    distractorAudit: {
      A: 'Fluid Sound: Crackles are brief, discontinuous popping sounds on inspiration (like hair rubbed near ear).',
      B: 'Correct Match: Wheezing reflects airway narrowing needing bronchodilator therapy.',
      C: 'Pleural Sound: Grating/leathery rub occurs during both inhalation and exhalation.',
      D: 'Normal Finding: Bronchovesicular sounds are smooth without musical whistling.'
    },
    masteryRule: 'Crackles = Fluid/Atelectasis; Wheezes = Narrowed Lower Bronchioles; Stridor = Tight Upper Airway (Emergency).'
  },
  {
    id: 'fn-vs-09',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When taking an <mark>apical pulse</mark> before administering scheduled oral digoxin 0.25 mg, where must the nurse place the stethoscope diaphragm?',
    cues: 'Cardiac Landmark | <mark>Point of Maximal Impulse (PMI)</mark>',
    options: [
      { key: 'A', text: 'Second intercostal space, right sternal border (Aortic area).' },
      { key: 'B', text: 'Second intercostal space, left sternal border (Pulmonic area).' },
      { key: 'C', text: '<mark>Fifth intercostal space, left midclavicular line (Mitral / Apical area)</mark>, auscultating for <mark>60 full seconds</mark>.' },
      { key: 'D', text: 'Fourth intercostal space, right midclavicular line.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'The adult mitral apex (PMI) lies at the <mark>5th intercostal space, left midclavicular line</mark>, and must be counted for a <mark>full 60 seconds</mark> before digoxin (hold adult if <mark>< 60 bpm</mark>) or beta-blockers.',
    distractorAudit: {
      A: 'Wrong Landmark: 2nd ICS right is the aortic base—overestimates/misses true apical PMI clarity.',
      B: 'Wrong Landmark: 2nd ICS left is pulmonic area.',
      C: 'Correct Landmark & Duration: 5th ICS left MCL for 60 full seconds (infant PMI: 4th ICS left MCL).',
      D: 'Anatomically Wrong Side: Left ventricle apex points left, not right (unless situs inversus).'
    },
    masteryRule: 'Adult Apical Pulse (PMI) = 5th ICS Left Midclavicular Line × 60 Seconds Before Digoxin/Beta-Blockers.'
  },
  {
    id: 'fn-vs-10',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse uses the <mark>FLACC Behavioral Pain Scale</mark> on a non-verbal 18-month-old toddler post-tonsillectomy and scores: Facial grimace (2), Legs kicking (2), Activity squirming (2), Crying steadily (2), Consolability difficult to comfort (1). Total = 9/10. What is the priority action?',
    cues: 'Pediatric Pain Assessment | <mark>FLACC 9/10 Post-Op Toddler</mark>',
    options: [
      { key: 'A', text: 'Wait until the child learns to point at the Wong-Baker FACES chart.' },
      { key: 'B', text: '<mark>Administer prescribed analgesic promptly, check swallowing/throat bleeding cautiously, and reassess FLACC in 30 min</mark>.' },
      { key: 'C', text: 'Interpret crying solely as stranger anxiety and swaddle tightly without analgesics.' },
      { key: 'D', text: 'Give adult aspirin elixir 325 mg for rapid throat relief.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A FLACC score of <mark>9/10 indicates severe pain</mark> in preverbal toddlers (2 months–7 years) requiring prompt ordered analgesia and re-evaluation alongside post-tonsillectomy bleeding checks.',
    distractorAudit: {
      A: 'Inappropriate Tool: FACES works for ≥ 3 years; FLACC validates preverbal toddler pain.',
      B: 'Correct Response: Treats severe validated pain promptly while monitoring post-op airway/bleeding.',
      C: 'Undertreatment Bias: Attributing 9/10 FLACC post-surgery solely to anxiety violates pediatric pain ethics.',
      D: 'Dangerous Contraindication: Aspirin risks Reye syndrome and postoperative hemorrhage.'
    },
    masteryRule: 'Pain Scales: Infant/Preverbal (<3 yrs) = FLACC/NIPS; Ages ≥ 3 yrs = Wong-Baker FACES; Dementia = PAINAD.'
  },
  {
    id: 'fn-vs-11',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'While examining the lower extremities of a client with suspected peripheral arterial disease (PAD), which finding confirms <mark>chronic arterial insufficiency</mark> rather than venous stasis?',
    cues: 'Peripheral Vascular Exam | <mark>PAD vs PVD Cues</mark>',
    options: [
      { key: 'A', text: 'Warm, edematous ankles with brown hemosiderin staining and weeping ulcers.' },
      { key: 'B', text: '<mark>Cool, pale shiny hairless skin, thickened dystrophic toenails, absent dorsalis pedis pulses, and pallor on leg elevation</mark>.' },
      { key: 'C', text: 'Bounding 4+ pedal pulses and rapid capillary refill < 1 second.' },
      { key: 'D', text: 'Unilateral warm erythematous calf tenderness on dorsiflexion.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Arterial blockage starves distal tissue of oxygenated blood (<mark>cool skin, hair loss, thick nails, weak/absent pulses, dependent rubor, elevation pallor, intermittent claudication</mark>), unlike warm swollen brownish venous stasis.',
    distractorAudit: {
      A: 'Venous Stasis Cues: Brown staining, warm skin, and medial malleolus edema describe PVD (venous).',
      B: 'Correct Arterial Cues: Ischemia yields hairless pale cool limbs and diminished pulses.',
      C: 'Normal/Hyperdynamic: Excludes severe distal arterial occlusion.',
      D: 'Acute DVT Suspicion: Unilateral warm swelling signals venous clot, not chronic PAD.'
    },
    masteryRule: 'PAD (Artery): Hairless, Pale on Elevation, Cool, Absent Pulse, Pain w/ Exercise (Dangle Legs); PVD (Vein): Warm, Brown, Edema (Elevate Legs).'
  },
  {
    id: 'fn-vs-12',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When evaluating a client’s <mark>glasgow coma scale (GCS)</mark>, the client opens eyes only to painful nailbed pressure (E2), utters incomprehensible groans (V2), and withdraws arms briskly away from pain (M4). What is the total GCS score and clinical implication?',
    cues: 'Neurological GCS Scoring | <mark>E2 + V2 + M4 = 8</mark>',
    options: [
      { key: 'A', text: 'GCS 12 (Mild impairment); routine floor vitals every 4 hours.' },
      { key: 'B', text: '<mark>GCS 8 (Severe coma threshold)</mark>; evaluate airway protection immediately for possible intubation.' },
      { key: 'C', text: 'GCS 15 (Normal alert orientation).' },
      { key: 'D', text: 'GCS 3 (Brain death).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Total GCS = <mark>2 + 2 + 4 = 8</mark>. Remember the clinical axiom: <mark>"GCS ≤ 8, Intubate"</mark>—deeply obtunded clients lose airway reflexes and require ICU airway evaluation.',
    distractorAudit: {
      A: 'Math Error: 2+2+4 equals 8, not 12.',
      B: 'Correct Scoring & Risk: GCS 8 crosses the critical severe neurological airway threshold.',
      C: 'Normal Range Trap: Normal intact neuro exam is 15.',
      D: 'Minimum Score Trap: Completely unresponsive client scores E1+V1+M1 = 3.'
    },
    masteryRule: 'Glasgow Coma Scale (3–15): ≤ 8 Indicates Coma & Loss of Protective Airway ("8 = Intubate").'
  },
  {
    id: 'fn-vs-13',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which technique ensures an accurate <mark>tympanic membrane temperature</mark> measurement in a 4-year-old child?',
    cues: 'Pediatric Tympanic Temp | <mark>Pinna Direction ≥ 3 Years vs < 3 Years</mark>',
    options: [
      { key: 'A', text: 'Pull the pinna <mark>down and back</mark> and advance probe gently.' },
      { key: 'B', text: 'Pull the pinna <mark>up and back</mark> to straighten the ear canal toward the tympanic membrane.' },
      { key: 'C', text: 'Measure immediately after the child removes a winter knit hat covering the ear.' },
      { key: 'D', text: 'Aim the probe downward toward the anterior jaw line.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'For children <mark>3 years and older (including adults)</mark>, pull the external pinna <mark>up and back</mark> to align the ear canal; pull <mark>down and back</mark> only for children < 3 years.',
    distractorAudit: {
      A: 'Under-3 Technique: Pulling down and back fits infants/toddlers under age 3.',
      B: 'Correct Anatomy: At age 4, the ear canal curves upward/posteriorly—pull up and back.',
      C: 'False Elevation: Trapped ear warmth falsely elevates tympanic readings.',
      D: 'Improper Aim: Measuring canal wall instead of tympanic membrane underestimates core temperature.'
    },
    masteryRule: 'Ear Pinna Direction: Child < 3 Years = Down & Back; Ages ≥ 3 & Adults = UP & Back.'
  },
  {
    id: 'fn-vs-14',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'A client recovering from pneumonia develops <mark>pulse pressure narrowing from 48 mmHg down to 20 mmHg (BP 96/76 mmHg) along with muffled heart sounds and jugular vein distention</mark>. What condition does this vital-sign trend herald?',
    cues: 'Cardiac Exam | <mark>Narrowing Pulse Pressure (20) + Muffled Sounds + JVD</mark>',
    options: [
      { key: 'A', text: 'Increased intracranial pressure (Cushing reflex).' },
      { key: 'B', text: '<mark>Cardiac tamponade (Beck triad)</mark> restricting ventricular filling.' },
      { key: 'C', text: 'Mild uncomplicated anxiety prior to discharge.' },
      { key: 'D', text: 'Improved arterial elasticity.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Fluid compressing the pericardial sac collapses right heart filling, triggering <mark>Beck triad: hypotension with narrow pulse pressure, JVD, and muffled heart sounds</mark>—an obstructive shock emergency.',
    distractorAudit: {
      A: 'Opposite Pulse Pressure: Cushing triad produces WIDENING pulse pressure (e.g., 190/60) with bradycardia.',
      B: 'Correct Analysis: Beck triad + narrow pulse pressure signals acute cardiac tamponade.',
      C: 'Fatal Dismissal: JVD and muffled tones indicate mechanical compression, never benign anxiety.',
      D: 'False Interpretation: Pulse pressure < 25% of SBP signals severely falling stroke volume.'
    },
    masteryRule: 'Beck Triad (Narrow Pulse Pressure + JVD + Muffled Tones) = Cardiac Tamponade; Cushing (Wide PP + Bradycardia) = High ICP.'
  },
  {
    id: 'fn-vs-15',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client’s <mark>radial pulse is 54 bpm and irregular</mark> during morning vitals. What is the nurse’s next physical assessment step?',
    cues: 'Irregular Pulse Cue | <mark>Apical-Radial Pulse Deficit Check</mark>',
    options: [
      { key: 'A', text: 'Multiply 15 seconds of radial beats by 4 and document 54 bpm.' },
      { key: 'B', text: '<mark>Auscultate the apical pulse for 60 full seconds</mark> (and simultaneously check radial pulse with a second nurse for pulse deficit).' },
      { key: 'C', text: 'Re-measure radial pulse on the opposite wrist for 10 seconds.' },
      { key: 'D', text: 'Apply a warm blanket and recheck in 2 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Irregular or bradycardic peripheral pulses can miss weak ventricular contractions (pulse deficit, e.g. atrial fibrillation), requiring a <mark>full 60-second apical auscultation</mark> and two-person apical-radial comparison.',
    distractorAudit: {
      A: 'Inaccurate Shortcut: 15-second multiplication is strictly invalid for irregular or bradycardic rhythms.',
      B: 'Correct Assessment: Full 60-second apical rate captures true ventricular rhythm and apical-radial deficit.',
      C: 'Incomplete Step: 10-second radial palpation still misses non-perfused ventricular beats.',
      D: 'Negligent Delay: New bradycardic irregularity requires immediate ECG/apical assessment.'
    },
    masteryRule: 'Irregular or Abnormal Rate (<60 / >100) = Auscultate Apical Pulse 60 Full Seconds (Never 15-Sec Multiply).'
  },
  {
    id: 'fn-vs-16',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When percussing over a client’s liver border at the right midclavicular line below the costal margin and detecting <mark>solid dullness extending 16 cm</mark>, plus percussing shifting dullness across the flanks, what pathology is suspected?',
    cues: 'Percussion Assessment | <mark>16 cm Hepatomegaly + Shifting Flank Dullness</mark>',
    options: [
      { key: 'A', text: 'Normal hollow gastric tympany.' },
      { key: 'B', text: '<mark>Hepatomegaly and peritoneal ascites</mark>.' },
      { key: 'C', text: 'Right-sided basilar pneumothorax.' },
      { key: 'D', text: 'Normal adult liver span (6–12 cm).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Normal adult midclavicular liver span is <mark>6–12 cm</mark>; a 16 cm span reflects <mark>hepatomegaly</mark>, and <mark>shifting dullness</mark> on rolling demonstrates free <mark>ascites fluid</mark> in the abdomen.',
    distractorAudit: {
      A: 'Air vs Solid/Fluid: Gas-filled stomach produces high-pitched tympany, not dullness.',
      B: 'Correct Correlation: Expanded solid liver dullness + fluid shifting dullness = cirrhosis/portal hypertension.',
      C: 'Sound Mismatch: Air in pneumothorax produces hyperresonance, never dullness.',
      D: 'Normal Range Trap: 16 cm markedly exceeds the normal 6–12 cm ceiling.'
    },
    masteryRule: 'Percussion Sounds: Tympany = Gas (Stomach/Bowel); Resonance = Normal Lung; Hyperresonance = Pneumothorax; Dullness = Liver/Fluid/Consolidation.'
  },
  {
    id: 'fn-vs-17',
    domains: ['vital-signs-assessment'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'On neurological exam, a client can repeat words clearly and follow commands, yet speech is <mark>effortful, slow, fragmented ("Walk... dog... morning") while comprehension remains intact</mark>. Which lesion does this represent?',
    cues: 'Neuro Speech Assessment | <mark>Broken Expressive Output + Intact Comprehension</mark>',
    options: [
      { key: 'A', text: 'Wernicke (receptive) aphasia in the temporal lobe.' },
      { key: 'B', text: '<mark>Broca (expressive) aphasia</mark> in the dominant frontal lobe.' },
      { key: 'C', text: 'Complete sensorineural deafness.' },
      { key: 'D', text: 'Hypoglossal (CN XII) isolated tongue palsy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Broca’s area (frontal lobe)</mark> governs motor speech production: clients understand questions fully but speak in broken, telegraphic phrases, whereas Wernicke’s clients speak fluently with nonsensical "word salad."',
    distractorAudit: {
      A: 'Receptive Confusion: Wernicke aphasia causes fluent speech lacking comprehension/meaning.',
      B: 'Correct Neuro Match: Frustrated telegraphic broken output + intact comprehension = Broca expressive aphasia.',
      C: 'Hearing Mismatch: Client follows verbal commands accurately.',
      D: 'Motor Nerve Trap: CN XII causes tongue deviation/slurring (dysarthria), not telegraphic language fragmentation.'
    },
    masteryRule: 'Broca (Frontal) = Broken Expressive Words, Intact Understanding; Wernicke (Temporal) = Fluent Word Salad, Impaired Understanding.'
  },
  {
    id: 'fn-as-vs-18',
    domains: ['vital-signs-assessment'],
    type: 'sata',
    ncjmm: 'Recognize Cues',
    stem: 'Which vital-sign and skin findings represent <mark>early compensatory cues</mark> of acute hypoxemia or hypovolemic shock before late decompensation occurs? (Select all that apply.)',
    cues: 'Early Compensatory Cues | <mark>Identify Subtle Pre-Collapse Indicators</mark>',
    options: [
      { key: 'A', text: '<mark>New restlessness, mild agitation, or confusion</mark>.' },
      { key: 'B', text: '<mark>Resting heart rate rising from 74 to 116 bpm</mark> with normal baseline BP 118/78.' },
      { key: 'C', text: 'Central cyanosis of the lips and tongue.' },
      { key: 'D', text: '<mark>Increasing respiratory rate from 16 to 26/min</mark>.' },
      { key: 'E', text: 'Bradycardia (HR 38 bpm) with profound unresponsiveness.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'Early hypoxia and shock trigger <mark>sympathetic tachycardia, tachypnea, and cerebral agitation/restlessness</mark> BEFORE blood pressure falls or late <mark>central cyanosis / terminal bradycardia</mark> appear.',
    distractorAudit: {
      A: 'Correct Early Cue: Brain sensitivity to O2 drops manifests immediately as restlessness.',
      B: 'Correct Early Cue: Tachycardia compensates for falling stroke volume long before SBP drops < 90.',
      C: 'Late Finding: Cyanosis appears only after ≥ 5 g/dL reduced hemoglobin (often fatal pre-arrest).',
      D: 'Correct Early Cue: Tachypnea increases minute ventilation early in hypoxia/acidosis.',
      E: 'Pre-Terminal Late Sign: Bradycardia in shock signifies impending cardiac arrest.'
    },
    masteryRule: 'Early Hypoxia/Shock = RAT (Restlessness, Anxiety/Agitation, Tachycardia/Tachypnea); Late = Cyanosis, Hypotension, Bradycardia.'
  },
  {
    id: 'fn-as-vs-19',
    domains: ['vital-signs-assessment'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which procedural steps ensure <mark>accurate adult blood pressure measurement</mark> without artifact error? (Select all that apply.)',
    cues: 'BP Measurement Standards | <mark>Eliminate Reading Artifacts</mark>',
    options: [
      { key: 'A', text: 'Have the client sit quietly for <mark>5 minutes with both feet flat on the floor</mark> and back supported.' },
      { key: 'B', text: 'Support the bare upper arm horizontally at the <mark>level of the right atrium (heart level)</mark>.' },
      { key: 'C', text: 'Allow the client to cross their legs comfortably to ease anxiety during inflation.' },
      { key: 'D', text: 'Avoid caffeine, nicotine, or strenuous exercise for <mark>30 minutes before checking BP</mark>.' },
      { key: 'E', text: 'Place the cuff over a thin cotton long-sleeve shirt for client modesty.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'Resting 5 minutes with <mark>feet flat, back supported, bare arm at heart level, and 30-min caffeine/nicotine abstinence</mark> prevents falsely elevated readings.',
    distractorAudit: {
      A: 'Correct Standard: Eliminates activity and muscle-tension pressure spikes.',
      B: 'Correct Standard: Arm below heart level adds hydrostatic pressure (falsely HIGH); above heart yields falsely LOW.',
      C: 'Artifact Error: Crossed legs elevate systolic BP by 2–8 mmHg.',
      D: 'Correct Standard: Vasoconstrictors like nicotine/caffeine artificially raise BP.',
      E: 'Artifact Error: Cuffing over sleeves alters compressibility and Korotkoff audibility.'
    },
    masteryRule: 'True BP = Bare Arm at Heart Level + Feet Flat + Uncrossed Legs + 5-Min Rest + No Caffeine/Nicotine 30 Min.'
  },
  {
    id: 'fn-as-vs-20',
    domains: ['vital-signs-assessment'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'During a cranial nerve screening exam, which findings indicate <mark>abnormal neurological dysfunction</mark> requiring provider follow-up? (Select all that apply.)',
    cues: 'Cranial Nerve Exam | <mark>Identify Abnormal Nerve Deficits</mark>',
    options: [
      { key: 'A', text: '<mark>Asymmetric facial droop and inability to puff out the left cheek</mark> (CN VII).' },
      { key: 'B', text: 'Symmetrical bilateral gag reflex and midline uvula elevation on saying "Ah" (CN IX/X).' },
      { key: 'C', text: '<mark>Tongue deviates sharply to the left side when protruded</mark> (CN XII).' },
      { key: 'D', text: '<mark>Absent corneal blink reflex and numbness over the maxillary cheek</mark> (CN V).' },
      { key: 'E', text: 'Equal shoulder shrug against resistance bilaterally (CN XI).' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pathoRationale: 'Facial asymmetry (CN VII), tongue deviation toward the injured side (CN XII), and absent facial sensation/corneal reflex (CN V) are abnormal focal cranial nerve deficits.',
    distractorAudit: {
      A: 'Correct Deficit: Signals Bell palsy or central stroke facial nerve weakness.',
      B: 'Normal Finding: Midline uvula and intact gag confirm normal CN IX/X.',
      C: 'Correct Deficit: Tongue deviates toward the paralyzed/injured CN XII side.',
      D: 'Correct Deficit: CN V trigeminal dysfunction creates corneal ulceration risk.',
      E: 'Normal Finding: Strong symmetric shoulder shrug reflects intact CN XI accessory nerve.'
    },
    masteryRule: 'Normal Midline Uvula/Tongue; Deficits = Tongue Deviation (CN XII), Facial Droop (CN VII), Lost Corneal Blink (CN V).'
  },
  {
    id: 'fn-as-vs-21',
    domains: ['vital-signs-assessment'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A nurse conducts a comprehensive pain assessment using the <mark>OLDCARTS</mark> framework. Which client-reported details address critical components of acute chest pain triage? (Select all that apply.)',
    cues: 'Pain Assessment | <mark>OLDCARTS Clinical Dimensions</mark>',
    options: [
      { key: 'A', text: '<mark>"It started suddenly 25 minutes ago while walking up stairs."</mark> (Onset & Precipitating context)' },
      { key: 'B', text: '<mark>"It feels like a heavy crushing pressure radiating into my left jaw and arm."</mark> (Character & Radiation)' },
      { key: 'C', text: '<mark>"Resting and two sublingual nitroglycerin tablets did NOT relieve it."</mark> (Alleviating factors — critical MI cue)' },
      { key: 'D', text: '<mark>"It is accompanied by cold sweat and severe nausea."</mark> (Associated symptoms)' },
      { key: 'E', text: '"My neighbor had similar heartburn last summer after pizza."' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Sudden exertional <mark>onset, crushing jaw-radiating character, failure to resolve with rest/nitroglycerin, and autonomic diaphoresis/nausea</mark> distinguish acute myocardial infarction from stable angina.',
    distractorAudit: {
      A: 'Correct OLDCARTS: Identifies acute onset and ischemic exertion demand.',
      B: 'Correct OLDCARTS: Crushing radiation patterns match coronary ischemia.',
      C: 'Correct OLDCARTS: Unrelieved pain despite rest and nitro separates STEMI/NSTEMI from stable angina.',
      D: 'Correct OLDCARTS: Diaphoresis + nausea signal vagal/sympathetic cardiac stress.',
      E: 'Irrelevant Hearsay: Neighbor’s reflux delays critical ACS care.'
    },
    masteryRule: 'Chest Pain Unrelieved by Rest/Nitro + Radiation + Diaphoresis = Acute Coronary Syndrome Until Ruled Out by ECG/Troponin.'
  },

  // ==================== DOMAIN 4: mobility-skin (17 Single + 5 SATA = 22 new; +4 existing = 26 total) ====================
  {
    id: 'fn-ms-01',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting the sacrum of an immobile hospitalized client, the nurse observes a <mark>shallow open ulcer with a pink-red wound bed, partial-thickness dermal loss, and no slough or bruising</mark>. How should the nurse stage this wound?',
    cues: 'Pressure Injury Staging | <mark>Partial Thickness Dermis + Pink Bed + Zero Slough</mark>',
    options: [
      { key: 'A', text: 'Stage 1 Pressure Injury' },
      { key: 'B', text: '<mark>Stage 2 Pressure Injury</mark>' },
      { key: 'C', text: 'Stage 3 Pressure Injury' },
      { key: 'D', text: 'Unstageable Pressure Injury' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Stage 2</mark> involves partial-thickness loss of dermis presenting as a shiny/dry shallow open pink-red ulcer or ruptured serum blister, with zero adipose tissue or slough.',
    distractorAudit: {
      A: 'Intact Skin Trap: Stage 1 has intact non-blanchable erythema without skin break.',
      B: 'Correct Staging: Partial-thickness dermal exposure without fat or slough defines Stage 2.',
      C: 'Deeper Loss Trap: Stage 3 shows full-thickness subcutaneous adipose tissue.',
      D: 'Eschar/Slough Trap: Unstageable wounds have base obscured by slough or eschar.'
    },
    masteryRule: 'Stage 1 = Nonblanchable Intact; Stage 2 = Partial Dermis/Blister; Stage 3 = Subcutaneous Fat; Stage 4 = Bone/Tendon/Muscle.'
  },
  {
    id: 'fn-ms-02',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client has a necrotic heel wound covered completely by <mark>dry, hard, intact black eschar without surrounding fluctuance, erythema, or purulence</mark>. What is the safest wound-care intervention?',
    cues: 'Heel Eschar Rule | <mark>Stable Dry Eschar on Distal Limb</mark>',
    options: [
      { key: 'A', text: 'Request sharp bedside surgical debridement immediately to stage the depth.' },
      { key: 'B', text: 'Apply thick wet-to-dry saline dressings continuously to soften the black eschar.' },
      { key: 'C', text: '<mark>Leave stable dry heel eschar intact as a natural biologic barrier, float heels off the mattress, and keep dry</mark>.' },
      { key: 'D', text: 'Massage the surrounding black border vigorously with moisturizing lotion.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Stable, dry, tightly adherent heel eschar in ischemic/immobile legs serves as a <mark>natural biologic cover</mark>; softening or debriding it without vascular clearance invites severe osteomyelitis and gangrene.',
    distractorAudit: {
      A: 'Harmful Debridement: Never debride dry non-infected heel eschar.',
      B: 'Maceration Hazard: Wet dressings break down the protective eschar barrier and introduce infection.',
      C: 'Correct Guideline: Keep dry, protect from pressure via heel suspension pillow, and monitor for infection.',
      D: 'Tissue Shear Hazard: Massaging fragile ischemic skin worsens microvascular necrosis.'
    },
    masteryRule: 'Stable Dry Heel Eschar = "Do Not Remove, Keep Dry, Float Heels!" (Only Debride Wet/Infected/Fluctuant Eschar).'
  },
  {
    id: 'fn-ms-03',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse teaches a client with a <mark>right-sided hip weakness</mark> how to use a single-point straight cane for level walking. Which instruction ensures maximum stability?',
    cues: 'Assistive Device Mechanics | <mark>Weak Right Side → Cane Placement</mark>',
    options: [
      { key: 'A', text: 'Hold the cane in your right (weak) hand and advance both feet together.' },
      { key: 'B', text: '<mark>Hold the cane in your left (strong) hand, move the cane and weak right leg forward together, then step with your left leg</mark>.' },
      { key: 'C', text: 'Hold the cane in your left hand and move it forward only after both feet pass it.' },
      { key: 'D', text: 'Adjust the cane handle height to reach your mid-ribcage level.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<strong>C-O-A-L</strong> (Cane Opposite Affected Leg): holding the cane on the <mark>strong side</mark> widens the base of support and unloads the weak hip as the cane and affected leg move together.',
    distractorAudit: {
      A: 'Biomechanics Error: Cane on weak side causes weight tipping directly toward the injured hip.',
      B: 'Correct Gait Mechanics: Left hand holds cane → cane + right weak leg advance together → strong left follows.',
      C: 'Loss of Support: Trailing the cane behind leaves the weak leg unsupported mid-step.',
      D: 'Wrong Height: Handle must align at greater trochanter/wrist crease with 15°–30° elbow flexion.'
    },
    masteryRule: 'Cane Rule = COAL (Cane Opposite Affected Leg); Stairs = "Up With the Good, Down With the Bad."'
  },
  {
    id: 'fn-ms-04',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client with a <mark>fractured left tibia (non-weight-bearing, 3-point crutch gait)</mark> how to safely navigate stairs, which step sequence is correct?',
    cues: 'Crutches on Stairs | <mark>Non-Weight-Bearing Left Leg</mark>',
    options: [
      { key: 'A', text: 'Going UP stairs: Advance crutches and injured left leg first, then pull strong right leg up.' },
      { key: 'B', text: '<mark>Going UP stairs: Step up with strong right leg FIRST; Going DOWN stairs: Lower crutches and weak left leg FIRST</mark>.' },
      { key: 'C', text: 'Always step both feet together simultaneously on every step.' },
      { key: 'D', text: 'Rest body weight firmly on the padded crutch top against the armpits during climbs.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Follow <mark>"Up With the Good (strong leg lifts weight upward), Down With the Bad (crutches + weak leg lower weight first)"</mark> so the strong leg performs all lifting and braking work.',
    distractorAudit: {
      A: 'Fall Risk: Leading upstairs with a non-weight-bearing leg leaves no strong limb to lift onto the higher stair.',
      B: 'Correct Safe Sequence: Up Good → Down Bad prevents backward/downward stair tumbles.',
      C: 'Hopping Hazard: Jumping with crutches upstairs causes immediate loss of balance.',
      D: 'Nerve Injury Trap: Axillary pressure damages the brachial plexus ("crutch palsy"); support weight exclusively on hands (2–3 finger gap below axilla).'
    },
    masteryRule: 'Crutch Fitting: 2–3 Fingers Below Axilla + Weight on Hands; Stairs: Up With Good, Down With Bad.'
  },
  {
    id: 'fn-ms-05',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'A client on prolonged bedrest reports sudden <mark>aching pain, warmth, redness, and 4 cm asymmetrical calf swelling in the right lower leg</mark>. What is the nurse’s PRIORITY bedside action?',
    cues: 'Immobility Complication | <mark>Unilateral Swollen Warm Calf</mark>',
    options: [
      { key: 'A', text: 'Perform forceful dorsiflexion (Homans sign) and gently massage the calf upward.' },
      { key: 'B', text: 'Apply sequential compression device (SCD) sleeves immediately to improve venous return.' },
      { key: 'C', text: '<mark>Keep the client on bedrest, do NOT massage or compress the calf, notify the provider STAT for venous duplex ultrasound</mark>.' },
      { key: 'D', text: 'Ambulate the client rapidly down the hall to disperse blood pooling.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Unilateral calf pain/warmth/swelling indicates suspected <mark>deep vein thrombosis (DVT)</mark>; massaging, forcing Homans sign, applying SCDs, or ambulating risks dislodging a thrombus into a fatal <mark>pulmonary embolism</mark>.',
    distractorAudit: {
      A: 'Embolism Risk: Massaging or forcing dorsiflexion can break the thrombus loose.',
      B: 'Contraindicated Device: SCDs are prophylactic ONLY—never placed on an existing suspected DVT.',
      C: 'Correct Priority: Immobilize limb, forbid massage/SCDs, obtain STAT Doppler ultrasound & anticoagulation orders.',
      D: 'Embolism Hazard: Acute ambulation prior to therapeutic anticoagulation dislodges unstable DVT.'
    },
    masteryRule: 'Suspected DVT = Unilateral Swollen/Warm Calf → Bedrest, Elevate Gently, NO Massage, NO SCDs → STAT Ultrasound.'
  },
  {
    id: 'fn-ms-06',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>Braden Scale</mark> finding puts a bedbound client at the highest immediate pressure-injury risk requiring specialty airflow mattress placement?',
    cues: 'Braden Risk Score | <mark>Score ≤ 9 Very High Risk vs ≥ 19 Low Risk</mark>',
    options: [
      { key: 'A', text: 'Braden Score 21 with intact nutrition and full independent repositioning.' },
      { key: 'B', text: '<mark>Braden Score 8 (sensory impairment, continuous incontinence moisture, chairbound, shear, <50% meal intake)</mark>.' },
      { key: 'C', text: 'Braden Score 17 with occasional mild friction on heel.' },
      { key: 'D', text: 'Braden Score 19 with full protein intake.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'On the <mark>Braden Scale (6–23)</mark>, <mark>lower scores indicate HIGHER risk</mark>: ≤ 18 signals general risk and <mark>≤ 9 indicates very severe risk</mark>, demanding specialty redistribution surfaces and strict turning schedules.',
    distractorAudit: {
      A: 'Lowest Risk Trap: 21 is near the maximum healthy score (23).',
      B: 'Correct Recognition: Score 8 reflects compounded hypoxia, moisture maceration, malnutrition, and shear.',
      C: 'Mild Risk: 17 requires standard turning/skin protection, lower urgency than 8.',
      D: 'No Risk: >18 falls into low/no risk bracket.'
    },
    masteryRule: 'Braden Scale (6–23) Works Inverse to Danger: Lower Number = Worse Skin Breakdown Risk (≤ 9 Severe).'
  },
  {
    id: 'fn-ms-07',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When repositioning an immobile client higher up in bed, which nursing action prevents <mark>sacral shear injury</mark>?',
    cues: 'Shear Prevention | <mark>Lift vs Drag + HOB Angle</mark>',
    options: [
      { key: 'A', text: 'Slide the client straight upward on the drawsheet while the head of bed remains at 45°.' },
      { key: 'B', text: '<mark>Lower the head of bed flat (or ≤ 30°), use two staff/ceiling lift to lift cleanly off the sheet without dragging</mark>, and reposition to 30° lateral.' },
      { key: 'C', text: 'Pull firmly by the client’s axillae to prevent heel friction.' },
      { key: 'D', text: 'Insert an inflatable rubber donut ring under the sacrum after boosting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Shear occurs when deep bone slides downward while outer skin sticks to sheets (<mark>HOB > 30° or dragging</mark>), tearing fragile perforating sacral capillaries; lifting rather than dragging with HOB ≤ 30° protects deep tissue.',
    distractorAudit: {
      A: 'Gravity Shear Error: Pulling uphill against a 45° slope amplifies sacral tissue tearing.',
      B: 'Correct Biomechanics: Flat lift eliminates friction/shear, and 30° lateral tilt offloads bony trochanters and sacrum.',
      C: 'Joint/Nerve Injury: Pulling axillae damages brachial plexus nerves and shoulder capsules.',
      D: 'Ischemia Trap: Donut rings concentrate extreme ring pressure around tissue, worsening sacral necrosis.'
    },
    masteryRule: 'Never Drag Sheets, Never Use Donut Rings, Keep HOB ≤ 30° Unless Medically Required, Tilt 30° Side-Lying.'
  },
  {
    id: 'fn-ms-08',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which laboratory value most reliably reflects <mark>long-term nutritional status for healing a Stage 3 sacral pressure injury</mark>?',
    cues: 'Wound Healing Nutrition | <mark>Serum Albumin / Prealbumin & Protein</mark>',
    options: [
      { key: 'A', text: 'Serum potassium 4.1 mEq/L' },
      { key: 'B', text: '<mark>Serum albumin < 3.5 g/dL (e.g., 2.4 g/dL) and prealbumin < 15 mg/dL</mark>' },
      { key: 'C', text: 'Serum sodium 139 mEq/L' },
      { key: 'D', text: 'Serum amylase 65 U/L' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Collagen synthesis and granulation tissue require adequate protein, vitamin C, and zinc; <mark>albumin < 3.5 g/dL and prealbumin < 15 mg/dL</mark> signal protein malnutrition delaying wound repair.',
    distractorAudit: {
      A: 'Electrolyte Mismatch: Normal potassium does not measure protein nutrition.',
      B: 'Correct Marker: Low albumin/prealbumin predicts poor granulation and edema.',
      C: 'Normal Sodium: Does not gauge protein/caloric stores.',
      D: 'Pancreatic Enzyme Trap: Amylase assesses pancreas, not protein anabolism.'
    },
    masteryRule: 'Stage 3–4 Wound Repair = High Protein (1.2–1.5 g/kg) + Vitamin C + Zinc; Monitor Prealbumin/Albumin < 3.5.'
  },
  {
    id: 'fn-ms-09',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While providing foot hygiene to an older client with <mark>type 2 diabetes and peripheral neuropathy</mark>, which nursing action is contraindicated?',
    cues: 'Diabetic Foot Safety | <mark>Preventing Neuropathic Ulceration</mark>',
    options: [
      { key: 'A', text: 'Washing feet gently in lukewarm water tested first with wrist/thermometer and patting dry thoroughly between toes.' },
      { key: 'B', text: '<mark>Soaking feet in warm Epsom water for 20 minutes and trimming thick toenails curved deep at the corners</mark>.' },
      { key: 'C', text: 'Applying bland unscented lotion to dry heels while avoiding between the toes.' },
      { key: 'D', text: 'Using a hand mirror daily to inspect plantar soles for hidden blisters.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In diabetic neuropathy, <mark>prolonged soaking macerates fragile skin</mark> and <mark>curved deep nail trimming causes ingrown infections</mark>; diabetics use brief washes, file/trim straight across via podiatry, and keep toe webs dry.',
    distractorAudit: {
      A: 'Correct Hygiene: Testing temp protects insensate feet from burns, and drying webs prevents tinea.',
      B: 'Correct Hazard Identified: Soaking + deep corner trimming drive diabetic gangrene/amputation.',
      C: 'Correct Practice: Lotion seals heel cracks while dry webs prevent fungal maceration.',
      D: 'Correct Screening: Mirror checks catch early unnoticed trauma.'
    },
    masteryRule: 'Diabetic Feet: NO Soaking, NO Lotion Between Toes, NO Heating Pads, Podiatry Trims Thick Nails Straight Across.'
  },
  {
    id: 'fn-ms-10',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>right-sided hemiplegia and mild dysphagia</mark> following an ischemic stroke is ready for lunch. Which bedside positioning prevents silent aspiration?',
    cues: 'Dysphagia Feeding Safety | <mark>Upright 90° + Chin Tuck + Weak Side</mark>',
    options: [
      { key: 'A', text: 'Elevate head of bed to 30°, tilt neck backward slightly, and offer thin apple juice.' },
      { key: 'B', text: '<mark>Position upright 90° in chair/bed, place soft thickened food on the strong left side of tongue, and instruct chin-tuck swallow</mark>.' },
      { key: 'C', text: 'Provide a straw for clear water so liquid passes smoothly behind the tongue.' },
      { key: 'D', text: 'Lay client flat immediately after the last bite for comfort rest.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Eating at <mark>90° upright with chin-tuck narrows the airway entrance</mark> and protects the larynx, while placing thickened food on the <mark>unaffected side</mark> prevents silent pocketing in the weak cheek.',
    distractorAudit: {
      A: 'Aspiration Risk: 30° semi-Fowler, neck extension, and thin liquids invite immediate tracheal aspiration.',
      B: 'Correct Safe Swallow: 90° upright + strong side placement + chin tuck + 30-min post-meal elevation.',
      C: 'Aspiration Trap: Straws propel thin liquids rapidly past weak pharyngeal reflexes.',
      D: 'Reflux Risk: Keep upright ≥ 30 minutes after eating.'
    },
    masteryRule: 'Dysphagia Safety: Sit 90° (Remain 30m Post-Meal) + Chin Tuck + Strong Side Mouth Placement + Thickened Liquids (NO Straws).'
  },
  {
    id: 'fn-ms-11',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Recognize Cues',
    stem: 'Inspecting an immobilized dark-skinned client’s heel for early <mark>Stage 1 pressure injury</mark>, redness is difficult to see visually. Which assessment technique detects early tissue ischemia accurately?',
    cues: 'Dark Skin Pigmentation Assessment | <mark>Palpation + Temperature + Edema</mark>',
    options: [
      { key: 'A', text: 'Skip skin check unless skin peeling or drainage appears.' },
      { key: 'B', text: '<mark>Use oblique lighting to observe taut shiny/purplish hue and palpate for localized warmth, coolness, induration, or boggy texture</mark>.' },
      { key: 'C', text: 'Clean vigorously with alcohol to reveal underlying capillary blanching.' },
      { key: 'D', text: 'Assume Stage 1 pressure injuries do not occur unless pink skin is visible.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In darkly pigmented skin, erythema may appear <mark>purplish, bluish, or darkened</mark> rather than bright red; nurses rely on <mark>skin temperature change (warm early, cool late), firmness/induration, boggy edema, and localized pain</mark>.',
    distractorAudit: {
      A: 'Misses Early Stage: Waiting for open skin misses preventable Stage 1 interventions.',
      B: 'Correct Assessment: Tactile palpation + oblique lighting identifies early Stage 1 and Deep Tissue Injury accurately.',
      C: 'Tissue Damage: Alcohol dries skin without clarifying melanin pigmentation.',
      D: 'Assessment Bias: Pressure injury risk affects all skin tones equally.'
    },
    masteryRule: 'Dark Skin Early Stage 1/DTI: Compare Adjacent Temperature + Boggy/Indurated Texture + Purplish/Darkened Hue.'
  },
  {
    id: 'fn-ms-12',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When performing <mark>perineal hygiene</mark> for an immobile female client with diarrhea, how must the nurse direct every wipe stroke?',
    cues: 'Perineal Hygiene Direction | <mark>Urinary Meatus to Rectum</mark>',
    options: [
      { key: 'A', text: 'Back to front (rectum toward symphysis pubis) using one large washcloth.' },
      { key: 'B', text: '<mark>Front to back (urethral meatus toward rectum)</mark>, switching to a <mark>clean cloth section for each downward stroke</mark>.' },
      { key: 'C', text: 'Circular scrubbing around the labia and anus simultaneously.' },
      { key: 'D', text: 'Clean anal area first before wiping urinary catheter insertion site.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Wiping <mark>clean-to-dirty (front to back)</mark> with a fresh cloth area per stroke prevents transferring colonic <em>Escherichia coli</em> into the short female urethra.',
    distractorAudit: {
      A: 'UTI Source: Back-to-front drags fecal bacteria directly across the urinary meatus.',
      B: 'Correct Hygiene: Minimizes ascending E. coli urinary tract infection.',
      C: 'Contamination Hazard: Circular wiping mixes rectal and urethral flora.',
      D: 'Fecal Contamination: Rectum is always cleaned last.'
    },
    masteryRule: 'Perineal Hygiene = Front to Back (Cleanest Urethra → Dirtiest Rectum) With Fresh Cloth Section Each Stroke.'
  },
  {
    id: 'fn-ms-13',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>total parenteral nutrition (TPN) and severe immobility</mark> shows redness over the coccyx that turns white when pressed gently with a gloved finger (<mark>blanches cleanly</mark>) and returns pink immediately when released. What does this indicate?',
    cues: 'Blanching Test | <mark>Blanchable Erythema vs Stage 1 Nonblanchable</mark>',
    options: [
      { key: 'A', text: 'Stage 2 pressure injury requiring hydrocolloid dressing.' },
      { key: 'B', text: '<mark>Blanchable reactive hyperemia (intact microcirculation)</mark> — offload pressure immediately and recheck within 30–60 minutes.' },
      { key: 'C', text: 'Unstageable deep tissue pressure injury.' },
      { key: 'D', text: 'Normal healthy tissue needing no turning schedule changes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Blanchable erythema</mark> shows capillary flow is still intact (reactive hyperemia warning); prompt offloading prevents progression into <mark>non-blanchable Stage 1</mark> ischemia.',
    distractorAudit: {
      A: 'Over-Staged: Skin is intact and blanches.',
      B: 'Correct Recognition: Reactive hyperemia signals pressure needs relieving right now before irreversible tissue injury.',
      C: 'Wrong Tier: DTI presents as persistent purple/maroon intact skin or blood-filled blister.',
      D: 'Neglect Trap: Reactive hyperemia is the body’s first warning to increase turning frequency.'
    },
    masteryRule: 'Blanchable Redness = Intact Capillary Rebound Warning → Turn Immediately; Non-Blanchable = Stage 1 Injury.'
  },
  {
    id: 'fn-ms-14',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'While transferring a <mark>moderately obese postoperative client who has bilateral lower-extremity weakness</mark> from bed to chair, which action protects both client and nurse?',
    cues: 'Safe Patient Handling | <mark>Zero Manual Lift Rule</mark>',
    options: [
      { key: 'A', text: 'Use a manual two-person underarm hook lift to move rapidly.' },
      { key: 'B', text: '<mark>Use a mechanical full-body sling lift or sit-to-stand lift with at least two trained staff</mark>.' },
      { key: 'C', text: 'Bend sharply at the waist with feet close together to increase leverage.' },
      { key: 'D', text: 'Ask the client to pull briskly on the nurse’s neck for stability.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Safe patient handling guidelines prohibit manual full-weight lifting (> 35 lb threshold) when bilateral leg weakness impairs weight bearing; <mark>mechanical lift equipment</mark> prevents severe musculoskeletal injury and client drops.',
    distractorAudit: {
      A: 'Back & Shoulder Hazard: Manual axillary lifts injure both nurse lumbar spine and client rotator cuff.',
      B: 'Correct Safe Handling: Mechanical sling or sit-to-stand lift ensures safe transfer.',
      C: 'Wrong Mechanics: Bending waist with narrow stance causes lumbar disc herniation.',
      D: 'Fall & Injury Hazard: Hanging on the nurse’s neck risks cervical trauma and collapse.'
    },
    masteryRule: 'Unable to Bear Weight → Use Mechanical Lift; Manual Pivot Only for Alert Partially Weight-Bearing Clients With Gait Belt.'
  },
  {
    id: 'fn-ms-15',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Inspecting an immobile client’s ischial tuberosity, the nurse sees a <mark>deep crater extending completely through subcutaneous fat down to visible white tendon and bone</mark> with undermining at the 3 o’clock margin. How is this staged?',
    cues: 'Pressure Injury Staging | <mark>Visible Bone & Tendon + Undermining</mark>',
    options: [
      { key: 'A', text: 'Stage 2' },
      { key: 'B', text: 'Stage 3' },
      { key: 'C', text: '<mark>Stage 4</mark>' },
      { key: 'D', text: 'Suspected Deep Tissue Injury' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Direct exposure or palpation of <mark>fascia, muscle, tendon, ligament, cartilage, or bone</mark> defines a <mark>Stage 4 pressure injury</mark>, often accompanied by undermining and tunneling.',
    distractorAudit: {
      A: 'Wrong Depth: Stage 2 stops within dermis.',
      B: 'Wrong Depth: Stage 3 shows adipose fat without reaching muscle, tendon, or bone.',
      C: 'Correct Staging: Exposed tendon/bone confirms Stage 4.',
      D: 'Intact Surface Trap: DTI has unbroken skin or blood blister before open cratering.'
    },
    masteryRule: 'Visible Bone, Muscle, Tendon, or Cartilage = Stage 4 (Never "Reverse-Stage" Healing Wounds — Chart "Healing Stage 4").'
  },
  {
    id: 'fn-ms-16',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When teaching a client to stand and walk using a <mark>standard non-wheeled walker</mark>, what is the safest sequence?',
    cues: 'Walker Mechanics | <mark>Push Up From Armrests → Walk Into Frame</mark>',
    options: [
      { key: 'A', text: 'Pull on the walker frame bar from a low chair to pull yourself upright.' },
      { key: 'B', text: '<mark>Push up from the chair armrests to stand, grasp the walker grips, lift/move walker 6 inches ahead, step weak leg then strong leg</mark>.' },
      { key: 'C', text: 'Slide the walker 24 inches forward and hop both feet up to the front bar.' },
      { key: 'D', text: 'Keep elbows locked completely straight when bearing weight on walker grips.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pulling up on an unweighted walker tips it backward onto the client; clients <mark>push off the stable chair armrests</mark>, move the walker <mark>6–8 inches ahead</mark>, step weak leg into the frame first, and maintain 15°–30° elbow flexion.',
    distractorAudit: {
      A: 'Tip-Over Hazard: Unanchored walkers overturn backward immediately if pulled from seated.',
      B: 'Correct Safe Sequence: Stable chair push-up + 6-inch stride prevents backward or forward toppling.',
      C: 'Overreach Fall: Placing walker too far forward shifts center of gravity precariously.',
      D: 'Fit Error: Locked elbows strain wrists/shoulders; fit grips to greater trochanter for slight elbow bend.'
    },
    masteryRule: 'Walker Safety: NEVER Pull Up on Walker to Stand (Push From Chair Arms); Elbows Flexed 15°–30°; Step Into Walker.'
  },
  {
    id: 'fn-ms-17',
    domains: ['mobility-skin'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which outcome best validates effective <mark>immobility DVT and pneumonia prophylaxis</mark> in a bedbound postoperative client?',
    cues: 'Immobility Prevention Outcomes | <mark>Lung Clear + Calf Symmetry</mark>',
    options: [
      { key: 'A', text: 'Oral intake of 900 mL/day and turning every 6 hours.' },
      { key: 'B', text: '<mark>Lungs clear bilaterally, incentive spirometry reaching target 1,750 mL, equal bilateral calf circumferences without tenderness</mark>.' },
      { key: 'C', text: 'Client remains asleep uninterrupted in supine position for 8 hours overnight.' },
      { key: 'D', text: 'Presence of trace pitting pedal edema at ankles only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clear lung fields with target inspiratory volumes confirm atelectasis prevention, while symmetrical non-tender calves show zero clinical DVT progression.',
    distractorAudit: {
      A: 'Inadequate Targets: Turning q6h risks Stage 3 ulcers; 900 mL fluids risks dehydration viscosity.',
      B: 'Correct Outcome: Measurable cardiopulmonary and vascular immobility targets achieved.',
      C: 'Immobility Risk: Unmoved supine immobility promotes pooled secretions and sacral breakdown.',
      D: 'Venous Congestion: Dependent edema suggests stasis rather than healthy clearance.'
    },
    masteryRule: 'Immobility Prophylaxis Targets: q2h Turning, Hourly IS (10 Breaths), SCDs/Enoxaparin, Equal Non-Tender Calves.'
  },
  {
    id: 'fn-ms-18',
    domains: ['mobility-skin'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which measures effectively prevent <mark>facility-acquired pressure injuries</mark> in an elderly paralyzed stroke client? (Select all that apply.)',
    cues: 'Pressure Injury Prevention Bundle | <mark>Repositioning • Nutrition • Microclimate</mark>',
    options: [
      { key: 'A', text: 'Reposition in bed at least <mark>every 2 hours</mark> (and shift weight every 15 minutes in a chair, or limit chair sitting to <2 hours).' },
      { key: 'B', text: 'Place pillows directly beneath the calves so <mark>heels float free off the mattress</mark>.' },
      { key: 'C', text: 'Massage reddened sacral bony prominences briskly every shift to boost circulation.' },
      { key: 'D', text: 'Provide high-protein nutritional supplements and manage incontinence immediately with barrier cream.' },
      { key: 'E', text: 'Apply thick petroleum ointment inside skin folds to trap sweat.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'Preventive care uses <mark>q2h turning / q15m chair shifting, calf-supported heel floating, rapid incontinence barrier protection, and protein adequacy</mark> while avoiding destructive bony massage.',
    distractorAudit: {
      A: 'Correct Standard: Unloads compressed capillaries before hypoxic cell necrosis.',
      B: 'Correct Standard: Pillows under lower legs suspend fragile heels free of friction.',
      C: 'Tissue Destruction: Massaging reddened areas ruptures ischemic capillaries.',
      D: 'Correct Standard: Protects epidermal pH from fecal/urinary maceration.',
      E: 'Fungal Hazard: Heavy moisture-trapping ointments worsen candidal intertrigo in deep skin folds.'
    },
    masteryRule: 'Prevent Ulcers: Float Heels, Turn q2h, High Protein, Barrier Cream — NEVER Massage Red Bony Prominences.'
  },
  {
    id: 'fn-ms-19',
    domains: ['mobility-skin'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>severe generalized immobility</mark> is receiving daily <mark>passive range-of-motion (PROM)</mark> exercises. Which nursing actions are safe and accurate? (Select all that apply.)',
    cues: 'PROM Exercise Safety | <mark>Support Joint • Stop at Pain/Spasm</mark>',
    options: [
      { key: 'A', text: 'Support the extremity directly above and below the joint being moved.' },
      { key: 'B', text: 'Stop advancing the joint immediately if the client voices <mark>sharp pain or muscle spasticity resists</mark>.' },
      { key: 'C', text: 'Push firmly slightly past resistance to break early contractures rapidly.' },
      { key: 'D', text: 'Repeat smooth gentle motions 3–5 times per joint twice daily while encouraging client breathing (avoiding Valsalva).' },
      { key: 'E', text: 'Perform forceful hip flexion on a painful swollen red lower extremity.' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pathoRationale: 'Safe PROM cups <mark>above and below the joint</mark>, pauses at any <mark>pain or spastic barrier</mark>, and moves smoothly without breath-holding.',
    distractorAudit: {
      A: 'Correct Support: Protects ligaments and joint capsules from torque stress.',
      B: 'Correct Safety Stop: Forcing past pain/spasm fractures osteoporotic bone or tears tendons.',
      C: 'Trauma Hazard: Aggressive stretching tears muscle fibers.',
      D: 'Correct Technique: Smooth breathing prevents blood pressure surges.',
      E: 'DVT/Dislocation Hazard: Swollen tender legs must be assessed for DVT or arthritis before joint movement.'
    },
    masteryRule: 'PROM = Cup Above & Below Joint + Move Smoothly + Never Force Past Pain or Spasticity.'
  },
  {
    id: 'fn-ms-20',
    domains: ['mobility-skin'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'When applying <mark>graduated compression stockings (TED hose)</mark> and <mark>sequential compression devices (SCDs)</mark>, which practices are correct? (Select all that apply.)',
    cues: 'Venous Return Prophylaxis | <mark>Smoothing • Timing • Skin Checks</mark>',
    options: [
      { key: 'A', text: 'Measure calf and thigh circumference cleanly and apply TED hose <mark>before the client gets out of bed in the morning</mark>.' },
      { key: 'B', text: 'Roll tight elastic stocking tops halfway down below the knee if they feel tight.' },
      { key: 'C', text: 'Remove compression stockings daily for skin/pedal pulse assessment and ensure <mark>zero wrinkles or creases</mark>.' },
      { key: 'D', text: 'Avoid putting SCD sleeves on limbs with suspected DVT, open weeping venous ulcers, or severe arterial ischemia.' },
      { key: 'E', text: 'Confirm two fingers fit snugly underneath each SCD Velcro strap.' }
    ],
    correctKeys: ['A', 'C', 'D', 'E'],
    pathoRationale: 'TED hose go on supine before dependent edema forms, lie completely wrinkle-free, come off daily for neurovascular checks, and never compress existing DVTs or ischemic arterial feet.',
    distractorAudit: {
      A: 'Correct Timing: Morning supine sizing minimizes tissue edema distortion.',
      B: 'Tourniquet Hazard: Rolling down creates a tight elastic band obstructing popliteal venous return.',
      C: 'Correct Check: Wrinkles produce linear pressure necrosis.',
      D: 'Correct Contraindication: Prevents thrombus embolization and arterial skin breakdown.',
      E: 'Correct Fit: Two-finger clearance guarantees venous flow without compartment compression.'
    },
    masteryRule: 'Compression Hose: Put On Early Supine, Zero Wrinkles, Never Roll Down Top Band; Check Two-Finger SCD Fit.'
  },
  {
    id: 'fn-ms-21',
    domains: ['mobility-skin'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which dressing selections match the correct evidence-based wound healing environment? (Select all that apply.)',
    cues: 'Wound Dressing Match | <mark>Moisture Balance Principles</mark>',
    options: [
      { key: 'A', text: 'Dry shallow Stage 2 clean wound: <mark>Hydrocolloid or transparent film</mark> to retain natural moisture.' },
      { key: 'B', text: 'Moderately draining deep Stage 3 ulcer: <mark>Calcium alginate or hydrofiber/foam</mark> to absorb heavy exudate.' },
      { key: 'C', text: 'Necrotic yellow slough needing autolytic softening: <mark>Hydrogel</mark> covered with secondary barrier.' },
      { key: 'D', text: 'Fragile Stage 2 skin tear in elderly adult: Tight aggressive adhesive paper tape directly over flap.' },
      { key: 'E', text: 'Clean surgical closed incision: Dry sterile gauze or transparent film kept intact initially per surgeon.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Modern wound care matches dressing absorbency to exudate: <mark>hydrate dry wounds (hydrogel/hydrocolloid)</mark>, <mark>wick heavy exudate (alginate/foam)</mark>, and protect fragile elderly tears with non-adherent silicone.',
    distractorAudit: {
      A: 'Correct Match: Seals dry shallow bed in balanced moist granulation environment.',
      B: 'Correct Match: Alginates/foams absorb high exudate and prevent periwound maceration.',
      C: 'Correct Match: Hydrogels donate moisture to soften dry necrotic/sloughy bases.',
      D: 'Skin Rip Hazard: Aggressive tape strips fragile epidermis when removed; use silicone border or tubular wrap.',
      E: 'Correct Match: Protects primary epithelialization closure.'
    },
    masteryRule: 'Dry Wound = Add Moisture (Hydrogel); Wet Exudate Wound = Absorb (Alginate/Foam); Intact Red = Film/Hydrocolloid.'
  },
  {
    id: 'fn-ms-22',
    domains: ['mobility-skin'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which nursing actions uphold proper body mechanics and posture when caring for clients at the bedside? (Select all that apply.)',
    cues: 'Nurse Ergonomics | <mark>Wide Base • Bed Height • Pivot Feet</mark>',
    options: [
      { key: 'A', text: 'Raise the hospital bed height to <mark>waist/elbow level</mark> before giving bed baths or wound dressings.' },
      { key: 'B', text: 'Stand with feet shoulder-width apart, one foot slightly ahead, flexing <mark>hips and knees rather than twisting the lumbar spine</mark>.' },
      { key: 'C', text: 'Pivot the entire body with feet rather than rotating the torso while holding weight.' },
      { key: 'D', text: 'Hold heavy linen bundles far out in front of the abdomen to stay clean.' },
      { key: 'E', text: 'Pull objects smoothly toward the center of gravity whenever feasible rather than pushing with leg weight.' }
    ],
    correctKeys: ['A', 'B', 'C'],
    pathoRationale: 'Safe mechanics bring work to <mark>waist level</mark>, widen the base of support using <mark>leg quadriceps</mark>, and <mark>pivot feet</mark> without lumbar twisting; holding loads close and <mark>pushing rather than pulling</mark> uses large leg muscles safely.',
    distractorAudit: {
      A: 'Correct Height: Eliminates prolonged spinal forward flexion.',
      B: 'Correct Posture: Quadriceps absorb load safely.',
      C: 'Correct Pivot: Prevents torsional disc injury.',
      D: 'Lever Strain: Extended arms magnify lumbar torque tenfold—hold close to center of gravity.',
      E: 'Biomechanics Error: Pushing/sliding weight with body momentum puts less strain on spine than pulling backward.'
    },
    masteryRule: 'Ergonomics: Bed at Waist, Wide Stance, Bend Knees, Hold Close, Pivot Feet, Push Rather Than Pull.'
  },

  // ==================== DOMAIN 5: safety-restraints (17 Single + 4 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'fn-sr-01',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An older client recovering from hip surgery repeatedly tries to pull out his indwelling Foley catheter and climb over bed rails at 0200. What must the nurse try <mark>FIRST</mark> before requesting a physical restraint order?',
    cues: 'Least Restrictive Alternatives | <mark>Restlessness/Confusion at 0200</mark>',
    options: [
      { key: 'A', text: 'Apply bilateral soft wrist restraints first and call the provider in the morning.' },
      { key: 'B', text: '<mark>Assess pain/hypoxia/bladder fullness, move client closer to nurses’ station, conceal catheter tubing under gown/binder, and use bed-exit alarm</mark>.' },
      { key: 'C', text: 'Raise all four side rails simultaneously to create a safe enclosure.' },
      { key: 'D', text: 'Administer haloperidol 5 mg IV without a specific acute psychosis assessment.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Physical and chemical restraints are strictly a <mark>last resort</mark>; acute 0200 agitation frequently stems from <mark>hypoxia, pain, or bladder retention</mark> and must be resolved via root-cause assessment and non-restraint distractors.',
    distractorAudit: {
      A: 'Illegal Action: Behavioral/non-emergent restraints require assessment and immediate MD order; restraints never precede alternatives.',
      B: 'Correct Safety Priority: Addresses underlying physiological triggers and uses non-restrictive camouflage/proximity.',
      C: 'Fatal Entrapment Trap: Raising all 4 bed rails on an attempting-to-exit client constitutes an illegal restraint causing asphyxiation falls.',
      D: 'Chemical Restraint Abuse: Sedating elderly confusion risks falls and fatal arrhythmias.'
    },
    masteryRule: 'Restraints Are Last Resort ONLY: Treat Root Hypoxia/Pain/Bladder + Camouflage Lines + Sit Near Desk First (4 Side Rails Up = Restraint!).'
  },
  {
    id: 'fn-sr-02',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When applying medically ordered soft wrist restraints to an intubated ICU client pulling at an endotracheal tube, which tying rule is mandatory?',
    cues: 'Restraint Attachment Mechanics | <mark>Movable Bed Frame + Quick-Release Knot</mark>',
    options: [
      { key: 'A', text: 'Tie straps with a tight double-square knot onto the upper movable bed side rails.' },
      { key: 'B', text: '<mark>Secure straps with a quick-release slip knot to the movable bed frame (never side rails)</mark> allowing 2 fingers under cuff.' },
      { key: 'C', text: 'Anchor straps to the fixed outer metal wall headboard so bed elevation cannot shift tension.' },
      { key: 'D', text: 'Pin both wrist cuffs together tightly across the chest.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Straps must tie to the <mark>movable portion of the bed frame</mark> (moves smoothly with the mattress when HOB rises/lowers) using a <mark>quick-release slip knot</mark> that frees instantly in cardiac arrest or fire.',
    distractorAudit: {
      A: 'Double Hazard: Square knots jam under tension, and side rails tear limbs when lowered.',
      B: 'Correct Legal Standard: Quick-release knot + movable frame + 2-finger slack.',
      C: 'Hanging/Pull Hazard: Tying to an immovable frame tears arms when elevating/lowering bed height.',
      D: 'Circulation Injury: Pinning across chest restricts breathing and compresses wrists.'
    },
    masteryRule: 'Tie Restraints to Movable Bed Frame (NEVER Side Rails) Using Quick-Release Slip Knot + Two-Finger Clearance.'
  },
  {
    id: 'fn-sr-03',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Under Joint Commission and CMS standards for <mark>violent/self-destructive behavioral restraints</mark>, how soon must a physician or LIP evaluate the client face-to-face after emergency application?',
    cues: 'Behavioral vs Non-Behavioral Restraint Law | <mark>Face-to-Face Timelines</mark>',
    options: [
      { key: 'A', text: 'Within 24 hours' },
      { key: 'B', text: '<mark>Within 1 hour</mark>' },
      { key: 'C', text: 'Within 4 hours' },
      { key: 'D', text: 'Within 12 hours' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Violent/behavioral restraints require an immediate <mark>in-person (face-to-face) evaluation within 1 hour</mark>, with order renewals q4h (adults), q2h (ages 9–17), or q1h (<9), whereas non-violent medical-surgical restraints allow up to 24h renewal.',
    distractorAudit: {
      A: 'Non-Violent Rule Trap: 24 hours applies only to non-violent medical-surgical line-protection renewal.',
      B: 'Correct Behavioral Law: Violent behavioral restraint mandates face-to-face evaluation within 1 hour.',
      C: 'Adult Order Cap Trap: 4 hours is the maximum renewal window for an adult behavioral restraint order, not initial evaluation.',
      D: 'Non-Compliant Delay: Exceeds maximum federal legal limits.'
    },
    masteryRule: 'Violent Restraints = Face-to-Face ≤ 1 Hr (Renew q4h Adult / q2h Teen / q1h Child); Non-Violent = Renew q24h.'
  },
  {
    id: 'fn-sr-04',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During bedside care, a small electrical flame erupts inside a client’s bedside suction motor and smoke fills the room. Following the <mark>RACE</mark> protocol, what does the nurse do FIRST?',
    cues: 'Hospital Fire Safety | <mark>RACE Priority Action</mark>',
    options: [
      { key: 'A', text: 'Run immediately to pull the hallway red fire alarm box before entering the smoky room.' },
      { key: 'B', text: '<mark>Rescue/remove the client horizontally out of the immediate fire room to safety</mark>.' },
      { key: 'C', text: 'Use a Class A water extinguisher on the sparking electric wall motor.' },
      { key: 'D', text: 'Open the room window widely to clear toxic smoke.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>R = Rescue</mark> any endangered client out of the immediate danger zone first, followed by <mark>A = Alarm</mark>, <mark>C = Contain</mark> (close doors/shut oxygen per directive), and <mark>E = Extinguish/Evacuate</mark>.',
    distractorAudit: {
      A: 'Wrong Order: Leaving a trapped client inside a burning room to pull an alarm violates R-first priority.',
      B: 'Correct RACE First Step: Remove client safely beyond smoke/fire doors immediately.',
      C: 'Electrocution Hazard: Water on electrical fires conducts fatal current (use Class C CO2/dry chemical).',
      D: 'Draft Hazard: Opening windows feeds oxygen to fire flames and violates Containment.'
    },
    masteryRule: 'RACE: Rescue Client → Alarm → Contain (Close Doors) → Extinguish (PASS) With Class C for Electrical.'
  },
  {
    id: 'fn-sr-05',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A hospitalized client with a history of <mark>tonic-clonic epilepsy</mark> abruptly cries out, loses consciousness, stiffens, and begins rhythmic jerking in bed. What is the nurse’s PRIORITY bedside action?',
    cues: 'Active Tonic-Clonic Seizure | <mark>Protect Head + Side-Lying Airway</mark>',
    options: [
      { key: 'A', text: 'Insert a padded oral tongue depressor rapidly between clenched teeth.' },
      { key: 'B', text: 'Hold extremities firmly against the mattress to prevent fracture.' },
      { key: 'C', text: '<mark>Turn the client gently onto their side (lateral recovery), cushion head, loosen tight collar, and time seizure duration</mark>.' },
      { key: 'D', text: 'Immediately leave the bedside to call pharmacy for oral phenytoin.' }
    ],
    correctKeys: ['C'],
    pathoRationale: '<mark>Lateral positioning</mark> drains oral secretions away from the airway without inserting anything into clenched jaws; timing tracks status epilepticus (> 5 minutes).',
    distractorAudit: {
      A: 'Lethal Airway Trap: Prying jaws breaks teeth, lacerates the tongue, and triggers airway obstruction.',
      B: 'Fracture Hazard: Restraining violent clonic muscles causes muscle tears and bone fractures.',
      C: 'Correct Seizure Care: Side-lying prevents aspiration, padding prevents head trauma, and timing alerts status epilepticus.',
      D: 'Abandonment Error: Never leave an actively seizing client unattended; hit call bell and give IV/rectal rescue med if > 5 min.'
    },
    masteryRule: 'Active Seizure = Turn Lateral, Pad Head, Loosen Collar, Time Duration, Stay Present — NEVER Insert Anything in Mouth or Restrain.'
  },
  {
    id: 'fn-sr-06',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A home-health nurse evaluates a family’s readiness for <mark>continuous home oxygen concentrator therapy (2 L/min NC)</mark>. Which statement by the spouse signals an urgent fire-safety hazard requiring immediate re-teaching?',
    cues: 'Home Oxygen Safety | <mark>Ignition Sources • Static • Petroleum Gel</mark>',
    options: [
      { key: 'A', text: '"I hung No Smoking signs on our front door and keep the tank upright 6 feet away from our space heater."' },
      { key: 'B', text: '"His nostrils looked dry from the cannula, so I rubbed <mark>Vaseline petroleum jelly inside both nares</mark>."' },
      { key: 'C', text: '"We switched his blanket from synthetic fleece to pure 100% cotton sheets."' },
      { key: 'D', text: '"We keep a backup cylinder secured upright in a wheeled metal cart away from sunlight."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Oxygen supports violent combustion of oil-based hydrocarbons; <mark>petroleum jelly (Vaseline), lip balms, oil-based lotions, and alcohol/nail polish remover</mark> ignite rapidly in oxygen-enriched airways (use <mark>water-soluble lubricant</mark> instead).',
    distractorAudit: {
      A: 'Correct Safety: ≥5–6 feet clearance from heat/flames + warning signage meets fire safety.',
      B: 'Correct Hazard Caught: Oil-based Vaseline reacts explosively under pressurized oxygen (switch to water-based gel).',
      C: 'Correct Safety: Cotton eliminates static electricity sparks created by wool/synthetics.',
      D: 'Correct Safety: Upright storage prevents valve fracture projectiles.'
    },
    masteryRule: 'Home O2 Fire Rules: Water-Soluble Gel Only (NO Vaseline), 100% Cotton (NO Wool/Synthetics), ≥ 6–10 Ft From Flames/Sparks.'
  },
  {
    id: 'fn-sr-07',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which hospitalized client scores highest on the <mark>Morse Fall Scale</mark> and demands immediate <mark>High Fall-Risk</mark> bundle activation?',
    cues: 'Morse Fall Risk Assessment | <mark>Prior Fall + Gait + Meds + Confusion</mark>',
    options: [
      { key: 'A', text: '28-year-old post-appendectomy with normal gait, alert orientation, and no IV access.' },
      { key: 'B', text: '82-year-old admitted after a fall 2 weeks ago, using a cane, receiving <mark>IV furosemide and evening lorazepam, and forgetting to call before standing</mark>.' },
      { key: 'C', text: '55-year-old alert client on oral antibiotics who uses the call light reliably.' },
      { key: 'D', text: '42-year-old scheduled for elective knee MRI who ambulates steadily.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Multiple compounded predictors—<mark>recent fall history (+25), secondary diagnosis (+15), ambulatory aid (+15), IV therapy (+20), weak/impaired gait (+10–20), and altered cognitive awareness (+15)</mark>—plus nocturia/sedation spike Morse score well over 45 (High Risk).',
    distractorAudit: {
      A: 'Low Risk: Minimal comorbidities and intact ambulation.',
      B: 'Correct High-Risk Cluster: History of falls + IV diuretic urgency + benzo sedation + cognitive impairment.',
      C: 'Low Risk: Reliable call-light compliance and normal cognition.',
      D: 'Low Risk: Steady independent mobility.'
    },
    masteryRule: 'Highest Fall Predictors: Prior Fall History + Diuretics/Sedatives + Altered Judgment ("Forgets Limitations") + Gait Aid.'
  },
  {
    id: 'fn-sr-08',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During care of a restrained ICU client, the nurse observes <mark>pale, cool fingers and sluggish capillary refill (4 seconds)</mark> distal to the right soft wrist cuff. What is the immediate priority action?',
    cues: 'Restraint Neurovascular Crisis | <mark>Pale Cool Fingers + Cap Refill 4 Sec</mark>',
    options: [
      { key: 'A', text: 'Document findings and schedule recheck in 2 hours.' },
      { key: 'B', text: '<mark>Release the restraint immediately, reposition/assess radial pulse and skin perfusion, and restore blood flow</mark>.' },
      { key: 'C', text: 'Apply a warm heating pad tightly around the bound fingers.' },
      { key: 'D', text: 'Tighten the strap slightly to prevent further sliding down toward the wrist.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Pallor, coolness, and delayed capillary refill distal to a restraint indicate <mark>impaired arterial/venous perfusion</mark> risking ischemic nerve damage; immediate release and vascular restoration are mandatory.',
    distractorAudit: {
      A: 'Negligent Delay: Leaving a limb ischemic for 2 hours causes permanent nerve palsy.',
      B: 'Correct Priority: Immediate removal restores vascular flow and relieves compression.',
      C: 'Thermal Burn Risk: Heating ischemic tissue accelerates metabolic necrosis.',
      D: 'Harmful Escalation: Tightening further occludes radial/ulnar blood flow.'
    },
    masteryRule: 'Restraint Circulation Loss (Cool/Pale/Numb/Slow Cap Refill) → Release Immediately and Restore Perfusion.'
  },
  {
    id: 'fn-sr-09',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client begins sliding rapidly toward the floor while the nurse is assisting with ambulation using a <mark>gait belt</mark>. How should the nurse protect both the client and their own spine?',
    cues: 'Interrupted Fall Technique | <mark>Ease Down Nurse’s Thigh</mark>',
    options: [
      { key: 'A', text: 'Pull forcefully straight upward on the gait belt to yank the client back onto their feet.' },
      { key: 'B', text: 'Step away completely so the client hits only clean carpet rather than equipment.' },
      { key: 'C', text: '<mark>Widen stance, hold gait belt securely, pull client close against nurse’s hip, and slide client smoothly down the extended leg to the floor protecting their head</mark>.' },
      { key: 'D', text: 'Twist abruptly toward the hallway handrail while locking knees.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Once gravity overcomes upright balance, never attempt to yank a falling adult upward; <mark>guide the fall gently down the nurse’s braced leg</mark> to protect the client’s cranium and hips, then assess before moving.',
    distractorAudit: {
      A: 'Injury Trap: Trying to reverse mid-fall weight causes severe lumbar disk herniation and dropped head trauma.',
      B: 'Abandonment Injury: Letting go drops the client unprotected onto skull/hips.',
      C: 'Correct Safe Descent: Controls descent velocity, prevents skull impact, and calls for post-fall assessment.',
      D: 'Spinal Injury: Twisting under falling weight guarantees severe nurse back injury.'
    },
    masteryRule: 'During a Fall: Never Fight Gravity Upward → Brace Wide Leg, Pull Close, Slide Smoothly Down Protecting Head → Assess Before Lifting.'
  },
  {
    id: 'fn-sr-10',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Following a client fall in the hallway, the nurse performs an immediate neurologic and musculoskeletal screen and helps transfer the client back to bed safely. What documentation rule applies to the <mark>incident (variance) report</mark>?',
    cues: 'Fall Event Documentation | <mark>EHR Clinical Note vs Risk Report</mark>',
    options: [
      { key: 'A', text: 'Attach a copy of the incident report inside the progress notes and write "Incident report filed."' },
      { key: 'B', text: '<mark>Chart objective fall circumstances, neuro/injury exam, vitals, and provider notification in the EHR; submit the separate incident report strictly to Risk Management</mark>.' },
      { key: 'C', text: 'Omit the fall entirely from the EHR if no fracture occurred on X-ray.' },
      { key: 'D', text: 'Include only the UAP’s name as blame in the medical chart.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Incident reports are internal <mark>confidential quality-improvement documents</mark> excluded from the patient chart; the EHR strictly documents factual clinical events, exam findings, and provider orders.',
    distractorAudit: {
      A: 'Discoverability Error: Mentioning an incident report in the chart waives peer-review legal privilege.',
      B: 'Correct Practice: Separates clinical charting (EHR) from confidential quality tracking (Risk Management).',
      C: 'Omission Fraud: Every fall requires thorough clinical assessment and chart documentation regardless of X-ray outcome.',
      D: 'Unprofessional Blame: Charts must stay non-punitive and factually clinical.'
    },
    masteryRule: 'EHR = Clinical Facts, Exam, Vitals & MD Call; Incident Report = Confidential Quality System (NEVER Mention Inside EHR).'
  },
  {
    id: 'fn-sr-11',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse prepares to extinguish a small wastebasket fire near a hallway exit using the <mark>PASS</mark> sequence. Which steps reflect correct extinguisher use?',
    cues: 'PASS Extinguisher Sequence | <mark>Pin • Aim • Squeeze • Sweep</mark>',
    options: [
      { key: 'A', text: 'Pull pin → Aim nozzle directly at the top orange flames → Squeeze → Hold steady.' },
      { key: 'B', text: '<mark>Pull the pin → Aim low at the base of the fire → Squeeze the handle → Sweep side to side at the base</mark>.' },
      { key: 'C', text: 'Point nozzle vertically upward to cool rising smoke first.' },
      { key: 'D', text: 'Sweep backward from top flames down toward the carpet.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Extinguishing agents starve the fuel source ONLY when directed at the <mark>base of the fire</mark> using a continuous <mark>side-to-side sweeping motion</mark>.',
    distractorAudit: {
      A: 'Ineffective Target: Aiming at high upper flames misses the burning fuel base.',
      B: 'Correct PASS: Pull → Aim at Base → Squeeze → Sweep side to side.',
      C: 'Ineffective Spray: Spraying smoke fails to douse burning embers.',
      D: 'Spreading Hazard: Sweeping downwards spreads embers unpredictably.'
    },
    masteryRule: 'PASS = Pull Pin, Aim at BASE of Fire, Squeeze Lever, Sweep Side to Side.'
  },
  {
    id: 'fn-sr-12',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse notices a <mark>frayed electrical cord with exposed copper wires</mark> on a client’s motorized IV infusion pump during med pass. What is the priority action?',
    cues: 'Electrical Safety | <mark>Damaged Insulation on Clinical Pump</mark>',
    options: [
      { key: 'A', text: 'Wrap black electrical tape tightly around the exposed wire and finish the shift.' },
      { key: 'B', text: 'Switch the pump to battery mode and leave it plugged in at the wall.' },
      { key: 'C', text: '<mark>Transition the infusion onto a safe replacement pump, unplug by grasping the firm plug (not cord), tag "Out of Service," and send to Biomedical Engineering</mark>.' },
      { key: 'D', text: 'Plug the frayed pump into a three-prong extension adapter.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'Exposed electrical wiring risks <mark>microshock arrhythmias and hospital fire</mark>; immediately remove damaged equipment from service safely, swap the client’s pump without interrupting critical drips, and tag for BioMed.',
    distractorAudit: {
      A: 'Fire/Shock Violation: Nursing staff may never field-repair medical electrical cords.',
      B: 'Wall Hazard: Leaving a frayed cord plugged in keeps live AC voltage energized at the wall.',
      C: 'Correct Protocol: Protects patient infusion continuity while safely removing electrocution/fire hazard.',
      D: 'Amplified Risk: Extension adapters increase grounding faults.'
    },
    masteryRule: 'Damaged Equipment: Pull by Plug (Not Cord), Swap Safe Unit, Tag Out of Service, Send to BioMed.'
  },
  {
    id: 'fn-sr-13',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which medication change on an elderly inpatient’s MAR poses the <mark>greatest nocturnal fall hazard</mark> requiring preventive toileting and low-bed precautions?',
    cues: 'Medication-Induced Fall Risk | <mark>Nighttime Diuretic + Benzodiazepine</mark>',
    options: [
      { key: 'A', text: 'Scheduled morning levothyroxine 50 mcg PO at 0700.' },
      { key: 'B', text: 'Evening <mark>oral furosemide 40 mg at 2000 paired with zolpidem 5 mg at bedtime</mark>.' },
      { key: 'C', text: 'Daily vitamin D3 1,000 units with lunch.' },
      { key: 'D', text: 'Topical artificial tears every 6 hours.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Evening loop diuretics trigger <mark>urgent 0200 nocturia</mark> right as sedative-hypnotics peak (<mark>zolpidem ataxia/orthostasis</mark>), creating the classic nighttime hospital fall trap (avoid giving diuretics late evening when feasible).',
    distractorAudit: {
      A: 'Low Fall Risk: Morning levothyroxine does not impair balance or trigger nocturia.',
      B: 'Correct Culprit: Nocturnal urinary urgency + hypnotic sedation + orthostatic volume drop = maximal fall risk.',
      C: 'Safe Supplement: No sedation or urgency effect.',
      D: 'Minimal Impact: Ocular lubricants do not cause nocturnal syncope.'
    },
    masteryRule: 'Give Diuretics in Early Morning/Afternoon; Hold High-Risk Sedative Hypnotics in Elderly (Beers Risk).'
  },
  {
    id: 'fn-sr-14',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse teaches parents of a newborn about safe sleep (<mark>Sudden Infant Death Syndrome / SIDS</mark> prevention) before hospital discharge. Which parental behavior requires immediate correction?',
    cues: 'Pediatric Home Safety | <mark>Safe Sleep ABCs</mark>',
    options: [
      { key: 'A', text: 'Placing the newborn on their back on a firm crib mattress with only a fitted sheet.' },
      { key: 'B', text: 'Using a breathable wearable sleep sack instead of loose blankets.' },
      { key: 'C', text: '<mark>Adding padded crib bumpers, a soft wedge positioner, and a plush stuffed animal inside the crib</mark>.' },
      { key: 'D', text: 'Room-sharing (baby in own bassinet beside parent bed) for the first 6 months.' }
    ],
    correctKeys: ['C'],
    pathoRationale: 'AAP Safe Sleep dictates <mark>Alone, on their Back, in a bare Crib</mark>; crib bumpers, wedges, pillows, loose blankets, and stuffed toys cause infant suffocation and entrapment.',
    distractorAudit: {
      A: 'Correct Practice: Supine on firm fitted sheet is gold-standard SIDS prevention.',
      B: 'Correct Practice: Wearable sleep sacks keep infants warm without facial obstruction.',
      C: 'Correct Hazard Caught: Bumpers, wedges, and plush toys are suffocation traps.',
      D: 'Correct Practice: Room-sharing (not bed-sharing) drops SIDS risk up to 50%.'
    },
    masteryRule: 'Safe Infant Sleep = ABC (Alone, Back, bare Crib) + Smoke-Free Home + Room-Sharing Without Bed-Sharing.'
  },
  {
    id: 'fn-sr-15',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'When caring for a client receiving <mark>internal cervical brachytherapy (sealed radiation implant)</mark>, which nurse/visitor safety rule is mandatory?',
    cues: 'Radiation Safety | <mark>Time • Distance • Lead Shielding</mark>',
    options: [
      { key: 'A', text: 'Cluster nursing tasks gently, stay ≥ 45 minutes continuously for companionship, and allow pregnant relatives brief bedside visits.' },
      { key: 'B', text: '<mark>Assign private room with lead apron shielding, limit direct bedside time (≤ 30 min/shift), keep ≥ 6 feet distance when speaking, and prohibit children/pregnant visitors</mark>.' },
      { key: 'C', text: 'Flush double-gloved hands if radioactive urine spills, and dispose of all linen in regular hallway laundry.' },
      { key: 'D', text: 'Pick up a dislodged radioactive cylinder directly using gloved fingers and return it cleanly into the applicator.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Internal sealed radiation emits gamma rays requiring <mark>Time (≤ 30 min/shift), Distance (≥ 6 ft), Shielding (lead apron)</mark>, dosimeter badge rotation, and strict exclusion of pregnant staff/visitors and children < 18.',
    distractorAudit: {
      A: 'Radiation Hazard: Prolonged exposure and pregnant visitors endanger fetal tissue.',
      B: 'Correct ALARA Standard: Enforces Time, Distance, Shielding, and dosimeter tracking.',
      C: 'Contamination Confusion: Sealed internal implants do NOT make urine radioactive (unlike unsealed I-131), though linens stay inside room until implant removal.',
      D: 'Acute Burn Error: NEVER touch a dislodged radioactive source directly—use long-handled forceps to drop into a lead-lined container!'
    },
    masteryRule: 'Sealed Radiation = Time (≤30m), Distance (6 ft), Lead Shield, NO Pregnant/Minors; Dislodged Source = Long-Handled Forceps + Lead Pig.'
  },
  {
    id: 'fn-sr-16',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An ambulatory adult client has a history of <mark>severe generalized latex allergy (anaphylaxis to balloons and bananas/avocados)</mark> scheduled for cystoscopy. Which operating-room supply poses an immediate hazard?',
    cues: 'Latex Cross-Sensitivity | <mark>Ban Bananas/Kiwi + Latex Balloon Foley</mark>',
    options: [
      { key: 'A', text: '100% silicone indwelling Foley catheter and nitrile exam gloves.' },
      { key: 'B', text: '<mark>Standard rubber-latex Foley catheter balloon and powdered natural rubber surgical gloves</mark>.' },
      { key: 'C', text: 'Polyvinyl chloride (PVC) IV extension tubing.' },
      { key: 'D', text: 'Glass intravenous normal saline bottle.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Clients allergic to latex (and cross-reactive <mark>bananas, avocados, kiwis, chestnuts</mark>) suffer life-threatening IgE anaphylaxis from <mark>natural rubber-latex catheters, gloves, tourniquets, and vial stoppers</mark>.',
    distractorAudit: {
      A: 'Safe Material: Silicone and nitrile are latex-free.',
      B: 'Correct Hazard Caught: Internal mucosal exposure to a latex Foley balloon precipitates fatal anaphylaxis.',
      C: 'Safe Material: PVC plastic tubing is latex-free.',
      D: 'Safe Container: Glass/synthetic bags without rubber ports are safe.'
    },
    masteryRule: 'Latex Allergy Cross-Foods = Banana, Avocado, Kiwi, Chestnut → Use Only Silicone/Vinyl/Nitrile Supplies + Clear Cart.'
  },
  {
    id: 'fn-sr-17',
    domains: ['safety-restraints'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client in the emergency department suddenly drops a <mark>glass bottle of hazardous chemotherapy drug (cyclophosphamide)</mark>, shattering liquid onto the linoleum floor. What is the nurse’s FIRST action?',
    cues: 'Hazardous Cytotoxic Spill | <mark>Protect Perimeter + Spill Kit</mark>',
    options: [
      { key: 'A', text: 'Mop immediately with regular housekeeping wet mop and quaternary disinfectant.' },
      { key: 'B', text: '<mark>Isolate the spill zone, evacuate immediate bystanders, don chemotherapy-rated double gloves/gown/respirator, and clean using a designated Chemo Spill Kit</mark>.' },
      { key: 'C', text: 'Wipe with dry paper towels using standard nitrile exam gloves and toss into bedside trash.' },
      { key: 'D', text: 'Leave the liquid to dry completely over 30 minutes before sweeping glass.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Cytotoxic chemotherapy agents are mutagenic/teratogenic biohazards requiring immediate <mark>area isolation</mark>, specialized <mark>PPE + Chemo Spill Kit absorbent/disposal bags</mark>, never standard custodial mops.',
    distractorAudit: {
      A: 'Aerosol Exposure Hazard: Standard mops spread cytotoxic vapor across wide hallways.',
      B: 'Correct Hazmat Standard: Secures perimeter, wears NIOSH-tested chemo PPE, and disposes in yellow trace/black RCRA chemo containers.',
      C: 'Exposure Hazard: Thin exam gloves permeate rapidly under cytotoxic liquids.',
      D: 'Inhalation Trap: Drying aerosolizes cytotoxic dust particulates.'
    },
    masteryRule: 'Hazardous Chemo Spill = Clear Area, Chemo Double Gloves/Gown/Respirator, Official Chemo Spill Kit (NEVER Standard Mop).'
  },
  {
    id: 'fn-sr-18',
    domains: ['safety-restraints'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'A nurse cares for a client with <mark>ordered soft wrist restraints (non-violent line protection)</mark> while delirium resolves. Which ongoing nursing actions are mandatory? (Select all that apply.)',
    cues: 'Non-Violent Restraint Care | <mark>Routine Checks • Release • Renewal</mark>',
    options: [
      { key: 'A', text: 'Check circulation, sensation, skin integrity, and comfort <mark>frequently (every 15–30 minutes or per facility ≤ 2h max)</mark>.' },
      { key: 'B', text: 'Release one limb at a time <mark>every 2 hours for ROM exercise, toileting, hydration, and repositioning</mark>.' },
      { key: 'C', text: 'Use a PRN restraint order so nurses can re-apply wrist cuffs whenever the client gets restless.' },
      { key: 'D', text: 'Document exact behavior, less-restrictive alternatives attempted, neurovascular checks, and nutrition/elimination.' },
      { key: 'E', text: 'Discontinue restraints as soon as the client follows commands calmly without pulling lines.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Safe restraint maintenance ensures <mark>continuous circulation monitoring, q2h release for ROM/hydration/toileting, explicit behavioral documentation, and immediate discontinuation once safe</mark>; <mark>PRN restraint orders are strictly illegal</mark>.',
    distractorAudit: {
      A: 'Correct Standard: Detects early nerve palsy or skin pressure breakdown.',
      B: 'Correct Standard: Maintains joint mobility, toileting dignity, and hydration.',
      C: 'Illegal Practice: Federal law forbids "PRN" restraint orders; each episode requires a new clinical assessment and time-limited order.',
      D: 'Correct Legal Charting: Demonstrates safety justification and ongoing monitoring.',
      E: 'Correct Standard: Nurse always removes restraints at the earliest safe opportunity.'
    },
    masteryRule: 'PRN Restraint Orders Are ILLEGAL; Release q2h (1 Limb at a Time) + Tie Quick-Release Knot to Movable Frame.'
  },
  {
    id: 'fn-sr-19',
    domains: ['safety-restraints'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which environmental interventions accurately reduce <mark>inpatient fall risk</mark> for a disoriented elderly client? (Select all that apply.)',
    cues: 'Hospital Fall Bundle | <mark>Least Restrictive Safeguards</mark>',
    options: [
      { key: 'A', text: 'Keep the hospital bed in the <mark>lowest locked position with call light and personal items within easy reach</mark>.' },
      { key: 'B', text: 'Keep <mark>top two side rails up and bottom two side rails down</mark> (leaving safe exit path rather than 4 rails up).' },
      { key: 'C', text: 'Apply yellow non-skid fall socks, activate bed/chair exit alarm, and ensure adequate soft nightlight.' },
      { key: 'D', text: 'Perform intentional <mark>hourly rounding ("4 Ps": Pain, Potty, Position, Possessions)</mark>.' },
      { key: 'E', text: 'Elevate all four side rails simultaneously overnight to prevent getting out of bed.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Evidence-based fall bundles combine <mark>low locked bed, 2 top rails up (not 4!), non-skid socks, alarms, nightlights, and 4-P rounding</mark>, avoiding dangerous 4-rail climbing falls.',
    distractorAudit: {
      A: 'Correct Bundle: Reduces impact distance and stops overreaching tumbles.',
      B: 'Correct Standard: Allows safe bed positioning without turning the bed into an entrapment restraint.',
      C: 'Correct Bundle: Improves traction and early alert response.',
      D: 'Correct Bundle: Proactively meets toileting needs—the #1 cause of unassisted falls.',
      E: 'Entrapment Hazard: 4 side rails up = illegal restraint causing lethal climb-over-footboard falls.'
    },
    masteryRule: 'Fall Bundle = Low Locked Bed + 2 Rails Up (NEVER 4) + Non-Skid Socks + Bed Alarm + 4-P Hourly Rounding.'
  },
  {
    id: 'fn-sr-20',
    domains: ['safety-restraints'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Before transferring a client known to have frequent generalized <mark>tonic-clonic seizures</mark> into an inpatient medical bed, which items belong at the bedside? (Select all that apply.)',
    cues: 'Seizure Bedside Setup | <mark>Suction • Oxygen • Pads • IV Access</mark>',
    options: [
      { key: 'A', text: 'Functioning wall <mark>suction canister, tubing, and Yankauer catheter</mark>.' },
      { key: 'B', text: 'Supplemental <mark>oxygen setup, nasal cannula/mask, and resuscitation bag-valve-mask</mark>.' },
      { key: 'C', text: 'Padded tongue blade taped prominently to the wall behind the headboard.' },
      { key: 'D', text: 'Siderail padding and a <mark>patent IV access or prescribed rescue benzodiazepine</mark> ready if seizure exceeds 5 minutes.' },
      { key: 'E', text: 'Bed maintained in lowest locked position.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Seizure precautions prepare <mark>oral suction, oxygen/BVM, padded siderails, low locked bed, and rescue IV/PR benzodiazepine access</mark>, strictly banning tongue blades.',
    distractorAudit: {
      A: 'Correct Safety Item: Clears post-ictal pooled saliva/blood without biting risk.',
      B: 'Correct Safety Item: Treats post-ictal apnea/hypoxia rapidly.',
      C: 'Outdated Harm Trap: Padded tongue blades are strictly banned due to broken teeth and airway occlusion.',
      D: 'Correct Safety Item: Prevents bruising on rails and enables rapid lorazepam termination of status epilepticus.',
      E: 'Correct Safety Item: Minimizes injury risk if motor jerks displace client.'
    },
    masteryRule: 'Seizure Precaution Kit = Working Suction + O2/BVM + Padded Rails + Low Bed + Patent IV/PR Rescue (NO Tongue Blades!).'
  },
  {
    id: 'fn-sr-21',
    domains: ['safety-restraints'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which principles protect staff and clients during <mark>disaster chemical or biological decontamination</mark> in the hospital emergency bay? (Select all that apply.)',
    cues: 'Disaster Hazmat Protocol | <mark>Off-Gas • Strip Clothing • Brush Dry First</mark>',
    options: [
      { key: 'A', text: 'Brush <mark>dry chemical powder off skin BEFORE flushing</mark> with copious lukewarm water.' },
      { key: 'B', text: 'Cut and remove contaminated clothing outward from the victim outside the main ED ventilation system (reduces contaminant load ~80%).' },
      { key: 'C', text: 'Place chemical-soaked victims straight onto the main medical ICU elevator for fast resuscitation.' },
      { key: 'D', text: 'Collect wash runoff safely in hazmat containment basins away from public storm drains.' },
      { key: 'E', text: 'Don appropriate Level C PPE (impermeable suit, double gloves, HEPA/organic vapor respirator) before hands-on decon.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Safe decontamination <mark>removes clothing outdoors (80% toxin reduction)</mark>, <mark>brushes off dry powders first</mark> before copious water wash (water activates lime/metal powders!), captures runoff, and shields the ED air supply.',
    distractorAudit: {
      A: 'Correct Law: Water mixed onto dry lime/potassium hydroxide triggers severe exothermic thermal burns.',
      B: 'Correct Priority: Removing clothes cuts chemical off-gassing dramatically.',
      C: 'Hospital Shutdown Hazard: Contaminating the ED/ICU forces full facility evacuation.',
      D: 'Correct Containment: Prevents toxic water spread.',
      E: 'Correct Staff Safety: Prevents secondary organophosphate/chemical poisoning of responders.'
    },
    masteryRule: 'Hazmat Decon = Outside Air + PPE First + Strip Clothes (~80% Reduction) + Brush Dry Powder BEFORE Water.'
  }
];
