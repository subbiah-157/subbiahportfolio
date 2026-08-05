"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import {
  FaUser,
  FaProjectDiagram,
  FaSignOutAlt,
  FaBars,
  FaFileUpload,
  FaCheckCircle,
  FaTimesCircle,
  FaChevronLeft,
  FaFolderOpen,
  FaTimes,
  FaEye,
  FaTrash
} from "react-icons/fa";
import ProjectManager from "@/components/ProjectManager";
import "./Dashboard.css";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState(null);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  // 📱 Detect Mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setSidebarOpen(false); // Default to closed on mobile
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 🔐 Get user
  const fetchUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
      } else {
        router.push("/login");
      }
    } catch {
      router.push("/login");
    }
  };

  useEffect(() => {
    fetchUser();
  }, [router]);

  // 🔓 Logout with Confirmation
  const logout = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your session!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6366f1",
      cancelButtonColor: "#f87171",
      confirmButtonText: "Yes, logout!",
      background: "#0f172a",
      color: "#f1f5f9"
    });

    if (result.isConfirmed) {
      await fetch("/api/auth/logout");
      toast.success("Logged out successfully");
      router.push("/login");
    }
  };

  // 📄 Handle file
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // 📤 Upload resume
  const uploadResume = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/auth/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Resume uploaded successfully");
        fetchUser(); // 🔄 refresh status
        setFile(null);
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  // 📄 View Resume
  const viewResume = () => {
    window.open("/resume", "_blank"); // ✅ clean URL
  };

  const deleteResume = async () => {
    const result = await Swal.fire({
      title: "Delete Resume?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#94a3b8",
      confirmButtonText: "Yes, delete it!",
      background: "#0f172a",
      color: "#f1f5f9"
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch("/api/auth/delete-resume", {
          method: "DELETE",
        });

        if (res.ok) {
          toast.success("Resume deleted");
          fetchUser(); // refresh UI
        } else {
          const data = await res.json();
          toast.error(data.error);
        }
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  // ⏳ Loading
  if (!user) {
    return (
      <div className="dashboard-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ fontSize: '14px', fontWeight: '600', color: '#6366f1' }}
        >
          Initializing Dashboard...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Toaster position="top-right" />
      {/* 📌 SIDEBAR */}
      <motion.div
        className={`dashboard-sidebar ${sidebarOpen ? "open" : "closed"}`}
        data-lenis-prevent
        initial={false}
        animate={{
          width: isMobile ? (sidebarOpen ? 280 : 0) : (sidebarOpen ? 280 : 80),
          x: isMobile ? (sidebarOpen ? 0 : "-100%") : 0,
          opacity: isMobile && !sidebarOpen ? 0 : 1
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Mobile Close Button */}
        <button
          className="mobile-sidebar-close"
          onClick={() => setSidebarOpen(false)}
        >
          <FaTimes />
        </button>

        <div className="sidebar-top-branding">
          {sidebarOpen && <span className="sidebar-brand-text">ADMIN DASHBOARD</span>}
        </div>

        {/* 👤 USER PROFILE */}
        <div className="sidebar-profile">
          <div className="sidebar-avatar" title={user?.name || "Admin"}>
            {user?.name ? user.name.charAt(0).toUpperCase() : "A"}
          </div>

          {sidebarOpen && (
            <div className="sidebar-info-wrapper">
              <h3 className="sidebar-user-name">
                {user?.name || "Administrator"}
              </h3>
              <p className="sidebar-user-email">{user?.email}</p>
              <div className="sidebar-badge-container">
                <span className="sidebar-badge">Administrator</span>
              </div>
            </div>
          )}
        </div>

        {/* 📁 MENU */}
        <ul className="sidebar-menu">
          <li className="menu-item active" title={!sidebarOpen ? "Projects" : ""}>
            <FaFolderOpen className="menu-icon" />
            {sidebarOpen && <span>Projects</span>}
          </li>
        </ul>

        {/* 🔓 LOGOUT */}
        <button onClick={logout} className="sidebar-logout" title={!sidebarOpen ? "Logout" : ""}>
          <FaSignOutAlt className="menu-icon" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </motion.div>

      {/* 📌 MAIN CONTENT */}
      <div className="dashboard-main">
        {/* 🔝 HEADER */}
        <header className="dashboard-header">
          <div className="header-left">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sidebar-toggle"
            >
              {sidebarOpen ? <FaChevronLeft /> : <FaBars />}
            </button>
            <div className="header-welcome">
              <h2>Welcome back, <span className="highlight">{user?.name || user?.email?.split('@')[0] || "Admin"}</span></h2>
            </div>
          </div>

          {/* 📄 Resume Upload & View */}
          <div className="resume-section">
            <div className="resume-status">
              <span className="status-label">Resume Status:</span>
              {user?.hasResume ? (
                <span className="status-check"><FaCheckCircle /> Uploaded</span>
              ) : (
                <span className="status-missing"><FaTimesCircle /> Missing</span>
              )}
            </div>

            {user?.hasResume && (
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={viewResume} className="view-resume-btn">
                  <FaEye /> View Mode
                </button>
                <button onClick={deleteResume} className="delete-resume-btn">
                  <FaTrash /> Delete
                </button>
              </div>
            )}

            <div className="file-input-wrapper">
              <input
                type="file"
                id="resume-upload"
                onChange={handleFileChange}
                className="hidden-input"
                style={{ display: 'none' }}
              />
              <label htmlFor="resume-upload" className="custom-file-upload">
                <FaFileUpload />
                {file ? file.name.substring(0, 15) + "..." : "Select File"}
              </label>
            </div>

            <button
              onClick={uploadResume}
              className="upload-button"
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload Now"}
            </button>
          </div>
        </header>

        {/* 📄 CONTENT AREA */}
        <main className="dashboard-content" data-lenis-prevent>
          {user && user._id && <ProjectManager user={user} />}
        </main>
      </div>
    </div>
  );
}