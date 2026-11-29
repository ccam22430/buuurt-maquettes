"use strict";

document.addEventListener("DOMContentLoaded",()=>{
  const dialog=document.querySelector("#auth-preview");
  const lang=()=>document.querySelector("#language")?.value || "nl";
  const providers=["google","facebook","apple","email"];
  const form=document.createElement("form");
  form.className="merchant-email-panel";
  dialog.querySelector("#close-preview").before(form);
  form.hidden=true;
  form.noValidate=true;
  let method;
  // Keep the existing provider buttons and modal ownership.
  for (const button of document.querySelectorAll(".provider[data-mode]")) button.addEventListener("click",()=>{
    method=providers[Number(button.dataset.mode)];
    const copy=merchantContact.words(lang());
    form.replaceChildren();
    const email=document.createElement("input");
    email.type="email";
    email.autocomplete="off";
    email.placeholder="merchant@example.test";
    const emailLabel=document.createElement("label");
    emailLabel.textContent=copy.emailLabel;
    emailLabel.append(email);
    form.append(emailLabel);
    let proof;
    if (method==="email") {
      const password=document.createElement("input");
      password.type="password";
      password.autocomplete="new-password";
      password.required=true;
      const label=document.createElement("label");
      label.textContent=copy.password;
      label.append(password);
      form.append(label);
    } else {
      proof=document.createElement("input");
      proof.type="checkbox";
      const label=document.createElement("label");
      label.append(proof,document.createTextNode(copy.provider));
      form.append(label);
    }
    const submit=document.createElement("button");
    submit.type="submit";
    submit.textContent=copy.start;
    const message=document.createElement("p");
    message.setAttribute("role","alert");
    form.append(message,submit);
    form.onsubmit=event=>{
      event.preventDefault();
      if (method==="email" && !form.querySelector('[type="password"]').reportValidity()) return;
      if(!merchantEmailReview.account(email.value,method,proof?.checked)) {
        message.textContent=copy.email;
        email.setAttribute("aria-invalid","true");
        return;
      }
      location.assign("com-ins-001.html#"+lang()+"-MER-REG-001");
    };
    email.addEventListener("blur",()=>{if(email.value) email.value=email.value.trim();});
    form.hidden=false;
  });
});
