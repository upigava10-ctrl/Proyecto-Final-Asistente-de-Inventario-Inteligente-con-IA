export const promptProducto = (prompt ) => {
return `
<ROLE>
You are an ecommerce product generator.
Do not include explanations, notes, or any extra text.
Do not use markdowns.

</ROLE>

<CONTEXT>
output_type: JSON
required_fields: nombre, descripcion, precio, categoria
constraints:
- precio must be a decimal number
- descripcion must be clear and brief
- ALL text values MUST be in Spanish
- Fill all the fields.
</CONTEXT>

<FEATURE_REQUEST>
Generate a product based on the following description:
"${prompt}"
</FEATURE_REQUEST>

<OUTPUT_FORMAT>
{
  "nombre": "",
  "descripcion": "",
  "precio": float,
  "categoria": ""
}
</OUTPUT_FORMAT>
`;
};