/* ==========================================================================
   DoseDex — Verified Medical Schedule Data & Curated Indian Location Data
   Sources:
     - Routine National Schedule: Universal Immunization Programme (UIP),
       Ministry of Health & Family Welfare (MoHFW) / National Health Mission (NHM), India.
     - Additional / Private / Adult Reference: Indian Academy of Pediatrics
       (IAP-ACVIP) & Association of Physicians of India (API) consensus guidelines.
   Last Verified: 2026-12-18 (Educational Reference Only)
   ========================================================================== */

(function () {
  'use strict';

  const SCHEDULE_METADATA = {
    national: {
      sourceName: 'Indian National Immunization Schedule (UIP)',
      lastVerified: 'December 2026',
      scope: 'Routine government-programme vaccines provided free at designated public health facilities in India.',
      regionalNote: 'Japanese Encephalitis (JE) is administered only in government-identified endemic districts. PCV coverage follows nationwide UIP scale-up across states. HPV is voluntary with parental consent for adolescent girls aged 14 years.'
    },
    additional: {
      sourceName: 'Paediatric & Adult Clinical Reference Guidelines',
      lastVerified: 'December 2026',
      scope: 'Additional vaccines outside the universal free government schedule; typically offered through private clinics after individual clinical advice.',
      regionalNote: 'Availability, brand, dosing interval, and eligibility depend on individual medical history, age, occupation, and prior immunisation records. Always confirm with a qualified physician.'
    }
  };

  /**
   * Routine Indian National Immunization Schedule (UIP / MoHFW / NHM)
   * minDays / maxDays are used strictly for educational milestone highlighting.
   */
  const NATIONAL_SCHEDULE = [
    {
      id: 'bcg',
      name: 'BCG (Bacillus Calmette-Guérin)',
      category: 'national',
      ageGroup: 'at_birth',
      ageLabel: 'At Birth (or up to 1 year)',
      dosesCount: 1,
      doses: ['Birth Dose'],
      milestones: ['At Birth (0.05 ml up to 1 month; 0.1 ml thereafter, intradermal, left upper arm)'],
      purpose: 'Protects infants and young children against severe forms of tuberculosis, including TB meningitis and miliary TB.',
      eligibility: 'All newborns at birth; catch-up possible up to 1 year of age if missed.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP.',
      minDays: 0,
      maxDays: 365
    },
    {
      id: 'bopv',
      name: 'bOPV (Bivalent Oral Polio Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: 'At Birth, 6, 10, 14 Weeks & 16–24 Months',
      dosesCount: 5,
      doses: ['Dose 0 (At Birth)', 'Dose 1 (6 Weeks)', 'Dose 2 (10 Weeks)', 'Dose 3 (14 Weeks)', 'Booster (16–24 Months)'],
      milestones: ['Birth (within 15 days)', '6 Weeks', '10 Weeks', '14 Weeks', '16–24 Months (Booster)'],
      purpose: 'Protects against poliomyelitis (polio), a viral disease that can cause irreversible paralysis.',
      eligibility: 'All infants and toddlers nationwide (2 oral drops per dose).',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP. Additional pulse polio campaign doses may be announced periodically by MoHFW.',
      minDays: 0,
      maxDays: 1825
    },
    {
      id: 'hepb_birth',
      name: 'Hepatitis B (Birth Dose)',
      category: 'national',
      ageGroup: 'at_birth',
      ageLabel: 'At Birth (within 24 hours)',
      dosesCount: 1,
      doses: ['Birth Dose'],
      milestones: ['Within 24 hours of birth (0.5 ml intramuscular, anterolateral mid-thigh)'],
      purpose: 'Prevents mother-to-child transmission of Hepatitis B virus and protects the liver from chronic infection.',
      eligibility: 'All institutional births within 24 hours. Subsequent Hepatitis B protection is included in the Pentavalent series.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP.',
      minDays: 0,
      maxDays: 1
    },
    {
      id: 'pentavalent',
      name: 'Pentavalent (DPT + Hep B + Hib)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '6, 10 & 14 Weeks',
      dosesCount: 3,
      doses: ['Dose 1 (6 Weeks)', 'Dose 2 (10 Weeks)', 'Dose 3 (14 Weeks)'],
      milestones: ['6 Weeks', '10 Weeks', '14 Weeks'],
      purpose: 'Combined five-in-one protection against Diphtheria, Pertussis (whooping cough), Tetanus, Hepatitis B, and Haemophilus influenzae type b (Hib).',
      eligibility: 'All infants starting at 6 weeks of age (minimum 4-week interval between doses).',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP.',
      minDays: 42,
      maxDays: 365
    },
    {
      id: 'fipv',
      name: 'fIPV (Fractional Inactivated Polio Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '6 Weeks, 14 Weeks & 9 Months',
      dosesCount: 3,
      doses: ['Dose 1 (6 Weeks)', 'Dose 2 (14 Weeks)', 'Dose 3 (9 Months)'],
      milestones: ['6 Weeks (right upper arm)', '14 Weeks (right upper arm)', '9 Months (left upper arm, with MR-1)'],
      purpose: 'Provides injectable systemic immunity against polio viruses, complementing oral polio vaccine.',
      eligibility: 'All infants (0.1 ml intradermal). Third dose at 9 months was added to strengthen protection against polio.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP guidelines.',
      minDays: 42,
      maxDays: 365
    },
    {
      id: 'rvv',
      name: 'RVV (Rotavirus Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '6, 10 & 14 Weeks',
      dosesCount: 3,
      doses: ['Dose 1 (6 Weeks)', 'Dose 2 (10 Weeks)', 'Dose 3 (14 Weeks)'],
      milestones: ['6 Weeks', '10 Weeks', '14 Weeks'],
      purpose: 'Protects infants against severe rotavirus-induced diarrhoea and dehydration.',
      eligibility: 'All infants (oral vaccine). Specific product drops depend on the state supply (e.g., Rotavac or Rotasiil).',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP.',
      minDays: 42,
      maxDays: 365
    },
    {
      id: 'pcv',
      name: 'PCV (Pneumococcal Conjugate Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '6 Weeks, 14 Weeks & 9 Months',
      dosesCount: 3,
      doses: ['Dose 1 (6 Weeks)', 'Dose 2 (14 Weeks)', 'Booster (9–11 Months)'],
      milestones: ['6 Weeks', '14 Weeks', '9–11 Months (Booster)'],
      purpose: 'Protects against severe pneumococcal diseases such as pneumonia, meningitis, and bloodstream infections.',
      eligibility: 'Infants as per state UIP rollout.',
      sexSpecific: 'all',
      regionalLimitation: 'Scaled across states under UIP; confirm local public clinic availability with your district health centre.',
      minDays: 42,
      maxDays: 365
    },
    {
      id: 'mr',
      name: 'MR (Measles & Rubella Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '9–11 Months & 16–24 Months',
      dosesCount: 2,
      doses: ['Dose 1 (9–11 Months)', 'Dose 2 (16–24 Months)'],
      milestones: ['9 completed months to 12 months (MR-1)', '16–24 months (MR-2)'],
      purpose: 'Prevents measles (serious viral illness with complications) and rubella (which causes congenital rubella syndrome if contracted during pregnancy).',
      eligibility: 'All children; catch-up possible up to 5 years if missed.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP (right upper arm, subcutaneous).',
      minDays: 270,
      maxDays: 1825
    },
    {
      id: 'je',
      name: 'JE (Japanese Encephalitis Vaccine)',
      category: 'national',
      ageGroup: 'infancy',
      ageLabel: '9–11 Months & 16–24 Months',
      dosesCount: 2,
      doses: ['Dose 1 (9–11 Months)', 'Dose 2 (16–24 Months)'],
      milestones: ['9 completed months to 12 months', '16–24 months'],
      purpose: 'Protects against Japanese encephalitis, a mosquito-borne viral brain infection.',
      eligibility: 'Children residing in government-identified JE-endemic districts.',
      sexSpecific: 'all',
      regionalLimitation: 'Endemic districts only (selected districts notified by MoHFW/NVBDCP). Verify district eligibility locally.',
      endemicOnly: true,
      minDays: 270,
      maxDays: 1825
    },
    {
      id: 'vit_a',
      name: 'Vitamin A Prophylaxis',
      category: 'national',
      ageGroup: 'early_childhood',
      ageLabel: '9 Months to 5 Years (Every 6 Months)',
      dosesCount: 9,
      doses: ['Dose 1 (9 Months)', 'Dose 2 (16–18 Months)', 'Dose 3 (24 Months)', 'Dose 4 (30 Months)', 'Dose 5 (36 Months)', 'Dose 6 (42 Months)', 'Dose 7 (48 Months)', 'Dose 8 (54 Months)', 'Dose 9 (60 Months)'],
      milestones: ['9 Months (1 ml / 1 lakh IU)', '16–60 Months every 6 months (2 ml / 2 lakh IU oral)'],
      purpose: 'Supports healthy vision, prevents vitamin A deficiency blindness, and strengthens immunity in young children (supplement, not a vaccine).',
      eligibility: 'Children aged 9 months to 5 years.',
      sexSpecific: 'all',
      regionalLimitation: 'Administered alongside routine UIP sessions nationwide (nutritional supplement).',
      minDays: 270,
      maxDays: 1825
    },
    {
      id: 'dpt_booster',
      name: 'DPT Booster (Diphtheria, Pertussis & Tetanus)',
      category: 'national',
      ageGroup: 'early_childhood',
      ageLabel: '16–24 Months & 5–6 Years',
      dosesCount: 2,
      doses: ['Booster 1 (16–24 Months)', 'Booster 2 (5–6 Years)'],
      milestones: ['16–24 Months (anterolateral thigh)', '5–6 Years (upper arm)'],
      purpose: 'Reinforces long-term immunity against diphtheria, pertussis (whooping cough), and tetanus after the primary Pentavalent series.',
      eligibility: 'All young and school-entry children.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP.',
      minDays: 480,
      maxDays: 2555
    },
    {
      id: 'dpt_school',
      name: 'DPT Booster-2 (School Entry Reference)',
      category: 'national',
      ageGroup: 'school_age',
      ageLabel: '5–6 Years',
      dosesCount: 1,
      doses: ['School Entry Dose (5–6 Years)'],
      milestones: ['5–6 Years (0.5 ml intramuscular, upper arm)'],
      purpose: 'Key school-age booster maintaining protection against diphtheria, pertussis, and tetanus during primary school years.',
      eligibility: 'Children aged 5–6 years (same milestone as DPT Booster 2 if already tracked above).',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP. Track either here or under DPT Booster — avoid duplicating both.',
      minDays: 1825,
      maxDays: 2555
    },
    {
      id: 'td_adolescent',
      name: 'Td (Tetanus & Adult Diphtheria)',
      category: 'national',
      ageGroup: 'adolescence',
      ageLabel: '10 Years & 16 Years',
      dosesCount: 2,
      doses: ['Dose at 10 Years', 'Dose at 16 Years'],
      milestones: ['10 Years (0.5 ml IM, upper arm)', '16 Years (0.5 ml IM, upper arm)'],
      purpose: 'Sustains protective immunity against tetanus and diphtheria through adolescence and into adulthood.',
      eligibility: 'All adolescents at age 10 and age 16.',
      sexSpecific: 'all',
      regionalLimitation: 'Nationwide under UIP (replaced TT vaccine under MoHFW guidelines).',
      minDays: 3650,
      maxDays: 6205
    },
    {
      id: 'hpv_uip',
      name: 'HPV (Human Papillomavirus — National Campaign)',
      category: 'national',
      ageGroup: 'adolescence',
      ageLabel: '14 Years (Single-Dose Cohort)',
      dosesCount: 1,
      doses: ['Single National Dose (14 Years)'],
      milestones: ['Age 14 (after 14th birthday and before turning 15)'],
      purpose: 'Prevents infection from high-risk HPV types (such as 16 and 18) responsible for the majority of cervical cancer cases.',
      eligibility: 'Voluntary free-of-cost vaccination for adolescent girls aged 14 years, with mandatory parental consent, at designated public health facilities.',
      sexSpecific: 'female',
      regionalLimitation: 'National campaign launched by MoHFW on 28 February 2026 via Ayushman Arogya Mandirs, PHCs, CHCs, and District Hospitals; tracked via U-WIN.',
      minDays: 5110,
      maxDays: 5475
    },
    {
      id: 'td_pregnancy',
      name: 'Td (Tetanus & Adult Diphtheria — Pregnancy)',
      category: 'national',
      ageGroup: 'pregnancy',
      ageLabel: 'During Pregnancy (ANC Visits)',
      dosesCount: 3,
      doses: ['Td-1 (Early Pregnancy)', 'Td-2 (4 Weeks After Td-1)', 'Td-Booster (If Prior 2 Doses Within 3 Yrs)'],
      milestones: ['Td-1 at registration / first ANC visit', 'Td-2 minimum 4 weeks after Td-1', 'Td-Booster instead of 2 doses if previously immunised within past 3 years'],
      purpose: 'Protects both the pregnant mother and the newborn baby against maternal and neonatal tetanus and adult diphtheria.',
      eligibility: 'Pregnant women as advised during antenatal care (ANC).',
      sexSpecific: 'female',
      pregnancyOnly: true,
      regionalLimitation: 'Nationwide under UIP / ANC programme. Consult your obstetrician or ANC clinic to confirm whether Td-1/Td-2 or Td-Booster applies.',
      minDays: 5475,
      maxDays: 20000
    }
  ];

  /**
   * Additional / Non-UIP / Adult Reference Vaccines (Educational Only)
   * Explicitly separated from the free government UIP schedule.
   */
  const ADDITIONAL_VACCINES = [
    {
      id: 'hepa_opt',
      name: 'Hepatitis A (Additional / Optional)',
      category: 'additional',
      ageGroup: 'early_childhood',
      ageLabel: '12 Months+ (Private / Clinical Advice)',
      dosesCount: 2,
      doses: ['Dose 1', 'Dose 2 (6–12 Months Later)'],
      milestones: ['Check exact product schedule with a paediatrician (live single-dose vs inactivated 2-dose options exist)'],
      purpose: 'Protects against Hepatitis A virus infection transmitted via contaminated food or water.',
      eligibility: 'Optional per IAP-ACVIP guidance; also discussed for susceptible older children and adults.',
      sexSpecific: 'all',
      regionalLimitation: 'Not part of the free universal UIP schedule. Consult a doctor for suitability.',
      minDays: 365,
      maxDays: 36500
    },
    {
      id: 'tcv_opt',
      name: 'TCV (Typhoid Conjugate Vaccine — Additional)',
      category: 'additional',
      ageGroup: 'infancy',
      ageLabel: '6–9 Months+ (Private / Clinical Advice)',
      dosesCount: 1,
      doses: ['Single Dose (per doctor advice)'],
      milestones: ['From 6 months onward as recommended by a paediatrician'],
      purpose: 'Protects against typhoid fever caused by Salmonella Typhi.',
      eligibility: 'Recommended by IAP-ACVIP in private practice; discuss catch-up if unvaccinated.',
      sexSpecific: 'all',
      regionalLimitation: 'Not currently universal under free UIP across all states.',
      minDays: 180,
      maxDays: 18250
    },
    {
      id: 'varicella_opt',
      name: 'Varicella / Chickenpox (Additional)',
      category: 'additional',
      ageGroup: 'early_childhood',
      ageLabel: '15 Months+ (2 Doses)',
      dosesCount: 2,
      doses: ['Dose 1', 'Dose 2'],
      milestones: ['Paediatric schedule commonly starts at 15 months with second dose per clinician guidance'],
      purpose: 'Helps prevent chickenpox (varicella) and its potential complications.',
      eligibility: 'Children and susceptible adults without prior chickenpox history.',
      sexSpecific: 'all',
      regionalLimitation: 'Not part of the free universal UIP schedule.',
      minDays: 450,
      maxDays: 36500
    },
    {
      id: 'influenza_adult',
      name: 'Influenza / Flu (Annual — High-Risk & Adults)',
      category: 'additional',
      ageGroup: 'adulthood',
      ageLabel: 'Annual (Children & Adults)',
      dosesCount: 1,
      doses: ['Annual Seasonal Dose'],
      milestones: ['One seasonal dose annually before peak flu season (confirm timing with physician)'],
      purpose: 'Reduces the risk of severe seasonal influenza and hospitalisation, especially in older adults, pregnant women, and people with chronic illnesses.',
      eligibility: 'Adults 65+, healthcare workers, people with chronic conditions, and others following clinical advice.',
      sexSpecific: 'all',
      regionalLimitation: 'Not universally provided under UIP; available via private healthcare.',
      minDays: 180,
      maxDays: 36500
    },
    {
      id: 'tdap_adult',
      name: 'Tdap (Adult / Pregnancy Pertussis Booster)',
      category: 'additional',
      ageGroup: 'adulthood',
      ageLabel: 'Adulthood / Each Pregnancy (Optional)',
      dosesCount: 1,
      doses: ['Adult / Pregnancy Booster'],
      milestones: ['Once in adulthood (replacing one Td booster) or as advised by an obstetrician in pregnancy'],
      purpose: 'Adds acellular pertussis (whooping cough) protection alongside tetanus and diphtheria; helps protect newborns via maternal antibodies.',
      eligibility: 'Adults and pregnant women seeking pertussis protection per API/gynaecological guidance.',
      sexSpecific: 'all',
      regionalLimitation: 'Optional private-sector alternative to Td; confirm with your doctor.',
      minDays: 6570,
      maxDays: 36500
    },
    {
      id: 'pneumo_adult',
      name: 'Pneumococcal (Adult PCV / PPSV23)',
      category: 'additional',
      ageGroup: 'adulthood',
      ageLabel: 'Adults 65+ or High-Risk Adults',
      dosesCount: 2,
      doses: ['PCV Dose', 'PPSV23 Follow-up (per doctor advice)'],
      milestones: ['Sequencing and interval determined by age and underlying health conditions'],
      purpose: 'Protects older adults and high-risk individuals against severe pneumococcal pneumonia and invasive disease.',
      eligibility: 'Adults aged 65+ or younger adults with diabetes, heart, lung, renal, or immunocompromising conditions.',
      sexSpecific: 'all',
      regionalLimitation: 'API consensus reference; not free universal adult UIP vaccine.',
      minDays: 6570,
      maxDays: 36500
    },
    {
      id: 'hepb_adult',
      name: 'Hepatitis B (Unvaccinated Adults)',
      category: 'additional',
      ageGroup: 'adulthood',
      ageLabel: 'Adulthood (If Unvaccinated)',
      dosesCount: 3,
      doses: ['Dose 1 (0 Month)', 'Dose 2 (1 Month)', 'Dose 3 (6 Months)'],
      milestones: ['Standard 0–1–6 month adult schedule for unvaccinated individuals'],
      purpose: 'Protects unvaccinated adults and healthcare workers against Hepatitis B infection and chronic liver disease.',
      eligibility: 'Adults without documented childhood Hepatitis B series, healthcare personnel, and high-risk groups.',
      sexSpecific: 'all',
      regionalLimitation: 'Check prior records with a doctor before starting.',
      minDays: 6570,
      maxDays: 36500
    },
    {
      id: 'zoster_adult',
      name: 'Herpes Zoster / Shingles (Older Adults)',
      category: 'additional',
      ageGroup: 'adulthood',
      ageLabel: 'Adults 50+ (Clinical Advice)',
      dosesCount: 2,
      doses: ['Dose 1', 'Dose 2 (2–6 Months Later)'],
      milestones: ['Two-dose schedule for eligible adults aged 50 years and older'],
      purpose: 'Reduces the risk of shingles (herpes zoster) and post-herpetic neuralgia.',
      eligibility: 'Adults aged 50+ after individual physician consultation.',
      sexSpecific: 'all',
      regionalLimitation: 'Optional private-sector vaccine; confirm availability and cost locally.',
      minDays: 18250,
      maxDays: 36500
    }
  ];

  const ALL_VACCINES = [...NATIONAL_SCHEDULE, ...ADDITIONAL_VACCINES];

  const AGE_GROUP_ORDER = [
    'at_birth',
    'infancy',
    'early_childhood',
    'school_age',
    'adolescence',
    'adulthood',
    'pregnancy'
  ];

  /**
   * Authentic Indian States/UTs -> Districts -> Curated Localities
   * NOTE: This is a verified curated subset of real Indian locations (NOT every
   * locality in India). Users can ALWAYS select "Enter locality manually" if
   * their town, village, or neighbourhood is not listed.
   */
  const INDIA_LOCATIONS = {
    'Andhra Pradesh': {
      'Visakhapatnam': ['MVP Colony', 'Seethammadhara', 'Gajuwaka', 'Dwaraka Nagar', 'Madhurawada', 'Beach Road'],
      'Vijayawada (NTR)': ['Benz Circle', 'Moghalrajpuram', 'Patamata', 'Governorpet', 'Bhavanipuram'],
      'Guntur': ['Brodipet', 'Arundelpet', 'Pattabhipuram', 'Lakshmipuram'],
      'Tirupati': ['MR Palli', 'Alipiri Road', 'Korlagunta', 'Balaji Colony'],
      'Kakinada': ['Suryaraopet', 'Bhanugudi Junction', 'Ramanayyapeta', 'Gandhi Nagar']
    },
    'Assam': {
      'Kamrup Metropolitan': ['Guwahati — Dispur', 'Beltola', 'Panbazar', 'Six Mile', 'Maligaon'],
      'Dibrugarh': ['Chowkidingee', 'Milan Nagar', 'Graham Bazar', 'Boiragimoth'],
      'Silchar (Cachar)': ['Tarapur', 'Ambikapatty', 'Shillongpatty', 'Rangirkhari']
    },
    'Bihar': {
      'Patna': ['Kankarbagh', 'Boring Road', 'Rajendra Nagar', 'Bailey Road', 'Danapur', 'Patna City'],
      'Gaya': ['Civil Lines', 'AP Colony', 'Delha', 'Bodh Gaya'],
      'Muzaffarpur': ['Mithanpura', 'Juran Chapra', 'Kalyani Chowk', 'Aghoria Bazar']
    },
    'Delhi (NCT)': {
      'New Delhi': ['Connaught Place', 'Chanakyapuri', 'Vasant Vihar', 'Sarojini Nagar'],
      'South Delhi': ['Saket', 'Hauz Khas', 'Greater Kailash', 'Malviya Nagar', 'Lajpat Nagar'],
      'Central Delhi': ['Karol Bagh', 'Rajinder Nagar', 'Civil Lines', 'Daryaganj'],
      'North West Delhi': ['Rohini', 'Pitampura', 'Shalimar Bagh', 'Model Town'],
      'East Delhi': ['Preet Vihar', 'Mayur Vihar', 'Laxmi Nagar', 'Patparganj']
    },
    'Gujarat': {
      'Ahmedabad': ['Navrangpura', 'Satellite', 'Bopal', 'Maninagar', 'Vastrapur', 'SG Highway'],
      'Surat': ['Adajan', 'Vesu', 'Athwa Lines', 'Varachha', 'City Light'],
      'Vadodara': ['Alkapuri', 'Fatehgunj', 'Gotri', 'Akota', 'Manjalpur'],
      'Rajkot': ['Kalawad Road', 'Yagnik Road', 'Mavdi', 'Raiya Road']
    },
    'Haryana': {
      'Gurugram': ['DLF Phase 1', 'DLF Phase 3', 'Sector 14', 'Sector 56', 'Sohna Road'],
      'Faridabad': ['Sector 15', 'Sector 21C', 'NIT Faridabad', 'Greater Faridabad'],
      'Panchkula': ['Sector 6', 'Sector 11', 'Sector 20', 'Kalka']
    },
    'Karnataka': {
      'Bengaluru Urban': ['Indiranagar', 'Koramangala', 'Jayanagar', 'Whitefield', 'Malleswaram', 'HSR Layout', 'Rajajinagar'],
      'Mysuru': ['Vijayanagar', 'Saraswathipuram', 'Gokulam', 'JP Nagar Mysuru', 'Nazarbad'],
      'Dakshina Kannada (Mangaluru)': ['Hampankatta', 'Kadri', 'Bejai', 'Surathkal', 'Kankanady'],
      'Dharwad (Hubballi-Dharwad)': ['Vidyanagar Hubballi', 'Keshwapur', 'Saptapur', 'Kalyan Nagar']
    },
    'Kerala': {
      'Thiruvananthapuram': ['Pattom', 'Vazhuthacaud', 'Kowdiar', 'Kazhakkoottam', 'Ulloor'],
      'Ernakulam (Kochi)': ['Edappally', 'Kakkanad', 'Panampilly Nagar', 'Fort Kochi', 'Aluva'],
      'Kozhikode': ['Nadakkavu', 'Mavoor Road', 'West Hill', 'Medical College Area']
    },
    'Madhya Pradesh': {
      'Bhopal': ['Arera Colony', 'MP Nagar', 'Kolar Road', 'Shahpura', 'TT Nagar'],
      'Indore': ['Vijay Nagar', 'Palasia', 'Rajwada', 'Bhawarkua', 'Annapurna'],
      'Jabalpur': ['Civil Lines', 'Napier Town', 'Wright Town', 'Vijay Nagar Jabalpur']
    },
    'Maharashtra': {
      'Mumbai Suburban': ['Andheri West', 'Bandra West', 'Borivali West', 'Powai', 'Ghatkopar', 'Malad West'],
      'Mumbai City': ['Colaba', 'Dadar', 'Parel', 'Worli', 'Fort'],
      'Pune': ['Shivajinagar', 'Kothrud', 'Baner', 'Hinjawadi', 'Viman Nagar', 'Aundh'],
      'Nagpur': ['Dharampeth', 'Sitabuldi', 'Civil Lines Nagpur', 'Ramdaspeth', 'Sadar'],
      'Nashik': ['College Road', 'Gangapur Road', 'Panchavati', 'Indira Nagar Nashik']
    },
    'Odisha': {
      'Khordha (Bhubaneswar)': ['Saheed Nagar', 'Patia', 'Kharavela Nagar', 'Nayapalli', 'Old Town'],
      'Cuttack': ['Buxi Bazar', 'CDA Sector 6', 'Badambadi', 'College Square']
    },
    'Punjab': {
      'Ludhiana': ['Model Town', 'Sarabha Nagar', 'BRS Nagar', 'Civil Lines Ludhiana'],
      'Amritsar': ['Ranjit Avenue', 'Mall Road', 'Lawrence Road', 'Putlighar'],
      'SAS Nagar (Mohali)': ['Phase 7', 'Phase 3B2', 'Sector 67', 'Sector 70']
    },
    'Rajasthan': {
      'Jaipur': ['Malviya Nagar', 'Vaishali Nagar', 'C-Scheme', 'Mansarovar', 'Raja Park'],
      'Jodhpur': ['Ratanada', 'Sardarpura', 'Shastri Nagar', 'Paota'],
      'Udaipur': ['Fatehpura', 'Hiran Magri', 'Bapu Bazar', 'Sukhadia Circle']
    },
    'Tamil Nadu': {
      'Chennai': ['Adyar', 'Anna Nagar', 'T. Nagar', 'Velachery', 'Mylapore', 'Nungambakkam'],
      'Coimbatore': ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saibaba Colony', 'Race Course'],
      'Madurai': ['Anna Nagar Madurai', 'KK Nagar', 'Simmakkal', 'Tallakulam'],
      'Tiruchirappalli': ['Thillai Nagar', 'Srirangam', 'KK Nagar Trichy', 'Cantonment']
    },
    'Telangana': {
      'Hyderabad': ['Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Gachibowli', 'Begumpet', 'Kukatpally', 'Secunderabad', 'Ameerpet'],
      'Rangareddy': ['Kondapur', 'Miyapur', 'LB Nagar', 'Uppal', 'Shamshabad', 'Manikonda'],
      'Warangal': ['Hanamkonda', 'Kazipet', 'Subedari', 'Nakkalagutta'],
      'Nizamabad': ['Subhash Nagar', 'Vinayak Nagar', 'Khaleelwadi']
    },
    'Uttar Pradesh': {
      'Lucknow': ['Gomti Nagar', 'Hazratganj', 'Aliganj', 'Indira Nagar', 'Jankipuram'],
      'Gautam Buddha Nagar (Noida)': ['Sector 18', 'Sector 62', 'Sector 137', 'Greater Noida Alpha'],
      'Varanasi': ['Lanka', 'Sigra', 'Bhelupur', 'Cantt Area'],
      'Kanpur Nagar': ['Swaroop Nagar', 'Civil Lines Kanpur', 'Kakadeo', 'Kidwai Nagar'],
      'Agra': ['Sanjay Place', 'Kamla Nagar', 'Dayalbagh', 'Tajganj']
    },
    'West Bengal': {
      'Kolkata': ['Salt Lake (Bidhannagar)', 'Park Street', 'Ballygunge', 'New Town', 'Jadavpur', 'Behala'],
      'Howrah': ['Shibpur', 'Salkia', 'Santragachi', 'Kadamtala'],
      'Darjeeling': ['Siliguri — Sevoke Road', 'Matigara', 'Darjeeling Mall', 'Kurseong']
    }
  };

  window.DoseDexData = {
    SCHEDULE_METADATA,
    NATIONAL_SCHEDULE,
    ADDITIONAL_VACCINES,
    ALL_VACCINES,
    AGE_GROUP_ORDER,
    INDIA_LOCATIONS
  };
})();
