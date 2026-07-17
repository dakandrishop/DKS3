const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzzWWmgNJyGGVz6KwjSBCLLV0RlYwJy6xUe5DlulXKIjDQlYKX5m_k2x_e91TJsYy-U6w/exec";

export const handler = async (event) => {
  try {
    const codigo = String(event.queryStringParameters?.codigo || "").trim().toUpperCase();
    if (!codigo) return respuesta(400,{encontrado:false,mensaje:"Escribe tu código de cliente."});
    const url = APPS_SCRIPT_URL + "?codigo=" + encodeURIComponent(codigo) + "&t=" + Date.now();
    const google = await fetch(url,{method:"GET",redirect:"follow",headers:{Accept:"application/json,text/plain,*/*","User-Agent":"Dakandri-Shop-Portal/1.0"}});
    const texto = await google.text();
    if (!google.ok) throw new Error("Apps Script respondió con estado " + google.status);
    const inicio = texto.indexOf("{"); const fin = texto.lastIndexOf("}");
    if (inicio === -1 || fin === -1 || fin < inicio) throw new Error("Apps Script no devolvió JSON válido.");
    const datos = JSON.parse(texto.slice(inicio,fin+1));
    return respuesta(200,datos);
  } catch (error) {
    console.error("Error pedidos:",error);
    return respuesta(500,{encontrado:false,mensaje:"La conexión con Google no respondió. Verifica que Apps Script esté desplegado para Cualquier persona."});
  }
};
function respuesta(statusCode,datos){return{statusCode,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate","Access-Control-Allow-Origin":"*"},body:JSON.stringify(datos)}}
