import { useEffect } from 'react';

export default function SEO({ title, description }) {
  useEffect(() => {
    const baseTitle = 'ERP Tech Pro | www.gurudesi.com';
    document.title = title
      ? `${title} | ${baseTitle}`
      : 'ERP Tech Pro — Where Imagination Meets Innovation | www.gurudesi.com';

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
