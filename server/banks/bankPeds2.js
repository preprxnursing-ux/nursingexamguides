// Pediatrics Part 2 & Cumulative OB/Peds Question Bank
// Zero AI/medical disclaimers. Mandatory <mark> clinical cues + 4-part Distractor Audit.

export const BANK_PEDS_2 = [
  // ==================== DOMAIN 36: peds-gi-renal-neuro (24 Single + 6 SATA = 30 new; +3 existing = 33 total) ====================
  {
    id: 'pd-gn-01',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 4-week-old male infant presents with progressive <mark>non-bilious PROJECTILE vomiting immediately after EVERY feeding</mark>, remains furiously <mark>hungry right after vomiting</mark>, shows <mark>visible left-to-right peristaltic waves</mark>, and has a palpable <mark>olive-shaped mass in the right upper quadrant (RUQ)</mark>. Which acid-base imbalance and surgical condition do these cues confirm?',
    cues: 'Hypertrophic Pyloric Stenosis | <mark>Non-Bilious Projectile Vomiting + RUQ Olive Mass → Hypokalemic Hypochloremic Metabolic ALKALOSIS</mark>',
    options: [
      { key: 'A', text: '<mark>Hypertrophic pyloric stenosis</mark> causing <mark>hypochloremic, hypokalemic metabolic ALKALOSIS</mark> from repeated loss of gastric HCl without bile.' },
      { key: 'B', text: 'Intussusception causing hyperkalemic metabolic acidosis.' },
      { key: 'C', text: 'Hirschsprung disease causing toxic biliary vomiting.' },
      { key: 'D', text: 'Necrotizing enterocolitis from cow’s milk allergy.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Hypertrophy of the pyloric sphincter blocks gastric emptying BEFORE the duodenum (so vomit is <mark>NEVER bile-stained</mark>!). Losing huge amounts of gastric <mark>H+ and Cl- acid</mark> drives <mark>metabolic ALKALOSIS + hypokalemia + hypochloremia</mark>. Hydrate and correct electrolytes BEFORE pyloromyotomy!',
    distractorAudit: {
      A: 'Correct Diagnosis & Chemistry: Non-bilious projectile vomiting + hungry infant + RUQ olive = classic pyloric stenosis → metabolic alkalosis.',
      B: 'Wrong Condition: Intussusception strikes 3–36 months with colicky knees-to-chest pain and currant-jelly stools.',
      C: 'Wrong GI Location: Hirschsprung causes failure to pass meconium < 48 hr and ribbon-like stools.',
      D: 'Wrong Age & Pathology: NEC occurs mainly in premature neonates with abdominal distension and pneumatosis intestinalis.'
    },
    masteryRule: 'Pyloric Stenosis = Hungry Projectiles + RUQ Olive + NON-Bilious + Metabolic ALKALOSIS! Fix Hydration/K+/Cl- BEFORE Surgery!'
  },
  {
    id: 'pd-gn-02',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A 9-month-old infant with <mark>sudden inconsolable crying spells drawing knees tightly to the chest</mark> followed by lethargic periods passes a <mark>dark red mucoid "currant jelly" stool</mark>. Two hours after admission awaiting pneumatic air enema reduction, the nurse inspects the diaper and finds a <mark>LARGE NORMAL BROWN STOOL</mark> with calm playful behavior. What is the nurse’s priority action?',
    cues: 'Intussusception Spontaneous Reduction | <mark>Currant Jelly Stool + Sausage Mass → Report Normal Brown Stool Immediately Before Enema</mark>',
    options: [
      { key: 'A', text: 'Insert a glycerin suppository to clear remaining clots.' },
      { key: 'B', text: '<mark>Hold oral fluids, notify the provider/radiologist IMMEDIATELY that a normal brown stool passed, and prepare for clinical reassessment</mark> (spontaneous reduction may have occurred).' },
      { key: 'C', text: 'Administer loperamide orally to stop bowel motility.' },
      { key: 'D', text: 'Tell the parents the infant had simple viral gastroenteritis and discharge home.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Telescoping of the bowel (intussusception) produces ischemia + blood/mucus (<mark>currant-jelly stool</mark>) and a <mark>RUQ sausage-shaped mass</mark>. Passing a <mark>normal brown stool</mark> signals the telescoped bowel may have <mark>spontaneously reduced</mark>, altering the need for hydrostatic/pneumatic enema!',
    distractorAudit: {
      A: 'Contraindicated Bowel Irritation: Never insert rectal suppositories in acute obstruction/ischemia workup.',
      B: 'Correct Priority Action: Report normal brown stool STAT—provider must confirm whether reduction already occurred before fluoroscopy/air enema.',
      C: 'Contraindicated Drug: Antimotility agents worsen obstruction and risk toxic megacolon/perforation.',
      D: 'Unsafe Discharge: Requires medical/ultrasound confirmation that intussusception fully resolved without recurrence.'
    },
    masteryRule: 'Intussusception = Knees-to-Chest Colic + Sausage Mass + Currant-Jelly Stool! Normal Brown Stool = May Have Reduced—Call MD STAT!'
  },
  {
    id: 'pd-gn-03',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A full-term newborn fails to pass <mark>meconium within 48 hours of birth</mark>, develops marked <mark>abdominal distension and bilious vomiting</mark>, and passes explosive watery <mark>foul-smelling ribbon-like stools</mark> after digital rectal exam. Sudden <mark>fever 102.6°F (39.2°C), lethargy, and explosive bloody diarrhea</mark> follow. What acute emergency must the nurse suspect?',
    cues: 'Hirschsprung Enterocolitis Emergency | <mark>No Meconium < 48 hr + Fever + Explosive Diarrhea = Toxic Enterocolitis</mark>',
    options: [
      { key: 'A', text: '<mark>Hirschsprung-associated enterocolitis (bowel perforation/sepsis emergency)</mark> requiring NPO, IV fluids/antibiotics, and immediate surgical notification.' },
      { key: 'B', text: 'Benign breastmilk jaundice requiring phototherapy only.' },
      { key: 'C', text: 'Expected stool transition after first colostrum feeds.' },
      { key: 'D', text: 'Celiac disease gluten intolerance.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Absence of enteric ganglion cells (Hirschsprung aganglionic megacolon) stalls distal peristalsis (<mark>no meconium < 48 hr</mark>; <mark>ribbon-like stools</mark>). Stagnant fecal bacteria trigger fatal <mark>Hirschsprung enterocolitis</mark> marked by <mark>fever, abdominal distension, and explosive foul/bloody diarrhea</mark>. AVOID rectal temperatures/enemas that risk perforating necrotic colon!',
    distractorAudit: {
      A: 'Correct Emergency Recognition: Fever + distension + explosive foul diarrhea in Hirschsprung = life-threatening enterocolitis!',
      B: 'Unrelated Assessment: Bilious emesis + delayed meconium + shock diarrhea are intestinal emergencies, not jaundice.',
      C: 'Dangerous Minimization: Full-term infants MUST pass meconium by 24–48 hr.',
      D: 'Wrong Age & Timing: Celiac triggers around 6–12+ months ONLY after introducing dietary gluten (wheat/rye/barley).'
    },
    masteryRule: 'Hirschsprung = No Meconium < 48 Hr + Ribbon Stools! Fever + Explosive Diarrhea = Enterocolitis Emergency (NO Rectal Temps)!'
  },
  {
    id: 'pd-gn-04',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'Shortly after birth, a term newborn develops <mark>excessive frothy white oral secretions ("blowing bubbles")</mark>. During the first formula attempt, the infant immediately exhibits the <mark>"3 C’s": Coughing, Choking, and Cyanosis</mark>. What is the nurse’s IMMEDIATE first action?',
    cues: 'Esophageal Atresia / Tracheoesophageal Fistula | <mark>Frothy Bubbles + 3 C’s on First Feed = STOP Feed STAT, Elevate HOB 30°, Gentle Suction</mark>',
    options: [
      { key: 'A', text: 'Burp the infant vigorously and switch to glucose water to test swallowing again.' },
      { key: 'B', text: '<mark>STOP ALL oral feeding immediately (NPO), suction frothy secretions from mouth/pharynx, elevate head of bed 30–45°, and maintain airway</mark>.' },
      { key: 'C', text: 'Place the infant flat supine to ease abdominal gas.' },
      { key: 'D', text: 'Attempt blind forceful nasogastric tube insertion past firm resistance.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Blind esophageal pouch (<mark>esophageal atresia</mark>) plus fistula to trachea (<mark>TEF</mark>) causes frothy pooling secretions and immediate aspiration (<mark>coughing, choking, cyanosis</mark>) with first feed! <mark>STOP feeding (strict NPO)</mark>, <mark>HOB 30–45°</mark> (reduces gastric acid reflux up lower fistula into lungs!), gentle pouch suction, IV fluids, surgical repair!',
    distractorAudit: {
      A: 'Aspiration Hazard: Glucose water still floods the trachea through the TEF!',
      B: 'Correct Airway Priority: Strict NPO + HOB up + gentle suction prevents fatal chemical aspiration pneumonia.',
      C: 'Reflux Hazard: Flat supine lets acidic stomach juice reflux straight up a distal fistula into the bronchi!',
      D: 'Perforation Hazard: Coiled NG tube at 10–12 cm confirms atresia on X-ray; forcing against resistance perforates the blind pouch!'
    },
    masteryRule: 'TEF/EA = Frothy Bubbles + 3 C’s (Cough, Choke, Cyanosis) on First Feed! Immediate Action = NPO + Suction + Elevate HOB 30°!'
  },
  {
    id: 'pd-gn-05',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An infant returns from <mark>surgical CLEFT LIP repair (cheiloplasty)</mark>. Which nursing intervention is CRITICAL to protect the fresh suture line (<mark>Logan bow / lip incision</mark>)?',
    cues: 'Post-Op Cleft Lip Repair | <mark>Supine or Side-Lying (NEVER Prone!), Elbow Restraints, Haberman/Syringe-Tip Feeding</mark>',
    options: [
      { key: 'A', text: 'Place the infant PRONE on the abdomen so secretions drain outward.' },
      { key: 'B', text: '<mark>Position on BACK or SIDE only (never prone), apply padded elbow restraints, prevent crying/sucking on pacifiers, and clean suture line gently with saline</mark>.' },
      { key: 'C', text: 'Give a firm standard nipple pacifier to soothe post-op crying.' },
      { key: 'D', text: 'Use stiff oral suction catheters vigorously along the upper lip.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prevent tension or rubbing on delicate lip sutures: <mark>NEVER prone</mark> after cleft LIP repair (rubs face into mattress—contrast with cleft PALATE where side/prone can drain blood while avoiding mouth straws/utensils!). Apply <mark>elbow restraints</mark> (remove briefly one arm at a time for skin/ROM checks!), avoid standard nipples/pacifiers, soothe immediately to avoid crying strain!',
    distractorAudit: {
      A: 'Dehiscence Hazard: Prone positioning after cleft LIP repair rubs the fresh lip incision right against bed linens!',
      B: 'Correct Post-Op Care: Back/side positioning + elbow restraints + gentle syringe/Haberman feeding protects the suture line.',
      C: 'Suture Disruption: Pacifier sucking stretches and tears the repaired orbicularis oris muscle.',
      D: 'Trauma Hazard: Hard suction tips/tongue blades inside the mouth destroy lip/palate suture lines!'
    },
    masteryRule: 'Cleft LIP Post-Op = Supine/Side (NO Prone!), NO Pacifiers/Straws, Elbow Restraints! Cleft PALATE = Avoid Hard Utensils/Straws/Cups!'
  },
  {
    id: 'pd-gn-06',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A 2-year-old toddler diagnosed with <mark>CELIAC DISEASE (gluten-sensitive enteropathy)</mark> presents with foul steatorrhea, muscle wasting, and irritability. Which <mark>lunch tray selection by the parents</mark> shows SAFE understanding of a lifelong gluten-free diet?',
    cues: 'Celiac Disease Gluten-Free Diet | <mark>Avoid BROW (Barley, Rye, Oats*, Wheat) — Safe = Corn, Rice, Potatoes, Quinoa</mark>',
    options: [
      { key: 'A', text: 'Whole-wheat pasta with breaded chicken nuggets.' },
      { key: 'B', text: '<mark>Grilled plain chicken breast, steamed white rice, fresh apple slices, and corn tortilla chips</mark>.' },
      { key: 'C', text: 'Barley vegetable soup with rye crackers.' },
      { key: 'D', text: 'Oatmeal cookies with malt-flavored milk.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Autoimmune villous atrophy is triggered by gluten proteins in <mark>BROW = Barley, Rye, Oats (unless certified gluten-free), Wheat</mark>. Also watch hidden gluten in hot dogs, soy sauce, malt, breaded meats, and Play-Doh! <mark>Rice, corn, potato, soy, tapioca, plain meats, fruits, and vegetables</mark> are safe!',
    distractorAudit: {
      A: 'Gluten Trap: Whole-wheat pasta and breading both contain high wheat gluten!',
      B: 'Correct Gluten-Free Menu: Plain chicken + rice + apple + 100% corn chips contain zero BROW proteins.',
      C: 'Gluten Trap: Barley and rye both contain toxic gluten!',
      D: 'Gluten Trap: Malt = barley derivative, and regular oats are heavily cross-contaminated with wheat.'
    },
    masteryRule: 'Celiac Rule = BAN "BROW" (Barley, Rye, Oats, Wheat + Malt)! Feed Rice, Corn, Potatoes, Quinoa, Plain Meat/Fruit/Veg!'
  },
  {
    id: 'pd-gn-07',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 10-year-old child admitted with <mark>RLQ abdominal pain (McBurney point), low-grade fever, and rebound tenderness</mark> for suspected acute appendicitis suddenly calls out: "<mark>Hey, my belly pain completely stopped right now!</mark>" Twenty minutes later, <mark>HR jumps to 132/min and abdominal guarding worsens</mark>. What just happened?',
    cues: 'Ruptured Appendix Emergency | <mark>Sudden Pain Relief Followed by Tachycardia/Rigid Board-Like Abdomen = Perforation/Peritonitis</mark>',
    options: [
      { key: 'A', text: 'The appendicitis resolved with hydration; give an ice pack and clear liquids.' },
      { key: 'B', text: '<mark>The appendix perforated/ruptured (temporarily relieving intraluminal tension before peritonitis sets in)</mark> — notify the surgeon STAT, keep NPO, and prep IV antibiotics/emergent surgery!' },
      { key: 'C', text: 'Give a warm heating pad and tap-water enema to speed recovery.' },
      { key: 'D', text: 'Administer scheduled laxatives to empty the cecum.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sudden mysterious <mark>cessation of RLQ pain</mark> in acute appendicitis is the textbook board trap signaling <mark>APPENDIX RUPTURE/PERFORATION</mark> (pressure drops briefly right before infectious fecal peritonitis triggers tachycardia, rising fever, and board-like rigidity)! <mark>NEVER apply heat or give enemas/laxatives</mark> in suspected appendicitis!',
    distractorAudit: {
      A: 'Fatal Misinterpretation: Sudden pain relief + rising tachycardia = rupture, NOT resolution!',
      B: 'Correct Surgical Alert: Notify surgeon STAT for perforation/peritonitis management + broad-spectrum IV antibiotics.',
      C: 'Perforation Accelerant: Heat vasodilates and accelerates suppurative rupture; enemas force perforated fecal spill!',
      D: 'Contraindicated Bowel Stimulant: Laxatives increase intraluminal pressure and worsen fecal contamination.'
    },
    masteryRule: 'Appendicitis Trap = Sudden Pain Relief = RUPTURE/PERFORATION! NEVER Heat, NEVER Enemas/Laxatives, NEVER Deep Repeated Palpation!'
  },
  {
    id: 'pd-gn-08',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 10-month-old infant with severe <mark>rotavirus diarrhea and moderate dehydration</mark> (dry mucous membranes, sunken fontanel, irritability, 7% weight loss) arrives in the pediatric ED with stable perfusion. Which initial <mark>rehydration strategy</mark> matches evidence-based pediatric priority?',
    cues: 'Pediatric Moderate Dehydration | <mark>Oral Rehydration Solution (Pedialyte) Small Frequent Sips; NEVER Plain Water, Juice, or Soda</mark>',
    options: [
      { key: 'A', text: 'Large glasses of apple juice and chicken broth to replace glucose and salt fast.' },
      { key: 'B', text: '<mark>Small, frequent doses (e.g., 5–10 mL every 5 minutes via syringe/spoon) of commercial Oral Rehydration Solution (ORS)</mark>.' },
      { key: 'C', text: 'Plain sterile water bottle refills between loose stools.' },
      { key: 'D', text: 'Immediate high-dose potassium chloride IV push without checking urine output.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Mild-to-moderate dehydration in alert infants is best treated by <mark>small frequent sips/syringe feeds of commercial ORS</mark> (balanced Na+/glucose cotransport without triggering emesis). <mark>Apple juice, cola, sports drinks, and plain water</mark> have dangerous osmolarity/low sodium (risking hyponatremia or worsening osmotic diarrhea!). Severe shock gets <mark>20 mL/kg 0.9% NS IV bolus</mark>—and NEVER add IV K+ until urine output is confirmed!',
    distractorAudit: {
      A: 'Osmotic Diarrhea Trap: Apple juice & soda are hyperosmolar high-sugar fluids that drag MORE water into the bowel; broth has excessive sodium without glucose balance.',
      B: 'Correct Oral Rehydration: Small frequent ORS doses utilize sodium-glucose cotransport safely without provoking vomiting.',
      C: 'Water Intoxication Risk: Plain water lacks electrolytes and causes dangerous infant hyponatremia/seizures!',
      D: 'Fatal K+ Bolus Error: IV potassium is NEVER pushed and NEVER infused before confirming kidney perfusion (voiding)!'
    },
    masteryRule: 'Peds Mild-Mod Dehydration = Small Frequent ORS (NO Plain Water/Juice/Soda)! Severe Shock = 20 mL/kg ISOTONIC 0.9% NS + Verify Void Before K+!'
  },
  {
    id: 'pd-gn-09',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 5-year-old boy presents with <mark>severe generalized periorbital and scrotal edema (anasarca), weight gain of 4 kg in 1 week, frothy dark urine with 4+ PROTEINURIA, serum albumin 1.6 g/dL, and hyperlipidemia</mark>. His blood pressure is normal (94/58 mmHg) and urine shows zero gross blood. Which condition and primary medication apply?',
    cues: 'Nephrotic Syndrome Profile | <mark>Massive 4+ Proteinuria + Hypoalbuminemia + Generalized Edema + Hyperlipidemia → Corticosteroids (Prednisone)</mark>',
    options: [
      { key: 'A', text: '<mark>Minimal-change nephrotic syndrome</mark> treated primarily with <mark>oral corticosteroids (prednisone)</mark>, daily morning weights, and skin/infection protection.' },
      { key: 'B', text: 'Acute post-streptococcal glomerulonephritis needing antihypertensives for severe hematuria.' },
      { key: 'C', text: 'Hemolytic uremic syndrome needing immediate platelet transfusion.' },
      { key: 'D', text: 'Acute pyelonephritis requiring high-dose IV aminoglycosides.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Distinguish the Big Two Peds Renal exams: <mark>NEPHROTIC SYNDROME = Massive 3–4+ PROTEINURIA + Low Albumin + Massive Edema + Hyperlipidemia + Normal BP</mark> (glomerular basement membrane leaks protein → drops oncotic pressure → third-spaces fluid!). First-line drug = <mark>Prednisone</mark> (watch infection & taper slowly!). Contrast <mark>PSGN = Gross tea-colored HEMATURIA + Hypertension + Periorbital Edema + Recent Strep (elevated ASO titer)</mark>!',
    distractorAudit: {
      A: 'Correct Match: Heavy proteinuria + low albumin + hyperlipidemia + anasarca + normotension = textbook nephrotic syndrome → steroids!',
      B: 'Contrast Confusion: PSGN has smoky/tea HEMATURIA, HYPERTENSION, oliguria, and modest protein—NOT massive 4+ proteinuria/hyperlipidemia.',
      C: 'Wrong Triad: HUS features hemolytic anemia + thrombocytopenia + acute kidney injury after bloody E. coli diarrhea.',
      D: 'Wrong Clinical Picture: Pyelonephritis causes high fever, CVA tenderness, dysuria, and WBC casts.'
    },
    masteryRule: 'Nephrotic vs PSGN: NEPHROTIC = Heavy 4+ PROTEIN + Low Albumin + Lipid High + Anasarca → PREDNISONE! PSGN = Tea-Blood HEMATURIA + HIGH BP + Post-Strep!'
  },
  {
    id: 'pd-gn-10',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Two weeks after untreated streptococcal pharyngitis, a 7-year-old girl wakes with <mark>puffy eyes (periorbital edema), smoky tea-colored urine (+RBC casts), oliguria, headache, and BP 142/94 mmHg</mark>. What is the nurse’s PRIORITY safety focus for <mark>Acute Post-Streptococcal Glomerulonephritis (PSGN)</mark>?',
    cues: 'Acute Glomerulonephritis (PSGN) | <mark>Tea-Colored Hematuria + Oliguria + BP 142/94 + Headache = Hypertensive Encephalopathy / Fluid Overload</mark>',
    options: [
      { key: 'A', text: 'Push unlimited free fluids and high-sodium broth to flush RBC casts.' },
      { key: 'B', text: '<mark>Strict Q4H blood pressure & neuro checks (hypertensive encephalopathy risk), daily weights, I&O monitoring, and fluid/sodium restriction</mark>.' },
      { key: 'C', text: 'Start high-dose oral corticosteroids for 6 weeks.' },
      { key: 'D', text: 'Place on full dietary potassium supplementation.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Immune complexes clog glomeruli after Group A strep → <mark>oliguria + sodium/water retention → DANGEROUS HYPERTENSION</mark> (causing headache, vision changes, seizures = hypertensive encephalopathy!). Priority = <mark>neuro/BP checks, antihypertensives (hydralazine/nifedipine), diuretics, fluid/sodium restriction</mark> (and K+ restriction while oliguric!).',
    distractorAudit: {
      A: 'Pulmonary Edema Hazard: Pushing fluids & salt in oliguric hypertensive PSGN triggers heart failure and hypertensive seizures!',
      B: 'Correct Priority Safety: Monitor BP/neuro closely (seizure/encephalopathy guard) + daily weights/I&O + Na+/fluid control.',
      C: 'Wrong Protocol: Steroids are for Nephrotic syndrome, NOT post-infectious PSGN.',
      D: 'Hyperkalemia Hazard: Oliguric renal dysfunction retains potassium → restrict high-K+ foods!'
    },
    masteryRule: 'PSGN Alert = Post-Strep (ASO+) + Tea Hematuria + Oliguria + HIGH BP! Watch BP/Neuro/Seizures & Restrict Salt/Fluid/K+!'
  },
  {
    id: 'pd-gn-11',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 3-year-old child is admitted with a firm, painless <mark>unilateral abdominal flank mass</mark> noticed during bathing, mild hematuria, and slight hypertension—suspected <mark>WILMS TUMOR (nephroblastoma)</mark>. What is the SINGLE MOST CRITICAL bedside sign to post at the head of the crib?',
    cues: 'Wilms Tumor (Nephroblastoma) | <mark>DO NOT PALPATE ABDOMEN — Risk of Capsule Rupture & Malignant Tumor Seeding</mark>',
    options: [
      { key: 'A', text: 'Check abdominal girth with deep bimanual palpation every shift.' },
      { key: 'B', text: '<mark>Post an eye-level sign: "DO NOT PALPATE ABDOMEN" and handle the child gently during bathing/positioning</mark>.' },
      { key: 'C', text: 'Obtain a rectal core temperature every 2 hours.' },
      { key: 'D', text: 'Perform daily warm abdominal massage to ease flank swelling.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Wilms tumor is an encapsulated malignant renal tumor in children; <mark>ANY abdominal palpation or blunt pressure can rupture the fragile renal capsule</mark>, spilling malignant cells straight into the peritoneal cavity and bloodstream (metastatic seeding)! Handle gently until nephrectomy!',
    distractorAudit: {
      A: 'Fatal Rupture Error: Never deeply palpate an enlarged flank mass in suspected Wilms tumor!',
      B: 'Correct Safety Mandate: "DO NOT PALPATE ABDOMEN" sign protects the encapsulated tumor prior to surgical resection.',
      C: 'Unrelated Care: Rectal temps don’t protect the renal tumor and pose mucosal irritation risk during chemo prep.',
      D: 'Rupture Hazard: Abdominal massage causes direct mechanical rupture of the tumor capsule!'
    },
    masteryRule: 'Wilms Tumor Golden Rule: Painless Flank Mass → Post "DO NOT PALPATE ABDOMEN" Sign Immediately!'
  },
  {
    id: 'pd-gn-12',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'One week after eating <mark>undercooked fast-food hamburger meat</mark> and experiencing bloody diarrhea, a 4-year-old develops <mark>pale lethargy, petechiae, hemoglobin 7.1 g/dL, platelets 28,000/mm³, fragmented RBCs (schistocytes), and rising BUN/creatinine with oliguria</mark>. Which condition does the nurse recognize?',
    cues: 'Hemolytic Uremic Syndrome (HUS) | <mark>E. coli O157:H7 Triad = Hemolytic Anemia + Thrombocytopenia + Acute Kidney Injury</mark>',
    options: [
      { key: 'A', text: '<mark>Hemolytic Uremic Syndrome (HUS)</mark> triggered by Shiga-toxin-producing <em>E. coli</em> O157:H7 causing microvascular platelet consumption and renal injury.' },
      { key: 'B', text: 'Simple iron-deficiency anemia from milk overconsumption.' },
      { key: 'C', text: 'Henoch-Schönlein purpura without renal impact.' },
      { key: 'D', text: 'Acute appendicitis requiring emergency laparotomy.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Know the <mark>HUS Triad: Microangiopathic Hemolytic Anemia + Thrombocytopenia + Acute Kidney Injury</mark>, typically following bloody diarrhea from <mark>E. coli O157:H7</mark> (undercooked ground beef, unpasteurized apple cider/milk). Watch fluid balance, antihypertensives, PRBCs if severely symptomatic, and possible <mark>temporary dialysis</mark>. Do NOT treat bloody <em>E. coli</em> diarrhea with antibiotics or antidiarrheals (increases toxin release!).',
    distractorAudit: {
      A: 'Correct Diagnosis: Post-beef bloody diarrhea → hemolysis + low platelets + AKI = classic HUS.',
      B: 'Incomplete Explanation: Iron deficiency never causes thrombocytopenia (28k), petechiae, schistocytes, or acute renal failure.',
      C: 'Wrong Lab Pattern: HSP (IgA vasculitis) has palpable purpura on buttocks/legs and NORMAL/high platelets, not thrombocytopenia!',
      D: 'Wrong Clinical Picture: Does not fit triad of hemolytic anemia, petechiae, and AKI.'
    },
    masteryRule: 'HUS Triad = Hemolytic Anemia + Thrombocytopenia (Petechiae) + Acute Kidney Injury after Undercooked Beef (E. coli)!'
  },
  {
    id: 'pd-gn-13',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 6-year-old boy arrives in the ED with <mark>high fever 103.5°F (39.7°C), photophobia, nuchal rigidity, positive Kernig/Brudzinski signs, and scattered non-blanching petechiae</mark> on the trunk. What are the nurse’s IMMEDIATE back-to-back priorities?',
    cues: 'Acute Bacterial Meningitis (Meningococcemia) | <mark>Droplet Isolation Immediately + Blood Cultures/LP + Stat Broad-Spectrum IV Antibiotics</mark>',
    options: [
      { key: 'A', text: 'Wait 4 hours in the waiting room until viral PCR returns before isolating.' },
      { key: 'B', text: '<mark>Place on DROPLET ISOLATION immediately (until 24 hr after effective antibiotics), obtain blood cultures/prep for lumbar puncture, and give STAT broad-spectrum IV antibiotics (e.g., ceftriaxone/vancomycin)</mark>.' },
      { key: 'C', text: 'Place bright overhead lights on and keep the room noisy to check responsiveness.' },
      { key: 'D', text: 'Perform lumbar puncture BEFORE giving mannitol in a child with unequal blown pupils and bradycardia.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Non-blanching petechiae + meningeal signs = lethal <mark>Neisseria meningitidis meningitis</mark>! <mark>DROPLET precautions immediately</mark> (for at least first 24 hours of antibiotic therapy), STAT blood cultures, lumbar puncture (ONLY if no severe increased ICP/herniation signs!), and <mark>NEVER delay IV antibiotics</mark>. Keep room <mark>dim, quiet, minimal stimuli</mark> (seizure precautions)!',
    distractorAudit: {
      A: 'Transmission Hazard: Droplet exposure infects staff/patients rapidly if unisolated.',
      B: 'Correct Priority Bundle: Immediate Droplet isolation + cultures/LP (if safe) + rapid IV antibiotics saves brain & life.',
      C: 'Seizure Trigger: Meningitis causes severe photophobia/irritability—bright lights & noise precipitate seizures!',
      D: 'Herniation Hazard: If signs of severe ICP (blown pupil, bradycardia) exist, DO NOT do LP first (risks fatal brainstem herniation!).'
    },
    masteryRule: 'Bacterial Meningitis = DROPLET Isolation ≥ 24 hr Post-Abx + Dim/Quiet Seizure Room + STAT IV Antibiotics!'
  },
  {
    id: 'pd-gn-14',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 5-month-old infant with a <mark>ventriculoperitoneal (VP) shunt</mark> for hydrocephalus is brought to the clinic with <mark>high-pitched shrill crying, vomiting, bulging anterior fontanel, widened cranial sutures, and "setting-sun" eyes</mark>. Which late emergency signs indicate impending brainstem herniation (<mark>Cushing triad</mark>)?',
    cues: 'VP Shunt Malfunction / Infant Increased ICP | <mark>High-Pitched Cry + Bulging Fontanel + Sunset Eyes → Late Cushing Triad = Bradycardia + Wide Pulse Pressure + Irregular Respirations</mark>',
    options: [
      { key: 'A', text: 'Tachycardia 160/min, narrowed pulse pressure, and sunken fontanel.' },
      { key: 'B', text: '<mark>Bradycardia, widening pulse pressure (rising systolic BP with falling diastolic), and irregular Cheyne-Stokes/apneic respirations</mark>.' },
      { key: 'C', text: 'Hypotension with pink warm skin and brisk deep tendon reflexes.' },
      { key: 'D', text: 'Soft flat anterior fontanel with playful cooing.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Infant early ICP signs = <mark>high-pitched cry, irritability, bulging fontanel, increasing head circumference, distended scalp veins, sunset eyes</mark>. Late life-threatening herniation signs = <mark>CUSHING TRIAD: Bradycardia + Hypertension with WIDENING Pulse Pressure + Irregular Respirations</mark>! Keep HOB elevated ~30°, head midline, notify neurosurgery STAT!',
    distractorAudit: {
      A: 'Shock/Dehydration Pattern: Tachycardia + narrow pulse pressure + sunken fontanel signal hypovolemic shock, the exact OPPOSITE of Cushing triad!',
      B: 'Correct Cushing Triad: Bradycardia + Wide Pulse Pressure + Irregular Respirations = late herniation emergency!',
      C: 'Wrong Hemodynamics: Increased ICP triggers reflex systolic HYPERTENSION + bradycardia to maintain cerebral perfusion pressure.',
      D: 'Normal Infant Sign: Flat fontanel while calm/upright is reassuring.'
    },
    masteryRule: 'VP Shunt Blocked = High Cry + Bulging Fontanel + Sunset Eyes! Late Cushing Triad = BRADYCARDIA + WIDE Pulse Pressure + Irregular Breathing!'
  },
  {
    id: 'pd-gn-15',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A newborn delivered with an exposed <mark>lumbar MYELOMENINGOCELE (open spina bifida sac)</mark> awaits surgical closure in the NICU. Which triad of immediate <mark>pre-operative nursing interventions</mark> prevents sac rupture, infection, and anaphylaxis?',
    cues: 'Myelomeningocele Pre-Op Care | <mark>Prone Position + Sterile Moist Normal Saline Dressing + STRICT LATEX-FREE Precautions</mark>',
    options: [
      { key: 'A', text: 'Supine on abdomen-up pillow, dry gauze over the sac, and powdered latex gloves.' },
      { key: 'B', text: '<mark>Place PRONE with hips slightly flexed/abducted, cover the sac with a sterile WARM MOIST normal-saline dressing (prevent drying/rupture), and enforce strict LATEX-FREE precautions</mark>.' },
      { key: 'C', text: 'Apply firm tight diaper over the lumbar lesion to absorb CSF leakage.' },
      { key: 'D', text: 'Apply povidone-iodine ointment directly onto the exposed spinal neural tissue.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Three absolute NCLEX/HESI rules for newborn <mark>myelomeningocele</mark>: (1) <mark>PRONE</mark> (or side-lying with head turned to feed, zero pressure on sac!), (2) <mark>Sterile MOIST warm 0.9% NS dressing</mark> (never dry out or crack the fragile neural sac!), (3) <mark>STRICT LATEX-FREE environment</mark> (high genetic/exposure risk of life-threatening latex anaphylaxis in spina bifida)! Also keep diaper open BELOW lesion to stop stool contamination!',
    distractorAudit: {
      A: 'Multiple Fatal Errors: Supine crushes the neural sac; dry gauze sticks/tears tissue; latex gloves trigger spina bifida latex allergy!',
      B: 'Correct Triad: Prone + sterile moist saline dressing + 100% latex-free care.',
      C: 'Contamination/Compression Hazard: Wrapping a tight diaper across the lumbar sac crushes neural tissue and rubs stool into CSF!',
      D: 'Neurotoxic Error: Alcohol/iodine solutions chemically injure exposed spinal meninges.'
    },
    masteryRule: 'Myelomeningocele Triad = PRONE (Diaper Below!) + Sterile MOIST Saline Dressing + Strict LATEX-FREE Environment!'
  },
  {
    id: 'pd-gn-16',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A father asks what over-the-counter fever reducer to give his 8-year-old son recovering from <mark>varicella (chickenpox) and influenza A</mark> with fever 101.8°F (38.8°C). Which parent statement indicates a <mark>DANGEROUS complication risk (Reye syndrome)</mark>?',
    cues: 'Reye Syndrome Prevention | <mark>NEVER Give Aspirin / Salicylates (Including Pepto-Bismol!) to Children Recovering From Viral Illness</mark>',
    options: [
      { key: 'A', text: '"I will dose weight-based children’s acetaminophen every 4 to 6 hours if uncomfortable."' },
      { key: 'B', text: '<mark>"I gave him two chewable low-dose ASPIRIN tablets and bismuth subsalicylate (Pepto-Bismol) for nausea."</mark>' },
      { key: 'C', text: '"I am keeping him cool in light cotton pajamas and encouraging ice pops."' },
      { key: 'D', text: '"I will use weight-based ibuprofen every 6 hours with food if he is ≥ 6 months old."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Giving <mark>aspirin or ANY salicylate product (such as Pepto-Bismol = bismuth subsalicylate!)</mark> during viral infections (varicella, influenza) precipitates <mark>REYE SYNDROME</mark> — rapid <mark>hepatic encephalopathy (elevated ammonia/AST/ALT), vomiting, lethargy → cerebral edema/seizures/coma</mark>! Use acetaminophen or ibuprofen (if ≥ 6 months & hydrated)!',
    distractorAudit: {
      A: 'Safe Choice: Weight-based acetaminophen is safe during viral fevers (within max daily limits).',
      B: 'Reye Syndrome Hazard: Both chewable aspirin AND Pepto-Bismol contain salicylates — STRICTLY forbidden in viral illness in children/teens!',
      C: 'Safe Comfort Measure: Light clothing & oral hydration support fever recovery.',
      D: 'Safe Choice: Weight-based ibuprofen is safe for hydrated children ≥ 6 months old.'
    },
    masteryRule: 'Viral Fever in Kids/Teens = ZERO ASPIRIN & ZERO Pepto-Bismol (Salicylates) → Prevents Reye Syndrome (Liver Failure + Encephalopathy)!'
  },
  {
    id: 'pd-gn-17',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'An 18-month-old toddler is brought to the ED after a 2-minute generalized <mark>simple FEBRILE SEIZURE</mark> during a spike to 103.8°F (39.9°C) with an acute ear infection. Now awake, alert, and playing comfortably, the parents panic: "<mark>Will my baby get brain damage or lifelong epilepsy?</mark>" How should the nurse respond?',
    cues: 'Simple Febrile Seizure Counseling | <mark>Occurs 6 Mo–5 Yr with Rapid Temp Rise; Typically Benign, No Brain Damage, Antipyretics Do Not Always Prevent</mark>',
    options: [
      { key: 'A', text: '"Yes, lifelong phenytoin is required immediately because febrile seizures cause severe intellectual disability."' },
      { key: 'B', text: '<mark>"Simple febrile seizures under 15 minutes in children 6 months to 5 years are frightening to watch, but they do NOT cause brain damage or lifelong epilepsy; keep safe on side if another occurs and treat the underlying ear infection."</mark>' },
      { key: 'C', text: '"Put the child in an ice-water bath whenever fever crosses 100.4°F."' },
      { key: 'D', text: '"Hold the child’s jaw open with a padded tongue blade if shaking restarts."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Simple febrile seizures (< 15 min, generalized, once in 24 hr, ages <mark>6 months–5 years</mark>) are triggered by the <mark>rapid rate of temperature rise</mark>. Teach parents calmly: <mark>benign prognosis (no brain damage), side-lying safety, time the seizure, call EMS if > 5 minutes</mark>. Never use ice baths/alcohol rubs (shivering raises metabolic demand!) and never put objects in the mouth!',
    distractorAudit: {
      A: 'False Alarmist Misinformation: Daily chronic anticonvulsants are NOT started for simple febrile seizures.',
      B: 'Correct Evidence-Based Teaching: Reassures parents accurately while teaching seizure safety & 5-minute EMS rule.',
      C: 'Harmful Cooling Error: Ice baths cause violent shivering, vasoconstriction, and hypothermia!',
      D: 'Dental/Airway Trauma Error: NEVER force anything between clenched teeth during a seizure.'
    },
    masteryRule: 'Simple Febrile Seizure (6 mo–5 yr, < 15 min) = Benign Prognosis (No Brain Damage) + Side-Lying Airway + Time It (Call 911 > 5 min) + NO Ice Baths!'
  },
  {
    id: 'pd-gn-18',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'During a developmental screening, a 4-year-old boy struggles to stand from a sitting position on the floor—he <mark>walks his hands progressively up his shins, knees, and thighs</mark> to push his trunk upright, and displays <mark>pseudohypertrophy (enlarged firm calves)</mark>. Which genetic disorder does this <mark>Gower sign</mark> identify?',
    cues: 'Duchenne Muscular Dystrophy | <mark>Gower Sign (Climbing Hands Up Thighs) + Calf Pseudohypertrophy = X-Linked Progressive Muscle Degeneration</mark>',
    options: [
      { key: 'A', text: '<mark>Duchenne muscular dystrophy (DMD)</mark> — X-linked recessive dystrophin deficiency causing progressive pelvic/thigh muscle weakness.' },
      { key: 'B', text: 'Juvenile idiopathic arthritis causing joint stiffness.' },
      { key: 'C', text: 'Legg-Calvé-Perthes disease causing hip pain only.' },
      { key: 'D', text: 'Acute bacterial osteomyelitis.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'Classic <mark>Gower sign</mark> (using arms to "walk up" the legs from squatting) occurs in <mark>Duchenne muscular dystrophy (DMD)</mark> due to severe proximal pelvic/hip weakness (X-linked recessive—boys!). Notice enlarged calves packed with fat/fibrous tissue (<mark>pseudohypertrophy</mark>) and markedly elevated serum <mark>creatine kinase (CK)</mark>. Priority long-term monitoring: <mark>cardiopulmonary failure</mark>!',
    distractorAudit: {
      A: 'Correct Classic Sign: Gower sign + calf pseudohypertrophy in a young boy = Duchenne muscular dystrophy.',
      B: 'Wrong Pattern: JIA produces warm swollen joints and morning stiffness without Gower calf hypertrophy.',
      C: 'Wrong Pathology: Avascular femoral head necrosis produces limp and limited hip abduction/internal rotation.',
      D: 'Acute Infection: Osteomyelitis causes localized bone pain, fever, and refusal to bear weight acutely.'
    },
    masteryRule: 'Gower Sign (Climbs Up Own Legs) + Big Firm Calves in Boy = Duchenne Muscular Dystrophy (Watch Heart & Lungs Long-Term)!'
  },
  {
    id: 'pd-gn-19',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 3-year-old child is actively having a <mark>generalized tonic-clonic seizure lasting 6 minutes (status epilepticus)</mark> despite O2 mask placement. IV access is already patent. What is the nurse’s PRIORITY medication intervention?',
    cues: 'Pediatric Status Epilepticus | <mark>Seizure ≥ 5 Min = First-Line IV/IN/Rectal Benzodiazepine (Lorazepam / Diazepam / Midazolam)</mark>',
    options: [
      { key: 'A', text: 'Wait until the 15-minute mark to see if it breaks spontaneously.' },
      { key: 'B', text: '<mark>Administer prescribed first-line benzodiazepine STAT (IV lorazepam or midazolam; or rectal diazepam/IN midazolam if no IV) while suctioning/supporting airway</mark>.' },
      { key: 'C', text: 'Administer oral levetiracetam liquid into the cheek pouch while seizing.' },
      { key: 'D', text: 'Apply 4-point wrist/ankle restraints so limbs do not hit bedrails.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Any seizure lasting <mark>≥ 5 minutes</mark> is treated operationally as <mark>STATUS EPILEPTICUS</mark>! Rapid hypoxia and neuronal injury follow if not terminated immediately with a <mark>fast-acting benzodiazepine (IV lorazepam, IV/IM/IN midazolam, or rectal diazepam)</mark>, followed by second-line fosphenytoin/levetiracetam if refractory.',
    distractorAudit: {
      A: 'Brain Hypoxia Hazard: 15 minutes causes permanent hypoxic brain damage & acidosis!',
      B: 'Correct Emergent Order: Benzodiazepine STAT at ≥ 5 minutes + side-lying airway + pad rails.',
      C: 'Aspiration Hazard: NEVER administer anything by mouth during active seizure or post-ictal lethargy!',
      D: 'Fracture Hazard: Restraining convulsing limbs fractures bones and causes rhabdomyolysis—pad rails instead!'
    },
    masteryRule: 'Status Epilepticus = Seizure ≥ 5 Min → Benzodiazepine STAT (Lorazepam IV / Midazolam IN / Diazepam PR) + Side-Lying Airway!'
  },
  {
    id: 'pd-gn-20',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>bladder/hygiene teaching statement</mark> prevents recurrent urinary tract infections (<mark>UTIs / vesicoureteral reflux complications</mark>) in a 6-year-old girl?',
    cues: 'Pediatric UTI Prevention | <mark>Wipe Front-to-Back, Cotton Underwear, Void Every 2–3 Hr, Avoid Bubble Baths</mark>',
    options: [
      { key: 'A', text: '"Enjoy warm scented bubble baths every night before bedtime."' },
      { key: 'B', text: '<mark>"Always wipe front-to-back after toileting, wear breathable cotton underwear, void completely every 2–3 hours (never hold urine), and avoid bubble baths."</mark>' },
      { key: 'C', text: '"Stop the 10-day oral antibiotic prescription as soon as burning stops on day 3."' },
      { key: 'D', text: '"Limit water intake during school hours so she needs fewer restroom breaks."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Short female urethra puts girls at high risk of ascending <em>E. coli</em> UTIs; untreated upper pyelonephritis causes permanent renal scarring! Prevent via <mark>front-to-back wiping, cotton underwear, zero irritating bubble baths, frequent complete voiding ("double void" if VUR), generous hydration, and finishing ALL antibiotics</mark>.',
    distractorAudit: {
      A: 'Urethral Irritant: Soapy bubble baths inflame the meatus and promote dysuria/UTI!',
      B: 'Correct Prevention Bundle: Addresses bacterial transfer (front-to-back), stasis (void Q2–3H), moisture (cotton), and chemical irritation (no bubbles).',
      C: 'Relapse/Resistance Risk: Stopping antibiotics early triggers resistant pyelonephritis!',
      D: 'Stasis Risk: Holding concentrated urine lets bacteria multiply rapidly in the bladder.'
    },
    masteryRule: 'Peds UTI Rule = Wipe Front-to-Back + Cotton Undies + Frequent Complete Voids + ZERO Bubble Baths + Finish Full Antibiotic!'
  },
  {
    id: 'pd-gn-21',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A 10-month-old infant undergoes <mark>surgical gastrostomy tube (G-tube)</mark> feeds for severe neurologic dysphagia. After the parent finishes the bolus feed, which <mark>post-feed evaluation step</mark> is essential?',
    cues: 'Pediatric G-Tube Care | <mark>Elevate Head 30–45° During & 30–60 Min After Feed, Flush Water, Inspect Stoma</mark>',
    options: [
      { key: 'A', text: 'Lay the infant completely flat immediately after the feed to promote sleep.' },
      { key: 'B', text: '<mark>Keep head/trunk elevated 30–45° for at least 30–60 minutes post-feed, flush tubing per protocol, and keep peristomal skin clean and dry</mark>.' },
      { key: 'C', text: 'Force the bolus in rapidly over 60 seconds with the plunger.' },
      { key: 'D', text: 'Pour hot tap water through the tube before formula.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Gravity bolus feeds (over ~15–30 minutes—NEVER push with syringe plunger!) with <mark>HOB 30–45° during and for 30–60 minutes after</mark> prevent regurgitation and aspiration. Flush gently with prescribed room-temperature water and assess stoma for leakage, erythema, or dislodgement.',
    distractorAudit: {
      A: 'Aspiration Hazard: Flat supine right after bolus gastric fill promotes severe reflux and aspiration.',
      B: 'Correct Safe Practice: Proper upright elevation (30–60 min) + clean dry peristomal care.',
      C: 'Dumping/Emesis Hazard: Rapid syringe plunging triggers gastric cramping, dumping, and vomiting.',
      D: 'Thermal Burn Error: Always use room-temperature water for G-tube flushes.'
    },
    masteryRule: 'G-Tube Bolus = Gravity Drip (No Plunger Push!) + HOB 30–45° During & 30–60 Min Post-Feed + Clean Dry Stoma!'
  },
  {
    id: 'pd-gn-22',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 7-year-old boy sustained a concussion during soccer 3 hours ago and was cleared in urgent care. At home, the mother calls the nurse reporting <mark>two episodes of vomiting, unequal pupil size, and difficulty waking the child</mark> from a nap. What is the nurse’s IMMEDIATE instruction?',
    cues: 'Pediatric Head Trauma Red Flags | <mark>Repeated Vomiting, Unequal Pupils, Worsening Lethargy = Immediate 911 / Emergency Neuro Evaluation</mark>',
    options: [
      { key: 'A', text: '"Keep him asleep for 8 hours so his brain rests."' },
      { key: 'B', text: '<mark>"Call 911 / take him to the nearest Emergency Department IMMEDIATELY—unequal pupils, repeated vomiting, and hard-to-wake lethargy indicate rising intracranial pressure."</mark>' },
      { key: 'C', text: '"Give aspirin 325 mg for headache and recheck pupils tomorrow."' },
      { key: 'D', text: '"Feed clear soup slowly until nausea stops."' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Remember the dangerous <mark>"lucid interval" of an epidural hematoma</mark>! Delayed <mark>unequal/sluggish pupils, worsening headache, ≥ 2 episodes of vomiting, confusion, unequal limb weakness, or inability to wake</mark> after head trauma = <mark>EMERGENT 911 / STAT head CT</mark>!',
    distractorAudit: {
      A: 'Fatal Delay: "Letting him sleep" masks progressive epidural hematoma until respiratory arrest!',
      B: 'Correct Emergent Triage: Any red-flag neuro sign (unequal pupils, repeated vomiting, excessive somnolence) requires immediate EMS/ED!',
      C: 'Bleed + Reye Hazard: Aspirin impairs platelets (worsens intracranial bleed!) and carries Reye risk in children!',
      D: 'Aspiration Hazard: Never feed an increasingly somnolent head-injured child.'
    },
    masteryRule: 'Peds Head Injury Red Flags = Unequal Pupils + Repeated Vomiting + Hard to Wake / Behavior Change → 911 STAT!'
  },
  {
    id: 'pd-gn-23',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'An 8-year-old with <mark>severe burns and periorbital edema</mark> versus a 4-year-old newly admitted with <mark>mild lead poisoning (blood lead level 48 mcg/dL)</mark>: Which intervention applies specifically to <mark>pediatric lead toxicity (plumbism) chelation & nutrition</mark>?',
    cues: 'Pediatric Lead Toxicity (Plumbism) | <mark>Chelation (Succimer/EDTA) + High Calcium, Iron & Vitamin C Diet + Confirm Urine Flow Before EDTA</mark>',
    options: [
      { key: 'A', text: 'Feed a high-fat, low-calcium diet to speed GI transit.' },
      { key: 'B', text: '<mark>Teach diet rich in IRON, CALCIUM, and VITAMIN C (decreases gut lead absorption), eliminate peeling pre-1978 paint dust, and ensure adequate hydration/urine flow during chelation</mark>.' },
      { key: 'C', text: 'Dry-sweep and sand old window paint flakes weekly with the child nearby.' },
      { key: 'D', text: 'Use hot tap water straight from old pipes to mix infant formula.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lead impairs hemoglobin synthesis and neurodevelopment! Three board facts: (1) <mark>IRON + CALCIUM + VITAMIN C compete with lead absorption</mark> in the gut (low-fat meals too!), (2) <mark>WET-mop/wet-wipe</mark> pre-1978 paint dust & run <mark>COLD water only</mark> before boiling/mixing formula (never hot tap water from lead solder pipes!), (3) For <mark>BLL ≥ 45 mcg/dL</mark>, give chelation (oral succimer or IV CaNa2-EDTA—confirm kidney function/urine flow first!).',
    distractorAudit: {
      A: 'Wrong Diet: High-fat/low-calcium/low-iron INCREASES gut lead absorption!',
      B: 'Correct Lead Protocol: Iron + Calcium + Vitamin C block absorption; wet cleaning prevents inhaled lead dust.',
      C: 'Aerosol Poisoning: Dry sweeping/sanding turns settled paint into inhaled lead dust!',
      D: 'Leaching Hazard: Hot tap water dissolves far more lead from old pipe solder than cold flushed water!'
    },
    masteryRule: 'Lead Toxicity Prevention = Rich IRON + CALCIUM + VIT C Diet + Cold Flushed Tap Water + Wet Cleaning (BLL ≥ 45 = Chelation)!'
  },
  {
    id: 'pd-gn-24',
    domains: ['peds-gi-renal-neuro'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which hospitalized pediatric patient requires the <mark>IMMEDIATE first bedside assessment</mark> at change of shift?',
    cues: 'Pediatric GI/Renal/Neuro Triage | <mark>Post-Op Cleft Palate Bloody Swallowing/Respiratory Stridor vs Stable Routine Checks</mark>',
    options: [
      { key: 'A', text: 'An 8-year-old with nephrotic syndrome whose morning weight increased 0.1 kg with stable HR 88.' },
      { key: 'B', text: '<mark>A 6-month-old infant 4 hours post-VP shunt revision who suddenly becomes lethargic, vomits twice, and drops heart rate from 130 to 78/min</mark>.' },
      { key: 'C', text: 'A 5-year-old with celiac disease asking for extra apple slices between meals.' },
      { key: 'D', text: 'A 10-year-old finishing day 4 of IV antibiotics for pyelonephritis, afebrile and voiding clearly.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Sudden <mark>lethargy + emesis + acute drop in HR (bradycardia 130 → 78)</mark> immediately post-VP shunt surgery signals <mark>acute shunt obstruction / rapidly rising ICP / Cushing reflex</mark> — immediate brain herniation threat!',
    distractorAudit: {
      A: 'Low Acuity: Mild stable edema variation does not override acute neuro deterioration.',
      B: 'Correct Priority: Post-shunt acute lethargy + vomiting + bradycardia = life-threatening increased ICP!',
      C: 'Zero Distress: Apples are safe gluten-free snacks.',
      D: 'Improving Patient: Afebrile and clear urine shows positive therapeutic response.'
    },
    masteryRule: 'Post-Shunt Bradycardia + Vomiting + Lethargy = Shunt Obstruction / Impending Herniation → #1 Immediate Priority!'
  },
  {
    id: 'pd-gn-25',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which clinical findings distinguish <mark>MINIMAL-CHANGE NEPHROTIC SYNDROME</mark> from Acute Post-Streptococcal Glomerulonephritis (PSGN)? <mark>Select all that apply.</mark>',
    cues: 'Nephrotic Syndrome Clinical Lab Profile | <mark>Massive 4+ Proteinuria + Hypoalbuminemia + Hyperlipidemia + Generalized Edema</mark>',
    options: [
      { key: 'A', text: '<mark>Massive proteinuria (3+ to 4+ on dipstick) with frothy urine</mark>.' },
      { key: 'B', text: '<mark>Marked hypoalbuminemia (serum albumin < 2.5 g/dL)</mark>.' },
      { key: 'C', text: '<mark>Elevated serum cholesterol and triglycerides (hyperlipidemia)</mark>.' },
      { key: 'D', text: 'Severe hypertension with smoky cola-colored gross hematuria 2 weeks post-strep throat.' },
      { key: 'E', text: '<mark>Generalized dependent, periorbital, and scrotal/labial edema (anasarca) with typically normal BP</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Know all four hallmarks of <mark>Nephrotic Syndrome</mark>: <mark>massive proteinuria + hypoalbuminemia + hyperlipidemia + generalized anasarca edema</mark> (usually normotensive or mild low BP from intravascular depletion!). Option D defines <mark>PSGN</mark>!',
    distractorAudit: {
      A: 'Correct Hallmarks: Massive protein loss > 3–4+ drives frothy urine.',
      B: 'Correct Hallmarks: Plasma albumin plunges due to massive urinary protein leak.',
      C: 'Correct Hallmarks: Liver compensates for low oncotic pressure by ramping up lipoprotein/lipid synthesis.',
      D: 'PSGN Trap: Cola-colored hematuria + severe HTN + recent Strep = Acute Post-Strep Glomerulonephritis, NOT nephrotic!',
      E: 'Correct Hallmarks: Generalized third-space anasarca with typically normal/low-normal BP.'
    },
    masteryRule: 'Nephrotic 4-Pack = 4+ Proteinuria + Low Albumin + High Lipids + Anasarca! PSGN = Tea Hematuria + High BP + Strep!'
  },
  {
    id: 'pd-gn-26',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>nursing interventions are SAFE and INDICATED</mark> when caring for an infant awaiting repair of an <mark>open LUMBAR MYELOMENINGOCELE</mark>? <mark>Select all that apply.</mark>',
    cues: 'Open Spina Bifida Safety Checklist | <mark>Prone Position, Moist Sterile Saline Gauze, Latex-Free, Head Circumference, Open Diaper Below Sac</mark>',
    options: [
      { key: 'A', text: '<mark>Cover the sac continuously with sterile warm normal-saline–moistened gauze</mark>.' },
      { key: 'B', text: '<mark>Maintain strict LATEX-FREE precautions across every glove, catheter, and nipple</mark>.' },
      { key: 'C', text: '<mark>Measure daily occipitofrontal head circumference and palpate anterior fontanel for hydrocephalus</mark>.' },
      { key: 'D', text: 'Secure a snug disposable diaper right across the lumbar sac to catch CSF.' },
      { key: 'E', text: '<mark>Place prone or propped on side with hips slightly flexed/abducted and keep sac completely free of pressure</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Open neural tube defects carry extreme risk of <mark>meningitis, hydrocephalus (especially post-closure!), sac rupture, and latex allergy</mark>. Keep sac <mark>moist & sterile</mark>, baby <mark>prone/pressure-free</mark>, <mark>100% latex-free</mark>, and track <mark>head circumference</mark>. Diapers stay OPEN below the sac!',
    distractorAudit: {
      A: 'Correct Intervention: Moist sterile 0.9% NS preserves delicate exposed neural tissue.',
      B: 'Correct Intervention: ~30–70% of spina bifida patients develop severe latex anaphylaxis.',
      C: 'Correct Intervention: Arnold-Chiari II / hydrocephalus commonly accompanies myelomeningocele.',
      D: 'Compression/Infection Error: Never strap a tight diaper across the open neural lesion!',
      E: 'Correct Intervention: Prone/supported side positioning avoids direct sac compression and hip contractures.'
    },
    masteryRule: 'Myelomeningocele Pre-Op: Moist Sterile NS + Prone + Open Diaper Below + Latex-Free + Measure Head Circumference!'
  },
  {
    id: 'pd-gn-27',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>clinical cues</mark> alert the pediatric nurse that a child has developed <mark>Reye Syndrome</mark> or <mark>acute increased Intracranial Pressure (ICP)</mark>? <mark>Select all that apply.</mark>',
    cues: 'Pediatric Increased ICP / Encephalopathy Cues | <mark>Persistent Emesis, Behavior Change/Irritability, Bulging Fontanel, Bradycardia/Wide Pulse Pressure</mark>',
    options: [
      { key: 'A', text: '<mark>Unexplained persistent projectile vomiting and rapid decline from irritability to lethargy</mark>.' },
      { key: 'B', text: '<mark>Sluggish or unequal pupillary response to light</mark>.' },
      { key: 'C', text: '<mark>Widening pulse pressure accompanied by bradycardia</mark>.' },
      { key: 'D', text: 'Pink warm skin, heart rate 110/min, and equal brisk 2 mm reactive pupils.' },
      { key: 'E', text: '<mark>High-pitched shrill cry and tense bulging anterior fontanel in an infant</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Increased ICP progresses from subtle <mark>irritability, headache, vomiting, and bulging fontanel/high cry</mark> to <mark>unequal/sluggish pupils</mark> and late <mark>Cushing triad (bradycardia + widening pulse pressure + irregular breathing)</mark>.',
    distractorAudit: {
      A: 'Correct Red Flag: Sudden relentless vomiting + altered level of consciousness signals encephalopathy/ICP.',
      B: 'Correct Red Flag: CN III compression causes sluggish/dilated unequal pupils.',
      C: 'Correct Red Flag: Late Cushing triad warning before herniation.',
      D: 'Reassuring Baseline: Normal perfusion and equal PERRLA do not show ICP.',
      E: 'Correct Red Flag: Classic infant ICP cues before suture fusion.'
    },
    masteryRule: 'Peds ICP Red Flags = Vomiting + Lethargy/Shrill Cry + Bulging Fontanel + Unequal Pupils + Cushing Bradycardia!'
  },
  {
    id: 'pd-gn-28',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>foods MUST BE REMOVED</mark> from the diet of a 9-year-old boy newly diagnosed with <mark>CELIAC DISEASE</mark>? <mark>Select all that apply.</mark>',
    cues: 'Celiac Disease Dietary Exclusions | <mark>Remove All Barley, Rye, Regular Oats, Wheat, Breaded Meats, Malt & Graham Crackers</mark>',
    options: [
      { key: 'A', text: '<mark>Whole-wheat bread and flour tortillas</mark>.' },
      { key: 'B', text: '<mark>Barley beef soup</mark>.' },
      { key: 'C', text: 'Steamed jasmine rice with plain baked salmon.' },
      { key: 'D', text: '<mark>Rye crackers and wheat pretzels</mark>.' },
      { key: 'E', text: '<mark>Malt-flavored milkshake and graham crackers</mark>.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Recall <mark>BROW (Barley, Rye, Oats, Wheat)</mark> + hidden <mark>malt (from barley)</mark> and <mark>graham flour (wheat)</mark>. Plain <mark>rice, corn, potatoes, fish, meat, fruit, and vegetables</mark> are 100% gluten-free!',
    distractorAudit: {
      A: 'Eliminate: Whole wheat & flour tortillas are high-gluten.',
      B: 'Eliminate: Barley directly damages intestinal villi in celiac.',
      C: 'SAFE Choice: Rice and plain salmon are naturally gluten-free.',
      D: 'Eliminate: Rye and wheat both contain toxic gluten.',
      E: 'Eliminate: Malt = barley derivative; graham crackers = whole-wheat flour.'
    },
    masteryRule: 'Celiac Elimination Check = Cut Wheat, Barley, Rye, Regular Oats, Malt, Soy Sauce & Breadings — Keep Rice, Corn & Potatoes!'
  },
  {
    id: 'pd-gn-29',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-operative and post-operative actions</mark> apply specifically to a pediatric patient with <mark>ACUTE APPENDICITIS</mark>? <mark>Select all that apply.</mark>',
    cues: 'Pediatric Appendicitis Protocol | <mark>NPO, IV Fluids, Semi-Fowler Post-Op Rupture (Right Side/Fowler), NO Heat, NO Enemas</mark>',
    options: [
      { key: 'A', text: '<mark>Maintain strict NPO and start isotonic IV maintenance fluids</mark>.' },
      { key: 'B', text: '<mark>Apply gentle cool/room-temp comfort rather than a warm heating pad to the RLQ</mark>.' },
      { key: 'C', text: 'Administer bisacodyl suppository to relieve lower quadrant pressure.' },
      { key: 'D', text: '<mark>Position post-op perforated appendicitis in Semi-Fowler (or right side) to promote pelvic drainage away from the diaphragm</mark>.' },
      { key: 'E', text: '<mark>Notify the surgeon immediately if severe RLQ pain suddenly disappears</mark>.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Keep acute appendicitis <mark>NPO on IV fluids</mark>; <mark>NEVER apply heat or give laxatives/enemas</mark> (accelerates perforation). If <mark>pain suddenly stops → RUPTURE</mark> emergency! Post-op <mark>perforated appendicitis = Semi-Fowler</mark> (lets infected exudate pool downward in pelvis rather than tracking up under diaphragm to cause subphrenic abscess!).',
    distractorAudit: {
      A: 'Correct Pre-Op: NPO + IV fluids prepares safely for emergency appendectomy.',
      B: 'Correct Safety: Never apply heat to suspected appendicitis.',
      C: 'Perforation Risk: Suppositories/enemas stimulate peristalsis and rupture an inflamed appendix!',
      D: 'Correct Post-Op Position: Semi-Fowler localizes pelvic drainage and keeps diaphragm clear.',
      E: 'Correct Red-Flag Alert: Sudden pain cessation = appendix perforation!'
    },
    masteryRule: 'Appendicitis Protocol: NPO + IV + NO Heat/Laxatives + Watch for Sudden Pain Drop + Semi-Fowler After Perforation!'
  },
  {
    id: 'pd-gn-30',
    domains: ['peds-gi-renal-neuro'],
    type: 'sata',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which findings demonstrate effective therapeutic management of an infant recovering from <mark>HYPERTROPHIC PYLORIC STENOSIS post-pyloromyotomy</mark>? <mark>Select all that apply.</mark>',
    cues: 'Post-Pyloromyotomy Recovery | <mark>Tolerating Small Slow Upright Feeds, Moist Mucous Membranes, ≥ 6 Wet Diapers, Normalized Alkalosis</mark>',
    options: [
      { key: 'A', text: '<mark>Retaining progressive small, frequent upright feeds without projectile vomiting</mark>.' },
      { key: 'B', text: '<mark>Serum bicarbonate normalizing (22–26 mEq/L) with potassium ≥ 3.8 mEq/L and chloride normalizing</mark>.' },
      { key: 'C', text: '<mark>At least 6 pale wet diapers per 24 hours with soft flat fontanel</mark>.' },
      { key: 'D', text: 'Continuous forceful green bilious vomiting 12 hours after starting clear fluids.' },
      { key: 'E', text: '<mark>Clean, dry, intact laparoscopic/RUQ incision with infant resting comfortably</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'After Fredet-Ramstedt pyloromyotomy, feeds restart slowly (clear glucose/electrolytes → dilute/full formula in small frequent upright volumes with gentle burping). Mild non-projectile spit-ups can occur briefly, but <mark>retained feeds, ≥ 6 wet diapers/day, and resolved metabolic alkalosis</mark> prove success!',
    distractorAudit: {
      A: 'Correct Outcome: Retention of slow upright feeds confirms unobstructed gastric emptying.',
      B: 'Correct Lab Normalization: Resolution of hypochloremic hypokalemic alkalosis.',
      C: 'Correct Hydration: ≥ 6 wet diapers + flat fontanel confirm restored extracellular volume.',
      D: 'Obstruction Alert: Persistent bilious emesis is abnormal and needs immediate surgical reassessment.',
      E: 'Correct Wound Status: Clean dry intact surgical site.'
    },
    masteryRule: 'Post-Pyloromyotomy Success = Small Frequent Upright Feeds Retained + Normalized K+/Cl-/HCO3- + ≥ 6 Wet Diapers/Day!'
  },

  // ==================== DOMAIN 37: ob-peds-final (14 Single + 6 SATA = 20 new; +7 existing = 27 total) ====================
  {
    id: 'obp-fn-01',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Prioritize Hypotheses',
    stem: 'Which <mark>maternal-newborn or pediatric patient on the unit MUST the nurse assess FIRST</mark>?',
    cues: 'OB/Peds Combined High-Acuity Triage | <mark>Postpartum Unresponsive Boggy Uterus & Saturated Pad vs Stable Routine Findings</mark>',
    options: [
      { key: 'A', text: 'A 1-hour-old term newborn with acrocyanosis (blue hands/feet) and pink central trunk.' },
      { key: 'B', text: '<mark>A 30-minute postpartum client soaking two peripads in 20 minutes with a soft boggy uterus displaced 2 cm above and right of the umbilicus</mark>.' },
      { key: 'C', text: 'A 4-year-old with croup sleeping comfortably after racemic epinephrine 3 hours ago.' },
      { key: 'D', text: 'A 32-week pregnant client requesting extra pillows for backache.' }
    ],
    correctKeys: ['B'],
    pathoRationale: '<mark>Uterine atony + heavy hemorrhage (saturating 1 pad in < 15 min) + right-shifted fundus (full bladder blocking uterine contraction!)</mark> equals active postpartum hemorrhage emergency! Immediate sequence: <mark>FUNDAL MASSAGE + empty bladder (catheterize if unable to void) + oxytocin/uterotonics + large-bore IV fluids</mark>. Acrocyanosis < 24 hr is normal newborn transition!',
    distractorAudit: {
      A: 'Normal Finding: Peripheral acrocyanosis in first 24–48 hr is expected benign newborn vasomotor transition.',
      B: 'Correct #1 Emergency: Postpartum hemorrhage from boggy uterus + bladder distension demands immediate massage + bladder emptying!',
      C: 'Stable Status: Sleeping comfortably 3 hr post-racemic epinephrine without stridor is reassuring (keep watching to 3–4 hr rebound window).',
      D: 'Routine Comfort Request: Zero physiologic instability.'
    },
    masteryRule: 'OB/Peds Triage: Boggy Displaced Fundus + Soaked Pad in 15 Min = Postpartum Hemorrhage #1! Massage + Empty Bladder!'
  },
  {
    id: 'obp-fn-02',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'During labor at 6 cm dilation, spontaneous rupture of membranes occurs and the nurse palpates a <mark>pulsating umbilical cord protruding into the vagina while FHR drops to 65 bpm</mark>. While holding a sterile gloved hand inside the vagina to lift the presenting part off the cord, what <mark>second action is done simultaneously</mark>?',
    cues: 'Prolapsed Cord Simultaneous Action | <mark>Call for Help STAT + Lift Presenting Part Off Cord + Knee-Chest/Trendelenburg + O2 10 L + Stop Oxytocin</mark>',
    options: [
      { key: 'A', text: 'Push the dangling cord back inside the uterus with dry gauze.' },
      { key: 'B', text: '<mark>Call emergency response for STAT Cesarean birth, place mother in KNEE-CHEST or deep Trendelenburg, stop oxytocin, and apply 10 L nonrebreather O2 (keep hand continuously lifting head until delivery!)</mark>' },
      { key: 'C', text: 'Remove the vaginal hand immediately to start a second IV line first.' },
      { key: 'D', text: 'Instruct the mother to push hard with every contraction.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Prolapsed cord crushes fetal blood supply! <mark>KEEP sterile fingers continuously elevating the presenting head until the OB surgeon delivers the baby via STAT C-section</mark>—NEVER pull your hand out! Meanwhile team positions mother <mark>Knee-Chest / Trendelenburg</mark>, wraps external cord in <mark>warm sterile saline</mark> (NEVER push cord back in!), stops Pitocin, gives O2!',
    distractorAudit: {
      A: 'Vasospasm/Infection Error: NEVER try to manually shove the prolapsed cord back up into the uterus!',
      B: 'Correct Team Action: Knee-chest/Trendelenburg + stop Pitocin + O2 + STAT C-section while internal hand stays in place!',
      C: 'Fatal Mistake: Dropping your vaginal hand drops the baby’s head right back onto the cord!',
      D: 'Compression Hazard: Pushing crushes the cord even tighter against the bony pelvis!'
    },
    masteryRule: 'Prolapsed Cord = Internal Hand STAYS IN Lifting Head Until Baby Out! Knee-Chest + Saline Cover + STAT C-Section!'
  },
  {
    id: 'obp-fn-03',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A laboring woman on <mark>IV magnesium sulfate (2 g/hr)</mark> for severe preeclampsia shows <mark>absent patellar deep tendon reflexes (0+), respiratory rate 10/min, and urine output 18 mL/hr</mark> over the last 2 hours. Which two immediate actions protect maternal life?',
    cues: 'Magnesium Sulfate Toxicity Rescue | <mark>RR < 12 or DTR 0+ or UOP < 30 mL/hr → STOP MgSO4 + Give IV CALCIUM GLUCONATE 1 g Over 3–5 Min</mark>',
    options: [
      { key: 'A', text: 'Double the MgSO4 rate to protect against seizures and give oral potassium.' },
      { key: 'B', text: '<mark>STOP the magnesium sulfate infusion immediately and prepare/administer the antidote IV CALCIUM GLUCONATE</mark> while supporting ventilation.' },
      { key: 'C', text: 'Administer IV naloxone 0.4 mg STAT and place in knee-chest position.' },
      { key: 'D', text: 'Recheck reflexes in 4 hours and encourage water intake.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'MgSO4 toxicity parameters (MUST MEMORIZE): <mark>RR < 12/min, Absent DTRs (0+), Urine Output < 30 mL/hr, Serum Mg > 7–8 mEq/L</mark>. Immediate action: <mark>STOP MgSO4 STAT + Administer IV Calcium Gluconate</mark> (antidote always stocked at bedside!). Because Mg is cleared 100% by kidneys, <mark>oliguria (< 30 mL/hr)</mark> rapidly causes fatal respiratory arrest!',
    distractorAudit: {
      A: 'Fatal Respiratory Arrest: Increasing MgSO4 causes immediate respiratory paralysis and cardiac arrest.',
      B: 'Correct Antidote Sequence: Stop MgSO4 immediately + IV Calcium Gluconate reverses neuromuscular blockade!',
      C: 'Wrong Antidote: Naloxone reverses opioids (morphine/fentanyl), NOT magnesium sulfate!',
      D: 'Fatal Delay: Waiting 4 hours at RR 10 and DTR 0+ results in maternal arrest.'
    },
    masteryRule: 'MgSO4 Toxicity Triad = RR < 12, DTR 0+, UOP < 30 mL/hr → STOP MgSO4 STAT + Give IV CALCIUM GLUCONATE!'
  },
  {
    id: 'obp-fn-04',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'A postpartum client with a known history of <mark>severe asthma</mark> develops uterine atony unresponsive to oxytocin. Which uterotonic agent is <mark>CONTRAINDICATED in asthma</mark>, and which is <mark>CONTRAINDICATED in hypertension</mark>?',
    cues: 'Uterotonic Contraindication Pairing | <mark>Carboprost (Hemabate) = NO ASTHMA! Methylergonovine (Methergine) = NO HYPERTENSION!</mark>',
    options: [
      { key: 'A', text: '<mark>Carboprost (Hemabate) is contraindicated in ASTHMA (severe bronchospasm); Methylergonovine (Methergine) is contraindicated in HYPERTENSION (hypertensive crisis)</mark>.' },
      { key: 'B', text: 'Oxytocin is contraindicated in asthma; Misoprostol is contraindicated in hypertension.' },
      { key: 'C', text: 'Methylergonovine is contraindicated in asthma; Oxytocin causes hypertensive crisis.' },
      { key: 'D', text: 'All uterotonics are safe in preeclampsia and reactive airway disease.' }
    ],
    correctKeys: ['A'],
    pathoRationale: 'This is a #1 guaranteed OB exam question across Galen/Chamberlain/ATI/NCLEX: <mark>Carboprost (Hemabate, PGF2α) → NO in ASTHMA</mark> (triggers severe bronchospasm + watery diarrhea!); <mark>Methylergonovine (Methergine) → NO in HYPERTENSION / PREECLAMPSIA</mark> (causes intense arterial vasoconstriction → stroke/HTN crisis!). Check BP BEFORE Methergine & check lung/asthma history BEFORE Hemabate!',
    distractorAudit: {
      A: 'Correct Drug Safety Rule: Carboprost (Hemabate) = No Asthma; Methylergonovine (Methergine) = No HTN!',
      B: 'Reversed/False Contraindications: Oxytocin and Misoprostol are safe options in asthma and preeclamptic HTN.',
      C: 'Reversed Toxicity: Reverses which agent causes bronchospasm vs vasoconstriction.',
      D: 'Unsafe Pharmacology: Fatal asthma attack or stroke occurs if contraindications are ignored.'
    },
    masteryRule: 'Uterotonic Law: Check ASTHMA Before HEMABATE! Check BLOOD PRESSURE Before METHERGINE!'
  },
  {
    id: 'obp-fn-05',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A 36-year-old G2P1 at <mark>34 weeks gestation</mark> presents with <mark>sudden painless bright-red vaginal bleeding</mark> vs another patient presenting with <mark>dark red bleeding, rigid board-like tender uterus, and intense constant abdominal pain</mark>. Which assessment step is <mark>STRICTLY FORBIDDEN</mark> in the first patient?',
    cues: 'Third-Trimester Bleeding Differentiation | <mark>Placenta Previa (Painless Bright Red) = ABSOLUTE NO DIGITAL VAGINAL EXAM</mark>',
    options: [
      { key: 'A', text: 'External ultrasound evaluation for placental location.' },
      { key: 'B', text: '<mark>Performing a sterile digital vaginal or cervical examination before ultrasound rules out placenta previa</mark>.' },
      { key: 'C', text: 'External fetal heart rate monitoring and starting two large-bore IV lines.' },
      { key: 'D', text: 'Sending type & crossmatch and baseline CBC.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know the contrast cold: <mark>PLACENTA PREVIA = Painless Bright-Red Bleeding + Soft Relaxed Uterus → STRICT PELVIC REST & NO VAGINAL EXAM</mark> (a gloved finger can tear right through placental vessels causing exsanguination in 60 seconds!). <mark>ABRUPTIO PLACENTAE = Painful Dark-Red/Concealed Bleeding + Board-Like Rigid Tender Uterus + Fetal Distress/DIC risk</mark>!',
    distractorAudit: {
      A: 'Correct Diagnostic: Transabdominal ultrasound is safe and confirms placenta location.',
      B: 'Correct Forbidden Action: NEVER insert fingers/speculum in painless 3rd-trimester bleeding before ultrasound clears previa!',
      C: 'Correct Priority Monitoring: External EFM + large-bore IV access stabilize the patient.',
      D: 'Correct Prep: Type & crossmatch prepares packed RBCs if hemorrhage escalates.'
    },
    masteryRule: 'Previa vs Abruptio: PREVIA = Painless Bright Red + Soft Uterus (NO Vag Exam!) | ABRUPTIO = Painful Dark + Board-Like Uterus (Watch DIC)!'
  },
  {
    id: 'obp-fn-06',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 3-year-old boy with <mark>inspiratory stridor at rest, high fever 103.6°F (39.8°C), muffled voice, dysphagia, heavy drooling, and upright tripod posture</mark> arrives in the pediatric ED. Which action would trigger <mark>FATAL laryngospasm and total airway collapse</mark>?',
    cues: 'Acute Epiglottitis vs Croup | <mark>Drooling + Tripod + Stridor = Epiglottitis → NEVER Inspect Throat / Tongue Blade; Prep Intubation + IV Abx</mark>',
    options: [
      { key: 'A', text: 'Allowing the child to sit upright comfortably in the parent’s lap with blow-by humidified oxygen.' },
      { key: 'B', text: '<mark>Inserting a tongue depressor to inspect the throat, obtaining a throat culture, or forcing the child flat supine</mark>.' },
      { key: 'C', text: 'Preparing emergency endotracheal intubation/tracheostomy equipment with pediatric airway team.' },
      { key: 'D', text: 'Administering IV ceftriaxone once emergent airway control is secured.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know Croup vs Epiglottitis: <mark>CROUP = Barky seal cough, hoarse, viral, racemic epi + dexamethasone</mark>. <mark>EPIGLOTTITIS = Drooling, Dysphagia, Distress, Tripod, Muffled Voice (Hib bacterial)</mark> → <mark>DO NOT examine the throat, NO tongue blade, NO throat swab, DO NOT lay flat</mark> (reflex spasm instantly seals the swollen cherry-red epiglottis shut!). Keep calm upright with emergency airway team!',
    distractorAudit: {
      A: 'Safe Care: Keeping child calm and upright in parent’s lap lowers crying and oxygen demand.',
      B: 'Correct Lethal Trap: Prodding the posterior pharynx or laying supine triggers instantaneous fatal laryngospasm!',
      C: 'Correct Prep: Have intubation/surgical airway cart immediately beside the bed.',
      D: 'Correct Therapy: Bacterial epiglottitis requires IV third-generation cephalosporin after securing airway.'
    },
    masteryRule: 'Epiglottitis = 4 D’s (Drooling, Dysphagia, Distress, Tripod) → NEVER Tongue Blade, NEVER Throat Swab, NEVER Lay Flat!'
  },
  {
    id: 'obp-fn-07',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'A 2-year-old toddler with unrepaired <mark>TETRALOGY OF FALLOT</mark> suddenly turns deeply cyanotic (<mark>SpO2 58%</mark>), hyperpneic, and irritable after crying during phlebotomy (a classic "<mark>Tet spell</mark>"). Which immediate physical position rescues pulmonary blood flow?',
    cues: 'Tetralogy of Fallot Hypercyanotic "Tet" Spell | <mark>Immediate KNEE-CHEST Position + 100% O2 + Calm + Morphine</mark>',
    options: [
      { key: 'A', text: 'Place prone with legs extended flat downward.' },
      { key: 'B', text: '<mark>Place IMMEDIATELY in KNEE-CHEST position (squatting in older kids), deliver 100% O2, calm in parent’s arms, and give prescribed morphine/propranolol</mark>.' },
      { key: 'C', text: 'Place in Trendelenburg with hips straight.' },
      { key: 'D', text: 'Administer IV furosemide 40 mg to unload SVR.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'During a Tet spell, infundibular pulmonary spasm spikes right-to-left shunting across the VSD. <mark>KNEE-CHEST position kinks the femoral arteries, abruptly INCREASING Systemic Vascular Resistance (SVR)</mark>—this reverses the pressure gradient and forces blood BACK through the pulmonary artery to pick up oxygen! <mark>Morphine</mark> relaxes infundibular spasm and calms crying.',
    distractorAudit: {
      A: 'Worsens Shunt: Extended flat legs lower SVR and let unoxygenated RV blood keep dumping into the aorta.',
      B: 'Correct Physiologic Rescue: Knee-chest spikes SVR → restores pulmonary flow + O2 + morphine!',
      C: 'Wrong Position: Trendelenburg fails to raise lower-body systemic vascular resistance effectively.',
      D: 'Shock Hazard: Dropping preload/SVR during a right-to-left shunt Tet spell worsens cyanosis!'
    },
    masteryRule: 'Tetralogy of Fallot "Tet Spell" = KNEE-CHEST Immediately (Raises SVR!) + 100% O2 + Calm + Morphine!'
  },
  {
    id: 'obp-fn-08',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'A newborn at 4 hours of life born to a mother with <mark>gestational diabetes mellitus (macrosomic 4.5 kg)</mark> develops <mark>jitteriness, weak high-pitched cry, temperature 36.1°C (97.0°F), and heel-stick blood glucose 32 mg/dL</mark>. What is the nurse’s immediate action for this symptomatic newborn?',
    cues: 'Infant of Diabetic Mother (IDM) Hypoglycemia | <mark>Heel Glucose < 40–45 mg/dL + Jitteriness/Lethargy → Feed Oral Milk/Formula Immediately (or IV D10W if Severe/NPO)</mark>',
    options: [
      { key: 'A', text: 'Place under cold fan to stabilize jitteriness and recheck sugar in 4 hours.' },
      { key: 'B', text: '<mark>Warm/skin-to-skin & feed immediately (breastmilk or formula; or give IV D10W bolus if lethargic/unable to feed safely), then recheck heel glucose in 30–60 minutes</mark>.' },
      { key: 'C', text: 'Administer 1 unit regular insulin subcutaneously.' },
      { key: 'D', text: 'Give plain sterile water orally until crying stops.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Maternal hyperglycemia crossed the placenta, hyperstimulating fetal pancreatic beta cells → <mark>newborn hyperinsulinemia</mark>! Once the umbilical cord is cut, maternal glucose supply vanishes and insulin crashes neonatal blood glucose (<mark>< 40–45 mg/dL</mark>). Jitteriness + hypothermia often co-exist (<mark>cold stress drains glucose fast!</mark>). Warm + feed promptly (or <mark>D10W IV</mark> if < 25–30 / symptomatic poor feed — never D50W in neonates!).',
    distractorAudit: {
      A: 'Fatal Cold Stress: Cooling drains brown fat and drops blood glucose even lower!',
      B: 'Correct Rescue: Neutral thermal warmth + rapid oral feed (if alert/sucking) or D10W IV bolus + 30-min recheck.',
      C: 'Lethal Error: Giving insulin to a hypoglycemic newborn causes seizures and arrest!',
      D: 'Zero Carbohydrate Error: Plain water contains zero glucose and triggers hyponatremia.'
    },
    masteryRule: 'IDM Newborn = Big Baby (Macrosomia) + Hypoglycemia (< 40) + Hypocalcemia + Polycythemia! Feed/D10W & Warm STAT!'
  },
  {
    id: 'obp-fn-09',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>VEAL CHOP EFM interpretation & matched action</mark> shows mastery of intrapartum fetal monitoring?',
    cues: 'EFM VEAL CHOP Summary | <mark>Variable = Cord (Turn/Amnioinfusion); Early = Head (Normal!); Accel = Okay; Late = Placental Insufficiency (LION!)</mark>',
    options: [
      { key: 'A', text: 'Early decelerations mirroring contractions require emergency C-section.' },
      { key: 'B', text: '<mark>Late decelerations (gradual dip starting AFTER contraction peak) signify uteroplacental insufficiency → Turn left lateral, Stop Pitocin, IV bolus, 10 L O2 (LION)!</mark>' },
      { key: 'C', text: 'Variable decelerations require pushing Pitocin higher to speed birth.' },
      { key: 'D', text: 'Absent baseline variability with recurrent late decelerations is a reassuring Category I strip.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Lock in <mark>VEAL CHOP</mark>: <mark>V</mark>ariable → <mark>C</mark>ord compression (reposition side-to-side, check for prolapse, amnioinfusion); <mark>E</mark>arly → <mark>H</mark>ead compression (BENIGN normal labor!); <mark>A</mark>ccel → <mark>O</mark>kay; <mark>L</mark>ate → <mark>P</mark>lacental insufficiency → <mark>L-I-O-N</mark> (<mark>Left side, IV fluid bolus, Oxygen 10 L NRB, Notify/Oxytocin OFF</mark>)!',
    distractorAudit: {
      A: 'Benign Mistake: Early decels mirror contractions from harmless vagal head compression—monitor normally!',
      B: 'Correct Match: Late decels = Placenta insufficiency → Stop Pitocin + Left lateral + IV bolus + O2 + Notify MD!',
      C: 'Fetal Distress Error: Accelerating Pitocin worsens cord compression & fetal hypoxia!',
      D: 'Category III Emergency: Absent variability + recurrent lates = Category III ominous fetal acidemia!'
    },
    masteryRule: 'VEAL CHOP: Early = Normal Head | Accel = OK | Variable = Turn/Cord | Late = Placenta (STOP Pitocin + Left Side + IV + O2)!'
  },
  {
    id: 'obp-fn-10',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'An <mark>Rh-negative mother (indirect Coombs negative)</mark> delivers an <mark>Rh-positive newborn</mark> at term. Within what exact time window must <mark>Rho(D) immune globulin (RhoGAM)</mark> be administered postpartum?',
    cues: 'Rh Isoimmunization Prevention | <mark>RhoGAM IM Within 72 Hours Postpartum (and at 28 Weeks + After Trauma/Amnio)</mark>',
    options: [
      { key: 'A', text: 'Administer to the Rh-positive newborn intramuscularly within 24 hours.' },
      { key: 'B', text: '<mark>Administer RhoGAM intramuscularly to the Rh-NEGATIVE MOTHER within 72 hours of birth</mark> (in addition to standard 28-week prenatal dose).' },
      { key: 'C', text: 'Give to the mother ONLY if she already has positive anti-D antibodies (sensitized).' },
      { key: 'D', text: 'Wait until the 6-week postpartum visit.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'RhoGAM destroys fetal Rh+ RBCs that leaked into maternal circulation BEFORE the mother makes lifelong IgG antibodies that would attack future pregnancies! Give to the <mark>Rh-NEGATIVE, indirect-Coombs-NEGATIVE MOTHER</mark> (NEVER to the infant!) at <mark>28 weeks gestation AND within 72 hours after delivering an Rh+ infant</mark> (or miscarriage/ectopic/amnio/abdominal trauma).',
    distractorAudit: {
      A: 'Wrong Recipient: RhoGAM is given ONLY to the mother—giving anti-D antibodies directly to an Rh+ baby hemolyzes the infant’s RBCs!',
      B: 'Correct Protocol: Rh-negative mom receives IM RhoGAM within 72 hours of Rh+ birth.',
      C: 'Too Late If Sensitized: Once already sensitized (positive antibodies), RhoGAM no longer prevents sensitization.',
      D: 'Missed Window: Past 72 hours, maternal antibody production has already initiated.'
    },
    masteryRule: 'RhoGAM Law = Mother Rh- / Baby Rh+ / Mom Indirect Coombs- → Give to MOTHER IM at 28 Wk & ≤ 72 Hr Post-Birth!'
  },
  {
    id: 'obp-fn-11',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Take Action',
    stem: 'A 4-year-old arrives 3 days after fever onset with <mark>high fever 103.5°F unresponsive to acetaminophen, bilateral dry conjunctivitis, cracked strawberry tongue, swollen red palms/soles, and cervical lymphadenopathy</mark>. What two specific treatments for <mark>KAWASAKI DISEASE</mark> prevent fatal <mark>coronary artery aneurysms</mark>?',
    cues: 'Kawasaki Disease Coronary Rescue | <mark>High-Dose IVIG + High-Dose Aspirin (Exception to Peds Aspirin Rule!) + Live Vaccine Delay 11 Mo</mark>',
    options: [
      { key: 'A', text: 'Oral amoxicillin for 10 days and strict aspirin avoidance.' },
      { key: 'B', text: '<mark>High-dose Intravenous Immunoglobulin (IVIG) within 10 days of fever onset PLUS high-dose Aspirin</mark> (delayed MMR/varicella live vaccines for 11 months after IVIG).' },
      { key: 'C', text: 'IV furosemide and lifelong oral prednisone monotherapy.' },
      { key: 'D', text: 'Immediate splenectomy and monthly IM penicillin.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Kawasaki acute vasculitis attacks coronary arteries! <mark>Kawasaki Disease is the ONE classic board EXCEPTION where HIGH-DOSE ASPIRIN is prescribed in young children</mark> alongside <mark>IVIG</mark> to stop coronary artery aneurysms! Remember: hold live <mark>MMR and Varicella vaccines for 11 months after IVIG</mark> (passive antibodies neutralize live vaccines!).',
    distractorAudit: {
      A: 'Untreated Aneurysm Risk: Antibiotics don’t touch Kawasaki systemic vasculitis; avoiding aspirin worsens coronary thrombosis!',
      B: 'Correct Standard of Care: Early IVIG + Aspirin drops coronary aneurysm rate dramatically; remember 11-month live vaccine delay!',
      C: 'Contraindicated Monotherapy: Steroids alone without IVIG increase coronary aneurysm risk.',
      D: 'Wrong Disease: Monthly IM penicillin is for Rheumatic Fever Strep prophylaxis, NOT Kawasaki.'
    },
    masteryRule: 'Kawasaki Disease = Strawberry Tongue + Swollen Palms/Soles + High Fever → IVIG + ASPIRIN Exception! Wait 11 Mo for MMR/Varicella!'
  },
  {
    id: 'obp-fn-12',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Analyze Cues',
    stem: 'Which <mark>infant cardiac/respiratory finding</mark> requires IMMEDIATE escalation rather than routine parent reassurance?',
    cues: 'Newborn vs Toddler Critical Assessment | <mark>Grunting, Nasal Flaring & Seesaw Retractions in Newborn = Respiratory Distress Syndrome / Hypoxia</mark>',
    options: [
      { key: 'A', text: 'A 12-hour-old newborn with irregular breathing pauses of 8 seconds (periodic breathing) and pink trunk.' },
      { key: 'B', text: '<mark>A 3-hour-old preterm infant exhibiting expiratory GRUNTING, nasal flaring, seesaw chest-abdomen retractions, and central lip cyanosis</mark>.' },
      { key: 'C', text: 'A 2-day-old newborn with tiny white pearly papules across the nose bridge (milia).' },
      { key: 'D', text: 'A 6-hour-old newborn with a bluish-gray patch across the lower sacrum (slate-gray nevus).' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Expiratory <mark>grunting</mark> (infant forces glottis partly shut to create natural PEEP and keep alveoli open!), <mark>nasal flaring, sternal/intercostal retractions, and central cyanosis</mark> mark severe neonatal respiratory distress! Periodic breathing (< 20 sec pause without bradycardia/cyanosis), milia, and congenital dermal melanocytosis (slate-gray sacral patch) are normal!',
    distractorAudit: {
      A: 'Normal Transition: Periodic pauses < 20 sec without desaturation/bradycardia are normal.',
      B: 'Correct Urgent Distress: Grunting + nasal flaring + retractions + central cyanosis = impending respiratory failure!',
      C: 'Benign Normal: Milia (blocked sebaceous glands) resolve spontaneously—never squeeze!',
      D: 'Benign Normal: Congenital dermal melanocytosis—document accurately so it is not mistaken for bruising/abuse.'
    },
    masteryRule: 'Newborn Respiratory Red Flags = Expiratory GRUNTING + Nasal Flaring + Retractions + Central Cyanosis! (Periodic < 20 sec = Normal!)'
  },
  {
    id: 'obp-fn-13',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>immunization contraindication / schedule matching</mark> is clinically ACCURATE for the nurse administering pediatric vaccines?',
    cues: 'Pediatric Immunization Safety Rules | <mark>Live Vaccines (MMR, Varicella) @ 12–15 Mo (NO Pregnancy/Severe Immunosuppression); Egg Allergy Can Get MMR/Flu</mark>',
    options: [
      { key: 'A', text: 'Withhold DTaP permanently if the toddler has a mild runny nose and low fever 99.8°F today.' },
      { key: 'B', text: '<mark>Give live MMR and Varicella at 12–15 months, but HOLD live vaccines in pregnancy or severe immunocompromised states (e.g., active chemotherapy/low CD4)</mark>.' },
      { key: 'C', text: 'Administer live Rotavirus oral vaccine for the first time to an 18-month-old child with history of intussusception.' },
      { key: 'D', text: 'Withhold MMR vaccine in any child with a mild egg allergy.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Know key immunization board truths: (1) <mark>Mild acute illness, low-grade fever, ear infection, or current antibiotics are NOT contraindications</mark> to vaccination! (2) <mark>Egg allergy does NOT block MMR or influenza vaccines</mark>. (3) <mark>Live vaccines (MMR, Varicella, Rotavirus, LAIV) ARE contraindicated in pregnancy and severe immunocompromise</mark>; and NEVER give Rotavirus after <mark>intussusception</mark>!',
    distractorAudit: {
      A: 'False Contraindication: Mild colds/low-grade fevers never delay routine childhood immunization.',
      B: 'Correct Rule: Live MMR/Varicella start ≥ 12 mo and are strictly avoided in pregnancy & severe immunosuppression.',
      C: 'Contraindication Trap: Prior intussusception is an absolute contraindication to Rotavirus vaccine (plus it must start < 15 weeks and finish by 8 months!).',
      D: 'Outdated Myth: Egg allergy no longer contraindicates MMR or influenza vaccines.'
    },
    masteryRule: 'Vaccine Rules: Mild Cold ≠ Contraindication | Egg Allergy ≠ Contradict MMR/Flu | Live Vaccines (MMR/Varicella) = NO Pregnancy / NO Severe Chemo Immunosuppression!'
  },
  {
    id: 'obp-fn-14',
    domains: ['ob-peds-final'],
    type: 'single',
    ncjmm: 'Evaluate Outcomes',
    stem: 'Which <mark>newborn phototherapy safety check</mark> for pathologic hyperbilirubinemia (<mark>total bilirubin 18 mg/dL at 30 hr</mark>) prevents irreversible corneal and thermal injury?',
    cues: 'Newborn Phototherapy Safety | <mark>Opaque Eye Shields (Remove Briefly to Feed/Assess!) + Undressed Except Diaper + Zero Lotions/Oils + Strict I&O</mark>',
    options: [
      { key: 'A', text: 'Apply soothing zinc-oxide/petroleum baby lotion all over trunk before placing under lights.' },
      { key: 'B', text: '<mark>Keep opaque eye shields over closed eyelids during light exposure (removing briefly for feeds & eye checks), turn Q2H, apply zero lotions, and maintain frequent feeds/6+ wet diapers</mark>.' },
      { key: 'C', text: 'Swaddle the baby tightly inside two warm receiving blankets under the phototherapy lamp.' },
      { key: 'D', text: 'Replace breastmilk/formula feeds with dextrose-water bottles exclusively.' }
    ],
    correctKeys: ['B'],
    pathoRationale: 'Phototherapy isomerizes unconjugated bilirubin into water-soluble lumirubin excreted in <mark>stool and urine</mark>! Essential rules: <mark>expose maximum bare skin</mark> (diaper only—NO swaddle!), <mark>zero creams/oils</mark> (burns skin under high-intensity LED!), <mark>opaque eye patches</mark> (protect retinas), <mark>feed Q2–3H</mark> to promote stool bilirubin clearance (<mark>loose green stools expected</mark>) and replace insensible water loss!',
    distractorAudit: {
      A: 'Skin Burn Hazard: Lotions/oils absorb heat and fry sensitive newborn skin under phototherapy lights!',
      B: 'Correct Safety Protocol: Eye shields + full skin exposure + zero oil + frequent hydration/turning.',
      C: 'Blocks Therapy: Phototherapy lights cannot penetrate blankets to convert bilirubin!',
      D: 'Worsens Bilirubin Retention: Plain water/D5W lacks protein/fat needed to stimulate peristalsis and pass meconium/stool bilirubin!'
    },
    masteryRule: 'Phototherapy = Eye Shields ON (Lights ON) + Bare Skin Except Diaper + NO Lotions + Frequent Milk Feeds (Passes Bilirubin in Stool)!'
  },
  {
    id: 'obp-fn-15',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'An infant at 39 weeks gestation born via precipitous vaginal birth undergoes <mark>1-minute APGAR scoring</mark>: HR 128 bpm, strong vigorous cry, active flexion of all limbs, vigorous grimace/cough on suctioning, and pink body with bluish hands/feet. Which scores match correctly? <mark>Select all that apply.</mark>',
    cues: 'APGAR Scoring Mastery | <mark>HR > 100 (2), Strong Cry (2), Active Flexion (2), Grimace/Cry Reflex (2), Acrocyanosis Body Pink/Extremities Blue (1) = Total 9</mark>',
    options: [
      { key: 'A', text: '<mark>Heart rate 128 bpm scores 2 points</mark>.' },
      { key: 'B', text: '<mark>Strong vigorous cry scores 2 points for respiratory effort</mark>.' },
      { key: 'C', text: '<mark>Active motion/well-flexed extremities scores 2 points for muscle tone</mark>.' },
      { key: 'D', text: '<mark>Pink body with blue extremities (acrocyanosis) scores 1 point for color, making total APGAR = 9</mark>.' },
      { key: 'E', text: 'Acrocyanosis scores 0 points, making the infant severely depressed with APGAR 4.' }
    ],
    correctKeys: ['A', 'B', 'C', 'D'],
    pathoRationale: 'Know exact APGAR scoring (0, 1, 2 across 5 categories at 1 and 5 min): <mark>A</mark>ppearance (0 blue/pale, 1 body pink/extremities blue = acrocyanosis, 2 all pink), <mark>P</mark>ulse (0 absent, 1 < 100, 2 ≥ 100), <mark>G</mark>rimace (0 none, 1 grimace, 2 cough/sneeze/cry), <mark>A</mark>ctivity (0 limp, 1 some flexion, 2 active), <mark>R</mark>espiration (0 absent, 1 weak/slow, 2 good cry). Total = <mark>9</mark> (normal 7–10)!',
    distractorAudit: {
      A: 'Correct Score: HR ≥ 100 bpm = 2.',
      B: 'Correct Score: Good strong cry = 2.',
      C: 'Correct Score: Active well-flexed motion = 2.',
      D: 'Correct Score: Acrocyanosis = 1 → 2+2+2+2+1 = 9 (Reassuring routine care!).',
      E: 'Incorrect Math: Totally pale/blue body is 0; acrocyanosis is 1 and very common at 1 min.'
    },
    masteryRule: 'APGAR = HR ≥ 100 (2) + Strong Cry (2) + Active Tone (2) + Vigorous Reflex (2) + Acrocyanosis (1) = 9/10!'
  },
  {
    id: 'obp-fn-16',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>postpartum BUBBLE-HE findings</mark> represent NORMAL involution rather than an emergency complication? <mark>Select all that apply.</mark>',
    cues: 'Postpartum BUBBLE-HE Assessment | <mark>Firm Midline Fundus Descending ~1 cm/Day, Lochia Rubra Days 1–3, WBC up to 20–25k, Diaphoresis/Diuresis</mark>',
    options: [
      { key: 'A', text: '<mark>Firm midline fundus palpated at the level of the umbilicus on postpartum day 1, descending ~1 cm (fingerbreadth) daily</mark>.' },
      { key: 'B', text: '<mark>Dark-red Lochia Rubra without foul odor and without large clots (> plum/golf-ball size) on days 1–3</mark>.' },
      { key: 'C', text: '<mark>Marked postpartum night sweating (diaphoresis) and heavy diuresis shedding pregnancy fluid</mark>.' },
      { key: 'D', text: 'Warm tender unilateral calf swelling (+4 cm difference) with localized chest pain.' },
      { key: 'E', text: '<mark>Mild transient temperature up to 100.4°F (38°C) within first 24 hours from labor exertion/dehydration</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Distinguish <mark>normal physiologic puerperium</mark> from pathology: firm midline fundus drops <mark>1 cm/day</mark>; lochia progresses <mark>Rubra (1–3d) → Serosa (4–10d) → Alba (11+d)</mark> (never goes backward to bright rubra after serosa!); mild physiologic WBC ~20–25k, heavy diuresis/diaphoresis days 2–5, and T ≤ 38.0°C in first 24 hr are normal. <mark>DVT/PE leg swelling + chest pain</mark> is an emergency!',
    distractorAudit: {
      A: 'Normal Involution: Firm midline descending 1 cm/day (impalpable by ~day 10–14).',
      B: 'Normal Lochia: Rubra with fleshy earthy smell for first 3 days is normal.',
      C: 'Normal Fluid Shift: Rapid drop in estrogen/progesterone sheds 2–3 L extracellular fluid via diuresis/sweat.',
      D: 'DVT/PE Emergency: Unilateral warm swollen calf + pleuritic chest pain = venous thromboembolism!',
      E: 'Normal First 24 Hr: Fever ≥ 100.4°F AFTER 24 hours on two occasions = puerperal infection!'
    },
    masteryRule: 'Postpartum Normal = Firm Midline (-1 cm/day) + Rubra→Serosa→Alba + Diuresis/Sweat! Alert = > 1 Pad/Hr, Foul Lochia, Fever > 38°C After 24 Hr, Unilateral Leg Pain!'
  },
  {
    id: 'obp-fn-17',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'During <mark>shoulder dystocia</mark> when the fetal head retracts tightly against the perineum ("<mark>turtle sign</mark>") after delivery of the head, which actions are <mark>SAFE and PRIORITY</mark>? <mark>Select all that apply.</mark>',
    cues: 'Shoulder Dystocia Emergency | <mark>Turtle Sign → Call Help, McROBERTS Maneuver (Flex Knees Tight to Abdomen) + Suprapubic Pressure (NEVER Fundal Pressure!)</mark>',
    options: [
      { key: 'A', text: '<mark>Perform the McRoberts maneuver immediately (hyperflex maternal thighs tightly back toward abdomen/chest)</mark>.' },
      { key: 'B', text: '<mark>Apply firm SUPRAPUBIC pressure just above the symphysis pubis to dislodge the anterior shoulder</mark>.' },
      { key: 'C', text: 'Push firmly downward directly on the top of the uterine fundus (fundal pressure).' },
      { key: 'D', text: '<mark>Call emergency team/NICU and note exact time of head delivery</mark>.' },
      { key: 'E', text: '<mark>Inspect the newborn post-delivery for fractured clavicle or brachial plexus (Erb-Duchenne palsy / absent Moro on affected arm)</mark>.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Know the #1 OB emergency trap: <mark>Turtle sign = Shoulder Dystocia</mark>! Immediate duo = <mark>McROBERTS (flex thighs tight to abdomen to flatten sacrum) + SUPRAPUBIC pressure</mark>! <mark>NEVER apply FUNDAL pressure</mark>—pushing on the fundus drives the stuck shoulder EVEN DEEPER behind the pubic bone, causing uterine rupture and severe brachial plexus/hypoxic brain injury!',
    distractorAudit: {
      A: 'Correct #1 Maneuver: McRoberts widens pelvic outlet diameter without injuring fetus.',
      B: 'Correct #2 Maneuver: Suprapubic pressure rotates/pushes anterior shoulder out from under pubic symphysis.',
      C: 'FATAL TRAP: Fundal pressure wedges the shoulder tighter and risks uterine rupture + fatal hypoxia!',
      D: 'Correct Team Action: Summon resuscitation/OB team and time head-to-body interval.',
      E: 'Correct Post-Birth Check: Assess Moro symmetry and clavicle crepitus (shoulder dystocia complications).'
    },
    masteryRule: 'Shoulder Dystocia ("Turtle Sign") = McROBERTS + SUPRAPUBIC Pressure! ABSOLUTE ZERO FUNDAL PRESSURE!'
  },
  {
    id: 'obp-fn-18',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Take Action',
    stem: 'Which <mark>pre-op and post-op priorities</mark> apply across pediatric respiratory & cardiac emergencies (<mark>Epiglottitis, RSV Bronchiolitis, RSV Contact/Droplet Isolation, Ventricular Septal Defect with Digoxin</mark>)? <mark>Select all that apply.</mark>',
    cues: 'Peds Cardiorespiratory Mastery | <mark>Hold Digoxin Infant HR < 90–110 bpm, Palivizumab High-Risk RSV, Contact+Droplet for RSV, Humidified Cool Mist</mark>',
    options: [
      { key: 'A', text: '<mark>Count full 1-minute APICAL pulse before giving digoxin to an infant and hold if HR < 90–110 bpm per order</mark>.' },
      { key: 'B', text: '<mark>Place infants hospitalized with RSV bronchiolitis on CONTACT + DROPLET precautions (gown/gloves/mask, cohort if needed) with gentle nasal suctioning</mark>.' },
      { key: 'C', text: 'Give an infant a missed dose of digoxin twice on the next scheduled dose if the baby spat out part of a feed.' },
      { key: 'D', text: '<mark>Assess digoxin toxicity signs in toddlers/infants: nausea/vomiting, poor feeding, and sudden bradycardia</mark>.' },
      { key: 'E', text: '<mark>Check potassium level on furosemide + digoxin therapy because hypokalemia precipitates fatal digoxin arrhythmias</mark>.' }
    ],
    correctKeys: ['A', 'B', 'D', 'E'],
    pathoRationale: 'Integrate Peds Cardiology & RSV cleanly: (1) <mark>Digoxin infant apical hold < 90–110 bpm</mark> (children < 70; adults < 60), count full <mark>60 seconds</mark>, watch <mark>vomiting/bradycardia + hypokalemia</mark> from furosemide, NEVER double-dose missed/vomited doses! (2) <mark>RSV spreads strongly on surfaces & droplets</mark> → strict hand hygiene, <mark>Contact + Droplet</mark>, bulb suction before feeds!',
    distractorAudit: {
      A: 'Correct Safety Check: Full 1-minute apical pulse prior to pediatric digoxin; infant threshold ~90–110 bpm.',
      B: 'Correct Infection Control: RSV survives hours on surfaces/hands + spreads via respiratory droplets.',
      C: 'Toxicity Error: NEVER double or repeat vomited digoxin doses without provider direction!',
      D: 'Correct Toxicity Assessment: GI refusal/vomiting + bradycardia are early peds digoxin toxicity cues.',
      E: 'Correct Electrolyte Law: Low K+ sensitizes myocardium to lethal digoxin toxicity.'
    },
    masteryRule: 'Peds Digoxin = 1-Min Apical Pulse (Hold < 90–110 Infant!) + Watch Vomiting/Low K+ + Never Double Vomited Dose!'
  },
  {
    id: 'obp-fn-19',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Analyze Cues',
    stem: 'Which maternal <mark>danger signs during pregnancy</mark> demand urgent provider evaluation rather than routine prenatal reassurance? <mark>Select all that apply.</mark>',
    cues: 'Prenatal Danger Signs | <mark>Visual Scotoma/Blurred Vision + Frontal Headache + Epigastric/RUQ Pain + Decreased Fetal Kicks + Sudden Gush of Fluid</mark>',
    options: [
      { key: 'A', text: '<mark>Persistent severe frontal headache, scotomata (flashing lights/spots), and epigastric/RUQ pain at 33 weeks</mark>.' },
      { key: 'B', text: '<mark>Sudden painless gush of clear fluid before 37 weeks (PPROM)</mark>.' },
      { key: 'C', text: '<mark>Marked decrease in fetal kick counts (< 10 distinct movements in 2 hours)</mark>.' },
      { key: 'D', text: 'Mild dependent ankle swelling at 36 weeks relieved by elevating feet overnight.' },
      { key: 'E', text: '<mark>Dysuria, flank pain, and fever 101.8°F</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Visual spots + headache + <mark>RUQ/epigastric pain</mark> = impending <mark>eclampsia / HELLP liver capsule distension</mark>! Early fluid gush = <mark>PPROM</mark> (cord prolapse/chorioamnionitis risk). <mark>< 10 kicks in 2 hours</mark> needs NST/BPP. Unrelenting dependent/facial/hand puffiness = abnormal; mild ankle swelling eased overnight by elevation is physiologic.',
    distractorAudit: {
      A: 'Correct Danger Sign: Classic severe preeclampsia / HELLP / eclampsia aura!',
      B: 'Correct Danger Sign: Preterm premature rupture of membranes—check FHR & infection!',
      C: 'Correct Danger Sign: Decreased fetal movement requires prompt nonstress test/BPP.',
      D: 'Normal Finding: Mild physiologic pedal edema resolving overnight with elevation/rest is benign.',
      E: 'Correct Danger Sign: Acute pyelonephritis in pregnancy triggers preterm labor and sepsis!'
    },
    masteryRule: 'Pregnancy Red Flags = Visual Aura/Headache/RUQ Pain (Eclampsia/HELLP!) + Gush Fluid + < 10 Kicks/2 Hr + Fever/Flank Pain!'
  },
  {
    id: 'obp-fn-20',
    domains: ['ob-peds-final'],
    type: 'sata',
    ncjmm: 'Generate Solutions',
    stem: 'Which <mark>safe infant sleep and car-seat safety rules</mark> prevent Sudden Infant Death Syndrome (<mark>SIDS</mark>) and motor vehicle trauma? <mark>Select all that apply.</mark>',
    cues: 'Infant Safe Sleep & Car Seat Law | <mark>Supine Back to Sleep, Firm Bare Crib, Room-Share (NO Bed-Share), Rear-Facing ≥ 2 Yr at 45° + Chest Clip Armpit Level</mark>',
    options: [
      { key: 'A', text: '<mark>Place infant on their BACK (supine) for every nap and night sleep on a firm, flat mattress</mark>.' },
      { key: 'B', text: '<mark>Keep the crib 100% free of loose blankets, crib bumpers, stuffed animals, and pillows</mark>.' },
      { key: 'C', text: '<mark>Room-share with infant’s own bassinet/crib next to parents’ bed (avoid bed-sharing) and maintain smoke-free home</mark>.' },
      { key: 'D', text: 'Secure chest harness clip over the lower belly and remove baby from puffy winter coat straps—wait, leave puffy snowsuit under the harness.' },
      { key: 'E', text: '<mark>Keep infant car seat REAR-FACING in the back middle/outboard seat at ~45° angle until at least age 2 (or max height/weight), with chest clip at ARMPIT level</mark>.' }
    ],
    correctKeys: ['A', 'B', 'C', 'E'],
    pathoRationale: 'Know AAP Safe Sleep & Car Seat rules cold: <mark>BACK to sleep</mark>, firm bare mattress (zero bumpers/blankets/toys—use wearable sleep sack), <mark>room-share NO bed-share</mark>, offer pacifier at sleep onset, smoke-free air, <mark>REAR-FACING in back seat at 45° with chest retainer clip at ARMPIT/axilla level</mark> (and NEVER buckle over bulky winter coats—drape blanket OVER the fastened straps!).',
    distractorAudit: {
      A: 'Correct SIDS Rule: Supine positioning dramatically slashes SIDS.',
      B: 'Correct SIDS Rule: Bare firm surface stops suffocation/entrapment.',
      C: 'Correct SIDS Rule: Room-sharing (separate surface) + smoke-free household.',
      D: 'Fatal Car Seat Error: Bulky puffy winter coats compress in a crash leaving slack straps that eject the infant, and belly clips cause internal organ laceration!',
      E: 'Correct Car Seat Law: Rear-facing in back seat ≥ 2 yr (or seat max) + armpit-level chest clip.'
    },
    masteryRule: 'SIDS + Car Seat: BACK to Sleep + Firm Bare Crib + Room-Share Only | Car Seat REAR-Facing Back Seat (Armpit Clip, NO Bulky Coats)!'
  }
];
