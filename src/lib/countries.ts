// Every country and territory for the parent enquiry form's Country field: ISO 3166-1 (plus Kosovo),
// with the English (UK) names from the Unicode CLDR, as Intl.DisplayNames("en-GB") gives them, lightly
// tidied ("and" for "&", "Congo" and "Democratic Republic of the Congo", "Hong Kong", "Macao",
// "Myanmar", "Palestine"). Uninhabited territories are left out. Generated once and kept here so every
// browser shows the same list.
export const COUNTRIES: readonly string[] = [
  "Afghanistan", "Åland Islands", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla",
  "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas",
  "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "British Virgin Islands", "Brunei", "Bulgaria",
  "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Caribbean Netherlands",
  "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island",
  "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Cook Islands", "Costa Rica", "Côte d’Ivoire",
  "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark",
  "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea",
  "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands", "Faroe Islands", "Fiji", "Finland",
  "France", "French Guiana", "French Polynesia", "Gabon", "Gambia", "Georgia", "Germany", "Ghana",
  "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea",
  "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia",
  "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan",
  "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon",
  "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macao", "Madagascar", "Malawi",
  "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius",
  "Mayotte", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco",
  "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand",
  "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "North Macedonia",
  "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama",
  "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn Islands", "Poland", "Portugal",
  "Puerto Rico", "Qatar", "Réunion", "Romania", "Russia", "Rwanda", "Samoa", "San Marino",
  "São Tomé and Príncipe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore",
  "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea",
  "South Sudan", "Spain", "Sri Lanka", "St Barthélemy", "St Helena", "St Kitts and Nevis", "St Lucia",
  "St Martin", "St Pierre and Miquelon", "St Vincent and the Grenadines", "Sudan", "Suriname",
  "Svalbard and Jan Mayen", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand",
  "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Türkiye", "Turkmenistan",
  "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom",
  "United States", "Uruguay", "US Virgin Islands", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela",
  "Vietnam", "Wallis and Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe",
];

// Other names people search by, so "UK", "USA", "UAE" or "Turkey" still find the right entry.
export const COUNTRY_ALIASES: Record<string, string[]> = {
  "United Kingdom": ["UK", "Great Britain", "Britain", "England", "Scotland", "Wales", "Northern Ireland"],
  "United States": ["USA", "US", "America", "United States of America"],
  "United Arab Emirates": ["UAE", "Emirates", "Dubai", "Abu Dhabi"],
  "Türkiye": ["Turkey"],
  "Côte d’Ivoire": ["Ivory Coast"],
  Czechia: ["Czech Republic"],
  Eswatini: ["Swaziland"],
  Myanmar: ["Burma"],
  "Cape Verde": ["Cabo Verde"],
  "Timor-Leste": ["East Timor"],
  "North Macedonia": ["Macedonia"],
  "Vatican City": ["Holy See"],
  Congo: ["Republic of the Congo", "Congo-Brazzaville"],
  "Democratic Republic of the Congo": ["DRC", "DR Congo", "Congo-Kinshasa"],
  "South Korea": ["Korea", "Republic of Korea"],
  Netherlands: ["Holland"],
  Russia: ["Russian Federation"],
};

// Lower case, accents and apostrophes removed, so "cote d'ivoire" finds "Côte d’Ivoire".
export const normaliseCountry = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'‘]/g, "")
    .toLowerCase()
    .trim();

// The countries matching what's typed: names starting with it first, then names with a word starting
// with it, then any other match (including the other names above). Empty text lists every country.
export function searchCountries(query: string): string[] {
  const q = normaliseCountry(query);
  if (!q) return [...COUNTRIES];
  const starts: string[] = [];
  const words: string[] = [];
  const others: string[] = [];
  for (const country of COUNTRIES) {
    const name = normaliseCountry(country);
    const aliases = (COUNTRY_ALIASES[country] ?? []).map(normaliseCountry);
    if (name.startsWith(q)) starts.push(country);
    else if (name.split(/[\s(-]+/).some((word) => word.startsWith(q))) words.push(country);
    else if (name.includes(q) || aliases.some((alias) => alias.startsWith(q) || alias.includes(q))) others.push(country);
  }
  return [...starts, ...words, ...others];
}

// The list entry the text names exactly (ignoring case, accents and apostrophes), or by another name
// (e.g. "UK" → "United Kingdom"); null if none.
export function matchCountry(text: string): string | null {
  const q = normaliseCountry(text);
  if (!q) return null;
  return (
    COUNTRIES.find((country) => normaliseCountry(country) === q) ??
    COUNTRIES.find((country) => (COUNTRY_ALIASES[country] ?? []).some((alias) => normaliseCountry(alias) === q)) ??
    null
  );
}
