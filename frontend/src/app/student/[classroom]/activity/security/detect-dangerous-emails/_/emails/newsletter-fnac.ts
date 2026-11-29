import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_NEWSLETTER_FNAC: FakeEmail = {
  id: "newsletter-fnac",
  context: {
    fr: "L'année passée, après avoir acheté un livre sur **fnac.com**, vous avez souscrit à la newsletter de la Fnac.",
    en: "Last year, after buying a book on **fnac.com**, you subscribed to the Fnac newsletter.",
    de: "Letztes Jahr haben Sie nach dem Kauf eines Buches auf **fnac.com** den Newsletter der Fnac abonniert.",
    it: "L'anno scorso, dopo aver comprato un libro su **fnac.com**, Lei ha sottoscritto la newsletter della Fnac.",
  },
  date: "2026-11-20T07:30",
  from: { name: "Fnac", address: "newsletter@fnac.com" },
  to: [STUDENT],
  subject: {
    fr: "📚 Ce week-end : -20 % sur les figurines et goodies manga !",
    en: "📚 This weekend: 20% off manga figures and merchandise!",
    de: "📚 Dieses Wochenende: -20 % auf Manga-Figuren und Merchandise!",
    it: "📚 Questo weekend: -20% su figure e gadget manga!",
  },
  html: {
    fr: `<div style="font-family:Arial,sans-serif;max-width:560px">
<div style="background:#e1a925;color:#000;padding:1em;text-align:center"><b style="font-size:1.6em">fnac</b></div>
<h1 style="text-align:center">-20 % sur les figurines et goodies manga</h1>
<p style="text-align:center">Samedi 21 et dimanche 22 novembre seulement, sur une sélection de titres.</p>
<ul>
<li><a href="https://www.fnac.com/Manga/shonen/nouveautes">Nouveautés shōnen</a></li>
<li><a href="https://www.fnac.com/BD/bande-dessinee-jeunesse">BD jeunesse</a></li>
<li><a href="https://www.fnac.com/Manga/coffrets-integrales">Coffrets et intégrales</a></li>
</ul>
<p style="text-align:center"><a href="https://www.fnac.com/operation/manga-bd-week-end" style="display:inline-block;background:#e1a925;color:#000;padding:.6em 1.4em;border-radius:4px;text-decoration:none"><b>Je découvre l'offre</b></a></p>
<hr>
<p style="font-size:x-small;color:#666">Offre valable du 21.11.2026 au 22.11.2026 sur fnac.com, dans la limite des stocks disponibles.<br>
Vous recevez cet e-mail car vous êtes abonné·e à la newsletter Fnac. <a href="https://www.fnac.com/newsletter/desabonnement">Se désabonner</a></p>
</div>`,
    en: `<div style="font-family:Arial,sans-serif;max-width:560px">
<div style="background:#e1a925;color:#000;padding:1em;text-align:center"><b style="font-size:1.6em">fnac</b></div>
<h1 style="text-align:center">20% off manga figures and merchandise</h1>
<p style="text-align:center">Saturday 21 and Sunday 22 November only, on a selection of titles.</p>
<ul>
<li><a href="https://www.fnac.com/Manga/shonen/nouveautes">New shōnen releases</a></li>
<li><a href="https://www.fnac.com/BD/bande-dessinee-jeunesse">Comics for young readers</a></li>
<li><a href="https://www.fnac.com/Manga/coffrets-integrales">Box sets and complete editions</a></li>
</ul>
<p style="text-align:center"><a href="https://www.fnac.com/operation/manga-bd-week-end" style="display:inline-block;background:#e1a925;color:#000;padding:.6em 1.4em;border-radius:4px;text-decoration:none"><b>See the offer</b></a></p>
<hr>
<p style="font-size:x-small;color:#666">Offer valid from 21.11.2026 to 22.11.2026 on fnac.com, while stocks last.<br>
You are receiving this email because you subscribed to the Fnac newsletter. <a href="https://www.fnac.com/newsletter/desabonnement">Unsubscribe</a></p>
</div>`,
    de: `<div style="font-family:Arial,sans-serif;max-width:560px">
<div style="background:#e1a925;color:#000;padding:1em;text-align:center"><b style="font-size:1.6em">fnac</b></div>
<h1 style="text-align:center">-20 % auf Manga-Figuren und Merchandise</h1>
<p style="text-align:center">Nur am Samstag, 21., und Sonntag, 22. November, auf ausgewählte Titel.</p>
<ul>
<li><a href="https://www.fnac.com/Manga/shonen/nouveautes">Shōnen-Neuheiten</a></li>
<li><a href="https://www.fnac.com/BD/bande-dessinee-jeunesse">Comics für junge Leser</a></li>
<li><a href="https://www.fnac.com/Manga/coffrets-integrales">Boxen und Gesamtausgaben</a></li>
</ul>
<p style="text-align:center"><a href="https://www.fnac.com/operation/manga-bd-week-end" style="display:inline-block;background:#e1a925;color:#000;padding:.6em 1.4em;border-radius:4px;text-decoration:none"><b>Zum Angebot</b></a></p>
<hr>
<p style="font-size:x-small;color:#666">Angebot gültig vom 21.11.2026 bis 22.11.2026 auf fnac.com, solange der Vorrat reicht.<br>
Sie erhalten diese E-Mail, weil Sie den Fnac-Newsletter abonniert haben. <a href="https://www.fnac.com/newsletter/desabonnement">Abmelden</a></p>
</div>`,
    it: `<div style="font-family:Arial,sans-serif;max-width:560px">
<div style="background:#e1a925;color:#000;padding:1em;text-align:center"><b style="font-size:1.6em">fnac</b></div>
<h1 style="text-align:center">-20% su figure e gadget manga</h1>
<p style="text-align:center">Solo sabato 21 e domenica 22 novembre, su una selezione di titoli.</p>
<ul>
<li><a href="https://www.fnac.com/Manga/shonen/nouveautes">Novità shōnen</a></li>
<li><a href="https://www.fnac.com/BD/bande-dessinee-jeunesse">Fumetti per ragazzi</a></li>
<li><a href="https://www.fnac.com/Manga/coffrets-integrales">Cofanetti e edizioni integrali</a></li>
</ul>
<p style="text-align:center"><a href="https://www.fnac.com/operation/manga-bd-week-end" style="display:inline-block;background:#e1a925;color:#000;padding:.6em 1.4em;border-radius:4px;text-decoration:none"><b>Scopri l'offerta</b></a></p>
<hr>
<p style="font-size:x-small;color:#666">Offerta valida dal 21.11.2026 al 22.11.2026 su fnac.com, fino a esaurimento scorte.<br>
Ricevi questa e-mail perché sei iscritto/a alla newsletter Fnac. <a href="https://www.fnac.com/newsletter/desabonnement">Annulla l'iscrizione</a></p>
</div>`,
  },
  explanation: {
    fr: `**Inoffensif.**

- C'est vous qui avez souscrit à cette newsletter : il est normal de la recevoir.
- L'expéditeur est \`newsletter@fnac.com\`, le vrai domaine de la Fnac.
- Tous les liens, y compris celui de désabonnement, mènent à \`www.fnac.com\` (survolez-les pour le vérifier).
- C'est une promotion ordinaire, sans menace ni « dernière chance » inventée, et on ne vous demande aucune donnée personnelle.

**Bon réflexe :** une publicité n'est pas dangereuse en soi, mais vérifiez toujours le domaine des liens. Si vous ne voulez plus recevoir ces e-mails, utilisez le lien de désabonnement d'une marque que vous connaissez.`,
    en: `**Harmless.**

- You subscribed to this newsletter yourself: it is normal to receive it.
- The sender is \`newsletter@fnac.com\`, Fnac's genuine domain.
- All the links, including the unsubscribe link, go to \`www.fnac.com\` (hover them to check).
- It is an ordinary promotion, with no threat or fake "last chance", and no personal data is requested.

**Good habit:** an advert is not dangerous in itself, but always check the domain of the links. If you no longer want these emails, use the unsubscribe link of a brand you know.`,
    de: `**Harmlos.**

- Sie haben diesen Newsletter selbst abonniert: Es ist normal, dass Sie ihn bekommen.
- Der Absender ist \`newsletter@fnac.com\`, die echte Domain der Fnac.
- Alle Links, auch der zum Abmelden, führen zu \`www.fnac.com\` (fahren Sie mit der Maus darüber, um es zu prüfen).
- Es ist eine gewöhnliche Werbeaktion, ohne Drohung und ohne erfundene «letzte Chance», und es werden keine persönlichen Daten verlangt.

**Richtiges Verhalten:** Werbung ist an sich nicht gefährlich, aber prüfen Sie immer die Domain der Links. Wenn Sie diese E-Mails nicht mehr wollen, benutzen Sie den Abmeldelink einer Marke, die Sie kennen.`,
    it: `**Innocuo.**

- È stata Lei a sottoscrivere questa newsletter: è normale riceverla.
- Il mittente è \`newsletter@fnac.com\`, il vero dominio della Fnac.
- Tutti i link, compreso quello per annullare l'iscrizione, portano a \`www.fnac.com\` (passi sopra con il mouse per verificarlo).
- È una promozione normale, senza minacce né finte «ultime occasioni», e non Le vengono chiesti dati personali.

**Buona abitudine:** una pubblicità non è pericolosa di per sé, ma controlli sempre il dominio dei link. Se non vuole più ricevere queste e-mail, usi il link di disiscrizione di un marchio che conosce.`,
  },
};
