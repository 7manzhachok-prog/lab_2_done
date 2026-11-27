const skills = ['HTML, React (базово)', 'Git, GitHub', 'Основи інтернет-безпеки']

function Skills() {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <ol>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ol>
      <p>Мови: українська — рідна, англійська — технічна.</p>
    </section>
  )
}

export default Skills
