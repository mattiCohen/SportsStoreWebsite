
export const fetchProducts = async () => {
    try {
        const response = await fetch('https://dummyjson.com/products/category/sports-accessories');
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.statusText);
        }
        const result = await response.json();
        return result.products;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};

