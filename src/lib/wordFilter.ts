// ---------------------------------------------------------
// Client-side word, spam, and anti-gender/name-fishing filter.
//
// Runs on the sender before broadcast (blocking disallowed openers)
// and on the receiver as a fallback check.
// ---------------------------------------------------------

const SPAM_KEYWORDS = [
  // Messaging app spam
  'telegram', 'whatsapp', 'kik', 'snapchat', 'discord.gg',
  // Common scam phrases
  'send me money', 'cashapp', 'venmo me', 'crypto invest',
  'make money fast', 'click this link', 'free nudes',
];

const URL_REGEX = /https?:\/\/[^\s]+/gi;

// Patterns for people fishing for gender ("M", "M19", "asl", "are you a girl")
// or asking for names just to guess gender ("name?", "what's your name")
const GENDER_OR_NAME_PATTERNS: RegExp[] = [
  /^(?:im|i'm|i am)?\s*[mf](?:\s*[-/]?\s*\d{1,2})?[?!.]*$/i,
  /^(?:hi|hey|hello|yo|sup|hii+)?[\s,!.]*(?:[mf]\s*[-/]?\s*\d{0,2}|\d{1,2}\s*[mf])[?!.]*$/i,
  /\b(?:m\s*(?:or|\/)\s*f|f\s*(?:or|\/)\s*m)\b/i,
  /\b(?:u|you|are u|are you|r u)\s+[mf]\b/i,
  /\b(?:asl|a\/s\/l)\b/i,
  /\b(?:male|female)\b/i,
  /^(?:ur|your)?\s*(?:name|gender)\s*(?:pls|please)?[?!.]*$/i,
  /\b(?:what(?:'?s|s| is)?\s+(?:ur|your)\s+gender|(?:ur|your)\s+gender|are\s+(?:you|u)\s+(?:a\s+)?(?:guy|boy|girl|male|female|man|woman|dude|chick)|(?:boy|guy|dude)\s+or\s+(?:girl|woman|chick)|(?:girl|woman)\s+or\s+(?:boy|guy|dude)|male\s+or\s+female|female\s+or\s+male)\b/i,
  /\b(?:what(?:'?s|s| is)?\s+(?:ur|your)\s+(?:real\s+|first\s+)?name|tell\s+me\s+(?:ur|your)\s+name|drop\s+(?:ur|your)\s+name|may\s+i\s+know\s+(?:ur|your)\s+name|can\s+i\s+(?:get|know|ask)\s+(?:ur|your)\s+name)\b/i,
];

/**
 * Checks a message for URLs, spam keywords, and gender/name-fishing prompts.
 * Returns the cleaned text, whether it's clean, and whether sending should be blocked.
 */
export function filterMessage(text: string): {
  filtered: string;
  clean: boolean;
  blocked: boolean;
  blockReason?: string;
} {
  let clean = true;
  const trimmed = text.trim();

  for (const pattern of GENDER_OR_NAME_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        filtered: trimmed,
        clean: false,
        blocked: true,
        blockReason:
          "Asking for gender, ASL, or names isn't allowed — keep it anonymous!",
      };
    }
  }

  const filtered = text.replace(URL_REGEX, () => {
    clean = false;
    return '[link removed]';
  });

  // Check for spam keywords (case-insensitive)
  const lower = filtered.toLowerCase();
  for (const keyword of SPAM_KEYWORDS) {
    if (lower.includes(keyword)) {
      clean = false;
      break;
    }
  }

  return { filtered, clean, blocked: false };
}
