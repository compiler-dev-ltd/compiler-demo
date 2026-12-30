/** All prime numbers up to and including max. */
export function primesUpTo(max) {
  const out = [];
  for (let n = 2; n <= max; n++) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        prime = false;
        break;
      }
    }
    if (prime) out.push(n);
  }
  return out;
}
