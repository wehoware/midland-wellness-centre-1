import Image from "next/image";
import Link from "next/link";
export default function Working() {
  return (
        <section className="working-section sec-pad centred" style={{ paddingTop: '60px' }}>
            <div className="auto-container">
                <div className="sec-title mb_60">
                    <span className="sub-title mb_5">How It Works</span>
                    <h2>How it helps you to keep <br />healthy</h2>
                    <p>Keeping healthy is important for a happy and active life.Regular exercise, eating nutritious food, drinking enough water, and getting proper sleep help the body stay strong and prevent diseases. A healthy lifestyle also improves mental well-being, increases energy levels, and helps you focus better on daily activities. Staying healthy allows you to enjoy life and achieve your goals more effectively.</p>
                </div>
                <div className="inner-container p_relative">
                    <div className="arrow-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <Link href="/appointments" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="working-block-one">
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image" style={{
                                                borderRadius: '50%',
                                                overflow: 'hidden',
                                                display: 'block',
                                                width: '100%',
                                                height: '100%'
                                            }}>
                                                <Image 
                                                    src="/assets/images/resource/appointment2.webp" 
                                                    alt="Midland Wellness Centre step illustration" 
                                                    width={250} 
                                                    height={250} 
                                                    priority 
                                                    style={{
                                                        borderRadius: '50%',
                                                        objectFit: 'cover',
                                                        width: '100%',
                                                        height: '100%',
                                                        display: 'block'
                                                    }}
                                                />
                                            </figure>
                                            <span className="count-text">01</span>
                                        </div>
                                        <div className="lower-content">
                                            <h3>Get Appointment</h3>
                                            <p>On the other hand, we denounce with righteous indignation.</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <Link href="/appointments" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="working-block-one">
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image" style={{
                                                borderRadius: '50%',
                                                overflow: 'hidden',
                                                display: 'block',
                                                width: '100%',
                                                height: '100%'
                                            }}>
                                                <Image 
                                                    src="/assets/images/resource/checkup2.webp" 
                                                    alt="Midland Wellness Centre step illustration" 
                                                    width={250} 
                                                    height={250} 
                                                    priority 
                                                    style={{
                                                        borderRadius: '50%',
                                                        objectFit: 'cover',
                                                        width: '100%',
                                                        height: '100%',
                                                        display: 'block'
                                                    }}
                                                />
                                            </figure>
                                            <span className="count-text">02</span>
                                        </div>
                                        <div className="lower-content">
                                            <h3>Start Check-Up</h3>
                                            <p>On the other hand, we denounce with righteous indignation.</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <Link href="/appointments" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="working-block-one">
                                    <div className="inner-box">
                                        <div className="image-box">
                                            <figure className="image" style={{
                                                borderRadius: '50%',
                                                overflow: 'hidden',
                                                display: 'block',
                                                width: '100%',
                                                height: '100%'
                                            }}>
                                                <Image 
                                                    src="/assets/images/resource/healthylife2.webp" 
                                                    alt="Midland Wellness Centre step illustration" 
                                                    width={250} 
                                                    height={250} 
                                                    priority 
                                                    style={{
                                                        borderRadius: '50%',
                                                        objectFit: 'cover',
                                                        width: '100%',
                                                        height: '100%',
                                                        display: 'block'
                                                    }}
                                                />
                                            </figure>
                                            <span className="count-text">03</span>
                                        </div>
                                        <div className="lower-content">
                                            <h3>Enjoy Healthy Life</h3>
                                            <p>On the other hand, we denounce with righteous indignation.</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  );
}
