import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full relative bottom-0 bg-[#0B1018] border-t border-[rgba(145,164,183,0.16)] flex flex-col items-center justify-center py-8 md:py-10 px-margin-mobile md:px-margin-desktop z-10">
            <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="flex flex-col items-start gap-2.5">
                    <div className="flex items-center gap-3">
                        <img
                            className="h-9 w-9 object-contain rounded-full border border-[rgba(145,164,183,0.28)] bg-white"
                            src="/Tronix3650final_circular.png"
                            alt="Tronix365 circular emblem logo."
                            width="36"
                            height="36"
                        />
                        <span className="font-space text-xl font-bold text-[#EAF2F8] tracking-tight">Tronix365</span>
                    </div>
                    <p className="font-inter text-sm text-[#91A4B7] max-w-xs leading-snug">
                        Transforming Innovative Ideas Into Reality<br />Since 2017
                    </p>
                </div>
                <div className="flex flex-col gap-2">
                    <h4 className="font-space text-sm font-semibold text-[#EAF2F8] uppercase tracking-wider mb-1">Navigation</h4>
                    <Link to="/" className="font-inter text-sm text-[#91A4B7] hover:text-[#00D9F5] transition-colors">Careers Home</Link>
                    <Link to="/internship" className="font-inter text-sm text-[#91A4B7] hover:text-[#00D9F5] transition-colors">Internship Program</Link>
                    <Link to="/apply" className="font-inter text-sm text-[#91A4B7] hover:text-[#00D9F5] transition-colors">Apply Now</Link>
                    <a
                        href="https://www.tronix365.in/e-commerse/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-inter text-sm text-[#00D9F5] hover:underline underline-offset-4"
                    >
                        Shop E-Commerce
                    </a>
                </div>
                <div className="flex flex-col gap-2">
                    <h4 className="font-space text-sm font-semibold text-[#EAF2F8] uppercase tracking-wider mb-1">Contact Us</h4>
                    <div className="flex flex-col gap-1.5 font-inter text-sm text-[#91A4B7]">
                        <p><span className="text-[#00D9F5] font-medium">Email:</span> admin@tronix365.in</p>
                        <p><span className="text-[#00D9F5] font-medium">Phone:</span> +91 88301 53805</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <h4 className="font-space text-sm font-semibold text-[#EAF2F8] uppercase tracking-wider mb-1">Visit Us</h4>
                    <div className="flex flex-col gap-1.5 font-inter text-sm text-[#91A4B7]">
                        <p className="leading-snug">Tronix365, Near Datta Mandir,<br />Sinhgad College Campus, Vadgaon Budruk,<br />Pune, Maharashtra 411041</p>
                        <a className="text-[#00D9F5] hover:underline text-sm font-medium flex items-center gap-1.5 mt-1" href="https://maps.app.goo.gl/V65P7a6YWds7MqNN6" target="_blank" rel="noopener noreferrer">
                            <span className="material-symbols-outlined text-base">map</span> View on Google Maps
                        </a>
                    </div>
                    <div className="mt-2 border-t border-[rgba(145,164,183,0.16)] pt-2">
                        <p className="font-plex-mono text-[11px] text-[#5C7085] uppercase tracking-wider">Founder &amp; CEO</p>
                        <p className="font-space text-sm text-[#EAF2F8] font-semibold">Mangesh Sanjay Adsule</p>
                    </div>
                </div>
            </div>
            <div className="w-full max-w-[1280px] mx-auto mt-8 pt-4 border-t border-[rgba(145,164,183,0.14)] text-center">
                <p className="font-inter text-xs text-[#91A4B7]">
                    © 2026 Tronix365 Engineering Labs. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
