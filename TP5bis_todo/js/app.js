function todoApp() {
	return {
		// preferences utilisateur
		darkMode: false,
		dyslexie: false,

		// donnees metier
		taches: [],
		nouvelle: '',

		init() {
			// localStorage ne stocke que des chaines -> on compare a 'true'
			this.darkMode = localStorage.getItem('theme') === 'dark';
			this.dyslexie = localStorage.getItem('dyslexie') === 'true';
			this.taches = JSON.parse(localStorage.getItem('taches')) || [];

			this.$watch('darkMode', value => {
				localStorage.setItem('theme', value ? 'dark' : 'light');
				// copie dans un cookie, il serait envoye au serveur a chaque requete
				setCookie('theme', value ? 'dark' : 'light', 30);
			});
			this.$watch('dyslexie', value => {
				localStorage.setItem('dyslexie', value ? 'true' : 'false');
			});
			// $watch d'Alpine 3 surveille aussi l'interieur du tableau (case cochee)
			this.$watch('taches', () => this.sauverTaches());
		},

		sauverTaches() {
			localStorage.setItem('taches', JSON.stringify(this.taches));
		},

		ajouter() {
			let texte = this.nouvelle.trim();
			if (texte === '') {
				return;
			}
			this.taches.push({ id: Date.now(), texte: texte, faite: false });
			this.nouvelle = '';
		},

		supprimer(id) {
			this.taches = this.taches.filter(t => t.id !== id);
		},

		supprimerFaites() {
			this.taches = this.taches.filter(t => !t.faite);
		},

		// remet les preferences par defaut (localStorage + cookie)
		reinitialiserPrefs() {
			this.darkMode = false;
			this.dyslexie = false;
			localStorage.removeItem('theme');
			localStorage.removeItem('dyslexie');
			deleteCookie('theme');
		},

		get nbFaites() {
			return this.taches.filter(t => t.faite).length;
		},

		get nbRestantes() {
			return this.taches.length - this.nbFaites;
		},

		get pourcentage() {
			if (this.taches.length === 0) {
				return 0;
			}
			return Math.round(this.nbFaites * 100 / this.taches.length);
		}
	};
}
