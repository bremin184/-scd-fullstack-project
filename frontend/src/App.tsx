import { useEffect, useState } from 'react';
import { fetchSystemHealth } from './services/healthService';
import type { HealthStatus } from './types/health';

export function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSystemHealth()
      .then((data) => {
        setHealth(data);
        setError(null);
      })
      .catch((err: unknown) => {
        const message =
          err instanceof Error ? err.message : 'Unable to reach backend';
        setError(message);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main>
      <h1>System Health Dashboard</h1>
      {isLoading && <p>Checking backend connection...</p>}
      {error && (
        <section className="health-card health-error" role="alert">
          <strong>Connection Error:</strong> {error}
        </section>
      )}
      {health && (
        <section className="health-card health-up">
          <p><strong>Status:</strong> {health.status}</p>
          <p><strong>Service:</strong> {health.service}</p>
          <p>
            <strong>Server Time:</strong>{' '}
            {new Date(health.timestamp).toLocaleString()}
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
