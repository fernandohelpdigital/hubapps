import { useEffect, useState } from "react";
import CAFLayout from "@/components/caf/CAFLayout";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Video, FileText, Image, File, ExternalLink } from "lucide-react";

const typeIcons: Record<string, any> = {
  video: Video,
  artigo: FileText,
  documento: File,
  imagem: Image,
};

const typeLabels: Record<string, string> = {
  video: "Vídeo",
  artigo: "Artigo",
  documento: "Documento",
  imagem: "Imagem",
};

export default function CAFBiblioteca() {
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("todos");

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("caf_resources")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setResources(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered =
    filter === "todos" ? resources : resources.filter((r) => r.type === filter);

  const handleOpen = (resource: any) => {
    if (resource.url) {
      window.open(resource.url, "_blank");
    } else if (resource.file_path) {
      supabase.storage
        .from("caf-files")
        .createSignedUrl(resource.file_path, 3600)
        .then(({ data }) => {
          if (data?.signedUrl) window.open(data.signedUrl, "_blank");
        });
    }
  };

  return (
    <CAFLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Biblioteca</h2>
          <p className="text-muted-foreground">Vídeos, artigos, documentos e imagens</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {["todos", "video", "artigo", "documento", "imagem"].map((t) => (
            <Button
              key={t}
              variant={filter === t ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(t)}
            >
              {t === "todos" ? "Todos" : typeLabels[t]}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Nenhum conteúdo disponível.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((r) => {
              const Icon = typeIcons[r.type] || File;
              return (
                <Card key={r.id} className="card-hover">
                  <CardHeader className="flex flex-row items-start gap-3 pb-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-sm">{r.title}</CardTitle>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {typeLabels[r.type]}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {r.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {r.description}
                      </p>
                    )}
                    <Button size="sm" variant="outline" onClick={() => handleOpen(r)}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Abrir
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </CAFLayout>
  );
}
