# Collegare la stampante Bambu Lab

**Italiano** | [English](connect-your-printer.md) · [Torna alla presentazione](../README.md)

Con la stampante collegata vedi nella dashboard la stampa in corso: strato, percentuale, tempo rimanente e temperature. Il programma **legge soltanto**: non può avviare, fermare o cambiare le stampe.

![La stampa in corso nella dashboard](screenshots/dashboard.png)

*Le immagini usano dati dimostrativi.*

## Cosa serve

- **Preventivator 3000 V1.8 o successivo**, per Windows o Mac, installato con il file delle [Release](../../../releases/latest). L'aggiornamento automatico da solo non basta.
- Una stampante Bambu Lab accesa. Il collegamento è provato con la **A1** da Windows. Da Mac è stato provato solo con una stampante simulata; con altri modelli non è stato verificato.
- Computer e stampante sulla **stessa rete** di casa.

## 1. Leggi i dati sulla stampante

Sullo schermo della A1 apri **Impostazioni**. I nomi possono cambiare un po' con il firmware.

| Dato | Dove si trova | Che aspetto ha |
|---|---|---|
| **Codice di accesso** | pagina **Solo LAN** (*LAN Only*) | 8 caratteri |
| **Indirizzo IP** | pagina **Solo LAN** (*LAN Only*) | per esempio `192.168.1.50` |
| **Numero di serie** | pagina **Dispositivo** (*Device*) | una sigla lunga di lettere e numeri |

- **Non serve lasciare attiva la modalità Solo LAN**: scollega la stampante dal cloud e dall'app Bambu Handy. Ti basta leggere i dati. Se il codice non si vede, attivala un momento, copialo e disattivala subito.
- **L'indirizzo MAC non serve**: è quello con i due punti, come `A1:B2:C3:D4:E5:F6`.

## 2. Inseriscili nel programma

1. Apri **Impostazioni → Stampante**.
2. Premi **Cerca** e attendi qualche secondo. Se Windows chiede il permesso, consenti l'accesso alle reti private; se lo chiede il Mac, consenti l'accesso alla rete locale. Se la stampante viene trovata, indirizzo IP e numero di serie si compilano da soli; altrimenti scrivili a mano.
3. Scrivi il **codice di accesso**, rispettando maiuscole e minuscole.
4. Premi **Salva e collega**.

![I dati della stampante nelle Impostazioni](screenshots/stampante-collegamento.png)

## 3. Controlla il collegamento

Sotto il codice compare lo stato, per esempio **Pronta** o **In stampa**, con le temperature.

![Stampante collegata](screenshots/stampante-collegata.png)

Da ora il programma si collega da solo a ogni avvio.

## Il modello 3D nella dashboard

Durante la stampa il modello cresce insieme al pezzo vero. Il programma lo cerca per nome, prima nei preventivi e poi fra i file STL e 3MF di Desktop, Download e Documenti. Se non lo trova, premi **Scegli il modello 3D**: se lo ricorda per le volte successive.

## Se non si collega

| Messaggio | Cosa fare |
|---|---|
| **Stampante non raggiungibile** | Controlla che sia accesa e sulla stessa rete. L'indirizzo IP può cambiare, per esempio riavviando il router: premi di nuovo **Cerca** o rileggilo sulla stampante. |
| **Codice di accesso non valido** | Rileggilo sulla stampante e riscrivilo. |
| **Non risponde la stampante con questo numero di serie** | Controlla numero di serie e indirizzo IP. |
| **La stampante si presenta in modo diverso dal solito** | Se l'hai aggiornata o sostituita, riscrivi il codice e salva. |
| **Nessuna stampante trovata** | La ricerca può essere bloccata dal firewall o dal router. Scrivi i dati a mano. |

Su Mac controlla anche **Impostazioni di Sistema → Privacy e sicurezza → Rete locale**: Preventivator 3000 deve essere attivo.

Anche una rete Wi-Fi per ospiti o una VPN può impedire il collegamento.

## Sicurezza

- Il codice di accesso è come una password: **non condividerlo** e coprilo nelle foto dello schermo.
- Resta cifrato sul computer e non finisce nei backup.
- Con **Scollega** viene cancellato dal computer.

---

Bambu Lab e Bambu Handy sono marchi dei rispettivi proprietari. Preventivator 3000 è un progetto indipendente.
