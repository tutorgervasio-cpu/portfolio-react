import React from "react";
import Header from "./components/Header";
import Projetos from "./components/Projetos";
import "./style.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <section id="sobre">
          <h2>Sobre Mim</h2>
          <p>
            Desenvolvedor com experiência em sistemas web,
            automação de planilhas e integração com Google Apps Script.
          </p>
        </section>

        <Projetos />
      </main>

      <footer>
        <p>© 2026 - Meu Portfólio</p>
      </footer>
    </>
  );
}

export default App;