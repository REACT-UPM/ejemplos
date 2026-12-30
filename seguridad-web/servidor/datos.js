// "Base de datos" en memoria. Todo es inventado y vuelve a su sitio al
// reiniciar el servidor o con el botón «Reiniciar los datos» de la aplicación.
export let usuarios = [];

export function reiniciarDatos() {
  usuarios = [
    { id: "ana", nombre: "Ana", rol: "lector", saldo: 1000, dni: "00000000A", sueldo: 24000 },
    { id: "luis", nombre: "Luis", rol: "admin", saldo: 2500, dni: "00000001B", sueldo: 31000 },
    { id: "eva", nombre: "Eva", rol: "lector", saldo: 300, dni: "00000002C", sueldo: 27000 },
    { id: "malo", nombre: "Malo", rol: "lector", saldo: 0, dni: "00000003D", sueldo: 0 },
  ];
}
reiniciarDatos();

export const buscarUsuario = (id) => usuarios.find((u) => u.id === id);

export function borrarUsuario(id) {
  usuarios = usuarios.filter((u) => u.id !== id);
}
