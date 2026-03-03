import { useEffect, useState } from "react";
import CAFLayout from "@/components/caf/CAFLayout";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

const statusConfig: Record<string, { label: string; icon: any; variant: any }> = {
  pendente: { label: "Pendente", icon: Circle, variant: "secondary" },
  em_andamento: { label: "Em Andamento", icon: Clock, variant: "default" },
  concluida: { label: "Concluída", icon: CheckCircle2, variant: "outline" },
};

export default function CAFTarefas() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("caf_tasks")
      .select("*")
      .eq("assigned_to", user.id)
      .order("due_date", { ascending: true, nullsFirst: false });
    if (data) setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const updateStatus = async (taskId: string, newStatus: "pendente" | "em_andamento" | "concluida") => {
    const { error } = await supabase
      .from("caf_tasks")
      .update({ status: newStatus })
      .eq("id", taskId);

    if (error) {
      toast.error("Erro ao atualizar tarefa");
    } else {
      toast.success("Tarefa atualizada!");
      fetchTasks();
    }
  };

  const priorityColor: Record<string, any> = {
    urgente: "destructive",
    importante: "default",
    normal: "secondary",
  };

  return (
    <CAFLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Tarefas</h2>
          <p className="text-muted-foreground">Suas atividades e checklist</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : tasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              Nenhuma tarefa atribuída no momento.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => {
              const config = statusConfig[task.status] || statusConfig.pendente;
              const StatusIcon = config.icon;

              return (
                <Card key={task.id}>
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <StatusIcon
                        className={`h-5 w-5 mt-0.5 ${
                          task.status === "concluida"
                            ? "text-green-500"
                            : "text-muted-foreground"
                        }`}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p
                            className={`font-medium ${
                              task.status === "concluida"
                                ? "line-through text-muted-foreground"
                                : ""
                            }`}
                          >
                            {task.title}
                          </p>
                          <Badge variant={priorityColor[task.priority]}>
                            {task.priority}
                          </Badge>
                          <Badge variant={config.variant}>{config.label}</Badge>
                        </div>
                        {task.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {task.description}
                          </p>
                        )}
                        {task.due_date && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Prazo:{" "}
                            {format(new Date(task.due_date), "dd/MM/yyyy", {
                              locale: ptBR,
                            })}
                          </p>
                        )}
                        {task.status !== "concluida" && (
                          <div className="flex gap-2 mt-2">
                            {task.status === "pendente" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  updateStatus(task.id, "em_andamento")
                                }
                              >
                                Iniciar
                              </Button>
                            )}
                            <Button
                              size="sm"
                              onClick={() =>
                                updateStatus(task.id, "concluida")
                              }
                            >
                              Concluir
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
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
