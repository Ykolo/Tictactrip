type tokenData = {
  wordUsed: number;
  resetAt: number;
};

const LIMIT = 80000; // 80000 mots
const TIME = 60 * 60 * 1000; // 1 heure

const tokens = new Map<string, tokenData>();

export const checkLimit = (token: string, wordCount: number): boolean => {
  const now = Date.now();
  const info = tokens.get(token);

  if (!info || now > info.resetAt) {
    tokens.set(token, { wordUsed: wordCount, resetAt: now + TIME });
    return true;
  }
  if (info.wordUsed + wordCount > LIMIT) return false;

  info.wordUsed += wordCount;
  console.log(
    "Token:",
    token,
    "Used:",
    info?.wordUsed,
    "Now adding:",
    wordCount
  );
  return true;
};

export const getRemaining = (token: string): number => {
  const info = tokens.get(token);
  return info ? Math.max(0, LIMIT - info.wordUsed) : LIMIT;
};

export const getResetTime = (token: string): number => {
  return tokens.get(token)?.resetAt ?? Date.now() + TIME;
};
