import React, { useEffect, useState } from "react";
import { API } from "../api/api";
import { useParams } from "react-router-dom";

export const Detail = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        API.get(`/products/${id}`).then((res) => setData(res.data));
    }, [id]);

    return (
        <div className="container">
            <img src={data.thumbnail} alt="" />
            <h1>{data.title}</h1>
        </div>
    );
};
