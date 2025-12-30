import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <>
      <h2>{product.title}</h2>
      <img src={product.image} width={200} />
      <p>Giá: {product.price}$</p>
      <p>Danh mục: {product.category}</p>
      <p>{product.description}</p>
    </>
  );
};

export default ProductDetail;
