import { useEffect, useState } from "react";
import { API } from "../api/api";
import { ProductCard } from "../components/product-card";

export const Home = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/products")
            .then((res) => setData(res.data.products))
            .catch((err) => console.log(err));
    });

    return (
        <>
            <div className="container grid grid-cols-4 gap-3 items-center justify-center">
                {data.map((item) => (
                    <ProductCard
                        img={item.images}
                        title={item.title}
                        key={item.id}
                        id={item.id}
                    />
                ))}
            </div>
        </>
    );
};
