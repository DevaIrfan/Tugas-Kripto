// ─── Math Utilities ───────────────────────────────────────────────────────────

export const mod = (n, m) => ((n % m) + m) % m;

export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

export const modInverse = (a, m) => {
  a = mod(a, m);
  for (let x = 1; x < m; x++) {
    if (mod(a * x, m) === 1) return x;
  }
  return -1;
};

export const isAlpha = (c) => /[A-Za-z]/.test(c);

export const toUpper = (s) => s.toUpperCase();
