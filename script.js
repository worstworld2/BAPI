let text = ""
let search = ""
let word_list = [];
function search_function() {
    for (let i = 0; i < text.length; i++) {
        word_list.length = 0;
        let word = "";
        let score = 0;
        for (let i = 0; i < text.length; i++) {
            let letter = text[i];

            if (score === 4) {
                if (letter === "<") {
                    word_list.push(word);
                    word = "";
                    score = 0;
                } else {
                    word = word + letter;
                }
            }

            if (score === 3) {
                if (letter === ">") {
                    score = 4;
                } else {
                    score = 0;
                }
            }

            if (score === 2) {
                if (letter === "i") {
                    score = 3;
                } else {
                    score = 0;
                }
            }

            if (score === 1) {
                if (letter === "l") {
                    score = 2;
                } else {
                    score = 0;
                }
            }

            if (letter === "<") {
                score = 1;
            }
        }

    }
    return word_list;
}

function teams() {
  text = document.documentElement.outerHTML;
  search = document.getElementById("teamInput").value;
  search_function()
  if (word_list.includes(search)) {
        window.open("https://en.wikipedia.org/wiki/" + search, "_blank");
        document.getElementById("teamSearch").innerHTML = "";
    } else {
        document.getElementById("teamSearch").innerHTML = "Invalid input.";
    }
}
function players() {
  text = document.documentElement.outerHTML;
  search = document.getElementById("playerInput").value;
  search_function()
  if (word_list.includes(search)) {
        window.open("https://en.wikipedia.org/wiki/" + search, "_blank");
        document.getElementById("playerSearch").innerHTML = "";
    } else {
        document.getElementById("playerSearch").innerHTML = "Invalid input.";
    }
}
