const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

const cityInfo = document.getElementById('cityInfo');
const attractionsResult = document.getElementById('attractionsResult');
const itineraryResult = document.getElementById('itineraryResult');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert('Please enter a city name');
        return;
    }

    fetchCityInfo(city);
    fetchAttractions(city);
});

async function fetchCityInfo(city) {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('City not found');

        const data = await response.json();
        cityInfo.innerHTML = `
            <h3>${data.title}</h3>
            <p>${data.extract}</p>
            ${data.thumbnail ? `<img src="${data.thumbnail.source}" alt="${data.title}">` : ''}
        `;
    } catch (error) {
        cityInfo.innerHTML = `<p style="color:red">${error.message}</p>`;
    }
}

async function fetchAttractions(city) {
    // Search Wikipedia for tourist attractions
    const searchUrl = `https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=${encodeURIComponent(city + " tourist attractions")}&format=json`;

    try {
        const response = await fetch(searchUrl);
        if (!response.ok) throw new Error('Attractions not found');

        const data = await response.json();
        const top5 = data.query.search.slice(0, 5);

        attractionsResult.innerHTML = top5.map(item => `
            <p><a href="https://en.wikipedia.org/?curid=${item.pageid}" target="_blank">${item.title}</a></p>
        `).join('');

        generateItinerary(top5);
    } catch (error) {
        attractionsResult.innerHTML = `<p style="color:red">${error.message}</p>`;
    }
}

function generateItinerary(attractions) {
    if (!attractions.length) {
        itineraryResult.innerHTML = `<p>No attractions available</p>`;
        return;
    }

    itineraryResult.innerHTML = `
        <ul>
            <li>Morning: Visit ${attractions[0].title}</li>
            <li>Afternoon: Visit ${attractions[1] ? attractions[1].title : attractions[0].title}</li>
            <li>Evening: Explore ${attractions[2] ? attractions[2].title : attractions[0].title}</li>
        </ul>
    `;
}
