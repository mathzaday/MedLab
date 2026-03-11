const container = document.getElementById('lista-pacientes');
const form = document.getElementById('form-id')
async function getAllPacientes() {
    const response = await fetch ("http://localhost:5173/api/Pacientes");
    const dados = await response.json();
    dados.forEach(dado => {
        const div = document.createElement("div");
        div.className = "paciente-item";
        
        div.innerHTML = `
            <h2>Nome: ${dado.nome}</h2>
            <p>SUS: ${dado.numeroSus}</p>
            <p>Data de Nascimento: ${dado.dataNascimento}</p>
            <p>Número de telefone: ${dado.telefone}</p>

        `;
        container.appendChild(div);
    });
}

form.addEventListener('submit', createPaciente);
async function createPaciente() {
    const nomeInput = document.getElementById('nome-id');
    const susInput = document.getElementById('sus-id');
    const nascimentoInput = document.getElementById('dataNascimento-id');
    const telefoneInput = document.getElementById('telefone-id');
    
    const response = await fetch('http://localhost:5173/api/Pacientes',
        {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                nome: nomeInput.value,
                numeroSus: susInput.value,
                dataNascimento: nascimentoInput.value,
                telefone: telefoneInput.value
            }),
    });
}
addEventListener("DOMContentLoaded", getAllPacientes);