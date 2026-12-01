const $ = (id) => document.getElementById(id);
const headline = $("headline");
const sub = $("sub");
const fill = $("fill");
const percent = $("percent");
const percentLabel = $("percent-label");
const speed = $("speed");
const version = $("version");
const stepDownload = $("step-download");
const stepInstall = $("step-install");
const stepRestart = $("step-restart");
const btnClose = $("btn-close");
const btnMin = $("btn-min");
const setSteps = (download, install, restart) => {
  stepDownload.dataset.state = download;
  stepInstall.dataset.state = install;
  stepRestart.dataset.state = restart;
};
function render(state) {
  const closable = ["error", "not-available", "unconfigured", "idle"].includes(state.status);
  btnClose.disabled = !closable;
  switch (state.status) {
    case "checking":
      headline.textContent = "A procurar atualização…";
      sub.textContent = "A confirmar a versão mais recente nos servidores do PXGG.";
      fill.classList.add("indeterminate");
      percent.textContent = "—";
      percentLabel.textContent = "a verificar";
      speed.textContent = "";
      setSteps("active", "", "");
      break;
    case "available":
      headline.textContent = "Atualização encontrada";
      sub.textContent = state.version ? `A versão ${state.version} está a ser preparada para transferência.` : "A preparar a transferência da nova versão.";
      fill.classList.add("indeterminate");
      percent.textContent = "0%";
      percentLabel.textContent = "a iniciar";
      speed.textContent = "";
      setSteps("active", "", "");
      break;
    case "downloading": {
      const value = Math.max(0, Math.min(100, state.percent ?? 0));
      headline.textContent = "A transferir atualização";
      sub.textContent = state.version ? `A receber a versão ${state.version} do PXGG Hub. Podes continuar no PC — o Hub volta sozinho.` : "A receber os ficheiros da nova versão. O Hub reabre sozinho no fim.";
      fill.classList.remove("indeterminate");
      fill.style.width = `${value}%`;
      percent.textContent = `${Math.floor(value)}%`;
      percentLabel.textContent = "descarregado";
      speed.textContent = "";
      setSteps("active", "", "");
      break;
    }
    case "downloaded":
      headline.textContent = "A instalar atualização";
      sub.textContent = "Transferência concluída. A aplicar os ficheiros — o Hub vai reabrir automaticamente.";
      fill.classList.add("indeterminate");
      percent.textContent = "100%";
      percentLabel.textContent = "concluído";
      speed.textContent = "";
      setSteps("done", "active", "");
      break;
    case "not-available":
      headline.textContent = "Já tens a versão mais recente";
      sub.textContent = state.message ?? "Não há nenhuma atualização para instalar.";
      fill.classList.remove("indeterminate");
      fill.style.width = "100%";
      percent.textContent = "100%";
      percentLabel.textContent = "atualizado";
      speed.textContent = "";
      setSteps("done", "done", "done");
      break;
    case "error":
      headline.textContent = "Não foi possível atualizar";
      sub.textContent = state.message ?? "Ocorreu um erro ao transferir a atualização.";
      fill.classList.remove("indeterminate");
      fill.style.width = "0%";
      percent.textContent = "—";
      percentLabel.textContent = "falhou";
      speed.textContent = "";
      setSteps("", "", "");
      break;
    default:
      headline.textContent = "A preparar atualização…";
      sub.textContent = state.message ?? "A confirmar o estado da atualização.";
      fill.classList.add("indeterminate");
      percent.textContent = "—";
      percentLabel.textContent = "";
      speed.textContent = "";
      setSteps("", "", "");
      break;
  }
}
btnClose.addEventListener("click", () => {
  void window.pxggUpdater.cancel();
});
btnMin.addEventListener("click", () => {
  void window.pxggUpdater.cancel();
});
window.pxggUpdater.onState(render);
void window.pxggUpdater.getState().then(render);
void window.pxggUpdater.getVersion().then((current) => {
  version.textContent = current ? `v${current}` : "";
});
