import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StudyHoursChart = ({ data, type = 'line', isLoading }) => {
  const { isDark } = useTheme();

  // Process data for the last 7 days
  const last7Days = data.slice(-7);
  const labels = last7Days.map(item => {
    const date = new Date(item.date);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  });
  
  const hoursData = last7Days.map(item => item.hours);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Study Hours',
        data: hoursData,
        borderColor: isDark ? '#60A5FA' : '#3B82F6',
        backgroundColor: isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: isDark ? '#60A5FA' : '#3B82F6',
        pointBorderColor: isDark ? '#1E40AF' : '#1D4ED8',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#374151' : '#FFFFFF',
        titleColor: isDark ? '#F3F4F6' : '#111827',
        bodyColor: isDark ? '#D1D5DB' : '#374151',
        borderColor: isDark ? '#4B5563' : '#E5E7EB',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          title: (context) => {
            const index = context[0].dataIndex;
            const date = last7Days[index].date;
            return new Date(date).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });
          },
          label: (context) => {
            return `${context.parsed.y} hours studied`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? '#9CA3AF' : '#6B7280',
          font: {
            size: 12,
            weight: '500'
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: isDark ? '#374151' : '#F3F4F6',
          drawBorder: false,
        },
        ticks: {
          color: isDark ? '#9CA3AF' : '#6B7280',
          font: {
            size: 12,
            weight: '500'
          },
          callback: function(value) {
            return value + 'h';
          }
        }
      },
    },
    elements: {
      point: {
        hoverBackgroundColor: isDark ? '#60A5FA' : '#3B82F6',
      }
    }
  };

  if (isLoading) {
    return (
      <div className={`h-64 rounded-2xl ${
        isDark ? 'bg-gray-800' : 'bg-gray-50'
      } flex items-center justify-center`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-2xl border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      <div className="mb-4">
        <h3 className={`text-lg font-semibold ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>
          Study Hours (Last 7 Days)
        </h3>
        <p className={`text-sm ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Track your daily study progress
        </p>
      </div>
      
      <div className="h-64">
        {type === 'line' ? (
          <Line data={chartData} options={options} />
        ) : (
          <Bar data={chartData} options={options} />
        )}
      </div>
      
      {/* Summary stats */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            isDark ? 'text-blue-400' : 'text-blue-600'
          }`}>
            {hoursData.reduce((sum, hours) => sum + hours, 0).toFixed(1)}
          </div>
          <div className={`text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Total Hours
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            isDark ? 'text-green-400' : 'text-green-600'
          }`}>
            {(hoursData.reduce((sum, hours) => sum + hours, 0) / 7).toFixed(1)}
          </div>
          <div className={`text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Avg Daily
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            isDark ? 'text-purple-400' : 'text-purple-600'
          }`}>
            {Math.max(...hoursData).toFixed(1)}
          </div>
          <div className={`text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Best Day
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyHoursChart;
