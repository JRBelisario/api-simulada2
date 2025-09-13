export const provedorFalso = async (req) => {
  return {
    ok: true,
    status: 200,
    data: [
      { id: 1, userId: 1, title: "Olá Mundo", body: "Primeiro post" },
      { id: 2, userId: 2, title: "Café com código", body: "Post sobre programação" },
      { id: 2, userId: 2, title: "Café com código", body: "Duplicado" },
      { id: 3, userId: 2, title: "Aprendendo JavaScript", body: "Funções assíncronas são poderosas!" },
      { id: 4, userId: 3, title: "React é incrível", body: "Componentes reutilizáveis facilitam tudo." }
    ]
  };
};
