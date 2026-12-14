import {state,ingest,completeCV,updateProfile} from '@/lib/radar';
export const dynamic='force-dynamic';
// This shared endpoint relies on Sites owner-only dispatch authorization, including service access.
export async function GET(){return Response.json(await state());}
export async function POST(req:Request){try{const a:any=await req.json();return Response.json(a.action==="update_profile"?await updateProfile(a.profile):a.action==="complete_cv"?await completeCV(a):await ingest(a));}catch(e){return Response.json({error:String(e)},{status:400});}}
