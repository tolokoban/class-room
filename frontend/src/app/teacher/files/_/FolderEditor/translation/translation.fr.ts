const FR = {
  name: "Nom du dossier",
  rename: "Renommer",
  private: "Dossier privé : seul le formateur le voit, avec tout son contenu",
  inheritedPrivate: "Ce dossier est déjà privé, car l'un de ses dossiers parents l'est.",
  subFolder: "Nouveau sous-dossier",
  create: "Créer",
  delete: "Supprimer le dossier",
  deleteConfirm: "Supprimer définitivement le dossier « $1 » et ses sous-dossiers ?",
  deleteConfirmFiles:
    "Supprimer définitivement le dossier « $1 », ses sous-dossiers et ses $2 fichier(s) ?",
} satisfies Record<string, string>;

export default FR;
