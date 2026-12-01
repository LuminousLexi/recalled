export function sanitizeSearchInput(input) {
  if (!input || typeof input !== 'string') return '';

  // Whitelist approach: Allow only alphanumeric characters, spaces, and common punctuaions
  const cleaned = input.replace(/[^a-zA-Z0-9\s\-_.,]/g, '');

  // Trim extra
  return cleaned.trim();
}