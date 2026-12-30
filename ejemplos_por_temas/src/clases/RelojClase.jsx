import { Component } from "react";

// Ciclo de vida en una clase: un método para cada momento
export default class RelojClase extends Component {
  state = { segundos: 0 };

  // Montado: el componente ya está en pantalla
  componentDidMount() {
    this.intervalo = setInterval(() => {
      this.setState((anterior) => ({ segundos: anterior.segundos + 1 }));
    }, 1000);
  }

  // Actualización: han cambiado las props o el estado
  componentDidUpdate(propsAnteriores, estadoAnterior) {
    if (estadoAnterior.segundos !== this.state.segundos) {
      document.title = `${this.state.segundos} segundos`;
    }
  }

  // Desmontado: hay que limpiar lo que se creó al montar
  componentWillUnmount() {
    clearInterval(this.intervalo);
  }

  render() {
    return <p>Han pasado {this.state.segundos} segundos</p>;
  }
}
