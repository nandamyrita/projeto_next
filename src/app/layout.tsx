 

import React from "react";    
import "./globals.css";
import {Header} from '../components/header';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // Serve para renderizar o conteúdo das páginas, como PostsPage, Page (contatos), Page (dashboard), etc.
}>) {
  return (
    <html lang="en">
      <body

        className={`antialiased`} //Para aplicar estilos globais
      >

        <Header /> 
         
        {children} 
      </body>
     
    </html>
  );
}
