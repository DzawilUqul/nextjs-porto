import React from 'react'
import CountUp from 'react-countup'

interface StatsItemProps {
  endCountNumber: number;
  endCountText: string;
  text: string;
}

const StatsItem: React.FC<StatsItemProps> = ({ endCountNumber, endCountText, text }) => {
  return (
    <div className="px-4 py-2 text-center">
      <div className="font-primary text-4xl leading-none text-foreground">
        <CountUp end={endCountNumber} delay={0.5} duration={3} />
        <span className="text-violet-600">{endCountText}</span>
      </div>
      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
        {text}
      </p>
    </div>
  );
}

export default StatsItem