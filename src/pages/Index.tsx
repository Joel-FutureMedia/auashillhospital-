import { Phone, Heart, Users, Clock, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";

import serviceNursing from "@/assets/service-nursing.jpg";
import serviceSubacute from "@/assets/service-subacute.jpg";
import serviceGP from "@/assets/service-gp.jpg";
import serviceClinic from "@/assets/service-clinic.jpg";
import serviceAmenities from "@/assets/service-amenities.jpg";

const services = [
  {
    title: "Frail Care & Nursing",
    description: "We provide 24/7 nursing care for residents, with flexible options for weekly, monthly, or permanent care tailored to your needs.",
    image: serviceNursing,
  },
  {
    title: "Sub-Acute Facility",
    description: "Our 20-bed sub-acute facility supports patients needing step-down care or short-term rehabilitation with expert medical attention.",
    image: serviceSubacute,
  },
  {
    title: "GP Services",
    description: "On-site doctors available Monday to Friday, with on-call support for emergencies after hours and on weekends.",
    image: serviceGP,
  },
  {
    title: "Clinic Services",
    description: "Primary healthcare services including vaccinations, blood tests, wound care, and daily injections in a professional setting.",
    image: serviceClinic,
  },
  {
    title: "Resident Amenities",
    description: "Comfortable living with 3 nutritious meals and 5 beverages per day, ensuring patients receive holistic care.",
    image: serviceAmenities,
  },
];

const features = [
  {
    icon: Clock,
    title: "24/7 Care",
    description: "Round-the-clock nursing support for peace of mind.",
  },
  {
    icon: Heart,
    title: "Compassionate Staff",
    description: "Dedicated professionals who truly care for your loved ones.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Allied health professionals and experienced care workers.",
  },
  {
    icon: Shield,
    title: "Trusted Since 2014",
    description: "A decade of excellence in elderly care in Windhoek.",
  },
];

const Index = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+26461271350";
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <HeroSlider />

      {/* Features Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-soft hover:shadow-card transition-shadow"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/20">
                  <feature.icon className="h-6 w-6 text-gold-dark" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
                About Auas Hills Practice
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Caring for Your Loved Ones Since 2014
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Operated by Khomas Medical Centre, Auas Hills Practice is a medical facility nestled within the peaceful Auas Hills Retirement Village in Windhoek, Namibia.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We specialize in sub-acute and 24/7 frail care services, offering comprehensive nursing care with doctors available on-site Monday to Friday. Our facility provides accommodation with meals and round-the-clock nursing, structured rehabilitation programs, and integrated support from various medical professionals.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/about">
                  <Button className="bg-primary hover:bg-primary/90 font-semibold px-6">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={handleCallNow}
                  className="border-primary font-semibold"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-elevated">
                <img
                  src={serviceNursing}
                  alt="Compassionate care at Auas Hills Practice"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold p-6 rounded-xl shadow-card max-w-[200px] hidden md:block">
                <p className="font-serif text-3xl font-bold text-foreground">10+</p>
                <p className="text-foreground/80 text-sm">Years of Excellence in Care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
              Our Services
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Comprehensive Healthcare Services
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              From 24/7 nursing care to specialized rehabilitation programs, we offer a full range of services to support the health and wellbeing of our residents.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                image={service.image}
                index={index}
              />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services">
              <Button className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold px-8 py-6 text-base">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-grey-dark text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Ready to Provide the Best Care for Your Loved Ones?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Contact us today to learn more about our services and how we can support your family with compassionate, professional healthcare.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                onClick={handleCallNow}
                className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold text-base px-8 py-6"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call +264 61 271 350
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 py-6"
                >
                  Send Us a Message
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
