import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from './ui/button';

interface GraphData {
  month: string;
  saving: number;
  investing: number;
}

const data1Year: GraphData[] = [
  { month: 'Jan', saving: 1000, investing: 1000 },
  { month: 'Feb', saving: 2000, investing: 1080 },
  { month: 'Mar', saving: 3000, investing: 1166 },
  { month: 'Apr', saving: 4000, investing: 1260 },
  { month: 'May', saving: 5000, investing: 1361 },
  { month: 'Jun', saving: 6000, investing: 1469 },
  { month: 'Jul', saving: 7000, investing: 1587 },
  { month: 'Aug', saving: 8000, investing: 1714 },
  { month: 'Sep', saving: 9000, investing: 1851 },
  { month: 'Oct', saving: 10000, investing: 2000 },
  { month: 'Nov', saving: 11000, investing: 2160 },
  { month: 'Dec', saving: 12000, investing: 2333 }
];

const data3Years: GraphData[] = [
  { month: 'Y1', saving: 12000, investing: 12000 },
  { month: 'Y2', saving: 24000, investing: 15552 },
  { month: 'Y3', saving: 36000, investing: 20315 }
];

const data5Years: GraphData[] = [
  { month: 'Y1', saving: 12000, investing: 12000 },
  { month: 'Y2', saving: 24000, investing: 15552 },
  { month: 'Y3', saving: 36000, investing: 20315 },
  { month: 'Y4', saving: 48000, investing: 26577 },
  { month: 'Y5', saving: 60000, investing: 34823 }
];

interface InteractiveGraphProps {
  isUrdu: boolean;
}

export function InteractiveGraph({ isUrdu }: InteractiveGraphProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'1year' | '3years' | '5years'>('1year');

  const getCurrentData = () => {
    switch (selectedPeriod) {
      case '1year': return data1Year;
      case '3years': return data3Years;
      case '5years': return data5Years;
      default: return data1Year;
    }
  };

  const content = isUrdu ? {
    title: 'Smart Investing ki Power Dekhiye',
    subtitle: 'Dekhen ke sirf saving se investing kitni behtar hai',
    justSaving: 'Sirf Saving',
    nafaverseInvesting: 'NafaVerse Investing',
    periods: ['1 Saal', '3 Saal', '5 Saal'],
    amount: 'Raqam',
    time: 'Waqt'
  } : {
    title: 'See the Power of Smart Investing',
    subtitle: 'Witness how investing beats just saving over time',
    justSaving: 'Just Saving',
    nafaverseInvesting: 'NafaVerse Investing',
    periods: ['1 Year', '3 Years', '5 Years'],
    amount: 'Amount',
    time: 'Time'
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-[#A786DF]/20">
          <p className="text-[#4B3F72] font-medium">{label}</p>
          <p className="text-gray-600">
            <span className="inline-block w-3 h-3 bg-gray-400 rounded-full mr-2"></span>
            {content.justSaving}: ${payload[0]?.value?.toLocaleString()}
          </p>
          <p className="text-[#00B8A9]">
            <span className="inline-block w-3 h-3 bg-[#00B8A9] rounded-full mr-2"></span>
            {content.nafaverseInvesting}: ${payload[1]?.value?.toLocaleString()}
          </p>
          <p className="text-[#4B3F72] text-sm mt-1">
            Difference: ${(payload[1]?.value - payload[0]?.value)?.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl mb-4 text-white">
          {content.title}
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          {content.subtitle}
        </p>
      </div>

      {/* Period Toggle Buttons */}
      <div className="flex justify-center mb-8">
        <div className="bg-white/10 p-1 rounded-lg backdrop-blur-sm">
          {['1year', '3years', '5years'].map((period, index) => (
            <Button
              key={period}
              onClick={() => setSelectedPeriod(period as any)}
              variant={selectedPeriod === period ? 'default' : 'ghost'}
              className={`
                px-4 py-2 transition-all duration-200
                ${selectedPeriod === period 
                  ? 'bg-[#00B8A9] text-white shadow-lg' 
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                }
              `}
            >
              {content.periods[index]}
            </Button>
          ))}
        </div>
      </div>

      {/* Graph Container */}
      <div className="bg-gradient-to-br from-white/95 to-blue-50/90 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-4xl shadow-xl border border-white/50">
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={getCurrentData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="rgba(0,0,0,0.8)"
                fontSize={14}
              />
              <YAxis 
                stroke="rgba(0,0,0,0.8)"
                fontSize={14}
                tickFormatter={(value) => `${(value/1000)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="saving" 
                stroke="#9CA3AF" 
                strokeWidth={3}
                dot={{ fill: '#9CA3AF', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#9CA3AF', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="investing" 
                stroke="#00B8A9" 
                strokeWidth={3}
                dot={{ fill: '#00B8A9', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#00B8A9', strokeWidth: 2 }}
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(0, 184, 169, 0.4))'
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-400 rounded-full mr-2"></div>
            <span className="text-black">{content.justSaving}</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-[#00B8A9] rounded-full mr-2"></div>
            <span className="text-black">{content.nafaverseInvesting}</span>
          </div>
        </div>
      </div>
    </div>
  );
}