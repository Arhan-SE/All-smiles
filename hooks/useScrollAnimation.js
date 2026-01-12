"use client"
import { useEffect } from 'react'

export default function useScrollAnimation(selector = '.animate-on-scroll') {
  useEffect(() => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll(selector);
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [selector])
}
