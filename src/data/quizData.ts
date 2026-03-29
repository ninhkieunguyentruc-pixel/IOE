export interface Question {
  q: string;
  a: string[];
  c: number;
  ex: string;
  vi: string;
}

export const quizData: Question[] = [
  {
    q: "1. Flight tickets is more expensive ____ train tickets.",
    a: ["with", "to", "as", "than"],
    c: 3,
    ex: "So sánh hơn với tính từ dài: more + adj + than",
    vi: "Vé máy bay đắt hơn vé tàu."
  },
  {
    q: "4. ___________ - She goes to the music club on Monday afternoon.",
    a: [
      "How does she go to the music club?",
      "How often does she go to the music club?",
      "Where does she go to the music club?",
      "When does she go to the music club?"
    ],
    c: 3,
    ex: "Câu trả lời chỉ thời gian (Monday afternoon) nên dùng 'When'",
    vi: "Khi nào cô ấy đi đến câu lạc bộ âm nhạc?"
  },
  {
    q: "5. 10 centimetres = __________",
    a: ["10 kilometres", "100 decimetres", "100 millimetres", "1 metre"],
    c: 2,
    ex: "1 cm = 10 mm => 10 cm = 100 mm",
    vi: "10 centimet bằng 100 milimet."
  },
  {
    q: "6. We go to school ear_ _ in the morning.",
    a: ["ly", "li", "le", "la"],
    c: 0,
    ex: "Từ đúng là 'early' (sớm)",
    vi: "Chúng tôi đi học sớm vào buổi sáng."
  },
  {
    q: "10. Find the word which has a different sound in the part underlined (s/es).",
    a: ["rooms", "chairs", "sofas", "sinks"],
    c: 3,
    ex: "sinks phát âm là /s/, các từ còn lại phát âm là /z/",
    vi: "Tìm từ có phần gạch chân phát âm khác."
  },
  {
    q: "17. Is he ______ a book in the living room?",
    a: ["be reading", "reads", "read", "reading"],
    c: 3,
    ex: "Thì hiện tại tiếp diễn: be + V-ing",
    vi: "Anh ấy đang đọc sách trong phòng khách phải không?"
  },
  {
    q: "23. You use your _____ to hold things.",
    a: ["eyes", "mouth", "hands", "nose"],
    c: 2,
    ex: "Dùng tay (hands) để cầm nắm đồ vật",
    vi: "Bạn dùng tay để cầm nắm đồ vật."
  },
  {
    q: "24. She al_ _ _ _ forgets my birthday.",
    a: ["ways", "wayss", "way", "wayes"],
    c: 0,
    ex: "Từ đúng là 'always' (luôn luôn)",
    vi: "Cô ấy luôn luôn quên sinh nhật của tôi."
  },
  {
    q: "25. The fourth month of the year is Ap_ _ _.",
    a: ["ril", "rel", "ryl", "ral"],
    c: 0,
    ex: "Tháng thứ tư là April (tháng 4)",
    vi: "Tháng thứ tư trong năm là tháng Tư."
  },
  {
    q: "26. Find the word which has a different sound in the part underlined.",
    a: ["book", "pass", "beach", "brother"],
    c: 1,
    ex: "Phần gạch chân (thường là 'b'): pass không có âm /b/ ở đầu",
    vi: "Tìm từ có âm khác."
  },
  {
    q: "29. There ______ a bank opposite the post office.",
    a: ["do", "does", "is", "are"],
    c: 2,
    ex: "There is + danh từ số ít (a bank)",
    vi: "Có một ngân hàng đối diện bưu điện."
  },
  {
    q: "31. It's 12 o'clock, and my parents _______ lunch in the kitchen.",
    a: ["is cook", "are cooking", "are cook", "is cooking"],
    c: 1,
    ex: "Thì hiện tại tiếp diễn: are + V-ing (my parents là số nhiều)",
    vi: "Bây giờ là 12 giờ, và bố mẹ tôi đang nấu bữa trưa trong bếp."
  },
  {
    q: "32. Find the word that differs from the rest in the position of the main stress.",
    a: ["window", "picture", "uncle", "behind"],
    c: 3,
    ex: "behind nhấn âm 2, các từ còn lại nhấn âm 1",
    vi: "Tìm từ có trọng âm khác."
  },
  {
    q: "33. The tiger has _ _ _ _ legs.",
    a: ["four", "five", "tree", "fore"],
    c: 0,
    ex: "Con hổ có 4 chân (four)",
    vi: "Con hổ có bốn chân."
  },
  {
    q: "36. The wa_ _ _ _ _ _ is in the center of the room.",
    a: ["rdrobe", "lpaper", "terfall", "lking"],
    c: 0,
    ex: "Từ đúng là 'wardrobe' (tủ quần áo)",
    vi: "Cái tủ quần áo ở giữa phòng."
  },
  {
    q: "39. Find the odd one out.",
    a: ["writing", "playing", "evening", "teaching"],
    c: 2,
    ex: "evening là danh từ chỉ thời gian, các từ còn lại là V-ing",
    vi: "Tìm từ khác loại."
  },
  {
    q: "41. We have ___ very delicious meal.",
    a: ["an", "a", "no article", "the"],
    c: 1,
    ex: "Dùng mạo từ 'a' trước cụm danh từ bắt đầu bằng phụ âm",
    vi: "Chúng tôi có một bữa ăn rất ngon."
  },
  {
    q: "42. The television is in ________ of the picture.",
    a: ["on", "next", "under", "front"],
    c: 3,
    ex: "Cụm từ: in front of (phía trước)",
    vi: "Cái tivi ở phía trước bức tranh."
  },
  {
    q: "43. Co To is a(n) _______ in Quang Ninh Province.",
    a: ["island", "forest", "freshwater lake", "rainforest"],
    c: 0,
    ex: "Cô Tô là một hòn đảo (island)",
    vi: "Cô Tô là một hòn đảo ở tỉnh Quang Ninh."
  },
  {
    q: "44. It's w_ _ _ in spring.",
    a: ["arm", "ind", "et", "old"],
    c: 0,
    ex: "Mùa xuân thì ấm áp (warm)",
    vi: "Trời ấm áp vào mùa xuân."
  },
  {
    q: "45. Find the word which has a different sound in the underlined part (s/es).",
    a: ["books", "tables", "chairs", "plans"],
    c: 0,
    ex: "books phát âm là /s/, các từ còn lại là /z/",
    vi: "Tìm từ có phát âm khác."
  },
  {
    q: "46. Maria has a _ _ _ of pencils.",
    a: ["box", "bag", "set", "cup"],
    c: 0,
    ex: "Cụm từ: a box of pencils (một hộp bút chì)",
    vi: "Maria có một hộp bút chì."
  },
  {
    q: "47. This is a straight piece of wood or plastic... It's called ru_ _ _.",
    a: ["ler", "bber", "nner", "ller"],
    c: 0,
    ex: "Thước kẻ là 'ruler'",
    vi: "Đây là một mảnh gỗ hoặc nhựa thẳng... Nó được gọi là thước kẻ."
  },
  {
    q: "50. Find the word that differs from the rest in the position of the main stress.",
    a: ["railway", "outdoor", "village", "arrive"],
    c: 3,
    ex: "arrive nhấn âm 2, các từ còn lại nhấn âm 1",
    vi: "Tìm từ có trọng âm khác."
  },
  {
    q: "56. What do you learn in computer sci_ _ _ _ class?",
    a: ["ence", "ance", "ince", "once"],
    c: 0,
    ex: "Môn khoa học máy tính: computer science",
    vi: "Bạn học gì trong tiết khoa học máy tính?"
  },
  {
    q: "57. Football is be_ _ _ _ than volleyball.",
    a: ["tter", "ster", "tterr", "ttest"],
    c: 0,
    ex: "So sánh hơn của good là better",
    vi: "Bóng đá thì tốt hơn bóng chuyền."
  },
  {
    q: "60. Which province/city is next to the sea?",
    a: ["Bac Giang", "Ha Nam", "Hai Phong", "Vinh Phuc"],
    c: 2,
    ex: "Hải Phòng là thành phố giáp biển",
    vi: "Tỉnh/thành phố nào giáp biển?"
  },
  {
    q: "64. I have four legs. I am a pet. I hate cats. I bark. Who am I?",
    a: ["I am a rabbit.", "I am a frog.", "I am a pig.", "I am a dog."],
    c: 3,
    ex: "Chó (dog) sủa (bark) và ghét mèo",
    vi: "Tôi có 4 chân. Tôi là thú cưng. Tôi ghét mèo. Tôi sủa. Tôi là ai?"
  },
  {
    q: "67. The supermarket is near the _ _ _ _ _ _ _ _.",
    a: ["hospital", "library", "station", "building"],
    c: 0,
    ex: "Dựa trên ngữ cảnh phổ biến: hospital",
    vi: "Siêu thị ở gần bệnh viện."
  },
  {
    q: "68. Keep silent! The baby ________.",
    a: ["is sleeping", "be sleeping", "slepping", "are sleeping"],
    c: 0,
    ex: "Thì hiện tại tiếp diễn: is sleeping",
    vi: "Hãy im lặng! Em bé đang ngủ."
  },
  {
    q: "70. Find the word which has a different sound in the underlined part (s/es).",
    a: ["cats", "drawers", "phones", "dogs"],
    c: 0,
    ex: "cats phát âm là /s/, các từ còn lại là /z/",
    vi: "Tìm từ có phát âm khác."
  },
  {
    q: "72. It _____ a lot in summer.",
    a: ["rain", "raining", "rains", "is raining"],
    c: 2,
    ex: "Thì hiện tại đơn chỉ sự thật hiển nhiên: It rains",
    vi: "Trời mưa nhiều vào mùa hè."
  },
  {
    q: "73. My father al_ _ _ _ gets up early in the morning.",
    a: ["ways", "wayss", "way", "wayes"],
    c: 0,
    ex: "Từ đúng là 'always' (luôn luôn)",
    vi: "Bố tôi luôn luôn dậy sớm vào buổi sáng."
  },
  {
    q: "75. Mike’s exam results are be_ _ _ _ than Nick’s.",
    a: ["tter", "ster", "tterr", "ttest"],
    c: 0,
    ex: "So sánh hơn: better",
    vi: "Kết quả thi của Mike tốt hơn của Nick."
  },
  {
    q: "76. ___________ - He goes fishing in the afternoon.",
    a: [
      "When does he go fishing?",
      "How does he go fishing?",
      "Where does he go fishing?",
      "How often does he go fishing?"
    ],
    c: 0,
    ex: "Câu trả lời chỉ thời gian (in the afternoon) nên dùng 'When'",
    vi: "Khi nào anh ấy đi câu cá?"
  },
  {
    q: "80. What should we do during an earthquake?",
    a: ["Get under a table", "Drive a car", "Get in the elevator", "Enter a building"],
    c: 0,
    ex: "Khi động đất nên chui xuống gầm bàn để bảo vệ đầu",
    vi: "Chúng ta nên làm gì khi có động đất?"
  },
  {
    q: "81. There is a library _ _ _ _ to the train station.",
    a: ["next", "near", "back", "side"],
    c: 0,
    ex: "Cụm từ: next to (kế bên)",
    vi: "Có một thư viện kế bên nhà ga."
  },
  {
    q: "85. Which province/city is next to the sea?",
    a: ["Lai Chau", "Lam Dong", "Binh Duong", "Phu Yen"],
    c: 3,
    ex: "Phú Yên là tỉnh giáp biển",
    vi: "Tỉnh/thành phố nào giáp biển?"
  },
  {
    q: "89. Which verb adds 's' in the third person?",
    a: ["play", "watch", "go", "teach"],
    c: 0,
    ex: "play -> plays, các từ còn lại kết thúc bằng ch, o nên thêm 'es'",
    vi: "Động từ nào thêm 's' ở ngôi thứ ba số ít?"
  },
  {
    q: "90. Choose the correct answer.",
    a: [
      "There is a flower vase on the round table.",
      "They boy is playing with his toys.",
      "The man is sitting on the armchair.",
      "The woman is lying on the sofa."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng (thường là A trong IOE)",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "91. Choose the part that needs correction: There is a desk and four chair in the room.",
    a: ["is", "desk", "chair", "room"],
    c: 2,
    ex: "four chair -> four chairs (số nhiều)",
    vi: "Tìm lỗi sai: Có một cái bàn và bốn cái ghế trong phòng."
  },
  {
    q: "92. We are all very excited ab_ _ _ going away tomorrow.",
    a: ["out", "in", "on", "at"],
    c: 0,
    ex: "Cụm từ: excited about (hào hứng về)",
    vi: "Tất cả chúng tôi đều rất hào hứng về việc đi chơi vào ngày mai."
  },
  {
    q: "95. Which word is the odd one out?",
    a: ["book", "newspaper", "record", "magazine"],
    c: 2,
    ex: "record (đĩa hát) là âm thanh, các từ còn lại là ấn phẩm đọc",
    vi: "Tìm từ khác loại."
  },
  {
    q: "96. 5 minutes = _________.",
    a: ["420 seconds", "240 seconds", "360 seconds", "300 seconds"],
    c: 3,
    ex: "5 x 60 = 300 giây",
    vi: "5 phút bằng 300 giây."
  },
  {
    q: "99. Choose the CORRECT sentence.",
    a: [
      "We go to the coffee shop near to my school.",
      "We go to the coffee shop near of my school.",
      "We go to the coffee shop near my school.",
      "We go to the coffee shop near in my school."
    ],
    c: 2,
    ex: "near không đi kèm giới từ to/of/in khi chỉ khoảng cách",
    vi: "Chọn câu đúng: Chúng tôi đi đến quán cà phê gần trường."
  },
  {
    q: "102. Give the correct form of the word WORK: Her father _ _ _ _ _ in a factory.",
    a: ["work", "works", "working", "worked"],
    c: 1,
    ex: "Thì hiện tại đơn: Her father (số ít) -> works",
    vi: "Bố cô ấy làm việc trong một nhà máy."
  },
  {
    q: "103. Ella ____ badminton very well, but she ____ fast.",
    a: ["play – run", "plays - doesn't run", "plays – runs", "plays – don’t run"],
    c: 1,
    ex: "Ella (số ít) -> plays và doesn't run",
    vi: "Ella chơi cầu lông rất giỏi, nhưng cô ấy không chạy nhanh."
  },
  {
    q: "104. Choose the correct answer.",
    a: ["You must be quiet.", "You must hurry up.", "You mustn't hurry up.", "You mustn't keep silent."],
    c: 0,
    ex: "Chọn câu khuyên bảo phù hợp",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "106. Choose the correct answer.",
    a: [
      "There is a lake in front of the house.",
      "There are three dogs in the garden.",
      "They are drinking tea in the garden.",
      "That cat is on the roof."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "109. Thirty plus ten makes _ _ _ _ _.",
    a: ["forty", "fifty", "sixty", "thirty"],
    c: 0,
    ex: "30 + 10 = 40 (forty)",
    vi: "30 cộng 10 bằng 40."
  },
  {
    q: "110. Choose the part that needs correction: How about play badminton with your classmates?",
    a: ["How", "about", "play", "with"],
    c: 2,
    ex: "How about + V-ing -> playing",
    vi: "Tìm lỗi sai: Thế còn việc chơi cầu lông với bạn cùng lớp thì sao?"
  },
  {
    q: "114. Choose the correct answer.",
    a: [
      "The umbrellas are green and white.",
      "They are in the supermarket.",
      "They are having meals at home.",
      "There are four tables in the picture."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "115. Choose the part that needs correction: She is intelligent than anyone in the class.",
    a: ["is", "intelligent", "anyone", "in"],
    c: 1,
    ex: "So sánh hơn với tính từ dài: more intelligent than",
    vi: "Tìm lỗi sai: Cô ấy thông minh hơn bất kỳ ai trong lớp."
  },
  {
    q: "116. Choose the CORRECT sentence.",
    a: [
      "The horses runs in the field now.",
      "The horses are running in the field now.",
      "The horses running in the field now.",
      "The horses are run in the field now."
    ],
    c: 1,
    ex: "Thì hiện tại tiếp diễn: are running (số nhiều)",
    vi: "Những con ngựa đang chạy trên cánh đồng bây giờ."
  },
  {
    q: "117. I think Christmas is _ _ _ _ exciting than Halloween.",
    a: ["more", "most", "as", "than"],
    c: 0,
    ex: "So sánh hơn: more exciting than",
    vi: "Tôi nghĩ Giáng sinh thú vị hơn Halloween."
  },
  {
    q: "119. Give the correct form of the word THICK: This book is _ _ _ _ _ _ _ than that book.",
    a: ["thick", "thicker", "thickest", "more thick"],
    c: 1,
    ex: "So sánh hơn của thick là thicker",
    vi: "Cuốn sách này dày hơn cuốn sách kia."
  },
  {
    q: "122. Give the correct form of the word EAT: I like _ _ _ _ _ _ ice cream in summer.",
    a: ["eat", "eating", "eats", "ate"],
    c: 1,
    ex: "Sau like dùng V-ing: eating",
    vi: "Tôi thích ăn kem vào mùa hè."
  },
  {
    q: "123. Choose the part that needs correction: The exercise is easy than that one.",
    a: ["is", "easy", "than", "that"],
    c: 1,
    ex: "So sánh hơn của easy là easier",
    vi: "Tìm lỗi sai: Bài tập này dễ hơn bài tập kia."
  },
  {
    q: "125. Choose the correct sentence.",
    a: [
      "The pen is for the pencil case and the book.",
      "The pen is at the pencil case and the book.",
      "The pen is in the pencil case and the book.",
      "The pen is between the pencil case and the book."
    ],
    c: 3,
    ex: "between A and B (ở giữa A và B)",
    vi: "Cây bút ở giữa hộp bút và cuốn sách."
  },
  {
    q: "126. Choose the part that needs correction: She often listen to music at 9 p.m.",
    a: ["often", "listen", "to", "at"],
    c: 1,
    ex: "She (số ít) -> listens",
    vi: "Tìm lỗi sai: Cô ấy thường nghe nhạc lúc 9 giờ tối."
  },
  {
    q: "127. I usually go to the park in the city _ _ _ter.",
    a: ["cen", "mid", "pla", "are"],
    c: 0,
    ex: "Từ đúng là 'center' (trung tâm)",
    vi: "Tôi thường đi đến công viên ở trung tâm thành phố."
  },
  {
    q: "128. We _______ the flowers in the garden ________ present.",
    a: ["water – at", "watering – at", "is watering – in", "are watering - at"],
    c: 3,
    ex: "at present = now -> dùng hiện tại tiếp diễn: are watering",
    vi: "Chúng tôi đang tưới hoa trong vườn vào lúc này."
  },
  {
    q: "129. Choose the part that needs correction: This dress is long than that dress.",
    a: ["dress", "is", "long", "that"],
    c: 2,
    ex: "So sánh hơn của long là longer",
    vi: "Tìm lỗi sai: Chiếc váy này dài hơn chiếc váy kia."
  },
  {
    q: "130. The Statue of Liberty is in ______. ",
    a: ["France", "China", "the US", "Canada"],
    c: 2,
    ex: "Tượng Nữ thần Tự do ở Mỹ (the US)",
    vi: "Tượng Nữ thần Tự do ở đâu?"
  },
  {
    q: "132. Choose the part that needs correction: The fridge is next the cooker in the kitchen.",
    a: ["is", "next", "in", "kitchen"],
    c: 1,
    ex: "next to (kế bên)",
    vi: "Tìm lỗi sai: Cái tủ lạnh ở kế bên cái lò nướng trong bếp."
  },
  {
    q: "133. Choose the correct answer.",
    a: [
      "There is a deer in the camping site.",
      "It’s rainy.",
      "They go camping on a rainy day.",
      "It’s sunny in the camping site."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "135. Choose the sentence that is closest in meaning: The television is in front of the picture.",
    a: [
      "The picture is in front of the television.",
      "The picture is far from the television.",
      "The picture is next to the television.",
      "The picture is behind the television."
    ],
    c: 3,
    ex: "in front of (phía trước) ngược lại với behind (phía sau)",
    vi: "Cái tivi ở phía trước bức tranh nghĩa là bức tranh ở phía sau cái tivi."
  },
  {
    q: "137. Do you know who is the ____ of this book?",
    a: ["directors", "audience", "trainer", "author"],
    c: 3,
    ex: "Tác giả của cuốn sách: author",
    vi: "Bạn có biết ai là tác giả của cuốn sách này không?"
  },
  {
    q: "138. How many pupils are there in your class?",
    a: [
      "How many pupils does your class have?",
      "How many pupils in class?",
      "How many does your class have pupils?",
      "How many pupils have in your class?"
    ],
    c: 0,
    ex: "Cấu trúc tương đương: How many... are there? = How many... does... have?",
    vi: "Có bao nhiêu học sinh trong lớp của bạn?"
  },
  {
    q: "139. There is a cat ________ my ________ computer.",
    a: ["behind - sister's", "next to – sister", "behind – sister", "behind – sisters"],
    c: 0,
    ex: "behind (phía sau) và sở hữu cách sister's",
    vi: "Có một con mèo ở phía sau máy tính của chị tôi."
  },
  {
    q: "140. Choose the correct answer.",
    a: [
      "They go swimming on a sunny day.",
      "There are four people in the picture.",
      "There is a hospital in the picture.",
      "It's a snowy morning."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "141. It’s _ _ _ _ _ today.",
    a: ["sunny", "rainy", "windy", "snowy"],
    c: 0,
    ex: "Dựa trên hình ảnh phổ biến: sunny",
    vi: "Hôm nay trời nắng."
  },
  {
    q: "142. I think English is m_ _ _ easier than Maths.",
    a: ["much", "more", "most", "many"],
    c: 0,
    ex: "Dùng 'much' để nhấn mạnh so sánh hơn",
    vi: "Tôi nghĩ tiếng Anh dễ hơn toán rất nhiều."
  },
  {
    q: "145. There _______ four chairs and a table ________ the middle of the room.",
    a: ["are – in", "is – on", "are – at", "is – in"],
    c: 0,
    ex: "There are (số nhiều) và in the middle of",
    vi: "Có bốn cái ghế và một cái bàn ở giữa phòng."
  },
  {
    q: "146. The Roman numeral XVII represents the number _ _ _ _ _ _ _ _ _.",
    a: ["seventeen", "sixteen", "eighteen", "fifteen"],
    c: 0,
    ex: "XVII = 10 + 5 + 1 + 1 = 17 (seventeen)",
    vi: "Số La Mã XVII đại diện cho số 17."
  },
  {
    q: "147. There is a tree beh_ _ _ our house.",
    a: ["ind", "out", "ore", "side"],
    c: 0,
    ex: "Từ đúng là 'behind' (phía sau)",
    vi: "Có một cái cây ở phía sau nhà chúng tôi."
  },
  {
    q: "149. Five times six makes _ _ _ _ _ _.",
    a: ["thirty", "twenty", "forty", "fifty"],
    c: 0,
    ex: "5 x 6 = 30 (thirty)",
    vi: "Năm lần sáu bằng ba mươi."
  },
  {
    q: "150. Choose the correct answer.",
    a: [
      "You must put rubbish in the litter bins.",
      "You must step on the grass.",
      "You mustn’t put rubbish in the litter bins.",
      "You mustn't step on the grass."
    ],
    c: 0,
    ex: "Phải bỏ rác vào thùng",
    vi: "Bạn phải bỏ rác vào thùng rác."
  },
  {
    q: "151. Choose the sentence that is closest in meaning: He likes making new things.",
    a: ["He’s reliable.", "He’s shy.", "He’s creative.", "He’s good."],
    c: 2,
    ex: "Thích làm những thứ mới -> sáng tạo (creative)",
    vi: "Anh ấy thích làm những thứ mới nghĩa là anh ấy sáng tạo."
  },
  {
    q: "152. Choose the correct sentence.",
    a: [
      "We are watch the news at the moment.",
      "We are watching the news in the moment.",
      "We is watching the news at the moment.",
      "We are watching the news at the moment."
    ],
    c: 3,
    ex: "Thì hiện tại tiếp diễn: are watching at the moment",
    vi: "Chúng tôi đang xem tin tức vào lúc này."
  },
  {
    q: "153. It's winter in Thailand, so it's ____ in Australia.",
    a: ["winter", "summer", "cold", "snowy"],
    c: 1,
    ex: "Thái Lan và Úc ở hai bán cầu khác nhau nên mùa trái ngược nhau",
    vi: "Bây giờ là mùa đông ở Thái Lan, nên ở Úc là mùa hè."
  },
  {
    q: "155. Dean ____ very well, but he _____ beautifully.",
    a: ["sing – draw", "sings – don’t draw", "sings – draws", "sings - doesn’t draw"],
    c: 3,
    ex: "Dean (số ít) -> sings và doesn't draw",
    vi: "Dean hát rất hay, nhưng anh ấy vẽ không đẹp."
  },
  {
    q: "160. Choose the CORRECT sentence.",
    a: [
      "There is a big picture of landscapes in the wall.",
      "There is a big picture of landscapes on the wall.",
      "There is a big picture of landscapes at the wall.",
      "There is a big picture of landscapes between the wall."
    ],
    c: 1,
    ex: "on the wall (trên tường)",
    vi: "Có một bức tranh phong cảnh lớn trên tường."
  },
  {
    q: "162. Give the correct form of the word HIGH: The mountain is _ _ _ _ _ _ than we expect.",
    a: ["high", "higher", "highest", "more high"],
    c: 1,
    ex: "So sánh hơn của high là higher",
    vi: "Ngọn núi cao hơn chúng tôi mong đợi."
  },
  {
    q: "163. I always read book in my free _ _ _ _.",
    a: ["time", "day", "hour", "life"],
    c: 0,
    ex: "Cụm từ: free time (thời gian rảnh)",
    vi: "Tôi luôn đọc sách vào thời gian rảnh."
  },
  {
    q: "164. Give the correct form of the word SPEND: My family likes _ _ _ _ _ _ _ _ our summer holidays at the seaside.",
    a: ["spend", "spending", "spent", "spends"],
    c: 1,
    ex: "Sau like dùng V-ing: spending",
    vi: "Gia đình tôi thích dành kỳ nghỉ hè ở bãi biển."
  },
  {
    q: "167. Choose the correct answer.",
    a: [
      "There is a bakery in the picture.",
      "There are eight people in the picture.",
      "The restaurant open at 9o’clock.",
      "They are standing in front of the restaurant."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "169. Do you know ______?",
    a: ["theirs address", "the address from them", "there address", "their address"],
    c: 3,
    ex: "their address (địa chỉ của họ)",
    vi: "Bạn có biết địa chỉ của họ không?"
  },
  {
    q: "172. Choose the correct answer.",
    a: [
      "The park is in front of the restaurant.",
      "The bank is next to the supermarket.",
      "The supermarket is behind the hospital.",
      "The hospital is next to the park."
    ],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "175. Creative students ________ drawings and paintings in the ________ club.",
    a: ["play – judo", "do – sport", "join – English", "do - art"],
    c: 3,
    ex: "do drawings (vẽ) và art club (câu lạc bộ nghệ thuật)",
    vi: "Những học sinh sáng tạo vẽ tranh trong câu lạc bộ nghệ thuật."
  },
  {
    q: "176. Choose the correct answer.",
    a: ["They are buying ice-cream.", "There are seven people in the picture.", "The weather is cold and rainy.", "It’s a bookshop in the picture."],
    c: 0,
    ex: "Chọn câu mô tả đúng",
    vi: "Chọn câu trả lời đúng."
  },
  {
    q: "177. My classm_ _ _ lives in the city with her family.",
    a: ["ate", "ore", "ine", "ide"],
    c: 0,
    ex: "Từ đúng là 'classmate' (bạn cùng lớp)",
    vi: "Bạn cùng lớp của tôi sống ở thành phố với gia đình cô ấy."
  },
  {
    q: "179. Choose the underlined word or phrase that needs correcting: What does your sisters do and how old are they?",
    a: ["does", "do", "how old", "are"],
    c: 0,
    ex: "your sisters (số nhiều) -> do",
    vi: "Tìm lỗi sai: Chị em của bạn làm nghề gì và họ bao nhiêu tuổi?"
  },
  {
    q: "181. Choose the CORRECT sentence.",
    a: [
      "He goes to the cinema at his neighbourhood.",
      "He goes to the cinema of his neighbourhood.",
      "He goes to the cinema on his neighbourhood.",
      "He goes to the cinema in his neighbourhood."
    ],
    c: 3,
    ex: "in his neighbourhood (trong khu phố của anh ấy)",
    vi: "Anh ấy đi xem phim trong khu phố của mình."
  },
  {
    q: "182. Choose the sentence that is closest in meaning: There are many flowers in our garden.",
    a: ["Our garden have many flowers.", "Our garden has many flowers.", "Our garden has many flower.", "Our garden has much flowers."],
    c: 1,
    ex: "Our garden (số ít) -> has",
    vi: "Có nhiều hoa trong vườn của chúng tôi nghĩa là vườn của chúng tôi có nhiều hoa."
  },
  {
    q: "186. The opposite of ENTER is LE_ _ _.",
    a: ["ave", "t", "ft", "go"],
    c: 0,
    ex: "Từ đúng là 'leave' (rời đi), trái nghĩa với enter (vào)",
    vi: "Trái nghĩa với ENTER là LEAVE."
  },
  {
    q: "187. 'What do you do?' - '______.'",
    a: ["I’m Bob.", "I'm in Mrs. Kim's class.", "I'm a student.", "I’m thirteen years old."],
    c: 2,
    ex: "Hỏi nghề nghiệp: I'm a student",
    vi: "'Bạn làm nghề gì?' - 'Tôi là học sinh.'"
  },
  {
    q: "189. My father doesn't ______ to work today. He's painting the wall now.",
    a: ["doing", "goes", "to do", "go"],
    c: 3,
    ex: "Sau doesn't dùng động từ nguyên mẫu: go",
    vi: "Bố tôi không đi làm hôm nay. Ông ấy đang sơn tường."
  },
  {
    q: "190. Choose the correct sentence.",
    a: [
      "Mark usually goes to the art club drawing pictures.",
      "Mark usually goes to the art club to draw pictures.",
      "Mark usually goes to the art club draw pictures.",
      "Mark usually goes to the art club to draws pictures."
    ],
    c: 1,
    ex: "Dùng 'to + V' để chỉ mục đích",
    vi: "Mark thường đến câu lạc bộ nghệ thuật để vẽ tranh."
  },
  {
    q: "192. It takes less time to cross the city by bike than _ _ bus.",
    a: ["by", "on", "in", "at"],
    c: 0,
    ex: "by bus (bằng xe buýt)",
    vi: "Đi xe đạp qua thành phố mất ít thời gian hơn đi xe buýt."
  },
  {
    q: "194. Help me keep the kids _______ while I'm talking on the phone, please.",
    a: ["remember", "quiet", "creative", "healthy"],
    c: 1,
    ex: "keep quiet (giữ im lặng)",
    vi: "Làm ơn giúp tôi giữ bọn trẻ im lặng khi tôi đang nói chuyện điện thoại."
  },
  {
    q: "195. The boy / white / intelligent / boy / blue.",
    a: [
      "The boy in white is intelligent than boy in blue.",
      "The boy in white is more intelligent to boy in blue.",
      "The boy in white is more intelligent than boy in blue.",
      "The boy in white is more intelligent as boy in blue."
    ],
    c: 2,
    ex: "So sánh hơn với tính từ dài: more intelligent than",
    vi: "Cậu bé mặc áo trắng thông minh hơn cậu bé mặc áo xanh."
  },
  {
    q: "196. Make a question for the underlined word: I play basketball twice a week.",
    a: [
      "How do you play basketball?",
      "How often do you play basketball?",
      "How often does you play basketball?",
      "What often do you play basketball?"
    ],
    c: 1,
    ex: "Hỏi tần suất (twice a week) dùng 'How often'",
    vi: "Bạn có thường xuyên chơi bóng rổ không?"
  },
  {
    q: "198. The opposite of EARLY is _ _ _ _.",
    a: ["late", "soon", "fast", "quick"],
    c: 0,
    ex: "Trái nghĩa với early (sớm) là late (muộn)",
    vi: "Trái nghĩa với EARLY là LATE."
  }
];
