import { useEffect } from 'react';

export const usePageTitle = (title: string, description?: string) => {
  useEffect(() => {
    document.title = `${title} | Solevia Exports`;
    
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }

    // Scroll to top on page mount
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title, description]);
};
