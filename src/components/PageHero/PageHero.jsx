import { Link } from 'react-router-dom'
import './PageHero.css'

function PageHero({ title, image }) {
  return (
    <section className="page-hero">
      <img
        className="page-hero__bg"
        src={image || 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80'}
        alt={title}
        loading="eager"
      />
      <div className="page-hero__overlay" />

      <div className="container page-hero__inner">
        <h1 className="page-hero__title">{title}</h1>
        <nav className="page-hero__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{title}</span>
        </nav>
      </div>
    </section>
  )
}

export default PageHero
