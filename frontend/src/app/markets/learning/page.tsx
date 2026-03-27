"use client";

import { useEffect, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PlayCircle, BookOpen, Star, Clock, X, TrendingUp, Info, ChevronRight, Play } from "lucide-react";

// --- Sub-components ---

const VideoModal = ({ videoId, isOpen, onClose }: { videoId: string | null, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen || !videoId) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <button onClick={onClose} className="absolute top-8 right-8 text-white/50 hover:text-white transition">
        <X size={40} strokeWidth={1}/>
      </button>
      <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/20">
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
  <div className="flex flex-wrap gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar border-b border-gray-100">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onChange(cat)}
        className={`px-6 py-2.5 rounded-full text-sm font-semibold transition duration-300 border ${
          active === cat 
          ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' 
          : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-400 hover:text-indigo-600'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

const SkeletonCard = () => (
  <div className="animate-pulse bg-white border border-gray-100 rounded-3xl overflow-hidden h-[400px]">
    <div className="h-48 bg-gray-50"></div>
    <div className="p-6 space-y-4">
      <div className="h-5 bg-gray-50 rounded w-3/4"></div>
      <div className="h-3 bg-gray-50 rounded w-1/2"></div>
      <div className="pt-6 border-t border-gray-50 flex justify-between">
        <div className="h-3 bg-gray-50 rounded w-1/4"></div>
        <div className="h-3 bg-gray-50 rounded w-1/4"></div>
      </div>
    </div>
  </div>
);

// --- Main Component ---

export default function MasterclassDashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const catParam = searchParams.get("cat");
  const [data, setData] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState(catParam || "Technical");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modal, setModal] = useState<{ open: boolean, id: string | null }>({ open: false, id: null });

  const categories = ["Technical", "Value", "Earnings", "IPO", "SIP", "Trading", "Investment"];

  useEffect(() => {
    if (catParam && categories.includes(catParam)) {
      setActiveCategory(catParam);
    }
  }, [catParam]);

  const fetchVideos = async (category: string, isInitial = false) => {
    if (isInitial) setLoading(true);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.get(`/markets/videos/${category.toLowerCase()}`);
      
      const newVideos = res.data.videos.map((v: any) => ({
        title: v.title,
        id: v.videoId,
        duration: v.duration,
        image: v.thumbnail
      }));

      setData((prev: any) => {
        const existingCategories = prev?.categories || [];
        const catIndex = existingCategories.findIndex((c: any) => c.name === category);
        
        let updatedCategories;
        if (catIndex > -1) {
          updatedCategories = [...existingCategories];
          updatedCategories[catIndex] = { name: category, videos: newVideos };
        } else {
          updatedCategories = [...existingCategories, { name: category, videos: newVideos }];
        }

        return {
          ...prev,
          featured: isInitial ? (newVideos[0] ? { ...newVideos[0], category } : prev?.featured) : prev?.featured,
          categories: updatedCategories
        };
      });
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Unable to sync live stream. Displaying fallback curriculum.");
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos(activeCategory, true);
    
    const interval = setInterval(() => {
      fetchVideos(activeCategory);
    }, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, [activeCategory]);

  const activeVideos = useMemo(() => {
    return data?.categories?.find((c: any) => c.name === activeCategory)?.videos || [];
  }, [data, activeCategory]);

  return (
    <div className="bg-[#fcfdff] text-gray-900 font-sans min-h-screen selection:bg-indigo-100 selection:text-indigo-700">
      <main className="max-w-[1400px] mx-auto p-6 lg:p-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6">
              <BookOpen size={14} strokeWidth={2.5}/> Professional Learning Hub
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-gray-900 leading-[1.05] mb-6">
              Master the Markets with <span className="text-indigo-600">Expert Guidance.</span>
            </h1>
            <p className="text-gray-500 text-xl font-medium leading-relaxed max-w-2xl">
              Curated financial knowledge from top-tier analysts. Gain practical insights with our dynamic video curriculum.
            </p>
          </div>
          <div className="hidden lg:flex gap-6">
             <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
                  <TrendingUp size={24} />
                </div>
                <div>
                   <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Your Streak</div>
                   <div className="text-xl font-black text-gray-900">12 Days</div>
                </div>
             </div>
          </div>
        </div>

        {/* Featured Card */}
        {loading ? (
          <div className="w-full h-[540px] bg-gray-100 animate-pulse rounded-[48px] mb-20"></div>
        ) : data?.featured && (
          <section 
            className="group relative w-full h-[540px] rounded-[48px] overflow-hidden mb-24 cursor-pointer shadow-2xl hover:shadow-indigo-200/50 transition-all duration-700 border border-gray-100"
            onClick={() => setModal({ open: true, id: data.featured.id })}
          >
            <img src={data.featured.image} className="w-full h-full object-cover group-hover:scale-105 transition duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
            
            <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-8">
               <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/30">
                      ✨ Highly Recommended
                    </span>
                    <span className="text-white/70 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                       <Clock size={14}/> {data.featured.duration}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                    {data.featured.title}
                  </h2>
                  <p className="text-white/70 font-semibold text-lg">{data.featured.category} • Advanced Certification Series</p>
               </div>
               <div className="bg-white text-indigo-600 p-8 rounded-full shadow-2xl group-hover:bg-indigo-600 group-hover:text-white transform group-hover:scale-110 transition-all duration-500">
                 <Play size={32} fill="currentColor" strokeWidth={0} />
               </div>
            </div>
          </section>
        )}

        {/* Categories Navigation */}
        <section className="relative mb-12">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
               <h2 className="text-2xl font-black text-gray-900 tracking-tight">Browse Topics</h2>
             </div>
             <div className="text-sm font-bold text-indigo-600 flex items-center gap-1 cursor-pointer hover:underline">
               View All <ChevronRight size={16}/>
             </div>
          </div>
          
          <CategoryTabs 
            categories={categories} 
            active={activeCategory} 
            onChange={(cat) => {
              router.push(`/markets/learning?cat=${cat}`);
              setActiveCategory(cat);
            }} 
          />

          {error && (
            <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-center gap-4 mb-12 text-amber-800 font-bold italic">
               <Info className="text-amber-500" /> {error}
            </div>
          )}

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {loading ? (
              [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
            ) : (
              activeVideos.map((video: any, i: number) => (
                <div 
                  key={i} 
                  className="group bg-white border border-gray-100 hover:border-indigo-200 rounded-[32px] overflow-hidden transition-all duration-300 cursor-pointer flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1"
                  onClick={() => setModal({ open: true, id: video.id })}
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <img src={video.image} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                    <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/20 transition duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300">
                       <div className="bg-white/90 backdrop-blur-md p-4 rounded-full shadow-xl">
                          <Play size={24} className="text-indigo-600 fill-indigo-600" />
                       </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-gray-900/80 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold">
                       {video.duration}
                    </div>
                  </div>
                  
                  <div className="p-7 flex flex-col flex-grow">
                    <h3 className="text-md font-bold text-gray-900 mb-4 leading-snug group-hover:text-indigo-600 transition line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <div className="mt-auto pt-5 border-t border-gray-50 flex justify-between items-center text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Clock size={14}/> High Definition</span>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">Course Video</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Community Call to Action */}
        <div className="mt-32 p-16 rounded-[48px] bg-indigo-600 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full"></div>
           <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/10 blur-[80px] rounded-full"></div>
           
           <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
              <div className="max-w-3xl text-center lg:text-left">
                 <div className="flex items-center justify-center lg:justify-start gap-3 mb-8">
                    <Star size={32} className="text-amber-300 fill-amber-300" />
                    <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-white/80">Premium Access Unleashed</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tight">Unlock AI-Powered Learning Paths.</h2>
                 <p className="text-white/80 font-medium leading-relaxed italic text-xl">
                    Join 50,000+ investors using our AI mentors to close their knowledge gaps. Get personalized recommendations based on your trading style.
                 </p>
              </div>
              <button className="bg-white text-indigo-600 font-black px-12 py-6 rounded-2xl text-sm uppercase tracking-widest hover:bg-gray-100 transition shadow-[0_20px_50px_-10px_rgba(255,255,255,0.3)]">
                 Start Free Trial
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
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
