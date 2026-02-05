import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";

interface Slide {
  image: string;
  headline: string;
  subtext: string;
}

const slides: Slide[] = [
  {
    image: heroSlide1,
    headline: "Compassionate Care in the Heart of Windhoek",
    subtext: "Auas Hills Practice offers specialized frail care and 24/7 nursing services, providing comfort and dignity for your loved ones in Auas Hills Retirement Village.",
  },
  {
    image: heroSlide2,
    headline: "24/7 Professional Nursing Care",
    subtext: "Experience dedicated healthcare with on-site doctors available Monday to Friday, and comprehensive nursing care available around the clock.",
  },
  {
    image: heroSlide3,
    headline: "Rehabilitation & Recovery Programs",
    subtext: "Our 20-bed sub-acute facility provides expert rehabilitation services, helping patients recover with personalized care and allied health support.",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleCallNow = () => {
    window.location.href = "tel:+26461271350";
  };

  return (
    <section
      className="relative h-[85vh] min-h-[600px] w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero image slider"
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={index !== currentSlide}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.headline}
              className="h-full w-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-grey-dark/80 via-grey-dark/60 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-20 flex h-full items-center">
            <div className="container mx-auto px-6 lg:px-12">
              <div className="max-w-2xl">
                <h1
                  className={`font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl ${
                    index === currentSlide ? "animate-slide-up" : ""
                  }`}
                  style={{ animationDelay: "0.2s" }}
                >
                  {slide.headline}
                </h1>
                <p
                  className={`mt-6 text-lg leading-relaxed text-primary-foreground/90 md:text-xl ${
                    index === currentSlide ? "animate-slide-up" : ""
                  }`}
                  style={{ animationDelay: "0.4s" }}
                >
                  {slide.subtext}
                </p>
                <div
                  className={`mt-8 flex flex-wrap gap-4 ${
                    index === currentSlide ? "animate-slide-up" : ""
                  }`}
                  style={{ animationDelay: "0.6s" }}
                >
                  <Button
                    size="lg"
                    onClick={handleCallNow}
                    className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold text-base px-8 py-6 shadow-elevated"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 py-6"
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Our Services
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-primary-foreground/20 p-3 text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-gold md:left-8"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-30 -translate-y-1/2 rounded-full bg-primary-foreground/20 p-3 text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-gold md:right-8"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 w-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold ${
              index === currentSlide
                ? "w-10 bg-gold"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : "false"}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
