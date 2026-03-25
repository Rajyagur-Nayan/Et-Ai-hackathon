"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Play, BookOpen, Clock, ChevronRight, Award } from "lucide-react";

export default function MasterclassPage() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/masterclass/${slug}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (loading) {
    return <div className="p-20 text-center animate-pulse text-indigo-500 font-black italic uppercase">Loading Masterclass Episode...</div>;
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Video & Summary */}
        <div className="flex-1 space-y-8">
          <div className="relative aspect-video bg-black rounded-[40px] overflow-hidden shadow-2xl border-4 border-white group">
            <iframe 
               width="100%" 
               height="100%" 
               src={data?.video_url} 
               title={data?.title} 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
               allowFullScreen
            ></iframe>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition pointer-events-none"></div>
          </div>

          <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl">
             <div className="flex items-center gap-3 text-indigo-600 font-black text-xs uppercase tracking-widest mb-4">
                <Award size={16} /> Advanced Certification Lesson
             </div>
             <h1 className="text-4xl font-black text-black tracking-tighter mb-4 italic uppercase">{data?.title}</h1>
             <p className="text-gray-500 font-bold leading-relaxed italic text-lg opacity-80 mb-8">
                {data?.summary}
             </p>
             <div className="flex gap-8 border-t border-gray-50 pt-8">
                <div className="flex items-center gap-2">
                   <Clock className="text-gray-400" size={18} />
                   <span className="text-xs font-black uppercase tracking-widest text-gray-500">{data?.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                   <BookOpen className="text-gray-400" size={18} />
                   <span className="text-xs font-black uppercase tracking-widest text-gray-500">Instructor: {data?.instructor}</span>
                </div>
             </div>
          </div>
        </div>

        {/* Right: Curriculum */}
        <div className="w-full lg:w-[320px] space-y-6">
           <h3 className="font-black text-xl tracking-tight uppercase italic flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-500 rounded"></span> Syllabus
           </h3>
           <div className="bg-gray-50 p-4 rounded-[40px] border border-gray-100 space-y-2">
              {data?.curriculum?.map((item: string, i: number) => (
                 <div key={i} className={`p-5 rounded-3xl border transition group cursor-pointer ${i === 0 ? 'bg-white border-indigo-200 shadow-lg' : 'bg-transparent border-transparent hover:bg-white/50'}`}>
                    <div className="flex justify-between items-center">
                       <span className={`text-[10px] font-black uppercase tracking-widest ${i === 0 ? 'text-indigo-600' : 'text-gray-400'}`}>Lesson 0{i+1}</span>
                       {i === 0 && <Play size={12} className="text-indigo-600 fill-indigo-600" />}
                    </div>
                    <div className={`text-sm font-bold mt-2 ${i === 0 ? 'text-black' : 'text-gray-500 group-hover:text-black'}`}>{item}</div>
                 </div>
              ))}
           </div>
           
           <div className="bg-black text-white p-8 rounded-[40px] shadow-2xl relative overflow-hidden mt-10">
              <div className="relative z-10">
                 <h4 className="font-black text-amber-400 text-[10px] uppercase tracking-widest mb-2">Exclusive for Pro</h4>
                 <p className="text-xs font-bold leading-relaxed mb-6 opacity-80">
                    Get the quantitative excel sheet used in this lesson and 15 others.
                 </p>
                 <button className="w-full bg-white text-black font-black py-3 rounded-2xl text-[10px] uppercase tracking-widest hover:bg-amber-400 transition">
                    Unlock Resources
                 </button>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                 <Award size={120} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
