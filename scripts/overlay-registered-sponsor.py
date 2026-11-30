"""Wire a confirmed onboarding snapshot into the isolated sponsor review copy."""
from pathlib import Path
import sys

root = Path(sys.argv[1])


def replace(file, old, new):
    path = root / file
    source = path.read_text()
    if old not in source:
        raise ValueError(f"Unexpected sponsor baseline in {file}: {old}")
    path.write_text(source.replace(old, new))


replace("com-pub-spon-003.html", '<script src="com-pub-spon-bike-model.js',
        '<script src="merchant-activity-catalog.js"></script>'
        '<script src="merchant-registration-location.js"></script>'
        '<script src="merchant-confirmed-profile.js"></script>'
        '<script src="merchant-sponsored-profile.js"></script>'
        '<script src="com-pub-spon-bike-model.js')
replace("com-pub-spon-bike.js", '  bikeData = await loadBikeData();', '''  const registered = registeredSponsorProfile.data;
  if (registeredSponsorProfile.requested && !registered) {
    bikeFailure(registeredSponsorProfile.words(bikeLanguage.value).missing);
    bikeElement("continue").disabled = true;
    return;
  }
  bikeData = await loadBikeData();
  if (registered) bikeData.times.profiles[registered.fixture] = registered.profile;''')
replace("com-pub-spon-bike.js", 'const request = bikeLocked?.fixture || bikeUrl.searchParams.get("fixture");',
        'const request = registered?.fixture || bikeLocked?.fixture || bikeUrl.searchParams.get("fixture");')
replace("com-pub-spon-bike.js", 'note.textContent = bikeFixtureNames()[bikeFixture];',
        '''const registered = registeredSponsorProfile.data;
  note.textContent = registered ? registered.name + " · " + registered.address + " · " +
    registeredSponsorProfile.words(bikeLanguage.value).inventory : bikeFixtureNames()[bikeFixture];
  if (registered) bikeElement("extension-requests").hidden = true;''')
replace("com-pub-spon-bike.js", 'bikeElement("continue").disabled = !count || Boolean(bikeLocked);',
        'bikeElement("continue").disabled = !count || Boolean(bikeLocked) || registeredSponsorProfile.requested;')
replace("com-pub-spon-bike.js", 'if (bikeLocked || !selected || !extraBikeTerritories().length || !persistBikeDraft()) return;',
        'if (registeredSponsorProfile.requested || bikeLocked || !selected || !extraBikeTerritories().length || !persistBikeDraft()) return;')
replace("com-pub-spon-bike.js", '  if (portion !== "other" && bands[id] !== "other") return;',
        '  if (registeredSponsorProfile.requested || (portion !== "other" && bands[id] !== "other")) return;')
replace("buuurt-extension-store.js", '  const shop = extensionShops[fixture];',
        '''  const registered = globalThis.registeredSponsorProfile?.data;
  if (registered?.fixture === fixture) return {shop:fixture,merchant:fixture,
    name:registered.name,address:registered.address,category:registered.category,fixture,role:"merchant"};
  const shop = extensionShops[fixture];''')
replace("com-pub-spon-003.html", 'com-pub-spon-bike.js?v=', 'com-pub-spon-bike.js?v=registered-1-')
replace("com-pub-spon-003.html", 'buuurt-extension-store.js?v=', 'buuurt-extension-store.js?v=registered-1-')

replace("com-pub-spon-003.html", 'const u=new URL("com-pub-002.html",location.href);const current=new URL(location.href);',
        'const current=new URL(location.href);const registered=current.searchParams.get("registered");'
        'const u=new URL(registered?"creer-offre-preview.html":"com-pub-002.html",location.href);'
        'if(registered){u.searchParams.set("registered",registered);u.searchParams.set("resume","1");}')
