import { Phone, Heart, Users, Shield, Award, Target, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every resident with dignity, empathy, and genuine care, creating a nurturing environment.",
  },
  {
    icon: Shield,
    title: "Excellence",
    description: "We maintain the highest standards in healthcare, continuously improving our services and practices.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We foster a supportive community where residents, families, and staff work together.",
  },
  {
    icon: Target,
    title: "Integrity",
    description: "We operate with honesty and transparency in all our interactions and care decisions.",
  },
];

const milestones = [
  { year: "2014", title: "Established", description: "Auas Hills Practice was founded as part of Khomas Medical Centre." },
  { year: "2016", title: "Expansion", description: "Opened our 20-bed sub-acute care facility to meet growing demand." },
  { year: "2020", title: "Enhanced Services", description: "Introduced comprehensive rehabilitation programs with allied health support." },
  { year: "2024", title: "A Decade of Care", description: "Celebrating 10 years of dedicated service to the Windhoek community." },
];

const About = () => {
  const handleCallNow = () => {
    window.location.href = "tel:+26461271350";
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
                About Us
              </span>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                A Legacy of Compassionate Care
              </h1>
              <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
                Since 2014, Auas Hills Practice has been a trusted name in healthcare, providing specialized frail care and nursing services in the heart of Windhoek, Namibia.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-elevated">
                <img
                  src={heroSlide1}
                  alt="Auas Hills Practice facility"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-elevated">
                <img
                  src={heroSlide2}
                  alt="Caring for patients at Auas Hills Practice"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Operated by Khomas Medical Centre
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Auas Hills Practice is a medical facility located within the serene Auas Hills Retirement Village in Windhoek, Namibia. Operated by Khomas Medical Centre, we specialize in providing sub-acute and 24/7 frail care services that cater to the unique needs of our elderly community.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our facility offers comprehensive care including nursing services with doctors available on-site Monday to Friday. We provide accommodation with nutritious meals and round-the-clock nursing support, structured rehabilitation programs, and integrated allied health services.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Located on Montreux Street in Auas View, our center is designed to support the elderly community, offering frail care, sub-acute care, and general medical practice in a comfortable, dignified environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              The Principles That Guide Us
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Our core values shape everything we do, from patient care to community engagement.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-all hover:-translate-y-1 text-center"
              >
                <div className="h-16 w-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-6">
                  <value.icon className="h-8 w-8 text-gold-dark" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold-dark rounded-full text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              A Decade of Dedicated Service
            </h2>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"}`}>
                  <div className="bg-card p-6 rounded-xl shadow-card inline-block">
                    <p className="font-serif text-2xl font-bold text-gold-dark mb-1">
                      {milestone.year}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1/2 border-4 border-background" />
                <div className="md:hidden pl-8">
                  <div className="bg-card p-6 rounded-xl shadow-card">
                    <p className="font-serif text-2xl font-bold text-gold-dark mb-1">
                      {milestone.year}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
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
              Join Our Community of Care
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Experience the difference of personalized, compassionate healthcare at Auas Hills Practice.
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
                  Get in Touch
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

export default About;
