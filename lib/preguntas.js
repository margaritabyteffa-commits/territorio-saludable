// Preguntas frecuentes que el bot responde solo. Se editan desde el panel (config.preguntas).
// "claves": palabras o pedazos de palabra que, si aparecen en el mensaje, apuntan a esa pregunta.

export const PREGUNTAS_BASE = [
  {
    pregunta: '¿Las personas con diabetes pueden consumir sus productos?',
    claves: 'diabet, glucosa, glicemia, azucar en la sangre, insulina',
    respuesta: 'Nuestros productos están endulzados con stevia y alulosa, alternativas al azúcar que tienen un impacto mínimo sobre los niveles de glucosa en la sangre. Muchos de nuestros clientes son personas con diabetes que disfrutan de nuestros productos.\n\nSin embargo, recomendamos consultar previamente con el médico o nutricionista tratante, ya que cada persona tiene necesidades nutricionales y requerimientos médicos particulares.'
  },
  {
    pregunta: '¿Con qué endulzan sus productos?',
    claves: 'endulz, stevia, alulosa, sacarosa, tiene azucar, tienen azucar, llevan azucar, lleva azucar, sin azucar, azucar',
    respuesta: 'Todos nuestros productos están endulzados exclusivamente con stevia y alulosa. No utilizamos sacarosa (azúcar de mesa) como endulzante en ninguna de nuestras preparaciones.\n\nAsí, puedes disfrutar de nuestros deliciosos postres sin azúcar añadida.'
  },
  {
    pregunta: '¿Qué tipo de harinas utilizan en sus tortas?',
    claves: 'harina, gluten, celiac, trigo',
    respuesta: 'Utilizamos harina de almendras, arroz y yuca, ingredientes naturalmente libres de gluten que nos permiten elaborar productos deliciosos con las mismas texturas.'
  },
  {
    pregunta: '¿Las tortas necesitan refrigeración?',
    claves: 'refriger, nevera, conserv, cuanto dura, se dana, se daña, temperatura ambiente',
    respuesta: 'Recomendamos mantener nuestras tortas en un lugar fresco y seco si se van a consumir el mismo día, siempre que no contengan rellenos o coberturas que requieran refrigeración.\n\nSi vas a consumirlas al día siguiente, debes conservarlas en la nevera. Recuerda que nuestros productos son elaborados artesanalmente y no contienen conservantes artificiales.'
  },
  {
    pregunta: '¿Cómo debo conservar los helados?',
    claves: 'helado, congel, derrit, cadena de frio',
    respuesta: 'Nuestros helados deben conservar su cadena de frío para mantener su calidad, sabor y textura.\n\nTe recomendamos consumirlos inmediatamente después de recibirlos o guardarlos directamente en el congelador hasta el momento de disfrutarlos. Evita que se derritan y volver a congelarlos.'
  }
];

export function preguntasDe(config) {
  const guardadas = Array.isArray(config?.preguntas) ? config.preguntas.filter(p => p && p.pregunta && p.respuesta) : null;
  return guardadas && guardadas.length ? guardadas : PREGUNTAS_BASE;
}
