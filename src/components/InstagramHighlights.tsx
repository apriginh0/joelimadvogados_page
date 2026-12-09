"use client";

import { useEffect } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { SITE_DATA } from "@/content/siteData";
import Button from "@/components/ui/Button";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

export default function InstagramHighlights() {
  const reels = SITE_DATA.instagramReels;

  useEffect(() => {
    if (reels.length === 0) return;

    const processEmbeds = () => {
      window.instgrm?.Embeds.process();
    };

    if (!window.instgrm) {
      const existingScript = document.getElementById("instagram-embed-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "instagram-embed-script";
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        script.onload = processEmbeds;
        document.body.appendChild(script);
      }
    } else {
      processEmbeds();
    }

    const timer = window.setTimeout(processEmbeds, 1000);
    return () => window.clearTimeout(timer);
  }, [reels.length]);

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-primary">
            <Instagram size={24} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
              Educação Jurídica
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extralight text-secondary uppercase">
            Destaques do <span className="font-bold">Instagram</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto italic">
            &ldquo;Assista aos nossos vídeos curtos onde explicamos seus direitos de forma simples e
            direta.&rdquo;
          </p>
        </header>

        {reels.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="bg-white rounded-[2.5rem] overflow-hidden flex flex-col justify-between shadow-[0_30px_60px_rgba(30,58,138,0.12)] ring-1 ring-gray-100 p-2"
              >
                <div className="w-full max-w-[320px] mx-auto overflow-hidden instagram-embed-container">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={reel.url}
                    data-instgrm-version="14"
                    style={{
                      background: "transparent",
                      border: 0,
                      borderRadius: "1px",
                      boxShadow: "none",
                      margin: 0,
                      padding: 0,
                      width: "100%",
                    }}
                  >
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center min-h-[360px] p-8 text-center bg-gradient-to-br from-secondary to-slate-900 text-white rounded-[2rem] space-y-4"
                    >
                      <Instagram size={36} className="text-primary" />
                      <span className="text-sm font-bold">{reel.title}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-white/80 underline underline-offset-4">
                        Assistir em {SITE_DATA.contacts.instagram} <ExternalLink size={12} />
                      </span>
                    </a>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <Button href={SITE_DATA.links.instagram} variant="outline">
              <Instagram size={18} />
              Acompanhar {SITE_DATA.contacts.instagram}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
