// Dados do currículo
const dadosCurriculo = {
    nome: "Natanael da Silva",
    profissao: "Desenvolvedor Web Full Stack",
    sobre: "Profissional com 5 anos de experiência desenvolvendo aplicações web modernas com JavaScript, React e Node.js. Especializado em criar interfaces responsivas e otimizadas com foco na experiência do usuário.",
    experiencias: [
        {
            cargo: "Desenvolvedor Front-end",
            empresa: "Tech Solutions Ltda",
            periodo: "2020 - Presente",
            descricao: "Desenvolvimento de interfaces responsivas com React e integração com APIs REST. Liderança técnica em projetos de grande escala com equipes multidisciplinares."
        },
        {
            cargo: "Estagiário em Desenvolvimento",
            empresa: "Inova Sistemas",
            periodo: "2018 - 2020",
            descricao: "Auxílio no desenvolvimento de aplicações web e manutenção de sistemas legados. Implementação de novas funcionalidades e correção de bugs."
        }
    ],
    formacao: [
        "Bacharelado em Ciência da Computação - Universidade XYZ (2014-2018)",
        "Curso Avançado de React - Alura (2021)",
        "Certificação em Desenvolvimento Web Full Stack - Digital House (2022)"
    ],
    habilidades: [
        "HTML5", "CSS3", "JavaScript", "React", "Node.js", 
        "Git", "TypeScript", "Redux", "API REST", 
        "SASS", "Bootstrap", "Jest", "Docker"
    ],
    contato: {
        email: "natanael@exemplo.com",
        telefone: "(11) 99999-9999",
        linkedin: "linkedin.com/in/natanael-silva",
        github: "github.com/natanael-dev"
    }
};

// Função para carregar os dados na página
function carregarCurriculo() {
    // Dados básicos
    document.getElementById('nome').textContent = dadosCurriculo.nome;
    document.getElementById('profissao').textContent = dadosCurriculo.profissao;
    document.getElementById('sobre-texto').textContent = dadosCurriculo.sobre;
    document.getElementById('email').textContent = dadosCurriculo.contato.email;
    document.getElementById('telefone').textContent = dadosCurriculo.contato.telefone;
    document.getElementById('linkedin').textContent = dadosCurriculo.contato.linkedin;
    document.getElementById('github').textContent = dadosCurriculo.contato.github;

    // Experiências profissionais
    const expContainer = document.getElementById('experiencias-container');
    dadosCurriculo.experiencias.forEach(exp => {
        const divExp = document.createElement('div');
        divExp.className = 'experiencia-item';
        divExp.innerHTML = `
            <h3>${exp.cargo} - ${exp.empresa}</h3>
            <p class="periodo"><em>${exp.periodo}</em></p>
            <p>${exp.descricao}</p>
        `;
        expContainer.appendChild(divExp);
    });

    // Formação acadêmica
    const formacaoLista = document.getElementById('formacao-lista');
    dadosCurriculo.formacao.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        formacaoLista.appendChild(li);
    });

    // Habilidades técnicas
    const skillsContainer = document.getElementById('skills-container');
    dadosCurriculo.habilidades.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'skill-item';
        span.textContent = skill;
        skillsContainer.appendChild(span);
    });
}

// Configuração do botão de PDF
function configurarBotaoPDF() {
    const btn = document.getElementById('download-pdf');
    
    btn.addEventListener('click', async function() {
        // Verifica se a biblioteca está disponível
        if (typeof html2pdf === 'undefined') {
            alert('Biblioteca de PDF não disponível. Tente recarregar a página.');
            return;
        }

        // Feedback visual
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando PDF...';
        btn.disabled = true;

        try {
            // Configurações otimizadas para o PDF
            const opt = {
                margin: [10, 10, 10, 10],
                filename: 'Curriculo_Natanael_da_Silva.pdf',
                image: { 
                    type: 'jpeg', 
                    quality: 0.98 
                },
                html2canvas: { 
                    scale: 2,
                    logging: true,
                    useCORS: true,
                    scrollY: 0,
                    letterRendering: true
                },
                jsPDF: { 
                    unit: 'mm',
                    format: 'a4',
                    orientation: 'portrait'
                },
                pagebreak: { 
                    mode: ['avoid-all', 'css', 'legacy'] 
                }
            };

            // Gera o PDF
            await html2pdf().set(opt).from(document.body).save();
            
        } catch (error) {
            console.error("Erro ao gerar PDF:", error);
            alert('Ocorreu um erro ao gerar o PDF. Verifique o console para detalhes.');
        } finally {
            // Restaura o botão
            btn.innerHTML = originalHTML;
            btn.disabled = false;
        }
    });
}

// Verificação de imagem de perfil
function verificarImagemPerfil() {
    const img = document.getElementById('profile-img');
    img.onerror = function() {
        this.style.display = 'none';
        
        const fallback = document.createElement('div');
        fallback.className = 'profile-fallback';
        fallback.innerHTML = '<i class="fas fa-user"></i>';
        this.parentNode.insertBefore(fallback, this.nextSibling);
    };
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    carregarCurriculo();
    configurarBotaoPDF();
    verificarImagemPerfil();
});