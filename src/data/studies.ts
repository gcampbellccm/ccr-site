import { Study } from '../types';

export const studies: Study[] = [
  { 
    id: 'axs-07-menstrual-migraine',
    name: 'Meloxicam/Rizatriptan (AXS-07) for Menstrual Migraine', 
    status: 'Upcoming', 
    phase: 'Phase III',
    category: 'Migraine',
    desc: 'Clinical trial evaluating the safety and effectiveness of AXS-07 (Meloxicam/Rizatriptan) for the acute treatment of menstrual migraine.',
    trialId: 'AXS-07-305',
    sponsor: 'Axsome Therapeutics, Inc.',
    fullDetails: 'The AXS-07-305 study is a research trial investigating MoSE technology-enabled Meloxicam and Rizatriptan (AXS-07) for the acute treatment of menstrual migraine attacks in adult women. Mentrual migraines are often more severe, longer-lasting, and more resistant to treatment than non-menstrual migraines.',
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
    id: 'ubrogepant-prodrome',
    name: 'Ubrelvy PHASES Study (P25-590)', 
    status: 'Enrolling', 
    phase: 'Phase IIIb',
    category: 'Migraine',
    desc: 'Real-world effectiveness study evaluating Ubrogepant when taken during the prodrome phase to prevent migraine headache.',
    trialId: 'P25-590, NCT07310290',
    sponsor: 'AbbVie',
    fullDetails: 'The PHASES study (Prodrome HAeSEs) is a real-world effectiveness trial to determine if Ubrogepant (Ubrelvy) can effectively treat a migraine attack when taken during the prodrome phase—the period of early symptoms that occur before the headache starts. Participants will use an electronic diary to record their symptoms and treatment results.',
    eligibilityCriteria: {
      inclusion: [
        'Adults aged 18-75',
        'Diagnosis of Migraine (with or without aura) for ≥1 year',
        'Experience prodrome symptoms (e.g., light/sound sensitivity, neck pain, fatigue) that reliably predict a migraine headache',
        'Willing to use a smartphone-based electronic diary (eDiary)'
      ],
      exclusion: [
        'History of significant cardiovascular disease or stroke',
        'Current use of other CGRP antagonists for acute migraine treatment',
        'Current participation in another interventional clinical trial'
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
