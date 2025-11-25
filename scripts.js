const selectLanguage = document.getElementById("selectLanguage");
const inputWord = document.getElementById("inputWord");
const converterBtn = document.getElementById("converterBtn");
const synonymBtn = document.getElementById("synonymBtn");



selectLanguage.addEventListener("change",()=>{

    let text = selectLanguage.options[selectLanguage.selectedIndex].text;
    document.getElementById("convertTitle").innerText = `Convert English To ${text}`
})



converterBtn.addEventListener("click",()=>{
    console.log(inputWord.value,selectLanguage.value)

   fetch(`https://api.mymemory.translated.net/get?q=${inputWord.value}&langpair=en|${selectLanguage.value}`)
  .then(res => res.json())
  .then(data => showAbout(data));

})

function showAbout(word){
    console.log(word.responseData.translatedText);
}


synonymBtn.addEventListener("click",()=>{
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${inputWord.value}`)
    .then(res => res.json())
    .then(data => console.log(data[0].meanings[0].partOfSpeech))
})

// selectLanguage.addEventListener("change",()=>{
//   convert_lan = (selectLanguage.value)
// //   console.log(convert_lan)

 
// })

