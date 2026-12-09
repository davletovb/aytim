// The save schema can read the expanded curriculum while this catalog has eight levels.
export const maxSavedLevel = 20;
export const legacyLevelCount = 8;
export const maxCurriculumVersion = 2;
const activeCurriculumVersion = 1;

// On rollback, level numbers from the current catalog refer to the old assessments.
export function usesLegacyAssessments(course) {
  return (course.curriculumVersion ?? 1) > activeCurriculumVersion;
}

export function checkpointKey(course, level) {
  return (usesLegacyAssessments(course) ? 'legacy-checkpoint-' : 'checkpoint-') + level;
}
