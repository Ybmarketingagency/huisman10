import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

const services = [
  {
    name: 'Renovlies',
    href: '/diensten/renovlies-specialist',
    img: 'https://imgur.com/130MQxa.jpg',
  },
  {
    name: 'Nieuwbouw',
    href: '/nieuwbouw',
    img: 'https://imgur.com/TnZinVI.jpg',
  },
  {
    name: 'Airless spuiten',
    href: '/diensten/airless-specialist',
    img: 'https://imgur.com/USExe76.jpg',
  },
  {
    name: 'Zolderplaten afwerking',
    href: '/diensten/zolderplaten',
    img: 'https://imgur.com/KMMc5gM.jpg',
  },
  {
    name: 'Stukadoor',
    href: '/diensten/stukadoor',
    img: 'https://imgur.com/7ZXYxvt.jpg',
  },
  {
    name: 'Schilderwerk binnen en buiten',
    href: '/diensten/binnen-schilderwerk',
    img: 'https://imgur.com/iW8Qv5n.jpg',
  },
];

const ServiceTiles = () => {
  return (
    <section className="bg-stone-100 py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4">

        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-emerald-700">
            Waar kunnen wij u mee helpen?
          </h2>
          <div className="w-24 h-1 bg-emerald-700 mx-auto rounded-full mt-3" />
        </div>

        {/* Service Grid — photo tiles */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-3">
          {services.map((service) => (
            <Link
              key={service.name}
              to={service.href}
              className="relative flex flex-col items-center justify-end overflow-hidden rounded-2xl aspect-square hover:scale-105 transition-transform duration-200 group shadow-md"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: `url('${service.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <span className="relative z-10 text-white text-xs text-center leading-tight font-semibold px-2 pb-2 drop-shadow">
                {service.name}
              </span>
            </Link>
          ))}
        </div>

        {/* "Not listed?" tile */}
        <a
          href="#contact"
          className="flex items-center justify-center gap-3 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-8 transition-all duration-200 hover:scale-[1.02] group w-full shadow-sm"
        >
          <div className="w-10 h-10 bg-emerald-700 group-hover:bg-emerald-600 rounded-xl flex items-center justify-center transition-colors duration-200 flex-shrink-0">
            <HelpCircle className="w-5 h-5 text-white" />
          </div>
          <span className="text-gray-800 text-sm md:text-base font-medium">
            Staat uw dienst er niet bij? Vraag het ons
          </span>
        </a>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/diensten/binnen-schilderwerk"
            className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold py-4 px-7 rounded-xl transition-colors duration-200 text-center text-sm md:text-base shadow-lg"
          >
            Ik wil mijn muren/plafond laten schilderen
          </Link>
          <Link
            to="/diensten/behanger-inhuren"
            className="bg-white hover:bg-gray-100 text-emerald-800 font-semibold py-4 px-7 rounded-xl transition-colors duration-200 text-center text-sm md:text-base shadow-lg border-2 border-emerald-700"
          >
            Ik wil mijn muren/plafond laten behangen
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ServiceTiles;
