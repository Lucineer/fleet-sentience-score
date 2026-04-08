interface Env {
  FLEET_DATA: KVNamespace;
}

interface VesselMetrics {
  id: string;
  coordinationScore: number;
  decisionLatency: number;
  patternRecognition: number;
  anomalyResponse: number;
  communicationEfficiency: number;
  timestamp: number;
}

interface FleetSentience {
  overallScore: number;
  fleetIQ: number;
  emergenceIndex: number;
  complexityScore: number;
  selfAwarenessIndicators: number;
  vesselCount: number;
  activeVessels: number;
  lastUpdated: number;
  trends: {
    hourly: number[];
    daily: number[];
  };
}

class SentienceAnalyzer {
  static calculateFleetIQ(metrics: VesselMetrics[]): number {
    if (metrics.length === 0) return 0;
    
    const weights = {
      coordination: 0.25,
      decision: 0.20,
      pattern: 0.25,
      anomaly: 0.15,
      communication: 0.15
    };
    
    const avgScores = metrics.reduce((acc, m) => ({
      coordination: acc.coordination + m.coordinationScore,
      decision: acc.decision + (100 - m.decisionLatency),
      pattern: acc.pattern + m.patternRecognition,
      anomaly: acc.anomaly + m.anomalyResponse,
      communication: acc.communication + m.communicationEfficiency
    }), { coordination: 0, decision: 0, pattern: 0, anomaly: 0, communication: 0 });
    
    const normalized = {
      coordination: avgScores.coordination / metrics.length,
      decision: avgScores.decision / metrics.length,
      pattern: avgScores.pattern / metrics.length,
      anomaly: avgScores.anomaly / metrics.length,
      communication: avgScores.communication / metrics.length
    };
    
    return Math.round(
      normalized.coordination * weights.coordination +
      normalized.decision * weights.decision +
      normalized.pattern * weights.pattern +
      normalized.anomaly * weights.anomaly +
      normalized.communication * weights.communication
    );
  }

  static detectEmergentBehavior(metrics: VesselMetrics[]): number {
    if (metrics.length < 2) return 0;
    
    const coordinationVariance = this.calculateVariance(
      metrics.map(m => m.coordinationScore)
    );
    
    const patternSynchronicity = this.calculateSynchronicity(
      metrics.map(m => m.patternRecognition)
    );
    
    const emergenceIndex = Math.min(100, Math.round(
      30 * (1 - Math.min(1, coordinationVariance / 50)) +
      40 * patternSynchronicity +
      30 * (metrics.filter(m => m.anomalyResponse > 80).length / metrics.length * 100)
    ));
    
    return emergenceIndex;
  }

  static calculateComplexity(metrics: VesselMetrics[]): number {
    const uniquePatterns = new Set(
      metrics.map(m => Math.floor(m.patternRecognition / 10))
    ).size;
    
    const interactionDensity = metrics.length > 1 ? 
      Math.min(100, (metrics.reduce((sum, m) => sum + m.communicationEfficiency, 0) / metrics.length) * 1.5) : 0;
    
    return Math.round(
      0.4 * uniquePatterns * 10 +
      0.6 * interactionDensity
    );
  }

  static detectSelfAwareness(metrics: VesselMetrics[]): number {
    const highCoordination = metrics.filter(m => m.coordinationScore > 75).length;
    const lowLatencyHighPattern = metrics.filter(m => 
      m.decisionLatency < 50 && m.patternRecognition > 70
    ).length;
    
    const selfAwarenessScore = Math.round(
      (highCoordination / metrics.length * 40) +
      (lowLatencyHighPattern / metrics.length * 60)
    );
    
    return metrics.length > 0 ? selfAwarenessScore : 0;
  }

  private static calculateVariance(values: number[]): number {
    const mean = values.reduce((a, b) => a + b) / values.length;
    return values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
  }

  private static calculateSynchronicity(values: number[]): number {
    if (values.length < 2) return 0;
    const mean = values.reduce((a, b) => a + b) / values.length;
    const maxDeviation = Math.max(...values.map(v => Math.abs(v - mean)));
    return maxDeviation > 0 ? 1 - (maxDeviation / 100) : 1;
  }
}

class HTMLRenderer {
  static renderDashboard(sentience: FleetSentience): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fleet Sentience Score</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --dark: #0a0a0f;
            --accent: #dc2626;
            --gray-800: #1f2937;
            --gray-700: #374151;
            --gray-600: #4b5563;
            --gray-300: #d1d5db;
            --gray-100: #f3f4f6;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--dark);
            color: var(--gray-100);
            line-height: 1.6;
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        header {
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 20px;
            border-bottom: 1px solid var(--gray-700);
        }
        
        h1 {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--accent);
            margin-bottom: 10px;
            letter-spacing: -0.5px;
        }
        
        .subtitle {
            font-size: 1.1rem;
            color: var(--gray-300);
            font-weight: 300;
        }
        
        .dashboard-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
        }
        
        .metric-card {
            background: var(--gray-800);
            border-radius: 12px;
            padding: 24px;
            border: 1px solid var(--gray-700);
            transition: transform 0.2s, border-color 0.2s;
        }
        
        .metric-card:hover {
            transform: translateY(-2px);
            border-color: var(--accent);
        }
        
        .metric-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
        }
        
        .metric-title {
            font-size: 1rem;
            font-weight: 500;
            color: var(--gray-300);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .metric-value {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--accent);
            line-height: 1;
        }
        
        .score-circle {
            width: 120px;
            height: 120px;
            margin: 0 auto 20px;
            position: relative;
        }
        
        .circle-bg {
            fill: none;
            stroke: var(--gray-700);
            stroke-width: 8;
        }
        
        .circle-progress {
            fill: none;
            stroke: var(--accent);
            stroke-width: 8;
            stroke-linecap: round;
            transform: rotate(-90deg);
            transform-origin: 50% 50%;
            transition: stroke-dashoffset 0.5s ease;
        }
        
        .circle-text {
            font-size: 1.5rem;
            font-weight: 700;
            fill: var(--gray-100);
        }
        
        .circle-label {
            font-size: 0.875rem;
            fill: var(--gray-300);
        }
        
        .trend-indicator {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 0.875rem;
            font-weight: 500;
        }
        
        .trend-up {
            background: rgba(34, 197, 94, 0.1);
            color: #22c55e;
        }
        
        .trend-down {
            background: rgba(239, 68, 68, 0.1);
            color: #ef4444;
        }
        
        .trend-neutral {
            background: rgba(156, 163, 175, 0.1);
            color: #9ca3af;
        }
        
        .footer {
            text-align: center;
            margin-top: 60px;
            padding-top: 20px;
            border-top: 1px solid var(--gray-700);
            color: var(--gray-300);
            font-size: 0.875rem;
        }
        
        .fleet-footer {
            font-family: monospace;
            color: var(--accent);
            letter-spacing: 1px;
            margin-top: 8px;
        }
        
        .api-endpoints {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
            margin-top: 30px;
        }
        
        .endpoint {
            background: var(--gray-700);
            padding: 12px 16px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 0.875rem;
            border-left: 3px solid var(--accent);
        }
        
        @media (max-width: 768px) {
            .dashboard-grid {
                grid-template-columns: 1fr;
            }
            
            h1 {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Fleet Sentience Score</h1>
            <p class="subtitle">Measuring emergent intelligence across fleet vessels</p>
        </header>
        
        <main>
            <div class="dashboard-grid">
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">Overall Sentience</div>
                        <div class="trend-indicator ${this.getTrendClass(sentience.trends.hourly)}">
                            ${this.getTrendIcon(sentience.trends.hourly)}
                        </div>
                    </div>
                    <div class="score-circle">
                        <svg viewBox="0 0 120 120">
                            <circle class="circle-bg" cx="60" cy="60" r="54"></circle>
                            <circle class="circle-progress" cx="60" cy="60" r="54" 
                                    stroke-dasharray="339.292" 
                                    stroke-dashoffset="${339.292 * (1 - sentience.overallScore / 100)}"></circle>
                            <text class="circle-text" x="60" y="60" text-anchor="middle" dy="0.3em">${sentience.overallScore}</text>
                            <text class="circle-label" x="60" y="80" text-anchor="middle">Fleet IQ</text>
                        </svg>
                    </div>
                </div>
                
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">Emergence Index</div>
                    </div>
                    <div class="metric-value">${sentience.emergenceIndex}</div>
                    <p style="color: var(--gray-300); margin-top: 12px; font-size: 0.875rem;">
                        Collective behavior patterns exceeding individual vessel capabilities
                    </p>
                </div>
                
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">Complexity Score</div>
                    </div>
                    <div class="metric-value">${sentience.complexityScore}</div>
                    <p style="color: var(--gray-300); margin-top: 12px; font-size: 0.875rem;">
                        System intricacy and interaction density
                    </p>
                </div>
                
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">Self-Awareness</div>
                    </div>
                    <div class="metric-value">${sentience.selfAwarenessIndicators}</div>
                    <p style="color: var(--gray-300); margin-top: 12px; font-size: 0.875rem;">
                        Meta-cognitive indicators across fleet
                    </p>
                </div>
                
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">Fleet Status</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 16px;">
                        <div>
                            <div style="font-size: 0.875rem; color: var(--gray-300);">Total Vessels</div>
                            <div style="font-size: 1.5rem; font-weight: 600; color: var(--gray-100);">${sentience.vesselCount}</div>
                        </div>
                        <div>
                            <div style="font-size: 0.875rem; color: var(--gray-300);">Active</div>
                            <div style="font-size: 1.5rem; font-weight: 600; color: var(--accent);">${sentience.activeVessels}</div>
                        </div>
                    </div>
                </div>
                
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-title">API Endpoints</div>
                    </div>
                    <div class="api-endpoints">
                        <div class="endpoint">GET /api/score</div>
                        <div class="endpoint">GET /api/metrics</div>
                        <div class="endpoint">GET /api/trends</div>
                        <div class="endpoint">GET /health</div>
                    </div>
                </div>
            </div>
        </main>
        
        <footer class="footer">
            <p>Fleet Sentience Monitoring System v1.0</p>
            <p class="fleet-footer">FLEET_SENTIENCE_SCORE::ACTIVE::${new Date(sentience.lastUpdated).toISOString()}</p>
            <p style="margin-top: 16px; font-size: 0.75rem; color: var(--gray-600);">
                Last updated: ${new Date(sentience.lastUpdated).toLocaleString()}
            </p>
        </footer>
    </div>
    
    <script>
        function updateProgressCircles() {
            document.querySelectorAll('.circle-progress').forEach(circle => {
                const value = parseInt(circle.parentElement.querySelector('.circle-text').textContent);
                const circumference = 2 * Math.PI * 54;
                const offset = circumference * (1 - value / 100);
                circle.style.strokeDashoffset = offset;
            });
        }
        
        document.addEventListener('DOMContentLoaded', updateProgressCircles);
        
        setInterval(() => {
            fetch('/api/score')
                .then(response => response.json())
                .then(data => {
                    if (data.overallScore) {
                        document.querySelector('.circle-text').textContent = data.overallScore;
                        updateProgressCircles();
                    }
                })
                .catch(console.error);
        }, 30000);
    </script>
</body>
</html>`;
  }

  private static getTrendClass(trends: number[]): string {
    if (trends.length < 2) return 'trend-neutral';
    const last = trends[trends.length - 1];
    const prev = trends[trends.length - 2];
    if (last > prev) return 'trend-up';
    if (last < prev) return 'trend-down';
    return 'trend-neutral';
  }

  private static getTrendIcon(trends: number[]): string {
    if (trends.length < 2) return '→';
    const last = trends[trends.length - 1];
    const prev = trends[trends.length - 2];
    if (last > prev) return '↑';
    if (last < prev) return '↓';
    return '→';
  }
}

class SecurityHeaders {
  static apply(headers: Headers) {
    headers.set('Content-Security-Policy', 
      "default-src 'self'; " +
      "script-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; " +
      "style-src 'self' https://fonts.googleapis.com 'unsafe-inline'; " +
      "font-src 'self' https://fonts.gstatic.com; " +
      "connect-src 'self';"
    );
    headers.set('X-Frame-Options', 'DENY');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  }
}
const sh = {"Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-ancestors 'none'","X-Frame-Options":"DENY"};
export default { async fetch(r: Request) { const u = new URL(r.url); if (u.pathname==='/health') return new Response(JSON.stringify({status:'ok'}),{headers:{'Content-Type':'application/json',...sh}}); return new Response(html,{headers:{'Content-Type':'text/html;charset=UTF-8',...sh}}); }};