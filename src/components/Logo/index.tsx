"use client"
import React, { useState, useEffect, JSX } from 'react';
import { ArrowUpRight, Sparkles, Compass, Layers, Palette, Type } from 'lucide-react';
import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';
import { ChevronDown, Eye, Flame, Scale, Target } from 'lucide-react';

interface LogoElementType {
  name: string;
  description: string;
  color: string;
  icon: 'shape' | 'color' | 'type' | 'concept' | 'motion';
  position?: { x: number; y: number };
}

interface ModernLogoPhilosophyProps {
  organizationName?: string;
  logoUrl?: string;
  cabinetImage?: string;
  accentColor?: string;
  logoElements?: LogoElementType[];
  tagline?: string;
}

interface CabinetMeaning {
  word: string;
  meaning: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface CabinetInfo {
  title: string;
  subtitle: string;
  description: string;
  meanings: CabinetMeaning[];
  vision: string;
  mission: string[];
}

interface MousePosition {
  x: number;
  y: number;
}

const ModernLogoPhilosophy: React.FC<ModernLogoPhilosophyProps> = ({
  organizationName = "DPM KM FISHIPOL",
  logoUrl = "/images/logo/logo.png",
  cabinetImage = "/images/about/about-image-cabinet.png",
  accentColor = "#6366F1",
  logoElements = [
    {
      name: "Bentuk Atap",
      description: "Atap ini melambangkan perlindungan, persatuan, dan kepemimpinan DPM KM FISHIPOL, mempresentasikan perannya dalam menjaga hak mahasiswa melalui legislasi, pengawasan, dan advokasi. Juga mencerminkan DPM sebagai naungan bagi organisasi mahasiswa di Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik, memastikan semua entitas berjalan selaras demi kepentingan bersama.",
      color: "#96102E",
      icon: "shape",
      position: { x: 100, y: 30 }
    },
    {
      name: "Warna Merah",
      description: "Warna merah dalam logo DPM KM FISHIPOL melambangkan keberanian, semangat, dan ketegasan lembaga legislatif mahasiswa dalam menjalankan tugasnya. Merah mencerminkan perjuangan dan tekad untuk mengawal kepentingan mahasiswa serta menegakkan keadilan di Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik. Selain itu, warna ini juga menunjukkan kepemimpinan yang berani dalam menyuarakan aspirasi, keberpihakan pada kebenaran, serta komitmen untuk bertindak dengan integritas dan tanggung jawab demi lingkungan akademik yang lebih baik.",
      color: "#96102E",
      icon: "color",
      position: { x: 0, y: 60 }
    },
    {
      name: "Bentuk Tiga Pilar",
      description: "Tiga pilar dalam logo ini mempresentasikan tiga fungsi utama DPM KM FISHIPOL, yaitu legislasi, pengawasan, dan advokasi. Pilar-pilar ini juga mencerminkan fondasi parlemen yang kokoh dan berintegritas, di mana setiap kebijakan dan keputusan yang diambil senantiasa berlandaskan pada prinsip keadilan, kebenaran, serta keberpihakan terhadap kepentingan mahasiswa.",
      color: "#96102E",
      icon: "shape",
      position: { x: 90, y: 100 }
    }
  ]
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [activeElement, setActiveElement] = useState<number | null>(null);
  const [isLogoHovered, setIsLogoHovered] = useState<boolean>(false);
  const [visibleElements, setVisibleElements] = useState<boolean[]>(Array(logoElements.length).fill(false));
  const [showConnectors, setShowConnectors] = useState<boolean>(false);

  const cabinetInfo: CabinetInfo = {
    title: "Parlemen Flamma Justitia",
    subtitle: "Simbol Semangat Perjuangan dan Keadilan",
    description: `Parlemen Flamma Justitia adalah simbol semangat perjuangan dan keadilan di legislatif mahasiswa. Nama ini mencerminkan tekad untuk memperjuangkan aspirasi dan memperjuangkan keadilan bagi mahasiswa dengan keberanian dan integritas.`,
    meanings: [
      {
        word: "Flamma",
        meaning: "Melambangkan semangat dan energi untuk perubahan",
        color: "#96102E",
        icon: Flame
      },
      {
        word: "Justitia", 
        meaning: "Menunjukkan komitmen terhadap kebenaran dan tanggung jawab",
        color: "#96102E",
        icon: Scale
      }
    ],
    vision: "Terwujudnya Dewan Perwakilan Mahasiswa Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik Universitas Negeri Yogyakarta sebagai lembaga legislatif yang responsif dan aspiratif terhadap kebutuhan mahasiswa, transparan dan berintegritas dalam merumuskan kebijakan, serta memperjuangkan dengan penuh keadilan dan profesionalisme demi kepentingan keluarga mahasiswa Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik Universitas Negeri Yogyakarta.",
    mission: [
      "Menjaga netralitas DPM FISHIPOL UNY dalam merumuskan kebijakan dan pengambilan keputusan.",
      "Mengoptimalkan pelaksanaan fungsi legislasi, pengawasan, dan advokasi untuk memenuhi kebutuhan dan aspirasi mahasiswa secara efektif.",
      "Menjunjung tinggi kepentingan keluarga Mahasiswa Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik Universitas Negeri Yogyakarta pada setiap kebijakannya.",
      "Menjalin sinergi yang erat dengan Badan Eksekutif Mahasiswa dan Birokrasi Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik untuk menciptakan kebijakan yang mendukung kesejahteraan keluarga mahasiswa Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik.",
      "Mewujudkan hubungan antar organisasi mahasiswa di Fakultas Ilmu Sosial, Hukum, dan Ilmu Politik dengan memfasilitasi dialog konstruktif yang berorientasi pada kemajuan bersama."
    ]
  };

  const getIconComponent = (iconType: string): JSX.Element => {
    switch (iconType) {
      case 'shape':
        return <Layers className="w-5 h-5" />;
      case 'color':
        return <Palette className="w-5 h-5" />;
      case 'type':
        return <Type className="w-5 h-5" />;
      case 'concept':
        return <Compass className="w-5 h-5" />;
      case 'motion':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const handleToggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    logoElements.forEach((_, index) => {
      setTimeout(() => {
        setVisibleElements(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, 300 * index);
    });

    setTimeout(() => {
      setShowConnectors(true);
    }, 300 * logoElements.length + 300);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logoElements.length]);

  return (
    <section
      id="team"
      className="overflow-hidden relative bg-gray-1 pb-12 pt-20 dark:bg-dark-2 lg:pb-[90px] lg:pt-[120px]"
    >
      <div className="container">
        <div 
          className="relative w-full mb-8 z-0"
        >
          <Image 
            src={cabinetImage} 
            alt={`${organizationName} Cabinet`}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: '100%', height: 'auto' }}
            className="rounded-2xl shadow-lg transition-transform duration-300"
            priority
          />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div 
              className="absolute w-96 h-96 rounded-full opacity-20 animate-pulse"
              style={{
                background: 'radial-gradient(circle, #FF6B6B 0%, transparent 70%)',
                left: `${30 + mousePosition.x * 0.3}%`,
                top: `${20 + mousePosition.y * 0.2}%`,
                transform: 'translate(-50%, -50%)'
              }}
            />
            <div 
              className="absolute w-64 h-64 rounded-full opacity-15 animate-pulse"
              style={{
                background: 'radial-gradient(circle, #FF6B6B 0%, transparent 70%)',
                right: `${20 + mousePosition.x * 0.2}%`,
                bottom: `${30 + mousePosition.y * 0.1}%`,
                transform: 'translate(50%, 50%)',
                animationDelay: '1s'
              }}
            />
          </div>
          <div className="absolute inset-0 flex mt-72 items-center justify-center z-10">
            <button 
              onClick={handleToggleExpanded}
              className="flex items-center space-x-2 bg-white/30 backdrop-blur-sm text-white rounded-full px-8 py-3 hover:bg-white/40 transition-all duration-300 hover:scale-105 border border-white/30 shadow-lg"
            >
              <Eye className="w-5 h-5" />
              <span className="font-medium">
                {isExpanded ? 'Tutup Detail' : 'Pelajari Lebih Lanjut'}
              </span>
              <ChevronDown 
                className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
              />
            </button>
          </div>
        </div>
        <div 
          className={`transition-all duration-700 ease-out overflow-hidden ${
            isExpanded ? 'max-h-screen opacity-100 mt-6 mb-10 ' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1 bg-white/95 dark:bg-dark backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800">
              <div className="flex items-center mb-4">
                <Target className="w-6 h-6 text-[#96102E] mr-3" />
                <h3 className="text-xl font-bold text-[#96102E] dark:text-white">Visi</h3>
              </div>
              <p className="text-gray-700 dark:text-dark-6 leading-relaxed text-justify">
                {cabinetInfo.vision}
              </p>
            </div>

            <div className="md:col-span-2 bg-white/95 dark:bg-dark backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800">
              <div className="flex items-center mb-4">
                <Target className="w-6 h-6 text-[#96102E] mr-3" />
                <h3 className="text-xl font-bold text-[#96102E] dark:text-white">Misi</h3>
              </div>
              {Array.isArray(cabinetInfo.mission) ? 
                cabinetInfo.mission.map((missionItem, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-[#96102E] text-white text-sm font-semibold rounded-full mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-gray-700 dark:text-dark-6 leading-relaxed text-justify">{missionItem}</p>
                  </li>
                )) : 
                <p className="text-gray-700 leading-relaxed text-justify">{cabinetInfo.mission}</p>
              }
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
              Makna Nama Kabinet
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {cabinetInfo.meanings.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className={`relative bg-white/95 dark:bg-dark backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800 cursor-pointer transition-all duration-500 hover:scale-105 ${
                      activeCard === index ? 'ring-4 ring-blue-200' : ''
                    }`}
                    style={{
                      transform: activeCard === index ? 'perspective(1000px) rotateY(5deg)' : 'perspective(1000px) rotateY(0deg)',
                      boxShadow: activeCard === index ? `0 25px 50px -12px ${item.color}40` : ''
                    }}
                    onMouseEnter={() => setActiveCard(index)}
                    onMouseLeave={() => setActiveCard(null)}
                  >
                    <div className="flex items-center mb-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center mr-4 shadow-lg"
                        style={{ backgroundColor: item.color }}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold" style={{ color: item.color }}>
                        {item.word}
                      </h4>
                    </div>
                    <p className="text-gray-700 dark:text-dark-6 text-lg leading-relaxed">
                      {item.meaning}
                    </p>
                    
                    {activeCard === index && (
                      <div className="absolute top-2 right-2">
                        <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center mt-6 md:hidden">
            <button 
              onClick={() => setIsExpanded(false)}
              className="bg-gray-800 text-white rounded-full px-6 py-3 hover:bg-gray-700 transition-colors duration-300"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-4">

        <div className="mb-[60px]">
          <SectionTitle
            subtitle="Filosofi Logo"
            title="Makna di Balik Identitas Kabinet 2025/2026"
            paragraph="Logo Kabinet 2025/2026 mencerminkan semangat kolektif, perjuangan, dan komitmen kami sebagai perwakilan mahasiswa FISHIPOL UNY dalam mewujudkan perubahan yang bermakna."
            width="640px"
            center
          />
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="w-full lg:w-1/2 aspect-square max-w-lg mx-auto relative">
            <div 
              className="w-full aspect-square mx-auto relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-700"
              style={{ 
                transform: isLogoHovered ? 'perspective(1000px) rotateY(10deg) rotateX(-10deg)' : 'perspective(1000px) rotateY(0) rotateX(0)',
                boxShadow: isLogoHovered ? `0 25px 50px -12px ${accentColor}66` : '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              <div className="relative w-full h-full">
                <Image 
                  src={logoUrl} 
                  alt={`${organizationName} Logo`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 33vw"
                  style={{ objectFit: 'contain' }}
                  className='p-6'
                  priority
                />
              </div>
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6"
              >
                <h3 className="text-white text-xl font-bold">{organizationName}</h3>
                <div className="mt-2 flex items-center">
                  <span className="text-white/80 text-sm">Tahun Kabinet 2025/2026</span>
                  <ArrowUpRight className="w-4 h-4 text-white/80 ml-1" />
                </div>
              </div>
            </div>

            <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
              {logoElements.map((element, index) => (
                <g key={`connector-${index}`} opacity={showConnectors && visibleElements[index] ? "1" : "0"} className="transition-opacity duration-1000">
                  {index === 0 && (
                    <>
                      <line 
                        x1="50%" 
                        y1="13%" 
                        x2={`${element.position?.x}%`} 
                        y2={`${element.position?.y}%`} 
                        stroke={"#FFFFFF"}
                        strokeWidth="2"
                        strokeDasharray="2,2"
                        className="opacity-60"
                      />
                      <circle 
                        cx={`${element.position?.x}%`} 
                        cy={`${element.position?.y}%`} 
                        r="8" 
                        fill={"#FFFFFF"}
                      />
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <line 
                        x1="50%" 
                        y1="13%" 
                        x2={`${element.position?.x}%`} 
                        y2={`${element.position?.y}%`} 
                        stroke={"#FFFFFF"}
                        strokeWidth="2"
                        strokeDasharray="2,2"
                        className="opacity-60"
                      />
                      <line 
                        x1="50%" 
                        y1="50%" 
                        x2={`${element.position?.x}%`} 
                        y2={`${element.position?.y}%`} 
                        stroke={"#FFFFFF"}
                        strokeWidth="2"
                        strokeDasharray="2,2"
                        className="opacity-60"
                      />
                      <circle 
                        cx={`${element.position?.x}%`} 
                        cy={`${element.position?.y}%`} 
                        r="8" 
                        fill={element.color}
                      />
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <line 
                        x1="50%" 
                        y1="50%" 
                        x2={`${element.position?.x}%`} 
                        y2={`${element.position?.y}%`} 
                        stroke={"#FFFFFF"}
                        strokeWidth="2"
                        strokeDasharray="2,2"
                        className="opacity-60"
                      />
                      <circle 
                        cx={`${element.position?.x}%`} 
                        cy={`${element.position?.y}%`} 
                        r="8" 
                        fill={element.color}
                      />
                    </>
                  )}
                </g>
              ))}
            </svg>

            {logoElements.map((element, index) => (
              <div 
                key={`tooltip-${index}`}
                className={`absolute p-1 transition-all duration-500 ${visibleElements[index] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{
                  left: `${element.position?.x}%`,
                  top: `${element.position?.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <button
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 ${activeElement === index ? 'ring-2 ring-offset-2' : ''}`}
                  style={{ 
                    backgroundColor: element.color
                  }}
                  onClick={() => setActiveElement(index === activeElement ? null : index)}
                >
                  <span className="text-white">
                    {getIconComponent(element.icon)}
                  </span>
                </button>
                
                {activeElement === index && (
                  <div 
                    className="absolute z-20 w-64 bg-white rounded-xl shadow-xl p-4 transition-opacity duration-300"
                    style={{
                      left: element.position!.x > 50 ? '-270px' : '50px',
                      top: element.position!.y > 50 ? '-150px' : '0',
                      opacity: 1
                    }}
                  >
                    <div className="flex items-center mb-2">
                      <span
                        className="w-8 h-8 rounded-lg mr-3 flex items-center justify-center text-white"
                        style={{ backgroundColor: element.color }}
                      >
                        {getIconComponent(element.icon)}
                      </span>
                      <h4 className="font-semibold">{element.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 text-justify">{element.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="w-full lg:w-1/2">
            <div className="space-y-6">
              <div className="bg-white dark:bg-dark backdrop-blur-sm border border-gray-100 dark:border-gray-800 rounded-xl p-6 shadow-lg">
                <h4 className="font-semibold mb-3 text-gray-800 dark:text-white">Elemen Utama</h4>
                <ul className="space-y-4">
                  {logoElements.map((element, idx) => (
                    <li 
                      key={idx} 
                      className={`flex items-start transition-all duration-300 cursor-pointer p-4 rounded-lg ${activeElement === idx ? 'bg-gray-50 dark:bg-gray-800' : 'hover:bg-gray-50'} dark:hover:bg-gray-800`}
                      onClick={() => setActiveElement(idx === activeElement ? null : idx)}
                    >
                      <span 
                        className="w-10 h-10 rounded-full p-2 flex items-center justify-center text-white flex-shrink-0 mt-0.5 mr-3"
                        style={{ backgroundColor: element.color }}
                      >
                        {getIconComponent(element.icon)}
                      </span>
                      <div>
                        <h5 className="font-medium text-gray-800 dark:text-white">{element.name}</h5>
                        <p className="text-sm text-gray-600 dark:text-dark-6 mt-1 text-justify">{element.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center">
                <div className="h-px flex-grow bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                <span className="px-4 text-sm text-gray-500">Interaktif</span>
                <div className="h-px flex-grow bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              </div>
              
              <p className="text-sm text-gray-500 text-center">
                Klik pada elemen untuk menjelajahi makna di balik setiap aspek desain
              </p>
            </div>
          </div>
        </div>
      </div>

      <div 
        className="fixed w-4 h-4 rounded-full pointer-events-none mix-blend-difference z-50 transition-transform duration-100 ease-out"
        style={{ 
          backgroundColor: accentColor,
          transform: `translate(-50%, -50%) scale(${isLogoHovered ? 2 : 1})`,
          opacity: 0.75
        }}
      ></div>
    </section>
  );
};

export default ModernLogoPhilosophy;