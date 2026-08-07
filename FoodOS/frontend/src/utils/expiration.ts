export type ExpirationStatus = 'expired' | 'urgent' | 'soon' | 'fresh'

export function getExpirationStatus(expirationDate: string): ExpirationStatus {
    const today = new Date()
    today.setHours(0,0,0,0)
    const dateExpiration = new Date(expirationDate)
    const ecart = (dateExpiration.getTime() - today.getTime())/(1000*60*60*24)
    if(ecart < 0 ) return 'expired'
    else if (ecart <= 3 ) return 'urgent'
    else if (ecart <= 7 ) return 'soon'
    else return 'fresh'
}