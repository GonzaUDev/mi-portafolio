function ProjectCard({ project }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      width: "250px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <p style={{fontSize: "12px", color: "gray"}}>
        {project.tech.join(" • ")}
      </p>

      <div style={{marginTop: "10px"}}>
        <a href={project.github} target="_blank">
          <button style={{marginRight: "5px"}}>GitHub</button>
        </a>

        <a href={project.demo} target="_blank">
          <button>Demo</button>
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;