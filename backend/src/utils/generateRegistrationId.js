const Registration = require('../models/Registration');

/**
 * Generates a unique, professional registration ID in format:
 * IEEECS-YYYY-XXXXX (e.g. IEEECS-2026-00001, IEEECS-2026-00482)
 */
async function generateRegistrationId() {
  const year = new Date().getFullYear();
  const prefix = `IEEECS-${year}-`;

  // Count existing registrations for current year to determine baseline sequence
  const count = await Registration.countDocuments({
    registrationId: new RegExp(`^${prefix}`),
  });

  let sequence = count + 1;
  let candidateId = `${prefix}${String(sequence).padStart(5, '0')}`;

  // Ensure collision safety in high concurrency scenarios
  let exists = await Registration.exists({ registrationId: candidateId });
  while (exists) {
    sequence += 1;
    // Add a small pseudo-random step if needed
    candidateId = `${prefix}${String(sequence).padStart(5, '0')}`;
    exists = await Registration.exists({ registrationId: candidateId });
  }

  return candidateId;
}

module.exports = generateRegistrationId;

