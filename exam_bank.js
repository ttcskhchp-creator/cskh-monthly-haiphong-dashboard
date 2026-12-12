/**
 * =====================================================================
 *  KHO BÀI THI, BÀI NGHE - ĐỌC, TỰ LUẬN & GAME THEO LỨA TUỔI (exam_bank.js)
 *  Đặt cùng thư mục với index.html (hoặc nạp trực tiếp từ nút "Nạp kho đề .js").
 *
 *  Cấu trúc 4 nhóm tuổi chuẩn:
 *    - 'kids'   : 4–7 tuổi   (Mầm Non & Tiểu Học Nhỏ • Starters)
 *    - 'junior' : 8–11 tuổi  (Tiểu Học Lớn • Movers/Flyers)
 *    - 'teen'   : 12–15 tuổi (THCS • TOEIC 300–480)
 *    - 'adult'  : 16+ tuổi   (THPT & Người Lớn • TOEIC 480–650+)
 *
 *  Bạn có thể tự do thêm bài đọc vào STORIES, câu hỏi vào MCQ_BANK / ESSAY_BANK,
 *  hoặc thêm chủ đề / từ vựng vào GAME_TOPICS mà không cần sửa index.html.
 * =====================================================================
 */
window.EXAM_BANK = {
  "version": "2.0",
  "updatedAt": "2026-12-12",
  "AGE_GROUPS": [
    {
      "id": "kids",
      "minAge": 4,
      "maxAge": 7,
      "icon": "🌱",
      "name": "Mầm Non & Tiểu Học Nhỏ (4–7 tuổi)",
      "short": "4–7 tuổi • Starters",
      "levelLabel": "Starters (Pre-A1)",
      "toeicMin": 100,
      "toeicMax": 250,
      "badgeClass": "bg-emerald-100 text-emerald-800",
      "desc": "Từ vựng hình ảnh quen thuộc, câu ngắn 5–8 từ, trò chơi đánh vần & chọn hình vui nhộn."
    },
    {
      "id": "junior",
      "minAge": 8,
      "maxAge": 11,
      "icon": "🐣",
      "name": "Tiểu Học Lớn (8–11 tuổi)",
      "short": "8–11 tuổi • Movers/Flyers",
      "levelLabel": "Movers & Flyers (A1–A2)",
      "toeicMin": 250,
      "toeicMax": 400,
      "badgeClass": "bg-sky-100 text-sky-800",
      "desc": "Truyện ngắn hấp dẫn, đời sống trường học, tập viết từ vựng & tự luận cơ bản."
    },
    {
      "id": "teen",
      "minAge": 12,
      "maxAge": 15,
      "icon": "🚀",
      "name": "Trung Học Cơ Sở (12–15 tuổi)",
      "short": "12–15 tuổi • TOEIC 300–480",
      "levelLabel": "PET / TOEIC 300–480",
      "toeicMin": 300,
      "toeicMax": 480,
      "badgeClass": "bg-blue-100 text-blue-800",
      "desc": "Bài đọc du lịch, khoa học, công nghệ, cụm động từ & viết câu hoàn chỉnh."
    },
    {
      "id": "adult",
      "minAge": 16,
      "maxAge": 99,
      "icon": "👑",
      "name": "THPT & Người Lớn (16+ tuổi)",
      "short": "16+ tuổi • TOEIC 480–650+",
      "levelLabel": "TOEIC 480–650+",
      "toeicMin": 450,
      "toeicMax": 650,
      "badgeClass": "bg-purple-100 text-purple-800",
      "desc": "Tiếng Anh công sở, email, thương mại, logistics, từ đa nghĩa & đọc hiểu suy luận."
    }
  ],
  "STORIES": [
    {
      "id": "k_cat",
      "ageGroup": "kids",
      "topic": "story",
      "level": "4–7 tuổi",
      "icon": "🐱",
      "title": "My Happy Little Cat",
      "text": "I have a small white cat. Her name is Mimi. Mimi has two big green eyes and a soft tail. Every morning, she drinks warm milk from her blue bowl. She loves to chase a red ball in the sunny garden. At night, Mimi sleeps on my warm bed.",
      "keyVocab": [
        {
          "w": "cat",
          "vi": "con mèo",
          "ic": "🐱",
          "pos": "Danh từ"
        },
        {
          "w": "white",
          "vi": "màu trắng",
          "ic": "⚪",
          "pos": "Tính từ"
        },
        {
          "w": "milk",
          "vi": "sữa",
          "ic": "🥛",
          "pos": "Danh từ"
        },
        {
          "w": "bowl",
          "vi": "cái bát",
          "ic": "🥣",
          "pos": "Danh từ"
        },
        {
          "w": "ball",
          "vi": "quả bóng",
          "ic": "⚽",
          "pos": "Danh từ"
        },
        {
          "w": "garden",
          "vi": "khu vườn",
          "ic": "🌻",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What color is Mimi the cat?",
          "opts": [
            "White",
            "Black",
            "Yellow",
            "Brown"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'I have a small white cat' (Mèo Mimi màu trắng)."
        },
        {
          "q": "What does Mimi drink every morning?",
          "opts": [
            "Warm milk",
            "Orange juice",
            "Cold water",
            "Green tea"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'she drinks warm milk from her blue bowl.'"
        },
        {
          "q": "Where does Mimi sleep at night?",
          "opts": [
            "On the bed",
            "In the garden",
            "Under the chair",
            "On the bus"
          ],
          "ans": 0,
          "exp": "Câu cuối nói: 'At night, Mimi sleeps on my warm bed.'"
        }
      ]
    },
    {
      "id": "k_zoo",
      "ageGroup": "kids",
      "topic": "daily",
      "level": "4–7 tuổi",
      "icon": "🦁",
      "title": "A Fun Day at the Zoo",
      "text": "Today I go to the big zoo with my dad. We see a tall yellow giraffe eating green leaves. A funny brown monkey jumps from tree to tree. Near the water, a fat gray hippo takes a cool bath. My favorite animal is the baby panda. It is black and white and very cute.",
      "keyVocab": [
        {
          "w": "zoo",
          "vi": "sở thú",
          "ic": "🦁",
          "pos": "Danh từ"
        },
        {
          "w": "monkey",
          "vi": "con khỉ",
          "ic": "🐒",
          "pos": "Danh từ"
        },
        {
          "w": "panda",
          "vi": "gấu trúc",
          "ic": "🐼",
          "pos": "Danh từ"
        },
        {
          "w": "water",
          "vi": "nước",
          "ic": "💧",
          "pos": "Danh từ"
        },
        {
          "w": "tree",
          "vi": "cái cây",
          "ic": "🌳",
          "pos": "Danh từ"
        },
        {
          "w": "cute",
          "vi": "dễ thương",
          "ic": "🥰",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Who goes to the zoo with the child?",
          "opts": [
            "Dad",
            "Grandma",
            "Teacher",
            "Uncle"
          ],
          "ans": 0,
          "exp": "Câu đầu tiên nói: 'Today I go to the big zoo with my dad.'"
        },
        {
          "q": "What does the funny monkey do?",
          "opts": [
            "Jumps from tree to tree",
            "Sleeps in the grass",
            "Swims in the sea",
            "Eats a banana cake"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'A funny brown monkey jumps from tree to tree.'"
        },
        {
          "q": "Which animal is black and white?",
          "opts": [
            "The baby panda",
            "The yellow giraffe",
            "The brown monkey",
            "The gray hippo"
          ],
          "ans": 0,
          "exp": "Câu cuối nói: 'My favorite animal is the baby panda. It is black and white.'"
        }
      ]
    },
    {
      "id": "k_fruit",
      "ageGroup": "kids",
      "topic": "daily",
      "level": "4–7 tuổi",
      "icon": "🍓",
      "title": "Sweet Fruit Basket",
      "text": "Mom buys a big basket of fresh fruit at the shop. There are three red apples and two yellow bananas. I also see sweet purple grapes and juicy red cherries. After lunch, my sister and I wash our hands. We share a cold fruit salad together. It tastes so yummy!",
      "keyVocab": [
        {
          "w": "apple",
          "vi": "quả táo",
          "ic": "🍎",
          "pos": "Danh từ"
        },
        {
          "w": "banana",
          "vi": "quả chuối",
          "ic": "🍌",
          "pos": "Danh từ"
        },
        {
          "w": "grape",
          "vi": "quả nho",
          "ic": "🍇",
          "pos": "Danh từ"
        },
        {
          "w": "cherry",
          "vi": "quả anh đào",
          "ic": "🍒",
          "pos": "Danh từ"
        },
        {
          "w": "basket",
          "vi": "cái giỏ",
          "ic": "🧺",
          "pos": "Danh từ"
        },
        {
          "w": "sweet",
          "vi": "ngọt ngào",
          "ic": "🍬",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How many red apples are in the basket?",
          "opts": [
            "Three",
            "Two",
            "Five",
            "Ten"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'There are three red apples and two yellow bananas.'"
        },
        {
          "q": "What color are the grapes?",
          "opts": [
            "Purple",
            "Blue",
            "Orange",
            "White"
          ],
          "ans": 0,
          "exp": "Bài nghe nhắc đến 'sweet purple grapes' (nho tím ngọt)."
        },
        {
          "q": "What do the children do after lunch?",
          "opts": [
            "Wash their hands and eat fruit salad",
            "Ride a bike",
            "Go to bed",
            "Draw a cat"
          ],
          "ans": 0,
          "exp": "Bài nói: 'After lunch, my sister and I wash our hands. We share a cold fruit salad.'"
        }
      ]
    },
    {
      "id": "k_school",
      "ageGroup": "kids",
      "topic": "daily",
      "level": "4–7 tuổi",
      "icon": "🎒",
      "title": "My Colorful School Bag",
      "text": "My school bag is blue and very neat. Inside my bag, I keep a yellow pencil and a pink eraser. I have a big ruler and five bright crayons. My reading book has pictures of stars and rockets. Every morning, I put on my clean shoes and walk to school with a big smile.",
      "keyVocab": [
        {
          "w": "bag",
          "vi": "cặp sách",
          "ic": "🎒",
          "pos": "Danh từ"
        },
        {
          "w": "pencil",
          "vi": "bút chì",
          "ic": "✏️",
          "pos": "Danh từ"
        },
        {
          "w": "eraser",
          "vi": "cục tẩy",
          "ic": "🧽",
          "pos": "Danh từ"
        },
        {
          "w": "ruler",
          "vi": "thước kẻ",
          "ic": "📏",
          "pos": "Danh từ"
        },
        {
          "w": "book",
          "vi": "quyển sách",
          "ic": "📘",
          "pos": "Danh từ"
        },
        {
          "w": "shoes",
          "vi": "đôi giày",
          "ic": "👟",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What color is the school bag?",
          "opts": [
            "Blue",
            "Red",
            "Green",
            "Black"
          ],
          "ans": 0,
          "exp": "Câu đầu tiên: 'My school bag is blue and very neat.'"
        },
        {
          "q": "How many crayons are in the bag?",
          "opts": [
            "Five",
            "Two",
            "Seven",
            "Nine"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'I have a big ruler and five bright crayons.'"
        },
        {
          "q": "What pictures are in the reading book?",
          "opts": [
            "Stars and rockets",
            "Dogs and ducks",
            "Cars and buses",
            "Cakes and pies"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'My reading book has pictures of stars and rockets.'"
        }
      ]
    },
    {
      "id": "k_family",
      "ageGroup": "kids",
      "topic": "daily",
      "level": "4–7 tuổi",
      "icon": "🏡",
      "title": "Sunday with My Family",
      "text": "Sunday is a happy day at my house. My mom bakes a soft chocolate cake in the kitchen. My dad waters the red flowers in the yard. My baby brother plays with his toy train on the floor. At noon, we sit around the big table and eat lunch together.",
      "keyVocab": [
        {
          "w": "house",
          "vi": "ngôi nhà",
          "ic": "🏡",
          "pos": "Danh từ"
        },
        {
          "w": "cake",
          "vi": "bánh ngọt",
          "ic": "🎂",
          "pos": "Danh từ"
        },
        {
          "w": "kitchen",
          "vi": "nhà bếp",
          "ic": "🍳",
          "pos": "Danh từ"
        },
        {
          "w": "flower",
          "vi": "bông hoa",
          "ic": "🌸",
          "pos": "Danh từ"
        },
        {
          "w": "train",
          "vi": "tàu hỏa",
          "ic": "🚂",
          "pos": "Danh từ"
        },
        {
          "w": "table",
          "vi": "cái bàn",
          "ic": "🪑",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What does Mom bake in the kitchen?",
          "opts": [
            "A chocolate cake",
            "A cheese pizza",
            "A carrot soup",
            "A fish sandwich"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'My mom bakes a soft chocolate cake in the kitchen.'"
        },
        {
          "q": "What does Dad do in the yard?",
          "opts": [
            "Waters the red flowers",
            "Washes the car",
            "Reads a comic",
            "Paints the door"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'My dad waters the red flowers in the yard.'"
        },
        {
          "q": "What toy does the baby brother play with?",
          "opts": [
            "A toy train",
            "A kite",
            "A drum",
            "A robot"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'My baby brother plays with his toy train on the floor.'"
        }
      ]
    },
    {
      "id": "k_park",
      "ageGroup": "kids",
      "topic": "story",
      "level": "4–7 tuổi",
      "icon": "🪁",
      "title": "Flying a Kite in the Park",
      "text": "The sky is blue and the wind is cool today. Nam brings his bright orange kite to the green park. He runs fast across the soft grass. Up, up goes the kite into the white clouds! A little yellow bird flies near the kite and sings a sweet song. Nam laughs and waves his hand.",
      "keyVocab": [
        {
          "w": "sky",
          "vi": "bầu trời",
          "ic": "🌤️",
          "pos": "Danh từ"
        },
        {
          "w": "kite",
          "vi": "con diều",
          "ic": "🪁",
          "pos": "Danh từ"
        },
        {
          "w": "park",
          "vi": "công viên",
          "ic": "🏞️",
          "pos": "Danh từ"
        },
        {
          "w": "grass",
          "vi": "bãi cỏ",
          "ic": "🌿",
          "pos": "Danh từ"
        },
        {
          "w": "cloud",
          "vi": "đám mây",
          "ic": "☁️",
          "pos": "Danh từ"
        },
        {
          "w": "bird",
          "vi": "con chim",
          "ic": "🐦",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What color is Nam's kite?",
          "opts": [
            "Orange",
            "Purple",
            "Black",
            "Pink"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Nam brings his bright orange kite to the green park.'"
        },
        {
          "q": "Where does the kite go?",
          "opts": [
            "Up into the white clouds",
            "Into the river",
            "Under the table",
            "Behind the bus"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Up, up goes the kite into the white clouds!'"
        },
        {
          "q": "What does the yellow bird do?",
          "opts": [
            "Flies near the kite and sings",
            "Eats an apple",
            "Sleeps in a nest",
            "Swims in the pond"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'A little yellow bird flies near the kite and sings a sweet song.'"
        }
      ]
    },
    {
      "id": "j_goose",
      "ageGroup": "junior",
      "topic": "story",
      "level": "8–11 tuổi",
      "icon": "🦢",
      "title": "The Farmer and the Golden Goose",
      "text": "Once upon a time, a poor farmer and his wife lived in a small village. One morning, the farmer went to the nest of his favorite goose and found a shiny, heavy egg. When he took it to the market, he was amazed to learn it was pure gold! Every morning, the goose laid one golden egg, and the couple soon became very rich. However, greed began to grow in their hearts. Thinking the goose had a huge treasure inside its stomach, they cut it open to get all the gold all at once. Inside, it was just an ordinary goose. Because of their foolish greed, they lost both their goose and their daily golden eggs.",
      "keyVocab": [
        {
          "w": "farmer",
          "vi": "bác nông dân",
          "ic": "👨‍🌾",
          "pos": "Danh từ"
        },
        {
          "w": "village",
          "vi": "ngôi làng",
          "ic": "🏘️",
          "pos": "Danh từ"
        },
        {
          "w": "golden",
          "vi": "bằng vàng",
          "ic": "🥇",
          "pos": "Tính từ"
        },
        {
          "w": "market",
          "vi": "khu chợ",
          "ic": "🛒",
          "pos": "Danh từ"
        },
        {
          "w": "treasure",
          "vi": "kho báu",
          "ic": "💎",
          "pos": "Danh từ"
        },
        {
          "w": "greedy",
          "vi": "tham lam",
          "ic": "😠",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What did the farmer find in the goose's nest every morning?",
          "opts": [
            "One golden egg",
            "Two silver coins",
            "A shiny diamond ring",
            "A basket of apples"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Every morning, the goose laid one golden egg.'"
        },
        {
          "q": "Why did the couple cut the goose open?",
          "opts": [
            "They wanted all the gold at once",
            "The goose was sick",
            "They wanted to cook dinner",
            "Someone tricked them"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'they cut it open to get all the gold all at once.'"
        },
        {
          "q": "What happened because of their greed?",
          "opts": [
            "They lost both the goose and the daily eggs",
            "They found a huge treasure",
            "They moved to a palace",
            "They bought ten new geese"
          ],
          "ans": 0,
          "exp": "Câu cuối nêu: 'they lost both their goose and their daily golden eggs.'"
        }
      ]
    },
    {
      "id": "j_picnic",
      "ageGroup": "junior",
      "topic": "daily",
      "level": "8–11 tuổi",
      "icon": "🌸",
      "title": "A Picnic by the River Bank",
      "text": "In spring, the weather becomes warm and fair, making it the best season for outdoor fun. Last Sunday, Minh and his family packed a basket of fresh fruit, sandwiches, and cold juice. They drove to a quiet park and spread a blanket on the grassy bank of a clear river. While his parents took a relaxing break under a big tree, Minh watched colorful butterflies fly over the flowers and played catch with his little sister. Before going home, they made sure to pick up all their trash to keep the park clean.",
      "keyVocab": [
        {
          "w": "spring",
          "vi": "mùa xuân",
          "ic": "🌸",
          "pos": "Danh từ"
        },
        {
          "w": "weather",
          "vi": "thời tiết",
          "ic": "☀️",
          "pos": "Danh từ"
        },
        {
          "w": "sandwich",
          "vi": "bánh mì kẹp",
          "ic": "🥪",
          "pos": "Danh từ"
        },
        {
          "w": "blanket",
          "vi": "tấm chăn / thảm",
          "ic": "🧺",
          "pos": "Danh từ"
        },
        {
          "w": "butterfly",
          "vi": "con bướm",
          "ic": "🦋",
          "pos": "Danh từ"
        },
        {
          "w": "clean",
          "vi": "sạch sẽ",
          "ic": "✨",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Where did Minh's family spread their blanket?",
          "opts": [
            "On the grassy bank of a river",
            "Inside a tall museum",
            "Near a busy highway",
            "On a snowy mountain"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'spread a blanket on the grassy bank of a clear river.'"
        },
        {
          "q": "What did Minh do while his parents rested?",
          "opts": [
            "Watched butterflies and played catch",
            "Read a math book",
            "Swam across the river",
            "Went fishing with a boat"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Minh watched colorful butterflies... and played catch with his little sister.'"
        },
        {
          "q": "What did they do before going home?",
          "opts": [
            "Picked up all their trash",
            "Planted three trees",
            "Bought ice cream",
            "Fed the ducks"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'Before going home, they made sure to pick up all their trash.'"
        }
      ]
    },
    {
      "id": "j_hotel",
      "ageGroup": "junior",
      "topic": "travel",
      "level": "8–11 tuổi",
      "icon": "🏨",
      "title": "Welcome to Sunset Beach Hotel",
      "text": "Welcome to Sunset Beach Hotel! Check-in time starts at two o'clock in the afternoon, and check-out time is at noon. Free breakfast is served every morning from six-thirty to nine-thirty in the Ocean View Restaurant on the first floor. All guests can enjoy free Wi-Fi in their rooms and by the swimming pool. If you need extra towels or a taxi to the airport, please call the front desk at any time. We wish you a pleasant and relaxing stay!",
      "keyVocab": [
        {
          "w": "hotel",
          "vi": "khách sạn",
          "ic": "🏨",
          "pos": "Danh từ"
        },
        {
          "w": "breakfast",
          "vi": "bữa sáng",
          "ic": "🥞",
          "pos": "Danh từ"
        },
        {
          "w": "restaurant",
          "vi": "nhà hàng",
          "ic": "🍽️",
          "pos": "Danh từ"
        },
        {
          "w": "towel",
          "vi": "khăn tắm",
          "ic": "🛁",
          "pos": "Danh từ"
        },
        {
          "w": "airport",
          "vi": "sân bay",
          "ic": "✈️",
          "pos": "Danh từ"
        },
        {
          "w": "guest",
          "vi": "khách lưu trú",
          "ic": "🧳",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What time does check-in start?",
          "opts": [
            "At 2:00 PM",
            "At 12:00 noon",
            "At 6:30 AM",
            "At 9:30 AM"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Check-in time starts at two o'clock in the afternoon.'"
        },
        {
          "q": "Where is free breakfast served?",
          "opts": [
            "Ocean View Restaurant on the first floor",
            "Next to the swimming pool",
            "On the top roof",
            "At the airport counter"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'in the Ocean View Restaurant on the first floor.'"
        },
        {
          "q": "Who should guests call if they need extra towels?",
          "opts": [
            "The front desk",
            "The bus driver",
            "The swimming coach",
            "The tour guide"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'please call the front desk at any time.'"
        }
      ]
    },
    {
      "id": "j_cafe",
      "ageGroup": "junior",
      "topic": "daily",
      "level": "8–11 tuổi",
      "icon": "☕",
      "title": "Morning Brew Café Notice",
      "text": "Morning Brew Café is open Monday through Saturday from seven in the morning until eight at night. On Sundays, we open at eight and close early at five in the afternoon. Every Tuesday morning, customers who bring their own reusable cup receive a twenty percent discount on any hot drink. We also offer fresh sandwiches, fruit juice, and homemade cakes for lunch. Please tell our friendly staff if you have any food allergies.",
      "keyVocab": [
        {
          "w": "customer",
          "vi": "khách hàng",
          "ic": "🧑",
          "pos": "Danh từ"
        },
        {
          "w": "discount",
          "vi": "giảm giá",
          "ic": "🏷️",
          "pos": "Danh từ"
        },
        {
          "w": "juice",
          "vi": "nước ép",
          "ic": "🧃",
          "pos": "Danh từ"
        },
        {
          "w": "friendly",
          "vi": "thân thiện",
          "ic": "😊",
          "pos": "Tính từ"
        },
        {
          "w": "morning",
          "vi": "buổi sáng",
          "ic": "🌅",
          "pos": "Danh từ"
        },
        {
          "w": "lunch",
          "vi": "bữa trưa",
          "ic": "🍱",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What time does the café close on Sundays?",
          "opts": [
            "At 5:00 PM",
            "At 8:00 PM",
            "At 7:00 AM",
            "At noon"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'On Sundays, we open at eight and close early at five in the afternoon.'"
        },
        {
          "q": "How can customers get a 20% discount on Tuesday mornings?",
          "opts": [
            "Bring their own reusable cup",
            "Order three cakes",
            "Arrive after 5 PM",
            "Pay with coins"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'customers who bring their own reusable cup receive a twenty percent discount.'"
        },
        {
          "q": "What food is offered for lunch?",
          "opts": [
            "Sandwiches, fruit juice, and homemade cakes",
            "Pizza and noodles",
            "Steak and soup",
            "Burgers and fries"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'We also offer fresh sandwiches, fruit juice, and homemade cakes for lunch.'"
        }
      ]
    },
    {
      "id": "j_library",
      "ageGroup": "junior",
      "topic": "daily",
      "level": "8–11 tuổi",
      "icon": "📚",
      "title": "A Trip to the City Library",
      "text": "Every Saturday morning, Lan rides her bicycle to the City Library with her cousin. The library has thousands of exciting books about space, dinosaurs, and world history. Lan always brings her library card so she can borrow three storybooks to read at home. Inside the reading room, everyone speaks in a quiet whisper. Before leaving, Lan checks the return date on her receipt so she never returns a book late.",
      "keyVocab": [
        {
          "w": "library",
          "vi": "thư viện",
          "ic": "📚",
          "pos": "Danh từ"
        },
        {
          "w": "bicycle",
          "vi": "xe đạp",
          "ic": "🚲",
          "pos": "Danh từ"
        },
        {
          "w": "borrow",
          "vi": "mượn (sách)",
          "ic": "📖",
          "pos": "Động từ"
        },
        {
          "w": "quiet",
          "vi": "yên tĩnh",
          "ic": "🤫",
          "pos": "Tính từ"
        },
        {
          "w": "history",
          "vi": "lịch sử",
          "ic": "🏛️",
          "pos": "Danh từ"
        },
        {
          "w": "space",
          "vi": "vũ trụ",
          "ic": "🚀",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How does Lan travel to the City Library?",
          "opts": [
            "By bicycle",
            "By train",
            "By bus",
            "On foot"
          ],
          "ans": 0,
          "exp": "Câu đầu tiên: 'Lan rides her bicycle to the City Library.'"
        },
        {
          "q": "How many storybooks can Lan borrow?",
          "opts": [
            "Three",
            "One",
            "Five",
            "Ten"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'she can borrow three storybooks to read at home.'"
        },
        {
          "q": "Why does Lan check the return date?",
          "opts": [
            "So she never returns a book late",
            "To find her cousin's birthday",
            "To buy a new bicycle",
            "To join a music class"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'so she never returns a book late.'"
        }
      ]
    },
    {
      "id": "j_robot",
      "ageGroup": "junior",
      "topic": "science",
      "level": "8–11 tuổi",
      "icon": "🤖",
      "title": "Leo and His Helper Robot",
      "text": "Leo loves building clever machines in his science club at school. Last month, he built a small blue robot named Sparky using recycled plastic and tiny wires. Sparky can pick up fallen pencils, turn off desk lamps, and even carry a light water bottle. During the school science fair, all the teachers clapped loudly when Sparky waved hello. Leo hopes to design bigger robots to help clean the ocean in the future.",
      "keyVocab": [
        {
          "w": "robot",
          "vi": "người máy",
          "ic": "🤖",
          "pos": "Danh từ"
        },
        {
          "w": "science",
          "vi": "khoa học",
          "ic": "🔬",
          "pos": "Danh từ"
        },
        {
          "w": "machine",
          "vi": "cỗ máy",
          "ic": "⚙️",
          "pos": "Danh từ"
        },
        {
          "w": "plastic",
          "vi": "nhựa",
          "ic": "♻️",
          "pos": "Danh từ"
        },
        {
          "w": "ocean",
          "vi": "đại dương",
          "ic": "🌊",
          "pos": "Danh từ"
        },
        {
          "w": "clever",
          "vi": "thông minh",
          "ic": "💡",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What is the name of Leo's small blue robot?",
          "opts": [
            "Sparky",
            "Sunny",
            "Lucky",
            "Speedy"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'he built a small blue robot named Sparky.'"
        },
        {
          "q": "What can Sparky do?",
          "opts": [
            "Pick up pencils and turn off lamps",
            "Cook hot soup",
            "Fly an airplane",
            "Play the violin"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Sparky can pick up fallen pencils, turn off desk lamps, and carry a water bottle.'"
        },
        {
          "q": "What does Leo hope to build in the future?",
          "opts": [
            "Robots to help clean the ocean",
            "A fast racing car",
            "A giant treehouse",
            "A chocolate factory"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'Leo hopes to design bigger robots to help clean the ocean.'"
        }
      ]
    },
    {
      "id": "t_airport",
      "ageGroup": "teen",
      "topic": "travel",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "✈️",
      "title": "A Delay at the Airport",
      "text": "Ms. Linh arrived at the international airport two hours before her morning flight to Tokyo. She went straight to the counter to check in her luggage and get her boarding pass. Everything seemed right on schedule until an announcement came over the speaker. Due to heavy fog, her flight would take off ninety minutes late. Instead of getting upset, Ms. Linh decided to make good use of the extra time. She called her hotel to confirm her late arrival and booked a shuttle bus online. Then she sat near the gate, ordered a light breakfast, and reviewed her presentation notes.",
      "keyVocab": [
        {
          "w": "luggage",
          "vi": "hành lý",
          "ic": "🧳",
          "pos": "Danh từ"
        },
        {
          "w": "schedule",
          "vi": "lịch trình",
          "ic": "📅",
          "pos": "Danh từ"
        },
        {
          "w": "announce",
          "vi": "thông báo",
          "ic": "📢",
          "pos": "Động từ"
        },
        {
          "w": "confirm",
          "vi": "xác nhận",
          "ic": "✅",
          "pos": "Động từ"
        },
        {
          "w": "arrival",
          "vi": "sự đến nơi",
          "ic": "🛬",
          "pos": "Danh từ"
        },
        {
          "w": "departure",
          "vi": "sự khởi hành",
          "ic": "🛫",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Why was Ms. Linh's flight to Tokyo delayed?",
          "opts": [
            "Due to heavy fog",
            "Because of a broken counter",
            "Because she lost her passport",
            "Due to a bus strike"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Due to heavy fog, her flight would take off ninety minutes late.'"
        },
        {
          "q": "How late would the flight take off?",
          "opts": [
            "Ninety minutes late",
            "Thirty minutes late",
            "Three hours late",
            "Ten minutes late"
          ],
          "ans": 0,
          "exp": "Thông báo nói: 'take off ninety minutes late.'"
        },
        {
          "q": "What did Ms. Linh book online during her wait?",
          "opts": [
            "A shuttle bus",
            "A train ticket",
            "A concert seat",
            "A new suitcase"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'She called her hotel to confirm her late arrival and booked a shuttle bus online.'"
        }
      ]
    },
    {
      "id": "t_order",
      "ageGroup": "teen",
      "topic": "work",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "📦",
      "title": "Customer Service & Online Orders",
      "text": "GreenLeaf Store is famous for its reliable delivery service and fair prices. Last week, a customer ordered a blue jacket from their website, but the package arrived with the wrong size. She contacted the support department right away and attached a photo of her receipt. The manager apologized for the mistake and promised to send the right item free of charge. He also offered her a twenty percent discount coupon for her next purchase. The customer was very satisfied with how quickly they took care of the issue.",
      "keyVocab": [
        {
          "w": "delivery",
          "vi": "giao hàng",
          "ic": "🚚",
          "pos": "Danh từ"
        },
        {
          "w": "reliable",
          "vi": "đáng tin cậy",
          "ic": "🤝",
          "pos": "Tính từ"
        },
        {
          "w": "package",
          "vi": "kiện hàng",
          "ic": "📦",
          "pos": "Danh từ"
        },
        {
          "w": "receipt",
          "vi": "biên lai",
          "ic": "🧾",
          "pos": "Danh từ"
        },
        {
          "w": "purchase",
          "vi": "lần mua hàng",
          "ic": "🛍️",
          "pos": "Danh từ"
        },
        {
          "w": "apologize",
          "vi": "xin lỗi",
          "ic": "🙇",
          "pos": "Động từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What was wrong with the blue jacket the customer received?",
          "opts": [
            "It was the wrong size",
            "It was the wrong color",
            "It had a broken zipper",
            "It arrived a month late"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'the package arrived with the wrong size.'"
        },
        {
          "q": "What did the customer attach when contacting support?",
          "opts": [
            "A photo of her receipt",
            "A video of the delivery truck",
            "Her bank card",
            "Her home address map"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'attached a photo of her receipt.'"
        },
        {
          "q": "What extra gift did the manager offer her?",
          "opts": [
            "A 20% discount coupon",
            "A free umbrella",
            "Two extra jackets",
            "Free lunch"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'offered her a twenty percent discount coupon for her next purchase.'"
        }
      ]
    },
    {
      "id": "t_train",
      "ageGroup": "teen",
      "topic": "travel",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "🚆",
      "title": "Scenic Coastal Express Train",
      "text": "Travelers looking for a comfortable trip along the coast can now book seats on the Coastal Express Train. The train departs from Central Station every morning at eight-fifteen and arrives at Harbor City in three hours. Passengers can choose between standard seats and quiet business cabins with power outlets and free refreshments. Tickets purchased online at least five days in advance include a fifteen percent discount and one free piece of checked luggage.",
      "keyVocab": [
        {
          "w": "passenger",
          "vi": "hành khách",
          "ic": "🧍",
          "pos": "Danh từ"
        },
        {
          "w": "station",
          "vi": "nhà ga",
          "ic": "🚉",
          "pos": "Danh từ"
        },
        {
          "w": "comfortable",
          "vi": "thoải mái",
          "ic": "🛋️",
          "pos": "Tính từ"
        },
        {
          "w": "advance",
          "vi": "đặt trước",
          "ic": "📆",
          "pos": "Danh từ"
        },
        {
          "w": "cabin",
          "vi": "khoang tàu",
          "ic": "🚆",
          "pos": "Danh từ"
        },
        {
          "w": "harbor",
          "vi": "bến cảng",
          "ic": "⚓",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How long is the train journey to Harbor City?",
          "opts": [
            "Three hours",
            "One hour",
            "Five hours",
            "Eight hours"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'arrives at Harbor City in three hours.'"
        },
        {
          "q": "What is included in the quiet business cabins?",
          "opts": [
            "Power outlets and free refreshments",
            "A private sleeping bed",
            "Free museum tickets",
            "Bicycle rentals"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'quiet business cabins with power outlets and free refreshments.'"
        },
        {
          "q": "How can passengers receive a 15% discount?",
          "opts": [
            "Buy tickets online at least 5 days in advance",
            "Travel on Sunday evening",
            "Sit in the standard cabin",
            "Bring no luggage"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Tickets purchased online at least five days in advance include a fifteen percent discount.'"
        }
      ]
    },
    {
      "id": "t_sleep",
      "ageGroup": "teen",
      "topic": "science",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "🌙",
      "title": "Healthy Habits for Better Sleep",
      "text": "Doctors recommend that students and adults get seven to eight hours of quality sleep every night. Going to bed and waking up at the same time each day helps your body keep a natural rhythm. Researchers also found that bright blue light from phones and tablets can delay sleep if used right before bedtime. Instead of checking messages late at night, try reading a printed book or listening to calm music in a cool, quiet bedroom.",
      "keyVocab": [
        {
          "w": "healthy",
          "vi": "khỏe mạnh",
          "ic": "💪",
          "pos": "Tính từ"
        },
        {
          "w": "habit",
          "vi": "thói quen",
          "ic": "🔄",
          "pos": "Danh từ"
        },
        {
          "w": "research",
          "vi": "nghiên cứu",
          "ic": "🔍",
          "pos": "Danh từ"
        },
        {
          "w": "delay",
          "vi": "làm chậm trễ",
          "ic": "⏳",
          "pos": "Động từ"
        },
        {
          "w": "quality",
          "vi": "chất lượng",
          "ic": "⭐",
          "pos": "Danh từ"
        },
        {
          "w": "recommend",
          "vi": "khuyên dùng",
          "ic": "🩺",
          "pos": "Động từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How many hours of sleep do doctors recommend every night?",
          "opts": [
            "Seven to eight hours",
            "Four to five hours",
            "Ten to twelve hours",
            "Three to four hours"
          ],
          "ans": 0,
          "exp": "Câu đầu: 'get seven to eight hours of quality sleep every night.'"
        },
        {
          "q": "What can delay sleep if used right before bedtime?",
          "opts": [
            "Bright blue light from phones and tablets",
            "Reading a printed book",
            "Listening to calm music",
            "Sleeping in a cool room"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'bright blue light from phones and tablets can delay sleep.'"
        },
        {
          "q": "What helps the body keep a natural rhythm?",
          "opts": [
            "Going to bed and waking up at the same time",
            "Drinking sweet coffee at night",
            "Skipping breakfast",
            "Checking messages late"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Going to bed and waking up at the same time each day helps your body keep a natural rhythm.'"
        }
      ]
    },
    {
      "id": "t_recycle",
      "ageGroup": "teen",
      "topic": "science",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "♻️",
      "title": "Green School Recycling Campaign",
      "text": "Next Monday, our secondary school will launch a month-long recycling campaign to protect the local environment. Student volunteers will place separate bins for paper, plastic bottles, and aluminum cans in every hallway. Each class that collects more than twenty kilograms of recyclable materials will receive points toward the annual Eco-Champion Trophy. Furthermore, the science club will host a workshop showing how old notebooks can be turned into useful art supplies.",
      "keyVocab": [
        {
          "w": "recycle",
          "vi": "tái chế",
          "ic": "♻️",
          "pos": "Động từ"
        },
        {
          "w": "environment",
          "vi": "môi trường",
          "ic": "🌍",
          "pos": "Danh từ"
        },
        {
          "w": "volunteer",
          "vi": "tình nguyện viên",
          "ic": "🙋",
          "pos": "Danh từ"
        },
        {
          "w": "collect",
          "vi": "thu gom",
          "ic": "📥",
          "pos": "Động từ"
        },
        {
          "w": "material",
          "vi": "vật liệu",
          "ic": "🧱",
          "pos": "Danh từ"
        },
        {
          "w": "protect",
          "vi": "bảo vệ",
          "ic": "🛡️",
          "pos": "Động từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How long will the school recycling campaign last?",
          "opts": [
            "One month",
            "One week",
            "One day",
            "One year"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'launch a month-long recycling campaign.'"
        },
        {
          "q": "Where will the separate bins be placed?",
          "opts": [
            "In every hallway",
            "Only in the cafeteria",
            "Outside the city park",
            "In the principal's car"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'place separate bins... in every hallway.'"
        },
        {
          "q": "What will the science club show in its workshop?",
          "opts": [
            "How to turn old notebooks into art supplies",
            "How to fix broken laptops",
            "How to plant fruit trees",
            "How to paint classroom walls"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'showing how old notebooks can be turned into useful art supplies.'"
        }
      ]
    },
    {
      "id": "t_club",
      "ageGroup": "teen",
      "topic": "daily",
      "level": "12–15 tuổi • TOEIC 300–480",
      "icon": "🎤",
      "title": "Joining the English Debate Club",
      "text": "Are you interested in improving your public speaking and critical thinking skills? The English Debate Club meets every Thursday afternoon in Room 205 from four o'clock to five-thirty. Members practice expressing clear opinions on current topics such as renewable energy, online education, and healthy lifestyles. No previous experience is required because senior students will guide beginners step by step. Sign up at the student council desk before this Wednesday.",
      "keyVocab": [
        {
          "w": "opinion",
          "vi": "ý kiến",
          "ic": "💭",
          "pos": "Danh từ"
        },
        {
          "w": "improve",
          "vi": "cải thiện",
          "ic": "📈",
          "pos": "Động từ"
        },
        {
          "w": "beginner",
          "vi": "người mới bắt đầu",
          "ic": "🌱",
          "pos": "Danh từ"
        },
        {
          "w": "education",
          "vi": "giáo dục",
          "ic": "🎓",
          "pos": "Danh từ"
        },
        {
          "w": "topic",
          "vi": "chủ đề",
          "ic": "📋",
          "pos": "Danh từ"
        },
        {
          "w": "experience",
          "vi": "kinh nghiệm",
          "ic": "🏅",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "When does the English Debate Club meet?",
          "opts": [
            "Every Thursday afternoon",
            "Every Monday morning",
            "Every Saturday night",
            "Every Friday noon"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'meets every Thursday afternoon in Room 205.'"
        },
        {
          "q": "Do new members need previous debate experience?",
          "opts": [
            "No, senior students will guide beginners",
            "Yes, at least two years",
            "Yes, they must pass a written exam",
            "Only ninth-grade students can join"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'No previous experience is required because senior students will guide beginners.'"
        },
        {
          "q": "Where should students sign up?",
          "opts": [
            "At the student council desk",
            "At the school library",
            "In the gymnasium",
            "At the cafeteria"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'Sign up at the student council desk before this Wednesday.'"
        }
      ]
    },
    {
      "id": "a_office",
      "ageGroup": "adult",
      "topic": "work",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "💼",
      "title": "Managing a Busy Office Project",
      "text": "David was recently put in charge of a major software project at his company. During the first team meeting, he noticed that several colleagues were worried about the tight deadline. To figure out the best solution, David asked everyone to share their ideas and break the project into smaller weekly tasks. The company agreed to cover the cost of new testing equipment and online training courses. Whenever a problem came up, the team worked together instead of giving up. Because they paid close attention to quality and communicated clearly, they finished the project on time and received high praise from the client.",
      "keyVocab": [
        {
          "w": "colleague",
          "vi": "đồng nghiệp",
          "ic": "👥",
          "pos": "Danh từ"
        },
        {
          "w": "deadline",
          "vi": "hạn chót",
          "ic": "⏰",
          "pos": "Danh từ"
        },
        {
          "w": "solution",
          "vi": "giải pháp",
          "ic": "💡",
          "pos": "Danh từ"
        },
        {
          "w": "equipment",
          "vi": "trang thiết bị",
          "ic": "🛠️",
          "pos": "Danh từ"
        },
        {
          "w": "client",
          "vi": "khách hàng / đối tác",
          "ic": "🤝",
          "pos": "Danh từ"
        },
        {
          "w": "project",
          "vi": "dự án",
          "ic": "📊",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "What were David's colleagues worried about during the first meeting?",
          "opts": [
            "The tight deadline",
            "The office location",
            "The salary bonus",
            "The travel budget"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'several colleagues were worried about the tight deadline.'"
        },
        {
          "q": "What costs did the company agree to cover?",
          "opts": [
            "New testing equipment and online training",
            "Daily restaurant lunches",
            "Hotel rooms abroad",
            "New personal smartphones"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'agreed to cover the cost of new testing equipment and online training courses.'"
        },
        {
          "q": "How did David make the major project easier to manage?",
          "opts": [
            "By breaking it into smaller weekly tasks",
            "By canceling half of the features",
            "By hiring twenty contractors",
            "By moving the deadline by six months"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'break the project into smaller weekly tasks.'"
        }
      ]
    },
    {
      "id": "a_science",
      "ageGroup": "adult",
      "topic": "science",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "🔭",
      "title": "Why Team Communication Matters",
      "text": "Modern research shows that successful organizations do not run on talent alone; they depend heavily on clear communication. When departments share updates regularly, employees can spot potential delays early and avoid running out of important resources. According to a recent workplace survey, teams that hold brief weekly check-ins complete tasks thirty percent faster than those working alone. Furthermore, managers who listen to feedback and give fair credit build stronger trust across the entire company.",
      "keyVocab": [
        {
          "w": "organization",
          "vi": "tổ chức",
          "ic": "🏢",
          "pos": "Danh từ"
        },
        {
          "w": "department",
          "vi": "phòng ban",
          "ic": "🗂️",
          "pos": "Danh từ"
        },
        {
          "w": "resource",
          "vi": "nguồn lực",
          "ic": "🔋",
          "pos": "Danh từ"
        },
        {
          "w": "survey",
          "vi": "cuộc khảo sát",
          "ic": "📋",
          "pos": "Danh từ"
        },
        {
          "w": "feedback",
          "vi": "phản hồi",
          "ic": "💬",
          "pos": "Danh từ"
        },
        {
          "w": "employee",
          "vi": "nhân viên",
          "ic": "🧑‍💼",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "According to the survey, how much faster do teams with weekly check-ins finish tasks?",
          "opts": [
            "Thirty percent faster",
            "Ten percent faster",
            "Fifty percent faster",
            "Five percent faster"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'complete tasks thirty percent faster than those working alone.'"
        },
        {
          "q": "What is one benefit when departments share updates regularly?",
          "opts": [
            "Employees spot potential delays early",
            "Companies stop paying rent",
            "Managers work fewer days",
            "Surveys are no longer needed"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'employees can spot potential delays early.'"
        },
        {
          "q": "How do managers build stronger trust across the company?",
          "opts": [
            "By listening to feedback and giving fair credit",
            "By reducing meeting times to zero",
            "By working completely alone",
            "By changing office furniture"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'managers who listen to feedback and give fair credit build stronger trust.'"
        }
      ]
    },
    {
      "id": "a_training",
      "ageGroup": "adult",
      "topic": "work",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "💻",
      "title": "Staff Software Training Workshop",
      "text": "To all department members: Next Wednesday, our IT team will hold a practical training workshop on the new project scheduling software. The session will take place in Conference Room B from nine-thirty until noon. All employees who handle client orders or weekly reports are required to attend. Please fill out the online registration form before Friday afternoon so we can prepare enough laptops and training manuals. Light snacks and coffee will be provided during the break.",
      "keyVocab": [
        {
          "w": "workshop",
          "vi": "hội thảo thực hành",
          "ic": "💻",
          "pos": "Danh từ"
        },
        {
          "w": "conference",
          "vi": "hội nghị",
          "ic": "🎙️",
          "pos": "Danh từ"
        },
        {
          "w": "register",
          "vi": "đăng ký",
          "ic": "📝",
          "pos": "Động từ"
        },
        {
          "w": "manual",
          "vi": "sổ tay hướng dẫn",
          "ic": "📘",
          "pos": "Danh từ"
        },
        {
          "w": "software",
          "vi": "phần mềm",
          "ic": "🖥️",
          "pos": "Danh từ"
        },
        {
          "w": "require",
          "vi": "yêu cầu",
          "ic": "📌",
          "pos": "Động từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Where will the software training workshop take place?",
          "opts": [
            "Conference Room B",
            "The main lobby",
            "The cafeteria",
            "Room 101"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'The session will take place in Conference Room B.'"
        },
        {
          "q": "Who is required to attend the workshop?",
          "opts": [
            "Employees handling client orders or weekly reports",
            "Only newly hired interns",
            "External security guards",
            "All delivery drivers"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'All employees who handle client orders or weekly reports are required to attend.'"
        },
        {
          "q": "Why should staff register before Friday afternoon?",
          "opts": [
            "So the IT team can prepare enough laptops and manuals",
            "To get a free hotel room",
            "To enter a lucky draw",
            "To change the meeting date"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'so we can prepare enough laptops and training manuals.'"
        }
      ]
    },
    {
      "id": "a_port",
      "ageGroup": "adult",
      "topic": "work",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "🚢",
      "title": "Smart Terminal & Supply Chain Efficiency",
      "text": "To reduce truck waiting times at the container terminal, the operations department recently introduced an automated appointment system. Drivers now reserve specific arrival windows through a mobile application before heading to the gate. In addition, yard planners coordinate closely with crane operators to organize container blocks by departure schedule. Since the upgrade took place last quarter, average turnaround time has dropped by twenty-five percent while overall safety records have improved significantly.",
      "keyVocab": [
        {
          "w": "terminal",
          "vi": "bến cảng / nhà ga",
          "ic": "🚢",
          "pos": "Danh từ"
        },
        {
          "w": "container",
          "vi": "công-ten-nơ",
          "ic": "📦",
          "pos": "Danh từ"
        },
        {
          "w": "schedule",
          "vi": "lịch trình",
          "ic": "📅",
          "pos": "Danh từ"
        },
        {
          "w": "operator",
          "vi": "người vận hành",
          "ic": "🏗️",
          "pos": "Danh từ"
        },
        {
          "w": "safety",
          "vi": "an toàn",
          "ic": "🦺",
          "pos": "Danh từ"
        },
        {
          "w": "efficient",
          "vi": "hiệu quả",
          "ic": "⚡",
          "pos": "Tính từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "How do truck drivers reserve their arrival windows?",
          "opts": [
            "Through a mobile application",
            "By mailing a paper form",
            "By calling the shipping line",
            "At the city post office"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Drivers now reserve specific arrival windows through a mobile application.'"
        },
        {
          "q": "How are container blocks organized in the yard?",
          "opts": [
            "By departure schedule",
            "By container color",
            "By driver's name",
            "By truck weight"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'organize container blocks by departure schedule.'"
        },
        {
          "q": "By how much has average turnaround time dropped?",
          "opts": [
            "Twenty-five percent",
            "Ten percent",
            "Fifty percent",
            "Five percent"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'average turnaround time has dropped by twenty-five percent.'"
        }
      ]
    },
    {
      "id": "a_solar",
      "ageGroup": "adult",
      "topic": "science",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "☀️",
      "title": "Solar Energy in Modern Warehouses",
      "text": "Many logistics companies are installing rooftop solar panels on their distribution centers to lower electricity expenses and reduce carbon emissions. Although the initial equipment requires a substantial budget, government incentives and lower monthly utility bills help recover the investment within four years. Furthermore, excess power generated during sunny afternoons can be stored in industrial batteries to run cooling systems and automated sorting machines overnight.",
      "keyVocab": [
        {
          "w": "warehouse",
          "vi": "nhà kho",
          "ic": "🏭",
          "pos": "Danh từ"
        },
        {
          "w": "budget",
          "vi": "ngân sách",
          "ic": "💰",
          "pos": "Danh từ"
        },
        {
          "w": "expense",
          "vi": "chi phí",
          "ic": "💳",
          "pos": "Danh từ"
        },
        {
          "w": "emission",
          "vi": "khí thải",
          "ic": "🌿",
          "pos": "Danh từ"
        },
        {
          "w": "battery",
          "vi": "pin lưu trữ",
          "ic": "🔋",
          "pos": "Danh từ"
        },
        {
          "w": "investment",
          "vi": "khoản đầu tư",
          "ic": "📈",
          "pos": "Danh từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Why are logistics companies installing rooftop solar panels?",
          "opts": [
            "To lower electricity costs and reduce emissions",
            "To keep the roof cool in winter",
            "To attract tourists",
            "To replace warehouse staff"
          ],
          "ans": 0,
          "exp": "Câu đầu: 'to lower electricity expenses and reduce carbon emissions.'"
        },
        {
          "q": "Within how many years can companies recover the investment?",
          "opts": [
            "Within four years",
            "Within ten years",
            "Within six months",
            "Within twenty years"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'help recover the investment within four years.'"
        },
        {
          "q": "What is stored excess power used for overnight?",
          "opts": [
            "Cooling systems and automated sorting machines",
            "Charging delivery ships",
            "Heating office kitchens",
            "Lighting city streets"
          ],
          "ans": 0,
          "exp": "Câu cuối: 'to run cooling systems and automated sorting machines overnight.'"
        }
      ]
    },
    {
      "id": "a_trade",
      "ageGroup": "adult",
      "topic": "travel",
      "level": "16+ tuổi • TOEIC 480–650+",
      "icon": "🌐",
      "title": "International Trade Fair in Singapore",
      "text": "More than three hundred exporters from across Asia will gather in Singapore next month for the Annual Maritime and Trade Exhibition. Our sales delegation plans to set up a booth in Hall A to demonstrate our latest digital tracking platform. Because hotel rooms near the convention center fill up rapidly, the administration office has already confirmed reservations and flight schedules for all team members attending the four-day conference.",
      "keyVocab": [
        {
          "w": "exhibition",
          "vi": "triển lãm",
          "ic": "🏛️",
          "pos": "Danh từ"
        },
        {
          "w": "delegation",
          "vi": "đoàn công tác",
          "ic": "👔",
          "pos": "Danh từ"
        },
        {
          "w": "platform",
          "vi": "nền tảng số",
          "ic": "💻",
          "pos": "Danh từ"
        },
        {
          "w": "reservation",
          "vi": "đặt chỗ trước",
          "ic": "🛎️",
          "pos": "Danh từ"
        },
        {
          "w": "convention",
          "vi": "trung tâm hội nghị",
          "ic": "🏢",
          "pos": "Danh từ"
        },
        {
          "w": "confirm",
          "vi": "xác nhận",
          "ic": "✅",
          "pos": "Động từ"
        }
      ],
      "listeningQuestions": [
        {
          "q": "Where will the sales delegation set up their booth?",
          "opts": [
            "In Hall A",
            "In Hall C",
            "At the airport",
            "At the hotel lobby"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'plans to set up a booth in Hall A.'"
        },
        {
          "q": "How many days will the conference last?",
          "opts": [
            "Four days",
            "Two days",
            "Seven days",
            "Ten days"
          ],
          "ans": 0,
          "exp": "Câu cuối nói: 'attending the four-day conference.'"
        },
        {
          "q": "Why did the administration office confirm hotel rooms early?",
          "opts": [
            "Because rooms near the convention center fill up rapidly",
            "Because flights were canceled",
            "Because the exhibition moved to Tokyo",
            "Because the team grew to 300 people"
          ],
          "ans": 0,
          "exp": "Bài nghe nói: 'Because hotel rooms near the convention center fill up rapidly.'"
        }
      ]
    }
  ],
  "MCQ_BANK": [
    {
      "ageGroup": "kids",
      "topic": "animals",
      "part": "Từ vựng hình ảnh",
      "q": "🐶 Which animal says 'Woof, woof'?",
      "opts": [
        "Dog",
        "Cat",
        "Fish",
        "Duck"
      ],
      "ans": 0,
      "exp": "Con chó (Dog) sủa 'Woof, woof'."
    },
    {
      "ageGroup": "kids",
      "topic": "colors",
      "part": "Màu sắc",
      "q": "☀️ What color is the bright sun?",
      "opts": [
        "Yellow",
        "Blue",
        "Black",
        "Purple"
      ],
      "ans": 0,
      "exp": "Mặt trời màu vàng (Yellow)."
    },
    {
      "ageGroup": "kids",
      "topic": "food",
      "part": "Nghe & Chọn",
      "audio": "I like to eat a sweet red apple.",
      "q": "🎧 Nghe câu và chọn loại trái cây bé thích:",
      "opts": [
        "Apple 🍎",
        "Banana 🍌",
        "Lemon 🍋",
        "Carrot 🥕"
      ],
      "ans": 0,
      "exp": "Câu nghe được là: 'I like to eat a sweet red apple.' (quả táo)."
    },
    {
      "ageGroup": "kids",
      "topic": "daily",
      "part": "Ngữ pháp cơ bản",
      "q": "I ______ two big eyes and one small nose.",
      "opts": [
        "have",
        "is",
        "am",
        "are"
      ],
      "ans": 0,
      "exp": "Chủ ngữ 'I' đi với động từ 'have' (Tôi có)."
    },
    {
      "ageGroup": "kids",
      "topic": "numbers",
      "part": "Số đếm",
      "q": "Count the stars: ⭐ ⭐ ⭐ ⭐ ⭐. How many stars?",
      "opts": [
        "Five",
        "Three",
        "Seven",
        "Two"
      ],
      "ans": 0,
      "exp": "Có 5 ngôi sao -> Five."
    },
    {
      "ageGroup": "kids",
      "topic": "daily",
      "part": "Nghe phản xạ",
      "audio": "How old are you today?",
      "q": "🎧 Nghe câu hỏi và chọn câu trả lời đúng:",
      "opts": [
        "I am six years old.",
        "It is a blue ball.",
        "My cat is white."
      ],
      "ans": 0,
      "exp": "'How old are you?' hỏi tuổi -> trả lời 'I am six years old.'"
    },
    {
      "ageGroup": "kids",
      "topic": "clothes",
      "part": "Từ vựng",
      "q": "👟 We wear ______ on our feet.",
      "opts": [
        "shoes",
        "hats",
        "glasses",
        "gloves"
      ],
      "ans": 0,
      "exp": "Chúng ta đi giày (shoes) ở chân."
    },
    {
      "ageGroup": "kids",
      "topic": "animals",
      "part": "Đọc hiểu ngắn",
      "passage": "Ben has a green frog. The frog can jump very high near the pond.",
      "q": "What can Ben's frog do?",
      "opts": [
        "Jump very high",
        "Fly in the sky",
        "Drive a bus",
        "Bake a cake"
      ],
      "ans": 0,
      "exp": "Đoạn văn nói: 'The frog can jump very high.'"
    },
    {
      "ageGroup": "junior",
      "topic": "story",
      "part": "Thì quá khứ đơn",
      "q": "Every morning, the farmer went to the nest and ______ a shiny golden egg.",
      "opts": [
        "found",
        "find",
        "finding",
        "finds"
      ],
      "ans": 0,
      "exp": "Câu kể chuyện quá khứ ('went') -> động từ quá khứ của 'find' là 'found'."
    },
    {
      "ageGroup": "junior",
      "topic": "daily",
      "part": "Cụm động từ",
      "q": "Please ______ your shoes before entering the clean room.",
      "opts": [
        "take off",
        "take place",
        "give up",
        "look after"
      ],
      "ans": 0,
      "exp": "'Take off' = cởi bỏ (giày, mũ, áo khoác)."
    },
    {
      "ageGroup": "junior",
      "topic": "travel",
      "part": "Nghe phản xạ",
      "audio": "Where can I buy a train ticket to the city center?",
      "q": "🎧 Nghe câu hỏi và chọn câu trả lời phù hợp nhất:",
      "opts": [
        "At the counter next to the main gate.",
        "Yes, the train is very fast.",
        "Yesterday morning at eight."
      ],
      "ans": 0,
      "exp": "Câu hỏi 'Where' (Ở đâu) -> trả lời địa điểm 'At the counter...'."
    },
    {
      "ageGroup": "junior",
      "topic": "daily",
      "part": "Từ đa nghĩa",
      "q": "We had a lovely picnic on the grassy ______ of the river.",
      "opts": [
        "bank",
        "desk",
        "clock",
        "shop"
      ],
      "ans": 0,
      "exp": "Trong ngữ cảnh ven sông ('of the river'), 'bank' nghĩa là bờ sông."
    },
    {
      "ageGroup": "junior",
      "topic": "daily",
      "part": "Giới từ thời gian",
      "q": "Our school library opens ______ 8:00 AM every Saturday.",
      "opts": [
        "at",
        "on",
        "in",
        "by"
      ],
      "ans": 0,
      "exp": "Trước giờ cụ thể (8:00 AM) luôn dùng giới từ 'at'."
    },
    {
      "ageGroup": "junior",
      "topic": "daily",
      "part": "Đọc hiểu Thông báo",
      "passage": "Notice: The City Library will be closed this Sunday for floor cleaning. All borrowed books can be returned on Monday without any late fee.",
      "q": "Why is the library closed this Sunday?",
      "opts": [
        "For floor cleaning",
        "For a national holiday",
        "To buy new buses",
        "For a sports match"
      ],
      "ans": 0,
      "exp": "Thông báo ghi: 'closed this Sunday for floor cleaning.'"
    },
    {
      "ageGroup": "junior",
      "topic": "daily",
      "part": "Cụm động từ",
      "q": "My older sister helps ______ our baby brother when Mom is cooking.",
      "opts": [
        "look after",
        "put off",
        "turn down",
        "fill out"
      ],
      "ans": 0,
      "exp": "'Look after' = chăm sóc, trông nom."
    },
    {
      "ageGroup": "junior",
      "topic": "science",
      "part": "Nghe phản xạ",
      "audio": "When does the science club meet?",
      "q": "🎧 Nghe câu hỏi và chọn đáp án đúng:",
      "opts": [
        "On Friday afternoon at four.",
        "In the blue backpack.",
        "Ten pencils and a ruler."
      ],
      "ans": 0,
      "exp": "Câu hỏi 'When' (Khi nào) -> trả lời thời gian 'On Friday afternoon at four.'"
    },
    {
      "ageGroup": "teen",
      "topic": "travel",
      "part": "Part 5 • Cụm động từ",
      "q": "Passengers should ______ at the airport at least two hours before departure.",
      "opts": [
        "check in",
        "give up",
        "run out",
        "turn down"
      ],
      "ans": 0,
      "exp": "'Check in' tại sân bay nghĩa là làm thủ tục lên máy bay."
    },
    {
      "ageGroup": "teen",
      "topic": "travel",
      "part": "Part 5 • Từ đa nghĩa",
      "q": "The hotel will not ______ guests for using the swimming pool.",
      "opts": [
        "charge",
        "change",
        "choose",
        "check"
      ],
      "ans": 0,
      "exp": "'Charge' trong ngữ cảnh dịch vụ nghĩa là tính phí, thu tiền."
    },
    {
      "ageGroup": "teen",
      "topic": "daily",
      "part": "Part 5 • Phân biệt cụm từ",
      "q": "Although traffic was heavy, we arrived at the station just ______ to catch the train.",
      "opts": [
        "in time",
        "on time",
        "at time",
        "by time"
      ],
      "ans": 0,
      "exp": "'In time' = vừa kịp lúc (trước khi tàu rời bến)."
    },
    {
      "ageGroup": "teen",
      "topic": "work",
      "part": "Part 2 • Nghe phản xạ",
      "audio": "Who is in charge of organizing the school recycling campaign?",
      "q": "🎧 Nghe câu hỏi và chọn câu trả lời phù hợp nhất:",
      "opts": [
        "Ms. Mai from the science club.",
        "Next Friday at Green Park.",
        "About fifty bottles."
      ],
      "ans": 0,
      "exp": "Câu hỏi 'Who is in charge of...' hỏi ai là người phụ trách."
    },
    {
      "ageGroup": "teen",
      "topic": "work",
      "part": "Part 6 • Điền khuyết",
      "passage": "Dear Customers, Thank you for your recent online ______. Your package has been shipped and will arrive within three days.",
      "q": "Chọn từ phù hợp nhất điền vào chỗ trống:",
      "opts": [
        "order",
        "match",
        "spring",
        "fair"
      ],
      "ans": 0,
      "exp": "'Online order' = đơn đặt hàng trực tuyến."
    },
    {
      "ageGroup": "teen",
      "topic": "daily",
      "part": "Part 5 • Cụm động từ",
      "q": "We need to ______ a good solution before the science fair tomorrow.",
      "opts": [
        "figure out",
        "take off",
        "put off",
        "pick up"
      ],
      "ans": 0,
      "exp": "'Figure out a solution' = tìm ra giải pháp."
    },
    {
      "ageGroup": "teen",
      "topic": "travel",
      "part": "Part 5 • Từ vựng du lịch",
      "q": "Tickets booked at least five days in ______ receive a 15% discount.",
      "opts": [
        "advance",
        "delay",
        "receipt",
        "season"
      ],
      "ans": 0,
      "exp": "'In advance' = đặt trước (thời hạn)."
    },
    {
      "ageGroup": "teen",
      "topic": "science",
      "part": "Part 7 • Đọc hiểu",
      "passage": "Researchers found that bright blue light from phones can delay sleep. Try reading a printed book or listening to calm music before bedtime.",
      "q": "What is recommended before bedtime?",
      "opts": [
        "Reading a printed book",
        "Checking phone messages",
        "Drinking hot coffee",
        "Watching action movies"
      ],
      "ans": 0,
      "exp": "Đoạn văn khuyên: 'try reading a printed book or listening to calm music.'"
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Từ đa nghĩa văn cảnh",
      "q": "The company agreed to ______ all travel and hotel expenses for the conference.",
      "opts": [
        "cover",
        "open",
        "fold",
        "carry"
      ],
      "ans": 0,
      "exp": "'Cover expenses' là collocation chuẩn TOEIC 600+ nghĩa là chi trả chi phí."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Ngữ pháp Email",
      "q": "We look forward to ______ your feedback on the new product proposal.",
      "opts": [
        "receiving",
        "receive",
        "received",
        "receives"
      ],
      "ans": 0,
      "exp": "Cấu trúc 'look forward to + V-ing' (mong đợi điều gì)."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Cụm động từ",
      "q": "Due to heavy fog, the outdoor maritime event has been ______ until next Saturday.",
      "opts": [
        "put off",
        "carried out",
        "set up",
        "taken off"
      ],
      "ans": 0,
      "exp": "'Put off' = trì hoãn, dời lịch (= postpone)."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 2 • Nghe phản xạ",
      "audio": "Could you let me know whether the solar panels have been installed yet?",
      "q": "🎧 Nghe câu hỏi và chọn câu trả lời phù hợp nhất:",
      "opts": [
        "The technicians finished the installation yesterday afternoon.",
        "On the warehouse roof.",
        "Yes, the budget is high."
      ],
      "ans": 0,
      "exp": "Câu hỏi xác nhận tiến độ lắp đặt -> trả lời đã hoàn thành chiều qua."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Liên từ",
      "q": "______ the shipment arrived slightly late, all items were in perfect condition.",
      "opts": [
        "Although",
        "Because of",
        "Due to",
        "Therefore"
      ],
      "ans": 0,
      "exp": "'Although' + Mệnh đề (S + V) dùng nối hai vế tương phản ('Mặc dù')."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Từ loại (Word Form)",
      "q": "Terminal safety is our highest ______ when scheduling vessel operations.",
      "opts": [
        "priority",
        "prioritize",
        "prior",
        "priorly"
      ],
      "ans": 0,
      "exp": "Sau tính từ so sánh nhất 'our highest' cần một danh từ -> 'priority' (sự ưu tiên)."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 5 • Rút gọn mệnh đề",
      "q": "All delegates ______ the international trade fair must confirm flight details by Monday.",
      "opts": [
        "attending",
        "attended",
        "attend",
        "attendance"
      ],
      "ans": 0,
      "exp": "Rút gọn mệnh đề quan hệ chủ động ('who are attending') dùng V-ing 'attending'."
    },
    {
      "ageGroup": "adult",
      "topic": "work",
      "part": "Part 7 • Đọc hiểu Logistics",
      "passage": "To reduce truck waiting times at the container terminal, the operations department introduced an automated appointment system. Drivers reserve arrival windows via a mobile app, cutting average turnaround time by 25%.",
      "q": "What result did the automated appointment system achieve?",
      "opts": [
        "It cut average truck turnaround time by 25%.",
        "It doubled the size of the gate.",
        "It replaced all crane operators.",
        "It removed the need for mobile apps."
      ],
      "ans": 0,
      "exp": "Đoạn văn nêu rõ: 'cutting average turnaround time by 25%'."
    }
  ],
  "ESSAY_BANK": [
    {
      "ageGroup": "kids",
      "type": "fill",
      "part": "Tự luận • Điền từ",
      "q": "Hoàn thành câu với từ tiếng Anh đúng: 'I have a small white ______. (con mèo 🐱)'",
      "placeholder": "Gõ 1 từ tiếng Anh...",
      "answers": [
        "cat"
      ],
      "exp": "Con mèo trong tiếng Anh là 'cat'."
    },
    {
      "ageGroup": "kids",
      "type": "reorder",
      "part": "Tự luận • Xếp câu",
      "q": "Sắp xếp các từ sau thành câu đúng: [ like / I / apples / red ]",
      "placeholder": "Gõ lại câu hoàn chỉnh...",
      "answers": [
        "I like red apples",
        "I like red apples."
      ],
      "exp": "Thứ tự đúng: Chủ ngữ (I) + động từ (like) + tính từ (red) + danh từ (apples) -> 'I like red apples.'"
    },
    {
      "ageGroup": "kids",
      "type": "fill",
      "part": "Tự luận • Động từ to-be",
      "q": "Điền 'is' hoặc 'am' vào chỗ trống: 'My name ______ Mimi.'",
      "placeholder": "is hoặc am...",
      "answers": [
        "is"
      ],
      "exp": "'My name' là số ít nên đi với 'is' -> 'My name is Mimi.'"
    },
    {
      "ageGroup": "kids",
      "type": "translate",
      "part": "Tự luận • Viết cụm từ",
      "q": "Viết bằng tiếng Anh cụm từ: 'một quả bóng màu đỏ' (gợi ý: a ... ball)",
      "placeholder": "a ... ball",
      "answers": [
        "a red ball",
        "one red ball"
      ],
      "exp": "Tính từ màu sắc đứng trước danh từ: 'a red ball'."
    },
    {
      "ageGroup": "kids",
      "type": "reorder",
      "part": "Tự luận • Xếp câu",
      "q": "Sắp xếp thành câu hoàn chỉnh: [ is / sky / The / blue ]",
      "placeholder": "Gõ câu đúng...",
      "answers": [
        "The sky is blue",
        "The sky is blue."
      ],
      "exp": "Câu đúng: 'The sky is blue.' (Bầu trời màu xanh)."
    },
    {
      "ageGroup": "junior",
      "type": "fill",
      "part": "Tự luận • Chia động từ",
      "q": "Chia động từ trong ngoặc ở thì quá khứ đơn: 'Last Sunday, Minh (go) ______ to the park with his family.'",
      "placeholder": "Quá khứ của go...",
      "answers": [
        "went"
      ],
      "exp": "Động từ bất quy tắc ở quá khứ đơn của 'go' là 'went'."
    },
    {
      "ageGroup": "junior",
      "type": "reorder",
      "part": "Tự luận • Sắp xếp câu",
      "q": "Sắp xếp các từ thành câu hoàn chỉnh: [ breakfast / served / Free / is / morning / every ]",
      "placeholder": "Gõ câu hoàn chỉnh...",
      "answers": [
        "Free breakfast is served every morning",
        "Free breakfast is served every morning."
      ],
      "exp": "Câu bị động cơ bản: 'Free breakfast is served every morning.'"
    },
    {
      "ageGroup": "junior",
      "type": "fill",
      "part": "Tự luận • Cụm động từ",
      "q": "Điền cụm động từ có nghĩa 'nhặt lên': 'Please ______ ______ all your trash before going home.'",
      "placeholder": "Gõ 2 từ tiếng Anh...",
      "answers": [
        "pick up"
      ],
      "exp": "'Pick up' có nghĩa là nhặt lên, dọn gọn."
    },
    {
      "ageGroup": "junior",
      "type": "rewrite",
      "part": "Tự luận • Viết câu trả lời",
      "q": "Hoàn thành câu: 'My little sister loves to read books at the ______. (thư viện 📚)'",
      "placeholder": "Gõ từ tiếng Anh...",
      "answers": [
        "library"
      ],
      "exp": "Thư viện trong tiếng Anh là 'library'."
    },
    {
      "ageGroup": "junior",
      "type": "translate",
      "part": "Tự luận • Dịch câu ngắn",
      "q": "Dịch sang tiếng Anh: 'Mùa xuân thời tiết ấm áp.' (Gợi ý: In spring, the weather is ...)",
      "placeholder": "In spring, ...",
      "answers": [
        "In spring, the weather is warm",
        "In spring the weather is warm",
        "The weather is warm in spring"
      ],
      "exp": "Câu đúng: 'In spring, the weather is warm.'"
    },
    {
      "ageGroup": "teen",
      "type": "fill",
      "part": "Tự luận • Chia dạng từ",
      "q": "Chia dạng đúng của động từ trong ngoặc: 'She decided (book) ______ a shuttle bus online.'",
      "placeholder": "Dạng đúng của book...",
      "answers": [
        "to book"
      ],
      "exp": "Cấu trúc 'decide + to V' (quyết định làm gì) -> 'to book'."
    },
    {
      "ageGroup": "teen",
      "type": "rewrite",
      "part": "Tự luận • Viết lại câu đồng nghĩa",
      "q": "Viết lại câu dùng 'Due to': 'Because the fog was heavy, the flight was delayed.' -> '______ heavy fog, the flight was delayed.'",
      "placeholder": "Điền 2 từ đầu câu...",
      "answers": [
        "Due to",
        "Because of"
      ],
      "exp": "'Due to + Cụm danh từ' dùng để chỉ nguyên nhân (= Because of)."
    },
    {
      "ageGroup": "teen",
      "type": "reorder",
      "part": "Tự luận • Sắp xếp câu",
      "q": "Sắp xếp thành câu đúng: [ should / check in / two hours / Passengers / early ]",
      "placeholder": "Gõ câu hoàn chỉnh...",
      "answers": [
        "Passengers should check in two hours early",
        "Passengers should check in two hours early."
      ],
      "exp": "Câu đúng: 'Passengers should check in two hours early.'"
    },
    {
      "ageGroup": "teen",
      "type": "fill",
      "part": "Tự luận • Cụm từ cố định",
      "q": "Điền 3 từ mang nghĩa 'hoàn toàn miễn phí': 'The store promised to send the right jacket ______ ______ ______.'",
      "placeholder": "Gõ 3 từ tiếng Anh...",
      "answers": [
        "free of charge"
      ],
      "exp": "'Free of charge' = hoàn toàn miễn phí."
    },
    {
      "ageGroup": "teen",
      "type": "fill",
      "part": "Tự luận • Từ loại",
      "q": "Điền dạng tính từ của 'rely' (đáng tin cậy): 'GreenLeaf Store is famous for its ______ delivery service.'",
      "placeholder": "Tính từ của rely...",
      "answers": [
        "reliable"
      ],
      "exp": "Tính từ đứng trước danh từ 'delivery service' là 'reliable' (đáng tin cậy)."
    },
    {
      "ageGroup": "adult",
      "type": "fill",
      "part": "Tự luận • Ngữ pháp TOEIC",
      "q": "Chia dạng đúng của động từ: 'We look forward to (receive) ______ your proposal by Friday.'",
      "placeholder": "Dạng đúng của receive...",
      "answers": [
        "receiving"
      ],
      "exp": "Cấu trúc chuẩn trong email thương mại: 'look forward to + V-ing' -> 'receiving'."
    },
    {
      "ageGroup": "adult",
      "type": "rewrite",
      "part": "Tự luận • Đồng nghĩa TOEIC",
      "q": "Thay động từ 'postponed' bằng cụm động từ 2 từ đồng nghĩa: 'The outdoor conference was ______ ______ until next week.'",
      "placeholder": "Gõ 2 từ tiếng Anh...",
      "answers": [
        "put off"
      ],
      "exp": "'Put off' = 'postpone' (trì hoãn, dời lịch)."
    },
    {
      "ageGroup": "adult",
      "type": "fill",
      "part": "Tự luận • Cụm giới từ",
      "q": "Điền cụm từ mang nghĩa 'phụ trách': 'David was put ______ ______ ______ the software project.'",
      "placeholder": "Gõ 3 từ tiếng Anh...",
      "answers": [
        "in charge of"
      ],
      "exp": "'Be in charge of' = chịu trách nhiệm, phụ trách."
    },
    {
      "ageGroup": "adult",
      "type": "rewrite",
      "part": "Tự luận • Viết lại câu bị động",
      "q": "Hoàn thành câu bị động: 'The company will cover all travel costs.' -> 'All travel costs will ______ ______ by the company.'",
      "placeholder": "Gõ 2 từ tiếng Anh...",
      "answers": [
        "be covered"
      ],
      "exp": "Bị động thì tương lai đơn: 'will + be + V3/ed' -> 'be covered'."
    },
    {
      "ageGroup": "adult",
      "type": "fill",
      "part": "Tự luận • Từ loại nâng cao",
      "q": "Điền dạng danh từ của 'efficient' (hiệu suất/hiệu quả): 'The automated gate system greatly improved terminal ______.'",
      "placeholder": "Danh từ của efficient...",
      "answers": [
        "efficiency"
      ],
      "exp": "Sau danh từ 'terminal' tạo cụm danh từ 'terminal efficiency' (hiệu suất khai thác cảng)."
    }
  ],
  "GAME_TOPICS": [
    {
      "id": "animals",
      "icon": "🐇",
      "name": "Animals",
      "vi": "Động vật",
      "color": "#f97316",
      "words": [
        {
          "w": "cat",
          "vi": "con mèo",
          "ic": "🐱",
          "minAge": 4,
          "maxAge": 11
        },
        {
          "w": "dog",
          "vi": "con chó",
          "ic": "🐶",
          "minAge": 4,
          "maxAge": 11
        },
        {
          "w": "rabbit",
          "vi": "con thỏ",
          "ic": "🐇",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "duck",
          "vi": "con vịt",
          "ic": "🦆",
          "minAge": 4,
          "maxAge": 11
        },
        {
          "w": "lion",
          "vi": "sư tử",
          "ic": "🦁",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "frog",
          "vi": "con ếch",
          "ic": "🐸",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "panda",
          "vi": "gấu trúc",
          "ic": "🐼",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "monkey",
          "vi": "con khỉ",
          "ic": "🐒",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "turtle",
          "vi": "con rùa",
          "ic": "🐢",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "penguin",
          "vi": "chim cánh cụt",
          "ic": "🐧",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "dolphin",
          "vi": "cá heo",
          "ic": "🐬",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "crocodile",
          "vi": "cá sấu",
          "ic": "🐊",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "elephant",
          "vi": "con voi",
          "ic": "🐘",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "kangaroo",
          "vi": "chuột túi",
          "ic": "🦘",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "squirrel",
          "vi": "con sóc",
          "ic": "🐿️",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "wildlife",
          "vi": "động vật hoang dã",
          "ic": "🦌",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "fruits",
      "icon": "🍒",
      "name": "Fruits & Veggies",
      "vi": "Trái cây & Rau",
      "color": "#ef4444",
      "words": [
        {
          "w": "apple",
          "vi": "quả táo",
          "ic": "🍎",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "banana",
          "vi": "quả chuối",
          "ic": "🍌",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "orange",
          "vi": "quả cam",
          "ic": "🍊",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "grape",
          "vi": "quả nho",
          "ic": "🍇",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "cherries",
          "vi": "quả anh đào",
          "ic": "🍒",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "carrot",
          "vi": "củ cà rốt",
          "ic": "🥕",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "lemon",
          "vi": "quả chanh",
          "ic": "🍋",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "tomato",
          "vi": "cà chua",
          "ic": "🍅",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "eggplant",
          "vi": "cà tím",
          "ic": "🍆",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "pineapple",
          "vi": "quả dứa",
          "ic": "🍍",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "strawberry",
          "vi": "dâu tây",
          "ic": "🍓",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "broccoli",
          "vi": "bông cải xanh",
          "ic": "🥦",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "avocado",
          "vi": "quả bơ",
          "ic": "🥑",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "harvest",
          "vi": "vụ mùa thu hoạch",
          "ic": "🌾",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "food",
      "icon": "🍔",
      "name": "Food & Drinks",
      "vi": "Đồ ăn & Uống",
      "color": "#f59e0b",
      "words": [
        {
          "w": "cake",
          "vi": "bánh ngọt",
          "ic": "🎂",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "milk",
          "vi": "sữa",
          "ic": "🥛",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "bread",
          "vi": "bánh mì",
          "ic": "🍞",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "pizza",
          "vi": "bánh pizza",
          "ic": "🍕",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "burger",
          "vi": "bánh mì kẹp thịt",
          "ic": "🍔",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "donuts",
          "vi": "bánh vòng ngọt",
          "ic": "🍩",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "cheese",
          "vi": "phô mai",
          "ic": "🧀",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "noodles",
          "vi": "mì sợi",
          "ic": "🍜",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "sandwich",
          "vi": "bánh mì kẹp",
          "ic": "🥪",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "beverage",
          "vi": "đồ uống",
          "ic": "🥤",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "appetite",
          "vi": "sự ngon miệng",
          "ic": "🍽️",
          "minAge": 13,
          "maxAge": 99
        },
        {
          "w": "ingredient",
          "vi": "nguyên liệu nấu ăn",
          "ic": "🥗",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "clothes",
      "icon": "👕",
      "name": "Clothes",
      "vi": "Trang phục",
      "color": "#3b82f6",
      "words": [
        {
          "w": "hat",
          "vi": "cái mũ",
          "ic": "🎩",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "shirt",
          "vi": "áo sơ mi",
          "ic": "👕",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "shoes",
          "vi": "đôi giày",
          "ic": "👟",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "socks",
          "vi": "đôi tất",
          "ic": "🧦",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "dress",
          "vi": "váy đầm",
          "ic": "👗",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "boots",
          "vi": "đôi ủng",
          "ic": "🥾",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "jacket",
          "vi": "áo khoác",
          "ic": "🧥",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "scarf",
          "vi": "khăn quàng cổ",
          "ic": "🧣",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "gloves",
          "vi": "găng tay",
          "ic": "🧤",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "uniform",
          "vi": "đồng phục",
          "ic": "🥋",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "sweater",
          "vi": "áo len",
          "ic": "🧶",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "wardrobe",
          "vi": "tủ quần áo",
          "ic": "👔",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "home",
      "icon": "🛋️",
      "name": "Home & Room",
      "vi": "Ngôi nhà",
      "color": "#ec4899",
      "words": [
        {
          "w": "bed",
          "vi": "cái giường",
          "ic": "🛏️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "door",
          "vi": "cánh cửa",
          "ic": "🚪",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "chair",
          "vi": "cái ghế",
          "ic": "🪑",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "sofa",
          "vi": "ghế sô-pha",
          "ic": "🛋️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "lamp",
          "vi": "đèn ngủ",
          "ic": "💡",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "window",
          "vi": "cửa sổ",
          "ic": "🪟",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "mirror",
          "vi": "cái gương",
          "ic": "🪞",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "pillow",
          "vi": "cái gối",
          "ic": "🛌",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "blanket",
          "vi": "tấm chăn",
          "ic": "🧺",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "curtain",
          "vi": "rèm cửa",
          "ic": "🪟",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "balcony",
          "vi": "ban công",
          "ic": "🏡",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "furniture",
          "vi": "đồ nội thất",
          "ic": "🪑",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "kitchen",
      "icon": "🍳",
      "name": "Kitchen",
      "vi": "Nhà bếp",
      "color": "#06b6d4",
      "words": [
        {
          "w": "cup",
          "vi": "cái cốc",
          "ic": "☕",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "bowl",
          "vi": "cái bát",
          "ic": "🥣",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "spoon",
          "vi": "cái thìa",
          "ic": "🥄",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "fork",
          "vi": "cái nĩa",
          "ic": "🍴",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "plate",
          "vi": "cái đĩa",
          "ic": "🍽️",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "knife",
          "vi": "con dao",
          "ic": "🔪",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "kettle",
          "vi": "ấm đun nước",
          "ic": "🫖",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "fridge",
          "vi": "tủ lạnh",
          "ic": "🧊",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "oven",
          "vi": "lò nướng",
          "ic": "🔥",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "blender",
          "vi": "máy xay sinh tố",
          "ic": "🥤",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "recipe",
          "vi": "công thức nấu ăn",
          "ic": "📖",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "utensil",
          "vi": "dụng cụ bếp",
          "ic": "🍳",
          "minAge": 14,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "jobs",
      "icon": "👮",
      "name": "Jobs",
      "vi": "Nghề nghiệp",
      "color": "#6366f1",
      "words": [
        {
          "w": "doctor",
          "vi": "bác sĩ",
          "ic": "👨‍⚕️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "nurse",
          "vi": "y tá",
          "ic": "👩‍⚕️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "teacher",
          "vi": "giáo viên",
          "ic": "👩‍🏫",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "chef",
          "vi": "đầu bếp",
          "ic": "👨‍🍳",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "pilot",
          "vi": "phi công",
          "ic": "👨‍✈️",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "farmer",
          "vi": "nông dân",
          "ic": "👨‍🌾",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "police",
          "vi": "cảnh sát",
          "ic": "👮",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "artist",
          "vi": "họa sĩ",
          "ic": "🎨",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "engineer",
          "vi": "kỹ sư",
          "ic": "👷",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "dentist",
          "vi": "nha sĩ",
          "ic": "🦷",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "architect",
          "vi": "kiến trúc sư",
          "ic": "📐",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "manager",
          "vi": "quản lý",
          "ic": "💼",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "transport",
      "icon": "🛵",
      "name": "Transport",
      "vi": "Giao thông",
      "color": "#14b8a6",
      "words": [
        {
          "w": "car",
          "vi": "ô tô",
          "ic": "🚗",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "bus",
          "vi": "xe buýt",
          "ic": "🚌",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "bike",
          "vi": "xe đạp",
          "ic": "🚲",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "train",
          "vi": "tàu hỏa",
          "ic": "🚆",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "ship",
          "vi": "tàu thủy",
          "ic": "🚢",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "plane",
          "vi": "máy bay",
          "ic": "✈️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "scooter",
          "vi": "xe tay ga",
          "ic": "🛵",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "rocket",
          "vi": "tên lửa",
          "ic": "🚀",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "subway",
          "vi": "tàu điện ngầm",
          "ic": "🚇",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "ferry",
          "vi": "phà chở khách",
          "ic": "⛴️",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "vessel",
          "vi": "tàu biển lớn",
          "ic": "🛳️",
          "minAge": 13,
          "maxAge": 99
        },
        {
          "w": "commute",
          "vi": "đi làm hằng ngày",
          "ic": "🛣️",
          "minAge": 14,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "body",
      "icon": "👂",
      "name": "Body Parts",
      "vi": "Cơ thể",
      "color": "#f43f5e",
      "words": [
        {
          "w": "eye",
          "vi": "con mắt",
          "ic": "👁️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "ear",
          "vi": "cái tai",
          "ic": "👂",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "nose",
          "vi": "cái mũi",
          "ic": "👃",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "hand",
          "vi": "bàn tay",
          "ic": "✋",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "foot",
          "vi": "bàn chân",
          "ic": "🦶",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "mouth",
          "vi": "cái miệng",
          "ic": "👄",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "tooth",
          "vi": "cái răng",
          "ic": "🦷",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "heart",
          "vi": "trái tim",
          "ic": "❤️",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "finger",
          "vi": "ngón tay",
          "ic": "👆",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "shoulder",
          "vi": "bờ vai",
          "ic": "💪",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "stomach",
          "vi": "dạ dày / bụng",
          "ic": "🫁",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "muscle",
          "vi": "cơ bắp",
          "ic": "🏋️",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "sports",
      "icon": "🏀",
      "name": "Sports",
      "vi": "Thể thao",
      "color": "#ea580c",
      "words": [
        {
          "w": "ball",
          "vi": "quả bóng",
          "ic": "⚽",
          "minAge": 4,
          "maxAge": 11
        },
        {
          "w": "swim",
          "vi": "bơi lội",
          "ic": "🏊",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "run",
          "vi": "chạy bộ",
          "ic": "🏃",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "soccer",
          "vi": "bóng đá",
          "ic": "⚽",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "tennis",
          "vi": "quần vợt",
          "ic": "🎾",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "boxing",
          "vi": "quyền anh",
          "ic": "🥊",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "cycling",
          "vi": "đạp xe",
          "ic": "🚴",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "basketball",
          "vi": "bóng rổ",
          "ic": "🏀",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "badminton",
          "vi": "cầu lông",
          "ic": "🏸",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "champion",
          "vi": "nhà vô địch",
          "ic": "🏆",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "stadium",
          "vi": "sân vận động",
          "ic": "🏟️",
          "minAge": 11,
          "maxAge": 99
        },
        {
          "w": "athlete",
          "vi": "vận động viên",
          "ic": "🏅",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "nature",
      "icon": "☀️",
      "name": "Nature",
      "vi": "Thiên nhiên",
      "color": "#16a34a",
      "words": [
        {
          "w": "sun",
          "vi": "mặt trời",
          "ic": "☀️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "moon",
          "vi": "mặt trăng",
          "ic": "🌙",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "rain",
          "vi": "cơn mưa",
          "ic": "🌧️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "tree",
          "vi": "cái cây",
          "ic": "🌳",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "cloud",
          "vi": "đám mây",
          "ic": "☁️",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "river",
          "vi": "dòng sông",
          "ic": "🏞️",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "forest",
          "vi": "khu rừng",
          "ic": "🌲",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "rainbow",
          "vi": "cầu vồng",
          "ic": "🌈",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "mountain",
          "vi": "ngọn núi",
          "ic": "⛰️",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "volcano",
          "vi": "núi lửa",
          "ic": "🌋",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "climate",
          "vi": "khí hậu",
          "ic": "🌍",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "umbrella",
          "vi": "cái ô / dù",
          "ic": "☂️",
          "minAge": 6,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "stationery",
      "icon": "✏️",
      "name": "Stationery",
      "vi": "Học cụ",
      "color": "#8b5cf6",
      "words": [
        {
          "w": "pen",
          "vi": "bút mực",
          "ic": "🖊️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "book",
          "vi": "quyển sách",
          "ic": "📘",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "pencil",
          "vi": "bút chì",
          "ic": "✏️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "ruler",
          "vi": "thước kẻ",
          "ic": "📏",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "eraser",
          "vi": "cục tẩy",
          "ic": "🧽",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "crayon",
          "vi": "bút sáp màu",
          "ic": "🖍️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "scissors",
          "vi": "cái kéo",
          "ic": "✂️",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "notebook",
          "vi": "quyển vở",
          "ic": "📓",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "stapler",
          "vi": "dập ghim",
          "ic": "📎",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "folder",
          "vi": "tập hồ sơ",
          "ic": "📁",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "calendar",
          "vi": "tờ lịch",
          "ic": "📅",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "document",
          "vi": "tài liệu",
          "ic": "📄",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "music",
      "icon": "🎻",
      "name": "Music & Arts",
      "vi": "Âm nhạc",
      "color": "#d946ef",
      "words": [
        {
          "w": "song",
          "vi": "bài hát",
          "ic": "🎵",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "drum",
          "vi": "cái trống",
          "ic": "🥁",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "bell",
          "vi": "cái chuông",
          "ic": "🔔",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "piano",
          "vi": "đàn piano",
          "ic": "🎹",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "guitar",
          "vi": "đàn ghi-ta",
          "ic": "🎸",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "violin",
          "vi": "đàn vi-ô-lông",
          "ic": "🎻",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "singer",
          "vi": "ca sĩ",
          "ic": "🎤",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "trumpet",
          "vi": "kèn đồng",
          "ic": "🎺",
          "minAge": 9,
          "maxAge": 99
        },
        {
          "w": "concert",
          "vi": "buổi hòa nhạc",
          "ic": "🎶",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "melody",
          "vi": "giai điệu",
          "ic": "🎼",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "rhythm",
          "vi": "nhịp điệu",
          "ic": "🥁",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "computer",
      "icon": "💻",
      "name": "Computer & Tech",
      "vi": "Công nghệ",
      "color": "#0284c7",
      "words": [
        {
          "w": "mouse",
          "vi": "chuột máy tính",
          "ic": "🖱️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "phone",
          "vi": "điện thoại",
          "ic": "📱",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "screen",
          "vi": "màn hình",
          "ic": "🖥️",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "laptop",
          "vi": "máy tính xách tay",
          "ic": "💻",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "robot",
          "vi": "người máy",
          "ic": "🤖",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "camera",
          "vi": "máy ảnh",
          "ic": "📷",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "keyboard",
          "vi": "bàn phím",
          "ic": "⌨️",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "printer",
          "vi": "máy in",
          "ic": "🖨️",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "battery",
          "vi": "viên pin",
          "ic": "🔋",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "software",
          "vi": "phần mềm",
          "ic": "💿",
          "minAge": 11,
          "maxAge": 99
        },
        {
          "w": "network",
          "vi": "mạng kết nối",
          "ic": "🌐",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "database",
          "vi": "cơ sở dữ liệu",
          "ic": "🗄️",
          "minAge": 14,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "bathroom",
      "icon": "🚿",
      "name": "Bathroom & Care",
      "vi": "Phòng tắm",
      "color": "#0ea5e9",
      "words": [
        {
          "w": "soap",
          "vi": "xà phòng",
          "ic": "🧼",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "bath",
          "vi": "bồn tắm",
          "ic": "🛁",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "comb",
          "vi": "cái lược",
          "ic": "🪮",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "brush",
          "vi": "bàn chải",
          "ic": "🪥",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "towel",
          "vi": "khăn tắm",
          "ic": "🧻",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "shower",
          "vi": "vòi hoa sen",
          "ic": "🚿",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "sponge",
          "vi": "miếng bọt biển",
          "ic": "🧽",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "shampoo",
          "vi": "dầu gội đầu",
          "ic": "🧴",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "mirror",
          "vi": "gương soi",
          "ic": "🪞",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "hygiene",
          "vi": "vệ sinh cá nhân",
          "ic": "✨",
          "minAge": 13,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "hospital",
      "icon": "🏥",
      "name": "Health & Hospital",
      "vi": "Sức khỏe",
      "color": "#dc2626",
      "words": [
        {
          "w": "pill",
          "vi": "viên thuốc",
          "ic": "💊",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "sick",
          "vi": "bị ốm",
          "ic": "🤒",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "nurse",
          "vi": "y tá",
          "ic": "👩‍⚕️",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "doctor",
          "vi": "bác sĩ",
          "ic": "🩺",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "fever",
          "vi": "cơn sốt",
          "ic": "🌡️",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "bandage",
          "vi": "băng dán vết thương",
          "ic": "🩹",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "hospital",
          "vi": "bệnh viện",
          "ic": "🏥",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "medicine",
          "vi": "thuốc chữa bệnh",
          "ic": "🧪",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "ambulance",
          "vi": "xe cứu thương",
          "ic": "🚑",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "vitamin",
          "vi": "vi-ta-min",
          "ic": "🍊",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "symptom",
          "vi": "triệu chứng",
          "ic": "📋",
          "minAge": 13,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "places",
      "icon": "🏢",
      "name": "Places & Buildings",
      "vi": "Địa điểm",
      "color": "#4f46e5",
      "words": [
        {
          "w": "park",
          "vi": "công viên",
          "ic": "🏞️",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "shop",
          "vi": "cửa hàng",
          "ic": "🏪",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "school",
          "vi": "trường học",
          "ic": "🏫",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "castle",
          "vi": "lâu đài",
          "ic": "🏰",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "bridge",
          "vi": "cây cầu",
          "ic": "🌉",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "bakery",
          "vi": "tiệm bánh",
          "ic": "🥐",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "museum",
          "vi": "bảo tàng",
          "ic": "🏛️",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "airport",
          "vi": "sân bay",
          "ic": "🛫",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "library",
          "vi": "thư viện",
          "ic": "📚",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "station",
          "vi": "nhà ga",
          "ic": "🚉",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "harbor",
          "vi": "bến cảng",
          "ic": "⚓",
          "minAge": 11,
          "maxAge": 99
        },
        {
          "w": "factory",
          "vi": "nhà máy",
          "ic": "🏭",
          "minAge": 11,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "colors",
      "icon": "🎨",
      "name": "Colors & Shapes",
      "vi": "Màu & Hình",
      "color": "#ec4899",
      "words": [
        {
          "w": "red",
          "vi": "màu đỏ",
          "ic": "🔴",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "blue",
          "vi": "màu xanh dương",
          "ic": "🔵",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "green",
          "vi": "màu xanh lá",
          "ic": "🟢",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "yellow",
          "vi": "màu vàng",
          "ic": "🟡",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "purple",
          "vi": "màu tím",
          "ic": "🟣",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "star",
          "vi": "hình ngôi sao",
          "ic": "⭐",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "circle",
          "vi": "hình tròn",
          "ic": "⭕",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "square",
          "vi": "hình vuông",
          "ic": "🟦",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "diamond",
          "vi": "hình thoi / kim cương",
          "ic": "🔷",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "triangle",
          "vi": "hình tam giác",
          "ic": "🔺",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "cylinder",
          "vi": "hình trụ",
          "ic": "🛢️",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "garden",
      "icon": "🐝",
      "name": "Garden & Bugs",
      "vi": "Khu vườn",
      "color": "#65a30d",
      "words": [
        {
          "w": "bee",
          "vi": "con ong",
          "ic": "🐝",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "ant",
          "vi": "con kiến",
          "ic": "🐜",
          "minAge": 4,
          "maxAge": 15
        },
        {
          "w": "leaf",
          "vi": "chiếc lá",
          "ic": "🍃",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "seed",
          "vi": "hạt giống",
          "ic": "🌱",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "snail",
          "vi": "ốc sên",
          "ic": "🐌",
          "minAge": 5,
          "maxAge": 99
        },
        {
          "w": "flower",
          "vi": "bông hoa",
          "ic": "🌻",
          "minAge": 4,
          "maxAge": 99
        },
        {
          "w": "basket",
          "vi": "cái giỏ",
          "ic": "🧺",
          "minAge": 6,
          "maxAge": 99
        },
        {
          "w": "acorn",
          "vi": "hạt sồi",
          "ic": "🌰",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "mushroom",
          "vi": "cây nấm",
          "ic": "🍄",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "hedgehog",
          "vi": "con nhím",
          "ic": "🦔",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "butterfly",
          "vi": "con bướm",
          "ic": "🦋",
          "minAge": 7,
          "maxAge": 99
        },
        {
          "w": "ladybug",
          "vi": "bọ rùa",
          "ic": "🐞",
          "minAge": 7,
          "maxAge": 99
        }
      ]
    },
    {
      "id": "business",
      "icon": "🚢",
      "name": "Office & Logistics",
      "vi": "Công sở & Cảng",
      "color": "#0f766e",
      "words": [
        {
          "w": "office",
          "vi": "văn phòng",
          "ic": "🏢",
          "minAge": 8,
          "maxAge": 99
        },
        {
          "w": "report",
          "vi": "báo cáo",
          "ic": "📊",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "client",
          "vi": "khách hàng",
          "ic": "🤝",
          "minAge": 11,
          "maxAge": 99
        },
        {
          "w": "budget",
          "vi": "ngân sách",
          "ic": "💰",
          "minAge": 11,
          "maxAge": 99
        },
        {
          "w": "invoice",
          "vi": "hóa đơn",
          "ic": "🧾",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "schedule",
          "vi": "lịch trình",
          "ic": "📅",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "contract",
          "vi": "hợp đồng",
          "ic": "📑",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "delivery",
          "vi": "giao hàng",
          "ic": "🚚",
          "minAge": 10,
          "maxAge": 99
        },
        {
          "w": "deadline",
          "vi": "hạn chót",
          "ic": "⏰",
          "minAge": 12,
          "maxAge": 99
        },
        {
          "w": "terminal",
          "vi": "bến cảng",
          "ic": "🚢",
          "minAge": 13,
          "maxAge": 99
        },
        {
          "w": "shipment",
          "vi": "lô hàng vận chuyển",
          "ic": "📦",
          "minAge": 13,
          "maxAge": 99
        },
        {
          "w": "warehouse",
          "vi": "nhà kho",
          "ic": "🏭",
          "minAge": 12,
          "maxAge": 99
        }
      ]
    }
  ]
};
