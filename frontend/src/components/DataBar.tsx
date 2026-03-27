import React from 'react';

interface DataBarProps {
  value: number;
  maxAbsValue: number;
}

const DataBar: React.FC<DataBarProps> = ({ value, maxAbsValue }) => {
  const percentage = maxAbsValue > 0 ? (Math.abs(value) / maxAbsValue) * 100 : 0;
  const isPositive = value >= 0;

  return (
    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden relative">
      <div 
        className={`absolute top-0 h-full transition-all duration-500 ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
        style={{ 
          width: `${percentage}%`,
          left: isPositive ? '0' : 'auto',
          right: isPositive ? 'auto' : '0'
        }}
      />
    </div>
  );
};

export default DataBar;
