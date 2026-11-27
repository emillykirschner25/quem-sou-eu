function revelarSecoes() {
    const elementos = document.querySelectorAll('.reveal');
    const alturaJanela = window.innerHeight;

    elementos.forEach(el => {
        const topoElemento = el.getBoundingClientRect().top;
        if (topoElemento < alturaJanela - 80) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revelarSecoes);
window.addEventListener('load', revelarSecoes);
