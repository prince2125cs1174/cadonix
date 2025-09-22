import React, { useEffect } from "react";
import {useEffect,useState} from 'react';



function ProductPage() {
    const [products, setProducts] = useState(null);

    useEffect(() =>{
        fetch('http://localhost:5000/api/products')
        .then(res => res.json())
        .then(setProducts);
    },[]);


    const addProduct =  () => {
        fetch('http://localhost:5000/api/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: 'New Product', description: 'Product Description' })
        })
        .then(res => res.json())
        .then(newProduct => {
            setProducts(prevProducts => [...prevProducts, newProduct]);
        });
    }

    return(

        <div>
            <h2>Products</h2>
            <table border = "1" cellPadding = "3">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Created</th>
                    </tr>
                </thead>
                <tbody>
                    {products && products.map(product => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.description}</td>
                            <td>{new Date().toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
                <button onClick={addProduct}>Add Product</button>   
            </table>
        </div>
    )
}

export default ProductPage;

