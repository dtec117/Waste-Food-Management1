import { Link } from "react-router-dom";

const Products = () => {
    return (
        <div className="absolute left-1/2 -translate-x-1/2  bg-white shadow-lg rounded-lg py-3 w-64 z-50">
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Product 1</Link>
            <Link to="#" className="block px-4 py-2 hover:bg-gray-100">Product 2</Link>
        </div>
    );
};

export default Products;