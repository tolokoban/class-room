import { Quiz } from "@/types";

/**
 * Quiz about the section "Réseaux" of the cybersecurity 101 lesson.
 * The items follow the order of the slides: do not reorder them.
 * Each item has at least one correct choice (the keys of `answers`).
 */
export const QUIZ: Quiz = {
  id: "security-network",
  title: {
    fr: "Quiz : les réseaux",
    en: "Quiz: networks",
    de: "Quiz: Netzwerke",
    it: "Quiz: le reti",
  },
  items: {
    packets: {
      kind: "qcm",
      question: {
        fr: "Vous envoyez une photo à un ami par Internet. Que se passe-t-il ?",
        en: "You send a photo to a friend over the Internet. What happens?",
        de: "Sie schicken einem Freund ein Foto über das Internet. Was passiert dabei?",
        it: "Invia una foto a un amico tramite Internet. Che cosa succede?",
      },
      choices: {
        a: {
          fr: "La photo part d'un seul bloc, en une fois.",
          en: "The photo travels as a single block, all at once.",
          de: "Das Foto wird als ein einziger Block auf einmal verschickt.",
          it: "La foto parte in un unico blocco, tutta in una volta.",
        },
        b: {
          fr: "La photo est découpée en petits morceaux, les paquets, réassemblés à l'arrivée.",
          en: "The photo is split into small pieces, the packets, put back together on arrival.",
          de: "Das Foto wird in kleine Stücke, die Pakete, zerlegt und beim Empfänger wieder zusammengesetzt.",
          it: "La foto viene suddivisa in piccoli pezzi, i pacchetti, riassemblati all'arrivo.",
        },
        c: {
          fr: "Chaque paquet porte l'adresse de l'expéditeur et celle du destinataire.",
          en: "Each packet carries the address of the sender and that of the recipient.",
          de: "Jedes Paket trägt die Adresse des Absenders und die des Empfängers.",
          it: "Ogni pacchetto porta l'indirizzo del mittente e quello del destinatario.",
        },
        d: {
          fr: "Tous les paquets doivent obligatoirement suivre le même chemin.",
          en: "All the packets must follow the same route.",
          de: "Alle Pakete müssen zwingend denselben Weg nehmen.",
          it: "Tutti i pacchetti devono per forza seguire lo stesso percorso.",
        },
      },
      answers: {
        b: {
          fr: "Chaque fichier, page web ou appel vidéo est découpé en paquets envoyés séparément, puis réassemblés à l'arrivée. Ils peuvent emprunter des routes différentes : si une route est coupée, ils passent ailleurs.",
          en: "Every file, web page or video call is split into packets sent separately, then put back together on arrival. They can take different routes: if one route is cut, they go another way.",
          de: "Jede Datei, Webseite oder jeder Videoanruf wird in Pakete zerlegt, die einzeln verschickt und beim Empfänger wieder zusammengesetzt werden. Sie können verschiedene Wege nehmen: Ist ein Weg unterbrochen, nehmen sie einen anderen.",
          it: "Ogni file, pagina web o videochiamata viene suddiviso in pacchetti inviati separatamente, poi riassemblati all'arrivo. Possono seguire percorsi diversi: se un percorso è interrotto, ne prendono un altro.",
        },
        c: {
          fr: "Comme une lettre dans son enveloppe, chaque paquet porte l'adresse de l'expéditeur et celle du destinataire.",
          en: "Like a letter in its envelope, each packet carries the address of the sender and that of the recipient.",
          de: "Wie ein Brief im Umschlag trägt jedes Paket die Adresse des Absenders und die des Empfängers.",
          it: "Come una lettera nella sua busta, ogni pacchetto porta l'indirizzo del mittente e quello del destinatario.",
        },
      },
    },
    ipv4: {
      kind: "qcm",
      question: {
        fr: "Que savez-vous des adresses IP ?",
        en: "What do you know about IP addresses?",
        de: "Was wissen Sie über IP-Adressen?",
        it: "Che cosa sa degli indirizzi IP?",
      },
      choices: {
        a: {
          fr: "Une adresse IPv4 est formée de quatre nombres de 0 à 255, par exemple `192.168.1.12`.",
          en: "An IPv4 address is made of four numbers from 0 to 255, for example `192.168.1.12`.",
          de: "Eine IPv4-Adresse besteht aus vier Zahlen von 0 bis 255, zum Beispiel `192.168.1.12`.",
          it: "Un indirizzo IPv4 è formato da quattro numeri da 0 a 255, per esempio `192.168.1.12`.",
        },
        b: {
          fr: "`192.168.1.300` est une adresse IPv4 valide.",
          en: "`192.168.1.300` is a valid IPv4 address.",
          de: "`192.168.1.300` ist eine gültige IPv4-Adresse.",
          it: "`192.168.1.300` è un indirizzo IPv4 valido.",
        },
        c: {
          fr: "IPv4 n'offre qu'environ 4 milliards d'adresses, ce qui ne suffit plus.",
          en: "IPv4 only offers about 4 billion addresses, which is no longer enough.",
          de: "IPv4 bietet nur etwa 4 Milliarden Adressen, was nicht mehr ausreicht.",
          it: "IPv4 offre solo circa 4 miliardi di indirizzi, che non bastano più.",
        },
        d: {
          fr: "Les adresses IPv6 sont plus courtes que les adresses IPv4.",
          en: "IPv6 addresses are shorter than IPv4 addresses.",
          de: "IPv6-Adressen sind kürzer als IPv4-Adressen.",
          it: "Gli indirizzi IPv6 sono più corti degli indirizzi IPv4.",
        },
      },
      answers: {
        a: {
          fr: "L'adresse IP est l'adresse postale d'un appareil connecté. En IPv4, ce sont quatre nombres de 0 à 255 séparés par des points : `300` est donc impossible.",
          en: "The IP address is the postal address of a connected device. In IPv4, it is four numbers from 0 to 255 separated by dots: so `300` is impossible.",
          de: "Die IP-Adresse ist die Postanschrift eines verbundenen Geräts. Bei IPv4 sind es vier durch Punkte getrennte Zahlen von 0 bis 255: `300` ist also unmöglich.",
          it: "L'indirizzo IP è l'indirizzo postale di un dispositivo connesso. In IPv4 sono quattro numeri da 0 a 255 separati da punti: `300` è quindi impossibile.",
        },
        c: {
          fr: "Environ 4 milliards d'adresses ne suffisent plus pour tous les appareils connectés : IPv6, beaucoup plus longue, prend le relais.",
          en: "About 4 billion addresses are no longer enough for all the connected devices: IPv6, much longer, takes over.",
          de: "Etwa 4 Milliarden Adressen reichen für alle verbundenen Geräte nicht mehr aus: Das viel längere IPv6 übernimmt.",
          it: "Circa 4 miliardi di indirizzi non bastano più per tutti i dispositivi connessi: IPv6, molto più lungo, prende il testimone.",
        },
      },
    },
    privatePublic: {
      kind: "qcm",
      question: {
        fr: "À la maison, votre ordinateur, votre téléphone et votre tablette sont connectés à la box. Vu d'Internet…",
        en: "At home, your computer, your phone and your tablet are connected to the router box. Seen from the Internet…",
        de: "Zu Hause sind Ihr Computer, Ihr Telefon und Ihr Tablet mit dem Router verbunden. Vom Internet aus gesehen…",
        it: "A casa, il computer, il telefono e il tablet sono collegati al modem-router. Visti da Internet…",
      },
      choices: {
        a: {
          fr: "… chaque appareil a sa propre adresse publique.",
          en: "… each device has its own public address.",
          de: "… hat jedes Gerät seine eigene öffentliche Adresse.",
          it: "… ogni dispositivo ha il proprio indirizzo pubblico.",
        },
        b: {
          fr: "… tout le foyer partage une seule adresse publique, celle de la box.",
          en: "… the whole household shares a single public address, that of the box.",
          de: "… teilt sich der ganze Haushalt eine einzige öffentliche Adresse, die des Routers.",
          it: "… tutta la casa condivide un solo indirizzo pubblico, quello del modem-router.",
        },
        c: {
          fr: "… les appareils sont invisibles : la maison n'a aucune adresse.",
          en: "… the devices are invisible: the house has no address at all.",
          de: "… sind die Geräte unsichtbar: Das Haus hat gar keine Adresse.",
          it: "… i dispositivi sono invisibili: la casa non ha alcun indirizzo.",
        },
        d: {
          fr: "… les adresses en `192.168.x.x` des appareils sont des adresses privées, propres à la maison.",
          en: "… the `192.168.x.x` addresses of the devices are private addresses, specific to the home.",
          de: "… sind die `192.168.x.x`-Adressen der Geräte private Adressen, die nur im Haus gelten.",
          it: "… gli indirizzi `192.168.x.x` dei dispositivi sono indirizzi privati, propri della casa.",
        },
      },
      answers: {
        b: {
          fr: "Vu d'Internet, tout le foyer partage une seule adresse publique : celle de la box.",
          en: "Seen from the Internet, the whole household shares a single public address: that of the box.",
          de: "Vom Internet aus gesehen teilt sich der ganze Haushalt eine einzige öffentliche Adresse: die des Routers.",
          it: "Visti da Internet, tutta la casa condivide un solo indirizzo pubblico: quello del modem-router.",
        },
        d: {
          fr: "À la maison, chaque appareil a une adresse privée (`192.168.x.x`), qui n'a de sens qu'à l'intérieur du réseau local.",
          en: "At home, each device has a private address (`192.168.x.x`), which only makes sense inside the local network.",
          de: "Zu Hause hat jedes Gerät eine private Adresse (`192.168.x.x`), die nur innerhalb des lokalen Netzwerks gilt.",
          it: "A casa, ogni dispositivo ha un indirizzo privato (`192.168.x.x`), che ha senso solo all'interno della rete locale.",
        },
      },
    },
    ipTrace: {
      kind: "qcm",
      question: {
        fr: "Que peut révéler votre adresse IP publique ?",
        en: "What can your public IP address reveal?",
        de: "Was kann Ihre öffentliche IP-Adresse verraten?",
        it: "Che cosa può rivelare il Suo indirizzo IP pubblico?",
      },
      choices: {
        a: {
          fr: "Votre fournisseur d'accès à Internet.",
          en: "Your Internet service provider.",
          de: "Ihren Internetanbieter.",
          it: "Il Suo fornitore di accesso a Internet.",
        },
        b: {
          fr: "Une localisation approximative.",
          en: "An approximate location.",
          de: "Einen ungefähren Standort.",
          it: "Una posizione approssimativa.",
        },
        c: {
          fr: "Vos nom et adresse postale, à n'importe quel site web.",
          en: "Your name and postal address, to any website.",
          de: "Ihren Namen und Ihre Postanschrift, und zwar jeder beliebigen Website.",
          it: "Il Suo nome e il Suo indirizzo postale, a qualsiasi sito web.",
        },
        d: {
          fr: "Sur réquisition de la justice, l'abonné à qui elle était attribuée.",
          en: "On a court order, the subscriber it was assigned to.",
          de: "Auf richterliche Anordnung den Kunden, dem sie zugewiesen war.",
          it: "Su richiesta della giustizia, l'abbonato a cui era assegnato.",
        },
      },
      answers: {
        a: {
          fr: "L'adresse publique révèle le fournisseur d'accès.",
          en: "The public address reveals the Internet service provider.",
          de: "Die öffentliche Adresse verrät den Internetanbieter.",
          it: "L'indirizzo pubblico rivela il fornitore di accesso.",
        },
        b: {
          fr: "L'adresse publique révèle aussi une localisation approximative (la ville ou la région, pas la rue).",
          en: "The public address also reveals an approximate location (the city or region, not the street).",
          de: "Die öffentliche Adresse verrät auch einen ungefähren Standort (Stadt oder Region, nicht die Straße).",
          it: "L'indirizzo pubblico rivela anche una posizione approssimativa (la città o la regione, non la via).",
        },
        d: {
          fr: "Un site ne connaît pas votre nom, mais l'adresse IP est une trace : sur réquisition de la justice, le fournisseur d'accès peut dire à quel abonné elle était attribuée.",
          en: "A website does not know your name, but the IP address is a trace: on a court order, the provider can tell which subscriber it was assigned to.",
          de: "Eine Website kennt Ihren Namen nicht, aber die IP-Adresse ist eine Spur: Auf richterliche Anordnung kann der Anbieter sagen, welchem Kunden sie zugewiesen war.",
          it: "Un sito non conosce il Suo nome, ma l'indirizzo IP è una traccia: su richiesta della giustizia, il fornitore può dire a quale abbonato era assegnato.",
        },
      },
    },
    wired: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le réseau filaire local sont vraies ?",
        en: "Which statements about the local wired network are true?",
        de: "Welche Aussagen über das lokale kabelgebundene Netzwerk sind richtig?",
        it: "Quali affermazioni sulla rete cablata locale sono vere?",
      },
      choices: {
        a: {
          fr: "Le câble Ethernet, avec sa prise RJ45, relie un ordinateur à la box ou à un commutateur.",
          en: "The Ethernet cable, with its RJ45 plug, connects a computer to the box or to a switch.",
          de: "Das Ethernet-Kabel mit seinem RJ45-Stecker verbindet einen Computer mit dem Router oder einem Switch.",
          it: "Il cavo Ethernet, con la sua presa RJ45, collega un computer al modem-router o a uno switch.",
        },
        b: {
          fr: "Le commutateur (switch) est une « multiprise » réseau qui distribue les paquets entre les appareils d'un même bâtiment.",
          en: 'The switch is a network "power strip" that distributes packets between the devices of the same building.',
          de: "Der Switch ist eine Netzwerk-„Steckdosenleiste“, die die Pakete zwischen den Geräten eines Gebäudes verteilt.",
          it: "Lo switch è una «ciabatta» di rete che distribuisce i pacchetti tra i dispositivi di uno stesso edificio.",
        },
        c: {
          fr: "Un réseau filaire peut être écouté depuis la rue, comme le WiFi.",
          en: "A wired network can be eavesdropped on from the street, like WiFi.",
          de: "Ein kabelgebundenes Netzwerk kann wie das WLAN von der Straße aus abgehört werden.",
          it: "Una rete cablata può essere intercettata dalla strada, come il WiFi.",
        },
        d: {
          fr: "Une prise réseau libre dans un couloir peut être une porte d'entrée pour un intrus.",
          en: "A free network socket in a corridor can be an entry point for an intruder.",
          de: "Eine freie Netzwerkdose im Flur kann ein Einfallstor für einen Eindringling sein.",
          it: "Una presa di rete libera in un corridoio può essere una porta d'ingresso per un intruso.",
        },
      },
      answers: {
        a: {
          fr: "Le câble Ethernet se reconnaît à sa prise RJ45. L'ensemble des appareils reliés dans une maison ou une entreprise forme le réseau local (LAN).",
          en: "The Ethernet cable is recognisable by its RJ45 plug. All the connected devices of a home or a company form the local network (LAN).",
          de: "Das Ethernet-Kabel erkennt man an seinem RJ45-Stecker. Alle verbundenen Geräte eines Hauses oder Unternehmens bilden das lokale Netzwerk (LAN).",
          it: "Il cavo Ethernet si riconosce dalla presa RJ45. L'insieme dei dispositivi collegati in una casa o in un'azienda forma la rete locale (LAN).",
        },
        b: {
          fr: "Le commutateur distribue les paquets entre les appareils d'un même bâtiment.",
          en: "The switch distributes the packets between the devices of the same building.",
          de: "Der Switch verteilt die Pakete zwischen den Geräten eines Gebäudes.",
          it: "Lo switch distribuisce i pacchetti tra i dispositivi di uno stesso edificio.",
        },
        d: {
          fr: "Atout du filaire : pour écouter, il faut se brancher physiquement. Mais justement, une prise réseau libre dans un couloir est une porte d'entrée.",
          en: "The strength of wired networks: to eavesdrop, you must plug in physically. But that is exactly why a free socket in a corridor is an entry point.",
          de: "Vorteil des Kabels: Zum Abhören muss man sich physisch anschließen. Genau deshalb ist eine freie Netzwerkdose im Flur ein Einfallstor.",
          it: "Il vantaggio del cavo: per intercettare bisogna collegarsi fisicamente. Proprio per questo una presa libera in un corridoio è una porta d'ingresso.",
        },
      },
    },
    wifi: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le WiFi sont vraies ?",
        en: "Which statements about WiFi are true?",
        de: "Welche Aussagen über WLAN sind richtig?",
        it: "Quali affermazioni sul WiFi sono vere?",
      },
      choices: {
        a: {
          fr: "Les ondes WiFi s'arrêtent aux murs de la maison.",
          en: "WiFi waves stop at the walls of the house.",
          de: "WLAN-Funkwellen enden an den Wänden des Hauses.",
          it: "Le onde WiFi si fermano ai muri della casa.",
        },
        b: {
          fr: "Un voisin ou une personne dans la rue peut capter le signal.",
          en: "A neighbour or someone in the street can pick up the signal.",
          de: "Ein Nachbar oder eine Person auf der Straße kann das Signal empfangen.",
          it: "Un vicino o una persona in strada può captare il segnale.",
        },
        c: {
          fr: "Avec WPA2 ou WPA3, la clé WiFi chiffre les échanges.",
          en: "With WPA2 or WPA3, the WiFi key encrypts the exchanges.",
          de: "Mit WPA2 oder WPA3 verschlüsselt der WLAN-Schlüssel die Übertragung.",
          it: "Con WPA2 o WPA3, la chiave WiFi cifra gli scambi.",
        },
        d: {
          fr: "L'ancien chiffrement WEP est le plus sûr, car il a fait ses preuves.",
          en: "The old WEP encryption is the safest, because it has stood the test of time.",
          de: "Die alte WEP-Verschlüsselung ist die sicherste, weil sie sich bewährt hat.",
          it: "La vecchia cifratura WEP è la più sicura, perché ha dato prova di sé.",
        },
      },
      answers: {
        b: {
          fr: "Le WiFi remplace le câble par des ondes radio, sur quelques dizaines de mètres. Ces ondes traversent les murs : un voisin ou un passant peut capter le signal.",
          en: "WiFi replaces the cable with radio waves, over a few dozen metres. These waves go through walls: a neighbour or a passer-by can pick up the signal.",
          de: "WLAN ersetzt das Kabel durch Funkwellen über einige Dutzend Meter. Diese gehen durch Wände: Ein Nachbar oder Passant kann das Signal empfangen.",
          it: "Il WiFi sostituisce il cavo con onde radio, su qualche decina di metri. Queste onde attraversano i muri: un vicino o un passante può captare il segnale.",
        },
        c: {
          fr: "C'est pourquoi il faut chiffrer : WPA2 ou WPA3. L'ancien WEP, lui, se casse en quelques minutes.",
          en: "That is why encryption is needed: WPA2 or WPA3. The old WEP can be cracked in a few minutes.",
          de: "Deshalb muss verschlüsselt werden: WPA2 oder WPA3. Das alte WEP lässt sich in wenigen Minuten knacken.",
          it: "Per questo bisogna cifrare: WPA2 o WPA3. Il vecchio WEP si rompe in pochi minuti.",
        },
      },
    },
    wifiPractices: {
      kind: "qcm",
      question: {
        fr: "Quelles sont les bonnes pratiques pour le WiFi de la maison ?",
        en: "What are the good practices for the home WiFi?",
        de: "Was sind gute Praktiken für das WLAN zu Hause?",
        it: "Quali sono le buone pratiche per il WiFi di casa?",
      },
      choices: {
        a: {
          fr: "Changer le mot de passe par défaut de la box.",
          en: "Change the default password of the box.",
          de: "Das Standardpasswort des Routers ändern.",
          it: "Cambiare la password predefinita del modem-router.",
        },
        b: {
          fr: "Désactiver le WPS.",
          en: "Disable WPS.",
          de: "WPS deaktivieren.",
          it: "Disattivare il WPS.",
        },
        c: {
          fr: "Proposer un réseau « invités » aux visiteurs.",
          en: 'Offer a "guest" network to visitors.',
          de: "Besuchern ein „Gäste“-Netzwerk anbieten.",
          it: "Offrire una rete «ospiti» ai visitatori.",
        },
        d: {
          fr: "Donner la clé du réseau principal à tous les visiteurs.",
          en: "Give the key of the main network to every visitor.",
          de: "Allen Besuchern den Schlüssel des Hauptnetzwerks geben.",
          it: "Dare la chiave della rete principale a tutti i visitatori.",
        },
      },
      answers: {
        a: {
          fr: "Le mot de passe par défaut est parfois imprimé ou facile à deviner : il faut le changer.",
          en: "The default password is sometimes printed or easy to guess: it must be changed.",
          de: "Das Standardpasswort ist manchmal aufgedruckt oder leicht zu erraten: Es muss geändert werden.",
          it: "La password predefinita a volte è stampata o facile da indovinare: va cambiata.",
        },
        b: {
          fr: "Le WPS (connexion par un bouton ou un code PIN) est une faiblesse connue : mieux vaut le désactiver.",
          en: "WPS (connection with a button or a PIN code) is a known weakness: better disable it.",
          de: "WPS (Verbindung per Knopf oder PIN) ist eine bekannte Schwachstelle: Besser deaktivieren.",
          it: "Il WPS (connessione con un pulsante o un codice PIN) è una debolezza nota: meglio disattivarlo.",
        },
        c: {
          fr: "Le réseau « invités » donne accès à Internet sans ouvrir l'accès aux appareils de la maison.",
          en: 'The "guest" network gives access to the Internet without giving access to the devices of the home.',
          de: "Das „Gäste“-Netzwerk gibt Zugang zum Internet, ohne Zugriff auf die Geräte im Haus zu gewähren.",
          it: "La rete «ospiti» dà accesso a Internet senza aprire l'accesso ai dispositivi di casa.",
        },
      },
    },
    bluetooth: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le Bluetooth (et le NFC) sont vraies ?",
        en: "Which statements about Bluetooth (and NFC) are true?",
        de: "Welche Aussagen über Bluetooth (und NFC) sind richtig?",
        it: "Quali affermazioni sul Bluetooth (e sull'NFC) sono vere?",
      },
      choices: {
        a: {
          fr: "Le Bluetooth relie des appareils proches (une dizaine de mètres) sans passer par la box.",
          en: "Bluetooth connects nearby devices (about ten metres) without going through the box.",
          de: "Bluetooth verbindet nahe Geräte (etwa zehn Meter), ohne über den Router zu gehen.",
          it: "Il Bluetooth collega dispositivi vicini (una decina di metri) senza passare dal modem-router.",
        },
        b: {
          fr: "Son nom vient d'un roi viking, Harald « à la dent bleue ».",
          en: 'Its name comes from a Viking king, Harald "Bluetooth".',
          de: "Sein Name stammt von einem Wikingerkönig, Harald „Blauzahn“.",
          it: "Il suo nome viene da un re vichingo, Harald «dente blu».",
        },
        c: {
          fr: "On peut laisser le Bluetooth toujours visible sans aucun risque.",
          en: "You can leave Bluetooth always visible without any risk.",
          de: "Man kann Bluetooth ohne jedes Risiko immer sichtbar lassen.",
          it: "Si può lasciare il Bluetooth sempre visibile senza alcun rischio.",
        },
        d: {
          fr: "Le NFC, utilisé pour le paiement sans contact, ne fonctionne qu'à quelques centimètres.",
          en: "NFC, used for contactless payment, only works within a few centimetres.",
          de: "NFC, das für kontaktloses Bezahlen genutzt wird, funktioniert nur auf wenige Zentimeter.",
          it: "L'NFC, usato per il pagamento contactless, funziona solo a pochi centimetri.",
        },
      },
      answers: {
        a: {
          fr: "Très courte portée, sans box : écouteurs, montre, clavier, voiture. Les appareils s'associent une première fois (appairage), puis se reconnaissent automatiquement.",
          en: "Very short range, no box: earphones, watch, keyboard, car. The devices are paired once, then recognise each other automatically.",
          de: "Sehr kurze Reichweite, ohne Router: Kopfhörer, Uhr, Tastatur, Auto. Die Geräte werden einmal gekoppelt und erkennen sich danach automatisch.",
          it: "Portata molto corta, senza modem-router: auricolari, orologio, tastiera, auto. I dispositivi si associano una prima volta, poi si riconoscono automaticamente.",
        },
        b: {
          fr: "Harald « à la dent bleue » a unifié le Danemark et la Norvège au Xe siècle ; le logo combine ses initiales en runes, ᚼ et ᛒ.",
          en: 'Harald "Bluetooth" unified Denmark and Norway in the 10th century; the logo combines his initials in runes, ᚼ and ᛒ.',
          de: "Harald „Blauzahn“ einte im 10. Jahrhundert Dänemark und Norwegen; das Logo kombiniert seine Initialen in Runen, ᚼ und ᛒ.",
          it: "Harald «dente blu» unificò Danimarca e Norvegia nel X secolo; il logo combina le sue iniziali in rune, ᚼ e ᛒ.",
        },
        d: {
          fr: "Le NFC est un cousin du Bluetooth à quelques centimètres seulement : paiement sans contact, badges, titres de transport. Quant au Bluetooth toujours visible, il permet à des inconnus de tenter une connexion ou d'exploiter des failles (BlueBorne, 2017) : désactivez-le quand il ne sert pas.",
          en: "NFC is a cousin of Bluetooth working at only a few centimetres: contactless payment, badges, transport tickets. As for an always-visible Bluetooth, it lets strangers try to connect or exploit flaws (BlueBorne, 2017): turn it off when not in use.",
          de: "NFC ist ein Verwandter von Bluetooth mit nur wenigen Zentimetern Reichweite: kontaktloses Bezahlen, Badges, Fahrkarten. Ein immer sichtbares Bluetooth erlaubt Fremden, eine Verbindung zu versuchen oder Lücken auszunutzen (BlueBorne, 2017): Schalten Sie es aus, wenn Sie es nicht brauchen.",
          it: "L'NFC è un cugino del Bluetooth che funziona solo a pochi centimetri: pagamento contactless, badge, titoli di trasporto. Un Bluetooth sempre visibile permette invece a sconosciuti di tentare una connessione o di sfruttare falle (BlueBorne, 2017): lo disattivi quando non serve.",
        },
      },
    },
    router: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur les routeurs et la box sont vraies ?",
        en: "Which statements about routers and the box are true?",
        de: "Welche Aussagen über Router und die Internetbox sind richtig?",
        it: "Quali affermazioni sui router e sul modem-router sono vere?",
      },
      choices: {
        a: {
          fr: "Un routeur lit l'adresse de chaque paquet et l'envoie dans la bonne direction, comme un centre de tri postal.",
          en: "A router reads the address of each packet and sends it in the right direction, like a postal sorting centre.",
          de: "Ein Router liest die Adresse jedes Pakets und schickt es in die richtige Richtung, wie ein Postverteilzentrum.",
          it: "Un router legge l'indirizzo di ogni pacchetto e lo invia nella giusta direzione, come un centro di smistamento postale.",
        },
        b: {
          fr: "La box est une passerelle entre le réseau local de la maison et Internet.",
          en: "The box is a gateway between the local network of the home and the Internet.",
          de: "Die Internetbox ist ein Gateway zwischen dem lokalen Netzwerk des Hauses und dem Internet.",
          it: "Il modem-router è un gateway tra la rete locale della casa e Internet.",
        },
        c: {
          fr: "Internet est un seul grand réseau qui appartient à une seule entreprise.",
          en: "The Internet is one single big network that belongs to a single company.",
          de: "Das Internet ist ein einziges großes Netzwerk, das einem einzigen Unternehmen gehört.",
          it: "Internet è un'unica grande rete che appartiene a un'unica azienda.",
        },
        d: {
          fr: "Internet est un réseau de réseaux : opérateurs, entreprises, universités, reliés par des routeurs.",
          en: "The Internet is a network of networks: operators, companies, universities, linked by routers.",
          de: "Das Internet ist ein Netz aus Netzen: Betreiber, Unternehmen, Universitäten, durch Router verbunden.",
          it: "Internet è una rete di reti: operatori, aziende, università, collegati da router.",
        },
      },
      answers: {
        a: {
          fr: "Le routeur est un aiguilleur : il lit l'adresse de destination de chaque paquet.",
          en: "The router is a switchman: it reads the destination address of each packet.",
          de: "Der Router ist ein Weichensteller: Er liest die Zieladresse jedes Pakets.",
          it: "Il router è uno scambista: legge l'indirizzo di destinazione di ogni pacchetto.",
        },
        b: {
          fr: "La box réunit modem, routeur, WiFi et souvent pare-feu. Elle transmet les paquets au fournisseur d'accès, qui les achemine vers le reste d'Internet.",
          en: "The box combines modem, router, WiFi and often a firewall. It hands the packets to the Internet service provider, which carries them to the rest of the Internet.",
          de: "Die Box vereint Modem, Router, WLAN und oft eine Firewall. Sie übergibt die Pakete dem Internetanbieter, der sie ins restliche Internet weiterleitet.",
          it: "Il modem-router riunisce modem, router, WiFi e spesso firewall. Passa i pacchetti al fornitore di accesso, che li instrada verso il resto di Internet.",
        },
        d: {
          fr: "Internet, ce sont des dizaines de milliers de réseaux reliés entre eux par des routeurs ; personne ne le possède en entier.",
          en: "The Internet is tens of thousands of networks linked together by routers; nobody owns all of it.",
          de: "Das Internet besteht aus Zehntausenden von Netzen, die durch Router verbunden sind; niemand besitzt es ganz.",
          it: "Internet è fatto di decine di migliaia di reti collegate tra loro da router; nessuno lo possiede per intero.",
        },
      },
    },
    mobile: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le réseau mobile (4G, 5G) sont vraies ?",
        en: "Which statements about the mobile network (4G, 5G) are true?",
        de: "Welche Aussagen über das Mobilfunknetz (4G, 5G) sind richtig?",
        it: "Quali affermazioni sulla rete mobile (4G, 5G) sono vere?",
      },
      choices: {
        a: {
          fr: "En 5G, le téléphone se connecte à une antenne-relais de l'opérateur, sans passer par une box.",
          en: "With 5G, the phone connects to a cell tower of the operator, without going through a box.",
          de: "Bei 5G verbindet sich das Telefon mit einer Mobilfunkantenne des Betreibers, ohne über einen Router zu gehen.",
          it: "Con il 5G, il telefono si collega a un'antenna dell'operatore, senza passare da un modem-router.",
        },
        b: {
          fr: "La 2G servait déjà à regarder des vidéos en haute définition.",
          en: "2G was already used to watch high-definition videos.",
          de: "2G diente bereits dazu, Videos in hoher Auflösung anzusehen.",
          it: "Il 2G serviva già a guardare video in alta definizione.",
        },
        c: {
          fr: "La carte SIM identifie l'abonné.",
          en: "The SIM card identifies the subscriber.",
          de: "Die SIM-Karte identifiziert den Kunden.",
          it: "La scheda SIM identifica l'abbonato.",
        },
        d: {
          fr: "L'opérateur sait à quelle antenne le téléphone est relié, donc où il se trouve approximativement.",
          en: "The operator knows which tower the phone is connected to, so roughly where it is.",
          de: "Der Betreiber weiß, mit welcher Antenne das Telefon verbunden ist, also ungefähr, wo es sich befindet.",
          it: "L'operatore sa a quale antenna è collegato il telefono, quindi dove si trova approssimativamente.",
        },
      },
      answers: {
        a: {
          fr: "Le réseau mobile ne passe pas par une box. Les générations : 2G (appels, SMS), 3G (Internet mobile), 4G (vidéo), 5G (débit très élevé, réactivité, très nombreux objets connectés).",
          en: "The mobile network does not use a box. The generations: 2G (calls, SMS), 3G (mobile Internet), 4G (video), 5G (very high speed, responsiveness, a huge number of connected objects).",
          de: "Das Mobilfunknetz läuft nicht über einen Router. Die Generationen: 2G (Anrufe, SMS), 3G (mobiles Internet), 4G (Video), 5G (sehr hohe Datenrate, Reaktionsschnelligkeit, sehr viele vernetzte Geräte).",
          it: "La rete mobile non passa da un modem-router. Le generazioni: 2G (chiamate, SMS), 3G (Internet mobile), 4G (video), 5G (velocità molto elevata, reattività, moltissimi oggetti connessi).",
        },
        c: {
          fr: "La carte SIM identifie l'abonné auprès de l'opérateur.",
          en: "The SIM card identifies the subscriber to the operator.",
          de: "Die SIM-Karte identifiziert den Kunden gegenüber dem Betreiber.",
          it: "La scheda SIM identifica l'abbonato presso l'operatore.",
        },
        d: {
          fr: "Connaître l'antenne à laquelle le téléphone est relié, c'est connaître sa position approximative.",
          en: "Knowing which tower the phone is connected to means knowing its approximate position.",
          de: "Wer weiß, mit welcher Antenne das Telefon verbunden ist, kennt seine ungefähre Position.",
          it: "Sapere a quale antenna è collegato il telefono significa conoscerne la posizione approssimativa.",
        },
      },
    },
    simSwap: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur la sécurité du réseau mobile sont vraies ?",
        en: "Which statements about the security of the mobile network are true?",
        de: "Welche Aussagen über die Sicherheit des Mobilfunknetzes sind richtig?",
        it: "Quali affermazioni sulla sicurezza della rete mobile sono vere?",
      },
      choices: {
        a: {
          fr: "Le lien entre le téléphone et l'antenne est chiffré.",
          en: "The link between the phone and the tower is encrypted.",
          de: "Die Verbindung zwischen Telefon und Antenne ist verschlüsselt.",
          it: "Il collegamento tra il telefono e l'antenna è cifrato.",
        },
        b: {
          fr: "En déplacement, la 4G / 5G est souvent préférable à un WiFi public.",
          en: "When travelling, 4G / 5G is often better than a public WiFi.",
          de: "Unterwegs ist 4G / 5G oft einem öffentlichen WLAN vorzuziehen.",
          it: "In viaggio, il 4G / 5G è spesso preferibile a un WiFi pubblico.",
        },
        c: {
          fr: "Dans l'« échange de SIM », un escroc fait transférer votre numéro sur sa propre carte SIM et reçoit vos codes de validation par SMS.",
          en: 'In "SIM swapping", a crook gets your number transferred to their own SIM card and receives your SMS validation codes.',
          de: "Beim „SIM-Swapping“ lässt ein Betrüger Ihre Nummer auf seine eigene SIM-Karte übertragen und erhält Ihre Bestätigungscodes per SMS.",
          it: "Nello «scambio di SIM», un truffatore fa trasferire il Suo numero sulla propria scheda SIM e riceve i Suoi codici di convalida via SMS.",
        },
        d: {
          fr: "L'« échange de SIM » est simplement le fait de mettre sa carte SIM dans un nouveau téléphone.",
          en: '"SIM swapping" simply means putting your SIM card in a new phone.',
          de: "„SIM-Swapping“ bedeutet einfach, seine SIM-Karte in ein neues Telefon zu stecken.",
          it: "Lo «scambio di SIM» significa semplicemente mettere la propria scheda SIM in un nuovo telefono.",
        },
      },
      answers: {
        a: {
          fr: "Le réseau mobile est plutôt sûr : le lien radio entre le téléphone et l'antenne est chiffré.",
          en: "The mobile network is rather safe: the radio link between the phone and the tower is encrypted.",
          de: "Das Mobilfunknetz ist recht sicher: Die Funkverbindung zwischen Telefon und Antenne ist verschlüsselt.",
          it: "La rete mobile è piuttosto sicura: il collegamento radio tra il telefono e l'antenna è cifrato.",
        },
        b: {
          fr: "C'est pourquoi, en déplacement, la 4G / 5G est souvent préférable à un WiFi public.",
          en: "That is why, when travelling, 4G / 5G is often better than a public WiFi.",
          de: "Deshalb ist unterwegs 4G / 5G oft einem öffentlichen WLAN vorzuziehen.",
          it: "Per questo, in viaggio, il 4G / 5G è spesso preferibile a un WiFi pubblico.",
        },
        c: {
          fr: "L'escroc convainc l'opérateur de transférer votre numéro sur sa carte SIM : il reçoit alors vos SMS, y compris les codes de validation de la banque.",
          en: "The crook convinces the operator to transfer your number to their SIM card: they then receive your SMS, including the bank's validation codes.",
          de: "Der Betrüger überredet den Betreiber, Ihre Nummer auf seine SIM-Karte zu übertragen: Dann erhält er Ihre SMS, auch die Bestätigungscodes der Bank.",
          it: "Il truffatore convince l'operatore a trasferire il Suo numero sulla propria SIM: riceve così i Suoi SMS, compresi i codici di convalida della banca.",
        },
      },
    },
    domainRead: {
      kind: "qcm",
      question: {
        fr: "Lesquelles de ces adresses appartiennent vraiment au site des impôts, `impots.gouv.fr` ?",
        en: "Which of these addresses really belong to the French tax website, `impots.gouv.fr`?",
        de: "Welche dieser Adressen gehören wirklich zur französischen Steuer-Website `impots.gouv.fr`?",
        it: "Quali di questi indirizzi appartengono davvero al sito delle imposte francese, `impots.gouv.fr`?",
      },
      choices: {
        a: {
          fr: "`www.impots.gouv.fr`",
          en: "`www.impots.gouv.fr`",
          de: "`www.impots.gouv.fr`",
          it: "`www.impots.gouv.fr`",
        },
        b: {
          fr: "`impots.gouv.fr.remboursement-info.com`",
          en: "`impots.gouv.fr.remboursement-info.com`",
          de: "`impots.gouv.fr.remboursement-info.com`",
          it: "`impots.gouv.fr.remboursement-info.com`",
        },
        c: {
          fr: "`impots-gouv.fr`",
          en: "`impots-gouv.fr`",
          de: "`impots-gouv.fr`",
          it: "`impots-gouv.fr`",
        },
        d: {
          fr: "`impots.gouv.fr`",
          en: "`impots.gouv.fr`",
          de: "`impots.gouv.fr`",
          it: "`impots.gouv.fr`",
        },
      },
      answers: {
        a: {
          fr: "On lit un nom de domaine de droite à gauche : `.fr`, puis `gouv`, puis `impots`. Le `www` devant ne change rien, c'est bien le site des impôts.",
          en: "A domain name is read from right to left: `.fr`, then `gouv`, then `impots`. The `www` in front changes nothing, it is the tax website.",
          de: "Einen Domainnamen liest man von rechts nach links: `.fr`, dann `gouv`, dann `impots`. Das `www` davor ändert nichts, es ist die Steuer-Website.",
          it: "Un nome di dominio si legge da destra a sinistra: `.fr`, poi `gouv`, poi `impots`. Il `www` davanti non cambia nulla, è il sito delle imposte.",
        },
        d: {
          fr: "C'est le vrai nom. Attention : `impots.gouv.fr.remboursement-info.com` appartient à `remboursement-info.com`, et `impots-gouv.fr` est un autre nom, qui imite le vrai (comme `paypa1.com` imite `paypal.com`).",
          en: "This is the real name. Beware: `impots.gouv.fr.remboursement-info.com` belongs to `remboursement-info.com`, and `impots-gouv.fr` is another name imitating the real one (as `paypa1.com` imitates `paypal.com`).",
          de: "Das ist der echte Name. Achtung: `impots.gouv.fr.remboursement-info.com` gehört zu `remboursement-info.com`, und `impots-gouv.fr` ist ein anderer Name, der den echten nachahmt (so wie `paypa1.com` `paypal.com` nachahmt).",
          it: "È il vero nome. Attenzione: `impots.gouv.fr.remboursement-info.com` appartiene a `remboursement-info.com`, e `impots-gouv.fr` è un altro nome che imita quello vero (come `paypa1.com` imita `paypal.com`).",
        },
      },
    },
    dns: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le DNS sont vraies ?",
        en: "Which statements about DNS are true?",
        de: "Welche Aussagen über DNS sind richtig?",
        it: "Quali affermazioni sul DNS sono vere?",
      },
      choices: {
        a: {
          fr: "Le DNS est l'annuaire d'Internet : il traduit un nom de domaine en adresse IP.",
          en: "DNS is the phone book of the Internet: it translates a domain name into an IP address.",
          de: "DNS ist das Telefonbuch des Internets: Es übersetzt einen Domainnamen in eine IP-Adresse.",
          it: "Il DNS è l'elenco telefonico di Internet: traduce un nome di dominio in indirizzo IP.",
        },
        b: {
          fr: "Par défaut, le fournisseur d'accès voit tous les noms de domaine consultés, même en HTTPS.",
          en: "By default, the Internet service provider sees all the domain names visited, even with HTTPS.",
          de: "Standardmäßig sieht der Internetanbieter alle aufgerufenen Domainnamen, sogar bei HTTPS.",
          it: "Per impostazione predefinita, il fornitore di accesso vede tutti i nomi di dominio consultati, anche in HTTPS.",
        },
        c: {
          fr: "Avec HTTPS, le fournisseur d'accès ne sait pas quels sites vous visitez.",
          en: "With HTTPS, the Internet service provider does not know which sites you visit.",
          de: "Mit HTTPS weiß der Internetanbieter nicht, welche Websites Sie besuchen.",
          it: "Con HTTPS, il fornitore di accesso non sa quali siti visita.",
        },
        d: {
          fr: "Le DNS sert à vérifier qu'un site est honnête.",
          en: "DNS is used to check that a website is honest.",
          de: "DNS dient dazu, zu prüfen, ob eine Website seriös ist.",
          it: "Il DNS serve a verificare che un sito sia onesto.",
        },
      },
      answers: {
        a: {
          fr: "Le DNS traduit un nom facile à retenir (`impots.gouv.fr`) en adresse IP. Il ne juge pas si le site est honnête.",
          en: "DNS translates an easy-to-remember name (`impots.gouv.fr`) into an IP address. It does not judge whether the site is honest.",
          de: "DNS übersetzt einen leicht zu merkenden Namen (`impots.gouv.fr`) in eine IP-Adresse. Es beurteilt nicht, ob die Website seriös ist.",
          it: "Il DNS traduce un nome facile da ricordare (`impots.gouv.fr`) in indirizzo IP. Non giudica se il sito è onesto.",
        },
        b: {
          fr: "HTTPS cache le contenu, pas les noms de domaine : par défaut, le fournisseur d'accès les voit tous.",
          en: "HTTPS hides the content, not the domain names: by default, the provider sees all of them.",
          de: "HTTPS verbirgt den Inhalt, nicht die Domainnamen: Standardmäßig sieht der Anbieter sie alle.",
          it: "HTTPS nasconde il contenuto, non i nomi di dominio: per impostazione predefinita il fornitore li vede tutti.",
        },
      },
    },
    https: {
      kind: "qcm",
      question: {
        fr: "Que garantit le cadenas affiché à côté d'une adresse en `https://` ?",
        en: "What does the padlock next to an `https://` address guarantee?",
        de: "Was garantiert das Schloss neben einer `https://`-Adresse?",
        it: "Che cosa garantisce il lucchetto accanto a un indirizzo `https://`?",
      },
      choices: {
        a: {
          fr: "Que la connexion est chiffrée.",
          en: "That the connection is encrypted.",
          de: "Dass die Verbindung verschlüsselt ist.",
          it: "Che la connessione è cifrata.",
        },
        b: {
          fr: "Que le certificat correspond bien au nom du site.",
          en: "That the certificate does match the name of the site.",
          de: "Dass das Zertifikat zum Namen der Website passt.",
          it: "Che il certificato corrisponde proprio al nome del sito.",
        },
        c: {
          fr: "Que le site est honnête et qu'on peut lui faire confiance.",
          en: "That the site is honest and can be trusted.",
          de: "Dass die Website seriös ist und man ihr vertrauen kann.",
          it: "Che il sito è onesto e ci si può fidare.",
        },
        d: {
          fr: "Rien : seul HTTP (sans S) protège les mots de passe.",
          en: "Nothing: only HTTP (without S) protects passwords.",
          de: "Nichts: Nur HTTP (ohne S) schützt Passwörter.",
          it: "Niente: solo HTTP (senza S) protegge le password.",
        },
      },
      answers: {
        a: {
          fr: "HTTP circule en clair, comme une carte postale ; HTTPS, c'est la même chose dans une enveloppe scellée. Ne saisissez jamais de mot de passe ni de numéro de carte sur un site en `http://`.",
          en: "HTTP travels in clear, like a postcard; HTTPS is the same thing in a sealed envelope. Never type a password or a card number on an `http://` site.",
          de: "HTTP wird im Klartext übertragen, wie eine Postkarte; HTTPS ist dasselbe in einem versiegelten Umschlag. Geben Sie nie ein Passwort oder eine Kartennummer auf einer `http://`-Seite ein.",
          it: "HTTP viaggia in chiaro, come una cartolina; HTTPS è la stessa cosa in una busta sigillata. Non inserisca mai una password o un numero di carta su un sito `http://`.",
        },
        b: {
          fr: "Le certificat correspond au nom du site… mais un site d'hameçonnage a lui aussi son cadenas ! Cadenas ne veut pas dire site honnête : vérifiez d'abord le nom de domaine.",
          en: "The certificate matches the name of the site… but a phishing site has its padlock too! A padlock does not mean an honest site: check the domain name first.",
          de: "Das Zertifikat passt zum Namen der Website… aber auch eine Phishing-Seite hat ihr Schloss! Schloss heißt nicht seriöse Website: Prüfen Sie zuerst den Domainnamen.",
          it: "Il certificato corrisponde al nome del sito… ma anche un sito di phishing ha il suo lucchetto! Lucchetto non vuol dire sito onesto: verifichi prima il nome di dominio.",
        },
      },
    },
    wifiOwner: {
      kind: "qcm",
      question: {
        fr: "Vous êtes connecté au WiFi d'un café et vous consultez votre messagerie en HTTPS. Que peut voir le propriétaire du WiFi ?",
        en: "You are connected to a café's WiFi and you read your email over HTTPS. What can the owner of the WiFi see?",
        de: "Sie sind mit dem WLAN eines Cafés verbunden und lesen Ihre E-Mails über HTTPS. Was kann der Betreiber des WLANs sehen?",
        it: "È connesso al WiFi di un bar e consulta la posta in HTTPS. Che cosa può vedere il proprietario del WiFi?",
      },
      choices: {
        a: {
          fr: "Que votre appareil est connecté, à quelle heure et pendant combien de temps.",
          en: "That your device is connected, at what time and for how long.",
          de: "Dass Ihr Gerät verbunden ist, zu welcher Uhrzeit und wie lange.",
          it: "Che il Suo dispositivo è connesso, a che ora e per quanto tempo.",
        },
        b: {
          fr: "Les noms de domaine des sites visités.",
          en: "The domain names of the sites visited.",
          de: "Die Domainnamen der besuchten Websites.",
          it: "I nomi di dominio dei siti visitati.",
        },
        c: {
          fr: "Votre mot de passe de messagerie.",
          en: "Your email password.",
          de: "Ihr E-Mail-Passwort.",
          it: "La Sua password della posta.",
        },
        d: {
          fr: "Le contenu de vos messages.",
          en: "The content of your messages.",
          de: "Den Inhalt Ihrer Nachrichten.",
          it: "Il contenuto dei Suoi messaggi.",
        },
      },
      answers: {
        a: {
          fr: "Le propriétaire du WiFi (café, hôtel, employeur) voit les appareils connectés, à quelle heure et pendant combien de temps.",
          en: "The owner of the WiFi (café, hotel, employer) sees the connected devices, at what time and for how long.",
          de: "Der Betreiber des WLANs (Café, Hotel, Arbeitgeber) sieht die verbundenen Geräte, zu welcher Uhrzeit und wie lange.",
          it: "Il proprietario del WiFi (bar, hotel, datore di lavoro) vede i dispositivi connessi, a che ora e per quanto tempo.",
        },
        b: {
          fr: "Il voit aussi les sites visités (les noms de domaine). Grâce à HTTPS, personne en chemin ne voit en revanche le contenu : pages lues, mots de passe, messages.",
          en: "They also see the sites visited (the domain names). Thanks to HTTPS, however, nobody along the way sees the content: pages read, passwords, messages.",
          de: "Er sieht auch die besuchten Websites (die Domainnamen). Dank HTTPS sieht unterwegs aber niemand den Inhalt: gelesene Seiten, Passwörter, Nachrichten.",
          it: "Vede anche i siti visitati (i nomi di dominio). Grazie a HTTPS, invece, nessuno lungo il percorso vede il contenuto: pagine lette, password, messaggi.",
        },
      },
    },
    whoSees: {
      kind: "qcm",
      question: {
        fr: "Qui d'autre voit vos traces sur Internet ?",
        en: "Who else sees your traces on the Internet?",
        de: "Wer sieht sonst noch Ihre Spuren im Internet?",
        it: "Chi altro vede le Sue tracce su Internet?",
      },
      choices: {
        a: {
          fr: "En France, le fournisseur d'accès doit conserver les données de connexion pendant un an.",
          en: "In France, the Internet service provider must keep the connection data for one year.",
          de: "In Frankreich muss der Internetanbieter die Verbindungsdaten ein Jahr lang aufbewahren.",
          it: "In Francia, il fornitore di accesso deve conservare i dati di connessione per un anno.",
        },
        b: {
          fr: "Le site visité voit votre adresse IP, votre navigateur et tout ce que vous faites sur le site.",
          en: "The website visited sees your IP address, your browser and everything you do on the site.",
          de: "Die besuchte Website sieht Ihre IP-Adresse, Ihren Browser und alles, was Sie auf der Seite tun.",
          it: "Il sito visitato vede il Suo indirizzo IP, il Suo browser e tutto ciò che fa sul sito.",
        },
        c: {
          fr: "Les cookies publicitaires suivent l'internaute d'un site à l'autre.",
          en: "Advertising cookies follow the user from one site to another.",
          de: "Werbe-Cookies verfolgen den Nutzer von einer Website zur anderen.",
          it: "I cookie pubblicitari seguono l'utente da un sito all'altro.",
        },
        d: {
          fr: "Le fournisseur d'accès ne voit rien du tout, c'est interdit.",
          en: "The Internet service provider sees nothing at all, it is forbidden.",
          de: "Der Internetanbieter sieht gar nichts, das ist verboten.",
          it: "Il fornitore di accesso non vede proprio nulla, è vietato.",
        },
      },
      answers: {
        a: {
          fr: "Le fournisseur d'accès voit la même chose que le propriétaire d'un WiFi, pour toute la connexion, et doit la conserver un an.",
          en: "The provider sees the same as the owner of a WiFi, for the whole connection, and must keep it for a year.",
          de: "Der Anbieter sieht dasselbe wie der Betreiber eines WLANs, für die ganze Verbindung, und muss es ein Jahr aufbewahren.",
          it: "Il fornitore vede le stesse cose del proprietario di un WiFi, per tutta la connessione, e deve conservarle per un anno.",
        },
        b: {
          fr: "Le site visité voit l'adresse IP, le navigateur et tout ce qui est fait sur le site.",
          en: "The website visited sees the IP address, the browser and everything done on the site.",
          de: "Die besuchte Website sieht die IP-Adresse, den Browser und alles, was auf der Seite getan wird.",
          it: "Il sito visitato vede l'indirizzo IP, il browser e tutto ciò che viene fatto sul sito.",
        },
        c: {
          fr: "Les cookies publicitaires permettent de suivre l'internaute d'un site à l'autre.",
          en: "Advertising cookies make it possible to follow the user from one site to another.",
          de: "Werbe-Cookies ermöglichen es, den Nutzer von einer Website zur anderen zu verfolgen.",
          it: "I cookie pubblicitari permettono di seguire l'utente da un sito all'altro.",
        },
      },
    },
    evilTwin: {
      kind: "qcm",
      question: {
        fr: "Dans un café, deux réseaux WiFi portent presque le même nom que le café. Que peut-il se passer ?",
        en: "In a café, two WiFi networks have almost the same name as the café. What can happen?",
        de: "In einem Café tragen zwei WLAN-Netze fast denselben Namen wie das Café. Was kann passieren?",
        it: "In un bar, due reti WiFi hanno quasi lo stesso nome del bar. Che cosa può succedere?",
      },
      choices: {
        a: {
          fr: "Un pirate a peut-être créé un faux point d'accès : un « jumeau maléfique ».",
          en: 'A hacker may have created a fake access point: an "evil twin".',
          de: "Ein Angreifer hat vielleicht einen gefälschten Zugangspunkt eingerichtet: einen „bösen Zwilling“.",
          it: "Un pirata ha forse creato un falso punto di accesso: un «gemello malvagio».",
        },
        b: {
          fr: "Si vous vous connectez au faux réseau, le pirate voit passer tout votre trafic.",
          en: "If you connect to the fake network, the hacker sees all your traffic go by.",
          de: "Wenn Sie sich mit dem falschen Netz verbinden, sieht der Angreifer Ihren gesamten Datenverkehr.",
          it: "Se si collega alla rete falsa, il pirata vede passare tutto il Suo traffico.",
        },
        c: {
          fr: "Aucun risque : un réseau WiFi ne peut pas en imiter un autre.",
          en: "No risk: a WiFi network cannot imitate another one.",
          de: "Kein Risiko: Ein WLAN kann kein anderes nachahmen.",
          it: "Nessun rischio: una rete WiFi non può imitarne un'altra.",
        },
        d: {
          fr: "Plus il y a de réseaux, plus la connexion est sûre.",
          en: "The more networks there are, the safer the connection.",
          de: "Je mehr Netze es gibt, desto sicherer ist die Verbindung.",
          it: "Più reti ci sono, più la connessione è sicura.",
        },
      },
      answers: {
        a: {
          fr: "N'importe qui peut créer un point d'accès portant le nom du café : c'est le « jumeau maléfique ».",
          en: 'Anyone can create an access point with the name of the café: it is the "evil twin".',
          de: "Jeder kann einen Zugangspunkt mit dem Namen des Cafés einrichten: Das ist der „böse Zwilling“.",
          it: "Chiunque può creare un punto di accesso con il nome del bar: è il «gemello malvagio».",
        },
        b: {
          fr: "Le pirate se place au milieu (attaque de l'homme du milieu) et voit passer tout le trafic. Demandez le nom exact du réseau, ou préférez la 4G / 5G.",
          en: "The hacker sits in the middle (man-in-the-middle attack) and sees all the traffic go by. Ask for the exact network name, or prefer 4G / 5G.",
          de: "Der Angreifer setzt sich in die Mitte (Man-in-the-Middle-Angriff) und sieht den ganzen Datenverkehr. Fragen Sie nach dem genauen Netznamen oder nutzen Sie lieber 4G / 5G.",
          it: "Il pirata si mette in mezzo (attacco man in the middle) e vede passare tutto il traffico. Chieda il nome esatto della rete, o preferisca il 4G / 5G.",
        },
      },
    },
    firewall: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le pare-feu sont vraies ?",
        en: "Which statements about the firewall are true?",
        de: "Welche Aussagen über die Firewall sind richtig?",
        it: "Quali affermazioni sul firewall sono vere?",
      },
      choices: {
        a: {
          fr: "Il filtre les paquets qui entrent et sortent selon des règles ; tout ce qui n'est pas autorisé est bloqué.",
          en: "It filters the packets going in and out according to rules; everything that is not allowed is blocked.",
          de: "Sie filtert ein- und ausgehende Pakete nach Regeln; alles, was nicht erlaubt ist, wird blockiert.",
          it: "Filtra i pacchetti in entrata e in uscita secondo delle regole; tutto ciò che non è autorizzato viene bloccato.",
        },
        b: {
          fr: "Il ferme les ports (les « portes » numérotées de l'ordinateur) qui ne servent pas.",
          en: 'It closes the ports (the numbered "doors" of the computer) that are not used.',
          de: "Sie schließt die Ports (die nummerierten „Türen“ des Computers), die nicht gebraucht werden.",
          it: "Chiude le porte (le «porte» numerate del computer) che non servono.",
        },
        c: {
          fr: "Le pare-feu de la box protège aussi l'ordinateur portable sur le WiFi public d'une gare.",
          en: "The firewall of the home box also protects the laptop on a train station's public WiFi.",
          de: "Die Firewall des Routers zu Hause schützt den Laptop auch im öffentlichen WLAN eines Bahnhofs.",
          it: "Il firewall del modem-router di casa protegge anche il portatile sul WiFi pubblico di una stazione.",
        },
        d: {
          fr: "Il protège contre une pièce jointe piégée que l'on ouvre soi-même.",
          en: "It protects against a booby-trapped attachment that you open yourself.",
          de: "Sie schützt vor einem verseuchten Anhang, den man selbst öffnet.",
          it: "Protegge da un allegato infetto che si apre da soli.",
        },
      },
      answers: {
        a: {
          fr: "Le pare-feu est le portier du réseau : il laisse passer ce qui est autorisé et bloque le reste.",
          en: "The firewall is the doorman of the network: it lets through what is allowed and blocks the rest.",
          de: "Die Firewall ist der Türsteher des Netzwerks: Sie lässt Erlaubtes durch und blockiert den Rest.",
          it: "Il firewall è il portiere della rete: lascia passare ciò che è autorizzato e blocca il resto.",
        },
        b: {
          fr: "Un ordinateur est comme un immeuble aux 65 535 portes numérotées (443 pour le web sécurisé, 25 pour le courriel…). Attention : le pare-feu de la box ne protège que la maison ; hors de chez soi, c'est celui de l'ordinateur qui compte. Et il ne protège pas de ce qu'on laisse entrer soi-même.",
          en: "A computer is like a building with 65,535 numbered doors (443 for the secure web, 25 for email…). Beware: the box's firewall only protects the home; away from home, the computer's own firewall is what counts. And it does not protect against what you let in yourself.",
          de: "Ein Computer ist wie ein Gebäude mit 65.535 nummerierten Türen (443 für das sichere Web, 25 für E-Mail…). Achtung: Die Firewall des Routers schützt nur das Zuhause; unterwegs zählt die des Computers. Und sie schützt nicht vor dem, was man selbst hereinlässt.",
          it: "Un computer è come un palazzo con 65.535 porte numerate (443 per il web sicuro, 25 per la posta…). Attenzione: il firewall del modem-router protegge solo la casa; fuori casa conta quello del computer. E non protegge da ciò che si lascia entrare da soli.",
        },
      },
    },
    vpn: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur le VPN sont vraies ?",
        en: "Which statements about VPNs are true?",
        de: "Welche Aussagen über VPNs sind richtig?",
        it: "Quali affermazioni sulla VPN sono vere?",
      },
      choices: {
        a: {
          fr: "Il crée un tunnel chiffré entre l'appareil et le serveur VPN.",
          en: "It creates an encrypted tunnel between the device and the VPN server.",
          de: "Es baut einen verschlüsselten Tunnel zwischen dem Gerät und dem VPN-Server auf.",
          it: "Crea un tunnel cifrato tra il dispositivo e il server VPN.",
        },
        b: {
          fr: "À l'origine, il sert au télétravail : accéder au réseau de l'entreprise depuis chez soi.",
          en: "Originally, it is used for remote work: accessing the company network from home.",
          de: "Ursprünglich dient es der Telearbeit: von zu Hause auf das Firmennetz zugreifen.",
          it: "In origine serve al telelavoro: accedere alla rete aziendale da casa.",
        },
        c: {
          fr: "Les sites visités voient l'adresse IP du VPN, pas la vôtre.",
          en: "The websites visited see the IP address of the VPN, not yours.",
          de: "Die besuchten Websites sehen die IP-Adresse des VPNs, nicht Ihre.",
          it: "I siti visitati vedono l'indirizzo IP della VPN, non il Suo.",
        },
        d: {
          fr: "Il rend totalement anonyme : même le fournisseur de VPN ne voit rien.",
          en: "It makes you completely anonymous: even the VPN provider sees nothing.",
          de: "Es macht völlig anonym: Selbst der VPN-Anbieter sieht nichts.",
          it: "Rende completamente anonimi: nemmeno il fornitore della VPN vede nulla.",
        },
      },
      answers: {
        a: {
          fr: "Tout le trafic voyage chiffré jusqu'au serveur VPN, qui le relâche ensuite sur Internet.",
          en: "All the traffic travels encrypted to the VPN server, which then releases it on the Internet.",
          de: "Der gesamte Datenverkehr läuft verschlüsselt bis zum VPN-Server, der ihn dann ins Internet weiterleitet.",
          it: "Tutto il traffico viaggia cifrato fino al server VPN, che poi lo rilascia su Internet.",
        },
        b: {
          fr: "Usage d'origine : le télétravail, comme si on était au bureau.",
          en: "Original use: remote work, as if you were at the office.",
          de: "Ursprünglicher Zweck: Telearbeit, als wäre man im Büro.",
          it: "Uso d'origine: il telelavoro, come se si fosse in ufficio.",
        },
        c: {
          fr: "Usage grand public : cacher son trafic au WiFi public et au fournisseur d'accès. Mais pas d'anonymat magique : le fournisseur de VPN voit à son tour ce que voyait le fournisseur d'accès. Méfiance envers les VPN gratuits, souvent payés avec vos données.",
          en: "Consumer use: hiding your traffic from the public WiFi and the provider. But no magic anonymity: the VPN provider now sees what the Internet provider used to see. Beware of free VPNs, often paid for with your data.",
          de: "Privater Gebrauch: den Datenverkehr vor dem öffentlichen WLAN und dem Internetanbieter verbergen. Aber keine magische Anonymität: Der VPN-Anbieter sieht nun, was vorher der Internetanbieter sah. Vorsicht bei kostenlosen VPNs, die oft mit Ihren Daten bezahlt werden.",
          it: "Uso per il grande pubblico: nascondere il traffico al WiFi pubblico e al fornitore di accesso. Ma nessun anonimato magico: il fornitore della VPN vede a sua volta ciò che vedeva il fornitore di accesso. Diffidi delle VPN gratuite, spesso pagate con i Suoi dati.",
        },
      },
    },
    tor: {
      kind: "qcm",
      question: {
        fr: "Quelles affirmations sur Tor sont vraies ?",
        en: "Which statements about Tor are true?",
        de: "Welche Aussagen über Tor sind richtig?",
        it: "Quali affermazioni su Tor sono vere?",
      },
      choices: {
        a: {
          fr: "Le trafic traverse trois relais choisis au hasard, chacun retirant une couche de chiffrement, comme on épluche un oignon.",
          en: "The traffic goes through three randomly chosen relays, each removing one layer of encryption, like peeling an onion.",
          de: "Der Datenverkehr läuft über drei zufällig gewählte Relais, die jeweils eine Verschlüsselungsschicht entfernen, wie beim Schälen einer Zwiebel.",
          it: "Il traffico attraversa tre relè scelti a caso, ognuno dei quali toglie uno strato di cifratura, come quando si sbuccia una cipolla.",
        },
        b: {
          fr: "Le premier relais connaît votre adresse IP mais pas la destination ; le dernier connaît la destination mais pas qui vous êtes.",
          en: "The first relay knows your IP address but not the destination; the last one knows the destination but not who you are.",
          de: "Das erste Relais kennt Ihre IP-Adresse, aber nicht das Ziel; das letzte kennt das Ziel, aber nicht, wer Sie sind.",
          it: "Il primo relè conosce il Suo indirizzo IP ma non la destinazione; l'ultimo conosce la destinazione ma non chi è Lei.",
        },
        c: {
          fr: "Tor est utilisé par des journalistes, des lanceurs d'alerte et des opposants dans les pays qui censurent Internet.",
          en: "Tor is used by journalists, whistleblowers and dissidents in countries that censor the Internet.",
          de: "Tor wird von Journalisten, Whistleblowern und Oppositionellen in Ländern mit Internetzensur genutzt.",
          it: "Tor è usato da giornalisti, informatori e oppositori nei paesi che censurano Internet.",
        },
        d: {
          fr: "On reste anonyme même en se connectant à son compte personnel.",
          en: "You stay anonymous even when you log in to your personal account.",
          de: "Man bleibt anonym, selbst wenn man sich in sein persönliches Konto einloggt.",
          it: "Si resta anonimi anche collegandosi al proprio account personale.",
        },
      },
      answers: {
        a: {
          fr: "C'est le routage en oignon, une idée née dans un laboratoire de la marine américaine dans les années 1990. Le navigateur Tor, un Firefox modifié et gratuit, s'utilise sans configuration.",
          en: "This is onion routing, an idea born in a US Navy laboratory in the 1990s. The Tor Browser, a free modified Firefox, works without any configuration.",
          de: "Das ist das Onion-Routing, eine Idee aus einem Labor der US-Marine in den 1990er Jahren. Der Tor-Browser, ein kostenloser angepasster Firefox, funktioniert ohne Konfiguration.",
          it: "È l'instradamento a cipolla, un'idea nata in un laboratorio della marina statunitense negli anni '90. Il browser Tor, un Firefox modificato e gratuito, si usa senza configurazione.",
        },
        b: {
          fr: "Personne ne sait tout : aucun relais ne connaît à la fois qui vous êtes et où vous allez.",
          en: "Nobody knows everything: no relay knows both who you are and where you are going.",
          de: "Niemand weiß alles: Kein Relais weiß zugleich, wer Sie sind und wohin Sie gehen.",
          it: "Nessuno sa tutto: nessun relè sa allo stesso tempo chi è Lei e dove sta andando.",
        },
        c: {
          fr: "C'est aussi la porte d'entrée du « dark web » (sites en `.onion`). Limites : c'est lent, le dernier relais peut lire le trafic non chiffré (HTTP), et se connecter à son compte personnel annule l'anonymat.",
          en: 'It is also the gateway to the "dark web" (`.onion` sites). Limits: it is slow, the last relay can read unencrypted traffic (HTTP), and logging in to your personal account cancels anonymity.',
          de: "Es ist auch das Tor zum „Darknet“ (`.onion`-Seiten). Grenzen: Es ist langsam, das letzte Relais kann unverschlüsselten Verkehr (HTTP) lesen, und das Einloggen in sein persönliches Konto hebt die Anonymität auf.",
          it: "È anche la porta d'ingresso del «dark web» (siti `.onion`). Limiti: è lento, l'ultimo relè può leggere il traffico non cifrato (HTTP) e collegarsi al proprio account personale annulla l'anonimato.",
        },
      },
    },
  },
};
