import React,{useEffect,useState} from 'react';
import {useParams} from 'react-router-dom';

function ProductDetails() {
    const { id } = useParams();     
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:5000/api/products/${id}`)
        .then((res) => res.json())
        .then(setProduct);
    },[id]);

      const addRevision = () =>{
        fetch(`http://localhost:5000/api/products/${id}/revisions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ changes: 'Updated description' })
        })
        .then(res => res.json())
        .then(newRevision => {
            setProduct(prevProduct => ({
                ...prevProduct,
                revisions: [...(prevProduct.revisions || []), newRevision]
            }));
        });
      }

      const releaseRevision = (revisionId) => {
        fetch(`http://localhost:5000/api/revisions/${revisionId}/release`, {
            method: 'PUT',  
            headers:{
                'Content-Type': 'application/json'
            }
        })
        .then(res => res.json())
        .then(updatedRevision => {
            setProduct(prevProduct => ({
                ...prevProduct,
                revisions: prevProduct.revisions.map(rev =>
                    rev.id === updatedRevision.id ? updatedRevision : rev
                )
            }));
        });
      };

    if(!product){
        return <div>Loading...</div>;
    }

    return(
        <div>
            <Link to="/">Back to Products</Link>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>Revisions</h3>
            <table border="1" cellPadding="3">
                <thead>
                    <tr>
                        <th>Revision Number</th>
                        <th>Status</th>     
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {product.revisions && product.revisions.map(revision => (
                        <tr key={revision.id}>
                            <td>{revision.number}</td>
                            <td>{revision.status}</td>
                            <td>
                                {revision.status === 'Draft' && (
                                    <button onClick={() => releaseRevision(revision.id)}>Release</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button onClick={addRevision}>Add Revision</button> 
        </div>
    )
}

export default ProductDetails;