import emailjs from "@emailjs/browser";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock, CheckCircle2, ImagePlus, X } from "lucide-react";
import Seo from "../components/Seo.tsx";
import GoogleRating from "@/components/GoogleRating";
import { compressImage } from "@/lib/compressImage";
import { CHECKATRADE_URL, GOOGLE_PROFILE_URL } from "@/lib/business";

// Vite inlines VITE_-prefixed vars into the bundle at build time, so these are public.
// That is expected for EmailJS — the account is protected by the allowed-domains list in
// the EmailJS dashboard, not by hiding the key. Never put a real secret behind VITE_.
const {
  VITE_EMAILJS_PUBLIC_KEY: PUBLIC_KEY,
  VITE_EMAILJS_SERVICE_ID: SERVICE_ID,
  VITE_EMAILJS_TEMPLATE_ID: TEMPLATE_ID,
} = import.meta.env;

const emailjsConfigured = Boolean(PUBLIC_KEY && SERVICE_ID && TEMPLATE_ID);

// Photo attachments need a paid EmailJS plan — see .env.example before switching this on.
const photoUploadEnabled = import.meta.env.VITE_ENABLE_PHOTO_UPLOAD === "true";
const MAX_PHOTOS = 3;

if (!emailjsConfigured) {
  // A missing env var yields undefined rather than an error, which would otherwise mean
  // the form silently stops delivering enquiries in production while working locally.
  console.error(
    "EmailJS environment variables are missing — the contact form cannot send messages. " +
      "Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID and VITE_EMAILJS_TEMPLATE_ID.",
  );
}

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().min(10, "Please enter a valid phone number").max(20),
  address: z.string().max(200).optional(),
  // Required so Stoyan can check coverage, but any format is accepted — a strict UK
  // pattern rejected real customers typing partial or unusual postcodes.
  postcode: z.string().trim().min(2, "Please enter your postcode").max(10, "Postcode is too long"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      postcode: "",
      message: "",
    },
  });

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    event.target.value = ""; // allow re-selecting the same file after removing it
    setPhotos((current) => {
      const next = [...current, ...selected];
      if (next.length > MAX_PHOTOS) {
        toast({ title: `You can attach up to ${MAX_PHOTOS} photos`, description: "Extra photos were not added." });
      }
      return next.slice(0, MAX_PHOTOS);
    });
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!emailjsConfigured) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "The contact form is unavailable right now. Please call us on 07586 366303.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const params: Record<string, string> = {
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        address: values.address?.trim() || "Not provided",
        postcode: values.postcode.trim().toUpperCase(),
        message: values.message,
        photo_count: String(photos.length),
      };

      if (photoUploadEnabled && photos.length > 0) {
        // Each becomes a Variable Attachment (photo_1..photo_3) in the EmailJS template.
        const encoded = await Promise.all(photos.map((photo) => compressImage(photo)));
        encoded.forEach((dataUrl, i) => {
          params[`photo_${i + 1}`] = dataUrl;
        });
      }

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });

      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });

      form.reset();
      setPhotos([]);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again later.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Contact Gutter Matter | Free Gutter Cleaning Estimates"
        description="Get a free, no-obligation gutter cleaning estimate in Tunbridge Wells. Call 07586 366303 or send us a message. 24-hour emergency callout available."
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Get in touch for your free, no-obligation estimate
            </p>
            <GoogleRating />
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="e.g. 07700 900123" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input autoComplete="street-address" placeholder="House number and street, town" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="postcode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Postcode *</FormLabel>
                        <FormControl>
                          <Input autoComplete="postal-code" placeholder="e.g. TN1 2RT" className="uppercase placeholder:normal-case sm:max-w-[200px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Please describe your guttering needs..."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {photoUploadEnabled && (
                    <div className="space-y-2">
                      <Label htmlFor="photos">Photos (optional)</Label>
                      <p className="text-sm text-muted-foreground">
                        Add up to {MAX_PHOTOS} photos of your gutters to help us give an accurate estimate.
                      </p>
                      <label
                        htmlFor="photos"
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed px-4 py-6 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <ImagePlus className="w-5 h-5" />
                        {photos.length < MAX_PHOTOS ? "Choose photos" : "Maximum photos added"}
                      </label>
                      <input
                        id="photos"
                        type="file"
                        accept="image/*"
                        multiple
                        className="sr-only"
                        disabled={photos.length >= MAX_PHOTOS}
                        onChange={handlePhotoChange}
                      />
                      {photos.length > 0 && (
                        <ul className="space-y-2">
                          {photos.map((photo, i) => (
                            <li key={`${photo.name}-${i}`} className="flex items-center justify-between rounded-md bg-secondary px-3 py-2 text-sm">
                              <span className="truncate mr-2">{photo.name}</span>
                              <button
                                type="button"
                                aria-label={`Remove ${photo.name}`}
                                className="text-muted-foreground hover:text-destructive"
                                onClick={() => setPhotos((current) => current.filter((_, idx) => idx !== i))}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
                <p className="text-muted-foreground mb-8">
                  We're here to help with all your guttering needs. Contact us today for your free estimate.
                </p>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start mb-4">
                    <Phone className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a href="tel:+447586366303" className="text-primary hover:underline">
                        07586 366303
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">24-hour emergency callout available</p>
                    </div>
                  </div>
                  <div className="flex items-start mb-4">
                    <Mail className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:info@guttermatter.com" className="text-primary hover:underline break-all">
                        info@guttermatter.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start mb-4">
                    <MapPin className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">Tunbridge Wells, Kent</p>
                      <p className="text-sm text-muted-foreground mt-1">Serving Kent and London</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Working Hours</h3>
                      <p className="text-muted-foreground">Monday - Saturday: 8:00 AM - 6:00 PM</p>
                      <p className="text-sm text-muted-foreground mt-1">Emergency services available 24/7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Free, no-obligation estimates</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Fully insured up to £5,000,000</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Checkatrade member since November 2022</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Kent Trading Standards Checked</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Before/after photos & full reports</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Read Our Reviews</h3>
                <p className="text-muted-foreground mb-4">
                  See what our customers say on Google and Checkatrade
                </p>
                <a
                  href={GOOGLE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold block mb-2"
                >
                  Visit Our Google Profile →
                </a>
                <a
                  href={CHECKATRADE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  Visit Our Checkatrade Profile →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Service Area</h2>
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <p className="text-lg font-semibold mb-2">Serving Tunbridge Wells, Kent &amp; London</p>
                <p className="text-muted-foreground">Contact us to check if we cover your area</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
