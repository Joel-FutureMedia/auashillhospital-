import { Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";

import serviceNursing from "@/assets/service-nursing.jpg";
import serviceSubacute from "@/assets/service-subacute.jpg";
import serviceGP from "@/assets/service-gp.jpg";
import serviceClinic from "@/assets/service-clinic.jpg";
import serviceAmenities from "@/assets/service-amenities.jpg";

const services = [
  {
    title: "Frail Care & Nursing",
    description: "We provide 24/7 nursing care for residents, with flexible options for weekly, monthly, or permanent care tailored to individual needs. Our experienced nursing staff ensures that each resident receives personalized attention and compassionate care around the clock.",
    image: serviceNursing,
  },
  {
    title: "Sub-Acute Facility",
    description: "Our 20-bed sub-acute facility is designed for patients who need step-down care after hospitalization or short-term rehabilitation. We provide a supportive environment for recovery with access to medical professionals and therapeutic services.",
    image: serviceSubacute,
  },
  {
    title: "General Practitioner Services",
    description: "Our on-site doctors are available Monday to Friday for consultations, check-ups, and ongoing medical management. For emergencies, we provide on-call doctor support after hours and on weekends, ensuring continuous medical coverage.",
    image: serviceGP,
  },
  {
    title: "Clinic Services",
    description: "The clinic offers comprehensive primary healthcare services including vaccinations, blood tests, wound care, daily injections, and health monitoring. Our clinical team is equipped to handle various healthcare needs efficiently and professionally.",
    image: serviceClinic,
  },
  {
    title: "Resident Amenities",
    description: "We believe in holistic care that goes beyond medical needs. Our facility includes 3 nutritious meals and 5 beverages per day, comfortable accommodation, recreational activities, and a supportive community environment for all patients.",
    image: serviceAmenities,
  },
];

const specializations = [
  {
    title: "Rehabilitation Programmes",
    description: "We structure personalized rehabilitation programs to assist patients in their recovery process, helping them regain strength, mobility, and independence.",
  },
  {
    title: "Allied Health Support",
    description: "Our facility has integrated support from various medical professionals, including care workers, physiotherapists, and other allied health practitioners.",
  },
  {
    title: "Medical Support for Elderly",
    description: "The facility is specifically designed to support the elderly community within the Auas Hills Retirement Village, with specialized geriatric care protocols.",
  },
];

const Services = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+26461271350";
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
              Our Services
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              Comprehensive Healthcare Services
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              At Auas Hills Practice, we offer a full spectrum of healthcare services designed to meet the unique needs of our residents, from 24/7 nursing care to specialized rehabilitation programs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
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
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
              Our Specializations
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Expert Care in Every Aspect
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Beyond our core services, we specialize in targeted programs that address specific healthcare needs.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {specializations.map((spec, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow"
              >
                <div className="h-12 w-12 rounded-full bg-gold/20 flex items-center justify-center mb-6">
                  <span className="font-serif text-xl font-bold text-gold-dark">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {spec.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-grey-dark text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Need More Information About Our Services?
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Our team is ready to answer your questions and help you find the right care solution for your loved ones.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                onClick={handleCallNow}
                className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold text-base px-8 py-6"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 py-6"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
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

export default Services;
