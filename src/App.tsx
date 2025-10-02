import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import foto1 from './fotos/foto1.jpg';
import foto2 from './fotos/foto2.jpg';
import foto3 from './fotos/foto3.jpg';
import foto4 from './fotos/foto4.jpg';
import foto5 from './fotos/foto5.jpg';
import foto6 from './fotos/foto6.jpg';
import foto7 from './fotos/foto7.jpg';
import foto8 from './fotos/foto8.jpg';
import foto9 from './fotos/foto9.jpg';
import foto10 from './fotos/foto10.jpg';
import foto11 from './fotos/foto11.jpg';
import foto12 from './fotos/foto12.jpg';
import foto13 from './fotos/foto13.jpg';
import foto14 from './fotos/foto14.jpg';
import foto15 from './fotos/foto15.jpg';
import foto16 from './fotos/foto16.jpg';
import foto17 from './fotos/foto17.jpg';
import foto18 from './fotos/foto18.jpg';
import foto19 from './fotos/foto19.jpg';
import foto20 from './fotos/foto20.jpg';
import foto21 from './fotos/foto21.jpg';
import foto22 from './fotos/foto22.jpg';
import foto23 from './fotos/foto23.jpg';
import foto24 from './fotos/foto24.jpg';



interface FloatingElement {
  id: number;
  type: 'text' | 'heart' | 'photo' | 'star';
  content?: string;
  x: number;
  y: number;
  color?: string;
  size?: number;
  animationDuration?: number;
}

function App() {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [nextId, setNextId] = useState(0);

  const frases = [
    "Te Amo ❤️",
    "Amor de mi vida",
    "Sos todo lo que soñé",
    "Me encantas 💕",
    "Sos perfecta",
    "Siempre juntos",
    "Sos mi futuro",
    "Con vos, todo es mejor",
    "Haces todo más lindo",
    "SOS EL AMOR DE MI VIDA PRI",
    "SOS EL AMOR DE MI VIDA PRI",
    "SOS EL AMOR DE MI VIDA PRI",
    "SOS EL AMOR DE MI VIDA PRI"
  ];

  const colors = [
    '#ff6b9d', '#ff1744', '#f50057', '#e91e63',
    '#ff4081', '#ff80ab', '#ffc0cb', '#ffb3d9',
    '#ff6ec7', '#ff1493', '#ff69b4', '#ffb6c1'
  ];

const photoUrls = [
  foto1, foto2, foto3, foto4, foto5, foto6, foto7, foto8,
  foto9, foto10, foto11, foto12, foto13, foto14, foto15, foto16,
  foto17, foto18, foto19, foto20, foto21, foto22, foto23, foto24
];



  const createRandomElement = () => {
    const types: ('text' | 'heart' | 'photo')[] = ['text', 'text', 'text', 'heart', 'heart', 'photo'];
    const type = types[Math.floor(Math.random() * types.length)];

    const newElement: FloatingElement = {
      id: nextId,
      type,
      x: Math.random() * 80 + 10,
      y: -10,
      animationDuration: Math.random() * 5 + 4
    };

    if (type === 'text') {
      newElement.content = frases[Math.floor(Math.random() * frases.length)];
      newElement.color = colors[Math.floor(Math.random() * colors.length)];
      newElement.size = Math.random() * 12 + 14;
    } else if (type === 'heart') {
      newElement.color = colors[Math.floor(Math.random() * colors.length)];
      newElement.size = Math.random() * 15 + 18;
    } else if (type === 'photo') {
      newElement.content = photoUrls[Math.floor(Math.random() * photoUrls.length)];
      newElement.size = Math.random() * 30 + 70;
    }

    setNextId(prev => prev + 1);
    return newElement;
  };

  const createShootingStar = () => {
    const star: FloatingElement = {
      id: nextId,
      type: 'star',
      x: Math.random() * 100,
      y: Math.random() * 50,
      animationDuration: Math.random() * 2 + 1
    };

    setNextId(prev => prev + 1);
    return star;
  };

  useEffect(() => {
    const intervalElements = setInterval(() => {
      const newElement = createRandomElement();
      setElements(prev => [...prev, newElement]);

      setTimeout(() => {
        setElements(prev => prev.filter(el => el.id !== newElement.id));
      }, newElement.animationDuration! * 1000);
    }, 300);

    const intervalStars = setInterval(() => {
      const star = createShootingStar();
      setElements(prev => [...prev, star]);

      setTimeout(() => {
        setElements(prev => prev.filter(el => el.id !== star.id));
      }, star.animationDuration! * 1000);
    }, 2500);

    return () => {
      clearInterval(intervalElements);
      clearInterval(intervalStars);
    };
  }, [nextId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black overflow-hidden relative">
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <h1 className="text-5xl md:text-6xl font-bold text-white/30 text-center px-4 mb-4">
          Te amo Pri
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-white/25 text-center px-4">
          Sos el amor de mi vida
        </h2>
      </div>
      {elements.map((element) => {
        if (element.type === 'star') {
          return (
            <div
              key={element.id}
              className="absolute shooting-star"
              style={{
                left: `${element.x}%`,
                top: `${element.y}%`,
                animationDuration: `${element.animationDuration}s`
              }}
            />
          );
        }

        return (
          <div
            key={element.id}
            className="absolute animate-float"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDuration: `${element.animationDuration}s`
            }}
          >
            {element.type === 'text' && (
              <span
                className="font-bold drop-shadow-lg select-none whitespace-nowrap px-2"
                style={{
                  color: element.color,
                  fontSize: `${element.size}px`,
                  textShadow: `0 0 10px ${element.color}80, 0 0 20px ${element.color}40`,
                  maxWidth: '90vw',
                  display: 'inline-block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {element.content}
              </span>
            )}

            {element.type === 'heart' && (
              <Heart
                fill={element.color}
                color={element.color}
                size={element.size}
                className="drop-shadow-lg animate-pulse-slow"
                style={{
                  filter: `drop-shadow(0 0 10px ${element.color})`
                }}
              />
            )}

            {element.type === 'photo' && (
              <div
                className="rounded-lg overflow-hidden border-4 border-white/80 shadow-2xl rotate-animation"
                style={{
                  width: `${element.size}px`,
                  height: `${element.size}px`
                }}
              >
                <img
                  src={element.content}
                  alt="Momento juntos"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default App;