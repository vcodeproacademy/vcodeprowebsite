import React, { useState } from 'react';
import { Search, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import './Blog.css';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogCategories = [
    { id: 'all', name: 'All Posts' },
    { id: 'career', name: 'Career Tips' },
    { id: 'tech', name: 'Tech & Development' },
    { id: 'testing', name: 'Software Testing' },
    { id: 'ai', name: 'AI & Automation' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "How Playwright is Redefining Web Test Automation in 2026",
      summary: "Explore why modern engineering teams are transitioning from Selenium to Playwright, and learn how auto-waiting and network interception make tests bulletproof.",
      category: "testing",
      date: "Aug 08, 2026",
      readTime: "6 min read",
      author: "VCODE QA Team"
    },
    {
      id: 2,
      title: "AI Assisted Coding: GitHub Copilot and the Future of Developers",
      summary: "AI assistants are not replacing programmers; they are turning them into architects. Discover the prompt engineering patterns that will double your coding speed.",
      category: "ai",
      date: "Aug 02, 2026",
      readTime: "8 min read",
      author: "Lead Tech Advisor"
    },
    {
      id: 3,
      title: "Top 7 Digital Marketing Trends for E-commerce in Kerala",
      summary: "From local voice searches to hyper-targeted programmatic ad setups, learn the precise strategies that are generating leads for small and medium businesses.",
      category: "career",
      date: "Jul 28, 2026",
      readTime: "5 min read",
      author: "Digital Growth Lead"
    },
    {
      id: 4,
      title: "Demystifying Docker and Kubernetes: A DevOps Guide for Beginners",
      summary: "Stop deploying code manually. Learn how containerizing your application creates consistency across local and production cloud environments.",
      category: "tech",
      date: "Jul 22, 2026",
      readTime: "9 min read",
      author: "DevOps Engineer"
    },
    {
      id: 5,
      title: "A Step-by-Step Roadmap to Land a Tech Job as a Career Switcher",
      summary: "Whether you are from a civil, mechanical, or commerce background, here is how you can build a portfolio and transition to an IT role in 6 months.",
      category: "career",
      date: "Jul 15, 2026",
      readTime: "7 min read",
      author: "VCODEPRO Director"
    },
    {
      id: 6,
      title: "Understanding SQL Joins: The Ultimate Cheatsheet for QA & Devs",
      summary: "Database queries are vital. Master Inner Join, Left Join, and Right Join with real-world database testing examples and sample schemas.",
      category: "testing",
      date: "Jul 10, 2026",
      readTime: "5 min read",
      author: "DB Lead Mentor"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="blog-page">
      {/* Background Glowing Orbs */}
      <div className="glow-orb glow-orb-primary" style={{ top: '15%', right: '10%' }}></div>
      <div className="glow-orb glow-orb-secondary" style={{ top: '65%', left: '5%' }}></div>

      {/* Hero Header */}
      <section className="blog-hero section">
        <div className="container text-center">
          <span className="section-tag">RESOURCES</span>
          <h1 className="blog-title">Insights, News & Career Guides</h1>
          <p className="blog-subtitle">
            Stay updated with the latest in tech, AI integrations, test automation frameworks, and digital growth marketing strategies.
          </p>
        </div>
      </section>

      {/* Filter and Search controls */}
      <section className="search-filter-section">
        <div className="container search-filter-grid">
          {/* Category Tabs */}
          <div className="blog-categories glass-panel">
            {blogCategories.map((cat) => (
              <button
                key={cat.id}
                className={`blog-cat-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="search-box-container glass-panel">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </section>

      {/* Blog Cards List */}
      <section className="blog-list-section section">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className="no-posts-found text-center">
              <p>No articles found matching your query or selected category.</p>
            </div>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <article key={post.id} className="blog-card glass-panel">
                  <div className="blog-card-head">
                    <span className="blog-card-cat">{post.category}</span>
                    <span className="blog-card-readtime">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                  
                  <h2 className="blog-card-title">{post.title}</h2>
                  <p className="blog-card-summary">{post.summary}</p>
                  
                  <div className="blog-card-footer">
                    <div className="blog-card-author">
                      <User size={14} className="author-icon" />
                      <span>{post.author}</span>
                    </div>
                    <span className="blog-card-date">
                      <Calendar size={14} className="date-icon" />
                      <span>{post.date}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
