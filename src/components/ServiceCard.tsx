import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Set when the service has a page: the whole card becomes a link to it. */
  href?: string;
}

const cardClass = "h-full transition-all duration-300";

const ServiceCard = ({ icon: Icon, title, description, href }: ServiceCardProps) => {
  const content = (
    <>
      <CardHeader>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-1">
        <CardDescription className="text-base">{description}</CardDescription>
        {href && (
          <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
            Learn more
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        )}
      </CardContent>
    </>
  );

  if (!href) {
    return <Card className={`hover:shadow-lg ${cardClass}`}>{content}</Card>;
  }

  // A linked card: the whole box is one link, lifts on hover and shows where it goes.
  const linkClass = "group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const linkedCard = (
    <Card className={`h-full border-primary/30 hover:-translate-y-1 hover:border-primary hover:shadow-xl ${cardClass}`}>
      {content}
    </Card>
  );

  // Links to another address (https://... or mailto:) open as plain links; pages on this site use the router.
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={linkClass} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {linkedCard}
      </a>
    );
  }
  return (
    <Link to={href} className={linkClass}>
      {linkedCard}
    </Link>
  );
};

export default ServiceCard;
