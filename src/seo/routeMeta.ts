export const SITE_URL = 'https://huismanwandafwerking.nl';
export const SITE_NAME = 'Huisman Wandafwerking';
export const DEFAULT_IMAGE = 'https://i.imgur.com/3NM402m.jpg';

export interface PageMeta {
  title: string;
  description: string;
}

export const DEFAULT_META: PageMeta = {
  title: 'Huisman Wandafwerking | Renovlies, glasweefsel en schilderwerk',
  description:
    'Specialist in wandafwerking voor nieuwbouw en renovatie: renovlies, glasweefsel, behang, schilderwerk en zolderkappen. Vraag vrijblijvend een offerte aan.',
};

export const ROUTE_META: Record<string, PageMeta> = {
  '/': DEFAULT_META,
  '/offerte': {
    title: 'Offerte aanvragen | Huisman Wandafwerking',
    description:
      'Vraag in vier korte stappen een vrijblijvende offerte aan voor renovlies, glasweefsel, schilderwerk, stucwerk of microcement. Binnen 24 uur reactie.',
  },
  '/diensten/renovlies': {
    title: 'Renovliesbehang laten aanbrengen | Huisman Wandafwerking',
    description:
      'Renovliesbehang is strak, naadloos en direct schilderklaar. Een voordelig alternatief voor stucwerk, aangebracht door ons eigen team. Vraag een offerte aan.',
  },
  '/diensten/renovlies-specialist': {
    title: 'Renovlies nieuwbouw: plaatsen en sausen | Huisman Wandafwerking',
    description:
      'Het complete renovliespakket voor nieuwbouwwoningen: wanden schuren, renovlies aanbrengen en dekkend verven met Sigma muurverf. Geen aanbetaling.',
  },
  '/diensten/glasweefsel': {
    title: 'Glasweefselbehang laten aanbrengen | Huisman Wandafwerking',
    description:
      'Glasweefselbehang is sterk, scheuroverbruggend en meermaals overschilderbaar. Geschikt voor wanden en plafonds in nieuwbouw en renovatie.',
  },
  '/diensten/glasweefsel-specialist': {
    title: 'Glasweefsel aanbrengen en schilderen | Huisman Wandafwerking',
    description:
      'Glasweefsel plaatsen en dekkend sausen in een pakket, met Sigma muurverf schrobklasse 1. Keuze uit meerdere kleuren, geen aanbetaling.',
  },
  '/diensten/behanger-inhuren': {
    title: 'Behanger inhuren | Huisman Wandafwerking',
    description:
      'Laat uw eigen behang naadloos en strak aanbrengen door een ervaren behanger. Van advies tot afwerking, voor grote en kleine projecten.',
  },
  '/diensten/behanger-specialist': {
    title: 'Behanger voor normaal, luxe en speciaal behang | Huisman',
    description:
      'Onze behangers werken met normaal, luxe en speciaal behang. Strak en vakkundig aangebracht, in woningen en bedrijfspanden.',
  },
  '/diensten/behangploeg': {
    title: 'Behangploeg inhuren | Huisman Wandafwerking',
    description:
      'Een complete behangploeg voor grote oppervlaktes. Tot 500 m2 renovlies per dag, ideaal voor nieuwbouwprojecten en aannemers.',
  },
  '/diensten/binnen-schilderwerk': {
    title: 'Binnenschilderwerk | Huisman Wandafwerking',
    description:
      'Wanden, plafonds en houtwerk binnen laten schilderen. Strak en duurzaam schilderwerk met hoogwaardige verf, netjes afgeplakt en opgeleverd.',
  },
  '/diensten/zolderplaten': {
    title: 'Zolderplaten afwerken en spuiten | Huisman Wandafwerking',
    description:
      'Zolderplaten, balken en dakbeschot egaal afwerken met airless spuitwerk. Geen rolstructuur, alles netjes afgeplakt en opgeleverd.',
  },
  '/diensten/airless-spuiten': {
    title: 'Airless spuiten | Huisman Wandafwerking',
    description:
      'Wanden en plafonds airless spuiten: snel, egaal en zonder strepen. Ideaal voor grote oppervlaktes in nieuwbouw en renovatie.',
  },
  '/diensten/airless-specialist': {
    title: 'Airless spuitwerk specialist | Huisman Wandafwerking',
    description:
      'Egaal, snel en streeploos spuitwerk voor wanden en plafonds. Wij plakken alles netjes af en leveren strak op.',
  },
  '/diensten/vescom': {
    title: 'Vescom behang laten aanbrengen | Huisman Wandafwerking',
    description:
      'Vescom wandbekleding is slijtvast, onderhoudsarm en tijdloos. Laat uw Vescom behang vakkundig aanbrengen door onze behangers.',
  },
  '/diensten/stukadoor': {
    title: 'Stukadoor inhuren | Huisman Wandafwerking',
    description:
      'Strakke wanden en plafonds door een ervaren stukadoor. Behangklaar stucwerk, reparatie van scheuren en voorbereidend werk voor schilderwerk.',
  },
  '/diensten/plafond-spuiten': {
    title: 'Plafond en wanden spuiten | Huisman Wandafwerking',
    description:
      'Plafonds en wanden egaal spuiten zonder strepen. Snel klaar, weinig overlast en een strak resultaat in nieuwbouw en renovatie.',
  },
  '/nieuwbouw': {
    title: 'Wandafwerking nieuwbouw | Huisman Wandafwerking',
    description:
      'Complete wandafwerking voor nieuwbouwwoningen: van ruw beton tot geschilderde muur. Renovlies, glasweefsel, kitwerk en schilderwerk in een pakket.',
  },
  '/projectbouw': {
    title: 'Projectbouw en grootschalige afwerking | Huisman',
    description:
      'Partner voor aannemers en projectontwikkelaars. Wand- en plafondafwerking op grote schaal, met eigen vakmensen en een vaste planning.',
  },
};
