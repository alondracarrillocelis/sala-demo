// Se carga antes de pintar para que no parpadee. Archivo aparte: la CSP no permite scripts en línea.
try { if (localStorage.getItem("tema") === "claro") document.documentElement.dataset.tema = "claro"; } catch { /* sin almacenamiento: oscuro */ }
