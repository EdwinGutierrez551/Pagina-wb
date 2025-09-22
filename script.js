const games = [
    {
        title: "Cyberpunk 2077",
        price: "29,99€",
        img: "https://www.destructoid.com/wp-content/uploads/2024/03/cyberpunk-2077-best-open-world-games.jpg?quality=75",
        url: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/"
    },
    {
        title: "The Witcher 3: Wild Hunt",
        price: "19,99€",
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png",
        url: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/"
    },
    {
        title: "Red Dead Redemption 2",
        price: "39,99€",
        img: "https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Jl4oBSq.png",
        url: "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/"
    },
    {
        title: "Among Us",
        price: "3,99€",
        img: "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000036098/758ab0b61205081da2466386940752c70e0e5ea43bd39e8b9b13eaa455c69b7e",
        url: "https://store.steampowered.com/app/945360/Among_Us/"
    },
    {
        title: "DOOM Eternal",
        price: "24,99€",
        img: "https://www.theouterhaven.net/wp-content/uploads/2020/02/doom-eternal-2020-top-625x352-1.jpg",
        url: "https://store.steampowered.com/app/782330/DOOM_Eternal/"
    },
    {
        title: "Minecraft",
        price: "23,99€",
        img: "https://xboxwire.thesourcemediaassets.com/sites/4/15YR_Free_Cape-1-7cbcb0739e3df57534ec-9063efed017354d1b1c3.jpg",
        url: "https://www.minecraft.net/es-es/choose-your-game"
    }
];

const gamesContainer = document.getElementById('gamesContainer');

function displayGames(games) {
    const container = document.getElementById('gamesContainer');

    games.forEach(game => {
        const card = document.createElement('a');
        card.className = 'game-card';
        card.href = game.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.innerHTML = `
            <img src="${game.img}" />
            <h3>${game.title}</h3>
            <p>${game.price}</p>
        `;
        container.appendChild(card);
    });
}

displayGames(games);

function toggleContact() {
    const contactSection = document.getElementById('contact');
    
    // Alternar la clase 'visible' para mostrar o esconder la sección
    contactSection.classList.toggle('visible');
    
    // Desplazar hacia la sección de contacto si es visible
    if (contactSection.classList.contains('visible')) {
        contactSection.scrollIntoView({ behavior: "smooth" });
    }
}