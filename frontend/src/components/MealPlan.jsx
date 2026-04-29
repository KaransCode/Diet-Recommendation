import React, { useState, useEffect } from 'react';
import { Utensils, Clock, Bell, BellRing } from 'lucide-react';

const MEAL_IMAGES = [
  'https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=500&q=60', // Breakfast
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=60', // Lunch
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=60', // Snack
  'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=500&q=60', // Dinner
];

const MealPlan = ({ dietPlan, theme }) => {
  const [mealTimings, setMealTimings] = useState({
    'Breakfast': '08:00',
    'Lunch': '13:00',
    'Snack': '16:30',
    'Dinner': '19:30'
  });

  const [remindersEnabled, setRemindersEnabled] = useState(false);

  const handleTimeChange = (mealName, time) => {
    setMealTimings({ ...mealTimings, [mealName]: time });
  };

  const toggleReminders = () => {
    setRemindersEnabled(!remindersEnabled);
    if (!remindersEnabled) {
      alert("Reminders activated! We'll notify you when it's time to eat.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold flex items-center">
          <Utensils className={`mr-3 ${theme.accent}`} /> Dynamic 4-Meal Schedule
        </h3>
        <button 
          onClick={toggleReminders}
          className={`flex items-center px-4 py-2 rounded-full transition-all ${remindersEnabled ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-gray-800 text-gray-400 border border-gray-700 hover:text-white'}`}
        >
          {remindersEnabled ? <BellRing size={18} className="mr-2 animate-pulse" /> : <Bell size={18} className="mr-2" />}
          {remindersEnabled ? 'Reminders On' : 'Enable Reminders'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(dietPlan.meals).map(([mealName, details], index) => (
          <div key={mealName} className="glass-card rounded-2xl glow-hover transition-all group overflow-hidden" style={{ '--hover-glow': theme.shadowHex }}>
            <div className="h-48 w-full overflow-hidden relative">
              <img 
                src={MEAL_IMAGES[index % MEAL_IMAGES.length]} 
                alt={mealName} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <h4 className={`absolute bottom-4 left-4 text-2xl font-bold ${theme.accent}`}>{mealName}</h4>
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-4 bg-black/20 p-2 rounded-lg border border-white/5">
                <Clock size={16} className="text-gray-400 mr-2" />
                <input 
                  type="time" 
                  value={mealTimings[mealName] || '12:00'}
                  onChange={(e) => handleTimeChange(mealName, e.target.value)}
                  className="bg-transparent text-gray-200 focus:outline-none focus:text-white cursor-pointer w-full"
                />
              </div>

              <p className="text-gray-300 mb-4 min-h-[3rem]">{details.items}</p>
              
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="px-3 py-1 bg-green-500/20 rounded-full text-sm font-semibold text-green-400">
                  {details.calories} kcal
                </span>
                <button className={`text-sm ${theme.accent} hover:underline opacity-80 hover:opacity-100`}>
                  Swap
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealPlan;
