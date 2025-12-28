'use client';

import { useEffect } from 'react';

export function ChatWidget() {
    useEffect(() => {
        // Tawk.to chat widget script
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://embed.tawk.to/695116d302aabd198059ecff/default';
        script.charset = 'UTF-8';
        script.setAttribute('crossorigin', '*');

        document.body.appendChild(script);

        return () => {
            // Cleanup
            document.body.removeChild(script);
        };
    }, []);

    return null; // This component doesn't render anything visible
}
