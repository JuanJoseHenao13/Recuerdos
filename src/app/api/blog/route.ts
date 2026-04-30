import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  imageUrl: string
  author: {
    name: string
    avatar?: string
  }
  category: string
  tags: string[]
  publishedAt: string
  readTime: number
  likes: number
  comments: number
  featured?: boolean
  createdAt: string
  updatedAt: string
}

const DATA_FILE = path.join(process.cwd(), 'data', 'blog.json')

// Asegurar que el directorio data existe
const ensureDataDir = () => {
  const dataDir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Leer posts desde el archivo
const getBlogPosts = (): BlogPost[] => {
  ensureDataDir()
  if (!fs.existsSync(DATA_FILE)) {
    // Crear posts iniciales si no existe el archivo
    const initialPosts: BlogPost[] = [
      {
        id: '1',
        title: 'Técnicas Tradicionales de Restauración Cerámica',
        excerpt: 'Descubre las técnicas ancestrales que usamos para devolverle la vida a piezas de cerámica dañadas. Desde el pegado con resinas naturales hasta la pintura a mano alzada.',
        content: `# Técnicas Tradicionales de Restauración Cerámica

La restauración de cerámica es un arte que combina conocimiento técnico con sensibilidad artística. En nuestro taller, preservamos técnicas que han sido transmitidas por generaciones de artesanos.

## El Pegado: El Corazón de la Restauración

El proceso de pegado es fundamental en cualquier restauración. Utilizamos:

- **Resinas naturales**: Extraídas de árboles locales, proporcionan flexibilidad y durabilidad
- **Colas de origen animal**: Tradicionales y resistentes al tiempo
- **Técnicas de presión**: Control preciso para uniones invisibles

## La Pintura: Devolviendo el Color

La pintura es donde la magia sucede. Nuestros artistas dominan:

- **Pigmentos minerales**: Extraídos de la tierra, garantizan longevidad
- **Técnicas de veladura**: Capas sutiles que crean profundidad
- **Envejecimiento artificial**: Procesos que hacen que las reparaciones sean imperceptibles

## El Secreto del Éxito

La paciencia y el conocimiento son nuestras mejores herramientas. Cada pieza requiere un enfoque único, considerando:

- La época de origen
- Los materiales originales
- El estilo decorativo
- El uso previsto

## Conclusión

La restauración cerámica no es solo reparar, es honrar la historia de cada pieza y preservarla para las futuras generaciones.`,
        imageUrl: '/blog/tecnicas-tradicionales.jpg',
        author: {
          name: 'María González',
          avatar: '/authors/maria-gonzalez.jpg'
        },
        category: 'técnicas',
        tags: ['restauración', 'tradicional', 'artesanía', 'cerámica'],
        publishedAt: '2024-01-15',
        readTime: 8,
        likes: 45,
        comments: 12,
        featured: true,
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z'
      },
      {
        id: '2',
        title: 'Historia de la Cerámica Precolombina',
        excerpt: 'Viaja en el tiempo para descubrir cómo las culturas precolombinas dominaron el arte de la alfarería, creando piezas que hoy son patrimonio de la humanidad.',
        content: `# Historia de la Cerámica Precolombina

La cerámica precolombina representa uno de los mayores logros artísticos de las civilizaciones americanas. Cada pieza cuenta una historia, cada forma tiene un propósito.

## Los Orígenes

Los primeros alfareros americanos aparecen hace más de 4000 años. Las culturas más destacadas incluyen:

### Cultura Nazca (Perú)
- Famosos por sus líneas geográficas
- Vasijas con formas antropomorfas
- Técnicas de pintura multicolor

### Cultura Moche (Perú)
- Realismo en sus representaciones
- Vasijas ceremoniales
- Escenas de la vida cotidiana

### Cultura Maya (Mesoamérica)
- Códices en cerámica
- Figuras de dioses
- Calendarios rituales

## Técnicas Innovadoras

Las civilizaciones precolombinas desarrollaron técnicas avanzadas:

- **Cocción a baja temperatura**: Control preciso del fuego
- **Engobes decorativos**: Capas de color antes de la cocción
- **Moldes y formas complejas**: Producción en serie con calidad

## El Legado

Hoy, estas piezas son:
- Testimonios de sociedades avanzadas
- Objetos de estudio para arqueólogos
- Inspiración para artistas contemporáneos

## Preservación

En nuestro taller, trabajamos para preservar estas joyas del pasado, utilizando técnicas que respetan los métodos originales.`,
        imageUrl: '/blog/ceramica-precolombina.jpg',
        author: {
          name: 'Dr. Carlos Rodríguez'
        },
        category: 'historia',
        tags: ['precolombino', 'arqueología', 'cultura', 'historia'],
        publishedAt: '2024-01-20',
        readTime: 12,
        likes: 67,
        comments: 23,
        featured: true,
        createdAt: '2024-01-20T15:30:00Z',
        updatedAt: '2024-01-20T15:30:00Z'
      },
      {
        id: '3',
        title: 'Guía de Cuidado para Piezas de Cerámica',
        excerpt: 'Aprende cómo mantener tus piezas de cerámica en perfectas condiciones por generaciones. Tips prácticos desde la limpieza hasta la exhibición segura.',
        content: `# Guía de Cuidado para Piezas de Cerámica

La cerámica es duradera, pero requiere cuidados especiales para mantener su belleza y valor a lo largo del tiempo.

## Limpieza Básica

### Limpieza Diaria
- Usa paño suave y seco para el polvo
- Evita productos químicos agresivos
- Nunca uses estropajos metálicos

### Limpieza Profunda
- Agua tibia con jabón neutro
- Cepillo de cerdas suaves
- Secado completo antes de guardar

## Almacenamiento Correcto

### Temperatura y Humedad
- Evita cambios bruscos de temperatura
- Humedad relativa entre 40-60%
- Lejos de fuentes de calor directo

### Ubicación
- Estanterías estables
- Lejos de corrientes de aire
- Protegidas de la luz solar directa

## Manipulación Segura

### Técnicas de Sujeción
- Usa ambas manos para piezas grandes
- Sujeta por la base, no por asas frágiles
- Coloca sobre superficies acolchadas

### Transporte
- Envuelve en tela suave
- Caja con amortiguación
- Nunca apiles piezas directamente

## Exhibición

### Montaje
- Soportes adecuados al peso
- Ángulos que eviten caídas
- Iluminación sin calor directo

### Mantenimiento
- Inspección mensual
- Limpieza preventiva
- Registro de condiciones

## Señales de Problema

### Grietas y Daños
- Actúa inmediatamente ante grietas
- No intentes reparaciones caseras
- Consulta a profesionales

### Cambios de Color
- Manchas oscuras pueden indicar humedad
- Decoloración por luz solar
- Cambios en la textura

## Conclusión

El cuidado preventivo es la mejor protección para tus piezas de cerámica. Con estos simples consejos, tus tesoros familiares perdurarán por generaciones.`,
        imageUrl: '/blog/cuidado-ceramica.jpg',
        author: {
          name: 'Ana Martínez'
        },
        category: 'cuidado',
        tags: ['mantenimiento', 'conservación', 'tips', 'cuidado'],
        publishedAt: '2024-02-01',
        readTime: 6,
        likes: 89,
        comments: 34,
        featured: false,
        createdAt: '2024-02-01T12:00:00Z',
        updatedAt: '2024-02-01T12:00:00Z'
      },
      {
        id: '4',
        title: 'Tutorial: Cómo Identificar Cerámica Antigua',
        excerpt: 'Aprende a reconocer las características distintivas de la cerámica antigua. Desde los materiales hasta las marcas del alfarero.',
        content: `# Tutorial: Cómo Identificar Cerámica Antigua

Identificar cerámica antigua requiere conocimiento y práctica. Aquí te enseñamos los puntos clave.

## Materiales y Técnicas

### Arcilla
- **Color natural**: Tonos terrosos, no uniformes
- **Textura**: Granulosidad visible al tacto
- **Peso**: Más pesada que la cerámica moderna

### Cocción
- **Temperatura irregular**: Zonas de diferente coloración
- **Marcas de fuego**: Puntos oscuros característicos
- **Sonido**: Más apagado que la cerámica moderna

## Marcas del Artesano

### Firmas y Símbolos
- Marcas de herramientas
- Iniciales del artesano
- Símbolos culturales

### Imperfecciones Intencionales
- Asimetrías controladas
- Variaciones en el espesor
- Marcas de proceso

## Estilo y Época

### Características por Período
- **Precolombino**: Formas geométricas, pigmentos minerales
- **Colonial**: Influencia europea, esmaltes brillantes
- **Republicano**: Producción en serie, diseños simplificados

### Técnicas Decorativas
- **Pintura a mano alzada**: Trazos imperfectos pero seguros
- **Incisiones**: Marcas hechas antes de la cocción
- **Relieves**: Elementos tridimensionales

## Pruebas de Autenticidad

### Pruebas No Destructivas
- **Lupa**: Examina la superficie y los pigmentos
- **Luz UV**: Revela reparaciones antiguas
- **Peso y medidas**: Compara con patrones conocidos

### Análisis Profesional
- **Termoluminiscencia**: Datación por última cocción
- **Análisis de pigmentos**: Identifica materiales originales
- **Microscopía**: Examina la estructura del material

## Errores Comunes

### Falsificaciones Modernas
- Perfecta simetría
- Colores demasiado vivos
- Ausencia de imperfecciones naturales

### Reproducciones
- Materiales modernos
- Técnicas contemporáneas
- Falta de patina natural

## Consejos para Coleccionistas

### Documentación
- Fotografía detallada
- Procedencia verificada
- Certificados de autenticidad

### Conservación
- Ambiente controlado
- Manipulación mínima
- Seguro adecuado

## Recursos Adicionales

- Museos con colecciones de referencia
- Libros especializados
- Expertos en la materia
- Subastas certificadas

## Conclusión

La identificación de cerámica antigua es un campo fascinante que combina ciencia y arte. Con práctica y conocimiento, podrás desarrollar un ojo experto para reconocer piezas auténticas.`,
        imageUrl: '/blog/identificar-ceramica.jpg',
        author: {
          name: 'Roberto Silva'
        },
        category: 'tutoriales',
        tags: ['identificación', 'autenticación', 'colección', 'experto'],
        publishedAt: '2024-02-10',
        readTime: 15,
        likes: 123,
        comments: 45,
        featured: false,
        createdAt: '2024-02-10T09:00:00Z',
        updatedAt: '2024-02-10T09:00:00Z'
      },
      {
        id: '5',
        title: 'El Arte de la Kintsugi: La Belleza de las Imperfecciones',
        excerpt: 'Descubre la técnica japonesa que celebra las grietas y reparaciones, convirtiendo los daños en parte de la historia de cada pieza.',
        content: `# El Arte de la Kintsugi: La Belleza de las Imperfecciones

El kintsugi (金継ぎ) es una técnica japonesa de reparación de cerámica rota usando laca de urushi mezclada con polvo de oro, plata o platino. La filosofía detrás de esta técnica es que las reparaciones son parte de la historia del objeto y deben ser celebradas, no ocultadas.

## Orígenes y Filosofía

### Historia
El kintsugi se originó en el siglo XV en Japón, cuando el shogun Ashikaga Yoshimasa envió una taza de té china rota a China para repararla. Al volverla con feos grapas metálicas, los artesanos japoneses desarrollaron una técnica más estética.

### Filosofía Wabi-Sabi
- **Wabi**: Belleza en la simplicidad y humildad
- **Sabi**: Belleza que viene con la edad y el uso
- **Kintsugi**: Las grietas cuentan la historia del objeto

## La Técnica

### Materiales Tradicionales
- **Urushi**: Laca natural del árbol de la laca
- **Polvo de metales**: Oro, plata, platino
- **Pigmentos**: Opcional, para colorear la laca

### Proceso Paso a Paso
1. **Limpieza**: Retirar fragmentos sueltos
2. **Preparación**: Lijar bordes para mejor adhesión
3. **Aplicación**: Mezclar laca con polvo de oro
4. **Unión**: Aplicar en las grietas
5. **Secado**: Esperar varias semanas
6. **Pulido**: Dar brillo final

## Variantes del Kintsugi

### Kintsugi-urushi
- Solo laca, sin metal
- Apariencia más discreta
- Enfoque en la funcionalidad

### Gintsugi
- Con plata en lugar de oro
- Apariencia más sobria
- Económicamente más accesible

### Kinna-kintsugi
- Mezcla de varios metales
- Efecto arcoíris
- Altamente decorativo

## Aplicaciones Modernas

### Arte Contemporáneo
- Esculturas conceptuales
- Instalaciones artísticas
- Objetos funcionales con valor estético

### Psicología y Vida
- Metáfora de superación personal
- Terapia a través del arte
- Mindfulness y aceptación

## Beneficios del Kintsugi

### Estéticos
- Transforma daños en belleza
- Crea patrones únicos
- Aumenta el valor artístico

### Filosóficos
- Enseña a aceptar imperfecciones
- Valora la historia y experiencia
- Promueve la sostenibilidad

### Económicos
- Aumenta el valor de reparación
- Extiende vida útil de objetos
- Reduce consumo desechable

## Aprendiendo Kintsugi

### Herramientas Necesarias
- Pinceles finos de calidad
- Espátulas pequeñas
- Papel de lija fino
- Recipientes no metálicos

### Materiales Básicos
- Laca urushi (o alternativa segura)
- Polvo de oro (o bronce dorado)
- Disolventes adecuados
- Guantes de protección

### Precauciones
- La laca urushi es tóxica
- Trabajar en área ventilada
- Usar equipo de protección
- Tiempo de curado prolongado

## Ejemplos Famosos

### Museos y Colecciones
- Museo Nacional de Tokio
- Victoria & Albert Museum
- Metropolitan Museum of Art

### Artistas Contemporáneos
- Yee Sookyung (Corea)
- Rachel Sussman (EE.UU.)
- Bouke de Vries (Países Bajos)

## Conclusión

El kintsugi no es solo una técnica de reparación, es una filosofía de vida que nos enseña a encontrar belleza en las imperfecciones y a valorar la historia que cada objeto lleva consigo. En un mundo de consumo desechable, el kintsugi nos recuerda que reparar y celebrar es más significativo que reemplazar y olvidar.`,
        imageUrl: '/blog/kintsugi.jpg',
        author: {
          name: 'Yuki Tanaka'
        },
        category: 'técnicas',
        tags: ['kintsugi', 'japón', 'filosofía', 'reparación'],
        publishedAt: '2024-02-15',
        readTime: 10,
        likes: 156,
        comments: 67,
        featured: true,
        createdAt: '2024-02-15T14:00:00Z',
        updatedAt: '2024-02-15T14:00:00Z'
      }
    ]
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialPosts, null, 2))
    return initialPosts
  }
  
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Guardar posts en el archivo
const saveBlogPosts = (posts: BlogPost[]) => {
  ensureDataDir()
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2))
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const tag = searchParams.get('tag')
    const featured = searchParams.get('featured')
    const limit = searchParams.get('limit')
    const sort = searchParams.get('sort') || 'publishedAt'

    let posts = getBlogPosts()

    // Filtrar por categoría
    if (category) {
      posts = posts.filter(post => 
        post.category.toLowerCase() === category.toLowerCase()
      )
    }

    // Filtrar por tag
    if (tag) {
      posts = posts.filter(post => 
        post.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
      )
    }

    // Filtrar por destacados
    if (featured === 'true') {
      posts = posts.filter(post => post.featured)
    }

    // Ordenar
    posts.sort((a, b) => {
      switch (sort) {
        case 'publishedAt':
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        case 'likes':
          return b.likes - a.likes
        case 'comments':
          return b.comments - a.comments
        case 'readTime':
          return a.readTime - b.readTime
        default:
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      }
    })

    // Limitar resultados
    if (limit) {
      const limitNum = parseInt(limit)
      posts = posts.slice(0, limitNum)
    }

    return NextResponse.json({
      success: true,
      data: posts,
      total: posts.length
    })
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json({
      success: false,
      error: 'Error al obtener los posts del blog'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      title, 
      excerpt, 
      content, 
      imageUrl, 
      author, 
      category, 
      tags, 
      featured = false 
    } = body

    // Validar datos requeridos
    if (!title || !excerpt || !content || !author || !category) {
      return NextResponse.json({
        success: false,
        error: 'Faltan datos requeridos: title, excerpt, content, author, category'
      }, { status: 400 })
    }

    const posts = getBlogPosts()
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      imageUrl: imageUrl || '/blog/default.jpg',
      author: {
        name: author.name.trim(),
        avatar: author.avatar
      },
      category: category.trim(),
      tags: Array.isArray(tags) ? tags.map((t: string) => t.trim()) : [],
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: Math.ceil(content.split(' ').length / 200), // Aproximado: 200 palabras por minuto
      likes: 0,
      comments: 0,
      featured,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    posts.unshift(newPost)
    saveBlogPosts(posts)

    return NextResponse.json({
      success: true,
      data: newPost,
      message: 'Post creado exitosamente'
    })
  } catch (error) {
    console.error('Error creating blog post:', error)
    return NextResponse.json({
      success: false,
      error: 'Error al crear el post del blog'
    }, { status: 500 })
  }
}
