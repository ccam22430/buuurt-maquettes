const form=document.querySelector("form");
const statusLine=document.querySelector('[role="status"]');
const options=buuurtScan.config();
form.elements.qr.checked=options.qr===true;
form.elements.detail.checked=options.detail===true;
form.elements.limit.value=options.limit??"";
form.addEventListener("submit",event=>{
 event.preventDefault();
 try {
  buuurtScan.storeConfig({
   qr:form.elements.qr.checked,
   detail:form.elements.detail.checked,
   limit:form.elements.limit.valueAsNumber||0,
  });
  statusLine.textContent="Configuration locale enregistrée.";
 } catch {
  statusLine.textContent="Enregistrement impossible.";
 }
});
