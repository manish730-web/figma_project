import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaHouse,
  FaUser,
  FaCalendarDays,
  FaTag,
  FaMagnifyingGlass,
} from "react-icons/fa6";
import Blogimg1 from "../../assets/Gallery/Blogimg1.jpg";
import Blogimg2 from "../../assets/Gallery/Blogimg2.jpg";
import Blogimg3 from "../../assets/Gallery/Blogimg3.jpg";
import Benefits from "../shop/Compare/Benefits/Benefits";
import "./Blog.css";


const posts = [
  {
    id: 1,
    title: "Going all-in with millennial design",
    author: "Admin",
    date: "14 Oct 2022",
    category: "Wood",
    img :Blogimg1,
    excerpt:
      "Warm oak tables, tactile linen upholstery, and open-shelf styling continue to shape how younger homeowners design flexible living spaces that balance work and rest.",
    fullText:
      "Rather than chasing stark minimalism, today's interiors layer honest timber grains with soft neutral textiles and sculptural lighting so every room feels lived-in from day one.",
  },
  {
    id: 2,
    title: "Exploring new ways of decorating",
    author: "Admin",
    date: "14 Oct 2022",
    category: "Handmade",
    img: Blogimg2,
    excerpt:
      "Thoughtful room planning starts with proportion and natural light—pairing handcrafted rattan accents with calm, neutral foundations for effortless seasonal updates.",
    fullText:
      "Swapping a woven pendant, ceramic vessel, or textured throw pillow can shift the mood of an entire dining or living room without replacing core investment pieces.",
  },
  {
    id: 3,
    title: "Handmade pieces that took time to make",
    author: "Admin",
    date: "14 Oct 2022",
    category: "Wood",
    img: Blogimg3,
    excerpt:
      "From kiln-dried joinery to hand-rubbed matte oil finishes, enduring furniture rewards patience in the workshop and ages gracefully inside your home.",
    fullText:
      "Each mortise-and-tenon joint and hand-woven seat cord is inspected for balance and longevity, creating heirloom pieces built for daily gathering.",
  },
];


const categories = [
  { name: "All", count: 3 },
  { name: "Crafts", count: 2 },
  { name: "Design", count: 8 },
  { name: "Handmade", count: 7 },
  { name: "Interior", count: 1 },
  { name: "Wood", count: 6 },
];


const recentPosts = [
  {
    title: "Going all-in with millennial design",
    date: "03 Aug 2022",
    img: posts[0].img,
  },
  {
    title: "Exploring new ways of decorating",
    date: "03 Aug 2022",
    img: posts[1].img,
  },
  {
    title: "Handmade pieces that took time to make",
    date: "03 Aug 2022",
    img: posts[2].img,
  },
];


function BlogBanner() {
  return (
    <section className="blog-banner d-flex align-items-center justify-content-center text-center">

     

      <div className="blog-banner-overlay"></div>

      <div className="position-relative z-1">

        <FaHouse className="blog-banner-icon mb-2" />

        <h1 className="display-5 fw-semibold mb-2">
          Blog
        </h1>

        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center mb-0">

            <li className="breadcrumb-item fw-semibold">
              <Link to="/" className="text-dark text-decoration-none">
                Home
              </Link>
            </li>

            <li className="breadcrumb-item active text-dark">
              Blog
            </li>

          </ol>
        </nav>

      </div>
    </section>
  );
}


function BlogPost({ post }) {

  const [expanded, setExpanded] = useState(false);

  return (
    <article className="blog-post mb-5">

      <div className="blog-post-image mb-3">
        <img src={post.img} alt={post.title} />
      </div>

      <div className="d-flex flex-wrap align-items-center gap-4 small blog-meta mb-3">

        <span>
          <FaUser /> {post.author}
        </span>

        <span>
          <FaCalendarDays /> {post.date}
        </span>

        <span>
          <FaTag /> {post.category}
        </span>

      </div>

      <h2 className="h3 fw-medium mb-3">
        {post.title}
      </h2>

      <p className="blog-description mb-3">
        {post.excerpt}
      </p>

      {expanded && (
        <p className="blog-description mb-3">
          {post.fullText}
        </p>
      )}

      <button
        type="button"
        className="read-more-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Show less" : "Read more"}
      </button>

    </article>
  );
}


function BlogSidebar({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <aside className="blog-sidebar ps-lg-4">

      {/* Search */}

      <div className="blog-search d-flex align-items-center px-3 mb-5">

        <input
          type="search"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control blog-search-input"
        />

        <FaMagnifyingGlass />

      </div>


      {/* Categories */}

      <div className="mb-5">

        <h3 className="h4 fw-medium mb-4">
          Categories
        </h3>

        <ul className="list-unstyled d-flex flex-column gap-4">

          {categories.map((cat) => (
            <li key={cat.name}>

              <button
                type="button"
                className={`blog-category ${
                  selectedCategory === cat.name ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat.name)}
              >

                <span>{cat.name}</span>
                <span>{cat.count}</span>

              </button>

            </li>
          ))}

        </ul>

      </div>


      {/* Recent Posts */}

      <div>

        <h3 className="h4 fw-medium mb-4">
          Recent Posts
        </h3>

        <div className="d-flex flex-column gap-4">

          {recentPosts.map((item) => (
            <div
              key={item.title}
              className="d-flex align-items-center gap-3"
            >

              <div className="recent-post-image">
                <img src={item.img} alt={item.title} />
              </div>

              <div>

                <p className="small fw-medium mb-1">
                  {item.title}
                </p>

                <span className="recent-post-date">
                  {item.date}
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>

    </aside>
  );
}


function Blog() {

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filteredPosts = posts.filter((post) => {

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;

  });

  return (
    <main>

      <BlogBanner />

      <section id="blog-section" className="container blog-section py-5 my-3">

        <div className="row g-5">

          {/* Blog Posts */}

          <div className="col-12 col-lg-8">

            {filteredPosts.length === 0 ? (

              <div className="text-center py-5 border rounded-3">

                <p className="blog-description">
                  No articles match your filter.
                </p>

                <button
                  className="btn btn-outline-dark rounded-0 px-4"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                >
                  Reset Filters
                </button>

              </div>

            ) : (

              filteredPosts.map((post) => (
                <BlogPost key={post.id} post={post} />
              ))

            )}


            {/* Pagination */}

            <div className="d-flex justify-content-center align-items-center gap-3 pt-3">

              {[1, 2, 3].map((number) => (
                <button
                  key={number}
                  className={`page-btn ${
                    page === number ? "active" : ""
                  }`}
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}

              <button
                className="page-btn px-4"
                onClick={() => setPage(page < 3 ? page + 1 : 1)}
              >
                Next
              </button>

            </div>

          </div>


          {/* Sidebar */}

          <div className="col-12 col-lg-4">

            <BlogSidebar
              search={search}
              setSearch={setSearch}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />

          </div>

        </div>

      </section>

      <Benefits />

    </main>
  );
}

export default Blog;