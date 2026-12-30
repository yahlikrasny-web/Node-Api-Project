const Translation = async (text, lang) => {
  const axios = require('axios')
  try {
    const response = await axios.get('https://api.mymemory.' + 'translated.net/get', {
      params: {
        q: text,
        langpair: 'en|' + lang
      }
    });

    return response.data.responseData.translatedText
  }

  catch (error) {
    console.log(error)
    throw ("unable to translate")
  }

}
module.exports = Translation;