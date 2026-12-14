import type { HealthStatus } from '../types/health';

const API_BASE_URL = 'http://localhost:8080/api/v1';

export async function fetchSystemHealth(): Promise<HealthStatus> {
  const response = await fetch(`${API_BASE_URL}/health`);

  if (!response.ok) {
    throw new Error(`Health check failed with status: ${response.status}`);
  }

  return response.json() as Promise<HealthStatus>;
}
