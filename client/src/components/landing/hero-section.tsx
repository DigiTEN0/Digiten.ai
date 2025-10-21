import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Play } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900">
      <div
        className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))] dark:[mask-image:linear-gradient(0deg,black,rgba(0,0,0,0.5))]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <header className="absolute top-0 left-0 right-0 z-50 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <img
            src="https://www.digiten.nl/wp-content/uploads/2024/10/Digiten.svg"
            alt="Digiten"
            className="h-8"
            data-testid="img-logo-header"
          />
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent border-accent/20 shine-badge text-xs font-semibold">
              <Star
                className="w-3.5 h-3.5 fill-accent"
                data-testid="icon-badge"
              />
              <span data-testid="text-badge">
                Trusted by 100+ Roofing Companies
              </span>
            </Badge>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
              data-testid="text-hero-headline"
            >
              Get More Roofing Jobs With a{" "}
              <span className="text-accent">Professional Website</span>
            </h1>

            <p
              className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
              data-testid="text-hero-subheadline"
            >
              We build your entire website{" "}
              <span className="font-bold text-foreground">100% FREE.</span> You
              only pay $50/month for hosting. Don't love it? Pay nothing.
            </p>

            <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-3xl font-bold text-accent">$0</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Design Fee
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">$0</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Build Fee
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">$50</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Per Month
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="text-lg px-8 h-14 bg-accent hover:bg-accent/90 text-white shadow-xl hover:shadow-2xl transition-all shine-button group font-semibold"
                onClick={onGetStarted}
                data-testid="button-get-started"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent text-accent -ml-0.5 first:ml-0"
                    />
                  ))}
                </div>
                <span className="font-semibold text-foreground">4.9/5</span>
                <span className="text-muted-foreground">(100+ reviews)</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-medium">500+ Sites Launched</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-medium text-accent">No Credit Card</span>
            </div>
          </div>

          <div className="relative lg:block hidden">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800&h=1000&fit=crop"
                alt="Professional roofing work"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 space-y-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                      <Star className="w-6 h-6 text-white fill-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-xl">
                        47 New Leads
                      </div>
                      <div className="text-white/80 text-sm">
                        In First Month
                      </div>
                    </div>
                  </div>
                  <p className="text-white/90 text-sm italic">
                    "This website paid for itself in the first week. Best
                    investment I've made."
                  </p>
                  <p className="text-white/70 text-xs mt-2">
                    - Mike R., Richardson Roofing
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
