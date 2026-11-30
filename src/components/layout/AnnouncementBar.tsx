import Link from "next/link";
import { Sparkles } from "lucide-react";
import { salonConfig } from "../../lib/config";

const AnnouncementBar = () => {
  return (
    <div className="bg-chocolate text-ivory text-xs sm:text-sm py-2 px-4 border-b border-champagne/20">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <Sparkles size={14} className="text-champagne shrink-0 hidden sm:inline" />
        <p className="tracking-wide">
          {salonConfig.announcement}{" "}
          <Link
            href="/bridal"
            className="underline underline-offset-4 text-champagne hover:text-blush transition ml-1 font-medium"
          >
            Explore Bridal Packages
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBar;
