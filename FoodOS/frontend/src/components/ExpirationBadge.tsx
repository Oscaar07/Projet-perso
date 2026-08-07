import { getExpirationStatus, type ExpirationStatus } from "../utils/expiration"

export function ExpirationBadge({expirationDate} : {expirationDate : string}) {
    
    const status = getExpirationStatus(expirationDate)
    
     const config: Record<ExpirationStatus, { label: string; className: string }> = {
        expired: { label: 'Expiré',  className: 'bg-red-100 text-red-700' },
        urgent:  { label: 'Urgent',  className: 'bg-orange-100 text-orange-700' },
        soon:    { label: 'Bientôt', className: 'bg-yellow-100 text-yellow-700' },
        fresh:   { label: 'Frais',   className: 'bg-green-100 text-green-700' },
    }

    return <span className={config[status].className}>{config[status].label}</span> 
}