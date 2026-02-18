import { Injectable } from '@angular/core';
import { Playlist } from '../modelos/modelos';

@Injectable({ providedIn: 'root' })
export class PlaylistsService {
  private playlists: Playlist[] = [
    {
      id: 1,
      title: 'Jägercola Euro Nightcore',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/736x/b4/a9/42/b4a942837a4495e3ca3a2267960aade3.jpg',
      canciones: [
        { id: 1, title: "Nightcore - Miracle", artist: "AliceBloodRabbit", length: "2:58" },
  { id: 2, title: "Nightcore - Day after day", artist: "AliceBloodRabbit", length: "5:04" },
  { id: 3, title: "Nightcore - I Don't Know [Italo Dance]", artist: "CLuBLioNx Nightcore", length: "4:00" },
  { id: 4, title: "Nightcore - I Touch Myself", artist: "Maikel6311's Nightcore", length: "3:09" },
  { id: 5, title: "Nightcore - God Is A Girl", artist: "Maikel6311's Nightcore", length: "3:41" },
  { id: 6, title: "Nightcore - My Heart Goes Nana", artist: "Maikel6311's Nightcore", length: "2:46" },
  { id: 7, title: "DJ Satomi - Wonderland", artist: "TrippyR4v3R", length: "3:24" },
  { id: 8, title: "Dj Satomi - Waves", artist: "unwrittenmelody15", length: "3:05" },
  { id: 9, title: "Nightcore - Poison (Teh Remix Version - Tune Up)", artist: "NightCoreForeverV1", length: "2:49" },
  { id: 10, title: "Dj Satomi - Flying High", artist: "BosskiSzymon", length: "2:53" },

  { id: 11, title: "Nightcore - 21st Century Digital Girl (Basscrasher Remix) [Groove Coverage]", artist: "CLuBLioNx", length: "4:44" },
  { id: 12, title: "Nightcore - Ready for love", artist: "AliceBloodRabbit", length: "2:46" },
  { id: 13, title: "Nightcore - Oye Niña", artist: "xXDDCatalinXx", length: "3:07" },
  { id: 14, title: "[Nightcore] → My Radio (Remix) ×", artist: "NightcoreBone", length: "2:58" },
  { id: 15, title: "HD Nightcore - One Girl", artist: "HandzUpNightcore", length: "2:40" },
  { id: 16, title: "Nightcore - Colour Of My Dreams", artist: "emilemil1 | Nightcore", length: "2:24" },
  { id: 17, title: "Nightcore - I can't stand it", artist: "AliceBloodRabbit", length: "2:36" },
  { id: 18, title: "Nightcore - Nightflight", artist: "Reveonix Nightcore 2026", length: "2:51" },
  { id: 19, title: "Nightcore - The Sound Of Revolution", artist: "Maikel6311's Nightcore", length: "2:49" },
  { id: 20, title: "Mondotek - D-Generation (Nightcore Mix)", artist: "Nightcore Paradise★", length: "2:33" },

  { id: 21, title: "Nightcore - 18 (English)", artist: "Tmexus", length: "2:56" },
  { id: 22, title: "ROY BEE - Kiss Me Again (Nightcore Official Mix)", artist: "Pakito", length: "2:18" },
  { id: 23, title: "Nightcore - Bad boy", artist: "AliceBloodRabbit", length: "2:37" },
  { id: 24, title: "Pretty Rave Girl 2010 - S3RL", artist: "Desuvi Music", length: "3:00" },
  { id: 25, title: "It Went - S3RL feat Tamika", artist: "Desuvi Music", length: "3:47" },
  { id: 26, title: "Feel The Melody - S3RL feat Sara", artist: "Desuvi Music", length: "3:58" },
  { id: 27, title: "Bass Slut - S3RL feat. Tamika", artist: "Desuvi Music", length: "2:30" },
  { id: 28, title: "Mtc", artist: "S3RL", length: "4:21" },
  { id: 29, title: "Nightcore - Dam Dadi Do", artist: "Jakob", length: "2:45" },
  { id: 30, title: "Nightcore - How Do You Do (Remix) ×", artist: "NightcoreLounge", length: "3:05" },

  { id: 31, title: "Nightcore - I can walk on water i can fly", artist: "AlphaMusicOne", length: "2:58" },
  { id: 32, title: "Nightcore - More & More", artist: "Vincent Tha DJ vip", length: "6:24" },
  { id: 33, title: "Highland - Solo Tu (Nightcore Mix)", artist: "andrea1992wr", length: "2:47" },
  { id: 34, title: "Nightcore - Se Tu Vuoi", artist: "N", length: "2:37" },
  { id: 35, title: "HD Nightcore - Kingz of the Oldskool (AlejZ Remix)", artist: "Kyleaaron Nightcore", length: "3:38" },
  { id: 36, title: "Nightcore - Turn Me On", artist: "MusaM8", length: "2:48" },
  { id: 37, title: "Nightcore-Gol", artist: "Nico MT", length: "2:59" },
  { id: 38, title: "Nightcore - I Like It Loud", artist: "NinjaahNightcore", length: "2:51" },
  { id: 39, title: "[HD] Nightcore - Genre Police (S3RL feat. Lexi)", artist: "Kyleaaron Nightcore", length: "2:52" },
  { id: 40, title: "Nightcore - Fly High (Me & My)", artist: "AzurFloweringTogetic", length: "3:30" },

  { id: 41, title: "Nightcore - Pretending Happiness 【Giorno】", artist: "HC NightCore", length: "2:41" },
  { id: 42, title: "Nightcore- Wasted On Cloud Nine (DJ Tripple-O & Withard)", artist: "Flyby Music", length: "2:33" },
  { id: 43, title: "Nightcore - Into The Night", artist: "Maikel6311's Nightcore", length: "2:59" },
  { id: 44, title: "[NIGHTCORE] Runaway | Cascada", artist: "NEKO HANDS UP", length: "3:29" },
  { id: 45, title: "Nightcore - Vamos a La Playa [~Remix~]", artist: "KAIGUN", length: "3:16" },
  { id: 46, title: "Nightcore - L' Amour Toujours", artist: "FCB Nightcore", length: "3:29" },
  { id: 47, title: "Nightcore - When You Leave (Numa Numa)", artist: "Maikel6311's Nightcore", length: "2:40" },
  { id: 48, title: "Nightcore - Move your Body", artist: "Shadow1156", length: "4:06" },
  { id: 49, title: "Nightcore - Bonjour Madame [Hands Up]", artist: "CLuBLioNx", length: "2:33" },

  { id: 50, title: "Nightcore - Surrender 2 the Night (Diven Remix Edit) [Dance R Us]", artist: "CLuBLioNx", length: "3:09" },
  { id: 51, title: "Nightcore Club Bizarre", artist: "MNightcore", length: "3:04" },
  { id: 52, title: "Nightcore - Clarity", artist: "TranceMusic64", length: "3:34" },
  { id: 53, title: "Noemi - In My Dreams (Nightcore Mix)", artist: "andrea1992wr", length: "3:19" },
  { id: 54, title: "Nightcore - Tu Vivi Nell'aria (Female Remix)", artist: "PoisonousSnowflake", length: "4:17" },
  { id: 55, title: "HD Nightcore - Dream & Dance", artist: "HandzUpNightcore", length: "2:35" },
  { id: 56, title: "DJ Matrix - La tipica Ragazza Italiana (Sakuya & NaMaRa Extended Bootleg Remix ...)", artist: "CLuBLioNx", length: "4:47" },
      ],
      totalTime: '3h 29 s',
      descripcion: 'Hands up, UK Hardcore, Happy Hardcore o Euro-Trance son algunos de los nombres con los que se la ha llamado a los subgéneros que recoje la escena del Nightcore, muy popular en el internet de 2005-2015. Eléctronica europea con el tempo subido y una caricatura japonesa de dudosa calidad de fondo. 56 por las 56 hierbas.',
      links: [
        { name: 'Spotify', url: '#'  },
        { name: 'Apple', url: '#' },
        { name: 'YouTube Music', url: 'https://music.youtube.com/playlist?list=PLsHC9_qs1fAWJ7x9t4OTZ5aEk83C1PcMp&si=8ODm4DXKiM8VilDn', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Youtube_Music_icon.svg/500px-Youtube_Music_icon.svg.png' },
        { name: 'YouTube', url: 'https://youtube.com/playlist?list=PLsHC9_qs1fAWJ7x9t4OTZ5aEk83C1PcMp&si=8ODm4DXKiM8VilDn', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/youtube32x32.svg' },
      ]
    },
    {
      id: 2,
      title: 'Shinjuku: 2AM',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/1200x/6a/4d/8c/6a4d8cdc5ee9faf615638c764e108e93.jpg',
      canciones: [
        { id: 1, title: 'Midnight Pretenders', artist: 'Tomoko Aran', length: '5:45' },
  { id: 2, title: 'Plastic Love', artist: 'Mariya Takeuchi', length: '4:54' },
  { id: 3, title: "悲しみがとまらない I CAN'T STOP THE LONELINESS", artist: 'Anri', length: '4:23' },
  { id: 4, title: 'DEAR BREEZE', artist: 'S. Kiyotaka & Omega Tribe', length: '4:01' },
  { id: 5, title: 'Sweet Love', artist: 'Junko Ohashi', length: '4:49' },
  { id: 6, title: 'Just a Joke', artist: 'Yurie Kokubu', length: '3:09' },
  { id: 7, title: 'Love Was Really Gone - 2018 Remaster', artist: 'Makoto Matsushita', length: '5:47' }
      ],
      totalTime: '32 min 50 s',
      descripcion: 'Breve introducción a la nostálgica música veraniega que definió el japón desde mediados de los 70s hasta el fin de la era Shōwa.',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/3sGyDJIOsrfB4hObCoa6W3?si=kOWydhjKTr6zO2yIf7s-Zg', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg'  },
        { name: 'Apple', url: '#' },
        { name: 'YouTube', url: 'https://youtube.com/playlist?list=PLsHC9_qs1fAUGfOVEg29ZPrwY6fVFe3MQ&si=Gz5F2mXjnMBNlxVl', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/youtube32x32.svg' },
        { name: 'YouTube Music', url: 'https://music.youtube.com/playlist?list=PLsHC9_qs1fAUGfOVEg29ZPrwY6fVFe3MQ&si=Gz5F2mXjnMBNlxVl', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Youtube_Music_icon.svg/500px-Youtube_Music_icon.svg.png' },
      ]
    },
    {
      id: 3,
      title: 'Desktop Bops',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/1200x/75/bd/6a/75bd6a5b26e35386bc650a8a6de39c64.jpg',
      canciones: [
        { id: 1, title: 'iPod Touch', artist: 'NinjaJirachi', length: '3:16' },
  { id: 2, title: 'harvest sky', artist: 'Oklou, underscores', length: '3:53' },
  { id: 3, title: 'Stars', artist: 'PinkPantheress', length: '2:21' },
  { id: 4, title: 'Dawning of the Season', artist: 'Magdalena Bay', length: '3:24' },
  { id: 5, title: 'LOOP (feat. Lil Cherry)', artist: 'Yves, Lil Cherry', length: '2:43' },
  { id: 6, title: 'Talk talk', artist: 'Charli xcx', length: '2:41' },
  { id: 7, title: 'How Sweet', artist: 'NewJeans', length: '3:39' },
  { id: 8, title: 'jellyous', artist: 'ILLIT', length: '2:43' },
  { id: 9, title: 'Girl Front', artist: 'LOONA / ODD EYE CIRCLE', length: '3:16' },
  { id: 10, title: 'PODIUM', artist: 'NMIXX', length: '3:01' },
      ],
      totalTime: '31 min 1 s',
      descripcion: 'Temitas de Dance-pop alegres pero chill para mover la cabeza mientras se trabaja y encontrarse reflejado en la era digital (???)',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/5nuiTp8R8fBhGyPtASr672?si=CdAyAKjTSVGtzAqd3n6f6g', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg'  },
        { name: 'Apple', url: '#' },
       { name: 'YouTube', url: 'https://youtube.com/playlist?list=PLsHC9_qs1fAUTLhRdEiypXkCZUgYHXO07&si=OzZijGLYy2Ks7V-V', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/youtube32x32.svg' },
        { name: 'YouTube Music', url: 'https://music.youtube.com/playlist?list=PLsHC9_qs1fAUTLhRdEiypXkCZUgYHXO07&si=OzZijGLYy2Ks7V-V', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Youtube_Music_icon.svg/500px-Youtube_Music_icon.svg.png' },
      ]
    },
    {
      id: 4,
      title: 'crackheaddd',
      autor: 'Sergio F.',
      coverUrl: 'https://i.pinimg.com/474x/ca/c9/6c/cac96c40b4ae40fb54e942f4f8fa631a.jpg',
      canciones: [
         { id: 1, title: 'sloppyTOP', artist: 'XannyDay, Marshall D. Sosa, Biberon', length: '2:08' },
  { id: 2, title: 'Wii', artist: 'El Buqq, Benice', length: '2:20' },
  { id: 3, title: 'Born Bad', artist: 'SuperGloo', length: '2:36' },
  { id: 4, title: 'Demure', artist: 'superreservao, yung brandy, Virtual Flavor', length: '3:01' },
  { id: 5, title: 'Estrella Michelin', artist: 'Guxo, eestsyde.xo', length: '2:09' },
  { id: 6, title: '#GLS Season', artist: 'G La Sosita', length: '1:30' },
  { id: 7, title: 'WARRIOR', artist: 'yung brandy', length: '2:05' },
  { id: 8, title: 'Zazafata', artist: 'Gloosito, Chucky73, OldPurp', length: '2:46' },
  { id: 9, title: 'Ghetto Confetti', artist: 'Gloosito, La Zowi', length: '2:31' },
  { id: 10, title: 'Birdman', artist: 'GlorySixVain, El Buqq, Benice', length: '2:38' },
      ],
      totalTime: '23 min 49 s',
      descripcion: '"Lean on the top" -Sergio F.',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/26dV3ZvI2mQ4QyFVZQWiAA?si=NDIgAs2FQlKLJDasY0-lZw',  iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg' },
        { name: 'Apple', url: '#' },
        { name: 'YouTube', url: 'https://youtube.com/playlist?list=PLsHC9_qs1fAXr50uCq7jK7FbOxIbNYxAP&si=JuWshq1rGfbXju6G', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/youtube32x32.svg' },
        { name: 'YouTube Music', url: 'https://music.youtube.com/playlist?list=PLsHC9_qs1fAXr50uCq7jK7FbOxIbNYxAP&si=JuWshq1rGfbXju6G', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Youtube_Music_icon.svg/500px-Youtube_Music_icon.svg.png' },
      ]
    },
    {
      id: 5,
      title: 'Ruku Rock Rangers',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/1200x/b9/48/53/b948539d2696153ca7612e509ebcb0d1.jpg',
      canciones: [
        { id: 1, title: 'The Trooper - 2015 Remaster', artist: 'Iron Maiden', length: '4:12' },
  { id: 2, title: 'Grinder', artist: 'Judas Priest', length: '3:57' },
  { id: 3, title: 'Metal Heart', artist: 'Accept', length: '5:23' },
  { id: 4, title: 'War Pigs', artist: 'Black Sabbath', length: '7:54' },
  { id: 5, title: 'Holy Diver', artist: 'Dio', length: '5:50' },
  { id: 6, title: 'Wasted Years - 2015 Remaster', artist: 'Iron Maiden', length: '5:09' },
  { id: 7, title: 'N.I.B. - 2009 Remaster', artist: 'Black Sabbath', length: '6:06' },
  { id: 8, title: 'All Guns Blazing', artist: 'Judas Priest', length: '3:57' },
  { id: 9, title: 'Heaven and Hell', artist: 'Black Sabbath', length: '6:57' },
      ],
      totalTime: '49 min 29 s',
      descripcion: 'Lista de únicamente Heavy Metal inglés para partirlo todo y luego no pagar nada.',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/33IsUriqw5bRR5L0XPusam?si=2w9zJYp1Sv-3gZqTyDU_sA', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg'  },
        { name: 'Apple', url: '#' },
        { name: 'YouTube', url: '#' },
      ]
    },
    {
      id: 6,
      title: 'Jetski',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/1200x/71/4d/e5/714de5f47a91e75a0c28d82c843cbb89.jpg',
      canciones: [
        { id: 1, title: 'WE NEED ALL DA VIBES (with Young Thug & Ty Dolla $ign)', artist: 'Playboi Carti, Young Thug, Ty Dolla $ign', length: '3:01' },
  { id: 2, title: 'Again', artist: 'Fetty Wap', length: '5:12' },
  { id: 3, title: 'COLE PIMP (with Ty Dolla $ign & Juicy J)', artist: 'Denzel Curry, Ty Dolla $ign, Juicy J', length: '3:38' },
  { id: 4, title: 'DO IT', artist: '¥$, Kanye West, Ty Dolla $ign', length: '3:45' },
  { id: 5, title: 'Lifestyle', artist: 'Rich Gang, Young Thug, Rich Homie Quan', length: '4:29' },
  { id: 6, title: 'Dark Thoughts', artist: 'Lil Tecca', length: '2:16' },
  { id: 7, title: 'The Percocet & Stripper Joint', artist: 'Future', length: '2:28' },
  { id: 8, title: 'Wyclef Jean', artist: 'Young Thug', length: '3:56' },
  { id: 9, title: 'ILoveUIHateU', artist: 'Playboi Carti', length: '2:15' },
  { id: 10, title: 'Surf (feat. Gunna)', artist: 'Young Thug, Gunna', length: '3:04' },
  { id: 11, title: 'WUSYANAME (feat. Youngboy Never Broke Again & Ty Dolla $ign)', artist: 'Tyler, The Creator, YoungBoy Never Broke Again, Ty Dolla $ign', length: '2:01' },
      ],
      totalTime: '32 min 50 s',
      descripcion: 'Trap americano que suena a despreocupación, cloro, altavoz JBL con poca batería y sangría muy cargada.',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/5xpubudYEhbQQTD7oqh8V7?si=79gnjWrpRDqosEjIe7ln-g', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg'  },
        { name: 'Apple', url: '#' },
        { name: 'YouTube', url: '#' },
      ]
    },
    {
      id: 7,
      title: 'Selected Ambient Pieces',
      autor: 'Jaime A.',
      coverUrl: 'https://i.pinimg.com/736x/d2/93/ac/d293acf299847e920fb66242e5bd965a.jpg',
      canciones: [
        { id: 1, title: '#3', artist: 'Aphex Twin', length: '7:44' },
  { id: 2, title: '新しい日の誕生', artist: '２８１４', length: '13:04' },
  { id: 3, title: '1/1 - Remastered 2004', artist: 'Brian Eno', length: '17:21' },
  { id: 4, title: 'GREEN', artist: 'Hiroshi Yoshimura', length: '5:14' },
  { id: 5, title: 'In a Silent Way', artist: 'Miles Davis', length: '19:52' },
        { id: 6, title: '#19', artist: 'Aphex Twin', length: '10:14' }
      ],
      totalTime: '1 h 13 min',
      descripcion: 'Colección de las grandes piezas del ambient y sus derivados a lo largo de la historia que ayudan a interpretar y entender la complejidad de un género que prioriza la textura y edición del sonido antes que el propio valor melódico.',
      links: [
        { name: 'Spotify', url: 'https://open.spotify.com/playlist/47YGmJqaZGkr4bAXTiwY4D?si=hzH2UcbeTD-7zGDtw8oezw', iconUrl: 'https://e.snmc.io/2.5/img/media_link_v2/spotifyDark32x32.svg'  },
        { name: 'Apple', url: '#' },
        { name: 'YouTube', url: '#' },
      ]
    },
    
  ];

  getAll(): Playlist[] {
    return this.playlists;
  }

  getById(id: number): Playlist | undefined {
    return this.playlists.find(p => p.id === id);
  }
}
