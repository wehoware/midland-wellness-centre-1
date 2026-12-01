import Layout from "../../../components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Cta from "../../../components/sections/home/Cta";
import { generateMetadata, defaultSEO } from "@/utils/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = generateMetadata({
  ...defaultSEO,
  title: "Our Team | Midland Wellness Centre - Scarborough",
  description: "Meet the experienced healthcare professionals at Midland Wellness Centre. Our team of physiotherapists, chiropractors, and massage therapists provide expert care in Scarborough.",
  keywords: "healthcare team scarborough, physiotherapist, chiropractor, massage therapist, medical professionals, wellness centre doctors",
  canonical: "/doctors",
  noindex: true,
});

export default function Doctors_Page() {

    return (
        <div className="boxed_wrapper">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Our Doctors">
                <section className="team-page-section pt_120 pb_90 centred">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-1.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Catherine Denuve</Link></h3>
                                            <span className="designation">Optegra eye</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-2.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Jenny Wilson</Link></h3>
                                            <span className="designation">Lens replacement</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-3.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Guy Hawkins</Link></h3>
                                            <span className="designation">Cataract surgery</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-4.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Jane Cooper</Link></h3>
                                            <span className="designation">Clarivu eye</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-5.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Wade Warren</Link></h3>
                                            <span className="designation">Glaucoma</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                                <div className="team-block-one wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                                    <div className="inner-box">
                                        <figure className="image-box"><Link href="/doctor-details"><Image src="/assets/images/team/team-6.jpg" alt="Midland Wellness Centre team member" width={416} height={430} priority /></Link></figure>
                                        <div className="content-box">
                                            <h3><Link href="/doctor-details">Esther Howard</Link></h3>
                                            <span className="designation">Laboratory</span>
                                            <ul className="social-links clearfix">
                                                <li><Link href="https://www.instagram.com/p/DaEoYrBhgkQ/?igsh=NGdlcGU3eXhtZTN0" target="_blank"><i className="fab fa-instagram"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <Cta/>
            </Layout>
        </div>
    )
}
