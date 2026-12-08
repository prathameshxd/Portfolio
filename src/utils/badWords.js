/* Lazy-loaded profanity filter shared by the note wall. */
let badwordsInstance = null;
export async function getBadWordsFilter() {
  if (badwordsInstance) return badwordsInstance;
  const { default: BadWordsNext } = await import('bad-words-next');
  const [
    { default: en },
    { default: es },
    { default: fr },
    { default: de },
    { default: ru },
    { default: rl },
    { default: ua },
    { default: pl },
    { default: ch }
  ] = await Promise.all([
    import('bad-words-next/lib/en'),
    import('bad-words-next/lib/es'),
    import('bad-words-next/lib/fr'),
    import('bad-words-next/lib/de'),
    import('bad-words-next/lib/ru'),
    import('bad-words-next/lib/ru_lat'),
    import('bad-words-next/lib/ua'),
    import('bad-words-next/lib/pl'),
    import('bad-words-next/lib/ch')
  ]);

  const bw = new BadWordsNext();
  bw.add(en);
  bw.add(es);
  bw.add(fr);
  bw.add(de);
  bw.add(ru);
  bw.add(rl);
  bw.add(ua);
  bw.add(pl);
  bw.add(ch);
  bw.add({
    id: 'id',
    words: [
      'jancok', 'jancuk', 'dancok', 'dancuk', 'yancok', 'yancuk',
      'kontol', 'memek', 'jembut', 'pepek',
      'bangsat', 'bajingan', 'anjing', 'babi', 'monyet', 'kunyuk',
      'tai', 'ngentot', 'ngewe', 'pantek', 'perek', 'lonte',
      'kampret', 'tolol', 'goblok', 'bego', 'idiot', 'bodoh', 'geblek',
      'asu', 'celeng', 'jingan', 'kimak', 'puki', 'pukimak', 'koentol'
    ],
    lookalike: {
      '@': 'a',
      '0': 'o',
      '1': 'i',
      '3': 'e',
      '4': 'a',
      '5': 's',
      '7': 't',
      '8': 'b',
      '$': 's'
    }
  });
  badwordsInstance = bw;
  return badwordsInstance;
}
