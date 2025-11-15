import { useEffect, useState } from "react";

interface YouTubePreviewProps {
  url: string;
  onMetadataLoaded?: (title: string, thumbnail: string) => void;
}

const YouTubePreview = ({ url, onMetadataLoaded }: YouTubePreviewProps) => {
  const [videoData, setVideoData] = useState<{ title: string; thumbnail: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const extractVideoId = (url: string) => {
      const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      ];

      for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
      }
      return null;
    };

    const fetchVideoData = async () => {
      if (!url || url.trim() === "") {
        setVideoData(null);
        return;
      }

      const videoId = extractVideoId(url);
      if (!videoId) {
        setVideoData(null);
        return;
      }

      setLoading(true);

      try {
        // Using oEmbed API which doesn't require API key
        const response = await fetch(
          `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
        );

        if (response.ok) {
          const data = await response.json();
          const thumbnail = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

          setVideoData({
            title: data.title,
            thumbnail,
          });

          if (onMetadataLoaded) {
            onMetadataLoaded(data.title, thumbnail);
          }
        } else {
          setVideoData(null);
        }
      } catch (error) {
        console.error("Error fetching video data:", error);
        setVideoData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchVideoData();
  }, [url, onMetadataLoaded]);

  if (!url || url.trim() === "") return null;
  if (loading) return <div className="text-xs text-muted-foreground italic">Loading preview...</div>;
  if (!videoData) return null;

  return (
    <div className="flex gap-3 p-2 bg-muted/30 rounded-lg border border-border/50">
      <img
        src={videoData.thumbnail}
        alt={videoData.title}
        className="w-20 h-14 object-cover rounded"
      />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-foreground truncate">{videoData.title}</p>
        <p className="text-xs text-muted-foreground">YouTube Video</p>
      </div>
    </div>
  );
};

export default YouTubePreview;