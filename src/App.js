import React from "react";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import "./App.css";
import pokedex from "./assets/pokedex.png";
import tarefas from "./assets/tarefas.png";
import contador from "./assets/contador.png";
import calculadora from "./assets/calculadora.png";
import profile from "./assets/profile.jpg";

const projetos = [
  {
    nome: "Pokedex",
    descricao: "Uma aplicação que exibe informações sobre diferentes Pokémon.",
    imagem: pokedex,
  },
  {
    nome: "Lista de Tarefas",
    descricao: "Aplicação básica para adicionar e remover tarefas em uma lista.",
    imagem: tarefas,
  },
  {
    nome: "Contador",
    descricao: "Um contador que aumenta ou diminui ao clicar em botões.",
    imagem: contador,
  },
  {
    nome: "Calculadora Simples",
    descricao: "Calculadora que faz operações básicas de soma, subtração, multiplicação e divisão.",
    imagem: calculadora,
  },
];

function App() {
  return (
    <div className="App">
      <header>
        <nav>
          <ul>
            <li><a href="#sobre">Sobre mim</a></li>
            <li><a href="#projetos">Meus Projetos</a></li>
          </ul>
        </nav>
      </header>
      <main>
        <AboutSection foto={profile} />
        <ProjectsSection projetos={projetos} />
      </main>
      <footer>
        <p>&copy; 2026 Werveton da Fonseca Eduardo</p>
      </footer>
    </div>
  );
}

export default App;