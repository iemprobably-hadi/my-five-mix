-- Create mixtapes table
CREATE TABLE public.mixtapes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_name text,
  cassette_label text DEFAULT 'FOR YOU',
  cassette_theme text DEFAULT 'rainbow',
  created_at timestamptz DEFAULT now(),
  share_code text UNIQUE NOT NULL DEFAULT substr(md5(random()::text), 1, 8)
);

-- Create mixtape tracks table
CREATE TABLE public.mixtape_tracks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mixtape_id uuid REFERENCES public.mixtapes(id) ON DELETE CASCADE NOT NULL,
  youtube_url text NOT NULL,
  video_title text,
  video_thumbnail text,
  track_order int NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(mixtape_id, track_order)
);

-- Enable RLS
ALTER TABLE public.mixtapes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mixtape_tracks ENABLE ROW LEVEL SECURITY;

-- RLS Policies - mixtapes are public (anyone can create and view)
CREATE POLICY "Anyone can create mixtapes"
  ON public.mixtapes
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view mixtapes"
  ON public.mixtapes
  FOR SELECT
  USING (true);

-- RLS Policies - tracks follow mixtape permissions
CREATE POLICY "Anyone can create tracks"
  ON public.mixtape_tracks
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view tracks"
  ON public.mixtape_tracks
  FOR SELECT
  USING (true);

-- Create index for faster lookups
CREATE INDEX idx_mixtapes_share_code ON public.mixtapes(share_code);
CREATE INDEX idx_mixtape_tracks_mixtape_id ON public.mixtape_tracks(mixtape_id);