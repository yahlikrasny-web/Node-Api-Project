
const FreeDictionary = require('./utils.js/FreeDictionary.js')
const RandomWord = require('./utils.js/RandomWord')
const Translation = require('./utils.js/Translation.js')
const path = require("path");
const express = require("express");
const hbs = require("hbs");
console.log(__dirname);
console.log(path.join(__dirname, "../public"));
const app = express();
const publicDirectoryPath = path.join(__dirname, "../public");
const viewsPath = path.join(__dirname, '../templates/views');
const partialsPath = path.join(__dirname, '../templates/partials');
app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);
app.get('', (req, res) => {
  res.render("index", {
    title: "Dictionary and a Translation app",

  })
})
app.use(express.static(publicDirectoryPath));
app.get("/word", async (req, res) => {



  if (!req.query.word) {
    return res.send({
      error: "you must provide a word"
    })
  }
  try {
    const dictionaryData = await FreeDictionary(req.query.word);

    res.send({
      synonyms: dictionaryData.synonyms,
      definition: dictionaryData.definition,
      partOfSpeech: dictionaryData.partOfSpeech
    })
  } catch (error) {
    return res.send({
      error
    })

  }

})
app.get("/random_Word", async (req, res) => {

  const randomWord = await RandomWord()

  res.send({

    randomWord: randomWord
  })



})

app.get("/translation", async (req, res) => {



  if (!req.query.text || !req.query.lang || req.query.lang === 'en') {
    return res.send({ error: "Please provide text and select a language other than English." });

  }

  try {
    const translation = await Translation(req.query.text, req.query.lang)
    res.send({
      translation: translation
    })
  }
  catch (error) {

    return res.send({
      error
    })
  }
})

app.get('/*splat', (req, res) => {
  res.render('404', { title: "404", errorMessage: "Page not found" })
})
app.listen(3000, () => {
  console.log("Server is running on port 3000.");
})

