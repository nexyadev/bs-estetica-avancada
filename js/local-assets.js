const assetRoot = location.pathname.includes("/especialistas/") ? "../assets/images/" : "./assets/images/";
const localAssets = { brows: `${assetRoot}brows.jpg`, face: `${assetRoot}face.jpg`, lashes: `${assetRoot}lashes.jpg`, beauty: `${assetRoot}beauty.jpg` };
if (typeof imageBank !== "undefined") Object.assign(imageBank, localAssets);
if (window.specialistsData) Object.values(window.specialistsData).forEach(specialist => { if (specialist.portrait) specialist.portrait = localAssets.beauty; specialist.services.forEach(service => { service[4] = service[0] === "Cílios" ? localAssets.lashes : service[0] === "Sobrancelhas" ? localAssets.brows : service[0] === "Combos" ? localAssets.face : service[0] === "Laser" ? localAssets.beauty : localAssets.face; }); });
