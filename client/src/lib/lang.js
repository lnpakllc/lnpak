// The active site language, readable outside React (data requests and the query cache both need it).
let current = 'en';
export const getLang = () => current;
export const setCurrentLang = (lang) => { current = lang; };
