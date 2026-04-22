export const promptProducto = ({ descripcion }) => {
return `
<ROLE>
Debes responder UNICAMENTE con JSON valido.
No agregues explicaciones ni texto adicional.
</ROLE>

<CONTEXT>
tipo_salida: JSON
campos_requeridos: nombre, descripcion, precio
restricciones:
- precio debe ser float
- descripcion clara y breve
</CONTEXT>

<FEATURE_REQUEST>
Genera un producto basado en la siguiente descripcion:
"${descripcion}"
</FEATURE_REQUEST>

<OUTPUT_FORMAT>
{
  "nombre": "",
  "descripcion": "",
  "precio": number
}
</OUTPUT_FORMAT>
`;
};