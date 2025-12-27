import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  IconButton,
  InputAdornment,
  Button,
} from "@mui/material";
import {
  Twitter,
  Facebook,
  Instagram,
  SportsBasketball,
} from "@mui/icons-material";
import { FaDribbble } from "react-icons/fa";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(180deg,#000,#0a0a0a,#0f0f0f)",
        color: "white",
        py: 8,
        borderTop: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* LEFT */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" fontWeight="bold">
              Home Essentials Project
            </Typography>

            <Typography sx={{ mt: 1, color: "gray" }}>
              Subscribe to get product updates & offers.
            </Typography>

            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter your email"
              sx={{
                mt: 3,
                borderRadius: 2,
                "& .MuiOutlinedInput-root": {
                  color: "white",
                  background: "#111",
                  "& fieldset": { borderColor: "#333" },
                  "&:hover fieldset": { borderColor: "#777" },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Button
                      variant="contained"
                      sx={{
                        background: "linear-gradient(90deg,#a855f7,#ec4899)",
                        borderRadius: 2,
                      }}
                    >
                      Subscribe
                    </Button>
                  </InputAdornment>
                ),
              }}
            />

            <Typography variant="body1" sx={{ mt: 4, mb: 1 }}>
              Connect with us
            </Typography>

            <Box sx={{ display: "flex", gap: 2 }}>
              <IconButton sx={{ background: "#1a1a1a" }}>
                <Twitter sx={{ color: "white" }} />
              </IconButton>
              <IconButton sx={{ background: "#1a1a1a" }}>
                <Facebook sx={{ color: "white" }} />
              </IconButton>
              <IconButton sx={{ background: "#1a1a1a" }}>
                <Instagram sx={{ color: "white" }} />
              </IconButton>
              <IconButton sx={{ background: "#1a1a1a" }}>
                <FaDribbble color="white" />
              </IconButton>
              <IconButton sx={{ background: "#1a1a1a" }}>
                <SportsBasketball sx={{ color: "white" }} />
              </IconButton>
            </Box>

            {/* Developer credit */}
            <Box sx={{ mt: 4 }}>
              <Typography variant="subtitle2" color="gray">
                Developer:
              </Typography>
              <Typography fontWeight="bold">Aditya Mourya</Typography>

              <Typography sx={{ mt: 1 }}>
                <a
                  href="mailto:adiryamaurya1001@gmail.com"
                  style={{ color: "#60a5fa" }}
                >
                  adiryamaurya1001@gmail.com
                </a>
              </Typography>
            </Box>
          </Grid>

          {/* CENTER LINKS */}
          <Grid item xs={12} md={5}>
            <Grid container spacing={3}>
              <Grid item xs={4}>
                <Typography fontWeight="bold">Project</Typography>
                {["About", "Blog", "Press Kit", "Jobs", "Iconathon"].map(
                  (t) => (
                    <Typography key={t} sx={{ color: "gray" }}>
                      {t}
                    </Typography>
                  )
                )}
              </Grid>

              <Grid item xs={4}>
                <Typography fontWeight="bold">Learn More</Typography>
                {["Pricing", "Teams", "Creators", "API"].map((t) => (
                  <Typography key={t} sx={{ color: "gray" }}>
                    {t}
                  </Typography>
                ))}
              </Grid>

              <Grid item xs={4}>
                <Typography fontWeight="bold">Support</Typography>
                {[
                  "Contact",
                  "FAQ",
                  "Terms of Use",
                  "Privacy Policy",
                ].map((t) => (
                  <Typography key={t} sx={{ color: "gray" }}>
                    {t}
                  </Typography>
                ))}
              </Grid>
            </Grid>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">Sponsored</Typography>

            <Box
              sx={{
                width: "100%",
                height: 130,
                background:
                  "linear-gradient(135deg,#111,#161616,#0f172a)",
                mt: 2,
                borderRadius: 2,
                border: "1px solid rgba(255,255,255,.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "gray",
              }}
            >
              [Ad Placeholder]
            </Box>

            <Typography sx={{ mt: 2, color: "gray" }}>
              Manage your creative workflow & share feedback easily.
              <span style={{ color: "#93c5fd", cursor: "pointer" }}>
                {" "}
                Try it now.
              </span>
            </Typography>
          </Grid>
        </Grid>

        <Typography
          sx={{ mt: 6, textAlign: "center", color: "gray", fontSize: 13 }}
        >
          © {new Date().getFullYear()} Home Essentials — All Rights Reserved
        </Typography>
      </Container>
    </Box>
  );
}
