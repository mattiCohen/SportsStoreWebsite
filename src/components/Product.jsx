import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";

const Product = ({ product }) => {
    const dispatch = useDispatch();

    const addProduct = () => {
        dispatch(addItem(product));
    };

    return (
        <Card sx={{ maxWidth: 300, boxShadow: 3, transition: "transform 0.2s", "&:hover": { transform: "scale(1.05)" } }}>
            <CardMedia component="img" height="140" image={product.images[0]} alt={product.title} />
            <CardContent>
                <Typography gutterBottom variant="h6">
                    {product.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {product.description.substring(0, 60)}...
                </Typography>
                <Typography variant="h6" color="primary">
                    ₪{product.price}
                </Typography>
            </CardContent>
            <CardActions>
                <Button variant="contained" color="primary" onClick={addProduct} size="small">
                    הוסף לעגלה
                </Button>
            </CardActions>
        </Card>
    );
};

export default Product;

