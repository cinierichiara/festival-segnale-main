const EVENTI_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSG7tGFJlc_t4Jze8RZmSEmwhL7OeL_mSQriqmYLoJWT5eoSQWMjLPvpjsEnmwzYE7OFVtVbdddIFbI/pub?gid=73337166&single=true&output=csv";

const SEDI_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSG7tGFJlc_t4Jze8RZmSEmwhL7OeL_mSQriqmYLoJWT5eoSQWMjLPvpjsEnmwzYE7OFVtVbdddIFbI/pub?gid=0&single=true&output=csv";

// Intestazioni attese:
// eventi: titolo, data, ora, tipo, descrizione, sede_id, immagine, alt
// sedi:   id, nome

const contenitore = document.getElementById("event-grid");
const stato = document.getElementById("programma-stato");

function caricaCsv(url) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (risultato) => {
        if (risultato.errors.length > 0) {
          reject(new Error("Errore durante la lettura del CSV."));
          return;
        }
        resolve(risultato.data);
      },
      error: () => reject(new Error("Impossibile scaricare il CSV."))
    });
  });
}

function creaElemento(tag, testo, classe) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  elemento.textContent = testo ?? "";
  return elemento;
}

function creaSchedaEvento(evento, sediPerId) {
  const scheda = document.createElement("article");
  scheda.className = "event-card";

  if (evento.immagine?.trim()) {
    const immagine = document.createElement("img");
    immagine.src = evento.immagine.trim();
    immagine.alt = evento.alt?.trim() || evento.titolo || "Immagine dell’evento";
    immagine.width = 900;
    immagine.height = 600;
    scheda.appendChild(immagine);
  }

  const corpo = document.createElement("div");
  corpo.className = "event-body";

  const dettagli = [evento.data, evento.ora, evento.tipo]
    .map((valore) => valore?.trim())
    .filter(Boolean)
    .join(" · ");

  corpo.appendChild(creaElemento("p", dettagli, "event-meta"));
  corpo.appendChild(creaElemento("h3", evento.titolo?.trim()));
  corpo.appendChild(creaElemento("p", evento.descrizione?.trim()));

  const rigaSede = document.createElement("p");
  rigaSede.className = "event-place";

  const etichettaSede = document.createElement("strong");
  etichettaSede.textContent = "Sede: ";

  const nomeSede = sediPerId[String(evento.sede_id ?? "").trim()]
    || "Sede non indicata";

  rigaSede.append(etichettaSede, document.createTextNode(nomeSede));
  corpo.appendChild(rigaSede);

  scheda.appendChild(corpo);
  return scheda;
}

async function caricaProgramma() {
  if (!contenitore || !stato) {
    console.error("Non trovo #event-grid o #programma-stato in programma.html.");
    return;
  }

  try {
    if (typeof Papa === "undefined") {
      throw new Error("Papa Parse non è stato caricato.");
    }

    stato.textContent = "Caricamento del programma…";

    const [eventi, sedi] = await Promise.all([
      caricaCsv(EVENTI_CSV_URL),
      caricaCsv(SEDI_CSV_URL)
    ]);

    const sediPerId = Object.fromEntries(
      sedi.map((sede) => [
        String(sede.id ?? "").trim(),
        String(sede.nome ?? "").trim()
      ])
    );

    const eventiValidi = eventi.filter((evento) => evento.titolo?.trim());

    if (eventiValidi.length === 0) {
      contenitore.replaceChildren();
      stato.textContent = "Non ci sono eventi da mostrare.";
      return;
    }

    const schede = eventiValidi.map((evento) =>
      creaSchedaEvento(evento, sediPerId)
    );

    contenitore.replaceChildren(...schede);
    stato.textContent = "";
  } catch (errore) {
    console.error("Errore nel caricamento del programma:", errore);
    contenitore.replaceChildren();
    stato.textContent =
      "Non è stato possibile caricare il programma. Riprova più tardi.";
  }
}

caricaProgramma();
