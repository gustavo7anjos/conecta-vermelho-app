// Acervo editorial: exibir crédito, licença e link original junto de cada imagem.
export const memoriaImagens = [
 {id:"larry-kramer",arquivo:"Larry Kramer headshot by David Shankbone.jpg",legenda:"Larry Kramer em Nova York, abril de 2007.",credito:"David Shankbone; edição original de Daniel Case",licenca:"CC BY-SA 3.0",licencaUrl:"https://creativecommons.org/licenses/by-sa/3.0/"},
 {id:"mobilizacao-brasil",arquivo:"Manifestations of the international day against AIDS in Brasilia.JPG",legenda:"Manifestação pelo Dia Mundial de Luta contra a AIDS em Brasília.",credito:"Agência Brasil",licenca:"CC BY 3.0 BR",licencaUrl:"https://creativecommons.org/licenses/by/3.0/br/"},
 {id:"memorial",arquivo:"Aids Quilt.jpg",legenda:"AIDS Memorial Quilt diante do Monumento a Washington.",credito:"National Institutes of Health",licenca:"Domínio público nos Estados Unidos",licencaUrl:"https://creativecommons.org/publicdomain/mark/1.0/"},
].map(item=>({...item,src:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(item.arquivo)+"?width=960",fonte:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(item.arquivo)}));
// Candidatos não liberados para exibição até confirmação de autoria, conteúdo e licença.
export const memoriaImagensPendentes = [
 "Betinho_header.jpg",
 "Cazuza_ao_vivo.jpg",
 "ACT_UP_Demonstration_in_front_of_Building_1_(14356036431).jpg",
 "Princess_Diana_visits_London_Lighthouse_20_July_1992.jpg",
];
