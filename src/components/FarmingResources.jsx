import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { articles, readingMinutes } from '../data/articles.js'

const categories = [...new Set(articles.map((article) => article.category))]

function ArticleCards({ items }) {
  return (
    <div className="customer-grid">
      {items.map((article) => (
        <article className="customer-card" key={article.slug}>
          <small>{article.category} · {readingMinutes(article)} min read</small>
          <h2><Link to={`/farming-resources/${article.slug}`}>{article.title}</Link></h2>
          <p>{article.summary}</p>
        </article>
      ))}
    </div>
  )
}

export function FarmingArticle() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  if (!article) {
    return (
      <section className="content-page">
        <h1>Article not found</h1>
        <p>Explore the resource library to find another guide.</p>
        <Link className="primary-link" to="/farming-resources">Back to Resources</Link>
      </section>
    )
  }

  const otherArticles = articles.filter((item) => item !== article)
  const related = [
    ...otherArticles.filter((item) => item.category === article.category),
    ...otherArticles.filter((item) => item.category !== article.category)
  ].slice(0, 3)

  return (
    <main className="content-page customer-page">
      <Link to="/farming-resources">← Back to Resources</Link>
      <article className="customer-section">
        <small>{article.category} · {readingMinutes(article)} min read</small>
        <h1>{article.title}</h1>
        <p>{article.summary}</p>
        {article.sections.map(([heading, body]) => (
          <section key={heading} className="customer-section">
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
      <section className="customer-section">
        <h2>Related Articles</h2>
        <ArticleCards items={related} />
      </section>
    </main>
  )
}

export default function FarmingResources() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const items = articles.filter((article) =>
    (!category || article.category === category) &&
    [article.title, article.category, article.summary, ...article.sections.flat()]
      .join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <main className="content-page customer-page">
      <h1>Farming Resources</h1>
      <p>Practical introductions to growing, handling and selling produce in Nigeria.</p>
      <div className="marketplace-controls">
        <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select aria-label="Article category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All Article Categories</option>
          {categories.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      {items.length ? <ArticleCards items={items} /> : <p role="status">No articles match your search and category.</p>}
    </main>
  )
}
