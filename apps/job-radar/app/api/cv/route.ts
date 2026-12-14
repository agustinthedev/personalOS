import {rows} from "@/lib/radar";
import {cvPDF} from "@/lib/cv-pdf";
export const dynamic="force-dynamic";
export async function GET(req:Request){if(!req.headers.get("oai-authenticated-user-id"))return new Response("No autorizado",{status:401});const id=new URL(req.url).searchParams.get("id");const item=(await rows("cv")).find(x=>x.id===id&&x.status==="ready");if(!item?.cv)return new Response("CV no disponible",{status:404});return new Response(cvPDF(item.cv,item.language),{headers:{"content-type":"application/pdf","content-disposition":'attachment; filename="Agustin-Guarino-CV.pdf"',"cache-control":"private, no-store"}});}
