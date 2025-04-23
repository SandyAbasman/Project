export function formatDate(isoString, locale = 'en-US') {
    const date = new Date(isoString);
    
    return date.toLocaleDateString(locale, { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

export function formatNigeriaTime(isoString) {
    const date = new Date(isoString);
    
    return date.toLocaleTimeString('en-US', {
        timeZone: 'Africa/Lagos',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}



