import CassetteTape from "@/components/CassetteTape";
import MixtapeForm from "@/components/MixtapeForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl md:text-6xl font-black text-center mb-12 text-primary tracking-tight">
          Make a Mixtape
        </h1>

        {/* Cassette Tape */}
        <CassetteTape label="FOR YOU" theme="rainbow" />

        {/* Form */}
        <MixtapeForm />

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>© 2025 MOHAMMAD HADI MIXTAPES · ALL RIGHTS RESERVED</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;