import { useEffect, useState } from "react";
import { API } from "../api/api";
import { ProductCard } from "../components/product-card";

export const Contact = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/recipes")
            .then((res) => setData(res.data.recipes))
            .catch((err) => console.log(err));
    });

    return (
        <>
            <div className="container grid grid-cols-4 gap-3">
                {data.map((item) => (
                    <ProductCard
                        img={item.image}
                        title={item.name}
                        key={item.id}
                    />
                ))}
            </div>
        </>
    );
};
