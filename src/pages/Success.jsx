import React from 'react';
import { Link } from 'react-router-dom';

const Success = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B1018] px-4">
            <div className="max-w-md w-full bg-[#182330] border border-[#00D9F5]/40 p-8 rounded-[6px] text-center">
                <div className="w-16 h-16 bg-[#00D9F5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-[#00D9F5]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="font-space text-2xl sm:text-3xl font-bold text-[#EAF2F8] mb-3">
                    Registration Successful
                </h1>
                <p className="font-inter text-sm sm:text-base text-[#91A4B7] mb-8 leading-relaxed">
                    Your seat for the Tronix365 Internship Program is confirmed. A receipt and schedule details have been sent to your registered email.
                </p>
                <Link
                    to="/"
                    className="t365-btn-primary w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
                >
                    Return to Home
                </Link>
            </div>
        </div>
    );
};

export default Success;
