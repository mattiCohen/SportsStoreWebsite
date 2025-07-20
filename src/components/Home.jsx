
import React from "react";
import { Box, Typography, Container } from "@mui/material";

const Home = () => {
    return (
        <Box
            sx={{
                backgroundImage: 'url("https://source.unsplash.com/1600x900/?sports,fitness")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "white",
                position: "relative",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.5)"
                },
            }}
        >
            <Container sx={{ position: "relative", zIndex: 1 }}>
                <Typography variant="h2" sx={{ fontWeight: "bold", textTransform: "uppercase", letterSpacing: 3 }}>
                    !ברוך הבא לחנות הספורט שלנו
                </Typography>
                <Typography variant="h5" sx={{ marginTop: 2 }}>
                    המקום המושלם למצוא ציוד ספורט איכותי לכל ענף
                </Typography>
            </Container>
        </Box>
    );
};

export default Home;

