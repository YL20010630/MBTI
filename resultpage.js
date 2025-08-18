function endgame() {
            quizcontainer.style.display = "none";
            quizpage.style.display = "none";
            timerquiz.style.display = "none"
            loading.style.display = "flex"
            setTimeout(() => {
                loading.style.display = "none";
                quizcontainer.style.display = "flex";
                resultpage.style.display = "block";
                showresult();
            }, 3000);
        }

        function showresult() {
            resultpage.style.display = "block";
            let EorI = mbtiscores.E >= mbtiscores.I ? 'E' : 'I';
            let SorN = mbtiscores.S >= mbtiscores.N ? 'S' : 'N';
            let TorF = mbtiscores.T >= mbtiscores.F ? 'T' : 'F';
            let JorP = mbtiscores.J >= mbtiscores.P ? 'J' : 'P';
            let mbti = EorI + SorN + TorF + JorP;

            document.getElementById("result-mbti").textContent = mbti
            document.getElementById("result-er").textContent = resultdata[mbti].er
            document.getElementById("result-animal").textContent = resultdata[mbti].animal
            document.getElementById("result-text").textContent = resultdata[mbti].text
            document.getElementById("result-job").textContent = resultdata[mbti].job
            document.getElementById("result-image").src = resultdata[mbti].image


            let type = mbti;
            let style = resultStyles[type];

            document.getElementById("result-mbti").style.color = style.main;
            document.getElementById("result-er").style.color = style.main;
            document.getElementById("result-animal").style.color = style.main;
            document.getElementById("bgA").style.backgroundColor = style.bgA;
            document.getElementById("bgA").style.borderColor = style.bgA_border;
            document.getElementById("bgAleft").style.backgroundColor = style.bgA_border;
            document.getElementById("bgB").style.backgroundColor = style.bgB;
            document.getElementById("bgB").style.borderColor = style.bgB_border;
            document.getElementById("bgBleft").style.backgroundColor = style.bgB_border;

            againBtn.onclick = function () {
                startgame();

            }
        }