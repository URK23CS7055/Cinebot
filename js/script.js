/* ── CineBot — AI Movie Recommender ── */

// ── DATA ──────────────────────────────────────────────────────────────
const TMDB = 'https://image.tmdb.org/t/p/w342';

const LANG_MAP = {
  tamil:'ta', kollywood:'ta', 'tamil cinema':'ta',
  hindi:'hi', bollywood:'hi', 'hindi cinema':'hi',
  telugu:'te', tollywood:'te', 'telugu cinema':'te',
  malayalam:'ml', mollywood:'ml',
  kannada:'kn', sandalwood:'kn',
  korean:'ko', 'k-cinema':'ko', 'k cinema':'ko',
  japanese:'ja', 'j-cinema':'ja', anime:'ja',
  chinese:'zh', 'c-cinema':'zh', mandarin:'zh',
  french:'fr', english:'en', hollywood:'en', american:'en',
  spanish:'es', german:'de',
};

const GENRE_MAP = {
  action:'Action', fight:'Action', war:'Action', combat:'Action',
  comedy:'Comedy', funny:'Comedy', humor:'Comedy', laugh:'Comedy', hilarious:'Comedy',
  romance:'Romance', love:'Romance', romantic:'Romance',
  drama:'Drama', emotional:'Drama', family:'Drama',
  thriller:'Thriller', suspense:'Thriller', mystery:'Thriller',
  horror:'Horror', scary:'Horror', ghost:'Horror', spooky:'Horror',
  'sci-fi':'Sci-Fi', scifi:'Sci-Fi', science:'Sci-Fi', 'science fiction':'Sci-Fi', space:'Sci-Fi', future:'Sci-Fi',
  animation:'Animation', animated:'Animation', cartoon:'Animation', anime:'Animation',
  fantasy:'Fantasy', magic:'Fantasy', mythological:'Fantasy',
  crime:'Crime', gangster:'Crime', 'mob':'Crime',
  sports:'Sports', cricket:'Sports', football:'Sports', wrestling:'Sports',
  family:'Family', kids:'Family', children:'Family',
};

const MOOD_MAP = {
  'feel good':'Feel-Good', happy:'Feel-Good', fun:'Feel-Good',
  'mind bending':'Mind-Bending', 'mind-bending':'Mind-Bending', twist:'Mind-Bending', confusing:'Mind-Bending', complex:'Mind-Bending',
  sad:'Heart-Breaking', 'heart breaking':'Heart-Breaking', cry:'Heart-Breaking', emotional:'Heart-Breaking',
  epic:'Epic & Grand', grand:'Epic & Grand', big:'Epic & Grand',
  nostalgic:'Nostalgic', classic:'Nostalgic', old:'Nostalgic',
  suspenseful:'Suspenseful', tense:'Suspenseful', thrilling:'Suspenseful',
  'laugh out loud':'Laugh-Out-Loud', hilarious:'Laugh-Out-Loud', comedy:'Laugh-Out-Loud',
  inspiring:'Inspiring', motivation:'Inspiring', motivational:'Inspiring',
  dark:'Dark & Gritty', gritty:'Dark & Gritty', intense:'Dark & Gritty', violent:'Dark & Gritty',
  light:'Lighthearted', breezy:'Lighthearted', easy:'Lighthearted',
  romantic:'Romantic', love:'Romantic',
  thought:'Thought-Provoking', 'thought provoking':'Thought-Provoking', meaningful:'Thought-Provoking',
};

const MOVIES = [



  // TAMIL
  {l:'ta',t:'Vikram',            y:2022,g:['Action','Thriller','Crime'],   r:8.4,d:'2h 55m',dir:'Lokesh Kanagaraj',  desc:'A covert agent investigates masked killers — uncovering a conspiracy rooted in his own deadly past.',           m:['Suspenseful','Epic & Grand'],           p:'images/vikram_2022.jpg'},
  {l:'ta',t:'96',                y:2018,g:['Romance','Drama'],             r:8.5,d:'2h 38m',dir:'C. Prem Kumar',      desc:'Two school sweethearts reunite after 22 years and revisit an untold love story.',                             m:['Nostalgic','Heart-Breaking','Romantic'],p:'images/96_2018.jpg'},
  {l:'ta',t:'Kaithi',            y:2019,g:['Action','Thriller'],           r:8.5,d:'2h 25m',dir:'Lokesh Kanagaraj',  desc:'A prisoner just released must save poisoned cops before dawn.',                                               m:['Suspenseful','Epic & Grand'],           p:'images/kaithi_2019.jpg'},
  {l:'ta',t:'Super Deluxe',      y:2019,g:['Drama','Thriller'],            r:8.3,d:'2h 56m',dir:'T. Kumararaja',      desc:'Four interwoven stories explore identity and morality across one chaotic night in Tamil Nadu.',               m:['Mind-Bending','Dark & Gritty'],         p:'images/super_deluxe_2019.jpg'},
  {l:'ta',t:'Master',            y:2021,g:['Action','Thriller','Drama'],   r:7.7,d:'2h 59m',dir:'Lokesh Kanagaraj',  desc:'An alcoholic professor clashes with a ruthless crime lord at a juvenile facility.',                           m:['Epic & Grand','Inspiring'],            p:'images/master_2021.jpg'},
  {l:'ta',t:'Jailer',            y:2023,g:['Action','Thriller','Drama'],   r:7.3,d:'2h 48m',dir:'Nelson Dilipkumar', desc:'A retired jailer returns to action when his son is taken captive by criminals.',                              m:['Epic & Grand','Feel-Good'],            p:'images/jailer_2023.jpg'},
  {l:'ta',t:'Leo',               y:2023,g:['Action','Crime','Thriller'],   r:7.2,d:'2h 44m',dir:'Lokesh Kanagaraj',  desc:'A peaceful café owner with a violent hidden past is pulled back into danger.',                              m:['Dark & Gritty','Suspenseful'],         p:'images/leo_2023.jpg'},
  {l:'ta',t:'Amaran',            y:2024,g:['Drama','Action'],              r:8.5,d:'2h 50m',dir:'Rajkumar Periasamy',desc:'The true story of Major Mukund Varadarajan, a soldier who gave his life for India.',                       m:['Inspiring','Heart-Breaking'],          p:'images/amaran_2024.jpg'},
  {l:'ta',t:'Mersal',            y:2017,g:['Action','Drama','Thriller'],   r:7.9,d:'2h 47m',dir:'Atlee',             desc:'A magician seeks revenge against a corrupt doctor — playing three roles.',                                    m:['Epic & Grand','Inspiring'],            p:'images/mersal_2017.jpg'},
  {l:'ta',t:'GOAT',              y:2024,g:['Action','Sci-Fi','Thriller'],  r:6.5,d:'2h 52m',dir:'Venkat Prabhu',     desc:'A special forces veteran faces a mission involving a younger version of himself.',                            m:['Epic & Grand','Mind-Bending'],         p:'images/goat_2024.jpg'},
  {l:'ta',t:'Coolie',            y:2025,g:['Action','Thriller'],           r:7.8,d:'2h 55m',dir:'Lokesh Kanagaraj',  desc:'A luggage porter with an extraordinary hidden past dismantles a powerful arms syndicate.',                     m:['Epic & Grand','Suspenseful'],          p:'images/coolie_2025.jpg'},
  {l:'ta',t:'Thug Life',         y:2025,g:['Action','Crime','Drama'],      r:8.0,d:'2h 45m',dir:'Mani Ratnam',       desc:'A veteran gangster returns to reclaim his empire in a story of loyalty and betrayal.',                        m:['Dark & Gritty','Epic & Grand'],        p:'images/thug_life_2025.jpg'},
  {l:'ta',t:'Vada Chennai',      y:2018,g:['Crime','Drama','Action'],      r:8.4,d:'2h 44m',dir:'Vetrimaaran',       desc:'A young carrom champion is sucked into the brutal underworld of North Chennai.',                            m:['Dark & Gritty','Epic & Grand'],        p:'images/vada_chennai_2018.jpg'},
  {l:'ta',t:'Asuran',            y:2019,g:['Action','Drama'],              r:8.4,d:'2h 21m',dir:'Vetrimaaran',       desc:'A farmer survives a powerful landlord\'s wrath after his son commits a desperate act.',                       m:['Dark & Gritty','Heart-Breaking'],      p:'images/asuran_2019.jpg'},
  {l:'ta',t:'Pariyerum Perumal', y:2018,g:['Drama'],                      r:8.7,d:'2h 34m',dir:'Mari Selvaraj',     desc:'A law student from a lower caste confronts brutal discrimination on his path to dignity.',                    m:['Heart-Breaking','Thought-Provoking'], p:'images/pariyerum_perumal_2018.jpg'},
  {l:'ta',t:'Ratsasan',          y:2018,g:['Thriller','Crime'],            r:8.3,d:'2h 50m',dir:'Ram Kumar',         desc:'A rookie cop races to stop a serial killer who targets schoolgirls.',                                        m:['Suspenseful','Dark & Gritty'],         p:'images/ratsasan_2018.jpg'},
  {l:'ta',t:'Maanaadu',          y:2021,g:['Sci-Fi','Action','Thriller'],  r:8.3,d:'2h 27m',dir:'Venkat Prabhu',    desc:'A man and a police officer are trapped in a deadly time loop only one can break.',                           m:['Mind-Bending','Suspenseful'],          p:'images/maanaadu_2021.jpg'},
  {l:'ta',t:'Ponniyin Selvan: I',y:2022,g:['Action','Drama'],             r:7.6,d:'2h 47m',dir:'Mani Ratnam',       desc:'An emissary crosses the Chola kingdom with a message that could change who rules.',                          m:['Epic & Grand','Suspenseful'],          p:'images/ponniyin_selvan_i_2022.jpg'},
  {l:'ta',t:'Anbe Sivam',        y:2003,g:['Drama','Comedy'],              r:8.6,d:'2h 40m',dir:'Sundar C.',         desc:'Two strangers with opposing worldviews bond on a road trip that changes both forever.',                        m:['Thought-Provoking','Heart-Breaking'],  p:'images/anbe_sivam_2003.jpg'},
  {l:'ta',t:'Baasha',            y:1995,g:['Action','Drama'],              r:8.3,d:'2h 25m',dir:'Suresh Krissna',    desc:'An ordinary auto driver conceals a violent past that demands to surface.',                                    m:['Epic & Grand','Nostalgic'],            p:'images/baasha_1995.jpg'},
  {l:'ta',t:'Vinnaithaandi Varuvaayaa',y:2010,g:['Romance','Drama'],      r:8.1,d:'2h 35m',dir:'Gautham Menon',     desc:'A passionate young man falls deeply in love with a girl whose family forbids their union.',                   m:['Heart-Breaking','Romantic','Nostalgic'],p:'images/vinnaithaandi_varuvaayaa_2010.jpg'},
  {l:'ta',t:'Thuppakki',         y:2012,g:['Action','Thriller'],           r:7.9,d:'2h 45m',dir:'A.R. Murugadoss',  desc:'An army officer on leave uncovers and dismantles a sleeper terrorist network in Chennai.',                     m:['Suspenseful','Epic & Grand'],          p:'images/thuppakki_2012.jpg'},
  {l:'ta',t:'Ghajini',           y:2005,g:['Action','Thriller','Romance'], r:7.5,d:'2h 55m',dir:'A.R. Murugadoss',  desc:'A man with short-term memory loss uses tattoos and photos to hunt his girlfriend\'s killer.',                  m:['Suspenseful','Heart-Breaking'],        p:'images/ghajini_2005.jpg'},
  {l:'ta',t:'Vidaa Muyarchi',    y:2025,g:['Action','Thriller'],           r:7.4,d:'2h 20m',dir:'Magizh Thirumeni', desc:'A man crosses the globe to rescue his kidnapped wife from a dangerous syndicate.',                            m:['Suspenseful','Epic & Grand'],          p:'images/vidaa_muyarchi_2025.jpg'},
  // HINDI
  {l:'hi',t:'3 Idiots',          y:2009,g:['Comedy','Drama'],              r:8.4,d:'2h 50m',dir:'Rajkumar Hirani',  desc:'Two pals search for a lost friend while revisiting events that reshaped their lives.',                        m:['Feel-Good','Laugh-Out-Loud','Inspiring'],p:'images/3_idiots_2009.jpg'},
  {l:'hi',t:'Dangal',            y:2016,g:['Drama','Sports'],              r:8.4,d:'2h 41m',dir:'Nitesh Tiwari',    desc:'A retired wrestler trains his daughters to become world-class champions against all odds.',                    m:['Inspiring','Epic & Grand'],            p:'images/dangal_2016.jpg'},
  {l:'hi',t:'Andhadhun',         y:2018,g:['Thriller','Comedy','Crime'],   r:8.2,d:'2h 19m',dir:'Sriram Raghavan',  desc:'A faux-blind pianist witnesses a murder and tumbles into an unstoppable spiral.',                              m:['Mind-Bending','Suspenseful'],          p:'images/andhadhun_2018.jpg'},
  {l:'hi',t:'PK',                y:2014,g:['Comedy','Drama','Sci-Fi'],     r:8.1,d:'2h 33m',dir:'Rajkumar Hirani',  desc:'An alien lost on Earth questions religion and superstition in his search for his remote.',                     m:['Feel-Good','Laugh-Out-Loud'],          p:'images/pk_2014.jpg'},
  {l:'hi',t:'Tumbbad',           y:2018,g:['Horror','Thriller'],           r:8.2,d:'1h 44m',dir:'Rahi Anil Barve',  desc:'A man\'s lifelong obsession with a cursed treasure summons a forgotten demonic god.',                           m:['Dark & Gritty','Suspenseful'],         p:'images/tumbbad_2018.jpg'},
  {l:'hi',t:'Sholay',            y:1975,g:['Action','Drama','Crime'],      r:8.2,d:'3h 24m',dir:'Ramesh Sippy',     desc:'Two criminals are hired to capture the notorious bandit Gabbar Singh. India\'s greatest.',                     m:['Epic & Grand','Nostalgic'],            p:'images/sholay_1975.jpg'},
  {l:'hi',t:'Gangs of Wasseypur',y:2012,g:['Crime','Drama','Action'],      r:8.2,d:'5h 21m',dir:'Anurag Kashyap',   desc:'A multigenerational blood feud tears apart a coal-mining town over decades.',                                  m:['Dark & Gritty','Epic & Grand'],        p:'images/gangs_of_wasseypur_2012.jpg'},
  {l:'hi',t:'Animal',            y:2023,g:['Action','Drama','Crime'],      r:6.5,d:'3h 21m',dir:'S. Reddy Vanga',   desc:'A son\'s obsessive devotion to his father propels him toward violence and empire.',                            m:['Dark & Gritty','Epic & Grand'],        p:'images/animal_2023.jpg'},
  {l:'hi',t:'Jawan',             y:2023,g:['Action','Drama','Thriller'],   r:7.0,d:'2h 49m',dir:'Atlee',            desc:'A masked man with a hidden agenda inspires ordinary people to fight corruption.',                            m:['Epic & Grand','Inspiring'],            p:'images/jawan_2023.jpg'},
  {l:'hi',t:'Stree 2',           y:2024,g:['Horror','Comedy'],             r:7.9,d:'2h 15m',dir:'Amar Kaushik',     desc:'Chanderi faces a terrifying new threat as Stree returns with unexpected allies.',                              m:['Laugh-Out-Loud','Suspenseful'],        p:'images/stree_2_2024.jpg'},
  {l:'hi',t:'Kalki 2898 AD',     y:2024,g:['Sci-Fi','Action','Fantasy'],   r:7.5,d:'3h', dir:'Nag Ashwin',          desc:'A prophecy foretells the arrival of Kalki — the final avatar of Vishnu — in a dystopian future.',             m:['Epic & Grand','Mind-Bending'],         p:'images/kalki_2898_ad_2024.jpg'},
  {l:'hi',t:'Dil Chahta Hai',    y:2001,g:['Comedy','Romance','Drama'],    r:8.1,d:'2h 43m',dir:'Farhan Akhtar',    desc:'Three inseparable friends navigate life, love, and friendships after college.',                                m:['Feel-Good','Nostalgic'],               p:'images/dil_chahta_hai_2001.jpg'},
  {l:'hi',t:'Kabir Singh',       y:2019,g:['Romance','Drama'],             r:7.1,d:'2h 52m',dir:'S. Reddy Vanga',   desc:'A brilliant surgeon spirals into self-destruction after losing the love of his life.',                        m:['Heart-Breaking','Romantic'],           p:'images/kabir_singh_2019.jpg'},
  {l:'hi',t:'Pathaan',           y:2023,g:['Action','Thriller'],           r:6.5,d:'2h 26m',dir:'Siddharth Anand',  desc:'An exiled spy returns to stop a mercenary organization from a deadly global strike.',                          m:['Epic & Grand','Suspenseful'],          p:'images/pathaan_2023.jpg'},
  // TELUGU
  {l:'te',t:'Baahubali: The Beginning',y:2015,g:['Action','Drama','Fantasy'],r:8.0,d:'2h 39m',dir:'S.S. Rajamouli',desc:'A man discovers his royal heritage and fights to reclaim his rightful throne.',                               m:['Epic & Grand','Inspiring'],            p:'images/baahubali_the_beginning_2015.jpg'},
  {l:'te',t:'Baahubali 2',       y:2017,g:['Action','Drama','Fantasy'],    r:8.2,d:'2h 47m',dir:'S.S. Rajamouli',   desc:'The breathtaking conclusion reveals why Kattappa killed Baahubali.',                                          m:['Epic & Grand','Heart-Breaking'],       p:'images/baahubali_2_2017.jpg'},
  {l:'te',t:'RRR',               y:2022,g:['Action','Drama'],              r:8.0,d:'3h 2m', dir:'S.S. Rajamouli',   desc:'Two legendary freedom fighters forge an unlikely bond before facing their separate destinies.',                 m:['Epic & Grand','Inspiring'],            p:'images/rrr_2022.jpg'},
  {l:'te',t:'Arjun Reddy',       y:2017,g:['Romance','Drama'],             r:8.1,d:'3h 4m', dir:'S. Reddy Vanga',   desc:'A brilliant surgeon spirals into addiction and rage when he loses his one true love.',                        m:['Heart-Breaking','Romantic'],           p:'images/arjun_reddy_2017.jpg'},
  {l:'te',t:'Pushpa: The Rise',  y:2021,g:['Action','Drama','Crime'],      r:7.6,d:'3h 2m', dir:'Sukumar',          desc:'A coolie from the forest rises through the dangerous world of red sandalwood smuggling.',                      m:['Dark & Gritty','Epic & Grand'],        p:'images/pushpa_the_rise_2021.jpg'},
  {l:'te',t:'Pushpa 2: The Rule',y:2024,g:['Action','Drama','Crime'],      r:7.9,d:'3h 21m',dir:'Sukumar',          desc:'Pushpa\'s dominance faces its biggest test as law enforcement closes in from all sides.',                       m:['Dark & Gritty','Epic & Grand'],        p:'images/pushpa_2_the_rule_2024.jpg'},
  {l:'te',t:'Jersey',            y:2019,g:['Drama','Sports'],              r:8.6,d:'2h 37m',dir:'Gowtam Tinnanuri', desc:'A failed cricketer makes an extraordinary comeback to fulfil his son\'s heartfelt wish.',                       m:['Inspiring','Heart-Breaking'],          p:'images/jersey_2019.jpg'},
  {l:'te',t:'Ala Vaikunthapurramuloo',y:2020,g:['Action','Comedy','Drama'],r:7.8,d:'2h 59m',dir:'Trivikram',        desc:'A man raised poor discovers he was switched at birth with a wealthy family\'s child.',                          m:['Feel-Good','Laugh-Out-Loud'],          p:'images/ala_vaikunthapurramuloo_2020.jpg'},
  {l:'te',t:'Devara: Part 1',    y:2024,g:['Action','Drama','Thriller'],   r:6.8,d:'2h 50m',dir:'Koratala Siva',    desc:'A cowardly son must live up to the terrifying legend of his feared father.',                                    m:['Epic & Grand','Dark & Gritty'],        p:'images/devara_part_1_2024.jpg'},
  {l:'te',t:'Game Changer',      y:2025,g:['Action','Drama'],              r:7.5,d:'2h 45m',dir:'Shankar',          desc:'An idealistic IAS officer takes apart a deeply rooted corrupt political system.',                             m:['Inspiring','Epic & Grand'],            p:'images/game_changer_2025.jpg'},
  // MALAYALAM
  {l:'ml',t:'Drishyam',          y:2013,g:['Thriller','Drama','Crime'],    r:8.6,d:'2h 33m',dir:'Jeethu Joseph',    desc:'A clever cable operator goes to extremes to protect his family from a murder charge.',                         m:['Suspenseful','Mind-Bending'],          p:'images/drishyam_2013.jpg'},
  {l:'ml',t:'Drishyam 2',        y:2021,g:['Thriller','Drama','Crime'],    r:8.5,d:'2h 32m',dir:'Jeethu Joseph',    desc:'Seven years later, new evidence threatens the plan Georgekutty so carefully built.',                           m:['Suspenseful','Mind-Bending'],          p:'images/drishyam_2_2021.jpg'},
  {l:'ml',t:'Kumbalangi Nights', y:2019,g:['Drama','Romance','Family'],    r:8.6,d:'2h 14m',dir:'Madhu Narayanan',  desc:'Four dysfunctional brothers slowly learn to love, accept, and protect each other.',                           m:['Feel-Good','Heart-Breaking'],          p:'images/kumbalangi_nights_2019.jpg'},
  {l:'ml',t:'Premam',            y:2015,g:['Romance','Drama','Comedy'],    r:8.2,d:'2h 35m',dir:'Alphonse Puthren', desc:'Three deeply different love stories of one man across school, college, and adulthood.',                        m:['Feel-Good','Nostalgic','Romantic'],    p:'images/premam_2015.jpg'},
  {l:'ml',t:'Minnal Murali',     y:2021,g:['Action','Comedy','Sci-Fi'],    r:7.8,d:'2h 38m',dir:'Basil Paulose',    desc:'A small-town tailor struck by lightning becomes a superhero — and his nemesis is born the same way.',           m:['Feel-Good','Laugh-Out-Loud'],          p:'images/minnal_murali_2021.jpg'},
  {l:'ml',t:'Manjummel Boys',    y:2024,g:['Drama','Thriller','Action'],   r:8.5,d:'2h 17m',dir:'Chidambaram',      desc:'Friends on a trip face a life-or-death survival crisis trapped inside the Guna Caves.',                        m:['Suspenseful','Heart-Breaking'],        p:'images/manjummel_boys_2024.jpg'},
  {l:'ml',t:'Aavesham',          y:2024,g:['Action','Comedy','Drama'],     r:8.1,d:'2h 12m',dir:'Jithu Madhavan',   desc:'Three college freshers bond with a local gang boss who becomes their hilarious mentor.',                         m:['Laugh-Out-Loud','Feel-Good'],          p:'images/aavesham_2024.jpg'},
  {l:'ml',t:'Bramayugam',        y:2024,g:['Horror','Thriller'],           r:8.0,d:'2h 19m',dir:'Rahul Sadasivan',  desc:'A folklore singer stumbles into a haunted manor in the jungle and cannot escape.',                             m:['Dark & Gritty','Suspenseful'],         p:'images/bramayugam_2024.jpg'},
  // KANNADA
  {l:'kn',t:'KGF: Chapter 1',    y:2018,g:['Action','Drama','Crime'],      r:8.2,d:'2h 36m',dir:'Prashanth Neel',   desc:'A man from Mumbai\'s slums rises to control the deadliest gold mines in India.',                                m:['Epic & Grand','Dark & Gritty'],        p:'images/kgf_chapter_1_2018.jpg'},
  {l:'kn',t:'KGF: Chapter 2',    y:2022,g:['Action','Drama','Crime'],      r:8.4,d:'2h 48m',dir:'Prashanth Neel',   desc:'Rocky\'s reign over the Kolar Gold Fields faces its deadliest challenge yet.',                                  m:['Epic & Grand','Dark & Gritty'],        p:'images/kgf_chapter_2_2022.jpg'},
  {l:'kn',t:'777 Charlie',       y:2022,g:['Drama','Family'],              r:8.7,d:'2h 44m',dir:'Kiranraj K.',      desc:'A broken, lonely man\'s life is completely transformed by a stray dog named Charlie.',                        m:['Feel-Good','Heart-Breaking'],          p:'images/777_charlie_2022.jpg'},
  // ENGLISH
  {l:'en',t:'Inception',         y:2010,g:['Action','Sci-Fi','Thriller'],  r:8.8,d:'2h 28m',dir:'Christopher Nolan',desc:'A thief who steals corporate secrets via dream-sharing must plant an idea instead.',                           m:['Mind-Bending','Suspenseful'],          p:'images/inception_2010.jpg'},
  {l:'en',t:'Interstellar',      y:2014,g:['Sci-Fi','Drama'],              r:8.6,d:'2h 49m',dir:'Christopher Nolan',desc:'Explorers travel through a wormhole in space to ensure humanity\'s survival.',                               m:['Mind-Bending','Epic & Grand'],         p:'images/interstellar_2014.jpg'},
  {l:'en',t:'The Dark Knight',   y:2008,g:['Action','Thriller','Drama'],   r:9.0,d:'2h 32m',dir:'Christopher Nolan',desc:'Batman faces the Joker — a true test of willpower, justice, and chaos.',                                      m:['Dark & Gritty','Suspenseful'],         p:'images/the_dark_knight_2008.jpg'},
  {l:'en',t:'The Shawshank Redemption',y:1994,g:['Drama'],                r:9.3,d:'2h 22m',dir:'Frank Darabont',   desc:'Two imprisoned men bond over years, finding solace and redemption through decency.',                          m:['Inspiring','Dark & Gritty'],           p:'images/the_shawshank_redemption_1994.jpg'},
  {l:'en',t:'Forrest Gump',      y:1994,g:['Drama','Romance','Comedy'],    r:8.8,d:'2h 22m',dir:'Robert Zemeckis',  desc:'A kind-hearted Alabama man witnesses some of the greatest moments of American history.',                        m:['Feel-Good','Nostalgic'],               p:'images/forrest_gump_1994.jpg'},
  {l:'en',t:'Parasite',          y:2019,g:['Thriller','Drama','Crime'],    r:8.5,d:'2h 12m',dir:'Bong Joon-ho',    desc:'A poor family infiltrates a wealthy household — with shocking, devastating consequences.',                      m:['Dark & Gritty','Mind-Bending'],        p:'images/parasite_2019.jpg'},
  {l:'en',t:'Oppenheimer',       y:2023,g:['Drama','Thriller'],            r:8.5,d:'3h',    dir:'Christopher Nolan',desc:'The story of the physicist who created history\'s most destructive weapon.',                                  m:['Epic & Grand','Thought-Provoking'],    p:'images/oppenheimer_2023.jpg'},
  {l:'en',t:'Dune: Part Two',    y:2024,g:['Sci-Fi','Action','Drama'],     r:8.5,d:'2h 46m',dir:'Denis Villeneuve', desc:'Paul Atreides unites with the Fremen and begins a holy war to avenge his family.',                             m:['Epic & Grand','Mind-Bending'],         p:'images/dune_part_two_2024.jpg'},
  {l:'en',t:'Deadpool & Wolverine',y:2024,g:['Action','Comedy'],          r:7.7,d:'2h 7m', dir:'Shawn Levy',       desc:'Deadpool teams up with a grumpy Wolverine in a chaotic multiverse adventure.',                                m:['Laugh-Out-Loud','Epic & Grand'],       p:'images/deadpool_wolverine_2024.jpg'},
  {l:'en',t:'Avengers: Endgame', y:2019,g:['Action','Sci-Fi'],            r:8.4,d:'3h 1m', dir:'Russo Brothers',   desc:'The Avengers time-travel to undo Thanos\'s snap and restore the universe.',                                   m:['Epic & Grand','Inspiring'],            p:'images/avengers_endgame_2019.jpg'},
  {l:'en',t:'La La Land',        y:2016,g:['Romance','Drama'],             r:8.0,d:'2h 8m', dir:'Damien Chazelle',  desc:'A jazz musician and aspiring actress fall in love while chasing their dreams in LA.',                         m:['Heart-Breaking','Romantic'],           p:'images/la_la_land_2016.jpg'},
  {l:'en',t:'Get Out',           y:2017,g:['Horror','Thriller'],           r:7.7,d:'1h 44m',dir:'Jordan Peele',     desc:'A young man visits his girlfriend\'s white family and uncovers a terrifying secret.',                         m:['Suspenseful','Dark & Gritty'],         p:'images/get_out_2017.jpg'},
  {l:'en',t:'Everything Everywhere All at Once',y:2022,g:['Sci-Fi','Action','Comedy'],r:7.8,d:'2h 19m',dir:'The Daniels',desc:'A laundromat owner travels parallel universes to stop an all-powerful villain.',                    m:['Mind-Bending','Feel-Good'],            p:'images/everything_everywhere_all_at_once_2022.jpg'},
  {l:'en',t:'Sinners',           y:2025,g:['Horror','Action','Drama'],     r:7.9,d:'2h 17m',dir:'Ryan Coogler',     desc:'Twin brothers open a juke joint only to face a terrifying supernatural evil.',                                 m:['Dark & Gritty','Suspenseful'],         p:'images/sinners_2025.jpg'},
  // KOREAN
  {l:'ko',t:'Train to Busan',    y:2016,g:['Horror','Action','Drama'],     r:7.6,d:'1h 58m',dir:'Yeon Sang-ho',     desc:'Passengers fight for survival on a train during a devastating zombie epidemic.',                               m:['Suspenseful','Heart-Breaking'],        p:'images/train_to_busan_2016.jpg'},
  {l:'ko',t:'Oldboy',            y:2003,g:['Thriller','Drama','Crime'],    r:8.4,d:'2h',    dir:'Park Chan-wook',   desc:'A man imprisoned for 15 years without explanation hunts down his captor — and the devastating truth.',         m:['Dark & Gritty','Mind-Bending'],        p:'images/oldboy_2003.jpg'},
  {l:'ko',t:'Parasite',          y:2019,g:['Thriller','Drama','Crime','Comedy'],r:8.5,d:'2h 12m',dir:'Bong Joon-ho',desc:'A poor family schemes to infiltrate a rich household with shocking consequences.',                          m:['Dark & Gritty','Mind-Bending'],        p:'images/parasite_2019.jpg'},
  {l:'ko',t:'Along with the Gods',y:2017,g:['Action','Drama','Fantasy'],   r:7.5,d:'2h 19m',dir:'Kim Yong-hwa',    desc:'After death a firefighter must survive 49 trials across seven hells to earn reincarnation.',                   m:['Epic & Grand','Heart-Breaking'],       p:'images/along_with_the_gods_2017.jpg'},
  // JAPANESE
  {l:'ja',t:'Spirited Away',     y:2001,g:['Animation','Fantasy','Family'],r:8.6,d:'2h 5m', dir:'Hayao Miyazaki',  desc:'A girl wanders into the spirit world and must work in a bathhouse to rescue her parents.',                      m:['Feel-Good','Mind-Bending'],            p:'images/spirited_away_2001.jpg'},
  {l:'ja',t:'Your Name',         y:2016,g:['Animation','Romance','Fantasy'],r:8.4,d:'1h 46m',dir:'Makoto Shinkai',  desc:'Two teenagers discover they are mystically switching bodies — and fall in love across time.',                    m:['Heart-Breaking','Romantic'],           p:'images/your_name_2016.jpg'},
  {l:'ja',t:'Grave of the Fireflies',y:1988,g:['Animation','Drama','Family'],r:8.5,d:'1h 29m',dir:'Isao Takahata', desc:'Two siblings struggle to survive in wartime Japan — animation\'s most devastating masterpiece.',                m:['Heart-Breaking','Dark & Gritty'],      p:'images/grave_of_the_fireflies_1988.svg'},
  {l:'ja',t:'Akira',             y:1988,g:['Animation','Sci-Fi','Action'], r:8.1,d:'2h 4m', dir:'Katsuhiro Otomo', desc:'A biker\'s friend gains apocalyptic psychic powers threatening to tear Neo-Tokyo apart.',                       m:['Mind-Bending','Epic & Grand'],         p:'images/akira_1988.jpg'},
  {l:'ja',t:'Suzume',            y:2022,g:['Animation','Fantasy','Romance'],r:7.8,d:'2h 2m', dir:'Makoto Shinkai',  desc:'A girl travels Japan closing mysterious doors to prevent supernatural disasters.',                             m:['Feel-Good','Epic & Grand'],            p:'images/suzume_2022.jpg'},
  // FRENCH / SPANISH / GERMAN
  {l:'fr',t:'Amelie',            y:2001,g:['Romance','Comedy','Drama'],    r:8.3,d:'2h 2m', dir:'J-P. Jeunet',     desc:'A shy Parisian woman secretly improves other people\'s lives while yearning for her own love.',                  m:['Feel-Good','Romantic'],                p:'images/amelie_2001.jpg'},
  {l:'fr',t:'The Intouchables',  y:2011,g:['Drama','Comedy'],              r:8.5,d:'1h 52m',dir:'Nakache & Toledano',desc:'An unlikely friendship between a paralyzed billionaire and his street-smart caretaker.',                    m:['Feel-Good','Inspiring'],               p:'images/the_intouchables_2011.jpg'},
  {l:'es',t:"Pan's Labyrinth",   y:2006,g:['Drama','Fantasy','Horror'],    r:8.2,d:'1h 58m',dir:'Guillermo del Toro',desc:'A girl in post-war Spain escapes brutal reality through a dark, magical labyrinth.',                         m:['Dark & Gritty','Mind-Bending'],        p:'images/pan_s_labyrinth_2006.jpg'},
  {l:'de',t:'Run Lola Run',      y:1998,g:['Action','Thriller'],           r:7.7,d:'1h 21m',dir:'Tom Tykwer',       desc:'Lola has 20 minutes to get 100,000 marks or her boyfriend will be shot — three tries.',                        m:['Suspenseful','Mind-Bending'],          p:'images/run_lola_run_1998.jpg'},
  {l:'de',t:'The Lives of Others',y:2006,g:['Drama','Thriller'],           r:8.4,d:'2h 17m',dir:'F.H. von Donnersmarck',desc:'A Stasi surveillance agent develops a conscience while monitoring an East German playwright.',            m:['Dark & Gritty','Thought-Provoking'],   p:'images/the_lives_of_others_2006.jpg'},



];

const LANG_INFO = {
  en:{name:'English',  sub:'Hollywood'},
  hi:{name:'Hindi',    sub:'Bollywood'},
  ta:{name:'Tamil',    sub:'Kollywood'},
  te:{name:'Telugu',   sub:'Tollywood'},
  ml:{name:'Malayalam',sub:'Mollywood'},
  kn:{name:'Kannada',  sub:'Sandalwood'},
  ko:{name:'Korean',   sub:'K-Cinema'},
  ja:{name:'Japanese', sub:'J-Cinema'},
  zh:{name:'Chinese',  sub:'C-Cinema'},
  fr:{name:'French',   sub:'Cinema'},
  es:{name:'Spanish',  sub:'Cine'},
  de:{name:'German',   sub:'Kino'},
};

const GENRE_COLORS = {
  Action:    {bg:'rgba(91,141,239,.2)',  cl:'#7ab8f5'},
  Comedy:    {bg:'rgba(232,184,75,.2)',  cl:'#e8b84b'},
  Romance:   {bg:'rgba(220,80,80,.2)',   cl:'#f08080'},
  Drama:     {bg:'rgba(155,114,234,.2)', cl:'#b99af5'},
  Thriller:  {bg:'rgba(62,207,142,.2)',  cl:'#3ecf8e'},
  Horror:    {bg:'rgba(200,50,50,.2)',   cl:'#e05555'},
  'Sci-Fi':  {bg:'rgba(80,160,240,.2)', cl:'#70c0f0'},
  Animation: {bg:'rgba(255,150,80,.2)', cl:'#ff9650'},
  Fantasy:   {bg:'rgba(180,100,240,.2)',cl:'#c080f0'},
  Crime:     {bg:'rgba(160,100,60,.2)', cl:'#c09060'},
  Sports:    {bg:'rgba(100,180,80,.2)', cl:'#80cc60'},
  Family:    {bg:'rgba(100,200,100,.2)',cl:'#64c864'},
};

// ── QUICK CHIPS ───────────────────────────────────────────────────────
const QUICK_CHIPS = [
  'Tamil Action Movies','Hindi Comedy','English Thriller',
  'Telugu Epic Films','Korean Mind-Bending','Romantic Tamil Movies',
  'Best Horror Films','Feel-Good Malayalam','Latest 2024-2026 Films',
  'Inspiring Sports Movies',
];

// ── NLP: PARSE USER QUERY ─────────────────────────────────────────────
function parse(text) {
  const q = text.toLowerCase();
  let lang = null, genres = [], moods = [], yearMin = 1970, yearMax = 2026;

  // Language
  for (const [kw, code] of Object.entries(LANG_MAP)) {
    if (q.includes(kw)) { lang = code; break; }
  }
  // Genres
  for (const [kw, gid] of Object.entries(GENRE_MAP)) {
    if (q.includes(kw) && !genres.includes(gid)) genres.push(gid);
  }
  // Moods
  for (const [kw, mid] of Object.entries(MOOD_MAP)) {
    if (q.includes(kw) && !moods.includes(mid)) moods.push(mid);
  }
  // Year filters
  const recent = q.match(/\b(latest|recent|new|2025|2026)\b/);
  const yr     = q.match(/\b(20\d{2}|19\d{2})\b/);
  if (recent) { yearMin = 2023; yearMax = 2026; }
  else if (yr) {
    const y = parseInt(yr[0]);
    yearMin = y - 1; yearMax = y + 1;
  }
  const decades = q.match(/(\d{4})s/);
  if (decades) {
    yearMin = parseInt(decades[1]);
    yearMax = yearMin + 9;
  }

  return { lang, genres, moods, yearMin, yearMax };
}

// ── SCORE & FILTER ────────────────────────────────────────────────────
function findMovies({ lang, genres, moods, yearMin, yearMax }, limit = 8) {
  return MOVIES
    .filter(m => {
      if (lang && m.l !== lang) return false;
      if (m.y < yearMin || m.y > yearMax) return false;
      return true;
    })
    .map(m => {
      const gm = genres.length ? m.g.filter(g => genres.includes(g)) : m.g.slice(0,1);
      const mm = moods.length  ? m.m.filter(x => moods.includes(x)).length : 0;
      const sc = (genres.length ? gm.length * 40 : 20) + mm * 20 + m.r * 5;
      return { ...m, gm, sc };
    })
    .filter(m => genres.length === 0 || m.gm.length > 0)
    .sort((a,b) => b.sc - a.sc)
    .slice(0, limit);
}

// ── BUILD CARD HTML ───────────────────────────────────────────────────
function cardHtml(m, i) {
  const li   = LANG_INFO[m.l] || {};
  const pct  = Math.min(99, Math.round(60 + m.gm.length * 12 + (m.r - 6) * 4));
  const init = m.t.charAt(0).toUpperCase();
  const pills = m.gm.slice(0,2).map(gn => {
    const c = GENRE_COLORS[gn] || {};
    return `<span class="cpill" style="background:${c.bg||'rgba(255,255,255,.08)'};color:${c.cl||'#ccc'}">${gn}</span>`;
  }).join('');

  let posterHtml;
  if (m.p) {
    posterHtml = `<img src="${m.p}" alt="${m.t}" loading="lazy"
      onerror="this.parentNode.innerHTML='<div class=poster-fallback><span class=fb-initial>${init}</span><span class=fb-title>${m.t.replace(/'/g,'&#39;')}</span></div>'">`;
  } else {
    posterHtml = `<div class="poster-fallback">
      <span class="fb-initial">${init}</span>
      <span class="fb-title">${m.t}</span>
    </div>`;
  }

  return `<div class="card" style="animation-delay:${i*.06}s">
    <div class="poster">
      ${posterHtml}
      <div class="poster-overlay"></div>
      <div class="p-lang">${li.sub||m.l}</div>
      <div class="p-match">${pct}%</div>
      <div class="p-year">${m.y}</div>
    </div>
    <div class="cbody">
      <div class="cgpills">${pills}</div>
      <div class="ctitle">${m.t}</div>
      <div class="crow">
        <span class="cyear">${m.y}</span>
        <span class="cdur">${m.d}</span>
        <div class="crating">★ ${m.r.toFixed(1)}</div>
      </div>
      <div class="cdesc">${m.desc}</div>
      <div class="cdir">Dir. <strong>${m.dir}</strong></div>
    </div>
  </div>`;
}

// ── GENERATE BOT RESPONSE ─────────────────────────────────────────────
function generateResponse(userText) {
  const q    = userText.toLowerCase().trim();
  const info = parse(userText);

  // Greetings
  if (/^(hi|hello|hey|good morning|good evening|sup|yo)\b/.test(q)) {
    return { text:'Hey there! I\'m CineBot. Tell me what kind of movie you\'re in the mood for — language, genre, something feel-good, or anything at all!', movies:[] };
  }
  // Help
  if (/help|what can you do|how|commands?/.test(q)) {
    return { text:'Just describe what you want in plain language. Examples:\n\n• "Tamil action movie"\n• "best Korean thrillers"\n• "something funny in Hindi"\n• "romantic English film"\n• "latest 2025 Telugu movies"\n• "mind-bending sci-fi"\n\nI\'ll find the best matches for you!', movies:[] };
  }
  // Thanks
  if (/thank|thanks|great|awesome|perfect|nice/.test(q)) {
    return { text:'Glad I could help! Want me to suggest more?', movies:[] };
  }

  const movies = findMovies(info);

  if (movies.length === 0) {
    const langName = info.lang ? (LANG_INFO[info.lang]?.name || info.lang) : '';
    return {
      text: `I couldn\'t find exact matches for "${userText}". Try being more specific — for example, mention a language (Tamil, Hindi, English...) or a genre (Action, Comedy, Horror...). Or just say "recommend me something good"!`,
      movies: []
    };
  }

  const langName  = info.lang ? `${LANG_INFO[info.lang]?.name} ` : '';
  const genrePart = info.genres.length ? info.genres.join(' + ') + ' ' : '';
  const yearPart  = info.yearMin > 1970 ? ` from ${info.yearMin}–${info.yearMax}` : '';
  const intro = `Here are ${movies.length} great ${genrePart}${langName}films${yearPart} I think you\'ll love:`;

  return { text: intro, movies };
}

// ── CHAT ENGINE ───────────────────────────────────────────────────────
let msgCount = 0;

function now() {
  return new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
}

function addMsg(role, text, movies = [], delay = 0) {
  return new Promise(resolve => {
    setTimeout(() => {
      const feed = document.getElementById('chatFeed');
      const wrap = document.createElement('div');
      wrap.className = `msg-wrap ${role}`;
      msgCount++;

      const bubbles = text ? `<div class="bubble">${text.replace(/\n/g,'<br>')}</div>` : '';

      let cardsEl = '';
      if (movies.length > 0) {
        cardsEl = `<div class="cards-row">${movies.map((m,i) => cardHtml(m,i)).join('')}</div>`;
      }

      const avatarHtml = role === 'bot'
        ? `<div class="msg-avatar">C</div>` : '';

      wrap.innerHTML = `${avatarHtml}
        <div class="bubble-col">
          ${bubbles}
          ${cardsEl}
          <div class="msg-time">${now()}</div>
        </div>`;

      feed.appendChild(wrap);
      scrollDown();
      resolve();
    }, delay);
  });
}

function showTyping() {
  const feed = document.getElementById('chatFeed');
  const wrap = document.createElement('div');
  wrap.className = 'msg-wrap bot';
  wrap.id = 'typing-indicator';
  wrap.innerHTML = `<div class="msg-avatar">C</div>
    <div class="bubble-col">
      <div class="typing-bubble">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  feed.appendChild(wrap);
  scrollDown();
}

function hideTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function scrollDown() {
  const main = document.getElementById('chatMain');
  main.scrollTo({ top: main.scrollHeight, behavior: 'smooth' });
}

async function sendMsg() {
  const input = document.getElementById('msgInput');
  const text  = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = '';
  clearChips();

  await addMsg('user', text);
  showTyping();

  const delay = 900 + Math.random() * 500;
  setTimeout(async () => {
    hideTyping();
    const { text: reply, movies } = generateResponse(text);
    await addMsg('bot', reply, movies);
    showFollowUpChips(movies.length > 0);
  }, delay);
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMsg();
  }
}

function autoGrow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 130) + 'px';
}

function sendChip(txt) {
  document.getElementById('msgInput').value = txt;
  sendMsg();
}

function clearChips() {
  document.getElementById('chips').innerHTML = '';
}

function showChips(arr) {
  const el = document.getElementById('chips');
  el.innerHTML = arr.map(c =>
    `<button class="chip" onclick="sendChip('${c.replace(/'/g,"\\'")}')"> ${c}</button>`
  ).join('');
}

function showFollowUpChips(hadResults) {
  const chips = hadResults
    ? ['Show more like these','Latest 2025–2026 releases','Something feel-good','Best rated films']
    : ['Tamil Action Movies','Hindi Comedy','Korean Thriller','English Sci-Fi'];
  showChips(chips);
}

function clearChat() {
  document.getElementById('chatFeed').innerHTML = '';
  msgCount = 0;
  init();
}

// ── INIT ──────────────────────────────────────────────────────────────
async function init() {
  await addMsg('bot',
    'Hello! I\'m CineBot — your personal cinematic guide.\n\nAsk me for movie recommendations in any language or genre. I know Tamil, Hindi, Telugu, Malayalam, Kannada, English, Korean, Japanese and more!',
    [], 0
  );
  await addMsg('bot', 'What are you in the mood for tonight?', [], 600);
  showChips(QUICK_CHIPS);
}

// ── BOKEH ─────────────────────────────────────────────────────────────
(function() {
  const bokeh = document.getElementById('bokeh');
  if (!bokeh) return;
  const cols = ['#c9a84c','#8b1a1a','#1e2864','#c9a84c','#6b1a1a'];
  for (let i = 0; i < 7; i++) {
    const d = document.createElement('div');
    d.className = 'bk';
    const sz = 100 + Math.random() * 200;
    d.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;`
      + `background:${cols[i%cols.length]};`
      + `animation:bkPulse ${8+Math.random()*10}s ${-Math.random()*8}s ease-in-out infinite;`;
    bokeh.appendChild(d);
  }
})();

init();