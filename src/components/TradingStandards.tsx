import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { TRADING_STANDARDS_TRADER_ID } from "@/lib/business";
import BadgeImage from "/assets/trading-standards-checked.png";
import CertificateImage from "/assets/trading-standards-certificate.webp";

const BADGE_ALT = `Kent County Council Trading Standards Checked – Trader ID ${TRADING_STANDARDS_TRADER_ID}`;

/** The Kent County Council "Trading Standards Checked" logo. Size it with `className` (e.g. "h-24 w-auto"). */
export const TradingStandardsBadge = ({ className }: { className?: string }) => (
  <img
    src={BadgeImage}
    alt={BADGE_ALT}
    width={568}
    height={660}
    loading="lazy"
    decoding="async"
    className={cn("w-auto", className)}
  />
);

/** Certificate thumbnail that opens the full-size certificate in a dialog. */
export const AccreditationCertificate = ({ className }: { className?: string }) => {
  const [open, setOpen] = useState(false);
  const title = `Trading Standards Checked – Certificate of Accreditation (Trader ID ${TRADING_STANDARDS_TRADER_ID})`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${title}`}
        className={cn(
          "group block overflow-hidden rounded-lg border bg-background shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        <img
          src={CertificateImage}
          alt={title}
          width={2000}
          height={1441}
          loading="lazy"
          decoding="async"
          className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="block py-2 text-center text-sm font-medium text-primary">View certificate</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="text-lg font-semibold pr-6">{title}</DialogTitle>
          <img
            src={CertificateImage}
            alt={title}
            width={2000}
            height={1441}
            decoding="async"
            className="w-full h-auto rounded-md"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};
