'use client';
import { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import Image from 'next/image';
import {
  X,
  Maximize,
  Minimize,
  Camera,
  Trash2,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { PhotosIcon } from '@/lib/icons';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface PhotosWindowProps {
  onClose: () => void;
}

const RestoreIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
        <path d="M10.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const filters = [
    { name: 'None', class: 'filter-none' },
    { name: 'Grayscale', class: 'filter-grayscale' },
    { name: 'Sepia', class: 'filter-sepia' },
    { name: 'Vintage', class: 'filter-sepia contrast-75 brightness-125 saturate-75' },
    { name: 'Cinematic', class: 'contrast-125 saturate-75' },
    { name: 'Neon', class: 'saturate-200 contrast-150' },
    { name: 'Warm', class: 'sepia-20' },
    { name: 'Cool', class: 'hue-rotate-180' },
];

export default function PhotosWindow({ onClose }: PhotosWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('None');
  
  const nodeRef = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (context) {
        const selectedFilter = filters.find(f => f.name === activeFilter);
        context.filter = selectedFilter ? getComputedStyle(video).filter : 'none';
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        context.filter = 'none';
        const dataUrl = canvas.toDataURL('image/png');
        setCapturedImages(prev => [dataUrl, ...prev]);
        setSelectedImage(dataUrl);
    }
  };

  const downloadImage = (image: string) => {
    const link = document.createElement('a');
    link.href = image;
    link.download = `capture-${new Date().getTime()}.png`;
    link.click();
  };

  const deleteImage = (imageToDelete: string) => {
    setCapturedImages(prev => prev.filter(img => img !== imageToDelete));
    if (selectedImage === imageToDelete) {
        setSelectedImage(capturedImages.length > 1 ? capturedImages.find(img => img !== imageToDelete) || null : null);
    }
  }


  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" disabled={isMaximized}>
      <div
        ref={nodeRef}
        className={cn(
          'absolute glass-card shadow-2xl rounded-lg flex flex-col',
          isMaximized 
            ? 'w-full h-[calc(100vh-48px)] top-0 left-0 rounded-none' 
            : 'w-[90vw] md:w-[80vw] lg:w-[70vw] h-[80vh] max-w-5xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
          'transition-all duration-200 ease-in-out'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <PhotosIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Photos</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              <Minimize className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {isMaximized ? <RestoreIcon /> : <Maximize className="h-4 w-4" />}
            </button>
            <button
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-red-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row flex-grow min-h-0 bg-white/60 dark:bg-gray-800/60 rounded-b-lg overflow-hidden">
            <div className='flex-grow p-2 md:p-4 flex flex-col items-center justify-center bg-black/50 relative'>
                <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
                    <video 
                        ref={videoRef} 
                        className={cn("w-full h-full object-contain transition-all duration-300", filters.find(f => f.name === activeFilter)?.class)}
                        autoPlay 
                        muted 
                        playsInline 
                    />
                     {hasCameraPermission === false && (
                        <div className='absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white p-8'>
                            <Camera className='w-16 h-16 mb-4 opacity-50' />
                            <Alert variant="destructive">
                                <AlertTitle>Camera Access Required</AlertTitle>
                                <AlertDescription>
                                    Please allow camera access in your browser to use this feature.
                                </AlertDescription>
                            </Alert>
                        </div>
                    )}
                </div>
               
                <canvas ref={canvasRef} className="hidden"></canvas>
                 <Button 
                    onClick={takePhoto}
                    disabled={!hasCameraPermission}
                    size="lg"
                    className="absolute bottom-20 md:bottom-24 h-16 w-16 rounded-full border-4 border-white bg-black/20 hover:bg-black/40 ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                    <Camera className="h-8 w-8 text-white" />
                </Button>
                <div className="absolute bottom-4 left-0 right-0">
                    <ScrollArea className="w-full whitespace-nowrap">
                        <div className="flex space-x-2 justify-center p-4">
                        {filters.map((filter) => (
                            <button
                                key={filter.name}
                                onClick={() => setActiveFilter(filter.name)}
                                className={cn(
                                    "px-4 py-2 text-sm rounded-full transition-colors",
                                    activeFilter === filter.name
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-black/30 text-white hover:bg-black/50"
                                )}
                                >
                                {filter.name}
                            </button>
                        ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                </div>
            </div>
            <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-gray-500/10 p-2 flex flex-col">
                <h3 className="font-semibold p-2">Captured Photos ({capturedImages.length})</h3>
                {capturedImages.length > 0 ? (
                    <div className="flex-grow overflow-y-auto pr-1">
                        <div className="grid grid-cols-2 gap-2">
                            {capturedImages.map((img, index) => (
                                <div key={index} className="relative group aspect-square">
                                    <Image 
                                        src={img} 
                                        alt={`Captured photo ${index + 1}`} 
                                        fill
                                        className="object-cover rounded-md cursor-pointer"
                                        onClick={() => setSelectedImage(img)}
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <Button size="icon" variant="destructive" onClick={() => deleteImage(img)}>
                                            <Trash2 className='h-4 w-4' />
                                        </Button>
                                        <Button size="icon" onClick={() => downloadImage(img)}>
                                            <Download className='h-4 w-4' />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className='flex-grow flex flex-col items-center justify-center text-center text-muted-foreground p-4'>
                        <Camera className='h-12 w-12 mb-2 opacity-50' />
                        <p className='text-sm'>Your captured photos will appear here.</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </Draggable>
  );
}
