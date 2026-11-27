// ===================== LOADS.JS =====================
// 1) Lista de invitados (ejemplo)
const guests = [
  { id: "1", name: "Ana López", passes: 2 },
  { id: "2", name: "Carlos Méndez", passes: 1 },
  { id: "3", name: "Sofía Herrera", passes: 2 },
  { id: "4", name: "Diego Ramírez", passes: 1 },
  { id: "5", name: "Mariana Castillo", passes: 3 },
];

window.LocalGuestSeeds = {
  ...(window.LocalGuestSeeds || {}),
  ronaldveronica2027: guests.reduce((acc, guest) => {
    acc[String(guest.id)] = {
      id: String(guest.id),
      nombre: guest.name,
      pases: Number(guest.passes || 1),
      activo: true,
    };
    return acc;
  }, {}),
};

window.seedEventGuestsToFirebase = async function seedEventGuestsToFirebase(explicitEventId) {
  const eventId = explicitEventId || window.config?.event?.defaultEventId || "ronaldveronica2027";
  const rsvpDB = window.RSVPDatabase;

  if (!rsvpDB?.migrateLocalGuestsToFirebase) {
    console.warn("RSVPDatabase no está disponible. Revisa que database.js esté cargado.");
    return { ok: false, guests: 0 };
  }

  await rsvpDB.seedEventConfigToFirebase?.(eventId, { force: true });
  const result = await rsvpDB.migrateLocalGuestsToFirebase(eventId, { force: true });
  console.log(`Invitados creados en Firebase: ${result.total || guests.length}`);
  return { ok: true, guests: result.total || guests.length };
};

// Helper: leer parámetros ?id=1
function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

function getCurrentEventId() {
  const eventParam = window.config?.event?.eventIdParam || "eventId";
  return getQueryParam(eventParam) || window.config?.event?.defaultEventId || "ronaldveronica2027";
}

function normalizeGuestRecord(guest) {
  if (!guest) return null;

  const id = String(guest.id || "").trim();
  const name = String(guest.nombre || guest.name || "").trim();
  const passes = Math.max(1, Number(guest.pases ?? guest.passes ?? 1) || 1);
  const active = guest.activo !== false;

  if (!id || !name || !active) return null;

  return {
    id,
    nombre: name,
    name,
    pases: passes,
    passes,
    activo: active,
  };
}

async function resolveGuestById(guestId) {
  if (!guestId) return null;

  const localGuest = normalizeGuestRecord(guests.find((g) => String(g.id) === String(guestId)));
  if (localGuest) return localGuest;

  try {
    const remoteGuest = await window.RSVPDatabase?.getInvitadoById?.(getCurrentEventId(), guestId);
    return normalizeGuestRecord(remoteGuest);
  } catch (error) {
    console.warn("No se pudo cargar el invitado desde Firebase:", error);
    return null;
  }
}

function paintGuestCard(guest) {
  const nameEl = document.getElementById("guestCardName");
  const seatsEl = document.getElementById("guestCardSeats");
  const seatsTxtEl = document.getElementById("guestCardSeatsTxt");
  const name = guest?.nombre || guest?.name;
  const passes = Math.max(1, Number(guest?.pases ?? guest?.passes ?? 1));

  if (nameEl) nameEl.textContent = name || "Nombre del invitado";
  if (seatsEl) seatsEl.textContent = guest ? String(passes) : "x";
  if (seatsTxtEl) seatsTxtEl.textContent = passes === 1 ? "lugar" : "lugares";
}

function notifyGuestUpdated() {
  window.dispatchEvent(new CustomEvent("guest:updated", { detail: window.currentGuest || null }));
}

document.addEventListener("DOMContentLoaded", async () => {
  const guestId = getQueryParam("id");

  // Si no hay id, no marcamos error: solo no hay invitado
  if (!guestId) {
    window.currentGuest = null;
    paintGuestCard(null);
    notifyGuestUpdated();
    return;
  }

  const guest = await resolveGuestById(guestId);

  if (guest) {
    window.currentGuest = guest;
    paintGuestCard(guest);
    notifyGuestUpdated();

    // Si tienes estos elementos en alguna parte, los llena (opcional)
    const guestNameEl = document.getElementById("guest-name");
    const passesEl = document.getElementById("passes");

    if (guestNameEl) guestNameEl.textContent = guest.nombre || guest.name;
    if (passesEl) {
      const p = Number(guest.pases ?? guest.passes ?? 1);
      passesEl.textContent = `${p} ${p === 1 ? "pase" : "pases"}`;
    }
  } else {
    window.currentGuest = null;
    paintGuestCard(null);
    notifyGuestUpdated();

    const guestNameEl = document.getElementById("guest-name");
    if (guestNameEl) guestNameEl.textContent = "Invitado no encontrado";
  }
});
