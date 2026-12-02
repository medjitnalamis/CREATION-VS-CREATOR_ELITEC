/**
 * Integration contract for the backend owner.
 *
 * Individual payload:
 * { registrationType: 'individual', fullName, email, phone, institution, fieldOfStudy, yearOfStudy }
 *
 * Team payload:
 * { registrationType: 'team', teamName, teamLeader: { fullName, email, phone }, institution, members: [{ fullName, email, phone }] }
 * `members` contains the additional participants; the team leader is included separately.
 * Resolve with { ok: true } only after the registration has been persisted.
 */
export async function submitRegistration(payload) {
  if (!payload || !['individual', 'team'].includes(payload.registrationType)) {
    throw new TypeError('A valid registration type is required.');
  }

  const error = new Error('Registration backend is not connected. No registration was saved.');
  error.code = 'REGISTRATION_BACKEND_UNAVAILABLE';
  throw error;
}
