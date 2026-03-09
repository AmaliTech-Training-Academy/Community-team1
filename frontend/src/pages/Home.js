import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { postAPI, categoryAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const SearchIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const PlusIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const MessageIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

const STATIC_CATEGORIES = ["Events", "Lost & Found", "Recommendations", "Help Requests"];

function toSlug(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const Home = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, catRes] = await Promise.allSettled([
          postAPI.getAll(),
          categoryAPI.getAll(),
        ]);

        if (postsRes.status === "fulfilled") {
          setPosts(postsRes.value.data.content || []);
        }
        if (catRes.status === "fulfilled") {
          const fetched = catRes.value.data || [];
          setCategories(
            fetched.length > 0
              ? fetched.map((c) => c.name)
              : STATIC_CATEGORIES
          );
        } else {
          setCategories(STATIC_CATEGORIES);
        }
      } catch {
        setCategories(STATIC_CATEGORIES);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredPosts = useMemo(() => {
    let result = posts;

    if (activeCategory !== "All") {
      result = result.filter((p) => p.categoryName === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.title?.toLowerCase().includes(q));
    }

    return result;
  }, [posts, activeCategory, searchQuery]);

  const allCategories = ["All", ...categories];

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-base text-body-tertiary">Loading posts...</p>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-5 md:gap-8">
      {/* Search + Create */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full items-center gap-3 md:max-w-[691px] md:flex-1">
          <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3">
            <SearchIcon className="shrink-0 text-body-secondary" />
            <input
              id="home-input-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title of post..."
              className="flex-1 border-0 bg-transparent text-sm text-dark-blue placeholder:text-body-secondary focus:outline-none"
              aria-label="Search posts"
            />
            {searchQuery && (
              <button
                id="home-btn-clear-search"
                type="button"
                onClick={() => setSearchQuery("")}
                className="shrink-0 text-body-secondary transition-colors hover:text-dark-blue"
                aria-label="Clear search"
              >
                <ClearIcon />
              </button>
            )}
          </div>
          <button
            id="home-btn-search"
            type="button"
            className="flex h-full items-center justify-center self-stretch rounded-lg border border-dark-blue bg-dark-blue px-3 py-2.5 text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
            aria-label="Search"
          >
            <SearchIcon size={20} />
          </button>
        </div>

        <Link
          id="home-link-create-post"
          to={user ? "/create-post" : "/login"}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-dark-blue py-3 text-base font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90 md:w-auto md:px-5 md:py-2.5 md:text-sm"
        >
          <span className="md:hidden"><PlusIcon size={24} /></span>
          <span className="hidden md:block"><PlusIcon size={20} /></span>
          <span>Create post</span>
        </Link>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-4">
        <span className="hidden text-base text-dark-blue md:inline">Categories:</span>
        <div className="flex flex-wrap items-center gap-2.5" role="toolbar" aria-label="Filter by category">
          {allCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                id={`home-btn-category-${toSlug(cat)}`}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md border px-3 py-0.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-badge-stroke bg-badge-fill text-dark-blue"
                    : "border-badge-stroke bg-bg-light text-dark-blue hover:bg-overlay-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {filteredPosts.length === 0 ? (
        <EmptyState hasFilters={searchQuery.trim() !== "" || activeCategory !== "All"} />
      ) : (
        <div className="flex flex-col gap-4">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
};

function EmptyState({ hasFilters }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-8">
      <img
        src="/assets/Messages 03.svg"
        alt=""
        className="h-[200px] w-[200px] md:h-[280px] md:w-[280px]"
        aria-hidden="true"
      />
      <p className="text-center text-base text-body-tertiary">
        {hasFilters
          ? "No posts match your search or filter"
          : "No posts have been made yet"}
      </p>
    </div>
  );
}

function PostCard({ post }) {
  return (
    <article id={`home-post-${post.id}`} className="rounded-lg border border-stroke-default bg-white p-5 transition-colors hover:border-stroke-medium">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-base font-semibold text-dark-blue">{post.title}</h2>
          <p className="mt-1 text-xs text-body-secondary">
            by {post.authorName} &middot;{" "}
            {new Date(post.createdAt).toLocaleDateString()}
            {post.categoryName && (
              <>
                {" "}&middot;{" "}
                <span className="inline-block rounded-md border border-badge-stroke bg-bg-light px-2 py-px text-xs font-medium text-dark-blue">
                  {post.categoryName}
                </span>
              </>
            )}
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-body-secondary">{post.content}</p>
      <div className="mt-3 flex items-center gap-1 text-xs text-body-tertiary">
        <MessageIcon />
        <span>{post.commentCount ?? 0} comments</span>
      </div>
    </article>
  );
}

export default Home;
