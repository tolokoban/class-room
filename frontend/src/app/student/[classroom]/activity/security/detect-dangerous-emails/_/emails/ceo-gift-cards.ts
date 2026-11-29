import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_CEO_GIFT_CARDS: FakeEmail = {
  id: "ceo-gift-cards",
  attack: "ceo-fraud",
  context: {
    fr: "Mme Rochat est la directrice de votre centre de formation continue. Vous êtes le ou la représentant·e des participants de votre cours.",
    en: "Mrs Rochat is the director of your continuing-education training centre. You are the class representative of your course.",
    de: "Frau Rochat ist die Direktorin Ihres Weiterbildungszentrums. Sie vertreten die Teilnehmenden Ihres Kurses.",
    it: "La signora Rochat è la direttrice del Suo centro di formazione continua. Lei è il/la rappresentante dei partecipanti del Suo corso.",
  },
  date: "2026-11-26T10:03",
  from: {
    name: "Nathalie Rochat - Direction",
    address: "direction.etablissement.vd@gmail.com",
  },
  to: [STUDENT],
  subject: {
    fr: "Urgent et confidentiel",
    en: "Urgent and confidential",
    de: "Dringend und vertraulich",
    it: "Urgente e confidenziale",
  },
  html: {
    fr: `<p>Bonjour Camille,</p>
<p>Je suis en réunion toute la matinée et je ne peux pas téléphoner. J'ai besoin de votre aide pour une chose urgente.</p>
<p>Pour les cadeaux de la remise des certificats, pouvez-vous acheter <b>4 cartes Google Play de 50 CHF</b> au kiosque, gratter les codes et me les envoyer en réponse à ce mail ?
Je vous rembourse demain sans faute.</p>
<p>Surtout, n'en parlez à personne, c'est une surprise pour les participants.</p>
<p>Merci beaucoup, je compte sur vous.<br>N. Rochat<br>Envoyé de mon iPhone</p>`,
    en: `<p>Hello Camille,</p>
<p>I'm in a meeting all morning and I can't make phone calls. I need your help with something urgent.</p>
<p>For the gifts of the certificate ceremony, could you buy <b>4 Google Play cards of CHF 50</b> at the kiosk, scratch the codes and send them to me in reply to this email?
I'll pay you back tomorrow without fail.</p>
<p>Above all, don't tell anyone, it's a surprise for the participants.</p>
<p>Thanks a lot, I'm counting on you.<br>N. Rochat<br>Sent from my iPhone</p>`,
    de: `<p>Guten Tag Camille</p>
<p>Ich bin den ganzen Morgen in einer Sitzung und kann nicht telefonieren. Ich brauche Ihre Hilfe für etwas Dringendes.</p>
<p>Können Sie für die Geschenke der Zertifikatsfeier <b>4 Google-Play-Karten zu 50 CHF</b> am Kiosk kaufen, die Codes freirubbeln und sie mir als Antwort auf diese Mail schicken?
Ich zahle Ihnen das Geld morgen ganz sicher zurück.</p>
<p>Sagen Sie bitte niemandem etwas davon, es ist eine Überraschung für die Teilnehmenden.</p>
<p>Vielen Dank, ich zähle auf Sie.<br>N. Rochat<br>Von meinem iPhone gesendet</p>`,
    it: `<p>Buongiorno Camille,</p>
<p>Sono in riunione tutta la mattina e non posso telefonare. Ho bisogno del Suo aiuto per una cosa urgente.</p>
<p>Per i regali della consegna dei certificati, può comprare <b>4 carte Google Play da 50 CHF</b> al chiosco, grattare i codici e mandarmeli rispondendo a questa e-mail?
La rimborso domani senza fallo.</p>
<p>Mi raccomando, non lo dica a nessuno, è una sorpresa per i partecipanti.</p>
<p>Grazie mille, conto su di Lei.<br>N. Rochat<br>Inviato da iPhone</p>`,
  },
  explanation: {
    fr: `**Dangereux** : arnaque au président (*fraude au CEO*), une forme d'ingénierie sociale.

- Le message vient d'une adresse \`@gmail.com\`, pas de l'adresse officielle du centre de formation \`@eduvaud.ch\`. N'importe qui peut écrire « Nathalie Rochat - Direction » comme nom d'affichage.
- Il combine les trois leviers classiques : l'autorité (la directrice), l'urgence et le secret (« n'en parlez à personne »).
- L'escroc évite tout contact direct (« je ne peux pas téléphoner ») pour que vous ne puissiez pas vérifier.
- Les cartes cadeaux sont de l'argent impossible à tracer ou à récupérer : c'est le moyen de paiement préféré des escrocs. Un centre de formation ne paie jamais ses cadeaux ainsi.

Si vous envoyiez les codes, les escrocs dépenseraient immédiatement les 200 CHF, et personne ne vous rembourserait.

**Bon réflexe :** vérifiez par un autre moyen : passez au secrétariat ou parlez directement à la directrice, sans utiliser les coordonnées données dans le mail.`,
    en: `**Dangerous**: CEO fraud, a form of social engineering.

- The message comes from a \`@gmail.com\` address, not from the training centre's official address \`@eduvaud.ch\`. Anyone can type "Nathalie Rochat - Direction" as a display name.
- It combines the three classic levers: authority (the director), urgency and secrecy ("don't tell anyone").
- The scammer avoids any direct contact ("I can't make phone calls") so that you cannot check.
- Gift cards are money that cannot be traced or recovered: they are the scammers' favourite means of payment. A training centre never pays for its gifts this way.

If you sent the codes, the scammers would spend the CHF 200 immediately, and nobody would pay you back.

**Good habit:** check through another channel: go to the secretariat or talk to the director directly, without using the contact details given in the email.`,
    de: `**Gefährlich**: CEO-Betrug (*Chef-Masche*), eine Form von Social Engineering.

- Die Nachricht kommt von einer \`@gmail.com\`-Adresse, nicht von der offiziellen Adresse des Weiterbildungszentrums \`@eduvaud.ch\`. Jeder kann «Nathalie Rochat - Direction» als Anzeigenamen eintippen.
- Sie kombiniert die drei klassischen Hebel: Autorität (die Direktorin), Dringlichkeit und Geheimhaltung («sagen Sie niemandem etwas»).
- Der Betrüger vermeidet jeden direkten Kontakt («kann nicht telefonieren»), damit Sie nichts überprüfen können.
- Geschenkkarten sind Geld, das man weder zurückverfolgen noch zurückholen kann: das Lieblingszahlungsmittel von Betrügern. Ein Weiterbildungszentrum bezahlt seine Geschenke nie so.

Wenn Sie die Codes schicken würden, gäben die Betrüger die 200 CHF sofort aus, und niemand würde sie Ihnen zurückzahlen.

**Richtiges Verhalten:** Prüfen Sie über einen anderen Weg: Gehen Sie ins Sekretariat oder sprechen Sie direkt mit der Direktorin, ohne die Kontaktangaben aus der Mail zu verwenden.`,
    it: `**Pericoloso**: truffa del CEO (*frode del capo*), una forma di ingegneria sociale.

- Il messaggio arriva da un indirizzo \`@gmail.com\`, non dall'indirizzo ufficiale del centro di formazione \`@eduvaud.ch\`. Chiunque può scrivere «Nathalie Rochat - Direction» come nome visualizzato.
- Combina le tre leve classiche: l'autorità (la direttrice), l'urgenza e il segreto («non lo dica a nessuno»).
- Il truffatore evita ogni contatto diretto («non posso telefonare») perché Lei non possa verificare.
- Le carte regalo sono denaro impossibile da rintracciare o da recuperare: è il mezzo di pagamento preferito dai truffatori. Un centro di formazione non paga mai i regali così.

Se inviasse i codici, i truffatori spenderebbero subito i 200 CHF, e nessuno glieli rimborserebbe.

**Buona abitudine:** verifichi tramite un altro canale: passi in segreteria o parli direttamente con la direttrice, senza usare i recapiti indicati nella e-mail.`,
  },
};
