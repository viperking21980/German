#!/usr/bin/env python3
"""
Build a unified words.json from the official Goethe-Institut Wortlisten (A1, A2, B1).

Sources (open, human-translated Anki decks of the official Goethe lists):
  A1: patsytau/anki_german_a1_vocab        -> "Goethe Institute A1 Wordlist.txt"
  A2: codersasank/ankideck-german-a2-wordlist -> "A2_Wortliste.csv"
  B1: codersasank/ankideck-german-b1-wordlist -> "B1_Wortliste_Goethe.csv"

Each output entry groups all example sentences belonging to the same headword:
{
  "id": "a1-0001",
  "level": "A1",
  "word": "die Ansage, -n",     # headword as it appears in the Goethe list (article + plural)
  "translation": "announcement",
  "examples": [
    {"de": "Hören Sie auf die Ansagen.", "en": "Listen to the announcements."}
  ]
}
"""
import csv, json, re, sys, html

def clean(s):
    if s is None:
        return ""
    s = html.unescape(s)
    # strip [sound:...] tags and stray markup
    s = re.sub(r"\[sound:[^\]]*\]", "", s)
    s = s.replace("\u00a0", " ").strip()
    return s

def add(groups, order, level, word, translation, de, en):
    word = clean(word)
    translation = clean(translation)
    de = clean(de)
    en = clean(en)
    if not word:
        return
    key = (level, word, translation)
    if key not in groups:
        groups[key] = []
        order.append(key)
    if de:
        # avoid duplicate example sentences
        if not any(ex["de"] == de for ex in groups[key]):
            groups[key].append({"de": de, "en": en})

def parse_a1(path, groups, order):
    # cols: id, word, de_sentence, en_word, en_sentence, register, _, audio
    with open(path, encoding="utf-8") as f:
        for row in csv.reader(f, delimiter="\t"):
            if len(row) < 5:
                continue
            add(groups, order, "A1", row[1], row[3], row[2], row[4])

def parse_a2(path, groups, order):
    # cols: id, word, _, _, _, _, de_sentence, en_word, en_sentence, audio, audio
    with open(path, encoding="utf-8") as f:
        for row in csv.reader(f, delimiter="\t"):
            if len(row) < 9:
                continue
            add(groups, order, "A2", row[1], row[7], row[6], row[8])

def parse_b1(path, groups, order):
    # header: Note ID, type, de_article, de_word_short, en_word, de_word_full,
    #         de_sentence, en_sentence, notes, audio_de_word, audio_de_sentence, tags
    with open(path, encoding="utf-8") as f:
        reader = csv.reader(f, delimiter="\t")
        next(reader, None)  # skip header
        for row in reader:
            if len(row) < 8:
                continue
            article = clean(row[2])
            short = clean(row[3])
            word = (article + " " + short).strip() if article else short
            add(groups, order, "B1", word, row[4], row[6], row[7])

def main():
    groups, order = {}, []
    parse_a1("a1.txt", groups, order)
    parse_a2("a2.csv", groups, order)
    parse_b1("b1.csv", groups, order)

    out = []
    counters = {}
    for key in order:
        level, word, translation = key
        counters[level] = counters.get(level, 0) + 1
        out.append({
            "id": f"{level.lower()}-{counters[level]:04d}",
            "level": level,
            "word": word,
            "translation": translation,
            "examples": groups[key],
        })

    with open("words.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=0, separators=(",", ":"))

    # summary
    from collections import Counter
    c = Counter(w["level"] for w in out)
    total_ex = sum(len(w["examples"]) for w in out)
    print(f"Total unique cards: {len(out)}")
    for lvl in ("A1", "A2", "B1"):
        print(f"  {lvl}: {c.get(lvl,0)} cards")
    print(f"Total example sentences: {total_ex}")
    print(f"File size: ", end="")
    import os
    print(f"{os.path.getsize('words.json')/1024:.0f} KB")

if __name__ == "__main__":
    main()
