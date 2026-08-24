import React from "react";
import { Box, Typography } from "@mui/material";

export default function Advertisement() {
  return (
    <div className="ads-frame">
      <Box className="ads-frame-inner">
        <video
          className={"ads-video"}
          autoPlay
          loop
          muted
          playsInline
          data-video-media=""
        >
          <source type="video/mp4" src="/video/ads.mp4" />
        </video>
        <Box className="ads-overlay">
          <Typography className="ads-eyebrow">Limited Time</Typography>
          <Typography className="ads-title">Taste the Craft</Typography>
          <Typography className="ads-subtitle">
            Every cup, roasted and brewed with care
          </Typography>
        </Box>
      </Box>
    </div>
  );
}