import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import YouTubePreview from "./YouTubePreview";

const CASSETTE_THEMES = [
  { value: "rainbow", label: "Rainbow Classic" },
  { value: "sunset", label: "Sunset Dreams" },
  { value: "ocean", label: "Ocean Vibes" },
  { value: "neon", label: "Neon Nights" },
  { value: "vintage", label: "Vintage Vinyl" },
];

interface Track {
  url: string;
  title?: string;
  thumbnail?: string;
}

const MixtapeForm = () => {
  const navigate = useNavigate();
  const [recipientName, setRecipientName] = useState("");
  const [cassetteLabel, setCassetteLabel] = useState("FOR YOU");
  const [cassetteTheme, setCassetteTheme] = useState("rainbow");
  const [tracks, setTracks] = useState<Track[]>([{ url: "" }]);
  const [isCreating, setIsCreating] = useState(false);

  const addTrack = () => {
    if (tracks.length < 5) {
      setTracks([...tracks, { url: "" }]);
    }
  };

  const updateTrack = (index: number, url: string) => {
    const newTracks = [...tracks];
    newTracks[index] = { ...newTracks[index], url };
    setTracks(newTracks);
  };

  const updateTrackMetadata = (index: number, title: string, thumbnail: string) => {
    const newTracks = [...tracks];
    newTracks[index] = { ...newTracks[index], title, thumbnail };
    setTracks(newTracks);
  };

  const createMixtape = async () => {
    const validTracks = tracks.filter((track) => track.url.trim() !== "");

    if (validTracks.length === 0) {
      toast.error("Please add at least one YouTube link!");
      return;
    }

    setIsCreating(true);

    try {
      // Create mixtape
      const { data: mixtape, error: mixtapeError } = await supabase
        .from("mixtapes")
        .insert({
          recipient_name: recipientName || null,
          cassette_label: cassetteLabel,
          cassette_theme: cassetteTheme,
        })
        .select()
        .single();

      if (mixtapeError) throw mixtapeError;

      // Create tracks
      const tracksData = validTracks.map((track, index) => ({
        mixtape_id: mixtape.id,
        youtube_url: track.url,
        video_title: track.title || null,
        video_thumbnail: track.thumbnail || null,
        track_order: index + 1,
      }));

      const { error: tracksError } = await supabase
        .from("mixtape_tracks")
        .insert(tracksData);

      if (tracksError) throw tracksError;

      toast.success("Mixtape created! 🎵");
      navigate(`/mixtape/${mixtape.share_code}`);
    } catch (error) {
      console.error("Error creating mixtape:", error);
      toast.error("Failed to create mixtape. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-card rounded-2xl shadow-2xl p-8 border-2 border-border">
      <div className="space-y-6">
        {/* Recipient Name */}
        <div className="space-y-2">
          <Label htmlFor="recipient" className="text-sm font-bold uppercase tracking-wide text-accent">
            Recipient Name (Optional):
          </Label>
          <Input
            id="recipient"
            type="text"
            placeholder="who is this mixtape for?"
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            className="bg-input border-border text-foreground placeholder:text-muted-foreground"
          />
          <p className="text-xs text-muted-foreground italic">
            Leave blank for &quot;For You&quot;
          </p>
        </div>

        {/* Cassette Label */}
        <div className="space-y-2">
          <Label htmlFor="label" className="text-sm font-bold uppercase tracking-wide text-accent">
            Cassette Label:
          </Label>
          <Input
            id="label"
            type="text"
            placeholder="FOR YOU"
            value={cassetteLabel}
            onChange={(e) => setCassetteLabel(e.target.value)}
            className="bg-input border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Theme Selector */}
        <div className="space-y-2">
          <Label className="text-sm font-bold uppercase tracking-wide text-accent">
            Cassette Theme:
          </Label>
          <Select value={cassetteTheme} onValueChange={setCassetteTheme}>
            <SelectTrigger className="bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CASSETTE_THEMES.map((theme) => (
                <SelectItem key={theme.value} value={theme.value}>
                  {theme.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* YouTube Links */}
        <div className="space-y-3">
          <Label className="text-sm font-bold uppercase tracking-wide text-accent">
            Add YouTube Links (Max 5):
          </Label>

          {tracks.map((track, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">{index + 1}:</span>
                <Input
                  type="url"
                  placeholder="Paste YouTube URL here"
                  value={track.url}
                  onChange={(e) => updateTrack(index, e.target.value)}
                  className="flex-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <YouTubePreview
                url={track.url}
                onMetadataLoaded={(title, thumbnail) =>
                  updateTrackMetadata(index, title, thumbnail)
                }
              />
            </div>
          ))}
        </div>

        {/* Add Track Button */}
        {tracks.length < 5 && (
          <Button
            onClick={addTrack}
            variant="secondary"
            className="w-full font-semibold uppercase tracking-wide"
          >
            Add Another Track ({tracks.length}/5)
          </Button>
        )}

        {/* Create Mixtape Button */}
        <Button
          onClick={createMixtape}
          disabled={isCreating}
          className="w-full font-bold uppercase tracking-wide text-lg py-6 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
        >
          {isCreating ? "Creating..." : "Create Mixtape ⊕"}
        </Button>
      </div>
    </div>
  );
};

export default MixtapeForm;
