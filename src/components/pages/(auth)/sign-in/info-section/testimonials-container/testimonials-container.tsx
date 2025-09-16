import type { TargetAndTransition } from 'framer-motion';

import Testimonial from './testimonial';
import type { infoSection } from '@/hooks/pages/(auth)/sign-in';

interface TestimonialsContainer {
  infoSection: ReturnType<typeof infoSection>;
}
export default function TestimonialsContainer(props: TestimonialsContainer) {
  const testimonials = props.infoSection.testimonials;
  const currentIndex = props.infoSection.currentTestimonial;

  const getCardStyle = (testimonialIndex: number): TargetAndTransition => {
    const total = testimonials.length;
    let position = testimonialIndex - currentIndex;

    if (position > total / 2) {
      position -= total;
    } else if (position < -total / 2) {
      position += total;
    }

    if (position === 0) {
      return {
        scale: 1,
        opacity: 1,
        x: 0,
        rotateY: 0,
        zIndex: 2,
        filter: 'blur(0px)'
      };
    } else if (position === -1) {
      return {
        scale: 0.8,
        opacity: 0.6,
        x: -420,
        rotateY: 25,
        zIndex: 1,
        filter: 'blur(0.5px)'
      };
    } else if (position === 1) {
      return {
        scale: 0.8,
        opacity: 0.6,
        x: 420,
        rotateY: -25,
        zIndex: 1,
        filter: 'blur(0.5px)'
      };
    } else {
      return {
        scale: 0.7,
        opacity: 0,
        x: position > 0 ? 800 : -800,
        rotateY: position > 0 ? -45 : 45,
        zIndex: 0,
        filter: 'blur(2px)'
      };
    }
  };

  return (
    <div className="relative z-0 flex h-full w-full items-center justify-center px-6 sm:px-10 lg:px-16 xl:px-20">
      <div
        className="relative flex items-center justify-center w-full max-w-full"
        style={{
          perspective: '1000px'
        }}
      >
        {testimonials.map((testimonial, index) => {
          const style = getCardStyle(index);
          const isFocused = index === currentIndex;

          return (
            <Testimonial
              key={index}
              index={index}
              testimonial={testimonial}
              style={style}
              isFocused={isFocused}
              progress={props.infoSection.testimonialProgress}
              setPaused={props.infoSection.setIsTestimonialPaused}
            />
          );
        })}
      </div>
    </div>
  );
}
