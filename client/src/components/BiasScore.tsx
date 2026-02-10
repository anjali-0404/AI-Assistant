import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { motion } from "framer-motion";

interface BiasScoreProps {
  score: number;
}

export default function BiasScore({ score }: BiasScoreProps) {
  // Score is 0-100. Higher score = More Bias detected? 
  // Usually SaaS tools: Higher Score = Better. Let's assume 100 is Clean, 0 is Biased?
  // Or schema says "biasScore". Usually 0 is no bias. Let's assume 0-100 where 100 is highly biased.
  // Actually, let's invert it for display: "Inclusivity Score".
  // If backend returns high bias score (e.g. 80), Inclusivity is 20.
  // Let's assume backend returns "Bias Score" where 0 = neutral, 100 = very biased.
  // We will display it as "Bias Level" but maybe color code it green for low, red for high.

  const data = [{ value: score }];
  
  const getColor = (s: number) => {
    if (s < 20) return "var(--primary)"; // Green/Blue (Good)
    if (s < 50) return "#eab308"; // Yellow (Warning)
    return "#ef4444"; // Red (Bad)
  };

  const color = getColor(score);

  return (
    <div className="relative h-64 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          innerRadius="70%" 
          outerRadius="100%" 
          barSize={20} 
          data={data} 
          startAngle={90} 
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background
            dataKey="value"
            cornerRadius={30}
            fill={color}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <span className="text-4xl font-bold font-serif tabular-nums" style={{ color }}>
            {score}
          </span>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">
            Bias Score
          </span>
        </motion.div>
      </div>
    </div>
  );
}
