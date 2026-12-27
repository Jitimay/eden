import type { Photo } from './content';

type DestinationPhoto = Photo & {title:string;artist:string;source:string;license:string;licenseUrl:string};

export const burundiPhotos: Record<string,DestinationPhoto> = {
  karera:{src:'/destinations/karera.webp',fr:'Chutes de Karera au Burundi',en:'Karera Falls in Burundi',title:'La chute de Karera',artist:'Danlie',source:'https://commons.wikimedia.org/wiki/File:La_chute_de_Karera.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  gitega:{src:'/destinations/burundi-gitega.webp',fr:'Vue panoramique de Gitega au Burundi',en:'Panoramic view of Gitega, Burundi',title:'Burundi.Gitega 36',artist:'Edouard mhg',source:'https://commons.wikimedia.org/wiki/File:Burundi.Gitega_36.jpg',license:'CC0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'},
  rusizi:{src:'/destinations/burundi-rusizi.webp',fr:'Hippopotames dans la réserve de la Rusizi au Burundi',en:'Hippopotamuses in the Rusizi reserve, Burundi',title:'Rusizi NP hippopotamus',artist:'Dave Proffer',source:'https://commons.wikimedia.org/wiki/File:Rusizi_NP_hippopotamus.jpg',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'},
  gishora:{src:'/destinations/burundi-gishora.webp',fr:'Tambourinaires royaux du Burundi',en:'Royal drummers of Burundi',title:'Les tambourinaires royaux du Burundi interprétant le patrimoine immatériel de la tradition Karyenda',artist:'KUBWIMANA Bienvenu',source:'https://commons.wikimedia.org/wiki/File:Les_tambourinaires_royaux_du_Burundi_interpr%C3%A9tant_le_patrimoine_immat%C3%A9riel_de_la_tradition_Karyenda.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  kibira:{src:'/destinations/burundi-kibira.webp',fr:'Chute de Nyabihondo dans le parc national de la Kibira au Burundi',en:'Nyabihondo waterfall in Kibira National Park, Burundi',title:'La chute sacrée de Nyabihondo et la forêt naturelle de kibira',artist:'NZISABIRA Léopold',source:'https://commons.wikimedia.org/wiki/File:La_chute_sacr%C3%A9e_de_Nyabihondo_et_la_for%C3%AAt_naturelle_de_kibira.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  ruvubu:{src:'/destinations/burundi-ruvubu.webp',fr:'Savane du parc national de la Ruvubu au Burundi',en:'Savanna in Ruvubu National Park, Burundi',title:'Parc national de la RUVUBU',artist:'Regis Mugenzi',source:'https://commons.wikimedia.org/wiki/File:Parc_national_de_la_RUVUBU.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  tanganyika:{src:'/destinations/burundi-tanganyika.webp',fr:'Lac Tanganyika à Kizuka, près de Rumonge au Burundi',en:'Lake Tanganyika at Kizuka, near Rumonge, Burundi',title:'Les eaux bleues du lac Tanganyika',artist:'Ntahonsigaye',source:'https://commons.wikimedia.org/wiki/File:Les_eaux_bleues_du_lac_Tanganyika.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
  teza:{src:'/destinations/burundi-teza.webp',fr:'Plantations de thé de Teza au Burundi',en:'Tea plantations in Teza, Burundi',title:'DSC00013 (48712979153)',artist:'Thomas Woodtli',source:'https://commons.wikimedia.org/wiki/File:DSC00013_(48712979153).jpg',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/'},
  rwihinda:{src:'/destinations/burundi-rwihinda.webp',fr:'Coucher de soleil sur le lac Rwihinda au Burundi',en:'Sunset over Lake Rwihinda, Burundi',title:'Au coucher du soleil au lac Rwihinda',artist:'NIHEREWENIMANA Richard',source:'https://commons.wikimedia.org/wiki/File:Au_coucher_du_soleil_au_lac_Rwihinda.jpg',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
};

export function burundiPhoto(slug?:string | null):Photo | undefined {
  if (!slug || !Object.hasOwn(burundiPhotos,slug)) return undefined;
  const {src,fr,en}=burundiPhotos[slug];
  return {src,fr,en};
}

export function resolveDestinationPhotos(slug:string,photos:Photo[]):Photo[] {
  const replacement=burundiPhoto(slug);
  if (!replacement) return photos;
  return photos.map(photo=>photo.demo && photo.src==='/destinations/'+slug+'.webp' ? replacement : photo);
}
