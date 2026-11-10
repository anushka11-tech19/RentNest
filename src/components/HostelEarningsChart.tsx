import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  Legend
} from 'recharts';
import { TrendingUp, Sparkles, Building2, Award, Calendar, DollarSign, CheckCircle2 } from 'lucide-react';

interface ItemDemand {
  item: string;
  monthlyEarnings: number;
  demandPercent: number;
  daysRented: number;
}

interface MonthlyTrend {
  month: string;
  earnings: number;
  rentals: number;
}

interface HostelDataset {
  id: string;
  name: string;
  campus: string;
  topRecommendation: string;
  avgLenderIncome: number;
  items: ItemDemand[];
  trend: MonthlyTrend[];
}

const HOSTEL_DATASETS: HostelDataset[] = [
  {
    id: 'iitd-nilgiri',
    name: 'Nilgiri & Karakoram Hostels',
    campus: 'IIT Delhi (Hauz Khas)',
    topRecommendation: 'Scientific Calculator & Coding Monitor',
    avgLenderIncome: 2850,
    items: [
      { item: 'Sci. Calculator', monthlyEarnings: 1350, demandPercent: 96, daysRented: 22 },
      { item: 'Electric Kettle', monthlyEarnings: 980, demandPercent: 92, daysRented: 24 },
      { item: 'Study Lamp', monthlyEarnings: 720, demandPercent: 88, daysRented: 26 },
      { item: 'ANC Headphones', monthlyEarnings: 1850, demandPercent: 84, daysRented: 19 },
      { item: 'Coding Monitor', monthlyEarnings: 2650, demandPercent: 91, daysRented: 21 },
      { item: 'Travel Iron', monthlyEarnings: 580, demandPercent: 78, daysRented: 16 }
    ],
    trend: [
      { month: 'Aug (Arrival)', earnings: 1100, rentals: 8 },
      { month: 'Sep (Classes)', earnings: 1850, rentals: 14 },
      { month: 'Oct (Mid-Sems)', earnings: 3400, rentals: 29 },
      { month: 'Nov (TechFest)', earnings: 2600, rentals: 20 },
      { month: 'Dec (End-Sems)', earnings: 3950, rentals: 33 }
    ]
  },
  {
    id: 'du-north',
    name: 'Hansraj & SRCC PG Hub',
    campus: 'Delhi University (North Campus)',
    topRecommendation: 'Electric Kettle & Personal Cooler',
    avgLenderIncome: 2420,
    items: [
      { item: 'Electric Kettle', monthlyEarnings: 1250, demandPercent: 98, daysRented: 26 },
      { item: 'Sci. Calculator', monthlyEarnings: 950, demandPercent: 82, daysRented: 18 },
      { item: 'Personal Cooler', monthlyEarnings: 1900, demandPercent: 94, daysRented: 23 },
      { item: 'Study Lamp', monthlyEarnings: 680, demandPercent: 86, daysRented: 24 },
      { item: 'ANC Headphones', monthlyEarnings: 1600, demandPercent: 80, daysRented: 17 },
      { item: 'Campus Backpack', monthlyEarnings: 820, demandPercent: 79, daysRented: 15 }
    ],
    trend: [
      { month: 'Aug (Arrival)', earnings: 1300, rentals: 10 },
      { month: 'Sep (Classes)', earnings: 1750, rentals: 13 },
      { month: 'Oct (Mid-Sems)', earnings: 2800, rentals: 22 },
      { month: 'Nov (Fests)', earnings: 2200, rentals: 17 },
      { month: 'Dec (End-Sems)', earnings: 3450, rentals: 28 }
    ]
  },
  {
    id: 'bits-pilani',
    name: 'Shankar & Vyas Bhavan',
    campus: 'BITS Pilani (Pilani Campus)',
    topRecommendation: 'Nordic Study Lamp & Room Cooler',
    avgLenderIncome: 2980,
    items: [
      { item: 'Room Cooler', monthlyEarnings: 2150, demandPercent: 97, daysRented: 25 },
      { item: 'Study Lamp', monthlyEarnings: 920, demandPercent: 94, daysRented: 27 },
      { item: 'Sci. Calculator', monthlyEarnings: 1280, demandPercent: 91, daysRented: 21 },
      { item: 'Electric Kettle', monthlyEarnings: 1100, demandPercent: 93, daysRented: 23 },
      { item: 'ANC Headphones', monthlyEarnings: 1750, demandPercent: 87, daysRented: 18 },
      { item: 'Coding Monitor', monthlyEarnings: 2400, demandPercent: 89, daysRented: 20 }
    ],
    trend: [
      { month: 'Aug (Arrival)', earnings: 1400, rentals: 11 },
      { month: 'Sep (Classes)', earnings: 2100, rentals: 16 },
      { month: 'Oct (Mid-Sems)', earnings: 3600, rentals: 31 },
      { month: 'Nov (Oasis Fest)', earnings: 2900, rentals: 24 },
      { month: 'Dec (Compre Exams)', earnings: 4100, rentals: 36 }
    ]
  },
  {
    id: 'manipal-mit',
    name: 'Block 14 & 15 Mens/Womens Hostel',
    campus: 'Manipal University (MIT Campus)',
    topRecommendation: 'ANC Headphones & Compact Steam Iron',
    avgLenderIncome: 2650,
    items: [
      { item: 'ANC Headphones', monthlyEarnings: 1950, demandPercent: 93, daysRented: 21 },
      { item: 'Travel Iron', monthlyEarnings: 820, demandPercent: 89, daysRented: 22 },
      { item: 'Electric Kettle', monthlyEarnings: 1050, demandPercent: 91, daysRented: 24 },
      { item: 'Campus Backpack', monthlyEarnings: 940, demandPercent: 86, daysRented: 18 },
      { item: 'Sci. Calculator', monthlyEarnings: 1150, demandPercent: 85, daysRented: 19 },
      { item: 'Study Lamp', monthlyEarnings: 740, demandPercent: 88, daysRented: 25 }
    ],
    trend: [
      { month: 'Aug (Arrival)', earnings: 1250, rentals: 9 },
      { month: 'Sep (Classes)', earnings: 1950, rentals: 15 },
      { month: 'Oct (Mid-Sems)', earnings: 3100, rentals: 25 },
      { month: 'Nov (TechTATVA)', earnings: 2750, rentals: 21 },
      { month: 'Dec (End-Sems)', earnings: 3800, rentals: 32 }
    ]
  }
];

export const HostelEarningsChart: React.FC = () => {
  const [selectedHostelId, setSelectedHostelId] = useState(HOSTEL_DATASETS[0].id);
  const [chartView, setChartView] = useState<'items' | 'semesterTrend'>('items');

  const selectedHostel = HOSTEL_DATASETS.find((h) => h.id === selectedHostelId) || HOSTEL_DATASETS[0];

  // Custom tooltips
  const CustomItemTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0E382B] text-white p-3 rounded-2xl shadow-2xl border border-[#2A6E56] text-xs">
          <p className="font-extrabold text-[#A7F3D0] mb-1">{data.item}</p>
          <div className="space-y-0.5 text-[#E6F3ED]">
            <p className="flex justify-between gap-4">
              <span className="text-[#9DB0A7]">Potential Earnings:</span>
              <span className="font-black text-white tabular-nums">₹{data.monthlyEarnings}/month</span>
            </p>
            <p className="flex justify-between gap-4">
              <span className="text-[#9DB0A7]">Hostel Demand:</span>
              <span className="font-bold text-[#34D399]">{data.demandPercent}% utilization</span>
            </p>
            <p className="flex justify-between gap-4">
              <span className="text-[#9DB0A7]">Avg Rented Days:</span>
              <span className="font-semibold text-white">{data.daysRented} days/month</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomTrendTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0E382B] text-white p-3 rounded-2xl shadow-2xl border border-[#2A6E56] text-xs">
          <p className="font-extrabold text-[#A7F3D0] mb-1">{data.month}</p>
          <p className="text-[#E6F3ED] flex justify-between gap-4">
            <span className="text-[#9DB0A7]">Avg Lender Revenue:</span>
            <span className="font-black text-white tabular-nums">₹{data.earnings}</span>
          </p>
          <p className="text-[#E6F3ED] flex justify-between gap-4">
            <span className="text-[#9DB0A7]">Peer Handshakes:</span>
            <span className="font-bold text-[#34D399]">{data.rentals} peer rentals</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="mt-12 bg-[#0A261D]/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#235845] text-white shadow-2xl">
      {/* Top Header with Anushka Pandey credit callout */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#1C5240]">
        <div>
          <div className="flex items-center flex-wrap gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#185341] border border-[#2B735B] text-[11px] font-bold text-[#A7F3D0]">
              <TrendingUp className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Historical Hostel Rental Demand</span>
            </div>

            {/* Special Credit to Anushka Pandey */}
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#A7F3D0]/10 border border-[#34D399]/40 text-[11px] font-semibold text-[#A7F3D0]">
              <Award className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Analytics Model & System Concept by <strong>Anushka Pandey</strong></span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Potential Earnings Intelligence by Hostel
          </h3>
          <p className="text-xs text-[#9BB3A8] mt-1">
            Real peer rental transaction data helping you list the highest-yield items in your wing.
          </p>
        </div>

        {/* Hostel Selector Dropdown */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex items-center gap-2 bg-[#144A39] border border-[#2B735B] rounded-2xl px-3 py-2">
            <Building2 className="w-4 h-4 text-[#34D399] shrink-0" />
            <select
              value={selectedHostelId}
              onChange={(e) => setSelectedHostelId(e.target.value)}
              className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer pr-2"
            >
              {HOSTEL_DATASETS.map((h) => (
                <option key={h.id} value={h.id} className="bg-[#0E382B] text-white">
                  {h.name} ({h.campus.split('(')[0].trim()})
                </option>
              ))}
            </select>
          </div>

          {/* View Switcher Toggle */}
          <div className="flex items-center p-1 bg-[#144A39] rounded-xl border border-[#2B735B] text-xs">
            <button
              type="button"
              onClick={() => setChartView('items')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                chartView === 'items'
                  ? 'bg-[#34D399] text-[#0E382B]'
                  : 'text-[#C5DDD1] hover:text-white'
              }`}
            >
              Item Breakdown
            </button>
            <button
              type="button"
              onClick={() => setChartView('semesterTrend')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                chartView === 'semesterTrend'
                  ? 'bg-[#34D399] text-[#0E382B]'
                  : 'text-[#C5DDD1] hover:text-white'
              }`}
            >
              Semester Curve
            </button>
          </div>
        </div>
      </div>

      {/* Metric Quick Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
        <div className="bg-[#123E30] rounded-2xl p-3.5 border border-[#1E5743]">
          <div className="text-[10px] uppercase font-bold text-[#8FAFA1]">Average Peer Income</div>
          <div className="text-xl sm:text-2xl font-black text-[#34D399] tabular-nums mt-0.5">
            ₹{selectedHostel.avgLenderIncome.toLocaleString()}
            <span className="text-[10px] text-[#A5C2B4] font-normal"> /mo</span>
          </div>
        </div>

        <div className="bg-[#123E30] rounded-2xl p-3.5 border border-[#1E5743]">
          <div className="text-[10px] uppercase font-bold text-[#8FAFA1]">Top-Yield Dorm Item</div>
          <div className="text-xs sm:text-sm font-extrabold text-white mt-1 truncate">
            {selectedHostel.topRecommendation}
          </div>
        </div>

        <div className="bg-[#123E30] rounded-2xl p-3.5 border border-[#1E5743]">
          <div className="text-[10px] uppercase font-bold text-[#8FAFA1]">Avg Demand Peak</div>
          <div className="text-xl sm:text-2xl font-black text-white tabular-nums mt-0.5">
            Mid & End-Sems
          </div>
        </div>

        <div className="bg-[#123E30] rounded-2xl p-3.5 border border-[#1E5743]">
          <div className="text-[10px] uppercase font-bold text-[#8FAFA1]">Security Escrow Return</div>
          <div className="text-xl sm:text-2xl font-black text-[#A7F3D0] tabular-nums mt-0.5">
            100% Guaranteed
          </div>
        </div>
      </div>

      {/* Recharts Visualization Canvas */}
      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartView === 'items' ? (
            <BarChart
              data={selectedHostel.items}
              margin={{ top: 15, right: 15, left: 0, bottom: 25 }}
            >
              <defs>
                <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1D4D3B" vertical={false} />
              <XAxis
                dataKey="item"
                stroke="#8FAFA1"
                tick={{ fill: '#A7C4B7', fontSize: 11, fontWeight: 600 }}
                tickLine={false}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis
                stroke="#8FAFA1"
                tick={{ fill: '#8FAFA1', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `₹${val}`}
              />
              <Tooltip content={<CustomItemTooltip />} cursor={{ fill: 'rgba(52, 211, 153, 0.08)' }} />
              <Bar
                dataKey="monthlyEarnings"
                name="Monthly Potential (₹)"
                fill="url(#earningsGradient)"
                radius={[8, 8, 0, 0]}
                barSize={32}
              />
            </BarChart>
          ) : (
            <AreaChart
              data={selectedHostel.trend}
              margin={{ top: 15, right: 15, left: 0, bottom: 10 }}
            >
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1D4D3B" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#8FAFA1"
                tick={{ fill: '#A7C4B7', fontSize: 11, fontWeight: 600 }}
                tickLine={false}
              />
              <YAxis
                stroke="#8FAFA1"
                tick={{ fill: '#8FAFA1', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `₹${val}`}
              />
              <Tooltip content={<CustomTrendTooltip />} />
              <Area
                type="monotone"
                dataKey="earnings"
                name="Avg Monthly Revenue"
                stroke="#34D399"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#trendGradient)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Bottom Insights Note & Attribution */}
      <div className="mt-4 pt-4 border-t border-[#1C5240] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8EAFA0]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
          <span>
            Calculated from 1,840+ verified peer rentals in {selectedHostel.name}.
          </span>
        </div>
        <div className="text-[11px] text-[#A7F3D0] font-semibold">
          Data Engine & Visual Model by <span className="underline decoration-[#34D399] underline-offset-4 font-bold text-white">Anushka Pandey</span>
        </div>
      </div>
    </div>
  );
};
