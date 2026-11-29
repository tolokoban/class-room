import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const BUTTON =
  "display:inline-block;background:#25d366;color:#fff;padding:.6em 1.4em;border-radius:2em;text-decoration:none;font-weight:bold";
const HEADER = "background:#075e54;color:#fff;padding:.5em 1em;margin:0";
const URL = "https://whatsapp-gold.app/download/WhatsAppGold.apk";

export const EMAIL_WHATSAPP_GOLD: FakeEmail = {
  id: "whatsapp-gold",
  attack: "spyware",
  context: {
    fr: "Vous utilisez WhatsApp tous les jours sur votre téléphone Android.",
    en: "You use WhatsApp every day on your Android phone.",
    de: "Sie benutzen WhatsApp jeden Tag auf Ihrem Android-Handy.",
    it: "Lei usa WhatsApp tutti i giorni sul Suo telefono Android.",
  },
  date: "2026-11-21T19:12",
  from: { name: "WhatsApp", address: "update@whatsapp-gold.app" },
  to: [STUDENT],
  subject: {
    fr: "✨ Nouveau : WhatsApp Gold, la version VIP est enfin disponible !",
    en: "✨ New: WhatsApp Gold, the VIP version is finally available!",
    de: "✨ Neu: WhatsApp Gold, die VIP-Version ist endlich da!",
    it: "✨ Novità: WhatsApp Gold, la versione VIP è finalmente disponibile!",
  },
  html: {
    fr: `<h2 style="${HEADER}">WhatsApp Gold ✨</h2>
<p>Bonjour,</p>
<p>Tu as été sélectionné pour essayer en avant-première <b>WhatsApp Gold</b>, la version VIP réservée à nos meilleurs utilisateurs !</p>
<ul>
<li>👻 Cache le « vu » et ton statut « en ligne »</li>
<li>🗑️ Lis les messages <b>supprimés</b> par tes contacts</li>
<li>👀 Découvre <b>qui a regardé ton profil</b></li>
<li>🎨 Plus de 100 thèmes exclusifs</li>
</ul>
<p>Offre limitée aux 1000 premiers utilisateurs, c'est gratuit !</p>
<p style="text-align:center"><a href="${URL}" style="${BUTTON}">Télécharger WhatsApp Gold</a></p>
<p>Tu peux aussi installer le fichier joint directement sur ton téléphone.</p>
<p>L'équipe WhatsApp</p>`,
    en: `<h2 style="${HEADER}">WhatsApp Gold ✨</h2>
<p>Hi,</p>
<p>You have been selected to try <b>WhatsApp Gold</b> before everyone else, the VIP version reserved for our best users!</p>
<ul>
<li>👻 Hide "seen" and your "online" status</li>
<li>🗑️ Read the messages <b>deleted</b> by your contacts</li>
<li>👀 Find out <b>who viewed your profile</b></li>
<li>🎨 More than 100 exclusive themes</li>
</ul>
<p>Offer limited to the first 1000 users, it's free!</p>
<p style="text-align:center"><a href="${URL}" style="${BUTTON}">Download WhatsApp Gold</a></p>
<p>You can also install the attached file directly on your phone.</p>
<p>The WhatsApp Team</p>`,
    de: `<h2 style="${HEADER}">WhatsApp Gold ✨</h2>
<p>Hallo,</p>
<p>Du wurdest ausgewählt, um <b>WhatsApp Gold</b> als Erste/r auszuprobieren, die VIP-Version nur für unsere besten Nutzer!</p>
<ul>
<li>👻 Verstecke «gelesen» und deinen «online»-Status</li>
<li>🗑️ Lies die von deinen Kontakten <b>gelöschten</b> Nachrichten</li>
<li>👀 Finde heraus, <b>wer dein Profil angeschaut hat</b></li>
<li>🎨 Über 100 exklusive Designs</li>
</ul>
<p>Angebot nur für die ersten 1000 Nutzer, es ist gratis!</p>
<p style="text-align:center"><a href="${URL}" style="${BUTTON}">WhatsApp Gold herunterladen</a></p>
<p>Du kannst auch die angehängte Datei direkt auf deinem Handy installieren.</p>
<p>Dein WhatsApp-Team</p>`,
    it: `<h2 style="${HEADER}">WhatsApp Gold ✨</h2>
<p>Ciao,</p>
<p>Sei stato selezionato per provare in anteprima <b>WhatsApp Gold</b>, la versione VIP riservata ai nostri migliori utenti!</p>
<ul>
<li>👻 Nascondi il «visto» e il tuo stato «online»</li>
<li>🗑️ Leggi i messaggi <b>cancellati</b> dai tuoi contatti</li>
<li>👀 Scopri <b>chi ha guardato il tuo profilo</b></li>
<li>🎨 Più di 100 temi esclusivi</li>
</ul>
<p>Offerta limitata ai primi 1000 utenti, è gratis!</p>
<p style="text-align:center"><a href="${URL}" style="${BUTTON}">Scarica WhatsApp Gold</a></p>
<p>Puoi anche installare il file allegato direttamente sul tuo telefono.</p>
<p>Il team di WhatsApp</p>`,
  },
  attachments: [{ name: "WhatsAppGold_v4.2.apk", size: 18_874_368 }],
  explanation: {
    fr: `**Dangereux** : logiciel espion (*spyware*).

- L'adresse \`update@whatsapp-gold.app\` n'appartient pas à WhatsApp, et WhatsApp n'envoie jamais ce genre d'e-mail : les mises à jour passent par le Play Store.
- Les fonctions promises (lire les messages supprimés, voir qui regarde votre profil) sont trop belles pour être vraies : elles n'existent pas dans WhatsApp.
- Le bouton mène à \`whatsapp-gold.app/download/WhatsAppGold.apk\` et la pièce jointe \`WhatsAppGold_v4.2.apk\` est aussi un \`.apk\` : une application à installer en dehors des magasins officiels.
- « Offre limitée aux 1000 premiers » : on vous pousse à vous dépêcher.

Si vous installiez cette application, ce serait un logiciel espion : il lirait vos messages, vos contacts, vos photos, pourrait écouter par le micro, suivre votre position et voler vos codes de connexion.

**Bon réflexe :** installez vos applications uniquement depuis Google Play ou l'App Store.`,
    en: `**Dangerous**: spyware.

- The address \`update@whatsapp-gold.app\` does not belong to WhatsApp, and WhatsApp never sends this kind of email: updates come through the Play Store.
- The promised features (reading deleted messages, seeing who views your profile) are too good to be true: they do not exist in WhatsApp.
- The button goes to \`whatsapp-gold.app/download/WhatsAppGold.apk\` and the attachment \`WhatsAppGold_v4.2.apk\` is also an \`.apk\`: an app to install outside the official stores.
- "Offer limited to the first 1000": they push you to hurry.

If you installed this app, it would be spyware: it would read your messages, contacts and photos, could listen through the microphone, track your location and steal your login codes.

**Good habit:** install apps only from Google Play or the App Store.`,
    de: `**Gefährlich**: Spionagesoftware (*Spyware*).

- Die Adresse \`update@whatsapp-gold.app\` gehört nicht zu WhatsApp, und WhatsApp verschickt nie solche E-Mails: Updates kommen über den Play Store.
- Die versprochenen Funktionen (gelöschte Nachrichten lesen, sehen, wer Ihr Profil anschaut) sind zu schön, um wahr zu sein: Es gibt sie in WhatsApp nicht.
- Der Button führt zu \`whatsapp-gold.app/download/WhatsAppGold.apk\`, und der Anhang \`WhatsAppGold_v4.2.apk\` ist auch eine \`.apk\`: eine App, die ausserhalb der offiziellen Stores installiert wird.
- «Nur für die ersten 1000»: Man drängt Sie, sich zu beeilen.

Wenn Sie diese App installieren würden, wäre es eine Spionagesoftware: Sie würde Ihre Nachrichten, Kontakte und Fotos lesen, könnte über das Mikrofon mithören, Ihren Standort verfolgen und Ihre Zugangscodes stehlen.

**Richtiges Verhalten:** Installieren Sie Apps nur aus Google Play oder dem App Store.`,
    it: `**Pericoloso**: software spia (*spyware*).

- L'indirizzo \`update@whatsapp-gold.app\` non appartiene a WhatsApp, e WhatsApp non invia mai questo tipo di e-mail: gli aggiornamenti passano dal Play Store.
- Le funzioni promesse (leggere i messaggi cancellati, vedere chi guarda il Suo profilo) sono troppo belle per essere vere: in WhatsApp non esistono.
- Il pulsante porta a \`whatsapp-gold.app/download/WhatsAppGold.apk\` e anche l'allegato \`WhatsAppGold_v4.2.apk\` è un \`.apk\`: un'app da installare al di fuori degli store ufficiali.
- «Offerta limitata ai primi 1000»: La spingono a sbrigarsi.

Se installasse questa app, sarebbe un software spia: leggerebbe i Suoi messaggi, i contatti e le foto, potrebbe ascoltare dal microfono, seguire la Sua posizione e rubare i Suoi codici di accesso.

**Buona abitudine:** installi le app solo da Google Play o dall'App Store.`,
  },
};
