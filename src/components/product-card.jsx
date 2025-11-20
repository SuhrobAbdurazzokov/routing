import React from "react";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ id, img, title }) => {
    const navigate = useNavigate();

    const navigateToDetail = () => {
        navigate(`/detail/${id}`);
    };

    return (
        <div
            onClick={navigateToDetail}
            className="container h-[500px] border border-red-600 p-4 rounded-[30px] m-3 cursor-pointer"
        >
            <img src={img} alt="" />
            <h2>{title}</h2>
        </div>
    );
};
