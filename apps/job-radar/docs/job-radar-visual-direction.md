# Job Radar — concepto visual basado en Apple HIG

Actualizado: 2026-12-11  
Alcance: nueva dirección visual y reorganización del ritmo de lectura, manteniendo los datos y acciones actuales. La navegación inferior flotante y el selector de apariencia quedan porque el usuario los eligió.

## Referencias oficiales

- [Apple HIG — Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Apple HIG — Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Apple HIG — Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [Apple HIG — Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)
- [Apple HIG — Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Apple HIG — Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple HIG — Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)

## Dirección

La experiencia se plantea como una app de productividad del ecosistema Apple: lectura inmediata, controles familiares, tipografía de sistema, alineación precisa y espacio visible entre grupos. Se aplican principios de HIG; no se replica una pantalla de un producto de Apple.

## Jerarquía y composición

1. Una barra superior compacta agrupa marca, privacidad, hora y actualización.
2. El encabezado pone “Oportunidades” y el conteo pendiente al frente. La frecuencia de búsqueda queda como información secundaria.
3. Las métricas forman una banda tipográfica sin tarjetas individuales, dividida por separadores finos. El radar es secundario frente a la cantidad pendiente y la mejor compatibilidad.
4. Búsqueda, modalidad y estado se encuentran en una barra de controles.
5. El área principal es una vista lista + detalle. La lista permite recorrer ofertas; el inspector presenta datos, evaluación y acciones de la seleccionada.
6. La navegación flotante conserva cuatro secciones con icono y etiqueta. La apariencia usa un selector segmentado explícito “Claro / Oscuro” con iconos de sol y luna.

## Espaciado y agrupación del detalle

- La escala base usa 8, 12, 16, 20, 24 y 32 px.
- Remuneración, confianza y fecha de publicación son tarjetas independientes, con separación entre ellas y relleno suficiente alrededor de etiqueta y valor.
- “La oportunidad”, “Coincidencias” y “Brechas” tienen márgenes y relleno internos propios. Las tarjetas de coincidencias y brechas tienen además una separación visible entre sí.
- El contenido tiene superficies opacas y contraste legible. El desenfoque se limita a las barras de navegación y herramientas flotantes.
- Botones, campos y controles mantienen áreas activas claras, estados de foco visibles y etiquetas accesibles.

## Color, tipografía y adaptación

- Claro: fondo gris agrupado, superficies blancas, texto oscuro y azul de sistema para selección/acción.
- Oscuro: fondo negro, superficies de elevación carbón y azul adaptado.
- Verde indica una búsqueda activa. El color no es el único medio para indicar selección o estado.
- Se prioriza la pila tipográfica del sistema. Cuerpo de lectura a 15–16 px y metadatos secundarios a 13–14 px.
- En pantallas pequeñas, el resumen se reordena, metadatos pasan a dos columnas y la lista/detalle se apilan. El dock compacta las etiquetas del selector de tema y conserva sus nombres accesibles.

## Criterios para revisar

- Ningún texto puede tocar el borde de su tarjeta.
- Las tres tarjetas de datos del detalle y las tarjetas de evaluación necesitan gap entre sí y padding interno; el padding no sustituye la separación entre elementos.
- El selector de apariencia debe ocupar solo el ancho de sus opciones; cada icono debe quedar junto a su etiqueta.
- Evitar gradientes decorativos, brillos tipo glow, paneles translúcidos en el contenido, radios excesivos y componentes heredados por inercia.

