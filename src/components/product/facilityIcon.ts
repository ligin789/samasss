// Picks a FeatureIcon key for a lounge facility from its wording.
const rules: [RegExp, string][] = [
  [/shower/i, 'shower'],
  [/wi-?fi|charging/i, 'wifi'],
  [/bar\b|bartender|cocktail/i, 'cocktail'],
  [/coffee|barista|tea|smoothie|juice/i, 'beverages'],
  [/food|dish|cuisine|snack|waiter/i, 'dining'],
  [/restroom|wheelchair/i, 'users'],
];

export function facilityIcon(facility: string): string {
  return rules.find(([pattern]) => pattern.test(facility))?.[1] ?? 'comfort';
}
