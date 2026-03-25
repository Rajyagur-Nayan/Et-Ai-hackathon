"use client";

import { useEffect, useState } from "react";
import { Users, Send, MessageSquare, Play, Info } from "lucide-react";

export default function LiveStreamPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.get(`/markets/live-stream`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="p-20 text-center animate-pulse text-red-500 font-black italic uppercase italic">Connecting to Live Server...</div>;
  }

  return (
    <div className="p-6 h-full flex flex-col lg:flex-row gap-6 bg-gray-50 min-h-screen">
      {/* Video Player Section */}
      <div className="flex-1 space-y-4">
        <div className="relative aspect-video bg-black rounded-[40px] overflow-hidden shadow-2xl border-4 border-white group">
          <iframe 
            width="100%" 
            height="100%" 
            src={data?.stream_url} 
            title={data?.title} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full"
          ></iframe>
           <div className="absolute top-6 left-6 flex items-center gap-3">
              <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full animate-pulse shadow-[0_0_15px_#ef4444]">LIVE</span>
              <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-2">
                 <Users size={12} /> {data?.viewers.toLocaleString()} watching
              </span>
           </div>
        </div>
        
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl">
           <h1 className="text-3xl font-black text-black tracking-tighter mb-2 italic uppercase">{data?.title}</h1>
           <p className="text-gray-400 font-bold mb-6 text-sm">Join the conversation with our expert quants as we decode the closing auction sentiment.</p>
           <div className="flex gap-4">
              <button className="bg-black text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition">Set Reminder</button>
              <button className="border-2 border-gray-100 text-gray-400 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-red-500 hover:text-red-500 transition">Share Feed</button>
           </div>
        </div>
      </div>

      {/* Live Chat Section */}
      <div className="w-full lg:w-[380px] flex flex-col h-[700px] bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden">
         <div className="p-6 border-b border-gray-50 flex items-center gap-3">
            <MessageSquare className="text-red-500" />
            <span className="font-black text-lg tracking-tight uppercase">Live Analysis Chat</span>
         </div>
         
         <div className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar">
            {data?.chat_messages?.map((msg: any, i: number) => (
               <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2">
                     <div className={`w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-amber-400' : 'bg-blue-500'}`}></div>
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{msg.user}</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100">
                     {msg.message}
                  </p>
               </div>
            ))}
         </div>

         <div className="p-6 border-t border-gray-50">
            <div className="relative">
               <input 
                  type="text" 
                  placeholder="Say something..." 
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-3xl text-sm font-bold focus:outline-none focus:border-red-500 transition"
               />
               <button className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 hover:scale-110 transition">
                  <Send size={20} />
               </button>
            </div>
            <p className="text-[9px] text-gray-400 font-bold text-center mt-4 italic">Community guidelines apply. AI moderators active.</p>
         </div>
      </div>
    </div>
  );
}
