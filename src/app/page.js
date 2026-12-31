import { getCenterOfExcellenceCards, getHomepageDepartmentCards } from "@/lib/departments";
import { getHomepageDoctorCards } from "@/lib/doctors";
import { listHeroBannersPublic } from "@/lib/hero-banners";
import { getHomepageHealthPackageCards } from "@/lib/health-packages";
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from "@/lib/testimonials";
import HomeClient from "./HomeClient";
import { canonicalUrl } from "@/lib/seo";
import schemaData from "./schema.json";

const webPageSchema = {
  "@context": schemaData["@context"],
  "@graph": schemaData["@graph"].filter((node) => node["@type"] === "WebPage"),
};

export const revalidate = 3600;

export const metadata = {
  description: "Rela Hospital, one of the best multispecialty hospitals in Chennai, offers advanced medical treatments, expert doctors and comprehensive patient care.",
  title: "Rela Hospital | Best Multispecialty Hospital in Chennai",
  alternates: { canonical: canonicalUrl('/') },
};


const FALLBACK_COE_DATA = [
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Women's Health",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Heart Health",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Children's Health",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Cancer Care",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Brain & Spine",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Bone & Joint Care",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Kidney Care",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Bone & Joint Care",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Bone & Joint Care",
    link:"/doctors"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
];

const FALLBACK_DEPT_DATA = [
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    name:"Liver & Digestive Health",
    specialities:["Liver Transplantation","Biliary Reconstruction","Hepatocellular Carcinoma"],
    departmentLink:"/doctors",
    doctorLink:"/doctors"
  },
];

const FALLBACK_DOCTORS_DATA = [
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
  {
    image:"/assets/images/doc-sample-img.png",
    name:"Prof. Mohamed Rela",
    speciality:"Liver Transplant Surgery",
    position:"Chairman & Chief Surgeon",
    mainPosition:"Chairman & Chief Surgeon",
    link:"/doctors"
  },
];

const FALLBACK_HEALTH_PACKAGES_DATA = [
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:false
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:true
  },
  {
    packageName:"Essential Health Check",
    tests:"7 tests with consultations",
    actualPrice:"2,500",
    offerPrice:"1,800",
    link:"/health-packages/essential-health-check",
    special:true
  },
];

export default async function Home() {
  const [coeDataResult, deptDataResult, doctorsDataResult, heroBanners, healthPackagesResult, allTestimonialsResult, featuredTestimonialsResult] = await Promise.all([
    getCenterOfExcellenceCards().catch(() => []),
    getHomepageDepartmentCards().catch(() => []),
    getHomepageDoctorCards().catch(() => []),
    listHeroBannersPublic().catch((error) => {
      console.error('[hero-banners] failed to load:', error.message);
      return [];
    }),
    getHomepageHealthPackageCards().catch(() => []),
    listAllTestimonialsPublic({ cursor: 0, limit: 20 }).catch(() => ({ items: [] })),
    listFeaturedTestimonialsPublic({ cursor: 0, limit: 5 }).catch(() => ({ items: [] })),
  ]);



  const coeData = coeDataResult.length > 0 ? coeDataResult : FALLBACK_COE_DATA;
  const deptData = deptDataResult.length > 0 ? deptDataResult : FALLBACK_DEPT_DATA;
  const doctorsData = doctorsDataResult.length > 0 ? doctorsDataResult : FALLBACK_DOCTORS_DATA;
  const healthPackages = healthPackagesResult.length > 0 ? healthPackagesResult : FALLBACK_HEALTH_PACKAGES_DATA;
  const allTestimonials = allTestimonialsResult.items;
  const featuredTestimonials = featuredTestimonialsResult.items;


  const firstBanner = heroBanners[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema).replace(/</g, "\\u003c")
        }}
      />
      {firstBanner?.image && (
        <link rel="preload" as="image" href={firstBanner.image} media="(min-width: 1200px)" fetchPriority="high" />
      )}
      {firstBanner?.image && (
        <link rel="preload" as="image" href={firstBanner.mobileImage || firstBanner.image} media="(max-width: 1199.98px)" fetchPriority="high" />
      )}
      <HomeClient coeData={coeData} deptData={deptData} doctorsData={doctorsData} heroBanners={heroBanners} healthPackages={healthPackages} allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials} />
    </>
  );
}
