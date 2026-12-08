const grupos=[
 ['A',[[ 'mx','México'],[ 'za','África do Sul'],[ 'kr','Coreia do Sul'],[ 'cz','Rep. Tcheca']]],
 ['B',[[ 'ca','Canadá'],[ 'ba','Bósnia e Herzegovina'],[ 'qa','Catar'],[ 'ch','Suíça']]],
 ['C',[[ 'br','Brasil'],[ 'ma','Marrocos'],[ 'ht','Haiti'],[ 'gb-sct','Escócia']]],
 ['D',[[ 'us','Estados Unidos'],[ 'py','Paraguai'],[ 'au','Austrália'],[ 'tr','Turquia']]],
 ['E',[[ 'de','Alemanha'],[ 'cw','Curaçao'],[ 'ci','Costa do Marfim'],[ 'ec','Equador']]],
 ['F',[[ 'nl','Países Baixos'],[ 'jp','Japão'],[ 'se','Suécia'],[ 'tn','Tunísia']]],
 ['G',[[ 'be','Bélgica'],[ 'eg','Egito'],[ 'ir','Irã'],[ 'nz','Nova Zelândia']]],
 ['H',[[ 'es','Espanha'],[ 'cv','Cabo Verde'],[ 'sa','Arábia Saudita'],[ 'uy','Uruguai']]],
 ['I',[[ 'fr','França'],[ 'sn','Senegal'],[ 'iq','Iraque'],[ 'no','Noruega']]],
 ['J',[[ 'ar','Argentina'],[ 'dz','Argélia'],[ 'at','Áustria'],[ 'jo','Jordânia']]],
 ['K',[[ 'pt','Portugal'],[ 'cd','RD Congo'],[ 'uz','Uzbequistão'],[ 'co','Colômbia']]],
 ['L',[[ 'gb-eng','Inglaterra'],[ 'hr','Croácia'],[ 'gh','Gana'],[ 'pa','Panamá']]]
];

const jogos=[
 ["11","JUN","16h","mx","México","za","África do Sul","Estadio Azteca","Grupo A"],
 ["11","JUN","23h","kr","Coreia do Sul","cz","Rep. Tcheca","Estadio Akron","Grupo A"],
 ["12","JUN","16h","ca","Canadá","ba","Bósnia e Herzegovina","BMO Field","Grupo B"],
 ["12","JUN","22h","us","Estados Unidos","py","Paraguai","SoFi Stadium","Grupo D"],
 ["13","JUN","16h","qa","Catar","ch","Suíça","Levi's Stadium","Grupo B"],
 ["13","JUN","19h","br","Brasil","ma","Marrocos","MetLife Stadium","Grupo C"],
 ["13","JUN","22h","ht","Haiti","gb-sct","Escócia","Gillette Stadium","Grupo C"],
 ["13","JUN","22h","au","Austrália","tr","Turquia","BC Place","Grupo D"],
 ["14","JUN","14h","de","Alemanha","cw","Curaçao","NRG Stadium","Grupo E"],
 ["14","JUN","17h","nl","Países Baixos","jp","Japão","AT&T Stadium","Grupo F"],
 ["14","JUN","20h","ci","Costa do Marfim","ec","Equador","Lincoln Financial Field","Grupo E"],
 ["14","JUN","23h","se","Suécia","tn","Tunísia","Estadio BBVA","Grupo F"],
 ["15","JUN","13h","es","Espanha","cv","Cabo Verde","Mercedes-Benz Stadium","Grupo H"],
 ["15","JUN","16h","be","Bélgica","eg","Egito","BC Place","Grupo G"],
 ["15","JUN","19h","sa","Arábia Saudita","uy","Uruguai","Hard Rock Stadium","Grupo H"],
 ["15","JUN","22h","ir","Irã","nz","Nova Zelândia","SoFi Stadium","Grupo G"],
 ["16","JUN","16h","fr","França","sn","Senegal","MetLife Stadium","Grupo I"],
 ["16","JUN","19h","iq","Iraque","no","Noruega","Gillette Stadium","Grupo I"],
 ["16","JUN","22h","ar","Argentina","dz","Argélia","Arrowhead Stadium","Grupo J"],
 ["17","JUN","01h","at","Áustria","jo","Jordânia","Levi's Stadium","Grupo J"],
 ["17","JUN","14h","pt","Portugal","cd","RD Congo","NRG Stadium","Grupo K"],
 ["17","JUN","17h","gb-eng","Inglaterra","hr","Croácia","AT&T Stadium","Grupo L"],
 ["17","JUN","20h","gh","Gana","pa","Panamá","BMO Field","Grupo L"],
 ["17","JUN","23h","uz","Uzbequistão","co","Colômbia","Estadio Azteca","Grupo K"],
 ["18","JUN","13h","cz","Rep. Tcheca","za","África do Sul","Mercedes-Benz Stadium","Grupo A"],
 ["18","JUN","16h","ch","Suíça","ba","Bósnia e Herzegovina","SoFi Stadium","Grupo B"],
 ["18","JUN","19h","ca","Canadá","qa","Catar","BC Place","Grupo B"],
 ["18","JUN","22h","mx","México","kr","Coreia do Sul","Estadio Akron","Grupo A"],
 ["19","JUN","19h","gb-sct","Escócia","ma","Marrocos","Gillette Stadium","Grupo C"],
 ["19","JUN","16h","us","Estados Unidos","au","Austrália","Lumen Field","Grupo D"],
 ["19","JUN","21h30","br","Brasil","ht","Haiti","Lincoln Financial Field","Grupo C"],
 ["20","JUN","01h","tr","Turquia","py","Paraguai","Levi's Stadium","Grupo D"],
 ["20","JUN","14h","nl","Países Baixos","se","Suécia","NRG Stadium","Grupo F"],
 ["20","JUN","17h","de","Alemanha","ci","Costa do Marfim","BMO Field","Grupo E"],
 ["20","JUN","21h","ec","Equador","cw","Curaçao","Arrowhead Stadium","Grupo E"],
 ["21","JUN","01h","tn","Tunísia","jp","Japão","Estadio BBVA","Grupo F"],
 ["21","JUN","13h","es","Espanha","sa","Arábia Saudita","Mercedes-Benz Stadium","Grupo H"],
 ["21","JUN","16h","be","Bélgica","ir","Irã","SoFi Stadium","Grupo G"],
 ["21","JUN","19h","uy","Uruguai","cv","Cabo Verde","Hard Rock Stadium","Grupo H"],
 ["21","JUN","22h","nz","Nova Zelândia","eg","Egito","BC Place","Grupo G"],
 ["22","JUN","14h","ar","Argentina","at","Áustria","AT&T Stadium","Grupo J"],
 ["22","JUN","18h","fr","França","iq","Iraque","Lincoln Financial Field","Grupo I"],
 ["22","JUN","21h","no","Noruega","sn","Senegal","MetLife Stadium","Grupo I"],
 ["23","JUN","00h","jo","Jordânia","dz","Argélia","Levi's Stadium","Grupo J"],
 ["23","JUN","14h","pt","Portugal","uz","Uzbequistão","NRG Stadium","Grupo K"],
 ["23","JUN","17h","gb-eng","Inglaterra","gh","Gana","Gillette Stadium","Grupo L"],
 ["23","JUN","20h","pa","Panamá","hr","Croácia","BMO Field","Grupo L"],
 ["23","JUN","23h","co","Colômbia","cd","RD Congo","Estadio Akron","Grupo K"],
 ["24","JUN","16h","ch","Suíça","ca","Canadá","BC Place","Grupo B"],
 ["24","JUN","16h","ba","Bósnia e Herzegovina","qa","Catar","Lumen Field","Grupo B"],
 ["24","JUN","19h","gb-sct","Escócia","br","Brasil","Hard Rock Stadium","Grupo C"],
 ["24","JUN","19h","ma","Marrocos","ht","Haiti","Mercedes-Benz Stadium","Grupo C"],
 ["24","JUN","22h","cz","Rep. Tcheca","mx","México","Estadio Azteca","Grupo A"],
 ["24","JUN","22h","za","África do Sul","kr","Coreia do Sul","Estadio BBVA","Grupo A"],
 ["25","JUN","17h","ec","Equador","de","Alemanha","MetLife Stadium","Grupo E"],
 ["25","JUN","17h","cw","Curaçao","ci","Costa do Marfim","Lincoln Financial Field","Grupo E"],
 ["25","JUN","20h","jp","Japão","se","Suécia","AT&T Stadium","Grupo F"],
 ["25","JUN","20h","tn","Tunísia","nl","Países Baixos","Arrowhead Stadium","Grupo F"],
 ["25","JUN","23h","tr","Turquia","us","Estados Unidos","SoFi Stadium","Grupo D"],
 ["25","JUN","23h","py","Paraguai","au","Austrália","Levi's Stadium","Grupo D"],
 ["26","JUN","16h","no","Noruega","fr","França","Gillette Stadium","Grupo I"],
 ["26","JUN","16h","sn","Senegal","iq","Iraque","BMO Field","Grupo I"],
 ["26","JUN","21h","cv","Cabo Verde","sa","Arábia Saudita","NRG Stadium","Grupo H"],
 ["26","JUN","21h","uy","Uruguai","es","Espanha","Estadio Akron","Grupo H"],
 ["27","JUN","00h","eg","Egito","ir","Irã","Lumen Field","Grupo G"],
 ["27","JUN","00h","nz","Nova Zelândia","be","Bélgica","BC Place","Grupo G"],
 ["27","JUN","18h","pa","Panamá","gb-eng","Inglaterra","MetLife Stadium","Grupo L"],
 ["27","JUN","18h","hr","Croácia","gh","Gana","Lincoln Financial Field","Grupo L"],
 ["27","JUN","20h30","co","Colômbia","pt","Portugal","Hard Rock Stadium","Grupo K"],
 ["27","JUN","20h30","cd","RD Congo","uz","Uzbequistão","Mercedes-Benz Stadium","Grupo K"],
 ["27","JUN","23h","dz","Argélia","at","Áustria","Arrowhead Stadium","Grupo J"],
 ["27","JUN","23h","jo","Jordânia","ar","Argentina","AT&T Stadium","Grupo J"]
];

const estadios=[
 ['MetLife Stadium','East Rutherford, Nova Jersey','82.500','8 jogos','FINAL',''],
 ['AT&T Stadium','Arlington, Texas','80.000','9 jogos','MAIS JOGOS',''],
 ['SoFi Stadium','Los Angeles, Califórnia','70.240','8 jogos','TECNOLOGIA',''],
 ['Mercedes-Benz Stadium','Atlanta, Geórgia','71.000','6 jogos','SEMIFINAL',''],
 ['Hard Rock Stadium','Miami, Flórida','65.000','7 jogos','3º LUGAR',''],
 ['Arrowhead Stadium','Kansas City, Missouri','76.416','5 jogos','MAIS BARULHENTO',''],
 ['NRG Stadium','Houston, Texas','72.220','5 jogos','TETO RETRÁTIL',''],
 ['Gillette Stadium','Foxborough, Massachusetts','65.878','5 jogos','BOSTON',''],
 ["Levi's Stadium",'Santa Clara, Califórnia','68.500','5 jogos','VALE DO SILÍCIO',''],
 ['Lincoln Financial Field','Filadélfia, Pensilvânia','67.594','5 jogos','FILADÉLFIA',''],
 ['Lumen Field','Seattle, Washington','72.000','4 jogos','SEATTLE',''],
 ['Estadio Azteca','Cidade do México','83.000','5 jogos','ABERTURA',''],
 ['Estadio Akron','Guadalajara, México','45.000','4 jogos','GUADALAJARA',''],
 ['Estadio BBVA','Monterrey, México','53.000','4 jogos','MONTERREY',''],
 ['BMO Field','Toronto, Canadá','45.000','6 jogos','TORONTO',''],
 ['BC Place','Vancouver, Canadá','54.500','8 jogos','VANCOUVER','']
];

const convocadosOficiais={"África do Sul": {"Goleiros": ["Ronwen Williams", "Ricardo Goss", "Sipho Chaine"], "Defensores": ["Khuliso Mudau", "Nkosinathi Sibisi", "Ime Okon", "Khulumani Ndamane", "Aubrey Modiba", "Samukelo Kabini", "Thabang Matuludi", "Olwethu Makhanya", "Kamogelo Sebelebele", "Bradley Cross", "Mbekezeli Mbokazi"], "Meias/Atacantes": ["Teboho Mokoena", "Thalente Mbatha", "Sphephelo Sithole", "Jayden Adams", "Oswin Appollis", "Iqraam Rayners", "Tshepang Moremi", "Relebohile Mofokeng", "Evidence Makgopa", "Themba Zwane", "Lyle Foster", "Thapelo Maseko"]}, "Alemanha": {"Goleiros": ["Oliver Baumann", "Manuel Neuer", "Alexander Nubel"], "Defensores": ["Waldemar Anton", "Nathaniel Brown", "Pascal Gross", "Joshua Kimmich", "Felix Nmecha", "Aleksandar Pavlovic", "David Raum", "Antonio Rudiger", "Nico Schlotterbeck", "Angelo Stiller", "Jonathan Tah", "Malick Thiaw"], "Meias/Atacantes": ["Nadiem Amiri", "Maximilian Beier", "Leon Goretzka", "Kai Havertz", "Lennart Karl", "Jamie Leweling", "Jamal Musiala", "Leroy Sané", "Deniz Undav", "Florian Wirtz", "Nick Woltemade"]}, "Arábia Saudita": {"Goleiros": ["Ahmed Al Kassar", "Mohammed Al Owais", "Nawaf Al Aqidi"], "Defensores": ["Saud Abdulhamid", "Mohammed Abu Al Shamat", "Khalid Al Ghannam", "Moteb Al Harbi", "Abdulelah Al Amri", "Nawaf Boushal", "Hassan Kadesh", "Ali Lajami", "Ali Majrashi", "Hassan Tambakti", "Jehad Thikri"], "Meias/Atacantes": ["Nasser Al Dawsari", "Alaa Al Hajji", "Ziyad Al Johani", "Musab Al Juwayr", "Abdullah Al Khaibari", "Mohammed Kanno", "Sultan Mandash", "Ayman Yahya", "Feras Al Brikan", "Salem Al Dawsari", "Abdullah Al Hamdan", "Saleh Al Shehri"]}, "Argélia": {"Goleiros": ["Luca Zidane", "Oussama Benbot", "Melvin Mastil", "Abdelatif Ramdane"], "Defensores": ["Rafik Belghali", "Samir Chergui", "Rayan Ait-Nouri", "Jaouen Hadjam", "Aissa Mandi", "Ramy Bensebaini", "Zineddine Belaid", "Achref Abada", "Mohamed Amine Tougai"], "Meias/Atacantes": ["Nabil Bentaleb", "Hicham Boudaqui", "Houssem Aouar", "Farès Chaibi", "Ibrahim Maza", "Yacine Titraoui", "Ramiz Zerrouki", "Mohamed Amine Amoura", "Nadhir Benbouali", "Adil Boulbina", "Farès Ghedjemis", "Amine Gouri", "Anis Hadj Moussa", "Riyad Mahrez"]}, "Argentina": {"Goleiros": ["Emiliano Martínez", "Gerónimo Rulli", "Juan Musso"], "Defensores": ["Nahuel Molina", "Gonzalo Montiel", "Cuti Romero", "Otamendi", "Lisandro Martínez", "Marcos Senesi", "Nicolás Tagliafico", "Facundo Medina"], "Meias/Atacantes": ["De Paul", "Enzo Fernández", "Paredes", "Mac Allister", "Valentín Barco", "Lo Celso", "Exequiel Palacios", "Thiago Almada", "Nico Paz", "Lionel Messi", "Nico González", "Giuliano Simeone", "Flaco Lopez", "Julián Álvarez", "Lautaro Martínez"]}, "Austrália": {"Goleiros": ["Patrick Beach", "Paul Izzo", "Maty Ryan"], "Defensores": ["Aziz Behich", "Jordan Bos", "Cameron Burgess", "Alessandro Circati", "Milos Degenek", "Jason Geria", "Lucas Herrington", "Jacob Italiano", "Harry Souttar", "Kai Trewin"], "Meias/Atacantes": ["Cameron Devlin", "Ajdin Hrustic", "Jackson Irvine", "Connor Metcalfe", "Paul Okon-Engstler", "Aiden O'Neill", "Nestory Irankunda", "Mathew Leckie", "Awer Mabil", "Mohamed Toure", "Nishan Velupillay", "Cristian Volpato", "Tete Yengi"]}, "Áustria": {"Goleiros": ["Alexander Schlager", "Florian Wiegele", "Patrick Pentz"], "Defensores": ["David Affengruber", "Kevin Danso", "Stefan Posch", "David Alaba", "Philipp Lienhart", "Phillipp Mwene", "Alexander Prass", "Marco Friedl", "Michael Svoboda"], "Meias/Atacantes": ["Xaver Schlager", "Nicolas Seiwald", "Marcel Sabitzer", "Florian Grillitsch", "Carney Chukwuemeka", "Romano Schmid", "Christoph Baumgartner", "Konrad Laimer", "Patrick Wimmer", "Paul Wanner", "Alessandro Schopf", "Marko Arnautović", "Michael Gregoritsch", "Sasa Kalajdzic"]}, "Bélgica": {"Goleiros": ["Courtois", "Lammens", "Mike Penders"], "Defensores": ["Timothy Castagne", "Zeno Debast", "Koni De Winter", "Brandon Mechele", "Arthur Theate", "Maxim De Cuyper", "Thomas Meunier", "Nathan Ngoy", "Joaquin Seys"], "Meias/Atacantes": ["Kevin De Bruyne", "Amadou Onana", "Nicolas Raskin", "Youri Tielemans", "Hans Vanaken", "Axel Witsel", "Charles De Ketelaere", "Mathias Fernandez-Pardo", "Jeremy Doku", "Romelu Lukaku", "Alexis Saelemaekers", "Leandro Trossard", "Dodi Lukebakio", "Diego Moreira"]}, "Bósnia": {"Goleiros": ["Nikola Vasilj", "Martin Zlomislíc", "Osman Hadzikic"], "Defensores": ["Sead Kolasinac", "Amar Dedic", "Nihad Mujakic", "Nikola Katic", "Tarik Muharemovic", "Stjepan Radeljic"], "Meio-campistas": ["Dennis Hadzikadunic", "Nidal Celik", "Amir Hadziahmetovic", "Ivan Sunjic", "Ivan Basic", "Dzenis Burnic", "Benjamin Tahirovic", "Amar Memic", "Armin Gigovic", "Kerim Alajbegovic", "Esmir Bajraktarevic"], "Atacantes": ["Ermin Mahmic", "Ermedin Demirovic", "Jovo Lukic", "Samed Bazdar", "Haris Tabakovic", "Edin Dzeko"]}, "Brasil": {"Goleiros": ["Alisson", "Ederson", "Weverton"], "Defensores": ["Alex Sandro", "Bremer", "Danilo", "Douglas Santos", "Gabriel Magalhães", "Ibañez", "Léo Pereira", "Marquinhos", "Wesley"], "Meias/Atacantes": ["Bruno Guimarães", "Casemiro", "Danilo Santos", "Fabinho", "Lucas Paquetá", "Endrick", "Gabriel Martinelli", "Igor Thiago", "Luiz Henrique", "Matheus Cunha", "Neymar", "Raphinha", "Rayan", "Vini Jr."]}, "Cabo Verde": {"Goleiros": ["Josimar Dias (Vozinha)", "Márcio da Rosa", "Carlos Santos"], "Defensores": ["Steven Moreira", "Wagner Pina", "Sidny Cabral", "Logan Costa", "Roberto Lopes", "Kelvin Pires", "Iunique Tavares (Stopira)", "Edilson Borges (Diney)"], "Meias/Atacantes": ["Jamiro Monteiro", "Deroy Duarte", "Kevin Pina", "Laros Duarte", "Telmo Arcanjo", "Yannick Semedo", "João Paulo Fernandes", "Garry Rodrigues", "Jovane Cabral", "Ryan Mendes", "Nuno da Costa", "Dailon Livramento", "Gilson Benchimol", "Willy Semedo", "Hélio Varela"]}, "Canadá": {"Goleiros": ["Dayne St. Clair", "Maxim Crépeau", "Owen Goodman"], "Defensores": ["Alistair Johnston", "Derek Cornelius", "Richie Laryea", "Kiko Sigur", "Joel Waterman", "Luc de Fougerolles", "Moise Bombito", "Alfie Jones", "Alphonso Davies"], "Meias/Atacantes": ["Stephen Eustáquio", "Ismael Koné", "Tajon Buchanan", "Mathieu Choinière", "Ali Ahmed", "Nathan Saliba", "Liam Millar", "Jayden Nelson", "Jacob Shaffelburg", "Jonathan Osorio", "Jonathan David", "Cyle Larin", "Tani Oluwaseyi", "Promise David"]}, "Catar": {"Goleiros": ["Mahmoud Abunada", "Meshaal Barsham", "Salah Zakaria"], "Defensores": ["Ayoub Al-Alawi", "Boualem Khoukhi", "Homam Al-Amin", "Lucas Mendes", "Issa Laye", "Pedro Miguel", "Al-Hashmi Al-Hussain", "Sultan Al-Brake"], "Meias/Atacantes": ["Assim Madibo", "Abdulaziz Hatem", "Ahmed Fathy", "Karim Boudiaf", "Jassem Gaber", "Mohamed Mannaj", "Ahmed Al-Ganehi", "Ahmed Alaa", "Akram Afif", "AlMoez Ali", "Edmilson Junior", "Hasan Al-Haydos", "Mohammed Muntari", "Tahsin Mohammed", "Youssef Abdulrazzaq"]}, "Colômbia": {"Goleiros": ["Camilo Vargas", "Alvaro Montero", "David Ospina"], "Defensores": ["Davinson Sánchez", "Jhon Lucumí", "Yerry Mina", "Daniel Muñoz", "Willer Ditta", "Santiago Arias", "Johan Mojica", "Deiver Machado"], "Meias/Atacantes": ["Richard Ríos", "Jefferson Lerma", "Kevin Castaño", "Gustavo Puerta", "Jhon Arias", "Jorge Carrascal", "Juan Portilla", "Juan Quintero", "James Rodríguez", "Jaminton Campaz", "Cucho Hernández", "Luis Díaz", "Luis Suárez", "Andrés Gómez", "Jhon Córdoba"]}, "Coreia do Sul": {"Goleiros": ["Kim Seunggyu", "Song Bumkeun", "Jo Hyeonwoo"], "Defensores": ["Kim Moonhwan", "Kim Min-jae", "Kim Taehyeon", "Park Jinseob", "Seol Youngwoo", "Jens Castrop", "Lee Kihyuk", "Lee Taeseok", "Lee Hanbeom", "Cho Yumin"], "Meias/Atacantes": ["Kim Jingyu", "Bae Junho", "Paik Seungho", "Yang Hyunjun", "Eom Jisung", "Lee Kang-in", "Lee Donggyeong", "Lee Jaesung", "Hwang Inbeom", "Hwang Heechan", "Son Heung-min", "Oh Hyeongyu", "Cho Gue-sung"]}, "Costa do Marfim": {"Goleiros": ["Yahia Fofana", "Mohamed Koné", "Alban Lafont"], "Defensores": ["Emmanuel Agbadou", "Clement Akpa", "Ousmane Diomande", "Guela Doue", "Ghislan Konan", "Odilon Kossounou", "Evan Ndicka", "Wilfried Singo"], "Meias/Atacantes": ["Seko Fofana", "Parfait Guiagon", "Christ Inao Oulai", "Franck Kessie", "Ibrahim Sangare", "Jean-Mickael Seri", "Simon Adingra", "Ange-Yoan Bonny", "Amad Diallo", "Oumar Diakite", "Yan Diomande", "Evann Guessand", "Nicolas Pepe", "Bazoumana Toure", "Elye Wahi"]}, "Croácia": {"Goleiros": ["Dominik Livakovic", "Dominik Kotarski", "Ivor Pandur"], "Defensores": ["Josko Gvardiol", "Duje Caleta-Car", "Josip Sutalo", "Josip Stanisic", "Marin Pongracic", "Martin Erlic", "Luka Vuskovic"], "Meias/Atacantes": ["Luka Modric", "Mateo Kovacic", "Mario Pasalic", "Nikola Vlasic", "Luka Sucic", "Martin Baturina", "Kristijan Jakic", "Petar Sucic", "Nikola Moro", "Toni Fruk", "Ivan Perisic", "Andrej Kramaric", "Ante Budimir", "Marco Pasalic", "Petar Musa", "Igor Matanovic"]}, "Curaçao": {"Goleiros": ["Tyrick Bodak", "Trevor Doornbusch", "Eloy Room"], "Defensores": ["Riechedly Bazoer", "Joshua Brenet", "Roshon Van Eijma", "Sherel Floranus", "Deveron Fonville", "Jurien Gaari", "Armando Obispo", "Shurandy Sambo"], "Meias/Atacantes": ["Juninho Bacuna", "Leandro Bacuna", "Livano Comenencia", "Kevin Felida", "AR'Jany Martha", "Tyrese Noslin", "Godfried Roemeratoe", "Jeremy Antonisse", "Tahith Chong", "Kenji Gorré", "Sontje Hansen", "Gervane Kastaneer", "Brandley Kuwas", "Jurgen Locadia", "Jearl Margaritha"]}, "Egito": {"Goleiros": ["Mohamed El Shenawy", "Mostafa Shobeir", "El Mahdy Soliman", "Mohamed Alaa"], "Defensores": ["Mohamed Hany", "Tarek Alaa", "Hamdi Fathi", "Ramy Rabia", "Yasser Ibrahim", "Hossam Abdelmaguid", "Mohamed Abdelmonem", "Ahmed Fatouh", "Karim Hafez"], "Meias/Atacantes": ["Marwan Attia", "Mohannad Lasheen", "Nabil Emad Dunga", "Mahmoud Saber", "Ahmed Sayed Zizo", "Mahmoud Trezeguet", "Emam Ashour", "Mostafa Ziko", "Ibrahim Adel", "Haitham Hassan", "Mohamed Salah", "Omar Marmoush", "Hamza Abdel Karim"]}, "Equador": {"Goleiros": ["Hernán Galíndez", "Moisés Ramírez", "Gonzalo Valle"], "Defensores": ["Willian Pacho", "Piero Hincapié", "Joel Ordóñez", "Jackson Porozo", "Félix Torres", "Pervis Estupiñán", "Yaimar Medina", "Ángelo Preciado"], "Meias/Atacantes": ["Moisés Caicedo", "Jordy Alcívar", "Pedro Vite", "Denil Castillo", "Alan Franco", "Kendry Páez", "Nilson Angulo", "Gonzalo Plata", "John Yeboah", "Enner Valencia", "Jordy Caicedo", "Jeremy Arévalo", "Anthony Valencia", "Kevin Rodríguez"]}, "Espanha": {"Goleiros": ["Unai Simón", "David Raya", "Joan García"], "Defensores": ["Cucurella", "Grimaldo", "Cubarsí", "Laporte", "Pubill", "Eric García", "Marcos Llorente", "Pedro Porro"], "Meias/Atacantes": ["Pedri", "Fabián Ruíz", "Zubimendi", "Gavi", "Rodri", "Alex Baena", "Merino", "Oyarzabal", "Dani Olmo", "Nico Williams", "Yeremy Pino", "Ferran Torres", "Borja Iglesias", "Víctor Muñoz", "Lamine Yamal"]}, "Escócia": {"Goleiros": ["Craig Gordon", "Angus Gunn", "Liam Kelly"], "Defensores": ["Grant Hanley", "Jack Hendry", "Aaron Hickey", "Dom Hyam", "Scott McKenna", "Nathan Patterson", "Anthony Ralston", "Andy Robertson", "John Souttar", "Kieran Tierney"], "Meias/Atacantes": ["Ryan Christie", "Findlay Curtis", "Lewis Ferguson", "Ben Gannon-Doak", "Tyler Fletcher", "John McGinn", "Kenny McLean", "Scott McTominay", "Che Adams", "Lyndon Dykes", "George Hirst", "Lawrence Shankland", "Ross Stewart"]}, "Estados Unidos": {"Goleiros": ["Chris Brady", "Matt Freese", "Matt Turner"], "Defensores": ["Alex Freeman", "Antonee Robinson", "Auston Trusty", "Chris Richards", "Mark McKenzie", "Max Arfsten", "Sergiño Dest", "Tim Ream", "Miles Robinson", "Joe Scally"], "Meias/Atacantes": ["Brenden Aaronson", "Cristian Roldan", "Gio Reyna", "Malik Tillman", "Tyler Adams", "Weston McKennie", "Alex Zendejas", "Christian Pulisic", "Folarin Balogun", "Haji Wright", "Ricardo Pepi", "Tim Weah"]}, "França": {"Goleiros": ["Mike Maignan", "Robin Risser", "Brice Samba"], "Defensores": ["Lucas Digne", "Malo Gusto", "Lucas Hernández", "Theo Hernandez", "Ibrahima Konaté", "Jules Koundé", "Maxence Lacroix", "William Saliba", "Dayot Upamecano"], "Meias/Atacantes": ["N'Golo Kanté", "Manu Koné", "Adrien Rabiot", "Aurélien Tchouaméni", "Warren Zaïre-Emery", "Maghnes Akliouche", "Bradley Barcola", "Rayan Cherki", "Ousmane Dembélé", "Désiré Doué", "Jean-Philippe Mateta", "Kylian Mbappé", "Michael Olise", "Marcus Thuram"]}, "Gana": {"Goleiros": ["Benjamin Asare", "Lawrence Ati-Zigi", "Joseph Anang"], "Defensores": ["Baba Abdul Rahman", "Gideoh Mensah", "Marvin Senaya", "Alidu Seidu", "Abdul Mumin", "Jerome Opoku", "Jonas Adjetey", "Kojo Oppong Peprah", "Derrick Luckassen"], "Meias/Atacantes": ["Elisha Owusu", "Thomas Partey", "Kwasi Sibo", "Augustine Boakye", "Caleb Yirenkyi", "Abdul Fatawu Issahaku", "Christopher Bonsu Baah", "Ernest Nuamah", "Antoine Semenyo", "Brandon Thomas-Asante", "Kamal Deen Sulemana", "Prince Kwabena Adu", "Iñaki Williams", "Jordan Ayew"]}, "Haiti": {"Goleiros": ["Johnny Placide", "Alexandre Pierre", "Josué Duverger"], "Defensores": ["Carlens Arcus", "Wilguens Pauguain", "Duke Lacroix", "Martin Experience", "JK Duverne", "Ricardo Ade", "Hannes Delcroix", "Keeto Thermoncy"], "Meias/Atacantes": ["Leverton Pierre", "Carl-Fred Sainthe", "Jean-Jacques Danley", "Jeanricner Bellegarde", "Pierre Woodenski", "Dominique Simon", "Louicius Deedson", "Ruben Providence", "Josué Casimir", "Derrick Etienne", "Wilson Isidor", "Duckens Nazon", "Frantzdy Pierrot", "Yassin Fortune", "Lenny Joseph"]}, "Países Baixos": {"Goleiros": ["Mark Flekken", "Robin Roefs", "Bart Verbruggen"], "Defensores": ["Nathan Aké", "Virgil van Dijk", "Denzel Dumfries", "Jorrel Hato", "Jan Paul van Hecke", "Lutsharel Geertruida", "Micky van de Ven"], "Meias": ["Ryan Gravenberch", "Frenkie de Jong", "Teun Koopmeiners", "Tijjani Reijnders", "Marten de Roon", "Guus Til", "Quinten Timber", "Mats Wieffer"], "Atacantes": ["Memphis Depay", "Brian Brobbey", "Cody Gakpo", "Justin Kluivert", "Noa Lang", "Donyell Malen", "Crysencio Summerville", "Wout Weghorst"]}, "Inglaterra": {"Goleiros": ["Jordan Pickford", "Dean Henderson", "James Trafford"], "Defensores": ["Reece James", "Ezri Konsa", "Jarell Quansah", "John Stones", "Marc Guehi", "Dan Burn", "Nico O'Reilly", "Djed Spence", "Tino Livramento"], "Meias/Atacantes": ["Declan Rice", "Elliot Anderson", "Kobbie Mainoo", "Jordan Henderson", "Morgan Rogers", "Jude Bellingham", "Eberechi Eze", "Harry Kane", "Ivan Toney", "Ollie Watkins", "Bukayo Saka", "Marcus Rashford", "Anthony Gordon", "Noni Madueke"]}, "Irã": {"Goleiros": ["Alireza Beyranvand", "Hosein Hoseini", "Payam Niazmand"], "Defensores": ["Shoja Khalilzadeh", "Hosein Kanaani", "Ali Nemati", "Daniyal Eiri", "Ehsan Hajisafi", "Milad Mohammadi", "Saleh Hardani", "Ramin Rezaeiyan"], "Meias/Atacantes": ["Saman Ghodoos", "Saeid Ezatollahi", "Rouzbeh Cheshmi", "Amir Mohammad Razagah Niya", "Mohammad Ghorbani", "Mehdi Ghayedi", "Ariya Yousefi", "Alireza Jahanbakhsh", "Mehdi Torabi", "Mohammad Mohebbi"]}, "Iraque": {"Goleiros": ["Jalal Hassan", "Ahmed Basil", "Fahad Talib"], "Defensores": ["Mirkhas Doski", "Ahmed Yahya", "Manaf Younis", "Akam Hashim", "Zaid Tahsin", "Rebin Sulaka", "Frans Putros", "Hussein Ali", "Mustafa Saadoun"], "Meias/Atacantes": ["Aimar Sher", "Zaid Ismail", "Amir Al-Ammari", "Kevin Yaqoub", "Zidane Iqbal", "Ahmed Qasim", "Ibrahim Bayesh", "Ali Jassim", "Yousef Amin", "Marco Faraj", "Ali Al-Hamadi", "Aymen Hussein", "Mohanad Ali", "Ali Youssef"]}, "Japão": {"Goleiros": ["Zion Suzuki", "Keisuke Osako", "Tomoki Hayakawa"], "Defensores": ["Hiroki Ito", "Junnosuke Suzuki", "Ayumu Seko", "Shogo Taniguchi", "Tsuyoshi Watanabe", "Ko Itakura", "Takehiro Tomiyasu", "Yukinari Sugawara", "Yuto Nagatomo"], "Meias/Atacantes": ["Daichi Kamada", "Ao Tanaka", "Kaishu Sano", "Wataru Endo", "Keito Nakamura", "Daizen Maeda", "Ritsu Doan", "Yuito Suzuki", "Junya Ito", "Ayase Ueda", "Koki Ogawa", "Kento Shiogai", "Keisuke Goto", "Takefusa Kubo"]}, "Jordânia": {"Goleiros": ["Yazeed Abu Laila", "Abdullah Al-Fakhouri", "Nour Bani Attiah"], "Defensores": ["Abdallah Nasib", "Saed Al-Rosan", "Yazan Al-Arab", "Saleem Obaid", "Mohammad Abualnadi", "Husam Abu Dahab", "Ihsan Haddad", "Anas Badawi", "Mohannad Abu Taha", "Mohammad Abu Hashish", "Mohammad Abu Ghoush"], "Meias/Atacantes": ["Nour Al-Rawabdeh", "Nizar Al-Rashdan", "Ibrahim Sadeh", "Rajaei Ayed", "Odeh Fakhouri", "Amer Jamous", "Mohammad Al-Dawoud", "Mahmoud Al-Mardi", "Musa Al-Taamari", "Mohammad Abu Zrayq", "Ali Al-Azaizeh", "Ali Olwan"]}, "Marrocos": {"Goleiros": ["Bounou", "El Kajoui", "Tagnaouti"], "Defensores": ["Mazraoui", "Salah-Eddine", "Belammari", "Hakimi", "El Ouahdi", "Aguerd", "Riad", "Halhal", "Diop"], "Meias/Atacantes": ["El Mourabet", "Bouaddi", "El Aynaoui", "Amrabat", "Ounahi", "El Khannouss", "Saibari", "Ez Abde", "Talbi", "Rahimi", "El Kaabi", "Brahim Díaz", "Gessime", "Echghouyabe"]}, "México": {"Goleiros": ["Raúl Rangel", "Carlos Acevedo", "Guillermo Ochoa"], "Defensores": ["Jorge Sánchez", "César Montes", "Edson Álvarez", "Joah Vásquez", "Erik Lira", "Luis Romo", "Israel Reyes", "Mateo Chávez", "Jesús Gallardo"], "Meias/Atacantes": ["Álvaro Fidalgo", "Orbelín Pineda", "Obed Vargas", "Gilberto Mora", "César Huerta", "Luis Chávez", "Roberto Alvarado", "Brian Gutiérrez", "Raúl Jiménez", "Alexis Veja", "Santiago Giménez", "Armando González", "Julián Quiñones", "Guillermo Martínez"]}, "Noruega": {"Goleiros": ["Egil Selvik", "Orjan Nyland", "Sander Tangvik"], "Defensores": ["Kristoffer Ajer", "Fredrik Bjorkan", "Henrik Falchener", "Sondre Langas", "Torbjorn Heggem", "Holmgren Pedersen", "Julian Ryerson", "Leo Ostigard"], "Meias/Atacantes": ["David Moller", "Martin Odegaard", "Patrick Berg", "Kristian Thorstvedt", "Thelo Aasgaard", "Fredrik Aursnes", "Sander Berge", "Morten Thorsby", "Strand Larsen", "Oscar Bobb", "Erling Haaland", "Andreas Schjelderup", "Jens Petter Hauge", "Antonio Nusa", "Alexander Sorloth"]}, "Nova Zelândia": {"Goleiros": ["Max Crocombe", "Alex Paulsen", "Michael Woud"], "Defensores": ["Tyler Bindon", "Michael Boxall", "Liberato Cacace", "Francis de Vries", "Callan Elliot", "Tim Payne", "Nando Pijnaker", "Tommy Smith", "Finn Surman"], "Meias/Atacantes": ["Lachlan Bayliss", "Joe Bell", "Matt Garbett", "Ben Old", "Alex Rufer", "Sarpreet Singh", "Marko Stamenic", "Ryan Thomas", "Kosta Barbarouses", "Eli Just", "Callum McCowatt", "Jesse Randall", "Ben Waine", "Chris Wood"]}, "Panamá": {"Goleiros": ["Orlando Mosquera", "Luis Mejía", "César Samudio"], "Defensores": ["César Blackman", "Jorge Gutiérrez", "Amir Murillo", "Fidel Escobar", "Andrés Andrade", "Edgardo Fariña", "José Córdoba", "Eric David", "Jiovany Ramos", "Roderick Miller"], "Meias/Atacantes": ["Aníbal Godoy", "Adalberto Carrasquilla", "Carlos Harvey", "Cristian Martínez", "José Luis Rodríguez", "César Yanis", "Yoel Bárcenas", "Alberto Quintero", "Azarías Londoño", "Ismael Díaz", "Cecilio Waterman", "José Fajardo", "Tomás Rodríguez"]}, "Paraguai": {"Goleiros": ["Orlando Gill", "Gatito Fernández", "Gastón Olveira"], "Defensores": ["Juan Cáceres", "José Canale", "Fabián Balbuena", "Omar Alderete", "Gustavo Gómez", "Alexandro Maidana", "Junior Alonso", "Gustavo Velázquez"], "Meias/Atacantes": ["Braian Ojeda", "Damián Bobadilla", "Andrés Cubas", "Diego Gómez", "Alejandro Romero Gamarra", "Mauricio", "Matías Galarza", "Gustavo Caballero", "Ramón Sosa", "Miguel Almirón", "Gabriel Ávalos", "Isidro Pitta", "Álex Arce", "Julio Enciso", "Antonio Sanabria"]}, "Portugal": {"Goleiros": ["Diogo Costa", "José Sá", "Rui Silva", "Ricardo Velho"], "Defensores": ["Diogo Dalot", "Matheus Nunes", "Nélson Semedo", "João Cancelo", "Nuno Mendes", "Gonçalo Inácio", "Renato Veiga", "Rúben Dias", "Tomás Araújo"], "Meias/Atacantes": ["Rúben Neves", "Samuel Costa", "João Neves", "Vitinha", "Bruno Fernandes", "Bernardo Silva", "João Félix", "Trincão", "Francisco Conceição", "Pedro Neto", "Rafael Leão", "Gonçalo Guedes", "Gonçalo Ramos", "Cristiano Ronaldo"]}, "Rep. Dem. do Congo": {"Goleiros": ["Timothy Fayulu", "Lionel Mpasi", "Matthieu Epolo"], "Defensores": ["Aaron Wan-Bissaka", "Gédéon Kalulu", "Joris Kayembe", "Arthur Masuaku", "Steve Kapuadi", "Rocky Bushiri", "Axel Tuanzebe", "Chancel Mbemba", "Dylan Batubinsika"], "Meias/Atacantes": ["Noah Sadiki", "Samuel Moutoussamy", "Edo Kayembe", "Ngal'ayel Mukau", "Charles Pickel", "Nathanael Mbuku", "Brian Cipenga", "Theo Bongonda", "Gael Kakuta", "Meschack Elia", "Fiston Mayele", "Cédric Bakambu", "Simon Banza", "Yoane Wissa"]}, "Rep. Tcheca": {"Goleiros": ["Lukáš Horníček", "Matěj Kovář", "Jindřich Staněk"], "Defensores": ["Vladimír Coufal", "David Douděra", "Tomáš Holeš", "Robin Hranáč", "Štěpán Chaloupek", "David Jurásek", "Ladislav Krejčí", "Jaroslav Zelený", "David Zima"], "Meio-campistas": ["Lukáš Červ", "Vladimír Darida", "Lukáš Provod", "Michal Sadílek", "Hugo Sochůrek", "Alexandr Sojka", "Tomáš Souček", "Pavel Šulc", "Denis Višinský"], "Atacantes": ["Adam Hložek", "Tomáš Chorý", "Mojmír Chytil", "Patrik Schick", "Jan Kuchta"]}, "Senegal": {"Goleiros": ["Édouard Mendy", "Mory Diaw", "Yehvann Diouf"], "Defensores": ["Krépin Diatta", "Antoine Mendy", "Kalidou Koulibaly", "El Hadji Malich Diouf", "Mamadou Sarr", "Moussa Niakhaté", "Moustapha Mbow", "Abdoulaye Seck", "Ismail Jakobs", "Ilay Camara"], "Meias/Atacantes": ["Idrissa Gana Gueye", "Pape Gueye", "Lamine Camara", "Habib Diarra", "Pathé Ciss", "Pape Matar Sarr", "Bara Sapoko Ndiaye", "Sadio Mané", "Ismaila Sarr", "Iliman Ndiaye", "Assane Diao", "Ibrahim Mbaye", "Nicolas Jackson", "Bamba Dieng", "Chérif Ndiaye"]}, "Suécia": {"Goleiros": ["Viktor Johansson", "Kristoffer Nordfeldt", "Jacob Widell Zetterström"], "Defensores": ["Hjalmar Ekdal", "Gabriel Gudmundsson", "Isak Hien", "Herman Johansson", "Gustaf Lagerbielke", "Victor Nilsson Lindelöf", "Eric Smith", "Carl Starfelt", "Elliot Stroud", "Daniel Svensson"], "Meias/Atacantes": ["Taha Ali", "Yasin Ayari", "Lucas Bergvall", "Alexander Bernhardsson", "Anthony Elanga", "Viktor Gyökeres", "Alexander Isak", "Jesper Karlström", "Gustaf Nilsson", "Benjamin Nygren", "Ken Sema", "Mattias Svanberg", "Besfort Zeneli"]}, "Suíça": {"Goleiros": ["Marvin Keller", "Gregor Kobel", "Yvon Mvogo"], "Defensores": ["Manuel Akanji", "Aurèle Amenda", "Eray Comert", "Nico Elvedi", "Luca Jaquez", "Miro Muheim", "Ricardo Rodriguez", "Silvan Widmer"], "Meias/Atacantes": ["Michel Aebischer", "Zeki Amdouni", "Breel Embolo", "Christian Fassnacht", "Remo Freuler", "Cedric Itten", "Ardon Jashari", "Johan Manzambi", "Dan Ndoye", "Noah Okafor", "Fabian Rieder", "Djibril Sow", "Ruben Vargas", "Grant Xhaka", "Denis Zakaria"]}, "Tunísia": {"Goleiros": ["Dahmen", "Chamakh", "Ben Hassen"], "Defensores": ["Valery", "Neffati", "Bronn", "Talbi", "Rekik", "Arous", "Chikhaoui", "Abdi", "Ben Hmida"], "Meias/Atacantes": ["Skhiri", "Mahmoud", "Khedira", "Ben Slimane", "Ben Ouanes", "Gharbi", "Hannibal", "Ayari", "Achouri", "Saad", "Chaouat", "Mastoui", "Elloumi", "Tonekti"]}, "Turquia": {"Goleiros": ["Altay Bayindir", "Mert Günok", "Ugurcan Cakir"], "Defensores": ["Abdulkerim Bardakci", "Caglar Soyuncu", "Eren Elmalı", "Ferdi Kadıoğlu", "Merih Demiral", "Mert Müldür", "Ozan Kabak", "Samet Akaydin", "Zeki Celik"], "Meias/Atacantes": ["Hakan Calhanoglu", "Ismail Yuksek", "Kaan Ayhan", "Orkun Kökçü", "Salih Ozcan", "Arda Güler", "Barış Alper Yılmaz", "Can Uzun", "Deniz Gül", "Irfan Can Kahveci", "Kenan Yıldız", "Kerem Akturkoglu", "Oguz Aydin", "Yunus Akgun"]}, "Uruguai": {"Goleiros": ["Sergio Rochet", "Fernando Muslera", "Santiago Mele"], "Defensores": ["Guillermo Varela", "Ronald Araujo", "José María Giménez", "Santiago Bueno", "Sebastián Cáceres", "Mathías Olivera", "Joaquín Piquerez", "Matías Viña"], "Meias/Atacantes": ["Manuel Ugarte", "Emiliano Martínez", "Rodrigo Bentancur", "Federico Valverde", "Agustín Canobbio", "Juan Manuel Sanabria", "Giorgian De Arrascaeta", "Nicolás de la Cruz", "Rodrigo Zalazar", "Facundo Pellistri", "Maximiliano Araújo", "Brian Rodríguez", "Rodrigo Aguirre", "Federico Viñas", "Darwin Núñez"]}, "Uzbequistão": {"Goleiros": ["Utkir Yusupov", "Abduvohid Nematov", "Vladimir Nazarov"], "Defensores": ["Abdulla Abdullayev", "Farrukh Sayfiev", "Rustam Ashurmatov", "Husniddin Aliqulov", "Abdukodir Khusanov", "Umar Eshmurodov", "Sherzod Nasrullayev", "Zafarmurod Abdirahmatov"], "Meias/Atacantes": ["Akmal Mozgovoy", "Otabek Shukurov", "Jamshid Iskanderov", "Odil Hamrobekov", "Jaloliddin Masharipov", "Oston O'runov", "Dostonbek Hamdamov", "Aziz G'aniyev", "Abbosbek Fayzullayev", "Sherzod Esanov", "Eldor Shomurodov", "Igor Sergeyev", "Azizbek Omonov"]}, "RD Congo": {"Goleiros": ["Timothy Fayulu", "Lionel Mpasi", "Matthieu Epolo"], "Defensores": ["Aaron Wan-Bissaka", "Gédéon Kalulu", "Joris Kayembe", "Arthur Masuaku", "Steve Kapuadi", "Rocky Bushiri", "Axel Tuanzebe", "Chancel Mbemba", "Dylan Batubinsika"], "Meias/Atacantes": ["Noah Sadiki", "Samuel Moutoussamy", "Edo Kayembe", "Ngal'ayel Mukau", "Charles Pickel", "Nathanael Mbuku", "Brian Cipenga", "Theo Bongonda", "Gael Kakuta", "Meschack Elia", "Fiston Mayele", "Cédric Bakambu", "Simon Banza", "Yoane Wissa"]}, "Bósnia e Herzegovina": {"Goleiros": ["Nikola Vasilj", "Martin Zlomislíc", "Osman Hadzikic"], "Defensores": ["Sead Kolasinac", "Amar Dedic", "Nihad Mujakic", "Nikola Katic", "Tarik Muharemovic", "Stjepan Radeljic"], "Meio-campistas": ["Dennis Hadzikadunic", "Nidal Celik", "Amir Hadziahmetovic", "Ivan Sunjic", "Ivan Basic", "Dzenis Burnic", "Benjamin Tahirovic", "Amar Memic", "Armin Gigovic", "Kerim Alajbegovic", "Esmir Bajraktarevic"], "Atacantes": ["Ermin Mahmic", "Ermedin Demirovic", "Jovo Lukic", "Samed Bazdar", "Haris Tabakovic", "Edin Dzeko"]}};

const paletaSelecao={
  'Brasil':['#f7d117','#138a36'],
  'Argentina':['#75aadb','#ffffff'],
  'França':['#1f3c88','#ffffff'],
  'Espanha':['#c60b1e','#ffc400'],
  'Portugal':['#b5162b','#168a45'],
  'Inglaterra':['#ffffff','#d51635'],
  'Alemanha':['#ffffff','#111111'],
  'Canadá':['#ffffff','#e11d2d'],
  'Estados Unidos':['#174ea6','#e11d2d'],
  'México':['#157a3d','#ffffff'],
  'África do Sul':['#007a4d','#ffb612'],
  'Coreia do Sul':['#ffffff','#c60c30'],
  'Rep. Tcheca':['#ffffff','#11457e'],
  'Bósnia e Herzegovina':['#005eb8','#f4c300'],
  'Bósnia':['#005eb8','#f4c300'],
  'Catar':['#8a1538','#ffffff'],
  'Suíça':['#e30613','#ffffff'],
  'Marrocos':['#c1272d','#006233'],
  'Haiti':['#00209f','#d21034'],
  'Escócia':['#003876','#ffffff'],
  'Paraguai':['#d52b1e','#0038a8'],
  'Austrália':['#ffcd00','#00843d'],
  'Turquia':['#e30a17','#ffffff'],
  'Curaçao':['#005bea','#ffcc00'],
  'Costa do Marfim':['#f77f00','#009e60'],
  'Equador':['#ffdd00','#034ea2'],
  'Países Baixos':['#f36c21','#ffffff'],
  'Japão':['#ffffff','#bc002d'],
  'Suécia':['#006aa7','#fecc00'],
  'Tunísia':['#e70013','#ffffff'],
  'Bélgica':['#111111','#ffd90c'],
  'Egito':['#ce1126','#ffffff'],
  'Irã':['#ffffff','#239f40'],
  'Nova Zelândia':['#111111','#ffffff'],
  'Cabo Verde':['#003893','#f7d116'],
  'Arábia Saudita':['#006c35','#ffffff'],
  'Uruguai':['#6bb6e9','#111111'],
  'Senegal':['#00853f','#fdef42'],
  'Iraque':['#ce1126','#ffffff'],
  'Noruega':['#ba0c2f','#00205b'],
  'Argélia':['#ffffff','#006233'],
  'Áustria':['#ed2939','#ffffff'],
  'Jordânia':['#007a3d','#ce1126'],
  'RD Congo':['#007fff','#f7d618'],
  'Rep. Dem. do Congo':['#007fff','#f7d618'],
  'Uzbequistão':['#1eb6e9','#ffffff'],
  'Colômbia':['#fcd116','#003893'],
  'Croácia':['#ffffff','#c8102e'],
  'Gana':['#ce1126','#fcd116'],
  'Panamá':['#ffffff','#d21034']
};

function camisaSVG(nome,numero,mini=false){
  const c=(paletaSelecao[nome]||['#198f49','#ffd348']);
  const size=mini?42:64;
  return `<svg class="player-shirt" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <path d="M26 16 L40 8 H60 L74 16 L91 32 L79 45 L69 38 V88 H31 V38 L21 45 L9 32 Z" fill="${c[0]}" stroke="rgba(0,0,0,.22)" stroke-width="3"/>
    <path d="M40 8 Q50 20 60 8" fill="none" stroke="${c[1]}" stroke-width="8" stroke-linecap="round"/>
    <path d="M31 55 H69" stroke="${c[1]}" stroke-width="7" opacity=".95"/>
    <path d="M31 69 H69" stroke="${c[1]}" stroke-width="4" opacity=".55"/>
    <text x="50" y="82" text-anchor="middle" font-size="22" font-weight="900" fill="${c[1]}" font-family="Arial">${numero||''}</text>
  </svg>`;
}

function flagSrc(code){return `https://flagcdn.com/w80/${code}.png`}
function flagImg(code,name,extra=''){return `<img class="flag-img ${extra}" src="${flagSrc(code)}" alt="Bandeira de ${name}" loading="lazy" onerror="this.style.display='none'">`}
function teamLabel(code,name){return `<span class="team-name">${flagImg(code,name)}<span>${name}</span></span>`}
let SCORE_FEED_URL=localStorage.getItem('copa26_apps_script_url')||'';
let dadosOnline=null;
const PLACAR_VERSION='placares-e-matamata-api-ate-final-v6';
const placaresBase={
  0:{status:'final',g1:2,g2:0,min:null},      // México 2 x 0 África do Sul
  1:{status:'final',g1:2,g2:1,min:null},      // Coreia do Sul 2 x 1 Rep. Tcheca
  2:{status:'final',g1:1,g2:1,min:null},      // Canadá 1 x 1 Bósnia e Herzegovina
  3:{status:'final',g1:4,g2:1,min:null},      // Estados Unidos 4 x 1 Paraguai
  4:{status:'final',g1:1,g2:1,min:null},      // Catar 1 x 1 Suíça
  5:{status:'final',g1:1,g2:1,min:null},      // Brasil 1 x 1 Marrocos
  6:{status:'final',g1:0,g2:0,min:null},      // Haiti x Escócia
  7:{status:'final',g1:2,g2:0,min:null},      // Austrália 2 x 0 Turquia
  8:{status:'final',g1:7,g2:1,min:null},      // Alemanha 7 x 1 Curaçao
  9:{status:'final',g1:0,g2:0,min:null},      // Países Baixos x Japão
  10:{status:'final',g1:0,g2:0,min:null},     // Costa do Marfim x Equador
  11:{status:'final',g1:0,g2:0,min:null}      // Suécia x Tunísia
};
let placares;
const versaoSalva=localStorage.getItem('copa26_placares_version');
if(versaoSalva!==PLACAR_VERSION){
  placares={...placaresBase};
  localStorage.setItem('copa26_placares',JSON.stringify(placares));
  localStorage.setItem('copa26_placares_version',PLACAR_VERSION);
}else{
  placares={...placaresBase,...JSON.parse(localStorage.getItem('copa26_placares')||'{}')};
}

// fallback manual para jogos que a ESPN não casou direito
const LIVE_SCORE_FALLBACK={
  15:{status:'final',g1:2,g2:2,min:null},       // Irã 2 x 2 Nova Zelândia
  18:{status:'final',g1:3,g2:0,min:null},       // Argentina 3 x 0 Argélia
  19:{status:'final',g1:3,g2:1,min:null},       // Áustria 3 x 1 Jordânia
  29:{status:'final',g1:1,g2:0,min:null},       // Estados Unidos 1 x 0 Austrália
  40:{status:'final',g1:2,g2:0,min:null},       // Argentina 2 x 0 Áustria
  43:{status:'final',g1:1,g2:2,min:null},       // Jordânia 1 x 2 Argélia
  70:{status:'final',g1:3,g2:3,min:null},       // Argélia 3 x 3 Áustria
  71:{status:'final',g1:1,g2:3,min:null}        // Jordânia 1 x 3 Argentina
};

function aplicarFallbackAoVivo(){
  Object.keys(LIVE_SCORE_FALLBACK).forEach(k=>{
    const atual=placares[k]||{};

    if(LIVE_SCORE_FALLBACK[k].status==='final' || atual.status!=='final'){
      placares[k]={...atual,...LIVE_SCORE_FALLBACK[k]};
    }
  });
  salvarPlacares();
}

let ultimaAtualizacao=new Date();
function salvarPlacares(){localStorage.setItem('copa26_placares',JSON.stringify(placares));}
aplicarFallbackAoVivo();

function dataHoraJogoBRT(i){
  const j=jogos[i];
  if(!j) return null;
  const mesMap={JUN:'06',JUL:'07'};
  const dia=String(j[0]).padStart(2,'0');
  const mes=mesMap[String(j[1]).toUpperCase()]||'06';
  const hora=String(j[2]||'').match(/(\d{1,2})/);
  if(!hora) return null;
  return new Date(`2026-${mes}-${dia}T${String(hora[1]).padStart(2,'0')}:00:00-03:00`);
}
function travarAoVivoAntigo(){
  const agora=Date.now();
  let mudou=false;
  Object.keys(placares||{}).forEach(k=>{
    const r=placares[k];
    if(!r || !['ao vivo','intervalo'].includes(r.status)) return;
    const inicio=dataHoraJogoBRT(Number(k));
    if(!inicio) return;
    const limite=inicio.getTime()+(135*60*1000); // 2h15 após o horário de início em BRT
    if(agora>limite){
      r.status='final';
      r.min=null;
      mudou=true;
    }
  });
  if(mudou) salvarPlacares();
}

function resultado(i){travarAoVivoAntigo();return placares[i]||{status:'agendado',g1:null,g2:null,min:null};}
function temPlacar(r){return Number.isFinite(Number(r.g1))&&Number.isFinite(Number(r.g2))&&(r.status==='ao vivo'||r.status==='final');}
function labelStatus(r){
  if(r.status==='ao vivo') return `<span class="live-min status-live"><span class="live-dot"></span>${r.min && String(r.min).toUpperCase()!=='AO VIVO' ? r.min+"'" : 'AO VIVO'}</span>`;
  if(r.status==='final') return `<span class="live-min status-final">ENCERRADO</span>`;
  if(r.status==='intervalo') return `<span class="live-min status-intervalo">INTERVALO</span>`;
  return '';
}
function horaChip(hora){
  return `<div class="hour">🕒 ${hora}<span class="tz">BRT</span></div>`;
}
function placarChip(i){
  const r=resultado(i);
  if(!temPlacar(r)) return horaChip(jogos[i][2]);
  return `<div class="match-right"><span class="placar-chip ${r.status==='ao vivo'?'live':'final'}">${r.g1} × ${r.g2}</span>${labelStatus(r)}</div>`;
}

function baseTabela(){
  const tabela = {};
  grupos.forEach(g=>{
    g[1].forEach(t=>{
      tabela[t[1]] = {
        code:t[0],
        nome:t[1],
        grupo:g[0],
        j:0,
        v:0,
        e:0,
        d:0,
        gp:0,
        gc:0,
        sg:0,
        pts:0,
        live:false
      };
    });
  });
  return tabela;
}

function calcularClassificacao(){const tabela=baseTabela(); jogos.forEach((j,i)=>{const r=resultado(i); if(!temPlacar(r))return; const a=tabela[j[4]], b=tabela[j[6]]; if(!a||!b)return; const g1=Number(r.g1),g2=Number(r.g2); a.j++;b.j++;a.gp+=g1;a.gc+=g2;b.gp+=g2;b.gc+=g1;a.sg=a.gp-a.gc;b.sg=b.gp-b.gc;if(r.status==='ao vivo'){a.live=true;b.live=true;} if(g1===g2){a.e++;b.e++;a.pts++;b.pts++;}else if(g1>g2){a.v++;b.d++;a.pts+=3;}else{b.v++;a.d++;b.pts+=3;}}); const porGrupo={}; grupos.forEach(g=>porGrupo[g[0]]=g[1].map(t=>t[1]).map(n=>tabela[n]).sort((a,b)=>b.pts-a.pts||b.sg-a.sg||b.gp-a.gp||a.nome.localeCompare(b.nome))); return porGrupo;}

function classificacaoZerada(){
  const tabela = baseTabela();
  const porGrupo = {};
  grupos.forEach(g=>{
    porGrupo[g[0]] = g[1].map(t=>t[1]).map(n=>tabela[n]);
  });
  return porGrupo;
}


// ESPN — atualização automática do calendário e do mata-mata até a final
const ESPN_BASE_URL='https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard';
const ESPN_START_DATE='2026-06-11T12:00:00-03:00';
const ESPN_END_DATE='2026-07-19T12:00:00-03:00';
const ESPN_AUTO_REFRESH_MS=60000;
const ESPN_DATES=(()=>{
  const out=[];
  const fim=new Date(ESPN_END_DATE);
  for(let d=new Date(ESPN_START_DATE);d<=fim;d.setDate(d.getDate()+1)){
    out.push(d.toISOString().slice(0,10).replace(/-/g,''));
  }
  return out;
})();

const espnTimes={
  MEX:{nome:'México',code:'mx'}, RSA:{nome:'África do Sul',code:'za'}, KOR:{nome:'Coreia do Sul',code:'kr'}, CZE:{nome:'Rep. Tcheca',code:'cz'},
  CAN:{nome:'Canadá',code:'ca'}, BIH:{nome:'Bósnia e Herzegovina',code:'ba'}, QAT:{nome:'Catar',code:'qa'}, SUI:{nome:'Suíça',code:'ch'},
  BRA:{nome:'Brasil',code:'br'}, MAR:{nome:'Marrocos',code:'ma'}, HAI:{nome:'Haiti',code:'ht'}, SCO:{nome:'Escócia',code:'gb-sct'},
  USA:{nome:'Estados Unidos',code:'us'}, PAR:{nome:'Paraguai',code:'py'}, AUS:{nome:'Austrália',code:'au'}, TUR:{nome:'Turquia',code:'tr'},
  GER:{nome:'Alemanha',code:'de'}, CUW:{nome:'Curaçao',code:'cw'}, NED:{nome:'Países Baixos',code:'nl'}, JPN:{nome:'Japão',code:'jp'},
  CIV:{nome:'Costa do Marfim',code:'ci'}, ECU:{nome:'Equador',code:'ec'}, SWE:{nome:'Suécia',code:'se'}, TUN:{nome:'Tunísia',code:'tn'},
  ESP:{nome:'Espanha',code:'es'}, CPV:{nome:'Cabo Verde',code:'cv'}, KSA:{nome:'Arábia Saudita',code:'sa'}, URU:{nome:'Uruguai',code:'uy'},
  BEL:{nome:'Bélgica',code:'be'}, EGY:{nome:'Egito',code:'eg'}, IRI:{nome:'Irã',code:'ir'}, IRN:{nome:'Irã',code:'ir'}, NZL:{nome:'Nova Zelândia',code:'nz'},
  FRA:{nome:'França',code:'fr'}, SEN:{nome:'Senegal',code:'sn'}, IRQ:{nome:'Iraque',code:'iq'}, NOR:{nome:'Noruega',code:'no'},
  ARG:{nome:'Argentina',code:'ar'}, DZA:{nome:'Argélia',code:'dz'}, ALG:{nome:'Argélia',code:'dz'}, AUT:{nome:'Áustria',code:'at'}, JOR:{nome:'Jordânia',code:'jo'},
  POR:{nome:'Portugal',code:'pt'}, COD:{nome:'RD Congo',code:'cd'}, UZB:{nome:'Uzbequistão',code:'uz'}, COL:{nome:'Colômbia',code:'co'},
  ENG:{nome:'Inglaterra',code:'gb-eng'}, CRO:{nome:'Croácia',code:'hr'}, GHA:{nome:'Gana',code:'gh'}, PAN:{nome:'Panamá',code:'pa'}
};

function localTeamByEspn(abbr, displayName){
  const a=String(abbr||'').toUpperCase();
  if(espnTimes[a]) return espnTimes[a];
  const nome=String(displayName||'');
  const achado=grupos.flatMap(g=>g[1]).find(t=>normalizarNomeTime(t[1])===normalizarNomeTime(nome));
  return achado?{nome:achado[1],code:achado[0]}:{nome:nome||a,code:''};
}

function normalizarNomeTime(s){
  return String(s||'').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/ç/g,'c').replace(/ã/g,'a').replace(/á/g,'a')
    .replace(/é/g,'e').replace(/í/g,'i').replace(/ó/g,'o')
    .replace(/ú/g,'u').replace(/ü/g,'u')
    .replace(/turkiye/g,'turquia')
    .replace(/czechia/g,'rep tcheca')
    .replace(/south africa/g,'africa do sul')
    .replace(/bosnia and herzegovina/g,'bosnia e herzegovina')
    .replace(/united states/g,'estados unidos')
    .replace(/ivory coast/g,'costa do marfim')
    .replace(/netherlands/g,'paises baixos')
    .replace(/algeria/g,'argelia')
    .replace(/jordan/g,'jordania')
    .replace(/cape verde/g,'cabo verde')
    .replace(/saudi arabia/g,'arabia saudita')
    .replace(/new zealand/g,'nova zelandia')
    .replace(/dr congo/g,'rd congo')
    .trim();
}

function statusESPN(comp){
  const t=comp?.status?.type||{};
  const state=String(t.state||'').toLowerCase();
  const completed=!!t.completed;
  if(completed || state==='post') return 'Encerrado';
  if(state==='in') return 'Ao vivo';
  if(String(t.description||'').toLowerCase().includes('half')) return 'Intervalo';
  return 'Agendado';
}

function minutoESPN(comp){
  const st=comp?.status||{};
  const detail=st.type?.shortDetail||st.displayClock||'';
  const clock=st.displayClock||'';
  if(clock && !String(clock).includes('0:00')) return String(clock).replace("'",'');
  if(detail && !['FT','NS'].includes(detail)) return detail;
  return null;
}

function dataBRTEspn(iso){
  const d=new Date(iso);
  return new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'short'}).formatToParts(d);
}

function diaEspn(iso){
  const parts=dataBRTEspn(iso);
  return parts.find(p=>p.type==='day')?.value||'--';
}

function mesEspn(iso){
  const parts=dataBRTEspn(iso);
  const m=(parts.find(p=>p.type==='month')?.value||'').replace('.','').toUpperCase();
  if(m.includes('JUN')) return 'JUN';
  if(m.includes('JUL')) return 'JUL';
  return m.slice(0,3);
}

function horaEspnBRT(iso){
  const d=new Date(iso);
  return new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',hour12:false}).format(d).replace(':00','h').replace(':','h');
}

function grupoEspn(evento, comp){
  const note=String(comp?.altGameNote||evento?.season?.slug||'');
  const m=note.match(/Group\s+([A-L])/i);
  if(m) return m[1].toUpperCase();
  const nomes=(comp?.competitors||[]).map(c=>localTeamByEspn(c.team?.abbreviation,c.team?.displayName).nome);
  const g=grupos.find(gr=>nomes.every(n=>gr[1].some(t=>t[1]===n)));
  return g?g[0]:'';
}

function converterEventoESPN(evento){
  const comp=evento.competitions?.[0];
  if(!comp) return null;
  const comps=comp.competitors||[];
  if(comps.length<2) return null;

  // ordem conforme o evento
  const c1=comps[0], c2=comps[1];
  const t1=localTeamByEspn(c1.team?.abbreviation,c1.team?.displayName);
  const t2=localTeamByEspn(c2.team?.abbreviation,c2.team?.displayName);
  const st=statusESPN(comp);
  const temGol=String(c1.score??'')!=='' && String(c2.score??'')!=='';

  return {
    id:evento.id,
    data:evento.date,
    dia:diaEspn(evento.date),
    mes:mesEspn(evento.date),
    hora:horaEspnBRT(evento.date),
    time1:t1.nome,
    time2:t2.nome,
    code1:t1.code,
    code2:t2.code,
    bandeira1:t1.code,
    bandeira2:t2.code,
    gols1:temGol?Number(c1.score):null,
    gols2:temGol?Number(c2.score):null,
    status:st,
    min:minutoESPN(comp),
    estadio:comp.venue?.fullName||evento.venue?.displayName||'',
    grupo:grupoEspn(evento,comp)
  };
}

function ordenarJogosOnline(a,b){
  return new Date(a.data)-new Date(b.data);
}

async function buscarESPN(){
  const reqs=ESPN_DATES.map(d=>fetch(`${ESPN_BASE_URL}?dates=${d}&limit=300`,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null));
  const dados=await Promise.all(reqs);
  const jogosOnline=[];
  dados.forEach(d=>{
    (d?.events||[]).forEach(ev=>{
      const j=converterEventoESPN(ev);
      if(j) jogosOnline.push(j);
    });
  });
  jogosOnline.sort(ordenarJogosOnline);

  if(!jogosOnline.length) throw new Error('ESPN sem eventos');


  jogosOnline.forEach(j=>{
    const idx=jogos.findIndex(x=>{
      const a=normalizarNomeTime(x[4])===normalizarNomeTime(j.time1) && normalizarNomeTime(x[6])===normalizarNomeTime(j.time2);
      const b=normalizarNomeTime(x[4])===normalizarNomeTime(j.time2) && normalizarNomeTime(x[6])===normalizarNomeTime(j.time1);
      return a||b;
    });
    if(idx>=0 && Number.isFinite(Number(j.gols1)) && Number.isFinite(Number(j.gols2))){
      const local=jogos[idx];
      const invertido=normalizarNomeTime(local[4])===normalizarNomeTime(j.time2);
      const st=normalizarStatus(j.status);
      placares[idx]={
        status:st==='Encerrado'?'final':st==='Ao vivo'?'ao vivo':st==='Intervalo'?'intervalo':'agendado',
        g1:invertido?j.gols2:j.gols1,
        g2:invertido?j.gols1:j.gols2,
        min:j.min
      };
    }
  });
  salvarPlacares();

  return {
    fonte:'ESPN',
    atualizadoEm:new Date().toLocaleString('pt-BR'),
    jogos:jogosOnline,
    classificacao:calcularClassificacao()
  };
}

function normalizarJogosOnline(jogosOnline){
  if(!Array.isArray(jogosOnline)) return jogosOnline;
  const agora=Date.now();
  return jogosOnline.map(j=>{
    const copia={...j};
    const status=normalizarStatus(copia.status);
    if(['Ao vivo','Intervalo'].includes(status)){
      const dataTxt=String(copia.data||copia.dia||'');
      const horaTxt=String(copia.hora||'');
      const mDia=dataTxt.match(/(\d{1,2})/);
      const mHora=horaTxt.match(/(\d{1,2})/);
      if(mDia && mHora){
        const mes=dataTxt.toUpperCase().includes('JUL')?'07':'06';
        const inicio=new Date(`2026-${mes}-${String(mDia[1]).padStart(2,'0')}T${String(mHora[1]).padStart(2,'0')}:00:00-03:00`);
        if(!isNaN(inicio) && agora>inicio.getTime()+(135*60*1000)){
          copia.status='Encerrado';
        }
      }
    }
    return copia;
  });
}

function bandeiraOnline(bandeira,nome){
  if(!bandeira) return '';
  const b=String(bandeira).trim();
  if(b.startsWith('http')) return `<img class="flag-img" src="${b}" alt="Bandeira de ${nome}" loading="lazy" onerror="this.style.display='none'">`;
  return `<span class="online-flag" title="${nome}">${b}</span>`;
}
function teamLabelOnline(bandeira,nome){return `<span class="team-name">${bandeiraOnline(bandeira,nome)}<span>${nome||''}</span></span>`}
function normalizarStatus(status){
  const s=String(status||'Agendado').toLowerCase();
  if(s.includes('vivo')||s.includes('andamento')) return 'Ao vivo';
  if(s.includes('intervalo')) return 'Intervalo';
  if(s.includes('encerr')||s.includes('final')) return 'Encerrado';
  return 'Agendado';
}
function dataDia(d){
  const txt=String(d||'').trim();
  const m=txt.match(/(\d{1,2})[\/\-]/);
  if(m) return m[1].padStart(2,'0');
  const dt=new Date(txt);
  if(!isNaN(dt)) return String(dt.getDate()).padStart(2,'0');
  return '--';
}
function dataMes(d){
  const txt=String(d||'').toUpperCase();
  if(txt.includes('JUN')) return 'JUN';
  if(txt.includes('JUL')) return 'JUL';
  const dt=new Date(d);
  if(!isNaN(dt)) return ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'][dt.getMonth()];
  return 'JUN';
}
function temPlacarOnline(j){return j && j.gols1!==null && j.gols1!=='' && j.gols2!==null && j.gols2!=='' && !Number.isNaN(Number(j.gols1)) && !Number.isNaN(Number(j.gols2));}
function renderStandingsOnline(classificacaoOnline, atualizadoEm){
  const ordem=Object.keys(classificacaoOnline||{}).sort((a,b)=>String(a).localeCompare(String(b),'pt-BR',{numeric:true}));
  return ordem.map(g=>`<div class="tablewrap"><div class="table-title"><span>GRUPO ${g}</span></div><table><thead><tr><th>#</th><th>Seleção</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead><tbody>${(classificacaoOnline[g]||[]).map((t,i)=>`<tr class="${i<2?'row-zone':''}" onclick="abrirSel('${t.nome}','${t.code||''}')"><td class="pos">${t.pos||i+1}</td><td>${t.code ? teamLabel(t.code,t.nome) : (t.code ? teamLabel(t.code,t.nome) : teamLabelOnline(t.bandeira,t.nome))}</td><td>${t.j||0}</td><td>${t.v||0}</td><td>${t.e||0}</td><td>${t.d||0}</td><td>${t.gp||0}</td><td>${t.gc||0}</td><td>${(t.sg||0)>0?'+':''}${t.sg||0}</td><td><span class="badge">${t.pts||0}</span></td></tr>`).join('')}</tbody></table></div>`).join('');
}

const KNOCKOUT_FASES=[
  ['dezesseisavos','Primeira fase'],
  ['oitavas','Oitavas'],
  ['quartas','Quartas'],
  ['semis','Semifinais'],
  ['final','Final']
];

const KNOCKOUT_FALLBACK=[
  {id:'R32-01',fase:'dezesseisavos',dia:'28',mes:'JUN',data:'2026-06-28T16:00:00-03:00',hora:'16h',code1:'za',time1:'África do Sul',code2:'ca',time2:'Canadá',g1:0,g2:1,status:'Encerrado',estadio:'Philadelphia',next:'Oitavas: Canadá x Marrocos'},
  {id:'R32-02',fase:'dezesseisavos',dia:'29',mes:'JUN',data:'2026-06-29T17:30:00-03:00',hora:'17h30',code1:'de',time1:'Alemanha',code2:'py',time2:'Paraguai',g1:1,g2:1,pen1:3,pen2:4,status:'Encerrado',estadio:'Foxborough',next:'Oitavas: Paraguai x França'},
  {id:'R32-03',fase:'dezesseisavos',dia:'29',mes:'JUN',data:'2026-06-29T14:00:00-03:00',hora:'14h',code1:'br',time1:'Brasil',code2:'jp',time2:'Japão',g1:2,g2:1,status:'Encerrado',estadio:'Houston',next:'Oitavas: Brasil x Noruega'},
  {id:'R32-04',fase:'dezesseisavos',dia:'29',mes:'JUN',data:'2026-06-29T22:00:00-03:00',hora:'22h',code1:'nl',time1:'Países Baixos',code2:'ma',time2:'Marrocos',g1:1,g2:1,pen1:2,pen2:3,status:'Encerrado',estadio:'Dallas',next:'Oitavas: Canadá x Marrocos'},
  {id:'R32-05',fase:'dezesseisavos',dia:'30',mes:'JUN',data:'2026-06-30T14:00:00-03:00',hora:'14h',code1:'ci',time1:'Costa do Marfim',code2:'no',time2:'Noruega',g1:1,g2:2,status:'Encerrado',estadio:'New York/New Jersey',next:'Oitavas: Brasil x Noruega'},
  {id:'R32-06',fase:'dezesseisavos',dia:'30',mes:'JUN',data:'2026-06-30T18:00:00-03:00',hora:'18h',code1:'fr',time1:'França',code2:'se',time2:'Suécia',g1:3,g2:0,status:'Encerrado',estadio:'Philadelphia',next:'Oitavas: Paraguai x França'},
  {id:'R32-07',fase:'dezesseisavos',dia:'30',mes:'JUN',data:'2026-06-30T22:00:00-03:00',hora:'22h',code1:'mx',time1:'México',code2:'ec',time2:'Equador',status:'Agendado',estadio:'Los Angeles',next:'Oitavas: vencedor x vencedor Inglaterra/RD Congo'},
  {id:'R32-08',fase:'dezesseisavos',dia:'01',mes:'JUL',data:'2026-07-01T13:00:00-03:00',hora:'13h',code1:'gb-eng',time1:'Inglaterra',code2:'cd',time2:'RD Congo',status:'Agendado',estadio:'New York/New Jersey',next:'Oitavas'},
  {id:'R32-09',fase:'dezesseisavos',dia:'01',mes:'JUL',data:'2026-07-01T17:00:00-03:00',hora:'17h',code1:'be',time1:'Bélgica',code2:'sn',time2:'Senegal',status:'Agendado',estadio:'Atlanta',next:'Oitavas'},
  {id:'R32-10',fase:'dezesseisavos',dia:'01',mes:'JUL',data:'2026-07-01T21:00:00-03:00',hora:'21h',code1:'us',time1:'Estados Unidos',code2:'ba',time2:'Bósnia e Herzegovina',status:'Agendado',estadio:'Seattle',next:'Oitavas'},
  {id:'R32-11',fase:'dezesseisavos',dia:'02',mes:'JUL',data:'2026-07-02T16:00:00-03:00',hora:'16h',code1:'es',time1:'Espanha',code2:'at',time2:'Áustria',status:'Agendado',estadio:'Toronto',next:'Oitavas'},
  {id:'R32-12',fase:'dezesseisavos',dia:'02',mes:'JUL',data:'2026-07-02T20:00:00-03:00',hora:'20h',code1:'pt',time1:'Portugal',code2:'hr',time2:'Croácia',status:'Agendado',estadio:'Dallas',next:'Oitavas'},
  {id:'R32-13',fase:'dezesseisavos',dia:'03',mes:'JUL',data:'2026-07-03T00:00:00-03:00',hora:'00h',code1:'ch',time1:'Suíça',code2:'dz',time2:'Argélia',status:'Agendado',estadio:'San Francisco Bay Area',next:'Oitavas'},
  {id:'R32-14',fase:'dezesseisavos',dia:'03',mes:'JUL',data:'2026-07-03T15:00:00-03:00',hora:'15h',code1:'au',time1:'Austrália',code2:'eg',time2:'Egito',status:'Agendado',estadio:'Los Angeles',next:'Oitavas'},
  {id:'R32-15',fase:'dezesseisavos',dia:'03',mes:'JUL',data:'2026-07-03T19:00:00-03:00',hora:'19h',code1:'ar',time1:'Argentina',code2:'cv',time2:'Cabo Verde',status:'Agendado',estadio:'Miami',next:'Oitavas'},
  {id:'R32-16',fase:'dezesseisavos',dia:'03',mes:'JUL',data:'2026-07-03T22:30:00-03:00',hora:'22h30',code1:'co',time1:'Colômbia',code2:'gh',time2:'Gana',status:'Agendado',estadio:'Kansas City',next:'Oitavas'},

  {id:'R16-01',fase:'oitavas',dia:'04',mes:'JUL',data:'2026-07-04T14:00:00-03:00',hora:'14h',code1:'ca',time1:'Canadá',code2:'ma',time2:'Marrocos',status:'Agendado',estadio:'Philadelphia',next:'Quartas'},
  {id:'R16-02',fase:'oitavas',dia:'04',mes:'JUL',data:'2026-07-04T18:00:00-03:00',hora:'18h',code1:'py',time1:'Paraguai',code2:'fr',time2:'França',status:'Agendado',estadio:'Philadelphia',next:'Quartas'},
  {id:'R16-03',fase:'oitavas',dia:'05',mes:'JUL',data:'2026-07-05T17:00:00-03:00',hora:'17h',code1:'br',time1:'Brasil',code2:'no',time2:'Noruega',status:'Agendado',estadio:'Houston',next:'Quartas'},
  {id:'R16-04',fase:'oitavas',dia:'05',mes:'JUL',data:'2026-07-05T21:00:00-03:00',hora:'21h',time1:'Venc. México/Equador',time2:'Venc. Inglaterra/RD Congo',status:'Agendado',estadio:'Dallas',next:'Quartas'},
  {id:'R16-05',fase:'oitavas',dia:'06',mes:'JUL',data:'2026-07-06T16:00:00-03:00',hora:'16h',time1:'Venc. Portugal/Croácia',time2:'Venc. Espanha/Áustria',status:'Agendado',estadio:'Seattle',next:'Quartas'},
  {id:'R16-06',fase:'oitavas',dia:'06',mes:'JUL',data:'2026-07-06T21:00:00-03:00',hora:'21h',time1:'Venc. EUA/Bósnia',time2:'Venc. Bélgica/Senegal',status:'Agendado',estadio:'San Francisco Bay Area',next:'Quartas'},
  {id:'R16-07',fase:'oitavas',dia:'07',mes:'JUL',data:'2026-07-07T13:00:00-03:00',hora:'13h',time1:'Venc. Argentina/Cabo Verde',time2:'Venc. Austrália/Egito',status:'Agendado',estadio:'Atlanta',next:'Quartas'},
  {id:'R16-08',fase:'oitavas',dia:'07',mes:'JUL',data:'2026-07-07T17:00:00-03:00',hora:'17h',time1:'Venc. Suíça/Argélia',time2:'Venc. Colômbia/Gana',status:'Agendado',estadio:'Los Angeles',next:'Quartas'},

  {id:'QF-01',fase:'quartas',dia:'09',mes:'JUL',data:'2026-07-09T17:00:00-03:00',hora:'17h',time1:'Venc. Paraguai/França',time2:'Venc. Canadá/Marrocos',status:'Agendado',estadio:'Philadelphia',next:'Semifinal'},
  {id:'QF-02',fase:'quartas',dia:'10',mes:'JUL',data:'2026-07-10T16:00:00-03:00',hora:'16h',time1:'Venc. Portugal/Espanha',time2:'Venc. EUA/Bélgica',status:'Agendado',estadio:'Kansas City',next:'Semifinal'},
  {id:'QF-03',fase:'quartas',dia:'11',mes:'JUL',data:'2026-07-11T18:00:00-03:00',hora:'18h',time1:'Venc. Brasil/Noruega',time2:'Venc. México/Inglaterra',status:'Agendado',estadio:'Miami',next:'Semifinal'},
  {id:'QF-04',fase:'quartas',dia:'11',mes:'JUL',data:'2026-07-11T22:00:00-03:00',hora:'22h',time1:'Venc. Argentina/Austrália',time2:'Venc. Suíça/Colômbia',status:'Agendado',estadio:'Los Angeles',next:'Semifinal'},

  {id:'SF-01',fase:'semis',dia:'14',mes:'JUL',data:'2026-07-14T16:00:00-03:00',hora:'16h',time1:'Venc. QF-01',time2:'Venc. QF-02',status:'Agendado',estadio:'Dallas',next:'Final'},
  {id:'SF-02',fase:'semis',dia:'15',mes:'JUL',data:'2026-07-15T16:00:00-03:00',hora:'16h',time1:'Venc. QF-03',time2:'Venc. QF-04',status:'Agendado',estadio:'Atlanta',next:'Final'},
  {id:'TP-01',fase:'final',dia:'18',mes:'JUL',data:'2026-07-18T18:00:00-03:00',hora:'18h',time1:'Perd. SF-01',time2:'Perd. SF-02',status:'Agendado',estadio:'Miami',next:'3º lugar'},
  {id:'F-01',fase:'final',dia:'19',mes:'JUL',data:'2026-07-19T16:00:00-03:00',hora:'16h',time1:'Venc. SF-01',time2:'Venc. SF-02',status:'Agendado',estadio:'New York/New Jersey',next:'Campeão'}
];

let filtroMataMata='todos';

function teamLabelMata(code,nome){
  const isPlaceholder=!code || /^Venc\.|^Perd\.|^TBD|A definir/i.test(String(nome||''));
  if(isPlaceholder) return `<span class="knockout-team-name"><span>⌛</span><span>A DEFINIR</span></span>`;
  return `<span class="knockout-team-name">${flagImg(code,nome)}<span>${nome}</span></span>`;
}

function temPlacarMata(m){
  return m && m.g1!==null && m.g1!==undefined && m.g2!==null && m.g2!==undefined && !Number.isNaN(Number(m.g1)) && !Number.isNaN(Number(m.g2));
}

function vencedorMata(m){
  if(normalizarStatus(m.status)!=='Encerrado' || !temPlacarMata(m)) return '';
  if(Number(m.g1)>Number(m.g2)) return 'time1';
  if(Number(m.g2)>Number(m.g1)) return 'time2';
  if(Number.isFinite(Number(m.pen1)) && Number.isFinite(Number(m.pen2))){
    if(Number(m.pen1)>Number(m.pen2)) return 'time1';
    if(Number(m.pen2)>Number(m.pen1)) return 'time2';
  }
  return '';
}

function statusClassMata(m){
  const st=normalizarStatus(m.status);
  if(st==='Encerrado') return 'status-final';
  if(st==='Intervalo') return 'status-intervalo';
  if(st==='Ao vivo') return 'status-live';
  return 'status-agendado';
}

function statusTextoMata(m){
  const st=normalizarStatus(m.status);
  if(st==='Ao vivo') return m.min && String(m.min).toUpperCase()!=='AO VIVO' ? `${m.min}'` : 'AO VIVO';
  if(st==='Intervalo') return 'INTERVALO';
  if(st==='Encerrado') return 'ENCERRADO';
  return `${m.hora||'--'} BRT`;
}

function dataTimestampMata(valor){
  const dt=new Date(valor||'');
  const ts=dt.getTime();
  return Number.isFinite(ts)?ts:null;
}

function nomesCasamMata(m,j){
  const a=normalizarNomeTime(m.time1)===normalizarNomeTime(j.time1) && normalizarNomeTime(m.time2)===normalizarNomeTime(j.time2);
  const b=normalizarNomeTime(m.time1)===normalizarNomeTime(j.time2) && normalizarNomeTime(m.time2)===normalizarNomeTime(j.time1);
  return a||b;
}

function encontrarJogoMataPorApi(lista,j,usados){
  const direto=lista.find(m=>!usados.has(m.id) && nomesCasamMata(m,j));
  if(direto) return direto;

  const tsJ=dataTimestampMata(j.data);
  if(tsJ===null) return null;

  const candidatos=lista
    .filter(m=>!usados.has(m.id))
    .map(m=>({m,diff:Math.abs((dataTimestampMata(m.data)??0)-tsJ)}))
    .filter(x=>x.diff<=150*60*1000) // tolerância de 2h30 para horário oficial/API
    .sort((a,b)=>a.diff-b.diff);

  return candidatos.length?candidatos[0].m:null;
}

function aplicarEventoApiNoMata(alvo,j){
  const invertido=normalizarNomeTime(alvo.time1)===normalizarNomeTime(j.time2);
  const timeA=invertido?2:1;
  const timeB=invertido?1:2;

  alvo.status=normalizarStatus(j.status);
  alvo.hora=j.hora||alvo.hora;
  alvo.dia=j.dia||alvo.dia;
  alvo.mes=j.mes||alvo.mes;
  alvo.estadio=j.estadio||alvo.estadio;
  alvo.data=j.data||alvo.data;
  alvo.min=j.min||alvo.min||null;

  alvo.time1=timeA===1?(j.time1||alvo.time1):(j.time2||alvo.time1);
  alvo.time2=timeB===1?(j.time1||alvo.time2):(j.time2||alvo.time2);
  alvo.code1=timeA===1?(j.code1||j.bandeira1||alvo.code1):(j.code2||j.bandeira2||alvo.code1);
  alvo.code2=timeB===1?(j.code1||j.bandeira1||alvo.code2):(j.code2||j.bandeira2||alvo.code2);
  alvo.bandeira1=alvo.code1;
  alvo.bandeira2=alvo.code2;

  if(temPlacarOnline(j)){
    alvo.g1=invertido?Number(j.gols2):Number(j.gols1);
    alvo.g2=invertido?Number(j.gols1):Number(j.gols2);
  }
}

function atualizarMataMataComESPN(lista){
  if(!(dadosOnline && Array.isArray(dadosOnline.jogos))) return lista;
  const usados=new Set();
  const online=dadosOnline.jogos.filter(j=>{
    const dt=new Date(j.data||'');
    return !isNaN(dt) && dt>=new Date('2026-06-28T00:00:00-03:00') && dt<=new Date('2026-07-19T23:59:00-03:00');
  }).sort((a,b)=>new Date(a.data)-new Date(b.data));

  online.forEach(j=>{
    const alvo=encontrarJogoMataPorApi(lista,j,usados);
    if(!alvo) return;
    aplicarEventoApiNoMata(alvo,j);
    usados.add(alvo.id);
  });
  return lista;
}

function jogosMataMata(){
  return atualizarMataMataComESPN(KNOCKOUT_FALLBACK.map(j=>({...j}))).sort((a,b)=>new Date(a.data)-new Date(b.data));
}

function renderKnockoutCard(m){
  const v=vencedorMata(m);
  const pen1=Number.isFinite(Number(m.pen1))?`<span class="knockout-pen">Pên. ${m.pen1}</span>`:'';
  const pen2=Number.isFinite(Number(m.pen2))?`<span class="knockout-pen">Pên. ${m.pen2}</span>`:'';
  return `<div class="knockout-card ${m.id==='F-01'?'final-card':''}">
    <div class="knockout-meta"><span>${m.dia}/${m.mes} · ${m.hora||'--'} BRT</span><span class="knockout-tag">${m.id}</span></div>
    <div class="knockout-teams">
      <div class="knockout-team ${v==='time1'?'winner':''}">
        ${teamLabelMata(m.code1,m.time1)}
        <div class="knockout-score">${temPlacarMata(m)?m.g1:'-' }${pen1}</div>
      </div>
      <div class="knockout-team ${v==='time2'?'winner':''}">
        ${teamLabelMata(m.code2,m.time2)}
        <div class="knockout-score">${temPlacarMata(m)?m.g2:'-' }${pen2}</div>
      </div>
    </div>
    <div class="knockout-status">
      <span class="live-min ${statusClassMata(m)}">${statusTextoMata(m)}</span>
      <span class="knockout-next">${m.next||m.estadio||''}</span>
    </div>
  </div>`;
}

function filtrarMataMata(fase){
  filtroMataMata=fase||'todos';
  render();
}

/* ===== PROTÓTIPO VISUAL: renderização compacta do mata-mata ===== */
const BRACKET_ABBR={
  'za':'AFS','ca':'CAN','de':'ALE','py':'PAR','br':'BRA','jp':'JAP','nl':'HOL','ma':'MAR','ci':'CDM','no':'NOR','fr':'FRA','se':'SUE','mx':'MEX','ec':'EQU','gb-eng':'ING','cd':'RDC','be':'BEL','sn':'SEN','us':'EUA','ba':'BOS','es':'ESP','at':'AUT','pt':'POR','hr':'CRO','ch':'SUI','dz':'AGL','au':'AUS','eg':'EGI','ar':'ARG','cv':'CAB','co':'COL','gh':'GAN'
};
const BRACKET_SIDES=[
  {cls:'left',title:'Lado A',note:'',rounds:[
    {label:'Primeira fase',cls:'r32',ids:['R32-04','R32-01','R32-06','R32-02','R32-12','R32-11','R32-10','R32-09'],rows:[1,3,5,7,9,11,13,15]},
    {label:'Oitavas',cls:'r16',ids:['R16-01','R16-02','R16-05','R16-06'],rows:[2,6,10,14]},
    {label:'Quartas',cls:'qf',ids:['QF-01','QF-02'],rows:[4,12]},
    {label:'Semifinal',cls:'sf',ids:['SF-01'],rows:[8]}
  ]},
  {cls:'right',title:'Lado B',note:'',rounds:[
    {label:'Semifinal',cls:'sf',ids:['SF-02'],rows:[8]},
    {label:'Quartas',cls:'qf',ids:['QF-03','QF-04'],rows:[4,12]},
    {label:'Oitavas',cls:'r16',ids:['R16-03','R16-04','R16-07','R16-08'],rows:[2,6,10,14]},
    {label:'Primeira fase',cls:'r32',ids:['R32-03','R32-05','R32-07','R32-08','R32-15','R32-14','R32-13','R32-16'],rows:[1,3,5,7,9,11,13,15]}
  ]}
];
function siglaMata(code,nome){
  if(placeholderMata(code,nome)) return 'A DEFINIR';
  if(code && BRACKET_ABBR[code]) return BRACKET_ABBR[code];
  const n=String(nome||'');
  return n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'A DEFINIR';
}
function placeholderMata(code,nome){return !code || /^Venc\.|^Perd\.|^TBD|A definir/i.test(String(nome||''));}
function nomeCentroMata(m,lado){
  const nome=lado===1?m.time1:m.time2;
  const code=lado===1?m.code1:m.code2;
  return siglaMata(code,nome);
}
function renderMiniTeam(m,lado){
  const code=lado===1?m.code1:m.code2;
  const nome=lado===1?m.time1:m.time2;
  const score=lado===1?m.g1:m.g2;
  const pen=lado===1?m.pen1:m.pen2;
  const winner=vencedorMata(m)===(lado===1?'time1':'time2');
  const ph=placeholderMata(code,nome);
  const flag=ph?'<span class="placeholder-shield">◇</span>':flagImg(code,nome);
  const placar=temPlacarMata(m)?score:'–';
  const penTxt=Number.isFinite(Number(pen))?`<span class="mini-pen">(${pen})</span>`:'';
  return `<div class="mini-team ${winner?'winner':''}" title="${nome||'A definir'}">
    <span class="mini-name">${flag}<span class="mini-abbr">${siglaMata(code,nome)}</span></span>
    <span class="mini-score">${placar}${penTxt}</span>
  </div>`;
}
function renderMiniMatch(m,row){
  if(!m) return '';
  const status=normalizarStatus(m.status);
  const live=status==='Ao vivo';
  const intervalo=status==='Intervalo';
  const cls=status==='Encerrado'?'is-final':live?'is-live':intervalo?'is-interval':'';
  const badge=live?`<span class="mini-live-badge">${m.min && String(m.min).toUpperCase()!=='AO VIVO'?m.min+"'":'AO VIVO'}</span>`:intervalo?`<span class="mini-live-badge interval">INTERVALO</span>`:'';
  return `<div class="mini-match ${cls}" style="grid-row:${row} / span 2" title="${m.time1||'A definir'} x ${m.time2||'A definir'}">
    ${badge}
    ${renderMiniTeam(m,1)}
    ${renderMiniTeam(m,2)}
  </div>`;
}
function renderBracketSide(side,map){
  return `<div class="bracket-side ${side.cls}">
    <div class="bracket-side-head"><b>${side.title}</b>${side.note?`<span>${side.note}</span>`:''}</div>
    <div class="side-grid">
      ${side.rounds.map(round=>`<div class="round-col ${round.cls}">
        <div class="round-name">${round.label}</div>
        ${round.ids.map((id,i)=>renderMiniMatch(map[id],round.rows[i])).join('')}
      </div>`).join('')}
    </div>
  </div>`;
}
function renderCenterCard(m,tipo){
  const titulo=tipo==='final'?'Final':'Disputa 3º lugar';
  const trofeu=tipo==='final'?'🏆':'🥉';
  const classe=tipo==='final'?'center-final-card':'center-third-card';
  const st=normalizarStatus(m?.status);
  const statusExtra=(st==='Ao vivo'||st==='Intervalo'||st==='Encerrado')
    ? `<div class="center-status ${statusClassMata(m)}">${statusTextoMata(m)}</div>`
    : '';
  return `<div class="${classe}">
    <div class="center-title">${titulo}</div>
    ${tipo==='final'?`<div class="center-trophy">${trofeu}</div>`:''}
    <div class="center-match-teams"><span>${nomeCentroMata(m,1)}</span><span class="versus">x</span><span>${nomeCentroMata(m,2)}</span></div>
    <div class="center-date">${m.dia}/${m.mes} · ${m.hora||'--'} BRT</div>
    ${statusExtra}
  </div>`;
}
function renderVisualBracket(){
  const jogos=jogosMataMata();
  const map={};
  jogos.forEach(j=>map[j.id]=j);
  return `<div class="knockout-visual">
    <div class="knockout-visual-top">
      <div>
        <h3>Chaveamento visual</h3>
      </div>
      <div class="knockout-legend"><span><i class="legend-dot"></i>Classificado</span><span><i class="legend-dot pending"></i>A definir</span></div>
    </div>
    <div class="visual-bracket-main">
      ${renderBracketSide(BRACKET_SIDES[0],map)}
      <div class="center-column">
        ${renderCenterCard(map['F-01'],'final')}
        ${renderCenterCard(map['TP-01'],'third')}
      </div>
      ${renderBracketSide(BRACKET_SIDES[1],map)}
    </div>
  </div>`;
}
function renderKnockout(){
  const jogos=jogosMataMata();
  const botoes=`<div class="knockout-toolbar">
    <div class="knockout-filters">
      <button class="knockout-filter ${filtroMataMata==='todos'?'active':''}" onclick="filtrarMataMata('todos')">Chave visual</button>
      ${KNOCKOUT_FASES.map(f=>`<button class="knockout-filter ${filtroMataMata===f[0]?'active':''}" onclick="filtrarMataMata('${f[0]}')">${f[1]}</button>`).join('')}
    </div>
  </div>`;
  if(filtroMataMata==='todos') return botoes+renderVisualBracket();
  const fase=KNOCKOUT_FASES.find(f=>f[0]===filtroMataMata);
  const cards=jogos.filter(j=>j.fase===filtroMataMata);
  return botoes+`<div class="phase-grid-preview">${cards.length?cards.map(renderKnockoutCard).join(''):`<div class="knockout-empty">Nenhum jogo nesta fase ainda.</div>`}</div>`;
}


function render(){
  const groupsEl = document.getElementById('groups');
  const matchesEl = document.getElementById('matches');
  const standingsEl = document.getElementById('standings');
  const knockoutEl = document.getElementById('knockout');
  const stadiumsEl = document.getElementById('stadiums');

  // GRUPOS
  if(groupsEl){
    groupsEl.innerHTML = grupos.map(g=>`
      <div class="card">
        <div class="group-head">GRUPO ${g[0]}</div>
        ${g[1].map(t=>`<div class="team" onclick="abrirSel('${t[1]}','${t[0]}')">${teamLabel(t[0],t[1])}</div>`).join('')}
      </div>`).join('');
  }

  // CALENDÁRIO
  if(matchesEl){
    try{
      matchesEl.innerHTML = jogos.map((j,i)=>{
        const r=resultado(i);
        const cls=r.status==='ao vivo'?' live':r.status==='intervalo'?' live':r.status==='final'?' final':'';
        return `<div class="match${cls}">
          <div class="date"><b>${j[0]}</b><small>${j[1]}</small></div>
          <div class="teams">
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
              ${teamLabel(j[3],j[4])} <span style="color:var(--muted)">vs</span> ${teamLabel(j[5],j[6])}
            </div>
            <div class="meta">🏟 ${j[7]} · ${j[8]}</div>
          </div>
          ${placarChip(i)}
        </div>`;
      }).join('');
    }catch(e){
      console.error('Erro ao renderizar calendário:', e);
      matchesEl.innerHTML = `<div class="card">Não foi possível carregar o calendário agora.</div>`;
    }
  }

  // CLASSIFICAÇÃO — com fallback para nunca ficar vazia
  if(standingsEl){
    try{
      if(dadosOnline && dadosOnline.classificacao){
        try{
          standingsEl.innerHTML = renderStandingsOnline(dadosOnline.classificacao, dadosOnline.atualizadoEm);
        }catch(eOnline){
          console.warn('Classificação online falhou, usando base local:', eOnline);
          const classif=calcularClassificacao();
          standingsEl.innerHTML = grupos.map(g=>`
            <div class="tablewrap">
              <div class="table-title"><span>GRUPO ${g[0]}</span></div>
              <table>
                <thead><tr><th>#</th><th>Seleção</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead>
                <tbody>
                  ${(classif[g[0]]||[]).map((t,i)=>`<tr class="${t.live?'row-live ':''}${i<2?'row-zone':''}" onclick="abrirSel('${t.nome}','${t.code}')">
                    <td class="pos">${i+1}</td>
                    <td>${teamLabel(t.code,t.nome)}${t.live?' <span class="live-min status-live">AO VIVO</span>':''}</td>
                    <td>${t.j}</td><td>${t.v}</td><td>${t.e}</td><td>${t.d}</td><td>${t.gp}</td><td>${t.gc}</td>
                    <td>${t.sg>0?'+':''}${t.sg}</td><td><span class="badge">${t.pts}</span></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>`).join('');
        }
      }else{
        const classif=calcularClassificacao();
        standingsEl.innerHTML = grupos.map(g=>`
          <div class="tablewrap">
            <div class="table-title"><span>GRUPO ${g[0]}</span></div>
            <table>
              <thead><tr><th>#</th><th>Seleção</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead>
              <tbody>
                ${(classif[g[0]]||[]).map((t,i)=>`<tr class="${t.live?'row-live ':''}${i<2?'row-zone':''}" onclick="abrirSel('${t.nome}','${t.code}')">
                  <td class="pos">${i+1}</td>
                  <td>${teamLabel(t.code,t.nome)}${t.live?' <span class="live-min status-live">AO VIVO</span>':''}</td>
                  <td>${t.j}</td><td>${t.v}</td><td>${t.e}</td><td>${t.d}</td><td>${t.gp}</td><td>${t.gc}</td>
                  <td>${t.sg>0?'+':''}${t.sg}</td><td><span class="badge">${t.pts}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>`).join('');
      }
    }catch(e){
      console.error('Erro ao renderizar classificação:', e);
      const classif=classificacaoZerada();
      standingsEl.innerHTML = grupos.map(g=>`
        <div class="tablewrap">
          <div class="table-title"><span>GRUPO ${g[0]}</span></div>
          <table>
            <thead><tr><th>#</th><th>Seleção</th><th>J</th><th>V</th><th>E</th><th>D</th><th>GP</th><th>GC</th><th>SG</th><th>Pts</th></tr></thead>
            <tbody>
              ${(classif[g[0]]||[]).map((t,i)=>`<tr class="${i<2?'row-zone':''}" onclick="abrirSel('${t.nome}','${t.code}')">
                <td class="pos">${i+1}</td>
                <td>${teamLabel(t.code,t.nome)}</td>
                <td>${t.j}</td><td>${t.v}</td><td>${t.e}</td><td>${t.d}</td><td>${t.gp}</td><td>${t.gc}</td>
                <td>${t.sg>0?'+':''}${t.sg}</td><td><span class="badge">${t.pts}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`).join('');
    }
  }


  // MATA-MATA
  if(knockoutEl){
    try{
      knockoutEl.innerHTML = renderKnockout();
    }catch(e){
      console.error('Erro ao renderizar mata-mata:', e);
      knockoutEl.innerHTML = `<div class="card" style="padding:20px">Não foi possível carregar o mata-mata agora.</div>`;
    }
  }

  // ESTÁDIOS
  if(stadiumsEl){
    try{
      stadiumsEl.innerHTML = estadios.map((e,i)=>`
        <div class="card stadium" onclick="abrirEstadio(${i})">
          <div class="stadium-img-wrap">
            <div class="stadium-name-banner">${e[0]}</div>
          </div>
          <div class="stadium-body">
            <h3>${e[0]}</h3>
            <p class="meta">📍 ${e[1]}</p>
            <div class="tags">
              <span class="tag tag-green"><span class="tag-ico">🏟️</span>${e[2]}</span>
              <span class="tag tag-blue"><span class="tag-ico">🗓️</span>${e[3]}</span>
              <span class="tag tag-gold"><span class="tag-ico">⭐</span>${e[4]}</span>
            </div>
          </div>
        </div>`).join('');
    }catch(e){
      console.error('Erro ao renderizar estádios:', e);
      stadiumsEl.innerHTML = `<div class="card" style="padding:20px">Não foi possível carregar os estádios agora.</div>`;
    }
  }

}async function sincronizarPlacares(manual=false){
  try{
    dadosOnline=await buscarESPN();
    ultimaAtualizacao=new Date();
    render();
    if(manual) alert('Placares atualizados pela ESPN.');
    return;
  }catch(eESPN){
    console.warn('Falha ao buscar ESPN, usando fallback/API antiga:', eESPN);
  }

  if(!SCORE_FEED_URL){
    aplicarFallbackAoVivo();
    if(manual) alert('Não consegui buscar os dados ao vivo agora. O site está usando o fallback local.');
    render();
    return;
  }

  try{
    const res=await fetch(SCORE_FEED_URL,{cache:'no-store'});
    const data=await res.json();

    if(data && Array.isArray(data.jogos) && data.classificacao){
      if(data && Array.isArray(data.jogos)) data.jogos=normalizarJogosOnline(data.jogos);
      dadosOnline=data;
      ultimaAtualizacao=new Date();
      try{render();}catch(e){console.error(e);dadosOnline=null;render();}
      if(manual) alert('Dados online carregados com sucesso!');
      return;
    }

    if(data && Array.isArray(data.matches)){
      data.matches.forEach(m=>{if(Number.isInteger(m.id))placares[m.id]={status:m.status||'agendado',g1:m.g1,g2:m.g2,min:m.min||null};});
      salvarPlacares(); ultimaAtualizacao=new Date(); render();
      if(manual) alert('Placares sincronizados com sucesso!');
      return;
    }

    if(manual) alert('A API respondeu, mas o formato não parece ser o esperado.');
  }
  catch(e){
    console.error(e);
    if(manual) alert('Não consegui buscar a API agora. O site usará o fallback local.');
  }
}
setInterval(()=>sincronizarPlacares(false),ESPN_AUTO_REFRESH_MS);
let modoLogin=true;
function getUsuarios(){return JSON.parse(localStorage.getItem('copa26_usuarios')||'{}');}
function salvarUsuarios(u){localStorage.setItem('copa26_usuarios',JSON.stringify(u));}
function verSenha(id,btn){
  const el=document.getElementById(id);
  if(el.type==='password'){
    el.type='text';
    btn.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
  }else{
    el.type='password';
    btn.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  }
}
function toggleCadastro(){
  modoLogin=!modoLogin;
  document.getElementById('login-title').textContent=modoLogin?'Acessar portal':'Criar conta';
  document.getElementById('login-subtitle').textContent=modoLogin?'Informe seus dados de acesso.':'Preencha para se cadastrar.';
  document.getElementById('campo-pass2').style.display=modoLogin?'none':'block';
  document.querySelector('.btn-main').textContent=modoLogin?'Entrar':'Criar conta';
  document.getElementById('login-toggle-text').textContent=modoLogin?'Não tem conta?':'Já tem conta?';
  document.getElementById('btn-toggle-modo').textContent=modoLogin?'Cadastrar':'Entrar';
  document.getElementById('login-erro').style.display='none';
}
function mostrarErroLogin(msg){const el=document.getElementById('login-erro');el.textContent=msg;el.style.display='block';}
function loginAction(){
  const user=document.getElementById('login-user').value.trim();
  const pass=document.getElementById('login-pass').value;
  if(!user||!pass){mostrarErroLogin('Preencha usuário e senha.');return;}
  if(modoLogin){
    const usuarios=getUsuarios();
    if(!usuarios[user]){mostrarErroLogin('Usuário não encontrado.');return;}
    if(usuarios[user].senha!==pass){mostrarErroLogin('Senha incorreta.');return;}
    entrarDashboard(user);
  }else{
    const pass2=document.getElementById('login-pass2').value;
    if(pass!==pass2){mostrarErroLogin('As senhas não coincidem.');return;}
    if(!/^[A-Z]{4}[0-9]{2}$/.test(pass)){mostrarErroLogin('Senha inválida. Use exatamente 4 letras maiúsculas seguidas de 2 números (ex: COPA26).');return;}
    const usuarios=getUsuarios();
    if(usuarios[user]){mostrarErroLogin('Usuário já existe.');return;}
    usuarios[user]={senha:pass,criado:new Date().toLocaleString('pt-BR')};
    salvarUsuarios(usuarios);
    // Salva a senha no histórico do gerador (aparece quando apertar H)
    ultimoId++;
    const forca=analisarForcaPython(pass);
    senhasDB.unshift({id:ultimoId,senha:pass,forca:forca,data_hora:new Date().toLocaleString('pt-BR')});
    salvarBancoSenhas();
    alert('Conta criada! Sua senha está no histórico do gerador (aperte H para ver).');
    toggleCadastro();
  }
}
function entrarDashboard(u){
  document.getElementById('screen-login').style.display='none';
  topbar.style.display='flex';
  document.getElementById('screen-dashboard').style.display='block';
  rodape.style.display='block';
  av.textContent=u.slice(0,2).toUpperCase();
  un.textContent=u;
  render();sincronizarPlacares(false);
  document.addEventListener('keydown',e=>{if((e.key==='h'||e.key==='H')&&!document.body.classList.contains('hacked'))hack()});
}
function login(){loginAction();}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&screen_login_visible())loginAction();if(e.key==='Escape'){modal.classList.remove('open');modalbox.className='modalbox';}});
function screen_login_visible(){return document.getElementById('screen-login').style.display!=='none'}
function tab(x){
  ['grupos','calendario','classificacao','matamata','estadios'].forEach(k=>{
    document.getElementById('s-'+k)?.classList.toggle('active',k===x);
    document.getElementById('t-'+k)?.classList.toggle('active',k===x);
    document.getElementById('n-'+k)?.classList.toggle('active',k===x);
  });
  if(x==='classificacao' || x==='matamata' || x==='estadios') render();
}

function renderConvocado(nomeSelecao,nome,idx){
  return `<div class="official-player">
    <span class="official-shirt">${camisaSVG(nomeSelecao,idx+1,true)}</span>
    <b>${nome}</b>
  </div>`;
}

function renderGrupoConvocados(nomeSelecao,titulo,lista,offset){
  return `<div class="official-role-card">
    <h4>${titulo}<span>${lista.length}</span></h4>
    <div class="official-player-list">
      ${lista.map((j,i)=>renderConvocado(nomeSelecao,j,offset+i)).join('')}
    </div>
  </div>`;
}

function abrirSel(nome,flag){
  const dados = convocadosOficiais[nome] || convocadosOficiais[nome.replace('Rep. Dem. do Congo','RD Congo')] || convocadosOficiais[nome.replace('Bósnia e Herzegovina','Bósnia')];
  modalbox.className='modalbox official-squad-modal';

  if(!dados){
    modalbox.innerHTML=`<div class="official-head">
      <div class="official-title">${flag?flagImg(flag,nome,'big'):''}<div><h3>${nome}</h3><p>Lista oficial ainda não cadastrada no arquivo.</p></div></div>
      <button class="close" onclick="modal.classList.remove('open');modalbox.className='modalbox'">Fechar</button>
    </div>`;
    modal.classList.add('open');
    return;
  }

  const entradas = Object.entries(dados);
  let total = entradas.reduce((s,[_,arr])=>s+arr.length,0);
  let offset = 0;
  const cards = entradas.map(([titulo,lista])=>{
    const card = renderGrupoConvocados(nome,titulo,lista,offset);
    offset += lista.length;
    return card;
  }).join('');

  modalbox.innerHTML=`<div class="official-head">
    <div class="official-title">
      ${flag?flagImg(flag,nome,'big'):''}
      <span class="official-kit-badge">${camisaSVG(nome,'',false)}</span>
      <div><h3>${nome}</h3><p>Lista oficial de convocados para a Copa do Mundo 2026</p><span class="official-kit-label">👕 Camisa da seleção</span></div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end">
      <span class="official-count">${total} convocados</span>
      <button class="close" onclick="modal.classList.remove('open');modalbox.className='modalbox'">Fechar</button>
    </div>
  </div>
  <div class="official-groups">${cards}</div>
  `;
  modal.classList.add('open');
}

function paisEstadio(cidade){
  if(cidade.includes('México')) return '🇲🇽 México';
  if(cidade.includes('Canadá')) return '🇨🇦 Canadá';
  return '🇺🇸 Estados Unidos';
}
function abrirEstadio(i){
  const e = estadios[i];
  if(!e) return;
  modalbox.className='modalbox official-squad-modal';
  modalbox.innerHTML = `
    <div class="estadio-modal-img stadium-img-wrap">
      <div class="stadium-name-banner">${e[0]}</div>
    </div>
    <div class="estadio-modal-title">
      <div>
        <h3>${e[0]}</h3>
        <p style="color:#607866;font-weight:700;margin-top:4px">📍 ${e[1]} · ${paisEstadio(e[1])}</p>
      </div>
      <button class="close" onclick="modal.classList.remove('open');modalbox.className='modalbox'">Fechar</button>
    </div>
    <div class="estadio-info-grid">
      <div class="estadio-info-card"><b>🏟️ ${e[2]}</b><span>capacidade</span></div>
      <div class="estadio-info-card"><b>🗓️ ${e[3]}</b><span>partidas</span></div>
      <div class="estadio-info-card"><b>⭐ ${e[4]}</b><span>destaque</span></div>
    </div>
    `;
  modal.classList.add('open');
}

function hack(){document.body.classList.add('hacked');document.getElementById('scan-lines').style.display='block';setTimeout(()=>document.getElementById('notif-hack').style.display='block',250)}
function irGerador(){document.getElementById('notif-hack').style.display='none';topbar.style.display='none';rodape.style.display='none';document.getElementById('screen-dashboard').style.display='none';document.body.classList.remove('hacked');document.getElementById('screen-gerador').style.display='block';renderSenhas();}
let senhasDB=JSON.parse(localStorage.getItem('senhas_db_python_site')||'[]');
let selectedSenhaId=null;
let ultimoId=Number(localStorage.getItem('senhas_db_python_site_ultimo_id')||'0');

const QTD_LETRAS=26;
const QTD_NUMEROS=10;
const total_senhas=(QTD_LETRAS**4)*(QTD_NUMEROS**2);

function salvarBancoSenhas(){
  localStorage.setItem('senhas_db_python_site',JSON.stringify(senhasDB));
  localStorage.setItem('senhas_db_python_site_ultimo_id',String(ultimoId));
}

function dataHoraAtual(){
  return new Date().toLocaleString('pt-BR');
}

function gerarSenhaPython(){
  const letras='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numeros='0123456789';
  let s='';
  for(let i=0;i<4;i++) s+=letras[Math.floor(Math.random()*letras.length)];
  for(let i=0;i<2;i++) s+=numeros[Math.floor(Math.random()*numeros.length)];
  return s;
}

function analisarForcaPython(senha){
  senha=String(senha||'').trim();

  if(senha.length!==6) return 'Inválida';

  // Aceita letras maiúsculas e minúsculas na análise manual.
  // Para calcular repetição e sequência, o sistema compara tudo em maiúsculo.
  const letrasOriginal=senha.slice(0,4);
  const letras=letrasOriginal.toUpperCase();
  const numeros=senha.slice(4);

  if(!(/^[A-Z]+$/.test(letras) && /^[0-9]+$/.test(numeros))){
    return 'Inválida';
  }

  const letrasUnicas=new Set(letras).size;
  const numerosIguais=numeros[0]===numeros[1];

  const sequenciaLetras=
    Math.abs(letras.charCodeAt(0)-letras.charCodeAt(1))<=1 ||
    Math.abs(letras.charCodeAt(1)-letras.charCodeAt(2))<=1 ||
    Math.abs(letras.charCodeAt(2)-letras.charCodeAt(3))<=1;

  const sequenciaNumeros=Math.abs(Number(numeros[0])-Number(numeros[1]))<=1;

  const penalidades=[
    letrasUnicas<=2,
    numerosIguais,
    sequenciaLetras,
    sequenciaNumeros
  ].filter(Boolean).length;

  if(letrasUnicas===4 && penalidades===0) return 'Forte';
  if(penalidades<=1) return 'Média';
  return 'Fraca';
}

function classeForcaPython(forca){
  if(forca==='Forte') return 'forca-forte';
  if(forca==='Média') return 'forca-media';
  if(forca==='Fraca') return 'forca-fraca';
  return 'forca-invalida';
}

function salvarSenhaPython(senha,forca){
  ultimoId++;
  senhasDB.unshift({
    id:ultimoId,
    senha,
    forca,
    data_hora:dataHoraAtual()
  });
  salvarBancoSenhas();
}

function renderSenhas(){
  const body=document.getElementById('gbody');
  if(!body) return;

  if(!senhasDB.length){
    body.innerHTML='<tr><td colspan="5">Nenhuma senha gerada.</td></tr>';
    return;
  }

  body.innerHTML=senhasDB.map(r=>`
    <tr data-id="${r.id}" class="${r.id===selectedSenhaId?'selected':''}" onclick="selecionarSenha(${r.id})">
      <td>${r.id}</td>
      <td class="senha-cell">${r.senha}</td>
      <td class="${classeForcaPython(r.forca)}">${r.forca}</td>
      <td>${r.data_hora}</td>
      <td><button type="button" class="btn-usar-senha" data-senha="${r.senha}">USAR</button></td>
    </tr>
  `).join('');
}

function gerar(){
  const senha=gerarSenhaPython();
  const forca=analisarForcaPython(senha);
  document.getElementById('senha').textContent=senha;
  document.getElementById('forca-gerada').textContent='Força: '+forca;
  salvarSenhaPython(senha,forca);
  selectedSenhaId=senhasDB[0].id;
  renderSenhas();
}

function analisarManual(){
  const entrada=document.getElementById('entrada-manual');
  const senha=entrada.value.trim();

  const forca=analisarForcaPython(senha);
  document.getElementById('resultado-analise').textContent='Força: '+forca;

  if(forca!=='Inválida'){
    salvarSenhaPython(senha,forca);
    selectedSenhaId=senhasDB[0].id;
    renderSenhas();
  }
}

function selecionarSenha(id){
  selectedSenhaId=id;
  renderSenhas();
}

document.addEventListener('click',function(e){
  const btn=e.target.closest('.btn-usar-senha');
  if(!btn) return;
  e.preventDefault();
  e.stopPropagation();
  usar(btn.dataset.senha);
});

function deletarSelecionada(){
  if(!selectedSenhaId){
    alert('Selecione uma senha para deletar.');
    return;
  }
  senhasDB=senhasDB.filter(r=>r.id!==selectedSenhaId);
  selectedSenhaId=null;
  salvarBancoSenhas();
  renderSenhas();
}

function usar(s){
  document.getElementById('screen-found').style.display='flex';
  document.getElementById('found').textContent=s;
}

function voltar(){
  document.getElementById('screen-found').style.display='none';
  document.getElementById('screen-gerador').style.display='none';
  document.getElementById('scan-lines').style.display='none';
  topbar.style.display='flex';
  rodape.style.display='block';
  document.getElementById('screen-dashboard').style.display='block';
}
