# Diagrama de Casos de Uso (UML)

```mermaid
flowchart LR
  V((Visitante)):::a
  E((Estudante)):::a
  AD((Administrador)):::a
  subgraph Sistema[Viva Sua Profissão]
    U1([Explorar Trilhas])
    U2([Ler Artigo])
    U3([Baixar Guia de Profissões])
    U4([Enviar Dúvida])
    U5([Preencher Formulário])
    U6([Validar Dados])
    U7([Publicar Conteúdo])
  end
  V --> U1
  V --> U4
  E --> U3
  E --> U1
  AD --> U7
  U1 -. "«include»" .-> U2
  U3 -. "«include»" .-> U5
  U4 -. "«include»" .-> U5
  U5 -. "«include»" .-> U6
  classDef a fill:#e4edff,stroke:#0b5ed7
```

Atores: Visitante, Estudante e Administrador. Relacionamentos `<<include>>` indicados nas setas tracejadas.
