import {useEffect, useState} from 'react';
import {useFetch} from '../hooks/useFetch';


export default function ProductList() {
    const [url, setUrl] =useState("/api/products");
    const {data: products} = useFetch(url); //data is renameed to products

  return (
    <section>
    <h1> Product List </h1>
    {products && products.map((product) => (
        <div className="card" key={product.id}>
            <p className="id">{product.id}</p>
            <p className="name">{product.name}</p>
            <p className="info">
                <span>S${product.price}</span>
                <span className={product.in_Stock? "instock":"unavailable"}>
                        {product.in_Stock? "In_stock":"Unavailable"}
                </span>
                </p>
                </div>
    ))}
    </section>
  )
}


//  const [products,setProducts] = useState([]);
//     console.log(products);
//     useEffect( () => {
//         fetch("http://localhost:8000/products")
//         .then(response => response.json())
//         .then(data => setProducts(data));
//     },[])