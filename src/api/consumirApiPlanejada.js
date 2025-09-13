import { normalizar } from '../utils/normalizar.js';
import { sanear } from '../utils/sanear.js';


export async function consumirApiPlanejada(provedor, config) {
  const req = {
    endpoint: config?.endpoint ?? "/posts",
    metodo: config?.metodo ?? "GET",
    headers: { ...(config?.headers ?? {}) },
    payload: config?.payload ?? null
  };

  try {
    const resp = await provedor(req);

    if (!resp || resp.ok !== true) {
      const status = resp?.status ?? 0;
      return {
        ok: false,
        status,
        codigo: "API_FALHA",
        mensagem: sanear("Falha no provedor de API.")
      };
    }

    let posts = Array.isArray(resp.data) ? resp.data.slice() : [];

    // Validação mínima
    posts = posts.filter(p =>
      p && p.id != null &&
      typeof p.title === "string" &&
      typeof p.body === "string"
    );

    // Filtro por userId
    if (typeof config?.userId === "number") {
      posts = posts.filter(p => p.userId === config.userId);
    }

    // Filtro por termo
    if (config?.termo) {
      const termo = normalizar(config.termo);
      posts = posts.filter(p =>
        normalizar(p.title).includes(termo) ||
        normalizar(p.body).includes(termo)
      );
    }

    // Ordenação estável
    const ordenarPor = (config?.ordenarPor ?? "id").toLowerCase();
    const ordem = (config?.ordem ?? "asc").toLowerCase();
    posts = posts.map((p, i) => ({ p, i }));
    posts.sort((a, b) => {
      let c = 0;
      if (ordenarPor === "title") {
        c = a.p.title.localeCompare(b.p.title);
      } else {
        c = a.p.id === b.p.id ? 0 : (a.p.id < b.p.id ? -1 : 1);
      }
      if (ordem === "desc") c = -c;
      return c !== 0 ? c : a.i - b.i;
    });
    posts = posts.map(x => x.p);

    // Deduplicação por id
    if (config?.deduplicarPorId === true) {
      const vistos = new Set();
      posts = posts.filter(p => {
        if (vistos.has(p.id)) return false;
        vistos.add(p.id);
        return true;
      });
    }

    // Limite
    if (Number.isInteger(config?.limite) && config.limite > 0) {
      posts = posts.slice(0, config.limite);
    }

    return {
      ok: true,
      status: resp.status ?? 200,
      dados: {
        posts,
        total: posts.length
      }
    };

  } catch (err) {
    const msg = sanear(err?.message ?? err);
    const codigo =
      /network|fetch/i.test(String(err)) ? "REDE_INDISPONIVEL" :
      /timeout/i.test(String(err)) ? "REQUISICAO_EXPIRADA" :
      "ERRO_DESCONHECIDO";

    return {
      ok: false,
      status: 0,
      codigo,
      mensagem: msg
    };
  }
}