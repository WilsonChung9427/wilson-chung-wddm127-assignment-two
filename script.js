const app = {};

app.url = "https://pokeapi.co/api/v2/pokemon/";

app.form = document.forms.searchForm;
app.input = app.form.pokemon;
app.container = document.querySelector('[name="pokemonContainer"]');

app.getPokemon = () => {
    const query = app.input.value.trim().toLowerCase();
    if (!query) return;

    app.clearElements();

    fetch(app.url + query)
        .then(res => {
            if (!res.ok) {
                throw new Error("Pokémon not found");
            }
            return res.json();
        })
        .then(data => {
            app.displayPokemon(data);
        })
        .catch(() => {
            app.container.innerHTML = `<p>No Pokémon found. Try again!</p>`;
        });
};

app.displayPokemon = (pokemon) => {
    app.clearElements();

    const types = pokemon.types.map(t => t.type.name).join(", ");

    const statsList = document.createElement("ul");
    pokemon.stats.forEach(stat => {
        const li = document.createElement("li");
        li.textContent = `${stat.stat.name}: ${stat.base_stat}`;
        statsList.appendChild(li);
    });

    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    card.innerHTML = `
        <h2>${pokemon.name} (#${pokemon.id})</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" width="200">
        <p><strong>Type:</strong> ${types}</p>
        <p><strong>Height:</strong> ${pokemon.height}</p>
        <p><strong>Weight:</strong> ${pokemon.weight}</p>
        <h3>Stats</h3>
    `;

    card.appendChild(statsList);
    app.container.appendChild(card);
};

app.clearElements = () => {
    app.container.innerHTML = "";
};

app.formEvent = () => {
    app.form.addEventListener("submit", (e) => {
        e.preventDefault();
        app.getPokemon();
    });
};

app.init = () => {
    app.formEvent();
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", app.init);
} else {
    app.init();
}