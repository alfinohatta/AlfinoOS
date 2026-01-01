export type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverArt: string;
  audioSrc: string;
};

export const musicData: Song[] = [
  {
    id: 1,
    title: 'Starlight',
    artist: 'Muse',
    album: 'Black Holes and Revelations',
    duration: '0:21',
    coverArt: 'music-2',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/starlight-sample.mp3',
  },
  {
    id: 2,
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    duration: '0:27',
    coverArt: 'music-2',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/bohemian-rhapsody-sample.mp3',
  },
  {
    id: 3,
    title: 'Around the World',
    artist: 'Daft Punk',
    album: 'Homework',
    duration: '0:28',
    coverArt: 'music-3',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/around-the-world-sample.mp3',
  },
  {
    id: 4,
    title: 'Juicy',
    artist: 'The Notorious B.I.G.',
    album: 'Ready to Die',
    duration: '0:22',
    coverArt: 'music-4',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/juicy-sample.mp3',
  },
  {
    id: 5,
    title: 'Moonlight Sonata',
    artist: 'Ludwig van Beethoven',
    album: 'Classical Favorites',
    duration: '0:29',
    coverArt: 'music-5',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/moonlight-sonata-sample.mp3',
  },
  {
    id: 6,
    title: 'So What',
    artist: 'Miles Davis',
    album: 'Kind of Blue',
    duration: '0:26',
    coverArt: 'music-6',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/so-what-sample.mp3',
  },
  {
    id: 7,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '0:20',
    coverArt: 'music-1',
    audioSrc: 'https://storage.googleapis.com/studioprompt-public-static/blinding-lights-sample.mp3',
  },
];
