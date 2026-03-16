import type { LectureSection } from '../types'

export const lectures: LectureSection[] = [
  {
    id: 'einfuehrung',
    topicNumber: 1,
    title: 'Einführung / Literatur / Überblick über die Rechtsgebiete',
    content: `<p>Die Vorlesung behandelt die rechtlichen Grundlagen elektronischer Medien als <strong>Querschnittsmaterie</strong>, die verschiedene Rechtsgebiete miteinander verbindet. Die Vorlesung stellt drei verschiedene didaktische Vorgehensweisen vor:</p>`,
    subsections: [
      {
        id: 'einfuehrung-zeitschienen',
        title: 'Zeitschienen-Vorgehen',
        content: `<p>Fragestellung: Wann treten welche Probleme auf? Problem: Querschnittsmaterie.</p>
<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100"><th class="border border-gray-300 px-3 py-2 text-left">Phase</th><th class="border border-gray-300 px-3 py-2 text-left">Rechtsgebiet(e)</th></tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2">Domain-Registrierung</td><td class="border border-gray-300 px-3 py-2">UrhR, MarkenR, Allg. ZivilR</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Provider-Vertrag</td><td class="border border-gray-300 px-3 py-2">VertragsR</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Werbung</td><td class="border border-gray-300 px-3 py-2">UWG</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Web-Site-Erstellung</td><td class="border border-gray-300 px-3 py-2">UrhR, VertragsR, MarkenR, Allg. ZivilR</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Vertragsschluss und -abwicklung</td><td class="border border-gray-300 px-3 py-2">Vertragsrecht, Allg. VertragsR, Sondergesetzl. geprägtes Vertragsrecht</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Haftung für Fehler</td><td class="border border-gray-300 px-3 py-2">allg. ZivilR, Sondergesetze, § 7 TelemedienG</td></tr>
  </tbody>
</table>`
      },
      {
        id: 'einfuehrung-schwierigkeitsgrad',
        title: 'Vom Schwierigkeitsgrad geprägtes Vorgehen',
        content: `<p>Leichtere Themen vor gesetzlichen Spezialmaterien:</p>
<p><strong>Allgemeines Vertragsrecht:</strong></p>
<ul class="list-disc pl-6 space-y-1">
  <li>Vertragsabschluss im Internet inkl. Fernabsatz</li>
  <li>AGB</li>
  <li>Softwareverträge inkl. Einstieg ins UrhG</li>
</ul>`
      },
      {
        id: 'einfuehrung-dogmatisch',
        title: 'Dogmatisch strukturiertes Vorgehen',
        content: `<p>Darstellung als Venn-Diagramm mit drei sich überlappenden Kreisen:</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>UrhR</strong> (Urheberrecht)</li>
  <li><strong>AGB-Recht</strong></li>
  <li><strong>Allg. Vertragsrecht</strong></li>
</ul>
<p class="mt-3">Die Schnittmenge bildet eine &bdquo;komplizierte Mischmaterie&ldquo;.</p>
<p class="mt-2"><strong>Beispiel: Software-Vertragsrecht</strong> erfordert Kenntnisse in:</p>
<ol class="list-decimal pl-6 space-y-1">
  <li>UrhG</li>
  <li>VertragsR</li>
  <li>Allg. Geschäftsbedingungen</li>
</ol>
<p class="mt-2">Dann erst: Software-Vertragsrecht</p>`
      }
    ]
  },
  {
    id: 'immaterialgueterrecht',
    topicNumber: 2,
    title: 'Immaterialgüterrecht',
    content: `<p><strong>Immaterialgüterrecht</strong> = Vermögensrechte an verselbständigten, verkehrsfähigen geistigen Gütern.</p>
<p><strong>Immaterialgut</strong> = verkehrsfähiges Geistesgut.</p>
<p class="mt-3">Das Immaterialgüterrecht gliedert sich in drei Hauptbereiche:</p>`,
    subsections: [
      {
        id: 'immaterialgueterrecht-gewerblich',
        title: 'Gewerblicher Rechtsschutz',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>Patentrecht</strong> (PatG)</li>
  <li><strong>Gebrauchsmusterrecht</strong> (GebrMG)</li>
  <li><strong>Markenrecht</strong> (MarkenG)</li>
  <li><strong>Halbleiterschutzrecht</strong> (HalblSchG)</li>
  <li><strong>Sortenschutzrecht</strong> (SortenSchG)</li>
  <li><strong>Designrecht</strong> (DesignG, bis 1.1.2014 Geschmacksmusterrecht/GeschmMG)</li>
  <li><strong>Wettbewerbsrecht</strong> (UWG)</li>
</ul>`
      },
      {
        id: 'immaterialgueterrecht-urheberrecht',
        title: 'Urheberrecht und verwandte Schutzrechte',
        content: `<p><strong>Urheberrechtlich geschützte Werke:</strong> Werke der Literatur, Wissenschaft und Kunst, <span class="paragraph-ref">§§ 1, 2 I und II UrhG</span></p>
<p class="mt-2"><strong>Verwandte Schutzrechte:</strong></p>
<ul class="list-disc pl-6 space-y-1">
  <li>Verfasser wissenschaftlicher Ausgaben, <span class="paragraph-ref">§ 70 UrhG</span></li>
  <li>Herausgeber der Erstveröffentlichung, <span class="paragraph-ref">§ 71 UrhG</span></li>
  <li>Tonträgerhersteller, <span class="paragraph-ref">§ 85 I 1 UrhG</span></li>
  <li>Datenbankhersteller, <span class="paragraph-ref">§ 87b I 1 UrhG</span></li>
  <li>Sendeunternehmen, <span class="paragraph-ref">§ 87 I UrhG</span></li>
  <li>Filmhersteller, <span class="paragraph-ref">§ 94 I UrhG</span></li>
  <li>Laufbildhersteller, <span class="paragraph-ref">§§ 95, 94 I UrhG</span></li>
</ul>`
      },
      {
        id: 'immaterialgueterrecht-sonstige',
        title: 'Sonstige Rechte an immateriellen Gütern',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>Allgemeines Persönlichkeitsrecht</strong>, Art. 1 I, 2 I GG</li>
  <li><strong>Recht am eigenen Bild</strong>, <span class="paragraph-ref">§§ 22, 23 KUG</span></li>
  <li><strong>Namensschutz</strong>, <span class="paragraph-ref">§ 12 BGB</span></li>
</ul>`
      },
      {
        id: 'immaterialgueterrecht-uebersicht',
        title: 'Überblick zum gewerblichen Rechtsschutz',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Rechtsgebiet</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Schutzgegenstand</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Schutzerlangung</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Schutzdauer</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Patentrecht</strong> (PatG)</td><td class="border border-gray-300 px-3 py-2">§ 1 I: Erfindungen, erfinderische Tätigkeit</td><td class="border border-gray-300 px-3 py-2">§ 34: Anmeldung DPMA</td><td class="border border-gray-300 px-3 py-2">§ 16: 20 Jahre ab Anmeldung</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Gebrauchsmusterrecht</strong> (GebrMG)</td><td class="border border-gray-300 px-3 py-2">§ 1 I: Erfindungen, erfinderischer Schritt</td><td class="border border-gray-300 px-3 py-2">§ 4 I: Anmeldung DPMA</td><td class="border border-gray-300 px-3 py-2">§ 23: 3 Jahre, verlängerbar bis 10 Jahre</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Markenrecht</strong> (MarkenG)</td><td class="border border-gray-300 px-3 py-2">§ 1: Marken, geschäftl. Bezeichnungen; § 5: Unternehmenskennzeichen + Werktitel</td><td class="border border-gray-300 px-3 py-2">§ 32: Anmeldung, Verkehrsgeltung, notorische Bekanntheit</td><td class="border border-gray-300 px-3 py-2">§ 47: 10 Jahre + Verlängerung um jeweils 10 Jahre</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Halbleiterschutz</strong> (HalblSchG)</td><td class="border border-gray-300 px-3 py-2">§ 1: Topographien von Halbleitererzeugnissen</td><td class="border border-gray-300 px-3 py-2">§ 3: Anmeldung DPMA</td><td class="border border-gray-300 px-3 py-2">§ 5 II: 10 Jahre</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Sortenschutz</strong> (SortenSchG)</td><td class="border border-gray-300 px-3 py-2">Saat- und Pflanzengut</td><td class="border border-gray-300 px-3 py-2">§ 22 I: Anmeldung Bundessortenamt</td><td class="border border-gray-300 px-3 py-2">§ 13: 25 Jahre (einige Pflanzen 30 Jahre)</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Designschutz</strong> (DesignG)</td><td class="border border-gray-300 px-3 py-2">§ 1 I: Design, 2D/3D Erscheinungsform</td><td class="border border-gray-300 px-3 py-2">§ 11: Anmeldung DPMA</td><td class="border border-gray-300 px-3 py-2">§§ 27, 28: 5 Jahre, verlängerbar bis 25 Jahre</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Urheberrecht</strong> (UrhG)</td><td class="border border-gray-300 px-3 py-2">§§ 1 I, 2: Werke der Literatur, Wissenschaft und Kunst</td><td class="border border-gray-300 px-3 py-2">formlos mit Werkschöpfung</td><td class="border border-gray-300 px-3 py-2">§ 64: 70 Jahre nach dem Tod</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Verwandte Schutzrechte</strong></td><td class="border border-gray-300 px-3 py-2">verschiedene Schutzgegenstände</td><td class="border border-gray-300 px-3 py-2">formlos</td><td class="border border-gray-300 px-3 py-2">i.d.R. 50 Jahre; Datenbanken 15 Jahre (§ 87d)</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Wettbewerbsrecht</strong> (UWG)</td><td class="border border-gray-300 px-3 py-2">Schutz gegen unlautere geschäftliche Handlungen</td><td class="border border-gray-300 px-3 py-2">&ndash;</td><td class="border border-gray-300 px-3 py-2">&ndash;</td></tr>
  </tbody>
</table>`
      }
    ]
  },
  {
    id: 'urheberrecht-1',
    topicNumber: 3,
    title: 'Urheberrecht I',
    content: `<p><strong>Das Urheberrecht im subjektiven Sinn (<span class="paragraph-ref">§ 11 UrhG</span>)</strong> = die rechtlichen Befugnisse, die das UrhG dem Urheber kraft Gesetz zuspricht.</p>
<p class="mt-2">Das Urheberrecht gliedert sich in zwei Hauptbereiche:</p>`,
    subsections: [
      {
        id: 'urheberrecht-1-persoenlichkeitsrecht',
        title: 'A. Urheberpersönlichkeitsrechtliche Befugnisse',
        content: `<p>Geistige und persönliche Interessen des Urhebers am Werk:</p>
<p class="mt-2"><strong>Persönlichkeitsrechtliche Einzelrechte</strong> (= Persönlichkeitsrecht im engsten Sinne):</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 12 UrhG</span></strong> &ndash; Veröffentlichungsrecht</li>
  <li><strong><span class="paragraph-ref">§ 13 UrhG</span></strong> &ndash; Anerkennung der Urheberschaft</li>
</ul>
<p class="mt-3">Weitere persönlichkeitsrechtliche Befugnisse:</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 14 UrhG</span></strong> &ndash; Entstellung des Werks</li>
  <li><strong><span class="paragraph-ref">§ 25 I UrhG</span></strong> &ndash; Zugang zu Werkstücken</li>
  <li><strong><span class="paragraph-ref">§ 34 I UrhG</span></strong> &ndash; Zustimmungserfordernis bei Nutzungsübertragung (auch § 35 I)</li>
  <li><strong><span class="paragraph-ref">§ 39 I UrhG</span></strong> &ndash; Änderungsverbot</li>
  <li><strong><span class="paragraph-ref">§ 42 I UrhG</span></strong> &ndash; Rückrufsrecht wegen gewandelter Überzeugung</li>
</ul>`
      },
      {
        id: 'urheberrecht-1-werknutzung',
        title: 'B. Befugnisse zur Werknutzung (§ 15 UrhG)',
        content: `<h4 class="font-semibold mt-4 mb-2">Abs. 1: Körperliche Verwertung</h4>
<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 16 UrhG</span></strong> &ndash; Vervielfältigungsrecht</li>
  <li><strong><span class="paragraph-ref">§ 17 UrhG</span></strong> &ndash; Verbreitungsrecht</li>
  <li><strong><span class="paragraph-ref">§ 18 UrhG</span></strong> &ndash; Ausstellungsrecht</li>
</ul>
<h4 class="font-semibold mt-4 mb-2">Abs. 2: Unkörperliche Verwertung</h4>
<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 19 UrhG</span></strong> &ndash; Vortrags-, Aufführungs- und Vorführungsrecht</li>
  <li><strong><span class="paragraph-ref">§ 19a UrhG</span></strong> &ndash; Recht der öffentlichen Zugänglichmachung</li>
  <li><strong><span class="paragraph-ref">§ 20 UrhG</span></strong> &ndash; Senderecht</li>
  <li><strong><span class="paragraph-ref">§ 21 UrhG</span></strong> &ndash; Recht der Wiedergabe durch Bild- oder Tonträger</li>
  <li><strong><span class="paragraph-ref">§ 22 UrhG</span></strong> &ndash; Recht der Wiedergabe von Funksendungen</li>
</ul>
<h4 class="font-semibold mt-4 mb-2">Zusammenhang zwischen den Verwertungsrechten</h4>
<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 23 UrhG</span></strong> &ndash; Bearbeitungen und Umgestaltungen</li>
  <li><strong><span class="paragraph-ref">§ 24 UrhG</span></strong> &ndash; Freie Benutzung</li>
</ul>`
      }
    ]
  },
  {
    id: 'urheberrecht-2',
    topicNumber: 4,
    title: 'Urheberrecht II',
    content: `<p>Die in Thema 3 eingeführten Verwertungsrechte werden vertieft behandelt. Das Urheberrecht schützt sowohl die körperliche als auch die unkörperliche Verwertung des Werks.</p>`,
    subsections: [
      {
        id: 'urheberrecht-2-koerperlich',
        title: 'Körperliche Verwertungsrechte im Detail',
        content: `<p><strong><span class="paragraph-ref">§ 16 UrhG</span> &ndash; Vervielfältigungsrecht:</strong> Das Recht, Vervielfältigungsstücke des Werkes herzustellen. Dies umfasst jede körperliche Fixierung eines Werkes, die geeignet ist, das Werk den menschlichen Sinnen auf irgendeine Weise unmittelbar oder mittelbar wahrnehmbar zu machen.</p>
<p class="mt-3"><strong><span class="paragraph-ref">§ 17 UrhG</span> &ndash; Verbreitungsrecht:</strong> Das Recht, das Original oder Vervielfältigungsstücke des Werkes der Öffentlichkeit anzubieten oder in Verkehr zu bringen. Wichtig: <strong>Erschöpfungsgrundsatz</strong> nach <span class="paragraph-ref">§ 17 II UrhG</span>.</p>
<p class="mt-3"><strong><span class="paragraph-ref">§ 18 UrhG</span> &ndash; Ausstellungsrecht:</strong> Das Recht, das Original oder Vervielfältigungsstücke eines unveröffentlichten Werkes der bildenden Künste oder eines unveröffentlichten Lichtbildwerkes öffentlich zur Schau zu stellen.</p>`
      },
      {
        id: 'urheberrecht-2-unkoerperlich',
        title: 'Unkörperliche Verwertungsrechte im Detail',
        content: `<p><strong><span class="paragraph-ref">§ 19a UrhG</span> &ndash; Recht der öffentlichen Zugänglichmachung:</strong> Besonders relevant für das Internet. Das Recht, das Werk drahtgebunden oder drahtlos der Öffentlichkeit in einer Weise zugänglich zu machen, dass es Mitgliedern der Öffentlichkeit von Orten und zu Zeiten ihrer Wahl zugänglich ist.</p>
<p class="mt-3"><strong><span class="paragraph-ref">§ 20 UrhG</span> &ndash; Senderecht:</strong> Das Recht, das Werk durch Funk (Ton- und Fernsehrundfunk, Satellitenrundfunk, Kabelfunk) der Öffentlichkeit zugänglich zu machen.</p>`
      }
    ]
  },
  {
    id: 'urheberrecht-3',
    topicNumber: 5,
    title: 'Urheberrecht III',
    content: `<p>Das Urheberrecht wird durch verschiedene <strong>Schrankenbestimmungen</strong> begrenzt, die im öffentlichen Interesse oder zugunsten bestimmter Nutzergruppen Einschränkungen der ausschließlichen Rechte des Urhebers vorsehen.</p>`,
    subsections: [
      {
        id: 'urheberrecht-3-schranken',
        title: 'Wichtige Schrankenbestimmungen',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§§ 44a ff. UrhG</span></strong> &ndash; Schranken des Urheberrechts</li>
  <li><strong><span class="paragraph-ref">§ 44a UrhG</span></strong> &ndash; Vorübergehende Vervielfältigungshandlungen</li>
  <li><strong><span class="paragraph-ref">§ 45 UrhG</span></strong> &ndash; Rechtspflege und öffentliche Sicherheit</li>
  <li><strong><span class="paragraph-ref">§ 51 UrhG</span></strong> &ndash; Zitate</li>
  <li><strong><span class="paragraph-ref">§ 53 UrhG</span></strong> &ndash; Vervielfältigungen zum privaten und sonstigen eigenen Gebrauch</li>
  <li><strong><span class="paragraph-ref">§ 60a UrhG</span></strong> &ndash; Unterricht und Lehre</li>
  <li><strong><span class="paragraph-ref">§ 60c UrhG</span></strong> &ndash; Wissenschaftliche Forschung</li>
</ul>`
      },
      {
        id: 'urheberrecht-3-schutzdauer',
        title: 'Schutzdauer',
        content: `<p><strong><span class="paragraph-ref">§ 64 UrhG</span>:</strong> Das Urheberrecht erlischt <strong>70 Jahre nach dem Tod des Urhebers</strong>.</p>`
      }
    ]
  },
  {
    id: 'rechtsschutz-computersoftware',
    topicNumber: 6,
    title: 'Rechtsschutz für Computersoftware, Datenbanken, Web-Sites',
    content: `<p>Bei rechtswidriger Benutzung von geschütztem geistigem Eigentum stehen dem Rechteinhaber verschiedene Ansprüche zu.</p>`,
    subsections: [
      {
        id: 'rechtsschutz-voraussetzungen',
        title: 'Voraussetzungen der Rechtswidrigkeit',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>Benutzung durch Unbefugten</strong> = Vornahme einer dem Rechteinhaber vorbehaltenen Handlung</li>
  <li><strong>Rechtswidrigkeit</strong> = ohne Zustimmung, ohne Recht zur Benutzung</li>
</ul>`
      },
      {
        id: 'rechtsschutz-ansprueche',
        title: 'Ansprüche bei Rechtsverletzungen',
        content: `<ol class="list-decimal pl-6 space-y-3">
  <li>
    <strong>Unterlassungsanspruch</strong>
    <ul class="list-disc pl-6 mt-1 space-y-1">
      <li>Drohende Rechtsverletzung ausreichend</li>
      <li>Begehungs- oder Wiederholungsgefahr erforderlich</li>
    </ul>
  </li>
  <li>
    <strong>Schadensersatzanspruch</strong>
    <p class="mt-1">Voraussetzungen: Rechtsverletzung + Verschulden + Schaden</p>
    <p class="mt-1"><strong>3 Berechnungsmethoden</strong> (freie Wahlmöglichkeit):</p>
    <ol class="list-decimal pl-6 mt-1 space-y-1">
      <li>Ersatz der Vermögenseinbuße einschließlich entgangenem Gewinn</li>
      <li>Zahlung einer angemessenen Lizenzgebühr</li>
      <li>Herausgabe des Verletzergewinns</li>
    </ol>
  </li>
  <li><strong><span class="paragraph-ref">§ 812 I S.1 2. Alt. BGB</span></strong> &ndash; Eingriffskondiktion (Bereicherungsrecht)</li>
  <li><strong>Vernichtungsanspruch</strong></li>
  <li><strong>Auskunftsanspruch</strong> über Quellen und Vertriebswege</li>
  <li><strong>Maßnahmen der Zollbehörden</strong></li>
  <li><strong>Strafrechtsschutz</strong> (Antragsdelikt)</li>
</ol>`
      }
    ]
  },
  {
    id: 'sonderprobleme-computersoftware-1',
    topicNumber: 7,
    title: 'Sonderprobleme bei Computersoftware I',
    content: `<p>Vertragliche Klauseln zur Einschränkung der Weitergabe und Vervielfältigung von Software sind branchenüblich und müssen im Lichte des Urheberrechts bewertet werden.</p>`,
    subsections: [
      {
        id: 'sonderprobleme-1-weitergabeverbote',
        title: 'Typische Weitergabeverbote in Softwareverträgen',
        content: `<p>Typische Formulierungen:</p>
<ul class="list-disc pl-6 space-y-2 mt-2">
  <li>&bdquo;Der Kunde darf die Software nicht weiterveräußern.&ldquo;</li>
  <li>&bdquo;Sie dürfen die Software weder vermieten noch verleihen.&ldquo;</li>
  <li>&bdquo;Der Kunde erhält ein nicht übertragbares und nicht aufspaltbares Nutzungsrecht an der Software.&ldquo;</li>
  <li>&bdquo;Der Kunde darf die Software nur weitergeben, wenn der Erwerber mit der Geltung der vorliegenden Lizenzbedingungen einverstanden ist.&ldquo;</li>
</ul>
<p class="mt-3"><strong>Typische Vervielfältigungsklausel:</strong> &bdquo;Der Kunde darf das überlassene Programm nicht kopieren.&ldquo;</p>`
      },
      {
        id: 'sonderprobleme-1-rechtliche-bewertung',
        title: 'Rechtliche Bewertung',
        content: `<p>Diese Klauseln sind im Lichte des <strong>Erschöpfungsgrundsatzes</strong> (<span class="paragraph-ref">§ 17 II UrhG</span>, <span class="paragraph-ref">§ 69c Nr. 3 S. 2 UrhG</span>) und der zwingenden Bestimmungen des Urheberrechts zu bewerten.</p>
<p class="mt-2">Der EuGH hat in der Entscheidung <strong>UsedSoft</strong> (C-128/11) grundlegende Aussagen zur Weiterveräußerbarkeit von Software getroffen.</p>`
      }
    ]
  },
  {
    id: 'sonderprobleme-computersoftware-2',
    topicNumber: 8,
    title: 'Sonderprobleme bei Computersoftware II',
    content: `<p>Thema 8 setzt die Behandlung der Sonderprobleme bei Computersoftware fort und vertieft insbesondere Fragen der urheberrechtlichen Zulässigkeit von Vervielfältigungen, Dekompilierung und den besonderen Schutz von Datenbanken.</p>`,
    subsections: [
      {
        id: 'sonderprobleme-2-themen',
        title: 'Schwerpunkte',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li>Fragen der <strong>urheberrechtlichen Zulässigkeit</strong> von Vervielfältigungen (<span class="paragraph-ref">§ 69d UrhG</span>)</li>
  <li><strong>Dekompilierung</strong> von Software (<span class="paragraph-ref">§ 69e UrhG</span>)</li>
  <li>Besondere Regelungen für <strong>Datenbanken</strong> (<span class="paragraph-ref">§§ 87a ff. UrhG</span>)</li>
  <li>Schutz von <strong>Web-Sites</strong> als Datenbankwerke oder Datenbanken</li>
  <li>Verhältnis von <strong>urheberrechtlichem Schutz</strong> zu <strong>vertraglichen Regelungen</strong></li>
</ul>`
      },
      {
        id: 'sonderprobleme-2-bestimmungen',
        title: 'Besondere Bestimmungen für Computerprogramme (§§ 69a-69g UrhG)',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong><span class="paragraph-ref">§ 69a UrhG</span></strong> &ndash; Gegenstand des Schutzes (Computerprogramme als Werke)</li>
  <li><strong><span class="paragraph-ref">§ 69b UrhG</span></strong> &ndash; Urheber in Arbeits- und Dienstverhältnissen</li>
  <li><strong><span class="paragraph-ref">§ 69c UrhG</span></strong> &ndash; Zustimmungsbedürftige Handlungen (Vervielfältigung, Umarbeitung, Verbreitung, öffentliche Wiedergabe)</li>
  <li><strong><span class="paragraph-ref">§ 69d UrhG</span></strong> &ndash; Ausnahmen von den zustimmungsbedürftigen Handlungen</li>
  <li><strong><span class="paragraph-ref">§ 69e UrhG</span></strong> &ndash; Dekompilierung</li>
  <li><strong><span class="paragraph-ref">§ 69f UrhG</span></strong> &ndash; Rechtsverletzungen</li>
  <li><strong><span class="paragraph-ref">§ 69g UrhG</span></strong> &ndash; Anwendung sonstiger Rechtsvorschriften, Vertragsrecht</li>
</ul>`
      }
    ]
  },
  {
    id: 'allgemeines-vertragsrecht',
    topicNumber: 9,
    title: 'Allgemeines Vertragsrecht',
    content: `<p>Das allgemeine Vertragsrecht bildet die Grundlage für alle vertraglichen Beziehungen und umfasst Willenserklärungen, Vertragsschluss, Stellvertretung, Irrtumsanfechtung sowie das Kaufvertragsrecht 2022.</p>`,
    subsections: [
      {
        id: 'vertragsrecht-willenserklaerung',
        title: 'A. Willenserklärungen',
        content: `<p><strong>Willenserklärung (WE)</strong> = Äußerung eines auf die Herbeiführung einer Rechtswirkung gerichteten Willens.</p>
<p class="mt-2">Eine WE besteht aus <strong>objektivem</strong> und <strong>subjektivem Teil</strong>.</p>
<h4 class="font-semibold mt-4 mb-2">Objektiver Teil</h4>
<p>Willensäußerung mit jedem Mittel zulässig. <strong>Schweigen reicht grundsätzlich nicht</strong> als Willenserklärung.</p>
<p class="mt-2"><strong>Ausnahme: Kaufmännisches Bestätigungsschreiben</strong> &ndash; Vier Voraussetzungen:</p>
<ol class="list-decimal pl-6 space-y-1">
  <li>Der Empfänger des Schreibens muss Kaufmann sein.</li>
  <li>Der Absender muss zumindest ähnlich wie ein Kaufmann am Geschäftsleben teilnehmen.</li>
  <li>Das Vertrauen des Absenders auf das Schweigen als Zustimmung muss schutzwürdig sein.</li>
  <li>Der Empfänger darf dem Schreiben nicht unverzüglich widersprochen haben.</li>
</ol>
<h4 class="font-semibold mt-4 mb-2">Subjektiver Teil</h4>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Handlungswille</strong> (notwendig)</li>
  <li><strong>Erklärungswille</strong> (nicht notwendig)</li>
  <li><strong>Geschäftswille</strong> (nicht notwendig)</li>
</ul>
<h4 class="font-semibold mt-4 mb-2">Zugang einer Willenserklärung</h4>
<p>Eine WE geht zu, wenn sie:</p>
<ul class="list-disc pl-6 space-y-1">
  <li>in den <strong>Herrschaftsbereich des Adressaten</strong> gelangt</li>
  <li>in <strong>verkehrsüblicher Weise</strong></li>
  <li>und <strong>Kenntnisnahme möglich</strong> ist</li>
</ul>`
      },
      {
        id: 'vertragsrecht-vertrag',
        title: 'B. Der Vertrag',
        content: `<p><strong>Vertrag</strong> = mehrseitiges Rechtsgeschäft; er kommt durch Annahme eines entsprechenden <strong>Angebots (= Antrag)</strong> zustande.</p>
<p class="mt-2"><strong>Angebot</strong> = verbindliche Offerte zum Vertragsschluss.</p>`
      },
      {
        id: 'vertragsrecht-stellvertretung',
        title: 'C. Stellvertretung',
        content: `<p>Nach <strong><span class="paragraph-ref">§ 164 Abs. 1 BGB</span></strong> sind bei einer Stellvertretung drei Tatbestandsmerkmale zu erfüllen:</p>
<ol class="list-decimal pl-6 space-y-1">
  <li>Der Vertreter muss eine eigene WE abgeben.</li>
  <li>Der Vertreter muss Vertretungsmacht haben.</li>
  <li>Der Vertreter muss im Namen des Vertretenen handeln.</li>
</ol>
<h4 class="font-semibold mt-4 mb-2">Sonderfälle fehlender Vertretungsmacht</h4>
<p><strong>Duldungsvollmacht:</strong> Liegt vor, wenn der Vertretene weiß, dass ein anderer für ihn handelt, aber in zurechenbarer Weise dagegen nichts unternimmt.</p>
<p class="mt-2"><strong>Anscheinsvollmacht:</strong> Liegt vor, wenn der Vertretene das Handeln seines angeblichen Vertreters zwar nicht kennt, er es aber bei pflichtgemäßer Sorgfalt hätte erkennen oder verhindern können und so in zurechenbarer Weise den Anschein hervorruft, er habe diesen anderen bevollmächtigt.</p>`
      },
      {
        id: 'vertragsrecht-irrtumsanfechtung',
        title: 'D. Irrtumsanfechtung',
        content: `<p><strong>Inhaltsirrtum (<span class="paragraph-ref">§ 119 Abs. 1 1. Alt BGB</span>):</strong> Irrtum über die Bedeutung der abgegebenen Erklärung. &bdquo;Der Erklärende weiß, was er sagt, er weiß aber nicht, was er damit sagt.&ldquo;</p>
<p class="mt-3"><strong>Erklärungsirrtum (<span class="paragraph-ref">§ 119 Abs. 1 2. Alt BGB</span>):</strong> Irrtum in der Erklärungshandlung. Die Äußerung weicht von dem ab, was der Äußernde erklären will. Typischer Fall: Versprechen oder Verschreiben.</p>
<p class="mt-3"><strong>Eigenschaftsirrtum (<span class="paragraph-ref">§ 119 Abs. 2 BGB</span>):</strong> Eigenschaften einer Person oder Sache sind insbesondere die auf der natürlichen Beschaffenheit beruhenden Merkmale. Daneben aber auch tatsächliche oder rechtliche Verhältnisse und Beziehungen zur Umwelt, soweit sie nach der Verkehrsauffassung für die Wertschätzung oder Verwendbarkeit von Bedeutung sind.</p>
<p class="mt-2"><strong>Kurz:</strong> Eigenschaften einer Sache sind alle wertbildenden Faktoren (nicht aber etwa der Wert oder Preis einer Sache selbst).</p>`
      },
      {
        id: 'vertragsrecht-kaufrecht-2022',
        title: 'E. Kaufvertragsrecht 2022 und Verbraucherverträge über digitale Produkte',
        content: `<h4 class="font-semibold mt-2 mb-2">1. Hintergrund der Neuregelungen</h4>
<p>Vier maßgebliche Rechtsakte:</p>
<ol class="list-decimal pl-6 space-y-1 mt-2" type="a">
  <li><strong>Richtlinie (EU) 2019/771</strong> &ndash; Vertragsrechtliche Aspekte des Warenkaufs</li>
  <li><strong>Richtlinie (EU) 2019/770</strong> &ndash; Bereitstellung digitaler Inhalte und Dienstleistungen</li>
  <li><strong>Gesetz vom 25.6.2021</strong> &ndash; Regelung des Verkaufs von Sachen mit digitalen Elementen</li>
  <li><strong>Gesetz vom 25.6.2021</strong> &ndash; Umsetzung der Richtlinie über digitale Inhalte</li>
</ol>

<h4 class="font-semibold mt-4 mb-2">2. Neue Begriffe</h4>
<p><strong>Klassische Waren</strong> = Def.: <span class="paragraph-ref">§ 241a BGB</span> &bdquo;Lieferung beweglicher Sachen&ldquo;</p>
<p class="mt-2"><strong>Digitale Produkte</strong>, <span class="paragraph-ref">§ 327 Abs. 1 S. 1 BGB</span>:</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Digitale Inhalte</strong>, <span class="paragraph-ref">§ 327 Abs. 2 S. 1 BGB</span> (z.B. Computerprogramme, Video-, Audiodateien, eBook)</li>
  <li><strong>Digitale Dienstleistungen</strong>, <span class="paragraph-ref">§ 327 Abs. 2 S. 2 BGB</span> (z.B. Dienste zur Erstellung, Verarbeitung oder Speicherung von Daten; Verkaufsplattformen; soziale Medien)</li>
</ul>
<p class="mt-2"><strong>Ware mit digitalen Elementen</strong>, <span class="paragraph-ref">§ 327a Abs. 3 BGB</span> = die Ware kann ihre Funktion nicht ohne das digitale Produkt erfüllen &rArr; dann Kaufrecht (z.B. SmartTV, Kfz mit Fahrfunktionsprogramm)</p>
<p class="mt-2"><strong>Paketvertrag</strong>, <span class="paragraph-ref">§ 327a Abs. 1 S. 1 BGB</span> (z.B. Verkauf eines TV plus Bereitstellung eines Videostreamingdienstes)</p>

<h4 class="font-semibold mt-4 mb-2">3. Kaufvertragsrecht 2022</h4>
<p><strong>Neues im allgemeinen Kaufrecht:</strong></p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Sachmangel, <span class="paragraph-ref">§ 434 BGB</span></strong> &ndash; keine wesentlichen Änderungen</li>
  <li><strong>Rechtsmangel, <span class="paragraph-ref">§ 435 BGB</span></strong> &ndash; bleibt</li>
  <li><strong>Rechte des Käufers, <span class="paragraph-ref">§ 437 BGB</span></strong> &ndash; Nacherfüllung leicht überarbeitet, <span class="paragraph-ref">§ 439 BGB</span></li>
</ul>
<p class="mt-2"><strong>Neues im Verbrauchsgüterkaufrecht:</strong></p>
<ul class="list-disc pl-6 space-y-1">
  <li>Digitale Produkte, <strong><span class="paragraph-ref">§ 475a BGB</span></strong></li>
  <li>Sachmangel einer Ware mit digitalen Elementen, <strong><span class="paragraph-ref">§ 475b BGB</span></strong></li>
  <li>Dauerhafte Bereitstellung, <strong><span class="paragraph-ref">§ 475c BGB</span></strong></li>
  <li>Abweichende Vereinbarungen, <strong><span class="paragraph-ref">§ 476 BGB</span></strong></li>
  <li>Beweislastumkehr, <strong><span class="paragraph-ref">§ 477 BGB</span></strong></li>
</ul>

<h4 class="font-semibold mt-4 mb-2">4. Verbraucherverträge über digitale Produkte, §§ 327 ff. BGB</h4>
<p><strong>Bereitstellungspflicht:</strong> <span class="paragraph-ref">§ 327b BGB</span>, ansonsten Recht zur Beendigung, <span class="paragraph-ref">§ 327c BGB</span></p>
<p class="mt-2"><strong>Vertragsmäßigkeit digitaler Produkte</strong> (<span class="paragraph-ref">§ 327d BGB</span>):</p>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Produktmängel</strong>, <span class="paragraph-ref">§ 327e BGB</span> (sehr ähnlich zu § 434 BGB)</li>
  <li><strong>Aktualisierungen</strong>, <span class="paragraph-ref">§ 327f BGB</span></li>
  <li><strong>Rechtsmängel</strong>, <span class="paragraph-ref">§ 327g BGB</span></li>
</ul>
<p class="mt-2"><strong>Rechte des Verbrauchers bei Mängeln</strong> (<span class="paragraph-ref">§ 327i Nr. 1-3 BGB</span>):</p>
<ol class="list-decimal pl-6 space-y-1">
  <li><strong>Nacherfüllung</strong>, <span class="paragraph-ref">§ 327l BGB</span></li>
  <li><strong>Vertragsbeendigung</strong>, <span class="paragraph-ref">§ 327m BGB</span> <strong>oder</strong> Minderung, <span class="paragraph-ref">§ 327n BGB</span></li>
  <li><strong>Schadensersatz</strong>, <span class="paragraph-ref">§ 327m Abs. 3 BGB</span> <strong>oder</strong> Ersatz vergeblicher Aufwendungen, <span class="paragraph-ref">§ 284 BGB</span></li>
</ol>`
      }
    ]
  },
  {
    id: 'softwarevertraege-1',
    topicNumber: 10,
    title: 'Softwareverträge I',
    content: `<p>Die vertragstypologische Einordnung von Softwareverträgen ist eine zentrale Fragestellung, da verschiedene Vertragstypen unterschiedliche Rechtsfolgen haben.</p>`,
    subsections: [
      {
        id: 'softwarevertraege-1-uebersicht',
        title: 'Übersichtstableau: Vor- und Nachteile der vertragstypologischen Einordnung',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Vertragstyp</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Nutzungsbeschränkung</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Mängelhaftung</th>
  </tr></thead>
  <tbody>
    <tr>
      <td class="border border-gray-300 px-3 py-2"><strong>Kauf</strong></td>
      <td class="border border-gray-300 px-3 py-2">Nur sehr eingeschränkt möglich; i.d.R. mit Rechten/Pflichten aus dem Kaufvertrag nicht vereinbar. <span class="paragraph-ref">§ 307 Abs. 2 Nr. 2 BGB</span></td>
      <td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 437 BGB</span>: Nr. 1 Nacherfüllung (§ 439), Nr. 2 Rücktritt/Minderung, Nr. 3 Schadensersatz (verschuldensabhängig)</td>
    </tr>
    <tr>
      <td class="border border-gray-300 px-3 py-2"><strong>Miete</strong></td>
      <td class="border border-gray-300 px-3 py-2">Weitgehend zulässig, z.B. keine Gebrauchsüberlassung an Dritte (<span class="paragraph-ref">§ 540 BGB</span>)</td>
      <td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 535 BGB</span> Erhaltung im gebrauchsgeeigneten Zustand. <span class="paragraph-ref">§ 536a BGB</span> Schadensersatz (verschuldensunabhängig bei Mangel bei Vertragsabschluss)</td>
    </tr>
    <tr>
      <td class="border border-gray-300 px-3 py-2"><strong>Werkvertrag</strong></td>
      <td class="border border-gray-300 px-3 py-2">Oft individualvertraglich ausgehandelt und dann weitestgehend zulässig</td>
      <td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 634 BGB</span>: Nr. 1 Nacherfüllung, Nr. 2 Selbstbeseitigung, Nr. 3 Rücktritt/Minderung, Nr. 4 Schadensersatz (verschuldensabhängig)</td>
    </tr>
    <tr>
      <td class="border border-gray-300 px-3 py-2"><strong>Lizenzvertrag</strong></td>
      <td class="border border-gray-300 px-3 py-2">Weitestgehend zulässig</td>
      <td class="border border-gray-300 px-3 py-2">Wie Miete</td>
    </tr>
    <tr>
      <td class="border border-gray-300 px-3 py-2"><strong>Dienstvertrag</strong></td>
      <td class="border border-gray-300 px-3 py-2">?</td>
      <td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 280 Abs. 1 BGB</span></td>
    </tr>
  </tbody>
</table>`
      },
      {
        id: 'softwarevertraege-1-maengel',
        title: 'Mängelsystematik',
        content: `<p>Typische Softwaremängel:</p>
<ol class="list-decimal pl-6 space-y-1 mt-2">
  <li><strong>Funktionsmängel:</strong> Funktion fehlerhaft</li>
  <li><strong>Funktionsdefizite:</strong> Funktion nicht vorhanden, obwohl sie vorhanden sein müsste</li>
  <li><strong>Inkompatibilität:</strong> Keine Kompatibilität zu einem anderen Produkt</li>
  <li><strong>Kapazitätsmängel:</strong> Programm benötigt zu viel Speicher</li>
  <li><strong>Geringe Rechengeschwindigkeit:</strong> z.B. Reaktionszeit zwischen Tastatureingabe und Bildschirmausgabe</li>
  <li><strong>Virenverseuchte Software:</strong> Fähigkeit zur Selbstreproduktion und häufig Sabotagefähigkeit</li>
  <li><strong>Vorkehrungen zur Verhinderung unberechtigter Programmnutzung:</strong> Nur Fehler, wenn Gebrauchstauglichkeit eingeschränkt</li>
  <li><strong>Fehlende Bedienerfreundlichkeit</strong></li>
  <li><strong>Unzureichende Dokumentation</strong></li>
  <li><strong>Fehlende Robustheit gegenüber Bedienungsfehlern:</strong> z.B. Absicherung gegenüber Eingabe von Buchstaben bei numerischem Datenfeld</li>
</ol>`
      }
    ]
  },
  {
    id: 'softwarevertraege-2',
    topicNumber: 11,
    title: 'Softwareverträge II',
    content: `<p>Thema 11 vertieft die vertragstypologische Einordnung und behandelt insbesondere die Unterscheidung zwischen Standard- und Individualsoftware.</p>`,
    subsections: [
      {
        id: 'softwarevertraege-2-einordnung',
        title: 'Standardsoftware vs. Individualsoftware',
        content: `<ul class="list-disc pl-6 space-y-2">
  <li><strong>Standardsoftware</strong> (auf Dauer überlassen): In der Regel als <strong>Kaufvertrag</strong> einzuordnen (BGH-Rechtsprechung)</li>
  <li><strong>Individualsoftware</strong> (Erstellung nach Kundenspezifikation): In der Regel als <strong>Werkvertrag</strong> einzuordnen</li>
  <li><strong>Software auf Zeit</strong> (ASP/SaaS/Cloud): Mietvertragliche oder dienstvertragliche Einordnung</li>
</ul>`
      },
      {
        id: 'softwarevertraege-2-ueberlassungsformen',
        title: 'Überlassungsformen',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>Kauf</strong> (dauerhafte Überlassung)</li>
  <li><strong>Miete/Lizenz</strong> (zeitweise Überlassung)</li>
  <li><strong>Werkvertrag</strong> (Erstellung)</li>
  <li><strong>Dienstvertrag</strong> (Beratung/Wartung)</li>
</ul>`
      },
      {
        id: 'softwarevertraege-2-rechtsprechung',
        title: 'Wichtige Rechtsprechung',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li>BGH zur Einordnung von Standardsoftware als Kaufvertrag</li>
  <li>EuGH <strong>UsedSoft</strong>-Entscheidung zur Weiterveräußerung von Softwarelizenzen</li>
</ul>`
      }
    ]
  },
  {
    id: 'produkt-produzentenhaftung',
    topicNumber: 12,
    title: 'Produkt- und Produzentenhaftung für Computersoftware',
    content: `<p>Die Haftung für fehlerhafte Computersoftware kann sich sowohl aus dem Produkthaftungsgesetz (ProdHG) als auch aus der deliktischen Produzentenhaftung (<span class="paragraph-ref">§ 823 BGB</span>) ergeben.</p>`,
    subsections: [
      {
        id: 'haftung-vergleich',
        title: 'Die wichtigsten Abweichungen im Überblick',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Kriterium</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Produzentenhaftung (<span class="paragraph-ref">§ 823 BGB</span>)</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Produkthaftung (ProdHG)</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Haftungshöchstbeträge</strong></td><td class="border border-gray-300 px-3 py-2">Keine</td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 10 ProdHG</span>: höchstens 85 Mio. Euro bei Personenschäden</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Sachschaden</strong></td><td class="border border-gray-300 px-3 py-2">Jeder Sachschaden</td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 1 Abs. 1 ProdHG</span>: nur &bdquo;Verbraucherschäden&ldquo;</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Bagatellgrenze</strong></td><td class="border border-gray-300 px-3 py-2">Keine</td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 11 ProdHG</span>: Selbstbeteiligung 500 Euro</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Schmerzensgeld</strong></td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 253 BGB</span>: Ja</td><td class="border border-gray-300 px-3 py-2">Kein Schmerzensgeld</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Verjährung</strong></td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§§ 195, 199 BGB</span>: 3 Jahre mit Ultimoregelung</td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 12 ProdHG</span>: 3 Jahre ohne Ultimoregelung; <span class="paragraph-ref">§ 13 ProdHG</span>: 10 Jahre Erlöschen</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Haftung für &bdquo;Ausreißer&ldquo;</strong></td><td class="border border-gray-300 px-3 py-2">Keine (Verschuldenserfordernis)</td><td class="border border-gray-300 px-3 py-2">Ja (verschuldensunabhängig)</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Haftung des Importeurs</strong></td><td class="border border-gray-300 px-3 py-2">Keine</td><td class="border border-gray-300 px-3 py-2"><span class="paragraph-ref">§ 4 Abs. 2 ProdHG</span>: Haftung jedes EG-Importeurs</td></tr>
  </tbody>
</table>`
      },
      {
        id: 'haftung-software',
        title: 'Besonderheiten bei Computersoftware',
        content: `<p>Die Anwendbarkeit des Produkthaftungsgesetzes auf Software ist umstritten. Zentrale Frage ist, ob Software ein &bdquo;Produkt&ldquo; im Sinne des <span class="paragraph-ref">§ 2 ProdHG</span> darstellt. Die herrschende Meinung bejaht dies jedenfalls für Software auf Datenträgern.</p>`
      }
    ]
  },
  {
    id: 'open-source-software',
    topicNumber: 13,
    title: 'Open Source Software',
    content: `<p>Open Source Software unterscheidet sich grundlegend von proprietärer Software in Bezug auf Lizenzierung, Quellcodezugang und Weiterverbreitungsrechte.</p>`,
    subsections: [
      {
        id: 'open-source-vergleich',
        title: 'Vergleich der Softwarevertriebsmodelle',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Kriterium</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Freeware</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Public Domain</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Shareware</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Open Source (GPL)</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Unentgeltlichkeit</strong></td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nur Testphase</td><td class="border border-gray-300 px-3 py-2">nicht zwingend</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Proprietäre Software</strong></td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Quellcode verfügbar</strong></td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nicht zwingend</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Weitergabe unverändert</strong></td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Änderungen erlaubt</strong></td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Weitergabe geändert</strong></td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Nutzungseinschränkungen</strong></td><td class="border border-gray-300 px-3 py-2">teilweise</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong>Verbindung mit proprietärer SW</strong></td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
  </tbody>
</table>`
      },
      {
        id: 'open-source-merkmale',
        title: 'Wesentliche Merkmale von Open Source Software (GPL)',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>Quellcode</strong> muss verfügbar sein</li>
  <li><strong>Veränderungen</strong> am Quellcode sind erlaubt</li>
  <li><strong>Weiterverbreitung</strong> (auch des geänderten Programms) ist erlaubt</li>
  <li><strong>Copyleft-Effekt</strong> (GPL): Abgeleitete Werke müssen ebenfalls unter GPL lizenziert werden</li>
  <li><strong>Keine Verbindung mit proprietärer Software</strong> (bei GPL: Copyleft-Klausel)</li>
  <li>Unentgeltlichkeit ist <strong>nicht zwingend</strong> &ndash; auch kommerzielle Nutzung möglich</li>
</ul>`
      },
      {
        id: 'open-source-lizenzen',
        title: 'Wichtige Open-Source-Lizenzen',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li><strong>GPL</strong> (GNU General Public License) &ndash; mit starkem Copyleft</li>
  <li><strong>LGPL</strong> (GNU Lesser General Public License) &ndash; mit schwächerem Copyleft</li>
  <li><strong>BSD-Lizenz</strong> &ndash; permissiv, ohne Copyleft</li>
  <li><strong>MIT-Lizenz</strong> &ndash; permissiv, ohne Copyleft</li>
  <li><strong>Apache License</strong> &ndash; permissiv, mit Patentklausel</li>
</ul>`
      }
    ]
  },
  {
    id: 'vertragsabschluesse-internet-1',
    topicNumber: 14,
    title: 'Vertragsabschlüsse im Internet I',
    content: `<p>Die Anwendbarkeit der gesetzlichen Regelungen hängt von der Parteienkonstellation ab.</p>`,
    subsections: [
      {
        id: 'internet-1-anwendbarkeit',
        title: 'Anwendbarkeit der gesetzlichen Regelungen',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Anbieter</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Kunde</th>
    <th class="border border-gray-300 px-3 py-2 text-left">§§ 312c ff. BGB<br>(Fernabsatz)</th>
    <th class="border border-gray-300 px-3 py-2 text-left">§ 312i BGB<br>(Allg. Pflichten)</th>
    <th class="border border-gray-300 px-3 py-2 text-left">§ 312j BGB<br>(ggü. Verbrauchern)</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2">Unternehmer</td><td class="border border-gray-300 px-3 py-2">Verbraucher</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">ja</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Unternehmer</td><td class="border border-gray-300 px-3 py-2">Unternehmer</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">ja</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Verbraucher</td><td class="border border-gray-300 px-3 py-2">Verbraucher</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Verbraucher</td><td class="border border-gray-300 px-3 py-2">Unternehmer</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nein</td><td class="border border-gray-300 px-3 py-2">nein</td></tr>
  </tbody>
</table>
<p class="text-sm text-gray-500 mt-1">(nach Praxishandbuch Softwarerecht, 7. Aufl. 2018, Rn. 828)</p>`
      },
      {
        id: 'internet-1-informationspflichten',
        title: 'Informationspflichten bei Fernabsatzverträgen (Art. 246a EGBGB)',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Art der Information</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Rechtsgrundlage</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2">Identität und ladungsfähige Anschrift</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 2 und 3</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Wesentliche Eigenschaften der Ware/Dienstleistung</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 1</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Mindestlaufzeit des Vertrags</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 11 und 12</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Preis mitsamt Steuern</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 4 und 5</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Liefer- und Versandkosten</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 4</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Zahlungs- und Lieferungsmodalitäten</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 7</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Bestehen eines Widerrufs-/Rückgaberechts</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 2 und 3</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Bestehen eines gesetzl. Mängelhaftungsrechts</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 8</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Garantien und Bedingungen</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 9</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Funktionsweise digitaler Inhalte inkl. Schutzmaßnahmen</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 14</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Beschränkungen der Interoperabilität/Kompatibilität</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 15</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2">Außergerichtl. Beschwerdeverfahren</td><td class="border border-gray-300 px-3 py-2">§ 1 Abs. 1 S. 1 Nr. 16</td></tr>
  </tbody>
</table>
<p class="text-sm text-gray-500 mt-1">(nach Praxishandbuch Softwarerecht, Rn. 832)</p>`
      }
    ]
  },
  {
    id: 'vertragsabschluesse-internet-2',
    topicNumber: 15,
    title: 'Vertragsabschlüsse im Internet II',
    content: `<p>Allgemeine Geschäftsbedingungen (AGB) spielen eine zentrale Rolle bei Vertragsabschlüssen im Internet.</p>`,
    subsections: [
      {
        id: 'internet-2-agb-schema',
        title: 'Prüfungsschema zu Allgemeinen Geschäftsbedingungen',
        content: `<ol class="list-decimal pl-6 space-y-3">
  <li>
    <strong>Handelt es sich um AGB?</strong>
    <p class="mt-1"><span class="paragraph-ref">§ 305 Abs. 1 BGB</span>, ggf. unter Beachtung von <span class="paragraph-ref">§ 310 Abs. 3 BGB</span></p>
  </li>
  <li>
    <strong>Sind die AGB Bestandteil des Vertrags?</strong>
    <p class="mt-1"><span class="paragraph-ref">§ 305 Abs. 2 BGB</span>, ggf. unter Beachtung von <span class="paragraph-ref">§§ 305a und 310 Abs. 1 BGB</span></p>
  </li>
  <li>
    <strong>Liegen individuelle Vertragsabreden vor?</strong>
    <p class="mt-1">Vorrang gem. <span class="paragraph-ref">§ 305b BGB</span></p>
  </li>
  <li>
    <strong>Bestehen Zweifel bei der Auslegung?</strong>
    <p class="mt-1"><span class="paragraph-ref">§ 305c Abs. 2 BGB</span> (Unklarheitenregel: Auslegung zu Lasten des Verwenders)</p>
  </li>
  <li>
    <strong>Ist die betreffende Klausel überraschend?</strong>
    <p class="mt-1"><span class="paragraph-ref">§ 305c Abs. 1 BGB</span> (überraschende Klauseln werden nicht Vertragsbestandteil)</p>
  </li>
  <li>
    <strong>Liegt ein (inhaltlicher) Unwirksamkeitsgrund vor?</strong>
    <p class="mt-1">Prüfungsreihenfolge (vom Speziellen zum Allgemeinen):</p>
    <ul class="list-disc pl-6 mt-1 space-y-1">
      <li><strong><span class="paragraph-ref">§ 309 BGB</span></strong> &ndash; Klauselverbote ohne Wertungsmöglichkeit</li>
      <li><strong><span class="paragraph-ref">§ 308 BGB</span></strong> &ndash; Klauselverbote mit Wertungsmöglichkeit</li>
      <li><strong><span class="paragraph-ref">§ 307 Abs. 2 BGB</span></strong> &ndash; Generalklausel (besondere Ausprägungen)</li>
      <li><strong><span class="paragraph-ref">§ 307 Abs. 1 BGB</span></strong> &ndash; Generalklausel (allgemein)</li>
    </ul>
  </li>
</ol>
<div class="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm">
  <strong>Beachte:</strong> <span class="paragraph-ref">§ 310 Abs. 1 und Abs. 2 BGB</span>: §§ 308, 309 BGB gelten nicht im unternehmerischen Verkehr, jedoch indizielle Wirkung über <span class="paragraph-ref">§ 307 BGB</span>.
</div>`
      }
    ]
  },
  {
    id: 'vertragsabschluesse-internet-3',
    topicNumber: 16,
    title: 'Vertragsabschlüsse im Internet III',
    content: `<p>Das Widerrufsrecht bei Fernabsatzverträgen ist in <span class="paragraph-ref">§§ 355 ff. BGB</span> i.V.m. <span class="paragraph-ref">§§ 312g, 312c ff. BGB</span> geregelt.</p>`,
    subsections: [
      {
        id: 'internet-3-widerrufsrecht',
        title: 'Widerrufsrecht bei Fernabsatzverträgen',
        content: `<p><strong>Widerrufsfrist:</strong> 14 Tage (<span class="paragraph-ref">§ 355 Abs. 2 BGB</span>), bei fehlender oder fehlerhafter Belehrung: <strong>12 Monate und 14 Tage</strong> (<span class="paragraph-ref">§ 356 Abs. 3 S. 2 BGB</span>)</p>
<p class="mt-3"><strong>Ausnahmen vom Widerrufsrecht (<span class="paragraph-ref">§ 312g Abs. 2 BGB</span>):</strong></p>
<ul class="list-disc pl-6 space-y-1 mt-1">
  <li>Waren, die nach Kundenspezifikation angefertigt werden (Nr. 1)</li>
  <li>Schnell verderbliche Waren (Nr. 2)</li>
  <li>Versiegelte Waren, Gesundheitsschutz/Hygiene (Nr. 3)</li>
  <li>Audio-/Videoaufzeichnungen oder Computersoftware in versiegelter Packung, wenn Versiegelung entfernt (Nr. 6)</li>
  <li>Digitale Inhalte (nicht auf körperlichem Datenträger), wenn Ausführung begonnen hat (Nr. 13)</li>
</ul>`
      },
      {
        id: 'internet-3-pflichten',
        title: 'Pflichten im elektronischen Geschäftsverkehr (§ 312i BGB)',
        content: `<ul class="list-disc pl-6 space-y-1">
  <li>Angemessene, wirksame und zugängliche technische Mittel zur Erkennung und Berichtigung von Eingabefehlern</li>
  <li>Rechtzeitige Informationserteilung (AGB, Vertragsbestimmungen)</li>
  <li>Unverzügliche Bestätigung des Zugangs der Bestellung</li>
  <li>Möglichkeit des Abrufs und der Speicherung der Vertragsbestimmungen</li>
</ul>`
      },
      {
        id: 'internet-3-button',
        title: 'Button-Lösung (§ 312j Abs. 3 BGB)',
        content: `<p>Bei Verbraucherverträgen im elektronischen Geschäftsverkehr muss der Unternehmer die Bestellsituation so gestalten, dass der Verbraucher mit seiner Bestellung <strong>ausdrücklich bestätigt</strong>, dass er sich zu einer Zahlung verpflichtet.</p>
<p class="mt-2">Die Schaltfläche muss gut lesbar mit nichts anderem als den Worten <strong>&bdquo;zahlungspflichtig bestellen&ldquo;</strong> oder einer entsprechenden eindeutigen Formulierung beschriftet sein.</p>`
      }
    ]
  },
  {
    id: 'domain-probleme',
    topicNumber: 17,
    title: 'Domain Probleme',
    content: `<p>Bei Konflikten um Domainnamen stehen verschiedene Anspruchsgrundlagen zur Verfügung. Die DENIC eG als zentrale Registrierungsstelle für .de-Domains führt keine inhaltliche Prüfung der Domainanmeldungen durch.</p>`,
    subsections: [
      {
        id: 'domain-anspruchsgrundlagen',
        title: 'Mögliche Anspruchsgrundlagen bei Domainstreitigkeiten',
        content: `<table class="w-full text-sm border-collapse my-4">
  <thead><tr class="bg-gray-100">
    <th class="border border-gray-300 px-3 py-2 text-left">Anspruchsgrundlage</th>
    <th class="border border-gray-300 px-3 py-2 text-left">Anwendungsfall</th>
  </tr></thead>
  <tbody>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 14 MarkenG</span></strong></td><td class="border border-gray-300 px-3 py-2">Verletzung fremder <strong>Marken</strong></td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 15 MarkenG</span></strong></td><td class="border border-gray-300 px-3 py-2">Verletzung fremder <strong>geschäftlicher Kennzeichen</strong></td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 12 BGB</span></strong></td><td class="border border-gray-300 px-3 py-2">Namensschutz, i.V.m. <span class="paragraph-ref">§§ 823, 1004 BGB</span></td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 3 Abs. 1 UWG</span></strong></td><td class="border border-gray-300 px-3 py-2">Kanalisierung von Kundenströmen (z.B. &bdquo;Kopfschmerz.de&ldquo;)</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 3 Abs. 1 UWG</span></strong></td><td class="border border-gray-300 px-3 py-2">Alleinstellungsbehauptung, Wecken von Erwartungen</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 4 Nr. 4 UWG</span></strong></td><td class="border border-gray-300 px-3 py-2">Gezielte Mitbewerberbehinderung</td></tr>
    <tr><td class="border border-gray-300 px-3 py-2"><strong><span class="paragraph-ref">§ 37 Abs. 2 HGB</span></strong></td><td class="border border-gray-300 px-3 py-2">Firmennamensschutz</td></tr>
  </tbody>
</table>`
      },
      {
        id: 'domain-streitigkeiten',
        title: 'Typische Domainstreitigkeiten',
        content: `<h4 class="font-semibold mt-2 mb-2">1. Namens- und Kennzeichenrechtliche Konflikte</h4>
<ul class="list-disc pl-6 space-y-1">
  <li>Registrierung einer Domain, die den Namen oder die Marke eines Dritten enthält</li>
  <li><strong>Cybersquatting/Domaingrabbing:</strong> Registrierung bekannter Marken als Domain mit dem Ziel der Weiterveräußerung</li>
  <li><strong>Typosquatting:</strong> Registrierung von Tippfehler-Domains bekannter Marken</li>
</ul>
<h4 class="font-semibold mt-4 mb-2">2. Wettbewerbsrechtliche Konflikte</h4>
<ul class="list-disc pl-6 space-y-1">
  <li>Kanalisierung von Kundenströmen durch beschreibende Domains</li>
  <li>Irreführende Alleinstellungsbehauptungen durch Domainwahl</li>
  <li>Gezielte Behinderung von Mitbewerbern</li>
</ul>
<h4 class="font-semibold mt-4 mb-2">3. Namensrechtliche Konflikte (§ 12 BGB)</h4>
<ul class="list-disc pl-6 space-y-1">
  <li><strong>Gleichnamigenproblematik:</strong> Mehrere berechtigte Namensträger beanspruchen dieselbe Domain</li>
  <li><strong>Prioritätsprinzip:</strong> &bdquo;First come, first served&ldquo; bei der Domainregistrierung</li>
  <li>Aber: Bekannte Namen/Marken können Vorrang genießen</li>
</ul>`
      },
      {
        id: 'domain-denic',
        title: 'DENIC-Verfahren',
        content: `<p>Die DENIC eG als zentrale Registrierungsstelle für .de-Domains führt <strong>keine inhaltliche Prüfung</strong> der Domainanmeldungen durch. Streitigkeiten sind auf dem Rechtsweg zu klären.</p>`
      }
    ]
  }
]
