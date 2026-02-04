import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Deno", "Express", "REST APIs", "GraphQL"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "GitHub", "VS Code", "npm", "Webpack", "Docker"]
    },
    {
      category: "Databases",
      skills: ["MongoDB", "PostgreSQL", "Firebase", "Redis"]
    }
  ]

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills & Technologies</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3 className="category-title">{category.category}</h3>
            <div className="skills-list">
              {category.skills.map((skill, i) => (
                <div key={i} className="skill-item">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills