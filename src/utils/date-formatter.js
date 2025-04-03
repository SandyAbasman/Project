export function formatDate(isoString, locale = 'en-US') {
    const date = new Date(isoString);
    
    return date.toLocaleDateString(locale, { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

