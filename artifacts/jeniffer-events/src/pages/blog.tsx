import { Link } from "wouter";

const POSTS = [
  {
    title: "10 Must-Have Wedding Decorations in Uganda",
    category: "Wedding Tips",
    date: "June 12, 2024",
    excerpt: "From magnificent floral arches to custom lighting setups, discover the key elements that transform a standard venue into a breathtaking dreamscape.",
    image: "photo-1519225421980-715cb0215aed"
  },
  {
    title: "How to Plan the Perfect Kwanjula Ceremony",
    category: "Ugandan Traditions",
    date: "May 28, 2024",
    excerpt: "Navigate the beautiful complexities of traditional introduction ceremonies. Learn how to blend cultural requirements with modern elegant decor.",
    image: "photo-1489493585363-d69421e0edd3"
  },
  {
    title: "Top Catering Trends for 2024 Events",
    category: "Catering",
    date: "May 15, 2024",
    excerpt: "Explore the latest culinary trends making waves in Kampala's event scene, from interactive food stations to fusion Ugandan-continental menus.",
    image: "photo-1414235077428-338989a2e8c0"
  },
  {
    title: "How to Choose Your Event Venue in Kampala",
    category: "Planning",
    date: "April 30, 2024",
    excerpt: "A comprehensive guide to selecting the right location for your event, considering factors like guest count, accessibility, and decoration potential.",
    image: "photo-1540575467063-178a50c2df87"
  },
  {
    title: "Beautiful Floral Arrangements on a Budget",
    category: "Wedding Tips",
    date: "April 18, 2024",
    excerpt: "You don't need an unlimited budget for stunning flowers. Learn how strategic choices and local sourcing can maximize your floral impact.",
    image: "photo-1511285560929-80b456fea0bc"
  },
  {
    title: "Corporate Event Planning: A Complete Guide",
    category: "Planning",
    date: "April 5, 2024",
    excerpt: "Step-by-step instructions for organizing professional corporate gatherings that impress clients and inspire your team.",
    image: "photo-1511578314322-379afb476865"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20 animate-in-up is-visible">
          <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6">Event Inspiration & Tips</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert advice, trends, and inspiration from Uganda's premier event specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {POSTS.map((post, i) => (
            <article key={i} className="group cursor-pointer flex flex-col animate-in-up is-visible" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                <img 
                  src={`https://images.unsplash.com/${post.image}?w=800&q=80`} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-primary font-medium tracking-wide uppercase text-sm">
                    {post.category}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {post.date}
                  </span>
                </div>
                <h2 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted-foreground mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <span className="text-primary font-medium tracking-widest uppercase text-sm inline-flex items-center gap-2">
                    Read More 
                    <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        
      </div>
    </div>
  );
}
