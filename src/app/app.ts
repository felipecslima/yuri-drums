import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly showreelUrl = 'https://www.youtube.com/@yurialves7389/videos';
  private readonly rawVideos = [
    {
      id: '5SSqySDIWMw',
      title: 'Bloody Cape - Deftones | Drum Cover | Yuri Alves.'
    },
    {
      id: '74nx1qbA4jQ',
      title: 'I, The Creator | Monuments | DrumCover | Yuri Alves |'
    },
    {
      id: '99Bw9wz2Peg',
      title: "Mr. Highway's Thinking About The End | Bass and Drums Cover | Feat. Felipe Lima."
    },
    {
      id: 'I6oFrAIvtX4',
      title: 'Coldrain - Mayday Drum cover | Yuri Alves'
    },
    {
      id: 'NPTbFeL1Ki0',
      title: 'ANIMALS - Architects | Bass and Drum Cover | Felipe Lima | Yuri Alves.'
    },
    {
      id: 'RgOKlT_py2E',
      title: 'Bridge Burning - Foo Fighters | DrumCover | Yuri Alves.'
    },
    {
      id: 'XJdZnubltjM',
      title: 'Convicted In Life - Sepultura | DrumCover | Yuri Alves'
    },
    {
      id: 'cclEIo_nzM4',
      title: 'Hexagram - Deftones | DrumCover | Yuri Alves'
    }
  ];

  private readonly shuffledRawVideos = this.shuffle(this.rawVideos);
  private readonly heroVideoId = this.shuffledRawVideos[0]?.id ?? '5SSqySDIWMw';
  protected readonly heroVideoUrl = this.toSafeEmbed(
    `${this.heroVideoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${this.heroVideoId}&rel=0&modestbranding=1&playsinline=1`
  );
  protected readonly activeVideoIds = signal<string[]>([]);

  protected readonly works = [
    {
      title: 'Evanescence Tribute',
      type: 'Turne nacional 2025',
      description: 'Projeto de grande visibilidade com agenda nacional e alta exposicao no circuito rock.',
      year: '2025'
    },
    {
      title: 'Rasengan',
      type: 'Rock / Metal',
      description: 'Atuacao constante em palcos locais com repertorio pesado e performance de alta energia.',
      year: 'Atual'
    },
    {
      title: 'All Still Burns',
      type: 'Metal moderno',
      description: 'Projeto focado em peso, precisao tecnica e sonoridade contemporanea.',
      year: 'Atual'
    },
    {
      title: 'Prevail Over Death',
      type: 'Metal extremo',
      description: 'Execucao de alta intensidade, velocidade e controle dinamico para repertorio extremo.',
      year: 'Atual'
    },
    {
      title: 'Korn Cover',
      type: 'Tributo',
      description: 'Interpretacao de grooves iconicos com identidade propria e timbres agressivos.',
      year: 'Atual'
    }
  ];

  protected readonly highlights = [
    '9 anos de experiencia na bateria',
    '2 anos de dedicacao integral a musica',
    'Base em Belem - PA',
    'Atuacao em rock alternativo, metal moderno e metal extremo'
  ];

  protected readonly influences = ['Eloy Casagrande', 'Alex Rudinger', 'Luke Holland'];

  protected readonly setup = ['Baquetas Promark', 'Pedais Pearl Eliminator', 'Peles Evans'];

  protected readonly socials = [
    {
      label: 'Instagram',
      handle: '@yuriog7',
      url: 'https://www.instagram.com/yuriog7/'
    },
    {
      label: 'YouTube',
      handle: '@yurialves7389',
      url: 'https://www.youtube.com/@yurialves7389/videos'
    },
    {
      label: 'TikTok',
      handle: '@yuriog71',
      url: 'https://www.tiktok.com/@yuriog71'
    }
  ];

  protected readonly photos = [
    {
      src: '/images/470932599_576445498332879_953144333668396179_n..webp',
      alt: 'Yuri tocando bateria no palco com iluminacao azul'
    },
    {
      src: '/images/620901094_18501716233078642_6706133552552391817_n..webp',
      alt: 'Yuri em close tocando bateria'
    },
    {
      src: '/images/470918545_2903636596476719_7148006779446522982_n..webp',
      alt: 'Yuri ajustando a bateria durante o show'
    },
    {
      src: '/images/626725955_18107442856666542_2090131543637295541_n..webp',
      alt: 'Retrato de Yuri com baquetas no palco'
    },
    {
      src: '/images/470942651_492493939986258_5464800885288950085_n..webp',
      alt: 'Yuri tocando bateria com luz laranja'
    },
    {
      src: '/images/471534999_1292327995292282_8178044667711808053_n..webp',
      alt: 'Retrato preto e branco de Yuri'
    },
    {
      src: '/images/471545663_562943333225026_3692075635231960934_n..webp',
      alt: 'Retrato de Yuri com baquetas'
    },
    {
      src: '/images/631759411_17975033087994215_1482568090629367472_n..jpg',
      alt: 'Yuri em retrato de estudio'
    }
  ];

  protected readonly videos: {
    id: string;
    title: string;
    safeEmbed: SafeResourceUrl;
    watchUrl: string;
    thumbnailUrl: string;
  }[] =
    this.shuffledRawVideos.map((video) => ({
      id: video.id,
      title: video.title,
      safeEmbed: this.toSafeEmbed(video.id),
      watchUrl: `https://www.youtube.com/watch?v=${video.id}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
    }));

  private toSafeEmbed(videoId: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }

  protected activateVideo(videoId: string): void {
    if (this.activeVideoIds().includes(videoId)) {
      return;
    }
    this.activeVideoIds.set([...this.activeVideoIds(), videoId]);
  }

  protected isVideoActive(videoId: string): boolean {
    return this.activeVideoIds().includes(videoId);
  }

  private shuffle<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}
