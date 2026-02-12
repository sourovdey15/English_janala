console.log("Hello World");
// Checking Username And Code 
function checkingUserNCode() {
    const userName = document.getElementById('userName').value;
    const loginCode = document.getElementById('loginCode').value;
    if (!userName) {
        alert('Please Enter User Name');
    }
    else if (loginCode === '123') {
        localStorage.setItem('userName', userName);
        // alert('Login Successful');
        // -----
        document.getElementById('bannerArea').classList.add('hidden');
        document.getElementById('mainContainer').classList.remove('hidden');
        document.getElementById('scrollToTop').classList.remove('hidden');
    }
    else {
        alert('Enter a Valid Code');
    }
};

// Scroll To Section 
function moveToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: 'smooth'
    });
};

// Dynamic Buttons ---
function loadAllBtns() {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => dynamicBtns(data.data))
};
function dynamicBtns(allBts) {
    // 
    const btnContainer = document.getElementById('btnContainer');
    for (btn of allBts) {
        const newBtn = document.createElement('div');
        newBtn.innerHTML = `
         <button id="btn-${btn.level_no}" onclick="filterByLesson(${btn.level_no})" class="btn btn-outline text-[#422AD5]"><i class="fa-solid fa-book-open"></i>Lesson ${btn.level_no}</button>
        `
        btnContainer.appendChild(newBtn);
    }
};
loadAllBtns();

// Filer by Lessons 
function filterByLesson(btnid) {
    const dynamicUrl = `https://openapi.programming-hero.com/api/level/${btnid}`;
    fetch(dynamicUrl)
        .then(res => res.json())
        .then(data => wordsToShow(data.data))
}





// Getting All Words
function getWords() {
    fetch('https://openapi.programming-hero.com/api/words/all')
        .then(res => res.json())
        .then(words => wordsToShow(words.data))
}

function wordsToShow(allWords) {
    const wordContainer = document.getElementById('wordContainer');
    if (allWords.length == 0) {
        // -------------
        const wordContainer = document.getElementById('wordContainer');
        wordContainer.innerHTML = `
             <div class="text-center space-y-4" id="noContents">
                    <i class="fa-solid fa-triangle-exclamation  text-4xl"></i>
                    <h4 class="text-gray-600 text-xs">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h4>
                    <h2 class="font-semibold text-2xl">নেক্সট Lesson এ যান</h2>
             </div>
        `
        document.getElementById('wordContainer').classList.remove('grid');
        console.log(wordContainer);
        return;
    }
    wordContainer.innerHTML = " "
    for (const words of allWords) { 
        document.getElementById('wordContainer').classList.add('grid');
        const wordsDiv = document.createElement('div');
        wordsDiv.innerHTML = `
            <div class="word-Container bg-white rounded p-5  " >
                <div class="">
                    <div class="space-y-2 mb-5 text-center">
                        <h4 class="font-bold text-xl">${words.word}</h4>
                        <p>Meaning/Pronunciation</p>
                        <h4 class="font-semibold text-xl">${words.meaning} / ${words.pronunciation} </h4>
                    </div>
                    <div class="icon-area flex justify-between">
                        <i onClick="getWordsDetails(${words.id})" class="fa-solid fa-circle-info bg-slate-200 p-2 rounded"></i>
                        <i onClick="speckWord(${words.word})" class="fa-solid fa-volume-high bg-slate-200 p-2 rounded"></i>
                    </div>
                </div>
            </div>
        `
        wordContainer.appendChild(wordsDiv);
    }
    
};
// Speck Word
    function speckWord(data) {
        console.log(data);
    }
// Fetch Details Data
function getWordsDetails(wordId) {
    fetch(`https://openapi.programming-hero.com/api/word/${wordId}`)
        .then(res => res.json())
        .then(res => showWordDetails(res.data)) 
}



// Getting Words Details 
function showWordDetails(getWordID) {
    console.log(getWordID.word);
    my_modal_2.showModal()
    const modalContainer = document.getElementById('modalContainer');
    modalContainer.innerHTML = ` 
        <div class="space-y-4">
            <h3 class="font-bold text-xl">${getWordID.word} (  <i class="fa-solid fa-microphone"></i>   :${getWordID.meaning})</h3>
            <div>
                <h4 class="font-semibold ">Meaning</h4>
                <h5>${getWordID.meaning}</h5>
            </div>
            <div>
                <h4 class="font-semibold ">Example</h4>
                <h5>${getWordID.sentence}</h5>
            </div>
            <div >
                <h4 class="font-semibold mb-2">সমার্থক শব্দ গুলো</h4>
                <div id="synonyms" class="space-x-2">

                </div>
            </div>
        </div>
    `
    const synonyms = getWordID.synonyms;
    for (const synonym of synonyms) {
        const getSynonymsID = document.getElementById("synonyms");
        const cyBtn = document.createElement('button');
        cyBtn.innerText = synonym;
        cyBtn.className = 'btn btn-outline';
        getSynonymsID.appendChild(cyBtn);
    }

    
}


// getWords();



