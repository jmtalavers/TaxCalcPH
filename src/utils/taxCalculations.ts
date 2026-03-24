export const getAssessmentLevel = (kind: string, type: string, value: number): number => {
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
