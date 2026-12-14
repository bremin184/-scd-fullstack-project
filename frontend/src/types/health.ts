export interface HealthStatus {
  status: 'UP' | 'DOWN';
  service: string;
  timestamp: string;
}
