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
    if (type === 'R') return 20; // Residential
    if (type === 'A') return 40; // Agricultural
    if (type === 'C' || type === 'I' || type === 'M') return 50; // Commercial/Industrial/Mineral
    if (type === 'S') return 10; // Special
    return 20;
  }

  if (kind === 'machinery') {
    if (type === 'R') return 40;
    if (type === 'A') return 40;
    if (type === 'S') return 10;
    return 80; // Commercial/Industrial/Mineral
  }

  if (kind === 'building') {
    if (type === 'R') {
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
    if (type === 'C' || type === 'I' || type === 'M') {
      if (value <= 300000) return 25;
      if (value <= 500000) return 30;
      if (value <= 750000) return 35;
      if (value <= 1000000) return 40;
      if (value <= 2000000) return 45;
      if (value <= 5000000) return 50;
      if (value <= 10000000) return 60;
      return 70;
    }
    if (type === 'A') {
      if (value <= 175000) return 25;
      if (value <= 300000) return 30;
      if (value <= 500000) return 35;
      if (value <= 750000) return 40;
      if (value <= 1000000) return 45;
      return 50;
    }
    if (type === 'S') return 10;
  }

  return 20; // Default fallback
};
