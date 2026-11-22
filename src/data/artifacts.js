// Structured seed for the entire application.
// Single source of truth is the root `artifacts.json`; this module normalizes it
// and derives the fields the UI needs (anchor slugs, filter categories, etc.).
import raw from '../../artifacts.json';

export const meta = raw.meta;

export const artifacts = raw.artifacts.map((a) => ({
  ...a,
  // '#artifact-01', '#artifact-02', ... — the linkable hash anchor for each card.
  anchor: a.code.toLowerCase(),
}));

export const historicalPrecedents = raw.historical_precedents;
export const complianceQuiz = raw.compliance_quiz;

// Filter taxonomy for the Shibboleth Evidence Board.
export const CATEGORIES = [
  { id: 'ALL', label: 'ALL' },
  { id: 'STATE_ENFORCER', label: 'STATE ENFORCERS' },
  { id: 'CORPORATE_COMPLIANCE', label: 'CORPORATE COMPLIANCE' },
  { id: 'CRITIQUE', label: 'CRITIQUES' },
];

export const CATEGORY_LABEL = Object.fromEntries(
  CATEGORIES.filter((c) => c.id !== 'ALL').map((c) => [c.id, c.label]),
);
