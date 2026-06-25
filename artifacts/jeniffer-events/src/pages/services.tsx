import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Heart, Utensils, Users, Gift, Building2 } from "lucide-react";

export default function ServicesPage() {
  const [heroRef, heroVisible] = useIntersectionObserver();

  const services = [
    {
      id: "wedding",
      title: "Wedding Decoration",
      icon: Heart,
      desc: "Transform your special day with our bespoke wedding decoration services. From magnificent floral arches to elegant table settings, we create custom themes that reflect your unique love story.",
      image: "photo-1519225421980-715cb0215aed"
    },
    {
      id: "catering",
      title: "Catering & Fine Dining",
      icon: Utensils,
      desc: "Delight your guests with our exceptional culinary offerings. We provide both traditional Ugandan delicacies and refined continental cuisine, prepared by expert chefs and served with impeccable presentation.",
      image: "photo-1414235077428-338989a2e8c0"
    },
    {
      id: "kwanjula",
      title: "Kwanjula / Introduction",
      icon: Users,
      desc: "Celebrate your cultural heritage with our specialized Kwanjula decoration packages. We blend traditional elements with modern elegance to create the perfect setting for your introduction ceremony.",
      image: "photo-1547036967-23d11aacaee0"
    },
    {
      id: "parties",
      title: "Birthday & Private Parties",
      icon: Gift,
      desc: "Make every milestone memorable. Whether it's a milestone birthday, an anniversary, or an intimate gathering, we design custom setups and themed decorations tailored to your vision.",
      image: "photo-1513475382585-d06e58bcb0e0"
    },
    {
      id: "corporate",
      title: "Corporate & VIP Events",
      icon: Building2,
      desc: "Impress your clients and team with our professional corporate event setups. We handle conferences, end-of-year parties, and VIP galas with precision, ensuring a polished and sophisticated atmosphere.",
      image: "photo-1540575467063-178a50c2df87"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80")' }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div 
          ref={heroRef}
          className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h1 className="text-white text-5xl md:text-7xl font-serif mb-6 leading-tight">
            Every Detail, <span className="gold-underline text-primary">Perfectly Placed</span>
          </h1>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 px-4 max-w-7xl mx-auto space-y-24">
        {services.map((svc, idx) => (
          <div key={svc.id} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
            <div className="flex-1 w-full relative group rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={`https://images.unsplash.com/${svc.image}?w=800&q=80`} 
                alt={svc.title}
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            
            <div className="flex-1 space-y-6 px-4">
              <svc.icon className="w-12 h-12 text-primary" />
              <h2 className="text-4xl font-serif text-foreground">{svc.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {svc.desc}
              </p>
              <div className="pt-4">
                <Link href="/contact">
                  <Button size="lg" className="text-lg px-8 py-6">
                    Enquire Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Menu Teaser */}
      <section className="py-24 bg-muted px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Culinary Excellence</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
            Our catering team brings passion and flavor to every dish, creating menus that delight and satisfy.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Ugandan Traditional", desc: "Authentic local delicacies prepared with care." },
              { title: "Continental", desc: "Refined international dishes for a modern palate." },
              { title: "Desserts & Cakes", desc: "Custom wedding cakes and sweet treats." },
              { title: "Beverages & Bar", desc: "Curated drinks, cocktails, and premium service." }
            ].map((item, i) => (
              <div key={i} className="bg-card p-8 rounded-xl shadow-sm text-center">
                <h3 className="text-xl font-serif text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground mb-6">{item.desc}</p>
                <span className="text-primary text-sm tracking-widest uppercase cursor-pointer hover:text-foreground transition-colors">See Full Menu →</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
