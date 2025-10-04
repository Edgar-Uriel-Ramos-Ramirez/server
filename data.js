// data.js

// TODO: Define un arreglo USERS con datos en memoria para pruebas
// - Debe tener 120 usuarios generados automáticamente
// - Cada usuario debe incluir:
//   - id (numérico incremental)
//   - name (ejemplo: "User 1")
//   - email (algunos terminados en .org, otros en .com)
//   - city (ejemplo: "Monterrey", "CDMX", "Guadalajara", "León")
//   - active (booleano, alternando entre true/false)


// data.js

// Generar 120 usuarios de prueba en memoria
const cities = ["Monterrey", "CDMX", "Guadalajara", "León", "Puebla", "Tijuana", "Mérida", "Querétaro", "Cancún", "Toluca"];

export const USERS = Array.from({ length: 120 }).map((_, i) => {
  const id = i + 1;
  return {
    id,
    name: `User ${id}`,
    email: id % 2 === 0 ? `user${id}@example.com` : `user${id}@example.org`,
    city: cities[id % cities.length],
    active: id % 2 === 0
  };
});
