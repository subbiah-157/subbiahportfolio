"use client";

import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { 
  FaTrash, 
  FaEdit, 
  FaPlus, 
  FaCheckCircle, 
  FaRocket, 
  FaChartBar, 
  FaCloudUploadAlt, 
  FaGithub, 
  FaExternalLinkAlt,
  FaProjectDiagram,
  FaTimes,
  FaGlobe,
  FaMobileAlt,
  FaDesktop,
  FaExpand
} from "react-icons/fa";
import { MdOutlineDashboard } from "react-icons/md";
import "./ProjectManager.css";

export default function ProjectManager({ user }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const fileInputRef = useRef(null);
  const formRef = useRef(null);

  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    techStack: "",
    githubUrl: "",
    liveUrl: "",
    status: "not_started",
    isActive: true,
    categories: ["web"],
  });

  const [projectImage, setProjectImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // ✅ FILTERS STATE
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    visibility: "all",
    categories: [],
  });

  // ✅ FETCH PROJECTS
  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (res.ok) setProjects(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load projects");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ✅ STATS CALCULATION
  const total = projects.length;
  const completed = projects.filter(p => p.status === "completed").length;
  const ongoing = projects.filter(p => p.status === "ongoing").length;
  const activeCount = projects.filter(p => p.isActive).length;

  // ✅ FILTERS LOGIC
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleFilterCategoryToggle = (cat) => {
    setFilters(prev => {
      const categories = [...prev.categories];
      if (categories.includes(cat)) {
        return { ...prev, categories: categories.filter(c => c !== cat) };
      } else {
        return { ...prev, categories: [...categories, cat] };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      status: "all",
      visibility: "all",
      categories: [],
    });
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                         p.techStack?.toString().toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === "all" || p.status === filters.status;
    const matchesVisibility = filters.visibility === "all" || 
                             (filters.visibility === "active" ? p.isActive : !p.isActive);
    const matchesCategories = filters.categories.length === 0 || 
                             filters.categories.some(cat => p.categories?.includes(cat));
    
    return matchesSearch && matchesStatus && matchesVisibility && matchesCategories;
  });

  const isFiltering = filters.search !== "" || 
                     filters.status !== "all" || 
                     filters.visibility !== "all" || 
                     filters.categories.length > 0;

  // ✅ INPUT CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProjectForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCategoryToggle = (category) => {
    setProjectForm(prev => {
      const categories = [...prev.categories];
      if (categories.includes(category)) {
        return { ...prev, categories: categories.filter(c => c !== category) };
      } else {
        return { ...prev, categories: [...categories, category] };
      }
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProjectImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProjectImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ✅ ADD PROJECT
  const addProject = async () => {
    if (!user?._id) {
      toast.error("User session not found");
      return;
    }

    if (!projectForm.title || !projectImage) {
      toast.error("Title & Image are required");
      return;
    }

    const formData = new FormData();
    Object.keys(projectForm).forEach((key) => {
      if (key === 'categories') {
        formData.append(key, projectForm[key].join(','));
      } else {
        formData.append(key, projectForm[key]);
      }
    });
    formData.append("image", projectImage);
    formData.append("userId", user._id);

    setLoading(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        toast.success("Project launched successfully! 🚀");
        resetForm();
        fetchProjects();
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Failed to add project");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ EDIT
  const handleEdit = (p) => {
    setEditId(p._id);
    setProjectForm({
      title: p.title || "",
      description: p.description || "",
      techStack: Array.isArray(p.techStack) ? p.techStack.join(", ") : p.techStack || "",
      githubUrl: p.githubUrl || "",
      liveUrl: p.liveUrl || "",
      status: p.status || "not_started",
      isActive: p.isActive ?? true,
      categories: p.categories || ["web"],
    });
    setImagePreview(`/api/projects/image/${p._id}?t=${new Date(p.updatedAt).getTime()}`);
    setProjectImage(null);
    
    // Smoothly scroll to the form
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // ✅ UPDATE
  const updateProject = async () => {
    if (!editId) return;

    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(projectForm).forEach((key) => {
        if (key === 'categories') {
          formData.append(key, projectForm[key].join(','));
        } else {
          formData.append(key, projectForm[key]);
        }
      });

      if (projectImage) {
        formData.append("image", projectImage);
      }

      const res = await fetch(`/api/projects/${editId}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        toast.success("Project updated successfully! ✨");
        resetForm();
        fetchProjects();
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || "Failed to update project");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error during update");
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE
  const deleteProject = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This project will be permanently removed!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6366f1",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
      background: "#0f172a",
      color: "#fff",
      backdrop: `rgba(2, 6, 23, 0.8)`
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Project deleted");
        fetchProjects();
      } else {
        toast.error("Delete failed");
      }
    } catch {
      toast.error("Error deleting project");
    }
  };

  // ✅ RESET
  const resetForm = () => {
    setEditId(null);
    setProjectForm({
      title: "",
      description: "",
      techStack: "",
      githubUrl: "",
      liveUrl: "",
      status: "not_started",
      isActive: true,
      categories: ["web"],
    });
    setProjectImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'web': return <FaGlobe />;
      case 'mobile': return <FaMobileAlt />;
      case 'software': return <FaDesktop />;
      default: return null;
    }
  };

  const showImagePopup = (url, title) => {
    Swal.fire({
      title: title,
      imageUrl: url,
      imageAlt: title,
      showCloseButton: true,
      showConfirmButton: false,
      background: "#0f172a",
      color: "#fff",
      width: 'auto',
      customClass: {
        popup: 'pm-image-popup',
        image: 'pm-popup-img'
      }
    });
  };

  return (
    <div className="pm-container">
      
      {/* ================= STATS ================= */}
      <div className="pm-stats-grid">
        <div className="pm-stat-card">
          <div className="pm-stat-icon icon-total">
            <FaProjectDiagram />
          </div>
          <div className="pm-stat-info">
            <span className="pm-stat-value">{total}</span>
            <span className="pm-stat-label">Total Projects</span>
          </div>
        </div>
        
        <div className="pm-stat-card">
          <div className="pm-stat-icon icon-completed">
            <FaCheckCircle />
          </div>
          <div className="pm-stat-info">
            <span className="pm-stat-value">{completed}</span>
            <span className="pm-stat-label">Completed</span>
          </div>
        </div>

        <div className="pm-stat-card">
          <div className="pm-stat-icon icon-ongoing">
            <FaRocket />
          </div>
          <div className="pm-stat-info">
            <span className="pm-stat-value">{ongoing}</span>
            <span className="pm-stat-label">In Progress</span>
          </div>
        </div>

        <div className="pm-stat-card">
          <div className="pm-stat-icon icon-active">
            <FaChartBar />
          </div>
          <div className="pm-stat-info">
            <span className="pm-stat-value">{activeCount}</span>
            <span className="pm-stat-label">Active Online</span>
          </div>
        </div>
      </div>

      {/* ================= FILTERS ================= */}
      <div className="pm-filter-card">
        <div className="pm-filter-row">
          <div className="pm-search-box">
            <input 
              type="text" 
              name="search"
              placeholder="Search projects or tech..." 
              value={filters.search}
              onChange={handleFilterChange}
              className="pm-filter-input"
            />
          </div>

          <div className="pm-filter-group">
            <select name="status" value={filters.status} onChange={handleFilterChange} className="pm-filter-select">
              <option value="all">All Status</option>
              <option value="not_started">Not Started</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>

            <select name="visibility" value={filters.visibility} onChange={handleFilterChange} className="pm-filter-select">
              <option value="all">All Visibility</option>
              <option value="active">Active Only</option>
              <option value="inactive">Hidden Only</option>
            </select>
          </div>
          
          <div className="pm-filter-categories">
            {['web', 'mobile', 'software'].map(cat => (
              <button 
                key={cat}
                className={`pm-filter-cat-btn ${filters.categories.includes(cat) ? 'active' : ''}`}
                onClick={() => handleFilterCategoryToggle(cat)}
              >
                {getCategoryIcon(cat)}
              </button>
            ))}
          </div>

          <button className="pm-clear-btn" onClick={clearFilters} title="Clear Filters">
            <FaTrash />
          </button>
        </div>
      </div>

      {/* ================= FORM ================= */}
      {!isFiltering && (
        <div 
          ref={formRef} 
          className={`pm-form-card ${editId ? 'editing-mode' : ''}`}
        >
          <div className="pm-form-header">
            <h3 className="pm-form-title">
              <MdOutlineDashboard />
              <span>{editId ? "Update Project Details" : "Launch New Project"}</span>
            </h3>
            {editId && (
              <button className="pm-btn pm-btn-secondary" onClick={resetForm}>
                <FaTimes /> Cancel Edit
              </button>
            )}
          </div>

          <div className="pm-form-grid">
            <div className="pm-input-group">
              <label className="pm-label">Project Title</label>
              <input 
                className="pm-input"
                name="title" 
                placeholder="Enter project name..." 
                value={projectForm.title} 
                onChange={handleChange} 
              />
            </div>

            <div className="pm-input-group">
              <label className="pm-label">Project Categories</label>
              <div className="pm-category-toggles">
                {['web', 'mobile', 'software'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    className={`pm-cat-btn ${projectForm.categories.includes(cat) ? 'active' : ''}`}
                    onClick={() => handleCategoryToggle(cat)}
                  >
                    {getCategoryIcon(cat)}
                    <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pm-input-group full-width">
              <label className="pm-label">Tech Stack (comma separated)</label>
              <input 
                className="pm-input"
                name="techStack" 
                placeholder="React, Node.js, MongoDB..." 
                value={projectForm.techStack} 
                onChange={handleChange} 
              />
            </div>

            <div className="pm-input-group full-width">
              <label className="pm-label">Project Description</label>
              <textarea 
                className="pm-textarea"
                name="description" 
                placeholder="Tell us about this project..." 
                value={projectForm.description} 
                onChange={handleChange} 
              />
            </div>

            <div className="pm-input-group">
              <label className="pm-label">GitHub Repository URL</label>
              <input 
                className="pm-input"
                name="githubUrl" 
                placeholder="https://github.com/..." 
                value={projectForm.githubUrl} 
                onChange={handleChange} 
              />
            </div>

            <div className="pm-input-group">
              <label className="pm-label">Live Preview URL</label>
              <input 
                className="pm-input"
                name="liveUrl" 
                placeholder="https://project-demo.com" 
                value={projectForm.liveUrl} 
                onChange={handleChange} 
              />
            </div>

            <div className="pm-input-group">
              <label className="pm-label">Project Status</label>
              <select className="pm-select" name="status" value={projectForm.status} onChange={handleChange}>
                <option value="not_started">Not Started</option>
                <option value="ongoing">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="pm-input-group">
              <label className="pm-label">Visibility</label>
              <div className="pm-toggle-container" onClick={() => handleChange({ target: { name: 'isActive', type: 'checkbox', checked: !projectForm.isActive }})}>
                <input 
                  type="checkbox" 
                  name="isActive" 
                  checked={projectForm.isActive} 
                  onChange={() => {}} 
                  style={{ display: 'none' }}
                  className="pm-toggle-input"
                />
                <div className="pm-toggle-track">
                  <div className="pm-toggle-thumb"></div>
                </div>
                <span className="pm-label" style={{ color: projectForm.isActive ? '#10b981' : '#64748b' }}>
                  {projectForm.isActive ? 'Active & Visible' : 'Hidden / Draft'}
                </span>
              </div>
            </div>

            <div className="pm-upload-section">
              <div className="pm-image-preview-wrapper">
                <div className="pm-image-preview">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" />
                  ) : (
                    <FaCloudUploadAlt style={{ fontSize: '40px', opacity: 0.2 }} />
                  )}
                </div>
                {imagePreview && (
                  <button 
                    type="button"
                    className="pm-remove-preview-badge" 
                    onClick={handleRemoveImage}
                    title="Remove image preview"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
              <div className="pm-upload-controls">
                <div className="pm-upload-buttons-row">
                  <label className="pm-file-label">
                    <FaCloudUploadAlt /> {editId ? "Change Project Image" : "Upload Project Image"}
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleImageChange} 
                      style={{ display: 'none' }}
                      accept="image/*"
                    />
                  </label>
                  {imagePreview && (
                    <button 
                      type="button" 
                      className="pm-remove-image-btn" 
                      onClick={handleRemoveImage}
                    >
                      <FaTrash /> Remove Image
                    </button>
                  )}
                </div>
                <span className="pm-file-info">
                  {projectImage ? projectImage.name : "Recommended size: 1280x720px (JPG, PNG)"}
                </span>
              </div>
            </div>
          </div>

          <div className="pm-form-actions">
            <button className="pm-btn pm-btn-primary" onClick={editId ? updateProject : addProject} disabled={loading}>
              {loading ? (
                <div className="pm-spinner"></div>
              ) : (
                editId ? <><FaCheckCircle /> Update Project</> : <><FaPlus /> Launch Project</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ================= LIST ================= */}
      <div className="pm-list-header">
        <h3 className="pm-list-title">All Projects</h3>
      </div>

      <div className="pm-projects-grid">
        {filteredProjects.length === 0 ? (
          <div className="pm-empty-state">
            {projects.length === 0 ? "No projects found. Start by adding one above!" : "No projects match your filters."}
          </div>
        ) : (
          filteredProjects.map((p) => (
            <div key={p._id} className="pm-project-card">
              <div className="pm-project-image-wrapper" onClick={() => showImagePopup(`/api/projects/image/${p._id}?t=${new Date(p.updatedAt).getTime()}`, p.title)}>
                <img 
                  src={`/api/projects/image/${p._id}?t=${new Date(p.updatedAt).getTime()}`} 
                  alt={p.title} 
                  className="pm-project-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'; }}
                />
                <div className="pm-image-overlay">
                  <FaExpand className="pm-expand-icon" />
                </div>
              </div>

              <div className="pm-project-content">
                <div className="pm-project-header">
                  <div className="pm-project-title-area">
                    <h4 className="pm-project-title">{p.title}</h4>
                    <div className="pm-project-cat-icons">
                      {p.categories?.map(cat => (
                        <span key={cat} title={cat} className="pm-cat-icon">
                          {getCategoryIcon(cat)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={`pm-project-status-badge status-${p.status}`}>
                    {p.status.replace('_', ' ')}
                  </div>
                </div>
                <p className="pm-project-desc">{p.description}</p>
                
                <div className="pm-tech-tags">
                  {p.techStack && (Array.isArray(p.techStack) ? p.techStack : p.techStack.split(',')).map((tech, idx) => (
                    <span key={idx} className="pm-tech-tag">{tech.trim()}</span>
                  ))}
                </div>
              </div>

              <div className="pm-project-footer">
                <div className="pm-active-indicator">
                  <div className={`indicator-dot ${p.isActive ? 'active-dot' : 'inactive-dot'}`}></div>
                  <span>{p.isActive ? "Active" : "Inactive"}</span>
                </div>

                <div className="pm-project-actions">
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="pm-action-btn" title="GitHub">
                      <FaGithub />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="pm-action-btn" title="Live Preview">
                      <FaExternalLinkAlt />
                    </a>
                  )}
                  <button className="pm-action-btn edit" onClick={() => handleEdit(p)} title="Edit">
                    <FaEdit />
                  </button>
                  <button className="pm-action-btn delete" onClick={() => deleteProject(p._id)} title="Delete">
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}