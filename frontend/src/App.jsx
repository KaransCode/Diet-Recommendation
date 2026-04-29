import { useState } from 'react';
import axios from 'axios';
import { Activity, Heart, Palette, UserCircle, LineChart } from 'lucide-react';
import MealPlan from './components/MealPlan';
import AIInsights from './components/AIInsights';
import HealthReport from './components/HealthReport';

const THEMES = {
  neon: { 
    name: 'Neon Cyber', 
    textGradient: 'from-neon-blue to-purple-500', 
    btnGradient: 'from-neon-blue to-blue-600',
    shadowHex: 'rgba(69,243,255,0.6)',
    accent: 'text-neon-blue',
    bgClass: 'bg-theme-neon'
  },
  nature: { 
    name: 'Nature Green', 
    textGradient: 'from-green-400 to-emerald-600', 
    btnGradient: 'from-green-400 to-emerald-600',
    shadowHex: 'rgba(74,222,128,0.6)',
    accent: 'text-green-400',
    bgClass: 'bg-theme-nature'
  },
  sunset: { 
    name: 'Sunset Glow', 
    textGradient: 'from-orange-400 to-rose-500', 
    btnGradient: 'from-orange-400 to-rose-500',
    shadowHex: 'rgba(251,146,60,0.6)',
    accent: 'text-orange-400',
    bgClass: 'bg-theme-sunset'
  }
};

function App() {
  const [currentThemeKey, setCurrentThemeKey] = useState('neon');
  const theme = THEMES[currentThemeKey];
  const [activeTab, setActiveTab] = useState('planner');

  const [formData, setFormData] = useState({
    Age: 30,
    Gender: 'Male',
    BMI: 22.5,
    Disease_Type: 'None',
    Severity: 'Mild',
    Physical_Activity_Level: 'Moderate',
    Cholesterol_mg_dL: 180,
    Glucose_mg_dL: 100
  });

  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Calls the Node.js backend which proxies to Python ML service
      const res = await axios.post('http://localhost:5000/api/generate-diet', formData);
      setDietPlan(res.data.plan);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch plan. Is backend running?");
    }
    setLoading(false);
  };

  return (
    <div className={`min-h-screen p-4 md:p-8 transition-all duration-700 ease-in-out ${theme.bgClass} animate-gradient-xy`}>
      
      {/* Top Navigation & Theme Switcher */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        
        {/* Tab Navigation */}
        <div className="glass p-1.5 rounded-full flex space-x-2">
          <button 
            onClick={() => setActiveTab('planner')}
            className={`flex items-center px-6 py-2.5 rounded-full transition-all font-semibold ${activeTab === 'planner' ? `bg-white/10 text-white` : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <UserCircle size={18} className="mr-2" /> Planner
          </button>
          <button 
            onClick={() => setActiveTab('report')}
            className={`flex items-center px-6 py-2.5 rounded-full transition-all font-semibold ${activeTab === 'report' ? `bg-white/10 text-white` : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <LineChart size={18} className="mr-2" /> Health Report
          </button>
        </div>

        {/* Theme Switcher */}
        <div className="flex items-center space-x-3 glass rounded-full px-4 py-2">
          <Palette size={18} className={theme.accent} />
          <select 
            value={currentThemeKey} 
            onChange={(e) => setCurrentThemeKey(e.target.value)}
            className="bg-transparent text-sm text-gray-200 font-medium focus:outline-none cursor-pointer"
          >
            {Object.entries(THEMES).map(([key, t]) => (
              <option key={key} value={key} className="bg-gray-900">{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      <header className="mb-10 text-center animate-in fade-in slide-in-from-top-8 duration-700">
        <h1 className={`text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient} tracking-tight drop-shadow-lg`}>
          VitalEat AI
        </h1>
        <p className="text-gray-300 mt-4 text-xl font-light">Intelligent Nutrition & Health Tracking</p>
      </header>

      <div className="max-w-7xl mx-auto">
        {activeTab === 'planner' ? (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Profile Input Form */}
            <div className="glass-card p-6 md:p-8 rounded-3xl xl:col-span-1 animate-in fade-in slide-in-from-left-8 duration-500">
              <h2 className={`text-2xl font-bold mb-6 flex items-center ${theme.accent}`}>
                <Activity className="mr-3" /> Clinical Profile
              </h2>
              <form onSubmit={generatePlan} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Age</label>
                    <input type="number" name="Age" value={formData.Age} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Gender</label>
                    <select name="Gender" value={formData.Gender} onChange={handleChange} className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors cursor-pointer">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Disease Type</label>
                    <select name="Disease_Type" value={formData.Disease_Type} onChange={handleChange} className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors cursor-pointer">
                      <option value="None">None</option>
                      <option value="Diabetes">Diabetes</option>
                      <option value="Hypertension">Hypertension</option>
                      <option value="Obesity">Obesity</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Severity</label>
                    <select name="Severity" value={formData.Severity} onChange={handleChange} className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors cursor-pointer">
                      <option value="Mild">Mild</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Severe">Severe</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Activity Level</label>
                    <select name="Physical_Activity_Level" value={formData.Physical_Activity_Level} onChange={handleChange} className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors cursor-pointer">
                      <option value="Sedentary">Sedentary</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Active">Active</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">BMI</label>
                    <input type="number" step="0.1" name="BMI" value={formData.BMI} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Glucose</label>
                    <input type="number" name="Glucose_mg_dL" value={formData.Glucose_mg_dL} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Cholesterol</label>
                    <input type="number" name="Cholesterol_mg_dL" value={formData.Cholesterol_mg_dL} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-white/30 transition-colors" />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={loading} 
                  className={`w-full mt-8 py-4 rounded-xl bg-gradient-to-r ${theme.btnGradient} text-lg font-bold text-white transition-all transform hover:scale-[1.02] active:scale-95`}
                  style={{ boxShadow: loading ? 'none' : `0 0 25px ${theme.shadowHex}` }}
                >
                  {loading ? 'Analyzing Profile...' : 'Generate AI Diet Plan'}
                </button>
              </form>
            </div>

            {/* Dashboard / Right Side */}
            <div className="xl:col-span-2 space-y-8 flex flex-col">
              {!dietPlan ? (
                 <div className="glass-card flex-1 flex flex-col items-center justify-center rounded-3xl p-12 text-center border-dashed border-2 border-white/10 animate-in fade-in duration-500">
                    <Heart size={72} className="text-gray-500 mb-6 opacity-50" />
                    <h3 className="text-3xl text-gray-300 font-semibold mb-3">Awaiting Clinical Data</h3>
                    <p className="text-gray-400 text-lg max-w-md">Input your profile parameters on the left to synthesize a deeply personalized nutrition schedule.</p>
                 </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                  
                  {/* Top Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass p-6 rounded-2xl glow-hover text-center flex flex-col justify-center" style={{ '--hover-glow': theme.shadowHex }}>
                       <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Recommended Diet</h4>
                       <p className={`text-2xl font-bold leading-tight ${theme.accent}`}>{dietPlan.recommended_diet}</p>
                    </div>
                    <div className="glass p-6 rounded-2xl glow-hover text-center" style={{ '--hover-glow': theme.shadowHex }}>
                       <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Target Calories</h4>
                       <p className="text-4xl font-black text-white">{dietPlan.total_target_calories} <span className="text-lg font-normal text-gray-500">kcal</span></p>
                    </div>
                    <div className="glass p-6 rounded-2xl glow-hover flex flex-col justify-center" style={{ '--hover-glow': theme.shadowHex }}>
                       <div className="flex justify-between items-center mb-2"><span className="text-gray-400 font-medium">Protein</span><span className="text-white font-bold bg-white/10 px-3 py-1 rounded-md">{dietPlan.macro_distribution.Protein}</span></div>
                       <div className="flex justify-between items-center mb-2"><span className="text-gray-400 font-medium">Carbs</span><span className="text-white font-bold bg-white/10 px-3 py-1 rounded-md">{dietPlan.macro_distribution.Carbs}</span></div>
                       <div className="flex justify-between items-center"><span className="text-gray-400 font-medium">Fats</span><span className="text-white font-bold bg-white/10 px-3 py-1 rounded-md">{dietPlan.macro_distribution.Fats}</span></div>
                    </div>
                  </div>

                  {/* AI Insights Panel */}
                  <AIInsights profile={formData} dietPlan={dietPlan} theme={theme} />

                  {/* Enhanced Meal Plan Component */}
                  <MealPlan dietPlan={dietPlan} theme={theme} />

                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full">
            <HealthReport theme={theme} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
