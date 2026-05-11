# DASHBOARD PARA ANÁLISIS EJECUTIVO DE VENTAS

Instalación y ejecución de forma local:
```bash
# 1. Clonar el repositorio e ingresar a la carpeta
git clone https://github.com/0carloscastillo0/dashboardSells.git
cd dashboardSells

# 2. Instalar las dependencias
npm install

# 3. Ejecutar el modo desarrollo
npm run dev

# Al iniciar, ingresa al dashboard en el siguiente enlace: http://localhost:5173
```

## Decisiones técnicas

- **React + TypeScript** fueron elegidos para facilitar una arquitectura frontend escalable, mantenible y fuertemente tipada.
- **Vite** fue utilizado por su velocidad de desarrollo y configuración ligera.
- **Tailwind CSS** permite construir interfaces rápidas, consistentes y responsivas.
- **shadcn/ui** fue seleccionado para acelerar la creación de componentes reutilizables y accesibles.
- **Recharts** fue utilizado para construir visualizaciones simples y fáciles de interpretar en dashboards ejecutivos.
- **Zustand** se utilizó para manejar el estado global del dashboard por cada dataset activo, rango de fechas, filtros y tema visual.
- La arquitectura del dashboard fue organizada por **4 historias de negocio**, siendo la adquisición y funnel, performance comercial, eficiencia Operacional y atención al cliente.
- Se utilizó desarrollo asistido por IA (usando OpenCode), la cual se usó el archivo SPEC.md para darle el contexto completo a la IA, junto con skills instaladas en el proyecto (.agents y .cloud) para mejorar el seo, consistencia frontend, accesibilidad, patrones reutilizables, calidad TypeScript y composición de componentes.

---

## Segunda iteración

Funcionalidades dejadas para futuras iteraciones:

- **Filtros avanzados**: Tales como rangos personalizados, comparación entre datasets, comparación entre métricas.
- **Mejoras visuales**: Mejorar la interacción de los gráficos, exportación de reportes y compactar la información del dashboard en una sola página.
- **Mejoras responsive**: Optimización completa para adaptar el contenido de la vista en cualquier pantalla del dispositivo (smarthphone, tablet, computador).
- **Integrar el lado del servidor**: Es decir, reemplazar el archivo metrics.json e integrar una API y persistencia en una base de datos para soportar los datos de forma dinámica, escalable y segura.
- **Calidad y producción**: En caso de pasar a producción, realizar testings (unitarios, integración, end-to-end, usabilidad), optimización de performance, auditorías de accesibilidad y su posterior despliegue en un servidor.
