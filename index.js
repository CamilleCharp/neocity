const init = async () => {
    const file = await fetch('./infos.json')
    const infos = await file.json()

    return infos;
}

const setUp = async () => {
    const infos = await init();

    // Reading list
    const readingList = document.querySelector('.reading-list');
    const currentlyReading = infos.currentlyReading
    currentlyReading.forEach((item) => addListItmem(readingList, item));

    // Watchlist
    const watchList = document.querySelector('.watching-list');
    const currentlyWatching = infos.currentlyWatching
    currentlyWatching.forEach((item) => addListItmem(watchList, item));

    // Playing list
    const playingList = document.querySelector('.playing-list');
    const currentlyPlaying = infos.currentlyPlaying
    currentlyPlaying.forEach((item) => addListItmem(playingList, item));

    // Latest reviews
    const latestReviewsList = document.getElementById('latest-reviews-list');
    const [reviews] = await aggregate();
    reviews.forEach((article) => { addListItmem(latestReviewsList, toFirstLetterUpperCase(article.category) + " - " + article.title); });


    console.log(infos)
};

const addListItmem = (list, item) => {
    const listItem = document.createElement('li');
    listItem.textContent = item;
    list.appendChild(listItem);
}

const toFirstLetterUpperCase = str => str.charAt(0).toUpperCase() + str.slice(1);


setUp();