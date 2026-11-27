function ExperienceItem({ title, period, points }) {
  return (
    <article>
      <h3>{title}</h3>
      <p><strong>Період:</strong> {period}</p>
      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  )
}

export default ExperienceItem
