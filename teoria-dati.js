/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Teoria a schede: DigComp 2.2 — Area 4 · Sicurezza. */
window.TEORIA = {
  titolo: "DigComp 2.2 · Area 4 — Sicurezza",
  sottotitolo: "Proteggere dispositivi, dati personali, salute e ambiente nell'uso delle tecnologie digitali. Le schede seguono le quattro competenze dell'area.",
  area: "digcomp",
  etichettaArea: "DigComp 2.2",
  qualifica: "Formatore · Competenze digitali",
  test: "index.html",
  aree: [
    {
      titolo: "4.1 Proteggere i dispositivi",
      icona: "🛡️",
      descrizione: "Malware, aggiornamenti, password, autenticazione, reti, backup.",
      schede: [
        { titolo: "Le minacce più comuni", sintesi: "Malware, phishing, ingegneria sociale",
          html: "<div class='tt-kv'><b>Malware</b><span>qualsiasi programma dannoso: virus, worm, trojan (si presenta come un programma utile), spyware (spia le attività), adware (pubblicità invasiva)</span><b>Ransomware</b><span>cifra i file e chiede un riscatto per sbloccarli; pagare non garantisce di riaverli</span><b>Phishing</b><span>email, SMS (smishing) o telefonate (vishing) che imitano banche, corrieri o enti per rubare dati e credenziali</span><b>Ingegneria sociale</b><span>manipolazione psicologica: urgenza, paura, autorità («sono il tecnico», «il conto verrà bloccato»)</span><b>Attacco con chiavetta</b><span>chiavette USB trovate o regalate che contengono malware</span></div><p>Quasi tutti gli attacchi riusciti partono da un errore umano: un clic, un allegato aperto, una password data al telefono.</p>",
          ricorda: ["Ransomware: cifra e chiede riscatto", "Phishing: messaggi falsi per rubare dati", "L'urgenza è il segnale tipico della truffa"] },
        { titolo: "Difendere computer e telefono", sintesi: "Aggiornamenti, antivirus, app sicure",
          html: "<ul><li><b>Aggiorna</b> sistema operativo, browser e app: gli aggiornamenti chiudono le falle di sicurezza (patch).</li><li>Tieni attivi <b>antivirus</b> e <b>firewall</b> (Windows Defender è già incluso in Windows).</li><li>Installa app solo dagli <b>store ufficiali</b> e controlla i permessi che chiedono.</li><li>Blocca lo schermo con PIN, impronta o riconoscimento del volto; attiva la funzione «trova il mio dispositivo».</li><li>Non collegare chiavette USB di provenienza sconosciuta.</li><li>Cifra il disco del portatile (BitLocker, FileVault): se lo perdi, i dati restano illeggibili.</li></ul>",
          ricorda: ["Aggiornare sempre", "App solo dagli store ufficiali", "Blocco schermo e cifratura del disco"] },
        { titolo: "Password e autenticazione", sintesi: "Lunghe, uniche, con un secondo fattore",
          html: "<ul><li>Una buona password è <b>lunga</b> (meglio una frase di più parole) e <b>diversa per ogni servizio</b>; evita date, nomi e sequenze come 123456.</li><li>Un <b>gestore di password</b> le genera e le conserva cifrate: ricordi solo la password principale.</li><li>L'<b>autenticazione a due fattori</b> (2FA) chiede qualcosa che sai (password) più qualcosa che hai (telefono, chiave) o che sei (impronta).</li><li>Le <b>passkey</b> sostituiscono la password con lo sblocco del dispositivo e resistono al phishing.</li><li>Nessuna banca o ente chiede password, PIN o codici OTP per telefono, SMS o email.</li></ul>",
          ricorda: ["Password lunga e unica", "Attiva la 2FA", "OTP e PIN non si danno a nessuno"] },
        { titolo: "Reti e navigazione sicura", sintesi: "Wi-Fi, https, VPN",
          html: "<ul><li>Il Wi-Fi di casa va protetto con cifratura <b>WPA2 o WPA3</b> e una password robusta; cambia la password predefinita del router.</li><li>Sulle reti Wi-Fi <b>pubbliche</b> evita operazioni delicate (banca, acquisti) oppure usa una <b>VPN</b>, che cifra il traffico.</li><li>Il lucchetto e <b>https</b> indicano una connessione cifrata, non che il sito sia onesto: controlla sempre il dominio.</li><li>Diffida dei pop-up che dicono «il tuo PC è infetto, chiama questo numero».</li></ul>",
          ricorda: ["WPA2/WPA3 e password del router cambiata", "Wi-Fi pubblico: niente banca o VPN", "Https non vuol dire sito onesto"] },
        { titolo: "Backup e reazione agli incidenti", sintesi: "Prepararsi prima, agire subito dopo",
          html: "<ul><li>Fai <b>backup regolari</b> con la regola 3-2-1 e tieni una copia scollegata: è la difesa migliore contro i ransomware.</li><li>Se sospetti un'infezione: scollega il dispositivo dalla rete, avvisa il referente informatico, non pagare riscatti.</li><li>Se hai dato la password a un truffatore: cambiala subito, attiva la 2FA, controlla gli accessi recenti.</li><li>Se hai dato i dati della carta: chiama subito la banca per bloccarla.</li><li>In Italia le truffe e gli attacchi informatici si denunciano alla <b>Polizia Postale</b>; l'<b>Agenzia per la Cybersicurezza Nazionale</b> (ACN) coordina la sicurezza informatica del Paese.</li></ul>",
          ricorda: ["Backup scollegato contro i ransomware", "Infezione: scollega dalla rete", "Carta compromessa: blocca subito"] }
      ]
    },
    {
      titolo: "4.2 Proteggere dati personali e privacy",
      icona: "🔒",
      descrizione: "Dati personali, GDPR, consenso, cookie, impostazioni, violazioni.",
      schede: [
        { titolo: "Che cosa sono i dati personali", sintesi: "Ogni informazione che identifica una persona",
          html: "<p>È <b>dato personale</b> qualsiasi informazione che identifica una persona o la rende identificabile: nome, indirizzo, numero di telefono, email, foto, voce, posizione, indirizzo IP, codice fiscale.</p><p>Alcuni dati sono <b>particolari</b> (più protetti): salute, origine etnica, opinioni politiche, convinzioni religiose, orientamento sessuale, dati genetici e biometrici.</p><div class='tt-kv'><b>Interessato</b><span>la persona a cui si riferiscono i dati</span><b>Titolare del trattamento</b><span>chi decide perché e come trattare i dati (azienda, ente, scuola)</span><b>Responsabile del trattamento</b><span>chi tratta i dati per conto del titolare (ad esempio un fornitore)</span></div>",
          ricorda: ["Anche foto, voce e posizione sono dati personali", "Salute e biometria: dati particolari", "Titolare = chi decide"] },
        { titolo: "Il GDPR in pratica", sintesi: "Principi e diritti",
          html: "<p>Il <b>GDPR</b> (Regolamento UE 2016/679) si applica a chiunque tratti dati di persone nell'Unione europea.</p><ul><li><b>Principi</b>: liceità e trasparenza, finalità precise, minimizzazione (solo i dati necessari), esattezza, conservazione limitata, sicurezza.</li><li><b>Basi giuridiche</b>: consenso, contratto, obbligo di legge, interesse vitale, interesse pubblico, legittimo interesse.</li><li>L'<b>informativa</b> spiega chi tratta i dati, perché, per quanto tempo e quali diritti hai.</li><li><b>Diritti</b>: accesso, rettifica, cancellazione, limitazione, portabilità, opposizione.</li><li>Il <b>consenso</b>, quando serve, deve essere libero, specifico, informato e revocabile in ogni momento.</li><li>In caso di violazione dei dati (<b>data breach</b>) il titolare deve, se c'è rischio per le persone, avvisare il Garante entro 72 ore.</li></ul><p>Autorità di controllo in Italia: il <b>Garante per la protezione dei dati personali</b>.</p>",
          ricorda: ["Solo i dati necessari", "Consenso libero e revocabile", "Data breach: Garante entro 72 ore"] },
        { titolo: "Cookie, tracciamento e impostazioni", sintesi: "Decidere chi raccoglie i tuoi dati",
          html: "<ul><li>I <b>cookie tecnici</b> servono al funzionamento del sito; quelli di <b>profilazione</b> servono a pubblicità mirata e richiedono il consenso.</li><li>Il banner dei cookie deve permettere di <b>rifiutare</b> con la stessa facilità con cui si accetta.</li><li>Rivedi le impostazioni della privacy di social, telefono e app: posizione, microfono, contatti, cronologia, annunci personalizzati.</li><li>Leggi l'informativa prima di dare dati per un concorso o un'app gratuita: spesso il prezzo sono i tuoi dati.</li><li>Prima di pubblicare dati di altri (foto, numeri di telefono) serve il loro consenso.</li></ul>",
          ricorda: ["Profilazione: solo con consenso", "Rifiutare dev'essere facile come accettare", "Gratis spesso vuol dire dati in cambio"] }
      ]
    },
    {
      titolo: "4.3 Proteggere salute e benessere",
      icona: "🧘",
      descrizione: "Ergonomia, vista, dipendenza digitale, cyberbullismo, benessere psicologico.",
      schede: [
        { titolo: "Ergonomia e salute fisica", sintesi: "Postazione, vista, pause",
          html: "<ul><li>Schermo a circa un braccio di distanza, bordo superiore all'altezza degli occhi, luce laterale senza riflessi.</li><li>Sedia regolabile, schiena appoggiata, piedi a terra, polsi in linea con la tastiera.</li><li>Per chi lavora al videoterminale per almeno 20 ore a settimana: <b>pausa o cambio di attività di 15 minuti ogni 2 ore</b> (D.Lgs. 81/2008).</li><li>Per gli occhi: la regola <b>20-20-20</b> (ogni 20 minuti guarda per 20 secondi qualcosa a circa 6 metri).</li><li>Con lo smartphone evita di tenere a lungo la testa piegata in avanti; usa l'auricolare per telefonate lunghe.</li><li>Riduci lo schermo prima di dormire: la luce e gli stimoli disturbano il sonno.</li></ul>",
          ricorda: ["Schermo a un braccio, bordo all'altezza occhi", "15 minuti ogni 2 ore al VDT", "Regola 20-20-20 per gli occhi"] },
        { titolo: "Benessere digitale", sintesi: "Usare la tecnologia senza esserne usati",
          html: "<ul><li>App e social sono progettati per trattenere l'attenzione (notifiche, scorrimento infinito, ricompense variabili).</li><li>Segnali di uso problematico: perdere il controllo del tempo, ansia senza telefono (<b>nomofobia</b>), paura di perdersi qualcosa (<b>FOMO</b>), sonno e relazioni trascurati.</li><li>Strumenti utili: <b>tempo di utilizzo</b> e <b>benessere digitale</b> del telefono, limiti per le app, modalità «non disturbare», notifiche ridotte.</li><li>Nel lavoro: diritto alla disconnessione e orari concordati.</li><li>Per i minori: <b>parental control</b>, regole condivise in famiglia e dialogo.</li></ul>",
          ricorda: ["Le app sono fatte per trattenerti", "Imposta limiti e notifiche ridotte", "Parental control e dialogo per i minori"] },
        { titolo: "Rischi relazionali online", sintesi: "Cyberbullismo, adescamento, truffe affettive",
          html: "<ul><li><b>Cyberbullismo</b>: offese, minacce, esclusione ripetute online. Conserva le prove, blocca, segnala, parlane con un adulto; la legge 71/2017 permette di chiedere la rimozione dei contenuti.</li><li><b>Adescamento</b> (grooming): un adulto cerca la fiducia di un minore per abusarne. Segnali: segreti, regali, richieste di foto, spostamento su chat private.</li><li><b>Sextortion</b>: ricatto con immagini intime. Non pagare, non cancellare le prove, rivolgersi alla Polizia Postale.</li><li><b>Truffe sentimentali</b>: profili falsi che dopo settimane di chat chiedono soldi.</li><li>Per aiuto: Polizia Postale (anche online su commissariatodips.it), Telefono Azzurro (19696) per i minori.</li></ul>",
          ricorda: ["Prove, blocca, segnala", "Mai inviare foto intime a chi chiede segreti", "Polizia Postale e Telefono Azzurro"] },
        { titolo: "Accessibilità e inclusione", sintesi: "La tecnologia che aiuta",
          html: "<p>Le tecnologie digitali possono favorire l'inclusione delle persone con disabilità e degli anziani:</p><ul><li><b>screen reader</b> e sintesi vocale per chi non vede;</li><li><b>sottotitoli</b> automatici e trascrizioni per chi non sente;</li><li>ingrandimento dello schermo, alto contrasto, dimensione dei caratteri;</li><li>comandi vocali e dispositivi di puntamento alternativi;</li><li>dispositivi per la salute (contapassi, promemoria per i farmaci, teleassistenza).</li></ul><p>Le impostazioni di accessibilità sono già presenti in tutti i sistemi operativi.</p>",
          ricorda: ["Screen reader e sintesi vocale", "Sottotitoli e trascrizioni", "Impostazioni di accessibilità già incluse"] }
      ]
    },
    {
      titolo: "4.4 Proteggere l'ambiente",
      icona: "🌱",
      descrizione: "Impatto ambientale del digitale, consumi, rifiuti elettronici, scelte sostenibili.",
      schede: [
        { titolo: "L'impronta ambientale del digitale", sintesi: "Il digitale consuma energia e materie prime",
          html: "<ul><li>Produrre un dispositivo richiede energia, acqua e materie prime rare: la maggior parte dell'impatto di uno smartphone si genera <b>nella produzione</b>, non nell'uso.</li><li>I <b>data center</b> che ospitano cloud, streaming e intelligenza artificiale consumano molta energia per funzionare e raffreddarsi.</li><li>Lo streaming in altissima risoluzione, i file inutili nel cloud e gli allegati pesanti hanno un piccolo costo energetico che si somma.</li><li>Il digitale può anche ridurre l'impatto: meno spostamenti (lavoro a distanza, videochiamate), meno carta (documenti digitali), gestione intelligente dell'energia.</li></ul>",
          ricorda: ["L'impatto maggiore è nella produzione", "I data center consumano energia", "Il digitale può anche ridurre spostamenti e carta"] },
        { titolo: "Usare i dispositivi in modo sostenibile", sintesi: "Durano di più, consumano meno",
          html: "<ul><li><b>Usa più a lungo</b> i dispositivi: è la scelta più efficace per l'ambiente.</li><li>Ripara invece di sostituire; valuta i prodotti <b>ricondizionati</b>.</li><li>Attiva il <b>risparmio energetico</b>, spegni i dispositivi invece di lasciarli in standby, riduci la luminosità.</li><li>Proteggi la batteria: evita il calore eccessivo e le scariche complete frequenti.</li><li>Dal 2024 nell'UE il caricatore <b>USB-C</b> è comune per molti dispositivi: puoi riusare quello che hai.</li><li>Stampa solo se serve, fronte e retro.</li><li>Cancella file e email inutili dal cloud e scegli risoluzioni adatte nello streaming.</li></ul>",
          ricorda: ["Usare più a lungo e riparare", "Risparmio energetico e niente standby inutile", "Caricatore comune USB-C"] },
        { titolo: "Rifiuti elettronici (RAEE)", sintesi: "Non vanno mai nell'indifferenziato",
          html: "<p>I <b>RAEE</b> (Rifiuti di Apparecchiature Elettriche ed Elettroniche) contengono sostanze pericolose e materiali preziosi recuperabili.</p><ul><li>Si portano all'<b>isola ecologica</b> del Comune o ai negozi di elettronica.</li><li>Ritiro <b>«uno contro uno»</b>: compri un apparecchio nuovo e il negozio ritira gratis quello vecchio equivalente.</li><li>Ritiro <b>«uno contro zero»</b>: nei negozi più grandi i piccoli apparecchi (lato più lungo fino a 25 cm) si consegnano gratis anche senza comprare nulla.</li><li>Pile e batterie vanno negli appositi contenitori.</li><li>Prima di consegnare un dispositivo, fai il backup e <b>cancella i tuoi dati</b> con il ripristino alle impostazioni di fabbrica.</li></ul>",
          ricorda: ["RAEE: isola ecologica o negozio", "Uno contro uno, uno contro zero", "Cancella i dati prima di consegnare"] }
      ]
    }
  ]
};
