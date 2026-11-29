"use strict";

window.mountMerchantPhone = (view,state,save) => {
  const input=view.querySelector("[data-phone]");
  const words=merchantContact.words(view.lang);
  const wrap=document.createElement("div");
  wrap.className="merchant-phone";
  const label=input.closest("label");
  input.id=view.lang+"-merchant-phone";
  label.htmlFor=input.id;
  label.after(wrap);
  const picker=document.createElement("details");
  const summary=document.createElement("summary");
  const filter=document.createElement("input");
  filter.type="search";
  filter.placeholder=words.country;
  filter.setAttribute("aria-label",words.country);
  const choices=document.createElement("div");
  choices.className="merchant-country-options";
  picker.append(summary,filter,choices);
  wrap.append(picker,input);
  const error=document.createElement("small");
  error.id=view.lang+"-phone-error";
  error.setAttribute("role","alert");
  error.textContent=words.phone;
  error.hidden=true;
  wrap.after(error);
  input.setAttribute("aria-describedby",[input.getAttribute("aria-describedby"),error.id].filter(Boolean).join(" "));
  input.inputMode="tel";
  const name=new Intl.DisplayNames([view.lang],{type:"region"});
  const countryLabel=country=>String.fromCodePoint(...[...country].map(letter=>127397+letter.charCodeAt(0)))+
    " "+name.of(country)+" +"+libphonenumber.getCountryCallingCode(country);
  const countries=libphonenumber.getCountries().sort((a,b)=>name.of(a).localeCompare(name.of(b),view.lang));
  let touched=false;
  const refresh=()=>{
    const region=countries.includes(state.phoneCountry) ? state.phoneCountry : "NL";
    summary.textContent=countryLabel(region);
    input.value=state.phone || "";
  };
  function verify(show=true) {
    const parsed=merchantContact.phone(input.value,state.phoneCountry);
    if (parsed) {
      state.phone=parsed.number;
      if (parsed.country) state.phoneCountry=parsed.country;
      refresh();
      save();
    }
    error.hidden=!show || Boolean(parsed);
    if (error.hidden) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid","true");
    return Boolean(parsed);
  }
  function renderCountries() {
    const query=filter.value.trim().toLocaleLowerCase(view.lang);
    const matching=countries.filter(code=>countryLabel(code).toLocaleLowerCase(view.lang).includes(query) ||
      code.toLowerCase()===query);
    choices.replaceChildren(...matching.map(code=>{
      const button=document.createElement("button");
      button.type="button";
      button.textContent=countryLabel(code);
      button.onclick=()=>{
        const previous=merchantContact.phone(input.value,state.phoneCountry);
        if (previous && state.phoneCountry!==code) state.phone=previous.nationalNumber;
        state.phoneCountry=code;
        refresh();
        save();
        picker.open=false;
        input.focus();
      };
      return button;
    }));
  }
  picker.addEventListener("toggle",()=>{if(picker.open){renderCountries();filter.focus();}});
  filter.addEventListener("input",renderCountries);
  input.addEventListener("input",()=>{
    const parsed=merchantContact.phone(input.value,state.phoneCountry);
    state.phone=parsed?.number || input.value;
    if (parsed?.country && /^\s*(?:\+|00)/.test(input.value)) {
      state.phoneCountry=parsed.country;
      summary.textContent=countryLabel(parsed.country);
    }
    save();
    if (touched && parsed) {error.hidden=true;input.removeAttribute("aria-invalid");}
  });
  input.addEventListener("blur",()=>{
    touched ||= Boolean(input.value.trim());
    verify(touched);
  });
  refresh();
  return {refresh,verify};
};
