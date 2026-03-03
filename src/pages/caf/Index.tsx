import { useEffect, useState } from "react";
import CAFLayout from "@/components/caf/CAFLayout";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckSquare, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { apps } from "@/data/apps";

export default function CAFIndex() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [pendingTasks, setPendingTasks] = useState(0);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [announcementsRes, tasksRes] = await Promise.all([
        supabase
          .from("caf_announcements")
          .select("*")
          .eq("is_published", true)
          .order("created_at", { ascending: false })
          .limit(3),
        supabase
          .from("caf_tasks")
          .select("id", { count: "exact" })
          .eq("assigned_to", user.id)
          .eq("status", "pendente"),
      ]);

      if (announcementsRes.data) setAnnouncements(announcementsRes.data);
      if (tasksRes.count !== null) setPendingTasks(tasksRes.count);
    };

    fetchData();
  }, [user]);

  const availableApps = apps.filter((a) => a.status === "disponivel").length;

  const priorityColor: Record<string, string> = {
    urgente: "destructive",
    importante: "default",
    normal: "secondary",
  };

  return (
    <CAFLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Bem-vindo à CAF</h2>
          <p className="text-muted-foreground">
            Central de Atendimento ao Franqueado
          </p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/caf/apps">
            <Card className="card-hover cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Apps Disponíveis</CardTitle>
                <LayoutGrid className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{availableApps}</div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/caf/avisos">
            <Card className="card-hover cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Avisos Recentes</CardTitle>
                <Bell className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{announcements.length}</div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/caf/tarefas">
            <Card className="card-hover cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Tarefas Pendentes</CardTitle>
                <CheckSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingTasks}</div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Recent announcements */}
        {announcements.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Últimos Avisos</h3>
            {announcements.map((a) => (
              <Card key={a.id}>
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium">{a.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {a.content}
                      </p>
                    </div>
                    <Badge variant={priorityColor[a.priority] as any}>
                      {a.priority}
                    </Badge>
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
