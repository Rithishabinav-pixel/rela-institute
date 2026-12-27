// Main menu links
const mainMenuLinks = [
  // {
  //   heading: "Quick Links",
  //   links: [
  //     {
  //       label: "About Rela",
  //       link: "/about-us",
  //     },
  //     {
  //       label: "Our Locations",
  //       link: "/locations",
  //     },
  //     {
  //       label: "Academics",
  //       link: "/academics",
  //     },
  //     {
  //       label: "Careers",
  //       link: "/careers",
  //     },
  //     {
  //       label: "Media",
  //       link: "/media",
  //     },
  //     {
  //       label: "Newsletter",
  //       link: "/newsletters",
  //     },
  //     {
  //       label: "Offers",
  //       link: "/",
  //     },
  //     {
  //       label: "Contact Us",
  //       link: "/contact-us",
  //     },
  //   ],
  // },
  {
    heading: "Patient Services",
    links: [
      {
        label: "Find a Doctor",
        link: "/doctors",
      },
      {
        label: "Book an Appointment",
        link: "https://appointments.relainstitute.com/",
      },
      {
        label: "Health Check Packages",
        link: "/health-packages",
      },
      {
        label: "International Patients",
        link: "/international-patients",
      },
      {
        label: "Second Opinion",
        link: "/second-opinion",
      },
      {
        label: "Video Consultation",
        link: "https://appointments.relainstitute.com/",
      },
    ],
  },
  {
    heading: "Centre of Excellence",
    links: [
      {
        label: "Advanced Pediatrics",
        link: "/department/institute-of-advanced-paediatrics",
      },
      {
        label: "Anaesthesia & Critical Care",
        link: "/department/institute-of-anesthesia-and-critical-care",
      },
      {
        label: "Cardiac Sciences",
        link: "/department/institute-of-cardiac-sciences",
      },
      {
        label: "Intensive Care Unit",
        link: "/department/intensive-care-unit",
      },
      {
        label: "Neuro Sciences",
        link: "/department/institute-of-neuro-sciences",
      },
      {
        label: "Cancer Centre",
        link: "/department/institute-of-cancer-centre",
      },
      {
        label: "Orthopaedics",
        link: "/department/institute-of-orthopaedics",
      },
      {
        label: "View All Specialties",
        link: "/department",
      },
    ],
  },
  {
    heading: "Departments",
    links: [
      {
        label: "Pulmonary Medicine",
        link: "/department/pulmonary-medicine",
      },
      {
        label: "Ear, Nose & Throat",
        link: "/department/ear-nose-throat",
      },
      {
        label: "Ophthalmology",
        link: "/department/ophthalmology",
      },
      {
        label: "Bariatric and Metabolic Surgeon",
        link: "/department/bariatric-metabolic-surgery",
      },
      {
        label: "Vascular Surgery",
        link: "/department/vascular-surgery",
      },
      {
        label: "Infectious Disease",
        link: "/department/infectious-disease",
      },
      {
        label: "Plastic and Reconstructive Surgery",
        link: "/department/plastic-and-reconstructive-surgery",
      },
      {
        label: "Interventional Radiology and Imaging Services",
        link: "/department/interventional-radiology-and-imaging-services",
      },
      {
        label: "View All Specialties",
        link: "/department",
      },
    ],
  },
   {
    heading: "Resources",
    links: [
      {
        label: "Patient Experience",
        link: "/patient-experience",
      },
      {
        label: "Expert Talks",
        link: "/expert-talks",
      },
      {
        label: "Resource Centre",
        link: "/resources",
      },
      {
        label: "Wellness Network",
        link: "/wellness-network",
      },
      {
        label: "Testimonials and Reviews",
        link: "/testimonials-and-reviews",
      },
      {
        label: "Newsletter",
        link: "/newsletters",
      },
      {
        label: "Media",
        link: "/media",
      },
      {
        label: "Success Stories",
        link: "/success-stories",
      },
      {
        label: "Events",
        link: "/events",
      },
        {
        label: "Articles",
        link: "/articles",
      },
    ],
  },
];



// Other links
const otherLinks = [
  {
    heading: "Key Medical Specialities",
    links: [
      { label: "Liver Disease & Transplantation", link: "/department/institute-of-liver-disease-transplantation" },
      { label: "Cardiology", link: "/department/cardiology" },
      { label: "Gastroenterology", link: "/doctors" },
      { label: "Medical Oncology", link: "/department/medical-oncology" },
      { label: "Surgical Oncology", link: "/department/surgical-oncology" },
      { label: "Neurology", link: "/department/neurology" },
      { label: "Neurosurgery", link: "/department/neurosurgery" },
      { label: "Orthopaedics", link: "/department/institute-of-orthopaedics" },
      { label: "Nephrology", link: "/department/nephrology" },
      { label: "Pulmonary Medicine", link: "/department/pulmonary-medicine" },
      { label: "Urology", link: "/department/urology" },
      { label: "Obstetrics & Gynaecology", link: "/department/obstetrics-and-gynaecology" },
      { label: "Paediatrics", link: "/department/institute-of-advanced-paediatrics" },
      { label: "Emergency Medicine", link: "/department/emergency-medicine" },
    ],
  },
  {
    heading: "Advanced Treatments and Services",
    links: [
      { label: "Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/liver-transplantation" },
      { label: "Kidney Transplantation", link: "/department/renal-transplantation" },
      { label: "Heart & Lung Transplantation", link: "/department/heart-and-lung-transplantation" },
      { label: "Bone Marrow Transplantation", link: "/department/clinical-haematology-bmt-and-cellular-therapy" },
      { label: "Robotic Surgery", link: "/department/robotic-surgery" },
      { label: "Joint Replacement", link: "/department/arthroplasty-joint-replacement" },
      { label: "Cancer Treatment", link: "/department/institute-of-cancer-centre" },
      { label: "Cardiac Care", link: "/department/institute-of-cardiac-sciences" },
      { label: "Critical Care", link: "/doctors" },
      { label: "Fertility Treatment", link: "/department/institute-of-reproductive-medicine" },
      { label: "Second Medical Opinion", link: "/second-opinion" },
      { label: "Video Consultation", link: "/doctors" },
    ],
  },
  {
    heading: "Preventive Health Check Packages",
    links: [
      { label: "Essential Health Check", link: "/health-packages/essential-health-check" },
      { label: "Essential+ Health Check", link: "/health-packages/essential-plus-health-check" },
      { label: "Advanced Health Check", link: "/health-packages/advanced-health-check" },
      { label: "360° Health Check", link: "/health-packages/360-health-check" },
      { label: "Elite Plus Wellness Check", link: "/health-packages/elite-plus-wellness-check-for-a-holistic-well-being" },
      { label: "Bone Wellness Check", link: "/health-packages/bone-wellness-check-building-a-solid-foundation" },
      { label: "Colonoscopy Screening", link: "/health-packages/colonoscopy-screening-for-a-healthier-gut-journey" },
    ],
  },
  {
    heading: "International Patient Services",
    links: [
      { label: "Online Medical Consultation", link: "/international-patients" },
      { label: "Specialist Appointment Assistance", link: "/international-patients" },
      { label: "Medical Report Review", link: "/international-patients" },
      { label: "Treatment Cost Estimate", link: "/international-patients" },
      { label: "Visa Assistance", link: "/international-patients" },
      { label: "Travel Support", link: "/international-patients" },
      { label: "Hotel Booking Assistance", link: "/international-patients" },
      { label: "Language Support", link: "/international-patients" },
    ],
  },
  {
    heading: "Rela Hospital Locations",
    links: [
      { label: "Rela Hospital Chromepet", link: "/" },
      { label: "Rela RIMS Hospital Red Hills", link: "/locations/rela-ms-hospital-red-hills" },
      { label: "Kumaran Hospitals & Rela Institute Kilpauk", link: "/locations/kumaran-hospitals-rela-institute" },
      { label: "Rela Clinic Nanganallur", link: "/locations/rela-clinic-nanganallur" },
      { label: "Rela Clinic Adyar", link: "/locations/rela-clinic-adyar" },
    ],
  },
  {
    heading: "Patient Resources",
    links: [
      { label: "Prepare for Your Visit", link: "/patient-care" },
      { label: "Admission Information", link: "/patient-care" },
      { label: "Insurance Assistance", link: "/patient-care" },
      { label: "Room Facilities", link: "/patient-care" },
      { label: "Discharge and Follow-Up", link: "/patient-care" },
      { label: "Ambulance Service", link: "/" },
      { label: "Frequently Asked Questions", link: "/" },
      { label: "Health Articles", link: "/articles" },
      { label: "Contact Patient Support", link: "/contact-us" },
    ],
  },
];



export default {
  mainMenuLinks,
  otherLinks,
};
