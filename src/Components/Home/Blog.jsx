import React from "react";
import parse from "html-react-parser";
const blogPosts = [
  {
    id: 2,
    title: "One of the defining characteristics of civil construction",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/articles/small/17383946732.jpg",
    link: "/blog/2",
  },
  // Add more blog posts here as needed
];

const Blog = ({ blog }) => {
  return (
    <section className="blog-section">
      <div className="blog-container">
        {blog && parse(blog)}
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div className="blog-card" key={post.id}>
              <img src={post.image} alt={post.title} className="blog-img" />
              <div className="blog-body">
                <h3 className="blog-title">
                  <a href={post.link}>{post.title}</a>
                </h3>
                <a className="blog-btn" href={post.link}>
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
