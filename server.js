const express = require("express");
const fs = require("fs");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const data = JSON.parse(fs.readFileSync("game.json"));
const story = data.story;

app.get("/", (req, res) => {
  res.redirect("/game/0");
});

app.get("/game/:step", (req, res) => {
  const step = parseInt(req.params.step);

  if (step === 0) {
    return res.render("game", {
      text: "",
      step: 1,
      end: false
    });
  }

  if (step > story.length) {
    return res.render("game", {
      text: "🚪 No further story is there.",
      step: null,
      end: true
    });
  }

  res.render("game", {
    text: story[step - 1],
    step: step + 1,
    end: false
  });
});

app.post("/choice", (req, res) => {
  const nextStep = req.body.next;
  res.redirect(`/game/${nextStep}`);
});

app.listen(3000, () => {
  console.log("Game running at http://localhost:3000");
});
