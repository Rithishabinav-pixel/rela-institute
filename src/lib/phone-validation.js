const MOBILE_NUMBER_REGEX = /^[0-9]{10}$/
const VALIDATION_MESSAGE = 'Please enter a valid 10-digit mobile number.'

export function validateMobileNumber(value) {
  if (typeof value !== 'string' || !MOBILE_NUMBER_REGEX.test(value)) {
    return { valid: false, error: VALIDATION_MESSAGE }
  }

  return { valid: true, value }
}
