import React, { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { postAPI, categoryAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    categoryAPI
      .getAll()
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await postAPI.create({ title, content, categoryId: categoryId || null });
      navigate("/");
    } catch {
      setError("Failed to create post");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[600px] pt-12">
      <h1 className="text-xl font-semibold text-dark-blue">Create New Post</h1>
      {error && (
        <p className="mt-2 text-sm text-error-heading" role="alert">{error}</p>
      )}
      <form id="create-post-form" onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        <input
          id="create-post-input-title"
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <select
          id="create-post-select-category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue"
        >
          <option value="">Select Category (optional)</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <textarea
          id="create-post-textarea-content"
          rows={8}
          placeholder="Write your post content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          className="w-full rounded-lg border border-stroke-medium bg-overlay-primary px-4 py-3 text-sm text-dark-blue placeholder:text-body-secondary"
        />
        <button
          id="create-post-btn-submit"
          type="submit"
          className="w-full rounded-lg bg-dark-blue px-5 py-3 text-sm font-medium text-bg-light transition-colors hover:bg-dark-blue-hover active:opacity-90"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
