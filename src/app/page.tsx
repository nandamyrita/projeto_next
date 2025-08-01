import { Metadata } from 'next';

// Para definir metadados da página, como título e descrição
export const metadata = {
  title: 'Home - Aula NextJS',
  description: 'Aplicando NextJS com TypeScript',

 // Para SEO e compartilhamento em redes sociais
  openGraph: {
    title: 'Home - Aula NextJS',
    description: 'Aplicando NextJS com TypeScript',
    url: 'https://yourwebsite.com',
    images: [
      {
        url: 'https://yourwebsite.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Open Graph Image',
      },
    ],

    robots: {
      index: true,
      follow: true,
      nocache: true,
    },
  }
  };

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
    
    </div>
  );
}
