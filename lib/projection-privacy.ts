/** En mode projection, les données personnelles et résultats individuels sont masqués. */

export function maskPersonName(firstName: string, lastName: string, projection: boolean): string {
  const full = `${firstName} ${lastName}`.trim();
  if (!projection) return full || 'Participant';
  const initial = lastName.trim().charAt(0);
  return `${firstName.trim() || 'Participant'}${initial ? ` ${initial}.` : ''}`;
}

export function maskEmail(email: string | null | undefined, projection: boolean): string | null {
  if (!email) return null;
  if (!projection) return email;
  return null;
}

export function hideIndividualResult<T>(value: T, projection: boolean): T | null {
  return projection ? null : value;
}
