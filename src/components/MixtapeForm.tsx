import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const MixtapeForm = () => {
  const [recipientName, setRecipientName] = useState("");
  const [youtubeLinks, setYoutubeLinks] = useState<string[]>([""]);

  const addTrack = () => {
    if (youtubeLinks.length < 5) {
      setYoutubeLinks([...youtubeLinks, ""]);
    }
  };

  const updateLink = (index: number, value: string) => {
    const newLinks = [...youtubeLinks];
    newLinks[index] = value;
    setYoutubeLinks(newLinks);
  };

  const createMixtape = () => {
    const validLinks = youtubeLinks.filter(link => link.trim() !== "");
    
    if (validLinks.length === 0) {
      toast.error("Please add at least one YouTube link!");
      return;
    }

    toast.success(`Mixtape created${recipientName ? ` for ${recipientName}` : ""}! 🎵`);
    console.log("Mixtape data:", { recipientName, youtubeLinks: validLinks });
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
            Leave blank for "For You"
          </p>
        </div>

        {/* YouTube Links */}
        <div className="space-y-3">
          <Label className="text-sm font-bold uppercase tracking-wide text-accent">
            Add YouTube Links (Max 5):
          </Label>
          
          {youtubeLinks.map((link, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">{index + 1}:</span>
                <Input
                  type="url"
                  placeholder="Paste YouTube URL here"
                  value={link}
                  onChange={(e) => updateLink(index, e.target.value)}
                  className="flex-1 bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Add Track Button */}
        {youtubeLinks.length < 5 && (
          <Button
            onClick={addTrack}
            variant="secondary"
            className="w-full font-semibold uppercase tracking-wide"
          >
            Add Another Track ({youtubeLinks.length}/5)
          </Button>
        )}

        {/* Create Mixtape Button */}
        <Button
          onClick={createMixtape}
          className="w-full font-bold uppercase tracking-wide text-lg py-6 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
        >
          Create Mixtape ⊕
        </Button>
      </div>
    </div>
  );
};

export default MixtapeForm;
