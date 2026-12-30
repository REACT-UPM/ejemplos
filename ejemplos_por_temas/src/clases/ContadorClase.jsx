import { Component } from "react";

// El mismo contador que Contador.jsx, escrito como componente de clase
export default class ContadorClase extends Component {
  constructor(props) {
    super(props);
    this.state = { count: props.inicial ?? 0 };
  }

  // Función flecha: así this es siempre el componente, también desde onClick
  incrementar = () => {
    this.setState((anterior) => ({ count: anterior.count + 1 }));
  };

  render() {
    return (
      <div>
        <p>Has hecho clic {this.state.count} veces</p>
        <button onClick={this.incrementar}>Clic</button>
      </div>
    );
  }
}
