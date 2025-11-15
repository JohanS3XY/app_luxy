import { Heart, MessageCircle, Share2, Bookmark, Music2, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import backgroundImage from 'figma:asset/debad11d6a28264983ef7f54fed07a4c6f53b0fe.png';

interface VideoCardProps {
  video: {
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
  };
  onLike: (id: string) => void;
  onSave: (id: string) => void;
}

export function VideoCard({ video, onLike, onSave }: VideoCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="relative w-[90%] h-[75vh] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-200 via-amber-200 to-yellow-200">
      {/* Video placeholder with background image */}
      <div className="absolute inset-0">
        <img 
          src={backgroundImage} 
          alt="Travel destination" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>
      
      {/* Add to trip button - Left side */}
      <div className="absolute left-3 top-6 z-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 shadow-lg hover:bg-white/30 transition-all"
        >
          <motion.div
            animate={{ rotate: [0, 90, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Plus className="w-4 h-4 text-white" />
          </motion.div>
          <span className="text-sm text-white">Add to trip</span>
        </motion.button>
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 pb-6">
        {/* User info and caption */}
        <div className="text-white mb-4 pr-16">
          <div className="flex items-center gap-2 mb-2">
            <span>{video.username}</span>
            <span className="opacity-70">{video.handle}</span>
          </div>
          <p className="text-sm mb-3 line-clamp-2">
            {video.caption}
          </p>
          
          {/* Music info */}
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Music2 className="w-4 h-4" />
            <span className="line-clamp-1">
              {video.musicName} · {video.musicArtist}
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons - Right side */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5">
        {/* Profile picture */}
        <button className="relative">
          <ImageWithFallback
            src={video.profilePic}
            alt={video.username}
            className="w-12 h-12 rounded-full border-2 border-white object-cover"
          />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-amber-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs">
            +
          </div>
        </button>

        {/* Like button */}
        <button
          onClick={() => onLike(video.id)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className={`p-3 rounded-full bg-white/20 backdrop-blur-sm transition-all ${
            video.isLiked ? 'bg-amber-500/40' : 'hover:bg-white/30'
          }`}>
            <Heart
              className={`w-6 h-6 transition-all ${
                video.isLiked 
                  ? 'fill-amber-500 text-amber-500 scale-110' 
                  : 'text-white'
              }`}
            />
          </div>
          <span className="text-white text-xs">
            {formatNumber(video.likes)}
          </span>
        </button>

        {/* Comment button */}
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs">
            {formatNumber(video.comments)}
          </span>
        </button>

        {/* Share button */}
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all">
            <Share2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs">Share</span>
        </button>

        {/* Save button */}
        <button
          onClick={() => onSave(video.id)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className={`p-3 rounded-full bg-white/20 backdrop-blur-sm transition-all ${
            video.isSaved ? 'bg-yellow-500/40' : 'hover:bg-white/30'
          }`}>
            <Bookmark
              className={`w-6 h-6 transition-all ${
                video.isSaved 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'text-white'
              }`}
            />
          </div>
          <span className="text-white text-xs">Save</span>
        </button>
      </div>
    </div>
  );
}