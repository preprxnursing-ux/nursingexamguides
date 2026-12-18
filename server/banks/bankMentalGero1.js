// Mental Health & Psychiatric Nursing Part 1 Question Bank
// Covers: mh-communication, mh-mood, mh-psychosis, mh-anxiety-personality
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_MENTAL_GERO_1 = [
  // ==================== DOMAIN 38: mh-communication (15 Single + 6 SATA = 21 new; +5 existing = 26 total) ====================
  {
    id: 'mh-cm-01',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client admitted after losing her home in a fire weeps quietly and tells the nurse, "<mark>Everything is ruined. I don’t even know where to start tomorrow.</mark>" Which nurse reply uses <mark>THERAPEUTIC communication (reflection + exploring)</mark>?',
    cues: 'Therapeutic Communication | <mark>Validate Feelings + Reflect + Open-Ended Exploration; Never "Why", False Reassurance, or "I Know How You Feel"</mark>',
    options: [
      { key: 'A', text: '"Don’t worry—everything happens for a reason and you’ll bounce back fast."' },
      { key: 'B', text: '<mark>"It sounds overwhelming to face losing your home all at once. What feels like the hardest part right now?"</mark>' },
      { key: 'C', text: '"Why didn’t you grab your photo albums when the smoke alarm went off?"' },
      { key: 'D', text: '"I know exactly how you feel because my apartment flooded five years ago."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Therapeutic techniques center on the client’s emotions and let them lead: <mark>empathy/reflection ("It sounds overwhelming...") + open-ended question ("What feels...")</mark>. Avoid false reassurance ("everything will be fine/happens for a reason"), defensive <mark>"Why"</mark> questions, minimizing, and shifting focus onto the nurse’s own story!',
    distractorAudit: {
      A: 'False Reassurance Trap: Clichés minimize grief and shut down client expression.',
      B: 'Correct Therapeutic Technique: Validates emotion via reflection and invites open dialogue.',
      C: 'Nontherapeutic "Why" Block: Sounds judgmental/blaming and forces client onto the defensive.',
      D: 'Self-Disclosure / Shifting Focus: Hijacks the conversation away from the grieving client onto the nurse.'
    },
    masteryRule: 'Therapeutic Gold Standard = Reflect Emotion + Open Exploration! Avoid Clichés, "Why?", Advice-Giving & Self-Focus!'
  },
  {
    id: 'mh-cm-02',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An adult involuntarily admitted after making a <mark>lethal suicide attempt</mark> demands at the nurses’ station: "<mark>I demand to sign myself out AMA right this minute! You can’t legally hold me!</mark>" What is the nurse’s accurate legal & safety action?',
    cues: 'Involuntary Psychiatric Hold Rights | <mark>Cannot Sign Out AMA When Imminent Harm to Self/Others Exists; Retain Other Rights (Refuse Routine Meds Unless Emergency, Humane Care)</mark>',
    options: [
      { key: 'A', text: 'Hand over an Against Medical Advice form immediately and escort the client to the front exit.' },
      { key: 'B', text: '<mark>Calmly explain that under an active involuntary safety hold for self-harm, the client cannot leave AMA until evaluated and cleared by the provider/court, while staying physically present safely</mark>.' },
      { key: 'C', text: 'Place the client automatically into 4-point leather restraints for asking to leave.' },
      { key: 'D', text: 'Confiscate their legal paperwork and terminate all family phone privileges permanently.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know psychiatric patient rights cold: <mark>Involuntary clients CANNOT leave AMA</mark> while a valid legal hold confirms danger to self/others or grave disability—releasing a suicidal patient leaves the hospital/nurse legally liable! However, involuntary clients <mark>RETAIN all other civil rights</mark> (mail, legal counsel, privacy, right to refuse non-emergency medications unless imminent violence requires emergency protocol)!',
    distractorAudit: {
      A: 'Fatal Negligence Trap: Allowing an actively suicidal involuntary patient to walk out AMA puts life at immediate risk.',
      B: 'Correct Legal Response: Calmly uphold the safety hold while explaining provider/judicial review rights.',
      C: 'Illegal Battery/False Restraint: Restraints require active imminent physical violence AFTER least-restrictive de-escalation fails—not verbal requests to leave.',
      D: 'Civil Rights Violation: Involuntary status does NOT strip basic rights to legal advocacy or non-harmful contact.'
    },
    masteryRule: 'Involuntary Admission = NO AMA Discharge While Hold Active — BUT Still Keeps Right to Counsel, Privacy & Non-Emergency Med Refusal!'
  },
  {
    id: 'mh-cm-03',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During a voluntary admission interview, a client who recently lost his job states calmly, "<mark>I’ve already given my dog to my sister, updated my will, and locked my hunting rifle in the trunk. Soon none of this will bother anyone.</mark>" What is the nurse’s PRIORITY intervention?',
    cues: 'High-Lethality Suicide Cues | <mark>Giving Away Pets/Possessions + Will + Lethal Access = Active Plan → Direct Inquiry + 1:1 Line-of-Sight Observation</mark>',
    options: [
      { key: 'A', text: 'Avoid mentioning the word "suicide" directly so the nurse does not plant the idea.' },
      { key: 'B', text: '<mark>Ask DIRECTLY and calmly: "Are you having thoughts of killing yourself right now?", initiate continuous 1:1 constant observation, and secure the safe environment</mark>.' },
      { key: 'C', text: 'Have the client sign a written no-harm contract and leave the client alone to sleep.' },
      { key: 'D', text: 'Tell the client he has so much to live for and schedule outpatient counseling next Tuesday.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Giving away beloved pets/possessions + finalizing wills + acquiring/staging lethal means (gun) are <mark>CRITICAL imminent suicide red flags</mark>! Asking <mark>directly</mark> NEVER "plants" suicide—it saves lives by letting the nurse assess <mark>intent, specific plan, and lethality</mark> and start <mark>continuous 1:1 line-of-sight safety precautions</mark>. Written "no-suicide contracts" are proven ineffective and NEVER replace 1:1 observation!',
    distractorAudit: {
      A: 'Deadly Myth Trap: Asking directly about suicide NEVER causes suicide—silence kills!',
      B: 'Correct Priority: Direct explicit inquiry + continuous 1:1 observation + remove lethal means.',
      C: 'Outdated Unsafe Trap: "No-harm contracts" give false reassurance and are no substitute for 1:1 supervision.',
      D: 'Minimizing Delay: Pep-talks and delayed outpatient dates fail imminent suicide crisis.'
    },
    masteryRule: 'Suicide Warning (Giving Pets/Possessions + Lethal Access) = ASK DIRECTLY + Immediate 1:1 Constant Observation + Strip Ligatures/Weapons!'
  },
  {
    id: 'mh-cm-04',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An agitated patient in the inpatient lounge begins <mark>pacing rapidly, clenching his fists, and shouting threats</mark> at another peer. Which <mark>de-escalation & least-restrictive intervention</mark> comes FIRST?',
    cues: 'Verbal De-Escalation Protocol | <mark>Maintain Safe Distance (1–2 Arm Lengths), Clear Exit, Calm Low Voice, Move Peers Away, Set Clear Limits Before Meds/Seclusion</mark>',
    options: [
      { key: 'A', text: 'Walk directly into his personal space, touch his arm firmly, and say, "Calm down right now or you’re getting restrained!"' },
      { key: 'B', text: '<mark>Keep an unobstructed exit path and ~1–2 arm lengths distance, move peers to another area, use a calm low unhurried tone, and offer clear simple choices (e.g., quiet room or PRN oral med)</mark>.' },
      { key: 'C', text: 'Call security immediately to tackle and place the client face-down in 4-point restraints.' },
      { key: 'D', text: 'Whisper confidentially so the patient has to step closer to hear.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Violence de-escalation hierarchy: (1) <mark>Ensure nurse & peer safety</mark> (keep door exit behind nurse, 1–2 arm lengths, remove peers), (2) <mark>Non-threatening stance</mark> (hands visible, open posture, calm low voice—NEVER crowd, touch suddenly, or threaten restraints!), (3) <mark>Offer concise choices / PRN oral med / quiet room</mark>. Restraints/seclusion are LAST resort ONLY for imminent physical violence!',
    distractorAudit: {
      A: 'Escalation Trigger: Crowding personal space, unannounced touch, and threatening language trigger assault!',
      B: 'Correct De-Escalation: Exit behind nurse + space + clear calm options + remove audience.',
      C: 'Premature Force Error: Skipping verbal de-escalation & meds violates restraint laws; plus prone takedowns risk asphyxiation!',
      D: 'Unsafe Proximity: Forcing an agitated person closer breaks defensive personal safety space.'
    },
    masteryRule: 'Agitation De-Escalation = Door Behind Nurse + 2 Arm Lengths + Remove Peers + Calm Simple Choices (NEVER Threaten Restraints or Touch Suddenly)!'
  },
  {
    id: 'mh-cm-05',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An emergency physician gives a <mark>verbal order to apply wrist restraints</mark> for an acutely psychotic client who struck a staff member despite de-escalation and IM medication. Which <mark>legal & monitoring time rules</mark> govern mechanical restraints?',
    cues: 'Mechanical Restraint Regulations | <mark>MD Face-to-Face Eval Within 1 Hour; Max Order Window 4 Hr Adults / 2 Hr 9–17 Yr / 1 Hr < 9 Yr; Check Circulation/Skin/Comfort Q15Min; Release One Limb At a Time Q2H</mark>',
    options: [
      { key: 'A', text: 'Write "PRN restraints if needed overnight" and renew once every 24 hours.' },
      { key: 'B', text: '<mark>Obtain a face-to-face provider assessment within 1 hour, limit adult order duration to max 4 hours (no PRN orders!), document neurovascular/safety checks every 15 min, and release/ROM every 2 hours</mark>.' },
      { key: 'C', text: 'Tie quick-release knots directly to the movable side rails of the bed.' },
      { key: 'D', text: 'Check peripheral pulses and skin once every 4 hours during sleep.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Memorize exact CMS/TJC psychiatric restraint rules: <mark>NEVER write PRN restraint orders</mark>! Provider must evaluate face-to-face within <mark>1 hour</mark> of behavioral restraint start. Order limits: <mark>Adults = 4 hr | Ages 9–17 = 2 hr | Under 9 = 1 hr</mark>. Continuous monitoring + document Q15min; tie quick-release slipknots ONLY to <mark>non-movable bed frame</mark> (never side rails!), offer toileting/fluids/ROM <mark>Q2H</mark>, discontinue ASAP!',
    distractorAudit: {
      A: 'Illegal Order: PRN behavioral restraints and 24-hour psychiatric renewal cycles violate federal CMS standards.',
      B: 'Correct Federal Protocol: 1-hr F2F MD eval + 4-hr adult max + Q15min monitoring + Q2H release/care + ZERO PRN.',
      C: 'Strangulation/Injury Error: Restraint straps tie ONLY to fixed non-moving bed frame with quick-release knots!',
      D: 'Negligent Interval: Behavioral restraints require continuous visual observation & Q15min neurovascular checks.'
    },
    masteryRule: 'Psych Restraints = NO PRN + 1 Hr MD Face-to-Face + Max 4 Hr Adult (2 Hr Teen / 1 Hr Child) + Quick-Release to FIXED Bed Frame + Q15m Checks!'
  },
  {
    id: 'mh-cm-06',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client furious with his boss slams a chair in his home garage instead of yelling at his supervisor, while another patient says, "<mark>My alcohol doesn’t hurt my work—my wife is just nagging me for nothing!</mark>" Match the <mark>ego defense mechanisms</mark> accurately.',
    cues: 'Ego Defense Mechanisms | <mark>Displacement (Safe Target Swap) vs Projection (Blaming Others) vs Rationalization vs Reaction Formation</mark>',
    options: [
      { key: 'A', text: '<mark>Displacement (venting boss anger onto safe chair) and Denial (refusing to acknowledge alcoholism consequences)</mark>.' },
      { key: 'B', text: 'Sublimation and Altruism.' },
      { key: 'C', text: 'Regression and Splitting.' },
      { key: 'D', text: 'Reaction formation and Conversion.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know top tested defense mechanisms: <mark>Displacement</mark> = redirecting unacceptable anger onto a safer target (yelling at dog/child or slamming chair after fighting with boss); <mark>Denial</mark> = pretending painful reality doesn’t exist ("I have no drinking problem!"); <mark>Projection</mark> = attributing your own unacceptable feelings onto someone else ("Everyone hates me"); <mark>Reaction Formation</mark> = acting the extreme opposite of true feelings; <mark>Sublimation</mark> = healthy channeling (kickboxing to relieve rage)!',
    distractorAudit: {
      A: 'Correct Pairing: Shifting anger from boss to chair = Displacement; refusing to admit alcohol harm = Denial.',
      B: 'Wrong Definitions: Sublimation is constructive healthy channeling (e.g., painting/sports), not slamming furniture.',
      C: 'Wrong Definitions: Regression = childlike behavior (bedwetting/thumb-sucking); Splitting = all-good/all-bad view (Borderline PD).',
      D: 'Wrong Definitions: Conversion = psychological stress turning into physical paralysis/blindness without medical cause.'
    },
    masteryRule: 'Displacement = Swap Unsafe Target for Safe Target | Denial = "No Problem Exists!" | Sublimation = Healthy Socially Positive Channel!'
  },
  {
    id: 'mh-cm-07',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client tells the psychiatric nurse confidentially during group break: "<mark>Do NOT tell my psychiatrist, okay? Tonight when my wife picks me up on pass, I have a loaded pistol hidden under my truck seat to end her life for cheating.</mark>" What is the nurse’s mandatory legal duty?',
    cues: 'Duty to Warn & Protect (Tarasoff Exception to HIPAA) | <mark>Imminent Homicidal Threat to Named Victim Overrides Confidentiality Immediately</mark>',
    options: [
      { key: 'A', text: 'Keep the secret strictly under HIPAA nurse-patient confidentiality.' },
      { key: 'B', text: '<mark>Notify the psychiatrist/treatment team, hospital security, and local law enforcement/intended victim immediately under Duty to Warn & Protect, and cancel pass discharge</mark>.' },
      { key: 'C', text: 'Give the patient a pamphlet on marriage counseling during pass pickup.' },
      { key: 'D', text: 'Ask the wife to check under the truck seat herself without calling police.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Under the <mark>Tarasoff Duty to Warn and Protect</mark> doctrine, <mark>credible threat of serious harm to an identifiable third party OVERRIDES psychiatric confidentiality</mark>! Cancel pass immediately, initiate safety precautions, inform attending psychiatrist/team, and notify law enforcement & targeted victim per state/facility duty-to-warn policy.',
    distractorAudit: {
      A: 'Fatal Negligence Trap: Confidentiality ends immediately when imminent danger to life (self or named victim) arises!',
      B: 'Correct Legal Action: Cancels pass, protects target/police/team under Tarasoff Duty to Warn & Protect.',
      C: 'Unsafe Naivety: A pamphlet does not stop a loaded firearm threat.',
      D: 'Dangerous Recklessness: Exposes the spouse directly to lethal ambush!'
    },
    masteryRule: 'Tarasoff Law: Credible Threat Against Named Person → Overrides Confidentiality Immediately (Notify Team + Police + Protect Victim)!'
  },
  {
    id: 'mh-cm-08',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nurse discovers two adolescent clients swapping medications in the dayroom, while another client privately <mark>gifts the nurse an expensive gold watch</mark> saying, "<mark>You’re the ONLY nurse here who cares about me!</mark>" How does the nurse preserve <mark>therapeutic boundaries</mark>?',
    cues: 'Therapeutic Boundary Violations | <mark>Decline Personal Gifts Politely, Avoid Special-Relationship Manipulation, Maintain Role Clarity</mark>',
    options: [
      { key: 'A', text: 'Accept the gold watch privately so the client’s feelings are not hurt.' },
      { key: 'B', text: '<mark>Politely decline the watch while reaffirming equal professional care for all clients: "Thank you for the kind thought, though as your nurse I cannot accept personal gifts—my role is to support your recovery alongside the whole team."</mark>' },
      { key: 'C', text: 'Give the client your personal cell phone number so she can text after discharge.' },
      { key: 'D', text: 'Agree that other nurses on the unit are careless so trust deepens.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Professional boundaries prevent dependency, manipulation/splitting, and exploitation. <mark>Refuse personal expensive gifts</mark> gracefully (hospital units only allow small shared unit-wide treats like boxed cookies if policy permits), <mark>NEVER share personal phone/social media</mark>, and <mark>redirect staff splitting ("you’re the only good nurse")</mark> back to unified team care!',
    distractorAudit: {
      A: 'Ethics/Boundary Violation: Accepting valuable personal gifts compromises objectivity and therapeutic trust.',
      B: 'Correct Boundary Maintenance: Warm, clear refusal without shaming + reinforces unified team role.',
      C: 'Dual Relationship Violation: Giving personal cell numbers/social media blurs therapeutic vs social boundaries.',
      D: 'Splitting Reinforcement: Agreeing with staff devaluation fractures milieu safety.'
    },
    masteryRule: 'Therapeutic Boundaries = Decline Personal Gifts + Zero Personal Phone/Socials + Defuse "Only Good Nurse" Splitting Toward Team!'
  },
  {
    id: 'mh-cm-09',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>environmental milieu modification</mark> best prevents suicide on an acute inpatient psychiatric unit?',
    cues: 'Suicide Precautions & Safe Milieu | <mark>Plastic Utensils, Breakaway Shower Rods, Zero Drawstrings/Shoelaces/Belts, Continuous Watch (Never Leave Unobserved With Visitors/Gifts)</mark>',
    options: [
      { key: 'A', text: 'Leave metal butter knives on meal trays so clients feel trusted.' },
      { key: 'B', text: '<mark>Inspect all visitor belongings for contraband, remove shoelaces/belts/drawstrings/razors, use plastic utensils (counted pre/post meals), and monitor un-anchored cords/hang points</mark>.' },
      { key: 'C', text: 'Close the bedroom door completely at night and check Q2H only.' },
      { key: 'D', text: 'Place the suicidal client in a secluded room far down the quietest end hallway.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Hanging/ligature asphyxiation is the #1 inpatient suicide method! Strip <mark>belts, shoelaces, hoodies/pajama drawstrings, purse straps, glass, metal utensils, cords, and plastic bags</mark>; use <mark>breakaway hooks/shower rods</mark>; assign room <mark>near the nurses’ station</mark> (NOT isolated far hall!); search all visitor bags!',
    distractorAudit: {
      A: 'Lethal Access: Metal knives/forks can trigger self-laceration.',
      B: 'Correct Environmental Safety: Eliminates ligatures, sharps, and unsearched contraband.',
      C: 'Observation Gap: Closed doors + Q2H intervals create dangerous lethal windows.',
      D: 'Isolation Hazard: High-suicide-risk rooms belong directly beside/visible from the nurses’ station.'
    },
    masteryRule: 'Suicide Safe Milieu = Near Nurses’ Station + Plastic Utensils + Zero Shoelaces/Belts/Drawstrings/Cords + Search All Visitor Bags!'
  },
  {
    id: 'mh-cm-10',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A culturally diverse family whose grandmother is newly admitted for major depression brings an <mark>elderly bilingual neighbor</mark> to translate during informed consent for Electroconvulsive Therapy (ECT). What is the nurse’s correct action?',
    cues: 'Language Access & Cultural Competence | <mark>Certified Medical Interpreter Required for Informed Consent & Clinical Care (NEVER Neighbors, Minors, or Untrained Relatives)</mark>',
    options: [
      { key: 'A', text: 'Use the neighbor to translate ECT risks quickly so treatment starts today.' },
      { key: 'B', text: '<mark>Thank the neighbor kindly and arrange a certified medical interpreter (in-person or HIPAA-compliant video/phone interpreter) speaking directly to the client</mark>.' },
      { key: 'C', text: 'Speak loudly and slowly in English using simple hand gestures instead.' },
      { key: 'D', text: 'Ask the client’s 11-year-old bilingual grandson to translate the medical consent form.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'For <mark>informed consent, medical diagnoses, and psychiatric care</mark>, federal/clinical standards require a <mark>trained, certified medical interpreter</mark>. Friends, neighbors, and especially <mark>minor children</mark> violate HIPAA confidentiality, distort medical terminology, and trigger family power/cultural conflict. Always look at and address the <mark>CLIENT</mark> directly (not the interpreter)!',
    distractorAudit: {
      A: 'Invalid Consent/HIPAA Error: Lay neighbors lack psychiatric terminology accuracy and breach clinical privacy.',
      B: 'Correct Legal Standard: Certified medical interpreter guarantees valid informed consent and privacy.',
      C: 'Ineffective Barrier: Speaking louder does not translate another language.',
      D: 'Harmful Role Reversal: Minor children must NEVER interpret medical/psychiatric trauma or consent.'
    },
    masteryRule: 'Interpreter Rule = Certified Medical Interpreter Always for Care/Consent (NEVER Friends/Minors) + Look Directly at Client!'
  },
  {
    id: 'mh-cm-11',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'During an orientation phase vs <mark>working phase</mark> vs <mark>termination phase</mark> of Peplau’s therapeutic nurse-client relationship, which behavior commonly emerges right during the <mark>TERMINATION phase</mark>?',
    cues: 'Termination Phase Reaction | <mark>Regression / Return of Old Symptoms or Clinging Because Ending Therapeutic Bond Triggers Loss</mark>',
    options: [
      { key: 'A', text: 'Initial testing of trust boundaries and establishing contract meeting times.' },
      { key: 'B', text: '<mark>Temporary mild regression or sudden "reappearance" of resolved symptoms/anxiety over losing the therapeutic bond — validate feelings while summarizing concrete coping gains</mark>.' },
      { key: 'C', text: 'Active problem-solving of core trauma triggers for the very first time.' },
      { key: 'D', text: 'Extending hospitalization indefinitely until the client stops feeling sad about discharge.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'In the <mark>termination phase</mark>, clients often experience separation anxiety—<mark>mild regression, clinging, anger, or sudden old symptoms</mark> to delay goodbye! Prepare for termination early (from orientation onward!), normalize mixed feelings, and review <mark>measurable growth and post-discharge crisis resources</mark> rather than restarting or fostering dependency.',
    distractorAudit: {
      A: 'Orientation Phase: Building rapport, confidentiality terms, and meeting schedule occurs at the start.',
      B: 'Correct Termination Dynamic: Acknowledge separation grief/regression calmly while reinforcing client’s own achieved coping skills.',
      C: 'Working Phase: Deep insight & behavioral practice occur in the working phase.',
      D: 'Dependency Trap: Prolonging discharge teaches dependence instead of autonomy.'
    },
    masteryRule: 'Termination Phase = Watch for Separation Regression/Old Symptoms → Acknowledge Loss + Summarize Client’s Independence Gains!'
  },
  {
    id: 'mh-cm-12',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'While conducting a private prenatal or geriatric wellness visit, the nurse observes <mark>bruises of different healing ages across the upper chest/torso, flinching when touched, and an overly controlling partner who refuses to leave the exam room</mark>. How should the nurse proceed?',
    cues: 'Intimate Partner Violence (IPV) Safety Screen | <mark>Interview ALONE in Private (Separate Partner Using Routine Policy Excuse), Assess Immediate Safety Plan, Mandatory Reporting Rules</mark>',
    options: [
      { key: 'A', text: 'Ask directly in front of the partner: "Did he hit you on your chest?"' },
      { key: 'B', text: '<mark>Separately excuse the partner under routine protocol ("everyone goes out during vitals/urine specimen/exam prep"), ask directly in private using nonjudgmental questions, document verbatim quotes/body map, and offer safety planning</mark>.' },
      { key: 'C', text: 'Insist the client immediately file divorce papers today before leaving clinic.' },
      { key: 'D', text: 'Document "accidental clumsiness" to avoid awkward questioning.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>NEVER screen for IPV/abuse with the partner/suspected abuser in the room</mark>—it puts the victim in severe retaliatory danger on the drive home! Separate calmly using a routine excuse (urine check/weight/radiology). Offer <mark>empowerment, nonjudgmental support, safe shelter hotline, and escape safety plan</mark>—do NOT force a competent adult to leave before she has a safe plan (leaving is the peak homicide time!). Note: <mark>Suspected CHILD or ELDER/vulnerable adult abuse triggers MANDATORY reporting to CPS/APS</mark> even without proof!',
    distractorAudit: {
      A: 'Lethal Retaliation Hazard: Questioning in front of the abuser triggers severe retaliation after the appointment!',
      B: 'Correct Safe Protocol: Separate safely → private nonjudgmental screen → verbatim/photo documentation → safety plan.',
      C: 'Unsafe Autonomy Violation: Forcing sudden exit without safety planning escalates lethal partner violence.',
      D: 'Negligent Avoidance: Multi-stage torso bruising + controlling partner demands private screening.'
    },
    masteryRule: 'Abuse Safety: ALWAYS Separate Partner Before Screening! Child/Elder Abuse = Mandatory Report (Suspect Only Needed, Not Proof)!'
  },
  {
    id: 'mh-cm-13',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nontherapeutic response MUST the nurse AVOID</mark> when a client with newly diagnosed chronic kidney disease states bitterly, "<mark>These doctors don’t care whether I live or die on dialysis!</mark>"?',
    cues: 'Defending Staff = Nontherapeutic Block | <mark>Never Defend Doctors/Staff ("Dr. Smith Is Wonderful!") — Validate Client Frustration Instead</mark>',
    options: [
      { key: 'A', text: '"It sounds like you feel unheard and frustrated about starting dialysis. Tell me what’s worrying you most."' },
      { key: 'B', text: '<mark>"Dr. Patel is one of the best nephrologists in the country and works 14-hour days to help people like you!"</mark>' },
      { key: 'C', text: '"What questions do you wish the team had answered today?"' },
      { key: 'D', text: 'Sitting quietly attentively for several seconds before summarizing their concern.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Defending healthcare staff/hospital policy</mark> invalidates the client’s distress, turns conversation into an argument, and proves to the client they aren’t being heard! Use <mark>silence, reflection, or open-ended validation</mark> to uncover the real fear (loss of control, fear of dialysis death).',
    distractorAudit: {
      A: 'Therapeutic Reflection: Directly validates frustration and invites explanation.',
      B: 'Correctly Identified Block (Defending): Praising the doctor dismisses the patient’s anger and closes communication.',
      C: 'Therapeutic Exploring: Actionable open-ended clarification.',
      D: 'Therapeutic Silence: Gives client respectful space to vent and reflect.'
    },
    masteryRule: 'Nontherapeutic Blocks to Spot & Cut: "Why?", "Don’t Worry!", Changing Subject, Giving Advice ("You Should..."), & Defending Staff!'
  },
  {
    id: 'mh-cm-14',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During group therapy for grief and recovery, a quiet member remains silent while one dominant member monopolizes 25 minutes talking about sports scores. What is the <mark>group leader’s best intervention</mark>?',
    cues: 'Group Therapy Facilitation | <mark>Redirect Monopolizing Talk Back to Group Themes Safely Without Shaming</mark>',
    options: [
      { key: 'A', text: 'Tell the dominant member publicly, "Be quiet—nobody wants to hear about baseball anymore."' },
      { key: 'B', text: '<mark>"Thank you for sharing, Tom. Let’s pause here and check in with others who haven’t had a chance to speak about today’s coping goal."</mark>' },
      { key: 'C', text: 'Let the dominant member talk until the 60-minute session ends.' },
      { key: 'D', text: 'Point directly at the silent member and order, "Tell everyone your deepest trauma now."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Effective psychiatric group facilitation maintains <mark>psychological safety, balanced participation, and focus on shared therapeutic goals</mark>. Politely bridge/interrupt monopolizers respectfully while inviting—never forcing—quieter members into the conversation.',
    distractorAudit: {
      A: 'Humiliating/Shaming: Harsh shutdown destroys group trust and triggers withdrawal/hostility.',
      B: 'Correct Group Leadership: Respectfully bridges away from off-topic dominance and invites broader peer sharing.',
      C: 'Passive Abdication: Letting one person derail therapy hurts the entire group.',
      D: 'Coercive Exposure: Pressuring a quiet member into forced public disclosure creates panic.'
    },
    masteryRule: 'Group Leader Role = Protect Group Trust, Gently Redirect Monopolizers, & Invite (Never Force) Quiet Members!'
  },
  {
    id: 'mh-cm-15',
    domains: ['mh-communication'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'When evaluating suicide risk across four psychiatric clients, which client carries the <mark>HIGHEST acute lethality risk right now</mark>?',
    cues: 'Suicide Risk Stratification | <mark>Specific High-Lethality Plan + Access to Means + Recent Command/SUD/Sudden Calm Mood Flip</mark>',
    options: [
      { key: 'A', text: 'A client crying openly during counseling who feels sad over a breakup, denies intent/plan, and lives with supportive parents.' },
      { key: 'B', text: '<mark>A 52-year-old depressed client who was weeping yesterday, suddenly appears strangely calm/peaceful today, gave away his watch, and states he bought shotgun shells</mark>.' },
      { key: 'C', text: 'A teenager frustrated about failing algebra who vows to study harder tonight.' },
      { key: 'D', text: 'A client with chronic anxiety asking for relaxation breathing handouts.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A <mark>SUDDEN UNEXPLAINED SHIFT FROM SEVERE DEPRESSION TO SERENE CALM/PEACE</mark> is an emergency board trap—it often means the client <mark>has finalized the suicide decision and feels relief that suffering is ending</mark>! Combined with giving away prized possessions + lethal firearm access = <mark>#1 Immediate 1:1 emergency</mark>!',
    distractorAudit: {
      A: 'Lower Acute Risk: Open emotional expression + social support + zero plan/intent.',
      B: 'Correct #1 Lethality Emergency: Sudden calm flip + giving away items + lethal weapon access = imminent suicide!',
      C: 'Adaptive Coping: Problem-focused plan to study indicates forward orientation.',
      D: 'Adaptive Coping: Seeking self-regulation tools lowers acute risk.'
    },
    masteryRule: 'Biggest Suicide Trap: Severely Depressed Client Suddenly Calm & Peaceful ("At Peace") → Finalized Plan! Watch 1:1 STAT!'
  },
  {
    id: 'mh-cm-16',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which nursing actions exemplify <mark>THERAPEUTIC communication techniques</mark>? <mark>Select all that apply.</mark>',
    cues: 'Therapeutic Communication Examples | <mark>Restating, Reflecting, Broad Openings, Clarifying, Exploring, Intentional Silence</mark>',
    options: [
      { key: 'A', text: '<mark>Sitting quietly with an upset client without rushing to fill silence ("Therapeutic Silence")</mark>.' },
      { key: 'B', text: '<mark>Restating: "You’re saying you feel trapped whenever your family argues about money."</mark>' },
      { key: 'C', text: '"Why did you stop taking your sertraline if you knew it helped?"' },
      { key: 'D', text: '<mark>Broad opening: "What would you like to talk about during our time together today?"</mark>' },
      { key: 'E', text: '<mark>Seeking clarification: "I’m not sure I understand what you mean by \'everyone is watching.\' Could you tell me more?"</mark>' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Core therapeutic tools keep ownership on the client: <mark>Silence, Restating, Reflecting, Broad Openings, Clarifying, Focusing, and Validating</mark>. Asking <mark>"Why"</mark> blames the client and closes trust.',
    distractorAudit: {
      A: 'Therapeutic: Intentional silence lets clients process emotion.',
      B: 'Therapeutic: Restating confirms accuracy of client meaning.',
      C: 'Nontherapeutic: "Why?" provokes guilt and defensiveness.',
      D: 'Therapeutic: Broad openings let client select priority topics.',
      E: 'Therapeutic: Clarification ensures shared clinical understanding.'
    },
    masteryRule: 'Therapeutic Picks = Silence + Restate + Reflect + Clarify + Broad Open-Ended Prompt! Cut "Why?" & Advice!'
  },
  {
    id: 'mh-cm-17',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which rights remain <mark>INTACT for a client admitted on an INVOLUNTARY psychiatric hold</mark> (assuming no imminent violence right now)? <mark>Select all that apply.</mark>',
    cues: 'Involuntary Client Civil Rights | <mark>Right to Refuse Non-Emergency Meds, Informed Consent (Unless Incompetent), Mail/Phone/Legal Counsel, Least-Restrictive Setting</mark>',
    options: [
      { key: 'A', text: '<mark>Right to refuse non-emergency daily psychiatric medications (requiring judicial/hearing override if unsafe non-emergency)</mark>.' },
      { key: 'B', text: '<mark>Right to communicate confidentially with legal counsel and receive uncensored legal mail</mark>.' },
      { key: 'C', text: '<mark>Right to treatment in the least-restrictive safe environment</mark>.' },
      { key: 'D', text: 'Right to sign out Against Medical Advice (AMA) whenever desired regardless of suicidal danger.' },
      { key: 'E', text: '<mark>Right to informed consent regarding medical/surgical procedures and personal privacy/dignity</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Involuntary commitment removes ONLY <mark>freedom to leave AMA prematurely</mark> while hold/danger persists. All civil rights—<mark>attorney access, privacy, least-restrictive care, informed consent, and right to refuse non-emergency drugs</mark>—stay protected!',
    distractorAudit: {
      A: 'Retained Right: Non-emergency medication refusal stands unless clinical/court override protocol applies.',
      B: 'Retained Right: Legal advocacy & attorney access stay protected.',
      C: 'Retained Right: Least-restrictive environment is federal standard.',
      D: 'Restricted Right: Leaving AMA is blocked while court/MD involuntary hold for danger stays active.',
      E: 'Retained Right: Informed consent & dignity stay protected unless legally declared incompetent.'
    },
    masteryRule: 'Involuntary Hold Takes Away Leaving AMA — Client Keeps Counsel, Dignity, Consent & Non-Emergency Drug Refusal!'
  },
  {
    id: 'mh-cm-18',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>high-priority safety precautions</mark> MUST be implemented immediately on an <mark>inpatient Suicide Watch (1:1 Constant Observation)</mark>? <mark>Select all that apply.</mark>',
    cues: '1:1 Constant Suicide Watch Rules | <mark>Unbroken Line-of-Sight (Even Bathroom/Showers!), Check Mouth/Cheek After Meds, Plastic Utensils, Zero Contraband</mark>',
    options: [
      { key: 'A', text: '<mark>Maintain unbroken direct line-of-sight visual observation 24/7, including bathroom and shower access</mark>.' },
      { key: 'B', text: '<mark>Inspect oral cavity carefully after medication administration ("cheek check") to prevent hoarding pills</mark>.' },
      { key: 'C', text: '<mark>Search all incoming personal belongings and visitor gifts for sharps, glass, belts, cords, and OTC meds</mark>.' },
      { key: 'D', text: 'Allow the client to lock the bathroom door for 15 minutes alone out of respect for modesty.' },
      { key: 'E', text: '<mark>Assign a room directly visible from the nurses’ station with breakaway fixtures and no electrical cords</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'On 1:1 constant suicide observation, an unlocked/open bathroom door or 2 minutes unattended behind closed shower curtains can end in hanging! Perform <mark>mouth checks</mark> (pill hoarding for single lethal overdose), keep <mark>unbroken eye contact</mark>, use <mark>breakaway fixtures</mark>, and search all bags!',
    distractorAudit: {
      A: 'Correct Safety: Unbroken visual contact—never leave unattended in bath/shower.',
      B: 'Correct Safety: Prevent cheeking/hoarding pills for toxic overdose.',
      C: 'Correct Safety: Visitors commonly bring contraband/chargers/meds unintentionally.',
      D: 'Fatal Privacy Trap: Locked bathroom doors are #1 inpatient suicide site—keep door open/monitored on 1:1!',
      E: 'Correct Safety: Station proximity + cord-free breakaway room.'
    },
    masteryRule: '1:1 Watch = Zero Locked Doors + Open Shower/Bath Line-of-Sight + Med Cheek Checks + Bag Searches!'
  },
  {
    id: 'mh-cm-19',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which clues strongly raise suspicion of <mark>CHILD MALTREATMENT or ELDER NEGLECT</mark> requiring mandatory reporting by the nurse? <mark>Select all that apply.</mark>',
    cues: 'Abuse Recognition Red Flags | <mark>Conflicting/Implausible Story, Patterned/Circular Burns, Healing Fractures of Different Ages, Fearful Caregiver Withdrawal, Pressure Ulcers/Dehydration</mark>',
    options: [
      { key: 'A', text: '<mark>Injury mechanism fails to match developmental age (e.g., "the 2-month-old rolled off the high sofa and fractured his femur")</mark>.' },
      { key: 'B', text: '<mark>Multiple bruises in various healing stages across protected torso, upper inner thighs, back, or neck</mark>.' },
      { key: 'C', text: '<mark>Sharp stocking/glove immersion burn lines or circular cigarette-like burns</mark>.' },
      { key: 'D', text: 'Small superficial bruises on the anterior shins of an active 4-year-old learning to ride a tricycle.' },
      { key: 'E', text: '<mark>In an elderly homebound client: unexplained missing Social Security funds, severe untreated sacral pressure injuries, and soiled clothing despite paid family care</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Normal toddler play bruises bony <mark>anterior shins/forehead/elbows</mark> ("TEN-4" rule: <mark>Torso, Ear, Neck bruises in ≤ 4-year-olds or ANY bruise in infant ≤ 4 mo = high abuse alert</mark>!). Stocking-glove scald burns, conflicting caregiver histories, multi-stage injuries, and untreated elder hygiene/finances mandate immediate CPS/APS reporting!',
    distractorAudit: {
      A: 'Red Flag: 2-month-olds don’t roll independently; spiral femur fractures in non-mobile infants scream abuse.',
      B: 'Red Flag: Protected trunk/inner thigh/neck multi-stage bruising is classic physical abuse.',
      C: 'Red Flag: Sharp waterlines ("stocking-glove") indicate forced hot-water immersion.',
      D: 'Normal Developmental Pattern: Anterior shin bruises happen daily in active toddlers.',
      E: 'Elder Abuse/Financial Exploitation: Unexplained financial loss + severe neglect.'
    },
    masteryRule: 'Mandatory Reporting Trigger = Reasonable SUSPICION Only (Not Proof)! Watch TEN-4 (Torso/Ear/Neck ≤ 4 Yr), Conflicting Story, & Multi-Stage Marks!'
  },
  {
    id: 'mh-cm-20',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>nontherapeutic communication statements MUST be eliminated</mark> from psychiatric nursing conversations? <mark>Select all that apply.</mark>',
    cues: 'Nontherapeutic Pitfalls | <mark>Giving Personal Advice, Changing Subject, "Why" Interrogation, Minimizing, False Reassurance</mark>',
    options: [
      { key: 'A', text: '<mark>"You should quit your job tomorrow and move back with your parents."</mark>' },
      { key: 'B', text: '<mark>"Everybody gets depressed after surgery—just look on the bright side!"</mark>' },
      { key: 'C', text: '<mark>"Let’s not dwell on your grief—what did you eat for breakfast?"</mark>' },
      { key: 'D', text: '"Tell me more about what makes evenings feel hardest for you."' },
      { key: 'E', text: '<mark>"Why would you react angrily when your brother was just trying to help?"</mark>' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Eliminate <mark>giving personal advice ("You should...")</mark>, <mark>minimizing/false reassurance ("everybody gets sad, look on bright side")</mark>, <mark>changing the topic ("breakfast")</mark>, and <mark>"Why?" defense-inducing questions</mark>. Option D is clean open exploration!',
    distractorAudit: {
      A: 'Nontherapeutic: Giving directive advice steals client autonomy.',
      B: 'Nontherapeutic: Minimizing + cliché belittles pain.',
      C: 'Nontherapeutic: Abrupt topic change protects nurse discomfort, not client.',
      D: 'THERAPEUTIC Exception: Open, gentle exploration of triggers.',
      E: 'Nontherapeutic: "Why?" + defending the brother blocks dialogue.'
    },
    masteryRule: 'Eliminate Nontherapeutic 5: Advice ("Should"), False Clichés, Topic-Change, Defending Others, & "Why?"!'
  },
  {
    id: 'mh-cm-21',
    domains: ['mh-communication'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which nurse actions verify safe, legal use of <mark>SECLUSION OR RESTRAINTS during acute inpatient psychiatric emergencies</mark>? <mark>Select all that apply.</mark>',
    cues: 'Restraint & Seclusion Compliance Audit | <mark>Only After Less Restrictive Fails, 1-Hr MD Face-to-Face, Offer Food/Fluid/Toileting Q2H, Document Behavior Every 15 Min, Stop Immediately When Calm</mark>',
    options: [
      { key: 'A', text: '<mark>Attempt verbal de-escalation, environmental quiet room, and oral/PRN medication first unless immediate physical safety prevents delay</mark>.' },
      { key: 'B', text: '<mark>Release and assess skin integrity, circulation, ROM, fluids, and toileting needs at least every 2 hours (one limb at a time if still agitated)</mark>.' },
      { key: 'C', text: '<mark>Discontinue restraints or seclusion IMMEDIATELY once the client regains calm behavioral self-control—even before the 4-hour order expires</mark>.' },
      { key: 'D', text: 'Keep the client restrained continuously for the full 4 hours "to teach safe unit rules."' },
      { key: 'E', text: '<mark>Document continuous behavioral/safety status every 15 minutes and offer post-incident debriefing once calm</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Restraints/seclusion are <mark>NEVER punitive or staff convenience</mark>. Remove <mark>the instant calm behavior returns</mark> (even after 20 minutes—don’t run out the 4-hour clock!), perform Q15min visual checks, Q2H limb release/care, and debrief after crisis.',
    distractorAudit: {
      A: 'Compliant: Least-restrictive hierarchy respected.',
      B: 'Compliant: Q2H release/ROM/hydration/toileting.',
      C: 'Compliant: Early release on calm behavior is legally mandated.',
      D: 'Illegal Punishment Error: Never use restraints to "teach a lesson" or keep on once calm!',
      E: 'Compliant: Q15min documentation + trauma-informed debriefing.'
    },
    masteryRule: 'Restraints Are NEVER Punishment or Convenience: Remove Immediately Once Calm + Q15m Checks + Q2H Limb Release/Toileting!'
  },

  // ==================== DOMAIN 39: mh-mood (17 Single + 6 SATA = 23 new; +3 existing = 26 total) ====================
  {
    id: 'mh-md-01',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with <mark>Major Depressive Disorder</mark> who previously lay motionless in bed for 10 days wakes on <mark>day 10 of SSRI therapy (fluoxetine)</mark> with noticeable physical energy, showers independently, and packs away personal photo albums. What is the nurse’s CRITICAL priority assessment?',
    cues: 'Early SSRI Energy-Before-Mood Suicide Window | <mark>Weeks 1–3 Meds Restore Physical Energy Before Hopelessness Resolves → High Suicide Execution Risk</mark>',
    options: [
      { key: 'A', text: 'Conclude the depression is cured and discontinue suicide precautions immediately.' },
      { key: 'B', text: '<mark>Increase suicide surveillance & assess directly for lethal intent/plan — restored physical energy before full mood recovery allows a depressed client to carry out a previously inert suicide plan</mark>.' },
      { key: 'C', text: 'Increase fluoxetine dose today because full remission takes only 48 hours.' },
      { key: 'D', text: 'Grant an unescorted weekend pass off the unit.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'This is a HUGE psychiatric exam rule: antidepressants lift <mark>psychomotor retardation (energy/motivation)</mark> around weeks 1–2 BEFORE relieving deep hopelessness (which takes <mark>4–6 weeks</mark> for full therapeutic SSRI response)! That early burst of energy + lingering despair creates the <mark>PEAK SUICIDE EXECUTION WINDOW</mark>!',
    distractorAudit: {
      A: 'Fatal Premature Clearance: Packing belongings + sudden energy at day 10 screams suicide danger, not cure!',
      B: 'Correct Priority Safety: Recognize energy-before-mood window → heighten 1:1 suicide risk check.',
      C: 'Wrong Pharmacology: SSRIs take 4–6 weeks for full antidepressant response; jumping dose recklessly raises toxicity/serotonin risk.',
      D: 'Lethal Error: Granting unsupervised passes during peak suicide energy window is disastrous.'
    },
    masteryRule: 'SSRI Paradox = Physical Energy Returns Weeks 1–2 BEFORE Mood Lifts (4–6 Wk) → Highest Suicide Risk Window! Never Drop Guard Early!'
  },
  {
    id: 'mh-md-02',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client in <mark>ACUTE BIPOLAR I MANIA</mark> (sleeping 1 hr/night for 4 days, pressured speech, flight of ideas, pacing continuously without sitting to eat) refuses the sit-down lunch tray and loses 4 lb this week. Which <mark>nutritional and milieu plan</mark> fits mania best?',
    cues: 'Acute Mania Nursing Care | <mark>High-Calorie/High-Protein "FINGER FOODS" On the Move + Low-Stimuli Private Area + Firm Calm Limits (NO Long Debates or Competitive Games)</mark>',
    options: [
      { key: 'A', text: 'Insist the client sit still for a 45-minute formal dining room meal and group debate.' },
      { key: 'B', text: '<mark>Offer portable high-calorie, high-protein FINGER FOODS & drinks on the go (cheese sticks, PB crackers, protein shakes, fruit), move to a low-stimulation quiet area, and set calm concise limits</mark>.' },
      { key: 'C', text: 'Enroll in fast-paced competitive group basketball to burn off excess energy.' },
      { key: 'D', text: 'Restrict fluids until the client sits quietly for 30 minutes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'A severely manic client burns immense calories yet <mark>cannot physically sit still</mark> for fork-and-knife meals! Give <mark>portable calorie-dense FINGER FOODS + fluids</mark> ("sandwich halves, smoothies, peanut butter toast") to prevent starvation/exhaustion collapse. Keep environment <mark>LOW stimulation</mark> (avoid bright group rooms or competitive games—which escalate mania into exhaustion/aggression!).',
    distractorAudit: {
      A: 'Unrealistic Power Struggle: Forcing a manic client to sit 45 minutes triggers agitation and skips calories.',
      B: 'Correct Mania Strategy: Portable nutrient-dense finger foods + low stimuli + brief non-argumentative limits.',
      C: 'Escalation Trap: Competitive physical games overstimulate mania into rage and dehydration!',
      D: 'Dehydration/Lithium Toxicity Risk: Restricting fluids in hyperactivity causes severe dehydration and lithium toxicity!'
    },
    masteryRule: 'Acute Mania = Portable High-Calorie FINGER FOODS + Low-Stimuli Quiet Space + Calm Brief Limits + NO Competitive Games!'
  },
  {
    id: 'mh-md-03',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which behavioral clue differentiates <mark>BIPOLAR I DISORDER</mark> from <mark>BIPOLAR II DISORDER</mark>?',
    cues: 'Bipolar I vs Bipolar II | <mark>Bipolar I = ≥ 1 Full MANIC Episode (Psychosis, Hospitalization, Severe Impairment); Bipolar II = Hypomania (Never Full Mania!) + Major Depression</mark>',
    options: [
      { key: 'A', text: '<mark>Bipolar I includes at least one full MANIC episode (marked functional impairment, often grandiosity/psychosis/hospitalization); Bipolar II features HYPOMANIA plus Major Depressive episodes without full mania</mark>.' },
      { key: 'B', text: 'Bipolar II involves more severe delusions and hallucinations than Bipolar I.' },
      { key: 'C', text: 'Bipolar I never involves depressive episodes across a lifetime.' },
      { key: 'D', text: 'Cyclothymia causes constant severe catatonia and psychosis.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Clean DSM breakdown: <mark>Bipolar I = at least one full MANIC episode (≥ 7 days or ANY duration needing hospitalization/psychosis)</mark>; <mark>Bipolar II = HYPOMANIA (≥ 4 days elevated/irritable mood WITHOUT psychosis or severe impairment) + ≥ 1 Major Depressive episode</mark>; <mark>Cyclothymia = ≥ 2 years chronic subthreshold swings</mark>!',
    distractorAudit: {
      A: 'Correct DSM Distinction: Full mania (or psychosis/hospitalization) defines Bipolar I; hypomania + MDE without mania defines Bipolar II.',
      B: 'Reversed Definition: Psychotic features elevate ANY elevated episode automatically to Bipolar I mania!',
      C: 'Misconception: Most Bipolar I clients DO also experience major depressive episodes.',
      D: 'Wrong Severity: Cyclothymia has milder sub-hypomanic and sub-depressive fluctuations ≥ 2 yr.'
    },
    masteryRule: 'Bipolar I = Full MANIA (Severe / Psychosis / Hospital) | Bipolar II = HYPOMANIA + Major Depression (Never Psychotic Mania)!'
  },
  {
    id: 'mh-md-04',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with <mark>severe psychotic depression and active suicidal refusal of food/water</mark> is scheduled for her first <mark>Electroconvulsive Therapy (ECT)</mark> treatment at 0800. Which <mark>pre-ECT nursing preparation</mark> is accurate?',
    cues: 'ECT Pre-Procedure Safety | <mark>Signed Informed Consent, NPO 6–8 Hr, Void Pre-Procedure, Remove Dentures/Metal/Contacts, Hold Anticonvulsants & Benzos, Pre-Med Atropine + Succinylcholine + Methohexital</mark>',
    options: [
      { key: 'A', text: 'Give breakfast at 0700 along with morning lorazepam and phenytoin.' },
      { key: 'B', text: '<mark>Verify signed informed consent, maintain NPO ≥ 6–8 hours, have client void, remove dentures/jewelry/hairpins/glasses, and withhold anticonvulsants/benzodiazepines that raise seizure threshold</mark>.' },
      { key: 'C', text: 'Inform the client she will feel intense tonic-clonic muscle pain awake without anesthesia.' },
      { key: 'D', text: 'Promise no temporary short-term memory confusion will occur afterward.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ECT from start to finish: (1) <mark>Informed consent</mark> + NPO 6–8 hr + empty bladder + remove dentures/metal/nail polish. (2) <mark>HOLD anticonvulsants & benzodiazepines</mark> pre-ECT (they block the therapeutic 25–60 sec generalized seizure!). (3) <mark>3 Meds given</mark>: short anesthetic (<mark>methohexital/propofol</mark>) + muscle relaxant (<mark>succinylcholine</mark> stops bone fractures!) + <mark>atropine/glycopyrrolate</mark> (dries secretions/blocks vagal bradycardia!). (4) Post-ECT = temporary <mark>confusion & short-term memory loss</mark> (reorient calmly!) + headache!',
    distractorAudit: {
      A: 'Multiple Safety Failures: Eating risks aspiration under general anesthesia; benzos & phenytoin prevent the therapeutic seizure!',
      B: 'Correct Pre-ECT Protocol: Consent + NPO + empty bladder + strip metal/dentures + hold anti-seizure/benzo meds.',
      C: 'False Information: Short-acting IV anesthesia + succinylcholine paralysis keep the client asleep with zero muscle convulsion!',
      D: 'Inaccurate Consent Education: Transient confusion and temporary retrograde/anterograde memory gaps are expected common short-term ECT effects.'
    },
    masteryRule: 'ECT Trio = Atropine (Dry/HR) + Anesthetic (Sleep) + Succinylcholine (Protect Bones) | Pre = NPO, Consent, Void, HOLD Benzos/Anticonvulsants!'
  },
  {
    id: 'mh-md-05',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Thirty minutes after <mark>ECT</mark>, a client awakens in PACU slightly disoriented, asking repeatedly, "<mark>Where am I? What day is my appointment?</mark>" with gag reflex returning and VS HR 78, BP 118/74, SpO2 98%. What is the nurse’s BEST action?',
    cues: 'Post-ECT Nursing Care | <mark>Side-Lying Airway Until Gag Returns, Frequent Reorientation to Time/Place/Short-Term Memory Loss, Fall Safety</mark>',
    options: [
      { key: 'A', text: 'Send to neuro-ICU immediately for suspected massive stroke.' },
      { key: 'B', text: '<mark>Place in side-lying recovery position until fully awake/gag intact, check VS Q15min, reorient calmly to person/place/date, and reassure that temporary short-term memory haze improves steadily</mark>.' },
      { key: 'C', text: 'Force the client to ambulate unassisted down the hall right away to test balance.' },
      { key: 'D', text: 'Give a big glass of water immediately before assessing swallowing/gag.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Transient <mark>disorientation and temporary short-term memory impairment</mark> right after ECT are expected! Nursing care = <mark>side-lying airway recovery, vital signs Q15min, gag reflex check before fluids, gentle repeated reorientation, and fall precautions</mark>. Severe persistent headache or jaw pain gets mild analgesic once swallow intact.',
    distractorAudit: {
      A: 'Misinterpretation: Post-ECT temporary confusion with stable vitals is normal, not stroke.',
      B: 'Correct Post-ECT Care: Side-lying safety + calm reorientation + vitals + reassure about transient memory gaps.',
      C: 'Fall Hazard: Post-anesthesia ataxia demands fall precautions until full equilibrium returns.',
      D: 'Aspiration Risk: Always confirm gag/swallow reflex return before oral fluids.'
    },
    masteryRule: 'Post-ECT = Side-Lying Airway + Gag Check Pre-Fluids + Reorient Calmly (Temporary Confusion/Memory Haze Normal)!'
  },
  {
    id: 'mh-md-06',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A nurse observes a client exhibiting <mark>word salad, clang associations, and flight of ideas</mark>. Match which symptom belongs classically to <mark>ACUTE MANIA vs SCHIZOPHRENIA</mark>:',
    cues: 'Flight of Ideas vs Word Salad | <mark>Flight of Ideas = Rapid Jumping Connected Speech (MANIA); Word Salad = Random Unintelligible Jumble (SCHIZOPHRENIA)</mark>',
    options: [
      { key: 'A', text: '<mark>Flight of ideas (rapid continuous topic-jumping with recognizable loose links) is classic in MANIA; Word salad (completely fragmented incomprehensible word jumble) points toward severe SCHIZOPHRENIA</mark>.' },
      { key: 'B', text: 'Flight of ideas only occurs in dementia; word salad occurs in mild panic attacks.' },
      { key: 'C', text: 'Pressured speech with grandiosity indicates melancholic major depression.' },
      { key: 'D', text: 'Clang associations mean repeating the nurse’s exact last sentence mechanically (echolalia).' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Distinguish speech patterns clearly: <mark>Flight of Ideas</mark> (Mania: "I bought red shoes—red reminds me of cherries—I own a farm—farms feed presidents!") moves fast with detectable threads; <mark>Pressured speech</mark> (hard to interrupt); <mark>Word Salad</mark> (Schizophrenia: "Purple ceiling dog seven umbrella jump" = zero logical link); <mark>Clang associations</mark> (rhyming words "train, rain, brain, pain"); <mark>Echolalia</mark> (parrot-like repetition of others’ words)!',
    distractorAudit: {
      A: 'Correct Speech Differential: Mania = rapid pressured Flight of Ideas; Schizophrenia = scrambled Word Salad.',
      B: 'Wrong Syndromes: Mania drives flight of ideas, not dementia/panic.',
      C: 'Opposite Polarity: Melancholic depression features psychomotor slowing/poverty of speech (alogia), NOT pressured grandiosity.',
      D: 'Term Mix-Up: Echolalia = parroting others’ speech; Clang = word choice driven by rhyme/sound.'
    },
    masteryRule: 'Flight of Ideas = Rapid Jumping Mania Speech | Word Salad = Nonsense Jumble Schizophrenia | Clang = Rhyme!'
  },
  {
    id: 'mh-md-07',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A new mother 3 weeks postpartum weeps uncontrollably, feels terrified she is "a terrible mother," sleeps 2 hours daily despite baby sleeping, and whispers to the nurse, "<mark>Yesterday I heard a voice telling me to drown the baby in the bathtub so we both go to heaven</mark>." What condition and emergency action apply?',
    cues: 'Postpartum Psychosis Emergency vs Baby Blues | <mark>Command Hallucinations/Delusions Harming Infant = Postpartum PSYCHOSIS → Immediate Psychiatric Admission + 1:1 Safety (NEVER Leave Alone With Baby!)</mark>',
    options: [
      { key: 'A', text: 'Normal self-limiting "postpartum baby blues" that resolve with chamomile tea at home.' },
      { key: 'B', text: '<mark>Postpartum PSYCHOSIS (psychiatric emergency carrying high infanticide/suicide risk) — ensure immediate separation/supervision around infant and urgent inpatient psychiatric care</mark>.' },
      { key: 'C', text: 'Encourage the mother to spend 6 hours alone with the newborn to improve bonding.' },
      { key: 'D', text: 'Schedule routine 6-week postpartum clinic visit.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the 3 Postpartum Mood Tiers: (1) <mark>Baby Blues</mark> (up to ~80%, starts days 2–5, resolves ≤ 2 weeks, mild tearfulness, normal infant care); (2) <mark>Postpartum Depression</mark> (> 2 weeks, sadness, anhedonia, exhaustion, guilt, SSRIs + therapy); (3) <mark>POSTPARTUM PSYCHOSIS</mark> (rare emergency, days–weeks postpartum, hallucinations, paranoia, bizarre delusions, infanticide/suicide thoughts) → <mark>NEVER leave mom alone with newborn + Immediate inpatient stabilization</mark>!',
    distractorAudit: {
      A: 'Fatal Minimization: Hallucinations/infanticide commands are NEVER benign baby blues!',
      B: 'Correct Life-Saving Action: Immediate safety supervision + separation from infant vulnerability + psychiatric admission.',
      C: 'Fatal Bonding Error: Leaving a client with command hallucinations alone with an infant invites infanticide!',
      D: 'Lethal Delay: Requires emergent same-hour intervention.'
    },
    masteryRule: 'Postpartum Psychosis = Command Hallucinations / Delusions / Confusion → Immediate 1:1 Safety & Inpatient Psych Care (Zero Alone Time With Baby)!'
  },
  {
    id: 'mh-md-08',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A nursing student cares for a client diagnosed with <mark>Seasonal Affective Disorder (SAD)</mark> vs <mark>Persistent Depressive Disorder (Dysthymia)</mark>. Which first-line non-pharmacologic intervention directly resets melatonin/circadian rhythm in winter SAD?',
    cues: 'Seasonal Affective Disorder (SAD) | <mark>Morning Bright Light Therapy (10,000-Lux Light Box, 20–30 Min Daily, Eyes Open Looking Near/Toward Box Without Staring Straight Into Bulb)</mark>',
    options: [
      { key: 'A', text: 'Nighttime UV tanning bed sessions immediately before sleep.' },
      { key: 'B', text: '<mark>Daily early-morning bright light therapy (10,000-lux UV-filtered light box for ~20–30 minutes while reading/eating nearby, eyes open)</mark>.' },
      { key: 'C', text: 'Complete blackout bedroom curtains until noon every day.' },
      { key: 'D', text: 'High-dose sedatives starting in October through March.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Winter SAD reflects reduced sunlight raising daytime melatonin and dropping serotonin. <mark>Morning 10,000-lux UV-filtered light box therapy (20–30 min daily shortly after waking, eyes open)</mark> suppresses daytime melatonin and normalizes circadian rhythm!',
    distractorAudit: {
      A: 'Skin Cancer / Sleep Disruption: UV tanning damages skin/eyes and bright light right before bed causes insomnia!',
      B: 'Correct Protocol: Morning UV-filtered 10,000-lux light therapy directly resets circadian melatonin.',
      C: 'Worsens SAD: Extra darkness prolongs daytime melatonin lethargy.',
      D: 'Inappropriate Sedation: Sedatives worsen winter fatigue and hypersomnia.'
    },
    masteryRule: 'SAD First-Line = Morning 10,000-Lux UV-Filtered Light Box (20–30 Min, Eyes Open, NOT Before Bed)!'
  },
  {
    id: 'mh-md-09',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'When evaluating <mark>SIGECAPS</mark> criteria for Major Depressive Disorder vs somatic bereavement, how many core symptoms persisting <mark>nearly every day for at least 2 weeks</mark> meet diagnostic criteria?',
    cues: 'MDD Diagnostic Benchmark (SIGECAPS) | <mark>≥ 5 Symptoms for ≥ 2 Weeks (Must Include Depressed Mood OR Anhedonia!)</mark>',
    options: [
      { key: 'A', text: 'At least 2 symptoms for 48 hours.' },
      { key: 'B', text: '<mark>At least 5 symptoms (Sleep, Interest/Anhedonia, Guilt, Energy, Concentration, Appetite, Psychomotor, Suicide) for ≥ 2 consecutive weeks, including depressed mood or anhedonia</mark>.' },
      { key: 'C', text: 'All 8 symptoms continuously for at least 2 full years.' },
      { key: 'D', text: 'Elevated euphoric mood alternating every 4 hours with spending sprees.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Memorize <mark>SIGECAPS + 5/9 for ≥ 2 weeks</mark>: <mark>S</mark>leep, <mark>I</mark>nterest loss (<mark>Anhedonia</mark>), <mark>G</mark>uilt/worthlessness, <mark>E</mark>nergy fatigue, <mark>C</mark>oncentration poor, <mark>A</mark>ppetite/weight change, <mark>P</mark>sychomotor slowing/agitation, <mark>S</mark>uicidal ideation—must include either <mark>depressed mood OR anhedonia</mark>! Contrast <mark>Persistent Depressive Disorder (Dysthymia)</mark> = chronic lower-grade depressed mood <mark>≥ 2 years</mark> (1 yr in kids).',
    distractorAudit: {
      A: 'Too Brief: 48 hours does not establish Major Depressive Episode.',
      B: 'Correct DSM Benchmark: ≥ 5 symptoms including mood/anhedonia for ≥ 2 weeks.',
      C: 'Duration Confusion: ≥ 2 years describes Dysthymia (Persistent Depressive Disorder), not acute MDE threshold.',
      D: 'Wrong Polarity: Describes mood elevation/mania/rapid cycling.'
    },
    masteryRule: 'MDD = ≥ 5 SIGECAPS Symptoms (Must Have Mood or Anhedonia) for ≥ 2 Weeks! Dysthymia = Chronic Low Mood ≥ 2 Years!'
  },
  {
    id: 'mh-md-10',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A severely depressed client sits immobile in his room staring at the wall, <mark>refusing breakfast, saying, "I’m worthless, leave me alone, nobody likes me."</mark> Which initial nursing action engages the client safely without overwhelming him?',
    cues: 'Psychomotor Depression Engagement | <mark>Brief Scheduled Presence ("Sit Silently/Low-Key"), Simple Concrete Statements, Assist Basic Hygiene/Nutrition Gradually</mark>',
    options: [
      { key: 'A', text: 'Insist he immediately give a cheerful 10-minute autobiography in front of 15 peers.' },
      { key: 'B', text: '<mark>Spend brief, frequent, predictable 5–10 minute quiet intervals sitting beside the client, offering simple one-step choices ("Let’s walk slowly to the quiet table for juice")</mark>.' },
      { key: 'C', text: 'Tell him firmly, "Snap out of it—other patients here have much worse cancer diagnoses than you!"' },
      { key: 'D', text: 'Leave him completely untouched and alone in his dark room all shift so he rests.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Deeply depressed patients have slowed cognition (<mark>cannot make complex open decisions</mark>) and low self-worth (expect rejection!). <mark>Brief, reliable, non-demanding presence</mark> communicates unconditional worth, while simple <mark>two-choice prompts</mark> ("juice or milk?") rebuild basic autonomy without triggering overwhelm or withdrawal!',
    distractorAudit: {
      A: 'Overwhelm Failure: Public speaking and huge social groups trigger shame and deeper shutdown.',
      B: 'Correct Approach: Consistent quiet presence + simple concrete steps builds trust and nutrition.',
      C: 'Invalidating Guilt-Trap: Shaming depressed patients worsens worthlessness and suicidality!',
      D: 'Neglect/Isolation Risk: Isolation reinforces worthlessness and increases unobserved suicide risk.'
    },
    masteryRule: 'Severe Depression Care = Brief Consistent Presence + Simple One-Step Choices + Never Force Pep-Talks or Large Crowds!'
  },
  {
    id: 'mh-md-11',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Before starting <mark>LITHIUM CARBONATE</mark> maintenance for Bipolar I Disorder, which <mark>three baseline organ/lab panels</mark> MUST the nurse verify?',
    cues: 'Lithium Pre-Treatment Lab Panel | <mark>Renal Function (BUN/Cr), Thyroid Panel (TSH/T4), Pregnancy Test (Ebstein Anomaly), ECG (Older Adults) & Electrolytes (Na+)</mark>',
    options: [
      { key: 'A', text: 'Baseline chest X-ray, serum iron, and stool ova & parasites.' },
      { key: 'B', text: '<mark>Baseline Kidney function (BUN/Creatinine), Thyroid function (TSH/Free T4), Serum Sodium, and Pregnancy test (for childbearing clients)</mark>.' },
      { key: 'C', text: 'Peak vancomycin trough and direct Coombs test only.' },
      { key: 'D', text: 'HbA1c and serum ammonia only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lithium is <mark>cleared 100% unchanged by the kidneys</mark>, can cause <mark>hypothyroidism/goiter</mark>, competes directly with <mark>SODIUM (Na+)</mark> in renal tubules, and causes fetal cardiac <mark>Ebstein anomaly</mark> in 1st-trimester pregnancy! Also monitor <mark>therapeutic serum lithium 0.6–1.2 mEq/L</mark> (toxicity > 1.5 mEq/L)!',
    distractorAudit: {
      A: 'Irrelevant Labs: Unconnected to lithium clearance or organ toxicities.',
      B: 'Correct Baseline Panel: Renal (clearance), Thyroid (hypothyroidism), Sodium (inverse Na+/Li+ link), Pregnancy (Ebstein teratogen).',
      C: 'Wrong Med Class: Applies to vancomycin/hemolysis.',
      D: 'Incomplete: Misses kidney, thyroid, sodium, and pregnancy essentials.'
    },
    masteryRule: 'Lithium Labs Before & During: Renal (BUN/Cr) + Thyroid (TSH) + Sodium + Pregnancy Test! Therapeutic Range = 0.6–1.2 mEq/L!'
  },
  {
    id: 'mh-md-12',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>lithium-treated client statement</mark> requires IMMEDIATE correction by the nurse before discharge?',
    cues: 'Lithium Toxicity Prevention Rules | <mark>Keep STEADY Normal Salt & 2–3 L Water Daily; Report Vomiting/Diarrhea/Sweating & NSAIDs (Ibuprofen/Naproxen)!</mark>',
    options: [
      { key: 'A', text: '"I will drink 2.5 to 3 liters of water every day and eat my normal amount of salt without starting extreme low-sodium diets."' },
      { key: 'B', text: '<mark>"I started taking ibuprofen 800 mg three times a day for my knee pain and began a zero-salt keto water-pill cleanse."</mark>' },
      { key: 'C', text: '"I will call my clinic immediately if I develop watery diarrhea, coarse hand tremors, vomiting, or slurred speech."' },
      { key: 'D', text: '"I will get my morning lithium level drawn 12 hours after my last evening dose."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the #1 lithium toxicity traps: (1) <mark>LOW SODIUM or DEHYDRATION (diuretics, heavy sweating, GI flu, low-salt diet)</mark> makes kidneys hoard sodium AND <mark>reabsorb LITHIUM straight into toxic > 1.5–2.0 levels</mark>! (2) <mark>NSAIDs (ibuprofen/naproxen) & thiazides/ACEIs</mark> drop renal lithium excretion → toxicity! Use acetaminophen instead and hold lithium if <mark>coarse tremor, GI distress, ataxia, slurred speech</mark> develop!',
    distractorAudit: {
      A: 'Safe Understanding: Consistent water + normal dietary sodium keeps lithium clearance steady.',
      B: 'Correctly Spotted Hazard: Ibuprofen (NSAID) + zero-salt + water pills (diuretics) triggers rapid severe lithium toxicity!',
      C: 'Safe Understanding: Early/moderate toxicity warning cues recognized accurately.',
      D: 'Safe Understanding: Standard lithium trough level is drawn ~12 hr post-dose.'
    },
    masteryRule: 'Lithium = Stable Salt + Plenty Water (2–3 L) + NO NSAIDs/Thiazides! Coarse Tremor + Vomiting + Confusion = TOXICITY (Hold & Draw Level)!'
  },
  {
    id: 'mh-md-13',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which cluster of symptoms in a client taking <mark>lithium (serum level 2.1 mEq/L)</mark> indicates <mark>MODERATE-TO-SEVERE LITHIUM TOXICITY</mark> rather than benign early initiation side effects?',
    cues: 'Benign Early Lithium Effects vs Toxicity | <mark>Mild Fine Hand Tremor/Thirst (Normal) vs Coarse Tremor, Vomiting/Diarrhea, Ataxia, Slurred Speech, Seizures (TOXIC!)</mark>',
    options: [
      { key: 'A', text: 'Very mild fine finger tremor on writing and mild dry mouth during week 1.' },
      { key: 'B', text: '<mark>Coarse uncontrollable hand tremors, persistent vomiting/diarrhea, unsteady gait (ataxia), slurred speech, confusion, and blurred vision</mark>.' },
      { key: 'C', text: 'Weight gain of 2 lb over 2 months with normal level 0.9 mEq/L.' },
      { key: 'D', text: 'Mild polyuria with normal BUN/Cr and alert orientation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Distinguish expected therapeutic <mark>fine hand tremor + mild thirst</mark> (0.6–1.2 mEq/L) from <mark>TOXICITY (≥ 1.5–2.0+ mEq/L): COARSE tremor, persistent nausea/vomiting/diarrhea, ataxia, slurred speech, tinnitus, oliguria, arrhythmias, seizures</mark>. Action: <mark>HOLD dose immediately, draw STAT lithium/Na+/renal panel, start 0.9% NS hydration (hemodialysis if > 2.5–3.0/severe CNS signs)</mark>!',
    distractorAudit: {
      A: 'Expected Mild Side Effect: Mild fine finger tremor (NOT coarse!) early on is benign and responsive to beta-blockers if bothersome.',
      B: 'Correct Toxic Emergency: Level 2.1 + coarse tremors + GI losses + ataxia/slurred speech = neurotoxic emergency!',
      C: 'Therapeutic Level: 0.9 mEq/L is squarely therapeutic.',
      D: 'Manageable Baseline Effect: Mild polyuria/thirst without GI/neuro decline needs monitoring (watch nephrogenic DI).'
    },
    masteryRule: 'Fine Tremor = Normal Lithium Side Effect | COARSE Tremor + Ataxia + Vomiting + Slurred Speech = LITHIUM TOXICITY (HOLD Dose & IV NS/Dialysis)!'
  },
  {
    id: 'mh-md-14',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>alternative mood stabilizer</mark> used for acute mania and rapid-cycling bipolar disorder carries black-box risks of <mark>hepatotoxicity, pancreatitis, severe teratogenicity (neural tube defects), and thrombocytopenia</mark>?',
    cues: 'Valproic Acid / Divalproex Alerts | <mark>Check LFTs, Platelets/CBC, Amylase & Strict Pregnancy Prevention (Folic Acid/Contraception)</mark>',
    options: [
      { key: 'A', text: '<mark>Valproate / Divalproex sodium (Depakote)</mark>.' },
      { key: 'B', text: 'Hydroxyzine pamoate.' },
      { key: 'C', text: 'Buspirone.' },
      { key: 'D', text: 'Nicotine patch.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the top anticonvulsant mood stabilizers on nursing boards: (1) <mark>Valproate (Depakote)</mark> → check <mark>LFTs (hepatotoxicity), Platelets (thrombocytopenia), & Pregnancy (spina bifida/neural tube defects!)</mark>; (2) <mark>Carbamazepine (Tegretol)</mark> → <mark>Agranulocytosis/Aplastic Anemia (CBC!) + SJS + hyponatremia + oral contraceptive failure</mark>; (3) <mark>Lamotrigine (Lamictal)</mark> → <mark>STEVENS-JOHNSON SYNDROME rash ("report ANY new rash immediately!")</mark>!',
    distractorAudit: {
      A: 'Correct Drug Match: Valproic acid/divalproex = liver toxicity + low platelets + pancreatitis + neural tube defects.',
      B: 'Antihistamine Anxiolytic: Zero hepatic/teratogenic anticonvulsant profile.',
      C: 'Non-Habit Anxiolytic: Buspirone is non-sedating anxiety therapy without mood-stabilizing anticonvulsant risks.',
      D: 'Smoking Cessation Aid: Unrelated.'
    },
    masteryRule: 'Mood Stabilizer Alerts: Depakote = Liver/Platelets/Neural Tube | Tegretol = WBC/Aplastic Anemia | Lamictal = STOP For ANY New Rash (SJS)!'
  },
  {
    id: 'mh-md-15',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client initiated on <mark>lamotrigine (Lamictal)</mark> 10 days ago for bipolar depression calls the clinic reporting <mark>a new red blistering rash across her chest, fever 101°F, and painful sores inside her mouth</mark>. What is the nurse’s immediate instruction?',
    cues: 'Lamotrigine Stevens-Johnson Syndrome (SJS) Alert | <mark>ANY New Rash/Mucosal Sores on Lamotrigine → STOP Drug Immediately & Go to ED STAT</mark>',
    options: [
      { key: 'A', text: 'Apply hydrocortisone cream and keep taking lamotrigine until next month’s visit.' },
      { key: 'B', text: '<mark>Tell the client to STOP lamotrigine immediately and seek emergency medical evaluation (ED) right now for life-threatening Stevens-Johnson Syndrome (SJS)</mark>.' },
      { key: 'C', text: 'Double the lamotrigine dose to overcome early adjustment sensitivity.' },
      { key: 'D', text: 'Wait 7 days to see if peeling resolves spontaneously.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Even mild rashes on <mark>lamotrigine (Lamictal)</mark> or carbamazepine demand immediate cessation/evaluation because progression to <mark>Stevens-Johnson Syndrome (SJS) / Toxic Epidermal Necrolysis (TEN)</mark> sloughs skin and mucosa fatally! Fever + mouth/eye mucosal ulcers + blistering rash = ED STAT!',
    distractorAudit: {
      A: 'Fatal Progression Error: Never continue lamotrigine when an erythematous/mucosal rash erupts.',
      B: 'Correct Emergency Action: Stop drug STAT + emergency hospital evaluation.',
      C: 'Lethal Error: Rapid titration or dose escalation worsens SJS mortality.',
      D: 'Fatal Delay: SJS/TEN advances rapidly within hours to widespread epidermal necrosis.'
    },
    masteryRule: 'Lamotrigine (Lamictal) = Slow Titration + "STOP IMMEDIATELY & Seek Emergency Care For ANY New Rash or Mouth Blisters" (SJS)!'
  },
  {
    id: 'mh-md-16',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which hospitalized mood-disorder client poses the <mark>HIGHEST immediate physiological safety threat</mark> right now?',
    cues: 'Mood Disorder Triage Priority | <mark>Manic Dehydration/Exhaustion + Lithium 2.2 Ataxia vs Stable Sadness or Improved Sleep</mark>',
    options: [
      { key: 'A', text: 'A depressed client eating 50% of breakfast and quietly reading a magazine.' },
      { key: 'B', text: '<mark>A bipolar I client in day 5 of severe mania pacing continuously with dry cracked lips, urine output 15 mL/hr, HR 132/min, and coarse hand tremors on lithium</mark>.' },
      { key: 'C', text: 'A bipolar II client reporting 7 hours of restful sleep after starting quetiapine.' },
      { key: 'D', text: 'A client with dysthymia attending art therapy calmly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Severe manic agitation without sleep/fluids precipitates <mark>lethal manic exhaustion, hypovolemic dehydration, acute renal shutdown, and secondary lithium toxicity</mark> (coarse tremor + oliguria + tachycardia 132)! Immediate ABC/fluid/toxicology intervention is #1!',
    distractorAudit: {
      A: 'Stable Routine: Improving nutrition and engagement.',
      B: 'Correct #1 Emergency: Severe dehydration + oliguria + tachycardia + coarse tremor in mania = impending collapse/lithium toxicity!',
      C: 'Positive Outcome: Restorative sleep shows therapeutic response.',
      D: 'Stable Participation: Low acute acuity.'
    },
    masteryRule: 'Acute Mania Threat = Dehydration + Exhaustion Collapse + Oliguria/Coarse Tremor (Lithium Toxicity) → Immediate Physiological Stabilization!'
  },
  {
    id: 'mh-md-17',
    domains: ['mh-mood'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'After 5 weeks of <mark>sertraline (SSRI) plus CBT</mark> for Major Depressive Disorder, which clinical outcome BEST proves <mark>effective therapeutic recovery</mark>?',
    cues: 'MDD Recovery Outcomes | <mark>Restored Sleep/Appetite, Participates in Self-Care/Peer Interaction, Absence of Suicidal Intent, Realistic Future Planning</mark>',
    options: [
      { key: 'A', text: 'Client sleeps 15 hours/day, skips meals, and states, "I’ve finally stopped arguing about my will because everything feels settled."' },
      { key: 'B', text: '<mark>Client sleeps 7 hours uninterrupted, completes morning hygiene independently, eats balanced meals, engages in group therapy, and denies suicidal ideation</mark>.' },
      { key: 'C', text: 'Client jumps onto chairs lecturing peers at 2 AM with pressured speech for 3 straight days.' },
      { key: 'D', text: 'Client stops sertraline abruptly after week 4 because mood feels slightly better.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'True MDD recovery displays balanced normalization of vegetative functions (<mark>sleep, appetite, hygiene</mark>), social engagement, and zero self-harm intent—NOT manic switch (Option C: antidepressants can flip undiagnosed bipolar into mania!) and NOT eerie settled-will suicide calm (Option A)!',
    distractorAudit: {
      A: 'Red Flag Suicide Alert: Hypersomnia + anorexia + eerie settled will = unresolved depression with suicide finality.',
      B: 'Correct Outcome: Restored neurovegetative balance + self-care + zero suicidal thoughts.',
      C: 'Antidepressant-Induced Mania Switch: Pressured speech + sleepless grandiosity = iatrogenic mania!',
      D: 'Discontinuation Syndrome Hazard: Never stop SSRIs abruptly (triggers dizziness, electric "brain zaps," flu-like withdrawal, and relapse!).'
    },
    masteryRule: 'Watch for Antidepressant Manic Switch in Bipolar + NEVER Stop SSRIs Abruptly (Taper Gradually to Avoid Brain-Zap Discontinuation Syndrome)!'
  },
  {
    id: 'mh-md-18',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>manifestations characterize an ACUTE MANIC EPISODE</mark> of Bipolar I Disorder? <mark>Select all that apply.</mark>',
    cues: 'Mania Assessment Cues (DIGFAST) | <mark>Decreased Need for Sleep (Not Tired!), Flight of Ideas, Grandiosity, Pressured Speech, Risky Impulsive Spending/Sex</mark>',
    options: [
      { key: 'A', text: '<mark>Sleeping only 1–2 hours nightly while feeling boundless, inexhaustible energy ("decreased NEED for sleep")</mark>.' },
      { key: 'B', text: '<mark>Grandiose delusions (e.g., believing they own the hospital or possess supernatural powers)</mark>.' },
      { key: 'C', text: '<mark>Rapid pressured uninterrupted speech and flight of ideas</mark>.' },
      { key: 'D', text: '<mark>Impulsive reckless behaviors (maxing credit cards on luxury cars, risky sexual encounters)</mark>.' },
      { key: 'E', text: 'Psychomotor retardation with flat affect, anhedonia, and inability to get out of bed.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Remember <mark>DIGFAST</mark>: <mark>D</mark>istractibility, <mark>I</mark>ndiscretion/impulsivity, <mark>G</mark>randiosity, <mark>F</mark>light of ideas, <mark>A</mark>ctivity increase, <mark>S</mark>leep deficit (decreased NEED—feels energized on 2 hr sleep!), <mark>T</mark>alkative/pressured. Option E represents depression, not mania!',
    distractorAudit: {
      A: 'Mania DIGFAST: Decreased NEED for sleep (not insomnia fatigue!).',
      B: 'Mania DIGFAST: Grandiosity / inflated self-esteem.',
      C: 'Mania DIGFAST: Pressured speech + flight of ideas.',
      D: 'Mania DIGFAST: Impulsive high-consequence indiscretions.',
      E: 'Depressive Pole: Psychomotor retardation + anhedonia = depressive episode.'
    },
    masteryRule: 'Mania Mnemonic = DIGFAST: Distractible, Indiscretion, Grandiosity, Flight of Ideas, Activity+, Sleep Needed Less, Talkative!'
  },
  {
    id: 'mh-md-19',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nursing interventions are SAFE and EFFECTIVE</mark> while managing a client in <mark>acute Bipolar Mania</mark> on the inpatient unit? <mark>Select all that apply.</mark>',
    cues: 'Inpatient Mania Care Plan | <mark>Low-Stimuli Room, Portable Finger Foods/Fluids, Brief Non-Judgmental Limits, Protect Financial/Clothing Impulses, Consistent Staff Team</mark>',
    options: [
      { key: 'A', text: '<mark>Assign a quiet private room away from loud lounges and TV activity</mark>.' },
      { key: 'B', text: '<mark>Provide portable high-calorie snacks and fluids ("sandwiches, protein drinks, fruit cups") during pacing</mark>.' },
      { key: 'C', text: '<mark>Maintain consistent, calm, matter-of-fact team limits to prevent manipulation/staff splitting</mark>.' },
      { key: 'D', text: 'Debate the logic of grandiose beliefs vigorously for 30 minutes until the client concedes.' },
      { key: 'E', text: '<mark>Encourage short non-competitive solitary/calm physical movement (e.g., supervised hall walking) rather than competitive games</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Manic patients are hyper-distractible and quickly escalate in noisy/competitive rooms or during arguments. <mark>Private quiet room + portable finger foods + unified brief team limits + non-competitive movement</mark> prevent exhaustion and injury!',
    distractorAudit: {
      A: 'Correct Milieu: Drops sensory overload.',
      B: 'Correct Nutrition: Replaces massive caloric expenditure without forcing sit-down battles.',
      C: 'Correct Consistency: Unified brief team limits block splitting.',
      D: 'Futile Escalation: Arguing against grandiose delusions fuels power struggles and rage.',
      E: 'Correct Activity: Safe walking vents tension without competitive overstimulation.'
    },
    masteryRule: 'Mania Nursing Bundle: Quiet Private Room + Finger Foods + Consistent Brief Limits + Walk (NO Arguments/Competitive Sports)!'
  },
  {
    id: 'mh-md-20',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which medication counseling rules MUST a client understand when starting <mark>LITHIUM CARBONATE</mark>? <mark>Select all that apply.</mark>',
    cues: 'Lithium Patient Teaching | <mark>Check Renal/Thyroid/Blood Levels Regularly, Steady Salt & 2–3 L Fluid, Avoid NSAIDs, Hold/Call for GI/Coarse Tremor, Birth Control (Teratogenic)</mark>',
    options: [
      { key: 'A', text: '<mark>Maintain steady normal dietary sodium intake and drink 2–3 liters of fluids daily</mark>.' },
      { key: 'B', text: '<mark>Report persistent vomiting, severe diarrhea, excessive sweating, coarse tremor, or unsteady balance immediately</mark>.' },
      { key: 'C', text: '<mark>Use acetaminophen instead of over-the-counter ibuprofen/naproxen (NSAIDs increase lithium levels)</mark>.' },
      { key: 'D', text: 'Switch to a salt-free weight-loss diet and stop taking lithium abruptly once feeling calmer.' },
      { key: 'E', text: '<mark>Use reliable contraception and notify provider immediately before pregnancy (Ebstein cardiac anomaly risk)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Narrow therapeutic window (<mark>0.6–1.2 mEq/L</mark>) means salt depletion, dehydration, GI fluid loss, or NSAIDs rapidly push lithium into dangerous toxicity (> 1.5–2.0 mEq/L). Keep salt steady, stay hydrated, use acetaminophen, use birth control, and never miss blood level checks!',
    distractorAudit: {
      A: 'Safe: Steady Na+ and fluid prevent kidney reabsorption of lithium.',
      B: 'Safe: Catches GI/volume/neuro toxicity early.',
      C: 'Safe: NSAIDs drop renal lithium clearance.',
      D: 'Toxic/Relapse Trap: Salt-free diets spike toxic lithium levels; abrupt stoppage causes manic relapse.',
      E: 'Safe: 1st-trimester Ebstein heart defect risk requires pregnancy planning.'
    },
    masteryRule: 'Lithium Self-Care = Steady Salt + High Water + Acetaminophen (NO NSAIDs!) + Reliable Contraception + Regular Labs!'
  },
  {
    id: 'mh-md-21',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>grief & depressive warning signs</mark> distinguish <mark>MAJOR DEPRESSIVE DISORDER</mark> from uncomplicated normal grief bereavement? <mark>Select all that apply.</mark>',
    cues: 'Complicated Grief / MDD vs Uncomplicated Grief | <mark>Pervasive Worthlessness/Self-Loathing, Continuous Anhedonia Unresponsive to Good Memories, Suicidal Intent > Comfort Relief</mark>',
    options: [
      { key: 'A', text: '<mark>Pervasive feelings of total personal worthlessness and self-hatred rather than missing the deceased loved one</mark>.' },
      { key: 'B', text: '<mark>Persistent flat inability to feel ANY positive emotion even briefly when recalling joyful shared memories (constant anhedonia)</mark>.' },
      { key: 'C', text: '<mark>Active thoughts of ending one’s own life due to feeling undeserving to live (versus wishing to "be reunited" mildly while still caring for family)</mark>.' },
      { key: 'D', text: 'Waves of intense yearning/crying triggered by anniversaries or photos, interspersed with moments of warmth and family support.' },
      { key: 'E', text: '<mark>Severe prolonged functional paralysis (unable to work, bathe, or manage ADLs months after loss with weight plunge)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Normal bereavement comes in <mark>waves ("pangs of grief")</mark> mixed with warm memories and preserved <mark>self-esteem</mark>! Major Depression brings <mark>continuous unbroken darkness, worthlessness/self-loathing, pervasive anhedonia, and suicidal self-hatred</mark>!',
    distractorAudit: {
      A: 'MDD Marker: Self-esteem stays intact in normal grief; worthlessness signals MDD.',
      B: 'MDD Marker: Continuous unrelieved anhedonia signals depression.',
      C: 'MDD Emergency: Active suicidal intent due to worthlessness demands immediate psychiatric care.',
      D: 'Normal Grief: Wavelike sadness triggered by reminders with intact comfort moments is normal grieving.',
      E: 'Complicated/MDD Marker: Prolonged incapacitation of basic ADLs months post-loss.'
    },
    masteryRule: 'Normal Grief = Waves + Warm Memories + Intact Self-Worth | MDD = Broken Self-Worth + Constant Anhedonia + Active Suicide Intent!'
  },
  {
    id: 'mh-md-22',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>pre- and post-procedure nursing checks</mark> belong in a safe <mark>Electroconvulsive Therapy (ECT)</mark> protocol? <mark>Select all that apply.</mark>',
    cues: 'ECT Checklist | <mark>Consent + NPO + Empty Bladder + Hold Anticonvulsants/Benzos + Succinylcholine + Reorient Post-Op</mark>',
    options: [
      { key: 'A', text: '<mark>Confirm written informed consent, NPO ≥ 6–8 hours, empty bladder immediately beforehand, and remove dentures/hairpins</mark>.' },
      { key: 'B', text: '<mark>Withhold morning anticonvulsants and benzodiazepines prior to treatment so a therapeutic seizure can occur</mark>.' },
      { key: 'C', text: '<mark>Expect IV glycopyrrolate/atropine, short-acting anesthetic (methohexital/propofol), and succinylcholine muscle relaxant</mark>.' },
      { key: 'D', text: 'Document that permanent dementia and irreversible inability to walk are expected side effects.' },
      { key: 'E', text: '<mark>Recover on side until gag reflex returns, monitor VS/SpO2 Q15min, and reorient frequently for transient short-term memory haze</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'ECT rapidly rescues severe suicidal melancholia, catatonia, and refractory psychotic depression safely (~80% remission)! Temporary <mark>short-term retrograde/anterograde memory gaps & post-ictal headache</mark> fade over weeks—NOT permanent dementia or paralysis.',
    distractorAudit: {
      A: 'Correct Pre-Op: Prevents aspiration, bladder rupture, dental injury.',
      B: 'Correct Med Hold: Anti-seizure meds neutralize ECT efficacy.',
      C: 'Correct Anesthesia Trio: Secretions/HR protection + sleep + muscle paralysis.',
      D: 'False Myth: Does not cause permanent dementia or paralysis.',
      E: 'Correct Recovery: Side-lying airway + VS + gentle reorientation.'
    },
    masteryRule: 'ECT Safe Loop: Hold Anti-Seizure Meds + NPO + Void + Atropine/Anesthetic/Succinylcholine + Post-Op Side-Lying Reorient!'
  },
  {
    id: 'mh-md-23',
    domains: ['mh-mood'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which adverse alerts warrant <mark>HOLDING an antidepressant or mood stabilizer and calling the prescriber immediately</mark>? <mark>Select all that apply.</mark>',
    cues: 'Psych Mood Med Red Flags | <mark>Lamotrigine Rash/Fever (SJS), Lithium Coarse Tremor/Ataxia/Vomiting, SSRI+Tramadol Clonus/Hyperthermia (Serotonin Syndrome), Sudden Swollen Mouth on Lithium/ACEI</mark>',
    options: [
      { key: 'A', text: '<mark>New generalized macular/blistering rash + fever on lamotrigine (Stevens-Johnson Syndrome warning)</mark>.' },
      { key: 'B', text: '<mark>Sudden high fever 103°F, profuse diaphoresis, shivering, agitation, ocular clonus, and hyperreflexia after adding tramadol to fluoxetine (Serotonin Syndrome)</mark>.' },
      { key: 'C', text: '<mark>Coarse trembling, unsteady walking, persistent diarrhea, and lithium level 2.0 mEq/L</mark>.' },
      { key: 'D', text: 'Mild dry mouth during day 3 of sertraline with stable vitals.' },
      { key: 'E', text: '<mark>Sore throat, high fever, and severe drop in absolute neutrophil count (agranulocytosis) on carbamazepine</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Know the four lethal psych drug emergencies cold: <mark>Lamotrigine = Rash/SJS; SSRI+Tramadol/Linezolid/MAOI/St. John’s Wort = Serotonin Syndrome (clonus/hyperreflexia/diaphoresis/fever); Lithium > 1.5 = Coarse tremor/ataxia/GI loss; Carbamazepine/Clozapine = Fever/Sore Throat (Agranulocytosis)</mark>!',
    distractorAudit: {
      A: 'SJS Emergency: Stop lamotrigine STAT!',
      B: 'Serotonin Syndrome Emergency: Hold serotonergic drugs STAT + cool + benzo/cyproheptadine!',
      C: 'Lithium Toxicity Emergency: Hold STAT + IV fluids!',
      D: 'Benign Side Effect: Mild dry mouth needs sugarless gum/sips, not drug stoppage.',
      E: 'Agranulocytosis Emergency: Carbamazepine bone-marrow suppression needs STAT CBC + stop!'
    },
    masteryRule: 'Hold STAT Signals: Lamictal = Rash | Carbamazepine = Sore Throat/Fever | Lithium = Coarse Tremor/GI | SSRI Combo = Clonus/Sweat/Fever!'
  },

  // ==================== DOMAIN 40: mh-psychosis (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'mh-ps-01',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with <mark>schizophrenia</mark> freezes suddenly near the nurse’s desk, gazes sharply at the empty corner ceiling, and whispers urgently, "<mark>The CIA microphones inside that air vent are beaming orders to slice my wrists right now!</mark>" What is the nurse’s BEST therapeutic response?',
    cues: 'Command Hallucination Response | <mark>Validate Feelings Without Reinforcing Unreal Voice + Reality-Orient Gently + Assess Safety ("What Are the Voices Saying?")</mark>',
    options: [
      { key: 'A', text: '"Look at the vent closely—let’s take a broom and knock the CIA microphones down so they leave you alone!"' },
      { key: 'B', text: '<mark>"I know those voices sound terrifying and very real to you right now, even though I don’t hear them. Are the voices telling you to hurt yourself or someone else? You are safe here with me."</mark>' },
      { key: 'C', text: '"Stop making up crazy CIA stories—there’s nothing in that ceiling!"' },
      { key: 'D', text: 'Leave the client alone inside the room to meditate away the voices.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the 3 golden rules for hallucinations & delusions: (1) <mark>NEVER argue/belittle</mark> ("stop crazy stories" destroys trust), (2) <mark>NEVER validate/play along</mark> ("let’s break the CIA vent" cements psychosis!), (3) <mark>Validate the REAL EMOTION ("terrifying") + Present REALITY gently ("I don’t hear them") + Screen COMMAND content for harm ("Are they telling you to hurt yourself/others?")</mark>!',
    distractorAudit: {
      A: 'Reinforcing Psychosis Trap: Playing into delusional CIA microphones worsens paranoia.',
      B: 'Correct Therapeutic Response: Validates emotion + states reality calmly + screens lethal command hallucinations.',
      C: 'Belittling Argument Trap: Confronting/mocking directly provokes defensiveness and hostility.',
      D: 'Safety Abandonment: Active self-harm command hallucinations require immediate safety assessment & observation!'
    },
    masteryRule: 'Hallucinations/Delusions = NEVER Argue + NEVER Play Along → Validate Emotion + Gentle Reality + Ask Command Safety Content!'
  },
  {
    id: 'mh-ps-02',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>POSITIVE symptoms</mark> vs <mark>NEGATIVE symptoms</mark> of Schizophrenia when selecting antipsychotic expectations and rehabilitation goals:',
    cues: 'Positive vs Negative Schizophrenia Symptoms | <mark>Positive = Added Abnormalities (Hallucinations, Delusions, Disorganized Speech); Negative = Taken Away Normals (Flat Affect, Avolition, Alogia, Anhedonia)</mark>',
    options: [
      { key: 'A', text: '<mark>Positive symptoms ADD abnormal experiences (hallucinations, delusions, bizarre speech/behavior—respond best to antipsychotics); Negative symptoms SUBTRACT normal drives (flat affect, avolition, alogia, anhedonia—harder to treat and cause major disability)</mark>.' },
      { key: 'B', text: 'Positive symptoms mean joyful optimistic moods; negative symptoms mean suicidal rage.' },
      { key: 'C', text: 'Hallucinations and bizarre delusions are classic Negative symptoms.' },
      { key: 'D', text: 'First-generation typical antipsychotics eliminate flat affect and avolition within 24 hours.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '"Positive" ≠ "Good"! Positive symptoms are <mark>ADDED psychotic phenomena</mark> (<mark>hallucinations, delusions, loose associations, clang/word salad</mark>) responsive to dopamine D2 blockade. Negative symptoms are <mark>MISSING normal behaviors — the 5 A’s: Affect (flat), Avolition (zero motivation), Alogia (poverty of speech), Anhedonia, Asociality</mark>!',
    distractorAudit: {
      A: 'Correct Framework: Positive = added psychosis; Negative = missing normal emotion/motivation/speech (5 A’s).',
      B: 'Semantic Confusion: Positive means "excess/present," NOT "happy."',
      C: 'Reversed Categories: Hallucinations & delusions are Positive symptoms.',
      D: 'Pharm Fact Trap: Typical D2 blockers improve positive symptoms best and can actually WORSEN negative blunting/Parkinsonism!'
    },
    masteryRule: 'Schizophrenia Positive = ADDED Psychosis (Hallucinations/Delusions) | Negative = MISSING Normalcy (5 A’s: Flat Affect, Avolition, Alogia, Anhedonia, Asociality)!'
  },
  {
    id: 'mh-ps-03',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>type of hallucination</mark> is MOST common in Schizophrenia vs <mark>alcohol/delirium withdrawal</mark>?',
    cues: 'Hallucination Sensory Modalities | <mark>Auditory = Most Common in Schizophrenia; Visual / Tactile ("Bugs Crawling") = Delirium, Alcohol Withdrawal, or Drug Toxicity/Organic Illness</mark>',
    options: [
      { key: 'A', text: 'Visual hallucinations of bugs and spiders are typical primary schizophrenia over auditory voices.' },
      { key: 'B', text: '<mark>AUDITORY hallucinations (hearing voices) are most common in Schizophrenia; prominent VISUAL or TACTILE ("formication/bugs crawling") hallucinations point toward medical delirium, substance withdrawal (DTs), or stimulant/organic CNS illness</mark>.' },
      { key: 'C', text: 'Olfactory hallucinations always confirm acute panic attack.' },
      { key: 'D', text: 'Gustatory hallucinations confirm somatic delusion only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Huge diagnostic differentiator: <mark>Schizophrenia = primarily AUDITORY voices</mark>. Whenever a psychiatric or ER patient reports sudden <mark>VISUAL monsters/insects or TACTILE bugs crawling on skin</mark>, ALWAYS think <mark>medical delirium, alcohol withdrawal DTs, anticholinergic toxicity, or stimulant intoxication FIRST</mark>!',
    distractorAudit: {
      A: 'Reversed Clue: Visual bugs point to medical delirium/alcohol withdrawal before schizophrenia.',
      B: 'Correct Differential: Auditory = primary psychosis/schizophrenia; Visual/Tactile = organic delirium/withdrawal/toxicology!',
      C: 'Wrong Association: Olfactory/unpleasant smells (aura!) often mark temporal lobe seizures or brain tumors.',
      D: 'Incomplete: Gustatory (tasting poison) frequently pairs with paranoid delusions or temporal aura.'
    },
    masteryRule: 'Auditory Voices = Schizophrenia | Visual Bugs/Monsters or Tactile Formication = Medical Delirium / Alcohol DTs / Toxicity!'
  },
  {
    id: 'mh-ps-04',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client with paranoid schizophrenia stares suspiciously at his sealed hospital lunch tray and whispers: "<mark>You poisoned my chicken noodle soup with cyanide! I won’t touch a bite!</mark>" What is the BEST nursing intervention?',
    cues: 'Paranoid Delusion About Food | <mark>Offer Individually Sealed Packaged Foods / Peelable Whole Fruit (Wait Without Tasting It Yourself or Arguing!)</mark>',
    options: [
      { key: 'A', text: 'Taste a spoonful of his soup in front of him to prove it has no poison.' },
      { key: 'B', text: '<mark>Validate feelings without confirming poison ("It must feel scary not trusting your meal—would you feel safer choosing unopened sealed yogurt, pre-packaged crackers, and a whole banana/carton?")</mark>.' },
      { key: 'C', text: 'Force a nasogastric tube down while holding him down because he skipped lunch.' },
      { key: 'D', text: 'Explain logically for 20 minutes how hospital kitchen staff pass FDA background checks.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Never taste/eat off a patient’s tray (unhygienic boundary breach + doesn’t break paranoia anyway!) and never argue kitchen logic! Providing <mark>factory-sealed unopened containers, wrapped crackers, cartons, and whole unpeeled fruit (apples/bananas/oranges)</mark> empowers nutrition while bypassing poisoning paranoia!',
    distractorAudit: {
      A: 'Boundary/Hygiene Error: Staff never eat from client food trays.',
      B: 'Correct Solution: Factory-sealed prepackaged items + peelable whole fruits calmly bypass food paranoia.',
      C: 'Assault/Premature Force: Invasive tube feeding violates autonomy over one skipped tray.',
      D: 'Futile Logic Argument: Fixed false paranoid delusions never yield to logical arguments.'
    },
    masteryRule: 'Paranoid "Poisoned Food" Delusion = Offer Sealed Pre-Packaged Containers & Unpeeled Whole Fruits (Do NOT Taste Food or Argue)!'
  },
  {
    id: 'mh-ps-05',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two hours after receiving IM <mark>haloperidol (Haldol)</mark> 5 mg for acute agitation, a 22-year-old man develops sudden painful <mark>neck twisting to one side (torticollis), upward locked eyes (oculogyric crisis), and thick jaw spasm</mark>. Identify this acute reaction and its immediate antidote.',
    cues: 'Acute Dystonia EPS Emergency | <mark>Spastic Torticollis / Oculogyric Crisis / Laryngeal Spasm → Immediate IV/IM BENZTROPINE (Cogentin) or DIPHENHYDRAMINE (Benadryl)</mark>',
    options: [
      { key: 'A', text: 'Tardive dyskinesia treated with propranolol.' },
      { key: 'B', text: '<mark>Acute Dystonia (extrapyramidal spasm)</mark> — administer <mark>IV/IM BENZTROPINE (Cogentin) or DIPHENHYDRAMINE (Benadryl) STAT</mark> and hold haloperidol!' },
      { key: 'C', text: 'Akathisia treated with higher haloperidol doses.' },
      { key: 'D', text: 'Neuroleptic Malignant Syndrome treated with naloxone.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know ALL 4 EPS syndromes + NMS cold: (1) <mark>ACUTE DYSTONIA</mark> (hours–days: painful neck <mark>torticollis, locked upward oculogyric eyes, tongue protrusion, laryngeal stridor!</mark>) → <mark>Anticholinergic STAT: Benztropine (Cogentin) or Diphenhydramine (Benadryl)</mark>! (2) <mark>AKATHISIA</mark> (days–weeks: unbearable inner motor restlessness/pacing!) → <mark>Beta-blocker (Propranolol) or Benzo</mark>! (3) <mark>PSEUDOPARKINSONISM</mark> (pill-rolling, shuffling, cogwheel rigidity) → <mark>Benztropine/Amantadine</mark>! (4) <mark>TARDIVE DYSKINESIA (TD)</mark> (months–years: rhythmic <mark>lip-smacking, tongue thrusting/writhing, cheek puffing—often IRREVERSIBLE!</mark>) → <mark>Stop/switch drug + Valbenazine/Deutetrabenazine (NOT Benztropine—Benztropine WORSENS TD!)</mark>!',
    distractorAudit: {
      A: 'Wrong EPS & Timeframe: TD occurs after months/years with rhythmic lip/tongue movements, and propranolol is for akathisia.',
      B: 'Correct Rescue: Acute dystonic spasms require immediate parenteral Cogentin or Benadryl (especially urgent if laryngeal airway stridor!).',
      C: 'Fatal Worsening Error: Increasing haloperidol escalates dystonic laryngeal spasm!',
      D: 'Wrong Condition & Antidote: NMS has fever/lead-pipe rigidity and uses dantrolene/bromocriptine, not naloxone.'
    },
    masteryRule: 'Acute Dystonia (Neck/Eye Spasm) = Cogentin/Benadryl STAT | Akathisia (Restless Pacing) = Propranolol | Tardive Dyskinesia (Lip-Smack) = Stop/VMAT2 (NO Cogentin)!'
  },
  {
    id: 'mh-ps-06',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client taking <mark>chlorpromazine (Thorazine)</mark> for 3 years exhibits involuntary <mark>lip smacking, puffing cheeks, grimacing, and worm-like tongue rolling</mark> while sitting calmly. What does the <mark>Abnormal Involuntary Movement Scale (AIMS)</mark> catch here, and what is the ONLY correct action?',
    cues: 'Tardive Dyskinesia (TD) | <mark>Late Involuntary Lip-Smacking/Tongue Protrusion Caught via AIMS → Stop/Taper Offending Antipsychotic & Switch to Clozapine/Atypical + VMAT2 Inhibitor (NEVER Give Cogentin!)</mark>',
    options: [
      { key: 'A', text: 'Give IM benztropine (Cogentin) 2 mg to relax the tongue.' },
      { key: 'B', text: '<mark>Late-onset Tardive Dyskinesia (TD)</mark> — notify prescriber to <mark>stop/taper offending typical antipsychotic (switch to low-risk atypical like clozapine/quetiapine) or add VMAT2 inhibitor (valbenazine)</mark>; do NOT give benztropine!' },
      { key: 'C', text: 'Raise chlorpromazine dose immediately to mask facial twitches.' },
      { key: 'D', text: 'Reassure client that lip-smacking is normal tooth-grinding anxiety.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Classic high-miss board question! <mark>Benztropine (Cogentin) treats acute dystonia and Parkinsonism—but WORSENS Tardive Dyskinesia (TD)</mark> due to unopposed striatal cholinergic/dopaminergic hypersensitivity! Screen all chronic antipsychotic users Q3–6 months using the <mark>AIMS</mark> tool to catch subtle early tongue fasciculations before TD turns permanent!',
    distractorAudit: {
      A: 'Worsens TD Trap: Anticholinergics like benztropine exacerbate tardive dyskinesia!',
      B: 'Correct Action: Catch via AIMS → taper/switch off D2 blocker + consider VMAT2 inhibitor (valbenazine/deutetrabenazine).',
      C: 'Masking Hazard: Increasing D2 blockade hides movements briefly while cementing permanent basal ganglia damage.',
      D: 'Missed Warning: Delaying switch turns reversible early TD into lifelong disfigurement.'
    },
    masteryRule: 'AIMS Exam Screens For Tardive Dyskinesia (Lip-Smacking / Tongue Rolling)! TD = Taper & Switch + VMAT2 (NEVER Benztropine)!'
  },
  {
    id: 'mh-ps-07',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Six days after escalating <mark>fluphenazine (Prolixin)</mark>, a client develops <mark>sudden fever 104.2°F (40.1°C), severe generalized "LEAD-PIPE" muscle rigidity, fluctuating BP 192/106 → 88/54, tachycardia 138/min, mutism/stupor, and serum creatine kinase (CK) 18,400 U/L</mark>. Identify this emergency and its primary antidotes.',
    cues: 'Neuroleptic Malignant Syndrome (NMS) | <mark>FEVER (104°F) + LEAD-PIPE RIGIDITY + AUTONOMIC INSTABILITY + CK SKY-HIGH → STOP Antipsychotic STAT + Cooling + DANTROLENE & BROMOCRIPTINE</mark>',
    options: [
      { key: 'A', text: 'Acute akathisia → treat with oral propranolol.' },
      { key: 'B', text: '<mark>Neuroleptic Malignant Syndrome (NMS)</mark> → <mark>STOP antipsychotic STAT, initiate aggressive cooling & IV hydration (rhabdomyolysis kidney protection), and give DANTROLENE (muscle relaxant) + BROMOCRIPTINE (dopamine agonist)</mark>.' },
      { key: 'C', text: 'Serotonin Syndrome → administer flumazenil STAT.' },
      { key: 'D', text: 'Anticholinergic toxicity → infuse hypertonic saline.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the killer contrast: <mark>NMS (from DOPAMINE BLOCKERS like Haloperidol/Fluphenazine/Risperidone) = "LEAD-PIPE" MUSCLE RIGIDITY + HYPERTHERMIA + AUTONOMIC SWINGS + HUGE CK (rhabdomyolysis!)</mark> → Treat with <mark>DANTROLENE + BROMOCRIPTINE</mark>! Contrast <mark>SEROTONIN SYNDROME (SSRIs/MAOIs/Tramadol) = HYPERREFLEXIA & CLONUS + Shivering + Sweating + Fever + Fast onset (hours)</mark> → Treat with <mark>Benzo + Cyproheptadine</mark>!',
    distractorAudit: {
      A: 'Fatal Miss: Akathisia never causes 104°F fever, lead-pipe rigidity, or CK 18,400!',
      B: 'Correct Life-Saving Match: NMS ("Fever + Lead-Pipe + Autonomic Instability + High CK") → Stop drug + Cool/IVF + Dantrolene + Bromocriptine!',
      C: 'Wrong Drugs & Triad: Flumazenil reverses benzos (risks seizures), and NMS presents with lead-pipe rigidity rather than hyperreflexic clonus.',
      D: 'Wrong Syndrome & Therapy: Anticholinergic toxicity lacks CK 18k muscle breakdown.'
    },
    masteryRule: 'NMS (Antipsychotics) = FEVER + LEAD-PIPE Rigidity + Labile BP + Sky-High CK → STOP Drug + DANTROLENE + BROMOCRIPTINE!'
  },
  {
    id: 'mh-ps-08',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client stabilized on <mark>CLOZAPINE (Clozaril)</mark> for treatment-resistant schizophrenia calls the clinic reporting <mark>a new sore throat, chills, and low-grade fever 100.8°F (38.2°C)</mark>. Which lab check takes absolute IMMEDIATE priority?',
    cues: 'Clozapine Agranulocytosis Guard (REMS) | <mark>Fever / Sore Throat / Flu Cues → STAT CBC With Absolute Neutrophil Count (ANC) & Hold Clozapine!</mark>',
    options: [
      { key: 'A', text: 'Reassure him it is a common harmless seasonal cold and continue full-dose clozapine.' },
      { key: 'B', text: '<mark>Have the client come in STAT (or ED) for an immediate CBC with differential to measure Absolute Neutrophil Count (ANC) / WBC and hold clozapine pending results (agranulocytosis emergency)</mark>.' },
      { key: 'C', text: 'Check serum fasting triglycerides in 3 months.' },
      { key: 'D', text: 'Double clozapine dose today so psychosis does not break through.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Clozapine</mark> causes almost zero EPS/TD and is gold-standard for treatment-resistant schizophrenia + lowers suicide risk—BUT carries 5 Black Box warnings, topped by <mark>FATAL AGRANULOCYTOSIS (severe neutropenia)</mark>! Enrolled REMS monitoring requires regular <mark>ANC/WBC labs</mark>, and <mark>ANY sore throat, fever, or mouth ulcers demands an IMMEDIATE STAT CBC + hold</mark>! Also watch <mark>myocarditis, seizures, severe constipation/ileus, and metabolic syndrome</mark>!',
    distractorAudit: {
      A: 'Fatal Sepsis Trap: Sore throat + fever on clozapine is agranulocytosis until STAT ANC disproves it!',
      B: 'Correct Priority Safety: STAT CBC/ANC checks immediately for life-threatening neutropenia.',
      C: 'Delayed Irrelevance: Lipids matter long-term (atypical metabolic risk), not during acute fever/infection warning!',
      D: 'Fatal Sepsis Error: Never increase clozapine during potential neutropenic infection.'
    },
    masteryRule: 'Clozapine = Best Efficacy / Zero EPS — BUT Sore Throat or Fever = Agranulocytosis Until Proven Otherwise → STAT CBC/ANC!'
  },
  {
    id: 'mh-ps-09',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>baseline and ongoing metabolic monitoring labs</mark> MUST be tracked regularly for second-generation ("atypical") antipsychotics like <mark>OLANZAPINE (Zyprexa), QUETIAPINE, and RISPERIDONE</mark>?',
    cues: 'Atypical Antipsychotic Metabolic Syndrome | <mark>Weight/Waist Circumference, Fasting Glucose/HbA1c, & Fasting Lipid Panel (Hyperglycemia + Dyslipidemia + Weight Gain)</mark>',
    options: [
      { key: 'A', text: 'Weight, waist circumference, fasting blood glucose / HbA1c, and fasting lipid profile (plus BP).' },
      { key: 'B', text: 'Monthly serum lithium and urine ketones only.' },
      { key: 'C', text: 'Weekly serum ammonia and prothrombin time.' },
      { key: 'D', text: 'Serum potassium only every 2 years.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'While atypicals lower acute EPS compared to haloperidol, <mark>olanzapine and clozapine (most strongly), quetiapine, and risperidone</mark> trigger <mark>METABOLIC SYNDROME: major weight gain, insulin resistance / new-onset type 2 diabetes (even DKA!), hyperlipidemia, and hypertension</mark>! Track <mark>weight, waist, BP, fasting glucose/A1c, lipids</mark> routinely!',
    distractorAudit: {
      A: 'Correct Monitoring Protocol: Direct screen for atypical-induced metabolic syndrome & diabetes.',
      B: 'Wrong Drug: Lithium levels apply to lithium, not olanzapine/risperidone.',
      C: 'Wrong Organs: Ammonia/PT reflect hepatic encephalopathy.',
      D: 'Inadequate Miss: Ignores weight, glucose, and lipids completely.'
    },
    masteryRule: 'Atypical Antipsychotics (Especially Olanzapine/Clozapine) = Track Metabolic Syndrome: Weight + Waist + Fasting Glucose + Lipids + BP!'
  },
  {
    id: 'mh-ps-10',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client in <mark>CATATONIC STUPOR</mark> sits rigidly mute for hours, resists moving, and stays frozen with his left arm held straight in the air indefinitely after the nurse lifts it (<mark>waxy flexibility</mark>). Which medication rapidly breaks acute catatonia while monitoring nutrition/DVT?',
    cues: 'Catatonia & Waxy Flexibility Rescue | <mark>First-Line IV/IM/PO LORAZEPAM (Benzodiazepine Challenge) + ECT If Refractory/Malignant; Prevent DVT/Dehydration/Pressure Injury</mark>',
    options: [
      { key: 'A', text: 'High-dose IV haloperidol 20 mg STAT.' },
      { key: 'B', text: '<mark>Parenteral or oral LORAZEPAM (benzodiazepine test) plus gentle turning, DVT prophylaxis, and nutritional/hydration support (ECT if malignant/unresponsive)</mark>.' },
      { key: 'C', text: 'Leave upright motionless for 12 hours without repositioning so you don’t disturb concentration.' },
      { key: 'D', text: 'Oral benztropine monotherapy only.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Waxy flexibility, mutism, negativism, stupor, and echopraxia</mark> define <mark>catatonia</mark>! First-line emergency treatment = <mark>LORAZEPAM (dramatically relieves catatonic immobility within minutes–hours!)</mark>, or <mark>ECT</mark> for malignant catatonia! Caution: pushing strong D2 typicals like haloperidol alone into severe catatonia risks precipitating <mark>lethal NMS</mark>! Nursing priority = <mark>turn Q2H, prevent DVT, hydrate/feed safely</mark>!',
    distractorAudit: {
      A: 'NMS Hazard: High-potency typical D2 blockade in catatonia triggers Neuroleptic Malignant Syndrome!',
      B: 'Correct Protocol: Lorazepam first-line + basic immobility/DVT/hydration support (+ ECT backup).',
      C: 'Immobility Hazard: Prolonged frozen posture leads to DVT/PE, pressure injuries, and dehydration.',
      D: 'Ineffective: Anticholinergics don’t resolve primary GABA-deficient catatonia.'
    },
    masteryRule: 'Catatonia (Waxy Flexibility / Mutism) = LORAZEPAM Challenge First-Line (Then ECT) + Turn Q2H / DVT / Hydration Care!'
  },
  {
    id: 'mh-ps-11',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client recovering from an acute psychotic episode asks why the team recommended switching to <mark>long-acting injectable (LAI) paliperidone palmitate (Invega Sustenna)</mark> once monthly instead of daily oral tablets. What is the key benefit?',
    cues: 'Long-Acting Injectable (LAI) Antipsychotics | <mark>Improves Medication Adherence & Relapse Prevention in Non-Adherence/Anosognosia (Test Oral Tolerability First!)</mark>',
    options: [
      { key: 'A', text: 'It permanently cures schizophrenia after a single injection.' },
      { key: 'B', text: '<mark>Eliminates daily pill burden (often forgotten due to poor insight/anosognosia), keeps steady therapeutic plasma levels, and sharply cuts hospitalization relapses after proving oral tolerability</mark>.' },
      { key: 'C', text: 'It eliminates all risk of hyperprolactinemia and metabolic weight gain.' },
      { key: 'D', text: 'It can be injected blindly before ever testing how the patient tolerates oral paliperidone/risperidone.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lack of insight (<mark>anosognosia</mark>) + daily pill fatigue cause ~50% oral non-adherence and repeated psychotic relapse! Once oral tolerability/allergy test passes (e.g., oral risperidone/paliperidone first), <mark>LAI depot monthly shots</mark> sustain steady plasma levels without daily forgetting.',
    distractorAudit: {
      A: 'False Cure Claim: Schizophrenia requires ongoing chronic maintenance.',
      B: 'Correct Indication: Bridges adherence gaps reliably once oral tolerability is verified.',
      C: 'False Safety Claim: Paliperidone shares risperidone’s prolactin elevation (galactorrhea/gynecomastia) and metabolic risks!',
      D: 'Safety Rule Violation: Must verify tolerability/no hypersensitivity with oral formulation BEFORE giving a 1–3 month depot!'
    },
    masteryRule: 'LAI Depot Antipsychotics = Best Fix For Non-Adherence/Relapse — ALWAYS Verify Oral Tolerability First!'
  },
  {
    id: 'mh-ps-12',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client with schizophrenia speaks aloud using invented private words (<mark>neologisms</mark>), answers a simple food question with endless irrelevant tiny details before finally reaching the answer 5 minutes later (<mark>circumstantiality</mark>), and holds a fixed false belief that <mark>a celebrity news anchor loves him secretly through the TV</mark> (<mark>erotomanic delusion</mark>). Which speech pattern NEVER returns to the original question?',
    cues: 'Circumstantial vs Tangential Speech | <mark>Circumstantial = Detours Around Barn But EVENTUALLY Answers Question; Tangential = Goes Off on Tangent & NEVER Answers Original Question!</mark>',
    options: [
      { key: 'A', text: '<mark>Tangentiality — drifts onto related tangents and NEVER circles back to answer the original question</mark> (unlike circumstantiality, which eventually answers!).' },
      { key: 'B', text: 'Circumstantiality.' },
      { key: 'C', text: 'Ideas of reference.' },
      { key: 'D', text: 'Thought broadcasting.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know these high-yield mental status terms cold: <mark>CIRCUMSTANTIAL = Circles round and round with excess detail, but FINALLY answers ("comes back full circle")</mark>; <mark>TANGENTIAL = Veer off on a tangent and NEVER return to point</mark>; <mark>NEOLOGISM = Newly coined made-up word ("franglestomp")</mark>; <mark>IDEAS OF REFERENCE = Normal events ("TV weather/red car") mean secret personal messages</mark>; <mark>THOUGHT BROADCASTING = Believing strangers literally hear silent thoughts out loud</mark>!',
    distractorAudit: {
      A: 'Correct Distinction: Tangential drifts off and never answers; Circumstantial returns to the point eventually.',
      B: 'Opposite Concept: Circumstantiality eventually completes the answer.',
      C: 'Delusion Term: Ideas of reference assign personal cosmic meaning to neutral external events.',
      D: 'Delusion Term: Belief that others hear internal thoughts broadcast aloud.'
    },
    masteryRule: 'CIRCUMstantial = Circles Back & Answers! TANGENtial = Shoots Off Tangent & NEVER Returns! Neologism = Made-Up Word!'
  },
  {
    id: 'mh-ps-13',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A 24-year-old woman taking <mark>RISPERIDONE (Risperdal)</mark> reports embarrassment over <mark>unexpected milky breast discharge (galactorrhea), missed menstrual periods (amenorrhea), and weight gain</mark>. Why do these endocrine effects occur?',
    cues: 'Risperidone / Paliperidone Endocrine Effect | <mark>Strong Pituitary D2 Blockade → HYPERPROLACTINEMIA (Galactorrhea, Amenorrhea, Gynecomastia, Sexual Dysfunction)</mark>',
    options: [
      { key: 'A', text: 'Occult postpartum pregnancy infection.' },
      { key: 'B', text: '<mark>Dopamine inhibits pituitary prolactin — potent D2 blockade by risperidone disinhibits prolactin (hyperprolactinemia), causing galactorrhea, amenorrhea, and sexual dysfunction</mark>; notify provider to consider switching to a prolactin-sparing agent (e.g., aripiprazole).' },
      { key: 'C', text: 'Early Neuroleptic Malignant Syndrome.' },
      { key: 'D', text: 'Hypoglycemia from metabolic failure.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember dopamine = <mark>prolactin-inhibiting factor (PIF)</mark>! Strong D2 antagonists (<mark>risperidone, paliperidone, haloperidol</mark>) skyrocket prolactin → <mark>galactorrhea, gynecomastia (males), amenorrhea, infertility, osteopenia</mark>. Partial D2 agonist <mark>aripiprazole</mark> lowers prolactin!',
    distractorAudit: {
      A: 'Unrelated Cause: Though pregnancy test should verify, risperidone directly drives prolactin surge.',
      B: 'Correct Mechanism: D2 blockade disinhibits prolactin → galactorrhea & amenorrhea.',
      C: 'Wrong Triad: NMS presents with fever, lead-pipe rigidity, autonomic instability, and high CK.',
      D: 'Opposite Effect: Atypicals raise glucose toward hyperglycemia, not hypoglycemia.'
    },
    masteryRule: 'Risperidone = Highest Atypical Risk of HYPERPROLACTINEMIA (Galactorrhea / Gynecomastia / Amenorrhea) Because D2 Block Disinhibits Prolactin!'
  },
  {
    id: 'mh-ps-14',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client stabilized on <mark>chlorpromazine (low-potency typical antipsychotic)</mark> stands up rapidly from bed and nearly faints (<mark>BP drops 124/78 lying → 84/50 standing</mark>), alongside <mark>dry mouth, constipation, and blurry vision</mark>. Which instruction prevents falls?',
    cues: 'Low-Potency Typical Antipsychotic Safety | <mark>Orthostatic Hypotension (Alpha-1 Block) + Strong Anticholinergic Effects (Can’t See/Pee/Spit/Shit) + Photosensitivity</mark>',
    options: [
      { key: 'A', text: 'Jump straight up out of bed when the alarm rings to promote wakefulness.' },
      { key: 'B', text: '<mark>Dangle legs on bed edge for 1–2 minutes before standing slowly, wear sunscreen/hat outdoors (photosensitivity), and increase water/fiber for anticholinergic constipation</mark>.' },
      { key: 'C', text: 'Skip evening doses whenever feeling slightly dizzy.' },
      { key: 'D', text: 'Spend 2 hours daily sunbathing without sunscreen.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Low-Potency (<mark>Chlorpromazine</mark>) vs High-Potency (<mark>Haloperidol/Fluphenazine</mark>) typicals: Low-potency hits alpha-1/muscarinic/histamine receptors hard → severe <mark>orthostatic hypotension, sedation, anticholinergic urinary retention/constipation, and blue-gray photosensitivity</mark>! High-potency hits D2 hard → maximal <mark>EPS (dystonia, akathisia, Parkinsonism) & NMS</mark>!',
    distractorAudit: {
      A: 'Syncope/Hip Fracture Hazard: Fast positional rises worsen alpha-1 orthostatic drop.',
      B: 'Correct Safety Teaching: Gradual dangling + sunscreen + bowel/bladder hydration protects against low-potency side effects.',
      C: 'Relapse Error: Unplanned skipped doses trigger rebound psychosis.',
      D: 'Severe Phototoxicity: Chlorpromazine causes intense sunburn/blue-gray skin pigmentation without broad sunscreen.'
    },
    masteryRule: 'Chlorpromazine (Low-Potency) = Orthostatic Drop (Dangle Legs!) + Anticholinergic (Constipation/Retention) + Sunburn! Haloperidol (High-Potency) = Severe EPS/NMS!'
  },
  {
    id: 'mh-ps-15',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>SCHIZOPHRENIA vs SCHIZOAFFECTIVE DISORDER vs BRIEF PSYCHOTIC DISORDER</mark> cleanly by symptom duration and mood dominance:',
    cues: 'Psychotic Spectrum Differential | <mark>Brief Psychotic (< 1 Mo) vs Schizophreniform (1–6 Mo) vs Schizophrenia (≥ 6 Mo Total, ≥ 1 Mo Active) vs Schizoaffective (≥ 2 Wk Psychosis ALONE + Mood Episodes)</mark>',
    options: [
      { key: 'A', text: '<mark>Brief Psychotic (< 1 mo), Schizophreniform (1–6 mo), Schizophrenia (≥ 6 mo continuous disturbance), and Schizoaffective (≥ 2 weeks of hallucinations/delusions WITHOUT major mood symptoms plus major depression/mania)</mark>.' },
      { key: 'B', text: 'Schizoaffective disorder means delusions only happen during severe alcohol intoxication.' },
      { key: 'C', text: 'Brief psychotic disorder requires symptoms lasting at least 2 continuous years.' },
      { key: 'D', text: 'Schizophrenia is diagnosed after 48 hours of sleep-deprivation hallucinations.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the exact DSM timeline ladder: <mark>Brief Psychotic: 1 day to < 1 month</mark> (often sudden trauma/postpartum stressor); <mark>Schizophreniform: 1 to 6 months</mark>; <mark>Schizophrenia: ≥ 6 months</mark> (with ≥ 1 month active positive/negative symptoms). <mark>Schizoaffective</mark> requires <mark>≥ 2 weeks of pure psychosis WITHOUT mood episode</mark> (proving psychosis isn’t just psychotic depression/mania alone!).',
    distractorAudit: {
      A: 'Correct DSM Ladder: Exact duration tiers + 2-week mood-free psychosis rule for Schizoaffective.',
      B: 'Wrong Cause: Substance-induced psychosis is separate.',
      C: 'Duration Error: ≥ 2 years defines Dysthymia/Cyclothymia/chronic illness, not Brief Psychotic (< 1 mo)!',
      D: 'Too Short: 48 hours does not satisfy 6-month schizophrenia criteria.'
    },
    masteryRule: 'Psychosis Timeline = Brief (< 1 Mo) → Schizophreniform (1–6 Mo) → Schizophrenia (≥ 6 Mo) | Schizoaffective = ≥ 2 Wk Pure Psychosis + Mood!'
  },
  {
    id: 'mh-ps-16',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>psychiatric client symptom</mark> warrants calling the <mark>clinical pharmacist/provider for AKATHISIA</mark> vs mistakenly labeling the client as worsening agitation?',
    cues: 'Akathisia Recognition Trap | <mark>Unbearable Subjective Inner Restlessness, Foot Tapping, Constant Shifting Weight/Pacing → Propranolol/Benzo (DON’T Raise Antipsychotic!)</mark>',
    options: [
      { key: 'A', text: 'Client marches nervously back and forth constantly tapping both feet, stating "My legs feel like crawling electricity inside—I literally can’t sit still for 10 seconds!" 4 days after starting haloperidol.' },
      { key: 'B', text: 'Client smiles softly during pleasant group music.' },
      { key: 'C', text: 'Client sleeps peacefully for 8 consecutive hours.' },
      { key: 'D', text: 'Client reports clear bowel movement after stool softener.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Huge clinical/exam pitfall: <mark>AKATHISIA</mark> (unbearable internal restlessness, rocking, foot-bouncing, continuous pacing) looks just like worsening psychotic agitation—if a clinician <mark>INCREASES</mark> haloperidol thinking psychosis worsened, akathisia turns torture-grade and even triggers <mark>akathisia-driven suicide</mark>! Treat by <mark>lowering/switching antipsychotic + adding PROPRANOLOL (beta-blocker) or a benzodiazepine</mark>!',
    distractorAudit: {
      A: 'Correct Akathisia Match: Classic internal "crawling restless energy" + constant pacing/rocking after starting D2 antagonist.',
      B: 'Normal Affect: Calm positive engagement.',
      C: 'Restorative Sleep: Positive baseline.',
      D: 'Expected Outcome: Resolved constipation.'
    },
    masteryRule: 'Akathisia = Unbearable Inner Leg Restlessness/Pacing (NOT Worsening Psychosis!) → Treat With PROPRANOLOL / Benzo & Reduce/Switch Antipsychotic!'
  },
  {
    id: 'mh-ps-17',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>supportive communication & home discharge goal</mark> best reduces <mark>psychotic relapse</mark> for a family caring for a young adult with schizophrenia?',
    cues: 'Expressed Emotion & Family Psychoeducation | <mark>Lower High "Expressed Emotion" (Criticism/Hostility/Over-Involvement), Keep Medication Routine & Early Relapse Warning Checklists</mark>',
    options: [
      { key: 'A', text: 'Tell parents to criticize every strange symptom angrily so the client stays normal.' },
      { key: 'B', text: '<mark>Teach family psychoeducation to lower high "Expressed Emotion" (avoid harsh criticism, hostility, and intrusive over-involvement), keep structured sleep/medication routines, and recognize early prodromal relapse cues</mark>.' },
      { key: 'C', text: 'Stop antipsychotic medication once voices have been quiet for 6 weeks.' },
      { key: 'D', text: 'Encourage daily cannabis and alcohol to relax negative symptoms.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'High family <mark>Expressed Emotion (criticism, hostility, emotional over-involvement)</mark> is a top proven predictor of schizophrenia relapse! Warm structured routines, medication adherence (LAI if needed), zero cannabis/stimulants, and calm supportive communication slash readmissions!',
    distractorAudit: {
      A: 'Relapse Driver: Harsh criticism/hostility (High EE) spikes cortisol/dopamine relapse rapidly!',
      B: 'Correct Family Teaching: Lower EE + structured meds/sleep + prodrome tracking.',
      C: 'Relapse Certainty: Stopping maintenance antipsychotics causes ~70%+ relapse within 1 year.',
      D: 'Psychosis Trigger: THC/cannabis directly worsens psychotic relapse and treatment resistance.'
    },
    masteryRule: 'Schizophrenia Relapse Prevention = Lower Family Expressed Emotion + Steady Antipsychotics + Zero Cannabis/Stimulants!'
  },
  {
    id: 'mh-ps-18',
    domains: ['mh-psychosis'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Four clients taking antipsychotics call the outpatient triage line simultaneously. Whom does the nurse instruct to go to the <mark>Emergency Department IMMEDIATELY</mark>?',
    cues: 'Antipsychotic Red-Flag Triage | <mark>Neck/Throat Spasm Stridor (Laryngeal Dystonia) or High Fever + Lead-Pipe Rigidity (NMS) or Sore Throat + Fever on Clozapine = ED STAT!</mark>',
    options: [
      { key: 'A', text: 'A client on quetiapine reporting 1 kg weight gain over 4 weeks.' },
      { key: 'B', text: '<mark>A client on haloperidol reporting fever 103.8°F, stiff rigid muscles that won’t bend, sweating, dark cola-colored urine, and racing heart</mark>.' },
      { key: 'C', text: 'A client on chlorpromazine noticing mild dry mouth.' },
      { key: 'D', text: 'A client on aripiprazole asking when her monthly lab recheck is due.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Fever 103.8°F + severe lead-pipe rigidity + tachycardia + dark cola-colored urine (myoglobinuria from rhabdomyolysis!)</mark> = lethal <mark>Neuroleptic Malignant Syndrome (NMS) + Acute Kidney Injury</mark> — immediate ED emergency for stopping haloperidol, IV fluids, cooling, and dantrolene/bromocriptine!',
    distractorAudit: {
      A: 'Outpatient Follow-Up: Weight monitoring is important long-term, not ED emergency.',
      B: 'Correct #1 Emergency: Full-blown NMS with rhabdomyolysis (cola urine) kills rapidly without ICU treatment!',
      C: 'Routine Counseling: Sugar-free candy/hydration helps mild anticholinergic dry mouth.',
      D: 'Administrative Question: Routine scheduling.'
    },
    masteryRule: 'Fever + Rigid Lead-Pipe Muscles + Sweating + Dark Cola Urine (Myoglobin) on Antipsychotic = NMS Emergency → ED STAT!'
  },
  {
    id: 'mh-ps-19',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical findings represent NEGATIVE symptoms of Schizophrenia</mark>? <mark>Select all that apply.</mark>',
    cues: '5 A’s of Negative Symptoms | <mark>Affective Flattening, Avolition, Alogia, Anhedonia, Asociality</mark>',
    options: [
      { key: 'A', text: '<mark>Monotone vocal expression and motionless blank facial affect even during emotional news (Affective flattening)</mark>.' },
      { key: 'B', text: '<mark>Sitting untouched for hours unable to initiate bathing, dressing, or simple tasks (Avolition)</mark>.' },
      { key: 'C', text: '<mark>Brief one- or two-word empty replies showing poverty of speech (Alogia)</mark>.' },
      { key: 'D', text: 'Screaming at command voices coming from overhead hospital speakers.' },
      { key: 'E', text: '<mark>Loss of pleasure in hobbies/food previously enjoyed (Anhedonia) and extreme social withdrawal (Asociality)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Remember the <mark>5 A’s = Negative Symptoms</mark> (functions subtracted): <mark>Affective flattening, Avolition, Alogia, Anhedonia, Asociality</mark>. Command hallucinations (D) are <mark>Positive</mark> symptoms.',
    distractorAudit: {
      A: 'Negative Symptom: Blunted/flat affect.',
      B: 'Negative Symptom: Avolition (lack of goal-directed initiation).',
      C: 'Negative Symptom: Alogia (poverty of speech/thought content).',
      D: 'Positive Symptom: Auditory hallucination adds abnormal perception.',
      E: 'Negative Symptom: Anhedonia + asocial isolation.'
    },
    masteryRule: 'Negative Schizophrenia = The 5 A’s (Flat Affect, Avolition, Alogia, Anhedonia, Asociality)!'
  },
  {
    id: 'mh-ps-20',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Match each <mark>Antipsychotic Extrapyramidal Syndrome (EPS) or Emergency</mark> with its CORRECT priority intervention. <mark>Select all that apply.</mark>',
    cues: 'EPS & NMS Intervention Pairings | <mark>Acute Dystonia → Benztropine/Benadryl | Akathisia → Propranolol | NMS → Dantrolene/Bromocriptine | TD → Taper/Switch + VMAT2</mark>',
    options: [
      { key: 'A', text: '<mark>Acute Dystonia (torticollis / oculogyric crisis) → IV/IM benztropine (Cogentin) or diphenhydramine (Benadryl) STAT</mark>.' },
      { key: 'B', text: '<mark>Akathisia (uncontrollable pacing/rocking) → Propranolol (beta-blocker) or benzodiazepine + lower/switch antipsychotic</mark>.' },
      { key: 'C', text: '<mark>Neuroleptic Malignant Syndrome (fever + lead-pipe rigidity) → Stop antipsychotic + cool + IV fluids + Dantrolene & Bromocriptine</mark>.' },
      { key: 'D', text: 'Tardive Dyskinesia (lip smacking/tongue writhing) → Administer high-dose IV benztropine (Cogentin) STAT.' },
      { key: 'E', text: '<mark>Clozapine-induced sore throat + fever → Hold clozapine and draw STAT CBC with ANC</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Absolute high-yield mastery! Notice D is the lethal trap: <mark>benztropine worsens Tardive Dyskinesia</mark> (use VMAT2 inhibitor valbenazine + taper/switch off typicals instead)!',
    distractorAudit: {
      A: 'Correct Pairing: Acute dystonia = Cogentin/Benadryl.',
      B: 'Correct Pairing: Akathisia = Propranolol/Benzo.',
      C: 'Correct Pairing: NMS = Stop drug + Dantrolene + Bromocriptine.',
      D: 'FATAL TRAP: Anticholinergics (benztropine) WORSEN Tardive Dyskinesia!',
      E: 'Correct Pairing: Clozapine fever/sore throat = STAT ANC for agranulocytosis.'
    },
    masteryRule: 'Never Give Cogentin For Tardive Dyskinesia (Worsens It!) — Cogentin Saves Acute Dystonia & Pseudoparkinsonism!'
  },
  {
    id: 'mh-ps-21',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>serious black-box or physiological complications of CLOZAPINE (Clozaril)</mark> require scheduled monitoring and active client teaching? <mark>Select all that apply.</mark>',
    cues: 'Clozapine Top Alerts | <mark>Severe Neutropenia/Agranulocytosis (ANC REMS), Seizures (Dose-Dependent), Myocarditis, Severe Constipation/GI Hypomotility (Ileus!), Orthostatic Syncope</mark>',
    options: [
      { key: 'A', text: '<mark>Severe neutropenia / agranulocytosis monitored via mandatory REMS ANC blood draws</mark>.' },
      { key: 'B', text: '<mark>Severe gastrointestinal hypomotility / paralytic ileus (track bowel movements & give stool softeners/fiber early)</mark>.' },
      { key: 'C', text: '<mark>Dose-dependent lowered seizure threshold and early myocarditis (chest pain/unexplained tachycardia)</mark>.' },
      { key: 'D', text: 'High incidence of severe acute neck dystonia and irreversible tardive dyskinesia.' },
      { key: 'E', text: '<mark>Marked orthostatic hypotension, hypersalivation (sialorrhea at night), and weight/metabolic elevation</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Clozapine carries almost <mark>ZERO EPS/TD</mark> (making D false!)—instead its unique deadly quintet includes <mark>Agranulocytosis (ANC!), Myocarditis, Seizures, Severe Anticholinergic Constipation/Ileus (fatal bowel necrosis if missed!), and Metabolic/Orthostatic drops</mark> (+ nocturnal drooling)!',
    distractorAudit: {
      A: 'Correct Black Box: Mandatory ANC tracking.',
      B: 'Correct Black Box: Clozapine ileus kills quietly if constipation isn’t treated aggressively!',
      C: 'Correct Black Box: Myocarditis (first month chest pain/HR) & dose-dependent seizures.',
      D: 'False Risk Profile: Clozapine has the LOWEST EPS/TD rate—used actually to treat severe TD!',
      E: 'Correct Profile: Orthostatic drops, hypersalivation, and weight/diabetes risk.'
    },
    masteryRule: 'Clozapine = Lowest EPS/TD, Highest ANC (Agranulocytosis), Myocarditis, Seizures, & Bowel Ileus Risk!'
  },
  {
    id: 'mh-ps-22',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which nursing strategies appropriately manage <mark>paranoid, somatic, or grandiose DELUSIONS</mark> without escalating distress? <mark>Select all that apply.</mark>',
    cues: 'Delusion Communication Rules | <mark>Focus on Real Feelings, Offer Reality Without Arguing, Redirect Toward Safe Real Tasks, Keep Promises Strictly</mark>',
    options: [
      { key: 'A', text: '<mark>Acknowledge the client’s underlying fear or emotion ("You feel unsafe right now") without confirming the delusion as factual</mark>.' },
      { key: 'B', text: '<mark>Present brief neutral reality once without debating, then redirect toward grounded concrete activity</mark>.' },
      { key: 'C', text: '<mark>Be scrupulously punctual, honest, and consistent—avoid whispering in front of paranoid clients</mark>.' },
      { key: 'D', text: 'Use humor and playful teasing about FBI listening devices to lighten the mood.' },
      { key: 'E', text: '<mark>Avoid unannounced touching or standing directly behind paranoid clients</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Paranoid clients scan constantly for betrayal: <mark>whispering/laughing out of earshot, teasing, late promises, or sudden touch from behind</mark> confirm conspiracy beliefs instantly! Address the emotion, state reality gently once, redirect to grounded activity, and stay visibly trustworthy!',
    distractorAudit: {
      A: 'Therapeutic: Emotion-focused validation without delusion validation.',
      B: 'Therapeutic: Grounding redirection beats futile arguing.',
      C: 'Therapeutic: Transparency builds baseline safety.',
      D: 'Hostility Trigger: Teasing/sarcasm sounds mocking and confirms persecution paranoia.',
      E: 'Therapeutic: Always stay in open visual line without surprise touch.'
    },
    masteryRule: 'Paranoia Care = Zero Whispering, Zero Teasing, Approach From Front, Keep Every Promise, Validate Fear Not Fiction!'
  },
  {
    id: 'mh-ps-23',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Match each <mark>delusion subtype</mark> accurately to its clinical example. <mark>Select all that apply.</mark>',
    cues: 'Delusion Types | <mark>Persecutory (Targeted/Poisoned), Grandiose (Special Powers/Wealth), Somatic (Body Rot/Bugs Inside), Reference (TV Talking To Me), Control (Inserted Thoughts)</mark>',
    options: [
      { key: 'A', text: '<mark>Persecutory: "Hospital security installed radiation lasers inside my mattress to kill me."</mark>' },
      { key: 'B', text: '<mark>Grandiose: "I am the secret CEO of the United Nations who invented oxygen yesterday."</mark>' },
      { key: 'C', text: '<mark>Somatic: "My stomach and heart have completely rotted away inside my chest."</mark>' },
      { key: 'D', text: '<mark>Ideas of Reference: "Whenever the ceiling light flickers twice, the president is signaling me to stand up."</mark>' },
      { key: 'E', text: 'Flight of ideas: Seeing terrifying pink snakes crawling on the bedsheets during alcohol withdrawal.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'All 4 delusion types (A–D) match cleanly! Option E describes <mark>visual hallucinations</mark> (alcohol withdrawal/delirium), NOT flight of ideas or a delusion.',
    distractorAudit: {
      A: 'Exact Match: Belief of targeted persecution/harm.',
      B: 'Exact Match: Inflated identity/power.',
      C: 'Exact Match: Fixed false belief about altered/missing body organs.',
      D: 'Exact Match: Neutral external events interpreted as secret personal signals.',
      E: 'Mixed Up Terms: Seeing snakes = visual hallucination, not flight of ideas.'
    },
    masteryRule: 'Delusions = False Fixed Beliefs (Persecutory, Grandiose, Somatic, Reference) ≠ Hallucinations (False Sensory Perceptions)!'
  },
  {
    id: 'mh-ps-24',
    domains: ['mh-psychosis'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>family/patient discharge findings</mark> show safe, realistic progress for a client discharged on <mark>risperidone</mark> for schizophrenia? <mark>Select all that apply.</mark>',
    cues: 'Schizophrenia Discharge Readiness | <mark>Voices Less Intrusive/Dismissible, Zero Harm Commands, Attends Structured Follow-Up, Knows EPS/Metabolic/Relapse Cues</mark>',
    options: [
      { key: 'A', text: '<mark>Client reports auditory voices are softer and uses headphones/coping redirection without obeying unsafe prompts</mark>.' },
      { key: 'B', text: '<mark>Client and family state two early relapse warning signs (insomnia, isolating, returning suspicion) and exact clinic contact plan</mark>.' },
      { key: 'C', text: '<mark>Client demonstrates absence of acute dystonia, akathisia, or self-harm thoughts and attends outpatient appointment schedule</mark>.' },
      { key: 'D', text: 'Client plans to stop risperidone tomorrow because all symptoms vanished in the hospital.' },
      { key: 'E', text: '<mark>Client understands routine weight, fasting blood glucose, and lipid checks at follow-up visits</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Realistic recovery recognizes residual softer voices may linger temporarily while <mark>safety, reality-testing coping skills (music/talking/grounding), family relapse awareness, and metabolic/med follow-up</mark> prevent rehospitalization!',
    distractorAudit: {
      A: 'Realistic Outcome: Reduced distress & safe distraction coping.',
      B: 'Protective Teaching: Prodrome awareness triggers early rescue before crisis.',
      C: 'Safe Baseline: Zero active EPS/suicidality + outpatient follow-up.',
      D: 'Relapse Alert: Stopping medication prematurely guarantees psychotic rebound.',
      E: 'Metabolic Literacy: Proactive diabetes/lipid monitoring.'
    },
    masteryRule: 'Schizophrenia Discharge Success = Coping Skills (Music/Distraction) + Prodrome Plan + Ongoing Meds + Metabolic Labs!'
  },

  // ==================== DOMAIN 41: mh-anxiety-personality (18 Single + 6 SATA = 24 new; +2 existing = 26 total) ====================
  {
    id: 'mh-ap-01',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A client arrives in the ED experiencing a sudden <mark>PANIC ATTACK</mark>: hyperventilating 34/min, chest tightness (cardiac workup negative), trembling, clutching the nurse’s sleeve crying, "<mark>I’m going to die! I’m suffocating right now!</mark>" What is the nurse’s IMMEDIATE priority action?',
    cues: 'Panic-Level Anxiety Rescue | <mark>STAY WITH THE CLIENT + Quiet Low-Stimuli Area + Short Calm Directions ("Breathe Slow With Me") — NEVER Leave Alone or Give Long Complex Explanations!</mark>',
    options: [
      { key: 'A', text: 'Leave the client alone inside a quiet room for 20 minutes to calm down privately.' },
      { key: 'B', text: '<mark>Remain physically WITH the client, move to a quiet low-stimulus setting, use brief calm concrete sentences ("You are safe. Look at me and breathe slowly in... out"), and minimize demands</mark>.' },
      { key: 'C', text: 'Teach a detailed 15-minute physiological lecture about sympathetic catecholamines and CBT worksheets right now.' },
      { key: 'D', text: 'Tell the client firmly, "Nothing is physically wrong—stop hyperventilating immediately!"' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Peplau’s 4 Anxiety Levels cold: <mark>MILD/MODERATE</mark> = best window for <mark>PROBLEM-SOLVING & PATIENT TEACHING</mark> (mild sharpens focus; moderate narrows perceptual field). <mark>SEVERE/PANIC</mark> = cognitive tunnel collapses—client CANNOT process complex sentences or teach-back! Priority in Panic = <mark>STAY WITH CLIENT (never abandon!), calm quiet room, short 3–5 word grounding directives + slow breathing</mark>!',
    distractorAudit: {
      A: 'Abandonment Error: Leaving a panicking client alone escalates terror and dissociation/self-injury.',
      B: 'Correct Panic Protocol: Stay with client + quiet setting + short simple calm breathing guidance.',
      C: 'Wrong Timing: Cognitive processing fails in Panic—save teaching until Mild/Moderate anxiety returns!',
      D: 'Invalidating Shutdown: Commanding a panicked person to "stop" raises shame and hyperventilation.'
    },
    masteryRule: 'Panic Level Anxiety = STAY WITH CLIENT + Short Concrete Calm Directives + Zero Lectures (Save Teaching For Mild/Moderate Only)!'
  },
  {
    id: 'mh-ap-02',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with severe <mark>Obsessive-Compulsive Disorder (OCD)</mark> washes his hands 40 times every morning until cracked and bleeding, making him 2 hours late to therapy. Which approach respects therapeutic anxiety pacing best?',
    cues: 'OCD Compulsion Management | <mark>Allow Time for Rituals Initially (Never Abruptly Ban Rituals!), Protect Skin, Gradually Set Agreed Time Limits & Replace With Coping (Exposure/Response Prevention + SSRI)</mark>',
    options: [
      { key: 'A', text: 'Shut off the bathroom water valve forcibly on day 1 and forbid all handwashing.' },
      { key: 'B', text: '<mark>Allow extra scheduled time early on to complete safe rituals without shaming, gradually collaborate to taper ritual duration/frequency (exposure & response prevention), protect cracked skin, and start SSRI/CBT</mark>.' },
      { key: 'C', text: 'Give him positive praise and extra soap each time he washes for 30 minutes.' },
      { key: 'D', text: 'Cancel all scheduled medications until compulsive washing vanishes.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Compulsions neutralize intolerable obsessive terror! <mark>Abruptly blocking or forbidding an OCD ritual triggers full-blown panic</mark>. Allow structured time upfront, <mark>do NOT reinforce or join the ritual</mark>, gently collaborate to <mark>gradually reduce time/frequency (ERP + high-dose SSRI like fluvoxamine/fluoxetine/sertraline + clomipramine)</mark>, and offer mild emollient lotion for excoriated skin!',
    distractorAudit: {
      A: 'Panic Trigger: Forcibly stopping rituals suddenly floods the patient with overwhelming panic.',
      B: 'Correct Pacing Plan: Structured initial accommodation + gradual limit-setting/ERP + skin protection + SSRI/CBT.',
      C: 'Reinforcement Trap: Rewarding/praising excessive washing locks the compulsion in place.',
      D: 'Anti-Therapeutic: High-dose SSRIs + CBT are first-line biologic/behavioral anchors for OCD.'
    },
    masteryRule: 'OCD Rituals = Never Abruptly Block Day 1 (Causes Panic!) → Build Trust, Allow Early Time, Then Gradually Limit + ERP + SSRI!'
  },
  {
    id: 'mh-ap-03',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A combat veteran with <mark>Post-Traumatic Stress Disorder (PTSD)</mark> suddenly dives beneath a hallway table screaming "Incoming mortar!" when a metal housekeeping cart crashes loudly nearby, drenched in sweat and breathing rapidly. What is the nurse’s IMMEDIATE first action?',
    cues: 'Acute PTSD Flashback Protocol | <mark>Speak Calmly From Front Before Approaching (NEVER Touch Suddenly!), Reassure Safe Present Time/Place, Ground Sensory Reality ("You Are in Hospital Today")</mark>',
    options: [
      { key: 'A', text: 'Grab both shoulders firmly from behind and pull him out from under the table quickly.' },
      { key: 'B', text: '<mark>Announce your presence gently from a visible distance WITHOUT sudden touch, speak calmly in a clear grounding voice stating he is safe in the hospital today, and encourage slow breathing/looking around the room</mark>.' },
      { key: 'C', text: 'Ask detailed questions about the combat explosion right while he is under the table.' },
      { key: 'D', text: 'Lock all unit doors and turn off overhead lights completely.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'During a dissociative <mark>PTSD flashback</mark>, the client’s brain is re-experiencing live combat threat! <mark>Sudden unexpected physical touch from behind triggers automatic defensive combat violence</mark>! Speak calmly from in front, identify yourself, anchor present reality (<mark>"You are in room 3B at St. Jude Hospital—there is no danger, you’re safe"</mark>), and use <mark>5-4-3-2-1 sensory grounding</mark>!',
    distractorAudit: {
      A: 'Assault/Injury Hazard: Grabbing a terrified flashback survivor without warning provokes reflexive combat strike!',
      B: 'Correct Grounding: Calm front verbal announcement + zero sudden touch + present time/place orientation.',
      C: 'Retraumatization Hazard: Probing trauma details mid-flashback deepens dissociation.',
      D: 'Claustrophobic Escalation: Darkness and locked doors intensify entrapment panic.'
    },
    masteryRule: 'PTSD Flashback = NEVER Touch Unannounced! Stay Visible, Calm Voice, Ground Present Safety ("You Are Safe at the Hospital Today")! (Prazosin = Nightmares!)'
  },
  {
    id: 'mh-ap-04',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which medication specifically targets <mark>trauma-related nightmares and hyperarousal sleep awakenings</mark> in PTSD, in contrast to first-line daily SSRIs?',
    cues: 'PTSD Pharmacology Pair | <mark>SSRIs (Sertraline/Paroxetine) = Core PTSD First-Line; PRAZOSIN (Alpha-1 Blocker) = Trauma Nightmares! (Avoid Long-Term Benzos!)</mark>',
    options: [
      { key: 'A', text: '<mark>Prazosin (Minipress — central alpha-1 adrenergic blocker; monitor first-dose orthostatic hypotension at bedtime)</mark>.' },
      { key: 'B', text: 'Chronic high-dose alprazolam monotherapy.' },
      { key: 'C', text: 'Oral haloperidol 10 mg BID.' },
      { key: 'D', text: 'Methylphenidate.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Top tested PTSD pharm rule: <mark>Sertraline/Paroxetine</mark> are FDA first-line maintenance; <mark>PRAZOSIN (alpha-1 blocker)</mark> calms nocturnal CNS noradrenergic spikes to halt <mark>PTSD trauma nightmares</mark> (teach slow rise from bed for <mark>orthostatic hypotension</mark>!). Avoid <mark>chronic benzodiazepines</mark> in PTSD (worsen avoidance, dependence, and depression!).',
    distractorAudit: {
      A: 'Correct PTSD Pearl: Prazosin specifically relieves trauma nightmares (watch bedtime orthostatic drop!).',
      B: 'Contraindicated Chronic Strategy: Benzos worsen long-term PTSD outcomes & addiction risk.',
      C: 'Excessive Risk: Haloperidol causes heavy EPS without targeting alpha-1 trauma nightmares.',
      D: 'Escalates Hyperarousal: Stimulants spike anxiety and insomnia.'
    },
    masteryRule: 'PTSD Meds = SSRIs First-Line + PRAZOSIN (Bedtime Orthostatic Check!) for Nightmares — Avoid Chronic Benzos!'
  },
  {
    id: 'mh-ap-05',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client admitted after superficial wrist cutting declares intensely during morning shift change: "<mark>Nurse Sarah is an angelic saint who saved my life—and the night nurse is a cruel monster who hates everyone!</mark>" When asked why, she sobs about fear of her therapist going on vacation. Which <mark>Cluster B personality disorder and defense mechanism</mark> does this illustrate?',
    cues: 'Borderline Personality Disorder (BPD) | <mark>Splitting (All-Good vs All-Bad Staff) + Intense Fear of Abandonment + Self-Harm + Unstable Identity → DBT + Consistent Team Boundaries</mark>',
    options: [
      { key: 'A', text: '<mark>Borderline Personality Disorder (BPD)</mark> demonstrating <mark>SPLITTING (idealization vs devaluation)</mark> and fear of abandonment.' },
      { key: 'B', text: 'Schizoid Personality Disorder showing indifference to relationships.' },
      { key: 'C', text: 'Obsessive-Compulsive Personality Disorder (OCPD) showing rigid perfectionism.' },
      { key: 'D', text: 'Antisocial Personality Disorder showing lack of remorse over theft.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know Personality Clusters cold! <mark>CLUSTER A (Weird/Eccentric): Paranoid, Schizoid (prefers solitude, cold/detached—doesn’t WANT friends!), Schizotypal (magical thinking/odd dress)</mark>. <mark>CLUSTER B (Wild/Dramatic): BORDERLINE (SPLITTING all-good/bad, abandonment terror, chronic emptiness, self-harm/NSSI → treat with DBT + unified team limits!); ANTISOCIAL (deceit, zero remorse, violates rights, smooth charm—needs strict unyielding rules!); HISTRIONIC (theatrical attention-seeking); NARCISSISTIC (entitlement/grandiosity)</mark>. <mark>CLUSTER C (Worried/Anxious): Avoidant (WANTS friends desperately, terrified of rejection!), Dependent (clingy helplessness), OCPD (rigid rules/lists without ego-dystonic compulsions)</mark>!',
    distractorAudit: {
      A: 'Correct Classic Match: Splitting staff into saints/monsters + abandonment panic + self-harm = Borderline Personality Disorder!',
      B: 'Wrong Cluster: Schizoid prefers zero emotional intimacy quietly.',
      C: 'Wrong Cluster: OCPD focuses on orderliness, rules, and schedules.',
      D: 'Wrong Cluster B Subtype: Antisocial manipulates without remorse to exploit others, rather than splitting out of abandonment panic.'
    },
    masteryRule: 'Borderline PD = Splitting (Saint vs Monster) + Abandonment Panic + Self-Harm → DBT Therapy + Unified Team Huddles to Prevent Staff Splitting!'
  },
  {
    id: 'mh-ap-06',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'What is the MOST effective nursing team strategy when a client with <mark>Borderline Personality Disorder</mark> tries to <mark>split nursing staff</mark> (telling Day RN that Night RN broke unit rules specifically for her)?',
    cues: 'Defusing Staff Splitting | <mark>Frequent Team Communication, Consistent Written Care Plan Across All Shifts, Calm Neutral Redirect Back to Team Policy</mark>',
    options: [
      { key: 'A', text: 'Scold the night nurse openly in front of the client so the client feels protected.' },
      { key: 'B', text: '<mark>Hold consistent cross-shift team huddles, enforce identical clearly stated unit rules across ALL nurses, and calmly validate feelings without granting special exceptions</mark>.' },
      { key: 'C', text: 'Rotate nurses every hour and let each nurse set personal rule exceptions.' },
      { key: 'D', text: 'Ignore non-suicidal superficial cutting completely without nursing assessment.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Splitting fractures care teams whenever nurses bend rules privately! Only <mark>unified, transparent written team limits shared consistently across day/evening/night shifts</mark> + <mark>Dialectical Behavior Therapy (DBT)</mark> skills (mindfulness, distress tolerance, emotion regulation) neutralize splitting and support safe recovery. Always treat wounds matter-of-factly without dramatic emotional reward or anger!',
    distractorAudit: {
      A: 'Splitting Reward Trap: Attacking colleagues validates manipulation and destabilizes unit safety.',
      B: 'Correct Team Strategy: Unified cross-shift consistency + neutral boundary enforcement.',
      C: 'Chaos Trap: Inconsistent rotating personal exceptions supercharge splitting!',
      D: 'Safety Neglect: Every self-harm wound needs calm, matter-of-fact medical assessment and safe check-in.'
    },
    masteryRule: 'Defuse Splitting = Same Rules Every Shift + Frequent Staff Communication + Matter-of-Fact Wound Care (No Dramatic Reward/Anger)!'
  },
  {
    id: 'mh-ap-07',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Compare <mark>Anorexia Nervosa</mark> vs <mark>Bulimia Nervosa</mark> vs <mark>Refeeding Syndrome</mark>: A teen admitted at <mark>68 lb (BMI 13.8 kg/m²)</mark> for severe restricting Anorexia Nervosa begins aggressive high-calorie oral/tube refeeding and 48 hours later develops <mark>muscle weakness, bounding tachycardia, edema, and serum phosphorus 1.4 mg/dL</mark>. Identify this fatal complication!',
    cues: 'Eating Disorder Medical Emergency | <mark>Refeeding Syndrome = Sudden Insulin Surge Shifts PHOSPHORUS (Low!), K+ & Mg++ Intracellularly → Heart Failure / Arrhythmias / Respiratory Arrest</mark>',
    options: [
      { key: 'A', text: 'Expected normal healthy weight gain hydration.' },
      { key: 'B', text: '<mark>REFEEDING SYNDROME (hallmark severe HYPOPHOSPHATEMIA + hypokalemia + hypomagnesemia causing cardiac failure/arrhythmias)</mark> — start nutrition SLOWLY ("start low, go slow") and monitor daily electrolytes/telemetry!' },
      { key: 'C', text: 'Acute bulimia nervosa Russel sign.' },
      { key: 'D', text: 'Hyperphosphatemic renal shutdown requiring low-protein fasting.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Eating Disorders inside out: (1) <mark>ANOREXIA = Critically low BMI (< 18.5), lanugo, amenorrhea, bradycardia/hypotension, cold intolerance, distorted body image</mark>; (2) <mark>BULIMIA = Normal/slightly high BMI + binge/purge cycles, enlarged parotid glands, tooth enamel erosion, Russell sign (knuckle calluses), hypokalemia/alkalosis</mark>! When restarting nutrition in starved anorexia, <mark>insulin drives PHOSPHATE, K+, and Mg++ sharply into cells → REFEEDING SYNDROME (fatal cardiac failure!)</mark> → Check daily <mark>Phosphate, K+, Mg++</mark> & go SLOW!',
    distractorAudit: {
      A: 'Fatal Misread: Bounding HR + edema + Phosphate 1.4 mg/dL = lethal refeeding heart failure!',
      B: 'Correct Diagnosis: Classic Refeeding Syndrome = plummeting Phosphate/K+/Mg++ during rapid carbohydrate reintroduction!',
      C: 'Wrong Condition: Russell sign = knuckle scarring from inducing vomiting in Bulimia.',
      D: 'Opposite Chemistry: Refeeding drops phosphorus sharply (HYPOphosphatemia), NEVER hyperphosphatemia.'
    },
    masteryRule: 'Refeeding Syndrome = Starved Anorexia Fed Too Fast → Insulin Crashes PHOSPHORUS, K+, Mg++ → Cardiac Failure! "Start Low, Go Slow" + Check Daily Phos/K+/Mg++!'
  },
  {
    id: 'mh-ap-08',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>structured inpatient mealtime protocol</mark> prevents secret purging and water-loading falsification in eating-disorder units?',
    cues: 'Eating Disorder Milieu Protocol | <mark>Observed Meals, Supervised Bathroom Access 60–90 Min Post-Meal, Blind Weights Before Breakfast Voiding in Gown Only</mark>',
    options: [
      { key: 'A', text: 'Allow the client to drink 2 liters of water right before daily weight check while dressed in heavy boots.' },
      { key: 'B', text: '<mark>Weigh at same morning time AFTER voiding in a hospital gown only (often facing away/blind weight), observe meals for 30 min, and supervise bathroom access for 60–90 min post-meal</mark>.' },
      { key: 'C', text: 'Argue during meals over every forkful of food and reward purging with extra exercise.' },
      { key: 'D', text: 'Allow unlimited vigorous treadmill running immediately after dinner.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prevent water-loading and hidden weight pockets by weighing <mark>first thing after voiding, in gown only</mark>. Supervise <mark>1–1.5 hours post-meal</mark> (bathrooms locked/monitored) to interrupt post-prandial vomiting/laxative purging, and restrict excessive compulsive exercise until medically cleared!',
    distractorAudit: {
      A: 'Falsified Weight Trap: Water-loading + boots/concealed objects artificially inflate scale weights.',
      B: 'Correct Standard Unit Protocol: Gown after voiding + mealtime neutrality + 60–90 min post-meal bathroom supervision.',
      C: 'Counterproductive: Power struggles at meals escalate refusal; exercise drives weight loss.',
      D: 'Medical Hazard: Vigorous exercise with bradycardia/malnutrition triggers fatal arrhythmia.'
    },
    masteryRule: 'Eating Disorder Milieu = Morning Post-Void Gown Weight + Neutral Meal Support + 60–90 Min Post-Meal Bathroom Supervision!'
  },
  {
    id: 'mh-ap-09',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client suddenly develops <mark>blindness in both eyes right after witnessing her violent partner’s arrest</mark>, yet pupils react normally, she avoids furniture easily while walking, and shows a calm, unconcerned attitude ("<mark>la belle indifférence</mark>") with completely normal ophthalmology/MRI results. Identify this disorder.',
    cues: 'Conversion Disorder (Functional Neurological Symptom) | <mark>Sudden Neuro Loss (Blindness/Paralysis) After Psychological Trauma + Normal Neuro Tests + "La Belle Indifférence"</mark>',
    options: [
      { key: 'A', text: '<mark>Conversion Disorder (Functional Neurological Symptom Disorder)</mark> — unconscious neurologic loss driven by severe stress; avoid confronting/accusing of faking while exploring stressor gently.' },
      { key: 'B', text: 'Malingering for disability lawsuit payout.' },
      { key: 'C', text: 'Illness Anxiety Disorder (hypochondriasis).' },
      { key: 'D', text: 'Factitious Disorder (Munchausen syndrome).' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Distinguish Somatic Trio clearly: (1) <mark>CONVERSION DISORDER</mark> = unconscious sudden sensory/motor deficit (blindness/paralysis/nonepileptic seizure) incompatible with anatomy after trauma + calm indifference (<mark>la belle indifférence</mark>); (2) <mark>ILLNESS ANXIETY DISORDER</mark> = extreme fear of having a serious undiagnosed disease despite minimal symptoms & clear labs; (3) <mark>FACTITIOUS DISORDER</mark> = intentionally faking/inducing illness solely to gain the <mark>sick role/attention</mark>; (4) <mark>MALINGERING</mark> = faking for <mark>external cash/drugs/avoiding jail/work</mark>!',
    distractorAudit: {
      A: 'Correct Classic Match: Trauma-triggered sudden neurologic deficit + normal exam + la belle indifférence = Conversion Disorder!',
      B: 'Wrong Motivation: Malingering requires deliberate external material incentive (cash/jail avoidance).',
      C: 'Wrong Focus: Illness anxiety lacks dramatic acute loss of blindness/paralysis.',
      D: 'Wrong Motivation: Factitious involves deliberate intentional fabrication (e.g., injecting feces/insulin secretly).'
    },
    masteryRule: 'Conversion = Sudden Unconscious Paralysis/Blindness + Normal Tests + La Belle Indifférence | Factitious = Fake For Sick Role | Malingering = Fake For Cash/Drugs!'
  },
  {
    id: 'mh-ap-10',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>Avoidant Personality Disorder</mark> from <mark>Schizoid Personality Disorder</mark> cleanly during psychosocial assessment:',
    cues: 'Avoidant vs Schizoid Differential | <mark>Avoidant = LONELY, CRAVES Intimacy But Terrified of Rejection (Cluster C); Schizoid = PREFERS Solitude, Indifferent to Relationships (Cluster A)</mark>',
    options: [
      { key: 'A', text: '<mark>Clients with Avoidant PD deeply DESIRE friendship/intimacy but stay isolated due to intense fear of rejection/embarrassment; clients with Schizoid PD genuinely prefer total solitude and show emotional indifference to praise or rejection</mark>.' },
      { key: 'B', text: 'Schizoid PD features dramatic attention-seeking and seductive dress.' },
      { key: 'C', text: 'Avoidant PD features heartless criminal manipulation without remorse.' },
      { key: 'D', text: 'Both disorders enjoy crowded leadership speeches and impulsive thrill-seeking.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Classic exam comparison: Both appear socially isolated on the surface, <mark>for completely opposite reasons</mark>! <mark>AVOIDANT (Cluster C — Worried)</mark> aches for acceptance and stays home out of rejection shame. <mark>SCHIZOID (Cluster A — Detached)</mark> neither seeks nor misses close bonds!',
    distractorAudit: {
      A: 'Correct Distinction: Desires connection but terrified (Avoidant) vs indifferent loner (Schizoid).',
      B: 'Wrong Cluster: Theatrical seductive attention-seeking describes Histrionic PD (Cluster B).',
      C: 'Wrong Cluster: Remorseless exploitation describes Antisocial PD (Cluster B).',
      D: 'Opposite Personality Traits: Both avoid crowded leadership.'
    },
    masteryRule: 'Lonely + Desires Friends + Fears Rejection = AVOIDANT PD | Indifferent + Zero Interest in Close Bonds = SCHIZOID PD!'
  },
  {
    id: 'mh-ap-11',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client with severe <mark>spider phobia (arachnophobia)</mark> undergoes <mark>SYSTEMATIC DESENSITIZATION</mark> with a psychiatric therapist. What exact step comes <mark>FIRST</mark> before graded exposure begins?',
    cues: 'Systematic Desensitization Sequence | <mark>Step 1 = Master Relaxation Technique (Deep Breathing/PMR) → Step 2 = Build Fear Hierarchy → Step 3 = Gradual Paired Exposure</mark>',
    options: [
      { key: 'A', text: 'Drop live tarantulas unexpectedly onto the client’s lap during intake.' },
      { key: 'B', text: '<mark>Teach and practice relaxation techniques FIRST (progressive muscle relaxation, guided imagery, slow breathing), then build an anxiety hierarchy from least-to-most feared triggers gradually</mark>.' },
      { key: 'C', text: 'Instruct the client to avoid all outdoor parks permanently.' },
      { key: 'D', text: 'Start daily haloperidol 10 mg orally.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Reciprocal inhibition requires pairing relaxation with gradually rising fear steps—therefore <mark>relaxation training ALWAYS comes FIRST</mark> before ranking fear steps (<mark>cartoon spider → photo → video → glass cage → live proximity</mark>). Dropping live tarantulas suddenly is <mark>flooding</mark> (dangerous shock without consent/relaxation!).',
    distractorAudit: {
      A: 'Unconsented Flooding Error: Sudden intense live exposure is flooding, NOT systematic desensitization!',
      B: 'Correct Sequence: Master relaxation FIRST → fear hierarchy → stepwise graded pairing.',
      C: 'Avoidance Reinforcer: Complete avoidance locks phobia in permanently.',
      D: 'Wrong Drug Class: Antipsychotics don’t treat specific simple phobias.'
    },
    masteryRule: 'Systematic Desensitization Order = 1. Teach Relaxation → 2. Rank Fear Hierarchy → 3. Slow Graded Paired Exposure!'
  },
  {
    id: 'mh-ap-12',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nursing strategy</mark> works best when interacting with an inmate/client who has <mark>Antisocial Personality Disorder</mark> using charm and flattery to bend unit smoking and visitor rules?',
    cues: 'Antisocial PD Management | <mark>Zero Moralizing, Firm Clear Matter-of-Fact Limits + Predictable Immediate Consequences; Do Not Try to Be "Friends"</mark>',
    options: [
      { key: 'A', text: 'Grant minor small rule favors to build buddy-like warmth so he likes you.' },
      { key: 'B', text: '<mark>Set crystal-clear, unyielding matter-of-fact unit rules and logical consequences consistently without anger, lecturing, or bargaining</mark>.' },
      { key: 'C', text: 'Give an emotional 30-minute empathy lecture about how bad people feel when lied to.' },
      { key: 'D', text: 'Delegate unit supply keys to him to test trustworthiness.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Antisocial PD exploits flattery, pity, and inconsistency! Never grant tiny "just-this-once" exemptions (classic boundary erosion trap!) and never moralize (lack of remorse ignores empathy lectures!). State clear rules + natural consequences neutrally and stick to them 100%!',
    distractorAudit: {
      A: 'Manipulation Escalation Trap: Granting tiny favors turns quickly into staff blackmail and unit boundary collapse.',
      B: 'Correct Protocol: Clear, calm, non-negotiable rules + consistent consequences.',
      C: 'Ineffective Approach: Lecturing on guilt fails in clients lacking empathy/remorse.',
      D: 'Major Security Violation: Never hand authority/keys to inpatient clients.'
    },
    masteryRule: 'Antisocial PD = Charm + Manipulation + Zero Remorse → Neutral Firm Consistent Limits & Immediate Consequences (Never Grant "Just Once" Favors)!'
  },
  {
    id: 'mh-ap-13',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A client arrives in urgent care stating she feels strangely <mark>disconnected looking down at her own hands as if living inside a foggy dream movie</mark>, yet knows clearly it is only a feeling and reality-testing remains intact. What dissociative phenomenon is this?',
    cues: 'Dissociation Spectrum | <mark>Depersonalization (Detached From Self/Body) vs Derealization (Surroundings Unreal/Dreamy) — Reality Testing INTACT!</mark>',
    options: [
      { key: 'A', text: '<mark>Depersonalization (feeling detached as an outside observer of one’s body/mind with reality testing intact)</mark>.' },
      { key: 'B', text: 'Dissociative identity disorder switch.' },
      { key: 'C', text: 'Somatic delusion of dead organs.' },
      { key: 'D', text: 'Wernicke encephalopathy.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Depersonalization</mark> = "I feel detached from MY own body/mind like a robot or outside viewer." <mark>Derealization</mark> = "The ROOM/WORLD around me looks foggy/flat/cardboard." Crucially, <mark>reality testing stays INTACT</mark> ("I know my body is real—it just FEELS strange"), separating it from psychosis!',
    distractorAudit: {
      A: 'Correct Term: Out-of-body detached self-perception with intact reality testing = Depersonalization.',
      B: 'Wrong Disorder: DID involves ≥ 2 distinct memory-gapped identity states.',
      C: 'Psychotic Delusion: Somatic delusions lack intact reality testing ("my organs literally turned to ash").',
      D: 'Alcohol Thiamine Emergency: Confusion + ataxia + nystagmus/ophthalmoplegia.'
    },
    masteryRule: 'Depersonalization = Detached From SELF | Derealization = Unreal Dreamy WORLD (Both Keep Reality Testing Intact!)'
  },
  {
    id: 'mh-ap-14',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A client diagnosed with <mark>Generalized Anxiety Disorder (GAD)</mark> and prior alcohol-use disorder needs a <mark>non-habit-forming daily maintenance medication</mark> that causes zero sedation, zero dependency, and zero alcohol-potentiation overdose. Which drug matches?',
    cues: 'Non-Habit Anxiolytic | <mark>BUSPIRONE (BuSpar) — Take Consistently Daily (Takes 2–4 Weeks; NO Acute PRN Panic Relief!)</mark>',
    options: [
      { key: 'A', text: 'Alprazolam (Xanax) 2 mg QID.' },
      { key: 'B', text: '<mark>Buspirone (BuSpar) — explain it must be taken scheduled DAILY and takes 2–4 weeks for full effect (never works PRN for sudden panic!)</mark>.' },
      { key: 'C', text: 'Phenobarbital.' },
      { key: 'D', text: 'Zolpidem.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know <mark>BUSPIRONE</mark> inside out: (1) Zero addiction/withdrawal/respiratory sedation → ideal for GAD with substance-use history! (2) <mark>Takes 2–4 weeks of daily dosing</mark>—teach patients <mark>NOT to expect immediate PRN panic relief</mark>! (3) Avoid <mark>grapefruit juice</mark> (spikes buspirone levels)! Also SSRIs/SNRIs (escitalopram/venlafaxine) are first-line chronic GAD/Panic therapies alongside Buspirone.',
    distractorAudit: {
      A: 'Addiction/Cross-Tolerance Hazard: Alprazolam is high-potency benzodiazepine dangerous in alcohol misuse history.',
      B: 'Correct Choice & Teaching: Non-habit buspirone taken daily takes 2–4 weeks (never PRN!).',
      C: 'Barbiturate Hazard: Heavy addiction & lethal respiratory depression with alcohol.',
      D: 'Hypnotic Sedative: Sleep-only Z-drug, not non-habit daytime GAD therapy.'
    },
    masteryRule: 'Buspirone = Non-Habit Chronic GAD Drug → MUST Take Daily for 2–4 Weeks (Zero Immediate PRN Relief + Avoid Grapefruit Juice)!'
  },
  {
    id: 'mh-ap-15',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>benzodiazepine safety statement</mark> by a client prescribed short-term <mark>lorazepam (Ativan)</mark> for acute panic bridges requires immediate nurse correction?',
    cues: 'Benzodiazepine Safety Law | <mark>Short-Term Bridge Only, NEVER Stop Abruptly (Seizures!), ZERO Alcohol/Opioids (Respiratory Arrest), Avoid Driving</mark>',
    options: [
      { key: 'A', text: '"I will avoid ALL alcohol and opioid pain medicines while taking lorazepam."' },
      { key: 'B', text: '<mark>"After taking lorazepam daily for 3 months, I can throw the rest away and stop cold turkey whenever I feel calm."</mark>' },
      { key: 'C', text: '"I won’t drive or operate machinery until I know how drowsy this dose makes me."' },
      { key: 'D', text: '"I am starting daily escitalopram and CBT so I can taper safely off lorazepam soon."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Stopping chronic daily benzodiazepines abruptly precipitates <mark>autonomic storm, severe rebound anxiety, tremor, hallucinations, and potentially FATAL GRAND MAL SEIZURES</mark>! Always taper gradually under prescriber supervision. Antidote for acute benzo overdose = <mark>FLUMAZENIL</mark> (caution: triggers seizures in chronic tolerant/co-ingestion TCA users!).',
    distractorAudit: {
      A: 'Safe: Prevents synergistic CNS/respiratory depression.',
      B: 'Fatal Seizure Trap: Abrupt withdrawal after chronic daily benzodiazepine use triggers life-threatening status epilepticus!',
      C: 'Safe: Prevents motor accidents from sedation/ataxia.',
      D: 'Safe: Proper long-term SSRI + CBT transition strategy.'
    },
    masteryRule: 'Benzodiazepines = Short-Term Only + ZERO Alcohol/Opioids + NEVER Stop Abruptly (Withdrawal Seizures!) | Overdose Antidote = Flumazenil!'
  },
  {
    id: 'mh-ap-16',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Distinguish <mark>Obsessive-Compulsive DISORDER (OCD)</mark> from <mark>Obsessive-Compulsive PERSONALITY DISORDER (OCPD)</mark>:',
    cues: 'OCD vs OCPD | <mark>OCD = Distressing Unwanted Intrusive Obsessions + Rituals (Ego-Dystonic — Wants Relief!); OCPD = Rigid Perfectionism/Control ("I’m Right, Everyone Else Is Sloppy!" — Ego-Syntonic!)</mark>',
    options: [
      { key: 'A', text: '<mark>OCD involves distressing, unwanted intrusive obsessions & compulsions the client wishes would stop (ego-dystonic); OCPD involves chronic rigid perfectionism, list-making, and over-control the client views as totally proper (ego-syntonic)</mark>.' },
      { key: 'B', text: 'OCPD involves checking stove burners 50 times due to panic over house fires; OCD never involves rituals.' },
      { key: 'C', text: 'Both conditions cause hallucinations and waxy flexibility.' },
      { key: 'D', text: 'OCD responds primarily to lithium toxicity.' }
    ],
    correctKeys: ['A'],
    pathoRationale: '<mark>Ego-dystonic vs Ego-syntonic</mark> nails this question in 2 seconds! <mark>OCD</mark> clients feel tortured by unwanted thoughts ("Why can’t I stop counting switches?") and seek help. <mark>OCPD</mark> clients believe their rigid schedules, hoarding of useless work receipts, and micromanaging ARE superior standards ("If everyone followed my rules, things wouldn’t break!")!',
    distractorAudit: {
      A: 'Correct Distinction: Ego-dystonic unwanted rituals (OCD) vs ego-syntonic rigid perfectionism (OCPD).',
      B: 'Reversed Definition: Repetitive fear-driven stove checking is classic OCD.',
      C: 'Wrong Psychopathology: Neither involves psychosis or catatonia.',
      D: 'Wrong Therapy: SSRIs + ERP treat OCD.'
    },
    masteryRule: 'OCD = Unwanted Torturing Obsessions/Rituals (Ego-Dystonic) | OCPD = Stubborn Righteous Perfectionism/Control (Ego-Syntonic)!'
  },
  {
    id: 'mh-ap-17',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which <mark>anorexia nervosa medical lab or vital sign</mark> demands IMMEDIATE inpatient medical telemetry rather than outpatient counseling?',
    cues: 'Anorexia Inpatient Medical Criteria | <mark>Severe Bradycardia (< 40–50 bpm), Hypotension/Orthostatic Syncope, Hypothermia (< 36°C), Critical Hypokalemia (< 3.0) or Arrhythmias</mark>',
    options: [
      { key: 'A', text: 'Heart rate 72/min, BP 114/72, potassium 4.0 mEq/L, mild fear of bread.' },
      { key: 'B', text: '<mark>Resting heart rate 38/min, BP 78/46 mmHg, oral temp 35.4°C (95.7°F), and serum potassium 2.6 mEq/L</mark>.' },
      { key: 'C', text: 'Dry skin on hands and mild constipation with normal electrolytes.' },
      { key: 'D', text: 'Verbalizing frustration over eating 1,600 kcal/day with normal vitals.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Anorexia nervosa carries the <mark>highest mortality rate of all psychiatric illnesses</mark>—primarily from sudden <mark>cardiac arrest</mark> secondary to starving myocardial atrophy + severe <mark>bradycardia (< 40–45 bpm), hypotension, hypothermia, and hypokalemia (< 3.0)</mark>!',
    distractorAudit: {
      A: 'Physiologically Stable: Outpatient care safe.',
      B: 'Correct Critical Emergency: HR 38 + BP 78/46 + Hypothermia + K+ 2.6 = imminent cardiac arrest!',
      C: 'Low Acute Lethality: Non-emergent findings.',
      D: 'Expected Attitude: Resistance is routine; vitals determine acuity.'
    },
    masteryRule: 'Anorexia Hospitalize STAT = HR < 40–45 bpm, BP < 80/50 (Orthostatic), Temp < 36°C, K+ < 3.0 mEq/L, or Syncope!'
  },
  {
    id: 'mh-ap-18',
    domains: ['mh-anxiety-personality'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which behavioral milestone demonstrates genuine clinical improvement in a client with <mark>Borderline Personality Disorder</mark> completing <mark>Dialectical Behavior Therapy (DBT)</mark>?',
    cues: 'DBT Success Criteria in BPD | <mark>Uses Distress Tolerance/Mindfulness (e.g., Ice Cube/Breathing) Before Acting, Communicates Needs Verbally Without Cutting or Staff Splitting</mark>',
    options: [
      { key: 'A', text: 'Praising the day therapist excessively while refusing to speak to evening nurses.' },
      { key: 'B', text: '<mark>Identifies mounting abandonment frustration early, applies DBT distress-tolerance skills (paced breathing / holding ice), and asks verbally to meet without self-harming</mark>.' },
      { key: 'C', text: 'Demands immediate discharge because one crisis resolved.' },
      { key: 'D', text: 'Hides razors inside shoes "just in case weekend gets hard."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'DBT core pillars (<mark>Mindfulness, Distress Tolerance, Emotion Regulation, Interpersonal Effectiveness</mark>) directly interrupt impulsive self-harm and splitting by letting the client tolerate emotional distress safely and ask clearly for needs!',
    distractorAudit: {
      A: 'Continued Splitting: Unchanged staff polarization.',
      B: 'Correct Recovery Milestone: Active distress-tolerance substitution & verbal need-asking replace self-harm!',
      C: 'Impulsive Flight: Classic abandonment avoidance rather than resolution.',
      D: 'Active Safety Threat: Concealing sharps requires immediate confiscation & safety update.'
    },
    masteryRule: 'DBT Outcome = Recognizes Trigger Early + Uses Healthy Distress Tolerance + Expresses Needs Verbally Without Self-Harm!'
  },
  {
    id: 'mh-ap-19',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which physical cues help the nurse spot concealed <mark>BULIMIA NERVOSA (binge-purge type)</mark> in a client presenting at a normal body weight? <mark>Select all that apply.</mark>',
    cues: 'Bulimia Physical Hallmarks | <mark>Russell Sign (Calloused Knuckles), Parotid Gland Hypertrophy ("Chipmunk Cheeks"), Dental Enamel Erosion, Hypokalemia & Metabolic Alkalosis</mark>',
    options: [
      { key: 'A', text: '<mark>Calluses or healed bite abrasions across the knuckles/dorsum of fingers (Russell sign from triggering gag reflex)</mark>.' },
      { key: 'B', text: '<mark>Bilateral painless parotid salivary gland enlargement ("chipmunk-like" facial fullness)</mark>.' },
      { key: 'C', text: '<mark>Lingual tooth enamel erosion from repeated gastric acid exposure</mark>.' },
      { key: 'D', text: '<mark>Hypokalemia (K+ 2.8 mEq/L) and hypochloremic metabolic ALKALOSIS</mark>.' },
      { key: 'E', text: 'Fine downy lanugo body hair with BMI 13.5 kg/m².' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Most bulimia patients remain at <mark>normal or slightly above-normal BMI</mark>—physical exam cues (<mark>Russell sign, parotid swelling, tooth enamel erosion, subconjunctival hemorrhage, low K+ + metabolic alkalosis from vomiting</mark>) give away the secret! Note: severe <mark>laxative abuse</mark> flips acid-base to metabolic <mark>ACIDOSIS</mark>. Lanugo + BMI 13.5 = restricting Anorexia.',
    distractorAudit: {
      A: 'Bulimia Classic: Russell sign knuckle calluses.',
      B: 'Bulimia Classic: Compensatory salivary gland hypertrophy.',
      C: 'Bulimia Classic: Gastric acid strips posterior dental enamel.',
      D: 'Bulimia Chemistry: Vomiting gastric HCl + volume contraction causes hypokalemic metabolic alkalosis!',
      E: 'Anorexia Classic: Severe starvation BMI + insulating lanugo hair.'
    },
    masteryRule: 'Bulimia Clues = Normal BMI + Russell Sign (Knuckles) + Puffy Parotids + Tooth Erosion + Low K+ & Metabolic ALKALOSIS!'
  },
  {
    id: 'mh-ap-20',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which actions are <mark>APPROPRIATE during a patient’s acute PANIC ATTACK</mark>? <mark>Select all that apply.</mark>',
    cues: 'Panic Nursing Interventions | <mark>Stay With Client, Quiet Area, Simple Calm Sentences, Paced Belly Breathing, Avoid Demands/Crowds</mark>',
    options: [
      { key: 'A', text: '<mark>Stay continuously with the client to guarantee safety until panic subsides</mark>.' },
      { key: 'B', text: '<mark>Guide to a quiet, low-stimulation environment away from crowds or alarms</mark>.' },
      { key: 'C', text: '<mark>Use calm, brief, concrete directives ("Breathe slowly in through your nose with me")</mark>.' },
      { key: 'D', text: 'Require the client to read and sign a 4-page psychoeducation booklet immediately.' },
      { key: 'E', text: '<mark>Rule out acute medical emergencies first if symptoms occur for the first time (e.g., ECG/SpO2 for chest pain/dyspnea)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Remember medical rule-out: First-time "panic" chest pain/SOB always verifies normal SpO2/ECG (PE/ACS/thyroid storm/asthma mimic panic!). Once safe, <mark>never abandon, lower stimuli, use short concrete calm guidance</mark>—save teaching for Mild/Moderate levels!',
    distractorAudit: {
      A: 'Correct: Presence anchors terror.',
      B: 'Correct: Cuts sensory overload.',
      C: 'Correct: Simple cues penetrate severe perceptual narrowing.',
      D: 'Wrong Level: Reading 4 pages is impossible during cognitive tunnel of panic.',
      E: 'Correct Medical Vigilance: Rule out hypoxia/MI/PE before labeling symptoms benign panic.'
    },
    masteryRule: 'Panic Checklist = Rule Out Medical Causes (First Episode!) + Stay Present + Quiet Space + Short Calm Breathing Prompts!'
  },
  {
    id: 'mh-ap-21',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>symptom clusters belong to POST-TRAUMATIC STRESS DISORDER (PTSD)</mark> persisting > 1 month after life-threatening trauma? <mark>Select all that apply.</mark>',
    cues: 'PTSD 4 Core Symptom Clusters | <mark>Intrusion (Flashbacks/Nightmares), Avoidance, Negative Mood/Cognition (Guilt/Detachment), Hyperarousal (Startle/Insomnia/Hypervigilance)</mark>',
    options: [
      { key: 'A', text: '<mark>Intrusive dissociative flashbacks and distressing trauma nightmares</mark>.' },
      { key: 'B', text: '<mark>Active avoidance of highways, crowds, sirens, or conversations linked to the trauma</mark>.' },
      { key: 'C', text: '<mark>Persistent hypervigilance, exaggerated startle response, irritability, and insomnia</mark>.' },
      { key: 'D', text: '<mark>Survivor’s guilt, emotional numbing, and detachment from loved ones</mark>.' },
      { key: 'E', text: 'Rapid pressured flight of ideas with 5-day shopping sprees and zero fatigue.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the timeline: symptoms lasting <mark>3 days to 1 month</mark> post-trauma = <mark>Acute Stress Disorder</mark>; persisting <mark>> 1 month</mark> = <mark>PTSD</mark> across Intrusion, Avoidance, Negative Cognitions/Mood, and Hyperarousal! Option E describes mania.',
    distractorAudit: {
      A: 'Intrusion Cluster: Re-experiencing flashbacks/nightmares.',
      B: 'Avoidance Cluster: Trigger avoidance.',
      C: 'Hyperarousal Cluster: Startle + hypervigilance + sleep disruption.',
      D: 'Negative Mood/Cognition Cluster: Survivor’s guilt & emotional numbing.',
      E: 'Mania Trap: Grandiose energized spending belongs to Bipolar I mania.'
    },
    masteryRule: 'Post-Trauma Timeline: 3 Days–1 Mo = Acute Stress Disorder | > 1 Mo = PTSD (Intrusion, Avoidance, Negative Mood, Hyperarousal)!'
  },
  {
    id: 'mh-ap-22',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which diagnostic pairings cleanly match <mark>Personality Disorder traits</mark> to their exact Cluster & name? <mark>Select all that apply.</mark>',
    cues: 'Personality Disorder Cluster Match | <mark>Cluster A (Paranoid/Schizoid/Schizotypal) | Cluster B (Borderline/Antisocial/Histrionic/Narcissistic) | Cluster C (Avoidant/Dependent/OCPD)</mark>',
    options: [
      { key: 'A', text: '<mark>Cluster A Schizotypal: Magical thinking, bizarre superstitious beliefs, and odd eccentric speech/dress without full schizophrenia</mark>.' },
      { key: 'B', text: '<mark>Cluster B Narcissistic: Grandiose sense of entitlement, hypersensitivity to criticism, and lack of empathy while demanding admiration</mark>.' },
      { key: 'C', text: '<mark>Cluster B Histrionic: Center-of-attention theatrical drama, shallow rapidly shifting emotions, and provocative appearance</mark>.' },
      { key: 'D', text: '<mark>Cluster C Dependent: Extreme submissive clinging inability to make basic daily decisions without excessive reassurance from caregivers</mark>.' },
      { key: 'E', text: 'Cluster A Paranoid: Repeatedly cutting wrists after therapist cancellation to avoid abandonment.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Clean summary across A–D! Option E (wrist cutting out of abandonment terror) belongs classically to <mark>Cluster B Borderline PD</mark>, NOT Cluster A Paranoid PD.',
    distractorAudit: {
      A: 'Correct Cluster A Match: Eccentric magical thinking = Schizotypal.',
      B: 'Correct Cluster B Match: Entitlement + fragile ego needing admiration = Narcissistic.',
      C: 'Correct Cluster B Match: Theatrical dramatic attention-seeking = Histrionic.',
      D: 'Correct Cluster C Match: Clingy indecisive helplessness = Dependent.',
      E: 'Wrong Cluster: Abandonment self-harm = Borderline PD (Cluster B).'
    },
    masteryRule: 'Clusters: A = Weird (Paranoid/Schizoid/Schizotypal) | B = Wild (Borderline/Antisocial/Histrionic/Narcissistic) | C = Worried (Avoidant/Dependent/OCPD)!'
  },
  {
    id: 'mh-ap-23',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which cues alert the inpatient nurse to <mark>REFEEDING SYNDROME</mark> within the first 72 hours of feeding a severely malnourished Anorexia Nervosa client? <mark>Select all that apply.</mark>',
    cues: 'Refeeding Syndrome Monitoring | <mark>Plummeting Phosphorus (Primary Marker!), Low Potassium, Low Magnesium, Fluid Overload Edema, Arrhythmias/Weakness</mark>',
    options: [
      { key: 'A', text: '<mark>Sharp drop in serum PHOSPHORUS (< 2.0 mg/dL)</mark>.' },
      { key: 'B', text: '<mark>Sudden hypokalemia (K+ < 3.2 mEq/L) and hypomagnesemia (Mg++ < 1.4 mg/dL)</mark>.' },
      { key: 'C', text: '<mark>New peripheral edema, bibasilar lung crackles, and tachycardia (fluid overload / heart strain)</mark>.' },
      { key: 'D', text: '<mark>Marked muscle weakness, confusion, and ECG premature ventricular contractions (PVCs)</mark>.' },
      { key: 'E', text: 'Serum phosphorus rising steadily to 5.8 mg/dL alongside stable HR 68/min.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'When carbohydrates hit starved tissue, rapid insulin surge pumps glucose + <mark>Phosphorus, K+, and Mg++</mark> into cells while promoting sodium/water retention → <mark>hypophosphatemia + hypokalemia + hypomagnesemia + acute CHF pulmonary edema + arrhythmias</mark>! Check daily BMP/Mg/Phos + telemetry!',
    distractorAudit: {
      A: 'Hallmark Alert: Hypophosphatemia is the primary biochemical signature of refeeding syndrome.',
      B: 'Classic Electrolyte Crash: K+ and Mg++ plunge simultaneously with phosphate.',
      C: 'Cardiovascular Overload: Na+/water retention + weakened starved myocardium trigger acute CHF.',
      D: 'Neuromuscular/Cardiac Danger: ATP/electrolyte depletion causes respiratory weakness & PVCs.',
      E: 'Opposite Shift: High phosphorus does NOT signal refeeding syndrome.'
    },
    masteryRule: 'Refeeding Red Flags = Low Phos + Low K+ + Low Mg++ + New Crackles/Edema + PVCs → Slow Calories & Replace Electrolytes STAT!'
  },
  {
    id: 'mh-ap-24',
    domains: ['mh-anxiety-personality'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>medications and therapies are evidence-based FIRST-LINE treatments</mark> for Anxiety, OCD, or PTSD? <mark>Select all that apply.</mark>',
    cues: 'First-Line Anxiety/OCD/PTSD Matrix | <mark>SSRIs (All 3!), SNRIs (GAD/PTSD), Buspirone (GAD), ERP/CBT (OCD/Phobia/PTSD), Prazosin (PTSD Nightmares), Hydroxyzine/Propranolol (Situational)</mark>',
    options: [
      { key: 'A', text: '<mark>SSRIs (e.g., sertraline, fluoxetine, escitalopram) as long-term first-line pharmacology for GAD, Panic, OCD, and PTSD</mark>.' },
      { key: 'B', text: '<mark>Cognitive Behavioral Therapy (CBT) and Exposure & Response Prevention (ERP) for OCD and phobias</mark>.' },
      { key: 'C', text: '<mark>Propranolol (beta-blocker) 30–60 minutes before specific performance/stage anxiety</mark>.' },
      { key: 'D', text: '<mark>Prazosin at bedtime specifically for PTSD trauma nightmares</mark>.' },
      { key: 'E', text: 'Long-term high-dose haloperidol monotherapy for generalized worry.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know the full anxiolytic match-ups: <mark>SSRIs/SNRIs + CBT</mark> anchor chronic anxiety/OCD/PTSD; <mark>Buspirone</mark> handles non-habit GAD; <mark>Propranolol</mark> blocks shaky hands/racing HR in stage fright (hold in asthma!); <mark>Prazosin</mark> stops PTSD nightmares!',
    distractorAudit: {
      A: 'First-Line Standard: SSRIs treat panic, GAD, OCD (higher doses!), and PTSD.',
      B: 'Gold-Standard Therapy: CBT + ERP directly rewire avoidance loops.',
      C: 'Targeted Pearl: Propranolol blocks beta-1 tachycardia/tremor in performance anxiety.',
      D: 'Targeted Pearl: Prazosin silences nocturnal trauma nightmares.',
      E: 'Inappropriate Drug: Haloperidol risks TD/NMS and is NOT anxiety therapy.'
    },
    masteryRule: 'Anxiety Pharm Cheat Sheet: Chronic = SSRI/SNRI | Non-Habit GAD = Buspirone | Stage Fright = Propranolol | PTSD Nightmares = Prazosin!'
  }
];
