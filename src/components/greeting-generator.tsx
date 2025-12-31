'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useState } from 'react';
import { getGreeting, type FormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PartyPopper, Heart } from 'lucide-react';
import { GreetingCard } from './greeting-card';
import { cn } from '@/lib/utils';
import { toGothic, toBlackboard } from '@/lib/utils';


const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-headline tracking-wider text-lg rgb-button hover:scale-105 transition-transform duration-300">
      {pending ? 'Wishing...' : 'Continue Dear'}
      <Heart className="ml-2 h-4 w-4 fill-current" />
    </Button>
  );
}

export function GreetingGenerator() {
  const [state, formAction] = useFormState(getGreeting, initialState);
  const { toast } = useToast();
  const [name, setName] = useState('');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const originalValue = e.target.value;
    const gothicValue = toGothic(originalValue);
    setName(gothicValue);
  };

  useEffect(() => {
    if (state.message && state.message !== 'Success!' && !state.greeting) {
      toast({
        variant: 'destructive',
        title: 'Oops!',
        description: state.errors?.name?.[0] || state.message,
      });
    }
  }, [state, toast]);
  
  if (state.greeting && state.name) {
    return <GreetingCard greeting={state.greeting} name={state.name} />;
  }

  return (
    <div className={cn(
        "relative w-full max-w-sm animate-in fade-in-0 zoom-in-95 duration-500 rgb-border rgb-shadow"
      )}>
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center gap-4">
                <PartyPopper className="w-10 h-10 text-primary" />
                <h1 className="font-headline text-5xl font-bold tracking-wide text-primary">GlimmerWish</h1>
            </div>
            <CardDescription className="font-body text-lg pt-2 text-foreground/80">
                {toBlackboard('Enter your beautiful name')}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="space-y-6">
            <div className="space-y-2">
                <Input
                id="name-display"
                name="name-display"
                placeholder="Name Please😊"
                aria-describedby="name-error"
                className="text-center h-12 text-lg bg-black/20 border-white/20 focus:ring-primary focus:border-primary"
                autoFocus
                onChange={handleNameChange}
                value={name}
                />
                <input type="hidden" name="name" value={toGothic.decode(name)} />
                {state.errors?.name && (
                <p id="name-error" className="text-sm font-medium text-destructive text-center">
                    {state.errors.name[0]}
                </p>
                )}
            </div>
            <SubmitButton />
            </form>
        </CardContent>
      </Card>
    </div>
  );
}
