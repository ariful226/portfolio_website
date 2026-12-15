// Academic background and education timeline
function Education() {

  const education = [
    {
      level: "Bachelor's Degree",
      title: "B.Sc. in Computer Science",
      institution: "Metropolitan University",
      detail: "Department of Computer Science",
      status: "Currently Studying",
      year: "3rd Semester"
    },
    {
      level: "Higher Secondary",
      title: "HSC",
      institution: "Shahjala Jameya Islami School and College",
      detail: "Higher Secondary Certificate",
      status: "Completed",
      year: ""
    },
    {
      level: "Secondary",
      title: "SSC",
      institution: "Sylhet Government Pilot High School",
      detail: "Secondary School Certificate",
      status: "Completed",
      year: ""
    }
  ];

  return (
    <section id="education" className="section-container section">

      <div className="section-heading">
        <p>MY ACADEMIC JOURNEY</p>
        <h2>My <span>Education</span></h2>
      </div>

      <div className="education-timeline">

        {education.map((item) => (
          <div className="education-card" key={item.level}>

            <div className="timeline-dot"></div>

            <div className="education-content">

              <span className="education-status">
                {item.status}
              </span>

              <p className="education-level">{item.level}</p>

              <h3>{item.title}</h3>

              <h4>{item.institution}</h4>

              <p>{item.detail}</p>

              {item.year && (
                <span className="education-year">
                  {item.year}
                </span>
              )}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Education;