const SENSITIVE_KEYWORDS = [
  "password",
  "passwords",
  "credit card number",
  "credit card",
  "ssn",
  "social security number",
];

const SENSITIVE_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "SSN", regex: /\b\d{3}-\d{2}-\d{4}\b/ },
  { label: "credit card number", regex: /\b(?:\d[ -]?){13,16}\b/ },
];

export interface PiiCheckResult {
  blocked: boolean;
  matchedTerms: string[];
}

export function checkForPII(text: string): PiiCheckResult {
  const lower = text.toLowerCase();
  const matchedTerms = new Set<string>();

  for (const keyword of SENSITIVE_KEYWORDS) {
    if (lower.includes(keyword)) {
      matchedTerms.add(keyword);
    }
  }

  for (const { label, regex } of SENSITIVE_PATTERNS) {
    if (regex.test(text)) {
      matchedTerms.add(label);
    }
  }

  return {
    blocked: matchedTerms.size > 0,
    matchedTerms: Array.from(matchedTerms),
  };
}
