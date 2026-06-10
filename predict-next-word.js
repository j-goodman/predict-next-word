// Write a function called predictNextWord that takes in a sentence, plus a word, and tells the user what word is most likely to come next.

// For example:

const sentence = "On weekends I usually go for a walk in the park near my house, and I usually stop for coffee afterwards. I usually go with a friend, but sometimes I go alone."

// This should return "go", because 2 out of 3 times the word "usually" appeared in the sentence, the next word was "go".

// Make it non-case-sensitive ("On" == "on" == "ON")

// If there's more than one equally likely word, just return one of them. If there's no next word info available, return an empty string.

const getMostCommonWord = (listOfWords) => {
    const frequency = {}
    listOfWords.forEach(word => {
        if (frequency[word]) {
            frequency[word] += 1
        } else {
            frequency[word] = 1
        }
    })
    let mostFrequentWord = listOfWords[0]
    for (const word in frequency) {
        if (frequency[word] > frequency[mostFrequentWord]) {
            mostFrequentWord = word
        }
    }
    return mostFrequentWord
}

const predictNextWord = (inputText, selectedWord) => {
    let words = inputText.split(" ")
    let tokenRecords = {}

    words = words.map(word => {
        word = word.toLowerCase()
        word = word.split(".")[0]
        word = word.split(",")[0]
        return word.trim()
    })

    words.forEach((word, index) => {
        if (tokenRecords[word]) {
            tokenRecords[word].followingWords.push(words[index + 1])
        } else {
            tokenRecords[word] = {
                token: word,
                followingWords: [words[index + 1]]
            }
        }
    })

    const selectedToken = tokenRecords[selectedWord]
    return getMostCommonWord(selectedToken.followingWords)
}

predictNextWord(sentence, "usually")