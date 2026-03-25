"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight, Zap } from "lucide-react";
import { api } from "@/lib/api";

type Offer = {
  id: string;
  category: string;
  message: string;
  product: { product: string; url: string; cta: string };
};

export default function CrossSellOffer() {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Listen for custom trigger event from anywhere in the app
    const handleOfferTriggered = (e: CustomEvent<Offer>) => {
      setOffer(e.detail);
      setIsVisible(true);

      // Auto dismiss after 8 seconds if not interacted
      setTimeout(() => handleDismiss(e.detail.id, false), 8000);
    };

    window.addEventListener("et_offer_triggered" as any, handleOfferTriggered);
    return () =>
      window.removeEventListener(
        "et_offer_triggered" as any,
        handleOfferTriggered,
      );
  }, []);

  const handleDismiss = async (offerId: string, manual: boolean) => {
    setIsVisible(false);
    if (manual) {
      await api
        .post("/signals/action", { offer_id: offerId, action: "dismissed" })
        .catch(() => null);
    }
  };

  const handleClick = async () => {
    if (!offer) return;
    setIsVisible(false);
    await api
      .post("/signals/action", { offer_id: offer.id, action: "clicked" })
      .catch(() => null);
    window.open(offer.product.url, "_blank");
  };

  if (!offer || !isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-8 fade-in duration-500">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 border-2 border-purple-500/30 rounded-2xl p-4 shadow-2xl shadow-purple-900/20 max-w-lg w-[90vw] flex items-start gap-4">
        <div className="bg-purple-500/10 p-2 rounded-xl text-purple-400 mt-1 flex-shrink-0">
          <Zap size={24} />
        </div>
        <div className="flex-1">
          <h4 className="text-white font-bold mb-1 flex items-center gap-2">
            Just for you: {offer.product.product}
            <span className="text-[10px] uppercase bg-[#E51937] px-1.5 py-0.5 rounded text-white font-bold tracking-wider">
              ET Exclusive
            </span>
          </h4>
          <p className="text-gray-300 text-sm leading-relaxed mb-3">
            {offer.message}
          </p>
          <button
            onClick={handleClick}
            className="flex items-center gap-2 text-sm font-bold text-white bg-purple-600 hover:bg-purple-500 px-4 py-1.5 rounded-lg transition-colors"
          >
            {offer.product.cta} <ArrowRight size={14} />
          </button>
        </div>
        <button
          onClick={() => handleDismiss(offer.id, true)}
          className="text-gray-400 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors flex-shrink-0"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
