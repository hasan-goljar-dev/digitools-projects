import React from 'react';
import bannerImg from '../assets/banner.png'
import Playicn from '../assets/Vector (1).png'
import Circle from '../assets/Rectangle 2.png'

const Banner = () => {
    return (
        <div className="bg-base-100 mb-28">

        
            <div className="container mx-auto px-8 py-16">
                <div className="hero-content flex-col lg:flex-row-reverse gap-12">

                    {/* Image */}
                    <img
                        src={bannerImg}
                        className="max-w-md rounded-2xl shadow-lg"
                    />

                    {/* Content */}
                    <div>
                        <div className="badge badge-outline  bg-[#E1E7FF] p-4 rounded-2xl">
                            <img src={Circle} alt="" /> New: AI-Powered Tools Available
                        </div>

                        <h1 className="text-5xl font-bold leading-tight">
                            Supercharge Your <br />
                            Digital Workflow
                        </h1>

                        <p className="py-6 text-base-content/70 max-w-lg">
                            Access premium AI tools, design assets, templates, and productivity
                            software-all in one place. Start creating faster today.

                            Explore Products
                        </p>

                        <div className="flex gap-4">
                            <button className="btn bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full text-white border-none px-6">
                                Explore Products
                            </button>

                            <button className="btn btn-outline btn-primary rounded-full px-6">
                                <img src={Playicn} alt="" /> Watch Demo
                            </button>
                        </div>
                    </div>

                </div>
            </div>


            {/* Stats Section */}
            

        </div>
    );
};

export default Banner;