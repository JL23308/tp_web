let db = '';
let resultat = document.getElementById('resultat');
let openRequest = indexedDB.open('db', 1);

openRequest.onupgradeneeded = function () {
	db = openRequest.result;
	// si l'objet de stockage users n'existe pas on le cree
	if (!db.objectStoreNames.contains('users')) {
		db.createObjectStore('users', {keyPath: 'id'});
	}
};

openRequest.onerror = function () {
	alert('Impossible d\'accéder à IndexedDB');
};

openRequest.onsuccess = function () {
	db = openRequest.result;
	resultat.textContent = 'Base ouverte (version ' + db.version + ')';
	afficherListe();
};

// renvoie l'objet de stockage users dans une nouvelle transaction
function getStore(mode) {
	let transaction = db.transaction('users', mode);
	transaction.oncomplete = afficherListe;
	return transaction.objectStore('users');
}

function lireFormulaire() {
	return {
		id: Number(document.getElementById('id').value),
		prenom: document.getElementById('prenom').value,
		mail: document.getElementById('mail').value,
		inscription: new Date()
	};
}

function afficherListe() {
	let users = db.transaction('users', 'readonly').objectStore('users');
	let requete = users.getAll();

	requete.onsuccess = function () {
		let tbody = document.getElementById('liste');
		tbody.innerHTML = '';
		requete.result.forEach(function (u) {
			let tr = document.createElement('tr');
			[u.id, u.prenom, u.mail, u.inscription.toLocaleString()].forEach(function (val) {
				let td = document.createElement('td');
				td.textContent = val;
				tr.appendChild(td);
			});
			tbody.appendChild(tr);
		});
	};
}

// add() echoue si la clef existe deja
document.getElementById('btnAjouter').addEventListener('click', function () {
	let ajout = getStore('readwrite').add(lireFormulaire());
	ajout.onsuccess = function () {
		resultat.textContent = 'Utilisateur ajouté avec la clef ' + ajout.result;
	};
	ajout.onerror = function (e) {
		resultat.textContent = 'Erreur : ' + ajout.error;
		e.preventDefault(); // sinon la transaction est annulee avec une erreur dans la console
	};
});

// put() remplace si la clef existe
document.getElementById('btnModifier').addEventListener('click', function () {
	let modif = getStore('readwrite').put(lireFormulaire());
	modif.onsuccess = function () {
		resultat.textContent = 'Utilisateur ' + modif.result + ' enregistré (put)';
	};
	modif.onerror = function () {
		resultat.textContent = 'Erreur : ' + modif.error;
	};
});

document.getElementById('btnLire').addEventListener('click', function () {
	let id = Number(document.getElementById('id').value);
	let lire = getStore('readonly').get(id);
	lire.onsuccess = function () {
		if (lire.result) {
			resultat.textContent = 'Nom de l\'utilisateur ' + id + ' : ' + lire.result.prenom;
			document.getElementById('prenom').value = lire.result.prenom;
			document.getElementById('mail').value = lire.result.mail;
		} else {
			resultat.textContent = 'Aucun utilisateur avec l\'id ' + id;
		}
	};
	lire.onerror = function () {
		resultat.textContent = 'Erreur : ' + lire.error;
	};
});

document.getElementById('btnSupprimer').addEventListener('click', function () {
	let id = Number(document.getElementById('id').value);
	let supprimer = getStore('readwrite').delete(id);
	supprimer.onsuccess = function () {
		resultat.textContent = 'Utilisateur ' + id + ' supprimé de la base de données';
	};
	supprimer.onerror = function () {
		resultat.textContent = 'Erreur : ' + supprimer.error;
	};
});
