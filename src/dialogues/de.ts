import type { Script } from "./script"

/** All dialogues in German: to learn in the German course, as the translation in the others. The order of the lines is the same everywhere. */
export default {
  topics: {
    basics: "Erste Schritte",
    starter: "Erste Gespräche",
    children: "Kinder und Eltern",
    teens: "Jugend und Freunde",
    partners: "Zu zweit",
    home: "Haushalt und Körperpflege",
    food: "Essen und Einkaufen",
    leisure: "Hobbys und Freizeit",
    town: "Arbeit und Erledigungen",
    travel: "Verkehr und Urlaub",
    health: "Gesundheit und Arztbesuche",
    plans: "Probleme und Pläne",
    opinions: "Meinungen und Argumente",
  },
  /** Its name and title, then the six lines. The teacher says every other one. */
  scenes: `
basic-name | Wie heißt du?
Hallo!
Hallo!
Wie heißt du?
Ich heiße Sascha.
Und ich heiße {teacher}!
Freut mich sehr!

basic-how | Wie geht’s?
Hallo! Wie geht’s?
Gut! Und dir?
Mir geht es gut.
Super!
Also, tschüss!
Tschüss!

basic-from | Woher kommst du?
Woher kommst du?
Ich komme aus Deutschland. Und du?
Ich komme aus Russland.
Aus Moskau?
Ja, aus Moskau.
Toll!

basic-live | Wo wohnst du?
Wo wohnst du?
Ich wohne in Berlin. Und du?
Und ich wohne in Moskau.
Ist das eine große Stadt?
Ja, sehr groß!
Wie interessant!

basic-age | Wie alt bist du?
Wie alt bist du?
Ich bin zwanzig. Und du?
Ich bin dreißig.
Wirklich?
Ja! Wann ist dein Geburtstag?
Im Mai.

basic-job | Was machst du beruflich?
Was machst du beruflich?
Ich bin Arzt. Und du?
Ich bin Lehrerin.
Gefällt es dir?
Ja, sehr! Und dir?
Mir auch!

basic-family | Geschwister
Hast du einen Bruder?
Ja, habe ich.
Wie heißt er?
Er heißt Iwan.
Und eine Schwester?
Nein, ich habe keine Schwester.

basic-like | Tee oder Kaffee?
Magst du Kaffee?
Ja, mag ich. Und du?
Nein, ich mag Tee.
Und magst du Musik?
Ja, sehr gern!
Ich auch!

basic-this | Was ist das?
Was ist das?
Das ist ein Buch.
Und wer ist das?
Das ist mein Freund.
Ist er Russe?
Ja, er kommt aus Moskau.

basic-speak | Sprichst du Russisch?
Sprichst du Russisch?
Ja, ich spreche ein bisschen.
Verstehst du mich?
Ja, ich verstehe.
Sehr gut!
Danke!

basic-polite | Höflich grüßen
Guten Tag! Wie heißen Sie?
Ich heiße Sascha.
Woher kommen Sie?
Ich komme aus Deutschland.
Sie sprechen gut Russisch!
Vielen Dank!

basic-bye | Sich verabschieden
Ich muss nach Hause.
Schon? Wie schade!
Sehen wir uns morgen?
Ja, natürlich!
Auf Wiedersehen!
Tschüss! Schönen Abend!

cafe | Im Café
Guten Morgen!
Die Speisekarte, bitte.
Natürlich, hier ist die Speisekarte.
Einen Cappuccino, bitte.
Zum Mitnehmen oder hier?
Hier, danke!

hello | Kennenlernen
Hallo, ich bin {teacher}!
Freut mich sehr!
Woher kommst du?
Ich komme aus Deutschland.
Oh, ich spreche auch Deutsch!
Und ich lerne Russisch.

metro | Zur U-Bahn
Kann ich Ihnen helfen?
Ja, wo ist hier die U-Bahn?
Gehen Sie geradeaus bis zum Park.
Und dann nach rechts?
Nein, nach links zur Brücke.
Vielen Dank!

market | Auf dem Markt
Probieren Sie einen Apfel!
Das ist aber süß!
Wie viel soll ich Ihnen abwiegen?
Ein Kilo, bitte.
Das macht zweihundert Rubel.
Kann ich mit Karte zahlen?

weather | Wochenendpläne
Gehen wir morgen in den Park?
Morgen soll es regnen.
Wie schade!
Wie wäre es mit einem Museumsbesuch?
Tolle Idee!
Dann bis morgen!

station | Eine Fahrkarte kaufen
Wohin fahren Sie?
Eine Fahrkarte nach Moskau, bitte.
Für heute oder morgen?
Für heute, wenn möglich.
Es gibt noch einen Fensterplatz!
Perfekt, den nehme ich!

kid-snack | Hunger und Durst
Mama, ich habe Hunger.
Möchtest du eine Banane?
Ja, und ich habe auch Durst.
Wasser oder Saft?
Wasser, bitte.
Hier, das ist dein Becher.

kid-toilet | Ich muss aufs Klo
Papa, ich muss aufs Klo.
Kannst du warten?
Nein, ich muss ganz dringend!
Da drüben ist eine Toilette.
Kommst du mit?
Klar, gib mir die Hand.

kid-cold | Kalte Hände
Mama, mir ist kalt.
Sind deine Hände kalt?
Ja, wo sind meine Fäustlinge?
In deiner Jackentasche.
Oh, hier ist nur einer!
Und den anderen habe ich!

kid-tired | Zu müde zum Laufen
Papa, ich bin müde.
Willst du dich ausruhen?
Nimm mich bitte auf den Arm.
Komm, ich trage dich.
Ist es noch weit bis nach Hause?
Nein, wir sind schon fast da.

kid-dark | Angst im Dunkeln
Papa, ich habe Angst.
Wovor hast du Angst?
Da ist jemand hinter der Tür.
Schau, das ist unser Kater.
Lässt du das Licht im Flur an?
Ja, ich bin ganz in der Nähe.

kid-comfort | Oma fehlt mir
Mama, ich bin traurig.
Soll ich dich in den Arm nehmen?
Ja, ich vermisse Oma.
Rufen wir sie doch an.
Jetzt gleich?
Ja, sie ist schon zu Hause.

kid-blocks | Einen Turm bauen
Papa, spielen wir zusammen?
Bauen wir einen Turm!
Gib mir den roten Bauklotz.
Und wo soll der blaue hin?
Hierhin, ganz nach oben!
Wow, ist der hoch!

kid-fall | Sturz auf dem Spielplatz
Mama, ich bin hingefallen!
Wo tut es weh?
Hier, am Knie.
Darf ich mal schauen?
Ja, aber sei vorsichtig.
Gut, ich passe auf.

kid-school | Nach der Schule
Wie war dein Tag in der Schule?
Gut, wir haben heute gemalt.
Was hast du gemalt?
Unser Haus und unseren Garten.
Und bin ich das auf dem Fahrrad?
Ja, und daneben ist Mama!

kid-sorry | Sich entschuldigen
Papa, es tut mir leid.
Was ist passiert?
Ich habe deine Tasse kaputtgemacht.
Hast du dich geschnitten?
Nein, das war keine Absicht.
Schon gut, ich räume das selbst weg.

kid-boundary | Hör bitte auf
Mama, kitzel mich nicht!
Gut, das mache ich nicht mehr.
Das mag ich nicht.
Danke, dass du es mir sagst.
Lesen wir lieber was?
Klar, such dir ein Buch aus.

kid-bedtime | Noch eine Geschichte
Zeit fürs Bett, mein Schatz.
Mama, darf ich noch ein Märchen hören?
Na gut, aber nur ein kurzes.
Dann das mit dem Hasen!
Gut, kuschel dich unter die Decke.
Bleib noch ein bisschen bei mir.

kid-outside | Darf ich raus?
Papa, darf ich in den Hof?
Wer spielt denn da?
Lena und ihr Bruder.
Gut, aber setz deine Mütze auf.
Wann soll ich nach Hause kommen?
Komm bis sechs nach Hause.

kid-angry | Sich abwechseln
Mama, ich bin wütend!
Was ist denn los?
Mascha hat mein Spielzeugauto genommen!
Wie wäre es, wenn ihr euch abwechselt?
Darf ich anfangen?
Frag Mascha.

teen-maths | Eine schwere Matheaufgabe
Papa, hilfst du mir bei Mathe?
Wo kommst du nicht weiter?
Ich kriege die letzte Aufgabe nicht hin.
Lesen wir sie zusammen.
Ach, hier muss ich teilen!
Genau, jetzt probier es selbst.

teen-test | Angst vor der Klassenarbeit
Mama, morgen schreiben wir eine Arbeit.
In Geschichte?
Ja, ich bin total nervös.
Soll ich dich abfragen?
Ja, aber lass die Jahreszahlen weg.
Also gut, wer hat Sankt Petersburg gegründet?

teen-phone | Mein Akku ist fast leer
Hast du ein Ladegerät?
Ja, im Rucksack.
Leihst du es mir kurz?
Klar, ist dein Akku fast leer?
Ja, noch zwei Prozent.
Dann setz dich hierhin, hier ist eine Steckdose.

teen-plans | Treffen nach der Schule
Hast du nach der Schule Zeit?
Bis fünf, wieso?
Wollen wir Pizza holen?
Gerne, wo treffen wir uns?
Um drei am Eingang.
Abgemacht, schreib mir!

teen-dance | Tanzen ausprobieren
Papa, ich will zum Tanzen!
Wann ist der Unterricht?
Mittwochs und freitags.
Und was ist mit Schwimmen?
Schwimmen ist jetzt dienstags.
Dann melden wir dich an!

teen-game | Noch eine Runde
Es ist schon spät, mach den Computer aus.
Darf ich noch eine Runde spielen?
Um wie viel Uhr stehst du morgen auf?
Um sieben, wie immer.
Dann noch zehn Minuten.
Gut, ich stelle mir einen Timer.

teen-crush | Ich mag Dima
Mama, darf ich dir ein Geheimnis verraten?
Natürlich, ich höre zu.
Ich mag Dima.
Der aus deiner Klasse?
Ja, aber ich traue mich nicht, mit ihm zu reden.
Sag ihm doch einfach mal Hallo!

teen-friends | Sich wieder vertragen
Bist du sauer auf mich?
Ja, du bist gestern nicht gekommen.
Tut mir leid, ich habe unser Treffen vergessen.
Ich habe eine halbe Stunde gewartet.
Vertragen wir uns wieder?
Gut, aber ruf nächstes Mal an.

teen-privacy | Ein Foto für den Gruppenchat
Schau mal, was für ein tolles Foto!
Darf ich es in den Gruppenchat schicken?
Lieber nicht.
Gefällt es dir nicht?
Doch, aber das ist privat.
Okay, ich zeige es niemandem.

teen-money | Sparen für Kopfhörer
Worauf sparst du?
Auf neue Kopfhörer.
Wie viel fehlt dir noch?
Fünfhundert Rubel.
Willst du dein Taschengeld heute haben?
Ja, dann reicht es genau!

couple-morning | Wie hast du geschlafen?
Wie hast du geschlafen?
Gut, und du?
Ich bin früh aufgewacht.
Wegen der Katze?
Ja, sie saß auf mir!
Sie will auch frühstücken.

couple-day | Nach der Arbeit
Hallo, wie war dein Tag?
Es gab viel zu tun.
Bist du müde?
Ein bisschen. Wie geht’s dir?
Ich war heute früh fertig.
Toll, der ganze Abend gehört uns!

couple-late | Ich komme später
Hallo, ich komme etwas später.
Bist du noch im Büro?
Nein, ich bin schon unterwegs.
Soll ich auf dich warten?
Warte nicht, iss ruhig ohne mich.
Gut, ich hebe dir Suppe auf.

couple-quiet | Etwas Ruhe
Ich bin heute völlig erledigt.
Möchtest du reden?
Später. Jetzt brauche ich Ruhe.
Gut, ich mache die Musik aus.
Bleib kurz bei mir sitzen, ja?
Klar, ich bin bei dir.

couple-date | Ein Abend zu zweit
Hast du am Freitag Zeit?
Ja, wieso?
Lass uns zu zweit ausgehen.
Vielleicht ins Kino?
Gern, ich kaufe die Karten.
Und ich suche den Film aus!

couple-keys | Schlüssel gesucht
Hast du meine Schlüssel gesehen?
Schau in deiner Tasche nach.
Da sind sie nicht.
Und in deiner Manteltasche?
Gefunden, hier sind sie!
Und wo sind jetzt meine?

couple-listen | Ein Missverständnis
Warum sagst du nichts?
Hast du etwas zu mir gesagt?
Ja, ich habe wegen Samstag gefragt.
Entschuldige, ich habe dich nicht gehört.
Gehen wir zu deinen Eltern?
Ja, sie erwarten uns um drei.

couple-affection | Du hast mir gefehlt
Endlich bist du zu Hause!
Ich freue mich so, dich zu sehen!
Du hast mir gefehlt.
Nimmst du mich in den Arm?
Komm zu mir.
Ich liebe dich.

home-wake | Zeit zum Aufstehen
Guten Morgen, Zeit zum Aufstehen!
Ist es schon sieben?
Ja, der Wecker hat schon geklingelt.
Noch fünf Minuten, ja?
Und wenn wir zu spät kommen?
Gut, ich stehe auf!

home-dress | Anziehen
Mama, was soll ich anziehen?
Zieh eine Jeans und einen Pullover an.
Mein Pullover kratzt.
Dann nimm dein Sweatshirt.
Und wo sind meine Socken?
In der obersten Schublade.

home-hands | Hände waschen
Komm, wir waschen uns die Hände.
Papa, wo ist die Seife?
Links vom Wasserhahn.
Oh, das Wasser ist kalt!
Gleich kommt warmes Wasser.
Ja, jetzt ist es gut!

home-teeth | Zähne putzen
Mama, ist das meine Zahnbürste?
Nein, deine ist blau.
Oh, die Zahnpasta ist alle!
Hier ist eine neue Tube.
Putzen wir zusammen Zähne?
Klar, machen wir das zusammen!

home-shower | Duschen
Gehst du jetzt duschen?
Ja, ich beeile mich.
Ich muss mir auch die Haare waschen.
Ist noch Shampoo da?
Ja, im Regal hinter dem Duschgel.
Ich sehe es, danke!

home-bath | Badezeit
Das Bad ist fertig!
Kann ich Badeschaum haben?
Klar, aber nur ein bisschen.
Wo ist meine Ente?
Schau mal, sie ist unter dem Handtuch!
Hurra, jetzt schwimmen wir!

home-laundry | Wäsche waschen
Wäschst du heute Wäsche?
Ja, erst mal nur Weißes.
Ich habe ein weißes Hemd.
Leg es in die Waschmaschine.
Danach hänge ich die Wäsche auf, ja?
Prima, danke!

home-clean | Die Wohnung putzen
Lass uns die Wohnung putzen.
Gerne, ich sauge Staub.
Und ich wische Staub.
Wischen wir auch den Boden?
Ja, aber nur in der Küche.
Dann hole ich den Eimer.

home-tidy | Aufräumen
Hilfst du mir, das Spielzeug wegzuräumen?
Ja, ich sammle die Spielzeugautos ein.
Leg sie in die Kiste.
Und wohin mit den Büchern?
Ins unterste Regalfach.
Fertig, jetzt ist es ordentlich!

home-rubbish | Den Müll rausbringen
Bringst du auf dem Weg nach draußen den Müll raus?
Ja, wo ist der Beutel?
Unter der Spüle.
Soll ich die Flaschen auch mitnehmen?
Nein, Glas kommt extra.
Alles klar, dann gehe ich jetzt!

food-breakfast | Frühstück
Was möchtest du zum Frühstück?
Kann ich Haferbrei mit Milch haben?
Klar, wir haben Haferflocken.
Haben wir eine Banane?
Ja, soll ich sie dir klein schneiden?
Ja, direkt in den Brei!

food-lunch | Mittagspause
Gehen wir Mittag essen?
Gerne, ich habe schon Hunger.
Wie wäre es mit der Kantine?
Was gibt’s da heute?
Hühnersuppe und Fisch mit Reis.
Super, ich esse gern Fisch!

food-dinner | Abendessen zu Hause
Gibt’s bald Abendessen?
Ja, die Kartoffeln sind schon fertig.
Ist das Fleisch noch im Ofen?
Ja, noch ungefähr zehn Minuten.
Dann mache ich einen Salat.
Prima, ich habe gerade Gurken gekauft.

food-tea | Eine Tasse Tee
Möchtest du Tee?
Ja, mit Zitrone, bitte.
Schwarzen oder grünen?
Grünen, ohne Zucker.
Ich stelle gleich den Wasserkocher an.
Und ich habe Kekse!

food-groceries | Lebensmittel einkaufen
Was steht auf unserer Liste?
Milch, Eier und Käse.
Die Milch habe ich schon.
Nimm noch zehn Eier mit.
Welchen Käse nehmen wir?
Nehmen wir den hier, der ist im Angebot.

food-checkout | An der Kasse
Haben Sie eine Kundenkarte?
Nein, nehmen Sie Bargeld?
Ja, das macht fünfhundert Rubel.
Hier sind tausend.
Hier ist Ihr Wechselgeld. Möchten Sie den Bon?
Ja, danke, auf Wiedersehen!

food-bakery | Beim Bäcker
Haben Sie frisches Brot?
Ja, hier ist Roggenbrot, noch warm.
Einen Laib, bitte.
Soll ich Ihnen das Brot schneiden?
Ja, und noch zwei Brötchen.
Bitte schön!

food-restaurant | Im Restaurant bestellen
Möchten Sie schon bestellen?
Ja, für mich das Hähnchen mit Gemüse.
Welche Soße möchten Sie?
Geht es auch ohne Soße?
Natürlich. Was möchten Sie trinken?
Ein Glas stilles Wasser, bitte.

food-bill | Nach der Rechnung fragen
Die Rechnung, bitte.
Zusammen oder getrennt?
Zusammen, ich zahle für alle.
Gut, das macht zweitausend Rubel.
Hier ist das Geld, stimmt so.
Vielen Dank, kommen Sie bald wieder!

food-pizza | Pizza am Telefon bestellen
Guten Tag, kann ich eine Pizza bestellen?
Ja, sollen wir liefern?
Ja, eine große Pizza mit Pilzen.
Ihre Adresse, bitte.
Friedensstraße fünf, Wohnung drei.
Gut, wir liefern in einer halben Stunde.

food-courier | Der Lieferdienst ist da
Hier ist der Lieferdienst. Wo ist bitte Ihr Eingang?
Der zweite Eingang, neben der Apotheke.
Ich sehe ihn, aber die Tür ist zu.
Ich mache gleich auf.
In welchen Stock soll ich kommen?
In den dritten, wir haben einen Aufzug.

food-cooking | Zusammen kochen
Hilfst du mir, Suppe zu kochen?
Klar, was soll ich machen?
Schäl die Karotte, ich schneide die Zwiebel.
Wo ist das Messer?
Auf dem Brett, neben dem Topf.
Gefunden, los geht’s!

food-table | Den Tisch decken
Deckst du den Tisch?
Klar, wie viele Teller brauchen wir?
Vier, Oma kommt auch.
Brauchen wir Löffel oder Gabeln?
Beides.
Gut, ich lege auch Servietten hin.

food-dishes | Abspülen
Wer spült heute ab?
Ich bin dran, ruh dich aus.
Ich trockne wenigstens die Tassen ab.
Gut, hier ist ein trockenes Tuch.
Kommen die sauberen Tassen in den Schrank?
Ja, danke für die Hilfe!

free-park | Ein Spaziergang im Park
Gehen wir im Park spazieren?
Zu Fuß oder mit dem Fahrrad?
Lieber zu Fuß, am Fluss entlang.
Schau mal, da sind Enten!
Und kleine Entenküken!
Setzen wir uns auf die Bank.

free-weather | Über das Wetter reden
Wie ist es draußen?
Sonnig, aber sehr windig.
Wie viel Grad sind es?
Nur zehn.
Dann nehme ich meine Jacke mit.
Und einen Schirm, für heute Abend ist Regen angesagt.

free-sofa | Einfach entspannen
Was machen wir heute Abend?
Lass uns einfach zu Hause entspannen.
Dann ab aufs Sofa!
Rutschst du ein Stück?
Klar, hier ist eine Decke für dich.
Ist das gemütlich!

free-guitar | Gitarre spielen
Papa, kann ich deine Gitarre nehmen?
Nimm sie, sie ist schon gestimmt.
Zeigst du mir einen Akkord?
Ja, setz den Finger hierhin.
Oh, die Saite klingt gar nicht!
Versuch’s noch mal, etwas fester.

free-piano | Am Klavier
Mama, spielen wir zusammen Klavier?
Gern, du spielst die Melodie.
Ich spiele noch langsam.
Schon gut, ich warte.
Mit welcher Taste soll ich anfangen?
Mit dieser weißen Taste hier.

free-tv | Fernsehen
Was läuft heute im Fernsehen?
Eine neue Folge unserer Serie.
Wo ist die Fernbedienung?
Unter dem Kissen, links.
Mach bitte die Untertitel an.
Fertig, es geht gerade los!

free-radio | Radio hören
Soll ich das Radio anmachen?
Ja, gleich kommen die Nachrichten.
Oh, ich kenne dieses Lied!
Wer singt da?
Ich weiß es nicht mehr, mach mal lauter.
Hör mal, was für schöne Musik!

free-dog | Mit dem Hund raus
Warst du schon mit dem Hund draußen?
Nein, ich suche die Leine.
Sie hängt an der Tür.
Kommst du mit?
Ja, ich nehme den Ball mit.
Den hat schon der Hund!

free-guest | Freunde einladen
Kommst du am Sonntag bei uns vorbei?
Sehr gern, um wie viel Uhr?
So gegen fünf.
Was soll ich mitbringen?
Vielleicht etwas zum Tee?
Dann backe ich einen Kuchen!

town-clothes | Kleidung anprobieren
Kann ich dieses Hemd anprobieren?
Natürlich, die Umkleide ist rechts.
Es ist mir etwas zu klein.
Soll ich eine Nummer größer holen?
Ja, am liebsten ein blaues.
Hier, probieren Sie dieses an.

town-post | Auf der Post
Ich möchte ein Paket verschicken.
In welche Stadt?
Nach Kasan, hier ist die Adresse.
Haben Sie die Postleitzahl?
Ja, unten unter der Adresse.
Alles richtig, hier ist Ihr Beleg.

town-hair | Beim Friseur
Wie soll ich Ihnen die Haare schneiden?
Etwas kürzer, bitte.
Soll ich zwei Zentimeter abschneiden?
Ja, aber bitte den Pony so lassen.
Schauen Sie in den Spiegel, passt es so?
Ja, das gefällt mir sehr!

town-work | Eine Frage bei der Arbeit
Hast du kurz Zeit?
Ja, was gibt’s?
Ich finde Annas E-Mail nicht.
Ich leite sie dir gleich weiter.
Sie ist schon da, danke!
Gern, bis zum Mittagessen.

town-neighbor | Unter Nachbarn
Guten Abend, sind Sie morgen zu Hause?
Ja, bis zum Mittagessen.
Könnten Sie mein Paket annehmen?
Natürlich, wann kommen Sie zurück?
Gegen sechs, vielen Dank!
Dann kommen Sie nach sechs vorbei.

town-repeat | Noch einmal, bitte
Entschuldigung, ich spreche nicht so gut Russisch.
Kein Problem, ich verstehe Sie.
Können Sie das langsamer wiederholen?
Der Eingang ist um die Ecke.
Was heißt „um die Ecke“?
Sehen Sie das Haus? Biegen Sie dahinter ab.

trip-bus | Mit dem Bus ins Zentrum
Fährt dieser Bus ins Zentrum?
Ja, steigen Sie ein!
Wo muss ich aussteigen?
An der Haltestelle Friedensplatz.
Ist es noch weit?
Nein, nur drei Haltestellen.

trip-tram | Auf die Straßenbahn warten
Welche Straßenbahn brauchen wir?
Wir brauchen die Fünf.
Und wann kommt sie?
Laut Fahrplan in zehn Minuten.
Schau mal, da ist sie schon!
Was für ein Glück!

trip-taxi | Im Taxi
Zum Bahnhof, bitte.
Haben Sie es eilig?
Ja, mein Zug fährt in einer Stunde.
Keine Sorge, wir schaffen das.
Können Sie mich am Haupteingang absetzen?
Natürlich, da ist schon der Bahnhof!

trip-platform | Den richtigen Zug finden
Von welchem Gleis fährt der Zug nach Tula?
Von Gleis zwei.
Und wo ist Wagen sechs?
Dort drüben, am Ende des Zuges.
Habe ich noch Zeit, Wasser zu kaufen?
Ja, Sie haben noch zwanzig Minuten.

trip-metro | In der U-Bahn umsteigen
Fahren wir ohne Umsteigen?
Nein, wir müssen umsteigen.
An welcher Station?
An der nächsten, in die rote Linie.
Oh, steigen wir schon aus?
Ja, nimm meine Hand.

trip-holiday | Urlaub planen
Wohin fahren wir in den Urlaub?
Ich will ans Meer!
Wie wäre es mit Sotschi?
Gerne! Wann denn?
Im Juni, für eine Woche.
Dann suche ich mal ein Hotel.

trip-packing | Koffer packen
Hast du schon deinen Koffer gepackt?
Fast. Wo ist meine kurze Hose?
Auf dem Stuhl, unter dem T-Shirt.
Und hast du die Reisepässe eingepackt?
Oh, das hätte ich fast vergessen!
Steck sie in die Tasche.

trip-checkin | Check-in am Flughafen
Wohin fliegen Sie?
Nach Berlin. Hier ist mein Reisepass.
Haben Sie Gepäck?
Nur Handgepäck.
Hier ist Ihre Bordkarte.
Danke, einen schönen Tag noch!

trip-gate | Am Gate
Geht es hier zum Flug nach Kasan?
Nein, das Gate hat sich geändert.
Welches Gate ist es jetzt?
Gate acht, neben dem Café.
Hat das Boarding schon angefangen?
Noch nicht, Sie haben noch Zeit.

trip-flight | Im Flugzeug
Kann ich ein Glas Wasser bekommen?
Natürlich. Mit oder ohne Kohlensäure?
Ohne Kohlensäure, bitte.
Hier ist Ihr Wasser.
Wie lange fliegen wir noch?
Noch eine halbe Stunde, dann sind wir da!

trip-bag | Gepäck vermisst
Mein Koffer ist nicht auf dem Gepäckband.
Welche Farbe hat er?
Blau, mit einem gelben Band.
Zeigen Sie mir bitte Ihren Gepäckanhänger.
Hier ist er. Rufen Sie mich an?
Ja, hinterlassen Sie bitte Ihre Nummer.

trip-hotel | Ankunft im Hotel
Guten Abend, ich habe reserviert.
Auf welchen Namen?
Anna Belowa, für zwei Nächte.
Hier ist Ihr Zimmerschlüssel.
In welchem Stock ist das Zimmer?
Im dritten Stock, der Aufzug ist rechts.

trip-beach | Ein Tag am Strand
Wo breiten wir das Handtuch aus?
Setzen wir uns in den Schatten, unter den Sonnenschirm.
Ui, ist der Sand heiß!
Gehen wir baden!
Ist das Wasser warm?
Ja, und es gibt kaum Wellen.

trip-boat | Eine Bootsfahrt
Wann legt das Boot ab?
Um drei Uhr.
Wie lange dauert die Fahrt?
Eine Stunde. Wir fahren bis zur Insel und zurück.
Dann zwei Fahrkarten, bitte.
Hier sind Ihre Fahrkarten. Gute Fahrt!

trip-sights | Die Altstadt erkunden
Was für eine schöne Altstadt!
Siehst du den Turm auf dem Hügel?
Ja, kann man da hoch?
Klar, da ist eine Treppe.
Schau mal, von hier sieht man den Fluss!
Machen wir ein Foto!

care-cold | Mir geht’s nicht gut
Wie fühlst du dich?
Nicht so gut. Ich habe Schnupfen.
Hast du auch Halsschmerzen?
Ja, und meine Stimme ist weg.
Soll ich ein bisschen bei dir bleiben?
Ja, dann fühle ich mich besser.

care-appointment | Einen Termin vereinbaren
Ich möchte einen Arzttermin vereinbaren.
Passt es Ihnen am Freitag?
Ginge es auch früher?
Morgen früh um neun ist noch etwas frei.
Das passt mir, danke!
Dann bis morgen!

care-clinic | In der Arztpraxis
Guten Tag, ich habe einen Termin.
Ihr Nachname?
Iwanow. Ich bin zum ersten Mal hier.
Hier ist ein Formular. Füllen Sie es bitte aus.
Wo soll ich danach warten?
Im Flur, vor Zimmer fünf.

care-doctor | Beim Arzt
Was tut Ihnen weh?
Ich habe Kopfschmerzen.
Wie lange tut es schon weh?
Seit gestern Abend.
Haben Sie Fieber?
Nein, ich habe heute Morgen gemessen.

care-allergy | Über Allergien sprechen
Haben Sie eine Allergie?
Ja, gegen Katzen.
Was passiert, wenn eine Katze in der Nähe ist?
Ich niese und meine Augen jucken.
Haben Sie zu Hause eine Katze?
Nein, meine Schwester hat eine.

care-pharmacy | In der Apotheke
Haben Sie Fieberthermometer?
Ja, hier ist ein digitales.
Ist die Batterie schon drin?
Ja. Sonst noch etwas?
Und noch eine Packung Pflaster, bitte.
Bitte sehr. Hier sind zehn Stück drin.

care-dentist | Beim Zahnarzt
Ich habe Zahnschmerzen.
Welcher Zahn genau?
Der hier, unten links.
Öffnen Sie bitte den Mund.
Ich habe ein bisschen Angst.
Ich schaue erst mal nur nach.

care-help | Um Hilfe bitten
Helfen Sie mir bitte!
Was ist passiert?
Ich bin auf der Treppe gestürzt.
Können Sie aufstehen?
Nein, mein Bein tut sehr weh.
Ich rufe sofort einen Krankenwagen.

life-interview | Bewerbungsgespräch
Warum möchten Sie gerade bei uns arbeiten?
Mir gefällt, dass man hier viel lernen kann.
Haben Sie Erfahrung in der Arbeit mit Menschen?
Ja, ich habe drei Jahre in einem Hotel gearbeitet.
Wann könnten Sie anfangen?
In einem Monat, wenn Ihnen das passt.

life-late | Vierzig Minuten zu spät
Ich warte schon vierzig Minuten auf dich!
Tut mir leid, der Bus ist mitten auf der Brücke liegen geblieben.
Warum hast du nicht angerufen?
Mein Akku war leer, und ich konnte nicht Bescheid sagen.
Na gut, aber der Film hat schon angefangen.
Dann gehen wir in die nächste Vorstellung, ich lade dich ein!

life-flat | Eine Wohnung mieten
Die Wohnung ist hell, liegt aber im Erdgeschoss.
Und was kostet sie mit Heizung?
Dreißigtausend im Monat, dazu kommt die Kaution.
Das ist teurer, als ich erwartet hatte.
Wir können uns einigen, wenn Sie einen Vertrag für ein Jahr unterschreiben.
Gut, ich überlege es mir und rufe morgen zurück.

life-noise | Zu laut
Entschuldigen Sie, Ihre Musik ist sehr laut.
Oh, ich dachte nicht, dass man das bei Ihnen hört.
Leider sind die Wände hier sehr dünn.
Das ist mir sehr unangenehm, ich mache sofort leiser.
Danke, unser Kind kann einfach nicht einschlafen.
Ich verspreche, das kommt nicht wieder vor.

life-lost | Im Fundbüro
Wo haben Sie den Rucksack zuletzt gesehen?
Ich glaube, ich habe ihn im Zug liegen lassen.
Beschreiben Sie bitte, was darin war.
Ein Portemonnaie, Papiere und eine alte Kamera.
Sie haben Glück, der Zugbegleiter hat ihn gestern abgegeben.
So ein Glück! Sagen Sie ihm bitte vielen Dank!

life-habit | Eine neue Gewohnheit
Gehst du wirklich jeden Morgen laufen?
Ja, ich habe mich allmählich daran gewöhnt, früher aufzustehen.
Und du bist nie zu faul dazu?
Doch, manchmal, aber nach dem Laufen habe ich mehr Kraft.
Ich will das auch, aber ich fürchte, dass ich schnell wieder aufhöre.
Laufen wir zusammen, dann hält man leichter durch.

life-move | Soll ich umziehen?
Mir wurde eine Stelle in einer anderen Stadt angeboten.
Glückwunsch! Hast du dich schon entschieden?
Nein, ich habe Angst, dort ohne Freunde zu sein.
An deiner Stelle würde ich es trotzdem versuchen.
Und wenn es mir dort nicht gefällt?
Dann kommst du zurück, aber du musst nichts bereuen.

life-return | Eine Reklamation
Was kann ich für Sie tun, welches Problem haben Sie?
Ich habe diesen Wasserkocher gestern gekauft, und er ist undicht.
Haben Sie den Kassenbon noch?
Ja, hier ist er, und die Garantie auch.
Wir können ihn umtauschen oder Ihnen das Geld zurückgeben.
Geben Sie mir lieber das Geld zurück, ich suche mir ein anderes Modell aus.

life-concert | Nach dem Konzert
Welchen Eindruck hat das Konzert auf dich gemacht?
Einen riesigen! So eine Stimme habe ich noch nie gehört.
Ich fand den Ton zu laut.
Dafür war die Stimmung einfach wunderbar.
Stimmt, das Publikum hat jedes Lied mitgesungen.
Nächstes Mal kaufen wir die Karten im Voraus!

life-report | Der Bericht ist weg
Der Computer hängt, und der ganze Bericht ist weg!
Keine Panik, starten wir ihn erst einmal neu.
Ich habe vergessen, die letzte Version zu speichern.
Schau, das Programm hat selbst eine Kopie gespeichert.
Du hast mich gerettet! Wie kann ich dir danken?
Gib mir einen Kaffee aus, dann sind wir quitt!

life-stress | Zu viel Stress
Seit wann schlafen Sie schlecht?
Schon den zweiten Monat, ich denke ständig an die Arbeit.
Haben Sie am Wochenende Zeit, sich zu erholen?
Kaum, sogar zu Hause beantworte ich E-Mails.
Ich rate Ihnen, das Telefon nach acht auszuschalten.
Ich versuche es, auch wenn es nicht leicht wird.

life-chores | Wer macht was?
Ich habe es satt, jeden Tag abzuwaschen.
Wir hatten doch abgemacht, dass das deine Aufgabe ist.
Ja, aber jetzt arbeite ich mehr als du.
Du hast recht, teilen wir die Hausarbeit neu auf.
Ich kann kochen, wenn du putzt.
Abgemacht, und am Sonntag bestellen wir Pizza!

view-office | Zu Hause oder im Büro?
Die Geschäftsleitung will, dass wir ins Büro zurückkommen.
Seltsam, zu Hause arbeiten wir doch produktiver.
Sie meinen, dass das Team ohne den persönlichen Austausch leidet.
Zum Teil stimmt das, aber entscheiden sollten die Mitarbeiter.
Bist du bereit, das in der Besprechung zu sagen?
Ja, wenn ihr meinen Vorschlag unterstützt.

view-phones | Handys in der Schule
Was hältst du von einem Handyverbot in der Schule?
Meiner Meinung nach löst ein Verbot das Problem nicht.
Aber die Kinder lassen sich im Unterricht ständig ablenken.
Das stimmt, aber man muss ihnen Selbstkontrolle beibringen.
Glaubst du, dass ein zehnjähriges Kind das schafft?
Nicht sofort, aber mit der Unterstützung von Erwachsenen durchaus.

view-climate | Fliegen oder nicht?
Ich habe beschlossen, wegen des Klimas nicht mehr zu fliegen.
Respekt, aber ein einzelner Mensch ändert wenig.
Wenn man so denkt, tut niemand etwas.
Das stimmt schon, aber die Hauptrolle spielt die Industrie.
Das eine schließt das andere nicht aus.
Gut, du hast mich überzeugt: Nach Kasan fahren wir mit dem Zug!

view-salary | Ein Gespräch über das Gehalt
Sie wollten über Ihre Arbeitsbedingungen sprechen?
Ja, meine Aufgaben sind im letzten Jahr deutlich mehr geworden.
Das bestreite ich nicht, aber das Budget ist schon beschlossen.
Dann schlage ich vor, dass wir im Herbst darauf zurückkommen.
Einverstanden, und ich halte das schriftlich fest.
Danke, das ist mir wirklich wichtig.

view-news | Kann das stimmen?
Hast du gelesen, dass Kaffee angeblich das Leben verlängert?
Ich würde nicht nur einer Überschrift vertrauen.
Aber dort beruft man sich auf eine wissenschaftliche Studie.
Zuerst sollte man herausfinden, wer sie bezahlt hat.
Es stellt sich heraus, dass ein Kaffeehersteller sie in Auftrag gegeben hat!
Siehst du, es lohnt sich immer, die Quellen zu prüfen.

view-mistake | Bist du mir aus dem Weg gegangen?
Ich hatte das Gefühl, dass du mir gestern aus dem Weg gegangen bist.
Aber nein, das ist nur ein Missverständnis!
Warum hast du dann nicht auf meine Nachricht geantwortet?
Ehrlich gesagt habe ich sie einfach übersehen.
Gut, dass wir das geklärt haben.
Sag es in Zukunft gleich, wenn dich etwas verletzt hat.

view-art | Ist das Kunst?
Und dieser schwarze Fleck gilt als Meisterwerk?
Es geht nicht um Schönheit, sondern um die Idee des Künstlers.
So etwas könnte jedes Kind malen.
Vielleicht, aber vor ihm hat es niemand gewagt.
Am wichtigsten ist es also, der Erste zu sein?
Wichtig ist eher, den Betrachter zum Nachdenken zu bringen.

view-park | Park oder Parkplatz?
Anstelle unseres Parks soll ein Parkplatz gebaut werden!
Wurden die Anwohner dazu nicht einmal gefragt?
Die Behörden behaupten, dass es zu wenig Plätze für Autos gibt.
Neue Plätze ziehen nur noch mehr Autos an.
Morgen sammeln wir Unterschriften, machen Sie mit!
Auf jeden Fall, mit so einer Entscheidung darf man sich nicht abfinden.

view-quit | Kündigen oder bleiben?
Ich denke immer öfter daran, zu kündigen.
Womit bist du am wenigsten zufrieden?
Meine Arbeit wird nicht geschätzt, so sehr ich mich auch bemühe.
Bevor du gehst, wäge das Für und Wider ab.
Der größte Vorteil ist hier natürlich das sichere Einkommen.
Aber dafür darfst du deine Gesundheit nicht vernachlässigen.

view-film | Ist das Buch besser?
Findest du nicht, dass der Film das Buch verdorben hat?
Das würde ich nicht sagen, es ist einfach ein anderer Blick darauf.
Aber die Hauptfigur wurde doch völlig verändert!
Dafür versteht das Publikum besser, warum sie so handelt.
Der Schluss hat mich trotzdem enttäuscht.
Lies das letzte Kapitel noch einmal, dort gibt es einen Hinweis.

view-risk | Lohnt sich das Risiko?
Der Investor will Geld geben, verlangt aber Garantien.
In unserer Branche kann man Erfolg nicht garantieren.
Dann steigt er höchstwahrscheinlich aus.
Zeigen wir ihm ehrlich die möglichen Folgen.
Hast du keine Angst, dass ihn das abschreckt?
Im Gegenteil, Offenheit schafft Vertrauen.

view-languages | Wozu Sprachen lernen?
Wozu Sprachen lernen, wenn es Übersetzungsprogramme gibt?
Ein Programm übersetzt Wörter, aber keinen Charakter.
Ich gebe zu, ich hielt das für Zeitverschwendung.
Das ist ein Irrtum: Eine neue Sprache verändert das Denken selbst.
Und wie lange dauert es, bis man fließend spricht?
Ein paar Jahre, aber dafür mache ich jetzt Witze auf Russisch!
`,
  /** What the teacher and the learner say besides: in the chat, in free practice and as praise. */
  phrases: {
    "talk-again": "Sag das bitte noch einmal.",
    "talk-day": "Gut, danke! Was machst du heute?",
    "talk-travel": "Wohin möchtest du fahren?",
    "talk-food": "Ich möchte Suppe. Und du?",
    "talk-greeting": "Hallo! Wie geht’s?",
    "talk-glad": "Super! Was machst du heute?",
    "talk-sorry": "Schade! Was ist passiert?",
    "talk-welcome": "Gern geschehen! Was machst du gern?",
    "talk-hi": "Hallo!",
    "talk-how": "Wie geht’s?",
    "talk-sure": "Natürlich!",
    "talk-thanks": "Danke!",
    "reply-fine": "Mir geht es auch gut.",
    "reply-good": "Gut, danke! Und bei dir?",
    "reply-bye": "Bis bald!",
    "reply-welcome": "Gern geschehen!",
    "reply-thanks": "Vielen Dank!",
    "reply-interesting": "Interessant! Erzähl mehr.",
    "reply-see": "Verstehe. Und was noch?",
    "reply-really": "Wirklich? Erzähl mehr!",
    "reply-undecided": "Gute Frage! Was denkst du?",
    "teen-plans-p0": "Willst du dich heute mit mir treffen?",
    "teen-plans-p1": "Ja, gern! Und wann?",
    "teen-plans-p2": "Um drei Uhr, gut?",
    "teen-plans-p3": "Gut. Und wo?",
    "teen-plans-p4": "Im Park, am Eingang.",
    "teen-plans-p5": "Super, bis dann!",
    "teen-plans-p6": "Bis dann!",
    "rehearsal-done": "Super! Gut gemacht!",
    "praise-great": "Ausgezeichnet!",
    "praise-well-done": "Gut gemacht!",
    "praise-correct": "Richtig!",
    "praise-super": "Super!",
    "praise-cool": "Toll!",
    "praise-right": "Stimmt!",
    "praise-wonderful": "Wunderbar!",
    "praise-exactly": "Genau!",
    "praise-bravo": "Bravo!",
    "praise-class": "Klasse!",
    "praise-clever": "Kluges Köpfchen!",
    "praise-very-good": "Sehr gut!",
    "praise-magnificent": "Großartig!",
    "praise-marvellous": "Hervorragend!",
    "praise-keep-it-up": "Weiter so!",
    "praise-just-so": "Genau so!",
    "praise-you-did-it": "Du hast es geschafft!",
    "praise-wow": "Wow!",
    "praise-talent": "Du hast Talent!",
    "praise-go-on": "Super, mach weiter!",
    "praise-yes": "Ja, stimmt!",
    "praise-all-right": "Alles richtig!",
    "praise-perfect": "Perfekt!",
    "praise-good": "Gut!",
    "praise-next": "Gut gemacht, weiter geht’s!",
    "praise-proud": "Ich bin stolz auf dich!",
    "praise-progress": "Du machst Fortschritte!",
    "praise-so-good": "Wie schön!",
    "praise-well-said": "Schön gesagt!",
    "praise-pronunciation": "Gute Aussprache!",
    "praise-sounds-great": "Klingt super!",
    "praise-clear": "Klar und deutlich!",
    "praise-understood": "Ich verstehe alles!",
    "praise-speak-well": "Du sprichst gut!",
    "praise-well-written": "Schön geschrieben!",
    "praise-write-well": "Du schreibst gut!",
    "praise-spelled": "Richtig geschrieben!",
    "praise-letters": "Alle Buchstaben sitzen!",
    "praise-excellent-writing": "Ausgezeichnet geschrieben!",
    "praise-not-one": "Kein einziger Fehler!",
    "opener-day": "Wie war dein Tag?",
    "opener-travel": "Reist du gern?",
    "welcome": "Lass uns reden!",
  },
  /** Words that agree with the speaker (s) or the person addressed (a): as written for a man, then for a woman. */
  forms: {
    "basic-job-l1": ["s", "Arzt", "Ärztin"],
    "basic-job-l2": ["s", "Lehrer", "Lehrerin"],
    "trip-hotel-l2": ["s", "Iwan Below", "Anna Belowa"],
    "care-clinic-l2": ["s", "Iwanow", "Iwanowa"],
    "kid-school-l5": ["a", "Mama", "Papa"],
  },
  /** How children address their father and their mother at the start of a line. */
  parents: [["Papa", "Mama"]],
} satisfies Script
