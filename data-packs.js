// v2.6: weekly kanji pack registry + returned-test archive.
// Future photo-based updates should append a new weekly pack here, using the
// upper half of the supplied range sheet as the new current target set.
// Old packs/results stay in the repository so they can be reused for term review
// and future parent-facing printable worksheets.

const cloneKanjiStages = stages => JSON.parse(JSON.stringify(stages));

const KANJI_PACKS = [
  {
    id: '2026-09-previous',
    label: '漢字テスト13（返却済み）',
    shortLabel: 'テスト13',
    source: 'ぐんぐん54 / 漢字テスト13',
    addedAt: '2026-09-14',
    status: 'returned',
    returnedAt: '2026-09-15',
    score: 65,
    learningPolicy: {
      coreShare: 0.8,
      contextShare: 0.2,
      note: '線のある本命漢字を最優先。文中の既習漢字はまず確認し、できているものは反復しすぎない。'
    },
    resultSummary: {
      needsReviewAnswers: ['区切','整','表'],
      contextKanjiMostlySecure: true,
      note: '返却答案では本命漢字の取りこぼしが中心。区切るは旧アプリが「区」だけを練習対象にしていたため「切」も本命に修正。'
    },
    stages: cloneKanjiStages(QUEST_STAGES)
  },
  {
    // Registration date only; the school test date is not specified.
    id: '2026-09-21-p58',
    label: '58ページ・上半分（書く①〜⑩）',
    shortLabel: '58ページ',
    source: '教材58ページ・上半分「書く」',
    addedAt: '2026-09-21',
    status: 'past',
    // Segments transcribed from the returned school Test 14. Only marked
    // segments are targets; the ordinary weekly stages below stay intact.
    schoolTest: [
      [{text:'うみ',lineType:'straight',answer:'海'},{text:'で'},{text:'およぐ',lineType:'wavy',answer:'泳ぐ',kanji:'泳',okuri:'ぐ'},{text:'。'}],
      [{text:'サッカーの'},{text:'れんしゅう',lineType:'straight',answer:'練習'},{text:'をする。'}],
      [{text:'あに',lineType:'straight',answer:'兄'},{text:'の'},{text:'じょげん',lineType:'straight',answer:'助言'},{text:'を'},{text:'きく',lineType:'wavy',answer:'聞く',kanji:'聞',okuri:'く'},{text:'。'}],
      [{text:'どうわ',lineType:'straight',answer:'童話'},{text:'の'},{text:'えほん',lineType:'straight',answer:'絵本'},{text:'を'},{text:'よむ',lineType:'wavy',answer:'読む',kanji:'読',okuri:'む'},{text:'。'}],
      [{text:'てがみ',lineType:'straight',answer:'手紙'},{text:'で'},{text:'もうしこむ',lineType:'wavy',answer:'申し込む',kanji:'申込',kana:'しむ'},{text:'。'}],
      [{text:'しょくひん',lineType:'straight',answer:'食品'},{text:'を'},{text:'うる',lineType:'wavy',answer:'売る',kanji:'売',okuri:'る'},{text:'。'}],
      [{text:'しょうひん',lineType:'straight',answer:'商品'},{text:'を'},{text:'かう',lineType:'wavy',answer:'買う',kanji:'買',okuri:'う'},{text:'。'}],
      [{text:'すいえいきょうしつ',lineType:'straight',answer:'水泳教室'},{text:'に'},{text:'かよう',lineType:'wavy',answer:'通う',kanji:'通',okuri:'う'},{text:'。'}],
      [{text:'アイデアを'},{text:'ねる',lineType:'wavy',answer:'練る',kanji:'練',okuri:'る'},{text:'。'}],
      [{text:'こ',lineType:'straight',answer:'子'},{text:'ねこを'},{text:'たすける',lineType:'wavy',answer:'助ける',kanji:'助',okuri:'ける'},{text:'。'}]
    ],
    // Q5: write 申 + choose し; こむ is printed in after, never graded as 込.
    stages: [
      {"reading": "およ", "readingParts": ["およ"], "before": "海で", "after": "。", "answer": "泳", "icon": "🏊", "targetType": "core", "okuri": "ぐ", "okuriChoices": ["ぐ", "よぐ", "およぐ"], "chars": [{"char": "泳", "secret": "左は「さんずい」、右は「永」。", "memory": "左は「さんずい」、右は「永」。", "clue": "左は「さんずい」、右は「永」。"}]},
      {"reading": "れんしゅう", "readingParts": ["れん", "しゅう"], "before": "サッカーの", "after": "をする。", "answer": "練習", "icon": "⚽", "targetType": "core", "chars": [{"char": "練", "secret": "左は「糸へん」。右の形もよく見よう。", "memory": "左は「糸へん」。右の形もよく見よう。", "clue": "左は「糸へん」。右の形もよく見よう。"}, {"char": "習", "secret": "上は「羽」、下は「白」。", "memory": "上は「羽」、下は「白」。", "clue": "上は「羽」、下は「白」。"}]},
      {"reading": "じょげん", "readingParts": ["じょ", "げん"], "before": "兄の", "after": "を聞く。", "answer": "助言", "icon": "💬", "targetType": "core", "chars": [{"char": "助", "secret": "左は「且」、右は「力」。", "memory": "左は「且」、右は「力」。", "clue": "左は「且」、右は「力」。"}, {"char": "言", "secret": "横線と、下の「口」をよく見よう。", "memory": "横線と、下の「口」をよく見よう。", "clue": "横線と、下の「口」をよく見よう。"}]},
      {"reading": "どうわ", "readingParts": ["どう", "わ"], "before": "", "after": "の絵本を読む。", "answer": "童話", "icon": "📖", "targetType": "core", "chars": [{"char": "童", "secret": "上は「立」、下は「里」。", "memory": "上は「立」、下は「里」。", "clue": "上は「立」、下は「里」。"}, {"char": "話", "secret": "左は「言へん」、右は「舌」。", "memory": "左は「言へん」、右は「舌」。", "clue": "左は「言へん」、右は「舌」。"}]},
      {"reading": "もう", "readingParts": ["もう"], "before": "手紙で", "after": "こむ。", "answer": "申", "icon": "✉️", "targetType": "core", "okuri": "し", "okuriChoices": ["し", "うし", "もうし"], "chars": [{"char": "申", "secret": "真ん中の縦線が、上にも下にも出るよ。", "memory": "真ん中の縦線が、上にも下にも出るよ。", "clue": "真ん中の縦線が、上にも下にも出るよ。"}]},
      {"reading": "しょくひん", "readingParts": ["しょく", "ひん"], "before": "", "after": "を売る。", "answer": "食品", "icon": "🍎", "targetType": "core", "chars": [{"char": "食", "secret": "上の屋根の形と、下の形をよく見よう。", "memory": "上の屋根の形と、下の形をよく見よう。", "clue": "上の屋根の形と、下の形をよく見よう。"}, {"char": "品", "secret": "三つの「口」があるよ。", "memory": "三つの「口」があるよ。", "clue": "三つの「口」があるよ。"}]},
      {"reading": "しょうひん", "readingParts": ["しょう", "ひん"], "before": "", "after": "を買う。", "answer": "商品", "icon": "🛍️", "targetType": "core", "chars": [{"char": "商", "secret": "上の点と横線、下の「口」をよく見よう。", "memory": "上の点と横線、下の「口」をよく見よう。", "clue": "上の点と横線、下の「口」をよく見よう。"}, {"char": "品", "secret": "三つの「口」があるよ。", "memory": "三つの「口」があるよ。", "clue": "三つの「口」があるよ。"}]},
      {"reading": "すいえい", "readingParts": ["すい", "えい"], "before": "", "after": "教室に通う。", "answer": "水泳", "icon": "🏊", "targetType": "core", "chars": [{"char": "水", "secret": "真ん中の縦画と、左右にのびる画をよく見よう。", "memory": "真ん中の縦画と、左右にのびる画をよく見よう。", "clue": "真ん中の縦画と、左右にのびる画をよく見よう。"}, {"char": "泳", "secret": "左は「さんずい」、右は「永」。", "memory": "左は「さんずい」、右は「永」。", "clue": "左は「さんずい」、右は「永」。"}]},
      {"reading": "ね", "readingParts": ["ね"], "before": "アイデアを", "after": "。", "answer": "練", "icon": "💡", "targetType": "core", "okuri": "る", "okuriChoices": ["る", "ねる"], "chars": [{"char": "練", "secret": "左は「糸へん」。右の形もよく見よう。", "memory": "左は「糸へん」。右の形もよく見よう。", "clue": "左は「糸へん」。右の形もよく見よう。"}]},
      {"reading": "たす", "readingParts": ["たす"], "before": "子ねこを", "after": "。", "answer": "助", "icon": "🐱", "targetType": "core", "okuri": "ける", "okuriChoices": ["る", "ける", "すける"], "chars": [{"char": "助", "secret": "左は「且」、右は「力」。", "memory": "左は「且」、右は「力」。", "clue": "左は「且」、右は「力」。"}]}
    ]
  },
  {
    // Registration date only; the school test date is not specified.
    id: '2026-09-26-p62',
    label: '62ページ・上半分（書く①〜⑩）',
    shortLabel: '62ページ',
    source: '教材62ページ・上半分「書く」',
    addedAt: '2026-09-26',
    status: 'past',
    // School-test prompts are shown in kana, but every kanji that appears in
    // the textbook sentence (new or previously learned) is writable.
    // straight = kanji only; wavy = kanji plus okurigana.
    schoolTest: [
      [{text:'お'},{text:'きゃくさま',lineType:'straight',answer:'客様'},{text:'をもてなす。'}],
      [{text:'にゅうがくしき',lineType:'straight',answer:'入学式'},{text:'の'},{text:'ひ',lineType:'straight',answer:'日'},{text:'。'}],
      [{text:'きょねん',lineType:'straight',answer:'去年'},{text:'の'},{text:'あき',lineType:'straight',answer:'秋'},{text:'。'}],
      [{text:'にばい',lineType:'straight',answer:'二倍'},{text:'の'},{text:'おおきさ',lineType:'wavy',answer:'大きさ',kanji:'大',okuri:'きさ'},{text:'。'}],
      [{text:'もうひつ',lineType:'straight',answer:'毛筆'},{text:'の'},{text:'しょもつ',lineType:'straight',answer:'書物'},{text:'。'}],
      [{text:'ぎんこう',lineType:'straight',answer:'銀行'},{text:'のそば。'}],
      [{text:'きせつが'},{text:'さる',lineType:'wavy',answer:'去る',kanji:'去',okuri:'る'},{text:'。'}],
      [{text:'ふで',lineType:'straight',answer:'筆'},{text:'をにぎる。'}],
      [{text:'ほん',lineType:'straight',answer:'本'},{text:'の'},{text:'だいめい',lineType:'straight',answer:'題名'},{text:'。'}],
      [{text:'よこ',lineType:'straight',answer:'横'},{text:'がき',lineType:'wavy',answer:'書き',kanji:'書',okuri:'き'},{text:'で'},{text:'じ',lineType:'straight',answer:'字'},{text:'を'},{text:'かく',lineType:'wavy',answer:'書く',kanji:'書',okuri:'く'},{text:'。'}]
    ],
    stages: [
      {"reading":"きゃくさま","readingParts":["きゃく","さま"],"before":"お","after":"をもてなす。","answer":"客様","icon":"🎎","targetType":"core","chars":[{"char":"客","secret":"上は「うかんむり」、下は「各」。","memory":"上は「うかんむり」、下は「各」。","clue":"上は「うかんむり」、下は「各」。"},{"char":"様","secret":"左は「木へん」。右の形もよく見よう。","memory":"左は「木へん」。右の形もよく見よう。","clue":"左は「木へん」。右の形もよく見よう。"}]},
      {"reading":"にゅうがくしき","readingParts":["にゅう","がく","しき"],"before":"","after":"の日。","answer":"入学式","icon":"🎒","targetType":"core","chars":[{"char":"入","secret":"二つの画の開き方をよく見よう。","memory":"二つの画の開き方をよく見よう。","clue":"二つの画の開き方をよく見よう。"},{"char":"学","secret":"上の形と下の「子」をよく見よう。","memory":"上の形と下の「子」をよく見よう。","clue":"上の形と下の「子」をよく見よう。"},{"char":"式","secret":"横線と右上のはらいの形をよく見よう。","memory":"横線と右上のはらいの形をよく見よう。","clue":"横線と右上のはらいの形をよく見よう。"}]},
      {"reading":"きょねん","readingParts":["きょ","ねん"],"before":"","after":"の秋。","answer":"去年","icon":"📅","targetType":"core","chars":[{"char":"去","secret":"上は「土」、下は「ム」の形。","memory":"上は「土」、下は「ム」の形。","clue":"上は「土」、下は「ム」の形。"},{"char":"年","secret":"横線と真ん中の縦画の位置をよく見よう。","memory":"横線と真ん中の縦画の位置をよく見よう。","clue":"横線と真ん中の縦画の位置をよく見よう。"}]},
      {"reading":"にばい","readingParts":["に","ばい"],"before":"","after":"の大きさ。","answer":"二倍","icon":"✌️","targetType":"core","chars":[{"char":"二","secret":"二本の横線。下を少し長く。","memory":"二本の横線。下を少し長く。","clue":"二本の横線。下を少し長く。"},{"char":"倍","secret":"左は「にんべん」。右の形もよく見よう。","memory":"左は「にんべん」。右の形もよく見よう。","clue":"左は「にんべん」。右の形もよく見よう。"}]},
      {"reading":"もうひつ","readingParts":["もう","ひつ"],"before":"","after":"の書物。","answer":"毛筆","icon":"🖌️","targetType":"core","chars":[{"char":"毛","secret":"最後の曲がる画をよく見よう。","memory":"最後の曲がる画をよく見よう。","clue":"最後の曲がる画をよく見よう。"},{"char":"筆","secret":"上は「たけかんむり」。","memory":"上は「たけかんむり」。","clue":"上は「たけかんむり」。"}]},
      {"reading":"ぎんこう","readingParts":["ぎん","こう"],"before":"","after":"のそば。","answer":"銀行","icon":"🏦","targetType":"core","chars":[{"char":"銀","secret":"左は「かねへん」。","memory":"左は「かねへん」。","clue":"左は「かねへん」。"},{"char":"行","secret":"左右の形と縦画の位置をよく見よう。","memory":"左右の形と縦画の位置をよく見よう。","clue":"左右の形と縦画の位置をよく見よう。"}]},
      {"reading":"さ","readingParts":["さ"],"before":"きせつが","after":"。","answer":"去","icon":"🍂","targetType":"core","okuri":"る","okuriChoices":["る","さる"],"chars":[{"char":"去","secret":"上は「土」、下は「ム」の形。","memory":"上は「土」、下は「ム」の形。","clue":"上は「土」、下は「ム」の形。"}]},
      {"reading":"ふで","readingParts":["ふで"],"before":"","after":"をにぎる。","answer":"筆","icon":"🖌️","targetType":"core","chars":[{"char":"筆","secret":"上は「たけかんむり」。","memory":"上は「たけかんむり」。","clue":"上は「たけかんむり」。"}]},
      {"reading":"だいめい","readingParts":["だい","めい"],"before":"本の","after":"。","answer":"題名","icon":"📖","targetType":"core","chars":[{"char":"題","secret":"左の形と右の「頁」をよく見よう。","memory":"左の形と右の「頁」をよく見よう。","clue":"左の形と右の「頁」をよく見よう。"},{"char":"名","secret":"上は「夕」、下は「口」。","memory":"上は「夕」、下は「口」。","clue":"上は「夕」、下は「口」。"}]},
      {"reading":"よこ","readingParts":["よこ"],"before":"","after":"書きで字を書く。","answer":"横","icon":"↔️","targetType":"core","chars":[{"char":"横","secret":"左は「木へん」、右は「黄」。","memory":"左は「木へん」、右は「黄」。","clue":"左は「木へん」、右は「黄」。"}]}
    ]
  },
  {
    id: '2026-10-04-p66',
    label: '66ページ・上半分（書く①〜⑩）',
    shortLabel: '66ページ',
    source: '教材66ページ・上半分「書く」',
    addedAt: '2026-10-04',
    status: 'past',
    // The school test shows the whole sentence in kana. Every kanji printed in
    // the textbook sentence, including previously learned kanji, is writable.
    schoolTest: [
      [{text:'しょくぶつ',lineType:'straight',answer:'植物'},{text:'の'},{text:'せわ',lineType:'straight',answer:'世話'},{text:'をする。'}],
      [{text:'ざいりょうを'},{text:'あつめる',lineType:'wavy',answer:'集める',kanji:'集',okuri:'める'},{text:'。'}],
      [{text:'かせき',lineType:'straight',answer:'化石'},{text:'をほる。'}],
      [{text:'むし',lineType:'straight',answer:'虫'},{text:'が'},{text:'しぬ',lineType:'wavy',answer:'死ぬ',kanji:'死',okuri:'ぬ'},{text:'。'}],
      [{text:'つごう',lineType:'straight',answer:'都合'},{text:'のよい'},{text:'ひ',lineType:'straight',answer:'日'},{text:'。'}],
      [{text:'はな',lineType:'straight',answer:'花'},{text:'のなえを'},{text:'うえる',lineType:'wavy',answer:'植える',kanji:'植',okuri:'える'},{text:'。'}],
      [{text:'がっこう',lineType:'straight',answer:'学校'},{text:'に'},{text:'しゅうごう',lineType:'straight',answer:'集合'},{text:'する。'}],
      [{text:'たぬきが'},{text:'ばける',lineType:'wavy',answer:'化ける',kanji:'化',okuri:'ける'},{text:'。'}],
      [{text:'ひっ'},{text:'し',lineType:'straight',answer:'死'},{text:'に'},{text:'およぐ',lineType:'wavy',answer:'泳ぐ',kanji:'泳',okuri:'ぐ'},{text:'。'}],
      [{text:'とかい',lineType:'straight',answer:'都会'},{text:'のまちなみ。'}]
    ],
    stages: [
      {"reading":"しょくぶつ","readingParts":["しょく","ぶつ"],"before":"","after":"の世話をする。","answer":"植物","icon":"🌱","targetType":"core","chars":[{"char":"植","secret":"左は「木へん」、右は「直」。","memory":"左は「木へん」、右は「直」。","clue":"左は「木へん」、右は「直」。"},{"char":"物","secret":"左は「牛へん」。右の形もよく見よう。","memory":"左は「牛へん」。右の形もよく見よう。","clue":"左は「牛へん」。右の形もよく見よう。"}]},
      {"reading":"あつ","readingParts":["あつ"],"before":"ざいりょうを","after":"。","answer":"集","icon":"🧺","targetType":"core","okuri":"める","okuriChoices":["める","る"],"chars":[{"char":"集","secret":"上の形と、下の「木」をよく見よう。","memory":"上の形と、下の「木」をよく見よう。","clue":"上の形と、下の「木」をよく見よう。"}]},
      {"reading":"かせき","readingParts":["か","せき"],"before":"","after":"をほる。","answer":"化石","icon":"🪨","targetType":"core","chars":[{"char":"化","secret":"左は「にんべん」。右の形もよく見よう。","memory":"左は「にんべん」。右の形もよく見よう。","clue":"左は「にんべん」。右の形もよく見よう。"},{"char":"石","secret":"上と下の「口」の大きさをよく見よう。","memory":"上と下の「口」の大きさをよく見よう。","clue":"上と下の「口」の大きさをよく見よう。"}]},
      {"reading":"し","readingParts":["し"],"before":"虫が","after":"。","answer":"死","icon":"🍂","targetType":"core","okuri":"ぬ","okuriChoices":["ぬ","る"],"chars":[{"char":"死","secret":"横線の下の形と、右側の曲がりをよく見よう。","memory":"横線の下の形と、右側の曲がりをよく見よう。","clue":"横線の下の形と、右側の曲がりをよく見よう。"}]},
      {"reading":"つごう","readingParts":["つ","ごう"],"before":"","after":"のよい日。","answer":"都合","icon":"📅","targetType":"core","chars":[{"char":"都","secret":"左は「者」、右は「おおざと」。","memory":"左は「者」、右は「おおざと」。","clue":"左は「者」、右は「おおざと」。"},{"char":"合","secret":"上の形と下の「口」をよく見よう。","memory":"上の形と下の「口」をよく見よう。","clue":"上の形と下の「口」をよく見よう。"}]},
      {"reading":"う","readingParts":["う"],"before":"花のなえを","after":"。","answer":"植","icon":"🌷","targetType":"core","okuri":"える","okuriChoices":["える","る"],"chars":[{"char":"植","secret":"左は「木へん」、右は「直」。","memory":"左は「木へん」、右は「直」。","clue":"左は「木へん」、右は「直」。"}]},
      {"reading":"しゅうごう","readingParts":["しゅう","ごう"],"before":"学校に","after":"する。","answer":"集合","icon":"👥","targetType":"core","chars":[{"char":"集","secret":"上の形と、下の「木」をよく見よう。","memory":"上の形と、下の「木」をよく見よう。","clue":"上の形と、下の「木」をよく見よう。"},{"char":"合","secret":"上の形と下の「口」をよく見よう。","memory":"上の形と下の「口」をよく見よう。","clue":"上の形と下の「口」をよく見よう。"}]},
      {"reading":"ば","readingParts":["ば"],"before":"たぬきが","after":"。","answer":"化","icon":"🦝","targetType":"core","okuri":"ける","okuriChoices":["ける","る"],"chars":[{"char":"化","secret":"左は「にんべん」。右の形もよく見よう。","memory":"左は「にんべん」。右の形もよく見よう。","clue":"左は「にんべん」。右の形もよく見よう。"}]},
      {"reading":"し","readingParts":["し"],"before":"ひっ","after":"に泳ぐ。","answer":"死","icon":"🏊","targetType":"core","chars":[{"char":"死","secret":"横線の下の形と、右側の曲がりをよく見よう。","memory":"横線の下の形と、右側の曲がりをよく見よう。","clue":"横線の下の形と、右側の曲がりをよく見よう。"}]},
      {"reading":"とかい","readingParts":["と","かい"],"before":"","after":"のまちなみ。","answer":"都会","icon":"🏙️","targetType":"core","chars":[{"char":"都","secret":"左は「者」、右は「おおざと」。","memory":"左は「者」、右は「おおざと」。","clue":"左は「者」、右は「おおざと」。"},{"char":"会","secret":"上の形と下の「云」の形をよく見よう。","memory":"上の形と下の「云」の形をよく見よう。","clue":"上の形と下の「云」の形をよく見よう。"}]}
    ]
  },
  {
    id: '2026-10-10-p70',
    label: '70ページ・上半分（書く①〜⑩）',
    shortLabel: '70ページ',
    source: '教材70ページ・上半分「書く」',
    addedAt: '2026-10-10',
    status: 'past',
    // Show the whole prompt in kana for the school test. Any kanji printed in
    // the textbook sentence, including previously learned context, is writable.
    schoolTest: [
      [{text:'りょうて',lineType:'straight',answer:'両手'},{text:'でおさえる。'}],
      [{text:'ゲームに'},{text:'まける',lineType:'wavy',answer:'負ける',kanji:'負',okuri:'ける'},{text:'。'}],
      [{text:'としょがかり',lineType:'straight',answer:'図書係'},{text:'になる。'}],
      [{text:'ぜんいん',lineType:'straight',answer:'全員'},{text:'が'},{text:'あつまる',lineType:'wavy',answer:'集まる',kanji:'集',okuri:'まる'},{text:'。'}],
      [{text:'まつり',lineType:'wavy',answer:'祭り',kanji:'祭',okuri:'り'},{text:'の'},{text:'ようす',lineType:'straight',answer:'様子'},{text:'。'}],
      [{text:'のうさぎょう',lineType:'straight',answer:'農作業'},{text:'をてつだう。'}],
      [{text:'かばんをせ'},{text:'おう',lineType:'wavy',answer:'負う',kanji:'負',okuri:'う'},{text:'。'}],
      [{text:'ことば',lineType:'straight',answer:'言葉'},{text:'が'},{text:'かかる',lineType:'wavy',answer:'係る',kanji:'係',okuri:'る'},{text:'。'}],
      [{text:'ちゅうがっこう',lineType:'straight',answer:'中学校'},{text:'の'},{text:'ぶんかさい',lineType:'straight',answer:'文化祭'},{text:'。'}],
      [{text:'じぶん',lineType:'straight',answer:'自分'},{text:'との'},{text:'たいわ',lineType:'straight',answer:'対話'},{text:'。'}]
    ],
    stages: [
      {"reading":"りょうて","readingParts":["りょう","て"],"before":"","after":"でおさえる。","answer":"両手","icon":"🙌","targetType":"core","chars":[{"char":"両","secret":"外側の形の中に二つのまとまり。","memory":"外側の形の中に二つのまとまり。","clue":"上の横線と中の形をよく見よう。"},{"char":"手","secret":"横線の長さと最後の曲がりをよく見よう。","memory":"横線の長さと最後の曲がりをよく見よう。","clue":"まんなかの縦画を意識しよう。"}]},
      {"reading":"ま","readingParts":["ま"],"before":"ゲームに","after":"。","answer":"負","icon":"🎮","targetType":"core","okuri":"ける","okuriChoices":["ける","る"],"chars":[{"char":"負","secret":"上と下の「貝」の形を分けて見よう。","memory":"上と下の「貝」の形を分けて見よう。","clue":"下は「貝」の形。"}]},
      {"reading":"としょがかり","readingParts":["と","しょ","がかり"],"before":"","after":"になる。","answer":"図書係","icon":"📚","targetType":"core","chars":[{"char":"図","secret":"外側の囲みを最後にとじる形。","memory":"外側の囲みを最後にとじる形。","clue":"囲みの中の形をよく見よう。"},{"char":"書","secret":"横線が多いので間をそろえよう。","memory":"横線が多いので間をそろえよう。","clue":"上の横線と下の「日」を分けて見よう。"},{"char":"係","secret":"左は「にんべん」。","memory":"左は「にんべん」。","clue":"左を細く、右を大きく。"}]},
      {"reading":"ぜんいん","readingParts":["ぜん","いん"],"before":"","after":"が集まる。","answer":"全員","icon":"👥","targetType":"core","chars":[{"char":"全","secret":"上の形と下の「王」をよく見よう。","memory":"上の形と下の「王」をよく見よう。","clue":"下の三本線をそろえよう。"},{"char":"員","secret":"上は「口」、下は「貝」。","memory":"上は「口」、下は「貝」。","clue":"上下の大きさをよく見よう。"}]},
      {"reading":"まつ","readingParts":["まつ"],"before":"","after":"の様子。","answer":"祭","icon":"🏮","targetType":"core","okuri":"り","okuriChoices":["り","る"],"chars":[{"char":"祭","secret":"上の形と下の「示」を分けて見よう。","memory":"上の形と下の「示」を分けて見よう。","clue":"下の「示」の中心をそろえよう。"}]},
      {"reading":"のうさぎょう","readingParts":["のう","さ","ぎょう"],"before":"","after":"をてつだう。","answer":"農作業","icon":"🌾","targetType":"core","chars":[{"char":"農","secret":"上と下を二つに分けて覚えよう。","memory":"上と下を二つに分けて覚えよう。","clue":"下側のはらいを大きく。"},{"char":"作","secret":"左は「にんべん」。","memory":"左は「にんべん」。","clue":"左を細く、右をしっかり。"},{"char":"業","secret":"上と下の中心をそろえよう。","memory":"上と下の中心をそろえよう。","clue":"横に広がりすぎないように。"}]},
      {"reading":"お","readingParts":["お"],"before":"かばんをせ","after":"。","answer":"負","icon":"🎒","targetType":"core","okuri":"う","okuriChoices":["う","ける"],"chars":[{"char":"負","secret":"上と下の「貝」の形を分けて見よう。","memory":"上と下の「貝」の形を分けて見よう。","clue":"下は「貝」の形。"}]},
      {"reading":"かか","readingParts":["かか"],"before":"言葉が","after":"。","answer":"係","icon":"💬","targetType":"core","okuri":"る","okuriChoices":["る","り"],"chars":[{"char":"係","secret":"左は「にんべん」。","memory":"左は「にんべん」。","clue":"左を細く、右を大きく。"}]},
      {"reading":"ぶんかさい","readingParts":["ぶん","か","さい"],"before":"中学校の","after":"。","answer":"文化祭","icon":"🎪","targetType":"core","chars":[{"char":"文","secret":"点と横線、その下の交わりをよく見よう。","memory":"点と横線、その下の交わりをよく見よう。","clue":"左右のはらいをそろえよう。"},{"char":"化","secret":"左は「にんべん」。","memory":"左は「にんべん」。","clue":"右の曲がる形をよく見よう。"},{"char":"祭","secret":"上の形と下の「示」を分けて見よう。","memory":"上の形と下の「示」を分けて見よう。","clue":"下の「示」の中心をそろえよう。"}]},
      {"reading":"たいわ","readingParts":["たい","わ"],"before":"自分との","after":"。","answer":"対話","icon":"🗣️","targetType":"core","chars":[{"char":"対","secret":"左右の高さをそろえて書こう。","memory":"左右の高さをそろえて書こう。","clue":"右の「寸」を小さめに。"},{"char":"話","secret":"左は「ごんべん」。","memory":"左は「ごんべん」。","clue":"左を細く、右を大きく。"}]}
    ]
  },
  {
    id: '2026-10-17-p74',
    label: '74ページ・上半分（書く①〜⑩）',
    shortLabel: '74ページ',
    source: '教材74ページ・上半分「書く」／漢字の組み立て①',
    addedAt: '2026-10-17',
    status: 'past',
    // Every kanji printed in the textbook sentence is a writable school-test target.
    // The lower 'ほかの言葉にチャレンジ！' section is not part of this test.
    schoolTest: [
      [{"text":"てっぱん","lineType":"straight","answer":"鉄板"},{"text":"でふたをする。"}],
      [{"text":"ふとい","lineType":"wavy","answer":"太い","kanji":"太","okuri":"い"},{"text":"でんちゅう","lineType":"straight","answer":"電柱"},{"text":"。"}],
      [{"text":"ゆでん","lineType":"straight","answer":"油田"},{"text":"をほる。"}],
      [{"text":"くうこう","lineType":"straight","answer":"空港"},{"text":"いき","lineType":"wavy","answer":"行き","kanji":"行","okuri":"き"},{"text":"のバス。"}],
      [{"text":"き","lineType":"straight","answer":"木"},{"text":"の"},{"text":"いた","lineType":"straight","answer":"板"},{"text":"を"},{"text":"きる","lineType":"wavy","answer":"切る","kanji":"切","okuri":"る"},{"text":"。"}],
      [{"text":"はしら","lineType":"straight","answer":"柱"},{"text":"を"},{"text":"たてる","lineType":"wavy","answer":"立てる","kanji":"立","okuri":"てる"},{"text":"。"}],
      [{"text":"あぶら","lineType":"straight","answer":"油"},{"text":"でいためる。"}],
      [{"text":"みなと","lineType":"straight","answer":"港"},{"text":"から"},{"text":"ふね","lineType":"straight","answer":"船"},{"text":"が"},{"text":"でる","lineType":"wavy","answer":"出る","kanji":"出","okuri":"る"},{"text":"。"}],
      [{"text":"かんじ","lineType":"straight","answer":"漢字"},{"text":"を"},{"text":"ぶぶん","lineType":"straight","answer":"部分"},{"text":"にわける。"}],
      [{"text":"ペンを"},{"text":"おさえる","lineType":"wavy","answer":"押さえる","kanji":"押","okuri":"さえる"},{"text":"。"}]
    ],
    stages: [
      {"reading":"てっぱん","readingParts":["てっ","ぱん"],"before":"","after":"でふたをする。","answer":"鉄板","icon":"🍳","targetType":"core","chars":[{"char":"鉄","secret":"左は金へん、右は失。","memory":"左は金へん、右は失。","clue":"左は金へん、右は失。"},{"char":"板","secret":"左は木へん、右は反。","memory":"左は木へん、右は反。","clue":"左は木へん、右は反。"}]},
      {"reading":"でんちゅう","readingParts":["でん","ちゅう"],"before":"太い","after":"。","answer":"電柱","icon":"⚡","targetType":"core","chars":[{"char":"電","secret":"上は雨かんむり。","memory":"上は雨かんむり。","clue":"上は雨かんむり。"},{"char":"柱","secret":"左は木へん、右は主。","memory":"左は木へん、右は主。","clue":"左は木へん、右は主。"}]},
      {"reading":"ゆでん","readingParts":["ゆ","でん"],"before":"","after":"をほる。","answer":"油田","icon":"🛢️","targetType":"core","chars":[{"char":"油","secret":"左はさんずい、右は由。","memory":"左はさんずい、右は由。","clue":"左はさんずい、右は由。"},{"char":"田","secret":"中のたて線と横線をそろえよう。","memory":"中のたて線と横線をそろえよう。","clue":"中のたて線と横線をそろえよう。"}]},
      {"reading":"くうこう","readingParts":["くう","こう"],"before":"","after":"行きのバス。","answer":"空港","icon":"✈️","targetType":"core","chars":[{"char":"空","secret":"上はあなかんむり、下は工。","memory":"上はあなかんむり、下は工。","clue":"上はあなかんむり、下は工。"},{"char":"港","secret":"左はさんずい。","memory":"左はさんずい。","clue":"左はさんずい。"}]},
      {"reading":"いた","readingParts":["いた"],"before":"木の","after":"を切る。","answer":"板","icon":"🪵","targetType":"core","chars":[{"char":"板","secret":"左は木へん、右は反。","memory":"左は木へん、右は反。","clue":"左は木へん、右は反。"}]},
      {"reading":"はしら","readingParts":["はしら"],"before":"","after":"を立てる。","answer":"柱","icon":"🏛️","targetType":"core","chars":[{"char":"柱","secret":"左は木へん、右は主。","memory":"左は木へん、右は主。","clue":"左は木へん、右は主。"}]},
      {"reading":"あぶら","readingParts":["あぶら"],"before":"","after":"でいためる。","answer":"油","icon":"🍳","targetType":"core","chars":[{"char":"油","secret":"左はさんずい、右は由。","memory":"左はさんずい、右は由。","clue":"左はさんずい、右は由。"}]},
      {"reading":"みなと","readingParts":["みなと"],"before":"","after":"から船が出る。","answer":"港","icon":"🚢","targetType":"core","chars":[{"char":"港","secret":"左はさんずい。","memory":"左はさんずい。","clue":"左はさんずい。"}]},
      {"reading":"ぶぶん","readingParts":["ぶ","ぶん"],"before":"漢字を","after":"にわける。","answer":"部分","icon":"🧩","targetType":"core","chars":[{"char":"部","secret":"右はおおざと。","memory":"右はおおざと。","clue":"右はおおざと。"},{"char":"分","secret":"上は八、下は刀。","memory":"上は八、下は刀。","clue":"上は八、下は刀。"}]},
      {"reading":"お","readingParts":["お"],"before":"ペンを","after":"。","answer":"押","icon":"✏️","targetType":"core","okuri":"さえる","okuriChoices":["さえる","える"],"chars":[{"char":"押","secret":"左はてへん、右は甲。","memory":"左はてへん、右は甲。","clue":"左はてへん、右は甲。"}]}
    ]
  },
  {
    "id": "2026-10-24-p78",
    "label": "78ページ・上半分（書く①〜⑩）",
    "shortLabel": "78ページ",
    "source": "教材78ページ・上半分「書く」／漢字の組み立て②",
    "addedAt": "2026-10-24",
    "status": "past",
    "schoolTest": [
      [
        {
          "text": "めぐすり",
          "lineType": "straight",
          "answer": "目薬"
        },
        {
          "text": "をさす。"
        }
      ],
      [
        {
          "text": "くさぶえ",
          "lineType": "straight",
          "answer": "草笛"
        },
        {
          "text": "をふく。"
        }
      ],
      [
        {
          "text": "ちゅうい",
          "lineType": "straight",
          "answer": "注意"
        },
        {
          "text": "して"
        },
        {
          "text": "きく",
          "lineType": "wavy",
          "answer": "聞く",
          "kanji": "聞",
          "okuri": "く"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "たいちょう",
          "lineType": "straight",
          "answer": "体調"
        },
        {
          "text": "が"
        },
        {
          "text": "わるい",
          "lineType": "wavy",
          "answer": "悪い",
          "kanji": "悪",
          "okuri": "い"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "にんきもの",
          "lineType": "straight",
          "answer": "人気者"
        },
        {
          "text": "になる。"
        }
      ],
      [
        {
          "text": "やっきょく",
          "lineType": "straight",
          "answer": "薬局"
        },
        {
          "text": "で"
        },
        {
          "text": "かい",
          "lineType": "wavy",
          "answer": "買い",
          "kanji": "買",
          "okuri": "い"
        },
        {
          "text": "もの",
          "lineType": "straight",
          "answer": "物"
        },
        {
          "text": "をする。"
        }
      ],
      [
        {
          "text": "きてき",
          "lineType": "straight",
          "answer": "汽笛"
        },
        {
          "text": "が"
        },
        {
          "text": "きこえる",
          "lineType": "wavy",
          "answer": "聞こえる",
          "kanji": "聞",
          "okuri": "こえる"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "お"
        },
        {
          "text": "ちゃ",
          "lineType": "straight",
          "answer": "茶"
        },
        {
          "text": "を"
        },
        {
          "text": "そそぐ",
          "lineType": "wavy",
          "answer": "注ぐ",
          "kanji": "注",
          "okuri": "ぐ"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "あくじ",
          "lineType": "straight",
          "answer": "悪事"
        },
        {
          "text": "が"
        },
        {
          "text": "みつかる",
          "lineType": "wavy",
          "answer": "見つかる",
          "kanji": "見",
          "okuri": "つかる"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "ひっしゃ",
          "lineType": "straight",
          "answer": "筆者"
        },
        {
          "text": "の"
        },
        {
          "text": "かんがえ",
          "lineType": "wavy",
          "answer": "考え",
          "kanji": "考",
          "okuri": "え"
        },
        {
          "text": "。"
        }
      ]
    ],
    "bonusWords": [
      {
        "reading": "くすりゆび",
        "answer": "薬指"
      },
      {
        "reading": "くちぶえ",
        "answer": "口笛"
      },
      {
        "reading": "ちゅうもく",
        "answer": "注目"
      },
      {
        "reading": "あくにん",
        "answer": "悪人"
      },
      {
        "reading": "わるもの",
        "answer": "悪者"
      },
      {
        "reading": "やくそう",
        "answer": "薬草"
      },
      {
        "reading": "よこぶえ",
        "answer": "横笛"
      },
      {
        "reading": "ちゅうもん",
        "answer": "注文"
      },
      {
        "reading": "あくよう",
        "answer": "悪用"
      },
      {
        "reading": "がくしゃ",
        "answer": "学者"
      }
    ],
    "stages": [
      {
        "reading": "めぐすり",
        "readingParts": [
          "め",
          "ぐすり"
        ],
        "before": "",
        "after": "をさす。",
        "answer": "目薬",
        "icon": "👁️",
        "targetType": "core",
        "chars": [
          {
            "char": "目",
            "secret": "中の横線をそろえよう。",
            "memory": "中の横線をそろえよう。",
            "clue": "中の横線をそろえよう。"
          },
          {
            "char": "薬",
            "secret": "上はくさかんむり、下は楽。",
            "memory": "上はくさかんむり、下は楽。",
            "clue": "上はくさかんむり、下は楽。"
          }
        ]
      },
      {
        "reading": "くさぶえ",
        "readingParts": [
          "くさ",
          "ぶえ"
        ],
        "before": "",
        "after": "をふく。",
        "answer": "草笛",
        "icon": "🎶",
        "targetType": "core",
        "chars": [
          {
            "char": "草",
            "secret": "くさかんむりの下は早。",
            "memory": "くさかんむりの下は早。",
            "clue": "くさかんむりの下は早。"
          },
          {
            "char": "笛",
            "secret": "上はたけかんむり、下は由。",
            "memory": "上はたけかんむり、下は由。",
            "clue": "上はたけかんむり、下は由。"
          }
        ]
      },
      {
        "reading": "ちゅうい",
        "readingParts": [
          "ちゅう",
          "い"
        ],
        "before": "",
        "after": "して聞く。",
        "answer": "注意",
        "icon": "👂",
        "targetType": "core",
        "chars": [
          {
            "char": "注",
            "secret": "左はさんずい、右は主。",
            "memory": "左はさんずい、右は主。",
            "clue": "左はさんずい、右は主。"
          },
          {
            "char": "意",
            "secret": "上から立・日・心の形。",
            "memory": "上から立・日・心の形。",
            "clue": "上から立・日・心の形。"
          }
        ]
      },
      {
        "reading": "わる",
        "readingParts": [
          "わる"
        ],
        "before": "体調が",
        "after": "。",
        "answer": "悪",
        "icon": "🌡️",
        "targetType": "core",
        "okuri": "い",
        "okuriChoices": [
          "い",
          "く",
          "さ"
        ],
        "chars": [
          {
            "char": "悪",
            "secret": "下の心を大きく書こう。",
            "memory": "下の心を大きく書こう。",
            "clue": "下の心を大きく書こう。"
          }
        ]
      },
      {
        "reading": "にんきもの",
        "readingParts": [
          "にん",
          "き",
          "もの"
        ],
        "before": "",
        "after": "になる。",
        "answer": "人気者",
        "icon": "🌟",
        "targetType": "core",
        "chars": [
          {
            "char": "人",
            "secret": "二画目を大きくはらおう。",
            "memory": "二画目を大きくはらおう。",
            "clue": "二画目を大きくはらおう。"
          },
          {
            "char": "気",
            "secret": "外の形と内側の線をよく見よう。",
            "memory": "外の形と内側の線をよく見よう。",
            "clue": "外の形と内側の線をよく見よう。"
          },
          {
            "char": "者",
            "secret": "下の日の形を整えよう。",
            "memory": "下の日の形を整えよう。",
            "clue": "下の日の形を整えよう。"
          }
        ]
      },
      {
        "reading": "やっきょく",
        "readingParts": [
          "やっ",
          "きょく"
        ],
        "before": "",
        "after": "で買い物をする。",
        "answer": "薬局",
        "icon": "💊",
        "targetType": "core",
        "chars": [
          {
            "char": "薬",
            "secret": "上はくさかんむり、下は楽。",
            "memory": "上はくさかんむり、下は楽。",
            "clue": "上はくさかんむり、下は楽。"
          },
          {
            "char": "局",
            "secret": "下に口があるよ。",
            "memory": "下に口があるよ。",
            "clue": "下に口があるよ。"
          }
        ]
      },
      {
        "reading": "きてき",
        "readingParts": [
          "き",
          "てき"
        ],
        "before": "",
        "after": "が聞こえる。",
        "answer": "汽笛",
        "icon": "🚂",
        "targetType": "core",
        "chars": [
          {
            "char": "汽",
            "secret": "左はさんずい、右は气の形。",
            "memory": "左はさんずい、右は气の形。",
            "clue": "左はさんずい、右は气の形。"
          },
          {
            "char": "笛",
            "secret": "上はたけかんむり、下は由。",
            "memory": "上はたけかんむり、下は由。",
            "clue": "上はたけかんむり、下は由。"
          }
        ]
      },
      {
        "reading": "そそ",
        "readingParts": [
          "そそ"
        ],
        "before": "お茶を",
        "after": "。",
        "answer": "注",
        "icon": "🍵",
        "targetType": "core",
        "okuri": "ぐ",
        "okuriChoices": [
          "ぐ",
          "く",
          "る"
        ],
        "chars": [
          {
            "char": "注",
            "secret": "左はさんずい、右は主。",
            "memory": "左はさんずい、右は主。",
            "clue": "左はさんずい、右は主。"
          }
        ]
      },
      {
        "reading": "あくじ",
        "readingParts": [
          "あく",
          "じ"
        ],
        "before": "",
        "after": "が見つかる。",
        "answer": "悪事",
        "icon": "🔎",
        "targetType": "core",
        "chars": [
          {
            "char": "悪",
            "secret": "下の心を大きく書こう。",
            "memory": "下の心を大きく書こう。",
            "clue": "下の心を大きく書こう。"
          },
          {
            "char": "事",
            "secret": "真ん中の縦画の位置をそろえよう。",
            "memory": "真ん中の縦画の位置をそろえよう。",
            "clue": "真ん中の縦画の位置をそろえよう。"
          }
        ]
      },
      {
        "reading": "ひっしゃ",
        "readingParts": [
          "ひっ",
          "しゃ"
        ],
        "before": "",
        "after": "の考え。",
        "answer": "筆者",
        "icon": "✏️",
        "targetType": "core",
        "chars": [
          {
            "char": "筆",
            "secret": "上はたけかんむり。",
            "memory": "上はたけかんむり。",
            "clue": "上はたけかんむり。"
          },
          {
            "char": "者",
            "secret": "下の日の形を整えよう。",
            "memory": "下の日の形を整えよう。",
            "clue": "下の日の形を整えよう。"
          }
        ]
      }
    ]
  },
  {
  "id": "2026-10-31-p82",
  "label": "82ページ・上半分（書く①〜⑩）",
  "shortLabel": "82ページ",
  "source": "教材82ページ・上半分「書く」／漢字の組み立て③",
  "addedAt": "2026-10-31",
  "status": "past",
  "schoolTest": [
    [
      {
        "text": "しょうぶ",
        "lineType": "straight",
        "answer": "勝負"
      },
      {
        "text": "をする。"
      }
    ],
    [
      {
        "text": "しゃこ",
        "lineType": "straight",
        "answer": "車庫"
      },
      {
        "text": "のくるま。"
      }
    ],
    [
      {
        "text": "でんぱ",
        "lineType": "straight",
        "answer": "電波"
      },
      {
        "text": "がとどく。"
      }
    ],
    [
      {
        "text": "ほうそう",
        "lineType": "straight",
        "answer": "放送"
      },
      {
        "text": "がながれる。"
      }
    ],
    [
      {
        "text": "べんきょう",
        "lineType": "straight",
        "answer": "勉強"
      },
      {
        "text": "がはかどる。"
      }
    ],
    [
      {
        "text": "しあいに"
      },
      {
        "text": "かつ",
        "lineType": "wavy",
        "answer": "勝つ",
        "kanji": "勝",
        "okuri": "つ"
      },
      {
        "text": "。"
      }
    ],
    [
      {
        "text": "かぜがふいて"
      },
      {
        "text": "なみ",
        "lineType": "straight",
        "answer": "波"
      },
      {
        "text": "がたつ。"
      }
    ],
    [
      {
        "text": "やを"
      },
      {
        "text": "はなつ",
        "lineType": "wavy",
        "answer": "放つ",
        "kanji": "放",
        "okuri": "つ"
      },
      {
        "text": "。"
      }
    ],
    [
      {
        "text": "げきのやくが"
      },
      {
        "text": "きまる",
        "lineType": "wavy",
        "answer": "決まる",
        "kanji": "決",
        "okuri": "まる"
      },
      {
        "text": "。"
      }
    ],
    [
      {
        "text": "がめん",
        "lineType": "straight",
        "answer": "画面"
      },
      {
        "text": "をよくみる。"
      }
    ]
  ],
  "stages": [
    {
      "reading": "しょうぶ",
      "readingParts": [
        "しょうぶ"
      ],
      "before": "",
      "after": "をする。",
      "answer": "勝負",
      "icon": "🏆",
      "targetType": "core",
      "chars": [
        {
          "char": "勝",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        },
        {
          "char": "負",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "しゃこ",
      "readingParts": [
        "しゃこ"
      ],
      "before": "",
      "after": "のくるま。",
      "answer": "車庫",
      "icon": "🚗",
      "targetType": "core",
      "chars": [
        {
          "char": "車",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        },
        {
          "char": "庫",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "でんぱ",
      "readingParts": [
        "でんぱ"
      ],
      "before": "",
      "after": "がとどく。",
      "answer": "電波",
      "icon": "📡",
      "targetType": "core",
      "chars": [
        {
          "char": "電",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        },
        {
          "char": "波",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "ほうそう",
      "readingParts": [
        "ほうそう"
      ],
      "before": "",
      "after": "がながれる。",
      "answer": "放送",
      "icon": "📺",
      "targetType": "core",
      "chars": [
        {
          "char": "放",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        },
        {
          "char": "送",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "べんきょう",
      "readingParts": [
        "べんきょう"
      ],
      "before": "",
      "after": "がはかどる。",
      "answer": "勉強",
      "icon": "📚",
      "targetType": "core",
      "chars": [
        {
          "char": "勉",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        },
        {
          "char": "強",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "か",
      "readingParts": [
        "か"
      ],
      "before": "しあいに",
      "after": "。",
      "answer": "勝",
      "icon": "🏅",
      "targetType": "core",
      "okuri": "つ",
      "okuriChoices": [
        "つ",
        "かつ"
      ],
      "chars": [
        {
          "char": "勝",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "なみ",
      "readingParts": [
        "なみ"
      ],
      "before": "かぜがふいて",
      "after": "が立つ。",
      "answer": "波",
      "icon": "🌊",
      "targetType": "core",
      "chars": [
        {
          "char": "波",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "はな",
      "readingParts": [
        "はな"
      ],
      "before": "やを",
      "after": "。",
      "answer": "放",
      "icon": "🏹",
      "targetType": "core",
      "okuri": "つ",
      "okuriChoices": [
        "つ",
        "はなつ"
      ],
      "chars": [
        {
          "char": "放",
          "secret": "字の形と書き順をよく見よう。",
          "memory": "字の形と書き順をよく見よう。",
          "clue": "字の形と書き順をよく見よう。"
        }
      ]
    },
    {
      "reading": "き",
      "readingParts": [
        "き"
      ],
      "before": "げきのやくが",
      "after": "。",
      "answer": "決",
      "icon": "🎭",
      "targetType": "core",
      "okuri": "まる",
      "okuriChoices": [
        "まる",
        "る",
        "きまる"
      ],
      "chars": [
        {
          "char": "決",
          "secret": "左はさんずい、右の形もよく見よう。",
          "memory": "左はさんずい、右の形もよく見よう。",
          "clue": "左はさんずい、右の形もよく見よう。"
        }
      ]
    },
    {
      "reading": "がめん",
      "readingParts": [
        "が",
        "めん"
      ],
      "before": "",
      "after": "をよく見る。",
      "answer": "画面",
      "icon": "🖥️",
      "targetType": "core",
      "chars": [
        {
          "char": "画",
          "secret": "上の横線と中の形を見よう。",
          "memory": "上の横線と中の形を見よう。",
          "clue": "上の横線と中の形を見よう。"
        },
        {
          "char": "面",
          "secret": "中の線をそろえて書こう。",
          "memory": "中の線をそろえて書こう。",
          "clue": "中の線をそろえて書こう。"
        }
      ]
    }
  ]
},
  {
    "id": "2026-11-07-test6-p23",
    "label": "漢字テスト6・書く①〜⑩",
    "shortLabel": "テスト6",
    "source": "添付「漢字テスト6.pdf」／光3・下 5〜23／ちいちゃんのかげおくり①／上段「書く」",
    "addedAt": "2026-11-07",
    "status": "past",
    "schoolTest": [
      [
        {
          "text": "かんそう",
          "lineType": "straight",
          "answer": "感想"
        },
        {
          "text": "をつたえる。"
        }
      ],
      [
        {
          "text": "はなを"
        },
        {
          "text": "しゃせい",
          "lineType": "straight",
          "answer": "写生"
        },
        {
          "text": "する。"
        }
      ],
      [
        {
          "text": "しんそう",
          "lineType": "straight",
          "answer": "真相"
        },
        {
          "text": "があきらかになる。"
        }
      ],
      [
        {
          "text": "れっしゃ",
          "lineType": "straight",
          "answer": "列車"
        },
        {
          "text": "がとおる。"
        }
      ],
      [
        {
          "text": "ち",
          "lineType": "straight",
          "answer": "血"
        },
        {
          "text": "がにじむ。"
        }
      ],
      [
        {
          "text": "くらい",
          "lineType": "wavy",
          "answer": "暗い",
          "kanji": "暗",
          "okuri": "い"
        },
        {
          "text": "みちをとおる。"
        }
      ],
      [
        {
          "text": "ふるい"
        },
        {
          "text": "はし",
          "lineType": "straight",
          "answer": "橋"
        },
        {
          "text": "をわたる。"
        }
      ],
      [
        {
          "text": "まごころ",
          "lineType": "straight",
          "answer": "真心"
        },
        {
          "text": "をこめる。"
        }
      ],
      [
        {
          "text": "あんごう",
          "lineType": "straight",
          "answer": "暗号"
        },
        {
          "text": "をとく。"
        }
      ],
      [
        {
          "text": "ほどうきょう",
          "lineType": "straight",
          "answer": "歩道橋"
        },
        {
          "text": "をわたる。"
        }
      ]
    ],
    "bonusWords": [
      {
        "reading": "りそう",
        "answer": "理想"
      },
      {
        "reading": "しょしゃ",
        "answer": "書写"
      },
      {
        "reading": "しゃしん",
        "answer": "写真"
      },
      {
        "reading": "ぎょうれつ",
        "answer": "行列"
      },
      {
        "reading": "けっしょく",
        "answer": "血色"
      },
      {
        "reading": "あんこく",
        "answer": "暗黒"
      },
      {
        "reading": "いしばし",
        "answer": "石橋"
      },
      {
        "reading": "しんり",
        "answer": "真理"
      },
      {
        "reading": "あんぜん",
        "answer": "安全"
      },
      {
        "reading": "てっきょう",
        "answer": "鉄橋"
      }
    ],
    "stages": [
      {
        "reading": "かんそう",
        "readingParts": [
          "かん",
          "そう"
        ],
        "before": "",
        "after": "をつたえる。",
        "answer": "感想",
        "icon": "💭",
        "targetType": "core",
        "chars": [
          {
            "char": "感",
            "secret": "上の形と下の心を分けて書こう。",
            "memory": "上の形と下の心を分けて書こう。",
            "clue": "上の形と下の心を分けて書こう。"
          },
          {
            "char": "想",
            "secret": "上の相と下の心を分けて見よう。",
            "memory": "上の相と下の心を分けて見よう。",
            "clue": "上の相と下の心を分けて見よう。"
          }
        ]
      },
      {
        "reading": "しゃせい",
        "readingParts": [
          "しゃ",
          "せい"
        ],
        "before": "はなを",
        "after": "する。",
        "answer": "写生",
        "icon": "🎨",
        "targetType": "core",
        "chars": [
          {
            "char": "写",
            "secret": "上のわかんむりを小さく書こう。",
            "memory": "上のわかんむりを小さく書こう。",
            "clue": "上のわかんむりを小さく書こう。"
          },
          {
            "char": "生",
            "secret": "中心のたて線と横線をそろえよう。",
            "memory": "中心のたて線と横線をそろえよう。",
            "clue": "中心のたて線と横線をそろえよう。"
          }
        ]
      },
      {
        "reading": "しんそう",
        "readingParts": [
          "しん",
          "そう"
        ],
        "before": "",
        "after": "があきらかになる。",
        "answer": "真相",
        "icon": "🔎",
        "targetType": "core",
        "chars": [
          {
            "char": "真",
            "secret": "中の線と下の八の形をよく見よう。",
            "memory": "中の線と下の八の形をよく見よう。",
            "clue": "中の線と下の八の形をよく見よう。"
          },
          {
            "char": "相",
            "secret": "左は木へん、右は目。",
            "memory": "左は木へん、右は目。",
            "clue": "左は木へん、右は目。"
          }
        ]
      },
      {
        "reading": "れっしゃ",
        "readingParts": [
          "れっ",
          "しゃ"
        ],
        "before": "",
        "after": "がとおる。",
        "answer": "列車",
        "icon": "🚆",
        "targetType": "core",
        "chars": [
          {
            "char": "列",
            "secret": "右はりっとう。",
            "memory": "右はりっとう。",
            "clue": "右はりっとう。"
          },
          {
            "char": "車",
            "secret": "中心のたて線をそろえよう。",
            "memory": "中心のたて線をそろえよう。",
            "clue": "中心のたて線をそろえよう。"
          }
        ]
      },
      {
        "reading": "ち",
        "readingParts": [
          "ち"
        ],
        "before": "",
        "after": "がにじむ。",
        "answer": "血",
        "icon": "🩸",
        "targetType": "core",
        "chars": [
          {
            "char": "血",
            "secret": "下の皿の形をよく見よう。",
            "memory": "下の皿の形をよく見よう。",
            "clue": "下の皿の形をよく見よう。"
          }
        ]
      },
      {
        "reading": "くら",
        "readingParts": [
          "くら"
        ],
        "before": "",
        "after": "みちをとおる。",
        "answer": "暗",
        "icon": "🌙",
        "targetType": "core",
        "okuri": "い",
        "okuriChoices": [
          "い",
          "く",
          "る"
        ],
        "chars": [
          {
            "char": "暗",
            "secret": "左は日へん、右は音。",
            "memory": "左は日へん、右は音。",
            "clue": "左は日へん、右は音。"
          }
        ]
      },
      {
        "reading": "はし",
        "readingParts": [
          "はし"
        ],
        "before": "ふるい",
        "after": "をわたる。",
        "answer": "橋",
        "icon": "🌉",
        "targetType": "core",
        "chars": [
          {
            "char": "橋",
            "secret": "左は木へん、右の形に気をつけよう。",
            "memory": "左は木へん、右の形に気をつけよう。",
            "clue": "左は木へん、右の形に気をつけよう。"
          }
        ]
      },
      {
        "reading": "まごころ",
        "readingParts": [
          "ま",
          "ごころ"
        ],
        "before": "",
        "after": "をこめる。",
        "answer": "真心",
        "icon": "💝",
        "targetType": "core",
        "chars": [
          {
            "char": "真",
            "secret": "中の線と下の八の形をよく見よう。",
            "memory": "中の線と下の八の形をよく見よう。",
            "clue": "中の線と下の八の形をよく見よう。"
          },
          {
            "char": "心",
            "secret": "はねと点の位置をよく見よう。",
            "memory": "はねと点の位置をよく見よう。",
            "clue": "はねと点の位置をよく見よう。"
          }
        ]
      },
      {
        "reading": "あんごう",
        "readingParts": [
          "あん",
          "ごう"
        ],
        "before": "",
        "after": "をとく。",
        "answer": "暗号",
        "icon": "🔐",
        "targetType": "core",
        "chars": [
          {
            "char": "暗",
            "secret": "左は日へん、右は音。",
            "memory": "左は日へん、右は音。",
            "clue": "左は日へん、右は音。"
          },
          {
            "char": "号",
            "secret": "上は口、下は曲がる形。",
            "memory": "上は口、下は曲がる形。",
            "clue": "上は口、下は曲がる形。"
          }
        ]
      },
      {
        "reading": "ほどうきょう",
        "readingParts": [
          "ほ",
          "どう",
          "きょう"
        ],
        "before": "",
        "after": "をわたる。",
        "answer": "歩道橋",
        "icon": "🚶",
        "targetType": "core",
        "chars": [
          {
            "char": "歩",
            "secret": "上の止と下の形を分けよう。",
            "memory": "上の止と下の形を分けよう。",
            "clue": "上の止と下の形を分けよう。"
          },
          {
            "char": "道",
            "secret": "しんにょうの形をよく見よう。",
            "memory": "しんにょうの形をよく見よう。",
            "clue": "しんにょうの形をよく見よう。"
          },
          {
            "char": "橋",
            "secret": "左は木へん、右の形に気をつけよう。",
            "memory": "左は木へん、右の形に気をつけよう。",
            "clue": "左は木へん、右の形に気をつけよう。"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-10-ch10-p30",
    "label": "ぐんぐん下9・10・書く①〜⑩",
    "shortLabel": "ぐんぐん下9・10",
    "source": "2026-11-10受領写真／ぐんぐん下9・10／上段「書く」①〜⑩",
    "addedAt": "2026-11-10",
    "status": "past",
    "schoolTest": [
      [
        {
          "text": "あつい",
          "lineType": "wavy",
          "answer": "暑い",
          "kanji": "暑",
          "okuri": "い"
        },
        {
          "text": "ひ",
          "lineType": "straight",
          "answer": "日"
        },
        {
          "text": "がつづく。"
        }
      ],
      [
        {
          "text": "さむい",
          "lineType": "wavy",
          "answer": "寒い",
          "kanji": "寒",
          "okuri": "い"
        },
        {
          "text": "きせつ。"
        }
      ],
      [
        {
          "text": "かばんが"
        },
        {
          "text": "かるい",
          "lineType": "wavy",
          "answer": "軽い",
          "kanji": "軽",
          "okuri": "い"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "おさない"
        },
        {
          "text": "いのち",
          "lineType": "straight",
          "answer": "命"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "だいいち",
          "lineType": "straight",
          "answer": "第一"
        },
        {
          "text": "に"
        },
        {
          "text": "かんがえる",
          "lineType": "wavy",
          "answer": "考える",
          "kanji": "考",
          "okuri": "える"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "しょちゅう",
          "lineType": "straight",
          "answer": "暑中"
        },
        {
          "text": "みまいを"
        },
        {
          "text": "かく",
          "lineType": "wavy",
          "answer": "書く",
          "kanji": "書",
          "okuri": "く"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "かん",
          "lineType": "straight",
          "answer": "寒"
        },
        {
          "text": "ぷう",
          "lineType": "straight",
          "answer": "風"
        },
        {
          "text": "がふきつける。"
        }
      ],
      [
        {
          "text": "けいしょく",
          "lineType": "straight",
          "answer": "軽食"
        },
        {
          "text": "をとる。"
        }
      ],
      [
        {
          "text": "めい",
          "lineType": "straight",
          "answer": "命"
        },
        {
          "text": "れいにしたがう。"
        }
      ],
      [
        {
          "text": "たいよう",
          "lineType": "straight",
          "answer": "太陽"
        },
        {
          "text": "が"
        },
        {
          "text": "でてくる",
          "lineType": "wavy",
          "answer": "出てくる",
          "kanji": "出",
          "okuri": "てくる"
        },
        {
          "text": "。"
        }
      ]
    ],
    "bonusWords": [
      {
        "reading": "ざんしょ",
        "answer": "残暑"
      },
      {
        "reading": "かんちゅう",
        "answer": "寒中"
      },
      {
        "reading": "かるいし",
        "answer": "軽石"
      },
      {
        "reading": "めいちゅう",
        "answer": "命中"
      },
      {
        "reading": "らくだい",
        "answer": "落第"
      },
      {
        "reading": "もうしょ",
        "answer": "猛暑"
      },
      {
        "reading": "さむぞら",
        "answer": "寒空"
      },
      {
        "reading": "けいゆ",
        "answer": "軽油"
      },
      {
        "reading": "せいめい",
        "answer": "生命"
      },
      {
        "reading": "ようき",
        "answer": "陽気"
      }
    ],
    "stages": [
      {
        "reading": "あつ",
        "readingParts": [
          "あつ"
        ],
        "before": "",
        "after": "日がつづく。",
        "answer": "暑",
        "icon": "☀️",
        "targetType": "core",
        "okuri": "い",
        "okuriChoices": [
          "い",
          "く"
        ],
        "chars": [
          {
            "char": "暑",
            "secret": "上は日、下は者。形を二つに分けて見よう。",
            "memory": "上は日、下は者。形を二つに分けて見よう。",
            "clue": "上は日、下は者。形を二つに分けて見よう。"
          }
        ]
      },
      {
        "reading": "さむ",
        "readingParts": [
          "さむ"
        ],
        "before": "",
        "after": "きせつ。",
        "answer": "寒",
        "icon": "❄️",
        "targetType": "core",
        "okuri": "い",
        "okuriChoices": [
          "い",
          "く"
        ],
        "chars": [
          {
            "char": "寒",
            "secret": "うかんむりの下の線と点の位置を見よう。",
            "memory": "うかんむりの下の線と点の位置を見よう。",
            "clue": "うかんむりの下の線と点の位置を見よう。"
          }
        ]
      },
      {
        "reading": "かる",
        "readingParts": [
          "かる"
        ],
        "before": "かばんが",
        "after": "。",
        "answer": "軽",
        "icon": "🎒",
        "targetType": "core",
        "okuri": "い",
        "okuriChoices": [
          "い",
          "く"
        ],
        "chars": [
          {
            "char": "軽",
            "secret": "左は車へん、右の形をよく見よう。",
            "memory": "左は車へん、右の形をよく見よう。",
            "clue": "左は車へん、右の形をよく見よう。"
          }
        ]
      },
      {
        "reading": "いのち",
        "readingParts": [
          "いのち"
        ],
        "before": "おさない",
        "after": "。",
        "answer": "命",
        "icon": "💗",
        "targetType": "core",
        "chars": [
          {
            "char": "命",
            "secret": "上は人と一、下に口と卩の形。",
            "memory": "上は人と一、下に口と卩の形。",
            "clue": "上は人と一、下に口と卩の形。"
          }
        ]
      },
      {
        "reading": "だいいち",
        "readingParts": [
          "だい",
          "いち"
        ],
        "before": "",
        "after": "に考える。",
        "answer": "第一",
        "icon": "🥇",
        "targetType": "core",
        "chars": [
          {
            "char": "第",
            "secret": "竹かんむりの下の形を丁寧に。",
            "memory": "竹かんむりの下の形を丁寧に。",
            "clue": "竹かんむりの下の形を丁寧に。"
          },
          {
            "char": "一",
            "secret": "横線一本をまっすぐ引こう。",
            "memory": "横線一本をまっすぐ引こう。",
            "clue": "横線一本をまっすぐ引こう。"
          }
        ]
      },
      {
        "reading": "しょちゅう",
        "readingParts": [
          "しょ",
          "ちゅう"
        ],
        "before": "",
        "after": "みまいを書く。",
        "answer": "暑中",
        "icon": "✉️",
        "targetType": "core",
        "chars": [
          {
            "char": "暑",
            "secret": "上は日、下は者。形を二つに分けて見よう。",
            "memory": "上は日、下は者。形を二つに分けて見よう。",
            "clue": "上は日、下は者。形を二つに分けて見よう。"
          },
          {
            "char": "中",
            "secret": "口の中心をたて線が通る。",
            "memory": "口の中心をたて線が通る。",
            "clue": "口の中心をたて線が通る。"
          }
        ]
      },
      {
        "reading": "かん",
        "readingParts": [
          "かん"
        ],
        "before": "",
        "after": "風がふきつける。",
        "answer": "寒",
        "icon": "🌬️",
        "targetType": "core",
        "chars": [
          {
            "char": "寒",
            "secret": "うかんむりの下の線と点の位置を見よう。",
            "memory": "うかんむりの下の線と点の位置を見よう。",
            "clue": "うかんむりの下の線と点の位置を見よう。"
          }
        ]
      },
      {
        "reading": "けいしょく",
        "readingParts": [
          "けい",
          "しょく"
        ],
        "before": "",
        "after": "をとる。",
        "answer": "軽食",
        "icon": "🥪",
        "targetType": "core",
        "chars": [
          {
            "char": "軽",
            "secret": "左は車へん、右の形をよく見よう。",
            "memory": "左は車へん、右の形をよく見よう。",
            "clue": "左は車へん、右の形をよく見よう。"
          },
          {
            "char": "食",
            "secret": "上の人の形と下の形を分けよう。",
            "memory": "上の人の形と下の形を分けよう。",
            "clue": "上の人の形と下の形を分けよう。"
          }
        ]
      },
      {
        "reading": "めい",
        "readingParts": [
          "めい"
        ],
        "before": "",
        "after": "れいにしたがう。",
        "answer": "命",
        "icon": "📢",
        "targetType": "core",
        "chars": [
          {
            "char": "命",
            "secret": "上は人と一、下に口と卩の形。",
            "memory": "上は人と一、下に口と卩の形。",
            "clue": "上は人と一、下に口と卩の形。"
          }
        ]
      },
      {
        "reading": "たいよう",
        "readingParts": [
          "たい",
          "よう"
        ],
        "before": "",
        "after": "が出てくる。",
        "answer": "太陽",
        "icon": "🌅",
        "targetType": "core",
        "chars": [
          {
            "char": "太",
            "secret": "大の中に点を打つ。",
            "memory": "大の中に点を打つ。",
            "clue": "大の中に点を打つ。"
          },
          {
            "char": "陽",
            "secret": "左はこざとへん。右の上下の形を見よう。",
            "memory": "左はこざとへん。右の上下の形を見よう。",
            "clue": "左はこざとへん。右の上下の形を見よう。"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-19-kanji14-p31",
    "label": "漢字14・書く①〜⑩（31〜33ページ）",
    "shortLabel": "漢字14 書く",
    "source": "2026-11-19受領写真／光3・下31〜33／上段「14 書く」①〜⑩",
    "addedAt": "2026-11-19",
    "status": "past",
    "schoolTest": [
      [
        {
          "text": "ほん",
          "lineType": "straight",
          "answer": "本"
        },
        {
          "text": "を"
        },
        {
          "text": "よみ",
          "lineType": "wavy",
          "answer": "読み",
          "kanji": "読",
          "okuri": "み"
        },
        {
          "text": "かえす",
          "lineType": "wavy",
          "answer": "返す",
          "kanji": "返",
          "okuri": "す"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "ぶん",
          "lineType": "straight",
          "answer": "文"
        },
        {
          "text": "の"
        },
        {
          "text": "しゅご",
          "lineType": "straight",
          "answer": "主語"
        },
        {
          "text": "をさがす。"
        }
      ],
      [
        {
          "text": "きゅうしゅう",
          "lineType": "straight",
          "answer": "九州"
        },
        {
          "text": "へ"
        },
        {
          "text": "いく",
          "lineType": "wavy",
          "answer": "行く",
          "kanji": "行",
          "okuri": "く"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "こや",
          "lineType": "straight",
          "answer": "小屋"
        },
        {
          "text": "をたてる。"
        }
      ],
      [
        {
          "text": "き",
          "lineType": "straight",
          "answer": "木"
        },
        {
          "text": "の"
        },
        {
          "text": "ね",
          "lineType": "straight",
          "answer": "根"
        },
        {
          "text": "っこがはる。"
        }
      ],
      [
        {
          "text": "おおきく",
          "lineType": "wavy",
          "answer": "大きく",
          "kanji": "大",
          "okuri": "きく"
        },
        {
          "text": "へんじ",
          "lineType": "straight",
          "answer": "返事"
        },
        {
          "text": "をする。"
        }
      ],
      [
        {
          "text": "おも",
          "lineType": "straight",
          "answer": "主"
        },
        {
          "text": "なメンバー。"
        }
      ],
      [
        {
          "text": "や",
          "lineType": "straight",
          "answer": "家"
        },
        {
          "text": "ぬし",
          "lineType": "straight",
          "answer": "主"
        },
        {
          "text": "が"
        },
        {
          "text": "でかける",
          "lineType": "wavy",
          "answer": "出かける",
          "kanji": "出",
          "okuri": "かける"
        },
        {
          "text": "。",
          "kanji": "出"
        }
      ],
      [
        {
          "text": "ビルの"
        },
        {
          "text": "おくじょう",
          "lineType": "straight",
          "answer": "屋上"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "こんき",
          "lineType": "straight",
          "answer": "根気"
        },
        {
          "text": "よくつづける。"
        }
      ]
    ],
    "bonusWords": [],
    "bonusNote": "下段『ほかの言葉にチャレンジ！』は写真下端で欠けているため未登録。内容を推測して補完しない。",
    "stages": [
      {
        "reading": "かえ",
        "readingParts": [
          "かえ"
        ],
        "before": "本を読み",
        "after": "。",
        "answer": "返",
        "icon": "📖",
        "targetType": "core",
        "okuri": "す",
        "okuriChoices": [
          "す",
          "る",
          "し"
        ],
        "chars": [
          {
            "char": "返",
            "secret": "しんにょうの上に反。折り返す形を思い出そう。",
            "memory": "しんにょうの上に反。折り返す形を思い出そう。",
            "clue": "しんにょうの上に反。折り返す形を思い出そう。"
          }
        ]
      },
      {
        "reading": "しゅご",
        "readingParts": [
          "しゅ",
          "ご"
        ],
        "before": "文の",
        "after": "をさがす。",
        "answer": "主語",
        "icon": "📝",
        "targetType": "core",
        "chars": [
          {
            "char": "主",
            "secret": "主は王の上に点。",
            "memory": "主は王の上に点。",
            "clue": "主は王の上に点。"
          },
          {
            "char": "語",
            "secret": "語は言へんと吾を組み合わせる。",
            "memory": "語は言へんと吾を組み合わせる。",
            "clue": "語は言へんと吾を組み合わせる。"
          }
        ]
      },
      {
        "reading": "きゅうしゅう",
        "readingParts": [
          "きゅう",
          "しゅう"
        ],
        "before": "",
        "after": "へ行く。",
        "answer": "九州",
        "icon": "🗾",
        "targetType": "core",
        "chars": [
          {
            "char": "九",
            "secret": "九の形と曲がりを確かめよう。",
            "memory": "九の形と曲がりを確かめよう。",
            "clue": "九の形と曲がりを確かめよう。"
          },
          {
            "char": "州",
            "secret": "州は点とたて線の並びに注意。",
            "memory": "州は点とたて線の並びに注意。",
            "clue": "州は点とたて線の並びに注意。"
          }
        ]
      },
      {
        "reading": "こや",
        "readingParts": [
          "こ",
          "や"
        ],
        "before": "",
        "after": "をたてる。",
        "answer": "小屋",
        "icon": "🏠",
        "targetType": "core",
        "chars": [
          {
            "char": "小",
            "secret": "小は中心のたて線を意識。",
            "memory": "小は中心のたて線を意識。",
            "clue": "小は中心のたて線を意識。"
          },
          {
            "char": "屋",
            "secret": "屋の上はしかばね、下は至。",
            "memory": "屋の上はしかばね、下は至。",
            "clue": "屋の上はしかばね、下は至。"
          }
        ]
      },
      {
        "reading": "ね",
        "readingParts": [
          "ね"
        ],
        "before": "木の",
        "after": "っこがはる。",
        "answer": "根",
        "icon": "🌳",
        "targetType": "core",
        "chars": [
          {
            "char": "根",
            "secret": "左は木へん、右は艮。",
            "memory": "左は木へん、右は艮。",
            "clue": "左は木へん、右は艮。"
          }
        ]
      },
      {
        "reading": "へんじ",
        "readingParts": [
          "へん",
          "じ"
        ],
        "before": "大きく",
        "after": "をする。",
        "answer": "返事",
        "icon": "💬",
        "targetType": "core",
        "chars": [
          {
            "char": "返",
            "secret": "しんにょうの上に反。",
            "memory": "しんにょうの上に反。",
            "clue": "しんにょうの上に反。"
          },
          {
            "char": "事",
            "secret": "上の一と下の口の形を確かめよう。",
            "memory": "上の一と下の口の形を確かめよう。",
            "clue": "上の一と下の口の形を確かめよう。"
          }
        ]
      },
      {
        "reading": "おも",
        "readingParts": [
          "おも"
        ],
        "before": "",
        "after": "メンバー。",
        "answer": "主",
        "icon": "👥",
        "targetType": "core",
        "okuri": "な",
        "okuriChoices": [
          "な",
          "に",
          "の"
        ],
        "chars": [
          {
            "char": "主",
            "secret": "上の点と王の形を整えよう。",
            "memory": "上の点と王の形を整えよう。",
            "clue": "上の点と王の形を整えよう。"
          }
        ]
      },
      {
        "reading": "ぬし",
        "readingParts": [
          "ぬし"
        ],
        "before": "家",
        "after": "が出かける。",
        "answer": "主",
        "icon": "🏡",
        "targetType": "core",
        "chars": [
          {
            "char": "主",
            "secret": "上の点と王の形を整えよう。",
            "memory": "上の点と王の形を整えよう。",
            "clue": "上の点と王の形を整えよう。"
          }
        ]
      },
      {
        "reading": "おくじょう",
        "readingParts": [
          "おく",
          "じょう"
        ],
        "before": "ビルの",
        "after": "。",
        "answer": "屋上",
        "icon": "🏢",
        "targetType": "core",
        "chars": [
          {
            "char": "屋",
            "secret": "屋の上はしかばね、下は至。",
            "memory": "屋の上はしかばね、下は至。",
            "clue": "屋の上はしかばね、下は至。"
          },
          {
            "char": "上",
            "secret": "上は横線2本とたて線。",
            "memory": "上は横線2本とたて線。",
            "clue": "上は横線2本とたて線。"
          }
        ]
      },
      {
        "reading": "こんき",
        "readingParts": [
          "こん",
          "き"
        ],
        "before": "",
        "after": "よくつづける。",
        "answer": "根気",
        "icon": "💪",
        "targetType": "core",
        "chars": [
          {
            "char": "根",
            "secret": "左は木へん、右は艮。",
            "memory": "左は木へん、右は艮。",
            "clue": "左は木へん、右は艮。"
          },
          {
            "char": "気",
            "secret": "気は上の線と内側の形に気をつけよう。",
            "memory": "気は上の線と内側の形に気をつけよう。",
            "clue": "気は上の線と内側の形に気をつけよう。"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-11-29-kanji18-p42",
    "label": "ぐんぐん下17・18／漢字18・書く①〜⑩",
    "shortLabel": "下18 書く",
    "source": "2026-11-29受領写真のMuse転記／光3・下33〜42（写真タブ）／上段「18 書く」①〜⑩",
    "addedAt": "2026-11-29",
    "status": "past",
    "schoolTest": [
      [
        {
          "text": "にもつ",
          "lineType": "straight",
          "answer": "荷物"
        },
        {
          "text": "をまとめる。"
        }
      ],
      [
        {
          "text": "ルールを"
        },
        {
          "text": "まもる",
          "lineType": "wavy",
          "answer": "守る",
          "kanji": "守",
          "okuri": "る"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "やく",
          "lineType": "straight",
          "answer": "役"
        },
        {
          "text": "わりをはたす。"
        }
      ],
      [
        {
          "text": "る"
        },
        {
          "text": "すばん",
          "lineType": "straight",
          "answer": "守番"
        },
        {
          "text": "をたのまれる。"
        }
      ],
      [
        {
          "text": "やきゅう",
          "lineType": "straight",
          "answer": "野球"
        },
        {
          "text": "の"
        },
        {
          "text": "しゅ",
          "lineType": "straight",
          "answer": "守"
        },
        {
          "text": "び。"
        }
      ],
      [
        {
          "text": "さんすう",
          "lineType": "straight",
          "answer": "算数"
        },
        {
          "text": "の"
        },
        {
          "text": "べんきょう",
          "lineType": "straight",
          "answer": "勉強"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "しゃしん",
          "lineType": "straight",
          "answer": "写真"
        },
        {
          "text": "をとる。"
        }
      ],
      [
        {
          "text": "スープの"
        },
        {
          "text": "あじ",
          "lineType": "straight",
          "answer": "味"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "はなしあい",
          "lineType": "wavy",
          "answer": "話し合い",
          "kanji": "話合",
          "kana": "しい"
        },
        {
          "text": "が"
        },
        {
          "text": "しんこう",
          "lineType": "straight",
          "answer": "進行"
        },
        {
          "text": "する。"
        }
      ],
      [
        {
          "text": "よむ",
          "lineType": "wavy",
          "answer": "読む",
          "kanji": "読",
          "okuri": "む"
        },
        {
          "text": "ほん",
          "lineType": "straight",
          "answer": "本"
        },
        {
          "text": "を"
        },
        {
          "text": "きめる",
          "lineType": "wavy",
          "answer": "決める",
          "kanji": "決",
          "okuri": "める"
        },
        {
          "text": "。"
        }
      ]
    ],
    "bonusWords": [],
    "bonusNote": "下段は依頼により対象外。下17の範囲表は未入手、届き次第追補。",
    "stages": [
      {
        "reading": "にもつ",
        "readingParts": [
          "に",
          "もつ"
        ],
        "before": "",
        "after": "をまとめる。",
        "answer": "荷物",
        "icon": "🎒",
        "targetType": "core",
        "chars": [
          {
            "char": "荷",
            "secret": "草かんむりの下に何。",
            "memory": "草かんむりの下に何。",
            "clue": "草かんむりの下に何。"
          },
          {
            "char": "物",
            "secret": "左はうしへん、右は勿。",
            "memory": "左はうしへん、右は勿。",
            "clue": "左はうしへん、右は勿。"
          }
        ]
      },
      {
        "reading": "まも",
        "readingParts": [
          "まも"
        ],
        "before": "ルールを",
        "after": "。",
        "answer": "守",
        "icon": "🛡️",
        "targetType": "core",
        "okuri": "る",
        "okuriChoices": [
          "る",
          "り",
          "れる"
        ],
        "chars": [
          {
            "char": "守",
            "secret": "うかんむりの下に寸。",
            "memory": "うかんむりの下に寸。",
            "clue": "うかんむりの下に寸。"
          }
        ]
      },
      {
        "reading": "やく",
        "readingParts": [
          "やく"
        ],
        "before": "",
        "after": "わりをはたす。",
        "answer": "役",
        "icon": "🎭",
        "targetType": "core",
        "chars": [
          {
            "char": "役",
            "secret": "左はぎょうにんべん、右は殳。",
            "memory": "左はぎょうにんべん、右は殳。",
            "clue": "左はぎょうにんべん、右は殳。"
          }
        ]
      },
      {
        "reading": "すばん",
        "readingParts": [
          "す",
          "ばん"
        ],
        "before": "る",
        "after": "をたのまれる。",
        "answer": "守番",
        "icon": "🏠",
        "targetType": "core",
        "chars": [
          {
            "char": "守",
            "secret": "うかんむりの下に寸。",
            "memory": "うかんむりの下に寸。",
            "clue": "うかんむりの下に寸。"
          },
          {
            "char": "番",
            "secret": "上の形と下の田を見よう。",
            "memory": "上の形と下の田を見よう。",
            "clue": "上の形と下の田を見よう。"
          }
        ]
      },
      {
        "reading": "しゅ",
        "readingParts": [
          "しゅ"
        ],
        "before": "野球の",
        "after": "び。",
        "answer": "守",
        "icon": "⚾",
        "targetType": "core",
        "chars": [
          {
            "char": "守",
            "secret": "うかんむりの下に寸。",
            "memory": "うかんむりの下に寸。",
            "clue": "うかんむりの下に寸。"
          }
        ]
      },
      {
        "reading": "べんきょう",
        "readingParts": [
          "べん",
          "きょう"
        ],
        "before": "算数の",
        "after": "。",
        "answer": "勉強",
        "icon": "📚",
        "targetType": "core",
        "chars": [
          {
            "char": "勉",
            "secret": "左は免、右は力。",
            "memory": "左は免、右は力。",
            "clue": "左は免、右は力。"
          },
          {
            "char": "強",
            "secret": "左は弓、右は上の形と虫。",
            "memory": "左は弓、右は上の形と虫。",
            "clue": "左は弓、右は上の形と虫。"
          }
        ]
      },
      {
        "reading": "しゃしん",
        "readingParts": [
          "しゃ",
          "しん"
        ],
        "before": "",
        "after": "をとる。",
        "answer": "写真",
        "icon": "📷",
        "targetType": "core",
        "chars": [
          {
            "char": "写",
            "secret": "わかんむりの下の形を見よう。",
            "memory": "わかんむりの下の形を見よう。",
            "clue": "わかんむりの下の形を見よう。"
          },
          {
            "char": "真",
            "secret": "上は十、下の横線と八の形。",
            "memory": "上は十、下の横線と八の形。",
            "clue": "上は十、下の横線と八の形。"
          }
        ]
      },
      {
        "reading": "あじ",
        "readingParts": [
          "あじ"
        ],
        "before": "スープの",
        "after": "。",
        "answer": "味",
        "icon": "🥣",
        "targetType": "core",
        "chars": [
          {
            "char": "味",
            "secret": "左は口、右は未。",
            "memory": "左は口、右は未。",
            "clue": "左は口、右は未。"
          }
        ]
      },
      {
        "reading": "しんこう",
        "readingParts": [
          "しん",
          "こう"
        ],
        "before": "話し合いが",
        "after": "する。",
        "answer": "進行",
        "icon": "💬",
        "targetType": "core",
        "chars": [
          {
            "char": "進",
            "secret": "しんにょうと隹の形。",
            "memory": "しんにょうと隹の形。",
            "clue": "しんにょうと隹の形。"
          },
          {
            "char": "行",
            "secret": "左はぎょうにんべん、右の横線とたて線。",
            "memory": "左はぎょうにんべん、右の横線とたて線。",
            "clue": "左はぎょうにんべん、右の横線とたて線。"
          }
        ]
      },
      {
        "reading": "き",
        "readingParts": [
          "き"
        ],
        "before": "読む本を",
        "after": "。",
        "answer": "決",
        "icon": "📖",
        "targetType": "core",
        "okuri": "める",
        "okuriChoices": [
          "める",
          "まる",
          "る"
        ],
        "chars": [
          {
            "char": "決",
            "secret": "左はさんずい、右は夬。",
            "memory": "左はさんずい、右は夬。",
            "clue": "左はさんずい、右は夬。"
          }
        ]
      }
    ]
  },
  {
    "id": "2026-12-02-kanji22-p55",
    "label": "ぐんぐん下22／漢字22・書く①〜⑩",
    "shortLabel": "下22 書く",
    "source": "2026-12-02受領写真／光3・下43〜55（写真タブ）／上段「22 書く」①〜⑩／すがたをかえるだいず・食べ物のひみつを教えます",
    "addedAt": "2026-12-02",
    "status": "current",
    "schoolTest": [
      [
        {
          "text": "だいず",
          "lineType": "straight",
          "answer": "大豆"
        },
        {
          "text": "が"
        },
        {
          "text": "はいった",
          "lineType": "wavy",
          "answer": "入った",
          "kanji": "入",
          "okuri": "った"
        },
        {
          "text": "しょくひん",
          "lineType": "straight",
          "answer": "食品"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "じょうぶに"
        },
        {
          "text": "そだつ",
          "lineType": "wavy",
          "answer": "育つ",
          "kanji": "育",
          "okuri": "つ"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "しょうか",
          "lineType": "straight",
          "answer": "消化"
        },
        {
          "text": "によい"
        },
        {
          "text": "しょくじ",
          "lineType": "straight",
          "answer": "食事"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "はこから"
        },
        {
          "text": "とり",
          "lineType": "wavy",
          "answer": "取り",
          "kanji": "取",
          "okuri": "り"
        },
        {
          "text": "だす",
          "lineType": "wavy",
          "answer": "出す",
          "kanji": "出",
          "okuri": "す"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "はな",
          "lineType": "straight",
          "answer": "花"
        },
        {
          "text": "がさく"
        },
        {
          "text": "じき",
          "lineType": "straight",
          "answer": "時期"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "はたけ",
          "lineType": "straight",
          "answer": "畑"
        },
        {
          "text": "に"
        },
        {
          "text": "みず",
          "lineType": "straight",
          "answer": "水"
        },
        {
          "text": "をまく。"
        }
      ],
      [
        {
          "text": "はじめと"
        },
        {
          "text": "おわり",
          "lineType": "wavy",
          "answer": "終わり",
          "kanji": "終",
          "okuri": "わり"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "まめ",
          "lineType": "straight",
          "answer": "豆"
        },
        {
          "text": "まきをする。"
        }
      ],
      [
        {
          "text": "こころ",
          "lineType": "straight",
          "answer": "心"
        },
        {
          "text": "を"
        },
        {
          "text": "はぐくむ",
          "lineType": "wavy",
          "answer": "育む",
          "kanji": "育",
          "okuri": "む"
        },
        {
          "text": "。"
        }
      ],
      [
        {
          "text": "ひ",
          "lineType": "straight",
          "answer": "火"
        },
        {
          "text": "が"
        },
        {
          "text": "きえる",
          "lineType": "wavy",
          "answer": "消える",
          "kanji": "消",
          "okuri": "える"
        },
        {
          "text": "。"
        }
      ]
    ],
    "bonusWords": [],
    "bonusNote": "下段「ほかの言葉にチャレンジ！」は対象外。",
    "stages": [
      {
        "reading": "だいず",
        "readingParts": [
          "だい",
          "ず"
        ],
        "before": "",
        "after": "が入った食品。",
        "answer": "大豆",
        "icon": "🫘",
        "targetType": "core",
        "chars": [
          {
            "char": "大",
            "secret": "横画と左はらい、右はらい。",
            "memory": "横画と左はらい、右はらい。",
            "clue": "横画と左はらい、右はらい。"
          },
          {
            "char": "豆",
            "secret": "横線、口、下の二つの点と横線。",
            "memory": "横線、口、下の二つの点と横線。",
            "clue": "横線、口、下の二つの点と横線。"
          }
        ]
      },
      {
        "reading": "そだ",
        "readingParts": [
          "そだ"
        ],
        "before": "じょうぶに",
        "after": "。",
        "answer": "育",
        "icon": "🌱",
        "targetType": "core",
        "okuri": "つ",
        "okuriChoices": [
          "つ",
          "てる",
          "ち"
        ],
        "chars": [
          {
            "char": "育",
            "secret": "上の形と下の月を見よう。",
            "memory": "上の形と下の月を見よう。",
            "clue": "上の形と下の月を見よう。"
          }
        ]
      },
      {
        "reading": "しょうか",
        "readingParts": [
          "しょう",
          "か"
        ],
        "before": "",
        "after": "によい食事。",
        "answer": "消化",
        "icon": "🍚",
        "targetType": "core",
        "chars": [
          {
            "char": "消",
            "secret": "左はさんずい、右は肖。",
            "memory": "左はさんずい、右は肖。",
            "clue": "左はさんずい、右は肖。"
          },
          {
            "char": "化",
            "secret": "左はにんべん、右はヒ。",
            "memory": "左はにんべん、右はヒ。",
            "clue": "左はにんべん、右はヒ。"
          }
        ]
      },
      {
        "reading": "と",
        "readingParts": [
          "と"
        ],
        "before": "はこから",
        "after": "出す。",
        "answer": "取",
        "icon": "📦",
        "targetType": "core",
        "okuri": "り",
        "okuriChoices": [
          "り",
          "る",
          "れ"
        ],
        "chars": [
          {
            "char": "取",
            "secret": "左は耳、右は又。",
            "memory": "左は耳、右は又。",
            "clue": "左は耳、右は又。"
          }
        ]
      },
      {
        "reading": "じき",
        "readingParts": [
          "じ",
          "き"
        ],
        "before": "花がさく",
        "after": "。",
        "answer": "時期",
        "icon": "🌸",
        "targetType": "core",
        "chars": [
          {
            "char": "時",
            "secret": "左は日、右は寺。",
            "memory": "左は日、右は寺。",
            "clue": "左は日、右は寺。"
          },
          {
            "char": "期",
            "secret": "左は其、右は月。",
            "memory": "左は其、右は月。",
            "clue": "左は其、右は月。"
          }
        ]
      },
      {
        "reading": "はたけ",
        "readingParts": [
          "はたけ"
        ],
        "before": "",
        "after": "に水をまく。",
        "answer": "畑",
        "icon": "🌿",
        "targetType": "core",
        "chars": [
          {
            "char": "畑",
            "secret": "左は火、右は田。",
            "memory": "左は火、右は田。",
            "clue": "左は火、右は田。"
          }
        ]
      },
      {
        "reading": "お",
        "readingParts": [
          "お"
        ],
        "before": "はじめと",
        "after": "。",
        "answer": "終",
        "icon": "🏁",
        "targetType": "core",
        "okuri": "わり",
        "okuriChoices": [
          "わり",
          "り",
          "える"
        ],
        "chars": [
          {
            "char": "終",
            "secret": "左はいとへん、右は冬。",
            "memory": "左はいとへん、右は冬。",
            "clue": "左はいとへん、右は冬。"
          }
        ]
      },
      {
        "reading": "まめ",
        "readingParts": [
          "まめ"
        ],
        "before": "",
        "after": "まきをする。",
        "answer": "豆",
        "icon": "🫘",
        "targetType": "core",
        "chars": [
          {
            "char": "豆",
            "secret": "横線、口、下の二つの点と横線。",
            "memory": "横線、口、下の二つの点と横線。",
            "clue": "横線、口、下の二つの点と横線。"
          }
        ]
      },
      {
        "reading": "はぐく",
        "readingParts": [
          "はぐく"
        ],
        "before": "心を",
        "after": "。",
        "answer": "育",
        "icon": "💗",
        "targetType": "core",
        "okuri": "む",
        "okuriChoices": [
          "む",
          "くむ",
          "つ"
        ],
        "chars": [
          {
            "char": "育",
            "secret": "上の形と下の月を見よう。",
            "memory": "上の形と下の月を見よう。",
            "clue": "上の形と下の月を見よう。"
          }
        ]
      },
      {
        "reading": "き",
        "readingParts": [
          "き"
        ],
        "before": "火が",
        "after": "。",
        "answer": "消",
        "icon": "🔥",
        "targetType": "core",
        "okuri": "える",
        "okuriChoices": [
          "える",
          "る",
          "す"
        ],
        "chars": [
          {
            "char": "消",
            "secret": "左はさんずい、右は肖。",
            "memory": "左はさんずい、右は肖。",
            "clue": "左はさんずい、右は肖。"
          }
        ]
      }
    ]
  }
];

const KANJI_TEST_HISTORY = [
  {
    id: 'kanji-test-13',
    testNo: 13,
    packId: '2026-09-previous',
    returnedAt: '2026-09-15',
    score: 65,
    reviewTargets: ['区切','整','表'],
    notes: [
      '周辺の既習漢字は概ね書けていたため、練習量は本命漢字に厚く配分する。',
      '区切るは「区」だけでなく「切」まで語として練習する。',
      '今後はテスト結果を蓄積し、学期末復習・テストがない週の復習・親向け印刷教材に再利用する。'
    ]
  },
  {
    id: 'kanji-test-14', testNo: 14, packId: '2026-09-21-p58',
    source: 'ぐんぐん58 / 漢字テスト14', returnedAt: '2026-09-25',
    score: 85, reviewTargets: [],
    notes: ['返却答案の記録のみ。習熟度・おすすめ順には反映しない。']
  }
];

window.MIORI_KANJI_TEST_HISTORY = KANJI_TEST_HISTORY;

let CURRENT_KANJI_PACK_ID = '2026-12-02-kanji22-p55';
let ACTIVE_KANJI_PACK_ID = CURRENT_KANJI_PACK_ID;

function kanjiPackById(id){
  return KANJI_PACKS.find(pack => pack.id === id) || KANJI_PACKS[0];
}

function useKanjiPack(id){
  const pack = kanjiPackById(id);
  if(!pack) return null;
  QUEST_STAGES.splice(0, QUEST_STAGES.length, ...cloneKanjiStages(pack.stages));
  ACTIVE_KANJI_PACK_ID = pack.id;
  return pack;
}

function currentKanjiPack(){
  return kanjiPackById(CURRENT_KANJI_PACK_ID);
}

function pastKanjiPacks(){
  return KANJI_PACKS.filter(pack => pack.id !== CURRENT_KANJI_PACK_ID);
}

function kanjiTestHistory(){
  return KANJI_TEST_HISTORY.slice();
}

// Preserve legacy numeric completion counters for Test 13. New packs use a
// namespaced key in the same map; island rewards still sum every counter.
function kanjiStageCompletionKey(index){
  return ACTIVE_KANJI_PACK_ID === '2026-09-previous' ? String(index) : `${ACTIVE_KANJI_PACK_ID}:${index}`;
}

// Append packs and change only the current pointer; never remove old records.
useKanjiPack(CURRENT_KANJI_PACK_ID);
