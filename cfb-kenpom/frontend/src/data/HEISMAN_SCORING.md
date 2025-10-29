# Heisman Trophy Prediction Scoring Methodology

This document describes the scoring model used to predict Heisman Trophy winners. The model is based on historical patterns, voter behavior research, and statistical analysis of past winners.

## Overview

The Heisman score is calculated using a weighted combination of five main components, followed by application of conference, experience, and position multipliers, and a final calibration step.

## Formula

```
Raw Score = (Team Success × 0.35) + (Advanced Stats × 0.30) + (Narrative × 0.20) + (Voter Bias × 0.10) + (Momentum × 0.05)

Adjusted Score = Raw Score × Conference Multiplier × Experience Multiplier × Position Multiplier

Final Score = Round(Adjusted Score × 0.8)
```

---

## Main Scoring Components

### 1. Team Success Score (35% weight)

The most important factor in Heisman voting. Team success is evaluated based on:

- **Loss-Based Scoring:**
  - 0 losses: 120 points (undefeated - massive advantage)
  - 1 loss: 100 points (still elite)
  - 2 losses: 75 points (competitive)
  - 3 losses: 45 points (difficult)
  - 4+ losses: 15 or fewer points (very rare to win)

- **Conference Championship:** +35 points (appearance, even if lost)
- **Playoff Berth:** +50 points base
  - Top 4 seed bonus: +15 points
- **Ranked Wins:** +8 points per ranked opponent defeated
- **Strength of Schedule Multiplier:** `1 + (SOS - 50) / 200`

### 2. Advanced Stats Score (30% weight)

Position-specific statistical performance:

**Quarterbacks:**
- TD/INT efficiency ratio (capped at 50 points)
- Completion percentage bonus (for >70% completion rate)
- Yards per attempt bonus (for >9 YPA)
- Late season surge bonus (+20 for averaging >8.5 performance in last 5 games)

**Running Backs:**
- Yards per game thresholds:
  - 180+ YPG: +40 points
  - 150+ YPG: +25 points
- High TD rate (>0.08 per carry): +20 points
- Receiving versatility (>20 receptions): +15 points

**Wide Receivers:**
- Yards per game (120+ YPG): +30 points
- Touchdowns per game (>1.2 per game): +25 points
- Two-way player impact: +40 points (major bonus)

### 3. Narrative Score (20% weight)

Media and storytelling factors that influence voters:

- **Media Attention:** 0.6× media attention score
- **Social Media Buzz:** Up to +25 points (mentions / 1000, capped)
- **Head-to-Head vs Contenders:** +15 points per win
- **Clutch Performance:** +4 points per clutch moment
- **Position Novelty Bonus:** +30 for two-way WR players
- **Underdog Story:** +20 for G5 player ranked ≤15

### 4. Voter Bias Adjustment (10% weight)

Known biases in historical Heisman voting:

**Regional Bias Multipliers:**
- Northeast: 1.08 (East Coast bias documented)
- Southeast: 1.05 (SEC country)
- Midwest: 1.03 (Big Ten territory)
- Southwest: 1.00 (neutral)
- West: 0.92 (time zone disadvantage)

**School Prestige Bonus:** +5 points
- Applies to: Alabama, Ohio State, Notre Dame, USC, Oklahoma, Texas, Michigan, Georgia, LSU

**Transfer Portal Stars:** +3 points for graduate transfers

**Two-Way Player Appeal:** +10 points for WR with special teams impact

### 5. Momentum Score (5% weight)

Currently set to a baseline of 5 points. Full calculation would require weekly performance data to track late-season trends and "Heisman moments."

---

## Conference Multipliers

Conference prestige significantly impacts Heisman chances based on historical patterns:

| Conference | Multiplier | Description |
|------------|------------|-------------|
| SEC | 1.12 | Strongest conference bias |
| Big Ten | 1.08 | Traditional power conference |
| Big 12 | 1.05 | Offensive showcase league |
| ACC | 1.02 | Moderate positive bias |
| Pac-12 | 0.95 | West Coast media penalty |
| American | 0.88 | Group of 5 penalty |
| Mountain West | 0.85 | Smaller market disadvantage |
| Other | 0.80 | Significant disadvantage |

---

## Experience Multipliers

Voter preference for upperclassmen based on historical trends:

| Class Year | Multiplier | Notes |
|------------|------------|-------|
| FR (Freshman) | 0.85 | Significant disadvantage |
| SO (Sophomore) | 0.92 | Still penalized |
| JR (Junior) | 1.05 | Slight advantage |
| SR (Senior) | 1.08 | Strong advantage |
| GR (Graduate) | 1.10 | Transfer portal stars favored |

---

## Position Multipliers

Historical reality of position bias in Heisman voting:

| Position | Multiplier | Historical Context |
|----------|------------|--------------------|
| QB | 1.00 | Natural advantage - most winners |
| RB | 0.92 | Declining importance in modern era |
| WR | 0.88 | Very rare winners |
| TE | 0.70 | Extremely rare consideration |
| DB | 0.65 | Almost impossible to win |
| LB | 0.60 | Almost impossible to win |
| DL | 0.55 | Almost impossible to win |
| OL | 0.50 | Has never happened |

---

## Final Calibration

After applying all multipliers, the score is calibrated to match historical Heisman voting scales:

```
Final Score = Max(Round(Adjusted Score × 0.8), 0)
```

This 0.8 multiplier normalizes scores to align with actual Heisman voting point totals from past years.

---

## Implementation Notes

- All scoring functions are located in `heismanData.ts`
- Main calculation function: `calculateHeismanScore()` (lines 267-320)
- Component functions:
  - `calculateTeamSuccessScore()` (lines 200-236)
  - `calculateAdvancedStatScore()` (lines 148-197)
  - `calculateNarrativeScore()` (lines 239-265)
  - `calculateVoterBiasAdjustment()` (lines 118-145)
  - `calculateMomentumScore()` (lines 98-115) - currently returns fixed value

## Model Philosophy

This model attempts to replicate historical Heisman voting patterns by combining objective performance metrics with subjective factors like media narrative and voter psychology. The weights and multipliers are derived from analysis of past winners and voting results, acknowledging that the Heisman Trophy is as much about story and perception as it is about statistics.
