/* =========================================================
   CREA DIAGNOSTICS — Central Demonstration Data
   Disclaimer: All prices, sample types, preparation notes,
   synthetic patient records, and mock reports are illustrative
   demo content. No clinical reference ranges or medical advice
   are provided.
   ========================================================= */

const LAB_CONFIG = {
  brand: "Crea Diagnostics",
  tagline: "Pathology & Diagnostic Laboratory",
  phone: "+91 98765 43210 (Demo)",
  whatsapp: "919876543210",
  email: "support@creadiagnostics.demo",
  hours: "Mon–Sun: 6:30 AM – 8:30 PM | Home Collection from 6:30 AM",
  hqAddress: "Lab Hub 1, Science Park Road, Shivajinagar, Pune 411005 (Demo Lab)"
};

const DEFAULT_TESTS = [
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "Haematology",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Typically no special preparation; confirm with your physician or lab desk.",
    price: 350,
    tat: "6–8 Hours (Illustrative)",
    popular: true,
    desc: "Routine blood panel measuring red blood cells, white blood cells, haemoglobin, and platelets."
  },
  {
    id: "thyroid-profile",
    name: "Thyroid Profile (T3, T4, TSH)",
    category: "Hormones & Endocrine",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Confirm timing and medication instructions with your ordering doctor.",
    price: 550,
    tat: "8–12 Hours (Illustrative)",
    popular: true,
    desc: "Laboratory evaluation of thyroid hormones commonly ordered for routine endocrine screening."
  },
  {
    id: "diabetes-panel",
    name: "Diabetes Screening (HbA1c & Blood Glucose)",
    category: "Diabetes & Metabolic",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Fasting blood glucose usually requires overnight fasting; please verify with your doctor.",
    price: 480,
    tat: "6–8 Hours (Illustrative)",
    popular: true,
    desc: "Combines glycated haemoglobin (HbA1c) and blood glucose measurement for routine diabetes tracking."
  },
  {
    id: "lipid-profile",
    name: "Lipid Profile",
    category: "Cardiac & Lipid",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Often requested as a fasting sample; confirm exact hours with your physician.",
    price: 600,
    tat: "8–10 Hours (Illustrative)",
    popular: true,
    desc: "Measures cholesterol fractions and triglycerides as part of routine preventive health evaluation."
  },
  {
    id: "lft",
    name: "Liver Function Test (LFT)",
    category: "Organ Panels",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Follow any preparation guidance given by your consulting doctor.",
    price: 650,
    tat: "8–10 Hours (Illustrative)",
    popular: true,
    desc: "Biochemistry panel assessing liver enzymes, bilirubin, and serum protein markers."
  },
  {
    id: "kft",
    name: "Kidney Function Test (KFT)",
    category: "Organ Panels",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Stay normally hydrated; confirm specific instructions with your doctor.",
    price: 650,
    tat: "8–10 Hours (Illustrative)",
    popular: false,
    desc: "Routine renal biochemistry panel including serum creatinine, urea, uric acid, and electrolytes."
  },
  {
    id: "vitamin-panel",
    name: "Vitamin D & Vitamin B12 Panel",
    category: "Vitamins & Nutrition",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Inform the lab desk about any recent vitamin supplements.",
    price: 1250,
    tat: "12–18 Hours (Illustrative)",
    popular: true,
    desc: "Combined micronutrient blood assay frequently ordered during preventive wellness reviews."
  },
  {
    id: "hormone-panel",
    name: "Comprehensive Hormone Panel",
    category: "Hormones & Endocrine",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Morning collection is often preferred; confirm cycle/timing with your doctor.",
    price: 1650,
    tat: "24 Hours (Illustrative)",
    popular: false,
    desc: "Targeted endocrine hormone assessment performed on automated immunoassay analyzers."
  },
  {
    id: "full-body",
    name: "Full Body Preventive Checkup (Sample Panel)",
    category: "Preventive Packages",
    sampleType: "Venous Blood & Urine (Illustrative)",
    prep: "General note: Usually scheduled as a morning fasting visit; confirm with lab support.",
    price: 2499,
    tat: "12–24 Hours (Illustrative)",
    popular: true,
    desc: "Comprehensive bundled screening covering CBC, Lipid, LFT, KFT, Thyroid, Diabetes, and Vitamins."
  },
  {
    id: "urine-routine",
    name: "Urine Routine & Microscopy",
    category: "Other Pathology",
    sampleType: "Mid-Stream Urine (Illustrative)",
    prep: "General note: Use the sterile container provided by the phlebotomist or lab desk.",
    price: 220,
    tat: "4–6 Hours (Illustrative)",
    popular: false,
    desc: "Standard physical, chemical, and microscopic urine examination."
  },
  {
    id: "iron-studies",
    name: "Iron Studies & Ferritin",
    category: "Haematology",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: Morning sample often preferred; confirm with your ordering physician.",
    price: 850,
    tat: "12 Hours (Illustrative)",
    popular: false,
    desc: "Measures serum iron, TIBC, and ferritin storage markers."
  },
  {
    id: "crp",
    name: "C-Reactive Protein (CRP Quantitative)",
    category: "Other Pathology",
    sampleType: "Venous Blood (Illustrative)",
    prep: "General note: No special preparation typically needed; confirm with your doctor.",
    price: 450,
    tat: "6–8 Hours (Illustrative)",
    popular: false,
    desc: "Quantitative assay measuring C-reactive protein levels as requested by clinicians."
  }
];

const CATEGORIES = [
  { name: "Haematology", desc: "Complete Blood Count, Iron Studies, ESR, and routine blood screenings." },
  { name: "Hormones & Endocrine", desc: "Thyroid Profile (T3, T4, TSH) and specialized hormone panels." },
  { name: "Diabetes & Metabolic", desc: "HbA1c, Fasting & Post-Meal Glucose, and metabolic follow-up tests." },
  { name: "Cardiac & Lipid", desc: "Lipid Profile and preventive cardiovascular risk screening panels." },
  { name: "Organ Panels", desc: "Liver Function Test (LFT) and Kidney Function Test (KFT) biochemistry." },
  { name: "Vitamins & Nutrition", desc: "Vitamin D, Vitamin B12, and nutritional deficiency testing." },
  { name: "Preventive Packages", desc: "Bundled full-body and age-specific preventive checkup panels." },
  { name: "Other Pathology", desc: "Urine Routine, CRP, and general clinical pathology tests." }
];

const PACKAGES = [
  { id: "pkg-basic", name: "Essential Wellness Package (Demo)", testsCount: "35+ Parameters", price: 1199, includes: "CBC, Fasting Blood Glucose, Lipid Profile, Basic Liver & Kidney Screen, Urine Routine." },
  { id: "pkg-full", name: "Full Body Preventive Checkup (Demo)", testsCount: "70+ Parameters", price: 2499, includes: "CBC, Thyroid Profile, HbA1c, Lipid Profile, LFT, KFT, Vitamin D & B12, Urine Routine." },
  { id: "pkg-senior", name: "Senior Citizen Comprehensive (Demo)", testsCount: "85+ Parameters", price: 3299, includes: "Full Body Checkup + Iron Studies, Calcium, Phosphorus, and Electrolytes." },
  { id: "pkg-womens", name: "Women's Wellness Panel (Demo)", testsCount: "60+ Parameters", price: 2199, includes: "CBC, Thyroid Profile, Iron & Ferritin, Vitamin D, Vitamin B12, Calcium, Blood Glucose." }
];

const LOCATIONS = [
  { name: "Shivajinagar Central Processing Lab (Demo)", area: "Shivajinagar, Pune", address: "Lab Hub 1, Science Park Road, Pune 411005", hours: "Daily: 6:30 AM – 8:30 PM", facilities: "Main Processing Lab, Walk-In Phlebotomy, Report Desk" },
  { name: "Baner Collection & Diagnostic Desk (Demo)", area: "Baner, Pune", address: "Ground Floor, High Street Arcade, Baner 411045", hours: "Mon–Sat: 7:00 AM – 7:30 PM | Sun: 7:30 AM – 1:00 PM", facilities: "Sample Collection, Home Collection Dispatch Hub" },
  { name: "Kothrud Patient Service Centre (Demo)", area: "Kothrud, Pune", address: "Shop 12, Paud Road Plaza, Pune 411038", hours: "Mon–Sat: 7:00 AM – 7:00 PM | Sun: 8:00 AM – 12:30 PM", facilities: "Walk-In Sample Collection, Senior-Friendly Seating" },
  { name: "Viman Nagar Collection Point (Demo)", area: "Viman Nagar, Pune", address: "Unit 5, Clover Courtyard, Pune 411014", hours: "Mon–Sat: 7:00 AM – 7:00 PM", facilities: "Morning Fasting Collection, Express Sample Drop" }
];

const EQUIPMENT = [
  { name: "Automated Biochemistry Analyzer", desc: "Closed-system clinical chemistry analyzer supporting standardized LFT, KFT, and Lipid assays." },
  { name: "5-Part Haematology Analyzer", desc: "High-precision automated cell counter for Complete Blood Count (CBC) workflows." },
  { name: "Chemiluminescence Immunoassay (CLIA)", desc: "Automated platform used for Thyroid Profile, Vitamin D, Vitamin B12, and hormone panels." },
  { name: "Barcode Sample Tracking System", desc: "Unique barcode labels applied at the moment of collection to reduce manual transcription errors." },
  { name: "Temperature-Monitored Sample Transport", desc: "Insulated cold-chain carriers used by home collection phlebotomists to protect specimen integrity." },
  { name: "Structured Quality Control Logs", desc: "Daily internal calibration checks and multi-stage laboratory verification prior to report release." }
];

const SYNTHETIC_PATIENT = {
  id: "CD-DEMO-101",
  name: "Aarav Kulkarni (Synthetic Demo Patient)",
  ageGender: "32 Yrs / Male (Demo)",
  phone: "+91 98765 43210 (Demo)",
  email: "aarav.demo@creadiagnostics.demo",
  city: "Pune (Demo)",
  reports: [
    { ref: "RPT-2026-101", test: "Complete Blood Count (CBC)", date: "28 Nov 2026", status: "Report Ready (Mock)", tracking: "Report Released", fileNote: "Synthetic demonstration report — contains no real clinical values." },
    { ref: "RPT-2026-102", test: "Thyroid Profile (T3, T4, TSH)", date: "28 Nov 2026", status: "Report Ready (Mock)", tracking: "Report Released", fileNote: "Synthetic demonstration report — contains no real clinical values." },
    { ref: "RPT-2026-109", test: "Vitamin D & Vitamin B12 Panel", date: "02 Dec 2026", status: "Processing at Lab", tracking: "Sample Received at Processing Hub", fileNote: "Mock in-progress status." }
  ]
};

const ARTICLES = [
  { id: "a1", title: "How Home Sample Collection Works: Step-by-Step Guide", cat: "Patient Guide", date: "29 Nov 2026", read: "3 min read", excerpt: "What to expect when a trained phlebotomist visits your home for morning blood collection.", content: "After you schedule a home sample collection slot, a phlebotomist arrives within your chosen window carrying sealed single-use sterile needles, collection tubes, and barcode labels. Your sample is barcoded in front of you, placed in an insulated transport carrier, and logged into our processing lab. Once verified, you receive a notification to access your digital report online. (General informational demo article.)" },
  { id: "a2", title: "Understanding Common Preventive Health Panels", cat: "Preventive Diagnostics", date: "21 Nov 2026", read: "4 min read", excerpt: "A plain-language overview of what CBC, Lipid, Thyroid, and Organ panels generally examine.", content: "Routine preventive blood panels are commonly ordered by physicians to review overall wellness markers—such as blood cell counts (CBC), lipid fractions, thyroid hormones, and liver/kidney biochemistry. Always discuss which tests are appropriate for your age and history with a qualified doctor, and have your doctor interpret the final report. (General educational demo article.)" },
  { id: "a3", title: "Why Barcode Sample Tracking Matters in Modern Pathology", cat: "Lab Quality", date: "14 Nov 2026", read: "3 min read", excerpt: "How digital barcoding improves accuracy from collection to final report generation.", content: "Modern diagnostic laboratories rely on barcode tracking to link every specimen tube directly to a digital order ID at the point of collection. Automated analyzers read the barcode directly, minimizing manual labelling errors and enabling real-time sample status updates in the patient portal. (General educational demo article.)" }
];

const FAQS = [
  { q: "How do I book a diagnostic test or home sample collection?", a: "Browse our Diagnostic Tests page, add desired tests to your Demo Booking Cart, and submit your request for either Home Sample Collection or a Lab Visit." },
  { q: "Are the test prices and reports on this website real?", a: "No. Crea Diagnostics is a fictional portfolio demonstration website. All test prices, patient records, and downloadable mock reports are clearly labeled demonstration content." },
  { q: "Do I need to fast before my blood test?", a: "Preparation depends on the specific test ordered (for example, some glucose or lipid panels require fasting). Always confirm exact preparation instructions with your physician or laboratory staff before sample collection." },
  { q: "How do I access my demo report in the Patient Portal?", a: "Visit the Patient Portal or Report Download page and use the pre-filled synthetic Demo Patient ID (CD-DEMO-101) to preview the mock report interface." },
  { q: "Does Crea Diagnostics provide medical diagnosis or clinical interpretation?", a: "No. Diagnostic reports must always be reviewed and interpreted by a qualified physician in the context of your complete medical history." }
];
