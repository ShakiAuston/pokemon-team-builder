document.getElementById("search-btn").addEventListener("click", function() {
    const pokemonName = document.getElementById("pokemon-input").value.toLowerCase();
    searchPokemon(pokemonName);
});
let team = [];
function searchPokemon(name) {
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayPokemon(data);
        })
        .catch(error => {
            document.getElementById("error-message").textContent = "Pokémon not found. Please try again.";
        });
}
function displayPokemon(data) {
    document.getElementById("error-message").textContent = "";
    
    const card = document.getElementById("pokemon-card");
    
    card.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}" />
        <h2>${data.name}</h2>
        <p>Type: ${data.types.map(t => t.type.name).join(", ")}</p>
        <p>HP: ${data.stats[0].base_stat}</p>
        <p>Attack: ${data.stats[1].base_stat}</p>
        <p>Defense: ${data.stats[2].base_stat}</p>
        <button id="add-btn">Add to Team</button>
    `;

    document.getElementById("add-btn").addEventListener("click", function() {
        addToTeam(data);
    });
}
function addToTeam(pokemon) {
    if (team.length >= 6) {
        document.getElementById("error-message").textContent = "Your team is full.";
        return;
    }

    if (team.find(p => p.name === pokemon.name)) {
        document.getElementById("error-message").textContent = "That Pokémon is already on your team.";
        return;
    }

    team.push(pokemon);
    document.getElementById("team-count").textContent = team.length;
    document.getElementById("error-message").textContent = "";
    renderTeam();
}
function renderTeam() {
    const container = document.getElementById("team-container");
    container.innerHTML = "";

    team.forEach(function(pokemon, index) {
        const slot = document.createElement("div");
        slot.className = "team-slot";

        slot.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
            <p>${pokemon.name}</p>
            <button onclick="removeFromTeam(${index})">Remove</button>
        `;

        container.appendChild(slot);
    });
}
function removeFromTeam(index) {
    team.splice(index, 1);
    document.getElementById("team-count").textContent = team.length;
    renderTeam();
}