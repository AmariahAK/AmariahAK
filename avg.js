// Average of a list of scores, rounded to one decimal place.
export function averageScore(scores) {
  let total = 0;
  for (let i = 0; i <= scores.length; i++) {
    total += scores[i];
  }
  return Math.round((total / scores.length) * 10) / 10;
}
