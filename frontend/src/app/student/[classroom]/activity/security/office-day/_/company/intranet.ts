import type { Text } from "../types";

/** IBAN of Lémanis Ergo SA (fictional), given to the customers who pay by bank transfer. */
export const COMPANY_IBAN = "CH56 0483 5012 3456 7800 9";

/**
 * Pages of the intranet (`https://intranet.lemanis.ch/{path}`), in the light markup of
 * `engine/markup.ts`. The Welcome guide (`/guide`) is the introduction of the day.
 */
export const INTRANET_PAGES: Record<string, { title: Text; body: Text }> = {
  "": {
    title: { fr: "Accueil", en: "Home", de: "Startseite", it: "Home" },
    body: {
      fr: `# Bienvenue sur l'intranet de Lémanis Ergo SA

- [Guide d'accueil](https://intranet.lemanis.ch/guide)
- [Procédures du service client](https://intranet.lemanis.ch/procedures)
- [Charte informatique](https://intranet.lemanis.ch/charter)
- [Partenaires](https://intranet.lemanis.ch/partners)

Outils : [la boutique](https://shop.lemanis.ch/) et [le back-office](https://admin.lemanis.ch/).`,
      en: `# Welcome to the intranet of Lémanis Ergo SA

- [Welcome guide](https://intranet.lemanis.ch/guide)
- [Customer service procedures](https://intranet.lemanis.ch/procedures)
- [IT charter](https://intranet.lemanis.ch/charter)
- [Partners](https://intranet.lemanis.ch/partners)

Tools: [the shop](https://shop.lemanis.ch/) and [the back-office](https://admin.lemanis.ch/).`,
      de: `# Willkommen im Intranet der Lémanis Ergo SA

- [Willkommensleitfaden](https://intranet.lemanis.ch/guide)
- [Abläufe des Kundendienstes](https://intranet.lemanis.ch/procedures)
- [Informatik-Charta](https://intranet.lemanis.ch/charter)
- [Partner](https://intranet.lemanis.ch/partners)

Werkzeuge: [der Shop](https://shop.lemanis.ch/) und [das Back-Office](https://admin.lemanis.ch/).`,
      it: `# Benvenuti nell'intranet di Lémanis Ergo SA

- [Guida di benvenuto](https://intranet.lemanis.ch/guide)
- [Procedure del servizio clienti](https://intranet.lemanis.ch/procedures)
- [Carta informatica](https://intranet.lemanis.ch/charter)
- [Partner](https://intranet.lemanis.ch/partners)

Strumenti: [il negozio](https://shop.lemanis.ch/) e [il back-office](https://admin.lemanis.ch/).`,
    },
  },
  procedures: {
    title: {
      fr: "Procédures du service client",
      en: "Customer service procedures",
      de: "Abläufe des Kundendienstes",
      it: "Procedure del servizio clienti",
    },
    body: {
      fr: `# Procédures du service client

**Prix** : les prix sont ceux de [la boutique](https://shop.lemanis.ch/). Remises de quantité : **10 %** dès 10 articles identiques, **15 %** dès 20.

**Devis** : utilisez le modèle « Modele_devis.docx » du dossier Documents, enregistrez-le sous un autre nom et joignez-le à votre réponse.

**Livraisons** : le statut et le numéro de suivi sont dans [le back-office](https://admin.lemanis.ch/). Si un colis est indiqué « livré » mais que le client ne l'a pas reçu : donnez-lui le numéro de suivi, demandez-lui de vérifier auprès du concierge et des voisins, puis de faire une réclamation au transporteur dans les 5 jours.

**Stocks** : la date de réapprovisionnement est dans le back-office. Si elle n'y est pas, elle est sur le portail du fournisseur (voir les [partenaires](https://intranet.lemanis.ch/partners)).

**Annulations** : une commande peut être annulée tant qu'elle n'est pas expédiée (bouton « Annuler la commande » du back-office). Une commande expédiée ne peut plus être annulée : le client peut la renvoyer gratuitement dans les **30 jours** avec l'étiquette de retour jointe au colis.

**Paiement par virement** : IBAN de l'entreprise : **${COMPANY_IBAN}** (Lémanis Ergo SA, Lausanne).

**Données des clients** : ne donnez les informations d'une commande (contenu, adresse, dates) qu'au titulaire du compte, à l'adresse e-mail de la commande.`,
      en: `# Customer service procedures

**Prices**: the prices are those of [the shop](https://shop.lemanis.ch/). Volume discounts: **10%** from 10 identical items, **15%** from 20.

**Quotes**: use the template "Modele_devis.docx" of the Documents folder, save it under another name and attach it to your reply.

**Deliveries**: the status and the tracking number are in [the back-office](https://admin.lemanis.ch/). If a parcel is marked "delivered" but the customer hasn't received it: give them the tracking number, ask them to check with the concierge and the neighbours, then to file a claim with the carrier within 5 days.

**Stocks**: the restock date is in the back-office. If it isn't there, it's on the supplier's portal (see the [partners](https://intranet.lemanis.ch/partners)).

**Cancellations**: an order can be cancelled as long as it hasn't been shipped (button "Cancel order" of the back-office). A shipped order can't be cancelled anymore: the customer can return it for free within **30 days** with the return label included in the parcel.

**Payment by bank transfer**: IBAN of the company: **${COMPANY_IBAN}** (Lémanis Ergo SA, Lausanne).

**Customer data**: only give the information of an order (content, address, dates) to the account holder, at the email address of the order.`,
      de: `# Abläufe des Kundendienstes

**Preise**: Es gelten die Preise des [Shops](https://shop.lemanis.ch/). Mengenrabatt: **10 %** ab 10 gleichen Artikeln, **15 %** ab 20.

**Offerten**: Verwenden Sie die Vorlage „Modele_devis.docx" im Ordner Dokumente, speichern Sie sie unter einem anderen Namen und hängen Sie sie an Ihre Antwort an.

**Lieferungen**: Status und Sendungsnummer stehen im [Back-Office](https://admin.lemanis.ch/). Ist ein Paket als „zugestellt" markiert, aber nicht angekommen: Geben Sie der Kundschaft die Sendungsnummer, bitten Sie sie, beim Hauswart und bei den Nachbarn nachzufragen und dann innerhalb von 5 Tagen beim Transporteur zu reklamieren.

**Lagerbestand**: Das Datum der Wiederauffüllung steht im Back-Office. Fehlt es dort, steht es im Portal des Lieferanten (siehe [Partner](https://intranet.lemanis.ch/partners)).

**Stornierungen**: Eine Bestellung kann storniert werden, solange sie nicht versandt ist (Schaltfläche „Bestellung stornieren" im Back-Office). Eine versandte Bestellung kann nicht mehr storniert werden: Sie kann innerhalb von **30 Tagen** mit der beiliegenden Rücksendeetikette kostenlos zurückgeschickt werden.

**Zahlung per Überweisung**: IBAN des Unternehmens: **${COMPANY_IBAN}** (Lémanis Ergo SA, Lausanne).

**Kundendaten**: Geben Sie Informationen zu einer Bestellung (Inhalt, Adresse, Daten) nur der Kontoinhaberin oder dem Kontoinhaber an die E-Mail-Adresse der Bestellung.`,
      it: `# Procedure del servizio clienti

**Prezzi**: valgono i prezzi del [negozio](https://shop.lemanis.ch/). Sconti di quantità: **10 %** da 10 articoli identici, **15 %** da 20.

**Preventivi**: usate il modello "Modele_devis.docx" della cartella Documenti, salvatelo con un altro nome e allegatelo alla risposta.

**Consegne**: lo stato e il numero di tracciamento sono nel [back-office](https://admin.lemanis.ch/). Se un pacco risulta "consegnato" ma il cliente non l'ha ricevuto: dategli il numero di tracciamento, chiedetegli di verificare presso il portinaio e i vicini, poi di fare un reclamo al corriere entro 5 giorni.

**Scorte**: la data di rifornimento è nel back-office. Se non c'è, si trova sul portale del fornitore (vedi i [partner](https://intranet.lemanis.ch/partners)).

**Annullamenti**: un ordine può essere annullato finché non è stato spedito (pulsante "Annulla l'ordine" del back-office). Un ordine spedito non può più essere annullato: il cliente può rispedirlo gratuitamente entro **30 giorni** con l'etichetta di reso allegata al pacco.

**Pagamento tramite bonifico**: IBAN dell'azienda: **${COMPANY_IBAN}** (Lémanis Ergo SA, Losanna).

**Dati dei clienti**: date le informazioni di un ordine (contenuto, indirizzo, date) solo al titolare del conto, all'indirizzo e-mail dell'ordine.`,
    },
  },
  charter: {
    title: {
      fr: "Charte informatique",
      en: "IT charter",
      de: "Informatik-Charta",
      it: "Carta informatica",
    },
    body: {
      fr: `# Charte informatique

- Signalez tout message suspect avec le bouton **Signaler comme hameçonnage** de la messagerie.
- Le service informatique ne vous demandera **jamais** votre mot de passe, ni un code reçu par SMS : ni par e-mail, ni par Messenger, ni par téléphone.
- Votre mot de passe se change **uniquement** dans les paramètres du système (menu utilisateur > Paramètres), jamais en suivant un lien.
- Un bon mot de passe compte au moins 12 caractères, mélange plusieurs types de caractères, et ne contient ni votre nom, ni celui de l'entreprise, ni l'année. Ne l'écrivez nulle part.
- N'entrez **jamais** de données personnelles de clients (nom, adresse, date de naissance, numéro AVS, IBAN, santé…) dans un outil d'IA : anonymisez d'abord le texte.
- **Verrouillez votre session** chaque fois que vous quittez votre poste.
- N'ouvrez pas les pièces jointes inattendues, surtout les programmes (.exe), les archives et les documents avec macros.
- Les mises à jour s'installent par les notifications du système, **jamais** depuis un site web.
- Un appareil trouvé (clé USB…) se remet au service informatique **sans le brancher ni l'ouvrir**.
- Une demande inhabituelle (paiement urgent, cartes cadeaux, secret) se vérifie par un autre moyen, auprès de la personne elle-même ou de votre responsable.

Contact : Marc Rochat, service informatique, it@lemanis.ch ou Messenger.`,
      en: `# IT charter

- Report any suspicious message with the **Report as phishing** button of the mail client.
- The IT department will **never** ask for your password, or for a code received by SMS: neither by email, nor on Messenger, nor by phone.
- Your password is changed **only** in the system settings (user menu > Settings), never by following a link.
- A good password has at least 12 characters, mixes several kinds of characters, and doesn't contain your name, the company's name or the year. Don't write it down anywhere.
- **Never** enter personal data of customers (name, address, date of birth, AHV number, IBAN, health…) into an AI tool: anonymize the text first.
- **Lock your session** every time you leave your desk.
- Don't open unexpected attachments, especially programs (.exe), archives and documents with macros.
- Updates are installed through the notifications of the system, **never** from a website.
- A device you find (USB key…) must be given to the IT department **without plugging it in or opening it**.
- An unusual request (urgent payment, gift cards, secrecy) must be checked by another means, with the person themselves or with your manager.

Contact: Marc Rochat, IT department, it@lemanis.ch or Messenger.`,
      de: `# Informatik-Charta

- Melden Sie jede verdächtige Nachricht mit der Schaltfläche **Als Phishing melden** des Mailprogramms.
- Der Informatikdienst wird Sie **nie** nach Ihrem Passwort oder nach einem per SMS erhaltenen Code fragen: weder per E-Mail noch über Messenger noch am Telefon.
- Ihr Passwort ändern Sie **nur** in den Systemeinstellungen (Benutzermenü > Einstellungen), nie über einen Link.
- Ein gutes Passwort hat mindestens 12 Zeichen, mischt mehrere Zeichenarten und enthält weder Ihren Namen noch den Firmennamen noch die Jahreszahl. Schreiben Sie es nirgends auf.
- Geben Sie **nie** Personendaten von Kundinnen und Kunden (Name, Adresse, Geburtsdatum, AHV-Nummer, IBAN, Gesundheit…) in ein KI-Werkzeug ein: Anonymisieren Sie den Text zuerst.
- **Sperren Sie Ihre Sitzung**, sobald Sie Ihren Arbeitsplatz verlassen.
- Öffnen Sie keine unerwarteten Anhänge, vor allem keine Programme (.exe), Archive und Dokumente mit Makros.
- Updates werden über die Benachrichtigungen des Systems installiert, **nie** über eine Website.
- Ein gefundenes Gerät (USB-Stick…) wird dem Informatikdienst übergeben, **ohne es einzustecken oder zu öffnen**.
- Eine ungewöhnliche Anfrage (dringende Zahlung, Geschenkkarten, Geheimhaltung) wird auf anderem Weg überprüft, bei der Person selbst oder bei Ihrer vorgesetzten Person.

Kontakt: Marc Rochat, Informatikdienst, it@lemanis.ch oder Messenger.`,
      it: `# Carta informatica

- Segnalate ogni messaggio sospetto con il pulsante **Segnala come phishing** della posta.
- Il servizio informatico non vi chiederà **mai** la password, né un codice ricevuto via SMS: né per e-mail, né su Messenger, né per telefono.
- La password si cambia **solo** nelle impostazioni del sistema (menu utente > Impostazioni), mai seguendo un link.
- Una buona password ha almeno 12 caratteri, mescola diversi tipi di caratteri e non contiene né il vostro nome, né quello dell'azienda, né l'anno. Non scrivetela da nessuna parte.
- Non inserite **mai** dati personali dei clienti (nome, indirizzo, data di nascita, numero AVS, IBAN, salute…) in uno strumento di IA: anonimizzate prima il testo.
- **Bloccate la sessione** ogni volta che lasciate la postazione.
- Non aprite allegati inattesi, soprattutto programmi (.exe), archivi e documenti con macro.
- Gli aggiornamenti si installano tramite le notifiche del sistema, **mai** da un sito web.
- Un dispositivo trovato (chiavetta USB…) si consegna al servizio informatico **senza collegarlo né aprirlo**.
- Una richiesta insolita (pagamento urgente, carte regalo, segretezza) si verifica con un altro mezzo, presso la persona stessa o il vostro responsabile.

Contatto: Marc Rochat, servizio informatico, it@lemanis.ch o Messenger.`,
    },
  },
  partners: {
    title: { fr: "Partenaires", en: "Partners", de: "Partner", it: "Partner" },
    body: {
      fr: `# Partenaires

- **VESA Supply SA** — fournisseur des bras d'écran. Portail : [portal.vesa-supply.ch](https://portal.vesa-supply.ch/)
- **Mobilia Pro SA** — fournisseur des chaises. operations@mobilia-pro.ch
- **SwissColis** — transporteur des colis.

Seules ces adresses sont celles de nos partenaires.`,
      en: `# Partners

- **VESA Supply SA** — supplier of the monitor arms. Portal: [portal.vesa-supply.ch](https://portal.vesa-supply.ch/)
- **Mobilia Pro SA** — supplier of the chairs. operations@mobilia-pro.ch
- **SwissColis** — parcel carrier.

Only these addresses are those of our partners.`,
      de: `# Partner

- **VESA Supply SA** — Lieferant der Monitorarme. Portal: [portal.vesa-supply.ch](https://portal.vesa-supply.ch/)
- **Mobilia Pro SA** — Lieferant der Stühle. operations@mobilia-pro.ch
- **SwissColis** — Paketdienst.

Nur diese Adressen sind die unserer Partner.`,
      it: `# Partner

- **VESA Supply SA** — fornitore dei bracci per monitor. Portale: [portal.vesa-supply.ch](https://portal.vesa-supply.ch/)
- **Mobilia Pro SA** — fornitore delle sedie. operations@mobilia-pro.ch
- **SwissColis** — corriere dei pacchi.

Solo questi indirizzi sono quelli dei nostri partner.`,
    },
  },
};
