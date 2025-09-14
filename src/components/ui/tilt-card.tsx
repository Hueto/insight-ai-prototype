
'use client';

import { Tilt } from 'react-tilt';
import { Card, type CardProps } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const defaultOptions = {
	reverse:        false,  // reverse the tilt direction
	max:            15,     // max tilt rotation (degrees)
	perspective:    1000,   // Transform perspective, the lower the more extreme the tilt gets.
	scale:          1.02,   // 2 = 200%, 1.5 = 150%, etc.
	speed:          2000,   // Speed of the enter/exit transition
	transition:     true,   // Set a transition on enter/exit.
	axis:           null,   // What axis should be disabled. Can be X or Y.
	reset:          true,   // If the tilt effect has to be reset on exit.
	easing:         "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
}

interface TiltCardProps extends CardProps {
  children: React.ReactNode;
}

export default function TiltCard({ className, children, ...props }: TiltCardProps) {
  return (
    <Tilt options={defaultOptions} className="h-full w-full">
        <Card className={cn("h-full w-full relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10", className)} {...props}>
            {children}
        </Card>
    </Tilt>
  );
}
