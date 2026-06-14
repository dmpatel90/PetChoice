let cats = [];

const searchBox =
document.getElementById("searchBox");

const originFilter =
document.getElementById("originFilter");

const sortSelect =
document.getElementById("sortSelect");

const resetBtn =
document.getElementById("resetBtn");

const catsContainer =
document.getElementById("catsContainer");

const resultCount =
document.getElementById("resultCount");

fetch("https://api.thecatapi.com/v1/breeds")

.then(response => response.json())

.then(async data => {

    const catsWithImages =
    await Promise.all(

        data.map(async cat => {

            try {

                const imageResponse =
                await fetch(
                `https://api.thecatapi.com/v1/images/search?breed_ids=${cat.id}`
                );

                const imageData =
                await imageResponse.json();

                cat.customImage =
                imageData.length > 0
                ? imageData[0].url
                : "https://placekitten.com/400/300";

            }
            catch(error){

                cat.customImage =
                "https://placekitten.com/400/300";
            }

            return cat;

        })

    );

    cats = catsWithImages;

    loadOrigins();

    displayCats(cats);

})

.catch(error => {

    catsContainer.innerHTML =

    "<h2 style='text-align:center'>Error loading breeds.</h2>";

    console.log(error);

});

function loadOrigins(){

    const origins =

    [...new Set(
        cats.map(cat => cat.origin)
    )];

    origins.sort();

    origins.forEach(origin => {

        const option =
        document.createElement("option");

        option.value = origin;

        option.textContent = origin;

        originFilter.appendChild(option);

    });

}

function displayCats(catList){

    resultCount.innerHTML =
    `Showing ${catList.length} breeds`;

    catsContainer.innerHTML = "";

    if(catList.length === 0){

        catsContainer.innerHTML =

        `
        <div class="noResults">

            <h2>😿 No breeds found</h2>

            <p>
            Try another search term or filter.
            </p>

        </div>
        `;

        return;
    }

    catList.forEach(cat => {

        const card =
        document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

        <img
        src="${cat.customImage}"
        alt="${cat.name}">

        <div class="card-content">

            <h3>${cat.name}</h3>

            <p>
            <strong>🌎 Origin:</strong>
            ${cat.origin}
            </p>

            <p>
            <strong>⏳ Lifespan:</strong>
            ${cat.life_span} years
            </p>

            <p>
            <strong>⚖ Weight:</strong>
            ${cat.weight.metric} kg
            </p>

            <p>
            <strong>😊 Temperament:</strong>
            ${cat.temperament}
            </p>

            <p>
            ${cat.description}...
            </p>

            <button
            class="detailsBtn"
            onclick="showDetails(
            '${cat.name}',
            '${cat.origin}',
            '${cat.life_span}',
            '${cat.temperament}'
            )">

            View Details

            </button>

        </div>

        `;

        catsContainer.appendChild(card);

    });

}

function filterCats(){

    const search =
    searchBox.value.toLowerCase();

    const selectedOrigin =
    originFilter.value;

    let filtered =

    cats.filter(cat => {

        const matchesSearch =

        cat.name
        .toLowerCase()
        .includes(search);

        const matchesOrigin =

        selectedOrigin === "all"

        ||

        cat.origin === selectedOrigin;

        return matchesSearch
        &&
        matchesOrigin;

    });

    if(sortSelect.value === "az"){

        filtered.sort((a,b)=>
        a.name.localeCompare(b.name)
        );

    }

    if(sortSelect.value === "za"){

        filtered.sort((a,b)=>
        b.name.localeCompare(a.name)
        );

    }

    displayCats(filtered);

}

searchBox.addEventListener(
"input",
filterCats
);

originFilter.addEventListener(
"change",
filterCats
);

sortSelect.addEventListener(
"change",
filterCats
);

resetBtn.addEventListener(
"click",
() => {

    searchBox.value = "";

    originFilter.value = "all";

    sortSelect.value = "default";

    displayCats(cats);

});

function showDetails(
name,
origin,
lifespan,
temperament
){

alert(

`Breed: ${name}

Origin: ${origin}

Lifespan: ${lifespan} years

Temperament:
${temperament}`

);

}