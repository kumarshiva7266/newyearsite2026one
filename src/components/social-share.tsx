'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Copy, Check, Share2, Facebook, MessageCircle } from 'lucide-react';

const TwitterIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current">
        <title>X</title>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
    </svg>
);

const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current">
        <title>WhatsApp</title>
        <path d="M12.04 2.16C6.58 2.16 2.16 6.58 2.16 12.04c0 1.8.48 3.49 1.34 4.95L2.05 22l5.25-1.42c1.4.79 3.02 1.25 4.74 1.25 5.46 0 9.88-4.42 9.88-9.88 0-5.46-4.42-9.88-9.88-9.88zM12.04 20.3c-1.56 0-3.04-.42-4.32-1.15l-.31-.18-3.22.87.89-3.14-.2-.33c-.8-1.32-1.28-2.88-1.28-4.55 0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.44-5.93c-.24-.12-1.45-.72-1.68-.8s-.39-.12-.56.12c-.17.24-.63.8-.78.96-.15.17-.3.19-.55.07-.26-.12-1.08-.4-2.06-1.27-.76-.66-1.28-1.48-1.43-1.73-.15-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42s-.56-1.34-.76-1.84c-.2-.48-.4-.42-.55-.42h-.5c-.15 0-.39.04-.59.24-.2.2-.76.74-.76 1.8 0 1.06.78 2.08.89 2.23.1.16 1.54 2.5 3.75 3.52.54.24.97.38 1.3.49.56.19 1.08.16 1.48.1.45-.06 1.45-.6 1.65-1.18.2-.58.2-1.08.14-1.18-.07-.1-.23-.16-.47-.28z"/>
    </svg>
);

type SocialShareProps = {
  textToShare: string;
};

export function SocialShare({ textToShare }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const encodedText = encodeURIComponent(textToShare);
  const encodedUrl = encodeURIComponent(url);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  const shareOptions = [
     {
      name: 'Copy',
      icon: copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />,
      action: () => {
        navigator.clipboard.writeText(textToShare);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
    },
    {
      name: 'X',
      icon: <TwitterIcon />,
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`, '_blank'),
    },
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      action: () => window.open(`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`, '_blank'),
    },
     {
      name: 'Facebook',
      icon: <Facebook className="h-5 w-5" />,
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`, '_blank'),
    },
    {
      name: 'SMS',
      icon: <MessageCircle className="h-5 w-5" />,
      action: () => window.open(`sms:?&body=${encodedText}%20${encodedUrl}`),
    },
    {
      name: 'Share',
      icon: <Share2 className="h-5 w-5" />,
      action: async () => {
        if (navigator.share) {
          try {
            await navigator.share({
              title: 'GlimmerWish',
              text: textToShare,
              url: url,
            });
          } catch (error) {
            console.error('Error sharing:', error);
          }
        }
      },
      condition: canShare,
    },
  ];

  return (
    <div className="flex w-full items-center justify-center gap-2 flex-wrap">
      <p className="text-sm text-muted-foreground font-body mr-2">Share:</p>
      <TooltipProvider>
        {shareOptions.map((option) =>
          option.condition !== false && (
            <Tooltip key={option.name}>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={option.action} className="rounded-full bg-black/5 border-black/20 text-foreground hover:bg-black/10 hover:text-foreground transition-colors">
                  {option.icon}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{option.name === 'Copy' && copied ? 'Copied!' : `Share via ${option.name}`}</p>
              </TooltipContent>
            </Tooltip>
          )
        )}
      </TooltipProvider>
    </div>
  );
}
