import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { coverAlt, galleryProjects } from "@/content";
import Seo from "../components/Seo.tsx";

const Gallery = () => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const activeItem = galleryProjects.find((item) => item.slug === selectedSlug);
  const activeImages = activeItem?.photos ?? [];

  return (
      <div className="min-h-screen pt-20">
        <Seo
          title="Our Guttering Work | Before & After Photos, Tunbridge Wells"
          description="Before and after photos of gutter cleaning, repairs and fascia work across Tunbridge Wells and Kent, documented with our SkyJac inspection camera system."
        />
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work Gallery</h1>
              <p className="text-xl text-muted-foreground">
                See the quality of our work through our before and after photos. Every job includes detailed documentation and photography.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid — projects come from content/gallery/, newest first */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-9xl mx-auto">
              {galleryProjects.map((item) => (
                  <Card
                      key={item.slug}
                      className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300"
                      onClick={() => setSelectedSlug(item.slug)}
                  >
                    <div className="relative">
                      <img
                          src={item.cover}
                          alt={coverAlt(item)}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.location}</p>
                      </div>
                    </div>
                  </Card>
              ))}

            </div>
          </div>
        </section>

        {/* Lightbox Dialog */}
        <Dialog open={activeItem !== undefined} onOpenChange={() => setSelectedSlug(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
            {activeItem && (
                <div className="space-y-4">
                  <DialogTitle className="text-2xl font-bold">
                    {activeItem.title}
                  </DialogTitle>
                  {activeItem.description && (
                    <DialogDescription className="text-base">{activeItem.description}</DialogDescription>
                  )}
                  <div className="grid md:grid-cols-2 gap-4">
                    {/*
                      Derived rather than hand-written: these images only enter the DOM
                      after a click, so they are invisible to crawlers and the value here is
                      accessibility. Position ("photo 3 of 58") is what a screen-reader user
                      actually needs while moving through the lightbox.
                    */}
                    {activeImages.map((src, idx) => (
                        <img
                            key={src}
                            src={src}
                            alt={`${activeItem.title} in ${activeItem.location} — photo ${idx + 1} of ${activeImages.length}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full rounded-lg"
                        />
                    ))}
                  </div>
                </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Note Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4">Professional Documentation</h2>
              <p className="text-muted-foreground mb-6">
                Every single job we complete includes comprehensive before and after photography, along with a detailed report. This ensures complete transparency and gives you peace of mind that the work has been completed to the highest standard.
              </p>
              <p className="text-muted-foreground">
                Our SkyJac inspection camera system allows us to provide detailed visual evidence of internal gutter conditions, particularly useful for properties up to 4 storeys high.
              </p>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Gallery;
