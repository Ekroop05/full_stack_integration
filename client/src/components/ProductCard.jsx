import { Card, CardContent, Typography, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductCard = ({ product }) => {
const dispatch = useDispatch();

return (
<Card sx={{ maxWidth: 300, margin: 2 }}> <CardContent> <Typography variant="h6">{product.name}</Typography> <Typography variant="body2">₹{product.price}</Typography>

```
    <Button
      variant="contained"
      sx={{ mt: 2 }}
      onClick={() => dispatch(addToCart(product))}
    >
      Add to Cart
    </Button>
  </CardContent>
</Card>


);
};

export default ProductCard;
