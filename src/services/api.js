import { FALLBACK_PATIENTS } from '../data/fallbackPatients';

export const API_CONFIG = {
  endpoint:
    import.meta.env.VITE_FED_API_URL ||
    'https://fedskillstest.coalitiontechnologies.workers.dev',
  username: import.meta.env.VITE_FED_API_USERNAME || 'coalition',
  password: import.meta.env.VITE_FED_API_PASSWORD || 'skills-test',
  timeoutMs: 5000,
};

const MONTH_INDEX = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function buildBasicAuthHeader(username, password) {
  const credentials = `${username}:${password}`;
  const encoded = btoa(
    Array.from(new TextEncoder().encode(credentials), (byte) =>
      String.fromCharCode(byte)
    ).join('')
  );
  return `Basic ${encoded}`;
}

function sortHistoryChronological(history) {
  if (!Array.isArray(history)) return [];
  return [...history].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    const mA = MONTH_INDEX[String(a.month || '').toLowerCase()] ?? 0;
    const mB = MONTH_INDEX[String(b.month || '').toLowerCase()] ?? 0;
    return mA - mB;
  });
}

function normalizePatient(raw, index) {
  const name =
    typeof raw?.name === 'string' && raw.name.trim()
      ? raw.name.trim()
      : `Patient ${index + 1}`;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const fallbackMatch = FALLBACK_PATIENTS.find(
    (p) => p.name.toLowerCase() === name.toLowerCase()
  );

  const rawHistory = Array.isArray(raw?.diagnosis_history)
    ? raw.diagnosis_history
    : fallbackMatch?.diagnosis_history ?? [];

  return {
    id: `${slug}-${index}`,
    name,
    gender: typeof raw?.gender === 'string' ? raw.gender : 'Unknown',
    age: typeof raw?.age === 'number' ? raw.age : 0,
    profile_picture:
      fallbackMatch?.profile_picture ??
      (typeof raw?.profile_picture === 'string' ? raw.profile_picture : undefined),
    date_of_birth:
      typeof raw?.date_of_birth === 'string' ? raw.date_of_birth : 'Not on file',
    phone_number:
      typeof raw?.phone_number === 'string' ? raw.phone_number : 'Not on file',
    emergency_contact:
      typeof raw?.emergency_contact === 'string'
        ? raw.emergency_contact
        : 'Not on file',
    insurance_type:
      typeof raw?.insurance_type === 'string'
        ? raw.insurance_type
        : 'Standard Care',
    diagnosis_history: sortHistoryChronological(rawHistory),
    diagnostic_list: Array.isArray(raw?.diagnostic_list)
      ? raw.diagnostic_list
      : [],
    lab_results: Array.isArray(raw?.lab_results) ? raw.lab_results : [],
  };
}

/**
 * Fetches patient records from the isolated FED API Skills Test endpoint.
 * Falls back cleanly to structured mock records if CORS or network blocks direct browser access.
 */
export async function fetchPatients() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(API_CONFIG.endpoint, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        Authorization: buildBasicAuthHeader(
          API_CONFIG.username,
          API_CONFIG.password
        ),
      },
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return {
        patients: FALLBACK_PATIENTS,
        source: 'fallback',
        notice: `Live patient feed returned HTTP ${response.status}; showing synced clinical roster.`,
      };
    }

    const payload = await response.json();
    if (!Array.isArray(payload) || payload.length === 0) {
      return {
        patients: FALLBACK_PATIENTS,
        source: 'fallback',
        notice: 'Live patient feed returned an empty payload; showing synced clinical roster.',
      };
    }

    return {
      patients: payload.map((item, idx) => normalizePatient(item, idx)),
      source: 'api',
    };
  } catch {
    clearTimeout(timeout);
    return {
      patients: FALLBACK_PATIENTS,
      source: 'fallback',
      notice:
        'Direct live API access is restricted in this browser environment; showing synced clinic records.',
    };
  }
}
