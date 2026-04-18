const loadLessons = () => {
    const lessonsUrl = "https://openapi.programming-hero.com/api/levels/all";
    fetch(lessonsUrl)
    .then(lessonFormat => lessonFormat.json())
    .then(lessonData => setLessons(lessonData.data))
}


loadLessons()


const setLessons = (lessonsData) => {
    const lessonContainer = document.getElementById("lessionContainer");
    lessonContainer.innerHTML="";
    lessonsData.forEach(lesson => {
        const newDiv = document.createElement("div");
        newDiv.innerHTML= `
        <button id="lessonBtn-${lesson.level_no}" onclick=loadWords(${lesson.level_no}) class=" btn btn-primary btn-outline my-2 lesson-btn"><i class="fa-solid fa-graduation-cap"></i>Lesson-${lesson.level_no}</button>
        `
        lessonContainer.appendChild(newDiv);
    })
}


const removeActive = () => {
    const allBtn = document.querySelectorAll(".lesson-btn")
    allBtn.forEach(btn=> btn.classList.remove("active"))
}




const loadWords=(id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(data=> {
        removeActive()
        const btn = document.getElementById(`lessonBtn-${id}`)
        btn.classList.add("active")
        showWords(data.data)
    })
}


const showWords=(words)=>{
    const wordContainer = document.getElementById("wordContainer")
    wordContainer.innerHTML="";
    // console.log(words.length);
   
      if (words.length === 0){
        const newDiv = document.createElement("div");
        newDiv.classList.add("col-span-3")
        newDiv.innerHTML = `
            <div class="bg-gray-100 rounded-sm p-10 m-3 col-span-3">
           
               <img class="mx-auto" src="/assets/alert-error.png">
                <h2 class="text-3xl text-gray-500 font-semibold bangla text-center mx-auto mb-4">
                    No Words There
                </h2>
           
           
        </div>
        `
        wordContainer.append(newDiv)
    }
 
 
    words.forEach(word=>{
        const newDiv = document.createElement("div");
        // const modal = document.getElementById("my_modal_3");
       
       
        newDiv.innerHTML=`
        <div class="bg-white rounded-sm p-10 m-3">
            <div>
                <h2 class="text-3xl text-black text-center font-bold mb-2">${word.word}</h2>
            <p class="font-xl text-center mb-2">Meaning/Pronounciation</p>
            <h2 class="text-lg text-gray-800 font-semibold bangla text-center mb-2">"${word.meaning}/${word.pronunciation}"</h2>
            </div>
            <div class="flex justify-between mt-5">
                <button onclick="loadDetails(${word.id})" class="px-3 py-2 bg-blue-50 rounded-sm text-blue-950 cursor-pointer"><i class="fa-solid fa-circle-question"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="cursor-pointer px-3 py-2 bg-blue-50 rounded-sm text-blue-950"><i class="fa-solid fa-volume-low"></i></button>
            </div>
        </div>
        `
        wordContainer.appendChild(newDiv)
    })
}




const loadDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const res = await fetch(url);
    const details = await res.json();
    const modal = document.getElementById("word_modal");
    showDetails(details.data);
    modal.showModal();


}


const deatilsContainer = document.getElementById("detailsContainer");
// console.log(deatilsContainer);


const showDetails = (details) => {
   
    const conatiner = document.getElementById("detailsContainer");
    console.log(conatiner);
    conatiner.innerHTML= `<div class="p-6">
    <h2 class="text-2xl font-semibold"> ${details.word} (🎤:${details.pronunciation})</h2>
    <p class="text-lg mt-3 font-semibold">Meaning</p>
    <p class="text-lg mt-1 bangla">${details.meaning}</p>
    <p class="text-lg mt-3 font-semibold">Example</p>
    <p class="text-lg mt-1 bangla">${details.sentence}</p>
    <p class="text-lg mt-3 font-semibold">Synonyms</p>
    <div class="mt-2">
        ${synonyms(details.synonyms)}
    </div>

    </div>`
}

const synonyms = (arr) =>{
    const createElement = arr.map(element =>
        `<span class="btn btn-primary btn-soft">${element}</span>`
    )
    return(createElement.join(" "));
}







function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}




document.getElementById("sBtn").addEventListener("click", ()=>{
    const inputValue = document.getElementById("sInput");
    const filteredValue = inputValue.value.trim().toLowerCase();
    console.log(filteredValue);
    const allWords = "https://openapi.programming-hero.com/api/words/all"
    fetch(allWords)
    .then(res=>res.json())
    .then(data=>{
        // console.log(data.data);
        const allWords = data.data
        const filter = allWords.filter(word => word.word.toLowerCase().includes(filteredValue));
        console.log(filter);
        showWords(filter)


    })
   
})

