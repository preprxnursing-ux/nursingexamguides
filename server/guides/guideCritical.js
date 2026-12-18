// Critical Care & ICU Strategic Blended Study Guides
// Covers: crit-cardiac, crit-hf-shock, crit-resp-vent, crit-endocrine, crit-renal, crit-neuro
// Zero AI/medical disclaimers. Pure pathophysiology, hold limits, comparison matrices & exam priority algorithms.

export const GUIDES_CRITICAL = {
  'crit-cardiac': {
    pathophysiology: [
      '<strong>Acute Coronary Syndrome &amp; Inferior/RV STEMI Trap</strong>: ST elevation in <mark>Leads II, III, aVF</mark> marks inferior wall infarction (RCA), which often extends into the <mark>Right Ventricle (check right-sided V4R!)</mark>—making the heart critically <mark>PRELOAD-DEPENDENT</mark> (<mark>Nitroglycerin/Morphine crash BP into shock!</mark>).',
      '<strong>Cardiac Tamponade (<mark>Beck Triad</mark>)</strong>: Blood compresses ventricles inside stiff pericardium causing <mark>Hypotension (narrow pulse pressure) + Distended JVD + Muffled Heart Sounds</mark> + <mark>Pulsus Paradoxus (&gt; 10 mmHg SBP drop on inspiration)</mark> + sudden <mark>post-CABG chest tube clot stop (0 mL/hr!)</mark> → <mark>STAT Pericardiocentesis</mark>!',
      '<strong>Aortic Dissection</strong> (<mark>"Tearing/Ripping" chest-to-interscapular pain + unequal arm BPs</mark>) requires slashing shear dp/dt FIRST via <mark>IV Beta-Blocker (Esmolol/Labetalol, HR &lt; 60) BEFORE Nicardipine (SBP 100–120)</mark>—and ZERO anticoagulants/tPA!'
    ],
    holdLimits: [
      { drug: 'Adenosine 6 mg / Amiodarone / MgSO4', className: 'ACLS Antiarrhythmics', holdLimit: 'Never give Adenosine slowly (<mark>half-life &lt; 10 sec!</mark>); NEVER push <mark>Amiodarone</mark> into QTc-prolonged Torsades de Pointes!', rescue: 'Stable SVT → <mark>Adenosine 6 mg SLAM (1–2s) + instant 20 mL NS flush</mark>; Torsades (twisting VT!) → <mark>IV Magnesium Sulfate 1–2 g STAT</mark>', cue: 'Warn awake SVT patient of ~3–6s asystole/flushing pause during adenosine conversion' },
      { drug: 'Nitroglycerin Hold in Inferior/RV MI', className: 'ACS Preload Trap', holdLimit: 'HOLD Nitroglycerin/Morphine if <mark>V4R ST elevation (RV infarct)</mark>, <mark>SBP &lt; 90 mmHg</mark>, or recent <mark>Sildenafil/Tadalafil (24–48h)</mark>', rescue: 'Infuse gentle <mark>0.9% NS preload bolus</mark> + rush to Primary PCI (&lt; 90 min door-to-balloon)', cue: 'Chew non-enteric Aspirin 324 mg STAT + apply O2 ONLY if SpO2 &lt; 90%' },
      { drug: 'Atrial Fibrillation Pre-Cardioversion Anticoagulation', className: 'Embolic Stroke Guard', holdLimit: 'DO NOT electively cardiovert AFib lasting <mark>&gt; 48 hr / unknown duration</mark> without clearing left atrial appendage clot first!', rescue: 'Perform <mark>TEE</mark> OR anticoagulate <mark>≥ 3 wk BEFORE + 4 wk AFTER</mark> cardioversion', cue: 'Unstable RVR w/ hypotension/chest pain → <mark>SYNCHRONIZED Cardioversion</mark> immediately!' }
    ],
    comparisonTitle: 'Dysrhythmia Rescue, Pacemakers & Swan-Ganz Hemodynamic Matrix',
    comparisonHeaders: ['Rhythm / Parameter', 'Diagnostic Waveform / Norm', 'Mechanism / Trap', 'Immediate ICU Intervention'],
    comparisonRows: [
      ['<mark>VFib / Pulseless VTach</mark>', 'Chaotic / wide regular without pulse', 'Zero cardiac output; Sync button fails!', '<mark>CPR + UNSYNCHRONIZED Defibrillation STAT</mark> → Epi Q3–5m → Amiodarone 300'],
      ['<mark>Unstable VT / AFib WITH Pulse</mark>', 'Rhythm w/ pulse + BP 74/42 / chest pain', 'Unsync shock risks R-on-T VFib arrest', '<mark>SYNCHRONIZED Cardioversion</mark> (verify R-wave sync dot!) + brief sedation'],
      ['<mark>3rd-Degree AV Block</mark>', '"<mark>P’s &amp; Q’s Don’t Agree!</mark>" (HR 34, BP 74/42)', 'Atropine fails infranodal complete block', '<mark>TRANSCUTANEOUS PACING STAT</mark> (confirm pulse capture!) + Dopamine/Epi'],
      ['<mark>Pacemaker Malfunctions</mark>', 'No spike (Fail Pace); <mark>Spike w/o QRS (Fail Capture)</mark>; Spike on T (Fail Sense)', 'Fail-to-sense fires into vulnerable T wave', 'Fail capture: turn <mark>LEFT side</mark>, ↑ mA; Home: NO arm above shoulder 4–6 wk!']
    ],
    algorithm: [
      '1. Swan-Ganz Hemodynamics (<mark>CVP 2–8 | PAWP 6–12 | CO 4–8 | SVR 800–1200</mark>): Low CVP/PAWP + High SVR = <mark>Hypovolemic</mark>; High CVP/PAWP (&gt; 18) + Low CO = <mark>Cardiogenic</mark>; Very Low SVR (&lt; 700) = <mark>Septic</mark>.',
      '2. A-Line Low Reading Check: <mark>Treat PATIENT + manual cuff BP FIRST!</mark> Then check kinks/clots, <mark>300 mmHg pressure bag</mark>, level & zero transducer to <mark>Phlebostatic Axis (4th ICS mid-AP chest)</mark>—NEVER inject meds into arterial lines!',
      '3. Post-PCI Femoral Groin Check: Keep leg straight, check pulses/color/temp/groin Q15m; <mark>sudden hypotension + flank/back pain</mark> = <mark>Retroperitoneal Bleed</mark>; <mark>absent pedal pulse + cool pale toes</mark> = emergency arterial occlusion!',
      '4. Hyperkalemia vs Hypokalemia ECG: High K+ = <mark>Peaked T waves → Wide QRS</mark> (IV Ca Gluconate!); Low K+ = <mark>Flat T + U Wave</mark>; Hypocalcemia = <mark>Long QT</mark>.'
    ],
    cueCallouts: [
      'Asystole / PEA Golden Rule: <mark>NEVER shock Asystole or PEA!</mark> Perform continuous high-quality CPR + Epinephrine 1 mg STAT + aggressively hunt reversible <mark>H’s &amp; T’s</mark> (Hypovolemia, Hypoxia, H+ Acidosis, Hypo/Hyper K+, Hypothermia, Tension Pneumo, Tamponade, Toxins, Thrombosis)!',
      'PAWP Balloon Safety Rule: Never leave a Pulmonary Artery Swan-Ganz wedge balloon inflated continuously between checks—triggers lethal <mark>pulmonary infarction or PA rupture</mark>!'
    ]
  },

  'crit-hf-shock': {
    pathophysiology: [
      '<strong>Shock Progression Trap</strong>: <mark>HYPOTENSION (&lt; 90 SBP) IS A LATE SIGN (Stage 3 Progressive)</mark>! Catch shock early in <mark>Stage 2 Compensatory</mark> via <mark>tachycardia, cool clammy skin, narrowed pulse pressure, restlessness, tachypnea, &amp; oliguria (&lt; 30 mL/hr)</mark>.',
      '<strong>The 5 Shock Profiles</strong>: <mark>Hypovolemic</mark> (empty low CVP/PAWP, cold); <mark>Cardiogenic</mark> (full high CVP/PAWP &gt; 18, crackles, cold); <mark>Septic</mark> (warm early, very LOW SVR &lt; 700); <mark>Anaphylactic</mark> (stridor/hives/low SVR); <mark>Neurogenic (SCI ≥ T6!)</mark> = ONLY shock showing <mark>HYPOTENSION + BRADYCARDIA + WARM DRY SKIN</mark>!',
      '<strong>Continuous-Flow LVAD (<mark>HeartMate 3</mark>) Physiology</strong>: Awake perfusing LVAD patients normally have <mark>ZERO palpable radial pulse</mark> and failed standard automated cuffs—verify perfusion by <mark>alert mentation, continuous left-chest mechanical HUM, &amp; Doppler MAP (goal 70–85 mmHg)</mark>!'
    ],
    holdLimits: [
      { drug: 'Dobutamine / Milrinone (Cardiogenic Shock)', className: 'ICU Positive Inotropes', holdLimit: 'Avoid large 2–3 L fluid boluses when <mark>PAWP &gt; 18 &amp; lungs crackle</mark>; watch <mark>Milrinone hypotension &amp; ventricular arrhythmias</mark>!', rescue: 'Add <mark>Norepinephrine</mark> if MAP drops &lt; 65 mmHg; check K+/Mg++ on continuous telemetry', cue: 'Milrinone works even on patients taking chronic Beta-Blockers!' },
      { drug: 'Norepinephrine / Dopamine Peripheral Guard', className: 'Extravasation Necrosis Law', holdLimit: 'Infuse via verified central line; wean slowly (<mark>never shut off suddenly!</mark>); check peripheral IV site Q15m', rescue: 'Blanched cold painful leak → STOP infusion, aspirate, inject <mark>PHENTOLAMINE SQ</mark> into tissue (NO ice!)', cue: 'Confirm target MAP <mark>≥ 65 mmHg</mark> via arterial line/frequent cuff' },
      { drug: 'Sacubitril-Valsartan (Entresto / ARNI)', className: 'HFrEF Guideline Pillar', holdLimit: 'STRICT <mark>36-HOUR WASHOUT</mark> required after stopping ACE inhibitor (Lisinopril) BEFORE starting Entresto (<mark>fatal angioedema risk!</mark>)', rescue: '4 Survival Pillars: <mark>ARNI + Carvedilol/Metoprolol Succinate + Spironolactone + SGLT2i</mark>', cue: 'Avoid NSAIDs, Pioglitazone, &amp; Verapamil/Diltiazem in HFrEF!' }
    ],
    comparisonTitle: 'Acute Pulmonary Edema, IABP & Mechanical Support Matrix',
    comparisonHeaders: ['Crisis / Device', 'Diagnostic Cues / Timing', 'Priority Mechanism / Hazard', 'Immediate Bedside Action'],
    comparisonRows: [
      ['<mark>Flash Pulmonary Edema</mark>', 'Bolt upright, RR 36, <mark>pink frothy sputum</mark>, diffuse crackles, BP 188/104', 'Severe alveolar fluid drowning from acute LV backup', '<mark>High-Fowler legs dangling + BiPAP/O2 + IV Nitroglycerin + IV Furosemide</mark>'],
      ['<mark>Anaphylactic Shock</mark>', 'Seconds post-contrast/antibiotic: <mark>stridor, tongue swelling, hives, BP 64/34</mark>', 'Mast-cell airway angioedema + distributive collapse', '<mark>STOP infusion + IM EPINEPHRINE 0.3–0.5 mg outer thigh STAT</mark> + airway/NS!'],
      ['<mark>Intra-Aortic Balloon (IABP)</mark>', 'Inflates <mark>DIASTOLE</mark> (coronaries); Deflates pre-<mark>SYSTOLE</mark> (afterload)', 'Migration blocks <mark>LEFT Radial</mark> (up) or <mark>Renal UOP</mark> (down); <mark>Blood in helium tube = tear!</mark>', 'Keep femoral leg straight, <mark>HOB ≤ 30°</mark>; if blood in helium → <mark>STOP STAT</mark>; no paused &gt; 30m!'],
      ['<mark>LVAD Thrombosis / Power</mark>', 'Awake NO radial pulse normal; <mark>TEA urine + LDH jump</mark> = pump clot!', 'Never unplug BOTH batteries at once or compress chest if awake!', 'Check <mark>Doppler MAP 70–85</mark> + apical HUM; swap ONE battery/power at a time!']
    ],
    algorithm: [
      '1. Post-ROSC Cardiac Arrest Care: Prevent hyperthermia rigorously via <mark>TTM (32–36°C / zero fever ≥ 37.7°C)</mark>, titrate O2 carefully (<mark>SpO2 92–98%</mark> avoiding hyperoxia!), sustain <mark>MAP ≥ 65 mmHg</mark>.',
      '2. Hypovolemic Hemorrhagic Resuscitation: Dual <mark>16–18G IVs + Warmed Isotonic 0.9% NS / LR → 1:1:1 RBC:FFP:Platelets</mark> + control bleeding + flat/modified leg lift (avoid deep Trendelenburg head-down!).',
      '3. Chronic Heart Failure Home Catch: Daily morning weight <mark>post-void pre-breakfast</mark> → Call MD for <mark>≥ 2–3 lb in 24 hr OR ≥ 5 lb in 1 wk</mark> + low-Na+ diet (watch hidden KCl salt substitutes on Spiro+ACEi!).',
      '4. Shock Reversal Proof: Track <mark>clearing serum Lactate (&lt; 2.0)</mark> + <mark>UOP ≥ 30 mL/hr</mark> + <mark>MAP ≥ 65</mark> + clearing cognition!'
    ],
    cueCallouts: [
      'Anaphylaxis Medication Order Trap: NEVER wait to push antihistamines (diphenhydramine) or IV steroids before <mark>IM Epinephrine</mark>—epinephrine is the ONLY drug opening laryngeal edema in seconds!',
      'Left vs Right HF Diagnostic Reminder: <mark>Left = Lungs</mark> (orthopnea, PND, pink froth, S3); <mark>Right = Rest</mark> (JVD, ascites, hepatomegaly, ankle edema).'
    ]
  },

  'crit-resp-vent': {
    pathophysiology: [
      '<strong>Acute Respiratory Distress Syndrome (ARDS)</strong>: Sepsis/trauma triggers alveolar-capillary leak causing non-cardiogenic diffuse white-out edema (<mark>normal PAWP &lt; 18 mmHg</mark>) and refractory hypoxemia (<mark>PaO2/FiO2 ≤ 300</mark>).',
      '<strong>Ventilator Pressures &amp; High PEEP Risks</strong>: Lung-protective ventilation restricts <mark>Tidal Volume to 4–6 mL/kg Ideal Body Weight (by HEIGHT!)</mark> and plateau pressure ≤ 30 cmH2O; raising <mark>PEEP &gt; 10–15 cmH2O</mark> recruits collapsed alveoli yet compresses vena cava dropping <mark>BP (hypotension)</mark> and risking <mark>tension pneumothorax</mark>!',
      '<strong>Ventilator Alarms ("DOPE" vs Leak)</strong>: <mark>HIGH-Pressure Alarm</mark> = Resistance/Blockage (<mark>D</mark>islodged, <mark>O</mark>bstruction bite/mucus/kink/water, <mark>P</mark>neumothorax, <mark>E</mark>quipment); <mark>LOW-Pressure Alarm</mark> = Air Leak (<mark>circuit popped disconnected / ETT cuff leak / extubation</mark>)!'
    ],
    holdLimits: [
      { drug: 'Spontaneous Breathing Trial (SBT) Abort Criteria', className: 'Ventilator Weaning Gate', holdLimit: 'STOP SBT immediately &amp; return to rest mode if <mark>RR &gt; 35/min, SpO2 &lt; 90%, HR jump &gt; 20% / &gt; 130, sweat/agitation, paradoxical belly breathing, or RSBI &gt; 105</mark>', rescue: 'Verify <mark>RSBI &lt; 105</mark>, strong cough, minimal secretions, &amp; <mark>positive Cuff-Leak test</mark> pre-extubation!', cue: 'Never extubate deeply sedated RASS -4 client lacking gag/head-lift!' },
      { drug: 'Post-Extubation Stridor Rescue', className: 'Laryngeal Edema Emergency', holdLimit: 'Mild hoarseness expected; <mark>INSPIRATORY STRIDOR + retractions</mark> = airway sealing STAT!', rescue: 'Sit upright, cool humidified O2, <mark>STAT Nebulized Racemic Epinephrine + IV Dexamethasone</mark> + re-intubation box!', cue: 'Keep airway/re-intubation cart right outside room after extubation!' },
      { drug: 'High-Risk Trach &amp; Chest Tube Taboos', className: 'Airway/Thorax Bans', holdLimit: 'NEVER push routine saline down ETT pre-suction; NEVER clamp leaking chest tubes routinely; NEVER force pull/jam fresh &lt; 7d decannulated trach!', rescue: 'Keep spare <mark>same-size + 1-size smaller trach + obturator</mark>, &amp; <mark>Vaseline gauze + sterile water bottle</mark> at bedside!', cue: 'Two-person neck tie swaps cleanly; 1-finger fit beneath ties' }
    ],
    comparisonTitle: 'ICU Airway, Chest Tube & Oxygen Crisis Blueprint',
    comparisonHeaders: ['Crisis / Equipment', 'Confirmed Detection Clue', 'Common Board Trap', 'Immediate ICU Intervention'],
    comparisonRows: [
      ['<mark>ETT Initial Confirmation</mark>', 'Sustained <mark>WAVEFORM CAPNOGRAPHY (ETCO2)</mark> + equal breath sounds', 'Fog mist in tube occurs even inside stomach!', 'Check silent epigastrium + bilateral chest rise → <mark>CXR 2–5 cm above carina</mark>'],
      ['<mark>High-Pressure Vent Alarm</mark>', 'Peak pressure spikes + SpO2 84%', 'Silencing alarm without looking at patient/ETT!', 'Assess lung sounds/DOPE → suction/bite-block → <mark>DISCONNECT &amp; Bag 100% O2</mark> if unstable!'],
      ['<mark>Chest Tube Water-Seal</mark>', 'Gentle <mark>tidaling = NORMAL</mark>; <mark>CONTINUOUS bubbling = AIR LEAK</mark>', 'Wet Suction Chamber C IS supposed to bubble!', 'Off collection box? Dip <mark>2 cm in STERILE WATER</mark>; Out of chest? <mark>3-sided Vaseline gauze</mark>!'],
      ['<mark>ARDS Proning Protocol</mark>', 'P/F ratio &lt; 150 severe refractory hypoxia', 'Corneal ulcers, chest pressure wounds, pulled ETT', 'RT stabilizes ETT at head, <mark>lube/tape eyelids</mark>, pad face/knees, <mark>ECG pads on BACK</mark>!']
    ],
    algorithm: [
      '1. IHI VAP Prevention Bundle: <mark>HOB 30–45°</mark> + <mark>Daily Sedation Vacation + SBT screen</mark> + <mark>Oral 0.12% Chlorhexidine (CHG) care</mark> + GI stress-ulcer & DVT prophylaxis + subglottic drainage.',
      '2. Safe ETT Inline Suctioning: Pre-O2 100% (30–60s) → Advance closed catheter WITHOUT suction until resistance − 1 cm → Apply intermittent <mark>80–120 mmHg suction ONLY while withdrawing ≤ 10–15 seconds</mark>!',
      '3. Sudden Hypoxia + Unilateral Absent Breath Sounds + Tracheal Shift Away (post-subclavian central line / trauma) → <mark>Tension Pneumothorax</mark> → STAT needle decompression + chest tube!',
      '4. Massive Saddle Pulmonary Embolism (Hypoxia + Clear Lungs + Shock BP &lt; 90) → High-Fowler + High-flow O2 + IV Heparin / Systemic tPA or Catheter Embolectomy!'
    ],
    cueCallouts: [
      'Over-Ventilation Resp Alkalosis Check: Running ventilator minute ventilation too fast drops PaCO2 &lt; 25 (pH 7.56), lowering free ionized Ca++ → <mark>tingling lips/fingers, carpopedal tetany &amp; brain vasoconstriction</mark>—reduce set RR/Vt!',
      'Chest Tube Milking Ban: Aggressive stripping creates extreme negative pressures tearing pleura—coil straight/flat on bed without dependent U-loops!'
    ]
  },

  'crit-endocrine': {
    pathophysiology: [
      '<strong>DKA vs. HHS Biochemical Divergence</strong>: <mark>DKA (Type 1)</mark> = BG 300–700, <mark>pH &lt; 7.30, positive ketones, Kussmaul fruity breath</mark>; <mark>HHS (Type 2)</mark> = enough trace insulin stops fat ketosis yet lets glucose climb <mark>600–1,200+ mg/dL, Osmolality &gt; 320, severe dehydration coma, ZERO ketosis</mark>!',
      '<strong>Thyroid Storm vs. Myxedema Coma</strong>: <mark>Thyroid Storm</mark> = temp 104°F+, HR 160 AFib, delirium; <mark>Myxedema Coma</mark> = hypothermia 92°F, HR 40, hypoventilation CO2 narcosis, non-pitting swelling.',
      '<strong>Pheochromocytoma</strong> (adrenal catecholamine tumor) triggers episodic spikes of <mark>pounding headache, diaphoresis, tachycardia, &amp; BP 230/130</mark>; <strong>Post-Transsphenoidal Pituitary</strong> surgery monitors constantly for <mark>Diabetes Insipidus (huge pale urine)</mark> &amp; <mark>CSF Halo/glucose nasal drip</mark>!'
    ],
    holdLimits: [
      { drug: 'IV Regular Insulin (DKA Protocol)', className: 'Critical Electrolyte Gate', holdLimit: 'HOLD insulin &amp; replace IV KCl FIRST if initial <mark>K+ &lt; 3.3 mEq/L</mark>! Keep drip running even after BG &lt; 250 until <mark>ANION GAP CLOSES (≤ 12) &amp; pH &gt; 7.30!</mark>', rescue: 'Add <mark>D5 0.45% NS</mark> at BG 200–250; give first <mark>SubQ basal/bolus insulin 1–2 HOURS BEFORE</mark> turning off IV pump!', cue: '1. <mark>0.9% NS fluid bolus FIRST</mark> → 2. Check K+ → 3. IV Regular Insulin!' },
      { drug: 'Thyroid Storm Antithyroid &amp; Antipyretic Traps', className: 'Hyperthyroid Rescue Order', holdLimit: 'ALWAYS give <mark>PTU/Methimazole FIRST (wait ≥ 1 hr)</mark> BEFORE Potassium Iodide (<mark>Lugol’s/SSKI</mark>); NEVER give <mark>ASPIRIN</mark> (frees bound T4!)', rescue: 'Give <mark>Propranolol/Esmolol</mark> + PTU + Iodine (1h later) + <mark>Hydrocortisone</mark> + Acetaminophen/cooling blanket', cue: 'Aspirin kills in Thyroid Storm by displacing thyroxine off carrier proteins!' },
      { drug: 'Myxedema Coma &amp; Addisonian Crisis Twins', className: 'Combined Hormone Rescue', holdLimit: 'In Myxedema Coma, NEVER warm aggressively with hot blankets (shock!) or push sedatives/opioids; give <mark>IV Hydrocortisone ALONGSIDE IV Levothyroxine</mark>', rescue: 'Addison Crisis (<mark>Low BP, Low BG, Low Na+, HIGH K+</mark>) → <mark>IV Hydrocortisone + IV D5 0.9% NS STAT</mark>!', cue: 'Post-thyroidectomy bedside ALWAYS keeps <mark>IV Calcium Gluconate + Trach/Airway Kit</mark>!' }
    ],
    comparisonTitle: 'ICU Endocrine Crises & Neuro-Pituitary Matrix',
    comparisonHeaders: ['Endocrine Emergency', 'Hallmark Labs / Cues', 'Deadly Error to Avoid', 'Exact Priority ICU Sequence'],
    comparisonRows: [
      ['<mark>SIADH vs. Diabetes Insipidus</mark>', 'SIADH: Low UOP, <mark>High SG &gt; 1.030, Low Na+ seizures</mark>; DI: <mark>4–12 L urine, SG &lt; 1.005, High Na+</mark>', 'Giving water to SIADH or raising Na+ &gt; <mark>8–10 mEq/24h (ODS pons!)</mark>', 'SIADH: <mark>Restrict fluids + slow 3% NaCl</mark>; DI: <mark>Water + Desmopressin (DDAVP)</mark>'],
      ['<mark>Pheochromocytoma</mark>', 'Paroxysmal BP 236/128 + sweat + tachycardia + HA', '<mark>DO NOT palpate abdomen!</mark> Never beta-block BEFORE alpha-block!', '<mark>Phenoxybenzamine (Alpha) FIRST</mark> → Beta-blocker second pre-op'],
      ['<mark>Post-Thyroidectomy Tetany</mark>', 'Lip/finger tingling, <mark>+Trousseau/Chvostek, inspiratory stridor</mark>', 'Waiting on oral Ca pills during laryngeal spasm!', '<mark>IV Calcium Gluconate STAT</mark> + bedside trach tray; check nape behind neck for bleed!'],
      ['<mark>Transsphenoidal CSF Leak</mark>', 'Clear post-nasal drip + yellow <mark>Halo ring + Glucose+</mark>', 'No <mark>nose-blowing, straws, coughing, straining, or toothbrush</mark>!', 'HOB 30° + soft mouth swabs only + call neurosurgeon STAT!']
    ],
    algorithm: [
      '1. DKA Full Order: <mark>1 L 0.9% NS bolus → Check K+ (&lt; 3.3 = KCl FIRST; 3.3–5.2 = Regular Insulin IV + KCl once voiding) → BG 200–250 = Add D5 0.45% NS → Anion Gap ≤ 12 = SubQ overlap 1–2h BEFORE stopping IV drip!</mark>.',
      '2. Hypocalcemia ("CATS Go Numb") Alert: Convulsions, Prolonged QT Arrhythmias, Tetany (Chvostek/Trousseau), Stridor, Circumoral Numbness → IV Calcium Gluconate!',
      '3. Desmopressin (DDAVP) Over-Correction Check: Monitor daily weights, strict hourly I&amp;O, urine SG, &amp; serum Na+—if weight spikes and Na+ drops &lt; 130 with headache → <mark>HOLD DDAVP (water intoxication!)</mark>.',
      '4. Lifelong Addison Steroid Rule: Take AM/early PM with food, NEVER stop suddenly, double/triple dose for fever/illness/surgery, carry IM Solu-Cortef kit if vomiting!'
    ],
    cueCallouts: [
      '3% Hypertonic Saline ODS Law: "<mark>From low to high, your pons will die!</mark>" Correct chronic hyponatremia slowly (<mark>≤ 8–10 mEq/L in 24 hr</mark>) in ICU with Q2–4h serum Na+ checks to prevent irreversible Osmotic Demyelination Syndrome.',
      'DKA Potassium Paradox: Initial serum K+ in severe acidotic DKA often reads normal/high (4.8–5.5) while TOTAL BODY K+ is critically depleted—monitor BMP every 2 hr once insulin pushes K+ indoors!'
    ]
  },

  'crit-renal': {
    pathophysiology: [
      '<strong>Acute Kidney Injury Etiologies</strong>: <mark>Prerenal</mark> (hypovolemia/shock/triple whammy ACEi+Diuretic+NSAID → BUN:Cr ≥ 20:1, Urine Na+ &lt; 20, <mark>FENa &lt; 1%</mark>); <mark>Intrarenal ATN</mark> (prolonged ischemia, gentamicin/contrast, rhabdomyolysis myoglobin → BUN:Cr ~10:1, <mark>FENa &gt; 2%</mark>, <mark>muddy brown casts</mark>); <mark>Postrenal</mark> (obstructing stone/BPH → Foley/stent!).',
      '<strong>Urgent Emergent Dialysis ("AEIOU")</strong>: Refractory <mark>Acidosis (pH &lt; 7.1)</mark>, <mark>Electrolytes (K+ &gt; 6.5 ECG)</mark>, <mark>Intoxications (Lithium/Salicylates/Methanol)</mark>, <mark>Overload (Pulmonary Edema)</mark>, &amp; <mark>Uremia (Pericardial Friction Rub / Asterixis Encephalopathy)</mark>!',
      '<strong>CRRT vs. Hemodialysis</strong>: Continuous Renal Replacement Therapy (<mark>CRRT</mark>) filters gently 24/7 preserving MAP in vasopressor-dependent septic AKI (<mark>watch regional CITRATE-induced HYPOCALCEMIA — check systemic ionized Ca++! — + hypothermia + filter clotting</mark>).'
    ],
    holdLimits: [
      { drug: 'Hyperkalemia Cardiac Stabilization', className: '5-Step Emergency Rescue', holdLimit: 'K+ &gt; 6.0–6.5 or <mark>Peaked T / Widened QRS</mark> demands IMMEDIATE <mark>IV Calcium Gluconate FIRST</mark> (acts 1–3 min, does NOT drop serum K+!)', rescue: 'Shift K+ in w/ <mark>IV Regular Insulin + D50W &amp; Neb Albuterol</mark> (check Q1h fingerstick × 4h for delayed AKI hypoglycemia!); Excrete via <mark>Dialysis/Lasix/Patiromer</mark>', cue: 'Never push K+ into an oliguric patient!' },
      { drug: 'Pre-Dialysis Morning Med Holds &amp; Fistula Guard', className: 'Hemodialysis Safety', holdLimit: 'Verify &amp; hold <mark>antihypertensives/vasodilators</mark> &amp; dialyzable <mark>water-soluble antibiotics/vitamins</mark> until AFTER dialysis; ZERO BP/IV/labs on AV fistula arm!', rescue: 'Call vascular/nephrologist STAT if <mark>THRILL or BRUIT disappears</mark>!', cue: 'Track pre- vs dry weight; check <mark>Headache/Seizure (DDS)</mark> near end of 1st HD run!' },
      { drug: 'CKD Bone, Anemia &amp; Contrast Drugs', className: 'Nephroprotective Holds', holdLimit: 'Hold <mark>Metformin 48h</mark> w/ IV contrast; Hold <mark>Epoetin if Hgb ≥ 11–12 g/dL</mark> or BP crisis; avoid <mark>Nitrofurantoin (CrCl &lt; 30), NSAIDs, Fleet/Mg laxatives, Meperidine</mark>', rescue: 'Take <mark>Sevelamer / PhosLo WITH meals</mark>; confirm adequate Iron/Ferritin on Epogen', cue: 'Hydrate 0.9% NS pre/post IV iodinated contrast!' }
    ],
    comparisonTitle: 'Critical Renal Failures, Dialysis Complications & Transplant Matrix',
    comparisonHeaders: ['Condition / Complication', 'Diagnostic Cues / Microscopy', 'Immediate Pathologic Hazard', 'Priority ICU Intervention'],
    comparisonRows: [
      ['<mark>Dialysis Disequilibrium (DDS)</mark>', 'End of 1st fast HD: headache, nausea, restless, <mark>seizure</mark>', 'Fast blood BUN drop shifts osmotic water into brain → edema', 'Slow/stop dialysis immediately + neuro/seizure safety; run 1st runs short!'],
      ['<mark>PD Peritonitis vs Slow Drain</mark>', '<mark>CLOUDY bag</mark> + rebound/fever vs stopped 400 mL outflow', 'Bacterial peritonitis vs kinked tube / full constipated bowel', 'Cloudy = <mark>Culture STAT + IP/IV Abx</mark>; Slow = <mark>unkink + turn side + clear stool</mark>'],
      ['<mark>Obstructed Infected Stone</mark>', 'Flank-to-groin colic + <mark>fever 102.9°F + BP 84/48</mark>', 'Purulent urosepsis trapped behind stone (<mark>pyonephrosis</mark>)', 'Cultures + <mark>IV Abx STAT + urgent stent / percutaneous nephrostomy</mark> + strain urine!'],
      ['<mark>Acute Kidney Rejection</mark>', '<mark>Fever + Tender swollen iliac graft + ↑ Cr + Oliguria</mark>', 'T-cell / antibody graft destruction', 'Report transplant team STAT (high-dose IV steroids/biopsy); NO live vaccines!']
    ],
    algorithm: [
      '1. Hyperkalemia Arrhythmia Sequence: <mark>1. IV Calcium Gluconate (protects heart 1–3m) → 2. IV Regular Insulin + D50W + Albuterol (shifts K+ 15–30m) → 3. Hemodialysis / Diuretic / Binder (removes K+)</mark>.',
      '2. AKI Phase Flip Check: Oliguric (<mark>&lt; 400 mL/d = overload + High K+</mark>) → Diuretic (<mark>3–5 L/d = dehydration shock + LOW K+ / LOW Na+!</mark>).',
      '3. Post-TURP 3-Way CBI Clot Spasms: Check kinks → flush brisk clear <mark>0.9% NS ONLY (never water — avoids TURP hyponatremia!)</mark> → irrigate clots per order BEFORE giving oxybutynin/B&O spasms; never pull traction balloon!',
      '4. CAUTI Zero-Tolerance Bundle: Insert Foley strictly for valid indications, aseptic closed drainage <mark>bag below bladder off floor</mark>, daily removal review.'
    ],
    cueCallouts: [
      'Delayed AKI Hypoglycemia Trap: After pushing <mark>IV Regular Insulin + D50W</mark> for hyperkalemia in renal failure, insulin stays active hours longer because failed kidneys don’t clear insulin—check fingerstick glucose <mark>hourly × 4+ hr</mark>!',
      'CRRT Citrate Check: Always check <mark>systemic IONIZED CALCIUM</mark> frequently during regional citrate CRRT anticoagulation and infuse Ca++ via separate central lumen!'
    ]
  },

  'crit-neuro': {
    pathophysiology: [
      '<strong>Cerebral Perfusion Pressure (<mark>CPP = MAP − ICP</mark>)</strong> MUST stay <mark>≥ 60–70 mmHg</mark> (normal ICP 5–15 mmHg); if MAP 72 − ICP 26 = <mark>46 mmHg</mark>, severe brain ischemia kills neurons unless ICP drops and/or MAP rises!',
      '<strong>Stroke Differentiation ("Last Known Well")</strong>: Ischemic vs Hemorrhagic look clinically IDENTICAL at the bedside—always verify <mark>fingerstick glucose + STAT Non-Contrast Head CT (&lt; 20–25 min)</mark> BEFORE any aspirin/heparin/tPA!',
      '<strong>Autonomic Dysreflexia (<mark>SCI T6 or ABOVE!</mark>)</strong>: Noxious pelvic/skin signals below the lesion trigger uninhibited sympathetic arterial surge (<mark>BP 228/124, pounding headache, upper-chest flush/sweat, compensatory bradycardia 44</mark>) risking fatal hemorrhagic stroke within minutes!'
    ],
    holdLimits: [
      { drug: 'Alteplase / Tenecteplase (Stroke tPA)', className: 'Strict Stroke Thrombolysis', holdLimit: 'Time ≤ <mark>3–4.5 hr from Last Known Well</mark>; HOLD/lower gently <mark>BP &lt; 185/110 PRE-tPA</mark> &amp; keep <mark>&lt; 180/105 POST-tPA × 24h</mark>; EXCLUDE for CT blood, Plt &lt; 100k, INR &gt; 1.7/DOAC, neuro surgery &lt; 3 mo', rescue: 'Mid-infusion sudden headache/vomit/neuro drop → <mark>STOP tPA STAT + emergency Head CT</mark>; ZERO Aspirin/Heparin/Foley/NG × 24h post-tPA!', cue: 'Non-tPA ischemic stroke allows permissive HTN up to <mark>220/120</mark>!' },
      { drug: 'Nimodipine (SAH Vasospasm)', className: 'PO/NG ONLY Black Box', holdLimit: '<mark>BLACK BOX: NEVER administer Nimodipine IV</mark> (capsule liquid pushed IV causes instant fatal shock/arrest!)', rescue: 'Check BP prior; give orally/NG only for ruptured aneurysm "worst thunderclap headache" vasospasm', cue: 'Maintain aneurysm precautions: <mark>dim quiet room, HOB 30°, stool softeners, ZERO straining</mark>' },
      { drug: 'Mannitol / 3% Hypertonic Saline &amp; EVD', className: 'ICP Reduction', holdLimit: 'Hold Mannitol if <mark>Serum Osmolality &gt; 320 mOsm/kg</mark>, anuria, or acute crackles; NEVER flush EVD routinely; clamp EVD ONLY during bed height moves!', rescue: 'Infuse Mannitol via <mark>micron filter</mark>; level EVD accurately to <mark>TRAGUS OF EAR (Foramen of Monro)</mark>', cue: 'Avoid <mark>hypotonic D5W/0.45% NS</mark>, fever, PaCO2 &gt; 45, &amp; clustered painful suctioning!' },
      { drug: 'Carbidopa-Levodopa (Parkinson) &amp; MG Drug Bans', className: 'Neuro-Muscular Holds', holdLimit: 'NEVER hold/delay Sinemet unnecessarily OR give <mark>Haloperidol / Metoclopramide (Reglan)</mark> to Parkinson patients! Ban <mark>Magnesium, Aminoglycosides, Fluoroquinolones, &amp; Beta-Blockers</mark> in Myasthenia Gravis!', rescue: 'Give MG <mark>Pyridostigmine 30–60 min BEFORE meals</mark>; Crisis = Airway FIRST → <mark>SLUDGE/pinpoint = Cholinergic (Atropine!)</mark>', cue: 'GBS/MG airway warning = declining <mark>FVC (&lt; 15–20 mL/kg) &amp; NIF (weaker than -25)</mark> BEFORE SpO2 drops!' }
    ],
    comparisonTitle: 'Neurocritical Emergencies, Posturing & Cranial Differentiation Matrix',
    comparisonHeaders: ['Condition / Crisis', 'Cardinal Clinical / Exam Cue', 'Diagnostic / Position Nuance', 'Immediate ICU Priority Rescue'],
    comparisonRows: [
      ['<mark>Autonomic Dysreflexia</mark> (SCI ≥ T6)', '<mark>BP 228/124</mark>, pounding HA, upper sweat, <mark>HR 44</mark>', '85% caused by kinked Foley / full bladder; 2nd = impaction', '<mark>1. SIT UPRIGHT 90° STAT! → 2. Loosen clothes → 3. Fix Foley/Bladder FIRST → 4. Lidocaine rectal check!</mark>'],
      ['<mark>Basilar Skull Fracture</mark>', '<mark>Battle sign, Raccoon eyes</mark>, clear Halo+ glucose CSF ear/nose drip', 'Broken cribriform base lets nasal tubes pierce brain!', '<mark>ZERO Nasogastric tubes / nasal suction</mark> (oral route only!) + loose drip gauze!'],
      ['<mark>Guillain-Barré</mark> vs <mark>Bell’s Palsy</mark>', 'GBS: <mark>Ascending leg→diaphragm</mark> weakness; Bell: <mark>Entire half-face incl forehead</mark>', 'Wait for SpO2 drop in GBS = anoxic arrest!; Steroids FAIL in GBS!', 'GBS: <mark>Serial FVC/NIF + Intubate early + IVIG/Plasmapheresis</mark>; Bell: tears + night eye tape + prednisone!'],
      ['<mark>Decorticate</mark> vs <mark>Decerebrate</mark>', 'Flexed to <mark>"CORE" (M=3)</mark> vs <mark>EXTENDED arms/wrists (M=2, worse!)</mark>', '<mark>GCS ≤ 8 = Intubate!</mark> Shift 3→2 = downward brainstem herniation!', 'Space neuro checks, midline HOB 30°, normothermia, Mannitol/3% NaCl/EVD drain!']
    ],
    algorithm: [
      '1. Sudden Stroke Arrival: <mark>Fingerstick Glucose → STAT Non-Contrast Head CT (&lt; 20–25m) → Strict NPO until formal dysphagia swallow check clears (wet gurgly voice = NPO + SLP!)</mark>.',
      '2. Increased ICP Bundle: <mark>HOB 30° Head Strictly Midline</mark> + pre-O2 100% suction ≤ 10–15s + aggressive fever treatment + stool softeners + <mark>space out painful procedures</mark> + isotonic/hypertonic fluids.',
      '3. Phenytoin (Dilantin) IV Safety: Dilute ONLY in <mark>0.9% NS (crystallizes in D5W!)</mark>, infuse <mark>≤ 50 mg/min</mark> in large vein (Purple Glove!), trough <mark>10–20 mcg/mL</mark>, soft dental hygiene, never stop cold!',
      '4. Craniotomy &amp; Brain Death: <mark>Supratentorial = HOB 30°</mark> | <mark>Infratentorial = flat/low side-lying</mark> off incision; Brain death check requires <mark>normothermia ≥ 36°C + ZERO sedatives/paralytics + OPO referral separated from primary care RN</mark>!'
    ],
    cueCallouts: [
      'Autonomic Dysreflexia Rectal Trap: NEVER insert an unanesthetized gloved finger into the rectum FIRST during autonomic dysreflexia—<mark>Sit 90° upright FIRST, check/empty bladder FIRST, then use lidocaine jelly</mark> before disimpacting stool!',
      'Stroke Swallowing Law: Even 1 tiny sip of water with daily pills before formal dysphagia clearance can seed fatal aspiration pneumonia in acute stroke!'
    ]
  }
};
