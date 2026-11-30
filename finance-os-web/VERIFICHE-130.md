# Finance OS 1.3 | Verifiche di rilascio

## Scelte progettuali

Revisione della 1.2, senza migrazione dello schema dati. Il tema del sito pubblico è la visione complessiva del patrimonio; la palette blu notte, petrolio e neutri è condivisa tra home e app. Font locali Bricolage, Figtree e Plex. Le anteprime sono catture della demo, non immagini di un prodotto inesistente. La scena della cassaforte e i suoi asset sono rimossi; l'indicatore della riserva è numerico. La skill 10k-websites è stata usata come riferimento di direzione visiva, chiarezza dei testi, accessibilità, responsive e controllo qualità. La pipeline video/hosting esterna non è stata applicata: non è disponibile nell'ambiente e la revisione non prevede video o pubblicazione.

## Test automatici

- `npm test`: 79 test eseguiti, 79 superati, 0 falliti.
- Test della logica esistente: denaro, flussi, trasferimenti, budget, CSV, ricorrenze, obiettivi, portafoglio, cambio, validazione, cifratura e concorrenza dei profili.
- Aggiornati i test relativi alla home e alla cassaforte rimossa per coprire navigazione, anteprime, riserva e cache dei file presenti.

## Anteprima Chromium

Test su viewport 1440×900 e 390×844:

- Apertura delle 21 sezioni in demo, nessun errore JavaScript rilevato e nessun overflow orizzontale a entrambe le dimensioni.
- Menu mobile, chiusura al cambio di pagina, cambio anteprima della home, FAQ.
- Catalogo: ricerca MSCI World, precompilazione posizione XETR:EUNL e chiusura del dialogo.
- Nuova spesa demo da 12,50 euro: movimento presente nel registro.
- Riserva demo: 600 euro accantonati, sei mesi, 100 euro mensili; esito Obiettivo raggiunto.

Limite dell'ambiente: Chromium blocca la navigazione HTTP a localhost. Per le prove visive e funzionali il codice dei moduli è stato aggregato in un'anteprima locale in memoria, con asset incorporati e avvio in demo. I test non equivalgono a un collaudo end-to-end su hosting pubblico, della CSP, del service worker effettivamente installato o dei dispositivi fisici. La logica di autenticazione e cifratura è verificata dai test Node; il flusso di registrazione/accesso nel browser e il cambio valutario live richiedono verifica nell'ambiente di pubblicazione. Non si garantisce assenza assoluta di bug né una certificazione di sicurezza.

## Aggiornamento

Salvare prima un backup cifrato. Pubblicare tutti i file sulla stessa origine del profilo esistente. Caricare il contenuto della cartella finance-os-web nella radice del sito; non caricare backup personali.
