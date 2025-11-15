import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { VideoCard } from './components/VideoCard';
import { BottomNav } from './components/BottomNav';
import { MapView } from './components/MapView';

interface VideoData {
  id: string;
  username: string;
  handle: string;
  caption: string;
  musicName: string;
  musicArtist: string;
  profilePic: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isSaved: boolean;
}

const mockVideos: VideoData[] = [
  {
    id: '1',
    username: 'Sarah Chen',
    handle: '@sarahcreates',
    caption: 'Morning coffee routine ☕️ Who else needs this to start their day? #morningvibes',
    musicName: 'Chill Vibes',
    musicArtist: 'Lo-Fi Beats',
    profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    likes: 12400,
    comments: 284,
    isLiked: false,
    isSaved: false,
  },
  {
    id: '2',
    username: 'Alex Rivera',
    handle: '@alexplores',
    caption: 'Sunset hike was absolutely worth it 🌅 #nature #adventure',
    musicName: 'Summer Dreams',
    musicArtist: 'Nature Sounds',
    profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    likes: 24800,
    comments: 512,
    isLiked: true,
    isSaved: false,
  },
  {
    id: '3',
    username: 'Maya Johnson',
    handle: '@mayastyle',
    caption: 'Outfit of the day! Love these colors together 💜✨ #fashion #ootd',
    musicName: 'Upbeat Pop',
    musicArtist: 'Various Artists',
    profilePic: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    likes: 18200,
    comments: 392,
    isLiked: false,
    isSaved: true,
  },
];

export default function App() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [videos, setVideos] = useState(mockVideos);
  const [activeTab, setActiveTab] = useState('inspo');

  const handleLike = (id: string) => {
    setVideos(videos.map(video => 
      video.id === id 
        ? { ...video, isLiked: !video.isLiked, likes: video.isLiked ? video.likes - 1 : video.likes + 1 }
        : video
    ));
  };

  const handleSave = (id: string) => {
    setVideos(videos.map(video => 
      video.id === id 
        ? { ...video, isSaved: !video.isSaved }
        : video
    ));
  };

  const currentVideo = videos[currentVideoIndex];

  return (
    <div className="relative h-screen w-full max-w-md mx-auto overflow-hidden bg-gradient-to-b from-purple-50 via-amber-50 to-yellow-50">
      <TopBar />
      
      {activeTab === 'inspo' ? (
        <div className="absolute inset-0 flex items-center justify-center pt-16 pb-20">
          <VideoCard
            video={currentVideo}
            onLike={handleLike}
            onSave={handleSave}
          />
        </div>
      ) : activeTab === 'map' ? (
        <div className="absolute inset-0 pt-16 pb-20 px-4">
          <MapView />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center pt-16 pb-20">
          <div className="text-center">
            <p className="text-gray-600">Vista de {activeTab}</p>
            <p className="text-sm text-gray-400 mt-2">Próximamente...</p>
          </div>
        </div>
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}