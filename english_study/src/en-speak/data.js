/* Nội dung luyện phản xạ nói. Tải bằng thẻ <script>, không fetch — mở file:// vẫn chạy.
   window.SPEAK.selftalk : gợi ý tự thuật (độc thoại) bằng tiếng Việt, kèm một đoạn mẫu tiếng Anh {p, en, keys, vi}.
   window.SPEAK.intents  : một Ý MUỐN NÓI (không phải câu để dịch) -> vài cách nói tự nhiên theo khối.
                           key = khối chốt trong câu, trang sẽ tô đậm. */
window.SPEAK = {

  // --- Độc thoại: nghĩ thẳng bằng tiếng Anh, không ai nghe, không sợ sai ---
  //     p = gợi ý; bấm vào thì sổ ra đoạn mẫu: en = một người nghĩ thành lời bằng câu đơn giản,
  //     keys = khối tô đậm trong đoạn, vi = nghĩa. Mẫu chỉ để tham khảo: tự nói trước, rồi mới mở.
  selftalk: [
    { p: "Kể lại bằng tiếng Anh: mười phút vừa rồi bạn làm gì?",
      en: "What did I just do? I got up and made some coffee. Then I sat down again. I checked my phone for a minute, but I ended up using it for ten minutes. Oops. Now I'm back to work. I need to answer two emails before lunch. Let's get started.",
      keys: ["got up", "ended up", "back to work", "Let's get started"],
      verbs: ["do", "got up", "made", "sat down", "checked", "using", "need to answer", "get started"],
      vi: "Mình vừa làm gì nhỉ? Mình đứng dậy, pha ít cà phê. Rồi ngồi xuống lại. Mình xem điện thoại một phút, mà rốt cuộc dùng mất mười phút. Ối. Giờ quay lại làm việc. Mình phải trả lời hai email trước bữa trưa. Bắt đầu thôi." },

    { p: "Nhìn quanh chỗ bạn ngồi, tả ba thứ bạn thấy.",
      en: "My laptop is in front of me. There is a small note on it. It says “call the bank.” I still haven't called them. Next to my laptop, there is a cup of tea. It's cold now. There is also a small plant. It looks dry. I should give it some water.",
      keys: ["in front of me", "I still haven't", "Next to", "I should"],
      verbs: ["says", "call", "called", "looks", "give"],
      vi: "Laptop ở ngay trước mặt mình. Trên đó có một mẩu giấy nhỏ. Ghi là “gọi ngân hàng”. Mình vẫn chưa gọi. Cạnh laptop có một cốc trà. Giờ nguội rồi. Còn có một chậu cây nhỏ. Trông khô quá. Mình nên tưới cho nó ít nước." },

    { p: "Hôm nay bạn định ăn gì? Nói luôn lý do.",
      en: "For lunch, I want noodle soup. It's cold today, so I want something hot. There's a good place near my office. For dinner, I don't know yet. Maybe I'll cook rice and eggs at home. It's fast and cheap.",
      keys: ["I want", "so I want", "near my office", "I don't know yet", "Maybe I'll"],
      verbs: ["want", "know", "cook"],
      vi: "Trưa nay mình muốn ăn mì nước. Hôm nay trời lạnh, nên muốn ăn gì nóng. Gần cơ quan có một quán ngon. Tối thì chưa biết. Có khi nấu cơm với trứng ở nhà. Nhanh mà rẻ." },

    { p: "Thuật lại từng bước bạn vừa pha một ly nước hoặc cà phê.",
      en: "First, I boil some water. While I wait, I take a cup. I put in two spoons of coffee. Oops, that's too much. It's okay. Then I pour in the hot water and stir. I add a little milk. That's it. It smells good. Now I can sit down and enjoy it.",
      keys: ["While I wait", "that's too much", "It's okay", "That's it", "Now I can"],
      verbs: ["boil", "wait", "take", "put in", "pour in", "stir", "add", "smells", "sit down", "enjoy"],
      vi: "Trước tiên mình đun nước. Trong lúc chờ, mình lấy một cái cốc. Cho vào hai thìa cà phê. Ối, nhiều quá. Không sao. Rồi rót nước nóng vào và khuấy. Thêm chút sữa. Xong. Thơm ghê. Giờ ngồi xuống thưởng thức được rồi." },

    { p: "Hôm nay bạn thấy trong người thế nào? Vì sao?",
      en: "Honestly, I'm a little tired today. I didn't sleep well last night. It was too hot. My head feels heavy, and I keep yawning. But I'm not in a bad mood. I think a short walk after lunch will help. Tonight, I'll go to bed early.",
      keys: ["Honestly", "didn't sleep well", "I keep", "in a bad mood", "will help"],
      verbs: ["sleep", "feels", "keep yawning", "think", "help", "go to bed"],
      vi: "Nói thật, hôm nay mình hơi mệt. Tối qua ngủ không ngon. Nóng quá. Đầu thấy nặng, ngáp liên tục. Nhưng tâm trạng không tệ. Chắc đi bộ một chút sau bữa trưa sẽ đỡ. Tối nay mình sẽ đi ngủ sớm." },

    { p: "Kể một việc khiến bạn bực mình gần đây.",
      en: "Something annoyed me this week. I ordered some shoes online, but they sent the wrong size. So I had to send them back. I waited at the post office for thirty minutes. And the new shoes still haven't come. What a waste of time.",
      keys: ["the wrong size", "I had to", "send them back", "still haven't come", "What a waste of time"],
      verbs: ["annoyed", "ordered", "sent", "send them back", "waited", "come"],
      vi: "Tuần này có chuyện làm mình bực. Mình đặt giày trên mạng, họ gửi nhầm cỡ. Thế là phải gửi trả lại. Mình chờ ở bưu điện ba mươi phút. Mà giày mới vẫn chưa tới. Phí thời gian thật." },

    { p: "Tả con đường từ nhà tới chỗ làm hoặc chỗ học.",
      en: "I leave home at about seven. First, I go down a small street with many food shops. It always smells good. Then I turn left onto a big road. There is a lot of traffic there. It usually takes me twenty minutes. When it rains, it takes much longer.",
      keys: ["at about", "turn left onto", "a lot of traffic", "It usually takes me", "much longer"],
      verbs: ["leave", "go down", "smells", "turn left", "takes", "rains"],
      vi: "Mình ra khỏi nhà khoảng bảy giờ. Đầu tiên đi qua một con đường nhỏ có nhiều quán ăn. Lúc nào cũng thơm. Rồi rẽ trái ra đường lớn. Ở đó xe đông lắm. Thường mình mất hai mươi phút. Trời mưa thì lâu hơn nhiều." },

    { p: "Bạn đang lo điều gì? Nói nó thành lời.",
      en: "What am I worried about? My presentation next week. I'm afraid I'll forget what to say. Or someone will ask a hard question. But when I say it out loud, it's not so scary. I'll prepare and practice a few times. If I don't know an answer, I can say, “Let me check and get back to you.”",
      keys: ["I'm afraid", "out loud", "not so scary", "a few times", "Let me check and get back to you"],
      verbs: ["forget", "say", "ask", "prepare", "practice", "know"],
      vi: "Mình đang lo gì à? Bài thuyết trình tuần sau. Mình sợ quên mất phải nói gì. Hoặc có người hỏi câu khó. Nhưng nói thành lời ra thì cũng không đáng sợ lắm. Mình sẽ chuẩn bị và tập vài lần. Nếu không biết câu trả lời, mình có thể nói: “Để tôi kiểm tra rồi trả lời bạn sau.”" },

    { p: "Giải thích công việc của bạn cho một đứa trẻ bảy tuổi.",
      en: "You know when a toy stops working? My job is a bit like that, but with machines. I check machines to make sure they work. If something is broken, I find the problem and fix it. I'm like a doctor for machines.",
      keys: ["You know when", "a bit like that", "make sure", "I'm like a doctor"],
      verbs: ["know", "stops working", "check", "work", "find", "fix"],
      vi: "Con biết lúc đồ chơi không chạy nữa không? Việc của mình hơi giống vậy, nhưng với máy móc. Mình kiểm tra máy để chắc là nó chạy được. Có gì hỏng thì mình tìm ra lỗi và sửa. Mình giống bác sĩ của máy móc." },

    { p: "Kể lại bộ phim hay video bạn xem gần nhất.",
      en: "Last night I watched a video about a man in the mountains. He lives alone. He builds his own house and grows his own food. At first I thought it was boring. But I couldn't stop watching. It made me want a slower life. But I like the internet too much!",
      keys: ["a video about", "At first I thought", "couldn't stop", "It made me want", "too much"],
      verbs: ["watched", "lives", "builds", "grows", "thought", "stop watching", "made", "want", "like"],
      vi: "Tối qua mình xem một video về một người đàn ông sống trên núi. Ông ấy sống một mình. Tự dựng nhà, tự trồng rau. Lúc đầu mình nghĩ sẽ chán. Mà xem không dứt ra được. Nó làm mình muốn sống chậm hơn. Nhưng mình mê internet quá!" },

    { p: "Ngày mai bạn phải làm những gì? Liệt kê ra.",
      en: "Let's see. Tomorrow will be busy. I have a meeting at nine, so I can't be late. After that, I need to finish a report. In the afternoon, I have to pick up a package and buy some food. If I have time in the evening, I'll call my mom. That's a lot, but I can do it.",
      keys: ["Let's see", "so I can't be late", "After that", "pick up", "If I have time", "I can do it"],
      verbs: ["see", "have", "need to finish", "pick up", "buy", "call", "do"],
      vi: "Để xem. Mai sẽ bận. Chín giờ có cuộc họp, nên không được trễ. Sau đó phải làm xong một bản báo cáo. Chiều phải đi lấy một gói hàng và mua đồ ăn. Tối mà rảnh thì gọi cho mẹ. Nhiều thật, nhưng mình làm được." },

    { p: "Vì sao bạn học tiếng Anh? Nói trong 30 giây.",
      en: "Why do I learn English? Mostly for work. I read many documents in English. Sometimes I talk to customers from other countries. I also want to watch movies without subtitles. And I want to travel more. Speaking is the hardest part for me. So now I practice speaking every day.",
      keys: ["Mostly for work", "I also want to", "the hardest part for me", "every day"],
      verbs: ["learn", "read", "talk", "want to watch", "want to travel", "practice"],
      vi: "Sao mình học tiếng Anh? Chủ yếu vì công việc. Mình đọc nhiều tài liệu tiếng Anh. Thỉnh thoảng nói chuyện với khách nước ngoài. Mình cũng muốn xem phim không cần phụ đề. Và muốn đi du lịch nhiều hơn. Nói là phần khó nhất với mình. Nên giờ ngày nào mình cũng tập nói." },

    { p: "Tả món ăn bạn thích nhất, nói sao cho người nghe thèm.",
      en: "My favorite food is bún chả. It's grilled pork with rice noodles. The pork is cooked over a fire, so it smells really good. You put everything in a bowl of sweet fish sauce. Then you add fresh green vegetables. It's salty, sweet, and fresh. I'm hungry now!",
      keys: ["My favorite food is", "smells really good", "a bowl of", "I'm hungry now"],
      verbs: ["is cooked", "smells", "put", "add"],
      vi: "Món mình thích nhất là bún chả. Là thịt lợn nướng ăn với bún. Thịt nướng trên lửa nên thơm lắm. Bạn cho hết vào bát nước mắm ngọt. Rồi thêm rau xanh tươi. Vừa mặn, vừa ngọt, vừa tươi. Giờ thấy đói rồi!" },

    { p: "Kể một kỷ niệm hồi nhỏ.",
      en: "When I was eight, my dad took me fishing for the first time. We got up very early. All morning, I didn't catch anything. I almost gave up. Then, just before we left, I caught a fish. It was very small, but I was so happy. I still remember my dad's big smile.",
      keys: ["When I was", "for the first time", "I almost gave up", "just before", "I still remember"],
      verbs: ["took", "got up", "catch", "gave up", "left", "caught", "remember"],
      vi: "Hồi tám tuổi, bố dẫn mình đi câu cá lần đầu. Hai bố con dậy rất sớm. Cả buổi sáng mình chẳng câu được gì. Suýt bỏ cuộc. Rồi ngay trước lúc về, mình câu được một con. Nhỏ xíu thôi, mà mình vui lắm. Mình vẫn nhớ nụ cười thật tươi của bố." },

    { p: "Bạn vừa nhắn tin cho ai? Tóm tắt nội dung.",
      en: "I just texted my sister. I asked her, “Do you want to have dinner on Friday?” She said yes. But she has a class until seven, so she may be late. We will meet at seven thirty near her school. She also asked me to bring back her book. Oh no, I forgot!",
      keys: ["I just texted", "she may be late", "We will meet", "bring back", "Oh no, I forgot"],
      verbs: ["texted", "asked", "want to have", "said", "has", "meet", "bring back", "forgot"],
      vi: "Mình vừa nhắn cho em gái. Mình hỏi: “Thứ Sáu đi ăn tối không?” Em bảo được. Nhưng em có lớp tới bảy giờ, nên có thể tới muộn. Hai đứa sẽ gặp lúc bảy rưỡi gần trường em. Em còn nhắc mình mang trả sách. Ôi, mình quên mất!" },

    { p: "Hôm nay khác hôm qua ở chỗ nào?",
      en: "Yesterday it rained all day. I stayed home and didn't do much. Today is very different. The sun is out. I already did my laundry. I even went for a run this morning. I feel more awake today. The weather can change my mood a lot.",
      keys: ["stayed home", "didn't do much", "very different", "The sun is out", "I even"],
      verbs: ["rained", "stayed home", "do", "did", "went for a run", "feel", "change"],
      vi: "Hôm qua mưa cả ngày. Mình ở nhà, chẳng làm gì mấy. Hôm nay khác hẳn. Trời nắng. Mình giặt đồ xong rồi. Sáng nay còn chạy bộ nữa. Hôm nay thấy tỉnh táo hơn. Thời tiết làm đổi tâm trạng mình nhiều thật." },

    { p: "Nếu được nghỉ cả tuần, bạn sẽ làm gì?",
      en: "If I had a week off, I would go to the beach. I would sleep late and swim every morning. I would eat seafood every night. Then I would come home and clean my room. And I would turn off my work phone. Just thinking about it makes me happy.",
      keys: ["If I had", "a week off", "every morning", "turn off", "Just thinking about it"],
      verbs: ["had", "go", "sleep", "swim", "eat", "come home", "clean", "turn off", "thinking", "makes"],
      vi: "Nếu được nghỉ một tuần, mình sẽ ra biển. Ngủ dậy muộn, sáng nào cũng đi bơi. Tối nào cũng ăn hải sản. Rồi về nhà dọn phòng. Và tắt điện thoại công việc. Mới nghĩ thôi đã thấy vui." },

    { p: "Rủ ai đó thử một thứ bạn thích. Thuyết phục họ.",
      en: "You should try climbing with me. It's indoor climbing, so it's safe. It's not as hard as it looks. It's good exercise, and it's really fun. Come with me on Saturday! If you don't like it, I'll buy you dinner.",
      keys: ["You should try", "not as hard as it looks", "really fun", "Come with me", "If you don't like it"],
      verbs: ["try", "looks", "Come", "like", "buy"],
      vi: "Bạn nên thử leo tường với mình. Leo trong nhà nên an toàn. Không khó như nhìn đâu. Tập tốt mà vui lắm. Thứ Bảy đi với mình nhé! Không thích thì mình bao bữa tối." },

    { p: "Tả thời tiết ngoài kia như đang kể cho một người bạn ở xa.",
      en: "You won't believe the weather here today. This morning it was sunny and very hot. Then at three, the sky got dark and it started to rain hard. The streets were full of water in ten minutes. Now the rain has stopped. It's cool and nice.",
      keys: ["You won't believe", "got dark", "started to rain hard", "full of water", "has stopped"],
      verbs: ["believe", "got dark", "started to rain", "stopped"],
      vi: "Bạn không tin nổi thời tiết ở đây hôm nay đâu. Sáng nắng, nóng lắm. Rồi ba giờ trời tối lại và mưa to. Mười phút sau đường đầy nước. Giờ tạnh rồi. Mát và dễ chịu." },

    { p: "Nói về một thói quen bạn muốn bỏ.",
      en: "I want to stop using my phone in bed. Every night, I say, “Just five minutes.” Then it's suddenly one in the morning. The next day, I'm tired. So I'll try something new. I'll leave my phone in the kitchen and read a book. Let's see how it goes.",
      keys: ["I want to stop", "Just five minutes", "The next day", "try something new", "Let's see how it goes"],
      verbs: ["want", "stop using", "say", "try", "leave", "read", "see", "goes"],
      vi: "Mình muốn bỏ thói quen dùng điện thoại trên giường. Tối nào cũng nói: “Năm phút thôi.” Rồi bỗng dưng đã một giờ sáng. Hôm sau thì mệt. Nên mình sẽ thử cách mới. Để điện thoại ở bếp và đọc sách. Để xem thế nào." },

    { p: "Điện thoại bạn đang mở app gì nhiều nhất? Vì sao.",
      en: "I use YouTube the most. I use it for music, cooking videos, and English lessons. The problem is, one video leads to another. I open it to learn something. One hour later, I'm watching cat videos. Maybe I should set a time limit.",
      keys: ["the most", "The problem is", "leads to another", "One hour later", "Maybe I should"],
      verbs: ["use", "leads to", "open", "learn", "watching", "set"],
      vi: "Mình dùng YouTube nhiều nhất. Dùng để nghe nhạc, xem video nấu ăn và học tiếng Anh. Vấn đề là video này kéo sang video khác. Mở ra để học gì đó. Một tiếng sau đã đang xem video mèo. Chắc mình nên đặt giới hạn thời gian." },

    { p: "Kể một lần bạn đi lạc hoặc nhầm đường.",
      en: "Last year, I took the wrong bus in a new city. I thought it was going to the city center. But after twenty minutes, I was far from everything. I got off and asked a woman in a small shop for help. She didn't speak much English, but she drew me a map. In the end, I got there. I was just one hour late.",
      keys: ["took the wrong bus", "far from everything", "for help", "drew me a map", "In the end"],
      verbs: ["took", "thought", "going", "got off", "asked", "speak", "drew", "got there"],
      vi: "Năm ngoái mình lên nhầm xe buýt ở một thành phố lạ. Mình tưởng xe đi vào trung tâm. Nhưng hai mươi phút sau, mình ở chỗ xa tít. Mình xuống xe, nhờ một chị ở tiệm nhỏ giúp. Chị không nói được mấy tiếng Anh, nhưng vẽ cho mình cái bản đồ. Cuối cùng mình cũng tới nơi. Chỉ trễ một tiếng." },

    { p: "Hôm nay bạn biết ơn điều gì?",
      en: "Today I'm thankful for small things. My coworker helped me with a hard problem. The coffee this morning was very good. And my mom called me just to ask, “Did you eat?” Nothing big, but it was a good day.",
      keys: ["I'm thankful for", "helped me with", "just to ask", "Nothing big", "a good day"],
      verbs: ["helped", "called", "ask", "eat"],
      vi: "Hôm nay mình biết ơn những điều nhỏ. Đồng nghiệp giúp mình gỡ một vấn đề khó. Cà phê sáng nay ngon lắm. Và mẹ gọi điện chỉ để hỏi: “Ăn cơm chưa?” Chẳng có gì to tát, nhưng là một ngày tốt." },

    { p: "Hướng dẫn ai đó nấu một món bạn biết nấu.",
      en: "Let me show you how to make an omelet. First, break three eggs into a bowl. Add a little salt and mix well. Heat some oil in a pan. Pour in the eggs. Wait one minute. Then fold it in half. That's it. Easy, right?",
      keys: ["Let me show you how to", "a little salt", "mix well", "fold it in half", "Easy, right?"],
      verbs: ["show", "make", "break", "Add", "mix", "Heat", "Pour in", "Wait", "fold"],
      vi: "Để mình chỉ bạn làm trứng ốp-lết. Đầu tiên, đập ba quả trứng vào bát. Thêm chút muối, trộn đều. Đun ít dầu trong chảo. Đổ trứng vào. Chờ một phút. Rồi gập đôi. Xong. Dễ đúng không?" },

    { p: "Bạn vừa học được gì mới? Giải thích lại cho chính mình.",
      en: "Today I learned that “make” and “do” are different. We use “make” when we create something: make a cake, make a mistake. We use “do” for tasks: do the dishes, do homework. So we say “make a decision,” not “do a decision.” Okay, I get it now.",
      keys: ["Today I learned that", "are different", "We use", "I get it now"],
      verbs: ["learned", "make", "do", "use", "create", "say", "get it"],
      vi: "Hôm nay mình học được là “make” với “do” khác nhau. Dùng “make” khi tạo ra cái gì đó: make a cake (làm bánh), make a mistake (mắc lỗi). Dùng “do” cho việc phải làm: do the dishes (rửa bát), do homework (làm bài tập). Nên nói “make a decision”, không nói “do a decision”. Rồi, giờ hiểu rồi." },

    { p: "Tả một người bạn thân: tính cách họ ra sao.",
      en: "My best friend is a very calm person. Nothing makes her stressed. When I worry, she listens. Then she asks, “Okay, what can we do?” She is also very funny. She says one short thing, and everyone laughs. I'm lucky to have her.",
      keys: ["a very calm person", "Nothing makes her stressed", "what can we do", "everyone laughs", "I'm lucky to have"],
      verbs: ["makes", "worry", "listens", "asks", "do", "says", "laughs", "have"],
      vi: "Bạn thân của mình là người rất điềm tĩnh. Chẳng gì làm bạn ấy căng thẳng. Khi mình lo, bạn ấy lắng nghe. Rồi hỏi: “Rồi, mình làm được gì nào?” Bạn ấy cũng rất vui tính. Nói một câu ngắn là ai cũng cười. Mình may mắn khi có bạn ấy." },

    { p: "Kể lại cuộc trò chuyện gần nhất bạn có.",
      en: "My last conversation was with a man at a repair shop. I told him, “My laptop makes a strange noise.” He asked, “Since when?” I said, “About a week.” He opened it and found a lot of dust in the fan. He cleaned it in ten minutes. He didn't even ask for money. Nice guy.",
      keys: ["My last conversation", "a strange noise", "Since when", "a lot of dust", "didn't even ask for money"],
      verbs: ["told", "makes", "asked", "said", "opened", "found", "cleaned", "ask for"],
      vi: "Cuộc nói chuyện gần nhất của mình là với một anh ở tiệm sửa máy. Mình kể: “Laptop của tôi kêu tiếng lạ.” Anh hỏi: “Từ bao giờ?” Mình bảo: “Khoảng một tuần.” Anh mở máy ra, thấy quạt đầy bụi. Anh lau sạch trong mười phút. Còn không lấy tiền. Tốt bụng ghê." },

    { p: "Điều gì làm bạn cười gần đây?",
      en: "Yesterday a little boy saw me in the elevator. He looked at my hair and said, “Your hair looks like a bird's nest!” His mom was very sorry. But I couldn't stop laughing. He was right. I just woke up. Kids always tell the truth.",
      keys: ["looks like", "couldn't stop laughing", "He was right", "tell the truth"],
      verbs: ["saw", "looked at", "said", "looks", "stop laughing", "woke up", "tell"],
      vi: "Hôm qua một cậu bé gặp mình trong thang máy. Cậu nhìn tóc mình rồi nói: “Tóc trông như tổ chim!” Mẹ cậu xin lỗi rối rít. Còn mình thì cười không dứt. Cậu nói đúng. Mình vừa ngủ dậy. Trẻ con lúc nào cũng nói thật." },

    { p: "Nếu đổi được một việc trong hôm nay, bạn đổi gì?",
      en: "If I could change one thing today, I would leave home ten minutes earlier. I was in a hurry, so I forgot my lunch. I had to buy an expensive lunch near the office. I felt stressed all morning. Ten minutes is not much, but it matters.",
      keys: ["If I could change", "in a hurry", "I had to", "is not much", "it matters"],
      verbs: ["change", "leave", "forgot", "buy", "felt", "matters"],
      vi: "Nếu đổi được một việc hôm nay, mình sẽ ra khỏi nhà sớm hơn mười phút. Vì vội nên quên mang cơm trưa. Phải mua bữa trưa đắt gần cơ quan. Cả buổi sáng thấy căng thẳng. Mười phút không nhiều, nhưng quan trọng." },

    { p: "Lên kế hoạch cuối tuần này, nói thành lời.",
      en: "What will I do this weekend? On Saturday morning, I want to sleep in. No alarm! In the afternoon, I might meet a friend for coffee. On Sunday, I really need to clean my room. It's a mess. In the evening, I'll cook something and watch a movie. Simple, but perfect.",
      keys: ["sleep in", "I might", "I really need to", "It's a mess", "Simple, but perfect"],
      verbs: ["do", "want", "sleep in", "meet", "clean", "cook", "watch"],
      vi: "Cuối tuần này làm gì đây? Sáng thứ Bảy muốn ngủ nướng. Không báo thức! Chiều có thể đi cà phê với một người bạn. Chủ nhật thật sự phải dọn phòng. Bừa quá. Tối nấu món gì đó rồi xem phim. Đơn giản, mà tuyệt." },

    { p: "Bạn đang đọc hoặc xem gì dở dang? Kể tới đâu rồi.",
      en: "Right now, I'm watching a detective show. Someone stole a famous painting from a museum. The detective is trying to find the thief. At first, everyone thought it was the guard. Now I think the museum boss did it. I'm on episode six. Please don't tell me the ending!",
      keys: ["Right now", "trying to find", "At first, everyone thought", "I'm on episode", "don't tell me"],
      verbs: ["watching", "stole", "find", "thought", "think", "did it", "tell"],
      vi: "Giờ mình đang xem một phim thám tử. Có người lấy trộm một bức tranh nổi tiếng trong bảo tàng. Thám tử đang tìm kẻ trộm. Lúc đầu ai cũng nghĩ là anh bảo vệ. Giờ mình nghĩ là ông giám đốc bảo tàng. Mình đang xem tập sáu. Đừng kể cái kết cho mình nhé!" },

    { p: "Tả căn phòng trong mơ của bạn.",
      en: "My dream room is small and bright. It has a big window. I can see trees outside. There is a big desk next to the window, so I can work and look outside. One wall has many books. There is no TV, just music. And I want lots of plants, if I can keep them alive!",
      keys: ["My dream room is", "next to the window", "so I can", "no TV, just music", "if I can keep them alive"],
      verbs: ["has", "see", "work", "look outside", "want", "keep"],
      vi: "Căn phòng trong mơ của mình nhỏ mà sáng. Có cửa sổ lớn. Nhìn ra thấy cây. Có cái bàn lớn cạnh cửa sổ, để vừa làm việc vừa nhìn ra ngoài. Một bức tường đầy sách. Không có TV, chỉ có nhạc. Và mình muốn thật nhiều cây, nếu mình giữ cho chúng sống được!" }
  ],

  // --- Diễn đạt Ý: có ý muốn nói -> với lấy khối có sẵn, không ráp từng từ ---
  intents: [
    { vi: "Từ chối một lời mời mà vẫn giữ quan hệ tốt", models: [
      { en: "I'd love to, but I can't make it this time.", key: "I'd love to, but", verbs: ["love", "make it"] },
      { en: "That sounds great, but I'm busy that day.", key: "but I'm busy", verbs: ["sounds"] },
      { en: "Maybe next time?", key: "Maybe next time" }
    ]},
    { vi: "Chưa nghe rõ, muốn người ta nói lại", models: [
      { en: "Sorry, could you say that again?", key: "could you say that again", verbs: ["say"] },
      { en: "I didn't quite catch that.", key: "didn't quite catch that", verbs: ["catch"] },
      { en: "What do you mean by that?", key: "what do you mean by", verbs: ["mean"] }
    ]},
    { vi: "Cần một chút thời gian suy nghĩ trước khi trả lời", models: [
      { en: "Let me think about it for a second.", key: "let me think about it", verbs: ["Let", "think"] },
      { en: "Give me a moment.", key: "give me a moment", verbs: ["Give"] },
      { en: "Hmm, that's a good question.", key: "that's a good question" }
    ]},
    { vi: "Đưa ra ý kiến nhưng không chắc chắn", models: [
      { en: "I'm not sure, but I think it's worth a try.", key: "I'm not sure, but", verbs: ["think"] },
      { en: "If you ask me, we should wait.", key: "if you ask me", verbs: ["ask", "wait"] },
      { en: "It seems to me that it's too early.", key: "it seems to me that", verbs: ["seems"] }
    ]},
    { vi: "Không đồng ý, nhưng nói cho lịch sự", models: [
      { en: "I see your point, but I'm not sure it works here.", key: "I see your point, but", verbs: ["see", "works"] },
      { en: "I'm not so sure about that.", key: "I'm not so sure about that" },
      { en: "That's true, but on the other hand it costs more.", key: "on the other hand", verbs: ["costs"] }
    ]},
    { vi: "Bắt đầu kể một câu chuyện", models: [
      { en: "So, the other day something funny happened.", key: "the other day", verbs: ["happened"] },
      { en: "You won't believe what happened.", key: "you won't believe what", verbs: ["believe", "happened"] },
      { en: "Okay, long story short, we missed the train.", key: "long story short", verbs: ["missed"] }
    ]},
    { vi: "Quên mất từ cần nói — đừng khựng, nói vòng", models: [
      { en: "It's like a... you know, the thing you use to open cans.", key: "the thing you use to", verbs: ["know", "use", "open"] },
      { en: "I forget the word, but it's kind of like a box.", key: "it's kind of like", verbs: ["forget"] },
      { en: "How do you say “tua vít” in English?", key: "how do you say", verbs: ["say"] }
    ]},
    { vi: "Xin lỗi vì đến muộn", models: [
      { en: "Sorry I'm late, the traffic was terrible.", key: "sorry I'm late" },
      { en: "I got held up at work.", key: "got held up", verbs: ["got held up"] }
    ]},
    { vi: "Đồng ý một cách nhiệt tình", models: [
      { en: "Yeah, totally.", key: "totally" },
      { en: "Sounds good to me.", key: "sounds good to me", verbs: ["Sounds"] },
      { en: "I'm in.", key: "I'm in" }
    ]},
    { vi: "Hỏi xem người kia muốn gì", models: [
      { en: "What do you feel like doing?", key: "what do you feel like", verbs: ["feel like", "doing"] },
      { en: "It's up to you.", key: "up to you" },
      { en: "Whatever works for you.", key: "whatever works for you", verbs: ["works"] }
    ]},
    { vi: "Nói là bạn đang bận, để nói sau", models: [
      { en: "Can we talk later? I'm in the middle of something.", key: "in the middle of something", verbs: ["talk"] },
      { en: "I'll get back to you.", key: "get back to you", verbs: ["get back"] }
    ]},
    { vi: "Khen ai đó", models: [
      { en: "You did a great job.", key: "did a great job", verbs: ["did"] },
      { en: "I'm really impressed.", key: "really impressed" },
      { en: "That was really well done.", key: "well done", verbs: ["done"] }
    ]},
    { vi: "Nói rằng bạn thấy sao cũng được", models: [
      { en: "It doesn't matter to me.", key: "doesn't matter to me", verbs: ["matter"] },
      { en: "Either way is fine.", key: "either way is fine" },
      { en: "I don't mind.", key: "I don't mind", verbs: ["mind"] }
    ]},
    { vi: "Chuyển sang chủ đề khác", models: [
      { en: "By the way, did you finish the report?", key: "by the way", verbs: ["finish"] },
      { en: "Speaking of which, I saw her yesterday.", key: "speaking of which", verbs: ["Speaking", "saw"] },
      { en: "That reminds me, I owe you money.", key: "that reminds me", verbs: ["reminds", "owe"] }
    ]},
    { vi: "Xác nhận là bạn đã hiểu", models: [
      { en: "Got it.", key: "got it", verbs: ["Got"] },
      { en: "That makes sense.", key: "makes sense", verbs: ["makes"] },
      { en: "Oh, I see what you mean.", key: "I see what you mean", verbs: ["see", "mean"] }
    ]},
    { vi: "Rào đón trước khi nói một điều khó nghe", models: [
      { en: "Don't take this the wrong way, but it's a bit late.", key: "take this the wrong way", verbs: ["take"] },
      { en: "To be honest, I didn't like it.", key: "to be honest", verbs: ["like"] },
      { en: "No offense, but that won't work.", key: "no offense, but", verbs: ["work"] }
    ]},
    { vi: "Hỏi một điều hơi tế nhị", models: [
      { en: "Do you mind if I ask how much it cost?", key: "do you mind if I ask", verbs: ["mind", "ask", "cost"] },
      { en: "Just out of curiosity, how old are you?", key: "out of curiosity" }
    ]},
    { vi: "Kết thúc cuộc trò chuyện một cách lịch sự", models: [
      { en: "Anyway, I should get going.", key: "I should get going", verbs: ["get going"] },
      { en: "It was nice talking to you.", key: "nice talking to you", verbs: ["talking"] },
      { en: "Let's catch up soon.", key: "catch up soon", verbs: ["catch up"] }
    ]},
    { vi: "Gần như đồng ý, còn chút băn khoăn", models: [
      { en: "Probably yes, but let me check first.", key: "let me check first", verbs: ["check"] },
      { en: "For the most part, yes.", key: "for the most part" }
    ]},
    { vi: "Nhờ ai đó giúp một tay", models: [
      { en: "Could you give me a hand?", key: "give me a hand", verbs: ["give"] },
      { en: "Would you mind helping me with this?", key: "would you mind", verbs: ["mind", "helping"] }
    ]},
    { vi: "Nói thẳng là bạn không biết", models: [
      { en: "I have no idea.", key: "no idea", verbs: ["have"] },
      { en: "I'm not sure either.", key: "not sure either" },
      { en: "I don't know, sorry.", key: "I don't know", verbs: ["know"] }
    ]},
    { vi: "Trấn an ai đó, bảo đừng lo", models: [
      { en: "Don't worry about it.", key: "don't worry about it", verbs: ["worry"] },
      { en: "It's not a big deal.", key: "not a big deal" },
      { en: "It happens.", key: "it happens", verbs: ["happens"] }
    ]},
    { vi: "Xin phép nói xen vào", models: [
      { en: "Can I just say one thing?", key: "can I just say", verbs: ["say"] },
      { en: "Sorry to interrupt, but...", key: "sorry to interrupt", verbs: ["interrupt"] }
    ]},
    { vi: "Chào hỏi, hỏi thăm", models: [
      { en: "Hi! How's it going?", key: "How's it going" },
      { en: "Hey, how are you doing?", key: "how are you doing" },
      { en: "Good to see you!", key: "Good to see you" }
    ]},
    { vi: "Cảm ơn, và đáp lại lời cảm ơn", models: [
      { en: "Thanks a lot.", key: "Thanks a lot" },
      { en: "Thank you so much for your help.", key: "Thank you so much for" },
      { en: "No problem.", key: "No problem" },
      { en: "You're welcome.", key: "You're welcome" }
    ]},
    { vi: "Nhận mình sai, xin lỗi", models: [
      { en: "Sorry, my mistake.", key: "my mistake" },
      { en: "That's my fault. I'll fix it.", key: "That's my fault", verbs: ["fix it"] },
      { en: "I'm sorry, I didn't mean to.", key: "I didn't mean to" }
    ]},
    { vi: "Nhờ người ta nói chậm lại", models: [
      { en: "Could you speak more slowly, please?", key: "speak more slowly" },
      { en: "Sorry, a bit slower, please.", key: "a bit slower" }
    ]},
    { vi: "Hỏi nghĩa một từ", models: [
      { en: "What does “deadline” mean?", key: "What does", verbs: ["mean"] },
      { en: "Sorry, what's that word?", key: "what's that word" },
      { en: "Can you explain that word?", key: "Can you explain" }
    ]},
    { vi: "Kiểm tra xem mình hiểu đúng chưa", models: [
      { en: "So you mean we start tomorrow?", key: "So you mean", verbs: ["start"] },
      { en: "Do you mean this one?", key: "Do you mean" },
      { en: "Let me check I understand.", key: "Let me check I understand" }
    ]},
    { vi: "Rủ ai đó làm gì", models: [
      { en: "Do you want to get coffee?", key: "Do you want to", verbs: ["get coffee"] },
      { en: "Let's have lunch together.", key: "Let's have lunch" },
      { en: "Why don't we go for a walk?", key: "Why don't we", verbs: ["go for a walk"] }
    ]},
    { vi: "Hẹn giờ gặp", models: [
      { en: "Are you free at three?", key: "Are you free" },
      { en: "Does Friday work for you?", key: "work for you" },
      { en: "See you at seven, then.", key: "See you at" }
    ]},
    { vi: "Gọi món, mua hàng", models: [
      { en: "Can I get a coffee, please?", key: "Can I get" },
      { en: "I'll have the chicken rice.", key: "I'll have" },
      { en: "Just looking, thanks.", key: "Just looking" }
    ]},
    { vi: "Hỏi giá", models: [
      { en: "How much is this?", key: "How much is" },
      { en: "How much does it cost?", key: "How much does it cost" },
      { en: "Is there a discount?", key: "Is there a discount" }
    ]},
    { vi: "Báo trước là mình sẽ trễ", models: [
      { en: "I'm running a bit late.", key: "running a bit late" },
      { en: "I'll be there in ten minutes.", key: "I'll be there in" },
      { en: "Sorry, I'm stuck in traffic.", key: "stuck in traffic" }
    ]},
    { vi: "Hỏi lại cho rõ việc cần làm", models: [
      { en: "Just to be clear, you want it by Friday?", key: "Just to be clear", verbs: ["want"] },
      { en: "What exactly do you need?", key: "What exactly", verbs: ["need"] },
      { en: "When do you need it?", key: "When do you need it" }
    ]},
    { vi: "Báo tiến độ công việc", models: [
      { en: "I'm almost done.", key: "almost done" },
      { en: "It's on track.", key: "on track" },
      { en: "I need one more day.", key: "one more day", verbs: ["need"] }
    ]},
    { vi: "Nhờ người khác xem giúp", models: [
      { en: "Could you take a look at this?", key: "take a look at" },
      { en: "Can you check this for me?", key: "check this for me" },
      { en: "Any feedback is welcome.", key: "Any feedback" }
    ]},
    { vi: "Chúc mừng ai đó", models: [
      { en: "Congratulations!", key: "Congratulations" },
      { en: "Good for you!", key: "Good for you" },
      { en: "That's great news!", key: "great news" }
    ]},
    { vi: "Chia buồn, an ủi", models: [
      { en: "I'm sorry to hear that.", key: "sorry to hear that" },
      { en: "That must be hard.", key: "must be hard" },
      { en: "Let me know if you need anything.", key: "Let me know if", verbs: ["need"] }
    ]}
  ]
};
