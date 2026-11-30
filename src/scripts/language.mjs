export function entryLanguage(saved, languages = []) {
  if (saved === 'en' || saved === 'ja') return saved;
  for (const value of languages) {
    const language = String(value).toLowerCase().split(/[-_]/)[0];
    if (language === 'en' || language === 'ja') return language;
  }
  return 'en';
}
