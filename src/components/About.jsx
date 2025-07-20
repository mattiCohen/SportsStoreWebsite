import React from "react";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";

const About = () => {
    return (
        <Box
            sx={{
                backgroundColor: "#f5f5f5",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "50px 0",
            }}
        >
            <Container>
                
                <Typography 
                    variant="h2" 
                    align="center" 
                    sx={{ fontWeight: "bold", color: "#333", marginBottom: 4 }}
                >
                    אודות החנות שלנו
                </Typography>

                <Typography 
                    variant="h5" 
                    align="center" 
                    sx={{ color: "#555", marginBottom: 6 }}
                >
                    החנות שלנו מספקת ציוד ספורט איכותי לכל ענף - עם תשוקה למצוינות ושירות ללא תחרות!
                </Typography>
                <Grid container spacing={4}>
                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ boxShadow: 3 }}>
                            <CardContent>
                                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                                    ניסיון של 10+ שנים
                                </Typography>
                                <Typography variant="body1" sx={{ color: "#777" }}>
                                    אנו פועלים כבר מעל עשור, מספקים ציוד ספורט מהמותגים המובילים בעולם.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ boxShadow: 3 }}>
                            <CardContent>
                                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                                    שירות ללא פשרות
                                </Typography>
                                <Typography variant="body1" sx={{ color: "#777" }}>
                                    אנו כאן כדי להבטיח חוויית קנייה יוצאת דופן עם משלוחים מהירים ותמיכה 24/7.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ boxShadow: 3 }}>
                            <CardContent>
                                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                                    אחריות ואמינות
                                </Typography>
                                <Typography variant="body1" sx={{ color: "#777" }}>
                                    כל המוצרים שלנו מגיעים עם אחריות מלאה ושירות לקוחות מקצועי.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
                <Box sx={{ marginTop: 6, textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold", color: "#333" }}>
                        למה לבחור בנו?
                    </Typography>
                    <Typography variant="h6" sx={{ color: "#555", marginTop: 2 }}>
                        אנו מתחייבים לספק את המוצרים האיכותיים ביותר, במחירים משתלמים, עם שירות שאין לו תחרות.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default About;
