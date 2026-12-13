"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";
import ImagePreloader from "../components/ImagePreloader";
import Contact from "../components/Contact";
import ExclusiveAccessModal from "../components/ExclusiveAccessModal";

export default function WorkPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageFallbacks, setImageFallbacks] = useState<Set<string>>(new Set());

  const EVENTS = [
    {
      id: "todossantos",
      title: "Skach Koyl, Guatemala",
      year: "2026",
      story: "On November 1 in Todos Santos Cuchumatán, a Mam Maya town high in the Cuchumatanes, men in red-striped traje ride a sand track back and forth from seven in the morning to five in the afternoon. There is no finish line and no winner: the vow is to ride four times in a lifetime. The next day, the same families are at the cemetery with their dead, including those of the civil war.",
      images: ["/digital/todossantos.webp", "/digital/todossantos2.webp", "/digital/todossantos3.webp", "/digital/todossantos4.webp", "/digital/todossantos5.webp", "/digital/todossantos6.webp", "/digital/todossantos7.webp", "/digital/todossantos8.webp", "/digital/todossantos9.webp", "/digital/todossantos10.webp", "/digital/todossantos11.webp", "/digital/todossantos12.webp"],
    },
    {
      id: "soccorso",
      title: "Festa del Soccorso, Italy",
      year: "2026",
      story: "In San Severo, fujenti run under exploding batteries strung across the street while the Black Madonna moves through town. People who left come back that weekend, shirts already full of last year's holes.",
      images: ["/digital/soccorso33.webp", "/digital/soccorso13.webp", "/digital/soccorso14.webp", "/digital/soccorso15.webp", "/digital/soccorso16.webp", "/digital/soccorso17.webp", "/digital/soccorso18.webp", "/digital/soccorso19.webp", "/digital/soccorso20.webp", "/digital/soccorso21.webp", "/digital/soccorso22.webp", "/digital/soccorso23.webp", "/digital/soccorso24.webp", "/digital/soccorso25.webp", "/digital/soccorso26.webp", "/digital/soccorso27.webp", "/digital/soccorso28.webp", "/digital/soccorso29.webp", "/digital/soccorso30.webp", "/digital/soccorso31.webp", "/digital/soccorso32.webp", "/digital/soccorso34.webp", "/digital/soccorso35.webp", "/digital/soccorso36.webp", "/digital/soccorso37.webp", "/digital/soccorso38.webp", "/digital/soccorso39.webp", "/digital/soccorso40.webp"],
      analogImages: [
        "/analog/sansevero-analog.webp", "/analog/sansevero-analog2.webp", "/analog/sansevero-analog3.webp",
        "/analog/sansevero-analog4.webp", "/analog/sansevero-analog5.webp", "/analog/sansevero-analog6.webp",
        "/analog/sansevero-analog7.webp", "/analog/sansevero-analog8.webp", "/analog/sansevero-analog9.webp",
        "/analog/sansevero-analog10.webp", "/analog/sansevero-analog11.webp"
      ],
    },
    {
      id: "banni",
      title: "Banni Festival, India",
      year: "2025",
      story: "In a 'mock' fight that leaves hundreds injured every year, thousands of devotees clash with long bamboo sticks to secure the idol of their god. It's a midnight battlefield where bloodshed is considered a sacred offering.",
      images: ["/digital/banni.webp", "/digital/banni2.webp", "/digital/banni3.webp", "/digital/banni4.webp", "/digital/banni5.webp", "/digital/banni6.webp", "/digital/banni7.webp", "/digital/banni8.webp", "/digital/banni9.webp", "/digital/banni10.webp", "/digital/banni11.webp", "/digital/banni12.webp", "/digital/banni13.webp", "/digital/banni14.webp", "/digital/banni15.webp"],
      analogImages: [
        "/analog/banni-analog.webp", "/analog/banni-analog2.webp", "/analog/banni-analog3.webp",
        "/analog/banni-analog4.webp", "/analog/banni-analog5.webp", "/analog/banni-analog6.webp",
        "/analog/banni-analog7.webp", "/analog/banni-analog8.webp", "/analog/banni-analog9.webp",
        "/analog/banni-analog10.webp", "/analog/banni-analog11.webp", "/analog/banni-analog12.webp",
        "/analog/banni-analog13.webp", "/analog/banni-analog14.webp", "/analog/banni-analog15.webp"
      ],
    },
    {
      id: "mautkakuan",
      title: "Maut Ka Kuan, India",
      year: "2025",
      story: "Daredevils defy gravity riding motorcycles and cars on vertical wooden walls. In the 'Well of Death', the roar of engines and the smell of exhaust fill the air as riders perform death-defying stunts held only by centrifugal force.",
      images: ["/digital/mautkakuan.webp", "/digital/mautkakuan2.webp", "/digital/mautkakuan3.webp", "/digital/mautkakuan4.webp", "/digital/mautkakuan5.webp", "/digital/mautkakuan6.webp", "/digital/mautkakuan7.webp", "/digital/mautkakuan8.webp", "/digital/mautkakuan9.webp", "/digital/mautkakuan10.webp", "/digital/mautkakuan11.webp", "/digital/mautkakuan12.webp", "/digital/mautkakuan13.webp", "/digital/mautkakuan14.webp", "/digital/mautkakuan15.webp"],
    },
    {
      id: "tultepec",
      title: "Feria Internacional de la Pirotecnia, Mexico",
      year: "2025",
      story: "Every year, 200 man made bulls loaded with fireworks are thrown into crowds. The streets become a battlefield with fire and explosion, it's a tradition that tests the limits of human courage and the power of fire.",
      images: ["/digital/tultepec.webp", "/digital/tultepec2.webp", "/digital/tultepec3.webp", "/digital/tultepec4.webp", "/digital/tultepec5.webp", "/digital/tultepec6.webp", "/digital/tultepec7.webp", "/digital/tultepec8.webp", "/digital/tultepec9.webp", "/digital/tultepec10.webp", "/digital/tultepec11.webp", "/digital/tultepec12.webp", "/digital/tultepec13.webp", "/digital/tultepec14.webp", "/digital/tultepec15.webp"],
      analogImages: [
        "/analog/tultepec-analog.webp", "/analog/tultepec-analog2.webp", "/analog/tultepec-analog3.webp",
        "/analog/tultepec-analog4.webp", "/analog/tultepec-analog5.webp", "/analog/tultepec-analog6.webp",
        "/analog/tultepec-analog7.webp", "/analog/tultepec-analog8.webp", "/analog/tultepec-analog9.webp",
        "/analog/tultepec-analog10.webp", "/analog/tultepec-analog11.webp", "/analog/tultepec-analog12.webp",
        "/analog/tultepec-analog13.webp", "/analog/tultepec-analog14.webp", "/analog/tultepec-analog15.webp",
        "/analog/tultepec-analog16.webp", "/analog/tultepec-analog17.webp", "/analog/tultepec-analog18.webp",
        "/analog/tultepec-analog19.webp"
      ],
    },
    {
      id: "vegetarian",
      title: "Vegetarian Festival, Thailand",
      year: "2024",
      story: "Spititual leaders pierce their skin with swords as they enter a trance. The festival is a nine-day celebration where participants believe they become vessels for the gods.",
      images: ["/digital/vegetarian.webp", "/digital/vegetarian2.webp", "/digital/vegetarian3.webp", "/digital/vegetarian4.webp", "/digital/vegetarian5.webp", "/digital/vegetarian6.webp", "/digital/vegetarian7.webp", "/digital/vegetarian8.webp", "/digital/vegetarian9.webp", "/digital/vegetarian10.webp", "/digital/vegetarian11.webp", "/digital/vegetarian12.webp", "/digital/vegetarian13.webp", "/digital/vegetarian14.webp", "/digital/vegetarian15.webp"],
    },
    {
      id: "hammers",
      title: "Exploding Hammers, Mexico",
      year: "2025",
      story: "In San Juan de la Vega, six families uphold a centuries-old vow after a silver merchant's prayer saved him from bandits on the Camino Real. They honor San Juanito with explosives, but when the state banned the rite for the first time, the town had other plans.",
      images: ["/digital/hammers.webp", "/digital/hammers2.webp", "/digital/hammers3.webp", "/digital/hammers4.webp", "/digital/hammers5.webp", "/digital/hammers6.webp", "/digital/hammers7.webp", "/digital/hammers8.webp", "/digital/hammers9.webp", "/digital/hammers10.webp", "/digital/hammers11.webp", "/digital/hammers12.webp", "/digital/hammers13.webp", "/digital/hammers14.webp", "/digital/hammers15.webp", "/digital/hammers16.webp", "/digital/hammers17.webp", "/digital/hammers18.webp", "/digital/hammers19.webp", "/digital/hammers20.webp", "/digital/hammers21.webp", "/digital/hammers22.webp", "/digital/hammers23.webp", "/digital/hammers24.webp", "/digital/hammers25.webp", "/digital/hammers26.webp", "/digital/hammers27.webp", "/digital/hammers28.webp", "/digital/hammers29.webp", "/digital/hammers30.webp", "/digital/hammers31.webp", "/digital/hammers32.webp", "/digital/hammers33.webp", "/digital/hammers34.webp", "/digital/hammers35.webp"],
      analogImages: [
        "/analog/hammers-analog.webp", "/analog/hammers-analog2.webp", "/analog/hammers-analog3.webp",
        "/analog/hammers-analog4.webp", "/analog/hammers-analog5.webp", "/analog/hammers-analog6.webp",
        "/analog/hammers-analog7.webp", "/analog/hammers-analog8.webp", "/analog/hammers-analog9.webp",
        "/analog/hammers-analog10.webp", "/analog/hammers-analog11.webp", "/analog/hammers-analog12.webp",
        "/analog/hammers-analog13.webp"
      ],
    },
    {
      id: "tinku",
      title: "Tinku de Macha, Bolivia",
      year: "2025",
      story: "Day 1: Dance. Day 2: Fight. Day 3: Mourn. At 4,000m, participants fight until they draw blood, believing that the spilled blood ensures a good harvest.",
      images: ["/digital/tinku.webp", "/digital/tinku2.webp", "/digital/tinku3.webp", "/digital/tinku4.webp", "/digital/tinku5.webp", "/digital/tinku6.webp", "/digital/tinku7.webp", "/digital/tinku8.webp", "/digital/tinku9.webp", "/digital/tinku10.webp", "/digital/tinku11.webp", "/digital/tinku12.webp", "/digital/tinku13.webp", "/digital/tinku14.webp", "/digital/tinku15.webp"],
      analogImages: [
        "/analog/tinku-analog.webp", "/analog/tinku-analog2.webp", "/analog/tinku-analog3.webp",
        "/analog/tinku-analog4.webp", "/analog/tinku-analog5.webp", "/analog/tinku-analog6.webp",
        "/analog/tinku-analog7.webp", "/analog/tinku-analog8.webp", "/analog/tinku-analog9.webp",
        "/analog/tinku-analog10.webp", "/analog/tinku-analog11.webp", "/analog/tinku-analog12.webp",
        "/analog/tinku-analog13.webp", "/analog/tinku-analog14.webp", "/analog/tinku-analog15.webp",
        "/analog/tinku-analog16.webp"
      ],
    },
  ];

  // Preload first few images from each event for faster loading
  const preloadImages = [
    "/digital/todossantos.webp", "/digital/todossantos2.webp", "/digital/todossantos3.webp",
    "/digital/soccorso33.webp", "/digital/soccorso34.webp", "/digital/soccorso35.webp",
    "/digital/banni.webp", "/digital/banni2.webp", "/digital/banni3.webp",
    "/digital/mautkakuan.webp", "/digital/mautkakuan2.webp", "/digital/mautkakuan3.webp",
    "/digital/tultepec.webp", "/digital/tultepec2.webp", "/digital/tultepec3.webp",
    "/digital/vegetarian.webp", "/digital/vegetarian2.webp", "/digital/vegetarian3.webp",
    "/digital/hammers.webp", "/digital/hammers2.webp", "/digital/hammers3.webp",
    "/digital/tinku.webp", "/digital/tinku2.webp", "/digital/tinku3.webp"
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Preload critical images */}
      <ImagePreloader images={preloadImages} priority={true} />

      {/* Back navigation */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
          >
            ← Back to home
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionHeading
          title="A few windows into the chaos"
          kicker="Each story is a glimpse into traditions that defy logic and safety. Lived by locals, dangerous, chaotic, and unforgettable."
        />

        {/* Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {EVENTS.map((event, index) => {
            const hasImages = event.images && event.images.length > 0;
            return (
              <Link key={event.id} href={`/work/${event.id}`}>
                <div
                  className="group block bg-zinc-900/50 rounded-2xl overflow-hidden transition-all duration-300 border border-white/10 hover:bg-zinc-900/70 hover:border-white/20"
                >
                  {/* Event Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                    {hasImages ? (
                      imageFallbacks.has(event.id) || event.id === 'mautkakuan' || event.id === 'banni' || event.id === 'soccorso' ? (
                        <img
                          src={event.images[0]}
                          alt={event.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                          style={{
                            position: 'absolute',
                            inset: 0,
                            objectPosition: event.id === 'mautkakuan' ? 'center 95%' : 'center center',
                            filter: event.id === 'vegetarian' ? 'blur(8px)' : 'none',
                          }}
                          onError={() => {
                            if (!imageFallbacks.has(event.id)) {
                              setImageFallbacks(prev => new Set(prev).add(event.id));
                            }
                          }}
                        />
                      ) : (
                        <Image
                          src={event.images[0]}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={85}
                          priority={index < 2}
                          style={{
                            objectPosition: event.id === 'mautkakuan' ? 'center 95%' : 'center center',
                            filter: event.id === 'vegetarian' ? 'blur(8px)' : 'none',
                          }}
                          unoptimized={event.id === 'mautkakuan' || event.id === 'banni' || event.id === 'soccorso'}
                          onError={() => {
                            if (!imageFallbacks.has(event.id)) {
                              setImageFallbacks(prev => new Set(prev).add(event.id));
                            }
                          }}
                        />
                      )
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-14 h-14 rounded-full bg-zinc-800/80 border border-white/15 flex items-center justify-center mb-3 shadow-xl group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        <span className="text-xs text-zinc-400 font-medium tracking-wider uppercase">Documentary Preview</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Sensitive Content Label */}
                    {event.id === 'vegetarian' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="px-3 py-1.5 rounded-lg border border-white/20 bg-black/50 backdrop-blur-sm text-xs font-medium text-white/90 tracking-wide uppercase">
                          Sensitive Content
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Event Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-3 gap-4">
                      <h3 className="text-lg md:text-xl font-semibold group-hover:text-white transition-colors">
                        {event.title}
                      </h3>
                      <span className="text-sm font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors whitespace-nowrap">
                        {event.year}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-3">
                      {event.story}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">
                        {hasImages ? `${event.images.length} photos` : 'Documentary Video'}
                        {(event.id === 'soccorso' || event.id === 'hammers' || event.id === 'banni' || event.id === 'mautkakuan') && <span className="ml-2">Read story</span>}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-zinc-400 group-hover:text-white transition-colors">
                        <span>View event</span>
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </section>

      {/* Subscribe CTA Section */}
      <Contact />
      <ExclusiveAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </main >
  );
}
