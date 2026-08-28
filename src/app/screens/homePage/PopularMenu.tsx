import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

/** curated fallback so the section never looks empty before real menu data exists **/
const fallbackList = [
  {
    _id: "fallback-1",
    productName: "Caramel Latte",
    imagePath: "/img/sale1.jpg",
    text:
      "Our signature latte is pulled with double-shot espresso and finished with a slow caramel drizzle for a smooth, rich sip every time.",
  },
  {
    _id: "fallback-2",
    productName: "Lotus Energy Drink",
    imagePath: "/img/martin.webp",
    text:
      "A natural pick-me-up made with plant extracts, caffeine and essential amino acids — a smarter alternative to canned energy drinks.",
  },
  {
    _id: "fallback-3",
    productName: "Iced Americano",
    imagePath: "/img/sale3.jpg",
    text:
      "Bold, cold-poured espresso over ice. Crisp, refreshing and no-fuss — the way great coffee should taste on a warm day.",
  },
];

interface PopularMenuProps {
  popularProducts?: Product[];
}

/** ✏️ pick exactly which 3 products show here — just edit these names
    (must match productName in the database exactly, case-insensitive).
    if a name isn't found in the fetched products yet, its fallback text below is used instead. **/
const FEATURED_PRODUCT_NAMES = ["Ice Tea", "Oatmilk Shaken Espresso", "Cold Brew"];

/** builds a smooth curve (Catmull-Rom -> cubic Bezier) through a set of points **/
function smoothPath(points: { x: number; y: number }[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

/** threads a single smooth line through the gap (the decor column) of every row,
    in real pixel coordinates, then draws it in as the wrapper scrolls into view **/
function useGapTrail(wrapRef: React.RefObject<HTMLDivElement>, rowCount: number) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [box, setBox] = useState({ width: 0, height: 0, d: "" });
  const [length, setLength] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      const decors = Array.from(wrap.querySelectorAll<HTMLElement>(".popular-menu-decor"));
      if (!decors.length || !wrapRect.width || !wrapRect.height) return;

      const points = decors.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - wrapRect.left,
          y: r.top + r.height / 2 - wrapRect.top,
        };
      });

      const full = [
        { x: points[0].x, y: 0 },
        ...points,
        { x: points[points.length - 1].x, y: wrapRect.height },
      ];

      setBox({ width: wrapRect.width, height: wrapRect.height, d: smoothPath(full) });
    };

    measure();
    const t = setTimeout(measure, 350); // re-measure after images/fonts settle
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [rowCount]);

  useEffect(() => {
    if (pathRef.current && box.d) {
      const total = pathRef.current.getTotalLength();
      setLength(total);
      setOffset(total);
    }
  }, [box.d]);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = wrapRef.current;
        if (!el || !length) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (vh - rect.top) / (vh + rect.height);
        const clamped = Math.min(1, Math.max(0, progress));
        setOffset(length * (1 - clamped));
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [length]);

  return { pathRef, box, length, offset };
}

/** reveals a row once it scrolls into view, then stops observing it **/
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function PopularMenuRow({
  item,
  index,
}: {
  item: { _id: string; productName: string; imagePath: string; text: string };
  index: number;
}) {
  const reverse = index % 2 === 1;
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Box
      ref={ref}
      className={`popular-menu-row ${reverse ? "reverse" : ""} ${inView ? "in-view" : ""}`}
    >
      <NavLinkAny
        to={item._id.startsWith("fallback") ? "/products" : `/products/${item._id}`}
        className="popular-menu-image-wrap"
      >
        <Box className="popular-menu-blob" />
        <Box
          component="img"
          src={item.imagePath}
          alt={item.productName}
          className="popular-menu-image"
        />
      </NavLinkAny>

      <Box className="popular-menu-decor" aria-hidden="true">
        <svg viewBox="0 0 120 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M60 10c-14 12-20 26-20 40 0 16 12 24 12 40 0 12-8 18-8 30 0 14 10 22 16 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M40 26c-6 10-9 20-9 30 0 12 9 18 9 30"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M80 26c6 10 9 20 9 30 0 12-9 18-9 30"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <ellipse cx="60" cy="150" rx="34" ry="22" stroke="currentColor" strokeWidth="2" />
          <path
            d="M46 150c0-9 6-16 14-16s14 7 14 16-6 16-14 16-14-7-14-16Z"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <path
            d="M94 142c8 2 14 8 14 16s-8 14-16 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </Box>

      <Box className="popular-menu-content">
        <Typography className="popular-menu-title reveal-item">{item.productName}</Typography>
        <Typography className="popular-menu-text reveal-item">{item.text}</Typography>
        <NavLinkAny
          to={item._id.startsWith("fallback") ? "/products" : `/products/${item._id}`}
          className="popular-menu-btn reveal-item"
        >
          View Menu
        </NavLinkAny>
      </Box>
    </Box>
  );
}

export default function PopularMenu(props: PopularMenuProps) {
  const { popularProducts = [] } = props;
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const list = FEATURED_PRODUCT_NAMES.map((name, i) => {
    const match = popularProducts.find(
      (p) => p.productName.toLowerCase() === name.toLowerCase()
    );
    if (match) {
      return {
        _id: match._id,
        productName: match.productName,
        imagePath: match.productImages?.[0]
          ? `${serverApi}/${match.productImages[0]}`
          : "/img/sale1.jpg",
        text: fallbackList[i]?.text || fallbackList[0].text,
      };
    }
    return fallbackList[i] || fallbackList[0];
  });

  const { pathRef, box, length, offset } = useGapTrail(wrapRef, list.length);

  return (
    <div className="popular-menu-frame">
      <Container>
        <Box className="popular-menu-header">
          <Typography className="popular-menu-heading">Popular Menu</Typography>
        </Box>

        <Box className="popular-menu-rows" ref={wrapRef}>
          {box.d && (
            <svg
              className="popular-menu-trail"
              width={box.width}
              height={box.height}
              viewBox={`0 0 ${box.width} ${box.height}`}
              aria-hidden="true"
            >
              <path
                ref={pathRef}
                d={box.d}
                fill="none"
                stroke="currentColor"
                strokeWidth={10}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  strokeDasharray: length || 1,
                  strokeDashoffset: offset,
                }}
              />
            </svg>
          )}

          {list.map((item, i) => (
            <PopularMenuRow item={item} index={i} key={item._id} />
          ))}
        </Box>
      </Container>
    </div>
  );
}