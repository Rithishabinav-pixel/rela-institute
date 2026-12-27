import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Liver Transplantation';
const DEPT_URL = "department/institute-of-liver-disease-transplantation"


export default function Client() {


  return (
    <>
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={infraSidebar}
          type="infra"
          title="Quick Links"
          deptSlug={DEPT_URL}
        />

       <div className={style.content}>
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Scientific Publications
    </h1>
  </div>

  <h4>Recent publications in peer-reviewed journals</h4>

  <p>
    1. Rammohan A, Reddy MS, Narasimhan G, Rajalingam R, Kaliamoorthy I, Shanmugam N, Rela M. Auxiliary Partial Orthotopic Liver Transplantation for Selected Noncirrhotic Metabolic Liver Disease. Liver Transpl. 2019 Jan;25(1):111-118.
  </p>

  <p>
    2. Shanmugam NP, Valamparampil JJ, Reddy MS, Al Said KJ, Al-Thihli K, Al-Hashmi N, Al-Jishi E, Isa HMA, Jalan AB, Rela M. Auxiliary Partial Orthotopic Liver Transplantation for Monogenic Metabolic Liver Diseases: Single-Centre Experience. JIMD Rep. 2019;45:29-36.
  </p>

  <p>
    3. Rammohan A, Gunasekaran V, Reddy MS, Rela M. The Role of Liver Transplantation in Propionic Acidemia. Liver Transpl. 2019 Jan;25(1):176-177.
  </p>

  <p>
    4. Cherukuru R, Reddy MS, Shanmugam NP, Rajalingam R, Kota V, Gunasekaran V, Narasimhan G, Kaliamoorthy I, Rela M. Feasibility and Safety of Split Liver Transplantation in the Indian Context. Liver Transpl. 2018 Dec 26. doi: 10.1002/lt.25405.
  </p>

  <p>
    5. Rammohan A, Gunasekaran V, Reddy MS, Rela M. Graft reduction in pediatric liver transplantation: The myth of 4? Am J Transplant. 2018 Dec;18(12):3081-3082.
  </p>

  <p>
    6. Mara C, Pietro V, Rela M, Anil D. NAFLD and liver transplantation in children – Working group report from the ILTS single topic conference on NAFLD.Transplantation. 2018 Oct 16. doi: 10.1097/TP.0000000000002490. [Epub ahead of print]
  </p>

  <p>
    7. Shankar S, Rammohan A, Reddy SM, Rela M. Living donor liver transplantation and situs inversus totalis: cutting the Gordian knot. BMJ Case Rep. 2018 Oct 12;2018. pii: bcr-2018-226222. doi: 10.1136/bcr-2018-226222
  </p>

  <p>
    8. Shanmugam NP, Valamparampil JJ, Reddy MS, Al Said KJ, Al-Thihli K, Al-Hashmi N, Al-Jishi E, Isa HMA, Jalan AB, Rela M. Auxiliary Partial Orthotopic Liver Transplantation for Monogenic Metabolic Liver Diseases: Single-Centre Experience. JIMD Rep. 2018 Oct 12. doi: 10.1007/8904_2018_137.
  </p>

  <p>
    9. Gunasekaran V, Rammohan A, Reddy SM, Rela M. Liver transplantation for inferior vena cava leiomyosarcoma: from a Maslow’s hammer to the Occam’s razor. BMJ Case Rep. 2018 Sep 28;2018. pii: bcr-2018-225827. doi: 10.1136/bcr-2018-225827.
  </p>

  <p>
    10. Vij M, Valamparampil J, Shanmugum N, Reddy SM, Rajindrajith S, Rela M. Paucity of Interlobular Bile Ducts in Multidrug-Resistant P-Glycoprotein 3 (MDR3) Deficiency. Int J Surg Pathol. 2018 Sep 16:1066896918799941. doi: 10.1177/1066896918799941.
  </p>

  <p>
    11. Cherukuru R, Govil S, Vij M, Rela M. Vein resection in patients with adenocarcinoma of the head of pancreas adherent to the portomesenteric venous axis is beneficial despite a high rate of R1 resection. Ann Hepatobiliary Pancreat Surg. 2018 Aug;22(3):261-268. doi: 10.14701/ahbps.2018.22.3.261.
  </p>

  <p>
    12. Rajalingam R, Reddy MS, Rela M. Intraoperative cholangiogram to delineate caudate biliary anatomy in donor hepatectomy: Are we shooting for trouble? Transpl Int. 2018 Nov;31(11):1285-1286. doi: 10.1111/tri.13321.
  </p>

  <p>
    13. Sanglodkar UA, Jothimani D, Rela M. Hemospray for recurrent esophageal band ulcer bleeding. Clin Exp Hepatol. 2018 Mar;4(1):46-48. doi: 10.5114/ceh.2018.73668.
  </p>

  <p>
    14. Rammohan A, Srinivas S, Al Azri Y, Reddy MS, Rela M. Restoring one way traffic across the Roux loop: The Nakajo value. Ann Hepatobiliary Pancreat Surg. 2018 Feb;22(1):90-92. doi: 10.14701/ahbps.2018.22.1.90.
  </p>

  <p>
    15. Charlton M, Levitsky J, Aqel B, OʼGrady J, Hemibach J, Rinella M, Fung J, Ghabril M, Thomason R, Burra P, Little EC, Berenguer M, Shaked A, Trotter J, Roberts J, Rodriguez-Davalos M, Rela M, Pomfret E, Heyrend C, Gallegos-Orozco J, Saliba F. International Liver Transplantation Society Consensus Statement on Immunosuppression in Liver Transplant Recipients. Transplantation. 2018 May;102(5):727-743. doi: 10.1097/TP.0000000000002147.
  </p>

  <p>
    16. Neves Souza L, de Martino RB, Sanchez-Fueyo A, Rela M, Dhawan A, O’Grady J, Heaton N, Quaglia A. Histopathology of 460 liver allografts removed at retransplantation: A shift in disease patterns over 27 years. Clin Transplant. 2018 Apr;32(4):e13227. doi: 10.1111/ctr.13227.
  </p>

  <p>
    17. Nydam TL, Reddy MS, Pomfret EA, Rela M. Progression of living liver donation worldwide. Curr Opin Organ Transplant. 2018 Apr;23(2):162-168. doi: 10.1097/MOT.0000000000000516.
  </p>

  <p>
    18. Bawane P, Jain M, Balkrishnan M, Ravi R, Varghese J, Venkataraman J, Vij M, Rela M. A rare cause of gastrointestinal bleeding in the post-transplant setting. Clin Exp Hepatol. 2017 Dec;3(4):215-217. doi: 10.5114/ceh.2017.71447.
  </p>

  <p>
    19. Rela M, Shanmugham NP. Accessible Pediatric Liver Transplantation in India: A Long way to go. Indian Pediatr. 2017 Nov 15;54(11):911-912.
  </p>

  <p>
    20. Rammohan A, Reddy MS, Farouk M, Vargese J, Rela M. Pembrolizumab for metastatic hepatocellular carcinoma following live donor liver transplantation: The silver bullet? Hepatology. 2018 Mar;67(3):1166-1168. doi: 10.1002/hep.29575.
  </p>

  <p>
    21. Rela M, Reddy MS. Pediatric Liver Transplantation: An Asymmetrical War for Access to Livers. Gastroenterology. 2017 Oct;153(4):888-889. doi: 10.1053/j.gastro.2017.08.054.
  </p>

  <p>
    22. Varghese J, Subramanian S, Reddy MS, Shanmugam N, Balajee G, Srinivasan V, Venkataraman J, Rela M. Seroprevalence of cytomegalovirus in donors & opportunistic viral infections in liver transplant recipients. Indian J Med Res. 2017 Apr;145(4):558-562. doi: 10.4103/ijmr.IJMR_1024_14.
  </p>

  <p>
    23. Rajakumar A, Kaliamoorthy I, Rela M, Mandell MS. Small-for-Size Syndrome: Bridging the Gap Between Liver Transplantation and Graft Recovery. Semin Cardiothorac Vasc Anesth. 2017 Sep;21(3):252-261. doi: 10.1177/1089253217699888.
  </p>

  <p>
    24. Vij M, Shanmugam NP, Reddy MS, Sankaranarayanan S, Rela M. Paediatric hepatocellular carcinoma in tight junction protein 2 (TJP2) deficiency. Virchows Arch. 2017 Nov;471(5):679-683. doi: 10.1007/s00428-017-2204-1.
  </p>

  <p>
    25. Khorsandi SE, Giorgakis E, Vilca-Melendez H, O’Grady J, Heneghan M, Aluvihare V, Suddle A, Agarwal K, Menon K, Prachalias A, Srinivasan P, Rela M, Jassem W, Heaton N. Developing a donation after cardiac death risk index for adult and pediatric liver transplantation. World J Transplant. 2017 Jun 24;7(3):203-212. doi: 10.5500/wjt.v7.i3.203.
  </p>

  <p>
    26. Shanmugam N, Valamparampil JJ, Scott JX, Vij M, Narasimhan G, Reddy MS, Rela M. Complete remission of refractory hepatoblastoma after liver transplantation in a child with sorafenib monotherapy: A new hope? Pediatr Blood Cancer. 2017 Dec;64(12). doi: 10.1002/pbc.26701.
  </p>

  <p>
    27. Maiwall R, Sarin SK, Kumar S, Jain P, Kumar G, Bhadoria AS, Moreau R, Kedarisetty CK, Abbas Z, Amarapurkar D, Bhardwaj A, Bihari C, Butt AS, Chan A, Chawla YK, Chowdhury A, Dhiman R, Dokmeci AK, Ghazinyan H, Hamid SS, Kim DJ, Komolmit P, Lau GK, Lee GH, Lesmana LA, Jamwal K, Mamun-Al-Mahtab, Mathur RP, Nayak SL, Ning Q, Pamecha V, Alcantara-Payawal D, Rastogi A, Rahman S, Rela M, Saraswat VA, Shah S, Shiha G, Sharma BC, Sharma MK, Sharma K, Tan SS, Chandel SS, Vashishtha C, Wani ZA, Yuen MF, Yokosuka O, Duseja A, Jafri W, Devarbhavi H, Eapen CE, Goel A, Sood A, Ji J, Duan Z, Chen Y; of the APASL ACLF Research Consortium (AARC) working party. Development of predisposition, injury, response, organ failure model for predicting acute kidney injury in acute on chronic liver failure. Liver Int. 2017 Oct;37(10):1497-1507. doi: 10.1111/liv.13443
  </p>

  <p>
    28. Pavan H, Varghese J, Harika K, Vij M, Jayanthi V, Rela M. Malignant Hepatic Epithelioid Hemangioendothelioma with Villaret Syndrome. J Clin Exp Hepatol. 2017 Mar;7(1):68-70. doi: 10.1016/j.jceh.2016.09.006.
  </p>

  <p>
    29. Reddy MS, Kaliamoorthy I, Rajakumar A, Malleeshwaran S, Appuswamy E, Lakshmi S, Varghese J, Rela M. Double-blind randomized controlled trial of the routine perioperative use of terlipressin in adult living donor liver transplantation. Liver Transpl. 2017 Aug;23(8):1007-1014. doi: 10.1002/lt.24759.
  </p>

  <p>
    30. Varghese J, Kedarisetty C, Venkataraman J, Srinivasan V, Deepashree T, Uthappa M, Ilankumaran K, Govil S, Reddy M, Rela M. Combination of TACE and Sorafenib Improves Outcomes in BCLC Stages B/C of Hepatocellular Carcinoma: A Single Centre Experience.Ann Hepatol. 2017 March-April;16(2):247-254. doi: 10.5604/16652681.1231583.
  </p>

  <p>
    31. Rammohan A, Govil S, Vargese J, Kota V, Reddy MS, Rela M. Changing pattern of biliary complications in an evolving liver transplant unit. Liver Transpl. 2017 Apr;23(4):478-486. doi: 10.1002/lt.24736.
  </p>

  <p>
    32. Hanchanale P, Jain M, Varghese J, Rela M. Nocardia liver abscess post liver transplantation-A rare presentation. Transpl Infect Dis. 2017 Apr;19(2). doi: 10.1111/tid.12670.
  </p>

  <p>
    33. Vij M, Shanmugam NP, Reddy MS, Govil S, Rela M. Hepatocarcinogenesis in multidrug-resistant P-glycoprotein 3 deficiency. Pediatr Transplant. 2017 May;21(3). doi: 10.1111/petr.12889.
  </p>

  <p>
    34. Rela M, Reddy MS. Living donor liver transplant (LDLT) is the way forward in Asia. Hepatol Int. 2017 Mar;11(2):148-151. doi: 10.1007/s12072-016-9780-z.
  </p>

  <p>
    35. Reddy MS, Rela M. Portosystemic collaterals in living donor liver transplantation: What is all the fuss about? Liver Transpl. 2017 Apr;23(4):537-544. doi: 10.1002/lt.24719.
  </p>

  <p>
    36. Cherian PT, Mishra AK, Mahmood SM, Sathyanarayanan M, Raya R, Kota V, Rela MS. Long-term health-related quality of life in living liver donors: A south Asian experience. Clin Transplant. 2017 Mar;31(3). doi: 10.1111/ctr.12882.
  </p>

  <p>
    37. Shanmugam N, Scott JX, Kumar V, Vij M, Ramachandran P, Narasimhan G, Reddy MS, Kota V, Munirathnam D, Kelgeri C, Sundaram K, Rela M. Multidisciplinary management of hepatoblastoma in children: Experience from a developing country. Pediatr Blood Cancer. 2017 Mar;64(3). doi: 10.1002/pbc.26249.
  </p>

  <p>
    38. Rammohan A, Govil S, Rela M. Does timing of rearterialization of liver grafts affect biliary complications in living and deceased donor liver transplantation? Liver Transpl. 2016 Nov;22(11):1603-1606. doi: 10.1002/lt.24624
  </p>

  <p>
    39. Govil S, Reddy MS, Rela M. Has “Small-for-Size” Reached Its “Sell-By” Date. Transplantation. 2016 Nov;100(11):e119.
  </p>

  <p>
    40. Jayanthi V, Sarika S, Varghese J, Vaithiswaran V, Sharma M, Reddy MS, Srinivasan V, Reddy GM, Rela M, Kalkura S. Composition of gallbladder bile in healthy individuals and patients with gallstone disease from north and South India. Indian J Gastroenterol. 2016 Sep;35(5):347-353.
  </p>

  <p>
    41. Reddy MS, Rajalingam R, Rela M. Revisiting APOLT for Metabolic Liver Disease: A New Look at an Old Idea. Transplantation. 2017 Feb;101(2):260-266. doi: 10.1097/TP.0000000000001472.
  </p>

  <p>
    42. Rajakumar A, Gupta S, Malleeswaran S, Varghese J, Kaliamoorthy I, Rela M. Anaesthesia and intensive care for simultaneous liver-kidney transplantation: A single-centre experience with 12 recipients. Indian J Anaesth. 2016 Jul;60(7):476-83. doi: 10.4103/0019-5049.186025.
  </p>

  <p>
    43. Sachan D, Kumar A, Jothimani D, Rela M. Delayed Serological Transfusion Reaction After Platelet Transfusion Due to Anti-e. Indian J Hematol Blood Transfus. 2016 Jun;32(Suppl 1):287-9. doi: 10.1007/s12288-016-0635-5. Epub 2016 Jan 19. PubMed PMID: 27408414; PubMed Central PMCID: PMC4925546.
  </p>

  <p>
    44. Palaniappan K, Borkar VV, Safwan M, Vij M, Govil S, Shanmugam N, Rela M. Pediatric hepatocellular carcinoma in a developing country: Is the etiology changing? Pediatr Transplant. 2016 Nov;20(7):898-903. doi: 10.1111/petr.12754. PubMed PMID: 27392999.
  </p>

  <p>
    45. Safwan M, Ramachandran P, Reddy MS, Shanmugam N, Rela M. Living donor liver transplantation for biliary atresia – An Indian experience. Pediatr Transplant. 2016 Dec;20(8):1045-1050. doi: 10.1111/petr.12749. PubMed PMID: 27385081.
  </p>

  <p>
    46. Rela M, Kaliamoorthy I, Reddy MS. Current status of auxiliary partial orthotopic liver transplantation for acute liver failure. Liver Transpl. 2016 Sep;22(9):1265-74. doi: 10.1002/lt.24509. PubMed PMID: 27357489.
  </p>

  <p>
    47. Govil S, Bharatan A, Rammohan A, Kanagavelu R, Kaliamoorthy I, Reddy MS, Rela M. Liver resection for perihilar cholangiocarcinoma – why left is sometimes right. HPB (Oxford). 2016 Jul;18(7):575-9. doi: 10.1016/j.hpb.2016.05.002. Epub 2016 May 26. PubMed PMID: 27346137; PubMed Central PMCID: PMC4925796.
  </p>

  <p>
    48. Jothimani D, Govil S, Rela M. Management of post liver transplantation recurrent hepatitis C infection with directly acting antiviral drugs: a review. Hepatol Int. 2016 Sep;10(5):749-61. doi: 10.1007/s12072-016-9744-3.
  </p>

  <p>
    49. Chaubal G, Borkar VV, Shetty G, Chattopadhyay S, Bahure U, Badhe R, Udare A, Shah S, Gupte P, Shukla A, Rela M, Mohanka R. Estimation of liver volume in the western Indian population. Indian J Gastroenterol. 2016 Jun 18. [Epub ahead of print] PubMed PMID: 27316699.
  </p>

  <p>
    50. Narasimhan G, Safwan M, Kota V, Reddy MS, Bharathan A, Dabora A, Kaliamoorthy I, Kanagavelu RG, Srinivasan V, Rela M. Donor Outcomes in Living Donor Liver Transplantation-Analysis of 275 Donors From a Single Centre in India. Transplantation. 2016 Jun;100(6):1251-6. doi: 10.1097/TP.0000000000001246. PubMed PMID: 27203592.
  </p>

  <p>
    51. Narasimhan G, Kota V, Rela M. Liver transplantation in India. Liver Transpl. 2016 Jul;22(7):1019-24. doi: 10.1002/lt.24459. PubMed PMID: 27082718.
  </p>

  <p>
    52. Kaliamoorthy I, Reddy MS, Rajakumar A, Varghese J, Pandey S, Pillai B, Micheal JC, Kancherla R, Rela M. Safe emergency evacuation of a Tertiary Care Hospital during the “once in a century” floods in Chennai, India. Indian J Crit Care Med. 2016 Feb;20(2):104-8. doi: 10.4103/0972-5229.175933. PubMed PMID: 27076711; PubMed Central PMCID: PMC4810922.
  </p>

  <p>
    52. Ramachandran P, Safwan M, Srinivas S, Shanmugam N, Vij M, Rela M. The extended Kasai portoenterostomy for biliary atresia: A preliminary report. J Indian Assoc Pediatr Surg. 2016 Apr-Jun;21(2):66-71. doi: 10.4103/0971-9261.176941. PubMed PMID: 27046977; PubMed Central PMCID: PMC4790131.
  </p>

  <p>
    54. Khorsandi SE, Yip VS, Cortes M, Jassem W, Quaglia A, O’Grady J, Heneghan M, Aluvihare V, Agarwal K, Menon K, Vilca-Melendez H, Prachalias A, Srinivasan P, Suddle A, Rela M, Heaton N. Does Donation After Cardiac Death Utilization Adversely Effect Hepatocellular Cancer Survival? Transplantation. 2016 Mar 15. [Epub ahead of print] PubMed PMID: 26982954.
  </p>

  <p>
    55. Rajakumar A, Kaliamoorthy I, Reddy MS, Rela M. Anaesthetic considerations for liver transplantation in propionic acidemia. Indian J Anaesth. 2016 Jan;60(1):50-4. doi: 10.4103/0019-5049.174799. PubMed PMID: 26962256; PubMed Central PMCID: PMC4782424.
  </p>

  <p>
    56. Rela M, Reddy MS. “Failure to Rescue” as a Novel Quality Metric in Pediatric Liver Transplantation. Transplantation. 2016 Apr;100(4):707. doi: 10.1097/TP.0000000000001122. PubMed PMID: 26910330.
  </p>

  <p>
    57. Xu J, Sayed BA, Casas-Ferreira AM, Srinivasan P, Heaton N, Rela M, Ma Y, Fuggle S, Legido-Quigley C, Jassem W. The Impact of Ischemia/Reperfusion Injury on Liver Allografts from Deceased after Cardiac Death versus Deceased after Brain Death Donors. PLoS One. 2016 Feb 10;11(2):e0148815. doi: 10.1371/journal.pone.0148815. eCollection 2016. PubMed PMID: 26863224; PubMed Central PMCID: PMC4749185.
  </p>

  <p>
    58. Shanmugam NP, Al-Lawati T, Kelgeri C, Rela M. Auxiliary Liver Transplantation for Acute Liver Failure. Indian Pediatr. 2016 Jan;53(1):67-9. PubMed PMID: 26840680.
  </p>

  <p>
    59. Reddy MS, Shrivastav M, Kaliamoorthy I, Kota V, Dabora A, Govil S, Rela M. Safety of Live Liver Donation by Individuals With G6PD Deficiency: Initial Results and Comparative Study. Transplantation. 2016 Apr;100(4):814-8. doi: 10.1097/TP.0000000000001053. PubMed PMID: 26760569.
  </p>

  <p>
    60. Janani MK, Malathi J, Rela M, Farouk M, Padmapriya J, Madhavan HN. Genotypic Detection of Epstein Barr Virus in Pediatric Transplant Recipients From India. Indian Pediatr. 2015 Nov;52(11):946-50. PubMed PMID: 26615341.
  </p>

  <p>
    61. Xystrakis E, Yuksel M, Lin F, Huang X, Pop OT, Quaglia A, Heaton N, Prachalias A, Rela M, Fuggle S, Ma Y, Jassem W. Impact of Donation Mode on the Proportion and Function of T Lymphocytes in the Liver. PLoS One. 2015 Oct 29;10(10):e0139791. doi: 10.1371/journal.pone.0139791. eCollection 2015. PubMed PMID: 26513368; PubMed Central PMCID: PMC4626218.
  </p>

  <p>
    62. Ramachandran P, Safwan M, Reddy MS, Rela M. Recent Trends in the Diagnosis and Management of Biliary Atresia in Developing Countries. Indian Pediatr. 2015 Oct;52(10):871-9. Review. PubMed PMID: 26499012.
  </p>

  <p>
    63. Sachan D, Jayakumar R, Varghese J, Rela M. An acute hemolytic transfusion reaction due to the “anti-c” rhesus antibody: A case report emphasizing the role of transfusion medicine. Asian J Transfus Sci. 2015 Jul-Dec;9(2):213-5. doi: 10.4103/0973-6247.154256. PubMed PMID: 26420949; PubMed Central PMCID: PMC4562150.
  </p>

  <p>
    64. Sarin SK, Kedarisetty CK, Abbas Z, Amarapurkar D, Bihari C, Chan AC, Chawla YK, Dokmeci AK, Garg H, Ghazinyan H, Hamid S, Kim DJ, Komolmit P, Lata S, Lee GH, Lesmana LA, Mahtab M, Maiwall R, Moreau R, Ning Q, Pamecha V, Payawal DA, Rastogi A, Rahman S, Rela M, Saraya A, Samuel D, Saraswat V, Shah S, Shiha G, Sharma BC, Sharma MK, Sharma K, Butt AS, Tan SS, Vashishtha C, Wani ZA, Yuen MF, Yokosuka O; APASL ACLF Working Party. Acute-on-chronic liver failure: consensus recommendations of the Asian Pacific Association for the Study of the Liver (APASL) 2014. Hepatol Int. 2014 Oct;8(4):453-71. doi: 10.1007/s12072-014-9580-2. Epub 2014 Sep 26. PubMed PMID: 26202751.
  </p>

  <p>
    65. Safwan M, Ramachandran P, Vij M, Shanmugam N, Rela M. Impact of ductal plate malformation on survival with native liver in children with biliary atresia. Pediatr Surg Int. 2015 Sep;31(9):837-43. doi: 10.1007/s00383-015-3728-6. Epub 2015 Jul 4. PubMed PMID: 26140838.
  </p>

  <p>
    66. Govil S, Shanmugam NP, Reddy MS, Narasimhan G, Rela M. A metabolic chimera: Two defective genotypes make a normal phenotype. Liver Transpl. 2015 Nov;21(11):1453-4. doi: 10.1002/lt.24202. Epub 2015 Oct 12. PubMed PMID: 26122900.
  </p>

  <p>
    67. Vij M, Safwan M, Shanmugam NP, Rela M. Liver pathology in severe multidrug resistant 3 protein deficiency: a series of 10 pediatric cases. Ann Diagn Pathol. 2015 Oct;19(5):277-82. doi: 10.1016/j.anndiagpath.2015.06.002. Epub 2015 Jun 9. PubMed PMID: 26117383.
  </p>

  <p>
    68. Safwan M, Vij M, Narasimhan G, Shanmugam N, Rela M. Caroli’s Syndrome with Incidental Fibrolamellar Carcinoma on Liver Explant. Indian J Pediatr. 2015 May 21. [Epub ahead of print] PubMed PMID: 25990596.
  </p>

  <p>
    69. Narasimhan G, Govil S, Rajalingam R, Venkataraman C, Shanmugam NP, Rela M. Preserving double equipoise in living donor liver-kidney transplantation for primary Hyperoxaluria Type 1. Liver Transpl. 2015 May 15. doi: 10.1002/lt.24167.[Epub ahead of print] PubMed PMID: 25980756.
  </p>

  <p>
    70. Wojcicki J, Zen Y, Peddu P, Jain R, Patel AG, Atkinson S, Srinivasan P, Rela M, Heaton N, Prachalias A. Benign histology after pancreaticoduodenectomy for suspected malignancy. Lessons to be learned–a single centre experience. Pol Przegl Chir. 2015 Jan;87(1):6-15. PubMed PMID: 25980043.
  </p>

  <p>
    71. Safwan M, Vij M, Govil S, Rela M. Well-Differentiated Neuroendocrine Tumour of the Extrahepatic Bile Duct: a Case Report with Review of Literature. J Gastrointest Cancer. 2015 May 3. [Epub ahead of print] PubMed PMID: 25935586.
  </p>

  <p>
    72. Khorsandi SE, Athale A, Vilca-Melendez H, Jassem W, Prachalias A, Srinivasan P, Rela M, Heaton N. “Presentation, diagnosis and management of early hepatic venous outflow complications in whole cadaveric liver transplant”. Liver Transpl. 2015 Apr 23. doi: 10.1002/lt.24154. [Epub ahead of print] PubMed PMID: 25907399.
  </p>

  <p>
    73. Reddy MS, Rajalingam R, Rela M. Liver transplantation in acute-on-chronic liver failure: lessons learnt from acute liver failure setting. Hepatol Int. 2015 Jan 8. [Epub ahead of print] PubMed PMID: 25788191.
  </p>

  <p>
    74. Varghese J, Sachan D, Reddy MS, Cherian T, Jothimani D, Venugopal K, Arikichenin O, Perumalla R, Narasimhan G, Shanmugam V, Vijaya S, Venkataraman J, Rela M. Hepatitis B immunoglobulin prophylaxis after liver transplantation: experience in a tertiary transplant centre. J Clin Exp Hepatol. 2014 Sep;4(3):209-13. doi: 10.1016/j.jceh.2014.07.007. Epub 2014 Aug 13. PubMed PMID:25755562; PubMed Central PMCID: PMC4284215.
  </p>

  <p>
    75. Rela M, Bharathan A, Palaniappan K, Cherian PT, Reddy MS. Portal flow modulation in auxiliary partial orthotopic liver transplantation. Pediatr Transplant. 2015 May;19(3):255-60. doi: 10.1111/petr.12436. Epub 2015 Feb 18. PubMed PMID: 25692474.
  </p>

  <p>
    76. Cherian PT, Mishra AK, Bangaari A, Kota V, Sathyanarayanan M, Raya R, Rela M. Better innovate than compromise: a novel hepatic outflow reconstruction technique in pediatric living donor liver transplantation. Pediatr Transplant. 2015 May;19(3):E56-61. doi: 10.1111/petr.12437. Epub 2015 Feb 6. PubMed PMID: 25655683.
  </p>

  <p>
    77. Cherian PT, Mishra AK, Kumar P, Sachan VK, Bharathan A, Srikanth G, Senadhipan B, Rela MS. Laparoscopic liver resection: wedge resections to living donor hepatectomy, are we heading in the right direction? World J Gastroenterol. 2014 Oct 7;20(37):13369-81. doi: 10.3748/wjg.v20.i37.13369. PubMed PMID: 25309070; PubMed Central PMCID: PMC4188891.
  </p>

  <p>
    78. Patra S, Vij M, Kapoor D, Rela M. Unsuspected hepatic schistosomiasis in a liver explant. Trop Gastroenterol. 2014 Jan-Mar;35(1):53-4. PubMed PMID: 25276910.
  </p>

  <p>
    79. Cortes M, Tapuria N, Khorsandi SE, Ibars EP, Vilca-Melendez H, Rela M, Heaton ND. Diaphragmatic hernia after liver transplantation in children: case series and review of the literature. Liver Transpl. 2014 Dec;20(12):1429-35. doi: 10.1002/lt.23977. Epub 2014 Nov 5. PubMed PMID: 25124299.
  </p>

  <p>
    80. Ramachandran P, Shanmugam NP, Sinani SA, Shanmugam V, Srinivas S, Sathiyasekaran M, Tamilvanan V, Rela M. Outcome of partial internal biliary diversion for intractable pruritus in children with cholestatic liver disease. Pediatr Surg Int. 2014 Oct;30(10):1045-9. doi: 10.1007/s00383-014-3559-x. Epub 2014 Jul 27. PubMed PMID: 25064227.
  </p>

  <p>
    81. Patra S, Vij M, Kancharla R, Lingappa L, Rela M. Systemic Wangiella dermatitidis infection presenting as liver mass and obstructive cholangiopathy. Trop Gastroenterol. 2013 Oct-Dec;34(4):277-9. PubMed PMID: 25046897.
  </p>

  <p>
    82. Govil S, Reddy MS, Rela M. Surgical resection techniques for locally advanced hilar cholangiocarcinoma. Langenbecks Arch Surg. 2014 Aug;399(6):707-16. doi: 10.1007/s00423-014-1216-4. Epub 2014 Jun 4. Review. PubMed PMID: 24893723.
  </p>

  <p>
    83. Olithselvan A, Rajagopala S, Vij M, Shanmugam V, Shanmugam N, Rela M. Tuberculosis in liver transplant recipients: experience of a South Indian liver transplant center. Liver Transpl. 2014 Aug;20(8):960-6. doi: 10.1002/lt.23903. PubMed PMID: 24789170.
  </p>

  <p>
    84. Varghese J, Reddy MS, Cherian T, Vijaya S, Jayanthi V, Rela M. Anti-HBs response to hepatitis B immunoglobulin prophylaxis in liver transplant recipients. Indian J Gastroenterol. 2014 May;33(3):226-30. doi: 10.1007/s12664-014-0457-z. Epub 2014 Apr 24. PubMed PMID: 24760685.
  </p>

  <p>
    85. Varghese J, Reddy MS, Venugopal K, Perumalla R, Narasimhan G, Arikichenin O, Shanmugam V, Shanmugam N, Srinivasan V, Jayanthi V, Rela M. Tacrolimus-related adverse effects in liver transplant recipients: its association with trough concentrations. Indian J Gastroenterol. 2014 May;33(3):219-25. doi: 10.1007/s12664-014-0456-0. Epub 2014 Apr 18. PubMed PMID: 24740447.
  </p>

  <p>
    86. Rela M, Rajalingam R, Shanmugam V, O’ Sullivan A, Reddy MS, Heaton N. Novel en-bloc resection of locally advanced hilar cholangiocarcinoma: the Rex recess approach. Hepatobiliary Pancreat Dis Int. 2014 Feb;13(1):93-7. PubMed PMID: 24463086.
  </p>

  <p>
    87. Ramachandran P, Shanmugam NP, Vij M, Rela M. Surgical management of hepatic arterioportal fistula in a neonate. Pediatr Surg Int. 2014 May;30(5):557-9. doi:10.1007/s00383-014-3472-3. Epub 2014 Jan 22. PubMed PMID: 24448912
  </p>

  <p>
    88. Reddy MS, Varghese J, Venkataraman J, Rela M. Matching donor to recipient in liver transplantation: Relevance in clinical practice. World J Hepatol. 2013 Nov 27;5(11):603-11. doi: 10.4254/wjh.v5.i11.603. Review. PubMed PMID: 24303088; PubMed Central PMCID: PMC3847943.
  </p>

  <p>
    89. Dattani N, Baker A, Quaglia A, Melendez HV, Rela M, Heaton N. Clinical and histological outcomes following living-related liver transplantation in children. Clin Res Hepatol Gastroenterol. 2014 Apr;38(2):164-71. doi: 10.1016/j.clinre.2013.10.009. Epub 2013 Nov 26. PubMed PMID: 24290247.
  </p>

  <p>
    90. Olithselvan A, Rela M. Prevalence of hepatitis B and C in puducherry. J Clin Exp Hepatol. 2013 Dec;3(4):364-5. doi: 10.1016/j.jceh.2013.10.002. Epub 2013 Nov 14. PubMed PMID: 25755528; PubMed Central PMCID: PMC3940084.
  </p>

  <p>
    91. Senthil R, Sundaraiya S, Perumalla R, Rela M. Peritoneovenous shunt scintigraphy to assess shunt patency in patients with refractory ascites. J Clin Exp Hepatol. 2013 Dec;3(4):347-50. doi: 10.1016/j.jceh.2013.05.012. Epub 2013 Jun 27. PubMed PMID: 25755522; PubMed Central PMCID: PMC3940400.
  </p>

  <p>
    92. Vij M, Patra S, Rela M. Hepatic metastasis with heterologous rhabdomyoblastic differentiation in a patient with gastrointestinal stromal tumor treated with imatinib. Indian J Pathol Microbiol. 2013 Jul-Sep;56(3):291-3. doi: 10.4103/0377-4929.120402. PubMed PMID: 24152514.
  </p>

  <p>
    93. Sachan D, Varghese J, Joseph J, Srinivasan V, Jayanthi V, Rela M. HBsAg Positive Patient Characteristics in Hospital and Blood Donation Camps. ISRN Hematol. 2013 Sep 4;2013:675191. doi: 10.1155/2013/675191. eCollection 2013. PubMed PMID: 24083029; PubMed Central PMCID: PMC3777120.
  </p>

  <p>
    94. Reddy MS, Narasimhan G, Cherian PT, Rela M. Death of a living liver donor: opening Pandora’s box. Liver Transpl. 2013 Nov;19(11):1279-84. doi: 10.1002/lt.23731. PubMed PMID: 24039073.
  </p>

  <p>
    95. Shukla A, Vadeyar H, Rela M, Shah S. Liver Transplantation: East versus West. J Clin Exp Hepatol. 2013 Sep;3(3):243-53. doi: 10.1016/j.jceh.2013.08.004. Epub 2013 Sep 12. Review. PubMed PMID: 25755506; PubMed Central PMCID: PMC3940244.
  </p>

  <p>
    96. Vij M, Perumalla R, Srivastava M, Rajalingam R, Bharathan A, Periasami S, Rela M. Liver metastasis of extremity pleomorphic liposarcoma treated with hepatic resection. J Gastrointest Cancer. 2014 Dec;45 Suppl 1:51-4. PubMed PMID:23959373.
  </p>

  <p>
    97. Rela M. Technique of hepatic arterial anastomosis in living donor pediatric auxiliary partial orthotopic liver transplantation. Liver Transpl. 2013 Sep;19(9):1046-8. doi: 10.1002/lt.23699. PubMed PMID: 23825046.
  </p>

  <p>
    98. Patra S, Vij M, Kota V, Kancherla R, Rela M. Pigmented perivascular epithelioid cell tumor of the liver: report of a rare case with brief review of literature. J Cancer Res Ther. 2013 Apr-Jun;9(2):305-7. doi: 10.4103/0973-1482.113401. PubMed PMID: 23771383.
  </p>

  <p>
    99. George S, Varghese J, Chandrasekhar S, Perumalla R, Reddy MS, Jayanthi V, Rela M. Gram-negative bacteria causing infective endocarditis: Rare cardiac complication after liver transplantation. World J Hepatol. 2013 May 27;5(5):296-7. doi: 10.4254/wjh.v5.i5.296. PubMed PMID: 23717742; PubMed Central PMCID: PMC3664289.
  </p>

  <p>
    100. Vij M, Patra S, Rela M. Pigmented hepatocellular adenoma with complete CD34 immunostaining pattern: a diagnostic dilemma. Indian J Pathol Microbiol. 2012 Oct-Dec;55(4):528-30. doi: 10.4103/0377-4929.107801. PubMed PMID: 23455796.
  </p>

  <p>
    101. Bernal W, Hyyrylainen A, Gera A, Audimoolam VK, McPhail MJ, Auzinger G, Rela M, Heaton N, O’Grady JG, Wendon J, Williams R. Lessons from look-back in acute liver failure? A single centre experience of 3300 patients. J Hepatol. 2013 Jul;59(1):74-80. doi: 10.1016/j.jhep.2013.02.010. Epub 2013 Feb 22. PubMed PMID:23439263.
  </p>

  <p>
    102. Rela M, Kota V, Shanmugam V, Vadeyar H. Middle hepatic vein to middle hepatic vein anastomosis in right lobe living donor liver transplantation. Liver Transpl. 2013 Feb;19(2):229-31. doi: 10.1002/lt.23569. PubMed PMID: 23404862.
  </p>

  <p>
    103. Kasahara M, Sakamoto S, Shigeta T, Uchida H, Hamano I, Kanazawa H, Kobayashi M, Kitajima T, Fukuda A, Rela M. Reducing the thickness of left lateral segment grafts in neonatal living donor liver transplantation. Liver Transpl. 2013 Feb;19(2):226-8. doi: 10.1002/lt.23572. PubMed PMID: 23172804.
  </p>

  <p>
    104. Cherian T, Giakoustidis A, Yokoyama S, Heneghan M, O’Grady J, Rela M, Wendon J, Heaton DN, Verma A. Treatment of refractory cerebral aspergillosis in a liver transplant recipient with voriconazole: case report and review of the literature. Exp Clin Transplant. 2012 Oct;10(5):482-6. Review. PubMed PMID: 23031086.
  </p>

  <p>
    105. Davila D, Ciria R, Jassem W, Briceño J, Littlejohn W, Vilca-Meléndez H, Srinivasan P, Prachalias A, O’Grady J, Rela M, Heaton N. Prediction models of donor arrest and graft utilization in liver transplantation from maastricht-3 donors after circulatory death. Am J Transplant. 2012 Dec;12(12):3414-24. doi: 10.1111/j.1600-6143.2012.04242.x. Epub 2012 Sep 27. PubMed PMID: 23016623.
  </p>

  <p>
    106. Varghese J, Jayanthi V, Patra S, Rela M. Massive infiltration of liver by metastatic adenocarcinoma: a rare cause of acute hepatic failure. J Clin Exp Hepatol. 2012 Sep;2(3):286-8. doi: 10.1016/j.jceh.2012.06.002. Epub 2012 Sep 21. PubMed PMID: 25755446; PubMed Central PMCID: PMC3940235.
  </p>

  <p>
    107. Varghese J, Jayanthi V, Rela M. Mortality associated with carbapenem-resistant Klebsiella pneumoniae infections in liver transplant recipients. Liver Transpl. 2012 Sep;18(9):1124; author reply 1125. doi: 10.1002/lt.23464. PubMed PMID: 22927143.
  </p>

  <p>
    108. Ciria R, Davila D, Khorsandi SE, Dar F, Valente R, Briceño J, Vilca-Melendez H, Dhawan A, Rela M, Heaton ND. Predictors of early graft survival after pediatric liver transplantation. Liver Transpl. 2012 Nov;18(11):1324-32. doi: 10.1002/lt.23532. PubMed PMID: 22887968.
  </p>

  <p>
    109. Cresswell AB, Jassem W, Srinivasan P, Prachalias AA, Sizer E, Burnal W, Auzinger G, Muiesan P, Rela M, Heaton ND, Bowles MJ, Wendon JA. The effect of body position on compartmental intra-abdominal pressure following liver transplantation. Ann Intensive Care. 2012 Jul 5;2 Suppl 1:S12. doi: 10.1186/2110-5820-2-S1-S12. Epub 2012 Jul 5. PubMed PMID: 22873413; PubMed Central PMCID: PMC3390292.
  </p>

  <p>
    110. Patra S, Vij M, Varghese JS, Rela M. Aggressive primary hyperoxaluria involving the liver in an adult. Liver Int. 2012 Nov;32(10):1564. doi: 10.1111/j.1478-3231.2012.02845.x. Epub 2012 Jul 12. PubMed PMID: 22784009.
  </p>

  <p>
    111. Patra S, Vij M, Venugopal K, Rela M. Hepatic solitary fibrous tumor: report of a rare case. Indian J Pathol Microbiol. 2012 Apr-Jun;55(2):236-8. doi: 10.4103/0377-4929.97892. PubMed PMID: 22771653.
  </p>

  <p>
    112. Stangou AJ, Lobato L, Zeldenrust S, Rela M, Portmann B, Linke RP, Conceicao I, Otto G, Wilczek H, Suhr O, Azoulay D, Grateau G, Picken M, O’Grady J, Heaton N, Ericzon BG, Benson MD. Solid organ transplantation for non-TTR hereditary amyloidosis: report from the 1st International Workshop on the Hereditary Renal Amyloidoses. Amyloid. 2012 Jun;19 Suppl 1:81-4. doi: 10.3109/13506129.2012.668503. Epub 2012 Apr 27. PubMed PMID: 22540225.
  </p>

  <p>
    113. Suzuki H, Bartlett AS, Muiesan P, Jassem W, Rela M, Heaton N. High model for end-stage liver disease score as a predictor of survival during long-term follow-up after liver transplantation. Transplant Proc. 2012 Mar;44(2):384-8. doi: 10.1016/j.transproceed.2011.11.013. PubMed PMID: 22410023.
  </p>

  <p>
    114. Varghese J, Gomathy N, Rajashekhar P, Venugopal K, Olithselvan A, Vivekanandan S, Naresh S, Sujatha C, Vijaya S, Jayanthi V, Rela M. Perioperative bacterial infections in deceased donor and living donor liver transplant recipients. J Clin Exp Hepatol. 2012 Mar;2(1):35-41. doi: 10.1016/S0973-6883(12)60081-4. Epub 2012 Apr 12. PubMed PMID: 25755404; PubMed Central PMCID: PMC3940144.
  </p>

  <p>
    115. Sutcliffe RP, Battula N, Haque A, Ali A, Srinivasan P, Atkinson SW, Rela M, Heaton ND, Prachalias AA. Utility of drain fluid amylase measurement on the first postoperative day after pancreaticoduodenectomy. World J Surg. 2012 Apr;36(4):879-83. doi: 10.1007/s00268-012-1460-0. PubMed PMID: 22354484.
  </p>

  <p>
    116. Marangoni G, O’Sullivan A, Faraj W, Heaton N, Rela M. Pancreatectomy with synchronous vascular resection–an argument in favour. Surgeon. 2012 Apr;10(2):102-6. doi: 10.1016/j.surge.2011.12.001. Epub 2011 Dec 30. Review. PubMed PMID: 22209537.
  </p>

  <p>
    117. Zen Y, Quaglia A, Heaton N, Rela M, Portmann B. Two distinct pathways of carcinogenesis in primary sclerosing cholangitis. Histopathology. 2011 Dec;59(6):1100-10. doi: 10.1111/j.1365-2559.2011.04048.x. PubMed PMID: 22175890.
  </p>

  <p>
    118. Joshi D, Bjarnason I, Belgaumkar A, O’Grady J, Suddle A, Heneghan MA, Aluvihare V, Rela M, Heaton N, Agarwal K. The impact of inflammatory bowel disease post-liver transplantation for primary sclerosing cholangitis. Liver Int. 2013 Jan;33(1):53-61. doi: 10.1111/j.1478-3231.2011.02677.x. Epub 2011 Nov 22. PubMed PMID: 22103794.
  </p>

  <p>
    119. DeOliveira ML, Jassem W, Valente R, Khorsandi SE, Santori G, Prachalias A, Srinivasan P, Rela M, Heaton N. Biliary complications after liver transplantation using grafts from donors after cardiac death: results from a matched control study in a single large volume center. Ann Surg. 2011 Nov;254(5):716-22; discussion 722-3. doi: 10.1097/SLA.0b013e318235c572. PubMed PMID: 22042467.
  </p>

  <p>
    120. Cherian PT, Alrabih W, Douiri A, Quaglia A, Heneghan MA, O’Grady J, Rela M, Heaton ND. Liver transplantation in human immunodeficiency virus-infected patients: procoagulant, but is antithrombotic prophylaxis required? Liver Transpl. 2012 Jan;18(1):82-8. doi: 10.1002/lt.22449. PubMed PMID: 22006832.
  </p>

  <p>
    121. Basso MS, Subramaniam P, Tredger M, Verma A, Heaton N, Rela M, Mieli-Vergani G, Dhawan A. Sirolimus as renal and immunological rescue agent in pediatric liver transplant recipients. Pediatr Transplant. 2011 Nov;15(7):722-7. doi: 10.1111/j.1399-3046.2011.01560.x. PubMed PMID: 22004546.
  </p>

  <p>
    122. Shanmugam NP, Perumalla R, Gopinath R, Olithselvan A, Varghese J, Kapoor D, Rela M. Auxiliary liver transplantation: a form of gene therapy in selective metabolic disorders. J Clin Exp Hepatol. 2011 Sep;1(2):118-20. doi: 10.1016/S0973-6883(11)60132-1. Epub 2011 Nov 9. PubMed PMID: 25755324; PubMed Central PMCID: PMC3940636.
  </p>

  <p>
    123. Marangoni G, Ali A, Faraj W, Heaton N, Rela M. Clinical features and treatment of sump syndrome following hepaticojejunostomy. Hepatobiliary Pancreat Dis Int. 2011 Jun;10(3):261-4. PubMed PMID: 21669568.
  </p>

  <p>
    124. Rajagopala S, Olithselvan A, Varghese J, Shanmugam N, Rela M. Latent Mycobacterium tuberculosis Infection in Liver Transplant Recipients-Controversies in Current Diagnosis and Management. J Clin Exp Hepatol. 2011 Jun;1(1):34-7. doi: 10.1016/S0973-6883(11)60120-5. Epub 2011 Aug 26. PubMed PMID: 25755308; PubMed Central PMCID: PMC3940303.
  </p>

  <p>
    125. Vara R, Turner C, Mundy H, Heaton ND, Rela M, Mieli-Vergani G, Champion M, Hadzic N. Liver transplantation for propionic acidemia in children. Liver Transpl. 2011 Jun;17(6):661-7. doi: 10.1002/lt.22279. PubMed PMID: 21618686.
  </p>

  <p>
    126. Mirza D, Millar AJ, Sharif K, Vilca-Melendez H, Rela M, Heaton N. The use of TachoSil in children undergoing liver resection with or without segmental liver transplantation. Eur J Pediatr Surg. 2011 Mar;21(2):111-5. doi: 10.1055/s-0030-1267221. Epub 2011 Apr 14. PubMed PMID: 21494994.
  </p>

  <p>
    127. Hadzic N, Quaglia A, Portmann B, Paramalingam S, Heaton ND, Rela M, Mieli-Vergani G, Davenport M. Hepatocellular carcinoma in biliary atresia: King’s College Hospital experience. J Pediatr. 2011 Oct;159(4):617-22.e1. doi:10.1016/j.jpeds.2011.03.004. Epub 2011 Apr 13. PubMed PMID: 21489554.
  </p>

  <p>
    128. Sutcliffe RP, Lewis D, Kane PA, Portmann BC, O’Grady JG, Karani JB, Rela M, Heaton ND. Manganese-enhanced MRI predicts the histological grade of hepatocellular carcinoma in potential surgical candidates. Clin Radiol. 2011 Mar;66(3):237-43. doi: 10.1016/j.crad.2010.08.007. Epub 2010 Dec 23. PubMed PMID: 21295202.
  </p>

  <p>
    129. Howlader M, Heaton N, Rela M. Resection of liver metastases from breast cancer: towards a management guideline. Int J Surg. 2011;9(4):285-91. doi: 10.1016/j.ijsu.2011.01.009. Epub 2011 Jan 31. Review. PubMed PMID: 21281746.
  </p>

  <p>
    130. Giakoustidis A, Cherian PT, Zen Y, Jassem W, Prachalias A, Srinivasan P, Heaton ND, Rela M. Metastatic pulmonary adenocarcinoma 6 years after curative resection for ampullary adenocarcinoma. Metastatic disease from initial primary or metachronous tumour? JOP. 2011 Jan 5;12(1):32-6. PubMed PMID: 21206098.
  </p>

  <p>
    131. Sutcliffe RP, Lolis E, Prachalias AA, Srinivasan P, Rela M, Rela M, Heaton ND. Use of an aberrant right hepatic artery arising from the superior mesenteric artery of the recipient for arterial reconstruction in liver transplantation. Ann Transplant. 2010 Oct-Dec;15(4):44-8. PubMed PMID: 21183875.
  </p>

  <p>
    132. Yokoyama S, Bartlett A, Dar FS, Heneghan M, O’Grady J, Rela M, Heaton N. Outcome of liver transplantation for haemophilia. HPB (Oxford). 2011 Jan;13(1):40-5. doi: 10.1111/j.1477-2574.2010.00237.x. Epub 2010 Dec 1. PubMed PMID: 21159102; PubMed Central PMCID: PMC3019540.
  </p>

  <p>
    133. Sethi H, Peddu P, Prachalias A, Kane P, Karani J, Rela M, Heaton N. Selective embolization for bleeding visceral artery pseudoaneurysms in patients with pancreatitis. Hepatobiliary Pancreat Dis Int. 2010 Dec;9(6):634-8. PubMed PMID: 21134834.
  </p>

  <p>
    134. Fabre JW, Whitehorne M, Grehan A, Sawyer GJ, Zhang X, Davenport M, Rela M. Critical physiological and surgical considerations for hydrodynamic pressurization of individual segments of the pig liver. Hum Gene Ther. 2011 Jul;22(7):879-87. doi: 10.1089/hum.2010.144. Epub 2011 Mar 7. PubMed PMID: 21091276.
  </p>

  <p>
    135. Legido-Quigley C, Cloarec O, Parker DA, Murphy GM, Holmes E, Lindon JC, Nicholson JK, Mitry RR, Vilca-Melendez H, Rela M, Dhawan A, Heaton N. First example of hepatocyte transplantation to alleviate ornithine transcarbamylase deficiency, monitored by NMR-based metabonomics. Bioanalysis. 2009 Dec;1(9):1527-35. doi: 10.4155/bio.09.112. PubMed PMID: 21083101.
  </p>

  <p>
    136. Chava SP, Singh B, Stangou A, Battula N, Bowles M, O’Grady J, Rela M, Heaton ND. Simultaneous combined liver and kidney transplantation: a single center experience. Clin Transplant. 2010 May-Jun;24(3):E62-8. doi: 10.1111/j.1399-0012.2010.01168.x. PubMed PMID: 20618811.
  </p>

  <p>
    137. Sagias FG, Mitry RR, Hughes RD, Lehec SC, Patel AG, Rela M, Mieli-Vergani G, Heaton ND, Dhawan A. N-acetylcysteine improves the viability of human hepatocytes isolated from severely steatotic donor liver tissue. Cell Transplant. 2010;19(11):1487-92. doi: 10.3727/096368910X514620. Epub 2010 Jun 29. PubMed PMID: 20587150.
  </p>

  <p>
    138. Bartlett A, Vara R, Muiesan P, Mariott P, Dhawan A, Mieli-Vergani G, Rela M, Heaton N. A single center experience of donation after cardiac death liver transplantation in pediatric recipients. Pediatr Transplant. 2010 May;14(3):388-92. doi: 10.1111/j.1399-3046.2009.01206.x. PubMed PMID: 20519017.
  </p>

  <p>
    139. Sutcliffe RP, Lam W, O’Sullivan A, Prachalias A, Rela M, Heaton N. Pancreaticoduodenectomy after liver transplantation in patients with primary sclerosing cholangitis complicated by distal pancreatobiliary malignancy. World J Surg. 2010 Sep;34(9):2128-32. doi: 10.1007/s00268-010-0624-z. PubMed PMID: 20499064.
  </p>

  <p>
    140. Foxton MR, Al-Freah MA, Portal AJ, Sizer E, Bernal W, Auzinger G, Rela M, Wendon JA, Heaton ND, O’Grady JG, Heneghan MA. Increased model for end-stage liver disease score at the time of liver transplant results in prolonged hospitalization and overall intensive care unit costs. Liver Transpl. 2010 May;16(5):668-77. doi: 10.1002/lt.22027. PubMed PMID: 20440776.
  </p>

  <p>
    141. Dar FS, Asai K, Haque AR, Cherian T, Rela M, Heaton N. Liver transplantation for acute intermittent porphyria: a viable treatment? Hepatobiliary Pancreat Dis Int. 2010 Feb;9(1):93-6. PubMed PMID: 20133237.
  </p>

  <p>
    142. Faraj W, Dar F, Bartlett A, Melendez HV, Marangoni G, Mukherji D, Vergani GM, Dhawan A, Heaton N, Rela M. Auxiliary liver transplantation for acute liver failure in children. Ann Surg. 2010 Feb;251(2):351-6. doi: 10.1097/SLA.0b013e3181bdfef6. PubMed PMID: 20054274.
  </p>

  <p>
    143. O’Sullivan AW, Heaton N, Rela M. Cancer of the uncinate process of the pancreas: surgical anatomy and clinicopathological features. Hepatobiliary Pancreat Dis Int. 2009 Dec;8(6):569-74. Review. PubMed PMID: 20007071.
  </p>

  <p>
    144. Jassem W, Fuggle S, Thompson R, Arno M, Taylor J, Byrne J, Heaton N, Rela M. Effect of ischemic preconditioning on the genomic response to reperfusion injury in deceased donor liver transplantation. Liver Transpl. 2009 Dec;15(12):1750-65. doi: 10.1002/lt.21936. PubMed PMID: 19938126.
  </p>

  <p>
    145. Carswell KA, Sagias FG, Murgatroyd B, Rela M, Heaton N, Patel AG. Laparoscopic versus open left lateral segmentectomy. BMC Surg. 2009 Sep 7;9:14. doi:10.1186/1471-2482-9-14. PubMed PMID: 19735573; PubMed Central PMCID: PMC2742511.
  </p>

  <p>
    146. El-Ghazaly Harb ST, O’Sullivan AW, Marangoni G, Heaton ND, Rela M. Managing arterial collaterals due to coeliac axis stenosis during pancreaticoduodenectomy. JOP. 2009 Sep 4;10(5):547-9. Review. PubMed PMID: 19734635.
  </p>

  <p>
    147. Al-Hussaini A, Taylor RM, Samyn M, Bansal S, Heaton N, Rela M, Mieli-Vergani G, Dhawan A. Long-term outcome and management of hepatopulmonary syndrome in children. Pediatr Transplant. 2010 Mar;14(2):276-82. doi: 10.1111/j.1399-3046.2009.01218.x. Epub 2009 Aug 3. PubMed PMID: 19686444.
  </p>

  <p>
    148. Bartlett A, Rela M. Progress in surgical techniques in pediatric liver transplantation. Pediatr Transplant. 2010 Feb;14(1):33-40. doi: 10.1111/j.1399-3046.2009.01209.x. Epub 2009 Jul 29. Review. PubMed PMID: 19659807.
  </p>

  <p>
    149. Stangou AJ, Banner NR, Hendry BM, Rela M, Portmann B, Wendon J, Monaghan M, Maccarthy P, Buxton-Thomas M, Mathias CJ, Liepnieks JJ, O’Grady J, Heaton ND, Benson MD. Hereditary fibrinogen A alpha-chain amyloidosis: phenotypic characterization of a systemic disease and the role of liver transplantation. Blood. 2010 Apr 15;115(15):2998-3007. doi: 10.1182/blood-2009-06-223792. Epub 2009 Jul 24. PubMed PMID: 19633201.
  </p>

  <p>
    150. Faraj W, Dar F, Marangoni G, Alvarez FE, Howlader M, Mukherji D, Heaton N, Rela M. Liver transplantation for syndromic biliary atresia with a pedunculated accessory hepatic lobe. Pediatr Transplant. 2010 Feb;14(1):E1-3. doi: 10.1111/j.1399-3046.2009.01190.x. Epub 2009 May 30. PubMed PMID: 19496982.
  </p>

  <p>
    151. Dar FS, Faraj W, Zaman MB, Bartlett A, Bomford A, O’Sullivan A, O’Grady J, Heneghan M, Rela M, Heaton ND. Outcome of liver transplantation in hereditary hemochromatosis. Transpl Int. 2009 Jul;22(7):717-24. doi: 10.1111/j.1432-2277.2009.00863.x. Epub 2009 Mar 16. PubMed PMID: 19490544.
  </p>

  <p>
    152. Thomas H, Marriott P, Portmann B, Heaton N, Rela M. Cystic dystrophy in heterotopic pancreas: a rare indication for pancreaticoduodenectomy. Hepatobiliary Pancreat Dis Int. 2009 Apr;8(2):215-7. PubMed PMID: 19357039.
  </p>

  <p>
    153. Sawyer GJ, Rela M, Davenport M, Whitehorne M, Zhang X, Fabre JW. Hydrodynamic gene delivery to the liver: theoretical and practical issues for clinical application. Curr Gene Ther. 2009 Apr;9(2):128-35. Review. PubMed PMID: 19355870.
  </p>

  <p>
    154. Chava SP, Singh B, Zaman MB, Rela M, Heaton ND. Current indications for combined liver and kidney transplantation in adults. Transplant Rev (Orlando). 2009 Apr;23(2):111-9. doi: 10.1016/j.trre.2009.01.005. Review. PubMed PMID: 19298942.
  </p>

  <p>
    155. O’Riordan A, Dutt N, Cairns H, Rela M, O’Grady JG, Heaton N, Hendry BM. Renal biopsy in liver transplant recipients. Nephrol Dial Transplant. 2009 Jul;24(7):2276-82. doi: 10.1093/ndt/gfp112. Epub 2009 Mar 16. PubMed PMID: 19293134.
  </p>

  <p>
    156. Turkova A, Ball C, Gilmour-White S, Rela M, Mieli-Vergani G. A paediatric case of acute liver failure associated with efavirenz-based highly active antiretroviral therapy and effective use of raltegravir in combination antiretroviral treatment after liver transplantation. J Antimicrob Chemother. 2009 Mar;63(3):623-5. doi:10.1093/jac/dkn548. Epub 2009 Jan 22. PubMed PMID:19164417.
  </p>

  <p>
    157. Sze YK, Dhawan A, Taylor RM, Bansal S, Mieli-Vergani G, Rela M, Heaton N. Pediatric liver transplantation for metabolic liver disease: experience at King’s College Hospital. Transplantation. 2009 Jan 15;87(1):87-93. doi: 10.1097/TP.0b013e31818bc0c4. PubMed PMID: 19136896.
  </p>

  <p>
    158. Joshi D, Rela M, Rizzi P, Heneghan M, O’Grady J, Portmann B, O’Donohue J. Iron-deficiency anaemia. BMJ Case Rep. 2009;2009:bcr2006101725. doi: 10.1136/bcr.2006.101725. Epub 2009 Feb 16. PubMed PMID: 21687176; PubMed Central PMCID: PMC3105864.
  </p>

  <p>
    159. Marangoni G, Faraj W, Sethi H, Rela M, Muiesan P, Heaton N. Liver resection in liver transplant recipients. Hepatobiliary Pancreat Dis Int. 2008 Dec;7(6):590-4. PubMed PMID: 19073403.
  </p>

  <p>
    160. Bernal W, Cross TJ, Auzinger G, Sizer E, Heneghan MA, Bowles M, Muiesan P, Rela M, Heaton N, Wendon J, O’Grady JG. Outcome after wait-listing for emergency liver transplantation in acute liver failure: a single centre experience. J Hepatol. 2009 Feb;50(2):306-13. doi: 10.1016/j.jhep.2008.09.012. Epub 2008 Nov 17. PubMed PMID: 19070386.
  </p>

  <p>
    161. Battula N, Malireddy K, Madanur M, Srinivasan P, Karani J, Rela M. True giant aneurysm of gastroduodenal artery. Int J Surg. 2008 Dec;6(6):459-61. doi:10.1016/j.ijsu.2006.05.010. Epub 2006 Jun 21. PubMed PMID: 19059144.
  </p>

  <p>
    162. Thomas H, Madanur M, Bartlett A, Marangoni G, Heaton N, Rela M. Pancreatic trauma–12-year experience from a tertiary center. Pancreas. 2009 Mar;38(2):113-6. doi: 10.1097/MPA.0b013e31818d92d7. PubMed PMID: 19002020.
  </p>

  <p>
    163. Faraj W, Dar F, Marangoni G, Bartlett A, Melendez HV, Hadzic D, Dhawan A, Mieli-Vergani G, Rela M, Heaton N. Liver transplantation for hepatoblastoma. Liver Transpl. 2008 Nov;14(11):1614-9. doi: 10.1002/lt.21586. PubMed PMID: 18975296.
  </p>

  <p>
    164. Battula N, Madanur M, Priest O, Srinivasan P, O’Grady J, Heneghan MA, Bowles M, Muiesan P, Heaton N, Rela M. Spontaneous rupture of hepatocellular carcinoma: a Western experience. Am J Surg. 2009 Feb;197(2):164-7. doi:10.1016/j.amjsurg.2007.10.016. Epub 2008 Oct 16. PubMed PMID: 18926518.
  </p>

  <p>
    165. Quaglia A, Portmann BC, Knisely AS, Srinivasan P, Muiesan P, Wendon J, Heneghan MA, O’Grady JG, Samyn M, Hadzic D, Dhawan A, Mieli-Vergani G, Heaton N, Rela M. Auxiliary transplantation for acute liver failure: Histopathological study of native liver regeneration. Liver Transpl. 2008 Oct;14(10):1437-48. doi:10.1002/lt.21568. Erratum in: Liver Transpl. 2009 Jan;15(1):119. Knisely, Alex S [corrected to Knisely, A S]. PubMed PMID: 18825705.
  </p>

  <p>
    166. Aw MM, Verma A, Rela M, Heaton N, Mieli-Vergani G, Dhawan A. Long-term outcome of mycophenolate mofetil rescue therapy for resistant acute allograft rejection in pediatric liver transplant recipients. Liver Transpl. 2008 Sep;14(9):1303-8. doi: 10.1002/lt.21530. PubMed PMID: 18756458.
  </p>

  <p>
    167. Tucker ON, Marriott P, Rela M, Heaton N. Emergency liver transplantation following severe liver trauma. Liver Transpl. 2008 Aug;14(8):1204-10. doi: 10.1002/lt.21555. PubMed PMID: 18668654.
  </p>

  <p>
    168. Zhao M, Amiel SA, Ajami S, Jiang J, Rela M, Heaton N, Huang GC. Amelioration of streptozotocin-induced diabetes in mice with cells derived from human marrow stromal cells. PLoS One. 2008 Jul 16;3(7):e2666. doi: 10.1371/journal.pone.0002666. PubMed PMID: 18628974; PubMed Central PMCID: PMC2441861.
  </p>

  <p>
    169. Heaton N, Srinivasan P, Prachalias A, Rela M. Overcoming the limitations of living donor and split liver transplantation: a proposal for adult recipients (the best of the East in the West). Liver Transpl. 2008 Jul;14(7):932-4. doi: 10.1002/lt.21512. PubMed PMID: 18581466.
  </p>

  <p>
    170. Heaton N, Faraj W, Melendez HV, Jassem W, Muiesan P, Mieli-Vergani G, Dhawan A, Rela M. Living related liver transplantation in children. Br J Surg. 2008 Jul;95(7):919-24. doi: 10.1002/bjs.6060. PubMed PMID: 18496888.
  </p>

  <p>
    171. Dar FS, Faraj W, Heaton ND, Rela M. Variation in the venous drainage of left lateral segment liver graft requiring reconstruction of segment III vein with donor iliac artery. Liver Transpl. 2008 Apr;14(4):576-9. doi: 10.1002/lt.21391. PubMed PMID: 18383095.
  </p>

  <p>
    172. Maguire D, Hart R, Heaton N, Rela M. A complication of infrarenal arterial conduit following orthotopic liver transplant. HPB (Oxford). 2001;3(4):275-7. doi: 10.1080/136518201753335467. PubMed PMID: 18333031; PubMed Central PMCID: PMC2020635.
  </p>

  <p>
    173. Austin MJ, McDougall NI, Wendon JA, Sizer E, Knisely AS, Rela M, Wilson C, Callender ME, O’Grady JG, Heneghan MA. Safety and efficacy of combined use of sildenafil, bosentan, and iloprost before and after liver transplantation in severe portopulmonary hypertension. Liver Transpl. 2008 Mar;14(3):287-91. doi: 10.1002/lt.21310. PubMed PMID: 18306330.
  </p>

  <p>
    174. Sethi H, Srinivasan P, Marangoni G, Prachalias A, Rela M, Heaton N. Pancreaticoduodenectomy with radical lymphadenectomy is not contraindicated for patients with established chronic liver disease and portal hypertension. Hepatobiliary Pancreat Dis Int. 2008 Feb;7(1):82-5. PubMed PMID: 18234644.
  </p>

  <p>
    175. Quaglia A, Lehec SC, Hughes RD, Mitry RR, Knisely AS, Devereaux S, Richards J, Rela M, Heaton ND, Portmann BC, Dhawan A. Liver after hepatocyte transplantation for liver-based metabolic disorders in children. Cell Transplant. 2008;17(12):1403-14. PubMed PMID: 19364077.
  </p>

  <p>
    176. Tucker ON, Rela M. Controversies in the management of borderline resectable proximal pancreatic adenocarcinoma with vascular involvement. HPB Surg. 2008;2008:839503. doi: 10.1155/2008/839503. Epub 2009 Mar 11. PubMed PMID: 19283083; PubMed Central PMCID: PMC2654339.
  </p>

  <p>
    177. Jassem W, Heaton ND, Rela M. Reducing bile leak following segmental liver transplantation: understanding biliary anatomy of the caudate lobe. Am J Transplant. 2008 Feb;8(2):271-4. Epub 2007 Dec 19. PubMed PMID: 18162089.
  </p>

  <p>
    178. Fabre JW, Grehan A, Whitehorne M, Sawyer GJ, Dong X, Salehi S, Eckley L, Zhang X, Seddon M, Shah AM, Davenport M, Rela M. Hydrodynamic gene delivery to the pig liver via an isolated segment of the inferior vena cava. Gene Ther. 2008 Mar;15(6):452-62. Epub 2007 Nov 15. PubMed PMID: 18004400.
  </p>

  <p>
    179. Zhao M, Amiel SA, Christie MR, Muiesan P, Srinivasan P, Littlejohn W, Rela M, Arno M, Heaton N, Huang GC. Evidence for the presence of stem cell-like progenitor cells in human adult pancreas. J Endocrinol. 2007 Dec;195(3):407-14. PubMed PMID: 18000303.
  </p>

  <p>
    180. Hadzic N, Height S, Ball S, Rela M, Heaton ND, Veys P, Mieli-Vergani G. Evolution in the management of acute liver failure-associated aplastic anaemia in children: a single centre experience. J Hepatol. 2008 Jan;48(1):68-73. Epub 2007 Oct 25. PubMed PMID: 17998144.
  </p>

  <p>
    181. Cross TJ, Antoniades CG, Muiesan P, Al-Chalabi T, Aluvihare V, Agarwal K, Portmann BC, Rela M, Heaton ND, O’Grady JG, Heneghan MA. Liver transplantation in patients over 60 and 65 years: an evaluation of long-term outcomes and survival. Liver Transpl. 2007 Oct;13(10):1382-8. PubMed PMID: 17902123.
  </p>

  <p>
    182. Sethi H, Madanur M, Srinivasan P, Portmann B, Heaton N, Rela M. Non-functioning well-differentiated neuroendocrine tumor of the extrahepatic bile duct: an unusual suspect? Hepatobiliary Pancreat Dis Int. 2007 Oct;6(5):549-52. PubMed PMID: 17897922.
  </p>

  <p>
    183. Zhao M, Muiesan P, Amiel SA, Srinivasan P, Asare-Anane H, Fairbanks L, Persaud S, Jones P, Jones J, Ashraf S, Littlejohn W, Rela M, Heaton N, Huang GC. Human islets derived from donors after cardiac death are fully biofunctional. Am J Transplant. 2007 Oct;7(10):2318-25. PubMed PMID: 17845565.
  </p>

  <p>
    184. Rela M, Battula N, Madanur M, Mieli-Vergani G, Dhawan A, Champion M, Raiman J, Heaton N. Auxiliary liver transplantation for propionic acidemia: a 10-year follow-up. Am J Transplant. 2007 Sep;7(9):2200-3. PubMed PMID: 17697263.
  </p>

  <p>
    185. Madanur MA, Battula N, Azam MO, Heaton N, Rela M. Chylous ascites after pancreatico-duodenectomy cholangiocarcinoma xenografts in nude mice. Hepatobiliary Pancreat Dis Int. 2007 Aug;6(4):416-9. PubMed PMID: 17690041.
  </p>

  <p>
    186. Madanur MA, Battula N, Sethi H, Deshpande R, Heaton N, Rela M. Pseudoaneurysm following laparoscopic cholecystectomy. Hepatobiliary Pancreat Dis Int. 2007 Jun;6(3):294-8. PubMed PMID: 17548254.
  </p>

  <p>
    187. Bartlett A, Rela M, Heaton N. Reperfusion of the liver allograft with blue blood: is it still the royal perfusate? Am J Transplant. 2007 Jul;7(7):1689-91. Epub 2007 May 26. PubMed PMID: 17532754.
  </p>

  <p>
    188. Rela M, Jassem W. Transplantation from non-heart-beating donors. Transplant Proc. 2007 Apr;39(3):726-7. PubMed PMID: 17445583.
  </p>

  <p>
    189. Battula N, Srinivasan P, Madanur M, Chava SP, Priest O, Rela M, Heaton N. Ruptured hepatocellular carcinoma following chemoembolization: a western experience. Hepatobiliary Pancreat Dis Int. 2007 Feb;6(1):49-51. PubMed PMID: 17287166.
  </p>

  <p>
    190. Foxton MR, Kendrick S, Sizer E, Muiesan P, Rela M, Wendon J, Heaton ND, O’Grady JG, Heneghan MA. Change in model for end-stage liver disease score on the transplant waiting list predicts survival in patients undergoing liver transplantation. Transpl Int. 2006 Dec;19(12):988-94. PubMed PMID: 17081228.
  </p>

  <p>
    191. Madanur MA, Battula N, Davenport M, Dhawan A, Rela M. Staged resection for a ruptured hepatoblastoma: a 6-year follow-up. Pediatr Surg Int. 2007 Jun;23(6):609-11. Epub 2006 Oct 26. Review. PubMed PMID: 17066271.
  </p>

  <p>
    192. Tucker O, Prachalias A, Kane P, Rela M. Graft positioning at liver transplantation in situs inversus. Liver Transpl. 2006 Nov;12(11):1720-2. PubMed PMID: 17058256.
  </p>

  <p>
    193. Tucker O, Rela M. Letter 2: Systematic review of outcome of synchronous portal-superior mesenteric vein resection during pancreatectomy for cancer (Br J Surg 2006; 93: 662 -673). Br J Surg. 2006 Oct;93(10):1303-4. PubMed PMID: 16983743.
  </p>

  <p>
    194. Battula N, Srinivasan P, Prachalias A, Rela M, Heaton N. Primary pancreatic lymphoma: diagnostic and therapeutic dilemma. Pancreas. 2006 Aug;33(2):192-4. Review. PubMed PMID: 16868486.
  </p>

  <p>
    195. Cucchetti A, Vivarelli M, Heaton ND, Phillips S, Piscaglia F, Bolondi L, La Barba G, Foxton MR, Rela M, O’Grady J, Pinna AD. Artificial neural network is superior to MELD in predicting mortality of patients with end-stage liver disease. Gut. 2007 Feb;56(2):253-8. Epub 2006 Jun 29. PubMed PMID: 16809421; PubMed Central PMCID: PMC1856758.
  </p>

  <p>
    196. Christopher V, Al-Chalabi T, Richardson PD, Muiesan P, Rela M, Heaton ND, O’Grady JG, Heneghan MA. Pregnancy outcome after liver transplantation: a single-center experience of 71 pregnancies in 45 recipients. Liver Transpl. 2006 Jul;12(7):1138-43. PubMed PMID: 16799943.
  </p>

  <p>
    197. Muiesan P, Jassem W, Girlanda R, Steinberg R, Vilca-Melendez H, Mieli-Vergani G, Dhawan A, Rela M, Heaton N. Segmental liver transplantation from non-heart beating donors–an early experience with implications for the future. Am J Transplant. 2006 May;6(5 Pt 1):1012-6. PubMed PMID: 16611338.
  </p>

  <p>
    198. Hughes RD, Mitry RR, Dhawan A, Lehec SC, Girlanda R, Rela M, Heaton ND, Muiesan P. Isolation of hepatocytes from livers from non-heart-beating donors for cell transplantation. Liver Transpl. 2006 May;12(5):713-7. PubMed PMID: 16528714.
  </p>

  <p>
    199. Phillips SD, Maguire D, Deshpande R, Muiesan P, Bowles MJ, Rela M, Heaton ND. A prospective study investigating the cost effectiveness of intraoperative blood salvage during liver transplantation. Transplantation. 2006 Feb 27;81(4):536-40. PubMed PMID: 16495800.
  </p>

  <p>
    200. Jassem W, Fuggle SV, Cerundolo L, Heaton ND, Rela M. Ischemic preconditioning of cadaver donor livers protects allografts following transplantation. Transplantation. 2006 Jan 27;81(2):169-74. PubMed PMID: 16436958.
  </p>

  <p>
    201. Orr DW, Portmann BC, Knisely AS, Stoll S, Rela M, Muiesan P, Bowles MJ, Heaton ND, O’Grady JG, Heneghan MA. Anti-interleukin 2 receptor antibodies and mycophenolate mofetil for treatment of steroid-resistant rejection in adult liver transplantation. Transplant Proc. 2005 Dec;37(10):4373-9. PubMed PMID: 16387124.
  </p>

  <p>
    202. Terry C, Mitry RR, Lehec SC, Muiesan P, Rela M, Heaton ND, Hughes RD, Dhawan A. The effects of cryopreservation on human hepatocytes obtained from different sources of liver tissue. Cell Transplant. 2005;14(8):585-94. PubMed PMID: 16355567.
  </p>

  <p>
    203. Sutcliffe R, Maguire D, Portmann B, Rela M, Heaton N. Selection of patientswith hepatocellular carcinoma for liver transplantation. Br J Surg. 2006 Jan;93(1):11-8. Review. PubMed PMID: 16329080.
  </p>

  <p>
    204. Fusai G, Steinberg R, Prachalias A, Heaton ND, Spitz L, Rela M. Ex vivo liver surgery for extraadrenal pheochromocytoma. Pediatr Surg Int. 2006 Mar;22(3):282-5. Epub 2005 Nov 22. PubMed PMID: 16328328.
  </p>

  <p>
    205. Kodakat SK, Ginsburg R, Gopal PB, Rela M. A case of post-reperfusion syndrome following surgery for liver trauma. Br J Anaesth. 2006 Jan;96(1):31-5. Epub 2005 Nov 18. PubMed PMID: 16299044.
  </p>

  <p>
    206. Fusai G, Tucker O, Nik Sulaiman NM, Karani J, Rela M, Portmann B. Peribiliary cysts can mimic Caroli’s disease: a case report. Int J Surg Pathol. 2005 Oct;13(4):379-82. PubMed PMID: 16273200.
  </p>

  <p>
    207. Muiesan P, Girlanda R, Jassem W, Melendez HV, O’Grady J, Bowles M, Rela M, Heaton N. Single-center experience with liver transplantation from controlled non-heartbeating donors: a viable source of grafts. Ann Surg. 2005 Nov;242(5):732-8. PubMed PMID: 16244548; PubMed Central PMCID: PMC1409859.
  </p>

  <p>
    208. Rodrigues F, Kallas M, Nash R, Cheeseman P, D’Antiga L, Rela M, Heaton ND, Mieli-Vergani G. Neonatal hemochromatosis–medical treatment vs. transplantation: the king’s experience. Liver Transpl. 2005 Nov;11(11):1417-24. Erratum in: Liver Transpl. 2014 Nov;20(11):1427. Dosage error in article text. PubMed PMID: 16237701.
  </p>

  <p>
    209. Zhao M, Amiel SA, Christie MR, Rela M, Heaton N, Huang GC. Insulin-producing cells derived from human pancreatic non-endocrine cell cultures reverse streptozotocin-induced hyperglycaemia in mice. Diabetologia. 2005 Oct;48(10):2051-61. Epub 2005 Aug 17. PubMed PMID: 16132961.
  </p>

  <p>
    210. Sutcliffe R, Maguire D, Murphy P, Portmann B, Rela M, O’Sullivan G, Mufti G, Heaton N. Detection and clinical significance of bone marrow micrometastases in patients undergoing liver transplantation for hepatocellular carcinoma. Transplantation. 2005 Jul 15;80(1):88-94. PubMed PMID: 16003238.
  </p>

  <p>
    211. Jacob M, Copley LP, Lewsey JD, Gimson A, Rela M, van der Meulen JH; UK and Ireland Liver Transplant Audit. Functional status of patients before liver transplantation as a predictor of posttransplant mortality. Transplantation. 2005 Jul 15;80(1):52-7. PubMed PMID: 16003233.
  </p>

  <p>
    212. Jacob M, Lewsey JD, Sharpin C, Gimson A, Rela M, van der Meulen JH. Systematic review and validation of prognostic models in liver transplantation. Liver Transpl. 2005 Jul;11(7):814-25. Review. PubMed PMID: 15973726.
  </p>

  <p>
    213. Girlanda R, Vilca-Melendez H, Srinivasan P, Muiesan P, O’Grady JG, Rela M, Heaton ND. Immunosuppression withdrawal after auxiliary liver transplantation for acute liver failure. Transplant Proc. 2005 May;37(4):1720-1. PubMed PMID: 15919444.
  </p>

  <p>
    214. Girlanda R, Rela M, Williams R, O’Grady JG, Heaton ND. Long-term outcome of immunosuppression withdrawal after liver transplantation. Transplant Proc. 2005 May;37(4):1708-9. PubMed PMID: 15919439.
  </p>

  <p>
    215. Tucker ON, Girlanda R, Rela M, Heaton ND, Muiesan P. Successful outcome following transplantation of an injured liver from a nonheart beating donor. Transpl Int. 2005 Jun;18(6):724-6. PubMed PMID: 15910301.
  </p>

  <p>
    216. Amiel SA, Rela M. Live organ-donation for islet transplantation. Lancet. 2005 May 7-13;365(9471):1603-4. PubMed PMID: 15885282.
  </p>

  <p>
    217. Verma A, Wade JJ, Cheeseman P, Samaroo B, Rela M, Heaton ND, Mieli-Vergani G, Dhawan A. Risk factors for fungal infection in paediatric liver transplant recipients. Pediatr Transplant. 2005 Apr;9(2):220-5. PubMed PMID: 15787797.
  </p>

  <p>
    218. Samyn M, Cheeseman P, Bevis L, Taylor R, Samaroo B, Buxton-Thomas M, Heaton N, Rela M, Mieli-Vergani G, Dhawan A. Cystatin C, an easy and reliable marker for assessment of renal dysfunction in children with liver disease and after liver transplantation. Liver Transpl. 2005 Mar;11(3):344-9. PubMed PMID: 15719405.
  </p>

  <p>
    219. Khalifeh M, Faraj W, Heaton N, Rela M, Sharara AI. Successful living-related liver transplantation for familial hypercholesterolemia in the Middle East. Transpl Int. 2005 Jan;17(11):735-9. Epub 2004 Nov 26. PubMed PMID: 15717219.
  </p>

  <p>
    220. Morsy MA, Norman PJ, Mitry R, Rela M, Heaton ND, Vaughan RW. Isolation, purification and flow cytometric analysis of human intrahepatic lymphocytes using an improved technique. Lab Invest. 2005 Feb;85(2):285-96. PubMed PMID: 15640833.
  </p>

  <p>
    221. Dhawan A, Mitry RR, Hughes RD, Lehec S, Terry C, Bansal S, Arya R, Wade JJ, Verma A, Heaton ND, Rela M, Mieli-Vergani G. Hepatocyte transplantation for inherited factor VII deficiency. Transplantation. 2004 Dec 27;78(12):1812-4. PubMed PMID: 15614156.
  </p>

  <p>
    222. Norris S, Taylor C, Muiesan P, Portmann BC, Knisely AS, Bowles M, Rela M, Heaton N, O’Grady JG. Outcomes of liver transplantation in HIV-infected individuals: the impact of HCV and HBV infection. Liver Transpl. 2004 Oct;10(10):1271-8. PubMed PMID: 15376307.
  </p>

  <p>
    223. Bhattacharya N, Heaton N, Rela M, Walter JH, Lee PJ. The benefits of liver transplantation in glycogenosis type Ib. J Inherit Metab Dis. 2004;27(4):539-40. PubMed PMID: 15334736.
  </p>

  <p>
    224. Mitry RR, Dhawan A, Hughes RD, Bansal S, Lehec S, Terry C, Heaton ND, Karani JB, Mieli-Vergani G, Rela M. One liver, three recipients: segment IV from split-liver procedures as a source of hepatocytes for cell transplantation. Transplantation. 2004 May 27;77(10):1614-6. PubMed PMID: 15239631.
  </p>

  <p>
    225. Sutcliffe R, Maguire D, Mróz A, Portmann B, O’Grady J, Bowles M, Muiesan P, Rela M, Heaton N. Bile duct strictures after adult liver transplantation: a role for biliary reconstructive surgery? Liver Transpl. 2004 Jul;10(7):928-34. PubMed PMID: 15237380.
  </p>

  <p>
    226. Jacob M, Copley LP, Lewsey JD, Gimson A, Toogood GJ, Rela M, van der Meulen JH; UK and Ireland Liver Transplant Audit. Pretransplant MELD score and post liver transplantation survival in the UK and Ireland. Liver Transpl. 2004 Jul;10(7):903-7. PubMed PMID: 15237375.
  </p>

  <p>
    227. Vilca Melendez H, Rela M, Setchell KD, Murphy GM, Heaton ND. Bile acids analysis: a tool to assess graft function in human liver transplantation. Transpl Int. 2004 Jul;17(6):286-92. Epub 2004 Jun 15. PubMed PMID: 15205724.
  </p>

  <p>
    228. Tredger JM, Brown NW, Adams J, Gonde CE, Dhawan A, Rela M, Heaton N. Monitoring mycophenolate in liver transplant recipients: toward a therapeutic range. Liver Transpl. 2004 Apr;10(4):492-502. PubMed PMID: 15048791.
  </p>

  <p>
    229. Girlanda R, Mohsen AH, Smith H, Sablon E, Yuen MF, O’Grady J, Muiesan P, Rela M, Heaton N, Norris S. Hepatitis B virus genotype A and D and clinical outcomes of liver transplantation for HBV-related disease. Liver Transpl. 2004 Jan;10(1):58-64. PubMed PMID: 14755779.
  </p>

  <p>
    230. Huang GC, Zhao M, Jones P, Persaud S, Ramracheya R, Löbner K, Christie MR, Banga JP, Peakman M, Sirinivsan P, Rela M, Heaton N, Amiel S. The development of new density gradient media for purifying human islets and islet-quality assessments. Transplantation. 2004 Jan 15;77(1):143-5. PubMed PMID: 14724452.
  </p>

  <p>
    231. Sutcliffe R, Maguire D, Ramage J, Rela M, Heaton N. Management of neuroendocrine liver metastases. Am J Surg. 2004 Jan;187(1):39-46. Review. PubMed PMID: 14706584.
  </p>

  <p>
    232. Jassem W, Koo DD, Cerundolo L, Rela M, Heaton ND, Fuggle SV. Cadaveric versus living-donor livers: differences in inflammatory markers after transplantation. Transplantation. 2003 Dec 15;76(11):1599-603. PubMed PMID: 14702531.
  </p>

  <p>
    233. Maguire D, Vilca-Melendez H, Heaton ND, Rela M. Is cholangiography required for ex situ splitting of cadaveric livers? Transpl Int. 2004 Jan;17(1):46-8. Epub 2003 Oct 10. PubMed PMID: 14551677.
  </p>

  <p>
    234. Kasahara M, Kaihara S, Oike F, Ito T, Fujimoto Y, Ogura Y, Ogawa K, Ueda M, Rela M, D Heaton N, Tanaka K. Living-donor liver transplantation with monosegments. Transplantation. 2003 Aug 27;76(4):694-6. PubMed PMID: 12973111.
  </p>

  <p>
    235. Heneghan MA, Zolfino T, Muiesan P, Portmann BC, Rela M, Heaton ND, O’grady JG. An evaluation of long-term outcomes after liver transplantation for cryptogenic cirrhosis. Liver Transpl. 2003 Sep;9(9):921-8. PubMed PMID: 12942453.
  </p>

  <p>
    236. Jassem W, Koo DD, Cerundolo L, Rela M, Heaton ND, Fuggle SV. Leukocyte infiltration and inflammatory antigen expression in cadaveric and living-donor livers before transplant. Transplantation. 2003 Jun 27;75(12):2001-7. PubMed PMID: 12829901.
  </p>

  <p>
    237. Rafferty GF, Greenough A, Manczur T, Polkey MI, Harris ML, Heaton ND, Rela M, Moxham J. Magnetic phrenic nerve stimulation to assess diaphragm function in children following liver transplantation. Pediatr Crit Care Med. 2001 Apr;2(2):122-126. PubMed PMID: 12797870.
  </p>

  <p>
    238. Muiesan P, Girlanda R, Baker A, Rela M, Heaton N. Successful segmental auxiliary liver transplantation from a non-heart-beating donor: implications for split-liver transplantation. Transplantation. 2003 May 15;75(9):1443-5. PubMed PMID: 12792494.
  </p>

  <p>
    239. Andreani P, Srinivasan P, Ball CS, Heaton ND, Rela M. Congenital absence of the portal vein in liver transplantation for biliary atresia. Int J Surg Investig. 2000;2(1):81-4. Review. PubMed PMID: 12774342.
  </p>

  <p>
    240. Cookson S, Doherty DG, Todryk S, Gibbs P, Portmann B, O’Grady J, Rela M, Heaton N, Norris S. Hepatic expression of IL-15 mRNA is associated with liver graft acceptance. Transpl Immunol. 2003 Jan-Mar;11(1):39-48. PubMed PMID: 12727474.
  </p>

  <p>
    241. Jassem W, Koo DD, Muiesan P, Cerundolo L, Rela M, Fuggle SV, Heaton ND. Non-heart-beating versus cadaveric and living-donor livers: differences in inflammatory markers before transplantation. Transplantation. 2003 Apr 27;75(8):1386-90. PubMed PMID: 12717235.
  </p>

  <p>
    242. Sutcliffe RP, Maguire DD, Muiesan P, Dhawan A, Mieli-Vergani G, O’Grady JG, Rela M, Heaton ND. Liver transplantation for Wilson’s disease: long-term results and quality-of-life assessment. Transplantation. 2003 Apr 15;75(7):1003-6. PubMed PMID: 12698088.
  </p>

  <p>
    243. Mitry RR, Hughes RD, Aw MM, Terry C, Mieli-Vergani G, Girlanda R, Muiesan P, Rela M, Heaton ND, Dhawan A. Human hepatocyte isolation and relationship of cell viability to early graft function. Cell Transplant. 2003;12(1):69-74. PubMed PMID: 12693666.
  </p>

  <p>
    244. Srinivasan P, Karani J, Heaton N, Rela M. A complication associated with the use of neonatal liver in orthotopic liver transplantation. Int J Surg Investig. 2000;2(3):237-41. PubMed PMID: 12678524.
  </p>

  <p>
    245. Maguire D, Heaton N, Rela M. Right lobe living donor liver transplantation with or without venovenous bypass (Br J Surg 2003; 90: 48-56). Br J Surg. 2003 Apr;90(4):487. PubMed PMID: 12673756.
  </p>

  <p>
    246. Aw MM, Taylor RM, Verma A, Parke A, Baker AJ, Hadzic D, Muiesan P, Rela M, Heaton ND, Mieli-Vergani G, Dhawan A. Basiliximab (Simulect) for the treatment of steroid-resistant rejection in pediatric liver transpland recipients: a preliminary experience. Transplantation. 2003 Mar 27;75(6):796-9. PubMed PMID: 12660504.
  </p>

  <p>
    247. Rela M, Agarwal A. Liver transplantation. J Gastroenterol Hepatol. 2002 Dec;17 Suppl 3:S294-7. Review. PubMed PMID: 12472952.
  </p>

  <p>
    248. Deshpande RR, Rela M, Girlanda R, Bowles MJ, Muiesan P, Dhawan A, Mieli-Vergani G, Heaton ND. Long-term outcome of liver retransplantation in children. Transplantation. 2002 Oct 27;74(8):1124-30. PubMed PMID: 12438958.
  </p>

  <p>
    249. Norris S, Kosar Y, Donaldson N, Smith HM, Zolfino T, O’Grady JG, Muiesan P, Rela M, Heaton N. Cytomegalovirus infection after liver transplantation: viral load as a guide to treating clinical infection. Transplantation. 2002 Aug 27;74(4):527-31. PubMed PMID: 12352913.
  </p>

  <p>
    250. Srinivasan P, McCall J, Pritchard J, Dhawan A, Baker A, Vergani GM, Muiesan P, Rela M, David Heaton N. Orthotopic liver transplantation for unresectable hepatoblastoma. Transplantation. 2002 Sep 15;74(5):652-5. PubMed PMID: 12352881.
  </p>

  <p>
    251. Hamady M, Rela M, Sidhu PS. Spontaneous resolution of a portal vein stenosis over a 21-month period in a “split-liver” transplant: demonstration by colour Doppler ultrasound, catheter angiography and splenic pulp pressures. Eur Radiol. 2002 Sep;12(9):2280-3. Epub 2001 Dec 7. PubMed PMID: 12195481.
  </p>

  <p>
    252. Deshpande RR, Heaton ND, Rela M. Surgical anatomy of segmental liver transplantation. Br J Surg. 2002 Sep;89(9):1078-88. Review. PubMed PMID: 12190671.
  </p>

  <p>
    253. Taylor RM, Cheeseman P, Rela M, Heaton N, Mieli-Vergani G, Dhawan A. Use of calcineurin inhibitors in pediatric liver transplantation: a single-center experience. Transplant Proc. 2002 Aug;34(5):1974-5. PubMed PMID: 12176652.
  </p>

  <p>
    254. Deshpande RR, Bowles MJ, Vilca-Melendez H, Srinivasan P, Girlanda R, Dhawan A, Mieli-Vergani G, Muiesan P, Heaton ND, Rela M. Results of split liver transplantation in children. Ann Surg. 2002 Aug;236(2):248-53. PubMed PMID: 12170031; PubMed Central PMCID: PMC1422572.
  </p>

  <p>
    255. Saigal S, Srinivasan P, Devlin J, de Boer B, Thomas B, Portmann B, Heaton ND, O’Grady J, Rela M. Auxiliary partial orthotopic liver transplantation in acute liver failure due to hepatitis B. Transpl Int. 2002 Jul;15(7):369-73. Epub 2002 Jun 20. PubMed PMID: 12122514.
  </p>

  <p>
    256. D’Antiga L, Moniz C, Buxton-Thomas M, Cheeseman P, Gray B, Abraha H, Baker AJ, Heaton ND, Rela M, Mieli-Vergani G, Dhawan A. Bone mineral density and height gain in children with chronic cholestatic liver disease undergoing transplantation. Transplantation. 2002 Jun 15;73(11):1788-93. PubMed PMID: 12085002.
  </p>

  <p>
    257. Saigal S, Norris S, Muiesan P, Rela M, Heaton N, O’Grady J. Evidence of differential risk for posttransplantation malignancy based on pretransplantation cause in patients undergoing liver transplantation. Liver Transpl. 2002 May;8(5):482-7. PubMed PMID: 12004349.
  </p>

  <p>
    258. Rela M, Dhawan A. Liver transplantation in children. Indian J Pediatr. 2002 Feb;69(2):175-83. Review. PubMed PMID: 11929035.
  </p>

  <p>
    259. Srinivasan P, Rela M, Prachalias A, Muiesan P, Portmann B, Mufti GJ, Pagliuca A, O’Grady J, Heaton N. Liver transplantation for Budd-Chiari syndrome. Transplantation. 2002 Mar 27;73(6):973-7. PubMed PMID: 11923703.
  </p>

  <p>
    260. Jassem W, Fuggle SV, Rela M, Koo DD, Heaton ND. The role of mitochondria in ischemia/reperfusion injury. Transplantation. 2002 Feb 27;73(4):493-9. Review. PubMed PMID: 11889418.
  </p>

  <p>
    261. D’Antiga L, Dhawan A, Portmann B, Francavilla R, Rela M, Heaton N, Mieli-Vergani G. Late cellular rejection in paediatric liver transplantation: aetiology and outcome. Transplantation. 2002 Jan 15;73(1):80-4. PubMed PMID: 11792983.
  </p>

  <p>
    262. Prachalias AA, Pozniak A, Taylor C, Srinivasan P, Muiesan P, Wendon J, Cramp M, Williams R, O’Grady J, Rela M, Heaton ND. Liver transplantation in adults coinfected with HIV. Transplantation. 2001 Nov 27;72(10):1684-8. PubMed PMID: 11726833.
  </p>

  <p>
    263. Murphy ND, Kodakat SK, Wendon JA, Jooste CA, Muiesan P, Rela M, Heaton ND. Liver and intestinal lactate metabolism in patients with acute hepatic failure undergoing liver transplantation. Crit Care Med. 2001 Nov;29(11):2111-8. PubMed PMID: 11700405.
  </p>

  <p>
    264. Williams R, Alisa A, Karani J, Rela M, Heaton N. Living related adult-to-adult liver transplantation: meeting the donor shortage. Antiviral Res.2001 Nov;52(2):217-23. PubMed PMID: 11672832.
  </p>

  <p>
    265. Maguire D, Srinivasan P, O’Grady J, Rela M, Heaton ND. Sclerosing encapsulating peritonitis after orthotopic liver transplantation. Am J Surg. 2001 Aug;182(2):151-4. PubMed PMID: 11574087.
  </p>

  <p>
    266. Melendez HV, Ahmadi D, Parkes HG, Rela M, Murphy G, Heaton N. Proton nuclear magnetic resonance analysis of hepatic bile from donors and recipients in human liver transplantation. Transplantation. 2001 Sep 15;72(5):855-60. PubMed PMID: 11571450.
  </p>

  <p>
    267. Razavi RS, Baker A, Qureshi SA, Rosenthal E, Marsh MJ, Leech SC, Rela M, Mieli-Vergani G. Hemodynamic response to continuous infusion of dobutamine in Alagille’s syndrome. Transplantation. 2001 Sep 15;72(5):823-8. PubMed PMID: 11571444.
  </p>

  <p>
    268. Aw MM, Samaroo B, Baker AJ, Verma A, Rela M, Heaton ND, Mieli-Vergani G, Dhawan A. Calcineurin-inhibitor related nephrotoxicity- reversibility in paediatric liver transplant recipients. Transplantation. 2001 Aug 27;72(4):746-9. PubMed PMID: 11544444.
  </p>

  <p>
    269. Heneghan MA, Portmann BC, Norris SM, Williams R, Muiesan P, Rela M, Heaton ND, O’Grady JG. Graft dysfunction mimicking autoimmune hepatitis following liver transplantation in adults. Hepatology. 2001 Sep;34(3):464-70. PubMed PMID: 11526530.
  </p>

  <p>
    270. Marshall MM, Muiesan P, Srinivasan P, Kane PA, Rela M, Heaton ND, Karani JB, Sidhu PS. Hepatic artery pseudoaneurysms following liver transplantation: incidence, presenting features and management. Clin Radiol. 2001 Jul;56(7):579-87. Erratum in: Clin Radiol 2001 Sep;56(9):785. PubMed PMID: 11446757.
  </p>

  <p>
    271. Stringer MD, Marshall MM, Muiesan P, Karani JB, Kane PA, Mieli-Vergani G, Rela M, Heaton ND. Survival and outcome after hepatic artery thrombosis complicating pediatric liver transplantation. J Pediatr Surg. 2001 Jun;36(6):888-91. PubMed PMID: 11381419.
  </p>

  <p>
    272. Gillmore JD, Stangou AJ, Tennent GA, Booth DR, O’Grady J, Rela M, Heaton ND, Wall CA, Keogh JA, Hawkins PN. Clinical and biochemical outcome of hepatorenal transplantation for hereditary systemic amyloidosis associated with apolipoprotein AI Gly26Arg. Transplantation. 2001 Apr 15;71(7):986-92. PubMed PMID: 11349736.
  </p>

  <p>
    273. Srinivasan P, Heaton ND, Rela M. Liver transplantation in Polysplenia syndrome. Transplantation. 2001 Mar 27;71(6):818-9. PubMed PMID: 11330550.
  </p>

  <p>
    274. Srinivasan P, Bowles MJ, Muiesan P, Heaton ND, Rela M. Living related liver transplantation in biliary atresia with absent inferior vena cava. Liver Transpl. 2001 Apr;7(4):376-7. PubMed PMID: 11303300.
  </p>

  <p>
    275. Verma A, Dhawan A, Philpott-Howard J, Rela M, Heaton N, Vergani GM, Wade J. Glycopeptide-resistant Enterococcus faecium infections in paediatric liver transplant recipients: safety and clinical efficacy of quinupristin/dalfopristin. J Antimicrob Chemother. 2001 Jan;47(1):105-8. PubMed PMID: 11152440.
  </p>

  <p>
    276. Saigal S, Norris S, Srinivasan P, Muiesan P, Rela M, Heaton N, O’Grady J. Successful outcome of orthotopic liver transplantation in patients with preexisting malignant states. Liver Transpl. 2001 Jan;7(1):11-5. PubMed PMID: 11150415.
  </p>

  <p>
    277. Tung J, Hadzic N, Layton M, Baker AJ, Dhawan A, Rela M, Heaton ND, Mieli-Vergani G. Bone marrow failure in children with acute liver failure. J Pediatr Gastroenterol Nutr. 2000 Nov;31(5):557-61. PubMed PMID: 11144443.
  </p>

  <p>
    278. Muiesan P, Rela M, Heaton ND. Use of cadaveric superior mesenteric artery as interpositional vascular graft in orthotopic liver transplantation. Br J Surg. 2001 Jan;88(1):70-2. PubMed PMID: 11136313.
  </p>

  <p>
    279. Pereira SP, Howard LM, Muiesan P, Rela M, Heaton N, Williams R. Quality of life after liver transplantation for alcoholic liver disease. Liver Transpl. 2000 Nov;6(6):762-8. PubMed PMID: 11084065.
  </p>

  <p>
    280. Hadzic N, Pritchard J, Webb D, Portmann B, Heaton ND, Rela M, Dhawan A, Baker AJ, Mieli-Vergani G. Recurrence of Langerhans cell histiocytosis in the graft after pediatric liver transplantation. Transplantation. 2000 Sep 15;70(5):815-9. PubMed PMID: 11003364.
  </p>

  <p>
    281. Vilca Melendez H, Rela M, Murphy G, Heaton N. Assessment of graft function before liver transplantation: quest for the lost ark? Transplantation. 2000 Aug 27;70(4):560-5. Review. PubMed PMID: 10972207.
  </p>

  <p>
    282. Prachalias AA, Kalife M, Francavilla R, Muiesan P, Dhawan A, Baker A, Hadzic D, Mieli-Vergani G, Rela M, Heaton ND. Liver transplantation for alpha-1-antitrypsin deficiency in children. Transpl Int. 2000;13(3):207-10. PubMed PMID: 10935704.
  </p>

  <p>
    283. Verma A, Dhawan A, Wade JJ, Lim WH, Ruiz G, Price JF, Hadzic N, Baker AJ, Rela M, Heaton ND, Mieli-Vergani G. Mycobacterium tuberculosis infection in pediatric liver transplant recipients. Pediatr Infect Dis J. 2000 Jul;19(7):625-30. Review. PubMed PMID: 10917220.
  </p>

  <p>
    284. Francavilla R, Castellaneta SP, Hadzic N, Chambers SM, Portmann B, Tung J, Cheeseman P, Rela M, Heaton ND, Mieli-Vergani G. Prognosis of alpha-1-antitrypsin deficiency-related liver disease in the era of paediatric liver transplantation. J Hepatol. 2000 Jun;32(6):986-92. PubMed PMID: 10898319.
  </p>

  <p>
    285. Muiesan P, Dhawan A, Novelli M, Mieli-Vergani G, Rela M, Heaton ND. Isolated liver transplant and sequential small bowel transplantation for intestinal failure and related liver disease in children. Transplantation. 2000 Jun 15;69(11):2323-6. PubMed PMID: 10868633.
  </p>

  <p>
    286. Gillmore JD, Booth DR, Rela M, Heaton ND, Rahman V, Stangou AJ, Pepys MB, Hawkins PN. Curative hepatorenal transplantation in systemic amyloidosis caused by the Glu526Val fibrinogen alpha-chain variant in an English family. QJM. 2000 May;93(5):269-75. PubMed PMID: 10825402.
  </p>

  <p>
    287. Delrivière L, Muiesan P, Marshall M, Davenport M, Dhawan A, Kane P, Karani J, Rela M, Heaton N. Size reduction of small bowels from adult cadaveric donors to alleviate the scarcity of pediatric size-matched organs: an anatomical and feasibility study. Transplantation. 2000 Apr 15;69(7):1392-6. PubMed PMID: 10798760.
  </p>

  <p>
    288. Hadzić N, Pagliuca A, Rela M, Portmann B, Jones A, Veys P, Heaton ND, Mufti GJ, Mieli-Vergani G. Correction of the hyper-IgM syndrome after liver and bone marrow transplantation. N Engl J Med. 2000 Feb 3;342(5):320-4. PubMed PMID: 10655530.
  </p>

  <p>
    289. Novelli M, Muiesan P, Mieli-Vergani G, Dhawan A, Rela M, Heaton ND. Oral absorption of tacrolimus in children with intestinal failure due to short or absent small bowel. Transpl Int. 1999;12(6):463-5. PubMed PMID: 10654359.
  </p>

  <p>
    290. Srinivasan P, Vilca-Melendez H, Muiesan P, Prachalias A, Heaton ND, Rela M. Liver transplantation with monosegments. Surgery. 1999 Jul;126(1):10-2. PubMed PMID: 10418586.
  </p>

  <p>
    291. Rela M, Muiesan P, Vilca-Melendez H, Dhawan A, Baker A, Mieli-Vergani G, Heaton ND. Auxiliary partial orthotopic liver transplantation for Crigler-Najjar syndrome type I. Ann Surg. 1999 Apr;229(4):565-9. PubMed PMID: 10203091; PubMed Central PMCID: PMC1191744.
  </p>

  <p>
    292. Baker A, Dhawan A, Devlin J, Mieli-Vergani G, O’Grady J, Williams R, Rela M, Heaton N. Assessment of potential donors for living related liver transplantation. Br J Surg. 1999 Feb;86(2):200-5. PubMed PMID: 10100787.
  </p>

  <p>
    293. Robertson AJ, Rela M, Karani J, Heaton ND. Splenic artery aneurysm and orthotopic liver transplantation. Transpl Int. 1999;12(1):68-70. PubMed PMID: 10080409.
  </p>

  <p>
    294. Robertson AJ, Rela M, Karani J, Steger AC, Benjamin IS, Heaton ND. Laparoscopic cholecystectomy injury: an unusual indication for liver transplantation. Transpl Int. 1998;11(6):449-51. PubMed PMID: 9870275.
  </p>

  <p>
    295. Muiesan P, Dhawan A, Wendon J, Mufti GJ, O’Grady J, Rela M, Heaton ND. Hemophagocytosis: a potential complication in small bowel transplantation. Transplantation. 1998 Sep 27;66(6):794-6. PubMed PMID: 9771844.
  </p>

  <p>
    296. Rela M, McCall JL, Karani J, Heaton ND. Accessory right hepatic artery arising from the left: implications for split liver transplantation. Transplantation. 1998 Sep 27;66(6):792-4. PubMed PMID: 9771843.
  </p>

  <p>
    297. Francavilla R, Hadzic N, Heaton ND, Rela M, Baker AJ, Dhawan A, Mieli-Vergani G. Gender matching and outcome after pediatric liver transplantation. Transplantation. 1998 Sep 15;66(5):602-5. PubMed PMID: 9753339.
  </p>

  <p>
    298. Vilca Melendez H, Vougas V, Muiesan P, Andreani P, Mieli-Vergani G, Rela M, Heaton ND. Bowel perforation after paediatric orthotopic liver transplantation. Transpl Int. 1998;11(4):301-4. PubMed PMID: 9704396.
  </p>

  <p>
    299. Smyrniotis V, Andreani P, Muiesan P, Mieli-Vergani G, Rela M, Heaton ND. Diaphragmatic nerve palsy in young children following liver transplantation. Successful treatment by plication of the diaphragm. Transpl Int. 1998;11(4):281-3. PubMed PMID: 9704392.
  </p>

  <p>
    300. Stangou AJ, Hawkins PN, Heaton ND, Rela M, Monaghan M, Nihoyannopoulos P, O’Grady J, Pepys MB, Williams R. Progressive cardiac amyloidosis following liver transplantation for familial amyloid polyneuropathy: implications for amyloid fibrillogenesis. Transplantation. 1998 Jul 27;66(2):229-33. PubMed PMID: 9701270.
  </p>

  <p>
    301. Rela M, Heaton ND. Split-liver transplantation. Br J Surg. 1998 Jul;85(7):881-3. PubMed PMID: 9692556.
  </p>

  <p>
    302. Francavilla R, Hadzic N, Underhill J, Heaton N, Rela M, Mieli-Vergani G, Donaldson P. Role of HLA compatibility in pediatric liver transplantation. Transplantation. 1998 Jul 15;66(1):53-8. PubMed PMID: 9679822.
  </p>

  <p>
    303. Stangou AJ, Heaton ND, Rela M, Pepys MB, Hawkins PN, Williams R. Domino hepatic transplantation using the liver from a patient with familial amyloid polyneuropathy. Transplantation. 1998 Jun 15;65(11):1496-8. PubMed PMID: 9645810.
  </p>

  <p>
    304. Vilca Melendez H, Gilani SS, Cochrane BC, Rela M, Murphy GM, Heaton ND. A validated technique for the analysis of biliary bile acid secretion in donor livers prior to transplantation. Transpl Int. 1998;11(3):216-22. PubMed PMID: 9638852.
  </p>

  <p>
    305. Muiesan P, Rela M, Nodari F, Melendez HV, Smyrniotis V, Vougas V, Heaton N. Use of infrarenal conduits for arterial revascularization in orthotopic liver transplantation. Liver Transpl Surg. 1998 May;4(3):232-5. PubMed PMID: 9563963.
  </p>

  <p>
    306. Vilca Melendez H, Rela M, Murphy G, Heaton N. Liver transplantation and bile analysis: a parallel evolution. Transplantation. 1998 May 27;65(10):1289-93. Review. PubMed PMID: 9625007.
  </p>

  <p>
    307. Bernal W, Wendon J, Rela M, Heaton N, Williams R. Use and outcome of liver transplantation in acetaminophen-induced acute liver failure. Hepatology. 1998 Apr;27(4):1050-5. PubMed PMID: 9537445.
  </p>

  <p>
    308. Hadzic N, Layton M, Heaton ND, Rela M, Baker AJ, Mieli-Vergani G. Anti-thymocyte globulin, cyclosporin A and granulocyte colony-stimulating factor for severe aplastic anaemia complicating paediatric liver transplantation. Eur J Pediatr. 1998 Feb;157(2):107-8. PubMed PMID: 9504782.
  </p>

  <p>
    309. Rela M, Vougas V, Muiesan P, Vilca-Melendez H, Smyrniotis V, Gibbs P, Karani J, Williams R, Heaton N. Split liver transplantation: King’s College Hospital experience. Ann Surg. 1998 Feb;227(2):282-8. PubMed PMID: 9488528; PubMed Central PMCID: PMC1191247.
  </p>

  <p>
    310. Kerkar N, Hadzić N, Davies ET, Portmann B, Donaldson PT, Rela M, Heaton ND, Vergani D, Mieli-Vergani G. De-novo autoimmune hepatitis after liver transplantation. Lancet. 1998 Feb 7;351(9100):409-13. PubMed PMID: 9482295.
  </p>

  <p>
    311. McCarthy M, Ramage J, McNair A, Gane E, Portmann B, Pagliuca A, Rela M, Heaton N, Mufti GJ, Williams R. The clinical diversity and role of chemotherapy in lymphoproliferative disorder in liver transplant recipients. J Hepatol. 1997 Dec;27(6):1015-21. PubMed PMID: 9453427.
  </p>

  <p>
    312. Broide E, Farrant P, Reid F, Baker A, Meire H, Rela M, Davenport M, Heaton N, Mieli-Vergani G. Hepatic artery resistance index can predict early death in children with biliary atresia. Liver Transpl Surg. 1997 Nov;3(6):604-10. PubMed PMID: 9404961.
  </p>

  <p>
    313. Melendez HV, Rela M, Baker AJ, Ball C, Portmann B, Mieli-Vergani G, Heaton ND. Liver transplant for giant cell hepatitis with autoimmune haemolytic anaemia. Arch Dis Child. 1997 Sep;77(3):249-51. Review. PubMed PMID: 9370907; PubMed Central PMCID: PMC1717324.
  </p>

  <p>
    314. Pereira SP, McCarthy M, Ellis AJ, Wendon J, Portmann B, Rela M, Heaton N, Williams R. Auxiliary partial orthotopic liver transplantation for acute liver failure. J Hepatol. 1997 May;26(5):1010-7. PubMed PMID: 9186831.
  </p>

  <p>
    315. McCarthy M, Ellis AJ, Wendon JA, Heaton N, Rela M, Buxton-Thomas M, Hughes RD, Portmann BC, Williams R. Use of extracorporeal liver assist device and auxiliary liver transplantation in fulminant hepatic failure. Eur J Gastroenterol Hepatol. 1997 Apr;9(4):407-12. PubMed PMID: 9160207.
  </p>

  <p>
    316. Bonatti H, Muiesan P, Connelly S, Baker A, Mieli-Vergani G, Gibbs P, Heaton N, Rela M. Hepatic transplantation in children under 3 months of age: a single centre’s experience. J Pediatr Surg. 1997 Mar;32(3):486-8. PubMed PMID: 9094024.
  </p>

  <p>
    317. Rela M, Vougas V, Muiesan P, Smyrniotis V, Gibbs P, Williams R, Heaton ND. Split liver transplantation: a way forward? Transplant Proc. 1997 Feb-Mar;29(1-2):562-3. PubMed PMID: 9123130.
  </p>

  <p>
    318. Cho JH, Bhatnagar V, Andreani P, Muiesan P, Portmann B, Baker A, Mieli-Vergani G, Gibbs P, Rela M, Heaton ND. Chronic rejection in pediatric liver transplantation. Transplant Proc. 1997 Feb-Mar;29(1-2):452-3. PubMed PMID: 9123078.
  </p>

  <p>
    319. Rela M, Bonatti H, Muiesan P, Heaton ND. Non-anatomical reduction of liver allografts: a promising option for neonates with fulminant hepatic failure. Transplant Proc. 1997 Feb-Mar;29(1-2):446. PubMed PMID: 9123074.
  </p>

  <p>
    320. Rela M, Muiesan P, Andreani P, Gibbs P, Mieli-Vergani G, Mowat AP, Heaton ND. Auxiliary liver transplantation for metabolic diseases. Transplant Proc. 1997 Feb-Mar;29(1-2):444-5. PubMed PMID: 9123073.
  </p>

  <p>
    321. Bonatti H, Muiesan P, Connolly S, Vilca-Melendez H, Nagral S, Baker A, Mieli-Vergani G, Gibbs P, Rela M, Heaton ND. Liver transplantation for acute liver failure in children under 1 year of age. Transplant Proc. 1997 Feb-Mar;29(1-2):434-5. PubMed PMID: 9123068.
  </p>

  <p>
    322. Vilca Melendez H, Rela M, Heaton ND. Replacement of the retrohepatic vena cava in segmental liver transplantation. Transpl Int. 1997;10(6):475-7. PubMed PMID: 9428124.
  </p>

  <p>
    323. Alexander J, Greenough A, Baker A, Rela M, Heaton N, Potter D. Nitric oxide treatment of severe hypoxemia after liver transplantation in hepatopulmonary syndrome: case report. Liver Transpl Surg. 1997 Jan;3(1):54-5. PubMed PMID: 9377759.
  </p>

  <p>
    324. Nagral S, Muiesan P, Vilca-Melendez H, Mieli-Vergani G, Baker A, Karani J, Howard E, Rela M, Heaton N. Liver transplantation for extra hepatic biliary atresia. Tohoku J Exp Med. 1997 Jan;181(1):117-27. PubMed PMID: 9149346.
  </p>

  <p>
    325. McCarthy M, Gane E, Pereira S, Tibbs CJ, Heaton N, Rela M, Hambley H, Williams R. Liver transplantation for haemophiliacs with hepatitis C cirrhosis. Gut. 1996 Dec;39(6):870-5. PubMed PMID: 9038673; PubMed Central PMCID: PMC1383463.
  </p>

  <p>
    326. Melendez HV, Dhawan A, Mieli-Vergani G, Rela M, Heaton ND, Pritchard J, Mowat A. Liver transplantation for Langerhans’ cell histiocytosis–a case report and literature review. Transplantation. 1996 Oct 27;62(8):1167-71. Review. PubMed PMID: 8900319.
  </p>

  <p>
    327. Muiesan P, Ko R, Hajj H, Rela M, Rolando N, Wade J, Williams R, Heaton ND. Small bowel flora and bacterial translocation in potential small bowel transplant donors. Transplant Proc. 1996 Oct;28(5):2664-6. PubMed PMID: 8908001.
  </p>

  <p>
    328. Rela M, Muiesan P, Bhatnagar V, Baker A, Mowat AP, Mieli-Vergani G, Karani J, Williams R, Heaton ND. Hepatic artery thrombosis after liver transplantation in children under 5 years of age. Transplantation. 1996 May 15;61(9):1355-7. PubMed PMID: 8629296.
  </p>

  <p>
    329. Vougas V, Rela M, Gane E, Muiesan P, Melendez HV, Williams R, Heaton ND. A prospective randomised trial of bile duct reconstruction at liver transplantation: T tube or no T tube? Transpl Int. 1996;9(4):392-5. PubMed PMID:8819276.
  </p>

  <p>
    330. Muiesan P, Rela M, Kane P, Dawan A, Baker A, Ball C, Mowat AP, Williams R, Heaton ND. Liver transplantation for neonatal haemochromatosis. Arch Dis Child Fetal Neonatal Ed. 1995 Nov;73(3):F178-80. PubMed PMID: 8535877; PubMed Central PMCID: PMC2528468.
  </p>

  <p>
    331. Rela M, Smith RE, de Belder AJ, Wong A, Villa LM, Beesley JE, Heaton ND, Tan KC, Martin JF. Nitric oxide synthase induction and chronic cardiac allograft rejection. Transplant Proc. 1995 Jun;27(3):2073. PubMed PMID: 7540776.
  </p>

  <p>
    332. Tan KC, Rela M, Ryder SD, Rizzi PM, Karani J, Portmann B, Heaton ND, Howard ER, Williams R. Experience of orthotopic liver transplantation and hepatic resection for hepatocellular carcinoma of less than 8 cm in patients with cirrhosis. Br J Surg. 1995 Feb;82(2):253-6. PubMed PMID: 7749704.
  </p>

  <p>
    333. Rela M, Muiesan P, Heaton ND, Corbally M, Hajj H, Mowat AP, Williams R, Tan KC. Orthotopic liver transplantation for hepatic-based metabolic disorders. Transpl Int. 1995;8(1):41-4. PubMed PMID: 7888050.
  </p>

  <p>
    334. Rela M, Heaton ND, Muiesan P, Tan KC. A technique for hepatic artery anastomosis during orthotopic liver transplantation. Transpl Int. 1995;8(3):244-5. PubMed PMID: 7626188.
  </p>

  <p>
    335. Bhatnagar V, Dhawan A, Chaer H, Muiesan P, Rela M, Mowat AP, Williams R, Tan KC, Heaton ND. The incidence and management of biliary complications following liver transplantation in children. Transpl Int. 1995;8(5):388-91. PubMed PMID: 7576021.
  </p>

  <p>
    336. Muiesan P, Shanmugam RP, Devlin J, Rela M, Heaton ND, Saxena R, Portmann B, Tan KC, Williams R. Orthotopic liver transplantation for primary sclerosing cholangitis. Transplant Proc. 1994 Dec;26(6):3574-6. PubMed PMID: 7998278.
  </p>

  <p>
    337. Bhatnagar V, Rela M, Heaton ND, Tan KC. Liver transplantation from living related donors: review of world experience and its implications for India. Indian J Pediatr. 1994 Jul-Aug;61(4):387-93. Review. PubMed PMID: 8002068.
  </p>

  <p>
    338. Corbally MT, Heaton N, Rela M, Mieli-Vergani G, Portmann B, Mowat A, Williams R, Tan KC. Emergency liver transplantation after Kasai portoenterostomy. Arch Dis Child. 1994 Feb;70(2):147-8. PubMed PMID: 8129442; PubMed Central PMCID: PMC1029723.
  </p>

  <p>
    339. Corbally MT, Rela M, Heaton ND, Ball C, Portmann B, Mieli-Vergani G, Mowat AP, Williams R, Tan KC. Orthotopic liver transplantation for acute hepatic failure in children. Transpl Int. 1994;7 Suppl 1:S104-7. PubMed PMID: 11271176.
  </p>

  <p>
    340. Rela M, Heaton ND, Vougas V, McEntee G, Gane E, Farhat B, Chiyende J, Mieli-Vergani G, Mowat AP, Portmann B, et al. Orthotopic liver transplantation for hepatic complications of Wilson’s disease. Br J Surg. 1993 Jul;80(7):909-11. PubMed PMID: 8369935.
  </p>

  <p>
    341. Rela M, Heaton ND, Vougas V, Rolando N, Wade J, Portmann B, Williams R, Tan KC. Gangrene of the anterior abdominal wall after orthotopic liver transplantation: invasive cutaneous candidiasis. Postgrad Med J. 1993 Jun;69(812):494-6. PubMed PMID: 8208653; PubMed Central PMCID: PMC2399856.
  </p>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  );
}
