import { NextRequest, NextResponse } from "next/server";
export async function POST(request:NextRequest){
 const form=await request.formData();const product_id=String(form.get("product_id")||"");const variant_id=String(form.get("variant_id")||"");const quantity=Math.max(1,Math.min(10,Number(form.get("quantity")||1)));
 const response=NextResponse.redirect(new URL("/cart?added=1",request.url));response.cookies.set("xr_cart",JSON.stringify([{product_id,variant_id,quantity}]),{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*24*14});return response;
}
