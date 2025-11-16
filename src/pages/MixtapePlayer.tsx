import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import CassetteTape from "@/components/CassetteTape";
import { toast } from "sonner";
import { Copy, Home } from "lucide-react";

interface Mixtape {
  id: string;
  recipient_name: string | null;
  cassette_label: string;
  cassette_theme: string;
  share_code: string;
  created_at: string;
}

interface Track {
  id: string;
  youtube_url: string;
  video_title: string | null;
  video_thumbnail: string | null;
  track_order: number;
}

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

const MixtapePlayer = () => {
  const { shareCode } = useParams();
  const navigate = useNavigate();
  const [mixtape, setMixtape] = useState<Mixtape | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTrack, setCurrentTrack] = useState(0);

  useEffect(() => {
    const fetchMixtape = async () => {
      if (!shareCode) return;

      try {
        // Fetch mixtape
        const { data: mixtapeData, error: mixtapeError } = await supabase
          .from("mixtapes")
          .select("*")
          .eq("share_code", shareCode)
          .single();

        if (mixtapeError) throw mixtapeError;

        setMixtape(mixtapeData);

        // Fetch tracks
        const { data: tracksData, error: tracksError } = await supabase
          .from("mixtape_tracks")
          .select("*")
          .eq("mixtape_id", mixtapeData.id)
          .order("track_order");

        if (tracksError) throw tracksError;

        setTracks(tracksData);
      } catch (error) {
        console.error("Error fetching mixtape:", error);
        toast.error("Mixtape not found");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchMixtape();
  }, [shareCode, navigate]);

  const copyShareLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Loading mixtape...</p>
      </div>
    );
  }

  if (!mixtape || tracks.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-foreground mb-4">Mixtape not found</p>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const currentVideoId = extractVideoId(tracks[currentTrack]?.youtube_url || "");

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-black text-primary mb-2">
            {mixtape.recipient_name
              ? `A Mixtape for ${mixtape.recipient_name}`
              : "A Mixtape for You"}
          </h1>
          <div className="flex gap-2 justify-center mt-4">
            <Button
              variant="secondary"
              onClick={copyShareLink}
              className="gap-2"
            >
              <Copy className="w-4 h-4" />
              Share Mixtape
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              Create Your Own
            </Button>
          </div>
        </div>

        {/* Cassette */}
        <CassetteTape label={mixtape.cassette_label} theme={mixtape.cassette_theme} />

        {/* Video Player */}
        {currentVideoId && (
          <div className="mb-8 bg-card rounded-xl overflow-hidden shadow-2xl border-2 border-border">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=0`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Track List */}
        <div className="bg-card rounded-xl p-6 shadow-2xl border-2 border-border">
          <h2 className="text-2xl font-bold text-primary mb-4">Track List</h2>
          <div className="space-y-2">
            {tracks.map((track, index) => (
              <button
                key={track.id}
                onClick={() => setCurrentTrack(index)}
                className={`w-full text-left p-4 rounded-lg transition-all flex items-center gap-4 ${
                  currentTrack === index
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-muted/30 hover:bg-muted/50 text-foreground"
                }`}
              >
                <span className="text-2xl font-bold opacity-50">{track.track_order}</span>
                {track.video_thumbnail && (
                  <img
                    src={track.video_thumbnail}
                    alt={track.video_title || "Video"}
                    className="w-16 h-12 object-cover rounded"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {track.video_title || "YouTube Video"}
                  </p>
                  <p className="text-xs opacity-70">
                    {currentTrack === index ? "Now Playing" : "Click to play"}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>© 2025 MOHAMMAD HADI MIXTAPES · ALL RIGHTS RESERVED</p>
        </footer>
      </div>
    </div>
  );
};

export default MixtapePlayer;