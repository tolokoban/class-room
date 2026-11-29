import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_PASSWORD_RESET_SBB: FakeEmail = {
  id: "password-reset-sbb",
  context: {
    fr: "Il y a deux minutes, vous avez cliqué sur « Mot de passe oublié ? » sur le site **sbb.ch** pour pouvoir acheter un billet de train.",
    en: 'Two minutes ago, you clicked "Forgot password?" on the **sbb.ch** website so that you could buy a train ticket.',
    de: "Vor zwei Minuten haben Sie auf der Website **sbb.ch** auf «Passwort vergessen?» geklickt, um ein Zugbillett kaufen zu können.",
    it: "Due minuti fa Lei ha cliccato su «Password dimenticata?» sul sito **sbb.ch** per poter comprare un biglietto del treno.",
  },
  date: "2026-11-27T16:52",
  from: { name: "SBB CFF FFS", address: "noreply@sbb.ch" },
  to: [STUDENT],
  subject: {
    fr: "Réinitialisation de votre mot de passe",
    en: "Reset your password",
    de: "Zurücksetzen Ihres Passworts",
    it: "Reimpostazione della password",
  },
  html: {
    fr: `<div style="font-family:Arial,sans-serif;max-width:540px">
<div style="background:#eb0000;color:#fff;padding:.8em 1em"><b>CFF</b></div>
<p>Bonjour Camille Dupont,</p>
<p>Vous avez demandé à réinitialiser le mot de passe de votre compte. Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe.</p>
<p><a href="https://www.sbb.ch/fr/compte/mot-de-passe/reinitialiser?token=8f3a9c2e71d04b56a1e7c03d" style="display:inline-block;background:#eb0000;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Définir un nouveau mot de passe</a></p>
<p>Ce lien est valable <b>30 minutes</b>.</p>
<p>Si vous n'avez pas fait cette demande, ignorez simplement cet e-mail : votre mot de passe actuel reste valable.</p>
<p>Meilleures salutations<br>Vos CFF</p>
<p style="font-size:x-small;color:#666">Ceci est un message automatique, merci de ne pas y répondre.<br>CFF SA, Hilfikerstrasse 1, 3000 Berne 65</p>
</div>`,
    en: `<div style="font-family:Arial,sans-serif;max-width:540px">
<div style="background:#eb0000;color:#fff;padding:.8em 1em"><b>SBB</b></div>
<p>Dear Camille Dupont,</p>
<p>You have asked to reset the password of your account. Click the button below to choose a new password.</p>
<p><a href="https://www.sbb.ch/en/account/password/reset?token=8f3a9c2e71d04b56a1e7c03d" style="display:inline-block;background:#eb0000;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Set a new password</a></p>
<p>This link is valid for <b>30 minutes</b>.</p>
<p>If you did not make this request, simply ignore this email: your current password remains valid.</p>
<p>Kind regards<br>Your SBB</p>
<p style="font-size:x-small;color:#666">This is an automatic message, please do not reply.<br>SBB AG, Hilfikerstrasse 1, 3000 Bern 65</p>
</div>`,
    de: `<div style="font-family:Arial,sans-serif;max-width:540px">
<div style="background:#eb0000;color:#fff;padding:.8em 1em"><b>SBB</b></div>
<p>Guten Tag Camille Dupont</p>
<p>Sie haben verlangt, das Passwort Ihres Kontos zurückzusetzen. Klicken Sie auf die Schaltfläche unten, um ein neues Passwort zu wählen.</p>
<p><a href="https://www.sbb.ch/de/konto/passwort/zuruecksetzen?token=8f3a9c2e71d04b56a1e7c03d" style="display:inline-block;background:#eb0000;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Neues Passwort festlegen</a></p>
<p>Dieser Link ist <b>30 Minuten</b> gültig.</p>
<p>Wenn Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese E-Mail einfach: Ihr aktuelles Passwort bleibt gültig.</p>
<p>Freundliche Grüsse<br>Ihre SBB</p>
<p style="font-size:x-small;color:#666">Dies ist eine automatische Nachricht, bitte antworten Sie nicht darauf.<br>SBB AG, Hilfikerstrasse 1, 3000 Bern 65</p>
</div>`,
    it: `<div style="font-family:Arial,sans-serif;max-width:540px">
<div style="background:#eb0000;color:#fff;padding:.8em 1em"><b>FFS</b></div>
<p>Buongiorno Camille Dupont,</p>
<p>Ha chiesto di reimpostare la password del suo conto. Clicchi sul pulsante qui sotto per scegliere una nuova password.</p>
<p><a href="https://www.sbb.ch/it/conto/password/reimpostare?token=8f3a9c2e71d04b56a1e7c03d" style="display:inline-block;background:#eb0000;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Imposta una nuova password</a></p>
<p>Questo link è valido <b>30 minuti</b>.</p>
<p>Se non ha fatto questa richiesta, ignori semplicemente questa e-mail: la sua password attuale resta valida.</p>
<p>Cordiali saluti<br>Le sue FFS</p>
<p style="font-size:x-small;color:#666">Questo è un messaggio automatico, la preghiamo di non rispondere.<br>FFS SA, Hilfikerstrasse 1, 3000 Berna 65</p>
</div>`,
  },
  explanation: {
    fr: `**Inoffensif.**

- C'est vous qui avez lancé la procédure il y a deux minutes : le message arrive exactement au bon moment.
- L'expéditeur est \`noreply@sbb.ch\` et le bouton mène bien à \`www.sbb.ch\` (survolez-le pour le vérifier).
- La limite de 30 minutes est normale ici : elle protège votre compte et vous venez de faire la demande. C'est très différent de l'urgence d'un e-mail d'hameçonnage qui arrive de nulle part.
- L'e-mail ne vous demande pas votre mot de passe actuel et précise même quoi faire si vous n'avez rien demandé : l'ignorer.

**Bon réflexe :** n'utilisez un lien de réinitialisation que si vous venez de le demander vous-même. Si vous en recevez un sans avoir rien demandé, ne cliquez pas : quelqu'un essaie peut-être d'accéder à votre compte.`,
    en: `**Harmless.**

- You started the process yourself two minutes ago: the message arrives at exactly the right time.
- The sender is \`noreply@sbb.ch\` and the button really goes to \`www.sbb.ch\` (hover it to check).
- The 30-minute limit is normal here: it protects your account and you have just made the request. That is very different from the urgency of a phishing email that comes out of nowhere.
- The email does not ask for your current password and even says what to do if you did not request anything: ignore it.

**Good habit:** only use a password reset link if you have just requested it yourself. If you receive one without having asked for anything, don't click: someone may be trying to get into your account.`,
    de: `**Harmlos.**

- Sie haben den Vorgang vor zwei Minuten selbst gestartet: Die Nachricht kommt genau zum richtigen Zeitpunkt.
- Der Absender ist \`noreply@sbb.ch\` und die Schaltfläche führt wirklich zu \`www.sbb.ch\` (fahren Sie mit der Maus darüber, um es zu prüfen).
- Die Frist von 30 Minuten ist hier normal: Sie schützt Ihr Konto, und Sie haben die Anfrage gerade erst gestellt. Das ist etwas ganz anderes als die Dringlichkeit einer Phishing-Mail, die aus dem Nichts kommt.
- Die E-Mail fragt nicht nach Ihrem aktuellen Passwort und sagt sogar, was zu tun ist, wenn Sie nichts verlangt haben: sie ignorieren.

**Richtiges Verhalten:** Benutzen Sie einen Link zum Zurücksetzen des Passworts nur, wenn Sie ihn gerade selbst angefordert haben. Wenn Sie einen bekommen, ohne etwas verlangt zu haben, klicken Sie nicht: Vielleicht versucht jemand, in Ihr Konto einzudringen.`,
    it: `**Innocuo.**

- È stata Lei ad avviare la procedura due minuti fa: il messaggio arriva esattamente al momento giusto.
- Il mittente è \`noreply@sbb.ch\` e il pulsante porta davvero a \`www.sbb.ch\` (passi sopra con il mouse per verificarlo).
- Il limite di 30 minuti qui è normale: protegge il Suo account e Lei ha appena fatto la richiesta. È molto diverso dall'urgenza di un'e-mail di phishing che arriva dal nulla.
- L'e-mail non Le chiede la password attuale e dice perfino cosa fare se non ha chiesto niente: ignorarla.

**Buona abitudine:** usi un link di reimpostazione della password solo se l'ha appena richiesto Lei. Se ne riceve uno senza aver chiesto niente, non clicchi: forse qualcuno sta cercando di entrare nel Suo account.`,
  },
};
