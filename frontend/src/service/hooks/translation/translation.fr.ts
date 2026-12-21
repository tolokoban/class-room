const FR = {
  // Generic errors (frontend/src/service/calls/service.ts)
  all1: "Format de réponse inattendu.",

  // user/login
  all10101: "Données invalides.",
  all10102: "Identifiant inconnu ou mot de passe erroné.",

  // class/add
  all20101: "Données invalides.",
  all20102: "Ce code est déjà utilisé par une autre classe.",
  all20103: "Erreur de base de données lors de la création de la classe.",
  all20401: "Données invalides.",
  all20402: "Cette classe n'existe pas.",
  all20403: "Vous n'êtes pas le propriétaire de cette classe.",
  all20404: "Erreur de base de données lors de la suppression de la classe.",
  all20501: "Données invalides.",
  all20502: "Cette classe n'existe pas.",
  all20503: "Vous n'êtes pas le propriétaire de cette classe.",
  all20504: "Erreur de base de données lors du partage d'écran.",
  all20601: "Données invalides.",
  all20602: "Cette classe n'existe pas.",

  // activity/result-set
  all30101: "Données invalides.",
  all30102: "Cette classe n'existe pas.",
  all30103: "Ce pseudo est déjà utilisé sur un autre ordinateur.",
  all30104: "Erreur de base de données lors de l'enregistrement du résultat.",

  // activity/result-all
  all30201: "Données invalides.",
  all30202: "Cette classe n'existe pas.",
  all30203: "Vous n'êtes pas le propriétaire de cette classe.",

  // activity/clear
  all30301: "Données invalides.",
  all30302: "Cette classe n'existe pas.",
  all30303: "Vous n'êtes pas le propriétaire de cette classe.",
  all30304: "Erreur de base de données lors de la suppression des résultats.",

  // activity/current
  all30401: "Données invalides.",
  all30402: "Cette classe n'existe pas.",

  // activity/current-set
  all30501: "Données invalides.",
  all30502: "Cette classe n'existe pas.",
  all30503: "Vous n'êtes pas le propriétaire de cette classe.",
  all30504: "Erreur de base de données lors du choix de l'activité courante.",

  // activity/result-get
  all30601: "Données invalides.",
  all30602: "Cette classe n'existe pas.",
  all30603: "Ce pseudo est déjà utilisé sur un autre ordinateur.",
  all30604: "Erreur de base de données lors de la lecture du résultat.",

  // activity/tree-get
  all30701: "Données invalides.",
  all30702: "Cette classe n'existe pas.",
  all30703: "Vous n'êtes pas le propriétaire de cette classe.",

  // activity/tree-set
  all30801: "Données invalides.",
  all30802: "Cette classe n'existe pas.",
  all30803: "Vous n'êtes pas le propriétaire de cette classe.",
  all30804: "Erreur de base de données lors de l'enregistrement des dossiers ouverts.",

  // room/enter
  all40101: "Données invalides.",
  all40102: "Cette classe n'existe pas.",
  all40103: "Erreur de base de données lors de l'entrée dans la classe.",

  // room/students
  all40201: "Données invalides.",
  all40202: "Cette classe n'existe pas.",
  all40203: "Vous n'êtes pas le propriétaire de cette classe.",

  // Erreurs HTTP
  all413: "Le fichier est trop volumineux pour le serveur.",

  // file/delete
  all50301: "Données invalides.",
  all50302: "Ce fichier n'existe pas.",
  all50303: "Vous n'êtes pas le propriétaire de ce fichier.",
  all50304: "Erreur de base de données lors de la suppression du fichier.",

  // file/notes-get
  all50601: "Données invalides.",
  all50602: "Cette classe n'existe pas.",
  all50603: "Vous n'êtes pas le propriétaire de cette classe.",

  // file/notes-set
  all50701: "Données invalides.",
  all50702: "Cette classe n'existe pas.",
  all50703: "Vous n'êtes pas le propriétaire de cette classe.",
  all50704: "Erreur de base de données lors de l'enregistrement des notes.",

  // file/upload-init
  all50801: "Données invalides.",
  all50802: "Ce dossier n'existe pas.",
  all50803: "Ce fichier n'existe pas.",
  all50804: "Vous n'êtes pas le propriétaire de ce dossier.",
  all50805:
    "Un fichier ou un dossier porte déjà ce nom dans ce dossier. Pour remplacer un fichier, utilisez le bouton de remplacement.",
  all50807: "Le nouveau fichier doit être du même type que celui qu'il remplace.",
  all50808: "Le fichier est trop volumineux (100 Mo au maximum).",
  all50809: "Pas assez de place sur le serveur, ou impossible d'y enregistrer le fichier.",
  all50810: "Erreur de base de données lors de l'envoi du fichier.",

  // file/upload-chunk
  all50901: "Données invalides.",
  all50902: "Cet envoi de fichier n'existe pas (ou a expiré).",
  all50903: "Morceau de fichier invalide.",
  all50904: "Impossible d'enregistrer le fichier sur le serveur.",

  // file/upload-complete
  all51001: "Données invalides.",
  all51002: "Cet envoi de fichier n'existe pas (ou a expiré).",
  all51003: "Des morceaux du fichier sont manquants.",
  all51004: "Un fichier ou un dossier porte déjà ce nom dans ce dossier.",
  all51005: "Impossible d'enregistrer le fichier sur le serveur.",
  all51006: "Erreur de base de données lors de l'enregistrement du fichier.",

  // file/folder-create
  all51201: "Données invalides.",
  all51202: "Le dossier parent n'existe pas.",
  all51203: "Vous n'êtes pas le propriétaire du dossier parent.",
  all51204: "Un fichier ou un dossier porte déjà ce nom à cet endroit.",
  all51205: "Erreur de base de données lors de la création du dossier.",

  // file/folder-update
  all51301: "Données invalides.",
  all51302: "Ce dossier n'existe pas.",
  all51303: "Vous n'êtes pas le propriétaire de ce dossier.",
  all51304: "Un fichier ou un dossier porte déjà ce nom à cet endroit.",
  all51305: "Un dossier ne peut pas être déplacé dans lui-même ni dans l'un de ses sous-dossiers.",
  all51306: "Erreur de base de données lors de la modification du dossier.",

  // file/folder-delete
  all51401: "Données invalides.",
  all51402: "Ce dossier n'existe pas.",
  all51403: "Vous n'êtes pas le propriétaire de ce dossier.",
  all51404: "Erreur de base de données lors de la suppression du dossier.",

  // file/folder-assign
  all51501: "Données invalides.",
  all51502: "Ce dossier ou l'une de ces classes n'existe pas.",
  all51503: "Vous n'êtes pas le propriétaire de ce dossier ou de l'une de ces classes.",
  all51504: "Erreur de base de données lors de l'affectation du dossier.",

  // file/update
  all51601: "Données invalides.",
  all51602: "Ce fichier ou ce dossier n'existe pas.",
  all51603: "Vous n'êtes pas le propriétaire de ce fichier ou de ce dossier.",
  all51604: "Un fichier ou un dossier porte déjà ce nom à cet endroit.",
  all51605: "Erreur lors de la modification du fichier.",

  // file/classroom-tree
  all51701: "Données invalides.",
  all51702: "Cette classe n'existe pas.",
  all51703: "Vous n'avez pas accès aux fichiers de cette classe.",

  // file/version
  all51801: "Données invalides.",
  all51802: "Cette classe n'existe pas.",
  all51803: "Vous n'avez pas accès à ces fichiers.",
  // room/enter, room/check, room/seats, room/kick, class/update, written/*
  all20301: "Données invalides.",
  all20302: "Cette classe n'existe pas.",
  all20303: "Vous n'êtes pas le propriétaire de cette classe.",
  all20304: "Ce code est déjà utilisé par une autre classe.",
  all20305: "Erreur de base de données.",
  all40104: "Ce pseudo est déjà utilisé par un autre stagiaire de la classe.",
  all40105: "La classe est complète : demandez à votre formateur.",
  all40301: "Données invalides.",
  all40302: "Cette classe n'existe pas.",
  all40401: "Données invalides.",
  all40402: "Cette classe n'existe pas.",
  all40403: "Vous n'êtes pas le propriétaire de cette classe.",
  all40501: "Données invalides.",
  all40502: "Cette classe n'existe pas.",
  all40503: "Vous n'êtes pas le propriétaire de cette classe.",
  all40504: "Erreur de base de données.",
  all60201: "Données invalides.",
  all60202: "Vous avez déjà une production écrite avec ce nom.",
  all60203: "Erreur de base de données.",
  all60301: "Données invalides.",
  all60302: "Cette production écrite n'existe pas.",
  all60303: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60304: "Vous avez déjà une production écrite avec ce nom.",
  all60305: "Erreur de base de données.",
  all60401: "Données invalides.",
  all60402: "Cette production écrite n'existe pas.",
  all60403: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60404: "Erreur de base de données.",
  all60501: "Données invalides.",
  all60502: "Cette classe n'existe pas.",
  all60503: "Vous n'êtes pas le propriétaire de cette classe.",
  all60504: "Cette production écrite n'existe pas.",
  all60505: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60506: "Cette production écrite est déjà attribuée à cette classe.",
  all60507: "Erreur de base de données.",
  all60601: "Données invalides.",
  all60602: "Cette classe n'existe pas.",
  all60603: "Vous n'êtes pas le propriétaire de cette classe.",
  all60604: "Cette production écrite n'existe pas.",
  all60605: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60606: "Cette production écrite n'est pas attribuée à cette classe.",
  all60607: "Erreur de base de données.",
  all60701: "Données invalides.",
  all60702: "Cette classe n'existe pas.",
  all60703: "Vous n'êtes pas le propriétaire de cette classe.",
  all60801: "Données invalides.",
  all60802: "Cette classe n'existe pas.",
  all60803: "Vous n'êtes pas le propriétaire de cette classe.",
  all60804: "Cette production écrite n'existe pas.",
  all60805: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60806: "Cette production écrite n'est pas attribuée à cette classe.",
  all60807: "Cette action n'est pas possible dans l'état actuel du minuteur.",
  all60808: "Erreur de base de données.",
  all60901: "Données invalides.",
  all60902: "Cette classe n'existe pas.",
  all60903: "Vous n'êtes pas le propriétaire de cette classe.",
  all60904: "Cette production écrite n'existe pas.",
  all60905: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all60906: "Cette production écrite n'est pas attribuée à cette classe.",
  all61001: "Données invalides.",
  all61002: "Cette classe n'existe pas.",
  all61003: "Vous n'êtes pas le propriétaire de cette classe.",
  all61004: "Cette production écrite n'existe pas.",
  all61005: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all61006: "Cette production écrite n'est pas attribuée à cette classe.",
  all61007: "Erreur de base de données.",
  all61301: "Données invalides.",
  all61302: "Cette classe n'existe pas.",
  all61303: "Cette production écrite n'est pas disponible dans cette classe.",
  all61304: "Cette production écrite n'est pas l'activité en cours.",
  all61401: "Données invalides.",
  all61402: "Cette classe n'existe pas.",
  all61403: "Cette production écrite n'est pas disponible dans cette classe.",
  all61404: "Vous n'êtes plus connecté à cette classe.",
  all61405: "L'exercice n'a pas encore commencé.",
  all61406: "Les fichiers de cet exercice ont expiré.",
  all61407: "Ce fichier n'est pas attendu.",
  all61408: "Le fichier est trop volumineux (ou vide).",
  all61409: "Ce type de fichier n'est pas accepté.",
  all61410: "Pas assez de place sur le serveur, ou impossible d'y enregistrer le fichier.",
  all61411: "Erreur de base de données.",
  all61501: "Données invalides.",
  all61502: "Ce téléversement n'existe pas ou a été annulé.",
  all61503: "Morceau de fichier invalide.",
  all61504: "Impossible d'enregistrer le fichier sur le serveur.",
  all61601: "Données invalides.",
  all61602: "Ce téléversement n'existe pas ou a été annulé.",
  all61603: "Le fichier n'a pas été complètement envoyé.",
  all61604: "Ce type de fichier n'est pas accepté.",
  all61605: "Impossible d'enregistrer le fichier sur le serveur.",
  all61606: "Erreur de base de données.",
  all61701: "Données invalides.",
  all61702: "Cette classe n'existe pas.",
  all61703: "Cette production écrite n'est pas disponible dans cette classe.",
  all61704: "Vous n'êtes plus connecté à cette classe.",
  all61705: "Erreur de base de données.",
  all61801: "Données invalides.",
  all61802: "Cette classe n'existe pas.",
  all61803: "Vous n'êtes pas le propriétaire de cette classe.",
  all61804: "La liste des productions écrites de cette classe a changé. Veuillez réessayer.",
  all61805: "Erreur de base de données.",
  all61901: "Données invalides.",
  all61902: "Cette production écrite n'existe pas.",
  all61903: "Vous n'êtes pas le propriétaire de cette production écrite.",
  all61904: "Il y a déjà 20 fichiers joints : supprimez-en un avant d'en ajouter un autre.",
  all61905: "Le fichier est trop volumineux (100 Mo maximum) ou vide.",
  all61906: "Pas assez de place sur le serveur, ou impossible d'y enregistrer le fichier.",
  all61907: "Erreur de base de données.",
  all62001: "Données invalides.",
  all62002: "Ce téléversement n'existe pas ou a été annulé.",
  all62003: "Morceau de fichier invalide.",
  all62004: "Impossible d'enregistrer le fichier sur le serveur.",
  all62101: "Données invalides.",
  all62102: "Ce téléversement n'existe pas ou a été annulé.",
  all62103: "Le fichier n'a pas été complètement envoyé.",
  all62104: "Impossible d'enregistrer le fichier sur le serveur.",
  all62105: "Erreur de base de données.",
  all62201: "Données invalides.",
  all62202: "Ce fichier joint n'existe pas.",
  all62203: "Vous n'êtes pas le propriétaire de ce fichier joint.",
  all62204: "Erreur de base de données.",

  // access/add
  all70101: "Données invalides.",
  all70102: "Erreur de base de données lors de la création de l'accès temporaire.",

  // access/delete
  all70301: "Données invalides.",
  all70302: "Cet accès temporaire n'existe pas.",
  all70303: "Vous n'êtes pas le propriétaire de cet accès temporaire.",
  all70304: "Erreur de base de données lors de la suppression de l'accès temporaire.",

  // access/extend
  all70401: "Données invalides.",
  all70402: "Cet accès temporaire n'existe pas.",
  all70403: "Vous n'êtes pas le propriétaire de cet accès temporaire.",
  all70404: "Erreur de base de données lors de la prolongation de l'accès temporaire.",

  // access/password
  all70701: "Données invalides.",
  all70702: "Cet accès temporaire n'existe pas.",
  all70703: "Vous n'êtes pas le propriétaire de cet accès temporaire.",
  all70704: "Erreur de base de données lors du changement de mot de passe de l'accès temporaire.",

  // access/check
  all70501: "Données invalides.",
  all70502: "Cet accès temporaire n'existe pas.",
  all70503: "Cet accès temporaire a expiré.",

  // access/open
  all70601: "Données invalides.",
  all70602: "Cet accès temporaire n'existe pas.",
  all70603: "Cet accès temporaire a expiré.",
  all70604: "Mot de passe erroné.",

  // presentation/add
  all80201: "Données invalides.",
  all80202: "Ce dossier n'existe pas.",
  all80203: "Vous n'êtes pas le propriétaire de ce dossier.",
  all80204: "Erreur de base de données lors de la création de la présentation.",

  // presentation/update
  all80301: "Données invalides.",
  all80302: "Cette présentation ou ce dossier n'existe pas.",
  all80303: "Vous n'êtes pas le propriétaire de cette présentation ou de ce dossier.",
  all80304: "Erreur de base de données lors de la modification de la présentation.",

  // presentation/delete
  all80401: "Données invalides.",
  all80402: "Cette présentation n'existe pas.",
  all80403: "Vous n'êtes pas le propriétaire de cette présentation.",
  all80404: "Erreur de base de données lors de la suppression de la présentation.",

  // presentation/folder-add
  all80501: "Données invalides.",
  all80502: "Le dossier parent n'existe pas.",
  all80503: "Vous n'êtes pas le propriétaire du dossier parent.",
  all80504: "Erreur de base de données lors de la création du dossier.",

  // presentation/folder-update
  all80601: "Données invalides.",
  all80602: "Ce dossier n'existe pas.",
  all80603: "Vous n'êtes pas le propriétaire de ce dossier.",
  all80604: "Un dossier ne peut pas être déplacé dans lui-même ni dans l'un de ses sous-dossiers.",
  all80605: "Erreur de base de données lors de la modification du dossier.",

  // presentation/folder-delete
  all80701: "Données invalides.",
  all80702: "Ce dossier n'existe pas.",
  all80703: "Vous n'êtes pas le propriétaire de ce dossier.",
  all80704: "Erreur de base de données lors de la suppression du dossier.",

  // presentation/slides
  all80801: "Données invalides.",
  all80802: "Cette présentation n'existe pas.",
  all80803: "Vous n'êtes pas le propriétaire de cette présentation.",

  // presentation/slides-set
  all80901: "Données invalides.",
  all80902: "Cette présentation n'existe pas.",
  all80903: "Vous n'êtes pas le propriétaire de cette présentation.",
  all80904: "Les diapositives ont été modifiées dans un autre onglet.",
  all80905: "Erreur de base de données lors de l'enregistrement des diapositives.",

  // presentation/image-add
  all81001: "Données invalides.",
  all81002: "Cette présentation n'existe pas.",
  all81003: "Vous n'êtes pas le propriétaire de cette présentation.",
  all81004: "Cette image est trop volumineuse.",
  all81005: "Ce type d'image n'est pas pris en charge.",
  all81006: "Impossible d'enregistrer l'image sur le serveur.",
  all81007: "Erreur de base de données lors de l'ajout de l'image.",
  all81008: "L'aperçu de l'image n'est pas valide.",
  all81201: "Données invalides.",
  all81202: "Cette présentation n'existe pas.",
  all81203: "Vous n'êtes pas le propriétaire de cette présentation.",
  all81301: "Données invalides.",
  all81302: "Cette image n'existe pas.",
  all81303: "Vous n'êtes pas le propriétaire de cette image.",
  all81304: "Cette image est trop volumineuse.",
  all81305: "Ce type d'image n'est pas pris en charge.",
  all81306: "Impossible d'enregistrer l'image sur le serveur.",
  all81307: "Erreur de base de données lors du remplacement de l'image.",
  all81308: "L'aperçu de l'image n'est pas valide.",
  all81401: "Données invalides.",
  all81402: "Cette image n'existe pas.",
  all81403: "Vous n'êtes pas le propriétaire de cette image.",
  all81404: "Cette image est utilisée par une diapositive, ou par les styles.",
  all81405: "Erreur de base de données lors de la suppression de l'image.",

  // presentation/broadcast
  all81501: "Données invalides.",
  all81502: "Cette salle de classe n'existe pas.",
  all81503: "Aucune présentation n'est diffusée dans cette salle de classe.",

  // presentation/duplicate
  all81601: "Données invalides.",
  all81602: "Cette présentation n'existe pas.",
  all81603: "Vous n'êtes pas le propriétaire de cette présentation.",
  all81604: "Ce répertoire contient déjà une présentation de ce nom.",
  all81605: "Impossible de copier les images sur le serveur.",
  all81606: "Erreur de base de données lors de la duplication de la présentation.",
} satisfies Record<string, string>;

export default FR;
