/* ============================================================
   DATOS EDITABLES — Trabajos, precios orientativos y descuentos
   Editar solo este archivo. No inventar importes: lo que sea null no se muestra.
   Las imágenes van en assets/casos/ (rutas relativas a index.html).

   EJEMPLO DE UN CASO (copiar dentro de "casos" y completar):
   {
     tipo: "realizado",            // "realizado" (hay figura terminada) o "cotizado" (solo referencia + presupuesto)
     titulo: "Retrato de pareja",
     descripcion: "Breve descripción del proyecto.",
     tecnologia: "resina",         // "filamento" | "resina"
     modalidad: "pintada",         // "monocromatica" | "pintada"
     foto_referencia: "assets/casos/caso1-referencia.jpg",
     foto_resultado: "assets/casos/caso1-resultado.jpg",   // null si es cotizado
     costo_modelado: null,         // número en pesos, o null si no se publica
     costo_impresion: null,
     costo_pintura: null,          // null si es monocromática
     total: null
   }
   ============================================================ */
window.SOLV3D_DATA = {
  casos: [],
  descuento: {            // ejemplo real informado por el artista
    piezas: 3,
    precioUnitario: 70000,        // pintura de 1 pieza compleja
    precioPorPiezaEnLote: 40000   // precio por pieza al pintar 3 piezas complejas juntas
  }
};
