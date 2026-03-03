

# CAF - Criar aqui ou em novo projeto?

## Recomendacao: Criar aqui dentro

A CAF deve ser construida **dentro deste projeto**, pelos seguintes motivos:

1. **Banco de dados compartilhado** - A CAF precisa acessar as mesmas tabelas de usuarios, roles, projetos e leads que ja existem aqui. Criar em projeto separado exigiria conectar ao mesmo banco ou duplicar dados.

2. **Autenticacao ja pronta** - O sistema de login, roles (admin, franqueado, profissional_ti, lead) e rotas protegidas ja estao implementados. A CAF so precisa reutilizar.

3. **Catalogo de apps ja existe** - O `src/data/apps.ts` com todos os apps (HelpERP, Raio X TI, Calculadora, etc.) ja esta aqui. A CAF vai reutilizar esses dados diretamente.

4. **Transicao suave** - No medio prazo, a CAF substituira o dashboard do franqueado. Estando no mesmo projeto, a migracao e gradual — basta redirecionar rotas.

5. **Dominio unico** - Tudo fica sob o mesmo dominio (hubapps.lovable.app ou seu dominio customizado), com a CAF acessivel em `/caf`.

## O que muda na pratica

- Novas rotas: `/caf`, `/caf/apps`, `/caf/avisos`, `/caf/biblioteca`, `/caf/tarefas`
- Novas tabelas no banco: `caf_announcements`, `caf_resources`, `caf_tasks`
- Novos componentes React na pasta `src/components/caf/` e `src/pages/caf/`
- Novas paginas de gestao no admin para gerenciar conteudo da CAF

O projeto atual ja tem toda a infraestrutura necessaria. Criar separado so adicionaria complexidade desnecessaria.

**Quer que eu comece a implementacao?**

