export function timeAgo(isoString) {
  if (!isoString) return ''

  const date = new Date(isoString)
  if (isNaN(date.getTime())) return ''

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 0) return 'в будущем' // xd
  if (seconds < 60) return 'только что'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} мин. назад`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ч. назад`

  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} дн. назад`

  const months = Math.floor(days / 30)
  if (months < 12) return `${months} мес. назад`

  const years = Math.floor(months / 12)
  return `${years} г. назад`
}
