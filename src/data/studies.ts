import { Study } from '../types';

export const studies: Study[] = [
  { 
    id: 'phases-ubrelvy-prodrome',
    name: 'PHASES: Ubrelvy for Prodrome Acute Migraine (P25-590)', 
    status: 'Enrolling', 
    phase: 'Phase IIIb',
    category: 'Migraine',
    desc: 'Real-world effectiveness study evaluating Ubrelvy (Ubrogepant) taken during the prodrome phase to treat and prevent acute migraine attacks.',
    trialId: 'P25-590, NCT07310290',
    sponsor: 'AbbVie',
    fullDetails: 'The PHASES study (Protocol P25-590) sponsored by AbbVie evaluates the real-world clinical efficacy of Ubrelvy (Ubrogepant) when administered during the prodrome phase—the early warning window of symptoms before headache pain begins. Participants use an electronic diary (eDiary) to record prodrome symptoms and acute treatment outcomes.',
    plainLanguageGuide: {
      readingLevelBadge: 'Participant & Family Guide • Clear Language Overview',
      summary: 'A study testing whether taking the migraine pill Ubrelvy during early warning signs can stop severe headache pain before it starts.',
      whatIsThisStudy: 'Many people with migraines notice warning signs hours before their head begins to hurt. This early warning window is called the "prodrome." Common warning signs include a stiff neck, unusual tiredness, yawning, or sensitivity to bright lights and sounds.\n\nThis study is testing whether taking an FDA-approved migraine pill called Ubrelvy (ubrogepant) right when these early signs appear can stop the migraine attack from happening or make it much milder.',
      whoCanJoin: [
        'Adults between 18 and 75 years old who have had migraines for at least one year.',
        'People who can regularly spot early warning signs (like neck stiffness or light sensitivity) before the headache pain hits.',
        'Willing to log symptoms and when you take study medicine using a simple phone app (electronic diary).'
      ],
      whatToExpect: [
        'Take medicine at home: You take the study pill at home when you feel your early migraine warning signs.',
        'Simple symptom tracking: Use a quick phone app to record how you feel and whether a headache developed.',
        'Clinic check-ins: Visit our comfortable research office in Franklin, TN for periodic health checks and check-ins with our team.',
        'Personal support: Research nurses and Dr. Campbell are available to answer your questions throughout the study.'
      ],
      costsAndCare: 'All study medicine, doctor evaluations, and study supplies are provided at no cost. You do not need health insurance to take part, and you may leave the study at any time.'
    },
    eligibilityCriteria: {
      inclusion: [
        'Adults aged 18-75 with a documented history of migraine (≥1 year)',
        'Consistent ability to identify early prodrome symptoms (e.g., neck stiffness, sensitivity to light/sound, fatigue) preceding headache',
        'Willingness to track symptoms and study medication doses using an electronic diary (eDiary)'
      ],
      exclusion: [
        'History of significant cardiovascular disease, uncontrolled hypertension, or stroke',
        'Current concurrent use of other CGRP receptor antagonists for acute migraine rescue',
        'Active participation in another interventional clinical trial'
      ]
    }
  },
  { 
    id: 'enable-briumvi-ms',
    name: 'ENABLE: Briumvi (Ublituximab) in Relapsing MS (TG1101-RMS406)', 
    status: 'Enrolling', 
    phase: 'Phase IIIb/IV',
    category: 'Multiple Sclerosis',
    desc: 'Evaluating real-world outcomes, safety, and tolerability of 1-hour intravenous infusions of FDA-approved Briumvi (Ublituximab-xiiy) in adults with Relapsing Multiple Sclerosis.',
    trialId: 'TG1101-RMS406',
    sponsor: 'TG Therapeutics',
    medicationNotice: 'Study medication is NOT provided by the trial sponsor. Because Briumvi is an FDA-approved prescription therapy commercially available in the U.S. since 2023 (not an investigational drug), routine insurance prior authorization is obtained by our clinic just as in standard neurological care. Study-specific monitoring, lab assessments, and specialized check-ins are covered by the trial.',
    fullDetails: 'The ENABLE study (Protocol TG1101-RMS406) evaluates Briumvi (Ublituximab-xiiy), an anti-CD20 targeted monoclonal antibody administered as a 1-hour intravenous infusion every 24 weeks following two initial starting doses.\n\nCommercial Medication & Prior Authorization Notice:\nBriumvi is NOT an investigational drug; it received FDA approval in late 2022 and has been commercially available in the United States since 2023. Consequently, study medication is not provided free by the study sponsor. Our clinical research team works directly with patients and their health insurance to submit and secure standard prior authorization for the medication, exactly as done in routine clinical practice. Patients are also connected to available co-pay assistance and manufacturer support programs if eligible.\n\nThe ENABLE study observes real-world clinical effectiveness, patient satisfaction with the rapid 1-hour infusion schedule, relapse rates, and safety outcomes in adults with relapsing forms of multiple sclerosis (RMS).',
    plainLanguageGuide: {
      readingLevelBadge: 'Participant & Family Guide • Clear Language Overview',
      summary: 'A clinical study evaluating real-world outcomes with Briumvi, an FDA-approved 1-hour IV infusion given twice a year for adults with relapsing multiple sclerosis (MS).',
      whatIsThisStudy: 'Multiple sclerosis (MS) is a health condition where the body’s immune system mistakenly attacks the protective coating around nerves in the brain and spinal cord. In "relapsing MS," symptoms flare up for a time and then improve.\n\nThis study looks at Briumvi (ublituximab-xiiy). Briumvi is NOT an experimental or investigational drug—it is already approved by the FDA and has been commercially available in the United States since 2023. Briumvi is given as an IV infusion that takes only about one hour every 6 months (twice a year) after two starting doses.\n\nBecause Briumvi is an approved therapy, the medication itself is prescribed through routine medical care. The ENABLE study evaluates how well patients do on Briumvi in everyday real-world clinical practice, checking how people feel, how their MS is controlled, and their overall satisfaction with fast 1-hour infusions.',
      whoCanJoin: [
        'Adults between 18 and 65 years old.',
        'Diagnosed by a doctor with relapsing multiple sclerosis (including relapsing-remitting MS or active secondary progressive MS).',
        'Patients who are candidates to start or are already prescribed Briumvi for their MS care.',
        'Patients with health insurance for whom our team can obtain standard prior authorization for Briumvi (our staff assists with this process).',
        'Able to attend scheduled infusion appointments and health checkups at our research suite in Franklin, TN.'
      ],
      whatToExpect: [
        'Comfortable clinic visits: You will visit our quiet research suite at Williamson Health in Franklin, Tennessee.',
        'Fast 1-hour infusions: After two starting doses, your main medicine is given as a 1-hour IV infusion every 24 weeks (twice a year).',
        'Specialized MS exams: We will do special exams to carefully check your MS and how you are doing, along with regular lab tests and personal check-ins with Dr. Gretchen Campbell.',
        'Prior authorization support: Our clinical team handles insurance prior authorization and manufacturer co-pay assistance for Briumvi, just like in regular neurology care.',
        'Sharing your experience: You will answer simple questions about your energy, daily activities, and how satisfied you are with the treatment.'
      ],
      costsAndCare: 'Important Medication Coverage Information: Study medication is NOT provided free by the trial. Because Briumvi is an FDA-approved medication commercially available since 2023 (not an experimental drug), our clinical team will submit and obtain prior authorization through your health insurance just as in standard routine care. TG Therapeutics co-pay assistance programs can also be utilized for eligible patients. All specialized study check-ins, research-related lab evaluations, and neurological examinations with Dr. Gretchen Campbell are provided at no extra cost through the ENABLE study.'
    },
    eligibilityCriteria: {
      inclusion: [
        'Adults aged 18 to 65 years',
        'Confirmed diagnosis of Relapsing Multiple Sclerosis (RMS, including Relapsing-Remitting MS or active Secondary Progressive MS)',
        'Candidates initiating or currently prescribed commercially available Briumvi (Ublituximab-xiiy) with clinical insurance coverage/prior authorization (assisted by our team)',
        'Able and willing to complete scheduled 1-hour IV infusion visits and study assessments'
      ],
      exclusion: [
        'Active chronic or severe infection (such as active Hepatitis B, HIV, or active Tuberculosis)',
        'Known hypersensitivity or contraindication to Ublituximab-xiiy or its components',
        'Currently pregnant, breastfeeding, or planning pregnancy during the study'
      ]
    }
  },
  { 
    id: 'alz-net-4709',
    name: 'ALZ-NET: Alzheimer’s Network for Treatment & Diagnostics (4709)', 
    status: 'Enrolling', 
    phase: 'Phase IV / Registry',
    category: 'Alzheimer’s & Memory',
    desc: 'A nationwide clinical network collecting longitudinal real-world safety, diagnostic, and effectiveness data for individuals receiving new FDA-approved Alzheimer’s disease treatments.',
    trialId: 'ALZ-NET 4709',
    sponsor: 'Alzheimer’s Association / ACR',
    fullDetails: 'ALZ-NET (Alzheimer’s Network for Treatment and Diagnostics, Protocol 4709) is an expansive national registry collecting longitudinal real-world clinical data, cognitive outcomes, imaging biomarkers, and safety information from patients with Alzheimer’s Disease receiving novel FDA-approved therapeutics in standard clinical practice.',
    plainLanguageGuide: {
      readingLevelBadge: 'Participant & Family Guide • Clear Language Overview',
      summary: 'A nationwide health network following people who receive new FDA-approved Alzheimer’s medicines to see how they work in real life.',
      whatIsThisStudy: 'New FDA-approved medicines are now available for people with mild memory loss or early Alzheimer’s disease. ALZ-NET is a large national program that follows patients receiving these treatments.\n\nBy joining, your health and memory progress help doctors across the country learn how these new treatments slow memory loss, protect daily independence, and keep patients safe over time.',
      whoCanJoin: [
        'Adults diagnosed with mild memory problems (Mild Cognitive Impairment) or early Alzheimer’s disease.',
        'Currently receiving or being evaluated for new FDA-approved Alzheimer’s medications.',
        'Has a study partner (such as a spouse, adult child, or close friend) who can attend visits and answer questions about daily routines.'
      ],
      whatToExpect: [
        'Memory check-ins: Friendly memory and thinking exercises with our neurology staff.',
        'Health and safety tracking: Routine brain scans (like MRIs) and lab tests to make sure you are doing well.',
        'Expert guidance: Regular face-to-face visits with Dr. Gretchen Campbell and our experienced memory care team.',
        'Helping future families: Your experience provides crucial answers for other families facing memory loss.'
      ],
      costsAndCare: 'All registry assessments, specialized study tests, and monitoring visits are provided at no cost through the study program. Participation is completely voluntary.'
    },
    eligibilityCriteria: {
      inclusion: [
        'Adults diagnosed with Mild Cognitive Impairment (MCI) or Alzheimer’s Disease',
        'Currently receiving or being evaluated for FDA-approved Alzheimer’s disease therapeutics',
        'Able to participate in routine clinical monitoring with a dedicated study partner or caregiver'
      ],
      exclusion: [
        'Inability to complete cognitive and clinical evaluations',
        'Active participation in a blinded interventional investigational drug trial incompatible with registry participation'
      ]
    }
  },
  { 
    id: 'evommune-evo756-mig001',
    name: 'EVOMMUNE: EVO756 for Migraine Prevention (EVO756-MIG001)', 
    title: 'A RANDOMIZED, DOUBLE-BLIND, PLACEBO CONTROLLED STUDY EVALUATING THE EFFICACY AND SAFETY OF EVO756 FOR THE PREVENTION OF MIGRAINE IN ADULTS',
    status: 'Enrolling', 
    phase: 'Phase II',
    category: 'Migraine',
    desc: 'Clinical trial evaluating the efficacy and safety of EVO756, an investigational oral therapy, for the prevention of migraine attacks in adults.',
    trialId: 'EVO756-MIG001',
    sponsor: 'Evommune, Inc.',
    fullDetails: 'TITLE: A RANDOMIZED, DOUBLE-BLIND, PLACEBO CONTROLLED STUDY EVALUATING THE EFFICACY AND SAFETY OF EVO756 FOR THE PREVENTION OF MIGRAINE IN ADULTS.\n\nThe EVO756-MIG001 study sponsored by Evommune, Inc. evaluates EVO756, an investigational oral targeted MRGPRX2 antagonist, for migraine prevention. This study explores an innovative therapeutic mechanism designed to reduce monthly migraine days and improve patient quality of life.',
    plainLanguageGuide: {
      readingLevelBadge: 'Participant & Family Guide • Clear Language Overview',
      summary: 'A clinical research study testing a new daily pill (EVO756) to see if it can prevent frequent migraine attacks in adults.',
      whatIsThisStudy: 'Migraines are more than just bad headaches. They cause throbbing pain, nausea, and sensitivity to light and noise that make it hard to work, care for family, or enjoy life.\n\nThis study tests an investigational medicine called EVO756. It is taken as an oral pill by mouth each day. EVO756 is designed to block specific signals in the body that cause nerve swelling during migraine attacks. Doctors want to see if taking EVO756 every day reduces how many migraine days you have each month.',
      whoCanJoin: [
        'Adults aged 18 to 75 years old who have a history of migraines.',
        'People who experience between 4 and 14 migraine days per month.',
        'Willing to keep track of your headache days and medicine in a simple daily phone diary.'
      ],
      whatToExpect: [
        'Daily oral pill: You take the study pill by mouth once a day at home.',
        'Quick phone diary: Each day, you spend a minute logging whether you had head pain and what symptoms occurred.',
        'Clinic visits: Visit our research clinic at Williamson Health in Franklin, TN for health checks, blood pressure checks, and doctor visits.',
        'Close doctor care: Dr. Campbell and our team will keep a close eye on your health and answer any questions you have.'
      ],
      costsAndCare: 'All study medication, clinic visits, doctor exams, and lab tests are 100% free of charge. You do not need health insurance. Compensation for study-related travel may be provided.'
    },
    eligibilityCriteria: {
      inclusion: [
        'Adults aged 18 to 75 years with documented history of migraine (with or without aura)',
        'Experience between 4 and 14 migraine days per month during baseline',
        'Able and willing to maintain an electronic headache diary throughout the study period'
      ],
      exclusion: [
        'History of cluster headaches, hemiplegic migraine, or secondary headache disorders',
        'Significant uncontrolled medical, neurological, or cardiovascular conditions',
        'Current participation in another investigational drug clinical trial'
      ]
    }
  },
  { 
    id: 'axs-07-menstrual-migraine',
    name: 'Meloxicam/Rizatriptan (AXS-07) for Menstrual Migraine', 
    status: 'Upcoming', 
    phase: 'Phase III',
    category: 'Migraine',
    desc: 'Clinical trial evaluating the safety and effectiveness of AXS-07 (Meloxicam/Rizatriptan) for the acute treatment of menstrual migraine.',
    trialId: 'AXS-07-305',
    sponsor: 'Axsome Therapeutics, Inc.',
    fullDetails: 'The AXS-07-305 study is a research trial investigating MoSE technology-enabled Meloxicam and Rizatriptan (AXS-07) for the acute treatment of menstrual migraine attacks in adult women. Menstrual migraines are often more severe, longer-lasting, and more resistant to treatment than non-menstrual migraines.',
    plainLanguageGuide: {
      readingLevelBadge: 'Participant & Family Guide • Clear Language Overview',
      summary: 'A study testing a fast-acting combination pill (AXS-07) designed specifically for hard-to-treat migraines that happen around monthly periods.',
      whatIsThisStudy: 'For many women, migraines that happen right before or during their monthly menstrual period are especially severe. They often last longer, hurt worse, and do not respond well to ordinary pain pills.\n\nThis study tests a medicine called AXS-07. It combines two well-known medications (meloxicam and rizatriptan) using a special technology designed to absorb quickly into the blood to stop menstrual migraine pain before it takes over your day.',
      whoCanJoin: [
        'Women aged 18 and older who have regular menstrual cycles.',
        'History of migraine attacks that predictably occur around the time of your monthly period.',
        'Willing to use an easy phone app (electronic diary) to report symptoms when attacks occur.'
      ],
      whatToExpect: [
        'Take medicine when pain starts: Keep study medication at home and take a dose when a menstrual migraine begins.',
        'Record relief on your phone: Answer quick questions about how fast your pain, nausea, and light sensitivity improve.',
        'Occasional clinic visits: Come to our Franklin office for simple health checks and to pick up study supplies.'
      ],
      costsAndCare: 'All study medicine, supplies, and doctor visits are provided at no cost. You do not need health insurance to take part.'
    },
    eligibilityCriteria: {
      inclusion: [
        'Adult women aged 18 and older',
        'History of migraine with attacks occurring around the menstrual cycle',
        'Regular menstrual cycles',
        'Willing to use an electronic diary (eDiary) for reporting'
      ],
      exclusion: [
        'History of major cardiovascular disease or uncontrolled hypertension',
        'Pregnant, breastfeeding, or planning to become pregnant during the study',
        'Currently participating in another interventional clinical trial'
      ]
    }
  },
  { 
    id: 'eptinezumab-insufficient',
    name: 'Eptinezumab (Vyepti) Insufficient Response Study', 
    status: 'Active, Closed to Enrollment', 
    phase: 'Phase IV',
    category: 'Migraine',
    desc: 'A Trial of Eptinezumab in Participants With Migraine and Insufficient Response to Anti-CGRP Medications.',
    sponsor: 'H. Lundbeck A/S',
    fullDetails: 'This Phase IV trial investigates the efficacy of Eptinezumab (Vyepti) in patients who have not achieved adequate results with other anti-CGRP preventive treatments.',
    eligibilityCriteria: {
      inclusion: [
        'Diagnosis of migraine (episodic or chronic)',
        'Previous use of at least one other anti-CGRP medication with insufficient response',
        'Stable medical history'
      ],
      exclusion: [
        'Hypersensitivity to Eptinezumab',
        'Recent participation in another clinical trial'
      ]
    }
  },
  { 
    id: 'bhv-2100-acute',
    name: 'BHV-2100 for Acute Treatment of Migraine', 
    status: 'Active, Closed to Enrollment', 
    phase: 'Phase II',
    category: 'Migraine',
    desc: 'A Double-Blind, Randomized, Placebo Controlled Trial of BHV-2100 for the Acute Treatment of Migraine.',
    trialId: 'BHV2100-201',
    sponsor: 'Biohaven',
    fullDetails: 'This study tests a new investigational medication, BHV-2100, for the fast-acting relief of acute migraine attacks.',
    eligibilityCriteria: {
      inclusion: [
        'Aged 18 or older',
        'At least 2 migraine attacks per month',
        'Able to distinguish migraine from other types of headaches'
      ],
      exclusion: [
        'Chronic migraine (>15 headache days per month)',
        'History of stroke or TIA'
      ]
    }
  },
  { 
    id: 'dysport-chronic',
    name: 'Dysport® for Chronic Migraine Prevention', 
    status: 'Active, Closed to Enrollment', 
    phase: 'Phase III',
    category: 'Migraine',
    desc: 'Evaluating the safety and efficacy of Dysport® in adult participants for the prevention of chronic migraine.',
    trialId: 'CLIN-52120-463',
    sponsor: 'Ipsen Innovation',
    fullDetails: 'This large-scale Phase III study looks at Dysport® as a preventive treatment for individuals suffering from chronic migraine (15 or more headache days per month).',
    eligibilityCriteria: {
      inclusion: [
        '18-65 years of age',
        'Diagnosis of chronic migraine',
        'Willing to receive intramuscular injections'
      ],
      exclusion: [
        'Previous use of botulinum toxin for migraine in the last 4 months',
        'Neuromuscular disorders'
      ]
    }
  },
  { 
    id: 'benfotiamine-alzheimers',
    name: 'Benfotiamine for Early Alzheimer’s (BENFO-TEAM)', 
    status: 'Active, Closed to Enrollment', 
    phase: 'Phase IIA/IIB',
    category: 'Alzheimer’s & Memory',
    desc: 'A Seamless Randomized Double-Blind Placebo-Controlled Trial to Evaluate Benfotiamine in Patients with Early Alzheimer\'s Disease.',
    trialId: '20668A, NCT06701526',
    sponsor: 'H. Lundbeck A/S',
    fullDetails: 'Benfotiamine is a synthetic derivative of thiamine (vitamin B1). This study investigates whether high-dose benfotiamine can slow cognitive decline in patients with early-stage Alzheimer\'s disease.',
    eligibilityCriteria: {
      inclusion: [
        'Diagnosis of Mild Cognitive Impairment (MCI) or early Alzheimer\'s',
        'Aged 50-90',
        'Has a study partner who can accompany them to visits'
      ],
      exclusion: [
        'Significant neurological disease other than AD',
        'Uncontrolled medical conditions'
      ]
    }
  },
  { 
    id: 'lenrispodun-parkinsons',
    name: 'Lenrispodun as Adjunctive Therapy for Motor Fluctuations', 
    status: 'Completed', 
    phase: 'Phase II',
    category: 'Parkinson’s Disease',
    desc: 'Assessing the efficacy and safety of Lenrispodun as adjunctive therapy in the treatment of patients with motor fluctuations due to Parkinson’s Disease.',
    trialId: 'ITI-214-202',
    sponsor: 'Intra-Cellular Therapies',
    fullDetails: 'This study evaluates Lenrispodun as an "add-on" treatment for Parkinson\'s patients who experience "off" periods or motor fluctuations despite their standard medications.',
    eligibilityCriteria: {
      inclusion: [
        'Diagnosis of idiopathic Parkinson\'s Disease',
        'Experiencing at least 2 hours of "off" time daily',
        'Stable dose of Levodopa'
      ],
      exclusion: [
        'History of deep brain stimulation (DBS)',
        'Severe cognitive impairment'
      ]
    }
  }
];

