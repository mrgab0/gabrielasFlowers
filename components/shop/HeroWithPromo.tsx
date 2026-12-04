"use client";

import React, { useState, useEffect } from "react";
import { PromoLightboxModal } from "@/components/shop/PromoLightboxModal";

const PROMO_END_TIMESTAMP = new Date("2026-12-23T23:59:59-06:00").getTime();

const PROMO_THEMES = [
  {
    id: "holiday",
    imageUrl: "https://ik.imagekit.io/du7tc3jqd/products/1__28__3ppRHa0AY.jpg?tr=w-800,q-85,f-auto",
    badgeEs: "HOLIDAY SEASON",
    badgeEn: "HOLIDAY SEASON",
    titleEs: "Colección Holiday • 15% OFF",
    titleEn: "Holiday Collection • 15% OFF",
    headlineEs: "Regala Flores Especiales Esta Temporada ♡",
    headlineEn: "Holiday Floral Gifting Edition ♡",
    subtitleEs: "Aprovecha 15% de descuento en arreglos seleccionados de Gabriela's Flowers.",
    subtitleEn: "Enjoy 15% off selected floral arrangements from Gabriela's Flowers.",
  },
  {
    id: "winter",
    imageUrl: "https://ik.imagekit.io/du7tc3jqd/products/Screenshot_231_SYV2USxJu.png?tr=w-800,q-85,f-auto",
    badgeEs: "WINTER EDITION",
    badgeEn: "WINTER EDITION",
    titleEs: "Edición Invierno • 15% OFF",
    titleEn: "Winter Edition • 15% OFF",
    headlineEs: "Colección de Invierno ♡",
    headlineEn: "Winter Collection ♡",
    subtitleEs: "Diseños florales de temporada con 15% OFF usando el cupón hoy.",
    subtitleEn: "Seasonal floral designs with 15% OFF using your code today.",
  },
  {
    id: "vip",
    imageUrl: "https://ik.imagekit.io/du7tc3jqd/products/1__28__3ppRHa0AY.jpg?tr=w-800,q-85,f-auto",
    badgeEs: "BIENVENIDA VIP",
    badgeEn: "VIP WELCOME GIFT",
    titleEs: "Beneficio VIP • 15% OFF",
    titleEn: "VIP Benefit • 15% OFF",
    headlineEs: "Un Regalo de Bienvenida Para Ti ♡",
    headlineEn: "A Welcome Gift For You ♡",
    subtitleEs: "Disfruta 15% de descuento en tu arreglo floral de hoy.",
    subtitleEn: "Enjoy 15% off your floral order today.",
  },
];

export function HeroWithPromo({ locale = "es" }: { locale?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [isPromoActive, setIsPromoActive] = useState(true);

  const isSpanish = locale === "es";

  useEffect(() => {
    const active = Date.now() <= PROMO_END_TIMESTAMP;
    setIsPromoActive(active);
    setThemeIndex(Math.floor(Math.random() * PROMO_THEMES.length));

    if (!active) return;

    const timer = setTimeout(() => setIsOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const theme = PROMO_THEMES[themeIndex] || PROMO_THEMES[0];

  if (!isPromoActive) return null;

  return (
    <PromoLightboxModal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      imageUrl={theme.imageUrl}
      brandEyebrow="GABRIELA'S FLOWERS LLC • PASADENA & HOUSTON"
      title={isSpanish ? theme.titleEs : theme.titleEn}
      badgeLabel={isSpanish ? theme.badgeEs : theme.badgeEn}
      headline={isSpanish ? theme.headlineEs : theme.headlineEn}
      subtitle={isSpanish ? theme.subtitleEs : theme.subtitleEn}
      promoEndText={isSpanish ? "Válido hasta el 23 de diciembre" : "Valid through December 23"}
      ctaLabel={isSpanish ? "VER CATÁLOGO & USAR CUPÓN" : "SHOP NOW & USE COUPON"}
      ctaTargetId="catalogo"
      locale={locale}
      couponCode="GABRIELA15"
      discountPercent={15}
    />
  );
}
