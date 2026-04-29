import React from 'react';
import { Sparkles, BrainCircuit, Activity } from 'lucide-react';

const AIInsights = ({ profile, dietPlan, theme }) => {
  const getInsights = () => {
    const insights = [];

    // Disease based insights
    if (profile.Disease_Type === 'Diabetes') {
      insights.push({
        title: 'Blood Sugar Management',
        text: 'Your plan is heavily optimized for low glycemic index foods. Ensure you stick to the timings to avoid insulin spikes.',
        type: 'warning'
      });
    } else if (profile.Disease_Type === 'Hypertension') {
      insights.push({
        title: 'Sodium Control',
        text: 'We have minimized salt in your recommendations. Try substituting table salt with herbs like rosemary or basil.',
        type: 'info'
      });
    }

    // Goal based insights
    if (profile.BMI > 25) {
      insights.push({
        title: 'Caloric Deficit Strategy',
        text: `To safely reduce your BMI, this plan targets ${dietPlan.total_target_calories} kcal. Combine this with 30 mins of ${profile.Physical_Activity_Level} activity daily.`,
        type: 'success'
      });
    } else {
      insights.push({
        title: 'Maintenance Phase',
        text: 'Your current BMI is optimal. This diet focuses on maintaining your macro balance while providing essential micronutrients.',
        type: 'info'
      });
    }

    // General AI tip
    insights.push({
      title: 'AI Smart Substitution',
      text: 'If you miss a meal, do not double the next one. Instead, redistribute the protein across remaining meals.',
      type: 'tip'
    });

    return insights;
  };

  const insights = getInsights();

  const getIcon = (type) => {
    switch(type) {
      case 'warning': return <Activity className="text-orange-400" size={20} />;
      case 'success': return <Sparkles className="text-green-400" size={20} />;
      case 'tip': return <BrainCircuit className="text-purple-400" size={20} />;
      default: return <Sparkles className="text-blue-400" size={20} />;
    }
  };

  return (
    <div className="glass p-6 rounded-2xl glow-hover transition-all animate-in fade-in zoom-in duration-500" style={{ '--hover-glow': theme.shadowHex }}>
      <h3 className={`text-xl font-bold flex items-center mb-6 ${theme.accent}`}>
        <BrainCircuit className="mr-2" /> AI Health Insights
      </h3>
      
      <div className="space-y-4">
        {insights.map((insight, idx) => (
          <div key={idx} className="bg-black/20 border border-white/5 rounded-xl p-4 flex items-start space-x-4 hover:bg-black/40 transition-colors">
            <div className="bg-white/5 p-2 rounded-lg">
              {getIcon(insight.type)}
            </div>
            <div>
              <h4 className="text-white font-semibold mb-1">{insight.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{insight.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsights;
