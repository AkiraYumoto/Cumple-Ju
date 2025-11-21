const video = document.querySelector('video');

video.addEventListener('play', () => {
    bloquearHorizontal();
});
video.addEventListener('fullscreenchange', (event) => {
    if (document.fullscreenElement){
        bloquearHorizontal();
    }else{
        screen.orientation.unlock();
    }
})

async function bloquearHorizontal() {
    try {
        if (screen.orientation && screen.orientation.lock) {
            await screen.orientation.lock('landscape');
            console.log('Pantalla bloqueada en horizontal')
        }
    } catch (error) {
        console.log('No se puede rotar' + error)
    }
}