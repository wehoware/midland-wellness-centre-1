"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

type SidebarPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SidebarPopup: React.FC<SidebarPopupProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`xs-sidebar-group info-group ${isOpen ? "active" : ""}`}>
      {/* Overlay */}

      {/* Sidebar Content */}
      <div className="xs-sidebar-widget">
        <div className="sidebar-widget-container">
          <div className="widget-heading">
            <button
              onClick={onClose}
              className="close-side-widget"
            >
              <i className="far fa-times"></i>
            </button>
          </div>

          <div className="sidebar-textwidget">
            <div className="sidebar-info-contents">
              <div className="content-inner">
                {/* Logo */}
                <div className="logo">
                  <Link href="/">
                    <Image src="/assets/images/header_logo.png" alt="Logo" width={150} height={40} priority />
                  </Link>
                </div>

                {/* About Section */}
                <div className="content-box">
                  <h4>About Us</h4>
                  <p>
                    Expert physiotherapy, chiropractic care, massage therapy and
                    orthotics in Scarborough — helping you recover, heal, and
                    thrive for over 30 years.
                  </p>
                  <Link href="/about" className="theme-btn btn-one">
                    <span>About Us</span>
                  </Link>
                </div>

                {/* Contact Info */}
                <div className="contact-info">
                  <h4>Contact Info</h4>
                  <ul>
                    <li>2555 Eglinton Ave. E, Scarborough, ON M1K 5J1</li>
                    <li>
                      <Link href="tel:+14162617246">+1 416-261-7246</Link>
                    </li>
                    <li>
                      <Link href="mailto:info@midlandwellnesscentre.com">info@midlandwellnesscentre.com</Link>
                    </li>
                  </ul>
                </div>

                {/* Social Links */}
                <ul className="social-box flex gap-4">
                  <li>
                    <Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarPopup;
