import ExperienceItem from './ExperienceItem'

const items = [
  {
    title: 'Навчальні проєкти',
    period: '2025 — теперішній час',
    points: [
      'Верстка вебсторінок за допомогою HTML.',
      'Аналіз роботи сайтів у Chrome DevTools.',
      'Використання Git для контролю версій.',
    ],
  },
  {
    title: 'Курс «Безпека в інтернеті під час війни»',
    period: '2026',
    points: ['Пройдено практичний курс на Prometheus (15 годин), отримано сертифікат.'],
  },
]

function Experience() {
  return (
    <section id="experience">
      <h2>Досвід роботи</h2>
      {items.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  )
}

export default Experience
