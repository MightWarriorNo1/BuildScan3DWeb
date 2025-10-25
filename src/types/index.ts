export interface User {
  id: string;
  email: string;
  name: string;
  subscriptionPlan: 'basic' | 'pro' | 'enterprise';
  subscriptionStatus: 'active' | 'inactive' | 'trial';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'draft';
  createdAt: string;
  lastModified: string;
  planCount: number;
  measurementCount: number;
  thumbnail?: string;
  tags: string[];
}

export interface Plan {
  id: string;
  projectId: string;
  name: string;
  fileUrl: string;
  fileType: 'pdf' | 'image' | 'cad';
  calibrated: boolean;
  scale?: string;
  uploadedAt: string;
}

export interface Measurement {
  id: string;
  planId: string;
  type: 'distance' | 'area' | 'volume';
  value: number;
  unit: string;
  coordinates: { x: number; y: number }[];
  label: string;
  createdAt: string;
}

export interface FinishOption {
  id: string;
  category: 'flooring' | 'paint' | 'fixtures' | 'lighting';
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  brand: string;
}

export interface Report {
  id: string;
  projectId: string;
  name: string;
  type: 'measurement' | 'cost' | 'complete';
  generatedAt: string;
  fileUrl: string;
}