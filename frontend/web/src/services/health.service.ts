import { api } from './api';

export interface HealthResponse {
  status: string;
  application: string;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>('/api/health');
  return response.data;
}
