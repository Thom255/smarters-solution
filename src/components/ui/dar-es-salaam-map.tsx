import { ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function DarEsSalaamMap() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Dar es Salaam, Tanzania",
  )}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-gold-500" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy-950">
            Find Us on Map
          </h4>
        </div>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-brand-600 hover:text-brand-700"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="size-3" />
        </a>
      </div>

      {/* Stylized Dar es Salaam Map Graphic */}
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-[#E5ECF4]">
        <svg
          viewBox="0 0 630 270"
          className="h-full w-full object-cover"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ocean Water (Indian Ocean East Coast of Dar) */}
          <rect width="630" height="270" fill="#E2EDF8" />
          {/* Coastline & Land Mass */}
          <path
            d="M0 0 H410 Q430 40 400 90 T380 160 Q420 200 460 210 T490 270 H0 Z"
            fill="#F4F6F9"
          />
          {/* Msasani Bay & Harbor waters */}
          <path
            d="M410 0 Q450 30 480 60 Q450 90 400 90 Q430 40 410 0 Z"
            fill="#D5E6F7"
          />
          <path
            d="M380 160 Q420 180 430 190 Q390 200 375 220 Q360 200 380 160 Z"
            fill="#D5E6F7"
          />

          {/* Urban Road Network Grid */}
          <path
            d="M50 0 L150 270 M180 0 L260 270 M300 0 L360 270 M0 70 L400 70 M0 140 L380 140 M0 210 L450 210"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeDasharray="4 2"
            opacity="0.6"
          />
          {/* Major Highways (Ali Hassan Mwinyi Rd, Bagamoyo Rd, Nyerere Rd) */}
          <path
            d="M100 0 Q180 80 280 130 T420 220"
            stroke="#FDE68A"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M100 0 Q180 80 280 130 T420 220"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M0 120 Q180 130 330 160 L460 210"
            stroke="#93C5FD"
            strokeWidth="4"
          />

          {/* District Labels */}
          <text x="180" y="50" fill="#94A3B8" fontSize="11" fontWeight="600" fontFamily="sans-serif">Kinondoni</text>
          <text x="310" y="80" fill="#94A3B8" fontSize="11" fontWeight="600" fontFamily="sans-serif">Msasani</text>
          <text x="140" y="190" fill="#94A3B8" fontSize="11" fontWeight="600" fontFamily="sans-serif">Ilala</text>
          <text x="470" y="120" fill="#60A5FA" fontSize="12" fontWeight="700" fontFamily="sans-serif">Indian Ocean</text>

          {/* Location Pin of Smarters Solution (Dar es Salaam Hub) */}
          <g transform="translate(300, 115)">
            {/* Ripple pulse animation ring */}
            <circle cx="0" cy="0" r="22" fill="#F59E0B" opacity="0.2" />
            <circle cx="0" cy="0" r="14" fill="#2563EB" opacity="0.3" />
            {/* Pin head */}
            <path
              d="M0 -24 C-10 -24, -16 -18, -16 -8 C-16 6, 0 16, 0 16 C0 16, 16 6, 16 -8 C16 -18, 10 -24, 0 -24 Z"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <circle cx="0" cy="-9" r="5" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Pin Overlay Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3 py-1.5 shadow-md backdrop-blur">
          <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <p className="text-xs font-bold text-navy-950">Smarters Solution HQ</p>
            <p className="text-[0.625rem] text-slate-500">Dar es Salaam, Tanzania</p>
          </div>
        </div>
      </div>
    </div>
  );
}
