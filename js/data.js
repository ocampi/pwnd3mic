// Contenido del sitio. Edita este archivo para actualizar la página,
// no hace falta tocar el HTML. Lo que no tiene datos no se muestra:
// enlaces sin url y columnas vacías de la tabla.
// Los writeups son privados y no van aquí: ver README.md.

window.PWND3MIC = {
  equipo: {
    nombre: "pwnd3mic",
    lema: "No mercy.",
    descripcion:
      "Los mejores hackers de Chile. Somos un equipo de Hack The Box que resuelve máquinas, juega CTFs y hace pentesting.",
    pais: "Chile",
    fundado: null, // año de fundación, o null para no mostrarlo
    enfoque: ["Hack The Box", "CTF", "pentesting"],
    // Puesto del equipo en las Seasons de HTB, la más reciente primero.
    // La primera se muestra en las cifras de la portada.
    // Season 12: ranking final de equipos (575 puntos, 7 user y 7 system flags).
    temporadas: [{ nombre: "Season 12", puesto: 174, puestoPais: 1 }],
  },

  // Lo que escribe la terminal de la portada.
  terminal: [
    { cmd: "whoami", out: "pwnd3mic" },
    { cmd: "cat lema.txt", out: "No mercy." },
    { cmd: "cat about.txt", out: "Los mejores hackers de Chile." },
    { cmd: "./propagar.sh", out: "[+] buscando la próxima máquina..." },
  ],

  // Un enlace aparece en Contacto solo cuando tiene url (https://... o mailto:...).
  enlaces: [
    { nombre: "LinkedIn de Byokii", url: "https://www.linkedin.com/in/byoki/", detalle: "Capitán del equipo" },
    { nombre: "LinkedIn de Ch4mp1", url: "https://www.linkedin.com/in/ocampillay/", detalle: "Miembro del equipo" },
    { nombre: "Hack The Box", url: "https://app.hackthebox.com/teams/9999", detalle: "Perfil del equipo" },
    { nombre: "CTFtime", url: "", detalle: "Ranking y competencias" },
    { nombre: "GitHub", url: "", detalle: "Writeups y herramientas" },
    { nombre: "Discord", url: "", detalle: "Hablemos" },
    { nombre: "Correo", url: "", detalle: "Contacto directo" },
  ],

  // Datos tomados de Hack The Box: Byokii el 2026-11-09, Ch4mp1 el 2026-12-14.
  // "maquinas" son roots (system owns).
  // Opcionales por miembro: certs (lista de certificaciones), temporadas
  // (puesto individual en las Seasons de HTB, la más reciente primero; tier opcional)
  // y los perfiles url (Hack The Box), linkedin y github.
  miembros: [
    {
      alias: "Byokii",
      rol: "Capitán",
      rango: "Pro Hacker",
      maquinas: 202,
      bio: "Sr. AppSec Engineer. Nivel 107 en HTB, en la plataforma desde 2023.",
      certs: ["CWEE", "CAPE", "OSWE", "CPTS", "OSCP+", "eMAPT", "OSWP"],
      temporadas: [{ nombre: "Season 12", puesto: 451 }],
      url: "https://app.hackthebox.com/users/1688521",
      linkedin: "https://www.linkedin.com/in/byoki/",
    },
    {
      alias: "Ch4mp1",
      rol: "Miembro",
      rango: "Pro Hacker",
      maquinas: 56,
      bio: "Nivel 80 en HTB, en la plataforma desde 2022.",
      certs: ["CWES", "CJCA", "ISO 27001 Lead Auditor", "NIST CSF Implementer"],
      temporadas: [{ nombre: "Season 12", puesto: 251, tier: "Holo" }],
      url: "https://app.hackthebox.com/users/1083683",
      linkedin: "https://www.linkedin.com/in/ocampillay/",
    },
  ],

  // Competencias jugadas, la más reciente primero.
  // Solo nombre y puesto son obligatorios. El resto es opcional:
  // fecha ("2026" o "2026-10"), formato, equipos (total de participantes) y puntos.
  ctfs: [
    {
      nombre: "CTF del HICS 2026 (Healthcare Industry Cybersecurity Summit)",
      fecha: "2026-12",
      puesto: 1,
    },
    {
      nombre: "Ejercicio Nacional de Ciberseguridad (ANCI)",
      fecha: "2026-10", // 29 de octubre de 2026, 14 retos completados
      puesto: 34,
      puntos: 835,
    },
    {
      nombre: "TRAMA CTF 2026 «Vector Fantasma» (Nodo TRAMA)",
      fecha: "2026-10", // 23 al 25 de octubre de 2026
      formato: "Remoto",
      puesto: 6,
    },
  ],
};
