function generate_word_count(text){
    //makes array of word char matches and returns the length of the array
    let word_count = text.match(/\w+/g).length;
    return word_count;
}

const word_count = generate_word_count(document.body.innerText);
document.querySelector("#word-count").textContent = 'Word Count: ' + word_count; 