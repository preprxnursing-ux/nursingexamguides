// Formal University Replica Exam Templates, Proctored Instructions, Placeholders & Examination Making Criteria
// Compatible with React client, Node Express server, and Cloudflare Workers runtime.

export const UNIVERSITY_EXAM_TEMPLATES = {
  galen: {
    id: 'galen',
    logoPath: '/logos/galen.svg',
    darkLogoBackdrop: true,
    officeTitle: 'GALEN COLLEGE OF NURSING — ACADEMIC ASSESSMENT & TESTING OFFICE',
    replicaTitle: 'OFFICIAL PROCTORED SITTING EXAMINATION RECORD',
    formCodePrefix: 'GCN-PROCTOR',
    deliveryEnvironment: 'ExamSoft Examplify / Remotely Proctored Clinical Sitting',
    passingBenchmark: '74.0% Proctored Exam Average (PN/ADN) | 76.0% (BSN)',
    timeAllocation: '45 Minutes (25-Item Sitting Set) | 90 Minutes (50–60 Item Term Sitting)',
    calculatorPolicy: 'On-screen four-function calculator enabled; dimensional analysis rounding to nearest tenth unless weight < 1 kg.',
    scratchPolicy: 'One blank laminated whiteboard / single dry-erase sheet verified clean at check-in and erased before exit.',
    navigationRule: 'Forward-only proctored item progression or instructor-locked unit sequence; review flags permitted prior to section lock.',
    proctoredInstructions: [
      'Verify that your Candidate Name, Galen Student ID, Cohort/Campus, and Course Code in the Candidate Verification Slate match your active proctoring ticket before unlocking Exam Items.',
      'This proctored sitting follows the NCSBN Clinical Judgment Measurement Model (NCJMM). Assume standard hospital safety precautions are active unless abnormal vital signs, lab thresholds, or medication hold parameters dictate urgent action.',
      'All critical patient cues—abnormal vital signs, serum electrolytes, arterial blood gases, and drug hold boundaries—are evaluated first using ABCs (Airway, Breathing, Circulation) and acute-over-chronic urgency.',
      'Single Best Answer (SBA) items require selecting the one priority nursing action or first assessment cue. Select All That Apply (SATA) NGN items award full diagnostic credit only when every safe, evidence-based option is selected and every unsafe distractor is excluded.',
      'No external textbooks, smartwatches, secondary monitors, or unverified scratch notes may remain in the testing perimeter. Scratch whiteboard clearance is required before proctor sign-off.',
      'Upon submission, audit every item in the Post-Examination Distractor Audit Box using the four-part clinical verification sequence: Confirmed Key, Pathophysiologic Priority, Distractor Trap Exclusion, and Unit Mastery Rule.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Galen Student / Banner ID', blank: '[ GCN-ID: _______________ ]' },
      { key: 'cohortLabel', label: 'Campus & Cohort Term', blank: '[ Cohort: _______________ ]' },
      { key: 'courseCode', label: 'Course & Section Number', blank: '[ Course / Sec: __________ ]' },
      { key: 'formVersion', label: 'Exam Form & Set Code', blank: '[ FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Sitting Attempt / Seat', blank: '[ Attempt #___ • Seat ___ ]' },
      { key: 'proctorPin', label: 'Proctor / ExamID Verification', blank: '[ Proctor PIN: ___________ ]' },
      { key: 'honorSign', label: 'Candidate Honor Initials & Check-Out', blank: '[ Initials: _____  Out: _____ ]' }
    ],
    approachSummary: 'Galen College of Nursing examinations prioritize safe novice RN/LPN clinical judgment rooted in cue recognition, medication hold parameters, acid-base/electrolyte compensation, and first-line emergency stabilization without delaying for provider callbacks when independent nursing action is warranted.'
  },

  chamberlain: {
    id: 'chamberlain',
    logoPath: '/logos/chamberlain.svg',
    darkLogoBackdrop: false,
    officeTitle: 'CHAMBERLAIN UNIVERSITY — COLLEGE OF NURSING EVALUATION & HESI OFFICE',
    replicaTitle: 'NR COURSE COMPETENCY & HESI-ALIGNED PROCTORED EXAMINATION',
    formCodePrefix: 'CU-NR-EXAM',
    deliveryEnvironment: 'ExamSoft Secure / Elsevier HESI Proctored Competency Environment',
    passingBenchmark: '76.0% Combined Exam Average | ≥ 850–900 HESI Conversion Score',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 100 Minutes (Cumulative NR Sitting)',
    calculatorPolicy: 'Embedded ExamSoft scientific/basic calculator only; zero personal calculators or physical conversion charts.',
    scratchPolicy: 'Single clean scratch sheet stamped by proctor with Student D# prior to login; collected immediately upon exit.',
    navigationRule: 'Section-locked NR assessment delivery with mandatory Answer Audit review against Course Outcomes (COs) post-sitting.',
    proctoredInstructions: [
      'Confirm your Chamberlain D-Number, Session Campus/Online Cohort, and NR Course Code against the Assessment Header before commencing.',
      'Each item maps directly to a Chamberlain Course Outcome (CO), AACN Essential Domain, and HESI Specialty Blueprint weight.',
      'Evaluate client stability before selecting any delegation, teaching, or pain intervention. Unstable hemodynamic, respiratory, or neurologic cues override routine nursing care.',
      'Pay strict attention to negative-stem indicators ("further teaching needed," "contraindicated," "hold medication") and age-specific physiological ranges across BSN and MSN/NP tracks.',
      'Select All That Apply (SATA) items test clustered HESI safety bundles; examine each option independently as True/False against clinical safety boundaries.',
      'Review the Post-Examination Distractor Audit Box immediately after completion to link missed items directly to their underlying Course Outcome and pathophysiology mechanism.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Student Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Chamberlain D-Number', blank: '[ D-Number: D____________ ]' },
      { key: 'cohortLabel', label: 'Session & Campus Track', blank: '[ Session / Campus: ______ ]' },
      { key: 'courseCode', label: 'NR Course & CRN', blank: '[ NR Course / CRN: _______ ]' },
      { key: 'formVersion', label: 'Assessment Blueprint Form', blank: '[ HESI / NR FORM ____ ]' },
      { key: 'attemptCode', label: 'Attempt & Room Verification', blank: '[ Attempt #___ • Rm ____ ]' },
      { key: 'proctorPin', label: 'Proctor / LockDown Check', blank: '[ Proctored Token: ______ ]' },
      { key: 'honorSign', label: 'Academic Integrity Attestation', blank: '[ Initials: _____  Time: ____ ]' }
    ],
    approachSummary: 'Chamberlain University NR sitting exams blend AACN competency mapping with HESI specialty rigor, weighting therapeutic safety limits, interprofessional escalation thresholds, and high-acuity pathophysiology differentiation.'
  },

  herzing: {
    id: 'herzing',
    logoPath: '/logos/herzing.svg',
    darkLogoBackdrop: false,
    officeTitle: 'HERZING UNIVERSITY — SCHOOL OF NURSING PROCTORED TESTING DIVISION',
    replicaTitle: 'FORMAL UNIT EXAMINATION & ATI COMPETENCY REMEDIATION SLATE',
    formCodePrefix: 'HU-PROCTOR',
    deliveryEnvironment: 'Respondus LockDown / ATI Proctored Assessment Portal',
    passingBenchmark: '78.0% Weighted Exam Pass Floor | ATI Level 2+ Proficiency Target',
    timeAllocation: '45 Minutes (25-Item Set) | 90 Minutes (Unit Exam) • 1.8 min/item',
    calculatorPolicy: 'Drop-down basic calculator provided inside LockDown toolbar; round IV mL/hr to whole numbers unless pediatric micro-infusion.',
    scratchPolicy: 'Two blank sheets max, inspected both sides via webcam/in-person proctor before unlocking test password.',
    navigationRule: 'Sequential proctored unit item flow; flagged items require resolution before final submission.',
    proctoredInstructions: [
      'Authenticate your Herzing Student ID, PN/ASN/BSN Track Designation, and Course Module before entering the proctor unlock code.',
      'Herzing proctored exams balance foundational QSEN Safety and Evidence-Based Practice with ATI Critical Thinking clinical vignettes.',
      'Verify all critical medication hold parameters (apical HR, SBP, serum potassium, INR/aPTT, trough concentrations, magnesium toxicity reflexes) prior to confirming administration choices.',
      'Distinguish carefully between LPN/VN data-collection scope and RN initial assessment, care-plan formulation, IV push titration, and unstable client triage.',
      'SATA scenarios may contain 2 to 5 accurate nursing behaviors; avoid selecting "complete all of the following" without evaluating each contraindication.',
      'Complete Post-Exam Remediation by documenting every missed item’s Mastery Rule into your QSEN Competency Matrix.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Herzing Student ID #', blank: '[ HU-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Campus & Clinical Cohort', blank: '[ Term / Cohort: _________ ]' },
      { key: 'courseCode', label: 'Course Code & Unit', blank: '[ Course / Unit: _________ ]' },
      { key: 'formVersion', label: 'Examination Form Version', blank: '[ ATI / HU FORM ____ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctoring Mode', blank: '[ Attempt #___ • Proctor ]' },
      { key: 'proctorPin', label: 'Proctor Password / Ticket', blank: '[ Unlock Code: __________ ]' },
      { key: 'honorSign', label: 'Honor Code & Time Log', blank: '[ Initials: _____  End: _____ ]' }
    ],
    approachSummary: 'Herzing University exams test QSEN-grounded clinical decision-making and ATI critical-thinking hierarchies, emphasizing early deterioration recognition, sterile technique integrity, and pharmacologic rescue timing.'
  },

  hondros: {
    id: 'hondros',
    logoPath: '/logos/hondros.svg',
    darkLogoBackdrop: false,
    officeTitle: 'HONDROS COLLEGE OF NURSING — TERM EXAMINATION & SCOPE EVALUATION BOARD',
    replicaTitle: 'TERM-BY-TERM PN / ADN PROCTORED SITTING EXAMINATION',
    formCodePrefix: 'HCN-TERM',
    deliveryEnvironment: 'Hondros Proctored Testing Center / ExamSoft Secure Term Slate',
    passingBenchmark: '78.0% Term Exam Mastery Standard (Zero Rounding)',
    timeAllocation: '45 Minutes (25-Item Set) | 85 Minutes (50-Item Term Exam)',
    calculatorPolicy: 'Basic embedded calculator active; zero rounding until final calculated step for gtt/min (whole) and mg/mL.',
    scratchPolicy: 'Single college-issued color-coded scratch sheet; turned in to proctor before departing testing bay.',
    navigationRule: 'Standard term-by-term sitting rules; once final submit is pressed, rationales remain sealed until official score release.',
    proctoredInstructions: [
      'Print or verify your Legal Name, Hondros Student ID, Term Quarter, and PN/ADN Campus Location on the header slate.',
      'Hondros Term Exams strictly test LPN versus RN legal scope of practice alongside core bedside Maslow and ABC priorities.',
      'Remember LPN/VN boundaries during delegation and prioritization questions: stable predictable clients, oral/IM/SubQ meds (except IV push/blood/titrated drips), reinforcement of existing teaching, and focused data collection.',
      'Identify toxic laboratory thresholds and medication rescue antidotes immediately using highlighted vitals and lab values.',
      'Every Select All That Apply (SATA) question replicates Ohio/multi-state Board NCLEX-PN and NCLEX-RN high-stakes item blueprints.',
      'Use the 4-Part Distractor Audit below every question to eliminate unsafe bedside habits and premature actions.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Hondros Student ID', blank: '[ HCN-ID: _______________ ]' },
      { key: 'cohortLabel', label: 'Campus & Term Quarter', blank: '[ Campus / Qtr: _________ ]' },
      { key: 'courseCode', label: 'Term Course & Section', blank: '[ Course / Sec: _________ ]' },
      { key: 'formVersion', label: 'Exam Slate Form / Set', blank: '[ TERM FORM ____ ]' },
      { key: 'attemptCode', label: 'Testing Attempt / Workstation', blank: '[ Attempt #___ • PC #___ ]' },
      { key: 'proctorPin', label: 'Testing Center Proctor Code', blank: '[ Proctor Initials / Code ]' },
      { key: 'honorSign', label: 'Candidate Affirmation Sign-Off', blank: '[ Initials: _____  Date: ____ ]' }
    ],
    approachSummary: 'Hondros College of Nursing exams emphasize concrete bedside safety, unambiguous LPN/RN scope separation, medication hold thresholds, and rapid practical nursing recognition of unstable clinical cues.'
  },

  nightingale: {
    id: 'nightingale',
    logoPath: '/logos/nightingale.png',
    darkLogoBackdrop: false,
    officeTitle: 'NIGHTINGALE COLLEGE — CONCEPT-BASED BSN EVALUATION & PROCTORING UNIT',
    replicaTitle: 'CONCEPT-BASED MODULE PROCTORED SITTING ASSESSMENT',
    formCodePrefix: 'NC-CONCEPT',
    deliveryEnvironment: 'Nightingale Supervised Virtual Proctoring & Concept Blueprint',
    passingBenchmark: '76.0% Concept Mastery Benchmark across BSN Progression Courses',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90 Minutes (Proctored Module Sitting)',
    calculatorPolicy: 'Built-in exam portal calculator only; show clear dimensional setup on white dry-erase board.',
    scratchPolicy: 'Clean 8.5×11 dry-erase whiteboard held to webcam at start and end of sitting.',
    navigationRule: 'Concept-tagged sitting blocks; review answers using NCJMM Client Needs taxonomy before submit.',
    proctoredInstructions: [
      'Confirm your Nightingale Learner ID, Cohort Term, and Concept Course Number before initiating proctoring sweep.',
      'All questions integrate holistic BSN core concepts (Perfusion, Gas Exchange, Immunity, Mobility, Fluid/Electrolyte Balance, Mood & Cognition) with NCSBN Client Needs.',
      'Compare physiologic manifestations across syndromes rather than memorizing isolated diagnoses (e.g., DKA vs. HHS, SIADH vs. DI, Previa vs. Abruptio).',
      'Recognize early compensatory changes (restlessness, tachypnea, narrowing pulse pressure) before late decompensation (cyanosis, bradycardia, hypotension).',
      'Evaluate NGN SATA stems rigorously: every chosen option must be directly supported by the client cues presented.',
      'Audit all distractors after completion to solidify concept transfer across adult, pediatric, maternal, and behavioral populations.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Learner Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Nightingale Learner ID', blank: '[ NC-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Cohort & SOFE Region', blank: '[ Cohort / Region: ______ ]' },
      { key: 'courseCode', label: 'BSN Course & Module', blank: '[ Course / Mod: _________ ]' },
      { key: 'formVersion', label: 'Concept Blueprint Version', blank: '[ CONCEPT FORM ____ ]' },
      { key: 'attemptCode', label: 'Sitting Attempt #', blank: '[ Attempt #___ • Verified ]' },
      { key: 'proctorPin', label: 'Live Proctor Session ID', blank: '[ Proctor Session: ______ ]' },
      { key: 'honorSign', label: 'Learner Integrity Sign-Off', blank: '[ Initials: _____  Time: ____ ]' }
    ],
    approachSummary: 'Nightingale College concept-based assessments demand cross-system integration: comparing paired pathophysiologies, early compensation cues, and client-centered clinical judgment.'
  },

  westcoast: {
    id: 'westcoast',
    logoPath: '/logos/westcoast.svg',
    darkLogoBackdrop: false,
    officeTitle: 'WEST COAST UNIVERSITY — COLLEGE OF NURSING ASSESSMENT & ATI INTEGRATION',
    replicaTitle: 'WCU OFFICIAL TERM PROCTORED EXAMINATION & ATI BLUEPRINT',
    formCodePrefix: 'WCU-NURS',
    deliveryEnvironment: 'Examplify Proctored / ATI Mastery Integrated Testing Suite',
    passingBenchmark: '76.0% NURS Exam Benchmark | ATI Level 2+ Proctored Expectation',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90–120 Minutes (Term Sitting)',
    calculatorPolicy: 'Examplify embedded calculator enabled; adhere strictly to Institute for Safe Medication Practices (ISMP) high-alert rounding rules.',
    scratchPolicy: 'Clean scratch sheet verified by campus/remote proctor; zero outside reference formulas permitted.',
    navigationRule: 'Single continuous proctored session; backward lock applies on selected ATI-integrated competency items.',
    proctoredInstructions: [
      'Verify your WCU Student ID, Campus (LA/OC/Ontario/Miami/Dallas), and NURS Course Number before starting.',
      'This sitting mirrors WCU Program Learning Outcomes (PLOs) and ATI Content Mastery expectations for pre-licensure BSN progression.',
      'Every clinical vignette incorporates time-sensitive patient cues, abnormal diagnostic panels, and pharmacologic hold rules.',
      'Where physician notification is listed alongside an immediate independent bedside nursing intervention (e.g., stopping an offending infusion, raising HOB, administering ordered rescue), always act independently first unless the stem asks whom/what to notify after stabilization.',
      'For NGN SATA items, systematically exclude options violating sterile technique, scope of practice, or physiologic safety.',
      'Review every Post-Examination Distractor Audit Box to master ATI trap distinctions before your live term sitting.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'WCU Student ID Number', blank: '[ WCU-ID: _______________ ]' },
      { key: 'cohortLabel', label: 'Campus & Term Cohort', blank: '[ Campus / Term: ________ ]' },
      { key: 'courseCode', label: 'NURS Course & Section', blank: '[ NURS Course / Sec: ____ ]' },
      { key: 'formVersion', label: 'ATI / WCU Exam Form', blank: '[ WCU FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctoring Ticket', blank: '[ Attempt #___ • Ticket __ ]' },
      { key: 'proctorPin', label: 'Proctor / ExamID Code', blank: '[ ExamID Check: _________ ]' },
      { key: 'honorSign', label: 'Candidate Honor Initials', blank: '[ Initials: _____  Out: _____ ]' }
    ],
    approachSummary: 'West Coast University sitting exams pair rapid BSN clinical acuity prioritization with ATI pharmacology safety rules and high-consequence maternal-child and critical-care interventions.'
  },

  rasmussen: {
    id: 'rasmussen',
    logoPath: '/logos/rasmussen.svg',
    darkLogoBackdrop: true,
    officeTitle: 'RASMUSSEN UNIVERSITY — SCHOOL OF NURSING MODULE ASSESSMENT BOARD',
    replicaTitle: 'NUR MODULE PROCTORED EXAMINATION & HESI/NCLEX COMPETENCY SLATE',
    formCodePrefix: 'RU-NUR',
    deliveryEnvironment: 'Respondus Monitor / HESI Proctored Module Exam Portal',
    passingBenchmark: '78.0% Module Exam Benchmark (PN / ADN / BSN)',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 80 Minutes (Module Sitting)',
    calculatorPolicy: 'Standard on-screen four-function calculator enabled for weight-based mcg/kg/min and pediatric dosing.',
    scratchPolicy: 'Single clean sheet shown to proctor before item unlock and torn on camera at finish.',
    navigationRule: 'Sequential module examination; verify flagged pharmacology and dosage items before submitting.',
    proctoredInstructions: [
      'Confirm Rasmussen Student ID, Residential/Flex Campus, and NUR Course Code prior to exam initiation.',
      'Module examinations align directly to Client Needs categories: Management of Care, Safety & Infection Control, Pharmacological Therapies, and Physiological Adaptation.',
      'Differentiate therapeutic nursing communication vs. nontherapeutic defense, false reassurance, or "why" probing on psychosocial items.',
      'Evaluate all laboratory values and drug peak/trough windows closely; verify allergy cross-sensitivities and black-box warnings before selecting administration options.',
      'Apply strict SATA precision—identify every correct teaching point or priority cue while rejecting subtly premature or unsafe distractors.',
      'Examine all 4 sections of the Post-Examination Distractor Audit Box after finishing each 25-question sitting.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Rasmussen Student ID', blank: '[ RU-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Campus & Quarter Cohort', blank: '[ Campus / Qtr: _________ ]' },
      { key: 'courseCode', label: 'NUR Module & Course', blank: '[ NUR Code / Mod: _______ ]' },
      { key: 'formVersion', label: 'Module Exam Form Version', blank: '[ RU FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctored Room', blank: '[ Attempt #___ • Rm ____ ]' },
      { key: 'proctorPin', label: 'Respondus / Proctor Check', blank: '[ Proctor Verification: ___ ]' },
      { key: 'honorSign', label: 'Integrity Attestation', blank: '[ Initials: _____  Date: ____ ]' }
    ],
    approachSummary: 'Rasmussen University module exams anchor on NCSBN Client Needs weighting, medication peak/trough and reversal safety, and client teaching accuracy across PN, ADN, and BSN sequences.'
  },

  jersey: {
    id: 'jersey',
    logoPath: '/logos/jersey.png',
    darkLogoBackdrop: false,
    officeTitle: 'JERSEY COLLEGE — SCHOOL OF NURSING TERM EVALUATION OFFICE',
    replicaTitle: 'OFFICIAL PROCTORED TERM EXAMINATION & CLINICAL BENCHMARK',
    formCodePrefix: 'JC-TERM',
    deliveryEnvironment: 'Jersey College Proctored Testing Lab / Digital Term Slate',
    passingBenchmark: '75.0%–78.0% Proctored Term Exam Average',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90 Minutes (Term Exam)',
    calculatorPolicy: 'Basic calculator provided inside proctored shell; zero programmable devices.',
    scratchPolicy: 'Proctor-initialed scratch sheet collected immediately upon completion of testing window.',
    navigationRule: 'Proctored unit sitting rules; candidate must complete all 25 items within allocated testing window.',
    proctoredInstructions: [
      'Verify Candidate Name, Jersey College Student ID, Campus Track (PN/ADN), and Term Course Code at check-in.',
      'Jersey College examinations evaluate safe practical and professional bedside readiness using structured clinical judgment stems.',
      'Prioritize airway patency, hemodynamic perfusion, infection containment, and aspiration prevention before comfort or documentation tasks.',
      'Verify LPN/RN scope limits and legal consent rules (e.g., surgeon obtains consent; nurse witnesses signature and assesses comprehension).',
      'Analyze every SATA option individually for clinical truth, excluding delayed monitoring when acute instability is present.',
      'Use the shaded Distractor Audit Box to master every tested concept before attempting high-stakes term finals.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Jersey College ID #', blank: '[ JC-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Campus & Term Cohort', blank: '[ Campus / Term: ________ ]' },
      { key: 'courseCode', label: 'Course Code & Unit', blank: '[ NUR Code / Unit: ______ ]' },
      { key: 'formVersion', label: 'Term Sitting Form', blank: '[ JC FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctor Bay', blank: '[ Attempt #___ • Bay ____ ]' },
      { key: 'proctorPin', label: 'Proctor Sign-Off Code', blank: '[ Proctor Code: _________ ]' },
      { key: 'honorSign', label: 'Honor Statement Initials', blank: '[ Initials: _____  Time: ____ ]' }
    ],
    approachSummary: 'Jersey College term examinations emphasize foundational clinical safety, direct bedside assessment vs. intervention timing, and legal/ethical accountability for PN and ADN candidates.'
  },

  ecpi: {
    id: 'ecpi',
    logoPath: '/logos/ecpi.svg',
    darkLogoBackdrop: false,
    officeTitle: 'ECPI UNIVERSITY — COLLEGE OF NURSING ACCELERATED TERM TESTING BOARD',
    replicaTitle: 'ACCELERATED TERM PROCTORED SITTING EXAMINATION',
    formCodePrefix: 'ECPI-ACCEL',
    deliveryEnvironment: 'ECPI Proctored Clinical Testing Environment',
    passingBenchmark: '78.0% Accelerated Term Exam Benchmark',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 75 Minutes (Accelerated Block Exam)',
    calculatorPolicy: 'On-screen calculator only; verify pump rates (mL/hr) and safe weight dosing ranges prior to advancing.',
    scratchPolicy: 'Proctor-stamped single sheet; must remain flat on desk throughout testing.',
    navigationRule: 'Accelerated pace monitoring (~1.8 minutes/question); avoid spending > 3 minutes on any single item.',
    proctoredInstructions: [
      'Confirm Candidate Name, ECPI Student ID, 5-Week Accelerated Term Block, and Course Code.',
      'Accelerated nursing exams rapidly condense high-yield pathophysiology, acute pharmacology, and NCJMM emergency interventions.',
      'Triage multiple-client prioritization stems by immediate physiologic threat: airway obstruction, active hemorrhage, shock, electrolyte cardiac instability, and neurological decline.',
      'Verify drug antidotes and contraindications under time pressure (e.g., Protamine, Vitamin K, Calcium Gluconate, Flumazenil, Naloxone, Dantrolene).',
      'Treat Select All That Apply (SATA) statements strictly independently to capture every necessary bedside action.',
      'Conduct targeted post-exam review of missed distractors using Section 3 and 4 of each Distractor Audit Box.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'ECPI Student ID #', blank: '[ ECPI-ID: ______________ ]' },
      { key: 'cohortLabel', label: 'Campus & Term Block', blank: '[ Campus / Block: _______ ]' },
      { key: 'courseCode', label: 'NUR Course & Unit', blank: '[ NUR Code / Unit: ______ ]' },
      { key: 'formVersion', label: 'Accelerated Form Version', blank: '[ ECPI FORM ____ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctored Mode', blank: '[ Attempt #___ • Lab ____ ]' },
      { key: 'proctorPin', label: 'Proctor Release Code', blank: '[ Release Code: _________ ]' },
      { key: 'honorSign', label: 'Candidate Honor Signature', blank: '[ Initials: _____  Out: _____ ]' }
    ],
    approachSummary: 'ECPI accelerated nursing exams test fast-twitch clinical triage, acute-care antidote/titration safety, and multi-system emergency recognition across condensed term blocks.'
  },

  south: {
    id: 'south',
    logoPath: '/logos/south.svg',
    darkLogoBackdrop: true,
    officeTitle: 'SOUTH UNIVERSITY — COLLEGE OF NURSING ASSESSMENT & EVALUATION BOARD',
    replicaTitle: 'BSN / MSN PROCTORED CLINICAL COMPETENCY EXAMINATION',
    formCodePrefix: 'SU-NSG',
    deliveryEnvironment: 'ExamSoft / Respondus Proctored BSN & MSN Evaluation System',
    passingBenchmark: '76.0% BSN Benchmark | 80.0% MSN/NP Clinical Pharmacology & Patho Standard',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90 Minutes (Proctored NSG Assessment)',
    calculatorPolicy: 'Built-in portal calculator permitted; clinical lab conversion charts restricted unless explicitly embedded in stem.',
    scratchPolicy: 'Single clean sheet audited via camera or testing-center proctor prior to password entry.',
    navigationRule: 'Sequential competency assessment across undergraduate BSN and graduate MSN/NP tracks.',
    proctoredInstructions: [
      'Confirm Candidate Name, South University ID, BSN/MSN Track, and NSG Course Code.',
      'BSN and MSN/NP assessments require linking underlying cellular pathophysiology and receptor pharmacology directly to clinical presentation.',
      'Analyze diagnostic thresholds (Troponin, BNP, D-dimer, ABGs, Cr/BUN, therapeutic drug levels) before selecting medical-surgical or advanced-practice actions.',
      'On leadership, research, and EBP items, prioritize clinical safety, interprofessional escalation, and ethical patient advocacy.',
      'Select All That Apply (SATA) items test multi-step diagnostic workups and absolute medication contraindications.',
      'Review each Distractor Audit Box systematically to connect incorrect options to their exact pathophysiologic flaw.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'South University ID', blank: '[ SU-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Campus / Online Quarter', blank: '[ Quarter / Track: ______ ]' },
      { key: 'courseCode', label: 'NSG Course & Section', blank: '[ NSG Course / Sec: _____ ]' },
      { key: 'formVersion', label: 'Exam Blueprint Form', blank: '[ SU FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctoring Mode', blank: '[ Attempt #___ • Verified ]' },
      { key: 'proctorPin', label: 'Proctor / LockDown Ticket', blank: '[ Proctor Ticket: _______ ]' },
      { key: 'honorSign', label: 'Academic Honor Sign-Off', blank: '[ Initials: _____  Date: ____ ]' }
    ],
    approachSummary: 'South University BSN and MSN/NP assessments bridge cellular pathophysiology, diagnostic confirmation, pharmacotherapeutics, and advanced clinical reasoning.'
  },

  arizona: {
    id: 'arizona',
    logoPath: '/logos/arizona.svg',
    darkLogoBackdrop: false,
    officeTitle: 'ARIZONA COLLEGE OF NURSING — BSN EXAMINATION & HESI INTEGRATION BOARD',
    replicaTitle: 'BSN CORE SITTING EXAMINATION & HESI COMPETENCY SLATE',
    formCodePrefix: 'ACN-BSN',
    deliveryEnvironment: 'Examplify Proctored / HESI BSN Integrated Testing Slate',
    passingBenchmark: '76.0% Exam Average Requirement | ≥ 850 HESI Benchmark',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90 Minutes (Proctored Term Sitting)',
    calculatorPolicy: 'Examplify calculator enabled; double-check weight-based safe dosage brackets prior to final confirmation.',
    scratchPolicy: 'Clean scratch sheet verified at testing desk; returned to proctor before sign-out.',
    navigationRule: 'Proctored BSN sitting sequence with cumulative clinical judgment verification.',
    proctoredInstructions: [
      'Confirm Candidate Name, Arizona College Student ID, Campus Location, and NUR Course Code.',
      'BSN Core Sitting Exams mirror NCJMM cognitive progression and HESI clinical-judgment scenario complexity.',
      'Always evaluate immediate airway, breathing, and perfusion cues before delegation or routine preventive teaching.',
      'Verify OB, Pediatric, Psych, and Critical Care emergency algorithms—recognize late decelerations, epiglottitis airway rules, NMS vs. Serotonin Syndrome, and sepsis bundles.',
      'Evaluate every SATA statement for absolute safety; avoid partial selections when safety protocols require bundled actions.',
      'Use the Distractor Audit Box after sitting to reinforce HESI conversion readiness and eliminate unsafe clinical traps.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'ACN Student ID #', blank: '[ ACN-ID: _______________ ]' },
      { key: 'cohortLabel', label: 'Campus & BSN Cohort', blank: '[ Campus / Cohort: ______ ]' },
      { key: 'courseCode', label: 'NUR Course & Unit', blank: '[ NUR Code / Unit: ______ ]' },
      { key: 'formVersion', label: 'BSN / HESI Exam Form', blank: '[ ACN FORM ____ ]' },
      { key: 'attemptCode', label: 'Attempt & Proctored Desk', blank: '[ Attempt #___ • Desk ___ ]' },
      { key: 'proctorPin', label: 'Proctor Authentication', blank: '[ Proctor PIN: __________ ]' },
      { key: 'honorSign', label: 'Candidate Honor Initials', blank: '[ Initials: _____  Time: ____ ]' }
    ],
    approachSummary: 'Arizona College of Nursing BSN sitting exams emphasize HESI clinical-judgment integration, emergency maternal-pediatric-critical care algorithms, and high-alert pharmacology vigilance.'
  },

  purdue: {
    id: 'purdue',
    logoPath: '/logos/purdue.svg',
    darkLogoBackdrop: true,
    officeTitle: 'PURDUE GLOBAL — SCHOOL OF NURSING COMPETENCY & EVALUATION UNIT',
    replicaTitle: 'ASN / BSN / MSN COMPETENCY MODULE PROCTORED EXAMINATION',
    formCodePrefix: 'PG-COMP',
    deliveryEnvironment: 'Purdue Global Supervised Competency & NCJMM Assessment Portal',
    passingBenchmark: '76.0% ASN/BSN Competency Floor | 80.0% Graduate MN/NP Clinical Standard',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 90 Minutes (Module Competency Exam)',
    calculatorPolicy: 'Built-in basic calculator authorized; confirm clinical unit conversions (mcg↔mg, mL/hr, lb↔kg) carefully.',
    scratchPolicy: 'Single clean blank sheet permitted under proctored webcam verification; destroyed upon session lock.',
    navigationRule: 'Competency-tagged sequential delivery across NU undergraduate and MN graduate courses.',
    proctoredInstructions: [
      'Confirm Candidate Name, Purdue Global ID, Program Track (ASN/BSN/MSN-NP), and Course Code.',
      'Assessments integrate Competency-Based Nursing Outcomes with NCSBN NCJMM cognitive layers and advanced pathophysiology/pharmacotherapeutics.',
      'Evaluate physiologic severity, contraindicated medications, and differential diagnoses using the highlighted lab and vital sign cues.',
      'When an option suggests "assess further" despite clear emergency cues already stated in the stem, prioritize immediate life-preserving action.',
      'On SATA questions, analyze each clinical finding or intervention separately to avoid over- or under-selecting.',
      'Review every Post-Examination Distractor Audit Box thoroughly to close competency gaps before advancement.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Full Name', blank: '________________________________________' },
      { key: 'studentId', label: 'Purdue Global ID', blank: '[ PG-ID: ________________ ]' },
      { key: 'cohortLabel', label: 'Term & Program Track', blank: '[ Term / Track: _________ ]' },
      { key: 'courseCode', label: 'NU / MN Course Code', blank: '[ Course / Mod: _________ ]' },
      { key: 'formVersion', label: 'Competency Exam Form', blank: '[ PG FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Attempt & Check-In Status', blank: '[ Attempt #___ • Cleared ]' },
      { key: 'proctorPin', label: 'Proctor / ExamLock Code', blank: '[ Lock Code: ____________ ]' },
      { key: 'honorSign', label: 'Integrity Attestation', blank: '[ Initials: _____  Date: ____ ]' }
    ],
    approachSummary: 'Purdue Global nursing competency exams balance clinical-judgment prioritization across ASN/BSN sequences with rigorous pathophysiological and prescriptive safety for graduate MN/NP tracks.'
  },

  national: {
    id: 'national',
    logoPath: '/logos/national.svg',
    darkLogoBackdrop: false,
    officeTitle: 'NATIONAL LICENSURE & EXIT TESTING STANDARD — ATI / HESI / NCSBN NGN',
    replicaTitle: 'STANDARDIZED PROCTORED PREDICTOR & NGN READINESS EXAMINATION',
    formCodePrefix: 'NAT-NGN',
    deliveryEnvironment: 'NCSBN CAT NGN / ATI Proctored / Elsevier HESI Exit Standardized Environment',
    passingBenchmark: 'ATI Level 2–3 (≥72%–84%) | HESI ≥ 900–950 | NCSBN NGN Passing Standard',
    timeAllocation: '45 Minutes (25-Item Analysis Set) | 120–180 Minutes (Comprehensive Predictor)',
    calculatorPolicy: 'Standard on-screen exam calculator; clinical lab reference brackets provided only where standardized.',
    scratchPolicy: 'Clean wipeable noteboard issued at Pearson VUE / testing center proctor check-in.',
    navigationRule: 'Standardized adaptive/proctored item flow; treat every item independently and prioritize first-line client safety.',
    proctoredInstructions: [
      'Verify Candidate Legal Name, National Exam Track (ATI / HESI / NCLEX-RN / NCLEX-PN), and Predictor Module before starting.',
      'All items mirror official NCSBN Next Generation NCLEX (NGN), ATI Proctored, and Elsevier HESI Exit cognitive difficulty above the passing logit line.',
      'Prioritize Management of Care, Physiological Adaptation, Pharmacological & Parenteral Therapies, and Safety & Infection Control using ABCs and unstable-before-stable triage.',
      'Never choose delayed provider reporting over an immediate independent bedside rescue (repositioning, stopping an unsafe infusion, applying O2, assessing airway/neuro checks) when clear cues exist.',
      'Every SATA item mirrors NGN/board multi-select difficulty across acute med-surg, OB/peds, behavioral health, pharmacology, and leadership.',
      'Audit all distractors in the Post-Examination Box to recognize recurring national board trap archetypes.'
    ],
    placeholderFields: [
      { key: 'candidateName', label: 'Candidate Legal Name', blank: '________________________________________' },
      { key: 'studentId', label: 'NCSBN / ATI / HESI Candidate ID', blank: '[ CAND-ID: ______________ ]' },
      { key: 'cohortLabel', label: 'Testing Board & Track', blank: '[ Track: ________________ ]' },
      { key: 'courseCode', label: 'Predictor Blueprint Code', blank: '[ Blueprint: ____________ ]' },
      { key: 'formVersion', label: 'Standardized Form Version', blank: '[ NGN FORM ____ • SET __ ]' },
      { key: 'attemptCode', label: 'Testing Center / Sitting #', blank: '[ Sitting #___ • Pearson ]' },
      { key: 'proctorPin', label: 'Proctor / Pearson Verification', blank: '[ PVUE Check: ___________ ]' },
      { key: 'honorSign', label: 'NDA & Candidate Sign-Off', blank: '[ Initials: _____  Time: ____ ]' }
    ],
    approachSummary: 'National Board & Predictor sets replicate NCSBN Next Generation NCLEX, ATI Proctored, and Elsevier HESI Exit weighting—emphasizing high-acuity multi-system prioritization, pharmacologic rescue, and zero-error bedside delegation.'
  }
};

// Explicit Testing Area Composition Blueprints across all 53 curriculum domains (Weights sum to 100%, Q counts sum to 25/set)
export const DOMAIN_EXAM_CRITERIA = {
  // ===== GROUP 1: FOUNDATIONS & FUNDAMENTALS (10 domains) =====
  'nursing-process': {
    label: 'Nursing Process, ADPIE & NCJMM Clinical Judgment',
    approach: 'Differentiates cue collection from immediate intervention, acute vs. chronic urgency, and RN initial evaluation boundaries.',
    areas: [
      { area: 'NCJMM Cue Recognition & Priority Assessment (ADPIE)', weightPct: 32, itemsPerSet: 8, focus: 'Objective vs subjective cue pairing, initial vs ongoing assessment' },
      { area: 'Acute vs. Expected Stabilization & ABC Triage', weightPct: 28, itemsPerSet: 7, focus: 'Airway/Breathing/Circulation override of routine care' },
      { area: 'Scope, Delegation & Legal Documentation Integrity', weightPct: 24, itemsPerSet: 6, focus: 'EAT rule (Evaluate, Assess unstable, Teach), objective charting' },
      { area: 'Patient-Centered Planning & Outcome Evaluation', weightPct: 16, itemsPerSet: 4, focus: 'Measurable SMART outcomes, least-invasive intervention sequencing' }
    ]
  },
  'asepsis-infection': {
    label: 'Asepsis, Transmission Precautions & Infection Control',
    approach: 'Matches pathogen transmission routes to negative-pressure/PPE barriers, sterile perimeter preservation, and neutropenic sepsis rescue.',
    areas: [
      { area: 'Isolation Tiers & Donning/Doffing Sequence (Airborne/Droplet/Contact)', weightPct: 32, itemsPerSet: 8, focus: 'N95 outside door, C. diff soap & water, Cohorting rules' },
      { area: 'Sterile Field Integrity & Surgical Asepsis', weightPct: 24, itemsPerSet: 6, focus: '1-inch border, strike-through contamination, hub scrubbing' },
      { area: 'CLABSI, CAUTI, SSI & Neutropenic Sepsis Alerts', weightPct: 24, itemsPerSet: 6, focus: 'ANC < 500 + fever ≥ 38.0°C, Foley gravity dependent flow' },
      { area: 'Antimicrobial Safety & Isolation Teaching', weightPct: 20, itemsPerSet: 5, focus: 'Vancomycin trough timing, gentamicin nephro/ototoxicity, home quarantine' }
    ]
  },
  'vital-signs-assessment': {
    label: 'Vital Signs, Pain & Focused Physical Assessment',
    approach: 'Links abnormal vital-sign trends, orthostatic shifts, adventitious breath/heart sounds, and cranial/neurological changes to early deterioration.',
    areas: [
      { area: 'Hemodynamic & Respiratory Vital Sign Deterioration', weightPct: 32, itemsPerSet: 8, focus: 'Orthostatic hypotension criteria, silent hypoxia, narrowing pulse pressure' },
      { area: 'Thorax, Lungs & Cardiac Auscultation Findings', weightPct: 28, itemsPerSet: 7, focus: 'Crackles vs stridor vs wheeze, S3/S4/murmur cues, 60-sec apical pulse' },
      { area: 'Abdominal, Vascular & Neurological Physical Exam', weightPct: 24, itemsPerSet: 6, focus: 'Inspection-auscultation-percussion-palpation order, PERRLA, pulses' },
      { area: 'Pain Assessment Tools & Pharmacologic/Non-Pharm Reassessment', weightPct: 16, itemsPerSet: 4, focus: 'FLACC/Wong-Baker/PAINAD, IV opioid peak reassessment' }
    ]
  },
  'mobility-skin': {
    label: 'Hygiene, Immobility, Pressure Injury & Transfer Safety',
    approach: 'Integrates Braden Scale risk triggers, pressure injury staging, safe assistive-device gait mechanics, and DVT prophylaxis.',
    areas: [
      { area: 'Pressure Injury Staging (1–4, Unstageable, DTI) & Braden Risk', weightPct: 28, itemsPerSet: 7, focus: 'Blanchable vs nonblanchable erythema, eschar vs slough, albumin/protein' },
      { area: 'Assistive Devices & Safe Patient Handling', weightPct: 28, itemsPerSet: 7, focus: 'Cane/walker weak-side mechanics, 3-point vs 2-point crutches, Up Good/Down Bad' },
      { area: 'Immobility Complications (DVT, Atelectasis, Contractures)', weightPct: 24, itemsPerSet: 6, focus: 'Unilateral calf swelling, Homan trap, never massage red calf, q2h turning' },
      { area: 'Hygienic Care, Aspiration Prevention & Foot Care', weightPct: 20, itemsPerSet: 5, focus: 'Diabetic podiatry boundaries, dysphagia swallowing cues, perineal wipe order' }
    ]
  },
  'safety-restraints': {
    label: 'Fall Prevention, Restraint Law, Fire & Seizure Safety',
    approach: 'Enforces strict legal/regulatory timelines (joint Commission restraint renewal, RACE/PASS, Morse score, seizure airway protection).',
    areas: [
      { area: 'Physical & Chemical Restraint Laws & Neurovascular Checks', weightPct: 32, itemsPerSet: 8, focus: '24h MD order, 1h face-to-face eval, q15-30m release/check, quick-release slip knot' },
      { area: 'Morse Fall Risk Intervention & Environmental Safety', weightPct: 24, itemsPerSet: 6, focus: 'Least-restrictive alternatives, non-skid socks, bed lowest locked, call light' },
      { area: 'Seizure & Aspiration Bedside Precautions', weightPct: 24, itemsPerSet: 6, focus: 'Lateral recovery position, padded rails, never insert tongue blade, suction setup' },
      { area: 'Fire (RACE/PASS), Electrical, Home O2 & Hazardous Exposure', weightPct: 20, itemsPerSet: 5, focus: 'Rescue horizontal away from fire, shut O2 valves per charge directive, cotton vs wool' }
    ]
  },
  'med-admin-calc': {
    label: 'Medication Administration Safety & Dosage Calculations',
    approach: 'Tests Six Rights, dimensional analysis IV/weight calculations, parenteral route landmarks, and high-alert error prevention.',
    areas: [
      { area: 'Parenteral, IV Flow Rate (gtt/min & mL/hr) & Weight Calculations', weightPct: 32, itemsPerSet: 8, focus: 'Exact mg/kg/day split, gravity drop factors (10/15/20/60 gtt/mL), heparin units/hr' },
      { area: 'High-Alert Medication Rights & Hold Thresholds', weightPct: 28, itemsPerSet: 7, focus: 'Two-RN verification (insulin/heparin/chemo), enteric/extended-release crush bans' },
      { area: 'Injection Landmarks, Z-Track, Ophthalmic/Otic & Inhaler Technique', weightPct: 24, itemsPerSet: 6, focus: 'Ventrogluteal site, pediatric pinna down/back, punctal occlusion, MDI spacer' },
      { area: 'Medication Error Prevention, Reconciliation & Incident Reporting', weightPct: 16, itemsPerSet: 4, focus: 'Client assessment first after error, never chart incident report in EHR' }
    ]
  },
  'oxygenation-airway': {
    label: 'Oxygenation Devices, Airway Suctioning & Pulmonary Hygiene',
    approach: 'Matches FiO2 delivery devices to hypoxic severity, safe suction duration/hyperoxygenation, and trach emergency care.',
    areas: [
      { area: 'Oxygen Delivery Systems & COPD Target Saturation (88%–92%)', weightPct: 32, itemsPerSet: 8, focus: 'Nasal cannula vs simple mask vs Venturi vs non-rebreather bag inflation' },
      { area: 'Endotracheal & Tracheostomy Suctioning & Decannulation Rescue', weightPct: 28, itemsPerSet: 7, focus: '10–15 sec intermittent suction on withdrawal, hyperoxygenate 100%, obturator at bedside' },
      { area: 'Incentive Spirometry, Positioning & Chest Physiotherapy', weightPct: 24, itemsPerSet: 6, focus: 'Inhale slowly (not exhale) on IS, High-Fowler vs good-lung-down unilateral positioning' },
      { area: 'Hypoxemia Cue Progression & Pulse Oximetry Accuracy', weightPct: 16, itemsPerSet: 4, focus: 'Restlessness/agitation early vs cyanosis late, CO poisoning/nail/perfusion traps' }
    ]
  },
  'elimination': {
    label: 'Urinary & Bowel Elimination, Catheters, Enemas & Ostomies',
    approach: 'Evaluates sterile Foley insertion/retention recognition, healthy vs ischemic stoma cues, and safe enema/impaction procedures.',
    areas: [
      { area: 'Urinary Retention, CAUTI Prevention & Indwelling Catheter Safety', weightPct: 32, itemsPerSet: 8, focus: 'Bladder scan before straight cath, bag below bladder, hematuria/obstruction flush' },
      { area: 'Ostomy Care (Colostomy vs Ileostomy) & Stoma Viability', weightPct: 28, itemsPerSet: 7, focus: 'Beefy red moist = normal; dusky/black = ischemia crisis; ileostomy high liquid output' },
      { area: 'Constipation, Fecal Impaction & Enema Safety Parameters', weightPct: 24, itemsPerSet: 6, focus: 'Left Sims position, bag max 18 inches above anus, vagal bradycardia during disimpaction' },
      { area: 'Urinary Diversion, Nephrostomy & Elimination Diagnostics', weightPct: 16, itemsPerSet: 4, focus: 'Specific gravity, clean-catch vs sterile port sample, CVA tenderness' }
    ]
  },
  'fluid-electrolytes': {
    label: 'Fluid Volume, Electrolytes & Acid-Base (ABG) Compensation',
    approach: 'Cross-checks serum Na/K/Ca/Mg ECG & neuro signs, IV tonicity shifts, and ROME ABG compensation.',
    areas: [
      { area: 'Potassium (3.5–5.0) & Calcium (8.5–10.5) Cardiac/Airway Emergencies', weightPct: 32, itemsPerSet: 8, focus: 'Peaked T waves + Calcium Gluconate first; Chvostek/Trousseau stridor; KCl infusion bans' },
      { area: 'Sodium (135–145) & Osmotic Cerebral Edema / Demyelination Limits', weightPct: 24, itemsPerSet: 6, focus: 'Hyponatremia seizures, 3% saline rate limits (≤8–10 mEq/24h), SIADH vs DI' },
      { area: 'ABG Interpretation (ROME) & Compensatory Mechanics', weightPct: 24, itemsPerSet: 6, focus: 'DKA Kussmaul, COPD chronic compensated respiratory acidosis, metabolic alkalosis NG suction' },
      { area: 'IV Fluid Tonicity (Isotonic/Hypotonic/Hypertonic) & Fluid Overload', weightPct: 20, itemsPerSet: 5, focus: '0.9% NS vs LR contraindications, crackles + JVD FVO vs dehydration skin/BP' }
    ]
  },
  'foundations-final': {
    label: 'Comprehensive Foundations Sitting Blueprint',
    approach: 'Integrates all 9 Foundations units using multi-client prioritization, safe delegation, medication holds, and ABC stabilization.',
    areas: [
      { area: 'Multi-Client Priority & Bedside ABC Deterioration', weightPct: 32, itemsPerSet: 8, focus: 'First client to assess among 4 admitted medical/surgical patients' },
      { area: 'Medication Safety, Hold Limits & Dosage Verification', weightPct: 24, itemsPerSet: 6, focus: 'Digoxin, Metoprolol, Insulin, Heparin/Warfarin, Opioids' },
      { area: 'Infection Control, Safety Restraints & Fall Prevention', weightPct: 24, itemsPerSet: 6, focus: 'Transmission tiers, restraint compliance, sterile barriers' },
      { area: 'Fluid/Electrolyte, Oxygenation & Elimination Foundations', weightPct: 20, itemsPerSet: 5, focus: 'ABG ROME, K+/Na+ alerts, Foley/ostomy/suction safety' }
    ]
  },

  // ===== GROUP 2: MED-SURG I & PATHOPHYSIOLOGY (9 domains) =====
  perioperative: {
    label: 'Perioperative Nursing (Pre-Op, Intra-Op & PACU Recovery)',
    approach: 'Enforces legal informed consent roles, malignant hyperthermia dantrolene rescue, and post-op VTE/atelectasis/evisceration protocols.',
    areas: [
      { area: 'Pre-Op Informed Consent, NPO, Allergy & Surgical Clearance', weightPct: 28, itemsPerSet: 7, focus: 'Surgeon explains procedure; nurse witnesses capacity; latex/iodine cross-allergy; metformin/anticoagulant holds' },
      { area: 'Intra-Op Safety & Malignant Hyperthermia Emergency', weightPct: 24, itemsPerSet: 6, focus: 'ETCO2 spike + jaw rigidity + high temp → stop volatile agents + IV Dantrolene' },
      { area: 'PACU Airway, Hypoxia, Hemorrhage & Shock Surveillance', weightPct: 28, itemsPerSet: 7, focus: 'Airway patency first, Aldrete score, sudden hypotension/tachycardia, urinary retention' },
      { area: 'Post-Op Wound Dehiscence/Evisceration & VTE/Pneumonia Prevention', weightPct: 20, itemsPerSet: 5, focus: 'Sterile NS-moistened gauze + flex knees for evisceration; splinting; SCDs' }
    ]
  },
  respiratory: {
    label: 'Medical-Surgical Respiratory Disorders (COPD, Asthma, Pneumonia, PE, Chest Tubes)',
    approach: 'Differentiates obstructive/restrictive gas exchange crises, chest-tube bubbling vs tidaling rules, and pulmonary embolism rescue.',
    areas: [
      { area: 'COPD, Status Asthmaticus & Acute Respiratory Failure', weightPct: 32, itemsPerSet: 8, focus: 'Target SpO2 88–92%, silent chest in asthma = impending arrest, rescue albuterol before steroid' },
      { area: 'Pulmonary Embolism (PE) & Pneumonia Triage', weightPct: 24, itemsPerSet: 6, focus: 'Sudden pleuritic dyspnea + DVT history → High-Fowler + O2 + heparin; CURB-65' },
      { area: 'Chest Tube Drainage & Tension Pneumothorax Rescue', weightPct: 28, itemsPerSet: 7, focus: 'Gentle bubbling suction ok, continuous water-seal bubbling = air leak; sterile 3-sided occlusive dressing' },
      { area: 'Tuberculosis (RIPE), Thoracentesis & Bronchoscopy Safety', weightPct: 16, itemsPerSet: 4, focus: 'Verify gag reflex post-bronchoscopy; RIPE hepatotoxicity/orange secretions/optic neuritis' }
    ]
  },
  cardiovascular: {
    label: 'Medical-Surgical Cardiovascular Disorders (HF, CAD/MI, HTN, PAD/PVD)',
    approach: 'Separates left vs. right heart failure, arterial vs. venous insufficiency positioning, and acute ischemic vs. hypertensive emergencies.',
    areas: [
      { area: 'Left vs. Right Heart Failure & Acute Pulmonary Edema', weightPct: 28, itemsPerSet: 7, focus: 'Pink frothy sputum (HOB up, furosemide, morphine); weight gain > 2–3 lb/day; BNP' },
      { area: 'CAD, Angina, Acute MI (MONA-B) & Hypertensive Crisis', weightPct: 28, itemsPerSet: 7, focus: 'Morphine/O2/Nitro/Aspirin/Beta-blocker; sildenafil-nitro fatality; gradual BP drop (≤25%)' },
      { area: 'PAD vs. PVD, Aortic Aneurysm & Infective Endocarditis', weightPct: 24, itemsPerSet: 6, focus: 'PAD dangle dependent vs PVD elevate legs; pulsating abdominal mass avoid palpation' },
      { area: 'Cardiovascular Pharmacotherapy & Hold Boundaries', weightPct: 20, itemsPerSet: 5, focus: 'Digoxin (>2.0/halos), ACEi angioedema/K+, Beta-blocker HR/SBP holds' }
    ]
  },
  'hematology-immune': {
    label: 'Hematologic, Oncologic, Immune & Transfusion Disorders',
    approach: 'Governs blood transfusion reaction immediate shut-off, sickle cell vaso-occlusive rescue, neutropenia, DIC, and anaphylaxis.',
    areas: [
      { area: 'Blood Product Administration & Transfusion Reactions', weightPct: 32, itemsPerSet: 8, focus: '18–20G catheter, 0.9% NS only, 15-min check; stop transfusion first + change tubing + hang NS' },
      { area: 'Anemias, Sickle Cell Crisis & Polycythemia/DIC', weightPct: 24, itemsPerSet: 6, focus: 'HOP (Hydration, Oxygenation, Pain opioids) for sickle cell; thrombocytopenia bleeding precautions' },
      { area: 'Immunocompromise, HIV/AIDS, SLE & Neutropenic Sepsis', weightPct: 24, itemsPerSet: 6, focus: 'ANC < 500 precautions, CD4 < 200 opportunistic prophylaxis, nephrotoxic lupus nephritis' },
      { area: 'Hypersensitivity, Anaphylaxis & Oncology Extravasation Emergencies', weightPct: 20, itemsPerSet: 5, focus: 'IM Epinephrine 1:1000 outer thigh first; stop vesicant infusing immediately' }
    ]
  },
  endocrine: {
    label: 'Endocrine Disorders (Diabetes Mellitus, Thyroid, Parathyroid & Adrenal)',
    approach: 'Contrasts hypoglycemia vs. DKA/HHS, hypothyroidism vs. thyroid storm, Addison crisis vs. Cushing, and SIADH vs. DI.',
    areas: [
      { area: 'Diabetes Mellitus: Hypoglycemia (15/15) & Insulin Kinetics', weightPct: 32, itemsPerSet: 8, focus: 'Conscious 15g fast carb vs unconscious IV D50/IM glucagon; Lispro 15 min, NPH cloudy, Glargine zero peak' },
      { area: 'Thyroid & Parathyroid Crises (Storm, Myxedema, Tetany)', weightPct: 28, itemsPerSet: 7, focus: 'PTU before Lugol + propranolol (never ASA); post-thyroidectomy tracheostomy tray + calcium gluconate' },
      { area: 'Adrenal Disorders (Addisonian Crisis vs. Cushing Syndrome)', weightPct: 24, itemsPerSet: 6, focus: 'Addison "3 Hs + low BP" → IV hydrocortisone + NS/D5; Cushing infection/hyperglycemia/fluid watch' },
      { area: 'Pituitary Posterior Balance (SIADH vs. Diabetes Insipidus)', weightPct: 16, itemsPerSet: 4, focus: 'SIADH fluid restrict + hyponatremia seizures; DI massive polyuria + hypernatremia + desmopressin' }
    ]
  },
  'gi-hepatic': {
    label: 'Gastrointestinal, Biliary, Hepatic & Pancreatic Disorders',
    approach: 'Prioritizes hemorrhagic varices/GI bleed airway-volume resuscitation, hepatic encephalopathy lactulose titration, pancreatitis, and NG/obstruction care.',
    areas: [
      { area: 'Upper/Lower GI Bleed, Esophageal Varices & Peptic Ulcer Crisis', weightPct: 28, itemsPerSet: 7, focus: '2 large-bore IVs, type & cross, octreotide/Blakemore tube scissors at bedside, coffee-ground vs hematemesis' },
      { area: 'Cirrhosis, Hepatic Encephalopathy & Portal Hypertension', weightPct: 24, itemsPerSet: 6, focus: 'Asterixis + elevated ammonia → Lactulose titration (2–3 soft stools/day), paracentesis albumin/void first' },
      { area: 'Acute Pancreatitis, Cholecystitis & Appendicitis', weightPct: 24, itemsPerSet: 6, focus: 'Pancreatitis NPO/NG + fetal position + no morphine biliary spasm controversy (fentanyl/hydromorphone); sudden RLQ relief = perforation' },
      { area: 'Bowel Obstruction, IBD (Crohn vs. UC) & Enteral/NG Nutrition', weightPct: 24, itemsPerSet: 6, focus: 'High-pitched borborygmi early vs absent late; pH ≤ 5.5 + X-ray NG verify; toxic megacolon' }
    ]
  },
  renal: {
    label: 'Renal & Urinary Tract Disorders (AKI, CKD, Dialysis & Nephrolithiasis)',
    approach: 'Protects AV fistulas, differentiates prerenal/intrarenal/postrenal AKI phases, prevents disequilibrium syndrome, and filters calculi.',
    areas: [
      { area: 'Acute Kidney Injury (Prerenal/Intrarenal/Postrenal) & Phases', weightPct: 28, itemsPerSet: 7, focus: 'UOP < 30 mL/hr oliguric phase hyperkalemia; diuretic phase dehydration/hypokalemia' },
      { area: 'Chronic Kidney Disease & Hemodialysis / Peritoneal Dialysis Safety', weightPct: 32, itemsPerSet: 8, focus: 'Thrill/bruit on AV fistula (no BP/IV/labs that arm), hold dialyzable BP meds pre-HD, cloudy PD effluent = peritonitis' },
      { area: 'Nephrolithiasis, Pyelonephritis & Glomerulonephritis', weightPct: 20, itemsPerSet: 5, focus: 'Strain all urine, post-strep hematuria/periorbital edema, hydration + pain first' },
      { area: 'Renal Diet, Phosphate Binders & Contrast Nephropathy', weightPct: 20, itemsPerSet: 5, focus: 'Low K/Na/Phos; hold Metformin 48h around IV iodinated contrast + check Cr' }
    ]
  },
  'neuro-msk': {
    label: 'Musculoskeletal Trauma, Fractures & Neurosensory Care',
    approach: 'Detects 6 Ps compartment syndrome, fat embolism petechiae, traction/arthroplasty hip dislocations, and acute stroke/glaucoma emergencies.',
    areas: [
      { area: 'Compartment Syndrome, Fat Embolism & Fracture Stabilization', weightPct: 32, itemsPerSet: 8, focus: 'Pain unrelieved by opioids + paresthesia → elevate AT heart level (never high) & loosen/bivalve cast; upper-chest petechiae + hypoxemia' },
      { area: 'Total Joint Arthroplasty & Traction Nursing Rules', weightPct: 24, itemsPerSet: 6, focus: 'Posterior hip: abduction pillow, no flexion > 90°, no crossing legs; Skeletal traction weights hang free' },
      { area: 'Acute Stroke (Ischemic vs. Hemorrhagic), Seizures & Migraines', weightPct: 24, itemsPerSet: 6, focus: 'STAT non-contrast head CT first before tPA/alteplase; strict BP/bleeding exclusions; aspiration screen' },
      { area: 'Sensory Emergencies (Angle-Closure Glaucoma, Retinal Detachment, Meniere)', weightPct: 20, itemsPerSet: 5, focus: 'Severe eye pain + halos → miotics (no atropine!); sudden curtain/floaters = detachment; low-Na Meniere' }
    ]
  },
  'medsurg-final': {
    label: 'Comprehensive Medical-Surgical Nursing Sitting Blueprint',
    approach: 'Synthesizes perioperative, cardiopulmonary, renal, endocrine, GI, hematologic, and neuro-musculoskeletal priorities.',
    areas: [
      { area: 'Cardiopulmonary & Shock Deterioration Priorities', weightPct: 28, itemsPerSet: 7, focus: 'HF pulmonary edema, PE, chest tubes, ACS MONA-B' },
      { area: 'Metabolic, Endocrine & Renal Electrolyte Emergencies', weightPct: 28, itemsPerSet: 7, focus: 'DKA vs HHS, thyroid storm, Addison crisis, AKI K+ alerts' },
      { area: 'GI/Hepatic, Perioperative & Hematologic Safety', weightPct: 24, itemsPerSet: 6, focus: 'Transfusion reaction stop, malignant hyperthermia, varices, pancreatitis' },
      { area: 'Neurovascular, Musculoskeletal & Sensory Trauma', weightPct: 20, itemsPerSet: 5, focus: 'Compartment syndrome, fat embolism, STAT CT stroke protocol' }
    ]
  },

  // ===== GROUP 3: PHARMACOLOGY (8 domains) =====
  'pharm-basics': {
    label: 'Pharmacokinetics, Pharmacodynamics & Safe Administration',
    approach: 'Tests absorption/first-pass metabolism, protein-binding displacement, peak/trough draws, half-life accumulation, and teratogenic safeguards.',
    areas: [
      { area: 'ADME, First-Pass Effect, Half-Life & Renal/Hepatic Clearance', weightPct: 28, itemsPerSet: 7, focus: 'Bioavailability oral vs IV, low albumin free-drug toxicity (warfarin/phenytoin), CYP450 inducers/inhibitors' },
      { area: 'Therapeutic Drug Monitoring (Peak/Trough & Narrow TI)', weightPct: 28, itemsPerSet: 7, focus: 'Trough 30 min pre-dose; Peak 30 min post-IV; Lithium/Digoxin/Theophylline/Vancomycin windows' },
      { area: 'Adverse Drug Reactions, Anaphylaxis & Pharmacogenetics', weightPct: 24, itemsPerSet: 6, focus: 'True anaphylaxis vs predictable GI side effect; black-box warnings; Beers Criteria geriatric limits' },
      { area: 'Pregnancy Teratogens, Legal Controlled Substances & Orders', weightPct: 20, itemsPerSet: 5, focus: 'FDA Pregnancy D/X (ACEi, Warfarin, Isotretinoin, Methotrexate, Statins), Schedule II waste witness' }
    ]
  },
  'pharm-ans': {
    label: 'Autonomic Nervous System Pharmacology (Adrenergic & Cholinergic)',
    approach: 'Matches alpha/beta agonism-antagonism and muscarinic/nicotinic mechanisms to bronchospasm, bradycardia, urinary retention, and myasthenic vs. cholinergic crises.',
    areas: [
      { area: 'Beta-Blockers (Selective Beta-1 vs. Nonselective Beta-1/2)', weightPct: 28, itemsPerSet: 7, focus: 'Propranolol asthma bronchospasm contraindication; masking hypoglycemia tachycardia; HR < 60/SBP < 100 holds' },
      { area: 'Alpha-1 Antagonists, Alpha-2 Agonists & Vasopressors', weightPct: 24, itemsPerSet: 6, focus: 'Tamsulosin/prazosin first-dose orthostasis at bedtime; clonidine rebound HTN' },
      { area: 'Cholinergics (Neostigmine/Pyridostigmine) & Myasthenia Crisis', weightPct: 24, itemsPerSet: 6, focus: 'SLUDGE cholinergic toxicity → Atropine rescue; peak-timing 30–60 min pre-meals' },
      { area: 'Anticholinergic Toxicity ("Blind, Mad, Red, Hot, Dry")', weightPct: 24, itemsPerSet: 6, focus: 'Contraindicated in narrow-angle glaucoma/BPH; physostigmine severe delirium antidote' }
    ]
  },
  'pharm-cv': {
    label: 'Cardiovascular, Renal & Coagulation Pharmacotherapy',
    approach: 'Drills ACEi/ARB/Loop/Thiazide/K-sparing holds, Digoxin toxicity triggers, Statin rhabdomyolysis, and Warfarin/Heparin/DOAC monitoring.',
    areas: [
      { area: 'Antihypertensives & Heart Failure Drugs (ACEi, ARB, CCB, Digoxin)', weightPct: 28, itemsPerSet: 7, focus: 'ACEi dry cough/angioedema/hyperkalemia/pregnancy; Digoxin K+ < 3.5 trap + Digibind' },
      { area: 'Diuretics (Loop, Thiazide, Potassium-Sparing & Osmotic)', weightPct: 24, itemsPerSet: 6, focus: 'Furosemide ototoxicity/hypokalemia; Spironolactone hyperkalemia; Mannitol crystallization filter' },
      { area: 'Anticoagulants, Antiplatelets & Thrombolytics', weightPct: 28, itemsPerSet: 7, focus: 'Heparin aPTT + HIT platelets → Protamine; Warfarin PT/INR (2–3) + Vitamin K; tPA hemorrhage screen' },
      { area: 'Lipid-Lowering, Vasodilators (Nitro) & Antiarrhythmics', weightPct: 20, itemsPerSet: 5, focus: 'Statin CK muscle pain/rhabdomyolysis; Nitroglycerin 5-min x3 / PDE-5 hold; Amiodarone pulmonary fibrosis/thyroid' }
    ]
  },
  'pharm-resp-gi': {
    label: 'Respiratory & Gastrointestinal Pharmacology',
    approach: 'Tests rescue vs. controller inhaler sequencing, theophylline toxicity, PPIs vs. antacids vs. sucralfate timing, and antiemetic/motility alerts.',
    areas: [
      { area: 'Bronchodilators (SABA/LABA), Anticholinergics & Methylxanthines', weightPct: 28, itemsPerSet: 7, focus: 'Albuterol BEFORE corticosteroid inhaler; SABA tachycardia/K+ shift; Theophylline seizures > 20 mcg/mL' },
      { area: 'Inhaled Corticosteroids (ICS), Montelukast & Mast Cell Stabilizers', weightPct: 24, itemsPerSet: 6, focus: 'Rinse & spit post-fluticasone (candida); never use ICS/montelukast for acute bronchospasm' },
      { area: 'PPIs, H2 Blockers, Sucralfate & Antacids', weightPct: 24, itemsPerSet: 6, focus: 'PPIs before first meal + C. diff/fracture risk; Sucralfate empty stomach 1h before meals/antacids' },
      { area: 'Antiemetics, Prokinetics & Bowel Motility Agents', weightPct: 24, itemsPerSet: 6, focus: 'Metoclopramide tardive dyskinesia/EPS; Ondansetron QT prolongation; Lactulose ammonia titration' }
    ]
  },
  'pharm-endocrine': {
    label: 'Endocrine Pharmacology (Insulins, Oral Antidiabetics, Thyroid & Steroids)',
    approach: 'Drills insulin onset/peak/duration windows, metformin lactic acidosis holds, levothyroxine absorption, and glucocorticoid taper rules.',
    areas: [
      { area: 'Insulins (Rapid, Short, Intermediate, Long-Acting & Mixed)', weightPct: 32, itemsPerSet: 8, focus: 'Lispro/Aspart 15 min w/ food; Regular IV only for DKA; NPH clear-then-cloudy draw; Glargine never mix' },
      { area: 'Oral & Non-Insulin Antidiabetics (Metformin, Sulfonylureas, SGLT2/GLP-1)', weightPct: 24, itemsPerSet: 6, focus: 'Metformin hold 48h iodinated contrast / AKI; Glipizide disulfiram/sulfa/hypoglycemia; Pioglitazone HF edema' },
      { area: 'Thyroid Replacement (Levothyroxine) & Antithyroid (PTU/Methimazole)', weightPct: 24, itemsPerSet: 6, focus: 'Levothyroxine empty stomach morning, avoid Ca/Fe 4h, lifelong; PTU agranulocytosis sore throat' },
      { area: 'Corticosteroids (Prednisone, Hydrocortisone, Dexamethasone)', weightPct: 20, itemsPerSet: 5, focus: 'Never stop abruptly (Addison crisis); monitor hyperglycemia, infection masking, GI bleed, osteoporosis' }
    ]
  },
  'pharm-antiinfective': {
    label: 'Anti-Infective, Antimicrobial & Antiviral Pharmacotherapy',
    approach: 'Prevents fatal cross-allergies, red-man infusions, aminoglycoside renal/cranial VIII injury, tendon rupture, and opportunistic fungal/TB toxicity.',
    areas: [
      { area: 'Beta-Lactams, Vancomycin & Aminoglycosides', weightPct: 28, itemsPerSet: 7, focus: 'Penicillin anaphylaxis cross-risk; Vancomycin 60–90m infusion/trough 10–20; Gentamicin BUN/Cr + tinnitus' },
      { area: 'Fluoroquinolones, Tetracyclines, Macrolides & Sulfonamides', weightPct: 24, itemsPerSet: 6, focus: 'Ciprofloxacin Achilles rupture; Doxycycline teeth/sun/no milk/pregnancy; TMP-SMX SJS rash + fluids' },
      { area: 'Antitubercular Therapy (RIPE) & Opportunistic Antifungals', weightPct: 28, itemsPerSet: 7, focus: 'Isoniazid B6 neuropathy; Rifampin orange fluids + OCP failure; Ethambutol vision; Amphotericin B kidney/rigors' },
      { area: 'Antivirals (Acyclovir, Oseltamivir, ART) & Stewardship', weightPct: 20, itemsPerSet: 5, focus: 'Culture BEFORE first antibiotic dose; HIV ART 100% adherence; Acyclovir IV hydration' }
    ]
  },
  'pharm-cns': {
    label: 'CNS, Pain, Antiepileptic & Psychotropic Medications',
    approach: 'Manages opioid/benzodiazepine respiratory rescue, antiepileptic therapeutic windows, SSRI/SNRI/MAOI/Lithium traps, and EPS crises.',
    areas: [
      { area: 'Opioids, NSAIDs, Acetaminophen & Local Anesthetics', weightPct: 24, itemsPerSet: 6, focus: 'Naloxone 0.4 mg short half-life re-sedation; Acetylcysteine APAP max 3–4g/day; Ketorolac GI/renal limit 5d' },
      { area: 'Antidepressants (SSRIs, TCAs, MAOIs) & Mood Stabilizers (Lithium/Valproate)', weightPct: 28, itemsPerSet: 7, focus: 'Lithium 0.6–1.2/Na+ link/NSAID trap; MAOI tyramine + 14-day washout; Serotonin syndrome' },
      { area: 'Antipsychotics (First vs. Second Gen) & EPS / NMS Emergencies', weightPct: 24, itemsPerSet: 6, focus: 'Clozapine agranulocytosis ANC; Haloperidol NMS rigidity + fever → Dantrolene; Acute dystonia Benztropine' },
      { area: 'Antiepileptics (Phenytoin, Carbamazepine, Valproate) & Sedatives', weightPct: 24, itemsPerSet: 6, focus: 'Phenytoin 10–20 mcg/mL/gingival hyperplasia/IV flush w/ NS; Flumazenil benzo reversal seizure risk' }
    ]
  },
  'pharm-high-alert': {
    label: 'High-Alert IV Titrations, Antidotes & Critical Infusion Safety',
    approach: 'Enforces ISMP high-alert safety: lethal electrolyte rules, vasoactive titration/extravasation phentolamine, heparin/insulin protocols, and exact antidotes.',
    areas: [
      { area: 'ISMP Rescue Antidote Pairs & Emergency Reversal Agents', weightPct: 32, itemsPerSet: 8, focus: 'Calcium Gluconate (Mg/K+), Protamine, Vitamin K/PCC, Naloxone, Flumazenil, Digibind, Glucagon, Phentolamine' },
      { area: 'Vasoactive Pressors & Antiarrhythmic IV Infusions', weightPct: 24, itemsPerSet: 6, focus: 'Norepinephrine central line/phentolamine extravasation; Nitroprusside light-protect + cyanide; Dopamine' },
      { area: 'Lethal IV Electrolytes & Hypertonic Infusion Controls', weightPct: 24, itemsPerSet: 6, focus: 'Never IV push KCl (verify UOP ≥ 30); Magnesium eclampsia tox; 3% NaCl osmotic rate ceiling' },
      { area: 'IV Heparin, Regular Insulin & Thrombolytic Weight Protocols', weightPct: 20, itemsPerSet: 5, focus: 'Two-nurse double-check, titration nomograms, priming tubing to bind insulin adsorption' }
    ]
  },

  // ===== GROUP 4: MATERNAL/OB & PEDIATRIC NURSING (10 domains) =====
  'ob-antepartum': {
    label: 'Antepartum Care, GTPAL, Prenatal Labs & High-Risk Pregnancy',
    approach: 'Calculates GTPAL/Naegele EDB, interprets Rh sensitization/TORCH screens, and differentiates benign pregnancy changes from danger signs.',
    areas: [
      { area: 'GTPAL Parity, Naegele Rule & Maternal Physiologic Adaptation', weightPct: 24, itemsPerSet: 6, focus: 'Twins = 1 gravida/1 para; supine hypotensive syndrome left lateral; physiologic anemia' },
      { area: 'Prenatal Screening, GDM Glucose Challenge & TORCH Infections', weightPct: 28, itemsPerSet: 7, focus: '1h GTT 130–140 trigger → 3h GTT; GBS 35–37 wk penicillin prophylaxis; Live vaccine contraindications' },
      { area: 'RhoGAM (Rh Immune Globulin) & Early Bleeding (Ectopic / Hydatidiform Mole)', weightPct: 24, itemsPerSet: 6, focus: 'RhoGAM 28 wk & <72h post-birth if Rh-mom/Rh+ baby; unilateral stabbing + shoulder pain = ruptured ectopic; Molar hCG surveillance' },
      { area: 'Hyperemesis Gravidarum, Fetal Well-Being (NST/BPP) & Warning Cues', weightPct: 24, itemsPerSet: 6, focus: 'Reactive NST (2 accels 15x15 in 20m); danger signs: gush of fluid, visual blur, painful contractions <37w' }
    ]
  },
  'ob-bleeding-pih': {
    label: 'Third-Trimester Bleeding (Previa vs. Abruptio) & Preeclampsia / MgSO4',
    approach: 'Contrasts painless bright previa (NO pelvic exam) from painful rigid abruption (DIC), plus Magnesium Sulfate neurotoxicity vs. eclamptic seizures.',
    areas: [
      { area: 'Placenta Previa vs. Abruptio Placentae Differential & Actions', weightPct: 32, itemsPerSet: 8, focus: 'Previa: painless bright red → NEVER do vaginal exam; Abruption: board-like rigid painful → shock/DIC/hypofibrinogenemia' },
      { area: 'Gestational HTN, Severe Preeclampsia & HELLP Syndrome', weightPct: 28, itemsPerSet: 7, focus: 'BP ≥160/110, RUQ epigastric pain, blurred vision, hyperreflexia +4 clonus; HELLP low platelets' },
      { area: 'Magnesium Sulfate Therapeutic Monitoring & Toxicity Rescue', weightPct: 24, itemsPerSet: 6, focus: 'Target 4–7 mEq/L; hold if absent DTRs, RR < 12, UOP < 30 mL/hr → Calcium Gluconate 1g IV' },
      { area: 'Emergency Corticosteroid Lung Maturity & Delivery Timing', weightPct: 16, itemsPerSet: 4, focus: 'Betamethasone IM 24–34 wk; Hydralazine/Labetalol/Nifedipine severe BP lowering' }
    ]
  },
  'ob-intrapartum': {
    label: 'Intrapartum Labor Stages, EFM Strip (VEAL CHOP) & Induction Safety',
    approach: 'Decodes fetal heart rate tracings instantaneously using VEAL CHOP MINE, stops oxytocin for tachysystole, and manages epidural hypotension.',
    areas: [
      { area: 'EFM Strip Interpretation & VEAL CHOP Priority Sequence', weightPct: 36, itemsPerSet: 9, focus: 'Variable → Cord → Move client; Early → Head → Normal; Accels → Okay; Late → Placental insuff → Stop Pitocin, Left side, O2, Bolus' },
      { area: 'Stages & Phases of Labor, Station, Effacement & Pain Management', weightPct: 24, itemsPerSet: 6, focus: 'Transition 8–10 cm urges to push; Epidural pre-hydration bolus + ephedrine hypotension rescue' },
      { area: 'Oxytocin (Pitocin) Titration, Tachysystole & Cervical Ripening', weightPct: 24, itemsPerSet: 6, focus: 'Contractions >5 in 10 min or >90 sec or FHR late decels → STOP Pitocin immediately' },
      { area: 'Amniotomy Infection Watch & Non-Pharmacologic Comfort Support', weightPct: 16, itemsPerSet: 4, focus: 'Check FHR immediately after ROM (cord prolapse check); Temp q2h post-ROM' }
    ]
  },
  'ob-emergencies': {
    label: 'Obstetric Emergencies (Prolapsed Cord, Shoulder Dystocia, Rupture, AFE)',
    approach: 'Executes second-by-second emergency maneuvers before C-section prep: gloved hand lifting presenting part off cord, McRoberts, rupture shock.',
    areas: [
      { area: 'Umbilical Cord Prolapse Immediate Rescue Sequence', weightPct: 32, itemsPerSet: 8, focus: 'Keep gloved fingers inside vagina lifting head off cord + Knee-chest/Trendelenburg + STOP Pitocin + O2; never push cord back in' },
      { area: 'Shoulder Dystocia (Turtle Sign) Maneuvers & Neonatal Trauma Check', weightPct: 24, itemsPerSet: 6, focus: 'McRoberts knees-to-chest + suprapubic pressure (NEVER fundal pressure!); post-birth clavicle crepitus / Moro symmetry' },
      { area: 'Uterine Rupture & Amniotic Fluid Embolism (AFE) Crises', weightPct: 24, itemsPerSet: 6, focus: 'Rupture: ripping pain, loss of fetal station, sudden FHR loss; AFE: sudden dyspnea, DIC, cyanosis' },
      { area: 'Preterm Labor Tocolysis & Chorioamnionitis Intervention', weightPct: 20, itemsPerSet: 5, focus: 'Terbutaline hold HR > 120; Nifedipine/Indomethacin contraindications; Broad-spectrum IV abx' }
    ]
  },
  'ob-postpartum': {
    label: 'Postpartum Assessment (BUBBLE-HE), Hemorrhage & Uterotonic Safety',
    approach: 'Identifies boggy/displaced fundus hemorrhage vs. bladder distention, applies uterotonic contraindications, and prevents VTE/postpartum psychosis.',
    areas: [
      { area: 'Postpartum Hemorrhage (4 Ts) & Fundal Massage / Bladder Void', weightPct: 32, itemsPerSet: 8, focus: 'Boggy displaced midline-right → massage fundus & empty bladder first; saturated pad in 15 min = hemorrhage' },
      { area: 'Uterotonic Drug Contraindications & Rescue Sequence', weightPct: 28, itemsPerSet: 7, focus: 'Oxytocin first; Methylergonovine (Methergine) CONTRAINDICATED in HTN/preeclampsia; Carboprost CONTRAINDICATED in Asthma; Misoprostol' },
      { area: 'BUBBLE-HE Physical Assessment, Lochia & Infection Alerts', weightPct: 24, itemsPerSet: 6, focus: 'Rubra→Serosa→Alba regression; foul odor/temp >38°C = endometritis; unilateral calf/breast engorgement vs mastitis' },
      { area: 'Postpartum Blues vs. Depression vs. Postpartum Psychosis', weightPct: 16, itemsPerSet: 4, focus: 'Hallucinations/harm thoughts = psychiatric emergency; Rubella vaccine non-immune no pregnancy 1 mo' }
    ]
  },
  newborn: {
    label: 'Newborn Transition, Thermoregulation, Hypoglycemia & Phototherapy',
    approach: 'Scores APGAR at 1/5 min, prevents cold-stress hypoglycemia cascade, distinguishes pathologic <24h jaundice from physiologic, and protects bilirubin infants.',
    areas: [
      { area: 'APGAR Scoring, Initial Airway & Thermoregulation (4 Heat Loss Modes)', weightPct: 28, itemsPerSet: 7, focus: 'Mouth-then-nose bulb suction; APGAR 0–3 resuscitation, 4–6 stimulation/O2; skin-to-skin + cap' },
      { area: 'Neonatal Hypoglycemia (< 40–45 mg/dL), LGA/IDM & Sepsis Cues', weightPct: 24, itemsPerSet: 6, focus: 'Jitteriness, hypotonia, weak cry, hypothermia → heel stick BG → immediate feeding or IV D10W' },
      { area: 'Hyperbilirubinemia, Phototherapy Safety & Kernicterus', weightPct: 28, itemsPerSet: 7, focus: 'Jaundice < 24 hours = hemolytic emergency; eye shields + genital cover + q2h turning + no lotions' },
      { area: 'Newborn Medications, NAS Finnegan Scoring & Congenital Screens', weightPct: 20, itemsPerSet: 5, focus: 'Erythromycin eye prophylaxis, Vitamin K IM vastus lateralis; NAS low-stim swaddling; PKU after 24h milk feeds' }
    ]
  },
  'peds-growth': {
    label: 'Pediatric Growth, Development, Immunizations & Hospital Safety',
    approach: 'Maps Erikson/Piaget milestones, live vs. inactivated vaccine contraindications, pediatric vitals/pain scales, and age-safe toy/medication rules.',
    areas: [
      { area: 'Erikson & Piaget Milestones & Age-Appropriate Play/Teaching', weightPct: 28, itemsPerSet: 7, focus: 'Infant trust vs mistrust, Toddler autonomy/parallel play/separation anxiety, Adolescent peer body image' },
      { area: 'Pediatric Immunization Schedule & Contraindications', weightPct: 28, itemsPerSet: 7, focus: 'DTaP/IPV/MMR/Varicella ages; MMR/Varicella live contraindicated in pregnancy/chemo/severe egg trap cleared/neomycin' },
      { area: 'Pediatric Vital Signs, FLACC/FACES Pain & Weight Dosage Math', weightPct: 24, itemsPerSet: 6, focus: 'Anterior fontanel closes 12–18m; weight-based mg/kg/dose ceiling; non-aspirin fever (Reye syndrome)' },
      { area: 'Hospitalization Stress, Informed Consent & Child Maltreatment Reporting', weightPct: 20, itemsPerSet: 5, focus: 'Emancipated/pregnant minor exceptions; mandatory abuse suspicion reporting; spiral fractures/burns' }
    ]
  },
  'peds-resp-cardiac': {
    label: 'Pediatric Respiratory & Cardiac Emergencies (Epiglottitis, Croup, TOF, Kawasaki)',
    approach: 'Enforces "hands-off airway" for epiglottitis, knee-chest Tet spell physiology, CHF digoxin/weight cues, and Kawasaki IVIG + Aspirin paradox.',
    areas: [
      { area: 'Epiglottitis vs. Croup (Laryngotracheobronchitis) & RSV Bronchiolitis', weightPct: 32, itemsPerSet: 8, focus: 'Drooling + tripod + dysphonia = NEVER throat culture/tongue depressor; Croup barky cough cool mist + dexamethasone + racemic epi' },
      { area: 'Cyanotic CHD (Tetralogy of Fallot) & Tet Spell Rescue', weightPct: 24, itemsPerSet: 6, focus: '4 defects (PROV); hypercyanotic spell → knee-chest position + 100% O2 + morphine + fluid bolus' },
      { area: 'Left-to-Right Shunts (VSD/ASD/PDA), Coarctation & Pediatric Digoxin', weightPct: 24, itemsPerSet: 6, focus: 'Bounding upper vs weak femoral pulses (CoA); hold infant digoxin HR < 90–110 bpm; periorbital feeding fatigue' },
      { area: 'Kawasaki Disease, Rheumatic Fever & Cystic Fibrosis', weightPct: 20, itemsPerSet: 5, focus: 'Strawberry tongue/peeling hands → high-dose IVIG + Aspirin (only Reye exception!); CF pancreatic enzymes WITH meals' }
    ]
  },
  'peds-gi-renal-neuro': {
    label: 'Pediatric GI, Renal, Metabolic & Neurologic Disorders',
    approach: 'Separates surgical GI emergencies (pyloric stenosis, intussusception, Hirschsprung), nephrotic vs. AGN renal syndromes, and pediatric ICP/meningitis.',
    areas: [
      { area: 'Pediatric GI Surgical Alerts (Pyloric, Intussusception, Hirschsprung, TEF)', weightPct: 32, itemsPerSet: 8, focus: 'Projectile nonbilious + olive mass (pyloric hypochloremic alkalosis); currant jelly + sausage mass; ribbon-like toxic megacolon' },
      { area: 'Nephrotic Syndrome vs. Acute Glomerulonephritis (PSGN)', weightPct: 24, itemsPerSet: 6, focus: 'Nephrotic massive proteinuria/hypoalbuminemia/steroids; PSGN dark tea hematuria/HTN after strep' },
      { area: 'Bacterial Meningitis, VP Shunt Malfunction & Increased ICP', weightPct: 24, itemsPerSet: 6, focus: 'Droplet precautions 24h after IV abx; bulging fontanel/high-pitched cry/sunset eyes; supine HOB 30° midline' },
      { area: 'Dehydration Rehydration Math, DKA Pediatric Watch & Wilms Tumor', weightPct: 20, itemsPerSet: 5, focus: 'DO NOT PALPATE abdominal Wilms mass ("Do Not Palpate" sign); oral rehydration small frequent sips' }
    ]
  },
  'ob-peds-final': {
    label: 'Cumulative Maternal-Newborn & Pediatric Nursing Blueprint',
    approach: 'Combines high-risk obstetrics, EFM/emergency deliveries, neonatal stabilization, and acute pediatric cardiac/respiratory/GI safety.',
    areas: [
      { area: 'High-Risk Antepartum, Intrapartum EFM & OB Emergencies', weightPct: 28, itemsPerSet: 7, focus: 'Previa vs abruption, MgSO4 toxicity, VEAL CHOP, cord prolapse' },
      { area: 'Postpartum Hemorrhage, Uterotonics & Newborn Transition', weightPct: 24, itemsPerSet: 6, focus: 'Boggy fundus bladder first, Methergine/Carboprost contraindications, phototherapy/hypoglycemia' },
      { area: 'Pediatric Airway, Congenital Cardiac & Infectious Crises', weightPct: 28, itemsPerSet: 7, focus: 'Epiglottitis hands-off, Tet spell knee-chest, Kawasaki IVIG/ASA, meningitis isolation' },
      { area: 'Pediatric GI/Renal Surgical & Growth/Vaccine Safety', weightPct: 20, itemsPerSet: 5, focus: 'Intussusception/pyloric/Wilms alerts, live vaccine exclusions, safe mg/kg dosing' }
    ]
  },

  // ===== GROUP 5: MENTAL HEALTH & GERIATRICS (8 domains) =====
  'mh-communication': {
    label: 'Therapeutic Communication, Milieu Safety & Psychiatric Law',
    approach: 'Separates client-centered reflection/silence from defensive/why/false reassurance responses and enforces Tarasoff duty-to-warn & patient rights.',
    areas: [
      { area: 'Therapeutic vs. Nontherapeutic Communication Techniques', weightPct: 36, itemsPerSet: 9, focus: 'Open-ended, exploring, reflecting, silence vs "Why," changing subject, false reassurance' },
      { area: 'Patient Rights, Voluntary/Involuntary Holds & AMA Refusal', weightPct: 24, itemsPerSet: 6, focus: 'Involuntary hold retains right to refuse non-emergency meds; least-restrictive milieu' },
      { area: 'Confidentiality, HIPAA & Duty to Warn (Tarasoff)', weightPct: 20, itemsPerSet: 5, focus: 'Specific threat of homicide/harm mandates warning victim & authorities; no breach for idle staff' },
      { area: 'De-Escalation, Boundaries & Crisis Intervention Stages', weightPct: 20, itemsPerSet: 5, focus: 'Maintain personal space/exit access, calm low voice, clear behavioral limits' }
    ]
  },
  'mh-mood': {
    label: 'Depressive Disorders, Bipolar Mania, Suicide Risk & ECT Care',
    approach: 'Triage lethal suicide plans immediately (overtaking routine milieu), calibrates acute mania nutrition/safety, and monitors Lithium & ECT.',
    areas: [
      { area: 'Suicide Lethality Assessment & Acute Safety Precautions', weightPct: 32, itemsPerSet: 8, focus: 'Sudden elevated calm + giving belongings away = imminent risk → direct ask + 1:1 line-of-sight observation' },
      { area: 'Bipolar Acute Mania Milieu, Nutrition & Limit Setting', weightPct: 24, itemsPerSet: 6, focus: 'Portable finger foods high-calorie/protein, low-stim private area, redirect firmly' },
      { area: 'Antidepressants, Lithium Maintenance (0.6–1.2) & Black-Box Paradox', weightPct: 24, itemsPerSet: 6, focus: 'Early SSRI energy surge increases suicide risk wk 1–4; Lithium toxicity GI/ataxia > 1.5, normal Na/fluid' },
      { area: 'Electroconvulsive Therapy (ECT) & Grief Complications', weightPct: 20, itemsPerSet: 5, focus: 'Succinylcholine/methohexital + atropine; hold anticonvulsants/benzos pre-ECT; post-ECT short-term memory orientation' }
    ]
  },
  'mh-psychosis': {
    label: 'Schizophrenia, Hallucinations, Delusions & Antipsychotic Safety',
    approach: 'Redirects hallucinations without validating or arguing delusions, monitors Clozapine ANC / haloperidol EPS, and screens command self-harm.',
    areas: [
      { area: 'Command Hallucinations, Delusions & Reality Presentation', weightPct: 32, itemsPerSet: 8, focus: 'Assess exact content of command voices first; acknowledge feeling without reinforcing false belief' },
      { area: 'Negative Symptoms, Catatonia & Therapeutic Milieu', weightPct: 24, itemsPerSet: 6, focus: 'Lorazepam challenge catatonia; flat affect/avolition functional ADL support' },
      { area: 'Extrapyramidal Symptoms (Dystonia, Akathisia, TD) vs. NMS', weightPct: 24, itemsPerSet: 6, focus: 'Acute torticollis/oculogyric → IM Benztropine/Diphenhydramine; AIMS Tardive Dyskinesia; NMS fever/rigidity' },
      { area: 'Atypical Antipsychotics (Clozapine ANC & Metabolic Syndrome)', weightPct: 20, itemsPerSet: 5, focus: 'Clozapine fever/sore throat → hold & check ANC/CBC; Olanzapine lipids/glucose/weight' }
    ]
  },
  'mh-anxiety-personality': {
    label: 'Anxiety, Panic, OCD, Trauma/PTSD, Eating & Personality Disorders',
    approach: 'Avoids lengthy teaching during panic crisis, protects OCD rituals until anxiety subsides, stabilizes anorexia refeeding/cardiac risk, and blocks Cluster B splitting.',
    areas: [
      { area: 'Panic Level Anxiety & PTSD Trauma/Grounding Interventions', weightPct: 28, itemsPerSet: 7, focus: 'Stay with client, short firm sentences, slow breathing—ZERO teaching/complex choices during panic' },
      { area: 'OCD Rituals, Phobias & Systemic Desensitization', weightPct: 20, itemsPerSet: 5, focus: 'Allow ritual initially to prevent panic surge while gradually setting time limits' },
      { area: 'Cluster A/B/C Personality Disorders (Borderline & Antisocial Splitting)', weightPct: 28, itemsPerSet: 7, focus: 'Staff consistency meetings against Borderline splitting; Antisocial firm rule enforcement without negotiation' },
      { area: 'Eating Disorders (Anorexia vs. Bulimia) & Refeeding Syndrome', weightPct: 24, itemsPerSet: 6, focus: 'Anorexia bradycardia/hypokalemia/lanugo → monitor post-meal 1–2h + watch phosphorus drop (refeeding); Russell sign' }
    ]
  },
  'mh-substance': {
    label: 'Substance Use, Overdose Emergencies & Withdrawal Protocols',
    approach: 'Executes CIWA-Ar alcohol delirium tremens rescue, opioid airway-naloxone sequence, neonatal/stimulant crisis care, and disulfiram hidden alcohol bans.',
    areas: [
      { area: 'Alcohol Withdrawal (CIWA-Ar) & Delirium Tremens Emergencies', weightPct: 32, itemsPerSet: 8, focus: 'Tachycardia/HTN/diaphoresis/tactile hallucinations → scheduled/symptom-triggered Chlordiazepoxide/Lorazepam + Thiamine BEFORE dextrose (Wernicke)' },
      { area: 'Opioid Toxicity vs. Withdrawal (COWS) & Maintenance Therapy', weightPct: 28, itemsPerSet: 7, focus: 'Pinpoint pupils + RR < 8 → Naloxone IV + watch recurrent sedation; Methadone/Buprenorphine precipitated withdrawal' },
      { area: 'Stimulant Intoxication (Cocaine/Methamphetamine) & Serotonin Risk', weightPct: 20, itemsPerSet: 5, focus: 'Tachycardia/chest pain/hypertensive crisis → Benzos + nitro/phentolamine (avoid unopposed beta-blockers)' },
      { area: 'Relapse Prevention (Disulfiram, Naltrexone, Acamprosate)', weightPct: 20, itemsPerSet: 5, focus: 'Disulfiram hidden alcohol in mouthwash/cough syrup/sauces → violent acetaldehyde reaction' }
    ]
  },
  'mh-psychopharm': {
    label: 'Psychopharmacology Crises (NMS vs. Serotonin Syndrome, MAOI, Lithium)',
    approach: 'Separates Serotonin hyperreflexia/clonus from NMS lead-pipe rigidity, drills MAOI tyramine hypertensive crisis, and lithium/benzo safety.',
    areas: [
      { area: 'Neuroleptic Malignant Syndrome (NMS) vs. Serotonin Syndrome', weightPct: 32, itemsPerSet: 8, focus: 'NMS: dopamine blocker + "lead-pipe" rigidity + high fever → STOP + Dantrolene/Bromocriptine; Serotonin: SSRI/linezolid/tramadol + clonus/hyperreflexia → STOP + Cyproheptadine' },
      { area: 'MAOI Tyramine Hypertensive Crisis & Drug Washouts', weightPct: 24, itemsPerSet: 6, focus: 'Aged cheese, cured meats, tap beer, red wine → occipital headache/BP 220/120 → Phentolamine/Nitroprusside; 14-day SSRI washout' },
      { area: 'Lithium Carbonate Therapeutic Window & Drug Interactions', weightPct: 24, itemsPerSet: 6, focus: '0.6–1.2 mEq/L acute/maint; NSAIDs/Thiazides/dehydration/low Na+ trigger toxicity (>1.5–2.0 → hemodialysis)' },
      { area: 'Benzodiazepine Tapering, ADHD Stimulants & Pregnancy Safety', weightPct: 20, itemsPerSet: 5, focus: 'Never abruptly stop chronic benzos (seizure risk); monitor pediatric stimulant appetite/growth' }
    ]
  },
  'geriatrics-cognition': {
    label: 'Normal Aging vs. Acute Delirium, Dementia & Communication',
    approach: 'Triggers immediate medical workup for sudden-onset delirium (UTI/hypoxia/meds), contrasts dementia validation/redirection, and adapts sensory loss.',
    areas: [
      { area: 'Acute Delirium vs. Chronic Alzheimer Dementia Differential', weightPct: 36, itemsPerSet: 9, focus: 'Sudden onset + fluctuating LOC = Delirium emergency → check O2, UA/sepsis, meds, electrolytes' },
      { area: 'Alzheimer Progression, Sundowning & Behavioral Safety', weightPct: 24, itemsPerSet: 6, focus: 'Validation therapy + calm redirection (no reality-confrontation fights); afternoon lighting + clutter-free wandering paths' },
      { area: 'Aphasia (Broca vs. Wernicke), Dysarthria & Sensory Adaptation', weightPct: 20, itemsPerSet: 5, focus: 'Face client when lip-reading, low-pitch clear voice (presbycusis), clock-method plating for low vision' },
      { area: 'Normal Aging Physiologic Changes vs. Pathologic Disease', weightPct: 20, itemsPerSet: 5, focus: 'Decreased Cr clearance/liver flow & diminished thirst/febrile baseline—NOT acute confusion' }
    ]
  },
  'geriatrics-polypharm': {
    label: 'Geriatric Polypharmacy (Beers Criteria), Falls & End-of-Life Care',
    approach: 'Applies AGS Beers Criteria drug exclusions, orthostatic fall mitigation, advance directives, and hospice symptom comfort vs. post-mortem law.',
    areas: [
      { area: 'AGS Beers Criteria High-Risk Medications in Older Adults', weightPct: 28, itemsPerSet: 7, focus: 'Avoid Diphenhydramine/Anticholinergics, long-acting benzos, sliding-scale insulin alone, NSAIDs, meperidine' },
      { area: 'Polypharmacy Renal Dosing & Fall Prevention Bundles', weightPct: 24, itemsPerSet: 6, focus: '"Start low, go slow"; brown-bag med reconciliation; orthostatic rise slowly + remove throw rugs' },
      { area: 'Hospice Symptom Control, Comfort Care & Cheyne-Stokes Cues', weightPct: 24, itemsPerSet: 6, focus: 'Sublingual morphine dyspnea comfort, atropine/scopolamine secretions, family education that cool mottled extremities & apnea are expected' },
      { area: 'Advance Directives, Living Wills, DNR & Coroner/Organ Law', weightPct: 24, itemsPerSet: 6, focus: 'DPOA healthcare speaks only when client lacks capacity; no pre-autopsy tube removal if medical examiner case' }
    ]
  },

  // ===== GROUP 6: COMPLEX CRITICAL CARE & COMPREHENSIVE PREDICTOR (8 domains) =====
  'crit-cardiac': {
    label: 'Cardiac Dysrhythmias, Pacemakers, ACS & Thrombolytic Emergencies',
    approach: 'Pairs ECG strip lethality (V-Fib/pulseless V-Tach defibrillation, SVT adenosine, symptomatic bradycardia atropine/pacing) with pacemaker capture & STEMI reperfusion.',
    areas: [
      { area: 'Lethal vs. Perfusing Dysrhythmias & ACLS First Actions', weightPct: 36, itemsPerSet: 9, focus: 'Check pulse first! Pulseless VT/VF → immediate CPR + unsynchronized defibrillation; Unstable VT w/ pulse → synchronized cardioversion; Torsades → MgSO4' },
      { area: 'Pacemaker Malfunctions (Failure to Sense, Capture, Pace) & ICD Shocks', weightPct: 24, itemsPerSet: 6, focus: 'Spike without QRS = failure to capture → check leads/increase mA; competitive spikes on T wave = undersensing; >1 ICD shock in 24h → EMS' },
      { area: 'STEMI Door-to-Balloon, Fibrinolytics & Post-Cath Bleeding', weightPct: 24, itemsPerSet: 6, focus: 'Back/flank pain + hypotension post-PCI = retroperitoneal bleed; hold head/arm flat per femoral closure; strict tPA bleeding exclusions' },
      { area: 'High-Risk Antiarrhythmics (Adenosine, Amiodarone, Lidocaine)', weightPct: 16, itemsPerSet: 4, focus: 'Adenosine 6 mg rapid IV push + 20 mL NS flush (6-sec flatline pause expected)' }
    ]
  },
  'crit-hf-shock': {
    label: 'Decompensated Heart Failure, Hemodynamics & Shock States',
    approach: 'Distinguishes hypovolemic, cardiogenic, distributive (septic/anaphylactic/neurogenic), and obstructive shock via CVP/PAWP/SVR/CO parameters.',
    areas: [
      { area: 'Shock Classification & Hemodynamic Profile Matrix (CVP/PAWP/SVR)', weightPct: 32, itemsPerSet: 8, focus: 'Hypovolemic ↓CVP/↓PAWP/↑SVR; Cardiogenic ↑CVP/↑PAWP/↓CO; Neurogenic bradycardia + warm dry skin + ↓SVR' },
      { area: 'Cardiogenic Pulmonary Edema & Inotrope / IABP Support', weightPct: 24, itemsPerSet: 6, focus: 'Dobutamine/Milrinone + cautious diuresis (avoid massive fluid bolus when PAWP > 18); IABP helium timing' },
      { area: 'Cardiac Tamponade (Beck Triad) & Obstructive Shock', weightPct: 24, itemsPerSet: 6, focus: 'JVD + muffled heart sounds + hypotension + pulsus paradoxus → pericardiocentesis; sudden drop in chest-tube output + tachycardia' },
      { area: 'Compensatory → Progressive → Refractory Shock Escalation', weightPct: 20, itemsPerSet: 5, focus: 'Lactate > 4 mmol/L, base deficit, oliguria < 30 mL/hr, cool mottled skin' }
    ]
  },
  'crit-resp-vent': {
    label: 'Acute Respiratory Failure, ARDS & Mechanical Ventilation',
    approach: 'Troubleshoots high vs. low ventilator alarms via DOPE, protects barotrauma/VAP bundles, interprets PEEP hemodynamics, and verifies extubation readiness.',
    areas: [
      { area: 'Ventilator High vs. Low Pressure Alarms & DOPE Troubleshooting', weightPct: 32, itemsPerSet: 8, focus: 'High pressure = Displacement/Obstruction/Pneumothorax/Equipment kink → manual BVM if unstable + suction; Low pressure = circuit disconnection/cuff leak' },
      { area: 'ARDS, Lung-Protective Tidal Volumes, PEEP & Prone Positioning', weightPct: 24, itemsPerSet: 6, focus: 'Low Vt 6 mL/kg IBW; High PEEP drops venous return (BP!) & risks pneumothorax; Prone positioning pressure/ETT checks' },
      { area: 'VAP Prevention Bundle & Spontaneous Breathing Trials (SBT)', weightPct: 24, itemsPerSet: 6, focus: 'HOB 30–45°, daily sedation vacation + SBT, CHG oral care, subglottic suction, stress ulcer/DVT prophylaxis' },
      { area: 'Weaning Criteria & Post-Extubation Stridor Rescue', weightPct: 20, itemsPerSet: 5, focus: 'RSBI < 105, NIF < -20; new post-extubation stridor → racemic epinephrine + re-intubation readiness' }
    ]
  },
  'crit-endocrine': {
    label: 'Critical Endocrine Emergencies (DKA vs. HHS, Thyroid Storm, Adrenal Crisis)',
    approach: 'Manages K+ shift fatalities during DKA insulin infusion, cerebral edema rate traps in HHS, thyroid storm iodine timing, and adrenal crisis.',
    areas: [
      { area: 'DKA vs. HHS Pathophysiology & Potassium-First Sequence', weightPct: 36, itemsPerSet: 9, focus: '0.9% NS 1L bolus FIRST; HOLD insulin if K+ < 3.3 until K+ replaced; add D5 0.45% NS once BG ≤ 200–250 mg/dL to keep anion gap closing' },
      { area: 'Thyroid Storm & Myxedema Coma ICU Resuscitation', weightPct: 24, itemsPerSet: 6, focus: 'Beta-blocker + PTU FIRST → Iodine ≥1h LATER + Acetaminophen (no ASA); Myxedema gentle warming + IV levothyroxine + airway' },
      { area: 'Addisonian Crisis & Pheochromocytoma Catecholamine Surge', weightPct: 20, itemsPerSet: 5, focus: 'IV hydrocortisone + NS/D5 for Addison; Never palpate pheochromocytoma abdomen + alpha-blockade BEFORE beta-blockade' },
      { area: 'Severe SIADH & Central Diabetes Insipidus ICU Balancing', weightPct: 20, itemsPerSet: 5, focus: 'Strict hourly UOP/specific gravity/Na+ every 2–4h' }
    ]
  },
  'crit-renal': {
    label: 'Acute Kidney Injury, CRRT/Dialysis & Life-Threatening Hyperkalemia',
    approach: 'Orders the exact 3-step emergency hyperkalemia protocol, guards CRRT/HD disequilibrium complications, and adjusts nephrotoxic clearance.',
    areas: [
      { area: 'Emergency Hyperkalemia Algorithm (Protect → Shift → Excrete)', weightPct: 36, itemsPerSet: 9, focus: '1) IV Calcium Gluconate stabilizes myocardium, 2) IV Regular Insulin + D50W / Albuterol shifts K+, 3) Patiromer/Furosemide/Dialysis removes K+' },
      { area: 'Dialysis Disequilibrium Syndrome & Hypotensive Crisis', weightPct: 24, itemsPerSet: 6, focus: 'Headache/confusion/seizure during rapid BUN clearance → slow/stop HD + notify provider; Trendelenburg + 0.9% NS bolus for intradialytic hypotension' },
      { area: 'CRRT Filter Clotting, Hypothermia & Acid-Base Balancing', weightPct: 20, itemsPerSet: 5, focus: 'Monitor circuit access/return pressures, warmed dialysate, citrate anticoagulation ionized hypocalcemia' },
      { area: 'Rhabdomyolysis Crush Injury & Contrast AKI Prevention', weightPct: 20, itemsPerSet: 5, focus: 'Tea-colored urine + CK > 10,000 → aggressive isotonic fluids to flush myoglobin before ATN sets in' }
    ]
  },
  'crit-neuro': {
    label: 'Increased ICP, Stroke, Status Epilepticus & Spinal Cord Injury',
    approach: 'Recognizes Cushing triad herniation, prevents secondary brain injury (CO2/fever/PEEP/flexion), administers tPA safely, and rescues autonomic dysreflexia.',
    areas: [
      { area: 'Increased ICP, Herniation (Cushing Triad) & Osmotic Therapy', weightPct: 32, itemsPerSet: 8, focus: 'Widening pulse pressure + bradycardia + irregular respirations; HOB 30° neutral midline, avoid clustering suction/hypoxia, Mannitol via filter' },
      { area: 'Spinal Cord Injury (T6+ Autonomic Dysreflexia vs. Neurogenic Shock)', weightPct: 28, itemsPerSet: 7, focus: 'AD pounding headache + BP 220/110 + flushing → SIT UP 90° FIRST, check bladder/kinked Foley/fecal impaction, loosen clothing' },
      { area: 'Acute Ischemic/Hemorrhagic Stroke & EVD Zeroing', weightPct: 24, itemsPerSet: 6, focus: 'CT first; tPA <3–4.5h keep BP <185/110 pre / <180/105 post; level EVD transducer to tragus (foramen of Monro)' },
      { area: 'Status Epilepticus & Subarachnoid Hemorrhage Vasospasm', weightPct: 16, itemsPerSet: 4, focus: 'IV Lorazepam → Fosphenytoin/Levetiracetam; Nimodipine vasospasm SBP hold limits' }
    ]
  },
  'crit-sepsis-burns': {
    label: 'Sepsis-3 / MODS, Shock Resuscitation & Major Thermal/Electrical Burns',
    approach: 'Executes the 1-Hour Surviving Sepsis bundle (Lactate + Cultures BEFORE Abx + 30 mL/kg + Norepi), Parkland burn math, and inhalation injury intubation.',
    areas: [
      { area: 'Surviving Sepsis 1-Hour Bundle & MODS Escalation', weightPct: 32, itemsPerSet: 8, focus: 'Measure Lactate → Blood Cultures BEFORE broad-spectrum IV Abx → 30 mL/kg crystalloid → Norepinephrine if MAP < 65 mmHg' },
      { area: 'Major Thermal Burns: Inhalation Airway & Parkland Formula', weightPct: 32, itemsPerSet: 8, focus: 'Singed nasal hairs/soot/hoarseness → IMMEDIATE elective intubation BEFORE edema closes glottis; Parkland 4 mL × kg × %TBSA (half in first 8h from TIME OF INJURY)' },
      { area: 'Burn Hyperkalemia Shift vs. Infection / Escharotomy Alerts', weightPct: 20, itemsPerSet: 5, focus: 'Emergent phase: ↑K+, ↑Hct, hypovolemia (never give oral water); Circumferential limb pulselessness → escharotomy; Tetanus prophylaxis' },
      { area: 'Electrical / Chemical Burns & Pediatric/Adult Rule of Nines', weightPct: 16, itemsPerSet: 4, focus: 'Electrical rhabdomyolysis/arrhythmia (keep cardiac monitor 24–48h, UOP target 75–100 mL/hr); dry powder brush off BEFORE water irrigation' }
    ]
  },
  'leadership-predictor': {
    label: 'Delegation, Legal Triage, Mass Casualty & Comprehensive Predictor',
    approach: 'Synthesizes full NCLEX-RN/PN / HESI Exit / ATI Predictor competence: delegation to LPN/UAP, Start Triage black/red/yellow/green, ethical/legal mandates, and multi-system first-to-see triage.',
    areas: [
      { area: 'Delegation & Assignment (RN vs. LPN vs. UAP Scope Rules)', weightPct: 28, itemsPerSet: 7, focus: 'RN retains EAT (Evaluate, Assess unstable/initial, Teach initial); LPN stable predictable chronic + non-IV-push meds; UAP ADLs/routine vitals on stable' },
      { area: 'Multi-Patient Clinical Prioritization & Rapid Response Triage', weightPct: 28, itemsPerSet: 7, focus: 'Who to assess FIRST among 4 cross-specialty clients (airway/bleed/neuro change beats chronic stable)' },
      { area: 'Mass Casualty START Triage & Disaster Ethical Allocation', weightPct: 20, itemsPerSet: 5, focus: 'Red (Immediate life-threat salvageable), Yellow (Delayed), Green (Walking wounded), Black (Expectant/apneic after jaw thrust)' },
      { area: 'Legal Ethics, Quality Improvement (PDSA), RCA & Incident Reporting', weightPct: 24, itemsPerSet: 6, focus: 'Sentinel events Root Cause Analysis; Impaired nurse confidential reporting to supervisor; Informed consent/ethics committee' }
    ]
  }
};

export function buildExamCriteriaSpecification({ university, course, unit, setLetter = 'A' }) {
  const domainKey = unit?.topic_domain || 'medsurg-final';
  const criteria = DOMAIN_EXAM_CRITERIA[domainKey] || DOMAIN_EXAM_CRITERIA['medsurg-final'];
  const template = UNIVERSITY_EXAM_TEMPLATES[university?.id] || UNIVERSITY_EXAM_TEMPLATES.galen;

  const isComplexTrack = course?.program_track === 'MSN/NP' || course?.program_track === 'BSN';
  const isCumulative = /final|predictor|exit|comprehensive/i.test(unit?.title || '');

  const cognitiveMix = {
    totalItems: 25,
    singleBestAnswerCount: ['A', 'C', 'E', 'G'].includes(String(setLetter).toUpperCase()) ? 19 : 20,
    sataNgnCount: ['A', 'C', 'E', 'G'].includes(String(setLetter).toUpperCase()) ? 6 : 5,
    bloomTarget: isComplexTrack
      ? '≥ 88% Clinical Analysis, Prioritization & Evaluation (NCJMM Layers 2–4)'
      : '≥ 82% Application, Cue Analysis & Safe Clinical Judgment (NCJMM Layers 1–4)',
    scopeFocus: course?.program_track === 'PN'
      ? 'LPN/VN Legal Data Collection, Reinforced Teaching & Direct Bedside Safety'
      : course?.program_track === 'MSN/NP'
      ? 'Advanced Pathophysiology, Prescriptive Diagnostics & High-Acuity Management'
      : 'RN Initial Assessment, Unstable Triage, IV/Titration Safety & Delegation Governance',
    unitTypeBadge: isCumulative ? 'Cumulative Blueprint Sitting Exam' : 'Module-Locked Unit Sitting Exam'
  };

  return {
    domainKey,
    domainLabel: criteria.label,
    approach: criteria.approach,
    areasOfTesting: criteria.areas,
    cognitiveMix,
    template,
    nonRepetitionStandard: 'Strict Subject-Lock Governance: Questions across Sets A–G and sibling units within the same course are partitioned without repeating stems or duplicate items.',
    rationaleStandard: 'Every item enforces mandatory yellow-highlighted clinical cues (<mark>) and a 4-part Distractor Audit explaining both priority mechanism and why every wrong option is unsafe, premature, or out of scope.'
  };
}
