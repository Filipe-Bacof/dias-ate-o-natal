const urlRobertoCarlos = "https://www.youtube.com/embed/mh6RDxfylZg?si=l5BtbjIyfhRniy2a&autoplay=1";
const urlNoiteFeliz = "https://www.youtube.com/embed/RWAZDCuFClk?autoplay=1";
const urlAquiNaoExisteNatal = "https://www.youtube.com/embed/KyJWLRDU_Pc?autoplay=1";

const mutar = (url: string) => `${url}&mute=1`;

const urlRobertoCarlosMutada = mutar(urlRobertoCarlos);

export {
    urlRobertoCarlos,
    urlRobertoCarlosMutada,
    urlNoiteFeliz,
    urlAquiNaoExisteNatal,
    mutar,
}
