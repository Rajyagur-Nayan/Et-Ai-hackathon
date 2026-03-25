"use client";

import { useEffect, useState, useMemo } from "react";
import { PlayCircle, BookOpen, Star, Clock, X, TrendingUp, Info } from "lucide-react";

// --- Sub-components ---

const VideoModal = ({ videoId, isOpen, onClose }: { videoId: string | null, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen || !videoId) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm">
      <button onClick={onClose} className="absolute top-8 right-8 text-white/50 hover:text-white transition">
        <X size={40} strokeWidth={1}/>
      </button>
      <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        <iframe 
          width="100%" 
          height="100%" 
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

const CategoryTabs = ({ categories, active, onChange }: { categories: string[], active: string, onChange: (cat: string) => void }) => (
  <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-4 no-scrollbar">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onChange(cat)}
        className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition duration-300 border ${
          active === cat 
          ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_20px_#4f46e5]' 
          : 'bg-white/5 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-white'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

const SkeletonCard = () => (
  <div className="animate-pulse bg-[#111] border border-gray-800 rounded-[32px] overflow-hidden h-96">
    <div className="h-48 bg-gray-900"></div>
    <div className="p-8 space-y-4">
      <div className="h-6 bg-gray-900 rounded w-3/4"></div>
      <div className="h-4 bg-gray-900 rounded w-1/2"></div>
      <div className="pt-6 border-t border-gray-900 flex justify-between">
        <div className="h-4 bg-gray-900 rounded w-1/4"></div>
        <div className="h-4 bg-gray-900 rounded w-1/4"></div>
      </div>
    </div>
  </div>
);

// --- Main Component ---

export default function MasterclassDashboard() {
  const [data, setData] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState("IPO");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean, id: string | null }>({ open: false, id: null });

  const fetchVideos = async () => {
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get(`/markets/learning/videos`);
      setData(res.data);
      if (res.data.categories?.length > 0) {
        setActiveCategory(res.data.categories[0].name);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const activeVideos = useMemo(() => {
    return data?.categories?.find((c: any) => c.name === activeCategory)?.videos || [];
  }, [data, activeCategory]);

  return (
    <div className="bg-black text-white font-sans min-h-screen">
      <main className="max-w-[1400px] mx-auto p-6 lg:p-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 relative">
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full"></div>
          <div className="relative z-10">
            <h1 className="text-5xl font-extrabold tracking-tighter flex items-center gap-4 text-white italic uppercase">
              <span className="text-indigo-500">ET</span> Learn Hub
            </h1>
            <p className="text-gray-400 mt-4 text-xl font-bold italic opacity-70 max-w-2xl">
              Master the markets with categorized visual guides. From IPO basics to complex Option strategies.
            </p>
          </div>
          <div className="flex gap-4 relative z-10">
            <div className="bg-[#111] border border-gray-800 p-4 rounded-3xl flex items-center gap-4">
               <TrendingUp className="text-green-500" />
               <div className="text-[10px] font-black leading-tight uppercase tracking-widest">Learning Streak<br/><span className="text-white text-sm">12 Days</span></div>
            </div>
          </div>
        </div>

        {/* Featured Video Section */}
        {loading ? (
          <div className="w-full h-[500px] bg-gray-900 animate-pulse rounded-[50px] mb-20"></div>
        ) : data?.featured && (
          <div 
            className="group relative w-full h-[500px] rounded-[50px] overflow-hidden mb-20 cursor-pointer border border-white/5 shadow-2xl"
            onClick={() => setModal({ open: true, id: data.featured.id })}
          >
            <img src={data.featured.image} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            
            <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end md:items-center gap-8">
               <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                      🔥 Latest Featured
                    </span>
                    <span className="text-white/40 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                       <Clock size={14}/> {data.featured.duration}
                    </span>
                  </div>
                  <h2 className="text-5xl md:text-6xl font-black italic text-white tracking-tighter leading-none mb-4 uppercase">
                    {data.featured.title}
                  </h2>
                  <p className="text-gray-400 font-bold italic text-lg opacity-80">{data.featured.category} • Professional Series</p>
               </div>
               <div className="bg-white text-black p-8 rounded-full group-hover:bg-indigo-500 group-hover:text-white transition shadow-2xl">
                 <PlayCircle size={48} strokeWidth={1.5} />
               </div>
            </div>
          </div>
        )}

        {/* Categories & Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
             <BookOpen className="text-indigo-500" size={24}/>
             <h2 className="text-2xl font-black italic uppercase tracking-tight">Explore Categories</h2>
          </div>
          
          <CategoryTabs 
            categories={data?.categories?.map((c: any) => c.name) || []} 
            active={activeCategory} 
            onChange={setActiveCategory} 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
            ) : (
              activeVideos.map((video: any, i: number) => (
                <div 
                  key={i} 
                  className="group bg-[#111] border border-gray-800 hover:border-indigo-500/50 rounded-[32px] overflow-hidden transition cursor-pointer flex flex-col shadow-2xl relative"
                  onClick={() => setModal({ open: true, id: video.id })}
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <img src={video.image} alt={video.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                       <PlayCircle size={48} className="text-indigo-500 drop-shadow-2xl" strokeWidth={1.5}/>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-lg font-black text-gray-100 mb-2 leading-tight group-hover:text-indigo-400 transition truncate-2">
                      {video.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 border-t border-gray-900/50 flex justify-between items-center text-[10px] font-black text-gray-500 tracking-widest uppercase italic">
                      <span className="flex items-center gap-1.5"><Clock size={14}/> {video.duration}</span>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-gray-800">Video</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Insight */}
        <div className="mt-32 p-16 rounded-[60px] bg-gradient-to-br from-[#111] to-black border border-white/5 relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 blur-[120px] rounded-full"></div>
           <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              <div className="max-w-2xl">
                 <div className="flex items-center gap-3 mb-8">
                    <Info size={32} className="text-indigo-500" />
                    <span className="text-[12px] font-black uppercase tracking-[0.4em] text-indigo-400">Personalized Learning</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black italic mb-8 leading-tight uppercase tracking-tighter">Your AI Mentor is analyzing your gaps.</h2>
                 <p className="text-gray-400 font-bold leading-relaxed italic opacity-80 text-xl">
                    Based on your interest in IPOs, we've unlocked a special "Grey Market Mechanics" deep-dive for you. Keep learning to maintain your streak!
                 </p>
              </div>
              <button className="bg-indigo-600 text-white font-black px-12 py-6 rounded-2xl text-xs uppercase tracking-widest hover:bg-white hover:text-indigo-600 transition shadow-[0_15px_40px_-10px_#4f46e5]">
                 Go To Live Sessions
              </button>
           </div>
        </div>
      </main>

      <VideoModal 
        videoId={modal.id} 
        isOpen={modal.open} 
        onClose={() => setModal({ open: false, id: null })} 
      />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .truncate-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
