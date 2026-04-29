import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Droplet, HeartPulse, PlusCircle } from 'lucide-react';

const DUMMY_DATA = [
  { month: 'Jan', bmi: 28.5, glucose: 110, cholesterol: 210 },
  { month: 'Feb', bmi: 28.0, glucose: 105, cholesterol: 200 },
  { month: 'Mar', bmi: 27.2, glucose: 98, cholesterol: 195 },
  { month: 'Apr', bmi: 26.5, glucose: 95, cholesterol: 185 },
];

const HealthReport = ({ theme }) => {
  const [reportData, setReportData] = useState(DUMMY_DATA);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [newEntry, setNewEntry] = useState({ month: '', bmi: '', glucose: '', cholesterol: '' });

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!newEntry.month || !newEntry.bmi) return;
    
    setReportData([...reportData, {
      month: newEntry.month,
      bmi: parseFloat(newEntry.bmi),
      glucose: parseFloat(newEntry.glucose) || 90,
      cholesterol: parseFloat(newEntry.cholesterol) || 180
    }]);
    
    setNewEntry({ month: '', bmi: '', glucose: '', cholesterol: '' });
    setShowUpdateForm(false);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg shadow-xl">
          <p className="text-white font-bold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: <span className="font-semibold">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Health Progress Report</h2>
          <p className="text-gray-400">Track your clinical metrics over time</p>
        </div>
        <button 
          onClick={() => setShowUpdateForm(!showUpdateForm)}
          className={`flex items-center px-5 py-2.5 rounded-full font-semibold transition-all bg-gradient-to-r ${theme.btnGradient} text-white`}
          style={{ boxShadow: `0 0 15px ${theme.shadowHex}` }}
        >
          <PlusCircle size={20} className="mr-2" />
          Update Stats
        </button>
      </div>

      {showUpdateForm && (
        <div className="glass p-6 rounded-2xl animate-in slide-in-from-top-4">
          <h3 className="text-lg font-semibold text-white mb-4">Log New Measurement</h3>
          <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Month/Date</label>
              <input type="text" placeholder="e.g., May" value={newEntry.month} onChange={(e) => setNewEntry({...newEntry, month: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-neon-blue" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">BMI</label>
              <input type="number" step="0.1" value={newEntry.bmi} onChange={(e) => setNewEntry({...newEntry, bmi: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-neon-blue" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Glucose</label>
              <input type="number" value={newEntry.glucose} onChange={(e) => setNewEntry({...newEntry, glucose: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-neon-blue" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Cholesterol</label>
              <input type="number" value={newEntry.cholesterol} onChange={(e) => setNewEntry({...newEntry, cholesterol: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-neon-blue" />
            </div>
            <button type="submit" className="bg-white text-black font-bold py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors">
              Save Entry
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* BMI Chart */}
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xl font-semibold mb-6 flex items-center text-white">
            <Activity className="mr-2 text-blue-400" /> BMI Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reportData}>
                <defs>
                  <linearGradient id="colorBmi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="bmi" name="BMI" stroke="#60a5fa" strokeWidth={3} fillOpacity={1} fill="url(#colorBmi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Glucose & Cholesterol Chart */}
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xl font-semibold mb-6 flex items-center text-white">
            <Droplet className="mr-2 text-purple-400" /> Blood Markers
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="month" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="glucose" name="Glucose (mg/dL)" stroke="#a78bfa" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="cholesterol" name="Cholesterol" stroke="#f472b6" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthReport;
