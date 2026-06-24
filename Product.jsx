import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";


export default function Product() {
    const products = [
  {
    id: 1,
    name: "Laptop",
    price: "RS 18,000/-",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },
  {
    id: 2,
    name: "Phone",
    price: "Rs 15,000/-",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    id: 3,
    name: "Headphone",
    price: "Rs 1,500/-",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
];

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {products.map((product) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
          <Card>
            <CardMedia
              component="img"
              height="200"
              image={product.image}
              alt={product.name}
            />

            <CardContent>
              <Typography variant="h6">
                {product.name}
              </Typography>

              <Typography variant="body1" color="text.secondary">
                {product.price}
              </Typography>

              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}