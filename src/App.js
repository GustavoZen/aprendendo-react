import React, { Component } from "react";
import Membro from "./components/Membro/membro";
import {Aula41, Aula42, Aula43, Aula44} from "./components/Aulas"

const membros = [
  { nome: "Clara", cargo: "Desenvolvedora Front-End", idade: 22 },
  { nome: "Gustavo", cargo: "Desenvolvedor Back-End", idade: 25, facebookid: "100001902386207" },
  { nome: "Ana", cargo: "Designer", idade: 28 },
  { nome: "Rafael", cargo: "Gerente de Projetos", idade: 30 },
];

const BemVindo = (props) => (
  <h4>
    Bem-Vind{props.genero === "masculino" ? "o" : "a"} {props.nome}!
  </h4>
);

const Componente = (props) => {
  return (
    <div>
      <h3>Sou um Componente sendo chamado por: &lt;Componente&gt;</h3>
      <br />
      <h3>Teste de prop: </h3>
      <BemVindo nome="Clara" genero="feminino" />
      <BemVindo nome="Gustavo" genero="masculino" />
    </div>
  );
};

const EquipeItem = (props) => {
  let facebooklink = "https://facebook.com/profile.php?id=" + props.facebookid;
  return (
    <div>
      <>{props.nome} - {props.cargo} - {props.idade} anos</>
      <br />
      {props.facebookid && (
        <a href={facebooklink}>
          <img
            width="25px"
            src="https://tse3.mm.bing.net/th/id/OIP.g-PMKXEGdnEU8sBg9_X8uwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Facebook"
          />
        </a>
      )}
    </div>
  );
};

const Equipe = () => {
  return (
    <section>
      <h2>
        Component const Equipe <p></p>map de var membros &#123;nome, cargo, idade&#125;
      </h2>
      <ul>
        {membros.map((membro, index) => (
          <li key={index}>
            <EquipeItem
              nome={membro.nome}
              cargo={membro.cargo}
              idade={membro.idade}
              facebookid={membro.facebookid}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

class EquipeComponent extends Component {
  render() {
    return (
      <section>
        <h2>Eu sou a classe EquipeComponent que herda atributos da classe Component</h2>
        <>Recebo props e as acesso com &#123;this.props.nome&#125;</>
        <br />
        <code>
          `Olá sou o this.props.nome da classe this.props.class`
        </code>
        <br />
        <>Olá sou o {this.props.nome} da classe {this.props.class}</>
      </section>
    );
  }
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: "Gustavo",
      contador: 0,
      hora: 0
    };

    // this.somar = this.somar.bind(this); bind é apenas necessário quando função não é uma arrow function exemplo: somar(number) { ...}
  }

  // Métodos de ciclo de vida dos componentes
  // Executado assim que o componente é renderizado causando re-renderização
  componentDidMount(){
    setInterval(() => {
      this.setState(
        {hora: new Date().toLocaleTimeString()});}, 1000);
  }
  // Executado sempre que o componente é atualizado
  componentDidUpdate(){
    //console.log("Componente atualizado");
  }

  somar(number) {
    if (-1 * number > this.state.contador) {
      alert("Contador não pode ser menor que 0");
    } else {
      this.setState((prevState) => ({
        contador: prevState.contador + number,
      }));
    }
  }

  render() {
    return (
      <div>
        <h1>Aula 30 - Meu Primeiro Projeto!</h1>
        <br />
        foi ensinado a criar um projeto React do zero! baixando o nodejs e utilizando o comando npx create-react-app nome-app e rodando o comando npm start para iniciar o servidor de desenvolvimento.
        <h1>Aula 33 - Entendendo Props e Component </h1>
        <Componente />
        <hr />
        <h1>Aula 34 - Entendendo Props e Component pt.2 </h1>
        <h2>Conheça nossa Equipe: </h2>
        <Equipe />
        <hr />
        <h1>Aula 35 - Aplicando Class e Component </h1>
        <EquipeComponent nome="EquipeComponent" class="Component" />
        <hr />
        <h1>Aula 36 - Entendendo Estado (State) e Eventos </h1>
        <>
          Foi modificada a estrutura de App de const para class herdada de Component
          <p>(class App extends Component) e criado um constructor para a mesma</p>
          {"constructor(props){super(props);this.state = {nome: 'Gustavo'};}"}
          <p>
            Acesso seu atributo por this.state.atributo {"-> " + this.state.nome}
          </p>
        </>
        <h3>Contador</h3>
        <button onClick={() => this.somar(-1)}>-</button> {this.state.contador}{" "}
        <button onClick={() => this.somar(+1)}>+</button>
        <hr></hr>
        <hr></hr>
        <h1>Aula 38 - Ciclo de Vida dos Componentes</h1>
        {/* Foi criado o método componentDidMount() que é executado assim que o componente é renderizado */}
        <h2>Hora Atual: {this.state.hora}</h2>
        <hr></hr>
        <h1>Aula 40 - Eventos</h1>
        <p>Foi criado um novo diretório './components/Membro' para armazenar informações do componente Membro</p>
        <p> importei com import Membro from "./components/Membro/membro" (membro.js);</p>
        <p><Membro/></p>
        <hr></hr>
        <Aula41/>
        <hr></hr>
        <Aula42/>
        <hr></hr>
        <Aula43/>
        <hr></hr>
        <Aula44/>
      </div>
    );
  }
}

export default App;