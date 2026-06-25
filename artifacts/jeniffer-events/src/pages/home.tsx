import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Heart, Utensils, Users, Music, Quote } from "lucide-react";

export default function Home() {
  const [servicesRef, servicesVisible] = useIntersectionObserver();
  const [galleryRef, galleryVisible] = useIntersectionObserver();
  const [testimonialsRef, testimonialsVisible] = useIntersectionObserver();
  const [statsRef, statsVisible] = useIntersectionObserver();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=80")' }}
        >
          <div className="absolute inset-0 bg-black/35" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <h1 className="text-white text-5xl md:text-7xl font-serif mb-6 leading-tight animate-in-up is-visible">
            Where Love Blooms Into <span className="gold-underline text-primary">Legacy</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-sans mb-10 max-w-2xl mx-auto animate-in-up is-visible" style={{ transitionDelay: '0.2s' }}>
            Uganda's premier decoration & catering company — crafting unforgettable moments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in-up is-visible" style={{ transitionDelay: '0.4s' }}>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto">
                Book Your Event
              </Button>
            </Link>
            <Link href="/gallery">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 text-white border-white hover:bg-white/10 w-full sm:w-auto">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section 
        ref={servicesRef}
        className={`py-24 px-4 bg-muted transition-all duration-1000 ${servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Wedding Decoration", desc: "Bespoke floral & spatial design" },
              { icon: Utensils, title: "Catering", desc: "Fine Ugandan & continental cuisine" },
              { icon: Users, title: "Kwanjula", desc: "Elegant traditional ceremonies" },
              { icon: Music, title: "Parties", desc: "Birthdays & private celebrations" }
            ].map((service, i) => (
              <div key={i} className="bg-card p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                <service.icon className="w-12 h-12 mx-auto text-primary mb-6" />
                <h3 className="text-xl font-serif mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section 
        ref={galleryRef}
        className={`py-24 px-4 bg-background transition-all duration-1000 ${galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-foreground">Our Work Speaks</h2>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mb-12">
            {[
              "photo-1519225421980-715cb0215aed",
              "photo-1532712938310-34cb3982ef88",
              "photo-1489493585363-d69421e0edd3",
              "photo-1511285560929-80b456fea0bc",
              "photo-1414235077428-338989a2e8c0",
              "photo-1540575467063-178a50c2df87"
            ].map((id, i) => (
              <div key={i} className="break-inside-avoid relative overflow-hidden rounded-xl group">
                <img 
                  src={`https://images.unsplash.com/${id}?w=600&q=80`} 
                  alt="Event decoration" 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          <Link href="/gallery">
            <Button size="lg" variant="default" className="px-12 py-6 text-lg">
              View Full Gallery
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section 
        ref={testimonialsRef}
        className={`py-24 px-4 bg-muted transition-all duration-1000 ${testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center text-foreground">Words From Our Clients</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Jeniffer Events transformed our venue into something out of a movie. Every detail was perfect.", author: "Sarah & Daniel", event: "Wedding, Kampala" },
              { text: "The catering was exquisite and the traditional decor respected our culture while feeling incredibly luxurious.", author: "Mama Fatuma", event: "Kwanjula, Wakiso" },
              { text: "Professional, punctual, and delivered far beyond our expectations for our annual gala.", author: "Pearl Hotels Ltd", event: "Corporate Event, Entebbe" }
            ].map((quote, i) => (
              <div key={i} className="bg-card p-10 rounded-2xl shadow-sm relative">
                <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6" />
                <p className="text-foreground text-lg mb-8 leading-relaxed relative z-10 font-serif italic">"{quote.text}"</p>
                <div>
                  <p className="font-semibold text-foreground tracking-wide">{quote.author}</p>
                  <p className="text-sm text-muted-foreground mt-1">{quote.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section 
        ref={statsRef}
        className={`py-20 px-4 bg-primary transition-all duration-1000 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { num: "500+", label: "Events" },
            { num: "300+", label: "Weddings" },
            { num: "8", label: "Years" },
            { num: "100%", label: "Satisfaction" }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-5xl md:text-6xl font-serif text-white mb-2">{stat.num}</p>
              <p className="text-white/90 tracking-wider uppercase text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
