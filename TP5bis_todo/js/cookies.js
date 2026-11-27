// fonctions de gestion des cookies (partie 7 du TP)

function setCookie(name, value, days) {
	let maxAge = days * 24 * 60 * 60;
	document.cookie = name + '=' + encodeURIComponent(value)
		+ '; max-age=' + maxAge + '; path=/; samesite=lax';
}

function getCookie(name) {
	let cookies = document.cookie.split('; ');
	for (let c of cookies) {
		let [cle, val] = c.split('=');
		if (cle === name) {
			return decodeURIComponent(val);
		}
	}
	return null;
}

function deleteCookie(name) {
	document.cookie = name + '=; max-age=0; path=/';
}
