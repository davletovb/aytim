// The save schema can read the expanded curriculum while this catalog has eight levels.
export const maxSavedLevel = 20;
export const legacyLevelCount = 8;
export const maxCurriculumVersion = 2;
export const v1ToV2Level = Object.freeze({ 1: 1, 2: 4, 3: 6, 4: 8, 5: 11, 6: 13, 7: 14, 8: 17, 9: 19 });
const activeCurriculumVersion = 1;

export function legacyLevelFor(v2Level) {
  let level = 1;
  while (level < legacyLevelCount && v1ToV2Level[level + 1] <= v2Level) level++;
  return level;
}

// On rollback, level numbers from the current catalog refer to the old assessments.
export function usesLegacyAssessments(course) {
  return (course.curriculumVersion ?? 1) > activeCurriculumVersion;
}

export function checkpointKey(course, level) {
  return (usesLegacyAssessments(course) ? 'legacy-checkpoint-' : 'checkpoint-') + level;
}
