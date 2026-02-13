import { format as jalaliFormat } from 'date-fns-jalali'

/**
 * Format date to Persian/Jalali format
 * @param {Date} date - JavaScript Date object
 * @param {string} formatStr - Format string (default: 'yyyy/MM/dd')
 * @returns {string} Formatted Persian date
 */
export function formatPersianDate(date = new Date(), formatStr = 'yyyy/MM/dd') {
  try {
    return jalaliFormat(date, formatStr)
  } catch (error) {
    console.error('Error formatting Persian date:', error)
    return ''
  }
}

/**
 * Get current Persian date
 * @returns {string} Current date in Persian format
 */
export function getCurrentPersianDate() {
  return formatPersianDate(new Date(), 'EEEE d MMMM yyyy')
}

/**
 * Get Persian day name
 * @param {Date} date - JavaScript Date object
 * @returns {string} Persian day name
 */
export function getPersianDayName(date = new Date()) {
  return formatPersianDate(date, 'EEEE')
}

/**
 * Convert English numbers to Persian numbers
 * @param {string|number} input - Input string or number
 * @returns {string} String with Persian numbers
 */
export function toPersianNumber(input) {
  if (!input) return ''
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return input.toString().replace(/\d/g, (digit) => persianDigits[parseInt(digit)])
}
