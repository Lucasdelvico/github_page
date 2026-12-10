import json, os, secrets, string, time, tkinter as tk
from datetime import datetime
from tkinter import messagebox, scrolledtext, ttk


def ler_json(caminho, padrao):
    if not os.path.exists(caminho):
        return padrao
    try:
        with open(caminho, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        return padrao


def salvar_json(caminho, dados):
    with open(caminho, "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=4)


class HistoricoRepository:
    def __init__(self, arquivo="historico_selfsoft.json"):
        self.arquivo = arquivo
        dados = ler_json(arquivo, [])
        self.registros = dados if isinstance(dados, list) else []

    def salvar_registro(self, ferramenta, resumo):
        reg = {"data_hora": datetime.now().strftime("%d/%m/%Y %H:%M:%S"), "ferramenta": ferramenta, "resumo": resumo}
        self.registros.append(reg)
        salvar_json(self.arquivo, self.registros)
        return reg

    def limpar(self):
        self.registros = []
        salvar_json(self.arquivo, self.registros)


class Cronometro:
    def __init__(self, repo):
        self.repo, self._inicio = repo, None

    def iniciar(self):
        self._inicio = time.perf_counter()

    def parar(self):
        if self._inicio is None:
            raise RuntimeError("O cronômetro ainda não foi iniciado.")
        t = round(time.perf_counter() - self._inicio, 2)
        self._inicio = None
        self.repo.salvar_registro("Cronômetro", f"Tempo registrado: {t}s")
        return t


class Temporizador:
    def __init__(self, repo):
        self.repo = repo

    def calcular_contagem(self, segundos):
        if segundos <= 0:
            raise ValueError("Informe um número inteiro em segundos maior que zero.")
        return list(range(segundos, 0, -1))

    def registrar_conclusao(self, segundos):
        self.repo.salvar_registro("Temporizador", f"Contagem de {segundos}s concluída")


class CalculadoraIMC:
    def __init__(self, repo):
        self.repo = repo

    def calcular(self, peso, altura):
        if peso <= 0 or altura <= 0:
            raise ValueError("Peso e altura devem ser maiores que zero.")
        imc = round(peso / (altura ** 2), 2)
        faixas = [(18.5, "Abaixo do peso"), (25, "Peso normal"), (30, "Sobrepeso")]
        classif = next((nome for lim, nome in faixas if imc < lim), "Obesidade")
        self.repo.salvar_registro("Calculadora IMC", f"IMC: {imc} ({classif}) [peso={peso}kg, altura={altura}m]")
        return imc, classif


class MediaNotas:
    def __init__(self, repo):
        self.repo = repo

    def calcular(self, n1, n2):
        if not (0 <= n1 <= 10 and 0 <= n2 <= 10):
            raise ValueError("As notas devem estar entre 0 e 10.")
        media = round((n1 + n2) / 2, 2)
        self.repo.salvar_registro("Média de Notas", f"N1={n1}, N2={n2} -> Média={media}")
        return media


class GeradorSenha:
    def __init__(self, repo):
        self.repo = repo

    def gerar(self, tamanho=12):
        if not (4 <= tamanho <= 64):
            raise ValueError("O tamanho da senha deve ser entre 4 e 64 caracteres.")
        alfabeto = string.ascii_letters + string.digits + "!@#$%&*"
        senha = "".join(secrets.choice(alfabeto) for _ in range(tamanho))
        self.repo.salvar_registro("Gerador de Senha", f"Senha gerada ({tamanho} caracteres)")
        return senha


class BlocoNotas:
    def __init__(self, repo, arquivo="notas_selfsoft.json"):
        self.repo, self.arquivo = repo, arquivo

    def carregar(self):
        dados = ler_json(self.arquivo, {})
        return dados.get("texto", "") if isinstance(dados, dict) else ""

    def salvar(self, texto):
        salvar_json(self.arquivo, {"texto": texto})
        self.repo.salvar_registro("Bloco de Notas", f"Anotação salva ({len(texto)} caracteres)")


class MenuApp:
    def __init__(self, root):
        self.root = root
        self.root.title("SelfSoft - Utilitários e Histórico")
        self.root.geometry("760x620")
        self.root.configure(bg="#D1D5DB")

        self.repo = HistoricoRepository()
        self.cronometro = Cronometro(self.repo)
        self.temporizador = Temporizador(self.repo)
        self.imc = CalculadoraIMC(self.repo)
        self.media = MediaNotas(self.repo)
        self.gerador_senha = GeradorSenha(self.repo)
        self.bloco_notas = BlocoNotas(self.repo)
        self._temp_job = None
        self._ultima_senha = ""

        self.fonte_texto = ("Segoe UI", 12)
        self.fonte_titulo = ("Segoe UI", 13, "bold")
        self.fonte_botao = ("Segoe UI", 12, "bold")

        self._configurar_estilos()
        self._construir_interface()
        self._atualizar_historico()

    def _configurar_estilos(self):
        style = ttk.Style()
        style.theme_use("clam")
        fundo, borda, texto = "#E5E7EB", "#9CA3AF", "#111827"
        style.configure("TFrame", background=fundo)
        style.configure("TNotebook", background="#D1D5DB", borderwidth=0)
        style.configure("TNotebook.Tab", font=self.fonte_botao, padding=[16, 10], background="#D1D5DB", foreground=texto)
        style.map("TNotebook.Tab", background=[("selected", fundo)])
        style.configure("TLabelframe", background=fundo, foreground=texto, bordercolor=borda)
        style.configure("TLabelframe.Label", font=self.fonte_titulo, background=fundo, foreground=texto)
        style.configure("TLabel", font=self.fonte_texto, background=fundo, foreground=texto)
        style.configure("TEntry", font=self.fonte_texto, padding=6, fieldbackground="#F9FAFB", foreground=texto)

    def _btn(self, parent, texto, comando, bg="#374151"):
        return tk.Button(
            parent, text=texto, command=comando, font=self.fonte_botao, bg=bg, fg="#FFFFFF",
            activebackground="#1F2937", activeforeground="#FFFFFF", relief="raised", bd=2,
            padx=18, pady=10, cursor="hand2"
        )

    def _caixa_texto(self, parent, height=12, state="normal"):
        txt = scrolledtext.ScrolledText(parent, height=height, font=self.fonte_texto, bg="#F9FAFB", fg="#111827", state=state)
        txt.pack(fill="both", expand=True, padx=12, pady=(12, 10))
        return txt

    def _construir_interface(self):
        nb = ttk.Notebook(self.root)
        nb.pack(fill="both", expand=True, padx=14, pady=14)
        abas = {k: ttk.Frame(nb) for k in ("tempo", "calc", "util", "hist")}
        for k, tit in [("tempo", "Tempo"), ("calc", "Calculadoras"), ("util", "Utilidades"), ("hist", "Histórico (JSON)")]:
            nb.add(abas[k], text=tit)

        self._montar_tempo(abas["tempo"])
        self._montar_calculadoras(abas["calc"])
        self._montar_utilidades(abas["util"])
        self._montar_historico(abas["hist"])

    def _montar_tempo(self, parent):
        fc = ttk.LabelFrame(parent, text="Cronômetro", padding=16)
        fc.pack(fill="x", padx=12, pady=12)
        self.lbl_cron_status = ttk.Label(fc, text="Estado: Parado")
        self.lbl_cron_status.pack(anchor="w")
        box = ttk.Frame(fc)
        box.pack(anchor="w", pady=10)
        self._btn(box, "Iniciar", self._iniciar_cronometro, "#15803D").pack(side="left", padx=(0, 10))
        self._btn(box, "Parar", self._parar_cronometro, "#B91C1C").pack(side="left")

        ft = ttk.LabelFrame(parent, text="Temporizador", padding=16)
        ft.pack(fill="x", padx=12, pady=12)
        linha = ttk.Frame(ft)
        linha.pack(anchor="w")
        ttk.Label(linha, text="Segundos:").pack(side="left")
        self.entry_seg = ttk.Entry(linha, width=12)
        self.entry_seg.pack(side="left", padx=10)
        self._btn(linha, "Iniciar Contagem", self._executar_temporizador, "#1D4ED8").pack(side="left")
        self.lbl_temp_status = ttk.Label(ft, text="A aguardar...")
        self.lbl_temp_status.pack(anchor="w", pady=(10, 0))

    def _montar_calculadoras(self, parent):
        for titulo, rot1, rot2, cmd, attr in [
            ("Calculadora de IMC", "Peso (kg):", "Altura (m):", self._calcular_imc, "lbl_imc_res"),
            ("Média de Notas", "Nota 1:", "Nota 2:", self._calcular_media, "lbl_media_res"),
        ]:
            frame = ttk.LabelFrame(parent, text=titulo, padding=16)
            frame.pack(fill="x", padx=12, pady=12)
            ttk.Label(frame, text=rot1).grid(row=0, column=0, sticky="w", pady=4)
            e1 = ttk.Entry(frame, width=14)
            e1.grid(row=0, column=1, padx=10, pady=4)
            ttk.Label(frame, text=rot2).grid(row=1, column=0, sticky="w", pady=4)
            e2 = ttk.Entry(frame, width=14)
            e2.grid(row=1, column=1, padx=10, pady=4)
            self._btn(frame, f"Calcular {titulo.split()[-1]}", cmd, "#1D4ED8").grid(row=2, column=0, columnspan=2, sticky="w", pady=10)
            lbl = ttk.Label(frame, text="Resultado: -")
            lbl.grid(row=3, column=0, columnspan=2, sticky="w")
            if attr == "lbl_imc_res":
                self.entry_peso, self.entry_altura, self.lbl_imc_res = e1, e2, lbl
            else:
                self.entry_n1, self.entry_n2, self.lbl_media_res = e1, e2, lbl

    def _montar_utilidades(self, parent):
        fs = ttk.LabelFrame(parent, text="Gerador de Senhas", padding=16)
        fs.pack(fill="x", padx=12, pady=12)
        linha = ttk.Frame(fs)
        linha.pack(anchor="w")
        ttk.Label(linha, text="Tamanho:").pack(side="left")
        self.entry_tam_senha = ttk.Entry(linha, width=8)
        self.entry_tam_senha.insert(0, "12")
        self.entry_tam_senha.pack(side="left", padx=(8, 12))
        self._btn(linha, "Gerar Senha", self._gerar_senha, "#1D4ED8").pack(side="left", padx=(0, 8))
        self._btn(linha, "Copiar", self._copiar_senha, "#374151").pack(side="left")
        self.lbl_senha_res = ttk.Label(fs, text="Senha: -")
        self.lbl_senha_res.pack(anchor="w", pady=(10, 0))

        fn = ttk.LabelFrame(parent, text="Bloco de Notas Rápido", padding=16)
        fn.pack(fill="both", expand=True, padx=12, pady=12)
        self.txt_notas = self._caixa_texto(fn, height=6)
        self.txt_notas.insert("1.0", self.bloco_notas.carregar())
        self._btn(fn, "Salvar Anotação", self._salvar_nota, "#15803D").pack(anchor="w")

    def _montar_historico(self, parent):
        self.txt_historico = self._caixa_texto(parent, height=14, state="disabled")
        box = ttk.Frame(parent)
        box.pack(fill="x", padx=12, pady=(0, 12))
        self._btn(box, "Atualizar", self._atualizar_historico, "#374151").pack(side="left")
        self._btn(box, "Limpar Histórico", self._limpar_historico, "#B91C1C").pack(side="right")

    def _float(self, entry):
        return float(entry.get().strip().replace(",", "."))

    def _iniciar_cronometro(self):
        self.cronometro.iniciar()
        self.lbl_cron_status.config(text="Estado: A contar...")

    def _parar_cronometro(self):
        try:
            tempo = self.cronometro.parar()
            self.lbl_cron_status.config(text=f"Estado: Parado | Último tempo: {tempo}s")
            self._atualizar_historico()
        except RuntimeError as exc:
            messagebox.showwarning("Aviso", str(exc))

    def _executar_temporizador(self):
        try:
            segundos = int(self.entry_seg.get().strip())
            contagem = self.temporizador.calcular_contagem(segundos)
            if self._temp_job is not None:
                self.root.after_cancel(self._temp_job)
            self._passo_temporizador(contagem, segundos)
        except ValueError as exc:
            messagebox.showerror("Erro de entrada", str(exc) or "Digite um número inteiro válido.")

    def _passo_temporizador(self, contagem, total_segundos):
        if contagem:
            self.lbl_temp_status.config(text=f"Restam: {contagem.pop(0)}s")
            self._temp_job = self.root.after(1000, lambda: self._passo_temporizador(contagem, total_segundos))
        else:
            self._temp_job = None
            self.lbl_temp_status.config(text="Acabou o tempo!")
            self.temporizador.registrar_conclusao(total_segundos)
            self._atualizar_historico()

    def _calcular_imc(self):
        try:
            valor, classif = self.imc.calcular(self._float(self.entry_peso), self._float(self.entry_altura))
            self.lbl_imc_res.config(text=f"Resultado: IMC {valor} - {classif}")
            self._atualizar_historico()
        except ValueError as exc:
            messagebox.showerror("Erro de entrada", str(exc) or "Informe números válidos para peso e altura.")

    def _calcular_media(self):
        try:
            media = self.media.calcular(self._float(self.entry_n1), self._float(self.entry_n2))
            self.lbl_media_res.config(text=f"Resultado: Média {media}")
            self._atualizar_historico()
        except ValueError as exc:
            messagebox.showerror("Erro de entrada", str(exc) or "Informe notas numéricas válidas.")

    def _gerar_senha(self):
        try:
            self._ultima_senha = self.gerador_senha.gerar(int(self.entry_tam_senha.get().strip()))
            self.lbl_senha_res.config(text=f"Senha: {self._ultima_senha}")
            self._atualizar_historico()
        except ValueError as exc:
            messagebox.showerror("Erro de entrada", str(exc) or "Informe um tamanho válido.")

    def _copiar_senha(self):
        if not self._ultima_senha:
            messagebox.showwarning("Aviso", "Gere uma senha antes de copiar.")
            return
        self.root.clipboard_clear()
        self.root.clipboard_append(self._ultima_senha)
        messagebox.showinfo("Copiado", "Senha copiada para a área de transferência.")

    def _salvar_nota(self):
        self.bloco_notas.salvar(self.txt_notas.get("1.0", tk.END).strip())
        self._atualizar_historico()
        messagebox.showinfo("Salvo", "Anotação salva com sucesso.")

    def _atualizar_historico(self):
        self.txt_historico.config(state="normal")
        self.txt_historico.delete("1.0", tk.END)
        if not self.repo.registros:
            self.txt_historico.insert(tk.END, "Nenhum registro salvo ainda.\n")
        else:
            for item in reversed(self.repo.registros):
                self.txt_historico.insert(tk.END, f"[{item['data_hora']}] {item['ferramenta']}: {item['resumo']}\n")
        self.txt_historico.config(state="disabled")

    def _limpar_historico(self):
        self.repo.limpar()
        self._atualizar_historico()


if __name__ == "__main__":
    janela = tk.Tk()
    app = MenuApp(janela)
    janela.mainloop()