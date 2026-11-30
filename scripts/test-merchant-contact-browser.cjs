const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const {mkdirSync}=require("node:fs");
const {join}=require("node:path");
const {tmpdir}=require("node:os");
const root=process.argv[2] || "http://127.0.0.1:3839/revue/";
const captures=process.argv[3] || join(tmpdir(),"buuurt-merchant-contact");
mkdirSync(captures,{recursive:true});
const step=(n,lang="fr",q="")=>root+`com-ins-00${n}.html${q}#${lang}-MER-REG-00${n}`;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",args:["--no-sandbox"]});
 try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await ctx.route("https://api.pdok.nl/**",r=>r.abort());
 const page=await ctx.newPage(),errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 const capture=async name=>{await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:join(captures,name+".png")});};
 const active=()=>page.url().includes("com-pub-002") ? page.locator("#fr-MER-PUB-002") : page.locator(".screen:visible");
 const auth=()=>root+"com-auth-003.html?lang=fr";
 await page.goto(auth());
 await page.locator(".provider[data-mode='3']").tap();
 const form=page.locator("#auth-preview form");
 await form.getByRole("button",{name:"Continuer vers la configuration"}).tap();
 assert.equal(await form.locator(".merchant-field-error:visible").count(),2);
 await form.locator('[type=password]').fill("demo-password-unused");
 await form.locator('[type=email]').fill("not-valid");
 await form.getByRole("button",{name:"Continuer vers la configuration"}).tap();
 assert.match(await form.locator(".merchant-field-error:visible").innerText(),/valide/);
 await form.locator('[type=email]').fill("private+shop@sub.example.test");
 await form.getByRole("button",{name:"Continuer vers la configuration"}).tap();
 await page.waitForURL(/com-ins-001/);
 await active().getByText("Un lien de confirmation a été généré pour la démo.").waitFor();
 await capture("01-pending-fr");
 await active().locator(".merchant-discovery-manual").click();
 for(const [key,value] of Object.entries({name:"Boutique test",street:"Rue de démo",number:"1",postcode:"1000 AA",city:"Amsterdam"}))
   await active().locator(`[data-key="${key}"]`).fill(value);
 await active().locator("[data-activity-search]").fill("Boul");
 await active().getByRole("button",{name:"Boulangerie Alimentation",exact:true}).tap();
 await active().locator("[data-next]").tap();await page.waitForURL(/com-ins-002/);
 await active().locator(".reg > a.button").tap();await page.waitForURL(/com-ins-003/);
 const input=()=>active().locator("[data-phone]");
 const phoneState=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem("buuurt-registration-presentation")||"{}"));
 assert.match(await active().locator(".merchant-phone .merchant-country-toggle").innerText(),/\+31/);
 assert.equal(await input().getAttribute("inputmode"),"tel");
 for(const [value,number] of [["06 12345678","+31612345678"],["+31 6 12345678","+31612345678"],
  ["+31 06 12345678","+31612345678"],["0031 6 12345678","+31612345678"],["020 1234567","+31201234567"],
  ["+1 (415) 555-2671","+14155552671"]]){
   await input().fill(value);await input().blur();assert.equal((await phoneState()).phone,number);
 }
 assert.equal((await phoneState()).phoneCountry,"US");
 await active().locator(".merchant-phone .merchant-country-toggle").tap();
 await active().locator(".merchant-phone input[type=search]").fill("France");
 await active().getByRole("button",{name:/France \+33/}).tap();
 assert.equal((await phoneState()).phoneCountry,"FR");
 await input().fill("01 42 68 53 00");await input().blur();
 assert.equal((await phoneState()).phone,"+33142685300");
 for(const value of ["123","061234567899999999","01x2345"]){
  await input().fill(value);await input().blur();
  assert(await active().locator(".merchant-phone + .merchant-field-error").isVisible());
 }
 await active().locator("[data-continue]").tap();await page.waitForURL(/com-ins-003/);
 await input().scrollIntoViewIfNeeded();
 await capture("02-phone-error-fr");
 await input().fill("+31 6 12345678");await input().blur();
 await active().locator(".screen-language a[lang=en]").tap();
 await page.waitForURL(/#en-MER-REG-003$/);
 assert.equal(await input().inputValue(),"+31612345678");
 await active().locator(".screen-language a[lang=fr]").tap();
 await active().locator("[data-desc]").fill("Commerce de proximité");
 await active().locator('[data-email="privateEmail"]').fill("admin@contact.example.test");
 await active().locator('[data-email="publicEmail"]').fill("public@contact.example.test");
 for (const day of await active().locator('[data-hour-action="toggle"]').all()) await day.tap();
 await active().locator('[data-hour-field="closed"]').check();
 await active().locator('[data-hour-action="save"]').tap();
 await active().locator("[data-continue]").tap();await page.waitForURL(/com-ins-004/);
 assert(await active().locator("[data-public-contact]").isHidden());
 assert(!(await active().textContent()).includes("private+shop@"));
 await active().locator('a[href^="com-ins-005"]').tap();await page.waitForURL(/com-ins-005/);
 assert.equal(await active().locator(".registration-progress strong").innerText(),"100 %");
 await page.goto(root+"com-pub-002.html#fr-MER-PUB-002");
 const pub=()=>active().locator(".choice-step");
 await pub().locator(".continue").tap();
 await pub().getByText("Confirmez l’adresse e-mail de votre compte avant de publier.").waitFor();
 await capture("03-publication-blocked-fr");
 await active().locator('.publication-options input[value="sponsored"]').check();
 await pub().locator(".continue").tap();
 const sponsor=active().locator(".sponsored-setup");
 await sponsor.getByRole("button",{name:"Simuler la publication sponsorisée"}).tap();
 await sponsor.getByText("Confirmez l’adresse e-mail de votre compte avant de publier.").waitFor();
 await sponsor.getByRole("button",{name:"Voir l’e-mail simulé"}).tap();
 await capture("04-confirmation-email-fr");
 await sponsor.getByRole("button",{name:"Confirmer mon adresse e-mail"}).tap();
 await sponsor.getByRole("button",{name:"Simuler la publication sponsorisée"}).tap();
 await sponsor.getByText("Publication sponsorisée simulée.").waitFor();
 await sponsor.locator("button.back-choice").tap();
 await pub().locator('.publication-options input[value="free"]').check();
 await pub().locator(".continue").tap();
 await active().locator(".free-confirmation").waitFor();
 const checks=await page.evaluate(()=>{
  const m=merchantEmailReview, start=Date.now()-25*3600000;
  m.account("old@example.test","email",false,start);
  const old=m.read().account.token;
  const expired=m.status("account");
  const rejected=!m.confirm("account",old);
  const resent=m.resend("account");
  const replaced=m.read().account.token!==old;
  const throttled=!m.resend("account");
  const token=m.read().account.token;
  const used=m.confirm("account",token);
  const oneUse=!m.confirm("account",token);
  const same=m.publicVisible("old@EXAMPLE.TEST");
  const different=!m.publicVisible("public@example.test");
  m.publicAddress("public@example.test");
  const publicConfirmed=m.confirm("public",m.read().public.token);
  m.account("new@example.test","email");
  const changed=m.status("account");
  m.account("private@privaterelay.appleid.com","apple",true);
  const provider=m.canPublish();
  m.account("facebook@example.test","facebook",false);
  return {expired,rejected,resent,replaced,throttled,used,oneUse,same,different,publicConfirmed,changed,provider,fallback:m.status("account")};
 });
 assert.deepEqual(checks,{expired:"expired",rejected:true,resent:true,replaced:true,throttled:true,used:true,oneUse:true,
  same:true,different:true,publicConfirmed:true,changed:"pending",provider:true,fallback:"pending"});
 assert.deepEqual(errors,[]);
 console.log("Phone, auth, progression, expiry, resend, provider proof, privacy and both publication gates passed");
 for(const width of [360,375,390,414,430]){
  for(const lang of ["fr","nl","en"]){
   const mobile=await browser.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true});
   await mobile.goto(step(3,lang,"?demo=1"),{waitUntil:"domcontentloaded"});
   const view=mobile.locator(".screen:visible");
   await view.locator(".merchant-phone .merchant-country-toggle").tap();
   await view.locator(".merchant-country-options button").first().waitFor();
   assert(await view.locator(".merchant-country-options button").count()>150);
   assert(await view.evaluate(e=>document.documentElement.scrollWidth<=innerWidth&&e.querySelector(".phone").scrollWidth<=e.querySelector(".phone").clientWidth&&
    e.querySelector(".head + .registration-progress")&&e.querySelectorAll('[aria-label="Retour"],[aria-label="Terug"],[aria-label="Back"]').length===1));
   await mobile.close();
  }
  console.log("Mobile",width,"FR/NL/EN passed");
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
