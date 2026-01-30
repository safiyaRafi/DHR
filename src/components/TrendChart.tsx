import React from 'react';

interface TrendChartProps {
    data: number[];
}

const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
    const maxVal = Math.max(...data, 1); // Avoid division by zero

    return (
        <div className="trend-chart">
            {data.map((val, idx) => (
                <div
                    key={idx}
                    className="bar-container"
                    title={`Month ${idx + 1}: ${val}`}
                >
                    <div
                        className="bar"
                        style={{
                            height: `${(val / maxVal) * 100}%`,
                            transition: 'height 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                            transitionDelay: `${idx * 0.05}s`
                        }}
                    />
                </div>
            ))}
        </div>
    );
};

export default TrendChart;
