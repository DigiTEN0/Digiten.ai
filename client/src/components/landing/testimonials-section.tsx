import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    id: 1,
    name: "Mike Richardson",
    company: "Richardson Roofing Solutions",
    text: (
      <>
        <strong>FREE website?</strong> I thought it was BS. But they actually built everything, sent me a preview, and I only paid when I loved it. Got <strong>47 leads</strong> in the first month. <strong>Best ROI</strong> I've ever had.
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/selfie-handsome-guy-middle-aged-man-outdoor-home-garden-park-cheerful-guy-making-photo_100800-16216-e1761080604965.avif",
    initials: "MR",
  },
  {
    id: 2,
    name: "James Cooper",
    company: "Cooper's Commercial Roofing",
    text: (
      <>
        Quoted <strong>$8K elsewhere</strong> for a basic website. Digiten built me a <strong>BETTER one for FREE</strong> and I only pay $50/month for hosting. Absolutely wild. My phone <strong>hasn't stopped ringing.</strong>
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/MV5BNGE0ZGJiZmEtMTljOC00NGRkLThmZmEtYmEzMzgyYjdlMzliXkEyXkFqcGc@._V1_.jpg",
    initials: "JC",
  },
  {
    id: 3,
    name: "David Thompson",
    company: "Storm Damage Specialists Inc.",
    text: (
      <>
        <strong>Zero-risk guarantee is real.</strong> They built the site, I reviewed it, loved it, and went live. <strong>No upfront costs, no hidden fees.</strong> Just results. <strong>10/10</strong> would recommend to any roofing contractor.
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/2dba474900c2f7f0e101c9087548383c.jpg",
    initials: "DT",
  },
  {
    id: 4,
    name: "Robert Chen",
    company: "Residential Roofing Pros",
    text: (
      <>
        Website <strong>paid for itself in the first week.</strong> Three new customers from Google. Can't believe this is only $50/month when I'm making an extra <strong>$15K+ monthly</strong> from the leads.
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/pbpo63xzyf0b1-scaled.jpg",
    initials: "RC",
  },
  {
    id: 5,
    name: "Marcus Sullivan",
    company: "Elite Roof Repairs",
    text: (
      <>
        Hands down the <strong>easiest business decision</strong> I've made. <strong>No money down,</strong> professional design, and it's bringing in <strong>20+ qualified leads per month.</strong> This is a no-brainer for any roofer.
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/1687953726901-e1761081154564.jpeg",
    initials: "MS",
  },
  {
    id: 6,
    name: "Paul Anderson",
    company: "Anderson Family Roofing",
    text: (
      <>
        <strong>FREE website build</strong> saved me at least <strong>$6,000 upfront.</strong> The $50/month hosting is literally cheaper than my coffee budget. Already got <strong>12 new customers</strong> from the website.
      </>
    ),
    rating: 5,
    avatar: "http://www.digiten.nl/wp-content/uploads/2025/10/man-having-video-call-with-his-family_23-2149120895-e1761080679875.avif",
    initials: "PA",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/20 mb-2 sm:mb-4">
            <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-xs font-semibold text-accent">4.9/5.0 Average Rating</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold" data-testid="text-testimonials-headline">
            Roofing Contractors Just Like You
            <span className="block text-accent mt-2">Are Growing Their Business Daily</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-subheadline">
            Real roofing business owners sharing their experience with our FREE website builds
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="hover-elevate transition-all duration-300"
              data-testid={`card-testimonial-${testimonial.id}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1" data-testid={`stars-${testimonial.id}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-sm leading-relaxed" data-testid={`text-testimonial-quote-${testimonial.id}`}>
                  "{testimonial.text}"
                </p>
                
                <div className="pt-4 border-t border-border flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm" data-testid={`text-testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-testimonial-company-${testimonial.id}`}>
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 sm:mt-16 text-center space-y-3 sm:space-y-4">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">
            Over 100+ Roofing Companies Trust Digiten
          </p>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
            500+ Professional Websites Launched • $0 Upfront Cost • Average 30+ Leads/Month
          </p>
        </div>
      </div>
    </section>
  );
}
