import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const CATEGORIES = ["All", "Weddings", "Kwanjula", "Birthdays", "Corporate", "Catering"];

const PHOTOS = [
  { id: "photo-1519225421980-715cb0215aed", cat: "Weddings" },
  { id: "photo-1532712938310-34cb3982ef88", cat: "Weddings" },
  { id: "photo-1511285560929-80b456fea0bc", cat: "Weddings" },
  { id: "photo-1606216840966-5c84ca2a95ef", cat: "Weddings" },
  { id: "photo-1465495976277-4387d4b0b4c6", cat: "Weddings" },
  { id: "photo-1489493585363-d69421e0edd3", cat: "Kwanjula" },
  { id: "photo-1547036967-23d11aacaee0", cat: "Kwanjula" },
  { id: "photo-1513475382585-d06e58bcb0e0", cat: "Birthdays" },
  { id: "photo-1530103862676-de8c9debad1d", cat: "Birthdays" },
  { id: "photo-1540575467063-178a50c2df87", cat: "Corporate" },
  { id: "photo-1511578314322-379afb476865", cat: "Corporate" },
  { id: "photo-1414235077428-338989a2e8c0", cat: "Catering" },
  { id: "photo-1504674900247-0877df9cc836", cat: "Catering" },
  { id: "photo-1565299585323-38d6b0865b47", cat: "Catering" },
  { id: "photo-1567620905732-2d1ec7ab7445", cat: "Catering" },
];

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [headerRef, headerVisible] = useIntersectionObserver();

  const filteredPhotos = activeTab === "All" 
    ? PHOTOS 
    : PHOTOS.filter(p => p.cat === activeTab);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6">Our Gallery</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A glimpse into the unforgettable moments we've crafted across Uganda.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-lg font-sans tracking-wide pb-2 relative transition-colors ${
                activeTab === cat ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
              {activeTab === cat && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary animate-in" />
              )}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, i) => (
            <div 
              key={`${photo.id}-${i}`} 
              className="break-inside-avoid relative overflow-hidden rounded-xl group animate-in fade-in duration-700"
            >
              <img 
                src={`https://images.unsplash.com/${photo.id}?w=800&q=80`} 
                alt={`${photo.cat} event`}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-primary font-serif text-2xl tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {photo.cat}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
