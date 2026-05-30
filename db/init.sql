CREATE TABLE images (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100),
    description TEXT,
    image_url TEXT NOT NULL
);

INSERT INTO images (title,description, image_url) VALUES
('Sarajevo',
'Sarajevo je glavni i najveći grad Bosne i Hercegovine i njen najveći urbani, kulturni, ekonomski i prometni centar, glavni grad Federacije Bosne i Hercegovine i sjedište istoimenog kantona. U Sarajevu živi oko 275.000 stanovnika, a zbog svoje duge i bogate istorije, Sarajevo se često popularno naziva “Jerusalim Evrope“ i „Jerusalim Balkana“. Kroz Sarajevo protiče rijeka Miljacka, dužinom od 35,9 kilometara.',
 'https://wallpapercat.com/w/full/0/c/c/1973436-1920x1080-desktop-1080p-sarajevo-background-photo.jpg'),
('Mostar',
'Mostar je grad u Bosni i Hercegovini, smješten na obalama rijeke Neretve,  predstavlja kulturno sjedište i najveći grad Hercegovine. Mostar se ubraja u jedan od najljepših gradova u Bosni i Hercegovini, a ime je dobio po čuvarima mostova na obalama rijeke Neretve. Neretvu premošćuje Stari most koji se zajedno sa Starim Gradom od 2005. godine nalazi na popisu zaštićene kulturne baštine UNESCO-a. Populacija u Mostaru iznosi 113.000 stanovnika.'
,'https://wallpaperaccess.com/full/347798.jpg'),
('Tuzla',
'Tuzla je grad koji se nalazi u sjeveroistočnom dijelu Bosne i Hercegovine, na obroncima planine Majevice, na prosječnoj nadmorskoj visini od 239 metara. Tuzlanski kanton je kanton sa najvećom populacijom u cijeloj Bosni i Hercegovini, koji broji preko 450.000 stanovnika.'
,'https://cdn.pixabay.com/photo/2017/03/13/20/53/tuzla-2141144_1280.jpg'),
('Bihać',
'Bihać je smješten u sjeverozapadnom dijelu Bosne i Hercegovine, te predstavlja sjedište Unsko-sanskog kantona. Bihać je poznat po prirodnim ljepotama koje ga okružuju, kao i po obilju kulturno istorijskih spomenika koji pričaju istoriju ovog grada. Prema popisu iz 2013, grad je brojao 56.261 stanovnika, a naseljeno mjesto 39.690 stanovnika.'
,'https://c4.wallpaperflare.com/wallpaper/192/53/262/sunrise-canyon-on-the-una-river-national-park-bihac-bosna-and-hercegovina-landscape-photography-wallpaper-for-desktop-3840%C3%972400-wallpaper-preview.jpg'),
('Neum',
'Neum je opština na krajnjem jugu Bosne i Hercegovine i predstavlja jedini izlaz na Jadransko more. Zahvaljujući dugim i toplim ljetima, kratkom i blagom zimom, Neum se smatra jednim od primorskih gradova koji ima najveći broj sunčanih dana u godini.'
,'https://c4.wallpaperflare.com/wallpaper/72/362/389/sea-trees-mountains-palm-trees-wallpaper-preview.jpg'),
('Banja Luka',
'Banja Luka, smještena na ušću rijeka Vrbas i Vrbanje, nudi spoj prirodnih ljepota i kulturne baštine. Kao "grad zelenila", s odličnom prometnom povezanošću, idealna je za poslovne evente i posjetitelje.'
,'https://wallup.net/wp-content/uploads/2019/09/892020-bosnia-and-herzegovina-houses-scenery-rivers-night-street-lights-banja-luka-cities.jpg');
