export const roundToNearestTen = (num: number): number => {
  return Math.round(num / 10) * 10;
};

export const getAssessmentLevel = (kind: string, type: string, value: number, location?: any): number => {
  // Check if location has custom assessment levels for this kind and type
  const customLevels = location?.assessmentLevels?.[kind]?.[type];
  
  if (customLevels !== undefined) {
    // If it's an array (for buildings), find the correct range
    if (Array.isArray(customLevels)) {
      const range = customLevels.find(r => value <= r.max);
      return range ? range.level : customLevels[customLevels.length - 1].level;
    }
    // Otherwise it's a single number
    return customLevels;
  }

  // Fallback to defaults
  if (kind === 'land') {
    if (type === 'res') return 20;
    if (type === 'agr') return 40;
    return 50; // Commercial/Industrial
  }

  if (kind === 'machinery') {
    if (type === 'res') return 40;
    if (type === 'agr') return 40;
    return 80; // Commercial/Industrial
  }

  if (kind === 'building') {
    if (type === 'res') {
      if (value <= 175000) return 0;
      if (value <= 300000) return 10;
      if (value <= 500000) return 20;
      if (value <= 750000) return 25;
      if (value <= 1000000) return 30;
      if (value <= 2000000) return 35;
      if (value <= 5000000) return 40;
      if (value <= 10000000) return 50;
      return 60;
    }
    if (type === 'com' || type === 'ind') {
      if (value <= 300000) return 25;
      if (value <= 500000) return 30;
      if (value <= 750000) return 35;
      if (value <= 1000000) return 40;
      if (value <= 2000000) return 45;
      if (value <= 5000000) return 50;
      if (value <= 10000000) return 60;
      return 70;
    }
    if (type === 'agr') {
      if (value <= 175000) return 25;
      if (value <= 300000) return 30;
      if (value <= 500000) return 35;
      if (value <= 750000) return 40;
      if (value <= 1000000) return 45;
      return 50;
    }
  }

  return 20; // Default fallback
};
