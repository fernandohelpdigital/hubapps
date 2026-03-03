import { useEffect, useState } from "react";
import CAFLayout from "@/components/caf/CAFLayout";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function CAFAvisos() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("caf_announcements")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });
      if (data) setAnnouncements(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const priorityVariant: Record<string, any> = {
    urgente: "destructive",
    importante: "default",
    normal: "secondary",
  };

  return (
    <CAFLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Avisos</h2>
          <p className="text-muted-foreground">Comunicados da franqueadora</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : announcements.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Nenhum aviso no momento.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {announcements.map((a) => (
              <Card key={a.id}>
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{a.title}</h3>
                        <Badge variant={priorityVariant[a.priority]}>
                          {a.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {a.content}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {format(new Date(a.created_at), "dd 'de' MMMM 'de' yyyy", {
                          locale: ptBR,
                        })}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </CAFLayout>
  );
}
