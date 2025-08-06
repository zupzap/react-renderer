import React from 'react';

interface InfoPillProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

const InfoPill: React.FC<InfoPillProps> = ({ icon, label, value }) => {
  return (
    <div className="flex flex-col items-center justify-center bg-white/10 p-4 rounded-lg text-center">
      <div className="text-blue-300 mb-1">{icon}</div>
      <span className="text-sm font-medium text-gray-300" id={`${label}-label`}>{label}</span>
      <span className="text-lg font-semibold text-white" aria-labelledby={`${label}-label`}>{value}</span>
    </div>
  );
};

export default InfoPill;
