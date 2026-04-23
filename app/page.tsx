"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { siteContent } from "@/lib/siteContent";
import { 
  Wifi, 
  Users, 
  Coffee, 
  Briefcase, 
  VideoIcon, 
  Armchair,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
} from "lucide-react";

const iconMap = {
  desk: Armchair,
  office: Briefcase,
  meeting: VideoIcon,
  wifi: Wifi,
  food: Coffee,
  community: Users,
};

export default function Home() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");
    
    const mailtoLink = `mailto:${siteContent.email}?subject=Workspace Inquiry from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-900 to-blue-700">
              <span className="text-lg font-bold text-white">M</span>
            </div>
            <span className="text-xl font-bold text-blue-900">{siteContent.businessName}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              About
            </a>
            <a href="#process" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              How It Works
            </a>
            <a href="#testimonials" className="text-sm font-medium text-gray-700 hover:text-blue-900 transition-colors">
              Testimonials
            </a>
            <a href="#contact">
              <Button className="bg-blue-900 hover:bg-blue-800">Book a Tour</Button>
            </a>
          </nav>
          <a href="#contact" className="md:hidden">
            <Button size="sm" className="bg-blue-900 hover:bg-blue-800">Contact</Button>
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-blue-900 hover:bg-blue-800 text-white w-fit">
                    {siteContent.location}
                  </Badge>
                  <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                    {siteContent.hero.title}
                  </h1>
                  <p className="text-lg text-gray-600 md:text-xl max-w-2xl">
                    {siteContent.hero.subtitle}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#contact">
                    <Button size="lg" className="bg-blue-900 hover:bg-blue-800 w-full sm:w-auto">
                      {siteContent.hero.primaryCTA}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <a href="#services">
                    <Button size="lg" variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 w-full sm:w-auto">
                      {siteContent.hero.secondaryCTA}
                    </Button>
                  </a>
                </div>
              </div>
              <div className="relative lg:order-last">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src={siteContent.hero.image}
                    alt="MonstarHub Co-working Space"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-2xl bg-blue-900/10 hidden lg:block" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                {siteContent.services.heading}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {siteContent.services.subheading}
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {siteContent.services.items.map((service, index) => {
                const Icon = iconMap[service.icon as keyof typeof iconMap];
                return (
                  <Card key={index} className="border-2 hover:border-blue-900 transition-colors">
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-900">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src={siteContent.about.image}
                    alt="About MonstarHub"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-8 order-1 lg:order-2">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                    {siteContent.about.heading}
                  </h2>
                  <p className="text-lg text-gray-600">
                    {siteContent.about.subheading}
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    {siteContent.about.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {siteContent.about.stats.map((stat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="text-3xl md:text-4xl font-bold text-blue-900">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                {siteContent.process.heading}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {siteContent.process.subheading}
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {siteContent.process.steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-900 text-white font-bold text-xl flex-shrink-0">
                        {step.number}
                      </div>
                      {index < siteContent.process.steps.length - 1 && (
                        <ArrowRight className="hidden lg:block absolute left-20 top-6 h-6 w-6 text-blue-900/30" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-32 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {siteContent.testimonials.heading}
              </h2>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                {siteContent.testimonials.subheading}
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {siteContent.testimonials.items.map((testimonial, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition-colors">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-white leading-relaxed">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-4 pt-4">
                        <div className="relative h-12 w-12 overflow-hidden rounded-full">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.author}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-semibold text-white">{testimonial.author}</div>
                          <div className="text-sm text-blue-100">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                  {siteContent.cta.heading}
                </h2>
                <p className="text-lg text-gray-600">
                  {siteContent.cta.subheading}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact">
                  <Button size="lg" className="bg-blue-900 hover:bg-blue-800 w-full sm:w-auto">
                    {siteContent.cta.primaryButton}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <a href={`mailto:${siteContent.email}`}>
                  <Button size="lg" variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-50 w-full sm:w-auto">
                    {siteContent.cta.secondaryButton}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    {siteContent.contact.heading}
                  </h2>
                  <p className="text-lg text-gray-600">
                    {siteContent.contact.subheading}
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900/10">
                      <MapPin className="h-5 w-5 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Location</div>
                      <div className="text-gray-600">{siteContent.contact.info.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900/10">
                      <Mail className="h-5 w-5 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <a href={`mailto:${siteContent.contact.info.email}`} className="text-blue-900 hover:underline">
                        {siteContent.contact.info.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900/10">
                      <Clock className="h-5 w-5 text-blue-900" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Hours</div>
                      <div className="text-gray-600">{siteContent.contact.info.hours}</div>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="border-2">
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Input
                        name="name"
                        placeholder={siteContent.contact.form.namePlaceholder}
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Input
                        name="email"
                        type="email"
                        placeholder={siteContent.contact.form.emailPlaceholder}
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Input
                        name="phone"
                        type="tel"
                        placeholder={siteContent.contact.form.phonePlaceholder}
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Textarea
                        name="message"
                        placeholder={siteContent.contact.form.messagePlaceholder}
                        required
                        className="min-h-32"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800 h-12">
                      {siteContent.contact.form.submitButton}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4 lg:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-900 to-blue-700">
                  <span className="text-lg font-bold text-white">M</span>
                </div>
                <span className="text-xl font-bold text-blue-900">{siteContent.businessName}</span>
              </div>
              <p className="text-gray-600 max-w-md">
                {siteContent.footer.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{siteContent.location}</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {siteContent.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-600 hover:text-blue-900 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
              <ul className="space-y-3">
                {siteContent.footer.social.map((social, index) => (
                  <li key={index}>
                    <a href={social.href} className="text-gray-600 hover:text-blue-900 transition-colors">
                      {social.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="text-center text-sm text-gray-600">
            {siteContent.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
