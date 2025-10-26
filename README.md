# 🌿 VERTHICA S.A.S

Sitio web institucional sobre huertas verticales sostenibles, desarrollado con **Next.js** y **React**.  
Presenta: proceso de instalación, funcionamiento, planos técnicos, precios y contacto.

---

## 🚀 Resumen
Verthica S.A.S diseña e instala huertas verticales ecológicas fabricadas con guadua rolliza y tela geotextil.  
Este repo contiene el código del sitio web listo para desplegar en Vercel.

---

## 📁 Estructura principal
- `app/` → páginas (Next.js App Router)
  - `page.jsx` → Inicio (foto principal)
  - `funcionamiento/page.jsx` → Proceso de instalación (3 fotos)
  - `funcionamiento-real/page.jsx` → Funcionamiento (1 foto, detalle)
  - `precio/page.jsx` → Precio
  - `planos/page.jsx` → Planos técnicos (4 fotos)
  - `contacto/page.jsx` → Contacto
  - `layout.jsx`, `globals.css`
- `public/` → imágenes, PDF, planos (poner aquí `portada.jpg`, `plano-isometrico.jpg`, ...)
- `package.json` → dependencias y scripts
- `README.md` → este archivo

---

## 🛠️ Requisitos (para desarrollo local)
- Node.js LTS (v18+ recomendado)
- npm (v9+ incluido con Node)
- (Opcional) Git y cuenta en GitHub

---

## ▶️ Ejecutar localmente
1. Abrir terminal en la carpeta del proyecto.
2. Instalar dependencias:
```bash
npm run dev

