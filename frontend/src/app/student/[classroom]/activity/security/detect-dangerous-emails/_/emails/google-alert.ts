import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_GOOGLE_ALERT: FakeEmail = {
  id: "google-alert",
  context: {
    fr: "Il y a 5 minutes, vous avez ouvert votre compte Google sur un ordinateur de la **salle d'informatique** du centre de formation.",
    en: "5 minutes ago, you signed in to your Google account on a computer in the training centre's **computer room**.",
    de: "Vor 5 Minuten haben Sie sich an einem Computer im **Informatikraum** des Weiterbildungszentrums bei Ihrem Google-Konto angemeldet.",
    it: "5 minuti fa Lei ha effettuato l'accesso al Suo account Google su un computer dell'**aula di informatica** del centro di formazione.",
  },
  date: "2026-11-26T10:17",
  from: { name: "Google", address: "no-reply@accounts.google.com" },
  to: [STUDENT],
  subject: {
    fr: "Alerte de sécurité",
    en: "Security alert",
    de: "Sicherheitswarnung",
    it: "Avviso di sicurezza",
  },
  html: {
    fr: `<div style="font-family:Arial,sans-serif;max-width:520px;border:1px solid #dadce0;border-radius:8px;padding:1.5em;text-align:center">
<p style="font-size:1.4em;color:#202124">Nouvelle connexion sur Windows</p>
<p style="color:#5f6368">camille.dupont@eduvaud.ch</p>
<hr style="border:none;border-top:1px solid #dadce0">
<p style="text-align:left">Nous avons détecté une nouvelle connexion à votre compte Google sur un appareil Windows. S'il s'agissait de vous, vous n'avez rien à faire. Sinon, nous vous aiderons à sécuriser votre compte.</p>
<p><a href="https://myaccount.google.com/notifications" style="display:inline-block;background:#1a73e8;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Vérifier l'activité</a></p>
<p style="font-size:small;color:#5f6368">Vous pouvez aussi consulter l'activité liée à la sécurité à l'adresse<br>https://myaccount.google.com/notifications</p>
</div>
<p style="font-family:Arial,sans-serif;font-size:x-small;color:#5f6368;text-align:center">Vous avez reçu cet e-mail pour vous informer des modifications importantes apportées à votre compte Google.<br>© 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`,
    en: `<div style="font-family:Arial,sans-serif;max-width:520px;border:1px solid #dadce0;border-radius:8px;padding:1.5em;text-align:center">
<p style="font-size:1.4em;color:#202124">New sign-in on Windows</p>
<p style="color:#5f6368">camille.dupont@eduvaud.ch</p>
<hr style="border:none;border-top:1px solid #dadce0">
<p style="text-align:left">We noticed a new sign-in to your Google Account on a Windows device. If this was you, you don't need to do anything. If not, we'll help you secure your account.</p>
<p><a href="https://myaccount.google.com/notifications" style="display:inline-block;background:#1a73e8;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Check activity</a></p>
<p style="font-size:small;color:#5f6368">You can also see security activity at<br>https://myaccount.google.com/notifications</p>
</div>
<p style="font-family:Arial,sans-serif;font-size:x-small;color:#5f6368;text-align:center">You received this email to let you know about important changes to your Google Account.<br>© 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`,
    de: `<div style="font-family:Arial,sans-serif;max-width:520px;border:1px solid #dadce0;border-radius:8px;padding:1.5em;text-align:center">
<p style="font-size:1.4em;color:#202124">Neue Anmeldung unter Windows</p>
<p style="color:#5f6368">camille.dupont@eduvaud.ch</p>
<hr style="border:none;border-top:1px solid #dadce0">
<p style="text-align:left">Wir haben eine neue Anmeldung in Ihrem Google-Konto auf einem Windows-Gerät festgestellt. Wenn Sie das waren, müssen Sie nichts weiter tun. Andernfalls helfen wir Ihnen, Ihr Konto zu schützen.</p>
<p><a href="https://myaccount.google.com/notifications" style="display:inline-block;background:#1a73e8;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Aktivität prüfen</a></p>
<p style="font-size:small;color:#5f6368">Sie können die Sicherheitsaktivitäten auch hier aufrufen:<br>https://myaccount.google.com/notifications</p>
</div>
<p style="font-family:Arial,sans-serif;font-size:x-small;color:#5f6368;text-align:center">Sie haben diese E-Mail erhalten, um Sie über wichtige Änderungen an Ihrem Google-Konto zu informieren.<br>© 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`,
    it: `<div style="font-family:Arial,sans-serif;max-width:520px;border:1px solid #dadce0;border-radius:8px;padding:1.5em;text-align:center">
<p style="font-size:1.4em;color:#202124">Nuovo accesso su Windows</p>
<p style="color:#5f6368">camille.dupont@eduvaud.ch</p>
<hr style="border:none;border-top:1px solid #dadce0">
<p style="text-align:left">Abbiamo rilevato un nuovo accesso al tuo Account Google da un dispositivo Windows. Se sei stato tu, non devi fare nulla. In caso contrario, ti aiuteremo a proteggere il tuo account.</p>
<p><a href="https://myaccount.google.com/notifications" style="display:inline-block;background:#1a73e8;color:#fff;padding:.6em 1.4em;border-radius:4px;text-decoration:none">Controlla l'attività</a></p>
<p style="font-size:small;color:#5f6368">Puoi anche controllare l'attività di sicurezza all'indirizzo<br>https://myaccount.google.com/notifications</p>
</div>
<p style="font-family:Arial,sans-serif;font-size:x-small;color:#5f6368;text-align:center">Hai ricevuto questa e-mail per essere informato di modifiche importanti al tuo Account Google.<br>© 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`,
  },
  explanation: {
    fr: `**Inoffensif.**

- L'alerte correspond exactement à ce que vous venez de faire : une connexion sur un ordinateur Windows du centre de formation, il y a 5 minutes.
- L'expéditeur est \`no-reply@accounts.google.com\`, un vrai domaine de Google.
- Le bouton « Vérifier l'activité » mène bien à \`myaccount.google.com\` (survolez-le pour le vérifier).
- Le message dit que si c'était vous, vous n'avez rien à faire. Il ne demande jamais votre mot de passe et ne vous menace pas.

**Bon réflexe :** même quand une alerte semble vraie, le plus sûr est de ne pas cliquer et d'ouvrir vous-même \`myaccount.google.com\` dans le navigateur. Et sur un ordinateur partagé, pensez à vous déconnecter à la fin du cours !`,
    en: `**Harmless.**

- The alert matches exactly what you have just done: a sign-in on a Windows computer at the training centre, 5 minutes ago.
- The sender is \`no-reply@accounts.google.com\`, a genuine Google domain.
- The "Check activity" button really goes to \`myaccount.google.com\` (hover it to check).
- The message says that if it was you, there is nothing to do. It never asks for your password and makes no threat.

**Good habit:** even when an alert looks genuine, the safest is not to click and to open \`myaccount.google.com\` yourself in the browser. And on a shared computer, remember to sign out at the end of the lesson!`,
    de: `**Harmlos.**

- Die Warnung passt genau zu dem, was Sie gerade gemacht haben: eine Anmeldung an einem Windows-Computer des Weiterbildungszentrums, vor 5 Minuten.
- Der Absender ist \`no-reply@accounts.google.com\`, eine echte Google-Domain.
- Die Schaltfläche «Aktivität prüfen» führt wirklich zu \`myaccount.google.com\` (fahren Sie mit der Maus darüber, um es zu prüfen).
- Die Nachricht sagt, dass Sie nichts tun müssen, wenn Sie es waren. Sie fragt nie nach Ihrem Passwort und droht Ihnen nicht.

**Richtiges Verhalten:** Auch wenn eine Warnung echt aussieht, ist es am sichersten, nicht zu klicken und \`myaccount.google.com\` selbst im Browser zu öffnen. Und an einem gemeinsam genutzten Computer: Vergessen Sie nicht, sich am Ende des Kurses abzumelden!`,
    it: `**Innocuo.**

- L'avviso corrisponde esattamente a quello che ha appena fatto: un accesso da un computer Windows del centro di formazione, 5 minuti fa.
- Il mittente è \`no-reply@accounts.google.com\`, un vero dominio di Google.
- Il pulsante «Controlla l'attività» porta davvero a \`myaccount.google.com\` (passi sopra con il mouse per verificarlo).
- Il messaggio dice che, se è stata Lei, non deve fare nulla. Non chiede mai la Sua password e non La minaccia.

**Buona abitudine:** anche quando un avviso sembra vero, la cosa più sicura è non cliccare e aprire personalmente \`myaccount.google.com\` nel browser. E su un computer condiviso, si ricordi di disconnettersi alla fine della lezione!`,
  },
};
