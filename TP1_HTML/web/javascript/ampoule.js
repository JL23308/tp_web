//
// Nom : ampoule.js
//
// Description :
//		Allume ou éteint l'ampoule à chaque clic sur l'image
//

function OnOffAmpoule()
{
	let image = document.getElementById("myImage");

	// search renvoie -1 si "bulboff" n'est pas trouvé dans le src
	if (image.src.search("bulboff") != -1)
	{
		image.src = "images/pic_bulbon.gif";
	}
	else
	{
		image.src = "images/pic_bulboff.gif";
	}
}
