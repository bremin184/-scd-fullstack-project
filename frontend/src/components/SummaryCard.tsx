import React from 'react'; 
 
interface SummaryCardProps { 
  title: string; 
  children: React.ReactNode; 
} 
 
export function SummaryCard({ title, children }: SummaryCardProps) { 
  return ( 
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm mb-5"> 
      <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3 mb-4"> 
        {title} 
      </h2> 
      {children} 
    </section> 
  ); 
} 