import Image from "next/image";

const DESKTOP_ITEMS = [
  { id: 1, type: "logo", src: "/images/meia_logo1.1.jpg", alt: "Logo Superior Esquerda" },
  { id: 2, type: "logo", src: "/images/meia_logo2.1.jpg", alt: "Logo Superior Direita" },
  { id: 3, type: "office", src: "/images/escritorio1.jpg", alt: "Escritório Vista 1" },
  { id: 4, type: "office", src: "/images/escritorio2.jpg", alt: "Escritório Vista 2" },
  { id: 5, type: "logo", src: "/images/meia_logo1.2.jpg", alt: "Logo Inferior Esquerda" },
  { id: 6, type: "logo", src: "/images/meia_logo2.2.jpg", alt: "Logo Inferior Direita" },
  { id: 7, type: "office", src: "/images/escritorio3.jpg", alt: "Escritório Vista 3" },
  { id: 8, type: "office", src: "/images/escritorio4.jpg", alt: "Escritório Vista 4" },
];

const MOBILE_ITEMS = [
  { id: 1, type: "logo", src: "/images/meia_logo1.jpg", alt: "Logo Esquerda" },
  { id: 2, type: "logo", src: "/images/meia_logo2.jpg", alt: "Logo Direita" },
];

export default function PuzzleHero() {
  return (
    <section className="relative w-full min-h-[60vh] md:min-h-[75vh] bg-gradient-to-b from-white to-neutral-50 flex items-start justify-center overflow-visible pt-6 md:pt-10 pb-20 px-6">
      {/* Background Decorative Element - Premium Glow */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[120px]" />
      </div>

      {/* Desktop Grid (8 items) - Premium Refinement */}
      <div className="hidden md:grid grid-cols-4 gap-[0.05rem] max-w-7xl w-full aspect-[2/1] relative z-10">
        {DESKTOP_ITEMS.map((item, index) => (
          <div
            key={item.id}
            style={{ animationDelay: `${index * 60}ms` }}
            className="group relative animate-puzzle-tile hover:-translate-y-1 transition-transform duration-300"
          >
            {/* Glass Card Container - Clean Style */}
            <div className="relative w-full h-full p-[0.025rem] rounded-[1rem] bg-white border border-white/60 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(4,120,87,0.15)] transition-all duration-500 overflow-hidden">
              <div className="relative w-full h-full rounded-[0.95rem] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 ease-out"
                  sizes="(max-width: 1280px) 25vw, 320px"
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
                {/* Premium Shine Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Grid (2 items) - Premium Refinement */}
      <div className="grid md:hidden grid-cols-2 gap-[0.25rem] w-full aspect-square relative z-10">
        {MOBILE_ITEMS.map((item, index) => (
          <div
            key={item.id}
            style={{ animationDelay: `${index * 80}ms` }}
            className="p-[0.1rem] rounded-[1rem] bg-white border border-white/50 shadow-lg animate-puzzle-tile"
          >
            <div className="relative w-full h-full rounded-[0.90rem] overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="50vw"
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Overlay Title - Ultra Premium Card */}
      <div className="absolute bottom-[-3rem] md:bottom-[-5rem] z-30 flex flex-col items-center animate-hero-card">
        <div className="bg-white/90 backdrop-blur-xl text-secondary px-12 md:px-20 py-8 md:py-10 shadow-[0_30px_60px_rgba(30,58,138,0.15)] text-center border-t-4 border-primary rounded-2xl border-b border-white/50">
          <h1 className="text-3xl md:text-6xl font-extralight tracking-[0.2em] md:tracking-[0.3em] uppercase leading-none">
            Joel Lima <span className="font-bold text-secondary">Advocacia</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-6 opacity-80" />
          <p className="text-[10px] md:text-xs tracking-[0.3em] font-bold text-gray-500 uppercase flex items-center justify-center gap-4">
            Direito Civil <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Direito
            Previdenciário
          </p>
        </div>
      </div>
    </section>
  );
}
