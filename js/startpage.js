let quizcontainer = document.getElementById("quizcontainer")
        let bgm = document.getElementById("bgm")
        let audioBox = document.getElementById("audioBox")
        let audioIcon = document.getElementById("audioIcon")
        let startpage = document.getElementById("startpage")
        let quizpage = document.getElementById("quizpage")
        let resultpage = document.getElementById("resultpage")
        let startBtn = document.getElementById("startBtn")
        let againBtn = document.getElementById("againBtn")
        let loading = document.getElementById("loading")
        let normalquiz = document.getElementById("normalquiz")
        let currentquestion = 0;
        let mbtiscores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
        let progress = 0;

        function startgame() {
            const bgm = document.getElementById("bgm");
            const audioBox = document.getElementById("audioBox");
            const audioIcon = document.getElementById("audioIcon");

            bgm.muted = true;
            audioIcon.src = "./使用素材/mute.png";
            let isMuted = true;
            console.log("初始音效狀態：", isMuted ? "已靜音" : "有聲音");
            audioBox.addEventListener("click", () => {
                if (bgm.paused) bgm.play();
                isMuted = !isMuted;
                bgm.muted = isMuted;
                audioIcon.src = isMuted ? "./使用素材/mute.png" : "./使用素材/volume.png";
                console.log("切換靜音狀態：", isMuted ? "已靜音" : "目前為開啟音效");
            });

            currentquestion = 0;
            mbtiscores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
            progress = 0;

            resultpage.style.display = "none";
            startpage.style.display = "block";
            startBtn.onclick = function () {
                showquiz();
            }
        };
        
        function updateProgress() {
            const quizdataLength = quizdata.length
            const progressPercent = ((currentquestion + 1) / quizdataLength) * 100;
            document.getElementById("progress-bar").style.width = progressPercent + "%";

        }

        startgame();