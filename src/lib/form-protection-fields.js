export const HONEYPOT_FIELD = 'rela_contact_fax'
export const CAPTCHA_TOKEN_FIELD = 'captchaToken'
export const SUBMISSION_KEY_FIELD = 'submissionKey'

export const CAPTCHA_ACTIONS = {
  contact: 'contact',
  doctor: 'doctor_enquiry',
  content: 'content_enquiry',
  package: 'package_enquiry',
  appointment: 'appointment',
  career: 'career_apply',
  academics: 'academics',
  internationalPatients: 'international_patients',
  secondOpinion: 'second_opinion',
  ahaRegistration: 'aha_registration',
  landingPage: 'landing_page',
  bookAppointment: 'book_appointment',
}

export function captchaActionForWebsiteForm(formName) {
  if (typeof formName !== 'string') return null
  if (formName.startsWith('lp-')) return CAPTCHA_ACTIONS.landingPage
  if (formName === 'academics') return CAPTCHA_ACTIONS.academics
  if (formName === 'international-patients') return CAPTCHA_ACTIONS.internationalPatients
  if (formName === 'second-opinion') return CAPTCHA_ACTIONS.secondOpinion
  if (formName === 'aha-acls-and-bls-programs') return CAPTCHA_ACTIONS.ahaRegistration
  if (formName === 'book-an-appointment') return CAPTCHA_ACTIONS.bookAppointment
  return null
}
