export interface AssessmentAnswers {
  currentClass: string;
  stream: string;
  areasOfInterest: string[];
  preferredLifestyle: string;
  workPreference: string;
  personalityType: string;
  riskAppetite: string;
  englishProficiency: string;
  favoriteActivity: string;
  futureGoal: string;
}

export interface PersonalityInsights {
  strengths: string[];
  weaknesses: string[];
  learningStyle: string;
  workStyle: string;
  communicationStyle: string;
}

export interface CareerRecommendation {
  name: string;
  matchPercentage: number;
  whyItFits: string;
  futureDemand: 'Very High' | 'High' | 'Medium' | 'Low';
  aiAutomationRisk: string; // e.g. "Low (12%)" or "Medium (45%)"
  growthPotential: string; // e.g. "Exponential" or "Stable"
}

export interface SalaryProjection {
  age21: string; // e.g. "₹4L - ₹6L per annum"
  age25: string; // e.g. "₹8L - ₹12L per annum"
  age30: string; // e.g. "₹18L - ₹25L per annum"
}

export interface RoadmapStep {
  stage: string; // e.g. "Skill Development" or "Education Path"
  title: string; // Specific title for this step
  description: string; // Paragraph of advice
  milestones: string[]; // List of specific sub-goals
}

export interface ActionPlan {
  immediateActions: string[]; // 5 immediate actions
  learningRecommendations: string[];
  skillBuildingActivities: string[];
  practicalTasks: string[];
}

export interface RecommendedResource {
  name: string;
  description: string;
}

export interface CareerReport {
  careerDNA: string; // "Builder", "Creator", "Leader", "Strategist"
  dnaDescription: string;
  personalityInsights: PersonalityInsights;
  careers: CareerRecommendation[];
  salaryProjection: SalaryProjection;
  futureDemand: {
    level: 'Very High' | 'High' | 'Medium' | 'Low';
    explanation: string;
  };
  roadmap: {
    currentStage: RoadmapStep;
    skillDevelopment: RoadmapStep;
    projects: RoadmapStep;
    internships: RoadmapStep;
    educationPath: RoadmapStep;
    professionalGrowth: RoadmapStep;
    advancedOpportunities: RoadmapStep;
  };
  actionPlan: ActionPlan;
  resources: {
    books: RecommendedResource[];
    youtube: RecommendedResource[];
    websites: RecommendedResource[];
    tools: RecommendedResource[];
    communities: RecommendedResource[];
  };
}
