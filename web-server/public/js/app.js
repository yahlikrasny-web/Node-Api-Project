

const Form = document.querySelector('form')
const search = document.querySelector('input')
const messageOne = document.querySelector('#message-1')
const messageTwo = document.querySelector('#message-2')
const messageThree = document.querySelector('#message-3')
const randomButton = document.querySelector('#random-word')
const translationButton = document.querySelector('#translation')
const lang = document.querySelector('#lang')
const allresults = document.querySelector('#allresults')
let word = search.value
Form.addEventListener('submit', (e) => {
  word = search.value
  e.preventDefault()
  messageOne.textContent = "Loading..."
  messageTwo.textContent = ''
  messageThree.textContent = ''
  fetch('http://localhost:3000/word?word=' + word).then((response) => {
    response.json().then((data) => {
      console.log(data)
      if (data.error) {
        messageOne.textContent = data.error

      }
      else {
        messageOne.textContent = "Synonyms: " + data.synonyms;
        messageTwo.textContent = "Definition: " + data.definition;
        messageThree.textContent = "Part of Speech: " + data.partOfSpeech;
      }
    })
  })
})
randomButton.addEventListener('click', () => {
  fetch('http://localhost:3000/random_Word').then((response) => {
    response.json().then((randomWord) => {

      search.value = randomWord.randomWord
    })
  })
})

translationButton.addEventListener('click', () => {
  const text = `${messageOne.textContent} ||| ${messageTwo.textContent} ||| ${messageThree.textContent}`;
  const type = lang.value;
  fetch(`http://localhost:3000/translation?text=${encodeURIComponent(text)}&lang=${type}`).then((response) => {
    response.json().then((data) => {
      console.log(data)
      if (data.error) {
        messageOne.textContent = data.error
        messageTwo.textContent = ""
        messageThree.textContent = ""
      }
      else {

        const parts = data.translation.split('|||');
        if (parts[0]) messageOne.textContent = parts[0].trim();
        if (parts[1]) messageTwo.textContent = parts[1].trim();
        if (parts[2]) messageThree.textContent = parts[2].trim();

      }
    })
  })
})