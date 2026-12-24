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
  casos: [
    {
      tipo: "realizado",
      titulo: "Premio al mejor infante",
      descripcion: "Pieza personalizada modelada a partir de una imagen, impresa en resina con una altura de 20 cm y terminación con pintura artesanal.",
      tecnologia: "resina",
      modalidad: "pintada",
      foto_referencia: "assets/casos/premio-mejor-infante-referencia.jpg",
      foto_resultado: "assets/casos/premio-mejor-infante-resultado.jpg",
      costo_modelado: 20000,
      costo_impresion: 60000,
      costo_pintura: 75000,
      total: 155000
    },
    {
      tipo: "realizado",
      titulo: "Marty Alien",
      descripcion: "Figura impresa en filamento a partir de un modelo 3D proporcionado por el cliente, con terminación de pintura artesanal.",
      tecnologia: "filamento",
      modalidad: "pintada",
      foto_referencia: "assets/casos/marty-alien-referencia.jpg",
      foto_resultado: "assets/casos/marty-alien-resultado.jpg",
      costo_modelado: null,
      costo_impresion: 20000,
      costo_pintura: 70000,
      total: 90000
    },
    {
      tipo: "realizado",
      titulo: "Personajes de la película Río",
      descripcion: "Conjunto de tres personajes personalizados. Cada figura fue modelada individualmente, impresa en resina y terminada con pintura artesanal.",
      tecnologia: "resina",
      modalidad: "pintada",
      foto_referencia: "assets/casos/personajes-rio-referencia.jpg",
      foto_resultado: "assets/casos/personajes-rio-resultado.jpg",
      costo_modelado: 60000,
      costo_impresion: 180000,
      costo_pintura: 120000,
      total: 360000
    }
  ],

  descuento: {
    piezas: 3,
    precioUnitario: 70000,
    precioPorPiezaEnLote: 40000
  }
       {
      tipo: "realizado",
      titulo: "Gusano con cuchilla",
      descripcion: "Figura de 40 cm de altura, modelada a medida, impresa en filamento y terminada con pintura artesanal.",
      tecnologia: "filamento",
      modalidad: "pintada",
      foto_referencia: "assets/casos/gusano-cuchilla-referencia.jpg",
      foto_resultado: "assets/casos/gusano-cuchilla-resultado.jpg",
      costo_modelado: 20000,
      costo_impresion: 65000,
      costo_pintura: 100000,
      total: 185000
    },

};
