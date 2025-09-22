import React, {Component} from "react";

class Membro extends Component {

    constructor(props) {
        super(props);
        this.state = {
            nome: 'Visitante'
        };
    };

    entrar = () => {
        let input = prompt("Digite seu nome:");
        input ?
            this.setState({nome: input})
            :
            alert("Você não digitou seu nome!");
    }

    render() {
        return (
            <>
                Bem Vindo(a) {this.state.nome}! <br/>
                Este é o componente Membro em um arquivo separado.<br/>
                <button onClick={this.entrar}>Entrar</button>
                <button onClick={() => this.setState({nome: 'Visitante'})}>Sair</button>
            </>
        );
    }
}

export default Membro;