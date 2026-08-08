export interface WasteAnalysisResult {
  itemName: string;
  category: 'plastic_recyclable' | 'organic' | 'hazardous' | 'reuse_textile' | 'glass' | 'e_waste' | 'general_waste';
  categoryName: string;
  containerColor: string;
  containerHex: string;
  icon: string;
  instruction: string;
  tips?: string;
  ecoPoints: number;
  recyclabilityScore?: number;
  co2SavedKg?: string;
  confidence?: number;
  riyadhPolicyNote?: string;
}

export interface SampleWasteItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  imageUrl: string;
  presetResult: WasteAnalysisResult;
}

export interface BinInfo {
  id: string;
  colorName: string;
  colorHex: string;
  badgeBg: string;
  badgeText: string;
  icon: string;
  title: string;
  allowedItems: string[];
  forbiddenItems: string[];
  instructions: string;
  riyadhLocations: string;
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  result: WasteAnalysisResult;
  userImage?: string;
}
