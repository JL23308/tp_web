let htmlElt = document.querySelector('html');
let bgColor = document.getElementById('bgtheme');

function updateBg() {
	let bg = localStorage.getItem('bgtheme');
	htmlElt.style.backgroundColor = '#' + bg;
	bgColor.value = bg;
}

function setBg() {
	// on n'enregistre que si c'est bien 6 caracteres hexa
	if (!bgColor.checkValidity()) {
		return;
	}
	localStorage.setItem('bgtheme', bgColor.value);
	updateBg();
}

if (localStorage.getItem('bgtheme')) {
	updateBg();
} else {
	setBg();
}

bgColor.addEventListener('change', setBg);

document.getElementById('btnReset').addEventListener('click', function () {
	localStorage.removeItem('bgtheme');
	bgColor.value = 'FAFAFA';
	setBg();
});

// declenche dans les AUTRES onglets quand le localStorage change
window.addEventListener('storage', function (e) {
	if (e.key === 'bgtheme' && e.newValue) {
		updateBg();
	}
});
