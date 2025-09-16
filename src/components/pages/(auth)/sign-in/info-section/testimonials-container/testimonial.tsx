import { type TargetAndTransition, motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

import {
  Person1,
  Person2,
  Person3,
  Person4,
  Person5
} from '@/assets/(auth)/sign-in';
import {
  LaurelWreathLeftIcon,
  LaurelWreathRightIcon
} from '@/components/common/icons';
import { useTranslation } from 'react-i18next';
import { SIGN_IN_TESTIMONIALS } from '@/constants/pages/(auth)/sign-in';

export interface TestimonialProps {
  index: number;
  testimonial: (typeof SIGN_IN_TESTIMONIALS)[number];
  style: TargetAndTransition;
  isFocused?: boolean;
  progress?: number;
  setPaused?: (p: boolean) => void;
}

export default function Testimonial(props: TestimonialProps) {
  const { t } = useTranslation();
  const personImages = [Person1, Person2, Person3, Person4, Person5];
  const personImage = personImages[props.index % personImages.length];

  return (
    <motion.div
      key={props.index}
      animate={props.style}
      initial={false}
      transition={{
        duration: 0.64,
        ease: [0.65, 0.05, 0.36, 1]
      }}
      className="absolute w-96"
      style={{
        zIndex: props.style.zIndex as number,
        transformStyle: 'preserve-3d'
      }}
    >
      <div
        className="rounded-[15px] border border-border min-w-100 bg-card p-8 shadow-2xl relative overflow-hidden select-none cursor-default"
        onMouseEnter={() => props.isFocused && props.setPaused?.(true)}
        onMouseLeave={() => props.isFocused && props.setPaused?.(false)}
      >
        <div className="flex flex-col gap-6">
          <p className="text-h4 leading-relaxed text-muted-foreground">
            &ldquo;{props.testimonial.quote}&rdquo;
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={personImage}
                alt={props.testimonial.author}
                className="size-12 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <div className="text-md font-semibold text-foreground">
                  {props.testimonial.author}
                </div>
                <div className="text-sm text-muted-foreground">
                  {props.testimonial.meta}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                <LaurelWreathRightIcon className="size-10.5 ml-[-13px] mr-[-10px] rotate-[20deg] text-yellow-600 opacity-50" />
                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="size-3 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-text-secondary">
                    {t('auth.signIn.testimonials.fullMarks')}
                  </span>
                </div>
                <LaurelWreathLeftIcon className="size-10.5 text-yellow-600 mr-[-13px] ml-[-10px] opacity-50 rotate-[-20deg]" />
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {props.isFocused && (
            <motion.div
              key="progress-bar"
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ 
                y: 8, 
                opacity: 0,
                transition: { duration: 0.8, ease: "easeOut" }
              }}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-border overflow-hidden"
            >
              <motion.div
                className="h-full bg-foreground/60 origin-left"
                animate={{ 
                  scaleX: props.progress || 0,
                  transition: { duration: 0.075, ease: "linear" }
                }}
                exit={{
                  scaleX: 1,
                  transition: { duration: 0.1, ease: "easeOut" }
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
