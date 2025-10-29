export const HEISMAN_CONFIG = {
  weights: {
    teamSuccess: 0.35,
    stats: 0.30,
    narrative: 0.20,
    voterBias: 0.10,
    momentum: 0.05
  },
  
  momentumScore: 5,
  
  // Conference prestige multipliers (research-based)
  conferenceMultipliers: {
    'SEC': 1.12,
    'Big Ten': 1.08,
    'Big 12': 1.05,
    'ACC': 1.02,
    'Pac-12': 0.95,
    'American': 0.88,
    'Mountain West': 0.85,
    'Other': 0.80
  },
  
  experienceMultipliers: {
    'FR': 0.85,
    'SO': 0.92,
    'JR': 1.05,
    'SR': 1.08,
    'GR': 1.10
  },
  
  positionMultipliers: {
    'QB': 1.00,
    'RB': 0.92,
    'WR': 0.88,
    'TE': 0.70,
    'DB': 0.65,
    'LB': 0.60,
    'DL': 0.55,
    'OL': 0.50
  },
  
  calibrationMultiplier: 0.8,
  
  defaults: {
    conferenceMultiplier: 1.0,
    positionMultiplier: 0.5
  }
} as const;
