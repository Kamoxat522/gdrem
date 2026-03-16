import type { LegalCase } from '../types'

export const cases: LegalCase[] = [
  {
    id: 'bgh-testversion',
    court: 'Bundesgerichtshof (BGH)',
    date: '28.03.2019',
    caseNumber: 'I ZR 132/17',
    parties: 'Microsoft Ireland Operations Ltd. (Klägerin) gegen Betreiber einer Download-Plattform (Beklagter)',
    title: 'Testversion – Bereithalten zum Download',
    summary: 'Microsoft klagte gegen den Betreiber einer Download-Plattform, der ohne Lizenzvereinbarung Produktschlüssel für Microsoft Office verkaufte und Links zu Downloads auf Microsoft-Servern bereitstellte. Der BGH bejahte eine Urheberrechtsverletzung durch öffentliche Zugänglichmachung, da der Beklagte eine zentrale Rolle bei der Zugangsvermittlung spielte.',
    fullText: `<h3>Sachverhalt</h3>
<p>Microsoft vertreibt das Softwarepaket "Microsoft Office" über autorisierte Händler und den eigenen Online-Shop. Der Beklagte betrieb eine Download-Plattform, über die er Produktschlüssel für Microsoft Office zum Kauf anbot. Käufer erhielten einen Produktschlüssel und einen Download-Link, über den sie die Software direkt von den Microsoft-Servern herunterladen konnten. Der Beklagte hatte keine Lizenzvereinbarung mit Microsoft und war nicht als Händler autorisiert. Microsoft sah darin eine Verletzung ihres Urheberrechts, insbesondere eine unerlaubte öffentliche Zugänglichmachung der Software.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Liegt eine öffentliche Zugänglichmachung (§ 19a UrhG) vor, wenn ein Dritter Links zu auf fremden Servern bereitgehaltenen urheberrechtlich geschützten Werken anbietet?</li>
  <li>Kann der Rechtsinhaber das Bereithalten seiner Software zum Download auf eigenen Servern als Verletzungshandlung geltend machen, wenn ein Dritter den Zugang vermittelt?</li>
  <li>Wie ist das Verhältnis zwischen § 69c Nr. 4 UrhG (besondere Regelung für Computerprogramme) und § 19a UrhG?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH bejahte eine Urheberrechtsverletzung. Das Bereithalten von Software zum Download stellt eine öffentliche Zugänglichmachung dar. Auch wer durch das Setzen von Links den Zugang zu urheberrechtlich geschützten Werken ermöglicht, kann eine Urheberrechtsverletzung begehen, wenn er dabei eine zentrale Rolle spielt und in voller Kenntnis der Folgen handelt.</p>

<h3>Begründung</h3>
<p>Der BGH stützte sich auf die EuGH-Rechtsprechung zur öffentlichen Wiedergabe (insb. Art. 3 Abs. 1 Richtlinie 2001/29/EG). Die Vermittlung des Zugangs zu geschützten Werken durch den Beklagten stelle eine "Wiedergabe" an eine "Öffentlichkeit" dar. Der Beklagte habe in voller Kenntnis gehandelt und eine zentrale Rolle bei der Zugangsvermittlung gespielt. Die Erschöpfung des Verbreitungsrechts greife nicht, da es sich um eine unkörperliche Verwertung (öffentliche Zugänglichmachung) handele, nicht um eine körperliche Verbreitung.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 15 Abs. 2 UrhG</strong> – Recht der öffentlichen Wiedergabe</li>
  <li><strong>§ 19a UrhG</strong> – Recht der öffentlichen Zugänglichmachung</li>
  <li><strong>§ 69c Nr. 4 UrhG</strong> – Verwertungsrechte bei Computerprogrammen</li>
  <li><strong>§ 97 UrhG</strong> – Anspruch auf Unterlassung und Schadensersatz</li>
  <li><strong>§ 101 UrhG</strong> – Anspruch auf Auskunft</li>
  <li><strong>Art. 3 Abs. 1 Richtlinie 2001/29/EG</strong> – InfoSoc-Richtlinie</li>
</ul>`,
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-15', 'urhg-19a', 'urhg-69c', 'urhg-97', 'urhg-101'],
  },
  {
    id: 'bgh-ebay-konto',
    court: 'Bundesgerichtshof (BGH)',
    date: '11.05.2011',
    caseNumber: 'VIII ZR 289/09',
    parties: 'Käufer (Kläger) gegen Ehefrau als eBay-Kontoinhaberin (Beklagte)',
    title: 'eBay-Konto – Handeln unter fremdem Namen',
    summary: 'Der Ehemann nutzte ohne Wissen seiner Frau deren eBay-Konto, um einen PKW zu verkaufen. Der BGH verneinte einen Vertragsschluss mit der Kontoinhaberin, da weder eine Duldungs- noch eine Anscheinsvollmacht vorlag. Die bloße Zugriffsmöglichkeit auf das Konto begründet keine Zurechnung.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Ehemann der Beklagten nutzte ohne deren Wissen und Zustimmung ihr eBay-Konto, um einen PKW zum Kauf anzubieten. Der Kläger gab das Höchstgebot ab und erhielt den Zuschlag. Die Beklagte weigerte sich, den Kaufvertrag zu erfüllen, da sie von dem Angebot nichts gewusst habe. Der Kläger verlangte Schadensersatz wegen Nichterfüllung in Höhe der Differenz zwischen Kaufpreis und Marktwert des Fahrzeugs.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Wird ein Vertrag mit dem Kontoinhaber geschlossen, wenn ein Dritter dessen eBay-Konto ohne Wissen nutzt (Handeln unter fremdem Namen)?</li>
  <li>Gelten die Grundsätze der Duldungs- oder Anscheinsvollmacht?</li>
  <li>Haftet der Kontoinhaber aufgrund der eBay-AGB für die Nutzung seines Kontos durch Dritte?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH verneinte einen Vertragsschluss mit der Beklagten. Es liege weder eine Duldungsvollmacht noch eine Anscheinsvollmacht vor. Die Beklagte hafte nicht für das eigenmächtige Handeln ihres Ehemanns.</p>

<h3>Begründung</h3>
<p>Beim Handeln unter fremdem Namen (hier: unter dem eBay-Konto der Ehefrau) kommt ein Vertrag mit dem Namensträger nur dann zustande, wenn die Voraussetzungen einer Stellvertretung (§§ 164 ff. BGB analog) vorliegen. Eine Duldungsvollmacht scheidet aus, da die Beklagte keine Kenntnis vom Handeln ihres Ehemanns hatte. Eine Anscheinsvollmacht setzt voraus, dass der Geschäftsgegner das Handeln dem Vertretenen zurechnen durfte – hier fehlt es an einem äußeren Anschein, der von der Beklagten veranlasst wurde. Die bloße Möglichkeit des Zugangs zum Konto begründet noch keine Zurechnung.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§§ 145 ff. BGB</strong> – Vertragsschluss</li>
  <li><strong>§ 164 BGB</strong> – Stellvertretung</li>
  <li><strong>§ 177 Abs. 1 BGB</strong> – Vertragsschluss durch Vertreter ohne Vertretungsmacht</li>
  <li><strong>§ 307 BGB</strong> – Inhaltskontrolle von AGB</li>
  <li><strong>§ 433 BGB</strong> – Kaufvertrag</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'willenserklaerung', 'vertragsrecht', 'agb'],
    relatedParagraphs: ['bgb-145', 'bgb-164', 'bgb-177', 'bgb-307', 'bgb-433'],
  },
  {
    id: 'bgh-notebook',
    court: 'Bundesgerichtshof (BGH)',
    date: '26.01.2005',
    caseNumber: 'VIII ZR 79/04',
    parties: 'Käufer (Kläger) gegen Online-Händler (Beklagter)',
    title: 'Notebook – Preisfehler im Online-Shop',
    summary: 'Ein Online-Händler bot aufgrund eines Softwarefehlers ein Notebook für 245 EUR statt 2.650 EUR an. Der BGH entschied, dass die Warenpräsentation im Online-Shop eine invitatio ad offerendum darstellt und der Verkäufer wegen Erklärungsirrtums (§ 119 Abs. 1 Alt. 2 BGB) anfechten konnte.',
    fullText: `<h3>Sachverhalt</h3>
<p>Ein Online-Händler bot aufgrund eines Softwarefehlers ein Notebook für 245 EUR statt des tatsächlichen Preises von 2.650 EUR an. Der Kläger bestellte das Notebook zum angezeigten Preis. Der Händler bestätigte die Bestellung automatisch per E-Mail. Als der Fehler bemerkt wurde, verweigerte der Händler die Lieferung und erklärte die Anfechtung wegen Irrtums.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Stellt die Warenpräsentation in einem Online-Shop ein verbindliches Angebot oder eine invitatio ad offerendum dar?</li>
  <li>Liegt bei einem Softwarefehler, der zu einem falschen Preis führt, ein Erklärungsirrtum (§ 119 Abs. 1 BGB) oder ein Übermittlungsirrtum (§ 120 BGB) vor?</li>
  <li>Ist die Anfechtung wegen Irrtums bei einem offensichtlichen Preisfehler wirksam?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH entschied, dass die Warenpräsentation im Online-Shop grundsätzlich eine invitatio ad offerendum darstellt, nicht ein verbindliches Angebot. Die Bestellung des Kunden ist das Angebot; die automatische Bestätigungsmail kann als Annahme gelten. Allerdings konnte der Verkäufer den Vertrag wegen Erklärungsirrtums (§ 119 Abs. 1 Alt. 2 BGB) anfechten. Der Softwarefehler, der zum falschen Preis führte, ist dem Bereich des § 120 BGB (Übermittlungsirrtum) zuzuordnen.</p>

<h3>Begründung</h3>
<p>Bei einem automatisierten Bestellsystem ist die fehlerhafte Preisangabe einem Erklärungsirrtum gleichzustellen, da die elektronische Übermittlung der Willenserklärung fehlerhaft war. Die Auslegung der Willenserklärungen richtet sich nach §§ 133, 157 BGB. Ein verständiger Empfänger musste bei einem Preis, der nur ca. 9% des Marktwertes betrug, zumindest mit einem Preisirrtum rechnen.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 119 Abs. 1 BGB</strong> – Anfechtung wegen Irrtums</li>
  <li><strong>§ 120 BGB</strong> – Anfechtung wegen falscher Übermittlung</li>
  <li><strong>§ 145 BGB</strong> – Bindung an den Antrag</li>
  <li><strong>§§ 133, 157 BGB</strong> – Auslegung von Willenserklärungen</li>
  <li><strong>§ 812 BGB</strong> – Bereicherungsrecht</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-119', 'bgb-120', 'bgb-145', 'bgb-133', 'bgb-157', 'bgb-812'],
  },
  {
    id: 'bgh-wasserbett',
    court: 'Bundesgerichtshof (BGH)',
    date: '03.11.2010',
    caseNumber: 'VIII ZR 337/09',
    parties: 'Verbraucher (Kläger) gegen Online-Händler (Beklagter)',
    title: 'Wasserbett – Widerrufsrecht und Wertersatz',
    summary: 'Ein Verbraucher bestellte online ein Wasserbett, befüllte und nutzte es mehrere Nächte und erklärte dann den Widerruf. Der BGH bestätigte das Widerrufsrecht, stellte aber fest, dass die mehrtägige Nutzung über eine bloße Prüfung hinausgeht und einen Wertersatzanspruch des Händlers begründet.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Kläger bestellte über das Internet ein Wasserbett. Nach Lieferung füllte er das Bett mit Wasser, nutzte es mehrere Nächte und erklärte dann den Widerruf des Fernabsatzvertrags. Er sandte das Wasserbett zurück und verlangte die Rückzahlung des Kaufpreises. Der Händler machte einen Anspruch auf Wertersatz geltend, da das Bett durch die Nutzung an Wert verloren habe.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Steht dem Verbraucher bei einem Fernabsatzvertrag ein Widerrufsrecht zu, auch wenn er die Ware bereits benutzt hat?</li>
  <li>Muss der Verbraucher Wertersatz für eine über die bloße Prüfung hinausgehende Nutzung der Ware leisten?</li>
  <li>Wo liegt die Grenze zwischen bestimmungsgemäßer Prüfung und Ingebrauchnahme?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH bestätigte das Widerrufsrecht des Verbrauchers. Die Ingebrauchnahme eines Wasserbetts (Befüllen und Nutzung) geht über eine bloße Prüfung hinaus und begründet einen Wertersatzanspruch des Händlers. Der Verbraucher schuldet Wertersatz für die gezogenen Nutzungen.</p>

<h3>Begründung</h3>
<p>Das Widerrufsrecht nach § 312d BGB a.F. (jetzt § 312g BGB) besteht unabhängig davon, ob der Verbraucher die Ware bereits in Gebrauch genommen hat. Die Ausübung des Widerrufsrechts führt zur Rückabwicklung nach §§ 346 ff. BGB. Der Wertersatzanspruch nach § 357 Abs. 3 BGB a.F. setzt voraus, dass der Verbraucher die Ware über das zur Prüfung Erforderliche hinaus genutzt hat. Bei einem Wasserbett geht das Befüllen und die mehrtägige Nutzung über eine bloße Prüfung hinaus. Die bestimmungsgemäße Ingebrauchnahme liegt darin, das Bett so zu testen, wie man es im Ladengeschäft hätte tun können.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 312d BGB a.F.</strong> – Widerrufsrecht bei Fernabsatzverträgen</li>
  <li><strong>§ 346 BGB</strong> – Wirkungen des Rücktritts</li>
  <li><strong>§ 355 BGB</strong> – Widerrufsrecht bei Verbraucherverträgen</li>
  <li><strong>§ 357 Abs. 3 BGB a.F.</strong> – Wertersatz bei Widerruf</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'widerrufsrecht', 'kaufvertragsrecht'],
    relatedParagraphs: ['bgb-312d', 'bgb-312g', 'bgb-346', 'bgb-355', 'bgb-357'],
  },
  {
    id: 'bgh-ambiente',
    court: 'Bundesgerichtshof (BGH)',
    date: '17.05.2001',
    caseNumber: 'I ZR 251/99',
    parties: 'Messe Frankfurt GmbH (Klägerin) gegen DENIC eG (Beklagte)',
    title: 'ambiente.de – DENIC-Prüfungspflichten',
    summary: 'Die Veranstalterin der Messe "Ambiente" verlangte von der DENIC die Löschung der Domain "ambiente.de". Der BGH verneinte eine Störerhaftung der DENIC: Als technische Registrierungsstelle ist sie grundsätzlich nicht zur Prüfung verpflichtet, ob eine Domain Rechte Dritter verletzt – nur bei offenkundigen Rechtsverletzungen.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Klägerin, Veranstalterin der Messe "Ambiente", verlangte von der DENIC die Löschung der Domain "ambiente.de", die für einen Dritten registriert war. Die Klägerin machte geltend, die Registrierung der Domain verletze ihr Kennzeichenrecht an der bekannten Messebezeichnung "Ambiente". Sie nahm die DENIC als Störerin in Anspruch, da diese durch die Registrierung und Aufrechterhaltung der Domain an der Rechtsverletzung mitwirke.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Trifft die DENIC als Domain-Vergabestelle eine Prüfungspflicht hinsichtlich der Berechtigung des Anmelders?</li>
  <li>Kann die DENIC als Störerin für Kennzeichenrechtsverletzungen durch registrierte Domains haften?</li>
  <li>Besteht ein markenrechtlicher Schutz für bekannte Messebezeichnungen?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH verneinte eine Störerhaftung der DENIC. Die DENIC ist grundsätzlich nicht verpflichtet, vor der Registrierung zu prüfen, ob die gewünschte Domain Rechte Dritter verletzt. Eine Prüfungspflicht besteht nur bei offenkundigen Rechtsverletzungen.</p>

<h3>Begründung</h3>
<p>Die DENIC nimmt als technische Registrierungsstelle eine neutrale Rolle ein. Ihr eine allgemeine Prüfungspflicht aufzuerlegen, würde die Vergabe von Domains unverhältnismäßig erschweren und die DENIC in die Rolle eines Schiedsrichters über materielle Kennzeichenrechte drängen. Nur wenn eine Rechtsverletzung offenkundig und für die DENIC ohne weiteres feststellbar ist, muss sie reagieren. Im Fall "ambiente.de" lag keine solche offenkundige Verletzung vor, da "Ambiente" auch ein allgemeiner Gattungsbegriff ist.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 14 Abs. 2 MarkenG</strong> – Markenrechtlicher Schutz</li>
  <li><strong>§ 4 Nr. 2 MarkenG</strong> – Markenschutz durch Benutzung</li>
  <li><strong>§ 14 Abs. 2 Nr. 3 MarkenG</strong> – Bekannte Marken</li>
  <li><strong>§ 20 Abs. 1 GWB</strong> – Marktbeherrschung</li>
  <li><strong>§ 823 BGB</strong> – Schadensersatzpflicht</li>
  <li><strong>§ 1004 BGB</strong> – Beseitigungs- und Unterlassungsanspruch</li>
</ul>`,
    tags: ['domainprobleme', 'gewerblicher-rechtsschutz'],
    relatedParagraphs: ['markg-14', 'markg-4', 'gwb-20', 'bgb-823', 'bgb-1004'],
  },
  {
    id: 'bgh-weltonline',
    court: 'Bundesgerichtshof (BGH)',
    date: '02.12.2004',
    caseNumber: 'I ZR 207/01',
    parties: 'Axel Springer AG (Klägerin, Herausgeberin der Zeitung "Die Welt") gegen Domaininhaber (Beklagter)',
    title: 'weltonline.de – Gattungsbegriff als Domain',
    summary: 'Die Herausgeberin der Tageszeitung "Die Welt" beanstandete die Domain "weltonline.de". Der BGH verneinte einen Anspruch aus § 826 BGB: Die Registrierung eines Gattungsbegriffs als Domain ist grundsätzlich nicht sittenwidrig, auch wenn der Begriff einem bekannten Medientitel ähnelt.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Klägerin, Herausgeberin der Tageszeitung "Die Welt" mit dem Online-Angebot "Welt Online", beanstandete die Registrierung der Domain "weltonline.de" durch den Beklagten. Sie machte geltend, die Domain verletze ihren Werktitelschutz und sei sittenwidrig (§ 826 BGB) registriert worden.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Ist die Registrierung eines Gattungsbegriffs als Domain-Name sittenwidrig?</li>
  <li>Besteht ein Unterlassungsanspruch bei Verwendung einer Domain, die einem Medientitel ähnelt?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH verneinte einen Anspruch aus § 826 BGB. Die Registrierung eines Gattungsbegriffs als Domain-Name ist grundsätzlich nicht sittenwidrig, auch wenn der Begriff einem bekannten Medientitel ähnelt. "Welt" und "online" sind für sich genommen beschreibende Begriffe.</p>

<h3>Begründung</h3>
<p>Ein Gattungsbegriff steht grundsätzlich allen zur Verwendung als Domain frei. Eine sittenwidrige Behinderung liegt nur vor, wenn besondere Umstände hinzutreten, etwa eine gezielte Behinderungsabsicht. Die bloße Registrierung eines beschreibenden Begriffs als Domain genügt hierfür nicht.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 826 BGB</strong> – Sittenwidrige Schädigung</li>
  <li><strong>§ 1004 BGB</strong> – Unterlassungsanspruch</li>
  <li><strong>§ 12 BGB</strong> – Namensrecht</li>
  <li><strong>§ 15 MarkenG</strong> – Schutz geschäftlicher Bezeichnungen</li>
</ul>`,
    tags: ['domainprobleme', 'gewerblicher-rechtsschutz'],
    relatedParagraphs: ['bgb-826', 'bgb-1004', 'bgb-12', 'markg-15'],
  },
  {
    id: 'bgh-mitwohnzentrale',
    court: 'Bundesgerichtshof (BGH)',
    date: '17.05.2001',
    caseNumber: 'I ZR 216/99',
    parties: 'Verband der Mitwohnzentralen (Kläger) gegen Betreiber einer Mitwohnzentrale (Beklagter)',
    title: 'Mitwohnzentrale.de – Gattungsbegriff als Domain',
    summary: 'Ein Betreiber einer einzelnen Mitwohnzentrale registrierte die Domain "mitwohnzentrale.de". Der BGH entschied, dass die Registrierung eines Gattungsbegriffs als Domain grundsätzlich nicht wettbewerbswidrig ist. Das Prioritätsprinzip ("first come, first served") gilt auch für Gattungsbegriffe.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Beklagte, Betreiber einer einzelnen Mitwohnzentrale, hatte sich die Domain "mitwohnzentrale.de" registrieren lassen. Der klagende Verband, der die Interessen zahlreicher Mitwohnzentralen vertritt, sah darin einen wettbewerbswidrigen Vorteil, da der Beklagte durch die Verwendung des Gattungsbegriffs als Domain einen unlauteren Vorsprung gegenüber seinen Mitbewerbern erlange.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Ist die Registrierung eines Gattungsbegriffs als Domain-Name wettbewerbswidrig?</li>
  <li>Verschafft sich der Domaininhaber eines Gattungsbegriffs einen unlauteren Wettbewerbsvorteil (§ 1 UWG a.F.)?</li>
  <li>Greift das Prioritätsprinzip bei Gattungsbegriffen als Domains?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH entschied, dass die Registrierung eines Gattungsbegriffs als Domain-Name grundsätzlich nicht wettbewerbswidrig ist. Es besteht kein Anspruch auf Freigabe der Domain. Das Prioritätsprinzip ("first come, first served") gilt auch für Gattungsbegriffe.</p>

<h3>Begründung</h3>
<p>Gattungsbegriffe stehen grundsätzlich jedem zur Nutzung frei. Die bloße Registrierung als Domain ist keine unlautere Wettbewerbshandlung. Wer einen Gattungsbegriff als Domain registriert, nutzt lediglich die ihm offenstehende Möglichkeit, eine eingängige Internet-Adresse zu erhalten. Ein Unlauterkeitstatbestand nach § 1 UWG a.F. setzt ein zusätzliches wettbewerbswidriges Verhalten voraus, das hier nicht vorlag. Der Internetnutzer, der einen Gattungsbegriff als Internet-Adresse eingibt, rechnet von vornherein damit, auf das Angebot eines einzelnen Anbieters zu stoßen.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 1 UWG a.F.</strong> – Unlauterer Wettbewerb (Generalklausel)</li>
  <li><strong>§ 3 UWG</strong> – Verbot unlauterer geschäftlicher Handlungen</li>
  <li><strong>§ 12 BGB</strong> – Namensrecht</li>
  <li><strong>§ 14 MarkenG</strong> – Ausschließliches Recht des Markeninhabers</li>
</ul>`,
    tags: ['domainprobleme', 'gewerblicher-rechtsschutz'],
    relatedParagraphs: ['uwg-1', 'uwg-3', 'bgb-12', 'markg-14'],
  },
  {
    id: 'bgh-solingen-info',
    court: 'Bundesgerichtshof (BGH)',
    date: '21.09.2006',
    caseNumber: 'I ZR 201/03',
    parties: 'Stadt Solingen (Klägerin) gegen eine GmbH (Beklagte)',
    title: 'solingen.info – Kommunenname als Domain',
    summary: 'Eine private GmbH registrierte "solingen.info" für ein Informationsportal. Der BGH bejahte eine Namensrechtsverletzung nach § 12 BGB, da Internetnutzer hinter einer Domain mit Städtenamen einen offiziellen Auftritt der Kommune erwarten – unabhängig von der Top-Level-Domain.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Beklagte, eine private GmbH, hatte die Domain "solingen.info" registriert und nutzte diese für ein Informationsportal über die Stadt Solingen. Die Stadt Solingen sah darin eine Verletzung ihres Namensrechts und verlangte die Löschung der Domain. Die Stadt machte geltend, Internetnutzer würden hinter "solingen.info" einen offiziellen Auftritt der Stadt erwarten.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Verletzt die Registrierung eines Stadtnamens als Domain durch einen Privaten das Namensrecht der Kommune (§ 12 BGB)?</li>
  <li>Besteht bei der Verwendung von Kommunennamen als Domain eine Zuordnungsverwirrung?</li>
  <li>Welche Rolle spielt die Top-Level-Domain (.info, .de etc.) bei der namensrechtlichen Beurteilung?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH bejahte eine Namensrechtsverletzung. Die Registrierung der Domain "solingen.info" durch die Beklagte verletzt das Namensrecht der Stadt Solingen gemäß § 12 BGB, da eine Zuordnungsverwirrung entsteht.</p>

<h3>Begründung</h3>
<p>Der Verkehr erwartet hinter einer Domain, die aus einem Städtenamen besteht, einen offiziellen Auftritt der betreffenden Kommune. Dies gilt unabhängig von der verwendeten Top-Level-Domain. Die Registrierung eines fremden Namens als Domain stellt bereits eine Namensanmaßung dar, wenn eine Zuordnungsverwirrung entsteht. Da eine .de-Domain nur einmal vergeben werden kann, wird der Namensträger durch die Registrierung durch einen Dritten von der Nutzung seines eigenen Namens als Domain ausgeschlossen.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 12 BGB</strong> – Namensrecht</li>
</ul>`,
    tags: ['domainprobleme'],
    relatedParagraphs: ['bgb-12'],
  },
  {
    id: 'bgh-wetter-de',
    court: 'Bundesgerichtshof (BGH)',
    date: '28.01.2016',
    caseNumber: 'I ZR 202/14',
    parties: 'RTL interactive GmbH (Klägerin, Betreiberin von wetter.de) gegen Betreiber einer Wetter-App (Beklagter)',
    title: 'wetter.de – Werktitelschutz für Apps und Websites',
    summary: 'Die Betreiberin von wetter.de klagte gegen eine gleichnamige Wetter-App. Der BGH bejahte grundsätzlich den Werktitelschutz für Websites und Apps nach § 5 Abs. 3 MarkenG. Bei beschreibenden Bezeichnungen wie "wetter.de" ist Werktitelschutz möglich, setzt aber Verkehrsgeltung voraus.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Klägerin betrieb seit langem die Website "wetter.de" als Online-Wetterdienst. Der Beklagte brachte eine Smartphone-App mit der Bezeichnung "wetter.de" auf den Markt, die ebenfalls Wetterinformationen bereitstellte. Die Klägerin machte geltend, die Bezeichnung "wetter.de" genieße Werktitelschutz nach § 5 Abs. 3 MarkenG und die App des Beklagten verletze diesen Schutz.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Können Domains und Web-Angebote Werktitelschutz nach § 5 Abs. 3 MarkenG genießen?</li>
  <li>Erstreckt sich der Werktitelschutz einer Website auch auf Apps mit gleicher Bezeichnung?</li>
  <li>Genügt ein beschreibender Begriff wie "wetter.de" für den Werktitelschutz, und wenn ja, unter welchen Voraussetzungen?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH bejahte grundsätzlich den Werktitelschutz für Websites und Apps. Die Bezeichnung "wetter.de" kann Werktitelschutz genießen, wenn sie durch Benutzung Verkehrsgeltung erlangt hat. Der Fall wurde an die Vorinstanz zurückverwiesen zur Klärung der Verkehrsgeltung.</p>

<h3>Begründung</h3>
<p>Websites und Apps sind titelschutzfähige Werke im Sinne von § 5 Abs. 3 MarkenG, da sie wie Druckschriften, Filmwerke oder vergleichbare Werke in der Lage sind, eine Kennzeichnungsfunktion zu übernehmen. Bei beschreibenden Bezeichnungen wie "wetter.de" ist Werktitelschutz möglich, setzt aber entweder originäre Unterscheidungskraft oder Verkehrsgeltung voraus. Die Beurteilung der Verwechslungsgefahr richtet sich nach den allgemeinen Grundsätzen des § 15 MarkenG.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 5 Abs. 1 MarkenG</strong> – Geschäftliche Bezeichnungen</li>
  <li><strong>§ 5 Abs. 3 MarkenG</strong> – Werktitelschutz</li>
  <li><strong>§ 15 Abs. 2 MarkenG</strong> – Verwechslungsgefahr</li>
  <li><strong>§ 15 Abs. 4 MarkenG</strong> – Schadensersatz</li>
</ul>`,
    tags: ['domainprobleme', 'gewerblicher-rechtsschutz'],
    relatedParagraphs: ['markg-5', 'markg-15'],
  },
  {
    id: 'bgh-shell-de',
    court: 'Bundesgerichtshof (BGH)',
    date: '22.11.2001',
    caseNumber: 'I ZR 138/99',
    parties: 'Deutsche Shell GmbH (Klägerin) gegen Andreas Shell (Beklagter, Privatperson)',
    title: 'shell.de – Gleichnamigkeit und bekannte Kennzeichen',
    summary: 'Eine Privatperson namens Shell registrierte "shell.de" für ihre Homepage. Der BGH differenzierte: Im geschäftlichen wie privaten Verkehr verletzt die Nutzung das Kennzeichen-/Namensrecht der Shell GmbH. Dem Beklagten konnte zugemutet werden, einen Zusatz wie "andreas-shell.de" zu verwenden.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Beklagte, eine natürliche Person mit dem Familiennamen Shell, registrierte die Domain "shell.de" und nutzte sie für seine private Homepage sowie für sein Übersetzungs- und Pressebüro. Die Klägerin, Tochterunternehmen des weltbekannten Mineralölkonzerns Shell und Inhaberin der Wortmarken "SHELL", verlangte Unterlassung der Nutzung des Domain-Namens "shell.de" sowohl im geschäftlichen als auch im privaten Verkehr sowie Schadensersatz und Verzicht auf die Domain-Registrierung gegenüber der DENIC.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Geht der kennzeichenrechtliche Schutz (§§ 5, 15 MarkenG) dem Namensschutz (§ 12 BGB) vor?</li>
  <li>Kann ein gleichnamiger Namensträger (Privatperson) eine Domain nutzen, die einem berühmten Kennzeichen entspricht?</li>
  <li>Wie ist bei Gleichnamigkeit die Interessenabwägung zwischen einem überragend bekannten Kennzeichen und dem Namensrecht einer Privatperson vorzunehmen?</li>
  <li>Hat der Berechtigte einen Anspruch auf Umschreibung oder nur auf Löschung der Domain?</li>
  <li>Greift das Prioritätsprinzip bei Gleichnamigkeit?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH differenzierte: (1) Im geschäftlichen Verkehr durfte der Beklagte "shell.de" nach Abgabe der Unterlassungserklärung nicht mehr verwenden. (2) Auch im privaten Verkehr verletzte die Nutzung das Namensrecht der Klägerin. (3) Dem Beklagten konnte zugemutet werden, seiner Internet-Adresse einen individualisierenden Zusatz beizufügen (z.B. "andreas-shell.de"). (4) Die Klägerin hat keinen Anspruch auf Umschreibung, sondern nur auf Verzicht/Löschung der Domain.</p>

<h3>Begründung</h3>
<p>Der kennzeichenrechtliche Schutz aus §§ 5, 15 MarkenG geht dem Namensschutz aus § 12 BGB grundsätzlich vor. Bei der Verwendung eines bekannten Kennzeichens als Domain durch einen Nichtberechtigten liegt eine Beeinträchtigung der Kennzeichnungskraft vor (§ 14 Abs. 2 Nr. 3, § 15 Abs. 3 MarkenG). Bei Gleichnamigkeit ist eine Interessenabwägung vorzunehmen: Da "Shell" als Kennzeichen überragende Bekanntheit genießt und Internetnutzer hinter "shell.de" den Konzern erwarten, muss der Beklagte einen unterscheidenden Zusatz verwenden. Das Prioritätsprinzip greift hier nicht uneingeschränkt, da die Interessen von unterschiedlichem Gewicht sind. Ein Anspruch auf Umschreibung der Domain besteht nicht – die Klägerin kann nur verlangen, dass der Beklagte auf die Registrierung verzichtet (Löschung, kein absolutes Recht auf Registrierung eines bestimmten Domain-Namens).</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 12 BGB</strong> – Namensrecht</li>
  <li><strong>§ 14 Abs. 2 Nr. 3 MarkenG</strong> – Schutz bekannter Marken</li>
  <li><strong>§ 15 Abs. 3 MarkenG</strong> – Schutz bekannter geschäftlicher Bezeichnungen</li>
  <li><strong>§ 5 MarkenG</strong> – Geschäftliche Bezeichnungen</li>
  <li><strong>§ 823 BGB</strong> – Schadensersatz</li>
  <li><strong>§ 30 Abs. 3 MarkenG</strong> – Rechtsverletzung durch Lizenznehmer</li>
</ul>`,
    tags: ['domainprobleme', 'gewerblicher-rechtsschutz'],
    relatedParagraphs: ['bgb-12', 'markg-14', 'markg-15', 'markg-5', 'bgb-823', 'markg-30'],
  },
  {
    id: 'bgh-geburtstagszug',
    court: 'Bundesgerichtshof (BGH)',
    date: '13.11.2013',
    caseNumber: 'I ZR 143/12',
    parties: 'Designerin (Klägerin) gegen Spielwarenhersteller (Beklagter)',
    title: 'Geburtstagszug – Sonderbehandlung Computersoftware, Datenbanken, Lichtbildwerke',
    summary: 'Eine Designerin klagte auf weitere Vergütung für ihre Spielwarenentwürfe. Der BGH gab die bisherige Rechtsprechung auf: An Werke der angewandten Kunst sind grundsätzlich keine höheren Anforderungen an die Gestaltungshöhe zu stellen als an Werke der zweckfreien Kunst. Für Computerprogramme, Datenbanken und Lichtbildwerke gilt allein das Kriterium der "eigenen geistigen Schöpfung".',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Klägerin entwarf für die Beklagte verschiedene Spielwarenartikel (Geburtstagszug, Angelspiel, Geburtstagskarawane) als Werke der angewandten Kunst. Für diese Entwürfe erhielt sie vergleichsweise geringe Honorare. Angesichts des großen Verkaufserfolgs der nach ihren Entwürfen hergestellten Spielwaren verlangte die Klägerin eine weitere angemessene Vergütung nach § 36 UrhG a.F. bzw. §§ 32, 32a UrhG. Die Unterinstanzen hatten die Schutzfähigkeit der Entwürfe als Werke der angewandten Kunst mit der Begründung verneint, die Gestaltungshöhe sei nicht ausreichend.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Gelten für Werke der angewandten Kunst (§ 2 Abs. 1 Nr. 4 UrhG) dieselben oder höhere Anforderungen an die Gestaltungshöhe wie für Werke der zweckfreien bildenden Kunst?</li>
  <li>Welche Bedeutung hat die Sonderbehandlung von Computersoftware, Datenbankwerken und Lichtbildwerken für die allgemeine Werkqualifikation?</li>
  <li>Besteht ein Anspruch auf weitere angemessene Vergütung bei Werken der angewandten Kunst mit Geschmacksmusterschutz?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH gab die bisherige Rechtsprechung auf, wonach an den Urheberrechtsschutz von Werken der angewandten Kunst höhere Anforderungen zu stellen seien als an Werke der zweckfreien Kunst (Aufgabe von BGH "Silberdistel"). An Werke der angewandten Kunst sind grundsätzlich keine anderen Anforderungen zu stellen als an den Urheberrechtsschutz von Werken der zweckfreien bildenden Kunst.</p>

<h3>Begründung</h3>
<p><strong>Zur Sonderbehandlung von Computersoftware, Datenbanken und Lichtbildwerken (zentrale Lehrrelevanz):</strong> Der BGH stellte fest, dass Computerprogramme, Datenbankwerke und Lichtbildwerke gemäß den EU-Richtlinien (Richtlinie 2009/24/EG für Computerprogramme, Richtlinie 96/9/EG für Datenbanken, Richtlinie 2006/116/EG für Lichtbildwerke) urheberrechtlich geschützt sind, wenn sie individuelle Werke in dem Sinne darstellen, dass sie das Ergebnis der eigenen geistigen Schöpfung ihres Urhebers sind. Für diese drei Werkkategorien dürfen keine anderen Kriterien als die der "eigenen geistigen Schöpfung" angewandt werden – insbesondere darf der Schutz nicht von einer besonderen Gestaltungshöhe abhängig gemacht werden. Für andere Werkarten sieht das Urheberrecht der EU keine derartige Einschränkung vor. Dennoch hat der EuGH einen einheitlichen Werkbegriff entwickelt, der auf dem Kriterium der "eigenen geistigen Schöpfung" beruht. Bei der ästhetischen Wirkung der Gestaltung ist zu berücksichtigen, dass diese einen Urheberrechtsschutz nur begründen kann, soweit sie nicht dem Gebrauchszweck geschuldet ist, sondern auf einer künstlerischen Leistung beruht. Bei Gebrauchsgegenständen ist der Spielraum für künstlerische Gestaltung regelmäßig eingeschränkt, was zu einem entsprechend engen Schutzbereich führt.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 2 Abs. 1 Nr. 4 UrhG</strong> – Werke der bildenden Kunst / angewandten Kunst</li>
  <li><strong>§ 2 Abs. 2 UrhG</strong> – Persönliche geistige Schöpfung</li>
  <li><strong>§ 32 UrhG</strong> – Angemessene Vergütung</li>
  <li><strong>§ 32a UrhG</strong> – Weitere Beteiligung des Urhebers</li>
  <li><strong>§ 36 UrhG a.F.</strong> – Angemessene Vergütung</li>
  <li><strong>§ 2 Abs. 1 Nr. 7 UrhG</strong> – Darstellungen technischer Art</li>
  <li><strong>Art. 1 Abs. 3 Richtlinie 2009/24/EG</strong> – Rechtsschutz Computerprogramme</li>
  <li><strong>Art. 3 Abs. 1 Richtlinie 96/9/EG</strong> – Datenbanken</li>
  <li><strong>Art. 6 Richtlinie 2006/116/EG</strong> – Schutzdauer/Lichtbildwerke</li>
</ul>`,
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-2', 'urhg-32', 'urhg-32a', 'urhg-36', 'urhg-69a'],
  },
  {
    id: 'bgh-reisevertragsrecht',
    court: 'Bundesgerichtshof (BGH)',
    date: '17.10.2000',
    caseNumber: 'X ZR 97/99',
    parties: 'Reisender (Kläger) gegen Reiseveranstalterin (Beklagte)',
    title: 'Reisevertragsrecht – Definition Willenserklärung',
    summary: 'Ein Reisender meldete Ersatzansprüche durch einen Anwalt an, legte aber nur eine beglaubigte Kopie statt der Originalvollmacht vor. Der BGH stellte fest, dass die Anmeldung keine Willenserklärung, sondern eine geschäftsähnliche Handlung ist, auf die § 174 BGB analog anwendbar ist.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Kläger buchte über ein Reisebüro eine Pauschalreise in die Türkei für sich und sechs weitere Personen. Am Zielort stellte sich heraus, dass das gebuchte Hotel aufgrund einer Überbuchung keine Zimmer zur Verfügung hatte. Die Reisenden wurden zunächst in einem Ersatzhotel untergebracht, was zu Mehrkosten von insgesamt 3.400 DM führte. Nach der Rückkehr meldete der Kläger durch seinen Rechtsanwalt Ersatzansprüche an (§ 651g Abs. 1 BGB – Monatsfrist). Dem anwaltlichen Schreiben war jedoch nur eine beglaubigte Kopie der Vollmacht, nicht das Original beigefügt. Die Reiseveranstalterin wies die Ansprüche am selben Tag unter Verweis auf die fehlende Originalvollmacht zurück (entsprechend § 174 BGB). Die Originalvollmacht wurde erst mit einem späteren Schreiben nachgereicht, das jedoch erst nach Ablauf der Monatsfrist des § 651g Abs. 1 BGB zuging.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Was ist eine Willenserklärung im Sinne des BGB und wie unterscheidet sie sich von geschäftsähnlichen Handlungen?</li>
  <li>Ist die Anmeldung von Gewährleistungsansprüchen nach § 651g BGB eine Willenserklärung oder eine geschäftsähnliche Handlung?</li>
  <li>Kann die Zurückweisung nach § 174 BGB analog auf geschäftsähnliche Handlungen angewandt werden?</li>
  <li>Bedarf es bei der Anmeldung von Reisemängelansprüchen der Vorlage der Originalvollmacht?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der BGH bestätigte die Klageabweisung. Die Anmeldung von Ansprüchen nach § 651g BGB ist keine Willenserklärung, sondern eine geschäftsähnliche Handlung. Auf geschäftsähnliche Handlungen ist § 174 BGB analog anzuwenden. Die Zurückweisung wegen fehlender Originalvollmacht war daher wirksam, und die erneute Anmeldung erfolgte außerhalb der Monatsfrist.</p>

<h3>Begründung</h3>
<p><strong>Definition Willenserklärung:</strong> Die Willenserklärung im Sinne des BGB ist die Äußerung eines Willens, der unmittelbar auf die Herbeiführung einer Rechtswirkung gerichtet ist; sie bringt einen Rechtsfolgewillen zum Ausdruck, das heißt einen Willen, der auf die Begründung, inhaltliche Änderung oder Beendigung eines privaten Rechtsverhältnisses abzielt. Die Anmeldung von Ersatzansprüchen im Reisevertragsrecht ist keine solche Willenserklärung, da sie nicht auf die Herbeiführung einer vom Willen abhängigen Rechtsfolge gerichtet ist – die Gewährleistungsansprüche treten kraft Gesetzes ein. Es handelt sich vielmehr um eine geschäftsähnliche Handlung, bei der jedoch eine vergleichbare Interessenlage besteht, die die analoge Anwendung von § 174 BGB rechtfertigt.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 174 BGB</strong> – Einseitiges Rechtsgeschäft eines Bevollmächtigten</li>
  <li><strong>§ 651g Abs. 1 BGB</strong> – Ausschlussfrist für Reisemängel</li>
  <li><strong>§ 651a ff. BGB</strong> – Reisevertragsrecht</li>
  <li><strong>§ 278 BGB</strong> – Verschuldenszurechnung</li>
  <li><strong>§ 130 BGB</strong> – Zugang von Willenserklärungen</li>
</ul>`,
    tags: ['vertragsrecht', 'willenserklaerung'],
    relatedParagraphs: ['bgb-174', 'bgb-651g', 'bgb-651a', 'bgb-278', 'bgb-130'],
  },
  {
    id: 'ag-meldorf-zugang-email',
    court: 'Amtsgericht Meldorf',
    date: '29.03.2011',
    caseNumber: '81 C 1601/10',
    parties: 'Reisender (Kläger) gegen Reisebüro-Inhaberin (Beklagte)',
    title: 'Zugang einer E-Mail – Reisebuchung',
    summary: 'Ein Kläger sandte abends eine E-Mail zur Verhinderung einer Doppelbuchung, die erst am nächsten Morgen gelesen wurde – nach erfolgter Buchung. Das AG Meldorf entschied, dass eine außerhalb der Geschäftszeiten gesendete E-Mail erst mit Beginn der Geschäftszeiten als zugegangen gilt, aber nicht sofort zu Beginn.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Kläger beauftragte die Beklagte (Inhaberin eines Reisebüros) eine bestimmte Reise zu buchen, sobald der gewünschte Preis verfügbar war. Am Abend des 29.09.2010 fand der Kläger den gewünschten Preis im Internet und buchte die Reise selbst (wobei er Vor- und Nachnamen vertauschte). Da er die Beklagte telefonisch nicht mehr erreichen konnte, sandte er ihr um 20:38 Uhr eine E-Mail mit der Mitteilung, dass er selbst gebucht habe und die Beklagte keine Buchung mehr vornehmen solle. Am nächsten Morgen betrat die Beklagte ihr Reisebüro vor 9 Uhr (dem üblichen Geschäftsbeginn), stellte gegen 8:10 Uhr fest, dass der Reisepreis verfügbar war, und buchte die Reise sogleich. Erst danach las sie die E-Mail des Klägers. Die Stornierung einer der Doppelbuchungen kostete 881 EUR. Der Kläger verlangt Ersatz der Stornierungskosten.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Wann geht eine E-Mail, die außerhalb der Geschäftszeiten gesendet wird, dem Empfänger im Rechtssinne zu (§ 130 BGB)?</li>
  <li>Muss ein Unternehmer zu Beginn der Geschäftszeiten sofort seine E-Mails prüfen?</li>
  <li>Wer trägt das Risiko, dass eine Willenserklärung (Kündigung per E-Mail) rechtzeitig zugeht?</li>
</ul>

<h3>Entscheidung</h3>
<p>Die Klage wurde abgewiesen. Die Beklagte musste die E-Mail des Klägers vor der Buchung nicht zur Kenntnis genommen haben. Die Kündigung (E-Mail) ging der Beklagten erst nach der Buchung zu. Der Kläger trägt das Risiko des rechtzeitigen Zugangs seiner Willenserklärung.</p>

<h3>Begründung</h3>
<p>Eine unter Abwesenden abgegebene Willenserklärung geht zu, wenn sie in den Bereich des Empfängers gelangt ist und nach der Verkehrsanschauung eine Kenntnisnahme erwartet werden kann. Bei E-Mails, die außerhalb der Geschäftszeiten gesendet werden, ist eine Kenntnisnahme erst mit Beginn der Geschäftszeiten des nächsten Geschäftstages zu erwarten – aber nicht sofort zu Beginn. Es würde die Berufsfreiheit unzumutbar einschränken, wenn ein Unternehmer seinen Arbeitstag immer mit der Durchsicht eingegangener Nachrichten beginnen müsste. Der Absender einer Willenserklärung trägt stets das Risiko, den Zugang seiner Erklärung nicht rechtzeitig bewirken zu können. Der Kläger hätte bei Wunsch nach Ausschluss einer Doppelbuchung dies mit der Beklagten vereinbaren müssen.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 130 BGB</strong> – Wirksamwerden der Willenserklärung gegenüber Abwesenden</li>
  <li><strong>§ 649 BGB</strong> – Kündigungsrecht des Bestellers beim Werkvertrag</li>
  <li><strong>§ 675 Abs. 1 BGB</strong> – Geschäftsbesorgungsvertrag</li>
  <li><strong>§ 677 BGB</strong> – Geschäftsführung ohne Auftrag</li>
  <li><strong>§ 678 BGB</strong> – Geschäftsführung gegen den Willen</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-130', 'bgb-649', 'bgb-675', 'bgb-677', 'bgb-678'],
  },
  {
    id: 'eugh-sas-institute',
    court: 'Gerichtshof der Europäischen Union (EuGH)',
    date: '02.05.2012',
    caseNumber: 'C-406/10',
    parties: 'SAS Institute Inc. (Klägerin) gegen World Programming Ltd. (Beklagte)',
    title: 'SAS Institute – Rechtlicher Schutz von Computerprogrammen',
    summary: 'WPL bildete die Funktionalität, Programmiersprache und Datenformate des SAS-Systems nach, ohne den Quellcode zu kopieren. Der EuGH entschied, dass weder Funktionalität noch Programmiersprache noch Datenformate als "Ausdrucksform" eines Computerprogramms urheberrechtlich geschützt sind – nur der konkrete Quell- und Objektcode ist geschützt.',
    fullText: `<h3>Sachverhalt</h3>
<p>SAS Institute entwickelte das "SAS System", eine integrierte Softwarelösung für Datenverarbeitung und statistische Analyse, die in der proprietären Programmiersprache "SAS" geschrieben und bedient wird. World Programming Ltd. (WPL) entwickelte ein eigenes, konkurrierendes Programm ("World Programming System"), das die gleiche Programmiersprache und Datenformate wie das SAS System verwenden konnte, sodass SAS-Nutzer ihre bestehenden Skripte und Daten auch mit WPL verwenden konnten. WPL hatte dabei nicht den Quellcode von SAS kopiert, sondern die Funktionalität, Programmiersprache und Datenformate unabhängig nachgebildet, unter anderem durch Studium des SAS-Handbuchs und Nutzung einer Lernversion des SAS-Systems.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Sind die Funktionalität eines Computerprogramms, seine Programmiersprache und das Format seiner Datendateien als "Ausdrucksform" des Programms nach Art. 1 Abs. 2 der Richtlinie 91/250/EWG geschützt?</li>
  <li>Verletzt ein Lizenznehmer, der das Funktionieren eines Programms beobachtet, untersucht und testet, um die zugrundeliegenden Ideen zu ermitteln (Art. 5 Abs. 3 RL 91/250), das Urheberrecht?</li>
  <li>Kann die Vervielfältigung von Elementen aus dem Benutzerhandbuch eines Computerprogramms eine Urheberrechtsverletzung nach der Richtlinie 2001/29/EG darstellen?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der EuGH entschied:</p>
<ul>
  <li>Weder die Funktionalität eines Computerprogramms noch die Programmiersprache noch das Format der Datendateien stellen eine "Ausdrucksform" im Sinne von Art. 1 Abs. 2 der Richtlinie 91/250 dar und sind daher nicht urheberrechtlich als Computerprogramm geschützt.</li>
  <li>Ein Lizenznehmer ist berechtigt, das Funktionieren des Programms zu beobachten, zu untersuchen und zu testen, um die zugrundeliegenden Ideen und Grundsätze zu ermitteln, sofern er dabei keine über die Lizenzbedingungen hinausgehenden Handlungen vornimmt.</li>
  <li>Die Vervielfältigung von Teilen des Benutzerhandbuchs kann eine Urheberrechtsverletzung darstellen, wenn die vervielfältigten Elemente die eigene geistige Schöpfung des Urhebers zum Ausdruck bringen.</li>
</ul>

<h3>Begründung</h3>
<p>Ideen und Grundsätze, die einem Computerprogramm zugrunde liegen, sind nicht urheberrechtlich geschützt – nur deren konkrete Ausdrucksform (Quellcode, Objektcode). Würde man auch die Funktionalität schützen, würde man Ideen monopolisieren und den technischen Fortschritt behindern. Art. 5 Abs. 3 der Richtlinie 91/250 erlaubt es dem berechtigten Benutzer ausdrücklich, das Funktionieren des Programms zu beobachten, zu untersuchen und zu testen. Was das Benutzerhandbuch betrifft, kann dieses als Sprachwerk nach der Richtlinie 2001/29 geschützt sein, wobei die Schutzfähigkeit der einzelnen Elemente zu prüfen ist.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>Art. 1 Abs. 2 Richtlinie 91/250/EWG</strong> – Schutzgegenstand: Ausdrucksform</li>
  <li><strong>Art. 5 Abs. 3 Richtlinie 91/250/EWG</strong> – Beobachten, Untersuchen, Testen</li>
  <li><strong>Art. 2 Buchst. a Richtlinie 2001/29/EG</strong> – Vervielfältigungsrecht</li>
  <li><strong>§ 69a UrhG</strong> – Gegenstand des Schutzes für Computerprogramme</li>
  <li><strong>§ 69c UrhG</strong> – Zustimmungsbedürftige Handlungen</li>
</ul>`,
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69a', 'urhg-69c'],
  },
  {
    id: 'eugh-gui-bezpecnostni',
    court: 'Gerichtshof der Europäischen Union (EuGH)',
    date: '22.12.2010',
    caseNumber: 'C-393/09',
    parties: 'Bezpecnostni softwarova asociace (Kläger) gegen Ministerstvo kultury (Tschechische Republik)',
    title: 'Bildschirmoberfläche / GUI – Bezpecnostni',
    summary: 'Ein Software-Schutzverband klagte auf kollektive Verwaltung von Urheberrechten an grafischen Benutzeroberflächen (GUI). Der EuGH entschied, dass eine GUI keine "Ausdrucksform" eines Computerprogramms ist, aber als eigenständiges Werk geschützt sein kann, wenn sie eine eigene geistige Schöpfung darstellt.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Bezpecnostni softwarova asociace (BSA), ein Verband zum Schutz von Software, klagte gegen das tschechische Kulturministerium, das einen Antrag auf kollektive Verwaltung von Urheberrechten an grafischen Benutzeroberflächen (GUI) von Computerprogrammen abgelehnt hatte. Die BSA machte geltend, dass die grafische Benutzeroberfläche (GUI) eines Computerprogramms als "Ausdrucksform" des Programms nach der Richtlinie 91/250/EWG geschützt sei. Hilfsweise argumentierte sie, dass GUIs als eigenständige Werke nach der Richtlinie 2001/29/EG Schutz genießen könnten.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Ist die grafische Benutzeroberfläche (GUI) eines Computerprogramms eine "Ausdrucksform" im Sinne von Art. 1 Abs. 2 der Richtlinie 91/250/EWG?</li>
  <li>Kann eine GUI als eigenständiges Werk nach der Richtlinie 2001/29/EG urheberrechtlich geschützt sein?</li>
  <li>Stellt die Fernsehausstrahlung einer GUI eine öffentliche Wiedergabe im Sinne von Art. 3 Abs. 1 der Richtlinie 2001/29/EG dar?</li>
</ul>

<h3>Entscheidung</h3>
<p>Der EuGH entschied:</p>
<ul>
  <li>Die grafische Benutzeroberfläche (GUI) ist <strong>keine</strong> "Ausdrucksform" eines Computerprogramms im Sinne von Art. 1 Abs. 2 der Richtlinie 91/250. Die GUI ermöglicht keine Vervielfältigung des Computerprogramms selbst, sondern ist lediglich eine Schnittstelle (interface).</li>
  <li>Eine GUI <strong>kann</strong> jedoch als eigenständiges Werk nach der Richtlinie 2001/29/EG urheberrechtlich geschützt sein, wenn sie eine eigene geistige Schöpfung ihres Urhebers darstellt.</li>
  <li>Die Fernsehausstrahlung einer GUI stellt <strong>keine</strong> öffentliche Wiedergabe im Sinne von Art. 3 Abs. 1 der Richtlinie 2001/29/EG dar, da die Zuschauer die GUI nicht interaktiv nutzen können.</li>
</ul>

<h3>Begründung</h3>
<p>Die Richtlinie 91/250 schützt nur die Ausdrucksformen eines Computerprogramms, d.h. den Quell- und Objektcode, nicht aber die zugrundeliegenden Ideen und Grundsätze. Die GUI ist eine Schnittstelle zwischen Benutzer und Programm, nicht eine Form, in der das Programm selbst ausgedrückt wird. Die Vervielfältigung der GUI führt nicht zur Vervielfältigung des Computerprogramms. Als eigenständiges Werk kommt ein Schutz nach der Richtlinie 2001/29 in Betracht, wenn die GUI die eigene geistige Schöpfung des Urhebers widerspiegelt – dies muss das nationale Gericht prüfen.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>Art. 1 Abs. 2 Richtlinie 91/250/EWG</strong> – Schutzgegenstand Computerprogramme</li>
  <li><strong>Art. 2 Buchst. a Richtlinie 2001/29/EG</strong> – Vervielfältigungsrecht</li>
  <li><strong>Art. 3 Abs. 1 Richtlinie 2001/29/EG</strong> – Recht der öffentlichen Wiedergabe</li>
  <li><strong>§ 69a UrhG</strong> – Gegenstand des Schutzes</li>
</ul>`,
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-69a'],
  },
  {
    id: 'olg-hamburg-uebertragung-software',
    court: 'Hanseatisches Oberlandesgericht Hamburg (OLG Hamburg)',
    date: '30.04.2013',
    caseNumber: '5 W 35/13',
    parties: 'Verbraucherzentrale (Antragstellerin) gegen Softwarehersteller (Antragsgegner)',
    title: 'Übertragung Software – Erschöpfung und AGB',
    summary: 'Ein Softwarehersteller verbot in seinen AGB die Weitergabe von Softwarelizenzen ohne Zustimmung. Das OLG Hamburg erklärte diese Klauseln für unwirksam nach § 307 BGB, da sie dem Erschöpfungsgrundsatz (§ 69c Nr. 3 S. 2 UrhG) und der EuGH-Entscheidung "UsedSoft/Oracle" widersprechen.',
    fullText: `<h3>Sachverhalt</h3>
<p>Ein Softwarehersteller verwendete in seinen AGB Klauseln, die die Weitergabe und Weiterveräußerung von Software einschränkten. Insbesondere enthielten die AGB ein Verbot der Übertragung der Softwarelizenz ohne Zustimmung des Herstellers. Die Verbraucherzentrale machte geltend, diese Klauseln seien nach § 307 BGB unwirksam, da sie den Erschöpfungsgrundsatz (§ 69c Nr. 3 S. 2 UrhG) aushebeln.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Sind AGB-Klauseln, die die Weiterveräußerung von Software verbieten oder von einer Zustimmung abhängig machen, wirksam?</li>
  <li>Verstößt ein vertragliches Weitergabeverbot gegen den Erschöpfungsgrundsatz des § 69c Nr. 3 S. 2 UrhG?</li>
  <li>Wie wirkt sich die EuGH-Entscheidung "UsedSoft/Oracle" (C-128/11) auf AGB-Klauseln zur Softwareübertragung aus?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das OLG Hamburg erklärte die AGB-Klauseln, die die Weiterveräußerung von Software einschränkten, für unwirksam nach § 307 BGB.</p>

<h3>Begründung</h3>
<p>Weiterveräußerungsverbote in AGB verstoßen gegen § 307 BGB, da sie dem Erschöpfungsgrundsatz des § 69c Nr. 3 S. 2 UrhG widersprechen. Nach der EuGH-Entscheidung "UsedSoft/Oracle" (C-128/11) tritt die Erschöpfung des Verbreitungsrechts auch beim Online-Erwerb von Software ein, wenn der Rechtsinhaber gegen Zahlung eines Entgelts ein Recht zur zeitlich unbegrenzten Nutzung eingeräumt hat. Eine AGB-Klausel, die dieses zwingende Recht des Erwerbers einschränkt, stellt eine unangemessene Benachteiligung dar.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 69c Nr. 3 S. 2 UrhG</strong> – Erschöpfung des Verbreitungsrechts bei Software</li>
  <li><strong>§ 307 BGB</strong> – Inhaltskontrolle von AGB</li>
  <li><strong>§§ 3, 4 Nr. 11 UWG</strong> – Unlautere geschäftliche Handlungen</li>
  <li><strong>§ 8 UWG</strong> – Beseitigung und Unterlassung</li>
</ul>`,
    tags: ['computersoftware', 'agb', 'vertragsrecht'],
    relatedParagraphs: ['urhg-69c', 'bgb-307', 'uwg-3', 'uwg-4', 'uwg-8'],
  },
  {
    id: 'lg-berlin-onlinespiele',
    court: 'Landgericht Berlin',
    date: '21.01.2014',
    caseNumber: '15 O 56/13',
    parties: 'Verbraucherverband (Kläger) gegen Onlinespiel-Betreiber (Beklagter)',
    title: 'Onlinespiele – Erschöpfung bei Online-Games',
    summary: 'Ein Verbraucherverband griff ein AGB-Weitergabeverbot für Online-Spieleaccounts an. Das LG Berlin entschied, dass der Erschöpfungsgrundsatz auf Online-Spiele mit ständiger Serveranbindung nicht anwendbar ist, da die Leistung über eine bloße Softwareüberlassung hinausgeht.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Beklagte betrieb ein Online-Multiplayer-Spiel, das eine ständige Internetverbindung und laufende Serverleistungen erforderte. In seinen AGB verbot der Beklagte die Weitergabe der Spieleaccounts an Dritte. Ein Verbraucherverband griff diese Klausel an und argumentierte, dass nach dem Erschöpfungsgrundsatz (EuGH "UsedSoft/Oracle") auch Online-Spielelizenzen frei weiterveräußerbar sein müssten.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Gilt der Erschöpfungsgrundsatz (§ 69c Nr. 3 S. 2 UrhG) auch für Online-Spiele, die ständige Serverleistungen erfordern?</li>
  <li>Handelt es sich bei Online-Spielen mit Serveranbindung um reine Softwarelizenzen oder um Dienst-/Mietverträge?</li>
  <li>Ist ein AGB-Weitergabeverbot bei Online-Spielen nach § 307 BGB unwirksam?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das LG Berlin entschied, dass der Erschöpfungsgrundsatz auf Online-Spiele mit ständiger Serveranbindung <strong>nicht</strong> anwendbar ist. Das Weitergabeverbot in den AGB ist wirksam.</p>

<h3>Begründung</h3>
<p>Anders als bei der reinen Softwareüberlassung (wie in UsedSoft/Oracle) geht die Leistung des Anbieters bei Online-Spielen über die bloße Bereitstellung einer Programmkopie hinaus. Das Online-Spiel erfordert ständige Serverleistungen (Hosting, Wartung, Updates, Spielwelt-Management), die dienst- und mietvertragliche Elemente enthalten. Der Erschöpfungsgrundsatz, der auf das Verbreitungsrecht (körperliche Verwertung) beschränkt ist, erfasst nicht die laufende Dienstleistungskomponente. Das Weitergabeverbot ist daher nicht unangemessen und verstößt nicht gegen § 307 BGB.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 69c Nr. 3 S. 2 UrhG</strong> – Erschöpfung des Verbreitungsrechts</li>
  <li><strong>§§ 307 ff. BGB</strong> – AGB-Kontrolle</li>
</ul>`,
    tags: ['computersoftware', 'vertragsrecht', 'agb'],
    relatedParagraphs: ['urhg-69c', 'bgb-307'],
  },
  {
    id: 'lg-hamburg-weitergabe-software',
    court: 'Landgericht Hamburg',
    date: '25.10.2013',
    caseNumber: '315 O 449/12',
    parties: 'Verbraucherverband (Kläger) gegen Softwarehersteller (Beklagter)',
    title: 'Weitergabe von Software – AGB und Erschöpfung',
    summary: 'Ein Softwarehersteller machte die Weitergabe von Software in seinen AGB von seiner Zustimmung abhängig und knüpfte die Verweigerung an "berechtigte Interessen". Das LG Hamburg erklärte beide Klauseln für unwirksam: Sie verstoßen gegen den Erschöpfungsgrundsatz und das Transparenzgebot.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der beklagte Softwarehersteller verwendete in seinen AGB zwei Klauseln zur Einschränkung der Softwareweitergabe: (1) eine Klausel, die die Weitergabe der Software an Dritte von der vorherigen Zustimmung des Herstellers abhängig machte, und (2) eine Klausel, die die Verweigerung der Zustimmung an "berechtigte Interessen" des Herstellers knüpfte. Ein Verbraucherverband klagte auf Unterlassung der Verwendung dieser Klauseln.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Ist eine AGB-Klausel wirksam, die die Weitergabe von Software an die Zustimmung des Herstellers knüpft?</li>
  <li>Ist eine Klausel wirksam, die die Verweigerung der Zustimmung an "berechtigte Interessen" knüpft?</li>
  <li>Wie bestimmt/unbestimmt darf eine AGB-Klausel zur Einschränkung der Softwareweitergabe sein?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das LG Hamburg erklärte beide AGB-Klauseln für unwirksam nach § 307 Abs. 1 BGB. Beide Klauseln verstoßen gegen den Erschöpfungsgrundsatz.</p>

<h3>Begründung</h3>
<p>Die Zustimmungsklausel verstößt gegen § 307 Abs. 1 BGB, da sie mit dem Erschöpfungsgrundsatz (§ 69c Nr. 3 S. 2 UrhG) unvereinbar ist, der dem rechtmäßigen Erwerber das Recht gibt, seine Softwarekopie frei weiterzuveräußern. Die Klausel mit den "berechtigten Interessen" ist zusätzlich wegen Unbestimmtheit unwirksam (§ 307 Abs. 1 S. 2 BGB – Transparenzgebot), da für den Verbraucher nicht erkennbar ist, unter welchen Umständen die Zustimmung verweigert werden kann. Die Klauseln weichen von wesentlichen Grundgedanken der gesetzlichen Regelung ab (§ 307 Abs. 2 Nr. 1 BGB).</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 69c Nr. 3 S. 2 UrhG</strong> – Erschöpfung des Verbreitungsrechts</li>
  <li><strong>§ 307 Abs. 1 BGB</strong> – Inhaltskontrolle (unangemessene Benachteiligung)</li>
  <li><strong>§ 307 Abs. 1 S. 2 BGB</strong> – Transparenzgebot</li>
  <li><strong>§ 307 Abs. 2 Nr. 1 BGB</strong> – Abweichung von wesentlichen Grundgedanken</li>
  <li><strong>§ 4 Nr. 11 UWG a.F.</strong> – Rechtsbruch</li>
</ul>`,
    tags: ['computersoftware', 'agb', 'vertragsrecht'],
    relatedParagraphs: ['urhg-69c', 'bgb-307', 'uwg-4'],
  },
  {
    id: 'olg-hamburg-urheberrechtsschutz-websites',
    court: 'Hanseatisches Oberlandesgericht Hamburg (OLG Hamburg)',
    date: '29.02.2012',
    caseNumber: '5 U 10/10',
    parties: 'Website-Ersteller (Kläger/Berufungskläger) gegen Auftraggeber (Beklagter)',
    title: 'Urheberrechtsschutz Websites',
    summary: 'Ein Website-Ersteller machte Urheberrechte an Quellcode, Design und Inhalten einer Website geltend. Das OLG Hamburg wies die Klage ab: Die bloße Konfiguration eines Standard-CMS (Typo3) ist kein schutzfähiges Computerprogramm, Keywords und Adressen sind keine Sprachwerke, und das Design erreichte nicht die erforderliche Schöpfungshöhe.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der Kläger hatte für den Beklagten eine Website erstellt und machte Urheberrechte an verschiedenen Elementen der Website geltend: dem Quellcode, dem Design/Layout und dem Inhalt (Keywords, Adresslisten etc.). Er argumentierte, die Website sei als Computerprogramm (§ 69a UrhG), als Sprachwerk, als Werk der angewandten Kunst (§ 2 Abs. 1 Nr. 4 UrhG), als Multimediawerk oder als Darstellung technischer Art (§ 2 Abs. 1 Nr. 7 UrhG) geschützt. Der Beklagte nutzte die Website weiter, ohne dem Kläger eine weitere Vergütung zu zahlen.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Genießt der Quellcode einer Website Schutz als Computerprogramm nach § 69a UrhG?</li>
  <li>Ist das Design/Layout einer Website als Werk der angewandten Kunst (§ 2 Abs. 1 Nr. 4 UrhG) oder als Multimediawerk geschützt?</li>
  <li>Können Website-Inhalte (Keywords, Adresslisten) als Sprachwerk geschützt sein?</li>
  <li>Ist eine Website als Darstellung technischer Art (§ 2 Abs. 1 Nr. 7 UrhG) geschützt?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das OLG Hamburg wies die Berufung des Klägers zurück. Keiner der geltend gemachten Schutzgründe griff:</p>
<ul>
  <li>Der Quellcode wurde nicht als schutzfähiges Computerprogramm anerkannt – die bloße Nutzung eines CMS (Typo3) reicht nicht aus, um die individuelle Programmierleistung zu begründen.</li>
  <li>Die Website-Inhalte (Keywords, Adressen) sind keine schutzfähigen Sprachwerke.</li>
  <li>Das Website-Design erreicht nicht die erforderliche Schöpfungshöhe für ein Werk der angewandten Kunst.</li>
  <li>Die Website wurde auch nicht als Darstellung technischer Art oder Multimediawerk anerkannt.</li>
</ul>

<h3>Begründung</h3>
<p>Ein Computerprogramm nach § 69a UrhG setzt eine individuelle geistige Schöpfung voraus, die sich in der Programmierung (Quellcode/Objektcode) widerspiegelt. Die bloße Konfiguration eines Standard-CMS wie Typo3 stellt keine solche individuelle Programmierleistung dar. Für den Schutz als Sprachwerk müssen die Textelemente eine hinreichende Schöpfungshöhe aufweisen – bloße Keywords und Adressdaten genügen nicht. Ein Werk der angewandten Kunst erfordert eine künstlerische Gestaltung, die über das rein Handwerkliche hinausgeht. Der Kläger konnte die Schutzfähigkeit seines Website-Designs nicht hinreichend substantiieren.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 2 UrhG</strong> – Geschützte Werke</li>
  <li><strong>§ 2 Abs. 1 Nr. 4 UrhG</strong> – Werke der bildenden/angewandten Kunst</li>
  <li><strong>§ 2 Abs. 1 Nr. 7 UrhG</strong> – Darstellungen technischer Art</li>
  <li><strong>§ 69a UrhG</strong> – Gegenstand des Schutzes für Computerprogramme</li>
  <li><strong>§ 19a UrhG</strong> – Recht der öffentlichen Zugänglichmachung</li>
</ul>`,
    tags: ['urheberrecht', 'computersoftware'],
    relatedParagraphs: ['urhg-2', 'urhg-69a', 'urhg-19a'],
  },
  {
    id: 'olg-duesseldorf-generatoren',
    court: 'Oberlandesgericht Düsseldorf',
    date: '19.05.2016',
    caseNumber: 'I-16 U 72/15',
    parties: 'Käufer/Gewerbetreibender (Kläger) gegen Online-Shop-Betreiber (Beklagter)',
    title: 'Generatoren-Preisfehler – Verträge im Internet',
    summary: 'Ein Online-Shop bot Stromaggregate durch einen Eingabefehler für 24 EUR statt 3.300 EUR an. Das OLG Düsseldorf entschied, dass zwar ein Vertrag zustande kam, die Geltendmachung des offensichtlichen Preisfehlers aber eine unzulässige Rechtsausübung nach § 242 BGB (Treu und Glauben) darstellt.',
    fullText: `<h3>Sachverhalt</h3>
<p>Der beklagte Online-Shop-Betreiber bot aufgrund eines Eingabefehlers Stromaggregate (Generatoren) zum Preis von 24 EUR pro Stück an, obwohl der tatsächliche Preis ca. 3.300 EUR betrug. Der Kläger, ein gewerblicher Käufer, bestellte mehrere Geräte zum Fehlerpreis. Er erhielt eine automatische "Auftragsbestätigung" per E-Mail. Der Beklagte bemerkte den Fehler und "stornierte" die Bestellung per E-Mail. Der Kläger bestand auf Vertragserfüllung und klagte auf Lieferung.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Stellt die Warenpräsentation im Online-Shop ein Angebot oder eine invitatio ad offerendum dar?</li>
  <li>Ist eine automatische "Auftragsbestätigung" eine Annahmeerklärung?</li>
  <li>Kann eine "Stornierung" als Anfechtungserklärung (§ 143 BGB) ausgelegt werden?</li>
  <li>Liegt ein Erklärungsirrtum (§ 119 Abs. 1 BGB) oder ein Übermittlungsirrtum (§ 120 BGB) vor?</li>
  <li>Kann die Geltendmachung eines offensichtlichen Preisfehlers unzulässige Rechtsausübung (§ 242 BGB) darstellen?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das OLG Düsseldorf entschied:</p>
<ul>
  <li>Ein Vertrag kam zustande (Auftragsbestätigung = Annahmeerklärung).</li>
  <li>Die "Stornierung" per E-Mail konnte als Anfechtungserklärung (§ 143 BGB) ausgelegt werden.</li>
  <li>Allerdings konnte ein Erklärungsirrtum (§ 119 Abs. 1 BGB) auf der Grundlage der festgestellten Tatsachen nicht nachgewiesen werden.</li>
  <li><strong>Aber:</strong> Die Vertragsdurchführung durch den Kläger stellte eine unzulässige Rechtsausübung (§ 242 BGB) dar, da der Kläger den offensichtlichen Preisfehler wissentlich ausnutzte.</li>
</ul>

<h3>Begründung</h3>
<p>Die Warenpräsentation im Online-Shop ist eine invitatio ad offerendum. Die Bestellung des Kunden ist das Angebot (§ 145 BGB). Die automatische "Auftragsbestätigung" ist im Einzelfall als Annahme auszulegen. Zum Irrtum: Ein Irrtum bei der Eingabe des Preises kann einen Erklärungsirrtum begründen, der zur Anfechtung berechtigt. Entscheidend war hier jedoch § 242 BGB: Wer erkennt oder erkennen muss, dass der Preis offensichtlich fehlerhaft ist (24 EUR statt ca. 3.300 EUR – weniger als 1% des Marktwertes), handelt treuwidrig, wenn er auf Vertragserfüllung besteht. Die Berufung auf den Vertrag stellt eine unzulässige Rechtsausübung dar.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 119 Abs. 1 BGB</strong> – Anfechtung wegen Irrtums</li>
  <li><strong>§ 120 BGB</strong> – Anfechtung wegen falscher Übermittlung</li>
  <li><strong>§ 133 BGB</strong> – Auslegung einer Willenserklärung</li>
  <li><strong>§ 142 BGB</strong> – Wirkung der Anfechtung</li>
  <li><strong>§ 143 BGB</strong> – Anfechtungserklärung</li>
  <li><strong>§ 145 BGB</strong> – Bindung an den Antrag</li>
  <li><strong>§ 157 BGB</strong> – Auslegung von Verträgen</li>
  <li><strong>§ 242 BGB</strong> – Treu und Glauben</li>
  <li><strong>§ 305c BGB</strong> – Überraschende Klauseln</li>
  <li><strong>§ 312i BGB</strong> – Allgemeine Pflichten im elektronischen Geschäftsverkehr</li>
  <li><strong>§ 433 BGB</strong> – Kaufvertrag</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'willenserklaerung', 'vertragsrecht'],
    relatedParagraphs: ['bgb-119', 'bgb-120', 'bgb-133', 'bgb-142', 'bgb-143', 'bgb-145', 'bgb-157', 'bgb-242', 'bgb-305c', 'bgb-312i', 'bgb-433'],
  },
  {
    id: 'olg-koeln-amazon-agb',
    court: 'Oberlandesgericht Köln',
    date: '26.02.2016',
    caseNumber: '6 U 90/15',
    parties: 'Verbraucherzentrale NRW e.V. (Kläger) gegen Amazon EU S.à r.l. / B-Group (Beklagte, Sitz in Luxemburg)',
    title: 'Amazon/B-Group AGB – Kontenschließung',
    summary: 'Amazon behielt sich in den AGB vor, Kundenkonten zu schließen und den Zugang zu bereits erworbenen digitalen Inhalten (eBooks, MP3) zu sperren. Das OLG Köln erklärte diese Klausel für unwirksam: Nach vollständiger Bezahlung hat der Verbraucher einen Anspruch auf dauerhaften Zugang. Deutsches Verbraucherschutzrecht greift trotz luxemburgischer Rechtswahl.',
    fullText: `<h3>Sachverhalt</h3>
<p>Die Beklagte, eine in Luxemburg ansässige Tochtergesellschaft von Amazon, betrieb einen Online-Marktplatz, über den deutsche Verbraucher digitale Inhalte (eBooks, MP3-Dateien) erwerben konnten. In ihren AGB behielt sich die Beklagte vor, Kundenkonten jederzeit zu schließen und den Zugang zu bereits erworbenen digitalen Inhalten zu sperren. Die Verbraucherzentrale klagte auf Unterlassung der Verwendung dieser AGB-Klauseln.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Ist eine AGB-Klausel wirksam, die dem Anbieter das Recht einräumt, Kundenkonten zu schließen und den Zugang zu bereits gekauften digitalen Inhalten zu sperren?</li>
  <li>Welches Recht ist auf Verträge zwischen einem luxemburgischen Unternehmen und deutschen Verbrauchern anwendbar?</li>
  <li>Kann eine Rechtswahlklausel (luxemburgisches Recht) deutschen Verbrauchern den Schutz des BGB entziehen?</li>
  <li>Verstößt die Klausel gegen das Transparenzgebot (§ 307 Abs. 1 S. 2 BGB)?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das OLG Köln erklärte die AGB-Klausel zur Kontenschließung für unwirksam nach § 307 Abs. 1 S. 1 BGB. Deutsches Recht ist anwendbar trotz der Rechtswahlklausel zugunsten luxemburgischen Rechts.</p>

<h3>Begründung</h3>
<p>Die Klausel ist unwirksam, weil sie der Beklagten ermöglicht, dem Verbraucher den Zugang zu bereits erworbenen digitalen Inhalten (eBooks, MP3) zu entziehen. Dies stellt eine unangemessene Benachteiligung dar, da der Verbraucher nach vollständiger Bezahlung einen berechtigten Anspruch auf dauerhaften Zugang hat. Die Klausel verstößt zudem gegen das Transparenzgebot. Zum anwendbaren Recht: Gemäß Art. 6 Rom-I-Verordnung darf eine Rechtswahl deutschen Verbrauchern nicht den Schutz der zwingenden Verbraucherschutzvorschriften des deutschen Rechts entziehen ("Rosinentheorie"). Da die Beklagte ihre Tätigkeit auf den deutschen Markt ausrichtet, greift § 307 BGB als zwingendes Verbraucherschutzrecht.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 307 Abs. 1 S. 1 BGB</strong> – Unangemessene Benachteiligung</li>
  <li><strong>§ 307 Abs. 1 S. 2 BGB</strong> – Transparenzgebot</li>
  <li><strong>§ 307 Abs. 2 Nr. 1 BGB</strong> – Abweichung von wesentlichen Grundgedanken</li>
  <li><strong>Art. 6 Rom-I-VO</strong> – Verbraucherverträge</li>
  <li><strong>Richtlinie 93/13/EWG</strong> – Missbräuchliche Klauseln</li>
  <li><strong>§§ 1, 2 UKlaG</strong> – Unterlassungsklagengesetz</li>
  <li><strong>§ 4a UKlaG</strong> – Qualifizierte Einrichtungen</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'agb', 'vertragsrecht'],
    relatedParagraphs: ['bgb-307'],
  },
  {
    id: 'olg-muenchen-dash-button',
    court: 'Oberlandesgericht München',
    date: '10.01.2019',
    caseNumber: '29 U 1091/18',
    parties: 'Verbraucherzentrale NRW e.V. (Kläger) gegen Amazon EU S.à r.l. (Beklagte, Sitz in Luxemburg)',
    title: 'Amazon Dash Button – Elektronischer Geschäftsverkehr',
    summary: 'Amazons "Dash Button" ermöglichte Nachbestellungen per Knopfdruck ohne Anzeige von Preis oder Produkteigenschaften bei Bestellung. Das OLG München entschied, dass der Button gegen § 312j Abs. 2 und 3 BGB (Button-Lösung, Informationspflichten) verstößt und die zugehörigen AGB intransparent und unwirksam sind.',
    fullText: `<h3>Sachverhalt</h3>
<p>Amazon vertrieb den "Dash Button", ein kleines physisches Gerät, mit dem Verbraucher per Knopfdruck bestimmte Haushaltswaren nachbestellen konnten. Bei der Einrichtung wählte der Verbraucher ein Produkt aus, erhielt aber bei der tatsächlichen Bestellung per Knopfdruck keine Information über den aktuellen Preis, das genaue Produkt (das sich ändern konnte) oder die wesentlichen Produkteigenschaften. Der Button war nicht mit "zahlungspflichtig bestellen" oder einer vergleichbaren Formulierung beschriftet. Die AGB erlaubten Amazon, das bestellte Produkt und den Preis zu ändern und ggf. ein Ersatzprodukt zu liefern.</p>

<h3>Rechtliche Fragen</h3>
<ul>
  <li>Verstößt der Amazon Dash Button gegen § 312j Abs. 3 BGB (Button-Lösung), wonach die Bestellschaltfläche mit "zahlungspflichtig bestellen" o.ä. beschriftet sein muss?</li>
  <li>Verstößt der Dash Button gegen § 312j Abs. 2 BGB, wonach dem Verbraucher unmittelbar vor der Bestellung die wesentlichen Informationen (Preis, Produkt, Eigenschaften) zur Verfügung gestellt werden müssen?</li>
  <li>Sind AGB-Klauseln wirksam, die Amazon das Recht einräumen, Preis und Produkt nach Einrichtung des Buttons zu ändern?</li>
  <li>Welches Recht ist anwendbar bei einem luxemburgischen Unternehmen?</li>
</ul>

<h3>Entscheidung</h3>
<p>Das OLG München entschied, dass der Amazon Dash Button gegen § 312j Abs. 3 BGB und § 312j Abs. 2 BGB verstößt. Die zugehörigen AGB-Klauseln zur Preis- und Produktänderung sind intransparent und unwirksam (§ 307 Abs. 1 S. 2 BGB). Deutsches Recht ist anwendbar trotz luxemburgischer Rechtswahl.</p>

<h3>Begründung</h3>
<p><strong>Zu § 312j Abs. 3 BGB (Button-Lösung):</strong> Die Bestellsituation im elektronischen Geschäftsverkehr mit Verbrauchern erfordert, dass der Verbraucher die Bestellung ausdrücklich bestätigt, wobei die Schaltfläche gut lesbar mit "zahlungspflichtig bestellen" oder einer entsprechend eindeutigen Formulierung beschriftet sein muss. Der Dash Button erfüllt diese Anforderung nicht.</p>
<p><strong>Zu § 312j Abs. 2 BGB:</strong> Unmittelbar vor der Bestellung müssen dem Verbraucher die wesentlichen Eigenschaften der Ware, der Gesamtpreis und ggf. weitere Kosten klar und verständlich angezeigt werden. Beim Dash Button werden diese Informationen nicht zum Zeitpunkt der Bestellung bereitgestellt, sondern nur bei der erstmaligen Einrichtung.</p>
<p><strong>Zu den AGB:</strong> Klauseln, die es Amazon erlauben, das Produkt oder den Preis nach der Einrichtung zu ändern oder ein Ersatzprodukt zu liefern, sind intransparent (§ 307 Abs. 1 S. 2 BGB). Zum anwendbaren Recht: Art. 6 Rom-I-VO schützt deutsche Verbraucher vor dem Entzug zwingender deutscher Verbraucherschutzvorschriften.</p>

<h3>Relevante Paragraphen</h3>
<ul>
  <li><strong>§ 312i BGB</strong> – Allgemeine Pflichten im elektronischen Geschäftsverkehr</li>
  <li><strong>§ 312j Abs. 2 BGB</strong> – Informationspflichten vor Bestellung</li>
  <li><strong>§ 312j Abs. 3 BGB</strong> – Button-Lösung</li>
  <li><strong>§ 307 Abs. 1 S. 2 BGB</strong> – Transparenzgebot</li>
  <li><strong>§§ 1, 2 UKlaG</strong> – Unterlassungsklagengesetz</li>
  <li><strong>Art. 6 Rom-I-VO</strong> – Verbraucherverträge</li>
  <li><strong>Richtlinie 2011/83/EU</strong> – Verbraucherrechte-Richtlinie</li>
</ul>`,
    tags: ['vertragsabschluesse-internet', 'agb', 'vertragsrecht'],
    relatedParagraphs: ['bgb-312i', 'bgb-312j', 'bgb-307'],
  },
]
