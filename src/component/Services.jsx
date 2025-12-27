import * as React from "react";
import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import { motion } from "framer-motion";

export default function Gallery3D() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 py-10">
      <div className="w-[95%] md:w-[90%] lg:w-[85%]">
        <h1 className="text-center text-white text-4xl font-bold mb-10">
          Our Creative Gallery
        </h1>

        <Box
          sx={{
            width: "100%",
            height: 900,
            overflowY: "auto",
          }}
          className="backdrop-blur-md bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6"
        >
          <ImageList variant="masonry" cols={3} gap={18}>
            {itemData.map((item) => (
              <motion.div
                key={item.img}
                className="rounded-2xl overflow-hidden cursor-pointer"
                whileHover={{
                  scale: 1.05,
                  rotateX: 6,
                  rotateY: -6,
                  boxShadow:
                    "0 25px 60px rgba(0,0,0,0.35), inset 0 0 20px rgba(255,255,255,0.2)",
                }}
                transition={{ type: "spring", stiffness: 150, damping: 12 }}
              >
                <ImageListItem>
                  <img
                    src={`${item.img}?w=500&fit=crop&auto=format`}
                    srcSet={`${item.img}?w=500&fit=crop&auto=format&dpr=2 2x`}
                    alt={item.title}
                    loading="lazy"
                    className="rounded-xl"
                  />
                  <ImageListItemBar
                    position="below"
                    title={item.title}
                    subtitle={item.author}
                    className="text-center text-white mt-1"
                  />
                </ImageListItem>
              </motion.div>
            ))}
          </ImageList>
        </Box>
      </div>
    </div>
  );
}

const itemData = [
  { img: "https://images.unsplash.com/photo-1549388604-817d15aa0110", title: "Bed", author: "swabdesign" },
  { img: "https://images.unsplash.com/photo-1525097487452-6278ff080c31", title: "Books", author: "Pavel Nekoranec" },
  { img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6", title: "Sink", author: "Charles Deluvio" },
  { img: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3", title: "Kitchen", author: "Christian Mackie" },
  { img: "https://images.unsplash.com/photo-1588436706487-9d55d73a39e3", title: "Blinds", author: "Darren Richardson" },
  { img: "https://images.unsplash.com/photo-1574180045827-681f8a1a9622", title: "Chairs", author: "Taylor Simpson" },
  { img: "https://images.unsplash.com/photo-1530731141654-5993c3016c77", title: "Laptop", author: "Ben Kolde" },
  { img: "https://images.unsplash.com/photo-1481277542470-605612bd2d61", title: "Doors", author: "Philipp Berndt" },
  { img: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7", title: "Coffee", author: "Jen P." },
  { img: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee", title: "Storage", author: "Douglas Sheppard" },
  { img: "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62", title: "Candle", author: "Fi Bell" },
  { img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4", title: "Coffee table", author: "Hutomo Abrianto" },
];
