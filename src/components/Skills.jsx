// Display technical skills by category
function Skills() {

  const skillGroups = [
    {
      title: "Programming Languages",
      icon: "⌨️",
      skills: ["C", "C++", "Python"]
    },
    {
      title: "Web Development",
      icon: "🌐",
      skills: ["HTML", "CSS"]
    },
    {
      title: "Learning & Development",
      icon: "🚀",
      skills: ["Problem Solving", "Programming Practice"]
    }
  ];

  return (
    <section id="skills" className="section-container section">

      <div className="section-heading">
        <p>MY TECHNICAL KNOWLEDGE</p>
        <h2>My <span>Skills</span></h2>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>

            <div className="skill-icon">{group.icon}</div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;