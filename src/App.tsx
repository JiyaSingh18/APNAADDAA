import React, { useEffect, useRef } from 'react';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import './index.css';

type SlideSectionProps = {
  id: string;
  slideNumber: number;
  title: string;
  children: React.ReactNode;
  align?: 'left' | 'center';
  disableFade?: boolean;
  scrollable?: boolean;
};

const SlideSection: React.FC<SlideSectionProps> = ({
  id,
  slideNumber,
  title,
  children,
  align = 'left',
  disableFade = false,
  scrollable = true,
}) => {
  const { ref, className } = useRevealOnScroll();

  return (
    <section
      id={id}
      className="relative h-screen snap-start flex items-stretch justify-center text-nightText px-0 sm:px-4 lg:px-8 py-4 sm:py-6"
    >
      {/* film grain removed for brighter neon look */}
      {/* <div className="absolute inset-0 bg-film-grain opacity-20 pointer-events-none" /> */}
      <div
        ref={ref}
        className={`relative max-w-7xl w-full h-full transition-all duration-700 ease-out ${
          disableFade ? 'opacity-100 translate-y-0' : className
        } ${
          align === 'center' ? 'text-center' : ''
        } bg-transparent border border-amber-200/45 rounded-3xl shadow-[0_0_42px_rgba(251,191,36,0.4)] px-5 sm:px-8 lg:px-10 py-6 sm:py-8`}
      >
        {/* neon edge glow on every slide card (rendered behind content) */}
        <div className="pointer-events-none absolute -inset-px -z-10 rounded-[1.75rem] bg-[radial-gradient(circle_at_0%_0%,rgba(254,215,130,0.32),transparent_60%),radial-gradient(circle_at_100%_100%,rgba(249,115,22,0.24),transparent_65%)] opacity-90" />
        <div className="relative z-10 flex items-center gap-4 mb-6 text-[0.65rem] sm:text-xs uppercase tracking-[0.3em] text-nightTextSoft">
          <span className="px-3 py-1 rounded-full border border-amber-100/65 bg-amber-800/35 backdrop-blur-sm text-amber-50 shadow-[0_0_14px_rgba(251,191,36,0.25)]">
            Slide {slideNumber.toString().padStart(2, '0')}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-moonLight/70 via-nightTextSoft/40 to-transparent" />
          {title && (
            <span className="hidden sm:inline text-nightTextSoft/80">{title}</span>
          )}
        </div>
        {scrollable ? (
          // inner scroll area: only content scrolls vertically
          <div className="relative z-10 max-h-[calc(100vh-140px)] overflow-y-auto overflow-x-hidden pr-1">
            {children}
          </div>
        ) : (
          <div className="relative z-10">{children}</div>
        )}
      </div>
    </section>
  );
};

const App: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.isContentEditable)
      ) {
        return;
      }

      const container = scrollContainerRef.current;
      if (!container) return;

      const slideCount = 22;
      const h = container.clientHeight || window.innerHeight;
      const currentIndex = Math.round(container.scrollTop / h);
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = Math.min(slideCount - 1, Math.max(0, currentIndex + delta));

      if (nextIndex === currentIndex) return;

      e.preventDefault();
      container.scrollTo({ top: nextIndex * h, behavior: 'smooth' });
      window.history.replaceState(null, '', `#slide-${nextIndex + 1}`);
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', onKeyDown as EventListener);
  }, []);

  return (
    <div
      ref={scrollContainerRef}
      className="cinematic-bg text-nightText h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth"
    >
      {/* star layers */}
      <div className="night-stars parallax-layer" />
      <div className="night-stars--deep parallax-layer" />

      {/* slide navigation dots */}
      <nav className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-2 text-[0.6rem] text-nightTextSoft/70">
        {Array.from({ length: 22 }).map((_, idx) => {
          const slide = idx + 1;
          return (
            <a
              key={slide}
              href={`#slide-${slide}`}
              className="group flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-nightTextSoft/40 group-hover:bg-moonLight transition-colors" />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity tracking-[0.2em] uppercase">
                {slide.toString().padStart(2, '0')}
              </span>
            </a>
          );
        })}
      </nav>

      {/* SLIDE 1 — TITLE */}
      <SlideSection
        id="slide-1"
        slideNumber={1}
        title=""
        disableFade
      >
        <div className="flex h-full items-center justify-center">
          <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6">
            {/* title card – neon frame, no solid black panel */}
            <div className="relative z-10 flex flex-col items-center gap-8 text-center bg-transparent border border-amber-300/60 rounded-3xl px-6 sm:px-10 py-8 sm:py-10 shadow-[0_0_45px_rgba(251,191,36,0.65)]">
              {/* title + meta */}
              <div className="space-y-9">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-3 px-7 py-3 rounded-full border border-moonLight/80 bg-gradient-to-r from-amber-500/60 via-orange-500/65 to-yellow-500/55 text-[0.95rem] sm:text-[1.05rem] tracking-[0.32em] uppercase text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Short Film · Visual Screenplay</span>
                  </div>
                  <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-amberSoft/80 to-transparent" />
                </div>

                <div className="space-y-7 text-center">
                  <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[6.8rem] leading-tight text-[#FFFFFF] font-semibold">
                    THE USUAL PLACE
                  </h1>
                  <p className="font-serifDisplay text-4xl sm:text-5xl md:text-6xl text-amber-200 tracking-[0.5em]">
                    (APNA ADDA)
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 text-[0.95rem] sm:text-base uppercase tracking-[0.32em]">
                  <span className="px-7 py-2.5 rounded-full border border-moonLight/90 bg-gradient-to-r from-amber-500/70 via-orange-500/80 to-yellow-500/70 text-white">
                    Presented by ·{' '}
                    <span className="font-semibold">
                      Jiya Singh, Suryanshi, Anaya, Kanishka, Zahra, Jiya Desai,
                      Sarah
                    </span>
                  </span>
                  <span className="px-6 py-2.5 rounded-full border border-moonLight/80 bg-gradient-to-r from-amber-500/55 via-orange-500/70 to-yellow-500/60 text-white/95">
                    Film Foundry · CIA 3
                  </span>
                  <span className="px-6 py-2.5 rounded-full border border-moonLight/70 bg-gradient-to-r from-amber-500/45 via-orange-500/60 to-yellow-500/55 text-white/90">
                    Story · Screenplay · Storyboard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 2 — STORY OVERVIEW */}
      <SlideSection
        id="slide-2"
        slideNumber={2}
        title="Story Overview"
      >
        <div className="grid lg:grid-cols-[1.5fr_minmax(0,1.1fr)] gap-10 items-stretch text-sm sm:text-base">
          <div className="space-y-6 bg-amber-950/30 border border-amber-200/55 rounded-3xl px-5 sm:px-6 py-5 sm:py-6 backdrop-blur-sm shadow-[0_0_40px_rgba(251,191,36,0.4)]">
            <div className="space-y-2">
              <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amber-200 flex items-center gap-2">
                <span className="text-amber-200 text-base">✦</span>
                <span>Story Overview</span>
              </h3>
              <div className="h-px w-24 bg-gradient-to-r from-amberSoft/70 via-moonLight/70 to-transparent" />
            </div>
            <div className="space-y-3 text-nightTextSoft">
              <p>
                Two childhood best friends unexpectedly run into each other in a
                busy city after years of drifting apart. Both are now caught in
                the exhausting rhythm of adulthood and responsibilities.
              </p>
              <p>
                What begins as an awkward exchange slowly turns into warm
                nostalgia as memories and unfinished dreams resurface. When she
                jokingly says she wishes she could go back to being a child
                again, he suggests visiting their old hangout — their usual
                place.
              </p>
              <p>
                This decision leads them into a night of rediscovering
                friendship, confronting the past, and remembering the person who
                once completed their trio.
              </p>
            </div>

            {/* Objective (5W1H) */}
            <div className="space-y-3 rounded-2xl border border-amber-200/55 bg-amber-900/30 px-4 py-3 shadow-[0_0_24px_rgba(251,191,36,0.35)]">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.75rem]">
                ✦ Objective · 5W1H
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p>
                    <span className="font-semibold">Who:</span> Three childhood
                    friends reconnect after years apart.
                  </p>
                  <p>
                    <span className="font-semibold">What:</span> Two friends
                    revisit their childhood hangout and rediscover their
                    friendship.
                  </p>
                  <p>
                    <span className="font-semibold">Where:</span> A city café and
                    an abandoned construction building.
                  </p>
                </div>
                <div className="space-y-1">
                  <p>
                    <span className="font-semibold">When:</span> One night that
                    continues until sunrise.
                  </p>
                  <p>
                    <span className="font-semibold">Why:</span> To reconnect with
                    their past and confront unresolved memories.
                  </p>
                  <p>
                    <span className="font-semibold">How:</span> Through
                    conversations, shared nostalgia, and an unexpected reunion.
                  </p>
                </div>
              </div>
            </div>

            {/* Message & Purpose */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.75rem]">
                ✦ Message &amp; Purpose
              </p>
              <p className="text-nightTextSoft text-xs sm:text-sm">
                The story explores how friendships may drift apart with time,
                but shared memories and emotional bonds can reconnect people
                even after years of distance.
              </p>
            </div>
          </div>

          {/* beats column with starry backdrop */}
          <div className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_10%_0%,rgba(251,191,36,0.3),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(249,115,22,0.24),transparent_60%)] opacity-85" />
          <div className="relative h-full bg-amber-950/32 border border-amber-200/55 rounded-3xl px-5 sm:px-6 py-5 sm:py-6 flex flex-col justify-between shadow-[0_0_32px_rgba(251,191,36,0.4)]">
              <div className="space-y-4 text-xs sm:text-sm">
                <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
                  ✦ Story Beats
                </p>
                <div className="space-y-3 text-nightTextSoft">
                  <div>
                    <p className="font-semibold text-amberSoft">Problem</p>
                    <p>
                      Years of adulthood and life changes have distanced the once
                      inseparable group of friends.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Spark</p>
                    <p>
                      A chance meeting between two friends in the city brings
                      back memories of their childhood hangout.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Decision</p>
                    <p>
                      They decide to visit their old adda — an abandoned building
                      where they once spent countless evenings dreaming.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Adventure</p>
                    <p>
                      Sneaking into the building, they relive old memories and
                      childhood rituals.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Tension</p>
                    <p>
                      A sudden alarm goes off, creating chaos as they try to
                      escape.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Realisation</p>
                    <p>
                      They finally talk about the third friend they lost along
                      the way.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-amberSoft">Climax</p>
                    <p>
                      At sunrise, their third friend unexpectedly appears.
                    </p>
                  </div>
                </div>
              </div>

              {/* small twinkling corner stars */}
              <div className="pointer-events-none absolute top-4 right-6 flex gap-2 text-[0.55rem] text-moonLight/90">
                <span>✦</span>
                <span>✦</span>
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 3 — CHARACTERS */}
      <SlideSection
        id="slide-3"
        slideNumber={3}
        title="Characters"
      >
        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft flex items-center gap-2">
              <span className="text-moonLight text-base">✦</span>
              <span>Characters</span>
            </h3>
            <div className="h-px w-24 bg-gradient-to-r from-amberSoft/70 via-moonLight/70 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-xs sm:text-sm">
            {/* AISHA */}
            <article className="relative space-y-4 bg-gradient-to-br from-amber-950/35 via-orange-900/25 to-amber-950/35 border border-amber-200/50 rounded-3xl p-5 sm:p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              <div className="pointer-events-none absolute -top-6 -right-4 w-16 h-16 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.3),transparent_60%)] opacity-70" />
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl">
                <img
                  src="/stills/aisha.jpg"
                  alt="Aisha character reference"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative space-y-1">
                <p className="font-display tracking-[0.28em] text-sm text-nightText drop-shadow-[0_0_18px_rgba(251,191,36,0.45)]">
                  AISHA
                </p>
                <p className="text-nightTextSoft/80">Age: 22</p>
              </div>
              <div className="relative space-y-1">
                <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
                  Personality
                </p>
                <p className="text-nightTextSoft">
                  Thoughtful, responsible, emotionally guarded.
                </p>
              </div>
              <p className="relative text-nightTextSoft leading-relaxed">
                Aisha has grown into a highly responsible adult but often feels
                overwhelmed by expectations and the pressures of everyday life.
                Beneath her composed exterior she quietly misses the carefree
                version of herself she used to be as a child.
              </p>
            </article>

            {/* KABIR */}
            <article className="relative space-y-4 bg-gradient-to-br from-amber-950/35 via-orange-900/25 to-amber-950/35 border border-amber-200/50 rounded-3xl p-5 sm:p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              <div className="pointer-events-none absolute -top-5 left-0 w-14 h-14 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.3),transparent_60%)] opacity-70" />
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl">
                <img
                  src="/stills/kabir.jpg"
                  alt="Kabir character reference"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative space-y-1">
                <p className="font-display tracking-[0.28em] text-sm text-nightText drop-shadow-[0_0_18px_rgba(251,191,36,0.45)]">
                  KABIR
                </p>
                <p className="text-nightTextSoft/80">Age: 22</p>
              </div>
              <div className="relative space-y-1">
                <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
                  Personality
                </p>
                <p className="text-nightTextSoft">
                  Humorous, relaxed, nostalgic.
                </p>
              </div>
              <p className="relative text-nightTextSoft leading-relaxed">
                Kabir approaches life with humor and an easygoing attitude.
                However, beneath his playful personality he carries a sense of
                regret about how friendships that once meant everything slowly
                drifted apart over time.
              </p>
            </article>

            {/* ROHAN */}
            <article className="relative space-y-4 bg-gradient-to-br from-amber-950/35 via-orange-900/25 to-amber-950/35 border border-amber-200/50 rounded-3xl p-5 sm:p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              <div className="pointer-events-none absolute -bottom-6 right-0 w-16 h-16 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.3),transparent_60%)] opacity-80" />
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl">
                <img
                  src="/stills/rohan.jpg"
                  alt="Rohan character reference"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative space-y-1">
                <p className="font-display tracking-[0.28em] text-sm text-nightText drop-shadow-[0_0_18px_rgba(251,191,36,0.45)]">
                  ROHAN
                </p>
                <p className="text-nightTextSoft/80">Age: 22</p>
              </div>
              <div className="relative space-y-1">
                <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
                  Personality
                </p>
                <p className="text-nightTextSoft">
                  Warm, observant, emotionally intuitive.
                </p>
              </div>
              <p className="relative text-nightTextSoft leading-relaxed">
                Rohan was once the heart of the trio, the friend who balanced
                their personalities and kept the group together. Although he has
                been absent from their lives for years, his memory continues to
                shape the emotional journey of the story.
              </p>
            </article>
          </div>

          {/* Location Summary */}
          <div className="space-y-3 border-t border-nightTextSoft/25 pt-4 mt-2 text-xs sm:text-sm text-nightTextSoft">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90">
              ✦ Location Summary
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-amberSoft">City Street &amp; Café</p>
                <p>
                  A warm urban setting where the two friends unexpectedly meet
                  and begin reconnecting.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-amberSoft">
                  Abandoned Building — “The Usual Place”
                </p>
                <p>
                  Their childhood hangout that symbolises memories, unfinished
                  dreams, and nostalgia.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-amberSoft">
                  Outside the Building at Sunrise
                </p>
                <p>
                  The emotional resolution where the third friend returns and
                  the trio reunites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 4 — CHARACTER ARC */}
      <SlideSection
        id="slide-4"
        slideNumber={4}
        title="Character Arcs"
      >
        <div className="space-y-7 text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft flex items-center gap-2">
                <span className="text-moonLight text-base">✦</span>
                <span>Character Arc · Flow</span>
              </h3>
              <p className="text-nightTextSoft/80">
                Each character moves from where they start emotionally to where they end by sunrise.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-200/55 bg-gradient-to-r from-amber-900/35 via-orange-900/30 to-amber-900/35 text-[0.65rem] tracking-[0.26em] uppercase text-amber-100">
              <span>Beginning</span>
              <span className="text-nightText/80">⟶</span>
              <span>Middle</span>
              <span className="text-nightText/80">⟶</span>
              <span>End</span>
            </div>
          </div>

          {/* colourful flow-chart style rows */}
          <div className="space-y-5">
            {/* Aisha row */}
            <div className="relative space-y-3 rounded-3xl border border-amber-200/55 bg-amber-900/30 px-4 sm:px-5 py-4 shadow-[0_0_28px_rgba(251,191,36,0.35)]">
              <p className="font-display tracking-[0.28em] text-[0.75rem] text-moonLight uppercase">
                Aisha · From Pressure to Emotional Openness
              </p>
              <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:items-stretch">
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
                    Beginning
                  </p>
                  <p className="text-nightTextSoft">
                    Overwhelmed by adulthood and expectations; disconnected from her carefree younger self.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-moonLight text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    Middle
                  </p>
                  <p className="text-nightTextSoft">
                    Returning to their childhood adda gently re-opens memories and long-buried emotions.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-moonLight text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    End
                  </p>
                  <p className="text-nightTextSoft">
                    Learns that friendships and memories can survive time and distance; allows herself to be emotionally open again.
                  </p>
                </div>
              </div>
            </div>

            {/* Kabir row */}
            <div className="relative space-y-3 rounded-3xl border border-amber-200/55 bg-amber-900/30 px-4 sm:px-5 py-4 shadow-[0_0_28px_rgba(251,191,36,0.35)]">
              <p className="font-display tracking-[0.28em] text-[0.75rem] text-nightText uppercase">
                Kabir · From Humor to Honesty
              </p>
              <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:items-stretch">
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amberSoft text-[0.7rem]">
                    Beginning
                  </p>
                  <p className="text-nightTextSoft">
                    Uses jokes and nostalgia to avoid talking about how distant their friendships have become.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-nightText text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amberSoft text-[0.7rem]">
                    Middle
                  </p>
                  <p className="text-nightTextSoft">
                    The night at their adda forces him to admit how much he misses the past and the people he lost touch with.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-nightText text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    End
                  </p>
                  <p className="text-nightTextSoft">
                    Finds honest closure and joy when the trio reunites, letting humor coexist with real vulnerability.
                  </p>
                </div>
              </div>
            </div>

            {/* Rohan row */}
            <div className="relative space-y-3 rounded-3xl border border-amber-200/55 bg-amber-900/30 px-4 sm:px-5 py-4 shadow-[0_0_28px_rgba(251,191,36,0.35)]">
              <p className="font-display tracking-[0.28em] text-[0.75rem] text-nightTextSoft uppercase">
                Rohan · From Absence to Reunion
              </p>
              <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:items-stretch">
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    Beginning
                  </p>
                  <p className="text-nightTextSoft">
                    Exists only as a memory and a missing piece in their stories and jokes.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-moonLight text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    Middle
                  </p>
                  <p className="text-nightTextSoft">
                    Their conversations finally confront the guilt and regret of drifting away from him.
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center text-moonLight text-lg">
                  ⟶
                </div>
                <div className="space-y-1 rounded-2xl bg-amber-900/25 border border-amber-200/60 px-3 py-3">
                  <p className="uppercase tracking-[0.22em] text-amber-200 text-[0.7rem]">
                    End
                  </p>
                  <p className="text-nightTextSoft">
                    His sunrise return turns memory into reality again, restoring the emotional centre of the trio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 5 — COMPLETE STORY */}
      <SlideSection
        id="slide-5"
        slideNumber={5}
        title="Complete Story"
      >
        <div className="space-y-5 text-sm sm:text-base text-nightTextSoft max-w-4xl mx-auto">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft mb-1">
            Complete Story
          </h3>
          <p>
            After years of drifting apart, Aisha and Kabir unexpectedly run into each
            other outside a small city café on a quiet evening. Life has taken them
            in different directions, and the easy conversations they once shared
            now feel slightly awkward. Both of them are caught up in the routines
            and responsibilities of adulthood, far from the carefree days of their
            childhood.
          </p>
          <p>
            They decide to sit inside the café and talk for a while. What begins as
            small talk slowly turns into warm nostalgia as they begin recalling the
            memories of their younger days — the jokes, the endless conversations,
            and the place where they spent most of their evenings together: their
            old hangout, the place they used to call their “adda.”
          </p>
          <p>
            Their laughter slowly fades when they realize how much time has passed
            and how life quietly pulled their group apart. Jokingly, Aisha says she
            wishes they could go back to being kids again. Kabir pauses for a moment
            before suggesting something unexpected — visiting their old adda.
          </p>
          <p>
            Curious and slightly hesitant, they decide to go. Late at night, they
            arrive at the abandoned building where they once spent countless evenings
            dreaming about the future. The place is quiet, dusty, and almost
            forgotten, but stepping inside instantly brings back a flood of memories.
          </p>
          <p>
            They wander through the space, laughing about old moments and remembering
            the third member of their trio, Rohan — the friend who slowly drifted
            away from their lives over the years. As they relive their childhood
            rituals and jokes, the building suddenly erupts with the loud sound of a
            security alarm they accidentally trigger.
          </p>
          <p>
            Panic turns into chaos as they rush to escape the building, laughing and
            shouting while trying to find their way out. Once outside, they catch
            their breath, realizing that the night has turned into an unexpected
            adventure.
          </p>
          <p>
            As the sky slowly begins to brighten with the first light of sunrise,
            they sit quietly for a moment. The night has reminded them of the
            friendships they thought they had lost. Just then, a familiar voice calls
            out from behind them.
          </p>
          <p>
            They turn around in disbelief to see Rohan, their long-lost friend,
            standing there. For a moment, none of them speak. Then they burst into
            laughter, realizing that the place they thought was just a memory has
            brought them back together once again.
          </p>
          <p>
            Sometimes, the places we leave behind are the ones that quietly wait for
            us to return. And sometimes, all it takes is one night to bring everything
            back.
          </p>
        </div>
      </SlideSection>

      {/* SLIDE 6 — SCENE STRUCTURE (FLOW CHART) */}
      <SlideSection
        id="slide-6"
        slideNumber={6}
        title="Scene Structure"
      >
        <div className="space-y-8 text-sm sm:text-base text-nightTextSoft h-full flex flex-col justify-center">
          {/* Title + description */}
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl md:text-4xl text-amberSoft">
              Scene Structure · Flow
            </h3>
            <p className="text-[0.8rem] sm:text-[0.9rem] uppercase tracking-[0.32em] text-moonLight">
              From Casual Reunion → Chaos → Sunrise Resolution
            </p>
            <p className="text-nightTextSoft/85">
              Each scene moves the trio one step closer from distance and nostalgia
              to confrontation, chaos, and finally an emotional reunion at sunrise.
            </p>
          </div>

          {/* Flow chart timeline */}
          <div className="mt-4 max-w-6xl mx-auto">
            {/* horizontal line */}
            <div className="relative mb-10">
              <div className="h-[2px] bg-gradient-to-r from-transparent via-amberSoft/70 to-transparent max-w-5xl mx-auto" />
              <div className="absolute inset-x-0 -translate-y-1 top-1/2 flex justify-center">
                <div className="flex w-full max-w-5xl justify-between px-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="w-3 h-3 rounded-full bg-amberSoft shadow-[0_0_16px_rgba(251,191,36,0.9)]"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* nodes as flow cards */}
            <div className="grid lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
              {/* Scene 1 */}
              <div className="relative rounded-2xl bg-amber-950/30 border border-amber-200/55 px-4 py-4 flex flex-col gap-2 shadow-[0_0_24px_rgba(251,191,36,0.4)]">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-amber-100/90">
                  Scene 1 · Spark
                </p>
                <p className="font-semibold text-nightText text-sm sm:text-base">
                  The Meeting
                </p>
                <p className="text-[0.78rem] sm:text-xs text-nightTextSoft leading-relaxed">
                  Two friends unexpectedly meet outside a café on a regular night.
                </p>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-amberSoft/90 pt-2">
                  Function: Inciting Encounter
                </p>
              </div>

              {/* arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <span className="text-amberSoft text-xl">➜</span>
              </div>

              {/* Scene 2 */}
              <div className="relative rounded-2xl bg-amber-950/30 border border-amber-200/55 px-4 py-4 flex flex-col gap-2 shadow-[0_0_24px_rgba(251,191,36,0.4)]">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-amber-100/90">
                  Scene 2 · Deepening
                </p>
                <p className="font-semibold text-nightText text-sm sm:text-base">
                  Café Conversation
                </p>
                <p className="text-[0.78rem] sm:text-xs text-nightTextSoft leading-relaxed">
                  They reconnect through conversation and shared memories at their café table.
                </p>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-amberSoft/90 pt-2">
                  Function: Emotional Warm-Up
                </p>
              </div>

              {/* arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <span className="text-amberSoft text-xl">➜</span>
              </div>

              {/* Scene 3 */}
              <div className="relative rounded-2xl bg-amber-950/30 border border-amber-200/55 px-4 py-4 flex flex-col gap-2 shadow-[0_0_24px_rgba(251,191,36,0.4)]">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-amber-100/90">
                  Scene 3 · Return
                </p>
                <p className="font-semibold text-nightText text-sm sm:text-base">
                  The Usual Place
                </p>
                <p className="text-[0.78rem] sm:text-xs text-nightTextSoft leading-relaxed">
                  They revisit their abandoned childhood hangout, opening old memories.
                </p>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-amberSoft/90 pt-2">
                  Function: Nostalgic Shift
                </p>
              </div>

              {/* arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <span className="text-amberSoft text-xl">➜</span>
              </div>

              {/* Scene 4 */}
              <div className="relative rounded-2xl bg-amber-950/30 border border-amber-200/55 px-4 py-4 flex flex-col gap-2 shadow-[0_0_24px_rgba(251,191,36,0.4)]">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-amber-100/90">
                  Scene 4 · Chaos
                </p>
                <p className="font-semibold text-nightText text-sm sm:text-base">
                  Alarm &amp; Escape
                </p>
                <p className="text-[0.78rem] sm:text-xs text-nightTextSoft leading-relaxed">
                  A security alarm turns the nostalgia into a frantic, funny escape.
                </p>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-amberSoft/90 pt-2">
                  Function: Tension &amp; Comedy
                </p>
              </div>

              {/* arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <span className="text-amberSoft text-xl">➜</span>
              </div>

              {/* Scene 5 */}
              <div className="relative rounded-2xl bg-amber-950/30 border border-amber-200/55 px-4 py-4 flex flex-col gap-2 shadow-[0_0_24px_rgba(251,191,36,0.4)]">
                <p className="text-[0.65rem] uppercase tracking-[0.32em] text-amber-100/90">
                  Scene 5 · Resolution
                </p>
                <p className="font-semibold text-nightText text-sm sm:text-base">
                  Sunrise Reunion
                </p>
                <p className="text-[0.78rem] sm:text-xs text-nightTextSoft leading-relaxed">
                  Outside at sunrise, their third friend appears and the trio reunites.
                </p>
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-amberSoft/90 pt-2">
                  Function: Emotional Payoff
                </p>
              </div>
            </div>

            {/* mobile stacked arrows */}
            <div className="mt-6 space-y-1 text-center text-[0.65rem] uppercase tracking-[0.3em] text-nightTextSoft/70 lg:hidden">
              <p>Scene 1 → Scene 2 → Scene 3 → Scene 4 → Scene 5</p>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* REUSABLE: SHOT BREAKDOWN GRID FOR SETS */}
      {/* SLIDE 7 — SET 1 SHOT BREAKDOWN */}
      <SlideSection
        id="slide-7"
        slideNumber={7}
        title="Set 1 · The Meeting · Shot Breakdown"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 1 — The Meeting (Shot Breakdown)
          </h3>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Location
            </p>
            <p>City street outside a small café at night.</p>
          </div>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Scene Description
            </p>
            <p>
              After years of drifting apart, Aisha and Kabir unexpectedly run
              into each other on a busy city street. The moment is awkward yet
              familiar as both try to process the surprise of seeing each other
              again. A quiet café nearby becomes the place where their
              conversation begins.
            </p>
          </div>

          <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem] pt-2">
            Shot Breakdown
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Shot 1 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 1 — Establishing Shot
              </p>
              <p>
                Wide shot of the evening street with a glowing café and people
                walking by.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set1-location-reference.jpg"
                  alt="Set 1 · Shot 1 — Street Establishing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 2 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 2 — The Encounter
              </p>
              <p>
                Medium shot as Aisha walks past Kabir and they suddenly notice
                each other.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set1-shot2-encounter-moment.jpg"
                  alt="Set 1 · Shot 2 — Encounter Moment"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 3 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 3 — Recognition
              </p>
              <p>
                Close-up reaction shots as both process the surprise and
                recognition.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set1-shot3-reaction-closeup.jpg"
                  alt="Set 1 · Shot 3 — Reaction Close-Up"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 4 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 4 — Conversation Begins
              </p>
              <p>
                Over-the-shoulder shot as they sit at a café table starting
                their conversation.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set1-shot4-cafe-conversation.jpg"
                  alt="Set 1 · Shot 4 — Café Conversation"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 8 — SET 1 SCENE DETAILS */}
      <SlideSection
        id="slide-8"
        slideNumber={8}
        title="Set 1 · Scene Details"
      >
        <div className="grid lg:grid-cols-2 gap-8 text-xs sm:text-sm text-nightTextSoft">
          <div className="space-y-4">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
              Set 1 — Scene Details · Images only for reference
            </h3>

            {/* Location Description */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Location Description
              </p>
              <p className="font-mono text-[0.7rem] text-nightTextSoft/90">
                EXT. CITY STREET – NIGHT
              </p>
              <p>
                A lively city street illuminated by warm streetlights and the
                glow of a cozy café. The setting feels familiar and grounded,
                representing everyday urban life before the emotional journey of
                the story begins.
              </p>
              <img
                src="/stills/set1-location-reference.jpg"
                alt="Set 1 · Location Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Shot Details (5W1H) */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Shot Details (5W1H)
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <span className="font-semibold">Who:</span> Aisha and Kabir.
                </li>
                <li>
                  <span className="font-semibold">What:</span> They unexpectedly
                  meet and begin reconnecting after years apart.
                </li>
                <li>
                  <span className="font-semibold">Where:</span> Outside a small
                  neighborhood café.
                </li>
                <li>
                  <span className="font-semibold">When:</span> Evening
                  transitioning into night.
                </li>
                <li>
                  <span className="font-semibold">Why:</span> To introduce the
                  reunion and establish the emotional tone of the story.
                </li>
                <li>
                  <span className="font-semibold">How:</span> Using wide
                  establishing shots followed by medium and close-ups to capture
                  their reactions and emotions.
                </li>
              </ul>
            </div>

            {/* Costume & Appearance */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Costume &amp; Appearance
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> Casual modern
                clothing such as an oversized sweater or jacket with a backpack.
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> Relaxed
                streetwear such as a hoodie or denim jacket.
              </p>
              <img
                src="/stills/set1-costume-reference.jpg"
                alt="Set 1 · Costume Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Dialogue Script – moved below Costume on left */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Dialogue Script
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “Aisha? Wait… is
                that actually you?”
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “Kabir? I can’t
                believe it’s been this long.”
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “Yeah… I guess
                life just happened.”
              </p>
            </div>

          </div>

          <div className="space-y-4">
            {/* Visual Tone & Mood */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Visual Tone &amp; Mood
              </p>
              <p>
                Warm, nostalgic evening atmosphere — slightly awkward yet
                comforting, reflecting both the emotional distance and the
                familiarity between the characters.
              </p>
            </div>

            {/* Cinematography & Lighting */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Cinematography &amp; Lighting
              </p>
              <p>
                <span className="font-semibold">Lighting:</span> Warm café
                lights mixed with soft streetlights.
              </p>
              <p>
                <span className="font-semibold">Camera style:</span> Wide
                establishing shots transitioning into closer shots to emphasise
                emotional reactions.
              </p>
              <img
                src="/stills/set1-lighting-reference.jpg"
                alt="Set 1 · Lighting Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Props (moved to right column to balance layout) */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Props
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Café tables and chairs</li>
                <li>Coffee cups</li>
                <li>Streetlights</li>
                <li>Bags and phones</li>
                <li>Pedestrians walking past</li>
              </ul>
              <img
                src="/stills/set1-props-reference.jpg"
                alt="Set 1 · Props Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Sound & Music */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Sound &amp; Music
              </p>
              <p className="font-semibold">Ambient sounds:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>City traffic</li>
                <li>Distant conversations</li>
                <li>Café chatter</li>
                <li>Footsteps</li>
              </ul>
              <p className="font-semibold pt-1">Music:</p>
              <p>
                Soft instrumental background music introducing a gentle,
                nostalgic tone.
              </p>
            </div>

            {/* Aural Design */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Aural Design
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Footsteps on pavement</li>
                <li>Coffee cups clinking</li>
                <li>Café door opening</li>
                <li>Distant laughter</li>
              </ul>
            </div>

          </div>
        </div>
      </SlideSection>

      {/* SLIDE 9 — SET 1 SCENE DIALOGUES */}
      <SlideSection
        id="slide-9"
        slideNumber={9}
        title="Set 1 · Scene Dialogues"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 1 — Scene Dialogues
          </h3>
          <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-6">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Dialogue Script
            </p>
            <pre className="whitespace-pre-wrap leading-relaxed text-[0.72rem] sm:text-xs text-nightText">
{`SET-1
THE MEETING
EXT. CITY STREET OUTSIDE A CAFE - NIGHT
KABIR spots AISHA across the street and slows down, unsure. He takes a step forward.

KABIR (softly, unsure)
Aisha...?
(beat)
Wait... seriously, tu hi hai na?

AISHA turns, slightly shocked. Her expression softens into a smile.

AISHA (shocked, then smiles)
Kabir?
Wow... main believe hi nahi kar pa rahi... itne saalon baad?

KABIR (slight awkward laugh)
Haan... same. Matlab... this is so random.

AISHA (smiling, observing him)
Tu bilkul waise hi lag raha hai... bas a bit... older.

KABIR (chuckles, looking at her properly)
Wow, thanks. Tu bhi waise hi hai... bas... thodi zyada put together lag rahi hai.

AISHA (laughs lightly)
Trust me, bilkul nahi hoon.

An awkward pause settles in.

KABIR
Toh... abhi Mumbai mein hi hai?

AISHA
Haan... kaafi time se. Tu?

KABIR
Yeah, yahin. Bas... pata nahi kaise kabhi takraaye nahi.

AISHA (shrugs slightly)
Shayad milna aaj hi likha tha.

KABIR (pointing towards cafe)
Uh... agar tu free hai toh... coffee?

AISHA (1-second hesitation, then nods)
Yeah... okay.

INT. CAFE - NIGHT
They sit across from each other, still processing the moment.

KABIR
So... kitne saal ho gaye?

AISHA
Hmm... five? Nahi... wait... almost six.

KABIR (sighs softly)
Damn... itna time ho gaya.

AISHA
Haan... kaafi kuch change ho gaya.

KABIR
Tu bhi change ho gayi hai?

AISHA (thinks for a second)
Shayad... thoda. Ya phir... life ne thoda change kar diya.

KABIR (relates, nodding)
Yeah... life does that.

AISHA (teasing)
Tu bina bataye chale gaya tha.

KABIR (defensive but calm)
Aisa nahi tha... Bas... situation thodi messy ho gayi thi.

AISHA (slightly serious now)
Mere liye bhi thi.

KABIR (softly)
I know... Aur shayad... mujhe rukna chahiye tha.

AISHA (breathes out)
Haan... shayad.

KABIR
Anyway... abhi kya kar rahi hai life mein?

AISHA (smiles a little)
Kaam... survive... repeat. You know... normal adulting.

KABIR (laughs)
Same. Bilkul same.

AISHA (slowly)
It's weird... na?

KABIR
Kya?

AISHA
Itne time baad milna... aur phir bhi aisa lag raha hai jaise...
kuch cheezein bilkul change nahi hui.

KABIR
Haan... kuch cheezein shayad kabhi change nahi hoti.

AISHA (smiles slightly)
Maybe that's not a bad thing.

KABIR
Maybe... not.

FADE OUT.`}
            </pre>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 10 — SET 2 SHOT BREAKDOWN */}
      <SlideSection
        id="slide-10"
        slideNumber={10}
        title="Set 2 · Café Conversation · Shot Breakdown"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 2 — Café Conversation (Shot Breakdown)
          </h3>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Location
            </p>
            <p>Inside a quiet café late in the evening.</p>
          </div>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Scene Description
            </p>
            <p>
              After their unexpected reunion, Aisha and Kabir sit down inside
              the café. The conversation begins awkwardly but slowly becomes
              warmer as they start remembering their childhood and the dreams
              they once shared. This scene marks the emotional transition from
              strangers reconnecting to old friends rediscovering their bond.
            </p>
          </div>

          <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem] pt-2">
            Shot Breakdown
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Shot 1 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 1 — Establishing Interior Shot
              </p>
              <p>
                Wide shot of the café interior showing warm lights, a few
                customers, and Aisha and Kabir sitting across from each other.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set2-location-reference.jpg"
                  alt="Set 2 · Café Location Reference"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 2 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 2 — Conversation Two-Shot
              </p>
              <p>
                Medium two-shot of both characters sitting at the table,
                talking and slowly relaxing.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set1-shot4-cafe-conversation.jpg"
                  alt="Set 1 · Shot 4 — Café Conversation"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 3 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 3 — Emotional Close-Up
              </p>
              <p>
                Close-up of Aisha as she reflects on how life has changed since
                childhood.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set2-shot3-emotional-closeup.jpg"
                  alt="Set 2 · Shot 3 — Emotional Close-Up"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 4 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 4 — The Suggestion
              </p>
              <p>
                Over-the-shoulder shot as Kabir suggests visiting their old
                hangout — “their usual place.”
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set2-shot4-suggestion-moment.jpg"
                  alt="Set 2 · Shot 4 — Suggestion Moment"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 11 — SET 2 SCENE DETAILS */}
      <SlideSection
        id="slide-11"
        slideNumber={11}
        title="Set 2 · Scene Details"
      >
        <div className="grid lg:grid-cols-2 gap-8 text-xs sm:text-sm text-nightTextSoft">
          <div className="space-y-4">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
              Set 2 — Scene Details · Images only for reference
            </h3>
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Location Description
              </p>
              <p className="font-mono text-[0.7rem] text-nightTextSoft/90">
                INT. CAFÉ – NIGHT
              </p>
              <p>
                A cozy café with warm lighting, wooden tables, and soft
                background noise from other customers. The environment feels
                calm and intimate, creating the perfect space for a meaningful
                conversation.
              </p>
              <img
                src="/stills/set2-location-reference.jpg"
                alt="Set 2 · Café Location Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Shot Details (5W1H)
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <span className="font-semibold">Who:</span> Aisha and Kabir.
                </li>
                <li>
                  <span className="font-semibold">What:</span> They sit together
                  and reconnect through conversation about their past.
                </li>
                <li>
                  <span className="font-semibold">Where:</span> Inside a quiet
                  café.
                </li>
                <li>
                  <span className="font-semibold">When:</span> Late evening.
                </li>
                <li>
                  <span className="font-semibold">Why:</span> To rebuild
                  emotional connection and transition the story toward revisiting
                  their childhood memories.
                </li>
                <li>
                  <span className="font-semibold">How:</span> Using medium
                  two-shots for conversation and close-ups to capture emotional
                  expressions.
                </li>
              </ul>
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Costume &amp; Appearance
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> Same casual outfit
                from the previous scene, with a slightly more relaxed posture as
                the conversation becomes comfortable.
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> Casual clothing
                such as a hoodie or jacket, leaning back comfortably as he
                begins joking and reminiscing.
              </p>
              <img
                src="/stills/set1-costume-reference.jpg"
                alt="Set 2 · Costume Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Dialogue Script
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “Do you ever miss
                how simple things used to be?”
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “Yeah… sometimes I
                wish we could go back to those days.”
              </p>
              <p>
                <span className="font-semibold">Kabir (after a pause):</span>{' '}
                “You remember our old adda?”
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Visual Tone &amp; Mood
              </p>
              <p>
                Warm and intimate atmosphere. The mood slowly shifts from
                awkwardness to nostalgia as memories from childhood begin to
                surface.
              </p>
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Cinematography &amp; Lighting
              </p>
              <p>
                <span className="font-semibold">Lighting:</span> Warm yellow
                café lighting creating a cozy and intimate environment.
              </p>
              <p>
                <span className="font-semibold">Camera style:</span> Two-shots
                for dialogue and close-ups for emotional moments.
              </p>
              <img
                src="/stills/set2-lighting-reference.jpg"
                alt="Set 2 · Lighting Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Sound &amp; Music
              </p>
              <p className="font-semibold">Ambient sounds:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Quiet café chatter</li>
                <li>Cups clinking</li>
                <li>Coffee machine sounds</li>
              </ul>
              <p className="font-semibold pt-1">Music:</p>
              <p>Soft instrumental background music with a nostalgic tone.</p>
            </div>
            {/* Props – placed on right to balance with dialogue on left */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Props
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Coffee cups</li>
                <li>Table and chairs</li>
                <li>Phone on table</li>
                <li>Café menu</li>
                <li>Sugar packets</li>
              </ul>
              <img
                src="/stills/set2-props-reference.jpg"
                alt="Set 2 · Props Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Aural Design
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Coffee machine steaming</li>
                <li>Cups being placed on the table</li>
                <li>Quiet conversations in the background</li>
                <li>Door bell sound when customers enter</li>
              </ul>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 12 — SET 2 SCENE DIALOGUES */}
      <SlideSection
        id="slide-12"
        slideNumber={12}
        title="Set 2 · Scene Dialogues"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 2 — Scene Dialogues
          </h3>
          <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-6">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Dialogue Script
            </p>
            <pre className="whitespace-pre-wrap leading-relaxed text-[0.72rem] sm:text-xs text-nightText">
{`SET-2
THE MEETING CONTINUES
INT. CAFE - NIGHT

A quiet cafe with dull lighting. The space feels calm, almost frozen in time.
KABIR and AISHA enter, sit across each other, and an awkward silence lingers.

KABIR (casually trying to start)
So... you wanna take something to drink or eat?

AISHA (sighs, tired)
Nah... I just want to sit down and relax.

KABIR (observing, slightly teasing)
Damn, you look so dead... what is up with the mood? You were so lively back then.

AISHA (sighs)
I am fed up with my job yaar... mujhe nahi banna software engineer. It is just hell.

KABIR (shocked, laughs)
Wait what, loll! I toh love mera job! I am the founder of a company after all.

AISHA
Luck bhai!

KABIR
Well, it was my dream to open a gaming company and stuff... Not just me... us trios dream job, remember!

AISHA
Yaa... how can I even forget.

KABIR
I wonder ke tune kyun nahi choose kiya?

AISHA
Well... I had reasons. I needed to think about everything... the income, how will we manage it and many other things.
Plus... you already know that I am not the person who takes risks.

KABIR
Well, maine liya woh risk... and see, I am the founder of it.
How will you achieve something if you don't take risk?

AISHA (slightly loud)
I KNOW, I KNOW!

AISHA (sighs deeply)
Huhhh... I really wish we could travel back in time... where we were still young and carefree.

KABIR (playful)
Well... main toh abhi bhi hoon.

AISHA
Seriously... are you done now?

KABIR (excited)
Ohh yaa, this reminds me... Do you remember apna adda?
You wanna go for a change, lol? It will bring so many memories of us three.

AISHA (excited)
You know what... not a bad idea.

They exchange a look - something old beginning to return.

CUT TO BLACK.`}
            </pre>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 13 — SET 3 SHOT BREAKDOWN */}
      <SlideSection
        id="slide-13"
        slideNumber={13}
        title="Set 3 · The Usual Place · Shot Breakdown"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 3 — The Usual Place (Shot Breakdown)
          </h3>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Location
            </p>
            <p>
              An abandoned unfinished building that used to be their childhood
              hangout.
            </p>
          </div>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Scene Description
            </p>
            <p>
              After leaving the café, Aisha and Kabir arrive at the place where
              they once spent countless evenings as kids — an unfinished
              construction building that has now become abandoned and scheduled
              for demolition.
            </p>
            <p>
              Curiosity and nostalgia take over, and they decide to sneak
              inside. As they walk through dusty corridors and broken
              staircases, memories of their childhood slowly return.
            </p>
          </div>

          <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem] pt-2">
            Shot Breakdown
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Shot 1 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 1 — Exterior Establishing Shot
              </p>
              <p>
                Wide shot of the abandoned building under the night sky.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set3-location-reference.jpg"
                  alt="Set 3 · Shot 1 — Exterior Building"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 2 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 2 — Entering the Building
              </p>
              <p>
                Medium shot as the two friends push open a broken gate or
                doorway and step inside.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set3-shot2-entering-building.jpg"
                  alt="Set 3 · Shot 2 — Entering Building"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 3 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 3 — Exploring the Interior
              </p>
              <p>
                Tracking shot as they walk through dusty corridors and empty
                rooms, looking around and remembering the past.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set3-shot3-exploring-interior.jpg"
                  alt="Set 3 · Shot 3 — Exploring Interior"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 4 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 4 — Running Up the Stairs
              </p>
              <p>
                Wide or low-angle shot as they run up the staircase laughing
                like they used to when they were kids.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set3-shot4-running-upstairs.jpg"
                  alt="Set 3 · Shot 4 — Running Upstairs"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 14 — SET 3 SCENE DETAILS */}
      <SlideSection
        id="slide-14"
        slideNumber={14}
        title="Set 3 · Scene Details"
      >
        <div className="grid lg:grid-cols-2 gap-8 text-xs sm:text-sm text-nightTextSoft">
          <div className="space-y-4">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
              Set 3 — Scene Details · Images only for reference
            </h3>

            {/* Location Description */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Location Description
              </p>
              <p className="font-mono text-[0.7rem] text-nightTextSoft/90">
                INT. ABANDONED BUILDING – NIGHT
              </p>
              <p>
                An unfinished construction building with exposed concrete walls,
                broken railings, dusty floors, and open staircases. The
                building feels empty and quiet, yet full of memories from the
                past.
              </p>
              <p>
                This place represents their childhood dreams and the time they
                spent together before life became complicated.
              </p>
              <img
                src="/stills/set3-location-reference.jpg"
                alt="Set 3 · Location Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Shot Details (5W1H) */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Shot Details (5W1H)
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <span className="font-semibold">Who:</span> Aisha and Kabir.
                </li>
                <li>
                  <span className="font-semibold">What:</span> They revisit
                  their childhood hangout and begin exploring the abandoned
                  building.
                </li>
                <li>
                  <span className="font-semibold">Where:</span> Inside an
                  unfinished construction building.
                </li>
                <li>
                  <span className="font-semibold">When:</span> Late at night.
                </li>
                <li>
                  <span className="font-semibold">Why:</span> To reconnect with
                  their past and relive childhood memories.
                </li>
                <li>
                  <span className="font-semibold">How:</span> Using wide shots
                  to show the scale of the empty building and tracking shots to
                  follow their exploration.
                </li>
              </ul>
            </div>

            {/* Costume & Appearance */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Costume &amp; Appearance
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> Same casual outfit
                as before, but slightly messy as they move around the dusty
                building.
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> Casual clothing,
                sleeves rolled up or jacket slightly dusty from the environment.
              </p>
              <img
                src="/stills/set3-costume-reference.jpg"
                alt="Set 3 · Costume Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Dialogue Script – moved under Costume on left */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Dialogue Script
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “I can’t believe
                this place is still standing.”
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “We used to spend
                hours here… planning our entire future.”
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “And look at us
                now.”
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Visual Tone & Mood */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Visual Tone &amp; Mood
              </p>
              <p>
                Nostalgic and adventurous. The scene feels slightly mysterious
                but also playful, as the characters begin to behave like kids
                again.
              </p>
            </div>

            {/* Cinematography & Lighting */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Cinematography &amp; Lighting
              </p>
              <p>
                <span className="font-semibold">Lighting:</span> Low light with
                soft moonlight entering through open spaces in the building.
              </p>
              <p>
                <span className="font-semibold">Camera style:</span> Wide shots
                and tracking shots to emphasise exploration and movement.
              </p>
              <img
                src="/stills/set3-lighting-reference.jpg"
                alt="Set 3 · Lighting Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Props – moved to right column */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Props
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Flashlight or phone light</li>
                <li>Broken construction materials</li>
                <li>Old railing and stairs</li>
                <li>Dust and debris on the floor</li>
              </ul>
              <img
                src="/stills/set3-props-reference.jpg"
                alt="Set 3 · Props Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Sound & Music */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Sound &amp; Music
              </p>
              <p className="font-semibold">Ambient sounds:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Footsteps echoing</li>
                <li>Wind passing through empty spaces</li>
                <li>Distant city sounds</li>
              </ul>
              <p className="font-semibold pt-1">Music:</p>
              <p>Soft nostalgic instrumental music that slowly builds.</p>
            </div>

            {/* Aural Design */}
            <div className="space-y-2 border-t border-nightTextSoft/25 pt-3 mt-3">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Aural Design
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Echoing footsteps</li>
                <li>Wind moving through the building</li>
                <li>Distant traffic sounds</li>
                <li>Loose metal or debris shifting</li>
              </ul>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 15 — SET 3 SCENE DIALOGUES */}
      <SlideSection
        id="slide-15"
        slideNumber={15}
        title="Set 3 · Scene Dialogues"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 3 — Scene Dialogues
          </h3>
          <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-6">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Dialogue Script
            </p>
            <pre className="whitespace-pre-wrap leading-relaxed text-[0.72rem] sm:text-xs text-nightText">
{`SET-3
THE ENTRANCE
INT. ABANDONED BUILDING - LATE EVENING

KABIR
Arre yaar, this gate sounds like my knees every time I try to get up from the sofa. Bilkul khatara condition.

AISHA
Shut up, uncle. I can't believe we're actually doing this.
If the cops catch us, I'm telling them you kidnapped me.

KABIR
Please, tujhe kaun uthayega? They'd pay me to take you back in ten minutes.

AISHA
I can't believe this place is still standing. We used to spend hours here... planning our entire future.
Pure world domination ka plan tha hamara.

KABIR (kicking a crushed juice box)
And look at us now. Duniya dominate karni thi, aur ab ek dhang ki Excel sheet nahi banti.

INT. MAIN HALL - CONTINUOUS

AISHA (tracing a stick figure drawing)
Look at this. Uska masterpiece, bechaara, artist banna chahta tha, accountant ban gaya.

KABIR
I wish he was here too. Standing right here, probably complaining that his expensive sneakers are getting dusty.

AISHA
To this day, I don't even know what the fight was about. Bas, ego ka chakkar tha ya kya?

KABIR
I don't think anyone knows. It's like we just... expired. Dosti ki warranty khatam ho gayi.
It feels weird being the 'Two Musketeers' instead of three.

THE CHASE
INT. MAIN HALL / STAIRWELL - CONTINUOUS

AISHA
Hey. Remember the 'King of the Hill' rule?

KABIR
Oh no. Aisha. Haddiyan toot jayengi.

AISHA (already moving)
Last one to the roof is a loser for life!

KABIR
Wait! Cheating hai yeh! I have a laptop bag on me!

AISHA (laughing)
Move your old bones, Kabir! Jaldi kar, varna bhoot pakad lega!

KABIR (sprinting)
If I die here, tell my mom I died doing something heroic, not racing a crazy girl in a construction site!

FADE OUT.`}
            </pre>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 16 — SET 4 SHOT BREAKDOWN */}
      <SlideSection
        id="slide-16"
        slideNumber={16}
        title="Set 4 · Chaos · Shot Breakdown"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 4 — Chaos (Shot Breakdown)
          </h3>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Location
            </p>
            <p>Inside the abandoned building.</p>
          </div>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Scene Description
            </p>
            <p>
              While exploring the building and reliving childhood memories, the
              two friends accidentally trigger a security alarm. The quiet
              nostalgic atmosphere instantly turns chaotic as they panic and try
              to escape without getting caught.
            </p>
            <p>
              Despite the tension, their reactions become funny and childish,
              reminding them of the reckless adventures they had as kids.
            </p>
          </div>

          <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem] pt-2">
            Shot Breakdown
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Shot 1 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 1 — Alarm Triggered
              </p>
              <p>
                Close-up of a blinking alarm light as the loud security alarm
                suddenly starts.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set4-shot1-alarm-light-closeup.jpg"
                  alt="Set 4 · Shot 1 — Alarm Light Close-Up"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 2 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 2 — Panic Reaction
              </p>
              <p>
                Medium shot of Aisha and Kabir reacting in shock and confusion.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set4-shot2-panic-reaction.jpg"
                  alt="Set 4 · Shot 2 — Panic Reaction"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 3 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 3 — Running Through the Corridor
              </p>
              <p>
                Tracking shot of them running through the dusty corridor trying
                to find an exit.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set4-shot3-running-corridor.jpg"
                  alt="Set 4 · Shot 3 — Running Through Corridor"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 4 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 4 — Hiding and Laughing
              </p>
              <p>
                Wide shot as they hide behind a wall or pillar, whisper arguing
                and then laughing uncontrollably.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set4-shot4-hiding-laughing.jpg"
                  alt="Set 4 · Shot 4 — Hiding & Laughing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 17 — SET 4 SCENE DETAILS */}
      <SlideSection
        id="slide-17"
        slideNumber={17}
        title="Set 4 · Scene Details"
      >
        <div className="grid lg:grid-cols-2 gap-8 text-xs sm:text-sm text-nightTextSoft">
          <div className="space-y-4">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
              Set 4 — Scene Details · Images only for reference
            </h3>

            {/* Location Description */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Location Description
              </p>
              <p className="font-mono text-[0.7rem] text-nightTextSoft/90">
                INT. ABANDONED BUILDING – NIGHT
              </p>
              <p>
                The same abandoned building interior, but now the atmosphere
                feels tense and chaotic. The blinking alarm light and echoing
                alarm sound transform the quiet nostalgic setting into a moment
                of panic and urgency.
              </p>
              <img
                src="/stills/set4-location-reference.jpg"
                alt="Set 4 · Location Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Shot Details (5W1H) */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Shot Details (5W1H)
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <span className="font-semibold">Who:</span> Aisha and Kabir.
                </li>
                <li>
                  <span className="font-semibold">What:</span> They accidentally
                  trigger a security alarm and attempt to escape the building.
                </li>
                <li>
                  <span className="font-semibold">Where:</span> Inside the
                  abandoned building.
                </li>
                <li>
                  <span className="font-semibold">When:</span> Late night.
                </li>
                <li>
                  <span className="font-semibold">Why:</span> This moment adds
                  tension and humor while reinforcing their playful childhood
                  dynamic.
                </li>
                <li>
                  <span className="font-semibold">How:</span> Fast-paced shots
                  and tracking movement to capture the sudden chaos.
                </li>
              </ul>
            </div>

            {/* Costume & Appearance */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Costume &amp; Appearance
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> Slightly messy
                appearance from running and exploring.
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> Jacket or hoodie
                slightly dusty, showing the physical action of the scene.
              </p>
              <img
                src="/stills/set3-costume-reference.jpg"
                alt="Set 4 · Costume Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Dialogue Script – moved under Costume on left */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Dialogue Script
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “Did you just
                trigger the alarm?!”
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “I didn’t touch
                anything!”
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “We are definitely
                getting arrested tonight!”
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> “Relax… just run!”
              </p>
            </div>

            {/* Aural Design – moved under Dialogue on left (Slide 14 only) */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Aural Design
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Loud alarm ringing</li>
                <li>Fast footsteps</li>
                <li>Heavy breathing</li>
                <li>Whispered arguments</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            {/* Visual Tone & Mood */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Visual Tone &amp; Mood
              </p>
              <p>
                Chaotic yet humorous. The tension of getting caught is balanced
                by their laughter and childish behavior.
              </p>
            </div>

            {/* Cinematography & Lighting */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Cinematography &amp; Lighting
              </p>
              <p>
                <span className="font-semibold">Lighting:</span> Dim interior
                lighting with flashing red alarm light.
              </p>
              <p>
                <span className="font-semibold">Camera style:</span> Handheld
                camera and quick cuts to emphasise panic and movement.
              </p>
              <img
                src="/stills/set4-lighting-reference.jpg"
                alt="Set 4 · Lighting Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Props – moved to right column */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Props
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Security alarm light</li>
                <li>Broken walls or pillars for hiding</li>
                <li>Staircases and corridors</li>
                <li>Dust and debris</li>
              </ul>
              <img
                src="/stills/set4-props-reference.jpg"
                alt="Set 4 · Props Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Sound & Music */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Sound &amp; Music
              </p>
              <p className="font-semibold">Ambient sounds:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Loud alarm sound</li>
                <li>Running footsteps</li>
                <li>Echoes in the building</li>
              </ul>
              <p className="font-semibold pt-1">Music:</p>
              <p>Fast-paced playful instrumental music.</p>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 18 — SET 4 SCENE DIALOGUES */}
      <SlideSection
        id="slide-18"
        slideNumber={18}
        title="Set 4 · Scene Dialogues"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 4 — Scene Dialogues
          </h3>
          <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-6">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Dialogue Script
            </p>
            <pre className="whitespace-pre-wrap leading-relaxed text-[0.72rem] sm:text-xs text-nightText">
{`SET-4
CHAOS
INT. ABANDONED BUILDING - LATE EVENING

AISHA (panting)
Wait... wait... rukjaa!! I can't breathe...

KABIR (intrigued, pointing)
Woh kya hai?? I see a blinking light... ooo and a red button next to it... FUN!

AISHA (serious tone)
Bro, mat na yaar. That's not fun or anything to be messed with, so don't even think about it!!

KABIR (hands in his pocket)
Nah... chill yaar, obviously I won't be pressing the BIG RED BUTTON that isn't supposed to be pressed.

AISHA (warily)
I hope you're being serious right now. We can't afford being caught.

AISHA (serious tone)
KABIR, don't just don't...

KABIR (laughs)
Haha, I'm just kidding bro. I really think you need to chill a bit.
Bade hogaye hai hum, all these things are too silly at this age.

AISHA (sighs)
Thank God, thoda toh realisation hai there mai.

KABIR (smirking)
SIKE!

Alarms start blaring.

AISHA (shouts)
What have you done??

KABIR (smiling)
This is the part where we start running yaar!!

AISHA (panting)
Teri masti abhi tak gayi nahi na? I don't want to get arrested man...

KABIR (laughing)
Kabhi nahi jayegi.

KABIR
Jaldi bhag, waha chup sakte hai.

AISHA (panting)
Kyu keeda karta hai tu? Ek din ye aadat tujhe bhari padega... shaayad aaj hi hai woh din.

KABIR (giggling)
Relaxx, tu tension bohot leri hai. You were so carefree back then, remember all our shenanigans from that time?

AISHA
Ha yaar, those were the days... I really miss us. Woh hota toh we would've been complete aaj. Hum aur apna adda.

Both smile as the alarm suddenly stops.

FADE OUT.`}
            </pre>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 19 — SET 5 SHOT BREAKDOWN */}
      <SlideSection
        id="slide-19"
        slideNumber={19}
        title="Set 5 · The Reunion · Shot Breakdown"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 5 — The Reunion (Shot Breakdown)
          </h3>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Location
            </p>
            <p>Outside the abandoned building at sunrise.</p>
          </div>

          <div className="space-y-2">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Scene Description
            </p>
            <p>
              After the chaotic attempt to escape the building, Aisha and Kabir
              finally step outside. The night is ending and the sky slowly
              begins to brighten. The two sit quietly, reflecting on the
              memories and conversations they shared.
            </p>
            <p>
              Just as they prepare to leave, a familiar voice calls out from
              behind them — the voice of the third friend they had been talking
              about all night.
            </p>
          </div>

          <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem] pt-2">
            Shot Breakdown
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Shot 1 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 1 — Sunrise Establishing Shot
              </p>
              <p>
                Wide shot of the abandoned building as the sky begins to
                brighten with early morning light.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set5-location-reference.jpg"
                  alt="Set 5 · Shot 1 — Sunrise Establishing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 2 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 2 — Quiet Reflection
              </p>
              <p>
                Medium shot of Aisha and Kabir sitting outside the building,
                watching the sunrise.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set5-shot2-quiet-reflection.jpg"
                  alt="Set 5 · Shot 2 — Quiet Reflection"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 3 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 3 — The Voice Behind Them
              </p>
              <p>
                Over-the-shoulder shot as they hear someone speak and slowly
                turn around.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set5-shot3-turning-around.jpg"
                  alt="Set 5 · Shot 3 — Turning Around"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Shot 4 */}
            <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-5">
              <p className="font-display tracking-[0.22em] text-xs text-nightText uppercase">
                Shot 4 — The Reveal
              </p>
              <p>
                Wide shot revealing their third friend standing behind them as
                they begin laughing in surprise.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-beigeMuted/35 shadow-glow-amber/40">
                <img
                  src="/stills/set5-shot4-reunion-reveal.jpg"
                  alt="Set 5 · Shot 4 — Reunion Reveal"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 20 — SET 5 SCENE DETAILS */}
      <SlideSection
        id="slide-20"
        slideNumber={20}
        title="Set 5 · Scene Details"
      >
        <div className="grid lg:grid-cols-2 gap-8 text-xs sm:text-sm text-nightTextSoft">
          <div className="space-y-4">
            <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
              Set 5 — Scene Details · Images only for reference
            </h3>

            {/* Location Description */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Location Description
              </p>
              <p className="font-mono text-[0.7rem] text-nightTextSoft/90">
                EXT. ABANDONED BUILDING – SUNRISE
              </p>
              <p>
                The outside of the abandoned building just before sunrise. The
                sky slowly brightens, creating a peaceful and hopeful
                atmosphere after the long night.
              </p>
              <p>
                This location represents the emotional closure of the story and
                the beginning of a renewed friendship.
              </p>
              <img
                src="/stills/set5-location-reference.jpg"
                alt="Set 5 · Location Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Shot Details (5W1H) */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Shot Details (5W1H)
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <span className="font-semibold">Who:</span> Aisha, Kabir, and
                  their third friend Rohan.
                </li>
                <li>
                  <span className="font-semibold">What:</span> Aisha and Kabir
                  leave the building and unexpectedly reunite with their
                  long-lost friend.
                </li>
                <li>
                  <span className="font-semibold">Where:</span> Outside the
                  abandoned building.
                </li>
                <li>
                  <span className="font-semibold">When:</span> Early morning at
                  sunrise.
                </li>
                <li>
                  <span className="font-semibold">Why:</span> To resolve the
                  emotional tension of the story and restore the friendship
                  between the three characters.
                </li>
                <li>
                  <span className="font-semibold">How:</span> Using wide shots
                  to emphasise the peaceful sunrise and emotional reactions.
                </li>
              </ul>
            </div>

            {/* Costume & Appearance */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Costume &amp; Appearance
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> Casual clothing
                slightly dusty from the night’s adventure.
              </p>
              <p>
                <span className="font-semibold">Kabir:</span> Relaxed casual
                outfit showing signs of the chaotic night.
              </p>
              <p>
                <span className="font-semibold">Rohan:</span> Simple casual
                clothing that reflects familiarity but also shows the passage of
                time.
              </p>
              <img
                src="/stills/set5-costume-reference.jpg"
                alt="Set 5 · Costume Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Dialogue Script – moved under Costume on left */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Dialogue Script
              </p>
              <p>
                <span className="font-semibold">Voice from behind:</span> “You
                guys still come here?”
              </p>
              <p>(Aisha and Kabir turn around.)</p>
              <p>
                <span className="font-semibold">Kabir:</span> “No way…”
              </p>
              <p>
                <span className="font-semibold">Aisha:</span> “Rohan?”
              </p>
              <p>(The three laugh as the tension disappears.)</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Visual Tone & Mood */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Visual Tone &amp; Mood
              </p>
              <p>
                Calm, reflective, and hopeful. The sunrise symbolises a new
                beginning and the restoration of their friendship.
              </p>
            </div>

            {/* Cinematography & Lighting */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Cinematography &amp; Lighting
              </p>
              <p>
                <span className="font-semibold">Lighting:</span> Soft natural
                sunrise lighting creating a warm glow.
              </p>
              <p>
                <span className="font-semibold">Camera style:</span> Wide
                establishing shots combined with medium reaction shots.
              </p>
              <img
                src="/stills/set5-lighting-reference.jpg"
                alt="Set 5 · Lighting Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Props – moved to right column */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Props
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Abandoned building exterior</li>
                <li>Staircase entrance</li>
                <li>Small debris or construction materials</li>
                <li>Personal bags</li>
              </ul>
              <img
                src="/stills/set5-props-reference.jpg"
                alt="Set 5 · Props Reference"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Sound & Music */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Sound &amp; Music
              </p>
              <p className="font-semibold">Ambient sounds:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Morning birds</li>
                <li>Soft wind</li>
                <li>Distant city waking up</li>
              </ul>
              <p className="font-semibold pt-1">Music:</p>
              <p>
                Gentle emotional instrumental music building toward the reunion
                moment.
              </p>
            </div>

            {/* Aural Design */}
            <div className="space-y-2">
              <p className="uppercase tracking-[0.22em] text-amberSoft/90">
                Aural Design
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Birds chirping</li>
                <li>Soft wind</li>
                <li>Quiet footsteps</li>
                <li>Friends laughing</li>
              </ul>
            </div>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 21 — SET 5 SCENE DIALOGUES */}
      <SlideSection
        id="slide-21"
        slideNumber={21}
        title="Set 5 · Scene Dialogues"
      >
        <div className="space-y-6 text-xs sm:text-sm text-nightTextSoft">
          <h3 className="font-serifDisplay text-2xl sm:text-3xl text-amberSoft">
            Set 5 — Scene Dialogues
          </h3>
          <div className="space-y-3 bg-white/5 border border-nightTextSoft/20 rounded-3xl p-4 sm:p-6">
            <p className="uppercase tracking-[0.22em] text-amberSoft/90 text-[0.7rem]">
              Dialogue Script
            </p>
            <pre className="whitespace-pre-wrap leading-relaxed text-[0.72rem] sm:text-xs text-nightText">
{`SET-5
THE REUNION
EXT. ABANDONED BUILDING - EARLY MORNING (SUNRISE)

AISHA (soft laugh, tired)
Yaar... we actually did this... hum sach mein andar ghus gaye.

KABIR (smirking)
Tu hi bol rahi thi - "I need some adventure in life." Ab mil gaya na adventure?

AISHA
Haan... but alarm wala part was definitely not part of the plan.

KABIR (calmly)
Kaafi time ho gaya... aise baith ke chill karte hue, no stress, no pressure.

AISHA (softly)
Haan... pehle toh yeh normal tha... roz ka scene.
Everything was so simple... bas milna, bakchodi karna, time pass karna...

KABIR
Aur Rohan ka nonstop bakwaas sunna.

ROHAN (O.S., teasing)
Goa shift toh nahi hua... but tum dono bina bataye yahan shift ho gaye kya?

AISHA (whispers)
Kabir... tune suna?

KABIR (quietly)
Haan...

AISHA (shocked)
Rohan...?

ROHAN (grinning)
Haan... same old me. Original version.

KABIR
Bhai! Tu yahan kya kar raha hai?!

ROHAN
Main toh yahin tha... tum log hi life mein busy ho gaye.

AISHA (smiling, slightly teary)
Shut up... tu hi gayab ho gaya tha.

ROHAN
Arre I texted, okay? Tum log reply nahi dete the.

KABIR
Haan haan... nice excuse.

ROHAN
Waise... alarm kisne trigger kiya?

AISHA (pointing instantly)
Isne. Obviously.

KABIR
Aye! Bilkul jhooth hai.

ROHAN (laughing)
Good to see... kuch cheezein bilkul same hi hain.

AISHA (softly)
Shayad... some things are not meant to change.

KABIR
Jaise yeh...

ROHAN
...aur yeh place.

They walk away together.

AISHA (softly)
Lagta hai... this place is not ours anymore.

KABIR
Haan... but yahin se toh everything started.

ROHAN
Aur ab... it's someone else's turn.

The end.`}
            </pre>
          </div>
        </div>
      </SlideSection>

      {/* SLIDE 22 — FINAL QUOTE / CLOSING */}
      <SlideSection
        id="slide-22"
        slideNumber={22}
        title="Final Quote · Closing"
        align="center"
        scrollable={false}
      >
        <div className="relative h-full flex flex-col items-center justify-center px-3 sm:px-6">
          {/* softer closing star halo */}
          <div className="pointer-events-none absolute -inset-40 bg-[radial-gradient(circle_at_50%_15%,rgba(199,210,254,0.35),transparent_65%),radial-gradient(circle_at_50%_100%,rgba(15,23,42,0.85),transparent_70%)] opacity-60 blur-2xl" />

          <div className="relative mt-8 space-y-6">
            <p className="font-serifDisplay text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-nightText leading-relaxed">
              “Sometimes all it takes is one night
              <br />
              to bring back a lifetime.”
            </p>
            <p className="font-serifDisplay text-lg sm:text-xl md:text-2xl text-nightTextSoft leading-relaxed">
              “In the end, we don’t return to places — we return to the people
              who made them home.”
            </p>
          </div>

          <div className="relative w-full max-w-lg mt-10 opacity-75">
            <img
              src="/stills/final-frame-three-friends-morning-sky.jpg"
              alt="Final Frame — Three friends walking away under morning sky"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </SlideSection>
    </div>
  );
};

export default App;
