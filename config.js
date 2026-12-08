const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "ronaldveronica2027",
    databaseURL: firebaseConfig.databaseURL,
    eventIdParam: "eventId",
    legacyFallback: {
      read: false,
      write: false,
      subscribe: false
    }
  },
  admin: {
    adminKey: "twodesign123",
    keyParam: "key",
    legacyKeyParam: "admin"
  },
  seo: {
    titulo: "Ronald & Verónica | 24.04.2027",
    descripcion: "Boda de Ronald y Verónica - 24 de abril de 2027",
    autor: "Two Design"
  },
  pareja: {
    nombres: "Ronald & Verónica",
    fecha: "24-04-2027",
    fechaVisible: "24.04.2027"
  },
  musica: {
    titulo: "Nuestra Canción",
    archivo: "music.mp3"
  },
  evento: {
    ceremonia: {
      titulo: "Ceremonia",
       lugar: "Iglesia San Bartolomé Apóstol",
      hora: "2:00 PM",
      direccion: "San Bartolomé Milpas Altas, Sacatepéquez",
      ubicacionUrl: "https://waze.com/ul/h9fxe0e1d3"
    },
    recepcion: {
      titulo: "Recepción",
       lugar: "Jardín Panimaquin",
      hora: "4:00 PM",
      direccion: "San Bartolomé Milpas Altas, Sacatepéquez",
      ubicacionUrl: "https://waze.com/ul/h9fxe03pn4"
    }
  },
  textos: {
    mensajeInvitado: "Para nosotros será un privilegio compartir contigo un momento tan especial.",
    mensajePases: "Hemos reservado {pases} lugares en su honor"
  },
  footer: {
    hashtag: "#RonaldYVerónica",
    instagramUrl: "https://www.instagram.com/thetwodesign",
    facebookUrl: "https://www.facebook.com/thetwodesign",
    marcaTexto: "Diseño",
    marcaNombre: "Two Design",
    marcaUrl: "https://twodesign.com"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
