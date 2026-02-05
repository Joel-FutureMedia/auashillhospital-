import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+264 61 271 350", "+264 61 271 351"],
    action: "tel:+26461271350",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@auashillhospital.com.na"],
    action: "mailto:info@auashillhospital.com.na",
  },
  {
    icon: MapPin,
    title: "Location",
    details: ["Montreux Street", "Auas View, Windhoek", "Namibia"],
    action: null,
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["24/7 Care Available", "GP: Mon-Fri On-site", "Weekends: On-call"],
    action: null,
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setIsSubmitting(false);
  };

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
              Contact Us
            </span>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              We're Here to Help
            </h1>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              Have questions about our services? Need to schedule a visit? Our team is ready to assist you with all your inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 -mt-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-xl shadow-card hover:shadow-elevated transition-shadow"
              >
                <div className="h-12 w-12 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <info.icon className="h-6 w-6 text-gold-dark" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, i) =>
                    info.action ? (
                      <a
                        key={i}
                        href={info.action}
                        className="block text-muted-foreground hover:text-gold transition-colors"
                      >
                        {detail}
                      </a>
                    ) : (
                      <p key={i} className="text-muted-foreground">
                        {detail}
                      </p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl mb-6">
                Send Us a Message
              </h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="bg-card"
                    />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+264..."
                      className="bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                      className="bg-card"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    required
                    className="bg-card resize-none"
                  />
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold px-8"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCallNow}
                    className="font-semibold"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Instead
                  </Button>
                </div>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl mb-6">
                Find Us
              </h2>
              <p className="text-muted-foreground mb-8">
                Visit us at Auas Hills Retirement Village in Windhoek, Namibia.
              </p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-card bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.7!2d17.08!3d-22.62!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAuas%20Hills%2C%20Windhoek!5e0!3m2!1sen!2sna!4v1600000000000!5m2!1sen!2sna"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Auas Hills Practice Location"
                />
              </div>
              <div className="mt-6 p-6 bg-card rounded-xl shadow-soft">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  Visiting Hours
                </h3>
                <p className="text-muted-foreground">
                  Our facility welcomes visitors daily. For the safety and comfort of our residents, we recommend scheduling visits in advance. Please contact us for current visiting guidelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gold">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                Need Immediate Assistance?
              </h2>
              <p className="mt-2 text-foreground/80">
                Our team is available around the clock for emergencies.
              </p>
            </div>
            <Button
              size="lg"
              onClick={handleCallNow}
              className="bg-grey-dark text-primary-foreground hover:bg-grey-dark/90 font-semibold text-base px-8 py-6"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call +264 61 271 350
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
