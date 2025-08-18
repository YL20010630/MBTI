let quizdata = [
            {
                quiztype: "choice",
                title: "第 1 題：森林的分岔口",
                description: "你沿著小路前進，來到一處分岔路，一邊傳來歡笑與交談聲，一邊則是寧靜祥和、只有風聲鳥語。你會選擇走向：",
                picture: "./題目圖片/岔路.jpg",
                options: [
                    { text: "熱鬧的小徑，那裡有陌生人圍著篝火分享故事。", score: { E: 1 } },
                    { text: "寧靜的小徑，那裡只有你被森林的呼吸聲圍繞。", score: { I: 1 } }
                ]
            },
            {
                quiztype: "choice",
                title: "第 2 題：石碑上的謎語",
                description: "你在路邊發現一塊特別的石碑，上面刻著神秘的符文，看起來像一個謎語。你會：",
                picture: "./題目圖片/石碑.jpg",
                options: [
                    { text: "仔細觀察謎語的每一個字眼與符號，按部就班地找出答案。 ", score: { S: 1 } },
                    { text: "從謎語中推測隱喻與象徵，思考它可能暗示的未來方向。 ", score: { N: 1 } }
                ]
            },
            {
                quiztype: "choice",
                title: "第 3 題：陌生人的請求",
                description: "你遇到一位受傷的旅人，他希望你能幫他把信送去山另一頭。你已經有自己的任務，如果幫他，會耽誤行程。 你會： ",
                picture: "./題目圖片/旅人.jpg",
                options: [
                    { text: "理性分析後決定不幫，畢竟你有更重要的任務要處理。", score: { T: 1 } },
                    { text: "接下信件，即使行程會被耽誤，內心不忍心拒絕他。 ", score: { F: 1 } }
                ]
            },
            {
                quiztype: "choice",
                title: "第 4 題：前方的計畫與混沌",
                description: "你發現地圖分為兩條道路，一條明確標示行程與時間點，另一條卻充滿未知與突發事件。 你會： ",
                picture: "./題目圖片/地圖.jpg",
                options: [
                    { text: "選擇規劃完善、路線清晰明確的那一條路。 ", score: { J: 1 } },
                    { text: "選擇充滿驚喜與自由的那條路，想看看會遇到什麼。", score: { P: 1 } }
                ]
            },
            {
                quiztype: "choice",
                title: "第 5 題：森林晚宴邀請",
                description: "你收到一封信，被邀請參加一場神秘的森林晚宴。你知道那裡會有來自各地的旅人、陌生人與各種未知的食物與故事。",
                picture: "./題目圖片/晚宴.jpg",
                options: [
                    {
                        text: "興奮地答應，期待能結交新朋友與探索未知。",
                        score: { E: 1, N: 0.5, P: 0.5 }
                    },
                    {
                        text: "小心翼翼地決定先觀察情況，也許會去，但要做好萬全準備。",
                        score: { I: 0.5, S: 0.5, J: 1 }
                    },
                    {
                        text: "感到抗拒，寧願留在熟悉的營地處理自己的事。",
                        score: { I: 1, J: 0.5 }
                    },
                    {
                        text: "決定去，但會帶上幾樣自製物品讓氣氛更和諧。",
                        score: { F: 1, E: 0.5 }
                    }
                ]
            },
            {
                quiztype: "choice",
                title: "第 6 題：失落的古書",
                description: "你在樹洞中發現一本封塵的古書，封面用語言你不認識。裡面可能記載著森林的秘密。",
                picture: "./題目圖片/古書.jpg",
                options: [
                    {
                        text: "馬上研究書裡的秘密，推敲內在邏輯。",
                        score: { T: 1, N: 1 }
                    },
                    {
                        text: "覺得這書一定藏著重要預言，深感共鳴。",
                        score: { N: 1, F: 0.5 }
                    },
                    {
                        text: "好奇但保持距離，先收好等待專家來解讀。",
                        score: { S: 1, J: 0.5 }
                    },
                    {
                        text: "書太古怪了，放回原處比較安全。",
                        score: { S: 0.5, P: 1 }
                    }
                ]
            },
            {
                quiztype: "choice",
                title: "第 7 題：迷霧中的選擇",
                description: "你走進森林深處，突然起霧，只能看到幾步之遙。前方有三條小徑，無法回頭。",
                picture: "./題目圖片/霧.jpg",
                options: [
                    {
                        text: "選擇最筆直的一條，直覺告訴你那就是出口。",
                        score: { N: 0.5, P: 1 }
                    },
                    {
                        text: "選擇有足跡的那條，代表有人成功走過。",
                        score: { S: 1, J: 0.5 }
                    },
                    {
                        text: "停下來畫地圖，等霧散再走。",
                        score: { T: 1, I: 0.5 }
                    },
                    {
                        text: "選有奇花異草的那條，也許能發現新東西。",
                        score: { E: 0.5, N: 1, F: 0.5 }
                    }
                ]
            },
            {
                quiztype: "choice",
                title: "第 8 題：神祕試煉的規則",
                description: "你來到一座古老遺跡，入口寫著『遵守規則者將得力量，違反規則者將見真實』。",
                picture: "./題目圖片/遺跡.jpg",
                options: [
                    {
                        text: "規則存在是有理由的，照做最安全。",
                        score: { J: 1, S: 0.5 }
                    },
                    {
                        text: "真實？我想看看那是什麼，選擇違規進去。",
                        score: { P: 1, N: 0.5 }
                    },
                    {
                        text: "先試著從規則中找出邏輯，再判斷怎麼行動。",
                        score: { T: 1, I: 0.5 }
                    },
                    {
                        text: "感覺要尊重這裡的存在，照著規則走比較好。",
                        score: { F: 0.5, J: 1 }
                    }
                ]
            },
            {
                quiztype: "choice",
                title: "第 9 題：鏡湖的邀請",
                description: "你走到森林中央，發現一片靜謐的鏡湖，湖面倒映著夜空。一位戴著銀色面具的旅人邀請你留下來，看見「真正的自己」。",
                picture: "./題目圖片/湖.jpg",
                options: [
                    {
                        text: "接受邀請，內心好奇這場體驗會帶來什麼轉變。",
                        score: { N: 1, I: 0.5, F: 0.5 }
                    },
                    {
                        text: "禮貌地婉拒，內心不太喜歡這種神秘的儀式。",
                        score: { S: 1, T: 0.5 }
                    },
                    {
                        text: "反問他這句話的意義是什麼？",
                        score: { T: 1, N: 0.5 }
                    },
                    {
                        text: "選擇觀察這位旅人的言行再做決定。",
                        score: { J: 1, I: 0.5 }
                    },
                    {
                        text: "接受，並主動想邀請其他人一起參加這場儀式。",
                        score: { E: 1, F: 0.5 }
                    }
                ]
            },
            {
                quiztype: "choice",
                title: "第 10 題：突然出現的光",
                description: "森林突然出現一道光，請在10秒內選擇你第一個想到的行動： ",
                timelimit: 10,
                options: [
                    { text: " 躲避", score: { I: 1, P: 1, F: 1 } },
                    { text: "觀察", score: { N: 1, T: 1, J: 1 } },
                    { text: "攻擊", score: { E: 1, T: 1, J: 1 } },
                    { text: "呼救", score: { F: 1, E: 1, P: 1 } },
                ],
            }
        ]


        let resultdata = {
            "INTJ": {
                er: "策略家",
                animal: "睿智貓頭鷹",
                text: "冷靜觀察，擅長規劃，總在黑夜中看見別人忽略的可能性。",
                job: "策略顧問、科學家、工程師",
                image: "./動物/貓頭鷹.jpg"
            },
            "INTP": {
                er: "分析家",
                animal: "探索蛇蛇",
                text: "腦中同時處理多線思考，喜歡探索知識深海，靈活、神秘又難以預測。",
                job: "軟體工程師、大數據分析師、投資策略師",
                image: "./動物/蛇.jpg"
            },
            "ENTJ": {
                er: "指揮官",
                animal: "領袖老虎",
                text: "自信、果斷且目標明確，一旦鎖定獵物便全力以赴。",
                job: "企業高管、政治家、項目經理",

                image: "./動物/老虎.jpg"
            },
            "ENTP": {
                er: "辯論家",
                animal: "創新海豚",
                text: "創意十足、反應快、靈感多，善於打破框架並用幽默看待挑戰。",
                job: "創業者、律師、營銷專家",
                image: "./動物/海豚.jpg"
            },
            "INFJ": {
                er: "提倡者",
                animal: "靈魂狼",
                text: "洞察深刻、具有遠見，內在豐富、神秘，常是團體中的安靜指引者。",
                job: "心理學家、社會工作者、作家",
                image: "./動物/狼.jpg"
            },
            "INFP": {
                er: "調停者",
                animal: "溫柔鹿",
                text: "理想主義者，溫柔、感性、重視意義與價值，是森林中的療癒者與夢想守護者。",
                job: "藝術家、心理諮詢師、教師",
                image: "./動物/鹿.jpg"
            },
            "ENFJ": {
                er: "主人公",
                animal: "領航天鵝",
                text: "溫暖又有組織力，總能鼓舞他人並引導團體走向和諧與理想。",
                job: "公關專員、教育家、社區組織者",
                image: "./動物/天鵝.jpg"
            },
            "ENFP": {
                er: "啟發者",
                animal: "自由狐狸",
                text: "自由奔放、熱情好奇，擅長交際又充滿創造力，擁有冒險精神與無限可能。",
                job: "市場專員、活動策劃師、演講者",
                image: "./動物/狐狸.jpg"
            },
            "ISTJ": {
                er: "物流師",
                animal: "穩重大象",
                text: "責任感強、記憶力好，忠誠且守紀律，腳步穩重地守護傳統與秩序。",
                job: "會計師、行政助理、法律專員",
                image: "./動物/大象.jpg"
            },
            "ISFJ": {
                er: "守衛者",
                animal: "守護龜",
                text: "溫和內斂、關懷他人，是慢而穩的守護者，用溫柔保護世界。",
                job: "護士、社區工作者、圖書館員",
                image: "./動物/烏龜.jpg"
            },
            "ESTJ": {
                er: "總經理",
                animal: "領導公牛",
                text: "務實、果斷、執行力強，習慣主導情勢與維持規範，團隊中堅實的支柱。",
                job: "企業家、項目經理、高層管理者",
                image: "./動物/公牛.jpg"
            },
            "ESFJ": {
                er: "執行官",
                animal: "社交貴賓犬",
                text: "有組織力、重視關係，是優雅的協調者與團體的凝聚核心。",
                job: "人力資源專員、教育行政人員、社會服務人員",
                image: "./動物/貴賓犬.jpg"
            },
            "ISTP": {
                er: "鑑賞家",
                animal: "靈巧獵豹",
                text: "安靜但反應迅速，擅長實作與解決危機，獨行俠型的高效率行動者。",
                job: "工程師、機械師、維修技師",
                image: "./動物/獵豹.jpg"
            },
            "ISFP": {
                er: "探險家",
                animal: "藝術貓",
                text: "自由、感性又低調，喜歡用行動表達情感，隨性且具有藝術氣息。",
                job: "藝術家、攝影師、花藝師",
                image: "./動物/藝術貓.jpg"
            },
            "ESTP": {
                er: "企業家",
                animal: "冒險鱷魚",
                text: "膽識過人，當機立斷，享受刺激、渴望實戰，是危機中的求生高手。",
                job: "銷售員、運動教練、活動統籌師",
                image: "./動物/鱷魚.jpg"
            },
            "ESFP": {
                er: "表演者",
                animal: "表演鸚鵡",
                text: "活潑愛玩、渴望舞台，總能為身邊的人帶來歡樂與光彩。",
                job: "演員、主持人、旅遊業工作者",
                image: "./動物/鸚鵡.jpg"
            }
        };


        let resultStyles = {
            "INTJ": { main: "#bc6c25", bgA: "#faedcd", bgA_border: "#d4a373", bgB: "#e9edc9", bgB_border: "#ccd5ae" }, // 貓頭鷹
            "INTP": { main: "#3c096c", bgA: "#cdb4db", bgA_border: "#b892c7", bgB: "#ffc8dd", bgB_border: "#f5a5c4" }, // 蛇
            "ENTJ": { main: "#7f0000", bgA: "#f4acb7", bgA_border: "#e98b9a", bgB: "#ffcad4", bgB_border: "#f4a9b4" }, // 老虎
            "ENTP": { main: "#006d77", bgA: "#bee9e8", bgA_border: "#5eb1a7", bgB: "#edf6f9", bgB_border: "#559fe4" }, // 海豚
            "INFJ": { main: "#14213d", bgA: "#d6eadf", bgA_border: "#84c4c6", bgB: "#f1faee", bgB_border: "#aed9e0" }, // 狼
            "INFP": { main: "#6a994e", bgA: "#d8f3dc", bgA_border: "#b5e48c", bgB: "#b7e4c7", bgB_border: "#96d8ac" }, // 鹿
            "ENFJ": { main: "#355070", bgA: "#bde0fe", bgA_border: "#a0cdfa", bgB: "#e3f2fd", bgB_border: "#90caf9" }, // 天鵝
            "ENFP": { main: "#ff6d00", bgA: "#ffd6a5", bgA_border: "#ffbb75", bgB: "#fbf8cc", bgB_border: "#fcbf49" }, // 狐狸
            "ISTJ": { main: "#5e503f", bgA: "#e0afa0", bgA_border: "#cd9380", bgB: "#f4f1de", bgB_border: "#c9b79c" }, // 大象
            "ISFJ": { main: "#386641", bgA: "#dfe8dc", bgA_border: "#c8d6c4", bgB: "#a3b18a", bgB_border: "#8da676" }, // 烏龜
            "ESTJ": { main: "#9a031e", bgA: "#f8ad9d", bgA_border: "#eb8d7d", bgB: "#f9dcc4", bgB_border: "#f3c4a4" }, // 公牛
            "ESFJ": { main: "#b08968", bgA: "#f6e8ea", bgA_border: "#edc4b3", bgB: "#eaddcf", bgB_border: "#d9c3b5" }, // 貴賓犬
            "ISTP": { main: "#e9c46a", bgA: "#ffeedb", bgA_border: "#f4d35e", bgB: "#ffe6a7", bgB_border: "#eec170" }, // 獵豹
            "ISFP": { main: "#8d99ae", bgA: "#edf2f4", bgA_border: "#adb5bd", bgB: "#e5e5e5", bgB_border: "#778da9" }, // 藝術貓
            "ESTP": { main: "#b56576", bgA: "#ffddd2", bgA_border: "#edafb8", bgB: "#f5cac3", bgB_border: "#e3a8a0" }, // 鱷魚
            "ESFP": { main: "#ff006e", bgA: "#fcd5ce", bgA_border: "#f5b8ae", bgB: "#ffafcc", bgB_border: "#f08db1" }  // 鸚鵡
        };