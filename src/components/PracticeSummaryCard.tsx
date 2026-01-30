import React from 'react';
import type { PracticeSummary } from '../types/practice.ts';
import TrendChart from './TrendChart.tsx';

interface PracticeSummaryCardProps {
    practice: PracticeSummary;
}

const PracticeSummaryCard: React.FC<PracticeSummaryCardProps> = ({ practice }) => {
    const {
        name,
        city,
        country,
        newPatientsThisMonth,
        appointmentRequests,
        conversionRate,
        marketingSpend,
        monthlyTrend,
        recommendations
    } = practice;

    const getStatus = () => {
        if (conversionRate >= 20) return { label: 'High Performer', type: 'high' };
        if (conversionRate < 10) return { label: 'At Risk', type: 'risk' };
        return { label: 'Stable', type: 'stable' };
    };

    const status = getStatus();

    return (
        <div className="practice-card">
            <div className="card-header">
                <div className="header-info">
                    <h3>{name}</h3>
                    <p className="location">{city}, {country}</p>
                </div>
                <div className={`status-badge ${status.type}`}>
                    {status.label}
                </div>
            </div>

            <div className="card-content">
                <div className="metrics-grid">
                    <div className="metric-item">
                        <span className="metric-label">New Patients</span>
                        <span className="metric-value">{newPatientsThisMonth}</span>
                    </div>
                    <div className="metric-item">
                        <span className="metric-label">Appointments</span>
                        <span className="metric-value">{appointmentRequests}</span>
                    </div>
                    <div className="metric-item">
                        <span className="metric-label">Conversion</span>
                        <span className="metric-value">{conversionRate}%</span>
                    </div>
                    <div className="metric-item">
                        <span className="metric-label">Marketing</span>
                        <span className="metric-value">${marketingSpend}</span>
                    </div>
                </div>

                <div className="trend-section">
                    <p className="section-title">6-Month Trend</p>
                    <TrendChart data={monthlyTrend} />
                </div>

                {recommendations && recommendations.length > 0 && (
                    <div className="recommendations-section">
                        <p className="section-title">Recommendations</p>
                        <ul>
                            {recommendations.map((rec, i) => (
                                <li key={i}>{rec}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PracticeSummaryCard;
