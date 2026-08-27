import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const ads = [

	{
		video: "/video/ads2.mp4",
		eyebrow: "New Arrival",
		title: "Fresh Every Morning",
		subtitle: "Beans roasted daily, right before opening",
	},
	{
		video: "/video/ads3.mp4",
		eyebrow: "LIMITED TIME",
		title: "Prices just dropped",
		subtitle: "Your favorite espresso, now lighter on your wallet — for a limited time only.",
	},
  	{
		video: "/video/ads.mp4",
		eyebrow: "feel warm space",
		title: "Taste the Craft",
		subtitle: "Every cup, roasted and brewed with care",
	},
];

export default function Advertisement() {
	const [active, setActive] = useState(0);
	const touchStartX = useRef<number | null>(null);
	const touchDeltaX = useRef(0);
	const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

	const goTo = (index: number) => {
		const next = (index + ads.length) % ads.length;
		setActive(next);
	};

	useEffect(() => {
		videoRefs.current.forEach((video, index) => {
			if (!video) return;
			if (index === active) {
				video.currentTime = 0;
				video.play().catch(() => {});
			} else {
				video.pause();
			}
		});
	}, [active]);

	const handleTouchStart = (e: React.TouchEvent) => {
		touchStartX.current = e.touches[0].clientX;
		touchDeltaX.current = 0;
	};

	const handleTouchMove = (e: React.TouchEvent) => {
		if (touchStartX.current === null) return;
		touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
	};

	const handleTouchEnd = () => {
		if (Math.abs(touchDeltaX.current) > 50) {
			if (touchDeltaX.current < 0) {
				goTo(active + 1);
			} else {
				goTo(active - 1);
			}
		}
		touchStartX.current = null;
		touchDeltaX.current = 0;
	};

	return (
		<div className="ads-frame">
			<IconButton
				className="ads-arrow ads-arrow-left"
				onClick={() => goTo(active - 1)}
				aria-label="Previous ad"
			>
				<ArrowBackIosNewIcon fontSize="small" />
			</IconButton>

			<Box
				className="ads-frame-inner"
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}
			>
				<Box
					className="ads-track"
					sx={{ transform: `translateX(-${active * 100}%)` }}
				>
					{ads.map((ad, index) => (
						<Box className="ads-slide" key={ad.video}>
							<video
								ref={(el) => {
									videoRefs.current[index] = el;
								}}
								className="ads-video"
								loop
								muted
								playsInline
								preload="auto"
								data-video-media=""
							>
								<source type="video/mp4" src={ad.video} />
							</video>
							<Box className="ads-overlay">
								<Typography className="ads-eyebrow">
									{ad.eyebrow}
								</Typography>
								<Typography className="ads-title">
									{ad.title}
								</Typography>
								<Typography className="ads-subtitle">
									{ad.subtitle}
								</Typography>
							</Box>
						</Box>
					))}
				</Box>

				<Box className="ads-dots">
					{ads.map((ad, index) => (
						<span
							key={ad.video}
							className={`ads-dot ${
								index === active ? "ads-dot-active" : ""
							}`}
							onClick={() => goTo(index)}
						/>
					))}
				</Box>
			</Box>

			<IconButton
				className="ads-arrow ads-arrow-right"
				onClick={() => goTo(active + 1)}
				aria-label="Next ad"
			>
				<ArrowForwardIosIcon fontSize="small" />
			</IconButton>
		</div>
	);
}