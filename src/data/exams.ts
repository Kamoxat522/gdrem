import type { ConsolidatedExamQuestion } from '../types'

export const consolidatedExamQuestions: ConsolidatedExamQuestion[] = [
  // ============================================================
  // Multi-source consolidated questions (14 groups)
  // ============================================================

  // 1. Vertragsschluss im elektronischen Geschäftsverkehr
  // Sources: pk-ss19-1, gp-ws18-3, gp-ws21-7a, kvb-a
  {
    id: 'consolidated-1',
    topic: 'Vertragsschluss im elektronischen Geschäftsverkehr',
    question: 'Der Vertragsschluss im elektronischen Geschäftsverkehr unterliegt bestimmten Besonderheiten. Beschreiben Sie das Zustandekommen der Verträge für übliche Situationen und stellen Sie die dabei geltenden Besonderheiten bei Geschäften mit Verbrauchern dar.',
    solution: 'Verträge kommen durch Angebot und Annahme zustande, also durch zwei sich deckende Willenserklärungen gemäß §§145 ff. BGB. Im elektronischen Geschäftsverkehr gelten dabei besondere Regeln.\n\nZunächst ist der Zugang der Willenserklärung nach §130 BGB zu beachten. Eine E-Mail gilt als zugegangen, wenn sie auf dem Server des Providers des Empfängers gespeichert wurde und unter gewöhnlichen Umständen mit der Kenntnisnahme zu rechnen ist.\n\nDie Darstellung von Waren in einem Online-Shop stellt regelmäßig keine bindende Willenserklärung nach §145 BGB dar, sondern lediglich eine invitatio ad offerendum (Aufforderung zur Abgabe eines Angebots). Das eigentliche Angebot wird erst durch den Käufer bei der Bestellung abgegeben. Der Grund hierfür liegt im sogenannten Lagerargument: Der Anbieter könnte sonst mehr Verträge schließen, als er erfüllen kann.\n\nBei Fernabsatzverträgen mit Verbrauchern gelten die §§312 ff. BGB. Insbesondere muss die sogenannte Button-Lösung nach §312j Abs. 3, 4 BGB beachtet werden: Der Bestellbutton muss mit „zahlungspflichtig bestellen" oder einer ähnlich eindeutigen Formulierung beschriftet sein. Ohne korrekte Beschriftung kommt kein Vertrag zustande.\n\nDen Unternehmer treffen vorvertragliche Informationspflichten nach §312d BGB i.V.m. Art. 246a EGBGB. Darüber hinaus steht dem Verbraucher ein Widerrufsrecht nach §312g BGB zu, das in §355 ff. BGB näher ausgestaltet ist. Die Widerrufsfrist beträgt 14 Tage und bedarf keiner Begründung.',
    solutionType: 'freitext',
    frequency: 57,
    sources: ['Probeklausur SS 2019', 'GP WS 2018/19', 'GP WS 2021/22', 'Klausurvorbesprechung'],
    tags: ['vertragsabschluesse-internet', 'willenserklaerung', 'widerrufsrecht'],
    relatedParagraphs: ['bgb-130', 'bgb-145', 'bgb-312i', 'bgb-312d', 'bgb-312g', 'bgb-312j', 'bgb-355'],
  },

  // 2. Domainprobleme – Anspruchsgrundlagen
  // Sources: pk-ss19-2a, gp-ws18-1, gp-ws21-3
  {
    id: 'consolidated-2',
    topic: 'Domainprobleme – Anspruchsgrundlagen',
    question: 'Nennen Sie mögliche Anspruchsgrundlagen im Rahmen eines Streits um eine Internet-Domain und erläutern Sie jeweils kurz anhand eines Beispiels.',
    solution: 'Im Rahmen eines Domainstreits kommen verschiedene Anspruchsgrundlagen in Betracht:\n\n1. Markenrecht nach §14 MarkenG: Der Inhaber einer eingetragenen Marke kann gegen die Verwendung eines identischen oder verwechslungsfähigen Zeichens als Domain vorgehen. Beispiel: Ein Unternehmen hat die Marke „TechPro" eingetragen und geht gegen die Domain „techpro.de" vor.\n\n2. Schutz geschäftlicher Bezeichnungen nach §15 MarkenG: Unternehmenskennzeichen und Werktitel werden gegen Verwechslungsgefahr geschützt. Beispiel: Ein Unternehmen mit der Firma „Datacom GmbH" geht gegen „datacom.de" vor.\n\n3. Namensrecht nach §12 BGB i.V.m. §§823, 1004 BGB: Der Namensträger kann die Löschung oder Übertragung einer Domain verlangen, die seinen Namen verwendet. Beispiel: shell.de – die Privatperson Andreas Shell hatte die Domain registriert, der Shell-Konzern machte Namensrechte geltend.\n\n4. Lauterkeitsrecht nach §3 Abs. 1 UWG: Unlautere geschäftliche Handlungen sind unzulässig. Beispiel: kopfschmerzen.de – Kanalisierung von Kundenströmen durch generische Domains. Ein weiteres Beispiel ist fast-booking.de – irreführende Alleinstellungsbehauptung. Nach §4 Nr. 4 UWG liegt gezielte Behinderung von Mitbewerbern vor, etwa durch Domainregistrierung allein zum Zweck der Blockierung.\n\n5. Firmenschutz nach §37 Abs. 2 HGB: Schutz des Firmennamens gegen unbefugte Nutzung als Domain.',
    solutionType: 'freitext',
    frequency: 43,
    sources: ['Probeklausur SS 2019', 'GP WS 2018/19', 'GP WS 2021/22'],
    tags: ['domainprobleme'],
    relatedParagraphs: ['markeng-14', 'markeng-15', 'bgb-12', 'bgb-823', 'bgb-826', 'bgb-1004', 'uwg-3', 'uwg-4', 'hgb-37'],
  },

  // 3. BGH-Entscheidung shell.de
  // Sources: pk-ss19-2b, ak-unk-6
  {
    id: 'consolidated-3',
    topic: 'BGH-Entscheidung shell.de',
    question: 'Worum ging es bei der Entscheidung „shell.de"?',
    solution: 'Bei der BGH-Entscheidung „shell.de" ging es um einen Streit zwischen der Privatperson Andreas Shell und dem Mineralölkonzern Shell um die Internet-Domain „shell.de". Andreas Shell hatte die Domain zuerst registriert und berief sich auf sein Namensrecht nach §12 BGB sowie auf das Prioritätsprinzip, wonach derjenige, der eine Domain zuerst registriert, vorrangig berechtigt ist.\n\nDer Shell-Konzern stützte seine Ansprüche auf §14 MarkenG (Markenverletzung) und machte geltend, dass die Domain mit seiner bekannten Marke identisch sei.\n\nDer BGH entschied zugunsten des Konzerns. Obwohl Andreas Shell seinen bürgerlichen Namen als Domain verwendete und die Domain zuerst registriert hatte, wurde dem Konzern wegen seiner deutlich größeren Bekanntheit der Vorrang eingeräumt. Diese sogenannte Rückausnahme vom Prioritätsprinzip bedeutet, dass bei überragender Bekanntheit eines Namens- oder Markeninhabers das bloße Prioritätsrecht zurücktritt.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['Probeklausur SS 2019', 'Altklausur (unbekannt)'],
    tags: ['domainprobleme'],
    relatedParagraphs: ['markeng-14', 'bgb-12'],
  },

  // 4. Vervielfältigung von Computersoftware
  // Sources: pk-ss19-3, ak-unk-2
  {
    id: 'consolidated-4',
    topic: 'Vervielfältigung von Computersoftware',
    question: 'Wann fallen bei Computersoftware Vervielfältigungen im Sinne des UrhG an?',
    solution: 'Vervielfältigungen von Computersoftware im Sinne des §69c Nr. 1 UrhG liegen in folgenden Fällen vor:\n\nEine Vervielfältigung liegt zunächst bei der Installation der Software auf einem Massenspeicher (z.B. Festplatte) vor. Ebenso stellt das Kopieren auf einen anderen Datenträger (z.B. USB-Stick, externe Festplatte) eine Vervielfältigung dar. Auch das Überspielen auf einen peripheren Datenträger (z.B. CD, DVD) fällt darunter.\n\nNach der Rechtsprechung des EuGH und des BGH ist auch das Laden der Software in den Arbeitsspeicher (RAM) als Vervielfältigung anzusehen, da hierbei eine – wenn auch vorübergehende – Kopie des Programms entsteht.\n\nKeine Vervielfältigung im urheberrechtlichen Sinne stellen hingegen prozessorinterne Kopiervorgänge dar. Die Verarbeitung von Daten im Prozessor-Cache oder in Registern ist derart flüchtig und technisch bedingt, dass sie nicht als eigenständige Vervielfältigungshandlung gewertet wird.\n\nDie Unterscheidung ist praktisch bedeutsam, da jede Vervielfältigung grundsätzlich der Zustimmung des Rechtsinhabers bedarf, sofern nicht eine gesetzliche Ausnahme (z.B. §69d UrhG für bestimmungsgemäße Benutzung oder Sicherungskopien) greift.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['Probeklausur SS 2019', 'Altklausur (unbekannt)'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69c'],
  },

  // 5. Urheberrechtlicher Schutz von Software – Voraussetzungen
  // Sources: pk-ss19-4, ak-unk-1, kvb-b
  {
    id: 'consolidated-5',
    topic: 'Urheberrechtlicher Schutz von Software – Voraussetzungen',
    question: 'Unter welchen Voraussetzungen wird Computersoftware urheberrechtlich geschützt? Nennen Sie Kriterien.',
    solution: 'Computersoftware wird nach §69a Abs. 3 UrhG urheberrechtlich geschützt, wenn sie ein individuelles Werk darstellt, das das Ergebnis der eigenen geistigen Schöpfung ihres Urhebers ist.\n\nBei der Prüfung ist zu beachten, dass §69a Abs. 3 UrhG einen niedrigeren Schutzstandard anlegt als §2 UrhG für sonstige Werke. Während §2 UrhG eine „persönliche geistige Schöpfung" verlangt, fordert §69a Abs. 3 UrhG lediglich eine „eigene geistige Schöpfung". Der Unterschied liegt darin, dass „persönlich" bedeutet, dass das Werk von einem Menschen geschaffen sein muss und eine individuelle Prägung aufweist, während „eigen" lediglich verlangt, dass es sich nicht um eine Kopie handelt.\n\nDer Kläger muss im Streitfall seine eigene schöpferische Leistung nachweisen. Gemäß §69a Abs. 3 S. 2 UrhG sind zur Bestimmung der Schutzfähigkeit keine weiteren Kriterien, insbesondere keine qualitativen oder ästhetischen Anforderungen, anzuwenden.\n\nEine Ausnahme bilden sogenannte Banalprogramme (auch „kleine Münze" genannt). Bei sehr einfacher Programmstruktur, etwa bei trivialen Anweisungsfolgen, kann die erforderliche Schöpfungshöhe fehlen, sodass kein urheberrechtlicher Schutz besteht.',
    solutionType: 'freitext',
    frequency: 43,
    sources: ['Probeklausur SS 2019', 'Altklausur (unbekannt)', 'Klausurvorbesprechung'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69a', 'urhg-2'],
  },

  // 6. Urheberrechtsschutz – Schutzumfang & Grenzen
  // Sources: gp-ws21-1a, gp-ws23-1a
  {
    id: 'consolidated-6',
    topic: 'Urheberrechtsschutz von Software – Schutzumfang & Grenzen',
    question: 'Programmierer P möchte funktionsidentisches Programm schaffen. Wann genießt das Programm Urheberrechtsschutz, welche Grenzen gelten für Dritte, was ist erlaubt?',
    solution: 'Ein Computerprogramm genießt urheberrechtlichen Schutz nach §69a Abs. 3 UrhG, wenn es das Ergebnis der eigenen geistigen Schöpfung seines Urhebers ist. Eine Registrierung oder Anmeldung ist nicht erforderlich; der Schutz entsteht automatisch mit der Schöpfung.\n\nFür Dritte gelten die ausschließlichen Rechte des Urhebers nach §69c UrhG. Ohne Zustimmung des Rechtsinhabers sind insbesondere untersagt: die Vervielfältigung (§69c Nr. 1 UrhG), die Bearbeitung und Umgestaltung (§69c Nr. 2 UrhG) sowie die Verbreitung einschließlich der Vermietung (§69c Nr. 3 UrhG).\n\nErlaubt sind hingegen nach §69d UrhG die bestimmungsgemäße Benutzung des Programms einschließlich der Fehlerberichtigung (§69d Abs. 1 UrhG) sowie das Anfertigen einer Sicherungskopie (§69d Abs. 2 UrhG). Außerdem ist die Dekompilierung zur Herstellung der Interoperabilität nach §69e UrhG unter bestimmten Voraussetzungen zulässig.\n\nWas das funktionsidentische Programm betrifft: Urheberrechtlich geschützt ist nur die konkrete Ausdrucksform (der Quellcode), nicht die zugrunde liegende Idee oder Funktionalität. Ein eigenständig entwickeltes Programm mit identischer Funktionalität ist daher zulässig, solange es nicht den Quellcode des Originals kopiert.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69a', 'urhg-69c', 'urhg-69d', 'urhg-69e'],
  },

  // 7. Schutz Benutzeroberfläche/Funktionalität
  // Sources: gp-ws21-1b, gp-ws23-1b
  {
    id: 'consolidated-7',
    topic: 'Schutz von Benutzeroberfläche und Funktionalität',
    question: 'Was gilt hinsichtlich des Schutzes von Benutzeroberfläche und Funktionalität?',
    solution: 'Die Benutzeroberfläche und die Funktionalität eines Computerprogramms sind nach §69a UrhG nicht als Computerprogramm geschützt. Der EuGH hat in mehreren Entscheidungen klargestellt, dass weder die Bildschirmerscheinung noch die Funktionen eines Programms unter den besonderen Softwareschutz der §§69a ff. UrhG fallen.\n\nGeschützt ist nach §69a UrhG nur die konkrete Ausdrucksform des Programms, also der Quellcode und der Objektcode. Programmiersprache, Schnittstellen und die dem Programm zugrunde liegenden Ideen und Grundsätze sind nicht geschützt.\n\nAllerdings ist eine Prüfung der Benutzeroberfläche nach §2 UrhG als eigenständiges Werk theoretisch möglich. Sofern die grafische Gestaltung der Benutzeroberfläche eine persönliche geistige Schöpfung im Sinne des §2 Abs. 2 UrhG darstellt, kann sie als Werk der angewandten Kunst oder als Darstellung wissenschaftlicher oder technischer Art Schutz genießen. Die Anforderungen an die Schöpfungshöhe sind hierbei jedoch höher als beim Softwareschutz nach §69a UrhG.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69a', 'urhg-2'],
  },

  // 8. Softwareüberlassung & Nutzungsrechte
  // Sources: gp-ss25-4, gp-ws21-2a, gp-ws23-2a
  {
    id: 'consolidated-8',
    topic: 'Softwareüberlassung und Nutzungsrechte',
    question: 'P ist (selbstständiger) Programmierer und verkauft Software an Vertrieb V – Wie kann der Verkauf rechtlich stattfinden und was ist bei Übertragung zu beachten?',
    solution: 'Das Urheberrecht an der Software ist nach §29 UrhG grundsätzlich nicht übertragbar. Der Programmierer P kann daher nicht das Urheberrecht selbst an V übertragen, sondern lediglich Nutzungsrechte einräumen.\n\nDie Einräumung von Nutzungsrechten erfolgt nach §31 UrhG. Dabei kann P dem V ein einfaches Nutzungsrecht (§31 Abs. 2 UrhG) oder ein ausschließliches Nutzungsrecht (§31 Abs. 3 UrhG) einräumen. Beim einfachen Nutzungsrecht darf V die Software nutzen, P kann aber weiteren Personen ebenfalls Nutzungsrechte einräumen. Beim ausschließlichen Nutzungsrecht ist V allein zur Nutzung berechtigt.\n\nBei der Übertragung ist die Zweckübertragungsregel nach §31 Abs. 5 UrhG zu beachten: Im Zweifel werden Nutzungsrechte nur in dem Umfang eingeräumt, den der Vertragszweck erfordert. Daher sollten die eingeräumten Rechte vertraglich möglichst genau bestimmt werden.\n\nWenn V die Software als Standardsoftware auf Datenträgern weitervertreibt, greift der Erschöpfungsgrundsatz nach §69c Nr. 3 UrhG: Nach dem erstmaligen Inverkehrbringen eines Vervielfältigungsstücks mit Zustimmung des Rechtsinhabers in der EU erschöpft sich das Verbreitungsrecht an diesem konkreten Exemplar.',
    solutionType: 'freitext',
    frequency: 43,
    sources: ['GP SS 2025', 'GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['urheberrecht', 'computersoftware', 'softwarevertraege'],
    relatedParagraphs: ['urhg-29', 'urhg-31', 'urhg-69c'],
  },

  // 9. Arbeitnehmerprogramme §69b
  // Sources: gp-ss25-7, gp-ws21-2b, gp-ws23-2b
  {
    id: 'consolidated-9',
    topic: 'Arbeitnehmerprogramme §69b UrhG',
    question: 'Wenn P bei V als Softwareentwickler angestellt ist und auf Anordnung des Unternehmens ein Computerprogramm entwickelt, wie ist das urheberrechtlich einzuordnen?',
    solution: 'Wenn P als angestellter Softwareentwickler auf Anordnung seines Arbeitgebers V ein Computerprogramm entwickelt, greift die Sonderregelung des §69b UrhG für Arbeitnehmerprogramme.\n\nNach dem Grundsatz des §7 UrhG ist der Urheber stets derjenige, der das Werk geschaffen hat – also P. Das Urheberrecht selbst verbleibt daher bei P und ist nach §29 UrhG auch nicht übertragbar.\n\nJedoch regelt §69b UrhG, dass bei Computerprogrammen, die von einem Arbeitnehmer in Wahrnehmung seiner Aufgaben oder nach den Anweisungen seines Arbeitgebers geschaffen wurden, alle vermögensrechtlichen Befugnisse automatisch dem Arbeitgeber zustehen. Dies umfasst insbesondere das Vervielfältigungsrecht, das Bearbeitungsrecht und das Verbreitungsrecht nach §69c UrhG.\n\nEine gesonderte Übertragung der Nutzungsrechte nach §31 UrhG ist daher nicht erforderlich. Die Rechte gehen kraft Gesetzes auf den Arbeitgeber über. Dem Arbeitnehmer verbleiben lediglich die Urheberpersönlichkeitsrechte (z.B. das Recht auf Anerkennung der Urheberschaft nach §13 UrhG).',
    solutionType: 'freitext',
    frequency: 43,
    sources: ['GP SS 2025', 'GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69b', 'urhg-31', 'urhg-7'],
  },

  // 10. Produzentenhaftung vs. Produkthaftung
  // Sources: gp-ws18-2, gp-ss25-6, gp-ws21-4, gp-ws23-6
  {
    id: 'consolidated-10',
    topic: 'Produzentenhaftung vs. Produkthaftung',
    question: 'Vergleichen Sie die Produzentenhaftung mit der Produkthaftung. Gehen Sie insbesondere auf deren Unterschiede ein.',
    solution: 'Die Produzentenhaftung und die Produkthaftung sind zwei nebeneinander bestehende Haftungssysteme (§15 Abs. 2 ProdHaftG), die den Geschädigten bei fehlerhaften Produkten schützen.\n\nDie Produzentenhaftung basiert auf §823 BGB und ist verschuldensabhängig. Der Hersteller haftet, wenn er eine Verkehrssicherungspflicht verletzt hat. Es werden vier Fehlertypen unterschieden: Konstruktionsfehler (fehlerhafte Konzeption des Produkts), Fabrikationsfehler (Fehler bei der Herstellung), Instruktionsfehler (mangelhafte Gebrauchsanweisung oder Warnhinweise) und Produktbeobachtungsfehler (fehlende Reaktion auf bekannt gewordene Gefahren). Die Schadenshöhe ist unbegrenzt. Zugunsten des Geschädigten greift eine Beweiserleichterung: Der Hersteller muss beweisen, dass ihn kein Verschulden trifft.\n\nDie Produkthaftung nach §1 ProdHaftG ist verschuldensunabhängig (Gefährdungshaftung). Der Hersteller haftet allein aufgrund des Inverkehrbringens eines fehlerhaften Produkts. Es gelten jedoch Haftungshöchstgrenzen: Bei Personenschäden maximal 85 Mio. Euro (§10 ProdHaftG). Bei Sachschäden greift ein Selbstbehalt von 500 Euro (§11 ProdHaftG). Es werden nur Verbraucherschäden ersetzt, keine Schäden am Produkt selbst. Die Haftung ist unabdingbar (§14 ProdHaftG).\n\nDie wesentlichen Unterschiede sind: (1) Verschuldensabhängig (Produzentenhaftung) vs. verschuldensunabhängig (Produkthaftung), (2) keine Bagatellgrenze vs. 500 Euro Selbstbehalt, (3) deutsches Richterrecht vs. europäisches Recht (EU-Richtlinie), (4) unbegrenzte Schadenshöhe vs. Höchstbetrag von 85 Mio. Euro.',
    solutionType: 'freitext',
    frequency: 57,
    sources: ['GP WS 2018/19', 'GP SS 2025', 'GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['produkthaftung', 'produzentenhaftung'],
    relatedParagraphs: ['bgb-823', 'prodhaftg-1', 'prodhaftg-10', 'prodhaftg-11', 'prodhaftg-14', 'prodhaftg-15'],
  },

  // 11. Invitatio ad offerendum
  // Sources: gp-ss25-1b, gp-ss25-1c, gp-ws23-3a (2 unique sources: GP SS 2025, GP WS 2023/24)
  {
    id: 'consolidated-11',
    topic: 'Invitatio ad offerendum',
    question: 'Warum ist eine invitatio ad offerendum nicht ausreichend, damit es zum Vertragsschluss kommt? Nennen Sie ein Beispiel im Onlinehandel.',
    solution: 'Eine invitatio ad offerendum (Aufforderung zur Abgabe eines Angebots) ist keine Willenserklärung im Sinne des §145 BGB und daher nicht ausreichend für einen Vertragsschluss. Es gibt zwei wesentliche Gründe:\n\nDas Lagerargument besagt, dass der Anbieter andernfalls mehr Verträge schließen könnte, als er tatsächlich erfüllen kann. Wenn jede Warenpräsentation bereits ein bindendes Angebot wäre, müsste der Anbieter jeden Vertrag erfüllen, auch wenn seine Lagerbestände erschöpft sind.\n\nDas Argument „ad incertas personas" (an unbestimmte Personen) betrifft die Tatsache, dass sich das Angebot an einen unbestimmten Personenkreis richtet. Ein bindendes Angebot an die Allgemeinheit würde den Anbieter unkalkulierbaren Risiken aussetzen, da er keine Kontrolle darüber hätte, wie viele Personen das Angebot annehmen.\n\nDaher stellt die Warenpräsentation, etwa im Schaufenster oder im Online-Shop, lediglich eine invitatio ad offerendum dar. Der Kunde gibt mit seiner Bestellung das Angebot ab, das der Anbieter dann annehmen oder ablehnen kann.\n\nEin typisches Beispiel im Onlinehandel ist die Darstellung eines Produkts auf einer E-Commerce-Plattform wie Amazon mit dem Hinweis „Sofort lieferbar" und einem „In den Warenkorb"-Button. Der Vertragsschluss erfolgt erst, wenn der Kunde die Bestellung aufgibt (sein Angebot) und der Verkäufer dieses Angebot annimmt, typischerweise durch eine Versandbestätigung.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['GP SS 2025', 'GP WS 2023/24'],
    tags: ['willenserklaerung', 'vertragsabschluesse-internet'],
    relatedParagraphs: ['bgb-145'],
  },

  // 12. Widerrufsrecht
  // Sources: ak-unk-5, gp-ss25-2c, gp-ss25-3 (2 unique sources: Altklausur, GP SS 2025)
  {
    id: 'consolidated-12',
    topic: 'Widerrufsrecht bei Fernabsatzverträgen',
    question: 'Erläutern Sie das Widerrufsrecht im Fernabsatzvertrag. Kann man online gekaufte Ware „umtauschen"?',
    solution: 'Ein gesetzliches Umtauschrecht gibt es nicht. Allerdings steht dem Verbraucher bei Fernabsatzverträgen ein Widerrufsrecht nach §312g BGB i.V.m. §355 BGB zu. Dieses Widerrufsrecht ermöglicht es dem Verbraucher, den Vertrag innerhalb von 14 Tagen ohne Angabe von Gründen zu widerrufen.\n\nDie Widerrufsfrist beginnt nach §356 BGB grundsätzlich mit Vertragsschluss, bei Warenlieferungen jedoch erst mit Erhalt der Ware. Der Widerruf muss durch eindeutige Erklärung erfolgen, eine Begründung ist nicht erforderlich. Zur Fristwahrung genügt die rechtzeitige Absendung des Widerrufs.\n\nVom Widerrufsrecht ausgenommen sind nach §312g Abs. 2 BGB bestimmte Verträge, unter anderem über versiegelte Ton- und Videoaufnahmen sowie Computersoftware, wenn die Versiegelung nach der Lieferung entfernt wurde (Nr. 6), sowie über Waren, die nach Kundenspezifikation angefertigt wurden (Nr. 1).\n\nDie Kosten der Rücksendung trägt nach §357 Abs. 6 BGB grundsätzlich der Verbraucher, sofern der Unternehmer ihn hierüber informiert hat. Der Unternehmer muss den Verbraucher über das Widerrufsrecht gemäß §312d BGB i.V.m. Art. 246a EGBGB ordnungsgemäß belehren.\n\nDarüber hinaus kann der Verkäufer dem Käufer ein zusätzliches vertragliches Umtauschrecht einräumen, das über die gesetzlichen Vorgaben hinausgeht.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['Altklausur (unbekannt)', 'GP SS 2025'],
    tags: ['widerrufsrecht', 'vertragsabschluesse-internet'],
    relatedParagraphs: ['bgb-312g', 'bgb-312d', 'bgb-355', 'bgb-356', 'bgb-357'],
  },

  // 13. Button-Lösung
  // Sources: gp-ws21-7b, gp-ws23-4a
  {
    id: 'consolidated-13',
    topic: 'Button-Lösung',
    question: 'Besondere Anforderungen beim Online-Kauf (Button-Lösung nach §312j BGB)',
    solution: 'Die Button-Lösung ist in §312j Abs. 3, 4 BGB geregelt und stellt eine besondere Anforderung an den Vertragsschluss im elektronischen Geschäftsverkehr mit Verbrauchern dar.\n\nNach §312j Abs. 3 BGB muss der Unternehmer die Bestellsituation so gestalten, dass der Verbraucher mit seiner Bestellung ausdrücklich bestätigt, dass er sich zu einer Zahlung verpflichtet. Der Bestellbutton muss mit den Worten „zahlungspflichtig bestellen" oder einer entsprechend eindeutigen Formulierung beschriftet sein.\n\nZulässige Formulierungen sind beispielsweise „zahlungspflichtig bestellen" oder „kostenpflichtig bestellen". Nicht ausreichend sind vage Formulierungen wie „Bestellung abschicken", „weiter" oder „Anmeldung".\n\nDie Rechtsfolge bei Nichtbeachtung ergibt sich aus §312j Abs. 4 BGB: Wird die Button-Lösung nicht eingehalten, kommt kein wirksamer Vertrag zustande. Der Unternehmer kann daher weder Zahlung noch Abnahme der Ware verlangen.\n\nDiese Regelung dient dem Verbraucherschutz und soll sogenannte „Abofallen" und unbeabsichtigte Vertragsschlüsse verhindern, bei denen Verbraucher nicht erkennen konnten, dass sie eine kostenpflichtige Verpflichtung eingehen.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['vertragsabschluesse-internet'],
    relatedParagraphs: ['bgb-312j'],
  },

  // 14. AGB-Klauseln Wirksamkeit
  // Sources: gp-ws21-6, gp-ws23-7a
  {
    id: 'consolidated-14',
    topic: 'AGB-Klauseln Wirksamkeit',
    question: 'Sind die AGB-Klauseln wirksam? Prüfungsschema und Beispiele.',
    solution: 'Die Wirksamkeit einer AGB-Klausel ist nach folgendem Prüfungsschema zu beurteilen:\n\n1. Vorliegen von AGB (§305 Abs. 1 BGB): Es muss sich um vorformulierte Vertragsbedingungen handeln, die für eine Vielzahl von Verträgen aufgestellt wurden und die eine Vertragspartei der anderen bei Abschluss stellt.\n\n2. Einbeziehung (§305 Abs. 2 BGB): Der Verwender muss die andere Vertragspartei ausdrücklich auf die AGB hinweisen und ihr die Möglichkeit verschaffen, in zumutbarer Weise von deren Inhalt Kenntnis zu nehmen.\n\n3. Keine überraschenden Klauseln (§305c BGB): Bestimmungen, die so ungewöhnlich sind, dass der Vertragspartner nicht mit ihnen zu rechnen braucht, werden nicht Vertragsbestandteil.\n\n4. Inhaltskontrolle (§307 BGB): Die Klausel darf den Vertragspartner nicht entgegen den Geboten von Treu und Glauben unangemessen benachteiligen. Das Transparenzgebot (§307 Abs. 1 S. 2 BGB) verlangt, dass die Klausel klar und verständlich formuliert ist.\n\n5. Klauselverbote ohne Wertungsmöglichkeit (§309 BGB) und mit Wertungsmöglichkeit (§308 BGB).\n\nBeispiel Weitergabeverbot: Ein generelles Weitergabeverbot für Software in AGB ist teilweise unwirksam, da es gegen den Erschöpfungsgrundsatz nach §69c Nr. 3 UrhG verstößt. Der Erwerber darf das konkrete Vervielfältigungsstück weiterverkaufen.\n\nBeispiel Salvatorische Klausel „soweit dem nicht zwingendes Recht entgegensteht": Verstößt gegen das Transparenzgebot nach §307 Abs. 1 S. 2 BGB, da sie die Risikoeinschätzung auf den Verbraucher verlagert.',
    solutionType: 'freitext',
    frequency: 29,
    sources: ['GP WS 2021/22', 'GP WS 2023/24'],
    tags: ['agb', 'softwarevertraege'],
    relatedParagraphs: ['bgb-305', 'bgb-305c', 'bgb-307', 'bgb-308', 'bgb-309', 'urhg-69c'],
  },

  // ============================================================
  // Single-source questions (15 unique entries)
  // ============================================================

  // Sicherungskopien (ak-unk-3)
  {
    id: 'consolidated-15',
    topic: 'Sicherungskopien von Software',
    question: 'Darf der Anwender Sicherungskopien von Computersoftware anfertigen, wenn dies im Überlassungsvertrag a) nicht geregelt ist, b) verboten wird?',
    solution: 'Das Anfertigen einer Sicherungskopie stellt zunächst eine Vervielfältigung nach §69c Nr. 1 UrhG dar und bedarf grundsätzlich der Zustimmung des Rechtsinhabers.\n\nJedoch gewährt §69d Nr. 2 UrhG dem zur Benutzung Berechtigten das Recht, eine Sicherungskopie anzufertigen, sofern diese für die Sicherung der künftigen Benutzung erforderlich ist. Dieses Recht ist zwingend und kann vertraglich nicht ausgeschlossen werden.\n\nZu den konkreten Fällen:\n\na) Wenn das Anfertigen von Sicherungskopien im Überlassungsvertrag nicht geregelt ist, greift das gesetzliche Recht aus §69d Nr. 2 UrhG. Der Anwender darf also eine Sicherungskopie anfertigen, wenn sie für die Sicherung der künftigen Benutzung erforderlich ist.\n\nb) Wenn das Anfertigen von Sicherungskopien im Vertrag verboten wird, ist diese Regelung unwirksam. Das Recht aus §69d Nr. 2 UrhG ist zwingend und kann vertraglich nicht abbedungen werden. Das Rechtsgeschäft im Übrigen bleibt bestehen, lediglich die verbotene Klausel ist unwirksam.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['Altklausur (unbekannt)'],
    tags: ['urheberrecht', 'computersoftware', 'softwarevertraege'],
    relatedParagraphs: ['urhg-69c', 'urhg-69d'],
  },

  // Vertragstypologie Softwareüberlassung (ak-unk-4)
  {
    id: 'consolidated-16',
    topic: 'Vertragstypologie Softwareüberlassung',
    question: 'Entwerfen Sie eine Vertragstypologie für unterschiedliche Formen der Softwareüberlassung.',
    solution: 'Das BGB kennt verschiedene Vertragstypen, die für die Softwareüberlassung relevant sind: Kaufvertrag, Mietvertrag, Pachtvertrag, Dienstvertrag, Werkvertrag sowie den gesetzlich nicht geregelten Lizenzvertrag.\n\nBei der Überlassung von Standardsoftware auf Dauer liegt ein Kaufvertrag nach §433 BGB vor. Die Einräumung von Nutzungsrechten stellt dabei eine nicht typenprägende Nebenpflicht dar, die den Vertragstyp nicht ändert. Bei der Überlassung von Standardsoftware auf Zeit handelt es sich hingegen um einen Mietvertrag nach §535 BGB.\n\nDer Lizenzvertrag ist ein gesetzlich nicht geregelter Vertragstyp eigener Art (sui generis). Er kommt insbesondere dann zur Anwendung, wenn die Einräumung von Nutzungsrechten im Vordergrund steht und sich der Vertrag nicht eindeutig einem der gesetzlich geregelten Vertragstypen zuordnen lässt.\n\nBei der Erstellung von Individualsoftware nach Kundenspezifikation liegt ein Werkvertrag nach §631 BGB vor, da ein konkreter Erfolg (das fertige Programm) geschuldet wird.\n\nDie Einordnung als Werklieferungsvertrag bei Software ist in der Literatur umstritten, da fraglich ist, ob Software als „bewegliche Sache" im Sinne des §651 BGB anzusehen ist.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['Altklausur (unbekannt)'],
    tags: ['softwarevertraege', 'vertragsrecht'],
    relatedParagraphs: ['bgb-433', 'bgb-535', 'bgb-631'],
  },

  // Rechtsmängel bei Software (gp-ws18-5)
  {
    id: 'consolidated-17',
    topic: 'Rechtsmängel bei Software',
    question: 'Zählen Sie 7 Rechtsmängel, die bei Software auftreten können, auf.',
    solution: 'Bei Software können folgende Rechtsmängel auftreten:\n\n1. Verletzung fremder Urheberrechte (§69a UrhG): Die Software enthält urheberrechtlich geschützten Code eines Dritten, ohne dass eine Lizenz vorliegt.\n\n2. Verletzung fremder Patentrechte: Die Software implementiert ein patentiertes Verfahren, ohne dass eine Patentlizenz erteilt wurde.\n\n3. Verletzung von Markenrechten (§14 MarkenG): Die Software verwendet geschützte Marken, Logos oder Bezeichnungen ohne Genehmigung des Markeninhabers.\n\n4. Verletzung von Geschäftsgeheimnissen: Die Software wurde unter Verwendung von Geschäftsgeheimnissen eines Dritten entwickelt, die unrechtmäßig erlangt wurden.\n\n5. Fehlende oder unzureichende Nutzungsrechte (§31 UrhG): Der Veräußerer hat nicht die erforderlichen Nutzungsrechte erworben, um die Software weitergeben zu dürfen.\n\n6. Open-Source-Lizenzverletzungen: Die Software enthält Open-Source-Komponenten, deren Lizenzbedingungen (z.B. GPL) nicht eingehalten werden, was zu einer GPL-Inkompatibilität führen kann.\n\n7. Verletzung des Datenbankherstellerrechts (§87a UrhG): Die Software greift auf geschützte Datenbanken zu oder übernimmt wesentliche Teile daraus ohne Erlaubnis.\n\nRechtsmängel sind nach §435 BGB relevant und begründen Gewährleistungsansprüche des Käufers nach §437 BGB.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2018/19'],
    tags: ['softwarevertraege', 'urheberrecht'],
    relatedParagraphs: ['urhg-69a', 'urhg-31', 'urhg-87a', 'markeng-14', 'bgb-434', 'bgb-435'],
  },

  // Elektronische vs. körperliche WE (gp-ws18-4)
  {
    id: 'consolidated-18',
    topic: 'Elektronische vs. körperliche Willenserklärung',
    question: 'Erklären Sie den Unterschied zwischen einer Willenserklärung im elektronischen Geschäftsverkehr und einer körperlichen Willenserklärung.',
    solution: 'Die körperliche Willenserklärung wird direkt zwischen den Beteiligten abgegeben, entweder mündlich oder schriftlich. Bei Willenserklärungen unter Anwesenden wirkt sie sofort mit Abgabe bzw. Vernehmung. Der Zugang ist unproblematisch, da sich die Parteien unmittelbar gegenüberstehen.\n\nDie elektronische Willenserklärung wird hingegen unter Abwesenden abgegeben. Für den Zugang gilt §130 BGB: Die Willenserklärung wird wirksam, wenn sie dem Empfänger zugeht. Bei E-Mails ist der Zugang anzunehmen, wenn die Nachricht auf dem Server des Providers des Empfängers gespeichert wurde und unter gewöhnlichen Umständen mit der Kenntnisnahme zu rechnen ist.\n\nBei elektronischen Willenserklärungen treten besondere Probleme auf: Das Authentizitätsproblem betrifft die Frage, wer die Willenserklärung tatsächlich abgegeben hat, da eine Identitätsprüfung schwierig ist. Zudem sind computergesteuerte Willenserklärungen möglich, bei denen ein Computersystem automatisiert Erklärungen abgibt (z.B. automatische Bestellbestätigungen).\n\nFür den elektronischen Geschäftsverkehr gelten außerdem besondere Formvorschriften, insbesondere die Button-Lösung nach §312j Abs. 3, 4 BGB, wonach der Bestellbutton eindeutig auf die Zahlungspflicht hinweisen muss.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2018/19'],
    tags: ['willenserklaerung', 'vertragsabschluesse-internet'],
    relatedParagraphs: ['bgb-130', 'bgb-312j'],
  },

  // Voraussetzung Vertragsschluss (gp-ss25-1a)
  {
    id: 'consolidated-19',
    topic: 'Voraussetzung Vertragsschluss',
    question: 'Was ist Voraussetzung für das Zustandekommen eines Vertrags?',
    solution: 'Ein Vertrag kommt durch zwei sich deckende Willenserklärungen zustande, nämlich Angebot und Annahme gemäß §§145 ff. BGB. Das Angebot ist eine empfangsbedürftige Willenserklärung, die inhaltlich so bestimmt sein muss, dass der Vertrag durch bloße Zustimmung des Empfängers geschlossen werden kann. Die Annahme ist die vorbehaltlose Zustimmung zum Angebot. Beide Willenserklärungen müssen sich in ihren wesentlichen Bestandteilen (essentialia negotii) decken, also insbesondere hinsichtlich Vertragsgegenstand und Preis übereinstimmen.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-145'],
  },

  // Anfechtung WE (gp-ss25-2a)
  {
    id: 'consolidated-20',
    topic: 'Anfechtung einer Willenserklärung',
    question: 'Kann (Mitarbeiter des) L den Vertrag hier anfechten? § nennen und Regelungen. (Sachverhalt: Mitarbeiter schreibt 56 EUR statt 65 EUR)',
    solution: 'Ja, der Mitarbeiter des L kann den Vertrag anfechten. Es liegt ein Erklärungsirrtum nach §119 Abs. 1 Alt. 2 BGB vor. Ein Erklärungsirrtum liegt vor, wenn der Erklärende zwar eine Erklärung dieses Inhalts abgeben wollte, sich aber bei der Äußerung verschrieben, versprochen oder vertippt hat. Hier wollte der Mitarbeiter 65 EUR schreiben, hat aber versehentlich 56 EUR geschrieben.\n\nDie Anfechtung muss nach §143 BGB durch Erklärung gegenüber dem Vertragspartner erfolgen. Die Frist für die Anfechtung wegen Erklärungsirrtums ergibt sich aus §121 BGB: Die Anfechtung muss unverzüglich (ohne schuldhaftes Zögern) erfolgen, nachdem der Anfechtungsberechtigte von dem Anfechtungsgrund Kenntnis erlangt hat.\n\nDie Rechtsfolge der wirksamen Anfechtung ist nach §142 BGB, dass das Rechtsgeschäft als von Anfang an nichtig anzusehen ist (ex tunc). Der Anfechtende ist jedoch nach §122 BGB zum Ersatz des Vertrauensschadens verpflichtet.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-119', 'bgb-121', 'bgb-142', 'bgb-143'],
  },

  // Stellvertretung (gp-ss25-2b)
  {
    id: 'consolidated-21',
    topic: 'Stellvertretung',
    question: 'Warum ist es möglich, dass Mitarbeiter für seine Firma L diesen Vertrag abschließt? (Stellvertretung)',
    solution: 'Der Mitarbeiter kann für seine Firma L den Vertrag abschließen, weil er als Stellvertreter im Sinne des §164 BGB handelt. Die Stellvertretung ermöglicht es, dass eine Person (der Vertreter) Willenserklärungen im Namen einer anderen Person (des Vertretenen) abgibt, die unmittelbar für und gegen den Vertretenen wirken.\n\nFür eine wirksame Stellvertretung müssen drei Voraussetzungen erfüllt sein:\n\n1. Eigene Willenserklärung: Der Mitarbeiter muss eine eigene Willenserklärung abgeben und darf nicht lediglich als Bote eine fremde Erklärung übermitteln.\n\n2. Im fremden Namen: Der Mitarbeiter muss erkennbar im Namen der Firma L handeln (Offenkundigkeitsprinzip), sodass für den Vertragspartner erkennbar ist, dass der Vertrag mit der Firma L und nicht mit dem Mitarbeiter persönlich geschlossen wird.\n\n3. Mit Vertretungsmacht: Der Mitarbeiter muss zur Stellvertretung berechtigt sein. Die Vertretungsmacht kann sich aus einer Vollmacht (§167 BGB), einer gesetzlichen Vertretungsmacht oder einer organschaftlichen Vertretungsmacht ergeben. Im Arbeitsrecht ist die Vertretungsmacht häufig durch den Arbeitsvertrag oder betriebliche Regelungen begründet.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-164'],
  },

  // Folgen fehlender Widerrufsbelehrung (gp-ss25-2d)
  {
    id: 'consolidated-22',
    topic: 'Folgen fehlender Widerrufsbelehrung',
    question: 'Was passiert wenn der Verkäufer nicht über das Widerrufsrecht informiert?',
    solution: 'Wenn der Verkäufer den Verbraucher nicht ordnungsgemäß über das Widerrufsrecht informiert, hat dies erhebliche Rechtsfolgen:\n\nDie Widerrufsfrist beginnt nicht zu laufen. Nach §356 Abs. 3 BGB erlischt das Widerrufsrecht spätestens 12 Monate und 14 Tage nach dem Zeitpunkt, zu dem die reguläre Widerrufsfrist begonnen hätte. Das bedeutet, dass der Verbraucher im schlimmsten Fall über ein Jahr lang den Vertrag widerrufen kann.\n\nDie Informationspflicht ergibt sich aus §312d BGB i.V.m. Art. 246a EGBGB. Der Unternehmer muss den Verbraucher rechtzeitig vor Abgabe von dessen Vertragserklärung in klarer und verständlicher Weise über das Bestehen des Widerrufsrechts, die Bedingungen, Fristen und Verfahren für die Ausübung des Widerrufsrechts sowie das Muster-Widerrufsformular informieren.\n\nHolt der Unternehmer die Belehrung nach, beginnt die Widerrufsfrist von 14 Tagen ab dem Zeitpunkt der nachgeholten Belehrung zu laufen.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['widerrufsrecht', 'vertragsabschluesse-internet'],
    relatedParagraphs: ['bgb-355', 'bgb-356', 'bgb-312d'],
  },

  // Erschöpfungsgrundsatz (gp-ss25-5)
  {
    id: 'consolidated-23',
    topic: 'Erschöpfungsgrundsatz',
    question: 'Worauf greift der Erschöpfungsgrundsatz und wie ist er geregelt?',
    solution: 'Der Erschöpfungsgrundsatz bezieht sich auf das Verbreitungsrecht und ist für Computerprogramme in §69c Nr. 3 UrhG geregelt. Für sonstige urheberrechtlich geschützte Werke findet sich die Regelung in §17 Abs. 2 UrhG.\n\nDer Erschöpfungsgrundsatz greift bei der körperlichen Verwertung, die in §15 Abs. 1 UrhG geregelt ist. Er besagt, dass sich das Verbreitungsrecht an einem konkreten Vervielfältigungsstück erschöpft, wenn dieses mit Zustimmung des Berechtigten erstmals im Gebiet der Europäischen Union oder des Europäischen Wirtschaftsraums in Verkehr gebracht wurde.\n\nDie Rechtsfolge ist, dass der Rechtsinhaber die Weiterverbreitung dieses konkreten Exemplars nicht mehr kontrollieren kann. Der Erwerber darf das Vervielfältigungsstück weiterveräußern, ohne erneut die Zustimmung des Rechtsinhabers einholen zu müssen.\n\nWichtig ist, dass sich der Erschöpfungsgrundsatz nur auf das Verbreitungsrecht bezieht, nicht auf das Vervielfältigungsrecht. Das Anfertigen von Kopien bleibt also weiterhin zustimmungspflichtig. Zudem erstreckt sich die Erschöpfung nur auf das konkrete Vervielfältigungsstück, das in Verkehr gebracht wurde.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-15', 'urhg-17', 'urhg-69c'],
  },

  // AGB-Prüfung / Haftungsausschluss (gp-ss25-8)
  {
    id: 'consolidated-24',
    topic: 'AGB-Prüfung / Haftungsausschluss',
    question: 'AGB Prüfung: Die Firma S möchte Haftung per AGB ausschließen – was könnte das Problem werden?',
    solution: 'Wenn die Firma S ihre Haftung per AGB ausschließen möchte, muss zunächst geprüft werden, ob es sich überhaupt um AGB handelt. Nach §305 Abs. 1 BGB sind AGB alle für eine Vielzahl von Verträgen vorformulierte Vertragsbedingungen, die eine Vertragspartei der anderen bei Abschluss stellt.\n\nDie AGB müssen wirksam einbezogen worden sein (§305 Abs. 2 BGB): Der Verwender muss die andere Vertragspartei ausdrücklich auf die AGB hinweisen und ihr die Möglichkeit geben, von deren Inhalt Kenntnis zu nehmen.\n\nDas Hauptproblem eines Haftungsausschlusses per AGB liegt in der Inhaltskontrolle nach §307 BGB. Eine Klausel ist unwirksam, wenn sie den Vertragspartner entgegen den Geboten von Treu und Glauben unangemessen benachteiligt. Dies kann sich insbesondere daraus ergeben, dass die Klausel nicht klar und verständlich ist (Transparenzgebot, §307 Abs. 1 S. 2 BGB) oder mit wesentlichen Grundgedanken der gesetzlichen Regelung nicht vereinbar ist (§307 Abs. 2 Nr. 1 BGB).\n\nDarüber hinaus greifen die Klauselverbote der §§308, 309 BGB. Insbesondere ist nach §309 Nr. 7 BGB ein Haftungsausschluss für Körperschäden und für vorsätzlich oder grob fahrlässig verursachte Schäden unwirksam.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP SS 2025'],
    tags: ['agb', 'vertragsrecht'],
    relatedParagraphs: ['bgb-305', 'bgb-307', 'bgb-308', 'bgb-309'],
  },

  // Softwaremängel (gp-ws21-5)
  {
    id: 'consolidated-25',
    topic: 'Softwaremängel',
    question: 'Benennen Sie fünf unterschiedliche mögliche Softwaremängel.',
    solution: 'Softwaremängel im Sinne des §434 BGB (Sachmangel) können in verschiedenen Kategorien auftreten:\n\n1. Funktionsmängel: Das Programm funktioniert nicht wie in der Produktbeschreibung oder den Spezifikationen vorgesehen. Beispielsweise berechnet eine Buchhaltungssoftware Steuerbeträge fehlerhaft.\n\n2. Performancemängel: Die Software arbeitet deutlich langsamer als zugesagt oder branchenüblich. Die Antwortzeiten überschreiten die vereinbarten oder üblichen Werte erheblich.\n\n3. Kompatibilitätsmängel: Die Software läuft nicht auf dem spezifizierten Betriebssystem oder der vereinbarten Hardwarekonfiguration. Sie ist nicht mit den im Vertrag genannten Schnittstellen kompatibel.\n\n4. Dokumentationsmängel: Die Benutzerdokumentation fehlt, ist unvollständig oder enthält fehlerhafte Angaben. Da die Dokumentation zum vereinbarten Leistungsumfang gehört, stellt ihre Mangelhaftigkeit einen Sachmangel dar.\n\n5. Sicherheitsmängel: Die Software weist Sicherheitslücken oder Schwachstellen auf, die einen unbefugten Zugriff auf Daten ermöglichen oder das System für Angriffe anfällig machen.\n\nDie Rechtsgrundlage für Gewährleistungsansprüche ergibt sich aus §437 BGB (Nacherfüllung, Rücktritt, Minderung, Schadensersatz).',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2021/22'],
    tags: ['softwarevertraege', 'kaufvertragsrecht'],
    relatedParagraphs: ['bgb-434'],
  },

  // AGB-Klausel Rechtswahl (gp-ws21-8)
  {
    id: 'consolidated-26',
    topic: 'AGB-Klausel Rechtswahl',
    question: 'Ist die AGB-Klausel wirksam? „Im Streitfall ist französische Fassung der AGB bindend. Rechte des Verbrauchers bestimmen sich alleine nach luxemburgischem Recht."',
    solution: 'Die AGB-Klausel ist unwirksam, und zwar aus zwei Gründen:\n\n1. Sprachklausel: Die Bestimmung, dass im Streitfall die französische Fassung der AGB bindend ist, verstößt gegen das Transparenzgebot nach §307 Abs. 1 S. 2 BGB. AGB müssen klar und verständlich formuliert sein. Wenn der Verbraucher die AGB in seiner Sprache nicht verbindlich verstehen kann, weil im Streitfall eine fremdsprachige Fassung maßgeblich ist, wird das Transparenzgebot verletzt. Der Verbraucher muss die Möglichkeit haben, die für ihn geltenden Vertragsbedingungen in einer ihm verständlichen Sprache zur Kenntnis zu nehmen.\n\n2. Rechtswahlklausel: Die Bestimmung, dass sich die Rechte des Verbrauchers allein nach luxemburgischem Recht richten, ist ebenfalls unwirksam. Nach Art. 6 der Rom-I-Verordnung (VO 593/2008) darf eine Rechtswahl in Verbraucherverträgen nicht dazu führen, dass dem Verbraucher der Schutz entzogen wird, der ihm durch zwingende Bestimmungen des Rechts seines gewöhnlichen Aufenthaltsstaats gewährt wird. Ein deutscher Verbraucher behält daher stets den Schutz der zwingenden deutschen Verbraucherschutzvorschriften, unabhängig von der Rechtswahlklausel.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2021/22'],
    tags: ['agb'],
    relatedParagraphs: ['bgb-305', 'bgb-307'],
  },

  // Stellvertretung/Vollmacht (gp-ws23-3b)
  {
    id: 'consolidated-27',
    topic: 'Stellvertretung / Vollmacht',
    question: 'V benutzt Account von M um bei A zu bestellen, unter welchen Bedingungen kommt Vertrag zwischen M und A zustande?',
    solution: 'Ein Vertrag zwischen M und A kommt zustande, wenn V als Stellvertreter des M handelt. Die Grundlage hierfür ist §164 BGB, wonach eine Willenserklärung, die jemand im Namen eines anderen abgibt, unmittelbar für und gegen den Vertretenen wirkt.\n\nDabei sind zwei Konstellationen zu unterscheiden:\n\n1. Duldungsvollmacht: Wenn M weiß, dass V seinen Account benutzt, und dies duldet, liegt eine Duldungsvollmacht vor. M muss das Handeln des V kennen und es bewusst geschehen lassen. Der Vertrag kommt zwischen M und A zustande, weil A auf die Bevollmächtigung vertrauen darf.\n\n2. Anscheinsvollmacht: Wenn M das Handeln des V zwar nicht kannte, es aber hätte erkennen und verhindern können, liegt eine Anscheinsvollmacht vor. M muss den Rechtsschein einer Bevollmächtigung zurechenbar gesetzt haben, und A muss gutgläubig auf die Vertretungsmacht vertraut haben.\n\nIn beiden Fällen wird der Vertrag zwischen M und A geschlossen. Ohne Vollmacht (weder ausdrücklich, noch durch Duldung oder Anschein) handelt V als Vertreter ohne Vertretungsmacht. In diesem Fall haftet V persönlich nach §179 BGB, und der Vertrag bindet M nicht.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2023/24'],
    tags: ['willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-164'],
  },

  // Automatisierte WE / Alexa (gp-ws23-4b)
  {
    id: 'consolidated-28',
    topic: 'Automatisierte Willenserklärung / Alexa',
    question: 'Vertrag bei Bestellung durch Amazon Alexa?',
    solution: 'Bei der Bestellung durch einen Sprachassistenten wie Amazon Alexa stellen sich mehrere rechtliche Fragen:\n\nZunächst ist die Zurechnung der Willenserklärung zu klären. Alexa gibt keine eigene Willenserklärung ab, sondern fungiert als Werkzeug bzw. Bote des Nutzers. Die Willenserklärung wird dem Nutzer analog §164 BGB zugerechnet, sofern er den Sprachassistenten autorisiert und die Bestellfunktion aktiviert hat.\n\nProblematisch ist die Einhaltung der Button-Lösung nach §312j BGB. Bei einer Sprachbestellung gibt es keinen visuell wahrnehmbaren „zahlungspflichtig bestellen"-Button. Es ist fraglich, ob eine mündliche Bestätigung der Zahlungspflicht durch eine Rückfrage des Sprachassistenten (z.B. „Möchtest du das kostenpflichtig bestellen?") den Anforderungen des §312j BGB genügt.\n\nEin wirksamer Vertrag kommt grundsätzlich zustande, wenn der Nutzer den Sprachassistenten autorisiert hat und die Zahlungspflicht hinreichend deutlich kommuniziert wurde. Bei Fehlbestellungen durch Missverständnisse des Sprachassistenten kann ein Anfechtungsrecht nach §119 BGB in Betracht kommen.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2023/24'],
    tags: ['vertragsabschluesse-internet', 'willenserklaerung'],
    relatedParagraphs: ['bgb-312j', 'bgb-164'],
  },

  // Mängelrechte (gp-ws23-5)
  {
    id: 'consolidated-29',
    topic: 'Mängelrechte bei mangelhafter Software',
    question: 'Welche Mängelrechte stehen dem Käufer bei mangelhafter Software zu?',
    solution: 'Bei mangelhafter Software stehen dem Käufer die Gewährleistungsrechte nach §437 BGB zu. Voraussetzung ist ein Sachmangel nach §434 BGB, also eine Abweichung der Ist-Beschaffenheit von der Soll-Beschaffenheit zum Zeitpunkt des Gefahrübergangs.\n\nDie Mängelrechte im Einzelnen:\n\n1. Nacherfüllung (§439 BGB): Der Käufer kann nach seiner Wahl Nachbesserung (Beseitigung des Mangels, z.B. durch Patch oder Update) oder Nachlieferung (Lieferung einer mangelfreien Software) verlangen. Die Nacherfüllung hat grundsätzlich Vorrang.\n\n2. Rücktritt (§440, §323 BGB): Wenn die Nacherfüllung fehlgeschlagen ist (in der Regel nach dem zweiten erfolglosen Versuch), kann der Käufer vom Vertrag zurücktreten und den Kaufpreis zurückverlangen.\n\n3. Minderung (§441 BGB): Alternativ zum Rücktritt kann der Käufer den Kaufpreis mindern, also herabsetzen lassen.\n\n4. Schadensersatz (§440, §280, §281 BGB): Der Käufer kann Schadensersatz statt der Leistung verlangen, wenn die Nacherfüllung fehlgeschlagen ist und dem Verkäufer ein Verschulden vorzuwerfen ist. Dies umfasst sowohl den Mangelschaden als auch den Mangelfolgeschaden.',
    solutionType: 'freitext',
    frequency: 14,
    sources: ['GP WS 2023/24'],
    tags: ['kaufvertragsrecht', 'softwarevertraege'],
    relatedParagraphs: ['bgb-434', 'bgb-437', 'bgb-439', 'bgb-323', 'bgb-441', 'bgb-280', 'bgb-281'],
  },
]
