"use client"

import React from "react"
import Image from "next/image"

const Blog = () => {
  const limeGreen = "#d4ff61"

  const blogs = [
    {
      category: "Tips",
      author: "Ethan Marshall",
      authorImg: "/assets/p1.png",
      title: "Top 7 Pest Control Tips for a Bug-Free Home",
      date: "June 6, 2024",
      image: "/assets/b1.png",
      featured: true,
    },
    {
      category: "Product Review",
      author: "Rufus Carter",
      authorImg: "/assets/p2.png",
      title: "EcoGuard Pest Repellent Spray: Safe for Your Family and Pets",
      date: "September 29, 2024",
      image: "/assets/b2.png",
      featured: true,
    },
    {
      category: "Articles",
      author: "Rufus Carter",
      authorImg: "/assets/p2.png",
      title: "New Innovations in Pest Control: What's Coming in 2024",
      date: "June 6, 2024",
      image: "/assets/b3.png",
      featured: true,
    },
  ]

  return (
    <section id="blog" className="py-16 bg-white">
      <style jsx>{`
        .blog-card {
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .blog-card:hover .blog-image {
          transform: scale(1.05);
        }
        .blog-title:hover {
          color: #000;
          text-decoration: underline;
        }
        .explore-btn {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .explore-btn:hover {
          transform: translateY(-5px) scale(1.03);
          background-color: #000 !important;
          color: ${limeGreen} !important;
          box-shadow: 0 15px 30px rgba(212, 255, 97, 0.3) !important;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full border bg-gray-50 text-sm font-normal text-gray-800 mb-4">
            ◆ Our Blogs ◆
          </span>
          <h2 className="font-bold text-3xl md:text-4xl mb-4">
            Pest control 101: Mastering <br className="hidden md:block" /> your
            home defense
          </h2>
          <p
            className="text-gray-500 mx-auto"
            style={{ maxWidth: "700px" }}
          >
            Our blog breaks down the best practices for keeping your home
            pest-free, with easy-to-follow guides and expert insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {blogs.map((blog, index) => (
            <div key={index} className="blog-card h-full">
              <div
                className="relative overflow-hidden rounded-3xl mb-4"
                style={{ height: "250px" }}
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="blog-image object-cover transition-transform duration-500"
                />
                {blog.featured && (
                  <div className="absolute top-0 left-0 m-3">
                    <span
                      className="px-3 py-1 text-xs font-normal text-white rounded border border-white/25"
                      style={{
                        backdropFilter: "blur(10px)",
                        backgroundColor: "rgba(255,255,255,0.2)",
                      }}
                    >
                      ✨ Featured
                    </span>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center mb-2 gap-2">
                  <span className="px-2 py-1 text-xs font-normal text-gray-800 bg-gray-100 border rounded">
                    {blog.category}
                  </span>
                  <div className="flex items-center">
                    <Image
                      src={blog.authorImg}
                      alt={blog.author}
                      width={20}
                      height={20}
                      className="rounded-full mr-1 object-cover"
                    />
                    <span className="text-gray-500 font-bold text-xs">
                      {blog.author}
                    </span>
                  </div>
                </div>

                <h5
                  className="blog-title font-bold mb-2"
                  style={{ fontSize: "1.1rem", lineHeight: "1.4" }}
                >
                  {blog.title}
                </h5>

                <small className="text-gray-400">{blog.date}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            className="explore-btn font-bold px-10 py-3 border-0 shadow-lg"
            style={{
              backgroundColor: limeGreen,
              color: "black",
              borderRadius: "12px",
              fontSize: "1rem",
              letterSpacing: "0.5px",
            }}
          >
            Explore all blogs
          </button>
        </div>
      </div>
    </section>
  )
}

export default Blog
