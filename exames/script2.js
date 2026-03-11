const container = document.getElementById('lista-exames');
const form = document.getElementById('form-id');

async function getAllExames() {
    const response = await fetch ('http://localhost:5173/api/Exames')
    const dados = await response.json();
        dados.forEach(dado => {
            const div = document.createElement("div");
            div.className = 'exame-lista';

            div.innerHTML = `
                <h2>Nome do paciente: ${dado.nomePaciente}</h2>
                <p>Tipo de exame: ${dado.tipoExame}</p>
                <p>Idade do paciente: ${dado.idadePaciente}</p>
                <p>Data de realização: ${dado.dataRealizacao}</p>
                <p>Resultado: ${dado.resultado}</p>
            `;
            container.appendChild(div);
        });
}
getAllExames();
form.addEventListener('submit', createExame);
async function createExame() {
    const nomeInput = document.getElementById('nome-id')
    const exameInput = document.getElementById('exame-id')
    const custoLaboratorialInput = document.getElementById('custo-id')
    const dataRealizacaoInput = document.getElementById('dataRealizacao-id')
    const resultadoInput = document.getElementById('resultado-id')

    const response = await fetch('http://localhost:5173/api/Exames',
        {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                pacienteId: nomeInput.value,
                tipoExame: exameInput.value,
                resultado: resultadoInput.value,
                dataRealizacao: dataRealizacaoInput.value,
                custoLaboratorial: custoLaboratorialInput.value
            }),
    });
}
addEventListener("DOMContentLoaded", getAllExames);

async function carregarExames() {
    try{
        const response = await fetch('http://localhost:5173/api/Pacientes');

        if (!response.ok)throw new Error("Falha ao carregar pacientes");

        const dados = await response.json();
        
        console.log("Exames encontrados:", dados);
        
        const selectExame = document.getElementById("paciente");
        selectExame.innerHTML = "<option value = '' >Selecione um paciente</option>";
        dados.forEach((dado, index) => {
            const option = document.createElement("option");
            option.value = index+1;
            option.textContent = dado.nome;
            selectExame.appendChild(option);
        });
        
    }catch (error) {
        console.error(error);
    }
}
carregarExames();