import { Link } from "react-router-dom";
import AreaList from "@/components/AreaList";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { phoneHref, settings } from "@/content";

/** /areas: every area we cover. The list itself comes from content/areas, the same as the chips elsewhere. */
const Areas = () => (
  <div className="min-h-screen pt-20">
    <Seo
      title="Areas We Cover | Gutter Cleaning in Tunbridge Wells & Kent"
      description="Gutter cleaning, repairs and fascia work across Tunbridge Wells, Tonbridge, Crowborough and Kent. Find your town and book a free estimate."
    />

    <section className="bg-gradient-to-br from-primary/10 via-background to-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 break-words">Areas We Cover</h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            We are based in Tunbridge Wells and work across Kent. Find your town below. Towns with their own page
            link through to it.
          </p>
        </div>
      </div>
    </section>

    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <AreaList />
      </div>
    </section>

    <section className="py-16 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">Not sure we cover your town?</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Call us or send a message and we will confirm, free of charge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">Request free estimate</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={phoneHref}>Call us today</a>
            </Button>
          </div>
          <p className="mt-6 text-muted-foreground">
            <a href={phoneHref} className="hover:underline">{settings.phone}</a>
          </p>
        </div>
      </div>
    </section>
  </div>
);

export default Areas;
