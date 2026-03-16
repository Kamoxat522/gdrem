import type { Paragraph } from '../types'

export const paragraphs: Paragraph[] = [
  // ===========================
  // Buergerliches Gesetzbuch (BGB)
  // ===========================
  {
    id: 'bgb-12',
    section: '§ 12 BGB',
    title: 'Namensrecht',
    law: 'BGB',
    summary:
      'Schutz des buergerlichen Namens gegen unbefugte Nutzung. Wer in seinem Recht zur Fuehrung eines Namens beeintraechtigt wird, kann Beseitigung und bei Wiederholungsgefahr Unterlassung verlangen. Zentrale Anspruchsgrundlage bei Domainstreitigkeiten neben dem Markenrecht.',
    tags: ['domainprobleme'],
    relatedCases: [
      'bgh-mitwohnzentrale',
      'bgh-shell',
      'bgh-solingen-info',
      'bgh-weltonline',
      'bgh-gattungsbegriff',
    ],
  },
  {
    id: 'bgb-90',
    section: '§ 90 BGB',
    title: 'Begriff der Sache',
    law: 'BGB',
    summary:
      'Sachen im Sinne des Gesetzes sind nur koerperliche Gegenstaende. Relevant fuer die Abgrenzung zwischen Sachen und digitalen Produkten bzw. Software, da Software als solche keine koerperliche Sache darstellt.',
    tags: ['vertragsrecht', 'kaufvertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-116',
    section: '§ 116 BGB',
    title: 'Geheimer Vorbehalt',
    law: 'BGB',
    summary:
      'Eine Willenserklaerung ist nicht deshalb nichtig, weil sich der Erklaerende insgeheim vorbehalt, das Erklaerte nicht zu wollen. Die Norm steht im Kontext der Definition und Wirksamkeit von Willenserklaerungen.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['bgh-reisevertragsrecht'],
  },
  {
    id: 'bgb-119',
    section: '§ 119 BGB',
    title: 'Anfechtbarkeit wegen Irrtums',
    law: 'BGB',
    summary:
      'Abs. 1 Alt. 1: Inhaltsirrtum. Abs. 1 Alt. 2: Erklaerungsirrtum (Versprechen, Verschreiben, Vertippen). Abs. 2: Eigenschaftsirrtum. Zentrale Norm fuer die Anfechtung von Willenserklaerungen, besonders relevant bei Online-Vertragsschluessen, z.B. bei Preisfehlern im Internet.',
    tags: ['willenserklaerung', 'vertragsrecht', 'vertragsabschluesse-internet'],
    relatedCases: ['bgh-notebook', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-120',
    section: '§ 120 BGB',
    title: 'Anfechtbarkeit wegen falscher Uebermittlung',
    law: 'BGB',
    summary:
      'Eine Willenserklaerung kann angefochten werden, wenn sie durch die zur Uebermittlung verwendete Person oder Einrichtung unbewusst unrichtig uebermittelt worden ist. Relevant bei Softwarefehlern, die zu falschen Preisangaben im Online-Handel fuehren.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['bgh-notebook', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-121',
    section: '§ 121 BGB',
    title: 'Anfechtungsfrist',
    law: 'BGB',
    summary:
      'Die Anfechtung muss ohne schuldhaftes Zoegern (unverzueglich) erfolgen, nachdem der Anfechtungsberechtigte von dem Anfechtungsgrund Kenntnis erlangt hat. Die Frist beginnt mit Kenntniserlangung vom Anfechtungsgrund.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-122',
    section: '§ 122 BGB',
    title: 'Schadensersatzpflicht des Anfechtenden',
    law: 'BGB',
    summary:
      'Der Anfechtende hat dem Anfechtungsgegner den Vertrauensschaden (negatives Interesse) zu ersetzen, den dieser dadurch erleidet, dass er auf die Gueltigkeit der Erklaerung vertraut hat. Die Ersatzpflicht besteht nicht, wenn der Beschaedigte den Anfechtungsgrund kannte oder kennen musste.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['bgh-notebook', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-130',
    section: '§ 130 BGB',
    title: 'Wirksamwerden der Willenserklaerung gegenueber Abwesenden',
    law: 'BGB',
    summary:
      'Eine Willenserklaerung wird wirksam, wenn sie dem Empfaenger zugeht. Zugangsvoraussetzungen: Gelangen in den Herrschaftsbereich des Empfaengers, auf verkehrsuebliche Weise, mit der Moeglichkeit der Kenntnisnahme. Besonders relevant fuer den Zugang von E-Mails.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['ag-meldorf-email'],
  },
  {
    id: 'bgb-133',
    section: '§ 133 BGB',
    title: 'Auslegung einer Willenserklaerung',
    law: 'BGB',
    summary:
      'Bei der Auslegung einer Willenserklaerung ist der wirkliche Wille zu erforschen und nicht an dem buchstaeblichen Sinne des Ausdrucks zu haften. Zusammen mit § 157 BGB bildet diese Norm die Grundlage der Vertragsauslegung.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-142',
    section: '§ 142 BGB',
    title: 'Wirkung der Anfechtung',
    law: 'BGB',
    summary:
      'Abs. 1: Ein anfechtbares Rechtsgeschaeft wird als von Anfang an nichtig angesehen (ex-tunc-Nichtigkeit), wenn es angefochten wird. Die Anfechtung beseitigt das Rechtsgeschaeft rueckwirkend.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-143',
    section: '§ 143 BGB',
    title: 'Anfechtungserklaerung',
    law: 'BGB',
    summary:
      'Die Anfechtung erfolgt durch Erklaerung gegenueber dem Anfechtungsgegner. Die Anfechtungserklaerung ist eine einseitige empfangsbeduerftie Willenserklaerung.',
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-145',
    section: '§ 145 BGB',
    title: 'Bindung an den Antrag',
    law: 'BGB',
    summary:
      'Wer einem anderen die Schliessung eines Vertrags antraegt, ist an den Antrag gebunden. Grundnorm des Vertragsangebots. Relevant fuer die Frage, ob eine Online-Warenpraesentation ein verbindliches Angebot oder eine invitatio ad offerendum darstellt.',
    tags: ['vertragsrecht', 'willenserklaerung', 'vertragsabschluesse-internet'],
    relatedCases: ['bgh-notebook', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-147',
    section: '§ 147 BGB',
    title: 'Annahmefrist',
    law: 'BGB',
    summary:
      'Der einem Anwesenden gemachte Antrag kann nur sofort angenommen werden. Der einem Abwesenden gemachte Antrag kann bis zu dem Zeitpunkt angenommen werden, in welchem der Antragende den Eingang der Antwort unter regelmaessigen Umstaenden erwarten darf.',
    tags: ['vertragsrecht', 'vertragsabschluesse-internet'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-157',
    section: '§ 157 BGB',
    title: 'Auslegung von Vertraegen',
    law: 'BGB',
    summary:
      'Vertraege sind so auszulegen, wie Treu und Glauben mit Ruecksicht auf die Verkehrssitte es erfordern. Zusammen mit § 133 BGB Grundlage der normativen Vertragsauslegung.',
    tags: ['vertragsrecht'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-164',
    section: '§ 164 BGB',
    title: 'Wirkung der Erklaerung des Vertreters',
    law: 'BGB',
    summary:
      'Abs. 1 S. 1: Eine Willenserklaerung, die jemand innerhalb der ihm zustehenden Vertretungsmacht im Namen des Vertretenen abgibt, wirkt unmittelbar fuer und gegen den Vertretenen. Drei Voraussetzungen: eigene Willenserklaerung, im fremden Namen, mit Vertretungsmacht.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-ebay-konto'],
  },
  {
    id: 'bgb-174',
    section: '§ 174 BGB',
    title: 'Einseitiges Rechtsgeschaeft eines Bevollmaechtigten',
    law: 'BGB',
    summary:
      'Ein einseitiges Rechtsgeschaeft, das ein Bevollmaechtigter einem anderen gegenueber vornimmt, ist unwirksam, wenn der Bevollmaechtigte eine Vollmachtsurkunde nicht vorlegt und der andere das Rechtsgeschaeft aus diesem Grunde unverzueglich zurueckweist.',
    tags: ['vertragsrecht', 'willenserklaerung'],
    relatedCases: ['bgh-reisevertragsrecht'],
  },
  {
    id: 'bgb-177',
    section: '§ 177 BGB',
    title: 'Vertragsschluss durch Vertreter ohne Vertretungsmacht',
    law: 'BGB',
    summary:
      'Abs. 1: Ein von einem Vertreter ohne Vertretungsmacht geschlossener Vertrag haengt von der Genehmigung des Vertretenen ab. Relevant beim Handeln unter fremdem Namen, z.B. bei unbefugter Nutzung eines eBay-Kontos.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-ebay-konto'],
  },
  {
    id: 'bgb-179',
    section: '§ 179 BGB',
    title: 'Haftung des Vertreters ohne Vertretungsmacht',
    law: 'BGB',
    summary:
      'Wer als Vertreter einen Vertrag geschlossen hat, haftet dem anderen Teil, wenn der Vertretene die Genehmigung verweigert. Der Vertreter haftet nach Wahl des Geschaeftsgegners auf Erfuellung oder Schadensersatz.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-ebay-konto'],
  },
  {
    id: 'bgb-195',
    section: '§§ 195, 199 BGB',
    title: 'Regelmaessige Verjaehrungsfrist',
    law: 'BGB',
    summary:
      '§ 195: Die regelmaessige Verjaehrungsfrist betraegt drei Jahre. § 199: Beginn der regelmaessigen Verjaehrungsfrist mit Schluss des Jahres, in dem der Anspruch entstanden ist und der Glaeubiger Kenntnis erlangt hat (Ultimoregelung).',
    tags: ['vertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-226',
    section: '§ 226 BGB',
    title: 'Schikaneverbot',
    law: 'BGB',
    summary:
      'Die Ausuebung eines Rechts ist unzulaessig, wenn sie nur den Zweck haben kann, einem anderen Schaden zuzufuegen. Relevant bei rechtsmissbraeuchlichen Domainregistrierungen und Vertragsanfechtungen.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-gattungsbegriff', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-241a',
    section: '§ 241a BGB',
    title: 'Unbestellte Leistungen',
    law: 'BGB',
    summary:
      'Durch die Lieferung unbestellter Sachen oder die Erbringung unbestellter sonstiger Leistungen wird ein Anspruch gegen den Verbraucher nicht begruendet. Verbraucherschutzvorschrift gegen aufgedraengte Leistungen.',
    tags: ['vertragsrecht', 'kaufvertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-242',
    section: '§ 242 BGB',
    title: 'Leistung nach Treu und Glauben',
    law: 'BGB',
    summary:
      'Der Schuldner ist verpflichtet, die Leistung so zu bewirken, wie Treu und Glauben mit Ruecksicht auf die Verkehrssitte es erfordern. Generalklausel des Privatrechts, die als Korrektiv bei allen Schuldverhaeltnissen herangezogen wird.',
    tags: ['vertragsrecht'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-253',
    section: '§ 253 BGB',
    title: 'Immaterieller Schaden (Schmerzensgeld)',
    law: 'BGB',
    summary:
      'Wegen eines Schadens, der nicht Vermoegensschaden ist, kann Entschaedigung in Geld nur in den durch das Gesetz bestimmten Faellen gefordert werden. Relevant bei Produzentenhaftung nach § 823 BGB, wo Schmerzensgeld moeglich ist, im Gegensatz zur Produkthaftung nach ProdHaftG.',
    tags: ['produkthaftung', 'produzentenhaftung'],
    relatedCases: [],
  },
  {
    id: 'bgb-278',
    section: '§ 278 BGB',
    title: 'Verantwortlichkeit des Schuldners fuer Dritte',
    law: 'BGB',
    summary:
      'Der Schuldner hat ein Verschulden seines gesetzlichen Vertreters und der Personen, deren er sich zur Erfuellung seiner Verbindlichkeit bedient, in gleichem Umfang zu vertreten wie eigenes Verschulden (Erfuellungsgehilfe).',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-reisevertragsrecht'],
  },
  {
    id: 'bgb-280',
    section: '§ 280 BGB',
    title: 'Schadensersatz wegen Pflichtverletzung',
    law: 'BGB',
    summary:
      'Abs. 1: Verletzt der Schuldner eine Pflicht aus dem Schuldverhaeltnis, so kann der Glaeubiger Ersatz des hierdurch entstehenden Schadens verlangen. Zentrale Norm des allgemeinen Leistungsstoerungsrechts, anwendbar auch auf Softwarevertraege.',
    tags: ['vertragsrecht', 'softwarevertraege'],
    relatedCases: ['bgh-ebay-konto'],
  },
  {
    id: 'bgb-284',
    section: '§ 284 BGB',
    title: 'Ersatz vergeblicher Aufwendungen',
    law: 'BGB',
    summary:
      'Anstelle des Schadensersatzes statt der Leistung kann der Glaeubiger Ersatz der Aufwendungen verlangen, die er im Vertrauen auf den Erhalt der Leistung gemacht hat. Alternative zum Schadensersatz bei Softwarevertragsstoerungen.',
    tags: ['vertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-288',
    section: '§ 288 BGB',
    title: 'Verzugszinsen',
    law: 'BGB',
    summary:
      'Abs. 1 S. 2: Verzugszinsen betragen fuenf Prozentpunkte ueber dem Basiszinssatz. Gesetzliche Regelung der Verzugszinsen als Mindestverzugsschaden.',
    tags: ['vertragsrecht'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'bgb-291',
    section: '§ 291 BGB',
    title: 'Prozesszinsen',
    law: 'BGB',
    summary:
      'Zinsen auf eine Geldschuld ab Rechtshaengigkeit. Ergaenzt die Verzugszinsregelung ab dem Zeitpunkt der Klageerhebung.',
    tags: ['vertragsrecht'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'bgb-305',
    section: '§§ 305–310 BGB',
    title: 'Allgemeine Geschaeftsbedingungen (AGB)',
    law: 'BGB',
    summary:
      '§ 305 Abs. 1: Definition AGB. § 305 Abs. 2: Einbeziehungsvoraussetzungen. § 305b: Vorrang individueller Vereinbarungen. § 305c: Ueberraschende Klauseln (Abs. 1) und Unklarheitenregel (Abs. 2). § 307: Inhaltskontrolle mit Transparenzgebot (Abs. 1 S. 2). § 308: Klauselverbote mit Wertungsmoeglichkeit. § 309: Klauselverbote ohne Wertungsmoeglichkeit. § 310: Persoenlicher und sachlicher Anwendungsbereich.',
    tags: ['agb', 'vertragsrecht', 'softwarevertraege', 'vertragsabschluesse-internet'],
    relatedCases: [
      'olg-koeln-agb-amazon',
      'olg-muenchen-amazon-dash',
      'olg-hamburg-uebertragung-software',
      'lg-hamburg-weitergabe-software',
    ],
  },
  {
    id: 'bgb-312b',
    section: '§ 312b BGB',
    title: 'Ausserhalb von Geschaeftsraeumen geschlossene Vertraege',
    law: 'BGB',
    summary:
      'Definition von ausserhalb von Geschaeftsraeumen geschlossenen Vertraegen zwischen Unternehmer und Verbraucher. Systematischer Zusammenhang mit dem Widerrufsrecht.',
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-312c',
    section: '§ 312c BGB',
    title: 'Fernabsatzvertraege',
    law: 'BGB',
    summary:
      'Fernabsatzvertraege sind Vertraege, bei denen der Unternehmer und der Verbraucher fuer die Vertragsverhandlungen und den Vertragsschluss ausschliesslich Fernkommunikationsmittel verwenden. Grundlage des Verbraucherschutzes im E-Commerce.',
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-312d',
    section: '§ 312d BGB',
    title: 'Informationspflichten',
    law: 'BGB',
    summary:
      'Vorvertragliche Informationspflichten bei Fernabsatzvertraegen i.V.m. Art. 246a EGBGB. Umfasst Identitaet des Unternehmers, wesentliche Eigenschaften der Ware, Preis, Lieferkosten, Widerrufsrecht und weitere Angaben.',
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht'],
    relatedCases: ['bgh-wasserbett'],
  },
  {
    id: 'bgb-312g',
    section: '§ 312g BGB',
    title: 'Widerrufsrecht',
    law: 'BGB',
    summary:
      'Abs. 1: Widerrufsrecht des Verbrauchers bei Fernabsatzvertraegen. Abs. 2: Ausnahmen vom Widerrufsrecht, u.a. Nr. 1 (Kundenspezifikation), Nr. 6 (entsiegelte Software), Nr. 13 (digitale Inhalte bei Zustimmung und Kenntnis des Verlusts).',
    tags: ['widerrufsrecht', 'vertragsabschluesse-internet'],
    relatedCases: ['bgh-wasserbett'],
  },
  {
    id: 'bgb-312i',
    section: '§ 312i BGB',
    title: 'Allgemeine Pflichten im elektronischen Geschaeftsverkehr',
    law: 'BGB',
    summary:
      'Abs. 1: Pflichten bei Vertragsschluss im elektronischen Geschaeftsverkehr: Mittel zur Fehlererkennung und -berichtigung (Nr. 1), Information ueber AGB (Nr. 2), Zugangsbestaetigung (Nr. 3), Abrufbarkeit der Vertragsbestimmungen (Nr. 4). Gilt im B2B- und B2C-Bereich.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-312j',
    section: '§ 312j BGB',
    title: 'Besondere Pflichten im elektronischen Geschaeftsverkehr gegenueber Verbrauchern',
    law: 'BGB',
    summary:
      'Abs. 2: Informationspflichten unmittelbar vor der Bestellung (wesentliche Eigenschaften, Gesamtpreis). Abs. 3: Button-Loesung – der Bestellbutton muss mit "zahlungspflichtig bestellen" oder gleichwertiger Formulierung beschriftet sein. Abs. 4: Ohne ordnungsgemaesse Button-Loesung kommt kein wirksamer Vertrag zustande.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'bgb-312k',
    section: '§ 312k BGB',
    title: 'Abweichende Vereinbarungen',
    law: 'BGB',
    summary:
      'Abs. 1 S. 1: Von den Vorschriften der §§ 312 ff. BGB darf nicht zum Nachteil des Verbrauchers abgewichen werden. Halbzwingender Charakter des Verbraucherschutzrechts im elektronischen Geschaeftsverkehr.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'bgb-327',
    section: '§§ 327–327u BGB',
    title: 'Verbrauchervertraege ueber digitale Produkte',
    law: 'BGB',
    summary:
      'Neue Regelungen (seit 2022) fuer digitale Inhalte und Dienstleistungen. Umfasst Anwendungsbereich (§ 327), Bereitstellungspflicht (§ 327b), Vertragsmaessigkeit (§§ 327d-327g), Maengelrechte (§ 327i), Nacherfuellung (§ 327l), Vertragsbeendigung (§ 327m), Minderung (§ 327n) und Aenderungsrecht des Unternehmers (§ 327r).',
    tags: ['kaufvertragsrecht', 'softwarevertraege', 'vertragsabschluesse-internet'],
    relatedCases: [],
  },
  {
    id: 'bgb-346',
    section: '§ 346 BGB',
    title: 'Wirkungen des Ruecktritts',
    law: 'BGB',
    summary:
      'Rueckgewaehr der empfangenen Leistungen bei Ruecktritt vom Vertrag. Im Kontext des Widerrufsrechts regelt diese Norm die Rueckabwicklung des Vertrags, einschliesslich Wertersatz fuer gezogene Nutzungen.',
    tags: ['widerrufsrecht', 'vertragsrecht'],
    relatedCases: ['bgh-wasserbett'],
  },
  {
    id: 'bgb-355',
    section: '§ 355 BGB',
    title: 'Widerrufsrecht bei Verbrauchervertraegen',
    law: 'BGB',
    summary:
      'Abs. 1: Recht des Verbrauchers, seine Vertragserklaerung innerhalb von 14 Tagen ohne Angabe von Gruenden zu widerrufen. Abs. 2: Widerrufsfrist beginnt bei Warenlieferung mit Erhalt der Ware, bei Dienstleistungen mit Vertragsschluss. Zentrale Norm des Widerrufsrechts.',
    tags: ['widerrufsrecht', 'vertragsabschluesse-internet'],
    relatedCases: ['bgh-wasserbett'],
  },
  {
    id: 'bgb-356',
    section: '§ 356 BGB',
    title: 'Widerrufsrecht bei Fernabsatz- und Aussergeschaeftsraumvertraegen',
    law: 'BGB',
    summary:
      'Abs. 3 S. 2: Bei fehlender oder fehlerhafter Widerrufsbelehrung verlaengert sich die Widerrufsfrist auf 12 Monate und 14 Tage. Abs. 5: Erloeschen des Widerrufsrechts bei digitalen Inhalten bei Zustimmung und Kenntnis des Verlusts des Widerrufsrechts.',
    tags: ['widerrufsrecht', 'vertragsabschluesse-internet'],
    relatedCases: [],
  },
  {
    id: 'bgb-357',
    section: '§ 357 BGB',
    title: 'Rechtsfolgen des Widerrufs',
    law: 'BGB',
    summary:
      'Rueckgewaehrpflichten und Wertersatz bei Widerruf von Verbrauchervertraegen. Der Unternehmer muss den Kaufpreis erstatten, der Verbraucher die Ware zuruecksenden. Wertersatz nur bei ausdruecklicher Belehrung.',
    tags: ['widerrufsrecht'],
    relatedCases: ['bgh-wasserbett'],
  },
  {
    id: 'bgb-433',
    section: '§ 433 BGB',
    title: 'Vertragstypische Pflichten beim Kaufvertrag',
    law: 'BGB',
    summary:
      'Abs. 1: Pflicht des Verkaeufers zur Uebergabe der Sache und Verschaffung des Eigentums, frei von Sach- und Rechtsmaengeln. Abs. 2: Pflicht des Kaeufers zur Zahlung und Abnahme. Auf Softwarekauf anwendbar i.V.m. § 453 BGB.',
    tags: ['kaufvertragsrecht', 'vertragsrecht', 'softwarevertraege'],
    relatedCases: ['bgh-ebay-konto', 'olg-duesseldorf-preisirrtum'],
  },
  {
    id: 'bgb-434',
    section: '§§ 434, 435 BGB',
    title: 'Sachmangel und Rechtsmangel',
    law: 'BGB',
    summary:
      '§ 434: Definition des Sachmangels anhand subjektiver und objektiver Anforderungen. § 435: Definition des Rechtsmangels. Relevant fuer die Bestimmung von Softwaremaengeln bei Kaufvertraegen, etwa wenn Software nicht die vereinbarten Funktionen erfuellt.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-437',
    section: '§ 437 BGB',
    title: 'Rechte des Kaeufers bei Maengeln',
    law: 'BGB',
    summary:
      'Nr. 1: Nacherfuellung (§ 439). Nr. 2: Ruecktritt (§ 323) oder Minderung (§ 441). Nr. 3: Schadensersatz (§ 280) oder Ersatz vergeblicher Aufwendungen (§ 284). Zentrale Norm der Maengelgewaehrleistung im Kaufrecht, auch fuer Softwarekaufvertraege.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-438',
    section: '§ 438 BGB',
    title: 'Verjaehrung der Maengelansprueche',
    law: 'BGB',
    summary:
      'Abs. 1 Nr. 3: Regelmaessige Verjaehrungsfrist fuer Maengelansprueche betraegt zwei Jahre ab Ablieferung der Sache. Gilt auch fuer Softwarekaufvertraege.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-439',
    section: '§ 439 BGB',
    title: 'Nacherfuellung',
    law: 'BGB',
    summary:
      'Der Kaeufer kann als Nacherfuellung nach seiner Wahl die Beseitigung des Mangels oder die Lieferung einer mangelfreien Sache verlangen. Bei Software bedeutet dies: Bugfix oder Neulieferung einer mangelfreien Version.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-453',
    section: '§ 453 BGB',
    title: 'Rechtskauf',
    law: 'BGB',
    summary:
      'Die Vorschriften ueber den Sachkauf gelten entsprechend fuer den Kauf von Rechten und sonstigen Gegenstaenden. Software wird als "sonstiger Gegenstand" eingeordnet, wodurch das Kaufrecht bei dauerhafter Ueberlassung anwendbar ist.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-475a',
    section: '§§ 475a–477 BGB',
    title: 'Verbrauchsgueterkauf',
    law: 'BGB',
    summary:
      '§ 475a: Sonderregelungen fuer digitale Produkte. § 475b: Sachmangel bei Ware mit digitalen Elementen. § 475c: Dauerhaft bereitgestellte digitale Elemente. § 476: Abweichende Vereinbarungen zu Lasten des Verbrauchers. § 477: Beweislastumkehr zugunsten des Verbrauchers.',
    tags: ['kaufvertragsrecht', 'vertragsabschluesse-internet'],
    relatedCases: [],
  },
  {
    id: 'bgb-535',
    section: '§ 535 BGB',
    title: 'Inhalt und Hauptpflichten des Mietvertrags',
    law: 'BGB',
    summary:
      'Pflicht des Vermieters zur Gebrauchsgewaehrung und Erhaltung im gebrauchstauglichen Zustand. Pflicht des Mieters zur Mietzahlung. Relevant fuer zeitlich befristete Softwareueberlassung wie SaaS- und Abo-Modelle.',
    tags: ['softwarevertraege', 'vertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-536a',
    section: '§ 536a BGB',
    title: 'Schadensersatz und Aufwendungsersatz bei Miete',
    law: 'BGB',
    summary:
      'Verschuldensunabhaengiger Schadensersatzanspruch des Mieters, wenn ein Mangel bereits bei Vertragsschluss vorhanden ist (anfaenglicher Mangel). Relevant bei vorinstallierter fehlerhafter Software in Mietmodellen.',
    tags: ['softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-540',
    section: '§ 540 BGB',
    title: 'Gebrauchsueberlassung an Dritte',
    law: 'BGB',
    summary:
      'Der Mieter ist ohne Erlaubnis des Vermieters nicht berechtigt, den Gebrauch der Mietsache einem Dritten zu ueberlassen. Relevant fuer Nutzungsbeschraenkungen in Softwarelizenzvertraegen bei zeitlich begrenzter Ueberlassung.',
    tags: ['softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-626',
    section: '§ 626 BGB',
    title: 'Fristlose Kuendigung aus wichtigem Grund',
    law: 'BGB',
    summary:
      'Dauerschuldverhaeltnisse koennen aus wichtigem Grund ohne Einhaltung einer Kuendigungsfrist gekuendigt werden, wenn dem Kuendigenden die Fortsetzung des Vertrags unzumutbar ist. Relevant bei der AGB-rechtlichen Beurteilung von Kontenschliessungen durch Plattformbetreiber.',
    tags: ['vertragsrecht', 'agb'],
    relatedCases: ['olg-koeln-agb-amazon'],
  },
  {
    id: 'bgb-631',
    section: '§ 631 BGB',
    title: 'Vertragstypische Pflichten beim Werkvertrag',
    law: 'BGB',
    summary:
      'Pflicht des Unternehmers zur Herstellung des versprochenen Werkes und des Bestellers zur Entrichtung der Verguetung. Relevant fuer Individualsoftwareerstellung, bei der ein funktionsfaehiges Ergebnis geschuldet ist.',
    tags: ['softwarevertraege', 'vertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'bgb-634',
    section: '§ 634 BGB',
    title: 'Rechte des Bestellers bei Maengeln',
    law: 'BGB',
    summary:
      'Nr. 1: Nacherfuellung. Nr. 2: Selbstbeseitigung und Aufwendungsersatz. Nr. 3: Ruecktritt oder Minderung. Nr. 4: Schadensersatz. Maengelgewaehrleistung im Werkvertragsrecht, anwendbar bei Individualsoftwareerstellung.',
    tags: ['softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'bgb-649',
    section: '§ 649 BGB',
    title: 'Kuendigungsrecht des Bestellers',
    law: 'BGB',
    summary:
      'Der Besteller kann bis zur Vollendung des Werkes jederzeit den Vertrag kuendigen. Der Unternehmer behaelt den Verguetungsanspruch abzueglich ersparter Aufwendungen.',
    tags: ['vertragsrecht'],
    relatedCases: ['ag-meldorf-email'],
  },
  {
    id: 'bgb-651g',
    section: '§ 651g BGB',
    title: 'Ansprueche nach Reisevertragsrecht',
    law: 'BGB',
    summary:
      'Abs. 1: Monatsfrist fuer die Anmeldung von Reisemaengeln. Zentrale Norm im BGH-Fall zur Definition der Willenserklaerung und zur Abgrenzung von geschaeftsaehnlichen Handlungen.',
    tags: ['vertragsrecht', 'willenserklaerung'],
    relatedCases: ['bgh-reisevertragsrecht'],
  },
  {
    id: 'bgb-675',
    section: '§ 675 BGB',
    title: 'Entgeltliche Geschaeftsbesorgung',
    law: 'BGB',
    summary:
      'Auf einen Dienstvertrag oder Werkvertrag, der eine Geschaeftsbesorgung zum Gegenstand hat, finden die entsprechenden Vorschriften Anwendung. Relevant fuer die rechtliche Einordnung bestimmter Online-Dienstleistungen.',
    tags: ['vertragsrecht'],
    relatedCases: ['ag-meldorf-email'],
  },
  {
    id: 'bgb-812',
    section: '§ 812 BGB',
    title: 'Herausgabeanspruch (Bereicherungsrecht)',
    law: 'BGB',
    summary:
      'Abs. 1 S. 1: Leistungskondiktion und Eingriffskondiktion. Wer etwas ohne rechtlichen Grund erlangt hat, ist zur Herausgabe verpflichtet. Abs. 1 S. 1 2. Alt.: Eingriffskondiktion bei Urheberrechtsverletzungen als Grundlage fuer Bereicherungsansprueche.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-notebook'],
  },
  {
    id: 'bgb-823',
    section: '§ 823 BGB',
    title: 'Schadensersatzpflicht (Deliktsrecht)',
    law: 'BGB',
    summary:
      'Abs. 1: Verschuldensabhaengige Haftung fuer die Verletzung von Leben, Koerper, Gesundheit, Freiheit, Eigentum oder einem sonstigen Recht. Rechtsgrundlage der Produzentenhaftung mit den Fallgruppen Konstruktions-, Fabrikations-, Instruktions- und Produktbeobachtungsfehler. Keine Haftungshoechstbetraege, kein Selbstbehalt, Schmerzensgeld moeglich.',
    tags: ['produkthaftung', 'produzentenhaftung', 'domainprobleme'],
    relatedCases: ['bgh-shell'],
  },
  {
    id: 'bgb-826',
    section: '§ 826 BGB',
    title: 'Sittenwidrige vorsaetzliche Schaedigung',
    law: 'BGB',
    summary:
      'Wer in einer gegen die guten Sitten verstossenden Weise einem anderen vorsaetzlich Schaden zufuegt, ist zum Ersatz verpflichtet. Relevant bei sittenwidrigem Domaingrabbing und rechtsmissbraeuchlichen Domainregistrierungen.',
    tags: ['domainprobleme'],
    relatedCases: ['bgh-gattungsbegriff'],
  },
  {
    id: 'bgb-1004',
    section: '§ 1004 BGB',
    title: 'Beseitigungs- und Unterlassungsanspruch',
    law: 'BGB',
    summary:
      'Anspruch auf Beseitigung einer Beeintraechtigung und Unterlassung bei Wiederholungsgefahr. Wird analog bei Domainstreitigkeiten i.V.m. § 12 BGB angewandt, um die Loeschung oder Uebertragung einer Domain zu erreichen.',
    tags: ['domainprobleme'],
    relatedCases: ['bgh-gattungsbegriff'],
  },

  // ===========================
  // Designgesetz (DesignG)
  // ===========================
  {
    id: 'designg-1',
    section: '§§ 1 Abs. 1, 11, 27, 28 DesignG',
    title: 'Designschutz',
    law: 'DesignG',
    summary:
      '§ 1 I: Schutz zwei- und dreidimensionaler Erscheinungsformen eines Erzeugnisses. § 11: Anmeldung beim DPMA. §§ 27, 28: Schutzdauer 5 Jahre ab Anmeldung, Verlaengerung in 5-Jahres-Schritten bis maximal 25 Jahre.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // EGBGB
  // ===========================
  {
    id: 'egbgb-246a',
    section: 'Art. 246a EGBGB',
    title: 'Informationspflichten bei Fernabsatzvertraegen',
    law: 'EGBGB',
    summary:
      'Umfangreicher Katalog vorvertraglicher Informationspflichten: wesentliche Eigenschaften (Nr. 1), Identitaet des Unternehmers (Nr. 2-3), Preis (Nr. 4-5), Zahlungsmodalitaeten (Nr. 7), Funktionsweise digitaler Inhalte (Nr. 14), Interoperabilitaet (Nr. 15) sowie Widerrufsrecht (Abs. 2-3). Gilt i.V.m. § 312d BGB.',
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },

  // ===========================
  // EU-Richtlinien und Verordnungen
  // ===========================
  {
    id: 'eu-rl-91-250',
    section: 'RL 91/250/EWG (jetzt RL 2009/24/EG)',
    title: 'Rechtsschutz von Computerprogrammen',
    law: 'EU-Richtlinie',
    summary:
      'Art. 1 Abs. 1-2: Schutzgegenstand (Computerprogramme in jeder Ausdrucksform, nicht aber Ideen und Grundsaetze). Art. 1 Abs. 3: Schutzvoraussetzung ist die eigene geistige Schoepfung, andere Kriterien duerfen nicht angewandt werden. Art. 4-6: Zustimmungsbeduerfte Handlungen, Ausnahmen und Dekompilierung. Grundlage der §§ 69a ff. UrhG.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [
      'eugh-sas-wpl',
      'eugh-bsa-kulturministerium',
      'olg-hamburg-uebertragung-software',
      'bgh-geburtstagszug',
    ],
  },
  {
    id: 'eu-rl-2001-29',
    section: 'RL 2001/29/EG',
    title: 'Harmonisierung des Urheberrechts in der Informationsgesellschaft',
    law: 'EU-Richtlinie',
    summary:
      'Art. 2 Buchst. a: Vervielfaeltigungsrecht. Art. 3 Abs. 1: Recht der oeffentlichen Zugaenglichmachung. Harmonisierter Rechtsrahmen des Urheberrechts in der EU. Der Werkbegriff "eigene geistige Schoepfung" wurde durch die EuGH-Rechtsprechung entwickelt.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [
      'bgh-testversion',
      'eugh-sas-wpl',
      'eugh-bsa-kulturministerium',
      'bgh-geburtstagszug',
    ],
  },
  {
    id: 'eu-rl-96-9',
    section: 'RL 96/9/EG',
    title: 'Rechtlicher Schutz von Datenbanken',
    law: 'EU-Richtlinie',
    summary:
      'Art. 3 Abs. 1: Datenbankwerke sind als eigene geistige Schoepfung des Urhebers geschuetzt. Grundlage des zweigleisigen Datenbankschutzes (urheberrechtlich und sui-generis).',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'eu-rl-2006-116',
    section: 'RL 2006/116/EG',
    title: 'Schutzdauer des Urheberrechts',
    law: 'EU-Richtlinie',
    summary:
      'Art. 6: Lichtbildwerke sind als eigene geistige Schoepfung geschuetzt. Harmonisierung der Schutzdauer des Urheberrechts und bestimmter verwandter Schutzrechte in der EU.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'eu-rl-93-13',
    section: 'RL 93/13/EWG',
    title: 'Missbraeuchliche Klauseln in Verbrauchervertraegen',
    law: 'EU-Richtlinie',
    summary:
      'Art. 3: Definition missbraeuchlicher Klauseln. Art. 5: Transparenzgebot und Auslegungsregel. Art. 7: Mittel zur Verhinderung missbraeuchlicher Klauseln. Grundlage der deutschen AGB-Kontrolle nach §§ 305 ff. BGB.',
    tags: ['agb', 'vertragsabschluesse-internet'],
    relatedCases: ['olg-koeln-agb-amazon', 'olg-muenchen-amazon-dash'],
  },
  {
    id: 'eu-rl-2011-83',
    section: 'RL 2011/83/EU',
    title: 'Verbraucherrechte',
    law: 'EU-Richtlinie',
    summary:
      'Art. 3: Anwendungsbereich. Art. 4: Vollharmonisierung. Art. 8: Informationspflichten und Button-Loesung. Grundlage der §§ 312j, 312d BGB zum Verbraucherschutz im elektronischen Geschaeftsverkehr.',
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'eu-rl-2019-770',
    section: 'RL (EU) 2019/770',
    title: 'Digitale-Inhalte-Richtlinie',
    law: 'EU-Richtlinie',
    summary:
      'Vertragsrechtliche Aspekte der Bereitstellung digitaler Inhalte und digitaler Dienstleistungen. Grundlage der §§ 327 ff. BGB, die Maengelrechte und Aktualisierungspflichten fuer digitale Produkte regeln.',
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'eu-rl-2019-771',
    section: 'RL (EU) 2019/771',
    title: 'Warenkauf-Richtlinie',
    law: 'EU-Richtlinie',
    summary:
      'Vertragsrechtliche Aspekte des Warenkaufs einschliesslich Waren mit digitalen Elementen. Grundlage der Kaufrechtsreform 2022 und der §§ 475a ff. BGB.',
    tags: ['kaufvertragsrecht'],
    relatedCases: [],
  },
  {
    id: 'eu-rom-i-vo',
    section: 'Rom-I-VO (VO (EG) Nr. 593/2008)',
    title: 'Anwendbares Recht bei vertraglichen Schuldverhaeltnissen',
    law: 'EU-Verordnung',
    summary:
      'Art. 6: Verbrauchervertraege unterliegen dem Recht des Staates, in dem der Verbraucher seinen gewoehnlichen Aufenthalt hat. Abs. 2: Rechtswahl zulaessig, darf aber nicht zum Entzug zwingender Schutzvorschriften fuehren ("Rosinentheorie").',
    tags: ['vertragsabschluesse-internet', 'agb'],
    relatedCases: ['olg-koeln-agb-amazon', 'olg-muenchen-amazon-dash'],
  },
  {
    id: 'eu-rom-ii-vo',
    section: 'Rom-II-VO (VO (EG) Nr. 864/2007)',
    title: 'Anwendbares Recht bei ausservertraglichen Schuldverhaeltnissen',
    law: 'EU-Verordnung',
    summary:
      'Art. 4 Abs. 1: Lex loci damni (Recht des Staates, in dem der Schaden eingetreten ist). Art. 6 Abs. 1: Unlauterer Wettbewerb – es gilt das Recht des Staates, in dem die Wettbewerbsbeziehungen beeintraechtigt werden.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },

  // ===========================
  // Gebrauchsmustergesetz (GebrMG)
  // ===========================
  {
    id: 'gebrmg-1',
    section: '§§ 1 Abs. 1, 4 Abs. 1, 23 GebrMG',
    title: 'Gebrauchsmusterschutz',
    law: 'GebrMG',
    summary:
      '§ 1 I: Erfindungen mit erfinderischem Schritt koennen als Gebrauchsmuster geschuetzt werden. § 4 I: Anmeldung beim DPMA. § 23: Schutzdauer 3 Jahre, verlaengerbar bis maximal 10 Jahre. Sogenanntes "kleines Patent" mit einfacherem Anmeldeverfahren.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Grundgesetz (GG)
  // ===========================
  {
    id: 'gg-1',
    section: 'Art. 1 Abs. 1, Art. 2 Abs. 1 GG',
    title: 'Allgemeines Persoenlichkeitsrecht',
    law: 'GG',
    summary:
      'Schutz der Menschenwuerde (Art. 1 I) und der freien Entfaltung der Persoenlichkeit (Art. 2 I). Grundlage des allgemeinen Persoenlichkeitsrechts als sonstiges Recht i.S.d. § 823 Abs. 1 BGB und Basis fuer den Schutz immaterieller Gueter.',
    tags: ['immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Gesetz gegen Wettbewerbsbeschraenkungen (GWB)
  // ===========================
  {
    id: 'gwb-20',
    section: '§ 20 Abs. 1 GWB',
    title: 'Verbotenes Verhalten marktbeherrschender Unternehmen',
    law: 'GWB',
    summary:
      'Marktbeherrschende Unternehmen duerfen andere Unternehmen nicht unbillig behindern oder gegenueber gleichartigen Unternehmen unterschiedlich behandeln. Relevant bei der DENIC als marktbeherrschende Registrierungsstelle fuer .de-Domains.',
    tags: ['domainprobleme'],
    relatedCases: ['bgh-ambiente'],
  },

  // ===========================
  // Halbleiterschutzgesetz (HalblSchG)
  // ===========================
  {
    id: 'halblschg-1',
    section: '§§ 1, 3, 5 Abs. 2 HalblSchG',
    title: 'Halbleiterschutz',
    law: 'HalblSchG',
    summary:
      'Schutz von Topographien mikroelektronischer Halbleitererzeugnisse. Anmeldung beim DPMA erforderlich. Schutzdauer betraegt 10 Jahre. Spezielles Schutzrecht fuer die Layoutgestaltung von Computerchips.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Handelsgesetzbuch (HGB)
  // ===========================
  {
    id: 'hgb-37',
    section: '§ 37 Abs. 2 HGB',
    title: 'Firmennamensschutz',
    law: 'HGB',
    summary:
      'Unterlassungsanspruch bei unbefugtem Firmengebrauch. Wer eine ihm nicht zustehende Firma gebraucht, kann auf Unterlassung in Anspruch genommen werden. Anspruchsgrundlage bei Domainstreitigkeiten mit Firmennamen.',
    tags: ['domainprobleme'],
    relatedCases: [],
  },
  {
    id: 'hgb-377',
    section: '§ 377 HGB',
    title: 'Maengelruege',
    law: 'HGB',
    summary:
      'Unverzuegliche Untersuchungs- und Ruegepflicht des Kaeufers im Handelsverkehr. Die Maengelruege ist eine geschaeftsaehnliche Handlung, vergleichbar mit der Anmeldung von Reisemaengeln nach § 651g BGB.',
    tags: ['vertragsrecht'],
    relatedCases: ['bgh-reisevertragsrecht'],
  },

  // ===========================
  // Kunsturhebergesetz (KUG)
  // ===========================
  {
    id: 'kug-22',
    section: '§§ 22, 23 KUG',
    title: 'Recht am eigenen Bild',
    law: 'KUG',
    summary:
      '§ 22: Bildnisse duerfen nur mit Einwilligung des Abgebildeten verbreitet oder oeffentlich zur Schau gestellt werden. § 23: Ausnahmen fuer Personen der Zeitgeschichte, Versammlungen, Kunstwerke und Bildnisse, die einem hoeherem Interesse der Kunst dienen.',
    tags: ['immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Markengesetz (MarkenG)
  // ===========================
  {
    id: 'markg-4',
    section: '§ 4 MarkenG',
    title: 'Entstehung des Markenschutzes',
    law: 'MarkenG',
    summary:
      'Nr. 1: Markenschutz durch Eintragung in das vom DPMA gefuehrte Register. Nr. 2: Durch Benutzung im geschaeftlichen Verkehr und Erlangung von Verkehrsgeltung. Nr. 3: Durch notorische Bekanntheit im Sinne der Pariser Verbandsuebereinkunft.',
    tags: ['gewerblicher-rechtsschutz'],
    relatedCases: ['bgh-ambiente'],
  },
  {
    id: 'markg-5',
    section: '§ 5 MarkenG',
    title: 'Geschaeftliche Bezeichnungen',
    law: 'MarkenG',
    summary:
      'Abs. 1: Unternehmenskennzeichen als besonderes Kennzeichenrecht. Abs. 3: Werktitel als Kennzeichen fuer Druckschriften, Filmwerke, Software und vergleichbare Werke. Schutz geschaeftlicher Bezeichnungen gegen Verwechslungsgefahr.',
    tags: ['gewerblicher-rechtsschutz', 'domainprobleme'],
    relatedCases: ['bgh-shell', 'bgh-wetter-de', 'bgh-gattungsbegriff'],
  },
  {
    id: 'markg-14',
    section: '§ 14 MarkenG',
    title: 'Ausschliessliches Recht des Inhabers einer Marke; Unterlassungsanspruch',
    law: 'MarkenG',
    summary:
      'Abs. 2: Verschiedene Verletzungstatbestaende. Nr. 1: Identitaetsschutz (identisches Zeichen, identische Waren/DL). Nr. 2: Verwechslungsschutz (aehnliches Zeichen, aehnliche Waren/DL). Nr. 3: Bekanntheitsschutz (Ausnutzung oder Beeintraechtigung). Zentrale Anspruchsgrundlage bei Markenverletzungen durch Domainnamen.',
    tags: ['gewerblicher-rechtsschutz', 'domainprobleme'],
    relatedCases: ['bgh-shell', 'bgh-ambiente', 'bgh-gattungsbegriff'],
  },
  {
    id: 'markg-15',
    section: '§ 15 MarkenG',
    title: 'Ausschliessliches Recht des Inhabers einer geschaeftlichen Bezeichnung',
    law: 'MarkenG',
    summary:
      'Abs. 2: Verwechslungsgefahr bei geschaeftlichen Bezeichnungen. Abs. 3: Schutz bekannter geschaeftlicher Bezeichnungen gegen Ausnutzung oder Beeintraechtigung. Abs. 4: Unterlassungsanspruch. Abs. 5: Schadensersatzanspruch bei Verschulden.',
    tags: ['gewerblicher-rechtsschutz', 'domainprobleme'],
    relatedCases: ['bgh-shell', 'bgh-ambiente', 'bgh-wetter-de', 'bgh-gattungsbegriff'],
  },
  {
    id: 'markg-32',
    section: '§ 32 MarkenG',
    title: 'Anmeldung',
    law: 'MarkenG',
    summary:
      'Markenschutz wird durch Anmeldung beim Deutschen Patent- und Markenamt (DPMA) erworben. Die Anmeldung muss Angaben zum Anmelder, Wiedergabe der Marke und Waren-/Dienstleistungsverzeichnis enthalten.',
    tags: ['gewerblicher-rechtsschutz'],
    relatedCases: [],
  },
  {
    id: 'markg-47',
    section: '§ 47 MarkenG',
    title: 'Schutzdauer und Verlaengerung',
    law: 'MarkenG',
    summary:
      'Schutzdauer betraegt 10 Jahre ab dem Anmeldetag, Verlaengerung um jeweils 10 Jahre moeglich. Dadurch kann der Markenschutz theoretisch unbegrenzt aufrechterhalten werden.',
    tags: ['gewerblicher-rechtsschutz'],
    relatedCases: [],
  },

  // ===========================
  // Patentgesetz (PatG)
  // ===========================
  {
    id: 'patg-1',
    section: '§ 1 Abs. 1 PatG',
    title: 'Patentfaehige Erfindungen',
    law: 'PatG',
    summary:
      'Patente werden fuer Erfindungen auf allen Gebieten der Technik erteilt, sofern sie neu sind, auf einer erfinderischen Taetigkeit beruhen und gewerblich anwendbar sind. Die vier Voraussetzungen der Patentfaehigkeit.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },
  {
    id: 'patg-16',
    section: '§ 16 PatG',
    title: 'Schutzdauer',
    law: 'PatG',
    summary:
      'Das Patent hat eine Laufzeit von 20 Jahren ab dem Anmeldetag. Die Schutzdauer ist nicht verlaengerbar (Ausnahme: ergaenzendes Schutzzertifikat bei Arzneimitteln).',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },
  {
    id: 'patg-34',
    section: '§ 34 PatG',
    title: 'Patentanmeldung',
    law: 'PatG',
    summary:
      'Anmeldung beim Deutschen Patent- und Markenamt (DPMA). Die Anmeldung muss eine Beschreibung, Patentansprueche und gegebenenfalls Zeichnungen enthalten.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Produkthaftungsgesetz (ProdHaftG)
  // ===========================
  {
    id: 'prodhaftg-1',
    section: '§ 1 ProdHaftG',
    title: 'Haftung',
    law: 'ProdHaftG',
    summary:
      'Abs. 1: Verschuldensunabhaengige Gefaehrdungshaftung des Herstellers fuer Personen- und Sachschaeden durch fehlerhafte Produkte. Nur bei Sachen, die gewoehnlich fuer den privaten Ge- oder Verbrauch bestimmt sind. Kein Schmerzensgeld moeglich.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-2',
    section: '§ 2 ProdHaftG',
    title: 'Produkt',
    law: 'ProdHaftG',
    summary:
      'Produkt im Sinne dieses Gesetzes ist jede bewegliche Sache, auch wenn sie einen Teil einer anderen Sache bildet. Umstritten bei Software: die herrschende Meinung bejaht die Produkteigenschaft jedenfalls bei Software auf koerperlichem Datentraeger.',
    tags: ['produkthaftung', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-4',
    section: '§ 4 Abs. 2 ProdHaftG',
    title: 'Haftung des Importeurs',
    law: 'ProdHaftG',
    summary:
      'Jeder, der ein Produkt zum Zweck des Verkaufs, der Vermietung oder einer anderen Form des Vertriebs in den EWR einfuehrt, haftet wie ein Hersteller. Wichtiger Unterschied zur Produzentenhaftung nach § 823 BGB, die keine spezielle Importeurhaftung kennt.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-10',
    section: '§ 10 ProdHaftG',
    title: 'Hoechstbetrag',
    law: 'ProdHaftG',
    summary:
      'Der Hersteller haftet bei Personenschaeden hoechstens mit einem Kapitalbetrag von 85 Millionen Euro. Diese Haftungsobergrenze gilt nur fuer Personenschaeden, nicht fuer Sachschaeden.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-11',
    section: '§ 11 ProdHaftG',
    title: 'Selbstbeteiligung bei Sachschaeden',
    law: 'ProdHaftG',
    summary:
      'Der Geschaedigte hat Sachschaeden bis zu einem Betrag von 500 Euro selbst zu tragen (Bagatellgrenze). Wichtiger Unterschied zur Produzentenhaftung nach § 823 BGB, bei der keine Selbstbeteiligung gilt.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-12',
    section: '§§ 12, 13 ProdHaftG',
    title: 'Verjaehrung und Erloeschen',
    law: 'ProdHaftG',
    summary:
      '§ 12: Verjaehrungsfrist betraegt 3 Jahre ab Kenntnis vom Schaden und Hersteller (ohne Ultimoregelung, anders als § 199 BGB). § 13: Absolute Erloeschensfrist von 10 Jahren ab Inverkehrbringen des Produkts.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-14',
    section: '§ 14 ProdHaftG',
    title: 'Unabdingbarkeit',
    law: 'ProdHaftG',
    summary:
      'Die Ersatzpflicht des Herstellers nach diesem Gesetz darf im Voraus weder ausgeschlossen noch beschraenkt werden. Zwingendes Recht zum Schutz der Geschaedigten.',
    tags: ['produkthaftung'],
    relatedCases: [],
  },
  {
    id: 'prodhaftg-15',
    section: '§ 15 Abs. 2 ProdHaftG',
    title: 'Verhaeltnis zu anderen Rechtsvorschriften',
    law: 'ProdHaftG',
    summary:
      'Weitergehende Ansprueche nach anderen Vorschriften bleiben unberuehrt. Produkthaftung nach ProdHaftG und Produzentenhaftung nach § 823 BGB bestehen als eigenstaendige Anspruchsgrundlagen nebeneinander.',
    tags: ['produkthaftung', 'produzentenhaftung'],
    relatedCases: [],
  },

  // ===========================
  // Sortenschutzgesetz (SortenSchG)
  // ===========================
  {
    id: 'sortenschg-13',
    section: '§§ 13, 22 Abs. 1 SortenSchG',
    title: 'Sortenschutz',
    law: 'SortenSchG',
    summary:
      '§ 13: Schutzdauer betraegt 25 Jahre (30 Jahre fuer bestimmte Pflanzenarten wie Hopfen, Kartoffeln, Reben). § 22 I: Anmeldung beim Bundessortenamt. Spezialschutzrecht fuer Pflanzenzuechtungen.',
    tags: ['gewerblicher-rechtsschutz', 'immaterialgueterrecht'],
    relatedCases: [],
  },

  // ===========================
  // Telemediengesetz (TMG)
  // ===========================
  {
    id: 'tmg-1',
    section: '§ 1 Abs. 1 S. 1 TMG',
    title: 'Anwendungsbereich',
    law: 'TMG',
    summary:
      'Definition der Telemedien als elektronische Informations- und Kommunikationsdienste. Der Begriff der Telemedien in § 312i BGB entspricht der Legaldefinition des § 1 Abs. 1 S. 1 TMG.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'tmg-7',
    section: '§ 7 TMG',
    title: 'Allgemeine Grundsaetze (Providerhaftung)',
    law: 'TMG',
    summary:
      'Haftungsprivilegierungen fuer Diensteanbieter (Telemedienprovider). Diensteanbieter sind fuer eigene Informationen verantwortlich, fuer fremde Informationen gelten abgestufte Haftungsregeln je nach Art des Dienstes.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: [],
  },

  // ===========================
  // Unterlassungsklagengesetz (UKlaG)
  // ===========================
  {
    id: 'uklag-1',
    section: '§§ 1–5 UKlaG',
    title: 'Unterlassungsklagen bei Verbraucherschutzverstoessen',
    law: 'UKlaG',
    summary:
      '§ 1: Unterlassungsanspruch bei AGB-Verstoessen. § 2: Unterlassungsanspruch bei Verbraucherschutzverletzungen. § 3: Aktivlegitimation qualifizierter Einrichtungen. § 4: Qualifizierte Einrichtungen. § 5: Abmahnkostenerstattung. Prozessuale Grundlage fuer Verbandsklagen im Verbraucherschutz.',
    tags: ['agb', 'vertragsabschluesse-internet'],
    relatedCases: ['olg-koeln-agb-amazon', 'olg-muenchen-amazon-dash'],
  },

  // ===========================
  // Urheberrechtsgesetz (UrhG)
  // ===========================
  {
    id: 'urhg-1',
    section: '§ 1 UrhG',
    title: 'Allgemeines',
    law: 'UrhG',
    summary:
      'Die Urheber von Werken der Literatur, Wissenschaft und Kunst geniessen fuer ihre Werke Schutz nach Massgabe dieses Gesetzes. Grundsatznorm des Urheberrechts, die den allgemeinen Schutzanspruch normiert.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-2-1',
    section: '§ 2 Abs. 1 UrhG',
    title: 'Geschuetzte Werke – Werkkatalog',
    law: 'UrhG',
    summary:
      'Aufzaehlung der geschuetzten Werkarten: Sprachwerke (Nr. 1), Musikwerke (Nr. 2), pantomimische Werke (Nr. 3), Werke der bildenden Kuenste einschliesslich Baukunst und angewandter Kunst (Nr. 4), Lichtbildwerke (Nr. 5), Filmwerke (Nr. 6), Darstellungen wissenschaftlicher oder technischer Art (Nr. 7). Nicht abschliessende Aufzaehlung.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug', 'olg-hamburg-urheberrecht-websites'],
  },
  {
    id: 'urhg-2-2',
    section: '§ 2 Abs. 2 UrhG',
    title: 'Geschuetzte Werke – Persoenliche geistige Schoepfung',
    law: 'UrhG',
    summary:
      'Werke im Sinne dieses Gesetzes sind nur persoenliche geistige Schoepfungen. Dies ist der allgemeine Werkbegriff mit vier Voraussetzungen: menschliches Schaffen, geistiger Gehalt, wahrnehmbare Formgestaltung und Individualitaet (Schoepfungshoehe).',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['bgh-geburtstagszug', 'eugh-bsa-kulturministerium'],
  },
  {
    id: 'urhg-7',
    section: '§ 7 UrhG',
    title: 'Urheber',
    law: 'UrhG',
    summary:
      'Urheber ist der Schoepfer des Werkes. Nur natuerliche Personen koennen Urheber sein (Schoepferprinzip). Juristische Personen koennen keine Urheber sein, ihnen koennen aber Nutzungsrechte eingeraeumt werden.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-11',
    section: '§ 11 UrhG',
    title: 'Allgemeines (Urheberrecht im subjektiven Sinn)',
    law: 'UrhG',
    summary:
      'Das Urheberrecht schuetzt den Urheber in seinen geistigen und persoenlichen Beziehungen zum Werk und in der Nutzung des Werkes. Es dient zugleich der Sicherung einer angemessenen Verguetung fuer die Nutzung des Werkes.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-12',
    section: '§ 12 UrhG',
    title: 'Veroeffentlichungsrecht',
    law: 'UrhG',
    summary:
      'Der Urheber hat das Recht zu bestimmen, ob und wie sein Werk zu veroeffentlichen ist. Persoenlichkeitsrechtliche Einzelbefugnis des Urhebers als Teil des Urheberpersoenlichkeitsrechts.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-13',
    section: '§ 13 UrhG',
    title: 'Anerkennung der Urheberschaft',
    law: 'UrhG',
    summary:
      'Der Urheber hat das Recht auf Anerkennung seiner Urheberschaft am Werk. Er kann bestimmen, ob das Werk mit einer Urheberbezeichnung zu versehen und welche Bezeichnung zu verwenden ist (Namensnennungsrecht).',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-14',
    section: '§ 14 UrhG',
    title: 'Entstellung des Werks',
    law: 'UrhG',
    summary:
      'Der Urheber hat das Recht, eine Entstellung oder andere Beeintraechtigung seines Werkes zu verbieten, die geeignet ist, seine berechtigten geistigen oder persoenlichen Interessen am Werk zu gefaehrden. Schutz der Werkintegritaet.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-15',
    section: '§ 15 UrhG',
    title: 'Allgemeines Verwertungsrecht',
    law: 'UrhG',
    summary:
      'Abs. 1: Recht zur koerperlichen Verwertung (Vervielfaeltigung, Verbreitung, Ausstellung). Abs. 2: Recht zur unkoerperlichen Verwertung (Vortrag, Auffuehrung, oeffentliche Zugaenglichmachung, Sendung etc.). Zentrale Norm fuer die systematische Gliederung der Verwertungsrechte.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-testversion'],
  },
  {
    id: 'urhg-16',
    section: '§ 16 UrhG',
    title: 'Vervielfaeltigungsrecht',
    law: 'UrhG',
    summary:
      'Das Recht, Vervielfaeltigungsstuecke des Werkes herzustellen, gleichviel ob voruebergehend oder dauerhaft und in welchem Verfahren oder in welcher Zahl. Umfasst jede koerperliche Fixierung, die geeignet ist, das Werk wahrnehmbar zu machen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-17',
    section: '§ 17 UrhG',
    title: 'Verbreitungsrecht',
    law: 'UrhG',
    summary:
      'Abs. 1: Recht, Original oder Vervielfaeltigungsstuecke der Oeffentlichkeit anzubieten oder in Verkehr zu bringen. Abs. 2: Erschoepfungsgrundsatz – nach erstmaligem Inverkehrbringen mit Zustimmung im EU/EWR-Raum ist die Weiterverbreitung zulaessig.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-18',
    section: '§ 18 UrhG',
    title: 'Ausstellungsrecht',
    law: 'UrhG',
    summary:
      'Das Recht, das Original oder Vervielfaeltigungsstuecke eines unveroeffentlichten Werkes der bildenden Kuenste oder eines unveroeffentlichten Lichtbildwerkes oeffentlich zur Schau zu stellen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-19a',
    section: '§ 19a UrhG',
    title: 'Recht der oeffentlichen Zugaenglichmachung',
    law: 'UrhG',
    summary:
      'Das Recht, das Werk drahtgebunden oder drahtlos der Oeffentlichkeit in einer Weise zugaenglich zu machen, dass es Mitgliedern der Oeffentlichkeit von Orten und zu Zeiten ihrer Wahl zugaenglich ist. Besonders relevant fuer das Internet und den Online-Vertrieb von Software.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['bgh-testversion', 'olg-hamburg-urheberrecht-websites'],
  },
  {
    id: 'urhg-20',
    section: '§ 20 UrhG',
    title: 'Senderecht',
    law: 'UrhG',
    summary:
      'Das Recht, das Werk durch Funk, insbesondere durch Ton- und Fernsehrundfunk, Satellitenrundfunk, Kabelfunk oder aehnliche technische Mittel, der Oeffentlichkeit zugaenglich zu machen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-23',
    section: '§ 23 UrhG',
    title: 'Bearbeitungen und Umgestaltungen',
    law: 'UrhG',
    summary:
      'Bearbeitungen oder andere Umgestaltungen eines Werkes duerfen nur mit Einwilligung des Urhebers veroeffentlicht oder verwertet werden. Relevant bei der Uebernahme und Umgestaltung von Website-Inhalten und Software.',
    tags: ['urheberrecht'],
    relatedCases: ['olg-hamburg-urheberrecht-websites'],
  },
  {
    id: 'urhg-25',
    section: '§ 25 Abs. 1 UrhG',
    title: 'Zugang zu Werkstuecken',
    law: 'UrhG',
    summary:
      'Der Urheber kann vom Besitzer des Originals oder eines Vervielfaeltigungsstueckes seines Werkes verlangen, dass er ihm das Original oder das Stueck zugaenglich macht, soweit dies zur Herstellung von Vervielfaeltigungen erforderlich ist.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-29',
    section: '§ 29 Abs. 1 UrhG',
    title: 'Rechtsgeschaefte ueber das Urheberrecht',
    law: 'UrhG',
    summary:
      'Das Urheberrecht ist nicht uebertragbar, es sei denn, es wird in Erfuellung einer Verfuegung von Todes wegen oder an Miterben im Wege der Erbauseinandersetzung uebertragen. Kernprinzip der Unuebertragbarkeit des Urheberrechts im deutschen Recht.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-31',
    section: '§ 31 UrhG',
    title: 'Einraeumung von Nutzungsrechten',
    law: 'UrhG',
    summary:
      'Abs. 1: Der Urheber kann einem anderen das Recht einraeumen, das Werk in einzelnen oder allen Nutzungsarten zu nutzen. Abs. 2: Einfaches Nutzungsrecht. Abs. 3: Ausschliessliches Nutzungsrecht. Abs. 5: Zweckuebertragungsregel – im Zweifel wird nur das fuer den Vertragszweck erforderliche Nutzungsrecht eingeraeumt.',
    tags: ['urheberrecht', 'softwarevertraege'],
    relatedCases: [],
  },
  {
    id: 'urhg-32',
    section: '§ 32 UrhG',
    title: 'Angemessene Verguetung',
    law: 'UrhG',
    summary:
      'Abs. 1 S. 3: Anspruch auf Einwilligung in Vertragsaenderung zur angemessenen Verguetung. Abs. 2 S. 2: Bestimmung der Angemessenheit nach gemeinsamen Verguetungsregeln. Zentrale Norm zum Schutz der Urheberverguetung.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'urhg-32a',
    section: '§ 32a Abs. 1 S. 1 UrhG',
    title: 'Weitere Beteiligung des Urhebers',
    law: 'UrhG',
    summary:
      'Bestseller-Paragraph: Hat der Urheber einem anderen ein Nutzungsrecht eingeraeumt und steht die vereinbarte Gegenleistung in einem auffaelligen Missverhaeltnis zu den Ertraegen, kann der Urheber eine Aenderung des Vertrages verlangen. Nachtraegliche Korrektur bei Misserfolg.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'urhg-34',
    section: '§ 34 UrhG',
    title: 'Uebertragung von Nutzungsrechten',
    law: 'UrhG',
    summary:
      'Abs. 1: Nutzungsrechte koennen nur mit Zustimmung des Urhebers uebertragen werden. Diese persoenlichkeitsrechtliche Schutzkomponente stellt sicher, dass der Urheber die Kontrolle ueber die Uebertragung seiner Rechte behaelt.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['olg-hamburg-uebertragung-software', 'lg-hamburg-weitergabe-software'],
  },
  {
    id: 'urhg-35',
    section: '§ 35 Abs. 1 UrhG',
    title: 'Einraeumung weiterer Nutzungsrechte',
    law: 'UrhG',
    summary:
      'Der Inhaber eines ausschliesslichen Nutzungsrechts kann weitere Nutzungsrechte nur mit Zustimmung des Urhebers einraeumen. Schutz des Urhebers bei der Vergabe von Unterlizenzen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-36',
    section: '§ 36 Abs. 1 UrhG (aF)',
    title: 'Angemessene Verguetung (alte Fassung)',
    law: 'UrhG',
    summary:
      'Vorgaengerregelung zu § 32 UrhG. Anspruch auf angemessene Verguetung bei Einraeumung von Nutzungsrechten. Wurde durch die Urheberrechtsreform 2002 durch § 32 UrhG ersetzt.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'urhg-39',
    section: '§ 39 Abs. 1 UrhG',
    title: 'Aenderungsverbot',
    law: 'UrhG',
    summary:
      'Der Inhaber eines Nutzungsrechts darf das Werk, dessen Titel oder Urheberbezeichnung nicht aendern, wenn nichts anderes vereinbart ist. Dispositives Aenderungsverbot zum Schutz der Werkintegritaet.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-42',
    section: '§ 42 Abs. 1 UrhG',
    title: 'Rueckrufsrecht wegen gewandelter Ueberzeugung',
    law: 'UrhG',
    summary:
      'Der Urheber kann ein Nutzungsrecht zurueckrufen, wenn das Werk seiner Ueberzeugung nicht mehr entspricht und ihm die Verwertung nicht mehr zugemutet werden kann. Ausdruck des Urheberpersoenlichkeitsrechts.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-44a',
    section: '§§ 44a ff. UrhG',
    title: 'Schranken des Urheberrechts',
    law: 'UrhG',
    summary:
      'Gesetzlich erlaubte Nutzungen, die das Urheberrecht im oeffentlichen Interesse oder zugunsten bestimmter Nutzergruppen einschraenken. Umfasst u.a. voruebergehende Vervielfaeltigungshandlungen (§ 44a), Rechtspflege (§ 45), Zitate (§ 51) und Privatkopie (§ 53).',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-51',
    section: '§ 51 UrhG',
    title: 'Zitate',
    law: 'UrhG',
    summary:
      'Zulaessig ist die Vervielfaeltigung, Verbreitung und oeffentliche Wiedergabe eines veroeffentlichten Werkes zum Zweck des Zitats, sofern die Nutzung in ihrem Umfang durch den besonderen Zweck gerechtfertigt ist.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-53',
    section: '§ 53 UrhG',
    title: 'Vervielfaeltigungen zum privaten Gebrauch',
    law: 'UrhG',
    summary:
      'Zulaessig sind einzelne Vervielfaeltigungen eines Werkes durch eine natuerliche Person zum privaten Gebrauch auf beliebigen Traegern. Die Privatkopie-Schranke gilt nicht fuer Computerprogramme (§ 69a Abs. 4).',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-60a',
    section: '§ 60a UrhG',
    title: 'Unterricht und Lehre',
    law: 'UrhG',
    summary:
      'Zulaessig ist die Vervielfaeltigung, Verbreitung und oeffentliche Zugaenglichmachung fuer Unterricht und Lehre an Bildungseinrichtungen. Schrankenregelung fuer den Bildungsbereich.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-60c',
    section: '§ 60c UrhG',
    title: 'Wissenschaftliche Forschung',
    law: 'UrhG',
    summary:
      'Zulaessig sind Vervielfaeltigungen fuer die eigene wissenschaftliche Forschung. Schrankenregelung zugunsten der Wissenschaftsfreiheit.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-64',
    section: '§ 64 UrhG',
    title: 'Schutzdauer',
    law: 'UrhG',
    summary:
      'Das Urheberrecht erlischt siebzig Jahre nach dem Tod des Urhebers (post mortem auctoris). Danach wird das Werk gemeinfrei und kann von jedermann frei genutzt werden.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-geburtstagszug'],
  },
  {
    id: 'urhg-69a',
    section: '§ 69a UrhG',
    title: 'Gegenstand des Schutzes (Computerprogramme)',
    law: 'UrhG',
    summary:
      'Abs. 1: Computerprogramme einschliesslich Entwurfsmaterial sind geschuetzt. Abs. 2: Ideen und Grundsaetze sind nicht geschuetzt. Abs. 3: Schutzvoraussetzung ist "eigene geistige Schoepfung" mit abgesenktem Massstab gegenueber § 2 Abs. 2. Abs. 3 S. 2: Keine qualitativen oder aesthetischen Kriterien. Zentrale Norm fuer den urheberrechtlichen Softwareschutz.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['eugh-bsa-kulturministerium', 'olg-hamburg-urheberrecht-websites'],
  },
  {
    id: 'urhg-69b',
    section: '§ 69b UrhG',
    title: 'Urheber in Arbeits- und Dienstverhaeltnissen',
    law: 'UrhG',
    summary:
      'Wird ein Computerprogramm von einem Arbeitnehmer in Wahrnehmung seiner Aufgaben oder nach den Anweisungen seines Arbeitgebers geschaffen, so ist ausschliesslich der Arbeitgeber zur Ausuebung aller vermoegensrechtlichen Befugnisse berechtigt, sofern nichts anderes vereinbart ist.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-69c',
    section: '§ 69c UrhG',
    title: 'Zustimmungsbeduertige Handlungen',
    law: 'UrhG',
    summary:
      'Nr. 1: Vervielfaeltigung. Nr. 2: Umarbeitung. Nr. 3: Verbreitung mit Erschoepfung nach erstem Verkauf im EU/EWR (Nr. 3 S. 2, besonders relevant fuer gebrauchte Software nach EuGH UsedSoft). Nr. 4: Oeffentliche Wiedergabe einschliesslich Zugaenglichmachung. Zentrale Norm fuer die Verwertungsrechte bei Computerprogrammen.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [
      'bgh-testversion',
      'olg-hamburg-uebertragung-software',
      'lg-hamburg-weitergabe-software',
      'lg-berlin-onlinespiele',
    ],
  },
  {
    id: 'urhg-69d',
    section: '§ 69d UrhG',
    title: 'Ausnahmen von den zustimmungsbeduerftigen Handlungen',
    law: 'UrhG',
    summary:
      'Bestimmte Handlungen des zur Benutzung Berechtigten beduerfen keiner Zustimmung des Rechtsinhabers, insbesondere die bestimmungsgemasse Benutzung einschliesslich Fehlerberichtigung, die Erstellung einer Sicherungskopie und die Beobachtung, Untersuchung und das Testen der Funktionsweise.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: ['olg-hamburg-urheberrecht-websites'],
  },
  {
    id: 'urhg-69e',
    section: '§ 69e UrhG',
    title: 'Dekompilierung',
    law: 'UrhG',
    summary:
      'Die Vervielfaeltigung des Codes und die Uebersetzung der Codeform sind zulaessig, wenn dies unerlasslich ist, um die erforderlichen Informationen zur Herstellung der Interoperabilitaet eines unabhaengig geschaffenen Computerprogramms zu erhalten.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-69f',
    section: '§ 69f UrhG',
    title: 'Rechtsverletzungen (Computerprogramme)',
    law: 'UrhG',
    summary:
      'Vernichtungsanspruch fuer rechtswidrig hergestellte oder verbreitete Vervielfaeltigungsstuecke von Computerprogrammen. Spezielle Regelung fuer Computerprogramme neben den allgemeinen Rechtsfolgen der §§ 97 ff. UrhG.',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-69g',
    section: '§ 69g UrhG',
    title: 'Anwendung sonstiger Rechtsvorschriften; Vertragsrecht',
    law: 'UrhG',
    summary:
      'Die Vorschriften der §§ 69a bis 69f lassen die Anwendung sonstiger Rechtsvorschriften auf Computerprogramme unberuehrt. Vertragliche Bestimmungen, die im Widerspruch zu § 69d oder § 69e stehen, sind nichtig (zwingendes Recht).',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-70',
    section: '§ 70 UrhG',
    title: 'Wissenschaftliche Ausgaben',
    law: 'UrhG',
    summary:
      'Verwandtes Schutzrecht fuer Verfasser wissenschaftlicher Ausgaben. Wer ein nicht geschuetztes Werk wissenschaftlich sorgfaeltig herausgibt, geniesst fuer seine Ausgabe ein verwandtes Schutzrecht.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-71',
    section: '§ 71 UrhG',
    title: 'Nachgelassene Werke',
    law: 'UrhG',
    summary:
      'Verwandtes Schutzrecht fuer Herausgeber von Erstveroeffentlichungen nachgelassener Werke. Schutzdauer betraegt 25 Jahre nach Erstveroeffentlichung.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-85',
    section: '§ 85 Abs. 1 S. 1 UrhG',
    title: 'Verwandte Schutzrechte des Tontraegerherstellers',
    law: 'UrhG',
    summary:
      'Der Hersteller eines Tontraegers hat das ausschliessliche Recht, den Tontraeger zu vervielfaeltigen und zu verbreiten. Verwandtes Schutzrecht unabhaengig vom Urheberrecht an den aufgenommenen Werken.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-87a',
    section: '§§ 87a–87e UrhG',
    title: 'Schutz des Datenbankherstellers',
    law: 'UrhG',
    summary:
      'Sui-generis-Schutz des Datenbankherstellers als verwandtes Schutzrecht. § 87a: Definition der Datenbank. § 87b: Rechte des Datenbankherstellers (Entnahme und Weiterverwendung). § 87d: Schutzdauer 15 Jahre, bei wesentlicher Aenderung laeuft eine neue Schutzfrist (theoretisch unbegrenzter Schutz).',
    tags: ['urheberrecht', 'computersoftware'],
    relatedCases: [],
  },
  {
    id: 'urhg-87',
    section: '§ 87 Abs. 1 UrhG',
    title: 'Sendeunternehmen',
    law: 'UrhG',
    summary:
      'Verwandtes Schutzrecht der Sendeunternehmen. Das Sendeunternehmen hat das ausschliessliche Recht, seine Funksendungen weiterzusenden, auf Bild- oder Tontraeger aufzunehmen und oeffentlich zugaenglich zu machen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-94',
    section: '§ 94 Abs. 1 UrhG',
    title: 'Filmhersteller',
    law: 'UrhG',
    summary:
      'Verwandtes Schutzrecht des Filmherstellers an seinem Film. Der Filmhersteller hat das ausschliessliche Recht, den Bildtraeger oder Bild- und Tontraeger, auf dem das Filmwerk aufgenommen ist, zu vervielfaeltigen und zu verbreiten.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-95',
    section: '§ 95 UrhG',
    title: 'Laufbilder',
    law: 'UrhG',
    summary:
      'Verwandtes Schutzrecht fuer Laufbildhersteller. Auf Bildfolgen und Bild- und Tonfolgen, die nicht als Filmwerke geschuetzt sind, sind die Vorschriften ueber den Filmhersteller (§ 94 I) entsprechend anzuwenden.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-97',
    section: '§ 97 UrhG',
    title: 'Anspruch auf Unterlassung und Schadensersatz',
    law: 'UrhG',
    summary:
      'Abs. 1: Unterlassungsanspruch bei rechtswidriger Verletzung des Urheberrechts. Abs. 2: Schadensersatzanspruch bei schuldhafter Verletzung mit drei Berechnungsmethoden: konkreter Schaden, Lizenzanalogie und Herausgabe des Verletzergewinns. Zentrale Anspruchsgrundlage bei Urheberrechtsverletzungen.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-testversion'],
  },
  {
    id: 'urhg-98',
    section: '§ 98 UrhG',
    title: 'Anspruch auf Vernichtung',
    law: 'UrhG',
    summary:
      'Der Verletzte kann die Vernichtung oder Ueberlassung der rechtswidrig hergestellten, verbreiteten oder zur rechtswidrigen Verbreitung bestimmten Vervielfaeltigungsstuecke verlangen.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },
  {
    id: 'urhg-101',
    section: '§ 101 UrhG',
    title: 'Anspruch auf Auskunft',
    law: 'UrhG',
    summary:
      'Auskunftsanspruch bei offensichtlicher Rechtsverletzung ueber Herkunft und Vertriebswege rechtswidrig hergestellter oder verbreiteter Vervielfaeltigungsstuecke. Wichtig fuer die Durchsetzung von Urheberrechten.',
    tags: ['urheberrecht'],
    relatedCases: ['bgh-testversion'],
  },
  {
    id: 'urhg-106',
    section: '§§ 106 ff. UrhG',
    title: 'Strafvorschriften',
    law: 'UrhG',
    summary:
      'Strafrechtliche Sanktionen bei unerlaubter Verwertung urheberrechtlich geschuetzter Werke. § 106: Unerlaubte Verwertung. § 107: Unzulaessiges Anbringen der Urheberbezeichnung. § 108: Verletzung verwandter Schutzrechte. Strafantragserfordnis und Moeglichkeit der Privatklage.',
    tags: ['urheberrecht'],
    relatedCases: [],
  },

  // ===========================
  // Gesetz gegen den unlauteren Wettbewerb (UWG)
  // ===========================
  {
    id: 'uwg-3',
    section: '§ 3 UWG',
    title: 'Verbot unlauterer geschaeftlicher Handlungen',
    law: 'UWG',
    summary:
      'Abs. 1: Unlautere geschaeftliche Handlungen sind unzulaessig. Generalklausel des Lauterkeitsrechts, die subsidiaer zu Sonderschutzrechten (Markenrecht, Urheberrecht) anwendbar ist. Auffangtatbestand bei fehlendem Sonderschutz.',
    tags: ['gewerblicher-rechtsschutz', 'domainprobleme', 'computersoftware'],
    relatedCases: [
      'bgh-mitwohnzentrale',
      'bgh-shell',
      'olg-hamburg-uebertragung-software',
      'lg-hamburg-weitergabe-software',
    ],
  },
  {
    id: 'uwg-4',
    section: '§ 4 UWG',
    title: 'Mitbewerberschutz',
    law: 'UWG',
    summary:
      'Nr. 3: Nachahmung von Waren oder Dienstleistungen. Nr. 4: Gezielte Behinderung von Mitbewerbern. Relevant bei Domainproblemen (gezielte Behinderung durch Domainregistrierung) und beim Softwareschutz (Nachahmung).',
    tags: ['gewerblicher-rechtsschutz', 'domainprobleme', 'computersoftware'],
    relatedCases: ['olg-hamburg-uebertragung-software', 'lg-hamburg-weitergabe-software'],
  },
  {
    id: 'uwg-8',
    section: '§ 8 UWG',
    title: 'Beseitigung und Unterlassung',
    law: 'UWG',
    summary:
      'Abs. 1: Unterlassungsanspruch bei Wiederholungsgefahr. Abs. 2 Nr. 2: Qualifizierte Einrichtungen als Anspruchsberechtigte. Abs. 3 Nr. 1: Anspruchsberechtigte Verbaende. Zentrale prozessuale Vorschrift des Lauterkeitsrechts.',
    tags: ['gewerblicher-rechtsschutz'],
    relatedCases: ['olg-hamburg-uebertragung-software', 'bgh-mitwohnzentrale'],
  },
  {
    id: 'uwg-12',
    section: '§ 12 UWG',
    title: 'Anspruchsdurchsetzung',
    law: 'UWG',
    summary:
      'Abs. 1 S. 2: Abmahnkostenerstattung. Der zur Unterlassung Berechtigte kann den Verletzer abmahnen und Erstattung der Abmahnkosten verlangen. Relevant i.V.m. § 5 UKlaG bei Verbraucherschutzklagen.',
    tags: ['gewerblicher-rechtsschutz'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },

  // ===========================
  // Zivilprozessordnung (ZPO)
  // ===========================
  {
    id: 'zpo-253',
    section: '§ 253 Abs. 2 Nr. 2 ZPO',
    title: 'Bestimmtheit des Klageantrags',
    law: 'ZPO',
    summary:
      'Der Klageantrag muss bestimmt genug formuliert sein, damit der Streitgegenstand klar abgegrenzt und die Entscheidung vollstreckbar ist. Prozessuale Voraussetzung fuer die Zulaessigkeit der Klage.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'zpo-293',
    section: '§ 293 ZPO',
    title: 'Auslaendisches Recht',
    law: 'ZPO',
    summary:
      'Der Inhalt auslaendischen Rechts ist von Amts wegen zu ermitteln. Das Gericht kann dabei Gutachten einholen und andere Ermittlungsmoeglichkeiten nutzen. Relevant bei grenzueberschreitenden Internet-Streitigkeiten.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-koeln-agb-amazon'],
  },
  {
    id: 'zpo-329',
    section: '§ 329 Abs. 2 S. 1 ZPO',
    title: 'Bekanntgabe von Beschluessen',
    law: 'ZPO',
    summary:
      'Formerfordernisse der Bekanntgabe gerichtlicher Beschluesse. Beschluesse, die der sofortigen Beschwerde unterliegen, sind zuzustellen.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-muenchen-amazon-dash'],
  },
  {
    id: 'zpo-540',
    section: '§ 540 Abs. 1 ZPO',
    title: 'Berufungsurteil',
    law: 'ZPO',
    summary:
      'Anstelle von Tatbestand und Entscheidungsgruenden kann im Berufungsurteil auf die tatsaechlichen Feststellungen im angefochtenen Urteil Bezug genommen werden. Erleichterung bei der Abfassung von Berufungsurteilen.',
    tags: ['vertragsabschluesse-internet'],
    relatedCases: ['olg-koeln-agb-amazon'],
  },
]
