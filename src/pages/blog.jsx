import { useEffect, useState } from "react";
import { API } from "../api/api";
import { ProductCard } from "../components/product-card";

export const Blog = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/carts")
            .then((res) => setData(res.data.carts))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="container grid grid-cols-4 gap-3">
            {data.map((cart) =>
                cart.products.map((prod) => (
                    <ProductCard
                        img={prod.thumbnail}
                        key={prod.id}
                        title={prod.title}
                    />
                ))
            )}
        </div>
    );
};
