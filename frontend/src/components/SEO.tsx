import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  ogImage?: string
  ogUrl?: string
}

export default function SEO({
  title = 'VeterinariaWEB - Clínica Veterinaria Profesional',
  description = 'Clínica Veterinaria profesional - Cuidado experto para tus mascotas. Servicios veterinarios de alta calidad, atención 24/7, especialistas certificados.',
  keywords = 'veterinaria, clínica veterinaria, mascotas, perros, gatos, atención veterinaria, cuidado animal, emergencias veterinarias',
  ogImage = '/og-image.jpg',
  ogUrl = 'https://veterinariaweb.com',
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={ogUrl} />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      <link rel="canonical" href={ogUrl} />
    </Helmet>
  )
}
