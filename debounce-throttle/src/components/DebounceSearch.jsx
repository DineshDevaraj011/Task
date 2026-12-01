import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { getProducts } from "../services/productApi";
import ProductCard from "./ProductCard";

function DebounceSearch() {

    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Debounce search value
    const debouncedSearch = useDebounce(search, 500);

    // Fetch products
    useEffect(() => {

        const fetchProducts = async () => {

            try {
                setLoading(true);
                setError("");

                const data = await getProducts();

                setProducts(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    // Filter after debounce
    const filteredProducts = products.filter((product) =>
        product.title
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase())
    );

    return (

        <div className="search-section">

            <h2>Debounce Search</h2>

            <p>Search products with a 500ms delay.</p>

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <h3>Loading products...</h3>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <>
                    <p>
                        Products found: {filteredProducts.length}
                    </p>

                    <div className="product-grid">

                        {filteredProducts.length > 0 ? (

                            filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))

                        ) : (

                            <h3>No products found</h3>

                        )}

                    </div>
                </>
            )}

        </div>
    );
}

export default DebounceSearch;