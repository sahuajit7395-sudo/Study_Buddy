import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const SubjectTimeChart = ({ data, isLoading }) => {
  const { isDark } = useTheme();

  const chartData = {
    labels: data.map(item => item.subject),
    datasets: [
      {
        data: data.map(item => item.hours),
        backgroundColor: data.map(item => item.color),
        borderColor: isDark ? '#374151' : '#FFFFFF',
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: isDark ? '#D1D5DB' : '#374151',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: isDark ? '#374151' : '#FFFFFF',
        titleColor: isDark ? '#F3F4F6' : '#111827',
        bodyColor: isDark ? '#D1D5DB' : '#374151',
        borderColor: isDark ? '#4B5563' : '#E5E7EB',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          title: (context) => {
            return context[0].label;
          },
          label: (context) => {
            const total = context.dataset.data.reduce((sum, value) => sum + value, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.parsed}h (${percentage}%)`;
          }
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 2,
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

  const totalHours = data.reduce((sum, item) => sum + item.hours, 0);

  return (
    <div className={`p-6 rounded-2xl border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      <div className="mb-4">
        <h3 className={`text-lg font-semibold ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>
          Time by Subject
        </h3>
        <p className={`text-sm ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Distribution of your study time
        </p>
      </div>
      
      <div className="h-64 mb-4">
        <Pie data={chartData} options={options} />
      </div>
      
      {/* Subject breakdown */}
      <div className="space-y-2">
        {data.map((item, index) => {
          const percentage = ((item.hours / totalHours) * 100).toFixed(1);
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className={`text-sm font-medium ${
                  isDark ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  {item.subject}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {item.hours}h
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                }`}>
                  {percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Total hours */}
      <div className={`mt-4 pt-4 border-t ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-medium ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Total Study Time
          </span>
          <span className={`text-lg font-bold ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            {totalHours.toFixed(1)}h
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubjectTimeChart;
