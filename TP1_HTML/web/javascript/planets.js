//
// Nom : planets.js
//
// Description :
//		Image map des planètes (exemple w3schools corrigé) :
//		- le texte par défaut revient sur onmouseout
//		- l'image de la planète s'affiche à côté au lieu d'ouvrir une page
//

const TEXTE_DEFAUT = "MOUSE over the sun and the planets and see the different descriptions.";

function writeText(txt)
{
	document.getElementById("desc").innerHTML = txt;
}

function writeDefault()
{
	writeText(TEXTE_DEFAUT);
	hidePlanet();
}

function showPlanet(fichier)
{
	let zoom = document.getElementById("zoom");
	zoom.src = "images/" + fichier;
	zoom.style.visibility = "visible";
}

function hidePlanet()
{
	let zoom = document.getElementById("zoom");
	zoom.removeAttribute("src");
	zoom.style.visibility = "hidden";
}
