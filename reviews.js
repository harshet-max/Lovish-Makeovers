// Lovish Makeovers customer reviews
// Add the Supabase project URL and anon/publishable key after completing SETUP.md.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_");
const form = document.getElementById("customer-review-form");
const empty = document.querySelector(".review-empty");
const panel = document.querySelector(".review-panel");
const layout = document.querySelector(".review-layout");
function message(text, error=false) {
  let node=document.getElementById("review-status");
  if(!node){node=document.createElement("p");node.id="review-status";node.setAttribute("role","status");form?.append(node);}
  node.textContent=text; node.style.color=error?"#9b3d32":"#555b4c";
}
async function api(path, options={}) {
 const response=await fetch(SUPABASE_URL+"/rest/v1/"+path,{...options,headers:{apikey:SUPABASE_ANON_KEY,Authorization:"Bearer "+SUPABASE_ANON_KEY,"Content-Type":"application/json",Prefer:"return=minimal",...(options.headers||{})}});
 if(!response.ok) throw new Error("The review service could not complete that request. Please try again later.");
 return response.status===204?null:response.json();
}
function renderReviews(rows) {
 let section=document.getElementById("approved-reviews");
 if(!section){section=document.createElement("div");section.id="approved-reviews";section.className="approved-reviews";empty?.before(section);}
 section.replaceChildren();
 rows.forEach(review=>{
  const card=document.createElement("article");card.className="approved-review";
  const stars=document.createElement("div");stars.className="review-stars";stars.textContent="★".repeat(review.rating)+"☆".repeat(5-review.rating)+" · "+review.rating+"/5";
  const quote=document.createElement("p");quote.textContent="“"+review.review+"”";
  const name=document.createElement("strong");name.textContent=review.customer_name;
  const service=document.createElement("small");service.textContent=review.service+(review.verified?" · Verified Customer":" · Customer Review");
  card.append(stars,quote,name,document.createElement("br"),service);section.append(card);
 });
 if(empty) empty.hidden=rows.length>0;
}
async function loadReviews(){if(!configured)return;try{const rows=await api("reviews?select=id,customer_name,rating,service,review,verified&status=eq.approved&order=created_at.desc&limit=30");renderReviews(rows||[]);}catch(e){console.warn(e);}}
if(form){
 if(!configured){message("Online review submissions are being set up. Please contact the salon on WhatsApp for now.");}
 else form.addEventListener("submit",async event=>{
  event.preventDefault();if(!form.reportValidity())return;
  const data=new FormData(form);const submit=form.querySelector('button[type="submit"]');submit.disabled=true;
  try{
   await api("reviews",{method:"POST",body:JSON.stringify({customer_name:String(data.get("name")).trim(),rating:Number(data.get("rating")),service:String(data.get("service")).trim(),review:String(data.get("review")).trim(),status:"pending",verified:false})});
   form.reset();message("Thank you! Your review has been sent to the salon for approval. It will appear here only after approval.");
  }catch(e){message(e.message,true);}finally{submit.disabled=false;}
 });
}
loadReviews();