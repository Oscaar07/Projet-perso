export type ExpirationStatus = 'expired' | 'urgent' | 'soon' | 'fresh'

function parseLocalDate(expirationDate: string): Date {
    const [year, month, day] = expirationDate.slice(0, 10).split('-').map(Number)
    return new Date(year, month - 1, day)
}

export function getExpirationStatus(expirationDate: string): ExpirationStatus {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dateExpiration = parseLocalDate(expirationDate)
    const ecart = (dateExpiration.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    if (ecart < 0) return 'expired'
    if (ecart <= 3) return 'urgent'
    if (ecart <= 7) return 'soon'
    return 'fresh'
}