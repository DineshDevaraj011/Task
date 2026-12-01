
import  { useCallback, useEffect, useRef, useState } from "react";
import throttle from "../utils/throttle";

const API_URL = "https://dummyapi.codesmash.in/api/products";

const LIMIT = 10;
const TOTAL_PRODUCTS = 200;

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const cacheRef = useRef({});

    
    const firstPageRef = useRef(0);
    const lastPageRef = useRef(0);


    const loadingRef = useRef(false);

    const throttledScrollRef = useRef(null);
    const bottomFetchArmedRef = useRef(true);

    const displayPage = useCallback((pageNumber, direction = "replace") => {

        const cachedProducts = cacheRef.current[pageNumber] || [];

        if (direction === "up") {
            firstPageRef.current = pageNumber;
            setPage(pageNumber);
            setProducts((currentProducts) => [...cachedProducts, ...currentProducts]);
        } else if (direction === "down") {
            lastPageRef.current = pageNumber;
            setProducts((currentProducts) => [...currentProducts, ...cachedProducts]);
        } else {
            firstPageRef.current = pageNumber;
            lastPageRef.current = pageNumber;
            setPage(pageNumber);
            setProducts(cachedProducts);
        }
    }, []);


    const fetchProducts = useCallback(async (pageNumber, direction = "replace") => {

        if (loadingRef.current) return;

       
        if (cacheRef.current[pageNumber]) {
            displayPage(pageNumber, direction);
            return;
        }

        loadingRef.current = true;
        setLoading(true);
        setError("");

        try {

            const skip = pageNumber * LIMIT;

            const response = await fetch(
                `${API_URL}?limit=${LIMIT}&skip=${skip}`
            );

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const result = await response.json();

        
            const newProducts = Array.isArray(result)
                ? result
                : result.products || result.data || [];

            if (!Array.isArray(newProducts)) {
                throw new Error("Invalid API response");
            }

          
            cacheRef.current[pageNumber] = newProducts;

            displayPage(pageNumber, direction);

        } catch (err) {
            setError(err.message);
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    }, [displayPage]);


    const handleScroll = useCallback((direction) => {

        if (loadingRef.current) return;

        if (direction === "down") {

            const nextPage = lastPageRef.current + 1;

            if (nextPage * LIMIT >= TOTAL_PRODUCTS) return;

            fetchProducts(nextPage, "down");
        }

        if (direction === "up") {

            const previousPage = firstPageRef.current - 1;

            if (previousPage >= 0) {
                fetchProducts(previousPage, "up");
            }
        }
    }, [fetchProducts]);

    
    useEffect(() => {
        const throttledScroll = throttle(handleScroll, 1000);
        throttledScrollRef.current = throttledScroll;
        let mounted = true;

        queueMicrotask(() => {
            if (mounted) {
                fetchProducts(0);
            }
        });

        return () => {
            mounted = false;
            throttledScroll.cancel();
            throttledScrollRef.current = null;
        };
    }, [fetchProducts, handleScroll]);

    const handleContainerScroll = (event) => {
        const { scrollTop, clientHeight, scrollHeight } = event.currentTarget;

        if (scrollTop <= 20) {
            throttledScrollRef.current?.("up");
            return;
        }

        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;
        if (!isAtBottom) {
            bottomFetchArmedRef.current = true;
            return;
        }

        if (bottomFetchArmedRef.current && !loadingRef.current) {
            bottomFetchArmedRef.current = false;
            throttledScrollRef.current?.("down");
        }
    };

    return (
        <div className="product-container">

            <h2>Product Store</h2>

            <p>
                Showing {products.length ? page * LIMIT + 1 : 0}
                {" - "}
                {page * LIMIT + products.length}
                {" / "}
                {TOTAL_PRODUCTS}
            </p>

            <div
                className="product-scroll"
                onScroll={handleContainerScroll}
            >

                <div className="product-grid">

                    {products.map((product, index) => (

                        <div
                            className="product-card"
                            key={product.id || index}
                        >

                            <img
                                src={product.thumbnail || product.image}
                                alt={product.title || product.name || "Product"}
                            />

                            <h3>
                                {product.title || product.name}
                            </h3>

                            <p>₹{product.price}</p>

                        </div>

                    ))}

                </div>

                {loading && (
                    <p className="loading">Loading products...</p>
                )}

                {error && (
                    <p className="error">{error}</p>
                )}

            </div>

        </div>
    );
};

export default ProductList;
