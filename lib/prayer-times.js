/**
 * Dummy prayer times data
 * In a real application, this would be fetched from an API or calculated based on location
 */
export const prayerTimes = {
  fajr: '۵:۳۰',
  sunrise: '۶:۵۵',
  dhuhr: '۱۲:۳۰',
  asr: '۱۵:۴۵',
  maghrib: '۱۸:۱۵',
  isha: '۱۹:۳۰',
}

/**
 * Get prayer times as formatted string
 * @returns {string} Formatted prayer times
 */
export function getPrayerTimesString() {
  return `صبح: ${prayerTimes.fajr} | ظهر: ${prayerTimes.dhuhr} | عصر: ${prayerTimes.asr} | مغرب: ${prayerTimes.maghrib} | عشا: ${prayerTimes.isha}`
}

/**
 * Get next prayer time
 * @returns {object} Next prayer name and time
 */
export function getNextPrayer() {
  // Simple dummy implementation
  return { name: 'ظهر', time: prayerTimes.dhuhr }
}
