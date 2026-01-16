playTxt = '▶ Slušaj uživo';
stopTxt = '□ Zaustavi radio, ne mogu više!';

function togglePlaystate(e, media, button = undefined, react = false) {
	btn = (e.target.childElementCount !== 0) ? e.target : e.target.parentElement;
	btn = button !== undefined ? button : btn;
	if (media.paused) {
		if (react) {
			media.play().then(
				(result) => btn.innerHTML = stopTxt,
				(error) => window.alert('Došlo je do greške. Pokušaj ponovo!') 
			);
		}
	} else {
		if (react) {
			media.pause();
			tmp = media.currentSrc;
			media.src = '';
			media.load();
			media.src = tmp;
		}
		btn.innerHTML = playTxt;
	}
}

document.addEventListener('DOMContentLoaded', (event) => {
	stream = document.getElementById('stream');
	playBtn = document.getElementById('stream-toggle');
	playBtn.addEventListener('click', (e) => togglePlaystate(e, stream, playBtn, true));
});