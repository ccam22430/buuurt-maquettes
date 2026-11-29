"use strict";
const { chromium }=require("playwright");
const assert=require("node:assert/strict");
const {mkdirSync}=require("node:fs");
const {join}=require("node:path");
const root=process.argv[2] || "http://127.0.0.1:3847/revue/";
const captures=process.argv[3] || "/tmp/buuurt-introduction";
mkdirSync(captures,{recursive:true});
const url=(page,lang="fr")=>root+`com-ins-00${page}.html?demo=1${page===3?"&edit=personal":""}#${lang}-MER-REG-00${page}`;
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BUUURT_CHROMIUM || "/usr/bin/chromium",args:["--no-sandbox"]});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await page.route("**/*",r=>r.request().url().startsWith(root)?r.continue():r.abort());
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    const visible=()=>page.locator(".screen:visible");
    const editor=()=>visible().locator(".merchant-introduction-editor");
    const card=()=>page.locator(".merchant-introduction-card:visible");
    const publicUrl=lang=>root+"hab-fiche-001.html?registration-preview=demo&lang="+lang;
    await page.goto(url(3));
    const image=Buffer.from(await page.evaluate(()=>{
      const canvas=document.createElement("canvas");
      canvas.width=160;canvas.height=160;
      const c=canvas.getContext("2d");
      c.fillStyle="#f3d9c4";c.fillRect(0,0,160,160);
      c.fillStyle="#7a2045";c.beginPath();c.ellipse(80,152,59,47,0,0,Math.PI*2);c.fill();
      c.fillStyle="#352723";c.beginPath();c.ellipse(80,72,38,50,0,0,Math.PI*2);c.fill();
      c.fillStyle="#bd805f";c.beginPath();c.ellipse(80,78,25,34,0,0,Math.PI*2);c.fill();
      c.fillStyle="#352723";c.fillRect(67,75,4,4);c.fillRect(89,75,4,4);
      return canvas.toDataURL().split(",")[1];
    }),"base64");
    const upload=(buffer=image)=>editor().locator('input[type="file"]').setInputFiles({name:"portrait.png",mimeType:"image/png",buffer});
    const nameField=()=>editor().locator('input[type="text"]');
    const bioField=()=>editor().locator("textarea");
    const save=()=>editor().getByRole("button",{name:"Enregistrer la présentation"});
    async function shot(target,file) {
      await page.evaluate(()=>document.fonts.ready);
      if (target) await target.evaluate(el=>el.scrollIntoView({block:"center"}));
      await page.screenshot({path:join(captures,file+".png")});
    }
    async function verify(name,photo,bio) {
      const published=card();
      if (name || photo || bio) await published.waitFor();
      assert.equal(await published.count(),name||photo||bio?1:0);
      if (!name && !photo && !bio) {
        assert.equal(await page.locator(".merchant-introduction-card h3").count(),0);
        return;
      }
      assert.equal(await published.locator(".merchant-introduction-name").count(),Number(name));
      assert.equal(await published.locator(".merchant-portrait").count(),Number(photo));
      assert.equal(await published.locator(".merchant-introduction-bio").count(),Number(bio));
      if (name) assert.equal(await published.locator(".merchant-introduction-name").textContent(),"Sanne");
      if (bio) assert.match(await published.locator(".merchant-introduction-bio").textContent(),/^Depuis/);
      if (photo) await published.locator("img").evaluate(img=>img.decode());
      assert(!(await published.textContent()).includes("private@example.test"));
    }
    await shot(editor(),"01-formulaire-vide");
    await page.evaluate(async base64=>{
      const original=Uint8Array.from(atob(base64),char=>char.charCodeAt(0));
      const image=new Blob([original],{type:"image/png"});
      await merchantMedia.set("logo",image);
      await merchantMedia.set("cover",image);
      sessionStorage.setItem("buuurt-registration-presentation",JSON.stringify({privateEmail:"private@example.test"}));
    },image.toString("base64"));

    for(const [name,photo,bio] of [[true,true,true],[true,true,false],[true,false,false],[false,true,true],[false,true,false],[false,false,true],[true,false,true],[false,false,false]]) {
      if (!page.url().includes("com-ins-003")) await page.goto(url(3));
      await nameField().fill(name?"Sanne":"   ");
      await bioField().fill(bio?"Depuis dix ans, je partage ma passion pour la mode vintage avec le quartier.":"   ");
      if (photo) {
        await upload();
        await editor().getByText("Remplacer la photo",{exact:true}).waitFor();
      } else if (await editor().getByText("Supprimer la photo",{exact:true}).isVisible()) {
        await editor().getByText("Supprimer la photo",{exact:true}).tap();
        await editor().getByText("Ajouter une photo",{exact:true}).waitFor();
      }
      if (name && photo && bio) {
        const small=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aEioAAAAASUVORK5CYII=","base64");
        await upload(small);
        await page.waitForFunction(async size=>(await merchantMedia.get("portrait"))?.size===size,small.length);
        await upload();
        await page.waitForFunction(async size=>(await merchantMedia.get("portrait"))?.size===size,image.length);
        await shot(editor(),"02-formulaire-complet");
      }
      await save().tap();
      await page.waitForURL(/com-ins-004/);
      await verify(name,photo,bio);
      if (name && photo && bio) {
        await shot(card(),"03-apercu-complet");
        const [logo,cover,portrait]=await page.evaluate(async()=>Promise.all(["logo","cover","portrait"].map(async kind=>(await merchantMedia.get(kind)).size)));
        assert.equal(logo,image.length);
        assert.equal(cover,image.length);
        assert.equal(portrait,image.length);
        await card().getByRole("link",{name:"Modifier la présentation personnelle"}).tap();
        await page.waitForURL(/com-ins-003.*edit=personal/);
        assert.equal(await nameField().inputValue(),"Sanne");
        await visible().locator(".screen-language a[lang=en]").tap();
        await page.waitForURL(/#en-MER-REG-003/);
        assert.equal(await nameField().inputValue(),"Sanne");
        await page.reload();
        await editor().getByText("Replace the photo",{exact:true}).waitFor();
        await visible().locator(".screen-language a[lang=fr]").tap();
        await save().tap();
        await page.waitForURL(/com-ins-004/);
      }
      await visible().getByRole("link",{name:"Voir la fiche publique",exact:true}).tap();
      await page.waitForURL(/hab-fiche-001/);
      await verify(name,photo,bio);
      if (name && photo && bio) await shot(card(),"04-fiche-complete");
      if (name && !photo && bio) await shot(card(),"05-fiche-partielle");
      if (!name && !photo && !bio) await shot(null,"06-fiche-sans-presentation");
    }
    await page.goto(url(3));
    await nameField().fill("Sanne");
    await bioField().fill("Depuis dix ans.");
    await upload();
    await editor().getByText("Remplacer la photo",{exact:true}).waitFor();
    await save().tap();
    await page.waitForURL(/com-ins-004/);
    await page.goto(root+"hab-fiche-001.html?lang=fr");
    assert.equal(await page.locator(".merchant-introduction-card").count(),0);
    assert.deepEqual(errors,[]);
    for(const width of [360,375,390,414,430,1280]) {
      await page.setViewportSize({width,height:844});
      for(const lang of ["fr","nl","en"]) {
        await page.goto(url(3,lang));
        assert(await editor().evaluate(el=>el.scrollWidth<=el.clientWidth &&
          el.closest(".phone").scrollWidth<=el.closest(".phone").clientWidth &&
          document.documentElement.scrollWidth<=innerWidth &&
          el.closest(".screen").querySelectorAll('.buuurt-ins-back,.reg-back,[aria-label="Retour"],[aria-label="Terug"],[aria-label="Back"]').length===1 &&
          el.closest(".screen").querySelector(".head + .registration-progress")));
        await page.goto(publicUrl(lang));
        await card().waitFor();
        assert(await card().evaluate(el=>el.scrollWidth<=el.clientWidth && document.documentElement.scrollWidth<=innerWidth));
      }
      console.log("Layout editor and public profile passed",width,"FR/NL/EN");
    }
    console.log("All eight optional combinations, editing, language, reload, privacy and media isolation passed.");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
