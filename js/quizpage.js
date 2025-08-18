function showquiz() {
            const q = quizdata[currentquestion];
            let countdownValue = q.timelimit
            let timerquiz = document.getElementById("timerquiz")
            let timer = document.getElementById("timer")
            let timeoutoverlay = document.getElementById("timeout-overlay")
            let timeoutMsg = document.getElementById("timeout-message")

            startpage.style.display = "none";
            quizpage.style.display = "block";
            updateProgress();

            document.getElementById("title").textContent = q.title;
            document.getElementById("description").textContent = q.description;

            let picture = document.getElementById("picture");
            let pictureBox = document.getElementById("pictureBox");

            if (q.timelimit) {
                picture.style.display = "none";
                pictureBox.style.display = "none";
                timer.style.display = "block";
                timer.style.color = "black"
                timerquiz.style.display = "flex";
                timeoutoverlay.style.display = "none";
                timeoutMsg.style.display = "none";
                timer.textContent = countdownValue;


                let countdown = setInterval(() => {
                    console.log("倒數開始，現在是：", countdownValue);
                    countdownValue--;
                    timer.textContent = countdownValue;
                    if (countdownValue <= 3) {
                        timer.style.color = "red";
                        timer.style.fontSize = "100px"
                    }
                    if (countdownValue <= 0) {
                        clearInterval(countdown);
                        const firstOption = q.options[0];
                        Object.entries(firstOption.score).forEach(([type, value]) => {
                            mbtiscores[type] += value;
                        });
                        timeoutoverlay.style.display = "flex"
                        timeoutMsg.style.display = "block"
                    }
                }, 1000); 
                document.getElementById("confirmBtn").onclick = () => {
                    clearInterval(countdown);
                    timerquiz.style.display = "none";
                    timeoutoverlay.style.display = "none";
                    nextquiz();
                };
            } else if (q.picture) {
                timer.style.display = "none";
                const img = document.createElement("img");
                img.src = q.picture;
                picture.innerHTML = "";
                picture.appendChild(img);
                picture.style.display = "block";
                pictureBox.style.display = "block";
                timerquiz.style.display = "none";
            } else {
                picture.style.display = "none";
                pictureBox.style.display = "none";
                timer.style.display = "none";
                timerquiz.style.display = "none";
            }

            const optionContain = document.getElementById("options");
            optionContain.innerHTML = "";
            q.options.forEach((option, index) => {
                const btn = document.createElement("button");
                btn.textContent = option.text;
                btn.classList.add("option-btn");
                btn.style.animation = "fadeIn 0.5s ease forwards"
                btn.style.animationDelay = `${index * 0.2}s`;
                btn.onclick = function () {
                    Object.entries(option.score).forEach(([type, value]) => {
                        mbtiscores[type] += value;
                    });
                    nextquiz();
                };
                optionContain.appendChild(btn);
            });
           
        }


        function nextquiz() {
            currentquestion++;
            if (currentquestion < quizdata.length) {
                showquiz();
            } else {
                endgame();
            }
        }

        function showNormalQuestion(q) {
            const optionsContainer = document.getElementById("options");
            optionsContainer.innerHTML = "";
            document.getElementById("quizcontainer").style.display = "block";
            q.options.forEach(option => {
                const btn = document.createElement("button");
                btn.textContent = option.text;
                btn.onclick = () => {
                    scores[option.type] += 1;
                    nextQuestion();
                };
                optionsContainer.appendChild(btn);
            });
        }