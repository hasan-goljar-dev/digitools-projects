import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({ model, carts, setCarts }) => {
    const [isBuy, setIsBuy] = useState(false);

    const handleBuy = () => {
        setCarts([...carts, model]);
        setIsBuy(true);
        toast.success("Item added to cart")
    };

    return (
        <div className="card bg-base-100 shadow-lg border hover:shadow-xl transition">
            <div className="card-body">

                <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-full bg-base-200 flex items-center justify-center">
                        <img
                            src={model.image}
                            alt={model.name}
                            className="w-6 h-6 object-contain"
                        />
                    </div>

                    <div className={`badge 
                        ${model.tagType === "popular" && "badge-primary"}
                        ${model.tagType === "new" && "badge-success"}
                        ${model.tagType === "best-seller" && "badge-warning"}`}>
                        {model.tag}
                    </div>
                </div>

                <h2 className="card-title mt-3">
                    {model.name}
                </h2>

                <p className="text-base-content/60">
                    {model.description}
                </p>

                <div className="mt-2">
                    <span className="text-2xl font-bold">
                        ${model.price}
                    </span>
                    <span className="text-base-content/60">
                        /{model.period}
                    </span>
                </div>

                <ul className="space-y-2 mt-4">
                    {model.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                            <span className="text-green-500">✓</span>
                            {feature}
                        </li>
                    ))}
                </ul>

                <button
                    onClick={handleBuy}
                    disabled={isBuy}
                    className="btn w-full rounded-full bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white border-none"
                >
                    {isBuy ? "Added To Cart" : "Buy Now"}
                </button>

            </div>
        </div>
    );
};

export default ModelCard;