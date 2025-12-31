'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SocialShare } from "./social-share";
import { Sparkles, Undo2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toGothic } from "@/lib/utils";
import { useState } from "react";
import Image from "next/image";

type GreetingCardProps = {
  name: string;
  greeting: string;
};

const gifs = [
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGg4dWRocTlzdjZ6Z3dveTV0MWF2eGkxNWR2ZWtyYmloZ3BwYTQxdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ZGqQ6b9uVa1uTPn6W5/giphy.webp",
    "https://media1.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3emc5eWQ4bjRpM2RyaHhuOWQyd3R3ejAyd3owY3prN2JmODBzOGNqbCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/P4YeyJc1Elus6IMM4d/giphy.webp",
    "https://media0.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3eW1qczVvMmpxNXZiaHJkcGN3cnVvc2FtbGQwNWltNGUyNDh1cTJsZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/RPySmFIGzpUQJixbec/giphy.webp",
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWFlMjQxa3djdXdkbml4a2VvYnJ4cXV1YW8ycXlnYm0xNGl1NDliMiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KG7ms2mxVqfWNEsQKH/giphy.webp"
]

export function GreetingCard({ name, greeting }: GreetingCardProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [showGifs, setShowGifs] = useState(false);
    
  const handleReset = () => {
    window.location.reload();
  };

  const bannerUrl = "https://media4.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3czM3MHJ4ejZ0cDJ2bmNjOWZpajV3MnA4YTdjMm14dmdyaHBoa3J3cyZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/QCfkCtn8aE50frU5yA/200.webp";
  const gothicName = toGothic(name);

  if (showGifs) {
    return (
      <div className="flex flex-col items-center gap-6 animate-in fade-in-0 zoom-in-95 duration-500 w-full max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary text-center tracking-wider animate-in fade-in-0 slide-in-from-top-10 duration-500">
          {gothicName}
        </h2>
        <div className={cn("relative w-full rgb-border rgb-shadow")}>
          <Card className="bg-transparent border-none shadow-none">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                {gifs.map((gif, index) => (
                  <div key={index} className="relative aspect-square w-full">
                    <Image src={gif} alt={`New Year GIF ${index + 1}`} fill className="object-cover rounded-md" unoptimized />
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button variant="ghost" onClick={() => setShowGifs(false)} className="w-full text-muted-foreground hover:bg-black/10 hover:text-foreground transition-colors">
                <Undo2 className="mr-2 h-4 w-4" />
                Back to Banner
              </Button>
              <SocialShare textToShare={`Happy New Year from ${name}! #GlimmerWish`} />
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  if (showBanner) {
    return (
      <div className="flex flex-col items-center gap-6 animate-in fade-in-0 zoom-in-95 duration-500 w-full max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary text-center tracking-wider animate-in fade-in-0 slide-in-from-top-10 duration-500">
          {gothicName}
        </h2>
        <div className={cn(
            "relative w-full rgb-border rgb-shadow"
          )}>
            <Card className="bg-transparent border-none shadow-none">
                <CardContent className="p-2">
                    <div className="relative aspect-video w-full">
                         <Image src={bannerUrl} alt="Happy New Year 2026 Banner" fill className="object-cover rounded-md" unoptimized />
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <div className="flex w-full gap-2">
                        <Button onClick={() => setShowGifs(true)} className="w-full text-foreground transition-all duration-300 glassy-button hover:scale-105">
                            Click Next
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="ghost" onClick={() => setShowBanner(false)} className="w-full text-muted-foreground hover:bg-black/10 hover:text-foreground transition-colors">
                            <Undo2 className="mr-2 h-4 w-4" />
                            Back to wish
                        </Button>
                    </div>
                    <SocialShare textToShare={`Check out my AI-generated New Year's banner from GlimmerWish!`} />
                </CardFooter>
            </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in-0 zoom-in-95 duration-500 w-full max-w-2xl">
      <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary text-center tracking-wider animate-in fade-in-0 slide-in-from-top-10 duration-500">
        {gothicName}
      </h2>
      <div className={cn(
          "relative w-full rgb-border rgb-shadow"
        )}>
        <Card className="bg-transparent border-none shadow-none">
          <CardHeader className="items-center text-center">
            <Sparkles className="w-8 h-8 text-primary" />
            <CardTitle className="font-headline text-3xl md:text-4xl font-bold text-primary">A 2026 Wish for You!</CardTitle>
            <CardDescription className="text-foreground/80">Share this reflection with your friends and family!</CardDescription>
          </CardHeader>
          <CardContent>
            <blockquote className="border-l-2 border-primary pl-4">
              <p className="text-center font-script text-2xl md:text-3xl text-foreground/90 leading-relaxed">
                {greeting}
              </p>
            </blockquote>
          </CardContent>
          <CardFooter className="flex-col gap-4 pt-4">
              <div className="flex w-full gap-2">
                  <Button onClick={() => setShowBanner(true)} className="w-full text-foreground transition-all duration-300 glassy-button hover:scale-105">
                      Click Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="ghost" onClick={handleReset} className="w-full text-muted-foreground hover:bg-black/10 hover:text-foreground transition-colors">
                      <Undo2 className="mr-2 h-4 w-4" />
                      Create another
                  </Button>
              </div>
              <SocialShare textToShare={`My AI-generated New Year's wish for 2026 from GlimmerWish:\n\n"${greeting}"`} />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
