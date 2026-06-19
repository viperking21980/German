// German grammar reference, organised by CEFR / Goethe level (A1 -> C1).
//
// Each topic: { id, title, summary, sections:[{ heading, body, examples:[{de,en}] }] }
// Levels follow the standard Goethe curriculum progression. Content is reference
// material, kept concise and practical.

export const GRAMMAR = {
  A1: [
    {
      id: "a1-pronouns-sein-haben",
      title: "Personalpronomen + sein / haben",
      summary: "Personal pronouns and the two most important verbs.",
      sections: [
        {
          heading: "Personal pronouns (nominative)",
          body: "ich, du, er/sie/es, wir, ihr, sie/Sie. 'du' is informal singular, 'ihr' informal plural, 'Sie' is formal (always capitalised).",
          examples: [
            { de: "Ich bin Student.", en: "I am a student." },
            { de: "Woher kommst du?", en: "Where do you come from?" },
          ],
        },
        {
          heading: "sein (to be)",
          body: "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.",
          examples: [
            { de: "Sie ist müde.", en: "She is tired." },
            { de: "Wir sind aus Spanien.", en: "We are from Spain." },
          ],
        },
        {
          heading: "haben (to have)",
          body: "ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
          examples: [
            { de: "Ich habe einen Bruder.", en: "I have a brother." },
            { de: "Hast du Zeit?", en: "Do you have time?" },
          ],
        },
      ],
    },
    {
      id: "a1-present-tense",
      title: "Präsens — regular verbs",
      summary: "Forming the present tense of regular verbs.",
      sections: [
        {
          heading: "Regular endings",
          body: "Take the stem (infinitive minus -en) and add: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. German present covers both English 'I play' and 'I am playing'.",
          examples: [
            { de: "Ich spiele Fußball.", en: "I play / am playing football." },
            { de: "Er wohnt in Berlin.", en: "He lives in Berlin." },
          ],
        },
        {
          heading: "Stems ending in -t / -d",
          body: "Add an extra -e before -st and -t for pronounceability (arbeiten → du arbeitest, er arbeitet).",
          examples: [
            { de: "Du arbeitest viel.", en: "You work a lot." },
            { de: "Es regnet.", en: "It is raining." },
          ],
        },
      ],
    },
    {
      id: "a1-articles-gender",
      title: "Artikel & Genus (der/die/das)",
      summary: "Definite and indefinite articles, the three genders.",
      sections: [
        {
          heading: "Definite & indefinite (nominative)",
          body: "Masculine: der / ein. Feminine: die / eine. Neuter: das / ein. Plural: die / (no indefinite). Gender must be learned with each noun.",
          examples: [
            { de: "Der Mann liest ein Buch.", en: "The man is reading a book." },
            { de: "Eine Frau wartet dort.", en: "A woman is waiting there." },
          ],
        },
        {
          heading: "Negative article: kein",
          body: "'kein' negates a noun (the opposite of 'ein'): kein/keine/kein, plural keine.",
          examples: [
            { de: "Ich habe keine Zeit.", en: "I have no time." },
            { de: "Das ist kein Problem.", en: "That is not a problem." },
          ],
        },
      ],
    },
    {
      id: "a1-akkusativ",
      title: "Akkusativ (direct object)",
      summary: "The accusative case for direct objects.",
      sections: [
        {
          heading: "Only masculine changes",
          body: "In the accusative, only the masculine article changes: der→den, ein→einen. Feminine, neuter and plural stay the same.",
          examples: [
            { de: "Ich sehe den Mann.", en: "I see the man." },
            { de: "Sie kauft einen Apfel.", en: "She buys an apple." },
          ],
        },
      ],
    },
    {
      id: "a1-w-questions",
      title: "W-Fragen & Ja/Nein-Fragen",
      summary: "Question words and yes/no question word order.",
      sections: [
        {
          heading: "Question words",
          body: "wer (who), was (what), wo (where), wann (when), wie (how), warum (why), woher (from where), wohin (where to). The verb comes second.",
          examples: [
            { de: "Wo wohnst du?", en: "Where do you live?" },
            { de: "Wann kommt der Bus?", en: "When does the bus come?" },
          ],
        },
        {
          heading: "Yes/No questions",
          body: "Put the verb first: 'Kommst du?' Answer with ja / nein / doch.",
          examples: [
            { de: "Sprichst du Deutsch?", en: "Do you speak German?" },
            { de: "Hast du keinen Hunger? – Doch!", en: "Aren't you hungry? – Yes (I am)!" },
          ],
        },
      ],
    },
    {
      id: "a1-modalverben",
      title: "Modalverben (können, müssen, …)",
      summary: "Modal verbs and the sentence bracket.",
      sections: [
        {
          heading: "The six modals",
          body: "können (can), müssen (must), wollen (want), sollen (should), dürfen (may), mögen/möchten (like/would like). The modal is conjugated in position 2; the main verb goes to the end as an infinitive.",
          examples: [
            { de: "Ich kann gut schwimmen.", en: "I can swim well." },
            { de: "Du musst jetzt gehen.", en: "You must go now." },
          ],
        },
      ],
    },
    {
      id: "a1-word-order",
      title: "Satzbau — verb in position 2",
      summary: "Basic word order: the conjugated verb is always second.",
      sections: [
        {
          heading: "Position-2 rule",
          body: "Whatever starts the sentence, the conjugated verb is the second element. If something other than the subject is first, the subject moves after the verb (inversion).",
          examples: [
            { de: "Heute spiele ich Tennis.", en: "Today I play tennis." },
            { de: "Am Montag arbeite ich nicht.", en: "On Monday I don't work." },
          ],
        },
      ],
    },
  ],

  A2: [
    {
      id: "a2-perfekt",
      title: "Perfekt (spoken past)",
      summary: "The main past tense for speaking, with haben/sein + participle.",
      sections: [
        {
          heading: "haben or sein + Partizip II",
          body: "Most verbs use 'haben'. Verbs of movement or change of state use 'sein' (gehen, kommen, fahren, sein, bleiben, werden). Regular participle: ge- + stem + -t; many strong verbs: ge- + …-en.",
          examples: [
            { de: "Ich habe einen Film gesehen.", en: "I watched a film." },
            { de: "Wir sind nach Berlin gefahren.", en: "We drove to Berlin." },
          ],
        },
        {
          heading: "Participles without ge-",
          body: "Verbs ending in -ieren and inseparable-prefix verbs (be-, ver-, er-, ent-) form participles without ge-.",
          examples: [
            { de: "Ich habe das Wort verstanden.", en: "I understood the word." },
            { de: "Er hat das Foto fotografiert.", en: "He photographed the picture." },
          ],
        },
      ],
    },
    {
      id: "a2-dativ",
      title: "Dativ (indirect object)",
      summary: "The dative case and its articles.",
      sections: [
        {
          heading: "Dative articles",
          body: "der→dem, die→der, das→dem, plural die→den (+ -n on the noun). Used for the indirect object ('to whom').",
          examples: [
            { de: "Ich gebe dem Kind einen Ball.", en: "I give the child a ball." },
            { de: "Sie hilft der Frau.", en: "She helps the woman." },
          ],
        },
        {
          heading: "Dative verbs & prepositions",
          body: "Some verbs always take dative (helfen, danken, gefallen, gehören). Dative prepositions: aus, bei, mit, nach, seit, von, zu, gegenüber.",
          examples: [
            { de: "Das Buch gehört mir.", en: "The book belongs to me." },
            { de: "Ich fahre mit dem Bus.", en: "I go by bus." },
          ],
        },
      ],
    },
    {
      id: "a2-wechselpraepositionen",
      title: "Wechselpräpositionen",
      summary: "Two-way prepositions: accusative for motion, dative for location.",
      sections: [
        {
          heading: "Akkusativ (wohin?) vs Dativ (wo?)",
          body: "in, an, auf, über, unter, vor, hinter, neben, zwischen. Movement toward a place → accusative; location/no movement → dative.",
          examples: [
            { de: "Ich gehe in die Schule. (wohin)", en: "I go into the school. (motion)" },
            { de: "Ich bin in der Schule. (wo)", en: "I am in the school. (location)" },
          ],
        },
      ],
    },
    {
      id: "a2-praeteritum-modal",
      title: "Präteritum — sein, haben, Modalverben",
      summary: "Simple past of the most common verbs.",
      sections: [
        {
          heading: "war / hatte / konnte …",
          body: "Even in speech, sein, haben and modals use Präteritum, not Perfekt: war, hatte, konnte, musste, wollte, sollte, durfte.",
          examples: [
            { de: "Ich war gestern krank.", en: "I was ill yesterday." },
            { de: "Wir hatten keine Zeit.", en: "We had no time." },
          ],
        },
      ],
    },
    {
      id: "a2-komparativ",
      title: "Komparativ & Superlativ",
      summary: "Comparing things.",
      sections: [
        {
          heading: "Forms",
          body: "Comparative: adjective + -er + als. Superlative: am …-sten / der/die/das …-ste. Many short adjectives take an umlaut (alt→älter→am ältesten).",
          examples: [
            { de: "Berlin ist größer als Bonn.", en: "Berlin is bigger than Bonn." },
            { de: "Das ist am besten.", en: "That is best." },
          ],
        },
        {
          heading: "Irregulars",
          body: "gut→besser→am besten, viel→mehr→am meisten, gern→lieber→am liebsten, hoch→höher, nah→näher.",
          examples: [
            { de: "Ich trinke lieber Tee.", en: "I prefer to drink tea." },
          ],
        },
      ],
    },
    {
      id: "a2-nebensaetze-weil-dass",
      title: "Nebensätze: weil, dass, wenn",
      summary: "Subordinate clauses send the verb to the end.",
      sections: [
        {
          heading: "Verb to the end",
          body: "After conjunctions weil (because), dass (that), wenn (if/when), ob (whether), the conjugated verb moves to the end of the clause.",
          examples: [
            { de: "Ich bleibe zu Hause, weil ich krank bin.", en: "I'm staying home because I'm ill." },
            { de: "Ich weiß, dass er kommt.", en: "I know that he is coming." },
          ],
        },
      ],
    },
    {
      id: "a2-reflexive",
      title: "Reflexive Verben",
      summary: "Verbs used with a reflexive pronoun.",
      sections: [
        {
          heading: "mich, dich, sich …",
          body: "Reflexive pronouns (accusative): mich, dich, sich, uns, euch, sich. Many verbs are reflexive: sich freuen, sich waschen, sich interessieren.",
          examples: [
            { de: "Ich freue mich auf das Wochenende.", en: "I'm looking forward to the weekend." },
            { de: "Er wäscht sich.", en: "He washes himself." },
          ],
        },
      ],
    },
  ],

  B1: [
    {
      id: "b1-praeteritum",
      title: "Präteritum (written past)",
      summary: "The narrative past tense for all verbs.",
      sections: [
        {
          heading: "Weak and strong verbs",
          body: "Weak: stem + -te + endings (machte, machtest…). Strong verbs change the stem vowel (gehen→ging, kommen→kam, sehen→sah). Used mainly in writing and storytelling.",
          examples: [
            { de: "Er ging nach Hause.", en: "He went home." },
            { de: "Sie machte das Fenster auf.", en: "She opened the window." },
          ],
        },
      ],
    },
    {
      id: "b1-adjektivendungen",
      title: "Adjektivdeklination",
      summary: "Adjective endings — the classic German hurdle.",
      sections: [
        {
          heading: "Three patterns",
          body: "Endings depend on the article: after a definite article (weak), after an indefinite/kein/possessive (mixed), or with no article (strong). The ending signals gender, case and number.",
          examples: [
            { de: "der große Mann / ein großer Mann", en: "the tall man / a tall man" },
            { de: "Ich trinke kalten Kaffee.", en: "I drink cold coffee." },
          ],
        },
        {
          heading: "Tip",
          body: "If the article already shows the case clearly, the adjective takes a soft ending (-e/-en). If there's no article, the adjective must carry the full case ending itself.",
          examples: [
            { de: "mit dem neuen Auto", en: "with the new car" },
            { de: "guten Wein trinken", en: "to drink good wine" },
          ],
        },
      ],
    },
    {
      id: "b1-konjunktiv2",
      title: "Konjunktiv II (würde, wäre, hätte)",
      summary: "Hypotheticals, wishes and polite requests.",
      sections: [
        {
          heading: "würde + infinitive",
          body: "Most verbs form Konjunktiv II with würde + infinitive. sein→wäre, haben→hätte, modals: könnte, müsste, sollte, dürfte.",
          examples: [
            { de: "Ich würde gern nach Italien fahren.", en: "I would like to travel to Italy." },
            { de: "An deiner Stelle wäre ich vorsichtig.", en: "In your place I would be careful." },
          ],
        },
        {
          heading: "Polite & unreal conditions",
          body: "Used for politeness and unreal 'if' sentences.",
          examples: [
            { de: "Könnten Sie mir helfen?", en: "Could you help me?" },
            { de: "Wenn ich Zeit hätte, würde ich kommen.", en: "If I had time, I would come." },
          ],
        },
      ],
    },
    {
      id: "b1-passiv",
      title: "Passiv (werden + Partizip II)",
      summary: "The passive voice.",
      sections: [
        {
          heading: "Vorgangspassiv",
          body: "Formed with werden + Partizip II. The agent (if mentioned) takes 'von' + dative. Focus is on the action, not who does it.",
          examples: [
            { de: "Das Haus wird gebaut.", en: "The house is being built." },
            { de: "Der Brief wurde gestern geschrieben.", en: "The letter was written yesterday." },
          ],
        },
      ],
    },
    {
      id: "b1-relativsaetze",
      title: "Relativsätze",
      summary: "Relative clauses with der/die/das.",
      sections: [
        {
          heading: "Relative pronouns",
          body: "The relative pronoun agrees in gender/number with its noun, but its case comes from its role in the relative clause. The verb goes to the end.",
          examples: [
            { de: "Der Mann, der dort steht, ist mein Lehrer.", en: "The man who is standing there is my teacher." },
            { de: "Das Buch, das ich lese, ist spannend.", en: "The book that I'm reading is exciting." },
          ],
        },
      ],
    },
    {
      id: "b1-genitiv",
      title: "Genitiv",
      summary: "The genitive case for possession.",
      sections: [
        {
          heading: "des / der",
          body: "Masculine/neuter: des (+ -s/-es on the noun). Feminine/plural: der. Genitive prepositions: wegen, während, trotz, (an)statt.",
          examples: [
            { de: "das Auto meines Vaters", en: "my father's car" },
            { de: "während der Woche", en: "during the week" },
          ],
        },
      ],
    },
    {
      id: "b1-verben-praepositionen",
      title: "Verben mit Präpositionen",
      summary: "Fixed verb + preposition combinations.",
      sections: [
        {
          heading: "Learn them as units",
          body: "Many verbs require a fixed preposition with a fixed case: warten auf (+Akk), denken an (+Akk), teilnehmen an (+Dat), sich freuen über/auf. Use da-/wo- compounds for things (darauf, worauf).",
          examples: [
            { de: "Ich warte auf den Bus.", en: "I'm waiting for the bus." },
            { de: "Worüber sprecht ihr?", en: "What are you talking about?" },
          ],
        },
      ],
    },
  ],

  B2: [
    {
      id: "b2-konnektoren",
      title: "Konnektoren & Satzverbindung",
      summary: "Linking ideas: two-part and adverbial connectors.",
      sections: [
        {
          heading: "Position matters",
          body: "Connectors behave differently: coordinating (und, aber, denn — verb stays 2nd), subordinating (obwohl, während, sodass — verb to end), and adverbial (trotzdem, deshalb, dennoch — count as position 1, so subject inverts).",
          examples: [
            { de: "Es regnete, trotzdem gingen wir spazieren.", en: "It was raining; nevertheless we went for a walk." },
            { de: "Obwohl es spät war, arbeitete er weiter.", en: "Although it was late, he kept working." },
          ],
        },
        {
          heading: "Two-part connectors",
          body: "entweder…oder, weder…noch, sowohl…als auch, nicht nur…sondern auch, zwar…aber.",
          examples: [
            { de: "Er spricht sowohl Englisch als auch Französisch.", en: "He speaks both English and French." },
          ],
        },
      ],
    },
    {
      id: "b2-passiv-varianten",
      title: "Passiversatzformen",
      summary: "Alternatives to the passive.",
      sections: [
        {
          heading: "man, sich lassen, sein + zu",
          body: "The passive can be replaced by: 'man' + active, 'sich lassen' + infinitive (= can be done), 'sein + zu + infinitive' (= must/can be done), or adjectives in -bar.",
          examples: [
            { de: "Das lässt sich leicht reparieren.", en: "That can be easily repaired." },
            { de: "Die Aufgabe ist bis morgen zu erledigen.", en: "The task is to be done by tomorrow." },
          ],
        },
      ],
    },
    {
      id: "b2-nominalisierung",
      title: "Nominalisierung & Nominalstil",
      summary: "Turning verbs/clauses into nouns — typical of formal German.",
      sections: [
        {
          heading: "Verbal ↔ nominal",
          body: "Formal/written German prefers nouns. Convert clauses into noun phrases with prepositions (weil → wegen, nachdem → nach, als → bei).",
          examples: [
            { de: "Nach dem Essen gingen wir.", en: "After the meal we left. (= after we had eaten)" },
            { de: "Wegen des Regens blieben wir zu Hause.", en: "Because of the rain we stayed home." },
          ],
        },
      ],
    },
    {
      id: "b2-konjunktiv1",
      title: "Konjunktiv I (indirekte Rede)",
      summary: "Reported speech, common in news and academic writing.",
      sections: [
        {
          heading: "sei, habe, könne",
          body: "Konjunktiv I reports what someone said without taking a stance on its truth. Forms: er sei, er habe, er könne, er werde. If identical to the indicative, Konjunktiv II is used instead.",
          examples: [
            { de: "Er sagt, er sei krank.", en: "He says he is ill. (reportedly)" },
            { de: "Sie meinte, sie habe keine Zeit.", en: "She said she had no time." },
          ],
        },
      ],
    },
    {
      id: "b2-partizipien",
      title: "Partizipialkonstruktionen",
      summary: "Participles used as compact adjectives.",
      sections: [
        {
          heading: "Partizip I & II as modifiers",
          body: "Partizip I (stem+-end) = active/ongoing ('the sleeping child'); Partizip II = passive/completed ('the written letter'). They condense relative clauses.",
          examples: [
            { de: "das schlafende Kind", en: "the sleeping child" },
            { de: "der reparierte Wagen", en: "the repaired car" },
          ],
        },
      ],
    },
    {
      id: "b2-temporalsaetze",
      title: "Temporalsätze (während, nachdem, bevor…)",
      summary: "Expressing time relationships precisely, incl. tense agreement.",
      sections: [
        {
          heading: "Tense backshift with nachdem",
          body: "nachdem requires a 'one step earlier' tense: Perfekt/Plusquamperfekt in the nachdem-clause, then a later tense in the main clause.",
          examples: [
            { de: "Nachdem ich gegessen hatte, ging ich schlafen.", en: "After I had eaten, I went to sleep." },
            { de: "Bevor du gehst, ruf mich an.", en: "Before you leave, call me." },
          ],
        },
      ],
    },
  ],

  C1: [
    {
      id: "c1-erweiterte-attribute",
      title: "Erweiterte Partizipialattribute",
      summary: "Extended participle attributes — a hallmark of advanced written German.",
      sections: [
        {
          heading: "A whole clause before the noun",
          body: "Advanced German can pack a long modifier between article and noun, replacing a relative clause. Reading them fluently is a C1 skill.",
          examples: [
            { de: "der vor zwei Jahren gebaute Tunnel", en: "the tunnel built two years ago" },
            { de: "die von allen erwartete Entscheidung", en: "the decision expected by everyone" },
          ],
        },
      ],
    },
    {
      id: "c1-funktionsverbgefuege",
      title: "Funktionsverbgefüge",
      summary: "Light-verb constructions typical of formal register.",
      sections: [
        {
          heading: "Noun + light verb",
          body: "Fixed noun+verb units carry meaning in the noun: in Frage stellen (to question), zur Verfügung stellen (to make available), Bezug nehmen auf (to refer to), in Betracht ziehen (to consider).",
          examples: [
            { de: "Das stellt seine Kompetenz in Frage.", en: "That calls his competence into question." },
            { de: "Wir nehmen Bezug auf Ihr Schreiben.", en: "We refer to your letter." },
          ],
        },
      ],
    },
    {
      id: "c1-konjunktiv-vergangenheit",
      title: "Konjunktiv II der Vergangenheit",
      summary: "Unreal statements about the past — regret, hypotheticals.",
      sections: [
        {
          heading: "hätte/wäre + Partizip II",
          body: "For unreal past situations: hätte/wäre + participle. With modals: hätte … + double infinitive (hätte machen können).",
          examples: [
            { de: "Wenn ich das gewusst hätte, wäre ich gekommen.", en: "If I had known that, I would have come." },
            { de: "Du hättest mich anrufen können.", en: "You could have called me." },
          ],
        },
      ],
    },
    {
      id: "c1-modalpartikeln",
      title: "Modalpartikeln (doch, ja, mal, eben…)",
      summary: "The little flavouring words that make German sound native.",
      sections: [
        {
          heading: "Tone, not translation",
          body: "Particles like doch, ja, mal, halt, eben, wohl, schon add nuance — surprise, softening, emphasis — and rarely translate directly. Mastering them is a clear C1 marker.",
          examples: [
            { de: "Komm doch mal vorbei!", en: "Do drop by sometime! (friendly nudge)" },
            { de: "Das ist eben so.", en: "That's just how it is." },
          ],
        },
      ],
    },
    {
      id: "c1-nuancen-konnektoren",
      title: "Anspruchsvolle Konnektoren",
      summary: "Sophisticated connectors for argumentation.",
      sections: [
        {
          heading: "Concession, consequence, condition",
          body: "C1 writing uses: insofern als, sofern, angesichts, infolgedessen, gleichwohl, geschweige denn, ungeachtet, je…desto.",
          examples: [
            { de: "Je mehr ich lerne, desto mehr verstehe ich.", en: "The more I learn, the more I understand." },
            { de: "Ungeachtet aller Probleme ging das Projekt weiter.", en: "Regardless of all problems, the project continued." },
          ],
        },
      ],
    },
    {
      id: "c1-wortbildung",
      title: "Wortbildung & Idiomatik",
      summary: "Word formation and idiomatic precision.",
      sections: [
        {
          heading: "Building and decoding words",
          body: "C1 means handling derivation (prefixes ver-, ent-, zer-; suffixes -heit, -ung, -keit) and reading long compounds confidently, plus a growing stock of idioms and collocations.",
          examples: [
            { de: "die Nachhaltigkeit", en: "sustainability" },
            { de: "etwas auf die lange Bank schieben", en: "to keep putting something off" },
          ],
        },
      ],
    },
  ],
};
