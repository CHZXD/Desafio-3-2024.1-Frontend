
window.onload = () => {
  const ufSelect = document.getElementById("ufSelect");
  const municipiosContainer = document.getElementById("municipiosContainer");
  fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
    .then(res => res.json())
    .then(estados => {
      estados.sort((a, b) => a.sigla.localeCompare(b.sigla));
      estados.forEach(uf => {
        const option = document.createElement("option");
        option.value = uf.id;
        option.textContent = uf.sigla;
        ufSelect.appendChild(option);
      });
    })
    .catch(() => {
      alert("Erro ao carregar as UFs. Tente novamente mais tarde.");
    });
  ufSelect.addEventListener("change", () => {
    municipiosContainer.innerHTML = "";
    const ufId = ufSelect.value;
    if (!ufId) return;
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${ufId}/municipios`)
      .then(res => res.json())
      .then(municipios => {
        municipios.forEach(mun => {
          const div = document.createElement("div");
          div.classList.add("municipio");
          div.textContent = mun.nome;
          municipiosContainer.appendChild(div);
        });
      })
      .catch(() => {
        municipiosContainer.innerHTML = "<p>Erro ao carregar municípios.</p>";
      });
  });
};
