import { HeroSlideData } from "./heroSlides";

interface HeroSlideProps {
  slide: HeroSlideData;
  isActive: boolean;
}

// The inner markup (decorative SVG ingredients + hero product art) is ported
// verbatim from the original file so every animation, position, and visual
// detail stays identical. Product data (title/price) lives elsewhere and is
// NOT part of this component — this only renders the hero visual.
export default function HeroSlide({ slide, isActive }: HeroSlideProps) {
  return (
    <section
      className={`slide${isActive ? " is-active" : ""}`}
      data-flavor={slide.flavor}
      data-bg={slide.bg}
      data-glow={slide.glow}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: slide.innerHtml }}
    />
  );
}
