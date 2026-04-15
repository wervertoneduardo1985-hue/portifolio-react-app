import React from "react";

function AboutSection({ foto }) {
  return (
    <section id="sobre">
      <h1>Sobre mim</h1>
      <img src={foto} alt="Minha foto" className="foto-perfil" />
      <p>
        Me chamo Werveton da Fonseca Eduardo, acadêmico do curso de Tecnologia em Sistemas para Internet.
      </p>
    </section>
  );
}

export default AboutSection;