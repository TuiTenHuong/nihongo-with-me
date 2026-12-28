// 30-second Japanese Communication Quick Cheat Sheet ("Phao cứu sinh giao tiếp")
// Structured across 4 compact tabs; every item respects Global Display Mode + Particle Chunking + Dual-speed Audio.

export const CHEAT_SHEET_DATA = {
  survival: [
    {
      id: 'cs-sv-1',
      romaji: 'Sumimasen, chotto ii desu ka?',
      romajiChunked: 'Sumimasen, / chotto / ii desu ka?',
      ja: 'すみません、ちょっといいですか？',
      kana: 'すみません、ちょっといいですか？',
      vi: 'Xin lỗi, cho tôi hỏi chút được không ạ?'
    },
    {
      id: 'cs-sv-2',
      romaji: 'Arigatou gozaimasu!',
      romajiChunked: 'Arigatou / gozaimasu!',
      ja: 'ありがとうございます！',
      kana: 'ありがとうございます！',
      vi: 'Cảm ơn nhiều ạ!'
    },
    {
      id: 'cs-sv-3',
      romaji: 'Mou sukoshi yukkuri onegaishimasu.',
      romajiChunked: 'Mou sukoshi / yukkuri / onegaishimasu.',
      ja: 'もう少しゆっくりお願いします。',
      kana: 'もうすこしゆっくりおねがいします。',
      vi: 'Làm ơn nói chậm hơn một chút được không?'
    },
    {
      id: 'cs-sv-4',
      romaji: 'Mou ichido itte kudasai.',
      romajiChunked: 'Mou ichido / itte kudasai.',
      ja: 'もう一度言ってください。',
      kana: 'もういちどいってください。',
      vi: 'Làm ơn nhắc lại một lần nữa giúp tôi.'
    },
    {
      id: 'cs-sv-5',
      romaji: 'Sumimasen, yoku wakarimasen.',
      romajiChunked: 'Sumimasen, / yoku / wakarimasen.',
      ja: 'すみません、よく分かりません。',
      kana: 'すみません、よくわかりません。',
      vi: 'Xin lỗi, tôi chưa hiểu rõ lắm.'
    },
    {
      id: 'cs-sv-6',
      romaji: 'Kore wa ikura desu ka?',
      romajiChunked: 'Kore wa / ikura / desu ka?',
      ja: 'これはいくらですか？',
      kana: 'これはいくらですか？',
      vi: 'Cái này giá bao nhiêu tiền?'
    },
    {
      id: 'cs-sv-7',
      romaji: 'Toire wa doko desu ka?',
      romajiChunked: 'Toire wa / doko / desu ka?',
      ja: 'トイレはどこですか？',
      kana: 'といれはどこですか？',
      vi: 'Nhà vệ sinh ở đâu ạ?'
    },
    {
      id: 'cs-sv-8',
      romaji: 'Tasukete kudasai!',
      romajiChunked: 'Tasukete / kudasai!',
      ja: '助けてください！',
      kana: 'たすけてください！',
      vi: 'Làm ơn giúp tôi với!'
    },
    {
      id: 'cs-sv-9',
      romaji: 'Eigo ka Betonamugo wa hanasemasu ka?',
      romajiChunked: 'Eigo ka / Betonamugo wa / hanasemasu ka?',
      ja: '英語かベトナム語は話せますか？',
      kana: 'えいごかべとなむごははなせますか？',
      vi: 'Bạn có nói được tiếng Anh hay tiếng Việt không?'
    },
    {
      id: 'cs-sv-10',
      romaji: 'Daijoubu desu, ki ni shinaide kudasai.',
      romajiChunked: 'Daijoubu desu, / ki ni / shinaide kudasai.',
      ja: '大丈夫です、気にしないでください。',
      kana: 'だいじょうぶです、きにしないでください。',
      vi: 'Không sao đâu ạ, đừng bận tâm nhé!'
    }
  ],

  particles: [
    {
      id: 'cs-pt-1',
      badge: 'は • wa',
      rule: 'Đánh dấu chủ đề câu ("Về phần... thì..."). Viết は nhưng đọc là WA.',
      romaji: 'Watashi wa Betonamu-jin desu.',
      ja: '私はベトナム人です。',
      kana: 'わたしはべとなむじんです。',
      vi: 'Tôi là người Việt Nam.'
    },
    {
      id: 'cs-pt-2',
      badge: 'が • ga',
      rule: 'Nhấn mạnh chủ thể thực hiện hoặc cảm xúc/sở thích (suki, hoshii, wakaru).',
      romaji: 'Raamen ga daisuki desu!',
      ja: 'ラーメンが大好きです！',
      kana: 'らーめんがだいすきです！',
      vi: 'Tôi rất thích mì Ramen!'
    },
    {
      id: 'cs-pt-3',
      badge: 'を • o',
      rule: 'Đánh dấu tân ngữ chịu tác động của hành động. Viết を nhưng đọc là O.',
      romaji: 'Koohii o hitotsu kudasai.',
      ja: 'コーヒーを一つください。',
      kana: 'こーひーをひとつください。',
      vi: 'Cho tôi một ly cà phê nhé.'
    },
    {
      id: 'cs-pt-4',
      badge: 'に • ni',
      rule: 'Chỉ thời gian cụ thể, điểm đến hoặc nơi tồn tại tĩnh.',
      romaji: 'Shichi-ji ni eki de aimashou.',
      ja: '7時に駅で会いましょう。',
      kana: 'しちじにえきであいましょう。',
      vi: 'Hẹn gặp nhau lúc 7 giờ ở nhà ga nhé.'
    },
    {
      id: 'cs-pt-5',
      badge: 'で • de',
      rule: 'Chỉ nơi diễn ra hành động, phương tiện di chuyển hoặc công cụ.',
      romaji: 'Densha de Shibuya e ikimasu.',
      ja: '電車で渋谷へ行きます。',
      kana: 'でんしゃでしぶやへいきます。',
      vi: 'Tôi đi đến Shibuya bằng tàu điện.'
    },
    {
      id: 'cs-pt-6',
      badge: 'から • kara',
      rule: 'Có nghĩa "từ..." (thời gian/nơi chốn) hoặc "vì..." (lý do).',
      romaji: 'Betonamu kara kimashita.',
      ja: 'ベトナムから来ました。',
      kana: 'べとなむからきました。',
      vi: 'Tôi đến từ Việt Nam.'
    }
  ],

  fillers: [
    {
      id: 'cs-fl-1',
      tag: 'Câu giờ khi đang nghĩ',
      romaji: 'Eeto... ashita wa daijoubu desu.',
      ja: 'えーと…明日は大丈夫です。',
      kana: 'えーと、あしたはだいじょうぶです。',
      vi: 'À thì... ngày mai tôi rảnh đấy.'
    },
    {
      id: 'cs-fl-2',
      tag: 'Mở lời lịch sự / ngại ngùng',
      romaji: 'Ano... chotto shitsumon ga arimasu.',
      ja: 'あの…ちょっと質問があります。',
      kana: 'あの、ちょっとしつもんがあります。',
      vi: 'Ừm... cho tôi hỏi một chút nhé.'
    },
    {
      id: 'cs-fl-3',
      tag: 'Đồng tình suy ngẫm ("Đúng nhỉ")',
      romaji: 'Sou desu ne, sore wa ii desu ne.',
      ja: 'そうですね、それはいいですね。',
      kana: 'そうですね、それはいいですね。',
      vi: 'Đúng thế nhỉ, ý đó hay đấy.'
    },
    {
      id: 'cs-fl-4',
      tag: 'Ra vẻ hiểu ra ("À, thì ra là vậy")',
      romaji: 'Naruhodo! Wakarimashita.',
      ja: 'なるほど！分かりました。',
      kana: 'なるほど！わかりました。',
      vi: 'À, ra vậy! Tôi hiểu rồi.'
    },
    {
      id: 'cs-fl-5',
      tag: 'Từ chối nhẹ / làm mềm câu',
      romaji: 'Kyou wa chotto... sumimasen.',
      ja: '今日はちょっと…すみません。',
      kana: 'きょうはちょっと、すみません。',
      vi: 'Hôm nay hơi bất tiện chút... xin lỗi nhé.'
    },
    {
      id: 'cs-fl-6',
      tag: 'Hạ giọng ("Thôi thì / đại khái")',
      romaji: 'Maa, daijoubu desu yo!',
      ja: 'まあ、大丈夫ですよ！',
      kana: 'まあ、だいじょうぶですよ！',
      vi: 'Thôi thì, không sao đâu mà!'
    },
    {
      id: 'cs-fl-7',
      tag: 'Phản hồi thân mật ("Vậy à!")',
      romaji: 'Sokka! Sore wa yokatta ne.',
      ja: 'そっか！それはよかったね。',
      kana: 'そっか！それはよかったね。',
      vi: 'Vậy à! Thế thì tốt quá rồi.'
    },
    {
      id: 'cs-fl-8',
      tag: 'Đúng như mình nghĩ ("Quả nhiên")',
      romaji: 'Yappari! Oishii desu ne.',
      ja: 'やっぱり！美味しいですね。',
      kana: 'やっぱり！おいしいですね。',
      vi: 'Quả nhiên mà! Ngon thật đấy nhỉ.'
    }
  ],

  politeness: [
    {
      id: 'cs-pl-1',
      label: 'Cảm ơn',
      polite: {
        romaji: 'Arigatou gozaimasu',
        ja: 'ありがとうございます',
        kana: 'ありがとうございます',
        vi: 'Cảm ơn (lịch sự)'
      },
      casual: {
        romaji: 'Arigatou!',
        ja: 'ありがとう！',
        kana: 'ありがとう！',
        vi: 'Cảm ơn nhé!'
      }
    },
    {
      id: 'cs-pl-2',
      label: 'Ăn / Uống',
      polite: {
        romaji: 'Tabemasu / Nomimasu',
        ja: '食べます / 飲みます',
        kana: 'たべます / のみます',
        vi: 'Tôi ăn / Tôi uống'
      },
      casual: {
        romaji: 'Taberu / Nomu',
        ja: '食べる / 飲む',
        kana: 'たべる / のむ',
        vi: 'Ăn nè / Uống nè'
      }
    },
    {
      id: 'cs-pl-3',
      label: 'Đi cùng không?',
      polite: {
        romaji: 'Issho ni ikimasen ka?',
        ja: '一緒に行きませんか？',
        kana: 'いっしょにいきませんか？',
        vi: 'Bạn đi cùng không ạ?'
      },
      casual: {
        romaji: 'Issho ni ikanai?',
        ja: '一緒に行かない？',
        kana: 'いっしょにいかない？',
        vi: 'Đi chung hông?'
      }
    },
    {
      id: 'cs-pl-4',
      label: 'Hiểu rồi',
      polite: {
        romaji: 'Wakarimashita',
        ja: '分かりました',
        kana: 'わかりました',
        vi: 'Tôi hiểu rồi ạ'
      },
      casual: {
        romaji: 'Wakatta!',
        ja: '分かった！',
        kana: 'わかった！',
        vi: 'Ok hiểu rồi!'
      }
    },
    {
      id: 'cs-pl-5',
      label: 'Không phải / Không có',
      polite: {
        romaji: 'Chigaimasu / Arimasen',
        ja: '違います / ありません',
        kana: 'ちがいます / ありません',
        vi: 'Không phải ạ / Không có ạ'
      },
      casual: {
        romaji: 'Chigau yo / Nai yo',
        ja: '違うよ / ないよ',
        kana: 'ちがうよ / ないよ',
        vi: 'Sai rồi / Hết rồi'
      }
    },
    {
      id: 'cs-pl-6',
      label: 'Rất ngon!',
      polite: {
        romaji: 'Totemo oishii desu',
        ja: 'とても美味しいです',
        kana: 'とてもおいしいです',
        vi: 'Rất ngon ạ'
      },
      casual: {
        romaji: 'Meccha oishii!',
        ja: 'めっちゃ美味しい！',
        kana: 'めっちゃおいしい！',
        vi: 'Ngon xỉu luôn!'
      }
    },
    {
      id: 'cs-pl-7',
      label: 'Chào buổi sáng',
      polite: {
        romaji: 'Ohayou gozaimasu',
        ja: 'おはようございます',
        kana: 'おはようございます',
        vi: 'Chào buổi sáng ạ'
      },
      casual: {
        romaji: 'Ohayou!',
        ja: 'おはよう！',
        kana: 'おはよう！',
        vi: 'Sáng vui nhé!'
      }
    },
    {
      id: 'cs-pl-8',
      label: 'Làm ơn đợi chút',
      polite: {
        romaji: 'Shoushou omachi kudasai',
        ja: '少々お待ちください',
        kana: 'しょうしょうおまちください',
        vi: 'Xin vui lòng chờ một lát'
      },
      casual: {
        romaji: 'Chotto matte ne',
        ja: 'ちょっと待ってね',
        kana: 'ちょっとまってね',
        vi: 'Chờ tí nha'
      }
    }
  ]
};
