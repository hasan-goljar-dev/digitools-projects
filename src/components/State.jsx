import React from 'react';

const State = () => {
    return (
        <>
            <div className="bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white py-12">

                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center items-center">
                    <div className="space-y-2 border-b md:border-b-0 md:border-r border-white/20 py-6">
                        <h2 className="text-4xl md:text-5xl font-bold">50K+</h2>
                        <p className="opacity-90">Active Users</p>
                    </div>
                    <div className="space-y-2 border-b md:border-b-0 md:border-r border-white/20 py-6">
                        <h2 className="text-4xl md:text-5xl font-bold">200+</h2>
                        <p className="opacity-90">Premium Tools</p>
                    </div>
                    <div className="space-y-2 py-6">
                        <h2 className="text-4xl md:text-5xl font-bold">4.9</h2>
                        <p className="opacity-90">Rating</p>
                    </div>

                </div>
            </div>
            <div className="bg-base-100 py-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-base-content">
                    Premium Digital Tools
                </h2>

                <p className="text-base-content/60 mt-4 max-w-2xl mx-auto">
                    Choose from our curated collection of premium digital products designed
                    to boost your productivity and creativity.
                </p>
            </div>
        </>
    );
};

export default State;