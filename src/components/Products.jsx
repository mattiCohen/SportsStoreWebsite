import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchDataAsyncAction } from "../redux/productsSlice";
import Product from "./Product";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Products = () => {
    const dispatch = useDispatch();
    const productsList = useSelector(state => state.products.productsList);
    const loading = useSelector(state => state.products.loading);
    const error = useSelector(state => state.products.error);

    useEffect(() => {
        dispatch(fetchDataAsyncAction());
    }, [dispatch]);

    return (
        <Box sx={{ padding: "20px", marginTop: "50px" }}>
            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
                    <CircularProgress color="primary" size={60} />
                </Box>
            ) : error ? (
                <Typography color="error" align="center">
                    שגיאה בטעינת הנתונים: {error}
                </Typography>
            ) : (
                <Grid container spacing={3}>
                    {productsList.length > 0 ? (
                        productsList.map(p => (
                            <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
                                <Product product={p} />
                            </Grid>
                        ))
                    ) : (
                        <Typography align="center">לא נמצאו מוצרים.</Typography>
                    )}
                </Grid>
            )}
        </Box>
    );
};

export default Products;
