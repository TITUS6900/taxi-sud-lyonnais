"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants";

const NAV_ITEMS = [
  { key: "home", label: "Accueil", href: "/", icon: Home, type: "internal" },
  { key: "destinations", label: "Destinations", href: "/destinations", icon: MapPin, type: "internal" },
  { key: "whatsapp", label: "WhatsApp", href: SITE.whatsappUrl, icon: MessageCircle, type: "whatsapp" },
  { key: "appeler", label: "Appeler", href: SITE.telUrl, icon: Phone, type: "phone" },
] as const;

export default function BottomBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const isInternal = item.type === "internal";
          const isActive =
            isInternal &&
            (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));

          const iconColor =
            item.type === "whatsapp"
              ? "text-[#25D366]"
              : item.type === "phone"
                ? "text-[#7C3AED]"
                : isActive
                  ? "text-white"
                  : "text-slate-400";

          const commonClassName = cn(
            "flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors active:scale-95",
            isInternal && (isActive ? "text-white" : "text-slate-400")
          );

          if (isInternal) {
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={commonClassName}
              >
                <item.icon className={cn("h-5 w-5", iconColor)} />
                {item.label}
              </Link>
            );
          }

          return (
            <a
              key={item.key}
              href={item.href}
              target={item.type === "whatsapp" ? "_blank" : undefined}
              rel={item.type === "whatsapp" ? "noopener noreferrer" : undefined}
              className={cn(commonClassName, "text-slate-300")}
            >
              <item.icon className={cn("h-5 w-5", iconColor)} />
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
