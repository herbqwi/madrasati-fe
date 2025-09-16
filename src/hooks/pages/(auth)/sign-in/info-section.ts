import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SIGN_IN_TESTIMONIAL_INTERVAL = 5000;

export default function useInfoSection() {
  const { t } = useTranslation();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [testimonialProgress, setTestimonialProgress] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const isPausedRef = useRef(false);
  const startTimeRef = useRef(Date.now());
  const pausedTimeRef = useRef(0);

  useEffect(() => {
    if (isTestimonialPaused && !isPausedRef.current) {
      pausedTimeRef.current = Date.now();
    } else if (!isTestimonialPaused && isPausedRef.current) {
      const pauseDuration = Date.now() - pausedTimeRef.current;
      startTimeRef.current += pauseDuration;
    }
    isPausedRef.current = isTestimonialPaused;
  }, [isTestimonialPaused]);

  useEffect(() => {
    const tickMs = 50;
    const id = setInterval(() => {
      if (isPausedRef.current) return;

      const elapsed = Date.now() - startTimeRef.current;
      const progress = elapsed / SIGN_IN_TESTIMONIAL_INTERVAL;

      if (progress >= 1) {
        startTimeRef.current = Date.now();
        setTestimonialProgress(0);
        const items = (t('auth.signIn.testimonials.items', { returnObjects: true }) as unknown[]) || [];
        setCurrentTestimonial((i) => (i + 1) % items.length);
      } else {
        setTestimonialProgress(progress);
      }
    }, tickMs);
    return () => clearInterval(id);
  }, []);

  return {
    testimonials: (t('auth.signIn.testimonials.items', { returnObjects: true }) as unknown[]) || [],
    currentTestimonial,
    testimonialProgress,
    isTestimonialPaused,
    setIsTestimonialPaused
  };
}
