let dictionary = [];

// Load JSON file
fetch("frenchWords.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("JSON file not found!");
        }

        return response.json();
    })
    .then(data => {
        dictionary = data;
        displayWords();

        console.log("Dictionary loaded:", dictionary);
    })
    .catch(error => {
        console.error("Error:", error);
    });

// Search button
document.getElementById("searchButton").addEventListener("click", function () {

    let keyword = document.getElementById("searchInput").value.toLowerCase().trim();

    let result = dictionary.find(word =>
        word.french.toLowerCase() === keyword
    );

    let searchResult = document.getElementById("searchResult");

    if (result) {
        searchResult.innerHTML = "<h1>" + result.french + "</h1><span class='badge text-bg-dark'>" + result.type + "</span><h3>Meaning: </h3>" + result.english + "<h3>Example: </h3>" + result.example + "<h3>Source: </h3>" + "<a href='" + result.source + "' target='_blank'>" + result.source + "</a>";
    } else {
        searchResult.innerHTML = "<p>Word not found!</p>";
    }

});

function displayWords() {

    let wordList = document.getElementById("wordList");

    wordList.innerHTML = "";

    dictionary.forEach(word => {
        wordList.innerHTML += "<div class='col'><h2><span class='badge text-bg-dark'>" + word.french + "</span></h2></div>";
    });

}

document.getElementById("clearButton").addEventListener("click", function () {

    document.getElementById("searchInput").value = "";

    document.getElementById("searchResult").innerHTML = "";

});