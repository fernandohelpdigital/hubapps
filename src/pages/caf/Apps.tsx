import CAFLayout from "@/components/caf/CAFLayout";
import { apps } from "@/data/apps";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { useState } from "react";

const statusLabels: Record<string, string> = {
  disponivel: "Disponível",
  desenvolvimento: "Em Desenvolvimento",
  embreve: "Em Breve",
};

const statusVariants: Record<string, string> = {
  disponivel: "badge-disponivel",
  desenvolvimento: "badge-desenvolvimento",
  embreve: "badge-embreve",
};

export default function CAFApps() {
  const [filter, setFilter] = useState<string>("todos");

  const filtered =
    filter === "todos" ? apps : apps.filter((a) => a.status === filter);

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="h-6 w-6" /> : null;
  };

  const handleAppClick = (app: (typeof apps)[0]) => {
    const url = app.url || app.demoUrl;
    if (url) {
      window.open(
        url.startsWith("/") ? url : url,
        url.startsWith("/") ? "_self" : "_blank"
      );
    }
  };

  return (
    <CAFLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Catálogo de Apps</h2>
          <p className="text-muted-foreground">
            Todas as ferramentas disponíveis para você
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {["todos", "disponivel", "desenvolvimento", "embreve"].map((s) => (
            <Button
              key={s}
              variant={filter === s ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(s)}
            >
              {s === "todos" ? "Todos" : statusLabels[s]}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((app) => (
            <Card key={app.id} className="card-hover flex flex-col">
              <CardHeader className="flex flex-row items-start gap-3 pb-2">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  {getIcon(app.icone)}
                </div>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-base">{app.nome}</CardTitle>
                  <Badge className={`mt-1 text-xs ${statusVariants[app.status] || ""}`}>
                    {statusLabels[app.status] || app.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground flex-1">
                  {app.descricao}
                </p>
                {app.status === "disponivel" && (
                  <Button
                    className="mt-4 w-full"
                    size="sm"
                    onClick={() => handleAppClick(app)}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Acessar
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </CAFLayout>
  );
}
