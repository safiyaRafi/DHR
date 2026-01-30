import PracticeSummaryCard from './components/PracticeSummaryCard.tsx';
import type { PracticeSummary } from './types/practice.ts';

const MOCK_PRACTICES: PracticeSummary[] = [
  {
    id: '1',
    name: 'Ocean View Dental',
    city: 'San Francisco',
    country: 'USA',
    newPatientsThisMonth: 42,
    appointmentRequests: 128,
    conversionRate: 24.5,
    marketingSpend: 1200,
    monthlyTrend: [15, 18, 22, 30, 38, 42],
    recommendations: [
      'Consider increasing ad budget on top-performing channels.',
      'Optimize mobile landing page layout.'
    ]
  },
  {
    id: '2',
    name: 'City Center Orthodontics',
    city: 'London',
    country: 'UK',
    newPatientsThisMonth: 12,
    appointmentRequests: 85,
    conversionRate: 8.2,
    marketingSpend: 500,
    monthlyTrend: [20, 18, 15, 12, 10, 12],
    recommendations: [
      'Call back abandoned appointment requests.',
      'Review patient onboarding flow.'
    ]
  },
  {
    id: '3',
    name: 'Family Smiles Clinic',
    city: 'Sydney',
    country: 'Australia',
    newPatientsThisMonth: 28,
    appointmentRequests: 94,
    conversionRate: 14.8,
    marketingSpend: 800,
    monthlyTrend: [25, 22, 24, 26, 28, 28],
    recommendations: [
      'Maintain current marketing strategy.',
      'Request reviews from recent new patients.'
    ]
  }
];

function App() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>PracticeFuel Dashboard</h1>
        <p className="text-secondary">Key metrics and performance highlights across your dental practices.</p>
      </header>

      <main className="cards-container">
        {MOCK_PRACTICES.map(practice => (
          <PracticeSummaryCard key={practice.id} practice={practice} />
        ))}
      </main>
    </div>
  );
}

export default App;
