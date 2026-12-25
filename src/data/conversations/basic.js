export const BASIC_CONVERSATIONS = [
  {
    id: 'conv-1',
    title: 'Gặp bạn mới ở quán cà phê',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 1 & 3',
    setting: 'Buổi giao lưu ngôn ngữ ở quán cà phê Shibuya',
    emoji: '☕',
    avatarType: 'friend',
    partnerName: 'Sakura',
    tip: "Mở đầu bằng 'Hajimemashite' và chốt màn làm quen bằng 'Yoroshiku onegaishimasu'. Người Nhật rất thích khi bạn khen đồ uống hoặc món ăn Nhật!",
    lines: [
      {
        id: 'c1-1',
        speaker: 'partner',
        romaji: 'Konnichiwa! Hajimemashite, Sakura desu.',
        romajiChunked: 'Kon-ni-chi-wa! · Ha-ji-me-ma-shi-te, Sa-ku-ra de-su.',
        ja: 'こんにちは！はじめまして、さくらです。',
        kana: 'こんにちは！はじめまして、さくらです。',
        vi: 'Xin chào! Rất vui được gặp lần đầu, mình là Sakura.',
        pitchHint: "Lên giọng nhẹ ở 'Konnichiwa', hạ giọng ấm áp ở 'Sakura desu'."
      },
      {
        id: 'c1-2',
        speaker: 'user',
        promptVi: 'Hãy chào lại và giới thiệu bạn đến từ Việt Nam:',
        options: [
          {
            id: 'a',
            intentVi: 'Lịch sự đầy đủ (chuẩn lần đầu gặp)',
            romaji: 'Hajimemashite! Betonamu kara kimashita. Yoroshiku onegaishimasu.',
            romajiChunked: 'Ha-ji-me-ma-shi-te! · Be-to-na-mu ka-ra ki-ma-shi-ta. · Yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: 'はじめまして！ベトナムから来ました。よろしくお願いします。',
            kana: 'はじめまして！べとなむからきました。よろしくおねがいします。',
            vi: 'Rất vui được gặp! Tôi đến từ Việt Nam. Rất mong được giúp đỡ ạ.',
            pitchHint: 'Ngắt nhịp đều giữa 3 câu ngắn kèm nụ cười tươi.'
          },
          {
            id: 'b',
            intentVi: 'Gọn nhẹ, gần gũi',
            romaji: 'Konnichiwa! Minh desu. Betonamu kara kimashita.',
            romajiChunked: 'Kon-ni-chi-wa! · Min de-su. · Be-to-na-mu ka-ra ki-ma-shi-ta.',
            ja: 'こんにちは！ミンです。ベトナムから来ました。',
            kana: 'こんにちは！みんです。べとなむからきました。',
            vi: 'Xin chào! Mình là Minh, đến từ Việt Nam.',
            pitchHint: "Nhấn rõ tên và 'Betonamu' để bạn mới dễ nhớ."
          },
          {
            id: 'c',
            intentVi: 'Giới thiệu + khen quán cà phê',
            romaji: 'Hajimemashite! Kono kafe, suteki desu ne.',
            romajiChunked: 'Ha-ji-me-ma-shi-te! · Ko-no ka-fe, su-te-ki de-su ne.',
            ja: 'はじめまして！このカフェ、素敵ですね。',
            kana: 'はじめまして！このかふぇ、すてきですね。',
            vi: 'Rất vui được gặp! Quán cà phê này đẹp thật đấy nhỉ.',
            pitchHint: "Kéo nhẹ đuôi 'ne' tạo sự đồng cảm."
          }
        ]
      },
      {
        id: 'c1-3',
        speaker: 'partner',
        romaji: 'Betonamu desu ka! Betonamu koohii to foo ga daisuki desu yo.',
        romajiChunked: 'Be-to-na-mu de-su ka! · Be-to-na-mu koo-hii to foo ga dai-su-ki de-su yo.',
        ja: 'ベトナムですか！ベトナムコーヒーとフォーが大好きですよ。',
        kana: 'べとなむですか！べとなむこーひーとふぉーがだいすきですよ。',
        vi: 'Việt Nam à! Mình cực kỳ thích cà phê Việt Nam và phở luôn đấy!',
        pitchHint: "Hào hứng ở 'daisuki desu yo' (rất thích đấy)."
      },
      {
        id: 'c1-4',
        speaker: 'user',
        promptVi: 'Đáp lại lời khen hào hứng của Sakura và hỏi sở thích:',
        options: [
          {
            id: 'a',
            intentVi: 'Vui vẻ cảm ơn & khen lại món Nhật',
            romaji: 'Hontou ni? Ureshii desu! Watashi mo Nihon no ryouri ga suki desu.',
            romajiChunked: 'Hon-tou ni? · U-re-shii de-su! · Wa-ta-shi mo Ni-hon no ryou-ri ga su-ki de-su.',
            ja: '本当に？嬉しいです！私も日本の料理が好きです。',
            kana: 'ほんとうに？うれしいです！わたしもにほんのりょうりがすきです。',
            vi: 'Thật ạ? Mình vui quá! Mình cũng thích món ăn Nhật nữa.',
            pitchHint: "Lên giọng nhẹ ở 'Hontou ni?' tỏ vẻ bất ngờ vui."
          },
          {
            id: 'b',
            intentVi: 'Hỏi về sở thích cuối tuần',
            romaji: 'Arigatou gozaimasu! Sakura-san no shumi wa nan desu ka?',
            romajiChunked: 'A-ri-ga-tou go-za-i-ma-su! · Sa-ku-ra-san no shu-mi wa nan de-su ka?',
            ja: 'ありがとうございます！さくらさんの趣味は何ですか？',
            kana: 'ありがとうございます！さくらさんのしゅみはなんですか？',
            vi: 'Cảm ơn bạn nhiều! Sở thích của Sakura là gì thế?',
            pitchHint: "Nhớ gọi tên kèm '-san' khi mới quen nhé."
          }
        ]
      },
      {
        id: 'c1-5',
        speaker: 'partner',
        romaji: 'Shumi wa kafe meguri to ryokou desu! Kondo issho ni ikimasen ka?',
        romajiChunked: 'Shu-mi wa ka-fe me-gu-ri to ryo-kou de-su! · Kon-do is-sho ni i-ki-ma-sen ka?',
        ja: '趣味はカフェ巡りと旅行です！今度一緒に行きませんか？',
        kana: 'しゅみはかふぇめぐりとりょこうです！こんどいっしょにいきませんか？',
        vi: 'Sở thích của mình là đi dạo quán cà phê và du lịch! Hôm nào đi cùng nhau nhé?',
        pitchHint: "'Kondo issho ni ikimasen ka?' là lời rủ đi chơi cực tự nhiên."
      },
      {
        id: 'c1-6',
        speaker: 'user',
        promptVi: 'Đồng ý hào hứng và xin kết bạn LINE để giữ liên lạc:',
        options: [
          {
            id: 'a',
            intentVi: 'Đồng ý & xin trao đổi LINE',
            romaji: 'Ii desu ne! LINE o koukan shimasen ka?',
            romajiChunked: 'Ii de-su ne! · Ra-in o kou-kan shi-ma-sen ka?',
            ja: 'いいですね！LINEを交換しませんか？',
            kana: 'いいですね！らいんをこうかんしませんか？',
            vi: 'Tuyệt quá! Chúng mình trao đổi LINE nhé?',
            pitchHint: "Đọc 'LINE' kiểu Nhật là 'Ra-in'."
          },
          {
            id: 'b',
            intentVi: 'Nhiệt tình nhận lời ngay',
            romaji: 'Zehi ikimashou! Tanoshimi ni shite imasu.',
            romajiChunked: 'Ze-hi i-ki-ma-shou! · Ta-no-shi-mi ni shi-te i-ma-su.',
            ja: 'ぜひ行きましょう！楽しみにしています。',
            kana: 'ぜひいきましょう！たのしみにしています。',
            vi: 'Nhất định đi thôi! Mình háo hức mong lắm luôn!',
            pitchHint: "'Zehi' mang nghĩa 'nhất định / rất sẵn lòng'."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-2',
    title: 'Gọi Ramen ở quán ăn',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 2',
    setting: 'Quán Ramen địa phương giờ ăn trưa',
    emoji: '🍜',
    avatarType: 'chef',
    partnerName: 'Bác chủ quán',
    tip: "Chỉ tay vào hình trên menu và nói 'Kore o kudasai' là chuẩn Nhật. Trước khi rời quán nhớ nói 'Gochisousama deshita!' để đầu bếp vui nhé.",
    lines: [
      {
        id: 'c2-1',
        speaker: 'partner',
        romaji: 'Irasshaimase! Nanmei-sama desu ka?',
        romajiChunked: 'I-ras-shai-ma-se! · Nan-mei-sa-ma de-su ka?',
        ja: 'いらっしゃいませ！何名様ですか？',
        kana: 'いらっしゃいませ！なんめいさまですか？',
        vi: 'Xin chào quý khách! Mình đi mấy người ạ?',
        pitchHint: "Chỉ cần nghe từ khóa 'nanmei' là biết quán hỏi số người."
      },
      {
        id: 'c2-2',
        speaker: 'user',
        promptVi: 'Báo số người và hỏi món ngon nhất của quán:',
        options: [
          {
            id: 'a',
            intentVi: 'Đi 1 mình & hỏi món gợi ý',
            romaji: 'Hitori desu. Osusume wa nan desu ka?',
            romajiChunked: 'Hi-to-ri de-su. · O-su-su-me wa nan de-su ka?',
            ja: '一人です。おすすめは何ですか？',
            kana: 'ひとりです。おすすめはなんですか？',
            vi: 'Tôi đi một mình ạ. Món gợi ý của quán là gì thế?',
            pitchHint: "Ngắt nhẹ sau 'Hitori desu'."
          },
          {
            id: 'b',
            intentVi: 'Đi 2 người & xin xem menu',
            romaji: 'Futari desu. Menyuu o kudasai.',
            romajiChunked: 'Fu-ta-ri de-su. · Me-nyuu o ku-da-sa-i.',
            ja: '二人です。メニューをください。',
            kana: 'ふたりです。めにゅーをください。',
            vi: 'Chúng tôi đi hai người. Cho tôi xem thực đơn ạ.',
            pitchHint: "Phát âm rõ 'Me-nyuu' kéo dài âm cuối."
          }
        ]
      },
      {
        id: 'c2-3',
        speaker: 'partner',
        romaji: 'Tonkotsu raamen ga ichiban ninki desu yo! Karai miso mo arimasu.',
        romajiChunked: 'Ton-ko-tsu raa-men ga i-chi-ban nin-ki de-su yo! · Ka-ra-i mi-so mo a-ri-ma-su.',
        ja: '豚骨ラーメンが一番人気ですよ！辛い味噌もあります。',
        kana: 'とんこつらーめんがいちばんにんきですよ！からいみそもあります。',
        vi: 'Mì Ramen xương heo bán chạy số 1 đấy! Cũng có mì miso cay nữa.',
        pitchHint: "'Ichiban ninki' = được ưa chuộng số 1."
      },
      {
        id: 'c2-4',
        speaker: 'user',
        promptVi: 'Chốt gọi món và dặn yêu cầu riêng (không hành / không cay / thêm nước):',
        options: [
          {
            id: 'a',
            intentVi: 'Chọn món gợi ý & xin bỏ hành',
            romaji: 'Jaa, kore o kudasai. Negi nuki de onegaishimasu.',
            romajiChunked: 'Jaa, ko-re o ku-da-sa-i. · Ne-gi nu-ki de o-ne-gai-shi-ma-su.',
            ja: 'じゃあ、これをください。ネギ抜きでお願いします。',
            kana: 'じゃあ、これをください。ねぎぬきでおねがいします。',
            vi: 'Vậy cho tôi món này ạ. Làm ơn đừng bỏ hành giúp tôi nhé.',
            pitchHint: "Nhấn rõ 'negi nuki' để bếp nghe chuẩn."
          },
          {
            id: 'b',
            intentVi: 'Bảo không ăn cay & xin nước lọc',
            romaji: 'Karai no wa nigate desu. Tonkotsu to omizu o kudasai.',
            romajiChunked: 'Ka-ra-i no wa ni-ga-te de-su. · Ton-ko-tsu to o-mi-zu o ku-da-sa-i.',
            ja: '辛いのは苦手です。豚骨とお水をください。',
            kana: 'からいのはにがてです。とんこつとおみずをください。',
            vi: 'Tôi không giỏi ăn cay lắm. Cho tôi Tonkotsu và nước lọc ạ.',
            pitchHint: "'Nigate desu' nghe tinh tế hơn nói ghét."
          },
          {
            id: 'c',
            intentVi: 'Gọi tô lớn ăn cho đã',
            romaji: 'Tonkotsu raamen o hitotsu kudasai. Oomori ni dekimasu ka?',
            romajiChunked: 'Ton-ko-tsu raa-men o hi-to-tsu ku-da-sa-i. · Oo-mo-ri ni de-ki-ma-su ka?',
            ja: '豚骨ラーメンを一つください。大盛りにできますか？',
            kana: 'とんこつらーめんをひとつください。おおもりにできますか？',
            vi: 'Cho tôi 1 tô Ramen xương heo. Có làm suất lớn được không ạ?',
            pitchHint: "'Oomori' = phần lớn."
          }
        ]
      },
      {
        id: 'c2-5',
        speaker: 'partner',
        romaji: 'Kashikomarimashita! Omatase shimashita, douzo meshiagare!',
        romajiChunked: 'Ka-shi-ko-ma-ri-ma-shi-ta! · O-ma-ta-se shi-ma-shi-ta, dou-zo me-shi-a-ga-re!',
        ja: 'かしこまりました！お待たせしました、どうぞ召し上がれ！',
        kana: 'かしこまりました！おまたせしました、どうぞめしあがれ！',
        vi: 'Vâng tôi rõ rồi ạ! Để quý khách đợi lâu, mời dùng bữa ngon miệng!',
        pitchHint: "'Omatase shimashita' luôn nói khi bưng món ra bàn."
      },
      {
        id: 'c2-6',
        speaker: 'user',
        promptVi: 'Ăn xong siêu ngon, hãy gọi tính tiền và cảm ơn bữa ăn:',
        options: [
          {
            id: 'a',
            intentVi: 'Gọi tính tiền & hỏi quẹt thẻ',
            romaji: 'Sumimasen, okaikei onegaishimasu. Kaado wa tsukaemasu ka?',
            romajiChunked: 'Su-mi-ma-sen, o-kai-kei o-ne-gai-shi-ma-su. · Kaa-do wa tsu-ka-e-ma-su ka?',
            ja: 'すみません、お会計お願いします。カードは使えますか？',
            kana: 'すみません、おかいけいおねがいします。かーどはつかえますか？',
            vi: 'Xin lỗi, cho tôi tính tiền ạ. Quán có dùng thẻ được không?',
            pitchHint: 'Nói to vừa phải để quầy nghe thấy.'
          },
          {
            id: 'b',
            intentVi: 'Khen ngon & cảm ơn bữa ăn',
            romaji: 'Totemo oishikatta desu! Gochisousama deshita.',
            romajiChunked: 'To-te-mo o-i-shi-kat-ta de-su! · Go-chi-sou-sa-ma de-shi-ta.',
            ja: 'とても美味しかったです！ごちそうさまでした。',
            kana: 'とてもおいしかったです！ごちそうさまでした。',
            vi: 'Ngon tuyệt vời luôn ạ! Cảm ơn vì bữa ăn ngon!',
            pitchHint: 'Câu khen làm bác chủ quán vui cả ngày.'
          }
        ]
      },
      {
        id: 'c2-7',
        speaker: 'partner',
        romaji: 'Arigatou gozaimashita! Mata okoshi kudasai ne!',
        romajiChunked: 'A-ri-ga-tou go-za-i-ma-shi-ta! · Ma-ta o-ko-shi ku-da-sa-i ne!',
        ja: 'ありがとうございました！またお越しくださいね！',
        kana: 'ありがとうございました！またおこしくださいね！',
        vi: 'Cảm ơn quý khách rất nhiều! Lần sau lại ghé quán nhé!',
        pitchHint: 'Câu tiễn khách quen thuộc ở mọi quán Nhật.'
      }
    ]
  },
  {
    id: 'conv-3',
    title: 'Check-in khách sạn ở Tokyo',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 1 & 2',
    setting: 'Quầy lễ tân khách sạn lúc 15:00 chiều',
    emoji: '🏨',
    avatarType: 'hotel',
    partnerName: 'Lễ tân Mai',
    tip: "Khi nhận phòng ở Nhật, chỉ cần nhớ 3 từ khóa: 'Chekkuin' (check-in), 'Pasupooto' (hộ chiếu), và 'Asagohan' (bữa sáng).",
    lines: [
      {
        id: 'c3-1',
        speaker: 'partner',
        romaji: 'Irasshaimase! Youkoso okoshi kudasaimashita.',
        romajiChunked: 'I-ras-shai-ma-se! · You-ko-so o-ko-shi ku-da-sa-i-ma-shi-ta.',
        ja: 'いらっしゃいませ！ようこそお越しくださいました。',
        kana: 'いらっしゃいませ！ようこそおこしくださいました。',
        vi: 'Xin chào quý khách! Chào mừng quý khách đã đến khách sạn.',
        pitchHint: 'Giọng lễ tân nhẹ nhàng, kính ngữ trang trọng.'
      },
      {
        id: 'c3-2',
        speaker: 'user',
        promptVi: 'Báo với lễ tân rằng bạn muốn làm thủ tục nhận phòng đã đặt trước:',
        options: [
          {
            id: 'a',
            intentVi: 'Xin check-in & báo tên đặt phòng',
            romaji: 'Konnichiwa. Chekkuin onegaishimasu. Minh desu.',
            romajiChunked: 'Kon-ni-chi-wa. · Chek-ku-in o-ne-gai-shi-ma-su. · Min de-su.',
            ja: 'こんにちは。チェックインお願いします。ミンです。',
            kana: 'こんにちは。ちぇっくいんおねがいします。みんです。',
            vi: 'Xin chào. Cho tôi làm thủ tục check-in ạ. Tên tôi là Minh.',
            pitchHint: "Đọc rõ 'Chek-ku-in' có âm ngắt nhẹ."
          },
          {
            id: 'b',
            intentVi: 'Nói rõ mình đã đặt phòng trước',
            romaji: 'Yoyaku shita Minh desu. Chekkuin o onegaishimasu.',
            romajiChunked: 'Yo-ya-ku shi-ta Min de-su. · Chek-ku-in o o-ne-gai-shi-ma-su.',
            ja: '予約したミンです。チェックインをお願いします。',
            kana: 'よやくしたみんです。ちぇっくいんをおねがいします。',
            vi: 'Tôi là Minh đã đặt phòng trước. Xin làm thủ tục nhận phòng ạ.',
            pitchHint: "'Yoyaku shita' = đã đặt trước."
          }
        ]
      },
      {
        id: 'c3-3',
        speaker: 'partner',
        romaji: 'Minh-sama desu ne. Pasupooto o misete itadakemasu ka?',
        romajiChunked: 'Min-sa-ma de-su ne. · Pa-su-poo-to o mi-se-te i-ta-da-ke-ma-su ka?',
        ja: 'ミン様ですね。パスポートを見せていただけますか？',
        kana: 'みんさまですね。ぱすぽーとをみせていただけますか？',
        vi: 'Vâng, quý khách Minh ạ. Xin cho tôi xem hộ chiếu được không ạ?',
        pitchHint: "Nghe 'Pasupooto' là xuất trình hộ chiếu ngay."
      },
      {
        id: 'c3-4',
        speaker: 'user',
        promptVi: 'Đưa hộ chiếu và hỏi thêm về Wi-Fi hoặc giờ ăn sáng:',
        options: [
          {
            id: 'a',
            intentVi: 'Đưa hộ chiếu & hỏi Wi-Fi phòng',
            romaji: 'Hai, douzo. Wi-Fi wa arimasu ka?',
            romajiChunked: 'Ha-i, dou-zo. · Wai-fai wa a-ri-ma-su ka?',
            ja: 'はい、どうぞ。Wi-Fiはありますか？',
            kana: 'はい、どうぞ。わいふぁいはありますか？',
            vi: 'Vâng, gửi chị ạ. Khách sạn có Wi-Fi không ạ?',
            pitchHint: "Nói 'Hai, douzo' khi đưa giấy tờ bằng hai tay."
          },
          {
            id: 'b',
            intentVi: 'Đưa hộ chiếu & hỏi giờ ăn sáng',
            romaji: 'Hai, douzo. Asagohan wa nanji kara desu ka?',
            romajiChunked: 'Ha-i, dou-zo. · A-sa-go-han wa nan-ji ka-ra de-su ka?',
            ja: 'はい、どうぞ。朝ご飯は何時からですか？',
            kana: 'はい、どうぞ。あさごはんはなんじからですか？',
            vi: 'Vâng, đây ạ. Bữa sáng phục vụ từ mấy giờ thế ạ?',
            pitchHint: "'Nanji kara' = từ mấy giờ."
          },
          {
            id: 'c',
            intentVi: 'Đưa hộ chiếu & hỏi giờ trả phòng',
            romaji: 'Hai, douzo. Chekkuauto wa nanji desu ka?',
            romajiChunked: 'Ha-i, dou-zo. · Chek-ku-a-u-to wa nan-ji de-su ka?',
            ja: 'はい、どうぞ。チェックアウトは何時ですか？',
            kana: 'はい、どうぞ。ちぇっくあうとはなんじですか？',
            vi: 'Vâng, gửi chị. Giờ check-out là mấy giờ ạ?',
            pitchHint: "'Chekkuauto' = trả phòng."
          }
        ]
      },
      {
        id: 'c3-5',
        speaker: 'partner',
        romaji: 'Hai, muryou Wi-Fi ga arimasu. Oheya wa 5-kai no 502-goushitsu desu.',
        romajiChunked: 'Ha-i, mu-ryou Wai-fai ga a-ri-ma-su. · O-he-ya wa go-kai no go-maru-ni-gou-shi-tsu de-su.',
        ja: 'はい、無料Wi-Fiがあります。お部屋は5階の502号室です。',
        kana: 'はい、むりょうわいふぁいがあります。おへやはごかいのごまるにごうしつです。',
        vi: 'Vâng, có Wi-Fi miễn phí ạ. Phòng của anh/chị là phòng 502 trên tầng 5.',
        pitchHint: "'Muryou' = miễn phí, '5-kai' = tầng 5."
      },
      {
        id: 'c3-6',
        speaker: 'user',
        promptVi: 'Nhận thẻ từ phòng và cảm ơn lễ tân:',
        options: [
          {
            id: 'a',
            intentVi: 'Hiểu rồi & cảm ơn lịch sự',
            romaji: 'Wakarimashita. Arigatou gozaimasu!',
            romajiChunked: 'Wa-ka-ri-ma-shi-ta. · A-ri-ga-tou go-za-i-ma-su!',
            ja: '分かりました。ありがとうございます！',
            kana: 'わかりました。ありがとうございます！',
            vi: 'Tôi hiểu rồi ạ. Cảm ơn chị rất nhiều!',
            pitchHint: 'Cười gật đầu nhẹ khi nhận chìa khóa.'
          },
          {
            id: 'b',
            intentVi: 'Hỏi thêm vị trí thang máy',
            romaji: 'Arigatou gozaimasu. Erebeetaa wa doko desu ka?',
            romajiChunked: 'A-ri-ga-tou go-za-i-ma-su. · E-re-bee-taa wa do-ko de-su ka?',
            ja: 'ありがとうございます。エレベーターはどこですか？',
            kana: 'ありがとうございます。えれべーたーはどこですか？',
            vi: 'Cảm ơn chị. Cho tôi hỏi thang máy ở đâu ạ?',
            pitchHint: "'Erebeetaa' = thang máy (elevator)."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-4',
    title: 'Mua đồ ở Konbini buổi tối',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 2',
    setting: 'Quầy thu ngân 7-Eleven lúc 20:00 tối',
    emoji: '🏪',
    avatarType: 'clerk',
    partnerName: 'Nhân viên Ken',
    tip: "Ở Konbini, nhân viên thường hỏi liền 3 câu quen thuộc: hâm nóng không ('atatamemasu ka'), lấy túi không ('fukuro'), và lấy đũa không ('ohashi').",
    lines: [
      {
        id: 'c4-1',
        speaker: 'partner',
        romaji: 'Konbanwa! Obentou wa atatamemasu ka?',
        romajiChunked: 'Kon-ban-wa! · O-ben-tou wa a-ta-ta-me-ma-su ka?',
        ja: 'こんばんは！お弁当は温めますか？',
        kana: 'こんばんは！おべんとうはあたためますか？',
        vi: 'Chào buổi tối! Cơm hộp này có cần hâm nóng không ạ?',
        pitchHint: "Bắt từ khóa 'atatamemasu ka' = hâm nóng không."
      },
      {
        id: 'c4-2',
        speaker: 'user',
        promptVi: 'Trả lời về việc hâm nóng cơm hộp & xin thêm đũa:',
        options: [
          {
            id: 'a',
            intentVi: 'Nhờ hâm nóng & xin đũa',
            romaji: 'Hai, atatamete kudasai. Ohashi mo kudasai.',
            romajiChunked: 'Ha-i, a-ta-ta-me-te ku-da-sa-i. · O-ha-shi mo ku-da-sa-i.',
            ja: 'はい、温めてください。お箸もください。',
            kana: 'はい、あたためてください。おはしもください。',
            vi: 'Vâng, làm ơn hâm nóng giúp tôi. Cho tôi xin thêm đôi đũa nhé.',
            pitchHint: "'Ohashi mo' = đũa nữa."
          },
          {
            id: 'b',
            intentVi: 'Không cần hâm nóng (về nhà tự hâm)',
            romaji: 'Iie, daijoubu desu. Ohashi o hitotsu kudasai.',
            romajiChunked: 'Ii-e, dai-jou-bu de-su. · O-ha-shi o hi-to-tsu ku-da-sa-i.',
            ja: 'いいえ、大丈夫です。お箸を一つください。',
            kana: 'いいえ、だいじょうぶです。おはしをひとつください。',
            vi: 'Không, tôi ổn ạ. Cho tôi xin một đôi đũa thôi.',
            pitchHint: "'Daijoubu desu' là cách từ chối nhẹ nhàng nhất ở Konbini."
          }
        ]
      },
      {
        id: 'c4-3',
        speaker: 'partner',
        romaji: 'Kashikomarimashita. Rejibukuro wa goriyou desu ka?',
        romajiChunked: 'Ka-shi-ko-ma-ri-ma-shi-ta. · Re-ji-bu-ku-ro wa go-ri-you de-su ka?',
        ja: 'かしこまりました。レジ袋はご利用ですか？',
        kana: 'かしこまりました。れじぶくろはごりようですか？',
        vi: 'Vâng ạ. Quý khách có dùng túi nilon tính phí không ạ?',
        pitchHint: "Nghe 'rejibukuro' là biết hỏi về túi."
      },
      {
        id: 'c4-4',
        speaker: 'user',
        promptVi: 'Trả lời chuyện túi nilon và báo cách thanh toán:',
        options: [
          {
            id: 'a',
            intentVi: 'Không lấy túi & quẹt thẻ Suica',
            romaji: 'Fukuro wa irimasen. Suica de haraimasu.',
            romajiChunked: 'Fu-ku-ro wa i-ri-ma-sen. · Sui-ka de ha-ra-i-ma-su.',
            ja: '袋はいりません。Suicaで払います。',
            kana: 'ふくろはいりません。すいかではらいます。',
            vi: 'Tôi không cần túi ạ. Tôi thanh toán bằng thẻ Suica.',
            pitchHint: "Có thể thay 'Suica' bằng 'Kaado' (thẻ) hoặc 'Genkin' (tiền mặt)."
          },
          {
            id: 'b',
            intentVi: 'Lấy 1 túi & hỏi dùng thẻ tín dụng',
            romaji: 'Fukuro o hitotsu onegaishimasu. Kaado wa tsukaemasu ka?',
            romajiChunked: 'Fu-ku-ro o hi-to-tsu o-ne-gai-shi-ma-su. · Kaa-do wa tsu-ka-e-ma-su ka?',
            ja: '袋を一つお願いします。カードは使えますか？',
            kana: 'ふくろをひとつおねがいします。かーどはつかえますか？',
            vi: 'Cho tôi 1 túi ạ. Có quẹt thẻ được không?',
            pitchHint: 'Nói gọn gàng, lịch sự.'
          }
        ]
      },
      {
        id: 'c4-5',
        speaker: 'partner',
        romaji: 'Hai, 650-en ni narimasu. Reshiito wa irimasu ka?',
        romajiChunked: 'Ha-i, rop-pya-ku go-juu-en ni na-ri-ma-su. · Re-shii-to wa i-ri-ma-su ka?',
        ja: 'はい、650円になります。レシートはいりますか？',
        kana: 'はい、ろっぴゃくごじゅうえんになります。れしーとはいりますか？',
        vi: 'Vâng, tổng cộng 650 yên ạ. Anh/chị có lấy hóa đơn không?',
        pitchHint: "'Reshiito' = hóa đơn (receipt)."
      },
      {
        id: 'c4-6',
        speaker: 'user',
        promptVi: 'Trả lời về hóa đơn và chào cảm ơn nhân viên:',
        options: [
          {
            id: 'a',
            intentVi: 'Không lấy hóa đơn & cảm ơn',
            romaji: 'Reshiito wa daijoubu desu. Arigatou gozaimasu!',
            romajiChunked: 'Re-shii-to wa dai-jou-bu de-su. · A-ri-ga-tou go-za-i-ma-su!',
            ja: 'レシートは大丈夫です。ありがとうございます！',
            kana: 'れしーとはだいじょうぶです。ありがとうございます！',
            vi: 'Hóa đơn khỏi cần ạ. Cảm ơn bạn nhiều!',
            pitchHint: 'Nhận cơm hộp nóng cẩn thận và gật đầu cảm ơn.'
          },
          {
            id: 'b',
            intentVi: 'Xin hóa đơn & cảm ơn ngắn gọn',
            romaji: 'Hai, onegaishimasu. Doumo arigatou!',
            romajiChunked: 'Ha-i, o-ne-gai-shi-ma-su. · Dou-mo a-ri-ga-tou!',
            ja: 'はい、お願いします。どうもありがとう！',
            kana: 'はい、おねがいします。どうもありがとう！',
            vi: 'Vâng, cho mình xin ạ. Cảm ơn nhiều nhé!',
            pitchHint: 'Ngắn gọn, thân thiện.'
          }
        ]
      }
    ]
  },
  {
    id: 'conv-5',
    title: 'Mua quà lưu niệm ở Asakusa',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 2',
    setting: 'Phố mua sắm truyền thống Nakamise ở Asakusa',
    emoji: '🎁',
    avatarType: 'local',
    partnerName: 'Cô chủ tiệm',
    tip: "Ở các cửa hàng quà lưu niệm, từ khóa 'Omiyage' (quà tặng), 'Hitotsu / Futatsu' (1 cái / 2 cái) và 'Ikura desu ka' (bao nhiêu tiền) cực kỳ hữu ích.",
    lines: [
      {
        id: 'c5-1',
        speaker: 'user',
        promptVi: 'Gọi cô chủ tiệm và hỏi giá hộp bánh Matcha trưng bày:',
        options: [
          {
            id: 'a',
            intentVi: 'Hỏi giá trực tiếp lịch sự',
            romaji: 'Sumimasen, kore wa ikura desu ka?',
            romajiChunked: 'Su-mi-ma-sen, · ko-re wa i-ku-ra de-su ka?',
            ja: 'すみません、これはいくらですか？',
            kana: 'すみません、これはいくらですか？',
            vi: 'Xin lỗi, cho tôi hỏi hộp này bao nhiêu tiền ạ?',
            pitchHint: "Chỉ nhẹ vào hộp bánh rồi hỏi 'ikura desu ka?'."
          },
          {
            id: 'b',
            intentVi: 'Hỏi gợi ý món quà bán chạy',
            romaji: 'Sumimasen, omiyage no osusume wa dore desu ka?',
            romajiChunked: 'Su-mi-ma-sen, · o-mi-ya-ge no o-su-su-me wa do-re de-su ka?',
            ja: 'すみません、お土産のおすすめはどれですか？',
            kana: 'すみません、おみやげのおすすめはどれですか？',
            vi: 'Xin lỗi, món quà lưu niệm gợi ý là loại nào ạ?',
            pitchHint: "'Omiyage' = quà lưu niệm / quà biếu."
          }
        ]
      },
      {
        id: 'c5-2',
        speaker: 'partner',
        romaji: 'Kono matcha okashi wa hitotsu 800-en desu. Omiyage ni dai-ninki desu yo!',
        romajiChunked: 'Ko-no mat-cha o-ka-shi wa hi-to-tsu hap-pya-ku-en de-su. · O-mi-ya-ge ni dai-nin-ki de-su yo!',
        ja: 'この抹茶お菓子は一つ800円です。お土産に大人気ですよ！',
        kana: 'このまっちゃおかしはひとつはっぴゃくえんです。おみやげにだいにんきですよ！',
        vi: 'Bánh matcha này 1 hộp 800 yên. Mua làm quà cực kỳ được ưa chuộng đấy!',
        pitchHint: "'800-en' đọc là 'happyaku-en'."
      },
      {
        id: 'c5-3',
        speaker: 'user',
        promptVi: 'Đặt mua 2 hộp bánh và hỏi thêm túi quà hoặc thẻ thanh toán:',
        options: [
          {
            id: 'a',
            intentVi: 'Mua 2 hộp & xin túi đựng quà',
            romaji: 'Jaa, kore o futatsu kudasai. Fukuro o onegaishimasu.',
            romajiChunked: 'Jaa, ko-re o fu-ta-tsu ku-da-sa-i. · Fu-ku-ro o o-ne-gai-shi-ma-su.',
            ja: 'じゃあ、これを二つください。袋をお願いします。',
            kana: 'じゃあ、これをふたつください。ふくろをおねがいします。',
            vi: 'Vậy cho tôi 2 hộp này ạ. Cho tôi xin thêm túi đựng nhé.',
            pitchHint: "'Futatsu' = 2 cái / 2 hộp."
          },
          {
            id: 'b',
            intentVi: 'Mua 1 hộp & hỏi có quẹt thẻ không',
            romaji: 'Kore o hitotsu kudasai. Kaado wa tsukaemasu ka?',
            romajiChunked: 'Ko-re o hi-to-tsu ku-da-sa-i. · Kaa-do wa tsu-ka-e-ma-su ka?',
            ja: 'これを一つください。カードは使えますか？',
            kana: 'これをひとつください。かーどはつかえますか？',
            vi: 'Cho tôi 1 hộp này ạ. Quán có nhận thẻ không ạ?',
            pitchHint: 'Ở phố cổ Asakusa nhiều tiệm nhỏ ưu tiên tiền mặt nên hỏi trước rất hay!'
          }
        ]
      },
      {
        id: 'c5-4',
        speaker: 'partner',
        romaji: 'Hai, kaado mo daijoubu desu! Zenbu de 1,600-en desu.',
        romajiChunked: 'Ha-i, kaa-do mo dai-jou-bu de-su! · Zen-bu de sen rop-pya-ku-en de-su.',
        ja: 'はい、カードも大丈夫です！全部で1,600円です。',
        kana: 'はい、かーどもだいじょうぶです！ぜんぶでせんろっぴゃくえんです。',
        vi: 'Vâng, dùng thẻ cũng ổn ạ! Tổng cộng là 1.600 yên.',
        pitchHint: "'Zenbu de' = tổng cộng tất cả."
      },
      {
        id: 'c5-5',
        speaker: 'user',
        promptVi: 'Thanh toán và cảm ơn cô chủ tiệm thân thiện:',
        options: [
          {
            id: 'a',
            intentVi: 'Quẹt thẻ & cảm ơn nhiệt tình',
            romaji: 'Kaado de onegaishimasu. Arigatou gozaimasu!',
            romajiChunked: 'Kaa-do de o-ne-gai-shi-ma-su. · A-ri-ga-tou go-za-i-ma-su!',
            ja: 'カードでお願いします。ありがとうございます！',
            kana: 'かーどでおねがいします。ありがとうございます！',
            vi: 'Cho tôi thanh toán bằng thẻ ạ. Cảm ơn cô rất nhiều!',
            pitchHint: 'Tươi cười đưa thẻ bằng hai tay.'
          },
          {
            id: 'b',
            intentVi: 'Đưa tiền mặt & cảm ơn',
            romaji: 'Hai, onegaishimasu. Totemo kawaii desu ne!',
            romajiChunked: 'Ha-i, o-ne-gai-shi-ma-su. · To-te-mo ka-wa-ii de-su ne!',
            ja: 'はい、お願いします。とても可愛いですね！',
            kana: 'はい、おねがいします。とてもかわいいですね！',
            vi: 'Vâng, gửi cô ạ. Gói quà trông xinh quá cô nhỉ!',
            pitchHint: "'Kawaii desu ne!' luôn tạo bầu không khí vui vẻ."
          }
        ]
      },
      {
        id: 'c5-6',
        speaker: 'partner',
        romaji: 'Arigatou gozaimashita! Yoi ryokou o otanoshimi kudasai!',
        romajiChunked: 'A-ri-ga-tou go-za-i-ma-shi-ta! · Yo-i ryo-kou o o-ta-no-shi-mi ku-da-sa-i!',
        ja: 'ありがとうございました！良い旅行をお楽しみください！',
        kana: 'ありがとうございました！よいりょこうをおたのしみください！',
        vi: 'Cảm ơn cháu rất nhiều! Chúc cháu có chuyến du lịch thật vui vẻ nhé!',
        pitchHint: "'Yoi ryokou o' = chúc chuyến đi vui vẻ."
      }
    ]
  },
  {
    id: 'conv-6',
    title: 'Chào hỏi hàng xóm khi mới chuyển nhà',
    levelTag: 'Cơ bản',
    levelOrder: 1,
    partHint: 'Part 1 & 3',
    setting: 'Hành lang khu chung cư ngày đầu mới dọn tới',
    emoji: '🏡',
    avatarType: 'local',
    partnerName: 'Bác Yamamoto',
    tip: "Văn hóa Nhật khi mới chuyển đến nhà mới là mang một món quà nhỏ (cà phê, bánh kẹo) sang chào hàng xóm cạnh phòng kèm câu 'Korekara yoroshiku onegaishimasu'.",
    lines: [
      {
        id: 'c6-1',
        speaker: 'user',
        promptVi: 'Chào hỏi và giới thiệu bạn vừa chuyển đến căn phòng kế bên:',
        options: [
          {
            id: 'a',
            intentVi: 'Chào hỏi lịch sự chuẩn mực Nhật',
            romaji: 'Konnichiwa! Tonari ni hikkoshite kimashita, Minh desu.',
            romajiChunked: 'Kon-ni-chi-wa! · To-na-ri ni hik-ko-shi-te ki-ma-shi-ta, Min de-su.',
            ja: 'こんにちは！隣に引っ越してきました、ミンです。',
            kana: 'こんにちは！となりにひっこしてきました、みんです。',
            vi: 'Cháu chào bác! Cháu là Minh, vừa chuyển tới ở phòng kế bên ạ.',
            pitchHint: "'Tonari' = nhà kế bên, 'hikkoshite kimashita' = vừa chuyển nhà tới."
          },
          {
            id: 'b',
            intentVi: 'Giới thiệu ngắn gọn, ấm áp',
            romaji: 'Hajimemashite! Betonamu kara kimashita, Minh desu.',
            romajiChunked: 'Ha-ji-me-ma-shi-te! · Be-to-na-mu ka-ra ki-ma-shi-ta, Min de-su.',
            ja: 'はじめまして！ベトナムから来ました、ミンです。',
            kana: 'はじめまして！べとなむからきました、みんです。',
            vi: 'Rất vui được gặp bác! Cháu là Minh, đến từ Việt Nam ạ.',
            pitchHint: 'Cúi đầu nhẹ góc 30 độ tạo thiện cảm lớn.'
          }
        ]
      },
      {
        id: 'c6-2',
        speaker: 'partner',
        romaji: 'Ara, hajimemashite! Yamamoto desu. Youkoso irasshaimashita ne.',
        romajiChunked: 'A-ra, ha-ji-me-ma-shi-te! · Ya-ma-mo-to de-su. · You-ko-so i-ras-shai-ma-shi-ta ne.',
        ja: 'あら、はじめまして！山本です。ようこそいらっしゃいましたね。',
        kana: 'あら、はじめまして！やまもとです。ようこそいらっしゃいましたね。',
        vi: 'Ồ, rất vui được gặp cháu! Bác là Yamamoto. Chào mừng cháu chuyển tới đây nhé.',
        pitchHint: 'Hàng xóm Nhật rất quý những người nước ngoài chủ động sang chào.'
      },
      {
        id: 'c6-3',
        speaker: 'user',
        promptVi: 'Tặng gói cà phê / bánh nhỏ từ Việt Nam làm quà chào sân:',
        options: [
          {
            id: 'a',
            intentVi: 'Tặng quà Việt Nam tự nhiên',
            romaji: 'Kore, Betonamu no koohii desu. Douzo!',
            romajiChunked: 'Ko-re, Be-to-na-mu no koo-hii de-su. · Dou-zo!',
            ja: 'これ、ベトナムのコーヒーです。どうぞ！',
            kana: 'これ、べとなむのこーひーです。どうぞ！',
            vi: 'Đây là cà phê Việt Nam ạ. Cháu xin gửi biếu bác!',
            pitchHint: "Đưa túi quà bằng hai tay khi nói 'Douzo!'."
          },
          {
            id: 'b',
            intentVi: 'Cách nói khiêm nhường kiểu Nhật',
            romaji: 'Sukoshi desu ga, Betonamu no omiyage desu. Douzo.',
            romajiChunked: 'Su-ko-shi de-su ga, · Be-to-na-mu no o-mi-ya-ge de-su. · Dou-zo.',
            ja: '少しですが、ベトナムのお土産です。どうぞ。',
            kana: 'すこしですが、べとなむのおみやげです。どうぞ。',
            vi: 'Chỉ là chút quà nhỏ từ Việt Nam thôi ạ. Mời bác nhận giúp cháu.',
            pitchHint: "'Sukoshi desu ga' (chỉ một chút thôi ạ) rất tinh tế."
          }
        ]
      },
      {
        id: 'c6-4',
        speaker: 'partner',
        romaji: 'Maa, arigatou gozaimasu! Gomi no hi wa Getsuyoubi to Mokuyoubi desu yo.',
        romajiChunked: 'Maa, a-ri-ga-tou go-za-i-ma-su! · Go-mi no hi wa Ge-tsu-you-bi to Mo-ku-you-bi de-su yo.',
        ja: 'まあ、ありがとうございます！ゴミの日は月曜日と木曜日ですよ。',
        kana: 'まあ、ありがとうございます！ごみのひはげつようびともくようびですよ。',
        vi: 'Ôi cảm ơn cháu nhiều quá! Ngày đổ rác là thứ Hai và thứ Năm đấy nhé.',
        pitchHint: "'Gomi no hi' = ngày vứt rác — thông tin cực quan trọng khi sống ở Nhật!"
      },
      {
        id: 'c6-5',
        speaker: 'user',
        promptVi: 'Cảm ơn bác đã chỉ dẫn và gửi lời nhờ giúp đỡ từ nay về sau:',
        options: [
          {
            id: 'a',
            intentVi: 'Cảm ơn & chốt câu nhờ vả lịch sự',
            romaji: 'Oshiete kurete arigatou gozaimasu! Korekara yoroshiku onegaishimasu.',
            romajiChunked: 'O-shi-e-te ku-re-te a-ri-ga-tou go-za-i-ma-su! · Ko-re-ka-ra yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: '教えてくれてありがとうございます！これからよろしくお願いします。',
            kana: 'おしえてくれてありがとうございます！これからよろしくおねがいします。',
            vi: 'Cháu cảm ơn bác đã chỉ giúp ạ! Từ nay về sau rất mong được bác giúp đỡ!',
            pitchHint: "'Korekara yoroshiku onegaishimasu' = từ nay mong được giúp đỡ."
          },
          {
            id: 'b',
            intentVi: 'Gọn gàng dễ nói',
            romaji: 'Wakarimashita! Arigatou gozaimasu. Yoroshiku onegaishimasu.',
            romajiChunked: 'Wa-ka-ri-ma-shi-ta! · A-ri-ga-tou go-za-i-ma-su. · Yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: '分かりました！ありがとうございます。よろしくお願いします。',
            kana: 'わかりました！ありがとうございます。よろしくおねがいします。',
            vi: 'Cháu hiểu rồi ạ! Cháu cảm ơn bác. Mong được bác giúp đỡ ạ.',
            pitchHint: 'Nói chậm rãi, rõ từng câu.'
          }
        ]
      },
      {
        id: 'c6-6',
        speaker: 'partner',
        romaji: 'Kochira koso yoroshiku ne! Nanika komattara itsudemo itte kudasai.',
        romajiChunked: 'Ko-chi-ra ko-so yo-ro-shi-ku ne! · Na-ni-ka ko-mat-ta-ra i-tsu-de-mo it-te ku-da-sa-i.',
        ja: 'こちらこそよろしくね！何か困ったらいつでも言ってください。',
        kana: 'こちらこそよろしくね！なにかこまったらいつでもいってください。',
        vi: 'Bác cũng vậy nhé! Có khó khăn gì thì cứ sang nói với bác bất cứ lúc nào!',
        pitchHint: "'Kochira koso' = chính tôi mới phải nói câu đó!"
      }
    ]
  }
];
