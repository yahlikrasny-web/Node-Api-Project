const FreeDictionary = async (word) => {
  const axios = require('axios');

  const url = 'https://freedictionaryapi.com/api/v1/entries/en/' + encodeURIComponent(word)
  console.log(url)

  try {

    const response = await axios.get(url);


    const { senses, partOfSpeech } = response.data.entries[0];


    return ({ synonyms: senses[0].synonyms, definition: senses[0].definition, partOfSpeech: partOfSpeech })
  }
  catch (error) {
    console.log(error)
    throw ("Invalid input")
  }
}
module.exports = FreeDictionary 