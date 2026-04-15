import React from "react";

function ProjectsSection({ projetos }) {
  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div className="lista-projetos">
        {projetos.map((proj, idx) => (
          <div className="projeto" key={idx}>
            <img src={proj.imagem} alt={proj.nome} className="img-projeto" />
            <h3>{proj.nome}</h3>
            <p>{proj.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;