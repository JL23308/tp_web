let champNom = document.getElementById('nom');
let champValeur = document.getElementById('valeur');
let champJours = document.getElementById('jours');
let resultat = document.getElementById('resultat');

// cree ou modifie un cookie (meme nom = on ecrase l'ancien)
function setCookie(nom, valeur, jours) {
	let date = new Date(Date.now() + jours * 86400000);
	document.cookie = nom + '=' + encodeURIComponent(valeur)
		+ '; path=/; expires=' + date.toUTCString() + '; samesite=lax';
}

function getCookie(nom) {
	let cookies = document.cookie.split('; ');
	for (let i = 0; i < cookies.length; i++) {
		let morceaux = cookies[i].split('=');
		if (morceaux[0] === nom) {
			return decodeURIComponent(morceaux[1]);
		}
	}
	return null;
}

// pour supprimer on met une date d'expiration dans le passe
function deleteCookie(nom) {
	document.cookie = nom + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
}

document.getElementById('btnCreer').addEventListener('click', function () {
	setCookie(champNom.value, champValeur.value, champJours.value);
	resultat.textContent = 'Cookie "' + champNom.value + '" enregistré pour ' + champJours.value + ' jour(s)';
});

document.getElementById('btnLire').addEventListener('click', function () {
	let val = getCookie(champNom.value);
	if (val === null) {
		resultat.textContent = 'Pas de cookie "' + champNom.value + '"';
	} else {
		resultat.textContent = champNom.value + ' = ' + val;
	}
});

document.getElementById('btnSupprimer').addEventListener('click', function () {
	deleteCookie(champNom.value);
	resultat.textContent = 'Cookie "' + champNom.value + '" supprimé';
});

document.getElementById('btnListe').addEventListener('click', function () {
	if (document.cookie === '') {
		resultat.textContent = 'Aucun cookie';
	} else {
		resultat.textContent = document.cookie;
	}
});
