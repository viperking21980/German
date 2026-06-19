// "Can-Do" self-assessment descriptors per CEFR level, based on the Council of
// Europe self-assessment grid (the standard the Goethe certificates use).
// Each level lists what you should be able to do across the five skills, plus
// the grammar milestones that level expects.

export const CANDO = {
  A1: {
    name: "Breakthrough — Beginner",
    blurb:
      "You can handle the absolute basics: introduce yourself, ask and answer simple personal questions, and cope with very slow, clear speech.",
    skills: {
      "Listening": [
        "Recognise familiar words and very basic phrases about yourself, your family and immediate surroundings when people speak slowly and clearly.",
      ],
      "Reading": [
        "Understand familiar names, words and very simple sentences, e.g. on notices, posters and in catalogues.",
      ],
      "Spoken interaction": [
        "Interact in a simple way if the other person repeats or rephrases slowly and helps you.",
        "Ask and answer simple questions about familiar topics or immediate needs.",
      ],
      "Spoken production": [
        "Use simple phrases and sentences to describe where you live and the people you know.",
      ],
      "Writing": [
        "Write a short, simple postcard; fill in forms with personal details (name, nationality, address).",
      ],
    },
    grammar: [
      "Present tense of regular verbs, sein and haben",
      "Articles and gender, accusative case",
      "Modal verbs, kein/nicht negation",
      "W-questions and yes/no questions, position-2 word order",
    ],
  },

  A2: {
    name: "Waystage — Elementary",
    blurb:
      "You can deal with routine, everyday situations: shopping, directions, simple exchanges about familiar matters, and talk about your past in simple terms.",
    skills: {
      "Listening": [
        "Understand phrases and high-frequency vocabulary about personal and family matters, shopping, local area, employment.",
        "Catch the main point in short, clear, simple messages and announcements.",
      ],
      "Reading": [
        "Read short, simple texts; find specific, predictable information in everyday material (ads, menus, timetables); understand short personal letters.",
      ],
      "Spoken interaction": [
        "Communicate in simple, routine tasks requiring a direct exchange of information on familiar topics.",
        "Handle very short social exchanges, even if you can't usually keep the conversation going yourself.",
      ],
      "Spoken production": [
        "Use a series of phrases to describe your family, living conditions, education and present/recent job.",
      ],
      "Writing": [
        "Write short, simple notes and messages; write a simple personal letter, e.g. saying thank you.",
      ],
    },
    grammar: [
      "Perfekt (spoken past), Präteritum of sein/haben/modals",
      "Dative case and two-way prepositions",
      "Comparative and superlative",
      "Subordinate clauses (weil, dass, wenn), reflexive verbs",
    ],
  },

  B1: {
    name: "Threshold — Intermediate",
    blurb:
      "You're an independent user: you can cope with most travel situations, talk about familiar topics and experiences, and give reasons and opinions.",
    skills: {
      "Listening": [
        "Understand the main points of clear standard speech on familiar matters (work, school, leisure).",
        "Understand the main point of many radio/TV programmes on current or personal-interest topics when delivered slowly and clearly.",
      ],
      "Reading": [
        "Understand texts that consist mainly of everyday or job-related language; understand the description of events, feelings and wishes in personal letters.",
      ],
      "Spoken interaction": [
        "Deal with most situations likely to arise while travelling in a German-speaking area.",
        "Enter unprepared into conversation on familiar topics (family, hobbies, work, travel, current events).",
      ],
      "Spoken production": [
        "Connect phrases to describe experiences, dreams, hopes and ambitions; briefly give reasons and explanations for opinions and plans; narrate a story.",
      ],
      "Writing": [
        "Write simple connected text on familiar topics; write personal letters describing experiences and impressions.",
      ],
    },
    grammar: [
      "Präteritum (narrative past), adjective declension",
      "Konjunktiv II (würde/wäre/hätte), the passive",
      "Relative clauses, genitive case",
      "Verbs with fixed prepositions, da-/wo- compounds",
    ],
  },

  B2: {
    name: "Vantage — Upper Intermediate",
    blurb:
      "You can interact with a degree of fluency and spontaneity that makes regular interaction with native speakers possible, and argue a viewpoint in detail.",
    skills: {
      "Listening": [
        "Understand extended speech and lectures and follow complex lines of argument on reasonably familiar topics.",
        "Understand most TV news, current-affairs programmes and films in standard dialect.",
      ],
      "Reading": [
        "Read articles and reports on contemporary problems in which writers adopt particular stances or viewpoints; understand contemporary literary prose.",
      ],
      "Spoken interaction": [
        "Interact with a degree of fluency and spontaneity; take an active part in discussion in familiar contexts, accounting for and sustaining your views.",
      ],
      "Spoken production": [
        "Present clear, detailed descriptions on a wide range of subjects; explain a viewpoint giving advantages and disadvantages of options.",
      ],
      "Writing": [
        "Write clear, detailed text on a wide range of subjects; write an essay or report passing on information or giving reasons for/against a position.",
      ],
    },
    grammar: [
      "Full connector system (adverbial, two-part, subordinating)",
      "Passive alternatives (man, sich lassen, sein+zu), nominal style",
      "Konjunktiv I (reported speech), participle constructions",
      "Temporal clauses with tense backshift (nachdem)",
    ],
  },

  C1: {
    name: "Effective Operational Proficiency — Advanced",
    blurb:
      "You can use the language flexibly and effectively for social, academic and professional purposes, expressing yourself fluently with precise nuance.",
    skills: {
      "Listening": [
        "Understand extended speech even when it is not clearly structured and relationships are only implied.",
        "Understand television programmes and films without too much effort.",
      ],
      "Reading": [
        "Understand long and complex factual and literary texts, appreciating distinctions of style; understand specialised articles and longer technical instructions outside your field.",
      ],
      "Spoken interaction": [
        "Express yourself fluently and spontaneously without much obvious searching for expressions.",
        "Use language flexibly and effectively for social and professional purposes; formulate ideas and opinions with precision.",
      ],
      "Spoken production": [
        "Present clear, detailed descriptions of complex subjects, integrating sub-themes, developing particular points and rounding off with an appropriate conclusion.",
      ],
      "Writing": [
        "Express yourself in clear, well-structured text, expanding and supporting points of view at length; write about complex subjects selecting an appropriate style.",
      ],
    },
    grammar: [
      "Extended participle attributes, light-verb constructions",
      "Konjunktiv II past (hätte/wäre + participle, double infinitive)",
      "Modal particles (doch, ja, mal, eben) for native-like tone",
      "Advanced connectors, word formation and idiomatic precision",
    ],
  },
};
