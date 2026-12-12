import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Hammer, Layers, PaintRoller, SprayCan, Sparkles, Home } from 'lucide-react';

const flyers = [
  {
    eyebrow: 'Nieuwbouwwoningen',
    title: 'Van ruwe wand naar strak eindresultaat',
    intro: 'Wij nemen de complete wandafwerking van uw nieuwbouwwoning over, van kale steen tot geschilderde muur.',
    img: '/images/nieuwbouw-woning.webp',
    alt: 'Strak afgewerkte woonkamer in een nieuwbouwwoning',
    steps: [
      { icon: Hammer, text: 'Wanden schuren en repareren' },
      { icon: Layers, text: 'Renovlies aanbrengen' },
      { icon: PaintRoller, text: 'Dekkend sauzen in de gewenste kleur' },
    ],
    badge: 'Naadloos afgekit · Strak afgewerkt',
    link: '/nieuwbouw',
    linkLabel: 'Meer over nieuwbouw',
  },
  {
    eyebrow: 'Ook voor houten zolderkappen',
    title: 'Professioneel spuitwerk voor een strak en egaal resultaat',
    intro: 'Wij spuiten zolderkappen die met hout zijn afgewerkt, inclusief balken en dakbeschot.',
    img: '/images/zolderkap-spuiten.webp',
    alt: 'Vakman spuit een houten zolderkap wit met een verfspuit',
    steps: [
      { icon: SprayCan, text: 'Balken, dakbeschot en plafond in één gang' },
      { icon: Sparkles, text: 'Egaal spuitwerk, zonder rolstructuur' },
      { icon: Home, text: 'Geschikt voor nieuwbouw en renovatie' },
    ],
    badge: 'Alles afgeplakt · Netjes opgeleverd',
    link: '/diensten/zolderplaten',
    linkLabel: 'Meer over zolderafwerking',
  },
];

const Hero = () => {
  return (
    <div className="relative w-full">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://imgur.com/3NM402m.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full pt-28 pb-14 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Title */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-lg">
              Huisman Wandafwerking
            </h1>
            <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full mb-4" />
            <p className="text-white text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Specialist in wandafwerking voor nieuwbouw en renovatie. Strakke wanden,
              plafonds en zolderkappen, opgeleverd zoals afgesproken.
            </p>
          </div>

          {/* Flyer cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {flyers.map((flyer) => (
              <article
                key={flyer.eyebrow}
                className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              >
                <div className="relative">
                  <img
                    src={flyer.img}
                    alt={flyer.alt}
                    width={1200}
                    height={500}
                    loading="eager"
                    className="w-full h-48 md:h-56 object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-emerald-700 text-white text-[11px] md:text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                    {flyer.eyebrow}
                  </span>
                </div>

                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <h2 className="text-xl md:text-2xl font-bold text-emerald-700 leading-snug mb-3">
                    {flyer.title}
                  </h2>
                  <p className="text-gray-700 mb-5 leading-relaxed">{flyer.intro}</p>

                  <ul className="space-y-3 mb-5">
                    {flyer.steps.map((step) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.text} className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </span>
                          <span className="text-gray-800 font-medium text-sm md:text-base">
                            {step.text}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-emerald-800 mb-6">
                    {flyer.badge}
                  </div>

                  <div className="mt-auto">
                    <Link
                      to="/offerte"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-5 rounded-xl transition-colors duration-200 shadow-md text-base"
                    >
                      Gratis offerte aanvragen
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={flyer.link}
                      className="mt-3 w-full inline-flex items-center justify-center gap-1.5 text-emerald-700 hover:text-emerald-600 font-semibold text-sm hover:underline"
                    >
                      {flyer.linkLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Contact bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <a
              href="tel:0783690154"
              className="inline-flex items-center gap-2 text-white text-lg font-semibold opacity-90 hover:opacity-100 transition-opacity"
            >
              <Phone className="w-5 h-5" />
              078-3690154
            </a>
            <span className="hidden sm:block w-px h-6 bg-white/25" />
            <a
              href="mailto:info@huismanwandafwerking.nl"
              className="text-white opacity-80 hover:opacity-100 transition-opacity"
            >
              info@huismanwandafwerking.nl
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
