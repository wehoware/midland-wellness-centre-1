import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/constants";
import './banner-animations.css';
export default function Banner() {
  return (
        <section className="banner-style-two p_relative banner-animated">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/hospital3.png)" }}></div>
            <div className="auto-container">
                <div className="content-box">
                    <h1 style={{ marginBottom: '16px' }}>Wellness Centre in Scarborough for Pain Relief &amp; Recovery</h1>
                    <p style={{ marginBottom: '0px' }}>Struggling with pain or mobility issues? Visit a trusted wellness centre in Scarborough offering expert physiotherapy, chiropractic care, massage therapy, and rehabilitation services. Our team focuses on personalised treatments to help you recover faster, reduce pain, and regain strength. Start your journey to better health today with advanced care designed for long-term results.</p>
                    <div className="mobile-hero-image">
                        <Image
                            src="/assets/images/banner/hospital3.png"
                            alt="Physiotherapy treatment at Midland Wellness Centre Scarborough"
                            width={1080}
                            height={1080}
                            priority
                            style={{ width: '100%', height: '260px', objectFit: 'cover', objectPosition: 'center 30%', borderRadius: '12px', display: 'block' }}
                        />
                    </div>
                    <div className="lower-box">
                        <div className="btn-box" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                            <Link href="/appointments" className="btn-primary-animated" style={{
                                fontSize: 'clamp(12px, 2.5vw, 14px)',
                                color: '#ffffff',
                                padding: 'clamp(8px, 2vw, 12px) clamp(16px, 4vw, 24px)',
                                borderRadius: '6px',
                                textDecoration: 'none',
                                display: 'inline-block',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                minWidth: 'fit-content'
                            }}><span style={{ display: 'block' }}>Book Appointment</span></Link>
                            <Link href={`tel:${SITE_CONFIG.phone}`} className="btn-secondary-animated" style={{
                                fontSize: 'clamp(12px, 2.5vw, 14px)',
                                backgroundColor: '#28a745',
                                color: '#ffffff',
                                padding: 'clamp(8px, 2vw, 12px) clamp(16px, 4vw, 24px)',
                                borderRadius: '6px',
                                textDecoration: 'none',
                                display: 'inline-block',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                minWidth: 'fit-content'
                            }}><span style={{ display: 'block' }}>Call Now</span></Link>
                        </div>
                        <div className="doctors-list">
                            <ul className="thumb-box clearfix">
                                <li style={{
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    display: 'inline-block',
                                    width: '45px',
                                    height: '45px'
                                }}>
                                    <Image 
                                        src="/assets/images/banner/docprofile1.webp" 
                                        alt="Doctor at Midland Wellness Centre" 
                                        width={45} 
                                        height={45} 
                                        priority 
                                        style={{
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            display: 'block',
                                            width: '100%',
                                            height: '100%'
                                        }}
                                    />
                                </li>
                                <li style={{
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    display: 'inline-block',
                                    width: '45px',
                                    height: '45px'
                                }}>
                                    <Image 
                                        src="/assets/images/banner/docprofile2.webp" 
                                        alt="Doctor at Midland Wellness Centre" 
                                        width={45} 
                                        height={45} 
                                        priority 
                                        style={{
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            display: 'block',
                                            width: '100%',
                                            height: '100%'
                                        }}
                                    />
                                </li>
                                <li style={{
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    display: 'inline-block',
                                    width: '45px',
                                    height: '45px'
                                }}>
                                    <Image 
                                        src="/assets/images/banner/docprofile3.webp" 
                                        alt="Doctor at Midland Wellness Centre" 
                                        width={45} 
                                        height={45} 
                                        priority 
                                        style={{
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            display: 'block',
                                            width: '100%',
                                            height: '100%'
                                        }}
                                    />
                                </li>
                                <li style={{
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    display: 'inline-block',
                                    width: '45px',
                                    height: '45px'
                                }}>
                                    <Image 
                                        src="/assets/images/banner/docprofile4.webp" 
                                        alt="Doctor at Midland Wellness Centre" 
                                        width={45} 
                                        height={45} 
                                        priority 
                                        style={{
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            display: 'block',
                                            width: '100%',
                                            height: '100%'
                                        }}
                                    />
                                </li>
                            </ul>
                            <h3>30+</h3>
                            <span>Years of Expert Care</span>
                        </div>
                    </div>
                    <div className="cta-section" style={{ marginTop: '30px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#007acc' }}>"Are You Still in Pain?"</h3>
                        <p style={{ marginBottom: '15px' }}>Are you still dealing with chronic pain, injuries, or mobility problems? At our wellness centre in Scarborough, we provide advanced, non-invasive treatments to help you feel better and move freely again. Whether it's back pain, sports injury, or joint discomfort, our experienced team is ready to help you recover.</p>
                        <p style={{ marginBottom: '25px' }}>We focus on identifying the root cause of your condition and creating personalised treatment plans. Our goal is not just temporary relief but long-term healing and improved quality of life.</p>
                    </div>
                </div>
            </div>
        </section>
  );
}
