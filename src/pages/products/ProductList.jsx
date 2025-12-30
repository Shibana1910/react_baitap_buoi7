import axios from "axios";
import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h5" mb={2}>
        Danh sách Products
      </Typography>

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardMedia
                component="img"
                image={product.image}
                sx={{
                  height: 180,
                  objectFit: "contain",
                  padding: 2,
                }}
              />

              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold" noWrap>
                  {product.title}
                </Typography>

                <Typography color="text.secondary">
                  Category: {product.category}
                </Typography>

                <Typography color="primary" fontWeight="bold">
                  {product.price} $
                </Typography>

                <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    Chi tiết
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => handleDelete(product.id)}
                  >
                    Xóa
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
