export interface Cancion {
  id: number;
  title: string;
  artist: string;
  length?: string; // "2:56"
}

export interface AppLink {
  name: string;
  url: string;
  iconUrl?: string; // placeholder (luego lo sustituyes)
}

export interface Playlist {
  id: number;
  title: string;
  autor: string;
  coverUrl: string;
  canciones: Cancion[];

  totalTime?: string;    // "1 h 03 min"
  descripcion?: string;  // texto breve
  links?: AppLink[];     // botones cuadrados
}
