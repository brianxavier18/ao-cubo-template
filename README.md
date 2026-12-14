# 🧊 __NAME__ ao Cubo

> Extensão **Manifest V3** para **Opera** e **Google Chrome** — parte da família **ao Cubo**.

__DESCRIPTION__

---

## ✨ Funcionalidades

- Interface leve com Shadow DOM (compatível com sites com Trusted Types como YouTube, Gmail e WhatsApp Web)
- Armazenamento 100% local (`chrome.storage.local`), compatível com Opera e Chrome sem depender de conta Google
- Zero dependências externas de runtime

---

## 🚀 Como Instalar Localmente (Opera / Chrome / Edge)

1. Baixe ou clone este repositório.
2. No **Opera**, pressione **`Ctrl + Shift + E`** (ou acesse `opera://extensions`).
   - No **Chrome/Edge**, acesse `chrome://extensions` ou `edge://extensions`.
3. Ative o **Modo do desenvolvedor** (*Developer mode*) no canto superior direito.
4. Clique em **Carregar sem compactação** (*Load unpacked*) e selecione a pasta do projeto.

### Empacotar `.zip` para as lojas

```bash
node scripts/pack.mjs
```

O pacote pronto será gerado em `dist/`.

---

## 🧪 Testes

```bash
node --test tests/*.test.mjs
```

---

## 🧊 Família ao Cubo

- **Correção ao Cubo** — Corretor ortográfico + formalizador PT-BR instantâneo
- **Desfoque ao Cubo** — Privacidade instantânea antes de prints e chamadas
- **Calc ao Cubo** — Calculadora inline em qualquer campo de texto
- **Preço ao Cubo** — Câmbio com IOF, horas de trabalho e juros embutidos
- **Silêncio ao Cubo** — Pula-silêncio automático com Web Audio API + notas em Markdown
- **Link ao Cubo** — Raio-X anti-golpe e limpador visual de links
- **Aba ao Cubo** — Fila de leitura efêmera com prazo de validade

---

## 📄 Licença

MIT — veja [LICENSE](LICENSE).
