import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";

const Card = styled(Paper)(() => ({
  borderRadius: "20px",
  padding: "18px",
  background: "#0f0f10",
  border: "1px solid rgba(255,255,255,.08)",
  color: "#e5e5e5",
  boxShadow: "0 25px 60px rgba(0,0,0,.5)",
  transition: "all .35s ease",
  transform: "perspective(1000px) translateZ(0)",

  "&:hover": {
    transform: "perspective(1000px) translateY(-10px) rotateX(4deg)",
    boxShadow: "0 40px 90px rgba(0,0,0,.9)",
    border: "1px solid rgba(255,255,255,.2)"
  }
}));

export default function Home() {
  return (
    <Box sx={{ px: 4, py: 6, background: "#000", minHeight: "100vh" }}>
      {/* HERO */}
      <section className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
          Premium Home Essentials — Delivered To You
        </h1>

        <p className="mt-4 text-gray-400 text-lg max-w-3xl mx-auto">
          Kitchen • Bedroom • Living — simple, stylish & affordable products
          designed for modern homes.
        </p>

        <Button
          variant="contained"
          sx={{
            mt: 4,
            borderRadius: "14px",
            px: 4,
            py: 1.3,
            background: "linear-gradient(90deg,#7c3aed,#db2777)",
          }}
        >
          Explore Collection
        </Button>
      </section>

      {/* CATEGORIES */}
      <Grid container spacing={3} className="mb-16">
        <Grid item xs={12} md={4}>
          <Card>
            <img
              src="https://images.unsplash.com/photo-1601050690597-df7d1e3f4c19"
              className="rounded-xl h-56 w-full object-cover mb-3"
            />
            <h2 className="text-xl font-bold mb-1">Kitchen Essentials</h2>
            <p className="text-gray-400">
              Cookware, utensils, storage & more — everything smart and handy.
            </p>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <img
              src="https://images.unsplash.com/photo-1616594039964-ae9021e32e64"
              className="rounded-xl h-56 w-full object-cover mb-3"
            />
            <h2 className="text-xl font-bold mb-1">Bedroom Comfort</h2>
            <p className="text-gray-400">
              Bedsheets, pillows and cozy blankets — better sleep guaranteed.
            </p>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <img
              src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
              className="rounded-xl h-56 w-full object-cover mb-3"
            />
            <h2 className="text-xl font-bold mb-1">Home Utilities</h2>
            <p className="text-gray-400">
              Daily-use tools and organization products for smooth living.
            </p>
          </Card>
        </Grid>
      </Grid>

      {/* FEATURED PRODUCTS */}
      <h2 className="text-3xl font-bold text-white mb-6">
        Featured Products
      </h2>

      <Grid container spacing={3}>
        {[
          "Non-stick Fry Pan",
          "Premium Bedsheet",
          "Storage Organizer",
          "Kitchen Knife Set"
        ].map((title, i) => (
          <Grid key={i} item xs={12} sm={6} md={3}>
            <Card>
              <div className="h-44 w-full bg-zinc-900 rounded-xl flex items-center justify-center text-gray-500">
                Product Image
              </div>
              <h3 className="text-lg font-semibold mt-3">{title}</h3>
              <p className="text-gray-400 text-sm mt-1">
                High quality & long-lasting material.
              </p>

              <Button
                size="small"
                sx={{
                  mt: 2,
                  borderRadius: "10px",
                  background: "rgba(255,255,255,.1)",
                  color: "#fff",
                }}
              >
                View
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
